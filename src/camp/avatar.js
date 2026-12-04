import * as THREE from "three";
import { SKIN_TONES, HAIR_COLORS, OUTFIT_SLOTS, DEFAULT_AVATAR } from "./data.js";

function findColor(list, id, fallback) {
  const item = list.find((x) => x.id === id);
  return item ? item.hex || item.color : fallback;
}

const SLOT_FALLBACKS = {
  top: { id: "top_tee_amber", color: "#e88b38", accent: "#fff3d6" },
  bottom: { id: "bot_shorts_khaki", color: "#b59563" },
  shoes: { id: "shoe_boots_brown", color: "#6e472b" },
  hat: { id: "hat_none", color: null },
  back: { id: "back_none", color: null }
};

function findItem(slot, id) {
  const arr = OUTFIT_SLOTS[slot] || [];
  return arr.find((x) => x.id === id) || arr[0] || SLOT_FALLBACKS[slot];
}

// Low-Poly 切面材質工廠（flatShading: true 呈現俐落幾何切面）
function lpMat(color, roughness = 0.72, metalness = 0.06, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    flatShading: true,
    ...extra
  });
}

const eyeTexCache = {};
function getEyeTexture(isFemale) {
  const key = isFemale ? "f" : "m";
  if (eyeTexCache[key]) return eyeTexCache[key];

  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#fcfdff";
  ctx.beginPath();
  ctx.ellipse(64, 68, 52, isFemale ? 46 : 36, 0, 0, Math.PI * 2);
  ctx.fill();

  const grad = ctx.createRadialGradient(64, 70, 6, 64, 68, 36);
  grad.addColorStop(0, "#1c1926");
  grad.addColorStop(0.45, isFemale ? "#6b422e" : "#3a2e2a");
  grad.addColorStop(0.85, isFemale ? "#a86c45" : "#6b4d3b");
  grad.addColorStop(1, "#1e1a24");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(64, 68, isFemale ? 34 : 29, isFemale ? 37 : 29, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#12101a";
  ctx.beginPath();
  ctx.arc(64, 68, isFemale ? 14 : 12, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(50, 52, isFemale ? 10 : 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(78, 82, 4.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#18151f";
  ctx.lineWidth = isFemale ? 11 : 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(64, 76, 48, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  if (isFemale) {
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(106, 52);
    ctx.lineTo(122, 40);
    ctx.moveTo(100, 44);
    ctx.lineTo(116, 30);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  eyeTexCache[key] = tex;
  return tex;
}

// ==========================================
// 9 款 2026 流行擬真髮型（平滑光澤＋動態避讓背包／披風，自然披在裝備上不破圖）
// ==========================================
function buildHair(hairStyle, hairHex, isFemale, backItem) {
  const group = new THREE.Group();
  const hasBackpack = Boolean(backItem && backItem.color && backItem.id !== "back_cape_sunset");
  const hasCape = Boolean(backItem && backItem.id === "back_cape_sunset");

  // 髮絲使用平滑著色＋柔和光澤（擬真髮流質感）
  const hairMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex),
    roughness: 0.44,
    metalness: 0.12
  });
  const hairMatDouble = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex),
    roughness: 0.44,
    metalness: 0.12,
    side: THREE.DoubleSide
  });
  const hairMatShade = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex).multiplyScalar(0.84),
    roughness: 0.5,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  // 1. 整體貼合雕塑髮冠（髮際線高於額頭，完整露出無五官臉部）
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.186, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.45),
    hairMat
  );
  crown.scale.set(0.95, 0.92, 1.06);
  crown.position.set(0, 0.048, -0.022);
  crown.rotation.x = -0.28;
  crown.castShadow = true;
  group.add(crown);

  // 2. 後腦勺連續包覆外殼
  const backShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.185, 20, 14, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.16, Math.PI * 0.68),
    hairMatDouble
  );
  backShell.scale.set(0.95, 1.0, 1.04);
  backShell.rotation.y = Math.PI;
  backShell.position.set(0, 0.01, -0.018);
  backShell.castShadow = true;
  group.add(backShell);

  // 工具函式：建立平滑弧形後髮片；若背有背包或披風，會自動往後揚起並披覆在裝備外側
  const addDrapeArc = (rTop, rBot, height, yPos, zOff = -0.02, arcAngle = Math.PI * 0.92, tiltX = 0.12, useShade = false) => {
    const startTheta = Math.PI - arcAngle / 2;
    const drape = new THREE.Mesh(
      new THREE.CylinderGeometry(rTop, rBot, height, 18, 2, false, startTheta, arcAngle),
      useShade ? hairMatShade : hairMatDouble
    );
    drape.position.set(0, yPos, zOff);
    drape.rotation.x = tiltX;
    drape.castShadow = true;
    group.add(drape);
    return drape;
  };

  // 依背包／披風動態計算後髮披覆曲線（讓長髮自然披在睡墊與背包表面之上，絕不穿進背包裡）
  const addEquippedBackDrape = (totalLen, topR, botR) => {
    if (hasBackpack) {
      // 上段：從後腦勺順著睡墊頂部往後彎折披覆（避開 z=-0.09..-0.23 的睡墊）
      addDrapeArc(topR, topR * 1.12, 0.17, -0.1, -0.04, Math.PI * 0.95, 0.46);
      // 下段：順著背包背面外側自然垂落（位於 z=-0.275 之外，完全披在背包表面上）
      if (totalLen > 0.25) {
        addDrapeArc(topR * 1.06, botR, totalLen - 0.14, -0.26 - (totalLen - 0.34) * 0.4, -0.11, Math.PI * 0.86, 0.24, true);
      }
      // 兩束前肩垂髮（自然順著胸前肩帶旁垂落）
      for (const side of [-1, 1]) {
        const frontStrand = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.22, 6, 10), hairMat);
        frontStrand.position.set(side * 0.165, -0.12, 0.055);
        frontStrand.rotation.z = side * 0.12;
        frontStrand.rotation.x = -0.08;
        group.add(frontStrand);
      }
    } else if (hasCape) {
      // 披風狀態：微幅外揚披在披風領口外側
      addDrapeArc(topR, botR, totalLen, -0.14 - (totalLen - 0.34) * 0.35, -0.04, Math.PI * 0.98, 0.28);
    } else {
      // 無背飾：自然垂直貼背垂落
      addDrapeArc(topR, botR, totalLen, -0.14 - (totalLen - 0.34) * 0.35, -0.025, Math.PI * 0.98, 0.12);
    }
  };

  if (hairStyle === "hush_cut") {
    // 層次鎖骨剪
    addEquippedBackDrape(0.34, 0.175, 0.215);
    for (const side of [-1, 1]) {
      const sideSweep = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.2, 6, 10), hairMat);
      sideSweep.position.set(side * 0.168, -0.05, 0.045);
      sideSweep.rotation.z = side * 0.12;
      group.add(sideSweep);
    }
    const fringeBand = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.17, 0.055, 16, 1, false, -Math.PI * 0.32, Math.PI * 0.64), hairMatDouble);
    fringeBand.position.set(0, 0.142, 0.025);
    fringeBand.rotation.x = -0.25;
    group.add(fringeBand);
  } else if (hairStyle === "butterfly_cut") {
    // 蝴蝶層次長髮
    addEquippedBackDrape(0.48, 0.18, 0.245);
    addDrapeArc(0.18, 0.215, 0.2, -0.05, hasBackpack ? -0.035 : -0.02, Math.PI * 1.08, hasBackpack ? 0.34 : 0.1, true);
    for (const side of [-1, 1]) {
      const curtain = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.06, 6, 10), hairMat);
      curtain.position.set(side * 0.088, 0.135, 0.155);
      curtain.rotation.z = side * 0.45;
      curtain.rotation.y = side * 0.35;
      group.add(curtain);
    }
  } else if (hairStyle === "french_bob") {
    // 法式慵懶鮑伯（長度在耳下，微避開高背物品）
    addDrapeArc(0.182, 0.205, 0.22, -0.07, hasBackpack ? -0.03 : -0.018, Math.PI * 1.15, hasBackpack ? 0.24 : 0.06);
    const bangs = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.168, 0.05, 16, 1, false, -Math.PI * 0.36, Math.PI * 0.72), hairMatDouble);
    bangs.position.set(0, 0.145, 0.02);
    bangs.rotation.x = -0.22;
    group.add(bangs);
  } else if (hairStyle === "high_bun") {
    // 俐落高丸子頭（天然不碰背包）
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), hairMat);
    bun.position.set(0, 0.25, -0.065);
    bun.castShadow = true;
    group.add(bun);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.016, 8, 16), lpMat("#e85d5d", 0.5));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.19, -0.055);
    group.add(band);
    for (const side of [-1, 1]) {
      const wisp = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.08, 4, 8), hairMat);
      wisp.position.set(side * 0.155, 0.03, 0.075);
      group.add(wisp);
    }
  } else if (hairStyle === "sleek_bob") {
    // 一刀切短髮
    addDrapeArc(0.18, 0.192, 0.24, -0.08, hasBackpack ? -0.03 : -0.016, Math.PI * 1.22, hasBackpack ? 0.22 : 0.02);
    const straightBangs = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.168, 0.052, 16, 1, false, -Math.PI * 0.35, Math.PI * 0.7), hairMatDouble);
    straightBangs.position.set(0, 0.145, 0.022);
    straightBangs.rotation.x = -0.24;
    group.add(straightBangs);
  } else if (hairStyle === "textured_fringe") {
    // 韓系微分碎蓋
    const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.198, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hairMat);
    topCap.scale.set(0.96, 0.85, 1.06);
    topCap.position.set(0, 0.075, -0.012);
    topCap.rotation.x = -0.18;
    topCap.castShadow = true;
    group.add(topCap);
    for (let i = -2; i <= 2; i++) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.062, 8), i % 2 === 0 ? hairMat : hairMatShade);
      tip.position.set(i * 0.044, 0.148 - Math.abs(i) * 0.005, 0.155 - Math.abs(i) * 0.014);
      tip.rotation.x = Math.PI * 0.82;
      tip.rotation.z = -i * 0.12;
      group.add(tip);
    }
  } else if (hairStyle === "comma_curtain") {
    // 逗號中分瀏海
    const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.195, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.48), hairMat);
    topCap.scale.set(0.98, 0.82, 1.04);
    topCap.position.set(0, 0.072, -0.015);
    topCap.rotation.x = -0.22;
    group.add(topCap);
    for (const side of [-1, 1]) {
      const sweep = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.055, 6, 10), hairMat);
      sweep.position.set(side * 0.078, 0.138, 0.152);
      sweep.rotation.z = side * 0.52;
      sweep.rotation.y = side * 0.35;
      group.add(sweep);
    }
  } else if (hairStyle === "soft_mullet") {
    // 潮流輕狼尾（遇背包自然翹起披在背包頂上）
    const topCap = new THREE.Mesh(new THREE.SphereGeometry(0.195, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.48), hairMat);
    topCap.scale.set(0.96, 0.82, 1.04);
    topCap.position.set(0, 0.072, -0.015);
    topCap.rotation.x = -0.22;
    group.add(topCap);
    addDrapeArc(0.165, 0.21, 0.22, -0.11, hasBackpack ? -0.055 : -0.035, Math.PI * 0.78, hasBackpack ? 0.52 : 0.26, true);
    const fringe = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.165, 0.045, 12, 1, false, -Math.PI * 0.26, Math.PI * 0.52), hairMatDouble);
    fringe.position.set(0, 0.148, 0.02);
    fringe.rotation.x = -0.24;
    group.add(fringe);
  } else {
    // crop_fade 美式漸層短寸
    const topCrop = new THREE.Mesh(new THREE.CylinderGeometry(0.162, 0.184, 0.085, 16), hairMat);
    topCrop.scale.set(0.95, 1, 1.04);
    topCrop.position.set(0, 0.145, -0.012);
    group.add(topCrop);
  }

  return group;
}

// ==========================================
// 頭飾與背飾（6 頭身比例對齊）
// ==========================================
function buildHat(hatItem) {
  const group = new THREE.Group();
  if (!hatItem || !hatItem.color) return group;

  if (hatItem.id === "hat_straw") {
    const strawM = lpMat(hatItem.color, 0.85);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.39, 0.028, 12), strawM);
    brim.position.y = 0.17;
    group.add(brim);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.15, 10), strawM);
    dome.position.y = 0.25;
    group.add(dome);
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.222, 0.045, 10), lpMat(hatItem.accent || "#b84339", 0.55));
    ribbon.position.y = 0.2;
    group.add(ribbon);
  } else if (hatItem.id === "hat_beanie") {
    const knitM = lpMat(hatItem.color, 0.88);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.225, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.55), knitM);
    dome.position.y = 0.07;
    group.add(dome);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.04, 6, 12), knitM);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = 0.115;
    group.add(cuff);
    const pom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.06, 0), lpMat("#f5efe6", 0.88));
    pom.position.y = 0.31;
    group.add(pom);
  } else if (hatItem.id === "hat_explorer") {
    const leatherM = lpMat(hatItem.color, 0.62, 0.1);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.35, 0.025, 12), leatherM);
    brim.position.y = 0.165;
    group.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.16, 10), leatherM);
    crown.position.y = 0.25;
    group.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.215, 0.222, 0.038, 10), lpMat("#2a2420", 0.5));
    band.position.y = 0.195;
    group.add(band);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, 0.03), lpMat("#f5c451", 0.28, 0.78));
    buckle.position.set(0.15, 0.195, 0.15);
    buckle.rotation.y = Math.PI * 0.25;
    group.add(buckle);
  } else if (hatItem.id === "hat_crown") {
    const goldM = lpMat(hatItem.color, 0.25, 0.82);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.115, 0.08, 7), goldM);
    base.position.y = 0.26;
    group.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.085, 4), goldM);
      spike.position.set(Math.cos(a) * 0.11, 0.32, Math.sin(a) * 0.11);
      group.add(spike);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.032), lpMat(hatItem.accent || "#ef4444", 0.15, 0.25));
    gem.position.set(0, 0.27, 0.12);
    group.add(gem);
  }

  return group;
}

function buildBackAccessory(backItem, isFemale) {
  const group = new THREE.Group();
  if (!backItem || !backItem.color) return group;
  const zBack = isFemale ? -0.17 : -0.19;

  if (backItem.id === "back_cape_sunset") {
    const capeM = lpMat(backItem.color, 0.72);
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.78, 0.035), capeM);
    cape.position.set(0, -0.05, zBack - 0.02);
    cape.rotation.x = 0.14;
    cape.castShadow = true;
    group.add(cape);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.042), lpMat(backItem.accent || "#f7c873", 0.38, 0.5));
    trim.position.set(0, -0.42, zBack - 0.07);
    trim.rotation.x = 0.14;
    group.add(trim);
  } else {
    const isTech = backItem.id === "back_pack_tech";
    const packM = lpMat(backItem.color, isTech ? 0.48 : 0.74, isTech ? 0.25 : 0.06);
    const accM = isTech
      ? lpMat(backItem.accent || "#38bdf8", 0.25, 0.5, { emissive: new THREE.Color(backItem.accent || "#38bdf8"), emissiveIntensity: 0.45 })
      : lpMat(backItem.accent || "#d4b483", 0.75);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.42, 0.17), packM);
    pack.position.set(0, 0.02, zBack);
    pack.castShadow = true;
    group.add(pack);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.15, 0.065), accM);
    pocket.position.set(0, -0.08, zBack - 0.09);
    group.add(pocket);
    // 頂部帆布睡墊捲（6 邊形 Low-Poly 質感）
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.38, 8), lpMat(backItem.accent || "#d4b483", 0.82));
    roll.rotation.z = Math.PI / 2;
    roll.position.set(0, 0.26, zBack + 0.01);
    roll.castShadow = true;
    group.add(roll);
    // 背帶與金扣
    for (const sx of [-0.11, 0.11]) {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.38, 0.22), lpMat("#5a3b24", 0.7));
      strap.position.set(sx, 0.06, -0.02);
      group.add(strap);
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.04, 0.03), lpMat("#f5c451", 0.25, 0.8));
      buckle.position.set(sx, 0.12, 0.1);
      group.add(buckle);
    }
  }
  return group;
}

// ==========================================
// 7 款 Low-Poly 6 頭身專屬剪裁上衣（幾何切面＋層次配件）
// ==========================================
function buildTorsoOutfit(topItem, isFemale) {
  const g = new THREE.Group();
  const topW = isFemale ? 0.185 : 0.245;
  const waistW = isFemale ? 0.132 : 0.185;
  const hipW = isFemale ? 0.19 : 0.192;

  const mainM = lpMat(topItem.color, 0.7);
  const accentM = lpMat(topItem.accent || "#ffffff", 0.62);
  const goldM = lpMat("#f5c451", 0.28, 0.78);
  const darkM = lpMat("#232830", 0.55);

  // 上胸段（y: 1.32 -> 1.62）
  const upperTorso = new THREE.Mesh(new THREE.CylinderGeometry(topW, waistW, 0.3, 8), mainM);
  upperTorso.position.y = 1.47;
  upperTorso.scale.set(1.0, 1.0, 0.76);
  upperTorso.castShadow = true;
  g.add(upperTorso);

  // 收腰下擺段（y: 1.08 -> 1.32）
  const lowerTorso = new THREE.Mesh(new THREE.CylinderGeometry(waistW, hipW, 0.24, 8), mainM);
  lowerTorso.position.y = 1.2;
  lowerTorso.scale.set(1.0, 1.0, 0.8);
  lowerTorso.castShadow = true;
  g.add(lowerTorso);

  if (isFemale) {
    // 柔和女性胸線切面
    const bust = new THREE.Mesh(new THREE.DodecahedronGeometry(0.11, 0), mainM);
    bust.scale.set(1.35, 0.72, 0.78);
    bust.position.set(0, 1.46, 0.085);
    g.add(bust);
  } else {
    // 男性倒三角厚實胸膛
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.17, 0.18), mainM);
    chest.position.set(0, 1.5, 0.055);
    g.add(chest);
  }

  // ---- 各款專屬 Low-Poly 剪裁細節 ----
  if (topItem.id === "top_tee_amber") {
    // 冒險者短袖：紅色三角領巾＋長版下擺＋胸章
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.032, 6, 10), lpMat("#d9483b", 0.68));
    scarf.rotation.x = Math.PI / 2 + 0.18;
    scarf.position.set(0, 1.61, 0.02);
    g.add(scarf);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.16, 4), lpMat("#d9483b", 0.68));
    knot.rotation.x = Math.PI;
    knot.position.set(0, 1.5, 0.145);
    g.add(knot);
    const tunicHem = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 0.98, hipW * 1.18, 0.16, 8), mainM);
    tunicHem.scale.set(1, 1, 0.82);
    tunicHem.position.y = 1.02;
    g.add(tunicHem);
  } else if (topItem.id === "top_vest_olive") {
    // 露營工裝背心：內搭襯衫領＋中央拉鍊＋4 個立體工裝口袋
    const shirtCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.135, 0.09, 8), lpMat("#f0eadc", 0.72));
    shirtCollar.position.y = 1.63;
    g.add(shirtCollar);
    const zip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.48, 0.03), lpMat("#c2c7ce", 0.3, 0.8));
    zip.position.set(0, 1.36, isFemale ? 0.155 : 0.168);
    g.add(zip);
    for (const sx of [-0.095, 0.095]) {
      const pTop = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.09, 0.045), accentM);
      pTop.position.set(sx, 1.44, 0.15);
      g.add(pTop);
      const pBot = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.105, 0.048), accentM);
      pBot.position.set(sx, 1.24, 0.148);
      g.add(pBot);
    }
  } else if (topItem.id === "top_hoodie_sky") {
    // 海風連帽T：背後立體兜帽＋袋鼠口袋＋抽繩
    const hood = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.06, 6, 10), mainM);
    hood.rotation.x = Math.PI / 2 - 0.35;
    hood.position.set(0, 1.62, -0.055);
    g.add(hood);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.055), accentM);
    pocket.position.set(0, 1.21, 0.15);
    g.add(pocket);
    for (const sx of [-0.045, 0.045]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.14, 5), accentM);
      cord.position.set(sx, 1.49, 0.165);
      g.add(cord);
    }
  } else if (topItem.id === "top_shirt_coral") {
    // 海島花襯衫：V 字開領＋白內搭＋木釦＋熱帶色塊貼飾
    const innerTee = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.26, 0.04), lpMat("#ffffff", 0.72));
    innerTee.position.set(0, 1.49, 0.145);
    g.add(innerTee);
    for (const side of [-1, 1]) {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.2, 0.038), mainM);
      lapel.position.set(side * 0.072, 1.52, 0.158);
      lapel.rotation.z = side * 0.24;
      g.add(lapel);
    }
    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.018, 6), lpMat("#8c5e35", 0.6));
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.02, 1.36 - i * 0.09, 0.165);
      g.add(btn);
    }
  } else if (topItem.id === "top_jacket_noir") {
    // 暗夜機能外套：高立領＋發光青色拉鍊與肩甲
    const neonM = lpMat(topItem.accent || "#5eead4", 0.25, 0.3, {
      emissive: new THREE.Color(topItem.accent || "#5eead4"),
      emissiveIntensity: 0.7
    });
    const highCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.145, 0.11, 10, 1, true), darkM);
    highCollar.position.y = 1.65;
    g.add(highCollar);
    const neonTrim = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.013, 5, 10), neonM);
    neonTrim.rotation.x = Math.PI / 2;
    neonTrim.position.y = 1.7;
    g.add(neonTrim);
    const diagZip = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.48, 0.035), neonM);
    diagZip.position.set(0.03, 1.36, 0.16);
    diagZip.rotation.z = -0.14;
    g.add(diagZip);
    for (const side of [-1, 1]) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.05, 0.16), darkM);
      pad.position.set(side * (topW + 0.02), 1.58, 0);
      pad.rotation.z = -side * 0.25;
      g.add(pad);
    }
  } else if (topItem.id === "top_chef_white") {
    // 營地主廚服：立領＋紅領巾＋雙排立體鈕扣
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.095, 10), mainM);
    collar.position.y = 1.64;
    g.add(collar);
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.028, 6, 10), accentM);
    scarf.rotation.x = Math.PI / 2 + 0.12;
    scarf.position.set(0, 1.61, 0.02);
    g.add(scarf);
    for (const sx of [-0.06, 0.06]) {
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(new THREE.OctahedronGeometry(0.016), darkM);
        b.position.set(sx, 1.46 - i * 0.105, 0.16);
        g.add(b);
      }
    }
  } else if (topItem.id === "top_royal_gold") {
    // 浮空探險禮裝：金色肩章＋斜綬帶＋燕尾下擺
    for (const side of [-1, 1]) {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.045, 0.15), goldM);
      ep.position.set(side * (topW + 0.015), 1.6, 0);
      ep.rotation.z = -side * 0.18;
      g.add(ep);
    }
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.04), goldM);
    sash.position.set(0, 1.38, 0.155);
    sash.rotation.z = 0.42;
    g.add(sash);
    const coatTail = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 1.0, hipW * 1.2, 0.24, 8, 1, false, Math.PI * 0.55, Math.PI * 0.9), mainM);
    coatTail.position.set(0, 0.98, -0.02);
    g.add(coatTail);
  }

  return { group: g, mainM };
}

// ==========================================
// 6 頭身 Stylized Low-Poly 完整角色建構器
// ==========================================
export function buildCharacterRig(rawConfig = {}) {
  const cfg = { ...DEFAULT_AVATAR, ...rawConfig };
  const isFemale = cfg.gender === "female";

  const skinMat = lpMat(findColor(SKIN_TONES, cfg.skin, "#e8b48a"), 0.65, 0.04);
  const hairHex = findColor(HAIR_COLORS, cfg.hairColor, "#4a3123");
  const topItem = findItem("top", cfg.top);
  const botItem = findItem("bottom", cfg.bottom);
  const shoeItem = findItem("shoes", cfg.shoes);
  const hatItem = findItem("hat", cfg.hat);
  const backItem = findItem("back", cfg.back);

  const botMat = lpMat(botItem.color, 0.76);
  const shoeMat = lpMat(shoeItem.color, 0.58, 0.1);
  const beltMat = lpMat("#5a3b24", 0.62, 0.1);
  const buckleMat = lpMat("#f5c451", 0.25, 0.8);

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // 腳下柔和接觸陰影
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.42, 16),
    new THREE.MeshBasicMaterial({ color: 0x101820, transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // 1. 上衣與軀幹
  const { group: torsoGroup, mainM: topMat } = buildTorsoOutfit(topItem, isFemale);
  bodyPivot.add(torsoGroup);

  // 2. 皮革腰帶＋金扣＋側腰包＋骨盆
  const beltW = isFemale ? 0.195 : 0.205;
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(beltW, beltW, 0.06, 8), beltMat);
  belt.scale.set(1, 1, 0.82);
  belt.position.y = 1.09;
  bodyPivot.add(belt);

  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.065, 0.032), buckleMat);
  beltBuckle.position.set(0, 1.09, 0.165);
  bodyPivot.add(beltBuckle);

  // 腰帶側小包
  const hipPouch = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.095, 0.085), beltMat);
  hipPouch.position.set(isFemale ? -0.19 : -0.21, 1.06, 0.03);
  bodyPivot.add(hipPouch);

  if (botItem.id === "bot_skirt_cream") {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.34, 0.34, 10), botMat);
    skirt.scale.set(1, 1, 0.86);
    skirt.position.y = 0.9;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
  } else {
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(beltW * 0.96, beltW * 0.92, 0.16, 8), botMat);
    pelvis.scale.set(1, 1, 0.82);
    pelvis.position.y = 1.0;
    bodyPivot.add(pelvis);
  }

  // 3. 背飾（背包／披風）
  const backAcc = buildBackAccessory(backItem, isFemale);
  backAcc.position.y = 1.38;
  bodyPivot.add(backAcc);

  // 4. 頸部與無五官（僅突出鼻樑）稜角雕塑頭型（非圓球）
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.056 : 0.074, isFemale ? 0.07 : 0.09, 0.15, 6), skinMat);
  neck.position.y = 1.68;
  bodyPivot.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 1.91;
  bodyPivot.add(headGroup);

  // 稜角切面頭型（上額寬、顴骨收折、下巴收尖，非圓球體）
  const upperHead = new THREE.Mesh(
    new THREE.CylinderGeometry(isFemale ? 0.155 : 0.168, isFemale ? 0.165 : 0.178, 0.17, 6),
    skinMat
  );
  upperHead.scale.set(0.92, 1.0, 1.06);
  upperHead.position.y = 0.05;
  upperHead.castShadow = true;
  headGroup.add(upperHead);

  const lowerFace = new THREE.Mesh(
    new THREE.CylinderGeometry(isFemale ? 0.165 : 0.178, isFemale ? 0.068 : 0.095, 0.16, 6),
    skinMat
  );
  lowerFace.scale.set(0.9, 1.0, 1.04);
  lowerFace.position.y = -0.105;
  lowerFace.castShadow = true;
  headGroup.add(lowerFace);

  if (!isFemale) {
    // 男生更明顯的方正下頷與眉骨稜線
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.07, 0.14), skinMat);
    jaw.position.set(0, -0.15, 0.035);
    headGroup.add(jaw);
    const browRidge = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.035, 0.06), skinMat);
    browRidge.position.set(0, 0.045, 0.155);
    headGroup.add(browRidge);
  }

  // 雙耳
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.075, 5), skinMat);
    ear.position.set(side * (isFemale ? 0.162 : 0.174), -0.015, 0.0);
    ear.rotation.z = side * 0.15;
    headGroup.add(ear);
  }

  // 臉部完全無五官（純淨極簡雕塑臉型）
  headGroup.add(buildHair(cfg.hairStyle, hairHex, isFemale, backItem));
  headGroup.add(buildHat(hatItem));

  // 5. 手臂（自然關節收束＋捲袖口＋立體手掌＋微張 A-pose）
  const isLongSleeve = ["top_hoodie_sky", "top_jacket_noir", "top_chef_white", "top_royal_gold"].includes(topItem.id);
  const armOffsetX = isFemale ? 0.225 : 0.285;

  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * armOffsetX, 1.56, 0);
    pivot.rotation.z = side * 0.16; // 自然微張 A-pose

    const rShoulder = isFemale ? 0.055 : 0.072;
    const rElbow = isFemale ? 0.044 : 0.056;
    const rWrist = isFemale ? 0.034 : 0.044;

    // 上臂（袖子）
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(rShoulder, rElbow * 1.12, 0.27, 7), topMat);
    upper.position.y = -0.135;
    upper.castShadow = true;
    pivot.add(upper);

    if (!isLongSleeve) {
      // 捲袖口層次環
      const rollCuff = new THREE.Mesh(new THREE.CylinderGeometry(rElbow * 1.24, rElbow * 1.2, 0.045, 7), topMat);
      rollCuff.position.y = -0.25;
      pivot.add(rollCuff);
    }

    // 前臂（向手腕自然收束）
    const forearm = new THREE.Mesh(
      new THREE.CylinderGeometry(rElbow, rWrist, 0.26, 7),
      isLongSleeve ? topMat : skinMat
    );
    forearm.position.y = -0.39;
    forearm.castShadow = true;
    pivot.add(forearm);

    // 雕塑切面手掌
    const hand = new THREE.Mesh(new THREE.BoxGeometry(rWrist * 1.5, 0.085, rWrist * 1.8), skinMat);
    hand.position.y = -0.55;
    pivot.add(hand);

    return pivot;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyPivot.add(leftArm, rightArm);

  // 6. 修長雙腿（大腿 -> 膝關節收束 -> 小腿 -> 腳踝 -> 專屬登山靴）
  const isShorts = botItem.id === "bot_shorts_khaki";
  const isSkirt = botItem.id === "bot_skirt_cream";
  const legSpread = isFemale ? 0.1 : 0.115;

  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * legSpread, 0.94, 0);

    const rHip = isFemale ? 0.084 : 0.094;
    const rKnee = isFemale ? 0.062 : 0.072;
    const rAnkle = isFemale ? 0.048 : 0.056;

    // 大腿（y: 0 -> -0.38）
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(rHip, rKnee, 0.38, 8), isSkirt ? skinMat : botMat);
    thigh.position.y = -0.19;
    thigh.castShadow = true;
    pivot.add(thigh);

    // 褲款立體側袋／護膝
    if (botItem.id === "bot_cargo_charcoal" || botItem.id === "bot_jeans_denim") {
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.13, 0.095), lpMat(botItem.color, 0.8));
      cargo.position.set(side * (rHip * 0.92), -0.18, 0);
      pivot.add(cargo);
    } else if (botItem.id === "bot_pants_forest") {
      const knee = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.04), beltMat);
      knee.position.set(0, -0.38, rKnee * 0.9);
      pivot.add(knee);
    } else if (botItem.id === "bot_pants_royal") {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.72, 0.025), buckleMat);
      stripe.position.set(side * (rHip * 0.92), -0.38, 0);
      pivot.add(stripe);
    }

    // 小腿（y: -0.38 -> -0.78，向腳踝自然收束）
    const calfMat = isShorts ? skinMat : isSkirt ? lpMat("#f8fafc", 0.78) : botMat;
    const calf = new THREE.Mesh(new THREE.CylinderGeometry(rKnee * 1.04, rAnkle, 0.4, 8), calfMat);
    calf.position.y = -0.58;
    calf.castShadow = true;
    pivot.add(calf);

    // 鞋子（y: -0.78 -> -0.94）
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -0.84, 0.03);
    if (shoeItem.id === "shoe_sandal_tan") {
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.035, 0.22), shoeMat);
      sole.position.y = -0.05;
      shoeGroup.add(sole);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.18), skinMat);
      shoeGroup.add(foot);
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.025, 0.05), shoeMat);
      strap.position.set(0, 0.025, 0.03);
      shoeGroup.add(strap);
    } else if (shoeItem.id === "shoe_neon_runner") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.09, 0.24), shoeMat);
      shoeGroup.add(body);
      const neonSole = new THREE.Mesh(
        new THREE.BoxGeometry(0.135, 0.035, 0.255),
        lpMat("#38bdf8", 0.25, 0.3, { emissive: new THREE.Color("#38bdf8"), emissiveIntensity: 0.7 })
      );
      neonSole.position.y = -0.05;
      shoeGroup.add(neonSole);
    } else if (shoeItem.id === "shoe_sneaker_white") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.085, 0.23), shoeMat);
      shoeGroup.add(body);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.035, 0.24), lpMat("#cbd5e1", 0.72));
      sole.position.y = -0.05;
      shoeGroup.add(sole);
    } else {
      // 焦糖登山靴（高筒靴口＋靴帶裝飾＋防滑齒底）
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(rAnkle * 1.25, rAnkle * 1.18, 0.14, 7), shoeMat);
      shaft.position.set(0, 0.07, -0.025);
      shoeGroup.add(shaft);
      const bootBody = new THREE.Mesh(new THREE.BoxGeometry(0.125, 0.095, 0.24), shoeMat);
      bootBody.position.y = -0.01;
      shoeGroup.add(bootBody);
      const tread = new THREE.Mesh(new THREE.BoxGeometry(0.136, 0.04, 0.255), lpMat("#261d17", 0.85));
      tread.position.y = -0.065;
      shoeGroup.add(tread);
    }
    pivot.add(shoeGroup);
    return pivot;
  }
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyPivot.add(leftLeg, rightLeg);

  return {
    root,
    bodyPivot,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    walkPhase: 0
  };
}

export function updateCharacterRig(rig, dt, speed, elapsed) {
  if (!rig) return;
  if (speed > 0.12) {
    rig.walkPhase += dt * Math.min(13, 6 + speed * 1.4);
    const swing = Math.sin(rig.walkPhase) * 0.56;
    rig.leftLeg.rotation.x = swing;
    rig.rightLeg.rotation.x = -swing;
    rig.leftArm.rotation.x = -swing * 0.72;
    rig.rightArm.rotation.x = swing * 0.72;
    rig.bodyPivot.position.y = Math.abs(Math.sin(rig.walkPhase)) * 0.065;
    rig.headGroup.rotation.z = Math.sin(rig.walkPhase) * 0.025;
  } else {
    rig.leftLeg.rotation.x *= 0.82;
    rig.rightLeg.rotation.x *= 0.82;
    rig.leftArm.rotation.x *= 0.82;
    rig.rightArm.rotation.x *= 0.82;
    rig.bodyPivot.position.y = Math.sin(elapsed * 2.4) * 0.018;
    rig.headGroup.rotation.z = Math.sin(elapsed * 1.3) * 0.014;
  }
}
