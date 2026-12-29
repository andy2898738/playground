(function () {
  'use strict';

  const DIFF_CONFIG = {
    easy: { key: 'easy', label: '入門', clues: 44, baseCoins: 50, maxBonus: 70, parSec: 180, maxSec: 600 },
    medium: { key: 'medium', label: '標準', clues: 35, baseCoins: 100, maxBonus: 140, parSec: 300, maxSec: 900 },
    hard: { key: 'hard', label: '困難', clues: 28, baseCoins: 180, maxBonus: 220, parSec: 480, maxSec: 1200 },
    expert: { key: 'expert', label: '大師', clues: 24, baseCoins: 300, maxBonus: 350, parSec: 600, maxSec: 1500 }
  };

  function safeGet(k, fb = '') {
    try { return localStorage.getItem(k) || fb; } catch (e) { return fb; }
  }
  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) {}
  }
  function nowHHMM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ======================== Sound Synthesizer ======================== */
  const SoundFX = {
    ctx: null,
    muted: safeGet('tower_sd_muted', '0') === '1',
    ensureCtx() {
      if (this.muted) return null;
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },
    tone(freq, dur = 0.08, type = 'sine', vol = 0.12, delay = 0) {
      const ctx = this.ensureCtx();
      if (!ctx) return;
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur);
    },
    tap() { this.tone(520, 0.05, 'triangle', 0.08); },
    note() { this.tone(680, 0.04, 'sine', 0.05); },
    error() { this.tone(210, 0.14, 'sawtooth', 0.1); this.tone(175, 0.16, 'sawtooth', 0.08, 0.08); },
    win() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        this.tone(f, 0.22, 'triangle', 0.12, idx * 0.09);
      });
    }
  };

  /* ======================== Sudoku Engine ======================== */
  const SudokuEngine = {
    isValid(board, idx, num) {
      const r = Math.floor(idx / 9);
      const c = idx % 9;
      const br = Math.floor(r / 3) * 3;
      const bc = Math.floor(c / 3) * 3;
      for (let i = 0; i < 9; i++) {
        if (board[r * 9 + i] === num) return false;
        if (board[i * 9 + c] === num) return false;
        const bi = (br + Math.floor(i / 3)) * 9 + (bc + (i % 3));
        if (board[bi] === num) return false;
      }
      return true;
    },

    generateFullBoard() {
      const board = new Array(81).fill(0);
      const fill = (pos) => {
        if (pos === 81) return true;
        const nums = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (const n of nums) {
          if (this.isValid(board, pos, n)) {
            board[pos] = n;
            if (fill(pos + 1)) return true;
            board[pos] = 0;
          }
        }
        return false;
      };
      fill(0);
      return board;
    },

    countSolutions(board, limit = 2) {
      let bestIdx = -1;
      let bestCands = null;
      for (let i = 0; i < 81; i++) {
        if (board[i] !== 0) continue;
        const cands = [];
        for (let n = 1; n <= 9; n++) {
          if (this.isValid(board, i, n)) cands.push(n);
        }
        if (cands.length === 0) return 0;
        if (!bestCands || cands.length < bestCands.length) {
          bestIdx = i;
          bestCands = cands;
          if (cands.length === 1) break;
        }
      }
      if (bestIdx === -1) return 1;
      let count = 0;
      for (const n of bestCands) {
        board[bestIdx] = n;
        count += this.countSolutions(board, limit - count);
        board[bestIdx] = 0;
        if (count >= limit) break;
      }
      return count;
    },

    createPuzzle(diffKey) {
      const cfg = DIFF_CONFIG[diffKey] || DIFF_CONFIG.easy;
      const solution = this.generateFullBoard();
      const puzzle = solution.slice();
      const order = shuffle(Array.from({ length: 81 }, (_, i) => i));
      let clues = 81;

      for (const idx of order) {
        if (clues <= cfg.clues) break;
        const backup = puzzle[idx];
        puzzle[idx] = 0;
        if (this.countSolutions(puzzle.slice(), 2) === 1) {
          clues--;
        } else {
          puzzle[idx] = backup;
        }
      }
      return { puzzle, solution, clues };
    }
  };

  /* ======================== Profile & Hub Bridge ======================== */
  const profile = {
    id: safeGet('tower_guest_id', '') || `sd_${Math.random().toString(36).slice(2, 9)}`,
    towerPlayerId: safeGet('tower_active_auth_id', ''),
    isAuthenticated: false,
    nickname: '旅人訪客',
    coins: 500,
    friends: [],
    logs: []
  };
  const inviteState = {
    friends: [],
    loading: false,
    lastSentAt: new Map()
  };
  safeSet('tower_guest_id', profile.id);

  function mirrorKey() {
    return profile.towerPlayerId
      ? `tower_profile_mirror_v1_${profile.towerPlayerId}`
      : `tower_guest_mirror_v1_${profile.id}`;
  }

  function loadLocalMirror() {
    try {
      const raw = safeGet(mirrorKey(), '');
      if (raw) {
        const d = JSON.parse(raw);
        if (d.nickname) profile.nickname = String(d.nickname).slice(0, 12);
        if (Number.isFinite(Number(d.coins))) profile.coins = Math.max(0, Math.round(Number(d.coins)));
        if (Array.isArray(d.logs)) profile.logs = d.logs.slice(0, 30);
      }
    } catch (e) {}
    renderTopBar();
  }

  function saveLocalMirror() {
    safeSet(mirrorKey(), JSON.stringify({
      nickname: profile.nickname,
      coins: profile.coins,
      logs: profile.logs.slice(0, 30)
    }));
  }

  function syncToHub(persistCloud = true) {
    saveLocalMirror();
    renderTopBar();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: 'TOWER_CHILD_PROFILE_SYNC',
          nickname: profile.nickname,
          persistCloud,
          fromAuth: Boolean(profile.isAuthenticated),
          expectedPlayerId: profile.towerPlayerId || ''
        }, '*');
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
      floor: '4F',
      reason,
      delta: appliedDelta,
      time: nowHHMM()
    });
    profile.logs = profile.logs.slice(0, 30);
    saveLocalMirror();
    renderTopBar();
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: 'TOWER_SYNC_COINS',
          delta: appliedDelta,
          coins: profile.coins,
          floor: '4F',
          reason: reason || '九宮數獨結算',
          fromAuth: Boolean(profile.isAuthenticated),
          expectedPlayerId: profile.towerPlayerId || ''
        }, '*');
      }
    } catch (e) {}
  }

  /* ======================== Game & Room State ======================== */
  const state = {
    view: 'lobby', // lobby | game
    lobbyMode: 'solo', // solo | pvp
    soloDiff: 'easy',
    pvpConfig: { diff: 'easy', bet: 25, maxMistakes: 3 },
    mode: 'solo', // solo | pvp
    diff: 'easy',
    puzzle: [],
    solution: [],
    board: [],
    notes: Array.from({ length: 81 }, () => new Set()),
    history: [],
    selectedIdx: -1,
    noteMode: false,
    mistakes: 0,
    maxMistakes: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    elapsedSec: 0,
    paused: false,
    finished: false,
    timerId: null,
    bestTimes: {}
  };

  function loadBestTimes() {
    try {
      const raw = safeGet('tower_sd_best_times_v1', '{}');
      state.bestTimes = JSON.parse(raw) || {};
    } catch (e) {
      state.bestTimes = {};
    }
    ['easy', 'medium', 'hard', 'expert'].forEach((k) => {
      const el = document.getElementById(`best-${k}`);
      if (el) {
        el.textContent = state.bestTimes[k] ? `最佳 ${fmtTime(state.bestTimes[k])}` : '最佳 --:--';
      }
    });
  }

  function saveBestTime(diff, sec) {
    if (!state.bestTimes[diff] || sec < state.bestTimes[diff]) {
      state.bestTimes[diff] = sec;
      safeSet('tower_sd_best_times_v1', JSON.stringify(state.bestTimes));
      loadBestTimes();
      return true;
    }
    return false;
  }

  /* ======================== Multiplayer Networking ======================== */
  const net = {
    code: '',
    isHost: false,
    peer: null,
    bc: null,
    hostConn: null,
    guestConns: new Map(),
    room: null, // { code, diff, bet, maxMistakes, phase, pot, players: [...] }
    betCharged: false,

    cleanup() {
      if (this.hostConn) { try { this.hostConn.close(); } catch (e) {} this.hostConn = null; }
      this.guestConns.forEach((c) => { try { c.close(); } catch (e) {} });
      this.guestConns.clear();
      if (this.peer) { try { this.peer.destroy(); } catch (e) {} this.peer = null; }
      if (this.bc) { try { this.bc.close(); } catch (e) {} this.bc = null; }
      this.code = '';
      this.isHost = false;
      this.room = null;
      this.betCharged = false;
    },

    myPlayerObj(ready = false) {
      return {
        id: profile.towerPlayerId || profile.id,
        name: profile.nickname,
        coins: profile.coins,
        isHost: this.isHost,
        ready,
        filled: 0,
        mistakes: 0,
        eliminated: false,
        finishedAtMs: 0
      };
    },

    openChannel(code) {
      if (typeof BroadcastChannel !== 'undefined') {
        this.bc = new BroadcastChannel(`tower_sudoku_room_${code}`);
        this.bc.onmessage = (ev) => {
          if (ev && ev.data) this.onPacket(ev.data, null);
        };
      }
    },

    sendToHost(pkt) {
      if (this.hostConn && this.hostConn.open) {
        try { this.hostConn.send(pkt); } catch (e) {}
      }
      if (this.bc) {
        try { this.bc.postMessage(pkt); } catch (e) {}
      }
    },

    broadcastFromHost(pkt) {
      this.guestConns.forEach((conn) => {
        if (conn && conn.open) {
          try { conn.send(pkt); } catch (e) {}
        }
      });
      if (this.bc) {
        try { this.bc.postMessage(pkt); } catch (e) {}
      }
    },

    createRoom(silent = false) {
      let { diff, bet, maxMistakes } = state.pvpConfig;
      if (profile.coins < bet) {
        if (silent) {
          bet = 10;
          state.pvpConfig.bet = 10;
        } else {
          showToast(`金幣不足 ${bet} 🪙，可先玩單機賺取金幣！`);
          return;
        }
      }
      this.cleanup();
      const code = String(Math.floor(100000 + Math.random() * 900000));
      this.code = code;
      this.isHost = true;
      this.room = {
        code,
        diff,
        bet,
        maxMistakes,
        phase: 'waiting',
        pot: bet,
        players: [this.myPlayerObj(true)]
      };
      this.openChannel(code);

      if (typeof Peer !== 'undefined') {
        try {
          const peer = new Peer(`tower-sd-room-${code}`);
          this.peer = peer;
          peer.on('connection', (conn) => {
            conn.on('data', (pkt) => this.onPacket(pkt, conn));
            conn.on('close', () => {
              for (const [pid, c] of this.guestConns.entries()) {
                if (c === conn) {
                  this.guestConns.delete(pid);
                  this.handlePlayerLeave(pid);
                  break;
                }
              }
            });
          });
          peer.on('disconnected', () => {
            showToast('⚠️ 連線伺服器短暫中斷，正在嘗試重連...');
            try { if (peer && !peer.destroyed) peer.reconnect(); } catch (e) {}
          });
          peer.on('error', (err) => {
            const msg = err && err.type === 'unavailable-id' ? '房號衝突，請重新建立房間' : '⚠️ 連線通道異常（行動網路或防火牆可能阻擋 P2P）';
            showToast(msg);
          });
        } catch (e) {}
      }

      renderRoom();
      if (!silent) {
        state.lobbyMode = 'pvp';
        syncLobbyModeUI();
        showToast(`已建立新房間 ${code}，快邀請好友加入！`);
      }
    },

    updateRoomConfig() {
      if (!this.isHost || !this.room || this.room.phase !== 'waiting') return;
      const { diff, bet, maxMistakes } = state.pvpConfig;
      this.room.diff = diff;
      this.room.bet = bet;
      this.room.maxMistakes = maxMistakes;
      this.room.pot = bet * this.room.players.length;
      this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
      renderRoom();
    },

    joinRoom(code) {
      const clean = String(code || '').replace(/\D/g, '').slice(0, 6);
      if (clean.length !== 6) {
        showToast('請輸入 6 位數房號');
        return;
      }
      this.cleanup();
      this.code = clean;
      this.isHost = false;
      this.openChannel(clean);

      const joinPkt = { type: 'JOIN_REQ', player: this.myPlayerObj(false) };
      let joined = false;

      if (typeof Peer !== 'undefined') {
        try {
          const peer = new Peer();
          this.peer = peer;
          peer.on('open', () => {
            const conn = peer.connect(`tower-sd-room-${clean}`, { reliable: true });
            this.hostConn = conn;
            conn.on('open', () => {
              joined = true;
              conn.send(joinPkt);
            });
            conn.on('data', (pkt) => this.onPacket(pkt, conn));
            conn.on('close', () => {
              if (state.view === 'lobby' && !this.isHost || (state.view === 'game' && state.mode === 'pvp' && !state.finished)) {
                showToast('房主已關閉房間或斷線');
                this.cleanup();
                this.createRoom(true);
                switchView('lobby');
              }
            });
          });
          peer.on('disconnected', () => {
            if (!joined) showToast('⚠️ 連線伺服器短暫中斷，正在嘗試重連...');
            try { if (peer && !peer.destroyed) peer.reconnect(); } catch (e) {}
          });
          peer.on('error', () => {
            if (!joined) showToast('⚠️ 找不到此房間或網路防火牆阻擋 P2P 連線，請確認房號後重試');
          });
        } catch (e) {}
      }

      // Also broadcast via BroadcastChannel for same-browser tabs
      setTimeout(() => {
        if (!joined && this.bc) {
          this.bc.postMessage(joinPkt);
        }
      }, 200);
    },

    handlePlayerLeave(pid) {
      if (!this.isHost || !this.room) return;
      this.room.players = this.room.players.filter((p) => p.id !== pid);
      if (this.room.phase === 'waiting') {
        this.room.pot = this.room.bet * this.room.players.length;
        this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
        renderRoom();
      } else if (this.room.phase === 'playing') {
        const alive = this.room.players.filter((p) => !p.eliminated);
        if (alive.length === 1) {
          this.finishPvpMatch(alive[0].id, '對手離開房間，留存者自動獲勝！');
        } else {
          this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
          renderPvpProgress();
        }
      }
    },

    onPacket(pkt, conn) {
      if (!pkt || typeof pkt !== 'object') return;
      const myId = profile.towerPlayerId || profile.id;

      if (this.isHost && this.room) {
        if (pkt.type === 'JOIN_REQ' && pkt.player) {
          if (this.room.phase !== 'waiting') {
            if (conn) conn.send({ type: 'JOIN_DENIED', reason: '對戰已開始' });
            return;
          }
          if (conn) this.guestConns.set(pkt.player.id, conn);
          const idx = this.room.players.findIndex((p) => p.id === pkt.player.id);
          if (idx >= 0) this.room.players[idx] = { ...pkt.player, isHost: false };
          else this.room.players.push({ ...pkt.player, isHost: false });
          this.room.pot = this.room.bet * this.room.players.length;
          this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
          renderRoom();
        } else if (pkt.type === 'TOGGLE_READY' && pkt.playerId) {
          const p = this.room.players.find((x) => x.id === pkt.playerId);
          if (p) {
            p.ready = Boolean(pkt.ready);
            p.coins = Number.isFinite(Number(pkt.coins)) ? Number(pkt.coins) : p.coins;
            this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
            renderRoom();
          }
        } else if (pkt.type === 'LEAVE_ROOM' && pkt.playerId) {
          this.guestConns.delete(pkt.playerId);
          this.handlePlayerLeave(pkt.playerId);
        } else if (pkt.type === 'PROGRESS' && pkt.playerId && this.room.phase === 'playing') {
          const p = this.room.players.find((x) => x.id === pkt.playerId);
          if (p) {
            p.filled = pkt.filled;
            p.mistakes = pkt.mistakes;
            p.eliminated = Boolean(pkt.eliminated);
            if (pkt.finished) {
              p.finishedAtMs = pkt.elapsedMs || 1;
              this.finishPvpMatch(p.id, `${p.name} 率先完成全部 81 格！`);
              return;
            }
            const alive = this.room.players.filter((x) => !x.eliminated);
            if (this.room.maxMistakes > 0 && alive.length === 1 && this.room.players.length > 1) {
              this.finishPvpMatch(alive[0].id, `其餘對手皆失誤達上限淘汰！`);
              return;
            }
            this.broadcastFromHost({ type: 'ROOM_STATE', room: this.room });
            renderPvpProgress();
          }
        }
        return;
      }

      // Guest handling
      if (pkt.type === 'JOIN_DENIED') {
        showToast(pkt.reason || '無法加入房間');
        this.cleanup();
        this.createRoom(true);
        switchView('lobby');
      } else if (pkt.type === 'ROOM_STATE' && pkt.room) {
        this.room = pkt.room;
        if (this.room.phase === 'waiting') {
          state.lobbyMode = 'pvp';
          syncLobbyModeUI();
          if (state.view !== 'lobby') switchView('lobby');
          renderRoom();
        }
        if (state.view === 'game' && state.mode === 'pvp') renderPvpProgress();
      } else if (pkt.type === 'START_MATCH') {
        this.room = pkt.room;
        beginPvpBoard(pkt.puzzle, pkt.solution);
      } else if (pkt.type === 'MATCH_END') {
        this.room = pkt.room;
        handlePvpEnd(pkt.winnerId, pkt.winnerName, pkt.pot, pkt.reason);
      }
    },

    startHostMatch() {
      if (!this.isHost || !this.room) return;
      if (this.room.players.length < 2) {
        showToast('至少需要 2 位玩家才能開戰');
        return;
      }
      const unready = this.room.players.find((p) => !p.isHost && !p.ready);
      if (unready) {
        showToast(`${unready.name} 尚未準備好`);
        return;
      }
      const broke = this.room.players.find((p) => p.coins < this.room.bet);
      if (broke) {
        showToast(`${broke.name} 金幣不足 ${this.room.bet} 🪙`);
        return;
      }

      const { puzzle, solution, clues } = SudokuEngine.createPuzzle(this.room.diff);
      this.room.phase = 'playing';
      this.room.pot = this.room.bet * this.room.players.length;
      this.room.players.forEach((p) => {
        p.filled = clues;
        p.mistakes = 0;
        p.eliminated = false;
        p.finishedAtMs = 0;
      });

      const pkt = { type: 'START_MATCH', room: this.room, puzzle, solution };
      this.broadcastFromHost(pkt);
      beginPvpBoard(puzzle, solution);
    },

    finishPvpMatch(winnerId, reason) {
      if (!this.isHost || !this.room || this.room.phase === 'ended') return;
      this.room.phase = 'ended';
      const w = this.room.players.find((p) => p.id === winnerId);
      const winnerName = w ? w.name : '未知玩家';
      const pot = this.room.pot;
      const pkt = { type: 'MATCH_END', room: this.room, winnerId, winnerName, pot, reason };
      this.broadcastFromHost(pkt);
      handlePvpEnd(winnerId, winnerName, pot, reason);
    }
  };

  /* ======================== Gameplay Logic ======================== */
  function startBoard({ mode, diff, puzzle, solution, maxMistakes }) {
    stopTimer();
    state.mode = mode;
    state.diff = diff;
    state.puzzle = puzzle.slice();
    state.solution = solution.slice();
    state.board = puzzle.slice();
    state.notes = Array.from({ length: 81 }, () => new Set());
    state.history = [];
    state.selectedIdx = -1;
    state.noteMode = false;
    state.mistakes = 0;
    state.maxMistakes = maxMistakes;
    state.hintsLeft = mode === 'solo' ? 3 : 0;
    state.hintsUsed = 0;
    state.elapsedSec = 0;
    state.paused = false;
    state.finished = false;

    const cfg = DIFF_CONFIG[diff];
    document.getElementById('hudModeBadge').textContent =
      mode === 'solo' ? `單機 · ${cfg.label}` : `對戰 · ${cfg.label}`;
    document.getElementById('hudMaxMistakes').textContent = maxMistakes > 0 ? `/${maxMistakes}` : '';
    document.getElementById('hudBonusWrap').classList.toggle('hidden', mode !== 'solo');
    document.getElementById('btnPauseGame').classList.toggle('hidden', mode !== 'solo');
    document.getElementById('btnHint').disabled = mode !== 'solo';
    document.getElementById('hintLeftLabel').textContent = String(state.hintsLeft);
    document.getElementById('pauseOverlay').classList.add('hidden');
    document.getElementById('pvpProgressStrip').classList.toggle('hidden', mode !== 'pvp');

    updateNoteBtnUI();
    renderBoard();
    renderNumPad();
    updateHud();
    if (mode === 'pvp') renderPvpProgress();

    switchView('game');
    state.timerId = setInterval(() => {
      if (!state.paused && !state.finished) {
        state.elapsedSec++;
        updateHud();
      }
    }, 1000);
  }

  function beginPvpBoard(puzzle, solution) {
    if (!net.room) return;
    if (!net.betCharged) {
      net.betCharged = true;
      addCoinDelta(-net.room.bet, `數獨對戰押注（房號 ${net.code}）`);
    }
    startBoard({
      mode: 'pvp',
      diff: net.room.diff,
      puzzle,
      solution,
      maxMistakes: net.room.maxMistakes
    });
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function calcSoloReward() {
    const cfg = DIFF_CONFIG[state.diff];
    const ratio = Math.max(0, Math.min(1, 1 - (state.elapsedSec - cfg.parSec) / (cfg.maxSec - cfg.parSec)));
    let bonus = Math.round(cfg.maxBonus * ratio);
    const penaltyFactor = Math.max(0, 1 - state.hintsUsed * 0.25 - state.mistakes * 0.1);
    bonus = Math.round(bonus * penaltyFactor);
    return { base: cfg.baseCoins, bonus, total: cfg.baseCoins + bonus };
  }

  function countFilled() {
    let cnt = 0;
    for (let i = 0; i < 81; i++) {
      if (state.board[i] !== 0 && state.board[i] === state.solution[i]) cnt++;
    }
    return cnt;
  }

  function pushPvpProgress(finished = false, eliminated = false) {
    if (state.mode !== 'pvp' || !net.room) return;
    const myId = profile.towerPlayerId || profile.id;
    const pkt = {
      type: 'PROGRESS',
      playerId: myId,
      filled: countFilled(),
      mistakes: state.mistakes,
      eliminated,
      finished,
      elapsedMs: Math.max(1, state.elapsedSec * 1000)
    };
    if (net.isHost) {
      net.onPacket(pkt, null);
    } else {
      net.sendToHost(pkt);
    }
  }

  function inputNumber(num) {
    if (state.paused || state.finished) return;
    const idx = state.selectedIdx;
    if (idx < 0 || state.puzzle[idx] !== 0) return;

    if (state.noteMode) {
      SoundFX.note();
      const prevNotes = new Set(state.notes[idx]);
      state.history.push({ idx, prevVal: state.board[idx], prevNotes });
      if (state.notes[idx].has(num)) state.notes[idx].delete(num);
      else state.notes[idx].add(num);
      state.board[idx] = 0;
      renderBoard();
      return;
    }

    const prevVal = state.board[idx];
    const prevNotes = new Set(state.notes[idx]);
    if (prevVal === num) return;

    state.history.push({ idx, prevVal, prevNotes });
    state.board[idx] = num;
    state.notes[idx].clear();

    if (num !== state.solution[idx]) {
      state.mistakes++;
      SoundFX.error();
      renderBoard();
      renderNumPad();
      updateHud();

      if (state.mode === 'pvp' && state.maxMistakes > 0 && state.mistakes >= state.maxMistakes) {
        state.finished = true;
        stopTimer();
        pushPvpProgress(false, true);
        showToast('失誤達上限，已淘汰出局！');
      } else if (state.mode === 'pvp') {
        pushPvpProgress(false, false);
      }
      return;
    }

    // Correct number: remove matching pencil marks in row/col/box
    const r = Math.floor(idx / 9);
    const c = idx % 9;
    const br = Math.floor(r / 3) * 3;
    const bc = Math.floor(c / 3) * 3;
    for (let i = 0; i < 9; i++) {
      state.notes[r * 9 + i].delete(num);
      state.notes[i * 9 + c].delete(num);
      state.notes[(br + Math.floor(i / 3)) * 9 + (bc + (i % 3))].delete(num);
    }

    SoundFX.tap();
    renderBoard();
    renderNumPad();
    updateHud();

    const filled = countFilled();
    if (filled === 81) {
      handleBoardSolved();
    } else if (state.mode === 'pvp') {
      pushPvpProgress(false, false);
    }
  }

  function handleBoardSolved() {
    state.finished = true;
    stopTimer();
    SoundFX.win();

    if (state.mode === 'solo') {
      const reward = calcSoloReward();
      const isNewRecord = saveBestTime(state.diff, state.elapsedSec);
      const cfg = DIFF_CONFIG[state.diff];
      addCoinDelta(reward.total, `數獨單機過關（${cfg.label} ${fmtTime(state.elapsedSec)}）`);

      document.getElementById('resultEmoji').textContent = isNewRecord ? '👑' : '🏆';
      document.getElementById('resultTitle').textContent = isNewRecord ? '新紀錄！試煉過關！' : '試煉過關！';
      document.getElementById('resultSubtitle').textContent = `難度：${cfg.label} · 用時 ${fmtTime(state.elapsedSec)}`;
      document.getElementById('resultDetails').innerHTML = `
        <div>基礎過關獎勵：<strong>+${reward.base} 🪙</strong></div>
        <div>速度與準度加成：<strong>+${reward.bonus} 🪙</strong></div>
        <div>失誤次數：<strong>${state.mistakes} 次</strong> · 使用提示：<strong>${state.hintsUsed} 次</strong></div>
        <hr style="border-color:rgba(148,163,184,0.2);margin:6px 0;" />
        <div style="font-size:15px;color:#fbbf24;">總計獲得空島金幣：<strong>+${reward.total} 🪙</strong></div>
      `;
      document.getElementById('btnResultPrimary').textContent = '🚀 再挑戰一局';
      document.getElementById('btnResultSecondary').textContent = '回數獨大廳';
      SDApp.openModal('resultModal');
    } else {
      pushPvpProgress(true, false);
    }
  }

  function handlePvpEnd(winnerId, winnerName, pot, reason) {
    state.finished = true;
    stopTimer();
    const myId = profile.towerPlayerId || profile.id;
    const iWon = winnerId === myId;
    if (iWon) {
      SoundFX.win();
      addCoinDelta(pot, `數獨對戰勝利全拿（房號 ${net.code}）`);
    }
    net.betCharged = false;

    const standings = (net.room ? net.room.players : [])
      .slice()
      .sort((a, b) => {
        if (a.id === winnerId) return -1;
        if (b.id === winnerId) return 1;
        return b.filled - a.filled;
      })
      .map((p) => `<div>${p.id === winnerId ? '👑' : '•'} ${p.name}：${p.filled}/81 格（❌ ${p.mistakes}${p.eliminated ? ' · 淘汰' : ''}）</div>`)
      .join('');

    document.getElementById('resultEmoji').textContent = iWon ? '🏆' : '⚔️';
    document.getElementById('resultTitle').textContent = iWon ? `恭喜獲勝！獨吞 ${pot} 🪙` : `${winnerName} 獲勝！`;
    document.getElementById('resultSubtitle').textContent = reason || '對戰結束';
    document.getElementById('resultDetails').innerHTML = standings;
    document.getElementById('btnResultPrimary').textContent = '🏰 回到房間';
    document.getElementById('btnResultSecondary').textContent = '回數獨大廳';
    SDApp.openModal('resultModal');
  }

  /* ======================== Hub Presence Sync ======================== */
  function notifyHubPresence() {
    const inRoom = Boolean(state.view === 'room' && net && net.code);
    const inGame = Boolean(state.view === 'game');
    const status = inGame ? 'playing' : (inRoom ? 'waiting' : 'lobby');
    const roomCode = inRoom ? String(net.code || '') : '';
    const entryFee = (inRoom || (inGame && state.mode === 'pvp'))
      ? Number((net && net.room && net.room.bet) || state.pvpConfig.bet || 0)
      : 0;
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({
          type: 'TOWER_CHILD_PRESENCE_UPDATE',
          floor: '4F',
          gameName: '九宮數獨',
          status,
          roomCode,
          entryFee
        }, '*');
      }
    } catch (e) {}
  }

  /* ======================== Rendering ======================== */
  function syncLobbyModeUI() {
    const isPvp = state.lobbyMode === 'pvp';
    const tabSolo = document.getElementById('tabLobbySolo');
    const tabPvp = document.getElementById('tabLobbyPvp');
    const soloPanel = document.getElementById('soloModePanel');
    const pvpPanel = document.getElementById('pvpModePanel');
    if (tabSolo) tabSolo.classList.toggle('active', !isPvp);
    if (tabPvp) tabPvp.classList.toggle('active', isPvp);
    if (soloPanel) soloPanel.classList.toggle('hidden', isPvp);
    if (pvpPanel) pvpPanel.classList.toggle('hidden', !isPvp);
  }

  function syncPvpChipUI() {
    const groupMap = { diff: 'pvpDiffChips', bet: 'pvpBetChips', maxMistakes: 'pvpMistakeChips' };
    const presetBets = [10, 25, 50, 100, 250];
    Object.keys(groupMap).forEach((key) => {
      const group = document.getElementById(groupMap[key]);
      if (group) {
        group.querySelectorAll('.chip').forEach((c) => {
          if (key === 'bet' && c.dataset.val === 'custom') {
            const isCustom = !presetBets.includes(Number(state.pvpConfig.bet));
            c.classList.toggle('active', isCustom);
            c.textContent = isCustom ? `✏️ 自訂 (${state.pvpConfig.bet}🪙)` : '✏️ 自訂';
          } else {
            c.classList.toggle('active', String(c.dataset.val) === String(state.pvpConfig[key]));
          }
        });
      }
    });
  }

  function switchView(name) {
    if (name === 'room') {
      state.lobbyMode = 'pvp';
      syncLobbyModeUI();
      name = 'lobby';
    }
    state.view = name;
    document.querySelectorAll('.view-panel').forEach((el) => el.classList.remove('active'));
    const target = document.getElementById(`view-${name}`);
    if (target) target.classList.add('active');
    notifyHubPresence();
  }

  function renderTopBar() {
    const authIconEl = document.getElementById('topAuthIcon');
    if (authIconEl) authIconEl.textContent = profile.isAuthenticated ? '🛡️' : '👤';
    const playerNameEl = document.getElementById('topPlayerName');
    if (playerNameEl) playerNameEl.textContent = profile.nickname;
    const coinValEl = document.getElementById('topCoinValue');
    if (coinValEl) coinValEl.textContent = String(profile.coins);
    const soundBtnEl = document.getElementById('btnToggleSound');
    if (soundBtnEl) soundBtnEl.textContent = SoundFX.muted ? '🔇' : '🔊';
    document.getElementById('accModalName').textContent = profile.nickname;
    document.getElementById('accModalCoins').textContent = String(profile.coins);
    const logsEl = document.getElementById('accLogsList');
    if (logsEl) {
      const floorNameMap = { '1F': '求生營地', '2F': '拉密島', '3F': '射龍門', '4F': '數獨古島' };
      logsEl.innerHTML = profile.logs.length
        ? profile.logs.map((l) => {
          const flLabel = floorNameMap[l.floor] || '數獨古島';
          return `
          <div class="log-item">
            <span>[${flLabel}] ${l.reason} <small style="color:var(--text-muted)">(${l.time || ''})</small></span>
            <strong style="color:${l.delta >= 0 ? 'var(--success)' : 'var(--danger)'}">${l.delta >= 0 ? '+' : ''}${l.delta} 🪙</strong>
          </div>
        `;
        }).join('')
        : '<div style="color:var(--text-muted);font-size:12px;">尚無金幣異動紀錄</div>';
    }
  }

  function renderRoom() {
    if (!net.room) return;
    const r = net.room;
    const myId = profile.towerPlayerId || profile.id;
    document.getElementById('roomCodeDisplay').textContent = r.code;
    document.getElementById('roomPotValue').textContent = String(r.pot);
    state.pvpConfig.diff = r.diff;
    state.pvpConfig.bet = r.bet;
    state.pvpConfig.maxMistakes = r.maxMistakes;
    syncPvpChipUI();

    const leaveBtn = document.getElementById('btnLeaveGuestRoom');
    if (leaveBtn) leaveBtn.classList.toggle('hidden', Boolean(net.isHost));

    const listEl = document.getElementById('roomPlayerList');
    listEl.innerHTML = r.players.map((p) => `
      <div class="room-player-item">
        <div class="rp-left">
          <span>${p.isHost ? '👑' : '👤'}</span>
          <div>
            <div class="rp-name">${p.name}${p.id === myId ? ' (你)' : ''}</div>
            <div class="rp-coins">餘額：🪙 ${p.coins}</div>
          </div>
        </div>
        <span class="rp-status ${p.ready ? 'ready' : 'wait'}">${p.isHost ? '房主' : (p.ready ? '已準備' : '等待中')}</span>
      </div>
    `).join('');

    const btn = document.getElementById('btnRoomAction');
    if (net.isHost) {
      const canStart = r.players.length >= 2 && r.players.every((p) => p.isHost || p.ready);
      btn.textContent = r.players.length < 2 ? '等待好友加入 (至少2人)...' : (canStart ? `⚔️ 開始對戰（彩池 ${r.pot} 🪙）` : '等待全體玩家準備...');
    } else {
      const me = r.players.find((p) => p.id === myId);
      btn.textContent = me && me.ready ? '取消準備' : '✅ 準備開戰';
    }
  }

  function renderPvpProgress() {
    if (!net.room) return;
    const myId = profile.towerPlayerId || profile.id;
    const strip = document.getElementById('pvpProgressStrip');
    strip.innerHTML = net.room.players.map((p) => {
      const pct = Math.round((p.filled / 81) * 100);
      return `
        <div class="pvp-opp-card">
          <div class="pvp-opp-top">
            <span>${p.name}${p.id === myId ? '(你)' : ''}</span>
            <span>${p.eliminated ? '💀淘汰' : `${p.filled}/81`}</span>
          </div>
          <div class="pvp-bar-track"><div class="pvp-bar-fill" style="width:${pct}%"></div></div>
        </div>
      `;
    }).join('');
  }

  function renderBoard() {
    const grid = document.getElementById('sudokuGrid');
    const sel = state.selectedIdx;
    const selR = sel >= 0 ? Math.floor(sel / 9) : -1;
    const selC = sel >= 0 ? sel % 9 : -1;
    const selBr = sel >= 0 ? Math.floor(selR / 3) : -1;
    const selBc = sel >= 0 ? Math.floor(selC / 3) : -1;
    const selVal = sel >= 0 ? state.board[sel] : 0;

    grid.innerHTML = '';
    for (let i = 0; i < 81; i++) {
      const r = Math.floor(i / 9);
      const c = i % 9;
      const val = state.board[i];
      const isGiven = state.puzzle[i] !== 0;
      const cell = document.createElement('div');
      cell.className = 'sd-cell';
      if (c === 2 || c === 5) cell.classList.add('box-right');
      if (r === 2 || r === 5) cell.classList.add('box-bottom');
      if (c === 8) cell.classList.add('col-last');
      if (r === 8) cell.classList.add('row-last');
      if (isGiven) cell.classList.add('given');

      if (i === sel) {
        cell.classList.add('selected');
      } else if (sel >= 0) {
        if (selVal !== 0 && val === selVal) {
          cell.classList.add('same-num');
        } else if (r === selR || c === selC || (Math.floor(r / 3) === selBr && Math.floor(c / 3) === selBc)) {
          cell.classList.add('peer');
        }
      }

      if (!isGiven && val !== 0 && val !== state.solution[i]) {
        cell.classList.add('error');
      }

      if (val !== 0) {
        cell.textContent = String(val);
      } else if (state.notes[i].size > 0) {
        const ng = document.createElement('div');
        ng.className = 'notes-grid';
        for (let n = 1; n <= 9; n++) {
          const sp = document.createElement('span');
          sp.className = 'note-num';
          sp.textContent = state.notes[i].has(n) ? String(n) : '';
          ng.appendChild(sp);
        }
        cell.appendChild(ng);
      }

      cell.addEventListener('click', () => {
        if (state.paused || state.finished) return;
        state.selectedIdx = i;
        renderBoard();
      });
      grid.appendChild(cell);
    }
  }

  function renderNumPad() {
    const pad = document.getElementById('numPad');
    const counts = new Array(10).fill(0);
    for (let i = 0; i < 81; i++) {
      if (state.board[i] === state.solution[i]) counts[state.board[i]]++;
    }
    pad.innerHTML = '';
    for (let n = 1; n <= 9; n++) {
      const rem = 9 - counts[n];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'num-key' + (rem <= 0 ? ' completed' : '');
      btn.innerHTML = `<span class="num-main">${n}</span><span class="num-rem">${rem > 0 ? `剩${rem}` : '✓'}</span>`;
      btn.addEventListener('click', () => inputNumber(n));
      pad.appendChild(btn);
    }
  }

  function updateHud() {
    document.getElementById('hudTimer').textContent = fmtTime(state.elapsedSec);
    document.getElementById('hudMistakes').textContent = String(state.mistakes);
    if (state.mode === 'solo') {
      const rw = calcSoloReward();
      document.getElementById('hudEstCoins').textContent = `+${rw.total}`;
    }
  }

  function updateNoteBtnUI() {
    const btn = document.getElementById('btnNoteMode');
    btn.classList.toggle('active', state.noteMode);
    document.getElementById('noteStateLabel').textContent = state.noteMode ? '開' : '關';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('sdToast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ======================== Public App API ======================== */
  window.SDApp = {
    selectLobbyMode(mode) {
      state.lobbyMode = mode === 'pvp' ? 'pvp' : 'solo';
      syncLobbyModeUI();
      if (state.lobbyMode === 'pvp' && !net.room) {
        net.createRoom(true);
      } else if (state.lobbyMode === 'pvp') {
        renderRoom();
      }
    },
    selectSoloDiff(diff) {
      state.soloDiff = diff;
      document.querySelectorAll('#soloDiffSelector .diff-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.diff === diff);
      });
    },
    setPvpConfig(key, val) {
      if (net.room && !net.isHost) {
        showToast('僅房主可調整難度、賭金與失誤設定');
        return;
      }
      state.pvpConfig[key] = val;
      syncPvpChipUI();
      net.updateRoomConfig();
    },
    openCustomBetModal() {
      if (net.room && !net.isHost) {
        showToast('僅房主可調整難度、賭金與失誤設定');
        return;
      }
      const inp = document.getElementById('customBetInput');
      if (inp) {
        inp.value = String(state.pvpConfig.bet || 25);
        setTimeout(() => inp.focus(), 60);
      }
      this.openModal('customBetModal');
    },
    confirmCustomBet() {
      const inp = document.getElementById('customBetInput');
      const raw = Number(inp && inp.value);
      if (!Number.isFinite(raw) || raw < 1 || !Number.isInteger(raw)) {
        showToast('請輸入有效的正整數賭金（至少 1 🪙）');
        return;
      }
      if (profile.coins < raw) {
        showToast(`金幣不足 ${raw} 🪙`);
        return;
      }
      this.closeModal('customBetModal');
      this.setPvpConfig('bet', raw);
      showToast(`🪙 已設定自訂賭金：${raw} 🪙`);
    },
    startSoloGame() {
      const { puzzle, solution } = SudokuEngine.createPuzzle(state.soloDiff);
      startBoard({ mode: 'solo', diff: state.soloDiff, puzzle, solution, maxMistakes: 0 });
    },
    createRoom() {
      net.createRoom(false);
    },
    joinRoomFromInput() {
      const val = document.getElementById('joinCodeInput').value;
      net.joinRoom(val);
    },
    copyRoomCode() {
      if (!net.code) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(net.code).then(() => showToast(`已複製房號 ${net.code}`)).catch(() => showToast(`房號：${net.code}`));
      } else {
        showToast(`房號：${net.code}`);
      }
    },
    leaveRoom() {
      const myId = profile.towerPlayerId || profile.id;
      if (!net.isHost) net.sendToHost({ type: 'LEAVE_ROOM', playerId: myId });
      net.cleanup();
      net.createRoom(true);
      switchView('lobby');
    },
    handleRoomPrimaryAction() {
      if (!net.room) return;
      const myId = profile.towerPlayerId || profile.id;
      if (net.isHost) {
        net.startHostMatch();
      } else {
        const me = net.room.players.find((p) => p.id === myId);
        const nextReady = !(me && me.ready);
        if (nextReady && profile.coins < net.room.bet) {
          showToast(`金幣不足 ${net.room.bet} 🪙`);
          return;
        }
        net.sendToHost({ type: 'TOGGLE_READY', playerId: myId, ready: nextReady, coins: profile.coins });
      }
    },
    toggleNoteMode() {
      state.noteMode = !state.noteMode;
      updateNoteBtnUI();
    },
    undoMove() {
      if (state.paused || state.finished || state.history.length === 0) return;
      const last = state.history.pop();
      state.board[last.idx] = last.prevVal;
      state.notes[last.idx] = last.prevNotes;
      state.selectedIdx = last.idx;
      renderBoard();
      renderNumPad();
    },
    eraseCell() {
      if (state.paused || state.finished) return;
      const idx = state.selectedIdx;
      if (idx < 0 || state.puzzle[idx] !== 0) return;
      if (state.board[idx] === 0 && state.notes[idx].size === 0) return;
      state.history.push({ idx, prevVal: state.board[idx], prevNotes: new Set(state.notes[idx]) });
      state.board[idx] = 0;
      state.notes[idx].clear();
      renderBoard();
      renderNumPad();
    },
    useHint() {
      if (state.mode !== 'solo' || state.paused || state.finished || state.hintsLeft <= 0) return;
      let target = state.selectedIdx;
      if (target < 0 || state.board[target] === state.solution[target]) {
        const empties = [];
        for (let i = 0; i < 81; i++) {
          if (state.board[i] !== state.solution[i]) empties.push(i);
        }
        if (empties.length === 0) return;
        target = empties[Math.floor(Math.random() * empties.length)];
      }
      state.hintsLeft--;
      state.hintsUsed++;
      state.selectedIdx = target;
      state.board[target] = state.solution[target];
      state.notes[target].clear();
      document.getElementById('hintLeftLabel').textContent = String(state.hintsLeft);
      SoundFX.tap();
      renderBoard();
      renderNumPad();
      updateHud();
      if (countFilled() === 81) handleBoardSolved();
    },
    togglePause() {
      if (state.mode !== 'solo' || state.finished) return;
      state.paused = !state.paused;
      document.getElementById('pauseOverlay').classList.toggle('hidden', !state.paused);
    },
    confirmQuitGame() {
      stopTimer();
      if (state.mode === 'pvp') {
        const myId = profile.towerPlayerId || profile.id;
        if (!net.isHost) net.sendToHost({ type: 'LEAVE_ROOM', playerId: myId });
        net.cleanup();
        net.createRoom(true);
      }
      switchView('lobby');
    },
    afterResultPrimary() {
      this.closeModal('resultModal');
      if (state.mode === 'solo') {
        this.startSoloGame();
      } else if (net.room) {
        if (net.isHost) {
          net.room.phase = 'waiting';
          net.room.players.forEach((p) => { p.ready = p.isHost; p.filled = 0; p.mistakes = 0; p.eliminated = false; });
          net.broadcastFromHost({ type: 'ROOM_STATE', room: net.room });
        }
        switchView('room');
        renderRoom();
      } else {
        switchView('lobby');
      }
    },
    afterResultToLobby() {
      this.closeModal('resultModal');
      if (state.mode === 'pvp') {
        net.cleanup();
        net.createRoom(true);
      }
      switchView('lobby');
    },
    openModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.remove('hidden');
    },
    closeModal(id) {
      const el = document.getElementById(id);
      if (el) el.classList.add('hidden');
    },
    toggleMute() {
      SoundFX.muted = !SoundFX.muted;
      safeSet('tower_sd_muted', SoundFX.muted ? '1' : '0');
      renderTopBar();
    },
    openHubAuth() {
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_OPEN_AUTH' }, '*');
          return;
        }
      } catch (e) {}
      showToast('請從大廳登入空島通行證');
    },
    refreshInviteFriendsList() {
      if (!profile.isAuthenticated) return;
      inviteState.loading = true;
      renderInviteFriendsList();
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_REQUEST_FRIENDS_STATUS' }, '*');
          return;
        }
      } catch (e) {}
      inviteState.loading = false;
      renderInviteFriendsList();
    },
    openInviteModal() {
      if (!net.code) return;
      if (window.TowerInviteDm) {
        window.TowerInviteDm.open({
          floor: '4F',
          gameName: '九宮數獨',
          shortName: '數獨',
          roomCode: net.code || '',
          entryFee: Number(net.room?.bet) || 0,
          isAuthenticated: Boolean(profile.isAuthenticated),
          playerId: profile.towerPlayerId || profile.id || '',
          friends: inviteState.friends || [],
          onToast: (msg) => showToast(msg),
          onCopyCode: () => this.copyRoomCode(),
          onOpenAuth: () => this.openHubAuth(),
          onJoinRoom: (code) => net.joinRoom(code)
        });
        return;
      }
      document.getElementById('inviteModalRoomCode').textContent = net.code;
      const guestBox = document.getElementById('inviteGuestBox');
      const authBox = document.getElementById('inviteAuthedBox');
      if (!profile.isAuthenticated) {
        guestBox.classList.remove('hidden');
        authBox.classList.add('hidden');
      } else {
        guestBox.classList.add('hidden');
        authBox.classList.remove('hidden');
        this.refreshInviteFriendsList();
      }
      this.openModal('inviteModal');
    },
    inviteFriend(fid, nick) {
      const now = Date.now();
      const inviteKey = `${net.code}_${fid}`;
      const last = Number(inviteState.lastSentAt.get(inviteKey) || 0);
      const hasInvitedBefore = last > 0;
      if (last > 0 && now - last < 8000) {
        return;
      }
      inviteState.lastSentAt.set(inviteKey, now);
      renderInviteFriendsList();
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: 'TOWER_SEND_ROOM_INVITE',
            targetId: fid,
            floor: '4F',
            gameName: '九宮數獨',
            roomCode: net.code,
            entryFee: net.room ? net.room.bet : 0
          }, '*');
          showToast(
            hasInvitedBefore
              ? `🔁 已再次召喚「${nick}」降落房號 ${net.code}！`
              : `🎈 已召喚「${nick}」降落房號 ${net.code}！`
          );
          return;
        }
      } catch (e) {}
      showToast('送出邀請失敗，請確認雲端防盜規則已更新');
    },
    flyToFloor(targetFloor) {
      this.closeModal('travelModal');
      stopTimer();
      if (state.mode === 'pvp' || state.view === 'room') {
        const myId = profile.towerPlayerId || profile.id;
        if (!net.isHost) net.sendToHost({ type: 'LEAVE_ROOM', playerId: myId });
        net.cleanup();
      }
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_SWITCH_FLOOR', targetFloor }, '*');
          return;
        }
      } catch (e) {}
      window.location.href = targetFloor === 'OVERVIEW' ? '../index.html' : `../index.html?floor=${encodeURIComponent(targetFloor)}`;
    },
    exitToHub() {
      stopTimer();
      if (state.mode === 'pvp' || state.view === 'room') {
        const myId = profile.towerPlayerId || profile.id;
        if (!net.isHost) net.sendToHost({ type: 'LEAVE_ROOM', playerId: myId });
        net.cleanup();
      }
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_EXIT_GAME', targetFloor: '4F' }, '*');
          return;
        }
      } catch (e) {}
      window.location.href = '../index.html?floor=4F';
    },
    handleBackAction() {
      if (state.view === 'game') {
        this.confirmQuitGame();
        return;
      }
      if (state.view === 'room') {
        this.leaveRoom();
        return;
      }
      this.exitToHub();
    }
  };

  let sdInviteCooldownTimer = null;
  function renderInviteFriendsList() {
    const box = document.getElementById('inviteFriendsList');
    if (!box) return;
    if (inviteState.loading) {
      box.innerHTML = '<div style="color:var(--text-muted);font-size:12.5px;text-align:center;padding:14px;">載入空島好友中...</div>';
      return;
    }
    if (!inviteState.friends.length) {
      box.innerHTML = '<div style="color:var(--text-muted);font-size:12.5px;text-align:center;padding:14px;">目前尚無空島好友！可回「🎈 空島大廳 → 👥 好友」新增。</div>';
      return;
    }
    const now = Date.now();
    const sorted = inviteState.friends.slice().sort((a, b) => {
      const aOn = a.presence && a.presence.status !== 'offline' && (now - Number(a.presence.updatedAt || 0) < 75000);
      const bOn = b.presence && b.presence.status !== 'offline' && (now - Number(b.presence.updatedAt || 0) < 75000);
      return (bOn ? 1 : 0) - (aOn ? 1 : 0);
    });

    let needTick = false;
    box.innerHTML = sorted.map((f) => {
      const fid = String(f.accountId || '');
      const nick = String(f.nickname || fid).replace(/[<>&"']/g, '');
      const pres = f.presence || {};
      const online = Boolean(pres && pres.status !== 'offline' && pres.updatedAt && (now - Number(pres.updatedAt) < 75000));
      const inSameRoom = online && pres.status === 'waiting' && String(pres.roomCode || '') === String(net.code || '');
      const zoneLabel = pres.floor === '4F' ? '數獨古島' : pres.floor === '3F' ? '龍門空島' : pres.floor === '2F' ? '拉密浮空島' : pres.floor === '1F' ? '求生營地' : '空島廣場';
      const statusText = !online
        ? '⚫ 離線（仍可捎出邀請）'
        : inSameRoom
          ? `🟢 已在本島牌桌 (${net.code})`
          : pres.status === 'playing'
            ? `🎮 ${zoneLabel} 對戰進行中`
            : pres.status === 'waiting' && pres.roomCode
              ? `🟢 ${zoneLabel} 等待室 (房號 ${pres.roomCode})`
              : `🟢 漫遊於 ${pres.gameName === '遊戲世界大樓' ? '空島廣場' : (pres.gameName || zoneLabel)}`;

      const inviteKey = `${net.code}_${fid}`;
      const lastSentAt = Number(inviteState.lastSentAt.get(inviteKey) || 0);
      const remainMs = lastSentAt > 0 ? (8000 - (now - lastSentAt)) : 0;
      const inCooldown = remainMs > 0;
      const hasInvitedBefore = lastSentAt > 0;
      if (inCooldown) needTick = true;

      let btnHtml = '';
      if (inSameRoom) {
        btnHtml = `<button type="button" class="btn-mini" disabled>🏝️ 同島中</button>`;
      } else if (inCooldown) {
        btnHtml = `<button type="button" class="btn-mini invite-cooldown" disabled>✅ 已送出 (${Math.ceil(remainMs / 1000)}s)</button>`;
      } else if (hasInvitedBefore) {
        btnHtml = `<button type="button" class="btn-mini invite-resend" onclick="SDApp.inviteFriend('${fid}','${nick}')">🔁 再次召喚</button>`;
      } else {
        btnHtml = `<button type="button" class="btn-mini invite-trigger" onclick="SDApp.inviteFriend('${fid}','${nick}')">🎈 邀請登島</button>`;
      }

      return `
        <div class="invite-friend-row">
          <div class="invite-friend-info">
            <div class="invite-friend-name">${nick} <span style="color:var(--text-muted);font-weight:400;font-size:11px;">(${fid})</span></div>
            <div class="invite-friend-status ${online ? 'online' : ''}">${statusText}</div>
          </div>
          ${btnHtml}
        </div>
      `;
    }).join('');

    if (needTick && !sdInviteCooldownTimer) {
      sdInviteCooldownTimer = setTimeout(() => {
        sdInviteCooldownTimer = null;
        const modal = document.getElementById('inviteModal');
        if (modal && !modal.classList.contains('hidden')) renderInviteFriendsList();
      }, 1000);
    }
  }

  /* ======================== Keyboard Support ======================== */
  document.addEventListener('keydown', (e) => {
    if (state.view !== 'game' || state.paused || state.finished) return;
    if (e.key >= '1' && e.key <= '9') {
      inputNumber(Number(e.key));
    } else if (e.key === 'Backspace' || e.key === 'Delete') {
      SDApp.eraseCell();
    } else if (e.key === 'n' || e.key === 'N') {
      SDApp.toggleNoteMode();
    } else if (e.key === 'z' || e.key === 'Z') {
      SDApp.undoMove();
    } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
      e.preventDefault();
      let idx = state.selectedIdx < 0 ? 0 : state.selectedIdx;
      let r = Math.floor(idx / 9);
      let c = idx % 9;
      if (e.key === 'ArrowUp') r = (r + 8) % 9;
      if (e.key === 'ArrowDown') r = (r + 1) % 9;
      if (e.key === 'ArrowLeft') c = (c + 8) % 9;
      if (e.key === 'ArrowRight') c = (c + 1) % 9;
      state.selectedIdx = r * 9 + c;
      renderBoard();
    }
  });

  /* ======================== Hub Messaging & Boot ======================== */
  window.addEventListener('message', (ev) => {
    const d = ev && ev.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'TOWER_SESSION_SNAPSHOT') {
      if (d.guestId) { profile.id = d.guestId; safeSet('tower_guest_id', d.guestId); }
      profile.isAuthenticated = Boolean(d.isAuthenticated && d.playerId);
      profile.towerPlayerId = profile.isAuthenticated ? String(d.playerId) : '';
      safeSet('tower_active_auth_id', profile.towerPlayerId);
      if (d.skyMode === 'day') document.body.classList.add('day-mode');
      else if (d.skyMode === 'night') document.body.classList.remove('day-mode');
      if (d.playerData && typeof d.playerData === 'object') {
        if (d.playerData.nickname) profile.nickname = String(d.playerData.nickname).slice(0, 12);
        if (Number.isFinite(Number(d.playerData.coins))) profile.coins = Math.max(0, Math.round(Number(d.playerData.coins)));
        if (Array.isArray(d.playerData.friends)) profile.friends = d.playerData.friends;
        if (Array.isArray(d.playerData.logs)) profile.logs = d.playerData.logs.slice(0, 30);
        saveLocalMirror();
      } else {
        loadLocalMirror();
      }
      renderTopBar();
      notifyHubPresence();
    } else if (d.type === 'TOWER_FRIENDS_STATUS') {
      inviteState.loading = false;
      inviteState.friends = Array.isArray(d.friends) ? d.friends : [];
      renderInviteFriendsList();
    } else if (d.type === 'TOWER_INVITE_SENT') {
      if (!d.ok) showToast('⚠️ 傳送邀請失敗');
    } else if (d.type === 'TOWER_JOIN_ROOM' && /^\d{6}$/.test(String(d.roomCode || '').trim())) {
      const nextCode = String(d.roomCode).trim();
      if (net.code && net.code !== nextCode) {
        const myId = profile.towerPlayerId || profile.id;
        if (!net.isHost) net.sendToHost({ type: 'LEAVE_ROOM', playerId: myId });
        net.cleanup();
      }
      net.joinRoom(nextCode);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      notifyHubPresence();
    }
  });

  function syncTouchPortraitClass() {
    const isTouch = (navigator.maxTouchPoints > 0) || (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    const isPortrait = window.innerHeight > window.innerWidth;
    document.documentElement.classList.toggle('sd-in-hub', window.self !== window.top);
    document.documentElement.classList.toggle('sd-touch-portrait', Boolean(isTouch && isPortrait));
    document.documentElement.classList.toggle('sd-touch-landscape', Boolean(isTouch && !isPortrait && window.innerHeight <= 560));
  }
  syncTouchPortraitClass();
  window.addEventListener('resize', syncTouchPortraitClass);
  window.addEventListener('orientationchange', () => setTimeout(syncTouchPortraitClass, 60));

  loadLocalMirror();
  loadBestTimes();
  syncLobbyModeUI();
  net.createRoom(true);
  try {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'TOWER_REQUEST_SESSION' }, '*');
    }
  } catch (e) {}

  setTimeout(() => {
    ['../survival-camp/assets/camp_1f.jpg', '../survival-camp/assets/rummikub_2f.jpg', '../survival-camp/assets/dragongate_3f.jpg', '../survival-camp/assets/sudoku_4f.jpg'].forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      if (typeof img.decode === 'function') img.decode().catch(() => {});
    });
  }, 600);

  const urlParams = new URLSearchParams(window.location.search);
  const joinParam = urlParams.get('join');
  if (joinParam && /^\d{6}$/.test(joinParam.trim())) {
    setTimeout(() => net.joinRoom(joinParam.trim()), 300);
  }
})();
