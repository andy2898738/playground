// 《鬼島求生》3D 浮空群島大廳場景（Three.js）
// 建置：npx esbuild src/island-world.js --bundle --format=iife --minify --alias:three=./vendor/three.module.min.js --outfile=island-world.bundle.js
// 島嶼 id 保留 "1F"~"4F"，與既有雲端資料、presence.floor、?floor= 參數及小遊戲 postMessage 協定 100% 相容。
import * as THREE from "three";
import { OrbitControls } from "../vendor/OrbitControls.js";
import { getActiveFestival } from "./festival.js";

const ISLANDS = [
  {
    id: "1F",
    zone: "主島",
    shortName: "求生營地",
    icon: "⛺",
    name: "求生營地碼頭",
    altitude: "海拔 980m",
    onlineCount: 2,
    open: true,
    url: null,
    pos: new THREE.Vector3(-3.55, -1.05, 1.85),
    dockOffset: new THREE.Vector3(1.55, 0.72, 1.05),
    tags: ["#2.5D放置經營", "#種植料理", "#孵蛋牧場"],
    desc: "鬼島求生者的專屬 2.5D 放置經營據點！可進行農地種植、營火與料理台烹飪、孵蛋養動物採收副產物，並逐步升級溫室農田、恆溫牧場與百格儲物箱；每日亦可在此領取空投物資（+100 幣）與破產救濟金。",
    economyHtml: "<strong>放置經營：</strong>農地種植・料理加工・牧場孵蛋養殖賺取金幣<br/><strong>空投／救濟：</strong>每日空投 +100 幣；金幣低於 50 幣可領 +100 幣救濟金！"
  },
  {
    id: "2F",
    zone: "西島",
    shortName: "拉密石陣",
    icon: "🔮",
    name: "符文桌遊島《拉密》",
    altitude: "海拔 1,420m",
    onlineCount: 3,
    open: true,
    url: "https://andy2898738.github.io/Rummikub/",
    pos: new THREE.Vector3(-1.2, 0.75, -1.75),
    dockOffset: new THREE.Vector3(1.55, 0.82, 1.05),
    tags: ["#符文數字牌", "#邏輯推理", "#連線對決"],
    desc: "懸浮於翠綠魔晶礦脈上的林間工坊！搭乘飛空艇登島免扣費，房主可自選 50 / 100 / 300 幣底注，在古老石桌上展開拉密對決。",
    economyHtml: "<strong>登島規則：</strong>搭乘飛空艇免扣費 · 房主自選開局底注 50 / 100 / 300 幣<br/><strong>彩池結算：</strong>4 人總彩池依名次 200% / 100% / 60% / 40% 分配！"
  },
  {
    id: "3F",
    zone: "東島",
    shortName: "龍門競技",
    icon: "🐉",
    name: "龍門競技島《射龍門》",
    altitude: "海拔 1,260m",
    onlineCount: 1,
    open: true,
    url: "./dragon-gate/",
    pos: new THREE.Vector3(3.15, 0.15, 1.25),
    dockOffset: new THREE.Vector3(-1.65, 0.85, 1.15),
    tags: ["#雙龍祭壇", "#6-8人派對", "#撞柱翻倍"],
    desc: "赤焰魔晶支撐的熔岩競技浮島！兩座赤金龍柱聳立雲端，支援 2～8 人連線或 AI 秒湊滿桌，自由現金彩池一翻兩瞪眼！",
    economyHtml: "<strong>登島規則：</strong>飛空艇免扣費 · 6～8 人派對或 AI 湊桌（底注 10 / 20 / 50 幣）<br/><strong>刺激規則：</strong>自由彩池即時結算 · 撞柱賠 2 倍 / 對子鐵支賠 3 倍！"
  },
  {
    id: "4F",
    zone: "高空",
    shortName: "九宮數獨",
    icon: "🧩",
    name: "迷霧數獨古島《九宮試煉》",
    altitude: "海拔 2,150m",
    onlineCount: 1,
    open: true,
    url: "./sudoku/",
    pos: new THREE.Vector3(2.15, 1.95, -3.15),
    dockOffset: new THREE.Vector3(-1.35, 0.72, 0.95),
    tags: ["#唯一解數獨", "#速解賺金幣", "#連線賭金全拿"],
    desc: "迷霧散去後現身的遠古九宮石陣！支援單機速解依時間賺取空島共用金幣，也可開房與好友真人連線對戰，賭金贏家全拿！",
    economyHtml: "<strong>單機試煉：</strong>免入場費 · 入門～大師四種難度，依通關速度領取最高 650 幣！<br/><strong>真人對戰：</strong>2～4 人同題競速 · 自由設定 10～250 幣賭注，先解完者全拿彩池！"
  }
];

let currentIslandId = "2F";
let showOnlineBadges = true;
let festiveLanternsOn = false;
let goldRuneSkinOn = false;
const isImmersiveLayout = false;
const deviceMode = "desktop";
let skyMode = document.body.classList.contains("day-mode") ? "day" : "night";

function showToast(msg) {
  if (typeof window.showTowerToast === "function") window.showTowerToast(msg);
}

// =========================================================
// 2. Three.js 3D 奇幻浮空群島場景
// =========================================================
const canvas = document.getElementById("islandCanvas");
const stageContainer = document.getElementById("islandStage");

let renderer;
try {
  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
} catch (err) {
  showToast("⚠️ 當前瀏覽器環境未啟用 WebGL 3D 加速");
  throw err;
}

const isTouchDevice = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isTouchDevice ? 1.25 : 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x102338, 0.024);

const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
camera.position.set(0, 6.2, 22.0);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = false;
controls.minDistance = 7.5;
controls.maxDistance = 28;
controls.minPolarAngle = Math.PI * 0.18;
controls.maxPolarAngle = Math.PI * 0.54;
controls.minAzimuthAngle = -Math.PI * 0.42;
controls.maxAzimuthAngle = Math.PI * 0.42;
controls.target.set(0, 0.4, 0);

const hemiLight = new THREE.HemisphereLight(0x6495ed, 0x0b192c, 0.85);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0xbad7ff, 1.35);
sunLight.position.set(8, 14, 9);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 35;
const d = 10;
sunLight.shadow.camera.left = -d;
sunLight.shadow.camera.right = d;
sunLight.shadow.camera.top = d;
sunLight.shadow.camera.bottom = -d;
sunLight.shadow.bias = -0.001;
scene.add(sunLight);

function jitterGeometry(geo, amount = 0.12, lockTopY = null) {
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    if (lockTopY !== null && v.y > lockTopY) continue;
    const seed = Math.sin(v.x * 12.9898 + v.y * 78.233 + v.z * 37.719) * 43758.5453;
    const n1 = (seed - Math.floor(seed)) - 0.5;
    const seed2 = Math.sin(v.z * 19.19 + v.x * 47.11 + v.y * 11.3) * 19283.13;
    const n2 = (seed2 - Math.floor(seed2)) - 0.5;
    v.x += n1 * amount;
    v.z += n2 * amount;
    v.y += (n1 + n2) * amount * 0.45;
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeTileTexture(label, colorHex, bgHex = "#fffbeb") {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 176;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.strokeStyle = "#d6c7a9";
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, c.width - 12, c.height - 12);
  ctx.fillStyle = colorHex;
  ctx.font = "900 78px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(label, c.width / 2, c.height / 2 - 6);
  ctx.beginPath();
  ctx.arc(c.width / 2, c.height - 30, 8, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFloatingIslandBase({
  radius = 1.65,
  depth = 1.9,
  topColor = 0x3b7a57,
  rimColor = 0x569466,
  rockColor = 0x4b5563,
  crystalColor = 0x2dd4bf
}) {
  const root = new THREE.Group();

  const turfGeo = new THREE.CylinderGeometry(radius, radius * 0.94, 0.28, 9);
  jitterGeometry(turfGeo, 0.08);
  const turfMat = new THREE.MeshStandardMaterial({ color: topColor, roughness: 0.85, flatShading: true });
  const turf = new THREE.Mesh(turfGeo, turfMat);
  turf.position.y = 0.08;
  turf.receiveShadow = true;
  turf.castShadow = true;
  root.add(turf);

  const rimGeo = new THREE.CylinderGeometry(radius * 1.03, radius * 0.96, 0.14, 9);
  jitterGeometry(rimGeo, 0.07);
  const rimMat = new THREE.MeshStandardMaterial({ color: rimColor, roughness: 0.88, flatShading: true });
  const rim = new THREE.Mesh(rimGeo, rimMat);
  rim.position.y = 0.16;
  rim.receiveShadow = true;
  root.add(rim);

  const cliffGeo = new THREE.ConeGeometry(radius * 0.95, depth, 8, 3);
  cliffGeo.rotateX(Math.PI);
  jitterGeometry(cliffGeo, 0.22, depth * 0.42);
  const cliffMat = new THREE.MeshStandardMaterial({
    color: rockColor,
    roughness: 0.92,
    metalness: 0.05,
    flatShading: true
  });
  const cliff = new THREE.Mesh(cliffGeo, cliffMat);
  cliff.position.y = -depth * 0.5 + 0.02;
  cliff.castShadow = true;
  cliff.receiveShadow = true;
  root.add(cliff);

  const crystalMat = new THREE.MeshStandardMaterial({
    color: crystalColor,
    emissive: crystalColor,
    emissiveIntensity: 0.95,
    roughness: 0.2,
    metalness: 0.3,
    flatShading: true
  });
  const crystals = new THREE.Group();
  const mainShard = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), crystalMat);
  mainShard.scale.set(0.85, 1.9, 0.85);
  mainShard.position.set(0, -depth + 0.05, 0);
  crystals.add(mainShard);

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const sub = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), crystalMat);
    sub.scale.set(0.7, 1.6, 0.7);
    sub.position.set(Math.cos(ang) * 0.36, -depth * 0.76, Math.sin(ang) * 0.36);
    sub.rotation.z = Math.cos(ang) * 0.45;
    sub.rotation.x = Math.sin(ang) * 0.45;
    crystals.add(sub);
  }
  root.add(crystals);

  const underGlow = new THREE.PointLight(crystalColor, 1.4, 4.5);
  underGlow.position.set(0, -depth - 0.15, 0);
  root.add(underGlow);

  const satellites = [];
  for (let i = 0; i < 3; i++) {
    const ang = i * 2.1 + 0.5;
    const dist = radius + 0.42 + (i % 2) * 0.22;
    const satRock = new THREE.Mesh(
      jitterGeometry(new THREE.DodecahedronGeometry(0.16 + i * 0.03, 0), 0.05),
      cliffMat
    );
    satRock.position.set(Math.cos(ang) * dist, -0.25 - i * 0.22, Math.sin(ang) * dist);
    root.add(satRock);
    satellites.push({ mesh: satRock, baseY: satRock.position.y, speed: 1.4 + i * 0.4, phase: i * 1.7 });
  }

  const ringGeo = new THREE.RingGeometry(radius * 1.08, radius * 1.18, 36);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xfbbf24,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.0
  });
  const selectRing = new THREE.Mesh(ringGeo, ringMat);
  selectRing.position.y = 0.22;
  root.add(selectRing);

  return { root, crystalMat, underGlow, satellites, selectRing, ringMat };
}

function createLowPolyTree(scale = 1, leafColor = 0x2f6f4e) {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.08, 0.28, 6),
    new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9, flatShading: true })
  );
  trunk.position.y = 0.14;
  trunk.castShadow = true;
  g.add(trunk);

  const leafMat = new THREE.MeshStandardMaterial({ color: leafColor, roughness: 0.8, flatShading: true });
  const c1 = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.45, 7), leafMat);
  c1.position.y = 0.42;
  c1.castShadow = true;
  g.add(c1);

  const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.21, 0.38, 7), leafMat);
  c2.position.y = 0.66;
  c2.castShadow = true;
  g.add(c2);

  g.scale.setScalar(scale);
  return g;
}

function createWoodenPier(dirVec) {
  const pier = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x855836, roughness: 0.85, flatShading: true });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.85), woodMat);
  deck.castShadow = true;
  pier.add(deck);

  const postGeo = new THREE.CylinderGeometry(0.035, 0.035, 0.34, 6);
  [[-0.19, 0.34], [0.19, 0.34]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(postGeo, woodMat);
    post.position.set(px, 0.14, pz);
    pier.add(post);
  });

  const lantern = new THREE.Mesh(
    new THREE.SphereGeometry(0.065, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.4 })
  );
  lantern.position.set(0.19, 0.34, 0.34);
  pier.add(lantern);

  const angle = Math.atan2(dirVec.x, dirVec.z);
  pier.rotation.y = angle;
  pier.position.set(Math.sin(angle) * 1.42, 0.24, Math.cos(angle) * 1.42);
  return pier;
}

// =========================================================
// 3. 四座主題浮島建模
// =========================================================
const islandNodes = new Map();
const clickableHitboxes = [];
const dynamicAnimators = [];

// [1F] 求生營地碼頭
{
  const data = ISLANDS[0];
  const base = createFloatingIslandBase({
    radius: 1.75,
    depth: 1.95,
    topColor: 0x3d7c54,
    rimColor: 0x579c68,
    rockColor: 0x4b5868,
    crystalColor: 0x2dd4bf
  });
  base.root.position.copy(data.pos);
  base.root.add(createWoodenPier(data.dockOffset));

  const tentGroup = new THREE.Group();
  const tentGeo = new THREE.ConeGeometry(0.52, 0.68, 4);
  tentGeo.rotateY(Math.PI / 4);
  const tent = new THREE.Mesh(
    tentGeo,
    new THREE.MeshStandardMaterial({ color: 0xd97736, roughness: 0.78, flatShading: true })
  );
  tent.position.set(-0.42, 0.54, -0.25);
  tent.castShadow = true;
  tentGroup.add(tent);

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.025, 1.05, 6),
    new THREE.MeshStandardMaterial({ color: 0x78350f })
  );
  pole.position.set(-0.42, 0.72, -0.25);
  tentGroup.add(pole);

  const flag = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.18, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.25 })
  );
  flag.position.set(-0.24, 1.15, -0.25);
  tentGroup.add(flag);
  base.root.add(tentGroup);

  const crateMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.82 });
  const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.28, 0.28), crateMat);
  c1.position.set(0.45, 0.36, -0.42);
  c1.rotation.y = 0.3;
  c1.castShadow = true;
  base.root.add(c1);

  const c2 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.22, 0.22), crateMat);
  c2.position.set(0.68, 0.33, -0.22);
  c2.rotation.y = -0.4;
  c2.castShadow = true;
  base.root.add(c2);

  const firePit = new THREE.Group();
  firePit.position.set(0.18, 0.24, 0.38);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stone = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.07, 0),
      new THREE.MeshStandardMaterial({ color: 0x64748b, flatShading: true })
    );
    stone.position.set(Math.cos(a) * 0.2, 0.03, Math.sin(a) * 0.2);
    firePit.add(stone);
  }
  const flame = new THREE.Mesh(
    new THREE.ConeGeometry(0.14, 0.36, 6),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf97316, emissiveIntensity: 1.8, flatShading: true })
  );
  flame.position.y = 0.18;
  firePit.add(flame);

  const campLight = new THREE.PointLight(0xff8c24, 1.8, 4.2);
  campLight.position.y = 0.38;
  firePit.add(campLight);
  base.root.add(firePit);

  const t1 = createLowPolyTree(0.95, 0x2d6a4f);
  t1.position.set(-1.05, 0.22, 0.35);
  base.root.add(t1);
  const t2 = createLowPolyTree(0.75, 0x40916c);
  t2.position.set(-0.85, 0.22, -0.78);
  base.root.add(t2);

  const waterfall = new THREE.Mesh(
    new THREE.BoxGeometry(0.26, 1.35, 0.08),
    new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.35,
      transparent: true,
      opacity: 0.78
    })
  );
  waterfall.position.set(-0.62, -0.45, 1.38);
  waterfall.rotation.x = 0.18;
  base.root.add(waterfall);

  dynamicAnimators.push((t) => {
    flame.scale.y = 0.9 + Math.sin(t * 11) * 0.18 + Math.cos(t * 7) * 0.08;
    flame.rotation.y = t * 2.5;
    campLight.intensity = (skyMode === "day" ? 0.5 : 2.1) + Math.sin(t * 13) * 0.3;
    flag.rotation.y = Math.sin(t * 4) * 0.16;
  });

  scene.add(base.root);
  islandNodes.set(data.id, { data, ...base, labelHeight: 1.65 });
}

// [2F] 符文桌遊島《拉密》
let tavernWinMat = null;
{
  const data = ISLANDS[1];
  const base = createFloatingIslandBase({
    radius: 1.72,
    depth: 2.05,
    topColor: 0x3a7d68,
    rimColor: 0x52a382,
    rockColor: 0x475569,
    crystalColor: 0x38bdf8
  });
  base.root.position.copy(data.pos);
  base.root.add(createWoodenPier(data.dockOffset));

  const house = new THREE.Group();
  house.position.set(-0.35, 0.22, -0.28);
  const walls = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.58, 0.74),
    new THREE.MeshStandardMaterial({ color: 0xe2d5be, roughness: 0.85 })
  );
  walls.position.y = 0.29;
  walls.castShadow = true;
  house.add(walls);

  const roofGeo = new THREE.ConeGeometry(0.76, 0.55, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roof = new THREE.Mesh(
    roofGeo,
    new THREE.MeshStandardMaterial({ color: 0x1e6091, roughness: 0.7, flatShading: true })
  );
  roof.position.y = 0.84;
  roof.castShadow = true;
  house.add(roof);

  tavernWinMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 1.5 });
  const win1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.04), tavernWinMat);
  win1.position.set(-0.18, 0.32, 0.37);
  house.add(win1);
  const win2 = win1.clone();
  win2.position.x = 0.18;
  house.add(win2);
  base.root.add(house);

  const stoneTable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.26, 0.22, 8),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.75, flatShading: true })
  );
  stoneTable.position.set(0.48, 0.32, 0.32);
  stoneTable.castShadow = true;
  base.root.add(stoneTable);

  const tileSpecs = [
    { txt: "7", col: "#dc2626", ang: 0 },
    { txt: "13", col: "#0284c7", ang: 2.1 },
    { txt: "13", col: "#d97706", ang: 4.2 }
  ];
  const floatingTiles = [];
  tileSpecs.forEach((sp, idx) => {
    const tex = makeTileTexture(sp.txt, sp.col);
    const tile = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.38, 0.06),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35 })
    );
    base.root.add(tile);
    floatingTiles.push({ mesh: tile, ang: sp.ang, idx });
  });

  const runePillarMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    roughness: 0.55,
    metalness: 0.2,
    flatShading: true
  });
  [[-1.08, 0.45], [0.95, -0.68]].forEach(([px, pz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.65, 6), runePillarMat);
    p.position.set(px, 0.52, pz);
    p.castShadow = true;
    base.root.add(p);
  });

  const tree = createLowPolyTree(0.9, 0x2b7a5b);
  tree.position.set(-1.05, 0.22, -0.58);
  base.root.add(tree);

  dynamicAnimators.push((t) => {
    floatingTiles.forEach((ft) => {
      const a = ft.ang + t * 0.85;
      ft.mesh.position.set(
        0.48 + Math.cos(a) * 0.34,
        0.78 + Math.sin(t * 2.4 + ft.idx) * 0.08,
        0.32 + Math.sin(a) * 0.34
      );
      ft.mesh.rotation.y = -a + Math.PI / 2;
    });
  });

  scene.add(base.root);
  islandNodes.set(data.id, { data, ...base, labelHeight: 1.72, runePillarMat });
}

// [3F] 龍門競技島《射龍門》
{
  const data = ISLANDS[2];
  const base = createFloatingIslandBase({
    radius: 1.82,
    depth: 2.15,
    topColor: 0x7c5842,
    rimColor: 0x9c6f4e,
    rockColor: 0x3b333a,
    crystalColor: 0xf59e0b
  });
  base.root.position.copy(data.pos);
  base.root.add(createWoodenPier(data.dockOffset));

  const arena = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.28, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0xd6c3a5, roughness: 0.82, flatShading: true })
  );
  arena.position.y = 0.27;
  arena.receiveShadow = true;
  base.root.add(arena);

  const redPillarMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.45, metalness: 0.15 });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xfbbf24,
    emissive: 0xd97706,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.65
  });

  [-0.58, 0.58].forEach((px) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.32, 8), redPillarMat);
    col.position.set(px, 0.96, -0.08);
    col.castShadow = true;
    base.root.add(col);

    const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.14, 8), goldTrimMat);
    baseRing.position.set(px, 0.38, -0.08);
    base.root.add(baseRing);

    const capRing = baseRing.clone();
    capRing.position.y = 1.56;
    base.root.add(capRing);
  });

  const beam = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.16, 0.22), goldTrimMat);
  beam.position.set(0, 1.62, -0.08);
  beam.castShadow = true;
  base.root.add(beam);

  const topRoof = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.12, 0.36), redPillarMat);
  topRoof.position.set(0, 1.76, -0.08);
  base.root.add(topRoof);

  const aceTex = makeTileTexture("A", "#b91c1c", "#fffdf7");
  const dragonGateCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.58, 0.05),
    new THREE.MeshStandardMaterial({ map: aceTex, emissive: 0xf59e0b, emissiveIntensity: 0.18, roughness: 0.3 })
  );
  dragonGateCard.position.set(0, 0.98, -0.08);
  base.root.add(dragonGateCard);

  const dragonTorchLights = [];
  [-0.92, 0.92].forEach((tx) => {
    const brazier = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.08, 0.26, 7),
      new THREE.MeshStandardMaterial({ color: 0x44403c, flatShading: true })
    );
    brazier.position.set(tx, 0.44, 0.55);
    base.root.add(brazier);

    const fire = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.12, 0),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xea580c, emissiveIntensity: 1.9 })
    );
    fire.position.set(tx, 0.64, 0.55);
    base.root.add(fire);

    const tLight = new THREE.PointLight(0xf97316, 1.2, 3.6);
    tLight.position.set(tx, 0.75, 0.55);
    base.root.add(tLight);
    dragonTorchLights.push({ fire, tLight });
  });

  dynamicAnimators.push((t) => {
    dragonGateCard.rotation.y = t * 1.4;
    dragonGateCard.position.y = 0.98 + Math.sin(t * 3) * 0.08;
    dragonTorchLights.forEach((item, idx) => {
      item.fire.scale.y = 1 + Math.sin(t * 10 + idx * 2) * 0.22;
      item.fire.rotation.y = -t * 2;
      item.tLight.intensity = (skyMode === "day" ? 0.4 : 1.45) + Math.cos(t * 12 + idx) * 0.25;
    });
  });

  scene.add(base.root);
  islandNodes.set(data.id, { data, ...base, labelHeight: 2.02 });
}

// [4F] 迷霧幽靈古島
{
  const data = ISLANDS[3];
  const base = createFloatingIslandBase({
    radius: 1.42,
    depth: 1.85,
    topColor: 0x475569,
    rimColor: 0x64748b,
    rockColor: 0x27303f,
    crystalColor: 0x38bdf8
  });
  base.root.position.copy(data.pos);

  const ruinMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.9, flatShading: true });
  [
    [-0.35, 0.52, -0.15, 0.14],
    [0.35, 0.44, -0.15, -0.18],
    [0.0, 0.34, 0.35, 0.25]
  ].forEach(([x, y, z, rz]) => {
    const monolith = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.72, 0.18), ruinMat);
    monolith.position.set(x, y, z);
    monolith.rotation.z = rz;
    base.root.add(monolith);
  });

  const mistGroup = new THREE.Group();
  const mistMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    transparent: true,
    opacity: 0.42,
    roughness: 1,
    flatShading: true
  });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(0.34 + (i % 2) * 0.12, 0), mistMat);
    puff.scale.set(1.4, 0.65, 1.1);
    puff.position.set(Math.cos(a) * 1.25, 0.48 + (i % 3) * 0.14, Math.sin(a) * 1.25);
    mistGroup.add(puff);
  }
  base.root.add(mistGroup);

  dynamicAnimators.push((t) => {
    mistGroup.rotation.y = t * 0.28;
  });

  scene.add(base.root);
  islandNodes.set(data.id, { data, ...base, labelHeight: 1.5 });
}

ISLANDS.forEach((isl) => {
  const node = islandNodes.get(isl.id);
  const hitSphere = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 12, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitSphere.position.set(0, 0.1, 0);
  hitSphere.userData.islandId = isl.id;
  node.root.add(hitSphere);
  clickableHitboxes.push(hitSphere);
});

// =========================================================
// 4. 雲海、星空、航道與祈福天燈
// =========================================================
const cloudsGroup = new THREE.Group();
const cloudMat = new THREE.MeshStandardMaterial({
  color: 0xdbeafe,
  roughness: 0.95,
  transparent: true,
  opacity: 0.52,
  flatShading: true
});
const cloudClusters = [];
for (let i = 0; i < 14; i++) {
  const cluster = new THREE.Group();
  const puffs = 3 + (i % 3);
  for (let p = 0; p < puffs; p++) {
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(0.55 + (p % 2) * 0.28, 0), cloudMat);
    m.scale.set(1.5, 0.52, 1.15);
    m.position.set((p - 1) * 0.62, (p % 2) * 0.12, (p % 3 - 1) * 0.2);
    cluster.add(m);
  }
  const angle = (i / 14) * Math.PI * 2;
  const dist = 4.2 + (i % 4) * 2.3;
  cluster.position.set(Math.cos(angle) * dist, -2.85 - (i % 3) * 0.65, Math.sin(angle) * dist - 1.0);
  cloudsGroup.add(cluster);
  cloudClusters.push({ group: cluster, baseX: cluster.position.x, speed: 0.18 + (i % 4) * 0.06, phase: i });
}
scene.add(cloudsGroup);

const starCount = 180;
const starPos = new Float32Array(starCount * 3);
for (let i = 0; i < starCount; i++) {
  starPos[i * 3] = (Math.random() - 0.5) * 42;
  starPos[i * 3 + 1] = Math.random() * 18 - 3;
  starPos[i * 3 + 2] = -6 - Math.random() * 24;
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.14, transparent: true, opacity: 0.85 });
scene.add(new THREE.Points(starGeo, starMat));

[
  ["1F", "2F"],
  ["1F", "3F"],
  ["2F", "3F"],
  ["2F", "4F"]
].forEach(([aId, bId]) => {
  const a = islandNodes.get(aId).data;
  const b = islandNodes.get(bId).data;
  const pStart = a.pos.clone().add(a.dockOffset);
  const pEnd = b.pos.clone().add(b.dockOffset);
  const mid = pStart.clone().lerp(pEnd, 0.5);
  mid.y += 1.05;
  const curve = new THREE.QuadraticBezierCurve3(pStart, mid, pEnd);
  const lineGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(26));
  const lineMat = new THREE.LineDashedMaterial({
    color: 0x5eead4,
    dashSize: 0.22,
    gapSize: 0.18,
    transparent: true,
    opacity: 0.35
  });
  const line = new THREE.Line(lineGeo, lineMat);
  line.computeLineDistances();
  scene.add(line);
});

const lanternsGroup = new THREE.Group();
lanternsGroup.visible = false;
const lanternsList = [];
const lanternMat = new THREE.MeshStandardMaterial({
  color: 0xfef08a,
  emissive: 0xf59e0b,
  emissiveIntensity: 1.7,
  roughness: 0.4,
  flatShading: true
});
for (let i = 0; i < 18; i++) {
  const lMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.08, 0.24, 6), lanternMat);
  lMesh.position.set((Math.random() - 0.5) * 12, -2.5 + Math.random() * 7.5, (Math.random() - 0.5) * 8);
  lanternsGroup.add(lMesh);
  lanternsList.push({ mesh: lMesh, speedY: 0.32 + Math.random() * 0.25, swayPhase: Math.random() * Math.PI * 2 });
}
scene.add(lanternsGroup);

// =========================================================
// 5. 3D 飛空艇
// =========================================================
const airship = new THREE.Group();
let shipPropeller = null;
{
  const balloonGeo = new THREE.SphereGeometry(0.46, 14, 10);
  balloonGeo.scale(1.0, 0.78, 1.75);
  const balloon = new THREE.Mesh(
    balloonGeo,
    new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.65, flatShading: true })
  );
  balloon.position.y = 0.38;
  balloon.castShadow = true;
  airship.add(balloon);

  const bandMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.45, metalness: 0.35 });
  [-0.26, 0.26].forEach((bz) => {
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.03, 6, 14), bandMat);
    band.scale.set(1, 0.78, 1);
    band.position.set(0, 0.38, bz);
    airship.add(band);
  });

  const finMat = new THREE.MeshStandardMaterial({ color: 0x0d9488, roughness: 0.6, flatShading: true });
  [-1, 1].forEach((side) => {
    const fin = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.04, 0.34), finMat);
    fin.position.set(side * 0.45, 0.38, -0.35);
    fin.rotation.z = side * -0.18;
    airship.add(fin);
  });

  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.22, 0.74),
    new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.82 })
  );
  hull.position.y = -0.14;
  hull.castShadow = true;
  airship.add(hull);

  const ropeMat = new THREE.MeshBasicMaterial({ color: 0xcbd5e1 });
  [[-0.14, -0.22], [0.14, -0.22], [-0.14, 0.22], [0.14, 0.22]].forEach(([rx, rz]) => {
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 4), ropeMat);
    strut.position.set(rx, 0.1, rz);
    airship.add(strut);
  });

  const bowLamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.075, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfbbf24, emissiveIntensity: 2.0 })
  );
  bowLamp.position.set(0, -0.1, 0.42);
  airship.add(bowLamp);

  const shipLight = new THREE.PointLight(0xfbbf24, 1.3, 3.8);
  shipLight.position.set(0, -0.1, 0.5);
  airship.add(shipLight);

  shipPropeller = new THREE.Group();
  shipPropeller.position.set(0, -0.12, -0.41);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.6, roughness: 0.3 });
  shipPropeller.add(
    new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.02), bladeMat),
    new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.02), bladeMat)
  );
  airship.add(shipPropeller);
}
scene.add(airship);

const puffPool = [];
const puffBaseMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.65 });
for (let i = 0; i < 12; i++) {
  const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.1, 0), puffBaseMat.clone());
  p.visible = false;
  scene.add(p);
  puffPool.push({ mesh: p, life: 0 });
}
let puffCursor = 0;
function spawnShipPuff(pos) {
  const item = puffPool[puffCursor % puffPool.length];
  puffCursor++;
  item.mesh.position.copy(pos);
  item.mesh.scale.setScalar(0.7);
  item.mesh.material.opacity = 0.65;
  item.mesh.visible = true;
  item.life = 1.0;
}

const flightState = {
  active: false,
  curve: null,
  progress: 0,
  duration: 1.15,
  lastPuffAt: 0
};

function getIslandDockWorldPos(islandId, timeSec = 0) {
  const node = islandNodes.get(islandId);
  const bobOffset = Math.sin(timeSec * 1.35 + ISLANDS.findIndex((x) => x.id === islandId) * 1.6) * 0.14;
  return node.data.pos.clone().add(node.data.dockOffset).add(new THREE.Vector3(0, bobOffset, 0));
}

airship.position.copy(getIslandDockWorldPos(currentIslandId, 0));
const desiredCamTarget = new THREE.Vector3(0, 0.4, 0);
const clock = new THREE.Clock();

function flyAirshipTo(islandId) {
  const targetNode = islandNodes.get(islandId);
  if (!targetNode) return;

  const prevId = currentIslandId;
  currentIslandId = islandId;

  ISLANDS.forEach((isl) => {
    islandNodes.get(isl.id).ringMat.opacity = isl.id === currentIslandId ? 0.82 : 0.0;
  });

  desiredCamTarget.copy(targetNode.data.pos).multiplyScalar(0.42);
  desiredCamTarget.y += 0.35;

  const startPos = airship.position.clone();
  const endPos = getIslandDockWorldPos(islandId, clock.getElapsedTime());

  if (prevId !== islandId && startPos.distanceTo(endPos) > 0.35) {
    const mid = startPos.clone().lerp(endPos, 0.5);
    mid.y = Math.max(startPos.y, endPos.y) + 1.35;
    flightState.curve = new THREE.QuadraticBezierCurve3(startPos, mid, endPos);
    flightState.progress = 0;
    flightState.duration = Math.min(1.45, Math.max(0.85, startPos.distanceTo(endPos) * 0.18));
    flightState.active = true;
  }

  renderHudAndInspector();
}

// =========================================================
// 6. 3D 浮島頭頂標籤
// =========================================================
const labelsLayer = document.getElementById("islandLabelsLayer");
const markerEls = new Map();

function tapIsland(id) {
  if (typeof window.handleIslandTap === "function") window.handleIslandTap(id);
}

function initMarkers() {
  labelsLayer.innerHTML = "";
  ISLANDS.forEach((isl) => {
    const el = document.createElement("div");
    el.className = `island-marker ${isl.open ? "" : "locked"}`;
    el.onclick = () => tapIsland(isl.id);
    labelsLayer.appendChild(el);
    markerEls.set(isl.id, el);
  });
}

function renderHudAndInspector() {
  ISLANDS.forEach((item) => {
    const mEl = markerEls.get(item.id);
    if (!mEl) return;
    const active = item.id === currentIslandId;
    mEl.classList.toggle("active", active);
    const onlineHtml = showOnlineBadges && item.onlineCount > 0
      ? `<span class="marker-online">🟢 ${item.onlineCount} 人</span>`
      : "";
    const hintHtml = active && !flightState.active && item.open && item.url
      ? `<span class="marker-hint">再點一下登島</span>`
      : "";
    mEl.innerHTML = `
      ${onlineHtml}
      <div class="island-marker-card">
        <span class="marker-zone">${item.zone}</span>
        <span>${item.icon} ${item.shortName}</span>
      </div>
      ${hintHtml}
      <div class="marker-pointer"></div>
    `;
  });
}

const raycaster = new THREE.Raycaster();
const pointerDownPos = new THREE.Vector2();
const ndc = new THREE.Vector2();

canvas.addEventListener("pointerdown", (e) => {
  pointerDownPos.set(e.clientX, e.clientY);
});

canvas.addEventListener("pointerup", (e) => {
  if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 7) return;
  const rect = canvas.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return;
  ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(ndc, camera);
  const hits = raycaster.intersectObjects(clickableHitboxes, false);
  if (hits.length > 0 && hits[0].object.userData.islandId) {
    tapIsland(hits[0].object.userData.islandId);
  }
});

function applySkyAtmosphere() {
  

  if (skyMode === "day") {
    
    scene.fog.color.setHex(0x9bd4f8);
    scene.fog.density = 0.016;
    hemiLight.color.setHex(0xffffff);
    hemiLight.groundColor.setHex(0x7dd3fc);
    hemiLight.intensity = 1.25;
    sunLight.color.setHex(0xfffbeb);
    sunLight.intensity = 1.95;
    sunLight.position.set(10, 16, 8);
    starMat.opacity = 0.0;
    cloudMat.color.setHex(0xffffff);
    cloudMat.opacity = 0.82;
    if (tavernWinMat) tavernWinMat.emissiveIntensity = 0.25;
  } else if (skyMode === "dusk") {
    
    scene.fog.color.setHex(0x6b3a4b);
    scene.fog.density = 0.022;
    hemiLight.color.setHex(0xfdba74);
    hemiLight.groundColor.setHex(0x2e1a36);
    hemiLight.intensity = 0.95;
    sunLight.color.setHex(0xfb923c);
    sunLight.intensity = 1.75;
    sunLight.position.set(-11, 7, 6);
    starMat.opacity = 0.45;
    cloudMat.color.setHex(0xfed7aa);
    cloudMat.opacity = 0.62;
    if (tavernWinMat) tavernWinMat.emissiveIntensity = 1.3;
  } else {
    scene.fog.color.setHex(0x0f2137);
    scene.fog.density = 0.024;
    hemiLight.color.setHex(0x60a5fa);
    hemiLight.groundColor.setHex(0x091322);
    hemiLight.intensity = 0.78;
    sunLight.color.setHex(0x93c5fd);
    sunLight.intensity = 1.15;
    sunLight.position.set(8, 14, 9);
    starMat.opacity = 0.88;
    cloudMat.color.setHex(0x94a3b8);
    cloudMat.opacity = 0.36;
    if (tavernWinMat) tavernWinMat.emissiveIntensity = 1.7;
  }

  ISLANDS.forEach((isl) => {
    const node = islandNodes.get(isl.id);
    node.crystalMat.emissiveIntensity = skyMode === "day" ? 0.35 : 1.15;
    node.underGlow.intensity = skyMode === "day" ? 0.45 : 1.65;
  });
}

function computeIdealCamPose(w, h) {
  const aspect = Math.max(0.38, w / Math.max(1, h));
  const fovDeg = aspect < 0.85 ? 50 : 42;
  const vHalfRad = THREE.MathUtils.degToRad(fovDeg * 0.5);
  const hHalfTan = Math.tan(vHalfRad) * aspect;
  const minDistForWidth = 5.55 / Math.max(0.18, hHalfTan);
  const distZ = Math.min(25.5, Math.max(12.8, minDistForWidth));
  const camY = Math.min(7.2, Math.max(4.4, distZ * 0.31));
  return { fovDeg, distZ, camY };
}

const stageContainerEl = stageContainer;
function handleResize() {
  const w = Math.max(1, stageContainerEl.clientWidth);
  const h = Math.max(1, stageContainerEl.clientHeight);
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = computeIdealCamPose(w, h).fovDeg;
  camera.clearViewOffset();
  camera.updateProjectionMatrix();
}

function resetCameraView() {
  desiredCamTarget.set(0, 0.35, 0);
  const w = Math.max(1, stageContainerEl.clientWidth);
  const h = Math.max(1, stageContainerEl.clientHeight);
  const { distZ, camY } = computeIdealCamPose(w, h);
  camera.position.set(0, camY, distZ);
  controls.update();
}

window.addEventListener("resize", handleResize);
if (typeof ResizeObserver !== "undefined") new ResizeObserver(handleResize).observe(stageContainerEl);

// =========================================================
// 7. 對外 API（由 index.html 大廳邏輯呼叫）
// =========================================================
window.IslandWorld = {
  setActive(id) {
    if (!islandNodes.has(id)) return;
    if (id !== currentIslandId || !flightState.active) flyAirshipTo(id);
  },
  setSky(mode) {
    skyMode = mode === "day" ? "day" : mode === "dusk" ? "dusk" : "night";
    applySkyAtmosphere();
  },
  setFestive(on) {
    festiveLanternsOn = !!on;
    lanternsGroup.visible = festiveLanternsOn;
  },
  setGoldRune(on) {
    goldRuneSkinOn = !!on;
    const node2 = islandNodes.get("2F");
    if (node2 && node2.runePillarMat) {
      node2.runePillarMat.color.setHex(goldRuneSkinOn ? 0xfbbf24 : 0x64748b);
      node2.runePillarMat.emissive.setHex(goldRuneSkinOn ? 0xd97706 : 0x000000);
      node2.runePillarMat.emissiveIntensity = goldRuneSkinOn ? 0.55 : 0;
      node2.runePillarMat.metalness = goldRuneSkinOn ? 0.75 : 0.2;
    }
  },
  setOnlineCounts(map) {
    ISLANDS.forEach((isl) => { isl.onlineCount = Number((map && map[isl.id]) || 0); });
    renderHudAndInspector();
  },
  setShowOnline(on) {
    showOnlineBadges = !!on;
    renderHudAndInspector();
  },
  resetCamera: resetCameraView,
  resize: handleResize,
  setPaused(on) {
    const next = !!on;
    if (next === isWorldPaused) return;
    isWorldPaused = next;
    if (isWorldPaused) {
      if (worldRafId) {
        cancelAnimationFrame(worldRafId);
        worldRafId = 0;
      }
    } else {
      clock.getDelta();
      if (!worldRafId) animate();
    }
  }
};

// =========================================================
// 8. 啟動與主渲染迴圈
// =========================================================
let isWorldPaused = false;
let worldRafId = 0;
let _islandShadowFrame = 0;
const projVec = new THREE.Vector3();
const lookAheadPos = new THREE.Vector3();

ISLANDS.forEach((isl) => { isl.onlineCount = 0; });
initMarkers();
applySkyAtmosphere();
handleResize();
resetCameraView();
flyAirshipTo(currentIslandId);
if (typeof window.onIslandWorldReady === "function") window.onIslandWorldReady();

const autoFestival = getActiveFestival();
let autoFestivalPoints = null;
if (autoFestival) {
  const fCount = 160;
  const fPos = new Float32Array(fCount * 3);
  const fSpeeds = new Float32Array(fCount);
  for (let i = 0; i < fCount; i++) {
    fPos[i * 3] = (Math.random() - 0.5) * 28;
    fPos[i * 3 + 1] = -4 + Math.random() * 14;
    fPos[i * 3 + 2] = (Math.random() - 0.5) * 22;
    fSpeeds[i] = 0.8 + Math.random() * 1.1;
  }
  const fGeo = new THREE.BufferGeometry();
  fGeo.setAttribute("position", new THREE.BufferAttribute(fPos, 3));
  const fColor = autoFestival.id === "christmas" ? 0xffffff : autoFestival.id === "halloween" ? 0xc084fc : 0xfbbf24;
  const fMat = new THREE.PointsMaterial({ color: fColor, size: 0.22, transparent: true, opacity: 0.85, depthWrite: false });
  autoFestivalPoints = new THREE.Points(fGeo, fMat);
  autoFestivalPoints.userData = {
    mode: (autoFestival.id === "halloween" || autoFestival.id === "mid_autumn") ? "rise" : "fall",
    speeds: fSpeeds,
    count: fCount
  };
  scene.add(autoFestivalPoints);
}

function animate() {
  if (isWorldPaused) {
    worldRafId = 0;
    return;
  }
  worldRafId = requestAnimationFrame(animate);
  const dt = Math.min(0.05, clock.getDelta());
  const elapsed = clock.getElapsedTime();

  ISLANDS.forEach((isl, idx) => {
    const node = islandNodes.get(isl.id);
    node.root.position.y = isl.pos.y + Math.sin(elapsed * 1.35 + idx * 1.6) * 0.14;
    node.selectRing.rotation.y = elapsed * 0.6;
    node.satellites.forEach((sat) => {
      sat.mesh.position.y = sat.baseY + Math.sin(elapsed * sat.speed + sat.phase) * 0.1;
      sat.mesh.rotation.x += dt * 0.45;
      sat.mesh.rotation.y += dt * 0.6;
    });
  });

  dynamicAnimators.forEach((fn) => fn(elapsed));

  cloudClusters.forEach((c) => {
    c.group.position.x = c.baseX + Math.sin(elapsed * c.speed + c.phase) * 0.85;
  });

  if (festiveLanternsOn) {
    lanternsList.forEach((l) => {
      l.mesh.position.y += dt * l.speedY;
      l.mesh.position.x += Math.sin(elapsed * 1.2 + l.swayPhase) * dt * 0.18;
      l.mesh.rotation.y += dt * 0.7;
      if (l.mesh.position.y > 5.8) l.mesh.position.y = -3.0;
    });
  }

  if (autoFestivalPoints && autoFestivalPoints.geometry) {
    const posAttr = autoFestivalPoints.geometry.getAttribute("position");
    const { mode, speeds, count } = autoFestivalPoints.userData;
    for (let i = 0; i < count; i++) {
      let x = posAttr.getX(i);
      let y = posAttr.getY(i);
      const sp = speeds[i] || 1;
      if (mode === "rise") {
        y += dt * sp;
        if (y > 9.5) y = -4;
      } else {
        y -= dt * sp;
        if (y < -4) y = 9.5;
      }
      x += Math.sin(elapsed * 0.85 + i * 0.6) * dt * 0.22;
      posAttr.setXY(i, x, y);
    }
    posAttr.needsUpdate = true;
  }

  if (shipPropeller) {
    shipPropeller.rotation.z += dt * (flightState.active ? 26 : 9);
  }

  if (flightState.active && flightState.curve) {
    flightState.progress += dt / flightState.duration;
    if (flightState.progress >= 1) {
      flightState.progress = 1;
      flightState.active = false;
      renderHudAndInspector();
    }
    const u = flightState.progress;
    const eased = u * u * (3 - 2 * u);
    flightState.curve.getPoint(eased, airship.position);

    const lookU = Math.min(1, eased + 0.04);
    flightState.curve.getPoint(lookU, lookAheadPos);
    if (lookAheadPos.distanceToSquared(airship.position) > 0.0001) {
      airship.lookAt(lookAheadPos);
    }
    airship.rotation.z += Math.sin(u * Math.PI) * 0.18;

    if (elapsed - flightState.lastPuffAt > 0.09) {
      flightState.lastPuffAt = elapsed;
      spawnShipPuff(airship.position.clone().add(new THREE.Vector3(0, -0.1, 0)));
    }
  } else {
    const dockPos = getIslandDockWorldPos(currentIslandId, elapsed);
    dockPos.y += Math.sin(elapsed * 2.6) * 0.06;
    airship.position.lerp(dockPos, 0.12);
    airship.rotation.x = Math.sin(elapsed * 2.1) * 0.04;
    airship.rotation.z = Math.cos(elapsed * 1.8) * 0.05;
  }

  puffPool.forEach((p) => {
    if (!p.mesh.visible) return;
    p.life -= dt * 1.4;
    if (p.life <= 0) {
      p.mesh.visible = false;
    } else {
      p.mesh.scale.addScalar(dt * 0.8);
      p.mesh.material.opacity = p.life * 0.55;
    }
  });

  controls.target.lerp(desiredCamTarget, 0.06);
  controls.update();
  _islandShadowFrame = (_islandShadowFrame + 1) % 30;
  if (_islandShadowFrame === 0) renderer.shadowMap.needsUpdate = true;
  renderer.render(scene, camera);

  // 使用未縮放 CSS 尺寸投影 3D 浮島頭頂標籤
  const w = Math.max(1, stageContainer.clientWidth);
  const h = Math.max(1, stageContainer.clientHeight);
  let minX = 56;
  let maxX = w - 56;
  let minY = 48;
  let maxY = h - 52;

  if (isImmersiveLayout) {
    if (deviceMode === "portrait") {
      minY = 192;
      maxY = Math.max(minY + 110, h - 268);
    } else if (deviceMode === "landscape") {
      minX = 104;
      maxX = Math.max(minX + 120, w * 0.54);
      minY = 92;
      maxY = h - 46;
    } else {
      minX = 66;
      maxX = Math.max(minX + 120, w * 0.55);
      minY = 98;
      maxY = h - 52;
    }
  }

  ISLANDS.forEach((isl) => {
    const node = islandNodes.get(isl.id);
    const mEl = markerEls.get(isl.id);
    if (!mEl) return;
    projVec.copy(node.root.position);
    projVec.y += node.labelHeight;
    projVec.project(camera);

    if (projVec.z > 1) {
      mEl.style.opacity = "0";
      return;
    }
    const rawX = (projVec.x * 0.5 + 0.5) * w;
    const rawY = (-projVec.y * 0.5 + 0.5) * h;
    const sx = Math.min(maxX, Math.max(minX, rawX));
    const sy = Math.min(maxY, Math.max(minY, rawY));
    mEl.style.opacity = "1";
    mEl.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) translate(-50%, -100%)`;
  });
}

animate();
