// Firebase Realtime Database room adapter for 6F 鬼島爆爆王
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

export class BnbRoomClient {
  constructor() {
    this.rtdbUrl = getConfiguredRtdbUrl();
    this.isRtdbReady = Boolean(this.rtdbUrl);
    this.roomCode = "";
    this.playerId = "";
    this.isHost = false;
    this.roomData = null;
    this.pollTimer = null;
    this.syncTimer = null;
    this.onRoomUpdate = null;
    this.onRemoteState = null;
    this.clockOffsetMs = 0;

    this.bc = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        this.bc = new BroadcastChannel("tower_bnb_rooms_v1");
        this.bc.onmessage = (ev) => {
          const d = ev && ev.data;
          if (!d || !this.roomCode || d.roomCode !== this.roomCode) return;
          if (d.type === "ROOM_STATE" && d.roomData) {
            this.roomData = d.roomData;
            if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
          } else if (d.type === "MATCH_STATE" && this.onRemoteState) {
            this.onRemoteState(d.payload);
          }
        };
      }
    } catch (e) {}
  }

  genRoomCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
  }

  _syncClock(res) {
    try {
      const d = res && res.headers && res.headers.get("date");
      if (d) {
        const srvMs = new Date(d).getTime();
        if (Number.isFinite(srvMs) && srvMs > 0) this.clockOffsetMs = Date.now() - srvMs;
      }
    } catch (e) {}
  }

  getServerNowMs() {
    return Date.now() - (this.clockOffsetMs || 0);
  }

  _roomPath(code = this.roomCode) {
    return `${this.rtdbUrl}/tower_bnb_rooms/${encodeURIComponent(code)}.json`;
  }

  async _fetchJson(url, opts = {}) {
    const res = await fetch(url, opts);
    this._syncClock(res);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  }

  async createRoom(player, opts = {}) {
    const code = this.genRoomCode();
    this.roomCode = code;
    this.playerId = player.id;
    this.isHost = true;

    const now = this.getServerNowMs();
    const roomData = {
      code,
      hostId: player.id,
      status: "waiting",
      mapId: opts.mapId || "village",
      mode: opts.mode || "ffa",
      entryFee: Number(opts.entryFee || 0),
      aiCount: Number(opts.aiCount ?? 3),
      seed: Math.floor(Math.random() * 999999) + 1,
      matchStartAtMs: 0,
      createdAt: now,
      updatedAt: now,
      players: {
        [player.id]: {
          id: player.id,
          name: player.name,
          charId: player.charId || "bazzi",
          team: "A",
          slotIdx: 0,
          joinedAt: now,
          lastSeen: now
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
    this._broadcastRoom();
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
      const now = this.getServerNowMs();
      const existing = Object.values(data.players || {});
      const usedSlots = new Set(existing.map((p) => p.slotIdx));
      let slotIdx = 0;
      while (usedSlots.has(slotIdx) && slotIdx < 4) slotIdx++;
      if (slotIdx >= 4 && !data.players[player.id]) throw new Error("房間已滿（4/4）");
      const pEntry = {
        id: player.id,
        name: player.name,
        charId: player.charId || "bazzi",
        team: slotIdx % 2 === 0 ? "A" : "B",
        slotIdx: data.players[player.id] ? data.players[player.id].slotIdx : slotIdx,
        joinedAt: now,
        lastSeen: now
      };
      await this._fetchJson(`${this.rtdbUrl}/tower_bnb_rooms/${clean}/players/${encodeURIComponent(player.id)}.json`, {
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

  async updateSettings(patch) {
    if (!this.roomData) return;
    Object.assign(this.roomData, patch, { updatedAt: this.getServerNowMs() });
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._fetchJson(this._roomPath(this.roomCode), {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...patch, updatedAt: this.getServerNowMs() })
        });
      } catch (e) {}
    }
    this._broadcastRoom();
  }

  async updatePlayerChar(charId) {
    if (!this.roomData || !this.playerId) return;
    if (this.roomData.players && this.roomData.players[this.playerId]) {
      this.roomData.players[this.playerId].charId = charId;
    }
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._fetchJson(
          `${this.rtdbUrl}/tower_bnb_rooms/${this.roomCode}/players/${encodeURIComponent(this.playerId)}.json`,
          {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ charId, lastSeen: this.getServerNowMs() })
          }
        );
      } catch (e) {}
    }
    this._broadcastRoom();
  }

  async pushInput(input) {
    if (!this.isRtdbReady || !this.roomCode || !this.playerId) return;
    try {
      await this._fetchJson(
        `${this.rtdbUrl}/tower_bnb_rooms/${this.roomCode}/inputs/${encodeURIComponent(this.playerId)}.json`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...input, at: this.getServerNowMs() })
        }
      );
    } catch (e) {}
  }

  async pushMatchState(snapshot) {
    if (this.bc) {
      this.bc.postMessage({ type: "MATCH_STATE", roomCode: this.roomCode, payload: snapshot });
    }
    if (!this.isRtdbReady || !this.roomCode) return;
    try {
      await this._fetchJson(`${this.rtdbUrl}/tower_bnb_rooms/${this.roomCode}/matchState.json`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(snapshot)
      });
    } catch (e) {}
  }

  _broadcastRoom() {
    if (this.bc && this.roomCode && this.roomData) {
      this.bc.postMessage({ type: "ROOM_STATE", roomCode: this.roomCode, roomData: this.roomData });
    }
    if (this.onRoomUpdate && this.roomData) this.onRoomUpdate(this.roomData);
  }

  startPolling() {
    this.stopPolling();
    const tick = async () => {
      if (!this.isRtdbReady || !this.roomCode || this._pollPaused) return;
      const humans = this.roomData && this.roomData.players ? Object.keys(this.roomData.players).length : 1;
      // Do not spam network fetches while playing solo/AI
      if (this.roomData && this.roomData.status === "playing" && humans <= 1) return;
      try {
        const data = await this._fetchJson(this._roomPath(this.roomCode));
        if (data && !this._pollPaused) {
          this.roomData = data;
          this.isHost = data.hostId === this.playerId;
          if (this.onRoomUpdate) this.onRoomUpdate(data);
          if (data.matchState && this.onRemoteState && !this.isHost) {
            this.onRemoteState(data.matchState);
          }
        }
      } catch (e) {}
    };
    this.pollTimer = setInterval(tick, 900);
  }

  stopPolling() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }
}
