import * as THREE from "three";
import { ALL_PLACEABLE_FURNITURE } from "./data.js";
import { buildCraftFurnitureMesh, CRAFT_FURN_BOUNDS } from "./furnMeshes.js";

function makeProcCanvasTex(drawFn, rx = 1, ry = 1) {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  drawFn(c.getContext("2d"), 256);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const std = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color,
  roughness: opts.roughness ?? 0.84,
  metalness: opts.metalness ?? 0.05,
  ...opts
});

// =========================================================
// 1. 外部 4 等級帳篷外觀（Lv.1 ~ Lv.4）
// =========================================================
export function buildTentExteriorLevels(registerHit) {
  const root = new THREE.Group();
  root.position.set(1.2, 0, -11.0);

  const makeExtWindow = (w = 0.72, h = 0.68, frameColor = 0x52331b) => {
    const wg = new THREE.Group();
    const fm = std(frameColor, { roughness: 0.85 });
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.1), fm);
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(w - 0.14, h - 0.14, 0.12),
      std(0x1e3a5f, { emissive: 0xfbbf24, emissiveIntensity: 0.85, roughness: 0.25 })
    );
    const ch = new THREE.Mesh(new THREE.BoxGeometry(w - 0.1, 0.05, 0.13), fm);
    const cv = new THREE.Mesh(new THREE.BoxGeometry(0.05, h - 0.1, 0.13), fm);
    wg.add(frame, glass, ch, cv);
    return wg;
  };

  const makeExtLantern = (color = 0xfbbf24, emissive = 0xf59e0b) => {
    const lg = new THREE.Group();
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.06, 6), std(0x334155, { metalness: 0.6 }));
    cap.position.y = 0.11;
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.07, 0.16, 6),
      std(color, { emissive, emissiveIntensity: 1.5, roughness: 0.2 })
    );
    lg.add(cap, body);
    return lg;
  };

  // --- Lv.1 冒險帆布帳篷 ---
  const lv1 = new THREE.Group();
  {
    const canvasMat = std(0xf0e1c4, { roughness: 0.9, side: THREE.DoubleSide });
    const flapMat = std(0xd8c39b, { roughness: 0.9 });
    const woodMat = std(0x7c4d2b, { roughness: 0.85 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 3.2), std(0x8d5b32, { roughness: 0.88 }));
    deck.position.y = 0.07; deck.receiveShadow = true;
    const shape = new THREE.Shape();
    shape.moveTo(-1.25, 0); shape.lineTo(1.25, 0); shape.lineTo(0, 1.85); shape.closePath();
    const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth: 2.5, bevelEnabled: false });
    bodyGeo.translate(0, 0.12, -1.25);
    const body = new THREE.Mesh(bodyGeo, canvasMat);
    body.castShadow = true; body.receiveShadow = true;
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.85, 8), woodMat);
    ridge.rotation.x = Math.PI / 2; ridge.position.set(0, 1.98, 0);
    const frontPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.95, 8), woodMat);
    frontPole.position.set(0, 1.04, 1.32);
    const doorVoid = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.28, 3), std(0x1e293b, { roughness: 0.95 }));
    doorVoid.scale.set(0.95, 1, 0.15); doorVoid.position.set(0, 0.76, 1.24);
    const flapL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.15, 8), flapMat);
    flapL.position.set(-0.46, 0.7, 1.28); flapL.rotation.z = -0.35;
    const flapR = flapL.clone(); flapR.position.x = 0.46; flapR.rotation.z = 0.35;
    const lantern = makeExtLantern(0x5eead4, 0x14b8a6);
    lantern.position.set(0, 1.7, 1.38);
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.46), woodMat);
    crate.position.set(1.38, 0.31, 0.55); crate.castShadow = true;
    lv1.add(deck, body, ridge, frontPole, doorVoid, flapL, flapR, lantern, crate);
  }

  // --- Lv.2 雙層帆布大帳篷 ---
  const lv2 = new THREE.Group();
  {
    const canvasMat = std(0xf2e6cf, { roughness: 0.9 });
    const tarpMat = std(0x526d3f, { roughness: 0.85, side: THREE.DoubleSide });
    const flapMat = std(0xdac6a3, { roughness: 0.9 });
    const woodMat = std(0x6b4226, { roughness: 0.85 });
    const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.14, 3.4), std(0x8d5b32, { roughness: 0.85 }));
    deck.position.set(0, 0.07, 0.16); deck.receiveShadow = true; deck.castShadow = true;
    const tentShape = new THREE.Shape();
    tentShape.moveTo(-1.38, 0); tentShape.lineTo(1.38, 0); tentShape.lineTo(1.18, 0.82); tentShape.lineTo(0, 2.02); tentShape.lineTo(-1.18, 0.82); tentShape.closePath();
    const tentGeo = new THREE.ExtrudeGeometry(tentShape, { depth: 2.35, bevelEnabled: false });
    tentGeo.translate(0, 0.14, -1.35);
    const tentBody = new THREE.Mesh(tentGeo, canvasMat);
    tentBody.castShadow = true; tentBody.receiveShadow = true;
    const tarpL = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 3.25), tarpMat);
    tarpL.position.set(-0.72, 1.6, 0.12); tarpL.rotation.z = 0.78; tarpL.castShadow = true;
    const tarpR = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.06, 3.25), tarpMat);
    tarpR.position.set(0.72, 1.6, 0.12); tarpR.rotation.z = -0.78; tarpR.castShadow = true;
    const ridgePole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 3.35, 8), woodMat);
    ridgePole.rotation.x = Math.PI / 2; ridgePole.position.set(0, 2.22, 0.12);
    const frontCenterPole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 2.15, 8), woodMat);
    frontCenterPole.position.set(0, 1.16, 1.68);
    const doorVoid = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.25, 0.08), std(0x1e293b, { roughness: 0.95 }));
    doorVoid.position.set(0, 0.78, 1.0);
    const flapL = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 1.25, 8), flapMat);
    flapL.position.set(-0.46, 0.78, 1.05); flapL.rotation.z = -0.18;
    const flapR = flapL.clone(); flapR.position.x = 0.46; flapR.rotation.z = 0.18;
    const lantern = makeExtLantern();
    lantern.position.set(0, 1.93, 1.56);
    lv2.add(deck, tentBody, tarpL, tarpR, ridgePole, frontCenterPole, doorVoid, flapL, flapR, lantern);
    [-1.12, 1.12].forEach((px) => {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.15, 8), woodMat);
      p.position.set(px, 0.66, 1.62); p.castShadow = true;
      lv2.add(p);
    });
  }

  // --- Lv.3 溫馨原木小屋 ---
  const lv3 = new THREE.Group();
  {
    const logTex = makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#b68456"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
        ctx.fillRect(0, i * 32, s, 29);
        ctx.fillStyle = "#6b4226"; ctx.fillRect(0, i * 32 + 29, s, 3);
      }
    });
    const roofTex = makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#6d3a24"; ctx.fillRect(0, 0, s, s);
      for (let i = 0; i < 10; i++) {
        ctx.fillStyle = "#432214"; ctx.fillRect(0, i * 25.6 + 22, s, 3);
      }
    });
    const logMat = std(0xffffff, { map: logTex, roughness: 0.84 });
    const darkWood = std(0x4e2f19, { roughness: 0.86 });
    const roofMat = std(0xffffff, { map: roofTex, roughness: 0.82 });
    const stoneMat = std(0x78869b, { roughness: 0.9, flatShading: true });
    const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.24, 3.4), stoneMat);
    base.position.set(0, 0.12, 0); base.receiveShadow = true; base.castShadow = true;
    const walls = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.65, 2.8), logMat);
    walls.position.set(0, 1.06, 0); walls.castShadow = true; walls.receiveShadow = true;
    lv3.add(base, walls);
    [[-1.45, -1.4], [1.45, -1.4], [-1.45, 1.4], [1.45, 1.4]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.7, 0.18), darkWood);
      col.position.set(px, 1.06, pz); col.castShadow = true; lv3.add(col);
    });
    const eaveF = new THREE.Mesh(new THREE.BoxGeometry(3.08, 0.12, 0.14), darkWood);
    eaveF.position.set(0, 1.88, 1.4);
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 3.3), roofMat);
    roofL.position.set(-0.85, 2.34, 0); roofL.rotation.z = 0.56; roofL.castShadow = true;
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.16, 3.3), roofMat);
    roofR.position.set(0.85, 2.34, 0); roofR.rotation.z = -0.56; roofR.castShadow = true;
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-1.45, 0); gableShape.lineTo(1.45, 0); gableShape.lineTo(0, 0.96); gableShape.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 2.78, bevelEnabled: false });
    gableGeo.translate(0, 1.88, -1.39);
    const gable = new THREE.Mesh(gableGeo, std(0xd8b589, { roughness: 0.85 }));
    const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.58, 2.75, 0.58), stoneMat);
    chimney.position.set(1.22, 1.61, -0.55); chimney.castShadow = true;
    const chimTop = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.7), stoneMat);
    chimTop.position.set(1.22, 3.01, -0.55);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.78, 1.24, 0.12), darkWood);
    door.position.set(-0.45, 0.86, 1.42);
    const step = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.14, 0.5), darkWood);
    step.position.set(-0.45, 0.14, 1.65);
    const frontWin = makeExtWindow(0.76, 0.68, 0x52331b);
    frontWin.position.set(0.65, 1.11, 1.41);
    const sideWin = makeExtWindow(0.84, 0.72, 0x52331b);
    sideWin.rotation.y = Math.PI / 2; sideWin.position.set(-1.46, 1.11, 0);
    const lantern = makeExtLantern();
    lantern.position.set(-0.98, 1.31, 1.48);
    lv3.add(eaveF, roofL, roofR, gable, chimney, chimTop, door, step, frontWin, sideWin, lantern);
  }

  // --- Lv.4 石砌莊園宅邸 ---
  const lv4 = new THREE.Group();
  {
    const stoneWall = std(0x64748b, { roughness: 0.9, flatShading: true });
    const stoneTrim = std(0x94a3b8, { roughness: 0.85 });
    const upperPlaster = std(0xe7dcc8, { roughness: 0.88 });
    const darkTimber = std(0x3f2614, { roughness: 0.86 });
    const slateRoof = std(0x334155, { roughness: 0.75 });
    const terrace = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.3, 4.0), stoneWall);
    terrace.position.set(0, 0.15, 0); terrace.receiveShadow = true; terrace.castShadow = true;
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.14, 0.55), stoneTrim);
    step1.position.set(0, 0.08, 2.2);
    const lowerBody = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.45, 3.2), stoneWall);
    lowerBody.position.set(0, 1.02, -0.1); lowerBody.castShadow = true; lowerBody.receiveShadow = true;
    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.85, 3.1), upperPlaster);
    upperBody.position.set(0, 2.16, -0.1); upperBody.castShadow = true;
    lv4.add(terrace, step1, lowerBody, upperBody);
    [[-1.72, -1.68], [1.72, -1.68], [-1.72, 1.48], [1.72, 1.48]].forEach(([px, pz]) => {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.35, 0.22), darkTimber);
      col.position.set(px, 1.46, pz); col.castShadow = true; lv4.add(col);
    });
    const midBelt = new THREE.Mesh(new THREE.BoxGeometry(3.62, 0.14, 3.32), darkTimber);
    midBelt.position.set(0, 1.76, -0.1);
    const gableShape = new THREE.Shape();
    gableShape.moveTo(-1.82, 0); gableShape.lineTo(1.82, 0); gableShape.lineTo(0, 1.35); gableShape.closePath();
    const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 3.14, bevelEnabled: false });
    gableGeo.translate(0, 2.58, -1.67);
    const gable = new THREE.Mesh(gableGeo, upperPlaster);
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.18, 3.65), slateRoof);
    roofL.position.set(-1.05, 3.2, -0.1); roofL.rotation.z = 0.65; roofL.castShadow = true;
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.18, 3.65), slateRoof);
    roofR.position.set(1.05, 3.2, -0.1); roofR.rotation.z = -0.65; roofR.castShadow = true;
    const chimBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 2.4, 0.76), stoneWall);
    chimBase.position.set(1.52, 1.34, -0.65); chimBase.castShadow = true;
    const chimTop = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.85, 0.58), stoneWall);
    chimTop.position.set(1.52, 3.14, -0.65); chimTop.castShadow = true;
    const chimCap = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.14, 0.74), stoneTrim);
    chimCap.position.set(1.52, 4.09, -0.65);
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.36, 0.14), darkTimber);
    door.position.set(0, 0.99, 1.51);
    const porchRoof = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.12, 0.65), slateRoof);
    porchRoof.position.set(0, 1.8, 1.76); porchRoof.rotation.x = 0.22;
    const fwL = makeExtWindow(0.68, 0.74, 0x3f2614); fwL.position.set(-1.05, 1.09, 1.52);
    const fwR = makeExtWindow(0.68, 0.74, 0x3f2614); fwR.position.set(1.05, 1.09, 1.52);
    const atticWin = makeExtWindow(0.64, 0.64, 0x3f2614); atticWin.position.set(0, 2.19, 1.46);
    lv4.add(midBelt, gable, roofL, roofR, chimBase, chimTop, chimCap, door, porchRoof, fwL, fwR, atticWin);
    [-0.78, 0.78].forEach((lx) => {
      const l = makeExtLantern(0xfef08a, 0xf59e0b);
      l.position.set(lx, 1.39, 1.62);
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.26, 8), stoneTrim);
      pot.position.set(lx * 1.15, 0.44, 1.75);
      const shrub = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), std(0x16a34a));
      shrub.position.set(lx * 1.15, 0.66, 1.75);
      lv4.add(l, pot, shrub);
    });
  }

  const levels = { 1: lv1, 2: lv2, 3: lv3, 4: lv4 };
  Object.values(levels).forEach((grp) => {
    grp.visible = false;
    grp.traverse((m) => { if (m.isMesh) registerHit(m, "tent"); });
    root.add(grp);
  });
  lv1.visible = true;

  return { group: root, levels };
}

// =========================================================
// 2. 帳篷內部正方體透視裝潢系統
// =========================================================
const ROOM_LEVELS = [
  {
    lv: 1, name: "冒險帆布帳篷", size: 6.0, wallH: 3.8, camD: 17.8, targetY: 1.45,
    floorTex: "woodFloor", floorBaseColor: 0x4b3621, wallTex: "wallCanvas", trimColor: 0x855e3c,
    showBackWin: false, showSideWin: false, showBaseboard: false
  },
  {
    lv: 2, name: "雙層帆布大帳篷", size: 7.0, wallH: 4.2, camD: 18.6, targetY: 1.5,
    floorTex: "woodFloor", floorBaseColor: 0x5c3a21, wallTex: "wallCanvas", trimColor: 0x6b4226,
    showBackWin: true, showSideWin: false, showBaseboard: true
  },
  {
    lv: 3, name: "溫馨原木小屋", size: 8.0, wallH: 4.6, camD: 19.5, targetY: 1.6,
    floorTex: "woodFloor", floorBaseColor: 0x5c3a21, wallTex: "wallWood", trimColor: 0x6b4226,
    showBackWin: true, showSideWin: false, showBaseboard: true
  },
  {
    lv: 4, name: "石砌莊園宅邸", size: 9.5, wallH: 5.2, camD: 21.2, targetY: 1.75,
    floorTex: "stoneFloor", floorBaseColor: 0x475569, wallTex: "wallWood", trimColor: 0x4a2c16,
    showBackWin: true, showSideWin: true, showBaseboard: true
  }
];

const FURNITURE_CATALOG = [
  { id: "bed", name: "暖藍睡袋床", icon: "🛏️", defaultX: -2.2, defaultZ: -2.2, halfW: 0.8, halfD: 1.1 },
  { id: "rug", name: "暖橘編織地毯", icon: "🧶", defaultX: 0.5, defaultZ: 0.5, halfW: 1.35, halfD: 1.05 },
  { id: "lantern", name: "魔晶營燈架", icon: "🏮", defaultX: -3.0, defaultZ: 1.8, halfW: 0.52, halfD: 0.38 },
  { id: "table", name: "原木小茶几", icon: "🪑", defaultX: 0.5, defaultZ: 0.5, halfW: 0.72, halfD: 0.72 },
  { id: "plant", name: "翠綠盆栽", icon: "🪴", defaultX: 2.8, defaultZ: -2.6, halfW: 0.42, halfD: 0.42 },
  { id: "trophy", name: "黃金魔晶", icon: "💎", defaultX: 2.8, defaultZ: 2.4, halfW: 0.4, halfD: 0.4 },
  { id: "hearth", name: "石砌暖壁爐", icon: "🔥", defaultX: 1.0, defaultZ: -3.2, halfW: 0.8, halfD: 0.45 },
  { id: "chest", name: "鐵箍儲物箱", icon: "📦", defaultX: -3.0, defaultZ: 0.2, halfW: 0.52, halfD: 0.36 }
];

const PARTITION_CATALOG = [
  { id: "part_wall", name: "一單位實牆", icon: "🧱", halfW: 0.5, halfD: 0.09 },
  { id: "part_doorframe", name: "室內門框", icon: "🚪", halfW: 0.5, halfD: 0.09 },
  { id: "part_arch", name: "拱門造型", icon: "🏛️", halfW: 0.5, halfD: 0.09 },
  { id: "part_half_frosted", name: "半牆毛玻璃", icon: "🪟", halfW: 0.5, halfD: 0.09 },
  { id: "part_full_glass", name: "落地玻璃", icon: "✨", halfW: 0.5, halfD: 0.09 }
];

export function createTentInteriorController({ scene, camera, controls, canvas, store, onOpenChest, onExit, onShadowDirty }) {
  const TEX = {
    woodFloor: makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#b78352"; ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 32) {
        ctx.fillStyle = (y / 32) % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)";
        ctx.fillRect(0, y, s, 30);
        ctx.fillStyle = "rgba(65,34,12,0.35)"; ctx.fillRect(0, y + 30, s, 2);
        ctx.fillRect(((y * 7) % 180) + 36, y, 2, 30);
      }
    }, 3, 3),
    stoneFloor: makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#64748b"; ctx.fillRect(0, 0, s, s);
      for (let y = 0; y < s; y += 64) {
        for (let x = 0; x < s; x += 64) {
          ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? "#7c8ea3" : "#6c7e93";
          ctx.fillRect(x + 2, y + 2, 60, 60);
        }
      }
    }, 3, 3),
    wallWood: makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#d9b991"; ctx.fillRect(0, 0, s, s);
      for (let x = 0; x < s; x += 32) {
        ctx.fillStyle = (x / 32) % 2 === 0 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.05)";
        ctx.fillRect(x, 0, 30, s);
        ctx.fillStyle = "rgba(92,55,25,0.22)"; ctx.fillRect(x + 30, 0, 2, s);
      }
    }, 3, 1.5),
    wallCanvas: makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#efe2cc"; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = "rgba(140,105,65,0.12)";
      for (let i = 0; i < s; i += 16) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, s); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(s, i); ctx.stroke();
      }
    }, 3, 2.5),
    rug: makeProcCanvasTex((ctx, s) => {
      ctx.fillStyle = "#ea580c"; ctx.fillRect(0, 0, s, s);
      ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 10; ctx.strokeRect(18, 18, s - 36, s - 36);
      ctx.fillStyle = "#fed7aa"; ctx.beginPath();
      ctx.moveTo(s / 2, 48); ctx.lineTo(s - 48, s / 2); ctx.lineTo(s / 2, s - 48); ctx.lineTo(48, s / 2);
      ctx.closePath(); ctx.fill();
    }, 1, 1)
  };

  const isVisitReadOnly = () => Boolean(store.isVisiting && store.isVisiting());
  const sharedTextures = new Set(Object.values(TEX));
  function disposeTentObject(obj) {
    if (!obj) return;
    obj.traverse((node) => {
      if (node.geometry && !node.geometry.userData?.shared && typeof node.geometry.dispose === "function") {
        node.geometry.dispose();
      }
      if (node.material) {
        const mats = Array.isArray(node.material) ? node.material : [node.material];
        mats.forEach((m) => {
          if (!m || m.userData?.shared) return;
          if (m.map && !sharedTextures.has(m.map) && typeof m.map.dispose === "function") {
            m.map.dispose();
          }
          if (typeof m.dispose === "function") m.dispose();
        });
      }
    });
  }

  const tentGroup = new THREE.Group();
  tentGroup.visible = false;
  scene.add(tentGroup);

  const floorBaseMat = std(0x5c3a21, { roughness: 0.9 }); floorBaseMat.userData.shared = true;
  const floorBase = new THREE.Mesh(new THREE.BoxGeometry(1, 0.4, 1), floorBaseMat);
  floorBase.position.y = -0.2; floorBase.receiveShadow = true;
  tentGroup.add(floorBase);

  const floorMat = std(0xffffff, { map: TEX.woodFloor, roughness: 0.78 }); floorMat.userData.shared = true;
  const floorTop = new THREE.Mesh(new THREE.BoxGeometry(1, 0.04, 1), floorMat);
  floorTop.position.y = 0.02; floorTop.receiveShadow = true;
  tentGroup.add(floorTop);

  let gridHelper = new THREE.GridHelper(8, 8, 0x5eead4, 0x94a3b8);
  gridHelper.position.y = 0.045; gridHelper.material.transparent = true; gridHelper.material.opacity = 0.35; gridHelper.visible = false;
  tentGroup.add(gridHelper);

  const wallMat = std(0xffffff, { map: TEX.wallWood, roughness: 0.85 }); wallMat.userData.shared = true;
  const wallBack = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 0.2), wallMat);
  wallBack.receiveShadow = true; wallBack.castShadow = true;
  const wallLeft = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1, 1), wallMat);
  wallLeft.receiveShadow = true; wallLeft.castShadow = true;
  tentGroup.add(wallBack, wallLeft);

  const trimMat = std(0x6b4226, { roughness: 0.85 }); trimMat.userData.shared = true;
  const cornerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1, 0.26), trimMat);
  const topBeamZ = new THREE.Mesh(new THREE.BoxGeometry(1, 0.16, 0.26), trimMat);
  const topBeamX = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.16, 1), trimMat);
  const baseboardZ = new THREE.Mesh(new THREE.BoxGeometry(1, 0.36, 0.08), trimMat);
  const baseboardX = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.36, 1), trimMat);
  tentGroup.add(cornerPillar, topBeamZ, topBeamX, baseboardZ, baseboardX);

  const makeWindowGroup = () => {
    const wg = new THREE.Group();
    const wf = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.55, 0.24), trimMat);
    const wgl = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.26, 0.26), std(0x1e3a5f, { emissive: 0x38bdf8, emissiveIntensity: 0.45, roughness: 0.2 }));
    const wch = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.07, 0.28), trimMat);
    const wcv = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.28, 0.28), trimMat);
    wg.add(wf, wgl, wch, wcv);
    return wg;
  };
  const winBackGroup = makeWindowGroup();
  const winLeftGroup = makeWindowGroup();
  winLeftGroup.rotation.y = Math.PI / 2;
  tentGroup.add(winBackGroup, winLeftGroup);

  const selectBoxGroup = new THREE.Group();
  const selBoxMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide });
  const selBarN = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.08), selBoxMat); selBarN.rotation.x = -Math.PI / 2;
  const selBarS = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.08), selBoxMat); selBarS.rotation.x = -Math.PI / 2;
  const selBarW = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 1), selBoxMat); selBarW.rotation.x = -Math.PI / 2;
  const selBarE = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 1), selBoxMat); selBarE.rotation.x = -Math.PI / 2;
  selectBoxGroup.add(selBarN, selBarS, selBarW, selBarE);
  selectBoxGroup.position.y = 0.065; selectBoxGroup.visible = false;
  tentGroup.add(selectBoxGroup);

  const animatedProps = [];
  function buildFurnMesh(id) {
    const g = new THREE.Group();
    const oak = std(0x8d5b32, { roughness: 0.85 });
    const darkOak = std(0x52331b, { roughness: 0.88 });
    const iron = std(0x475569, { roughness: 0.35, metalness: 0.8 });
    const brass = std(0xfbbf24, { roughness: 0.25, metalness: 0.78 });
    const cream = std(0xfef9ef, { roughness: 0.92 });

    if (id === "bed") {
      // 四柱實木床架 + 床頭格柵 + 雙枕頭 + 摺疊被單
      [[-0.7, -0.98], [0.7, -0.98], [-0.7, 0.98], [0.7, 0.98]].forEach(([px, pz]) => {
        const isHead = pz < 0;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, isHead ? 0.96 : 0.56, 8), darkOak);
        post.position.set(px, isHead ? 0.48 : 0.28, pz); post.castShadow = true;
        const finial = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 8), oak);
        finial.position.set(px, isHead ? 0.98 : 0.58, pz);
        g.add(post, finial);
      });
      const frame = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.18, 1.98), darkOak);
      frame.position.y = 0.22; frame.castShadow = true;
      const headTop = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.1, 0.08), darkOak);
      headTop.position.set(0, 0.84, -0.98);
      for (let sx = -0.45; sx <= 0.46; sx += 0.225) {
        const slat = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.46, 0.04), oak);
        slat.position.set(sx, 0.58, -0.98);
        g.add(slat);
      }
      const footBoard = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.22, 0.07), darkOak);
      footBoard.position.set(0, 0.4, 0.98);
      const matt = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.18, 1.88), std(0xf8fafc, { roughness: 0.9 }));
      matt.position.y = 0.38;
      const quilt = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 1.24), std(0x0284c7, { roughness: 0.85 }));
      quilt.position.set(0, 0.4, 0.34); quilt.castShadow = true;
      const fold = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.22), std(0xbae6fd, { roughness: 0.88 }));
      fold.position.set(0, 0.49, -0.2);
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.13, 0.36), cream);
      pL.position.set(-0.34, 0.52, -0.7); pL.rotation.x = 0.16;
      const pR = pL.clone(); pR.position.x = 0.34;
      g.add(frame, headTop, footBoard, matt, quilt, fold, pL, pR);
    } else if (id === "rug") {
      const r = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.03, 1.96), std(0xffffff, { map: TEX.rug, roughness: 0.95 }));
      r.position.y = 0.045; r.receiveShadow = true;
      g.add(r);
      for (let z = -0.84; z <= 0.86; z += 0.18) {
        [-1.33, 1.33].forEach((x) => {
          const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.11, 6), cream);
          tassel.rotation.z = Math.PI / 2;
          tassel.position.set(x, 0.04, z);
          g.add(tassel);
        });
      }
    } else if (id === "lantern") {
      const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.1, 8), darkOak);
      base1.position.y = 0.05;
      const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.1, 8), iron);
      base2.position.y = 0.14;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 1.72, 10), iron);
      pole.position.y = 1.0; pole.castShadow = true;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.05, 0.05), iron);
      arm.position.set(0.2, 1.82, 0);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.035), iron);
      brace.position.set(0.12, 1.7, 0); brace.rotation.z = 0.72;
      // 懸吊六角燈籠籠框 + 魔晶
      const hook = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.14, 6), iron);
      hook.position.set(0.38, 1.74, 0);
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.12, 6), iron);
      cap.position.set(0.38, 1.66, 0);
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.05, 6), iron);
      bot.position.set(0.38, 1.34, 0);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), std(0x5eead4, { emissive: 0x14b8a6, emissiveIntensity: 1.8, roughness: 0.15 }));
      orb.position.set(0.38, 1.5, 0);
      g.add(base1, base2, pole, arm, brace, hook, cap, bot, orb);
      animatedProps.push({ type: "spin", mesh: orb });
    } else if (id === "table") {
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.65, 0.08, 24), oak);
      top.position.y = 0.62; top.castShadow = true; top.receiveShadow = true;
      const apron = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.06, 20), darkOak);
      apron.position.y = 0.56;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.48, 12), darkOak);
      leg.position.y = 0.32; leg.castShadow = true;
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.34), darkOak);
        foot.position.set(Math.cos(a) * 0.2, 0.04, Math.sin(a) * 0.2);
        foot.rotation.y = -a + Math.PI / 2;
        g.add(foot);
      }
      // 馬克杯 + 托盤 + 兩本精裝書 + 小蠟燭
      const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.02, 12), cream);
      saucer.position.set(0.22, 0.67, 0.14);
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.06, 0.12, 10), std(0x38bdf8));
      mug.position.set(0.22, 0.73, 0.14);
      const book1 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.22), std(0xb45309));
      book1.position.set(-0.2, 0.685, -0.08); book1.rotation.y = 0.35;
      const book2 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.04, 0.2), std(0x1d4ed8));
      book2.position.set(-0.18, 0.73, -0.06); book2.rotation.y = 0.18;
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.12, 8), cream);
      candle.position.set(0.05, 0.72, -0.22);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 6), new THREE.MeshBasicMaterial({ color: 0xfbbf24 }));
      flame.position.set(0.05, 0.8, -0.22);
      g.add(top, apron, leg, saucer, mug, book1, book2, candle, flame);
    } else if (id === "plant") {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.19, 0.34, 14), std(0xb45309, { roughness: 0.78 }));
      pot.position.y = 0.17; pot.castShadow = true;
      const potRim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.28, 0.07, 14), std(0xc2410c, { roughness: 0.75 }));
      potRim.position.y = 0.35;
      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.04, 12), std(0x3f2314, { roughness: 0.95 }));
      soil.position.y = 0.36;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.28, 8), std(0x4d7c0f));
      stem.position.y = 0.48;
      g.add(pot, potRim, soil, stem);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), std(i % 2 === 0 ? 0x22c55e : 0x16a34a, { roughness: 0.75 }));
        leaf.scale.set(0.75, 0.22, 1.75);
        leaf.position.set(Math.cos(a) * 0.2, 0.56 + (i % 2) * 0.12, Math.sin(a) * 0.2);
        leaf.rotation.y = -a + Math.PI / 2;
        leaf.rotation.x = i % 2 === 0 ? 0.45 : 0.25;
        leaf.castShadow = true;
        g.add(leaf);
      }
    } else if (id === "trophy") {
      const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.12, 8), std(0x334155));
      pedBase.position.y = 0.06;
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.5, 8), std(0x475569));
      ped.position.y = 0.36; ped.castShadow = true;
      const pedTop = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.26, 0.08, 8), brass);
      pedTop.position.y = 0.64;
      const plaque = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.12, 0.03), brass);
      plaque.position.set(0, 0.36, 0.26);
      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), std(0xfacc15, { emissive: 0xf59e0b, emissiveIntensity: 1.25, metalness: 0.4, roughness: 0.15 }));
      gem.position.y = 0.96;
      g.add(pedBase, ped, pedTop, plaque, gem);
      animatedProps.push({ type: "spin", mesh: gem });
    } else if (id === "hearth") {
      const stone = std(0x64748b, { roughness: 0.92, flatShading: true });
      const darkStone = std(0x475569, { roughness: 0.94, flatShading: true });
      const hearthPad = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.12, 0.92), darkStone);
      hearthPad.position.set(0, 0.06, 0.06); hearthPad.receiveShadow = true;
      const base = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.18, 0.7), stone);
      base.position.y = 0.68; base.castShadow = true;
      const mantle = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.12, 0.8), darkOak);
      mantle.position.set(0, 1.32, 0.02); mantle.castShadow = true;
      const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.52, 2.0, 4), stone);
      chimney.rotation.y = Math.PI / 4; chimney.position.y = 2.34; chimney.castShadow = true;
      const firebox = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.62, 0.28), std(0x0f172a));
      firebox.position.set(0, 0.44, 0.25);
      // 燃燒炭床與交叉柴薪
      const embers = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.28, 0.06, 10),
        new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 1.2, roughness: 0.85 })
      );
      embers.position.set(0, 0.14, 0.31);
      const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.06, 0.56, 8), darkOak);
      log1.rotation.z = Math.PI / 2 - 0.14; log1.rotation.y = 0.22; log1.position.set(0, 0.18, 0.31);
      const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.52, 8), darkOak);
      log2.rotation.z = Math.PI / 2 + 0.16; log2.rotation.y = -0.26; log2.position.set(0, 0.2, 0.32);

      // 漸層柔和火舌貼圖＋交叉火光面＋亮黃內芯＋飄升火星
      const hearthFlameTex = makeProcCanvasTex((ctx, s) => {
        ctx.clearRect(0, 0, s, s);
        const grad = ctx.createRadialGradient(s * 0.5, s * 0.76, s * 0.04, s * 0.5, s * 0.58, s * 0.44);
        grad.addColorStop(0.0, "rgba(255, 252, 210, 1.0)");
        grad.addColorStop(0.28, "rgba(253, 210, 72, 0.95)");
        grad.addColorStop(0.58, "rgba(249, 115, 22, 0.72)");
        grad.addColorStop(0.84, "rgba(220, 38, 38, 0.24)");
        grad.addColorStop(1.0, "rgba(220, 38, 38, 0.0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(s * 0.5, s * 0.06);
        ctx.bezierCurveTo(s * 0.82, s * 0.42, s * 0.86, s * 0.82, s * 0.5, s * 0.94);
        ctx.bezierCurveTo(s * 0.14, s * 0.82, s * 0.18, s * 0.42, s * 0.5, s * 0.06);
        ctx.fill();
      }, 128);
      const flameMat = new THREE.MeshBasicMaterial({
        map: hearthFlameTex,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      const flameGroup = new THREE.Group();
      flameGroup.position.set(0, 0.39, 0.32);
      for (let fi = 0; fi < 3; fi++) {
        const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.52), flameMat);
        sheet.rotation.y = (fi / 3) * Math.PI;
        flameGroup.add(sheet);
      }
      const flameCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 10, 8),
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.75, blending: THREE.AdditiveBlending, depthWrite: false })
      );
      flameCore.scale.set(0.85, 1.45, 0.75);
      flameCore.position.set(0, -0.06, 0);
      flameGroup.add(flameCore);

      for (let si = 0; si < 3; si++) {
        const spark = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.018, 0),
          new THREE.MeshBasicMaterial({ color: 0xfde047 })
        );
        spark.position.set((si - 1) * 0.11, 0.25 + si * 0.12, 0.31 + (si % 2) * 0.03);
        g.add(spark);
        animatedProps.push({ type: "hearthSpark", mesh: spark, baseX: spark.position.x, phase: si * 1.9 });
      }

      const hearthLight = new THREE.PointLight(0xff8c24, 1.15, 4.2);
      hearthLight.position.set(0, 0.48, 0.52);

      // 壁爐架上的燭台與小畫框
      [-0.52, 0.52].forEach((cx) => {
        const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.14, 8), brass);
        cs.position.set(cx, 1.45, 0.1);
        g.add(cs);
      });
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.04), darkOak);
      frame.position.set(0, 1.54, 0.12);
      g.add(hearthPad, base, mantle, chimney, firebox, embers, log1, log2, flameGroup, hearthLight, frame);
      animatedProps.push({ type: "hearthFlame", mesh: flameGroup, light: hearthLight });
    } else if (id === "chest") {
      // 4個鐵包角底座
      [[-0.42, -0.24], [0.42, -0.24], [-0.42, 0.24], [0.42, 0.24]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.08, 0.11), iron);
        foot.position.set(fx, 0.04, fz);
        g.add(foot);
      });
      // 箱體主體 + 木板橫紋飾條
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.42, 0.58), darkOak);
      box.position.y = 0.27; box.castShadow = true; box.receiveShadow = true;
      const plankTrim = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.04, 0.6), oak);
      plankTrim.position.y = 0.27;
      // 圓弧拱頂箱蓋（軸向沿 X、弧頂朝 +Y）
      const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.92, 16, 1, false, 0, Math.PI), oak);
      lid.rotation.z = Math.PI / 2;
      lid.position.y = 0.48; lid.castShadow = true;
      // 兩道鐵箍＋弧頂鐵帶＋黃銅鉚釘
      [-0.27, 0.27].forEach((bx) => {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.44, 0.61), iron);
        strap.position.set(bx, 0.28, 0);
        const lidStrap = new THREE.Mesh(new THREE.CylinderGeometry(0.302, 0.302, 0.075, 16, 1, false, 0, Math.PI), iron);
        lidStrap.rotation.z = Math.PI / 2;
        lidStrap.position.set(bx, 0.48, 0);
        const rivetF = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), brass);
        rivetF.position.set(bx, 0.32, 0.31);
        const rivetB = rivetF.clone(); rivetB.position.z = -0.31;
        g.add(strap, lidStrap, rivetF, rivetB);
      });
      // 兩側鐵環提把
      [-0.47, 0.47].forEach((sx) => {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.14), iron);
        plate.position.set(sx, 0.3, 0);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.014, 6, 12), brass);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(sx + (sx < 0 ? -0.02 : 0.02), 0.26, 0);
        g.add(plate, ring);
      });
      // 中央鐵框緣與黃銅鎖扣
      const rim = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.055, 0.61), iron);
      rim.position.y = 0.48;
      const lockPlate = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.18, 0.04), brass);
      lockPlate.position.set(0, 0.45, 0.31);
      const keyhole = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.02), std(0x0f172a));
      keyhole.position.set(0, 0.43, 0.33);
      g.add(box, plankTrim, lid, rim, lockPlate, keyhole);
    }
    return g;
  }

  let currentLvIdx = 0;
  let ROOM_SIZE = ROOM_LEVELS[0].size;
  let WALL_H = ROOM_LEVELS[0].wallH;
  let HALF = ROOM_SIZE / 2;
  let active = false;
  let selectedId = null;
  let themeOverride = null;
  const placedMap = new Map();

  const frostedGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdbeafe,
    transparent: true,
    opacity: 0.62,
    roughness: 0.68,
    metalness: 0.08,
    side: THREE.DoubleSide
  });
  frostedGlassMat.userData.shared = true;
  const clearGlassMat = new THREE.MeshStandardMaterial({
    color: 0xbae6fd,
    transparent: true,
    opacity: 0.3,
    roughness: 0.12,
    metalness: 0.22,
    side: THREE.DoubleSide
  });
  clearGlassMat.userData.shared = true;
  const darkMetalMat = std(0x334155, { roughness: 0.45, metalness: 0.45 });
  darkMetalMat.userData.shared = true;

  function buildPartitionMesh(partId) {
    const g = new THREE.Group();
    const W = 1.0;
    const H = 2.65;
    const T = 0.18;

    const addBox = (w, h, d, mat, x = 0, y = 0, z = 0, cast = true, recv = true) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = cast;
      m.receiveShadow = recv;
      g.add(m);
      return m;
    };

    if (partId === "part_wall") {
      // 主牆體 y: 0.22 ~ H-0.08，上下飾條不與主牆共面
      const bodyH = H - 0.30;
      addBox(W, bodyH, T, wallMat, 0, 0.22 + bodyH / 2, 0);
      addBox(W, 0.22, T + 0.04, trimMat, 0, 0.11, 0);
      addBox(W, 0.08, T + 0.04, trimMat, 0, H - 0.04, 0);
    } else if (partId === "part_doorframe") {
      const jambW = 0.14;
      const lintelH = 0.40;
      const colH = H - 0.08;
      addBox(jambW, colH, T, wallMat, -W / 2 + jambW / 2, colH / 2, 0);
      addBox(jambW, colH, T, wallMat, W / 2 - jambW / 2, colH / 2, 0);
      addBox(W - jambW * 2, lintelH, T, wallMat, 0, colH - lintelH / 2, 0);
      // 門框木條修飾（避開頂帽與門楣共面）
      const casingH = colH - lintelH - 0.07;
      addBox(0.05, casingH, T + 0.04, trimMat, -W / 2 + jambW + 0.005, 0.025 + casingH / 2, 0);
      addBox(0.05, casingH, T + 0.04, trimMat, W / 2 - jambW - 0.005, 0.025 + casingH / 2, 0);
      addBox(W, 0.08, T + 0.04, trimMat, 0, H - 0.04, 0);
      addBox(W - jambW * 2 + 0.06, 0.07, T + 0.04, trimMat, 0, colH - lintelH - 0.035, 0);
      addBox(W - jambW * 2, 0.025, T + 0.02, trimMat, 0, 0.0125, 0, false, true);
    } else if (partId === "part_arch") {
      const archR = 0.35;
      const springY = 1.82;
      const bodyTop = H - 0.08;
      const shape = new THREE.Shape();
      shape.moveTo(-W / 2, 0);
      shape.lineTo(-W / 2, bodyTop);
      shape.lineTo(W / 2, bodyTop);
      shape.lineTo(W / 2, 0);
      shape.lineTo(archR, 0);
      shape.lineTo(archR, springY);
      shape.absarc(0, springY, archR, 0, Math.PI, false);
      shape.lineTo(-archR, 0);
      shape.closePath();

      const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false, curveSegments: 16 });
      geo.translate(0, 0, -T / 2);
      const archMesh = new THREE.Mesh(geo, wallMat);
      archMesh.castShadow = true;
      archMesh.receiveShadow = true;
      g.add(archMesh);

      // 前後外貼式踢腳飾條（不與主體側邊共面）
      addBox(0.15, 0.22, 0.022, trimMat, -W / 2 + 0.075, 0.11, T / 2 + 0.011);
      addBox(0.15, 0.22, 0.022, trimMat, W / 2 - 0.075, 0.11, T / 2 + 0.011);
      addBox(0.15, 0.22, 0.022, trimMat, -W / 2 + 0.075, 0.11, -T / 2 - 0.011);
      addBox(0.15, 0.22, 0.022, trimMat, W / 2 - 0.075, 0.11, -T / 2 - 0.011);
      addBox(W, 0.08, T + 0.04, trimMat, 0, H - 0.04, 0);
    } else if (partId === "part_half_frosted") {
      const lowH = 1.15;
      const bodyH = lowH - 0.22;
      addBox(W, bodyH, T, wallMat, 0, 0.22 + bodyH / 2, 0);
      addBox(W, 0.22, T + 0.04, trimMat, 0, 0.11, 0);
      addBox(W, 0.08, T + 0.05, trimMat, 0, lowH + 0.04, 0);
      // 上半部毛玻璃與細邊框（不與頂條共面）
      const sillTop = lowH + 0.08;
      const topBarBot = H - 0.07;
      const glassH = topBarBot - sillTop;
      const glassY = sillTop + glassH / 2;
      addBox(W - 0.12, glassH, 0.04, frostedGlassMat, 0, glassY, 0, false, true);
      addBox(0.06, glassH, 0.1, darkMetalMat, -W / 2 + 0.03, glassY, 0);
      addBox(0.06, glassH, 0.1, darkMetalMat, W / 2 - 0.03, glassY, 0);
      addBox(W, 0.07, 0.12, darkMetalMat, 0, H - 0.035, 0);
    } else if (partId === "part_full_glass") {
      const botH = 0.05;
      const topH = 0.07;
      const glassH = H - botH - topH;
      const glassY = botH + glassH / 2;
      addBox(W - 0.12, glassH, 0.035, clearGlassMat, 0, glassY, 0, false, true);
      addBox(0.06, glassH, 0.1, darkMetalMat, -W / 2 + 0.03, glassY, 0);
      addBox(0.06, glassH, 0.1, darkMetalMat, W / 2 - 0.03, glassY, 0);
      addBox(W, topH, 0.12, darkMetalMat, 0, H - topH / 2, 0);
      addBox(W, botH, 0.12, darkMetalMat, 0, botH / 2, 0);
      addBox(W - 0.12, 0.045, 0.08, darkMetalMat, 0, 2.02, 0);
    }
    return g;
  }

  function getFurnMetaById(id) {
    const placedItem = placedMap.get(id);
    if (placedItem && placedItem.partitionId) {
      return PARTITION_CATALOG.find((x) => x.id === placedItem.partitionId) || null;
    }
    if (placedItem && placedItem.customFurnId) {
      const f = ALL_PLACEABLE_FURNITURE.find((x) => x.id === placedItem.customFurnId);
      const b = CRAFT_FURN_BOUNDS[placedItem.customFurnId] || { halfW: 0.6, halfD: 0.6 };
      return f ? { id: f.id, name: f.name, icon: f.icon, halfW: b.halfW, halfD: b.halfD } : null;
    }
    return FURNITURE_CATALOG.find((x) => x.id === id) || null;
  }

  function getEffectiveExtents(id, rotRad = 0) {
    const meta = getFurnMetaById(id);
    if (!meta) return { hw: 0.6, hd: 0.6 };
    const c = Math.abs(Math.cos(rotRad));
    const s = Math.abs(Math.sin(rotRad));
    return {
      hw: meta.halfW * c + meta.halfD * s,
      hd: meta.halfW * s + meta.halfD * c
    };
  }

  function clampToRoomBounds(id, rotRad, x, z, snap = false) {
    const { hw, hd } = getEffectiveExtents(id, rotRad);
    const isPartition = Boolean(placedMap.get(id)?.partitionId);
    const lv = ROOM_LEVELS[currentLvIdx];
    const wallPad = isPartition ? 0 : (lv.showBaseboard ? 0.08 : 0.04);
    const edgePad = isPartition ? 0 : 0.04;
    const minX = -HALF + wallPad + hw;
    const maxX = HALF - edgePad - hw;
    const minZ = -HALF + wallPad + hd;
    const maxZ = HALF - edgePad - hd;
    let tx = x;
    let tz = z;
    if (snap) {
      if (isPartition) {
        tx = Math.abs(x - minX) < 0.32 ? minX : (Math.abs(x - maxX) < 0.32 ? maxX : Math.round(x * 4) / 4);
        tz = Math.abs(z - minZ) < 0.32 ? minZ : (Math.abs(z - maxZ) < 0.32 ? maxZ : Math.round(z * 4) / 4);
      } else {
        tx = Math.round(x * 2) / 2;
        tz = Math.round(z * 2) / 2;
      }
    }
    return {
      x: THREE.MathUtils.clamp(tx, minX, maxX),
      z: THREE.MathUtils.clamp(tz, minZ, maxZ)
    };
  }

  let lastLoadedLayoutSig = "";

  function persistLayout() {
    if (isVisitReadOnly()) return;
    const placed = {};
    const customPlaced = [];
    const partitions = [];
    placedMap.forEach((v, id) => {
      const entry = {
        x: Math.round(v.group.position.x * 1000) / 1000,
        z: Math.round(v.group.position.z * 1000) / 1000,
        rotRad: Math.round((Number(v.rotRad) || 0) * 10000) / 10000
      };
      if (v.partitionId) {
        partitions.push({ uid: id, partId: v.partitionId, ...entry });
      } else if (v.customFurnId) {
        customPlaced.push({ uid: id, furnId: v.customFurnId, ...entry });
      } else {
        placed[id] = entry;
      }
    });
    const nextLayout = { placed, customPlaced, partitions, themeIdx: themeOverride };
    lastLoadedLayoutSig = JSON.stringify(nextLayout);
    store.saveTentLayout(nextLayout);
    if (onShadowDirty) onShadowDirty();
  }

  function updateSelectBox() {
    if (!selectedId || !placedMap.has(selectedId)) {
      selectBoxGroup.visible = false;
      return;
    }
    const item = placedMap.get(selectedId);
    const { hw, hd } = getEffectiveExtents(selectedId, item.rotRad);
    const w = hw * 2; const d = hd * 2;
    selBarN.scale.set(w + 0.08, 1, 1); selBarN.position.set(0, 0, -hd);
    selBarS.scale.set(w + 0.08, 1, 1); selBarS.position.set(0, 0, hd);
    selBarW.scale.set(1, d + 0.08, 1); selBarW.position.set(-hw, 0, 0);
    selBarE.scale.set(1, d + 0.08, 1); selBarE.position.set(hw, 0, 0);
    selectBoxGroup.position.set(item.group.position.x, 0.065, item.group.position.z);
    selectBoxGroup.visible = true;
  }

  const catalogEl = document.getElementById("tentFurnCatalog");
  const selBarEl = document.getElementById("tentSelBar");
  const selTitleEl = document.getElementById("tentSelTitle");
  const levelBadgeEl = document.getElementById("tentLevelBadge");
  const btnRotateFloat = document.getElementById("btnRotateFloat");
  const rotSliderEl = document.getElementById("tentRotSlider");
  const rotDegEl = document.getElementById("tentRotDeg");

  function syncRotSliderUI() {
    if (!selectedId || !placedMap.has(selectedId)) return;
    const item = placedMap.get(selectedId);
    const deg = ((Math.round((Number(item.rotRad) || 0) * 180 / Math.PI) % 360) + 360) % 360;
    if (rotSliderEl && document.activeElement !== rotSliderEl) rotSliderEl.value = String(deg);
    if (rotDegEl) rotDegEl.textContent = `${deg}°`;
  }

  function renderUI() {
    if (catalogEl) {
      const baseChips = FURNITURE_CATALOG.map((f) => {
        const placed = placedMap.has(f.id);
        const sel = selectedId === f.id;
        return `<button type="button" class="tent-furn-chip ${placed ? "placed" : ""} ${sel ? "selected" : ""}" data-fid="${f.id}"><span>${f.icon}</span><small>${f.name}</small></button>`;
      }).join("");
      const bag = store.camp?.bag || {};
      const craftChips = ALL_PLACEABLE_FURNITURE.filter((f) => (bag[f.id] || 0) > 0).map((f) => {
        return `<button type="button" class="tent-furn-chip" data-cfurn="${f.id}"><span>${f.icon}</span><small>${f.name} ×${bag[f.id]}</small></button>`;
      }).join("");
      catalogEl.innerHTML = baseChips + craftChips;
      if (window.TowerIcons && window.TowerIcons.emojifyElement) window.TowerIcons.emojifyElement(catalogEl, 14);
      catalogEl.querySelectorAll("[data-fid]").forEach((b) => {
        b.onclick = () => togglePlaceFurniture(b.dataset.fid);
      });
      catalogEl.querySelectorAll("[data-cfurn]").forEach((b) => {
        b.onclick = () => placeCraftFurnitureInTent(b.dataset.cfurn);
      });
    }
    if (selBarEl) {
      if (selectedId && placedMap.has(selectedId)) {
        const meta = getFurnMetaById(selectedId);
        const selItem = placedMap.get(selectedId);
        selBarEl.classList.add("show");
        if (selTitleEl) {
          selTitleEl.textContent = meta ? `${meta.icon} ${meta.name}` : "家具";
          if (window.TowerIcons && window.TowerIcons.emojifyElement) window.TowerIcons.emojifyElement(selTitleEl, 14);
        }
        const storeBtnEl = document.getElementById("btnTentStore");
        if (storeBtnEl) {
          storeBtnEl.innerHTML = selItem?.partitionId
            ? "🗑️ 移除隔間"
            : `<span data-ti="bag" data-ti-size="13"></span> 收回儲藏室`;
          if (!selItem?.partitionId && window.TowerIcons && window.TowerIcons.emojifyElement) {
            window.TowerIcons.emojifyElement(storeBtnEl, 13);
          }
        }
        syncRotSliderUI();
      } else {
        selBarEl.classList.remove("show");
      }
    }
    const partCatEl = document.getElementById("tentPartitionCatalog");
    if (partCatEl && !partCatEl.dataset.ready) {
      partCatEl.dataset.ready = "1";
      partCatEl.innerHTML = PARTITION_CATALOG.map((p) => (
        `<button type="button" class="tent-part-chip" data-partid="${p.id}"><span>${p.icon}</span><span>${p.name}</span></button>`
      )).join("");
      partCatEl.querySelectorAll("[data-partid]").forEach((b) => {
        b.onclick = () => placePartitionInTent(b.dataset.partid);
      });
    }
  }

  function setSelected(id) {
    selectedId = id;
    gridHelper.visible = !!id;
    updateSelectBox();
    renderUI();
  }

  function findClearTentSpot(uid, startX = 0, startZ = 0) {
    const isClear = (x, z) => {
      for (const [otherId, info] of placedMap.entries()) {
        if (otherId === uid || !info?.group) continue;
        if (Math.hypot(x - info.group.position.x, z - info.group.position.z) < 0.78) return false;
      }
      return true;
    };
    const base = clampToRoomBounds(uid, 0, startX, startZ, false);
    if (isClear(base.x, base.z)) return base;
    for (let r = 0.7; r <= 3.6; r += 0.55) {
      const steps = Math.max(8, Math.round((2 * Math.PI * r) / 0.65));
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const cand = clampToRoomBounds(uid, 0, startX + Math.cos(a) * r, startZ + Math.sin(a) * r, false);
        if (isClear(cand.x, cand.z)) return cand;
      }
    }
    return base;
  }

  function placeCraftFurnitureInTent(furnId) {
    if (isVisitReadOnly()) return;
    const meta = ALL_PLACEABLE_FURNITURE.find((x) => x.id === furnId);
    if (!meta) return;
    if (store.getTotalItemCount(furnId) <= 0) {
      store.toast(`背包沒有「${meta.name}」`);
      return;
    }
    store.consumeItem(furnId, 1);
    const uid = `cfurn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const group = buildCraftFurnitureMesh(furnId);
    group.traverse((m) => { if (m.isMesh) m.userData.furnId = uid; });
    tentGroup.add(group);
    placedMap.set(uid, { group, rotRad: 0, customFurnId: furnId });
    const pos = findClearTentSpot(uid, 0, 0);
    group.position.set(pos.x, 0, pos.z);
    setSelected(uid);
    persistLayout();
    store.toast(`已擺放「${meta.name}」`);
  }

  let storageDragUid = null;
  function beginStorageDragPlace(furnId, clientX, clientY) {
    if (!active || isVisitReadOnly()) return null;
    const meta = ALL_PLACEABLE_FURNITURE.find((x) => x.id === furnId);
    if (!meta || store.getTotalItemCount(furnId) <= 0) return null;
    store.consumeItem(furnId, 1);
    const uid = `cfurn_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const group = buildCraftFurnitureMesh(furnId);
    group.traverse((m) => { if (m.isMesh) m.userData.furnId = uid; });
    tentGroup.add(group);
    placedMap.set(uid, { group, rotRad: 0, customFurnId: furnId });

    let px = 0;
    let pz = 0;
    updatePtr({ clientX, clientY });
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      px = dragHitPt.x;
      pz = dragHitPt.z;
    }
    const pos = clampToRoomBounds(uid, 0, px, pz, true);
    group.position.set(pos.x, 0, pos.z);
    storageDragUid = uid;
    draggingId = uid;
    controls.enabled = false;
    setSelected(uid);
    return uid;
  }

  function moveStorageDragPlace(clientX, clientY) {
    if (!active || !storageDragUid || !placedMap.has(storageDragUid)) return;
    updatePtr({ clientX, clientY });
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const item = placedMap.get(storageDragUid);
      const pos = clampToRoomBounds(storageDragUid, item.rotRad, dragHitPt.x, dragHitPt.z, true);
      item.group.position.set(pos.x, 0, pos.z);
      selectBoxGroup.position.set(pos.x, 0.065, pos.z);
      if (onShadowDirty) onShadowDirty();
    }
  }

  function finishStorageDragPlace(cancel = false) {
    if (!storageDragUid) return { ok: false, canceled: true };
    const uid = storageDragUid;
    storageDragUid = null;
    draggingId = null;
    controls.enabled = true;
    const item = placedMap.get(uid);
    if (cancel || !item) {
      if (item) {
        tentGroup.remove(item.group);
        disposeTentObject(item.group);
        placedMap.delete(uid);
        if (item.customFurnId) store.addItem("bag", item.customFurnId, 1);
      }
      setSelected(null);
      return { ok: false, canceled: true };
    }
    persistLayout();
    const meta = ALL_PLACEABLE_FURNITURE.find((x) => x.id === item.customFurnId);
    store.toast(`已擺放「${meta?.name || "傢俱"}」`);
    return { ok: true, uid };
  }

  function togglePlaceFurniture(id) {
    if (isVisitReadOnly()) return;
    const meta = FURNITURE_CATALOG.find((x) => x.id === id);
    if (!meta) return;
    if (placedMap.has(id)) {
      setSelected(id);
      store.toast(`已選取「${meta.name}」，再按住傢俱即可拖移`);
    } else {
      const group = buildFurnMesh(id);
      const pos = clampToRoomBounds(id, 0, meta.defaultX, meta.defaultZ, false);
      group.position.set(pos.x, 0, pos.z);
      group.traverse((m) => { if (m.isMesh) m.userData.furnId = id; });
      tentGroup.add(group);
      placedMap.set(id, { group, rotRad: 0 });
      setSelected(id);
      persistLayout();
      store.toast(`已擺放「${meta.name}」`);
    }
  }

  function placePartitionInTent(partId) {
    if (isVisitReadOnly()) return;
    const meta = PARTITION_CATALOG.find((x) => x.id === partId);
    if (!meta) return;
    const uid = `part_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const group = buildPartitionMesh(partId);
    group.traverse((m) => { if (m.isMesh) m.userData.furnId = uid; });
    tentGroup.add(group);
    placedMap.set(uid, { group, rotRad: 0, partitionId: partId });
    const pos = findClearTentSpot(uid, 0, 0);
    const snapped = clampToRoomBounds(uid, 0, pos.x, pos.z, true);
    group.position.set(snapped.x, 0, snapped.z);
    setSelected(uid);
    persistLayout();
    store.toast(`已擺放「${meta.name}」，可拖移對齊格線或旋轉`);
  }

  // 載入已儲存擺設或預設擺設
  function loadInitialFurniture() {
    placedMap.forEach((v) => {
      tentGroup.remove(v.group);
      disposeTentObject(v.group);
    });
    placedMap.clear();
    animatedProps.length = 0;
    const saved = store.camp.tentLayout || null;
    lastLoadedLayoutSig = JSON.stringify(saved);
    if (saved && saved.placed && typeof saved.placed === "object") {
      themeOverride = typeof saved.themeIdx === "number" ? saved.themeIdx : null;
      Object.entries(saved.placed).forEach(([id, info]) => {
        if (!FURNITURE_CATALOG.some((x) => x.id === id)) return;
        const group = buildFurnMesh(id);
        const rotRad = Number.isFinite(Number(info.rotRad))
          ? Number(info.rotRad)
          : (Number(info.rotIdx) || 0) * (Math.PI / 2);
        const pos = clampToRoomBounds(id, rotRad, Number(info.x) || 0, Number(info.z) || 0, false);
        group.position.set(pos.x, 0, pos.z);
        group.rotation.y = rotRad;
        group.traverse((m) => { if (m.isMesh) m.userData.furnId = id; });
        tentGroup.add(group);
        placedMap.set(id, { group, rotRad });
      });
      if (Array.isArray(saved.customPlaced)) {
        saved.customPlaced.forEach((c) => {
          if (!c || !c.uid || !ALL_PLACEABLE_FURNITURE.some((f) => f.id === c.furnId)) return;
          try {
            const group = buildCraftFurnitureMesh(c.furnId);
            const rotRad = Number(c.rotRad) || 0;
            group.traverse((m) => { if (m.isMesh) m.userData.furnId = c.uid; });
            tentGroup.add(group);
            placedMap.set(c.uid, { group, rotRad, customFurnId: c.furnId });
            const pos = clampToRoomBounds(c.uid, rotRad, Number(c.x) || 0, Number(c.z) || 0, false);
            group.position.set(pos.x, 0, pos.z);
            group.rotation.y = rotRad;
          } catch (e) {
            console.warn("Failed to restore custom tent furniture:", c, e);
          }
        });
      }
      if (Array.isArray(saved.partitions)) {
        saved.partitions.forEach((p) => {
          if (!p || !p.uid || !PARTITION_CATALOG.some((x) => x.id === p.partId)) return;
          try {
            const group = buildPartitionMesh(p.partId);
            const rotRad = Number(p.rotRad) || 0;
            group.traverse((m) => { if (m.isMesh) m.userData.furnId = p.uid; });
            tentGroup.add(group);
            placedMap.set(p.uid, { group, rotRad, partitionId: p.partId });
            const pos = clampToRoomBounds(p.uid, rotRad, Number(p.x) || 0, Number(p.z) || 0, false);
            group.position.set(pos.x, 0, pos.z);
            group.rotation.y = rotRad;
          } catch (e) {
            console.warn("Failed to restore tent partition:", p, e);
          }
        });
      }
    } else {
      themeOverride = null;
      ["rug", "bed", "table", "lantern", "plant", "chest"].forEach((id) => {
        const meta = FURNITURE_CATALOG.find((x) => x.id === id);
        const group = buildFurnMesh(id);
        const pos = clampToRoomBounds(id, 0, meta.defaultX, meta.defaultZ, false);
        group.position.set(pos.x, 0, pos.z);
        group.traverse((m) => { if (m.isMesh) m.userData.furnId = id; });
        tentGroup.add(group);
        placedMap.set(id, { group, rotRad: 0 });
      });
    }
    renderUI();
  }

  function resetCamera() {
    const lv = ROOM_LEVELS[currentLvIdx];
    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const d = aspect < 1 ? lv.camD : lv.camD * 0.76;
    controls.target.set(0, lv.targetY, 0);
    camera.position.set(d * 0.58, lv.targetY + d * 0.58, d * 0.58);
    controls.minDistance = 4;
    controls.maxDistance = 32;
    controls.minPolarAngle = 0.05;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.enableRotate = true;
    controls.enablePan = true;
    controls.screenSpacePanning = true;
    controls.panSpeed = 0.85;
    controls.rotateSpeed = 0.78;
    controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.PAN
    };
    controls.touches = {
      ONE: THREE.TOUCH.ROTATE,
      TWO: THREE.TOUCH.DOLLY_PAN
    };
    controls.update();
  }

  function applyTheme(idx) {
    if (idx === 0) { floorMat.map = TEX.woodFloor; wallMat.map = TEX.wallWood; }
    else if (idx === 1) { floorMat.map = TEX.woodFloor; wallMat.map = TEX.wallCanvas; }
    else { floorMat.map = TEX.stoneFloor; wallMat.map = TEX.wallWood; }
    floorMat.map.repeat.set(ROOM_SIZE / 2.6, ROOM_SIZE / 2.6);
    wallMat.map.repeat.set(ROOM_SIZE / 2.6, WALL_H / 3.0);
    floorMat.needsUpdate = true;
    wallMat.needsUpdate = true;
  }

  let appliedLvIdx = -1;
  function applyLevel(lvNum) {
    const idx = Math.max(0, Math.min(ROOM_LEVELS.length - 1, (lvNum || 1) - 1));
    if (idx === appliedLvIdx) return;
    appliedLvIdx = idx;
    currentLvIdx = idx;
    const lv = ROOM_LEVELS[idx];
    ROOM_SIZE = lv.size; WALL_H = lv.wallH; HALF = ROOM_SIZE / 2;

    floorBase.scale.set(ROOM_SIZE + 0.4, 1, ROOM_SIZE + 0.4);
    floorBaseMat.color.setHex(lv.floorBaseColor);
    floorTop.scale.set(ROOM_SIZE, 1, ROOM_SIZE);
    floorMat.map = TEX[lv.floorTex];
    floorMat.map.repeat.set(ROOM_SIZE / 2.6, ROOM_SIZE / 2.6);
    floorMat.needsUpdate = true;

    wallBack.scale.set(ROOM_SIZE + 0.2, WALL_H, 1); wallBack.position.set(0, WALL_H / 2, -HALF - 0.1);
    wallLeft.scale.set(1, WALL_H, ROOM_SIZE + 0.2); wallLeft.position.set(-HALF - 0.1, WALL_H / 2, 0);
    wallMat.map = TEX[lv.wallTex];
    wallMat.map.repeat.set(ROOM_SIZE / 2.6, WALL_H / 3.0);
    wallMat.needsUpdate = true;
    if (themeOverride !== null) applyTheme(themeOverride);

    trimMat.color.setHex(lv.trimColor);
    cornerPillar.scale.set(1, WALL_H + 0.12, 1); cornerPillar.position.set(-HALF - 0.09, WALL_H / 2 + 0.04, -HALF - 0.09);
    topBeamZ.scale.set(ROOM_SIZE + 0.28, 1, 1); topBeamZ.position.set(0, WALL_H + 0.04, -HALF - 0.1);
    topBeamX.scale.set(1, 1, ROOM_SIZE + 0.28); topBeamX.position.set(-HALF - 0.1, WALL_H + 0.04, 0);

    baseboardZ.visible = lv.showBaseboard; baseboardX.visible = lv.showBaseboard;
    baseboardZ.scale.set(ROOM_SIZE, 1, 1); baseboardZ.position.set(0, 0.2, -HALF + 0.02);
    baseboardX.scale.set(1, 1, ROOM_SIZE); baseboardX.position.set(-HALF + 0.02, 0.2, 0);

    winBackGroup.visible = lv.showBackWin;
    if (lv.showBackWin) winBackGroup.position.set(-1.0, 2.6, -HALF - 0.09);
    winLeftGroup.visible = lv.showSideWin;
    if (lv.showSideWin) winLeftGroup.position.set(-HALF - 0.09, 2.6, 0.8);

    const gridVis = gridHelper.visible;
    tentGroup.remove(gridHelper);
    disposeTentObject(gridHelper);
    gridHelper = new THREE.GridHelper(ROOM_SIZE, Math.round(ROOM_SIZE), 0x5eead4, 0x94a3b8);
    gridHelper.position.y = 0.045; gridHelper.material.transparent = true; gridHelper.material.opacity = 0.35; gridHelper.visible = gridVis;
    tentGroup.add(gridHelper);

    placedMap.forEach((item, id) => {
      const pos = clampToRoomBounds(id, item.rotRad, item.group.position.x, item.group.position.z, false);
      item.group.position.set(pos.x, 0, pos.z);
    });
    updateSelectBox();

    if (levelBadgeEl) {
      const k = lv.lv >= 4 ? "castle" : lv.lv === 3 ? "cabin" : "tent";
      const ic = window.TowerIcons ? window.TowerIcons.icon(k, 14) : "";
      levelBadgeEl.innerHTML = `${ic} Lv.${lv.lv} ${lv.name} (${lv.size}×${lv.size})`;
    }
  }

  // 點選與按住拖移邏輯
  const raycaster = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.04);
  const dragHitPt = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();
  let downPt = null;
  let draggingId = null;
  let didDragMove = false;

  const updatePtr = (e) => {
    ptr.x = (e.clientX / window.innerWidth) * 2 - 1;
    ptr.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(ptr, camera);
  };
  const getAllFurnMeshes = () => {
    const list = [];
    placedMap.forEach((v) => v.group.traverse((m) => { if (m.isMesh) list.push(m); }));
    return list;
  };

  canvas.addEventListener("pointerdown", (e) => {
    if (!active || isVisitReadOnly()) return;
    downPt = { x: e.clientX, y: e.clientY };
    didDragMove = false;
    if (selectedId && placedMap.has(selectedId)) {
      updatePtr(e);
      const fHits = raycaster.intersectObjects(getAllFurnMeshes(), false);
      if (fHits.length > 0 && fHits[0].object.userData.furnId === selectedId) {
        draggingId = selectedId;
        controls.enabled = false;
        const item = placedMap.get(draggingId);
        if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
          dragOffset.set(item.group.position.x - dragHitPt.x, 0, item.group.position.z - dragHitPt.z);
        } else {
          dragOffset.set(0, 0, 0);
        }
        try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
        e.stopPropagation();
      }
    }
  }, { capture: true });

  canvas.addEventListener("pointermove", (e) => {
    if (!active || isVisitReadOnly() || !draggingId || !placedMap.has(draggingId)) return;
    updatePtr(e);
    if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
      const item = placedMap.get(draggingId);
      const pos = clampToRoomBounds(draggingId, item.rotRad, dragHitPt.x + dragOffset.x, dragHitPt.z + dragOffset.z, true);
      if (item.group.position.x !== pos.x || item.group.position.z !== pos.z) {
        item.group.position.set(pos.x, 0, pos.z);
        selectBoxGroup.position.set(pos.x, 0.065, pos.z);
        didDragMove = true;
        if (onShadowDirty) onShadowDirty();
      }
    }
  });

  const finishPointer = (e) => {
    if (!active || isVisitReadOnly()) return;
    if (draggingId) {
      draggingId = null;
      controls.enabled = true;
      try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
      if (didDragMove) {
        persistLayout();
        store.toast("已移動位置");
      }
      downPt = null;
      return;
    }
    if (!downPt || Math.hypot(e.clientX - downPt.x, e.clientY - downPt.y) > 8) {
      downPt = null;
      return;
    }
    downPt = null;
    updatePtr(e);
    const fHits = raycaster.intersectObjects(getAllFurnMeshes(), false);
    if (fHits.length > 0 && fHits[0].object.userData.furnId) {
      const hitId = fHits[0].object.userData.furnId;
      if (hitId !== selectedId) {
        const meta = getFurnMetaById(hitId);
        setSelected(hitId);
        if (meta) store.toast(`已選取「${meta.name}」，再按住傢俱即可拖移`);
      }
    } else if (selectedId) {
      setSelected(null);
    }
  };
  canvas.addEventListener("pointerup", finishPointer);
  canvas.addEventListener("pointercancel", () => {
    if (draggingId) { draggingId = null; controls.enabled = true; }
    downPt = null;
  });

  // UI 按鈕綁定
  const applySelectedDeg = (deg, shouldPersist = true) => {
    if (isVisitReadOnly()) return;
    if (!selectedId || !placedMap.has(selectedId)) return;
    const item = placedMap.get(selectedId);
    const normDeg = ((Math.round(Number(deg) || 0) % 360) + 360) % 360;
    item.rotRad = normDeg * (Math.PI / 180);
    item.group.rotation.y = item.rotRad;
    const pos = clampToRoomBounds(selectedId, item.rotRad, item.group.position.x, item.group.position.z, false);
    item.group.position.set(pos.x, 0, pos.z);
    updateSelectBox();
    if (rotSliderEl && document.activeElement !== rotSliderEl) rotSliderEl.value = String(normDeg);
    if (rotDegEl) rotDegEl.textContent = `${normDeg}°`;
    if (onShadowDirty) onShadowDirty();
    if (shouldPersist) persistLayout();
  };

  let lastRotateAt = 0;
  const doRotateSelected = (e) => {
    if (e) { e.stopPropagation(); e.preventDefault(); }
    if (isVisitReadOnly()) return;
    const now = Date.now();
    if (now - lastRotateAt < 140) return;
    lastRotateAt = now;
    if (!selectedId || !placedMap.has(selectedId)) return;
    const item = placedMap.get(selectedId);
    const curDeg = Math.round((Number(item.rotRad) || 0) * 180 / Math.PI);
    const stepDeg = item.partitionId ? 90 : 15;
    applySelectedDeg(curDeg + stepDeg, true);
  };
  if (rotSliderEl) {
    rotSliderEl.addEventListener("pointerdown", (e) => e.stopPropagation());
    rotSliderEl.addEventListener("input", () => applySelectedDeg(rotSliderEl.value, false));
    rotSliderEl.addEventListener("change", () => applySelectedDeg(rotSliderEl.value, true));
  }
  if (btnRotateFloat) {
    btnRotateFloat.addEventListener("pointerdown", (e) => e.stopPropagation());
    btnRotateFloat.addEventListener("pointerup", doRotateSelected);
    btnRotateFloat.onclick = doRotateSelected;
  }
  const btnRotateBar = document.getElementById("btnTentRotateBar");
  if (btnRotateBar) {
    btnRotateBar.addEventListener("pointerdown", (e) => e.stopPropagation());
    btnRotateBar.onclick = doRotateSelected;
  }
  const btnStore = document.getElementById("btnTentStore");
  if (btnStore) btnStore.onclick = () => {
    if (isVisitReadOnly()) return;
    if (!selectedId || !placedMap.has(selectedId)) return;
    const item = placedMap.get(selectedId);
    tentGroup.remove(item.group);
    disposeTentObject(item.group);
    for (let i = animatedProps.length - 1; i >= 0; i--) {
      if (!animatedProps[i]?.mesh?.parent) animatedProps.splice(i, 1);
    }
    placedMap.delete(selectedId);
    if (item.customFurnId) {
      store.addItem("bag", item.customFurnId, 1);
    }
    store.toast(item.partitionId ? "🗑️ 已移除隔間" : "📦 已將傢俱收回儲藏室");
    setSelected(null);
    persistLayout();
  };
  const btnDone = document.getElementById("btnTentDone");
  if (btnDone) btnDone.onclick = () => setSelected(null);
  const btnReset = document.getElementById("btnTentResetCam");
  if (btnReset) btnReset.onclick = () => resetCamera();
  const btnTheme = document.getElementById("btnTentTheme");
  if (btnTheme) btnTheme.onclick = () => {
    if (isVisitReadOnly()) return;
    themeOverride = ((themeOverride ?? 0) + 1) % 3;
    applyTheme(themeOverride);
    persistLayout();
    store.toast(["主題：溫馨原木小屋", "主題：經典米白帆布帳篷", "主題：冒險石磚地板"][themeOverride]);
  };
  const partDrawerEl = document.getElementById("tentPartitionDrawer");
  const btnPartition = document.getElementById("btnTentPartition");
  const btnClosePart = document.getElementById("btnClosePartitionDrawer");
  const setPartitionDrawerOpen = (open) => {
    if (open && isVisitReadOnly()) return;
    if (partDrawerEl) partDrawerEl.classList.toggle("show", open);
    if (btnPartition) btnPartition.classList.toggle("active", open);
    if (open) renderUI();
  };
  if (btnPartition) {
    btnPartition.onclick = () => setPartitionDrawerOpen(!partDrawerEl?.classList.contains("show"));
  }
  if (btnClosePart) {
    btnClosePart.onclick = () => setPartitionDrawerOpen(false);
  }
  const btnExit = document.getElementById("btnExitTent");
  if (btnExit) btnExit.onclick = () => { setPartitionDrawerOpen(false); setSelected(null); onExit && onExit(); };
  const btnChest = document.getElementById("btnTentChest");
  if (btnChest) btnChest.onclick = () => { if (!isVisitReadOnly()) onOpenChest && onOpenChest(); };

  applyLevel(store.getTentLevel());
  loadInitialFurniture();

  const projVec = new THREE.Vector3();
  let lastRotBtnX = -9999;
  let lastRotBtnY = -9999;
  function syncFromState() {
    if (draggingId) return;
    applyLevel(store.getTentLevel());
    const nextSig = JSON.stringify(store.camp.tentLayout || null);
    if (nextSig !== lastLoadedLayoutSig) {
      loadInitialFurniture();
      applyTheme(themeOverride !== null ? themeOverride : ROOM_LEVELS[currentLvIdx].theme);
    }
  }

  return {
    tentGroup,
    applyLevel,
    resetCamera,
    syncFromState,
    getBuiltInCatalogStatus() {
      return FURNITURE_CATALOG.map((f) => ({
        id: f.id,
        name: f.name,
        icon: f.icon,
        placed: placedMap.has(f.id)
      }));
    },
    togglePlaceFurniture,
    placeCraftFurnitureInTent,
    beginStorageDragPlace,
    moveStorageDragPlace,
    finishStorageDragPlace,
    setActive(val) {
      active = val;
      tentGroup.visible = val;
      document.body.classList.toggle("in-tent", val);
      const overlay = document.getElementById("tentDecorOverlay");
      if (overlay) overlay.classList.toggle("show", val);
      const topHud = document.querySelector(".top-hud");
      if (topHud) topHud.style.display = val ? "none" : "";
      const hint = document.querySelector(".control-hint");
      if (hint) hint.style.display = val ? "none" : "";
      if (val) {
        const visiting = isVisitReadOnly();
        const buildOverlay = document.getElementById("campBuildOverlay");
        if (buildOverlay) buildOverlay.classList.remove("show");
        document.body.classList.remove("in-build");
        if (btnPartition) btnPartition.style.display = visiting ? "none" : "";
        if (btnChest) btnChest.style.display = visiting ? "none" : "";
        if (btnTheme) btnTheme.style.display = visiting ? "none" : "";
        if (visiting) {
          setPartitionDrawerOpen(false);
          setSelected(null);
        }
        applyLevel(store.getTentLevel());
        syncFromState();
        resetCamera();
      } else {
        if (btnPartition) btnPartition.style.display = "";
        if (btnChest) btnChest.style.display = "";
        if (btnTheme) btnTheme.style.display = "";
        setPartitionDrawerOpen(false);
        setSelected(null);
        controls.enablePan = true;
        if (btnRotateFloat) btnRotateFloat.classList.remove("show");
      }
    },
    update(dt, elapsed) {
      if (!active) return;
      const lv = ROOM_LEVELS[currentLvIdx];
      const maxPan = HALF + 2.5;
      controls.target.x = THREE.MathUtils.clamp(controls.target.x, -maxPan, maxPan);
      controls.target.z = THREE.MathUtils.clamp(controls.target.z, -maxPan, maxPan);
      controls.target.y = THREE.MathUtils.clamp(controls.target.y, 0.2, WALL_H + 0.5);

      const showBack = camera.position.z >= -HALF - 0.05;
      const showLeft = camera.position.x >= -HALF - 0.05;
      wallBack.visible = showBack;
      topBeamZ.visible = showBack;
      baseboardZ.visible = showBack && lv.showBaseboard;
      winBackGroup.visible = showBack && lv.showBackWin;
      wallLeft.visible = showLeft;
      topBeamX.visible = showLeft;
      baseboardX.visible = showLeft && lv.showBaseboard;
      winLeftGroup.visible = showLeft && lv.showSideWin;
      cornerPillar.visible = showBack || showLeft;

      animatedProps.forEach((p) => {
        if (p.type === "spin") p.mesh.rotation.y += dt * 1.4;
        if (p.type === "flame") p.mesh.scale.set(1, 0.85 + Math.sin(elapsed * 10) * 0.2, 1);
        if (p.type === "hearthFlame") {
          const sy = 0.9 + Math.sin(elapsed * 9.5) * 0.14 + Math.cos(elapsed * 15.2) * 0.06;
          const sx = 0.95 + Math.cos(elapsed * 7.8) * 0.07;
          p.mesh.scale.set(sx, sy, sx);
          p.mesh.rotation.z = Math.sin(elapsed * 6.4) * 0.06;
          if (p.light) p.light.intensity = 1.05 + Math.sin(elapsed * 11.3) * 0.2;
        }
        if (p.type === "hearthSpark") {
          const t = (elapsed * 0.85 + p.phase) % 1.0;
          p.mesh.position.y = 0.24 + t * 0.42;
          p.mesh.position.x = p.baseX + Math.sin(elapsed * 4.5 + p.phase) * 0.05;
          p.mesh.scale.setScalar(1 - t * 0.65);
        }
      });
      if (btnRotateFloat) {
        if (selectedId && placedMap.has(selectedId) && !draggingId) {
          const item = placedMap.get(selectedId);
          projVec.set(item.group.position.x, 0.06, item.group.position.z).project(camera);
          const sx = Math.round((projVec.x * 0.5 + 0.5) * window.innerWidth);
          const sy = Math.round((-projVec.y * 0.5 + 0.5) * window.innerHeight + 42);
          if (Math.abs(sx - lastRotBtnX) >= 1 || Math.abs(sy - lastRotBtnY) >= 1) {
            lastRotBtnX = sx;
            lastRotBtnY = sy;
            btnRotateFloat.style.left = `${sx}px`;
            btnRotateFloat.style.top = `${sy}px`;
          }
          btnRotateFloat.classList.add("show");
        } else {
          btnRotateFloat.classList.remove("show");
        }
      }
    }
  };
}
