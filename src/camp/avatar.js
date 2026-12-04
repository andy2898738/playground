import * as THREE from "three";
import { SKIN_TONES, HAIR_COLORS, OUTFIT_SLOTS, DEFAULT_AVATAR } from "./data.js";

function findColor(list, id, fallback) {
  const item = list.find((x) => x.id === id);
  return item ? item.hex || item.color : fallback;
}

function findItem(slot, id) {
  const arr = OUTFIT_SLOTS[slot] || [];
  return arr.find((x) => x.id === id) || arr[0];
}

function mat(color, roughness = 0.72, metalness = 0.06) {
  return new THREE.MeshStandardMaterial({
    color: new THREE.Color(color),
    roughness,
    metalness
  });
}

function buildHair(hairStyle, hairHex) {
  const group = new THREE.Group();
  const hairMat = mat(hairHex, 0.56, 0.08);
  const hairMatDouble = new THREE.MeshStandardMaterial({
    color: new THREE.Color(hairHex),
    roughness: 0.56,
    metalness: 0.08,
    side: THREE.DoubleSide
  });

  // 1. 頭頂髮冠（略往後傾，自然露出額頭與五官，絕不遮擋眼睛）
  const crown = new THREE.Mesh(
    new THREE.SphereGeometry(0.415, 22, 16, 0, Math.PI * 2, 0, Math.PI * 0.48),
    hairMat
  );
  crown.position.set(0, 0.035, -0.025);
  crown.rotation.x = -0.26;
  crown.castShadow = true;
  group.add(crown);

  // 2. 後腦勺包覆層（嚴格只包覆後方 -Z，正面臉部 100% 乾淨無穿模）
  const backDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.408, 20, 14, Math.PI * 0.06, Math.PI * 0.88, Math.PI * 0.2, Math.PI * 0.65),
    hairMatDouble
  );
  backDome.rotation.y = Math.PI; // 將 +Z 圓弧旋轉 180° 對準 -Z 後腦勺
  backDome.position.set(0, 0.0, -0.015);
  group.add(backDome);

  // 工具函式：在後方半圓排布立體髮束（絕不擋臉）
  const addBackStrands = (count, radius, len, yPos, zShift = -0.06, spread = Math.PI * 0.88, flare = 0.08) => {
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0.5 : i / (count - 1);
      const ang = Math.PI - spread / 2 + t * spread; // 以 Math.PI (-Z) 為中心
      const x = Math.sin(ang) * 0.36;
      const z = Math.cos(ang) * 0.34 + zShift;
      const strand = new THREE.Mesh(new THREE.CapsuleGeometry(radius, len, 6, 10), hairMat);
      strand.position.set(x, yPos, z);
      strand.rotation.x = flare;
      strand.rotation.z = -Math.sin(ang) * 0.08;
      strand.castShadow = true;
      group.add(strand);
    }
  };

  if (hairStyle === "hush_cut") {
    // 層次鎖骨剪：輕盈鎖骨後髮 + 臉頰修飾側髮 + 自然空氣瀏海
    addBackStrands(7, 0.115, 0.42, -0.22, -0.04, Math.PI * 0.92, 0.12);
    for (const side of [-1, 1]) {
      const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.32, 6, 10), hairMat);
      lock.position.set(side * 0.36, -0.14, 0.11);
      lock.rotation.z = side * 0.12;
      group.add(lock);
    }
    for (let i = -2; i <= 2; i++) {
      const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.11, 5, 8), hairMat);
      bang.position.set(i * 0.095, 0.23 - Math.abs(i) * 0.015, 0.365 - Math.abs(i) * 0.032);
      bang.rotation.x = -0.35;
      bang.rotation.z = -i * 0.08;
      group.add(bang);
    }
  } else if (hairStyle === "butterfly_cut") {
    // 蝴蝶層次長髮：豐盈波浪長後髮 + 兩側微外翻層次 + 八字瀏海
    addBackStrands(8, 0.125, 0.66, -0.34, -0.05, Math.PI * 0.95, 0.16);
    for (const side of [-1, 1]) {
      const upperWave = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.24, 6, 10), hairMat);
      upperWave.position.set(side * 0.39, -0.04, 0.08);
      upperWave.rotation.z = -side * 0.22;
      group.add(upperWave);
      const lowerWave = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.42, 6, 10), hairMat);
      lowerWave.position.set(side * 0.42, -0.32, 0.02);
      lowerWave.rotation.z = -side * 0.14;
      group.add(lowerWave);
      // 八字瀏海
      const curtain = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.16, 6, 8), hairMat);
      curtain.position.set(side * 0.16, 0.23, 0.35);
      curtain.rotation.z = side * 0.48;
      curtain.rotation.x = -0.25;
      group.add(curtain);
    }
  } else if (hairStyle === "french_bob") {
    // 法式慵懶鮑伯：耳下蓬鬆微捲短髮 + 蓬鬆法式瀏海
    addBackStrands(7, 0.12, 0.26, -0.12, -0.03, Math.PI * 0.96, 0.06);
    for (const side of [-1, 1]) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), hairMat);
      puff.scale.set(0.85, 1.35, 0.95);
      puff.position.set(side * 0.37, -0.1, 0.08);
      group.add(puff);
    }
    const bangs = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.32, 6, 10), hairMat);
    bangs.rotation.z = Math.PI / 2;
    bangs.position.set(0, 0.245, 0.345);
    group.add(bangs);
  } else if (hairStyle === "high_bun") {
    // 俐落高丸子頭 + 可愛髮圈 + 兩側碎髮
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), hairMat);
    bun.position.set(0, 0.49, -0.08);
    bun.castShadow = true;
    group.add(bun);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.032, 8, 16), mat("#f26b6b", 0.5));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.38, -0.07);
    group.add(band);
    for (const side of [-1, 1]) {
      const wisp = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.16, 5, 8), hairMat);
      wisp.position.set(side * 0.34, 0.0, 0.16);
      wisp.rotation.z = side * 0.1;
      group.add(wisp);
    }
  } else if (hairStyle === "sleek_bob") {
    // 一刀切短髮：整齊俐落耳下直髮 + 齊瀏海（正面絕不擋臉）
    addBackStrands(8, 0.11, 0.32, -0.15, -0.03, Math.PI * 0.98, 0.02);
    for (const side of [-1, 1]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.36, 0.18), hairMat);
      cheek.position.set(side * 0.37, -0.12, 0.07);
      group.add(cheek);
    }
    const straightBangs = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 0.1), hairMat);
    straightBangs.position.set(0, 0.245, 0.355);
    straightBangs.rotation.x = -0.25;
    group.add(straightBangs);
  } else if (hairStyle === "textured_fringe") {
    // 韓系微分碎蓋：頂部微蓬鬆 + 前額立體碎瀏海
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.39, 16, 12), hairMat);
    puff.scale.set(1.04, 0.62, 1.02);
    puff.position.set(0, 0.22, -0.01);
    group.add(puff);
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.18, 7), hairMat);
      spike.position.set(i * 0.095, 0.22 - Math.abs(i) * 0.01, 0.37 - Math.abs(i) * 0.035);
      spike.rotation.x = Math.PI * 0.85;
      spike.rotation.z = -i * 0.12;
      group.add(spike);
    }
  } else if (hairStyle === "comma_curtain") {
    // 逗號中分瀏海：兩側微彎弧度中分
    const topVol = new THREE.Mesh(new THREE.SphereGeometry(0.38, 16, 12), hairMat);
    topVol.scale.set(1.04, 0.6, 1.0);
    topVol.position.set(0, 0.22, -0.02);
    group.add(topVol);
    for (const side of [-1, 1]) {
      const comma = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.045, 8, 14, Math.PI * 1.05), hairMat);
      comma.position.set(side * 0.13, 0.23, 0.355);
      comma.rotation.z = side > 0 ? -0.35 : Math.PI + 0.35;
      group.add(comma);
    }
  } else if (hairStyle === "soft_mullet") {
    // 潮流輕狼尾：前短後長微翹狼尾
    const topVol = new THREE.Mesh(new THREE.SphereGeometry(0.39, 16, 12), hairMat);
    topVol.scale.set(1.04, 0.62, 1.02);
    topVol.position.set(0, 0.21, -0.01);
    group.add(topVol);
    addBackStrands(5, 0.09, 0.32, -0.24, -0.06, Math.PI * 0.72, 0.28);
    for (let i = -1; i <= 1; i++) {
      const bang = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.1, 5, 8), hairMat);
      bang.position.set(i * 0.11, 0.24, 0.355 - Math.abs(i) * 0.02);
      bang.rotation.x = -0.3;
      group.add(bang);
    }
  } else {
    // crop_fade 美式漸層短寸
    const topCrop = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.15, 18), hairMat);
    topCrop.position.set(0, 0.31, -0.01);
    group.add(topCrop);
  }

  return group;
}

function buildHat(hatItem) {
  const group = new THREE.Group();
  if (!hatItem || !hatItem.color) return group;

  if (hatItem.id === "hat_straw") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.72, 0.05, 22), mat(hatItem.color, 0.85));
    brim.position.y = 0.32;
    group.add(brim);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.26, 18), mat(hatItem.color, 0.85));
    dome.position.y = 0.45;
    group.add(dome);
    const ribbon = new THREE.Mesh(new THREE.CylinderGeometry(0.415, 0.425, 0.07, 18), mat(hatItem.accent || "#b84339", 0.6));
    ribbon.position.y = 0.37;
    group.add(ribbon);
  } else if (hatItem.id === "hat_beanie") {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.43, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(hatItem.color, 0.9));
    dome.position.y = 0.1;
    group.add(dome);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.075, 10, 20), mat(hatItem.color, 0.92));
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = 0.19;
    group.add(cuff);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), mat("#f5efe6", 0.9));
    pom.position.y = 0.56;
    group.add(pom);
  } else if (hatItem.id === "hat_explorer") {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.64, 0.045, 20), mat(hatItem.color, 0.8));
    brim.position.y = 0.31;
    group.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.28, 16), mat(hatItem.color, 0.8));
    crown.position.y = 0.45;
    group.add(crown);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.415, 0.425, 0.06, 16), mat(hatItem.accent || "#e5b85c", 0.5, 0.2));
    band.position.y = 0.36;
    group.add(band);
  } else if (hatItem.id === "hat_crown") {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.14, 8), mat(hatItem.color, 0.25, 0.78));
    base.position.y = 0.48;
    group.add(base);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.14, 5), mat(hatItem.color, 0.25, 0.78));
      spike.position.set(Math.cos(a) * 0.2, 0.58, Math.sin(a) * 0.2);
      group.add(spike);
    }
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.05), mat(hatItem.accent || "#ef4444", 0.15, 0.2));
    gem.position.set(0, 0.5, 0.23);
    group.add(gem);
  }

  return group;
}

function buildBackAccessory(backItem) {
  const group = new THREE.Group();
  if (!backItem || !backItem.color) return group;

  if (backItem.id === "back_cape_sunset") {
    const cape = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.74, 0.06), mat(backItem.color, 0.78));
    cape.position.set(0, -0.06, -0.26);
    cape.rotation.x = 0.18;
    cape.castShadow = true;
    group.add(cape);
    const trim = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.07, 0.07), mat(backItem.accent || "#f7c873", 0.5));
    trim.position.set(0, -0.4, -0.32);
    trim.rotation.x = 0.18;
    group.add(trim);
  } else {
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 0.22), mat(backItem.color, 0.8));
    pack.position.set(0, 0.03, -0.29);
    pack.castShadow = true;
    group.add(pack);
    const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.08), mat(backItem.accent || "#d4b483", 0.75));
    pocket.position.set(0, -0.07, -0.4);
    group.add(pocket);
    const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.44, 12), mat(backItem.accent || "#d4b483", 0.85));
    roll.rotation.z = Math.PI / 2;
    roll.position.set(0, 0.3, -0.28);
    group.add(roll);
  }
  return group;
}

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

  const skinMat = mat(skinHex, 0.7);
  const topMat = mat(topItem.color, 0.74);
  const topAccentMat = mat(topItem.accent || "#ffffff", 0.65);
  const botMat = mat(botItem.color, 0.8);
  const shoeMat = mat(shoeItem.color, 0.65);

  const root = new THREE.Group();
  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  // 腳下柔和陰影圓盤
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.52, 20),
    new THREE.MeshBasicMaterial({ color: 0x101820, transparent: true, opacity: 0.28, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.02;
  root.add(shadow);

  // 軀幹
  const torsoW = isFemale ? 0.48 : 0.56;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(torsoW * 0.48, torsoW * 0.56, 0.62, 14), topMat);
  torso.position.y = 0.94;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // 衣領／胸前點綴
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(torsoW * 0.34, torsoW * 0.44, 0.12, 14), topAccentMat);
  collar.position.y = 1.24;
  bodyPivot.add(collar);

  // 若為裙裝則加百褶裙擺
  if (botItem.id === "bot_skirt_cream") {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.42, 0.34, 16), botMat);
    skirt.position.y = 0.58;
    skirt.castShadow = true;
    bodyPivot.add(skirt);
  } else {
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(torsoW * 0.54, torsoW * 0.5, 0.2, 14), botMat);
    pelvis.position.y = 0.58;
    bodyPivot.add(pelvis);
  }

  // 背飾
  const backAcc = buildBackAccessory(backItem);
  backAcc.position.y = 0.94;
  bodyPivot.add(backAcc);

  // 頸部連接
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.2, 12), skinMat);
  neck.position.y = 1.3;
  bodyPivot.add(neck);

  // 頭部組件
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.62;
  bodyPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 24, 20), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  // 雙耳
  for (const side of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), skinMat);
    ear.scale.set(0.65, 1.0, 0.85);
    ear.position.set(side * 0.375, -0.02, 0.01);
    headGroup.add(ear);
  }

  // 五官：眉毛、眼睛、鼻子、腮紅、微笑
  const eyeMat = mat("#1b1e28", 0.2, 0.1);
  const browMat = mat(hairHex, 0.6);
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const side of [-1, 1]) {
    // 眉毛
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.016, 0.075, 4, 6), browMat);
    brow.rotation.z = Math.PI / 2 - side * 0.08;
    brow.position.set(side * 0.135, 0.105, 0.362);
    headGroup.add(brow);

    // 眼睛
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), eyeMat);
    eye.scale.set(0.95, 1.15, 0.55);
    eye.position.set(side * 0.135, 0.01, 0.362);
    headGroup.add(eye);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), shineMat);
    shine.position.set(side * 0.15, 0.035, 0.392);
    headGroup.add(shine);

    // 腮紅（貼在球面外側半徑 0.396，不與臉頰產生 z-fighting 破圖）
    const blush = new THREE.Mesh(
      new THREE.SphereGeometry(0.05, 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xf48c8c, transparent: true, opacity: 0.42 })
    );
    blush.scale.set(1.2, 0.72, 0.25);
    blush.position.set(side * 0.21, -0.06, 0.33);
    blush.rotation.y = side * 0.55;
    headGroup.add(blush);
  }

  // 小巧鼻子
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), skinMat);
  nose.position.set(0, -0.035, 0.392);
  headGroup.add(nose);

  // 微笑
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.013, 6, 12, Math.PI), mat("#a3554b", 0.5));
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.1, 0.372);
  headGroup.add(smile);

  // 2026 髮型與頭飾
  headGroup.add(buildHair(cfg.hairStyle, hairHex));
  headGroup.add(buildHat(hatItem));

  // 手臂（可擺動）
  const armOffsetX = torsoW * 0.56 + 0.08;
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * armOffsetX, 1.18, 0);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.18, 6, 10), topMat);
    sleeve.position.y = -0.14;
    sleeve.castShadow = true;
    pivot.add(sleeve);
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.22, 6, 10), skinMat);
    forearm.position.y = -0.35;
    forearm.castShadow = true;
    pivot.add(forearm);
    return pivot;
  }
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyPivot.add(leftArm, rightArm);

  // 腿部（可擺動）
  function makeLeg(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.14, 0.52, 0);
    const isShorts = botItem.id === "bot_shorts_khaki" || botItem.id === "bot_skirt_cream";
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.2, 6, 10), botMat);
    upper.position.y = -0.15;
    upper.castShadow = true;
    pivot.add(upper);
    const lower = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.2, 6, 10), isShorts ? skinMat : botMat);
    lower.position.y = -0.34;
    pivot.add(lower);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.13, 0.28), shoeMat);
    shoe.position.set(0, -0.45, 0.04);
    shoe.castShadow = true;
    pivot.add(shoe);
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
    rig.headGroup.rotation.z = Math.sin(rig.walkPhase) * 0.04;
  } else {
    rig.leftLeg.rotation.x *= 0.82;
    rig.rightLeg.rotation.x *= 0.82;
    rig.leftArm.rotation.x *= 0.82;
    rig.rightArm.rotation.x *= 0.82;
    rig.bodyPivot.position.y = Math.sin(elapsed * 2.4) * 0.025;
    rig.headGroup.rotation.z = Math.sin(elapsed * 1.3) * 0.02;
  }
}
