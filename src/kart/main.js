import * as THREE from "three";
import { buildTrackData, TRACK_CONFIGS } from "./tracks.js";
import {
  createKartState,
  stepKartPhysics,
  resolveKartCollisions,
  triggerMiniTurbo,
  activateNitro,
  resetKartToTrack
} from "./physics.js";
import {
  ITEM_TYPES,
  createItemManager,
  stepItemBoxes,
  stepItemEntities,
  useKartItem
} from "./items.js";
import { AI_RACER_PRESETS, stepAIController } from "./ai.js";
import { KART_GARAGE, getKartSpec, buildDetailedKartMesh } from "./karts.js";
import { KartRenderer3D } from "./renderer3d.js";
import { KartRoomClient } from "./rtdb.js";
import { kartAudio } from "./audio.js";

(function () {
  "use strict";

  function safeGet(k, fb = "") {
    try { return localStorage.getItem(k) || fb; } catch (e) { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function nowHHMM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  }
  function fmtRaceTime(ms) {
    const totalMs = Math.max(0, Math.floor(ms));
    const min = Math.floor(totalMs / 60000);
    const sec = Math.floor((totalMs % 60000) / 1000);
    const cs = Math.floor((totalMs % 1000) / 10);
    return `${String(min).padStart(2, "0")}:${String(sec).padStart(2, "0")}.${String(cs).padStart(2, "0")}`;
  }
  function ordinal(n) {
    return n === 1 ? "1st" : n === 2 ? "2nd" : n === 3 ? "3rd" : `${n}th`;
  }

  /* ======================== Tower Profile & Bridge ======================== */
  const profile = {
    id: safeGet("tower_guest_id", "") || `guest_${Math.random().toString(36).slice(2, 8)}`,
    towerPlayerId: safeGet("tower_active_auth_id", ""),
    isAuthenticated: false,
    nickname: "鬼島車手",
    coins: 500,
    logs: [],
    ownedKarts: ["formula"]
  };
  safeSet("tower_guest_id", profile.id);

  function mirrorKey() {
    return profile.towerPlayerId
      ? `tower_profile_mirror_v1_${profile.towerPlayerId}`
      : `tower_guest_mirror_v1_${profile.id}`;
  }

  function isKartOwned(kid) {
    const spec = getKartSpec(kid);
    if (spec.price <= 0) return true;
    return Array.isArray(profile.ownedKarts) && profile.ownedKarts.includes(spec.id);
  }

  function syncOwnedFromItems(ownedItems) {
    const set = new Set(["formula"]);
    if (Array.isArray(ownedItems)) {
      ownedItems.forEach((item) => {
        if (typeof item === "string" && item.startsWith("kart_")) {
          set.add(item.slice(5));
        }
      });
    }
    profile.ownedKarts = Array.from(set);
  }

  function loadLocalMirror() {
    try {
      const raw = safeGet(mirrorKey(), "");
      if (raw) {
        const d = JSON.parse(raw);
        if (d.nickname) profile.nickname = String(d.nickname).slice(0, 12);
        if (Number.isFinite(Number(d.coins))) profile.coins = Math.max(0, Math.round(Number(d.coins)));
        if (Array.isArray(d.logs)) profile.logs = d.logs.slice(0, 30);
        if (Array.isArray(d.ownedKarts)) {
          profile.ownedKarts = Array.from(new Set(["formula", ...d.ownedKarts]));
        }
      }
    } catch (e) {}
    renderLobbyProfile();
    renderGarageCards();
  }

  function saveLocalMirror() {
    safeSet(mirrorKey(), JSON.stringify({
      nickname: profile.nickname,
      coins: profile.coins,
      logs: profile.logs.slice(0, 30),
      ownedKarts: profile.ownedKarts
    }));
  }

  function syncToHub(persistCloud = true) {
    saveLocalMirror();
    renderLobbyProfile();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: "TOWER_CHILD_PROFILE_SYNC",
          coins: profile.coins,
          nickname: profile.nickname,
          logs: profile.logs,
          persistCloud,
          fromAuth: profile.isAuthenticated,
          expectedPlayerId: profile.towerPlayerId || ""
        }, "*");
      }
    } catch (e) {}
  }

  function addCoinDelta(delta, reason) {
    const prev = Math.max(0, Math.round(Number(profile.coins) || 0));
    const next = Math.max(0, Math.round(prev + (Number(delta) || 0)));
    const appliedDelta = next - prev;
    if (!appliedDelta) return;
    profile.coins = next;
    profile.logs.unshift({
      floor: "5F",
      reason,
      delta: appliedDelta,
      time: nowHHMM()
    });
    profile.logs = profile.logs.slice(0, 30);
    saveLocalMirror();
    renderLobbyProfile();
    postToHub({
      type: "TOWER_SYNC_COINS",
      delta: appliedDelta,
      coins: profile.coins,
      floor: "5F",
      reason: reason || "鬼島卡丁車結算",
      fromAuth: Boolean(profile.isAuthenticated),
      expectedPlayerId: profile.towerPlayerId || ""
    });
  }

  function postToHub(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, "*");
        return true;
      }
    } catch (e) {}
    return false;
  }

  function notifyHubPresence(status = "lobby", roomCode = "", entryFee = 0) {
    postToHub({
      type: "TOWER_CHILD_PRESENCE_UPDATE",
      floor: "5F",
      gameName: "鬼島卡丁車",
      status,
      roomCode,
      entryFee
    });
  }

  const MAX_ROOM_SLOTS = 10;

  /* ======================== App State ======================== */
  const state = {
    view: "lobby", // 'lobby' | 'race'
    trackId: "coral",
    mode: "speed", // 'speed' | 'item'
    teamMode: false,
    kartId: getKartSpec(safeGet("tower_kart_selected_id", "formula")).id,
    entryFee: 0,   // 0 | 50 | 200
    aiCount: 0,    // 0..9
    autoMiniTurbo: safeGet("tower_kart_auto_mt", "0") === "1"
  };

  const roomClient = new KartRoomClient();
  let renderer3d = null;
  let raceState = null;
  let rafId = 0;
  let lastLaunchedStartedAt = 0;

  /* ======================== Input State ======================== */
  const input = {
    left: false,
    right: false,
    touchSteer: 0, // -1 | 0 | 1 from touch-slide pad
    drift: false,
    brake: false
  };

  function getSteerValue() {
    if (input.touchSteer !== 0) return input.touchSteer;
    let s = 0;
    if (input.left) s -= 1;
    if (input.right) s += 1;
    return s;
  }

  /* ======================== UI Helpers ======================== */
  const $ = (id) => document.getElementById(id);

  let toastTimer = null;
  function showToast(msg) {
    const el = $("kartToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  function renderLobbyProfile() {
    const coinEl = $("lobbyCoinValue");
    const nickEl = $("lobbyNickValue");
    if (coinEl) coinEl.textContent = String(profile.coins);
    if (nickEl) nickEl.textContent = profile.nickname || "鬼島車手";
  }

  function updateRtdbBadge() {
    const badge = $("rtdbStatusBadge");
    if (!badge) return;
    if (roomClient.isRtdbReady) {
      badge.textContent = "🌐 雲端連線房間就緒";
      badge.className = "rtdb-badge online";
    } else {
      badge.textContent = "🤖 單人 / AI 模式（RTDB 未設定）";
      badge.className = "rtdb-badge fallback";
    }
  }

  const PICKER_MODAL_IDS = {
    kart: "kartPickerModal",
    track: "trackPickerModal",
    mode: "modePickerModal",
    bet: "betPickerModal",
    join: "joinRoomModal"
  };

  function renderSelectionSummaries() {
    const kartSpec = getKartSpec(state.kartId);
    const trackCfg = TRACK_CONFIGS[state.trackId] || TRACK_CONFIGS.coral;
    if ($("summaryKartName")) $("summaryKartName").textContent = `${kartSpec.icon} ${kartSpec.name}`;
    if ($("summaryTrackName")) $("summaryTrackName").textContent = trackCfg.name;
    if ($("summaryModeName")) {
      if (state.teamMode) {
        $("summaryModeName").textContent = state.mode === "item" ? "🛡️🎁 組隊道具" : "🔴🔵 組隊競速";
      } else {
        $("summaryModeName").textContent = state.mode === "item" ? "🎁 個人道具" : "🏁 個人競速";
      }
    }
    if ($("summaryFeeName")) {
      $("summaryFeeName").textContent = state.entryFee > 0 ? `🪙 ${state.entryFee}` : "免費練車";
    }
  }

  function openPicker(kind) {
    if ((kind === "track" || kind === "mode" || kind === "bet") && roomClient.roomData && !roomClient.isHost) {
      showToast("⚠️ 僅房主可調整賽道、模式與賭金");
      return;
    }
    const id = PICKER_MODAL_IDS[kind];
    if (!id) return;
    const el = $(id);
    if (!el) return;
    el.classList.add("open");
    if (kind === "track") {
      requestAnimationFrame(() => renderTrackPreviews());
    }
  }

  function closePicker(kind) {
    if (!kind) {
      Object.values(PICKER_MODAL_IDS).forEach((id) => $(id)?.classList.remove("open"));
      return;
    }
    const id = PICKER_MODAL_IDS[kind];
    if (id) $(id)?.classList.remove("open");
  }

  function syncSelectionButtons() {
    document.querySelectorAll("[data-track]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-track") === state.trackId);
    });
    document.querySelectorAll("[data-mode]").forEach((b) => {
      const m = b.getAttribute("data-mode");
      const tm = b.getAttribute("data-team") === "true";
      b.classList.toggle("active", m === state.mode && tm === state.teamMode);
    });
    const isPresetFee = [0, 50, 200].includes(state.entryFee);
    document.querySelectorAll("[data-fee]").forEach((b) => {
      const fAttr = b.getAttribute("data-fee");
      if (fAttr === "custom") {
        b.classList.toggle("active", !isPresetFee);
        b.textContent = !isPresetFee ? `✏️ 自訂 (${state.entryFee}🪙)` : "✏️ 自訂";
      } else {
        b.classList.toggle("active", Number(fAttr) === state.entryFee);
      }
    });
  }

  const kartThumbCache = new Map();
  let thumbRenderer = null;
  let thumbScene = null;
  let thumbCamera = null;

  function getKartThumbUrl(kartId, color, accentColor) {
    const spec = getKartSpec(kartId);
    const c = color !== undefined ? color : spec.color;
    const ac = accentColor !== undefined ? accentColor : spec.accent;
    const key = `${spec.id}_${c}_${ac}`;
    if (kartThumbCache.has(key)) return kartThumbCache.get(key);

    try {
      if (!thumbRenderer) {
        const cvs = document.createElement("canvas");
        cvs.width = 240;
        cvs.height = 144;
        thumbRenderer = new THREE.WebGLRenderer({ canvas: cvs, antialias: true, alpha: true, preserveDrawingBuffer: true });
        thumbRenderer.setPixelRatio(1);
        thumbRenderer.setSize(240, 144, false);
        thumbRenderer.setClearColor(0x000000, 0);
        thumbScene = new THREE.Scene();
        thumbScene.add(new THREE.AmbientLight(0xffffff, 0.98));
        const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.5);
        keyLight.position.set(4, 7, 5);
        thumbScene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
        rimLight.position.set(-5, 3, -4);
        thumbScene.add(rimLight);
        thumbCamera = new THREE.PerspectiveCamera(34, 240 / 144, 0.1, 40);
        thumbCamera.position.set(0, 1.45, 3.55);
        thumbCamera.lookAt(0, 0.45, 0);
      }
      const built = buildDetailedKartMesh(spec.id, c, ac);
      const mesh = built && built.root ? built.root : built;
      mesh.rotation.y = Math.PI * 0.25;
      thumbScene.add(mesh);
      thumbRenderer.clear();
      thumbRenderer.render(thumbScene, thumbCamera);
      const url = thumbRenderer.domElement.toDataURL("image/png");
      thumbScene.remove(mesh);
      kartThumbCache.set(key, url);
      return url;
    } catch (e) {
      kartThumbCache.set(key, "");
      return "";
    }
  }

  function renderPaddockKartVisual(spec, color, accent) {
    const url = getKartThumbUrl(spec.id, color, accent);
    return url
      ? `<img class="paddock-kart-img" src="${url}" alt="${escHtml(spec.name)}" />`
      : `<span class="paddock-kart-ico">${spec.icon}</span>`;
  }

  function renderRoomPanel() {
    if (!roomClient.roomData) {
      if ($("roomCodeDisplay")) $("roomCodeDisplay").textContent = "------";
      if ($("roomCountBadge")) $("roomCountBadge").textContent = `開房中...`;
      renderSelectionSummaries();
      return;
    }

    const r = roomClient.roomData;
    if (r.trackId && TRACK_CONFIGS[r.trackId]) state.trackId = r.trackId;
    if (r.mode) state.mode = r.mode === "item" ? "item" : "speed";
    if (r.teamMode !== undefined) state.teamMode = Boolean(r.teamMode);
    if (r.entryFee !== undefined) state.entryFee = Number(r.entryFee) || 0;
    if (r.aiCount !== undefined) state.aiCount = Math.max(0, Math.min(MAX_ROOM_SLOTS - 1, Number(r.aiCount) || 0));
    syncSelectionButtons();
    renderSelectionSummaries();

    if ($("roomCodeDisplay")) $("roomCodeDisplay").textContent = r.code;

    const myId = profile.towerPlayerId || profile.id;
    const listEl = $("roomPlayersList");
    const players = Object.values(r.players || {}).sort((a, b) => {
      const dt = Number(a.joinedAt || 0) - Number(b.joinedAt || 0);
      return dt !== 0 ? dt : String(a.id || "").localeCompare(String(b.id || ""));
    });
    const aiNeeded = Math.max(0, Math.min(MAX_ROOM_SLOTS - players.length, Number(r.aiCount) || 0));
    const totalOccupied = Math.min(MAX_ROOM_SLOTS, players.length + aiNeeded);
    const countBadge = $("roomCountBadge");
    if (countBadge) {
      countBadge.textContent = state.teamMode
        ? `紅藍組隊 · 真人 ${players.length} · AI ${aiNeeded} · 點自己席位換隊`
        : `真人 ${players.length} · AI ${aiNeeded} · 共 ${totalOccupied}/${MAX_ROOM_SLOTS} 席`;
    }

    let redCount = 0;
    let blueCount = 0;
    const playerTeams = players.slice(0, MAX_ROOM_SLOTS).map((p, idx) => {
      const t = p.team === "blue" ? "blue" : p.team === "red" ? "red" : (idx % 2 === 0 ? "red" : "blue");
      if (t === "blue") blueCount += 1;
      else redCount += 1;
      return t;
    });

    let seatIdx = 1;
    let html = players.slice(0, MAX_ROOM_SLOTS).map((p, idx) => {
      const kSpec = getKartSpec(p.kartId || "formula");
      const isMe = String(p.id) === String(myId);
      const pTeam = playerTeams[idx];
      const teamClass = state.teamMode ? ` team-${pTeam}` : "";
      const tag = state.teamMode
        ? `<span class="slot-tag team-${pTeam}">${pTeam === "red" ? "🔴 紅隊" : "🔵 藍隊"}</span>`
        : (p.isHost ? `<span class="slot-tag host">👑 房主</span>` : `<span class="slot-tag ready">✅ 就緒</span>`);
      const clickAttr = (state.teamMode && isMe) ? ` onclick="KartApp.toggleMyTeam()" style="cursor:pointer;" title="點擊切換紅/藍隊"` : "";
      return `
        <div class="paddock-card player${isMe ? " is-me" : ""}${teamClass}"${clickAttr}>
          <div class="paddock-top">
            <span class="seat-num">P${seatIdx++}</span>
            ${tag}
          </div>
          <div class="paddock-kart">
            ${renderPaddockKartVisual(kSpec)}
            <span class="paddock-kart-name">${kSpec.name}</span>
          </div>
          <div class="paddock-driver">${isMe ? "⭐ " : ""}${escHtml(p.name || "鬼島車手")}</div>
        </div>
      `;
    }).join("");

    for (let i = 0; i < aiNeeded; i++) {
      const ai = AI_RACER_PRESETS[i % AI_RACER_PRESETS.length];
      const aiKart = getKartSpec(ai.kartId);
      let aiTeam = "red";
      if (redCount <= blueCount) {
        aiTeam = "red";
        redCount += 1;
      } else {
        aiTeam = "blue";
        blueCount += 1;
      }
      const teamClass = state.teamMode ? ` team-${aiTeam}` : "";
      const aiTag = state.teamMode
        ? `<span class="slot-tag team-${aiTeam}">${aiTeam === "red" ? "🔴 紅隊AI" : "🔵 藍隊AI"}</span>`
        : `<span class="slot-tag ai">🤖 AI</span>`;
      html += `
        <div class="paddock-card ai${teamClass}">
          <div class="paddock-top">
            <span class="seat-num">P${seatIdx++}</span>
            ${aiTag}
          </div>
          <div class="paddock-kart">
            ${renderPaddockKartVisual(aiKart, ai.color, ai.accent)}
            <span class="paddock-kart-name">${aiKart.name}</span>
          </div>
          <div class="paddock-driver">${escHtml(ai.name)}</div>
        </div>
      `;
    }

    while (seatIdx <= MAX_ROOM_SLOTS) {
      html += `
        <button type="button" class="paddock-card empty" onclick="KartApp.openInviteModal()">
          <span class="seat-num">P${seatIdx++}</span>
          <span>＋ 邀請島友</span>
        </button>
      `;
    }
    listEl.innerHTML = html;

    const btnFillAI = $("btnFillAI");
    const btnStart = $("btnStartRoomRace");
    const waitHint = $("roomGuestWaitHint");
    if (btnFillAI) btnFillAI.style.display = roomClient.isHost ? "" : "none";
    if (btnStart) btnStart.style.display = roomClient.isHost ? "" : "none";
    if (waitHint) waitHint.style.display = roomClient.isHost ? "none" : "";
  }

  roomClient.onRoomUpdate = (r) => {
    renderRoomPanel();
    const startedAt = Number(r && r.startedAt) || 0;
    if (r && r.status === "racing" && state.view !== "race" && startedAt > lastLaunchedStartedAt) {
      lastLaunchedStartedAt = startedAt;
      launchRace({
        trackId: r.trackId || state.trackId,
        mode: r.mode || state.mode,
        teamMode: Boolean(r.teamMode),
        entryFee: Number(r.entryFee) || 0,
        aiCount: Number(r.aiCount) || 0,
        roomCode: r.code,
        startedAt
      });
    }
  };

  /* ======================== Lobby Actions ======================== */
  function pushHostRoomConfig() {
    if (roomClient.roomData && roomClient.isHost) {
      roomClient.updateRoomConfig({
        trackId: state.trackId,
        mode: state.mode,
        teamMode: state.teamMode,
        entryFee: state.entryFee,
        aiCount: state.aiCount
      });
    }
  }

  function selectTrack(tid) {
    state.trackId = TRACK_CONFIGS[tid] ? tid : "coral";
    syncSelectionButtons();
    renderSelectionSummaries();
    pushHostRoomConfig();
    closePicker("track");
  }

  function selectMode(mode, teamMode = false) {
    state.mode = mode === "item" ? "item" : "speed";
    state.teamMode = Boolean(teamMode);
    syncSelectionButtons();
    renderSelectionSummaries();
    pushHostRoomConfig();
    closePicker("mode");
  }

  function toggleMyTeam() {
    if (!state.teamMode || !roomClient.roomData) return;
    const myId = profile.towerPlayerId || profile.id;
    const me = roomClient.roomData.players && roomClient.roomData.players[myId];
    const curTeam = (me && me.team === "blue") ? "blue" : "red";
    const nextTeam = curTeam === "red" ? "blue" : "red";
    roomClient.updatePlayerTeam(nextTeam);
    showToast(nextTeam === "red" ? "🔴 已切換至紅隊" : "🔵 已切換至藍隊");
  }

  function selectFee(fee) {
    const nextFee = Math.max(0, Math.round(Number(fee) || 0));
    if (nextFee > 0 && profile.coins < nextFee) {
      showToast(`⚠️ 空島金幣不足（需要 ${nextFee} 🪙，目前 ${profile.coins} 🪙）`);
      return false;
    }
    state.entryFee = nextFee;
    syncSelectionButtons();
    renderSelectionSummaries();
    pushHostRoomConfig();
    return true;
  }

  function openCustomFeeModal() {
    if (roomClient.roomData && !roomClient.isHost) {
      showToast("⚠️ 僅房主可調整賽道、模式與賭金");
      return;
    }
    const modal = $("customFeeModal");
    const inp = $("customFeeInput");
    if (inp) {
      inp.value = state.entryFee > 0 ? String(state.entryFee) : "100";
      setTimeout(() => inp.focus(), 60);
    }
    if (modal) modal.classList.add("open");
  }

  function confirmCustomFee() {
    const inp = $("customFeeInput");
    const raw = Number(inp?.value);
    if (!Number.isFinite(raw) || raw < 0 || !Number.isInteger(raw)) {
      showToast("⚠️ 請輸入有效的整數金額（0 以上）");
      return;
    }
    if (!selectFee(raw)) return;
    $("customFeeModal")?.classList.remove("open");
    closePicker("bet");
    showToast(`🪙 已設定自訂底注：${raw} 🪙`);
  }

  function selectAiCount(n) {
    state.aiCount = Math.max(0, Math.min(MAX_ROOM_SLOTS - 1, Number(n) || 0));
    syncSelectionButtons();
    renderSelectionSummaries();
    pushHostRoomConfig();
  }

  function renderGarageCards() {
    if (!isKartOwned(state.kartId)) {
      state.kartId = "formula";
      safeSet("tower_kart_selected_id", "formula");
    }
    document.querySelectorAll("[data-kart]").forEach((b) => {
      const kid = b.getAttribute("data-kart");
      const spec = getKartSpec(kid);
      const owned = isKartOwned(kid);
      const isSelected = owned && kid === state.kartId;
      b.classList.toggle("active", isSelected);
      b.classList.toggle("locked", !owned);

      let badge = b.querySelector(".kart-price-badge");
      if (!badge) {
        badge = document.createElement("div");
        badge.className = "kart-price-badge";
        b.appendChild(badge);
      }
      if (!owned) {
        badge.textContent = `🔒 💰${spec.price.toLocaleString()}`;
        badge.className = "kart-price-badge locked";
      } else if (isSelected) {
        badge.textContent = "✅ 駕駛中";
        badge.className = "kart-price-badge equipped";
      } else {
        badge.textContent = "已擁有";
        badge.className = "kart-price-badge owned";
      }
    });
    updateShowcaseKart(state.kartId);
  }

  function selectKart(kid) {
    const spec = getKartSpec(kid);
    if (!isKartOwned(spec.id)) {
      if (profile.coins < spec.price) {
        showToast(`⚠️ 空島金幣不足（解鎖「${spec.name}」需要 💰${spec.price.toLocaleString()}，目前 💰${profile.coins.toLocaleString()}）`);
        return;
      }
      if (!window.confirm(`是否花費 💰${spec.price.toLocaleString()} 購買「${spec.icon} ${spec.name}」？`)) {
        return;
      }
      const isEmbedded = Boolean(window.parent && window.parent !== window);
      if (isEmbedded) {
        window.parent.postMessage({
          type: "TOWER_UNLOCK_KART",
          kartId: spec.id,
          price: spec.price,
          name: spec.name
        }, "*");
        // Optimistic UI update while Hub persists to Firestore
        profile.coins = Math.max(0, profile.coins - spec.price);
        profile.ownedKarts = Array.from(new Set([...profile.ownedKarts, spec.id]));
        state.kartId = spec.id;
        safeSet("tower_kart_selected_id", state.kartId);
        saveLocalMirror();
        renderLobbyProfile();
        renderGarageCards();
        renderSelectionSummaries();
        if (roomClient.roomData) roomClient.updatePlayerKart(state.kartId);
        showToast(`🎉 已購買並裝備「${spec.icon} ${spec.name}」！`);
      } else {
        addCoinDelta(-spec.price, `購買卡丁車：${spec.name}`);
        profile.ownedKarts = Array.from(new Set([...profile.ownedKarts, spec.id]));
        state.kartId = spec.id;
        safeSet("tower_kart_selected_id", state.kartId);
        saveLocalMirror();
        renderGarageCards();
        renderSelectionSummaries();
        if (roomClient.roomData) roomClient.updatePlayerKart(state.kartId);
        showToast(`🎉 已購買並裝備「${spec.icon} ${spec.name}」！`);
      }
      closePicker("kart");
      return;
    }

    state.kartId = spec.id;
    safeSet("tower_kart_selected_id", state.kartId);
    renderGarageCards();
    renderSelectionSummaries();
    if (roomClient.roomData) roomClient.updatePlayerKart(state.kartId);
    closePicker("kart");
  }

  function checkEntryFee(fee) {
    if (fee > 0 && profile.coins < fee) {
      showToast(`⚠️ 空島金幣不足（賽道底注需要 ${fee} 🪙，目前 ${profile.coins} 🪙）`);
      return false;
    }
    return true;
  }

  function startQuickRace() {
    if (!isKartOwned(state.kartId)) {
      showToast("⚠️ 請先解鎖或選擇已擁有的車輛！");
      return;
    }
    if (!checkEntryFee(state.entryFee)) return;
    launchRace({
      trackId: state.trackId,
      mode: state.mode,
      teamMode: state.teamMode,
      entryFee: state.entryFee,
      aiCount: state.aiCount
    });
  }

  let autoRoomPromise = null;

  async function createRoom(silent = false) {
    if (!isKartOwned(state.kartId)) {
      if (silent) {
        state.kartId = "starter";
      } else {
        showToast("⚠️ 請先解鎖或選擇已擁有的車輛！");
        return;
      }
    }
    if (!checkEntryFee(state.entryFee)) {
      if (silent) {
        state.entryFee = 0;
      } else {
        return;
      }
    }
    if (roomClient.roomData) {
      await roomClient.leaveRoom();
    }
    const myId = profile.towerPlayerId || profile.id;
    await roomClient.createRoom({
      hostId: myId,
      hostName: profile.nickname || "鬼島車手",
      kartId: state.kartId,
      trackId: state.trackId,
      mode: state.mode,
      teamMode: state.teamMode,
      entryFee: state.entryFee,
      aiCount: state.aiCount
    });
    notifyHubPresence("waiting", roomClient.roomCode, state.entryFee);
    if (!silent) {
      showToast(`🎈 已開啟浮空島賽道房 ${roomClient.roomCode}`);
    }
  }

  async function ensureAutoRoom() {
    if (roomClient.roomData || autoRoomPromise) return autoRoomPromise;
    autoRoomPromise = createRoom(true).finally(() => {
      autoRoomPromise = null;
    });
    return autoRoomPromise;
  }

  async function joinRoomByCode(codeInput) {
    const code = String(codeInput || $("joinCodeInput")?.value || "").trim();
    if (!code) return;
    if (state.view === "race") {
      returnToLobby();
    }
    if (roomClient.roomCode && roomClient.roomCode !== code) {
      await roomClient.leaveRoom();
    }
    const myId = profile.towerPlayerId || profile.id;
    const res = await roomClient.joinRoom(code, {
      playerId: myId,
      playerName: profile.nickname || "鬼島車手",
      kartId: state.kartId
    });
    if (!res.ok) {
      showToast(`⚠️ ${res.error}`);
      return;
    }
    closePicker("join");
    if ($("joinCodeInput")) $("joinCodeInput").value = "";
    if (res.fallbackSolo) {
      showToast(`🤖 已開啟本機 AI 練車房 ${code}`);
    } else {
      showToast(`🎈 已登島加入賽道房 ${code}`);
    }
  }

  async function leaveRoom() {
    await roomClient.leaveRoom();
    renderRoomPanel();
    notifyHubPresence("lobby", "", 0);
  }

  function copyRoomCode() {
    const code = roomClient.roomCode || $("roomCodeDisplay")?.textContent || "";
    if (!code || code === "000000") return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code);
      } else {
        const ta = document.createElement("textarea");
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      showToast(`📋 已複製房號 ${code}！快傳給好友吧`);
    } catch (e) {
      showToast(`🎈 房號：${code}`);
    }
  }

  let inviteFriendsCache = [];
  const invitedLastAt = new Map();
  let inviteCooldownTimer = null;

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function openInviteModal() {
    if (window.TowerInviteDm) {
      window.TowerInviteDm.open({
        floor: "5F",
        gameName: "鬼島卡丁車",
        shortName: "卡丁車",
        roomCode: roomClient.roomCode || "",
        entryFee: Number(roomClient.roomData?.entryFee) || 0,
        isAuthenticated: Boolean(profile.isAuthenticated),
        playerId: profile.towerPlayerId || profile.id || "",
        friends: inviteFriendsCache || [],
        onToast: (msg) => showToast(msg),
        onCopyCode: (code) => copyRoomCode(code),
        onOpenAuth: () => postToHub({ type: "TOWER_OPEN_AUTH" }),
        onJoinRoom: (code) => joinRoomByCode(code)
      });
      return;
    }
    const modal = $("inviteModal");
    const box = $("kartInviteFriendsContainer");
    const codeEl = $("kartInviteRoomCode");
    if (codeEl) codeEl.textContent = roomClient.roomCode || "------";
    if (modal) modal.classList.add("open");
    if (!box) return;

    if (!profile.isAuthenticated) {
      box.innerHTML = `
        <div style="font-size:0.84rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
          <p style="margin:0 0 8px;">🔒 登入「空島通行證」後，即可直接向線上島友發送「🎈 秒登島」即時對戰邀請！</p>
          <p style="margin:0;color:#cbd5e1;font-size:0.78rem;">（旅人訪客仍可點上方「📋 複製房號」傳給朋友輸入加入）</p>
        </div>`;
      return;
    }

    box.innerHTML = `<div style="font-size:0.84rem;color:#94a3b8;text-align:center;padding:14px;">載入空島好友中...</div>`;
    if (!postToHub({ type: "TOWER_REQUEST_FRIENDS_STATUS" })) {
      box.innerHTML = `<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">請從「🎈 空島世界」進入鬼島卡丁車以讀取空島好友列表，或直接複製上方 6 碼房號傳給朋友！</div>`;
    }
  }

  function closeInviteModal() {
    $("inviteModal")?.classList.remove("open");
  }

  function renderInviteFriendsList() {
    const box = $("kartInviteFriendsContainer");
    if (!box || !profile.isAuthenticated) return;
    if (!inviteFriendsCache.length) {
      box.innerHTML = `<div style="font-size:0.84rem;color:#cbd5e1;text-align:center;padding:14px;">目前尚無空島好友！可回「🎈 空島廣場 → 👥 好友」新增。</div>`;
      return;
    }

    const now = Date.now();
    const sorted = inviteFriendsCache.slice().sort((a, b) => {
      const aOn = a.presence && a.presence.status !== "offline" && (now - Number(a.presence.updatedAt || 0) < 75000);
      const bOn = b.presence && b.presence.status !== "offline" && (now - Number(b.presence.updatedAt || 0) < 75000);
      return (bOn ? 1 : 0) - (aOn ? 1 : 0);
    });

    let needTick = false;
    const headerHtml = `
      <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;color:#94a3b8;padding:0 2px 4px;">
        <span>點擊「🎈 邀請登島」，對方畫面將立即飄出通知</span>
        <button type="button" style="border:none;background:transparent;color:#38bdf8;font-weight:800;font-size:0.76rem;cursor:pointer;" onclick="KartApp.openInviteModal()">🔄 重新整理</button>
      </div>`;

    const rowsHtml = sorted.map((f) => {
      const fid = String(f.accountId || "").trim();
      const nick = f.nickname || fid;
      const pres = f.presence || {};
      const online = Boolean(pres && pres.status !== "offline" && pres.updatedAt && (now - Number(pres.updatedAt) < 75000));
      const inSameRoom = online && pres.status === "waiting" && String(pres.roomCode || "") === String(roomClient.roomCode || "");
      const zoneLabel = pres.floor === "5F" ? "鬼島卡丁車" : pres.floor === "4F" ? "數獨古島" : pres.floor === "3F" ? "龍門空島" : pres.floor === "2F" ? "拉密浮空島" : pres.floor === "1F" ? "求生營地" : "空島廣場";
      const statusTxt = !online
        ? "⚫ 離線（仍可捎出邀請）"
        : inSameRoom
          ? `🟢 已在本賽道房 (${roomClient.roomCode})`
          : pres.status === "playing"
            ? `🎮 ${zoneLabel} 對戰進行中`
            : pres.status === "waiting" && pres.roomCode
              ? `🟢 ${zoneLabel} 等待室 (房號 ${pres.roomCode})`
              : `🟢 漫遊於 ${pres.gameName === "遊戲世界大樓" ? "空島廣場" : (pres.gameName || zoneLabel)}`;

      const inviteKey = `${roomClient.roomCode}_${fid}`;
      const lastSentAt = Number(invitedLastAt.get(inviteKey) || 0);
      const remainMs = lastSentAt > 0 ? (8000 - (now - lastSentAt)) : 0;
      const inCooldown = remainMs > 0;
      const hasInvitedBefore = lastSentAt > 0;
      if (inCooldown) needTick = true;

      let btnHtml = "";
      if (inSameRoom) {
        btnHtml = `<button type="button" class="btn-secondary btn-xs" disabled>🏝️ 同房中</button>`;
      } else if (inCooldown) {
        btnHtml = `<button type="button" class="btn-secondary btn-xs" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>✅ 已送出 (${Math.ceil(remainMs / 1000)}s)</button>`;
      } else if (hasInvitedBefore) {
        btnHtml = `<button type="button" class="btn-invite btn-xs" style="background:linear-gradient(135deg,#f59e0b,#eab308);color:#1e293b;" onclick="KartApp.inviteFriend('${escHtml(fid)}', '${escHtml(nick)}')">🔁 再次召喚</button>`;
      } else {
        btnHtml = `<button type="button" class="btn-invite btn-xs" onclick="KartApp.inviteFriend('${escHtml(fid)}', '${escHtml(nick)}')">🎈 邀請登島</button>`;
      }

      return `
        <div class="friend-invite-row">
          <div style="min-width:0;">
            <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escHtml(nick)} <small style="color:#94a3b8;">(${escHtml(fid)})</small></div>
            <div style="font-size:0.74rem;color:${online ? "#6ee7b7" : "#94a3b8"};">${escHtml(statusTxt)}</div>
          </div>
          ${btnHtml}
        </div>
      `;
    }).join("");

    box.innerHTML = headerHtml + rowsHtml;
    if (needTick && !inviteCooldownTimer) {
      inviteCooldownTimer = setTimeout(() => {
        inviteCooldownTimer = null;
        if ($("inviteModal")?.classList.contains("open")) renderInviteFriendsList();
      }, 1000);
    }
  }

  function inviteFriend(fid, nick) {
    if (!roomClient.roomCode) return;
    const inviteKey = `${roomClient.roomCode}_${fid}`;
    const last = Number(invitedLastAt.get(inviteKey) || 0);
    const hasInvitedBefore = last > 0;
    if (last > 0 && Date.now() - last < 8000) return;

    invitedLastAt.set(inviteKey, Date.now());
    renderInviteFriendsList();
    postToHub({
      type: "TOWER_SEND_ROOM_INVITE",
      targetId: fid,
      floor: "5F",
      gameName: "鬼島卡丁車",
      roomCode: roomClient.roomCode,
      entryFee: Number(roomClient.roomData?.entryFee) || 0
    });
    showToast(
      hasInvitedBefore
        ? `🔁 已再次召喚「${nick}」降落房號 ${roomClient.roomCode}！`
        : `🎈 已召喚「${nick}」降落房號 ${roomClient.roomCode}！`
    );
  }

  /* ======================== Race Lifecycle ======================== */
  function launchRace({ trackId, mode, teamMode = false, entryFee, aiCount, roomCode = "", startedAt = 0 }) {
    if (entryFee > 0) {
      if (!checkEntryFee(entryFee)) return;
      addCoinDelta(-entryFee, `鬼島卡丁車報名費 (${TRACK_CONFIGS[trackId]?.name || trackId})`);
    }

    rotatePromptDismissed = false;
    syncRotateOverlay();
    kartAudio.ensureCtx();
    state.view = "race";
    $("lobbyView").classList.remove("active");
    $("raceView").classList.add("active");
    $("finishModal").classList.remove("open");
    $("settingsModal").classList.remove("open");

    notifyHubPresence("playing", roomCode, entryFee);

    const canvas = $("kartCanvas");
    if (!renderer3d) {
      renderer3d = new KartRenderer3D(canvas);
      window.addEventListener("resize", () => renderer3d && renderer3d.resize());
    }
    renderer3d.resize();

    const track = buildTrackData(trackId);
    renderer3d.buildTrackScene(track, mode);

    const myId = profile.towerPlayerId || profile.id;
    const roomPlayers = (roomCode && roomClient.roomData && roomClient.roomData.players)
      ? Object.values(roomClient.roomData.players).sort((a, b) => {
          const dt = Number(a.joinedAt || 0) - Number(b.joinedAt || 0);
          return dt !== 0 ? dt : String(a.id || "").localeCompare(String(b.id || ""));
        })
      : null;

    const karts = [];
    let playerKart = null;
    let redCount = 0;
    let blueCount = 0;

    if (roomPlayers && roomPlayers.length > 0) {
      const cappedPlayers = roomPlayers.slice(0, MAX_ROOM_SLOTS);
      const aiNeeded = Math.max(0, Math.min(MAX_ROOM_SLOTS - cappedPlayers.length, Number(aiCount) || 0));
      const totalSlots = Math.min(MAX_ROOM_SLOTS, cappedPlayers.length + aiNeeded);

      cappedPlayers.forEach((p, idx) => {
        const isMe = String(p.id) === String(myId);
        const kSpec = getKartSpec(isMe ? (isKartOwned(state.kartId) ? state.kartId : "formula") : (p.kartId || "formula"));
        const st = track.getStartTransform(idx, totalSlots);
        let pTeam = null;
        if (teamMode) {
          pTeam = p.team === "blue" ? "blue" : p.team === "red" ? "red" : (idx % 2 === 0 ? "red" : "blue");
          if (pTeam === "blue") blueCount += 1;
          else redCount += 1;
        }
        const k = createKartState({
          id: isMe ? myId : String(p.id),
          name: p.name || "鬼島車手",
          kartId: kSpec.id,
          isPlayer: isMe,
          isAI: false,
          color: kSpec.color,
          accentColor: kSpec.accent,
          startTransform: st,
          skill: 1.0,
          mode,
          team: pTeam
        });
        k.isRemote = !isMe;
        if (k.isRemote) {
          k._netPos = k.pos.clone();
          k._netYaw = k.yaw;
          k._netSteer = 0;
        } else {
          playerKart = k;
        }
        karts.push(k);
      });

      for (let i = 0; i < aiNeeded; i++) {
        const preset = AI_RACER_PRESETS[i % AI_RACER_PRESETS.length];
        const st = track.getStartTransform(cappedPlayers.length + i, totalSlots);
        let aiTeam = null;
        if (teamMode) {
          if (redCount <= blueCount) { aiTeam = "red"; redCount += 1; }
          else { aiTeam = "blue"; blueCount += 1; }
        }
        const aiKart = createKartState({
          id: preset.id,
          name: preset.name,
          kartId: preset.kartId,
          isPlayer: false,
          isAI: true,
          color: preset.color,
          accentColor: preset.accent,
          startTransform: st,
          skill: preset.skill,
          mode,
          team: aiTeam
        });
        aiKart._laneOffset = preset.lane;
        aiKart._netPos = aiKart.pos.clone();
        aiKart._netYaw = aiKart.yaw;
        karts.push(aiKart);
      }
    }

    if (!playerKart) {
      const soloAiCount = Math.max(0, Math.min(MAX_ROOM_SLOTS - 1, Number(aiCount) || 0));
      const totalRacers = 1 + soloAiCount;
      const playerSpec = getKartSpec(isKartOwned(state.kartId) ? state.kartId : "formula");
      const playerStart = track.getStartTransform(0, totalRacers);
      const pTeam = teamMode ? "red" : null;
      if (teamMode) redCount += 1;
      playerKart = createKartState({
        id: "player",
        name: profile.nickname || "鬼島車手",
        kartId: playerSpec.id,
        isPlayer: true,
        isAI: false,
        color: playerSpec.color,
        accentColor: playerSpec.accent,
        startTransform: playerStart,
        skill: 1.0,
        mode,
        team: pTeam
      });
      karts.push(playerKart);

      for (let i = 0; i < soloAiCount; i++) {
        const preset = AI_RACER_PRESETS[i % AI_RACER_PRESETS.length];
        const st = track.getStartTransform(i + 1, totalRacers);
        let aiTeam = null;
        if (teamMode) {
          if (redCount <= blueCount) { aiTeam = "red"; redCount += 1; }
          else { aiTeam = "blue"; blueCount += 1; }
        }
        const aiKart = createKartState({
          id: preset.id,
          name: preset.name,
          kartId: preset.kartId,
          isPlayer: false,
          isAI: true,
          color: preset.color,
          accentColor: preset.accent,
          startTransform: st,
          skill: preset.skill,
          mode,
          team: aiTeam
        });
        aiKart._laneOffset = preset.lane;
        karts.push(aiKart);
      }
    }

    const itemMgr = createItemManager();
    const srvNow = Date.now() - (roomClient.clockOffsetMs || 0);
    const goAt = (roomCode && startedAt > 0) ? (startedAt + 4000) : 0;
    const initCd = goAt > 0 ? Math.max(0.5, (goAt - srvNow) / 1000) : 3.2;
    raceState = {
      track,
      mode,
      teamMode: Boolean(teamMode),
      teamGauge: { red: 0, blue: 0 },
      entryFee,
      roomCode,
      goAt,
      karts,
      playerKart,
      itemMgr,
      hasRemoteAi: false,
      countdown: initCd,
      lastBeep: Math.ceil(initCd) + 1,
      started: false,
      finished: false,
      elapsedMs: 0,
      lastFrameMs: performance.now(),
      sparkAudioCd: 0
    };

    if (roomCode && roomClient.roomCode) {
      const packKart = (k) => ({
        x: Math.round(k.pos.x * 100) / 100,
        y: Math.round(k.pos.y * 100) / 100,
        z: Math.round(k.pos.z * 100) / 100,
        yaw: Math.round(k.yaw * 1000) / 1000,
        spd: Math.round(k.speed * 100) / 100,
        str: Math.round(k.wheelSteer * 100) / 100,
        drf: k.isDrifting ? (k.driftDir || 1) : 0,
        nt: Math.round((k.nitroTimer || 0) * 100) / 100,
        itn: k.isTeamNitro ? 1 : 0,
        sp: Math.round((k.spinTimer || 0) * 100) / 100,
        sh: Math.round((k.shieldTimer || 0) * 100) / 100,
        bb: Math.round((k.bubbleTimer || 0) * 100) / 100,
        lap: k.lap,
        prog: Math.round((k.totalProgress || 0) * 1000) / 1000,
        fin: k.finished ? 1 : 0,
        ft: Math.round(k.finishTimeMs || 0),
        t: Date.now()
      });

      roomClient.startRaceSync(
        () => {
          if (!raceState || state.view !== "race") return null;
          const aiMap = {};
          if (roomClient.isHost) {
            for (const k of raceState.karts) {
              if (k.isAI) aiMap[k.id] = packKart(k);
            }
          }
          return {
            player: packKart(raceState.playerKart),
            ai: roomClient.isHost && Object.keys(aiMap).length > 0 ? aiMap : null
          };
        },
        ({ players, ai }) => {
          if (!raceState || state.view !== "race") return;
          const applyNetState = (k, s) => {
            if (!s) return;
            if (k._netPos) k._netPos.set(Number(s.x) || 0, Number(s.y) || 0, Number(s.z) || 0);
            k._netYaw = Number(s.yaw) || 0;
            k._netSteer = Number(s.str) || 0;
            k.speed = Number(s.spd) || 0;
            k.isDrifting = Boolean(s.drf);
            k.driftDir = Number(s.drf) || 0;
            k.nitroTimer = Number(s.nt) || 0;
            k.isTeamNitro = Boolean(s.itn);
            k.spinTimer = Number(s.sp) || 0;
            k.shieldTimer = Number(s.sh) || 0;
            k.bubbleTimer = Number(s.bb) || 0;
            k.lap = Number(s.lap) || 1;
            k.totalProgress = Number(s.prog) || 0;
            k.finished = Boolean(s.fin);
            k.finishTimeMs = Number(s.ft) || 0;
            k._netLastRxAt = performance.now();
            k._hasNetData = true;
          };

          if (players) {
            for (const k of raceState.karts) {
              if (k.isRemote && players[k.id]) {
                applyNetState(k, players[k.id]);
              }
            }
          }
          if (ai && !roomClient.isHost) {
            let anyAi = false;
            for (const k of raceState.karts) {
              if (k.isAI && ai[k.id]) {
                applyNetState(k, ai[k.id]);
                anyAi = true;
              }
            }
            if (anyAi) raceState.hasRemoteAi = true;
          }
        }
      );
    } else {
      roomClient.stopRaceSync();
    }

    // Snap camera behind player immediately
    const fwdX = Math.sin(playerKart.yaw);
    const fwdZ = Math.cos(playerKart.yaw);
    renderer3d.camPos.set(playerKart.pos.x - fwdX * 8, playerKart.pos.y + 4, playerKart.pos.z - fwdZ * 8);
    renderer3d.camLook.set(playerKart.pos.x + fwdX * 5, playerKart.pos.y + 1, playerKart.pos.z + fwdZ * 5);

    updateHudMode(mode, teamMode);
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(raceLoop);
  }

  function handleRaceEvent(type, kart, extra) {
    if (type === "teamDriftCharge" && raceState && raceState.teamMode && raceState.mode === "speed" && kart && kart.team) {
      const t = kart.team;
      raceState.teamGauge[t] = (raceState.teamGauge[t] || 0) + (Number(extra) || 0);
      if (raceState.teamGauge[t] >= 100) {
        raceState.teamGauge[t] -= 100;
        for (const mate of raceState.karts) {
          if (mate.team !== t) continue;
          if (!mate.nitroQueue) mate.nitroQueue = [];
          const normalIdx = mate.nitroQueue.indexOf("normal");
          if (normalIdx !== -1) {
            mate.nitroQueue[normalIdx] = "team";
          } else if (mate.nitroQueue.length < 2) {
            mate.nitroQueue.push("team");
          } else {
            mate.nitroQueue[0] = "team";
          }
          mate.nitroSlots = mate.nitroQueue.length;
        }
        if (raceState.playerKart && raceState.playerKart.team === t) {
          kartAudio.itemPickup();
          showToast("💙 組隊集氣完成！獲得藍氣 N2O！");
        }
      }
      return;
    }

    if (!kart || !kart.isPlayer) return;
    if (type === "miniTurbo") {
      kartAudio.miniTurbo();
      showToast("⚡ 小噴發動！");
    } else if (type === "miniTurboReady") {
      showToast("⚡ 點擊小噴加速！");
    } else if (type === "nitroEarned") {
      kartAudio.itemPickup();
      showToast("🔥 獲得氮氣！");
    } else if (type === "nitro") {
      kartAudio.nitro();
    } else if (type === "boostPad") {
      kartAudio.boostPad();
    } else if (type === "itemPickup") {
      kartAudio.itemPickup();
      const it = ITEM_TYPES[extra];
      if (it) showToast(`${it.icon} 獲得 ${it.name}`);
    } else if (type === "shield") {
      kartAudio.shieldBlock();
      showToast("🛡️ 護盾開啟！");
    } else if (type === "shieldBlock") {
      kartAudio.shieldBlock();
      showToast("🛡️ 護盾擋下攻擊！");
    } else if (type === "hit") {
      kartAudio.hit();
      showToast("💥 遭到攻擊打滑！");
    } else if (type === "bubbleHit") {
      kartAudio.hit();
      showToast("🫧 被水泡困住了！");
    } else if (type === "lap") {
      kartAudio.lap();
      showToast(`🏁 進入第 ${kart.lap} 圈！`);
    } else if (type === "finish") {
      finishPlayerRace();
    }
  }

  function compareKartRank(a, b) {
    if (a.finished && b.finished) {
      const ta = Number(a.finishTimeMs) || Infinity;
      const tb = Number(b.finishTimeMs) || Infinity;
      if (ta !== tb) return ta - tb;
    }
    if (a.finished !== b.finished) return a.finished ? -1 : 1;
    return b.totalProgress - a.totalProgress;
  }

  function finishPlayerRace() {
    if (!raceState || raceState.finished) return;
    raceState.finished = true;

    const sorted = [...raceState.karts].sort(compareKartRank);
    sorted.forEach((k, i) => { k.rank = i + 1; });

    const rank = raceState.playerKart.rank;
    kartAudio.finish(rank);

    // Top-2 Prize Pool Split (70% / 30%) for paid races; practice rewards for free mode
    const fee = raceState.entryFee;
    const totalRacers = raceState.karts.length;
    const totalPool = fee * totalRacers;
    let firstPrize = 0;
    let secondPrize = 0;
    const prizeForRank = (r) => {
      if (fee > 0) {
        return r === 1 ? firstPrize : r === 2 ? secondPrize : 0;
      }
      return r === 1 ? 30 : r === 2 ? 15 : r === 3 ? 10 : 5;
    };
    if (fee > 0) {
      secondPrize = Math.floor(totalPool * 0.3);
      firstPrize = totalPool - secondPrize;
    }

    const reward = prizeForRank(rank);
    if (reward > 0) {
      addCoinDelta(reward, `鬼島卡丁車第 ${rank} 名獎勵`);
    }

    const titleEl = $("finishTitle");
    const subEl = $("finishSubtitle");
    const listEl = $("finishRankList");

    if (raceState.teamMode) {
      const rankPts = [10, 8, 6, 5, 4, 3, 2, 1, 0, 0];
      let redScore = 0;
      let blueScore = 0;
      sorted.forEach((k, idx) => {
        const pts = rankPts[idx] || 0;
        if (k.team === "blue") blueScore += pts;
        else redScore += pts;
      });
      const winTeam = redScore === blueScore ? (sorted[0]?.team || "red") : (redScore > blueScore ? "red" : "blue");
      const playerTeam = raceState.playerKart.team || "red";
      const didWin = playerTeam === winTeam;
      titleEl.textContent = winTeam === "red" ? "🏆 紅隊勝利！" : "🏆 藍隊勝利！";
      subEl.textContent = `紅隊 ${redScore} 分 vs 藍隊 ${blueScore} 分 · ${didWin ? "你所屬隊伍獲勝！" : "再接再厲！"}` + (reward > 0 ? ` · 個人獎勵 +${reward} 🪙` : "");
    } else {
      titleEl.textContent = rank === 1 ? "🏆 冠軍衝線！" : `🏁 第 ${rank} 名完賽！`;
      if (fee > 0) {
        subEl.textContent = `總彩池 ${totalPool} 🪙（70% 冠軍 +${firstPrize} / 30% 亞軍 +${secondPrize}）` + (reward > 0 ? ` · 你獲得 +${reward} 🪙` : "");
      } else {
        subEl.textContent = reward > 0 ? `單人練車 / AI 賽獎勵 +${reward} 🪙` : "再接再厲，下次奪冠！";
      }
    }

    listEl.innerHTML = sorted.map((k, idx) => {
      const rNum = idx + 1;
      const timeStr = k.finished ? fmtRaceTime(k.finishTimeMs) : "競速中";
      const pAmt = prizeForRank(rNum);
      const prizeBadge = pAmt > 0 ? `<span class="f-prize">+${pAmt} 🪙</span>` : "";
      const kSpec = getKartSpec(k.kartId);
      const teamBadge = raceState.teamMode && k.team
        ? `<span class="slot-tag team-${k.team}">${k.team === "red" ? "紅" : "藍"}</span> `
        : "";
      return `
        <div class="finish-row ${k.isPlayer ? "me" : ""}">
          <span class="f-rank">${ordinal(rNum)}</span>
          <span class="f-name">${teamBadge}${k.isPlayer ? "⭐ " : ""}${kSpec.icon} ${k.name}</span>
          ${prizeBadge}
          <span class="f-time">${timeStr}</span>
        </div>
      `;
    }).join("");

    const replayBtn = document.querySelector("#finishModal .btn-primary-race");
    if (replayBtn) {
      const isRoomGuest = Boolean(raceState.roomCode && roomClient.roomData && !roomClient.isHost);
      replayBtn.textContent = isRoomGuest ? "🏠 回房等房主" : "🔄 再來一局";
    }

    $("finishModal").classList.add("open");
    notifyHubPresence("lobby", "", 0);
  }

  function raceLoop(nowMs) {
    if (state.view !== "race" || !raceState) return;
    const dt = Math.min(0.05, Math.max(0.001, (nowMs - raceState.lastFrameMs) / 1000));
    raceState.lastFrameMs = nowMs;

    const rs = raceState;

    // Countdown
    const cdEl = $("countdownOverlay");
    const humanCount = roomClient && roomClient.roomData && roomClient.roomData.players
      ? Object.keys(roomClient.roomData.players).length
      : 1;
    if ((!rs.roomCode || humanCount <= 1) && $("settingsModal")?.classList.contains("open")) {
      rs.lastTs = nowMs;
      rafId = requestAnimationFrame(raceLoop);
      return;
    }
    if (!rs.started) {
      if (rs.goAt > 0) {
        const srvNow = Date.now() - (roomClient.clockOffsetMs || 0);
        rs.countdown = (rs.goAt - srvNow) / 1000;
      } else {
        rs.countdown -= dt;
      }
      const ceil = Math.ceil(rs.countdown);
      if (ceil > 0 && ceil < rs.lastBeep) {
        rs.lastBeep = ceil;
        kartAudio.countdown(false);
      }
      if (rs.countdown <= 0) {
        rs.started = true;
        kartAudio.countdown(true);
        if (cdEl) {
          cdEl.textContent = "GO!";
          setTimeout(() => cdEl.classList.remove("show"), 550);
        }
      } else if (cdEl) {
        cdEl.textContent = String(Math.max(1, ceil));
        cdEl.classList.add("show");
      }
    } else if (!rs.finished) {
      rs.elapsedMs += dt * 1000;
    }

    // Player input
    const pk = rs.playerKart;
    pk.steerInput = getSteerValue();
    pk.driftHeld = input.drift;
    pk.brakeHeld = input.brake;

    // Drift audio feedback
    if (pk.isDrifting && rs.started) {
      rs.sparkAudioCd -= dt;
      if (rs.sparkAudioCd <= 0) {
        rs.sparkAudioCd = 0.14;
        kartAudio.driftTick();
      }
    }

    // Step AI & Physics (or dead-reckon + smoothly interpolate remote players / host-synced AI)
    const lerpT = Math.min(1, dt * 11);
    const yawLerpT = Math.min(1, dt * 13);
    for (const k of rs.karts) {
      if (k.isRemote || (k.isAI && rs.roomCode && !roomClient.isHost && rs.hasRemoteAi)) {
        if (k._hasNetData && k._netPos) {
          const rxAgeMs = nowMs - (k._netLastRxAt || nowMs);
          if (rs.started && rxAgeMs < 380 && Math.abs(k.speed) > 0.2) {
            k._netPos.x += Math.sin(k._netYaw || 0) * k.speed * dt;
            k._netPos.z += Math.cos(k._netYaw || 0) * k.speed * dt;
          }
          if (k.pos.distanceToSquared(k._netPos) > 324) {
            k.pos.copy(k._netPos);
          } else {
            k.pos.lerp(k._netPos, lerpT);
          }
          let diff = (k._netYaw || 0) - k.yaw;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          k.yaw += diff * yawLerpT;
          k.wheelSpin += k.speed * dt * 1.4;
          k.wheelSteer += ((k._netSteer || 0) - k.wheelSteer) * yawLerpT;
        }
        continue;
      }
      if (k.isAI && rs.started) {
        stepAIController(k, rs.track, rs.itemMgr, rs.karts, dt, handleRaceEvent);
      }
      stepKartPhysics(k, rs.track, dt, {
        autoMiniTurbo: state.autoMiniTurbo,
        raceStarted: rs.started,
        totalLaps: rs.track.cfg.laps,
        elapsedMs: rs.elapsedMs,
        onEvent: handleRaceEvent
      });
    }

    resolveKartCollisions(rs.karts);

    // Items
    if (rs.mode === "item" && rs.started) {
      stepItemBoxes(rs.track, rs.karts, dt, handleRaceEvent);
      stepItemEntities(rs.itemMgr, rs.karts, dt, handleRaceEvent);
    }

    // Update rankings
    const ranked = [...rs.karts].sort(compareKartRank);
    ranked.forEach((k, idx) => { k.rank = idx + 1; });

    // Render 3D & HUD
    renderer3d.syncAndRender(rs.karts, pk, rs.itemMgr, dt, nowMs / 1000);
    updateRaceHud(rs);
    drawMinimap(rs);

    rafId = requestAnimationFrame(raceLoop);
  }

  /* ======================== HUD & Minimap ======================== */
  function updateHudMode(mode, teamMode = false) {
    const gaugeWrap = $("nitroGaugeWrap");
    if (gaugeWrap) gaugeWrap.style.display = mode === "speed" ? "flex" : "none";
    const teamWrap = $("teamNitroWrap");
    if (teamWrap) teamWrap.style.display = (mode === "speed" && teamMode) ? "flex" : "none";
  }

  function updateRaceHud(rs) {
    const pk = rs.playerKart;
    $("hudRank").textContent = `${ordinal(pk.rank)} / ${rs.karts.length}`;
    $("hudLap").textContent = `LAP ${pk.lap}/${rs.track.cfg.laps}`;
    $("hudTimer").textContent = fmtRaceTime(rs.elapsedMs);
    $("hudSpeed").textContent = `${Math.round(Math.abs(pk.speed) * 4.6)} km/h`;

    if (rs.mode === "speed") {
      $("nitroGaugeFill").style.width = `${Math.min(100, Math.round(pk.nitroGauge))}%`;
      if (rs.teamMode && pk.team) {
        const tFill = $("teamNitroFill");
        if (tFill) tFill.style.width = `${Math.min(100, Math.round(rs.teamGauge[pk.team] || 0))}%`;
      }
    }

    // Mini-turbo button visibility/glow
    const mtBtn = $("btnMiniTurbo");
    if (mtBtn) {
      const ready = pk.miniTurboWindow > 0;
      mtBtn.classList.toggle("ready", ready);
      mtBtn.disabled = !ready;
    }

    const N2O_ICON_SVG = `<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ef4444"/><stop offset="55%" stop-color="#dc2626"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#e2e8f0"/><rect x="21" y="8" width="6" height="4" fill="#94a3b8"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oBody)" stroke="#38bdf8" stroke-width="2.2"/><path d="M13 17h22" stroke="rgba(255,255,255,0.45)" stroke-width="2" stroke-linecap="round"/><text x="24" y="31" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="13" letter-spacing="-0.5">N<tspan dy="2" font-size="9">2</tspan><tspan dy="-2">O</tspan></text></svg>`;
    const N2O_TEAM_ICON_SVG = `<svg class="n2o-icon-svg" viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="n2oTeamBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient></defs><rect x="19" y="4" width="10" height="5" rx="2" fill="#bae6fd"/><rect x="21" y="8" width="6" height="4" fill="#7dd3fc"/><rect x="10" y="11" width="28" height="32" rx="9" fill="url(#n2oTeamBody)" stroke="#bae6fd" stroke-width="2.4"/><path d="M13 17h22" stroke="rgba(255,255,255,0.65)" stroke-width="2.2" stroke-linecap="round"/><text x="24" y="29" text-anchor="middle" fill="#ffffff" font-family="Arial Black,Impact,sans-serif" font-weight="900" font-size="11.5" letter-spacing="-0.5">N<tspan dy="2" font-size="8">2</tspan><tspan dy="-2">O</tspan></text><text x="24" y="39" text-anchor="middle" fill="#bae6fd" font-family="Arial,sans-serif" font-weight="900" font-size="6.5" letter-spacing="0.5">TEAM</text></svg>`;

    // 2 Action slots (Nitro or Items)
    for (let i = 0; i < 2; i++) {
      const slotBtn = $(`actionSlot${i}`);
      if (!slotBtn) continue;
      if (rs.mode === "speed") {
        const q = pk.nitroQueue || [];
        const hasNitro = i < q.length || i < pk.nitroSlots;
        const nType = q[i] || "normal";
        const isTeam = hasNitro && nType === "team";
        if (hasNitro) {
          const wantKind = isTeam ? "n2o_team" : "n2o";
          if (slotBtn.dataset.slotKind !== wantKind) {
            slotBtn.innerHTML = isTeam ? N2O_TEAM_ICON_SVG : N2O_ICON_SVG;
            slotBtn.dataset.slotKind = wantKind;
          }
        } else {
          if (slotBtn.dataset.slotKind !== "empty") {
            slotBtn.textContent = "—";
            slotBtn.dataset.slotKind = "empty";
          }
        }
        slotBtn.classList.toggle("has-item", hasNitro);
        slotBtn.classList.toggle("has-nitro", hasNitro);
        slotBtn.classList.toggle("has-team-nitro", isTeam);
      } else {
        const itemId = pk.itemSlots[i];
        const it = itemId ? ITEM_TYPES[itemId] : null;
        slotBtn.dataset.slotKind = itemId || "empty";
        slotBtn.textContent = it ? it.icon : "—";
        slotBtn.classList.toggle("has-item", Boolean(it));
        slotBtn.classList.remove("has-nitro", "has-team-nitro");
      }
    }
  }

  function drawMinimap(rs) {
    const canvas = $("minimapCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const b = rs.track.bounds;
    const scale = Math.min((w - 14) / b.spanX, (h - 14) / b.spanZ);
    const ox = (w - b.spanX * scale) * 0.5;
    const oz = (h - b.spanZ * scale) * 0.5;

    const mapX = (x) => ox + (x - b.minX) * scale;
    const mapZ = (z) => oz + (z - b.minZ) * scale;

    // Track path
    ctx.beginPath();
    rs.track.samples.forEach((sp, i) => {
      if (i % 4 !== 0) return;
      const px = mapX(sp.point.x);
      const pz = mapZ(sp.point.z);
      if (i === 0) ctx.moveTo(px, pz);
      else ctx.lineTo(px, pz);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Karts
    for (const k of rs.karts) {
      const kx = mapX(k.pos.x);
      const kz = mapZ(k.pos.z);
      ctx.beginPath();
      ctx.arc(kx, kz, k.isPlayer ? 4.2 : 3.0, 0, Math.PI * 2);
      ctx.fillStyle = k.isPlayer ? "#38bdf8" : "#f43f5e";
      ctx.fill();
      if (k.isPlayer) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  }

  /* ======================== Action Triggers ======================== */
  function useActionSlot(slotIdx = 0) {
    if (!raceState || !raceState.started || raceState.finished) return;
    const pk = raceState.playerKart;
    if (raceState.mode === "speed") {
      if (pk.nitroSlots > 0 || (pk.nitroQueue && pk.nitroQueue.length > 0)) {
        const nType = (pk.nitroQueue && pk.nitroQueue.length > 0) ? pk.nitroQueue.shift() : "normal";
        pk.nitroSlots = pk.nitroQueue ? pk.nitroQueue.length : Math.max(0, pk.nitroSlots - 1);
        activateNitro(pk, nType);
        kartAudio.nitro();
        showToast(nType === "team" ? "💙 藍氣 N2O 加速！" : "🔥 氮氣加速！");
      }
    } else {
      useKartItem(raceState.itemMgr, pk, raceState.karts, slotIdx, handleRaceEvent);
    }
  }

  function pressMiniTurbo() {
    if (!raceState || !raceState.started) return;
    if (triggerMiniTurbo(raceState.playerKart)) {
      kartAudio.miniTurbo();
      showToast("⚡ 小噴發動！");
    }
  }

  function pressResetKart() {
    if (!raceState || !raceState.started) return;
    resetKartToTrack(raceState.playerKart, raceState.track);
    showToast("🔄 已復位至賽道");
  }

  function returnToLobby() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    roomClient.stopRaceSync();
    raceState = null;
    state.view = "lobby";
    $("finishModal").classList.remove("open");
    $("settingsModal").classList.remove("open");
    $("raceView").classList.remove("active");
    $("lobbyView").classList.add("active");
    if (roomClient.roomData && roomClient.isHost) {
      roomClient.resetRoomToWaiting().catch(() => {});
      notifyHubPresence("waiting", roomClient.roomCode, state.entryFee);
    } else if (roomClient.roomData) {
      notifyHubPresence("waiting", roomClient.roomCode, state.entryFee);
    } else {
      ensureAutoRoom();
    }
    renderRoomPanel();
    renderSelectionSummaries();
  }

  function exitToTower() {
    roomClient.leaveRoomBeacon();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "TOWER_EXIT_GAME", targetFloor: "5F" }, "*");
        return;
      }
    } catch (e) {}
    window.location.href = "../index.html";
  }
  window.addEventListener("pagehide", () => roomClient.leaveRoomBeacon());

  /* ======================== Controls Binding ======================== */
  function bindControls() {
    // Keyboard
    window.addEventListener("keydown", (e) => {
      if (state.view !== "race") return;
      if (e.code === "ArrowLeft" || e.code === "KeyA") input.left = true;
      else if (e.code === "ArrowRight" || e.code === "KeyD") input.right = true;
      else if (e.code === "ShiftLeft" || e.code === "ShiftRight") input.drift = true;
      else if (e.code === "ArrowDown" || e.code === "KeyS") input.brake = true;
      else if (e.code === "Space") {
        e.preventDefault();
        if (raceState && raceState.playerKart.miniTurboWindow > 0) {
          pressMiniTurbo();
        } else {
          useActionSlot(0);
        }
      } else if (e.code === "KeyR") {
        pressResetKart();
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.code === "ArrowLeft" || e.code === "KeyA") input.left = false;
      else if (e.code === "ArrowRight" || e.code === "KeyD") input.right = false;
      else if (e.code === "ShiftLeft" || e.code === "ShiftRight") input.drift = false;
      else if (e.code === "ArrowDown" || e.code === "KeyS") input.brake = false;
    });

    // Touch-slide Steering Pad (bottom-left)
    const steerPad = $("steerPad");
    const btnLeft = $("btnSteerLeft");
    const btnRight = $("btnSteerRight");
    let steerPointerId = null;

    const updateSteerFromClientX = (clientX) => {
      if (!steerPad) return;
      const rect = steerPad.getBoundingClientRect();
      const mid = rect.left + rect.width * 0.5;
      const dir = clientX < mid ? -1 : 1;
      input.touchSteer = dir;
      if (btnLeft) btnLeft.classList.toggle("pressed", dir === -1);
      if (btnRight) btnRight.classList.toggle("pressed", dir === 1);
    };

    const clearSteerTouch = () => {
      steerPointerId = null;
      input.touchSteer = 0;
      if (btnLeft) btnLeft.classList.remove("pressed");
      if (btnRight) btnRight.classList.remove("pressed");
    };

    if (steerPad) {
      steerPad.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        steerPointerId = e.pointerId;
        try { steerPad.setPointerCapture(e.pointerId); } catch (err) {}
        updateSteerFromClientX(e.clientX);
      });
      steerPad.addEventListener("pointermove", (e) => {
        if (steerPointerId === e.pointerId) {
          e.preventDefault();
          updateSteerFromClientX(e.clientX);
        }
      });
      steerPad.addEventListener("pointerup", (e) => {
        if (steerPointerId === e.pointerId) clearSteerTouch();
      });
      steerPad.addEventListener("pointercancel", clearSteerTouch);
    }

    // Hold buttons: Drift & Brake
    const bindHoldBtn = (el, onDown, onUp) => {
      if (!el) return;
      el.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        el.classList.add("pressed");
        onDown();
      });
      const release = () => {
        el.classList.remove("pressed");
        onUp();
      };
      el.addEventListener("pointerup", release);
      el.addEventListener("pointercancel", release);
      el.addEventListener("pointerleave", release);
    };

    bindHoldBtn($("btnDrift"), () => { input.drift = true; }, () => { input.drift = false; });
    bindHoldBtn($("btnBrake"), () => { input.brake = true; }, () => { input.brake = false; });

    // Tap buttons
    $("btnMiniTurbo")?.addEventListener("pointerdown", (e) => { e.preventDefault(); pressMiniTurbo(); });
    $("btnResetKart")?.addEventListener("pointerdown", (e) => { e.preventDefault(); pressResetKart(); });
    $("actionSlot0")?.addEventListener("pointerdown", (e) => { e.preventDefault(); useActionSlot(0); });
    $("actionSlot1")?.addEventListener("pointerdown", (e) => { e.preventDefault(); useActionSlot(1); });
  }

  /* ======================== Hub Messaging & Boot ======================== */
  window.addEventListener("message", (ev) => {
    const d = ev && ev.data;
    if (!d || typeof d !== "object") return;
    if (d.type === "TOWER_SESSION_SNAPSHOT") {
      if (d.rtdbUrl && typeof d.rtdbUrl === "string") {
        window.TOWER_RTDB_URL = d.rtdbUrl;
        roomClient.rtdbUrl = d.rtdbUrl.trim().replace(/\/+$/, "");
        roomClient.isRtdbReady = Boolean(roomClient.rtdbUrl);
        updateRtdbBadge();
      }
      if (d.guestId) { profile.id = d.guestId; safeSet("tower_guest_id", d.guestId); }
      profile.isAuthenticated = Boolean(d.isAuthenticated && d.playerId);
      profile.towerPlayerId = profile.isAuthenticated ? String(d.playerId) : "";
      safeSet("tower_active_auth_id", profile.towerPlayerId);
      if (d.playerData && typeof d.playerData === "object") {
        if (d.playerData.nickname) profile.nickname = String(d.playerData.nickname).slice(0, 12);
        if (Number.isFinite(Number(d.playerData.coins))) profile.coins = Math.max(0, Math.round(Number(d.playerData.coins)));
        if (Array.isArray(d.playerData.logs)) profile.logs = d.playerData.logs.slice(0, 30);
        if (Array.isArray(d.playerData.ownedItems)) syncOwnedFromItems(d.playerData.ownedItems);
        saveLocalMirror();
      } else {
        loadLocalMirror();
      }
      renderLobbyProfile();
      renderGarageCards();
      renderSelectionSummaries();
      if (state.view === "lobby" && !roomClient.roomData) {
        ensureAutoRoom();
      } else {
        notifyHubPresence(state.view === "race" ? "playing" : "waiting", roomClient.roomCode, state.entryFee);
      }
    } else if (d.type === "TOWER_KART_UNLOCKED") {
      if (d.ok && d.kartId) {
        profile.ownedKarts = Array.from(new Set([...profile.ownedKarts, d.kartId]));
        saveLocalMirror();
        renderGarageCards();
      }
    } else if (d.type === "TOWER_JOIN_ROOM" && /^\d{6}$/.test(String(d.roomCode || "").trim())) {
      joinRoomByCode(d.roomCode);
    } else if (d.type === "TOWER_FRIENDS_STATUS") {
      inviteFriendsCache = Array.isArray(d.friends) ? d.friends : [];
      renderInviteFriendsList();
    } else if (d.type === "TOWER_INVITE_SENT") {
      if (!d.ok) showToast("⚠️ 發送邀請失敗，請確認已登入空島通行證");
    }
  });

  // Expose UI handlers
  window.KartApp = {
    openPicker,
    closePicker,
    selectTrack,
    selectMode,
    toggleMyTeam,
    selectFee,
    openCustomFeeModal,
    confirmCustomFee,
    selectAiCount,
    selectKart,
    startQuickRace,
    createRoom,
    joinRoom: () => joinRoomByCode(),
    fillAI: () => {
      const playerCount = roomClient.roomData?.players ? Object.keys(roomClient.roomData.players).length : 1;
      const needed = Math.max(0, MAX_ROOM_SLOTS - playerCount);
      roomClient.fillAI(needed);
      showToast(needed > 0 ? `🤖 已補滿 ${needed} 位 AI 車手（共 ${MAX_ROOM_SLOTS} 席）` : `🏁 真人車手已滿 ${MAX_ROOM_SLOTS} 席！`);
    },
    startRoomRace: () => {
      if (!checkEntryFee(Number(roomClient.roomData?.entryFee) || 0)) return;
      roomClient.startRace();
    },
    leaveRoom,
    copyRoomCode,
    openInviteModal,
    closeInviteModal,
    inviteFriend,
    returnToLobby,
    replayRace: () => {
      if (roomClient.roomData && roomClient.roomCode) {
        if (roomClient.isHost) {
          if (!checkEntryFee(Number(roomClient.roomData?.entryFee) || 0)) return;
          state.view = "lobby";
          $("finishModal").classList.remove("open");
          roomClient.startRace();
          return;
        }
        const curStartedAt = Number(roomClient.roomData.startedAt) || 0;
        if (roomClient.roomData.status === "racing" && curStartedAt > lastLaunchedStartedAt) {
          lastLaunchedStartedAt = curStartedAt;
          launchRace({
            trackId: roomClient.roomData.trackId || state.trackId,
            mode: roomClient.roomData.mode || state.mode,
            teamMode: Boolean(roomClient.roomData.teamMode),
            entryFee: Number(roomClient.roomData.entryFee) || 0,
            aiCount: Number(roomClient.roomData.aiCount) || 0,
            roomCode: roomClient.roomData.code,
            startedAt: curStartedAt
          });
          return;
        }
        returnToLobby();
        showToast("🏠 已回到賽道房，等待房主按「再來一局」");
        return;
      }
      const cfg = raceState ? {
        trackId: raceState.track.cfg.id,
        mode: raceState.mode,
        teamMode: raceState.teamMode,
        entryFee: raceState.entryFee,
        aiCount: raceState.karts.filter((k) => k.isAI).length
      } : {
        trackId: state.trackId,
        mode: state.mode,
        teamMode: state.teamMode,
        entryFee: state.entryFee,
        aiCount: state.aiCount
      };
      launchRace(cfg);
    },
    openSettings: () => $("settingsModal")?.classList.add("open"),
    closeSettings: () => $("settingsModal")?.classList.remove("open"),
    openControls: () => $("controlsModal")?.classList.add("open"),
    closeControls: () => $("controlsModal")?.classList.remove("open"),
    toggleAutoMiniTurbo: () => {
      state.autoMiniTurbo = !state.autoMiniTurbo;
      safeSet("tower_kart_auto_mt", state.autoMiniTurbo ? "1" : "0");
      const btn = $("btnToggleAutoMT");
      if (btn) btn.textContent = state.autoMiniTurbo ? "✅ 開啟" : "❌ 關閉";
    },
    toggleMute: () => {
      kartAudio.setMuted(!kartAudio.muted);
      const btn = $("btnToggleMute");
      if (btn) btn.textContent = kartAudio.muted ? "🔇 靜音" : "🔊 開啟";
    },
    dismissRotatePrompt: () => {
      rotatePromptDismissed = true;
      $("rotateLandscapeOverlay")?.classList.remove("open");
    },
    exitToTower
  };

  /* ======================== 3D Lobby Showroom ======================== */
  const KART_SHOWCASE_META = {
    formula: { tier: "CLASSIC", stats: [86, 82, 88, 84] },
    buggy:   { tier: "R · 越野", stats: [80, 90, 84, 82] },
    banana:  { tier: "SR · 限定", stats: [92, 88, 86, 90] },
    bathtub: { tier: "SSR · 傳說", stats: [94, 92, 90, 95] }
  };

  let showcase = null;
  function updateShowcaseKart(kartId) {
    const spec = getKartSpec(kartId);
    const meta = KART_SHOWCASE_META[spec.id] || KART_SHOWCASE_META.formula;
    const titleEl = $("showcaseKartTitle");
    const tagEl = $("showcaseKartTag");
    const tierEl = $("showcaseTierBadge");
    if (titleEl) titleEl.textContent = `${spec.icon} ${spec.name}`;
    if (tagEl) tagEl.textContent = spec.tag;
    if (tierEl) tierEl.textContent = meta.tier;
    const ids = ["statSpeed", "statAccel", "statDrift", "statNitro"];
    ids.forEach((id, i) => {
      const el = $(id);
      if (el) el.style.width = `${meta.stats[i]}%`;
    });

    if (!showcase || showcase.currentKartId === spec.id) return;
    if (showcase.kartGroup) showcase.turntable.remove(showcase.kartGroup);
    const built = buildDetailedKartMesh(spec.id, spec.color);
    built.root.position.y = 0.04;
    showcase.turntable.add(built.root);
    showcase.kartGroup = built.root;
    showcase.currentKartId = spec.id;
  }

  function initLobbyShowcase() {
    const canvas = $("lobbyShowcaseCanvas");
    if (!canvas || showcase) return;
    try {
      const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.1, 40);
      camera.position.set(0, 2.05, 5.1);
      camera.lookAt(0, 0.55, 0);

      scene.add(new THREE.AmbientLight(0xffffff, 0.85));
      const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
      keyLight.position.set(4, 7, 5);
      scene.add(keyLight);
      const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.8);
      rimLight.position.set(-5, 3, -4);
      scene.add(rimLight);

      const turntable = new THREE.Group();
      const discGeo = new THREE.CylinderGeometry(1.95, 2.1, 0.16, 36);
      const discMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.25 });
      const disc = new THREE.Mesh(discGeo, discMat);
      disc.position.y = -0.08;
      turntable.add(disc);

      const ringGeo = new THREE.TorusGeometry(1.98, 0.04, 10, 48);
      ringGeo.rotateX(Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.y = 0.01;
      turntable.add(ring);
      scene.add(turntable);

      showcase = { renderer, scene, camera, turntable, kartGroup: null, currentKartId: "" };
      updateShowcaseKart(state.kartId);

      const resizeShowcase = () => {
        if (!showcase || !canvas.parentElement) return;
        const w = canvas.parentElement.clientWidth || 400;
        const h = canvas.parentElement.clientHeight || 238;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resizeShowcase();
      window.addEventListener("resize", resizeShowcase);

      let lastTick = 0;
      const tick = (now) => {
        requestAnimationFrame(tick);
        if (state.view !== "lobby") return;
        if (now - lastTick < 30) return;
        lastTick = now;
        turntable.rotation.y += 0.014;
        renderer.render(scene, camera);
      };
      requestAnimationFrame(tick);
    } catch (e) {}
  }

  let rotatePromptDismissed = false;
  function syncRotateOverlay() {
    const el = $("rotateLandscapeOverlay");
    if (!el) return;
    const isTouch = (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
    const isPortrait = window.innerHeight > window.innerWidth;
    const isMobileWidth = window.innerWidth <= 900;
    if (!isPortrait) {
      el.classList.remove("open");
      return;
    }
    const shouldShow = isTouch && isPortrait && isMobileWidth && !rotatePromptDismissed;
    el.classList.toggle("open", shouldShow);
  }

  function renderTrackPreviews() {
    document.querySelectorAll("[data-track-preview]").forEach((canvas) => {
      const tid = canvas.getAttribute("data-track-preview");
      const track = buildTrackData(tid);
      const ctx = canvas.getContext("2d");
      if (!ctx || !track) return;

      const w = canvas.width;
      const h = canvas.height;
      const cfg = track.cfg;
      const pad = 10;
      const scale = Math.min((w - pad * 2) / track.bounds.spanX, (h - pad * 2) / track.bounds.spanZ);
      const ox = (w - track.bounds.spanX * scale) * 0.5;
      const oz = (h - track.bounds.spanZ * scale) * 0.5;
      const toX = (x) => ox + (x - track.bounds.minX) * scale;
      const toY = (z) => oz + (z - track.bounds.minZ) * scale;

      const bgHex = `#${cfg.waterColor.toString(16).padStart(6, "0")}`;
      const groundHex = `#${cfg.groundColor.toString(16).padStart(6, "0")}`;
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, bgHex);
      grad.addColorStop(1, groundHex);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(15, 23, 42, 0.42)";
      ctx.fillRect(0, 0, w, h);

      // Shoulder outline
      ctx.beginPath();
      track.samples.forEach((sp, i) => {
        const px = toX(sp.point.x);
        const py = toY(sp.point.z);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.lineWidth = 7;
      ctx.strokeStyle = `#${cfg.shoulderColorA.toString(16).padStart(6, "0")}`;
      ctx.stroke();

      // Road core
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = `#${cfg.roadColor.toString(16).padStart(6, "0")}`;
      ctx.stroke();

      // Start/finish marker
      const sp0 = track.samples[0];
      if (sp0) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(toX(sp0.point.x), toY(sp0.point.z), 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  // Init
  loadLocalMirror();
  initLobbyShowcase();
  renderTrackPreviews();
  renderGarageCards();
  syncSelectionButtons();
  renderSelectionSummaries();
  updateRtdbBadge();
  bindControls();
  syncRotateOverlay();
  window.addEventListener("resize", syncRotateOverlay);
  window.addEventListener("orientationchange", () => setTimeout(syncRotateOverlay, 60));

  const mtToggle = $("btnToggleAutoMT");
  if (mtToggle) mtToggle.textContent = state.autoMiniTurbo ? "✅ 開啟" : "❌ 關閉";
  const muteToggle = $("btnToggleMute");
  if (muteToggle) muteToggle.textContent = kartAudio.muted ? "🔇 靜音" : "🔊 開啟";

  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: "TOWER_REQUEST_SESSION" }, "*");
    }
  } catch (e) {}

  const urlParams = new URLSearchParams(window.location.search);
  const joinParam = urlParams.get("join");
  if (joinParam && /^\d{6}$/.test(joinParam.trim())) {
    setTimeout(() => joinRoomByCode(joinParam.trim()), 250);
  } else {
    setTimeout(() => {
      if (state.view === "lobby" && !roomClient.roomData) {
        ensureAutoRoom();
      }
    }, 450);
  }
})();
