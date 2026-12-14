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
  shop_aquarium: { halfW: 0.68, halfD: 0.38, radius: 0.88 }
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
    const legGeo = new THREE.BoxGeometry(0.08, 0.42, 0.08);
    [[-0.24, -0.24], [0.24, -0.24], [-0.24, 0.24], [0.24, 0.24]].forEach(([x, z]) => {
      const leg = new THREE.Mesh(legGeo, pineMat);
      leg.position.set(x, 0.21, z);
      leg.castShadow = true;
      g.add(leg);
    });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.07, 0.6), pineMat);
    seat.position.y = 0.44;
    seat.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.07), pineMat);
    back.position.set(0, 0.7, -0.26);
    back.castShadow = true;
    g.add(seat, back);
  } else if (furnId === "craft_bench") {
    const legGeo = new THREE.BoxGeometry(0.1, 0.36, 0.56);
    [-0.58, 0.58].forEach((x) => {
      const leg = new THREE.Mesh(legGeo, pineMat);
      leg.position.set(x, 0.18, 0);
      leg.castShadow = true;
      g.add(leg);
    });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.09, 0.62), pineMat);
    base.position.y = 0.38;
    base.castShadow = true;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 0.52), woolCream);
    cushion.position.y = 0.46;
    cushion.castShadow = true;
    const back = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.4, 0.08), pineMat);
    back.position.set(0, 0.62, -0.27);
    back.castShadow = true;
    g.add(base, cushion, back);
  } else if (furnId === "craft_fence") {
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.44, 0.44), oakMat);
    box.position.y = 0.22;
    box.castShadow = true;
    const soil = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.08, 0.34), std(0x5b3b24, { roughness: 0.95 }));
    soil.position.y = 0.44;
    g.add(box, soil);
    [-0.32, 0, 0.32].forEach((x, idx) => {
      const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.19, 0), leafMat);
      bush.position.set(x, 0.58, 0);
      bush.castShadow = true;
      const flower = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 6, 6),
        idx === 1 ? std(0xfbbf24) : woolCoral
      );
      flower.position.set(x, 0.74, 0.04);
      g.add(bush, flower);
    });
  } else if (furnId === "craft_carpet") {
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.04, 1.45), woolCream);
    base.position.y = 0.02;
    base.receiveShadow = true;
    const inner = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.045, 1.12), std(0xf59e0b, { roughness: 0.92 }));
    inner.position.y = 0.022;
    const center = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.05, 0.56), std(0xfef3c7, { roughness: 0.92 }));
    center.position.y = 0.025;
    g.add(base, inner, center);
  } else if (furnId === "craft_table") {
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.09, 16), oakMat);
    top.position.y = 0.64;
    top.castShadow = true;
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.58, 10), oakMat);
    pillar.position.y = 0.32;
    pillar.castShadow = true;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.08, 12), oakMat);
    foot.position.y = 0.04;
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.12, 8), woolCream);
    mug.position.set(0.18, 0.74, 0.1);
    g.add(top, pillar, foot, mug);
  } else if (furnId === "craft_swing") {
    const postGeo = new THREE.CylinderGeometry(0.06, 0.07, 1.75, 8);
    [[-0.82, -0.35], [-0.82, 0.35], [0.82, -0.35], [0.82, 0.35]].forEach(([x, z]) => {
      const p = new THREE.Mesh(postGeo, sakuraDark);
      p.position.set(x, 0.85, z);
      p.rotation.z = x < 0 ? -0.14 : 0.14;
      p.rotation.x = z < 0 ? 0.16 : -0.16;
      p.castShadow = true;
      g.add(p);
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.85, 8), sakuraDark);
    beam.rotation.z = Math.PI / 2;
    beam.position.y = 1.66;
    beam.castShadow = true;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.46), sakuraMat);
    seat.position.y = 0.52;
    seat.castShadow = true;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.38), woolCream);
    cushion.position.y = 0.58;
    const ropeGeo = new THREE.CylinderGeometry(0.018, 0.018, 1.14, 6);
    [-0.44, 0.44].forEach((x) => {
      const r = new THREE.Mesh(ropeGeo, std(0xd6d3d1));
      r.position.set(x, 1.09, 0);
      g.add(r);
    });
    g.add(beam, seat, cushion);
  } else if (furnId === "craft_gazebo") {
    const deck = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.24, 0.14, 8), oakMat);
    deck.position.y = 0.07;
    deck.receiveShadow = true;
    g.add(deck);
    const postGeo = new THREE.CylinderGeometry(0.065, 0.075, 1.65, 8);
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const p = new THREE.Mesh(postGeo, sakuraDark);
      p.position.set(Math.cos(a) * 0.88, 0.9, Math.sin(a) * 0.88);
      p.castShadow = true;
      g.add(p);
    }
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.42, 0.82, 8), sakuraMat);
    roof.position.y = 2.08;
    roof.castShadow = true;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), std(0xfbbf24, { metalness: 0.45 }));
    finial.position.y = 2.52;
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.95, 0.24, 8, 1, true), woolCream);
    drape.position.y = 1.62;
    g.add(roof, finial, drape);
  } else if (furnId === "shop_tv") {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.3, 0.5), oakMat);
    stand.position.y = 0.15; stand.castShadow = true;
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.56, 0.44), std(0x7c2d12, { roughness: 0.7 }));
    cabinet.position.y = 0.58; cabinet.castShadow = true;
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.4, 0.04),
      std(0x0f172a, { emissive: 0x38bdf8, emissiveIntensity: 0.7, roughness: 0.2 })
    );
    screen.position.set(-0.06, 0.59, 0.21);
    const dial1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.04, 8), std(0xfbbf24, { metalness: 0.6 }));
    dial1.rotation.x = Math.PI / 2; dial1.position.set(0.29, 0.68, 0.22);
    const dial2 = dial1.clone(); dial2.position.y = 0.54;
    const antL = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), std(0xcbd5e1, { metalness: 0.8 }));
    antL.position.set(-0.1, 1.02, 0); antL.rotation.z = 0.45;
    const antR = antL.clone(); antR.position.x = 0.1; antR.rotation.z = -0.45;
    g.add(stand, cabinet, screen, dial1, dial2, antL, antR);
  } else if (furnId === "shop_fridge") {
    const mintMat = std(0x6ee7b7, { roughness: 0.38, metalness: 0.15 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.72, 1.32, 0.66), mintMat);
    body.position.y = 0.68; body.castShadow = true;
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.03, 0.68), std(0x334155));
    seam.position.y = 0.92;
    const hTop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.22, 0.06), std(0xe2e8f0, { metalness: 0.7 }));
    hTop.position.set(0.24, 1.12, 0.35);
    const hBot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.06), std(0xe2e8f0, { metalness: 0.7 }));
    hBot.position.set(0.24, 0.62, 0.35);
    g.add(body, seam, hTop, hBot);
  } else if (furnId === "shop_gramophone") {
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.56), oakMat);
    base.position.y = 0.17; base.castShadow = true;
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 16), std(0x0f172a, { roughness: 0.35 }));
    disc.position.set(0, 0.355, 0);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.32, 8), std(0xd97706, { metalness: 0.75, roughness: 0.3 }));
    neck.position.set(-0.14, 0.5, -0.14);
    const horn = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.38, 14, 1, true),
      std(0xfbbf24, { metalness: 0.72, roughness: 0.28, side: THREE.DoubleSide })
    );
    horn.position.set(-0.02, 0.74, -0.02);
    horn.rotation.x = Math.PI * 0.62;
    horn.rotation.z = -0.35;
    g.add(base, disc, neck, horn);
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
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.42, 0.72), std(0x312e81, { roughness: 0.5 }));
    body.position.y = 0.71; body.castShadow = true;
    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.44, 0.04),
      std(0x020617, { emissive: 0xec4899, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    screen.position.set(0, 1.04, 0.35); screen.rotation.x = -0.18;
    const deck = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.1, 0.32), std(0x4f46e5, { roughness: 0.45 }));
    deck.position.set(0, 0.78, 0.44);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 6), std(0xe2e8f0));
    stick.position.set(-0.14, 0.87, 0.46);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), std(0xef4444));
    knob.position.set(-0.14, 0.93, 0.46);
    const marquee = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.06), std(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 0.6 }));
    marquee.position.set(0, 1.35, 0.36);
    g.add(body, screen, deck, stick, knob, marquee);
  } else if (furnId === "shop_aquarium") {
    const stand = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.48, 0.6), oakMat);
    stand.position.y = 0.24; stand.castShadow = true;
    const tank = new THREE.Mesh(
      new THREE.BoxGeometry(1.12, 0.68, 0.54),
      std(0x0284c7, { emissive: 0x0ea5e9, emissiveIntensity: 0.42, transparent: true, opacity: 0.72, roughness: 0.15 })
    );
    tank.position.y = 0.82;
    const coral = new THREE.Mesh(new THREE.DodecahedronGeometry(0.14, 0), woolCoral);
    coral.position.set(-0.28, 0.62, 0);
    const fish1 = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), std(0xf97316, { emissive: 0xea580c, emissiveIntensity: 0.35 }));
    fish1.scale.set(1.4, 0.8, 0.6); fish1.position.set(0.18, 0.88, 0.05);
    const fish2 = fish1.clone(); fish2.position.set(-0.08, 0.96, -0.06);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.07, 0.58), std(0x1e293b));
    rim.position.y = 1.18;
    g.add(stand, tank, coral, fish1, fish2, rim);
  }

  return g;
}
