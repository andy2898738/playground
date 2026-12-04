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
  const hairMat = mat(hairHex, 0.58, 0.08);

  // 基礎頭頂髮帽
  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(0.415, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.62),
    hairMat
  );
  cap.position.y = 0.03;
  cap.castShadow = true;
  group.add(cap);

  if (hairStyle === "hush_cut") {
    // 層次鎖骨剪：自然空氣瀏海 + 兩側輕盈層次髮束 + 鎖骨長後髮
    const back = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.43, 0.52, 16, 1, false, Math.PI * 0.6, Math.PI * 1.8), hairMat);
    back.position.set(0, -0.18, -0.04);
    group.add(back);
    for (const side of [-1, 1]) {
      const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 6, 10), hairMat);
      lock.position.set(side * 0.35, -0.15, 0.14);
      lock.rotation.z = side * 0.14;
      group.add(lock);
    }
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.14, 0.12), hairMat);
    bangs.position.set(0, 0.2, 0.36);
    bangs.rotation.x = -0.22;
    group.add(bangs);
  } else if (hairStyle === "butterfly_cut") {
    // 蝴蝶層次長髮：波浪外翻兩側 + 豐盈長後髮
    const longBack = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.78, 16), hairMat);
    longBack.position.set(0, -0.32, -0.1);
    group.add(longBack);
    for (const side of [-1, 1]) {
      const wingTop = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), hairMat);
      wingTop.scale.set(0.8, 1.4, 0.9);
      wingTop.position.set(side * 0.38, 0.02, 0.1);
      wingTop.rotation.z = -side * 0.3;
      group.add(wingTop);
      const wingLow = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.44, 6, 10), hairMat);
      wingLow.position.set(side * 0.41, -0.28, 0.05);
      wingLow.rotation.z = -side * 0.18;
      group.add(wingLow);
    }
    for (const side of [-1, 1]) {
      const curtain = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.16, 6, 8), hairMat);
      curtain.position.set(side * 0.16, 0.22, 0.36);
      curtain.rotation.z = side * 0.52;
      group.add(curtain);
    }
  } else if (hairStyle === "french_bob") {
    // 法式慵懶鮑伯：微捲蓬鬆耳下短髮 + 蓬鬆瀏海
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 14), hairMat);
    bob.scale.set(1.06, 0.88, 1.02);
    bob.position.set(0, -0.06, -0.05);
    group.add(bob);
    const bangs = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.38, 6, 10), hairMat);
    bangs.rotation.z = Math.PI / 2;
    bangs.position.set(0, 0.22, 0.35);
    group.add(bangs);
  } else if (hairStyle === "high_bun") {
    // 俐落高丸子頭
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), hairMat);
    bun.position.set(0, 0.48, -0.06);
    group.add(bun);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 8, 16), mat("#f26b6b", 0.5));
    band.rotation.x = Math.PI / 2;
    band.position.set(0, 0.37, -0.05);
    group.add(band);
    for (const side of [-1, 1]) {
      const wisp = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.18, 4, 8), hairMat);
      wisp.position.set(side * 0.32, 0.03, 0.22);
      group.add(wisp);
    }
  } else if (hairStyle === "sleek_bob") {
    // 一刀切短髮：整齊切齊下巴的幾何俐落感
    const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.44, 0.46, 18), hairMat);
    shell.position.set(0, -0.1, -0.04);
    group.add(shell);
    const straightBangs = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.14), hairMat);
    straightBangs.position.set(0, 0.21, 0.34);
    group.add(straightBangs);
  } else if (hairStyle === "textured_fringe") {
    // 韓系微分碎蓋：頂部微蓬鬆 + 前額多層次碎瀏海
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.43, 16, 12), hairMat);
    puff.scale.set(1.02, 0.72, 1.05);
    puff.position.set(0, 0.16, 0.02);
    group.add(puff);
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.22, 7), hairMat);
      spike.position.set(i * 0.11, 0.17, 0.37 - Math.abs(i) * 0.03);
      spike.rotation.x = Math.PI * 0.88;
      spike.rotation.z = -i * 0.12;
      group.add(spike);
    }
  } else if (hairStyle === "comma_curtain") {
    // 逗號中分瀏海：兩側微彎弧度中分
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), hairMat);
    crown.scale.set(1.02, 0.7, 1.02);
    crown.position.set(0, 0.16, -0.02);
    group.add(crown);
    for (const side of [-1, 1]) {
      const comma = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 8, 14, Math.PI * 1.1), hairMat);
      comma.position.set(side * 0.15, 0.21, 0.35);
      comma.rotation.z = side > 0 ? -0.4 : Math.PI + 0.4;
      group.add(comma);
    }
  } else if (hairStyle === "soft_mullet") {
    // 潮流輕狼尾：前短後長微翹狼尾
    const crown = new THREE.Mesh(new THREE.SphereGeometry(0.43, 16, 12), hairMat);
    crown.scale.set(1.02, 0.74, 1.04);
    crown.position.set(0, 0.14, 0);
    group.add(crown);
    for (let i = -1; i <= 1; i++) {
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.34, 6, 8), hairMat);
      tail.position.set(i * 0.16, -0.22, -0.34);
      tail.rotation.x = 0.35;
      group.add(tail);
    }
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.13, 0.12), hairMat);
    fringe.position.set(0, 0.21, 0.35);
    group.add(fringe);
  } else {
    // crop_fade 美式漸層短寸
    const topCrop = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.39, 0.18, 16), hairMat);
    topCrop.position.set(0, 0.28, 0.02);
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

  // 頭部組件
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.62;
  bodyPivot.add(headGroup);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.39, 22, 18), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  // 五官：眼睛、腮紅、微笑
  const eyeMat = mat("#1b1e28", 0.2, 0.1);
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), eyeMat);
    eye.scale.set(0.95, 1.15, 0.6);
    eye.position.set(side * 0.14, 0.02, 0.355);
    headGroup.add(eye);

    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), shineMat);
    shine.position.set(side * 0.155, 0.045, 0.392);
    headGroup.add(shine);

    const blush = new THREE.Mesh(
      new THREE.CircleGeometry(0.055, 10),
      new THREE.MeshBasicMaterial({ color: 0xf48c8c, transparent: true, opacity: 0.45 })
    );
    blush.position.set(side * 0.22, -0.055, 0.33);
    blush.rotation.y = side * 0.45;
    headGroup.add(blush);
  }

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 6, 12, Math.PI), mat("#a3554b", 0.5));
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.075, 0.365);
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
