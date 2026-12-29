import {
  FURNITURE,
  CROPS,
  TREES,
  CRAFT_FURNITURE,
  ALL_PLACEABLE_FURNITURE,
  ANIMALS,
  FISH,
  FISH_DRIFT_LOOT,
  RECIPES,
  ITEMS,
  UPGRADES
} from "./data.js";

const LOCAL_KEY_PREFIX = "tower_camp_v3_";

export function createDefaultCampState() {
  return {
    version: 3,
    ownedFurniture: ["furn_bed", "furn_rug"],
    placedFurniture: ["furn_bed", "furn_rug"],
    upgrades: [],
    plots: Array.from({ length: 24 }, (_, i) => ({
      index: i,
      cropId: null,
      plantedAt: 0,
      watered: false
    })),
    forestPlots: Array.from({ length: 9 }, (_, i) => ({
      index: i,
      treeId: null,
      plantedAt: 0,
      watered: false
    })),
    pond: [],
    fishRecords: {},
    placedDecors: [],
    incubators: [],
    animals: [],
    bag: {
      seed_sweet_potato: 3,
      egg_chicken: 1
    },
    chest: {},
    stats: {
      totalEarned: 0,
      harvestedCrops: 0,
      cookedDishes: 0,
      raisedAnimals: 0,
      caughtFish: 0
    },
    updatedAt: 0
  };
}

function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function mergeCampState(raw) {
  const def = createDefaultCampState();
  if (!raw || typeof raw !== "object") return def;
  const plots = Array.from({ length: 24 }, (_, i) => {
    const p = Array.isArray(raw.plots) && raw.plots[i] ? raw.plots[i] : null;
    return {
      index: i,
      cropId: p && CROPS[p.cropId] ? p.cropId : null,
      plantedAt: p ? Number(p.plantedAt) || 0 : 0,
      watered: Boolean(p && p.watered),
      stolenCount: 0
    };
  });
  const forestPlots = Array.from({ length: 9 }, (_, i) => {
    const p = Array.isArray(raw.forestPlots) && raw.forestPlots[i] ? raw.forestPlots[i] : null;
    return {
      index: i,
      treeId: p && TREES[p.treeId] ? p.treeId : null,
      plantedAt: p ? Number(p.plantedAt) || 0 : 0,
      watered: Boolean(p && p.watered)
    };
  });
  const pond = Array.isArray(raw.pond)
    ? raw.pond
        .filter((f) => f && typeof f === "object" && f.uid && FISH[f.fishId])
        .map((f) => ({
          uid: String(f.uid),
          fishId: String(f.fishId),
          stockedAt: Number(f.stockedAt) || Date.now(),
          fedCount: Number(f.fedCount) || 0,
          fedCropId: f.fedCropId || null,
          fedBoost: typeof f.fedBoost === "number" ? f.fedBoost : 0,
          fedFav: Boolean(f.fedFav),
          isGolden: Boolean(f.isGolden),
          stolenBy: f.stolenBy ? String(f.stolenBy) : null,
          stolenByNick: f.stolenByNick ? String(f.stolenByNick) : null,
          stolenAt: Number(f.stolenAt) || 0
        }))
    : [];
  const fishRecords = {};
  if (raw.fishRecords && typeof raw.fishRecords === "object") {
    for (const fid of Object.keys(FISH)) {
      const rec = raw.fishRecords[fid];
      if (rec && typeof rec === "object") {
        fishRecords[fid] = {
          caughtCount: Math.max(0, Math.round(Number(rec.caughtCount) || 0)),
          maxCm: Math.max(0, Number(rec.maxCm) || 0),
          goldenCount: Math.max(0, Math.round(Number(rec.goldenCount) || 0)),
          bestGrade: ["SS", "S", "A", "B"].includes(rec.bestGrade) ? rec.bestGrade : ""
        };
      }
    }
  }
  const placedDecors = Array.isArray(raw.placedDecors)
    ? raw.placedDecors
        .filter((d) => d && typeof d === "object" && d.uid && (TREES[d.treeId] || ALL_PLACEABLE_FURNITURE.some((f) => f.id === d.furnId)))
        .map((d) => {
          const isTree = Boolean(TREES[d.treeId]);
          return {
            uid: String(d.uid),
            itemId: String(d.itemId || (isTree ? TREES[d.treeId].decorId : d.furnId)),
            ...(isTree ? { treeId: String(d.treeId) } : { furnId: String(d.furnId) }),
            x: Number(d.x) || 0,
            z: Number(d.z) || 0,
            rot: Number(d.rot) || 0
          };
        })
    : [];
  const ownedFurnSet = new Set([...def.ownedFurniture, ...(Array.isArray(raw.ownedFurniture) ? raw.ownedFurniture : [])]);
  const placedFurn = Array.isArray(raw.placedFurniture)
    ? [...new Set(raw.placedFurniture)].filter((id) => FURNITURE.some((f) => f.id === id))
    : [...def.placedFurniture];

  return {
    version: 3,
    ownedFurniture: [...ownedFurnSet],
    placedFurniture: placedFurn,
    upgrades: Array.isArray(raw.upgrades) ? [...new Set(raw.upgrades)] : [],
    plots,
    forestPlots,
    pond,
    fishRecords,
    placedDecors,
    incubators: Array.isArray(raw.incubators) ? raw.incubators.filter((e) => e && ANIMALS[e.animalId]) : [],
    animals: Array.isArray(raw.animals) ? raw.animals.filter((a) => a && ANIMALS[a.animalId]) : [],
    bag: raw.bag && typeof raw.bag === "object" ? { ...raw.bag } : { ...def.bag },
    chest: raw.chest && typeof raw.chest === "object" ? { ...raw.chest } : {},
    stats: { ...def.stats, ...(raw.stats || {}) },
    lastTentClaimAt: Number(raw.lastTentClaimAt) || 0,
    tentLayout: raw.tentLayout && typeof raw.tentLayout === "object"
      ? {
          placed: raw.tentLayout.placed && typeof raw.tentLayout.placed === "object" ? { ...raw.tentLayout.placed } : {},
          customPlaced: Array.isArray(raw.tentLayout.customPlaced) ? raw.tentLayout.customPlaced.map((c) => ({ ...c })) : [],
          partitions: Array.isArray(raw.tentLayout.partitions) ? raw.tentLayout.partitions.map((p) => ({ ...p })) : [],
          themeIdx: typeof raw.tentLayout.themeIdx === "number" ? raw.tentLayout.themeIdx : null
        }
      : null,
    campLayout: raw.campLayout && typeof raw.campLayout === "object" ? raw.campLayout : null,
    visitorLogs: Array.isArray(raw.visitorLogs) ? raw.visitorLogs.slice(0, 25) : [],
    sponsorList: Array.isArray(raw.sponsorList)
      ? raw.sponsorList
          .filter((s) => s && s.fromId && Number(s.amount) > 0)
          .map((s) => ({
            fromId: String(s.fromId),
            fromNick: String(s.fromNick || s.fromId),
            amount: Math.max(1, Math.round(Number(s.amount) || 0)),
            note: s.note ? String(s.note).slice(0, 40) : "",
            at: Number(s.at) || 0
          }))
          .sort((a, b) => (b.amount - a.amount) || (b.at - a.at))
          .slice(0, 50)
      : [],
    sponsorSlogan: typeof raw.sponsorSlogan === "string" ? raw.sponsorSlogan.slice(0, 24) : "",
    lastSeenVisitorAt: Number(raw.lastSeenVisitorAt) || 0,
    visitStats: raw.visitStats && typeof raw.visitStats === "object" ? raw.visitStats : null,
    updatedAt: Number(raw.updatedAt) || 0
  };
}

function mergeSponsorRecord(list, entry) {
  const arr = Array.isArray(list) ? list.map((x) => ({ ...x })) : [];
  const fid = String(entry?.fromId || "").trim();
  const amt = Math.max(0, Math.round(Number(entry?.amount) || 0));
  if (!fid || amt <= 0) return arr;
  const idx = arr.findIndex((x) => x.fromId === fid);
  if (idx >= 0) {
    arr[idx].amount += amt;
    if (entry.fromNick) arr[idx].fromNick = String(entry.fromNick);
    if (entry.note) arr[idx].note = String(entry.note).slice(0, 40);
    arr[idx].at = Math.max(Number(arr[idx].at) || 0, Number(entry.at) || Date.now());
  } else {
    arr.push({
      fromId: fid,
      fromNick: String(entry.fromNick || fid),
      amount: amt,
      note: entry.note ? String(entry.note).slice(0, 40) : "",
      at: Number(entry.at) || Date.now()
    });
  }
  return arr.sort((a, b) => (b.amount - a.amount) || (b.at - a.at)).slice(0, 50);
}

export class CampStore {
  constructor() {
    this.isEmbedded = window.parent && window.parent !== window;
    this.isAuthenticated = false;
    this.playerId = "";
    this.guestId = "guest";
    this.nickname = "求生冒險者";
    this.coins = 100;
    try {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get("offline") !== "1") {
        const cachedAuthId = String(localStorage.getItem("tower_active_auth_id") || "").trim().toLowerCase();
        if (/^[a-z0-9_]{3,20}$/.test(cachedAuthId)) {
          this.isAuthenticated = true;
          this.playerId = cachedAuthId;
          this.nickname = cachedAuthId;
        }
      }
    } catch (e) {}
    this.logs = [];
    this.skyMode = "day";
    this.camp = createDefaultCampState();
    this.listeners = new Set();
    this.toastListeners = new Set();
    this._syncTimer = null;
    this._lastCampMutationAt = 0;
    this._lastSyncReason = "";
    this._sessionInitialized = false;
    this.visitHost = null;
    this._ownCampBackup = null;

    this._loadLocalFallback();
    this._setupBridge();
  }

  _storageKey() {
    return `${LOCAL_KEY_PREFIX}${this.playerId || this.guestId || "local"}`;
  }

  _loadLocalFallback(opts = {}) {
    const skipCoins = Boolean(opts && opts.skipCoins);
    let loadedPlayerCoins = false;
    try {
      if (this.isAuthenticated && this.playerId) {
        const pRaw = localStorage.getItem(`tower_player_${this.playerId}`);
        if (pRaw) {
          const pParsed = JSON.parse(pRaw);
          if (pParsed.nickname) this.nickname = String(pParsed.nickname);
          if (!skipCoins && Number.isFinite(Number(pParsed.coins))) {
            this.coins = Math.max(0, Math.round(Number(pParsed.coins)));
            loadedPlayerCoins = true;
          }
        }
      }
      const raw = localStorage.getItem(this._storageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.camp) this.camp = mergeCampState(parsed.camp);
        if (!skipCoins && !loadedPlayerCoins && Number.isFinite(Number(parsed.coins))) {
          this.coins = Math.max(0, Math.round(Number(parsed.coins)));
        }
        if (parsed.nickname && !this.nickname) this.nickname = String(parsed.nickname);
      }
    } catch (e) {}
  }

  _saveLocal() {
    try {
      localStorage.setItem(
        this._storageKey(),
        JSON.stringify({ coins: this.coins, nickname: this.nickname, camp: this.camp, updatedAt: Date.now() })
      );
    } catch (e) {}
  }

  _setupBridge() {
    try {
      if (window.parent && window.parent.document && window.parent.document.body.classList.contains("day-mode")) {
        this.skyMode = "day";
      }
    } catch (e) {}

    window.addEventListener("message", (ev) => {
      const data = ev && ev.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "TOWER_SESSION_SNAPSHOT") {
        const prevIdentity = `${this.isAuthenticated ? "auth" : "guest"}:${this.playerId || this.guestId || "local"}`;
        this.isAuthenticated = Boolean(data.isAuthenticated);
        this.playerId = data.playerId || "";
        this._hasAuthSnapshot = Boolean(data.isAuthenticated && data.playerId);
        this.guestId = data.guestId || "guest";
        const nextIdentity = `${this.isAuthenticated ? "auth" : "guest"}:${this.playerId || this.guestId || "local"}`;
        const identityChanged = !this._sessionInitialized || prevIdentity !== nextIdentity;

        if (data.skyMode === "day" || data.skyMode === "night") this.skyMode = data.skyMode;
        const pd = data.playerData || {};
        const isOfflineFallbackOverwrite = !identityChanged && this._hasAuthSnapshot && Boolean(data.isOfflineMode);
        const hasAuthoritativeCoins = !isOfflineFallbackOverwrite && Number.isFinite(Number(pd.coins));
        if (hasAuthoritativeCoins) {
          this.coins = Math.max(0, Math.round(Number(pd.coins)));
        }
        if (pd.nickname) this.nickname = String(pd.nickname);
        if (typeof pd.lastClaimDate === "string") this.lastClaimDate = pd.lastClaimDate;
        if (Array.isArray(pd.logs)) this.logs = pd.logs.slice(0, 30);

        const hasPendingLocalCamp = !identityChanged && (
          Boolean(this._syncTimer) ||
          (Date.now() - (this._lastCampMutationAt || 0) < 2500)
        );
        if (!hasPendingLocalCamp && !this.isVisiting()) {
          if (identityChanged) {
            this._loadLocalFallback({ skipCoins: hasAuthoritativeCoins });
          }
          if (pd.camp) {
            const incoming = mergeCampState(pd.camp);
            const localUpdatedAt = Number(this.camp && this.camp.updatedAt) || 0;
            const incomingUpdatedAt = Number(incoming.updatedAt) || 0;
            if (localUpdatedAt === 0 || incomingUpdatedAt >= localUpdatedAt) {
              this.camp = incoming;
            } else if (this._hasAuthSnapshot) {
              this._flushSync();
            }
          } else if (this._hasAuthSnapshot && !this._initialCampBootSynced) {
            this._initialCampBootSynced = true;
            setTimeout(() => {
              if (this._hasAuthSnapshot && !this.isVisiting()) this._flushSync();
            }, 400);
          }
        }
        this._sessionInitialized = true;

        this._saveLocal();
        this.emit();
      } else if (data.type === "TOWER_HUB_BADGES") {
        if (Number.isFinite(Number(data.unreadSocial))) this.unreadSocial = Math.max(0, Number(data.unreadSocial));
        if (Number.isFinite(Number(data.onlineCount))) this.onlineCount = Math.max(0, Number(data.onlineCount));
        this.emit();
      } else if (data.type === "TOWER_VISIT_CAMP") {
        if (data.hostId && data.publicCamp) {
          this.enterVisitMode(data.hostId, data.hostNick || data.hostId, data.publicCamp);
        }
      } else if (data.type === "TOWER_CAMP_VISITOR_EVENT") {
        if (data.event) this.applyIncomingVisitAction(data.event);
      } else if (data.type === "TOWER_STEAL_CLAIM_RES") {
        this._resolvePendingSteal(data);
      }
    });

    if (this.isEmbedded) {
      const flushIfPending = () => {
        if (this._syncTimer) this._flushSync();
      };
      window.addEventListener("pagehide", flushIfPending);
      window.addEventListener("beforeunload", flushIfPending);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flushIfPending();
      });
      try {
        window.parent.postMessage({ type: "TOWER_REQUEST_SESSION" }, "*");
      } catch (e) {}
    }
  }

  openHubModal(modal) {
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({ type: "TOWER_OPEN_MODAL", modal }, "*");
        return;
      } catch (e) {}
    }
    window.location.href = "../index.html";
  }

  claimDaily() {
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({ type: "TOWER_CLAIM_DAILY" }, "*");
        return;
      } catch (e) {}
    }
    this.toast("請從主頁開啟以領取每日簽到！");
  }

  claimRelief() {
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({ type: "TOWER_CLAIM_RELIEF" }, "*");
        return;
      } catch (e) {}
    }
    this.toast("請從主頁開啟以領取破產救濟金！");
  }

  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onToast(fn) {
    this.toastListeners.add(fn);
    return () => this.toastListeners.delete(fn);
  }

  toast(msg) {
    this.toastListeners.forEach((fn) => fn(msg));
  }

  emit() {
    this.listeners.forEach((fn) => fn(this));
  }

  _postCoinDelta(delta, reason = "營地收支") {
    const amt = Math.round(Number(delta) || 0);
    if (!amt || !this.isEmbedded) return;
    try {
      window.parent.postMessage(
        {
          type: "TOWER_SYNC_COINS",
          delta: amt,
          coins: this.coins,
          floor: "1F",
          reason: String(reason || "營地收支").slice(0, 40),
          fromAuth: Boolean(this._hasAuthSnapshot),
          expectedPlayerId: this.playerId || ""
        },
        "*"
      );
    } catch (e) {}
  }

  _flushSync() {
    if (this._syncTimer) {
      clearTimeout(this._syncTimer);
      this._syncTimer = null;
    }
    if (!this.isEmbedded) return;
    const ownCamp = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    try {
      window.parent.postMessage(
        {
          type: "TOWER_CHILD_PROFILE_SYNC",
          nickname: this.nickname,
          camp: ownCamp,
          fromAuth: Boolean(this._hasAuthSnapshot),
          expectedPlayerId: this.playerId || "",
          persistCloud: Boolean(this._hasAuthSnapshot),
          reason: this._lastSyncReason || ""
        },
        "*"
      );
    } catch (e) {}
  }

  _persistOwnWhileVisiting(reason = "") {
    const now = Date.now();
    this._lastCampMutationAt = now;
    this._lastSyncReason = reason;
    const own = this._ownCampBackup || this.camp;
    if (own && typeof own === "object") {
      own.updatedAt = Math.max(now, (Number(own.updatedAt) || 0) + 1);
    }
    try {
      localStorage.setItem(
        this._storageKey(),
        JSON.stringify({ coins: this.coins, nickname: this.nickname, camp: own, updatedAt: now })
      );
    } catch (e) {}
    this.emit();
    if (this.isEmbedded) {
      if (this._syncTimer) clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => this._flushSync(), 120);
    }
  }

  isVisiting() {
    return Boolean(this.visitHost && this.visitHost.hostId);
  }

  enterVisitMode(hostId, hostNick, publicCamp) {
    if (!hostId || !publicCamp) return false;
    if (!this.isVisiting()) {
      this._ownCampBackup = this.camp;
    }
    this.visitHost = { hostId: String(hostId), hostNick: String(hostNick || hostId) };
    this.camp = mergeCampState(publicCamp);
    this.emit();
    this.toast(`🏡 歡迎來到「${this.visitHost.hostNick}」的營地！`);
    return true;
  }

  exitVisitMode() {
    if (!this.isVisiting()) return false;
    if (this._ownCampBackup) {
      this.camp = this._ownCampBackup;
      this._ownCampBackup = null;
    }
    this.visitHost = null;
    this.emit();
    this.toast("🏕️ 已回到自己的營地！");
    return true;
  }

  _getOwnVisitStats() {
    const own = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    const today = todayKey();
    if (!own.visitStats || own.visitStats.date !== today) {
      own.visitStats = { date: today, stealTotal: 0, waterTotal: 0, perHost: {} };
    }
    if (!own.visitStats.perHost || typeof own.visitStats.perHost !== "object") {
      own.visitStats.perHost = {};
    }
    return own.visitStats;
  }

  getVisitLimits(hostId = this.visitHost?.hostId) {
    const stats = this._getOwnVisitStats();
    const hostRec = (hostId && stats.perHost[hostId]) || { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [], fedFish: [], stolenFish: [] };
    const stolenPlotLen = Array.isArray(hostRec.stolenPlots) ? hostRec.stolenPlots.length : 0;
    const stolenAniLen = Array.isArray(hostRec.stolenAnimals) ? hostRec.stolenAnimals.length : 0;
    const stolenFishLen = Array.isArray(hostRec.stolenFish) ? hostRec.stolenFish.length : 0;
    return {
      waterLeft: Math.max(0, 15 - (Number(stats.waterTotal) || 0)),
      stealLeft: Math.max(0, 10 - (Number(stats.stealTotal) || 0)),
      hostStealLeft: Math.max(0, 3 - (stolenPlotLen + stolenAniLen + stolenFishLen)),
      stolenPlots: Array.isArray(hostRec.stolenPlots) ? hostRec.stolenPlots : [],
      wateredPlots: Array.isArray(hostRec.wateredPlots) ? hostRec.wateredPlots : [],
      fedAnimals: Array.isArray(hostRec.fedAnimals) ? hostRec.fedAnimals : [],
      stolenAnimals: Array.isArray(hostRec.stolenAnimals) ? hostRec.stolenAnimals : [],
      fedFish: Array.isArray(hostRec.fedFish) ? hostRec.fedFish : [],
      stolenFish: Array.isArray(hostRec.stolenFish) ? hostRec.stolenFish : []
    };
  }

  helpWaterFriendPlot(plotIndex) {
    if (!this.isVisiting()) return false;
    const hostId = this.visitHost.hostId;
    const plot = this.camp.plots[plotIndex];
    if (!plot || !plot.cropId || plot.watered) return false;
    if (this.getPlotProgress(plot).state === "ready") return false;
    const lim = this.getVisitLimits(hostId);
    if (lim.waterLeft <= 0) {
      this.toast("💧 今日愛心幫忙（澆水／餵食）次數已達上限（15 次）！");
      return false;
    }
    if (lim.wateredPlots.includes(plotIndex)) {
      this.toast("💧 今天已經幫這格澆過水了！");
      return false;
    }
    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [] };
    if (!Array.isArray(stats.perHost[hostId].wateredPlots)) stats.perHost[hostId].wateredPlots = [];
    stats.perHost[hostId].wateredPlots.push(plotIndex);
    stats.waterTotal = (Number(stats.waterTotal) || 0) + 1;
    plot.watered = true;
    this.coins = Math.round(this.coins + 10);
    this._postCoinDelta(10, `幫好友 ${this.visitHost.hostNick} 澆水小費`);
    const crop = CROPS[plot.cropId] || { id: plot.cropId, name: "作物", icon: "🌱" };
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({
          type: "TOWER_CAMP_SOCIAL_ACTION",
          targetId: hostId,
          action: "water",
          plotIndex,
          cropId: crop.id,
          cropName: crop.name,
          cropIcon: crop.icon
        }, "*");
      } catch (e) {}
    }
    this._persistOwnWhileVisiting(`幫好友 ${this.visitHost.hostNick} 澆水`);
    this.toast(`💧 幫「${this.visitHost.hostNick}」澆水成功！獲得愛心小費 +10 💰`);
    return true;
  }

  helpFeedFriendAnimal(uid, cropId = null) {
    if (!this.isVisiting()) return false;
    const hostId = this.visitHost.hostId;
    const ani = this.camp.animals.find((x) => x.uid === uid);
    if (!ani || ani.fedCount > 0 || this.getAnimalProgress(ani).ready) return false;
    const lim = this.getVisitLimits(hostId);
    if (lim.waterLeft <= 0) {
      this.toast("🥕 今日愛心幫忙（澆水／餵食）次數已達上限（15 次）！");
      return false;
    }
    if (lim.fedAnimals.includes(uid)) {
      this.toast("🥕 今天已經幫這隻動物餵過食了！");
      return false;
    }
    let cropItemId = null;
    if (cropId) {
      const candidate = cropId.startsWith("crop_") ? cropId : `crop_${cropId}`;
      if (this.getOwnItemCount(candidate) > 0 && ITEMS[candidate]?.category === "crop") {
        cropItemId = candidate;
      }
    } else {
      cropItemId = Object.keys(ITEMS).find((k) => k.startsWith("crop_") && ITEMS[k]?.category === "crop" && this.getOwnItemCount(k) > 0);
    }
    if (!cropItemId) {
      this.toast("🌱 背包與儲物箱都沒有農作物可以餵食，先收成一些作物吧！");
      return false;
    }
    const a = ANIMALS[ani.animalId] || { id: ani.animalId, name: "動物", animalIcon: "🐾" };
    const crop = CROPS[ITEMS[cropItemId].cropId];
    const baseBoost = crop?.feedBoost ?? 0.5;
    const isFav = Boolean(crop && a?.favCrop === crop.id);
    const boost = isFav ? Math.min(0.9, baseBoost * 1.5) : baseBoost;
    const boostPct = Math.round(boost * 100);
    this._consumeOwnItem(cropItemId, 1);

    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [] };
    if (!Array.isArray(stats.perHost[hostId].fedAnimals)) stats.perHost[hostId].fedAnimals = [];
    stats.perHost[hostId].fedAnimals.push(uid);
    stats.waterTotal = (Number(stats.waterTotal) || 0) + 1;

    ani.fedCount = 1;
    ani.fedCropId = crop?.id || null;
    ani.fedBoost = boost;
    ani.fedFav = isFav;
    this.coins = Math.round(this.coins + 10);
    this._postCoinDelta(10, `幫好友 ${this.visitHost.hostNick} 餵食動物小費`);
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({
          type: "TOWER_CAMP_SOCIAL_ACTION",
          targetId: hostId,
          action: "feed_animal",
          animalUid: uid,
          animalId: ani.animalId,
          animalName: a.name,
          animalIcon: a.animalIcon,
          cropId: crop?.id || "",
          cropName: crop?.name || "作物",
          cropIcon: crop?.icon || "🥕",
          fedBoost: boost,
          fedFav: isFav
        }, "*");
      } catch (e) {}
    }
    this._persistOwnWhileVisiting(`幫好友 ${this.visitHost.hostNick} 餵食 ${a.name}`);
    this.toast(
      isFav
        ? `💖 餵食「${this.visitHost.hostNick}」的${a.name}最愛 ${crop.icon}${crop.name}（加速 ${boostPct}%）！小費 +10 💰`
        : `🥕 幫「${this.visitHost.hostNick}」的${a.name}餵食成功（加速 ${boostPct}%）！小費 +10 💰`
    );
    return true;
  }

  stealFriendPlot(plotIndex) {
    if (!this.isVisiting()) return false;
    const hostId = this.visitHost.hostId;
    const plot = this.camp.plots[plotIndex];
    if (!plot || !plot.cropId) return false;
    if (this.getPlotProgress(plot).state !== "ready") return false;
    if ((Number(plot.stolenCount) || 0) >= 1) {
      this.toast("🥷 這格已經被其他訪客偷過囉，留一點給主人吧！");
      return false;
    }
    const lim = this.getVisitLimits(hostId);
    if (lim.stealLeft <= 0) {
      this.toast("🥷 今日偷菜／偷收次數已達上限（10 次），明天再來！");
      return false;
    }
    if (lim.hostStealLeft <= 0) {
      this.toast("🥷 今天對這位好友已經偷夠多啦（每日限 3 次）！");
      return false;
    }
    if (lim.stolenPlots.includes(plotIndex)) {
      this.toast("🥷 這格你已經偷過囉！");
      return false;
    }
    const crop = CROPS[plot.cropId];
    if (!crop) return false;

    if (this.isEmbedded) {
      this._pendingStealMap = this._pendingStealMap || new Map();
      const pendingKey = `plot_${hostId}_${plotIndex}`;
      if (this._pendingStealMap.has(pendingKey)) return false;
      const reqId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      this._pendingStealMap.set(pendingKey, { kind: "plot", reqId, hostId, hostNick: this.visitHost.hostNick, plotIndex, crop });
      try {
        window.parent.postMessage({
          type: "TOWER_STEAL_CLAIM_REQ",
          kind: "plot",
          reqId,
          targetId: hostId,
          plotIndex,
          plantedAt: Number(plot.plantedAt) || 0,
          cropId: crop.id,
          cropName: crop.name,
          cropIcon: crop.icon
        }, "*");
      } catch (e) {
        this._pendingStealMap.delete(pendingKey);
      }
      return true;
    }

    this._grantStealSuccess(hostId, this.visitHost.hostNick, plotIndex, crop);
    return true;
  }

  stealFriendAnimalProd(uid) {
    if (!this.isVisiting()) return false;
    const hostId = this.visitHost.hostId;
    const ani = this.camp.animals.find((x) => x.uid === uid);
    if (!ani) return false;
    const prod = this.getByproductProgress(ani);
    if (!prod || !prod.ready) return false;
    if (prod.stolen) {
      this.toast("🥷 這隻動物本輪的副產物已被其他訪客偷收囉，留一點給主人吧！");
      return false;
    }
    const lim = this.getVisitLimits(hostId);
    if (lim.stealLeft <= 0) {
      this.toast("🥷 今日偷菜／偷收次數已達上限（10 次），明天再來！");
      return false;
    }
    if (lim.hostStealLeft <= 0) {
      this.toast("🥷 今天對這位好友已經偷夠多啦（每日限 3 次）！");
      return false;
    }
    if (lim.stolenAnimals.includes(uid)) {
      this.toast("🥷 這隻動物你已經偷收過囉！");
      return false;
    }
    const a = ANIMALS[ani.animalId] || { name: "動物", animalIcon: "🐾" };

    if (this.isEmbedded) {
      this._pendingStealMap = this._pendingStealMap || new Map();
      const pendingKey = `ani_${hostId}_${uid}`;
      if (this._pendingStealMap.has(pendingKey)) return false;
      const reqId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      this._pendingStealMap.set(pendingKey, {
        kind: "animal_prod",
        reqId,
        hostId,
        hostNick: this.visitHost.hostNick,
        animalUid: uid,
        prodBaseAt: prod.baseAt,
        byproduct: prod.byproduct,
        animalName: a.name
      });
      try {
        window.parent.postMessage({
          type: "TOWER_STEAL_CLAIM_REQ",
          kind: "animal_prod",
          reqId,
          targetId: hostId,
          animalUid: uid,
          prodBaseAt: prod.baseAt,
          prodId: prod.byproduct.id,
          prodName: prod.byproduct.name,
          prodIcon: prod.byproduct.icon,
          animalName: a.name,
          animalIcon: a.animalIcon
        }, "*");
      } catch (e) {
        this._pendingStealMap.delete(pendingKey);
      }
      return true;
    }

    this._grantStealAnimalSuccess(hostId, this.visitHost.hostNick, uid, prod.baseAt, prod.byproduct);
    return true;
  }

  helpFeedFriendFish(uid, cropId = null) {
    if (!this.isVisiting()) return false;
    const hostId = this.visitHost.hostId;
    const pond = Array.isArray(this.camp.pond) ? this.camp.pond : [];
    const slot = pond.find((x) => x.uid === uid);
    if (!slot || slot.fedCount > 0 || this.getFishProgress(slot).ready) return false;
    const lim = this.getVisitLimits(hostId);
    if (lim.waterLeft <= 0) {
      this.toast("🌾 今日愛心幫忙（澆水／餵食／撒餌）次數已達上限（15 次）！");
      return false;
    }
    if (lim.fedFish.includes(uid)) {
      this.toast("🌾 今天已經幫這尾魚撒過餌了！");
      return false;
    }
    let cropItemId = null;
    if (cropId) {
      const candidate = cropId.startsWith("crop_") ? cropId : `crop_${cropId}`;
      if (this.getOwnItemCount(candidate) > 0 && ITEMS[candidate]?.category === "crop") {
        cropItemId = candidate;
      }
    } else {
      cropItemId = Object.keys(ITEMS).find((k) => k.startsWith("crop_") && ITEMS[k]?.category === "crop" && this.getOwnItemCount(k) > 0);
    }
    if (!cropItemId) {
      this.toast("🌱 背包與儲物箱都沒有農作物可以撒餌，先收成一些作物吧！");
      return false;
    }
    const f = FISH[slot.fishId] || { id: slot.fishId, name: "魚兒", icon: "🐟" };
    const crop = CROPS[ITEMS[cropItemId].cropId];
    const baseBoost = crop?.feedBoost ?? 0.5;
    const isFav = Boolean(crop && f?.favCrop === crop.id);
    const boost = isFav ? Math.min(0.9, baseBoost * 1.5) : baseBoost;
    const boostPct = Math.round(boost * 100);
    this._consumeOwnItem(cropItemId, 1);

    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [], fedFish: [], stolenFish: [] };
    if (!Array.isArray(stats.perHost[hostId].fedFish)) stats.perHost[hostId].fedFish = [];
    stats.perHost[hostId].fedFish.push(uid);
    stats.waterTotal = (Number(stats.waterTotal) || 0) + 1;

    slot.fedCount = 1;
    slot.fedCropId = crop?.id || null;
    slot.fedBoost = boost;
    slot.fedFav = isFav;
    this.coins = Math.round(this.coins + 10);
    this._postCoinDelta(10, `幫好友 ${this.visitHost.hostNick} 餵魚小費`);
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({
          type: "TOWER_CAMP_SOCIAL_ACTION",
          targetId: hostId,
          action: "feed_fish",
          fishUid: uid,
          fishId: slot.fishId,
          fishName: f.name,
          fishIcon: f.icon,
          cropId: crop?.id || "",
          cropName: crop?.name || "作物",
          cropIcon: crop?.icon || "🌾",
          fedBoost: boost,
          fedFav: isFav
        }, "*");
      } catch (e) {}
    }
    this._persistOwnWhileVisiting(`幫好友 ${this.visitHost.hostNick} 魚池撒餌`);
    this.toast(
      isFav
        ? `💖 餵中「${this.visitHost.hostNick}」的${f.name}最愛 ${crop.icon}${crop.name}（加速 ${boostPct}%）！小費 +10 💰`
        : `🌾 幫「${this.visitHost.hostNick}」的${f.name}撒餌成功（加速 ${boostPct}%）！小費 +10 💰`
    );
    return true;
  }

  canStealFriendFish(uid) {
    if (!this.isVisiting()) return { ok: false, reason: "僅限拜訪模式偷釣" };
    const hostId = this.visitHost.hostId;
    const pond = Array.isArray(this.camp.pond) ? this.camp.pond : [];
    const slot = pond.find((x) => x.uid === uid);
    if (!slot || !this.getFishProgress(slot).ready) return { ok: false, reason: "這尾魚還沒長大可釣喔！" };
    if (slot.stolenBy) return { ok: false, reason: "🥷 這尾魚已經被其他訪客偷釣過囉，留一點給主人吧！" };
    const lim = this.getVisitLimits(hostId);
    if (lim.stealLeft <= 0) return { ok: false, reason: "🥷 今日偷菜／偷收／偷釣次數已達上限（10 次），明天再來！" };
    if (lim.hostStealLeft <= 0) return { ok: false, reason: "🥷 今天對這位好友已經偷夠多啦（每日限 3 次）！" };
    if (lim.stolenFish.includes(uid)) return { ok: false, reason: "🥷 這尾魚你已經偷釣過囉！" };
    return { ok: true, slot, fish: FISH[slot.fishId] };
  }

  stealFriendFish(uid) {
    const check = this.canStealFriendFish(uid);
    if (!check.ok) {
      if (check.reason) this.toast(check.reason);
      return false;
    }
    const hostId = this.visitHost.hostId;
    const slot = check.slot;
    const f = check.fish;
    if (!f) return false;

    if (this.isEmbedded) {
      this._pendingStealMap = this._pendingStealMap || new Map();
      const pendingKey = `fish_${hostId}_${uid}`;
      if (this._pendingStealMap.has(pendingKey)) return false;
      const reqId = `req_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      this._pendingStealMap.set(pendingKey, {
        kind: "pond_fish",
        reqId,
        hostId,
        hostNick: this.visitHost.hostNick,
        fishUid: uid,
        stockedAt: Number(slot.stockedAt) || 0,
        fish: f
      });
      try {
        window.parent.postMessage({
          type: "TOWER_STEAL_CLAIM_REQ",
          kind: "pond_fish",
          reqId,
          targetId: hostId,
          fishUid: uid,
          stockedAt: Number(slot.stockedAt) || 0,
          fishId: f.id,
          fishName: f.name,
          fishIcon: f.icon
        }, "*");
      } catch (e) {
        this._pendingStealMap.delete(pendingKey);
      }
      return true;
    }

    this._grantStealFishSuccess(hostId, this.visitHost.hostNick, uid, f);
    return true;
  }

  _resolvePendingSteal(data) {
    if (!this._pendingStealMap || !data) return;
    const isAni = data.kind === "animal_prod";
    const isFish = data.kind === "pond_fish";
    const key = isFish
      ? `fish_${data.targetId}_${data.fishUid}`
      : isAni
        ? `ani_${data.targetId}_${data.animalUid}`
        : `plot_${data.targetId}_${Number(data.plotIndex)}`;
    const pending = this._pendingStealMap.get(key);
    if (!pending || (data.reqId && pending.reqId !== data.reqId)) return;
    this._pendingStealMap.delete(key);
    if (data.ok) {
      if (pending.kind === "pond_fish") {
        this._grantStealFishSuccess(pending.hostId, pending.hostNick, pending.fishUid, pending.fish);
      } else if (pending.kind === "animal_prod") {
        this._grantStealAnimalSuccess(pending.hostId, pending.hostNick, pending.animalUid, pending.prodBaseAt, pending.byproduct);
      } else {
        this._grantStealSuccess(pending.hostId, pending.hostNick, pending.plotIndex, pending.crop);
      }
    } else {
      if (pending.kind === "pond_fish") {
        const slot = this.isVisiting() && this.visitHost.hostId === pending.hostId && Array.isArray(this.camp.pond)
          ? this.camp.pond.find((x) => x.uid === pending.fishUid)
          : null;
        if (slot) {
          slot.stolenBy = "someone";
          slot.stolenByNick = "其他好友";
          slot.stolenAt = Date.now();
        }
      } else if (pending.kind === "animal_prod") {
        const ani = this.isVisiting() && this.visitHost.hostId === pending.hostId
          ? this.camp.animals.find((x) => x.uid === pending.animalUid)
          : null;
        if (ani) {
          ani.lastProdAt = Date.now();
          ani.stolenProdBaseAt = 0;
        }
      } else if (this.isVisiting() && this.visitHost.hostId === pending.hostId && this.camp.plots[pending.plotIndex]) {
        const pl = this.camp.plots[pending.plotIndex];
        pl.cropId = null;
        pl.plantedAt = 0;
        pl.watered = false;
        pl.stolenCount = 0;
      }
      this.emit();
      this.toast("🥷 慢了一步，剛剛已經被其他好友偷走囉！");
    }
  }

  _grantStealSuccess(hostId, hostNick, plotIndex, crop) {
    const own = this._ownCampBackup || this.camp;
    if (!own.bag || typeof own.bag !== "object") own.bag = {};
    const key = `crop_${crop.id}`;
    own.bag[key] = (Number(own.bag[key]) || 0) + 1;

    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [], fedFish: [], stolenFish: [] };
    if (!Array.isArray(stats.perHost[hostId].stolenPlots)) stats.perHost[hostId].stolenPlots = [];
    if (!stats.perHost[hostId].stolenPlots.includes(plotIndex)) {
      stats.perHost[hostId].stolenPlots.push(plotIndex);
    }
    stats.stealTotal = (Number(stats.stealTotal) || 0) + 1;
    if (this.isVisiting() && this.visitHost.hostId === hostId && this.camp.plots[plotIndex]) {
      const pl = this.camp.plots[plotIndex];
      pl.cropId = null;
      pl.plantedAt = 0;
      pl.watered = false;
      pl.stolenCount = 0;
    }
    this._persistOwnWhileVisiting(`向好友 ${hostNick} 偷菜 ${crop.name}`);
    this.toast(`🥷 偷菜成功！獲得 ${crop.icon} ${crop.name} ×1！`);
  }

  _grantStealAnimalSuccess(hostId, hostNick, animalUid, prodBaseAt, byproduct) {
    const own = this._ownCampBackup || this.camp;
    if (!own.bag || typeof own.bag !== "object") own.bag = {};
    const key = byproduct.id;
    own.bag[key] = (Number(own.bag[key]) || 0) + 1;

    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [], fedFish: [], stolenFish: [] };
    if (!Array.isArray(stats.perHost[hostId].stolenAnimals)) stats.perHost[hostId].stolenAnimals = [];
    if (!stats.perHost[hostId].stolenAnimals.includes(animalUid)) {
      stats.perHost[hostId].stolenAnimals.push(animalUid);
    }
    stats.stealTotal = (Number(stats.stealTotal) || 0) + 1;
    if (this.isVisiting() && this.visitHost.hostId === hostId) {
      const ani = this.camp.animals.find((x) => x.uid === animalUid);
      if (ani) {
        ani.lastProdAt = Date.now();
        ani.stolenProdBaseAt = 0;
      }
    }
    this._persistOwnWhileVisiting(`向好友 ${hostNick} 偷收 ${byproduct.name}`);
    this.toast(`🥷 偷收成功！獲得 ${byproduct.icon} ${byproduct.name} ×1！`);
  }

  _grantStealFishSuccess(hostId, hostNick, fishUid, fish) {
    const own = this._ownCampBackup || this.camp;
    if (!own.bag || typeof own.bag !== "object") own.bag = {};
    const key = `fish_${fish.id}`;
    own.bag[key] = (Number(own.bag[key]) || 0) + 1;

    const stats = this._getOwnVisitStats();
    if (!stats.perHost[hostId]) stats.perHost[hostId] = { stolenPlots: [], wateredPlots: [], fedAnimals: [], stolenAnimals: [], fedFish: [], stolenFish: [] };
    if (!Array.isArray(stats.perHost[hostId].stolenFish)) stats.perHost[hostId].stolenFish = [];
    if (!stats.perHost[hostId].stolenFish.includes(fishUid)) {
      stats.perHost[hostId].stolenFish.push(fishUid);
    }
    stats.stealTotal = (Number(stats.stealTotal) || 0) + 1;
    if (this.isVisiting() && this.visitHost.hostId === hostId && Array.isArray(this.camp.pond)) {
      const slot = this.camp.pond.find((x) => x.uid === fishUid);
      if (slot) {
        slot.stolenBy = this.playerId || this.guestId || "visitor";
        slot.stolenByNick = this.nickname || "你";
        slot.stolenAt = Date.now();
      }
    }
    this._persistOwnWhileVisiting(`向好友 ${hostNick} 偷釣 ${fish.name}`);
    this.toast(`🥷 偷釣成功！拉走一尾 ${fish.icon} ${fish.name} ×1！（原主人的魚仍留池中）`);
  }

  getSponsorList() {
    const list = Array.isArray(this.camp?.sponsorList) ? this.camp.sponsorList : [];
    return [...list].sort((a, b) => (Number(b.amount) - Number(a.amount)) || (Number(b.at) - Number(a.at)));
  }

  setSponsorSlogan(rawText) {
    if (this.isVisiting()) return false;
    const normalized = String(rawText || "").replace(/\r\n/g, "\n").trim();
    const lines = normalized.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 3);
    let out = "";
    let count = 0;
    for (let i = 0; i < lines.length; i++) {
      let lineOut = "";
      for (const ch of lines[i]) {
        if (count >= 10) break;
        lineOut += ch;
        count++;
      }
      if (lineOut) out += (out ? "\n" : "") + lineOut;
      if (count >= 10) break;
    }
    this.camp.sponsorSlogan = out;
    this.persist("更新贊助箱標語");
    this.emit();
    this.toast(out ? "已更新贊助箱拉贊標語！" : "已重設為預設贊助標語");
    return true;
  }

  sponsorHost(rawAmount, note = "") {
    if (!this.isVisiting() || !this.visitHost) {
      this.toast("只能在拜訪好友營地時贊助喔！");
      return false;
    }
    const amount = Math.floor(Number(rawAmount) || 0);
    if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
      this.toast("單次贊助金額須為 1 ～ 100,000 幣");
      return false;
    }
    if (this.coins < amount) {
      this.toast(`金幣不足！目前持有 ${this.coins} 幣`);
      return false;
    }
    const cleanNote = String(note || "").trim().slice(0, 40);
    const hostId = this.visitHost.hostId;
    const hostNick = this.visitHost.hostNick || hostId;

    // 1. 扣除訪客金幣
    this.mutateCoins(-amount, `贊助好友 ${hostNick}`);
    this._persistOwnWhileVisiting(`贊助好友 ${hostNick} ${amount} 幣`);

    // 2. 即時更新當前拜訪營地贊助榜（樂觀更新並依金額由高到低排序）
    const entry = {
      fromId: this.playerId || this.guestId || "guest",
      fromNick: this.nickname || this.playerId || "訪客",
      amount,
      note: cleanNote,
      at: Date.now()
    };
    this.camp.sponsorList = mergeSponsorRecord(this.camp.sponsorList, entry);
    this.emit();

    // 3. 透過 Hub 通知地主並將金幣實際匯入地主帳戶
    if (this.isEmbedded) {
      try {
        window.parent.postMessage({
          type: "TOWER_CAMP_SOCIAL_ACTION",
          targetId: hostId,
          action: "sponsor",
          amount,
          note: cleanNote
        }, "*");
      } catch (e) {}
    }
    this.toast(`已贊助「${hostNick}」${amount.toLocaleString()} 金幣！`);
    return true;
  }

  applyIncomingVisitAction(ev) {
    if (!ev) return;
    const targetCamp = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    if (!targetCamp) return;
    if (ev.action === "sponsor") {
      targetCamp.sponsorList = mergeSponsorRecord(targetCamp.sponsorList, {
        fromId: ev.fromId,
        fromNick: ev.fromNick,
        amount: ev.amount,
        note: ev.note,
        at: ev.at
      });
    } else if (ev.action === "feed_fish" || ev.action === "steal_fish") {
      const slot = Array.isArray(targetCamp.pond) ? targetCamp.pond.find((x) => x.uid === ev.fishUid) : null;
      if (slot) {
        if (ev.action === "feed_fish" && (Number(slot.fedCount) || 0) === 0) {
          slot.fedCount = 1;
          slot.fedCropId = ev.cropId || null;
          slot.fedBoost = Number(ev.fedBoost) || 0.5;
          slot.fedFav = Boolean(ev.fedFav);
        } else if (ev.action === "steal_fish" && !slot.stolenBy) {
          slot.stolenBy = String(ev.fromId || "visitor");
          slot.stolenByNick = String(ev.fromNick || "訪客");
          slot.stolenAt = Number(ev.at) || Date.now();
        }
      }
    } else if (ev.action === "feed_animal" || ev.action === "steal_prod") {
      const ani = Array.isArray(targetCamp.animals) ? targetCamp.animals.find((x) => x.uid === ev.animalUid) : null;
      if (ani) {
        if (ev.action === "feed_animal" && (Number(ani.fedCount) || 0) === 0) {
          ani.fedCount = 1;
          ani.fedCropId = ev.cropId || null;
          ani.fedBoost = Number(ev.fedBoost) || 0.5;
          ani.fedFav = Boolean(ev.fedFav);
        } else if (ev.action === "steal_prod") {
          const baseAt = Number(ev.prodBaseAt) || 0;
          if (!(typeof ani.lastProdAt === "number" && ani.lastProdAt > baseAt)) {
            ani.lastProdAt = Number(ev.stolenAt || ev.at) || Date.now();
            ani.stolenProdBaseAt = 0;
          }
        }
      }
    } else {
      const idx = Number(ev.plotIndex);
      if (Array.isArray(targetCamp.plots) && Number.isInteger(idx) && targetCamp.plots[idx] && targetCamp.plots[idx].cropId) {
        const pl = targetCamp.plots[idx];
        if (ev.action === "water") pl.watered = true;
        if (ev.action === "steal" && (!ev.plantedAt || Number(pl.plantedAt) === Number(ev.plantedAt))) {
          pl.cropId = null;
          pl.plantedAt = 0;
          pl.watered = false;
          pl.stolenCount = 0;
        }
      }
    }
    const logs = Array.isArray(targetCamp.visitorLogs) ? targetCamp.visitorLogs : [];
    const alreadyExists = logs.some((x) => x && x.fromId === ev.fromId && x.action === ev.action && Number(x.at) === Number(ev.at));
    if (!alreadyExists) {
      logs.unshift(ev);
    }
    logs.sort((a, b) => (Number(b?.at) || 0) - (Number(a?.at) || 0));
    targetCamp.visitorLogs = logs.slice(0, 25);
    targetCamp.updatedAt = Math.max(Date.now(), (Number(targetCamp.updatedAt) || 0) + 1);
    this._saveLocal();
    this.emit();
    if (this.isEmbedded && this._syncTimer) {
      clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => this._flushSync(), 120);
    }
  }

  getUnreadVisitorSummary() {
    const own = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    const logs = Array.isArray(own?.visitorLogs) ? own.visitorLogs : [];
    const seenAt = Number(own?.lastSeenVisitorAt) || 0;
    const unread = logs.filter((ev) => (Number(ev.at) || 0) > seenAt);
    const stealCount = unread.filter((ev) => ev.action === "steal" || ev.action === "steal_prod" || ev.action === "steal_fish").length;
    const waterCount = unread.filter((ev) => ev.action === "water" || ev.action === "feed_animal" || ev.action === "feed_fish").length;
    return { total: unread.length, stealCount, waterCount };
  }

  markVisitorsSeen() {
    const own = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    if (!own) return;
    const logs = Array.isArray(own.visitorLogs) ? own.visitorLogs : [];
    const latestAt = logs.reduce((m, ev) => Math.max(m, Number(ev.at) || 0), 0);
    const nextAt = Math.max(Date.now(), latestAt);
    if ((Number(own.lastSeenVisitorAt) || 0) < nextAt) {
      own.lastSeenVisitorAt = nextAt;
      if (!this.isVisiting()) this.persist("已查看訪客紀錄");
      else this._persistOwnWhileVisiting("已查看訪客紀錄");
    }
  }

  persist(reason = "") {
    if (this.isVisiting()) {
      this._persistOwnWhileVisiting(reason);
      return;
    }
    const now = Date.now();
    this._lastCampMutationAt = now;
    this._lastSyncReason = reason;
    if (this.camp && typeof this.camp === "object") {
      this.camp.updatedAt = Math.max(now, (Number(this.camp.updatedAt) || 0) + 1);
    }
    this._saveLocal();
    this.emit();

    if (this.isEmbedded) {
      if (this._syncTimer) clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => this._flushSync(), 120);
    }
  }

  exitToLobby() {
    if (this._hasAuthSnapshot || !this.isEmbedded) {
      this.persist("前往空島大廳總覽");
      this._flushSync();
    }
    if (this.isEmbedded) {
      window.parent.postMessage({ type: "TOWER_EXIT_GAME", targetFloor: "OVERVIEW" }, "*");
    } else {
      window.location.href = "../index.html";
    }
  }

  flyToFloor(targetFloor) {
    if (this._hasAuthSnapshot || !this.isEmbedded) {
      this.persist(`搭乘飛艇前往 ${targetFloor}`);
      this._flushSync();
    }
    if (this.isEmbedded) {
      window.parent.postMessage({ type: "TOWER_SWITCH_FLOOR", targetFloor }, "*");
    } else {
      window.location.href = `../index.html?floor=${encodeURIComponent(targetFloor)}`;
    }
  }

  addLog(delta, label) {
    const entry = {
      time: new Date().toLocaleTimeString("zh-TW", { hour12: false, hour: "2-digit", minute: "2-digit" }),
      floor: "1F",
      delta,
      reason: label,
      label
    };
    this.logs = [entry, ...(this.logs || [])].slice(0, 30);
  }

  mutateCoins(delta, label = "") {
    const prev = Math.max(0, Math.round(Number(this.coins) || 0));
    const next = Math.round(prev + delta);
    if (next < 0) return false;
    const appliedDelta = next - prev;
    this.coins = next;
    if (appliedDelta > 0) this.camp.stats.totalEarned += appliedDelta;
    if (label) this.addLog(appliedDelta, label);
    this._postCoinDelta(appliedDelta, label || "營地收支");
    this.persist(label);
    return true;
  }

  hasUpgrade(id) { return this.camp.upgrades.includes(id); }
  hasSecondFarm() { return this.hasUpgrade("farm2_unlock"); }
  hasSecondPen() { return this.hasUpgrade("pen2_unlock"); }
  getFarm1UnlockedCount() {
    if (this.hasUpgrade("farm_12")) return 12;
    if (this.hasUpgrade("farm_9")) return 9;
    return 6;
  }
  getFarm2UnlockedCount() {
    if (!this.hasSecondFarm()) return 0;
    if (this.hasUpgrade("farm2_12")) return 12;
    if (this.hasUpgrade("farm2_9")) return 9;
    return 6;
  }
  isPlotUnlocked(plotIndex) {
    if (plotIndex >= 0 && plotIndex < 12) return plotIndex < this.getFarm1UnlockedCount();
    if (plotIndex >= 12 && plotIndex < 24) return (plotIndex - 12) < this.getFarm2UnlockedCount();
    return false;
  }
  getUnlockedPlotCount() { return this.getFarm1UnlockedCount() + this.getFarm2UnlockedCount(); }
  getPen1Capacity() {
    if (this.hasUpgrade("pen_9")) return 9;
    if (this.hasUpgrade("pen_6")) return 6;
    return 3;
  }
  getPen2Capacity() {
    if (!this.hasSecondPen()) return 0;
    if (this.hasUpgrade("pen2_9")) return 9;
    if (this.hasUpgrade("pen2_6")) return 6;
    return 3;
  }
  getPenCapacity() { return this.getPen1Capacity() + this.getPen2Capacity(); }
  getChestCapacity() {
    if (this.hasUpgrade("chest_100")) return 100;
    if (this.hasUpgrade("chest_80")) return 80;
    if (this.hasUpgrade("chest_60")) return 60;
    if (this.hasUpgrade("chest_40")) return 40;
    return 20;
  }
  getTentLevel() {
    if (this.hasUpgrade("tent_lv4")) return 4;
    if (this.hasUpgrade("tent_lv3")) return 3;
    if (this.hasUpgrade("tent_lv2")) return 2;
    return 1;
  }
  getTentBuffs() {
    const lv = this.getTentLevel();
    if (lv === 4) return { level: 4, name: "石砌莊園宅邸", incomePerHour: 200, maxHours: 24, sellBonusPct: 25 };
    if (lv === 3) return { level: 3, name: "溫馨原木小屋", incomePerHour: 80, maxHours: 12, sellBonusPct: 12 };
    if (lv === 2) return { level: 2, name: "雙層帆布大帳篷", incomePerHour: 30, maxHours: 12, sellBonusPct: 5 };
    return { level: 1, name: "冒險帆布帳篷", incomePerHour: 0, maxHours: 0, sellBonusPct: 0 };
  }
  getTentAccumulatedIncome(now = Date.now()) {
    const buff = this.getTentBuffs();
    if (buff.incomePerHour <= 0) return { coins: 0, hours: 0, maxCoins: 0, ...buff };
    const last = Number(this.camp.lastTentClaimAt) || now;
    const hours = Math.min(buff.maxHours, Math.max(0, (now - last) / 3600000));
    const coins = Math.floor(hours * buff.incomePerHour);
    return { coins, hours, maxCoins: buff.incomePerHour * buff.maxHours, ...buff };
  }
  claimTentIncome() {
    const info = this.getTentAccumulatedIncome();
    if (info.incomePerHour <= 0) {
      this.toast("⛺ 升級至 Lv.2 大帳篷即可開啟固定收益！");
      return 0;
    }
    if (info.coins <= 0) {
      this.toast(`⏳ 目前累積中，每小時產出 +${info.incomePerHour} 幣！`);
      return 0;
    }
    this.camp.lastTentClaimAt = Date.now();
    this.mutateCoins(info.coins, `帳篷固定收益（Lv.${info.level}）`);
    this.toast(`🏠 領取營地固定收益 +${info.coins} 幣！`);
    return info.coins;
  }
  getSellPriceWithBuff(basePrice) {
    const pct = this.getTentBuffs().sellBonusPct;
    return Math.round(basePrice * (1 + pct / 100));
  }
  saveTentLayout(layout) {
    this.camp.tentLayout = layout;
    this.persist("調整帳篷內裝");
  }
  getTotalChestCount() { return Object.values(this.camp.chest).reduce((a, b) => a + (Number(b) || 0), 0); }

  getTotalItemCount(itemId) {
    return (this.camp.bag[itemId] || 0) + (this.camp.chest[itemId] || 0);
  }

  getOwnItemCount(itemId) {
    const own = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    return ((own?.bag && own.bag[itemId]) || 0) + ((own?.chest && own.chest[itemId]) || 0);
  }

  _consumeOwnItem(itemId, qty = 1) {
    const own = this.isVisiting() && this._ownCampBackup ? this._ownCampBackup : this.camp;
    if (!own || qty <= 0 || this.getOwnItemCount(itemId) < qty) return false;
    if (!own.bag) own.bag = {};
    if (!own.chest) own.chest = {};
    const inBag = own.bag[itemId] || 0;
    const fromBag = Math.min(inBag, qty);
    const fromChest = qty - fromBag;
    if (fromBag > 0) {
      own.bag[itemId] = (own.bag[itemId] || 0) - fromBag;
      if (own.bag[itemId] <= 0) delete own.bag[itemId];
    }
    if (fromChest > 0) {
      own.chest[itemId] = (own.chest[itemId] || 0) - fromChest;
      if (own.chest[itemId] <= 0) delete own.chest[itemId];
    }
    return true;
  }

  consumeItem(itemId, qty = 1) {
    if (qty <= 0 || this.getTotalItemCount(itemId) < qty) return false;
    const inBag = this.camp.bag[itemId] || 0;
    const fromBag = Math.min(inBag, qty);
    const fromChest = qty - fromBag;
    if (fromBag > 0) this.addItem("bag", itemId, -fromBag);
    if (fromChest > 0) this.addItem("chest", itemId, -fromChest);
    return true;
  }

  addItem(target, itemId, qty = 1) {
    const bag = target === "chest" ? this.camp.chest : this.camp.bag;
    bag[itemId] = (bag[itemId] || 0) + qty;
    if (bag[itemId] <= 0) delete bag[itemId];
  }

  saveAvatar(avatarCfg, markCreated = true) {
    this.camp.avatar = { ...this.camp.avatar, ...avatarCfg };
    if (markCreated) this.camp.created = true;
    this.persist("更新角色外觀");
    this.toast("✨ 角色造型已儲存！");
  }

  buyOrEquipOutfit(slot, itemId) {
    const list = OUTFIT_SLOTS[slot] || [];
    const item = list.find((x) => x.id === itemId);
    if (!item) return false;
    const owned = this.camp.ownedOutfits.includes(itemId);
    if (!owned) {
      if (this.coins < item.price) {
        this.toast(`💰 金幣不足！需要 ${item.price} 幣`);
        return false;
      }
      this.mutateCoins(-item.price, `購買服裝：${item.name}`);
      this.camp.ownedOutfits.push(itemId);
    }
    this.camp.avatar[slot] = itemId;
    this.persist("更換服裝");
    this.toast(owned ? `👕 已換上「${item.name}」` : `🛍️ 已購買並穿上「${item.name}」！`);
    return true;
  }

  // ---- 帳篷布置 ----
  buyOrToggleFurniture(furnId) {
    const f = FURNITURE.find((x) => x.id === furnId);
    if (!f) return false;
    const owned = this.camp.ownedFurniture.includes(furnId);
    if (!owned) {
      if (this.coins < f.price) {
        this.toast(`💰 金幣不足！需要 ${f.price} 幣`);
        return false;
      }
      this.mutateCoins(-f.price, `購買帳篷家具：${f.name}`);
      this.camp.ownedFurniture.push(furnId);
      if (!this.camp.placedFurniture.includes(furnId)) {
        this.camp.placedFurniture.push(furnId);
      }
      this.persist(`購買並擺放 ${f.name}`);
      this.toast(`🛋️ 已購買並擺出「${f.name}」！`);
      return true;
    }
    const idx = this.camp.placedFurniture.indexOf(furnId);
    if (idx >= 0) {
      this.camp.placedFurniture.splice(idx, 1);
      this.toast(`📦 已收起「${f.name}」`);
    } else {
      this.camp.placedFurniture.push(furnId);
      this.toast(`✨ 已擺出「${f.name}」`);
    }
    this.persist("調整帳篷布置");
    return true;
  }

  hasGreenhouse() { return this.hasUpgrade("farm_greenhouse"); }
  hasGreenhouse2() { return this.hasUpgrade("farm2_greenhouse"); }
  hasNursery() { return this.hasUpgrade("pen_nursery"); }
  hasNursery2() { return this.hasUpgrade("pen2_nursery"); }

  // ---- 農地操作 ----
  getPlotProgress(plot, now = Date.now()) {
    if (!plot || !plot.cropId) return { state: "empty", pct: 0, remSec: 0 };
    const crop = CROPS[plot.cropId];
    const hasGH = plot.index >= 12 ? this.hasGreenhouse2() : this.hasGreenhouse();
    let factor = 1;
    if (hasGH) factor *= 0.65;
    if (plot.watered) factor *= 0.8;
    const effectiveGrowSec = crop.growSec * factor;
    const elapsedSec = Math.max(0, (now - plot.plantedAt) / 1000);
    const pct = Math.min(1, elapsedSec / effectiveGrowSec);
    return { state: pct >= 1 ? "ready" : "growing", pct, remSec: Math.max(0, effectiveGrowSec - elapsedSec) };
  }

  plantPlot(plotIndex, cropId) {
    if (!this.isPlotUnlocked(plotIndex)) return false;
    const plot = this.camp.plots[plotIndex];
    const crop = CROPS[cropId];
    if (!plot || !crop || plot.cropId) return false;

    const seedId = `seed_${cropId}`;
    if (this.getTotalItemCount(seedId) > 0) {
      this.consumeItem(seedId, 1);
    } else if (crop.seedPrice === 0) {
      // 免費地瓜苗
    } else if (this.coins >= crop.seedPrice) {
      this.mutateCoins(-crop.seedPrice, `購買並種植 ${crop.seedName}`);
    } else {
      this.toast(`💰 金幣不足（需 ${crop.seedPrice} 幣），可先種免費的🍠地瓜回血！`);
      return false;
    }

    plot.cropId = cropId;
    plot.plantedAt = Date.now();
    plot.watered = false;
    this.persist(`種植 ${crop.name}`);
    this.toast(`🌱 已種下 ${crop.icon} ${crop.name}！`);
    return true;
  }

  waterPlot(plotIndex) {
    const plot = this.camp.plots[plotIndex];
    if (!plot || !plot.cropId || plot.watered) return false;
    plot.watered = true;
    this.persist("農地澆水");
    this.toast("💧 澆水完成！成長速度加快 20%");
    return true;
  }

  waterAllPlots() {
    let count = 0;
    const now = Date.now();
    for (let i = 0; i < 24; i++) {
      if (!this.isPlotUnlocked(i)) continue;
      const p = this.camp.plots[i];
      if (p && p.cropId && !p.watered && this.getPlotProgress(p, now).state !== "ready") {
        p.watered = true;
        count++;
      }
    }
    if (count > 0) {
      this.persist("一鍵澆水");
      this.toast(`💧 已為 ${count} 格作物一鍵澆水！成長速度加快 20%`);
    } else {
      this.toast("💧 目前沒有需要澆水的成長中作物喔！");
    }
    return count;
  }

  harvestPlot(plotIndex) {
    const plot = this.camp.plots[plotIndex];
    if (!plot || !plot.cropId) return false;
    if (this.getPlotProgress(plot).state !== "ready") return false;
    const crop = CROPS[plot.cropId];
    this.addItem("bag", `crop_${crop.id}`, 1);
    plot.cropId = null;
    plot.plantedAt = 0;
    plot.watered = false;
    this.camp.stats.harvestedCrops += 1;
    this.persist(`收成 ${crop.name}`);
    this.toast(`🎉 收成 ${crop.icon} ${crop.name} x1！`);
    return true;
  }

  harvestAllReady() {
    let count = 0;
    const now = Date.now();
    for (let i = 0; i < 24; i++) {
      if (!this.isPlotUnlocked(i)) continue;
      const p = this.camp.plots[i];
      if (p.cropId && this.getPlotProgress(p, now).state === "ready") {
        this.addItem("bag", `crop_${CROPS[p.cropId].id}`, 1);
        p.cropId = null;
        p.plantedAt = 0;
        p.watered = false;
        this.camp.stats.harvestedCrops += 1;
        count++;
      }
    }
    if (count > 0) {
      this.persist("一鍵收成農作物");
      this.toast(`🌾 一鍵收成了 ${count} 格成熟作物！`);
    } else {
      this.toast("🌱 目前還沒有成熟的作物喔！");
    }
    return count;
  }

  // ---- 營火與料理 ----
  canCook(recipe) {
    if (recipe.station === "kitchen" && !this.hasUpgrade("kitchen")) return false;
    return Object.entries(recipe.ingredients).every(([itemId, need]) => this.getTotalItemCount(itemId) >= need);
  }

  cookRecipe(recipeId, perfectBonus = false) {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return false;
    if (recipe.station === "kitchen" && !this.hasUpgrade("kitchen")) {
      const kitchenPrice = UPGRADES.find((u) => u.id === "kitchen")?.price ?? 450;
      this.toast(`🔒 需要先在碼頭商店解鎖「料理台」（${kitchenPrice} 幣）！`);
      return false;
    }
    if (!this.canCook(recipe)) {
      this.toast("🧺 食材不足，快去農地或牧場採收吧！");
      return false;
    }
    Object.entries(recipe.ingredients).forEach(([itemId, need]) => this.consumeItem(itemId, need));
    this.addItem("bag", recipe.id, 1);
    this.camp.stats.cookedDishes += 1;
    if (perfectBonus) {
      const tip = Math.max(5, Math.round(recipe.sellPrice * 0.25));
      this.mutateCoins(tip, `完美火候加成：${recipe.name}`);
      this.toast(`✨ 完美火候！做出 ${recipe.icon} ${recipe.name}，額外獲得 +${tip} 幣小費！`);
    } else {
      this.persist(`料理 ${recipe.name}`);
      this.toast(`🍳 料理完成：${recipe.icon} ${recipe.name} x1！`);
    }
    return true;
  }

  // ---- 動物系統 ----
  getCurrentAnimalSlotsUsed() { return this.camp.incubators.length + this.camp.animals.length; }
  getPenSlotsUsed(pen = 1) {
    const match = (x) => (x.pen === 2 ? 2 : 1) === pen;
    return this.camp.incubators.filter(match).length + this.camp.animals.filter(match).length;
  }

  startIncubate(animalId, targetPen = null) {
    const animal = ANIMALS[animalId];
    if (!animal) return false;
    let pen = targetPen === 2 ? 2 : targetPen === 1 ? 1 : null;
    if (!pen) {
      if (this.getPenSlotsUsed(1) < this.getPen1Capacity()) pen = 1;
      else if (this.hasSecondPen() && this.getPenSlotsUsed(2) < this.getPen2Capacity()) pen = 2;
      else pen = 1;
    }
    if (pen === 2 && !this.hasSecondPen()) return false;
    const cap = pen === 2 ? this.getPen2Capacity() : this.getPen1Capacity();
    if (this.getPenSlotsUsed(pen) >= cap) {
      this.toast(`🏡 第${pen === 2 ? "二" : "一"}牧場已滿（上限 ${cap} 隻），請先收成或擴充圍欄！`);
      return false;
    }
    const eggId = `egg_${animalId}`;
    if (this.getTotalItemCount(eggId) > 0) {
      this.consumeItem(eggId, 1);
    } else if (this.coins >= animal.eggPrice) {
      this.mutateCoins(-animal.eggPrice, `購買並孵化 ${animal.eggName}`);
    } else {
      this.toast(`💰 金幣不足（需 ${animal.eggPrice.toLocaleString()} 幣）！`);
      return false;
    }
    this.camp.incubators.push({ uid: `egg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, animalId, pen, startAt: Date.now() });
    this.persist(`放入孵化：${animal.eggName}`);
    this.toast(`🪺 已將 ${animal.eggName} 放進第${pen === 2 ? "二" : "一"}牧場孵蛋巢！`);
    return true;
  }

  getEggProgress(egg, now = Date.now()) {
    const a = ANIMALS[egg.animalId];
    const hasNursery = egg.pen === 2 ? this.hasNursery2() : this.hasNursery();
    const factor = hasNursery ? 0.65 : 1;
    const effectiveHatchSec = a.hatchSec * factor;
    const elapsed = Math.max(0, (now - egg.startAt) / 1000);
    const pct = Math.min(1, elapsed / effectiveHatchSec);
    return { ready: pct >= 1, pct, remSec: Math.max(0, effectiveHatchSec - elapsed) };
  }

  hatchEgg(uid) {
    const idx = this.camp.incubators.findIndex((e) => e.uid === uid);
    if (idx < 0) return false;
    const egg = this.camp.incubators[idx];
    if (!this.getEggProgress(egg).ready) return false;
    const a = ANIMALS[egg.animalId];
    const pen = egg.pen === 2 ? 2 : 1;
    this.camp.incubators.splice(idx, 1);
    this.camp.animals.push({ uid: `ani_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`, animalId: egg.animalId, pen, bornAt: Date.now(), fedCount: 0 });
    this.persist(`孵化 ${a.name}`);
    this.toast(`🐣 破殼啦！可愛的 ${a.animalIcon} ${a.name} 進入第${pen === 2 ? "二" : "一"}牧場圍欄了！`);
    return true;
  }

  getAnimalProgress(ani, now = Date.now()) {
    const a = ANIMALS[ani.animalId];
    const boost = typeof ani.fedBoost === "number" ? ani.fedBoost : (ani.fedCount > 0 ? 0.5 : 0);
    const hasNursery = ani.pen === 2 ? this.hasNursery2() : this.hasNursery();
    const ranchFactor = hasNursery ? 0.65 : 1;
    const feedFactor = boost > 0 ? Math.max(0.1, 1 - boost) : 1;
    const effectiveGrowSec = a.growSec * ranchFactor * feedFactor;
    const elapsed = Math.max(0, (now - ani.bornAt) / 1000);
    const pct = Math.min(1, elapsed / effectiveGrowSec);
    return { ready: pct >= 1, pct, remSec: Math.max(0, effectiveGrowSec - elapsed), boost, effectiveGrowSec };
  }

  feedAnimal(uid, cropId = null) {
    const ani = this.camp.animals.find((x) => x.uid === uid);
    if (!ani || ani.fedCount > 0 || this.getAnimalProgress(ani).ready) return false;
    let cropItemId = null;
    if (cropId) {
      const candidate = cropId.startsWith("crop_") ? cropId : `crop_${cropId}`;
      if (this.getTotalItemCount(candidate) > 0 && ITEMS[candidate]?.category === "crop") {
        cropItemId = candidate;
      }
    } else {
      cropItemId = Object.keys(ITEMS).find((k) => k.startsWith("crop_") && ITEMS[k]?.category === "crop" && this.getTotalItemCount(k) > 0);
    }
    if (!cropItemId) {
      this.toast("🌱 背包與儲物箱都沒有農作物可以餵食，先收成一些作物吧！");
      return false;
    }
    const a = ANIMALS[ani.animalId];
    const crop = CROPS[ITEMS[cropItemId].cropId];
    const baseBoost = crop?.feedBoost ?? 0.5;
    const isFav = Boolean(crop && a?.favCrop === crop.id);
    const boost = isFav ? Math.min(0.9, baseBoost * 1.5) : baseBoost;
    const boostPct = Math.round(boost * 100);
    this.consumeItem(cropItemId, 1);
    ani.fedCount = 1;
    ani.fedCropId = crop?.id || null;
    ani.fedBoost = boost;
    ani.fedFav = isFav;
    this.persist(`餵食動物：${crop ? crop.name : ITEMS[cropItemId].name}`);
    this.toast(
      isFav
        ? `💖 最愛飼料！餵食 ${crop.icon}${crop.name} 成長加速 ${boostPct}%！`
        : `${crop ? crop.icon : "🥕"} 餵食 ${ITEMS[cropItemId].name}（價值 ${crop?.sellPrice ?? 0} 幣）成功！動物成長加速 ${boostPct}%！`
    );
    return true;
  }

  getByproductProgress(ani, now = Date.now()) {
    const a = ANIMALS[ani.animalId];
    if (!a?.byproduct) return null;
    const growProg = this.getAnimalProgress(ani, now);
    if (!growProg.ready) return null;
    const baseAt = typeof ani.lastProdAt === "number" ? ani.lastProdAt : (ani.bornAt + growProg.effectiveGrowSec * 1000);
    const elapsed = Math.max(0, (now - baseAt) / 1000);
    const pct = Math.min(1, elapsed / a.byproduct.intervalSec);
    return {
      ready: pct >= 1,
      pct,
      remSec: Math.max(0, a.byproduct.intervalSec - elapsed),
      byproduct: a.byproduct,
      baseAt: Math.round(baseAt),
      stolen: false
    };
  }

  collectByproduct(uid) {
    const ani = this.camp.animals.find((x) => x.uid === uid);
    if (!ani) return false;
    const prod = this.getByproductProgress(ani);
    if (!prod || !prod.ready) return false;
    ani.lastProdAt = Date.now();
    ani.stolenProdBaseAt = 0;
    this.addItem("bag", prod.byproduct.id, 1);
    this.persist(`採收副產物：${prod.byproduct.name}`);
    this.toast(`🧺 採收成功！獲得 ${prod.byproduct.icon} ${prod.byproduct.name} x1！`);
    return true;
  }

  processAnimalToMeat(uid) {
    const idx = this.camp.animals.findIndex((x) => x.uid === uid);
    if (idx < 0) return false;
    const ani = this.camp.animals[idx];
    if (!this.getAnimalProgress(ani).ready) return false;
    const a = ANIMALS[ani.animalId];
    this.camp.animals.splice(idx, 1);
    this.addItem("bag", a.meatId, 1);
    this.camp.stats.raisedAnimals += 1;
    this.persist(`動物加工：${a.meatName}`);
    this.toast(`📦 收成完成！獲得 ${a.meatIcon} ${a.meatName} x1！`);
    return true;
  }

  // ---- 商店買賣與升級 ----
  buyItem(itemId, qty = 1) {
    const item = ITEMS[itemId];
    if (!item || typeof item.buyPrice !== "number") return false;
    const total = item.buyPrice * qty;
    if (total > 0 && this.coins < total) {
      this.toast(`💰 金幣不足！需要 ${total} 幣`);
      return false;
    }
    if (total > 0) this.mutateCoins(-total, `購買 ${item.name} x${qty}`);
    this.addItem("bag", itemId, qty);
    this.persist(`購買 ${item.name}`);
    this.toast(`🛒 已購買 ${item.icon} ${item.name} x${qty}`);
    return true;
  }

  sellItem(itemId, qty = 1) {
    const item = ITEMS[itemId];
    const have = this.camp.bag[itemId] || 0;
    if (!item || !item.sellPrice || have < qty) return false;
    this.addItem("bag", itemId, -qty);
    const earned = this.getSellPriceWithBuff(item.sellPrice) * qty;
    this.mutateCoins(earned, `販賣 ${item.name} x${qty}`);
    this.toast(`💰 賣出 ${item.name} x${qty}，獲得 +${earned} 幣！`);
    return true;
  }

  sellAllProduce() {
    let earned = 0;
    let count = 0;
    Object.entries({ ...this.camp.bag }).forEach(([itemId, qty]) => {
      const item = ITEMS[itemId];
      if (!item || !item.sellPrice || qty <= 0) return;
      if (item.category === "crop" || item.category === "meat" || item.category === "dish" || item.category === "byproduct") {
        this.addItem("bag", itemId, -qty);
        earned += this.getSellPriceWithBuff(item.sellPrice) * qty;
        count += qty;
      }
    });
    if (count === 0) {
      this.toast("🧺 背包沒有可販賣的作物、肉品或料理喔！");
      return 0;
    }
    this.mutateCoins(earned, `碼頭一鍵收購（${count} 件）`);
    this.toast(`💰 碼頭商店收購了 ${count} 件商品，進帳 +${earned} 幣！`);
    return earned;
  }

  buyUpgrade(upgradeId) {
    const up = UPGRADES.find((u) => u.id === upgradeId);
    if (!up || this.hasUpgrade(upgradeId)) return false;
    const reqList = up.requires ? (Array.isArray(up.requires) ? up.requires : [up.requires]) : [];
    const missing = reqList.filter((r) => !this.hasUpgrade(r));
    if (missing.length > 0) {
      const names = missing.map((r) => UPGRADES.find((u) => u.id === r)?.name || r).join("、");
      this.toast(`🔒 需先完成前置升級：${names}`);
      return false;
    }
    if (this.coins < up.price) {
      this.toast(`💰 金幣不足！需要 ${up.price} 幣`);
      return false;
    }
    this.camp.upgrades.push(upgradeId);
    if (upgradeId.startsWith("tent_lv") && !this.camp.lastTentClaimAt) {
      this.camp.lastTentClaimAt = Date.now();
    }
    this.mutateCoins(-up.price, `升級：${up.name}`);
    this.toast(`🎉 升級完成：${up.name}！`);
    return true;
  }

  moveToChest(itemId, qty = 1) {
    if ((this.camp.bag[itemId] || 0) < qty) return false;
    if (this.getTotalChestCount() + qty > this.getChestCapacity()) {
      this.toast(`📦 儲物箱已滿（上限 ${this.getChestCapacity()} 件），可升級擴容！`);
      return false;
    }
    this.addItem("bag", itemId, -qty);
    this.addItem("chest", itemId, qty);
    this.persist("存入儲物箱");
    return true;
  }

  takeFromChest(itemId, qty = 1) {
    if ((this.camp.chest[itemId] || 0) < qty) return false;
    this.addItem("chest", itemId, -qty);
    this.addItem("bag", itemId, qty);
    this.persist("取出儲物箱");
    return true;
  }

  saveCampLayout(layout) {
    this.camp.campLayout = layout && typeof layout === "object" ? JSON.parse(JSON.stringify(layout)) : null;
    this.persist("調整營地配置");
  }

  resetCampLayout() {
    this.camp.campLayout = null;
    this.persist("恢復預設營地配置");
  }

  // === 生態魚池與釣魚系統 ===
  getPondCapacity() {
    if (this.hasUpgrade("pond_8")) return 8;
    if (this.hasUpgrade("pond_6")) return 6;
    return 4;
  }

  getFishProgress(slot, now = Date.now()) {
    const f = slot && FISH[slot.fishId];
    if (!f) return { ready: false, pct: 0, remSec: 0, boost: 0, effectiveGrowSec: 0 };
    const boost = typeof slot.fedBoost === "number" ? slot.fedBoost : (slot.fedCount > 0 ? 0.5 : 0);
    const feedFactor = boost > 0 ? Math.max(0.1, 1 - boost) : 1;
    const effectiveGrowSec = f.growSec * feedFactor;
    const elapsed = Math.max(0, (now - slot.stockedAt) / 1000);
    const pct = Math.min(1, elapsed / effectiveGrowSec);
    return {
      ready: pct >= 1,
      pct,
      remSec: Math.max(0, effectiveGrowSec - elapsed),
      boost,
      effectiveGrowSec
    };
  }

  stockFish(fishId) {
    const f = FISH[fishId];
    if (!f) return false;
    if (!Array.isArray(this.camp.pond)) this.camp.pond = [];
    const cap = this.getPondCapacity();
    if (this.camp.pond.length >= cap) {
      this.toast(`🌊 魚池已滿（${cap}/${cap} 尾），請先釣起成魚或擴建魚池！`);
      return false;
    }
    const fryItemId = `fry_${f.id}`;
    if (this.getTotalItemCount(fryItemId) > 0) {
      this.consumeItem(fryItemId, 1);
    } else if (f.fryPrice > 0) {
      if (this.coins < f.fryPrice) {
        this.toast(`💰 金幣不足！需要 ${f.fryPrice.toLocaleString()} 幣購買${f.fryName}`);
        return false;
      }
      this.mutateCoins(-f.fryPrice, `購買${f.fryName}`);
    }
    const isGolden = Math.random() < 0.10;
    const uid = `fish_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    this.camp.pond.push({
      uid,
      fishId: f.id,
      stockedAt: Date.now(),
      fedCount: 0,
      fedCropId: null,
      fedBoost: 0,
      fedFav: false,
      isGolden,
      stolenBy: null,
      stolenByNick: null,
      stolenAt: 0
    });
    this.persist(`放養魚苗：${f.name}`);
    this.toast(
      isGolden
        ? `✨ 奇遇！水池中竟孕育出「👑 黃金${f.name}」閃光魚苗！`
        : `🐟 已將「${f.fryName}」放入生態魚池！`
    );
    return true;
  }

  feedFish(uid, cropId = null) {
    if (!Array.isArray(this.camp.pond)) return false;
    const slot = this.camp.pond.find((x) => x.uid === uid);
    if (!slot || slot.fedCount > 0 || this.getFishProgress(slot).ready) return false;
    let cropItemId = null;
    if (cropId) {
      const candidate = cropId.startsWith("crop_") ? cropId : `crop_${cropId}`;
      if (this.getTotalItemCount(candidate) > 0 && ITEMS[candidate]?.category === "crop") {
        cropItemId = candidate;
      }
    } else {
      cropItemId = Object.keys(ITEMS).find((k) => k.startsWith("crop_") && ITEMS[k]?.category === "crop" && this.getTotalItemCount(k) > 0);
    }
    if (!cropItemId) {
      this.toast("🌱 背包與儲物箱都沒有農作物可以撒餌，先收成一些作物吧！");
      return false;
    }
    const f = FISH[slot.fishId];
    const crop = CROPS[ITEMS[cropItemId].cropId];
    const baseBoost = crop?.feedBoost ?? 0.5;
    const isFav = Boolean(crop && f?.favCrop === crop.id);
    const boost = isFav ? Math.min(0.9, baseBoost * 1.5) : baseBoost;
    const boostPct = Math.round(boost * 100);
    this.consumeItem(cropItemId, 1);
    slot.fedCount = 1;
    slot.fedCropId = crop?.id || null;
    slot.fedBoost = boost;
    slot.fedFav = isFav;
    this.persist(`魚池撒餌：${crop ? crop.name : ITEMS[cropItemId].name}`);
    this.toast(
      isFav
        ? `💖 最愛魚餌！撒入 ${crop.icon}${crop.name} 成長加速 ${boostPct}%！`
        : `${crop ? crop.icon : "🥕"} 撒入 ${ITEMS[cropItemId].name} 成功！魚隻成長加速 ${boostPct}%！`
    );
    return true;
  }

  _rollFishDriftLoot() {
    const totalW = FISH_DRIFT_LOOT.reduce((s, x) => s + (x.weight || 1), 0);
    let r = Math.random() * totalW;
    let pick = FISH_DRIFT_LOOT[0];
    for (const entry of FISH_DRIFT_LOOT) {
      r -= (entry.weight || 1);
      if (r <= 0) { pick = entry; break; }
    }
    if (pick.kind === "coins") {
      const amt = pick.minCoins + Math.floor(Math.random() * (pick.maxCoins - pick.minCoins + 1));
      this.mutateCoins(amt, "釣魚漂流瓶驚喜");
      return { kind: "coins", amount: amt, text: `${pick.label} +${amt} 💰` };
    }
    const qty = pick.minQty + Math.floor(Math.random() * (pick.maxQty - pick.minQty + 1));
    this.addItem("bag", pick.itemId, qty);
    return { kind: "item", itemId: pick.itemId, qty, text: `${pick.label} ×${qty}` };
  }

  catchFish(uid, isPerfect = false) {
    if (!Array.isArray(this.camp.pond)) return null;
    const idx = this.camp.pond.findIndex((x) => x.uid === uid);
    if (idx < 0) return null;
    const slot = this.camp.pond[idx];
    const f = FISH[slot.fishId];
    if (!f || !this.getFishProgress(slot).ready) return null;

    const wasStolen = Boolean(slot.stolenBy);
    const isGolden = Boolean(slot.isGolden);
    const qty = isPerfect && !wasStolen ? 2 : 1;

    // 體長與星等評級計算
    const minCm = f.minCm || 20;
    const maxCm = f.maxCm || 40;
    const rollU = Math.min(1.12, Math.random() + (isPerfect ? 0.16 : 0) + (isGolden ? 0.22 : 0));
    const cm = Number((minCm + (maxCm - minCm) * rollU).toFixed(1));
    const grade = rollU >= 0.96 ? "SS" : rollU >= 0.76 ? "S" : rollU >= 0.42 ? "A" : "B";
    const gradeRank = { B: 1, A: 2, S: 3, SS: 4 };

    this.camp.pond.splice(idx, 1);
    this.addItem("bag", `fish_${f.id}`, qty);
    this.camp.stats.caughtFish = (this.camp.stats.caughtFish || 0) + qty;

    if (!this.camp.fishRecords || typeof this.camp.fishRecords !== "object") {
      this.camp.fishRecords = {};
    }
    const prev = this.camp.fishRecords[f.id] || { caughtCount: 0, maxCm: 0, goldenCount: 0, bestGrade: "" };
    const isNewRecord = cm > (Number(prev.maxCm) || 0);
    const prevRank = gradeRank[prev.bestGrade] || 0;
    this.camp.fishRecords[f.id] = {
      caughtCount: (Number(prev.caughtCount) || 0) + qty,
      maxCm: Math.max(Number(prev.maxCm) || 0, cm),
      goldenCount: (Number(prev.goldenCount) || 0) + (isGolden ? 1 : 0),
      bestGrade: gradeRank[grade] >= prevRank ? grade : prev.bestGrade
    };

    let goldenBonus = 0;
    if (isGolden) {
      goldenBonus = Math.round(this.getSellPriceWithBuff(f.sellPrice) * 1.5);
      if (goldenBonus > 0) this.mutateCoins(goldenBonus, `👑 黃金${f.name}魚王賞金`);
    }

    let driftReward = null;
    if (isPerfect && !wasStolen && Math.random() < 0.25) {
      driftReward = this._rollFishDriftLoot();
    }

    this.persist(`釣起${isGolden ? "黃金" : ""}${f.name} x${qty}`);

    const parts = [];
    if (isGolden) parts.push(`👑 黃金${f.name} ×${qty}（賞金 +${goldenBonus}💰）`);
    else if (isPerfect && wasStolen) parts.push(`🎣 釣起「${f.name}」×1（曾被偷咬，無雙倍紅利）`);
    else if (isPerfect) parts.push(`✨ 完美拉竿！「${f.name}」×2`);
    else parts.push(`🎣 釣起「${f.name}」×1`);
    parts.push(`${cm}cm [${grade}]${isNewRecord ? " 🏆新紀錄" : ""}`);
    if (driftReward) parts.push(`奇遇：${driftReward.text}`);
    this.toast(parts.join(" · "));

    return { fish: f, qty, isPerfect, wasStolen, isGolden, goldenBonus, cm, grade, isNewRecord, driftReward };
  }

  // === 林場與裝飾樹木系統 ===
  getUnlockedForestCount() {
    if (this.hasUpgrade("forest_9")) return 9;
    if (this.hasUpgrade("forest_6")) return 6;
    return 4;
  }

  isForestPlotUnlocked(idx) {
    return idx >= 0 && idx < this.getUnlockedForestCount();
  }

  getForestProgress(p, now = Date.now()) {
    if (!p || !p.treeId || !TREES[p.treeId]) return { state: "empty", pct: 0, remSec: 0 };
    const t = TREES[p.treeId];
    const effectiveGrowSec = t.growSec * (p.watered ? 0.8 : 1);
    const elapsed = Math.max(0, (now - p.plantedAt) / 1000);
    const pct = Math.min(1, elapsed / effectiveGrowSec);
    return {
      state: pct >= 1 ? "ready" : "growing",
      pct,
      remSec: Math.max(0, effectiveGrowSec - elapsed),
      effectiveGrowSec
    };
  }

  plantTree(idx, treeId) {
    if (!this.isForestPlotUnlocked(idx)) return false;
    const p = this.camp.forestPlots[idx];
    const t = TREES[treeId];
    if (!p || p.treeId || !t) return false;
    const seedlingId = `seedling_${t.id}`;
    if (this.getTotalItemCount(seedlingId) > 0) {
      this.consumeItem(seedlingId, 1);
    } else if (t.seedPrice > 0) {
      if (this.coins < t.seedPrice) {
        this.toast(`💰 金幣不足！需要 ${t.seedPrice.toLocaleString()} 幣購買${t.seedlingName}`);
        return false;
      }
      this.mutateCoins(-t.seedPrice, `購買${t.seedlingName}`);
    }
    p.treeId = treeId;
    p.plantedAt = Date.now();
    p.watered = false;
    this.persist(`林場栽種：${t.name}`);
    return true;
  }

  waterForestPlot(idx) {
    const p = this.camp.forestPlots[idx];
    if (!p || !p.treeId || p.watered) return false;
    p.watered = true;
    this.persist("林場澆水");
    return true;
  }

  waterAllForestPlots() {
    let count = 0;
    const now = Date.now();
    for (let i = 0; i < 9; i++) {
      if (!this.isForestPlotUnlocked(i)) continue;
      const p = this.camp.forestPlots[i];
      if (p && p.treeId && !p.watered && this.getForestProgress(p, now).state !== "ready") {
        p.watered = true;
        count++;
      }
    }
    if (count > 0) {
      this.persist("林場一鍵澆水");
      this.toast(`💧 已為 ${count} 格樹苗一鍵澆水！成長速度加快 20%`);
    } else {
      this.toast("💧 目前沒有需要澆水的成長中樹苗喔！");
    }
    return count;
  }

  chopForestPlot(idx, silent = false) {
    const p = this.camp.forestPlots[idx];
    if (!p || !p.treeId) return false;
    const prog = this.getForestProgress(p);
    if (prog.state !== "ready") return false;
    const t = TREES[p.treeId];
    this.addItem("bag", t.woodId, t.woodQty);
    p.treeId = null;
    p.plantedAt = 0;
    p.watered = false;
    if (!silent) {
      this.persist(`砍伐${t.name}`);
      this.toast(`🪓 砍伐完成！獲得 ${t.woodIcon} ${t.woodName} ×${t.woodQty}`);
    }
    return true;
  }

  transplantForestPlot(idx) {
    const p = this.camp.forestPlots[idx];
    if (!p || !p.treeId) return false;
    const prog = this.getForestProgress(p);
    if (prog.state !== "ready") return false;
    const t = TREES[p.treeId];
    this.addItem("bag", t.decorId, 1);
    p.treeId = null;
    p.plantedAt = 0;
    p.watered = false;
    this.persist(`移植裝飾樹：${t.decorName}`);
    this.toast(`🌲 已移植「${t.decorName}」進背包，可於建造模式擺放！`);
    return true;
  }

  chopAllForestReady() {
    let count = 0;
    const now = Date.now();
    for (let i = 0; i < 9; i++) {
      if (!this.isForestPlotUnlocked(i)) continue;
      const p = this.camp.forestPlots[i];
      if (p && p.treeId && this.getForestProgress(p, now).state === "ready") {
        if (this.chopForestPlot(i, true)) count++;
      }
    }
    if (count > 0) {
      this.persist(`一鍵砍伐 ${count} 棵樹木`);
      this.toast(`🪓 一鍵砍伐 ${count} 棵樹木，木材已存入背包！`);
    } else {
      this.toast("🌲 目前沒有成熟的樹木可砍伐");
    }
    return count;
  }

  chopNativePine() {
    this.addItem("bag", "wood_pine", 2);
    this.toast("🪓 已砍除松樹！獲得 🪵 松木原木 ×2");
  }

  canCraftFurniture(furn) {
    if (!furn || !furn.ingredients) return false;
    return Object.entries(furn.ingredients).every(([id, need]) => this.getTotalItemCount(id) >= need);
  }

  craftFurniture(furnId) {
    const furn = CRAFT_FURNITURE.find((f) => f.id === furnId);
    if (!furn) return false;
    if (!this.canCraftFurniture(furn)) {
      this.toast("🪵 材料不足！請先去林場砍伐木材或牧場採集羊毛");
      return false;
    }
    Object.entries(furn.ingredients).forEach(([id, need]) => {
      this.consumeItem(id, need);
    });
    this.addItem("bag", furn.id, 1);
    this.persist(`製作家具：${furn.name}`);
    this.toast(`🔨 成功製作「${furn.icon} ${furn.name}」！可於建造模式或帳篷內擺放`);
    return true;
  }

  placeDecorTree(itemId, x, z, rot = 0) {
    const item = ITEMS[itemId];
    const isTree = Boolean(item && item.category === "decor_tree" && TREES[item.treeId]);
    const isFurn = Boolean(item && (item.category === "craft_furn" || item.category === "shop_furn") && item.furnId);
    if (!isTree && !isFurn) return null;
    if ((this.camp.placedDecors || []).length >= 100) {
      this.toast("⚠️ 島上裝飾物與家具已達上限（100 件），請先收起部分擺設");
      return null;
    }
    if (this.getTotalItemCount(itemId) <= 0) {
      this.toast(`背包沒有「${item.name}」`);
      return null;
    }
    this.consumeItem(itemId, 1);
    const uid = `${isTree ? "decor" : "cfurn"}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const entry = {
      uid,
      itemId,
      ...(isTree ? { treeId: item.treeId } : { furnId: item.furnId }),
      x: Math.round(x * 100) / 100,
      z: Math.round(z * 100) / 100,
      rot: Math.round(rot * 1000) / 1000
    };
    if (!Array.isArray(this.camp.placedDecors)) this.camp.placedDecors = [];
    this.camp.placedDecors.push(entry);
    this.persist(`擺放裝飾：${item.name}`);
    return entry;
  }

  updateDecorTreeTransform(uid, x, z, rot) {
    const d = (this.camp.placedDecors || []).find((item) => item.uid === uid);
    if (!d) return false;
    d.x = Math.round(x * 100) / 100;
    d.z = Math.round(z * 100) / 100;
    d.rot = Math.round(rot * 1000) / 1000;
    this.persist("調整裝飾物位置");
    return true;
  }

  storeDecorTree(uid) {
    const idx = (this.camp.placedDecors || []).findIndex((item) => item.uid === uid);
    if (idx < 0) return false;
    const d = this.camp.placedDecors[idx];
    this.camp.placedDecors.splice(idx, 1);
    this.addItem("bag", d.itemId, 1);
    this.persist(`收回擺設：${ITEMS[d.itemId]?.name || "裝飾物"}`);
    this.toast(`📦 已將「${ITEMS[d.itemId]?.name || "裝飾物"}」收回背包`);
    return true;
  }

  chopDecorTree(uid) {
    const idx = (this.camp.placedDecors || []).findIndex((item) => item.uid === uid);
    if (idx < 0) return false;
    const d = this.camp.placedDecors[idx];
    const t = TREES[d.treeId];
    this.camp.placedDecors.splice(idx, 1);
    if (t) {
      this.addItem("bag", t.woodId, t.woodQty);
      this.persist(`砍伐裝飾樹：${t.name}`);
      this.toast(`🪓 已砍除！獲得 ${t.woodIcon} ${t.woodName} ×${t.woodQty}`);
    }
    return true;
  }
}
