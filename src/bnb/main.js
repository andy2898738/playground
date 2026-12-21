import { CHAR_SPECS, MAP_CONFIGS, getCharSpec } from "./maps.js";
import { createBnbMatch, placeBombForPlayer, stepBnbMatch, useNeedleForPlayer } from "./engine.js";
import { renderBnbScene, renderCharPortraitSvg, renderMapPreviewCanvas } from "./renderer.js";
import { BnbRoomClient } from "./rtdb.js";

(() => {
  const client = new BnbRoomClient();
  const state = {
    isAuthenticated: false,
    playerId: localStorage.getItem("bnb_pid") || `bnb_${Math.random().toString(36).slice(2, 8)}`,
    nickname: localStorage.getItem("bnb_nick") || "鬼島水手",
    coins: Number(localStorage.getItem("bnb_coins") || 500),
    ownedChars: JSON.parse(localStorage.getItem("bnb_owned_chars") || '["bazzi"]'),
    selectedChar: localStorage.getItem("bnb_char") || "bazzi",
    friends: [],
    match: null,
    view: "lobby",
    countdownVal: 0,
    keys: { up: 0, down: 0, left: 0, right: 0 },
    joyVec: { x: 0, y: 0 },
    lastFrameMs: performance.now(),
    rafId: 0,
    lastPushMs: 0,
    payoutDone: false
  };
  localStorage.setItem("bnb_pid", state.playerId);

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("bnbToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function postParent(payload) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(payload, "*");
      }
    } catch (e) {}
  }

  function mutateCoins(delta, reason) {
    if (!delta) return;
    state.coins = Math.max(0, Math.round(state.coins + delta));
    localStorage.setItem("bnb_coins", String(state.coins));
    updateTopbar();
    postParent({
      type: "TOWER_CHILD_PROFILE_SYNC",
      coins: state.coins,
      expectedPlayerId: state.playerId,
      fromAuth: state.isAuthenticated,
      persistCloud: true,
      reason
    });
  }

  function updateTopbar() {
    if ($("lobbyNickValue")) $("lobbyNickValue").textContent = state.nickname;
    if ($("lobbyCoinValue")) $("lobbyCoinValue").textContent = String(state.coins);
    const rd = client.roomData;
    if ($("roomCodeDisplay")) $("roomCodeDisplay").textContent = rd ? rd.code : "------";
    if ($("bnbInviteRoomCode")) $("bnbInviteRoomCode").textContent = rd ? rd.code : "------";
    if ($("rtdbStatusBadge")) {
      const humanCount = rd && rd.players ? Object.keys(rd.players).length : 1;
      $("rtdbStatusBadge").textContent = humanCount > 1 ? "🟢 即時連線" : "🤖 單人 / AI";
    }
  }

  function buildSlotList(rd) {
    const mode = (rd && rd.mode) || "ffa";
    const aiCount = rd ? Number(rd.aiCount ?? 3) : 3;
    const humans = rd && rd.players ? Object.values(rd.players).sort((a, b) => (a.slotIdx || 0) - (b.slotIdx || 0)) : [];
    const slots = [null, null, null, null];
    for (const h of humans) {
      const idx = Math.max(0, Math.min(3, Number(h.slotIdx || 0)));
      if (!slots[idx]) {
        slots[idx] = {
          id: h.id,
          name: h.name,
          charId: h.charId || "bazzi",
          team: h.team || (idx % 2 === 0 ? "A" : "B"),
          isHuman: true,
          isAI: false,
          isHost: rd && rd.hostId === h.id
        };
      }
    }
    const aiPool = [
      { id: "ai_1", name: "AI 藍寶", charId: "bazzi" },
      { id: "ai_2", name: "AI 睏寶", charId: "dao" },
      { id: "ai_3", name: "AI 痞子妹", charId: "marid" },
      { id: "ai_4", name: "AI 工頭", charId: "mos" }
    ];
    let addedAi = 0;
    for (let i = 0; i < 4; i++) {
      if (!slots[i] && addedAi < aiCount) {
        const ai = aiPool[i];
        slots[i] = {
          id: ai.id,
          name: ai.name,
          charId: ai.charId,
          team: i % 2 === 0 ? "A" : "B",
          isHuman: false,
          isAI: true,
          isHost: false
        };
        addedAi++;
      } else if (!slots[i]) {
        slots[i] = { empty: true };
      }
    }
    return { slots, mode, humanCount: humans.length };
  }

  function renderLobby() {
    updateTopbar();
    const rd = client.roomData;
    const { slots, mode, humanCount } = buildSlotList(rd);
    const totalFilled = slots.filter((s) => !s.empty).length;

    if ($("roomCountBadge")) $("roomCountBadge").textContent = `真人 ${humanCount} · 共 ${totalFilled}/4 席`;
    if ($("roomPlayersList")) {
      $("roomPlayersList").innerHTML = slots
        .map((s, idx) => {
          if (s.empty) {
            return `<div class="slot-card empty"><span class="slot-num">#${idx + 1}</span><div class="slot-avatar">＋</div><div class="slot-name">空位</div></div>`;
          }
          const teamCls = mode === "team" ? (s.team === "A" ? "team-a" : "team-b") : "";
          const badge = mode === "team" ? (s.team === "A" ? "🔵 藍隊" : "🔴 紅隊") : (s.isHost ? "👑 房主" : s.isAI ? "🤖 AI" : "👤 玩家");
          return `
            <div class="slot-card ${teamCls}">
              <span class="slot-num">#${idx + 1}</span>
              <span class="slot-badge">${badge}</span>
              <div class="slot-avatar">${renderCharPortraitSvg(s.charId)}</div>
              <div class="slot-name">${s.name}</div>
            </div>
          `;
        })
        .join("");
    }

    const sp = getCharSpec(state.selectedChar);
    const mp = MAP_CONFIGS[(rd && rd.mapId) || "village"] || MAP_CONFIGS.village;
    const fee = rd ? Number(rd.entryFee || 0) : 0;
    if ($("summaryCharName")) $("summaryCharName").textContent = `${sp.name}（${sp.subtitle}）`;
    if ($("summaryMapName")) $("summaryMapName").textContent = mp.name;
    if ($("summaryModeName")) $("summaryModeName").textContent = mode === "team" ? "🛡️ 2v2 組隊" : "⚔️ 個人混戰";
    if ($("summaryFeeName")) $("summaryFeeName").textContent = fee > 0 ? `🪙 ${fee} 鬼島幣` : "免費練手";

    const isHost = client.isHost || !rd;
    if ($("btnStartRoomMatch")) $("btnStartRoomMatch").style.display = isHost ? "inline-flex" : "none";
    if ($("btnFillAI")) $("btnFillAI").style.display = isHost ? "inline-flex" : "none";
    if ($("roomGuestWaitHint")) $("roomGuestWaitHint").style.display = isHost ? "none" : "flex";
  }

  function renderCharModal() {
    const grid = $("charPickerGrid");
    if (!grid) return;
    grid.innerHTML = CHAR_SPECS.map((c) => {
      const owned = state.ownedChars.includes(c.id) || c.price === 0;
      const active = state.selectedChar === c.id;
      return `
        <button type="button" class="choice-card ${active ? "active" : ""}" onclick="BnbApp.selectChar('${c.id}')">
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="width:42px;height:42px;flex-shrink:0;">${renderCharPortraitSvg(c.id)}</div>
            <div>
              <div>${c.name}</div>
              <small style="color:${owned ? "#4ade80" : "#fbbf24"}">${owned ? "已擁有" : `🪙 ${c.price} 購買`}</small>
            </div>
          </div>
        </button>
      `;
    }).join("");
  }

  function renderMapModal() {
    const grid = $("mapPickerGrid");
    if (!grid) return;
    const cur = (client.roomData && client.roomData.mapId) || "village";
    grid.innerHTML = Object.values(MAP_CONFIGS)
      .map(
        (m) => `
      <button type="button" class="choice-card ${cur === m.id ? "active" : ""}" onclick="BnbApp.selectMap('${m.id}')">
        <canvas class="map-thumb" data-map="${m.id}" width="120" height="72" style="width:100%;height:54px;border-radius:8px;margin-bottom:4px;display:block;"></canvas>
        <div>${m.name}</div>
        <small style="color:#94a3b8">${m.desc}</small>
      </button>
    `
      )
      .join("");
    grid.querySelectorAll("canvas.map-thumb").forEach((c) => renderMapPreviewCanvas(c, c.dataset.map));
  }

  function openPicker(kind) {
    if (kind === "char") renderCharModal();
    if (kind === "map") renderMapModal();
    const map = {
      char: "charPickerModal",
      map: "mapPickerModal",
      mode: "modePickerModal",
      bet: "betPickerModal",
      join: "joinRoomModal"
    };
    const el = $(map[kind]);
    if (el) el.classList.add("open");
  }

  function closePicker(kind) {
    if (!kind) {
      document.querySelectorAll(".bnb-modal").forEach((m) => m.classList.remove("open"));
      return;
    }
    const map = {
      char: "charPickerModal",
      map: "mapPickerModal",
      mode: "modePickerModal",
      bet: "betPickerModal",
      join: "joinRoomModal",
      invite: "inviteModal",
      controls: "controlsModal",
      finish: "finishModal",
      travel: "travelModal"
    };
    const el = $(map[kind]);
    if (el) el.classList.remove("open");
  }

  async function selectChar(charId) {
    const sp = getCharSpec(charId);
    const owned = state.ownedChars.includes(charId) || sp.price === 0;
    if (!owned) {
      if (state.coins < sp.price) {
        showToast(`鬼島幣不足（需要 ${sp.price} 幣）`);
        return;
      }
      state.ownedChars.push(charId);
      localStorage.setItem("bnb_owned_chars", JSON.stringify(state.ownedChars));
      mutateCoins(-sp.price, `購買爆爆王角色：${sp.name}`);
      showToast(`已解鎖角色：${sp.name}！`);
    }
    state.selectedChar = charId;
    localStorage.setItem("bnb_char", charId);
    await client.updatePlayerChar(charId);
    renderLobby();
    closePicker("char");
  }

  async function selectMap(mapId) {
    if (!client.isHost) { showToast("只有房主可以更換地圖"); return; }
    await client.updateSettings({ mapId });
    renderLobby();
    closePicker("map");
  }

  async function selectMode(mode) {
    if (!client.isHost) { showToast("只有房主可以切換模式"); return; }
    await client.updateSettings({ mode });
    renderLobby();
    closePicker("mode");
  }

  async function selectBet(fee) {
    if (!client.isHost) { showToast("只有房主可以設定底注"); return; }
    await client.updateSettings({ entryFee: Number(fee || 0) });
    renderLobby();
    closePicker("bet");
  }

  function promptCustomBet() {
    const val = window.prompt("請輸入自訂底注金額（鬼島幣）", "200");
    if (val === null) return;
    const num = Math.max(0, Math.floor(Number(val)));
    if (!Number.isFinite(num)) { showToast("請輸入有效數字"); return; }
    selectBet(num);
  }

  async function fillAI() {
    if (!client.isHost || !client.roomData) return;
    const cur = Number(client.roomData.aiCount ?? 3);
    await client.updateSettings({ aiCount: cur > 0 ? 0 : 3 });
    renderLobby();
  }

  async function startRoomMatch() {
    const rd = client.roomData;
    if (!rd || !client.isHost) return;
    const fee = Number(rd.entryFee || 0);
    if (fee > 0 && state.coins < fee) {
      showToast(`鬼島幣不足 ${fee}，無法開局`);
      return;
    }
    const seed = Math.floor(Math.random() * 999999) + 1;
    const matchStartAtMs = client.getServerNowMs() + 2600;
    await client.updateSettings({ status: "playing", seed, matchStartAtMs });
    beginMatchFromRoom(client.roomData);
  }

  function beginMatchFromRoom(rd) {
    if (state.view === "game") return;
    const { slots, mode } = buildSlotList(rd);
    state.match = createBnbMatch({
      mapId: rd.mapId || "village",
      mode,
      seed: rd.seed || 1001,
      slots
    });
    state.payoutDone = false;
    const fee = Number(rd.entryFee || 0);
    if (fee > 0) mutateCoins(-fee, "鬼島爆爆王參賽底注");

    state.view = "game";
    $("lobbyView").classList.remove("active");
    $("gameView").classList.add("active");
    closePicker();
    updateGameHud();
    if (!state.rafId) {
      state.lastFrameMs = performance.now();
      state.rafId = requestAnimationFrame(gameLoop);
    }
  }

  function updateGameHud() {
    const m = state.match;
    if (!m) return;
    const mm = String(Math.floor(m.matchTime / 60)).padStart(2, "0");
    const ss = String(Math.floor(m.matchTime % 60)).padStart(2, "0");
    if ($("gameTimerPill")) $("gameTimerPill").textContent = `${mm}:${ss}`;

    if ($("gamePlayersStrip")) {
      $("gamePlayersStrip").innerHTML = m.players
        .map(
          (p) => `
        <div class="p-chip ${p.alive ? "" : "dead"}">
          <span class="p-dot" style="background:${p.color}"></span>
          <span>${p.name}${m.mode === "team" ? (p.team === "A" ? "(藍)" : "(紅)") : ""}${p.trappedTimer > 0 ? " 🫧" : ""}</span>
        </div>
      `
        )
        .join("");
    }
    const me = m.players.find((p) => p.id === state.playerId) || m.players[0];
    if (me && $("gameStatsPill")) {
      $("gameStatsPill").textContent = `💧${me.maxBombs} ⚡${me.power} 👟${Math.round((me.speed - 3.4) / 0.45)}${me.hasKick ? " 🥾" : ""}`;
    }
    if (me && $("bombAmmo")) {
      const used = m.bombs.filter((b) => b.ownerId === me.id).length;
      $("bombAmmo").textContent = `${Math.max(0, me.maxBombs - used)}/${me.maxBombs}`;
    }
    if (me && $("needleCount")) $("needleCount").textContent = `×${me.needles}`;
    if (me && $("btnNeedle")) $("btnNeedle").disabled = !(me.alive && me.trappedTimer > 0 && me.needles > 0);
  }

  function showFinishModal(m) {
    const me = m.players.find((p) => p.id === state.playerId) || m.players[0];
    const won = !m.isDraw && me && me.team === m.winnerTeam;
    const fee = Number((client.roomData && client.roomData.entryFee) || 0);
    if (!state.payoutDone && fee > 0) {
      state.payoutDone = true;
      if (m.isDraw) {
        mutateCoins(fee, "鬼島爆爆王平手退回底注");
      } else if (won) {
        const prize = m.mode === "team" ? fee * 2 : fee * Math.max(2, m.players.length);
        mutateCoins(prize, "鬼島爆爆王勝利獎金");
      }
    }
    if ($("finishTitle")) {
      $("finishTitle").textContent = m.isDraw ? "⏱️ 時間到！平手收場" : won ? "🏆 勝利！爆破大師！" : "💧 被水泡刺破淘汰！";
    }
    if ($("finishDesc")) {
      $("finishDesc").textContent = fee > 0 ? (won ? "已自動發放鬼島幣彩池獎金！" : m.isDraw ? "已退回參賽底注。" : "再接再厲，下一局贏回來！") : "練習局結束！";
    }
    if ($("btnRematch")) $("btnRematch").style.display = client.isHost ? "inline-flex" : "none";
    $("finishModal").classList.add("open");
  }

  function gameLoop(now) {
    state.rafId = requestAnimationFrame(gameLoop);
    const dt = Math.min(0.05, (now - state.lastFrameMs) / 1000);
    state.lastFrameMs = now;
    if (state.view !== "game" || !state.match) return;

    const rd = client.roomData;
    const srvNow = client.getServerNowMs();
    const waitMs = rd && rd.matchStartAtMs ? rd.matchStartAtMs - srvNow : 0;
    const cdEl = $("countdownOverlay");
    if (waitMs > 0) {
      if (cdEl) {
        cdEl.style.display = "flex";
        cdEl.textContent = String(Math.ceil(waitMs / 1000));
      }
      renderBnbScene($("bnbCanvas").getContext("2d"), $("bnbCanvas"), state.match, state.playerId, now / 1000);
      return;
    } else if (cdEl) {
      cdEl.style.display = "none";
    }

    const me = state.match.players.find((p) => p.id === state.playerId) || state.match.players[0];
    if (me) {
      let kx = state.keys.right - state.keys.left;
      let ky = state.keys.down - state.keys.up;
      if (kx !== 0 && ky !== 0) {
        if (state.lastKeyAxis === "y") kx = 0;
        else ky = 0;
      }
      me.vx = (kx !== 0 || ky !== 0) ? kx : state.joyVec.x;
      me.vy = (kx !== 0 || ky !== 0) ? ky : state.joyVec.y;
    }

    const prevTimeSec = Math.ceil(state.match.matchTime);
    stepBnbMatch(state.match, dt, (ev) => {
      if (["trap", "pop", "rescue", "pickup", "explode", "finish"].includes(ev)) updateGameHud();
      if (ev === "finish") showFinishModal(state.match);
    });
    if (Math.ceil(state.match.matchTime) !== prevTimeSec) updateGameHud();

    renderBnbScene($("bnbCanvas").getContext("2d"), $("bnbCanvas"), state.match, state.playerId, now / 1000);
  }

  async function returnToLobby() {
    closePicker("finish");
    const rd = client.roomData;
    if (rd) {
      state.dismissedMatchKey = `${rd.seed}_${rd.matchStartAtMs}`;
      rd.status = "waiting";
      rd.matchStartAtMs = 0;
    }
    state.view = "lobby";
    state.match = null;
    $("gameView").classList.remove("active");
    $("lobbyView").classList.add("active");
    renderLobby();
    if (client.isHost) {
      client._pollPaused = true;
      try {
        await client.updateSettings({ status: "waiting", matchStartAtMs: 0 });
      } finally {
        client._pollPaused = false;
      }
    }
  }

  async function rematch() {
    await returnToLobby();
    if (client.isHost) await startRoomMatch();
  }

  function setKey(k, v) {
    state.keys[k] = v;
  }

  function placeBomb() {
    if (state.view !== "game" || !state.match) return;
    const me = state.match.players.find((p) => p.id === state.playerId) || state.match.players[0];
    if (placeBombForPlayer(state.match, me)) {
      updateGameHud();
    }
  }

  function useNeedle() {
    if (state.view !== "game" || !state.match) return;
    const me = state.match.players.find((p) => p.id === state.playerId) || state.match.players[0];
    if (useNeedleForPlayer(state.match, me)) updateGameHud();
  }

  function copyRoomCode() {
    const code = client.roomData && client.roomData.code;
    if (!code) return;
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`已複製房號：${code}`);
  }

  async function joinRoomByInput() {
    const code = ($("joinRoomInput") && $("joinRoomInput").value) || "";
    try {
      await client.joinRoom(code, { id: state.playerId, name: state.nickname, charId: state.selectedChar });
      closePicker("join");
      renderLobby();
      showToast(`已加入房間 ${code}`);
    } catch (e) {
      showToast(e.message || "加入房間失敗");
    }
  }

  async function createNewRoom() {
    await client.createRoom({ id: state.playerId, name: state.nickname, charId: state.selectedChar });
    closePicker("join");
    renderLobby();
    showToast("已建立新房間");
  }

  function openInviteModal() {
    if (window.TowerInviteDm) {
      window.TowerInviteDm.open({
        floor: "6F",
        gameName: "鬼島爆爆王",
        shortName: "爆爆王",
        roomCode: (client.roomData && client.roomData.code) || "",
        entryFee: Number((client.roomData && client.roomData.entryFee) || 0),
        isAuthenticated: Boolean(state.isAuthenticated),
        playerId: state.playerId || "",
        friends: state.friends || [],
        onToast: (msg) => showToast(msg),
        onOpenAuth: () => postParent({ type: "TOWER_OPEN_AUTH" }),
        onJoinRoom: async (code) => {
          try {
            await client.joinRoom(code, { id: state.playerId, name: state.nickname, charId: state.selectedChar });
            showView("waiting");
            renderWaitingRoom();
          } catch (e) {}
        }
      });
      return;
    }
    postParent({ type: "TOWER_REQUEST_FRIENDS_STATUS" });
    const box = $("bnbInviteFriendsContainer");
    if (box) {
      if (!state.friends || state.friends.length === 0) {
        box.innerHTML = `<div style="color:#94a3b8;font-size:12px;text-align:center;padding:12px;">目前沒有島友資料，可複製房號分享給朋友！</div>`;
      } else {
        const now = Date.now();
        box.innerHTML = state.friends
          .map((raw) => {
            const fid = typeof raw === "string" ? raw : (raw.accountId || raw.id || "");
            if (!fid) return "";
            const nick = (typeof raw === "object" && (raw.nickname || raw.name)) || fid;
            const pr = typeof raw === "object" ? raw.presence : null;
            const online = pr && pr.updatedAt && (now - Number(pr.updatedAt)) < 90000;
            const loc = online ? `🟢 在線${pr.gameName ? ` · ${pr.gameName}` : ""}` : "⚪ 離線";
            return `
              <div class="friend-row">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:800;">👤 ${nick}</div>
                  <div style="font-size:10px;color:${online ? "#4ade80" : "#94a3b8"};">${loc}</div>
                </div>
                <button type="button" class="btn-secondary btn-xs" onclick="BnbApp.inviteFriend('${fid}')">🎈 邀請</button>
              </div>
            `;
          })
          .join("");
      }
    }
    $("inviteModal").classList.add("open");
  }

  function inviteFriend(friendId) {
    const code = client.roomData && client.roomData.code;
    if (!code || !friendId) return;
    const entryFee = Number((client.roomData && client.roomData.entryFee) || 0);
    postParent({ type: "TOWER_SEND_ROOM_INVITE", targetId: friendId, floor: "6F", gameName: "鬼島爆爆王", roomCode: code, entryFee });
    showToast("🎈 已送出房間邀請！");
  }

  function exitToTower() {
    if (window.parent && window.parent !== window) {
      postParent({ type: "TOWER_EXIT_GAME", targetFloor: "6F" });
    } else {
      $("travelModal").classList.add("open");
    }
  }

  function flyToFloor(floorId) {
    closePicker("travel");
    const map = { "1F": "../survival-camp/", "2F": "https://andy2898738.github.io/Rummikub/", "3F": "../dragon-gate/", "4F": "../sudoku/", "5F": "../kart-island/", "7F": "../blackjack-island/" };
    if (window.parent && window.parent !== window) {
      postParent({ type: "TOWER_SWITCH_FLOOR", targetFloor: floorId });
    } else if (map[floorId]) {
      window.location.href = map[floorId];
    }
  }

  // Keyboard bindings
  window.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") { state.keys.up = 1; state.lastKeyAxis = "y"; }
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { state.keys.down = 1; state.lastKeyAxis = "y"; }
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { state.keys.left = 1; state.lastKeyAxis = "x"; }
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { state.keys.right = 1; state.lastKeyAxis = "x"; }
    if (e.key === " " && state.view === "game") { e.preventDefault(); placeBomb(); }
    if ((e.key === "e" || e.key === "E") && state.view === "game") useNeedle();
  });
  window.addEventListener("keyup", (e) => {
    if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") state.keys.up = 0;
    if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") state.keys.down = 0;
    if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") state.keys.left = 0;
    if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") state.keys.right = 0;
  });

  // Parent session & invite sync
  window.addEventListener("message", async (ev) => {
    const d = ev && ev.data;
    if (!d) return;
    if (d.type === "TOWER_SESSION_SNAPSHOT" || d.type === "TOWER_SESSION_SYNC") {
      state.isAuthenticated = Boolean(d.isAuthenticated);
      if (d.playerId) state.playerId = d.playerId;
      else if (d.guestId && !state.playerId) state.playerId = d.guestId;
      const pd = d.playerData || d;
      if (pd.nickname) state.nickname = pd.nickname;
      if (Number.isFinite(Number(pd.coins))) {
        state.coins = Math.max(0, Math.round(Number(pd.coins)));
        localStorage.setItem("bnb_coins", String(state.coins));
      }
      if (Array.isArray(pd.friends)) state.friends = pd.friends;
      if (client.roomData && client.roomData.players) {
        const myEntry = Object.values(client.roomData.players).find((p) => p.slotIdx === 0) || client.roomData.players[state.playerId];
        if (myEntry) {
          myEntry.name = state.nickname;
        }
      }
      renderLobby();
    } else if (d.type === "TOWER_FRIENDS_STATUS" && Array.isArray(d.friends)) {
      state.friends = d.friends;
      if ($("inviteModal")?.classList.contains("open")) openInviteModal();
    } else if (d.type === "TOWER_JOIN_ROOM" && /^\d{6}$/.test(String(d.roomCode || ""))) {
      try {
        await client.joinRoom(d.roomCode, { id: state.playerId, name: state.nickname, charId: state.selectedChar });
        renderLobby();
        showToast(`已加入房間 ${d.roomCode}`);
      } catch (e) {}
    }
  });

  client.onRoomUpdate = (rd) => {
    renderLobby();
    const matchKey = `${rd.seed}_${rd.matchStartAtMs}`;
    if (rd.status === "playing" && state.view === "lobby" && matchKey !== state.dismissedMatchKey) {
      beginMatchFromRoom(rd);
    } else if (rd.status === "waiting" && state.view === "game" && !client.isHost) {
      returnToLobby();
    }
  };

  function initJoystick() {
    const zone = $("joystickZone");
    const knob = $("joystickKnob");
    if (!zone || !knob) return;
    let activeId = null;
    let cachedRect = null;
    const maxR = 38;

    const updateStick = (clientX, clientY) => {
      const rect = cachedRect || zone.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      let dx = clientX - cx;
      let dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      if (dist > maxR) {
        dx = (dx / dist) * maxR;
        dy = (dy / dist) * maxR;
      }
      knob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      if (dist < 5) {
        state.joyVec.x = 0;
        state.joyVec.y = 0;
      } else if (Math.abs(dx) >= Math.abs(dy)) {
        state.joyVec.x = dx >= 0 ? 1 : -1;
        state.joyVec.y = 0;
      } else {
        state.joyVec.x = 0;
        state.joyVec.y = dy >= 0 ? 1 : -1;
      }
    };

    const resetStick = () => {
      activeId = null;
      cachedRect = null;
      state.joyVec.x = 0;
      state.joyVec.y = 0;
      knob.style.transform = "translate3d(0px, 0px, 0)";
    };

    zone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (activeId !== null) return;
      activeId = e.pointerId;
      cachedRect = zone.getBoundingClientRect();
      try { zone.setPointerCapture(e.pointerId); } catch (err) {}
      updateStick(e.clientX, e.clientY);
    }, { passive: false });
    zone.addEventListener("pointermove", (e) => {
      if (e.pointerId !== activeId) return;
      e.preventDefault();
      updateStick(e.clientX, e.clientY);
    }, { passive: false });
    zone.addEventListener("pointerup", (e) => {
      if (e.pointerId === activeId) resetStick();
    });
    zone.addEventListener("pointercancel", (e) => {
      if (e.pointerId === activeId) resetStick();
    });
    window.addEventListener("blur", resetStick);

    const btnBomb = $("btnBomb");
    if (btnBomb) {
      btnBomb.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        btnBomb.classList.add("pressed");
        placeBomb();
      }, { passive: false });
      const releaseBomb = () => btnBomb.classList.remove("pressed");
      btnBomb.addEventListener("pointerup", releaseBomb);
      btnBomb.addEventListener("pointercancel", releaseBomb);
    }
    const btnNeedle = $("btnNeedle");
    if (btnNeedle) {
      btnNeedle.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        e.stopPropagation();
        useNeedle();
      }, { passive: false });
    }
  }

  // Boot
  (async () => {
    initJoystick();
    const params = new URLSearchParams(window.location.search);
    const roomParam = params.get("room");
    if (roomParam && /^\d{6}$/.test(roomParam)) {
      try {
        await client.joinRoom(roomParam, { id: state.playerId, name: state.nickname, charId: state.selectedChar });
      } catch (e) {
        await client.createRoom({ id: state.playerId, name: state.nickname, charId: state.selectedChar });
      }
    } else {
      await client.createRoom({ id: state.playerId, name: state.nickname, charId: state.selectedChar });
    }
    renderLobby();
    postParent({ type: "TOWER_REQUEST_SESSION" });
  })();

  window.BnbApp = {
    openPicker,
    closePicker,
    selectChar,
    selectMap,
    selectMode,
    selectBet,
    promptCustomBet,
    fillAI,
    startRoomMatch,
    returnToLobby,
    rematch,
    setKey,
    placeBomb,
    useNeedle,
    copyRoomCode,
    joinRoomByInput,
    createNewRoom,
    openInviteModal,
    inviteFriend,
    exitToTower,
    flyToFloor
  };
})();
