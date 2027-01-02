(() => {
  'use strict';

  const TOWER_AUTH_DOMAIN = 'tower.arcade';
  const TOWER_FIREBASE_CONFIG = {
    apiKey: 'AIzaSyBfd5fw0jS1tDwpdUHwOUdxDKyXtHtG2fw',
    authDomain: 'playground-e67f0.firebaseapp.com',
    projectId: 'playground-e67f0',
    storageBucket: 'playground-e67f0.firebasestorage.app',
    messagingSenderId: '135749339497',
    appId: '1:135749339497:web:5aeea99672c7ab30df55f8'
  };

  const ANTE_TIERS = [10, 20, 50];
  const MAX_SEATS = 8;
  const TURN_DURATION_MS = 12000;
  const DEVICE_META_KEY = 'tower_dg_device_meta_v1';
  const MOCK_ACCOUNTS_KEY = 'tower_mock_accounts_v1';
  const MOCK_SESSION_KEY = 'tower_mock_session_v1';
  const MOCK_PROFILES_KEY = 'tower_mock_profiles_v1';
  const MOCK_INBOX_KEY = 'tower_mock_inbox_v1';
  const APPLIED_TX_KEY = 'tower_dg_applied_tx_v1';

  const SUITS = [
    { code: 'S', symbol: '♠', color: 'black' },
    { code: 'H', symbol: '♥', color: 'red' },
    { code: 'D', symbol: '♦', color: 'red' },
    { code: 'C', symbol: '♣', color: 'black' }
  ];

  const RANK_LABELS = {
    1: 'A', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7',
    8: '8', 9: '9', 10: '10', 11: 'J', 12: 'Q', 13: 'K'
  };

  const AI_ROSTER = [
    { id: 'ai_hao', name: '豪哥', style: 'aggressive', frame: 'frame_gold' },
    { id: 'ai_sister', name: '算牌姐', style: 'analytic', frame: 'frame_neon' },
    { id: 'ai_fa', name: '發叔', style: 'balanced', frame: 'frame_default' },
    { id: 'ai_chili', name: '小辣椒', style: 'bold', frame: 'frame_neon' },
    { id: 'ai_kim', name: '金董', style: 'whale', frame: 'frame_gold' },
    { id: 'ai_zhe', name: '阿哲', style: 'cautious', frame: 'frame_default' },
    { id: 'ai_mimi', name: '咪咪', style: 'intuitive', frame: 'frame_default' }
  ];

  /* ---------------- Safe Storage ---------------- */
  const memStore = window.__sharedArcadeMemStore || (window.__sharedArcadeMemStore = new Map());
  function safeGet(key) {
    try {
      const v = window.localStorage.getItem(key);
      if (v !== null && v !== undefined) return v;
    } catch (e) {}
    return memStore.has(key) ? memStore.get(key) : null;
  }
  function safeSet(key, val) {
    const s = String(val);
    memStore.set(key, s);
    try {
      window.localStorage.setItem(key, s);
    } catch (e) {}
  }

  function randomId(prefix = 'dg') {
    return `${prefix}_${Math.random().toString(36).slice(2, 9)}${Date.now().toString(36).slice(-4)}`;
  }

  function nowHHMM() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ---------------- Web Audio SFX ---------------- */
  const SoundFX = {
    ctx: null,
    muted: false,
    ensure() {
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
    tone(freq, dur = 0.1, type = 'sine', gainVal = 0.12, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(gainVal, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + dur + 0.02);
      } catch (e) {}
    },
    card() {
      this.tone(420, 0.06, 'triangle', 0.09, 0);
      this.tone(680, 0.05, 'sine', 0.06, 0.03);
    },
    chip() {
      this.tone(1280, 0.06, 'sine', 0.08, 0);
      this.tone(1760, 0.07, 'sine', 0.06, 0.04);
    },
    pop() {
      this.tone(580, 0.06, 'sine', 0.06, 0);
    },
    win(isBig = false) {
      this.tone(523.25, 0.11, 'triangle', 0.14, 0);
      this.tone(659.25, 0.11, 'triangle', 0.14, 0.09);
      this.tone(783.99, 0.16, 'triangle', 0.15, 0.18);
      if (isBig) {
        this.tone(1046.5, 0.28, 'triangle', 0.18, 0.28);
      }
    },
    lose() {
      this.tone(330, 0.12, 'sawtooth', 0.08, 0);
      this.tone(245, 0.18, 'sawtooth', 0.08, 0.1);
    },
    crash() {
      this.tone(135, 0.32, 'sawtooth', 0.2, 0);
      this.tone(88, 0.38, 'square', 0.16, 0.05);
      try {
        if (navigator.vibrate) navigator.vibrate([70, 35, 120]);
      } catch (e) {}
    }
  };

  /* ---------------- Profile & Cloud Wallet ---------------- */
  const profile = {
    deviceId: '',
    towerPlayerId: '',
    isAuthenticated: false,
    nickname: '旅人訪客',
    coins: 500,
    equippedFrame: 'frame_default',
    ownedItems: ['frame_default'],
    friends: [],
    lastClaimDate: '',
    logs: [],
    hubUrl: '../'
  };

  const CloudBridge = {
    db: null,
    fsMod: null,
    authInst: null,
    authMod: null,
    unsubscribePlayer: null,
    presenceTimer: null,
    pendingWrites: 0,
    cloudFailed: false,

    normalizeId(raw) {
      return String(raw || '').trim().toLowerCase();
    },
    isValidId(id) {
      return /^[a-z0-9][a-z0-9_-]{1,19}$/.test(id);
    },
    toEmail(id) {
      return `${this.normalizeId(id)}@${TOWER_AUTH_DOMAIN}`;
    },
    fromEmail(email) {
      if (!email || typeof email !== 'string') return '';
      const i = email.indexOf('@');
      return i > 0 ? email.slice(0, i).toLowerCase() : email.toLowerCase();
    },
    guestId() {
      let gid = safeGet('tower_guest_id');
      if (!gid) {
        gid = `guest_${Math.random().toString(36).slice(2, 6)}`;
        safeSet('tower_guest_id', gid);
      }
      return gid;
    },
    mirrorKey() {
      return profile.isAuthenticated && profile.towerPlayerId
        ? `tower_player_${profile.towerPlayerId}`
        : `tower_guest_wallet_${this.guestId()}`;
    },
    loadDeviceMeta() {
      try {
        const raw = safeGet(DEVICE_META_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.deviceId) return parsed;
        }
      } catch (e) {}
      return { deviceId: randomId('dev'), muted: false };
    },
    saveDeviceMeta() {
      safeSet(DEVICE_META_KEY, JSON.stringify({
        deviceId: profile.deviceId,
        muted: Boolean(SoundFX.muted)
      }));
    },
    loadLocalMirror() {
      let saved = null;
      try {
        const raw = safeGet(this.mirrorKey());
        if (raw) saved = JSON.parse(raw);
      } catch (e) {}

      const fallbackNick = profile.isAuthenticated
        ? (profile.towerPlayerId || '玩家')
        : '旅人訪客';

      if (saved && typeof saved === 'object') {
        profile.coins = Number.isFinite(Number(saved.coins)) ? Math.max(0, Math.round(Number(saved.coins))) : 500;
        profile.nickname = (String(saved.nickname || '').trim() || fallbackNick).slice(0, 12);
        profile.equippedFrame = saved.equippedFrame || 'frame_default';
        profile.ownedItems = Array.isArray(saved.ownedItems) ? saved.ownedItems : ['frame_default'];
        profile.friends = Array.isArray(saved.friends) ? saved.friends : [];
        profile.lastClaimDate = saved.lastClaimDate || '';
        profile.logs = Array.isArray(saved.logs) ? saved.logs.slice(0, 30) : [];
      } else {
        profile.coins = 500;
        profile.nickname = fallbackNick.slice(0, 12);
        profile.equippedFrame = 'frame_default';
        profile.ownedItems = ['frame_default'];
        profile.friends = [];
        profile.lastClaimDate = '';
        profile.logs = [{ floor: '3F', reason: '初始遊戲金幣', delta: 500, time: nowHHMM() }];
        this.saveLocalMirror();
      }
      renderTopBar();
    },
    saveLocalMirror() {
      safeSet(this.mirrorKey(), JSON.stringify({
        nickname: profile.nickname,
        coins: profile.coins,
        equippedFrame: profile.equippedFrame,
        ownedItems: profile.ownedItems,
        friends: profile.friends,
        lastClaimDate: profile.lastClaimDate,
        logs: profile.logs.slice(0, 30)
      }));
    },
    notifyParentProfileSync() {
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: 'TOWER_CHILD_PROFILE_SYNC',
            nickname: profile.nickname,
            fromAuth: Boolean(profile.isAuthenticated),
            expectedPlayerId: profile.towerPlayerId || ''
          }, '*');
        }
      } catch (e) {}
    },
    applyHubSessionSnapshot(snap) {
      if (!snap || typeof snap !== 'object') return;
      if (snap.guestId && typeof snap.guestId === 'string') {
        safeSet('tower_guest_id', snap.guestId);
      }
      const authed = Boolean(snap.isAuthenticated && snap.playerId);
      const pid = authed ? this.normalizeId(snap.playerId) : '';
      this.hasParentAuthSnapshot = authed && Boolean(pid);
      profile.isAuthenticated = authed;
      profile.towerPlayerId = pid;
      safeSet('tower_active_auth_id', pid);

      const pd = snap.playerData;
      if (pd && typeof pd === 'object') {
        if (this.pendingWrites === 0 && tableState.phase !== 'playing' && Number.isFinite(Number(pd.coins))) {
          profile.coins = Math.max(0, Math.round(Number(pd.coins)));
        }
        if (pd.nickname && typeof pd.nickname === 'string') {
          profile.nickname = pd.nickname.trim().slice(0, 12) || (pid || '旅人訪客');
        }
        profile.equippedFrame = pd.equippedFrame || 'frame_default';
        profile.ownedItems = Array.isArray(pd.ownedItems) ? pd.ownedItems : ['frame_default'];
        profile.friends = Array.isArray(pd.friends) ? pd.friends : [];
        profile.lastClaimDate = pd.lastClaimDate || '';
        if (this.pendingWrites === 0 && Array.isArray(pd.logs)) {
          profile.logs = pd.logs.slice(0, 30);
        }
        this.saveLocalMirror();
      } else {
        this.loadLocalMirror();
      }
      renderTopBar();
      syncMySeatProfile();
    },
    mutateCoins(delta, reason) {
      if (!Number.isFinite(delta) || delta === 0) return;
      const prevCoins = Math.max(0, Math.round(Number(profile.coins) || 0));
      const nextCoins = Math.max(0, Math.round(prevCoins + delta));
      const appliedDelta = nextCoins - prevCoins;
      if (appliedDelta === 0) return;

      profile.coins = nextCoins;
      const entry = { floor: '3F', reason, delta: appliedDelta, time: nowHHMM() };
      profile.logs = [entry, ...(profile.logs || [])].slice(0, 30);
      this.saveLocalMirror();
      const willWriteCloud = Boolean(profile.isAuthenticated && profile.towerPlayerId && this.db && this.fsMod && !this.cloudFailed && !window.__disableTowerCloudSync);
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({
            type: 'TOWER_SYNC_COINS',
            delta: appliedDelta,
            coins: nextCoins,
            floor: '3F',
            reason: reason || '射龍門結算',
            fromAuth: Boolean(profile.isAuthenticated),
            expectedPlayerId: profile.towerPlayerId || '',
            skipCloudWrite: willWriteCloud
          }, '*');
        }
      } catch (e) {}
      renderTopBar(true);

      if (willWriteCloud) {
        const ref = this.fsMod.doc(this.db, 'players', profile.towerPlayerId);
        this.pendingWrites++;
        this.fsMod.updateDoc(ref, {
          coins: nextCoins === 0 ? 0 : this.fsMod.increment(appliedDelta),
          logs: profile.logs
        }).catch(() => {}).finally(() => {
          this.pendingWrites = Math.max(0, this.pendingWrites - 1);
        });
      }
    },
    async init() {
      const meta = this.loadDeviceMeta();
      profile.deviceId = meta.deviceId;
      SoundFX.muted = Boolean(meta.muted);
      this.saveDeviceMeta();

      try {
        const params = new URLSearchParams(window.location.search);
        const qHub = (params.get('hub') || '').trim();
        if (qHub) sessionStorage.setItem('arcade_hub_url', qHub);
        profile.hubUrl = sessionStorage.getItem('arcade_hub_url') || '../';
      } catch (e) {}

      // 0ms 即時讀取大廳已登入帳號與錢包鏡像（免等待、不閃爍訪客狀態）
      const activeHubAuthId = this.normalizeId(safeGet('tower_active_auth_id') || safeGet(MOCK_SESSION_KEY));
      if (activeHubAuthId && this.isValidId(activeHubAuthId)) {
        profile.isAuthenticated = true;
        profile.towerPlayerId = activeHubAuthId;
      }

      this.loadLocalMirror();
      updateSoundButton();

      // 若內嵌於鬼島群島 iframe 中，主動向母視窗請求最新即時資料快照
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_REQUEST_SESSION' }, '*');
        }
      } catch (e) {}

      if (window.__disableTowerCloudSync) {
        if (profile.isAuthenticated) {
          this.startPresenceHeartbeat();
        }
        return;
      }

      try {
        const [appMod, authMod, fsMod] = await Promise.all([
          import('https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js'),
          import('https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js'),
          import('https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js')
        ]);
        const app = appMod.getApps().length ? appMod.getApps()[0] : appMod.initializeApp(TOWER_FIREBASE_CONFIG);
        this.authInst = authMod.getAuth(app);
        try {
          await authMod.setPersistence(this.authInst, authMod.browserLocalPersistence);
        } catch (e) {}
        this.authMod = authMod;
        this.db = fsMod.getFirestore(app);
        this.fsMod = fsMod;

        authMod.onAuthStateChanged(this.authInst, (user) => {
          if (this.unsubscribePlayer) {
            try { this.unsubscribePlayer(); } catch (e) {}
            this.unsubscribePlayer = null;
          }
          const accId = user ? this.fromEmail(user.email) : '';
          if (user && accId) {
            profile.isAuthenticated = true;
            profile.towerPlayerId = accId;
            safeSet('tower_active_auth_id', accId);
            this.loadLocalMirror();
            this.subscribePlayerDoc();
            this.startPresenceHeartbeat();
          } else if (this.hasParentAuthSnapshot && profile.isAuthenticated && profile.towerPlayerId) {
            this.loadLocalMirror();
            renderTopBar();
          } else {
            profile.isAuthenticated = false;
            profile.towerPlayerId = '';
            safeSet('tower_active_auth_id', '');
            this.stopPresenceHeartbeat();
            this.loadLocalMirror();
          }
          syncMySeatProfile();
        });
      } catch (err) {
        this.cloudFailed = true;
      }
    },
    subscribePlayerDoc() {
      if (!profile.isAuthenticated || !profile.towerPlayerId || !this.db || !this.fsMod) return;
      const pid = profile.towerPlayerId;
      const ref = this.fsMod.doc(this.db, 'players', pid);
      this.unsubscribePlayer = this.fsMod.onSnapshot(ref, async (snap) => {
        if (!profile.isAuthenticated || profile.towerPlayerId !== pid) return;
        if (snap.exists()) {
          const data = snap.data() || {};
          const rawCoins = Number(data.coins);
          if (Number.isFinite(rawCoins) && rawCoins < 0) {
            profile.coins = 0;
            this.fsMod.updateDoc(ref, { coins: 0 }).catch(() => {});
          } else if (this.pendingWrites === 0 && Number.isFinite(rawCoins)) {
            profile.coins = Math.max(0, Math.round(rawCoins));
          }
          if (data.nickname && typeof data.nickname === 'string') {
            profile.nickname = data.nickname.trim().slice(0, 12) || pid;
          }
          profile.equippedFrame = data.equippedFrame || 'frame_default';
          profile.ownedItems = Array.isArray(data.ownedItems) ? data.ownedItems : ['frame_default'];
          profile.friends = Array.isArray(data.friends) ? data.friends : [];
          profile.lastClaimDate = data.lastClaimDate || '';
          if (this.pendingWrites === 0 && Array.isArray(data.logs)) {
            profile.logs = data.logs.slice(0, 30);
          }
          this.saveLocalMirror();
          renderTopBar();
          syncMySeatProfile();
          this.syncPresence();
        } else {
          const initDoc = {
            nickname: profile.nickname || pid,
            coins: profile.coins,
            equippedFrame: profile.equippedFrame || 'frame_default',
            ownedItems: profile.ownedItems || ['frame_default'],
            friends: [],
            lastClaimDate: '',
            logs: profile.logs.length ? profile.logs : [{ floor: '3F', reason: '建立雲端玩家帳號', delta: profile.coins, time: nowHHMM() }]
          };
          try { await this.fsMod.setDoc(ref, initDoc); } catch (e) {}
          this.syncPresence();
        }
      }, () => {});
    },
    startPresenceHeartbeat() {
      this.stopPresenceHeartbeat();
      this.syncPresence();
      this.presenceTimer = setInterval(() => {
        if (profile.isAuthenticated && document.visibilityState !== 'hidden') {
          this.syncPresence();
        }
      }, 35000);
    },
    stopPresenceHeartbeat() {
      if (this.presenceTimer) {
        clearInterval(this.presenceTimer);
        this.presenceTimer = null;
      }
    },
    async syncPresence() {
      if (!profile.isAuthenticated || !profile.towerPlayerId) return;
      const pid = profile.towerPlayerId;
      const inOnlineRoom = Boolean(net.mode === 'online' && net.roomCode);
      const isStealth = Boolean(profile.stealthMode || safeGet('tower_stealth_mode_v1') === '1');
      const isPlaying = Boolean(tableState.phase === 'playing');
      const status = isStealth ? 'offline' : (isPlaying ? 'playing' : (inOnlineRoom ? 'waiting' : 'lobby'));
      const payload = {
        accountId: pid,
        nickname: profile.nickname || pid,
        equippedFrame: profile.equippedFrame || 'frame_default',
        presence: isStealth
          ? {
              floor: '',
              gameName: '',
              status: 'offline',
              roomCode: '',
              entryFee: 0,
              updatedAt: 0
            }
          : {
              floor: '3F',
              gameName: '射龍門',
              status,
              roomCode: inOnlineRoom && status === 'waiting' ? String(net.roomCode) : '',
              entryFee: (inOnlineRoom || isPlaying) ? tableState.ante : 0,
              updatedAt: Date.now()
            }
      };

      if (window.__disableTowerCloudSync || !this.db || !this.fsMod || this.cloudFailed) {
        try {
          const map = JSON.parse(safeGet(MOCK_PROFILES_KEY) || '{}');
          map[pid] = { ...(map[pid] || {}), ...payload };
          safeSet(MOCK_PROFILES_KEY, JSON.stringify(map));
        } catch (e) {}
        return;
      }
      try {
        await this.fsMod.setDoc(this.fsMod.doc(this.db, 'publicProfiles', pid), payload, { merge: true });
      } catch (e) {}
    },
    async fetchFriends() {
      const fids = Array.isArray(profile.friends) ? [...new Set(profile.friends)] : [];
      if (!fids.length) return [];
      if (window.__disableTowerCloudSync || !this.db || !this.fsMod || this.cloudFailed) {
        let map = {};
        try { map = JSON.parse(safeGet(MOCK_PROFILES_KEY) || '{}'); } catch (e) {}
        return fids.map((fid) => map[fid] || { accountId: fid, nickname: fid, presence: null });
      }
      return Promise.all(fids.map(async (fid) => {
        try {
          const snap = await this.fsMod.getDoc(this.fsMod.doc(this.db, 'publicProfiles', fid));
          return snap.exists() ? { accountId: fid, ...(snap.data() || {}) } : { accountId: fid, nickname: fid, presence: null };
        } catch (e) {
          return { accountId: fid, nickname: fid, presence: null };
        }
      }));
    },
    async sendRoomInvite(friendId) {
      const cleanFid = this.normalizeId(friendId);
      const pid = profile.towerPlayerId;
      if (!profile.isAuthenticated || !pid || !cleanFid || !net.roomCode) return false;
      const payload = {
        type: 'game_invite',
        fromId: pid,
        fromNick: profile.nickname || pid,
        floor: '3F',
        gameName: '射龍門',
        roomCode: String(net.roomCode),
        entryFee: tableState.ante,
        createdAt: Date.now()
      };
      if (window.__disableTowerCloudSync || !this.db || !this.fsMod || this.cloudFailed) {
        let all = {};
        try { all = JSON.parse(safeGet(MOCK_INBOX_KEY) || '{}'); } catch (e) {}
        if (!all[cleanFid]) all[cleanFid] = {};
        all[cleanFid][`inv_${pid}`] = payload;
        safeSet(MOCK_INBOX_KEY, JSON.stringify(all));
        return true;
      }
      await this.fsMod.setDoc(this.fsMod.doc(this.db, 'socialInbox', cleanFid, 'items', `inv_${pid}`), payload);
      return true;
    }
  };

  /* ---------------- Game & Network State ---------------- */
  let lobbyConfig = {
    soloSeats: 8,
    ante: 10
  };

  function loadAppliedTxIds() {
    try {
      const raw = safeGet(APPLIED_TX_KEY);
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) {
          return new Set(arr.filter((x) => typeof x === 'string' && x).slice(-250));
        }
      }
    } catch (e) {}
    return new Set();
  }

  const net = {
    mode: 'idle', // 'idle' | 'solo' | 'online'
    isHost: false,
    roomCode: '',
    peer: null,
    hostConn: null,
    guestConns: new Map(), // deviceId -> PeerJS DataConnection
    bc: null,
    seenMsgIds: new Set(),
    appliedTxIds: loadAppliedTxIds()
  };

  function markTxApplied(txId) {
    if (!txId || net.appliedTxIds.has(txId)) return;
    net.appliedTxIds.add(txId);
    if (net.appliedTxIds.size > 250) {
      net.appliedTxIds = new Set(Array.from(net.appliedTxIds).slice(-200));
    }
    try {
      safeSet(APPLIED_TX_KEY, JSON.stringify(Array.from(net.appliedTxIds)));
    } catch (e) {}
  }

  const tableState = {
    phase: 'lobby', // 'lobby' | 'waiting' | 'playing'
    ante: 10,
    pot: 0,
    shoeCount: 52,
    players: [], // { seatId, deviceId, name, coins, frame, isAi, aiStyle, isHost, lastTag, lastTagKind, bubbleText, bubbleTs }
    turnIdx: 0,
    turnDeadline: 0,
    gateStage: 'idle', // 'dealing' | 'consecutive' | 'normal' | 'pair' | 'resolved'
    cardLeft: null,
    cardRight: null,
    cardCenter: null,
    centerMode: 'hidden', // 'hidden' | 'shot' | 'peek'
    outcomeText: '',
    outcomeKind: '', // 'win' | 'bigwin' | 'lose' | 'crash' | 'pass' | 'free'
    roundSeq: 0,
    txList: []
  };

  // Host-only deck & timers
  let hostShoe = [];
  let hostTurnTimer = null;
  let hostAdvanceTimer = null;
  let hostAiTimer = null;
  let txCounter = 0;
  let uiTickInterval = null;
  let currentSliderBet = 10;
  let lastAnimatedRoundSeq = -1;

  /* ---------------- Deck Helpers (Host) ---------------- */
  function createShuffledShoe() {
    const cards = [];
    for (const s of SUITS) {
      for (let r = 1; r <= 13; r++) {
        cards.push({ rank: r, suit: s.code, symbol: s.symbol, color: s.color });
      }
    }
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
  }

  function drawCardFromShoe() {
    if (hostShoe.length === 0) {
      hostShoe = createShuffledShoe();
    }
    const c = hostShoe.pop();
    tableState.shoeCount = hostShoe.length;
    return c;
  }

  /* ---------------- UI Toast & Modals ---------------- */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('dgToast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function switchView(viewId) {
    ['view-lobby', 'view-waiting', 'view-table'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.classList.toggle('active', id === viewId);
    });
    const backBtn = document.getElementById('btnExitToHub');
    if (backBtn) {
      if (viewId === 'view-waiting') backBtn.textContent = '🚪 離開房間';
      else if (viewId === 'view-table') backBtn.textContent = '🚪 離島結算';
      else backBtn.textContent = '🏕️ 營地';
    }
  }

  function renderTopBar(bump = false) {
    const coinEl = document.getElementById('topCoinValue');
    const modalCoinEl = document.getElementById('modalCoinBalance');
    const nameEl = document.getElementById('topPlayerName');
    const iconEl = document.getElementById('topAuthIcon');
    const pillEl = document.getElementById('accountPillBtn');

    if (coinEl) coinEl.textContent = String(profile.coins);
    if (modalCoinEl) modalCoinEl.textContent = String(profile.coins);
    if (nameEl) nameEl.textContent = profile.nickname || '旅人訪客';
    if (iconEl) iconEl.textContent = profile.isAuthenticated ? '🔐' : '👤';

    if (pillEl) {
      pillEl.classList.remove('frame-gold', 'frame-neon');
      if (profile.equippedFrame === 'frame_gold') pillEl.classList.add('frame-gold');
      if (profile.equippedFrame === 'frame_neon') pillEl.classList.add('frame-neon');
      if (bump) {
        pillEl.classList.remove('bump');
        void pillEl.offsetWidth;
        pillEl.classList.add('bump');
      }
    }

    const authStatus = document.getElementById('modalAuthStatus');
    const guestSec = document.getElementById('authGuestSection');
    const loggedSec = document.getElementById('authLoggedSection');
    const loggedId = document.getElementById('dgLoggedIdText');
    const logsBox = document.getElementById('dgWalletLogsList');
    if (authStatus) {
      authStatus.textContent = profile.isAuthenticated
        ? `🔐 已同步群島帳號 (${profile.towerPlayerId})`
        : '👤 已同步群島訪客錢包';
    }
    if (guestSec) guestSec.style.display = profile.isAuthenticated ? 'none' : 'flex';
    if (loggedSec) loggedSec.style.display = profile.isAuthenticated ? 'flex' : 'none';
    if (loggedId) loggedId.textContent = profile.towerPlayerId;
    if (logsBox) {
      const list = Array.isArray(profile.logs) ? profile.logs.slice(0, 12) : [];
      logsBox.innerHTML = list.length
        ? list.map((item) => {
            const d = Number(item.delta) || 0;
            const dStr = d > 0 ? `+${d}` : String(d);
            const col = d > 0 ? '#6ee7b7' : (d < 0 ? '#fda4af' : '#cbd5e1');
            const flMap = { '1F': '求生營地', '2F': '拉密島', '3F': '射龍門', '4F': '數獨古島' };
            const flLabel = flMap[item.floor] || '射龍門';
            return `<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:5px 7px;border-radius:7px;background:rgba(0,0,0,0.24);">
              <span style="word-break:break-word;line-height:1.35;">[${escapeHtml(flLabel)}] ${escapeHtml(item.reason || '')}</span>
              <strong style="color:${col};flex-shrink:0;">${escapeHtml(dStr)} 幣</strong>
            </div>`;
          }).join('')
        : '<div style="color:var(--text-muted);">尚無收支紀錄</div>';
    }
  }

  function updateSoundButton() {
    const btn = document.getElementById('btnToggleSound');
    if (btn) btn.textContent = SoundFX.muted ? '🔇' : '🔊';
  }

  /* ---------------- Networking Transport ---------------- */
  function clearHostTimers() {
    if (hostTurnTimer) { clearTimeout(hostTurnTimer); hostTurnTimer = null; }
    if (hostAdvanceTimer) { clearTimeout(hostAdvanceTimer); hostAdvanceTimer = null; }
    if (hostAiTimer) { clearTimeout(hostAiTimer); hostAiTimer = null; }
  }

  function teardownNetwork() {
    clearHostTimers();
    if (net.bc) {
      try { net.bc.close(); } catch (e) {}
      net.bc = null;
    }
    if (net.hostConn) {
      try { net.hostConn.close(); } catch (e) {}
      net.hostConn = null;
    }
    net.guestConns.forEach((c) => {
      try { c.close(); } catch (e) {}
    });
    net.guestConns.clear();
    if (net.peer) {
      try { net.peer.destroy(); } catch (e) {}
      net.peer = null;
    }
    net.mode = 'idle';
    net.isHost = false;
    net.roomCode = '';
    tableState.phase = 'lobby';
    tableState.players = [];
    tableState.txList = [];
    CloudBridge.syncPresence();
  }

  function notifyLeaveBeforeTeardown() {
    net.intentionalLeave = true;
    if (net.mode === 'online') {
      if (net.isHost) {
        broadcastFromHost('HOST_CLOSED');
      } else {
        sendToHost('LEAVE_NOTICE', {});
      }
    }
    teardownNetwork();
  }

  function purgeDeviceTxFromLedger(deviceId) {
    if (!deviceId || !Array.isArray(tableState.txList)) return;
    tableState.txList = tableState.txList.filter((t) => t && t.deviceId !== deviceId);
  }

  function recordAndApplyLedgerTx(targetDeviceId, delta, reason) {
    if (!delta) return;
    txCounter += 1;
    const seat = tableState.players.find((p) => p.deviceId === targetDeviceId);
    const tx = {
      txId: `tx_${Date.now()}_${txCounter}_${Math.random().toString(36).slice(2, 6)}`,
      deviceId: targetDeviceId,
      seatId: seat ? seat.seatId : '',
      createdAt: Date.now(),
      delta,
      reason
    };
    tableState.txList = [...(tableState.txList || []).slice(-22), tx];
    processIncomingTxList(tableState.txList);
  }

  function processIncomingTxList(list) {
    if (!Array.isArray(list)) return;
    // 候島區與大廳階段絕不執行扣款／派彩，僅標記 txId 已讀防止歷史帳務重播
    if (tableState.phase !== 'playing') {
      for (const tx of list) {
        if (tx && tx.txId) markTxApplied(tx.txId);
      }
      return;
    }
    const mySeat = tableState.players.find((p) => p.deviceId === profile.deviceId);
    for (const tx of list) {
      if (!tx || !tx.txId || net.appliedTxIds.has(tx.txId)) continue;
      markTxApplied(tx.txId);
      if (tx.deviceId !== profile.deviceId) continue;
      if (!mySeat) continue;
      if (tx.seatId && mySeat.seatId && tx.seatId !== mySeat.seatId) continue;
      CloudBridge.mutateCoins(tx.delta, tx.reason);
    }
  }

  function makePacket(type, payload = {}) {
    return {
      msgId: randomId('m'),
      roomCode: net.roomCode,
      fromDeviceId: profile.deviceId,
      type,
      payload
    };
  }

  function broadcastFromHost(type = 'STATE_SYNC', extra = {}) {
    if (!net.isHost) return;
    const pkt = makePacket(type, {
      state: serializeTableState(),
      ...extra
    });
    net.seenMsgIds.add(pkt.msgId);
    if (net.bc) {
      try { net.bc.postMessage(pkt); } catch (e) {}
    }
    net.guestConns.forEach((conn) => {
      try {
        if (conn && conn.open) conn.send(pkt);
      } catch (e) {}
    });
  }

  function sendToHost(type, payload = {}) {
    if (net.isHost) {
      handleHostReceive(profile.deviceId, type, payload);
      return;
    }
    const pkt = makePacket(type, payload);
    net.seenMsgIds.add(pkt.msgId);
    if (net.hostConn && net.hostConn.open) {
      try { net.hostConn.send(pkt); } catch (e) {}
    }
    if (net.bc) {
      try { net.bc.postMessage(pkt); } catch (e) {}
    }
  }

  function serializeTableState() {
    return {
      phase: tableState.phase,
      ante: tableState.ante,
      pot: tableState.pot,
      shoeCount: tableState.shoeCount,
      players: tableState.players,
      turnIdx: tableState.turnIdx,
      turnDeadline: tableState.turnDeadline,
      gateStage: tableState.gateStage,
      cardLeft: tableState.cardLeft,
      cardRight: tableState.cardRight,
      cardCenter: tableState.cardCenter,
      centerMode: tableState.centerMode,
      outcomeText: tableState.outcomeText,
      outcomeKind: tableState.outcomeKind,
      roundSeq: tableState.roundSeq,
      txList: tableState.txList
    };
  }

  function applyRemoteState(s) {
    if (!s || typeof s !== 'object') return;
    const prevPhase = tableState.phase;
    Object.assign(tableState, s);
    processIncomingTxList(s.txList);

    if (tableState.phase === 'waiting') {
      if (prevPhase !== 'waiting') switchView('view-waiting');
      renderWaitingRoom();
    } else if (tableState.phase === 'playing') {
      if (prevPhase !== 'playing') {
        if (window.__dgSessionStartCoins == null) window.__dgSessionStartCoins = Number(profile.coins || 0);
        switchView('view-table');
        CloudBridge.syncPresence();
      }
      renderTable();
    }
  }

  function showDgLeaveSettleModal() {
    if (window.__dgSessionStartCoins == null) return;
    const startCoins = Math.round(Number(window.__dgSessionStartCoins));
    const endCoins = Math.round(Number(profile.coins || 0));
    const net = endCoins - startCoins;
    window.__dgSessionStartCoins = null;
    const netEl = document.getElementById('dgLeaveSettleNet');
    const msgEl = document.getElementById('dgLeaveSettleMsg');
    const startEl = document.getElementById('dgLeaveSettleStart');
    const endEl = document.getElementById('dgLeaveSettleEnd');
    if (netEl) {
      netEl.textContent = `${net > 0 ? '+' : ''}${net.toLocaleString()} 🪙`;
      netEl.style.color = net > 0 ? '#4ade80' : net < 0 ? '#f87171' : '#fbbf24';
    }
    if (msgEl) {
      msgEl.textContent = net > 0
        ? `🎉 本桌淨賺 ${net.toLocaleString()} 幣！`
        : net < 0
          ? `💸 本桌淨賠 ${Math.abs(net).toLocaleString()} 幣`
          : '🤝 本桌不賺不賠';
    }
    if (startEl) startEl.textContent = `${startCoins.toLocaleString()} 🪙`;
    if (endEl) endEl.textContent = `${endCoins.toLocaleString()} 🪙`;
    document.getElementById('dgLeaveSettleModal')?.classList.add('open');
  }

  function attachBroadcastChannel(code) {
    if (net.bc) {
      try { net.bc.close(); } catch (e) {}
      net.bc = null;
    }
    if (typeof BroadcastChannel === 'undefined') return;
    try {
      const bc = new BroadcastChannel(`tower_dg_bc_${code}`);
      bc.onmessage = (ev) => {
        const pkt = ev && ev.data;
        if (!pkt || pkt.roomCode !== net.roomCode || !pkt.msgId) return;
        if (net.seenMsgIds.has(pkt.msgId)) return;
        net.seenMsgIds.add(pkt.msgId);

        if (net.isHost) {
          handleHostReceive(pkt.fromDeviceId, pkt.type, pkt.payload || {});
        } else {
          handleGuestReceive(pkt.type, pkt.payload || {});
        }
      };
      net.bc = bc;
    } catch (e) {}
  }

  function handleHostReceive(fromDeviceId, type, payload) {
    if (!net.isHost) return;
    if (type === 'JOIN_REQUEST') {
      let existing = tableState.players.find((p) => p.deviceId === fromDeviceId);
      if (!existing && tableState.players.length >= MAX_SEATS) {
        // If full, replace an AI seat if available!
        const aiIdx = tableState.players.findIndex((p) => p.isAi);
        if (aiIdx >= 0 && tableState.phase === 'waiting') {
          tableState.players.splice(aiIdx, 1);
        } else {
          broadcastFromHost('JOIN_REJECT', { targetDeviceId: fromDeviceId, reason: '雲端艙房座位已滿（8/8）' });
          return;
        }
      }
      if (!existing) {
        purgeDeviceTxFromLedger(fromDeviceId);
        existing = {
          seatId: randomId('seat'),
          deviceId: fromDeviceId,
          name: String(payload.name || '玩家').slice(0, 12),
          coins: Math.max(0, Math.round(Number(payload.coins) || 0)),
          frame: payload.frame || 'frame_default',
          isAi: false,
          aiStyle: '',
          isHost: false,
          lastTag: '',
          lastTagKind: '',
          bubbleText: '',
          bubbleTs: 0
        };
        tableState.players.push(existing);
        showToast(`👋 ${existing.name} 加入了雲端艙房！`);
      } else {
        existing.name = String(payload.name || existing.name).slice(0, 12);
        if (tableState.phase === 'waiting') {
          purgeDeviceTxFromLedger(fromDeviceId);
          const nextCoins = Number(payload.coins);
          if (Number.isFinite(nextCoins)) {
            existing.coins = Math.max(0, Math.round(nextCoins));
          }
        }
        existing.frame = payload.frame || existing.frame;
      }
      renderWaitingRoom();
      renderTable();
      broadcastFromHost('STATE_SYNC');
      return;
    }

    if (type === 'LEAVE_NOTICE') {
      purgeDeviceTxFromLedger(fromDeviceId);
      const idx = tableState.players.findIndex((p) => p.deviceId === fromDeviceId);
      if (idx >= 0) {
        const leaver = tableState.players[idx];
        showToast(`🚪 ${leaver.name} 離開了牌桌`);
        tableState.players.splice(idx, 1);
        if (tableState.phase === 'playing') {
          if (tableState.players.length < 2) {
            endTableToWaiting('人數不足 2 人，已返回候島區');
            return;
          }
          if (idx < tableState.turnIdx) {
            tableState.turnIdx = Math.max(0, tableState.turnIdx - 1);
          } else if (idx === tableState.turnIdx) {
            clearHostTimers();
            tableState.turnIdx = tableState.turnIdx % tableState.players.length;
            startNextTurn(true);
            return;
          }
        }
        renderWaitingRoom();
        renderTable();
        broadcastFromHost('STATE_SYNC');
      }
      return;
    }

    if (type === 'PLAYER_ACTION') {
      if (tableState.phase !== 'playing') return;
      const current = tableState.players[tableState.turnIdx];
      if (!current || current.deviceId !== fromDeviceId) return;
      executePlayerTurnAction(payload.action, Number(payload.bet) || tableState.ante);
      return;
    }

    if (type === 'CHAT_BUBBLE') {
      const seat = tableState.players.find((p) => p.deviceId === fromDeviceId);
      if (!seat) return;
      const text = String(payload.text || '').trim().slice(0, 36);
      if (!text) return;
      seat.bubbleText = text;
      seat.bubbleTs = Date.now();
      SoundFX.pop();
      renderWaitingRoom();
      renderTable();
      broadcastFromHost('BUBBLE_EVENT', { deviceId: fromDeviceId, text, ts: seat.bubbleTs });
    }
  }

  function handleGuestReceive(type, payload) {
    if (type === 'JOIN_REJECT' && payload.targetDeviceId === profile.deviceId) {
      showToast(`⚠️ ${payload.reason || '無法登入艙房'}`);
      teardownNetwork();
      switchView('view-lobby');
      return;
    }
    if (type === 'HOST_CLOSED') {
      showToast('🏮 房主已解散雲端艙房，金幣已即時結算保存');
      teardownNetwork();
      switchView('view-lobby');
      return;
    }
    if (type === 'BUBBLE_EVENT') {
      const seat = tableState.players.find((p) => p.deviceId === payload.deviceId);
      if (seat) {
        seat.bubbleText = payload.text;
        seat.bubbleTs = payload.ts || Date.now();
        SoundFX.pop();
        renderTable();
      }
      return;
    }
    if (payload && payload.state) {
      applyRemoteState(payload.state);
    }
  }

  function syncMySeatProfile() {
    const me = tableState.players.find((p) => p.deviceId === profile.deviceId);
    if (!me) return;
    me.name = profile.nickname;
    me.frame = profile.equippedFrame;
    if (tableState.phase === 'waiting') {
      me.coins = profile.coins;
    }
    if (net.mode === 'online') {
      if (net.isHost) {
        renderWaitingRoom();
        broadcastFromHost('STATE_SYNC');
      } else {
        sendToHost('JOIN_REQUEST', {
          name: profile.nickname,
          coins: profile.coins,
          frame: profile.equippedFrame
        });
      }
    }
  }

  /* ---------------- Host Core Game Engine ---------------- */
  function createHostSelfSeat() {
    return {
      seatId: randomId('seat'),
      deviceId: profile.deviceId,
      name: profile.nickname,
      coins: profile.coins,
      frame: profile.equippedFrame,
      isAi: false,
      aiStyle: '',
      isHost: true,
      lastTag: '',
      lastTagKind: '',
      bubbleText: '',
      bubbleTs: 0
    };
  }

  function buildAiSeat() {
    const usedIds = new Set(tableState.players.map((p) => p.deviceId));
    const candidate = AI_ROSTER.find((a) => !usedIds.has(a.id)) || {
      id: randomId('ai'),
      name: `賭客${tableState.players.length + 1}`,
      style: 'balanced',
      frame: 'frame_default'
    };
    const startCoins = Math.max(300, tableState.ante * 18);
    return {
      seatId: randomId('seat'),
      deviceId: candidate.id,
      name: candidate.name,
      coins: startCoins,
      frame: candidate.frame,
      isAi: true,
      aiStyle: candidate.style,
      isHost: false,
      lastTag: '',
      lastTagKind: '',
      bubbleText: '',
      bubbleTs: 0
    };
  }

  function collectTableAntes(reasonText = '開局投入底注') {
    let added = 0;
    for (const p of tableState.players) {
      if (p.isAi && p.coins < tableState.ante * 2) {
        p.coins += tableState.ante * 15;
        p.bubbleText = '🏧 補個籌碼再戰！';
        p.bubbleTs = Date.now();
      }
      if (p.coins >= tableState.ante) {
        p.coins -= tableState.ante;
        added += tableState.ante;
        if (!p.isAi) {
          recordAndApplyLedgerTx(p.deviceId, -tableState.ante, `射龍門${reasonText}`);
        }
      }
    }
    tableState.pot += added;
    SoundFX.chip();
  }

  function beginMatchOnHost() {
    if (!net.isHost) return;
    if (tableState.players.length < 2) {
      showToast('⚠️ 至少需要 2 位玩家（可點 +AI 賭客補位）才能開桌！');
      return;
    }
    const me = tableState.players.find((p) => p.deviceId === profile.deviceId);
    if (me) me.coins = profile.coins;
    if (me && me.coins < tableState.ante * 2) {
      showToast(`🪙 金幣不足 ${tableState.ante * 2} 幣，請調低底注或回求生營地領救濟金！`);
      return;
    }

    hostShoe = createShuffledShoe();
    tableState.shoeCount = hostShoe.length;
    tableState.pot = 0;
    tableState.txList = [];
    tableState.phase = 'playing';
    tableState.turnIdx = 0;
    tableState.roundSeq = 0;
    tableState.players.forEach((p) => {
      p.lastTag = '';
      p.lastTagKind = '';
    });

    window.__dgSessionStartCoins = Number(profile.coins || 0);
    collectTableAntes('開局底注');
    switchView('view-table');
    CloudBridge.syncPresence();
    startNextTurn(true);
  }

  function endTableToWaiting(msg) {
    clearHostTimers();
    if (msg) showToast(msg);
    if (net.mode === 'solo') {
      teardownNetwork();
      switchView('view-lobby');
      showDgLeaveSettleModal();
      return;
    }
    tableState.phase = 'waiting';
    tableState.txList = [];
    renderWaitingRoom();
    switchView('view-waiting');
    showDgLeaveSettleModal();
    CloudBridge.syncPresence();
    broadcastFromHost('STATE_SYNC');
  }

  function startNextTurn(keepCurrentIdx = false) {
    if (!net.isHost || tableState.phase !== 'playing') return;
    clearHostTimers();

    // Ensure AI bots stay solvent so 6-8 player party never dies
    tableState.players.forEach((p) => {
      if (p.isAi && p.coins < tableState.ante * 2) {
        p.coins += tableState.ante * 16;
        p.bubbleText = '🏧 領私房錢繼續拼！';
        p.bubbleTs = Date.now();
      }
    });

    // Refill pot if depleted
    if (tableState.pot < tableState.ante) {
      collectTableAntes('雲幣彩池見底補底注');
      showToast(`🪙 雲幣彩池見底！全員自動補 1 份底注 (+${tableState.ante})`);
    }

    const solventIndices = tableState.players
      .map((p, idx) => (p.coins >= tableState.ante ? idx : -1))
      .filter((idx) => idx >= 0);

    if (solventIndices.length < 2) {
      endTableToWaiting('場上可下注玩家不足 2 人，本桌結束');
      return;
    }

    let nextIdx = keepCurrentIdx ? tableState.turnIdx : (tableState.turnIdx + 1) % tableState.players.length;
    for (let step = 0; step < tableState.players.length; step++) {
      const probe = (nextIdx + step) % tableState.players.length;
      if (tableState.players[probe].coins >= tableState.ante) {
        nextIdx = probe;
        break;
      }
    }
    tableState.turnIdx = nextIdx;

    // Reshuffle shoe if fewer than 3 cards remain
    if (hostShoe.length < 3) {
      hostShoe = createShuffledShoe();
      tableState.shoeCount = hostShoe.length;
      showToast('🂠 符文牌匣已重新洗牌（52 張）');
    }

    const rawA = drawCardFromShoe();
    const rawB = drawCardFromShoe();
    const [leftC, rightC] = rawA.rank <= rawB.rank ? [rawA, rawB] : [rawB, rawA];

    tableState.cardLeft = leftC;
    tableState.cardRight = rightC;
    tableState.cardCenter = null;
    tableState.centerMode = 'hidden';
    tableState.roundSeq += 1;
    tableState.outcomeText = '';
    tableState.outcomeKind = '';

    const diff = rightC.rank - leftC.rank;
    const shooter = tableState.players[tableState.turnIdx];
    SoundFX.card();

    if (diff === 1) {
      // Consecutive ranks -> Free auto skip!
      tableState.gateStage = 'consecutive';
      tableState.turnDeadline = 0;
      tableState.outcomeText = `🚫 ${RANK_LABELS[leftC.rank]}–${RANK_LABELS[rightC.rank]} 連號無門！免費跳過`;
      tableState.outcomeKind = 'free';
      shooter.lastTag = '連號免扣';
      shooter.lastTagKind = 'pass';

      renderTable();
      broadcastFromHost('STATE_SYNC');

      hostAdvanceTimer = setTimeout(() => {
        startNextTurn(false);
      }, 1750);
      return;
    }

    tableState.gateStage = diff === 0 ? 'pair' : 'normal';
    tableState.turnDeadline = Date.now() + TURN_DURATION_MS;

    // Occasional AI spectator hype when wide gate (A-K / A-Q) or pair appears!
    maybeTriggerAiCrowdHype(leftC, rightC, shooter);

    renderTable();
    broadcastFromHost('STATE_SYNC');

    if (shooter.isAi) {
      const thinkMs = 1150 + Math.floor(Math.random() * 1100);
      hostAiTimer = setTimeout(() => {
        runAiDecision(shooter, leftC, rightC);
      }, thinkMs);
    } else {
      hostTurnTimer = setTimeout(() => {
        executePlayerTurnAction('pass', tableState.ante, true);
      }, TURN_DURATION_MS + 250);
    }
  }

  function maybeTriggerAiCrowdHype(leftC, rightC, shooter) {
    const aiWatchers = tableState.players.filter((p) => p.isAi && p.seatId !== shooter.seatId);
    if (!aiWatchers.length || Math.random() > 0.42) return;
    const watcher = aiWatchers[Math.floor(Math.random() * aiWatchers.length)];
    const spread = rightC.rank - leftC.rank - 1;
    let line = '';
    if (leftC.rank === rightC.rank) {
      line = '⚡ 對子門！敢不敢拼大小？';
    } else if (spread >= 10) {
      line = '🐉 天門大開！這把不梭哈說不過去！';
    } else if (spread <= 2) {
      line = '🫣 這門縫超窄，小心撞柱啊！';
    } else if (tableState.pot >= tableState.ante * 10) {
      line = '🔥 雲幣彩池超肥，清池就看這把！';
    }
    if (line) {
      watcher.bubbleText = line;
      watcher.bubbleTs = Date.now();
    }
  }

  function getMaxSafeBetForPlayer(player, gateStage) {
    const divisor = gateStage === 'pair' ? 3 : 2;
    const maxByWallet = Math.floor(player.coins / divisor);
    return Math.max(0, Math.min(tableState.pot, maxByWallet));
  }

  function runAiDecision(ai, leftC, rightC) {
    if (!net.isHost || tableState.phase !== 'playing') return;
    const stage = tableState.gateStage;
    const maxBet = getMaxSafeBetForPlayer(ai, stage);

    if (maxBet < 1) {
      executePlayerTurnAction('pass', tableState.ante);
      return;
    }

    if (stage === 'pair') {
      const r = leftC.rank;
      const distFromMid = Math.abs(r - 7);
      // If rank is 6, 7, 8, cautious/analytic AI passes; bold/aggressive still shoots!
      if (distFromMid <= 1 && (ai.aiStyle === 'cautious' || ai.aiStyle === 'analytic') && Math.random() < 0.72) {
        executePlayerTurnAction('pass', tableState.ante);
        return;
      }
      const dir = r <= 6 ? 'high' : (r >= 8 ? 'low' : (Math.random() < 0.5 ? 'high' : 'low'));
      const ratio = distFromMid >= 4 ? 0.65 : 0.3;
      const bet = clampBet(Math.round(maxBet * ratio), maxBet);
      executePlayerTurnAction(dir, bet);
      return;
    }

    // Normal gate: spread = number of winning ranks strictly between left and right
    const spread = rightC.rank - leftC.rank - 1; // 1..11
    const style = ai.aiStyle;

    let passThreshold = 3; // pass if spread <= threshold
    if (style === 'aggressive' || style === 'whale') passThreshold = 1;
    else if (style === 'bold' || style === 'intuitive') passThreshold = 2;
    else if (style === 'cautious') passThreshold = 4;
    else if (style === 'analytic') passThreshold = 4;

    if (spread <= passThreshold && Math.random() < 0.84) {
      executePlayerTurnAction('pass', tableState.ante);
      return;
    }

    let bet = tableState.ante;
    if (spread >= 9) {
      bet = maxBet;
    } else if (spread >= 7) {
      bet = style === 'aggressive' || style === 'whale' ? maxBet : Math.round(maxBet * 0.65);
    } else if (spread >= 5) {
      bet = style === 'aggressive' ? Math.round(maxBet * 0.6) : Math.round(maxBet * 0.35);
    } else {
      bet = Math.min(maxBet, tableState.ante * 2);
    }
    executePlayerTurnAction('shoot', clampBet(bet, maxBet));
  }

  function clampBet(rawBet, maxBet) {
    const minBet = Math.min(tableState.ante, maxBet);
    return Math.max(minBet, Math.min(maxBet, Math.round(rawBet)));
  }

  function executePlayerTurnAction(action, rawBet, isTimeout = false) {
    if (!net.isHost || tableState.phase !== 'playing') return;
    if (tableState.gateStage !== 'normal' && tableState.gateStage !== 'pair') return;
    clearHostTimers();

    const shooter = tableState.players[tableState.turnIdx];
    if (!shooter) return;

    const leftR = tableState.cardLeft.rank;
    const rightR = tableState.cardRight.rank;
    const prevStage = tableState.gateStage;
    tableState.gateStage = 'resolved';
    tableState.turnDeadline = 0;

    if (action === 'pass') {
      const passCost = Math.min(shooter.coins, tableState.ante);
      shooter.coins -= passCost;
      tableState.pot += passCost;
      if (!shooter.isAi && passCost > 0) {
        recordAndApplyLedgerTx(shooter.deviceId, -passCost, `射龍門棄權 Pass (-${passCost})`);
      }

      // Fun peek at top card so the 6-8 players can cheer or laugh!
      const peekCard = drawCardFromShoe();
      tableState.cardCenter = peekCard;
      tableState.centerMode = 'peek';

      let wouldNote = '';
      if (prevStage === 'normal') {
        if (peekCard.rank === leftR || peekCard.rank === rightR) wouldNote = '（好險！射了會撞柱💥）';
        else if (peekCard.rank > leftR && peekCard.rank < rightR) wouldNote = '（哎呀！射了會進門🎯）';
        else wouldNote = '（好險！射了會射偏💨）';
      } else {
        if (peekCard.rank === leftR) wouldNote = '（好險！不Pass就鐵支撞柱💥）';
      }

      const prefix = isTimeout ? '⏰ 超時自動 Pass' : '🏳️ 選擇 Pass';
      tableState.outcomeText = `${shooter.name} ${prefix} (-${passCost} 幣) ${wouldNote}`;
      tableState.outcomeKind = 'pass';
      shooter.lastTag = `Pass -${passCost}`;
      shooter.lastTagKind = 'pass';
      SoundFX.chip();

      renderTable();
      broadcastFromHost('STATE_SYNC');
      hostAdvanceTimer = setTimeout(() => startNextTurn(false), 2100);
      return;
    }

    const maxBet = getMaxSafeBetForPlayer(shooter, prevStage);
    if (maxBet < 1) {
      executePlayerTurnAction('pass', tableState.ante, false);
      return;
    }
    const bet = clampBet(rawBet, maxBet);
    const shotCard = drawCardFromShoe();
    tableState.cardCenter = shotCard;
    tableState.centerMode = 'shot';
    const r3 = shotCard.rank;

    let delta = 0;
    let tag = '';
    let tagKind = '';
    let banner = '';
    let outcomeKind = '';

    if (prevStage === 'normal') {
      if (r3 > leftR && r3 < rightR) {
        delta = bet;
        const cleared = bet >= tableState.pot;
        outcomeKind = cleared ? 'bigwin' : 'win';
        banner = cleared
          ? `🐉 清池大滿貫！${shooter.name} 射進 ${RANK_LABELS[r3]}，獨得 +${bet} 幣！`
          : `🎯 進門得分！${shooter.name} 射中 ${RANK_LABELS[r3]}，贏得 +${bet} 幣！`;
        tag = `進門 +${bet}`;
        tagKind = 'win';
      } else if (r3 === leftR || r3 === rightR) {
        delta = -bet * 2;
        outcomeKind = 'crash';
        banner = `💥 撞柱慘劇！！${shooter.name} 開出 ${RANK_LABELS[r3]} 撞柱，雙倍賠 ${bet * 2} 幣進雲幣彩池！`;
        tag = `撞柱 -${bet * 2}`;
        tagKind = 'crash';
      } else {
        delta = -bet;
        outcomeKind = 'lose';
        banner = `💨 射偏門外！${shooter.name} 開出 ${RANK_LABELS[r3]}，賠付 ${bet} 幣進雲幣彩池`;
        tag = `射偏 -${bet}`;
        tagKind = 'lose';
      }
    } else {
      // Pair gate ('high' or 'low')
      const dirLabel = action === 'high' ? '猜大' : '猜小';
      if (r3 === leftR) {
        delta = -bet * 3;
        outcomeKind = 'crash';
        banner = `💥💥 鐵支撞柱 3 倍賠！！${shooter.name} 開出第三張 ${RANK_LABELS[r3]}，慘賠 ${bet * 3} 幣！`;
        tag = `鐵支 -${bet * 3}`;
        tagKind = 'crash';
      } else if ((action === 'high' && r3 > leftR) || (action === 'low' && r3 < leftR)) {
        delta = bet;
        const cleared = bet >= tableState.pot;
        outcomeKind = cleared ? 'bigwin' : 'win';
        banner = `🎯 對子${dirLabel}命中！${shooter.name} 開出 ${RANK_LABELS[r3]}，贏得 +${bet} 幣！`;
        tag = `${dirLabel} +${bet}`;
        tagKind = 'win';
      } else {
        delta = -bet;
        outcomeKind = 'lose';
        banner = `💨 對子${dirLabel}失手！${shooter.name} 開出 ${RANK_LABELS[r3]}，賠付 ${bet} 幣進雲幣彩池`;
        tag = `${dirLabel} -${bet}`;
        tagKind = 'lose';
      }
    }

    shooter.coins = Math.max(0, shooter.coins + delta);
    tableState.pot = Math.max(0, tableState.pot - delta);
    shooter.lastTag = tag;
    shooter.lastTagKind = tagKind;
    tableState.outcomeText = banner;
    tableState.outcomeKind = outcomeKind;

    if (!shooter.isAi && delta !== 0) {
      const reasonPrefix = outcomeKind === 'crash'
        ? '射龍門撞柱賠付'
        : (delta > 0 ? '射龍門進門彩金' : '射龍門射偏賠付');
      recordAndApplyLedgerTx(shooter.deviceId, delta, reasonPrefix);
    }

    // AI crowd reaction on crash or big pot clear!
    if (outcomeKind === 'crash' || outcomeKind === 'bigwin') {
      const aiWatchers = tableState.players.filter((p) => p.isAi && p.seatId !== shooter.seatId);
      if (aiWatchers.length) {
        const w = aiWatchers[Math.floor(Math.random() * aiWatchers.length)];
        w.bubbleText = outcomeKind === 'crash'
          ? ['💥 砰！柱子都撞歪啦！', '💸 感謝乾爹贊助雲幣彩池！', '🧱 真的撞柱笑死！'][Math.floor(Math.random() * 3)]
          : ['🐉 太狠啦直接清池！', '👏 神射手受我一拜！'][Math.floor(Math.random() * 2)];
        w.bubbleTs = Date.now();
      }
    }

    renderTable();
    broadcastFromHost('STATE_SYNC');

    const pauseMs = outcomeKind === 'crash' ? 2800 : 2300;
    hostAdvanceTimer = setTimeout(() => {
      startNextTurn(false);
    }, pauseMs);
  }

  /* ---------------- Rendering: Waiting Room & Table ---------------- */
  function renderWaitingRoom() {
    if (tableState.phase !== 'waiting') return;
    const codeEl = document.getElementById('waitingRoomCode');
    const anteEl = document.getElementById('waitingAnteBadge');
    const countEl = document.getElementById('waitingCountBadge');
    const gridEl = document.getElementById('waitingSeatsGrid');
    const aiGroup = document.getElementById('hostAiControlGroup');
    const tipEl = document.getElementById('waitingHostTip');
    const startBtn = document.getElementById('btnHostStartGame');

    if (codeEl) codeEl.textContent = net.roomCode || '------';
    if (anteEl) anteEl.textContent = `底注 ${tableState.ante} 幣`;
    if (countEl) countEl.textContent = `${tableState.players.length} / ${MAX_SEATS} 席`;

    if (aiGroup) aiGroup.style.display = net.isHost ? 'flex' : 'none';
    if (tipEl) {
      tipEl.textContent = net.isHost
        ? '💡 單人或人數不足可點下方「+1 AI／補滿 8 人」直接開打；等待期間若有真人好友輸入房號進來，滿座會自動替換 AI 讓位！'
        : '💡 已進入雲端艙房！等待房主邀請更多好友或補位開桌，可先在下方輸入訊息打招呼。';
    }
    if (startBtn) {
      startBtn.disabled = !net.isHost || tableState.players.length < 2;
      startBtn.textContent = net.isHost
        ? `🐉 開桌發牌（目前 ${tableState.players.length} 人）`
        : '⏳ 等待房主開桌...';
    }

    if (!gridEl) return;
    const now = Date.now();
    let html = '';
    for (let i = 0; i < MAX_SEATS; i++) {
      const p = tableState.players[i];
      if (!p) {
        html += `<div class="wait-seat empty">座位 #${i + 1}<br/><small>等待玩家或 AI</small></div>`;
        continue;
      }
      const frameCls = p.frame === 'frame_gold' ? 'frame-gold' : (p.frame === 'frame_neon' ? 'frame-neon' : '');
      const roleTag = p.isHost ? '👑 房主' : (p.isAi ? '🤖 AI 賭客' : '🟢 真人玩家');
      const showBubble = p.bubbleText && (now - (p.bubbleTs || 0) < 4800);
      const kickBtn = (net.isHost && p.isAi)
        ? `<button type="button" class="kick-ai-btn" onclick="DGApp.removeAiSeat('${escapeHtml(p.seatId)}')">移除</button>`
        : '';

      html += `
        <div class="wait-seat">
          ${showBubble ? `<div class="seat-bubble">${escapeHtml(p.bubbleText)}</div>` : ''}
          <div class="wait-seat-top">
            <div class="seat-avatar ${frameCls}">${escapeHtml(p.name.slice(0, 1))}</div>
            <div class="wait-seat-name">${escapeHtml(p.name)}</div>
            ${kickBtn}
          </div>
          <div class="wait-seat-meta">
            <span>${roleTag}</span>
            <span style="color:var(--gold-bright);font-weight:800;">🪙 ${p.coins}</span>
          </div>
        </div>
      `;
    }
    gridEl.innerHTML = html;
  }

  function renderPlayingCardDom(el, card, mode = 'face-up', extraClass = '') {
    if (!el) return;
    if (!card || mode === 'hidden') {
      el.className = 'playing-card face-down';
      el.innerHTML = '';
      return;
    }
    const rStr = RANK_LABELS[card.rank] || String(card.rank);
    const cls = ['playing-card', card.color || 'black'];
    if (mode === 'peek') cls.push('peek-ghost');
    if (extraClass) cls.push(extraClass);
    el.className = cls.join(' ');
    el.innerHTML = `
      <div class="card-corner">
        <span class="card-rank">${rStr}</span>
        <span class="card-suit-sm">${card.symbol}</span>
      </div>
      <div class="card-center-pip">${card.symbol}</div>
      <div class="card-corner bottom">
        <span class="card-rank">${rStr}</span>
        <span class="card-suit-sm">${card.symbol}</span>
      </div>
    `;
  }

  function computeGateOddsSummary() {
    const cL = tableState.cardLeft;
    const cR = tableState.cardRight;
    if (!cL || !cR) return '準備發牌中...';
    const diff = cR.rank - cL.rank;
    if (diff === 1) {
      return `🚫 ${RANK_LABELS[cL.rank]} 與 ${RANK_LABELS[cR.rank]} 連號無門 · 本輪免費跳過`;
    }
    if (diff === 0) {
      const lowerCnt = cL.rank - 1;
      const higherCnt = 13 - cL.rank;
      return `⚡ 對子門【${RANK_LABELS[cL.rank]}】· 比它小 ${lowerCnt} 種 / 比它大 ${higherCnt} 種（鐵支撞柱賠 3 倍）`;
    }
    const spread = diff - 1;
    const winPct = Math.round((spread / 13) * 100);
    const label = spread >= 9 ? '🔥 超寬天門' : (spread >= 5 ? '✨ 適中好門' : '⚠️ 極窄險門');
    return `${label} · 門寬 ${spread} 點（${RANK_LABELS[cL.rank + 1]}～${RANK_LABELS[cR.rank - 1]}）· 進門率約 ${winPct}%`;
  }

  function renderTable() {
    if (tableState.phase !== 'playing') return;
    const now = Date.now();

    // 1. Seats Ring (up to 8 players — full text visible without avatar crowding)
    const ringEl = document.getElementById('tableSeatsRing');
    if (ringEl) {
      ringEl.innerHTML = tableState.players.map((p, idx) => {
        const isTurn = idx === tableState.turnIdx;
        const isMe = p.deviceId === profile.deviceId;
        const isBroke = p.coins < tableState.ante;
        const frameCls = p.frame === 'frame_gold' ? 'frame-gold' : (p.frame === 'frame_neon' ? 'frame-neon' : '');
        const showBubble = p.bubbleText && (now - (p.bubbleTs || 0) < 4200);
        const badgeCls = p.lastTagKind === 'win'
          ? 'badge-win'
          : (p.lastTagKind === 'crash' ? 'badge-crash' : (p.lastTagKind === 'lose' ? 'badge-lose' : 'badge-pass'));

        return `
          <div class="table-seat ${isTurn ? 'is-turn' : ''} ${isMe ? 'is-me' : ''} ${isBroke ? 'is-broke' : ''}">
            ${showBubble ? `<div class="seat-bubble">${escapeHtml(p.bubbleText)}</div>` : ''}
            <div class="t-seat-row1">
              <span class="t-seat-dot ${frameCls}"></span>
              <span class="t-seat-name">${escapeHtml(p.name)}${isMe ? '(你)' : ''}</span>
            </div>
            <div class="t-seat-row2">
              <span class="t-seat-coins">🪙${p.coins}</span>
              ${p.lastTag ? `<span class="t-seat-badge ${badgeCls}">${escapeHtml(p.lastTag)}</span>` : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    // 2. Pot, Shoe & Arena Effects
    const potEl = document.getElementById('potValueText');
    const shoeEl = document.getElementById('shoeCounterPill');
    const anteEl = document.getElementById('tableAntePill');
    const arenaEl = document.getElementById('feltArena');
    const centerLabel = document.getElementById('centerCardLabel');

    if (potEl) potEl.textContent = String(tableState.pot);
    if (shoeEl) shoeEl.textContent = `🂠 符文牌匣剩餘 ${tableState.shoeCount} 張`;
    if (anteEl) anteEl.textContent = `底注 ${tableState.ante} 幣 · Pass -${tableState.ante}`;

    const outcomeTriggerKey = `${tableState.roundSeq}_${tableState.gateStage}`;
    if (lastAnimatedRoundSeq !== outcomeTriggerKey) {
      lastAnimatedRoundSeq = outcomeTriggerKey;
      if (arenaEl) {
        arenaEl.classList.remove('crash-shake', 'win-glow');
        void arenaEl.offsetWidth;
        if (tableState.gateStage === 'resolved') {
          if (tableState.outcomeKind === 'crash') {
            arenaEl.classList.add('crash-shake');
            SoundFX.crash();
          } else if (tableState.outcomeKind === 'win' || tableState.outcomeKind === 'bigwin') {
            arenaEl.classList.add('win-glow');
            SoundFX.win(tableState.outcomeKind === 'bigwin');
          } else if (tableState.outcomeKind === 'lose') {
            SoundFX.lose();
          }
        }
      }
    }

    // 3. Three Cards
    const shotExtra = tableState.centerMode === 'shot'
      ? (tableState.outcomeKind === 'crash' ? 'shot-crash' : ((tableState.outcomeKind === 'win' || tableState.outcomeKind === 'bigwin') ? 'shot-win' : ''))
      : '';
    renderPlayingCardDom(document.getElementById('cardLeft'), tableState.cardLeft, tableState.cardLeft ? 'face-up' : 'hidden');
    renderPlayingCardDom(document.getElementById('cardRight'), tableState.cardRight, tableState.cardRight ? 'face-up' : 'hidden');
    renderPlayingCardDom(
      document.getElementById('cardCenter'),
      tableState.cardCenter,
      tableState.centerMode === 'hidden' ? 'hidden' : (tableState.centerMode === 'peek' ? 'peek' : 'face-up'),
      shotExtra
    );
    if (centerLabel) {
      centerLabel.textContent = tableState.centerMode === 'peek' ? '🫣 牌頂偷看' : '射門牌';
    }

    // 4. Gate Odds & Outcome Text
    const oddsEl = document.getElementById('gateOddsPill');
    const outEl = document.getElementById('outcomeBannerText');
    if (oddsEl) oddsEl.textContent = computeGateOddsSummary();
    if (outEl) {
      outEl.textContent = tableState.outcomeText || '';
      outEl.style.color = tableState.outcomeKind === 'crash'
        ? '#fda4af'
        : (tableState.outcomeKind === 'lose' ? '#fcd34d' : 'var(--gold-bright)');
    }

    // 5. Turn Controls vs Crowd Hype Controls
    const currentShooter = tableState.players[tableState.turnIdx];
    const isMyActiveTurn = Boolean(
      currentShooter &&
      currentShooter.deviceId === profile.deviceId &&
      (tableState.gateStage === 'normal' || tableState.gateStage === 'pair')
    );

    const statusEl = document.getElementById('dockTurnStatus');
    const myControls = document.getElementById('myTurnControls');
    const specControls = document.getElementById('spectatorControls');

    if (statusEl) {
      if (!currentShooter) {
        statusEl.textContent = '準備中...';
      } else if (isMyActiveTurn) {
        statusEl.textContent = tableState.gateStage === 'pair'
          ? '⚡ 輪到你了！對子門請選【猜大 / 猜小】或 Pass'
          : '🎯 輪到你射門了！請選擇注碼或 Pass';
      } else if (tableState.gateStage === 'resolved') {
        statusEl.textContent = `🎲 本輪結算中 · 下一位準備`;
      } else if (tableState.gateStage === 'consecutive') {
        statusEl.textContent = `🚫 ${currentShooter.name} 抽到連號，免費跳過`;
      } else {
        statusEl.textContent = `👀 輪到【${currentShooter.name}】思考中... 點下方按鈕起鬨！`;
      }
    }

    if (myControls && specControls) {
      myControls.style.display = isMyActiveTurn ? 'flex' : 'none';
      specControls.style.display = isMyActiveTurn ? 'none' : 'flex';
    }

    if (isMyActiveTurn && currentShooter) {
      configureMyBetControls(currentShooter);
    }

    updateTurnTimerUI();
  }

  function configureMyBetControls(meSeat) {
    const stage = tableState.gateStage;
    const maxBet = getMaxSafeBetForPlayer(meSeat, stage);
    const minBet = Math.min(tableState.ante, Math.max(1, maxBet));

    const slider = document.getElementById('betRangeSlider');
    const normalRow = document.getElementById('normalShootRow');
    const pairRow = document.getElementById('pairShootRow');
    const passBtn = document.getElementById('btnActionPass');
    const pairPassBtn = document.getElementById('btnActionPairPass');
    const shootBtn = document.getElementById('btnActionShoot');
    const lowBtn = document.getElementById('btnActionLow');
    const highBtn = document.getElementById('btnActionHigh');

    if (normalRow) normalRow.style.display = stage === 'pair' ? 'none' : 'flex';
    if (pairRow) pairRow.style.display = stage === 'pair' ? 'flex' : 'none';

    const passCost = Math.min(meSeat.coins, tableState.ante);
    if (passBtn) passBtn.textContent = `🏳️ Pass (-${passCost})`;
    if (pairPassBtn) pairPassBtn.textContent = `🏳️ Pass (-${passCost})`;

    if (maxBet < 1) {
      if (slider) {
        slider.min = '0';
        slider.max = '0';
        slider.value = '0';
        slider.disabled = true;
      }
      currentSliderBet = 0;
      updateBetButtonLabels(0, true);
      if (shootBtn) shootBtn.disabled = true;
      if (lowBtn) lowBtn.disabled = true;
      if (highBtn) highBtn.disabled = true;
      return;
    }

    if (slider) {
      slider.disabled = false;
      slider.min = String(minBet);
      slider.max = String(maxBet);
      if (currentSliderBet < minBet || currentSliderBet > maxBet) {
        currentSliderBet = minBet;
      }
      slider.value = String(currentSliderBet);
    }
    if (shootBtn) shootBtn.disabled = false;
    if (lowBtn) lowBtn.disabled = false;
    if (highBtn) highBtn.disabled = false;
    updateBetButtonLabels(currentSliderBet, false);
  }

  function updateBetButtonLabels(betVal, disabled = false) {
    const lbl = document.getElementById('betAmountLabel');
    const shootBtn = document.getElementById('btnActionShoot');
    const lowBtn = document.getElementById('btnActionLow');
    const highBtn = document.getElementById('btnActionHigh');
    const rankTxt = tableState.cardLeft ? RANK_LABELS[tableState.cardLeft.rank] : '';

    if (lbl) lbl.textContent = disabled ? '雲幣彩池/餘額不足' : `🪙 ${betVal} 幣`;
    if (shootBtn) {
      shootBtn.textContent = disabled
        ? '餘額不足防撞柱上限'
        : (betVal >= tableState.pot ? `🔥 梭哈清池 ${betVal} 幣！` : `🎯 射門下注 ${betVal} 幣`);
    }
    if (lowBtn) lowBtn.textContent = `🔽 猜比 ${rankTxt} 小 (${betVal}幣)`;
    if (highBtn) highBtn.textContent = `🔼 猜比 ${rankTxt} 大 (${betVal}幣)`;
  }

  function updateTurnTimerUI() {
    const fill = document.getElementById('turnTimerFill');
    const digits = document.getElementById('dockTimerText');
    if (!fill || !digits) return;

    if (tableState.phase !== 'playing' || !tableState.turnDeadline) {
      fill.style.width = '100%';
      fill.className = 'turn-timer-fill';
      digits.textContent = '--';
      return;
    }

    const remMs = Math.max(0, tableState.turnDeadline - Date.now());
    const sec = Math.ceil(remMs / 1000);
    const pct = Math.max(0, Math.min(100, (remMs / TURN_DURATION_MS) * 100));
    fill.style.width = `${pct.toFixed(1)}%`;
    fill.classList.remove('warn', 'urgent');
    if (sec <= 3) fill.classList.add('urgent');
    else if (sec <= 6) fill.classList.add('warn');
    digits.textContent = `${sec}s`;
  }

  /* ---------------- Public Actions (DGApp) ---------------- */
  const DGApp = {
    setSelectedAnte(ante) {
      const val = Math.max(1, Math.round(Number(ante) || 10));
      lobbyConfig.ante = val;
      const isPreset = ANTE_TIERS.includes(val);
      ANTE_TIERS.forEach((t) => {
        document.getElementById(`btnRoomAnte${t}`)?.classList.toggle('active', t === val);
      });
      const customBtn = document.getElementById('btnRoomAnteCustom');
      const customTitle = document.getElementById('dgCustomAnteTitle');
      const customDesc = document.getElementById('dgCustomAnteDesc');
      if (customBtn) customBtn.classList.toggle('active', !isPreset);
      if (customTitle) customTitle.textContent = !isPreset ? `🪙 ${val}` : '✏️ 自訂';
      if (customDesc) customDesc.textContent = !isPreset ? `自訂底注 · 建議 ≥${val * 3}` : '自行輸入金額';
    },

    openCustomAnteModal() {
      const modal = document.getElementById('dgCustomAnteModal');
      const inp = document.getElementById('dgCustomAnteInput');
      if (inp) {
        inp.value = String(lobbyConfig.ante || 10);
        setTimeout(() => inp.focus(), 60);
      }
      if (modal) modal.classList.remove('hidden');
    },

    confirmCustomAnte() {
      const inp = document.getElementById('dgCustomAnteInput');
      const raw = Number(inp && inp.value);
      if (!Number.isFinite(raw) || raw < 1 || !Number.isInteger(raw)) {
        showToast('⚠️ 請輸入有效的正整數底注（至少 1 🪙）');
        return;
      }
      this.setSelectedAnte(raw);
      document.getElementById('dgCustomAnteModal')?.classList.add('hidden');
      showToast(`🪙 已設定自訂底注：${raw} 🪙`);
    },

    createOnlineRoom() {
      const minNeed = lobbyConfig.ante * 3;
      if (profile.coins < minNeed) {
        showToast(`⚠️ 開設 ${lobbyConfig.ante} 幣雲端艙房建議至少持有 ${minNeed} 幣！可點右上角金幣回求生營地領救濟金`);
        return;
      }
      teardownNetwork();
      net.intentionalLeave = false;
      const code = String(Math.floor(100000 + Math.random() * 900000));
      net.mode = 'online';
      net.isHost = true;
      net.roomCode = code;
      tableState.ante = lobbyConfig.ante;
      tableState.phase = 'waiting';
      tableState.players = [createHostSelfSeat()];

      attachBroadcastChannel(code);
      this.attachHostPeer(code);

      switchView('view-waiting');
      renderWaitingRoom();
      CloudBridge.syncPresence();
      showToast(`🏮 已建立雲端艙房 #${code}，快邀好友或加 AI 湊滿 8 人！`);
    },

    attachHostPeer(code) {
      const badge = document.getElementById('waitingConnBadge');
      if (typeof Peer === 'undefined') {
        if (badge) badge.textContent = '🟡 本機跨分頁連線';
        return;
      }
      try {
        const peer = new Peer(`tower-dg-room-${code}`);
        net.peer = peer;
        if (badge) badge.textContent = '⏳ 建立雲端連線...';

        peer.on('open', () => {
          if (badge) badge.textContent = '🟢 雲端連線就緒';
        });
        peer.on('connection', (conn) => {
          conn.on('data', (pkt) => {
            if (!pkt || pkt.roomCode !== net.roomCode || !pkt.msgId) return;
            if (net.seenMsgIds.has(pkt.msgId)) return;
            net.seenMsgIds.add(pkt.msgId);
            if (pkt.fromDeviceId) {
              net.guestConns.set(pkt.fromDeviceId, conn);
            }
            handleHostReceive(pkt.fromDeviceId, pkt.type, pkt.payload || {});
          });
          conn.on('close', () => {
            for (const [devId, c] of net.guestConns.entries()) {
              if (c === conn) {
                net.guestConns.delete(devId);
                handleHostReceive(devId, 'LEAVE_NOTICE', {});
                break;
              }
            }
          });
        });
        peer.on('disconnected', () => {
          if (net.intentionalLeave || !net.roomCode) return;
          if (badge) badge.textContent = '🟡 連線中斷，重連中...';
          showToast('⚠️ 連線伺服器短暫中斷，正在嘗試重連...');
          try { if (peer && !peer.destroyed) peer.reconnect(); } catch (e) {}
        });
        peer.on('error', (err) => {
          if (net.intentionalLeave || !net.roomCode) return;
          if (badge) badge.textContent = '🟡 本機/備援連線';
          const reason = err && err.type === 'unavailable-id'
            ? '房號衝突，請重新開房'
            : '⚠️ 跨網連線異常（行動網路或防火牆可能阻擋 P2P），可嘗試重開房間';
          showToast(reason);
        });
      } catch (e) {
        if (badge) badge.textContent = '🟡 本機連線模式';
      }
    },

    joinOnlineRoomFromInput() {
      const inp = document.getElementById('joinRoomCodeInput');
      const code = String(inp?.value || '').trim();
      this.joinOnlineRoom(code);
    },

    joinOnlineRoom(rawCode) {
      const code = String(rawCode || '').trim();
      if (!/^\d{6}$/.test(code)) {
        showToast('⚠️ 請輸入正確的 6 位數艙房房號');
        return;
      }
      teardownNetwork();
      net.intentionalLeave = false;
      net.mode = 'online';
      net.isHost = false;
      net.roomCode = code;
      tableState.phase = 'waiting';
      tableState.players = [{
        seatId: randomId('seat'),
        deviceId: profile.deviceId,
        name: profile.nickname,
        coins: profile.coins,
        frame: profile.equippedFrame,
        isAi: false,
        aiStyle: '',
        isHost: false
      }];

      switchView('view-waiting');
      renderWaitingRoom();
      const badge = document.getElementById('waitingConnBadge');
      if (badge) badge.textContent = `⏳ 連線至 #${code}...`;

      attachBroadcastChannel(code);
      // Immediately try local BroadcastChannel join in case host is in another tab
      sendToHost('JOIN_REQUEST', {
        name: profile.nickname,
        coins: profile.coins,
        frame: profile.equippedFrame
      });

      if (typeof Peer !== 'undefined') {
        try {
          const peer = new Peer();
          net.peer = peer;
          let guestConnected = false;
          peer.on('open', () => {
            const conn = peer.connect(`tower-dg-room-${code}`, { reliable: true });
            net.hostConn = conn;
            conn.on('open', () => {
              guestConnected = true;
              if (badge) badge.textContent = '🟢 已連上房主';
              sendToHost('JOIN_REQUEST', {
                name: profile.nickname,
                coins: profile.coins,
                frame: profile.equippedFrame
              });
            });
            conn.on('data', (pkt) => {
              if (!pkt || pkt.roomCode !== net.roomCode || !pkt.msgId) return;
              if (net.seenMsgIds.has(pkt.msgId)) return;
              net.seenMsgIds.add(pkt.msgId);
              handleGuestReceive(pkt.type, pkt.payload || {});
            });
            conn.on('close', () => {
              if (net.intentionalLeave) return;
              if (net.mode === 'online' && !net.isHost) {
                showToast('🔌 與房主的連線已中斷');
                teardownNetwork();
                switchView('view-lobby');
              }
            });
          });
          peer.on('disconnected', () => {
            if (net.intentionalLeave || !net.roomCode) return;
            if (badge) badge.textContent = '🟡 連線重連中...';
            try { if (peer && !peer.destroyed) peer.reconnect(); } catch (e) {}
          });
          peer.on('error', () => {
            if (net.intentionalLeave || !net.roomCode) return;
            if (!guestConnected) {
              if (badge) badge.textContent = '🔴 無法連上房間';
              showToast('⚠️ 找不到此房間或網路阻擋 P2P 連線，請確認房號後重試');
            }
          });
        } catch (e) {}
      }
    },

    copyRoomCode() {
      if (!net.roomCode) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(net.roomCode).then(() => {
          showToast(`📋 已複製房號 ${net.roomCode}`);
        }).catch(() => {
          showToast(`房號：${net.roomCode}`);
        });
      } else {
        showToast(`房號：${net.roomCode}`);
      }
    },

    addAiBot() {
      if (!net.isHost || tableState.phase !== 'waiting') return;
      if (tableState.players.length >= MAX_SEATS) {
        showToast('雲端艙房已滿 8 人囉！');
        return;
      }
      tableState.players.push(buildAiSeat());
      SoundFX.pop();
      renderWaitingRoom();
      broadcastFromHost('STATE_SYNC');
    },

    fillAiToCount(targetCount = 8) {
      if (!net.isHost || tableState.phase !== 'waiting') return;
      const cap = Math.max(2, Math.min(MAX_SEATS, Math.round(Number(targetCount) || 8)));
      let changed = false;

      while (tableState.players.length < cap) {
        tableState.players.push(buildAiSeat());
        changed = true;
      }

      // 若目前人數超過目標人數（例如從 8 人改按「補至 6 人」），只從尾端移除多餘 AI，絕不踢真人
      for (let i = tableState.players.length - 1; i >= 0 && tableState.players.length > cap; i--) {
        if (tableState.players[i].isAi) {
          tableState.players.splice(i, 1);
          changed = true;
        }
      }

      if (changed) {
        SoundFX.chip();
        showToast(`⚡ 已將雲端艙房人數調整為 ${tableState.players.length} 人！`);
        renderWaitingRoom();
        broadcastFromHost('STATE_SYNC');
      } else {
        showToast(`目前已經是 ${tableState.players.length} 人囉！`);
      }
    },

    fillAiToEight() {
      this.fillAiToCount(8);
    },

    removeAiSeat(seatId) {
      if (!net.isHost || tableState.phase !== 'waiting') return;
      tableState.players = tableState.players.filter((p) => !(p.isAi && p.seatId === seatId));
      renderWaitingRoom();
      broadcastFromHost('STATE_SYNC');
    },

    hostStartGame() {
      if (!net.isHost) return;
      currentSliderBet = tableState.ante;
      beginMatchOnHost();
    },

    leaveRoom() {
      notifyLeaveBeforeTeardown();
      switchView('view-lobby');
    },

    leaveTable() {
      notifyLeaveBeforeTeardown();
      switchView('view-lobby');
      showDgLeaveSettleModal();
    },

    onSliderChange(val) {
      currentSliderBet = Math.max(1, Math.round(Number(val) || tableState.ante));
      SoundFX.chip();
      updateBetButtonLabels(currentSliderBet, false);
    },

    setQuickBet(kind) {
      const me = tableState.players[tableState.turnIdx];
      if (!me || me.deviceId !== profile.deviceId) return;
      const maxBet = getMaxSafeBetForPlayer(me, tableState.gateStage);
      if (maxBet < 1) return;
      const minBet = Math.min(tableState.ante, maxBet);

      let target = minBet;
      if (kind === 'min') target = minBet;
      else if (kind === 'quarter') target = Math.round(tableState.pot * 0.25);
      else if (kind === 'half') target = Math.round(tableState.pot * 0.5);
      else if (kind === 'max') target = maxBet;

      currentSliderBet = Math.max(minBet, Math.min(maxBet, target));
      const slider = document.getElementById('betRangeSlider');
      if (slider) slider.value = String(currentSliderBet);
      SoundFX.chip();
      updateBetButtonLabels(currentSliderBet, false);
    },

    submitTurnAction(action) {
      const me = tableState.players[tableState.turnIdx];
      if (!me || me.deviceId !== profile.deviceId) return;
      sendToHost('PLAYER_ACTION', {
        action,
        bet: currentSliderBet
      });
    },

    sendReaction(text) {
      sendToHost('CHAT_BUBBLE', { text });
    },

    sendCustomChat(inputId) {
      const inp = document.getElementById(inputId);
      if (!inp) return;
      const txt = inp.value.trim();
      if (!txt) return;
      inp.value = '';
      sendToHost('CHAT_BUBBLE', { text: txt });
    },

    toggleMute() {
      SoundFX.muted = !SoundFX.muted;
      CloudBridge.saveDeviceMeta();
      updateSoundButton();
      if (!SoundFX.muted) SoundFX.chip();
    },

    openModal(id) {
      document.getElementById(id)?.classList.add('open');
    },

    closeModal(id) {
      document.getElementById(id)?.classList.remove('open');
    },

    openAccountModal() {
      const inp = document.getElementById('nicknameInput');
      if (inp) inp.value = profile.nickname;
      renderTopBar();
      this.openModal('accountModal');
    },

    saveNickname() {
      const inp = document.getElementById('nicknameInput');
      const next = String(inp?.value || '').trim().slice(0, 12);
      if (!next) {
        showToast('⚠️ 暱稱不能空白喔');
        return;
      }
      profile.nickname = next;
      CloudBridge.saveLocalMirror();
      CloudBridge.notifyParentProfileSync();
      if (profile.isAuthenticated && profile.towerPlayerId && CloudBridge.db && CloudBridge.fsMod && !CloudBridge.cloudFailed) {
        CloudBridge.fsMod.updateDoc(
          CloudBridge.fsMod.doc(CloudBridge.db, 'players', profile.towerPlayerId),
          { nickname: next }
        ).catch(() => {});
      }
      renderTopBar();
      syncMySeatProfile();
      CloudBridge.syncPresence();
      showToast(`✅ 暱稱已同步更新為「${next}」`);
    },

    openHubAuth() {
      this.closeModal('accountModal');
      if (tableState.phase !== 'lobby') {
        notifyLeaveBeforeTeardown();
      }
      try {
        const isEmbedded = new URLSearchParams(window.location.search).get('embedded') === '1';
        if (isEmbedded && window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_OPEN_AUTH' }, '*');
          return;
        }
      } catch (e) {}
      this.exitToHub('1F', 'open_auth');
    },

    async openInviteModal() {
      if (window.TowerInviteDm) {
        window.TowerInviteDm.open({
          floor: '3F',
          gameName: '射龍門',
          shortName: '射龍門',
          roomCode: net.roomCode || '',
          entryFee: Number(net.room?.ante) || 0,
          isAuthenticated: Boolean(profile.isAuthenticated),
          playerId: profile.towerPlayerId || profile.id || '',
          onToast: (msg) => showToast(msg),
          onCopyCode: () => this.copyRoomCode(),
          onOpenAuth: () => this.openHubAuth(),
          onJoinRoom: (code) => {
            if (net && typeof net.joinRoom === 'function') net.joinRoom(code);
          }
        });
        return;
      }
      const box = document.getElementById('inviteFriendsContainer');
      const codeEl = document.getElementById('dgInviteModalRoomCode');
      if (codeEl) codeEl.textContent = net.roomCode || '------';
      this.openModal('inviteModal');
      if (!box) return;

      if (!profile.isAuthenticated) {
        box.innerHTML = `
          <div style="font-size:0.82rem;color:#fde68a;background:rgba(245,158,11,0.14);border:1px solid rgba(251,191,36,0.4);border-radius:12px;padding:12px;line-height:1.55;">
            <p style="margin:0 0 10px;">🔒 登入「空島通行證」後，即可直接向線上島友發送「🎈 秒登島」即時對戰邀請！（旅人訪客仍可複製上方 6 碼房號傳給朋友）</p>
            <button type="button" class="btn-cta btn-gold" style="padding:7px 14px;font-size:0.8rem;" onclick="DGApp.closeModal('inviteModal');DGApp.openHubAuth();">🏝️ 前往登入空島通行證</button>
          </div>`;
        return;
      }
      box.innerHTML = `<div style="font-size:0.82rem;color:var(--text-muted);text-align:center;padding:12px;">載入空島好友中...</div>`;
      const list = await CloudBridge.fetchFriends();
      this._dgInviteFriendsCache = list;
      this.renderDgInviteFriendsList();
    },

    renderDgInviteFriendsList() {
      const box = document.getElementById('inviteFriendsContainer');
      if (!box || !profile.isAuthenticated) return;
      const list = Array.isArray(this._dgInviteFriendsCache) ? this._dgInviteFriendsCache : [];
      if (!list.length) {
        box.innerHTML = `<div style="font-size:0.82rem;color:var(--text-secondary);text-align:center;padding:12px;">目前尚無空島好友！可回「🎈 空島大廳 → 👥 好友」新增。</div>`;
        return;
      }
      if (!this._dgInvitedLastAt) this._dgInvitedLastAt = new Map();
      const now = Date.now();
      const sorted = list.slice().sort((a, b) => {
        const aOn = a.presence && a.presence.status !== 'offline' && (now - Number(a.presence.updatedAt || 0) < 75000);
        const bOn = b.presence && b.presence.status !== 'offline' && (now - Number(b.presence.updatedAt || 0) < 75000);
        return (bOn ? 1 : 0) - (aOn ? 1 : 0);
      });

      let needTick = false;
      const headerHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;font-size:0.72rem;color:var(--text-muted);padding:0 2px;">
          <span>點擊「🎈 邀請登島」，對方畫面將立即飄出秒登島通知</span>
          <button type="button" style="border:none;background:transparent;color:var(--emerald-bright);font-weight:800;font-size:0.74rem;cursor:pointer;" onclick="DGApp.openInviteModal()">🔄 重新整理</button>
        </div>`;

      const rowsHtml = sorted.map((f) => {
        const fid = CloudBridge.normalizeId(f.accountId);
        const nick = f.nickname || fid;
        const pres = f.presence || {};
        const online = Boolean(pres && pres.status !== 'offline' && pres.updatedAt && (now - Number(pres.updatedAt) < 75000));
        const inSameRoom = online && pres.status === 'waiting' && String(pres.roomCode || '') === String(net.roomCode || '');
        const zoneLabel = pres.floor === '4F' ? '數獨古島' : pres.floor === '3F' ? '龍門空島' : pres.floor === '2F' ? '拉密浮空島' : pres.floor === '1F' ? '求生營地' : '空島廣場';
        const statusTxt = !online
          ? '⚫ 離線（仍可捎出邀請）'
          : inSameRoom
            ? `🟢 已在本島牌桌 (${net.roomCode})`
            : pres.status === 'playing'
              ? `🎮 ${zoneLabel} 對戰進行中`
              : pres.status === 'waiting' && pres.roomCode
                ? `🟢 ${zoneLabel} 等待室 (房號 ${pres.roomCode})`
                : `🟢 漫遊於 ${pres.gameName === '遊戲世界大樓' ? '空島廣場' : (pres.gameName || zoneLabel)}`;

        const inviteKey = `${net.roomCode}_${fid}`;
        const lastSentAt = Number(this._dgInvitedLastAt.get(inviteKey) || 0);
        const remainMs = lastSentAt > 0 ? (8000 - (now - lastSentAt)) : 0;
        const inCooldown = remainMs > 0;
        const hasInvitedBefore = lastSentAt > 0;
        if (inCooldown) needTick = true;

        let btnHtml = '';
        if (inSameRoom) {
          btnHtml = `<button type="button" class="btn-cta btn-ghost btn-sm" disabled>🏝️ 同島中</button>`;
        } else if (inCooldown) {
          btnHtml = `<button type="button" class="btn-cta btn-ghost btn-sm" style="color:#34d399;border-color:rgba(52,211,153,0.45);" disabled>✅ 已送出 (${Math.ceil(remainMs / 1000)}s)</button>`;
        } else if (hasInvitedBefore) {
          btnHtml = `<button type="button" class="btn-cta btn-gold btn-sm" onclick="DGApp.inviteFriend('${escapeHtml(fid)}', '${escapeHtml(nick)}')">🔁 再次召喚</button>`;
        } else {
          btnHtml = `<button type="button" class="btn-cta btn-sm" style="background:linear-gradient(135deg,#0ea5e9,#06b6d4);color:#fff;" onclick="DGApp.inviteFriend('${escapeHtml(fid)}', '${escapeHtml(nick)}')">🎈 邀請登島</button>`;
        }

        return `
          <div class="friend-invite-row">
            <div style="min-width:0;">
              <div style="font-weight:800;font-size:0.86rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${escapeHtml(nick)} <small style="color:var(--text-muted);">(${escapeHtml(fid)})</small></div>
              <div style="font-size:0.74rem;color:${online ? '#6ee7b7' : 'var(--text-secondary)'};">${escapeHtml(statusTxt)}</div>
            </div>
            ${btnHtml}
          </div>
        `;
      }).join('');

      box.innerHTML = headerHtml + rowsHtml;
      if (needTick && !this._dgInviteCooldownTimer) {
        this._dgInviteCooldownTimer = setTimeout(() => {
          this._dgInviteCooldownTimer = null;
          const modal = document.getElementById('inviteModal');
          if (modal && modal.classList.contains('open')) this.renderDgInviteFriendsList();
        }, 1000);
      }
    },

    async inviteFriend(fid, nick) {
      if (!this._dgInvitedLastAt) this._dgInvitedLastAt = new Map();
      const inviteKey = `${net.roomCode}_${fid}`;
      const last = Number(this._dgInvitedLastAt.get(inviteKey) || 0);
      const hasInvitedBefore = last > 0;
      if (last > 0 && Date.now() - last < 8000) return;

      const ok = await CloudBridge.sendRoomInvite(fid);
      if (ok) {
        this._dgInvitedLastAt.set(inviteKey, Date.now());
        this.renderDgInviteFriendsList();
        showToast(
          hasInvitedBefore
            ? `🔁 已再次召喚「${nick}」降落房號 ${net.roomCode}！`
            : `🎈 已召喚「${nick}」降落房號 ${net.roomCode}！`
        );
      } else {
        showToast('送出邀請失敗，請確認雲端防盜規則已更新');
      }
    },

    flyToFloor(targetFloor) {
      this.closeModal('travelModal');
      if (tableState.phase !== 'lobby') {
        notifyLeaveBeforeTeardown();
      }
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_SWITCH_FLOOR', targetFloor }, '*');
          return;
        }
      } catch (e) {}
      window.location.href = targetFloor === 'OVERVIEW' ? '../index.html' : `../index.html?floor=${encodeURIComponent(targetFloor)}`;
    },

    handleBackAction() {
      if (tableState.phase === 'playing') {
        this.leaveTable();
        return;
      }
      if (tableState.phase === 'waiting') {
        this.leaveRoom();
        return;
      }
      this.exitToHub(profile.coins < 30 ? '1F' : '3F', 'user_back');
    },

    goTo1FLobby() {
      this.closeModal('accountModal');
      if (tableState.phase !== 'lobby') {
        notifyLeaveBeforeTeardown();
      }
      this.exitToHub('1F', 'claim_relief');
    },

    exitToHub(targetFloor = '3F', reason = '') {
      if (typeof window.__onPreviewHubNavigate === 'function') {
        window.__onPreviewHubNavigate(targetFloor, reason);
        return;
      }
      try {
        const isEmbedded = new URLSearchParams(window.location.search).get('embedded') === '1';
        if (isEmbedded && window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'TOWER_EXIT_GAME', targetFloor, reason }, '*');
          return;
        }
      } catch (e) {}

      try {
        const target = new URL(profile.hubUrl || '../', window.location.href);
        target.searchParams.set('floor', targetFloor);
        window.location.href = target.toString();
      } catch (e) {
        window.location.href = `../?floor=${targetFloor}`;
      }
    }
  };

  window.DGApp = DGApp;

  /* ---------------- Mobile Front-Camera Cutout & Viewport Guard ---------------- */
  function syncDgCutoutClasses() {
    const docEl = document.documentElement;
    const ua = navigator.userAgent || '';
    const hasTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || /Android|iPhone|iPad|iPod/i.test(ua);
    if (!hasTouch) {
      docEl.classList.remove(
        'dg-touch-portrait',
        'dg-android-cutout',
        'dg-ios-cutout',
        'dg-touch-landscape-left',
        'dg-touch-landscape-right',
        'dg-touch-landscape-both'
      );
      return;
    }

    const w = window.innerWidth || 0;
    const h = window.innerHeight || 0;
    const isLandscape = w >= 520 && w >= h * 1.2 && h <= 600;
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    docEl.classList.toggle('dg-touch-portrait', !isLandscape);
    docEl.classList.toggle('dg-android-cutout', !isLandscape && isAndroid);
    docEl.classList.toggle('dg-ios-cutout', !isLandscape && isIOS);

    let side = 'none';
    if (isLandscape) {
      const ori = window.screen?.orientation?.type || '';
      const ang = typeof window.orientation === 'number' ? window.orientation : window.screen?.orientation?.angle;
      if (ori === 'landscape-primary' || ang === 90) side = 'left';
      else if (ori === 'landscape-secondary' || ang === -90 || ang === 270) side = 'right';
      else side = 'both';
    }
    docEl.classList.toggle('dg-in-hub', window.self !== window.top);
    docEl.classList.toggle('dg-touch-landscape-left', side === 'left');
    docEl.classList.toggle('dg-touch-landscape-right', side === 'right');
    docEl.classList.toggle('dg-touch-landscape-both', side === 'both');
  }

  syncDgCutoutClasses();
  window.addEventListener('resize', syncDgCutoutClasses);
  window.addEventListener('orientationchange', () => setTimeout(syncDgCutoutClasses, 60));
  ['fullscreenchange', 'webkitfullscreenchange'].forEach((evt) => {
    document.addEventListener(evt, syncDgCutoutClasses);
  });

  document.addEventListener('gesturestart', (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  document.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length > 1 && e.cancelable) e.preventDefault();
  }, { passive: false });

  /* ---------------- Lifecycle & Parent Hub Bridge ---------------- */
  window.addEventListener('pagehide', () => {
    if (net.mode === 'online' && tableState.phase !== 'lobby') {
      notifyLeaveBeforeTeardown();
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && profile.isAuthenticated) {
      CloudBridge.syncPresence();
    }
  });

  window.addEventListener('message', (ev) => {
    const d = ev && ev.data;
    if (!d || typeof d !== 'object') return;
    if (d.type === 'TOWER_SESSION_SNAPSHOT') {
      if (typeof d.stealthMode === 'boolean') profile.stealthMode = d.stealthMode;
      CloudBridge.applyHubSessionSnapshot(d);
    } else if (d.type === 'TOWER_JOIN_ROOM' && /^\d{6}$/.test(String(d.roomCode || '').trim())) {
      const nextCode = String(d.roomCode).trim();
      if (net.mode === 'online' && net.roomCode && net.roomCode !== nextCode) {
        notifyLeaveBeforeTeardown();
      }
      DGApp.joinOnlineRoom(nextCode);
    }
  });

  document.addEventListener('DOMContentLoaded', async () => {
    syncDgCutoutClasses();
    await CloudBridge.init();

    uiTickInterval = setInterval(() => {
      if (tableState.phase === 'playing') {
        updateTurnTimerUI();
      }
    }, 200);

    try {
      const params = new URLSearchParams(window.location.search);
      const joinCode = (params.get('join') || '').trim();
      if (/^\d{6}$/.test(joinCode)) {
        const inp = document.getElementById('joinRoomCodeInput');
        if (inp) inp.value = joinCode;
        DGApp.joinOnlineRoom(joinCode);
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
  });
})();
