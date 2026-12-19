import * as THREE from "three";

export const TRACK_CONFIGS = {
  coral: {
    id: "coral",
    name: "🌴 珊瑚海灣環道",
    subtitle: "海岸 S 彎 · 跨海立交橋 · 雙重髮夾",
    laps: 2,
    halfWidth: 10.0,
    skyColor: 0x5bb5f0,
    fogColor: 0x9ad4f5,
    fogNear: 110,
    fogFar: 360,
    roadColor: 0x2f353b,
    shoulderColorA: 0xe2e8f0,
    shoulderColorB: 0xd97706,
    groundColor: 0xe6d3a3,
    waterColor: 0x0c6b94,
    waypoints: [
      [0, 0, 0],
      [0, 0, -76],
      [38, 0, -134],
      [108, 0, -142],
      [168, 0, -104],
      [172, 0, -48],
      [126, 0, -28],
      [126, 0, -4],
      [168, 0, 22],
      [196, 3.6, 72],
      [146, 7.6, 108],   // elevated coastal overpass crossing above lower bay road
      [78, 7.6, 72],
      [24, 2.2, 42],
      [-26, 0, 74],
      [22, 0, 126],
      [92, 0, 118],      // passes cleanly underneath overpass (y=0 vs y=7.6)
      [126, 0, 166],
      [64, 0, 198],
      [-14, 0, 168],
      [-62, 0, 104],
      [-42, 0, 42]
    ],
    boostPadsS: [0.09, 0.36, 0.62, 0.87],
    itemRowsS: [0.05, 0.24, 0.46, 0.66, 0.84],
    ramps: [
      { sStart: 0.41, sEnd: 0.44, launchVy: 11.0 }
    ],
    shortcutSpecs: [
      { sStart: 0.060, sEnd: 0.167, side: 1, width: 5.4, boost: true }
    ]
  },
  volcano: {
    id: "volcano",
    name: "🌋 火山髮夾彎",
    subtitle: "三連髮夾彎 · 熔岩飛躍 · 捷徑天橋",
    laps: 2,
    halfWidth: 9.2,
    skyColor: 0x231412,
    fogColor: 0x3d1e18,
    fogNear: 90,
    fogFar: 320,
    roadColor: 0x262626,
    shoulderColorA: 0xd97706,
    shoulderColorB: 0x1c1917,
    groundColor: 0x2b211e,
    waterColor: 0xc2410c,
    waypoints: [
      [0, 0, 0],
      [0, 0, -72],
      [48, 0, -128],
      [112, 0, -132],   // hairpin 1
      [130, 0, -96],
      [78, 0, -68],
      [74, 0, -40],
      [124, 0, -24],     // hairpin 2
      [172, 0, -6],
      [174, 0, 36],
      [124, 0, 50],      // hairpin 3
      [122, 0, 76],
      [168, 0, 102],
      [126, 5.6, 144],   // magma jump ramp crest
      [68, 1.4, 164],
      [18, 0, 120],
      [-26, 0, 158],     // S-chicane
      [-86, 0, 136],
      [-98, 0, 74],
      [-52, 0, 44],
      [-32, 0, 26]
    ],
    boostPadsS: [0.11, 0.44, 0.69, 0.90],
    itemRowsS: [0.08, 0.27, 0.49, 0.70, 0.88],
    ramps: [
      { sStart: 0.56, sEnd: 0.60, launchVy: 14.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.307, sEnd: 0.500, side: 1, width: 5.0, boost: true }
    ]
  },
  sakura: {
    id: "sakura",
    name: "🌸 櫻花雙連髮夾",
    subtitle: "8字立交橋 · 四連 S 彎 · 雙連髮夾",
    laps: 2,
    halfWidth: 9.4,
    skyColor: 0x8ec5fc,
    fogColor: 0xcfe2f7,
    fogNear: 105,
    fogFar: 360,
    roadColor: 0x374151,
    shoulderColorA: 0xf472b6,
    shoulderColorB: 0xf8fafc,
    groundColor: 0x4d7c3f,
    waterColor: 0x1d6fa5,
    waypoints: [
      [0, 0, 0],
      [0, 0, -76],
      [52, 0, -134],
      [124, 0, -124],
      [118, 0, -76],     // twin hairpin 1
      [74, 0, -60],
      [82, 0, -32],
      [142, 0, -34],     // twin hairpin 2
      [204, 0, -82],
      [246, 0, -30],
      [214, 3.5, 28],
      [152, 7.6, 56],    // figure-8 overpass above lower valley
      [88, 7.2, 34],
      [38, 1.8, 66],
      [82, 0, 114],      // passes cleanly underneath overpass (y=0 vs y=7.6)
      [148, 0, 98],
      [182, 0, 146],
      [118, 0, 182],
      [54, 0, 144],
      [-6, 0, 168],
      [-68, 0, 126],
      [-76, 0, 58],
      [-36, 0, 26]
    ],
    boostPadsS: [0.08, 0.34, 0.59, 0.84],
    itemRowsS: [0.06, 0.22, 0.43, 0.65, 0.85],
    ramps: [
      { sStart: 0.47, sEnd: 0.51, launchVy: 13.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.153, sEnd: 0.333, side: -1, width: 5.2, boost: true }
    ]
  },
  neon: {
    id: "neon",
    name: "🌃 霓虹都會高速",
    subtitle: "高架迴旋 · 連續直角甩尾 · 雙跳台",
    laps: 2,
    halfWidth: 9.4,
    skyColor: 0x0f172a,
    fogColor: 0x1e1b4b,
    fogNear: 90,
    fogFar: 320,
    roadColor: 0x1e293b,
    shoulderColorA: 0x22d3ee,
    shoulderColorB: 0xe879f9,
    groundColor: 0x0f172a,
    waterColor: 0x312e81,
    waypoints: [
      [0, 0, 0],
      [0, 0, -94],
      [66, 0, -138],
      [154, 0, -138],
      [172, 4.2, -78],
      [226, 7.6, -36],   // elevated neon highway overpass
      [228, 4.0, 28],
      [172, 0, 52],
      [164, 0, 108],     // 90-deg city chicane
      [216, 0, 128],
      [208, 0, 166],
      [168, 0, 186],
      [98, 4.5, 164],    // jump ramp 2
      [42, 0, 144],
      [-14, 0, 158],
      [-68, 0, 118],
      [-38, 0, 66],
      [-64, 0, 26]
    ],
    boostPadsS: [0.07, 0.27, 0.49, 0.70, 0.90],
    itemRowsS: [0.06, 0.21, 0.42, 0.63, 0.85],
    ramps: [
      { sStart: 0.28, sEnd: 0.32, launchVy: 13.5 },
      { sStart: 0.69, sEnd: 0.73, launchVy: 13.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.733, sEnd: 0.907, side: 1, width: 5.2, boost: true }
    ]
  },
  highway: {
    id: "highway",
    name: "🛣️ 城鎮高速公路",
    subtitle: "跑跑經典復刻 · 高低起伏高架 · 雙連髮夾",
    laps: 2,
    halfWidth: 10.2,
    skyColor: 0x3fa9f5,
    fogColor: 0xaedcf9,
    fogNear: 120,
    fogFar: 390,
    roadColor: 0x3a4759,
    shoulderColorA: 0xfacc15,
    shoulderColorB: 0x1e293b,
    groundColor: 0x56a346,
    waterColor: 0x1d70b8,
    waypoints: [
      [-80, 0, 120],     // Start/Finish straight (bottom, heading right +X)
      [10, 0, 120],
      [82, 0, 120],
      [114, 0.8, 102],  // Turn 1 climbing up
      [116, 2.4, 62],
      [136, 3.8, 44],   // Right-side outward jog (uphill)
      [136, 4.4, 18],
      [116, 4.6, 2],
      [116, 5.0, -68],  // Up to top-right U-turn
      [90, 5.2, -96],   // Top-right 180-deg U-turn crest
      [64, 4.0, -68],
      [64, 2.2, -34],   // Downhill into middle-right U-turn
      [38, 1.6, -10],   // Middle-right 180-deg U-turn valley
      [14, 2.8, -34],
      [14, 6.2, -108],  // Steep climb onto elevated highway
      [-8, 7.8, -118],  // Elevated highway straight (heading left -X)
      [-62, 7.8, -118],
      [-82, 8.6, -134], // Upper highway step-up
      [-124, 8.6, -134],
      [-132, 7.2, -108],// Top-left corner heading downhill (+Z)
      [-132, 4.2, -56],
      [-170, 2.2, -38], // Iconic left-side C-loop (downhill)
      [-172, 0.8, 4],
      [-132, 0, 22],
      [-132, 0, 96],    // Fast final straight to 90-deg corner
      [-112, 0, 120]
    ],
    boostPadsS: [0.05, 0.42, 0.56, 0.86],
    itemRowsS: [0.04, 0.22, 0.44, 0.68, 0.88],
    ramps: [],
    shortcutSpecs: []
  },
  glacier: {
    id: "glacier",
    name: "❄️ 冰河雪山迴廊",
    subtitle: "雙重8字立交 · 4連S彎 · 雙飛躍捷徑",
    laps: 2,
    halfWidth: 9.6,
    skyColor: 0x7dd3fc,
    fogColor: 0xdbeafe,
    fogNear: 110,
    fogFar: 370,
    roadColor: 0x334155,
    shoulderColorA: 0xf8fafc,
    shoulderColorB: 0x38bdf8,
    groundColor: 0xe2e8f0,
    waterColor: 0x0284c7,
    waypoints: [
      [0, 0, 0],
      [0, 0, -76],
      [68, 0, -110],     // lower straight passing under bridge 1
      [146, 0, -110],
      [176, 3.6, -54],   // climb to peak
      [124, 8.6, -34],   // elevated bridge 1 crossing OVER (68,0,-110)..(146,0,-110)?
      [74, 8.8, -110],   // crosses directly over lower straight at (74, -110) y=8.8 vs y=0!
      [28, 8.6, -158],
      [-44, 4.2, -138],  // downhill S-bend
      [-54, 0, -74],
      [-28, 4.6, -48],   // climb to overpass crossing start straight
      [14, 8.8, -32],    // bridge over [0,0,0]->[0,0,-76] at y=8.8
      [68, 4.2, 2],
      [104, 0, 28],
      [176, 3.8, 72],    // climb to bridge 2
      [122, 8.8, 108],   // elevated bridge 2 crossing OVER (104, 0, 28)..
      [88, 8.8, 28],     // crosses directly over lower road at (88, 28) y=8.8 vs y=0!
      [42, 4.5, 86],     // jump ramp descent
      [96, 0.8, 152],
      [24, 0, 186],
      [-56, 0, 134],
      [-48, 0, 52]
    ],
    boostPadsS: [0.07, 0.30, 0.56, 0.78, 0.92],
    itemRowsS: [0.05, 0.25, 0.49, 0.72, 0.89],
    ramps: [
      { sStart: 0.73, sEnd: 0.76, launchVy: 12.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.84, sEnd: 0.94, side: 1, width: 5.0, boost: true }
    ]
  },
  desert: {
    id: "desert",
    name: "🏜️ 沙漠金字塔峽谷",
    subtitle: "四連蛇行髮夾 · 神殿十字立交 · 古石橋捷徑",
    laps: 2,
    halfWidth: 9.6,
    skyColor: 0xf59e0b,
    fogColor: 0xfde68a,
    fogNear: 110,
    fogFar: 360,
    roadColor: 0x44403c,
    shoulderColorA: 0xfef3c7,
    shoulderColorB: 0xd97706,
    groundColor: 0xd97706,
    waterColor: 0x0ea5e9,
    waypoints: [
      [0, 0, 0],
      [0, 0, -68],       // straight underpass entry
      [0, 0, -142],      // passes under temple overpass at (0, -105)
      [62, 0, -162],     // hairpin 1 (right)
      [88, 0, -118],
      [42, 0, -96],      // hairpin 2 (left)
      [42, 0, -62],
      [104, 0, -54],     // hairpin 3 (right)
      [136, 0, -14],
      [82, 0, 10],       // hairpin 4 (left)
      [82, 0, 46],
      [152, 3.6, 72],    // steep canyon climb
      [166, 8.6, 128],   // upper desert plateau
      [96, 8.6, 134],
      [34, 8.6, 48],     // swinging north to temple overpass
      [44, 8.6, -105],   // temple overpass crossing perpendicular OVER (0, 0, -105)!
      [-48, 8.6, -105],
      [-86, 4.2, -52],   // jump ramp descent
      [-74, 0, 42],
      [-48, 0, 108],     // final hairpin
      [-16, 0, 68]
    ],
    boostPadsS: [0.06, 0.42, 0.68, 0.89],
    itemRowsS: [0.05, 0.24, 0.48, 0.72, 0.90],
    ramps: [
      { sStart: 0.75, sEnd: 0.78, launchVy: 13.0 }
    ],
    shortcutSpecs: [
      { sStart: 0.24, sEnd: 0.36, side: 1, width: 5.0, boost: true }
    ]
  },
  forest: {
    id: "forest",
    name: "🌲 森林木橋瀑布",
    subtitle: "六連盤山髮夾 · 跨谷木橋交叉 · 雙捷徑",
    laps: 2,
    halfWidth: 9.2,
    skyColor: 0x60a5fa,
    fogColor: 0xbbf7d0,
    fogNear: 105,
    fogFar: 350,
    roadColor: 0x374151,
    shoulderColorA: 0x86efac,
    shoulderColorB: 0x78350f,
    groundColor: 0x3f6212,
    waterColor: 0x0284c7,
    waypoints: [
      [0, 0, 0],
      [0, 0, -64],
      [58, 1.2, -104],   // hairpin 1
      [78, 2.0, -72],
      [34, 2.8, -50],    // hairpin 2
      [34, 3.4, -18],
      [96, 4.2, -10],    // hairpin 3
      [122, 4.8, 22],
      [72, 5.6, 44],     // hairpin 4
      [72, 6.2, 76],
      [134, 7.2, 88],    // hairpin 5
      [158, 8.2, 122],
      [104, 8.8, 146],   // hairpin 6 at summit
      [42, 8.8, 112],    // elevated timber bridge
      [0, 8.8, -64],     // crosses directly over [0, 0, -64] (y=8.8 vs y=0)!
      [-54, 4.6, -42],   // waterfall downhill S-bend
      [-76, 1.8, 12],
      [-78, 0, 96],      // forest hairpin 7
      [-32, 0, 142],
      [-24, 0, 68]
    ],
    boostPadsS: [0.06, 0.38, 0.68, 0.88],
    itemRowsS: [0.05, 0.25, 0.50, 0.74, 0.90],
    ramps: [
      { sStart: 0.66, sEnd: 0.69, launchVy: 10.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.46, sEnd: 0.56, side: 1, width: 4.8, boost: true }
    ]
  },
  harbor: {
    id: "harbor",
    name: "⚓ 霧港貨櫃碼頭",
    subtitle: "貨櫃迷宮90°連甩 · 跨港鋼骨立交 · 甲板捷徑",
    laps: 2,
    halfWidth: 9.6,
    skyColor: 0x64748b,
    fogColor: 0x94a3b8,
    fogNear: 105,
    fogFar: 350,
    roadColor: 0x1e293b,
    shoulderColorA: 0xfacc15,
    shoulderColorB: 0xef4444,
    groundColor: 0x475569,
    waterColor: 0x0369a1,
    waypoints: [
      [0, 0, 0],
      [0, 0, -68],
      [58, 0, -68],      // container 90-deg 1
      [58, 0, -124],     // container 90-deg 2
      [118, 0, -124],    // container 90-deg 3
      [118, 0, -56],     // container 90-deg 4
      [176, 0, -56],     // container 90-deg 5
      [176, 0, 12],      // container 90-deg 6
      [124, 0, 32],      // underpass approach
      [124, 0, 108],     // lower dock straight
      [186, 4.0, 146],   // suspension bridge climb
      [196, 9.2, 68],    // high bridge crossing OVER (176, 0, 12)..(124, 0, 32)!
      [118, 9.2, 16],    // crosses over lower dock at y=9.2 vs y=0
      [52, 9.2, -18],    // crosses over container zone
      [-18, 9.2, -14],   // stay high over start approach
      [-104, 4.6, 20],   // dock descent well west of return road
      [-118, 0, 92],
      [-86, 0, 158],     // harbor hairpin
      [-32, 0, 154],
      [-48, 0, 92],
      [-40, 0, 42]
    ],
    boostPadsS: [0.05, 0.34, 0.62, 0.87],
    itemRowsS: [0.05, 0.24, 0.46, 0.68, 0.88],
    ramps: [
      { sStart: 0.70, sEnd: 0.74, launchVy: 12.5 }
    ],
    shortcutSpecs: [
      { sStart: 0.20, sEnd: 0.29, side: 1, width: 5.2, boost: true }
    ]
  }
};

export function buildTrackData(trackId) {
  const cfg = TRACK_CONFIGS[trackId] || TRACK_CONFIGS.coral;
  const controlPts = cfg.waypoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(controlPts, true, "centripetal");

  const sampleCount = 900;
  const samples = [];
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;

  for (let i = 0; i < sampleCount; i++) {
    const s = i / sampleCount;
    const point = curve.getPointAt(s);
    if (point.y < 0) point.y = 0;
    samples.push({
      idx: i,
      s,
      point,
      tangent: new THREE.Vector3(),
      normal: new THREE.Vector3(),
      halfWidth: cfg.halfWidth,
      curvature: 0
    });
  }

  // Smooth XZ centerline to eliminate ultra-tight hairpin kinks
  for (let pass = 0; pass < 35; pass++) {
    const xs = new Float64Array(sampleCount);
    const zs = new Float64Array(sampleCount);
    for (let i = 0; i < sampleCount; i++) {
      const prev = samples[(i - 1 + sampleCount) % sampleCount].point;
      const curr = samples[i].point;
      const next = samples[(i + 1) % sampleCount].point;
      xs[i] = curr.x * 0.5 + (prev.x + next.x) * 0.25;
      zs[i] = curr.z * 0.5 + (prev.z + next.z) * 0.25;
    }
    for (let i = 0; i < sampleCount; i++) {
      samples[i].point.x = xs[i];
      samples[i].point.z = zs[i];
    }
  }

  for (let i = 0; i < sampleCount; i++) {
    const prev = samples[(i - 1 + sampleCount) % sampleCount].point;
    const next = samples[(i + 1) % sampleCount].point;
    const sp = samples[i];
    sp.tangent.subVectors(next, prev).normalize();
    sp.normal.set(-sp.tangent.z, 0, sp.tangent.x).normalize();

    if (sp.point.x < minX) minX = sp.point.x;
    if (sp.point.x > maxX) maxX = sp.point.x;
    if (sp.point.z < minZ) minZ = sp.point.z;
    if (sp.point.z > maxZ) maxZ = sp.point.z;
  }

  // Compute curvature for AI cornering/drifting
  for (let i = 0; i < sampleCount; i++) {
    const prev = samples[(i - 4 + sampleCount) % sampleCount];
    const next = samples[(i + 4) % sampleCount];
    const crossY = prev.tangent.x * next.tangent.z - prev.tangent.z * next.tangent.x;
    const dot = THREE.MathUtils.clamp(prev.tangent.dot(next.tangent), -1, 1);
    const angle = Math.acos(dot);
    samples[i].curvature = (crossY >= 0 ? 1 : -1) * angle;
  }

  const totalLength = curve.getLength();

  // Boost pads
  const boostPads = cfg.boostPadsS.map((s) => {
    const idx = Math.floor(s * sampleCount) % sampleCount;
    const sp = samples[idx];
    return {
      s,
      idx,
      pos: sp.point.clone(),
      tangent: sp.tangent.clone(),
      normal: sp.normal.clone(),
      radius: 4.0
    };
  });

  // Item boxes (rows of 3 across track width)
  const itemBoxes = [];
  if (cfg.itemRowsS) {
    cfg.itemRowsS.forEach((s) => {
      const idx = Math.floor(s * sampleCount) % sampleCount;
      const sp = samples[idx];
      [-3.6, 0, 3.6].forEach((lat, col) => {
        const pos = sp.point.clone().addScaledVector(sp.normal, lat);
        pos.y += 1.05;
        itemBoxes.push({
          id: `ib_${idx}_${col}`,
          s,
          pos,
          respawnTimer: 0,
          active: true
        });
      });
    });
  }

  const pad = 22;
  const bounds = {
    minX: minX - pad,
    maxX: maxX + pad,
    minZ: minZ - pad,
    maxZ: maxZ + pad,
    spanX: (maxX - minX) + pad * 2,
    spanZ: (maxZ - minZ) + pad * 2
  };

  function projectPoint(x, z, hintIdx = -1, currentY = null) {
    let bestIdx = 0;
    let bestScore = Infinity;
    let bestDistSq = Infinity;
    const hasY = currentY !== null && Number.isFinite(currentY);

    const evalSample = (idx) => {
      const p = samples[idx].point;
      const dx = x - p.x;
      const dz = z - p.z;
      const dSq = dx * dx + dz * dz;
      const dy = hasY ? (p.y - currentY) : 0;
      const score = dSq + dy * dy * 400;
      if (score < bestScore) {
        bestScore = score;
        bestDistSq = dSq;
        bestIdx = idx;
      }
    };

    if (hintIdx >= 0 && hintIdx < sampleCount) {
      const windowRadius = 40;
      for (let offset = -windowRadius; offset <= windowRadius; offset++) {
        evalSample((hintIdx + offset + sampleCount) % sampleCount);
      }
      // Fallback full search if kart jumped far (e.g. shortcut or reset)
      if (bestScore > 625) {
        bestScore = Infinity;
        bestDistSq = Infinity;
        for (let i = 0; i < sampleCount; i++) {
          evalSample(i);
        }
      }
    } else {
      for (let i = 0; i < sampleCount; i++) {
        evalSample(i);
      }
    }

    const sp = samples[bestIdx];
    const dx = x - sp.point.x;
    const dz = z - sp.point.z;
    const lateral = dx * sp.normal.x + dz * sp.normal.z;
    const along = dx * sp.tangent.x + dz * sp.tangent.z;
    const height = Math.max(0, sp.point.y + along * sp.tangent.y);

    return {
      idx: bestIdx,
      s: sp.s,
      point: sp.point,
      tangent: sp.tangent,
      normal: sp.normal,
      lateral,
      distSq: bestDistSq,
      halfWidth: sp.halfWidth,
      height,
      curvature: sp.curvature
    };
  }

  // Resolve shortcuts flush to track road edges (never overlapping existing road)
  const shortcuts = (cfg.shortcutSpecs || []).map((spec) => {
    const i1 = Math.floor(spec.sStart * sampleCount) % sampleCount;
    const i2 = Math.floor(spec.sEnd * sampleCount) % sampleCount;
    const sp1 = samples[i1];
    const sp2 = samples[i2];
    const nOut1 = sp1.normal.clone().multiplyScalar(spec.side);
    const nOut2 = sp2.normal.clone().multiplyScalar(spec.side);
    const edge1 = sp1.point.clone().addScaledVector(nOut1, sp1.halfWidth);
    const edge2 = sp2.point.clone().addScaledVector(nOut2, sp2.halfWidth);
    edge1.y += 0.02;
    edge2.y += 0.02;
    const start = edge1.clone().addScaledVector(nOut1, 0.1);
    const end = edge2.clone().addScaledVector(nOut2, 0.1);
    return {
      start,
      end,
      edge1,
      edge2,
      nOut1,
      nOut2,
      width: spec.width || 4.8,
      boost: Boolean(spec.boost)
    };
  });

  function projectShortcut(sc, x, z) {
    const abx = sc.end.x - sc.start.x;
    const abz = sc.end.z - sc.start.z;
    const lenSq = abx * abx + abz * abz;
    if (lenSq < 0.01) return null;
    const len = Math.sqrt(lenSq);
    const tx = abx / len;
    const tz = abz / len;
    const nx = -tz;
    const nz = tx;
    const apx = x - sc.start.x;
    const apz = z - sc.start.z;
    const t = (apx * abx + apz * abz) / lenSq;
    const lateral = apx * nx + apz * nz;
    return { sc, t, lateral, tx, tz, nx, nz, len };
  }

  function getShortcutInfo(x, z, activeIdx = -1, currentY = null) {
    if (shortcuts.length === 0) return null;
    if (activeIdx >= 0 && activeIdx < shortcuts.length) {
      const res = projectShortcut(shortcuts[activeIdx], x, z);
      if (res) res.idx = activeIdx;
      return res;
    }
    const hasY = currentY !== null && Number.isFinite(currentY);
    for (let idx = 0; idx < shortcuts.length; idx++) {
      const res = projectShortcut(shortcuts[idx], x, z);
      if (res && res.t >= -0.02 && res.t <= 1.02 && Math.abs(res.lateral) <= res.sc.width * 0.58) {
        if (hasY) {
          const scY = res.sc.start.y + (res.sc.end.y - res.sc.start.y) * Math.max(0, Math.min(1, res.t));
          if (Math.abs(scY - currentY) > 3.0) continue;
        }
        res.idx = idx;
        return res;
      }
    }
    return null;
  }

  function isOnShortcut(x, z) {
    const info = getShortcutInfo(x, z, -1);
    return info ? info.sc : null;
  }

  function getStartTransform(slotIndex, totalRacers = 4) {
    const row = Math.floor(slotIndex / 2);
    const col = slotIndex % 2;
    const sOffset = -0.012 - row * 0.013;
    const s = ((sOffset % 1) + 1) % 1;
    const idx = Math.floor(s * sampleCount) % sampleCount;
    const sp = samples[idx];
    const lat = (col === 0 ? -2.4 : 2.4) * (totalRacers > 4 ? 0.9 : 1);
    const pos = sp.point.clone().addScaledVector(sp.normal, lat);
    const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
    return { pos, yaw, idx, s };
  }

  return {
    cfg,
    curve,
    samples,
    sampleCount,
    totalLength,
    boostPads,
    itemBoxes,
    shortcuts,
    bounds,
    projectPoint,
    getShortcutInfo,
    isOnShortcut,
    getStartTransform
  };
}
