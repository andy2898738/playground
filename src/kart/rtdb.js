// Firebase Realtime Database room adapter for 鬼島卡丁車
// Reads databaseURL from window.TOWER_RTDB_URL or firebaseConfig.databaseURL.
// Gracefully falls back to Solo/AI + BroadcastChannel when databaseURL is not configured.

export const DEFAULT_RTDB_URL = "https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";

export function getConfiguredRtdbUrl() {
  const candidates = [
    window.TOWER_RTDB_URL,
    window.firebaseConfig && window.firebaseConfig.databaseURL,
    (() => {
      try {
        return localStorage.getItem("tower_rtdb_url") || "";
      } catch (e) {
        return "";
      }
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

export class KartRoomClient {
  constructor() {
    this.rtdbUrl = getConfiguredRtdbUrl();
    this.isRtdbReady = Boolean(this.rtdbUrl);
    this.roomCode = "";
    this.isHost = false;
    this.roomData = null;
    this.pollTimer = null;
    this.onRoomUpdate = null;

    this.bc = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        this.bc = new BroadcastChannel("tower_kart_rooms_v1");
        this.bc.onmessage = (ev) => {
          const d = ev && ev.data;
          if (!d || !this.roomCode || d.roomCode !== this.roomCode) return;
          if (d.type === "ROOM_STATE" && d.roomData) {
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

  async _rtdbPut(path, data) {
    if (!this.rtdbUrl) return null;
    const res = await fetch(`${this.rtdbUrl}/${path}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`RTDB PUT ${res.status}`);
    return res.json();
  }

  async _rtdbPatch(path, data) {
    if (!this.rtdbUrl) return null;
    const res = await fetch(`${this.rtdbUrl}/${path}.json`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!res.ok) throw new Error(`RTDB PATCH ${res.status}`);
    return res.json();
  }

  async _rtdbGet(path) {
    if (!this.rtdbUrl) return null;
    const res = await fetch(`${this.rtdbUrl}/${path}.json`);
    if (!res.ok) return null;
    return res.json();
  }

  async createRoom({ hostId, hostName, kartId = "formula", trackId, mode, entryFee, aiCount = 3 }) {
    this.cleanup();
    const code = this.genRoomCode();
    this.roomCode = code;
    this.isHost = true;

    const now = Date.now();
    this.roomData = {
      code,
      hostId,
      trackId,
      mode,
      entryFee,
      status: "waiting",
      aiCount,
      createdAt: now,
      updatedAt: now,
      players: {
        [hostId]: {
          id: hostId,
          name: hostName,
          kartId,
          ready: true,
          isHost: true,
          joinedAt: now
        }
      }
    };

    if (this.isRtdbReady) {
      try {
        await this._rtdbPut(`kartRooms/${code}`, this.roomData);
        this._startPolling();
      } catch (e) {
        this.isRtdbReady = false;
      }
    }
    this._broadcastLocal();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
    return this.roomData;
  }

  async joinRoom(code, { playerId, playerName, kartId = "formula" }) {
    const cleanCode = String(code || "").trim();
    if (!/^\d{6}$/.test(cleanCode)) {
      return { ok: false, error: "請輸入 6 位數房號" };
    }
    this.cleanup();
    this.roomCode = cleanCode;
    this.isHost = false;

    if (this.isRtdbReady) {
      try {
        const existing = await this._rtdbGet(`kartRooms/${cleanCode}`);
        if (!existing || !existing.code) {
          return { ok: false, error: "找不到該房間或已結束" };
        }
        const now = Date.now();
        const rec = {
          id: playerId,
          name: playerName,
          kartId,
          ready: true,
          isHost: false,
          joinedAt: now
        };
        await this._rtdbPut(`kartRooms/${cleanCode}/players/${playerId}`, rec);
        existing.players = existing.players || {};
        existing.players[playerId] = rec;
        this.roomData = existing;
        this._startPolling();
        if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
        return { ok: true, room: this.roomData };
      } catch (e) {
        return { ok: false, error: "連線失敗，已切換單人 AI 模式" };
      }
    }

    // Fallback when RTDB is not configured: create local AI-filled room with that code
    const now = Date.now();
    this.isHost = true;
    this.roomData = {
      code: cleanCode,
      hostId: playerId,
      trackId: "coral",
      mode: "speed",
      entryFee: 0,
      status: "waiting",
      aiCount: 3,
      createdAt: now,
      updatedAt: now,
      players: {
        [playerId]: { id: playerId, name: playerName, ready: true, isHost: true, joinedAt: now }
      }
    };
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
    return { ok: true, room: this.roomData, fallbackSolo: true };
  }

  async updateRoomConfig(patch) {
    if (!this.roomData) return;
    Object.assign(this.roomData, patch, { updatedAt: Date.now() });
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._rtdbPatch(`kartRooms/${this.roomCode}`, patch);
      } catch (e) {}
    }
    this._broadcastLocal();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
  }

  async fillAI(count = 3) {
    await this.updateRoomConfig({ aiCount: Math.max(1, Math.min(5, count)) });
  }

  async startRace() {
    await this.updateRoomConfig({ status: "racing", startedAt: Date.now() });
  }

  _broadcastLocal() {
    if (this.bc && this.roomData) {
      try {
        this.bc.postMessage({ type: "ROOM_STATE", roomCode: this.roomCode, roomData: this.roomData });
      } catch (e) {}
    }
  }

  _startPolling() {
    if (this.pollTimer) clearInterval(this.pollTimer);
    if (!this.isRtdbReady || !this.roomCode) return;
    this.pollTimer = setInterval(async () => {
      if (!this.roomCode) return;
      try {
        const data = await this._rtdbGet(`kartRooms/${this.roomCode}`);
        if (data) {
          this.roomData = data;
          if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
        }
      } catch (e) {}
    }, 1500);
  }

  cleanup() {
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    this.roomCode = "";
    this.isHost = false;
    this.roomData = null;
  }
}
