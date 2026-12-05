import * as THREE from "three";
import { SKIN_TONES, HAIR_COLORS, OUTFIT_SLOTS, DEFAULT_AVATAR } from "./data.js";

function findColor(list, id, fallback) {
  const item = list.find((x) => x.id === id);
  return item ? item.hex || item.color : fallback;
}

function findItem(slot, id) {
  const arr = OUTFIT_SLOTS[slot] || [];
  return arr.find((x) => x.id === id) || arr[0] || { id: "default", color: "#64748b" };
}

// 與大廳 src/island-world.js 完全一致的 Low-Poly flatShading 材質
function mat(color, roughness = 0.78, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness,
    flatShading: true,
    ...extra
  });
}

// 精簡可愛雙髮型：男生「韓式微分碎蓋」、女生「片狀大波浪長髮」
function buildHair(hairStyle, hairHex) {
  const group = new THREE.Group();
  const hairMat = mat(hairHex, 0.65, 0.08);
  const hairDouble = mat(hairHex, 0.65, 0.08, { side: THREE.DoubleSide });

  // 頂部髮帽（微後傾，完整露出可愛臉蛋）
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.248, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.48),
    hairMat
  );
  cap.position.set(0, 0.03, -0.015);
  cap.rotation.x = -0.24;
  cap.castShadow = true;
  group.add(cap);

  // 後腦勺包覆片
  const backCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.245, 12, 8, Math.PI * 0.14, Math.PI * 0.72, Math.PI * 0.16, Math.PI * 0.68),
    hairDouble
  );
  backCap.rotation.y = Math.PI;
  backCap.position.set(0, 0.005, -0.012);
  group.add(backCap);

  if (hairStyle === "long_wavy") {
    // 女生大波浪長髮（片狀即可：雙層弧形波浪髮片＋兩側波浪片）
    const waveBack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.23, 0.31, 0.54, 10, 2, false, Math.PI * 0.52, Math.PI * 0.96),
      hairDouble
    );
    waveBack.position.set(0, -0.22, -0.045);
    waveBack.rotation.x = 0.18;
    waveBack.castShadow = true;
    group.add(waveBack);

    // 第二層微外翻波浪片
    const waveTier2 = new THREE.Mesh(
      new THREE.CylinderGeometry(0.245, 0.29, 0.26, 10, 1, false, Math.PI * 0.45, Math.PI * 1.1),
      hairDouble
    );
    waveTier2.position.set(0, -0.08, -0.03);
    waveTier2.rotation.x = 0.12;
    group.add(waveTier2);

    // 兩側波浪片修飾臉頰（不遮擋眼睛）
    for (const side of [-1, 1]) {
      const sideWave = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.36, 0.12), hairMat);
      sideWave.position.set(side * 0.225, -0.14, 0.055);
      sideWave.rotation.z = side * 0.16;
      group.add(sideWave);
    }

    // 輕盈八字分線瀏海
    for (const side of [-1, 1]) {
      const curtain = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.06, 0.055), hairMat);
      curtain.position.set(side * 0.105, 0.155, 0.195);
      curtain.rotation.z = side * 0.32;
      curtain.rotation.y = side * 0.35;
      group.add(curtain);
    }
  } else {
    // 男生韓式微分碎蓋：蓬鬆微厚頂蓋＋高位微碎瀏海（露出雙眼）
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.255, 0), hairMat);
    puff.scale.set(1.02, 0.72, 1.06);
    puff.position.set(0, 0.1, -0.01);
    puff.castShadow = true;
    group.add(puff);

    for (let i = -2; i <= 2; i++) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.1, 4), hairMat);
      tip.position.set(i * 0.055, 0.155 - Math.abs(i) * 0.008, 0.215 - Math.abs(i) * 0.018);
      tip.rotation.x = Math.PI * 0.8;
      tip.rotation.z = -i * 0.14;
      group.add(tip);
    }
  }

  return group;
}

function buildHat(hatItem) {
  const group = new THREE.Group();
  if (!hatItem || !hatItem.color) return group;

  if (hatItem.id === "hat_straw") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.035, 12), mat(hatItem.color, 0.85));
    brim.position.y = 0.2;
    group.add(brim);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.16, 10), mat(hatItem.color, 0.85));
    dome.position.y = 0.28;
    group.add(dome);
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.262, 0.045, 10), mat(hatItem.accent || "#b84339", 0.6));
    ribbon.position.y = 0.23;
    group.add(ribbon);
  } else if (hatItem.id === "hat_beanie") {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.265, 10, 7, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(hatItem.color, 0.9));
    dome.position.y = 0.07;
    group.add(dome);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.046, 6, 12), mat(hatItem.color, 0.9));
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = 0.13;
    group.add(cuff);
    const pom = new THREE.Mesh(new THREE.DodecahedronGeometry(0.07, 0), mat("#f5efe6", 0.9));
    pom.position.y = 0.35;
    group.add(pom);
  } else if (hatItem.id === "hat_explorer") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.41, 0.03, 12), mat(hatItem.color, 0.8));
    brim.position.y = 0.195;
    group.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.25, 0.18, 10), mat(hatItem.color, 0.8));
    crown.position.y = 0.285;
    group.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.248, 0.255, 0.04, 10), mat(hatItem.accent || "#fbbf24", 0.4, 0.4));
    band.position.y = 0.225;
    group.add(band);
  } else if (hatItem.id === "hat_crown") {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.135, 0.09, 7), mat(hatItem.color, 0.25, 0.78));
    base.position.y = 0.3;
    group.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.09, 4), mat(hatItem.color, 0.25, 0.78));
      spike.position.set(Math.cos(a) * 0.125, 0.36, Math.sin(a) * 0.125);
      group.add(spike);
    }
  }
  return group;
}

function buildBackAccessory(backItem) {
  const group = new THREE.Group();
  if (!backItem || !backItem.color) return group;

  if (backItem.id === "back_cape_sunset") {
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.48, 0.04), mat(backItem.color, 0.78));
    cape.position.set(0, -0.04, -0.17);
    cape.rotation.x = 0.18;
    cape.castShadow = true;
    group.add(cape);
  } else {
    const isTech = backItem.id === "back_pack_tech";
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.15), mat(backItem.color, 0.78));
    pack.position.set(0, 0.02, -0.19);
    pack.castShadow = true;
    group.add(pack);
    const acc = mat(backItem.accent || "#d4b483", 0.5, 0.2, isTech ? { emissive: new THREE.Color("#2dd4bf"), emissiveIntensity: 0.45 } : {});
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.12, 0.06), acc);
    pocket.position.set(0, -0.05, -0.27);
    group.add(pocket);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 8), mat(backItem.accent || "#d4b483", 0.82));
    roll.rotation.z = Math.PI / 2;
    roll.position.set(0, 0.2, -0.18);
    group.add(roll);
  }
  return group;
}

// ==========================================
// 小小隻微縮 Q 版 3D 角色（身高約 1.25，完美融入大廳微縮島嶼風格）
// ==========================================
export function buildCharacterRig(rawConfig = {}) {
  const cfg = { ...DEFAULT_AVATAR, ...rawConfig };
  const isFemale = cfg.gender === "female";

  const skinMat = mat(findColor(SKIN_TONES, cfg.skin, "#e8b48a"), 0.72);
  const hairHex = findColor(HAIR_COLORS, cfg.hairColor, "#4a3123");
  const topItem = findItem("top", cfg.top);
  const botItem = findItem("bottom", cfg.bottom);
  const shoeItem = findItem("shoes", cfg.shoes);
  const hatItem = findItem("hat", cfg.hat);
  const backItem = findItem("back", cfg.back);

  const topMat = mat(topItem.color, 0.74);
  const topAccentMat = mat(topItem.accent || "#ffffff", 0.65);
  const botMat = mat(botItem.color, 0.8);
  const shoeMat = mat(shoeItem.color, 0.65);

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // 腳下柔和陰影圓盤
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.32, 16),
    new THREE.MeshBasicMaterial({ color: 0x0b192c, transparent: true, opacity: 0.32, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.015;
  root.add(shadow);

  // 軀幹（小小隻微縮比例：女生略收腰，男生略寬肩）
  const topR = isFemale ? 0.145 : 0.18;
  const botR = isFemale ? 0.17 : 0.175;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(topR, botR, 0.38, 8), topMat);
  torso.position.y = 0.56;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // 衣領／服裝點綴
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(topR * 0.72, topR * 0.92, 0.08, 8), topAccentMat);
  collar.position.y = 0.75;
  bodyPivot.add(collar);

  if (topItem.id === "top_vest_olive") {
    for (const sx of [-0.075, 0.075]) {
      const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 0.03), topAccentMat);
      pocket.position.set(sx, 0.54, 0.155);
      bodyPivot.add(pocket);
    }
  } else if (topItem.id === "top_hoodie_sky") {
    const hood = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.04, 5, 10), topMat);
    hood.rotation.x = Math.PI / 2 - 0.3;
    hood.position.set(0, 0.74, -0.05);
    bodyPivot.add(hood);
  }

  // 下裝／百褶裙
  if (botItem.id === "bot_skirt_cream") {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.26, 0.22, 10), botMat);
    skirt.position.y = 0.34;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
  } else {
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(botR, botR * 0.95, 0.14, 8), botMat);
    pelvis.position.y = 0.34;
    bodyPivot.add(pelvis);
  }

  // 背飾
  const backAcc = buildBackAccessory(backItem);
  backAcc.position.y = 0.56;
  bodyPivot.add(backAcc);

  // 頭部組件（可愛微縮 Q 版比例，乾淨五官）
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.98;
  bodyPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.235, 12, 10), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  const eyeMat = mat("#1b1e28", 0.2, 0.1);
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), eyeMat);
    eye.scale.set(0.95, 1.15, 0.55);
    eye.position.set(side * 0.085, 0.01, 0.215);
    headGroup.add(eye);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), shineMat);
    shine.position.set(side * 0.092, 0.025, 0.232);
    headGroup.add(shine);

    if (isFemale) {
      const blush = new THREE.Mesh(
        new THREE.SphereGeometry(0.03, 6, 6),
        new THREE.MeshBasicMaterial({ color: 0xf48c94, transparent: true, opacity: 0.45 })
      );
      blush.scale.set(1.2, 0.7, 0.25);
      blush.position.set(side * 0.13, -0.04, 0.195);
      blush.rotation.y = side * 0.5;
      headGroup.add(blush);
    }
  }

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 5, 10, Math.PI), mat("#a3554b", 0.5));
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.055, 0.222);
  headGroup.add(smile);

  headGroup.add(buildHair(cfg.hairStyle, hairHex));
  headGroup.add(buildHat(hatItem));

  // 小手臂
  const armOffsetX = topR + 0.055;
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * armOffsetX, 0.7, 0);
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.14, 7), topMat);
    sleeve.position.y = -0.07;
    sleeve.castShadow = true;
    pivot.add(sleeve);
    const hand = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.04, 0.15, 7), skinMat);
    hand.position.y = -0.2;
    pivot.add(hand);
    return pivot;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyPivot.add(leftArm, rightArm);

  // 小短腿與鞋子
  const isShorts = botItem.id === "bot_shorts_khaki" || botItem.id === "bot_skirt_cream";
  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.085, 0.3, 0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.052, 0.13, 7), botMat);
    upper.position.y = -0.065;
    pivot.add(upper);
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.12, 7), isShorts ? skinMat : botMat);
    lower.position.y = -0.18;
    pivot.add(lower);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.17), shoeMat);
    shoe.position.set(0, -0.26, 0.025);
    shoe.castShadow = true;
    pivot.add(shoe);
    return pivot;
  }
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyPivot.add(leftLeg, rightLeg);

  return { root, bodyPivot, headGroup, leftArm, rightArm, leftLeg, rightLeg, walkPhase: 0 };
}

export function updateCharacterRig(rig, dt, speed, elapsed) {
  if (!rig) return;
  if (speed > 0.1) {
    rig.walkPhase += dt * Math.min(14, 7 + speed * 1.6);
    const swing = Math.sin(rig.walkPhase) * 0.65;
    rig.leftLeg.rotation.x = swing;
    rig.rightLeg.rotation.x = -swing;
    rig.leftArm.rotation.x = -swing * 0.8;
    rig.rightArm.rotation.x = swing * 0.8;
    rig.bodyPivot.position.y = Math.abs(Math.sin(rig.walkPhase)) * 0.055;
    rig.headGroup.rotation.z = Math.sin(rig.walkPhase) * 0.035;
  } else {
    rig.leftLeg.rotation.x *= 0.82;
    rig.rightLeg.rotation.x *= 0.82;
    rig.leftArm.rotation.x *= 0.82;
    rig.rightArm.rotation.x *= 0.82;
    rig.bodyPivot.position.y = Math.sin(elapsed * 2.6) * 0.015;
    rig.headGroup.rotation.z = Math.sin(elapsed * 1.4) * 0.018;
  }
}
