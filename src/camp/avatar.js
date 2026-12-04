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
// 9 款 2026 流行 Low-Poly 切面髮型（對齊 6 頭身頭圍 r=0.195）
// ==========================================
function buildHair(hairStyle, hairHex) {
  const group = new THREE.Group();
  const hairMat = lpMat(hairHex, 0.62, 0.08);
  const hairMatDouble = lpMat(hairHex, 0.62, 0.08, { side: THREE.DoubleSide });

  // 頭頂切面髮冠（6 邊形低面數感，往後傾露出額頭）
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.212, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.48),
    hairMat
  );
  crown.position.set(0, 0.025, -0.015);
  crown.rotation.x = -0.24;
  crown.castShadow = true;
  group.add(crown);

  // 後腦勺切面覆蓋
  const backDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.208, 10, 7, Math.PI * 0.06, Math.PI * 0.88, Math.PI * 0.18, Math.PI * 0.68),
    hairMatDouble
  );
  backDome.rotation.y = Math.PI;
  backDome.position.set(0, 0.0, -0.01);
  group.add(backDome);

  const addBackLocks = (count, rTop, rBot, len, yPos, zShift = -0.03, spread = Math.PI * 0.9, flare = 0.1) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const ang = Math.PI - spread / 2 + t * spread;
      const x = Math.sin(ang) * 0.18;
      const z = Math.cos(ang) * 0.17 + zShift;
      const lock = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 5), hairMat);
      lock.position.set(x, yPos, z);
      lock.rotation.x = flare;
      lock.rotation.z = -Math.sin(ang) * 0.12;
      lock.castShadow = true;
      group.add(lock);
    }
  };

  if (hairStyle === "hush_cut") {
    // 層次鎖骨剪：切面層次髮束 + 臉頰修飾側髮 + 空氣瀏海
    addBackLocks(7, 0.055, 0.032, 0.34, -0.14, -0.02, Math.PI * 0.92, 0.14);
    for (const side of [-1, 1]) {
      const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.022, 0.26, 5), hairMat);
      lock.position.set(side * 0.18, -0.08, 0.055);
      lock.rotation.z = side * 0.14;
      group.add(lock);
    }
    for (let i = -2; i <= 2; i++) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 4), hairMat);
      bang.position.set(i * 0.048, 0.12 - Math.abs(i) * 0.008, 0.18 - Math.abs(i) * 0.018);
      bang.rotation.x = Math.PI * 0.85;
      bang.rotation.z = -i * 0.1;
      group.add(bang);
    }
  } else if (hairStyle === "butterfly_cut") {
    // 蝴蝶層次長髮：豐盈多層切面長髮 + 八字瀏海
    addBackLocks(8, 0.06, 0.036, 0.48, -0.2, -0.02, Math.PI * 0.96, 0.18);
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.028, 0.34, 5), hairMat);
      wing.position.set(side * 0.205, -0.12, 0.04);
      wing.rotation.z = -side * 0.22;
      group.add(wing);
      const curtain = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.13, 4), hairMat);
      curtain.position.set(side * 0.085, 0.12, 0.175);
      curtain.rotation.x = Math.PI * 0.86;
      curtain.rotation.z = side * 0.42;
      group.add(curtain);
    }
  } else if (hairStyle === "french_bob") {
    // 法式慵懶鮑伯
    addBackLocks(7, 0.058, 0.045, 0.22, -0.07, -0.015, Math.PI * 0.96, 0.08);
    for (const side of [-1, 1]) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.072, 0), hairMat);
      puff.scale.set(0.85, 1.35, 0.95);
      puff.position.set(side * 0.185, -0.05, 0.035);
      group.add(puff);
    }
    const bangs = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.18, 5), hairMat);
    bangs.rotation.z = Math.PI / 2;
    bangs.position.set(0, 0.13, 0.175);
    group.add(bangs);
  } else if (hairStyle === "high_bun") {
    // 俐落高丸子頭
    const bun = new THREE.Mesh(new THREE.DodecahedronGeometry(0.115, 0), hairMat);
    bun.position.set(0, 0.26, -0.05);
    bun.castShadow = true;
    group.add(bun);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.018, 5, 10), lpMat("#e85d5d", 0.5));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.195, -0.045);
    group.add(band);
    for (const side of [-1, 1]) {
      const wisp = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.1, 4), hairMat);
      wisp.position.set(side * 0.17, 0.0, 0.08);
      wisp.rotation.x = Math.PI;
      group.add(wisp);
    }
  } else if (hairStyle === "sleek_bob") {
    // 一刀切短髮
    addBackLocks(8, 0.055, 0.055, 0.24, -0.08, -0.015, Math.PI * 0.98, 0.02);
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.095), hairMat);
      cheek.position.set(side * 0.185, -0.06, 0.035);
      group.add(cheek);
    }
    const straightBangs = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.055), hairMat);
    straightBangs.position.set(0, 0.135, 0.18);
    straightBangs.rotation.x = -0.22;
    group.add(straightBangs);
  } else if (hairStyle === "textured_fringe") {
    // 韓系微分碎蓋（俐落塊面髮簇）
    const topPuff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), hairMat);
    topPuff.scale.set(1.06, 0.62, 1.05);
    topPuff.position.set(0, 0.125, -0.005);
    group.add(topPuff);
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.12, 4), hairMat);
      spike.position.set(i * 0.05, 0.125 - Math.abs(i) * 0.006, 0.185 - Math.abs(i) * 0.018);
      spike.rotation.x = Math.PI * 0.84;
      spike.rotation.z = -i * 0.14;
      group.add(spike);
    }
  } else if (hairStyle === "comma_curtain") {
    // 逗號中分瀏海
    const topVol = new THREE.Mesh(new THREE.DodecahedronGeometry(0.195, 0), hairMat);
    topVol.scale.set(1.06, 0.58, 1.02);
    topVol.position.set(0, 0.125, -0.01);
    group.add(topVol);
    for (const side of [-1, 1]) {
      const comma = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.13, 4), hairMat);
      comma.position.set(side * 0.07, 0.13, 0.18);
      comma.rotation.x = Math.PI * 0.84;
      comma.rotation.z = side * 0.45;
      group.add(comma);
    }
  } else if (hairStyle === "soft_mullet") {
    // 潮流輕狼尾
    const topVol = new THREE.Mesh(new THREE.DodecahedronGeometry(0.195, 0), hairMat);
    topVol.scale.set(1.06, 0.6, 1.02);
    topVol.position.set(0, 0.12, -0.005);
    group.add(topVol);
    addBackLocks(5, 0.048, 0.025, 0.24, -0.14, -0.035, Math.PI * 0.74, 0.3);
    for (let i = -1; i <= 1; i++) {
      const bang = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.1, 4), hairMat);
      bang.position.set(i * 0.055, 0.135, 0.18 - Math.abs(i) * 0.01);
      bang.rotation.x = Math.PI * 0.85;
      group.add(bang);
    }
  } else {
    // crop_fade 美式漸層短寸
    const topCrop = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.195, 0.09, 8), hairMat);
    topCrop.position.set(0, 0.17, -0.005);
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

  // 4. 頸部與 6 頭身比例立體頭部（r ~ 0.195，非大圓頭）
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(isFemale ? 0.058 : 0.074, isFemale ? 0.072 : 0.09, 0.15, 7), skinMat);
  neck.position.y = 1.68;
  bodyPivot.add(neck);

  const headGroup = new THREE.Group();
  headGroup.position.y = 1.91;
  bodyPivot.add(headGroup);

  // 雕塑感低面數臉型（略長橢圓，女生柔和尖下巴、男生俐落方正下頷）
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.195, 10, 8), skinMat);
  cranium.scale.set(isFemale ? 0.9 : 0.96, 1.06, 0.96);
  cranium.castShadow = true;
  headGroup.add(cranium);

  if (isFemale) {
    // 柔和尖下巴切面
    const chin = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.13, 6), skinMat);
    chin.rotation.x = Math.PI;
    chin.position.set(0, -0.145, 0.045);
    headGroup.add(chin);
  } else {
    // 男生俐落方下頷
    const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.1, 0.16), skinMat);
    jaw.position.set(0, -0.135, 0.05);
    headGroup.add(jaw);
  }

  // 雙耳
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.DodecahedronGeometry(0.042, 0), skinMat);
    ear.scale.set(0.55, 1.0, 0.8);
    ear.position.set(side * (isFemale ? 0.18 : 0.19), -0.01, 0.005);
    headGroup.add(ear);
  }

  // 五官（比例對齊 6 頭身小臉）
  const eyeTex = getEyeTexture(isFemale);
  const eyePlaneMat = new THREE.MeshBasicMaterial({ map: eyeTex, transparent: true });
  const browMat = lpMat(hairHex, 0.6);

  for (const side of [-1, 1]) {
    const eyeW = isFemale ? 0.075 : 0.068;
    const eyeH = isFemale ? 0.072 : 0.055;
    const eyeMesh = new THREE.Mesh(new THREE.PlaneGeometry(eyeW, eyeH), eyePlaneMat);
    eyeMesh.position.set(side * 0.068, 0.005, 0.182);
    eyeMesh.rotation.y = side * 0.22;
    if (side < 0) eyeMesh.scale.x = -1;
    headGroup.add(eyeMesh);

    const brow = new THREE.Mesh(
      new THREE.BoxGeometry(isFemale ? 0.058 : 0.068, isFemale ? 0.012 : 0.018, 0.015),
      browMat
    );
    brow.rotation.z = -side * (isFemale ? 0.12 : 0.05);
    brow.position.set(side * 0.068, 0.055, 0.184);
    headGroup.add(brow);
  }

  // 立體鼻樑
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.045, 4), skinMat);
  nose.rotation.x = Math.PI * 0.42;
  nose.position.set(0, -0.025, 0.195);
  headGroup.add(nose);

  // 嘴型
  const lipMat = lpMat(isFemale ? "#d86c74" : "#9e6559", 0.5);
  const mouth = new THREE.Mesh(new THREE.BoxGeometry(isFemale ? 0.055 : 0.065, isFemale ? 0.016 : 0.012, 0.015), lipMat);
  mouth.position.set(0, -0.085, 0.182);
  headGroup.add(mouth);

  headGroup.add(buildHair(cfg.hairStyle, hairHex));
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
