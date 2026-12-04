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

// ==========================================
// 程式化高質感貼圖快取（告別素色黏土感）
// ==========================================
const texCache = new Map();

function getFabricTexture(kind, baseHex, accentHex = "#ffffff") {
  const key = `${kind}_${baseHex}_${accentHex}`;
  if (texCache.has(key)) return texCache.get(key);

  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);

  if (kind === "weave") {
    // 細緻帆布／棉質織紋
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (let y = 0; y < 128; y += 4) ctx.fillRect(0, y, 128, 1);
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    for (let x = 0; x < 128; x += 4) ctx.fillRect(x, 0, 1, 128);
  } else if (kind === "denim") {
    // 丹寧斜紋布
    ctx.strokeStyle = "rgba(255,255,255,0.11)";
    ctx.lineWidth = 1.2;
    for (let i = -128; i < 256; i += 5) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 128, 128);
      ctx.stroke();
    }
  } else if (kind === "floral") {
    // 海島花襯衫熱帶葉與小花紋
    for (let i = 0; i < 16; i++) {
      const x = (i * 37) % 120 + 4;
      const y = (i * 53) % 120 + 4;
      ctx.fillStyle = i % 2 === 0 ? accentHex : "#ffe8b3";
      ctx.beginPath();
      ctx.arc(x, y, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#2f7d4b";
      ctx.beginPath();
      ctx.ellipse(x + 9, y + 5, 8, 3.5, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === "tech") {
    // 機能暗紋六角／條紋
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 1;
    for (let y = 0; y < 128; y += 12) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(128, y);
      ctx.stroke();
    }
    ctx.fillStyle = accentHex;
    ctx.fillRect(0, 114, 128, 4);
  } else if (kind === "royal") {
    // 禮裝金絲暗紋
    ctx.strokeStyle = "rgba(245, 196, 81, 0.28)";
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 128; i += 24) {
      ctx.strokeRect(i + 4, 4, 16, 120);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  texCache.set(key, tex);
  return tex;
}

function getEyeTexture(isFemale) {
  const key = isFemale ? "eye_f" : "eye_m";
  if (texCache.has(key)) return texCache.get(key);

  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");

  // 眼白
  ctx.fillStyle = "#fcfdff";
  ctx.beginPath();
  ctx.ellipse(64, 68, 52, isFemale ? 48 : 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // 虹膜漸層（暖深棕／琥珀）
  const grad = ctx.createRadialGradient(64, 72, 6, 64, 68, 36);
  grad.addColorStop(0, "#1c1926");
  grad.addColorStop(0.42, isFemale ? "#5b3b2e" : "#3a2e2a");
  grad.addColorStop(0.82, isFemale ? "#9b6442" : "#6b4d3b");
  grad.addColorStop(1, "#1e1a24");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.ellipse(64, 68, isFemale ? 34 : 30, isFemale ? 38 : 31, 0, 0, Math.PI * 2);
  ctx.fill();

  // 瞳孔
  ctx.fillStyle = "#12101a";
  ctx.beginPath();
  ctx.arc(64, 68, isFemale ? 15 : 13, 0, Math.PI * 2);
  ctx.fill();

  // 雙高光點（有神采，非死黑圓點）
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(50, 52, isFemale ? 10 : 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(78, 82, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // 上眼線（女生帶明顯俏麗睫毛尾，男生俐落沉穩）
  ctx.strokeStyle = "#18151f";
  ctx.lineWidth = isFemale ? 11 : 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(64, 76, 48, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();

  if (isFemale) {
    // 睫毛翹尾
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
  texCache.set(key, tex);
  return tex;
}

function mat(color, roughness = 0.62, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    ...extra
  });
}

function clothMat(color, kind = "weave", accent = "#ffffff", roughness = 0.72, metalness = 0.04) {
  return new THREE.MeshStandardMaterial({
    map: getFabricTexture(kind, color, accent),
    roughness,
    metalness
  });
}

// ==========================================
// 9 款 2026 流行髮型（立體分層髮束＋自然光澤，絕不擋臉）
// ==========================================
function buildHair(hairStyle, hairHex) {
  const group = new THREE.Group();
  const hairMat = mat(hairHex, 0.38, 0.14);
  const hairMatDouble = mat(hairHex, 0.38, 0.14, { side: THREE.DoubleSide });

  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.395, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.47),
    hairMat
  );
  crown.position.set(0, 0.04, -0.025);
  crown.rotation.x = -0.25;
  crown.castShadow = true;
  group.add(crown);

  const backDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.39, 22, 16, Math.PI * 0.06, Math.PI * 0.88, Math.PI * 0.18, Math.PI * 0.66),
    hairMatDouble
  );
  backDome.rotation.y = Math.PI;
  backDome.position.set(0, 0.0, -0.015);
  group.add(backDome);

  const addBackStrands = (count, radius, len, yPos, zShift = -0.06, spread = Math.PI * 0.88, flare = 0.08) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const ang = Math.PI - spread / 2 + t * spread;
      const x = Math.sin(ang) * 0.34;
      const z = Math.cos(ang) * 0.32 + zShift;
      const strand = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 6, 10), hairMat);
      strand.position.set(x, yPos, z);
      strand.rotation.x = flare;
      strand.rotation.z = -Math.sin(ang) * 0.09;
      strand.castShadow = true;
      group.add(strand);
    }
  };

  if (hairStyle === "hush_cut") {
    addBackStrands(8, 0.1, 0.42, -0.22, -0.04, Math.PI * 0.94, 0.12);
    for (const side of [-1, 1]) {
      const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.32, 6, 10), hairMat);
      lock.position.set(side * 0.345, -0.14, 0.1);
      lock.rotation.z = side * 0.12;
      group.add(lock);
    }
    for (let i = -2; i <= 2; i++) {
      const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.11, 5, 8), hairMat);
      bang.position.set(i * 0.09, 0.225 - Math.abs(i) * 0.015, 0.345 - Math.abs(i) * 0.03);
      bang.rotation.x = -0.35;
      bang.rotation.z = -i * 0.08;
      group.add(bang);
    }
  } else if (hairStyle === "butterfly_cut") {
    addBackStrands(9, 0.11, 0.68, -0.35, -0.05, Math.PI * 0.96, 0.16);
    for (const side of [-1, 1]) {
      const upperWave = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.24, 6, 10), hairMat);
      upperWave.position.set(side * 0.37, -0.04, 0.07);
      upperWave.rotation.z = -side * 0.24;
      group.add(upperWave);
      const lowerWave = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.44, 6, 10), hairMat);
      lowerWave.position.set(side * 0.4, -0.33, 0.01);
      lowerWave.rotation.z = -side * 0.15;
      group.add(lowerWave);
      const curtain = new THREE.Mesh(new THREE.CapsuleGeometry(0.054, 0.16, 6, 8), hairMat);
      curtain.position.set(side * 0.15, 0.22, 0.335);
      curtain.rotation.z = side * 0.48;
      curtain.rotation.x = -0.25;
      group.add(curtain);
    }
  } else if (hairStyle === "french_bob") {
    addBackStrands(8, 0.105, 0.25, -0.11, -0.03, Math.PI * 0.96, 0.06);
    for (const side of [-1, 1]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), hairMat);
      puff.scale.set(0.82, 1.32, 0.92);
      puff.position.set(side * 0.355, -0.09, 0.07);
      group.add(puff);
    }
    const bangs = new THREE.Mesh(new THREE.CapsuleGeometry(0.066, 0.3, 6, 10), hairMat);
    bangs.rotation.z = Math.PI / 2;
    bangs.position.set(0, 0.24, 0.33);
    group.add(bangs);
  } else if (hairStyle === "high_bun") {
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), hairMat);
    bun.position.set(0, 0.47, -0.08);
    bun.castShadow = true;
    group.add(bun);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.03, 8, 16), mat("#e85d5d", 0.45));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.365, -0.07);
    group.add(band);
    for (const side of [-1, 1]) {
      const wisp = new THREE.Mesh(new THREE.CapsuleGeometry(0.034, 0.16, 5, 8), hairMat);
      wisp.position.set(side * 0.325, 0.0, 0.15);
      wisp.rotation.z = side * 0.1;
      group.add(wisp);
    }
  } else if (hairStyle === "sleek_bob") {
    addBackStrands(9, 0.098, 0.32, -0.15, -0.03, Math.PI * 0.98, 0.02);
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.35, 0.17), hairMat);
      cheek.position.set(side * 0.355, -0.12, 0.06);
      group.add(cheek);
    }
    const straightBangs = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.1, 0.09), hairMat);
    straightBangs.position.set(0, 0.24, 0.34);
    straightBangs.rotation.x = -0.25;
    group.add(straightBangs);
  } else if (hairStyle === "textured_fringe") {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.37, 18, 14), hairMat);
    puff.scale.set(1.04, 0.6, 1.02);
    puff.position.set(0, 0.215, -0.01);
    group.add(puff);
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.17, 7), hairMat);
      spike.position.set(i * 0.09, 0.215 - Math.abs(i) * 0.01, 0.355 - Math.abs(i) * 0.032);
      spike.rotation.x = Math.PI * 0.85;
      spike.rotation.z = -i * 0.12;
      group.add(spike);
    }
  } else if (hairStyle === "comma_curtain") {
    const topVol = new THREE.Mesh(new THREE.SphereGeometry(0.365, 18, 14), hairMat);
    topVol.scale.set(1.04, 0.58, 1.0);
    topVol.position.set(0, 0.215, -0.02);
    group.add(topVol);
    for (const side of [-1, 1]) {
      const comma = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.042, 8, 14, Math.PI * 1.05), hairMat);
      comma.position.set(side * 0.125, 0.225, 0.34);
      comma.rotation.z = side > 0 ? -0.35 : Math.PI + 0.35;
      group.add(comma);
    }
  } else if (hairStyle === "soft_mullet") {
    const topVol = new THREE.Mesh(new THREE.SphereGeometry(0.37, 18, 14), hairMat);
    topVol.scale.set(1.04, 0.6, 1.02);
    topVol.position.set(0, 0.205, -0.01);
    group.add(topVol);
    addBackStrands(6, 0.082, 0.32, -0.23, -0.06, Math.PI * 0.74, 0.28);
    for (let i = -1; i <= 1; i++) {
      const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.1, 5, 8), hairMat);
      bang.position.set(i * 0.105, 0.235, 0.34 - Math.abs(i) * 0.02);
      bang.rotation.x = -0.3;
      group.add(bang);
    }
  } else {
    const topCrop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.14, 18), hairMat);
    topCrop.position.set(0, 0.3, -0.01);
    group.add(topCrop);
  }

  return group;
}

// ==========================================
// 頭飾與背飾
// ==========================================
function buildHat(hatItem) {
  const group = new THREE.Group();
  if (!hatItem || !hatItem.color) return group;

  if (hatItem.id === "hat_straw") {
    const strawM = clothMat(hatItem.color, "weave", "#c99b44", 0.85);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.68, 0.045, 24), strawM);
    brim.position.y = 0.31;
    group.add(brim);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.25, 20), strawM);
    dome.position.y = 0.44;
    group.add(dome);
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.398, 0.408, 0.075, 20), mat(hatItem.accent || "#b84339", 0.5));
    ribbon.position.y = 0.36;
    group.add(ribbon);
  } else if (hatItem.id === "hat_beanie") {
    const knitM = clothMat(hatItem.color, "weave", "#ffffff", 0.9);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.415, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.54), knitM);
    dome.position.y = 0.12;
    group.add(dome);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.395, 0.072, 10, 22), knitM);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = 0.21;
    group.add(cuff);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 10), mat("#f5efe6", 0.88));
    pom.position.y = 0.56;
    group.add(pom);
  } else if (hatItem.id === "hat_explorer") {
    const leatherM = mat(hatItem.color, 0.58, 0.12);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.61, 0.04, 22), leatherM);
    brim.position.y = 0.3;
    group.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 0.27, 18), leatherM);
    crown.position.y = 0.44;
    group.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.398, 0.408, 0.06, 18), mat("#2a2420", 0.45));
    band.position.y = 0.35;
    group.add(band);
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.04), mat("#f5c451", 0.25, 0.8));
    buckle.position.set(0.28, 0.35, 0.28);
    buckle.rotation.y = Math.PI * 0.25;
    group.add(buckle);
  } else if (hatItem.id === "hat_crown") {
    const goldM = mat(hatItem.color, 0.22, 0.82);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.13, 10), goldM);
    base.position.y = 0.46;
    group.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.14, 5), goldM);
      spike.position.set(Math.cos(a) * 0.19, 0.56, Math.sin(a) * 0.19);
      group.add(spike);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.05), mat(hatItem.accent || "#ef4444", 0.12, 0.25));
    gem.position.set(0, 0.48, 0.21);
    group.add(gem);
  }

  return group;
}

function buildBackAccessory(backItem) {
  const group = new THREE.Group();
  if (!backItem || !backItem.color) return group;

  if (backItem.id === "back_cape_sunset") {
    const capeM = clothMat(backItem.color, "weave", backItem.accent, 0.7);
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.82, 0.045), capeM);
    cape.position.set(0, -0.08, -0.24);
    cape.rotation.x = 0.18;
    cape.castShadow = true;
    group.add(cape);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.075, 0.055), mat(backItem.accent || "#f7c873", 0.35, 0.5));
    trim.position.set(0, -0.46, -0.31);
    trim.rotation.x = 0.18;
    group.add(trim);
    const clasp = new THREE.Mesh(new THREE.OctahedronGeometry(0.055), mat("#f5c451", 0.25, 0.8));
    clasp.position.set(0, 0.28, 0.22);
    group.add(clasp);
  } else {
    const isTech = backItem.id === "back_pack_tech";
    const packM = isTech
      ? clothMat(backItem.color, "tech", backItem.accent, 0.5, 0.25)
      : clothMat(backItem.color, "weave", backItem.accent, 0.72);
    const accM = isTech
      ? mat(backItem.accent || "#38bdf8", 0.25, 0.5, { emissive: new THREE.Color(backItem.accent || "#38bdf8"), emissiveIntensity: 0.45 })
      : mat(backItem.accent || "#d4b483", 0.7);

    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.48, 0.2), packM);
    pack.position.set(0, 0.02, -0.27);
    pack.castShadow = true;
    group.add(pack);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.08), accM);
    pocket.position.set(0, -0.08, -0.37);
    group.add(pocket);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.42, 12), mat(backItem.accent || "#d4b483", 0.82));
    roll.rotation.z = Math.PI / 2;
    roll.position.set(0, 0.29, -0.26);
    group.add(roll);
    // 兩個金屬扣
    for (const sx of [-0.1, 0.1]) {
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.06, 0.03), mat("#f5c451", 0.25, 0.8));
      buckle.position.set(sx, 0.05, -0.38);
      group.add(buckle);
    }
  }
  return group;
}

// ==========================================
// 7 款完全獨立 3D 造型的上衣（非換色！）
// ==========================================
function buildTorsoOutfit(topItem, isFemale) {
  const g = new THREE.Group();
  const topW = isFemale ? 0.23 : 0.29;
  const waistW = isFemale ? 0.175 : 0.245;
  const hipW = isFemale ? 0.235 : 0.25;
  const accentM = mat(topItem.accent || "#ffffff", 0.55);
  const goldM = mat("#f5c451", 0.28, 0.78);
  const darkM = mat("#232830", 0.5);

  const kind =
    topItem.id === "top_shirt_coral" ? "floral" :
    topItem.id === "top_jacket_noir" ? "tech" :
    topItem.id === "top_royal_gold" ? "royal" : "weave";
  const mainM = clothMat(topItem.color, kind, topItem.accent || "#ffffff", 0.65);

  // 雕塑化上下兩段軀幹（女生明顯收腰＋柔和胸線，男生俐落倒三角寬肩）
  const upperTorso = new THREE.Mesh(new THREE.CylinderGeometry(topW, waistW, 0.38, 18), mainM);
  upperTorso.position.y = 1.07;
  upperTorso.scale.set(1.0, 1.0, isFemale ? 0.76 : 0.8);
  upperTorso.castShadow = true;
  g.add(upperTorso);

  const lowerTorso = new THREE.Mesh(new THREE.CylinderGeometry(waistW, hipW, 0.26, 18), mainM);
  lowerTorso.position.y = 0.76;
  lowerTorso.scale.set(1.0, 1.0, isFemale ? 0.8 : 0.82);
  lowerTorso.castShadow = true;
  g.add(lowerTorso);

  if (isFemale) {
    // 柔和女性胸廓雕塑
    const bust = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), mainM);
    bust.scale.set(1.38, 0.78, 0.85);
    bust.position.set(0, 1.09, 0.12);
    g.add(bust);
  } else {
    // 男性立體肩胸厚實感
    const chest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.2, 0.22), mainM);
    chest.position.set(0, 1.14, 0.08);
    g.add(chest);
  }

  // ---- 各款服裝專屬 3D 立體剪裁細節 ----
  if (topItem.id === "top_tee_amber") {
    // 冒險者短袖：立體領巾結 + 胸前徽章
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.042, 8, 18), mat("#d9483b", 0.65));
    scarf.rotation.x = Math.PI / 2 + 0.18;
    scarf.position.set(0, 1.25, 0.03);
    g.add(scarf);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.16, 6), mat("#d9483b", 0.65));
    knot.rotation.x = Math.PI;
    knot.position.set(0, 1.15, 0.2);
    g.add(knot);
    const badge = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 12), goldM);
    badge.rotation.x = Math.PI / 2;
    badge.position.set(0.1, 1.06, 0.22);
    g.add(badge);
  } else if (topItem.id === "top_vest_olive") {
    // 露營工裝背心：米白翻領內衫 + 兩側多口袋背心 + 拉鍊
    const shirtCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.1, 14), mat("#f0eadc", 0.7));
    shirtCollar.position.y = 1.28;
    g.add(shirtCollar);
    const zip = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.56, 0.04), mat("#c2c7ce", 0.3, 0.8));
    zip.position.set(0, 0.96, isFemale ? 0.215 : 0.225);
    g.add(zip);
    for (const sx of [-0.12, 0.12]) {
      const pTop = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.055), accentM);
      pTop.position.set(sx, 1.05, 0.21);
      g.add(pTop);
      const pBot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.13, 0.06), accentM);
      pBot.position.set(sx, 0.82, 0.21);
      g.add(pBot);
    }
  } else if (topItem.id === "top_hoodie_sky") {
    // 海風連帽T：背後立體垂墜帽子 + 前方袋鼠口袋 + 白色抽繩
    const hood = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.075, 10, 18), mainM);
    hood.rotation.x = Math.PI / 2 - 0.35;
    hood.position.set(0, 1.26, -0.07);
    g.add(hood);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.07), accentM);
    pocket.position.set(0, 0.79, 0.21);
    g.add(pocket);
    for (const sx of [-0.06, 0.06]) {
      const cord = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.16, 4, 6), accentM);
      cord.position.set(sx, 1.12, 0.23);
      g.add(cord);
    }
  } else if (topItem.id === "top_shirt_coral") {
    // 海島花襯衫：開領 V 字翻領 + 白色內搭 + 木質排扣
    const innerTee = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.05), mat("#ffffff", 0.72));
    innerTee.position.set(0, 1.12, 0.2);
    g.add(innerTee);
    for (const side of [-1, 1]) {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.24, 0.045), mainM);
      lapel.position.set(side * 0.09, 1.16, 0.215);
      lapel.rotation.z = side * 0.25;
      g.add(lapel);
    }
    for (let i = 0; i < 3; i++) {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 8), mat("#8c5e35", 0.6));
      btn.rotation.x = Math.PI / 2;
      btn.position.set(0.03, 0.95 - i * 0.11, 0.225);
      g.add(btn);
    }
  } else if (topItem.id === "top_jacket_noir") {
    // 暗夜機能外套：高立領 + 霓虹青色發光條紋 + 戰術胸帶 + 肩甲片
    const neonM = mat(topItem.accent || "#5eead4", 0.2, 0.3, {
      emissive: new THREE.Color(topItem.accent || "#5eead4"),
      emissiveIntensity: 0.75
    });
    const highCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.19, 0.14, 16, 1, true), darkM);
    highCollar.position.y = 1.3;
    g.add(highCollar);
    const neonTrim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.016, 6, 18), neonM);
    neonTrim.rotation.x = Math.PI / 2;
    neonTrim.position.y = 1.36;
    g.add(neonTrim);
    const diagZip = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.56, 0.04), neonM);
    diagZip.position.set(0.04, 0.96, 0.22);
    diagZip.rotation.z = -0.14;
    g.add(diagZip);
    for (const side of [-1, 1]) {
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.2), darkM);
      pad.position.set(side * (topW + 0.03), 1.24, 0);
      pad.rotation.z = -side * 0.25;
      g.add(pad);
    }
  } else if (topItem.id === "top_chef_white") {
    // 營地主廚服：雙排扣立體圓鈕 + 立領 + 鮮紅主廚領巾
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.165, 0.11, 16), mainM);
    collar.position.y = 1.29;
    g.add(collar);
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.036, 8, 18), accentM);
    scarf.rotation.x = Math.PI / 2 + 0.12;
    scarf.position.set(0, 1.25, 0.02);
    g.add(scarf);
    for (const sx of [-0.075, 0.075]) {
      for (let i = 0; i < 3; i++) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), darkM);
        b.position.set(sx, 1.08 - i * 0.13, 0.22);
        g.add(b);
      }
    }
  } else if (topItem.id === "top_royal_gold") {
    // 浮空探險禮裝：金色流蘇肩章 + 金色斜綬帶 + 燕尾下擺
    for (const side of [-1, 1]) {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.055, 0.18), goldM);
      ep.position.set(side * (topW + 0.02), 1.26, 0);
      ep.rotation.z = -side * 0.18;
      g.add(ep);
    }
    const sash = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.62, 0.05), goldM);
    sash.position.set(0, 0.98, 0.21);
    sash.rotation.z = 0.45;
    g.add(sash);
    const coatTail = new THREE.Mesh(new THREE.CylinderGeometry(hipW * 1.02, hipW * 1.25, 0.28, 16, 1, false, Math.PI * 0.55, Math.PI * 0.9), mainM);
    coatTail.position.set(0, 0.52, -0.02);
    g.add(coatTail);
  }

  return { group: g, mainM };
}

// ==========================================
// 完整角色組合建構器
// ==========================================
export function buildCharacterRig(rawConfig = {}) {
  const cfg = { ...DEFAULT_AVATAR, ...rawConfig };
  const isFemale = cfg.gender === "female";

  const skinHex = findColor(SKIN_TONES, cfg.skin, "#e8b48a");
  const hairHex = findColor(HAIR_COLORS, cfg.hairColor, "#4a3123");
  const topItem = findItem("top", cfg.top);
  const botItem = findItem("bottom", cfg.bottom);
  const shoeItem = findItem("shoes", cfg.shoes);
  const hatItem = findItem("hat", cfg.hat);
  const backItem = findItem("back", cfg.back);

  const skinMat = mat(skinHex, 0.58, 0.04);
  const botKind = botItem.id === "bot_jeans_denim" ? "denim" : botItem.id === "bot_pants_royal" ? "royal" : "weave";
  const botMat = clothMat(botItem.color, botKind, "#f5c451", 0.74);
  const shoeMat = mat(shoeItem.color, 0.52, 0.12);
  const beltMat = mat("#5a3b24", 0.55, 0.12);
  const buckleMat = mat("#f5c451", 0.25, 0.8);

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // 腳下柔和接觸陰影
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.54, 22),
    new THREE.MeshBasicMaterial({ color: 0x101820, transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // 1. 專屬造型上衣與軀幹
  const { group: torsoGroup, mainM: topMat } = buildTorsoOutfit(topItem, isFemale);
  bodyPivot.add(torsoGroup);

  // 2. 腰帶與下裝（百褶裙 vs 工裝褲 vs 丹寧 vs 獵人褲）
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.22 : 0.255, isFemale ? 0.23 : 0.26, 0.075, 18), beltMat);
  belt.scale.set(1, 1, 0.84);
  belt.position.y = 0.65;
  bodyPivot.add(belt);
  const beltBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.08, 0.04), buckleMat);
  beltBuckle.position.set(0, 0.65, isFemale ? 0.21 : 0.23);
  bodyPivot.add(beltBuckle);

  if (botItem.id === "bot_skirt_cream") {
    // 立體百褶裙（裙身 + 環繞褶皺條）
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.4, 0.36, 20), botMat);
    skirt.scale.set(1, 1, 0.88);
    skirt.position.y = 0.48;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const pleat = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.35, 0.03), mat("#d8ccb4", 0.78));
      pleat.position.set(Math.sin(a) * 0.3, 0.48, Math.cos(a) * 0.26);
      pleat.rotation.y = a;
      pleat.rotation.x = -0.32;
      bodyPivot.add(pleat);
    }
  } else {
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.235 : 0.255, isFemale ? 0.23 : 0.24, 0.19, 18), botMat);
    pelvis.scale.set(1, 1, 0.85);
    pelvis.position.y = 0.56;
    bodyPivot.add(pelvis);
  }

  // 3. 背飾
  const backAcc = buildBackAccessory(backItem);
  backAcc.position.y = 0.96;
  bodyPivot.add(backAcc);

  // 4. 頸部與精細頭部（男女臉型、眼睛、睫毛、眉毛、嘴型明顯區分）
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.088 : 0.115, isFemale ? 0.105 : 0.135, 0.2, 14), skinMat);
  neck.position.y = 1.33;
  bodyPivot.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 1.66;
  bodyPivot.add(headGroup);

  // 雕塑感臉型（女生偏柔和心形瓜子臉，男生下頷線條較方正俐落）
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.375, 28, 22), skinMat);
  head.scale.set(isFemale ? 0.95 : 1.0, 1.02, isFemale ? 0.94 : 0.98);
  head.castShadow = true;
  headGroup.add(head);

  if (!isFemale) {
    // 男生方正微立體下巴輪廓
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.16, 0.26), skinMat);
    jaw.position.set(0, -0.22, 0.14);
    headGroup.add(jaw);
  }

  // 雙耳
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 10), skinMat);
    ear.scale.set(0.58, 1.0, 0.82);
    ear.position.set(side * (isFemale ? 0.35 : 0.37), -0.02, 0.01);
    headGroup.add(ear);
  }

  // 高精細貼圖雙眼（女生水靈大眼＋翹睫毛，男生銳利杏眼＋英氣濃眉）
  const eyeTex = getEyeTexture(isFemale);
  const eyePlaneMat = new THREE.MeshBasicMaterial({ map: eyeTex, transparent: true });
  const browMat = mat(hairHex, 0.55);

  for (const side of [-1, 1]) {
    const eyeW = isFemale ? 0.145 : 0.125;
    const eyeH = isFemale ? 0.145 : 0.105;
    const eyeMesh = new THREE.Mesh(new THREE.PlaneGeometry(eyeW, eyeH), eyePlaneMat);
    eyeMesh.position.set(side * 0.13, 0.01, isFemale ? 0.352 : 0.368);
    eyeMesh.rotation.y = side * 0.22;
    if (side < 0) eyeMesh.scale.x = -1; // 左眼睫毛朝左外翹
    headGroup.add(eyeMesh);

    // 眉毛（女生細彎柔美，男生較粗平直有英氣）
    const brow = new THREE.Mesh(
      new THREE.CapsuleGeometry(isFemale ? 0.012 : 0.02, isFemale ? 0.075 : 0.09, 4, 6),
      browMat
    );
    brow.rotation.z = Math.PI / 2 - side * (isFemale ? 0.14 : 0.05);
    brow.position.set(side * 0.13, isFemale ? 0.11 : 0.102, isFemale ? 0.348 : 0.365);
    headGroup.add(brow);

    if (isFemale) {
      // 女生自然柔和腮紅
      const blush = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xf48c94, transparent: true, opacity: 0.42 })
      );
      blush.scale.set(1.25, 0.68, 0.22);
      blush.position.set(side * 0.2, -0.065, 0.315);
      blush.rotation.y = side * 0.55;
      headGroup.add(blush);
    }
  }

  // 小巧立體鼻子
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.06, 6), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, -0.035, isFemale ? 0.365 : 0.382);
  headGroup.add(nose);

  // 嘴型（女生柔和玫瑰唇微笑，男生俐落自然微笑）
  const lipColor = isFemale ? "#d86c74" : "#9e6559";
  const smile = new THREE.Mesh(new THREE.TorusGeometry(isFemale ? 0.045 : 0.055, isFemale ? 0.015 : 0.011, 6, 12, Math.PI), mat(lipColor, 0.4));
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.11, isFemale ? 0.352 : 0.368);
  headGroup.add(smile);

  headGroup.add(buildHair(cfg.hairStyle, hairHex));
  headGroup.add(buildHat(hatItem));

  // 5. 手臂（依服裝決定長袖／短袖／無袖＋袖口）
  const isLongSleeve = ["top_hoodie_sky", "top_jacket_noir", "top_chef_white", "top_royal_gold"].includes(topItem.id);
  const armOffsetX = isFemale ? 0.295 : 0.355;
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * armOffsetX, 1.2, 0);
    const rUp = isFemale ? 0.072 : 0.09;
    const rLow = isFemale ? 0.062 : 0.078;

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(rUp, 0.2, 8, 12), topMat);
    upper.position.y = -0.14;
    upper.castShadow = true;
    pivot.add(upper);

    const forearm = new THREE.Mesh(
      new THREE.CapsuleGeometry(rLow, 0.22, 8, 12),
      isLongSleeve ? topMat : skinMat
    );
    forearm.position.y = -0.35;
    forearm.castShadow = true;
    pivot.add(forearm);

    if (isLongSleeve) {
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(rLow * 1.15, rLow * 1.15, 0.055, 12), mat(topItem.accent || "#ffffff", 0.5));
      cuff.position.y = -0.45;
      pivot.add(cuff);
    }

    // 立體手掌
    const hand = new THREE.Mesh(new THREE.SphereGeometry(rLow * 0.95, 10, 10), skinMat);
    hand.position.y = -0.5;
    pivot.add(hand);

    return pivot;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyPivot.add(leftArm, rightArm);

  // 6. 腿部與專屬造型鞋款
  const isShorts = botItem.id === "bot_shorts_khaki";
  const isSkirt = botItem.id === "bot_skirt_cream";
  const legSpread = isFemale ? 0.125 : 0.145;

  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * legSpread, 0.52, 0);
    const rThigh = isFemale ? 0.088 : 0.102;
    const rCalf = isFemale ? 0.07 : 0.084;

    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(rThigh, 0.22, 8, 12), isSkirt ? skinMat : botMat);
    upper.position.y = -0.15;
    upper.castShadow = true;
    pivot.add(upper);

    // 褲款專屬立體細節（工裝側口袋／獵人護膝／禮裝金條）
    if (botItem.id === "bot_cargo_charcoal") {
      const cargo = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.14, 0.12), mat("#2b3038", 0.8));
      cargo.position.set(side * 0.1, -0.15, 0);
      pivot.add(cargo);
    } else if (botItem.id === "bot_pants_forest") {
      const knee = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.05), beltMat);
      knee.position.set(0, -0.24, 0.09);
      pivot.add(knee);
    } else if (botItem.id === "bot_pants_royal") {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.42, 0.03), buckleMat);
      stripe.position.set(side * 0.095, -0.24, 0);
      pivot.add(stripe);
    }

    const lowerMat = isShorts ? skinMat : isSkirt ? mat("#f8fafc", 0.78) : botMat;
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(rCalf, 0.2, 8, 12), lowerMat);
    lower.position.y = -0.34;
    pivot.add(lower);

    // 4 款獨立造型鞋子
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(0, -0.45, 0.03);
    if (shoeItem.id === "shoe_sandal_tan") {
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.045, 0.27), shoeMat);
      sole.position.y = -0.04;
      shoeGroup.add(sole);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.06, 0.22), skinMat);
      foot.position.y = 0.005;
      shoeGroup.add(foot);
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.03, 0.06), shoeMat);
      strap.position.set(0, 0.035, 0.04);
      shoeGroup.add(strap);
    } else if (shoeItem.id === "shoe_neon_runner") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.11, 0.29), shoeMat);
      shoeGroup.add(body);
      const neonSole = new THREE.Mesh(
        new THREE.BoxGeometry(0.185, 0.045, 0.305),
        mat("#38bdf8", 0.2, 0.3, { emissive: new THREE.Color("#38bdf8"), emissiveIntensity: 0.7 })
      );
      neonSole.position.y = -0.05;
      shoeGroup.add(neonSole);
    } else if (shoeItem.id === "shoe_sneaker_white") {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.1, 0.28), shoeMat);
      shoeGroup.add(body);
      const sole = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.29), mat("#cbd5e1", 0.7));
      sole.position.y = -0.05;
      shoeGroup.add(sole);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.025, 0.12), mat("#ef4444", 0.5));
      stripe.position.set(0, 0.0, 0.01);
      shoeGroup.add(stripe);
    } else {
      // 焦糖登山靴（高筒靴口＋深色防滑厚底）
      const bootBody = new THREE.Mesh(new THREE.BoxGeometry(0.175, 0.14, 0.29), shoeMat);
      bootBody.position.y = 0.01;
      shoeGroup.add(bootBody);
      const tread = new THREE.Mesh(new THREE.BoxGeometry(0.188, 0.05, 0.31), mat("#261d17", 0.85));
      tread.position.y = -0.055;
      shoeGroup.add(tread);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 12), mat("#9e6b43", 0.7));
      cuff.position.set(0, 0.09, -0.03);
      shoeGroup.add(cuff);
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
    const swing = Math.sin(rig.walkPhase) * 0.62;
    rig.leftLeg.rotation.x = swing;
    rig.rightLeg.rotation.x = -swing;
    rig.leftArm.rotation.x = -swing * 0.78;
    rig.rightArm.rotation.x = swing * 0.78;
    rig.bodyPivot.position.y = Math.abs(Math.sin(rig.walkPhase)) * 0.09;
    rig.headGroup.rotation.z = Math.sin(rig.walkPhase) * 0.035;
  } else {
    rig.leftLeg.rotation.x *= 0.82;
    rig.rightLeg.rotation.x *= 0.82;
    rig.leftArm.rotation.x *= 0.82;
    rig.rightArm.rotation.x *= 0.82;
    rig.bodyPivot.position.y = Math.sin(elapsed * 2.4) * 0.022;
    rig.headGroup.rotation.z = Math.sin(elapsed * 1.3) * 0.018;
  }
}
