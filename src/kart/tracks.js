import * as THREE from "three";

export const TRACK_CONFIGS = {
  coral: {
    id: "coral",
    name: "🌴 珊瑚海灣環道",
    subtitle: "寬闊海岸漂移道 · 加速帶豐富",
    laps: 2,
    halfWidth: 10.5,
    skyColor: 0x67d4ff,
    fogColor: 0x8be4ff,
    fogNear: 90,
    fogFar: 290,
    roadColor: 0x3b4252,
    shoulderColorA: 0xfef08a,
    shoulderColorB: 0x38bdf8,
    groundColor: 0xfde68a,
    waterColor: 0x0284c7,
    waypoints: [
      [0, 0, 0],
      [0, 0, -58],
      [28, 0, -108],
      [84, 0, -118],
      [130, 0, -82],
      [132, 0, -24],
      [96, 0, 14],
      [124, 0, 64],
      [104, 0, 114],
      [44, 0, 118],
      [-10, 0, 86],
      [-18, 0, 38]
    ],
    boostPadsS: [0.12, 0.45, 0.78],
    itemRowsS: [0.08, 0.28, 0.54, 0.74, 0.90],
    ramps: [],
    shortcuts: []
  },
  volcano: {
    id: "volcano",
    name: "🌋 火山髮夾彎",
    subtitle: "S型彎道 · 跳台飛躍 · 熔岩捷徑",
    laps: 2,
    halfWidth: 9.5,
    skyColor: 0x2c1215,
    fogColor: 0x451a1d,
    fogNear: 75,
    fogFar: 250,
    roadColor: 0x27272a,
    shoulderColorA: 0xf97316,
    shoulderColorB: 0x18181b,
    groundColor: 0x3f231e,
    waterColor: 0xea580c,
    waypoints: [
      [0, 0, 0],
      [0, 0, -56],
      [34, 0, -98],
      [84, 0, -92],
      [70, 0, -44],
      [122, 0, -24],
      [148, 0, 26],
      [104, 4.2, 68],   // ramp crest
      [58, 0, 96],
      [10, 0, 66],
      [-32, 0, 94],
      [-58, 0, 52],
      [-26, 0, 18]
    ],
    boostPadsS: [0.14, 0.54, 0.84],
    itemRowsS: [0.10, 0.32, 0.50, 0.70, 0.88],
    ramps: [
      { sStart: 0.545, sEnd: 0.585, launchVy: 13.5 }
    ],
    shortcuts: [
      // Inner lava bridge shortcut cutting across S-curve around s=0.30..0.42
      {
        start: new THREE.Vector3(74, 0.15, -62),
        end: new THREE.Vector3(114, 0.15, -16),
        width: 4.5,
        boost: true
      }
    ]
  },
  sakura: {
    id: "sakura",
    name: "🌸 櫻花雙連髮夾",
    subtitle: "雙連髮夾彎 · S型花道 · 飛躍捷徑",
    laps: 2,
    halfWidth: 9.8,
    skyColor: 0xfbcfe8,
    fogColor: 0xfce7f3,
    fogNear: 90,
    fogFar: 310,
    roadColor: 0x475569,
    shoulderColorA: 0xf472b6,
    shoulderColorB: 0xfef08a,
    groundColor: 0xbbf7d0,
    waterColor: 0x38bdf8,
    waypoints: [
      [0, 0, 0],
      [0, 0, -68],
      [42, 0, -118],
      [96, 0, -108],
      [82, 0, -56],
      [136, 0, -48],
      [168, 0, -92],
      [206, 0, -46],
      [196, 2.4, 22],
      [148, 4.4, 58],
      [102, 0, 92],
      [54, 0, 62],
      [12, 0, 108],
      [-44, 0, 88],
      [-34, 0, 32]
    ],
    boostPadsS: [0.09, 0.42, 0.68, 0.88],
    itemRowsS: [0.07, 0.24, 0.46, 0.66, 0.84],
    ramps: [
      { sStart: 0.56, sEnd: 0.60, launchVy: 13.0 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(96, 0.15, 86),
        end: new THREE.Vector3(18, 0.15, 102),
        width: 4.8,
        boost: true
      }
    ]
  },
  neon: {
    id: "neon",
    name: "🌃 霓虹都會高速",
    subtitle: "極速直線 · 連續直角甩尾 · 雙跳台",
    laps: 2,
    halfWidth: 9.6,
    skyColor: 0x0f172a,
    fogColor: 0x1e1b4b,
    fogNear: 85,
    fogFar: 290,
    roadColor: 0x1e293b,
    shoulderColorA: 0x22d3ee,
    shoulderColorB: 0xe879f9,
    groundColor: 0x0f172a,
    waterColor: 0x312e81,
    waypoints: [
      [0, 0, 0],
      [0, 0, -82],
      [56, 0, -116],
      [128, 0, -116],
      [136, 3.8, -56],
      [188, 0, -28],
      [196, 0, 36],
      [142, 0, 56],
      [132, 0, 108],
      [72, 4.0, 122],
      [16, 0, 114],
      [-44, 0, 84],
      [-54, 0, 26]
    ],
    boostPadsS: [0.08, 0.30, 0.52, 0.80],
    itemRowsS: [0.06, 0.22, 0.44, 0.64, 0.86],
    ramps: [
      { sStart: 0.32, sEnd: 0.36, launchVy: 12.5 },
      { sStart: 0.70, sEnd: 0.74, launchVy: 12.5 }
    ],
    shortcuts: [
      {
        start: new THREE.Vector3(186, 0.15, 22),
        end: new THREE.Vector3(140, 0.15, 96),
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

  const sampleCount = 600;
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
      const windowRadius = 38;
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
    const sOffset = -0.015 - row * 0.018;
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
