import * as THREE from "three";

export const TRACK_CONFIGS = {
  coral: {
    id: "coral",
    name: "🌴 珊瑚海灣環道",
    subtitle: "海岸 S 彎 · 跨海立交橋 · 雙重髮夾",
    laps: 2,
    halfWidth: 10.2,
    skyColor: 0x67d4ff,
    fogColor: 0x8be4ff,
    fogNear: 95,
    fogFar: 320,
    roadColor: 0x3b4252,
    shoulderColorA: 0xfef08a,
    shoulderColorB: 0x38bdf8,
    groundColor: 0xfde68a,
    waterColor: 0x0284c7,
    waypoints: [
      [0, 0, 0],
      [0, 0, -68],
      [34, 0, -124],
      [96, 0, -132],
      [148, 0, -96],
      [112, 0, -56],
      [158, 0, -18],
      [182, 3.5, 34],
      [136, 6.8, 66],    // elevated coastal overpass
      [76, 6.5, 42],
      [34, 0, 12],
      [58, 0, 74],       // passes under/near overpass into harbor hairpin
      [124, 0, 108],
      [88, 0, 152],
      [24, 0, 134],
      [-28, 0, 148],
      [-58, 0, 96],
      [-22, 0, 54],
      [-42, 0, 18]
    ],
    boostPadsS: [0.09, 0.36, 0.62, 0.87],
    itemRowsS: [0.07, 0.24, 0.46, 0.66, 0.84],
    ramps: [
      { sStart: 0.43, sEnd: 0.46, launchVy: 11.5 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(140, 0.15, -84),
        end: new THREE.Vector3(154, 0.15, -26),
        width: 4.8,
        boost: true
      }
    ]
  },
  volcano: {
    id: "volcano",
    name: "🌋 火山髮夾彎",
    subtitle: "三連髮夾彎 · 熔岩飛躍 · 捷徑天橋",
    laps: 2,
    halfWidth: 9.4,
    skyColor: 0x2c1215,
    fogColor: 0x451a1d,
    fogNear: 80,
    fogFar: 280,
    roadColor: 0x27272a,
    shoulderColorA: 0xf97316,
    shoulderColorB: 0x18181b,
    groundColor: 0x3f231e,
    waterColor: 0xea580c,
    waypoints: [
      [0, 0, 0],
      [0, 0, -64],
      [42, 0, -112],
      [96, 0, -104],     // hairpin 1
      [62, 0, -56],
      [126, 0, -48],     // hairpin 2
      [104, 0, 4],
      [166, 0, 14],      // hairpin 3
      [182, 0, 68],
      [132, 5.5, 96],    // magma jump ramp crest
      [76, 1.5, 128],
      [26, 0, 88],
      [-16, 0, 134],     // S-chicane
      [-74, 0, 118],
      [-86, 0, 62],
      [-40, 0, 42],
      [-58, 0, -4]
    ],
    boostPadsS: [0.11, 0.44, 0.69, 0.90],
    itemRowsS: [0.08, 0.27, 0.49, 0.70, 0.88],
    ramps: [
      { sStart: 0.55, sEnd: 0.59, launchVy: 14.5 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(68, 0.15, -58),
        end: new THREE.Vector3(114, 0.15, 2),
        width: 4.5,
        boost: true
      }
    ]
  },
  sakura: {
    id: "sakura",
    name: "🌸 櫻花雙連髮夾",
    subtitle: "8字立交橋 · 四連 S 彎 · 雙連髮夾",
    laps: 2,
    halfWidth: 9.6,
    skyColor: 0xfbcfe8,
    fogColor: 0xfce7f3,
    fogNear: 95,
    fogFar: 330,
    roadColor: 0x475569,
    shoulderColorA: 0xf472b6,
    shoulderColorB: 0xfef08a,
    groundColor: 0xbbf7d0,
    waterColor: 0x38bdf8,
    waypoints: [
      [0, 0, 0],
      [0, 0, -72],
      [48, 0, -126],
      [112, 0, -114],
      [82, 0, -60],     // twin hairpin 1
      [146, 0, -46],    // twin hairpin 2
      [194, 0, -96],
      [226, 0, -42],
      [192, 3.6, 18],
      [134, 7.0, 44],   // figure-8 overpass above lower valley
      [78, 3.2, 22],
      [108, 0, 86],     // passes back under/around into 4-turn S-chicane
      [164, 0, 118],
      [104, 0, 154],
      [46, 0, 116],
      [-6, 0, 148],
      [-62, 0, 112],
      [-74, 0, 52],
      [-34, 0, 24]
    ],
    boostPadsS: [0.08, 0.34, 0.59, 0.84],
    itemRowsS: [0.06, 0.22, 0.43, 0.65, 0.85],
    ramps: [
      { sStart: 0.49, sEnd: 0.53, launchVy: 13.8 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(106, 0.15, 142),
        end: new THREE.Vector3(4, 0.15, 138),
        width: 4.8,
        boost: true
      }
    ]
  },
  neon: {
    id: "neon",
    name: "🌃 霓虹都會高速",
    subtitle: "高架迴旋 · 連續直角甩尾 · 雙跳台",
    laps: 2,
    halfWidth: 9.5,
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
      [0, 0, -90],
      [64, 0, -132],
      [148, 0, -132],
      [162, 4.2, -74],
      [216, 7.5, -36],  // elevated neon highway overpass
      [218, 4.0, 28],
      [162, 0, 48],
      [158, 0, 102],    // 90-deg city chicane
      [204, 0, 128],
      [164, 0, 168],
      [96, 4.4, 154],   // jump ramp 2
      [42, 0, 136],
      [-12, 0, 152],
      [-64, 0, 114],
      [-34, 0, 64],
      [-74, 0, 24]
    ],
    boostPadsS: [0.07, 0.27, 0.49, 0.70, 0.90],
    itemRowsS: [0.06, 0.21, 0.42, 0.63, 0.85],
    ramps: [
      { sStart: 0.28, sEnd: 0.32, launchVy: 13.5 },
      { sStart: 0.69, sEnd: 0.73, launchVy: 13.5 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(166, 0.15, 48),
        end: new THREE.Vector3(156, 0.15, 152),
        width: 4.8,
        boost: true
      }
    ]
  }
};

export function buildTrackData(trackId) {
  const cfg = TRACK_CONFIGS[trackId] || TRACK_CONFIGS.coral;
  const controlPts = cfg.waypoints.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(controlPts, true, "catmullrom", 0.45);

  const sampleCount = 900;
  const samples = [];
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;

  for (let i = 0; i < sampleCount; i++) {
    const s = i / sampleCount;
    const point = curve.getPointAt(s);
    const tangent = curve.getTangentAt(s).normalize();
    // Right-hand lateral vector in XZ plane
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

    if (point.x < minX) minX = point.x;
    if (point.x > maxX) maxX = point.x;
    if (point.z < minZ) minZ = point.z;
    if (point.z > maxZ) maxZ = point.z;

    samples.push({
      idx: i,
      s,
      point,
      tangent,
      normal,
      halfWidth: cfg.halfWidth,
      curvature: 0
    });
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

  function projectPoint(x, z, hintIdx = -1) {
    let bestIdx = 0;
    let bestDistSq = Infinity;

    if (hintIdx >= 0 && hintIdx < sampleCount) {
      const windowRadius = 55;
      for (let offset = -windowRadius; offset <= windowRadius; offset++) {
        const idx = (hintIdx + offset + sampleCount) % sampleCount;
        const p = samples[idx].point;
        const dx = x - p.x;
        const dz = z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = idx;
        }
      }
      // Fallback full search if kart jumped far (e.g. shortcut or reset)
      if (bestDistSq > 400) {
        bestDistSq = Infinity;
        for (let i = 0; i < sampleCount; i++) {
          const p = samples[i].point;
          const dx = x - p.x;
          const dz = z - p.z;
          const dSq = dx * dx + dz * dz;
          if (dSq < bestDistSq) {
            bestDistSq = dSq;
            bestIdx = i;
          }
        }
      }
    } else {
      for (let i = 0; i < sampleCount; i++) {
        const p = samples[i].point;
        const dx = x - p.x;
        const dz = z - p.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < bestDistSq) {
          bestDistSq = dSq;
          bestIdx = i;
        }
      }
    }

    const sp = samples[bestIdx];
    const dx = x - sp.point.x;
    const dz = z - sp.point.z;
    const lateral = dx * sp.normal.x + dz * sp.normal.z;

    return {
      idx: bestIdx,
      s: sp.s,
      point: sp.point,
      tangent: sp.tangent,
      normal: sp.normal,
      lateral,
      distSq: bestDistSq,
      halfWidth: sp.halfWidth,
      height: sp.point.y,
      curvature: sp.curvature
    };
  }

  function isOnShortcut(x, z) {
    if (!cfg.shortcuts || cfg.shortcuts.length === 0) return null;
    for (const sc of cfg.shortcuts) {
      const abx = sc.end.x - sc.start.x;
      const abz = sc.end.z - sc.start.z;
      const lenSq = abx * abx + abz * abz;
      if (lenSq < 0.01) continue;
      const apx = x - sc.start.x;
      const apz = z - sc.start.z;
      const t = (apx * abx + apz * abz) / lenSq;
      if (t >= -0.05 && t <= 1.05) {
        const cx = sc.start.x + abx * t;
        const cz = sc.start.z + abz * t;
        const dist = Math.hypot(x - cx, z - cz);
        if (dist <= sc.width * 0.55) {
          return sc;
        }
      }
    }
    return null;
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
    bounds,
    projectPoint,
    isOnShortcut,
    getStartTransform
  };
}
