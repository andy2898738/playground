import {
  SKIN_TONES,
  HAIR_COLORS,
  HAIRSTYLES,
  OUTFIT_SLOTS,
  CROPS,
  ANIMALS,
  RECIPES,
  ITEMS,
  UPGRADES,
  formatDuration
} from "./data.js";
import { CampStore } from "./state.js";
import { renderAvatarSVG } from "./svg-avatar.js";
import { LOCATION_ICONS, renderCampBackdropSVG } from "./icons.js";

const $ = (id) => document.getElementById(id);

const store = new CampStore();
let activeModal = null;
let draftAvatar = null;
let activeOutfitTab = "top";
let activeMerchantTab = "sell";
let activeCookStation = "campfire";
let cookTimingState = null;

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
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
}

function closeModal() {
  activeModal = null;
  $("modalBackdrop").classList.remove("active");
  $("modalBody").innerHTML = "";
  stopCookTiming();
}

function openModal(type, title, renderFn) {
  activeModal = { type, title, renderFn };
  $("modalTitle").textContent = title;
  $("modalBackdrop").classList.add("active");
  renderFn();
}

function refreshActiveModal() {
  if (activeModal && typeof activeModal.renderFn === "function" && activeModal.type !== "avatar") {
    activeModal.renderFn();
  }
}

// ==========================================
// 1. 角色建立 / 衣櫃換裝（2D 向量紙娃娃即時預覽）
// ==========================================
function openAvatarModal(isFirstSetup = false) {
  draftAvatar = { ...store.camp.avatar };
  activeOutfitTab = "top";

  openModal("avatar", isFirstSetup ? "✨ 建立你的求生角色" : "🪞 帳篷衣櫃・造型與服裝", () => {
    const body = $("modalBody");
    body.innerHTML = `
      <div class="avatar-editor">
        <div class="avatar-preview-wrap">
          <div id="avatarPreviewStage" class="avatar-preview-stage"></div>
          <div class="preview-hint">2D 紙娃娃即時預覽</div>
        </div>
        <div class="avatar-controls">
          <div class="ctrl-section">
            <div class="ctrl-label">性別與體型</div>
            <div class="chip-row" id="genderRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">膚色</div>
            <div class="swatch-row" id="skinRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">2026 流行髮型</div>
            <div class="chip-row wrap" id="hairStyleRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">髮色</div>
            <div class="swatch-row" id="hairColorRow"></div>
          </div>
          <div class="ctrl-section">
            <div class="ctrl-label">服裝系統（基礎免費＋商店解鎖）</div>
            <div class="subtabs" id="outfitSlotTabs"></div>
            <div class="outfit-grid" id="outfitGrid"></div>
          </div>
          <div class="modal-footer-actions">
            <button type="button" class="btn-primary full" id="btnSaveAvatar">
              ${isFirstSetup ? "⛺ 完成創角，開始求生！" : "💾 儲存造型"}
            </button>
          </div>
        </div>
      </div>
    `;

    const stage = $("avatarPreviewStage");

    const syncPreview = () => {
      stage.innerHTML = renderAvatarSVG(draftAvatar, "paperdoll-svg preview-svg");
      renderAvatarControls();
    };

    const renderAvatarControls = () => {
      // 性別
      $("genderRow").innerHTML = [
        { id: "female", label: "♀ 女生" },
        { id: "male", label: "♂ 男生" }
      ]
        .map(
          (g) =>
            `<button type="button" class="chip ${draftAvatar.gender === g.id ? "active" : ""}" data-gender="${g.id}">${g.label}</button>`
        )
        .join("");
      $("genderRow").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          draftAvatar.gender = b.dataset.gender;
          syncPreview();
        };
      });

      // 膚色
      $("skinRow").innerHTML = SKIN_TONES.map(
        (s) =>
          `<button type="button" class="swatch ${draftAvatar.skin === s.id ? "active" : ""}" style="background:${s.hex}" title="${s.name}" data-skin="${s.id}"></button>`
      ).join("");
      $("skinRow").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          draftAvatar.skin = b.dataset.skin;
          syncPreview();
        };
      });

      // 2026 髮型
      $("hairStyleRow").innerHTML = HAIRSTYLES.map(
        (h) =>
          `<button type="button" class="chip ${draftAvatar.hairStyle === h.id ? "active" : ""}" data-hair="${h.id}">${h.name}</button>`
      ).join("");
      $("hairStyleRow").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          draftAvatar.hairStyle = b.dataset.hair;
          syncPreview();
        };
      });

      // 髮色
      $("hairColorRow").innerHTML = HAIR_COLORS.map(
        (c) =>
          `<button type="button" class="swatch ${draftAvatar.hairColor === c.id ? "active" : ""}" style="background:${c.hex}" title="${c.name}" data-hcolor="${c.id}"></button>`
      ).join("");
      $("hairColorRow").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          draftAvatar.hairColor = b.dataset.hcolor;
          syncPreview();
        };
      });

      // 服裝槽位
      const slotNames = { top: "上衣", bottom: "下裝", shoes: "鞋子", hat: "頭飾", back: "背飾" };
      $("outfitSlotTabs").innerHTML = Object.entries(slotNames)
        .map(
          ([k, v]) =>
            `<button type="button" class="subtab ${activeOutfitTab === k ? "active" : ""}" data-slot="${k}">${v}</button>`
        )
        .join("");
      $("outfitSlotTabs").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          activeOutfitTab = b.dataset.slot;
          renderAvatarControls();
        };
      });

      // 服裝卡片
      const list = OUTFIT_SLOTS[activeOutfitTab] || [];
      $("outfitGrid").innerHTML = list
        .map((item) => {
          const owned = store.camp.ownedOutfits.includes(item.id);
          const equipped = draftAvatar[activeOutfitTab] === item.id;
          return `
            <button type="button" class="outfit-card ${equipped ? "active" : ""}" data-oid="${item.id}">
              <span class="outfit-dot" style="background:${item.color || "transparent"};border:${item.color ? "none" : "1px dashed #94a3b8"}"></span>
              <span class="outfit-name">${item.name}</span>
              <span class="outfit-price">${owned ? (equipped ? "已穿著" : "已擁有") : `💰 ${item.price}`}</span>
            </button>
          `;
        })
        .join("");
      $("outfitGrid").querySelectorAll("button").forEach((b) => {
        b.onclick = () => {
          const id = b.dataset.oid;
          const owned = store.camp.ownedOutfits.includes(id);
          if (!owned) {
            if (!store.buyOrEquipOutfit(activeOutfitTab, id)) return;
          }
          draftAvatar[activeOutfitTab] = id;
          syncPreview();
        };
      });
    };

    syncPreview();

    $("btnSaveAvatar").onclick = () => {
      store.saveAvatar(draftAvatar, true);
      renderStageCharacters();
      closeModal();
    };
  });
}

// ==========================================
// 2. 戶外農地系統
// ==========================================
let selectedSeedCropId = "sweet_potato";

function openFarmModal() {
  openModal("farm", "🌱 戶外農地（離線照常成長）", () => {
    const unlocked = store.getUnlockedPlotCount();
    const now = Date.now();
    const body = $("modalBody");

    const seedPickerHtml = Object.values(CROPS)
      .map((c) => {
        const have = store.camp.bag[`seed_${c.id}`] || 0;
        const priceLabel = c.seedPrice === 0 ? "免費無限" : have > 0 ? `庫存 ${have}` : `💰${c.seedPrice}`;
        return `
          <button type="button" class="seed-pill ${selectedSeedCropId === c.id ? "active" : ""}" data-crop="${c.id}">
            <span>${c.icon} ${c.name}</span>
            <small>${formatDuration(c.growSec)} · ${priceLabel}</small>
          </button>
        `;
      })
      .join("");

    const plotsHtml = store.camp.plots
      .map((p, idx) => {
        if (idx >= unlocked) {
          return `<div class="plot-card locked"><div>🔒</div><small>未開墾</small></div>`;
        }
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
              <div class="plot-icon">${c.icon}</div>
              <div class="plot-title">${c.name}</div>
              <small class="ready-tag">✨ 點擊收成</small>
            </button>
          `;
        }
        return `
          <div class="plot-card growing" data-plot-state="growing" data-plot-idx="${idx}">
            <div class="plot-icon">${c.icon}</div>
            <div class="plot-title">${c.name}</div>
            <div class="mini-bar"><span data-plot-bar="${idx}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
            <small data-plot-rem="${idx}">${formatDuration(prog.remSec)}</small>
            ${
              p.watered
                ? `<span class="watered-badge">💧已加速</span>`
                : `<button type="button" class="btn-tiny" data-water="${idx}">💧澆水 -20%</button>`
            }
          </div>
        `;
      })
      .join("");

    body.innerHTML = `
      <div class="panel-tip">選擇上方種子，點擊下方空地立即種植！<b>地瓜苗永久免費</b>，破產也能隨時東山再起。</div>
      <div class="seed-picker">${seedPickerHtml}</div>
      <div class="action-bar">
        <button type="button" class="btn-gold" id="btnHarvestAll">🌾 一鍵收成全部</button>
        <button type="button" class="btn-secondary" id="btnPlantAll">🌱 空地全種「${CROPS[selectedSeedCropId].name}」</button>
      </div>
      <div class="plots-grid">${plotsHtml}</div>
    `;

    body.querySelectorAll("[data-crop]").forEach((b) => {
      b.onclick = () => {
        selectedSeedCropId = b.dataset.crop;
        refreshActiveModal();
      };
    });
    body.querySelectorAll("[data-plant]").forEach((b) => {
      b.onclick = () => {
        store.plantPlot(Number(b.dataset.plant), selectedSeedCropId);
      };
    });
    body.querySelectorAll("[data-water]").forEach((b) => {
      b.onclick = () => {
        store.waterPlot(Number(b.dataset.water));
      };
    });
    body.querySelectorAll("[data-harvest]").forEach((b) => {
      b.onclick = () => {
        store.harvestPlot(Number(b.dataset.harvest));
      };
    });
    $("btnHarvestAll").onclick = () => store.harvestAllReady();
    $("btnPlantAll").onclick = () => {
      let planted = 0;
      for (let i = 0; i < unlocked; i++) {
        if (!store.camp.plots[i].cropId) {
          if (store.plantPlot(i, selectedSeedCropId)) planted++;
          else break;
        }
      }
      if (planted === 0) showToast("🌱 目前沒有空地或金幣不足");
    };
  });
}

// ==========================================
// 3. 營火與料理台（含 3 秒抓火候小遊戲）
// ==========================================
function stopCookTiming() {
  if (cookTimingState && cookTimingState.raf) cancelAnimationFrame(cookTimingState.raf);
  cookTimingState = null;
}

function startCookTiming(recipeId) {
  stopCookTiming();
  const recipe = RECIPES.find((r) => r.id === recipeId);
  if (!recipe || !store.canCook(recipe)) {
    store.cookRecipe(recipeId, false);
    return;
  }

  const area = $("cookMiniGame");
  if (!area) {
    store.cookRecipe(recipeId, false);
    return;
  }
  area.innerHTML = `
    <div class="fire-game-box">
      <div class="fire-game-title">🔥 抓準火候烹調「${recipe.name}」（綠色區 +25% 完美小費！）</div>
      <div class="fire-track">
        <div class="fire-sweet"></div>
        <div class="fire-cursor" id="fireCursor"></div>
      </div>
      <button type="button" class="btn-gold full" id="btnHitFire">🔥 就是現在・起鍋！</button>
    </div>
  `;

  const start = performance.now();
  const state = { pos: 0, raf: 0 };
  cookTimingState = state;

  const loop = (now) => {
    const t = ((now - start) / 1000) * 1.45;
    state.pos = (Math.sin(t * Math.PI) + 1) / 2; // 0..1
    const cur = $("fireCursor");
    if (cur) cur.style.left = `${state.pos * 100}%`;
    state.raf = requestAnimationFrame(loop);
  };
  state.raf = requestAnimationFrame(loop);

  $("btnHitFire").onclick = () => {
    const perfect = state.pos >= 0.38 && state.pos <= 0.62;
    stopCookTiming();
    store.cookRecipe(recipeId, perfect);
  };
}

function openCampfireModal() {
  const hasKitchen = store.hasUpgrade("kitchen");
  if (!hasKitchen) activeCookStation = "campfire";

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
          ? `<div class="lock-banner">
              <div>🔒 尚未解鎖料理台！解鎖後可製作高價濃湯、烤鴨、煙燻培根、牛排與 580 幣複合料理。</div>
              <button type="button" class="btn-gold" id="btnQuickUnlockKitchen">解鎖料理台（💰 100 幣）</button>
            </div>`
          : ""
      }
      <div id="cookMiniGame"></div>
      <div class="recipe-list">
        ${recipes
          .map((r) => {
            const ingText = Object.entries(r.ingredients)
              .map(([id, n]) => {
                const it = ITEMS[id];
                const have = store.camp.bag[id] || 0;
                return `<span class="${have >= n ? "ok" : "lack"}">${it.icon}${it.name} ${have}/${n}</span>`;
              })
              .join(" ＋ ");
            const ok = store.canCook(r);
            return `
              <div class="recipe-card">
                <div class="recipe-main">
                  <div class="recipe-title">${r.icon} ${r.name} <span class="price-tag">賣 💰${r.sellPrice}</span></div>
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

    body.querySelectorAll("[data-st]").forEach((b) => {
      b.onclick = () => {
        activeCookStation = b.dataset.st;
        stopCookTiming();
        refreshActiveModal();
      };
    });
    const unlockBtn = $("btnQuickUnlockKitchen");
    if (unlockBtn) {
      unlockBtn.onclick = () => store.buyUpgrade("kitchen");
    }
    body.querySelectorAll("[data-cook]").forEach((b) => {
      b.onclick = () => store.cookRecipe(b.dataset.cook, false);
    });
    body.querySelectorAll("[data-fire]").forEach((b) => {
      b.onclick = () => startCookTiming(b.dataset.fire);
    });
  });
}

// ==========================================
// 4. 動物系統（孵蛋巢 ＋ 牧場飼養 ＋ 肉品加工）
// ==========================================
function openAnimalsModal() {
  openModal("animals", "🥚 孵蛋巢與動物牧場", () => {
    const body = $("modalBody");
    const now = Date.now();
    const cap = store.getPenCapacity();
    const used = store.getCurrentAnimalSlotsUsed();

    const eggsInBag = Object.values(ANIMALS)
      .map((a) => ({ a, count: store.camp.bag[`egg_${a.id}`] || 0 }))
      .filter((x) => x.count > 0);

    body.innerHTML = `
      <div class="panel-tip">
        牧場空間：<b>${used} / ${cap}</b>（包含孵化中與飼養中）。餵食農作物可讓動物<b>成長加速 50%</b>！
      </div>

      <div class="section-head">🪺 放入動物蛋孵化</div>
      <div class="chip-row wrap">
        ${
          eggsInBag.length > 0
            ? eggsInBag
                .map(
                  ({ a, count }) =>
                    `<button type="button" class="btn-secondary" data-incubate="${a.id}">${a.icon} 孵化 ${a.eggName}（持有 ${count}）</button>`
                )
                .join("")
            : `<span class="muted">背包目前沒有動物蛋，請到「⚓ 碼頭商人」購買！</span>`
        }
      </div>

      <div class="section-head">⏳ 孵化中（${store.camp.incubators.length}）</div>
      <div class="card-list">
        ${
          store.camp.incubators.length === 0
            ? `<div class="muted">孵蛋巢目前空空的。</div>`
            : store.camp.incubators
                .map((egg) => {
                  const a = ANIMALS[egg.animalId];
                  const prog = store.getEggProgress(egg, now);
                  return `
                    <div class="item-row">
                      <div>
                        <b>${a.icon} ${a.eggName}</b>
                        <div class="mini-bar"><span data-egg-bar="${egg.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
                        <small data-egg-rem="${egg.uid}">${prog.ready ? "✨ 已準備破殼！" : `剩餘 ${formatDuration(prog.remSec)}`}</small>
                      </div>
                      <button type="button" class="btn-gold btn-sm" data-hatch="${egg.uid}" ${prog.ready ? "" : "disabled"}>🐣 破殼</button>
                    </div>
                  `;
                })
                .join("")
        }
      </div>

      <div class="section-head">🐾 牧場飼養中（${store.camp.animals.length}）</div>
      <div class="card-list">
        ${
          store.camp.animals.length === 0
            ? `<div class="muted">圍欄裡還沒有動物喔，快去孵一顆蛋吧！</div>`
            : store.camp.animals
                .map((ani) => {
                  const a = ANIMALS[ani.animalId];
                  const prog = store.getAnimalProgress(ani, now);
                  return `
                    <div class="item-row">
                      <div>
                        <b>${a.animalIcon} ${a.name}</b> ${ani.fedCount > 0 ? `<span class="tag-boost">🥕加速中</span>` : ""}
                        <div class="mini-bar"><span data-ani-bar="${ani.uid}" style="width:${Math.round(prog.pct * 100)}%"></span></div>
                        <small data-ani-rem="${ani.uid}">${prog.ready ? `✨ 已長大！可加工為 ${a.meatIcon}${a.meatName}（直賣 ${a.meatSellPrice} 幣）` : `成長剩餘 ${formatDuration(prog.remSec)}`}</small>
                      </div>
                      <div class="row-actions">
                        ${
                          !prog.ready && ani.fedCount === 0
                            ? `<button type="button" class="btn-secondary btn-sm" data-feed="${ani.uid}">🥕餵作物</button>`
                            : ""
                        }
                        <button type="button" class="btn-primary btn-sm" data-meat="${ani.uid}" ${prog.ready ? "" : "disabled"}>📦加工肉品</button>
                      </div>
                    </div>
                  `;
                })
                .join("")
        }
      </div>
    `;

    body.querySelectorAll("[data-incubate]").forEach((b) => {
      b.onclick = () => store.startIncubate(b.dataset.incubate);
    });
    body.querySelectorAll("[data-hatch]").forEach((b) => {
      b.onclick = () => store.hatchEgg(b.dataset.hatch);
    });
    body.querySelectorAll("[data-feed]").forEach((b) => {
      b.onclick = () => store.feedAnimal(b.dataset.feed);
    });
    body.querySelectorAll("[data-meat]").forEach((b) => {
      b.onclick = () => store.processAnimalToMeat(b.dataset.meat);
    });
  });
}

// ==========================================
// 5. 碼頭商人（收購賣錢 / 買蛋買種子 / 營地升級）
// ==========================================
function openMerchantModal() {
  openModal("merchant", "⚓ 碼頭商人・收購與商店", () => {
    const body = $("modalBody");
    let contentHtml = "";

    if (activeMerchantTab === "sell") {
      const sellables = Object.entries(store.camp.bag)
        .filter(([id, qty]) => qty > 0 && ITEMS[id] && ITEMS[id].sellPrice > 0)
        .map(([id, qty]) => ({ item: ITEMS[id], qty }));

      const totalVal = sellables.reduce((s, x) => s + x.item.sellPrice * x.qty, 0);

      contentHtml = `
        <div class="action-bar">
          <button type="button" class="btn-gold full" id="btnSellAll" ${totalVal > 0 ? "" : "disabled"}>
            💰 一鍵賣出全部作物／肉品／料理（共 +${totalVal} 幣）
          </button>
        </div>
        <div class="card-list">
          ${
            sellables.length === 0
              ? `<div class="muted">背包目前沒有可販賣的成品，先去種菜、養動物或營火料理吧！</div>`
              : sellables
                  .map(
                    ({ item, qty }) => `
                  <div class="item-row">
                    <div><b>${item.icon} ${item.name}</b> <small>x${qty} · 單價 💰${item.sellPrice}</small></div>
                    <div class="row-actions">
                      <button type="button" class="btn-secondary btn-sm" data-sell1="${item.id}">賣 1</button>
                      <button type="button" class="btn-gold btn-sm" data-sellall="${item.id}">全賣 (+${item.sellPrice * qty})</button>
                    </div>
                  </div>
                `
                  )
                  .join("")
          }
        </div>
      `;
    } else if (activeMerchantTab === "eggs") {
      contentHtml = `
        <div class="section-head">🥚 購買動物蛋</div>
        <div class="card-list">
          ${Object.values(ANIMALS)
            .map(
              (a) => `
            <div class="item-row">
              <div>
                <b>${a.icon} ${a.eggName}</b> <span class="price-tag">💰${a.eggPrice}</span>
                <small>孵 ${formatDuration(a.hatchSec)} ＋ 養 ${formatDuration(a.growSec)} → ${a.meatName}(${a.meatSellPrice}幣)</small>
              </div>
              <button type="button" class="btn-primary btn-sm" data-buy="egg_${a.id}">購買</button>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="section-head">🌱 購買作物種子</div>
        <div class="card-list">
          ${Object.values(CROPS)
            .map(
              (c) => `
            <div class="item-row">
              <div>
                <b>${c.icon} ${c.seedName}</b> <span class="price-tag">${c.seedPrice === 0 ? "免費" : `💰${c.seedPrice}`}</span>
                <small>成長 ${formatDuration(c.growSec)} · 生菜 ${c.sellPrice} 幣</small>
              </div>
              <button type="button" class="btn-secondary btn-sm" data-buy="seed_${c.id}">領取/購買</button>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    } else {
      contentHtml = `
        <div class="card-list">
          ${UPGRADES.map((u) => {
            const done = store.hasUpgrade(u.id);
            const locked = u.requires && !store.hasUpgrade(u.requires);
            return `
              <div class="item-row">
                <div>
                  <b>${u.icon} ${u.name}</b>
                  <small>${u.desc}</small>
                </div>
                <button type="button" class="${done ? "btn-secondary" : "btn-gold"} btn-sm" data-up="${u.id}" ${done || locked ? "disabled" : ""}>
                  ${done ? "✅ 已完成" : locked ? "🔒 需前置" : `💰 ${u.price}`}
                </button>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }

    body.innerHTML = `
      <div class="subtabs">
        <button type="button" class="subtab ${activeMerchantTab === "sell" ? "active" : ""}" data-mtab="sell">💰 賣出變現</button>
        <button type="button" class="subtab ${activeMerchantTab === "eggs" ? "active" : ""}" data-mtab="eggs">🥚 蛋與種子</button>
        <button type="button" class="subtab ${activeMerchantTab === "upgrades" ? "active" : ""}" data-mtab="upgrades">🔨 營地升級</button>
      </div>
      ${contentHtml}
    `;

    body.querySelectorAll("[data-mtab]").forEach((b) => {
      b.onclick = () => {
        activeMerchantTab = b.dataset.mtab;
        refreshActiveModal();
      };
    });
    const sellAllBtn = $("btnSellAll");
    if (sellAllBtn) sellAllBtn.onclick = () => store.sellAllProduce();
    body.querySelectorAll("[data-sell1]").forEach((b) => {
      b.onclick = () => store.sellItem(b.dataset.sell1, 1);
    });
    body.querySelectorAll("[data-sellall]").forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.sellall;
        store.sellItem(id, store.camp.bag[id] || 0);
      };
    });
    body.querySelectorAll("[data-buy]").forEach((b) => {
      b.onclick = () => store.buyItem(b.dataset.buy, 1);
    });
    body.querySelectorAll("[data-up]").forEach((b) => {
      b.onclick = () => store.buyUpgrade(b.dataset.up);
    });
  });
}

// ==========================================
// 6. 帳篷儲物箱 & 背包
// ==========================================
function openChestModal() {
  openModal("chest", `📦 帳篷儲物箱（${store.getTotalChestCount()} / ${store.getChestCapacity()}）`, () => {
    const body = $("modalBody");
    const bagList = Object.entries(store.camp.bag).filter(([id, q]) => q > 0 && ITEMS[id]);
    const chestList = Object.entries(store.camp.chest).filter(([id, q]) => q > 0 && ITEMS[id]);

    body.innerHTML = `
      <div class="two-col">
        <div>
          <div class="section-head">🎒 隨身背包（點擊存入）</div>
          <div class="card-list">
            ${
              bagList.length === 0
                ? `<div class="muted">背包空空的</div>`
                : bagList
                    .map(([id, qty]) => {
                      const it = ITEMS[id];
                      if (!it) return "";
                      return `<div class="item-row"><span>${it.icon} ${it.name} x${qty}</span><button type="button" class="btn-secondary btn-sm" data-put="${id}">存入 →</button></div>`;
                    })
                    .join("")
            }
          </div>
        </div>
        <div>
          <div class="section-head">📦 儲物箱（點擊取出）</div>
          <div class="card-list">
            ${
              chestList.length === 0
                ? `<div class="muted">儲物箱目前沒有物品</div>`
                : chestList
                    .map(([id, qty]) => {
                      const it = ITEMS[id];
                      if (!it) return "";
                      return `<div class="item-row"><span>${it.icon} ${it.name} x${qty}</span><button type="button" class="btn-primary btn-sm" data-take="${id}">← 取出</button></div>`;
                    })
                    .join("")
            }
          </div>
        </div>
      </div>
    `;

    body.querySelectorAll("[data-put]").forEach((b) => {
      b.onclick = () => store.moveToChest(b.dataset.put, 1);
    });
    body.querySelectorAll("[data-take]").forEach((b) => {
      b.onclick = () => store.takeFromChest(b.dataset.take, 1);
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
                .map(([id, qty]) => {
                  const it = ITEMS[id];
                  return `
                    <div class="item-row">
                      <span>${it.icon} <b>${it.name}</b> x${qty}</span>
                      <span class="muted">${it.sellPrice > 0 ? `可賣 💰${it.sellPrice}/個` : "材料／消耗品"}</span>
                    </div>
                  `;
                })
                .join("")
        }
      </div>
    `;
  });
}

// ==========================================
// 7. 區域互動分派 & 帳篷室內切換
// ==========================================
function handleZoneInteract(zoneId) {
  if (zoneId === "tent") {
    enterTentInterior();
  } else if (zoneId === "farm") {
    openFarmModal();
  } else if (zoneId === "campfire") {
    openCampfireModal();
  } else if (zoneId === "animals") {
    openAnimalsModal();
  } else if (zoneId === "merchant") {
    openMerchantModal();
  }
}

function enterTentInterior() {
  $("mapPins").classList.add("hidden");
  $("tentRoom").classList.add("active");
  renderStageCharacters();
  updateMapBadges();
}

function exitTentInterior() {
  $("tentRoom").classList.remove("active");
  $("mapPins").classList.remove("hidden");
}

function renderStageCharacters() {
  const html = renderAvatarSVG(store.camp.avatar, "paperdoll-svg stage-svg");
  const hero = $("heroStageChar");
  const tentHero = $("tentHeroChar");
  if (hero) hero.innerHTML = html;
  if (tentHero) tentHero.innerHTML = html;
}

function updateMapBadges() {
  const now = Date.now();
  const camp = store.camp;
  const unlocked = store.getUnlockedPlotCount();

  // 1. 帳篷儲物箱數量
  const chestUsed = store.getTotalChestCount();
  const chestCap = store.getChestCapacity();
  const bTent = $("badgeTent");
  if (bTent) {
    bTent.textContent = `📦 ${chestUsed}/${chestCap}`;
    bTent.className = "pin-badge show";
  }
  const tentSub = $("tentChestSub");
  if (tentSub) tentSub.textContent = `${chestUsed} / ${chestCap}`;

  // 2. 農地可收成提示
  const readyCrops = camp.plots
    .slice(0, unlocked)
    .filter((p) => p.cropId && store.getPlotProgress(p, now).state === "ready").length;
  const growingCrops = camp.plots
    .slice(0, unlocked)
    .filter((p) => p.cropId && store.getPlotProgress(p, now).state === "growing").length;
  const bFarm = $("badgeFarm");
  if (bFarm) {
    if (readyCrops > 0) {
      bFarm.textContent = `✨ ${readyCrops} 可收成`;
      bFarm.className = "pin-badge show ready";
    } else if (growingCrops > 0) {
      bFarm.textContent = `🌱 ${growingCrops} 成長中`;
      bFarm.className = "pin-badge show";
    } else {
      bFarm.textContent = "可播種";
      bFarm.className = "pin-badge show";
    }
  }

  // 3. 營火＆料理可製作數
  const cookable = RECIPES.filter((r) => store.canCook(r)).length;
  const bFire = $("badgeCampfire");
  if (bFire) {
    if (cookable > 0) {
      bFire.textContent = `🍳 ${cookable} 可料理`;
      bFire.className = "pin-badge show ready";
    } else {
      bFire.textContent = store.hasUpgrade("kitchen") ? "料理台已開" : "營火直烤";
      bFire.className = "pin-badge show";
    }
  }

  // 4. 動物牧場就緒數
  const readyEggs = camp.incubators.filter((e) => store.getEggProgress(e, now).ready).length;
  const readyAnis = camp.animals.filter((a) => store.getAnimalProgress(a, now).ready).length;
  const bAni = $("badgeAnimals");
  if (bAni) {
    const totalReady = readyEggs + readyAnis;
    if (totalReady > 0) {
      bAni.textContent = `✨ ${totalReady} 就緒`;
      bAni.className = "pin-badge show ready";
    } else {
      bAni.textContent = `${store.getCurrentAnimalSlotsUsed()}/${store.getPenCapacity()} 隻`;
      bAni.className = "pin-badge show";
    }
  }

  // 5. 碼頭商人可賣總額
  const sellVal = Object.entries(camp.bag).reduce((sum, [id, qty]) => {
    const it = ITEMS[id];
    return sum + (it && it.sellPrice > 0 && qty > 0 ? it.sellPrice * qty : 0);
  }, 0);
  const bMerch = $("badgeMerchant");
  if (bMerch) {
    if (sellVal > 0) {
      bMerch.textContent = `💰 可賣 +${sellVal}`;
      bMerch.className = "pin-badge show ready";
    } else {
      bMerch.textContent = "商店・升級";
      bMerch.className = "pin-badge show";
    }
  }
}

// ==========================================
// 8. 初始化啟動（2D 平面模式）
// ==========================================
window.addEventListener("DOMContentLoaded", () => {
  // 繪製 2D 浮空營地全景與 5 個平面地點 Icon
  const bg = $("campBackdrop");
  if (bg) bg.innerHTML = renderCampBackdropSVG();

  document.querySelectorAll(".pin-icon[data-icon]").forEach((el) => {
    const key = el.dataset.icon;
    if (LOCATION_ICONS[key]) el.innerHTML = LOCATION_ICONS[key];
  });

  document.querySelectorAll(".map-pin[data-zone]").forEach((btn) => {
    btn.onclick = () => handleZoneInteract(btn.dataset.zone);
  });

  $("heroStageChar").onclick = () => openAvatarModal(false);

  updateTopHud();
  renderStageCharacters();
  updateMapBadges();

  $("btnBackLobby").onclick = () => store.exitToLobby();
  $("btnOpenBag").onclick = () => openBagModal();
  $("btnOpenWardrobe").onclick = () => openAvatarModal(false);
  $("modalClose").onclick = closeModal;
  $("modalBackdrop").addEventListener("click", (e) => {
    if (e.target === $("modalBackdrop")) closeModal();
  });

  // 帳篷室內快速按鈕
  $("btnTentChest").onclick = () => openChestModal();
  $("btnTentWardrobe").onclick = () => openAvatarModal(false);
  $("btnTentExit").onclick = () => exitTentInterior();

  // 狀態變更時同步 HUD、2D 角色、地圖氣泡與開啟中的視窗
  let lastAvatarSig = JSON.stringify(store.camp.avatar);
  store.onChange(() => {
    updateTopHud();
    updateMapBadges();
    const sig = JSON.stringify(store.camp.avatar);
    if (sig !== lastAvatarSig) {
      lastAvatarSig = sig;
      renderStageCharacters();
    }
    if (activeModal && activeModal.type === "avatar" && store.camp.created && !draftAvatar) {
      closeModal();
    } else {
      refreshActiveModal();
    }
  });

  // 每秒輕量更新倒數計時條（不重繪整份 DOM，避免吞掉點擊）
  let lastReadySig = "";
  setInterval(() => {
    const now = Date.now();
    const unlocked = store.getUnlockedPlotCount();
    const readyPlots = store.camp.plots
      .slice(0, unlocked)
      .map((p) => (p.cropId && store.getPlotProgress(p, now).state === "ready" ? p.index : -1))
      .filter((x) => x >= 0);
    const readyEggs = store.camp.incubators
      .filter((e) => store.getEggProgress(e, now).ready)
      .map((e) => e.uid);
    const readyAnis = store.camp.animals
      .filter((a) => store.getAnimalProgress(a, now).ready)
      .map((a) => a.uid);
    const readySig = `${readyPlots.join(",")}|${readyEggs.join(",")}|${readyAnis.join(",")}`;

    if (readySig !== lastReadySig) {
      lastReadySig = readySig;
      updateMapBadges();
      if (activeModal && ["farm", "animals"].includes(activeModal.type)) {
        refreshActiveModal();
        return;
      }
    }

    if (activeModal && activeModal.type === "farm") {
      for (let i = 0; i < unlocked; i++) {
        const p = store.camp.plots[i];
        if (!p || !p.cropId) continue;
        const prog = store.getPlotProgress(p, now);
        const bar = document.querySelector(`[data-plot-bar="${i}"]`);
        const rem = document.querySelector(`[data-plot-rem="${i}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem) rem.textContent = formatDuration(prog.remSec);
      }
    } else if (activeModal && activeModal.type === "animals") {
      store.camp.incubators.forEach((egg) => {
        const prog = store.getEggProgress(egg, now);
        const bar = document.querySelector(`[data-egg-bar="${egg.uid}"]`);
        const rem = document.querySelector(`[data-egg-rem="${egg.uid}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem && !prog.ready) rem.textContent = `剩餘 ${formatDuration(prog.remSec)}`;
      });
      store.camp.animals.forEach((ani) => {
        const prog = store.getAnimalProgress(ani, now);
        const bar = document.querySelector(`[data-ani-bar="${ani.uid}"]`);
        const rem = document.querySelector(`[data-ani-rem="${ani.uid}"]`);
        if (bar) bar.style.width = `${Math.round(prog.pct * 100)}%`;
        if (rem && !prog.ready) rem.textContent = `成長剩餘 ${formatDuration(prog.remSec)}`;
      });
    }
  }, 1000);

  // 首次登島自動開啟角色建立視窗
  setTimeout(() => {
    if (!store.camp.created) {
      openAvatarModal(true);
    }
  }, 320);
});
