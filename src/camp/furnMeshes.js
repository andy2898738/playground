import * as THREE from "three";

const std = (color, opts = {}) =>
  new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.82,
    metalness: opts.metalness ?? 0.06,
    ...opts
  });

const _texCache = {};
function getProcTex(key, drawFn) {
  if (_texCache[key]) return _texCache[key];
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  drawFn(ctx, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache[key] = tex;
  return tex;
}

function woodMatTex(hex, key) {
  const tex = getProcTex(`wood_${key}`, (ctx, w, h) => {
    ctx.fillStyle = `#${hex.toString(16).padStart(6, "0")}`;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(35, 18, 5, 0.14)";
    for (let i = 0; i < 42; i++) {
      const y = (i / 42) * h;
      ctx.lineWidth = 1 + (i % 3);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.33, y + Math.sin(i) * 6, w * 0.66, y - Math.cos(i) * 6, w, y);
      ctx.stroke();
    }
  });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.68, metalness: 0.04 });
}

function brickMatTex() {
  const tex = getProcTex("brick_hearth", (ctx, w, h) => {
    ctx.fillStyle = "#cbd5e1";
    ctx.fillRect(0, 0, w, h);
    const rows = 8, cols = 4;
    const rh = h / rows, cw = w / cols;
    const tones = ["#b91c1c", "#991b1b", "#c2410c", "#a1291b"];
    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cw * 0.5);
      for (let c = -1; c <= cols; c++) {
        ctx.fillStyle = tones[(r * 3 + c + 4) % tones.length];
        ctx.fillRect(c * cw + offset + 3, r * rh + 3, cw - 6, rh - 6);
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fillRect(c * cw + offset + 3, r * rh + 3, cw - 6, 4);
      }
    }
  });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.88, metalness: 0.02 });
}

function linenMatTex(hex = 0xf5f0e6) {
  const tex = getProcTex(`linen_${hex}`, (ctx, w, h) => {
    ctx.fillStyle = `#${hex.toString(16).padStart(6, "0")}`;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "rgba(120, 100, 80, 0.06)";
    for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 2);
    for (let x = 0; x < w; x += 6) ctx.fillRect(x, 0, 2, h);
  });
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0.02 });
}

function waterMatTex() {
  const tex = getProcTex("water_ripple", (ctx, w, h) => {
    const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 10, w * 0.5, h * 0.5, w * 0.6);
    g.addColorStop(0, "#7dd3fc");
    g.addColorStop(0.6, "#38bdf8");
    g.addColorStop(1, "#0284c7");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 3;
    for (let r = 18; r < 120; r += 26) {
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 1.4);
      ctx.stroke();
    }
  });
  return new THREE.MeshPhysicalMaterial({
    map: tex,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.72,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.35,
    ior: 1.33,
    reflectivity: 0.85
  });
}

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
  shop_plant_fiddle: { halfW: 0.34, halfD: 0.34, radius: 0.55 },
  shop_sponsor_box: { halfW: 0.88, halfD: 0.88, radius: 1.28 }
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
    const linen = linenMatTex(0xf5f0e6);
    const oak = woodMatTex(0xa87143, "sofa_oak");
    const brass = std(0xf59e0b, { metalness: 0.8, roughness: 0.24 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.12, 0.84), oak);
    base.position.y = 0.18; base.castShadow = true; base.receiveShadow = true;
    [[-0.76, -0.32], [0.76, -0.32], [-0.76, 0.32], [0.76, 0.32]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.018, 0.14, 10), oak);
      leg.position.set(lx, 0.07, lz); leg.castShadow = true;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.04, 10), brass);
      cap.position.set(lx, 0.02, lz);
      g.add(leg, cap);
    });
    [-0.55, 0, 0.55].forEach((cx) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.17, 0.72), linen);
      seat.position.set(cx, 0.32, 0.05); seat.castShadow = true;
      const seatTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.04, 12), linen);
      seatTop.scale.set(1.0, 1, 1.32); seatTop.position.set(cx, 0.405, 0.05);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.51, 0.46, 0.18), linen);
      back.position.set(cx, 0.56, -0.28); back.rotation.x = -0.08; back.castShadow = true;
      // Tuft button
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), std(0xd6d3d1));
      btn.position.set(cx, 0.58, -0.18);
      g.add(seat, seatTop, back, btn);
    });
    [-0.84, 0.84].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.38, 0.82), linen);
      arm.position.set(ax, 0.42, 0); arm.castShadow = true;
      const armRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.82, 12), linen);
      armRoll.rotation.x = Math.PI / 2; armRoll.position.set(ax, 0.60, 0); armRoll.castShadow = true;
      g.add(arm, armRoll);
    });
    // Throw blanket draped over right arm
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.42), std(0x0284c7, { roughness: 0.9 }));
    blanket.position.set(0.85, 0.48, 0.05); blanket.castShadow = true;
    const p1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.10), std(0x38bdf8, { roughness: 0.88 }));
    p1.position.set(-0.60, 0.51, -0.10); p1.rotation.set(-0.28, 0.24, 0.15); p1.castShadow = true;
    const p2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.10), std(0xfbbf24, { roughness: 0.88 }));
    p2.position.set(0.60, 0.51, -0.10); p2.rotation.set(-0.28, -0.24, -0.15); p2.castShadow = true;
    g.add(base, blanket, p1, p2);
  } else if (furnId === "shop_bookshelf") {
    const birch = woodMatTex(0xe6ccb2, "birch");
    const backWood = woodMatTex(0x6b4423, "back");
    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(1.14, 1.30, 0.04), backWood);
    backPanel.position.set(0, 0.69, -0.19); backPanel.castShadow = true;
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.07, 0.38), birch);
    plinth.position.set(0, 0.035, 0);
    // Side walls & top/bottom shelves
    [-0.56, 0.56].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.32, 0.42), birch);
      side.position.set(sx, 0.70, 0); side.castShadow = true;
      g.add(side);
    });
    [0.07, 0.48, 0.90, 1.34].forEach((hy) => {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.045, 0.42), birch);
      shelf.position.set(0, hy, 0); shelf.castShadow = true; shelf.receiveShadow = true;
      g.add(shelf);
    });
    [-0.19, 0.19].forEach((vx) => {
      const div = new THREE.Mesh(new THREE.BoxGeometry(0.035, 1.24, 0.40), birch);
      div.position.set(vx, 0.70, 0);
      g.add(div);
    });
    const bookColors = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0xa855f7, 0xec4899];
    [[-0.38, 1.04], [0.0, 1.04], [-0.38, 0.62], [0.38, 0.62]].forEach(([bx, by], idx) => {
      for (let k = 0; k < 3; k++) {
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.25 - k * 0.02, 0.28), std(bookColors[(idx + k) % bookColors.length]));
        bk.position.set(bx - 0.07 + k * 0.072, by, 0.04);
        if (k === 2 && idx % 2 === 0) bk.rotation.z = -0.14;
        bk.castShadow = true;
        g.add(bk);
      }
    });
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 0.20, 12), std(0x38bdf8, { roughness: 0.25 }));
    vase.position.set(0.38, 1.02, 0.04);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 6), leafMat);
    stem.position.set(0.38, 1.15, 0.04);
    [-0.38, 0.38].forEach((bx) => {
      const basket = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.32), woodMatTex(0xc68b59, "wicker"));
      basket.position.set(bx, 0.21, 0.03); basket.castShadow = true;
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.03, 0.03), std(0x451a03));
      handle.position.set(bx, 0.25, 0.20);
      g.add(basket, handle);
    });
    g.add(backPanel, plinth, vase, stem);
  } else if (furnId === "shop_bed_canopy") {
    const walnut = woodMatTex(0x5c3a21, "walnut");
    const brass = std(0xfbbf24, { metalness: 0.78 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.20, 1.98), walnut);
    frame.position.y = 0.26; frame.castShadow = true; frame.receiveShadow = true;
    const mattress = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.20, 1.82), linenMatTex(0xfef9ef));
    mattress.position.y = 0.44; mattress.castShadow = true;
    const duvet = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.17, 1.24), linenMatTex(0x7dd3fc));
    duvet.position.set(0, 0.49, 0.28); duvet.castShadow = true;
    const cuff = new THREE.Mesh(new THREE.BoxGeometry(1.63, 0.18, 0.22), linenMatTex(0xffffff));
    cuff.position.set(0, 0.50, -0.28);
    [-0.42, 0.42].forEach((px) => {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.34), linenMatTex(0xffffff));
      pil.position.set(px, 0.60, -0.62); pil.rotation.x = 0.18; pil.castShadow = true;
      g.add(pil);
    });
    [[-0.80, -0.92], [0.80, -0.92], [-0.80, 0.92], [0.80, 0.92]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 1.76, 10), walnut);
      post.position.set(px, 0.88, pz); post.castShadow = true;
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), brass);
      finial.position.set(px, 1.78, pz);
      const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.11, 1.22, 10), std(0xfef9ef, { transparent: true, opacity: 0.78, roughness: 0.95 }));
      drape.position.set(px * 0.95, 1.08, pz * 0.95);
      g.add(post, finial, drape);
    });
    // Canopy top rails & sheer roof
    const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.05, 1.94), std(0xfef9ef, { transparent: true, opacity: 0.82, roughness: 0.95 }));
    canopy.position.y = 1.73; canopy.castShadow = true;
    const headBoard = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.72, 0.08), walnut);
    headBoard.position.set(0, 0.68, -0.92); headBoard.castShadow = true;
    g.add(frame, mattress, duvet, cuff, canopy, headBoard);
  } else if (furnId === "shop_lamp_arc") {
    const brass = std(0xf59e0b, { metalness: 0.82, roughness: 0.20 });
    const marble = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.14, 20), std(0xf1f5f9, { roughness: 0.28, metalness: 0.06 }));
    marble.position.set(-0.22, 0.07, 0); marble.castShadow = true; marble.receiveShadow = true;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.22, 0.14, 0),
      new THREE.Vector3(-0.24, 1.05, 0),
      new THREE.Vector3(-0.08, 1.62, 0),
      new THREE.Vector3(0.24, 1.72, 0),
      new THREE.Vector3(0.36, 1.54, 0)
    ]);
    const stem = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 10, false), brass);
    stem.castShadow = true;
    const shade = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), brass);
    shade.position.set(0.36, 1.44, 0); shade.castShadow = true;
    const innerGlow = new THREE.Mesh(new THREE.SphereGeometry(0.205, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), std(0xfef3c7, { side: THREE.BackSide, emissive: 0xfde047, emissiveIntensity: 0.75 }));
    innerGlow.position.set(0.36, 1.435, 0);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), std(0xfffbeb, { emissive: 0xfde047, emissiveIntensity: 1.0 }));
    bulb.position.set(0.36, 1.39, 0);
    g.add(marble, stem, shade, innerGlow, bulb);
  } else if (furnId === "shop_dining_set") {
    const whiteOak = woodMatTex(0xe5c39c, "white_oak");
    const top = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.065, 0.78), whiteOak);
    top.position.y = 0.68; top.castShadow = true; top.receiveShadow = true;
    const apron = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.06, 0.66), whiteOak);
    apron.position.y = 0.62;
    [[-0.48, -0.30], [0.48, -0.30], [-0.48, 0.30], [0.48, 0.30]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.020, 0.68, 10), whiteOak);
      leg.position.set(lx, 0.34, lz); leg.castShadow = true;
      g.add(leg);
    });
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.025, 14), oakMat);
    tray.position.set(0, 0.725, 0);
    const pot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), std(0xf8fafc, { roughness: 0.25 }));
    pot.position.set(-0.04, 0.79, 0);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.022, 0.05, 10), std(0x38bdf8, { roughness: 0.25 }));
    cup.position.set(0.07, 0.76, 0.04);
    [-0.74, 0.74].forEach((cx) => {
      const dir = cx < 0 ? -1 : 1;
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, 0.40), linenMatTex(0xfef3c7));
      seat.position.set(cx, 0.43, 0); seat.castShadow = true;
      const rail = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 8, 16, Math.PI), whiteOak);
      rail.rotation.set(Math.PI / 2, 0, dir < 0 ? Math.PI / 2 : -Math.PI / 2);
      rail.position.set(cx, 0.74, 0); rail.castShadow = true;
      [-0.15, 0.15].forEach((cz) => {
        const cl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.43, 8), whiteOak);
        cl.position.set(cx - dir * 0.12, 0.215, cz);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.74, 8), whiteOak);
        post.position.set(cx + dir * 0.15, 0.37, cz);
        g.add(cl, post);
      });
      g.add(seat, rail);
    });
    g.add(top, apron, tray, pot, cup);
  } else if (furnId === "shop_wardrobe") {
    const ash = woodMatTex(0xc89f74, "ash");
    const doorWood = woodMatTex(0xdcb88e, "ash_door");
    const brass = std(0xfbbf24, { metalness: 0.78 });
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.08, 0.58), oakMat);
    plinth.position.y = 0.04; plinth.castShadow = true;
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.56, 0.54), ash);
    body.position.y = 0.86; body.castShadow = true; body.receiveShadow = true;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.08, 0.62), oakMat);
    crown.position.y = 1.68; crown.castShadow = true;
    [-0.245, 0.245].forEach((dx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.44, 0.04), doorWood);
      frame.position.set(dx, 0.86, 0.27);
      for (let s = 0; s < 10; s++) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.03), ash);
        slat.position.set(dx, 0.32 + s * 0.12, 0.295); slat.rotation.x = 0.28;
        g.add(slat);
      }
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 8), brass);
      handle.position.set(dx + (dx < 0 ? 0.18 : -0.18), 0.86, 0.32);
      g.add(frame, handle);
    });
    g.add(plinth, body, crown);
  } else if (furnId === "shop_bathtub") {
    const porcelain = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.16, metalness: 0.04, clearcoat: 0.85, clearcoatRoughness: 0.12 });
    const brass = std(0xf59e0b, { metalness: 0.82, roughness: 0.22 });
    // Sculpted double-wall hollow bathtub using LatheGeometry
    const tubPts = [
      new THREE.Vector2(0.01, 0.12),
      new THREE.Vector2(0.34, 0.12),
      new THREE.Vector2(0.42, 0.44),
      new THREE.Vector2(0.46, 0.64),
      new THREE.Vector2(0.49, 0.67),
      new THREE.Vector2(0.43, 0.67),
      new THREE.Vector2(0.38, 0.44),
      new THREE.Vector2(0.30, 0.18),
      new THREE.Vector2(0.01, 0.18)
    ];
    const tub = new THREE.Mesh(new THREE.LatheGeometry(tubPts, 28), porcelain);
    tub.scale.set(1.75, 1, 1); tub.castShadow = true; tub.receiveShadow = true;

    // Realistic translucent rippling water + animated bubbles
    const waterMat = waterMatTex();
    const waterVol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.40, 0.33, 0.32, 24),
      new THREE.MeshPhysicalMaterial({ color: 0x0ea5e9, transparent: true, opacity: 0.42, roughness: 0.1, transmission: 0.4 })
    );
    waterVol.scale.set(1.68, 1, 0.96); waterVol.position.y = 0.38;
    const waterTop = new THREE.Mesh(new THREE.CircleGeometry(0.40, 28), waterMat);
    waterTop.rotation.x = -Math.PI / 2; waterTop.scale.set(1.68, 0.96, 1); waterTop.position.y = 0.55;

    const bubbles = [];
    const bubMat = new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.78, roughness: 0.05, clearcoat: 1 });
    for (let i = 0; i < 10; i++) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.032 + (i % 3) * 0.012, 10, 10), bubMat);
      const bx = (i - 4.5) * 0.11;
      const bz = Math.sin(i * 1.9) * 0.18;
      b.position.set(bx, 0.55, bz);
      bubbles.push({ mesh: b, baseY: 0.55, phase: i * 0.7 });
      g.add(b);
    }
    // Cute mini yellow rubber duck floating on water
    const duck = new THREE.Group();
    const dBody = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), std(0xfacc15, { roughness: 0.35 }));
    dBody.scale.set(1.25, 0.9, 0.95);
    const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), std(0xfacc15, { roughness: 0.35 }));
    dHead.position.set(0.045, 0.05, 0);
    const dBeak = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.035, 6), std(0xf97316));
    dBeak.rotation.z = -Math.PI / 2; dBeak.position.set(0.09, 0.048, 0);
    duck.add(dBody, dHead, dBeak);
    duck.position.set(0.24, 0.57, 0.05);
    g.add(duck);

    [[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), brass);
      foot.position.set(fx, 0.075, fz); foot.castShadow = true;
      g.add(foot);
    });
    const fCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.78, 0.62, 0),
      new THREE.Vector3(-0.78, 0.92, 0),
      new THREE.Vector3(-0.68, 0.96, 0),
      new THREE.Vector3(-0.62, 0.86, 0)
    ]);
    const faucet = new THREE.Mesh(new THREE.TubeGeometry(fCurve, 14, 0.022, 8, false), brass);
    g.add(tub, waterVol, waterTop, faucet);
    g.userData.animate = (tSec) => {
      waterTop.position.y = 0.55 + Math.sin(tSec * 2.6) * 0.008;
      waterMat.map.offset.x = (tSec * 0.08) % 1;
      waterMat.map.offset.y = (tSec * 0.05) % 1;
      duck.position.y = 0.57 + Math.sin(tSec * 3.1) * 0.014;
      duck.rotation.z = Math.sin(tSec * 2.2) * 0.08;
      bubbles.forEach((b) => {
        b.mesh.position.y = b.baseY + Math.abs(Math.sin(tSec * 2.4 + b.phase)) * 0.05;
      });
    };
  } else if (furnId === "shop_piano") {
    const ebony = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.14, metalness: 0.18, clearcoat: 0.9, clearcoatRoughness: 0.08 });
    const brass = std(0xfbbf24, { metalness: 0.82 });
    const backBox = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.20, 0.40), ebony);
    backBox.position.set(0, 0.62, -0.10); backBox.castShadow = true; backBox.receiveShadow = true;
    const topLid = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.05, 0.46), ebony);
    topLid.position.set(0, 1.24, -0.08); topLid.castShadow = true;
    const keyBed = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.12, 0.36), ebony);
    keyBed.position.set(0, 0.68, 0.22); keyBed.castShadow = true;
    // Curved cheek blocks
    [-0.66, 0.66].forEach((cx) => {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.20, 0.34), ebony);
      cheek.position.set(cx, 0.74, 0.22);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.62, 8), ebony);
      leg.position.set(cx * 0.92, 0.31, 0.32); leg.castShadow = true;
      g.add(cheek, leg);
    });
    const whiteKeys = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.04, 0.22), std(0xf8fafc, { roughness: 0.25 }));
    whiteKeys.position.set(0, 0.76, 0.24);
    for (let k = -5; k <= 5; k++) {
      if (k === 0 || k === 3 || k === -3) continue;
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.035, 0.13), std(0x020617));
      bk.position.set(k * 0.10, 0.79, 0.19);
      g.add(bk);
    }
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.24, 0.02), std(0xfef9ef));
    sheet.position.set(0, 1.00, 0.11); sheet.rotation.x = -0.18;
    const bench = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.32), std(0x451a03, { roughness: 0.55 }));
    bench.position.set(0, 0.44, 0.58); bench.castShadow = true;
    [[-0.30, 0.46], [0.30, 0.46], [-0.30, 0.70], [0.30, 0.70]].forEach(([bx, bz]) => {
      const bLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.40, 8), ebony);
      bLeg.position.set(bx, 0.20, bz);
      g.add(bLeg);
    });
    [-0.08, 0, 0.08].forEach((px) => {
      const pedal = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.03, 0.08), brass);
      pedal.position.set(px, 0.04, 0.14);
      g.add(pedal);
    });
    g.add(backBox, topLid, keyBed, whiteKeys, sheet, bench);
  } else if (furnId === "shop_fireplace") {
    const brick = brickMatTex();
    const oak = woodMatTex(0x8d5b32, "mantel_oak");
    const surround = new THREE.Mesh(new THREE.BoxGeometry(1.26, 1.06, 0.52), brick);
    surround.position.y = 0.53; surround.castShadow = true; surround.receiveShadow = true;
    const hearth = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.08, 0.68), std(0x475569, { roughness: 0.7 }));
    hearth.position.set(0, 0.04, 0.06); hearth.receiveShadow = true;
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.54, 0.38), brick);
    chimney.position.set(0, 1.32, -0.05); chimney.castShadow = true;
    const mantel = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.10, 0.60), oak);
    mantel.position.y = 1.08; mantel.castShadow = true;
    // Mantel decor: brass candlesticks
    [-0.46, 0.46].forEach((cx) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.045, 0.14, 8), std(0xf59e0b, { metalness: 0.8 }));
      stick.position.set(cx, 1.20, 0.12);
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.08, 8), std(0xfef9ef));
      candle.position.set(cx, 1.30, 0.12);
      g.add(stick, candle);
    });
    // Recessed firebox + charred firewood logs + glowing embers + animated multi-layer flames
    const firebox = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.62, 0.18), std(0x090d16, { roughness: 0.95 }));
    firebox.position.set(0, 0.37, 0.21);
    const emberBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.05, 12),
      std(0xea580c, { emissive: 0xdc2626, emissiveIntensity: 0.95 })
    );
    emberBed.position.set(0, 0.11, 0.24);
    [-0.10, 0.10].forEach((lx, i) => {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.42, 8), std(0x3e2723, { roughness: 0.92 }));
      log.rotation.set(0, i === 0 ? 0.42 : -0.42, Math.PI / 2);
      log.position.set(lx * 0.4, 0.16, 0.25);
      g.add(log);
    });
    const flames = [];
    [
      { x: -0.09, z: 0.24, r: 0.11, h: 0.32, col: 0xf97316, op: 0.85, ph: 0 },
      { x: 0.09, z: 0.25, r: 0.10, h: 0.28, col: 0xf97316, op: 0.85, ph: 1.7 },
      { x: 0, z: 0.26, r: 0.12, h: 0.38, col: 0xfbbf24, op: 0.90, ph: 0.8 },
      { x: 0, z: 0.27, r: 0.065, h: 0.22, col: 0xfef9c3, op: 0.95, ph: 2.3 }
    ].forEach((f) => {
      const fl = new THREE.Mesh(
        new THREE.ConeGeometry(f.r, f.h, 8),
        std(f.col, { emissive: f.col, emissiveIntensity: 1.1, transparent: true, opacity: f.op })
      );
      fl.position.set(f.x, 0.27, f.z);
      flames.push({ mesh: fl, baseY: 0.27, phase: f.ph });
      g.add(fl);
    });
    const fireLight = new THREE.PointLight(0xf97316, 1.35, 3.2);
    fireLight.position.set(0, 0.36, 0.48);
    g.add(surround, hearth, chimney, mantel, firebox, emberBed, fireLight);
    g.userData.animate = (tSec) => {
      flames.forEach((f) => {
        const s = 0.86 + Math.sin(tSec * 12 + f.phase) * 0.16 + Math.cos(tSec * 19 + f.phase) * 0.08;
        f.mesh.scale.set(0.95 + Math.sin(tSec * 9 + f.phase) * 0.08, s, 0.95);
        f.mesh.position.y = f.baseY + (s - 1) * 0.09;
      });
      fireLight.intensity = 1.2 + Math.sin(tSec * 14) * 0.28;
      emberBed.material.emissiveIntensity = 0.85 + Math.sin(tSec * 8) * 0.22;
    };
  } else if (furnId === "shop_plant_fiddle") {
    const potPts = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.17, 0),
      new THREE.Vector2(0.24, 0.20),
      new THREE.Vector2(0.25, 0.36),
      new THREE.Vector2(0.21, 0.36),
      new THREE.Vector2(0.19, 0.30),
      new THREE.Vector2(0.01, 0.30)
    ];
    const pot = new THREE.Mesh(new THREE.LatheGeometry(potPts, 20), std(0xf5f0e6, { roughness: 0.45 }));
    pot.castShadow = true; pot.receiveShadow = true;
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.04, 14), std(0x451a03));
    soil.position.y = 0.31;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.048, 0.78, 8), woodMatTex(0x78350f, "bark"));
    trunk.position.y = 0.68; trunk.castShadow = true;
    const leafDark = std(0x15803d, { roughness: 0.62 });
    const leafBright = std(0x22c55e, { roughness: 0.58 });
    [
      [0, 1.18, 0, 0.24, 0.1, 0],
      [-0.22, 0.98, 0.12, 0.22, 0.3, 0.4],
      [0.22, 0.94, -0.10, 0.22, -0.3, 1.5],
      [0.08, 0.82, 0.22, 0.20, 0.4, 2.7],
      [-0.12, 1.08, -0.20, 0.20, -0.35, 4.1],
      [0.14, 1.10, 0.16, 0.18, 0.25, 5.2]
    ].forEach(([lx, ly, lz, rx, tilt, rotY], idx) => {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(rx, 12, 10), idx % 2 === 0 ? leafBright : leafDark);
      leaf.scale.set(1.35, 0.24, 0.92);
      leaf.position.set(lx, ly, lz);
      leaf.rotation.set(tilt, rotY, 0.12);
      leaf.castShadow = true;
      g.add(leaf);
    });
    g.add(pot, soil, trunk);
  } else if (furnId === "shop_sponsor_box") {
    const walnut = woodMatTex(0x5c361e, "walnut");
    walnut.roughness = 0.44;
    const darkWalnut = woodMatTex(0x3b2010, "walnut");
    darkWalnut.roughness = 0.52;
    const brass = new THREE.MeshPhysicalMaterial({
      color: 0xf59e0b,
      metalness: 0.88,
      roughness: 0.20,
      clearcoat: 0.6,
      clearcoatRoughness: 0.18
    });
    const velvet = std(0x991b1b, { roughness: 0.94, metalness: 0.02 });
    const glassRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.36,
      roughness: 0.06,
      metalness: 0.05,
      transmission: 0.55,
      ior: 1.45
    });

    // 多層胡桃木展示台（底座、階梯線腳、主櫃體、上蓋）
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.08, 0.76), darkWalnut);
    plinth.position.y = 0.04; plinth.castShadow = true; plinth.receiveShadow = true;
    const midBase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.06, 0.66), walnut);
    midBase.position.y = 0.11; midBase.castShadow = true; midBase.receiveShadow = true;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.56), walnut);
    body.position.y = 0.31; body.castShadow = true; body.receiveShadow = true;
    const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.06, 0.64), darkWalnut);
    topTrim.position.y = 0.50; topTrim.castShadow = true; topTrim.receiveShadow = true;

    // 黃銅包邊、銘牌與投幣口飾條
    const brassRing = new THREE.Mesh(new THREE.BoxGeometry(0.655, 0.018, 0.655), brass);
    brassRing.position.y = 0.475;
    const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.11, 0.02), brass);
    plaque.position.set(0, 0.31, 0.286);
    const slotRim = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.02, 0.05), brass);
    slotRim.position.set(0, 0.538, 0.18);
    const slotHole = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.022), std(0x0f172a, { roughness: 0.9 }));
    slotHole.position.set(0, 0.541, 0.18);

    // 絨布展示墊與玻璃護環
    const velvetPad = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.035, 24), velvet);
    velvetPad.position.set(0, 0.545, -0.02); velvetPad.receiveShadow = true;
    const glassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.10, 24, 1, true), glassRimMat);
    glassCollar.position.set(0, 0.58, -0.02);

    // 展示台上方旋轉大金幣（高光澤金屬塗層＋立體外環＋雙面星芒浮雕）
    const coinMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      metalness: 0.92,
      roughness: 0.15,
      clearcoat: 0.88,
      clearcoatRoughness: 0.12,
      emissive: 0xd97706,
      emissiveIntensity: 0.16
    });
    const coinReliefMat = new THREE.MeshPhysicalMaterial({
      color: 0xfef08a,
      metalness: 0.90,
      roughness: 0.18,
      clearcoat: 0.85,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.22
    });
    const coinGroup = new THREE.Group();
    coinGroup.position.set(0, 0.88, -0.02);

    const coinDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.048, 32), coinMat);
    coinDisc.rotation.x = Math.PI / 2;
    coinDisc.castShadow = true;
    const coinRim = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.022, 12, 32), coinReliefMat);
    coinRim.castShadow = true;

    // 雙面浮雕內圈與十字星徽
    [-0.026, 0.026].forEach((fz) => {
      const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.011, 8, 28), coinReliefMat);
      innerRing.position.z = fz;
      const barV = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.16, 0.014), coinReliefMat);
      barV.position.z = fz;
      const barH = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.014), coinReliefMat);
      barH.position.z = fz;
      const centerGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 0), coinReliefMat);
      centerGem.scale.set(1, 1, 0.55);
      centerGem.position.z = fz + (fz > 0 ? 0.006 : -0.006);
      coinGroup.add(innerRing, barV, barH, centerGem);
    });
    coinGroup.add(coinDisc, coinRim);

    const coinGlow = new THREE.PointLight(0xfbbf24, 0.75, 2.2);
    coinGlow.position.set(0, 0.92, 0.15);

    const inner = new THREE.Group();
    inner.add(plinth, midBase, body, topTrim, brassRing, plaque, slotRim, slotHole, velvetPad, glassCollar, coinGroup, coinGlow);
    inner.scale.setScalar(2.0);
    g.add(inner);
    g.userData.animate = (tSec) => {
      coinGroup.rotation.y = tSec * 1.45;
      coinGroup.position.y = 0.88 + Math.sin(tSec * 2.2) * 0.032;
    };
  }

  return g;
}
