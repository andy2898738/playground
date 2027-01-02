import {
  canDoubleHand,
  canSplitHand,
  chooseAiAction,
  createRoundState,
  createShoe,
  evaluateHand,
  playerAction
} from "./engine.js";
import { BlackjackRoomClient } from "./rtdb.js";

(() => {
  const client = new BlackjackRoomClient();
  const hubAuthId = (() => { try { return (localStorage.getItem("tower_active_auth_id") || "").trim(); } catch { return ""; } })();
  const hubCached = (() => {
    try {
      const raw = hubAuthId ? localStorage.getItem(`tower_player_${hubAuthId}`) : null;
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  })();
  const state = {
    isAuthenticated: Boolean(hubAuthId),
    playerId: hubAuthId || localStorage.getItem("bj_pid") || `bj_${Math.random().toString(36).slice(2, 8)}`,
    nickname: (hubCached && hubCached.nickname) || localStorage.getItem("bj_nick") || (hubAuthId || "鬼島牌手"),
    coins: Math.max(0, Math.round(Number((hubCached && Number.isFinite(Number(hubCached.coins)) ? hubCached.coins : localStorage.getItem("bj_coins")) || 500))),
    friends: [],
    selectedAnte: 10,
    shoe: createShoe(6),
    roundSeq: 0,
    settledRoundId: 0,
    chargedRoundId: 0,
    chargedRoundBet: 0,
    round: null,
    actionBusy: false,
    aiTimer: null,
    turnDeadline: 0,
    turnTick: null,
    lastPendingAt: 0,
    sessionStartCoins: null
  };
  if (!hubAuthId) localStorage.setItem("bj_pid", state.playerId);

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $("bjToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function postParent(payload) {
    try {
      if (window.parent && window.parent !== window) window.parent.postMessage(payload, "*");
    } catch (e) {}
  }

  function notifyHubPresence(status = "lobby") {
    postParent({
      type: "TOWER_CHILD_PRESENCE_UPDATE",
      floor: "7F",
      gameName: "鬼島21點",
      status,
      roomCode: (client.roomData && client.roomData.code) || client.roomCode || "",
      entryFee: Number((client.roomData && client.roomData.ante) || state.selectedAnte || 0)
    });
  }

  function mutateCoins(delta, reason) {
    const prev = Math.max(0, Math.round(Number(state.coins) || 0));
    const next = Math.max(0, Math.round(prev + (Number(delta) || 0)));
    const appliedDelta = next - prev;
    if (!appliedDelta) return;
    state.coins = next;
    try {
      localStorage.setItem(`bj_coins_${state.playerId}`, String(state.coins));
      localStorage.setItem("bj_coins", String(state.coins));
    } catch (e) {}
    updateCoinsUI();
    if (client.roomCode) client.patchPlayer({ coins: state.coins }).catch(() => {});
    postParent({
      type: "TOWER_SYNC_COINS",
      delta: appliedDelta,
      coins: state.coins,
      floor: "7F",
      expectedPlayerId: state.isAuthenticated ? state.playerId : "",
      fromAuth: Boolean(state.isAuthenticated),
      reason: reason || "鬼島21點結算"
    });
  }

  function syncRoundBetCharges(round) {
    if (!round || !round.roundId || !Array.isArray(round.players)) return;
    const me = round.players.find((p) => p.id === state.playerId);
    if (!me || !Array.isArray(me.hands)) return;
    const totalBet = me.hands.reduce((sum, h) => sum + Math.max(0, Math.round(Number(h.bet) || 0)), 0);
    if (state.chargedRoundId !== round.roundId) {
      state.chargedRoundId = round.roundId;
      state.chargedRoundBet = 0;
    }
    const diff = totalBet - state.chargedRoundBet;
    if (diff > 0) {
      const isInitialAnte = state.chargedRoundBet === 0;
      state.chargedRoundBet = totalBet;
      mutateCoins(-diff, isInitialAnte ? "鬼島21點下注" : "鬼島21點加倍／分牌");
    }
  }

  function updateCoinsUI() {
    if ($("topCoinValue")) $("topCoinValue").textContent = String(state.coins);
    if ($("modalCoinBalance")) $("modalCoinBalance").textContent = String(state.coins);
  }

  function switchView(viewId) {
    ["view-lobby", "view-waiting", "view-table"].forEach((id) => {
      const el = $(id);
      if (el) el.classList.toggle("active", id === viewId);
    });
    if (viewId === "view-lobby") notifyHubPresence("lobby");
    else if (viewId === "view-waiting") notifyHubPresence("waiting");
    else if (viewId === "view-table") notifyHubPresence("playing");
  }

  function setSelectedAnte(amt) {
    state.selectedAnte = Math.max(1, Math.min(5000, Math.floor(Number(amt) || 10)));
    document.querySelectorAll("#roomAnteGroup .ante-opt").forEach((b) => b.classList.remove("active"));
    const map = { 10: "btnRoomAnte10", 20: "btnRoomAnte20", 50: "btnRoomAnte50" };
    const btn = $(map[state.selectedAnte] || "btnRoomAnteCustom");
    if (btn) btn.classList.add("active");
    if (!map[state.selectedAnte] && $("bjCustomAnteTitle")) {
      $("bjCustomAnteTitle").textContent = `🪙 ${state.selectedAnte}`;
      $("bjCustomAnteDesc").textContent = "自訂底注金額";
    }
  }

  function openCustomAnteModal() {
    $("bjCustomAnteModal").classList.remove("hidden");
    setTimeout(() => $("bjCustomAnteInput")?.focus(), 60);
  }

  function confirmCustomAnte() {
    const val = Math.floor(Number($("bjCustomAnteInput")?.value || 0));
    if (!Number.isFinite(val) || val < 1 || val > 5000) {
      showToast("請輸入 1 ～ 5,000 🪙 的底注");
      return;
    }
    setSelectedAnte(val);
    $("bjCustomAnteModal").classList.add("hidden");
  }

  function buildSeatsFromRoom(rd) {
    const humans = rd && rd.players ? Object.values(rd.players).sort((a, b) => (a.slotIdx || 0) - (b.slotIdx || 0)) : [];
    const seats = [];
    for (const h of humans) {
      seats.push({ id: h.id, name: h.name, coins: h.id === state.playerId ? state.coins : Number(h.coins ?? 500), isAI: false });
    }
    const aiNames = ["AI 荷官學徒", "AI 算牌手", "AI 幸運星", "AI 賭神貓", "AI 夜鷹"];
    const aiCount = Math.min(6 - seats.length, Number((rd && rd.aiCount) || 0));
    for (let i = 0; i < aiCount; i++) {
      seats.push({ id: `ai_${i + 1}`, name: aiNames[i % aiNames.length], coins: 500, isAI: true });
    }
    return seats;
  }

  function renderWaitingRoom() {
    const rd = client.roomData;
    if (!rd) return;
    if ($("waitingRoomCode")) $("waitingRoomCode").textContent = rd.code || "------";
    if ($("waitingAnteBadge")) $("waitingAnteBadge").textContent = `底注 ${rd.ante} 幣`;
    const seats = buildSeatsFromRoom(rd);
    if ($("waitingCountBadge")) $("waitingCountBadge").textContent = `${seats.length} / 6 席`;
    if ($("waitingSeatsGrid")) {
      const cells = [];
      for (let i = 0; i < 6; i++) {
        const s = seats[i];
        if (!s) {
          cells.push(`<div class="wait-seat empty"><div>#${i + 1} 空位</div><small>等待玩家或補 AI</small></div>`);
        } else {
          const isHost = rd.hostId === s.id;
          const initial = (s.name || "P").slice(0, 1).toUpperCase();
          cells.push(`
            <div class="wait-seat" style="${s.id === state.playerId ? "border-color:#fbbf24;" : ""}">
              <div class="wait-seat-top">
                <span class="seat-avatar ${isHost ? "frame-gold" : ""}">${s.isAI ? "🤖" : initial}</span>
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:900;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${s.name}</div>
                  <div style="font-size:0.7rem;color:#94a3b8;">#${i + 1} · ${s.isAI ? "AI 牌友" : (isHost ? "👑 房主" : "👤 玩家")}</div>
                </div>
              </div>
            </div>
          `);
        }
      }
      $("waitingSeatsGrid").innerHTML = cells.join("");
    }
    if ($("hostAiControlGroup")) $("hostAiControlGroup").style.display = client.isHost ? "flex" : "none";
    if ($("btnHostStartGame")) $("btnHostStartGame").style.display = client.isHost ? "inline-flex" : "none";
    if ($("btnEditWaitingAnte")) $("btnEditWaitingAnte").style.display = client.isHost ? "inline-flex" : "none";
  }

  function openAnteEditor() {
    if (!client.isHost) {
      showToast("只有房主可以更改底注");
      return;
    }
    if (client.roomData && client.roomData.ante) setSelectedAnte(client.roomData.ante);
    $("bjAnteModal")?.classList.remove("hidden");
  }

  async function confirmAnteModal() {
    if ($("view-waiting")?.classList.contains("active") && client.roomData) {
      if (!client.isHost) return;
      if (state.coins < state.selectedAnte) {
        showToast(`鬼島幣不足 ${state.selectedAnte}`);
        return;
      }
      await client.patchRoom({ ante: state.selectedAnte });
      renderWaitingRoom();
      showToast(`已將底注更改為 🪙 ${state.selectedAnte} 幣`);
      return;
    }
    await createOnlineRoom();
  }

  async function createOnlineRoom() {
    if (state.coins < state.selectedAnte) {
      showToast(`鬼島幣不足 ${state.selectedAnte}，請先調整底注或領取救濟金`);
      return;
    }
    await client.createRoom({ id: state.playerId, name: state.nickname, coins: state.coins }, state.selectedAnte);
    switchView("view-waiting");
    renderWaitingRoom();
  }

  async function joinOnlineRoomFromInput() {
    const code = ($("joinRoomCodeInput")?.value || "").trim();
    try {
      await client.joinRoom(code, { id: state.playerId, name: state.nickname, coins: state.coins });
      switchView("view-waiting");
      renderWaitingRoom();
      showToast(`已進入牌桌 ${code}`);
    } catch (e) {
      showToast(e.message || "加入房間失敗");
    }
  }

  async function addAiBot() {
    if (!client.isHost || !client.roomData) return;
    const humans = Object.keys(client.roomData.players || {}).length;
    const curAi = Number(client.roomData.aiCount || 0);
    if (humans + curAi >= 6) return;
    await client.patchRoom({ aiCount: curAi + 1 });
    renderWaitingRoom();
  }

  async function fillAiToCount(target = 6) {
    if (!client.isHost || !client.roomData) return;
    const humans = Object.keys(client.roomData.players || {}).length;
    await client.patchRoom({ aiCount: Math.max(0, Math.min(6, target) - humans) });
    renderWaitingRoom();
  }

  async function hostStartGame() {
    const rd = client.roomData;
    if (!rd || !client.isHost) return;
    const ante = Math.max(1, Math.min(5000, Number(rd.ante || 10)));
    if (state.coins < ante) {
      showToast(`鬼島幣不足 ${ante}，無法開局`);
      return;
    }
    const seats = buildSeatsFromRoom(rd);
    const brokeHuman = seats.find((s) => !s.isAI && s.id !== state.playerId && Number(s.coins ?? 0) < ante);
    if (brokeHuman) {
      showToast(`⚠️ 「${brokeHuman.name}」鬼島幣不足 ${ante}，請調整底注`);
      return;
    }
    state.roundSeq += 1;
    const roundState = createRoundState({
      shoe: state.shoe,
      seats,
      ante,
      roundId: state.roundSeq
    });
    if (state.sessionStartCoins === null) state.sessionStartCoins = state.coins;
    state.shoe = roundState.shoe;
    state.round = roundState;
    syncRoundBetCharges(roundState);
    const humans = rd.players ? Object.keys(rd.players).length : 1;
    if (humans > 1) {
      await client.patchRoom({ status: "playing", roundState });
    } else {
      client.patchRoom({ status: "playing", roundState }).catch(() => {});
    }
    switchView("view-table");
    renderTable();
    scheduleTurnAndAi();
  }

  function renderCardHtml(card, hidden = false) {
    if (hidden) {
      return `<div class="bj-card back">🂠</div>`;
    }
    const isRed = card.suit === "♥" || card.suit === "♦";
    return `<div class="bj-card ${isRed ? "red" : ""}"><span>${card.rank}</span><span>${card.suit}</span></div>`;
  }

  function resultLabel(res) {
    if (res === "blackjack") return "✨ BlackJack (1.5x)";
    if (res === "charlie") return "🌟 過五關勝！";
    if (res === "win") return "🏆 獲勝";
    if (res === "push") return "🤝 平手";
    if (res === "bust") return "💥 爆牌";
    if (res === "lose") return "💧 莊家勝";
    return "";
  }

  function renderTable() {
    const r = state.round;
    if (!r) return;
    // Charge ante / double / split idempotently for both host and guest BEFORE payout settlement
    syncRoundBetCharges(r);
    // Settle local player payout once per roundId BEFORE rendering seats so seat coins stay in sync with header
    if (r.phase === "settled" && state.settledRoundId !== r.roundId) {
      state.settledRoundId = r.roundId;
      const me = r.players.find((p) => p.id === state.playerId);
      if (me) {
        const totalPayout = me.hands.reduce((sum, h) => sum + (h.payout || 0), 0);
        if (totalPayout > 0) mutateCoins(totalPayout, "鬼島21點結算派彩");
      }
    }
    if ($("tableShoeCount")) $("tableShoeCount").textContent = `餘 ${r.shoe.length}張`;
    if ($("tableAntePill")) $("tableAntePill").textContent = `注 ${r.ante}`;

    // Dealer area
    const dCards = r.dealer.cards;
    const dEv = r.dealer.revealed
      ? evaluateHand(dCards)
      : evaluateHand([dCards[0]]);
    if ($("dealerCardsWrap")) {
      $("dealerCardsWrap").innerHTML = dCards.map((c, idx) => renderCardHtml(c, !r.dealer.revealed && idx === 1)).join("");
    }
    if ($("dealerScorePill")) {
      $("dealerScorePill").textContent = r.dealer.revealed
        ? (dEv.isBlackjack ? "BlackJack 21!" : dEv.isBust ? `爆牌 (${dEv.total})` : `${dEv.total} 點`)
        : `明牌 ${dEv.total} 點`;
    }

    // Players grid
    const curTurnP = r.phase === "playing" ? r.players[r.turnPlayerIdx] : null;
    if ($("tablePlayersGrid")) {
      $("tablePlayersGrid").innerHTML = r.players
        .map((p) => {
          const isTurn = curTurnP && curTurnP.id === p.id;
          return `
            <div class="bj-seat-box ${isTurn ? "active-turn" : ""} ${p.id === state.playerId ? "is-me" : ""}">
              <div class="bj-seat-head">
                <span>${p.isAI ? "🤖" : "👤"} ${p.name}${isTurn ? ' <span class="bj-turn-tag">行動中</span>' : ""}</span>
                <span>🪙 ${p.id === state.playerId ? state.coins : p.coins}</span>
              </div>
              <div class="bj-hands-wrap">
                ${p.hands
                  .map((h, hIdx) => {
                    const ev = evaluateHand(h.cards, { isSplitHand: h.isSplitHand });
                    const activeHand = isTurn && p.activeHandIdx === hIdx && p.hands.length > 1;
                    return `
                      <div class="bj-hand ${activeHand ? "active-hand" : ""}">
                        <div class="bj-cards-row">${h.cards.map((c) => renderCardHtml(c, false)).join("")}</div>
                        <div class="bj-hand-meta">
                          <span class="ante-pill">${ev.isBlackjack ? "BJ 21" : ev.isBust ? `爆 (${ev.total})` : `${ev.isSoft ? "軟 " : ""}${ev.total} 點`}</span>
                          <span class="shoe-pill">注 ${h.bet}</span>
                          ${h.result ? `<strong class="res-${h.result}">${resultLabel(h.result)}</strong>` : ""}
                        </div>
                      </div>
                    `;
                  })
                  .join("")}
              </div>
            </div>
          `;
        })
        .join("");
    }

    // Action buttons for local human
    const myTurn = curTurnP && curTurnP.id === state.playerId && r.phase === "playing";
    const myHand = myTurn ? curTurnP.hands[curTurnP.activeHandIdx] : null;
    if ($("bjActionBar")) $("bjActionBar").style.display = r.phase === "settled" ? "none" : "flex";
    if ($("bjSettledBar")) $("bjSettledBar").style.display = r.phase === "settled" ? "flex" : "none";
    if ($("btnHit")) $("btnHit").disabled = !myTurn || state.actionBusy;
    if ($("btnStand")) $("btnStand").disabled = !myTurn || state.actionBusy;
    if ($("btnDouble")) $("btnDouble").disabled = !myTurn || state.actionBusy || !canDoubleHand(myHand, state.coins);
    if ($("btnSplit")) $("btnSplit").disabled = !myTurn || state.actionBusy || !canSplitHand(myHand, curTurnP.hands.length, state.coins);
    if ($("btnNextRound")) $("btnNextRound").style.display = client.isHost ? "inline-flex" : "none";
    if ($("bjQuickAnteRow")) {
      $("bjQuickAnteRow").style.display = client.isHost ? "flex" : "none";
      const curAnte = Number((client.roomData && client.roomData.ante) || r.ante || 10);
      $("bjQuickAnteRow").querySelectorAll("button[data-ante]").forEach((b) => {
        b.classList.toggle("active", Number(b.dataset.ante) === curAnte);
      });
    }
  }

  async function doAction(act) {
    if (!state.round || state.round.phase !== "playing" || state.actionBusy) return;
    const curP = state.round.players[state.round.turnPlayerIdx];
    if (!curP || curP.id !== state.playerId) return;
    state.actionBusy = true;
    try {
      if (client.isHost) {
        const res = playerAction(state.round, state.playerId, act);
        if (!res.ok) {
          state.actionBusy = false;
          showToast(res.reason);
          return;
        }
        state.actionBusy = false;
        renderTable();
        scheduleTurnAndAi();
        const humans = client.roomData && client.roomData.players ? Object.keys(client.roomData.players).length : 1;
        if (humans > 1) client.patchRoom({ roundState: state.round }).catch(() => {});
      } else {
        if ($("turnTimerPill")) $("turnTimerPill").textContent = "⚡ 傳送";
        await client.sendAction(act);
      }
    } finally {
      state.actionBusy = false;
    }
  }

  function scheduleTurnAndAi() {
    clearTimeout(state.aiTimer);
    clearInterval(state.turnTick);
    const r = state.round;
    if (!r || r.phase !== "playing") {
      if ($("turnTimerPill")) $("turnTimerPill").textContent = r && r.phase === "settled" ? "✅ 結算" : "⏳ 準備";
      return;
    }

    const curP = r.players[r.turnPlayerIdx];
    if (!curP) return;
    if (curP.isAI && client.isHost) {
      if ($("turnTimerPill")) $("turnTimerPill").textContent = "🤖 AI";
      state.aiTimer = setTimeout(() => {
        if (!state.round || state.round.phase !== "playing") return;
        const act = chooseAiAction(state.round, curP);
        playerAction(state.round, curP.id, act);
        renderTable();
        scheduleTurnAndAi();
        const humans = client.roomData && client.roomData.players ? Object.keys(client.roomData.players).length : 1;
        if (humans > 1) client.patchRoom({ roundState: state.round }).catch(() => {});
      }, 50);
    } else if (client.isHost) {
      state.turnDeadline = Date.now() + 20000;
      if ($("turnTimerPill")) $("turnTimerPill").textContent = "⏳ 20s";
      state.turnTick = setInterval(async () => {
        const rem = Math.max(0, Math.ceil((state.turnDeadline - Date.now()) / 1000));
        if ($("turnTimerPill")) $("turnTimerPill").textContent = `⏳ ${rem}s`;
        if (rem <= 0) {
          clearInterval(state.turnTick);
          playerAction(state.round, curP.id, "stand");
          await client.patchRoom({ roundState: state.round });
          renderTable();
          scheduleTurnAndAi();
        }
      }, 400);
    } else {
      if ($("turnTimerPill")) $("turnTimerPill").textContent = curP.id === state.playerId ? "👉 輪到你" : `⏳ ${curP.name}`;
    }
  }

  async function nextRound() {
    if (!client.isHost) return;
    await hostStartGame();
  }

  function showLeaveSettleModal() {
    if (state.sessionStartCoins === null) return;
    const startCoins = Math.round(Number(state.sessionStartCoins));
    const endCoins = Math.round(Number(state.coins || 0));
    const net = endCoins - startCoins;
    state.sessionStartCoins = null;
    const netEl = $("bjLeaveSettleNet");
    const msgEl = $("bjLeaveSettleMsg");
    const startEl = $("bjLeaveSettleStart");
    const endEl = $("bjLeaveSettleEnd");
    if (netEl) {
      netEl.textContent = `${net > 0 ? "+" : ""}${net.toLocaleString()} 🪙`;
      netEl.style.color = net > 0 ? "#4ade80" : net < 0 ? "#f87171" : "#fbbf24";
    }
    if (msgEl) {
      msgEl.textContent = net > 0
        ? `🎉 本桌淨賺 ${net.toLocaleString()} 幣！`
        : net < 0
          ? `💸 本桌淨賠 ${Math.abs(net).toLocaleString()} 幣`
          : "🤝 本桌不賺不賠";
    }
    if (startEl) startEl.textContent = `${startCoins.toLocaleString()} 🪙`;
    if (endEl) endEl.textContent = `${endCoins.toLocaleString()} 🪙`;
    openModal("bjLeaveSettleModal");
  }

  async function backToWaiting() {
    clearTimeout(state.aiTimer);
    clearInterval(state.turnTick);
    state.round = null;
    if (client.isHost) await client.patchRoom({ status: "waiting", roundState: null });
    switchView("view-waiting");
    renderWaitingRoom();
    showLeaveSettleModal();
  }

  function openModal(id) { $(id)?.classList.add("open"); }
  function closeModal(id) { $(id)?.classList.remove("open"); }

  function copyRoomCode() {
    const c = client.roomData && client.roomData.code;
    if (!c) return;
    navigator.clipboard?.writeText(c).catch(() => {});
    showToast(`已複製房號：${c}`);
  }

  function openInviteModal() {
    if (window.TowerInviteDm) {
      window.TowerInviteDm.open({
        floor: "7F",
        gameName: "鬼島21點",
        shortName: "21點",
        roomCode: (client.roomData && client.roomData.code) || "",
        entryFee: Number((client.roomData && client.roomData.ante) || 0),
        isAuthenticated: Boolean(state.isAuthenticated),
        playerId: state.playerId || "",
        friends: state.friends || [],
        onToast: (msg) => showToast(msg),
        onCopyCode: () => copyRoomCode(),
        onOpenAuth: () => postParent({ type: "TOWER_OPEN_AUTH" }),
        onJoinRoom: async (code) => {
          try {
            await client.joinRoom(code, { id: state.playerId, name: state.nickname, coins: state.coins });
            switchView("view-waiting");
            renderWaitingRoom();
          } catch (e) {}
        }
      });
      return;
    }
    postParent({ type: "TOWER_REQUEST_FRIENDS_STATUS" });
    const box = $("inviteFriendsContainer");
    const code = (client.roomData && client.roomData.code) || "------";
    if (box) {
      const head = `<div style="display:flex;justify-content:space-between;align-items:center;background:#1e293b;padding:8px 12px;border-radius:10px;margin-bottom:8px;"><span>房號：<strong style="color:#fbbf24;">${code}</strong></span><button type="button" class="btn-cta btn-ghost btn-sm" onclick="BJApp.copyRoomCode()">📋 複製</button></div>`;
      if (!state.friends || state.friends.length === 0) {
        box.innerHTML = head + `<div style="color:#94a3b8;font-size:12px;text-align:center;padding:12px;">目前沒有島友資料，可先複製房號邀請朋友！</div>`;
      } else {
        const now = Date.now();
        box.innerHTML = head + state.friends
          .map((raw) => {
            const fid = typeof raw === "string" ? raw : (raw.accountId || raw.id || "");
            if (!fid) return "";
            const nick = (typeof raw === "object" && (raw.nickname || raw.name)) || fid;
            const pr = typeof raw === "object" ? raw.presence : null;
            const online = pr && pr.updatedAt && (now - Number(pr.updatedAt)) < 90000;
            const loc = online ? `🟢 在線${pr.gameName ? ` · ${pr.gameName}` : ""}` : "⚪ 離線";
            return `
              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;background:#1e293b;border-radius:8px;margin-bottom:6px;gap:8px;">
                <div style="min-width:0;flex:1;">
                  <div style="font-weight:800;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">👤 ${nick}</div>
                  <div style="font-size:11px;color:${online ? "#4ade80" : "#94a3b8"};">${loc}</div>
                </div>
                <button type="button" class="btn-cta btn-ghost btn-sm" onclick="BJApp.inviteFriend('${fid}')">🎈 邀請</button>
              </div>
            `;
          })
          .join("");
      }
    }
    openModal("inviteModal");
  }

  function inviteFriend(targetId) {
    const code = client.roomData && client.roomData.code;
    if (!code || !targetId) return;
    const entryFee = Number((client.roomData && client.roomData.ante) || 0);
    postParent({ type: "TOWER_SEND_ROOM_INVITE", targetId, floor: "7F", gameName: "鬼島21點", roomCode: code, entryFee });
    showToast("🎈 已送出房間邀請！");
  }

  function handleBackAction() {
    client.leaveRoomBeacon();
    if (window.parent && window.parent !== window) postParent({ type: "TOWER_EXIT_GAME", targetFloor: "7F" });
    else window.location.href = "../survival-camp/";
  }

  function flyToFloor(floorId) {
    client.leaveRoomBeacon();
    closeModal("travelModal");
    const map = { "1F": "../survival-camp/", "2F": "https://andy2898738.github.io/Rummikub/", "3F": "../dragon-gate/", "4F": "../sudoku/", "5F": "../kart-island/", "6F": "../soccer-island/", "8F": "../shaft-island/" };
    if (window.parent && window.parent !== window) postParent({ type: "TOWER_SWITCH_FLOOR", targetFloor: floorId });
    else if (map[floorId]) window.location.href = map[floorId];
  }

  window.addEventListener("pagehide", () => client.leaveRoomBeacon());

  client.onRoomUpdate = async (rd) => {
    if (rd.status === "waiting") {
      // Ignore stale RTDB "waiting" snapshots while host is actively running a table round
      if (client.isHost && state.round) return;
      const wasOnTable = $("view-table")?.classList.contains("active");
      if (wasOnTable) switchView("view-waiting");
      renderWaitingRoom();
      if (wasOnTable) showLeaveSettleModal();
    } else if (rd.status === "playing" && rd.roundState) {
      if (client.isHost && rd.pendingAction && rd.pendingAction.at > state.lastPendingAt) {
        state.lastPendingAt = rd.pendingAction.at;
        const res = playerAction(state.round, rd.pendingAction.playerId, rd.pendingAction.action);
        if (res.ok) {
          renderTable();
          scheduleTurnAndAi();
          client.patchRoom({ roundState: state.round }).catch(() => {});
        }
      } else if (!client.isHost) {
        if (state.sessionStartCoins === null) state.sessionStartCoins = state.coins;
        state.round = rd.roundState;
        scheduleTurnAndAi();
      }
      switchView("view-table");
      renderTable();
    }
  };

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
        localStorage.setItem("bj_coins", String(state.coins));
        if (client.roomCode) client.patchPlayer({ coins: state.coins }).catch(() => {});
      }
      if (Array.isArray(pd.friends)) state.friends = pd.friends;
      updateCoinsUI();
      if ($("view-waiting")?.classList.contains("active")) {
        renderWaitingRoom();
        notifyHubPresence("waiting");
      } else if ($("view-table")?.classList.contains("active")) {
        notifyHubPresence("playing");
      } else {
        notifyHubPresence("lobby");
      }
    } else if (d.type === "TOWER_FRIENDS_STATUS" && Array.isArray(d.friends)) {
      state.friends = d.friends;
      if ($("inviteModal")?.classList.contains("open")) openInviteModal();
    } else if (d.type === "TOWER_JOIN_ROOM" && /^\d{6}$/.test(String(d.roomCode || ""))) {
      try {
        await client.joinRoom(d.roomCode, { id: state.playerId, name: state.nickname, coins: state.coins });
        switchView("view-waiting");
        renderWaitingRoom();
      } catch (e) {}
    }
  });

  let bjMuted = localStorage.getItem("bj_muted") === "1";
  let bjAudioCtx = null;

  function playBjTone(freq = 520, dur = 0.08) {
    if (bjMuted) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!bjAudioCtx) bjAudioCtx = new AC();
      if (bjAudioCtx.state === "suspended") bjAudioCtx.resume().catch(() => {});
      const osc = bjAudioCtx.createOscillator();
      const gain = bjAudioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, bjAudioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, bjAudioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(bjAudioCtx.destination);
      osc.start();
      osc.stop(bjAudioCtx.currentTime + dur);
    } catch {}
  }

  function syncSoundBtn() {
    const btn = $("btnToggleSound");
    if (!btn) return;
    btn.style.opacity = bjMuted ? "0.62" : "1";
    btn.title = bjMuted ? "音效已靜音（點擊開啟）" : "切換音效";
    btn.textContent = bjMuted ? "🔇" : "🔊";
  }

  function toggleSound() {
    bjMuted = !bjMuted;
    localStorage.setItem("bj_muted", bjMuted ? "1" : "0");
    syncSoundBtn();
    if (!bjMuted) playBjTone(640, 0.07);
    showToast(bjMuted ? "🔇 已靜音" : "🔊 音效已開啟");
  }

  async function setTableAnte(amount) {
    if (!client.isHost) return;
    const v = Math.max(1, Math.min(5000, Math.round(Number(amount) || 10)));
    state.selectedAnte = v;
    if (client.roomData) {
      client.roomData.ante = v;
      await client.patchRoom({ ante: v }).catch(() => {});
    }
    if ($("tableAntePill")) $("tableAntePill").textContent = `注 ${v}`;
    document.querySelectorAll("#bjQuickAnteRow button[data-ante]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.ante) === v);
    });
    playBjTone(560, 0.06);
    showToast(`🪙 下一局底注已改為 ${v}`);
  }

  updateCoinsUI();
  syncSoundBtn();
  postParent({ type: "TOWER_REQUEST_SESSION" });

  window.BJApp = {
    setSelectedAnte,
    openAnteEditor,
    confirmAnteModal,
    openCustomAnteModal,
    confirmCustomAnte,
    createOnlineRoom,
    joinOnlineRoomFromInput,
    addAiBot,
    fillAiToCount,
    hostStartGame,
    doAction,
    nextRound,
    backToWaiting,
    openModal,
    closeModal,
    copyRoomCode,
    openInviteModal,
    inviteFriend,
    handleBackAction,
    flyToFloor,
    toggleSound,
    setTableAnte
  };
})();
