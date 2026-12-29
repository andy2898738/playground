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
    this.playerId = "";
    this.isHost = false;
    this.roomData = null;
    this.pollTimer = null;
    this.raceSyncTimer = null;
    this.racePollTimer = null;
    this.onRoomUpdate = null;
    this.onRemoteRaceUpdate = null;
    this._pushBusy = false;
    this._pollBusy = false;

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
          } else if (d.type === "RACE_STATE" && this.onRemoteRaceUpdate) {
            this.onRemoteRaceUpdate({
              players: d.players || null,
              ai: d.ai || null
            });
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
        if (Number.isFinite(srvMs) && srvMs > 0) {
          this.clockOffsetMs = Date.now() - srvMs;
        }
      }
    } catch (e) {}
  }

  async _rtdbPut(path, data) {
    if (!this.rtdbUrl) return null;
    const res = await fetch(`${this.rtdbUrl}/${path}.json`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    this._syncClock(res);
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
    this._syncClock(res);
    if (!res.ok) throw new Error(`RTDB PATCH ${res.status}`);
    return res.json();
  }

  async _rtdbGet(path) {
    if (!this.rtdbUrl) return null;
    const res = await fetch(`${this.rtdbUrl}/${path}.json`);
    this._syncClock(res);
    if (!res.ok) return null;
    return res.json();
  }

  async createRoom({ hostId, hostName, kartId = "formula", trackId, mode, teamMode = false, entryFee, aiCount = 0 }) {
    this.cleanup();
    const code = this.genRoomCode();
    this.roomCode = code;
    this.playerId = hostId;
    this.isHost = true;

    const now = Date.now();
    this.roomData = {
      code,
      hostId,
      trackId,
      mode,
      teamMode: !!teamMode,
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
          team: "red",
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
    this.playerId = playerId;
    this.isHost = false;

    if (this.isRtdbReady) {
      try {
        const existing = await this._rtdbGet(`kartRooms/${cleanCode}`);
        if (!existing || !existing.code) {
          return { ok: false, error: "找不到該房間或已結束" };
        }
        const existingPlayers = existing.players || {};
        if (!existingPlayers[playerId] && Object.keys(existingPlayers).length >= 10) {
          return { ok: false, error: "房間已滿（上限 10 人）" };
        }
        let redCount = 0;
        let blueCount = 0;
        Object.values(existingPlayers).forEach((p) => {
          if (p && p.team === "blue") blueCount += 1;
          else redCount += 1;
        });
        const assignedTeam = (existingPlayers[playerId] && existingPlayers[playerId].team) || (redCount <= blueCount ? "red" : "blue");
        const now = Date.now();
        const rec = {
          id: playerId,
          name: playerName,
          kartId,
          team: assignedTeam,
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
      aiCount: 0,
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

  async updatePlayerKart(kartId) {
    if (!this.roomData || !this.playerId) return;
    if (this.roomData.players && this.roomData.players[this.playerId]) {
      this.roomData.players[this.playerId].kartId = kartId;
    }
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`, { kartId });
      } catch (e) {}
    }
    this._broadcastLocal();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
  }

  async updatePlayerTeam(team) {
    if (!this.roomData || !this.playerId) return;
    const cleanTeam = team === "blue" ? "blue" : "red";
    if (this.roomData.players && this.roomData.players[this.playerId]) {
      this.roomData.players[this.playerId].team = cleanTeam;
    }
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._rtdbPatch(`kartRooms/${this.roomCode}/players/${this.playerId}`, { team: cleanTeam });
      } catch (e) {}
    }
    this._broadcastLocal();
    if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
  }

  async fillAI(count = 9) {
    await this.updateRoomConfig({ aiCount: Math.max(0, Math.min(9, count)) });
  }

  async startRace() {
    if (this.isRtdbReady && this.roomCode) {
      try {
        await this._rtdbPut(`kartRooms/${this.roomCode}/raceState`, null);
        await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`, null);
        const srv = await this._rtdbPatch(`kartRooms/${this.roomCode}`, {
          status: "racing",
          startedAt: { ".sv": "timestamp" },
          updatedAt: Date.now()
        });
        if (this.roomData) {
          this.roomData.status = "racing";
          this.roomData.startedAt = (srv && typeof srv.startedAt === "number") ? srv.startedAt : Date.now();
          this.roomData.updatedAt = Date.now();
        }
        this._broadcastLocal();
        if (this.onRoomUpdate) this.onRoomUpdate(this.roomData);
        return;
      } catch (e) {}
    }
    await this.updateRoomConfig({ status: "racing", startedAt: Date.now() });
  }

  async resetRoomToWaiting() {
    this.stopRaceSync();
    if (!this.roomData) return;
    await this.updateRoomConfig({ status: "waiting" });
  }

  startRaceSync(getSnapshotFn, onRemoteRaceUpdate) {
    this.stopRaceSync();
    this.onRemoteRaceUpdate = onRemoteRaceUpdate;
    if (!this.roomCode || !this.playerId) return;

    this._ssePlayers = {};
    this._sseAi = {};
    let sseHealthy = false;

    const applySsePatch = (store, path, data, isPatch) => {
      const cleanPath = String(path || "/").replace(/^\/+|\/+$/g, "");
      if (!cleanPath) {
        if (isPatch && data && typeof data === "object") {
          Object.assign(store, data);
        } else {
          Object.keys(store).forEach((k) => delete store[k]);
          if (data && typeof data === "object") Object.assign(store, data);
        }
        return;
      }
      const parts = cleanPath.split("/");
      const key = parts[0];
      if (parts.length === 1) {
        if (data === null) {
          delete store[key];
        } else if (isPatch && data && typeof data === "object" && store[key] && typeof store[key] === "object") {
          Object.assign(store[key], data);
        } else {
          store[key] = data;
        }
      } else if (parts.length >= 2) {
        if (!store[key] || typeof store[key] !== "object") store[key] = {};
        if (data === null) delete store[key][parts[1]];
        else store[key][parts[1]] = data;
      }
    };

    const bindRtdbStream = (subPath, store, isAi) => {
      if (typeof EventSource === "undefined" || !this.isRtdbReady) return null;
      try {
        const es = new EventSource(`${this.rtdbUrl}/kartRooms/${this.roomCode}/${subPath}.json`);
        const handleMsg = (ev, isPatch) => {
          try {
            const parsed = JSON.parse(ev.data);
            if (!parsed || typeof parsed !== "object") return;
            applySsePatch(store, parsed.path, parsed.data, isPatch);
            sseHealthy = true;
            if (this.onRemoteRaceUpdate) {
              this.onRemoteRaceUpdate(isAi ? { players: null, ai: store } : { players: store, ai: null });
            }
          } catch (e) {}
        };
        es.addEventListener("put", (e) => handleMsg(e, false));
        es.addEventListener("patch", (e) => handleMsg(e, true));
        es.onerror = () => { sseHealthy = false; };
        return es;
      } catch (e) {
        return null;
      }
    };

    if (this.isRtdbReady) {
      this._raceEs = bindRtdbStream("raceState", this._ssePlayers, false);
      if (!this.isHost) {
        this._aiEs = bindRtdbStream("aiState", this._sseAi, true);
      }
    }

    const pushTick = async () => {
      if (!this.roomCode || !this.playerId || this._pushBusy) return;
      const snap = getSnapshotFn ? getSnapshotFn() : null;
      if (!snap) return;

      if (this.bc) {
        try {
          this.bc.postMessage({
            type: "RACE_STATE",
            roomCode: this.roomCode,
            players: { [this.playerId]: snap.player },
            ai: this.isHost && snap.ai ? snap.ai : null
          });
        } catch (e) {}
      }

      if (!this.isRtdbReady) return;
      this._pushBusy = true;
      try {
        await this._rtdbPut(`kartRooms/${this.roomCode}/raceState/${this.playerId}`, snap.player);
        if (this.isHost && snap.ai) {
          await this._rtdbPut(`kartRooms/${this.roomCode}/aiState`, snap.ai);
        }
      } catch (e) {
      } finally {
        this._pushBusy = false;
      }
    };

    const pollTick = async () => {
      if (!this.roomCode || !this.isRtdbReady || this._pollBusy || sseHealthy) return;
      this._pollBusy = true;
      try {
        const [players, ai] = await Promise.all([
          this._rtdbGet(`kartRooms/${this.roomCode}/raceState`),
          this.isHost ? Promise.resolve(null) : this._rtdbGet(`kartRooms/${this.roomCode}/aiState`)
        ]);
        if (this.onRemoteRaceUpdate && (players || ai)) {
          this.onRemoteRaceUpdate({ players: players || null, ai: ai || null });
        }
      } catch (e) {
      } finally {
        this._pollBusy = false;
      }
    };

    this.raceSyncTimer = setInterval(pushTick, 65);
    if (this.isRtdbReady) {
      this.racePollTimer = setInterval(pollTick, 350);
    }
  }

  stopRaceSync() {
    if (this._raceEs) {
      try { this._raceEs.close(); } catch (e) {}
      this._raceEs = null;
    }
    if (this._aiEs) {
      try { this._aiEs.close(); } catch (e) {}
      this._aiEs = null;
    }
    if (this.raceSyncTimer) {
      clearInterval(this.raceSyncTimer);
      this.raceSyncTimer = null;
    }
    if (this.racePollTimer) {
      clearInterval(this.racePollTimer);
      this.racePollTimer = null;
    }
    this.onRemoteRaceUpdate = null;
    this._pushBusy = false;
    this._pollBusy = false;
  }

  async leaveRoom() {
    const code = this.roomCode;
    const pid = this.playerId;
    if (this.isRtdbReady && code && pid) {
      try {
        await this._rtdbPut(`kartRooms/${code}/players/${pid}`, null);
      } catch (e) {}
    }
    this.cleanup();
  }

  leaveRoomBeacon() {
    const code = this.roomCode;
    const pid = this.playerId;
    if (this.isRtdbReady && this.rtdbUrl && code && pid) {
      try {
        fetch(`${this.rtdbUrl}/kartRooms/${encodeURIComponent(code)}/players/${encodeURIComponent(pid)}.json`, {
          method: "DELETE",
          keepalive: true
        }).catch(() => {});
      } catch (e) {}
    }
    this.cleanup();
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
    }, 700);
  }

  cleanup() {
    this.stopRaceSync();
    if (this.pollTimer) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
    this.roomCode = "";
    this.playerId = "";
    this.isHost = false;
    this.roomData = null;
  }
}
