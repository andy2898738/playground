import {
  DEFAULT_AVATAR,
  OUTFIT_SLOTS,
  CROPS,
  ANIMALS,
  RECIPES,
  ITEMS,
  UPGRADES
} from "./data.js";

const LOCAL_KEY_PREFIX = "tower_camp_v1_";

function getFreeOutfitIds() {
  const owned = [];
  Object.values(OUTFIT_SLOTS).forEach((list) => {
    list.forEach((item) => {
      if (item.price === 0) owned.push(item.id);
    });
  });
  return owned;
}

export function createDefaultCampState() {
  return {
    version: 1,
    created: false,
    avatar: { ...DEFAULT_AVATAR },
    ownedOutfits: getFreeOutfitIds(),
    upgrades: [], // e.g. ["kitchen", "farm_9", "pen_6", "chest_40"]
    // 12 格農地（預設解鎖前 6 格）
    plots: Array.from({ length: 12 }, (_, i) => ({
      index: i,
      cropId: null,
      plantedAt: 0,
      watered: false
    })),
    // 孵化中的蛋（最多與圍欄共用上限）
    incubators: [], // { uid, animalId, startAt }
    // 飼養中的動物
    animals: [], // { uid, animalId, bornAt, fedCount }
    // 背包物品：{ [itemId]: count }
    bag: {
      seed_sweet_potato: 3,
      egg_chicken: 1
    },
    // 帳篷儲物箱物品：{ [itemId]: count }
    chest: {},
    stats: {
      totalEarned: 0,
      harvestedCrops: 0,
      cookedDishes: 0,
      raisedAnimals: 0
    }
  };
}

function mergeCampState(raw) {
  const def = createDefaultCampState();
  if (!raw || typeof raw !== "object") return def;
  const plots = Array.from({ length: 12 }, (_, i) => {
    const p = Array.isArray(raw.plots) && raw.plots[i] ? raw.plots[i] : null;
    return {
      index: i,
      cropId: p && CROPS[p.cropId] ? p.cropId : null,
      plantedAt: p ? Number(p.plantedAt) || 0 : 0,
      watered: Boolean(p && p.watered)
    };
  });
  const ownedSet = new Set([...def.ownedOutfits, ...(Array.isArray(raw.ownedOutfits) ? raw.ownedOutfits : [])]);
  return {
    version: 1,
    created: Boolean(raw.created),
    avatar: { ...DEFAULT_AVATAR, ...(raw.avatar || {}) },
    ownedOutfits: [...ownedSet],
    upgrades: Array.isArray(raw.upgrades) ? [...new Set(raw.upgrades)] : [],
    plots,
    incubators: Array.isArray(raw.incubators)
      ? raw.incubators.filter((e) => e && ANIMALS[e.animalId])
      : [],
    animals: Array.isArray(raw.animals)
      ? raw.animals.filter((a) => a && ANIMALS[a.animalId])
      : [],
    bag: raw.bag && typeof raw.bag === "object" ? { ...raw.bag } : { ...def.bag },
    chest: raw.chest && typeof raw.chest === "object" ? { ...raw.chest } : {},
    stats: { ...def.stats, ...(raw.stats || {}) }
  };
}

export class CampStore {
  constructor() {
    this.isEmbedded = window.parent && window.parent !== window;
    this.isAuthenticated = false;
    this.playerId = "";
    this.guestId = "guest";
    this.nickname = "求生冒險者";
    this.coins = 100;
    this.logs = [];
    this.camp = createDefaultCampState();
    this.listeners = new Set();
    this.toastListeners = new Set();
    this._syncTimer = null;

    this._loadLocalFallback();
    this._setupBridge();
  }

  _storageKey() {
    return `${LOCAL_KEY_PREFIX}${this.playerId || this.guestId || "local"}`;
  }

  _loadLocalFallback() {
    try {
      const raw = localStorage.getItem(this._storageKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.camp) this.camp = mergeCampState(parsed.camp);
        if (Number.isFinite(Number(parsed.coins))) this.coins = Math.max(0, Math.round(Number(parsed.coins)));
        if (parsed.nickname) this.nickname = String(parsed.nickname);
      }
    } catch (e) {}
  }

  _saveLocal() {
    try {
      localStorage.setItem(
        this._storageKey(),
        JSON.stringify({
          coins: this.coins,
          nickname: this.nickname,
          camp: this.camp,
          updatedAt: Date.now()
        })
      );
    } catch (e) {}
  }

  _setupBridge() {
    window.addEventListener("message", (ev) => {
      const data = ev && ev.data;
      if (!data || typeof data !== "object") return;
      if (data.type === "TOWER_SESSION_SNAPSHOT") {
        this.isAuthenticated = Boolean(data.isAuthenticated);
        this.playerId = data.playerId || "";
        this.guestId = data.guestId || "guest";
        const pd = data.playerData || {};
        if (Number.isFinite(Number(pd.coins))) {
          this.coins = Math.max(0, Math.round(Number(pd.coins)));
        }
        if (pd.nickname) this.nickname = String(pd.nickname);
        if (Array.isArray(pd.logs)) this.logs = pd.logs.slice(0, 30);

        if (pd.camp) {
          this.camp = mergeCampState(pd.camp);
        } else {
          // 嘗試讀取同帳號本機快取
          this._loadLocalFallback();
        }
        this._saveLocal();
        this.emit();
      }
    });

    if (this.isEmbedded) {
      try {
        window.parent.postMessage({ type: "TOWER_REQUEST_SESSION" }, "*");
      } catch (e) {}
    }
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

  persist(reason = "") {
    this._saveLocal();
    this.emit();

    if (this.isEmbedded) {
      if (this._syncTimer) clearTimeout(this._syncTimer);
      this._syncTimer = setTimeout(() => {
        try {
          window.parent.postMessage(
            {
              type: "TOWER_CHILD_PROFILE_SYNC",
              coins: this.coins,
              nickname: this.nickname,
              logs: this.logs.slice(0, 30),
              camp: this.camp,
              persistCloud: true,
              reason
            },
            "*"
          );
        } catch (e) {}
      }, 120);
    }
  }

  exitToLobby() {
    this.persist("離開求生營地");
    if (this.isEmbedded) {
      window.parent.postMessage({ type: "TOWER_EXIT_GAME", targetFloor: "1F" }, "*");
    } else {
      window.location.href = "../index.html";
    }
  }

  addLog(delta, label) {
    const entry = {
      time: new Date().toLocaleTimeString("zh-TW", { hour12: false, hour: "2-digit", minute: "2-digit" }),
      floor: "1F",
      delta,
      label
    };
    this.logs = [entry, ...(this.logs || [])].slice(0, 30);
  }

  mutateCoins(delta, label = "") {
    const next = Math.round(this.coins + delta);
    if (next < 0) return false;
    this.coins = next;
    if (delta > 0) this.camp.stats.totalEarned += delta;
    if (label) this.addLog(delta, label);
    this.persist(label);
    return true;
  }

  // ---- 容量與升級查詢 ----
  hasUpgrade(id) {
    return this.camp.upgrades.includes(id);
  }

  getUnlockedPlotCount() {
    if (this.hasUpgrade("farm_12")) return 12;
    if (this.hasUpgrade("farm_9")) return 9;
    return 6;
  }

  getPenCapacity() {
    return this.hasUpgrade("pen_6") ? 6 : 3;
  }

  getChestCapacity() {
    return this.hasUpgrade("chest_40") ? 40 : 20;
  }

  getTotalChestCount() {
    return Object.values(this.camp.chest).reduce((a, b) => a + (Number(b) || 0), 0);
  }

  addItem(target, itemId, qty = 1) {
    const bag = target === "chest" ? this.camp.chest : this.camp.bag;
    bag[itemId] = (bag[itemId] || 0) + qty;
    if (bag[itemId] <= 0) delete bag[itemId];
  }

  getItemCount(itemId, includeChest = false) {
    return (this.camp.bag[itemId] || 0) + (includeChest ? this.camp.chest[itemId] || 0 : 0);
  }

  // ---- 角色外觀 ----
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

  // ---- 農地操作 ----
  getPlotProgress(plot, now = Date.now()) {
    if (!plot || !plot.cropId) return { state: "empty", pct: 0, remSec: 0 };
    const crop = CROPS[plot.cropId];
    const effectiveGrowSec = plot.watered ? crop.growSec * 0.8 : crop.growSec;
    const elapsedSec = Math.max(0, (now - plot.plantedAt) / 1000);
    const pct = Math.min(1, elapsedSec / effectiveGrowSec);
    const remSec = Math.max(0, effectiveGrowSec - elapsedSec);
    return {
      state: pct >= 1 ? "ready" : "growing",
      pct,
      remSec
    };
  }

  plantPlot(plotIndex, cropId) {
    if (plotIndex >= this.getUnlockedPlotCount()) {
      this.toast("🔒 尚未解鎖此農地，請至碼頭商人處擴充！");
      return false;
    }
    const plot = this.camp.plots[plotIndex];
    const crop = CROPS[cropId];
    if (!plot || !crop || plot.cropId) return false;

    const seedId = `seed_${cropId}`;
    const hasSeed = (this.camp.bag[seedId] || 0) > 0;
    if (hasSeed) {
      this.addItem("bag", seedId, -1);
    } else if (crop.seedPrice === 0) {
      // 免費地瓜苗：隨時可直接種植！
    } else if (this.coins >= crop.seedPrice) {
      this.mutateCoins(-crop.seedPrice, `購買並種植 ${crop.seedName}`);
    } else {
      this.toast(`💰 金幣不足（需 ${crop.seedPrice} 幣），可以先種免費的🍠地瓜回血！`);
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
    if (!plot || !plot.cropId) return false;
    if (plot.watered) {
      this.toast("💧 這塊地已經澆過水囉！");
      return false;
    }
    plot.watered = true;
    this.persist("農地澆水");
    this.toast("💧 澆水完成！成長速度加快 20%");
    return true;
  }

  harvestPlot(plotIndex) {
    const plot = this.camp.plots[plotIndex];
    if (!plot || !plot.cropId) return false;
    const prog = this.getPlotProgress(plot);
    if (prog.state !== "ready") return false;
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
    for (let i = 0; i < this.getUnlockedPlotCount(); i++) {
      const p = this.camp.plots[i];
      if (p.cropId && this.getPlotProgress(p, now).state === "ready") {
        const crop = CROPS[p.cropId];
        this.addItem("bag", `crop_${crop.id}`, 1);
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

  // ---- 營火與料理台 ----
  canCook(recipe) {
    if (recipe.station === "kitchen" && !this.hasUpgrade("kitchen")) return false;
    return Object.entries(recipe.ingredients).every(
      ([itemId, need]) => (this.camp.bag[itemId] || 0) >= need
    );
  }

  cookRecipe(recipeId, perfectBonus = false) {
    const recipe = RECIPES.find((r) => r.id === recipeId);
    if (!recipe) return false;
    if (recipe.station === "kitchen" && !this.hasUpgrade("kitchen")) {
      this.toast("🔒 需要先在碼頭商人處解鎖「料理台」（100 幣）！");
      return false;
    }
    if (!this.canCook(recipe)) {
      this.toast("🧺 背包食材不足（若放在儲物箱請先取出）");
      return false;
    }
    Object.entries(recipe.ingredients).forEach(([itemId, need]) => {
      this.addItem("bag", itemId, -need);
    });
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

  // ---- 動物與孵蛋系統 ----
  getCurrentAnimalSlotsUsed() {
    return this.camp.incubators.length + this.camp.animals.length;
  }

  startIncubate(animalId) {
    const animal = ANIMALS[animalId];
    if (!animal) return false;
    if (this.getCurrentAnimalSlotsUsed() >= this.getPenCapacity()) {
      this.toast(`🏡 牧場已滿（上限 ${this.getPenCapacity()} 隻），請先收成或擴充圍欄！`);
      return false;
    }
    const eggId = `egg_${animalId}`;
    if ((this.camp.bag[eggId] || 0) <= 0) {
      this.toast(`🥚 背包沒有 ${animal.eggName}，請先到碼頭商店購買！`);
      return false;
    }
    this.addItem("bag", eggId, -1);
    this.camp.incubators.push({
      uid: `egg_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      animalId,
      startAt: Date.now()
    });
    this.persist(`放入孵化：${animal.eggName}`);
    this.toast(`🪺 已將 ${animal.eggName} 放進孵蛋巢！`);
    return true;
  }

  getEggProgress(egg, now = Date.now()) {
    const a = ANIMALS[egg.animalId];
    const elapsed = Math.max(0, (now - egg.startAt) / 1000);
    const pct = Math.min(1, elapsed / a.hatchSec);
    return { ready: pct >= 1, pct, remSec: Math.max(0, a.hatchSec - elapsed) };
  }

  hatchEgg(uid) {
    const idx = this.camp.incubators.findIndex((e) => e.uid === uid);
    if (idx < 0) return false;
    const egg = this.camp.incubators[idx];
    if (!this.getEggProgress(egg).ready) return false;
    const a = ANIMALS[egg.animalId];
    this.camp.incubators.splice(idx, 1);
    this.camp.animals.push({
      uid: `ani_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      animalId: egg.animalId,
      bornAt: Date.now(),
      fedCount: 0
    });
    this.persist(`孵化 ${a.name}`);
    this.toast(`🐣 破殼啦！可愛的 ${a.animalIcon} ${a.name} 進入圍欄了！`);
    return true;
  }

  getAnimalProgress(ani, now = Date.now()) {
    const a = ANIMALS[ani.animalId];
    // 餵食 1 次加速 50%（growSec * 0.5）
    const effectiveGrowSec = ani.fedCount > 0 ? a.growSec * 0.5 : a.growSec;
    const elapsed = Math.max(0, (now - ani.bornAt) / 1000);
    const pct = Math.min(1, elapsed / effectiveGrowSec);
    return { ready: pct >= 1, pct, remSec: Math.max(0, effectiveGrowSec - elapsed) };
  }

  feedAnimal(uid) {
    const ani = this.camp.animals.find((x) => x.uid === uid);
    if (!ani) return false;
    if (ani.fedCount > 0) {
      this.toast("💛 這隻動物已經吃飽加速中囉！");
      return false;
    }
    // 優先使用背包中任一種農作物餵食
    const cropItemId = Object.keys(this.camp.bag).find(
      (k) => k.startsWith("crop_") && this.camp.bag[k] > 0
    );
    if (!cropItemId) {
      this.toast("🌱 背包沒有農作物可以餵食，先收成一些作物吧！");
      return false;
    }
    this.addItem("bag", cropItemId, -1);
    ani.fedCount = 1;
    this.persist("餵食動物");
    this.toast(`🥕 餵食 ${ITEMS[cropItemId].name} 成功！動物成長加速 50%！`);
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
    this.toast(`📦 收成完成！獲得 ${a.meatIcon} ${a.meatName} x1（拿去料理台加工賣更貴！）`);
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
    if (total > 0) {
      this.mutateCoins(-total, `購買 ${item.name} x${qty}`);
    }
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
    const earned = item.sellPrice * qty;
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
      if (item.category === "crop" || item.category === "meat" || item.category === "dish") {
        this.addItem("bag", itemId, -qty);
        earned += item.sellPrice * qty;
        count += qty;
      }
    });
    if (count === 0) {
      this.toast("🧺 背包沒有可販賣的作物、肉品或料理喔！");
      return 0;
    }
    this.mutateCoins(earned, `碼頭一鍵收購（${count} 件）`);
    this.toast(`💰 碼頭商人收購了 ${count} 件商品，進帳 +${earned} 幣！`);
    return earned;
  }

  buyUpgrade(upgradeId) {
    const up = UPGRADES.find((u) => u.id === upgradeId);
    if (!up) return false;
    if (this.hasUpgrade(upgradeId)) return false;
    if (up.requires && !this.hasUpgrade(up.requires)) {
      this.toast("🔒 請先完成前置升級！");
      return false;
    }
    if (this.coins < up.price) {
      this.toast(`💰 金幣不足！需要 ${up.price} 幣`);
      return false;
    }
    this.camp.upgrades.push(upgradeId);
    this.mutateCoins(-up.price, `升級：${up.name}`);
    this.toast(`🎉 升級完成：${up.name}！`);
    return true;
  }

  // ---- 帳篷儲物箱存取 ----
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
}
