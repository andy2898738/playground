// 《鬼島求生》1F 求生營地微縮 3D RPG 資料與數值表

export const SKIN_TONES = [
  { id: "fair", name: "白皙", hex: "#fde4d0" },
  { id: "ivory", name: "象牙", hex: "#f5cfa8" },
  { id: "natural", name: "自然", hex: "#e8b48a" },
  { id: "wheat", name: "小麥", hex: "#d19564" },
  { id: "bronze", name: "古銅", hex: "#a86d42" },
  { id: "deep", name: "深棕", hex: "#6f4428" }
];

export const HAIR_COLORS = [
  { id: "jet", name: "極夜黑", hex: "#1f222b" },
  { id: "espresso", name: "深焙棕", hex: "#4a3123" },
  { id: "milktea", name: "奶茶亞麻", hex: "#bfa181" },
  { id: "honey", name: "蜂蜜金", hex: "#dfb469" },
  { id: "mistblue", name: "霧灰藍", hex: "#5a728c" },
  { id: "berry", name: "莓果酒紅", hex: "#7d2940" },
  { id: "lavender", name: "煙燻紫", hex: "#7e6a9c" },
  { id: "silver", name: "月光銀", hex: "#cfd6e0" }
];

// 精簡雙主打髮型：男生韓式微分碎蓋、女生大波浪長髮（皆可自由切換）
export const HAIRSTYLES = [
  { id: "korean_fringe", name: "韓式微分碎蓋", genderHint: "male" },
  { id: "long_wavy", name: "大波浪長髮", genderHint: "female" }
];

export const OUTFIT_SLOTS = {
  top: [
    { id: "top_tee_amber", name: "冒險者短袖", color: "#e88b38", accent: "#fff3d6", price: 0 },
    { id: "top_vest_olive", name: "露營工裝背心", color: "#4d6b47", accent: "#c9a86a", price: 0 },
    { id: "top_hoodie_sky", name: "海風連帽T", color: "#3b82b8", accent: "#e2f1ff", price: 0 },
    { id: "top_shirt_coral", name: "海島花襯衫", color: "#d95d5d", accent: "#ffd685", price: 0 },
    { id: "top_jacket_noir", name: "暗夜機能外套", color: "#272c3a", accent: "#2dd4bf", price: 90 },
    { id: "top_chef_white", name: "營地主廚服", color: "#f4f5f7", accent: "#d94848", price: 140 },
    { id: "top_royal_gold", name: "魔晶探險禮裝", color: "#5e3c8c", accent: "#fbbf24", price: 220 }
  ],
  bottom: [
    { id: "bot_shorts_khaki", name: "卡其求生短褲", color: "#b59563", price: 0 },
    { id: "bot_jeans_denim", name: "丹寧長褲", color: "#36537a", price: 0 },
    { id: "bot_cargo_charcoal", name: "炭灰工裝褲", color: "#3a3f47", price: 0 },
    { id: "bot_skirt_cream", name: "奶油百褶裙", color: "#e6dcc8", price: 0 },
    { id: "bot_pants_forest", name: "秘境獵人褲", color: "#2e4a38", price: 70 },
    { id: "bot_pants_royal", name: "星紋長褲", color: "#2d254a", price: 130 }
  ],
  shoes: [
    { id: "shoe_boots_brown", name: "焦糖登山靴", color: "#6e472b", price: 0 },
    { id: "shoe_sneaker_white", name: "純白帆布鞋", color: "#e8edf2", price: 0 },
    { id: "shoe_sandal_tan", name: "海島涼鞋", color: "#b07d4f", price: 0 },
    { id: "shoe_neon_runner", name: "魔晶跑鞋", color: "#1f2937", accent: "#2dd4bf", price: 85 }
  ],
  hat: [
    { id: "hat_none", name: "無頭飾", color: null, price: 0 },
    { id: "hat_straw", name: "農夫草帽", color: "#e0be6e", accent: "#b84339", price: 60 },
    { id: "hat_beanie", name: "針織毛帽", color: "#c2593f", price: 75 },
    { id: "hat_explorer", name: "探險家帽", color: "#6b4c35", accent: "#fbbf24", price: 120 },
    { id: "hat_crown", name: "黃金小皇冠", color: "#fbbf24", accent: "#ef4444", price: 260 }
  ],
  back: [
    { id: "back_none", name: "無背飾", color: null, price: 0 },
    { id: "back_pack_canvas", name: "求生帆布背包", color: "#8c6239", accent: "#d4b483", price: 0 },
    { id: "back_pack_tech", name: "魔晶機能背包", color: "#2f3e46", accent: "#2dd4bf", price: 110 },
    { id: "back_cape_sunset", name: "夕陽旅人披風", color: "#c94c4c", accent: "#f7c873", price: 180 }
  ]
};

export const DEFAULT_AVATAR = {
  gender: "male",
  skin: "natural",
  hairStyle: "korean_fringe",
  hairColor: "espresso",
  top: "top_tee_amber",
  bottom: "bot_shorts_khaki",
  shoes: "shoe_boots_brown",
  hat: "hat_none",
  back: "back_pack_canvas"
};

// 帳篷室內可布置家具（點擊帳篷內地板槽位可購買／擺放／收回）
export const FURNITURE = [
  { id: "furn_bed", name: "暖藍睡袋床", icon: "🛏️", price: 0, slotType: "corner", desc: "初期贈送的舒適求生睡袋。" },
  { id: "furn_rug", name: "暖橘編織地毯", icon: "🧶", price: 0, slotType: "center", desc: "鋪在帳篷中央的溫暖地毯。" },
  { id: "furn_lantern", name: "魔晶營燈架", icon: "🏮", price: 60, slotType: "side", desc: "散發青金微光的魔晶立燈。" },
  { id: "furn_table", name: "原木小茶几", icon: "🪑", price: 80, slotType: "side", desc: "擺放茶杯與筆記的實木小桌。" },
  { id: "furn_plant", name: "翠綠盆栽", icon: "🪴", price: 50, slotType: "side", desc: "為帳篷增添生氣的浮島植栽。" },
  { id: "furn_trophy", name: "黃金魔晶擺飾", icon: "💎", price: 160, slotType: "side", desc: "閃耀奢華光芒的島嶼紀念水晶。" }
];

// 農作物定義（秒）
export const CROPS = {
  sweet_potato: {
    id: "sweet_potato",
    name: "地瓜",
    seedName: "地瓜苗",
    icon: "🍠",
    seedPrice: 0, // 破產友善：免費無限種
    growSec: 10 * 60,
    sellPrice: 12,
    color: "#a84a7a",
    leafColor: "#579c68"
  },
  corn: {
    id: "corn",
    name: "玉米",
    seedName: "玉米種子",
    icon: "🌽",
    seedPrice: 10,
    growSec: 25 * 60,
    sellPrice: 24,
    color: "#fbbf24",
    leafColor: "#579c68"
  },
  tomato: {
    id: "tomato",
    name: "番茄",
    seedName: "番茄種子",
    icon: "🍅",
    seedPrice: 20,
    growSec: 60 * 60,
    sellPrice: 45,
    color: "#ef4444",
    leafColor: "#3d7c54"
  },
  strawberry: {
    id: "strawberry",
    name: "海島草莓",
    seedName: "草莓種子",
    icon: "🍓",
    seedPrice: 35,
    growSec: 2 * 60 * 60,
    sellPrice: 75,
    color: "#f43f5e",
    leafColor: "#4da365"
  },
  pumpkin: {
    id: "pumpkin",
    name: "黃金南瓜",
    seedName: "南瓜種子",
    icon: "🎃",
    seedPrice: 60,
    growSec: 4 * 60 * 60,
    sellPrice: 130,
    color: "#f97316",
    leafColor: "#3d7c54"
  }
};

// 動物蛋與養殖定義（秒）
export const ANIMALS = {
  chicken: {
    id: "chicken",
    name: "小雞",
    eggName: "小雞蛋",
    icon: "🐣",
    animalIcon: "🐔",
    eggPrice: 25,
    hatchSec: 15 * 60,
    growSec: 45 * 60,
    meatId: "meat_chicken",
    meatName: "生雞肉",
    meatIcon: "🍗",
    meatSellPrice: 60,
    bodyColor: "#fff8e7",
    accentColor: "#e65239",
    scale: 0.72
  },
  duck: {
    id: "duck",
    name: "小鴨",
    eggName: "小鴨蛋",
    icon: "🥚",
    animalIcon: "🦆",
    eggPrice: 45,
    hatchSec: 30 * 60,
    growSec: 90 * 60,
    meatId: "meat_duck",
    meatName: "生鴨肉",
    meatIcon: "🍖",
    meatSellPrice: 105,
    bodyColor: "#f7e07e",
    accentColor: "#eb8a2f",
    scale: 0.8
  },
  pig: {
    id: "pig",
    name: "小豬",
    eggName: "小豬蛋",
    icon: "🩷",
    animalIcon: "🐷",
    eggPrice: 75,
    hatchSec: 45 * 60,
    growSec: 150 * 60,
    meatId: "meat_pig",
    meatName: "生豬肉",
    meatIcon: "🥓",
    meatSellPrice: 175,
    bodyColor: "#f7b2be",
    accentColor: "#de7c90",
    scale: 0.96
  },
  cow: {
    id: "cow",
    name: "小牛",
    eggName: "小牛蛋",
    icon: "🤍",
    animalIcon: "🐮",
    eggPrice: 120,
    hatchSec: 60 * 60,
    growSec: 240 * 60,
    meatId: "meat_cow",
    meatName: "頂級牛肉",
    meatIcon: "🥩",
    meatSellPrice: 280,
    bodyColor: "#f5f5f5",
    accentColor: "#333333",
    scale: 1.12
  }
};

// 料理與肉品加工配方
export const RECIPES = [
  { id: "dish_roasted_sweet_potato", name: "炭烤地瓜", icon: "🍠🔥", station: "campfire", ingredients: { crop_sweet_potato: 1 }, sellPrice: 20, desc: "營火慢烤出的蜜香地瓜，破產翻身神物。" },
  { id: "dish_butter_corn", name: "奶油烤玉米", icon: "🌽🔥", station: "campfire", ingredients: { crop_corn: 1 }, sellPrice: 40, desc: "焦香甜脆的營火烤玉米。" },
  { id: "dish_grilled_chicken", name: "炭烤雞腿排", icon: "🍗🔥", station: "campfire", ingredients: { meat_chicken: 1 }, sellPrice: 95, desc: "外皮酥脆、肉汁飽滿的直火烤雞腿。" },
  { id: "dish_tomato_soup", name: "義式番茄濃湯", icon: "🍅🍲", station: "kitchen", ingredients: { crop_tomato: 1 }, sellPrice: 75, desc: "酸甜濃郁的鑄鐵鍋燉湯。" },
  { id: "dish_strawberry_jam", name: "海島草莓果醬", icon: "🍓🫙", station: "kitchen", ingredients: { crop_strawberry: 1 }, sellPrice: 125, desc: "手工慢熬的香甜果醬，碼頭商人最愛。" },
  { id: "dish_pumpkin_soup", name: "黃金南瓜濃湯", icon: "🎃🍲", station: "kitchen", ingredients: { crop_pumpkin: 1 }, sellPrice: 220, desc: "綿密香濃的高級金黃湯品。" },
  { id: "dish_roast_duck", name: "脆皮烤鴨", icon: "🦆🔥", station: "kitchen", ingredients: { meat_duck: 1 }, sellPrice: 165, desc: "油亮酥脆的秘製海島烤鴨。" },
  { id: "dish_smoked_bacon", name: "煙燻培根排", icon: "🥓✨", station: "kitchen", ingredients: { meat_pig: 1 }, sellPrice: 280, desc: "果木煙燻厚切豚肉，香氣四溢。" },
  { id: "dish_charcoal_steak", name: "厚切炭烤牛排", icon: "🥩🔥", station: "kitchen", ingredients: { meat_cow: 1 }, sellPrice: 450, desc: "五星級主廚火候煎烤的頂級牛排。" },
  { id: "dish_chicken_corn_soup", name: "鄉村雞肉濃湯", icon: "🍲🍗", station: "kitchen", ingredients: { crop_corn: 1, meat_chicken: 1 }, sellPrice: 150, desc: "玉米與雞肉交織的暖胃招牌湯。" },
  { id: "dish_pumpkin_pork", name: "黃金南瓜炙燒豚排", icon: "🎃🥓", station: "kitchen", ingredients: { crop_pumpkin: 1, meat_pig: 1 }, sellPrice: 560, desc: "南瓜泥搭配焦香豚排，高價宴客佳餚。" },
  { id: "dish_beef_tomato_stew", name: "紅酒番茄燉牛肉", icon: "🍅🥩", station: "kitchen", ingredients: { crop_tomato: 1, meat_cow: 1 }, sellPrice: 580, desc: "營地最高階料理！入口即化的極品燉肉。" }
];

export const ITEMS = {};

Object.values(CROPS).forEach((c) => {
  ITEMS[`seed_${c.id}`] = { id: `seed_${c.id}`, name: c.seedName, icon: `${c.icon}🌱`, category: "seed", cropId: c.id, buyPrice: c.seedPrice, sellPrice: 0 };
  ITEMS[`crop_${c.id}`] = { id: `crop_${c.id}`, name: c.name, icon: c.icon, category: "crop", cropId: c.id, sellPrice: c.sellPrice };
});

Object.values(ANIMALS).forEach((a) => {
  ITEMS[`egg_${a.id}`] = { id: `egg_${a.id}`, name: a.eggName, icon: a.icon, category: "egg", animalId: a.id, buyPrice: a.eggPrice, sellPrice: Math.floor(a.eggPrice * 0.5) };
  ITEMS[a.meatId] = { id: a.meatId, name: a.meatName, icon: a.meatIcon, category: "meat", animalId: a.id, sellPrice: a.meatSellPrice };
});

RECIPES.forEach((r) => {
  ITEMS[r.id] = { id: r.id, name: r.name, icon: r.icon, category: "dish", sellPrice: r.sellPrice };
});

export const UPGRADES = [
  { id: "kitchen", name: "解鎖料理台與鑄鐵鍋", icon: "🍲", price: 100, desc: "在營火旁架設料理台，解鎖高價湯品、烤鴨、牛排與複合豪華料理！" },
  { id: "farm_9", name: "擴充農地（6 → 9 格）", icon: "🌾", price: 120, desc: "開墾更多肥沃土地，一次種植 9 格作物。" },
  { id: "farm_12", name: "擴充農地（9 → 12 格）", icon: "🌻", price: 250, requires: "farm_9", desc: "解鎖全部 12 格黃金農地，打造高效農場。" },
  { id: "pen_6", name: "擴充動物圍欄（3 → 6 隻）", icon: "🏡", price: 180, desc: "擴大牧場空間，同時孵化與飼養最多 6 隻動物。" },
  { id: "chest_40", name: "升級帳篷儲物箱（20 → 40 格）", icon: "📦", price: 80, desc: "擴充帳篷內的儲物箱容量，囤積更多珍貴食材與料理。" }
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
