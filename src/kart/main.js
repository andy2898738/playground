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
import { KART_GARAGE, getKartSpec } from "./karts.js";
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
    const amt = Math.round(Number(delta) || 0);
    profile.coins = Math.max(0, profile.coins + amt);
    profile.logs.unshift({
      floor: "5F",
      reason,
      delta: amt,
      time: nowHHMM()
    });
    profile.logs = profile.logs.slice(0, 30);
    syncToHub(true);
  }

  function notifyHubPresence(status = "lobby", roomCode = "", entryFee = 0) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: "TOWER_CHILD_PRESENCE_UPDATE",
          floor: "5F",
          gameName: "鬼島卡丁車",
          status,
          roomCode,
          entryFee
        }, "*");
      }
    } catch (e) {}
  }

  /* ======================== App State ======================== */
  const state = {
    view: "lobby", // 'lobby' | 'race'
    trackId: "coral",
    mode: "speed", // 'speed' | 'item'
    kartId: getKartSpec(safeGet("tower_kart_selected_id", "formula")).id,
    entryFee: 0,   // 0 | 50 | 200
    aiCount: 3,    // 3..5
    autoMiniTurbo: safeGet("tower_kart_auto_mt", "0") === "1"
  };

  const roomClient = new KartRoomClient();
  let renderer3d = null;
  let raceState = null;
  let rafId = 0;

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

  function renderRoomPanel() {
    const panel = $("roomWaitingPanel");
    const setupPanel = $("lobbySetupGrid");
    if (!panel || !setupPanel) return;

    if (!roomClient.roomData) {
      panel.style.display = "none";
      setupPanel.style.display = "grid";
      return;
    }

    setupPanel.style.display = "none";
    panel.style.display = "block";
    const r = roomClient.roomData;
    $("roomCodeDisplay").textContent = r.code;
    $("roomTrackDisplay").textContent = TRACK_CONFIGS[r.trackId]?.name || r.trackId;
    $("roomModeDisplay").textContent = r.mode === "item" ? "🎁 道具模式" : "🏁 競速模式";
    $("roomFeeDisplay").textContent = r.entryFee > 0 ? `${r.entryFee} 🪙` : "單人練車 / AI 賽";

    const listEl = $("roomPlayersList");
    const players = Object.values(r.players || {});
    const totalSlots = Math.min(6, players.length + (r.aiCount || 3));
    const aiNeeded = Math.max(0, totalSlots - players.length);

    let html = players.map((p) => `
      <div class="room-slot player">
        <span>🏎️ ${p.name}${p.isHost ? " (房主)" : ""}</span>
        <span class="slot-tag ready">已準備</span>
      </div>
    `).join("");

    for (let i = 0; i < aiNeeded; i++) {
      const ai = AI_RACER_PRESETS[i % AI_RACER_PRESETS.length];
      html += `
        <div class="room-slot ai">
          <span>🤖 ${ai.name}</span>
          <span class="slot-tag ai">AI 車手</span>
        </div>
      `;
    }
    listEl.innerHTML = html;
  }

  roomClient.onRoomUpdate = (r) => {
    renderRoomPanel();
    if (r && r.status === "racing" && state.view !== "race") {
      launchRace({
        trackId: r.trackId || state.trackId,
        mode: r.mode || state.mode,
        entryFee: Number(r.entryFee) || 0,
        aiCount: Number(r.aiCount) || 3,
        roomCode: r.code
      });
    }
  };

  /* ======================== Lobby Actions ======================== */
  function selectTrack(tid) {
    state.trackId = TRACK_CONFIGS[tid] ? tid : "coral";
    document.querySelectorAll("[data-track]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-track") === state.trackId);
    });
  }

  function selectMode(mode) {
    state.mode = mode === "item" ? "item" : "speed";
    document.querySelectorAll("[data-mode]").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-mode") === state.mode);
    });
  }

  function selectFee(fee) {
    state.entryFee = [0, 50, 200].includes(Number(fee)) ? Number(fee) : 0;
    document.querySelectorAll("[data-fee]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-fee")) === state.entryFee);
    });
  }

  function selectAiCount(n) {
    state.aiCount = Math.max(3, Math.min(5, Number(n) || 3));
    document.querySelectorAll("[data-ai]").forEach((b) => {
      b.classList.toggle("active", Number(b.getAttribute("data-ai")) === state.aiCount);
    });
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
        showToast(`🎉 已購買並裝備「${spec.icon} ${spec.name}」！`);
      } else {
        addCoinDelta(-spec.price, `購買卡丁車：${spec.name}`);
        profile.ownedKarts = Array.from(new Set([...profile.ownedKarts, spec.id]));
        state.kartId = spec.id;
        safeSet("tower_kart_selected_id", state.kartId);
        saveLocalMirror();
        renderGarageCards();
        showToast(`🎉 已購買並裝備「${spec.icon} ${spec.name}」！`);
      }
      return;
    }

    state.kartId = spec.id;
    safeSet("tower_kart_selected_id", state.kartId);
    renderGarageCards();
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
      entryFee: state.entryFee,
      aiCount: state.aiCount
    });
  }

  async function createRoom() {
    if (!isKartOwned(state.kartId)) {
      showToast("⚠️ 請先解鎖或選擇已擁有的車輛！");
      return;
    }
    if (!checkEntryFee(state.entryFee)) return;
    const myId = profile.towerPlayerId || profile.id;
    await roomClient.createRoom({
      hostId: myId,
      hostName: profile.nickname || "鬼島車手",
      kartId: state.kartId,
      trackId: state.trackId,
      mode: state.mode,
      entryFee: state.entryFee,
      aiCount: state.aiCount
    });
    notifyHubPresence("waiting", roomClient.roomCode, state.entryFee);
    showToast(`🎈 已開啟浮空島賽道房 ${roomClient.roomCode}`);
  }

  async function joinRoomByCode(codeInput) {
    const code = String(codeInput || $("joinCodeInput")?.value || "").trim();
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
    if (res.fallbackSolo) {
      showToast(`🤖 已開啟本機 AI 練車房 ${code}`);
    } else {
      showToast(`🎈 已登島加入賽道房 ${code}`);
    }
  }

  function leaveRoom() {
    roomClient.cleanup();
    renderRoomPanel();
    notifyHubPresence("lobby", "", 0);
  }

  /* ======================== Race Lifecycle ======================== */
  function launchRace({ trackId, mode, entryFee, aiCount, roomCode = "" }) {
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

    const totalRacers = 1 + aiCount;
    const karts = [];

    const playerSpec = getKartSpec(isKartOwned(state.kartId) ? state.kartId : "formula");
    const playerStart = track.getStartTransform(0, totalRacers);
    const playerKart = createKartState({
      id: "player",
      name: profile.nickname || "鬼島車手",
      kartId: playerSpec.id,
      isPlayer: true,
      isAI: false,
      color: playerSpec.color,
      accentColor: playerSpec.accent,
      startTransform: playerStart,
      skill: 1.0,
      mode
    });
    karts.push(playerKart);

    for (let i = 0; i < aiCount; i++) {
      const preset = AI_RACER_PRESETS[i % AI_RACER_PRESETS.length];
      const st = track.getStartTransform(i + 1, totalRacers);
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
        mode
      });
      aiKart._laneOffset = preset.lane;
      karts.push(aiKart);
    }

    const itemMgr = createItemManager();
    raceState = {
      track,
      mode,
      entryFee,
      karts,
      playerKart,
      itemMgr,
      countdown: 3.2,
      lastBeep: 4,
      started: false,
      finished: false,
      elapsedMs: 0,
      lastFrameMs: performance.now(),
      sparkAudioCd: 0
    };

    // Snap camera behind player immediately
    const fwdX = Math.sin(playerKart.yaw);
    const fwdZ = Math.cos(playerKart.yaw);
    renderer3d.camPos.set(playerKart.pos.x - fwdX * 8, playerKart.pos.y + 4, playerKart.pos.z - fwdZ * 8);
    renderer3d.camLook.set(playerKart.pos.x + fwdX * 5, playerKart.pos.y + 1, playerKart.pos.z + fwdZ * 5);

    updateHudMode(mode);
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(raceLoop);
  }

  function handleRaceEvent(type, kart, extra) {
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

  function finishPlayerRace() {
    if (!raceState || raceState.finished) return;
    raceState.finished = true;

    const sorted = [...raceState.karts].sort((a, b) => b.totalProgress - a.totalProgress);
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

    titleEl.textContent = rank === 1 ? "🏆 冠軍衝線！" : `🏁 第 ${rank} 名完賽！`;
    if (fee > 0) {
      subEl.textContent = `總彩池 ${totalPool} 🪙（70% 冠軍 +${firstPrize} / 30% 亞軍 +${secondPrize}）` + (reward > 0 ? ` · 你獲得 +${reward} 🪙` : "");
    } else {
      subEl.textContent = reward > 0 ? `單人練車 / AI 賽獎勵 +${reward} 🪙` : "再接再厲，下次奪冠！";
    }

    listEl.innerHTML = sorted.map((k, idx) => {
      const rNum = idx + 1;
      const timeStr = k.finished ? fmtRaceTime(k.finishTimeMs) : "競速中";
      const pAmt = prizeForRank(rNum);
      const prizeBadge = pAmt > 0 ? `<span class="f-prize">+${pAmt} 🪙</span>` : "";
      const kSpec = getKartSpec(k.kartId);
      return `
        <div class="finish-row ${k.isPlayer ? "me" : ""}">
          <span class="f-rank">${ordinal(rNum)}</span>
          <span class="f-name">${k.isPlayer ? "⭐ " : ""}${kSpec.icon} ${k.name}</span>
          ${prizeBadge}
          <span class="f-time">${timeStr}</span>
        </div>
      `;
    }).join("");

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
    if (!rs.started) {
      rs.countdown -= dt;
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

    // Step AI & Physics
    for (const k of rs.karts) {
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
    const ranked = [...rs.karts].sort((a, b) => b.totalProgress - a.totalProgress);
    ranked.forEach((k, idx) => { k.rank = idx + 1; });

    // Render 3D & HUD
    renderer3d.syncAndRender(rs.karts, pk, rs.itemMgr, dt, nowMs / 1000);
    updateRaceHud(rs);
    drawMinimap(rs);

    rafId = requestAnimationFrame(raceLoop);
  }

  /* ======================== HUD & Minimap ======================== */
  function updateHudMode(mode) {
    const gaugeWrap = $("nitroGaugeWrap");
    if (gaugeWrap) gaugeWrap.style.display = mode === "speed" ? "flex" : "none";
  }

  function updateRaceHud(rs) {
    const pk = rs.playerKart;
    $("hudRank").textContent = `${ordinal(pk.rank)} / ${rs.karts.length}`;
    $("hudLap").textContent = `LAP ${pk.lap}/${rs.track.cfg.laps}`;
    $("hudTimer").textContent = fmtRaceTime(rs.elapsedMs);
    $("hudSpeed").textContent = `${Math.round(Math.abs(pk.speed) * 3.6)} km/h`;

    if (rs.mode === "speed") {
      $("nitroGaugeFill").style.width = `${Math.min(100, Math.round(pk.nitroGauge))}%`;
    }

    // Mini-turbo button visibility/glow
    const mtBtn = $("btnMiniTurbo");
    if (mtBtn) {
      const ready = pk.miniTurboWindow > 0;
      mtBtn.classList.toggle("ready", ready);
      mtBtn.disabled = !ready;
    }

    // 2 Action slots (Nitro or Items)
    for (let i = 0; i < 2; i++) {
      const slotBtn = $(`actionSlot${i}`);
      if (!slotBtn) continue;
      if (rs.mode === "speed") {
        const hasNitro = i < pk.nitroSlots;
        slotBtn.textContent = hasNitro ? "🔥" : "—";
        slotBtn.classList.toggle("has-item", hasNitro);
      } else {
        const itemId = pk.itemSlots[i];
        const it = itemId ? ITEM_TYPES[itemId] : null;
        slotBtn.textContent = it ? it.icon : "—";
        slotBtn.classList.toggle("has-item", Boolean(it));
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
      if (pk.nitroSlots > 0) {
        pk.nitroSlots -= 1;
        activateNitro(pk);
        kartAudio.nitro();
        showToast("🔥 氮氣加速！");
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
    raceState = null;
    state.view = "lobby";
    $("finishModal").classList.remove("open");
    $("settingsModal").classList.remove("open");
    $("raceView").classList.remove("active");
    $("lobbyView").classList.add("active");
    roomClient.cleanup();
    renderRoomPanel();
    notifyHubPresence("lobby", "", 0);
  }

  function exitToTower() {
    roomClient.cleanup();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: "TOWER_EXIT_GAME", targetFloor: "5F" }, "*");
        return;
      }
    } catch (e) {}
    window.location.href = "../index.html";
  }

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
      notifyHubPresence(state.view === "race" ? "playing" : "lobby", roomClient.roomCode, state.entryFee);
    } else if (d.type === "TOWER_KART_UNLOCKED") {
      if (d.ok && d.kartId) {
        profile.ownedKarts = Array.from(new Set([...profile.ownedKarts, d.kartId]));
        saveLocalMirror();
        renderGarageCards();
      }
    } else if (d.type === "TOWER_JOIN_ROOM" && /^\d{6}$/.test(String(d.roomCode || "").trim())) {
      joinRoomByCode(d.roomCode);
    }
  });

  // Expose UI handlers
  window.KartApp = {
    selectTrack,
    selectMode,
    selectFee,
    selectAiCount,
    selectKart,
    startQuickRace,
    createRoom,
    joinRoom: () => joinRoomByCode(),
    fillAI: () => roomClient.fillAI(Math.max(3, state.aiCount)),
    startRoomRace: () => {
      if (!checkEntryFee(Number(roomClient.roomData?.entryFee) || 0)) return;
      roomClient.startRace();
    },
    leaveRoom,
    returnToLobby,
    replayRace: () => {
      const cfg = raceState ? {
        trackId: raceState.track.cfg.id,
        mode: raceState.mode,
        entryFee: raceState.entryFee,
        aiCount: raceState.karts.length - 1
      } : {
        trackId: state.trackId,
        mode: state.mode,
        entryFee: state.entryFee,
        aiCount: state.aiCount
      };
      launchRace(cfg);
    },
    openSettings: () => $("settingsModal")?.classList.add("open"),
    closeSettings: () => $("settingsModal")?.classList.remove("open"),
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

  // Init
  loadLocalMirror();
  renderGarageCards();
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
  }
})();
