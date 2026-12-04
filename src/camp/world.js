import * as THREE from "three";
import { CROPS, ANIMALS } from "./data.js";
import { buildCharacterRig, updateCharacterRig } from "./avatar.js";

export const ZONES = [
  { id: "tent", label: "⛺ 求生帳篷", pos: new THREE.Vector3(-6.2, 0, -5.2), interactPos: new THREE.Vector3(-4.6, 0, -3.6), radius: 3.1 },
  { id: "farm", label: "🌱 戶外農地", pos: new THREE.Vector3(5.4, 0, -3.4), interactPos: new THREE.Vector3(2.8, 0, -2.8), radius: 4.1 },
  { id: "campfire", label: "🔥 營火＆料理", pos: new THREE.Vector3(-0.6, 0, 0.8), interactPos: new THREE.Vector3(-0.6, 0, 2.7), radius: 2.7 },
  { id: "animals", label: "🥚 孵蛋與牧場", pos: new THREE.Vector3(-6.0, 0, 5.4), interactPos: new THREE.Vector3(-3.0, 0, 4.4), radius: 3.6 },
  { id: "merchant", label: "⚓ 碼頭商人", pos: new THREE.Vector3(5.2, 0, 7.6), interactPos: new THREE.Vector3(4.0, 0, 5.8), radius: 3.2 }
];

function stdMat(color, roughness = 0.8, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function buildAnimalMesh(animalId, isAdult) {
  const cfg = ANIMALS[animalId] || ANIMALS.chicken;
  const g = new THREE.Group();
  const bodyM = stdMat(cfg.bodyColor, 0.72);
  const accM = stdMat(cfg.accentColor, 0.65);
  const eyeM = stdMat(0x1b1e28, 0.2);

  if (animalId === "chicken" || animalId === "duck") {
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), bodyM);
    body.scale.set(0.95, 0.9, 1.15);
    body.position.y = 0.36;
    body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), bodyM);
    head.position.set(0, 0.66, 0.22);
    g.add(head);
    const beak = new THREE.Mesh(
      animalId === "duck" ? new THREE.BoxGeometry(0.18, 0.07, 0.22) : new THREE.ConeGeometry(0.07, 0.16, 6),
      accM
    );
    beak.position.set(0, 0.63, 0.45);
    if (animalId === "chicken") beak.rotation.x = Math.PI / 2;
    g.add(beak);
    if (animalId === "chicken") {
      const comb = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.16), accM);
      comb.position.set(0, 0.88, 0.22);
      g.add(comb);
    }
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), eyeM);
      eye.position.set(s * 0.14, 0.7, 0.38);
      g.add(eye);
    }
  } else {
    // pig / cow
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.48, 0.86), bodyM);
    body.position.y = 0.48;
    body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.42, 0.44), bodyM);
    head.position.set(0, 0.66, 0.54);
    head.castShadow = true;
    g.add(head);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.14), accM);
    snout.position.set(0, 0.58, 0.78);
    g.add(snout);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), eyeM);
      eye.position.set(s * 0.14, 0.72, 0.76);
      g.add(eye);
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.08), accM);
      ear.position.set(s * 0.26, 0.84, 0.5);
      g.add(ear);
      for (const lz of [-0.26, 0.26]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.28, 8), accM);
        leg.position.set(s * 0.2, 0.14, lz);
        g.add(leg);
      }
    }
    if (animalId === "cow") {
      const spot = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.22, 0.3), accM);
      spot.position.set(0, 0.52, -0.05);
      g.add(spot);
    }
  }

  const sc = cfg.scale * (isAdult ? 1.0 : 0.62);
  g.scale.setScalar(sc);
  return g;
}

export class CampWorld {
  constructor(canvas, labelsContainer, store, callbacks = {}) {
    this.canvas = canvas;
    this.labelsContainer = labelsContainer;
    this.store = store;
    this.callbacks = callbacks; // { onZoneInteract, onNearbyChange, onTentObjectClick }

    this.mode = "island"; // "island" | "tent"
    this.clock = new THREE.Clock();
    this.elapsed = 0;

    // 移動與鏡頭狀態
    this.playerPos = new THREE.Vector3(0, 0, 3.8);
    this.playerYaw = Math.PI;
    this.moveTarget = null;
    this.pendingZoneInteract = null;
    this.keys = {};
    this.joy = { x: 0, y: 0 };
    this.camYaw = 0.22;
    this.camDist = 14.5;
    this.camHeight = 9.2;
    this.nearbyZoneId = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = null;
    this.isDragging = false;

    this.plotMeshes = [];
    this.eggMeshes = [];
    this.animalActors = [];
    this.flameParts = [];
    this.clouds = [];
    this.zoneLabels = {};

    this._initRenderer();
    this._initLighting();
    this._buildIslandScene();
    this._buildTentInteriorScene();
    this._rebuildPlayer();
    this._buildLabels();
    this._bindEvents();

    this.syncFromState();
    this._animate();
  }

  _initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x88c9f2);
    this.scene.fog = new THREE.FogExp2(0x9bd3f5, 0.013);

    this.camera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.2, 160);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
  }

  _initLighting() {
    const hemi = new THREE.HemisphereLight(0xfff6e5, 0x4b775c, 0.92);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff1d6, 1.35);
    sun.position.set(16, 24, 14);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 65;
    const d = 18;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    this.fireLight = new THREE.PointLight(0xff8c3b, 2.2, 9.5);
    this.fireLight.position.set(-0.6, 1.3, 0.8);
    this.scene.add(this.fireLight);
  }

  _buildIslandScene() {
    this.islandGroup = new THREE.Group();
    this.scene.add(this.islandGroup);

    // 浮空島主體：上方草地 + 泥土層 + 下方倒錐岩體
    const grassTop = new THREE.Mesh(
      new THREE.CylinderGeometry(13.2, 13.5, 0.9, 14),
      stdMat(0x63ad56, 0.88)
    );
    grassTop.position.y = -0.45;
    grassTop.receiveShadow = true;
    this.islandGroup.add(grassTop);

    // 可點擊行走平面（不可見，精確 y=0）
    this.walkPlane = new THREE.Mesh(
      new THREE.CircleGeometry(12.2, 28),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.walkPlane.rotation.x = -Math.PI / 2;
    this.walkPlane.position.y = 0.01;
    this.islandGroup.add(this.walkPlane);

    const dirtLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(13.4, 11.2, 2.2, 14),
      stdMat(0x8c6244, 0.92)
    );
    dirtLayer.position.y = -2.0;
    this.islandGroup.add(dirtLayer);

    const rockBottom = new THREE.Mesh(
      new THREE.ConeGeometry(11.1, 8.8, 12),
      stdMat(0x615d66, 0.94)
    );
    rockBottom.rotation.x = Math.PI;
    rockBottom.position.y = -7.5;
    this.islandGroup.add(rockBottom);

    // 中央碎石步道
    const pathPts = [
      [-4.2, -3.2], [-2.5, -1.6], [-0.6, 0.8], [1.8, -1.2], [3.5, -2.5],
      [-2.8, 3.2], [-4.5, 4.4], [1.8, 3.0], [3.8, 5.2]
    ];
    pathPts.forEach(([x, z], idx) => {
      const stone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.65 + (idx % 2) * 0.15, 0.72, 0.08, 7),
        stdMat(0xc9bfa8, 0.9)
      );
      stone.position.set(x, 0.02, z);
      stone.receiveShadow = true;
      this.islandGroup.add(stone);
    });

    // 點擊地面的導航波紋圈
    this.targetRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.45, 24),
      new THREE.MeshBasicMaterial({ color: 0xffe066, side: THREE.DoubleSide, transparent: true, opacity: 0.9 })
    );
    this.targetRing.rotation.x = -Math.PI / 2;
    this.targetRing.position.y = 0.06;
    this.targetRing.visible = false;
    this.islandGroup.add(this.targetRing);

    // 裝飾松樹與石塊（島嶼邊緣）
    const treeCoords = [
      [-10.2, -2.2, 1.1], [-9.4, -7.2, 0.95], [-2.2, -9.8, 1.15],
      [2.6, -10.2, 0.9], [10.4, -5.8, 1.05], [10.8, 0.6, 0.92],
      [-10.4, 2.4, 1.0], [-1.8, 10.2, 0.95]
    ];
    treeCoords.forEach(([x, z, s]) => {
      const t = this._makePineTree();
      t.position.set(x, 0, z);
      t.scale.setScalar(s);
      this.islandGroup.add(t);
    });

    // 雲海漂浮雲朵
    for (let i = 0; i < 14; i++) {
      const cloud = new THREE.Group();
      const cm = stdMat(0xffffff, 0.95);
      for (let k = 0; k < 3; k++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(1.5 + (k % 2) * 0.5, 10, 8), cm);
        puff.position.set((k - 1) * 1.4, (k % 2) * 0.4, 0);
        puff.scale.set(1.3, 0.68, 1.0);
        cloud.add(puff);
      }
      const angle = (i / 14) * Math.PI * 2;
      const dist = 20 + (i % 3) * 7;
      cloud.position.set(Math.cos(angle) * dist, -4 - (i % 4) * 2.2, Math.sin(angle) * dist);
      cloud.userData = { angle, dist, speed: 0.025 + (i % 3) * 0.01 };
      this.scene.add(cloud);
      this.clouds.push(cloud);
    }

    // 5 大互動區建模
    this.zoneHitMeshes = [];
    this._buildTentZone();
    this._buildFarmZone();
    this._buildCampfireZone();
    this._buildAnimalZone();
    this._buildMerchantZone();
  }

  _makePineTree() {
    const g = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.26, 1.1, 7), stdMat(0x70492d, 0.9));
    trunk.position.y = 0.55;
    trunk.castShadow = true;
    g.add(trunk);
    const leafM = stdMat(0x2e7d47, 0.84);
    for (let i = 0; i < 3; i++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1.15 - i * 0.26, 1.35, 8), leafM);
      cone.position.y = 1.45 + i * 0.78;
      cone.castShadow = true;
      g.add(cone);
    }
    return g;
  }

  _registerHit(mesh, zoneId, extra = {}) {
    mesh.userData = { zoneId, ...extra };
    this.zoneHitMeshes.push(mesh);
  }

  _buildTentZone() {
    const g = new THREE.Group();
    g.position.set(-6.2, 0, -5.2);
    g.rotation.y = Math.PI * 0.25;

    // 木平台
    const deck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 4.4), stdMat(0xa6784e, 0.88));
    deck.position.y = 0.11;
    deck.receiveShadow = true;
    g.add(deck);

    // 帳篷本體（溫暖米白帆布＋橘紅屋頂線條）
    const tentBody = new THREE.Mesh(new THREE.ConeGeometry(2.25, 2.9, 6), stdMat(0xf5e8cf, 0.85));
    tentBody.position.y = 1.65;
    tentBody.castShadow = true;
    tentBody.receiveShadow = true;
    g.add(tentBody);

    const roofCap = new THREE.Mesh(new THREE.ConeGeometry(0.9, 0.9, 6), stdMat(0xd95f43, 0.78));
    roofCap.position.y = 2.75;
    g.add(roofCap);

    // 帳篷入口門簾
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.55, 0.18), stdMat(0x3a2a1e, 0.9));
    door.position.set(0, 0.95, 1.52);
    g.add(door);

    // 門前營燈柱
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.7, 8), stdMat(0x5c3e26));
    post.position.set(1.5, 0.95, 1.65);
    g.add(post);
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffd269, emissive: 0xffa62b, emissiveIntensity: 1.4 })
    );
    lantern.position.set(1.5, 1.72, 1.65);
    g.add(lantern);

    this._registerHit(tentBody, "tent");
    this._registerHit(deck, "tent");
    this.islandGroup.add(g);
  }

  _buildFarmZone() {
    const g = new THREE.Group();
    g.position.set(5.4, 0, -3.4);

    // 農地外框木邊
    const border = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.14, 5.2), stdMat(0x8a603b, 0.9));
    border.position.y = 0.04;
    border.receiveShadow = true;
    g.add(border);

    // 12 格（4 欄 x 3 列）
    this.plotMeshes = [];
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const px = (col - 1.5) * 1.52;
      const pz = (row - 1) * 1.52;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(px, 0.12, pz);

      const soil = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.14, 1.32), stdMat(0x6b4428, 0.95));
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

  _buildCampfireZone() {
    const g = new THREE.Group();
    g.position.set(-0.6, 0, 0.8);

    // 石頭火圈
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), stdMat(0x7c8087, 0.92));
      rock.position.set(Math.cos(a) * 0.85, 0.16, Math.sin(a) * 0.85);
      rock.castShadow = true;
      g.add(rock);
    }

    // 交叉柴火
    for (const rot of [0.3, -0.8, 1.2]) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 1.1, 7), stdMat(0x5c3a21, 0.9));
      log.rotation.z = Math.PI / 2;
      log.rotation.y = rot;
      log.position.y = 0.14;
      g.add(log);
    }

    // 火焰粒子
    const flameColors = [0xff6b2b, 0xffaa2b, 0xffe066];
    this.flameParts = [];
    for (let i = 0; i < 3; i++) {
      const f = new THREE.Mesh(
        new THREE.ConeGeometry(0.36 - i * 0.08, 0.95 - i * 0.16, 7),
        new THREE.MeshBasicMaterial({ color: flameColors[i], transparent: true, opacity: 0.92 })
      );
      f.position.set((i - 1) * 0.08, 0.55 + i * 0.1, (i - 1) * 0.05);
      g.add(f);
      this.flameParts.push(f);
    }

    // 料理台（解鎖 kitchen 後顯示）
    this.kitchenGroup = new THREE.Group();
    this.kitchenGroup.position.set(1.9, 0, -0.4);
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.85, 0.95), stdMat(0x9e6f43, 0.85));
    table.position.y = 0.42;
    table.castShadow = true;
    this.kitchenGroup.add(table);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.32, 0.42, 14), stdMat(0x2f353d, 0.45, 0.6));
    pot.position.set(-0.25, 1.05, 0);
    pot.castShadow = true;
    this.kitchenGroup.add(pot);
    const soup = new THREE.Mesh(new THREE.CircleGeometry(0.33, 14), new THREE.MeshBasicMaterial({ color: 0xf59e0b }));
    soup.rotation.x = -Math.PI / 2;
    soup.position.set(-0.25, 1.25, 0);
    this.kitchenGroup.add(soup);
    this.kitchenGroup.visible = false;
    g.add(this.kitchenGroup);

    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.6, 1.2, 12), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.6;
    g.add(hit);
    this._registerHit(hit, "campfire");
    this._registerHit(table, "campfire");

    this.islandGroup.add(g);
  }

  _buildAnimalZone() {
    const g = new THREE.Group();
    g.position.set(-6.0, 0, 5.4);

    // 牧場草地底板
    const pasture = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 4.8), stdMat(0x7ec263, 0.9));
    pasture.position.y = 0.04;
    pasture.receiveShadow = true;
    g.add(pasture);

    // 四周木柵欄
    const fenceM = stdMat(0x9e6c3f, 0.88);
    const addRail = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceM);
      m.position.set(x, y, z);
      m.castShadow = true;
      g.add(m);
    };
    addRail(5.6, 0.14, 0.12, 0, 0.65, -2.4);
    addRail(5.6, 0.14, 0.12, 0, 0.65, 2.4);
    addRail(0.12, 0.14, 4.8, -2.8, 0.65, 0);
    addRail(0.12, 0.14, 1.6, 2.8, 0.65, -1.6);
    addRail(0.12, 0.14, 1.6, 2.8, 0.65, 1.6);
    for (const px of [-2.8, -1.4, 0, 1.4, 2.8]) {
      addRail(0.18, 0.95, 0.18, px, 0.48, -2.4);
      addRail(0.18, 0.95, 0.18, px, 0.48, 2.4);
    }

    // 稻草孵蛋巢
    const nest = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.24, 8, 16), stdMat(0xdcb45c, 0.92));
    nest.rotation.x = Math.PI / 2;
    nest.position.set(-1.5, 0.22, -1.2);
    g.add(nest);

    this.eggsGroup = new THREE.Group();
    this.eggsGroup.position.set(-1.5, 0.25, -1.2);
    g.add(this.eggsGroup);

    this.animalsGroup = new THREE.Group();
    g.add(this.animalsGroup);

    this._registerHit(pasture, "animals");
    this.islandGroup.add(g);
  }

  _buildMerchantZone() {
    const g = new THREE.Group();
    g.position.set(5.2, 0, 7.6);
    g.rotation.y = -Math.PI * 0.22;

    // 延伸木頭碼頭
    const pier = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.28, 5.2), stdMat(0x9b6d43, 0.88));
    pier.position.set(0, 0.1, 0.6);
    pier.receiveShadow = true;
    g.add(pier);

    // 商攤棚架
    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.0, 1.1), stdMat(0x7c502d, 0.88));
    counter.position.set(0, 0.68, -0.4);
    counter.castShadow = true;
    g.add(counter);

    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.18, 1.6), stdMat(0xd94e4e, 0.72));
    awning.position.set(0, 2.45, -0.35);
    awning.rotation.x = 0.18;
    awning.castShadow = true;
    g.add(awning);

    for (const sx of [-1.25, 1.25]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.3, 8), stdMat(0x5e3c22));
      pole.position.set(sx, 1.3, -0.85);
      g.add(pole);
    }

    // NPC 商人
    this.merchantRig = buildCharacterRig({
      gender: "male",
      skin: "wheat",
      hairStyle: "comma_curtain",
      hairColor: "espresso",
      top: "top_vest_olive",
      bottom: "bot_cargo_charcoal",
      shoes: "shoe_boots_brown",
      hat: "hat_explorer",
      back: "back_none"
    });
    this.merchantRig.root.position.set(0, 0.24, -1.25);
    g.add(this.merchantRig.root);

    this._registerHit(counter, "merchant");
    this._registerHit(awning, "merchant");
    this._registerHit(pier, "merchant");
    this.islandGroup.add(g);
  }

  _buildTentInteriorScene() {
    this.tentGroup = new THREE.Group();
    this.tentGroup.visible = false;
    this.scene.add(this.tentGroup);

    // 圓形木地板
    const floor = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.6, 0.2, 24), stdMat(0x9a6d45, 0.88));
    floor.position.y = -0.1;
    floor.receiveShadow = true;
    this.tentGroup.add(floor);

    // 溫暖地毯
    const rug = new THREE.Mesh(new THREE.CircleGeometry(2.4, 24), stdMat(0xc85a48, 0.92));
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.02;
    this.tentGroup.add(rug);

    // 帳篷內部圓錐帆布牆
    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(4.4, 5.6, 4.8, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xf4e6cc, roughness: 0.9, side: THREE.BackSide })
    );
    wall.position.y = 2.3;
    this.tentGroup.add(wall);

    // 溫馨睡袋床墊
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.34, 2.4), stdMat(0x4b7ea8, 0.88));
    bed.position.set(-2.6, 0.17, -1.4);
    this.tentGroup.add(bed);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.55), stdMat(0xfff7e8, 0.9));
    pillow.position.set(-2.6, 0.4, -2.2);
    this.tentGroup.add(pillow);

    // 3D 儲物箱（可點擊）
    const chest = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.95, 0.95), stdMat(0x8c5828, 0.78));
    chest.position.set(2.4, 0.48, -1.6);
    chest.castShadow = true;
    const chestBand = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 0.99), stdMat(0xd4a438, 0.4, 0.6));
    chestBand.position.set(2.4, 0.72, -1.6);
    this.tentGroup.add(chest, chestBand);

    // 3D 衣櫃（可點擊）
    const wardrobe = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.4, 0.9), stdMat(0x6e472b, 0.82));
    wardrobe.position.set(0, 1.2, -3.2);
    wardrobe.castShadow = true;
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.45, 0.06), stdMat(0xbbe6ff, 0.15, 0.7));
    mirror.position.set(0, 1.35, -2.74);
    this.tentGroup.add(wardrobe, mirror);

    this.tentHitMeshes = [
      Object.assign(chest, { userData: { tentObj: "chest" } }),
      Object.assign(wardrobe, { userData: { tentObj: "wardrobe" } })
    ];
  }

  _rebuildPlayer() {
    if (this.playerRig) {
      this.scene.remove(this.playerRig.root);
    }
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
      this.playerPos.set(0, 0, 1.4);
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
    const dist = this.playerPos.distanceTo(z.interactPos);
    if (dist < 1.8) {
      this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(zoneId);
    } else {
      this.moveTarget = z.interactPos.clone();
      this.pendingZoneInteract = zoneId;
      this.targetRing.position.set(z.interactPos.x, 0.06, z.interactPos.z);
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

    // 1. 料理台顯示狀態
    if (this.kitchenGroup) {
      this.kitchenGroup.visible = this.store.hasUpgrade("kitchen");
    }

    // 2. 更新 12 格農地 3D 植物
    const unlocked = this.store.getUnlockedPlotCount();
    this.plotMeshes.forEach((pm) => {
      const isUnlocked = pm.index < unlocked;
      const plot = camp.plots[pm.index];
      pm.soil.material.color.setHex(!isUnlocked ? 0x554d48 : plot.watered ? 0x4b2f1c : 0x6b4428);

      while (pm.cropHolder.children.length) pm.cropHolder.remove(pm.cropHolder.children[0]);

      if (!isUnlocked) {
        // 鎖定標記木樁
        const stake = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.45, 0.12), stdMat(0x887d72));
        stake.position.y = 0.22;
        pm.cropHolder.add(stake);
        return;
      }

      if (!plot || !plot.cropId) return;
      const crop = CROPS[plot.cropId];
      const prog = this.store.getPlotProgress(plot, now);
      const scale = 0.35 + prog.pct * 0.72;

      const plant = new THREE.Group();
      const leafM = stdMat(crop.leafColor, 0.78);
      const fruitM = stdMat(crop.color, 0.55);

      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.48, 5), leafM);
        leaf.position.set(Math.cos(a) * 0.18, 0.24, Math.sin(a) * 0.18);
        leaf.rotation.z = Math.cos(a) * 0.4;
        leaf.rotation.x = Math.sin(a) * 0.4;
        plant.add(leaf);
      }
      if (prog.pct > 0.45) {
        const fruit = new THREE.Mesh(
          plot.cropId === "corn" ? new THREE.CapsuleGeometry(0.14, 0.32, 5, 8) : new THREE.SphereGeometry(0.24, 10, 8),
          fruitM
        );
        fruit.position.y = plot.cropId === "corn" ? 0.52 : 0.34;
        plant.add(fruit);
      }
      if (prog.state === "ready") {
        // 成熟金光浮球提示
        const glow = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.14),
          new THREE.MeshBasicMaterial({ color: 0xffe066 })
        );
        glow.position.y = 0.95;
        glow.userData.bob = true;
        plant.add(glow);
      }
      plant.scale.setScalar(scale);
      pm.cropHolder.add(plant);
    });

    // 3. 更新孵蛋巢 3D 蛋
    while (this.eggsGroup.children.length) this.eggsGroup.remove(this.eggsGroup.children[0]);
    camp.incubators.forEach((egg, i) => {
      const a = ANIMALS[egg.animalId];
      const prog = this.store.getEggProgress(egg, now);
      const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.22, 12, 10),
        stdMat(prog.ready ? 0xffe066 : a.bodyColor, 0.45)
      );
      mesh.scale.set(0.85, 1.18, 0.85);
      const ang = (i / Math.max(1, camp.incubators.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(ang) * 0.3, 0.22, Math.sin(ang) * 0.3);
      mesh.userData.wobble = prog.ready ? 6 : 1.5;
      this.eggsGroup.add(mesh);
    });

    // 4. 更新圍欄 3D 動物
    while (this.animalsGroup.children.length) this.animalsGroup.remove(this.animalsGroup.children[0]);
    this.animalActors = [];
    camp.animals.forEach((ani, i) => {
      const prog = this.store.getAnimalProgress(ani, now);
      const mesh = buildAnimalMesh(ani.animalId, prog.ready);
      const angle = (i / Math.max(1, camp.animals.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 1.3 + 0.4, 0.08, Math.sin(angle) * 1.1 + 0.4);
      if (prog.ready) {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), new THREE.MeshBasicMaterial({ color: 0xffe066 }));
        star.position.y = 1.4;
        mesh.add(star);
      }
      this.animalsGroup.add(mesh);
      this.animalActors.push({
        mesh,
        target: new THREE.Vector3(0.4, 0.08, 0.4),
        wait: Math.random() * 2
      });
    });

    // 5. 更新 3D 標籤徽章（提示有成熟作物／可孵蛋／可收成動物）
    const readyCrops = camp.plots
      .slice(0, unlocked)
      .filter((p) => p.cropId && this.store.getPlotProgress(p, now).state === "ready").length;
    const readyEggs = camp.incubators.filter((e) => this.store.getEggProgress(e, now).ready).length;
    const readyAnimals = camp.animals.filter((a) => this.store.getAnimalProgress(a, now).ready).length;

    if (this.zoneLabels.farm) {
      this.zoneLabels.farm.textContent = readyCrops > 0 ? `🌱 農地 (✨${readyCrops}可收)` : "🌱 戶外農地";
    }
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
    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });

    this.canvas.addEventListener("pointerdown", (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
      this.lastDragX = e.clientX;
      this.isDragging = false;
    });

    this.canvas.addEventListener("pointermove", (e) => {
      if (!this.pointerDownPos) return;
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 8) this.isDragging = true;
      if (this.isDragging) {
        const stepX = e.clientX - this.lastDragX;
        this.lastDragX = e.clientX;
        this.camYaw -= stepX * 0.0065;
      }
    });

    this.canvas.addEventListener("pointerup", (e) => {
      if (!this.pointerDownPos) return;
      const wasDrag = this.isDragging;
      this.pointerDownPos = null;
      this.isDragging = false;
      if (wasDrag) return;
      this._handleTap(e.clientX, e.clientY);
    });

    this.canvas.addEventListener(
      "wheel",
      (e) => {
        this.camDist = THREE.MathUtils.clamp(this.camDist + e.deltaY * 0.008, 9.5, 22);
      },
      { passive: true }
    );
  }

  _handleTap(clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);

    if (this.mode === "tent") {
      const hits = this.raycaster.intersectObjects(this.tentHitMeshes, true);
      if (hits.length > 0) {
        const obj = hits[0].object.userData.tentObj;
        if (obj && this.callbacks.onTentObjectClick) this.callbacks.onTentObjectClick(obj);
      }
      return;
    }

    // 先檢查是否點到互動設施
    const zoneHits = this.raycaster.intersectObjects(this.zoneHitMeshes, false);
    if (zoneHits.length > 0) {
      const { zoneId } = zoneHits[0].object.userData;
      if (zoneId) {
        this.walkToZoneAndInteract(zoneId);
        return;
      }
    }

    // 否則點地移動
    const groundHits = this.raycaster.intersectObject(this.walkPlane, false);
    if (groundHits.length > 0) {
      const pt = groundHits[0].point.clone();
      const len = Math.hypot(pt.x, pt.z);
      if (len > 11.4) {
        pt.x = (pt.x / len) * 11.4;
        pt.z = (pt.z / len) * 11.4;
      }
      pt.y = 0;
      this.moveTarget = pt;
      this.pendingZoneInteract = null;
      this.targetRing.position.set(pt.x, 0.06, pt.z);
      this.targetRing.visible = true;
    }
  }

  _updateMovement(dt) {
    const speed = 5.4;
    let vx = 0;
    let vz = 0;

    // 1. 鍵盤 + 虛擬搖桿方向向量
    let ix = this.joy.x;
    let iz = this.joy.y;
    if (this.keys.KeyW || this.keys.ArrowUp) iz -= 1;
    if (this.keys.KeyS || this.keys.ArrowDown) iz += 1;
    if (this.keys.KeyA || this.keys.ArrowLeft) ix -= 1;
    if (this.keys.KeyD || this.keys.ArrowRight) ix += 1;

    const inputMag = Math.hypot(ix, iz);
    if (inputMag > 0.08) {
      const nx = ix / Math.max(1, inputMag);
      const nz = iz / Math.max(1, inputMag);
      const cos = Math.cos(this.camYaw);
      const sin = Math.sin(this.camYaw);
      vx = (nx * cos + nz * sin) * speed;
      vz = (-nx * sin + nz * cos) * speed;
    } else if (this.moveTarget) {
      const dx = this.moveTarget.x - this.playerPos.x;
      const dz = this.moveTarget.z - this.playerPos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.32) {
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
      const maxR = this.mode === "tent" ? 4.2 : 11.4;
      const curR = Math.hypot(this.playerPos.x, this.playerPos.z);
      if (curR > maxR) {
        this.playerPos.x = (this.playerPos.x / curR) * maxR;
        this.playerPos.z = (this.playerPos.z / curR) * maxR;
      }
      const targetYaw = Math.atan2(vx, vz);
      let diff = targetYaw - this.playerYaw;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.playerYaw += diff * Math.min(1, dt * 12);
    }

    this.playerRig.root.position.copy(this.playerPos);
    this.playerRig.root.rotation.y = this.playerYaw;
    updateCharacterRig(this.playerRig, dt, moveSpeed, this.elapsed);

    // 檢查最靠近的互動區
    if (this.mode === "island") {
      let best = null;
      let bestDist = Infinity;
      for (const z of ZONES) {
        const d = this.playerPos.distanceTo(z.pos);
        if (d < z.radius + 1.6 && d < bestDist) {
          best = z.id;
          bestDist = d;
        }
      }
      if (best !== this.nearbyZoneId) {
        this.nearbyZoneId = best;
        this.callbacks.onNearbyChange && this.callbacks.onNearbyChange(best);
      }
    }
  }

  _updateAnimations(dt) {
    // 火焰閃爍
    this.flameParts.forEach((f, i) => {
      const s = 0.88 + Math.sin(this.elapsed * (9 + i * 3) + i) * 0.16;
      f.scale.set(1, s, 1);
    });
    this.fireLight.intensity = 2.0 + Math.sin(this.elapsed * 11) * 0.35;

    // 雲海緩慢漂流
    this.clouds.forEach((c) => {
      c.userData.angle += c.userData.speed * dt;
      c.position.x = Math.cos(c.userData.angle) * c.userData.dist;
      c.position.z = Math.sin(c.userData.angle) * c.userData.dist;
    });

    // 目標波紋呼吸
    if (this.targetRing.visible) {
      const pulse = 1 + Math.sin(this.elapsed * 7) * 0.18;
      this.targetRing.scale.setScalar(pulse);
    }

    // 孵蛋微晃
    this.eggsGroup.children.forEach((e, i) => {
      const w = e.userData.wobble || 1.5;
      e.rotation.z = Math.sin(this.elapsed * w + i) * 0.16;
    });

    // 圍欄動物自由漫步
    this.animalActors.forEach((act) => {
      act.wait -= dt;
      if (act.wait <= 0) {
        act.target.set((Math.random() - 0.5) * 3.8 + 0.3, 0.08, (Math.random() - 0.5) * 3.2 + 0.3);
        act.wait = 2.5 + Math.random() * 3.5;
      }
      const dx = act.target.x - act.mesh.position.x;
      const dz = act.target.z - act.mesh.position.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.15) {
        act.mesh.position.x += (dx / d) * dt * 0.9;
        act.mesh.position.z += (dz / d) * dt * 0.9;
        act.mesh.rotation.y = Math.atan2(dx, dz);
        act.mesh.position.y = 0.08 + Math.abs(Math.sin(this.elapsed * 7)) * 0.07;
      }
    });

    // 商人揮手
    if (this.merchantRig) {
      updateCharacterRig(this.merchantRig, dt, 0, this.elapsed);
      this.merchantRig.rightArm.rotation.z = -2.4 + Math.sin(this.elapsed * 4.5) * 0.28;
    }
  }

  _updateCamera(dt) {
    if (this.mode === "tent") {
      const desired = new THREE.Vector3(0, 4.6, 7.2);
      this.camera.position.lerp(desired, Math.min(1, dt * 6));
      this.camera.lookAt(0, 1.1, -0.8);
      return;
    }

    const camX = this.playerPos.x + Math.sin(this.camYaw) * this.camDist;
    const camZ = this.playerPos.z + Math.cos(this.camYaw) * this.camDist;
    const desired = new THREE.Vector3(camX, this.camHeight * (this.camDist / 14.5), camZ);
    this.camera.position.lerp(desired, Math.min(1, dt * 7));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.0, this.playerPos.z);
  }

  _updateLabelPositions() {
    if (this.mode !== "island") return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    ZONES.forEach((z) => {
      const el = this.zoneLabels[z.id];
      if (!el) return;
      const p = new THREE.Vector3(z.pos.x, 3.0, z.pos.z).project(this.camera);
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
