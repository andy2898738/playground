import * as THREE from "three";

export const KART_GARAGE = [
  {
    id: "formula",
    name: "烈焰 F1 廠車",
    icon: "🏎️",
    tag: "碳纖尾翼 · 極致流線",
    price: 0,
    color: 0xdc2626,
    accent: 0x1e293b
  },
  {
    id: "buggy",
    name: "沙灘越野吉普",
    icon: "🚙",
    tag: "防滾籠 · 越野大胎",
    price: 1500,
    color: 0xd97706,
    accent: 0x334155
  },
  {
    id: "banana",
    name: "黃金香蕉超跑",
    icon: "🍌",
    tag: "高光烤漆 · 惡搞鋼管底盤",
    price: 3500,
    color: 0xfacc15,
    accent: 0x713f12
  },
  {
    id: "bathtub",
    name: "皇家按摩浴缸車",
    icon: "🛁",
    tag: "陶瓷釉面 · 銅製蓮蓬頭",
    price: 6800,
    color: 0xf8fafc,
    accent: 0x38bdf8
  }
];

export function getKartSpec(kartId) {
  return KART_GARAGE.find((k) => k.id === kartId) || KART_GARAGE[0];
}

// Shared reusable materials for 60fps performance
const MAT_STEEL = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.28 });
const MAT_CHROME = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.95, roughness: 0.12 });
const MAT_CARBON = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.35, roughness: 0.45 });
const MAT_TIRE = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.05, roughness: 0.88 });
const MAT_ALLOY = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.18 });
const MAT_VISOR = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, metalness: 0.2, roughness: 0.08, clearcoat: 1.0 });

function buildDetailedWheel(radius, width, caliperColor, isOffroad = false) {
  const pivot = new THREE.Group();

  // Tire
  const tireGeo = new THREE.CylinderGeometry(radius, radius, width, 24);
  tireGeo.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeo, MAT_TIRE);
  pivot.add(tire);

  // Offroad tread ribs
  if (isOffroad) {
    const treadGeo = new THREE.BoxGeometry(width * 1.03, 0.08, 0.12);
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const rib = new THREE.Mesh(treadGeo, MAT_TIRE);
      rib.position.set(0, Math.cos(a) * radius, Math.sin(a) * radius);
      rib.rotation.x = a;
      tire.add(rib);
    }
  }

  // Alloy rim barrel
  const rimR = radius * 0.6;
  const rimGeo = new THREE.CylinderGeometry(rimR, rimR, width * 1.02, 18);
  rimGeo.rotateZ(Math.PI / 2);
  const rim = new THREE.Mesh(rimGeo, MAT_ALLOY);
  tire.add(rim);

  // 5-spoke star
  const spokeGeo = new THREE.BoxGeometry(width * 1.04, rimR * 1.75, 0.06);
  for (let s = 0; s < 5; s++) {
    const spoke = new THREE.Mesh(spokeGeo, MAT_CHROME);
    spoke.rotation.x = (s * Math.PI) / 5;
    tire.add(spoke);
  }

  // Brake caliper (non-spinning, attached to pivot)
  const calMat = new THREE.MeshStandardMaterial({ color: caliperColor, metalness: 0.5, roughness: 0.35 });
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(width * 0.5, radius * 0.48, radius * 0.36), calMat);
  caliper.position.set(0, radius * 0.18, -radius * 0.25);
  pivot.add(caliper);

  return { pivot, tire };
}

function buildDriver(suitColor) {
  const grp = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.6 });
  const helmetMat = new THREE.MeshPhysicalMaterial({
    color: suitColor,
    metalness: 0.3,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.48, 12), suitMat);
  torso.position.y = 0.24;
  grp.add(torso);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), helmetMat);
  head.position.y = 0.68;
  grp.add(head);

  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.37, 16, 10, -Math.PI * 0.35, Math.PI * 0.7, Math.PI * 0.28, Math.PI * 0.32),
    MAT_VISOR
  );
  visor.position.y = 0.68;
  visor.rotation.y = Math.PI * 0.5;
  grp.add(visor);

  return grp;
}

function buildBaseChassis(bodyGroup, caliperColor, isOffroad = false) {
  // Tubular steel floor & side rails
  const floor = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 2.05), MAT_CARBON);
  floor.position.y = 0.28;
  bodyGroup.add(floor);

  const railGeo = new THREE.CylinderGeometry(0.05, 0.05, 1.9, 8);
  railGeo.rotateX(Math.PI / 2);
  [-0.58, 0.58].forEach((x) => {
    const rail = new THREE.Mesh(railGeo, MAT_STEEL);
    rail.position.set(x, 0.32, 0);
    bodyGroup.add(rail);
  });

  // Suspension A-arms
  const armGeo = new THREE.BoxGeometry(1.62, 0.05, 0.08);
  [0.82, -0.82].forEach((z) => {
    const arm = new THREE.Mesh(armGeo, MAT_STEEL);
    arm.position.set(0, 0.34, z);
    bodyGroup.add(arm);
  });

  // Steering column + wheel
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.55, 8), MAT_STEEL);
  col.position.set(0, 0.66, 0.45);
  col.rotation.x = -0.55;
  bodyGroup.add(col);

  const steerWheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 16), MAT_CARBON);
  steerWheel.position.set(0, 0.86, 0.28);
  steerWheel.rotation.x = -0.45;
  bodyGroup.add(steerWheel);

  // Dual Chrome Exhaust Pipes
  const pipeGeo = new THREE.CylinderGeometry(0.075, 0.085, 0.65, 12);
  pipeGeo.rotateX(Math.PI / 2);
  [-0.32, 0.32].forEach((x) => {
    const pipe = new THREE.Mesh(pipeGeo, MAT_CHROME);
    pipe.position.set(x, 0.44, -1.25);
    bodyGroup.add(pipe);
  });

  // 4 Detailed Wheels
  const fR = isOffroad ? 0.42 : 0.34;
  const rR = isOffroad ? 0.46 : 0.37;
  const fW = isOffroad ? 0.34 : 0.28;
  const rW = isOffroad ? 0.40 : 0.34;

  const offsets = [
    [-0.86, fR, 0.82, true, fR, fW],
    [0.86, fR, 0.82, true, fR, fW],
    [-0.90, rR, -0.82, false, rR, rW],
    [0.90, rR, -0.82, false, rR, rW]
  ];
  const wheels = [];
  offsets.forEach(([x, y, z, isFront, rad, wid]) => {
    const { pivot, tire } = buildDetailedWheel(rad, wid, caliperColor, isOffroad);
    pivot.position.set(x, y, z);
    bodyGroup.add(pivot);
    wheels.push({ pivot, wMesh: tire, isFront });
  });

  return wheels;
}

export function buildDetailedKartMesh(kartId, fallbackColor = 0x38bdf8) {
  const spec = getKartSpec(kartId);
  const root = new THREE.Group();

  // Blob shadow
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.45, 20),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.36 })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.05;
  root.add(shadow);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isOffroad = spec.id === "buggy";
  const wheels = buildBaseChassis(bodyGroup, spec.id === "formula" ? 0xef4444 : spec.color, isOffroad);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: spec.id === "formula" && fallbackColor !== 0x38bdf8 ? fallbackColor : spec.color,
    metalness: spec.id === "formula" ? 0.45 : 0.15,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08
  });

  if (spec.id === "formula") {
    // Sleek F1 nose cone + sidepods + carbon rear wing
    const monocoque = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 1.85), paintMat);
    monocoque.position.set(0, 0.48, 0.05);
    bodyGroup.add(monocoque);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.15, 16), paintMat);
    nose.rotation.x = Math.PI / 2;
    nose.scale.set(1.1, 1.0, 0.52);
    nose.position.set(0, 0.42, 1.32);
    bodyGroup.add(nose);

    const frontWing = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.07, 0.36), MAT_CARBON);
    frontWing.position.set(0, 0.24, 1.58);
    bodyGroup.add(frontWing);

    [-0.56, 0.56].forEach((x) => {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 1.1), paintMat);
      pod.position.set(x, 0.44, -0.05);
      bodyGroup.add(pod);
    });

    const wingPylon = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.45, 0.28), MAT_CARBON);
    wingPylon.position.set(0, 0.85, -1.05);
    bodyGroup.add(wingPylon);

    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.1, 0.44), MAT_CARBON);
    rearWing.position.set(0, 1.08, -1.08);
    bodyGroup.add(rearWing);

    const driver = buildDriver(spec.color);
    driver.position.set(0, 0.46, -0.15);
    bodyGroup.add(driver);
  } else if (spec.id === "buggy") {
    // Off-road desert buggy with roll cage & roof spotlights
    const tub = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.48, 2.05), paintMat);
    tub.position.set(0, 0.54, 0);
    bodyGroup.add(tub);

    const bumper = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.35, 10), MAT_STEEL);
    bumper.rotation.z = Math.PI / 2;
    bumper.position.set(0, 0.45, 1.25);
    bodyGroup.add(bumper);

    // Roll cage
    const barGeo = new THREE.CylinderGeometry(0.045, 0.045, 1.35, 8);
    [-0.52, 0.52].forEach((x) => {
      const post = new THREE.Mesh(barGeo, MAT_STEEL);
      post.position.set(x, 1.08, -0.15);
      post.rotation.x = 0.22;
      bodyGroup.add(post);
    });
    const roofBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 8), MAT_STEEL);
    roofBar.rotation.z = Math.PI / 2;
    roofBar.position.set(0, 1.62, -0.05);
    bodyGroup.add(roofBar);

    // Roof spotlights
    const lampMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
    [-0.28, 0.28].forEach((x) => {
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.14, 12), MAT_CARBON);
      housing.rotation.x = Math.PI / 2;
      housing.position.set(x, 1.72, 0.02);
      bodyGroup.add(housing);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.10, 12), lampMat);
      lens.position.set(x, 1.72, 0.10);
      bodyGroup.add(lens);
    });

    // Rear spare tire
    const spare = buildDetailedWheel(0.36, 0.24, spec.accent, true);
    spare.pivot.rotation.y = Math.PI / 2;
    spare.pivot.position.set(0, 0.85, -1.15);
    bodyGroup.add(spare.pivot);

    const driver = buildDriver(0xea580c);
    driver.position.set(0, 0.56, -0.1);
    bodyGroup.add(driver);
  } else if (spec.id === "banana") {
    // Realistic glossy curved banana supercar on steel kart chassis
    const bananaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.58, 1.55),
      new THREE.Vector3(0, 0.42, 0.65),
      new THREE.Vector3(0, 0.45, -0.45),
      new THREE.Vector3(0, 0.88, -1.38)
    ]);
    const bananaGeo = new THREE.TubeGeometry(bananaCurve, 28, 0.44, 16, false);
    const bananaMesh = new THREE.Mesh(bananaGeo, paintMat);
    bananaMesh.scale.set(1.25, 0.85, 1);
    bodyGroup.add(bananaMesh);

    const tipMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.7 });
    const frontTip = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.36, 12), tipMat);
    frontTip.rotation.x = Math.PI * 0.42;
    frontTip.position.set(0, 0.56, 1.68);
    bodyGroup.add(frontTip);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.18, 0.42, 12), tipMat);
    stem.rotation.x = -0.55;
    stem.position.set(0, 0.98, -1.52);
    bodyGroup.add(stem);

    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.08, 0.34), MAT_CARBON);
    rearWing.position.set(0, 0.96, -1.12);
    bodyGroup.add(rearWing);

    const driver = buildDriver(0xfacc15);
    driver.position.set(0, 0.52, -0.05);
    bodyGroup.add(driver);
  } else {
    // Bathtub: Porcelain-white tub shell, brass faucet, shower-head, iridescent soap foam
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.08,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.18 });
    const foamMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.15,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.9
    });

    const tubOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.56, 0.62, 24), porcelainMat);
    tubOuter.scale.set(1.0, 1.0, 1.55);
    tubOuter.position.set(0, 0.62, 0.02);
    bodyGroup.add(tubOuter);

    const tubRim = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.075, 12, 28), porcelainMat);
    tubRim.rotation.x = Math.PI / 2;
    tubRim.scale.set(1.0, 1.55, 1.0);
    tubRim.position.set(0, 0.93, 0.02);
    bodyGroup.add(tubRim);

    // Chrome/brass gooseneck faucet at front
    const faucetPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.52, 10), brassMat);
    faucetPipe.position.set(0, 1.15, 0.88);
    bodyGroup.add(faucetPipe);

    const showerHead = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 14), brassMat);
    showerHead.rotation.x = -Math.PI * 0.35;
    showerHead.position.set(0, 1.38, 0.78);
    bodyGroup.add(showerHead);

    // Soap bubbles inside tub
    const bubbleGeo = new THREE.SphereGeometry(0.16, 12, 10);
    [[-0.25, 0.92, 0.45], [0.28, 0.95, 0.38], [0, 0.94, 0.62], [-0.32, 0.91, -0.35], [0.3, 0.93, -0.4]].forEach(([x, y, z]) => {
      const b = new THREE.Mesh(bubbleGeo, foamMat);
      b.position.set(x, y, z);
      bodyGroup.add(b);
    });

    const driver = buildDriver(0x38bdf8);
    driver.position.set(0, 0.62, -0.1);
    bodyGroup.add(driver);
  }

  // Nitro exhaust flames
  const flameGeo = new THREE.ConeGeometry(0.20, 0.95, 10);
  flameGeo.rotateX(-Math.PI / 2);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-0.32, 0.44, -1.78);
  flameL.visible = false;
  bodyGroup.add(flameL);

  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(0.32, 0.44, -1.78);
  flameR.visible = false;
  bodyGroup.add(flameR);

  // Shield dome
  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.75, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.32, wireframe: true })
  );
  shieldMesh.position.y = 0.88;
  shieldMesh.visible = false;
  root.add(shieldMesh);

  // Bubble trap
  const bubbleMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.85, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0x60a5fa, transparent: true, opacity: 0.45 })
  );
  bubbleMesh.position.y = 1.0;
  bubbleMesh.visible = false;
  root.add(bubbleMesh);

  return {
    root,
    bodyGroup,
    wheels,
    flameL,
    flameR,
    flameMat,
    shieldMesh,
    bubbleMesh
  };
}
