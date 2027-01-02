import * as THREE from "three";
import {
  FURNITURE,
  CROPS,
  TREES,
  CRAFT_FURNITURE,
  SHOP_FURNITURE,
  ALL_PLACEABLE_FURNITURE,
  ANIMALS,
  FISH,
  RECIPES,
  ITEMS,
  UPGRADES,
  UPGRADE_GROUPS,
  formatDuration
} from "./data.js";
import { CampStore } from "./state.js";
import { CampWorld } from "./world.js";
import { renderItemIcon } from "./itemIcons.js";
import { buildCraftFurnitureMesh } from "./furnMeshes.js";

const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const store = new CampStore();
let world = null;
let activeModal = null;
let activeMerchantTab = "buy";
let selectedShopItemId = null;
let shopQty = 1;
let activeCookStation = "campfire";
let cookTimingState = null;
let selectedFryFishId = "crucian";
let activePondTab = "pond";
let fishingTimingState = null;

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  if (window.TowerIcons && window.TowerIcons.emojifyElement) window.TowerIcons.emojifyElement(el, 14);
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

store.onToast(showToast);

function updateTopHud() {
  $("hudCoins").textContent = store.coins.toLocaleString();
  $("hudName").textContent = store.nickname || "求生冒險者";
  const bagCount = Object.values(store.camp.bag).reduce((a, b) => a + (Number(b) || 0), 0);
  $("hudBagCount").textContent = String(bagCount);
  const fBadge = $("hudFriendBadge");
  if (fBadge) {
    const u = Number(store.unreadSocial || 0);
    fBadge.textContent = u > 9 ? "9+" : String(u);
    fBadge.style.display = u > 0 ? "inline-block" : "none";
  }
  const rCount = $("hudRadarCount");
  if (rCount) {
    const oc = Number(store.onlineCount || 0);
    rCount.textContent = oc > 0 ? `${oc}人` : "在線";
  }
  const vBadge = $("hudVisitorBadge");
  if (vBadge && typeof store.getUnreadVisitorSummary === "function") {
    const unread = store.getUnreadVisitorSummary();
    if (unread.total > 0) {
      vBadge.style.display = "inline-flex";
      vBadge.textContent = String(unread.total);
    } else {
      vBadge.style.display = "none";
    }
  }
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const ti = (k, sz = 13) => (window.TowerIcons ? window.TowerIcons.icon(k, sz) : "");
  const dailyBtn = $("btnDailyClaim");
  if (dailyBtn) {
    const claimed = store.lastClaimDate === today;
    dailyBtn.innerHTML = claimed ? `${ti("check", 12)} 已簽到` : `${ti("gift", 12)} 簽到 +100`;
    dailyBtn.className = `hud-mini-btn ${claimed ? "done" : "ready"}`;
  }
  const reliefBtn = $("btnReliefClaim");
  if (reliefBtn) {
    const eligible = store.coins < 50;
    reliefBtn.innerHTML = eligible ? `${ti("coin", 12)} 領救濟 +100` : `${ti("coin", 12)} 救濟金`;
    reliefBtn.className = `hud-mini-btn ${eligible ? "relief-ready" : "done"}`;
  }
  const visiting = Boolean(store.isVisiting && store.isVisiting());
  document.body.classList.toggle("is-visiting", visiting);
  const banner = $("visitModeBanner");
  if (banner) {
    if (visiting) {
      const lim = store.getVisitLimits();
      banner.style.display = "flex";
      const tEl = $("visitBannerTitle");
      const lEl = $("visitBannerLimits");
      if (tEl) tEl.innerHTML = `${ti("ranch", 14)} 正在拜訪「${escapeHtml(store.visitHost.hostNick)}」的營地`;
      if (lEl) lEl.innerHTML = `${ti("sprout", 12)} 幫忙 ${lim.waterLeft}/15 · ${ti("bag", 12)} 偷收 ${lim.stealLeft}/10`;
    } else {
      banner.style.display = "none";
    }
  }
  const exitBottomBtn = $("btnExitVisitBottom");
  if (exitBottomBtn) exitBottomBtn.style.display = visiting ? "inline-flex" : "none";
}

function closeFeedPrompt() {
  const wasTiming = Boolean(cookTimingState || fishingTimingState);
  stopCookTiming();
  stopFishingTiming();
  const backdrop = $("feedPromptBackdrop");
  const body = $("feedPromptBody");
  if (backdrop && backdrop.classList.contains("active") && typeof window.__lockCampNewPage === "function") {
    window.__lockCampNewPage(320);
  }
  if (backdrop) backdrop.classList.remove("active");
  if (body) body.innerHTML = "";
  if (wasTiming) {
    if (world) world.syncFromState();
    refreshActiveModal();
  }
}

function closeModal() {
  const wasActive = $("modalBackdrop")?.classList.contains("active");
  closeFeedPrompt();
  activeModal = null;
  $("modalBackdrop").classList.remove("active");
  $("modalBody").innerHTML = "";
  stopCookTiming();
  stopFishingTiming();
  if (wasActive && typeof window.__lockCampNewPage === "function") {
    window.__lockCampNewPage(320);
  }
}

let modalOpenedAt = 0;

function openModal(type, title, renderFn) {
  const wasActive = $("modalBackdrop")?.classList.contains("active");
  const prevType = activeModal?.type;
  modalOpenedAt = Date.now();
  activeModal = { type, title, renderFn };
  $("modalTitle").textContent = typeof title === "function" ? title() : title;
  $("modalBackdrop").classList.add("active");
  if ((!wasActive || prevType !== type) && typeof window.__lockCampNewPage === "function") {
    window.__lockCampNewPage(420);
  }
  try {
    renderFn();
  } catch (err) {
    console.error("openModal render error:", err);
    const body = $("modalBody");
    if (body) body.innerHTML = `<div class="panel-tip">畫面載入失敗，請關閉重試或重新整理頁面。</div>`;
  }
  if (window.TowerIcons && window.TowerIcons.emojifyElement) {
    window.TowerIcons.emojifyElement($("modalTitle"), 16);
    window.TowerIcons.emojifyElement($("modalBody"), 14);
  }
}

function refreshActiveModal() {
  if (activeModal && typeof activeModal.renderFn === "function") {
    if (typeof activeModal.title === "function") {
      $("modalTitle").textContent = activeModal.title();
    }
    activeModal.renderFn();
    if (window.TowerIcons && window.TowerIcons.emojifyElement) {
      window.TowerIcons.emojifyElement($("modalTitle"), 16);
      window.TowerIcons.emojifyElement($("modalBody"), 14);
    }
  }
}

// ==========================================
// 1. 帳篷布置系統
// ==========================================
function openDecorateModal() {
  openModal("decorate", "🛋️ 帳篷布置・家具與裝飾", () => {
    const body = $("modalBody");
    body.innerHTML = `
      <div class="panel-tip">購買並擺放家具，讓你的求生帳篷更溫馨！可隨時切換擺放或收起。</div>
      <div class="card-list">
        ${FURNITURE.map((f) => {
          const owned = store.camp.ownedFurniture.includes(f.id);
          const placed = store.camp.placedFurniture.includes(f.id);
          return `
            <div class="item-row">
              <div>
                <b>${f.icon} ${f.name}</b> ${owned ? "" : `<span class="price-tag">💰${f.price}</span>`}
                <small>${f.desc}</small>
              </div>
              <button type="button" class="${placed ? "btn-secondary" : "btn-gold"} btn-sm" data-furn="${f.id}">
                ${!owned ? `購買 💰${f.price}` : placed ? "收起" : "擺放出來"}
              </button>
            </div>
          `;
        }).join("")}
      </div>
    `;
    body.querySelectorAll("[data-furn]").forEach((b) => {
      b.onclick = () => store.buyOrToggleFurniture(b.dataset.furn);
    });
  });
}

// ==========================================
// 2. 戶外農地系統
// ==========================================
let selectedSeedCropId = "sweet_potato";

function openVisitorLogsModal() {
  store.markVisitorsSeen();
  openModal("visitorLogs", "📜 營地訪客紀錄", () => {
    const body = $("modalBody");
    const rawLogs = Array.isArray(store.camp.visitorLogs) ? store.camp.visitorLogs : [];
    const logs = [...rawLogs].sort((a, b) => (Number(b?.at) || 0) - (Number(a?.at) || 0));
    if (logs.length === 0) {
      body.innerHTML = `<div class="panel-tip">目前還沒有好友來拜訪過你的營地，快去「👥 好友」或「📡 在線」串門子吧！</div>`;
      return;
    }
    const nowDt = new Date();
    const todayKey = `${nowDt.getFullYear()}-${nowDt.getMonth()}-${nowDt.getDate()}`;
    body.innerHTML = `
      <div class="panel-tip">最近 25 筆好友來訪動態（依拜訪時間由新到舊）</div>
      <div class="visitor-log-list">
        ${logs.map((ev) => {
          const dt = new Date(Number(ev.at) || Date.now());
          const hh = String(dt.getHours()).padStart(2, "0");
          const mm = String(dt.getMinutes()).padStart(2, "0");
          const isToday = `${dt.getFullYear()}-${dt.getMonth()}-${dt.getDate()}` === todayKey;
          const timeLabel = isToday ? `今天 ${hh}:${mm}` : `${dt.getMonth() + 1}/${dt.getDate()} ${hh}:${mm}`;
          const desc = ev.action === "sponsor"
            ? `💰 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 在贊助箱贊助了 <b>${Number(ev.amount || 0).toLocaleString()} 金幣</b>${ev.note ? `（${escapeHtml(ev.note)}）` : ""}`
            : ev.action === "steal"
              ? `🥷 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 偷走了 #${Number(ev.plotIndex) + 1} 格的 ${ev.cropIcon || "🌱"} ${escapeHtml(ev.cropName || "作物")}`
              : ev.action === "steal_prod"
                ? `🥷 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 偷收了 ${ev.animalIcon || "🐾"} ${escapeHtml(ev.animalName || "動物")} 的 ${ev.prodIcon || "🧺"} ${escapeHtml(ev.prodName || "副產物")}`
                : ev.action === "steal_fish"
                  ? `🥷 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 偷釣了你魚池的 ${ev.fishIcon || "🐟"} ${escapeHtml(ev.fishName || "魚兒")}（魚仍留池中，失去雙倍紅利）`
                  : ev.action === "feed_fish"
                    ? `🌾 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 幫你魚池的 ${ev.fishIcon || "🐟"} ${escapeHtml(ev.fishName || "魚兒")} 撒入 ${ev.cropIcon || "🌾"} ${escapeHtml(ev.cropName || "作物")} 加速`
                    : ev.action === "feed_animal"
                      ? `🥕 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 幫你的 ${ev.animalIcon || "🐾"} ${escapeHtml(ev.animalName || "動物")} 餵食 ${ev.cropIcon || "🌱"} ${escapeHtml(ev.cropName || "作物")}`
                      : `💧 <b>${escapeHtml(ev.fromNick || ev.fromId)}</b> 幫 #${Number(ev.plotIndex) + 1} 格的 ${ev.cropIcon || "🌱"} ${escapeHtml(ev.cropName || "作物")} 澆水`;
          return `
            <div class="visitor-log-item">
              <div style="font-size:12.5px;line-height:1.4;">${desc}<div style="font-size:11px;color:#94a3b8;margin-top:2px;">${timeLabel}</div></div>
              ${ev.fromId ? `<button type="button" class="btn-secondary btn-xs" data-visit-back="${escapeHtml(ev.fromId)}" data-visit-nick="${escapeHtml(ev.fromNick || ev.fromId)}">🏡 回訪</button>` : ""}
            </div>
          `;
        }).join("")}
      </div>
    `;
    body.querySelectorAll("[data-visit-back]").forEach((b) => {
      b.onclick = () => {
        const fid = b.dataset.visitBack;
        const fnick = b.dataset.visitNick || fid;
        closeModal();
        try {
          if (window.parent && window.parent !== window && typeof window.parent.visitFriendCamp === "function") {
            window.parent.visitFriendCamp(fid, fnick);
          } else {
            showToast("請從上方「👥 好友」名單點擊拜訪！");
          }
        } catch (e) {}
      };
    });
  });
}

function openFarmModal() {
  if (store.isVisiting()) {
    const hostNick = store.visitHost.hostNick;
    openModal("farm", () => `🏡 ${hostNick} 的農田（可幫澆水／偷菜）`, () => {
      const body = $("modalBody");
      const now = Date.now();
      const hasSecondFarm = store.hasSecondFarm();
      const lim = store.getVisitLimits(store.visitHost.hostId);
      const renderVisitCard = (p, idx) => {
        if (!store.isPlotUnlocked(idx)) return `<div class="plot-card locked"><div>🔒</div><small>未開墾</small></div>`;
        if (!p.cropId || !CROPS[p.cropId]) return `<div class="plot-card empty"><div>🟫</div><small>空地 #${idx + 1}</small></div>`;
        const c = CROPS[p.cropId];
        const prog = store.getPlotProgress(p, now);
        if (prog.state === "ready") {
          const alreadyStolen = (Number(p.stolenCount) || 0) >= 1 || lim.stolenPlots.includes(idx);
          return `
            <div class="plot-card ready">
              <div class="plot-icon">${renderItemIcon(`crop_${c.id}`, c.icon, "plot")}</div>
              <div class="plot-title">${c.name}</div>
              <small class="ready-tag">✨ 已成熟</small>
              ${alreadyStolen
                ? `<span class="watered-badge" style="color:#fda4af;">🥷 已被偷過</span>`
                : `<button type="button" class="btn-gold btn-tiny" data-steal="${idx}">🤏 偷菜 ×1</button>`}
            </div>
          `;
        }
        return `
          <div class="plot-card growing">
            <div class="plot-icon">${renderItemIcon(`crop_${c.id}`, c.icon, "plot")}</div>
            <div class="plot-title">${c.name}</div>
            <div class="mini-bar"><span style="width:${Math.round(prog.pct * 100)}%"></span></div>
            <small>${formatDuration(prog.remSec)}</small>
            ${p.watered
              ? `<span class="watered-badge">💧 已澆水</span>`
              : `<button type="button" class="btn-water btn-tiny" data-help-water="${idx}">💧 幫澆 +10💰</button>`}
          </div>
        `;
      };
      let readyCnt = 0;
      let growCnt = 0;
      store.camp.plots.forEach((p, idx) => {
        if (!store.isPlotUnlocked(idx) || !p.cropId || !CROPS[p.cropId]) return;
        if (store.getPlotProgress(p, now).state === "ready") readyCnt++;
        else growCnt++;
      });
      const firstHtml = store.camp.plots.slice(0, 12).map((p, i) => renderVisitCard(p, i)).join("");
      const secondHtml = hasSecondFarm ? store.camp.plots.slice(12, 24).map((p, i) => renderVisitCard(p, i + 12)).join("") : "";
      body.innerHTML = `
        <div class="panel-tip">✨ 已成熟 <b>${readyCnt}</b> 格 · 🌱 成長中 <b>${growCnt}</b> 格｜💧 幫澆 +10 幣（剩 ${lim.waterLeft}/15）｜🤏 偷菜（剩 ${lim.stealLeft}/10，對此好友剩 ${lim.hostStealLeft}/3）</div>
        ${hasSecondFarm ? `<div class="section-head">🌿 第一農田（#1～#12）</div>` : ""}
        <div class="plots-grid">${firstHtml}</div>
        ${hasSecondFarm ? `<div class="section-head">🌾 第二農田（#13～#24）</div><div class="plots-grid">${secondHtml}</div>` : ""}
      `;
      body.querySelectorAll("[data-help-water]").forEach((b) => {
        b.onclick = () => store.helpWaterFriendPlot(Number(b.dataset.helpWater));
      });
      body.querySelectorAll("[data-steal]").forEach((b) => {
        b.onclick = () => store.stealFriendPlot(Number(b.dataset.steal));
      });
    });
    return;
  }

  const title = () =>
    store.hasSecondFarm()
      ? `${store.hasGreenhouse() && store.hasGreenhouse2() ? "🌿 雙區溫室農田" : "🌾 雙區農田"}（共 ${store.getUnlockedPlotCount()} 格）`
      : store.hasGreenhouse()
        ? "🌿 溫室農田（加速 35% · 離線照常成長）"
        : "🌱 戶外農地（離線照常成長）";
  openModal("farm", title, () => {
    const unlocked = store.getUnlockedPlotCount();
    const hasGreenhouse = store.hasGreenhouse();
    const hasSecondFarm = store.hasSecondFarm();
    const now = Date.now();
    const body = $("modalBody");

    const seedPickerHtml = Object.values(CROPS)
      .map((c) => {
        const have = store.getTotalItemCount(`seed_${c.id}`);
        const priceLabel = c.seedPrice === 0 ? "免費無限" : have > 0 ? `庫存 ${have}` : `💰${c.seedPrice.toLocaleString()}`;
        const displayGrowSec = hasGreenhouse ? c.growSec * 0.65 : c.growSec;
        return `
          <button type="button" class="seed-pill ${selectedSeedCropId === c.id ? "active" : ""}" data-crop="${c.id}">
            <div class="seed-pill-icon">${renderItemIcon(`seed_${c.id}`, c.icon, "plot")}</div>
            <span class="seed-pill-name">${c.name}</span>
            <small class="seed-pill-meta">${formatDuration(displayGrowSec)} · ${priceLabel}</small>
          </button>
        `;
      })
      .join("");

    const renderPlotCard = (p, idx) => {
      if (!store.isPlotUnlocked(idx)) return `<div class="plot-card locked"><div>🔒</div><small>未開墾</small></div>`;
      if (!p.cropId) {
        return `
          <button type="button" class="plot-card empty" data-plant="${idx}">
            <div class="plot-icon">🟫</div>
            <div class="plot-title">空地 #${idx + 1}</div>
            <small>點此種植</small>
          </button>
        `;
      }
      const c = CROPS[p.cropId];
      const prog = store.getPlotProgress(p, now);
      if (prog.state === "ready") {
        return `
          <button type="button" class="plot-card ready" data-harvest="${idx}">
            <div class="plot-icon">${renderItemIcon(`crop_${c.id}`, c.icon, "plot")}</div>
            <div class="plot-title">${c.name}</div>
            <small class="ready-tag">✨ 點擊收成</small>
          </button>
        `;
      }
      return `
        <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${idx}">
          <div class="plot-icon">${renderItemIcon(`crop_${c.id}`, c.icon, "plot")}</div>
          <div class="plot-title">${c.name}</div>
          <div class="mini-bar"><span data-plot-bar="${idx}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
          <small data-plot-rem="${idx}">${formatDuration(prog.remSec)}</small>
          ${p.watered ? `<span class="watered-badge">💧已加速</span>` : `<button type="button" class="btn-tiny" data-water="${idx}">💧澆水 -20%</button>`}
        </div>
      `;
    };

    const firstPlotsHtml = store.camp.plots.slice(0, 12).map((p, idx) => renderPlotCard(p, idx)).join("");
    const secondPlotsHtml = hasSecondFarm
      ? store.camp.plots.slice(12, 24).map((p, i) => renderPlotCard(p, i + 12)).join("")
      : "";

    body.innerHTML = `
      <div class="panel-tip">選擇上方種子點擊空地種植，<b>地瓜苗永久免費</b>（背包有種子優先使用，用完自動免費補種）。</div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.28);font-size:12.5px;font-weight:800;color:#fde68a;">
        <span>💰 目前持有金幣</span>
        <span style="color:#fbbf24;font-size:13.5px;">${fmtCoins(store.coins)} 幣</span>
      </div>
      <div class="seed-picker">${seedPickerHtml}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAll">💧 一鍵澆水</button>
        <button type="button" class="btn-gold" id="btnHarvestAll">🌾 一鍵收成</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">🌱 全種${CROPS[selectedSeedCropId].name}</button>
      </div>
      ${hasSecondFarm ? `<div class="section-head">🌿 第一農田（#1～#12${store.hasGreenhouse() ? " · 溫室加速 35%" : ""}）</div>` : ""}
      <div class="plots-grid">${firstPlotsHtml}</div>
      ${hasSecondFarm ? `<div class="section-head">🌾 第二農田（#13～#24${store.hasGreenhouse2() ? " · 溫室加速 35%" : ""}）</div><div class="plots-grid">${secondPlotsHtml}</div>` : ""}
    `;

    body.querySelectorAll("[data-crop]").forEach((b) => { b.onclick = () => { selectedSeedCropId = b.dataset.crop; refreshActiveModal(); }; });
    body.querySelectorAll("[data-plant]").forEach((b) => { b.onclick = () => store.plantPlot(Number(b.dataset.plant), selectedSeedCropId); });
    body.querySelectorAll("[data-water]").forEach((b) => { b.onclick = () => store.waterPlot(Number(b.dataset.water)); });
    body.querySelectorAll("[data-harvest]").forEach((b) => { b.onclick = () => store.harvestPlot(Number(b.dataset.harvest)); });
    $("btnWaterAll").onclick = () => store.waterAllPlots();
    $("btnHarvestAll").onclick = () => store.harvestAllReady();
    $("btnPlantAll").onclick = () => {
      let planted = 0;
      for (let i = 0; i < 24; i++) {
        if (store.isPlotUnlocked(i) && !store.camp.plots[i].cropId) {
          if (store.plantPlot(i, selectedSeedCropId)) planted++;
          else break;
        }
      }
      if (planted === 0) showToast("🌱 目前沒有空地或金幣不足");
    };
  });
}

let selectedSeedlingTreeId = "pine";

function openForestModal() {
  openModal("forest", () => `🌲 島嶼林場（${store.getUnlockedForestCount()}/9 格）`, () => {
    const body = $("modalBody");
    const now = Date.now();
    const bag = store.camp.bag || {};

    const treePickerHtml = Object.values(TREES)
      .map((t) => {
        const active = selectedSeedlingTreeId === t.id ? "active" : "";
        const ownQty = bag[`seedling_${t.id}`] || 0;
        const ownBadge = ownQty > 0 ? `🎒×${ownQty}` : `💰${fmtCoins(t.seedPrice)}`;
        return `
          <button type="button" class="seed-pill ${active}" data-ftree="${t.id}">
            <div class="seed-pill-icon">${renderItemIcon(`seedling_${t.id}`, t.icon, "lg")}</div>
            <div class="seed-pill-name">${t.name}</div>
            <div class="seed-pill-meta">${formatDuration(t.growSec)} · ${ownBadge}</div>
          </button>
        `;
      })
      .join("");

    const renderForestCell = (p, idx) => {
      if (!store.isForestPlotUnlocked(idx)) {
        return `<div class="plot-card locked"><div>🔒</div><small>林場擴建解鎖</small></div>`;
      }
      if (!p || !p.treeId) {
        return `
          <button type="button" class="plot-card empty" data-fplant="${idx}">
            <div style="font-size:22px;">🌱</div>
            <div class="plot-title">空林地</div>
            <small>點此種植</small>
          </button>
        `;
      }
      const t = TREES[p.treeId] || TREES.pine;
      const prog = store.getForestProgress(p, now);
      if (prog.state === "ready") {
        return `
          <div class="plot-card ready">
            <div style="font-size:24px;">${renderItemIcon(`decor_${t.id}`, t.icon, "md")}</div>
            <div class="plot-title">${t.name}</div>
            <div class="ranch-cell-actions" style="width:100%;margin-top:4px;">
              <button type="button" class="btn-xs btn-gold" data-fchop="${idx}">🪓 砍伐</button>
              <button type="button" class="btn-xs btn-primary" data-ftrans="${idx}">🌲 移植</button>
            </div>
          </div>
        `;
      }
      return `
        <div class="plot-card growing">
          <div style="font-size:22px;">${renderItemIcon(`seedling_${t.id}`, t.icon, "md")}</div>
          <div class="plot-title">${t.name}</div>
          <div class="mini-bar"><span data-forest-bar="${idx}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
          <small data-forest-rem="${idx}">${formatDuration(prog.remSec)}</small>
          ${p.watered ? `<span class="watered-badge">💧已加速</span>` : `<button type="button" class="btn-tiny" data-fwater="${idx}">💧澆水 -20%</button>`}
        </div>
      `;
    };

    const plotsHtml = (store.camp.forestPlots || []).map((p, idx) => renderForestCell(p, idx)).join("");

    body.innerHTML = `
      <div class="seed-picker">${treePickerHtml}</div>
      <div class="action-bar action-bar-3">
        <button type="button" class="btn-water" id="btnWaterAllForest">💧 一鍵澆水</button>
        <button type="button" class="btn-gold" id="btnChopAllForest">🪓 一鍵砍伐</button>
        <button type="button" class="btn-secondary" id="btnPlantAllForest">🌲 全種${TREES[selectedSeedlingTreeId].name}</button>
      </div>
      <div class="action-bar">
        <button type="button" class="btn-primary" id="btnOpenCraftFromForest" style="width:100%;">🔨 製作家具</button>
      </div>
      <div class="plots-grid">${plotsHtml}</div>
    `;

    body.querySelectorAll("[data-ftree]").forEach((b) => {
      b.onclick = () => { selectedSeedlingTreeId = b.dataset.ftree; refreshActiveModal(); };
    });
    body.querySelectorAll("[data-fplant]").forEach((b) => {
      b.onclick = () => store.plantTree(Number(b.dataset.fplant), selectedSeedlingTreeId);
    });
    body.querySelectorAll("[data-fwater]").forEach((b) => {
      b.onclick = () => store.waterForestPlot(Number(b.dataset.fwater));
    });
    body.querySelectorAll("[data-fchop]").forEach((b) => {
      b.onclick = () => store.chopForestPlot(Number(b.dataset.fchop));
    });
    body.querySelectorAll("[data-ftrans]").forEach((b) => {
      b.onclick = () => store.transplantForestPlot(Number(b.dataset.ftrans));
    });
    $("btnWaterAllForest").onclick = () => store.waterAllForestPlots();
    $("btnChopAllForest").onclick = () => store.chopAllForestReady();
    $("btnPlantAllForest").onclick = () => {
      let planted = 0;
      for (let i = 0; i < 9; i++) {
        if (store.isForestPlotUnlocked(i) && !store.camp.forestPlots[i]?.treeId) {
          if (store.plantTree(i, selectedSeedlingTreeId)) planted++;
          else break;
        }
      }
      if (planted === 0) showToast("🌲 目前沒有空林地或金幣不足");
    };
    $("btnOpenCraftFromForest").onclick = () => openCraftModal();
  });
}

function stopFishingTiming() {
  if (fishingTimingState?.raf) cancelAnimationFrame(fishingTimingState.raf);
  if (fishingTimingState?.closeTimer) clearTimeout(fishingTimingState.closeTimer);
  fishingTimingState = null;
}

function openPondModal() {
  const visiting = Boolean(store.isVisiting && store.isVisiting());
  const titleFn = () => {
    const len = (store.camp.pond || []).length;
    const cap = store.getPondCapacity();
    if (visiting) return `🌊 ${store.visitHost?.hostNick || "好友"} 的生態魚池（${len}/${cap} 尾）`;
    return `🌊 生態魚池（${len}/${cap} 尾）`;
  };
  openModal("pond", titleFn, () => {
    const body = $("modalBody");
    const now = Date.now();
    const isVisit = Boolean(store.isVisiting && store.isVisiting());
    const pond = Array.isArray(store.camp.pond) ? store.camp.pond : [];
    const cap = store.getPondCapacity();
    if (!FISH[selectedFryFishId]) selectedFryFishId = "crucian";
    const selFish = FISH[selectedFryFishId];

    const subtabsHtml = `
      <div class="subtabs" style="margin-bottom:10px;">
        <button type="button" class="subtab ${activePondTab === "pond" ? "active" : ""}" data-ptab="pond">🌊 ${isVisit ? "魚池互動" : "魚池管理"}</button>
        <button type="button" class="subtab ${activePondTab === "dex" ? "active" : ""}" data-ptab="dex">🏆 ${isVisit ? "池主圖鑑" : "魚類圖鑑"}</button>
      </div>
    `;

    // === 分頁 2：🏆 魚類圖鑑與大魚體長紀錄 ===
    if (activePondTab === "dex") {
      const records = store.camp.fishRecords && typeof store.camp.fishRecords === "object" ? store.camp.fishRecords : {};
      const fishList = Object.values(FISH);
      const unlockedSpecies = fishList.filter((f) => (Number(records[f.id]?.caughtCount) || 0) > 0).length;
      const totalCaught = fishList.reduce((s, f) => s + (Number(records[f.id]?.caughtCount) || 0), 0);
      const totalGolden = fishList.reduce((s, f) => s + (Number(records[f.id]?.goldenCount) || 0), 0);
      const gradeLabel = (g) => (g === "SS" ? "👑 SS 魚王" : g === "S" ? "⭐ S 級大魚" : g === "A" ? "✨ A 級良魚" : g === "B" ? "B 級" : "尚未釣獲");

      const dexCardsHtml = fishList.map((f) => {
        const rec = records[f.id] || {};
        const caught = Number(rec.caughtCount) || 0;
        const maxCm = Number(rec.maxCm) || 0;
        const golden = Number(rec.goldenCount) || 0;
        const fav = f.favCrop ? CROPS[f.favCrop] : null;
        return `
          <div class="fish-dex-card ${caught > 0 ? "unlocked" : ""}">
            <div class="fish-dex-head">
              <div style="flex-shrink:0;">${renderItemIcon(`fish_${f.id}`, f.icon, "md")}</div>
              <div class="fish-dex-head-info">
                <div class="fish-dex-name">${f.name}</div>
                <div class="fish-dex-grade">${gradeLabel(rec.bestGrade)}</div>
              </div>
            </div>
            <div class="fish-dex-stats">
              <div class="fish-dex-row"><span>🏆 最大體長</span><b>${maxCm > 0 ? `${maxCm.toFixed(1)} cm` : "—"}</b></div>
              <div class="fish-dex-row"><span>🎣 累積釣獲</span><b>${caught} 尾</b></div>
              <div class="fish-dex-row"><span>👑 黃金魚王</span><b>${golden} 尾</b></div>
              <div class="fish-dex-row"><span>💖 最愛魚餌</span><b>${fav ? fav.name : "—"}</b></div>
            </div>
          </div>
        `;
      }).join("");

      body.innerHTML = `
        ${subtabsHtml}
        <div class="stats-strip" style="margin-bottom:10px;justify-content:space-between;">
          <span>📖 品種 <b>${unlockedSpecies}/${fishList.length}</b></span>
          <span>🎣 總釣獲 <b>${totalCaught}</b> 尾</span>
          <span>👑 黃金魚王 <b>${totalGolden}</b> 尾</span>
        </div>
        <div class="fish-dex-grid">${dexCardsHtml}</div>
        <div class="panel-tip" style="margin-top:10px;">
          💡 放養魚苗有 <b>10%</b> 機率孕育 <b>👑 黃金魚王</b>（釣起額外送 1.5 倍賞金）；完美拉竿還有 <b>25%</b> 機率撈起海島浮木或神秘漂流瓶！
        </div>
      `;
      body.querySelectorAll("[data-ptab]").forEach((b) => {
        b.onclick = () => { activePondTab = b.dataset.ptab; refreshActiveModal(); };
      });
      return;
    }

    // === 分頁 1：拜訪好友模式（幫撒餌 ＋ 偷釣方案 A） ===
    if (isVisit) {
      const lim = store.getVisitLimits(store.visitHost.hostId);
      const hostCells = pond.length === 0
        ? `<div class="muted" style="padding:18px 8px;text-align:center;">好友的魚池目前空空的，還沒放養魚苗喔！</div>`
        : `<div class="plots-grid pond-grid">${pond.map((slot) => {
            const f = FISH[slot.fishId] || FISH.crucian;
            const prog = store.getFishProgress(slot, now);
            const isGolden = Boolean(slot.isGolden);
            const isStolen = Boolean(slot.stolenBy) || lim.stolenFish.includes(slot.uid);
            const favCrop = f.favCrop ? CROPS[f.favCrop] : null;
            const badgeHtml = `
              <div class="pond-badge-row">
                ${isGolden ? `<span class="pond-tag-gold">👑 黃金魚王</span>` : ""}
                ${isStolen ? `<span class="pond-tag-stolen">🥷 已被偷咬</span>` : ""}
              </div>
            `;
            if (prog.ready) {
              return `
                <div class="plot-card pond-card ready ${isGolden ? "golden" : ""}">
                  ${badgeHtml}
                  <div class="plot-icon">${renderItemIcon(`fish_${f.id}`, f.icon, "md")}</div>
                  <div class="plot-title">${f.name}</div>
                  ${isStolen
                    ? `<small>本尾已被偷釣過</small><button type="button" class="btn-xs btn-secondary" style="width:100%;" disabled>🥷 留給主人</button>`
                    : `<small>賣 💰${fmtCoins(f.sellPrice)} · 單次挑戰</small><button type="button" class="btn-xs btn-gold" data-psteal="${slot.uid}" style="width:100%;">🥷 偷釣成魚</button>`}
                </div>
              `;
            }
            const alreadyFed = slot.fedCount > 0 || lim.fedFish.includes(slot.uid);
            return `
              <div class="plot-card pond-card growing ${isGolden ? "golden" : ""}">
                ${badgeHtml}
                <div class="plot-icon">${renderItemIcon(`fish_${f.id}`, f.icon, "md")}</div>
                <div class="plot-title">${f.name}</div>
                <div class="mini-bar"><span data-pond-bar="${slot.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
                <small data-pond-rem="${slot.uid}">${formatDuration(prog.remSec)}${favCrop && !alreadyFed ? ` · 愛${favCrop.name}` : ""}</small>
                ${alreadyFed
                  ? `<span class="watered-badge">🌾 已加速 ${Math.round((prog.boost || 0.5) * 100)}%</span>`
                  : `<button type="button" class="btn-tiny" data-pfeed="${slot.uid}">🌾 幫撒餌 +10💰</button>`}
              </div>
            `;
          }).join("")}</div>`;

      body.innerHTML = `
        ${subtabsHtml}
        <div class="panel-tip" style="margin-bottom:10px;">
          🏡 幫好友魚池撒餌可獲愛心小費 <b>+10 💰</b>（今日幫忙剩 <b>${lim.waterLeft}/15</b>）；對成魚發起 <b>🥷 偷釣</b>（今日偷收剩 <b>${lim.stealLeft}/10</b> · 本島剩 <b>${lim.hostStealLeft}/3</b>），成功拉走 ×1，原主人的魚仍留池中！
        </div>
        ${hostCells}
      `;
      body.querySelectorAll("[data-ptab]").forEach((b) => {
        b.onclick = () => { activePondTab = b.dataset.ptab; refreshActiveModal(); };
      });
      body.querySelectorAll("[data-pfeed]").forEach((b) => {
        b.onclick = () => openFeedFishPrompt(b.dataset.pfeed);
      });
      body.querySelectorAll("[data-psteal]").forEach((b) => {
        b.onclick = () => {
          const check = store.canStealFriendFish(b.dataset.psteal);
          if (!check.ok) {
            if (check.reason) showToast(check.reason);
            return;
          }
          startFishingTiming(b.dataset.psteal, { mode: "steal" });
        };
      });
      return;
    }

    // === 分頁 1：自家魚池管理 ===
    const fryPickerHtml = Object.values(FISH)
      .map((f) => {
        const active = selectedFryFishId === f.id ? "active" : "";
        const ownQty = store.getTotalItemCount(`fry_${f.id}`);
        const ownBadge = ownQty > 0 ? `🎒×${ownQty}` : `💰${fmtCoins(f.fryPrice)}`;
        return `
          <button type="button" class="seed-pill ${active}" data-pfry="${f.id}">
            <div class="seed-pill-icon">${renderItemIcon(`fry_${f.id}`, f.icon, "lg")}</div>
            <div class="seed-pill-name">${f.name}</div>
            <div class="seed-pill-meta">${formatDuration(f.growSec)} · ${ownBadge}</div>
          </button>
        `;
      })
      .join("");

    const readySlots = pond.filter((slot) => store.getFishProgress(slot, now).ready);
    const selOwnQty = store.getTotalItemCount(`fry_${selFish.id}`);
    const isFull = pond.length >= cap;
    const nextPondUpId = !store.hasUpgrade("pond_6") ? "pond_6" : (!store.hasUpgrade("pond_8") ? "pond_8" : null);
    const nextPondUp = nextPondUpId ? UPGRADES.find((u) => u.id === nextPondUpId) : null;

    const cells = [];
    for (let i = 0; i < cap; i++) {
      const slot = pond[i];
      if (!slot) {
        cells.push(`
          <button type="button" class="plot-card pond-card empty" data-pstock="1">
            <div class="plot-icon">🌊</div>
            <div class="plot-title">空水域</div>
            <small>放養${selFish.name}</small>
          </button>
        `);
        continue;
      }
      const f = FISH[slot.fishId] || FISH.crucian;
      const prog = store.getFishProgress(slot, now);
      const favCrop = f.favCrop ? CROPS[f.favCrop] : null;
      const isGolden = Boolean(slot.isGolden);
      const isStolen = Boolean(slot.stolenBy);
      const badgeHtml = `
        <div class="pond-badge-row">
          ${isGolden ? `<span class="pond-tag-gold">👑 黃金魚王</span>` : ""}
          ${isStolen ? `<span class="pond-tag-stolen">🥷 曾被偷咬</span>` : ""}
        </div>
      `;
      if (prog.ready) {
        const stageHint = (f.stages || 1) > 1 ? ` · ${f.stages}段搏魚` : "";
        cells.push(`
          <div class="plot-card pond-card ready ${isGolden ? "golden" : ""}">
            ${badgeHtml}
            <div class="plot-icon">${renderItemIcon(`fish_${f.id}`, f.icon, "md")}</div>
            <div class="plot-title">${f.name}</div>
            <small>賣 💰${fmtCoins(store.getSellPriceWithBuff(f.sellPrice))}${stageHint}</small>
            <button type="button" class="btn-xs btn-gold" data-pcatch="${slot.uid}" style="width:100%;">🎣 拉竿釣魚</button>
          </div>
        `);
      } else {
        cells.push(`
          <div class="plot-card pond-card growing ${isGolden ? "golden" : ""}">
            ${badgeHtml}
            <div class="plot-icon">${renderItemIcon(`fish_${f.id}`, f.icon, "md")}</div>
            <div class="plot-title">${f.name}</div>
            <div class="mini-bar"><span data-pond-bar="${slot.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
            <small data-pond-rem="${slot.uid}">${formatDuration(prog.remSec)}${favCrop && !slot.fedCount ? ` · 愛${favCrop.name}` : ""}</small>
            ${slot.fedCount > 0
              ? `<span class="watered-badge">🌾 已加速 ${Math.round((prog.boost || 0) * 100)}%</span>`
              : `<button type="button" class="btn-tiny" data-pfeed="${slot.uid}">🌾 撒餌加速</button>`}
          </div>
        `);
      }
    }

    body.innerHTML = `
      ${subtabsHtml}
      <div class="seed-picker cols-2">${fryPickerHtml}</div>
      <div class="action-bar" style="margin-top:8px;">
        <button type="button" class="btn-primary" id="btnPondStockOne" style="flex:1;" ${isFull ? "disabled" : ""}>
          🐟 放養 ${selFish.name}（${selOwnQty > 0 ? `魚苗×${selOwnQty}` : `💰${fmtCoins(selFish.fryPrice)}`}）
        </button>
        ${readySlots.length > 0
          ? `<button type="button" class="btn-gold" id="btnPondFishReady" style="flex:1;">🎣 開始釣魚（${readySlots.length}尾）</button>`
          : ""}
      </div>
      ${nextPondUp ? `
        <div class="item-row" style="margin-top:8px;margin-bottom:8px;">
          <div style="flex:1;min-width:0;">
            <b>${nextPondUp.icon} ${nextPondUp.name}</b>
            <small>${nextPondUp.desc}</small>
          </div>
          <button type="button" class="btn-gold btn-sm" id="btnPondUpgrade">💰 ${fmtCoins(nextPondUp.price)}</button>
        </div>
      ` : `<div style="height:8px;"></div>`}
      <div class="plots-grid pond-grid">${cells.join("")}</div>
      <div class="panel-tip" style="margin-top:10px;">
        💡 下竿後等浮標猛沉搶先揚竿可讓<b>綠區 +15%</b>！石斑（2段）與金槍魚（3段）需連擊搏魚，命中金色核心享雙倍收穫與漂流彩蛋！
      </div>
    `;

    body.querySelectorAll("[data-ptab]").forEach((b) => {
      b.onclick = () => { activePondTab = b.dataset.ptab; refreshActiveModal(); };
    });
    body.querySelectorAll("[data-pfry]").forEach((b) => {
      b.onclick = () => { selectedFryFishId = b.dataset.pfry; refreshActiveModal(); };
    });
    const stockBtn = $("btnPondStockOne");
    if (stockBtn) stockBtn.onclick = () => store.stockFish(selectedFryFishId);
    const fishAllBtn = $("btnPondFishReady");
    if (fishAllBtn && readySlots[0]) fishAllBtn.onclick = () => startFishingTiming(readySlots[0].uid);
    const upBtn = $("btnPondUpgrade");
    if (upBtn && nextPondUp) upBtn.onclick = () => store.buyUpgrade(nextPondUp.id);
    body.querySelectorAll("[data-pstock]").forEach((b) => {
      b.onclick = () => store.stockFish(selectedFryFishId);
    });
    body.querySelectorAll("[data-pfeed]").forEach((b) => {
      b.onclick = () => openFeedFishPrompt(b.dataset.pfeed);
    });
    body.querySelectorAll("[data-pcatch]").forEach((b) => {
      b.onclick = () => startFishingTiming(b.dataset.pcatch);
    });
  });
}

function openFeedFishPrompt(uid) {
  const visiting = Boolean(store.isVisiting && store.isVisiting());
  const pond = Array.isArray(store.camp.pond) ? store.camp.pond : [];
  const slot = pond.find((x) => x.uid === uid);
  if (!slot || slot.fedCount > 0) return;
  const now = Date.now();
  const prog = store.getFishProgress(slot, now);
  if (prog.ready) return;

  const getQty = (id) => (visiting ? store.getOwnItemCount(id) : store.getTotalItemCount(id));
  const availableCrops = Object.values(CROPS).filter((c) => getQty(`crop_${c.id}`) > 0);
  if (availableCrops.length === 0) {
    store.toast("🌱 背包與儲物箱都沒有農作物可以撒餌，先收成一些作物吧！");
    return;
  }

  const f = FISH[slot.fishId] || FISH.crucian;
  const elapsedSec = Math.max(0, (now - slot.stockedAt) / 1000);
  const favCrop = f.favCrop ? CROPS[f.favCrop] : null;
  $("feedPromptTitle").textContent = visiting
    ? `🌾 幫「${store.visitHost?.hostNick || "好友"}」撒餌・${f.name}`
    : `🌾 撒餌加速・${f.name}`;
  const body = $("feedPromptBody");
  body.innerHTML = `
    <div class="panel-tip">
      選擇要投入魚池的農作物${visiting ? "（消耗自己背包作物，可得愛心小費 +10 💰）" : ""}！${favCrop ? `<b>${renderItemIcon(`fish_${f.id}`, f.icon, "xs")} ${f.name} 最愛 ${renderItemIcon(`crop_${favCrop.id}`, favCrop.icon, "xs")} ${favCrop.name}</b>（加速 <b>1.5 倍</b>）` : "作物價值越高，魚兒成長越快"}（剩餘 <b>${formatDuration(prog.remSec)}</b>）。
    </div>
    <div class="card-list">
      ${availableCrops
        .map((c) => {
          const qty = getQty(`crop_${c.id}`);
          const isFav = f.favCrop === c.id;
          const effBoost = isFav ? Math.min(0.9, (c.feedBoost || 0.5) * 1.5) : (c.feedBoost || 0.5);
          const boostPct = Math.round(effBoost * 100);
          const newTotalSec = f.growSec * Math.max(0.1, 1 - effBoost);
          const afterRemSec = Math.max(0, newTotalSec - elapsedSec);
          const afterLabel = afterRemSec <= 0 ? "✨ 立即長成可釣！" : `剩餘 ${formatDuration(afterRemSec)}`;
          return `
            <div class="item-row">
              <div>
                <b>${renderItemIcon(`crop_${c.id}`, c.icon, "inline")} ${c.name}</b> ${isFav ? `<span class="tag-boost">💖 最愛 x1.5</span>` : ""} <span class="muted">庫存 x${qty}</span>
                <div class="recipe-desc"><span class="tag-boost">⚡ 成長加速 ${boostPct}%</span> · 撒餌後 ${afterLabel}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-ffeed-crop="${c.id}">撒餌 ${renderItemIcon(`crop_${c.id}`, c.icon, "xs")}</button>
            </div>
          `;
        })
        .join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">取消</button>
    </div>
  `;

  body.querySelectorAll("[data-ffeed-crop]").forEach((btn) => {
    btn.onclick = () => {
      if (visiting) store.helpFeedFriendFish(uid, btn.dataset.ffeedCrop);
      else store.feedFish(uid, btn.dataset.ffeedCrop);
      closeFeedPrompt();
    };
  });
  const cancelBtn = $("feedPromptCancel");
  if (cancelBtn) cancelBtn.onclick = closeFeedPrompt;
  $("feedPromptBackdrop").classList.add("active");
  if (window.TowerIcons && window.TowerIcons.emojifyElement) {
    window.TowerIcons.emojifyElement($("feedPromptTitle"), 15);
    window.TowerIcons.emojifyElement($("feedPromptBody"), 14);
  }
}

function startFishingTiming(initialUid, opts = {}) {
  stopCookTiming();
  stopFishingTiming();
  const isSteal = opts.mode === "steal";

  const findReadySlot = (preferUid) => {
    const pond = Array.isArray(store.camp.pond) ? store.camp.pond : [];
    const now = Date.now();
    if (preferUid) {
      const exact = pond.find((s) => s.uid === preferUid && store.getFishProgress(s, now).ready);
      if (exact) return exact;
    }
    if (isSteal) return null;
    return pond.find((s) => store.getFishProgress(s, now).ready) || null;
  };
  const getReadyCount = () => {
    const pond = Array.isArray(store.camp.pond) ? store.camp.pond : [];
    const now = Date.now();
    return pond.filter((s) => store.getFishProgress(s, now).ready).length;
  };

  let activeSlot = findReadySlot(initialUid);
  if (!activeSlot) {
    closeFeedPrompt();
    return;
  }

  const backdrop = $("feedPromptBackdrop");
  const body = $("feedPromptBody");
  if (!backdrop || !body) {
    if (isSteal) store.stealFriendFish(activeSlot.uid);
    else store.catchFish(activeSlot.uid, false);
    return;
  }

  const state = {
    pos: 0,
    start: performance.now(),
    phase: isSteal ? "fight" : "wait_bite",
    biteAt: performance.now() + 950 + Math.random() * 1100,
    biteEndAt: 0,
    earlyBonus: false,
    stageIdx: 0,
    hadPerfect: false,
    raf: 0,
    done: false,
    closeTimer: 0
  };
  fishingTimingState = state;

  const syncControls = () => {
    const f = FISH[activeSlot?.fishId] || FISH.crucian;
    const totalStages = isSteal ? 1 : (f.stages || 1);
    const rem = getReadyCount();
    const isGolden = Boolean(activeSlot?.isGolden);
    const titleEl = $("feedPromptTitle");
    if (titleEl) {
      if (isSteal) {
        titleEl.textContent = `🥷 偷釣成魚・${f.name}`;
      } else {
        titleEl.textContent = `🎣 拉竿釣魚・${isGolden ? "👑黃金" : ""}${f.name}${rem > 1 ? `（還有 ${rem} 尾）` : ""}`;
      }
    }
    const sub = $("fishRemCount");
    if (sub) {
      if (isSteal) {
        sub.textContent = `單次挑戰 · 游標加速！命中綠區拉走 ×1（原主人魚仍留池中）`;
      } else if (state.phase === "wait_bite") {
        sub.textContent = `專心盯著浮標…等猛沉「❗咬鉤」時揚竿可獲綠區 +15%！`;
      } else if (state.phase === "bite_window") {
        sub.textContent = `⚡ 咬鉤了！快按「立即揚竿」搶佔先機！`;
      } else {
        const buffTxt = state.earlyBonus ? "⚡先機+15% · " : "";
        const stageTxt = totalStages > 1 ? `搏魚 ${state.stageIdx + 1}/${totalStages} 段 · ` : "";
        sub.textContent = `${buffTxt}${stageTxt}${isGolden ? "👑黃金魚王賞金+150%" : `賣價 💰${fmtCoins(store.getSellPriceWithBuff(f.sellPrice))}`}`;
      }
    }
    const btn = $("btnHitFish");
    if (btn) {
      if (isSteal) btn.textContent = "🥷 偷釣拉竿！";
      else if (state.phase === "wait_bite") btn.textContent = "🌊 等待咬鉤中…";
      else if (state.phase === "bite_window") btn.textContent = "⚡ 咬鉤了・立即揚竿！";
      else btn.textContent = totalStages > 1 ? `🎣 拉竿收線（${state.stageIdx + 1}/${totalStages}）` : "🎣 拉竿收線！";
    }
    if (window.TowerIcons && window.TowerIcons.emojifyElement) {
      if (titleEl) window.TowerIcons.emojifyElement(titleEl, 15);
    }
  };

  body.innerHTML = `
    <div class="fire-game-box" style="margin-bottom:0;${isSteal ? "background:rgba(153,27,27,0.22);border-color:rgba(248,113,113,0.55);" : ""}">
      <div class="fire-game-title">
        ${isSteal
          ? `瞄準<b style="color:#4ade80;">綠色區</b>偷釣 ×1，拉偏會驚動魚群失敗！`
          : `瞄準<b style="color:#4ade80;">綠色區</b>收線，正中<b style="color:#fde047;">金色核心</b>雙倍 ×2＋漂流驚喜！`}
        <div id="fishRemCount" style="color:${isSteal ? "#fca5a5" : "#7dd3fc"};margin-top:2px;font-size:11.5px;"></div>
      </div>
      <canvas id="fishCanvas" style="width:100%;height:176px;border-radius:12px;display:block;touch-action:manipulation;cursor:pointer;"></canvas>
      <div style="display:flex;gap:8px;margin-top:6px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFish">收竿離開</button>
        <button type="button" class="btn-gold full" id="btnHitFish" data-hold="1" style="flex:1;">🎣 拉竿收線！</button>
      </div>
    </div>
  `;
  syncControls();
  backdrop.classList.add("active");
  if (typeof window.__lockCampNewPage === "function") window.__lockCampNewPage(320);
  if (window.TowerIcons && window.TowerIcons.emojifyElement) {
    window.TowerIcons.emojifyElement($("feedPromptBody"), 14);
  }

  const canvas = $("fishCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const W = 380;
  const H = 176;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }

  const bursts = [];
  let flashText = null;
  let bobberDip = 0;

  const spawnBurst = (x, y, count, colors, spdBase = 48) => {
    const now = performance.now();
    for (let i = 0; i < count; i++) {
      const ang = (i / Math.max(1, count)) * Math.PI * 2;
      const spd = spdBase + Math.random() * 40;
      bursts.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 22,
        r: 2.5 + Math.random() * 1.4,
        color: colors[i % colors.length],
        t0: now
      });
    }
  };

  const drawRoundRect = (x, y, w, h, r) => {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  };

  const enterFightPhase = (now, gotEarlyBonus) => {
    state.phase = "fight";
    state.earlyBonus = Boolean(gotEarlyBonus);
    state.start = now;
    state.pos = 0;
    syncControls();
  };

  const loop = (now) => {
    const f = FISH[activeSlot?.fishId] || FISH.crucian;
    const isGolden = Boolean(activeSlot?.isGolden);
    const totalStages = isSteal ? 1 : (f.stages || 1);
    const t = (now - state.start) / 1000;

    // 咬鉤狀態自動切換
    if (!state.done && state.phase === "wait_bite" && now >= state.biteAt) {
      state.phase = "bite_window";
      state.biteEndAt = now + 1150;
      bobberDip = 1.25;
      spawnBurst(W * 0.5, 72, 12, ["#bae6fd", "#fde047", "#ffffff"], 46);
      flashText = { text: "❗ 咬鉤了！快揚竿！", color: "#fde047", t0: now };
      syncControls();
    } else if (!state.done && state.phase === "bite_window" && now >= state.biteEndAt) {
      enterFightPhase(now, false);
    }

    if (!state.done && state.phase === "fight") {
      const spdMult = isSteal ? 1.25 : (1 + state.stageIdx * 0.12);
      state.pos = (Math.sin(t * (f.speed || 1.1) * spdMult * Math.PI - Math.PI / 2) + 1) / 2;
    }
    bobberDip = Math.max(0, bobberDip - 0.055);

    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Pond water backdrop gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      if (isSteal) {
        bg.addColorStop(0, "#1e1b4b");
        bg.addColorStop(0.55, "#1e293b");
        bg.addColorStop(1, "#0f172a");
      } else {
        bg.addColorStop(0, "#0b3a5b");
        bg.addColorStop(0.55, "#0e4f73");
        bg.addColorStop(1, "#08253b");
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Shimmering water light streaks
      ctx.save();
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < 4; i++) {
        const rx = ((now * 0.022 + i * 110) % (W + 80)) - 40;
        ctx.fillStyle = isGolden ? "#fde047" : "#7dd3fc";
        drawRoundRect(rx, 16 + (i % 2) * 20, 62, 5, 3);
        ctx.fill();
      }
      ctx.restore();

      const cx = W * 0.5;
      const waterCenterY = 66;
      const animT = now / 1000;

      // 2. Concentric ripples around float
      for (let r = 0; r < 3; r++) {
        const phase = (animT * (state.phase === "bite_window" ? 1.7 : 0.85) + r * 0.33) % 1;
        ctx.save();
        ctx.globalAlpha = (1 - phase) * (state.phase === "bite_window" ? 0.72 : 0.42);
        ctx.strokeStyle = state.phase === "bite_window" ? "#fde047" : "#bae6fd";
        ctx.lineWidth = state.phase === "bite_window" ? 2.2 : 1.6;
        ctx.beginPath();
        ctx.ellipse(cx, waterCenterY + 6, 14 + phase * 64, 5 + phase * 18, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Swimming fish silhouette under water
      const swimAmp = state.phase === "wait_bite" ? 72 : 56;
      const fishX = cx + Math.sin(animT * (state.phase === "fight" ? 2.8 : 1.8)) * swimAmp;
      const fishY = waterCenterY + 24 + Math.cos(animT * 2.6) * 6;
      const fishDir = Math.cos(animT * (state.phase === "fight" ? 2.8 : 1.8)) >= 0 ? 1 : -1;
      ctx.save();
      ctx.translate(fishX, fishY);
      ctx.scale(fishDir, 1);
      ctx.globalAlpha = isGolden ? 0.92 : 0.78;
      if (isGolden) {
        ctx.shadowColor = "#fde047";
        ctx.shadowBlur = 14;
      }
      ctx.fillStyle = isGolden ? "#facc15" : (f.bodyColor || "#fb923c");
      ctx.beginPath();
      ctx.ellipse(0, 0, 19, 9.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isGolden ? "#fef08a" : (f.accentColor || "#fde68a");
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-27, -8 + Math.sin(animT * 12) * 3.5);
      ctx.lineTo(-27, 8 + Math.sin(animT * 12) * 3.5);
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(9, -2, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath();
      ctx.arc(10, -2, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 4. Fishing line & bobbing float
      const nibble = state.phase === "wait_bite" && Math.sin(animT * 7.5) > 0.85 ? 4 : 0;
      const bobY = waterCenterY + Math.sin(animT * 5.2) * 3.2 + nibble + bobberDip * 15;
      ctx.strokeStyle = "rgba(224,242,254,0.85)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(W - 14, 4);
      ctx.quadraticCurveTo(cx + 70, 26, cx, bobY - 12);
      ctx.stroke();

      ctx.fillStyle = "#fef08a";
      ctx.fillRect(cx - 1.5, bobY - 14, 3, 10);
      ctx.beginPath();
      ctx.arc(cx, bobY, 8.5, Math.PI, 0);
      ctx.fillStyle = isSteal ? "#f43f5e" : "#ef4444";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, bobY, 8.5, 0, Math.PI);
      ctx.fillStyle = "#f8fafc";
      ctx.fill();
      ctx.strokeStyle = "#0f172a";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, bobY, 8.5, 0, Math.PI * 2);
      ctx.stroke();

      // Multi-stage progress dots (top-left) for big fish
      if (!isSteal && totalStages > 1) {
        ctx.save();
        ctx.font = "800 11px system-ui, sans-serif";
        ctx.fillStyle = "#e2e8f0";
        ctx.textAlign = "left";
        ctx.fillText("搏魚進度", 14, 21);
        for (let i = 0; i < totalStages; i++) {
          const dx = 72 + i * 16;
          ctx.beginPath();
          ctx.arc(dx, 17, 5, 0, Math.PI * 2);
          ctx.fillStyle = i < state.stageIdx ? "#4ade80" : (i === state.stageIdx && state.phase === "fight" ? "#fde047" : "rgba(255,255,255,0.2)");
          ctx.fill();
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 5. Burst particles & floating feedback
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const age = (now - b.t0) / 1000;
        if (age > 0.65) { bursts.splice(i, 1); continue; }
        const p = age / 0.65;
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x + b.vx * age, b.y + b.vy * age + 42 * age * age, b.r * (1 - p * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (flashText) {
        const age = (now - flashText.t0) / 1000;
        if (age > 0.95) {
          flashText = null;
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - age / 0.95);
          ctx.font = "800 13px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = flashText.color;
          ctx.fillText(flashText.text, cx, 26 - age * 14);
          ctx.restore();
        }
      }

      // 6. Bottom bar: Wait-bite banner OR Fight timing track
      const trackX = 24;
      const trackW = W - 48;
      const trackY = 136;
      const trackH = 16;

      if (state.phase === "wait_bite" || state.phase === "bite_window") {
        ctx.fillStyle = state.phase === "bite_window" ? "rgba(250, 204, 21, 0.28)" : "rgba(15, 23, 42, 0.78)";
        ctx.strokeStyle = state.phase === "bite_window" ? "#fde047" : "#38bdf8";
        ctx.lineWidth = 1.8;
        drawRoundRect(trackX, trackY - 6, trackW, 28, 14);
        ctx.fill();
        ctx.stroke();

        ctx.font = "800 12.5px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = state.phase === "bite_window" ? "#fef08a" : "#bae6fd";
        ctx.fillText(
          state.phase === "bite_window" ? "❗ 魚咬鉤了！點擊畫面立刻揚竿（綠區+15%）" : "🌊 靜候魚兒上鉤… 浮標下沉時點擊揚竿",
          cx,
          trackY + 12
        );
      } else {
        ctx.fillStyle = "#0f172a";
        ctx.strokeStyle = isSteal ? "#f87171" : "#38bdf8";
        ctx.lineWidth = 1.5;
        drawRoundRect(trackX, trackY, trackW, trackH, 8);
        ctx.fill();
        ctx.stroke();

        const baseW = f.zoneW || 0.28;
        const effZoneW = isSteal
          ? Math.max(0.14, baseW * 0.82)
          : Math.min(0.56, baseW * (state.earlyBonus ? 1.15 : 1));
        const greenX = trackX + trackW * (0.5 - effZoneW / 2);
        const greenW = trackW * effZoneW;
        const gGrad = ctx.createLinearGradient(greenX, 0, greenX + greenW, 0);
        gGrad.addColorStop(0, "#059669");
        gGrad.addColorStop(0.5, "#34d399");
        gGrad.addColorStop(1, "#059669");
        ctx.fillStyle = gGrad;
        drawRoundRect(greenX, trackY + 1.5, greenW, trackH - 3, 6);
        ctx.fill();

        if (!isSteal && !activeSlot?.stolenBy) {
          const perfW = trackW * 0.09;
          const perfX = trackX + trackW * 0.5 - perfW / 2;
          ctx.fillStyle = "#fde047";
          drawRoundRect(perfX, trackY + 1, perfW, trackH - 2, 4);
          ctx.fill();
        }

        const curW = 13;
        const curH = 26;
        const curX = trackX + state.pos * (trackW - curW);
        const curY = trackY + (trackH - curH) / 2;
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = isSteal ? "#dc2626" : "#0284c7";
        ctx.lineWidth = 2.4;
        drawRoundRect(curX, curY, curW, curH, 6.5);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }
    state.raf = requestAnimationFrame(loop);
  };
  state.raf = requestAnimationFrame(loop);

  let lastHitAt = 0;
  const triggerReel = () => {
    if (state.done || !activeSlot) return;
    const now = performance.now();
    if (now - lastHitAt < 90) return;
    lastHitAt = now;

    // 階段 1：等待咬鉤 / 咬鉤反應視窗
    if (state.phase === "wait_bite") {
      bobberDip = 0.6;
      state.biteAt = now + 750 + Math.random() * 850;
      flashText = { text: "🌊 太早拉了！魚還沒咬鉤…", color: "#93c5fd", t0: now };
      return;
    }
    if (state.phase === "bite_window") {
      bobberDip = 1;
      spawnBurst(W * 0.5, 72, 14, ["#fde047", "#4ade80", "#ffffff"], 62);
      flashText = { text: "⚡ 搶佔先機！綠區 +15%！", color: "#fde047", t0: now };
      enterFightPhase(now, true);
      return;
    }

    // 階段 2：拉竿搏魚判定
    const f = FISH[activeSlot.fishId] || FISH.crucian;
    const totalStages = isSteal ? 1 : (f.stages || 1);
    const baseW = f.zoneW || 0.28;
    const effZoneW = isSteal
      ? Math.max(0.14, baseW * 0.82)
      : Math.min(0.56, baseW * (state.earlyBonus ? 1.15 : 1));
    const dist = Math.abs(state.pos - 0.5);
    const isPerfect = !isSteal && !activeSlot.stolenBy && dist <= 0.045;
    const isGood = dist <= effZoneW / 2;
    const hitX = 24 + state.pos * (W - 48);
    bobberDip = 1;

    if (isSteal) {
      state.done = true;
      if (isGood) {
        spawnBurst(hitX, 144, 18, ["#4ade80", "#fde047", "#38bdf8"], 65);
        flashText = { text: `🥷 偷釣得手！拉走 ${f.name} ×1！`, color: "#4ade80", t0: now };
        store.stealFriendFish(activeSlot.uid);
        state.closeTimer = setTimeout(() => closeFeedPrompt(), 560);
      } else {
        spawnBurst(W * 0.5, 72, 12, ["#bae6fd", "#f87171"], 48);
        flashText = { text: "💦 驚動魚群了！偷釣失敗！", color: "#fca5a5", t0: now };
        showToast("💦 拉偏驚動了好友的魚群，偷釣失敗！");
        state.closeTimer = setTimeout(() => closeFeedPrompt(), 620);
      }
      return;
    }

    if (isPerfect || isGood) {
      if (isPerfect) state.hadPerfect = true;
      state.stageIdx += 1;

      if (state.stageIdx < totalStages) {
        spawnBurst(hitX, 144, isPerfect ? 14 : 9, isPerfect ? ["#fde047", "#4ade80"] : ["#38bdf8", "#4ade80"], 55);
        flashText = {
          text: isPerfect ? `✨ 金心連擊！（${state.stageIdx}/${totalStages}）` : `🔥 拉近一段！（${state.stageIdx}/${totalStages}）`,
          color: isPerfect ? "#fde047" : "#4ade80",
          t0: now
        };
        state.start = now;
        syncControls();
        return;
      }

      // 全部段數完成 -> 起魚！
      const res = store.catchFish(activeSlot.uid, state.hadPerfect);
      spawnBurst(hitX, 144, res?.isGolden || state.hadPerfect ? 22 : 12, res?.isGolden ? ["#fde047", "#f59e0b", "#ffffff"] : ["#4ade80", "#fde047", "#38bdf8"], 72);
      if (res) {
        flashText = {
          text: res.isGolden
            ? `👑 黃金魚王！${res.cm}cm [${res.grade}]`
            : res.driftReward
              ? `🍾 完美×${res.qty} ＋ 撈到漂流奇遇！`
              : `${res.isNewRecord ? "🏆新紀錄！" : "🎣"} ${res.cm}cm [${res.grade}] ×${res.qty}`,
          color: res.isGolden || state.hadPerfect ? "#fde047" : "#4ade80",
          t0: now
        };
      }

      const nextSlot = findReadySlot(null);
      if (nextSlot) {
        activeSlot = nextSlot;
        state.phase = "wait_bite";
        state.biteAt = now + 950 + Math.random() * 1050;
        state.earlyBonus = false;
        state.stageIdx = 0;
        state.hadPerfect = false;
        state.start = now;
        syncControls();
      } else {
        state.done = true;
        state.closeTimer = setTimeout(() => closeFeedPrompt(), 680);
      }
    } else {
      state.stageIdx = 0;
      state.hadPerfect = false;
      spawnBurst(W * 0.5, 72, 10, ["#bae6fd", "#fca5a5"], 42);
      flashText = { text: "💦 魚溜回池裡了，再拉一次！", color: "#fca5a5", t0: now };
      syncControls();
    }
  };

  const cancelBtn = $("btnCancelFish");
  if (cancelBtn) cancelBtn.onclick = closeFeedPrompt;
  const bindReelTarget = (el) => {
    if (!el) return;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.__suppressGhostClickAt === "function") {
        window.__suppressGhostClickAt(e.clientX, e.clientY, 450);
      }
      triggerReel();
    });
  };
  bindReelTarget(canvas);
  const hitBtn = $("btnHitFish");
  bindReelTarget(hitBtn);
  if (hitBtn) {
    hitBtn.onclick = (e) => {
      e.preventDefault();
      if (e.detail === 0) triggerReel();
    };
  }
}

let furnPrevState = null;

function closeFurniturePreviewModal() {
  const bd = $("furnPreviewBackdrop");
  if (bd) bd.classList.remove("active");
  if (furnPrevState) {
    furnPrevState.active = false;
    if (furnPrevState.raf) {
      cancelAnimationFrame(furnPrevState.raf);
      furnPrevState.raf = 0;
    }
  }
}

function openFurniturePreviewModal(furnId) {
  const meta = ALL_PLACEABLE_FURNITURE.find((f) => f.id === furnId);
  if (!meta) return;
  const bd = $("furnPreviewBackdrop");
  const canvas = $("furnPreviewCanvas");
  const titleEl = $("furnPreviewTitle");
  const descEl = $("furnPreviewDesc");
  if (!bd || !canvas) return;

  if (titleEl) {
    const ic = window.TowerIcons ? window.TowerIcons.icon("chair", 16) : "";
    titleEl.innerHTML = `${ic} ${escapeHtml(meta.name)}`;
  }
  if (descEl) descEl.textContent = meta.desc || "";
  bd.classList.add("active");

  if (!furnPrevState) {
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.5, 0.1, 40);
    const hemi = new THREE.HemisphereLight(0xfef9ef, 0x334155, 0.65);
    const dir = new THREE.DirectionalLight(0xfff7ed, 1.35);
    dir.position.set(4, 7, 5);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.55);
    rim.position.set(-4, 3, -4);
    scene.add(hemi, dir, rim);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.45, 1.55, 0.12, 32),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.72, metalness: 0.18 })
    );
    pedestal.position.y = -0.06;
    pedestal.receiveShadow = true;
    scene.add(pedestal);

    const pivot = new THREE.Group();
    scene.add(pivot);

    furnPrevState = { renderer, scene, camera, pivot, active: false, raf: 0, dragging: false, lastX: 0 };

    canvas.addEventListener("pointerdown", (e) => {
      furnPrevState.dragging = true;
      furnPrevState.lastX = e.clientX;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!furnPrevState.dragging) return;
      const dx = e.clientX - furnPrevState.lastX;
      furnPrevState.lastX = e.clientX;
      furnPrevState.pivot.rotation.y += dx * 0.015;
    });
    const endDrag = (e) => {
      furnPrevState.dragging = false;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    };
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    const closeBtn = $("furnPreviewClose");
    const okBtn = $("furnPreviewOk");
    if (closeBtn) closeBtn.onclick = closeFurniturePreviewModal;
    if (okBtn) okBtn.onclick = closeFurniturePreviewModal;
    let bdDown = false;
    bd.addEventListener("pointerdown", (e) => { bdDown = e.target === bd; });
    bd.addEventListener("click", (e) => {
      if (bdDown && e.target === bd) closeFurniturePreviewModal();
      bdDown = false;
    });
  }

  const { renderer, scene, camera, pivot } = furnPrevState;
  while (pivot.children.length > 0) {
    const ch = pivot.children[0];
    pivot.remove(ch);
  }
  const mesh = buildCraftFurnitureMesh(furnId);
  pivot.add(mesh);
  pivot.rotation.y = 0.55;

  const box = new THREE.Box3().setFromObject(mesh);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const maxDim = Math.max(size.x, size.y, size.z, 0.8);
  const dist = maxDim * 2.15 + 0.5;
  camera.position.set(0, center.y + maxDim * 0.65, dist);
  camera.lookAt(0, center.y, 0);

  const w = Math.max(260, canvas.clientWidth || 320);
  const h = Math.max(180, canvas.clientHeight || 220);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();

  furnPrevState.active = true;
  if (furnPrevState.raf) cancelAnimationFrame(furnPrevState.raf);
  const tick = (nowMs) => {
    if (!furnPrevState.active) return;
    if (!furnPrevState.dragging) pivot.rotation.y += 0.01;
    if (typeof mesh.userData?.animate === "function") {
      mesh.userData.animate((nowMs || performance.now()) / 1000);
    }
    renderer.render(scene, camera);
    furnPrevState.raf = requestAnimationFrame(tick);
  };
  furnPrevState.raf = requestAnimationFrame(tick);
}

function openCraftModal() {
  openModal("craft", "🔨 木工與織布坊", () => {
    const body = $("modalBody");
    const cardsHtml = CRAFT_FURNITURE.map((f) => {
      const canCraft = store.canCraftFurniture(f);
      const ownQty = store.getTotalItemCount(f.id);
      const ingHtml = Object.entries(f.ingredients)
        .map(([id, need]) => {
          const item = ITEMS[id] || { name: id, icon: "📦" };
          const have = store.getTotalItemCount(id);
          const ok = have >= need;
          return `<span class="${ok ? "ing-ok" : "ing-miss"}">${item.icon}${item.name} ${have}/${need}</span>`;
        })
        .join(" · ");
      return `
        <div class="shop-card">
          <div class="card-top-badges">
            <span class="badge-own">持有 x${ownQty}</span>
            <span class="badge-price">可賣 💰${fmtCoins(f.sellPrice)}</span>
          </div>
          <div class="card-mid">
            <div class="card-icon is-previewable" data-preview-furn="${f.id}" title="點擊檢視 3D 實景外觀">${renderItemIcon(f.id, f.icon)}</div>
            <div class="card-name">${f.name}</div>
            <div class="card-sub">${ingHtml}</div>
          </div>
          <div class="card-actions">
            <button type="button" class="btn-act btn-buy" data-craft="${f.id}" ${canCraft ? "" : "disabled"}>🔨 製作</button>
          </div>
        </div>
      `;
    }).join("");

    body.innerHTML = `
      <div class="shop-card-grid">${cardsHtml}</div>
    `;
    body.querySelectorAll("[data-preview-furn]").forEach((el) => {
      el.onclick = () => openFurniturePreviewModal(el.dataset.previewFurn);
    });
    body.querySelectorAll("[data-craft]").forEach((b) => {
      b.onclick = () => store.craftFurniture(b.dataset.craft);
    });
  });
}

// ==========================================
// 3. 營火與料理台
// ==========================================
function stopCookTiming() {
  if (cookTimingState && cookTimingState.raf) cancelAnimationFrame(cookTimingState.raf);
  cookTimingState = null;
}

function startCookTiming(recipeId) {
  stopCookTiming();
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe || !store.canCook(recipe)) {
    closeFeedPrompt();
    return;
  }
  const backdrop = $("feedPromptBackdrop");
  const body = $("feedPromptBody");
  if (!backdrop || !body) { store.cookRecipe(recipeId, false); return; }

  const getRem = () => Math.min(
    ...Object.entries(recipe.ingredients).map(([id, n]) => Math.floor(store.getTotalItemCount(id) / n))
  );
  const updateHeader = (rem) => {
    $("feedPromptTitle").textContent = `🔥 抓準火候・${recipe.icon} ${recipe.name}${rem > 1 ? `（剩 ${rem} 份）` : ""}`;
    const sub = $("fireRemCount");
    if (sub) sub.textContent = rem > 1 ? `連續烹飪中 · 還可製作 ${rem} 份` : "";
  };

  const remCount = getRem();
  body.innerHTML = `
    <div class="fire-game-box" style="margin-bottom:0;">
      <div class="fire-game-title">瞄準綠色區域起鍋，可得 +25% 完美小費！<div id="fireRemCount" style="color:#fde047;margin-top:2px;"></div></div>
      <canvas id="fireCanvas" style="width:100%;height:176px;border-radius:12px;display:block;touch-action:manipulation;cursor:pointer;"></canvas>
      <div style="display:flex;gap:8px;margin-top:6px;">
        <button type="button" class="btn-secondary btn-sm" id="btnCancelFire">取消</button>
        <button type="button" class="btn-gold full" id="btnHitFire" data-hold="1" style="flex:1;">🔥 就是現在・起鍋！</button>
      </div>
    </div>
  `;
  updateHeader(remCount);
  backdrop.classList.add("active");
  if (typeof window.__lockCampNewPage === "function") window.__lockCampNewPage(320);

  const canvas = $("fireCanvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  const W = 380;
  const H = 176;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (canvas) {
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
  }

  const state = { pos: 0, start: performance.now(), raf: 0 };
  cookTimingState = state;

  const sparks = Array.from({ length: 7 }, (_, i) => ({
    x: W * 0.5 + (i - 3) * 10,
    y: 78 + (i % 3) * 10,
    vy: 18 + (i % 4) * 7,
    vx: ((i % 2 === 0 ? 1 : -1) * (4 + (i % 3) * 3)),
    r: 1.8 + (i % 3) * 0.7,
    phase: i * 0.9
  }));
  const bursts = [];
  let flashText = null;

  const drawRoundRect = (x, y, w, h, r) => {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  };

  const loop = (now) => {
    const t = (now - state.start) / 1000;
    state.pos = (Math.sin(t * 1.45 * Math.PI - Math.PI / 2) + 1) / 2;

    if (ctx) {
      ctx.save();
      ctx.scale(dpr, dpr);

      // 1. Deep hearth background
      ctx.fillStyle = "#0f172a";
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const fireY = 98;
      const pulse = 1 + Math.sin(t * 6.5) * 0.08;

      // Ambient radial hearth glow
      const glow = ctx.createRadialGradient(cx, fireY - 12, 6, cx, fireY - 12, 115 * pulse);
      glow.addColorStop(0, "rgba(249, 115, 22, 0.36)");
      glow.addColorStop(0.55, "rgba(234, 88, 12, 0.12)");
      glow.addColorStop(1, "rgba(15, 23, 42, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // 2. Crossed campfire logs
      for (const ang of [-0.22, 0.22]) {
        ctx.save();
        ctx.translate(cx, fireY + 4);
        ctx.rotate(ang);
        ctx.fillStyle = ang < 0 ? "#92400e" : "#78350f";
        drawRoundRect(-30, -5, 60, 10, 5);
        ctx.fill();
        ctx.restore();
      }

      // 3. 3-layer flickering campfire flame
      const drawFlame = (w, h, color, swayPhase, scaleY) => {
        const sway = Math.sin(t * 8 + swayPhase) * 2.5;
        ctx.beginPath();
        ctx.moveTo(cx - w / 2, fireY);
        ctx.quadraticCurveTo(cx - w * 0.45, fireY - h * 0.55, cx + sway, fireY - h * scaleY);
        ctx.quadraticCurveTo(cx + w * 0.45, fireY - h * 0.55, cx + w / 2, fireY);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };
      drawFlame(50, 48, "#ea580c", 0, 0.96 + Math.sin(t * 7.2) * 0.1);
      drawFlame(34, 37, "#facc15", 1.3, 0.96 + Math.cos(t * 8.4) * 0.1);
      drawFlame(18, 24, "#fef08a", 2.4, 0.94 + Math.sin(t * 10.1) * 0.1);

      // 4. Simmering skillet / pot
      const potY = 54 + Math.sin(t * 4.2) * 2;
      const potRot = Math.sin(t * 3.1) * 0.03;
      ctx.save();
      ctx.translate(cx, potY);
      ctx.rotate(potRot);
      // Handle
      ctx.save();
      ctx.translate(42, -5);
      ctx.rotate(-0.16);
      ctx.fillStyle = "#64748b";
      drawRoundRect(-16, -3.5, 34, 7, 3.5);
      ctx.fill();
      ctx.restore();
      // Pot body
      const potGrad = ctx.createLinearGradient(0, -12, 0, 12);
      potGrad.addColorStop(0, "#475569");
      potGrad.addColorStop(1, "#1e293b");
      ctx.fillStyle = potGrad;
      ctx.strokeStyle = "#94a3b8";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-34, -9);
      ctx.lineTo(34, -9);
      ctx.quadraticCurveTo(34, 13, 18, 13);
      ctx.lineTo(-18, 13);
      ctx.quadraticCurveTo(-34, 13, -34, -9);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Golden simmering broth
      const brothGrad = ctx.createLinearGradient(-28, 0, 28, 0);
      brothGrad.addColorStop(0, "#f59e0b");
      brothGrad.addColorStop(0.5, "#fde047");
      brothGrad.addColorStop(1, "#d97706");
      ctx.fillStyle = brothGrad;
      ctx.beginPath();
      ctx.ellipse(0, -9, 28, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 5. Rising ember sparks
      sparks.forEach((sp) => {
        const life = ((t * 0.75 + sp.phase) % 1);
        const sx = sp.x + Math.sin(t * 4 + sp.phase) * 5 + sp.vx * life * 0.4;
        const sy = sp.y - life * 48;
        ctx.globalAlpha = Math.max(0, (1 - life) * 0.85);
        ctx.fillStyle = life < 0.5 ? "#fde047" : "#fb923c";
        ctx.beginPath();
        ctx.arc(sx, sy, sp.r * (1 - life * 0.4), 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // 6. Hit burst particles & floating feedback text
      for (let i = bursts.length - 1; i >= 0; i--) {
        const b = bursts[i];
        const age = (now - b.t0) / 1000;
        if (age > 0.55) { bursts.splice(i, 1); continue; }
        const p = age / 0.55;
        ctx.globalAlpha = 1 - p;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.arc(b.x + b.vx * age, b.y + b.vy * age, b.r * (1 - p * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (flashText) {
        const age = (now - flashText.t0) / 1000;
        if (age > 0.75) {
          flashText = null;
        } else {
          ctx.save();
          ctx.globalAlpha = Math.max(0, 1 - age / 0.75);
          ctx.font = "800 13px system-ui, sans-serif";
          ctx.textAlign = "center";
          ctx.fillStyle = flashText.color;
          ctx.fillText(flashText.text, cx, 22 - age * 14);
          ctx.restore();
        }
      }

      // 7. Heat-timing track + sweet spot + cursor
      const trackX = 24;
      const trackW = W - 48;
      const trackY = 136;
      const trackH = 16;

      ctx.fillStyle = "#1e293b";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      drawRoundRect(trackX, trackY, trackW, trackH, 8);
      ctx.fill();
      ctx.stroke();

      const sweetX = trackX + trackW * 0.38;
      const sweetW = trackW * (0.62 - 0.38);
      const sweetGrad = ctx.createLinearGradient(sweetX, 0, sweetX + sweetW, 0);
      sweetGrad.addColorStop(0, "#10b981");
      sweetGrad.addColorStop(0.5, "#4ade80");
      sweetGrad.addColorStop(1, "#10b981");
      ctx.fillStyle = sweetGrad;
      drawRoundRect(sweetX, trackY + 1, sweetW, trackH - 2, 7);
      ctx.fill();

      const curW = 13;
      const curH = 26;
      const curX = trackX + state.pos * (trackW - curW);
      const curY = trackY + (trackH - curH) / 2;
      ctx.fillStyle = "#fef08a";
      ctx.strokeStyle = "#9a3412";
      ctx.lineWidth = 2.2;
      drawRoundRect(curX, curY, curW, curH, 6.5);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
    state.raf = requestAnimationFrame(loop);
  };
  state.raf = requestAnimationFrame(loop);

  let lastHitAt = 0;
  const triggerHit = () => {
    const now = performance.now();
    if (now - lastHitAt < 65) return;
    lastHitAt = now;
    const perfect = state.pos >= 0.38 && state.pos <= 0.62;
    const hitX = 24 + state.pos * (W - 48);
    for (let i = 0; i < (perfect ? 14 : 6); i++) {
      const ang = (i / (perfect ? 14 : 6)) * Math.PI * 2;
      const spd = (perfect ? 65 : 38) + Math.random() * 45;
      bursts.push({
        x: hitX,
        y: 144,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        r: perfect ? 3.2 : 2.2,
        color: perfect ? (i % 2 === 0 ? "#fde047" : "#4ade80") : "#fb923c",
        t0: now
      });
    }
    flashText = {
      text: perfect ? "✨ 完美火侯 +25%！" : "🍳 起鍋完成！",
      color: perfect ? "#4ade80" : "#fde047",
      t0: now
    };
    const cooked = store.cookRecipe(recipeId, perfect);
    if (cooked && store.canCook(recipe)) {
      updateHeader(getRem());
    } else {
      closeFeedPrompt();
    }
  };

  const cancelBtn = $("btnCancelFire");
  if (cancelBtn) cancelBtn.onclick = closeFeedPrompt;
  const bindHitTarget = (el) => {
    if (!el) return;
    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof window.__suppressGhostClickAt === "function") {
        window.__suppressGhostClickAt(e.clientX, e.clientY, 450);
      }
      triggerHit();
    });
  };
  bindHitTarget(canvas);
  const hitBtn = $("btnHitFire");
  bindHitTarget(hitBtn);
  if (hitBtn) {
    hitBtn.onclick = (e) => {
      e.preventDefault();
      if (e.detail === 0) triggerHit();
    };
  }
}

function openCampfireModal() {
  if (!store.hasUpgrade("kitchen")) activeCookStation = "campfire";

  openModal("campfire", "🔥 營火與料理加工台", () => {
    const body = $("modalBody");
    const kitchenUnlocked = store.hasUpgrade("kitchen");
    const recipes = RECIPES.filter((r) => r.station === activeCookStation);

    body.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${activeCookStation === "campfire" ? "active" : ""}" data-st="campfire">🔥 營火直烤（免費）</button>
        <button type="button" class="subtab ${activeCookStation === "kitchen" ? "active" : ""}" data-st="kitchen">🍲 進階料理台 ${kitchenUnlocked ? "" : "🔒"}</button>
      </div>
      ${
        activeCookStation === "kitchen" && !kitchenUnlocked
          ? `<div class="lock-banner"><div>🔒 尚未解鎖料理台！解鎖後可製作高價濃湯、烤鴨、煙燻培根、牛排與 580 幣複合料理。</div><button type="button" class="btn-gold" id="btnQuickUnlockKitchen">解鎖料理台（💰 ${UPGRADES.find((u) => u.id === "kitchen")?.price ?? 450} 幣）</button></div>`
          : ""
      }
      <div class="recipe-list">
        ${recipes
          .map((r) => {
            const ingText = Object.entries(r.ingredients)
              .map(([id, n]) => `<span class="${store.getTotalItemCount(id) >= n ? "ok" : "lack"}">${renderItemIcon(id, ITEMS[id].icon, "xs")} ${ITEMS[id].name} ${store.getTotalItemCount(id)}/${n}</span>`)
              .join(" ＋ ");
            const ok = store.canCook(r);
            return `
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${renderItemIcon(r.id, r.icon, "sm")} ${r.name} <span class="price-tag">賣 💰${r.sellPrice}</span></div>
                  <div class="recipe-desc">${r.desc}</div>
                  <div class="recipe-ing">${ingText}</div>
                </div>
                <div class="recipe-btns">
                  <button type="button" class="btn-primary btn-sm" data-cook="${r.id}" ${ok ? "" : "disabled"}>一鍵做</button>
                  <button type="button" class="btn-gold btn-sm" data-fire="${r.id}" ${ok ? "" : "disabled"}>🔥抓火候</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;

    body.querySelectorAll("[data-st]").forEach((b) => { b.onclick = () => { activeCookStation = b.dataset.st; stopCookTiming(); refreshActiveModal(); }; });
    const unlockBtn = $("btnQuickUnlockKitchen");
    if (unlockBtn) unlockBtn.onclick = () => store.buyUpgrade("kitchen");
    body.querySelectorAll("[data-cook]").forEach((b) => { b.onclick = () => store.cookRecipe(b.dataset.cook, false); });
    body.querySelectorAll("[data-fire]").forEach((b) => { b.onclick = () => startCookTiming(b.dataset.fire); });
  });
}

// ==========================================
// 4. 動物系統
// ==========================================
let selectedIncubatePen = 1;
let selectedEggAnimalId = "chicken";

function openAnimalsModal() {
  if (store.isVisiting()) {
    const hostNick = store.visitHost.hostNick;
    openModal("animals", `🏡 ${hostNick} 的牧場`, () => {
      const body = $("modalBody");
      const now = Date.now();
      const hasSecondPen = store.hasSecondPen();
      const nursery1 = store.hasNursery();
      const nursery2 = store.hasNursery2();
      const used1 = store.getPenSlotsUsed(1);
      const cap1 = store.getPen1Capacity();
      const used2 = store.getPenSlotsUsed(2);
      const cap2 = store.getPen2Capacity();
      const lim = store.getVisitLimits(store.visitHost.hostId);

      let prodReadyCnt = 0;
      let feedableCnt = 0;
      store.camp.animals.forEach((ani) => {
        if (!ANIMALS[ani.animalId]) return;
        const prog = store.getAnimalProgress(ani, now);
        if (!prog.ready && (Number(ani.fedCount) || 0) === 0) feedableCnt++;
        const prod = store.getByproductProgress(ani, now);
        if (prod && prod.ready && !prod.stolen) prodReadyCnt++;
      });

      const renderVisitPenGrid = (penNum, cap) => {
        const penAnimals = store.camp.animals.filter((ani) => (ani.pen || 1) === penNum && ANIMALS[ani.animalId]);
        const penEggs = store.camp.incubators.filter((egg) => (egg.pen || 1) === penNum && ANIMALS[egg.animalId]);
        const penSlots = [
          ...penAnimals.map((ani) => ({ kind: "animal", item: ani })),
          ...penEggs.map((egg) => ({ kind: "egg", item: egg }))
        ];
        const cells = [];
        for (let i = 0; i < 9; i++) {
          if (i < penSlots.length) {
            const slot = penSlots[i];
            if (slot.kind === "egg") {
              const egg = slot.item;
              const a = ANIMALS[egg.animalId];
              const prog = store.getEggProgress(egg, now);
              cells.push(`
                <div class="ranch-cell occupied ${prog.ready ? "ready" : ""}">
                  <div class="ranch-cell-top">
                    <span class="ranch-cell-name">${a.eggName}</span>
                    <span class="ranch-cell-fav">${prog.ready ? "✨" : "🥚"}</span>
                  </div>
                  <div class="ranch-cell-icon">${renderItemIcon(`egg_${a.id}`, a.icon, "plot")}</div>
                  <div class="mini-bar"><span style="width:${Math.round(prog.pct * 100)}%"></span></div>
                  <small class="ranch-cell-rem">${prog.ready ? "✨待破殼" : formatDuration(prog.remSec)}</small>
                </div>
              `);
            } else {
              const ani = slot.item;
              const a = ANIMALS[ani.animalId];
              const prog = store.getAnimalProgress(ani, now);
              const prod = store.getByproductProgress(ani, now);
              const boostPct = Math.round((prog.boost || 0) * 100);
              const favCrop = a.favCrop ? CROPS[a.favCrop] : null;
              const fedCnt = Number(ani.fedCount) || 0;
              const canFeed = !prog.ready && fedCnt === 0;
              const canStealProd = Boolean(prod && prod.ready && !prod.stolen);
              cells.push(`
                <div class="ranch-cell occupied ${canStealProd ? "ready" : ""}">
                  <div class="ranch-cell-top">
                    <span class="ranch-cell-name">${a.name}</span>
                    ${fedCnt > 0 ? `<span class="ranch-cell-boost">⚡${boostPct}%</span>` : favCrop && !prog.ready ? `<span class="ranch-cell-fav" title="最愛 ${favCrop.name}">💖${renderItemIcon(`crop_${favCrop.id}`, favCrop.icon, "xs")}</span>` : ""}
                  </div>
                  <div class="ranch-cell-icon">${renderItemIcon(`egg_${a.id}`, a.animalIcon, "plot")}</div>
                  <div class="mini-bar"><span style="width:${Math.round(prog.pct * 100)}%"></span></div>
                  <small class="ranch-cell-rem">${prog.ready ? "🐾已長大" : formatDuration(prog.remSec)}</small>
                  ${
                    prod
                      ? `<div class="mini-bar"><span style="width:${Math.round(prod.pct * 100)}%;background:#f59e0b;"></span></div>
                         <small class="ranch-cell-rem">${prod.ready ? (prod.stolen ? "🥷 已被偷收" : `✨${renderItemIcon(prod.byproduct.id, prod.byproduct.icon, "xs")}可偷收`) : `${renderItemIcon(prod.byproduct.id, prod.byproduct.icon, "xs")} ${formatDuration(prod.remSec)}`}</small>`
                      : ""
                  }
                  <div class="ranch-cell-actions">
                    ${canFeed ? `<button type="button" class="btn-secondary btn-xs" data-visit-feed="${ani.uid}">🥕餵食 +10💰</button>` : ""}
                    ${canStealProd ? `<button type="button" class="btn-gold btn-xs" data-visit-steal-prod="${ani.uid}">🥷 偷收</button>` : ""}
                    ${prod && prod.ready && prod.stolen ? `<span class="watered-badge" style="color:#fda4af;">🥷 已被偷收</span>` : ""}
                  </div>
                </div>
              `);
            }
          } else if (i < cap) {
            cells.push(`<div class="ranch-cell empty" style="cursor:default;"><span>🐾</span><small>空欄位</small></div>`);
          } else {
            cells.push(`<div class="ranch-cell locked"><span>🔒</span><small>未擴建</small></div>`);
          }
        }
        return `<div class="ranch-grid-3x3">${cells.join("")}</div>`;
      };

      body.innerHTML = `
        <div class="panel-tip">
          🏡 正在參觀「<b>${escapeHtml(hostNick)}</b>」的牧場：可幫成長中動物 <b>🥕 餵食（+10 💰）</b> 或 <b>🥷 偷收副產物</b>（今日對此好友還可偷 <b>${lim.hostStealLeft}/3</b> 次），不可加工宰殺動物。
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(16,185,129,0.14);border:1px solid rgba(52,211,153,0.35);font-size:12.5px;font-weight:700;color:#d1fae5;">
          <span>🧺 可偷副產物 <b>${prodReadyCnt}</b> · 🥕 可幫忙餵食 <b>${feedableCnt}</b></span>
          <span>💧🥕 幫忙 ${lim.waterLeft}/15 · 🥷 偷收 ${lim.stealLeft}/10</span>
        </div>
        <div class="section-head">🏡 第一牧場（${used1}/${cap1}）${nursery1 ? " · 🌟加速35%" : ""}</div>
        ${renderVisitPenGrid(1, cap1)}
        ${
          hasSecondPen
            ? `<div class="section-head">🏡✨ 第二牧場（${used2}/${cap2}）${nursery2 ? " · 🌟加速35%" : ""}</div>
               ${renderVisitPenGrid(2, cap2)}`
            : ""
        }
      `;

      body.querySelectorAll("[data-visit-feed]").forEach((b) => { b.onclick = () => openFeedPrompt(b.dataset.visitFeed); });
      body.querySelectorAll("[data-visit-steal-prod]").forEach((b) => { b.onclick = () => store.stealFriendAnimalProd(b.dataset.visitStealProd); });
    });
    return;
  }

  const title = () =>
    store.hasSecondPen()
      ? `🌟 雙區動物牧場（共 ${store.getPenCapacity()} 隻）`
      : store.hasNursery()
        ? "🌟 恆溫生態牧場（孵化・成長加速 35%）"
        : "🥚 孵蛋巢與動物牧場";
  openModal("animals", title, () => {
    const body = $("modalBody");
    const now = Date.now();
    const hasSecondPen = store.hasSecondPen();
    if (!hasSecondPen) selectedIncubatePen = 1;
    const nursery1 = store.hasNursery();
    const nursery2 = store.hasNursery2();
    const used1 = store.getPenSlotsUsed(1);
    const cap1 = store.getPen1Capacity();
    const used2 = store.getPenSlotsUsed(2);
    const cap2 = store.getPen2Capacity();
    if (!ANIMALS[selectedEggAnimalId]) selectedEggAnimalId = Object.keys(ANIMALS)[0];
    const hasNurseryAny = nursery1 || (hasSecondPen && nursery2);
    const eggPickerHtml = Object.values(ANIMALS)
      .map((a) => {
        const have = store.getTotalItemCount(`egg_${a.id}`);
        const priceLabel = have > 0 ? `庫存 ${have}` : `💰${a.eggPrice.toLocaleString()}`;
        const activePen = hasSecondPen ? selectedIncubatePen : 1;
        const penHasNursery = activePen === 2 ? nursery2 : nursery1;
        const displayHatchSec = penHasNursery ? a.hatchSec * 0.65 : a.hatchSec;
        return `
          <button type="button" class="seed-pill ${selectedEggAnimalId === a.id ? "active" : ""}" data-pick-egg="${a.id}">
            <div class="seed-pill-icon">${renderItemIcon(`egg_${a.id}`, a.icon, "plot")}</div>
            <span class="seed-pill-name">${a.eggName}</span>
            <small class="seed-pill-meta">${formatDuration(displayHatchSec)} · ${priceLabel}</small>
          </button>
        `;
      })
      .join("");
    const selAni = ANIMALS[selectedEggAnimalId];
    const selHave = store.getTotalItemCount(`egg_${selAni.id}`);

    const renderPenGrid = (penNum, cap) => {
      const penAnimals = store.camp.animals.filter((ani) => (ani.pen || 1) === penNum);
      const penEggs = store.camp.incubators.filter((egg) => (egg.pen || 1) === penNum);
      const penSlots = [
        ...penAnimals.map((ani) => ({ kind: "animal", item: ani })),
        ...penEggs.map((egg) => ({ kind: "egg", item: egg }))
      ];
      const cells = [];
      for (let i = 0; i < 9; i++) {
        if (i < penSlots.length) {
          const slot = penSlots[i];
          if (slot.kind === "egg") {
            const egg = slot.item;
            const a = ANIMALS[egg.animalId];
            const prog = store.getEggProgress(egg, now);
            cells.push(`
              <div class="ranch-cell occupied ${prog.ready ? "ready" : ""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${a.eggName}</span>
                  <span class="ranch-cell-fav">${prog.ready ? "✨" : "🥚"}</span>
                </div>
                <div class="ranch-cell-icon">${renderItemIcon(`egg_${a.id}`, a.icon, "plot")}</div>
                <div class="mini-bar"><span data-egg-bar="${egg.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
                <small class="ranch-cell-rem" data-egg-rem="${egg.uid}">${prog.ready ? "✨可破殼" : formatDuration(prog.remSec)}</small>
                <div class="ranch-cell-actions">
                  <button type="button" class="btn-gold btn-xs" data-hatch="${egg.uid}" ${prog.ready ? "" : "disabled"}>🐣 破殼</button>
                </div>
              </div>
            `);
          } else {
            const ani = slot.item;
            const a = ANIMALS[ani.animalId];
            const prog = store.getAnimalProgress(ani, now);
            const prod = store.getByproductProgress(ani, now);
            const boostPct = Math.round((prog.boost || 0) * 100);
            const favCrop = a.favCrop ? CROPS[a.favCrop] : null;
            cells.push(`
              <div class="ranch-cell occupied ${prog.ready ? "ready" : ""}">
                <div class="ranch-cell-top">
                  <span class="ranch-cell-name">${a.name}</span>
                  ${ani.fedCount > 0 ? `<span class="ranch-cell-boost">⚡${boostPct}%</span>` : favCrop && !prog.ready ? `<span class="ranch-cell-fav" title="最愛 ${favCrop.name}">💖${renderItemIcon(`crop_${favCrop.id}`, favCrop.icon, "xs")}</span>` : ""}
                </div>
                <div class="ranch-cell-icon">${renderItemIcon(`egg_${a.id}`, a.animalIcon, "plot")}</div>
                <div class="mini-bar"><span data-ani-bar="${ani.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
                <small class="ranch-cell-rem" data-ani-rem="${ani.uid}">${prog.ready ? "✨可加工" : formatDuration(prog.remSec)}</small>
                ${
                  prod
                    ? `<div class="mini-bar"><span data-prod-bar="${ani.uid}" style="width:${Math.round(prod.pct * 100)}%;background:#f59e0b;"></span></div>
                       <small class="ranch-cell-rem" data-prod-rem="${ani.uid}">${prod.ready ? `✨${renderItemIcon(prod.byproduct.id, prod.byproduct.icon, "xs")}可收` : `${renderItemIcon(prod.byproduct.id, prod.byproduct.icon, "xs")} ${formatDuration(prod.remSec)}`}</small>`
                    : ""
                }
                <div class="ranch-cell-actions">
                  ${!prog.ready && ani.fedCount === 0 ? `<button type="button" class="btn-secondary btn-xs" data-feed="${ani.uid}">🥕餵</button>` : ""}
                  ${prod ? `<button type="button" class="btn-gold btn-xs" data-prod="${ani.uid}" ${prod.ready ? "" : "disabled"}>🧺收</button>` : ""}
                  ${prog.ready ? `<button type="button" class="btn-primary btn-xs" data-meat="${ani.uid}">📦加工</button>` : ""}
                </div>
              </div>
            `);
          }
        } else if (i < cap) {
          cells.push(`<button type="button" class="ranch-cell empty" data-empty-pen="${penNum}"><span>🐾</span><small>點此孵蛋</small></button>`);
        } else {
          cells.push(`<div class="ranch-cell locked"><span>🔒</span><small>未擴建</small></div>`);
        }
      }
      return `<div class="ranch-grid-3x3">${cells.join("")}</div>`;
    };

    body.innerHTML = `
      <div class="panel-tip">選擇上方動物蛋後，點擊下方<b>「點此孵蛋」空欄位</b>或按<b>「購買並孵化」</b>即可直接孵化（有庫存時優先消耗庫存）。</div>
      ${
        hasSecondPen
          ? `<div class="subtabs" style="margin-bottom:6px;">
              <button type="button" class="subtab ${selectedIncubatePen === 1 ? "active" : ""}" data-pen="1">🏡 第一牧場 (${used1}/${cap1})</button>
              <button type="button" class="subtab ${selectedIncubatePen === 2 ? "active" : ""}" data-pen="2">🏡✨ 第二牧場 (${used2}/${cap2})</button>
            </div>`
          : ""
      }
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;margin-bottom:8px;border-radius:10px;background:rgba(251,191,36,0.12);border:1px solid rgba(251,191,36,0.28);font-size:12.5px;font-weight:800;color:#fde68a;">
        <span>💰 目前持有金幣</span>
        <span style="color:#fbbf24;font-size:13.5px;">${fmtCoins(store.coins)} 幣</span>
      </div>
      <div class="seed-picker">${eggPickerHtml}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnBuyAndIncubate" style="width:100%;">
          ${renderItemIcon(`egg_${selAni.id}`, selAni.icon, "inline")} ${selHave > 0 ? `孵化 ${selAni.eggName}（消耗庫存 1）` : `購買並孵化 ${selAni.eggName}（💰${selAni.eggPrice.toLocaleString()}）`}
        </button>
      </div>
      <div class="section-head">🏡 第一牧場（${used1}/${cap1}）${nursery1 ? " · 🌟加速35%" : ""}</div>
      ${renderPenGrid(1, cap1)}
      ${
        hasSecondPen
          ? `<div class="section-head">🏡✨ 第二牧場（${used2}/${cap2}）${nursery2 ? " · 🌟加速35%" : ""}</div>
             ${renderPenGrid(2, cap2)}`
          : ""
      }
    `;

    body.querySelectorAll("[data-pen]").forEach((b) => { b.onclick = () => { selectedIncubatePen = Number(b.dataset.pen); refreshActiveModal(); }; });
    body.querySelectorAll("[data-pick-egg]").forEach((b) => { b.onclick = () => { selectedEggAnimalId = b.dataset.pickEgg; refreshActiveModal(); }; });
    const buyIncBtn = $("btnBuyAndIncubate");
    if (buyIncBtn) buyIncBtn.onclick = () => store.startIncubate(selectedEggAnimalId, hasSecondPen ? selectedIncubatePen : 1);
    body.querySelectorAll("[data-empty-pen]").forEach((b) => { b.onclick = () => store.startIncubate(selectedEggAnimalId, Number(b.dataset.emptyPen)); });
    body.querySelectorAll("[data-hatch]").forEach((b) => { b.onclick = () => store.hatchEgg(b.dataset.hatch); });
    body.querySelectorAll("[data-feed]").forEach((b) => { b.onclick = () => openFeedPrompt(b.dataset.feed); });
    body.querySelectorAll("[data-prod]").forEach((b) => { b.onclick = () => store.collectByproduct(b.dataset.prod); });
    body.querySelectorAll("[data-meat]").forEach((b) => { b.onclick = () => store.processAnimalToMeat(b.dataset.meat); });
  });
}

function openFeedPrompt(uid) {
  const visiting = Boolean(store.isVisiting && store.isVisiting());
  const ani = store.camp.animals.find((x) => x.uid === uid);
  if (!ani || ani.fedCount > 0) return;
  const now = Date.now();
  const prog = store.getAnimalProgress(ani, now);
  if (prog.ready) return;

  const availableCrops = Object.values(CROPS).filter((c) => store.getOwnItemCount(`crop_${c.id}`) > 0);
  if (availableCrops.length === 0) {
    store.toast("🌱 背包與儲物箱都沒有農作物可以餵食，先收成一些作物吧！");
    return;
  }

  const a = ANIMALS[ani.animalId];
  const elapsedSec = Math.max(0, (now - ani.bornAt) / 1000);
  $("feedPromptTitle").textContent = visiting
    ? `🥕 幫「${store.visitHost.hostNick}」餵食 ${a.animalIcon} ${a.name}`
    : `🥕 餵食 ${a.animalIcon} ${a.name}`;
  const body = $("feedPromptBody");
  const favCrop = a.favCrop ? CROPS[a.favCrop] : null;
  body.innerHTML = `
    <div class="panel-tip">
      請選擇要餵食的農作物${visiting ? "（消耗自己背包的作物，可獲得愛心小費 +10 💰）" : ""}！${favCrop ? `<b>${renderItemIcon(`egg_${a.id}`, a.animalIcon, "xs")} ${a.name} 最愛 ${renderItemIcon(`crop_${favCrop.id}`, favCrop.icon, "xs")} ${favCrop.name}</b>（加速效果 <b>1.5 倍</b>）` : "作物價值越高，動物成長速度提升越多"}（目前剩餘 <b>${formatDuration(prog.remSec)}</b>）。
    </div>
    <div class="card-list">
      ${availableCrops
        .map((c) => {
          const qty = store.getOwnItemCount(`crop_${c.id}`);
          const isFav = a.favCrop === c.id;
          const effBoost = isFav ? Math.min(0.9, (c.feedBoost || 0) * 1.5) : (c.feedBoost || 0);
          const boostPct = Math.round(effBoost * 100);
          const ranchFactor = (ani.pen === 2 ? store.hasNursery2() : store.hasNursery()) ? 0.65 : 1;
          const newTotalSec = a.growSec * ranchFactor * Math.max(0.1, 1 - effBoost);
          const afterRemSec = Math.max(0, newTotalSec - elapsedSec);
          const afterLabel = afterRemSec <= 0 ? "✨ 立即長大！" : `剩餘 ${formatDuration(afterRemSec)}`;
          return `
            <div class="item-row">
              <div>
                <b>${renderItemIcon(`crop_${c.id}`, c.icon, "inline")} ${c.name}</b> ${isFav ? `<span class="tag-boost">💖 最愛 x1.5</span>` : ""} <span class="muted">庫存 x${qty} · 價值 💰${c.sellPrice}</span>
                <div class="recipe-desc"><span class="tag-boost">⚡ 成長加速 ${boostPct}%</span> · 餵食後 ${afterLabel}</div>
              </div>
              <button type="button" class="btn-gold btn-sm" data-feed-crop="${c.id}">餵食 ${renderItemIcon(`crop_${c.id}`, c.icon, "xs")}</button>
            </div>
          `;
        })
        .join("")}
    </div>
    <div class="feed-prompt-actions">
      <button type="button" id="feedPromptCancel" class="btn-secondary btn-sm">取消</button>
    </div>
  `;

  body.querySelectorAll("[data-feed-crop]").forEach((btn) => {
    btn.onclick = () => {
      if (visiting) store.helpFeedFriendAnimal(uid, btn.dataset.feedCrop);
      else store.feedAnimal(uid, btn.dataset.feedCrop);
      closeFeedPrompt();
    };
  });
  const cancelBtn = $("feedPromptCancel");
  if (cancelBtn) cancelBtn.onclick = closeFeedPrompt;
  $("feedPromptBackdrop").classList.add("active");
}

// ==========================================
// 5. 碼頭商店
// ==========================================
const shopCardQty = {};
const getCardQty = (id, max = 99) => Math.max(1, Math.min(max, shopCardQty[id] || 1));
const fmtCoins = (n) => Number(n || 0).toLocaleString("en-US");
let activeBuyCategory = "seeds";

function openMerchantModal() {
  openModal("merchant", () => `⚓ 碼頭商店 · 💰 ${fmtCoins(store.coins)}`, () => {
    const body = $("modalBody");
    let contentHtml = "";

    const seedEntries = [
      ...Object.values(CROPS).map((c) => ({
        id: `seed_${c.id}`,
        icon: c.icon,
        name: c.seedName,
        price: c.seedPrice,
        desc: `熟成 ${formatDuration(c.growSec)} · 賣 💰${fmtCoins(store.getSellPriceWithBuff(c.sellPrice))}`
      })),
      ...Object.values(TREES).map((t) => ({
        id: `seedling_${t.id}`,
        icon: t.icon,
        name: t.seedlingName,
        price: t.seedPrice,
        desc: `熟成 ${formatDuration(t.growSec)} · 產 ${t.woodName}`
      }))
    ];

    const animalEntries = Object.values(ANIMALS).map((a) => ({
      id: `egg_${a.id}`,
      icon: a.icon,
      name: a.eggName,
      price: a.eggPrice,
      desc: `孵 ${formatDuration(a.hatchSec * (store.hasNursery() ? 0.65 : 1))} · 產 ${a.meatName}`
    }));

    const fryEntries = Object.values(FISH).map((f) => ({
      id: `fry_${f.id}`,
      icon: f.icon,
      name: f.fryName,
      price: f.fryPrice,
      desc: `熟成 ${formatDuration(f.growSec)} · 賣 💰${fmtCoins(store.getSellPriceWithBuff(f.sellPrice))}`
    }));

    const furnEntries = SHOP_FURNITURE.map((f) => ({
      id: f.id,
      icon: f.icon,
      name: f.name,
      price: f.price,
      desc: f.desc
    }));

    const buyEntries =
      activeBuyCategory === "animals" ? animalEntries
      : activeBuyCategory === "fry" ? fryEntries
      : activeBuyCategory === "furniture" ? furnEntries
      : seedEntries;

    const sellEntries = Object.entries(store.camp.bag)
      .filter(([id, qty]) => qty > 0 && ITEMS[id] && ITEMS[id].sellPrice > 0)
      .map(([id, qty]) => ({
        id,
        icon: ITEMS[id].icon,
        name: ITEMS[id].name,
        price: store.getSellPriceWithBuff(ITEMS[id].sellPrice),
        maxQty: qty
      }));

    if (activeMerchantTab === "buy") {
      contentHtml = `
        <div class="subtabs" style="margin-bottom:10px;">
          <button type="button" class="subtab ${activeBuyCategory === "seeds" ? "active" : ""}" data-bcat="seeds">🌱 種子</button>
          <button type="button" class="subtab ${activeBuyCategory === "animals" ? "active" : ""}" data-bcat="animals">🥚 動物</button>
          <button type="button" class="subtab ${activeBuyCategory === "fry" ? "active" : ""}" data-bcat="fry">🐟 魚苗</button>
          <button type="button" class="subtab ${activeBuyCategory === "furniture" ? "active" : ""}" data-bcat="furniture">🛋️ 傢俱</button>
        </div>
        <div class="shop-card-grid">
          ${buyEntries
            .map((e) => {
              const q = getCardQty(e.id, 99);
              const total = e.price * q;
              const canBuy = store.coins >= total;
              return `
                <div class="shop-card">
                  <div class="card-top-badges">
                    <span class="badge-price">${e.price === 0 ? "免費" : `💰 ${fmtCoins(e.price)}`}</span>
                  </div>
                  <div class="card-mid">
                    <div class="card-icon ${activeBuyCategory === "furniture" ? "is-previewable" : ""}" ${activeBuyCategory === "furniture" ? `data-preview-furn="${e.id}" title="點擊檢視 3D 實景外觀"` : ""}>${renderItemIcon(e.id, e.icon)}</div>
                    <div class="card-name">${e.name}</div>
                    <div class="card-sub">${e.desc}</div>
                  </div>
                  <div class="card-qty-row">
                    <button type="button" class="qty-btn" data-cminus="${e.id}" data-hold="1" aria-label="減少數量">－</button>
                    <span class="qty-val" data-cqval="${e.id}">${q}</span>
                    <button type="button" class="qty-btn" data-cplus="${e.id}" data-hold="1" aria-label="增加數量">＋</button>
                  </div>
                  <div class="card-actions">
                    <button type="button" class="btn-act btn-buy" data-cbuy="${e.id}" ${canBuy ? "" : "disabled"}>購買 ${total === 0 ? "免費" : `💰${fmtCoins(total)}`}</button>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    } else if (activeMerchantTab === "sell") {
      const totalVal = sellEntries.reduce((s, x) => s + x.price * x.maxQty, 0);
      contentHtml = `
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${totalVal > 0 ? "" : "disabled"}>💰 一鍵賣出全部（共 +${fmtCoins(totalVal)} 幣）</button>
        </div>
        ${
          sellEntries.length === 0
            ? `<div class="muted" style="padding:18px 8px;text-align:center;">背包目前沒有可販售的成品，先去種菜、養動物或營火料理吧！</div>`
            : `
              <div class="shop-card-grid">
                ${sellEntries
                  .map((e) => {
                    const q = getCardQty(e.id, e.maxQty);
                    const subTotal = e.price * q;
                    const allVal = e.price * e.maxQty;
                    const isFurn = ITEMS[e.id]?.category === "craft_furn" || ITEMS[e.id]?.category === "shop_furn";
                    return `
                      <div class="shop-card">
                        <div class="card-top-badges">
                          <span class="badge-own">持有 x${e.maxQty}</span>
                          <span class="badge-price">💰 ${fmtCoins(e.price)}</span>
                        </div>
                        <div class="card-mid">
                          <div class="card-icon ${isFurn ? "is-previewable" : ""}" ${isFurn ? `data-preview-furn="${e.id}" title="點擊檢視 3D 實景外觀"` : ""}>${renderItemIcon(e.id, e.icon)}</div>
                          <div class="card-name">${e.name}</div>
                        </div>
                        <div class="card-qty-row">
                          <button type="button" class="qty-btn" data-cminus="${e.id}" data-hold="1" aria-label="減少數量">－</button>
                          <span class="qty-val" data-cqval="${e.id}">${q}</span>
                          <button type="button" class="qty-btn" data-cplus="${e.id}" data-hold="1" aria-label="增加數量">＋</button>
                        </div>
                        <div class="card-actions">
                          <button type="button" class="btn-act btn-sell" data-csell="${e.id}">販售 +${fmtCoins(subTotal)}</button>
                          <button type="button" class="btn-act btn-sell-all" data-csellall="${e.id}">全賣 +${fmtCoins(allVal)}</button>
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            `
        }
      `;
    } else {
      contentHtml = `
        <div class="card-list">
          ${UPGRADE_GROUPS.map((g) => {
            const steps = g.steps.map((id) => UPGRADES.find((u) => u.id === id)).filter(Boolean);
            const doneCount = steps.filter((u) => store.hasUpgrade(u.id)).length;
            const totalSteps = steps.length;
            const nextUp = steps.find((u) => !store.hasUpgrade(u.id)) || null;
            const lastDone = doneCount > 0 ? steps[doneCount - 1] : null;
            const isMulti = totalSteps > 1;
            const target = nextUp || lastDone;
            const reqList = nextUp && nextUp.requires ? (Array.isArray(nextUp.requires) ? nextUp.requires : [nextUp.requires]) : [];
            const missingReqs = reqList.filter((r) => !store.hasUpgrade(r));
            const locked = missingReqs.length > 0;
            const missingNames = missingReqs.map((r) => UPGRADES.find((u) => u.id === r)?.name || r).join("、");
            const pct = Math.round((doneCount / Math.max(1, totalSteps)) * 100);
            return `
              <div class="item-row">
                <div style="flex:1;min-width:0;">
                  <b>${target ? target.icon : g.icon} ${isMulti ? g.name : target.name}</b>
                  ${isMulti ? `<span class="tag-boost">Lv.${doneCount}/${totalSteps}</span>` : ""}
                  ${isMulti && nextUp ? `<div class="recipe-desc">下一階：<b>${nextUp.name}</b></div>` : ""}
                  ${isMulti && !nextUp && lastDone ? `<div class="recipe-desc">已達成最高階：<b>${lastDone.name}</b></div>` : ""}
                  ${locked ? `<div class="recipe-desc" style="color:#fca5a5;">🔒 需前置：${missingNames}</div>` : ""}
                  <small>${target ? target.desc : ""}</small>
                  ${isMulti ? `<div class="mini-bar" style="margin-top:5px;"><span style="width:${pct}%"></span></div>` : ""}
                </div>
                <button type="button" class="${!nextUp ? "btn-secondary" : "btn-gold"} btn-sm" ${nextUp ? `data-up="${nextUp.id}"` : ""} ${!nextUp || locked ? "disabled" : ""}>
                  ${!nextUp ? (isMulti ? "✅ 已滿級" : "✅ 已完成") : locked ? "🔒 未解鎖" : `💰 ${fmtCoins(nextUp.price)}`}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    body.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${activeMerchantTab === "buy" ? "active" : ""}" data-mtab="buy">購買</button>
        <button type="button" class="subtab ${activeMerchantTab === "sell" ? "active" : ""}" data-mtab="sell">販售</button>
        <button type="button" class="subtab ${activeMerchantTab === "upgrades" ? "active" : ""}" data-mtab="upgrades">升級</button>
      </div>
      ${contentHtml}
    `;

    body.querySelectorAll("[data-mtab]").forEach((b) => {
      b.onclick = () => {
        activeMerchantTab = b.dataset.mtab;
        refreshActiveModal();
      };
    });
    body.querySelectorAll("[data-bcat]").forEach((b) => {
      b.onclick = () => {
        activeBuyCategory = b.dataset.bcat;
        refreshActiveModal();
      };
    });
    body.querySelectorAll("[data-preview-furn]").forEach((el) => {
      el.onclick = () => openFurniturePreviewModal(el.dataset.previewFurn);
    });

    const bindCardHold = (btn, onStep) => {
      if (!btn) return;
      let delayTimer = null;
      let repTimer = null;
      const stop = () => {
        clearTimeout(delayTimer);
        clearInterval(repTimer);
        delayTimer = null;
        repTimer = null;
        if (window._activeShopHoldStop === stop) window._activeShopHoldStop = null;
      };
      btn.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        e.preventDefault();
        if (window._activeShopHoldStop) window._activeShopHoldStop();
        window._activeShopHoldStop = stop;
        onStep();
        delayTimer = setTimeout(() => {
          repTimer = setInterval(() => {
            if (!btn.isConnected) { stop(); return; }
            onStep();
          }, 80);
        }, 420);
      });
      ["pointerup", "pointercancel", "pointerleave"].forEach((ev) => btn.addEventListener(ev, stop));
    };
    if (!window._shopHoldListenersBound) {
      window._shopHoldListenersBound = true;
      const stopAny = () => { if (window._activeShopHoldStop) window._activeShopHoldStop(); };
      window.addEventListener("pointerup", stopAny, true);
      window.addEventListener("pointercancel", stopAny, true);
      window.addEventListener("blur", stopAny);
      document.addEventListener("visibilitychange", stopAny);
    }

    if (activeMerchantTab === "buy") {
      buyEntries.forEach((e) => {
        const minus = body.querySelector(`[data-cminus="${e.id}"]`);
        const plus = body.querySelector(`[data-cplus="${e.id}"]`);
        const buyBtn = body.querySelector(`[data-cbuy="${e.id}"]`);
        const qEl = body.querySelector(`[data-cqval="${e.id}"]`);
        const updateCard = () => {
          const q = getCardQty(e.id, 99);
          const total = e.price * q;
          if (qEl) qEl.textContent = String(q);
          if (buyBtn) {
            buyBtn.textContent = `購買 ${total === 0 ? "免費" : `💰${fmtCoins(total)}`}`;
            buyBtn.disabled = store.coins < total;
          }
        };
        bindCardHold(minus, () => { shopCardQty[e.id] = Math.max(1, getCardQty(e.id, 99) - 1); updateCard(); });
        bindCardHold(plus, () => { shopCardQty[e.id] = Math.min(99, getCardQty(e.id, 99) + 1); updateCard(); });
        if (buyBtn) buyBtn.onclick = () => store.buyItem(e.id, getCardQty(e.id, 99));
      });
    } else if (activeMerchantTab === "sell") {
      sellEntries.forEach((e) => {
        const minus = body.querySelector(`[data-cminus="${e.id}"]`);
        const plus = body.querySelector(`[data-cplus="${e.id}"]`);
        const sellBtn = body.querySelector(`[data-csell="${e.id}"]`);
        const sellAllBtn = body.querySelector(`[data-csellall="${e.id}"]`);
        const qEl = body.querySelector(`[data-cqval="${e.id}"]`);
        const updateCard = () => {
          const q = getCardQty(e.id, e.maxQty);
          if (qEl) qEl.textContent = String(q);
          if (sellBtn) sellBtn.textContent = `販售 +${fmtCoins(e.price * q)}`;
        };
        bindCardHold(minus, () => { shopCardQty[e.id] = Math.max(1, getCardQty(e.id, e.maxQty) - 1); updateCard(); });
        bindCardHold(plus, () => { shopCardQty[e.id] = Math.min(e.maxQty, getCardQty(e.id, e.maxQty) + 1); updateCard(); });
        if (sellBtn) sellBtn.onclick = () => {
          const q = getCardQty(e.id, e.maxQty);
          shopCardQty[e.id] = 1;
          store.sellItem(e.id, q);
        };
        if (sellAllBtn) sellAllBtn.onclick = () => {
          shopCardQty[e.id] = 1;
          store.sellItem(e.id, e.maxQty);
        };
      });
    }

    const sellAllBtn = $("btnSellAll");
    if (sellAllBtn) sellAllBtn.onclick = () => store.sellAllProduce();
    body.querySelectorAll("[data-up]").forEach((b) => { b.onclick = () => store.buyUpgrade(b.dataset.up); });
  });
}

// ==========================================
// 6. 帳篷資訊 & 儲藏室（九宮格）& 背包
// ==========================================
function openTentInfoModal() {
  const visiting = store.isVisiting();
  openModal("tentInfo", visiting ? `🏡 ${store.visitHost.hostNick} 的帳篷` : "⛺ 帳篷資訊", () => {
    const body = $("modalBody");
    const inc = store.getTentAccumulatedIncome();
    const canClaim = !visiting && inc.incomePerHour > 0 && inc.coins > 0;
    body.innerHTML = `
      <div class="item-row" style="margin-bottom:14px;background:rgba(245,158,11,0.12);border-color:rgba(251,191,36,0.35);">
        <div style="flex:1;min-width:0;">
          <b style="font-size:15px;">⛺ Lv.${inc.level} ${inc.name}</b>
          <small style="display:block;margin-top:4px;line-height:1.5;">
            ${visiting
              ? `目前正在參觀好友「${escapeHtml(store.visitHost.hostNick)}」的室內裝潢（唯讀參觀模式）。`
              : (inc.incomePerHour > 0
                ? `固定收益：<b>+${inc.incomePerHour} 幣/時</b>（上限 ${inc.maxCoins} 幣）<br>全產物售價加成：<b>+${inc.sellBonusPct}%</b>｜目前可領：<b>💰 ${fmtCoins(inc.coins)} 幣</b>`
                : `目前為基礎帳篷；前往碼頭商店升級至 Lv.2 即可開啟固定收益與售價加成！`)}
          </small>
        </div>
      </div>
      <div class="action-bar" style="gap:10px;">
        <button type="button" id="btnEnterTentDecor" class="btn-primary" style="flex:1;">🚪 ${visiting ? "進入參觀室內" : "進入室內"}</button>
        ${visiting ? "" : `<button type="button" id="btnClaimTentIncome" class="btn-gold" style="flex:1;" ${canClaim ? "" : "disabled"}>💰 領取金幣${inc.coins > 0 ? ` (${fmtCoins(inc.coins)})` : ""}</button>`}
      </div>
    `;
    const enterBtn = $("btnEnterTentDecor");
    if (enterBtn) enterBtn.onclick = () => { closeModal(); world && world.setMode("tent"); };
    const claimBtn = $("btnClaimTentIncome");
    if (claimBtn) claimBtn.onclick = () => store.claimTentIncome();
  });
}

function openStorageModal(mode = "tent") {
  const isTent = mode === "tent";
  const bindStorageDrag = (btn, onTap, onStart, onMove, onEnd) => {
    btn.dataset.hold = "1";
    let holdTimer = null;
    let pId = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY = 0;
    let dragActive = false;
    let suppressClick = false;

    const setBackdropHidden = (hidden) => {
      const bd = $("modalBackdrop");
      if (bd) {
        bd.style.visibility = hidden ? "hidden" : "";
        bd.style.pointerEvents = hidden ? "none" : "";
      }
      document.body.classList.toggle("is-storage-dragging", hidden);
    };

    const cleanup = () => {
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
      window.removeEventListener("pointermove", onWinMove);
      window.removeEventListener("touchmove", onWinTouchMove);
      window.removeEventListener("pointerup", onWinEnd);
      window.removeEventListener("pointercancel", onWinCancel);
      window.removeEventListener("touchend", onWinTouchEnd);
      window.removeEventListener("touchcancel", onWinTouchCancel);
    };

    const onWinTouchMove = (e) => {
      if (!dragActive) return;
      e.preventDefault();
      const t = e.touches && e.touches[0];
      if (t) {
        lastX = t.clientX;
        lastY = t.clientY;
        onMove(lastX, lastY);
      }
    };

    const onWinMove = (e) => {
      if (e.pointerId !== pId) return;
      lastX = e.clientX;
      lastY = e.clientY;
      if (!dragActive) {
        if (Math.hypot(lastX - startX, lastY - startY) > 10) {
          cleanup();
          pId = null;
        }
        return;
      }
      e.preventDefault();
      onMove(lastX, lastY);
    };

    const finishDrag = (canceled) => {
      cleanup();
      pId = null;
      if (!dragActive) return;
      dragActive = false;
      suppressClick = true;
      setBackdropHidden(false);
      onEnd(canceled);
      if (activeModal && activeModal.type === "storage") {
        refreshActiveModal();
      } else {
        openStorageModal(mode);
      }
    };

    const onWinEnd = (e) => {
      if (e.pointerId !== pId) return;
      finishDrag(false);
    };

    const onWinCancel = (e) => {
      if (e.pointerId !== pId) return;
      finishDrag(true);
    };

    const onWinTouchEnd = (e) => {
      if (!dragActive) return;
      if (!e.touches || e.touches.length === 0) finishDrag(false);
    };

    const onWinTouchCancel = () => {
      if (!dragActive) return;
      finishDrag(true);
    };

    btn.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return;
      pId = e.pointerId;
      startX = lastX = e.clientX;
      startY = lastY = e.clientY;
      dragActive = false;
      suppressClick = false;
      window.addEventListener("pointermove", onWinMove, { passive: false });
      window.addEventListener("touchmove", onWinTouchMove, { passive: false });
      window.addEventListener("pointerup", onWinEnd);
      window.addEventListener("pointercancel", onWinCancel);
      window.addEventListener("touchend", onWinTouchEnd);
      window.addEventListener("touchcancel", onWinTouchCancel);
      holdTimer = setTimeout(() => {
        holdTimer = null;
        if (pId === null) return;
        dragActive = true;
        suppressClick = true;
        if (navigator.vibrate) try { navigator.vibrate(15); } catch (_) {}
        setBackdropHidden(true);
        const started = onStart(lastX, lastY);
        if (!started) {
          dragActive = false;
          setBackdropHidden(false);
          cleanup();
          pId = null;
        }
      }, 150);
    });

    btn.addEventListener("click", (e) => {
      if (suppressClick) {
        e.preventDefault();
        e.stopPropagation();
        suppressClick = false;
        return;
      }
      onTap();
    });
  };

  openModal("storage", isTent ? "📦 帳篷儲藏室" : "📦 營地儲藏室", () => {
    const body = $("modalBody");
    const bag = store.camp.bag || {};

    if (isTent) {
      const builtIn = world ? world.getTentFurnitureStatus() : [];
      const bagFurns = Object.entries(bag)
        .filter(([id, qty]) => qty > 0 && (ITEMS[id]?.category === "craft_furn" || ITEMS[id]?.category === "shop_furn"))
        .map(([id, qty]) => ({ id, qty, item: ITEMS[id] }));

      const builtInHtml = builtIn.map((f) => `
        <button type="button" class="storage-cell ${f.placed ? "is-placed" : ""}" data-st-builtin="${f.id}">
          <div class="storage-cell-icon">${f.icon}</div>
          <div class="storage-cell-name">${f.name}</div>
          <span class="storage-cell-badge">${f.placed ? "✅ 已擺放" : "點擊擺放"}</span>
        </button>
      `).join("");

      const customHtml = bagFurns.map(({ id, qty, item }) => `
        <button type="button" class="storage-cell" data-st-tentcustom="${id}">
          <div class="storage-cell-icon">${renderItemIcon(id, item.icon, "md")}</div>
          <div class="storage-cell-name">${item.name}</div>
          <span class="storage-cell-badge">持有 ×${qty}</span>
        </button>
      `).join("");

      body.innerHTML = `
        <div class="panel-tip">💡 長按拖移可直接擺放，點擊自動擺放</div>
        <div class="storage-grid">${builtInHtml}${customHtml}</div>
      `;

      body.querySelectorAll("[data-st-builtin]").forEach((btn) => {
        btn.onclick = () => {
          closeModal();
          world && world.placeTentFurniture(btn.dataset.stBuiltin, false);
        };
      });
      body.querySelectorAll("[data-st-tentcustom]").forEach((btn) => {
        const fid = btn.dataset.stTentcustom;
        bindStorageDrag(
          btn,
          () => {
            closeModal();
            world && world.placeTentFurniture(fid, true);
          },
          (x, y) => world && world.beginTentStorageDragPlace(fid, x, y),
          (x, y) => world && world.moveTentStorageDragPlace(x, y),
          (canceled) => world && world.finishTentStorageDragPlace(canceled)
        );
      });
      return;
    }

    // 營地建造模式儲藏室：放置傢俱 & 裝飾樹
    const islandItems = Object.entries(bag)
      .filter(([id, qty]) => qty > 0 && (ITEMS[id]?.category === "decor_tree" || ITEMS[id]?.category === "craft_furn" || ITEMS[id]?.category === "shop_furn"))
      .map(([id, qty]) => ({ id, qty, item: ITEMS[id] }));

    if (islandItems.length === 0) {
      body.innerHTML = `
        <div class="panel-tip">儲藏室目前沒有可擺放的傢俱或裝飾樹！</div>
        <div class="muted" style="text-align:center;padding:12px 6px;">可前往「🔨 製作家具」、「⚓ 碼頭商店」或「🌲 島嶼林場（移植樹木）」獲得擺設。</div>
        <div class="action-bar" style="margin-top:8px;">
          <button type="button" class="btn-primary full" id="btnStorageOpenCraft">🔨 前往製作家具</button>
        </div>
      `;
      const goBtn = $("btnStorageOpenCraft");
      if (goBtn) goBtn.onclick = () => openCraftModal();
      return;
    }

    body.innerHTML = `
      <div class="panel-tip">💡 點擊物件會懸浮在空中，直接拖曳至空地即可放置</div>
      <div class="storage-grid">
        ${islandItems.map(({ id, qty, item }) => `
          <button type="button" class="storage-cell" data-st-island="${id}">
            <div class="storage-cell-icon">${renderItemIcon(id, item.icon, "md")}</div>
            <div class="storage-cell-name">${item.name}</div>
            <span class="storage-cell-badge">持有 ×${qty}</span>
          </button>
        `).join("")}
      </div>
    `;
    body.querySelectorAll("[data-st-island]").forEach((btn) => {
      const itemId = btn.dataset.stIsland;
      bindStorageDrag(
        btn,
        () => {
          closeModal();
          world && world.placeDecorItemFromCatalog(itemId);
        },
        (x, y) => world && world.beginStorageDragPlace(itemId, x, y),
        (x, y) => world && world.moveStorageDragPlace(x, y),
        (canceled) => world && world.finishStorageDragPlace(canceled)
      );
    });
  });
}

function openBagModal() {
  openModal("bag", "🎒 隨身背包與統計", () => {
    const body = $("modalBody");
    const entries = Object.entries(store.camp.bag).filter(([id, qty]) => qty > 0 && ITEMS[id]);
    const st = store.camp.stats;
    body.innerHTML = `
      <div class="stats-strip">
        <span>💰 累計賺取 <b>${st.totalEarned}</b> 幣</span>
        <span>🌾 收成 <b>${st.harvestedCrops}</b></span>
        <span>🍳 料理 <b>${st.cookedDishes}</b></span>
        <span>🐾 養殖 <b>${st.raisedAnimals}</b></span>
      </div>
      <div class="card-list">
        ${
          entries.length === 0
            ? `<div class="muted">背包目前空空的，去農地種免費地瓜吧！</div>`
            : entries
                .map(([id, qty]) => `<div class="item-row"><span>${renderItemIcon(id, ITEMS[id].icon, "sm")} <b>${ITEMS[id].name}</b> x${qty}</span><span class="muted">${ITEMS[id].sellPrice > 0 ? `可賣 💰${fmtCoins(store.getSellPriceWithBuff(ITEMS[id].sellPrice))}/個` : "材料／消耗品"}</span></div>`)
                .join("")
        }
      </div>
    `;
  });
}

function openAirshipModal() {
  if (window.TowerAirship) {
    window.TowerAirship.open({
      currentFloor: "1F",
      assetBase: "assets/",
      onSelect: (target) => {
        if (target && target !== "1F") store.flyToFloor(target);
      }
    });
    return;
  }
  openModal("airship", "🎈 飛艇碼頭・點擊概念圖搭乘飛艇", () => {
    const body = $("modalBody");
    const routes = [
      { floor: "1F", name: "求生營地", img: "assets/camp_1f.jpg", current: true },
      { floor: "2F", name: "浮空拉密島", img: "assets/rummikub_2f.jpg", current: false },
      { floor: "3F", name: "龍門競技島", img: "assets/dragongate_3f.jpg", current: false },
      { floor: "4F", name: "迷霧數獨古島", img: "assets/sudoku_4f.jpg", current: false },
      { floor: "5F", name: "鬼島卡丁車", img: "assets/kart_5f.jpg", current: false },
      { floor: "6F", name: "鬼島5v5足球", img: "assets/soccer_6f.jpg", current: false },
      { floor: "7F", name: "鬼島21點", img: "assets/blackjack_7f.jpg", current: false },
      { floor: "8F", name: "鬼島下樓梯", img: "assets/shaft_8f.jpg", current: false }
    ];
    body.innerHTML = `
      <div class="airship-map-grid">
        ${routes.map((r) => `
          <button type="button" class="airship-map-card${r.current ? " is-current" : ""}" data-fly="${r.floor}">
            <div class="airship-map-thumb">
              <img src="${r.img}" alt="${r.name}" loading="eager" />
              ${r.current ? `<span class="airship-current-pill">目前所在</span>` : ""}
            </div>
            <div class="airship-map-title">${r.name}</div>
          </button>
        `).join("")}
      </div>
    `;
    body.querySelectorAll("[data-fly]").forEach((btn) => {
      btn.onclick = () => {
        const target = btn.getAttribute("data-fly");
        closeModal();
        if (target === "1F") {
          showToast("你目前就在求生營地囉！");
          return;
        }
        store.flyToFloor(target);
      };
    });
  });
}

// ==========================================
// 7. 區域互動與啟動
// ==========================================
function openSponsorBoxModal() {
  const visiting = Boolean(store.isVisiting && store.isVisiting());
  const hostNick = visiting ? (store.visitHost?.hostNick || store.visitHost?.hostId || "好友") : (store.nickname || "我");
  const title = visiting ? `🪙 贊助「${hostNick}」的贊助箱` : "🪙 我的贊助箱・贊助排行榜";
  openModal("sponsorBox", title, () => {
    const body = $("modalBody");
    const list = typeof store.getSponsorList === "function" ? store.getSponsorList() : [];
    const totalSponsored = list.reduce((sum, x) => sum + (Number(x.amount) || 0), 0);
    const rankColors = ["#fbbf24", "#cbd5e1", "#f59e0b"];

    const listHtml = list.length === 0
      ? `<div class="muted" style="padding:14px 8px;text-align:center;">目前還沒有人贊助過${visiting ? "，成為第一位贊助者吧！" : "！邀請好友來拜訪營地並點擊贊助箱吧！"}</div>`
      : list.map((sp, idx) => {
          const rankCol = rankColors[idx] || "#94a3b8";
          const dt = new Date(Number(sp.at) || Date.now());
          const dateStr = `${dt.getMonth() + 1}/${dt.getDate()} ${String(dt.getHours()).padStart(2, "0")}:${String(dt.getMinutes()).padStart(2, "0")}`;
          return `
            <div class="visitor-log-item" style="${idx === 0 ? "border-color:rgba(251,191,36,0.55);background:rgba(251,191,36,0.08);" : ""}">
              <div style="display:flex;align-items:center;gap:10px;min-width:0;">
                <span style="font-size:13px;font-weight:900;color:${rankCol};min-width:26px;text-align:center;">#${idx + 1}</span>
                <div style="min-width:0;">
                  <div style="font-size:13px;font-weight:800;color:#f8fafc;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(sp.fromNick || sp.fromId)}</div>
                  <div style="font-size:11px;color:#94a3b8;">${sp.note ? `${escapeHtml(sp.note)} · ` : ""}${dateStr}</div>
                </div>
              </div>
              <div style="font-size:13.5px;font-weight:900;color:#fbbf24;white-space:nowrap;">💰 ${Number(sp.amount || 0).toLocaleString()}</div>
            </div>
          `;
        }).join("");

    const curSlogan = typeof store.camp?.sponsorSlogan === "string" ? store.camp.sponsorSlogan.trim() : "";
    const sponsorFormHtml = visiting
      ? `
        ${curSlogan ? `<div style="padding:8px 12px;border-radius:12px;background:linear-gradient(145deg,rgba(69,26,3,0.9),rgba(120,53,15,0.85));border:1.5px solid rgba(251,191,36,0.75);color:#fef3c7;font-size:13px;font-weight:900;text-align:center;white-space:pre-line;">「${escapeHtml(curSlogan)}」</div>` : ""}
        <div style="background:rgba(15,23,42,0.75);border:1px solid rgba(251,191,36,0.38);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:800;color:#fde68a;">
            <span>輸入要贊助給「${escapeHtml(hostNick)}」的金幣</span>
            <span>持有：💰 ${fmtCoins(store.coins)}</span>
          </div>
          <div style="display:flex;gap:8px;align-items:center;">
            <input type="number" id="sponsorAmountInput" min="1" max="${Math.max(1, store.coins)}" step="1" value="100" placeholder="自行輸入金額" style="flex:1;min-width:0;padding:8px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.22);background:rgba(15,23,42,0.9);color:#fff;font-size:14px;font-weight:800;" />
            <button type="button" id="btnDoSponsor" class="btn-gold" style="flex-shrink:0;">🪙 贊助金幣</button>
          </div>
          <div class="chip-row wrap">
            <button type="button" class="chip" data-sp-amt="50">50</button>
            <button type="button" class="chip" data-sp-amt="100">100</button>
            <button type="button" class="chip" data-sp-amt="500">500</button>
            <button type="button" class="chip" data-sp-amt="1000">1,000</button>
          </div>
          <input type="text" id="sponsorNoteInput" maxlength="40" placeholder="留下一句鼓勵的話（選填，最多 40 字）" style="width:100%;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.16);background:rgba(15,23,42,0.85);color:#f1f5f9;font-size:12px;" />
        </div>
      `
      : `
        <div style="background:rgba(15,23,42,0.75);border:1px solid rgba(251,191,36,0.38);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:800;color:#fde68a;">
            <span>自訂拉贊標語（10字內，可換行顯示）</span>
            <span id="sponsorSloganCount" style="color:#94a3b8;font-size:11.5px;">${curSlogan.replace(/\n/g, "").length}/10 字</span>
          </div>
          <div style="display:flex;gap:8px;align-items:stretch;">
            <textarea id="sponsorSloganInput" rows="2" maxlength="14" placeholder="例如：求贊助&#10;蓋大豪宅" style="flex:1;min-width:0;padding:7px 10px;border-radius:10px;border:1px solid rgba(255,255,255,0.22);background:rgba(15,23,42,0.9);color:#fff;font-size:13px;font-weight:700;resize:none;line-height:1.3;">${escapeHtml(curSlogan)}</textarea>
            <button type="button" id="btnSaveSponsorSlogan" class="btn-gold" style="flex-shrink:0;">儲存標語</button>
          </div>
        </div>
      `;

    body.innerHTML = `
      ${sponsorFormHtml}
      <div style="display:flex;align-items:center;justify-content:space-between;padding:6px 10px;border-radius:10px;background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.25);font-size:12.5px;font-weight:800;color:#fde68a;">
        <span>🏆 贊助人排行榜（依贊助金額排序）</span>
        <span>累計 💰 ${totalSponsored.toLocaleString()}</span>
      </div>
      <div class="visitor-log-list">${listHtml}</div>
    `;

    if (visiting) {
      const amtEl = $("sponsorAmountInput");
      const noteEl = $("sponsorNoteInput");
      body.querySelectorAll("[data-sp-amt]").forEach((b) => {
        b.onclick = () => { if (amtEl) amtEl.value = b.dataset.spAmt; };
      });
      const doBtn = $("btnDoSponsor");
      if (doBtn) {
        doBtn.onclick = () => {
          const val = Math.floor(Number(amtEl?.value || 0));
          const note = noteEl?.value || "";
          if (store.sponsorHost(val, note)) {
            refreshActiveModal();
          }
        };
      }
    } else {
      const sloganEl = $("sponsorSloganInput");
      const countEl = $("sponsorSloganCount");
      const saveBtn = $("btnSaveSponsorSlogan");
      if (sloganEl && countEl) {
        sloganEl.addEventListener("input", () => {
          const len = sloganEl.value.replace(/\r?\n/g, "").trim().length;
          countEl.textContent = `${Math.min(10, len)}/10 字`;
          countEl.style.color = len > 10 ? "#f87171" : "#94a3b8";
        });
      }
      if (saveBtn) {
        saveBtn.onclick = () => {
          const raw = sloganEl?.value || "";
          if (raw.replace(/\r?\n/g, "").trim().length > 10) {
            showToast("標語最多 10 個字（不含換行）喔！");
            return;
          }
          if (store.setSponsorSlogan(raw)) {
            refreshActiveModal();
          }
        };
      }
    }
  });
}

function handleZoneInteract(zoneId) {
  if (store.isVisiting()) {
    if (zoneId === "tent") openTentInfoModal();
    else if (zoneId === "farm") openFarmModal();
    else if (zoneId === "animals") openAnimalsModal();
    else if (zoneId === "pond") openPondModal();
    else if (zoneId === "sponsor_box") openSponsorBoxModal();
    else showToast("🏡 拜訪模式可參觀帳篷室內與魚池，並至農田澆水偷菜、牧場餵食偷收或點擊贊助箱喔！");
    return;
  }
  if (zoneId === "tent") openTentInfoModal();
  else if (zoneId === "farm") openFarmModal();
  else if (zoneId === "forest") openForestModal();
  else if (zoneId === "pond") openPondModal();
  else if (zoneId === "campfire") openCampfireModal();
  else if (zoneId === "animals") openAnimalsModal();
  else if (zoneId === "merchant") openMerchantModal();
  else if (zoneId === "airship") openAirshipModal();
  else if (zoneId === "sponsor_box") openSponsorBoxModal();
}

window.addEventListener("DOMContentLoaded", () => {
  world = new CampWorld($("campCanvas"), $("worldLabels"), store, {
    onZoneInteract: handleZoneInteract,
    onTentObjectClick: (obj) => { if (obj === "chest") openStorageModal("tent"); },
    onBuildSelect: (sel) => {
      const selBar = $("campBuildSelBar");
      const selTitle = $("campBuildSelTitle");
      const rotBtn = $("btnBuildRotate");
      const storeBtn = $("btnBuildStore");
      const chopBtn = $("btnBuildChop");
      const rotSlider = $("campBuildRotSlider");
      const rotDeg = $("campBuildRotDeg");
      if (selBar) selBar.classList.toggle("show", Boolean(sel));
      if (rotBtn) rotBtn.classList.toggle("show", Boolean(sel));
      if (storeBtn) storeBtn.style.display = sel && sel.isPlacedDecor ? "" : "none";
      if (chopBtn) chopBtn.style.display = sel && (sel.isTree || (sel.isPlacedDecor && !sel.isPlacedFurn)) ? "" : "none";
      if (selTitle) selTitle.textContent = sel ? sel.label : "";
      if (sel) {
        if (rotSlider) rotSlider.value = String(sel.rotDeg || 0);
        if (rotDeg) rotDeg.textContent = `${sel.rotDeg || 0}°`;
      }
    }
  });

  updateTopHud();

  setTimeout(() => {
    ["assets/camp_1f.jpg", "assets/rummikub_2f.jpg", "assets/dragongate_3f.jpg", "assets/sudoku_4f.jpg"].forEach((src) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      if (typeof img.decode === "function") img.decode().catch(() => {});
    });
  }, 500);

  const syncBuildRotUI = (deg) => {
    const rotSlider = $("campBuildRotSlider");
    const rotDeg = $("campBuildRotDeg");
    if (rotSlider && document.activeElement !== rotSlider) rotSlider.value = String(deg);
    if (rotDeg) rotDeg.textContent = `${deg}°`;
  };

  $("btnBuildMode").onclick = () => {
    closeModal();
    document.body.classList.add("in-build");
    $("campBuildOverlay").classList.add("show");
    world.setBuildMode(true);
    showToast("🛠️ 進入建造模式：點選設施或樹木即可移動、旋轉或砍除");
  };
  $("btnBuildDone").onclick = () => {
    world.setBuildMode(false);
    document.body.classList.remove("in-build");
    $("campBuildOverlay").classList.remove("show");
    showToast("✅ 已完成營地擺設");
  };
  const btnBuildCraft = $("btnBuildCraft");
  if (btnBuildCraft) btnBuildCraft.onclick = () => openCraftModal();
  const btnBuildStorage = $("btnBuildStorage");
  if (btnBuildStorage) btnBuildStorage.onclick = () => openStorageModal("island");
  $("btnBuildReset").onclick = () => {
    world.resetCampLayout();
  };
  $("btnBuildRotate").onclick = () => syncBuildRotUI(world.rotateSelectedBuildItem());
  $("btnBuildRotateBar").onclick = () => syncBuildRotUI(world.rotateSelectedBuildItem());
  const buildRotSlider = $("campBuildRotSlider");
  if (buildRotSlider) {
    buildRotSlider.addEventListener("pointerdown", (e) => e.stopPropagation());
    buildRotSlider.addEventListener("input", () => syncBuildRotUI(world.setSelectedBuildRotationDeg(buildRotSlider.value, false)));
    buildRotSlider.addEventListener("change", () => syncBuildRotUI(world.setSelectedBuildRotationDeg(buildRotSlider.value, true)));
  }
  const btnBuildStore = $("btnBuildStore");
  if (btnBuildStore) {
    btnBuildStore.onclick = () => {
      world.storeSelectedBuildItem();
    };
  }
  $("btnBuildChop").onclick = () => {
    world.removeSelectedBuildItem();
  };
  $("btnBuildDeselect").onclick = () => world.selectBuildItem(null);

  const btnCamMode = $("btnToggleCamMode");
  const controlHint = $("controlHint");
  if (btnCamMode) {
    btnCamMode.onclick = () => {
      const next = world.camGestureMode === "rotate" ? "pan" : "rotate";
      world.setCamGestureMode(next);
      const isRot = next === "rotate";
      btnCamMode.textContent = isRot ? "🎥 旋轉中" : "🖐️ 平移中";
      btnCamMode.classList.toggle("active", isRot);
      if (controlHint) {
        controlHint.textContent = isRot
          ? "單指旋轉視角 (0°~90°) · 雙指縮放與平移 · 點擊設備互動"
          : "單指平移地圖 · 雙指縮放與旋轉 · 點擊設備互動";
      }
    };
  }
  const btnResetCam = $("btnResetCam");
  if (btnResetCam) {
    btnResetCam.onclick = () => {
      world.resetCampCamera();
      showToast("🧭 視角已回正");
    };
  }

  $("btnOpenAccount").onclick = () => store.openHubModal("player");
  $("btnDailyClaim").onclick = () => store.claimDaily();
  $("btnReliefClaim").onclick = () => store.claimRelief();
  const handleExitVisit = () => {
    closeModal();
    if (world && world.mode === "tent") world.setMode("island");
    store.exitVisitMode();
  };
  const exitVisitBtn = $("btnExitVisit");
  if (exitVisitBtn) exitVisitBtn.onclick = handleExitVisit;
  const exitVisitBottomBtn = $("btnExitVisitBottom");
  if (exitVisitBottomBtn) exitVisitBottomBtn.onclick = handleExitVisit;
  $("btnOpenFriends").onclick = () => store.openHubModal("friends");
  $("btnOpenRadar").onclick = () => store.openHubModal("radar");
  $("btnOpenBag").onclick = () => openBagModal();
  const btnOpenVisitors = $("btnOpenVisitors");
  if (btnOpenVisitors) btnOpenVisitors.onclick = () => openVisitorLogsModal();
  $("modalClose").onclick = closeModal;
  let modalBackdropDown = false;
  $("modalBackdrop").addEventListener("pointerdown", (e) => { modalBackdropDown = (e.target === $("modalBackdrop")); });
  $("modalBackdrop").addEventListener("click", (e) => {
    if (modalBackdropDown && e.target === $("modalBackdrop") && Date.now() - modalOpenedAt > 250) closeModal();
    modalBackdropDown = false;
  });
  $("feedPromptClose").onclick = closeFeedPrompt;
  let feedBackdropDown = false;
  $("feedPromptBackdrop").addEventListener("pointerdown", (e) => { feedBackdropDown = (e.target === $("feedPromptBackdrop")); });
  $("feedPromptBackdrop").addEventListener("click", (e) => {
    if (feedBackdropDown && e.target === $("feedPromptBackdrop")) closeFeedPrompt();
    feedBackdropDown = false;
  });

  let globalGhostClickUntil = 0;
  let globalGhostX = 0;
  let globalGhostY = 0;
  let newPageLockUntil = 0;
  let lastBtnClick = { el: null, layer: "", x: -9999, y: -9999, at: 0 };

  window.__suppressGhostClickAt = (x, y, ms = 450) => {
    globalGhostClickUntil = performance.now() + ms;
    globalGhostX = x;
    globalGhostY = y;
  };

  window.__lockCampNewPage = (ms = 420) => {
    const until = performance.now() + ms;
    if (until > newPageLockUntil) newPageLockUntil = until;
  };

  // 自動偵測任何動態彈窗／通知或模式切換（如商店、好友、雷達、帳篷、建造模式），開啟瞬間鎖定誤觸
  const bodyOverlayObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "childList" && m.addedNodes.length) {
        for (const node of m.addedNodes) {
          if (node.nodeType === 1 && !node.classList?.contains("toast") && node.id !== "toast") {
            if (node.matches?.(".modal-backdrop, .hub-backdrop, [role='dialog'], .confirm-backdrop") || node.querySelector?.("button")) {
              window.__lockCampNewPage(420);
              break;
            }
          }
        }
      } else if (m.type === "attributes" && m.target?.classList) {
        const el = m.target;
        if (
          el.id === "feedPromptBackdrop" ||
          el.id === "furnPreviewBackdrop" ||
          el.id === "tentDecorOverlay" ||
          el.id === "campBuildOverlay"
        ) {
          if (el.classList.contains("active") || el.classList.contains("show") || el.style.display === "flex" || el.style.display === "block") {
            window.__lockCampNewPage(420);
          }
        }
      }
    }
  });
  bodyOverlayObserver.observe(document.body, { childList: true });
  ["feedPromptBackdrop", "furnPreviewBackdrop", "tentDecorOverlay", "campBuildOverlay"].forEach((id) => {
    const el = $(id);
    if (el) bodyOverlayObserver.observe(el, { attributes: true, attributeFilter: ["class", "style"] });
  });

  const blockIfNewPageLocked = (e) => {
    if (!e.isTrusted) return false;
    if (performance.now() < newPageLockUntil) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return true;
    }
    return false;
  };
  ["pointerdown", "pointerup", "touchstart"].forEach((ev) => {
    document.addEventListener(ev, (e) => {
      if (performance.now() < newPageLockUntil && e.isTrusted) {
        const interactive = e.target && e.target.closest
          ? e.target.closest("button, [role='button'], input, select, textarea, a, .world-label, .seed-pill, .plot-card, .shop-card, .modal-backdrop")
          : null;
        if (interactive) blockIfNewPageLocked(e);
      }
    }, true);
  });

  const getUiLayerKey = (el) => {
    if (!el || !el.closest) return "island";
    const modal = el.closest("#furnPreviewBackdrop, #feedPromptBackdrop, #modalBackdrop, #hubModalBackdrop, .modal-backdrop, .tent-decor-overlay, .top-hud, .camp-bottom-dock, #worldLabels");
    if (modal) return modal.id || modal.className || "overlay";
    return "island";
  };

  document.addEventListener("click", (e) => {
    if (blockIfNewPageLocked(e)) return;
    const now = performance.now();
    if (e.isTrusted && now < globalGhostClickUntil && Math.hypot(e.clientX - globalGhostX, e.clientY - globalGhostY) < 48) {
      e.preventDefault();
      e.stopImmediatePropagation();
      globalGhostClickUntil = 0;
      return;
    }
    const btn = e.target && e.target.closest ? e.target.closest("button, [role='button'], .world-label, a[href]") : null;
    if (!btn) return;
    const layer = getUiLayerKey(btn);
    if (
      lastBtnClick.el &&
      btn !== lastBtnClick.el &&
      (now - lastBtnClick.at) < 340 &&
      Math.hypot(e.clientX - lastBtnClick.x, e.clientY - lastBtnClick.y) < 48 &&
      (layer !== lastBtnClick.layer || (lastBtnClick.el.isConnected && btn.isConnected))
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    lastBtnClick = { el: btn, layer, x: e.clientX, y: e.clientY, at: now };
  }, true);

  const bindFastModalTaps = (container) => {
    if (!container) return;
    let fastTap = null;
    container.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      const btn = e.target && e.target.closest ? e.target.closest("button:not(:disabled)") : null;
      if (!btn || btn.dataset.hold || !container.contains(btn)) {
        fastTap = null;
        return;
      }
      fastTap = { id: e.pointerId, x: e.clientX, y: e.clientY, at: Date.now() };
    });
    container.addEventListener("pointercancel", () => { fastTap = null; });
    container.addEventListener("pointerup", (e) => {
      if (!fastTap || fastTap.id !== e.pointerId) return;
      const dx = e.clientX - fastTap.x;
      const dy = e.clientY - fastTap.y;
      const elapsed = Date.now() - fastTap.at;
      fastTap = null;
      if (Math.hypot(dx, dy) > 14 || elapsed > 600) return;
      const hitEl = document.elementFromPoint(e.clientX, e.clientY) || e.target;
      const btn = hitEl && hitEl.closest ? hitEl.closest("button:not(:disabled)") : null;
      if (!btn || !container.contains(btn)) return;
      // 全域封鎖緊接而來的原生 click（避免關閉或切換彈窗後誤觸下方／新跳出之按鈕）
      globalGhostClickUntil = performance.now() + 450;
      globalGhostX = e.clientX;
      globalGhostY = e.clientY;
      btn.click();
    });
  };
  bindFastModalTaps($("modalBody"));
  bindFastModalTaps($("feedPromptBody"));

  let shownVisitorSummary = false;
  const maybeShowVisitorSummary = () => {
    if (shownVisitorSummary || store.isVisiting()) return;
    const sum = store.getUnreadVisitorSummary ? store.getUnreadVisitorSummary() : { total: 0 };
    if (sum.total > 0) {
      shownVisitorSummary = true;
      const parts = [];
      if (sum.stealCount > 0) parts.push(`🥷 被偷 ${sum.stealCount} 次`);
      if (sum.waterCount > 0) parts.push(`💧 幫澆 ${sum.waterCount} 次`);
      showToast(`離開期間有好友來訪（${parts.join("・")}），快點擊下方「訪客」看看！`);
    }
  };

  let worldSyncRaf = 0;
  store.onChange(() => {
    updateTopHud();
    maybeShowVisitorSummary();
    if (cookTimingState || fishingTimingState) return;
    if (world) {
      world.applySkyMode(store.skyMode);
      if (!worldSyncRaf) {
        worldSyncRaf = requestAnimationFrame(() => {
          worldSyncRaf = 0;
          if (world) world.syncFromState();
        });
      }
    }
    refreshActiveModal();
  });

  let lastReadySig = "";
  setInterval(() => {
    const now = Date.now();
    const readyPlots = store.camp.plots.filter((p) => store.isPlotUnlocked(p.index) && p.cropId && store.getPlotProgress(p, now).state === "ready").map((p) => p.index);
    const readyForest = (store.camp.forestPlots || []).filter((p) => store.isForestPlotUnlocked(p.index) && p.treeId && store.getForestProgress(p, now).state === "ready").map((p) => p.index);
    const readyPond = (store.camp.pond || []).filter((s) => store.getFishProgress(s, now).ready).map((s) => s.uid);
    const readyEggs = store.camp.incubators.filter((e) => store.getEggProgress(e, now).ready).map((e) => e.uid);
    const readyAnis = store.camp.animals.filter((a) => store.getAnimalProgress(a, now).ready).map((a) => a.uid);
    const readyProds = store.camp.animals.filter((a) => store.getByproductProgress(a, now)?.ready).map((a) => a.uid);
    const readySig = `${readyPlots.join(",")}|${readyForest.join(",")}|${readyPond.join(",")}|${readyEggs.join(",")}|${readyAnis.join(",")}|${readyProds.join(",")}`;

    if (readySig !== lastReadySig) {
      lastReadySig = readySig;
      if (world) world.syncFromState();
      if (activeModal && ["farm", "forest", "animals", "pond"].includes(activeModal.type)) { refreshActiveModal(); return; }
    }

    if (activeModal && activeModal.type === "farm") {
      for (let i = 0; i < 24; i++) {
        if (!store.isPlotUnlocked(i)) continue;
        const p = store.camp.plots[i];
        if (!p || !p.cropId) continue;
        const prog = store.getPlotProgress(p, now);
        const bar = document.querySelector(`[data-plot-bar="${i}"]`), rem = document.querySelector(`[data-plot-rem="${i}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem) rem.textContent = formatDuration(prog.remSec);
      }
    } else if (activeModal && activeModal.type === "forest") {
      for (let i = 0; i < 9; i++) {
        if (!store.isForestPlotUnlocked(i)) continue;
        const p = (store.camp.forestPlots || [])[i];
        if (!p || !p.treeId) continue;
        const prog = store.getForestProgress(p, now);
        const bar = document.querySelector(`[data-forest-bar="${i}"]`), rem = document.querySelector(`[data-forest-rem="${i}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem) rem.textContent = formatDuration(prog.remSec);
      }
    } else if (activeModal && activeModal.type === "pond") {
      (store.camp.pond || []).forEach((slot) => {
        const prog = store.getFishProgress(slot, now);
        const f = FISH[slot.fishId];
        const favCrop = f?.favCrop ? CROPS[f.favCrop] : null;
        const bar = document.querySelector(`[data-pond-bar="${slot.uid}"]`), rem = document.querySelector(`[data-pond-rem="${slot.uid}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem && !prog.ready) {
          rem.textContent = `${formatDuration(prog.remSec)}${favCrop && !slot.fedCount ? ` · 愛${favCrop.name}` : ""}`;
        }
      });
    } else if (activeModal && activeModal.type === "animals") {
      store.camp.incubators.forEach((egg) => {
        const prog = store.getEggProgress(egg, now);
        const bar = document.querySelector(`[data-egg-bar="${egg.uid}"]`), rem = document.querySelector(`[data-egg-rem="${egg.uid}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem && !prog.ready) rem.textContent = formatDuration(prog.remSec);
      });
      store.camp.animals.forEach((ani) => {
        const prog = store.getAnimalProgress(ani, now);
        const bar = document.querySelector(`[data-ani-bar="${ani.uid}"]`), rem = document.querySelector(`[data-ani-rem="${ani.uid}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem && !prog.ready) rem.textContent = formatDuration(prog.remSec);
        const prod = store.getByproductProgress(ani, now);
        if (prod) {
          const pBar = document.querySelector(`[data-prod-bar="${ani.uid}"]`), pRem = document.querySelector(`[data-prod-rem="${ani.uid}"]`);
          if (pBar) pBar.style.width = `${Math.round(prod.pct * 100)}%`;
          if (pRem && !prod.ready) pRem.innerHTML = `${renderItemIcon(prod.byproduct.id, prod.byproduct.icon, "xs")} ${formatDuration(prod.remSec)}`;
        }
      });
    }
  }, 1000);
});
