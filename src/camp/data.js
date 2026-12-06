// 《鬼島求生》1F 求生營地 2.5D 放置經營資料與數值表

export const FURNITURE = [
  { id: "furn_bed", name: "暖藍睡袋床", icon: "🛏️", price: 0, desc: "初期贈送的舒適求生睡袋。" },
  { id: "furn_rug", name: "暖橘編織地毯", icon: "🧶", price: 0, desc: "鋪在帳篷中央的溫暖地毯。" },
  { id: "furn_lantern", name: "魔晶營燈架", icon: "🏮", price: 60, desc: "散發青金微光的魔晶立燈。" },
  { id: "furn_table", name: "原木小茶几", icon: "🪑", price: 80, desc: "擺放茶杯與筆記的實木小桌。" },
  { id: "furn_plant", name: "翠綠盆栽", icon: "🪴", price: 50, desc: "為帳篷增添生氣的浮島植栽。" },
  { id: "furn_trophy", name: "黃金魔晶擺飾", icon: "💎", price: 160, desc: "閃耀奢華光芒的島嶼紀念水晶。" }
];

export const CROPS = {
  sweet_potato: { id: "sweet_potato", name: "地瓜", seedName: "地瓜苗", icon: "🍠", seedPrice: 0, growSec: 10 * 60, sellPrice: 12, feedBoost: 0.2, color: "#a84a7a", leafColor: "#579c68" },
  corn: { id: "corn", name: "玉米", seedName: "玉米種子", icon: "🌽", seedPrice: 10, growSec: 25 * 60, sellPrice: 24, feedBoost: 0.35, color: "#fbbf24", leafColor: "#579c68" },
  tomato: { id: "tomato", name: "番茄", seedName: "番茄種子", icon: "🍅", seedPrice: 20, growSec: 60 * 60, sellPrice: 45, feedBoost: 0.5, color: "#ef4444", leafColor: "#3d7c54" },
  strawberry: { id: "strawberry", name: "海島草莓", seedName: "草莓種子", icon: "🍓", seedPrice: 35, growSec: 2 * 60 * 60, sellPrice: 75, feedBoost: 0.65, color: "#f43f5e", leafColor: "#4da365" },
  pumpkin: { id: "pumpkin", name: "黃金南瓜", seedName: "南瓜種子", icon: "🎃", seedPrice: 60, growSec: 4 * 60 * 60, sellPrice: 130, feedBoost: 0.8, color: "#f97316", leafColor: "#3d7c54" }
};

export const ANIMALS = {
  chicken: {
    id: "chicken", name: "小雞", eggName: "小雞蛋", icon: "🐣", animalIcon: "🐔",
    eggPrice: 25, hatchSec: 15 * 60, growSec: 45 * 60,
    meatId: "meat_chicken", meatName: "生雞肉", meatIcon: "🍗", meatSellPrice: 60,
    bodyColor: "#fff8e7", accentColor: "#e65239", scale: 0.72,
    favCrop: "corn",
    byproduct: { id: "prod_egg_chicken", name: "新鮮雞蛋", icon: "🥚", sellPrice: 22, intervalSec: 12 * 60 }
  },
  duck: {
    id: "duck", name: "小鴨", eggName: "小鴨蛋", icon: "🥚", animalIcon: "🦆",
    eggPrice: 45, hatchSec: 30 * 60, growSec: 90 * 60,
    meatId: "meat_duck", meatName: "生鴨肉", meatIcon: "🍖", meatSellPrice: 105,
    bodyColor: "#f7e07e", accentColor: "#eb8a2f", scale: 0.8,
    favCrop: "tomato",
    byproduct: { id: "prod_egg_duck", name: "新鮮鴨蛋", icon: "🥚✨", sellPrice: 38, intervalSec: 18 * 60 }
  },
  pig: {
    id: "pig", name: "小豬", eggName: "小豬蛋", icon: "🩷", animalIcon: "🐷",
    eggPrice: 75, hatchSec: 45 * 60, growSec: 150 * 60,
    meatId: "meat_pig", meatName: "生豬肉", meatIcon: "🥓", meatSellPrice: 175,
    bodyColor: "#f7b2be", accentColor: "#de7c90", scale: 0.96,
    favCrop: "sweet_potato",
    byproduct: null
  },
  sheep: {
    id: "sheep", name: "小綿羊", eggName: "綿羊蛋", icon: "🐑", animalIcon: "🐑",
    eggPrice: 90, hatchSec: 50 * 60, growSec: 180 * 60,
    meatId: "meat_sheep", meatName: "鮮嫩羊肉", meatIcon: "🍖", meatSellPrice: 210,
    bodyColor: "#f8fafc", accentColor: "#cbd5e1", scale: 0.94,
    favCrop: "strawberry",
    byproduct: { id: "prod_wool", name: "蓬鬆羊毛", icon: "🧶", sellPrice: 95, intervalSec: 28 * 60 }
  },
  cow: {
    id: "cow", name: "小牛", eggName: "小牛蛋", icon: "🤍", animalIcon: "🐮",
    eggPrice: 120, hatchSec: 60 * 60, growSec: 240 * 60,
    meatId: "meat_cow", meatName: "頂級牛肉", meatIcon: "🥩", meatSellPrice: 280,
    bodyColor: "#f5f5f5", accentColor: "#333333", scale: 1.12,
    favCrop: "pumpkin",
    byproduct: { id: "prod_milk", name: "香醇鮮奶", icon: "🥛", sellPrice: 65, intervalSec: 24 * 60 }
  }
};

export const RECIPES = [
  { id: "dish_roasted_sweet_potato", name: "炭烤地瓜", icon: "🍠🔥", station: "campfire", ingredients: { crop_sweet_potato: 1 }, sellPrice: 20, desc: "營火慢烤出的蜜香地瓜，破產翻身神物。" },
  { id: "dish_butter_corn", name: "奶油烤玉米", icon: "🌽🔥", station: "campfire", ingredients: { crop_corn: 1 }, sellPrice: 40, desc: "焦香甜脆的營火烤玉米。" },
  { id: "dish_grilled_chicken", name: "炭烤雞腿排", icon: "🍗🔥", station: "campfire", ingredients: { meat_chicken: 1 }, sellPrice: 95, desc: "外皮酥脆、肉汁飽滿的直火烤雞腿。" },
  { id: "dish_omelet", name: "海島嫩煎蛋捲", icon: "🍳🍅", station: "campfire", ingredients: { prod_egg_chicken: 1, crop_tomato: 1 }, sellPrice: 85, desc: "新鮮雞蛋搭配多汁番茄煎出的金黃蛋捲。" },
  { id: "dish_tomato_soup", name: "義式番茄濃湯", icon: "🍅🍲", station: "kitchen", ingredients: { crop_tomato: 1 }, sellPrice: 75, desc: "酸甜濃郁的鑄鐵鍋燉湯。" },
  { id: "dish_salted_duck_egg", name: "黃金鹹鴨蛋", icon: "🥚🔥", station: "kitchen", ingredients: { prod_egg_duck: 1 }, sellPrice: 65, desc: "油香起沙的秘製海島鹹鴨蛋。" },
  { id: "dish_strawberry_jam", name: "海島草莓果醬", icon: "🍓🫙", station: "kitchen", ingredients: { crop_strawberry: 1 }, sellPrice: 125, desc: "手工慢熬的香甜果醬，碼頭商店熱銷中。" },
  { id: "dish_strawberry_milk", name: "海島草莓牛奶", icon: "🍓🥛", station: "kitchen", ingredients: { prod_milk: 1, crop_strawberry: 1 }, sellPrice: 185, desc: "香醇鮮奶調和鮮甜草莓，營地人氣飲品。" },
  { id: "dish_pumpkin_soup", name: "黃金南瓜濃湯", icon: "🎃🍲", station: "kitchen", ingredients: { crop_pumpkin: 1 }, sellPrice: 220, desc: "綿密香濃的高級金黃湯品。" },
  { id: "dish_creamy_pumpkin_soup", name: "奶油濃郁南瓜湯", icon: "🥛🎃", station: "kitchen", ingredients: { prod_milk: 1, crop_pumpkin: 1 }, sellPrice: 280, desc: "加入鮮奶熬煮的極致濃郁南瓜湯。" },
  { id: "dish_roast_duck", name: "脆皮烤鴨", icon: "🦆🔥", station: "kitchen", ingredients: { meat_duck: 1 }, sellPrice: 165, desc: "油亮酥脆的秘製海島烤鴨。" },
  { id: "dish_smoked_bacon", name: "煙燻培根排", icon: "🥓✨", station: "kitchen", ingredients: { meat_pig: 1 }, sellPrice: 280, desc: "果木煙燻厚切豚肉，香氣四溢。" },
  { id: "dish_roast_lamb", name: "迷迭香烤羊排", icon: "🍖🌿", station: "kitchen", ingredients: { meat_sheep: 1 }, sellPrice: 340, desc: "外焦裡嫩的海島香草烤羊排。" },
  { id: "dish_charcoal_steak", name: "厚切炭烤牛排", icon: "🥩🔥", station: "kitchen", ingredients: { meat_cow: 1 }, sellPrice: 450, desc: "五星級主廚火候煎烤的頂級牛排。" },
  { id: "dish_chicken_corn_soup", name: "鄉村雞肉濃湯", icon: "🍲🍗", station: "kitchen", ingredients: { crop_corn: 1, meat_chicken: 1 }, sellPrice: 150, desc: "玉米與雞肉交織的暖胃招牌湯。" },
  { id: "dish_pumpkin_pork", name: "黃金南瓜炙燒豚排", icon: "🎃🥓", station: "kitchen", ingredients: { crop_pumpkin: 1, meat_pig: 1 }, sellPrice: 560, desc: "南瓜泥搭配焦香豚排，高價宴客佳餚。" },
  { id: "dish_beef_tomato_stew", name: "紅酒番茄燉牛肉", icon: "🍅🥩", station: "kitchen", ingredients: { crop_tomato: 1, meat_cow: 1 }, sellPrice: 580, desc: "營地最高階料理！入口即化的極品燉肉。" }
];

export const ITEMS = {};

Object.values(CROPS).forEach((c) => {
  ITEMS[`seed_${c.id}`] = { id: `seed_${c.id}`, name: c.seedName, icon: `${c.icon}🌱`, category: "seed", cropId: c.id, buyPrice: c.seedPrice, sellPrice: 0 };
  ITEMS[`crop_${c.id}`] = { id: `crop_${c.id}`, name: c.name, icon: c.icon, category: "crop", cropId: c.id, sellPrice: c.sellPrice, feedBoost: c.feedBoost };
});

Object.values(ANIMALS).forEach((a) => {
  ITEMS[`egg_${a.id}`] = { id: `egg_${a.id}`, name: a.eggName, icon: a.icon, category: "egg", animalId: a.id, buyPrice: a.eggPrice, sellPrice: Math.floor(a.eggPrice * 0.5) };
  ITEMS[a.meatId] = { id: a.meatId, name: a.meatName, icon: a.meatIcon, category: "meat", animalId: a.id, sellPrice: a.meatSellPrice };
  if (a.byproduct) {
    ITEMS[a.byproduct.id] = { id: a.byproduct.id, name: a.byproduct.name, icon: a.byproduct.icon, category: "byproduct", animalId: a.id, sellPrice: a.byproduct.sellPrice };
  }
});

RECIPES.forEach((r) => {
  ITEMS[r.id] = { id: r.id, name: r.name, icon: r.icon, category: "dish", sellPrice: r.sellPrice };
});

export const UPGRADES = [
  { id: "kitchen", name: "解鎖料理台與鑄鐵鍋", icon: "🍲", price: 450, desc: "在營火旁架設料理台，解鎖高價湯品、烤鴨、牛排與複合豪華料理！" },
  { id: "farm_9", name: "擴充農地（6 → 9 格）", icon: "🌾", price: 500, desc: "開墾更多肥沃土地，一次種植 9 格作物。" },
  { id: "farm_12", name: "擴充農地（9 → 12 格）", icon: "🌻", price: 1200, requires: "farm_9", desc: "解鎖全部 12 格黃金農地，打造高效農場。" },
  { id: "farm_greenhouse", name: "晉級溫室農田（全作物加速 35%）", icon: "🌿", price: 2800, requires: "farm_12", desc: "為 12 格農地搭設恆溫玻璃溫室，所有作物成長加速 35%（可與澆水疊加）！" },
  { id: "farm_second", name: "開闢第二農田（12 → 24 格）", icon: "🌾✨", price: 5000, requires: "farm_greenhouse", desc: "在空島北側開闢第二座 12 格溫室農田，總耕作面積翻倍至 24 格！" },
  { id: "pen_6", name: "擴充動物圍欄（3 → 6 隻）", icon: "🏡", price: 750, desc: "擴大牧場圍欄與設施，同時孵化與飼養最多 6 隻動物。" },
  { id: "pen_9", name: "晉級大型牧場（6 → 9 隻）", icon: "🌾🏡", price: 1800, requires: "pen_6", desc: "大幅擴建牧場草地與圍欄空間，最多同時飼養 9 隻動物！" },
  { id: "pen_nursery", name: "晉級恆溫生態牧場（孵化・成長加速 35%）", icon: "🌟", price: 3500, requires: "pen_9", desc: "搭設恆溫孵蛋育幼棚與自動營養飼槽，所有動物孵化與成長速度提升 35%（可與餵食作物疊加）！" },
  { id: "pen_second", name: "擴建第二牧場（9 → 18 隻）", icon: "🏡✨", price: 6000, requires: "pen_nursery", desc: "在空島南側草地擴建第二座恆溫牧場，動物飼養上限翻倍至 18 隻！" },
  { id: "chest_40", name: "升級帳篷儲物箱（20 → 40 格）", icon: "📦", price: 350, desc: "擴充帳篷內的儲物箱容量，囤積更多珍貴食材與料理。" },
  { id: "chest_60", name: "擴建大型儲物箱（40 → 60 格）", icon: "📦", price: 800, requires: "chest_40", desc: "加裝雙層實木儲物櫃，容量提升至 60 格。" },
  { id: "chest_80", name: "升級豪華儲物庫（60 → 80 格）", icon: "🗄️", price: 1500, requires: "chest_60", desc: "打造分類保鮮儲物庫，輕鬆存放 80 件物資。" },
  { id: "chest_100", name: "晉級終極魔晶倉庫（80 → 100 格）", icon: "💎📦", price: 2500, requires: "chest_80", desc: "注入魔晶保鮮技術的頂級倉庫，最大容量擴充至 100 格！" }
];

export const UPGRADE_GROUPS = [
  { id: "kitchen_group", name: "料理台與鑄鐵鍋", icon: "🍲", steps: ["kitchen"] },
  { id: "farm_group", name: "農地擴充與溫室", icon: "🌾", steps: ["farm_9", "farm_12", "farm_greenhouse", "farm_second"] },
  { id: "pen_group", name: "牧場擴建與恆溫育幼", icon: "🏡", steps: ["pen_6", "pen_9", "pen_nursery", "pen_second"] },
  { id: "chest_group", name: "帳篷儲物箱擴容", icon: "📦", steps: ["chest_40", "chest_60", "chest_80", "chest_100"] }
];

export function formatDuration(sec) {
  const s = Math.max(0, Math.ceil(sec));
  if (s <= 0) return "已完成";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}時${m > 0 ? m + "分" : ""}`;
  if (m > 0) return `${m}分${rem > 0 && m < 5 ? rem + "秒" : ""}`;
  return `${rem}秒`;
}
