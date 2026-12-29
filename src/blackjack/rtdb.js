// Firebase RTDB room adapter for 7F 鬼島21點
export const DEFAULT_RTDB_URL = "https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";

export function getConfiguredRtdbUrl() {
  const candidates = [
    window.TOWER_RTDB_URL,
    window.firebaseConfig && window.firebaseConfig.databaseURL,
    (() => {
      try { return localStorage.getItem("tower_rtdb_url") || ""; } catch (e) { return ""; }
    })(),
    DEFAULT_RTDB_URL
  ];
  for (const c of candidates) {
    if (typeof c === "string" && /^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(c.trim())) {
      return c.trim().replace(/\/+$/, "");
    }
  }
  return "";
}

export class BlackjackRoomClient {
  constructor() {
    this.rtdbUrl = getConfiguredRtdbUrl();
    this.isRtdbReady = Boolean(this.rtdbUrl);
    this.roomCode = "";
    this.playerId = "";
    this.isHost = false;
    this.roomData = null;
    this.pollTimer = null;
    this.onRoomUpdate = null;
    this.bc = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        this.bc = new BroadcastChannel("tower_bj_rooms_v1");
        this.bc.onmessage = (ev) => {
          const d = ev && ev.data;
          if (d && d.roomCode === this.roomCode && d.roomData) {
            this.roomData = d.roomData;
            if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
          }
        };
      }
    } catch (e) {}
  }

  genRoomCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  _roomPath(code = this.roomCode) {
    return `${this.rtdbUrl}/tower_bj_rooms/${encodeURIComponent(code)}.json`;
  }

  async _fetchJson(url, opts = {}) {
    const res = await fetch(url, opts);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async createRoom(player, ante = 10) {
    const code = this.genRoomCode();
    this.roomCode = code;
    this.playerId = player.id;
    this.isHost = true;
    const now = Date.now();
    const roomData = {
      code,
      hostId: player.id,
      status: "waiting",
      ante: Number(ante || 10),
      aiCount: 0,
      chat: [],
      roundState: null,
      updatedAt: now,
      players: {
        [player.id]: {
          id: player.id,
          name: player.name,
          coins: Number(player.coins ?? 500),
          slotIdx: 0,
          joinedAt: now
        }
      }
    };
    this.roomData = roomData;
    if (this.isRtdbReady) {
      try {
        await this._fetchJson(this._roomPath(code), {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(roomData)
        });
      } catch (e) {}
    }
    this._broadcast();
    this.startPolling();
    return roomData;
  }

  async joinRoom(code, player) {
    const clean = String(code || "").trim();
    if (!/^\d{6}$/.test(clean)) throw new Error("請輸入 6 位數房號");
    this.roomCode = clean;
    this.playerId = player.id;
    this.isHost = false;

    if (this.isRtdbReady) {
      const data = await this._fetchJson(this._roomPath(clean));
      if (!data || !data.code) throw new Error("找不到該房間");
      const existing = Object.values(data.players || {});
      const used = new Set(existing.map((p) => p.slotIdx));
      let slotIdx = 0;
      while (used.has(slotIdx) && slotIdx < 6) slotIdx++;
      if (slotIdx >= 6 && !data.players[player.id]) throw new Error("牌桌已滿（6/6）");
      const pEntry = {
        id: player.id,
        name: player.name,
        coins: Number(player.coins ?? 500),
        slotIdx: data.players[player.id] ? data.players[player.id].slotIdx : slotIdx,
        joinedAt: Date.now()
      };
      await this._fetchJson(`${this.rtdbUrl}/tower_bj_rooms/${clean}/players/${encodeURIComponent(player.id)}.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pEntry)
      });
      data.players = data.players || {};
      data.players[player.id] = pEntry;
      this.roomData = data;
      this.isHost = data.hostId === player.id;
      this.startPolling();
      return data;
    }
    throw new Error("未連線至多人伺服器");
  }

  async patchRoom(patch) {
    if (!this.roomData) return;
    Object.assign(this.roomData, patch, { updatedAt: Date.now() });
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._fetchJson(this._roomPath(this.roomCode), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...patch, updatedAt: Date.now() })
        });
      } catch (e) {}
    }
    this._broadcast();
  }

  async patchPlayer(patch) {
    if (!this.roomData || !this.roomCode || !this.playerId) return;
    this.roomData.players = this.roomData.players || {};
    if (this.roomData.players[this.playerId]) {
      Object.assign(this.roomData.players[this.playerId], patch);
    }
    if (this.isRtdbReady) {
      try {
        await this._fetchJson(`${this.rtdbUrl}/tower_bj_rooms/${encodeURIComponent(this.roomCode)}/players/${encodeURIComponent(this.playerId)}.json`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(patch)
        });
      } catch (e) {}
    }
  }

  async sendAction(action) {
    if (!this.isRtdbReady || !this.roomCode || !this.playerId) return;
    try {
      await this._fetchJson(`${this.rtdbUrl}/tower_bj_rooms/${this.roomCode}/pendingAction.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId: this.playerId, action, at: Date.now() })
      });
    } catch (e) {}
  }

  _broadcast() {
    if (this.bc && this.roomCode && this.roomData) {
      this.bc.postMessage({ roomCode: this.roomCode, roomData: this.roomData });
    }
    if (this.onRoomUpdate && this.roomData) this.onRoomUpdate(this.roomData);
  }

  startPolling() {
    this.stopPolling();
    this.pollTimer = setInterval(async () => {
      if (!this.isRtdbReady || !this.roomCode) return;
      const humans = this.roomData && this.roomData.players ? Object.keys(this.roomData.players).length : 1;
      if (this.roomData && this.roomData.status === "playing" && humans <= 1) return;
      try {
        const data = await this._fetchJson(this._roomPath(this.roomCode));
        if (data) {
          this.roomData = data;
          this.isHost = data.hostId === this.playerId;
          if (this.onRoomUpdate) this.onRoomUpdate(data);
        }
      } catch (e) {}
    }, 350);
  }

  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }

  leaveRoomBeacon() {
    const code = this.roomCode;
    const pid = this.playerId;
    this.stopPolling();
    if (code && pid && this.isRtdbReady && this.rtdbUrl) {
      try {
        fetch(`${this.rtdbUrl}/tower_bj_rooms/${encodeURIComponent(code)}/players/${encodeURIComponent(pid)}.json`, {
          method: "DELETE",
          keepalive: true
        }).catch(() => {});
      } catch (e) {}
    }
    this.roomCode = "";
    this.roomData = null;
    this.isHost = false;
  }
}
