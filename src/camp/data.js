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

export const FISH = {
  crucian: {
    id: "crucian", name: "海島鯽魚", fryName: "鯽魚苗", icon: "🐟",
    fryPrice: 15, growSec: 15 * 60, sellPrice: 40,
    favCrop: "sweet_potato", speed: 0.72, zoneW: 0.34, stages: 1,
    minCm: 18, maxCm: 35,
    bodyColor: "#fb923c", accentColor: "#fde68a", scale: 0.95
  },
  trout: {
    id: "trout", name: "溪流鱒魚", fryName: "鱒魚苗", icon: "🐠",
    fryPrice: 35, growSec: 40 * 60, sellPrice: 85,
    favCrop: "corn", speed: 0.95, zoneW: 0.28, stages: 1,
    minCm: 30, maxCm: 55,
    bodyColor: "#10b981", accentColor: "#f472b6", scale: 1.05
  },
  grouper: {
    id: "grouper", name: "珊瑚石斑", fryName: "石斑苗", icon: "🐡",
    fryPrice: 65, growSec: 90 * 60, sellPrice: 155,
    favCrop: "tomato", speed: 1.18, zoneW: 0.24, stages: 2,
    minCm: 45, maxCm: 85,
    bodyColor: "#f43f5e", accentColor: "#fecdd3", scale: 1.12
  },
  tuna: {
    id: "tuna", name: "深海金槍魚", fryName: "金槍魚苗", icon: "🐟✨",
    fryPrice: 110, growSec: 180 * 60, sellPrice: 260,
    favCrop: "pumpkin", speed: 1.42, zoneW: 0.20, stages: 3,
    minCm: 110, maxCm: 210,
    bodyColor: "#0284c7", accentColor: "#facc15", scale: 1.28
  }
};

export const FISH_DRIFT_LOOT = [
  { kind: "item", itemId: "wood_pine", minQty: 1, maxQty: 2, label: "🪵 海島浮木（松木原木）", weight: 28 },
  { kind: "item", itemId: "wood_oak", minQty: 1, maxQty: 2, label: "🪵 海島浮木（橡木厚板）", weight: 18 },
  { kind: "item", itemId: "wood_sakura", minQty: 1, maxQty: 1, label: "🪵 珍稀漂流櫻木", weight: 9 },
  { kind: "item", itemId: "seed_tomato", minQty: 1, maxQty: 1, label: "🍾 神秘漂流瓶（番茄種子）", weight: 15 },
  { kind: "item", itemId: "seed_strawberry", minQty: 1, maxQty: 1, label: "🍾 神秘漂流瓶（草莓種子）", weight: 12 },
  { kind: "item", itemId: "seed_pumpkin", minQty: 1, maxQty: 1, label: "🍾 神秘漂流瓶（南瓜種子）", weight: 6 },
  { kind: "coins", minCoins: 30, maxCoins: 80, label: "🍾 神秘漂流瓶（沉船金幣）", weight: 12 }
];

export const RECIPES = [
  { id: "dish_roasted_sweet_potato", name: "炭烤地瓜", icon: "🍠🔥", station: "campfire", ingredients: { crop_sweet_potato: 1 }, sellPrice: 20, desc: "營火慢烤出的蜜香地瓜，破產翻身神物。" },
  { id: "dish_butter_corn", name: "奶油烤玉米", icon: "🌽🔥", station: "campfire", ingredients: { crop_corn: 1 }, sellPrice: 40, desc: "焦香甜脆的營火烤玉米。" },
  { id: "dish_grilled_chicken", name: "炭烤雞腿排", icon: "🍗🔥", station: "campfire", ingredients: { meat_chicken: 1 }, sellPrice: 95, desc: "外皮酥脆、肉汁飽滿的直火烤雞腿。" },
  { id: "dish_omelet", name: "海島嫩煎蛋捲", icon: "🍳🍅", station: "campfire", ingredients: { prod_egg_chicken: 1, crop_tomato: 1 }, sellPrice: 85, desc: "新鮮雞蛋搭配多汁番茄煎出的金黃蛋捲。" },
  { id: "dish_grilled_crucian", name: "鹽烤海島鯽魚", icon: "🐟🔥", station: "campfire", ingredients: { fish_crucian: 1 }, sellPrice: 65, desc: "營火直烤、外酥內嫩的入門海島烤魚。" },
  { id: "dish_trout_corn_skewer", name: "奶油烤鱒魚串", icon: "🐠🌽", station: "campfire", ingredients: { fish_trout: 1, crop_corn: 1 }, sellPrice: 155, desc: "鮮嫩鱒魚塊搭上香甜玉米，露營經典必烤串燒。" },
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
  { id: "dish_beef_tomato_stew", name: "紅酒番茄燉牛肉", icon: "🍅🥩", station: "kitchen", ingredients: { crop_tomato: 1, meat_cow: 1 }, sellPrice: 580, desc: "入口即化的極品燉肉。" },
  { id: "dish_egg_fish_fillet", name: "香煎玉子魚排", icon: "🐟🍳", station: "kitchen", ingredients: { fish_crucian: 1, prod_egg_chicken: 1 }, sellPrice: 110, desc: "金黃蛋香包裹細嫩魚肉，滑嫩可口。" },
  { id: "dish_strawberry_fish_salad", name: "海島草莓鮮魚沙拉", icon: "🍓🐟", station: "kitchen", ingredients: { fish_crucian: 1, crop_strawberry: 1 }, sellPrice: 185, desc: "清爽酸甜草莓果香搭上鮮甜魚片開胃菜。" },
  { id: "dish_salted_egg_fish", name: "鹹鴨蛋金沙魚片", icon: "🥚🐠", station: "kitchen", ingredients: { fish_trout: 1, prod_egg_duck: 1 }, sellPrice: 210, desc: "鹹蛋黃起沙裹滿酥脆鱒魚片的下飯招牌菜。" },
  { id: "dish_tomato_grouper", name: "番茄義式燉石斑", icon: "🍅🐡", station: "kitchen", ingredients: { fish_grouper: 1, crop_tomato: 1 }, sellPrice: 280, desc: "酸甜番茄湯底慢燉肥美珊瑚石斑。" },
  { id: "dish_corn_fish_chowder", name: "奶油玉米海鮮濃湯", icon: "🥛🐠", station: "kitchen", ingredients: { fish_trout: 1, prod_milk: 1, crop_corn: 1 }, sellPrice: 290, desc: "香醇鮮奶與魚鮮玉米交織的濃郁海島湯品。" },
  { id: "dish_pumpkin_grouper", name: "黃金南瓜燴魚片", icon: "🎃🐡", station: "kitchen", ingredients: { fish_grouper: 1, crop_pumpkin: 1 }, sellPrice: 380, desc: "金黃南瓜泥襯托鮮甜厚切石斑魚片。" },
  { id: "dish_surf_and_turf", name: "海陸雙拼炙燒盤", icon: "🐟🥩", station: "kitchen", ingredients: { fish_tuna: 1, meat_cow: 1 }, sellPrice: 680, desc: "頂級深海金槍魚與厚切牛肉的奢華海陸饗宴！" },
  { id: "dish_imperial_seafood_pot", name: "黃金南瓜燉海皇鍋", icon: "🍲✨", station: "kitchen", ingredients: { fish_tuna: 1, crop_pumpkin: 1, prod_milk: 1 }, sellPrice: 720, desc: "營地最高價終極宴客鍋物！深海金槍魚與金黃奶香濃湯的絕品融合。" }
];

export const TREES = {
  pine: {
    id: "pine", name: "松樹", seedlingName: "松樹苗", icon: "🌲",
    seedPrice: 12, growSec: 12 * 60,
    woodId: "wood_pine", woodName: "松木原木", woodIcon: "🪵", woodQty: 2,
    decorId: "decor_pine", decorName: "裝飾松樹", sellPrice: 12
  },
  oak: {
    id: "oak", name: "橡樹", seedlingName: "橡樹苗", icon: "🌳",
    seedPrice: 35, growSec: 35 * 60,
    woodId: "wood_oak", woodName: "橡木厚板", woodIcon: "🪵", woodQty: 2,
    decorId: "decor_oak", decorName: "裝飾橡樹", sellPrice: 35
  },
  sakura: {
    id: "sakura", name: "櫻花樹", seedlingName: "櫻花樹苗", icon: "🌸",
    seedPrice: 80, growSec: 90 * 60,
    woodId: "wood_sakura", woodName: "珍稀櫻木", woodIcon: "🪵", woodQty: 2,
    decorId: "decor_sakura", decorName: "裝飾櫻花樹", sellPrice: 75
  }
};

export const CRAFT_FURNITURE = [
  { id: "craft_chair", name: "原木休閒椅", icon: "🪑", ingredients: { wood_pine: 2 }, sellPrice: 36, desc: "松木製成的輕巧休閒木椅，室內外皆可擺放。" },
  { id: "craft_bench", name: "羊毛長椅", icon: "🛋️", ingredients: { wood_pine: 2, prod_wool: 1 }, sellPrice: 120, desc: "鋪上蓬鬆羊毛坐墊的雙人長椅，柔軟舒適。" },
  { id: "craft_fence", name: "橡木花架欄", icon: "🪴", ingredients: { wood_oak: 2 }, sellPrice: 85, desc: "質感厚實的橡木花槽圍欄，為營地增添生氣。" },
  { id: "craft_carpet", name: "暖心羊毛毯", icon: "🧶", ingredients: { prod_wool: 2 }, sellPrice: 190, desc: "純手工編織的厚實羊毛地毯，溫暖又氣派。" },
  { id: "craft_table", name: "橡木圓餐桌", icon: "🪵", ingredients: { wood_oak: 3, wood_pine: 1 }, sellPrice: 140, desc: "厚實橡木拼接的圓形餐桌，聚會野餐必備。" },
  { id: "craft_swing", name: "櫻花雙人鞦韆", icon: "🌸", ingredients: { wood_sakura: 2, prod_wool: 1 }, sellPrice: 260, desc: "夢幻櫻木打造的雙人庭園鞦韆，島嶼人氣造景。" },
  { id: "craft_gazebo", name: "櫻木和風涼亭", icon: "🏮", ingredients: { wood_sakura: 3, wood_oak: 2, prod_wool: 2 }, sellPrice: 520, desc: "珍稀櫻木與羊毛織帳打造的奢華海島涼亭！" }
];

export const SHOP_FURNITURE = [
  { id: "shop_tv", name: "復古映像管電視", icon: "📺", price: 4800, desc: "商船帶來的彩色電視，天線還收得到海島頻道！" },
  { id: "shop_fridge", name: "雙門小冰箱", icon: "🧊", price: 6800, desc: "復古薄荷綠電冰箱，冰鎮果汁與食材必備。" },
  { id: "shop_gramophone", name: "黑膠留聲機", icon: "📻", price: 3500, desc: "黃銅喇叭留聲機，為營地與小屋播放爵士樂。" },
  { id: "shop_coffee", name: "義式咖啡機", icon: "☕", price: 5600, desc: "不鏽鋼濃縮咖啡機，早晨來杯香醇海島拿鐵。" },
  { id: "shop_arcade", name: "迷你街機台", icon: "🕹️", price: 9500, desc: "懷舊像素風遊戲機台，螢幕閃爍霓虹光彩！" },
  { id: "shop_aquarium", name: "珊瑚熱帶魚缸", icon: "🐠", price: 12000, desc: "發光藍海玻璃水族箱，裡面有熱帶魚悠游。" },
  { id: "shop_sofa", name: "北歐雲朵布藝沙發", icon: "🛋️", price: 4200, desc: "靈感源自北歐極簡布藝沙發，蓬鬆米白坐墊配雙色抱枕。" },
  { id: "shop_bookshelf", name: "格子原木展示書櫃", icon: "📚", price: 3200, desc: "經典九宮格樺木書架，內含精裝書、陶瓷花瓶與藤編收納籃。" },
  { id: "shop_bed_canopy", name: "法式四柱帷幔雙人床", icon: "🛏️", price: 7800, desc: "精品民宿風胡桃木四柱床，搭配薄紗頂篷與柔藍羽絨被。" },
  { id: "shop_lamp_arc", name: "極簡黃銅釣魚落地燈", icon: "💡", price: 2600, desc: "大理石底座配弧形黃銅燈桿，散發溫暖居家閱讀光線。" },
  { id: "shop_dining_set", name: "白橡木一桌兩椅餐組", icon: "🍽️", price: 5200, desc: "日系無印風白橡木餐桌組，附陶瓷茶具與兩張曲線餐椅。" },
  { id: "shop_wardrobe", name: "百葉雙門原木衣櫃", icon: "🚪", price: 4600, desc: "梣木百葉門衣櫃配黃銅把手，兼具透氣與溫潤木質質感。" },
  { id: "shop_bathtub", name: "貓腳琺瑯泡澡浴缸", icon: "🛁", price: 8400, desc: "復古歐風白色獨立浴缸，金色獅腳底座搭配天藍泡泡泉水。" },
  { id: "shop_piano", name: "典雅烏木直立式鋼琴", icon: "🎹", price: 11000, desc: "鋼琴烤漆烏木琴身配黃銅踏板、黑白琴鍵與琴凳。" },
  { id: "shop_fireplace", name: "北歐紅磚暖爐壁爐", icon: "🔥", price: 9200, desc: "紅磚壁爐搭配原木壁爐架與搖曳暖橘火光，冬夜最溫馨。" },
  { id: "shop_plant_fiddle", name: "北歐琴葉榕陶瓷盆栽", icon: "🌿", price: 1800, desc: "網紅居家必備的大型琴葉榕，搭配羅紋米白陶瓷花盆。" },
  { id: "shop_sponsor_box", name: "贊助箱", icon: "🪙", price: 0, desc: "胡桃木展示台上旋轉的黃金紀念幣！擺放後來訪好友可點擊贊助金幣並登上贊助榜。" }
];

export const ALL_PLACEABLE_FURNITURE = [...CRAFT_FURNITURE, ...SHOP_FURNITURE];

export const ITEMS = {};

Object.values(CROPS).forEach((c) => {
  ITEMS[`seed_${c.id}`] = { id: `seed_${c.id}`, name: c.seedName, icon: `${c.icon}🌱`, category: "seed", cropId: c.id, buyPrice: c.seedPrice, sellPrice: 0 };
  ITEMS[`crop_${c.id}`] = { id: `crop_${c.id}`, name: c.name, icon: c.icon, category: "crop", cropId: c.id, sellPrice: c.sellPrice, feedBoost: c.feedBoost };
});

Object.values(TREES).forEach((t) => {
  ITEMS[`seedling_${t.id}`] = { id: `seedling_${t.id}`, name: t.seedlingName, icon: `${t.icon}🌱`, category: "seedling", treeId: t.id, buyPrice: t.seedPrice, sellPrice: 0 };
  ITEMS[t.woodId] = { id: t.woodId, name: t.woodName, icon: t.woodIcon, category: "wood", treeId: t.id, sellPrice: t.sellPrice };
  ITEMS[t.decorId] = { id: t.decorId, name: t.decorName, icon: t.icon, category: "decor_tree", treeId: t.id, sellPrice: t.sellPrice * 2 };
});

CRAFT_FURNITURE.forEach((f) => {
  ITEMS[f.id] = { id: f.id, name: f.name, icon: f.icon, category: "craft_furn", furnId: f.id, sellPrice: f.sellPrice };
});

SHOP_FURNITURE.forEach((f) => {
  ITEMS[f.id] = { id: f.id, name: f.name, icon: f.icon, category: "shop_furn", furnId: f.id, buyPrice: f.price, sellPrice: Math.floor(f.price * 0.5) };
});

Object.values(ANIMALS).forEach((a) => {
  ITEMS[`egg_${a.id}`] = { id: `egg_${a.id}`, name: a.eggName, icon: a.icon, category: "egg", animalId: a.id, buyPrice: a.eggPrice, sellPrice: Math.floor(a.eggPrice * 0.5) };
  ITEMS[a.meatId] = { id: a.meatId, name: a.meatName, icon: a.meatIcon, category: "meat", animalId: a.id, sellPrice: a.meatSellPrice };
  if (a.byproduct) {
    ITEMS[a.byproduct.id] = { id: a.byproduct.id, name: a.byproduct.name, icon: a.byproduct.icon, category: "byproduct", animalId: a.id, sellPrice: a.byproduct.sellPrice };
  }
});

Object.values(FISH).forEach((f) => {
  ITEMS[`fry_${f.id}`] = { id: `fry_${f.id}`, name: f.fryName, icon: f.icon, category: "fry", fishId: f.id, buyPrice: f.fryPrice, sellPrice: Math.floor(f.fryPrice * 0.5) };
  ITEMS[`fish_${f.id}`] = { id: `fish_${f.id}`, name: f.name, icon: f.icon, category: "fish", fishId: f.id, sellPrice: f.sellPrice };
});

RECIPES.forEach((r) => {
  ITEMS[r.id] = { id: r.id, name: r.name, icon: r.icon, category: "dish", sellPrice: r.sellPrice };
});

export const UPGRADES = [
  { id: "kitchen", name: "解鎖料理台與鑄鐵鍋", icon: "🍲", price: 450, desc: "在營火旁架設料理台，解鎖高價湯品、烤鴨、牛排與複合豪華料理！" },
  { id: "farm_9", name: "擴充農地（6 → 9 格）", icon: "🌾", price: 500, desc: "開墾更多肥沃土地，一次種植 9 格作物。" },
  { id: "farm_12", name: "擴充農地（9 → 12 格）", icon: "🌻", price: 1200, requires: "farm_9", desc: "解鎖全部 12 格黃金農地，打造高效農場。" },
  { id: "farm_greenhouse", name: "晉級溫室農田（第一農田加速 35%）", icon: "🌿", price: 2800, requires: "farm_12", desc: "為第一農田搭設恆溫玻璃溫室，第一農田作物成長加速 35%（可與澆水疊加）！" },
  { id: "farm2_unlock", name: "開闢第二農田（解鎖 6 格）", icon: "🌾✨", price: 1500, desc: "在空島北側獨立開闢第二座農田，額外獲得 6 格可耕作土地（與第一農田互不影響）！" },
  { id: "farm2_9", name: "擴充第二農田（6 → 9 格）", icon: "🌾", price: 2200, requires: "farm2_unlock", desc: "開墾第二農田更多肥沃土地，擴充至 9 格作物。" },
  { id: "farm2_12", name: "擴充第二農田（9 → 12 格）", icon: "🌻", price: 3200, requires: "farm2_9", desc: "解鎖第二農田全部 12 格黃金農地。" },
  { id: "farm2_greenhouse", name: "晉級第二溫室農田（第二農田加速 35%）", icon: "🌿✨", price: 4500, requires: "farm2_12", desc: "為第二農田搭設恆溫玻璃溫室，第二農田作物成長加速 35%（可與澆水疊加）！" },
  { id: "forest_6", name: "擴建林場（4 → 6 格）", icon: "🌲", price: 600, desc: "擴大島嶼林場面積，同時栽種最多 6 棵樹木。" },
  { id: "forest_9", name: "晉級大型林場（6 → 9 格）", icon: "🌳", price: 1500, requires: "forest_6", desc: "將林場擴建至 9 格滿編，穩定產出大量高級木材與裝飾樹！" },
  { id: "pond_6", name: "擴建生態魚池（4 → 6 尾）", icon: "🐟", price: 300, desc: "拓寬石砌魚池水域，可同時放養最多 6 尾魚。" },
  { id: "pond_8", name: "晉級大型生態魚池（6 → 8 尾）", icon: "🐠", price: 650, requires: "pond_6", desc: "將生態魚池擴建至 8 尾滿編，打造豐收垂釣天堂！" },
  { id: "pen_6", name: "擴充動物圍欄（3 → 6 隻）", icon: "🏡", price: 750, desc: "擴大第一牧場圍欄與設施，同時孵化與飼養最多 6 隻動物。" },
  { id: "pen_9", name: "晉級大型牧場（6 → 9 隻）", icon: "🌾🏡", price: 1800, requires: "pen_6", desc: "大幅擴建第一牧場草地與圍欄空間，最多同時飼養 9 隻動物！" },
  { id: "pen_nursery", name: "晉級恆溫生態牧場（第一牧場加速 35%）", icon: "🌟", price: 3500, requires: "pen_9", desc: "為第一牧場搭設恆溫育幼棚，第一牧場動物孵化與成長速度提升 35%！" },
  { id: "pen2_unlock", name: "擴建第二牧場（解鎖 3 隻）", icon: "🏡✨", price: 2000, desc: "在空島南側草地獨立擴建第二座牧場，額外獲得 3 隻動物飼養空間（與第一牧場互不影響）！" },
  { id: "pen2_6", name: "擴充第二牧場圍欄（3 → 6 隻）", icon: "🏡", price: 2800, requires: "pen2_unlock", desc: "擴大第二牧場圍欄與設施，第二牧場可飼養最多 6 隻動物。" },
  { id: "pen2_9", name: "晉級第二大型牧場（6 → 9 隻）", icon: "🌾🏡", price: 4000, requires: "pen2_6", desc: "擴建第二牧場草地空間，第二牧場最多同時飼養 9 隻動物！" },
  { id: "pen2_nursery", name: "晉級第二恆溫牧場（第二牧場加速 35%）", icon: "🌟✨", price: 5500, requires: "pen2_9", desc: "為第二牧場搭設恆溫育幼設施，第二牧場動物孵化與成長速度提升 35%！" },
  { id: "chest_40", name: "升級帳篷儲物箱（20 → 40 格）", icon: "📦", price: 350, desc: "擴充帳篷內的儲物箱容量，囤積更多珍貴食材與料理。" },
  { id: "chest_60", name: "擴建大型儲物箱（40 → 60 格）", icon: "📦", price: 800, requires: "chest_40", desc: "加裝雙層實木儲物櫃，容量提升至 60 格。" },
  { id: "chest_80", name: "升級豪華儲物庫（60 → 80 格）", icon: "🗄️", price: 1500, requires: "chest_60", desc: "打造分類保鮮儲物庫，輕鬆存放 80 件物資。" },
  { id: "chest_100", name: "晉級終極魔晶倉庫（80 → 100 格）", icon: "💎📦", price: 2500, requires: "chest_80", desc: "注入魔晶保鮮技術的頂級倉庫，最大容量擴充至 100 格！" },
  { id: "tent_lv2", name: "升級雙層帆布大帳篷（Lv.1 → Lv.2）", icon: "⛺", price: 2500, requires: ["farm_9", "pen_6"], desc: "條件：第一農田 9 格 + 第一牧場 6 隻。升級後享【每小時固定收益 +30 幣】與【全產物售價 +5%】！" },
  { id: "tent_lv3", name: "改建溫馨原木小屋（Lv.2 → Lv.3）", icon: "🪵", price: 6500, requires: ["tent_lv2", "farm2_unlock", "pen2_unlock"], desc: "條件：Lv.2 大帳篷 + 第二農田 + 第二牧場。改建後享【每小時固定收益 +80 幣】與【全產物售價 +12%】！" },
  { id: "tent_lv4", name: "晉級石砌莊園宅邸（Lv.3 → Lv.4）", icon: "🏰", price: 15000, requires: ["tent_lv3", "farm_greenhouse", "pen_nursery"], desc: "條件：Lv.3 小屋 + 第一溫室 + 第一恆溫牧場。晉級後享【每小時固定收益 +200 幣】與【全產物售價 +25%】！" }
];

export const UPGRADE_GROUPS = [
  { id: "tent_group", name: "帳篷與小屋升級", icon: "⛺", steps: ["tent_lv2", "tent_lv3", "tent_lv4"] },
  { id: "kitchen_group", name: "料理台與鑄鐵鍋", icon: "🍲", steps: ["kitchen"] },
  { id: "farm_group", name: "第一農田擴充與溫室", icon: "🌾", steps: ["farm_9", "farm_12", "farm_greenhouse"] },
  { id: "farm2_group", name: "第二農田開發與溫室", icon: "🌾✨", steps: ["farm2_unlock", "farm2_9", "farm2_12", "farm2_greenhouse"] },
  { id: "forest_group", name: "島嶼林場擴建", icon: "🌲", steps: ["forest_6", "forest_9"] },
  { id: "pond_group", name: "生態魚池擴建", icon: "🐟", steps: ["pond_6", "pond_8"] },
  { id: "pen_group", name: "第一牧場擴建與恆溫", icon: "🏡", steps: ["pen_6", "pen_9", "pen_nursery"] },
  { id: "pen2_group", name: "第二牧場開發與恆溫", icon: "🏡✨", steps: ["pen2_unlock", "pen2_6", "pen2_9", "pen2_nursery"] },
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
