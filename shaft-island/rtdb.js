// Firebase Realtime Database + EventSource SSE + BroadcastChannel room adapter for 深淵階梯島《鬼島下樓梯》
export const DEFAULT_RTDB_URL = "https://playground-e67f0-default-rtdb.asia-southeast1.firebasedatabase.app";

export function getConfiguredRtdbUrl() {
  const candidates = [
    window.TOWER_RTDB_URL,
    window.firebaseConfig && window.firebaseConfig.databaseURL,
    (() => { try { return localStorage.getItem("tower_rtdb_url") || ""; } catch { return ""; } })(),
    DEFAULT_RTDB_URL
  ];
  for (const c of candidates) {
    if (typeof c === "string" && /^https:\/\/.+\.firebaseio\.com|^https:\/\/.+\.firebasedatabase\.app/i.test(c.trim())) {
      return c.trim().replace(/\/+$/, "");
    }
  }
  return "";
}

export class ShaftRoomClient {
  constructor() {
    this.rtdbUrl = getConfiguredRtdbUrl();
    this.isRtdbReady = Boolean(this.rtdbUrl);
    this.roomCode = "";
    this.playerId = "";
    this.isHost = false;
    this.roomData = null;
    this.pollTimer = null;
    this.shadowTimer = null;
    this.clockOffsetMs = 0;
    this.onRoomUpdate = null;
    this.onShadowsUpdate = null;
    this._pollBusy = false;
    this._shadowPollBusy = false;
    this._pushBusy = false;
    this._pendingPush = null;
    this._mutatingAt = 0;
    this._shadowEs = null;

    this.bc = null;
    try {
      if (typeof BroadcastChannel !== "undefined") {
        this.bc = new BroadcastChannel("tower_shaft_rooms_v1");
        this.bc.onmessage = (ev) => {
          const d = ev && ev.data;
          if (!d || !this.roomCode || d.roomCode !== this.roomCode) return;
          if (d.type === "ROOM_STATE" && d.roomData) {
            this.roomData = d.roomData;
            if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
          } else if (d.type === "SHADOW_STATE" && d.senderId !== this.playerId && this.onShadowsUpdate) {
            this.onShadowsUpdate({ [d.senderId]: d.payload });
          }
        };
      }
    } catch {}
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
    } catch {}
  }

  serverNowMs() {
    return Date.now() - this.clockOffsetMs;
  }

  _broadcast(type, extra = {}) {
    try {
      if (this.bc && this.roomCode) {
        this.bc.postMessage({ type, roomCode: this.roomCode, senderId: this.playerId, ...extra });
      }
    } catch {}
  }

  async _fetchJson(path, opts = {}) {
    if (!this.isRtdbReady) throw new Error("RTDB_NOT_CONFIGURED");
    const url = `${this.rtdbUrl}/${path}.json`;
    const res = await fetch(url, {
      ...opts,
      headers: { "Content-Type": "application/json", ...(opts.headers || {}) }
    });
    this._syncClock(res);
    if (!res.ok) throw new Error(`HTTP_${res.status}`);
    return await res.json();
  }

  async createRoom(hostProfile, settings) {
    const code = this.genRoomCode();
    this.roomCode = code;
    this.playerId = hostProfile.id;
    this.isHost = true;

    const room = {
      code,
      hostId: hostProfile.id,
      status: "waiting",
      pvpRule: settings.pvpRule || "survival",
      pvpDiff: settings.pvpDiff || "normal",
      betAmt: Math.max(0, Number(settings.betAmt) || 0),
      seed: Math.floor(Math.random() * 999999) + 1,
      matchId: 0,
      startedAt: 0,
      createdAt: Date.now(),
      players: {
        [hostProfile.id]: {
          id: hostProfile.id,
          name: hostProfile.name || "島友",
          coins: Math.max(0, Math.round(Number(hostProfile.coins ?? 500))),
          joinedAt: Date.now()
        }
      }
    };

    this.roomData = room;
    this._broadcast("ROOM_STATE", { roomData: room });
    if (this.isRtdbReady) {
      try {
        await this._fetchJson(`shaft_rooms/${code}`, { method: "PUT", body: JSON.stringify(room) });
      } catch (e) {
        console.warn("RTDB createRoom fallback:", e);
      }
    }
    this.startPolling();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
    return room;
  }

  async joinRoom(code, profile) {
    const clean = String(code || "").trim();
    if (!/^\d{6}$/.test(clean)) throw new Error("INVALID_CODE");
    let room = null;
    if (this.isRtdbReady) {
      room = await this._fetchJson(`shaft_rooms/${clean}`);
    }
    if (!room || !room.code) throw new Error("ROOM_NOT_FOUND");

    this.roomCode = clean;
    this.playerId = profile.id;
    this.isHost = room.hostId === profile.id;

    const playerEntry = {
      id: profile.id,
      name: profile.name || "島友",
      coins: Math.max(0, Math.round(Number(profile.coins ?? 500))),
      joinedAt: Date.now()
    };

    room.players = room.players || {};
    room.players[profile.id] = playerEntry;
    this.roomData = room;

    if (this.isRtdbReady) {
      await this._fetchJson(`shaft_rooms/${clean}/players/${profile.id}`, {
        method: "PUT",
        body: JSON.stringify(playerEntry)
      });
    }
    this._broadcast("ROOM_STATE", { roomData: room });
    this.startPolling();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
    return room;
  }

  async patchRoom(patch) {
    if (!this.roomCode || !this.roomData) return;
    this._mutatingAt = Date.now();
    Object.assign(this.roomData, patch);
    this._broadcast("ROOM_STATE", { roomData: this.roomData });
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
    if (this.isRtdbReady) {
      try {
        await this._fetchJson(`shaft_rooms/${this.roomCode}`, {
          method: "PATCH",
          body: JSON.stringify(patch)
        });
      } catch {}
    }
  }

  getHumanCount() {
    return this.roomData && this.roomData.players ? Object.keys(this.roomData.players).length : 1;
  }

  async pushShadowState(payload) {
    if (!this.roomCode || !this.playerId) return;
    this._broadcast("SHADOW_STATE", { payload });
    if (!this.isRtdbReady || this.getHumanCount() < 2) return;
    this._pendingPush = payload;
    if (this._pushBusy) return;
    this._pushBusy = true;
    try {
      while (this._pendingPush) {
        const nextPayload = this._pendingPush;
        this._pendingPush = null;
        await this._fetchJson(`shaft_rooms/${this.roomCode}/shadows/${this.playerId}`, {
          method: "PUT",
          body: JSON.stringify(nextPayload)
        });
      }
    } catch {}
    finally { this._pushBusy = false; }
  }

  _startShadowStream() {
    this._stopShadowStream();
    if (!this.isRtdbReady || !this.roomCode || typeof EventSource === "undefined") return;
    try {
      const es = new EventSource(`${this.rtdbUrl}/shaft_rooms/${this.roomCode}/shadows.json`);
      const handleEvent = (ev) => {
        if (!ev || !ev.data || ev.data === "null") return;
        try {
          const parsed = JSON.parse(ev.data);
          const data = parsed && parsed.data;
          if (!data || !this.onShadowsUpdate) return;
          if (parsed.path === "/" || !parsed.path) {
            this.onShadowsUpdate(data);
          } else {
            const pid = String(parsed.path).replace(/^\//, "").split("/")[0];
            if (pid && typeof data === "object") {
              this.onShadowsUpdate({ [pid]: data });
            }
          }
        } catch {}
      };
      es.addEventListener("put", handleEvent);
      es.addEventListener("patch", handleEvent);
      this._shadowEs = es;
    } catch {}
  }

  _stopShadowStream() {
    if (this._shadowEs) {
      try { this._shadowEs.close(); } catch {}
      this._shadowEs = null;
    }
  }

  startPolling() {
    this.stopPolling();
    const pollRoom = async () => {
      if (!this.roomCode || this._pollBusy || !this.isRtdbReady) return;
      if (this._mutatingAt && Date.now() - this._mutatingAt < 900) return;
      this._pollBusy = true;
      try {
        const reqAt = Date.now();
        const room = await this._fetchJson(`shaft_rooms/${this.roomCode}`);
        if (this._mutatingAt && this._mutatingAt > reqAt) return;
        if (room && room.code) {
          this.roomData = room;
          this.isHost = room.hostId === this.playerId;
          if (this.onRoomUpdate) this.onRoomUpdate(room);
          if (room.status === "playing" && this.getHumanCount() >= 2 && !this._shadowEs) {
            this._startShadowStream();
          } else if (room.status !== "playing" && this._shadowEs) {
            this._stopShadowStream();
          }
        }
      } catch {}
      finally { this._pollBusy = false; }
    };

    const pollShadows = async () => {
      if (!this.roomCode || !this.isRtdbReady || !this.roomData || this.roomData.status !== "playing") return;
      if (this.getHumanCount() < 2 || this._shadowPollBusy) return;
      if (!this._shadowEs) this._startShadowStream();
      if (this._shadowEs && this._shadowEs.readyState === 1) return;
      this._shadowPollBusy = true;
      try {
        const sh = await this._fetchJson(`shaft_rooms/${this.roomCode}/shadows`);
        if (sh && this.onShadowsUpdate) this.onShadowsUpdate(sh);
      } catch {}
      finally { this._shadowPollBusy = false; }
    };

    this.pollTimer = setInterval(pollRoom, 550);
    this.shadowTimer = setInterval(pollShadows, 90);
  }

  stopPolling() {
    if (this.pollTimer) { clearInterval(this.pollTimer); this.pollTimer = null; }
    if (this.shadowTimer) { clearInterval(this.shadowTimer); this.shadowTimer = null; }
    this._stopShadowStream();
  }

  async leaveRoom() {
    const code = this.roomCode;
    const pid = this.playerId;
    this.stopPolling();
    if (code && pid && this.isRtdbReady) {
      try {
        await this._fetchJson(`shaft_rooms/${code}/players/${pid}`, { method: "DELETE" });
      } catch {}
    }
    this.roomCode = "";
    this.roomData = null;
    this.isHost = false;
  }

  leaveRoomBeacon() {
    const code = this.roomCode;
    const pid = this.playerId;
    this.stopPolling();
    if (code && pid && this.isRtdbReady && this.rtdbUrl) {
      try {
        fetch(`${this.rtdbUrl}/shaft_rooms/${encodeURIComponent(code)}/players/${encodeURIComponent(pid)}.json`, {
          method: "DELETE",
          keepalive: true
        }).catch(() => {});
      } catch {}
    }
    this.roomCode = "";
    this.roomData = null;
    this.isHost = false;
  }
}
