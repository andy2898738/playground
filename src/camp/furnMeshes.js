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
  craft_gazebo: { halfW: 1.25, halfD: 1.25, radius: 1.55 }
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
  }

  return g;
}
