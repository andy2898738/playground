export const BNB_COLS = 15;
export const BNB_ROWS = 13;

export const CHAR_SPECS = [
  { id: "bazzi", name: "藍寶", subtitle: "經典水手", price: 0, body: "#38bdf8", hat: "#0284c7", skin: "#fde68a", trim: "#f8fafc" },
  { id: "dao", name: "睏寶", subtitle: "睡帽寶寶", price: 800, body: "#fbbf24", hat: "#d97706", skin: "#fef3c7", trim: "#fffbeb" },
  { id: "marid", name: "痞子妹", subtitle: "雙馬尾少女", price: 1200, body: "#f43f5e", hat: "#e11d48", skin: "#ffe4e6", trim: "#fbcfe8" },
  { id: "mos", name: "工頭", subtitle: "安全帽隊長", price: 1500, body: "#a855f7", hat: "#eab308", skin: "#fde68a", trim: "#f3e8ff" }
];

export function getCharSpec(id) {
  return CHAR_SPECS.find((c) => c.id === id) || CHAR_SPECS[0];
}

export const MAP_CONFIGS = {
  village: {
    id: "village",
    name: "🏘️ 海盜村莊",
    desc: "草叢隱身伏擊 · 經典紅瓦街區",
    floorA: "#84cc16",
    floorB: "#65a30d",
    border: "#1e293b",
    wallTop: "#ef4444",
    wallFront: "#991b1b",
    wallTrim: "#fef3c7",
    crateTop: "#f59e0b",
    crateFront: "#b45309",
    crateLine: "#78350f",
    bush: "#15803d",
    bushLight: "#22c55e",
    crateDensity: 0.56,
    bushDensity: 0.11,
    teleporters: []
  },
  ice: {
    id: "ice",
    name: "❄️ 冰雪樂園",
    desc: "冰晶雪屋 · 清晰對比快攻",
    floorA: "#bae6fd",
    floorB: "#7dd3fc",
    border: "#0f172a",
    wallTop: "#38bdf8",
    wallFront: "#0369a1",
    wallTrim: "#f0f9ff",
    crateTop: "#e0f2fe",
    crateFront: "#60a5fa",
    crateLine: "#1d4ed8",
    bush: "#0f766e",
    bushLight: "#2dd4bf",
    crateDensity: 0.58,
    bushDensity: 0.08,
    teleporters: []
  },
  jungle: {
    id: "jungle",
    name: "🌴 叢林遺蹟",
    desc: "雙向魔法傳送陣 · 草叢伏擊",
    floorA: "#a3e635",
    floorB: "#84cc16",
    border: "#14532d",
    wallTop: "#78716c",
    wallFront: "#44403c",
    wallTrim: "#d6d3d1",
    crateTop: "#d97706",
    crateFront: "#92400e",
    crateLine: "#451a03",
    bush: "#166534",
    bushLight: "#4ade80",
    crateDensity: 0.52,
    bushDensity: 0.14,
    teleporters: [
      { ax: 3, ay: 3, bx: 11, by: 9 },
      { ax: 11, ay: 3, bx: 3, by: 9 }
    ]
  },
  ship: {
    id: "ship",
    name: "🚢 鬼盜海賊船",
    desc: "高密度木箱 · 滿道具大亂鬥",
    floorA: "#d97706",
    floorB: "#b45309",
    border: "#0c4a6e",
    wallTop: "#475569",
    wallFront: "#1e293b",
    wallTrim: "#cbd5e1",
    crateTop: "#fbbf24",
    crateFront: "#d97706",
    crateLine: "#78350f",
    bush: "#065f46",
    bushLight: "#10b981",
    crateDensity: 0.68,
    bushDensity: 0.06,
    teleporters: []
  }
};

function seededRand(seed) {
  let s = (seed >>> 0) || 1234567;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function isSpawnSafeTile(x, y) {
  const corners = [[1, 1], [BNB_COLS - 2, 1], [1, BNB_ROWS - 2], [BNB_COLS - 2, BNB_ROWS - 2]];
  return corners.some(([cx, cy]) => Math.abs(cx - x) + Math.abs(cy - y) <= 2);
}

// Cell types: 0 = empty, 1 = indestructible wall, 2 = destructible crate, 3 = hiding bush
export function buildBnbMap(mapId, seed = 1001) {
  const cfg = MAP_CONFIGS[mapId] || MAP_CONFIGS.village;
  const rng = seededRand(seed);
  const grid = Array.from({ length: BNB_ROWS }, () => Array(BNB_COLS).fill(0));
  const tpSet = new Set();
  for (const tp of cfg.teleporters || []) {
    tpSet.add(`${tp.ax},${tp.ay}`);
    tpSet.add(`${tp.bx},${tp.by}`);
  }

  for (let y = 0; y < BNB_ROWS; y++) {
    for (let x = 0; x < BNB_COLS; x++) {
      if (x === 0 || x === BNB_COLS - 1 || y === 0 || y === BNB_ROWS - 1) {
        grid[y][x] = 1;
      } else if (x % 2 === 0 && y % 2 === 0) {
        grid[y][x] = 1;
      } else if (!isSpawnSafeTile(x, y) && !tpSet.has(`${x},${y}`)) {
        const r = rng();
        if (r < cfg.crateDensity) grid[y][x] = 2;
        else if (r < cfg.crateDensity + cfg.bushDensity) grid[y][x] = 3;
      }
    }
  }
  return { cfg, grid, teleporters: cfg.teleporters || [] };
}
