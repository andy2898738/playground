import * as THREE from "three";
import { CROPS, ANIMALS } from "./data.js";
import { buildCharacterRig, updateCharacterRig } from "./avatar.js";

export const ZONES = [
  { id: "tent", label: "⛺ 求生帳篷", pos: new THREE.Vector3(-5.8, 0, -4.8), interactPos: new THREE.Vector3(-4.2, 0, -3.4), radius: 3.0 },
  { id: "farm", label: "🌱 戶外農地", pos: new THREE.Vector3(5.2, 0, -3.2), interactPos: new THREE.Vector3(2.8, 0, -2.6), radius: 4.0 },
  { id: "campfire", label: "🔥 營火＆料理", pos: new THREE.Vector3(-0.4, 0, 0.8), interactPos: new THREE.Vector3(-0.4, 0, 2.4), radius: 2.6 },
  { id: "animals", label: "🥚 孵蛋與牧場", pos: new THREE.Vector3(-5.6, 0, 5.0), interactPos: new THREE.Vector3(-2.8, 0, 4.2), radius: 3.5 },
  { id: "merchant", label: "⚓ 碼頭商人", pos: new THREE.Vector3(5.0, 0, 7.2), interactPos: new THREE.Vector3(3.8, 0, 5.5), radius: 3.1 }
];

function stdMat(color, roughness = 0.82, metalness = 0.06, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true, ...extra });
}

// 沿用大廳 src/island-world.js 的隨機切面岩石擾動函式
function jitterGeometry(geo, amount = 0.28, lockTopY = null) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (lockTopY !== null && v.y > lockTopY) continue;
    const seed = Math.sin(v.x * 12.9898 + v.y * 78.233 + v.z * 37.719) * 43758.5453;
    const n1 = seed - Math.floor(seed) - 0.5;
    const seed2 = Math.sin(v.z * 19.19 + v.x * 47.11 + v.y * 11.3) * 19283.13;
    const n2 = seed2 - Math.floor(seed2) - 0.5;
    v.x += n1 * amount;
    v.z += n2 * amount;
    v.y += (n1 + n2) * amount * 0.45;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function buildAnimalMesh(animalId, isAdult) {
  const cfg = ANIMALS[animalId] || ANIMALS.chicken;
  const g = new THREE.Group();
  const bodyM = stdMat(cfg.bodyColor, 0.72);
  const accM = stdMat(cfg.accentColor, 0.65);
  const eyeM = stdMat(0x1b1e28, 0.2);

  if (animalId === "chicken" || animalId === "duck") {
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), bodyM);
    body.scale.set(0.95, 0.9, 1.15);
    body.position.y = 0.28;
    body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), bodyM);
    head.position.set(0, 0.52, 0.16);
    g.add(head);
    const beak = new THREE.Mesh(
      animalId === "duck" ? new THREE.BoxGeometry(0.14, 0.05, 0.16) : new THREE.ConeGeometry(0.05, 0.12, 5),
      accM
    );
    beak.position.set(0, 0.5, 0.34);
    if (animalId === "chicken") beak.rotation.x = Math.PI / 2;
    g.add(beak);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.035), eyeM);
      eye.position.set(s * 0.1, 0.55, 0.29);
      g.add(eye);
    }
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.36, 0.68), bodyM);
    body.position.y = 0.36;
    body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.32, 0.34), bodyM);
    head.position.set(0, 0.5, 0.42);
    head.castShadow = true;
    g.add(head);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.1), accM);
    snout.position.set(0, 0.44, 0.6);
    g.add(snout);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), eyeM);
      eye.position.set(s * 0.1, 0.54, 0.59);
      g.add(eye);
      for (const lz of [-0.2, 0.2]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.22, 6), accM);
        leg.position.set(s * 0.15, 0.11, lz);
        g.add(leg);
      }
    }
  }

  const sc = cfg.scale * (isAdult ? 0.92 : 0.56);
  g.scale.setScalar(sc);
  return g;
}

export class CampWorld {
  constructor(canvas, labelsContainer, store, callbacks = {}) {
    this.canvas = canvas;
    this.labelsContainer = labelsContainer;
    this.store = store;
    this.callbacks = callbacks;

    this.mode = "island";
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    this.playerPos = new THREE.Vector3(0, 0, 3.2);
    this.playerYaw = Math.PI;
    this.moveTarget = null;
    this.pendingZoneInteract = null;
    this.keys = {};
    this.joy = { x: 0, y: 0 };
    this.camYaw = 0.22;
    this.camDist = 14.5;
    this.camHeight = 9.0;
    this.nearbyZoneId = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = null;
    this.isDragging = false;

    this.plotMeshes = [];
    this.eggMeshes = [];
    this.animalActors = [];
    this.flameParts = [];
    this.crystals = [];
    this.clouds = [];
    this.zoneLabels = {};
    this.tentFurnMeshes = {};

    this._initRenderer();
    this._initLighting();
    this._buildIslandScene();
    this._buildTentInteriorScene();
    this._rebuildPlayer();
    this._buildLabels();
    this._bindEvents();

    this.applySkyMode(this.store.skyMode);
    this.syncFromState();
    this._animate();
  }

  _initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b192c);
    this.scene.fog = new THREE.FogExp2(0x102338, 0.015);

    this.camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.2, 160);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
  }

  _initLighting() {
    this.hemiLight = new THREE.HemisphereLight(0x6495ed, 0x0b192c, 0.92);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xbad7ff, 1.38);
    this.sunLight.position.set(14, 22, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 65;
    const d = 18;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.fireLight = new THREE.PointLight(0xff8c24, 2.4, 10);
    this.fireLight.position.set(-0.4, 1.2, 0.8);
    this.scene.add(this.fireLight);

    // 夜空微光星點（與大廳一致）
    const starGeo = new THREE.BufferGeometry();
    const starPos = [];
    for (let i = 0; i < 180; i++) {
      starPos.push((Math.random() - 0.5) * 90, 8 + Math.random() * 35, (Math.random() - 0.5) * 90);
    }
    starGeo.setAttribute("position", new THREE.Float32BufferAttribute(starPos, 3));
    this.stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.22, transparent: true, opacity: 0.75 }));
    this.scene.add(this.stars);
  }

  applySkyMode(mode) {
    const isDay = mode === "day";
    this.scene.background.setHex(isDay ? 0x7ec4f2 : 0x0b192c);
    this.scene.fog.color.setHex(isDay ? 0x9bd6f7 : 0x102338);
    this.hemiLight.color.setHex(isDay ? 0xfff8e8 : 0x6495ed);
    this.hemiLight.groundColor.setHex(isDay ? 0x3d7c54 : 0x0b192c);
    this.sunLight.color.setHex(isDay ? 0xfff1d0 : 0xbad7ff);
    if (this.stars) this.stars.visible = !isDay;
  }

  _buildIslandScene() {
    this.islandGroup = new THREE.Group();
    this.scene.add(this.islandGroup);

    // 1. 大廳同款 1F 浮空島底盤：翠綠草地 0x3d7c54 + 邊緣 0x579c68 + 凹凸岩盤 0x4b5868
    const grassTop = new THREE.Mesh(
      new THREE.CylinderGeometry(13.0, 13.3, 0.75, 14),
      stdMat(0x3d7c54, 0.86)
    );
    grassTop.position.y = -0.375;
    grassTop.receiveShadow = true;
    this.islandGroup.add(grassTop);

    const grassRim = new THREE.Mesh(
      jitterGeometry(new THREE.CylinderGeometry(13.3, 12.8, 0.5, 16), 0.35, 0.2),
      stdMat(0x579c68, 0.86)
    );
    grassRim.position.y = -0.65;
    this.islandGroup.add(grassRim);

    const rockGeo = jitterGeometry(new THREE.ConeGeometry(12.2, 9.6, 12, 3), 0.75, 3.8);
    const rockBottom = new THREE.Mesh(rockGeo, stdMat(0x4b5868, 0.92));
    rockBottom.rotation.x = Math.PI;
    rockBottom.position.y = -5.4;
    this.islandGroup.add(rockBottom);

    // 島底發光青色魔晶礦脈（與大廳 1F 完全相同 0x2dd4bf）
    const crystalMat = stdMat(0x2dd4bf, 0.22, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 0.75 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.85, 0), crystalMat);
      cry.scale.set(0.65, 1.65, 0.65);
      cry.position.set(Math.cos(a) * 8.2, -3.6 - (i % 2) * 1.1, Math.sin(a) * 8.2);
      cry.rotation.set(Math.sin(a) * 0.4, a, Math.cos(a) * 0.4);
      this.islandGroup.add(cry);
      this.crystals.push(cry);
    }

    // 可點擊行走平面
    this.walkPlane = new THREE.Mesh(
      new THREE.CircleGeometry(12.0, 28),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.walkPlane.rotation.x = -Math.PI / 2;
    this.walkPlane.position.y = 0.01;
    this.islandGroup.add(this.walkPlane);

    // 中央石板步道
    const pathPts = [
      [-4.0, -3.0], [-2.2, -1.4], [-0.4, 0.8], [1.6, -1.0], [3.2, -2.2],
      [-2.6, 3.0], [-4.2, 4.2], [1.6, 2.8], [3.6, 5.0]
    ];
    pathPts.forEach(([x, z], idx) => {
      const stone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.58 + (idx % 2) * 0.14, 0.65, 0.07, 7),
        stdMat(0x94a3b8, 0.9)
      );
      stone.position.set(x, 0.02, z);
      stone.receiveShadow = true;
      this.islandGroup.add(stone);
    });

    // 點地移動波紋圈
    this.targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.22, 0.36, 20),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.targetRing.rotation.x = -Math.PI / 2;
    this.targetRing.position.y = 0.04;
    this.targetRing.visible = false;
    this.islandGroup.add(this.targetRing);

    // 島嶼邊緣低模松樹
    const treeCoords = [
      [-10.0, -2.0, 1.05], [-9.2, -7.0, 0.9], [-2.0, -9.6, 1.1],
      [2.6, -9.8, 0.92], [10.2, -5.6, 1.0], [10.4, 0.6, 0.9],
      [-10.2, 2.2, 0.95], [-1.8, 9.8, 0.9]
    ];
    treeCoords.forEach(([x, z, s]) => {
      const t = this._makePineTree();
      t.position.set(x, 0, z);
      t.scale.setScalar(s);
      this.islandGroup.add(t);
    });

    // 漂浮低模雲朵
    for (let i = 0; i < 12; i++) {
      const cloud = new THREE.Group();
      const cm = stdMat(0xdbeafe, 0.95);
      for (let k = 0; k < 3; k++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + (k % 2) * 0.45, 0), cm);
        puff.position.set((k - 1) * 1.3, (k % 2) * 0.35, 0);
        puff.scale.set(1.25, 0.65, 0.95);
        cloud.add(puff);
      }
      const angle = (i / 12) * Math.PI * 2;
      const dist = 20 + (i % 3) * 6.5;
      cloud.position.set(Math.cos(angle) * dist, -4.5 - (i % 4) * 2.0, Math.sin(angle) * dist);
      cloud.userData = { angle, dist, speed: 0.02 + (i % 3) * 0.01 };
      this.scene.add(cloud);
      this.clouds.push(cloud);
    }

    this.zoneHitMeshes = [];
    this._buildTentZone();
    this._buildFarmZone();
    this._buildCampfireZone();
    this._buildAnimalZone();
    this._buildMerchantZone();
  }

  _makePineTree() {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.0, 6), stdMat(0x78350f, 0.9));
    trunk.position.y = 0.5;
    trunk.castShadow = true;
    g.add(trunk);
    const leafM = stdMat(0x2d6a4f, 0.85);
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.05 - i * 0.24, 1.25, 7), leafM);
      cone.position.y = 1.35 + i * 0.72;
      cone.castShadow = true;
      g.add(cone);
    }
    return g;
  }

  _registerHit(mesh, zoneId, extra = {}) {
    mesh.userData = { zoneId, ...extra };
    this.zoneHitMeshes.push(mesh);
  }

  // [1] 大廳同款橘色金字塔帳篷＋金旗＋木箱
  _buildTentZone() {
    const g = new THREE.Group();
    g.position.set(-5.8, 0, -4.8);
    g.rotation.y = Math.PI * 0.25;

    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.18, 4.2), stdMat(0x854d0e, 0.88));
    deck.position.y = 0.09;
    deck.receiveShadow = true;
    g.add(deck);

    const tentGeo = new THREE.ConeGeometry(2.1, 2.5, 4);
    tentGeo.rotateY(Math.PI / 4);
    const tent = new THREE.Mesh(tentGeo, stdMat(0xd97736, 0.78));
    tent.position.y = 1.42;
    tent.castShadow = true;
    tent.receiveShadow = true;
    g.add(tent);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 6), stdMat(0x78350f));
    pole.position.y = 1.75;
    g.add(pole);

    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.45, 0.06),
      stdMat(0xfbbf24, 0.4, 0.2, { emissive: 0xd97706, emissiveIntensity: 0.3 })
    );
    flag.position.set(0.5, 3.05, 0);
    g.add(flag);

    const door = new THREE.Mesh(new THREE.BoxGeometry(0.85, 1.25, 0.16), stdMat(0x2b1b12, 0.9));
    door.position.set(0, 0.75, 1.42);
    g.add(door);

    // 補給木箱（同大廳 0xa16207）
    const crateM = stdMat(0xa16207, 0.82);
    const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.7, 0.7), crateM);
    c1.position.set(1.55, 0.52, -1.1);
    c1.rotation.y = 0.3;
    c1.castShadow = true;
    g.add(c1);

    this._registerHit(tent, "tent");
    this._registerHit(deck, "tent");
    this.islandGroup.add(g);
  }

  _buildFarmZone() {
    const g = new THREE.Group();
    g.position.set(5.2, 0, -3.2);

    const border = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.14, 5.0), stdMat(0x78350f, 0.9));
    border.position.y = 0.04;
    border.receiveShadow = true;
    g.add(border);

    this.plotMeshes = [];
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const px = (col - 1.5) * 1.48;
      const pz = (row - 1) * 1.48;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(px, 0.12, pz);

      const soil = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.14, 1.28), stdMat(0x6b4428, 0.95));
      soil.receiveShadow = true;
      slotGroup.add(soil);

      const cropHolder = new THREE.Group();
      cropHolder.position.y = 0.08;
      slotGroup.add(cropHolder);

      this._registerHit(soil, "farm", { plotIndex: i });
      g.add(slotGroup);
      this.plotMeshes.push({ slotGroup, soil, cropHolder, index: i });
    }

    this.islandGroup.add(g);
  }

  // [3] 大廳同款石圈營火 0x64748b + 0xfbbf24/0xf97316 + 料理台
  _buildCampfireZone() {
    const g = new THREE.Group();
    g.position.set(-0.4, 0, 0.8);

    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.22, 0), stdMat(0x64748b, 0.92));
      rock.position.set(Math.cos(a) * 0.78, 0.14, Math.sin(a) * 0.78);
      rock.castShadow = true;
      g.add(rock);
    }

    const flameColors = [0xf97316, 0xfbbf24, 0xfef08a];
    this.flameParts = [];
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(
        new THREE.ConeGeometry(0.32 - i * 0.07, 0.85 - i * 0.14, 6),
        stdMat(flameColors[i], 0.3, 0, { emissive: flameColors[i], emissiveIntensity: 1.6 })
      );
      f.position.set((i - 1) * 0.06, 0.46 + i * 0.08, (i - 1) * 0.04);
      g.add(f);
      this.flameParts.push(f);
    }

    // 料理台（解鎖 kitchen 後顯示）
    this.kitchenGroup = new THREE.Group();
    this.kitchenGroup.position.set(1.7, 0, -0.3);
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.78, 0.9), stdMat(0xa16207, 0.85));
    table.position.y = 0.39;
    table.castShadow = true;
    this.kitchenGroup.add(table);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.28, 0.38, 10), stdMat(0x334155, 0.45, 0.6));
    pot.position.set(-0.2, 0.96, 0);
    this.kitchenGroup.add(pot);
    this.kitchenGroup.visible = false;
    g.add(this.kitchenGroup);

    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 1.2, 10), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.6;
    g.add(hit);
    this._registerHit(hit, "campfire");
    this._registerHit(table, "campfire");

    this.islandGroup.add(g);
  }

  _buildAnimalZone() {
    const g = new THREE.Group();
    g.position.set(-5.6, 0, 5.0);

    const pasture = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.08, 4.5), stdMat(0x579c68, 0.9));
    pasture.position.y = 0.04;
    pasture.receiveShadow = true;
    g.add(pasture);

    const fenceM = stdMat(0x92400e, 0.88);
    const addRail = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceM);
      m.position.set(x, y, z);
      m.castShadow = true;
      g.add(m);
    };
    addRail(5.2, 0.12, 0.12, 0, 0.56, -2.25);
    addRail(5.2, 0.12, 0.12, 0, 0.56, 2.25);
    addRail(0.12, 0.12, 4.5, -2.6, 0.56, 0);
    addRail(0.12, 0.12, 1.5, 2.6, 0.56, -1.5);
    addRail(0.12, 0.12, 1.5, 2.6, 0.56, 1.5);
    for (const px of [-2.6, -1.3, 0, 1.3, 2.6]) {
      addRail(0.16, 0.82, 0.16, px, 0.41, -2.25);
      addRail(0.16, 0.82, 0.16, px, 0.41, 2.25);
    }

    const nest = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.2, 6, 12), stdMat(0xdcb45c, 0.92));
    nest.rotation.x = Math.PI / 2;
    nest.position.set(-1.35, 0.2, -1.1);
    g.add(nest);

    this.eggsGroup = new THREE.Group();
    this.eggsGroup.position.set(-1.35, 0.22, -1.1);
    g.add(this.eggsGroup);

    this.animalsGroup = new THREE.Group();
    g.add(this.animalsGroup);

    this._registerHit(pasture, "animals");
    this.islandGroup.add(g);
  }

  _buildMerchantZone() {
    const g = new THREE.Group();
    g.position.set(5.0, 0, 7.2);
    g.rotation.y = -Math.PI * 0.22;

    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.24, 4.8), stdMat(0x9b6d43, 0.88));
    pier.position.set(0, 0.1, 0.6);
    pier.receiveShadow = true;
    g.add(pier);

    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 0.95), stdMat(0x78350f, 0.88));
    counter.position.set(0, 0.56, -0.4);
    counter.castShadow = true;
    g.add(counter);

    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.4), stdMat(0xd94e4e, 0.72));
    awning.position.set(0, 2.05, -0.35);
    awning.rotation.x = 0.18;
    awning.castShadow = true;
    g.add(awning);

    for (const sx of [-1.1, 1.1]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.95, 6), stdMat(0x5e3c22));
      pole.position.set(sx, 1.1, -0.8);
      g.add(pole);
    }

    // 小小隻 NPC 商人
    this.merchantRig = buildCharacterRig({
      gender: "male",
      skin: "wheat",
      hairStyle: "korean_fringe",
      hairColor: "espresso",
      top: "top_vest_olive",
      bottom: "bot_cargo_charcoal",
      shoes: "shoe_boots_brown",
      hat: "hat_explorer",
      back: "back_none"
    });
    this.merchantRig.root.position.set(0, 0.22, -1.15);
    g.add(this.merchantRig.root);

    this._registerHit(counter, "merchant");
    this._registerHit(awning, "merchant");
    this._registerHit(pier, "merchant");
    this.islandGroup.add(g);
  }

  // [6] 帳篷室內（支援 6 種家具擺設＋儲物箱＋衣櫃）
  _buildTentInteriorScene() {
    this.tentGroup = new THREE.Group();
    this.tentGroup.visible = false;
    this.scene.add(this.tentGroup);

    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.2, 0.2, 16), stdMat(0x854d0e, 0.88));
    floor.position.y = -0.1;
    floor.receiveShadow = true;
    this.tentGroup.add(floor);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(4.0, 5.2, 4.4, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xe6a165, roughness: 0.9, side: THREE.BackSide, flatShading: true })
    );
    wall.position.y = 2.1;
    this.tentGroup.add(wall);

    // 3D 儲物箱（可點擊）
    const chest = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.78, 0.8), stdMat(0x78350f, 0.78));
    chest.position.set(2.2, 0.39, -1.5);
    chest.castShadow = true;
    const chestBand = new THREE.Mesh(new THREE.BoxGeometry(1.19, 0.12, 0.84), stdMat(0xfbbf24, 0.35, 0.6));
    chestBand.position.set(2.2, 0.6, -1.5);
    this.tentGroup.add(chest, chestBand);

    // 3D 衣櫃（可點擊）
    const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.95, 0.75), stdMat(0x5c3618, 0.82));
    wardrobe.position.set(0, 0.98, -2.9);
    wardrobe.castShadow = true;
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.2, 0.05), stdMat(0x99f6e4, 0.2, 0.6));
    mirror.position.set(0, 1.08, -2.51);
    this.tentGroup.add(wardrobe, mirror);

    // 可布置家具群組
    // 1) 睡袋床 furn_bed
    const bedG = new THREE.Group();
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, 2.0), stdMat(0x3b82b8, 0.88));
    bed.position.set(-2.3, 0.14, -1.2);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.45), stdMat(0xfff7e8, 0.9));
    pillow.position.set(-2.3, 0.32, -1.9);
    bedG.add(bed, pillow);
    this.tentGroup.add(bedG);

    // 2) 地毯 furn_rug
    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.9, 16), stdMat(0xc85a48, 0.92));
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.02;
    this.tentGroup.add(rug);

    // 3) 魔晶營燈架 furn_lantern
    const lanG = new THREE.Group();
    lanG.position.set(-2.4, 0, 1.2);
    const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.6, 6), stdMat(0x5c3618));
    lPost.position.y = 0.8;
    const lGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), stdMat(0x2dd4bf, 0.2, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 1.2 }));
    lGem.position.y = 1.65;
    lanG.add(lPost, lGem);
    this.tentGroup.add(lanG);

    // 4) 原木小茶几 furn_table
    const tabG = new THREE.Group();
    tabG.position.set(2.3, 0, 1.0);
    const tTop = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 8), stdMat(0xa16207));
    tTop.position.y = 0.52;
    const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 6), stdMat(0x78350f));
    tLeg.position.y = 0.25;
    tabG.add(tTop, tLeg);
    this.tentGroup.add(tabG);

    // 5) 翠綠盆栽 furn_plant
    const plantG = new THREE.Group();
    plantG.position.set(-1.3, 0, -2.5);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.35, 8), stdMat(0xb45309));
    pot.position.y = 0.18;
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), stdMat(0x579c68));
    bush.position.y = 0.55;
    plantG.add(pot, bush);
    this.tentGroup.add(plantG);

    // 6) 黃金魔晶擺飾 furn_trophy
    const tropG = new THREE.Group();
    tropG.position.set(1.4, 0, -2.5);
    const ped = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.5, 0.45), stdMat(0x4b5868));
    ped.position.y = 0.25;
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24), stdMat(0xfbbf24, 0.2, 0.7, { emissive: 0xd97706, emissiveIntensity: 0.6 }));
    gem.position.y = 0.72;
    tropG.add(ped, gem);
    this.tentGroup.add(tropG);

    this.tentFurnMeshes = {
      furn_bed: bedG,
      furn_rug: rug,
      furn_lantern: lanG,
      furn_table: tabG,
      furn_plant: plantG,
      furn_trophy: tropG
    };

    this.tentHitMeshes = [
      Object.assign(chest, { userData: { tentObj: "chest" } }),
      Object.assign(wardrobe, { userData: { tentObj: "wardrobe" } })
    ];
  }

  _rebuildPlayer() {
    if (this.playerRig) this.scene.remove(this.playerRig.root);
    this.playerRig = buildCharacterRig(this.store.camp.avatar);
    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
    this.scene.add(this.playerRig.root);
  }

  refreshAvatar() {
    this._rebuildPlayer();
  }

  _buildLabels() {
    this.labelsContainer.innerHTML = "";
    this.zoneLabels = {};
    ZONES.forEach((z) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "world-label";
      el.textContent = z.label;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this.walkToZoneAndInteract(z.id);
      });
      this.labelsContainer.appendChild(el);
      this.zoneLabels[z.id] = el;
    });
  }

  setMode(mode) {
    this.mode = mode;
    const inTent = mode === "tent";
    this.islandGroup.visible = !inTent;
    this.tentGroup.visible = inTent;
    this.clouds.forEach((c) => (c.visible = !inTent));
    this.labelsContainer.style.display = inTent ? "none" : "block";
    this.moveTarget = null;
    this.pendingZoneInteract = null;
    this.targetRing.visible = false;

    if (inTent) {
      this.savedIslandPos = this.playerPos.clone();
      this.playerPos.set(0, 0, 1.2);
      this.playerYaw = Math.PI;
    } else if (this.savedIslandPos) {
      this.playerPos.copy(this.savedIslandPos);
    }
    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
  }

  walkToZoneAndInteract(zoneId) {
    if (this.mode !== "island") return;
    const z = ZONES.find((x) => x.id === zoneId);
    if (!z) return;
    if (this.playerPos.distanceTo(z.interactPos) < 1.8) {
      this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(zoneId);
    } else {
      this.moveTarget = z.interactPos.clone();
      this.pendingZoneInteract = zoneId;
      this.targetRing.position.set(z.interactPos.x, 0.04, z.interactPos.z);
      this.targetRing.visible = true;
    }
  }

  setJoystick(x, y) {
    this.joy.x = x;
    this.joy.y = y;
    if (Math.hypot(x, y) > 0.1) {
      this.moveTarget = null;
      this.pendingZoneInteract = null;
      this.targetRing.visible = false;
    }
  }

  syncFromState() {
    const camp = this.store.camp;
    const now = Date.now();

    if (this.kitchenGroup) this.kitchenGroup.visible = this.store.hasUpgrade("kitchen");

    // 同步帳篷家具擺設
    Object.entries(this.tentFurnMeshes).forEach(([id, mesh]) => {
      if (mesh) mesh.visible = camp.placedFurniture.includes(id);
    });

    // 同步 12 格農地
    const unlocked = this.store.getUnlockedPlotCount();
    this.plotMeshes.forEach((pm) => {
      const isUnlocked = pm.index < unlocked;
      const plot = camp.plots[pm.index];
      pm.soil.material.color.setHex(!isUnlocked ? 0x4b5563 : plot.watered ? 0x4b2f1c : 0x6b4428);

      while (pm.cropHolder.children.length) pm.cropHolder.remove(pm.cropHolder.children[0]);

      if (!isUnlocked) {
        const stake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.42, 0.12), stdMat(0x64748b));
        stake.position.y = 0.21;
        pm.cropHolder.add(stake);
        return;
      }
      if (!plot || !plot.cropId) return;

      const crop = CROPS[plot.cropId];
      const prog = this.store.getPlotProgress(plot, now);
      const plant = new THREE.Group();
      const leafM = stdMat(crop.leafColor, 0.8);
      const fruitM = stdMat(crop.color, 0.55);

      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.44, 5), leafM);
        leaf.position.set(Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16);
        leaf.rotation.z = Math.cos(a) * 0.4;
        leaf.rotation.x = Math.sin(a) * 0.4;
        plant.add(leaf);
      }
      if (prog.pct > 0.45) {
        const fruit = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), fruitM);
        fruit.position.y = 0.34;
        plant.add(fruit);
      }
      if (prog.state === "ready") {
        const glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), stdMat(0xfbbf24, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 1.2 }));
        glow.position.y = 0.88;
        plant.add(glow);
      }
      plant.scale.setScalar(0.35 + prog.pct * 0.68);
      pm.cropHolder.add(plant);
    });

    // 同步孵蛋巢
    while (this.eggsGroup.children.length) this.eggsGroup.remove(this.eggsGroup.children[0]);
    camp.incubators.forEach((egg, i) => {
      const a = ANIMALS[egg.animalId];
      const prog = this.store.getEggProgress(egg, now);
      const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), stdMat(prog.ready ? 0xfbbf24 : a.bodyColor, 0.5));
      mesh.scale.set(0.85, 1.2, 0.85);
      const ang = (i / Math.max(1, camp.incubators.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(ang) * 0.28, 0.2, Math.sin(ang) * 0.28);
      mesh.userData.wobble = prog.ready ? 6 : 1.5;
      this.eggsGroup.add(mesh);
    });

    // 同步圍欄動物
    while (this.animalsGroup.children.length) this.animalsGroup.remove(this.animalsGroup.children[0]);
    this.animalActors = [];
    camp.animals.forEach((ani, i) => {
      const prog = this.store.getAnimalProgress(ani, now);
      const mesh = buildAnimalMesh(ani.animalId, prog.ready);
      const angle = (i / Math.max(1, camp.animals.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 1.2 + 0.35, 0.08, Math.sin(angle) * 1.0 + 0.35);
      if (prog.ready) {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), stdMat(0xfbbf24, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 1.2 }));
        star.position.y = 1.1;
        mesh.add(star);
      }
      this.animalsGroup.add(mesh);
      this.animalActors.push({ mesh, target: new THREE.Vector3(0.35, 0.08, 0.35), wait: Math.random() * 2 });
    });

    // 同步 3D 標籤徽章
    const readyCrops = camp.plots.slice(0, unlocked).filter((p) => p.cropId && this.store.getPlotProgress(p, now).state === "ready").length;
    const readyEggs = camp.incubators.filter((e) => this.store.getEggProgress(e, now).ready).length;
    const readyAnimals = camp.animals.filter((a) => this.store.getAnimalProgress(a, now).ready).length;

    if (this.zoneLabels.farm) this.zoneLabels.farm.textContent = readyCrops > 0 ? `🌱 農地 (✨${readyCrops}可收)` : "🌱 戶外農地";
    if (this.zoneLabels.animals) {
      const totalReady = readyEggs + readyAnimals;
      this.zoneLabels.animals.textContent = totalReady > 0 ? `🥚 牧場 (✨${totalReady}就緒)` : "🥚 孵蛋與牧場";
    }
  }

  _bindEvents() {
    window.addEventListener("resize", () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener("keydown", (e) => {
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      this.keys[e.code] = true;
      if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        this.moveTarget = null;
        this.pendingZoneInteract = null;
        this.targetRing.visible = false;
      }
      if (e.code === "KeyE" || e.code === "Space") {
        if (this.mode === "island" && this.nearbyZoneId) {
          this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(this.nearbyZoneId);
        }
      }
    });
    window.addEventListener("keyup", (e) => { this.keys[e.code] = false; });

    this.canvas.addEventListener("pointerdown", (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.lastDragX = e.clientX;
      this.isDragging = false;
    });
    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.pointerDownPos) return;
      if (Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y) > 8) this.isDragging = true;
      if (this.isDragging) {
        this.camYaw -= (e.clientX - this.lastDragX) * 0.0065;
        this.lastDragX = e.clientX;
      }
    });
    this.canvas.addEventListener("pointerup", (e) => {
      if (!this.pointerDownPos) return;
      const wasDrag = this.isDragging;
      this.pointerDownPos = null;
      this.isDragging = false;
      if (!wasDrag) this._handleTap(e.clientX, e.clientY);
    });
    this.canvas.addEventListener("wheel", (e) => {
      this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.008, 9.5, 22);
    }, { passive: true });
  }

  _handleTap(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    if (this.mode === "tent") {
      const hits = this.raycaster.intersectObjects(this.tentHitMeshes, true);
      if (hits.length > 0 && hits[0].object.userData.tentObj && this.callbacks.onTentObjectClick) {
        this.callbacks.onTentObjectClick(hits[0].object.userData.tentObj);
      }
      return;
    }

    const zoneHits = this.raycaster.intersectObjects(this.zoneHitMeshes, false);
    if (zoneHits.length > 0 && zoneHits[0].object.userData.zoneId) {
      this.walkToZoneAndInteract(zoneHits[0].object.userData.zoneId);
      return;
    }

    const groundHits = this.raycaster.intersectObject(this.walkPlane, false);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point.clone();
      const len = Math.hypot(pt.x, pt.z);
      if (len > 11.2) { pt.x = (pt.x / len) * 11.2; pt.z = (pt.z / len) * 11.2; }
      pt.y = 0;
      this.moveTarget = pt;
      this.pendingZoneInteract = null;
      this.targetRing.position.set(pt.x, 0.04, pt.z);
      this.targetRing.visible = true;
    }
  }

  _updateMovement(dt) {
    const speed = 5.0;
    let vx = 0, vz = 0;
    let ix = this.joy.x, iz = this.joy.y;
    if (this.keys.KeyW || this.keys.ArrowUp) iz -= 1;
    if (this.keys.KeyS || this.keys.ArrowDown) iz += 1;
    if (this.keys.KeyA || this.keys.ArrowLeft) ix -= 1;
    if (this.keys.KeyD || this.keys.ArrowRight) ix += 1;

    const inputMag = Math.hypot(ix, iz);
    if (inputMag > 0.08) {
      const nx = ix / Math.max(1, inputMag), nz = iz / Math.max(1, inputMag);
      const cos = Math.cos(this.camYaw), sin = Math.sin(this.camYaw);
      vx = (nx * cos + nz * sin) * speed;
      vz = (-nx * sin + nz * cos) * speed;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.playerPos.x;
      const dz = this.moveTarget.z - this.playerPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.3) {
        this.moveTarget = null;
        this.targetRing.visible = false;
        if (this.pendingZoneInteract) {
          const zId = this.pendingZoneInteract;
          this.pendingZoneInteract = null;
          this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(zId);
        }
      } else {
        vx = (dx / dist) * speed;
        vz = (dz / dist) * speed;
      }
    }

    const moveSpeed = Math.hypot(vx, vz);
    if (moveSpeed > 0.05) {
      this.playerPos.x += vx * dt;
      this.playerPos.z += vz * dt;
      const maxR = this.mode === "tent" ? 4.0 : 11.2;
      const curR = Math.hypot(this.playerPos.x, this.playerPos.z);
      if (curR > maxR) { this.playerPos.x = (this.playerPos.x / curR) * maxR; this.playerPos.z = (this.playerPos.z / curR) * maxR; }
      const targetYaw = Math.atan2(vx, vz);
      let diff = targetYaw - this.playerYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerYaw += diff * Math.min(1, dt * 12);
    }

    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
    updateCharacterRig(this.playerRig, dt, moveSpeed, this.elapsed);

    if (this.mode === "island") {
      let best = null, bestDist = Infinity;
      for (const z of ZONES) {
        const d = this.playerPos.distanceTo(z.pos);
        if (d < z.radius + 1.5 && d < bestDist) { best = z.id; bestDist = d; }
      }
      if (best !== this.nearbyZoneId) {
        this.nearbyZoneId = best;
        this.callbacks.onNearbyChange && this.callbacks.onNearbyChange(best);
      }
    }
  }

  _updateAnimations(dt) {
    this.flameParts.forEach((f, i) => { f.scale.set(1, 0.88 + Math.sin(this.elapsed * (9 + i * 3) + i) * 0.16, 1); });
    this.fireLight.intensity = 2.2 + Math.sin(this.elapsed * 11) * 0.4;
    this.crystals.forEach((c, i) => { c.rotation.y += dt * (0.4 + (i % 2) * 0.2); });
    this.clouds.forEach((c) => {
      c.userData.angle += c.userData.speed * dt;
      c.position.x = Math.cos(c.userData.angle) * c.userData.dist;
      c.position.z = Math.sin(c.userData.angle) * c.userData.dist;
    });
    if (this.targetRing.visible) this.targetRing.scale.setScalar(1 + Math.sin(this.elapsed * 7) * 0.18);
    this.eggsGroup.children.forEach((e, i) => { e.rotation.z = Math.sin(this.elapsed * (e.userData.wobble || 1.5) + i) * 0.16; });
    this.animalActors.forEach((act) => {
      act.wait -= dt;
      if (act.wait <= 0) {
        act.target.set((Math.random() - 0.5) * 3.5 + 0.3, 0.08, (Math.random() - 0.5) * 3.0 + 0.3);
        act.wait = 2.5 + Math.random() * 3.5;
      }
      const dx = act.target.x - act.mesh.position.x, dz = act.target.z - act.mesh.position.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.15) {
        act.mesh.position.x += (dx / d) * dt * 0.85;
        act.mesh.position.z += (dz / d) * dt * 0.85;
        act.mesh.rotation.y = Math.atan2(dx, dz);
        act.mesh.position.y = 0.08 + Math.abs(Math.sin(this.elapsed * 7)) * 0.06;
      }
    });
    if (this.merchantRig) {
      updateCharacterRig(this.merchantRig, dt, 0, this.elapsed);
      this.merchantRig.rightArm.rotation.z = -2.4 + Math.sin(this.elapsed * 4.5) * 0.25;
    }
  }

  _updateCamera(dt) {
    if (this.mode === "tent") {
      const desired = new THREE.Vector3(0, 4.4, 6.8);
      this.camera.position.lerp(desired, Math.min(1, dt * 6));
      this.camera.lookAt(0, 0.9, -0.8);
      return;
    }
    const camX = this.playerPos.x + Math.sin(this.camYaw) * this.camDist;
    const camZ = this.playerPos.z + Math.cos(this.camYaw) * this.camDist;
    const desired = new THREE.Vector3(camX, this.camHeight * (this.camDist / 14.5), camZ);
    this.camera.position.lerp(desired, Math.min(1, dt * 7));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 0.65, this.playerPos.z);
  }

  _updateLabelPositions() {
    if (this.mode !== "island") return;
    const w = window.innerWidth, h = window.innerHeight;
    ZONES.forEach((z) => {
      const el = this.zoneLabels[z.id];
      if (!el) return;
      const p = new THREE.Vector3(z.pos.x, 2.7, z.pos.z).project(this.camera);
      if (p.z > 1) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      } else {
        const x = (p.x * 0.5 + 0.5) * w;
        const y = (-p.y * 0.5 + 0.5) * h;
        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
        el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
      }
    });
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const dt = Math.min(0.05, this.clock.getDelta());
    this.elapsed += dt;
    this._updateMovement(dt);
    this._updateAnimations(dt);
    this._updateCamera(dt);
    this.renderer.render(this.scene, this.camera);
    this._updateLabelPositions();
  }
}
