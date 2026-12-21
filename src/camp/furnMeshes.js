import * as THREE from "three";

const std = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.82,
    metalness: opts.metalness ?? 0.06,
    ...opts
  });

export const CRAFT_FURN_BOUNDS = {
  craft_chair: { halfW: 0.42, halfD: 0.42, radius: 0.72 },
  craft_bench: { halfW: 0.78, halfD: 0.42, radius: 0.95 },
  craft_fence: { halfW: 0.65, halfD: 0.34, radius: 0.85 },
  craft_carpet: { halfW: 1.05, halfD: 0.82, radius: 1.15 },
  craft_table: { halfW: 0.68, halfD: 0.68, radius: 0.92 },
  craft_swing: { halfW: 0.95, halfD: 0.62, radius: 1.15 },
  craft_gazebo: { halfW: 1.25, halfD: 1.25, radius: 1.55 },
  shop_tv: { halfW: 0.48, halfD: 0.36, radius: 0.72 },
  shop_fridge: { halfW: 0.42, halfD: 0.4, radius: 0.72 },
  shop_gramophone: { halfW: 0.36, halfD: 0.36, radius: 0.62 },
  shop_coffee: { halfW: 0.38, halfD: 0.34, radius: 0.62 },
  shop_arcade: { halfW: 0.44, halfD: 0.44, radius: 0.75 },
  shop_aquarium: { halfW: 0.68, halfD: 0.38, radius: 0.88 },
  shop_sofa: { halfW: 0.96, halfD: 0.48, radius: 1.05 },
  shop_bookshelf: { halfW: 0.64, halfD: 0.28, radius: 0.78 },
  shop_bed_canopy: { halfW: 0.96, halfD: 1.08, radius: 1.32 },
  shop_lamp_arc: { halfW: 0.42, halfD: 0.42, radius: 0.65 },
  shop_dining_set: { halfW: 0.92, halfD: 0.62, radius: 1.05 },
  shop_wardrobe: { halfW: 0.56, halfD: 0.34, radius: 0.78 },
  shop_bathtub: { halfW: 0.86, halfD: 0.48, radius: 1.02 },
  shop_piano: { halfW: 0.74, halfD: 0.52, radius: 0.92 },
  shop_fireplace: { halfW: 0.68, halfD: 0.38, radius: 0.85 },
  shop_plant_fiddle: { halfW: 0.34, halfD: 0.34, radius: 0.55 }
};

export function buildCraftFurnitureMesh(furnId) {
  const g = new THREE.Group();
  const pineMat = std(0xd4a373, { roughness: 0.82 });
  const oakMat = std(0x8d5b32, { roughness: 0.8 });
  const sakuraMat = std(0xf2a7b8, { roughness: 0.78 });
  const sakuraDark = std(0x9d5c63, { roughness: 0.82 });
  const woolCream = std(0xfef9ef, { roughness: 0.94 });
  const woolCoral = std(0xf472b6, { roughness: 0.9 });
  const leafMat = std(0x4d9b58, { roughness: 0.85 });

  if (furnId === "craft_chair") {
    const legGeo = new THREE.CylinderGeometry(0.032, 0.024, 0.42, 8);
    [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(legGeo, pineMat);
      leg.position.set(x, 0.21, z);
      leg.castShadow = true;
      g.add(leg);
    });
    const stretcher = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.03, 0.03), pineMat);
    stretcher.position.set(0, 0.14, 0);
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.06, 0.54), pineMat);
    seat.position.y = 0.43; seat.castShadow = true;
    const pad = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.46), woolCream);
    pad.position.set(0, 0.475, 0.01);
    const postGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.5, 8);
    [-0.22, 0.22].forEach((x) => {
      const p = new THREE.Mesh(postGeo, pineMat);
      p.position.set(x, 0.7, -0.23); p.castShadow = true;
      const armPost = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.22, 8), pineMat);
      armPost.position.set(x, 0.56, 0.18);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.46), pineMat);
      arm.position.set(x, 0.67, -0.02); arm.castShadow = true;
      g.add(p, armPost, arm);
    });
    [-0.1, 0, 0.1].forEach((x) => {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.42, 0.025), pineMat);
      slat.position.set(x, 0.68, -0.23);
      g.add(slat);
    });
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.05), pineMat);
    topRail.position.set(0, 0.94, -0.23); topRail.castShadow = true;
    g.add(stretcher, seat, pad, topRail);
  } else if (furnId === "craft_bench") {
    [-0.56, 0.56].forEach((x) => {
      const fLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.08), pineMat);
      fLeg.position.set(x, 0.19, 0.24); fLeg.castShadow = true;
      const bLeg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.78, 0.08), pineMat);
      bLeg.position.set(x, 0.39, -0.26); bLeg.castShadow = true;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.58), pineMat);
      arm.position.set(x, 0.58, -0.01); arm.castShadow = true;
      const armSup = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.06), pineMat);
      armSup.position.set(x, 0.48, 0.22);
      g.add(fLeg, bLeg, arm, armSup);
    });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.07, 0.56), pineMat);
    base.position.set(0, 0.38, 0); base.castShadow = true;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.1, 0.48), woolCream);
    cushion.position.set(0, 0.46, 0.02); cushion.castShadow = true;
    const pillowL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.1), woolCoral);
    pillowL.position.set(-0.38, 0.61, -0.15); pillowL.rotation.x = -0.2; pillowL.rotation.z = 0.12;
    const pillowR = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.1), std(0xfbbf24, { roughness: 0.9 }));
    pillowR.position.set(0.38, 0.61, -0.15); pillowR.rotation.x = -0.2; pillowR.rotation.z = -0.12;
    for (let sx = -0.45; sx <= 0.46; sx += 0.15) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.03), pineMat);
      slat.position.set(sx, 0.58, -0.26);
      g.add(slat);
    }
    const backRail = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.08, 0.06), pineMat);
    backRail.position.set(0, 0.78, -0.26); backRail.castShadow = true;
    g.add(base, cushion, pillowL, pillowR, backRail);
  } else if (furnId === "craft_fence") {
    [-0.54, 0.54].forEach((x) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.48), std(0x6b4226, { roughness: 0.85 }));
      post.position.set(x, 0.28, 0); post.castShadow = true;
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.05, 0.52), oakMat);
      cap.position.set(x, 0.57, 0);
      g.add(post, cap);
    });
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.44, 0.42), oakMat);
    box.position.y = 0.24; box.castShadow = true;
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.05, 0.48), std(0xa47148, { roughness: 0.8 }));
    rim.position.y = 0.47;
    const soil = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.06, 0.34), std(0x4b2e1b, { roughness: 0.95 }));
    soil.position.y = 0.48;
    g.add(box, rim, soil);
    [-0.3, 0, 0.3].forEach((x, idx) => {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 1), leafMat);
      bush.position.set(x, 0.62, 0); bush.castShadow = true;
      const fColor = idx === 1 ? std(0xfbbf24) : idx === 0 ? woolCoral : std(0xf43f5e);
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), fColor);
      center.position.set(x, 0.78, 0.05);
      const center2 = center.clone();
      center2.position.set(x + 0.08, 0.72, -0.06);
      g.add(bush, center, center2);
    });
  } else if (furnId === "craft_carpet") {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.035, 1.4), woolCream);
    base.position.y = 0.018; base.receiveShadow = true;
    const border = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.04, 1.2), std(0xd97706, { roughness: 0.92 }));
    border.position.y = 0.02;
    const inner = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.044, 0.96), std(0xf59e0b, { roughness: 0.92 }));
    inner.position.y = 0.022;
    const diamond = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.048, 0.62), woolCream);
    diamond.position.y = 0.025; diamond.rotation.y = Math.PI / 4;
    const gem = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.052, 0.32), woolCoral);
    gem.position.y = 0.027; gem.rotation.y = Math.PI / 4;
    for (let z = -0.58; z <= 0.6; z += 0.16) {
      [-0.97, 0.97].forEach((x) => {
        const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.1, 6), woolCream);
        tassel.rotation.z = Math.PI / 2;
        tassel.position.set(x, 0.015, z);
        g.add(tassel);
      });
    }
    g.add(base, border, inner, diamond, gem);
  } else if (furnId === "craft_table") {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.61, 0.08, 24), oakMat);
    top.position.y = 0.66; top.castShadow = true; top.receiveShadow = true;
    const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.06, 20), std(0x6b4226));
    apron.position.y = 0.6;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.5, 12), oakMat);
    pillar.position.y = 0.34; pillar.castShadow = true;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.06, 12), std(0x6b4226));
    collar.position.y = 0.12;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.08, 0.36), oakMat);
      foot.position.set(Math.cos(a) * 0.22, 0.04, Math.sin(a) * 0.22);
      foot.rotation.y = -a + Math.PI / 2;
      g.add(foot);
    }
    // 桌上茶壺與雙茶杯
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), std(0x38bdf8, { roughness: 0.25 }));
    pot.scale.set(1, 0.85, 1); pot.position.set(-0.08, 0.77, -0.04);
    const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), woolCream);
    potLid.position.set(-0.08, 0.86, -0.04);
    const cup1 = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.07, 10), woolCream);
    cup1.position.set(0.18, 0.735, 0.12);
    const cup2 = cup1.clone(); cup2.position.set(0.06, 0.735, 0.22);
    g.add(top, apron, pillar, collar, pot, potLid, cup1, cup2);
  } else if (furnId === "craft_swing") {
    const postGeo = new THREE.CylinderGeometry(0.055, 0.068, 1.82, 8);
    [[-0.86, -0.38], [-0.86, 0.38], [0.86, -0.38], [0.86, 0.38]].forEach(([x, z]) => {
      const p = new THREE.Mesh(postGeo, sakuraDark);
      p.position.set(x, 0.88, z);
      p.rotation.z = x < 0 ? -0.12 : 0.12;
      p.rotation.x = z < 0 ? 0.18 : -0.18;
      p.castShadow = true;
      g.add(p);
    });
    [-0.78, 0.78].forEach((x) => {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.65), sakuraDark);
      brace.position.set(x, 0.42, 0);
      g.add(brace);
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.92, 8), sakuraDark);
    beam.rotation.z = Math.PI / 2; beam.position.y = 1.72; beam.castShadow = true;
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.06, 0.88), sakuraMat);
    canopy.position.set(0, 1.84, 0); canopy.rotation.x = 0.08; canopy.castShadow = true;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.07, 0.48), sakuraMat);
    seat.position.y = 0.5; seat.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.36, 0.06), sakuraMat);
    back.position.set(0, 0.68, -0.22); back.rotation.x = -0.12;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.08, 0.4), woolCream);
    cushion.position.set(0, 0.56, 0.02);
    const ropeGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.18, 6);
    [[-0.46, -0.16], [-0.46, 0.16], [0.46, -0.16], [0.46, 0.16]].forEach(([x, z]) => {
      const r = new THREE.Mesh(ropeGeo, std(0xe7e5e4));
      r.position.set(x, 1.12, z * 0.5);
      g.add(r);
    });
    g.add(beam, canopy, seat, back, cushion);
  } else if (furnId === "craft_gazebo") {
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.28, 0.14, 8), oakMat);
    deck.position.y = 0.07; deck.receiveShadow = true; deck.castShadow = true;
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.24), std(0xa47148));
    step.position.set(0, 0.04, 1.24);
    g.add(deck, step);
    const postGeo = new THREE.CylinderGeometry(0.065, 0.075, 1.68, 8);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const p = new THREE.Mesh(postGeo, sakuraDark);
      p.position.set(Math.cos(a) * 0.9, 0.92, Math.sin(a) * 0.9);
      p.castShadow = true;
      g.add(p);
    }
    // 涼亭木欄杆（後方與左右兩側）
    [
      [0, -0.92, 0],
      [-0.92, 0, Math.PI / 2],
      [0.92, 0, Math.PI / 2]
    ].forEach(([rx, rz, ry]) => {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.06, 0.06), sakuraDark);
      rail.position.set(rx, 0.56, rz); rail.rotation.y = ry;
      const lower = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.04), oakMat);
      lower.position.set(rx, 0.28, rz); lower.rotation.y = ry;
      g.add(rail, lower);
    });
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(1.48, 0.56, 8), sakuraMat);
    roof1.position.y = 1.98; roof1.castShadow = true;
    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(0.95, 0.48, 8), std(0xf472b6, { roughness: 0.72 }));
    roof2.position.y = 2.34; roof2.castShadow = true;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 10), std(0xfbbf24, { metalness: 0.65 }));
    finial.position.y = 2.62;
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.22, 8),
      std(0xfef08a, { emissive: 0xf59e0b, emissiveIntensity: 0.95 })
    );
    lantern.position.y = 1.56;
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.95, 0.2, 8, 1, true), woolCream);
    drape.position.y = 1.66;
    g.add(roof1, roof2, finial, lantern, drape);
  } else if (furnId === "shop_tv") {
    // 復古木質電視櫃 + 腳架 + 書籍
    [[-0.36, -0.2], [0.36, -0.2], [-0.36, 0.2], [0.36, 0.2]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.14, 8), oakMat);
      leg.position.set(lx, 0.07, lz);
      g.add(leg);
    });
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.22, 0.48), oakMat);
    stand.position.y = 0.25; stand.castShadow = true;
    const shelfGap = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.44), std(0x3f2314));
    shelfGap.position.set(0, 0.24, 0.03);
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.56, 0.44), std(0x7c2d12, { roughness: 0.65 }));
    cabinet.position.y = 0.64; cabinet.castShadow = true;
    const bezel = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 0.04), std(0x1e293b, { roughness: 0.4 }));
    bezel.position.set(-0.08, 0.64, 0.21);
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.46, 0.36, 0.05),
      std(0x0284c7, { emissive: 0x38bdf8, emissiveIntensity: 0.8, roughness: 0.15 })
    );
    screen.position.set(-0.08, 0.64, 0.215);
    // 喇叭格柵與旋鈕
    for (let sy = 0.48; sy <= 0.56; sy += 0.04) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.015, 0.02), std(0x451a03));
      slat.position.set(0.28, sy, 0.22);
      g.add(slat);
    }
    const dial1 = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 10), std(0xfbbf24, { metalness: 0.7 }));
    dial1.rotation.x = Math.PI / 2; dial1.position.set(0.28, 0.76, 0.22);
    const dial2 = dial1.clone(); dial2.position.y = 0.65;
    // 兔耳天線
    const antBase = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.04, 8), std(0x334155));
    antBase.position.set(0, 0.94, 0);
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.012, 0.46, 6), std(0xe2e8f0, { metalness: 0.85 }));
    antL.position.set(-0.12, 1.12, 0); antL.rotation.z = 0.5;
    const antR = antL.clone(); antR.position.x = 0.12; antR.rotation.z = -0.5;
    g.add(stand, shelfGap, cabinet, bezel, screen, dial1, dial2, antBase, antL, antR);
  } else if (furnId === "shop_fridge") {
    const mintMat = std(0x6ee7b7, { roughness: 0.32, metalness: 0.18 });
    const chrome = std(0xe2e8f0, { metalness: 0.8, roughness: 0.2 });
    [[-0.26, -0.22], [0.26, -0.22], [-0.26, 0.22], [0.26, 0.22]].forEach(([lx, lz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.08, 8), chrome);
      foot.position.set(lx, 0.04, lz);
      g.add(foot);
    });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.24, 0.6), mintMat);
    body.position.y = 0.7; body.castShadow = true;
    const topDoor = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.36, 0.05), mintMat);
    topDoor.position.set(0, 1.11, 0.31);
    const botDoor = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.78, 0.05), mintMat);
    botDoor.position.set(0, 0.5, 0.31);
    const badge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.02), chrome);
    badge.position.set(0, 1.21, 0.34);
    const hTop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.2, 0.06), chrome);
    hTop.position.set(-0.22, 1.1, 0.36);
    const hBot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.06), chrome);
    hBot.position.set(-0.22, 0.68, 0.36);
    const note = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.01), std(0xfef08a));
    note.position.set(0.14, 0.72, 0.34); note.rotation.z = 0.08;
    const magnet = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), std(0xef4444));
    magnet.position.set(0.14, 0.76, 0.345);
    g.add(body, topDoor, botDoor, badge, hTop, hBot, note, magnet);
  } else if (furnId === "shop_gramophone") {
    const mahogany = std(0x6d2817, { roughness: 0.55 });
    const brass = std(0xfbbf24, { metalness: 0.82, roughness: 0.22 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.28, 0.58), mahogany);
    base.position.y = 0.14; base.castShadow = true;
    const trimTop = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.62), oakMat);
    trimTop.position.y = 0.29;
    const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 20), brass);
    platter.position.y = 0.32;
    const vinyl = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.018, 20), std(0x0f172a, { roughness: 0.25 }));
    vinyl.position.y = 0.335;
    const label = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.02, 14), std(0xdc2626));
    label.position.y = 0.338;
    const crank = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.02, 0.02), brass);
    crank.position.set(0.32, 0.16, 0);
    const toneArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.018, 0.02), brass);
    toneArm.position.set(0.12, 0.37, -0.1); toneArm.rotation.y = 0.5;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.34, 10), brass);
    neck.position.set(-0.16, 0.48, -0.16);
    const horn = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.42, 8, 1, true),
      std(0xf59e0b, { metalness: 0.8, roughness: 0.22, side: THREE.DoubleSide })
    );
    horn.position.set(-0.01, 0.74, -0.01);
    horn.rotation.x = Math.PI * 0.62;
    horn.rotation.z = -0.35;
    g.add(base, trimTop, platter, vinyl, label, crank, toneArm, neck, horn);
  } else if (furnId === "shop_coffee") {
    const chrome = std(0xe2e8f0, { metalness: 0.82, roughness: 0.2 });
    const darkMetal = std(0x1e293b, { metalness: 0.55, roughness: 0.35 });
    const espressoRed = std(0xb91c1c, { metalness: 0.25, roughness: 0.32 });
    const coffeeMat = std(0x3f2314, { roughness: 0.45 });

    // 木質吧台底座
    const counter = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.46, 0.58), oakMat);
    counter.position.y = 0.23; counter.castShadow = true; counter.receiveShadow = true;
    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.05, 0.62), std(0x5c3a21, { roughness: 0.72 }));
    counterTop.position.y = 0.47; counterTop.castShadow = true;

    // 咖啡機背板與不鏽鋼瀝水盤（做出內凹沖煮空間）
    const backBody = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.44, 0.22), espressoRed);
    backBody.position.set(0, 0.71, -0.09); backBody.castShadow = true;
    const dripTray = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 0.24), chrome);
    dripTray.position.set(0, 0.52, 0.12); dripTray.castShadow = true;
    const grate = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.015, 0.18), darkMetal);
    grate.position.set(0, 0.555, 0.12);

    // 上方突出沖煮頭外殼＋溫杯護欄
    const upperHead = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.4), chrome);
    upperHead.position.set(0, 0.9, 0.0); upperHead.castShadow = true;
    const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.05, 0.36), espressoRed);
    topCap.position.set(0, 0.98, 0.0);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.025, 0.02), chrome);
    rail.position.set(0, 1.03, 0.16);

    // 雙沖煮頭 + 把手 (Portafilter)
    [-0.14, 0.14].forEach((gx) => {
      const grp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 12), chrome);
      grp.position.set(gx, 0.81, 0.1);
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.04, 12), darkMetal);
      basket.position.set(gx, 0.77, 0.1);
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.14, 8), darkMetal);
      handle.rotation.x = Math.PI / 2;
      handle.position.set(gx, 0.77, 0.19);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.036, 0.08, 10), woolCream);
      cup.position.set(gx, 0.6, 0.11);
      const crema = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.01, 10), coffeeMat);
      crema.position.set(gx, 0.64, 0.11);
      g.add(grp, basket, handle, cup, crema);
    });

    // 正面壓力錶 + 右側蒸汽奶泡管
    const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.02, 14), std(0xfbbf24, { metalness: 0.75 }));
    bezel.rotation.x = Math.PI / 2; bezel.position.set(0, 0.9, 0.205);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.024, 14), woolCream);
    dial.rotation.x = Math.PI / 2; dial.position.set(0, 0.9, 0.207);
    const wand = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8), chrome);
    wand.position.set(0.25, 0.73, 0.14); wand.rotation.z = -0.35; wand.rotation.x = 0.2;

    // 頂部透明豆槽 (Bean Hopper)
    const hopper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.045, 0.16, 12),
      std(0x78350f, { transparent: true, opacity: 0.85, roughness: 0.25 })
    );
    hopper.position.set(-0.18, 1.08, -0.06);
    const hopperLid = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 12), darkMetal);
    hopperLid.position.set(-0.18, 1.17, -0.06);

    g.add(counter, counterTop, backBody, dripTray, grate, upperHead, topCap, rail, bezel, dial, wand, hopper, hopperLid);
  } else if (furnId === "shop_arcade") {
    const cabMat = std(0x1e1b4b, { roughness: 0.45 });
    const trimMat = std(0xf43f5e, { roughness: 0.4 });
    // 街機下櫃與投幣門
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.78, 0.64), cabMat);
    lower.position.set(0, 0.39, -0.02); lower.castShadow = true;
    const coinDoor = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.36, 0.04), std(0x334155, { metalness: 0.6 }));
    coinDoor.position.set(0, 0.36, 0.31);
    [-0.08, 0.08].forEach((cx) => {
      const slot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.02), std(0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.7 }));
      slot.position.set(cx, 0.4, 0.33);
      g.add(slot);
    });
    // 傾斜控制面板＋雙搖桿＋6顆彩色按鈕
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.1, 0.34), std(0x312e81, { roughness: 0.4 }));
    deck.position.set(0, 0.8, 0.18); deck.rotation.x = 0.14; deck.castShadow = true;
    [-0.2, 0.12].forEach((jx) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.09, 6), std(0xe2e8f0, { metalness: 0.8 }));
      stick.position.set(jx, 0.89, 0.2);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), std(jx < 0 ? 0xef4444 : 0x3b82f6));
      knob.position.set(jx, 0.94, 0.2);
      g.add(stick, knob);
    });
    [0x22c55e, 0xfacc15, 0xef4444].forEach((col, bi) => {
      const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.025, 8), std(col, { emissive: col, emissiveIntensity: 0.3 }));
      btn.position.set(-0.04 + bi * 0.055, 0.86, 0.24);
      g.add(btn);
    });
    // 上方內凹螢幕與發光頂燈箱
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.68, 0.46), cabMat);
    upper.position.set(0, 1.12, -0.1); upper.castShadow = true;
    [-0.36, 0.36].forEach((sx) => {
      const sideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.44, 0.04), trimMat);
      sideTrim.position.set(sx, 0.74, 0.29);
      g.add(sideTrim);
    });
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.42, 0.04),
      std(0x020617, { emissive: 0xec4899, emissiveIntensity: 0.85, roughness: 0.18 })
    );
    screen.position.set(0, 1.12, 0.13); screen.rotation.x = -0.16;
    const marquee = new THREE.Mesh(
      new THREE.BoxGeometry(0.68, 0.16, 0.14),
      std(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.75 })
    );
    marquee.position.set(0, 1.44, 0.18); marquee.rotation.x = 0.2;
    g.add(lower, coinDoor, deck, upper, screen, marquee);
  } else if (furnId === "shop_aquarium") {
    const chrome = std(0xe2e8f0, { metalness: 0.75 });
    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.5, 0.6), oakMat);
    stand.position.y = 0.25; stand.castShadow = true; stand.receiveShadow = true;
    [-0.28, 0.28].forEach((dx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.4, 0.04), std(0x6b4226));
      door.position.set(dx, 0.25, 0.3);
      const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), chrome);
      knob.position.set(dx + (dx < 0 ? 0.18 : -0.18), 0.26, 0.33);
      g.add(door, knob);
    });
    // 細沙海床 + 珊瑚礁 + 海草 + 3隻熱帶魚
    const sand = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.08, 0.48), std(0xfde68a, { roughness: 0.95 }));
    sand.position.y = 0.54;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), std(0x64748b));
    rock.position.set(0.24, 0.62, -0.04);
    const coral1 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.12, 0), woolCoral);
    coral1.position.set(-0.32, 0.64, 0.04);
    const coral2 = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 6), std(0xa855f7));
    coral2.position.set(-0.14, 0.66, -0.08);
    const weed1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.36, 6), leafMat);
    weed1.position.set(0.38, 0.72, 0.06); weed1.rotation.z = 0.15;
    const tank = new THREE.Mesh(
      new THREE.BoxGeometry(1.14, 0.72, 0.54),
      std(0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.38, transparent: true, opacity: 0.55, roughness: 0.12 })
    );
    tank.position.y = 0.88;
    const makeFish = (fx, fy, fz, col) => {
      const fg = new THREE.Group();
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), std(col, { emissive: col, emissiveIntensity: 0.3 }));
      body.scale.set(1.45, 0.85, 0.6);
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.07, 4), std(col));
      tail.rotation.z = -Math.PI / 2; tail.position.x = -0.1;
      fg.add(body, tail);
      fg.position.set(fx, fy, fz);
      return fg;
    };
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.58), std(0x0f172a));
    rim.position.y = 1.26;
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.02, 0.18), std(0xbae6fd, { emissive: 0x7dd3fc, emissiveIntensity: 0.9 }));
    led.position.y = 1.22;
    g.add(
      stand, sand, rock, coral1, coral2, weed1, tank,
      makeFish(-0.08, 0.94, 0.06, 0xf97316),
      makeFish(0.22, 0.84, -0.04, 0xfacc15),
      makeFish(-0.28, 1.02, -0.06, 0x38bdf8),
      rim, led
    );
  } else if (furnId === "shop_sofa") {
    const linen = std(0xf5f0e6, { roughness: 0.92 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.14, 0.82), oakMat);
    base.position.y = 0.18; base.castShadow = true; base.receiveShadow = true;
    [[-0.76, -0.32], [0.76, -0.32], [-0.76, 0.32], [0.76, 0.32]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.02, 0.12, 8), oakMat);
      leg.position.set(lx, 0.06, lz); leg.castShadow = true;
      g.add(leg);
    });
    [-0.54, 0, 0.54].forEach((cx) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.72), linen);
      seat.position.set(cx, 0.32, 0.04); seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.18), linen);
      back.position.set(cx, 0.56, -0.28); back.castShadow = true;
      g.add(seat, back);
    });
    [-0.82, 0.82].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.80), linen);
      arm.position.set(ax, 0.42, 0); arm.castShadow = true;
      g.add(arm);
    });
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.10), std(0x38bdf8, { roughness: 0.9 }));
    p1.position.set(-0.60, 0.50, -0.10); p1.rotation.set(-0.25, 0.2, 0.15);
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.10), std(0xfbbf24, { roughness: 0.9 }));
    p2.position.set(0.60, 0.50, -0.10); p2.rotation.set(-0.25, -0.2, -0.15);
    g.add(base, p1, p2);
  } else if (furnId === "shop_bookshelf") {
    const birch = std(0xe6ccb2, { roughness: 0.8 });
    const outer = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.32, 0.42), birch);
    outer.position.y = 0.68; outer.castShadow = true; outer.receiveShadow = true;
    const recess = new THREE.Mesh(new THREE.BoxGeometry(1.06, 1.22, 0.38), std(0x3e2723, { roughness: 0.9 }));
    recess.position.set(0, 0.68, 0.03);
    g.add(outer, recess);
    [-0.36, 0.36].forEach((vx) => {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.24, 0.43), birch);
      vBar.position.set(vx, 0.68, 0.01);
      g.add(vBar);
    });
    [0.44, 0.88].forEach((hy) => {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.04, 0.43), birch);
      hBar.position.set(0, hy, 0.01);
      g.add(hBar);
    });
    const bookColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xa855f7, 0xec4899];
    [[-0.35, 1.02], [0.02, 1.02], [-0.35, 0.58], [0.38, 0.58]].forEach(([bx, by], idx) => {
      for (let k = 0; k < 3; k++) {
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24 - k * 0.02, 0.26), std(bookColors[(idx + k) % bookColors.length]));
        bk.position.set(bx - 0.08 + k * 0.07, by, 0.06);
        g.add(bk);
      }
    });
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.18, 10), std(0x38bdf8, { roughness: 0.3 }));
    vase.position.set(0.38, 1.0, 0.06);
    const basket = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.22, 0.30), std(0xd97706, { roughness: 0.92 }));
    basket.position.set(0, 0.20, 0.06);
    g.add(vase, basket);
  } else if (furnId === "shop_bed_canopy") {
    const walnut = std(0x5c3a21, { roughness: 0.78 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.22, 1.96), walnut);
    frame.position.y = 0.26; frame.castShadow = true; frame.receiveShadow = true;
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.20, 1.82), woolCream);
    mattress.position.y = 0.44; mattress.castShadow = true;
    const duvet = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.16, 1.24), std(0x7dd3fc, { roughness: 0.9 }));
    duvet.position.set(0, 0.48, 0.28); duvet.castShadow = true;
    [-0.42, 0.42].forEach((px) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.34), std(0xffffff, { roughness: 0.95 }));
      pil.position.set(px, 0.58, -0.62);
      g.add(pil);
    });
    [[-0.80, -0.92], [0.80, -0.92], [-0.80, 0.92], [0.80, 0.92]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.72, 8), walnut);
      post.position.set(px, 0.86, pz); post.castShadow = true;
      g.add(post);
    });
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.06, 1.96), std(0xfef9ef, { transparent: true, opacity: 0.85, roughness: 0.95 }));
    canopy.position.y = 1.72; canopy.castShadow = true;
    const headBoard = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.68, 0.08), walnut);
    headBoard.position.set(0, 0.68, -0.92);
    g.add(frame, mattress, duvet, canopy, headBoard);
  } else if (furnId === "shop_lamp_arc") {
    const brass = std(0xf59e0b, { metalness: 0.78, roughness: 0.24 });
    const marble = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.12, 16), std(0xf1f5f9, { roughness: 0.35 }));
    marble.position.set(-0.18, 0.06, 0); marble.castShadow = true;
    const stem1 = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 1.35, 8), brass);
    stem1.position.set(-0.18, 0.74, 0); stem1.castShadow = true;
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.68, 8), brass);
    arm.position.set(0.06, 1.54, 0); arm.rotation.z = -1.02; arm.castShadow = true;
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.22, 16, 1, true), std(0xfef3c7, { side: THREE.DoubleSide, emissive: 0xfde68a, emissiveIntensity: 0.35 }));
    shade.position.set(0.32, 1.50, 0);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), std(0xfffbeb, { emissive: 0xfde047, emissiveIntensity: 0.95 }));
    bulb.position.set(0.32, 1.44, 0);
    g.add(marble, stem1, arm, shade, bulb);
  } else if (furnId === "shop_dining_set") {
    const whiteOak = std(0xe5c39c, { roughness: 0.8 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.07, 0.76), whiteOak);
    top.position.y = 0.68; top.castShadow = true; top.receiveShadow = true;
    [[-0.48, -0.30], [0.48, -0.30], [-0.48, 0.30], [0.48, 0.30]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.68, 8), whiteOak);
      leg.position.set(lx, 0.34, lz); leg.castShadow = true;
      g.add(leg);
    });
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 10), std(0xf8fafc, { roughness: 0.3 }));
    pot.position.set(0, 0.78, 0);
    [-0.72, 0.72].forEach((cx) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.38), whiteOak);
      seat.position.set(cx, 0.42, 0); seat.castShadow = true;
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 0.36), whiteOak);
      back.position.set(cx + (cx < 0 ? -0.16 : 0.16), 0.62, 0); back.castShadow = true;
      [-0.14, 0.14].forEach((cz) => {
        const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.018, 0.42, 6), whiteOak);
        cl.position.set(cx, 0.21, cz);
        g.add(cl);
      });
      g.add(seat, back);
    });
    g.add(top, pot);
  } else if (furnId === "shop_wardrobe") {
    const ash = std(0xc89f74, { roughness: 0.8 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.62, 0.56), ash);
    body.position.y = 0.83; body.castShadow = true; body.receiveShadow = true;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.08, 0.62), oakMat);
    crown.position.y = 1.66; crown.castShadow = true;
    const brass = std(0xfbbf24, { metalness: 0.75 });
    [-0.24, 0.24].forEach((dx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.44, 0.04), std(0xdcb88e));
      door.position.set(dx, 0.83, 0.28);
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.12, 8), brass);
      knob.position.set(dx + (dx < 0 ? 0.16 : -0.16), 0.84, 0.32);
      g.add(door, knob);
    });
    g.add(body, crown);
  } else if (furnId === "shop_bathtub") {
    const porcelain = std(0xf8fafc, { roughness: 0.22, metalness: 0.05 });
    const brass = std(0xf59e0b, { metalness: 0.78, roughness: 0.25 });
    const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.36, 0.54, 18), porcelain);
    tub.scale.set(1.75, 1, 1); tub.position.y = 0.38; tub.castShadow = true; tub.receiveShadow = true;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(0.39, 0.39, 0.06, 18), std(0x38bdf8, { emissive: 0x0ea5e9, emissiveIntensity: 0.25, roughness: 0.15 }));
    water.scale.set(1.72, 1, 1); water.position.y = 0.62;
    [[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), brass);
      foot.position.set(fx, 0.08, fz);
      g.add(foot);
    });
    const faucetPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.34, 8), brass);
    faucetPipe.position.set(-0.74, 0.74, 0);
    const spout = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.04, 0.04), brass);
    spout.position.set(-0.67, 0.90, 0);
    g.add(tub, water, faucetPipe, spout);
  } else if (furnId === "shop_piano") {
    const ebony = std(0x0f172a, { roughness: 0.25, metalness: 0.2 });
    const brass = std(0xfbbf24, { metalness: 0.8 });
    const backBox = new THREE.Mesh(new THREE.BoxGeometry(1.36, 1.18, 0.42), ebony);
    backBox.position.set(0, 0.61, -0.10); backBox.castShadow = true; backBox.receiveShadow = true;
    const keyBed = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.14, 0.36), ebony);
    keyBed.position.set(0, 0.68, 0.22); keyBed.castShadow = true;
    const whiteKeys = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.04, 0.22), std(0xf8fafc, { roughness: 0.3 }));
    whiteKeys.position.set(0, 0.76, 0.24);
    for (let k = -5; k <= 5; k++) {
      if (k === 0 || k === 3 || k === -3) continue;
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.035, 0.13), std(0x020617));
      bk.position.set(k * 0.10, 0.79, 0.19);
      g.add(bk);
    }
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.42, 0.30), ebony);
    bench.position.set(0, 0.21, 0.56); bench.castShadow = true;
    const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.08), brass);
    pedal.position.set(0, 0.05, 0.14);
    g.add(backBox, keyBed, whiteKeys, bench, pedal);
  } else if (furnId === "shop_fireplace") {
    const brick = std(0xb91c1c, { roughness: 0.92 });
    const surround = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.06, 0.52), brick);
    surround.position.y = 0.53; surround.castShadow = true; surround.receiveShadow = true;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.52, 0.38), brick);
    chimney.position.set(0, 1.32, -0.05); chimney.castShadow = true;
    const mantel = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.09, 0.58), oakMat);
    mantel.position.y = 1.08; mantel.castShadow = true;
    const firebox = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.62, 0.12), std(0x090d16));
    firebox.position.set(0, 0.36, 0.22);
    const flame1 = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.32, 6), std(0xf97316, { emissive: 0xf97316, emissiveIntensity: 0.95 }));
    flame1.position.set(-0.08, 0.24, 0.24);
    const flame2 = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.26, 6), std(0xfacc15, { emissive: 0xfde047, emissiveIntensity: 1.0 }));
    flame2.position.set(0.08, 0.22, 0.25);
    g.add(surround, chimney, mantel, firebox, flame1, flame2);
  } else if (furnId === "shop_plant_fiddle") {
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.36, 14), std(0xf5f0e6, { roughness: 0.65 }));
    pot.position.y = 0.18; pot.castShadow = true; pot.receiveShadow = true;
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.04, 14), std(0x451a03));
    soil.position.y = 0.35;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.045, 0.72, 8), std(0x78350f));
    stem.position.y = 0.70; stem.castShadow = true;
    const leafDark = std(0x15803d, { roughness: 0.75 });
    const leafBright = std(0x22c55e, { roughness: 0.72 });
    [
      [0, 1.15, 0, 0.22, 0.12],
      [-0.20, 0.96, 0.10, 0.20, 0.11],
      [0.20, 0.92, -0.08, 0.20, 0.11],
      [0.06, 0.80, 0.20, 0.18, 0.10],
      [-0.10, 1.06, -0.18, 0.18, 0.10]
    ].forEach(([lx, ly, lz, rx, ry], idx) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(rx, 10, 8), idx % 2 === 0 ? leafBright : leafDark);
      leaf.scale.set(1.25, 0.32, 0.92);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(0.2, idx * 1.1, 0.15);
      leaf.castShadow = true;
      g.add(leaf);
    });
    g.add(pot, soil, stem);
  }

  return g;
}
