import * as THREE from "three";
import { OrbitControls } from "../../vendor/OrbitControls.js";
import { CROPS, ANIMALS } from "./data.js";

// 4 大可互動設備座標（帳篷保留純景觀圖案）
export const ZONES = [
  { id: "farm", label: "🌱 戶外農地", pos: new THREE.Vector3(2.4, 0, -2.2), labelY: 3.3 },
  { id: "campfire", label: "🔥 營火＆料理", pos: new THREE.Vector3(-0.9, 0, 0.5), labelY: 2.2 },
  { id: "animals", label: "🥚 孵蛋與牧場", pos: new THREE.Vector3(-3.2, 0, 3.6), labelY: 0.7 },
  { id: "merchant", label: "⚓ 碼頭商店", pos: new THREE.Vector3(3.9, 0, 3.1), labelY: 0.8 }
];

function makeProcTex(size, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

const TEX = (() => {
  const grass = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#3d7c54";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 420; i++) {
      const x = (Math.sin(i * 12.9898) * 43758.5453 % 1 + 1) % 1 * s;
      const y = (Math.sin(i * 78.233) * 19283.13 % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 3 === 0 ? "rgba(87,156,104,0.45)" : i % 3 === 1 ? "rgba(38,88,56,0.38)" : "rgba(134,239,172,0.22)";
      ctx.fillRect(x, y, 3 + (i % 4), 6 + (i % 5));
    }
    for (let i = 0; i < 90; i++) {
      const x = (Math.sin(i * 45.1) * 9182.3 % 1 + 1) % 1 * s;
      const y = (Math.sin(i * 91.7) * 3719.7 % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(250,204,21,0.28)" : "rgba(255,255,255,0.22)";
      ctx.fillRect(x, y, 2, 2);
    }
  }, 4, 4);

  const rock = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#526071";
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 16) {
      ctx.fillStyle = y % 32 === 0 ? "rgba(30,41,59,0.28)" : "rgba(148,163,184,0.16)";
      ctx.fillRect(0, y, s, 4 + (y % 7));
    }
    for (let i = 0; i < 360; i++) {
      const x = (Math.sin(i * 19.7) * 24182.3 % 1 + 1) % 1 * s;
      const y = (Math.sin(i * 53.3) * 17192.7 % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(15,23,42,0.28)" : "rgba(203,213,225,0.18)";
      ctx.fillRect(x, y, 4 + (i % 6), 2 + (i % 4));
    }
    ctx.strokeStyle = "rgba(15,23,42,0.35)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      const sx = (i * 47) % s, sy = (i * 71) % s;
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + 24, sy + 14);
      ctx.lineTo(sx + 40, sy + 6);
      ctx.stroke();
    }
  }, 2, 2);

  const wood = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#9b6d43";
    ctx.fillRect(0, 0, s, s);
    const plankH = 32;
    for (let p = 0; p < s / plankH; p++) {
      const y = p * plankH;
      ctx.fillStyle = p % 2 === 0 ? "rgba(255,235,205,0.08)" : "rgba(69,26,3,0.12)";
      ctx.fillRect(0, y, s, plankH);
      ctx.fillStyle = "rgba(45,20,6,0.45)";
      ctx.fillRect(0, y + plankH - 2, s, 2);
      for (let g = 0; g < 18; g++) {
        ctx.fillStyle = "rgba(69,26,3,0.16)";
        ctx.fillRect((g * 31 + p * 19) % s, y + 4 + ((g * 7) % (plankH - 8)), 22 + (g % 18), 2);
      }
      ctx.fillStyle = "rgba(30,41,59,0.55)";
      ctx.fillRect(10, y + 6, 3, 3);
      ctx.fillRect(s - 14, y + 6, 3, 3);
    }
  }, 1, 1);

  const awning = makeProcTex(256, (ctx, s) => {
    const stripes = 8;
    const sw = s / stripes;
    for (let i = 0; i < stripes; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#dc2626" : "#fef3c7";
      ctx.fillRect(i * sw, 0, sw + 1, s);
    }
    for (let y = 0; y < s; y += 6) {
      ctx.fillStyle = "rgba(0,0,0,0.06)";
      ctx.fillRect(0, y, s, 2);
    }
  }, 1, 1);

  const soil = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let y = 8; y < s; y += 16) {
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.fillRect(0, y, s, 5);
    }
    for (let i = 0; i < 140; i++) {
      const x = (i * 37) % s, y = (i * 53) % s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.14)" : "rgba(255,255,255,0.12)";
      ctx.fillRect(x, y, 3, 2);
    }
  }, 1, 1);

  const tent = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#d97736";
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 12) {
      ctx.fillStyle = y % 24 === 0 ? "rgba(255,237,213,0.12)" : "rgba(124,45,18,0.14)";
      ctx.fillRect(0, y, s, 4);
    }
    ctx.strokeStyle = "rgba(254,243,199,0.32)";
    ctx.setLineDash([6, 4]);
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, s - 16, s - 16);
  }, 2, 1);

  const feather = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 10) {
      for (let x = (y % 20 === 0 ? 0 : 8); x < s; x += 16) {
        ctx.fillStyle = "rgba(0,0,0,0.08)";
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.28)";
        ctx.fillRect(x - 1, y - 4, 2, 6);
      }
    }
  }, 2, 2);

  const fur = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 240; i++) {
      const x = (Math.sin(i * 23.1) * 19283.7 % 1 + 1) % 1 * s;
      const y = (Math.sin(i * 61.7) * 43758.5 % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.09)" : "rgba(255,255,255,0.16)";
      ctx.fillRect(x, y, 2, 6 + (i % 5));
    }
  }, 2, 2);

  const cowSpots = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = "#1e293b";
    const spots = [[24, 28, 20], [88, 36, 22], [52, 86, 24], [106, 98, 16], [12, 96, 15]];
    spots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.72, x * 0.05, 0, Math.PI * 2);
      ctx.fill();
    });
    for (let i = 0; i < 120; i++) {
      ctx.fillStyle = "rgba(100,116,139,0.12)";
      ctx.fillRect((i * 29) % s, (i * 47) % s, 2, 5);
    }
  }, 1, 1);

  const flame = makeProcTex(128, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, s, 0, 0);
    grad.addColorStop(0, "rgba(255,255,210,0.98)");
    grad.addColorStop(0.35, "rgba(251,191,36,0.92)");
    grad.addColorStop(0.7, "rgba(249,115,22,0.75)");
    grad.addColorStop(1, "rgba(239,68,68,0.05)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(254,240,138,0.35)" : "rgba(220,38,38,0.22)";
      ctx.fillRect((i * 17) % s, (i * 11) % (s * 0.7), 6 + (i % 6), 34 + (i % 24));
    }
  }, 1, 1);

  const bark = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#6d3b1a";
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 8) {
      ctx.fillStyle = x % 16 === 0 ? "rgba(30,15,5,0.35)" : "rgba(180,110,60,0.18)";
      ctx.fillRect(x, 0, 3 + (x % 3), s);
    }
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = "rgba(20,10,4,0.25)";
      ctx.fillRect((i * 19) % s, (i * 37) % s, 2, 12 + (i % 10));
    }
  }, 1, 1);

  const foliage = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) {
      const x = (Math.sin(i * 15.7) * 29182.3 % 1 + 1) % 1 * s;
      const y = (Math.sin(i * 49.3) * 18293.7 % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 3 === 0 ? "rgba(20,83,45,0.28)" : i % 3 === 1 ? "rgba(134,239,172,0.22)" : "rgba(22,101,52,0.2)";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 4, y + 9);
      ctx.lineTo(x + 4, y + 9);
      ctx.closePath();
      ctx.fill();
    }
  }, 2, 2);

  return { grass, rock, wood, awning, soil, tent, feather, fur, cowSpots, flame, bark, foliage };
})();

function stdMat(color, roughness = 0.82, metalness = 0.06, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: true, ...extra });
}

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
  const isBird = animalId === "chicken" || animalId === "duck";
  const bodyMap = isBird ? TEX.feather : animalId === "cow" ? TEX.cowSpots : TEX.fur;
  const bodyM = stdMat(animalId === "cow" ? 0xffffff : cfg.bodyColor, 0.74, 0.04, { map: bodyMap });
  const accM = stdMat(cfg.accentColor, 0.65, 0.05);
  const eyeM = stdMat(0x1b1e28, 0.2);

  if (isBird) {
    const body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), bodyM);
    body.scale.set(0.95, 0.88, 1.2);
    body.position.y = 0.28;
    body.castShadow = true;
    g.add(body);

    // 雙側多層次翅膀與尾羽
    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.18, 0.34), bodyM);
      wing.position.set(s * 0.24, 0.3, -0.02);
      wing.rotation.z = s * -0.18;
      wing.rotation.x = 0.12;
      wing.castShadow = true;
      g.add(wing);

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.14, 5), accM);
      leg.position.set(s * 0.09, 0.07, 0.02);
      g.add(leg);
    }
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.22, 5), bodyM);
    tail.position.set(0, 0.37, -0.3);
    tail.rotation.x = -0.65;
    g.add(tail);

    const head = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), bodyM);
    head.position.set(0, 0.52, 0.17);
    head.castShadow = true;
    g.add(head);

    if (animalId === "chicken") {
      const comb = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.1, 0.14), stdMat(0xdc2626, 0.6));
      comb.position.set(0, 0.68, 0.17);
      g.add(comb);
    }

    const beak = new THREE.Mesh(
      animalId === "duck" ? new THREE.BoxGeometry(0.14, 0.05, 0.16) : new THREE.ConeGeometry(0.05, 0.12, 5),
      accM
    );
    beak.position.set(0, 0.5, 0.35);
    if (animalId === "chicken") beak.rotation.x = Math.PI / 2;
    g.add(beak);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.036), eyeM);
      eye.position.set(s * 0.1, 0.55, 0.3);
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
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.11), accM);
    snout.position.set(0, 0.44, 0.6);
    g.add(snout);

    // 耳朵、尾巴（與牛角）
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.1), bodyM);
      ear.position.set(s * 0.21, 0.6, 0.38);
      ear.rotation.z = s * -0.35;
      g.add(ear);

      if (animalId === "cow") {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 5), stdMat(0xfef3c7, 0.5));
        horn.position.set(s * 0.13, 0.71, 0.42);
        horn.rotation.z = s * -0.35;
        g.add(horn);
      }

      const eye = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.04), eyeM);
      eye.position.set(s * 0.1, 0.54, 0.59);
      g.add(eye);
      for (const lz of [-0.2, 0.2]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.046, 0.22, 6), bodyM);
        leg.position.set(s * 0.15, 0.11, lz);
        g.add(leg);
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.052, 0.05, 6), accM);
        hoof.position.set(s * 0.15, 0.025, lz);
        g.add(hoof);
      }
    }
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.018, 0.22, 5), accM);
    tail.position.set(0, 0.4, -0.38);
    tail.rotation.x = 0.55;
    g.add(tail);
  }

  g.scale.setScalar(cfg.scale * (isAdult ? 0.92 : 0.56));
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

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();

    this.plotMeshes = [];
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
    this._buildLabels();
    this._bindEvents();

    this.applySkyMode(this.store.skyMode);
    this._updateCameraPose();
    this.syncFromState();
    this._animate();
  }

  _initRenderer() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b192c);
    this.scene.fog = new THREE.FogExp2(0x102338, 0.014);

    this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.2, 220);
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.enablePan = true;
    this.controls.screenSpacePanning = true;
    this.controls.panSpeed = 0.7;
    this.controls.rotateSpeed = 0.75;
    this.controls.zoomSpeed = 0.9;
    this.controls.minPolarAngle = Math.PI * 0.14;
    this.controls.maxPolarAngle = Math.PI * 0.65;
  }

  _initLighting() {
    this.hemiLight = new THREE.HemisphereLight(0x6495ed, 0x0b192c, 0.94);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xbad7ff, 1.38);
    this.sunLight.position.set(12, 22, 12);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 65;
    const d = 15;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.fireLight = new THREE.PointLight(0xff8c24, 2.4, 9);
    this.fireLight.position.set(-0.9, 1.2, 0.5);
    this.scene.add(this.fireLight);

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

  // 固定 2.5D 視角＋手機直式自動全景縮放（確保 5 大設備在 393x852 全部看得到、點得到）
  _updateCameraPose() {
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;
    const aspect = w / h;

    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);

    if (this.mode === "tent") {
      if (aspect < 1) {
        const s = Math.min(1.65, Math.max(1.1, 0.85 / aspect));
        this.camera.position.set(0, 5.4 * s, 7.6 * s);
      } else {
        this.camera.position.set(0, 5.2, 7.4);
      }
      if (this.controls) {
        this.controls.target.set(0, 0.7, -0.5);
        this.controls.minDistance = 5;
        this.controls.maxDistance = 18;
        this.controls.update();
      } else {
        this.camera.lookAt(0, 0.7, -0.5);
      }
      return;
    }

    if (aspect < 1) {
      // 直式手機：依水平可視角精確拉遠 2.5D 鏡頭，壓低俯角以完整呈現整座浮空島與下方椎狀石體
      const distScale = Math.min(3.8, Math.max(1.25, 1.56 / aspect));
      this.camera.position.set(0, 6.2 * distScale, 20.5 * distScale);
      if (this.controls) {
        this.controls.target.set(0, -2.8, 0.2);
        this.controls.minDistance = 14;
        this.controls.maxDistance = 110;
        this.controls.update();
      } else {
        this.camera.lookAt(0, -2.8, 0.2);
      }
      if (this.scene.fog) this.scene.fog.density = 0.0022 / distScale;
    } else {
      this.camera.position.set(0, 7.6, 26.5);
      if (this.controls) {
        this.controls.target.set(0, -2.8, 0.2);
        this.controls.minDistance = 12;
        this.controls.maxDistance = 65;
        this.controls.update();
      } else {
        this.camera.lookAt(0, -2.8, 0.2);
      }
      if (this.scene.fog) this.scene.fog.density = 0.0032;
    }
  }

  _buildIslandScene() {
    this.islandGroup = new THREE.Group();
    this.scene.add(this.islandGroup);

    // 非對稱自然輪廓函數（讓空島邊緣有天然半島與凹灣，不再死板正圓）
    const islandScale = (ang) =>
      1.0 +
      0.11 * Math.sin(ang * 2.0 + 0.4) +
      0.08 * Math.cos(ang * 3.0 - 0.9) +
      0.05 * Math.sin(ang * 5.0 + 1.2);

    const shapeIslandCap = (geo, yJitter = 0) => {
      const p = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < p.count; i++) {
        v.fromBufferAttribute(p, i);
        const r = Math.hypot(v.x, v.z);
        if (r > 0.5) {
          const s = islandScale(Math.atan2(v.z, v.x));
          v.x *= s;
          v.z *= s;
          if (yJitter && v.y < 0.1) {
            v.y += Math.sin(v.x * 0.9 + v.z * 0.7) * yJitter;
          }
        }
        p.setXYZ(i, v.x, v.y, v.z);
      }
      geo.computeVertexNormals();
      return geo;
    };

    // 緊湊浮空島底座（非對稱自然草皮與草緣）
    const grassTopGeo = shapeIslandCap(new THREE.CylinderGeometry(9.2, 9.5, 0.7, 24, 1));
    const grassTop = new THREE.Mesh(grassTopGeo, stdMat(0xffffff, 0.88, 0.04, { map: TEX.grass }));
    grassTop.position.y = -0.35;
    grassTop.receiveShadow = true;
    this.islandGroup.add(grassTop);

    const grassRimGeo = shapeIslandCap(new THREE.CylinderGeometry(9.5, 9.0, 0.48, 24, 1), 0.12);
    jitterGeometry(grassRimGeo, 0.24, 0.18);
    const grassRim = new THREE.Mesh(grassRimGeo, stdMat(0x86efac, 0.88, 0.04, { map: TEX.grass }));
    grassRim.position.y = -0.62;
    this.islandGroup.add(grassRim);

    // 精細多層次椎狀岩體：貼合上方非對稱輪廓 + 稜線凸起 + 外凸岩塊 + 懸垂岩錐 + 漂浮碎石
    const rockColors = [0xaab6c6, 0x8a97a8, 0xc0cbd8];
    const rockGeo = new THREE.ConeGeometry(8.7, 9.2, 24, 6);
    const rPos = rockGeo.attributes.position;
    const rv = new THREE.Vector3();
    for (let i = 0; i < rPos.count; i++) {
      rv.fromBufferAttribute(rPos, i);
      const radial = Math.hypot(rv.x, rv.z);
      if (radial > 0.2) {
        // rockBottom 之後會繞 X 軸翻轉 180°，因此對應的島面角度為 atan2(-rv.z, rv.x)
        const topAng = Math.atan2(-rv.z, rv.x);
        const topWeight = THREE.MathUtils.clamp((rv.y + 4.6) / 9.2, 0, 1);
        const contour = 1.0 + (islandScale(topAng) - 1.0) * (0.25 + 0.75 * topWeight);
        const ang = Math.atan2(rv.z, rv.x);
        const ridge = Math.sin(ang * 5.0 + rv.y * 0.55) * 0.55 + Math.cos(ang * 9.0 - rv.y * 0.8) * 0.28;
        const strata = Math.sin(rv.y * 2.1) * 0.22;
        const scale = Math.max(0.45, contour * ((radial + ridge + strata) / radial));
        rv.x *= scale;
        rv.z *= scale;
        if (rv.y < 3.8) {
          rv.y += Math.sin(ang * 7.0 + rv.y) * 0.24;
        }
        rPos.setXYZ(i, rv.x, rv.y, rv.z);
      }
    }
    jitterGeometry(rockGeo, 0.65, 3.8);
    const rockBottom = new THREE.Mesh(rockGeo, stdMat(rockColors[0], 0.94, 0.05, { map: TEX.rock }));
    rockBottom.rotation.x = Math.PI;
    rockBottom.position.y = -5.1;
    rockBottom.castShadow = true;
    rockBottom.receiveShadow = true;
    this.islandGroup.add(rockBottom);

    // 環繞岩壁的外凸巨石與岩柱（營造真實岩石突出層次感）
    const buttressSpecs = [
      // 上層岩壁突出塊
      { a: 0.25, r: 7.4, y: -1.8, sx: 1.9, sy: 1.35, sz: 1.6, c: 1 },
      { a: 1.15, r: 7.1, y: -2.2, sx: 2.2, sy: 1.5, sz: 1.4, c: 2 },
      { a: 2.05, r: 7.5, y: -1.7, sx: 1.7, sy: 1.4, sz: 1.8, c: 0 },
      { a: 2.95, r: 7.2, y: -2.4, sx: 2.1, sy: 1.6, sz: 1.5, c: 1 },
      { a: 3.85, r: 7.4, y: -1.9, sx: 1.8, sy: 1.3, sz: 1.7, c: 2 },
      { a: 4.75, r: 7.0, y: -2.5, sx: 2.3, sy: 1.55, sz: 1.6, c: 1 },
      { a: 5.55, r: 7.3, y: -2.0, sx: 1.85, sy: 1.45, sz: 1.5, c: 0 },
      // 中層突岩與峭壁稜角
      { a: 0.7, r: 5.1, y: -4.2, sx: 1.65, sy: 1.9, sz: 1.45, c: 2 },
      { a: 1.75, r: 4.9, y: -4.6, sx: 1.8, sy: 1.75, sz: 1.5, c: 1 },
      { a: 2.65, r: 5.2, y: -4.1, sx: 1.55, sy: 2.0, sz: 1.35, c: 0 },
      { a: 3.6, r: 4.8, y: -4.8, sx: 1.9, sy: 1.8, sz: 1.55, c: 1 },
      { a: 4.5, r: 5.0, y: -4.3, sx: 1.6, sy: 1.95, sz: 1.4, c: 2 },
      { a: 5.4, r: 4.9, y: -4.7, sx: 1.75, sy: 1.7, sz: 1.5, c: 1 },
      // 下層尖銳岩柱
      { a: 0.9, r: 2.5, y: -6.9, sx: 1.15, sy: 2.1, sz: 1.1, c: 1 },
      { a: 2.5, r: 2.3, y: -7.2, sx: 1.25, sy: 2.3, sz: 1.05, c: 2 },
      { a: 4.1, r: 2.6, y: -6.8, sx: 1.1, sy: 2.0, sz: 1.15, c: 0 },
      { a: 5.7, r: 2.4, y: -7.3, sx: 1.2, sy: 2.2, sz: 1.0, c: 1 }
    ];
    buttressSpecs.forEach((b, idx) => {
      const geo = jitterGeometry(new THREE.DodecahedronGeometry(1.05, 0), 0.28);
      const mesh = new THREE.Mesh(geo, stdMat(rockColors[b.c], 0.94, 0.05, { map: TEX.rock }));
      mesh.scale.set(b.sx, b.sy, b.sz);
      mesh.position.set(Math.cos(b.a) * b.r, b.y, Math.sin(b.a) * b.r);
      mesh.rotation.set(idx * 0.4, b.a + 0.5, idx * 0.3);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.islandGroup.add(mesh);
    });

    // 底部懸垂岩錐與周圍漂浮碎石
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const spikeGeo = jitterGeometry(new THREE.ConeGeometry(0.95, 3.2, 6, 2), 0.22, 1.3);
      const spike = new THREE.Mesh(spikeGeo, stdMat(rockColors[(i + 1) % 3], 0.95, 0.05, { map: TEX.rock }));
      spike.rotation.x = Math.PI + (i % 2 === 0 ? 0.12 : -0.1);
      spike.rotation.z = (i % 2 === 0 ? -0.1 : 0.12);
      spike.position.set(Math.cos(a) * 1.45, -8.3 - (i % 2) * 0.45, Math.sin(a) * 1.45);
      this.islandGroup.add(spike);

      const pebble = new THREE.Mesh(
        jitterGeometry(new THREE.DodecahedronGeometry(0.36 + (i % 2) * 0.16, 0), 0.12),
        stdMat(rockColors[i % 3], 0.92)
      );
      pebble.position.set(Math.cos(a + 0.5) * (3.2 + (i % 2) * 1.3), -8.6 - (i % 3) * 0.6, Math.sin(a + 0.5) * (3.2 + (i % 2) * 1.3));
      this.islandGroup.add(pebble);
    }

    // 島底發光青色魔晶礦脈（嵌於岩縫間）
    const crystalMat = stdMat(0x2dd4bf, 0.22, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 0.85 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.35;
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.68, 0), crystalMat);
      cry.scale.set(0.62, 1.7, 0.62);
      const r = i % 2 === 0 ? 5.9 : 4.1;
      const y = i % 2 === 0 ? -3.1 : -5.3;
      cry.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      cry.rotation.set(Math.sin(a) * 0.45, a, Math.cos(a) * 0.45);
      this.islandGroup.add(cry);
      this.crystals.push(cry);
    }

    // 石板步道自然蜿蜒連接各設備
    const pathPts = [
      [-2.8, -1.6], [-1.8, -0.6], [-0.9, 0.5], [0.5, -0.8], [1.4, -1.5],
      [-1.9, 1.8], [-2.5, 2.6], [0.8, 1.5], [2.2, 2.2]
    ];
    pathPts.forEach(([x, z], idx) => {
      const stone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45 + (idx % 2) * 0.1, 0.52, 0.07, 7),
        stdMat(0x94a3b8, 0.9)
      );
      stone.position.set(x, 0.02, z);
      stone.receiveShadow = true;
      this.islandGroup.add(stone);
    });

    // 裝飾低模松樹（非對稱自然樹叢，全部穩固落在島內草地上）
    const treeCoords = [
      [-7.1, 0.6, 0.95], [-1.6, -6.2, 1.02], [6.2, -0.4, 0.88], [6.8, 0.9, 0.72], [0.6, 6.4, 0.84]
    ];
    treeCoords.forEach(([x, z, s]) => {
      const t = this._makePineTree();
      t.position.set(x, 0, z);
      t.scale.setScalar(s);
      this.islandGroup.add(t);
    });

    // 漂浮雲朵
    for (let i = 0; i < 10; i++) {
      const cloud = new THREE.Group();
      const cm = stdMat(0xdbeafe, 0.95);
      for (let k = 0; k < 3; k++) {
        const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1 + (k % 2) * 0.35, 0), cm);
        puff.position.set((k - 1) * 1.0, (k % 2) * 0.3, 0);
        puff.scale.set(1.2, 0.65, 0.95);
        cloud.add(puff);
      }
      const angle = (i / 10) * Math.PI * 2;
      const dist = 14 + (i % 3) * 4.5;
      cloud.position.set(Math.cos(angle) * dist, -3.5 - (i % 3) * 1.5, Math.sin(angle) * dist);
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
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.24, 0.95, 7),
      stdMat(0x9a5b32, 0.9, 0.04, { map: TEX.bark })
    );
    trunk.position.y = 0.48;
    trunk.castShadow = true;
    g.add(trunk);

    const tierColors = [0x245840, 0x2d6a4f, 0x38805e, 0x4aa376];
    for (let i = 0; i < 4; i++) {
      const coneGeo = jitterGeometry(new THREE.ConeGeometry(1.02 - i * 0.19, 1.05 - i * 0.08, 8, 2), 0.12);
      const cone = new THREE.Mesh(
        coneGeo,
        stdMat(tierColors[i], 0.86, 0.03, { map: TEX.foliage })
      );
      cone.position.y = 1.05 + i * 0.52;
      cone.rotation.y = i * 0.55;
      cone.castShadow = true;
      cone.receiveShadow = true;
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
    g.position.set(-4.6, 0, -3.4);
    g.rotation.y = 0.38;

    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 3.4), stdMat(0xc29568, 0.88, 0.04, { map: TEX.wood }));
    deck.position.y = 0.09;
    deck.receiveShadow = true;
    g.add(deck);

    const tentGeo = new THREE.ConeGeometry(1.75, 2.2, 4);
    tentGeo.rotateY(Math.PI / 4);
    const tent = new THREE.Mesh(tentGeo, stdMat(0xffffff, 0.82, 0.04, { map: TEX.tent }));
    tent.position.y = 1.28;
    tent.castShadow = true;
    g.add(tent);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.8, 6), stdMat(0x78350f));
    pole.position.y = 1.55;
    g.add(pole);

    const flag = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.4, 0.05),
      stdMat(0xfbbf24, 0.4, 0.2, { emissive: 0xd97706, emissiveIntensity: 0.3 })
    );
    flag.position.set(0.42, 2.7, 0);
    g.add(flag);

    const slope = Math.atan2(1.75 * Math.SQRT1_2, 2.2);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.96, 0.04), stdMat(0x2b1b12, 0.92));
    door.position.set(0, 0.66, 0.98);
    door.rotation.x = -slope;
    g.add(door);

    const flapMat = stdMat(0xffffff, 0.82, 0.04, { map: TEX.tent });
    for (const s of [-1, 1]) {
      const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.96, 6), flapMat);
      flap.position.set(s * 0.35, 0.66, 0.99);
      flap.rotation.x = -slope;
      flap.rotation.z = s * 0.12;
      g.add(flap);
    }

    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), stdMat(0xd4a373, 0.84, 0.05, { map: TEX.wood }));
    crate.position.set(1.25, 0.45, -0.8);
    crate.castShadow = true;
    g.add(crate);

    this.islandGroup.add(g);
  }

  _buildFarmZone() {
    const g = new THREE.Group();
    g.position.set(2.4, 0, -2.2);
    g.rotation.y = -0.18;

    const border = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 3.8), stdMat(0x9a6b42, 0.9, 0.04, { map: TEX.wood }));
    border.position.y = 0.04;
    border.receiveShadow = true;
    g.add(border);

    this.plotMeshes = [];
    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const px = (col - 1.5) * 1.1;
      const pz = (row - 1) * 1.1;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(px, 0.12, pz);

      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.95), stdMat(0x6b4428, 0.95, 0.02, { map: TEX.soil }));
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
    g.position.set(-0.9, 0, 0.5);

    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.2, 0), stdMat(0x94a3b8, 0.92, 0.05, { map: TEX.rock }));
      rock.position.set(Math.cos(a) * 0.72, 0.13, Math.sin(a) * 0.72);
      rock.castShadow = true;
      g.add(rock);
    }

    // 交叉柴薪與餘燼炭火
    const logMat = stdMat(0x6b3e21, 0.92, 0.04, { map: TEX.bark });
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 1.1, 6), logMat);
      const a = (i / 3) * Math.PI;
      log.position.set(Math.cos(a) * 0.05, 0.13 + i * 0.02, Math.sin(a) * 0.05);
      log.rotation.z = Math.PI / 2 - 0.14;
      log.rotation.y = a;
      log.castShadow = true;
      g.add(log);
    }
    const embers = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.44, 0.09, 8),
      stdMat(0x991b1b, 0.8, 0, { emissive: 0xef4444, emissiveIntensity: 1.15 })
    );
    embers.position.y = 0.07;
    g.add(embers);

    // 5 層多層次半透明火焰（外焰紅橘 → 中焰金橘 → 內芯白金）
    const flameSpecs = [
      { r: 0.34, h: 0.92, x: 0, y: 0.52, z: 0, col: 0xf97316, em: 0xea580c, op: 0.78, tilt: 0 },
      { r: 0.25, h: 0.84, x: -0.09, y: 0.49, z: 0.06, col: 0xfb923c, em: 0xf97316, op: 0.82, tilt: 0.14 },
      { r: 0.23, h: 0.78, x: 0.1, y: 0.47, z: -0.05, col: 0xfbbf24, em: 0xf59e0b, op: 0.86, tilt: -0.15 },
      { r: 0.2, h: 0.7, x: 0.02, y: 0.46, z: 0.08, col: 0xfde047, em: 0xfbbf24, op: 0.9, tilt: 0.1 },
      { r: 0.13, h: 0.54, x: 0, y: 0.42, z: 0, col: 0xfef9c3, em: 0xfef08a, op: 0.95, tilt: 0 }
    ];
    this.flameParts = [];
    flameSpecs.forEach((fs) => {
      const f = new THREE.Mesh(
        new THREE.ConeGeometry(fs.r, fs.h, 7),
        new THREE.MeshStandardMaterial({
          color: fs.col,
          map: TEX.flame,
          emissive: fs.em,
          emissiveIntensity: 1.55,
          roughness: 0.35,
          transparent: true,
          opacity: fs.op,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      f.position.set(fs.x, fs.y, fs.z);
      f.rotation.z = fs.tilt;
      g.add(f);
      this.flameParts.push(f);
    });

    // 飄升火星
    this.flameSparks = [];
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.045, 0),
        stdMat(0xfef08a, 0.2, 0, { emissive: 0xfbbf24, emissiveIntensity: 1.8 })
      );
      sp.position.set((i - 1.5) * 0.1, 0.6 + i * 0.25, ((i % 2) - 0.5) * 0.14);
      sp.userData = { baseX: sp.position.x, baseZ: sp.position.z, phase: i * 1.6 };
      g.add(sp);
      this.flameSparks.push(sp);
    }

    this.kitchenGroup = new THREE.Group();
    this.kitchenGroup.position.set(1.4, 0, -0.2);
    const table = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.72, 0.8), stdMat(0xd4a373, 0.85, 0.05, { map: TEX.wood }));
    table.position.y = 0.36;
    table.castShadow = true;
    this.kitchenGroup.add(table);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.34, 10), stdMat(0x334155, 0.45, 0.6));
    pot.position.set(-0.15, 0.88, 0);
    this.kitchenGroup.add(pot);
    this.kitchenGroup.visible = false;
    g.add(this.kitchenGroup);

    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.2, 10), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.6;
    g.add(hit);
    this._registerHit(hit, "campfire");
    this._registerHit(table, "campfire");

    this.islandGroup.add(g);
  }

  _buildAnimalZone() {
    const g = new THREE.Group();
    g.position.set(-3.2, 0, 3.6);
    g.rotation.y = 0.16;

    const pasture = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.08, 3.5), stdMat(0xb8f3c6, 0.9, 0.03, { map: TEX.grass }));
    pasture.position.y = 0.04;
    pasture.receiveShadow = true;
    g.add(pasture);

    const fenceM = stdMat(0xb88655, 0.88, 0.04, { map: TEX.wood });
    const addRail = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceM);
      m.position.set(x, y, z);
      m.castShadow = true;
      g.add(m);
    };
    addRail(4.0, 0.11, 0.1, 0, 0.48, -1.75);
    addRail(4.0, 0.11, 0.1, 0, 0.48, 1.75);
    addRail(0.1, 0.11, 3.5, -2.0, 0.48, 0);
    addRail(0.1, 0.11, 1.2, 2.0, 0.48, -1.15);
    addRail(0.1, 0.11, 1.2, 2.0, 0.48, 1.15);
    for (const px of [-2.0, -1.0, 0, 1.0, 2.0]) {
      addRail(0.14, 0.72, 0.14, px, 0.36, -1.75);
      addRail(0.14, 0.72, 0.14, px, 0.36, 1.75);
    }

    const nest = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.16, 6, 12), stdMat(0xdcb45c, 0.92));
    nest.rotation.x = Math.PI / 2;
    nest.position.set(-1.05, 0.18, -0.85);
    g.add(nest);

    this.eggsGroup = new THREE.Group();
    this.eggsGroup.position.set(-1.05, 0.2, -0.85);
    g.add(this.eggsGroup);

    this.animalsGroup = new THREE.Group();
    g.add(this.animalsGroup);

    this._registerHit(pasture, "animals");
    this.islandGroup.add(g);
  }

  _buildMerchantZone() {
    const g = new THREE.Group();
    g.position.set(3.9, 0, 3.1);
    g.rotation.y = -0.42;

    const woodMat = stdMat(0xd6a472, 0.86, 0.05, { map: TEX.wood });
    const darkWoodMat = stdMat(0x8d5b32, 0.88, 0.05, { map: TEX.wood });

    const pier = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.22, 2.8), woodMat);
    pier.position.set(0, 0.1, 0.2);
    pier.receiveShadow = true;
    g.add(pier);

    // 四角碼頭木樁
    for (const [px, pz] of [[-1.2, -1.0], [1.2, -1.0], [-1.2, 1.4], [1.2, 1.4]]) {
      const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.55, 7), darkWoodMat);
      piling.position.set(px, 0.28, pz);
      piling.castShadow = true;
      g.add(piling);
    }

    const counter = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.78, 0.85), darkWoodMat);
    counter.position.set(0, 0.52, -0.35);
    counter.castShadow = true;
    g.add(counter);

    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.1, 0.96), woodMat);
    counterTop.position.set(0, 0.92, -0.35);
    counterTop.castShadow = true;
    g.add(counterTop);

    // 條紋遮雨棚
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 1.3), stdMat(0xffffff, 0.74, 0.04, { map: TEX.awning }));
    awning.position.set(0, 1.88, -0.25);
    awning.rotation.x = 0.2;
    awning.castShadow = true;
    g.add(awning);

    for (const sx of [-0.95, 0.95]) {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 1.78, 6), darkWoodMat);
      pole.position.set(sx, 1.0, -0.7);
      pole.castShadow = true;
      g.add(pole);
    }

    // 商店吊燈與木貨箱陳列
    const lantern = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      stdMat(0xfde047, 0.2, 0.1, { emissive: 0xf59e0b, emissiveIntensity: 1.4 })
    );
    lantern.position.set(-0.75, 1.56, 0.22);
    g.add(lantern);

    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.44, 0.54), woodMat);
    crate.position.set(-0.62, 1.18, -0.35);
    crate.castShadow = true;
    g.add(crate);

    const goodsColors = [0xef4444, 0xfbbf24, 0x22c55e];
    goodsColors.forEach((col, i) => {
      const item = new THREE.Mesh(new THREE.DodecahedronGeometry(0.13, 0), stdMat(col, 0.55));
      item.position.set(0.25 + i * 0.28, 1.08, -0.32 + (i % 2) * 0.14);
      g.add(item);
    });

    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.36, 0.06), woodMat);
    signBoard.position.set(0.95, 1.45, -0.15);
    signBoard.rotation.y = 0.25;
    g.add(signBoard);

    this._registerHit(counter, "merchant");
    this._registerHit(counterTop, "merchant");
    this._registerHit(awning, "merchant");
    this._registerHit(pier, "merchant");
    this.islandGroup.add(g);
  }

  _buildTentInteriorScene() {
    this.tentGroup = new THREE.Group();
    this.tentGroup.visible = false;
    this.scene.add(this.tentGroup);

    const floor = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 4.8, 0.2, 16), stdMat(0x854d0e, 0.88));
    floor.position.y = -0.1;
    floor.receiveShadow = true;
    this.tentGroup.add(floor);

    const wall = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 4.8, 4.0, 16, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xe6a165, roughness: 0.9, side: THREE.BackSide, flatShading: true })
    );
    wall.position.y = 1.9;
    this.tentGroup.add(wall);

    // 3D 儲物箱（可直接點擊開啟）
    const chest = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.82, 0.85), stdMat(0x78350f, 0.78));
    chest.position.set(1.8, 0.41, -1.3);
    chest.castShadow = true;
    const chestBand = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.12, 0.89), stdMat(0xfbbf24, 0.35, 0.6));
    chestBand.position.set(1.8, 0.62, -1.3);
    this.tentGroup.add(chest, chestBand);

    // 可布置家具群組
    const bedG = new THREE.Group();
    const bed = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, 2.0), stdMat(0x3b82b8, 0.88));
    bed.position.set(-1.9, 0.14, -1.0);
    const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.18, 0.45), stdMat(0xfff7e8, 0.9));
    pillow.position.set(-1.9, 0.32, -1.7);
    bedG.add(bed, pillow);
    this.tentGroup.add(bedG);

    const rug = new THREE.Mesh(new THREE.CircleGeometry(1.75, 16), stdMat(0xc85a48, 0.92));
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.02;
    this.tentGroup.add(rug);

    const lanG = new THREE.Group();
    lanG.position.set(-2.1, 0, 1.1);
    const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.5, 6), stdMat(0x5c3618));
    lPost.position.y = 0.75;
    const lGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), stdMat(0x2dd4bf, 0.2, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 1.2 }));
    lGem.position.y = 1.55;
    lanG.add(lPost, lGem);
    this.tentGroup.add(lanG);

    const tabG = new THREE.Group();
    tabG.position.set(2.0, 0, 1.0);
    const tTop = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 8), stdMat(0xa16207));
    tTop.position.y = 0.52;
    const tLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 6), stdMat(0x78350f));
    tLeg.position.y = 0.25;
    tabG.add(tTop, tLeg);
    this.tentGroup.add(tabG);

    const plantG = new THREE.Group();
    plantG.position.set(-0.2, 0, -2.3);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.35, 8), stdMat(0xb45309));
    pot.position.y = 0.18;
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.36, 0), stdMat(0x579c68));
    bush.position.y = 0.55;
    plantG.add(pot, bush);
    this.tentGroup.add(plantG);

    const tropG = new THREE.Group();
    tropG.position.set(0.9, 0, -2.3);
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

    this.tentHitMeshes = [Object.assign(chest, { userData: { tentObj: "chest" } })];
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
        this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(z.id);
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
    this._updateCameraPose();
  }

  syncFromState() {
    const camp = this.store.camp;
    const now = Date.now();

    if (this.kitchenGroup) this.kitchenGroup.visible = this.store.hasUpgrade("kitchen");

    Object.entries(this.tentFurnMeshes).forEach(([id, mesh]) => {
      if (mesh) mesh.visible = camp.placedFurniture.includes(id);
    });

    const unlocked = this.store.getUnlockedPlotCount();
    this.plotMeshes.forEach((pm) => {
      const isUnlocked = pm.index < unlocked;
      const plot = camp.plots[pm.index];
      pm.soil.material.color.setHex(!isUnlocked ? 0x4b5563 : plot.watered ? 0x4b2f1c : 0x6b4428);

      while (pm.cropHolder.children.length) pm.cropHolder.remove(pm.cropHolder.children[0]);

      if (!isUnlocked) {
        const stake = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.1), stdMat(0x64748b));
        stake.position.y = 0.17;
        pm.cropHolder.add(stake);
        return;
      }
      if (!plot || !plot.cropId) return;

      const crop = CROPS[plot.cropId];
      const prog = this.store.getPlotProgress(plot, now);
      const plant = new THREE.Group();
      const leafM = stdMat(crop.leafColor, 0.8, 0.03, { map: TEX.foliage });
      const leafDarkM = stdMat(crop.leafColor, 0.85, 0.02, { map: TEX.foliage });
      const fruitM = stdMat(crop.color, 0.52, 0.06);

      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.32, 5), leafDarkM);
      stem.position.y = 0.16;
      plant.add(stem);

      for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.36, 5), leafM);
        leaf.position.set(Math.cos(a) * 0.15, 0.15, Math.sin(a) * 0.15);
        leaf.rotation.z = Math.cos(a) * 0.55;
        leaf.rotation.x = Math.sin(a) * 0.55;
        plant.add(leaf);
      }
      for (let k = 0; k < 3; k++) {
        const a = (k / 3) * Math.PI * 2 + 0.5;
        const topLeaf = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.26, 5), leafM);
        topLeaf.position.set(Math.cos(a) * 0.09, 0.27, Math.sin(a) * 0.09);
        topLeaf.rotation.z = Math.cos(a) * 0.35;
        topLeaf.rotation.x = Math.sin(a) * 0.35;
        plant.add(topLeaf);
      }
      if (prog.pct > 0.45) {
        const fruit = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), fruitM);
        fruit.position.y = 0.32;
        plant.add(fruit);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.08, 5), leafDarkM);
        cap.position.y = 0.47;
        plant.add(cap);
      }
      if (prog.state === "ready") {
        const glow = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), stdMat(0xfbbf24, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 1.2 }));
        glow.position.y = 0.78;
        plant.add(glow);
      }
      plant.scale.setScalar(0.35 + prog.pct * 0.65);
      pm.cropHolder.add(plant);
    });

    while (this.eggsGroup.children.length) this.eggsGroup.remove(this.eggsGroup.children[0]);
    camp.incubators.forEach((egg, i) => {
      const a = ANIMALS[egg.animalId];
      const prog = this.store.getEggProgress(egg, now);
      const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.18, 0), stdMat(prog.ready ? 0xfbbf24 : a.bodyColor, 0.5));
      mesh.scale.set(0.85, 1.2, 0.85);
      const ang = (i / Math.max(1, camp.incubators.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(ang) * 0.24, 0.18, Math.sin(ang) * 0.24);
      mesh.userData.wobble = prog.ready ? 6 : 1.5;
      this.eggsGroup.add(mesh);
    });

    while (this.animalsGroup.children.length) this.animalsGroup.remove(this.animalsGroup.children[0]);
    this.animalActors = [];
    camp.animals.forEach((ani, i) => {
      const prog = this.store.getAnimalProgress(ani, now);
      const mesh = buildAnimalMesh(ani.animalId, prog.ready);
      const angle = (i / Math.max(1, camp.animals.length)) * Math.PI * 2;
      mesh.position.set(Math.cos(angle) * 0.9 + 0.25, 0.08, Math.sin(angle) * 0.8 + 0.25);
      if (prog.ready) {
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.13), stdMat(0xfbbf24, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 1.2 }));
        star.position.y = 1.05;
        mesh.add(star);
      }
      this.animalsGroup.add(mesh);
      this.animalActors.push({ mesh, target: new THREE.Vector3(0.25, 0.08, 0.25), wait: Math.random() * 2 });
    });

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
    window.addEventListener("resize", () => this._updateCameraPose());

    let downX = 0;
    let downY = 0;
    this.canvas.addEventListener("pointerdown", (e) => {
      downX = e.clientX;
      downY = e.clientY;
    });

    this.canvas.addEventListener("pointerup", (e) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 8) return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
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
        this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(zoneHits[0].object.userData.zoneId);
      }
    });
  }

  _updateAnimations(dt) {
    this.flameParts.forEach((f, i) => {
      const sy = 0.86 + Math.sin(this.elapsed * (8.5 + i * 2.4) + i * 1.3) * 0.18;
      const sxz = 0.94 + Math.cos(this.elapsed * (6 + i * 1.9) + i) * 0.08;
      f.scale.set(sxz, sy, sxz);
      f.rotation.x = Math.sin(this.elapsed * (4.5 + i) + i) * 0.09;
    });
    if (this.flameSparks) {
      this.flameSparks.forEach((sp) => {
        const t = (this.elapsed * 0.9 + sp.userData.phase) % 1.4;
        sp.position.y = 0.45 + t * 0.95;
        sp.position.x = sp.userData.baseX + Math.sin(this.elapsed * 5 + sp.userData.phase) * 0.08;
        sp.position.z = sp.userData.baseZ + Math.cos(this.elapsed * 4.5 + sp.userData.phase) * 0.08;
        const s = Math.max(0.05, 1.0 - t / 1.4);
        sp.scale.setScalar(s);
      });
    }
    this.fireLight.intensity = 2.3 + Math.sin(this.elapsed * 11) * 0.45;
    this.crystals.forEach((c, i) => { c.rotation.y += dt * (0.4 + (i % 2) * 0.2); });
    this.clouds.forEach((c) => {
      c.userData.angle += c.userData.speed * dt;
      c.position.x = Math.cos(c.userData.angle) * c.userData.dist;
      c.position.z = Math.sin(c.userData.angle) * c.userData.dist;
    });
    this.eggsGroup.children.forEach((e, i) => { e.rotation.z = Math.sin(this.elapsed * (e.userData.wobble || 1.5) + i) * 0.16; });
    this.animalActors.forEach((act) => {
      act.wait -= dt;
      if (act.wait <= 0) {
        act.target.set((Math.random() - 0.5) * 2.6 + 0.25, 0.08, (Math.random() - 0.5) * 2.2 + 0.25);
        act.wait = 2.5 + Math.random() * 3.5;
      }
      const dx = act.target.x - act.mesh.position.x, dz = act.target.z - act.mesh.position.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.12) {
        act.mesh.position.x += (dx / d) * dt * 0.8;
        act.mesh.position.z += (dz / d) * dt * 0.8;
        act.mesh.rotation.y = Math.atan2(dx, dz);
        act.mesh.position.y = 0.08 + Math.abs(Math.sin(this.elapsed * 7)) * 0.06;
      }
    });
  }

  _updateLabelPositions() {
    if (this.mode !== "island") return;
    const w = window.innerWidth, h = window.innerHeight;
    ZONES.forEach((z) => {
      const el = this.zoneLabels[z.id];
      if (!el) return;
      const p = new THREE.Vector3(z.pos.x, z.labelY ?? 2.2, z.pos.z).project(this.camera);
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
    this._updateAnimations(dt);
    if (this.controls) this.controls.update();
    this.renderer.render(this.scene, this.camera);
    this._updateLabelPositions();
  }
}
