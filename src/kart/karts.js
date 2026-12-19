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

// Shared reusable PBR materials for 60fps performance
const MAT_STEEL = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.82, roughness: 0.26 });
const MAT_DARK_METAL = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.35 });
const MAT_CHROME = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.96, roughness: 0.1 });
const MAT_CARBON = new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.35, roughness: 0.42 });
const MAT_TIRE = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.06, roughness: 0.88 });
const MAT_TIRE_SIDE = new THREE.MeshStandardMaterial({ color: 0x1f2937, metalness: 0.05, roughness: 0.82 });
const MAT_ALLOY = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.18 });
const MAT_VISOR = new THREE.MeshPhysicalMaterial({ color: 0x090d16, metalness: 0.25, roughness: 0.06, clearcoat: 1.0 });
const MAT_SEAT = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.78, metalness: 0.1 });
const MAT_GLOVE = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
const MAT_LAMP_WARM = new THREE.MeshBasicMaterial({ color: 0xfef08a });
const MAT_LAMP_RED = new THREE.MeshBasicMaterial({ color: 0xef4444 });
const MAT_BORE = new THREE.MeshBasicMaterial({ color: 0x030712 });

function buildDetailedWheel(radius, width, caliperColor, isOffroad = false, sideSign = 1) {
  const pivot = new THREE.Group();
  const tire = new THREE.Group();
  pivot.add(tire);

  // Rounded tire carcass using LatheGeometry (zero flat-cylinder edges)
  const rimR = radius * 0.58;
  const hw = width * 0.5;
  const profile = [
    new THREE.Vector2(rimR * 0.92, -hw * 0.88),
    new THREE.Vector2(radius * 0.86, -hw),
    new THREE.Vector2(radius, -hw * 0.72),
    new THREE.Vector2(radius, hw * 0.72),
    new THREE.Vector2(radius * 0.86, hw),
    new THREE.Vector2(rimR * 0.92, hw * 0.88)
  ];
  const tireGeo = new THREE.LatheGeometry(profile, 28);
  tireGeo.rotateZ(Math.PI / 2);
  const tireMesh = new THREE.Mesh(tireGeo, MAT_TIRE);
  tire.add(tireMesh);

  // Subtle sidewall ring
  const swRingGeo = new THREE.TorusGeometry(radius * 0.76, radius * 0.03, 8, 28);
  swRingGeo.rotateY(Math.PI / 2);
  const swRing = new THREE.Mesh(swRingGeo, MAT_TIRE_SIDE);
  swRing.position.x = sideSign * (hw * 0.86);
  tire.add(swRing);

  // Offroad tread lugs cleanly seated on outer circumference
  if (isOffroad) {
    const lugGeo = new THREE.BoxGeometry(width * 0.74, 0.055, 0.11);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const lug = new THREE.Mesh(lugGeo, MAT_TIRE_SIDE);
      lug.position.set(0, Math.cos(a) * (radius + 0.015), Math.sin(a) * (radius + 0.015));
      lug.rotation.x = a;
      tire.add(lug);
    }
  }

  // Deep-dish alloy rim barrel + outer lip
  const rimBarrelGeo = new THREE.CylinderGeometry(rimR, rimR * 0.95, width * 0.74, 22, 1, true);
  rimBarrelGeo.rotateZ(Math.PI / 2);
  tire.add(new THREE.Mesh(rimBarrelGeo, MAT_DARK_METAL));

  const outerLipGeo = new THREE.TorusGeometry(rimR, 0.032, 10, 24);
  outerLipGeo.rotateY(Math.PI / 2);
  const outerLip = new THREE.Mesh(outerLipGeo, MAT_CHROME);
  outerLip.position.x = sideSign * (hw * 0.72);
  tire.add(outerLip);

  // Sculpted 5-spoke star recessed cleanly inside the outer lip (no z-fighting)
  const spokeX = sideSign * (hw * 0.56);
  const spokeGeo = new THREE.BoxGeometry(0.038, rimR * 1.72, 0.065);
  for (let s = 0; s < 5; s++) {
    const spoke = new THREE.Mesh(spokeGeo, MAT_ALLOY);
    spoke.position.x = spokeX;
    spoke.rotation.x = (s * Math.PI) / 5;
    tire.add(spoke);
  }

  // Center hub cap
  const hubGeo = new THREE.CylinderGeometry(rimR * 0.28, rimR * 0.32, 0.06, 14);
  hubGeo.rotateZ(Math.PI / 2);
  const hub = new THREE.Mesh(hubGeo, MAT_CHROME);
  hub.position.x = sideSign * (hw * 0.62);
  tire.add(hub);

  // Inboard brake disc + caliper (positioned strictly inboard of rim so it never clips)
  const discX = -sideSign * (hw * 0.36);
  const discGeo = new THREE.CylinderGeometry(rimR * 0.72, rimR * 0.72, 0.025, 18);
  discGeo.rotateZ(Math.PI / 2);
  const disc = new THREE.Mesh(discGeo, MAT_STEEL);
  disc.position.x = discX;
  tire.add(disc);

  const calMat = new THREE.MeshStandardMaterial({ color: caliperColor, metalness: 0.45, roughness: 0.32 });
  const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.08, rimR * 0.44, rimR * 0.34), calMat);
  caliper.position.set(discX, rimR * 0.28, -rimR * 0.28);
  pivot.add(caliper);

  return { pivot, tire };
}

function buildRacingSeat() {
  const seat = new THREE.Group();
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.09, 0.48), MAT_SEAT);
  base.position.set(0, 0.05, 0.02);
  seat.add(base);

  const back = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.54, 0.1), MAT_SEAT);
  back.position.set(0, 0.3, -0.22);
  back.rotation.x = -0.2;
  seat.add(back);

  const headRest = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.18, 0.09), MAT_SEAT);
  headRest.position.set(0, 0.62, -0.28);
  headRest.rotation.x = -0.12;
  seat.add(headRest);

  [-0.26, 0.26].forEach((x) => {
    const bolster = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.32, 0.36), MAT_SEAT);
    bolster.position.set(x, 0.19, -0.02);
    seat.add(bolster);
  });
  return seat;
}

function buildDriver(suitColor) {
  const grp = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.52 });
  const helmetMat = new THREE.MeshPhysicalMaterial({
    color: suitColor,
    metalness: 0.28,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });

  // Racing bucket seat behind driver
  const seat = buildRacingSeat();
  seat.position.set(0, -0.04, -0.02);
  grp.add(seat);

  // Sculpted torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.24, 0.42, 14), suitMat);
  torso.position.set(0, 0.24, 0);
  torso.rotation.x = 0.08;
  grp.add(torso);

  // Shoulder pads + arms reaching forward to steering wheel
  [-0.23, 0.23].forEach((x, idx) => {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 10), suitMat);
    shoulder.position.set(x, 0.39, 0.02);
    grp.add(shoulder);

    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.36, 10), suitMat);
    arm.position.set(x * 0.85, 0.36, 0.2);
    arm.rotation.x = Math.PI * 0.44;
    arm.rotation.z = idx === 0 ? -0.18 : 0.18;
    grp.add(arm);

    const glove = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), MAT_GLOVE);
    glove.position.set(x * 0.68, 0.34, 0.37);
    grp.add(glove);
  });

  // Full-face racing helmet
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 22, 18), helmetMat);
  head.position.set(0, 0.66, 0.01);
  head.scale.set(0.96, 1.02, 1.05);
  grp.add(head);

  // Helmet rear aero spoiler
  const hSpoiler = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.05, 0.14), MAT_CARBON);
  hSpoiler.position.set(0, 0.78, -0.28);
  hSpoiler.rotation.x = 0.25;
  grp.add(hSpoiler);

  // Curved visor cleanly offset outside helmet shell (no z-fighting)
  const visor = new THREE.Mesh(
    new THREE.SphereGeometry(0.335, 18, 12, -Math.PI * 0.34, Math.PI * 0.68, Math.PI * 0.30, Math.PI * 0.28),
    MAT_VISOR
  );
  visor.position.set(0, 0.66, 0.02);
  visor.rotation.y = Math.PI * 0.5;
  grp.add(visor);

  return grp;
}

function buildSteeringRig(y = 0.82, z = 0.34) {
  const rig = new THREE.Group();
  const col = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.44, 10), MAT_STEEL);
  col.position.set(0, y - 0.16, z + 0.14);
  col.rotation.x = -0.62;
  rig.add(col);

  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 10, 20), MAT_CARBON);
  wheel.position.set(0, y, z);
  wheel.rotation.x = -0.45;
  rig.add(wheel);

  const centerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12), MAT_DARK_METAL);
  centerHub.position.set(0, y, z);
  centerHub.rotation.x = Math.PI / 2 - 0.45;
  rig.add(centerHub);

  return rig;
}

function buildBaseChassis(bodyGroup, caliperColor, isOffroad = false) {
  // Tapered carbon undertray floor (stays cleanly inside wheelbase)
  const floor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.09, 2.04), MAT_CARBON);
  floor.position.y = 0.24;
  bodyGroup.add(floor);

  // Side nerf rails
  const railGeo = new THREE.CylinderGeometry(0.042, 0.042, 1.68, 10);
  railGeo.rotateX(Math.PI / 2);
  [-0.54, 0.54].forEach((x) => {
    const rail = new THREE.Mesh(railGeo, MAT_STEEL);
    rail.position.set(x, 0.28, 0);
    bodyGroup.add(rail);
  });

  // Angled A-arm suspension links to each wheel hub
  const armGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.62, 8);
  armGeo.rotateZ(Math.PI / 2);
  [-1, 1].forEach((sx) => {
    [0.82, -0.82].forEach((z) => {
      const upperArm = new THREE.Mesh(armGeo, MAT_DARK_METAL);
      upperArm.position.set(sx * 0.54, 0.34, z);
      bodyGroup.add(upperArm);

      const lowerArm = new THREE.Mesh(armGeo, MAT_STEEL);
      lowerArm.position.set(sx * 0.54, 0.26, z);
      bodyGroup.add(lowerArm);
    });
  });

  // Dual Chrome Exhaust Pipes with dark hollow inner bore
  const pipeGeo = new THREE.CylinderGeometry(0.068, 0.078, 0.58, 14);
  pipeGeo.rotateX(Math.PI / 2);
  const boreGeo = new THREE.CircleGeometry(0.052, 12);
  boreGeo.rotateY(Math.PI);
  [-0.3, 0.3].forEach((x) => {
    const pipe = new THREE.Mesh(pipeGeo, MAT_CHROME);
    pipe.position.set(x, 0.4, -1.24);
    bodyGroup.add(pipe);

    const bore = new THREE.Mesh(boreGeo, MAT_BORE);
    bore.position.set(x, 0.4, -1.535);
    bodyGroup.add(bore);
  });

  // 4 Detailed Wheels
  const fR = isOffroad ? 0.41 : 0.34;
  const rR = isOffroad ? 0.45 : 0.37;
  const fW = isOffroad ? 0.34 : 0.28;
  const rW = isOffroad ? 0.40 : 0.34;

  const offsets = [
    [-0.86, fR, 0.82, true, fR, fW, -1],
    [0.86, fR, 0.82, true, fR, fW, 1],
    [-0.90, rR, -0.82, false, rR, rW, -1],
    [0.90, rR, -0.82, false, rR, rW, 1]
  ];
  const wheels = [];
  offsets.forEach(([x, y, z, isFront, rad, wid, sideSign]) => {
    const { pivot, tire } = buildDetailedWheel(rad, wid, caliperColor, isOffroad, sideSign);
    pivot.position.set(x, y, z);
    bodyGroup.add(pivot);
    wheels.push({ pivot, wMesh: tire, isFront });
  });

  return wheels;
}

export function buildDetailedKartMesh(kartId, fallbackColor = 0x38bdf8) {
  const spec = getKartSpec(kartId);
  const root = new THREE.Group();

  // Blob shadow cleanly above track surface without z-fighting
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.48, 24),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.34, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.04;
  root.add(shadow);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const isOffroad = spec.id === "buggy";
  const wheels = buildBaseChassis(bodyGroup, spec.id === "formula" ? 0xef4444 : spec.color, isOffroad);

  const paintMat = new THREE.MeshPhysicalMaterial({
    color: spec.id === "formula" && fallbackColor !== 0x38bdf8 ? fallbackColor : spec.color,
    metalness: spec.id === "formula" ? 0.42 : 0.16,
    roughness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06
  });

  if (spec.id === "formula") {
    // Sculpted F1 monocoque side-profile via ExtrudeGeometry
    const f1Shape = new THREE.Shape();
    f1Shape.moveTo(-1.18, 0.28);
    f1Shape.lineTo(0.85, 0.28);
    f1Shape.quadraticCurveTo(1.52, 0.30, 1.72, 0.36);
    f1Shape.lineTo(1.66, 0.46);
    f1Shape.quadraticCurveTo(1.05, 0.58, 0.52, 0.62);
    f1Shape.lineTo(0.15, 0.56);
    f1Shape.lineTo(-0.35, 0.56);
    f1Shape.lineTo(-0.55, 0.88);
    f1Shape.quadraticCurveTo(-0.88, 0.86, -1.16, 0.56);
    f1Shape.closePath();

    const monoGeo = new THREE.ExtrudeGeometry(f1Shape, {
      depth: 0.68,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.06,
      bevelSegments: 3
    });
    monoGeo.center();
    // Orient extruded length along Z and height along Y
    monoGeo.rotateY(-Math.PI / 2);
    const monoMesh = new THREE.Mesh(monoGeo, paintMat);
    monoMesh.position.set(0, 0.54, 0.14);
    bodyGroup.add(monoMesh);

    // Sculpted aero sidepods with recessed dark intakes
    [-0.50, 0.50].forEach((x, idx) => {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 1.05), paintMat);
      pod.position.set(x, 0.44, -0.08);
      bodyGroup.add(pod);

      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.22, 0.06), MAT_CARBON);
      intake.position.set(x, 0.44, 0.46);
      bodyGroup.add(intake);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.08, 0.92), MAT_CHROME);
      stripe.position.set(x + (idx === 0 ? -0.145 : 0.145), 0.46, -0.08);
      bodyGroup.add(stripe);
    });

    // Multi-element Front Wing with curved endplates
    const frontWing = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.055, 0.34), MAT_CARBON);
    frontWing.position.set(0, 0.24, 1.62);
    bodyGroup.add(frontWing);

    const frontFlap = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.04, 0.14), paintMat);
    frontFlap.position.set(0, 0.29, 1.52);
    frontFlap.rotation.x = 0.25;
    bodyGroup.add(frontFlap);

    [-0.88, 0.88].forEach((x) => {
      const ep = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.18, 0.38), MAT_CARBON);
      ep.position.set(x, 0.30, 1.60);
      bodyGroup.add(ep);
    });

    // Twin-pillar Rear Wing + DRS upper flap + rear rain LED
    [-0.24, 0.24].forEach((x) => {
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.24), MAT_CARBON);
      pylon.position.set(x, 0.84, -1.06);
      bodyGroup.add(pylon);
    });

    const rearMain = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.065, 0.36), MAT_CARBON);
    rearMain.position.set(0, 1.06, -1.08);
    bodyGroup.add(rearMain);

    const rearFlap = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.05, 0.18), paintMat);
    rearFlap.position.set(0, 1.13, -1.18);
    rearFlap.rotation.x = 0.35;
    bodyGroup.add(rearFlap);

    [-0.84, 0.84].forEach((x) => {
      const rEp = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.44), MAT_CARBON);
      rEp.position.set(x, 1.04, -1.10);
      bodyGroup.add(rEp);
    });

    const rainLed = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.08, 0.04), MAT_LAMP_RED);
    rainLed.position.set(0, 0.44, -1.18);
    bodyGroup.add(rainLed);

    bodyGroup.add(buildSteeringRig(0.76, 0.38));

    const driver = buildDriver(spec.color);
    driver.position.set(0, 0.46, -0.14);
    bodyGroup.add(driver);
  } else if (spec.id === "buggy") {
    // Sculpted Desert Buggy body with sloped hood & flared fenders
    const buggyShape = new THREE.Shape();
    buggyShape.moveTo(-1.05, 0.30);
    buggyShape.lineTo(1.12, 0.30);
    buggyShape.lineTo(1.18, 0.56);
    buggyShape.lineTo(0.45, 0.72);
    buggyShape.lineTo(0.12, 0.58);
    buggyShape.lineTo(-0.48, 0.58);
    buggyShape.lineTo(-0.72, 0.80);
    buggyShape.lineTo(-1.08, 0.74);
    buggyShape.closePath();

    const tubGeo = new THREE.ExtrudeGeometry(buggyShape, {
      depth: 1.02,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelSegments: 2
    });
    tubGeo.center();
    tubGeo.rotateY(-Math.PI / 2);
    const tubMesh = new THREE.Mesh(tubGeo, paintMat);
    tubMesh.position.set(0, 0.56, 0.04);
    bodyGroup.add(tubMesh);

    // Front grille + twin headlights + tubular bull-bar
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.06), MAT_CARBON);
    grille.position.set(0, 0.54, 1.24);
    bodyGroup.add(grille);

    [-0.32, 0.32].forEach((x) => {
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 14), MAT_CHROME);
      bezel.rotation.x = Math.PI / 2;
      bezel.position.set(x, 0.56, 1.23);
      bodyGroup.add(bezel);

      const glow = new THREE.Mesh(new THREE.CircleGeometry(0.085, 14), MAT_LAMP_WARM);
      glow.position.set(x, 0.56, 1.27);
      bodyGroup.add(glow);
    });

    const bullBar = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.56, 0.36, 1.26),
          new THREE.Vector3(-0.44, 0.64, 1.36),
          new THREE.Vector3(0.44, 0.64, 1.36),
          new THREE.Vector3(0.56, 0.36, 1.26)
        ]),
        18,
        0.042,
        10,
        false
      ),
      MAT_STEEL
    );
    bodyGroup.add(bullBar);

    // Continuous tubular Roll Cage (smooth TubeGeometry, zero poking ends!)
    [-0.48, 0.48].forEach((x) => {
      const archCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, 0.66, 0.48),
        new THREE.Vector3(x * 0.94, 1.48, 0.14),
        new THREE.Vector3(x * 0.94, 1.50, -0.34),
        new THREE.Vector3(x, 0.72, -0.96)
      ]);
      bodyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(archCurve, 22, 0.042, 10, false), MAT_STEEL));
    });

    const roofCross = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.92, 10), MAT_STEEL);
    roofCross.rotation.z = Math.PI / 2;
    roofCross.position.set(0, 1.49, 0.04);
    bodyGroup.add(roofCross);

    // 3 Roof Rally Spotlights cleanly mounted on roofCross
    [-0.28, 0, 0.28].forEach((x) => {
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.13, 14), MAT_CARBON);
      housing.rotation.x = Math.PI / 2;
      housing.position.set(x, 1.59, 0.06);
      bodyGroup.add(housing);

      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 14), MAT_LAMP_WARM);
      lens.position.set(x, 1.59, 0.13);
      bodyGroup.add(lens);
    });

    // Rear spare tire cleanly mounted behind body (clear of exhausts & tub)
    const spareMount = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.26), MAT_STEEL);
    spareMount.position.set(0, 0.74, -1.06);
    bodyGroup.add(spareMount);

    const spare = buildDetailedWheel(0.34, 0.22, spec.accent, true, 1);
    spare.pivot.rotation.y = Math.PI / 2;
    spare.pivot.rotation.x = 0.18;
    spare.pivot.position.set(0, 0.86, -1.24);
    bodyGroup.add(spare.pivot);

    bodyGroup.add(buildSteeringRig(0.84, 0.36));

    const driver = buildDriver(0xea580c);
    driver.position.set(0, 0.56, -0.10);
    bodyGroup.add(driver);
  } else if (spec.id === "banana") {
    // Helper: watertight tapered curved tube (closed caps, zero hollow holes or scale mismatch)
    const buildTaperedCurveGeo = (curve, segs, radSegs, radiusFn, sx = 1.18, sy = 0.84) => {
      const frames = curve.computeFrenetFrames(segs, false);
      const positions = [];
      const uvs = [];
      const indices = [];
      const P = new THREE.Vector3();
      const N = new THREE.Vector3();
      const B = new THREE.Vector3();
      const V = new THREE.Vector3();

      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        curve.getPointAt(t, P);
        N.copy(frames.normals[i]);
        B.copy(frames.binormals[i]);
        const r = Math.max(0.001, radiusFn(t));
        for (let j = 0; j <= radSegs; j++) {
          const theta = (j / radSegs) * Math.PI * 2;
          const cos = Math.cos(theta);
          const sin = Math.sin(theta);
          V.copy(P)
            .addScaledVector(N, cos * r * sy)
            .addScaledVector(B, sin * r * sx);
          positions.push(V.x, V.y, V.z);
          uvs.push(j / radSegs, t);
        }
      }

      const row = radSegs + 1;
      for (let i = 0; i < segs; i++) {
        for (let j = 0; j < radSegs; j++) {
          const a = i * row + j;
          const b = (i + 1) * row + j;
          const c = (i + 1) * row + (j + 1);
          const d = i * row + (j + 1);
          indices.push(a, b, d, b, c, d);
        }
      }

      // Close start & end caps
      const startCenterIdx = positions.length / 3;
      const p0 = curve.getPointAt(0);
      positions.push(p0.x, p0.y, p0.z);
      uvs.push(0.5, 0);
      for (let j = 0; j < radSegs; j++) {
        indices.push(startCenterIdx, j + 1, j);
      }

      const endCenterIdx = positions.length / 3;
      const p1 = curve.getPointAt(1);
      positions.push(p1.x, p1.y, p1.z);
      uvs.push(0.5, 1);
      const lastBase = segs * row;
      for (let j = 0; j < radSegs; j++) {
        indices.push(endCenterIdx, lastBase + j, lastBase + j + 1);
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
      geo.setIndex(indices);
      geo.computeVertexNormals();
      return geo;
    };

    // Carbon open cockpit tub
    const cockpitTub = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.24, 1.18), MAT_CARBON);
    cockpitTub.position.set(0, 0.42, -0.02);
    bodyGroup.add(cockpitTub);

    // Front banana nose: watertight tapered curve from cowl to tip
    const frontCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.42, 0.42),
      new THREE.Vector3(0, 0.46, 0.96),
      new THREE.Vector3(0, 0.56, 1.38),
      new THREE.Vector3(0, 0.68, 1.62)
    ]);
    const frontGeo = buildTaperedCurveGeo(frontCurve, 22, 20, (t) => 0.38 * (1 - 0.84 * Math.pow(t, 1.4)));
    bodyGroup.add(new THREE.Mesh(frontGeo, paintMat));

    // Rear banana tail: watertight tapered curve from behind seat to stem
    const rearCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.44, -0.46),
      new THREE.Vector3(0, 0.56, -0.92),
      new THREE.Vector3(0, 0.78, -1.26),
      new THREE.Vector3(0, 1.04, -1.44)
    ]);
    const rearGeo = buildTaperedCurveGeo(rearCurve, 22, 20, (t) => 0.36 * (1 - 0.72 * Math.pow(t, 1.35)));
    bodyGroup.add(new THREE.Mesh(rearGeo, paintMat));

    // Side peeled-banana aero skirts
    [-0.46, 0.46].forEach((x, idx) => {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.20, 1.22), paintMat);
      skirt.position.set(x, 0.42, -0.02);
      skirt.rotation.z = idx === 0 ? 0.22 : -0.22;
      bodyGroup.add(skirt);
    });

    // Flush brown tip on front nose & curved stem on rear tail
    const tipMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.68 });
    const frontTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 14, 12), tipMat);
    frontTip.scale.set(1.0, 0.9, 1.5);
    frontTip.position.set(0, 0.69, 1.63);
    frontTip.rotation.x = -0.35;
    bodyGroup.add(frontTip);

    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.02, -1.43),
      new THREE.Vector3(0, 1.18, -1.52),
      new THREE.Vector3(0, 1.30, -1.56)
    ]);
    const stemGeo = buildTaperedCurveGeo(stemCurve, 10, 12, (t) => 0.11 * (1 - 0.35 * t), 1.0, 1.0);
    bodyGroup.add(new THREE.Mesh(stemGeo, tipMat));

    // Rear wing mounted on wide outboard struts clear of banana tail
    [-0.44, 0.44].forEach((x) => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.68, 0.14), MAT_CARBON);
      strut.position.set(x, 0.82, -1.08);
      bodyGroup.add(strut);
    });
    const rearWing = new THREE.Mesh(new THREE.BoxGeometry(1.54, 0.075, 0.32), MAT_CARBON);
    rearWing.position.set(0, 1.16, -1.10);
    bodyGroup.add(rearWing);

    bodyGroup.add(buildSteeringRig(0.80, 0.36));

    const driver = buildDriver(0xfacc15);
    driver.position.set(0, 0.48, -0.08);
    bodyGroup.add(driver);
  } else {
    // Royal Bathtub: True hollow porcelain tub via LatheGeometry (zero z-fighting!)
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.07,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.92, roughness: 0.16 });
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.1,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.72
    });
    const foamMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      roughness: 0.18,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.94
    });

    // Hollow tub cross-section revolved 360 deg, then scaled to oval
    const tubProfile = [
      new THREE.Vector2(0.0, 0.32),
      new THREE.Vector2(0.50, 0.33),
      new THREE.Vector2(0.60, 0.56),
      new THREE.Vector2(0.66, 0.88),
      new THREE.Vector2(0.73, 0.94),
      new THREE.Vector2(0.70, 0.98),
      new THREE.Vector2(0.60, 0.95),
      new THREE.Vector2(0.56, 0.86),
      new THREE.Vector2(0.47, 0.48),
      new THREE.Vector2(0.0, 0.46)
    ];
    const tubGeo = new THREE.LatheGeometry(tubProfile, 32);
    const tubMesh = new THREE.Mesh(tubGeo, porcelainMat);
    tubMesh.scale.set(1.0, 1.0, 1.48);
    tubMesh.position.set(0, 0, 0.02);
    bodyGroup.add(tubMesh);

    // Brass trim band around outer tub
    const trimGeo = new THREE.TorusGeometry(0.64, 0.024, 10, 32);
    trimGeo.rotateX(Math.PI / 2);
    const trimMesh = new THREE.Mesh(trimGeo, brassMat);
    trimMesh.scale.set(1.0, 1.48, 1.0);
    trimMesh.position.set(0, 0.74, 0.02);
    bodyGroup.add(trimMesh);

    // Translucent bathwater safely below rim (y=0.78 < rim y=0.98)
    const waterGeo = new THREE.CircleGeometry(0.54, 28);
    waterGeo.rotateX(-Math.PI / 2);
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    waterMesh.scale.set(1.0, 1.0, 1.44);
    waterMesh.position.set(0, 0.78, 0.02);
    bodyGroup.add(waterMesh);

    // Clustered soap bubbles floating naturally on bathwater
    const bubbleGeo = new THREE.SphereGeometry(0.13, 12, 10);
    [
      [-0.24, 0.84, 0.48, 1.1],
      [0.26, 0.85, 0.42, 0.95],
      [0.0, 0.86, 0.56, 1.2],
      [-0.28, 0.84, -0.36, 1.0],
      [0.28, 0.85, -0.34, 0.9],
      [-0.14, 0.88, 0.34, 0.75],
      [0.16, 0.87, -0.44, 0.8]
    ].forEach(([x, y, z, s]) => {
      const b = new THREE.Mesh(bubbleGeo, foamMat);
      b.position.set(x, y, z);
      b.scale.setScalar(s);
      bodyGroup.add(b);
    });

    // Curved Brass Gooseneck Faucet + Shower Head at front rim
    const faucetCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.95, 0.96),
      new THREE.Vector3(0, 1.34, 0.96),
      new THREE.Vector3(0, 1.42, 0.76),
      new THREE.Vector3(0, 1.30, 0.66)
    ]);
    bodyGroup.add(new THREE.Mesh(new THREE.TubeGeometry(faucetCurve, 18, 0.036, 10, false), brassMat));

    const showerHead = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.16, 16), brassMat);
    showerHead.rotation.x = -Math.PI * 0.25;
    showerHead.position.set(0, 1.25, 0.63);
    bodyGroup.add(showerHead);

    // Cute Rubber Ducky perched on front-right rim
    const duckMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
    const beakMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.4 });
    const duck = new THREE.Group();
    const dBody = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), duckMat);
    dBody.scale.set(0.95, 0.82, 1.2);
    duck.add(dBody);
    const dHead = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), duckMat);
    dHead.position.set(0, 0.095, 0.05);
    duck.add(dHead);
    const dBeak = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.06, 8), beakMat);
    dBeak.rotation.x = Math.PI / 2;
    dBeak.position.set(0, 0.09, 0.12);
    duck.add(dBeak);
    duck.position.set(0.38, 1.03, 0.72);
    duck.rotation.y = -0.35;
    bodyGroup.add(duck);

    bodyGroup.add(buildSteeringRig(0.86, 0.34));

    const driver = buildDriver(0x38bdf8);
    driver.position.set(0, 0.54, -0.10);
    bodyGroup.add(driver);
  }

  // Nitro exhaust flames
  const flameGeo = new THREE.ConeGeometry(0.18, 0.92, 12);
  flameGeo.rotateX(-Math.PI / 2);
  const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const flameL = new THREE.Mesh(flameGeo, flameMat);
  flameL.position.set(-0.30, 0.40, -1.96);
  flameL.visible = false;
  bodyGroup.add(flameL);

  const flameR = new THREE.Mesh(flameGeo, flameMat);
  flameR.position.set(0.30, 0.40, -1.96);
  flameR.visible = false;
  bodyGroup.add(flameR);

  // Shield dome
  const shieldMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.78, 18, 14),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.32, wireframe: true })
  );
  shieldMesh.position.y = 0.88;
  shieldMesh.visible = false;
  root.add(shieldMesh);

  // Bubble trap
  const bubbleMesh = new THREE.Mesh(
    new THREE.SphereGeometry(1.88, 18, 14),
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
