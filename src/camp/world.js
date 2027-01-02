import * as THREE from "three";
import { OrbitControls } from "../../vendor/OrbitControls.js";
import { CROPS, TREES, ALL_PLACEABLE_FURNITURE, ANIMALS, FISH, ITEMS } from "./data.js";
import { getActiveFestival } from "../festival.js";
import { buildTentExteriorLevels, createTentInteriorController } from "./tentSystem.js";
import { buildCraftFurnitureMesh, CRAFT_FURN_BOUNDS } from "./furnMeshes.js";

// 8 大可互動設備座標
export const ZONES = [
  { id: "tent", iconKey: "tent", label: "冒險帳篷", pos: new THREE.Vector3(1.2, 0, -11.0), labelY: 2.8 },
  { id: "farm", iconKey: "sprout", label: "戶外農地", pos: new THREE.Vector3(-2.4, 0, -1.8), labelY: 3.3 },
  { id: "forest", iconKey: "tree", label: "島嶼林場", pos: new THREE.Vector3(6.6, 0, 5.2), labelY: 2.8 },
  { id: "pond", iconKey: "fish", label: "生態魚池", pos: new THREE.Vector3(-3.6, 0, -7.2), labelY: 2.3 },
  { id: "campfire", iconKey: "flame", label: "營火＆料理", pos: new THREE.Vector3(3.4, 0, -7.2), labelY: 2.2 },
  { id: "animals", iconKey: "egg", label: "孵蛋與牧場", pos: new THREE.Vector3(-2.4, 0, 5.2), labelY: 0.7 },
  { id: "merchant", iconKey: "anchor", label: "碼頭商店", pos: new THREE.Vector3(-2.8, 0, -12.8), labelY: 2.3 },
  { id: "airship", iconKey: "airship", label: "飛艇碼頭", pos: new THREE.Vector3(7.5, 0.2, -1.6), labelY: 2.9 }
];

function setWorldLabelHtml(el, iconKey, text, badgeIconKey = "", badgeText = "") {
  if (!el) return;
  const ti = typeof window !== "undefined" ? window.TowerIcons : null;
  const mainIcon = ti && iconKey ? ti.icon(iconKey, 14) : "";
  const subIcon = ti && badgeIconKey ? ti.icon(badgeIconKey, 12) : "";
  const badge = badgeText ? ` <span style="display:inline-flex;align-items:center;gap:2px;color:#fde68a;">(${subIcon}${badgeText})</span>` : "";
  el.innerHTML = `${mainIcon}<span>${text}</span>${badge}`;
}

function disposeObjectSubtree(obj) {
  if (!obj) return;
  obj.traverse((node) => {
    if (node.geometry && !node.geometry.userData?.shared && typeof node.geometry.dispose === "function") {
      node.geometry.dispose();
    }
    if (node.material) {
      const mats = Array.isArray(node.material) ? node.material : [node.material];
      mats.forEach((m) => {
        if (!m || m.userData?.shared) return;
        if (node.isSprite && m.map && typeof m.map.dispose === "function") {
          m.map.dispose();
        }
        if (typeof m.dispose === "function") m.dispose();
      });
    }
  });
}

function clearGroupWithDispose(group) {
  if (!group) return;
  while (group.children.length) {
    const child = group.children[0];
    group.remove(child);
    disposeObjectSubtree(child);
  }
}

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
  const softBlob = (ctx, x, y, r, colorInner, colorOuter) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, colorInner);
    g.addColorStop(1, colorOuter);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const wrapBlob = (ctx, s, x, y, r, colorInner, colorOuter) => {
    const oxs = [0];
    const oys = [0];
    if (x - r < 0) oxs.push(s);
    if (x + r > s) oxs.push(-s);
    if (y - r < 0) oys.push(s);
    if (y + r > s) oys.push(-s);
    for (const ox of oxs) {
      for (const oy of oys) {
        softBlob(ctx, x + ox, y + oy, r, colorInner, colorOuter);
      }
    }
  };

  const grass = makeProcTex(1024, (ctx, s) => {
    ctx.fillStyle = "#3f8258";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 140; i++) {
      const x = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 78.233) * 19283.13) % 1 + 1) % 1 * s;
      const r = 48 + (i % 64);
      wrapBlob(
        ctx, s, x, y, r,
        i % 2 === 0 ? "rgba(92,168,112,0.18)" : "rgba(38,88,56,0.16)",
        "rgba(63,130,88,0)"
      );
    }
    for (let i = 0; i < 520; i++) {
      const x = ((Math.sin(i * 45.1) * 9182.3) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 91.7) * 3719.7) % 1 + 1) % 1 * s;
      const r = 6 + (i % 10);
      wrapBlob(
        ctx, s, x, y, r,
        i % 3 === 0 ? "rgba(167,243,208,0.14)" : "rgba(74,158,104,0.16)",
        "rgba(63,130,88,0)"
      );
    }
    ctx.lineCap = "round";
    for (let i = 0; i < 900; i++) {
      const x = ((Math.sin(i * 27.3 + 0.7) * 51823.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 63.9 + 1.9) * 29173.3) % 1 + 1) % 1 * s;
      const len = 7 + (i % 9);
      const tilt = (((Math.sin(i * 11.1) + 1) * 0.5) - 0.5) * 6;
      const strokeCol = i % 3 === 0 ? "rgba(134,239,172,0.22)" : i % 2 === 0 ? "rgba(52,120,76,0.25)" : "rgba(92,175,118,0.22)";
      const oxs = [0];
      const oys = [0];
      if (x - len < 0) oxs.push(s);
      if (x + len > s) oxs.push(-s);
      if (y - len < 0) oys.push(s);
      if (y + len > s) oys.push(-s);
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = 1.6 + (i % 2) * 0.8;
      for (const ox of oxs) {
        for (const oy of oys) {
          ctx.beginPath();
          ctx.moveTo(x + ox, y + oy);
          ctx.lineTo(x + ox + tilt, y + oy - len);
          ctx.stroke();
        }
      }
    }
  }, 4, 4);
  grass.anisotropy = 4;

  const rock = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#cfd8e3";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 80; i++) {
      const x = ((Math.sin(i * 19.7) * 24182.3) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 53.3) * 17192.7) % 1 + 1) % 1 * s;
      const r = 16 + (i % 28);
      softBlob(
        ctx, x, y, r,
        i % 2 === 0 ? "rgba(100,116,139,0.22)" : "rgba(248,250,252,0.24)",
        "rgba(207,216,227,0)"
      );
    }
    for (let i = 0; i < 140; i++) {
      const x = ((Math.sin(i * 31.3) * 11923.1) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 67.1) * 28192.7) % 1 + 1) % 1 * s;
      softBlob(ctx, x, y, 4 + (i % 5), "rgba(255,255,255,0.16)", "rgba(255,255,255,0)");
    }
  }, 2, 2);

  const wood = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#9b6d43";
    ctx.fillRect(0, 0, s, s);
    const plankH = 32;
    for (let p = 0; p < s / plankH; p++) {
      const y = p * plankH;
      const g = ctx.createLinearGradient(0, y, 0, y + plankH);
      g.addColorStop(0, "rgba(69,26,3,0.16)");
      g.addColorStop(0.15, p % 2 === 0 ? "rgba(255,235,205,0.07)" : "rgba(69,26,3,0.04)");
      g.addColorStop(0.85, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(45,20,6,0.26)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, s, plankH);
      for (let k = 0; k < 10; k++) {
        softBlob(ctx, (k * 37 + p * 23) % s, y + 8 + ((k * 7) % 16), 14, "rgba(69,26,3,0.08)", "rgba(69,26,3,0)");
      }
    }
  }, 1, 1);

  const awning = makeProcTex(256, (ctx, s) => {
    const stripes = 8;
    const sw = s / stripes;
    for (let i = 0; i < stripes; i++) {
      const g = ctx.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
      const c1 = i % 2 === 0 ? "#dc2626" : "#fef3c7";
      const c2 = i % 2 === 0 ? "#b91c1c" : "#fde68a";
      g.addColorStop(0, c2);
      g.addColorStop(0.5, c1);
      g.addColorStop(1, c2);
      ctx.fillStyle = g;
      ctx.fillRect(i * sw, 0, sw + 1, s);
    }
  }, 1, 1);

  const soil = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 20) {
      const g = ctx.createLinearGradient(0, y, 0, y + 20);
      g.addColorStop(0, "rgba(0,0,0,0.14)");
      g.addColorStop(0.5, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(0,0,0,0.14)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, s, 20);
    }
    for (let i = 0; i < 40; i++) {
      softBlob(ctx, (i * 37) % s, (i * 53) % s, 6, "rgba(0,0,0,0.08)", "rgba(0,0,0,0)");
    }
  }, 1, 1);

  const tent = makeProcTex(256, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#d6c5b8");
    g.addColorStop(0.6, "#c2ac9b");
    g.addColorStop(1, "#a68e7c");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 64) {
      ctx.fillStyle = "rgba(80,60,45,0.12)";
      ctx.fillRect(x, 0, 2, s);
    }
    for (let i = 0; i < 40; i++) {
      softBlob(ctx, (i * 41) % s, (i * 67) % s, 18, "rgba(255,248,242,0.1)", "rgba(255,248,242,0)");
    }
  }, 1, 1);

  const feather = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 55; i++) {
      const x = ((Math.sin(i * 19.1) * 19283.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 47.7) * 43758.5) % 1 + 1) % 1 * s;
      softBlob(ctx, x, y, 14, i % 2 === 0 ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.18)", "rgba(255,255,255,0)");
    }
  }, 1, 1);

  const fur = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 65; i++) {
      const x = ((Math.sin(i * 23.1) * 19283.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 61.7) * 43758.5) % 1 + 1) % 1 * s;
      softBlob(ctx, x, y, 12, i % 2 === 0 ? "rgba(0,0,0,0.07)" : "rgba(255,255,255,0.14)", "rgba(255,255,255,0)");
    }
  }, 1, 1);

  const cowSpots = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, s, s);
    const spots = [[26, 30, 22], [90, 38, 24], [54, 88, 25], [108, 98, 17]];
    spots.forEach(([x, y, r]) => {
      softBlob(ctx, x, y, r, "rgba(30,41,59,0.94)", "rgba(30,41,59,0)");
    });
  }, 1, 1);

  const flame = makeProcTex(128, (ctx, s) => {
    ctx.clearRect(0, 0, s, s);
    const g = ctx.createRadialGradient(s * 0.5, s * 0.72, 4, s * 0.5, s * 0.52, s * 0.48);
    g.addColorStop(0, "rgba(255,255,235,1)");
    g.addColorStop(0.32, "rgba(253,224,71,0.92)");
    g.addColorStop(0.62, "rgba(249,115,22,0.58)");
    g.addColorStop(0.88, "rgba(239,68,68,0.14)");
    g.addColorStop(1, "rgba(239,68,68,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }, 1, 1);

  const bark = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#6d3b1a";
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 12) {
      const g = ctx.createLinearGradient(x, 0, x + 12, 0);
      g.addColorStop(0, "rgba(30,15,5,0.22)");
      g.addColorStop(0.5, "rgba(180,110,60,0.12)");
      g.addColorStop(1, "rgba(30,15,5,0.22)");
      ctx.fillStyle = g;
      ctx.fillRect(x, 0, 12, s);
    }
  }, 1, 1);

  const foliage = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 70; i++) {
      const x = ((Math.sin(i * 15.7) * 29182.3) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 49.3) * 18293.7) % 1 + 1) % 1 * s;
      softBlob(ctx, x, y, 16, i % 2 === 0 ? "rgba(20,83,45,0.2)" : "rgba(134,239,172,0.18)", "rgba(255,255,255,0)");
    }
  }, 1, 1);

  const metalBrushed = makeProcTex(128, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, "#d4dce6");
    g.addColorStop(0.5, "#eef2f6");
    g.addColorStop(1, "#bfc9d6");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 2) {
      ctx.fillStyle = y % 4 === 0 ? "rgba(255,255,255,0.12)" : "rgba(30,41,59,0.07)";
      ctx.fillRect(0, y, s, 1);
    }
  }, 1, 1);

  const enamelCoat = makeProcTex(128, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, 0, s);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#e2e8f0");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 160; i++) {
      const x = ((Math.sin(i * 31.7) * 19283.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 73.1) * 43758.5) % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.12)" : "rgba(15,23,42,0.09)";
      ctx.fillRect(x, y, 2, 2);
    }
  }, 1, 1);

  const bambooTop = makeProcTex(256, (ctx, s) => {
    ctx.fillStyle = "#e3b57c";
    ctx.fillRect(0, 0, s, s);
    const strips = 8;
    const sh = s / strips;
    for (let i = 0; i < strips; i++) {
      const y = i * sh;
      const g = ctx.createLinearGradient(0, y, 0, y + sh);
      g.addColorStop(0, "rgba(120,53,15,0.18)");
      g.addColorStop(0.14, i % 2 === 0 ? "rgba(254,243,199,0.16)" : "rgba(217,119,6,0.08)");
      g.addColorStop(0.88, "rgba(0,0,0,0)");
      g.addColorStop(1, "rgba(92,45,14,0.24)");
      ctx.fillStyle = g;
      ctx.fillRect(0, y, s, sh);
      for (let k = 0; k < 6; k++) {
        ctx.fillStyle = "rgba(120,53,15,0.12)";
        ctx.fillRect(((k * 43 + i * 29) % (s - 18)), y + sh * 0.45, 16, 1.5);
      }
    }
  }, 1, 1);

  const castIron = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#262c36";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 220; i++) {
      const x = ((Math.sin(i * 17.3) * 29182.3) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 53.9) * 18293.7) % 1 + 1) % 1 * s;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.18)";
      ctx.fillRect(x, y, 2, 2);
    }
  }, 1, 1);

  const water = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#54ccf6";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.34)" : "rgba(224,242,254,0.22)";
      ctx.fillRect((i * 19) % (s - 8), (i * 23) % s, 5, 24);
    }
  }, 1, 2);

  const poolWater = makeProcTex(128, (ctx, s) => {
    ctx.fillStyle = "#54ccf6";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 24; i++) {
      const x = ((Math.sin(i * 17.1) * 19283.7) % 1 + 1) % 1 * s;
      const y = ((Math.sin(i * 43.3) * 43758.5) % 1 + 1) % 1 * s;
      softBlob(ctx, x, y, 12 + (i % 8), "rgba(255,255,255,0.16)", "rgba(255,255,255,0)");
    }
  }, 1, 1);

  return { grass, rock, wood, awning, soil, tent, feather, fur, cowSpots, flame, bark, foliage, metalBrushed, enamelCoat, bambooTop, castIron, water, poolWater };
})();

const TOON_GRADIENT = (() => {
  const data = new Uint8Array([122, 168, 216, 255]);
  const tex = new THREE.DataTexture(data, 4, 1, THREE.RedFormat);
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
})();

const _STD_MAT_CACHE = new Map();
const _TMP_COL = new THREE.Color();

function stdMat(color, roughness = 0.82, metalness = 0.06, extra = {}) {
  const noCache = Boolean(extra && extra.noCache);
  const cleanExtra = noCache ? { ...extra } : extra;
  if (noCache) delete cleanExtra.noCache;

  const isStd = metalness >= 0.38 || Boolean(cleanExtra.transparent);
  if (!noCache) {
    _TMP_COL.set(color);
    const hex = _TMP_COL.getHex();
    const emHex = cleanExtra.emissive !== undefined ? _TMP_COL.set(cleanExtra.emissive).getHex() : -1;
    const key = [
      isStd ? "S" : "T",
      hex,
      isStd ? Math.round(roughness * 20) : 0,
      isStd ? Math.round(metalness * 20) : 0,
      cleanExtra.map ? cleanExtra.map.uuid : "",
      cleanExtra.transparent ? 1 : 0,
      cleanExtra.opacity !== undefined ? Math.round(cleanExtra.opacity * 100) : 100,
      cleanExtra.side ?? THREE.FrontSide,
      emHex,
      cleanExtra.emissiveIntensity !== undefined ? Math.round(cleanExtra.emissiveIntensity * 20) : 0,
      cleanExtra.vertexColors ? 1 : 0,
      cleanExtra.flatShading ? 1 : 0,
      cleanExtra.depthWrite === false ? 0 : 1,
      cleanExtra.alphaTest ? Math.round(cleanExtra.alphaTest * 100) : 0
    ].join("|");
    const hit = _STD_MAT_CACHE.get(key);
    if (hit) return hit;

    let mat;
    if (isStd) {
      mat = new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: false, ...cleanExtra });
    } else {
      const toonExtra = { ...cleanExtra };
      delete toonExtra.roughness;
      delete toonExtra.metalness;
      mat = new THREE.MeshToonMaterial({ color, gradientMap: TOON_GRADIENT, ...toonExtra });
    }
    mat.userData.shared = true;
    _STD_MAT_CACHE.set(key, mat);
    return mat;
  }

  if (isStd) {
    return new THREE.MeshStandardMaterial({ color, roughness, metalness, flatShading: false, ...cleanExtra });
  }
  const toonExtra = { ...cleanExtra };
  delete toonExtra.roughness;
  delete toonExtra.metalness;
  return new THREE.MeshToonMaterial({ color, gradientMap: TOON_GRADIENT, ...toonExtra });
}

const _MERGED_MAT_CACHE = new Map();

function mergeStaticGroup(root, options = {}) {
  if (!root) return root;
  const excludeSet = options.excludeSet || null;
  const skipPred = options.skipPred || null;

  root.updateMatrixWorld(true);
  const rootInv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map();

  const collect = (node, ancestorBlocked) => {
    if (!node) return;
    if (ancestorBlocked) return;
    if (excludeSet && excludeSet.has(node)) return;
    if (node !== root && (node.userData?.noMerge || node.userData?.animate)) return;
    if (skipPred && skipPred(node)) return;

    if (
      node.isMesh &&
      !node.isInstancedMesh &&
      !node.isSkinnedMesh &&
      node.visible &&
      node.geometry &&
      node.material &&
      !Array.isArray(node.material) &&
      node.material.visible !== false
    ) {
      const mat = node.material;
      const isToon = Boolean(mat.isMeshToonMaterial);
      const isStd = Boolean(mat.isMeshStandardMaterial);
      const isBasic = Boolean(mat.isMeshBasicMaterial);
      const isLambert = Boolean(mat.isMeshLambertMaterial);
      if (isToon || isStd || isBasic || isLambert) {
        const typeKey = isToon ? "T" : isStd ? "S" : isLambert ? "L" : "B";
        const emHex = mat.emissive && (mat.emissiveIntensity ?? 1) > 0 && mat.emissive.getHex() !== 0 ? mat.emissive.getHex() : 0;
        const emInt = emHex ? Math.round((mat.emissiveIntensity ?? 1) * 20) : 0;
        const key = [
          typeKey,
          mat.map ? mat.map.uuid : "",
          mat.transparent ? 1 : 0,
          Math.round((mat.opacity ?? 1) * 100),
          mat.side ?? THREE.FrontSide,
          Math.round((mat.alphaTest ?? 0) * 100),
          mat.depthWrite === false ? 0 : 1,
          emHex,
          emInt,
          isStd ? Math.round((mat.roughness ?? 0.8) * 10) : 0,
          isStd ? Math.round((mat.metalness ?? 0) * 10) : 0,
          node.castShadow ? 1 : 0,
          node.receiveShadow ? 1 : 0
        ].join("|");
        let list = buckets.get(key);
        if (!list) {
          list = { key, sampleMat: mat, typeKey, hasMap: Boolean(mat.map), castShadow: Boolean(node.castShadow), receiveShadow: Boolean(node.receiveShadow), meshes: [] };
          buckets.set(key, list);
        }
        list.meshes.push(node);
      }
    }

    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      collect(children[i], false);
    }
  };

  collect(root, false);

  const localMat = new THREE.Matrix4();
  const cTmp = new THREE.Color();

  for (const bucket of buckets.values()) {
    if (bucket.meshes.length < 2) continue;
    const geos = [];
    let totalVerts = 0;

    for (const mesh of bucket.meshes) {
      let g = mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry.clone();
      localMat.multiplyMatrices(rootInv, mesh.matrixWorld);
      g.applyMatrix4(localMat);

      const posAttr = g.attributes.position;
      if (!posAttr || posAttr.count === 0) { g.dispose(); continue; }

      // 若有負縮放（鏡像）則反轉三角形繞序避免翻面破圖
      if (localMat.determinant() < 0) {
        const pArr = posAttr.array;
        for (let i = 0; i < posAttr.count; i += 3) {
          const b = (i + 1) * 3;
          const c = (i + 2) * 3;
          for (let k = 0; k < 3; k++) {
            const tmp = pArr[b + k];
            pArr[b + k] = pArr[c + k];
            pArr[c + k] = tmp;
          }
        }
        posAttr.needsUpdate = true;
        if (g.attributes.uv) {
          const uArr = g.attributes.uv.array;
          for (let i = 0; i < posAttr.count; i += 3) {
            const b = (i + 1) * 2;
            const c = (i + 2) * 2;
            for (let k = 0; k < 2; k++) {
              const tmp = uArr[b + k];
              uArr[b + k] = uArr[c + k];
              uArr[c + k] = tmp;
            }
          }
        }
        g.computeVertexNormals();
      } else if (!g.attributes.normal) {
        g.computeVertexNormals();
      }

      const vCount = posAttr.count;
      const colArr = new Float32Array(vCount * 3);
      cTmp.copy(mesh.material.color || new THREE.Color(0xffffff));
      const srcCol = g.attributes.color;
      if (srcCol) {
        for (let i = 0; i < vCount; i++) {
          colArr[i * 3] = srcCol.getX(i) * cTmp.r;
          colArr[i * 3 + 1] = srcCol.getY(i) * cTmp.g;
          colArr[i * 3 + 2] = srcCol.getZ(i) * cTmp.b;
        }
      } else {
        for (let i = 0; i < vCount; i++) {
          colArr[i * 3] = cTmp.r;
          colArr[i * 3 + 1] = cTmp.g;
          colArr[i * 3 + 2] = cTmp.b;
        }
      }
      geos.push({ geo: g, vCount, colArr });
      totalVerts += vCount;
    }

    if (totalVerts === 0) continue;

    const mergedPos = new Float32Array(totalVerts * 3);
    const mergedNorm = new Float32Array(totalVerts * 3);
    const mergedCol = new Float32Array(totalVerts * 3);
    const mergedUv = bucket.hasMap ? new Float32Array(totalVerts * 2) : null;

    let vOff = 0;
    for (const item of geos) {
      const pAttr = item.geo.attributes.position;
      const nAttr = item.geo.attributes.normal;
      mergedPos.set(pAttr.array.subarray(0, item.vCount * 3), vOff * 3);
      if (nAttr) mergedNorm.set(nAttr.array.subarray(0, item.vCount * 3), vOff * 3);
      mergedCol.set(item.colArr, vOff * 3);
      if (mergedUv && item.geo.attributes.uv) {
        mergedUv.set(item.geo.attributes.uv.array.subarray(0, item.vCount * 2), vOff * 2);
      }
      vOff += item.vCount;
      item.geo.dispose();
    }

    const mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute("position", new THREE.BufferAttribute(mergedPos, 3));
    mergedGeo.setAttribute("normal", new THREE.BufferAttribute(mergedNorm, 3));
    mergedGeo.setAttribute("color", new THREE.BufferAttribute(mergedCol, 3));
    if (mergedUv) mergedGeo.setAttribute("uv", new THREE.BufferAttribute(mergedUv, 2));

    let mergedMat = _MERGED_MAT_CACHE.get(bucket.key);
    if (!mergedMat) {
      const sm = bucket.sampleMat;
      const common = {
        color: 0xffffff,
        vertexColors: true,
        map: sm.map || null,
        transparent: Boolean(sm.transparent),
        opacity: sm.opacity ?? 1,
        side: sm.side ?? THREE.FrontSide,
        alphaTest: sm.alphaTest ?? 0,
        depthWrite: sm.depthWrite !== false
      };
      if (bucket.typeKey === "T") {
        mergedMat = new THREE.MeshToonMaterial({
          ...common,
          gradientMap: TOON_GRADIENT,
          emissive: sm.emissive ? sm.emissive.clone() : new THREE.Color(0x000000),
          emissiveIntensity: sm.emissiveIntensity ?? 1
        });
      } else if (bucket.typeKey === "S") {
        mergedMat = new THREE.MeshStandardMaterial({
          ...common,
          roughness: sm.roughness ?? 0.8,
          metalness: sm.metalness ?? 0.06,
          emissive: sm.emissive ? sm.emissive.clone() : new THREE.Color(0x000000),
          emissiveIntensity: sm.emissiveIntensity ?? 1
        });
      } else if (bucket.typeKey === "L") {
        mergedMat = new THREE.MeshLambertMaterial({
          ...common,
          emissive: sm.emissive ? sm.emissive.clone() : new THREE.Color(0x000000),
          emissiveIntensity: sm.emissiveIntensity ?? 1
        });
      } else {
        mergedMat = new THREE.MeshBasicMaterial(common);
      }
      mergedMat.userData.shared = true;
      _MERGED_MAT_CACHE.set(bucket.key, mergedMat);
    }

    const mergedMesh = new THREE.Mesh(mergedGeo, mergedMat);
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    root.add(mergedMesh);

    for (const mesh of bucket.meshes) {
      if (mesh.parent) mesh.parent.remove(mesh);
      if (mesh.geometry && !mesh.geometry.userData?.shared) mesh.geometry.dispose();
    }
  }
  return root;
}

const _BLOB_SHADOW_ASSETS = (() => {
  const tex = makeProcTex(64, (ctx, s) => {
    const g = ctx.createRadialGradient(s / 2, s / 2, 2, s / 2, s / 2, s / 2);
    g.addColorStop(0, "rgba(15, 23, 42, 0.55)");
    g.addColorStop(0.58, "rgba(15, 23, 42, 0.28)");
    g.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  });
  const geo = new THREE.CircleGeometry(1, 14);
  geo.rotateX(-Math.PI / 2);
  geo.userData.shared = true;
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    opacity: 0.82,
    depthWrite: false
  });
  mat.userData.shared = true;
  return { geo, mat };
})();

function createBlobShadowMesh(radius = 0.42) {
  const m = new THREE.Mesh(_BLOB_SHADOW_ASSETS.geo, _BLOB_SHADOW_ASSETS.mat);
  m.scale.set(radius, 1, radius * 1.15);
  m.position.y = 0.018;
  m.renderOrder = 1;
  m.userData.noMerge = true;
  return m;
}

function addToonOutline(mesh, scale = 1.035, color = 0x262136) {
  if (!mesh || !mesh.geometry) return mesh;
  const out = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({ color, side: THREE.BackSide })
  );
  out.scale.setScalar(scale);
  mesh.add(out);
  return mesh;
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

const STATUS_SPRITE_CACHE = new Map();
function makeStatusSprite(statusKey) {
  if (!STATUS_SPRITE_CACHE.has(statusKey)) {
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
    ctx.beginPath();
    ctx.arc(64, 58, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.78)";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(52, 98);
    ctx.lineTo(64, 118);
    ctx.lineTo(76, 98);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.translate(64, 58);
    if (statusKey === "ready") {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? 24 : 9;
        const a = (i * Math.PI) / 4 - Math.PI / 2;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (statusKey === "love") {
      ctx.fillStyle = "#fb7185";
      ctx.beginPath();
      ctx.moveTo(0, 18);
      ctx.bezierCurveTo(-24, 2, -26, -18, -10, -18);
      ctx.bezierCurveTo(-2, -18, 0, -10, 0, -10);
      ctx.bezierCurveTo(0, -10, 2, -18, 10, -18);
      ctx.bezierCurveTo(26, -18, 24, 2, 0, 18);
      ctx.fill();
    } else if (statusKey === "hungry") {
      ctx.fillStyle = "#fb923c";
      ctx.beginPath();
      ctx.moveTo(-14, 14);
      ctx.lineTo(10, -12);
      ctx.lineTo(16, -6);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#4ade80";
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(12, -10);
      ctx.lineTo(18, -18);
      ctx.moveTo(12, -10);
      ctx.lineTo(20, -10);
      ctx.stroke();
    } else {
      // byproduct / gift box vector
      ctx.fillStyle = "#38bdf8";
      ctx.fillRect(-16, -10, 32, 24);
      ctx.fillStyle = "#fde047";
      ctx.fillRect(-4, -10, 8, 24);
      ctx.fillRect(-16, -2, 32, 6);
    }
    ctx.restore();
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    STATUS_SPRITE_CACHE.set(statusKey, tex);
  }
  const mat = new THREE.SpriteMaterial({ map: STATUS_SPRITE_CACHE.get(statusKey), transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(0.46, 0.46, 1);
  return sp;
}

function buildAnimalMesh(animalId, isAdult) {
  const cfg = ANIMALS[animalId] || ANIMALS.chicken;
  const g = new THREE.Group();
  const isBird = animalId === "chicken" || animalId === "duck";
  const bodyMap = isBird ? TEX.feather : animalId === "cow" ? TEX.cowSpots : TEX.fur;
  const bodyM = stdMat(animalId === "cow" ? 0xffffff : cfg.bodyColor, 0.72, 0.04, { map: bodyMap });
  const accM = stdMat(cfg.accentColor, 0.58, 0.05);
  const eyeM = stdMat(0x18181b, 0.15, 0.05);
  const eyeShineM = stdMat(0xffffff, 0.1, 0.0, { emissive: 0xffffff, emissiveIntensity: 0.35 });
  const cheekM = stdMat(0xfda4af, 0.85, 0.0);

  let headGroup = null;
  let tailRef = null;
  const legPivots = {};
  const wingRefs = [];

  const addEye = (parent, x, y, z, r = 0.026) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), eyeM);
    eye.position.set(x, y, z);
    parent.add(eye);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(r * 0.38, 6, 6), eyeShineM);
    shine.position.set(x + (x >= 0 ? r * 0.25 : -r * 0.25), y + r * 0.32, z + r * 0.78);
    parent.add(shine);
  };

  if (isBird) {
    const isDuck = animalId === "duck";
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.255, 14, 10), bodyM);
    body.scale.set(isDuck ? 0.92 : 0.96, isDuck ? 0.8 : 0.88, isDuck ? 1.28 : 1.15);
    body.position.set(0, 0.27, 0);
    body.castShadow = true;
    g.add(body);

    const breast = new THREE.Mesh(
      new THREE.SphereGeometry(0.175, 10, 8),
      stdMat(isDuck ? 0xfef9c3 : 0xfffbeb, 0.78, 0.02)
    );
    breast.scale.set(0.92, 0.95, 0.85);
    breast.position.set(0, 0.26, 0.14);
    g.add(breast);

    for (const s of [-1, 1]) {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), bodyM);
      wing.scale.set(0.42, 0.72, 1.35);
      wing.position.set(s * 0.22, 0.29, -0.02);
      wing.rotation.z = s * -0.22;
      wing.rotation.x = 0.14;
      wing.castShadow = true;
      g.add(wing);
      wingRefs.push({ mesh: wing, side: s, baseZ: s * -0.22 });

      const wingTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), bodyM);
      wingTip.scale.set(0.35, 0.55, 1.15);
      wingTip.position.set(s * 0.22, 0.25, -0.14);
      wingTip.rotation.z = s * -0.15;
      g.add(wingTip);

      const legPivot = new THREE.Group();
      legPivot.position.set(s * 0.085, 0.14, 0.02);
      g.add(legPivot);
      legPivots[s < 0 ? "l" : "r"] = legPivot;

      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.14, 6), accM);
      leg.position.set(0, -0.07, 0);
      legPivot.add(leg);

      if (isDuck) {
        const webFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.016, 3), accM);
        webFoot.scale.set(1.0, 1.0, 1.35);
        webFoot.position.set(0, -0.13, 0.04);
        webFoot.rotation.y = Math.PI;
        legPivot.add(webFoot);
      } else {
        for (const ta of [-0.42, 0, 0.42]) {
          const toe = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.007, 0.065, 5), accM);
          toe.rotation.x = Math.PI / 2;
          toe.rotation.z = ta;
          toe.position.set(Math.sin(ta) * 0.025, -0.128, 0.025 + Math.cos(ta) * 0.015);
          legPivot.add(toe);
        }
      }
    }

    const tailGroup = new THREE.Group();
    tailGroup.position.set(0, 0.34, -0.26);
    for (let f = -1; f <= 1; f++) {
      const feather = new THREE.Mesh(new THREE.ConeGeometry(0.055, isDuck ? 0.18 : 0.24, 6), bodyM);
      feather.position.set(f * 0.045, 0.06 - Math.abs(f) * 0.02, -0.05);
      feather.rotation.x = isDuck ? -0.78 : -0.58;
      feather.rotation.z = f * -0.25;
      tailGroup.add(feather);
    }
    g.add(tailGroup);
    tailRef = tailGroup;

    headGroup = new THREE.Group();
    headGroup.position.set(0, 0.42, 0.15);
    g.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.155, 12, 10), bodyM);
    head.scale.set(0.96, 0.96, 1.04);
    head.position.set(0, 0.08, 0.03);
    head.castShadow = true;
    headGroup.add(head);

    if (isDuck) {
      const billTop = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), accM);
      billTop.scale.set(1.08, 0.34, 1.32);
      billTop.position.set(0, 0.058, 0.19);
      headGroup.add(billTop);
      const billBot = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), accM);
      billBot.scale.set(0.95, 0.24, 1.15);
      billBot.position.set(0, 0.036, 0.18);
      headGroup.add(billBot);
    } else {
      const combM = stdMat(0xdc2626, 0.55);
      for (const [cx, cy, cz, cr] of [[0, 0.23, 0.06, 0.044], [0, 0.245, 0.01, 0.05], [0, 0.22, -0.04, 0.04]]) {
        const lobe = new THREE.Mesh(new THREE.SphereGeometry(cr, 8, 6), combM);
        lobe.scale.set(0.65, 1.15, 1.0);
        lobe.position.set(cx, cy, cz);
        headGroup.add(lobe);
      }
      const wattle = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 6), combM);
      wattle.scale.set(0.7, 1.25, 0.85);
      wattle.position.set(0, -0.005, 0.155);
      headGroup.add(wattle);

      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.115, 7), accM);
      beak.position.set(0, 0.058, 0.2);
      beak.rotation.x = Math.PI / 2;
      headGroup.add(beak);
    }

    for (const s of [-1, 1]) {
      addEye(headGroup, s * 0.095, 0.11, 0.135, 0.024);
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), cheekM);
      cheek.scale.set(0.6, 0.7, 0.5);
      cheek.position.set(s * 0.115, 0.065, 0.11);
      headGroup.add(cheek);
    }
  } else {
    const isSheep = animalId === "sheep";
    const isCow = animalId === "cow";
    const isPig = animalId === "pig";

    if (isCow) {
      // Real bovine silhouette: straight-backed, deep-chested barrel + distinct shoulders & hindquarters + neck
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.52, 12), bodyM);
      barrel.rotation.x = Math.PI / 2;
      barrel.scale.set(0.95, 1.0, 1.12);
      barrel.position.set(0, 0.41, 0);
      barrel.castShadow = true;
      g.add(barrel);

      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.245, 12, 10), bodyM);
      shoulder.scale.set(0.92, 1.08, 0.9);
      shoulder.position.set(0, 0.41, 0.22);
      shoulder.castShadow = true;
      g.add(shoulder);

      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), bodyM);
      hip.scale.set(0.96, 1.06, 0.92);
      hip.position.set(0, 0.42, -0.22);
      hip.castShadow = true;
      g.add(hip);

      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.18, 0.24, 10), bodyM);
      neck.position.set(0, 0.47, 0.34);
      neck.rotation.x = 0.62;
      neck.castShadow = true;
      g.add(neck);

      const udderM = stdMat(0xfbcfe8, 0.68, 0.02);
      const udder = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), udderM);
      udder.scale.set(1.0, 0.72, 1.08);
      udder.position.set(0, 0.185, -0.15);
      g.add(udder);
    } else {
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 12), bodyM);
      body.scale.set(0.92, 0.86, 1.18);
      body.position.set(0, 0.35, 0);
      body.castShadow = true;
      g.add(body);
    }

    if (isSheep) {
      const woolM = stdMat(0xfefefe, 0.92, 0.02);
      const puffs = [
        [0, 0.43, 0.06, 0.25], [0, 0.41, -0.14, 0.24],
        [-0.18, 0.37, 0.08, 0.2], [0.18, 0.37, 0.08, 0.2],
        [-0.19, 0.36, -0.12, 0.2], [0.19, 0.36, -0.12, 0.2],
        [-0.12, 0.48, -0.02, 0.19], [0.12, 0.48, -0.02, 0.19],
        [0, 0.37, -0.27, 0.2], [0, 0.36, 0.22, 0.21],
        [-0.12, 0.28, 0.0, 0.17], [0.12, 0.28, 0.0, 0.17]
      ];
      for (const [wx, wy, wz, wr] of puffs) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(wr, 10, 8), woolM);
        puff.position.set(wx, wy, wz);
        puff.castShadow = true;
        g.add(puff);
      }
    }

    headGroup = new THREE.Group();
    headGroup.position.set(0, isCow ? 0.51 : 0.44, isCow ? 0.38 : 0.26);
    g.add(headGroup);

    const headMat = isSheep ? stdMat(0x334155, 0.76) : bodyM;
    const head = new THREE.Mesh(new THREE.SphereGeometry(isSheep ? 0.17 : isCow ? 0.175 : 0.205, 12, 10), headMat);
    head.scale.set(isCow ? 0.86 : 0.95, isCow ? 0.9 : 0.92, isCow ? 1.24 : 1.02);
    head.position.set(0, 0.04, 0.12);
    head.castShadow = true;
    headGroup.add(head);

    if (isSheep) {
      const crownWool = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 8), stdMat(0xfefefe, 0.92, 0.02));
      crownWool.scale.set(1.08, 0.75, 0.95);
      crownWool.position.set(0, 0.185, 0.1);
      headGroup.add(crownWool);
      const sheepMuzzle = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), stdMat(0x475569, 0.75));
      sheepMuzzle.scale.set(1.05, 0.78, 0.9);
      sheepMuzzle.position.set(0, -0.015, 0.24);
      headGroup.add(sheepMuzzle);
    } else if (isPig) {
      const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.09, 0.07, 12), accM);
      snout.rotation.x = Math.PI / 2;
      snout.scale.set(1.15, 1.0, 0.85);
      snout.position.set(0, 0.0, 0.305);
      headGroup.add(snout);
      for (const ns of [-1, 1]) {
        const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), eyeM);
        nostril.position.set(ns * 0.032, 0.006, 0.34);
        headGroup.add(nostril);
      }
    } else if (isCow) {
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), stdMat(0xfbcfe8, 0.65, 0.02));
      muzzle.scale.set(1.12, 0.72, 0.84);
      muzzle.position.set(0, -0.03, 0.28);
      headGroup.add(muzzle);
      for (const ns of [-1, 1]) {
        const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), eyeM);
        nostril.position.set(ns * 0.048, -0.01, 0.365);
        headGroup.add(nostril);
      }
    }

    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.082, 8, 6), headMat);
      ear.scale.set(1.15, 0.55, 0.68);
      ear.position.set(s * (isSheep ? 0.175 : isCow ? 0.18 : 0.205), isPig ? 0.14 : 0.11, 0.09);
      ear.rotation.z = s * (isSheep ? -0.62 : isPig ? -0.35 : -0.45);
      ear.rotation.y = s * 0.22;
      headGroup.add(ear);

      if (isCow) {
        const horn = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.135, 8), stdMat(0xfef3c7, 0.45));
        horn.position.set(s * 0.11, 0.2, 0.1);
        horn.rotation.z = s * -0.45;
        horn.rotation.x = 0.2;
        headGroup.add(horn);
      }

      addEye(headGroup, s * (isSheep ? 0.092 : isCow ? 0.095 : 0.105), 0.085, isCow ? 0.255 : 0.245, 0.024);
      if (isPig) {
        const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), cheekM);
        cheek.scale.set(0.65, 0.75, 0.6);
        cheek.position.set(s * 0.145, 0.02, 0.22);
        headGroup.add(cheek);
      }

      const legMat = isSheep ? stdMat(0x334155, 0.8) : bodyM;
      const hoofMat = stdMat(isPig ? 0x9f1239 : 0x1e293b, 0.55);
      const legH = isCow ? 0.26 : 0.21;
      const legY = isCow ? 0.135 : 0.11;
      const hipY = legY + legH * 0.5 - 0.01;
      const legX = s * (isCow ? 0.14 : 0.145);
      const legRTop = isCow ? 0.042 : 0.048;
      const legRBot = isCow ? 0.035 : 0.042;
      const legZs = isCow ? [-0.24, 0.23] : [-0.19, 0.19];
      for (let li = 0; li < legZs.length; li++) {
        const lz = legZs[li];
        const key = (li === 1 ? "f" : "b") + (s < 0 ? "l" : "r");
        const legPivot = new THREE.Group();
        legPivot.position.set(legX, hipY, lz);
        g.add(legPivot);
        legPivots[key] = legPivot;

        const leg = new THREE.Mesh(new THREE.CylinderGeometry(legRTop, legRBot, legH, 8), legMat);
        leg.position.set(0, legY - hipY, 0);
        leg.castShadow = true;
        legPivot.add(leg);
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(legRBot + 0.003, legRBot + 0.006, 0.045, 8), hoofMat);
        hoof.position.set(0, 0.023 - hipY, 0);
        legPivot.add(hoof);
      }
    }

    if (isPig) {
      const curlyTail = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.016, 6, 12, Math.PI * 1.45), accM);
      curlyTail.position.set(0, 0.39, -0.35);
      curlyTail.rotation.y = Math.PI / 2;
      g.add(curlyTail);
      tailRef = curlyTail;
    } else if (isSheep) {
      const puffTail = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), stdMat(0xfefefe, 0.92));
      puffTail.position.set(0, 0.34, -0.36);
      g.add(puffTail);
      tailRef = puffTail;
    } else {
      const tailGroup = new THREE.Group();
      tailGroup.position.set(0, 0.48, -0.44);
      const tailStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.24, 6), bodyM);
      tailStem.position.set(0, -0.09, -0.05);
      tailStem.rotation.x = 0.45;
      tailGroup.add(tailStem);
      const tailTuft = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.08, 6), stdMat(0x1e293b, 0.7));
      tailTuft.position.set(0, -0.2, -0.1);
      tailTuft.rotation.x = Math.PI + 0.45;
      tailGroup.add(tailTuft);
      g.add(tailGroup);
      tailRef = tailGroup;
    }
  }

  // 關閉移動中動物的即時 ShadowMap 投影，改以極輕量貼地柔和圓影取代（消除週期陰影重繪卡頓）
  g.traverse((node) => {
    if (node.isMesh) node.castShadow = false;
  });

  // 合併靜態剛體子群組（頭部與軀幹各自壓縮為 1~2 Draw Calls），保留所有關節動畫參考
  const animExclude = new Set();
  if (headGroup) {
    mergeStaticGroup(headGroup);
    animExclude.add(headGroup);
  }
  if (tailRef) animExclude.add(tailRef);
  if (legPivots) {
    Object.values(legPivots).forEach((lp) => {
      if (lp) {
        mergeStaticGroup(lp);
        animExclude.add(lp);
      }
    });
  }
  if (wingRefs && wingRefs.length) {
    wingRefs.forEach((w) => {
      if (w?.mesh) {
        mergeStaticGroup(w.mesh);
        animExclude.add(w.mesh);
      }
    });
  }
  mergeStaticGroup(g, { excludeSet: animExclude });

  const blobR = animalId === "cow" ? 0.56 : (animalId === "sheep" || animalId === "pig") ? 0.44 : 0.34;
  const blobShadow = createBlobShadowMesh(blobR);
  g.add(blobShadow);

  g.userData = {
    animalId,
    headGroup,
    tail: tailRef,
    legs: legPivots,
    wings: wingRefs,
    headBaseY: headGroup ? headGroup.position.y : 0,
    headBaseZ: headGroup ? headGroup.position.z : 0
  };
  g.scale.setScalar(cfg.scale * (isAdult ? 0.92 : 0.56));
  return g;
}

function buildCropMesh(cropId, prog) {
  const crop = CROPS[cropId] || CROPS.sweet_potato;
  const plant = new THREE.Group();
  const leafM = stdMat(crop.leafColor, 0.76, 0.03, { map: TEX.foliage });
  const leafFreshM = stdMat(0x65a30d, 0.72, 0.03, { map: TEX.foliage });
  const leafDarkM = stdMat(0x15803d, 0.82, 0.02, { map: TEX.foliage });
  const fruitM = stdMat(crop.color, 0.46, 0.06);

  const addBroadLeaf = (x, y, z, rx, ry, rz, sx = 0.14, sz = 0.22, mat = leafM) => {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.5, 8, 6), mat);
    leaf.scale.set(sx * 2, 0.04, sz * 2);
    leaf.position.set(x, y, z);
    leaf.rotation.set(rx, ry, rz);
    plant.add(leaf);
  };

  if (cropId === "sweet_potato") {
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + (k % 2) * 0.25;
      const r = 0.12 + (k % 3) * 0.07;
      addBroadLeaf(
        Math.cos(a) * r,
        0.09 + (k % 2) * 0.04,
        Math.sin(a) * r,
        0.38,
        -a + Math.PI / 2,
        0,
        0.1,
        0.14,
        k % 2 === 0 ? leafM : leafFreshM
      );
    }
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 + 0.3;
      addBroadLeaf(Math.cos(a) * 0.07, 0.18, Math.sin(a) * 0.07, 0.25, -a + Math.PI / 2, 0, 0.085, 0.11, leafFreshM);
    }
    if (prog.pct > 0.4) {
      const tuberPositions = [[-0.12, 0.055, 0.09, 0.4], [0.13, 0.06, 0.05, -0.5], [0.02, 0.05, -0.13, 1.1]];
      for (const [tx, ty, tz, ry] of tuberPositions) {
        const tuber = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), fruitM);
        tuber.scale.set(1.42, 0.76, 0.78);
        tuber.position.set(tx, ty, tz);
        tuber.rotation.set(0.18, ry, 0.12);
        plant.add(tuber);
      }
    }
  } else if (cropId === "corn") {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.048, 0.68, 8), leafDarkM);
    stalk.position.y = 0.34;
    plant.add(stalk);

    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + k * 0.4;
      const h = 0.16 + k * 0.068;
      const blade = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.36, 5), k % 2 === 0 ? leafM : leafFreshM);
      blade.scale.set(1.1, 1.0, 0.25);
      blade.position.set(Math.cos(a) * 0.14, h, Math.sin(a) * 0.14);
      blade.rotation.y = -a + Math.PI / 2;
      blade.rotation.x = 1.05;
      plant.add(blade);
    }

    const tasselM = stdMat(0xfde68a, 0.78);
    for (let t = 0; t < 4; t++) {
      const ta = (t / 4) * Math.PI * 2;
      const tassel = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.16, 5), tasselM);
      tassel.position.set(Math.cos(ta) * 0.025, 0.73, Math.sin(ta) * 0.025);
      tassel.rotation.z = Math.cos(ta) * -0.3;
      tassel.rotation.x = Math.sin(ta) * 0.3;
      plant.add(tassel);
    }

    if (prog.pct > 0.42) {
      const cobSpecs = [[0.075, 0.38, 0.02, 0.38, 0.25], [-0.07, 0.46, -0.02, -0.35, -0.22]];
      for (const [cx, cy, cz, rz, ry] of cobSpecs) {
        const cobGroup = new THREE.Group();
        cobGroup.position.set(cx, cy, cz);
        cobGroup.rotation.set(0, ry, rz);
        const cob = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.05, 0.18, 10), fruitM);
        cob.position.y = 0.06;
        cobGroup.add(cob);
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 6), fruitM);
        tip.position.y = 0.15;
        cobGroup.add(tip);
        for (const hs of [-1, 1]) {
          const husk = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.16, 5), leafFreshM);
          husk.scale.set(1.0, 1.0, 0.35);
          husk.position.set(hs * 0.04, 0.04, 0);
          husk.rotation.z = hs * -0.32;
          cobGroup.add(husk);
        }
        plant.add(cobGroup);
      }
    }
  } else if (cropId === "tomato") {
    const stakeM = stdMat(0x92400e, 0.85);
    const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.74, 6), stakeM);
    stake.position.set(-0.04, 0.37, -0.03);
    plant.add(stake);

    const vine = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.034, 0.62, 6), leafDarkM);
    vine.position.set(0.01, 0.31, 0.01);
    plant.add(vine);

    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 + k * 0.5;
      const y = 0.14 + (k / 10) * 0.44;
      addBroadLeaf(Math.cos(a) * 0.11, y, Math.sin(a) * 0.11, 0.45, -a + Math.PI / 2, 0, 0.075, 0.105, k % 2 === 0 ? leafM : leafDarkM);
    }

    if (prog.pct > 0.25 && prog.pct <= 0.75) {
      const flowerM = stdMat(0xfef08a, 0.5);
      for (const [fx, fy, fz] of [[0.14, 0.46, 0.08], [-0.12, 0.35, 0.1]]) {
        const fl = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), flowerM);
        fl.position.set(fx, fy, fz);
        plant.add(fl);
      }
    }

    if (prog.pct > 0.42) {
      const tomatoPos = [[0.14, 0.28, 0.09], [-0.12, 0.38, 0.11], [0.1, 0.47, -0.09], [-0.08, 0.23, -0.12]];
      for (const [tx, ty, tz] of tomatoPos) {
        const tom = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), fruitM);
        tom.scale.set(1.05, 0.88, 1.05);
        tom.position.set(tx, ty, tz);
        plant.add(tom);
        const calyx = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.03, 5), leafDarkM);
        calyx.position.set(tx, ty + 0.068, tz);
        calyx.rotation.x = Math.PI;
        plant.add(calyx);
      }
    }
  } else if (cropId === "strawberry") {
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      const r = 0.11 + (k % 2) * 0.05;
      addBroadLeaf(Math.cos(a) * r, 0.09 + (k % 2) * 0.03, Math.sin(a) * r, 0.42, -a + Math.PI / 2, 0, 0.085, 0.105, k % 2 === 0 ? leafM : leafFreshM);
    }
    const petalM = stdMat(0xffffff, 0.55);
    const centerM = stdMat(0xfacc15, 0.5);
    for (const [bx, by, bz] of [[0.11, 0.18, 0.06], [-0.1, 0.19, -0.05]]) {
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 6), petalM);
      fl.scale.set(1.2, 0.35, 1.2);
      fl.position.set(bx, by, bz);
      plant.add(fl);
      const ctr = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), centerM);
      ctr.position.set(bx, by + 0.012, bz);
      plant.add(ctr);
    }
    if (prog.pct > 0.42) {
      const berryPos = [[0.14, 0.085, 0.1], [-0.14, 0.09, 0.08], [0.04, 0.085, -0.15], [-0.07, 0.095, -0.11]];
      for (const [sx, sy, sz] of berryPos) {
        const berry = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.11, 8), fruitM);
        berry.rotation.x = Math.PI;
        berry.position.set(sx, sy, sz);
        plant.add(berry);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.03, 5), leafDarkM);
        cap.position.set(sx, sy + 0.052, sz);
        plant.add(cap);
      }
    }
  } else {
    // pumpkin
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + 0.3;
      const r = 0.2 + (k % 2) * 0.06;
      addBroadLeaf(Math.cos(a) * r, 0.09 + (k % 2) * 0.04, Math.sin(a) * r, 0.32, -a + Math.PI / 2, 0, 0.12, 0.14, k % 2 === 0 ? leafM : leafDarkM);
    }
    const tendril = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 5, 10, Math.PI * 1.4), leafFreshM);
    tendril.position.set(-0.18, 0.06, 0.14);
    tendril.rotation.x = Math.PI / 2;
    plant.add(tendril);

    if (prog.pct > 0.42) {
      const pumpGroup = new THREE.Group();
      pumpGroup.position.set(0, 0.13, 0);
      for (let r = 0; r < 8; r++) {
        const ra = (r / 8) * Math.PI * 2;
        const rib = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), fruitM);
        rib.scale.set(0.76, 0.88, 1.15);
        rib.position.set(Math.cos(ra) * 0.048, 0, Math.sin(ra) * 0.048);
        rib.rotation.y = -ra;
        pumpGroup.add(rib);
      }
      const pStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.034, 0.11, 6), leafDarkM);
      pStem.position.set(0.01, 0.11, 0);
      pStem.rotation.z = -0.28;
      pumpGroup.add(pStem);
      plant.add(pumpGroup);
    }
  }

  if (prog.state === "ready") {
    const glowY = cropId === "corn" || cropId === "tomato" ? 0.92 : 0.64;
    const glow = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11),
      stdMat(0xfbbf24, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 1.2 })
    );
    glow.position.y = glowY;
    plant.add(glow);
  }
  mergeStaticGroup(plant);
  plant.scale.setScalar(0.38 + prog.pct * 0.62);
  return plant;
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
    this.forestMeshes = [];
    this.placedDecorGroups = new Map();
    this.animalActors = [];
    this.flameParts = [];
    this.crystals = [];
    this.clouds = [];
    this.zoneLabels = {};
    this.tentFurnMeshes = {};
    this.activeFestival = getActiveFestival();
    this.festivalSkyLanterns = [];
    this.festivalPoints = null;
    this.festivalGroup = null;
    this.buildSelectedId = null;
    this.buildFloatingId = null;
    this.buildDragging = false;
    this.buildDragLastValid = null;
    this.buildGroundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    this.buildHighlightMesh = null;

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
    this.scene.fog = new THREE.Fog(0xc7e8fb, 36, 98);

    const isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);
    this.camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.2, 220);
    try {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: !isTouch, powerPreference: "high-performance", failIfMajorPerformanceCaveat: false });
    } catch (_err) {
      this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: false, powerPreference: "default", failIfMajorPerformanceCaveat: false });
    }
    this._isTouch = isTouch;
    this._viewportW = window.innerWidth || 1280;
    this._viewportH = window.innerHeight || 800;
    this._lastRenderAt = 0;
    this._lastCamInteractAt = 0;
    this._accumDt = 0;
    this._shadowFrameCounter = 0;
    this._lodFar = false;
    this._baseDpr = Math.min(window.devicePixelRatio || 1, isTouch ? 1.25 : 2);
    this._dragDpr = isTouch ? Math.min(this._baseDpr, 0.9) : Math.min(this._baseDpr, 1.35);
    this._curDpr = this._baseDpr;
    this._modalBackdropEl = null;
    this._perfFrames = 0;
    this._perfLastSampleAt = performance.now();
    this._perfFps = 60;
    this._perfEl = null;
    this._labelTmpVec = new THREE.Vector3();
    this._labelCache = new Map();
    this.renderer.setPixelRatio(this._baseDpr);
    this.renderer.setSize(this._viewportW, this._viewportH);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = isTouch ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
    this.renderer.shadowMap.autoUpdate = false;
    this.renderer.shadowMap.needsUpdate = true;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    this._initPerfMonitor();

    this._contextLost = false;
    this.canvas.addEventListener("webglcontextlost", (e) => {
      e.preventDefault();
      this._contextLost = true;
    }, false);
    this.canvas.addEventListener("webglcontextrestored", () => {
      this._contextLost = false;
      this.applySkyMode(this.store.skyMode);
      this.syncFromState();
      this._updateCameraPose();
      this.renderer.shadowMap.needsUpdate = true;
      this.renderer.render(this.scene, this.camera);
    }, false);

    this._fixedAzimuth = Math.PI / 4;
    this._fixedPolar = Math.acos(0.68 / Math.hypot(0.56, 0.68, 0.56));
    this.camGestureMode = "pan";
    this.controls = new OrbitControls(this.camera, this.canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.09;
    this.controls.enablePan = true;
    this.controls.zoomSpeed = 0.9;
    this.controls.addEventListener("change", () => {
      this._lastCamInteractAt = performance.now();
      if (this.mode !== "tent" && this.controls) {
        this.controls.target.x = THREE.MathUtils.clamp(this.controls.target.x, -14, 14);
        this.controls.target.z = THREE.MathUtils.clamp(this.controls.target.z, -14, 14);
      }
    });
    this._applyControlsMode(false);
  }

  setCamGestureMode(mode) {
    this.camGestureMode = mode === "rotate" ? "rotate" : "pan";
    if (this.mode !== "tent") this._applyControlsMode(false);
    return this.camGestureMode;
  }

  resetCampCamera() {
    if (this.mode === "tent") return;
    this._updateCameraPose();
  }

  _applyControlsMode(inTent) {
    if (!this.controls) return;
    if (inTent) {
      this.controls.enableRotate = true;
      this.controls.enablePan = true;
      this.controls.minAzimuthAngle = -Infinity;
      this.controls.maxAzimuthAngle = Infinity;
      this.controls.minPolarAngle = 0.05;
      this.controls.maxPolarAngle = Math.PI * 0.62;
      this.controls.screenSpacePanning = true;
      this.controls.panSpeed = 0.85;
      this.controls.rotateSpeed = 0.78;
      this.controls.mouseButtons = {
        LEFT: THREE.MOUSE.ROTATE,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: THREE.MOUSE.PAN
      };
      this.controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
      };
    } else {
      const isRot = this.camGestureMode === "rotate";
      this.controls.enableRotate = true;
      this.controls.enablePan = true;
      this.controls.minAzimuthAngle = -Infinity;
      this.controls.maxAzimuthAngle = Infinity;
      this.controls.minPolarAngle = 0;
      this.controls.maxPolarAngle = Math.PI / 2;
      this.controls.screenSpacePanning = false;
      this.controls.panSpeed = 1.05;
      this.controls.rotateSpeed = 0.78;
      this.controls.mouseButtons = {
        LEFT: isRot ? THREE.MOUSE.ROTATE : THREE.MOUSE.PAN,
        MIDDLE: THREE.MOUSE.DOLLY,
        RIGHT: isRot ? THREE.MOUSE.PAN : THREE.MOUSE.ROTATE
      };
      this.controls.touches = {
        ONE: isRot ? THREE.TOUCH.ROTATE : THREE.TOUCH.PAN,
        TWO: isRot ? THREE.TOUCH.DOLLY_PAN : THREE.TOUCH.DOLLY_ROTATE
      };
    }
  }

  _initLighting() {
    this.hemiLight = new THREE.HemisphereLight(0x6495ed, 0x0b192c, 0.94);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight(0xbad7ff, 1.38);
    this.sunLight.position.set(12, 22, 12);
    this.sunLight.castShadow = true;
    const shadowSize = this._isTouch ? 512 : 1024;
    this.sunLight.shadow.mapSize.set(shadowSize, shadowSize);
    this.sunLight.shadow.camera.near = 2;
    this.sunLight.shadow.camera.far = 65;
    const d = 21;
    this.sunLight.shadow.camera.left = -d;
    this.sunLight.shadow.camera.right = d;
    this.sunLight.shadow.camera.top = d;
    this.sunLight.shadow.camera.bottom = -d;
    this.sunLight.shadow.bias = -0.0005;
    this.scene.add(this.sunLight);

    this.fireLight = new THREE.PointLight(0xff8c24, 2.4, 9);
    this.fireLight.position.set(3.4, 1.2, -7.2);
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

  _updateFogRange() {
    if (!this.scene.fog || !this.camera) return;
    const camDist = this.camera.position.length();
    this.scene.fog.near = camDist + 11;
    this.scene.fog.far = camDist + 68;
  }

  applySkyMode(mode) {
    const isDay = mode === "day";
    this.scene.background.setHex(isDay ? 0x84cbf5 : 0x1a2a4a);
    this.scene.fog.color.setHex(isDay ? 0xc7e8fb : 0x24385c);
    this._updateFogRange();
    this.hemiLight.color.setHex(isDay ? 0xfffbeb : 0x7aa6f5);
    this.hemiLight.groundColor.setHex(isDay ? 0x7ab09a : 0x172540);
    this.hemiLight.intensity = isDay ? 1.12 : 0.85;
    this.sunLight.color.setHex(isDay ? 0xfff0c4 : 0xc4dcff);
    this.sunLight.intensity = isDay ? 1.75 : 1.3;
    if (this.stars) this.stars.visible = !isDay && this.mode !== "tent";
  }

  // 固定 2.5D 視角＋手機直式自動全景縮放（確保 5 大設備在 393x852 全部看得到、點得到）
  _updateCameraPose() {
    const w = window.innerWidth || 1280;
    const h = window.innerHeight || 800;
    this._viewportW = w;
    this._viewportH = h;
    const aspect = w / h;

    this.camera.aspect = aspect;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);

    if (this.mode === "tent") {
      if (this.tentCtrl) this.tentCtrl.resetCamera();
      return;
    }

    // 固定 2.5D 等角俯瞰營地：對準營地核心 (0, 0, -0.5)，保留觸控水平滑移與縮放
    const targetX = 0;
    const targetY = 0;
    const targetZ = -0.5;
    const dist = aspect < 1 ? 46 : 34;
    this.camera.position.set(targetX + dist * 0.56, targetY + dist * 0.68, targetZ + dist * 0.56);
    if (this.controls) {
      this.controls.target.set(targetX, targetY, targetZ);
      this.controls.minDistance = 16;
      this.controls.maxDistance = 68;
      this.controls.update();
    } else {
      this.camera.lookAt(targetX, targetY, targetZ);
    }
    this._updateFogRange();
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

    const ISLAND_R = 16.5;
    this._islandScaleFn = islandScale;

    const dockAng = -2.10;
    const dockEdgeR = ISLAND_R * islandScale(dockAng);
    const dockCX = Math.cos(dockAng) * dockEdgeR;
    const dockCZ = Math.sin(dockAng) * dockEdgeR;
    this.airshipDockMeta = { x: dockCX, z: dockCZ, ang: dockAng };
    const az = ZONES.find((z) => z.id === "airship");
    if (az) {
      az.pos.set(dockCX + Math.cos(dockAng) * 3.5, 0.2, dockCZ + Math.sin(dockAng) * 3.5);
      az.labelY = 8.8;
    }

    const merchantX = dockCX - Math.cos(dockAng) * 2.2 + Math.sin(dockAng) * 3.1;
    const merchantZ = dockCZ - Math.sin(dockAng) * 2.2 - Math.cos(dockAng) * 3.1;
    this.merchantMeta = { x: merchantX, z: merchantZ };
    const mz = ZONES.find((z) => z.id === "merchant");
    if (mz) {
      mz.pos.set(merchantX, 0, merchantZ);
    }

    // 安全平坦區遮罩（確保所有互動設施、步道與樹木底座維持水平 y=0，僅開闊草地柔和起伏）
    const flatPads = [
      { x: 1.2, z: -11.0, rx: 2.3, rz: 2.3 },    // 帳篷
      { x: 4.1, z: -7.2, rx: 2.4, rz: 1.6 },     // 營火＆行動廚房（帳篷右前方）
      { x: -2.4, z: -1.8, rx: 2.9, rz: 2.4 },    // 第一農地／溫室
      { x: 2.4, z: -1.8, rx: 2.9, rz: 2.4 },     // 第二農地／溫室（橫向一列）
      { x: 0.0, z: 5.2, rx: 8.4, rz: 3.8 },      // 第一＆第二牧場（橫向一列擺正相連）
      { x: 6.6, z: 5.2, rx: 2.4, rz: 2.4 },      // 島嶼林場（東南側空地）
      { x: merchantX, z: merchantZ, rx: 2.2, rz: 2.0 }, // 碼頭商店（碼頭入口左手邊）
      { x: dockCX, z: dockCZ, rx: 2.6, rz: 2.2 }, // 飛艇碼頭邊緣
      { x: -10.5, z: -4.5, rx: 1.1, rz: 1.1 },   // 松樹 1
      { x: -10.5, z: 1.5, rx: 1.1, rz: 1.1 },    // 松樹 2
      { x: 10.5, z: -3.2, rx: 1.1, rz: 1.1 },    // 松樹 3
      { x: 10.5, z: 1.5, rx: 1.0, rz: 1.0 },     // 松樹 4
      { x: 7.8, z: 11.4, rx: 1.1, rz: 1.1 }      // 松樹 5
    ];
    const smoothMask = (x, z, rNorm) => {
      let m = rNorm > 0.86 ? THREE.MathUtils.clamp((1.0 - rNorm) / 0.14, 0, 1) : 1.0;
      for (const p of flatPads) {
        const d = Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz);
        if (d < 1.35) {
          m *= THREE.MathUtils.clamp((d - 0.85) / 0.5, 0, 1);
        }
      }
      return m;
    };

    // 細分同心圓草地島冠（頂面柔和起伏 + 垂緣自然波浪 + 池底凹陷）
    const segs = 48;
    const rings = 14;
    const skirtSteps = 4;
    const positions = [];
    const uvs = [];
    const colors = [];
    const indices = [];

    const topC = new THREE.Color(0xffffff);
    const crestC = new THREE.Color(0xf6ffe8);
    const dipC = new THREE.Color(0xd2edd6);
    const skirtC = new THREE.Color(0x6b8f5e);
    const basinC = new THREE.Color(0x2d5a4c);
    const tmpC = new THREE.Color();

    const addVert = (x, y, z, rCol) => {
      positions.push(x, y, z);
      uvs.push(x / 32 + 0.5, z / 32 + 0.5);
      colors.push(rCol.r, rCol.g, rCol.b);
      return positions.length / 3 - 1;
    };

    const getGrassHeight = (x, z, rNorm = Math.hypot(x, z) / ISLAND_R) => {
      const m = smoothMask(x, z, rNorm);
      return (
        (0.24 * Math.sin(x * 0.48 + 0.5) * Math.cos(z * 0.45 - 0.3) +
          0.14 * Math.sin((x + z) * 0.65) +
          0.08 * Math.cos((x - z) * 0.9)) * m
      );
    };

    const centerIdx = addVert(0, 0, 0, topC);
    const ringStart = [];
    for (let ri = 1; ri <= rings; ri++) {
      ringStart.push(positions.length / 3);
      const rNorm = ri / rings;
      for (let si = 0; si < segs; si++) {
        const ang = (si / segs) * Math.PI * 2;
        const r = ISLAND_R * rNorm * islandScale(ang);
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r;
        let y = getGrassHeight(x, z, rNorm);
        tmpC.copy(topC);
        if (y > 0.02) tmpC.lerp(crestC, Math.min(1, y * 2.5));
        else if (y < -0.02) tmpC.lerp(dipC, Math.min(1, -y * 3.0));
        addVert(x, y, z, tmpC);
      }
    }

    // 頂面三角網格
    for (let si = 0; si < segs; si++) {
      const next = (si + 1) % segs;
      indices.push(centerIdx, ringStart[0] + next, ringStart[0] + si);
    }
    for (let ri = 0; ri < rings - 1; ri++) {
      const a0 = ringStart[ri];
      const b0 = ringStart[ri + 1];
      for (let si = 0; si < segs; si++) {
        const next = (si + 1) % segs;
        indices.push(a0 + si, a0 + next, b0 + next);
        indices.push(a0 + si, b0 + next, b0 + si);
      }
    }

    // 外側自然垂緣裙邊（與下方岩體無縫貼合）
    const skirtStart = [];
    for (let ki = 0; ki <= skirtSteps; ki++) {
      skirtStart.push(positions.length / 3);
      const t = ki / skirtSteps;
      const tuck = THREE.MathUtils.lerp(1.0, 0.92, t);
      for (let si = 0; si < segs; si++) {
        const ang = (si / segs) * Math.PI * 2;
        const r = ISLAND_R * islandScale(ang) * tuck;
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r;
        const wave =
          0.16 * Math.sin(ang * 5.0 + 0.7) +
          0.1 * Math.cos(ang * 9.0 - 0.4) +
          0.06 * Math.sin(ang * 13.0 + 1.1);
        const y = -0.82 * t + wave * t;
        tmpC.copy(topC).lerp(skirtC, t);
        addVert(x, y, z, tmpC);
      }
    }
    for (let ki = 0; ki < skirtSteps; ki++) {
      const a0 = skirtStart[ki];
      const b0 = skirtStart[ki + 1];
      for (let si = 0; si < segs; si++) {
        const next = (si + 1) % segs;
        indices.push(a0 + si, b0 + next, a0 + next);
        indices.push(a0 + si, b0 + si, b0 + next);
      }
    }

    const grassTopGeo = new THREE.BufferGeometry();
    grassTopGeo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    grassTopGeo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    grassTopGeo.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    grassTopGeo.setIndex(indices);
    grassTopGeo.computeVertexNormals();

    const grassTop = new THREE.Mesh(grassTopGeo, stdMat(0xffffff, 0.88, 0.04, { map: TEX.grass, vertexColors: true }));
    grassTop.receiveShadow = true;
    this.islandGroup.add(grassTop);

    // 一體成型平滑雕塑椎狀岩體：上緣與草皮垂緣 1:1 貼合，苔綠平滑過渡至 sunlit 岩灰
    const rockColors = [0xaab6c6, 0x9aa8ba, 0xc0cbd8];
    const rockH = 14.0;
    const rockGeo = new THREE.ConeGeometry(ISLAND_R + 0.1, rockH, 48, 12);
    const rPos = rockGeo.attributes.position;
    const rColors = new Float32Array(rPos.count * 3);
    const rv = new THREE.Vector3();
    const mossCol = new THREE.Color(0x648c62);
    const topCol = new THREE.Color(0x9ab0a4);
    const midCol = new THREE.Color(0xb8c6d4);
    const tipCol = new THREE.Color(0x7e8fa3);
    const tmpCol = new THREE.Color();

    for (let i = 0; i < rPos.count; i++) {
      rv.fromBufferAttribute(rPos, i);
      const radial = Math.hypot(rv.x, rv.z);
      // 因 rockBottom.rotation.x = Math.PI，rv.y = -rockH/2 才是翻轉後的頂部（貼合草皮處）
      const baseWeight = 1.0 - THREE.MathUtils.clamp((rv.y + rockH * 0.5) / rockH, 0, 1);
      if (radial > 0.15) {
        const topAng = Math.atan2(-rv.z, rv.x);
        const contour = 1.0 + (islandScale(topAng) - 1.0) * (0.25 + 0.75 * baseWeight);
        const ang = Math.atan2(rv.z, rv.x);
        const seamDamp = 1.0 - Math.pow(baseWeight, 3) * 0.72;
        const ridge =
          (Math.sin(ang * 4.0 + rv.y * 0.45) * 0.58 +
            Math.cos(ang * 7.0 - rv.y * 0.6) * 0.28) * seamDamp;
        const bulge = Math.sin(rv.y * 1.15 + ang * 2.0) * 0.32 * Math.sin(baseWeight * Math.PI);
        const scale = Math.max(0.42, contour * ((radial + ridge + bulge) / radial));
        rv.x *= scale;
        rv.z *= scale;
        rPos.setXYZ(i, rv.x, rv.y, rv.z);
      }
      if (baseWeight > 0.88) {
        tmpCol.copy(topCol).lerp(mossCol, (baseWeight - 0.88) / 0.12);
      } else if (baseWeight > 0.5) {
        tmpCol.copy(midCol).lerp(topCol, (baseWeight - 0.5) / 0.38);
      } else {
        tmpCol.copy(tipCol).lerp(midCol, baseWeight / 0.5);
      }
      rColors[i * 3] = tmpCol.r;
      rColors[i * 3 + 1] = tmpCol.g;
      rColors[i * 3 + 2] = tmpCol.b;
    }
    rockGeo.setAttribute("color", new THREE.BufferAttribute(rColors, 3));
    rockGeo.computeVertexNormals();
    const rockBottom = new THREE.Mesh(
      rockGeo,
      stdMat(0xffffff, 0.92, 0.04, { map: TEX.rock, vertexColors: true, emissive: 0x3b4a5e, emissiveIntensity: 0.28 })
    );
    rockBottom.rotation.x = Math.PI;
    rockBottom.position.y = -7.18;
    rockBottom.castShadow = true;
    rockBottom.receiveShadow = false;
    this.islandGroup.add(rockBottom);

    // 底部柔和懸垂岩尖與漂浮碎石
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      const spikeGeo = new THREE.ConeGeometry(1.25, 3.6, 12, 4);
      const spike = new THREE.Mesh(spikeGeo, stdMat(rockColors[(i + 1) % 3], 0.92, 0.04, { map: TEX.rock }));
      spike.rotation.x = Math.PI + (i % 2 === 0 ? 0.08 : -0.08);
      spike.rotation.z = (i % 2 === 0 ? -0.08 : 0.08);
      spike.position.set(Math.cos(a) * 1.95, -12.6 - (i % 2) * 0.35, Math.sin(a) * 1.95);
      this.islandGroup.add(spike);

      const pebble = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.46 + (i % 2) * 0.16, 1),
        stdMat(rockColors[i % 3], 0.9, 0.04, { map: TEX.rock })
      );
      pebble.scale.set(1.15, 0.85, 1.0);
      pebble.position.set(Math.cos(a + 0.6) * (4.8 + (i % 2) * 1.4), -12.8 - (i % 3) * 0.5, Math.sin(a + 0.6) * (4.8 + (i % 2) * 1.4));
      this.islandGroup.add(pebble);
    }

    // 島底發光青色魔晶礦脈（嵌於岩縫間）
    const crystalMat = stdMat(0x2dd4bf, 0.22, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 0.85 });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.35;
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.9, 0), crystalMat);
      cry.scale.set(0.62, 1.7, 0.62);
      const r = i % 2 === 0 ? 10.6 : 7.4;
      const y = i % 2 === 0 ? -4.4 : -7.6;
      cry.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      cry.rotation.set(Math.sin(a) * 0.45, a, Math.cos(a) * 0.45);
      this.islandGroup.add(cry);
      this.crystals.push(cry);
    }

    this.getGrassHeight = getGrassHeight;
    this.pasturePathStones = [];
    this.secondPasturePathStones = [];
    this.secondPasturePathGroup = null;

    // 自然雜草堆與野生花叢（多層寬葉扇形叢生＋葉墊底座＋多朵高低錯落花簇）
    this.swayingFlora = [];
    const grassBladeMatA = stdMat(0x4c9e5f, 0.86, 0.02);
    const grassBladeMatB = stdMat(0x64ba74, 0.86, 0.02);
    const grassCushionMat = stdMat(0x3f8a52, 0.9, 0.02);
    const flowerColors = [0xfef08a, 0xfda4af, 0xf8fafc, 0xd8b4fe];
    const flowerMats = flowerColors.map((col) => stdMat(col, 0.68, 0.02));
    const placedFlora = [];
    const allPathPts = [];

    const isClearForFlora = (x, z) => {
      const ang = Math.atan2(z, x);
      const r = Math.hypot(x, z);
      if (r < 0.8 || r > 15.0 * islandScale(ang)) return false;
      for (const p of flatPads) {
        if (Math.hypot((x - p.x) / (p.rx + 0.42), (z - p.z) / (p.rz + 0.42)) < 1.0) return false;
      }
      for (const [sx, sz] of allPathPts) {
        if (Math.hypot(x - sx, z - sz) < 0.98) return false;
      }
      for (const [fx, fz] of placedFlora) {
        if (Math.hypot(x - fx, z - fz) < 0.68) return false;
      }
      return true;
    };

    const bladeGeo = new THREE.ConeGeometry(0.068, 0.34, 4);
    bladeGeo.translate(0, 0.16, 0);
    const cushionGeo = new THREE.DodecahedronGeometry(0.15, 0);
    const blossomGeo = new THREE.DodecahedronGeometry(0.062, 0);

    for (let i = 0; i < 750 && placedFlora.length < 96; i++) {
      const rx = (Math.sin(i * 12.9898 + 1.7) * 43758.5453) % 1;
      const rz = (Math.sin(i * 78.233 + 3.1) * 19283.13) % 1;
      const fx = ((rx + 1) % 1 - 0.5) * 32.0;
      const fz = ((rz + 1) % 1 - 0.5) * 32.0;
      if (!isClearForFlora(fx, fz)) continue;

      placedFlora.push([fx, fz]);
      const fg = new THREE.Group();
      const baseY = getGrassHeight(fx, fz);
      fg.position.set(fx, baseY - 0.025, fz);
      const clumpScale = 0.88 + (i % 4) * 0.16;
      fg.scale.setScalar(clumpScale);

      // 1. 低矮葉墊底座（讓雜草堆有紮實根部與份量感）
      const cushion = new THREE.Mesh(cushionGeo, grassCushionMat);
      cushion.scale.set(1.45, 0.34, 1.35);
      cushion.position.y = 0.02;
      fg.add(cushion);

      // 2. 多層扇形雜草葉（外層低伏展開 + 內層挺立交錯，共 10~13 葉）
      const blades = 10 + (i % 4);
      for (let b = 0; b < blades; b++) {
        const ba = (b / blades) * Math.PI * 2 + (i * 0.37) + (b % 2) * 0.2;
        const isOuter = b % 2 === 0;
        const blade = new THREE.Mesh(bladeGeo, b % 3 === 0 ? grassBladeMatB : grassBladeMatA);
        const radOff = isOuter ? 0.09 : 0.035;
        const tilt = isOuter ? 0.52 + (b % 3) * 0.08 : 0.18 + (b % 3) * 0.06;
        blade.position.set(Math.cos(ba) * radOff, 0, Math.sin(ba) * radOff);
        blade.rotation.order = "YXZ";
        blade.rotation.y = -ba;
        blade.rotation.x = tilt;
        const hScale = isOuter ? 0.68 + (b % 3) * 0.14 : 0.92 + (b % 3) * 0.18;
        blade.scale.set(1.0 + (b % 2) * 0.25, hScale, 0.72);
        fg.add(blade);
      }

      // 3. 自然花叢（多朵高低錯落花朵簇擁在草堆中，而非單根花枝）
      if (i % 3 === 0) {
        const fMat = flowerMats[i % flowerMats.length];
        const fMatAlt = flowerMats[(i + 2) % flowerMats.length];
        const flowerCount = 4 + (i % 3);
        for (let s = 0; s < flowerCount; s++) {
          const fa = (s / flowerCount) * Math.PI * 2 + i * 0.7;
          const fr = 0.06 + (s % 2) * 0.08;
          const fh = 0.17 + (s % 3) * 0.065;
          const stem = new THREE.Mesh(bladeGeo, grassBladeMatA);
          stem.scale.set(0.42, fh / 0.32, 0.42);
          stem.position.set(Math.cos(fa) * fr, 0, Math.sin(fa) * fr);
          stem.rotation.z = Math.cos(fa) * 0.12;
          stem.rotation.x = Math.sin(fa) * 0.12;

          const bloom = new THREE.Mesh(blossomGeo, s % 3 === 0 ? fMatAlt : fMat);
          const bSize = 0.75 + (s % 3) * 0.22;
          bloom.scale.set(bSize * 1.15, bSize * 0.62, bSize * 1.15);
          bloom.position.set(Math.cos(fa) * (fr + 0.015), fh, Math.sin(fa) * (fr + 0.015));
          fg.add(stem, bloom);
        }
      }

      this.islandGroup.add(fg);
      this.swayingFlora.push({
        group: fg,
        phase: fx * 0.45 + fz * 0.35 + i * 0.2,
        amp: 0.075 + (i % 3) * 0.02
      });
    }

    // 裝飾低模松樹（非對稱自然樹叢，全部穩固落在島內草地上，建造模式可移動或砍除）
    this.pineTrees = [];
    const treeCoords = [
      [-10.5, -4.5, 0.95], [-10.5, 1.5, 0.88], [10.5, -3.2, 0.88], [10.5, 1.5, 0.72], [7.8, 11.4, 0.84]
    ];
    treeCoords.forEach(([x, z, s], idx) => {
      const t = this._makePineTree();
      t.position.set(x, 0, z);
      t.scale.setScalar(s);
      const treeHit = new THREE.Mesh(
        new THREE.CylinderGeometry(1.0, 1.0, 2.8, 8),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      treeHit.position.y = 1.4;
      t.add(treeHit);
      this.islandGroup.add(t);
      this.pineTrees.push({ id: `tree_${idx}`, label: `松樹 #${idx + 1}`, group: t, hitMesh: treeHit, defaultPos: { x, z, rot: 0 } });
    });

    // 岩壁發光青色魔晶（統一採用與岩體相同的八面體水晶樣式）
    [[-4.8, -1.9, 8.7, -0.35], [3.0, -2.05, 8.6, 0.3], [4.5, -2.35, 7.6, 0.55]].forEach(([rx, ry, rz, rotY], idx) => {
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(0.52, 0), crystalMat);
      cry.scale.set(0.62, 1.7, 0.62);
      cry.position.set(rx, ry, rz);
      cry.rotation.set(0.35, rotY, (idx % 2 === 0 ? 1 : -1) * 0.25);
      this.islandGroup.add(cry);
      this.crystals.push(cry);
    });

    // 蓬鬆立體雲海（奶油受光白＋淡藍陰影，環繞空島下方與遠景）
    const cloudTopMat = stdMat(0xfffaf0, 0.95);
    const cloudSubMat = stdMat(0xdfecfc, 0.95);
    for (let i = 0; i < 22; i++) {
      const cloud = new THREE.Group();
      const puffs = 4 + (i % 2);
      for (let k = 0; k < puffs; k++) {
        const puff = new THREE.Mesh(
          new THREE.DodecahedronGeometry(1.35 + (k % 3) * 0.42, 1),
          k === 0 ? cloudSubMat : cloudTopMat
        );
        puff.position.set((k - puffs * 0.5) * 1.15, (k % 2) * 0.32 - (k === 0 ? 0.35 : 0), ((k * 37) % 3 - 1) * 0.55);
        puff.scale.set(1.45, 0.62, 1.15);
        cloud.add(puff);
      }
      mergeStaticGroup(cloud);
      const angle = (i / 22) * Math.PI * 2;
      const dist = 15.2 + (i % 4) * 5.2;
      cloud.position.set(Math.cos(angle) * dist, -3.2 - (i % 3) * 1.35, Math.sin(angle) * dist);
      cloud.userData = { angle, dist, speed: 0.015 + (i % 3) * 0.008 };
      this.scene.add(cloud);
      this.clouds.push(cloud);
    }

    this.zoneHitMeshes = [];
    (this.pineTrees || []).forEach((tr) => {
      this._registerHit(tr.hitMesh, null, { buildId: tr.id });
    });
    this._buildTentZone();
    this._buildFarmZone();
    this._buildForestZone();
    this._buildPondZone();
    this._buildCampfireZone();
    this._buildAnimalZone();
    this._buildMerchantZone();
    this._buildAirshipDockZone();
    this._buildDistantIslands();
    this.applyCampLayout();
    this._buildFestivalScenery();
  }

  _buildDistantIslands() {
    this.distantIslands = [];
    this.distantSpinners = [];

    const makeBase = (grassCol, rockCol, cryCol, radius = 3.2, depth = 3.8, seed = 0.5) => {
      const g = new THREE.Group();
      const contour = (ang) =>
        1.0 +
        0.13 * Math.sin(ang * 2.0 + seed) +
        0.09 * Math.cos(ang * 3.0 - seed * 1.4) +
        0.05 * Math.sin(ang * 5.0 + seed * 0.7);

      const capGeo = new THREE.CylinderGeometry(radius, radius * 1.05, 0.42, 24, 2);
      const cp = capGeo.attributes.position;
      const cv = new THREE.Vector3();
      for (let i = 0; i < cp.count; i++) {
        cv.fromBufferAttribute(cp, i);
        if (Math.hypot(cv.x, cv.z) > 0.2) {
          const s = contour(Math.atan2(cv.z, cv.x));
          cv.x *= s;
          cv.z *= s;
        }
        cp.setXYZ(i, cv.x, cv.y, cv.z);
      }
      capGeo.computeVertexNormals();
      const cap = new THREE.Mesh(capGeo, stdMat(grassCol, 0.88, 0.04, { map: TEX.grass }));
      cap.position.y = -0.2;
      g.add(cap);

      const coneGeo = new THREE.ConeGeometry(radius * 0.98, depth, 24, 6);
      const rp = coneGeo.attributes.position;
      const rCols = new Float32Array(rp.count * 3);
      const rv = new THREE.Vector3();
      const topC = new THREE.Color(rockCol).lerp(new THREE.Color(0xb0becf), 0.35);
      const tipC = new THREE.Color(rockCol).lerp(new THREE.Color(0x7b8b9e), 0.35);
      const tmpC = new THREE.Color();
      for (let i = 0; i < rp.count; i++) {
        rv.fromBufferAttribute(rp, i);
        const ang = Math.atan2(rv.z, rv.x);
        const hNorm = THREE.MathUtils.clamp((rv.y + depth * 0.5) / depth, 0, 1);
        const ridge = 1.0 + Math.sin(ang * 4.0 + hNorm * 3.5 + seed) * 0.09 * (1 - hNorm * 0.4);
        const cScale = contour(ang);
        rv.x *= cScale * ridge;
        rv.z *= cScale * ridge;
        rp.setXYZ(i, rv.x, rv.y, rv.z);
        tmpC.copy(tipC).lerp(topC, hNorm);
        rCols[i * 3] = tmpC.r;
        rCols[i * 3 + 1] = tmpC.g;
        rCols[i * 3 + 2] = tmpC.b;
      }
      coneGeo.setAttribute("color", new THREE.BufferAttribute(rCols, 3));
      coneGeo.computeVertexNormals();
      const cone = new THREE.Mesh(coneGeo, stdMat(0xffffff, 0.92, 0.04, { map: TEX.rock, vertexColors: true, emissive: 0x3b4a5e, emissiveIntensity: 0.28 }));
      cone.rotation.x = Math.PI;
      cone.position.y = -0.38 - depth * 0.5;
      g.add(cone);

      const cryMat = stdMat(cryCol, 0.22, 0.25, { emissive: cryCol, emissiveIntensity: 1.05 });
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + seed;
        const c = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), cryMat);
        c.scale.set(0.58, 1.55, 0.58);
        c.rotation.z = (i % 2 === 0 ? 0.25 : -0.25);
        c.position.set(Math.cos(a) * radius * 0.65, -1.35 - (i % 2) * 0.35, Math.sin(a) * radius * 0.65);
        g.add(c);
      }

      // 環繞空島底部的懸浮碎岩小衛星
      const shardMat = stdMat(rockCol, 0.92, 0.04, { map: TEX.rock });
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + seed + 0.9;
        const shard = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + (i % 2) * 0.12, 0), shardMat);
        shard.scale.set(1.1, 0.75, 0.95);
        shard.position.set(Math.cos(a) * (radius + 0.85), -0.9 - i * 0.45, Math.sin(a) * (radius + 0.85));
        g.add(shard);
      }
      return g;
    };

    // 2F 西島《拉密石陣》：木屋平台＋暖光窗戶＋小樹＋符文石陣法球
    const island2F = makeBase(0x34704c, 0x475569, 0x2dd4bf, 3.2, 3.8, 0.4);
    const cabinDeck = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.12, 1.45), stdMat(0x8d5b32, 0.88, 0.04, { map: TEX.wood }));
    cabinDeck.position.set(-0.55, 0.06, -0.25);
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.88, 1.05), stdMat(0x9b6d43, 0.85, 0.04, { map: TEX.wood }));
    cabin.position.set(-0.55, 0.52, -0.25);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.12, 0.78, 4), stdMat(0x334155, 0.82));
    roof.rotation.y = Math.PI / 4;
    roof.position.set(-0.55, 1.32, -0.25);
    const winMat = stdMat(0xfef08a, 0.2, 0.1, { emissive: 0xfbbf24, emissiveIntensity: 1.3 });
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.3, 0.06), winMat);
    win.position.set(-0.55, 0.56, 0.28);
    island2F.add(cabinDeck, cabin, roof, win);

    const miniTreeA = this._makePineTree();
    miniTreeA.scale.setScalar(0.46);
    miniTreeA.position.set(-1.65, 0.0, 0.85);
    const miniTreeB = this._makePineTree();
    miniTreeB.scale.setScalar(0.36);
    miniTreeB.position.set(0.35, 0.0, -1.35);
    island2F.add(miniTreeA, miniTreeB);

    const runeGroup = new THREE.Group();
    runeGroup.position.set(1.05, 0.0, 0.55);
    const runeOrb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.34, 0),
      stdMat(0x38bdf8, 0.2, 0.25, { emissive: 0x2dd4bf, emissiveIntensity: 1.35 })
    );
    runeOrb.position.y = 0.82;
    const runeRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.035, 6, 18),
      stdMat(0x2dd4bf, 0.2, 0.3, { emissive: 0x2dd4bf, emissiveIntensity: 0.9 })
    );
    runeRing.rotation.x = Math.PI / 2;
    runeRing.position.y = 0.82;
    runeGroup.add(runeOrb, runeRing);
    this.distantSpinners.push({ mesh: runeOrb, speed: 0.9 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const stone = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.48 + (i % 2) * 0.16, 0.16), stdMat(0x64748b, 0.9));
      stone.position.set(Math.cos(a) * 0.85, 0.24, Math.sin(a) * 0.85);
      stone.rotation.y = -a;
      runeGroup.add(stone);
    }
    island2F.add(runeGroup);
    island2F.position.set(6.2, 2.2, -34.0);
    island2F.userData = { baseY: 2.2, phase: 0.3 };
    this.islandGroup.add(island2F);
    this.distantIslands.push(island2F);

    // 3F 東島《龍門競技》：階梯石台＋雙層赤金牌樓＋掛燈＋懸浮金龍珠
    const island3F = makeBase(0x58363c, 0x3b333a, 0xf97316, 3.4, 4.1, 1.8);
    const stepMat = stdMat(0x475569, 0.88, 0.05);
    const step1 = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.18, 1.9), stepMat);
    step1.position.set(0, 0.09, 0);
    const step2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.16, 1.35), stepMat);
    step2.position.set(0, 0.26, 0);
    island3F.add(step1, step2);

    const pillarMat = stdMat(0xb91c1c, 0.6, 0.18);
    const goldMat = stdMat(0xfbbf24, 0.28, 0.65, { emissive: 0xd97706, emissiveIntensity: 0.65 });
    for (const sx of [-0.95, 0.95]) {
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.26, 8), stepMat);
      plinth.position.set(sx, 0.45, 0);
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.26, 2.25, 10), pillarMat);
      pil.position.set(sx, 1.55, 0);
      const top = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
      top.position.set(sx, 2.82, 0);
      const lantern = new THREE.Mesh(
        new THREE.SphereGeometry(0.14, 8, 8),
        stdMat(0xfef08a, 0.2, 0.1, { emissive: 0xf97316, emissiveIntensity: 1.4 })
      );
      lantern.position.set(sx * 0.65, 1.82, 0.22);
      island3F.add(plinth, pil, top, lantern);
    }
    const lintelLow = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.2, 0.38), pillarMat);
    lintelLow.position.set(0, 2.15, 0);
    const lintelTop = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.22, 0.48), goldMat);
    lintelTop.position.set(0, 2.52, 0);
    const pearl = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 1), goldMat);
    pearl.position.set(0, 1.48, 0);
    this.distantSpinners.push({ mesh: pearl, speed: 1.1 });
    island3F.add(lintelLow, lintelTop, pearl);

    island3F.position.set(11.8, 0.0, -24.0);
    island3F.rotation.y = -0.35;
    island3F.userData = { baseY: 0.0, phase: 1.9 };
    this.islandGroup.add(island3F);
    this.distantIslands.push(island3F);

    // 4F 高空《迷霧鬼島》：方尖碑符文陣＋紫青傳送法陣＋柔和大氣薄霧
    const island4F = makeBase(0x2e3b4e, 0x27303f, 0xa855f7, 3.6, 4.5, 3.1);
    const monoMat = stdMat(0x3f4c60, 0.88, 0.08);
    const runeBandMat = stdMat(0xc084fc, 0.2, 0.2, { emissive: 0xa855f7, emissiveIntensity: 1.3 });
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.35;
      const ox = Math.cos(a) * 1.45;
      const oz = Math.sin(a) * 1.45;
      const h = 1.7 + (i % 2) * 0.45;
      const mono = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.28, h, 4), monoMat);
      mono.position.set(ox, h * 0.5, oz);
      mono.rotation.y = a + Math.PI / 4;
      mono.rotation.z = (i % 2 === 0 ? 0.06 : -0.06);
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.32), runeBandMat);
      band.position.set(ox, h * 0.58, oz);
      band.rotation.y = a;
      island4F.add(mono, band);
    }
    const portalRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.75, 0.06, 8, 22),
      stdMat(0xa855f7, 0.2, 0.25, { emissive: 0xc084fc, emissiveIntensity: 1.3 })
    );
    portalRing.position.set(0, 1.15, 0);
    this.distantSpinners.push({ mesh: portalRing, speed: 0.7 });
    island4F.add(portalRing);

    const mistMat = stdMat(0xcbd5e1, 0.95, 0, { transparent: true, opacity: 0.24, depthWrite: false });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const mist = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1, 1), mistMat);
      mist.scale.set(1.85, 0.32, 1.45);
      mist.position.set(Math.cos(a) * 2.25, 0.1 + (i % 2) * 0.22, Math.sin(a) * 2.25);
      island4F.add(mist);
    }
    island4F.position.set(13.5, 2.6, -46.0);
    island4F.userData = { baseY: 2.6, phase: 3.4 };
    this.islandGroup.add(island4F);
    this.distantIslands.push(island4F);

    const spinnerSet = new Set((this.distantSpinners || []).map((s) => s.mesh));
    this.distantIslands.forEach((isl) => mergeStaticGroup(isl, { excludeSet: spinnerSet }));
  }

  _makePineTree() {
    const festId = this.activeFestival ? this.activeFestival.id : null;
    const g = new THREE.Group();
    const barkMat = stdMat(0x7c4828, 0.92, 0.04, { map: TEX.bark });

    // 1. 抓地樹根 + 筆直高聳松樹主幹
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.25;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.11, 0.34, 7), barkMat);
      root.position.set(Math.cos(a) * 0.15, 0.09, Math.sin(a) * 0.15);
      root.rotation.z = -Math.cos(a) * 0.65;
      root.rotation.x = Math.sin(a) * 0.65;
      g.add(root);
    }
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.22, 2.48, 10), barkMat);
    trunk.position.y = 1.24;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    g.add(trunk);

    // 2. 五層輪生松枝（由下而上漸短）
    const boughTips = [];
    const upVec = new THREE.Vector3(0, 1, 0);
    const tiers = [
      { y: 0.84, count: 6, len: 0.92, droop: -0.14, r: 0.042 },
      { y: 1.2, count: 6, len: 0.76, droop: -0.06, r: 0.036 },
      { y: 1.54, count: 5, len: 0.58, droop: 0.06, r: 0.03 },
      { y: 1.86, count: 5, len: 0.42, droop: 0.16, r: 0.025 },
      { y: 2.16, count: 4, len: 0.26, droop: 0.28, r: 0.02 }
    ];
    tiers.forEach((tier, ti) => {
      for (let i = 0; i < tier.count; i++) {
        const ang = (i / tier.count) * Math.PI * 2 + ti * 0.52;
        const dir = new THREE.Vector3(Math.cos(ang), tier.droop, Math.sin(ang)).normalize();
        const start = new THREE.Vector3(0, tier.y, 0);
        const end = start.clone().addScaledVector(dir, tier.len);
        const br = new THREE.Mesh(new THREE.CylinderGeometry(tier.r * 0.45, tier.r, tier.len, 6), barkMat);
        br.position.copy(start).lerp(end, 0.5);
        br.quaternion.setFromUnitVectors(upVec, dir);
        br.castShadow = true;
        g.add(br);
        boughTips.push({ pos: start.clone().lerp(end, 0.55), tier: ti });
        boughTips.push({ pos: end, tier: ti });
      }
    });
    boughTips.push({ pos: new THREE.Vector3(0, 2.44, 0), tier: 4 });

    // 3. InstancedMesh 細緻松針簇（非大圓錐一坨）
    const needles = [];
    let seed = 211;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    boughTips.forEach(({ pos, tier }) => {
      const countHere = tier >= 4 ? 7 : 5;
      for (let k = 0; k < countHere; k++) {
        const a = rand() * Math.PI * 2;
        const rad = 0.04 + rand() * (0.24 - tier * 0.025);
        const dy = (rand() - 0.45) * 0.14;
        const sc = 0.095 + rand() * 0.068;
        needles.push({
          x: pos.x + Math.cos(a) * rad,
          y: pos.y + dy,
          z: pos.z + Math.sin(a) * rad,
          sc,
          rx: (rand() - 0.5) * 0.8,
          ry: rand() * Math.PI * 2,
          rz: (rand() - 0.5) * 0.8
        });
      }
    });

    const needleGeo = new THREE.ConeGeometry(0.85, 1.9, 5);
    const needleMat = stdMat(0xffffff, 0.84, 0.03);
    const inst = new THREE.InstancedMesh(needleGeo, needleMat, needles.length);
    inst.castShadow = true;
    inst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const lowC = new THREE.Color(
      festId === "halloween" ? 0x3b1d52 : festId === "christmas" ? 0x16422e : 0x1b4332
    );
    const midC = new THREE.Color(
      festId === "halloween" ? 0x9a3412 : festId === "christmas" ? 0x226846 : 0x2d6a4f
    );
    const highC = new THREE.Color(
      festId === "halloween" ? 0xea580c : festId === "christmas" ? 0x3a8f63 : 0x52b788
    );
    const snowC = new THREE.Color(0xf1f5f9);
    const tmpC = new THREE.Color();

    needles.forEach((nd, idx) => {
      dummy.position.set(nd.x, nd.y, nd.z);
      dummy.rotation.set(nd.rx, nd.ry, nd.rz);
      dummy.scale.set(nd.sc * 1.2, nd.sc * 0.9, nd.sc * 1.2);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);

      const hNorm = THREE.MathUtils.clamp((nd.y - 0.72) / 1.8, 0, 1);
      if (hNorm < 0.5) tmpC.lerpColors(lowC, midC, hNorm * 2);
      else tmpC.lerpColors(midC, highC, (hNorm - 0.5) * 2);
      if (festId === "christmas" && hNorm > 0.68) {
        tmpC.lerp(snowC, ((hNorm - 0.68) / 0.32) * 0.72);
      }
      inst.setColorAt(idx, tmpC);
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    g.add(inst);

    if (festId === "christmas") {
      // 松樹枝葉局部積雪（改用低面數 Octahedron，面數減少 88% 且維持低多邊形俐落積雪感）
      const snowPuffs = needles.filter((_, idx) => {
        const hNorm = THREE.MathUtils.clamp((needles[idx].y - 0.72) / 1.8, 0, 1);
        return hNorm > 0.36 && (idx % 3 === 0 || hNorm > 0.75);
      });
      if (snowPuffs.length) {
        const snowCapGeo = new THREE.OctahedronGeometry(1, 0);
        const snowCapMat = stdMat(0xf8fafc, 0.88, 0.02);
        const snowInst = new THREE.InstancedMesh(snowCapGeo, snowCapMat, snowPuffs.length);
        snowInst.receiveShadow = true;
        snowPuffs.forEach((nd, si) => {
          dummy.position.set(nd.x, nd.y + nd.sc * 0.28, nd.z);
          dummy.rotation.set(nd.rx * 0.35, nd.ry, nd.rz * 0.35);
          dummy.scale.set(nd.sc * 1.22, nd.sc * 0.32, nd.sc * 1.22);
          dummy.updateMatrix();
          snowInst.setMatrixAt(si, dummy.matrix);
        });
        snowInst.instanceMatrix.needsUpdate = true;
        g.add(snowInst);
      }

      const star = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.22, 0),
        new THREE.MeshBasicMaterial({ color: 0xfef08a })
      );
      star.position.y = 2.66;
      star.scale.set(1, 1.2, 0.5);
      g.add(star);

      const orbColors = [0xff5c5c, 0xfde047, 0x38bdf8, 0xf472b6];
      for (let k = 0; k < 8; k++) {
        const hNorm = 0.22 + (k / 7) * 0.56;
        const ang = k * 2.35;
        const rad = (1.05 - hNorm * 0.75);
        const y = 0.88 + hNorm * 1.35;
        const col = orbColors[k % orbColors.length];
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.09, 0),
          new THREE.MeshBasicMaterial({ color: col })
        );
        orb.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
        g.add(orb);
      }
    } else if (festId === "lunar_new_year") {
      const lanMat = new THREE.MeshStandardMaterial({
        color: 0xdc2626,
        emissive: 0xef4444,
        emissiveIntensity: 0.7,
        roughness: 0.35
      });
      for (let k = 0; k < 4; k++) {
        const hNorm = 0.28 + (k % 2) * 0.22;
        const ang = k * (Math.PI * 0.5) + 0.4;
        const rad = 1.0 - hNorm * 0.65;
        const y = 0.92 + hNorm * 1.2;
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), lanMat);
        lan.scale.set(1, 1.25, 1);
        lan.position.set(Math.cos(ang) * rad, y, Math.sin(ang) * rad);
        g.add(lan);
      }
    }

    return mergeStaticGroup(g);
  }

  _makeOakTree() {
    const g = new THREE.Group();
    const barkMat = stdMat(0x6b3e21, 0.92, 0.04, { map: TEX.bark });

    // 1. 粗壯抓地樹根 + 寬厚老橡樹主幹
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.3;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.44, 7), barkMat);
      root.position.set(Math.cos(a) * 0.2, 0.13, Math.sin(a) * 0.2);
      root.rotation.z = -Math.cos(a) * 0.58;
      root.rotation.x = Math.sin(a) * 0.58;
      root.castShadow = true;
      g.add(root);
    }
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.32, 1.15, 10), barkMat);
    trunk.position.y = 0.58;
    trunk.castShadow = true;
    trunk.receiveShadow = true;
    g.add(trunk);

    // 2. 五向粗枝幹再分細枝，枝葉間透出自然空隙
    const branchTips = [];
    const forkOrigin = new THREE.Vector3(0, 1.08, 0);
    const upVec = new THREE.Vector3(0, 1, 0);
    const primarySpecs = [
      { dir: new THREE.Vector3(-0.98, 0.62, 0.3), len: 0.96, r: 0.095 },
      { dir: new THREE.Vector3(0.96, 0.66, -0.26), len: 0.98, r: 0.095 },
      { dir: new THREE.Vector3(0.22, 0.68, 0.95), len: 0.92, r: 0.09 },
      { dir: new THREE.Vector3(-0.26, 0.7, -0.94), len: 0.92, r: 0.09 },
      { dir: new THREE.Vector3(0.04, 1.0, 0.04), len: 0.78, r: 0.085 }
    ];

    primarySpecs.forEach((sp, bi) => {
      const dirN = sp.dir.clone().normalize();
      const endPt = forkOrigin.clone().addScaledVector(dirN, sp.len);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.55, sp.r, sp.len, 7), barkMat);
      br.position.copy(forkOrigin).lerp(endPt, 0.5);
      br.quaternion.setFromUnitVectors(upVec, dirN);
      br.castShadow = true;
      g.add(br);
      branchTips.push(endPt);

      for (let ti = 0; ti < 3; ti++) {
        const startPt = forkOrigin.clone().lerp(endPt, 0.52 + ti * 0.22);
        const ang = bi * 2.1 + ti * 2.09;
        const twigDir = new THREE.Vector3(
          dirN.x * 0.72 + Math.cos(ang) * 0.55,
          0.24 + (ti === 1 ? 0.34 : 0.1),
          dirN.z * 0.72 + Math.sin(ang) * 0.55
        ).normalize();
        const twigLen = 0.4 + (ti % 2) * 0.12;
        const twigEnd = startPt.clone().addScaledVector(twigDir, twigLen);
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.042, twigLen, 6), barkMat);
        twig.position.copy(startPt).lerp(twigEnd, 0.5);
        twig.quaternion.setFromUnitVectors(upVec, twigDir);
        twig.castShadow = true;
        g.add(twig);
        branchTips.push(twigEnd);
        branchTips.push(startPt.clone().lerp(twigEnd, 0.55));
      }
    });

    // 3. InstancedMesh 細緻橡樹葉簇（非大圓球一坨坨）
    const leaves = [];
    let seed = 313;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    branchTips.forEach((tip) => {
      for (let k = 0; k < 14; k++) {
        const a = rand() * Math.PI * 2;
        const rad = 0.05 + Math.pow(rand(), 0.75) * 0.34;
        const dy = (rand() - 0.38) * 0.24;
        const sc = 0.08 + rand() * 0.07;
        leaves.push({
          x: tip.x + Math.cos(a) * rad,
          y: tip.y + dy,
          z: tip.z + Math.sin(a) * rad,
          sc,
          rx: rand() * Math.PI,
          ry: rand() * Math.PI
        });
      }
    });

    const leafGeo = new THREE.DodecahedronGeometry(1, 0);
    const leafMat = stdMat(0xffffff, 0.84, 0.03);
    const inst = new THREE.InstancedMesh(leafGeo, leafMat, leaves.length);
    inst.castShadow = true;
    inst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const colDark = new THREE.Color(0x245832);
    const colMid = new THREE.Color(0x3f8f4e);
    const colTip = new THREE.Color(0x74c668);
    const tmpCol = new THREE.Color();

    const festId = this.activeFestival ? this.activeFestival.id : null;
    const colSnow = new THREE.Color(0xf1f5f9);
    const oakSnowSpots = [];

    leaves.forEach((lf, idx) => {
      dummy.position.set(lf.x, lf.y, lf.z);
      dummy.rotation.set(lf.rx, lf.ry, 0);
      dummy.scale.set(lf.sc * 1.2, lf.sc * 0.85, lf.sc * 1.2);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);

      const hNorm = THREE.MathUtils.clamp((lf.y - 1.15) / 1.1, 0, 1);
      const rNorm = THREE.MathUtils.clamp(Math.hypot(lf.x, lf.z) / 1.4, 0, 1);
      const t = THREE.MathUtils.clamp(hNorm * 0.65 + rNorm * 0.35, 0, 1);
      if (t < 0.5) tmpCol.lerpColors(colDark, colMid, t * 2);
      else tmpCol.lerpColors(colMid, colTip, (t - 0.5) * 2);
      if (festId === "christmas" && hNorm > 0.52) {
        tmpCol.lerp(colSnow, ((hNorm - 0.52) / 0.48) * 0.58);
        if (idx % 3 === 0 || hNorm > 0.82) oakSnowSpots.push(lf);
      }
      inst.setColorAt(idx, tmpCol);
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    g.add(inst);

    if (festId === "christmas" && oakSnowSpots.length) {
      const snowGeo = new THREE.SphereGeometry(1, 7, 5);
      const snowMat = stdMat(0xf8fafc, 0.88, 0.02);
      const snowInst = new THREE.InstancedMesh(snowGeo, snowMat, oakSnowSpots.length);
      snowInst.receiveShadow = true;
      oakSnowSpots.forEach((lf, si) => {
        dummy.position.set(lf.x, lf.y + lf.sc * 0.32, lf.z);
        dummy.rotation.set(lf.rx * 0.25, lf.ry, 0);
        dummy.scale.set(lf.sc * 1.16, lf.sc * 0.24, lf.sc * 1.16);
        dummy.updateMatrix();
        snowInst.setMatrixAt(si, dummy.matrix);
      });
      snowInst.instanceMatrix.needsUpdate = true;
      g.add(snowInst);
    }

    return mergeStaticGroup(g);
  }

  _makeSakuraTree() {
    const g = new THREE.Group();
    const barkMat = stdMat(0x3f2422, 0.9, 0.05, { map: TEX.bark });

    // 1. 優雅曲折主幹 + 根部抓地
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.36, 7), barkMat);
      root.position.set(Math.cos(a) * 0.16, 0.1, Math.sin(a) * 0.16);
      root.rotation.z = -Math.cos(a) * 0.65;
      root.rotation.x = Math.sin(a) * 0.65;
      g.add(root);
    }
    const trunkLow = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.23, 0.78, 10), barkMat);
    trunkLow.position.set(-0.04, 0.38, 0); trunkLow.rotation.z = -0.14;
    trunkLow.castShadow = true;
    const trunkHigh = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.72, 10), barkMat);
    trunkHigh.position.set(0.06, 0.98, 0.03); trunkHigh.rotation.z = 0.2; trunkHigh.rotation.x = 0.06;
    trunkHigh.castShadow = true;
    g.add(trunkLow, trunkHigh);

    // 2. 多層次分叉樹枝（主枝 → 細枝），花叢間可透見真實枝枒
    const branchTips = [];
    const primarySpecs = [
      { dir: new THREE.Vector3(-0.95, 0.58, 0.36), len: 1.08, r: 0.075 },
      { dir: new THREE.Vector3(1.02, 0.65, -0.26), len: 1.12, r: 0.075 },
      { dir: new THREE.Vector3(0.24, 0.68, 0.96), len: 1.02, r: 0.07 },
      { dir: new THREE.Vector3(-0.3, 0.72, -0.92), len: 1.02, r: 0.07 },
      { dir: new THREE.Vector3(0.08, 0.98, 0.08), len: 0.78, r: 0.065 }
    ];
    const forkOrigin = new THREE.Vector3(0.12, 1.24, 0.05);
    const upVec = new THREE.Vector3(0, 1, 0);

    primarySpecs.forEach((sp, bi) => {
      const dirN = sp.dir.clone().normalize();
      const endPt = forkOrigin.clone().addScaledVector(dirN, sp.len);
      const midPt = forkOrigin.clone().lerp(endPt, 0.5);
      const br = new THREE.Mesh(new THREE.CylinderGeometry(sp.r * 0.55, sp.r, sp.len, 7), barkMat);
      br.position.copy(midPt);
      br.quaternion.setFromUnitVectors(upVec, dirN);
      br.castShadow = true;
      g.add(br);
      branchTips.push(endPt);

      // 每條主枝再分出 3 條細枝
      for (let ti = 0; ti < 3; ti++) {
        const startPt = forkOrigin.clone().lerp(endPt, 0.55 + ti * 0.2);
        const ang = bi * 2.1 + ti * 2.09;
        const twigDir = new THREE.Vector3(
          dirN.x * 0.7 + Math.cos(ang) * 0.55,
          0.25 + (ti === 1 ? 0.32 : 0.08),
          dirN.z * 0.7 + Math.sin(ang) * 0.55
        ).normalize();
        const twigLen = 0.42 + (ti % 2) * 0.14;
        const twigEnd = startPt.clone().addScaledVector(twigDir, twigLen);
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.032, twigLen, 6), barkMat);
        twig.position.copy(startPt).lerp(twigEnd, 0.5);
        twig.quaternion.setFromUnitVectors(upVec, twigDir);
        twig.castShadow = true;
        g.add(twig);
        branchTips.push(twigEnd);
        branchTips.push(startPt.clone().lerp(twigEnd, 0.55));
      }
    });

    // 3. 用 InstancedMesh 生成細緻分散的櫻花小花簇（非大圓球一坨坨）
    const florets = [];
    let seed = 137;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    branchTips.forEach((tip) => {
      const countHere = 14;
      for (let k = 0; k < countHere; k++) {
        const a = rand() * Math.PI * 2;
        const rad = 0.06 + Math.pow(rand(), 0.75) * 0.34;
        const dy = (rand() - 0.38) * 0.24;
        const fx = tip.x + Math.cos(a) * rad;
        const fy = tip.y + dy;
        const fz = tip.z + Math.sin(a) * rad;
        const sc = 0.075 + rand() * 0.075;
        florets.push({ x: fx, y: fy, z: fz, sc, rx: rand() * Math.PI, ry: rand() * Math.PI });
      }
    });
    // 外側輕柔垂枝花串
    for (let w = 0; w < 6; w++) {
      const tip = branchTips[w * 3] || branchTips[0];
      for (let d = 1; d <= 4; d++) {
        florets.push({
          x: tip.x * 1.06 + (rand() - 0.5) * 0.08,
          y: tip.y - d * 0.11,
          z: tip.z * 1.06 + (rand() - 0.5) * 0.08,
          sc: 0.085 - d * 0.01,
          rx: rand() * Math.PI,
          ry: rand() * Math.PI
        });
      }
    }

    const blossomGeo = new THREE.DodecahedronGeometry(1, 0);
    const blossomMat = stdMat(0xffffff, 0.72, 0.02);
    const inst = new THREE.InstancedMesh(blossomGeo, blossomMat, florets.length);
    inst.castShadow = true;
    inst.receiveShadow = true;

    const dummy = new THREE.Object3D();
    const colDeep = new THREE.Color(0xf472b6);
    const colMid = new THREE.Color(0xf9a8d4);
    const colTip = new THREE.Color(0xfff1f7);
    const tmpCol = new THREE.Color();

    const festId = this.activeFestival ? this.activeFestival.id : null;
    const colSnow = new THREE.Color(0xfffafa);
    const sakuraSnowSpots = [];

    florets.forEach((fl, idx) => {
      dummy.position.set(fl.x, fl.y, fl.z);
      dummy.rotation.set(fl.rx, fl.ry, 0);
      dummy.scale.set(fl.sc * 1.25, fl.sc * 0.78, fl.sc * 1.25);
      dummy.updateMatrix();
      inst.setMatrixAt(idx, dummy.matrix);

      // 依高度與外擴距離做自然漸層（內深粉 → 中柔粉 → 外頂粉白）
      const hNorm = THREE.MathUtils.clamp((fl.y - 1.25) / 1.05, 0, 1);
      const rNorm = THREE.MathUtils.clamp(Math.hypot(fl.x, fl.z) / 1.45, 0, 1);
      const t = THREE.MathUtils.clamp(hNorm * 0.65 + rNorm * 0.35, 0, 1);
      if (t < 0.5) tmpCol.lerpColors(colDeep, colMid, t * 2);
      else tmpCol.lerpColors(colMid, colTip, (t - 0.5) * 2);
      if (festId === "christmas" && hNorm > 0.58) {
        tmpCol.lerp(colSnow, ((hNorm - 0.58) / 0.42) * 0.55);
        if (idx % 3 === 0 || hNorm > 0.84) sakuraSnowSpots.push(fl);
      }
      inst.setColorAt(idx, tmpCol);
    });
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    g.add(inst);

    if (festId === "christmas" && sakuraSnowSpots.length) {
      const snowGeo = new THREE.SphereGeometry(1, 7, 5);
      const snowMat = stdMat(0xf8fafc, 0.88, 0.02);
      const snowInst = new THREE.InstancedMesh(snowGeo, snowMat, sakuraSnowSpots.length);
      snowInst.receiveShadow = true;
      sakuraSnowSpots.forEach((fl, si) => {
        dummy.position.set(fl.x, fl.y + fl.sc * 0.26, fl.z);
        dummy.rotation.set(fl.rx * 0.25, fl.ry, 0);
        dummy.scale.set(fl.sc * 1.12, fl.sc * 0.22, fl.sc * 1.12);
        dummy.updateMatrix();
        snowInst.setMatrixAt(si, dummy.matrix);
      });
      snowInst.instanceMatrix.needsUpdate = true;
      g.add(snowInst);
    }

    // 4. 樹下飄落櫻花瓣點綴
    const petalGeo = new THREE.CircleGeometry(0.065, 6);
    petalGeo.rotateX(-Math.PI / 2);
    const petalMatA = stdMat(0xfbcfe8, 0.72, 0.02);
    const petalMatB = stdMat(0xfff1f7, 0.72, 0.02);
    [
      [-0.55, 0.03, 0.45], [0.62, 0.03, 0.38], [-0.38, 0.03, -0.58],
      [0.44, 0.03, -0.52], [0.12, 0.03, 0.74], [-0.78, 0.03, -0.14],
      [0.82, 0.03, -0.08], [-0.18, 0.03, 0.52]
    ].forEach(([px, py, pz], i) => {
      const p = new THREE.Mesh(petalGeo, i % 2 === 0 ? petalMatA : petalMatB);
      p.position.set(px, py, pz);
      g.add(p);
    });

    return mergeStaticGroup(g);
  }

  _makeTreeById(treeId) {
    if (treeId === "oak") return this._makeOakTree();
    if (treeId === "sakura") return this._makeSakuraTree();
    return this._makePineTree();
  }

  _buildFestivalScenery() {
    if (!this.activeFestival) return;
    if (this.festivalPoints) {
      this.scene.remove(this.festivalPoints);
      if (this.festivalPoints.geometry) this.festivalPoints.geometry.dispose();
      if (this.festivalPoints.material) this.festivalPoints.material.dispose();
      this.festivalPoints = null;
    }
    const festId = this.activeFestival.id;
    const fg = new THREE.Group();
    this.festivalGroup = fg;
    this.islandGroup.add(fg);

    const specs = this.getBuildSpecs();
    const dockMeta = this.airshipDockMeta || { x: -7.1, z: -12.1 };
    const occupiedPads = [
      ...this.getBuildLayoutOccupiedPads(),
      { x: dockMeta.x, z: dockMeta.z, rx: 2.9, rz: 2.5 }
    ];
    const isSpotClear = (x, z) => {
      if (Math.hypot(x, z) > 13.0) return false;
      for (const p of occupiedPads) {
        if (Math.hypot((x - p.x) / p.rx, (z - p.z) / p.rz) < 0.92) return false;
      }
      return true;
    };

    // 依設施目前實際位置與旋轉角度放置節慶裝飾，玩家移動或旋轉設施時節慶裝飾會跟著移動
    const placeRelTo = (sp, lx, lz, obj, localRotY = 0) => {
      if (!sp || !sp.group || !sp.visible()) return false;
      const rot = sp.group.rotation.y || 0;
      const wx = sp.group.position.x + lx * Math.cos(rot) + lz * Math.sin(rot);
      const wz = sp.group.position.z - lx * Math.sin(rot) + lz * Math.cos(rot);
      const ang = Math.atan2(wz, wx);
      const scale = this._islandScaleFn ? this._islandScaleFn(ang) : 1.0;
      if (Math.hypot(wx, wz) > 13.6 * scale) return false;
      const wy = this.getGrassHeight ? this.getGrassHeight(wx, wz) : 0;
      obj.position.set(wx, wy, wz);
      obj.rotation.y = rot + localRotY;
      fg.add(obj);
      return true;
    };

    const placeOnGround = (x, z, obj, rotY = 0) => {
      if (!isSpotClear(x, z)) return false;
      const wy = this.getGrassHeight ? this.getGrassHeight(x, z) : 0;
      obj.position.set(x, wy, z);
      obj.rotation.y = rotY;
      fg.add(obj);
      return true;
    };

    if (festId === "christmas") {
      // 1. 飄雪粒子
      const count = 240;
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 32;
        pos[i * 3 + 1] = -2 + Math.random() * 18;
        pos[i * 3 + 2] = -18 + Math.random() * 30;
        speeds[i] = 1.1 + Math.random() * 1.4;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.28, transparent: true, opacity: 0.9, depthWrite: false });
      this.festivalPoints = new THREE.Points(geo, mat);
      this.festivalPoints.userData = { mode: "fall", speeds, count };
      this.scene.add(this.festivalPoints);

      // 2. 精緻雪人（三層雪球＋煤球眼嘴鈕扣＋樹枝雙手＋雙尾紅圍巾＋禮帽冬青葉）
      const makeSnowman = (sc = 1) => {
        const sm = new THREE.Group();
        const snowMat = stdMat(0xf8fafc, 0.85, 0.02);
        const coalMat = stdMat(0x0f172a, 0.6);
        const redMat = stdMat(0xdc2626, 0.65);
        const twigMat = stdMat(0x5c3a21, 0.9);

        const base = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), snowMat);
        base.position.y = 0.34; base.castShadow = true;
        const torso = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), snowMat);
        torso.position.y = 0.8; torso.castShadow = true;
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), snowMat);
        head.position.y = 1.22; head.castShadow = true;

        // 煤球五官與鈕扣
        [-0.08, 0.08].forEach((ex) => {
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), coalMat);
          eye.position.set(ex, 1.26, 0.21);
          sm.add(eye);
        });
        [0.9, 0.78, 0.66].forEach((by) => {
          const btn = new THREE.Mesh(new THREE.SphereGeometry(0.03, 6, 6), coalMat);
          btn.position.set(0, by, 0.3);
          sm.add(btn);
        });
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.2, 8), stdMat(0xf97316, 0.55));
        nose.rotation.x = Math.PI * 0.5; nose.position.set(0, 1.21, 0.28);

        // 圍巾＋垂墜兩端
        const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.055, 8, 16), redMat);
        scarf.rotation.x = Math.PI * 0.5; scarf.position.y = 1.03;
        const tail1 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.04), redMat);
        tail1.position.set(0.11, 0.9, 0.22); tail1.rotation.z = -0.18;
        const tail2 = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.2, 0.04), redMat);
        tail2.position.set(0.17, 0.92, 0.19); tail2.rotation.z = -0.32;

        // 樹枝雙臂＋分叉手指
        [-1, 1].forEach((side) => {
          const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.44, 6), twigMat);
          arm.position.set(side * 0.4, 0.88, 0.04);
          arm.rotation.z = side * 0.95;
          const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.14, 5), twigMat);
          finger.position.set(side * 0.56, 0.98, 0.04);
          finger.rotation.z = side * 0.35;
          sm.add(arm, finger);
        });

        // 黑色高禮帽＋紅緞帶＋冬青果
        const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.035, 14), coalMat);
        brim.position.y = 1.42;
        const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.19, 0.26, 14), coalMat);
        hat.position.y = 1.56;
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.192, 0.196, 0.055, 14), redMat);
        band.position.y = 1.46;
        const holly = new THREE.Mesh(new THREE.SphereGeometry(0.035, 6, 6), redMat);
        holly.position.set(0.17, 1.47, 0.12);

        sm.add(base, torso, head, nose, scarf, tail1, tail2, brim, hat, band, holly);
        sm.scale.setScalar(sc);
        return sm;
      };

      // 3. 茂密松葉聖誕花圈立架（72片 InstancedMesh 松葉＋冬青紅果＋立體蝴蝶結）
      const makeWreathStand = () => {
        const wg = new THREE.Group();
        const woodMat = stdMat(0x6b3e21, 0.88);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 1.05, 8), woodMat);
        post.position.y = 0.52; post.castShadow = true;
        wg.add(post);

        const wreathCenterY = 0.96;
        const leafCount = 72;
        const leafGeo = new THREE.ConeGeometry(0.06, 0.17, 5);
        const leafMat = stdMat(0xffffff, 0.78, 0.03);
        const inst = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
        const dummy = new THREE.Object3D();
        const c1 = new THREE.Color(0x14532d);
        const c2 = new THREE.Color(0x22c55e);
        const tmp = new THREE.Color();
        for (let i = 0; i < leafCount; i++) {
          const a = (i / leafCount) * Math.PI * 2;
          const r = 0.28 + (i % 3) * 0.035;
          dummy.position.set(Math.cos(a) * r, wreathCenterY + Math.sin(a) * r, (i % 2 === 0 ? 0.04 : 0.07));
          dummy.rotation.set((i % 3 - 1) * 0.25, 0, a - Math.PI * 0.35);
          dummy.scale.set(1, 1, 0.55);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
          tmp.lerpColors(c1, c2, (i % 5) / 4);
          inst.setColorAt(i, tmp);
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        wg.add(inst);

        const berryMat = stdMat(0xef4444, 0.35, 0.15);
        for (let b = 0; b < 10; b++) {
          const a = (b / 10) * Math.PI * 2;
          const berry = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), berryMat);
          berry.position.set(Math.cos(a) * 0.3, wreathCenterY + Math.sin(a) * 0.3, 0.09);
          wg.add(berry);
        }
        // 頂部紅緞帶蝴蝶結
        [-0.09, 0.09].forEach((bx) => {
          const loop = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.024, 6, 12), berryMat);
          loop.position.set(bx, wreathCenterY + 0.32, 0.09);
          loop.rotation.z = bx < 0 ? 0.35 : -0.35;
          wg.add(loop);
        });
        return wg;
      };

      // 4. 蝴蝶結禮物盒
      const makeGift = (s, boxCol, ribCol) => {
        const gg = new THREE.Group();
        const box = new THREE.Mesh(new THREE.BoxGeometry(s, s * 0.84, s), stdMat(boxCol, 0.45, 0.12));
        box.position.y = s * 0.42; box.castShadow = true;
        const lid = new THREE.Mesh(new THREE.BoxGeometry(s * 1.06, s * 0.16, s * 1.06), stdMat(boxCol, 0.42, 0.12));
        lid.position.y = s * 0.82;
        const rMat = stdMat(ribCol, 0.32, 0.3);
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(s * 1.08, s * 0.92, s * 0.16), rMat);
        r1.position.y = s * 0.46;
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(s * 0.16, s * 0.92, s * 1.08), rMat);
        r2.position.y = s * 0.46;
        [-0.08, 0.08].forEach((bx) => {
          const bow = new THREE.Mesh(new THREE.TorusGeometry(s * 0.16, s * 0.045, 6, 10), rMat);
          bow.position.set(bx * s * 2.2, s * 0.98, 0);
          bow.rotation.y = Math.PI * 0.25;
          gg.add(bow);
        });
        gg.add(box, lid, r1, r2);
        return gg;
      };

      // 5. 拐杖糖弧形暖光路燈
      const makeCandyLamp = () => {
        const cl = new THREE.Group();
        const whiteM = stdMat(0xffffff, 0.45);
        const redM = stdMat(0xef4444, 0.45);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 1.48, 10), whiteM);
        post.position.y = 0.74; post.castShadow = true;
        [0.35, 0.75, 1.15].forEach((sy) => {
          const st = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.064, 0.18, 10), redM);
          st.position.y = sy;
          cl.add(st);
        });
        const crook = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 8, 14, Math.PI), redM);
        crook.position.set(0.18, 1.48, 0);
        const bulb = new THREE.Mesh(
          new THREE.CylinderGeometry(0.11, 0.09, 0.22, 6),
          new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfbbf24, emissiveIntensity: 1.1, roughness: 0.22 })
        );
        bulb.position.set(0.36, 1.36, 0);
        cl.add(post, crook, bulb);
        return cl;
      };

      // 依附於玩家擺設的設施周邊進行節慶佈置
      placeRelTo(specs.tent, -1.9, 1.6, makeSnowman(0.95), 0.25);
      placeRelTo(specs.tent, 1.9, 1.6, makeWreathStand(), -0.2);
      placeRelTo(specs.tent, 1.4, 1.9, makeGift(0.42, 0xef4444, 0xfde047), 0.35);
      placeRelTo(specs.tent, 1.95, 2.05, makeGift(0.3, 0x2563eb, 0xf8fafc), -0.4);
      placeRelTo(specs.merchant, -1.8, 1.5, makeCandyLamp(), 0.3);
      placeRelTo(specs.merchant, 1.7, 1.4, makeGift(0.38, 0x10b981, 0xfef08a), 0.2);
      placeRelTo(specs.campfire, -1.7, 1.3, makeSnowman(0.85), 0.4);
      placeRelTo(specs.farm1, -2.5, -2.0, makeCandyLamp(), 0);
      placeRelTo(specs.pasture1, 2.7, 2.1, makeCandyLamp(), Math.PI);
      placeRelTo(specs.forest, -2.4, 2.1, makeWreathStand(), 0.2);
      placeOnGround(-1.3, -1.4, makeSnowman(0.95), 0.35);
      placeOnGround(5.4, 2.3, makeCandyLamp(), -0.5);

      // 6. 房屋屋頂厚實積雪 ＋ 其他設施自然貼合積雪（無空地雜散雪塊）
      const snowMat = stdMat(0xf8fafc, 0.86, 0.02);
      const addSnowBox = (parent, w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), snowMat);
        m.position.set(x, y, z);
        m.rotation.set(rx, ry, rz);
        m.castShadow = true;
        m.receiveShadow = true;
        parent.add(m);
        return m;
      };
      const addSnowBolster = (parent, r, len, x, y, z, rx = Math.PI / 2, ry = 0, rz = 0) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), snowMat);
        c.position.set(x, y, z);
        c.rotation.set(rx, ry, rz);
        c.castShadow = true;
        c.receiveShadow = true;
        parent.add(c);
        return c;
      };
      const addPostCap = (parent, r, x, y, z) => {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.58), snowMat);
        cap.scale.set(1.06, 0.72, 1.06);
        cap.position.set(x, y, z);
        cap.receiveShadow = true;
        parent.add(cap);
      };

      this._attachedSnowHolders = this._attachedSnowHolders || [];
      const attachSnowTo = (sp, holder) => {
        if (!sp || !sp.group || !sp.visible()) return;
        sp.group.add(holder);
        this._attachedSnowHolders.push(holder);
      };

      // 帳篷 / 小木屋 / 莊園：厚厚一層連續屋頂積雪（含屋脊圓潤雪冠、屋簷垂雪、煙囪雪圈）
      if (specs.tent && specs.tent.group && specs.tent.visible()) {
        const tentHolder = new THREE.Group();
        const tentLv = this.store?.getTentLevel?.() || 1;
        if (tentLv === 1) {
          addSnowBox(tentHolder, 1.48, 0.13, 2.88, -0.5, 1.54, 0, 0, 0, 0.72);
          addSnowBox(tentHolder, 1.48, 0.13, 2.88, 0.5, 1.54, 0, 0, 0, -0.72);
          addSnowBolster(tentHolder, 0.11, 2.9, 0, 2.02, 0);
          addSnowBolster(tentHolder, 0.065, 2.88, -1.03, 1.04, 0);
          addSnowBolster(tentHolder, 0.065, 2.88, 1.03, 1.04, 0);
        } else if (tentLv === 2) {
          addSnowBox(tentHolder, 1.72, 0.14, 3.36, -0.62, 1.76, 0.12, 0, 0, 0.66);
          addSnowBox(tentHolder, 1.72, 0.14, 3.36, 0.62, 1.76, 0.12, 0, 0, -0.66);
          addSnowBolster(tentHolder, 0.12, 3.38, 0, 2.26, 0.12);
          addSnowBolster(tentHolder, 0.07, 3.36, -1.28, 1.24, 0.12);
          addSnowBolster(tentHolder, 0.07, 3.36, 1.28, 1.24, 0.12);
        } else if (tentLv === 3) {
          // 小木屋雙斜坡厚實雪被
          addSnowBox(tentHolder, 2.08, 0.17, 3.36, -0.85, 2.48, 0, 0, 0, 0.56);
          addSnowBox(tentHolder, 2.08, 0.17, 3.36, 0.85, 2.48, 0, 0, 0, -0.56);
          addSnowBolster(tentHolder, 0.145, 3.38, 0, 2.98, 0);
          addSnowBolster(tentHolder, 0.085, 3.36, -1.72, 1.94, 0);
          addSnowBolster(tentHolder, 0.085, 3.36, 1.72, 1.94, 0);
          // 煙囪頂部雪環
          const chimSnow = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.06, 7, 12), snowMat);
          chimSnow.rotation.x = Math.PI / 2;
          chimSnow.position.set(0.7, 3.12, -0.8);
          tentHolder.add(chimSnow);
        } else {
          // LV4 莊園厚實雪被 + 門廊雨遮積雪 + 煙囪雪環
          addSnowBox(tentHolder, 2.58, 0.19, 3.72, -1.05, 3.36, -0.1, 0, 0, 0.65);
          addSnowBox(tentHolder, 2.58, 0.19, 3.72, 1.05, 3.36, -0.1, 0, 0, -0.65);
          addSnowBolster(tentHolder, 0.165, 3.74, 0, 4.08, -0.1);
          addSnowBolster(tentHolder, 0.095, 3.72, -2.06, 2.6, -0.1);
          addSnowBolster(tentHolder, 0.095, 3.72, 2.06, 2.6, -0.1);
          // 前門廊屋頂厚雪
          addSnowBox(tentHolder, 1.56, 0.11, 0.88, 0, 1.96, 1.76, 0.25, 0, 0);
          addSnowBolster(tentHolder, 0.06, 1.56, 0, 1.85, 2.18, 0, 0, Math.PI / 2);
          // 煙囪頂部雪環
          const chimSnow = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.065, 7, 12), snowMat);
          chimSnow.rotation.x = Math.PI / 2;
          chimSnow.position.set(0.9, 4.3, -1.0);
          tentHolder.add(chimSnow);
        }
        attachSnowTo(specs.tent, tentHolder);
      }

      // 碼頭商店：遮雨棚自然斜坡雪層 + 四角木樁圓頂雪帽
      if (specs.merchant && specs.merchant.group && specs.merchant.visible()) {
        const mh = new THREE.Group();
        addSnowBox(mh, 2.3, 0.075, 1.26, 0, 1.98, -0.25, 0.2, 0, 0);
        addSnowBolster(mh, 0.042, 2.3, 0, 1.87, 0.36, 0, 0, Math.PI / 2);
        for (const [px, pz] of [[-1.2, -1.0], [1.2, -1.0], [-1.2, 1.4], [1.2, 1.4]]) {
          addPostCap(mh, 0.105, px, 0.555, pz);
        }
        attachSnowTo(specs.merchant, mh);
      }

      // 農田：僅在已升級溫室玻璃屋時於人字玻璃屋頂鋪雪（露天農地與營火維持融雪不浮空）
      const addGreenhouseSnow = (sp, hasGh) => {
        if (!hasGh || !sp || !sp.group || !sp.visible()) return;
        const gh = new THREE.Group();
        const eaveY = 1.62, peakY = 2.28, halfW = 2.36, halfD = 1.86;
        const slopeLen = Math.hypot(halfD, peakY - eaveY);
        const slopeAng = Math.atan2(peakY - eaveY, halfD);
        for (const dir of [-1, 1]) {
          addSnowBox(gh, halfW * 1.98, 0.06, slopeLen * 0.96, 0, (eaveY + peakY) * 0.5 + 0.04, dir * halfD * 0.5, -dir * slopeAng, 0, 0);
        }
        addSnowBolster(gh, 0.06, halfW * 2.02, 0, peakY + 0.05, 0, 0, 0, Math.PI / 2);
        attachSnowTo(sp, gh);
      };
      addGreenhouseSnow(specs.farm1, Boolean(this.store?.hasGreenhouse?.()));
      addGreenhouseSnow(specs.farm2, Boolean(this.store?.hasGreenhouse2?.()));

      // 牧場：依實際升級的遮陽木棚與恆溫育幼棚屋頂精準貼合積雪
      const addPastureSnow = (sp, shelterGrp, isUpgraded, hasNursery) => {
        if (!sp || !sp.group || !sp.visible()) return;
        const ph = new THREE.Group();
        let hasAny = false;
        if (isUpgraded && shelterGrp) {
          const sx = shelterGrp.position.x || 0;
          const sz = shelterGrp.position.z || 0;
          addSnowBox(ph, 1.72, 0.075, 1.52, sx, 1.5, sz, 0, 0, -0.14);
          hasAny = true;
        }
        if (hasNursery) {
          const cap = new THREE.Mesh(new THREE.ConeGeometry(1.06, 0.22, 4), snowMat);
          cap.position.set(-1.05, 1.78, -0.85);
          cap.rotation.y = Math.PI / 4;
          ph.add(cap);
          hasAny = true;
        }
        if (hasAny) attachSnowTo(sp, ph);
      };
      const pastureTier = this.store?.hasUpgrade?.("pen_9") ? 2 : this.store?.hasUpgrade?.("pen_6") ? 1 : 0;
      addPastureSnow(specs.pasture1, this.pastureShelterGroup, pastureTier >= 1, Boolean(this.store?.hasNursery?.()));
      addPastureSnow(specs.pasture2, this.secondPastureShelterGroup, pastureTier >= 1, Boolean(this.store?.hasNursery2?.()));

      // 林場：精準貼合實際木圍欄（±1.95, y=0.36）與四角木樁（y=0.645）及木牌頂端
      if (specs.forest && specs.forest.group && specs.forest.visible()) {
        const fh = new THREE.Group();
        for (const [px, pz] of [[-1.95, -1.95], [1.95, -1.95], [-1.95, 1.95], [1.95, 1.95]]) {
          addSnowBox(fh, 0.16, 0.045, 0.16, px, 0.665, pz);
        }
        addSnowBox(fh, 3.96, 0.035, 0.1, 0, 0.425, -1.95);
        addSnowBox(fh, 3.96, 0.035, 0.1, 0, 0.425, 1.95);
        addSnowBox(fh, 0.1, 0.035, 3.96, -1.95, 0.425, 0);
        addSnowBox(fh, 0.1, 0.035, 3.96, 1.95, 0.425, 0);
        addSnowBox(fh, 0.74, 0.035, 0.09, -1.6, 0.975, -2.12);
        attachSnowTo(specs.forest, fh);
      }

      // 飛艇碼頭：精準貼合護欄橫木、木樁與繫留柱（rotation.y = -dockMeta.ang）
      const dockSnow = new THREE.Group();
      for (const [px, pz] of [[-1.3, -1.0], [1.1, -1.0], [3.1, -1.0], [-1.3, 1.0], [1.1, 1.0], [3.1, 1.0]]) {
        addPostCap(dockSnow, 0.11, px, 0.895, pz);
      }
      for (const pz of [-1.1, 1.1]) {
        addSnowBox(dockSnow, 4.56, 0.038, 0.095, 0.9, 0.92, pz);
      }
      for (const pz of [-0.95, 0.95]) {
        addPostCap(dockSnow, 0.138, 3.05, 0.91, pz);
      }
      const dockY = this.getGrassHeight ? this.getGrassHeight(dockMeta.x, dockMeta.z) : 0;
      dockSnow.position.set(dockMeta.x, dockY, dockMeta.z);
      dockSnow.rotation.y = -(dockMeta.ang || 0);
      fg.add(dockSnow);

      // 戶外自製家具：依各自實際造型精準覆雪（如櫻花鞦韆為微斜平頂遮棚、涼亭為八角屋頂）
      this.placedDecorGroups.forEach((entry, uid) => {
        if (!entry.furnId) return;
        const sp = specs[uid];
        if (!sp || !sp.group || !sp.visible()) return;
        if (entry.furnId === "craft_swing") {
          const sw = new THREE.Group();
          addSnowBox(sw, 1.74, 0.055, 0.84, 0, 1.885, 0, 0.08, 0, 0);
          attachSnowTo(sp, sw);
        } else if (entry.furnId === "craft_gazebo") {
          const gz = new THREE.Group();
          const c1 = new THREE.Mesh(new THREE.ConeGeometry(1.44, 0.24, 8), snowMat);
          c1.position.y = 2.09;
          const c2 = new THREE.Mesh(new THREE.ConeGeometry(0.92, 0.2, 8), snowMat);
          c2.position.y = 2.44;
          gz.add(c1, c2);
          attachSnowTo(sp, gz);
        }
      });
    } else if (festId === "lunar_new_year") {
      // 1. 金色喜氣星塵粒子
      const count = 150;
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 30;
        pos[i * 3 + 1] = -1 + Math.random() * 16;
        pos[i * 3 + 2] = -17 + Math.random() * 28;
        speeds[i] = 0.7 + Math.random() * 0.9;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ color: 0xfbbf24, size: 0.25, transparent: true, opacity: 0.85, depthWrite: false });
      this.festivalPoints = new THREE.Points(geo, mat);
      this.festivalPoints.userData = { mode: "fall", speeds, count };
      this.scene.add(this.festivalPoints);

      // 2. 精緻雕花紅燈籠燈柱（石墩＋挑臂＋多骨紅燈籠＋金流蘇）
      const makeLanternPost = () => {
        const lg = new THREE.Group();
        const postMat = stdMat(0x7f1d1d, 0.75);
        const lanMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0xef4444, emissiveIntensity: 0.9, roughness: 0.32 });
        const goldMat = stdMat(0xfbbf24, 0.32, 0.55);

        const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.16, 8), stdMat(0x64748b, 0.85));
        stone.position.y = 0.08;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 1.75, 8), postMat);
        post.position.y = 0.95; post.castShadow = true;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.06), postMat);
        arm.position.set(0.18, 1.78, 0);
        const lan = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 10), lanMat);
        lan.scale.set(1.05, 1.28, 1.05); lan.position.set(0.34, 1.48, 0);
        const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.05, 10), goldMat);
        capTop.position.set(0.34, 1.75, 0);
        const capBot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.05, 10), goldMat);
        capBot.position.set(0.34, 1.2, 0);
        const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.055, 0.24, 8), goldMat);
        tassel.position.set(0.34, 1.05, 0);
        lg.add(stone, post, arm, lan, capTop, capBot, tassel);
        return lg;
      };

      // 3. 大吉金橘樹盆栽（42片 InstancedMesh 橘葉＋9顆金橘＋3顆金元寶）
      const makeCitrusPot = () => {
        const cg = new THREE.Group();
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.34, 12), stdMat(0xb91c1c, 0.55));
        pot.position.y = 0.17; pot.castShadow = true;
        const goldRim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.29, 0.05, 12), stdMat(0xfbbf24, 0.35, 0.5));
        goldRim.position.y = 0.34;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.45, 7), stdMat(0x5c3a21, 0.9));
        stem.position.y = 0.54;
        cg.add(pot, goldRim, stem);

        const leafCount = 42;
        const leafGeo = new THREE.DodecahedronGeometry(0.085, 0);
        const leafMat = stdMat(0xffffff, 0.78);
        const inst = new THREE.InstancedMesh(leafGeo, leafMat, leafCount);
        const dummy = new THREE.Object3D();
        const c1 = new THREE.Color(0x15803d);
        const c2 = new THREE.Color(0x4ade80);
        const tmp = new THREE.Color();
        for (let i = 0; i < leafCount; i++) {
          const a = i * 2.39996;
          const r = 0.08 + ((i % 7) / 6) * 0.24;
          const y = 0.64 + (i / leafCount) * 0.36;
          dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
          dummy.rotation.set(i * 0.4, a, 0);
          dummy.scale.set(1.2, 0.75, 1.2);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
          tmp.lerpColors(c1, c2, i / leafCount);
          inst.setColorAt(i, tmp);
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        cg.add(inst);

        const orangeMat = stdMat(0xf97316, 0.45);
        for (let o = 0; o < 9; o++) {
          const a = o * 2.1;
          const org = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), orangeMat);
          org.position.set(Math.cos(a) * 0.24, 0.68 + (o % 3) * 0.11, Math.sin(a) * 0.24);
          cg.add(org);
        }
        return cg;
      };

      placeRelTo(specs.tent, -1.9, 1.6, makeLanternPost(), 0.2);
      placeRelTo(specs.tent, 1.9, 1.6, makeLanternPost(), Math.PI - 0.2);
      placeRelTo(specs.tent, 1.35, 1.75, makeCitrusPot(), 0);
      placeRelTo(specs.merchant, -1.8, 1.5, makeLanternPost(), 0.4);
      placeRelTo(specs.merchant, 1.7, 1.4, makeCitrusPot(), 0);
      placeRelTo(specs.farm1, -2.5, -2.0, makeLanternPost(), 0);
      placeRelTo(specs.pasture1, 2.7, 2.1, makeLanternPost(), Math.PI);
      placeRelTo(specs.forest, -2.4, 2.1, makeCitrusPot(), 0);
      placeOnGround(-1.3, -1.6, makeLanternPost(), 0);
    } else if (festId === "halloween") {
      // 1. 紫橘幽靈螢火粒子
      const count = 120;
      const pos = new Float32Array(count * 3);
      const speeds = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 28;
        pos[i * 3 + 1] = -1 + Math.random() * 14;
        pos[i * 3 + 2] = -16 + Math.random() * 26;
        speeds[i] = 0.6 + Math.random() * 0.8;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({ color: 0xc084fc, size: 0.26, transparent: true, opacity: 0.85, depthWrite: false });
      this.festivalPoints = new THREE.Points(geo, mat);
      this.festivalPoints.userData = { mode: "rise", speeds, count };
      this.scene.add(this.festivalPoints);

      // 2. 精雕 10 瓣瓜稜發光傑克南瓜燈＋秋葉環繞
      const makeJackOLantern = (sc = 1) => {
        const pg = new THREE.Group();
        const pumpMat = stdMat(0xea580c, 0.55, 0.05);
        const glowMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfbbf24, emissiveIntensity: 1.5, roughness: 0.2 });
        const stemMat = stdMat(0x166534, 0.85);

        // 10 瓣瓜稜
        for (let r = 0; r < 10; r++) {
          const a = (r / 10) * Math.PI * 2;
          const rib = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), pumpMat);
          rib.scale.set(0.62, 0.88, 0.95);
          rib.position.set(Math.cos(a) * 0.13, 0.21, Math.sin(a) * 0.13);
          rib.rotation.y = -a;
          rib.castShadow = true;
          pg.add(rib);
        }
        // 發光雙眼＋鼻子＋鋸齒嘴巴
        [-0.09, 0.09].forEach((ex) => {
          const eye = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.06, 3), glowMat);
          eye.position.set(ex, 0.25, 0.28);
          eye.rotation.x = Math.PI * 0.45;
          pg.add(eye);
        });
        const mouth = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.04), glowMat);
        mouth.position.set(0, 0.14, 0.29);
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.055, 0.16, 6), stemMat);
        stem.position.set(0, 0.42, -0.02); stem.rotation.z = 0.25;

        // 底座枯黃秋葉
        const leafMat = stdMat(0xd97706, 0.85);
        for (let l = 0; l < 6; l++) {
          const a = (l / 6) * Math.PI * 2;
          const lf = new THREE.Mesh(new THREE.CircleGeometry(0.08, 5), leafMat);
          lf.rotation.x = -Math.PI / 2;
          lf.position.set(Math.cos(a) * 0.36, 0.02, Math.sin(a) * 0.36);
          pg.add(lf);
        }
        pg.add(mouth, stem);
        pg.scale.setScalar(sc);
        return pg;
      };

      // 3. 幽靈紫火古木燈柱
      const makeSpookyLamp = () => {
        const sg = new THREE.Group();
        const woodMat = stdMat(0x3f2e21, 0.92);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 1.6, 7), woodMat);
        post.position.y = 0.8; post.rotation.z = 0.06; post.castShadow = true;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.055, 0.055), woodMat);
        arm.position.set(0.16, 1.56, 0); arm.rotation.z = -0.1;
        const orb = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.14, 0),
          new THREE.MeshStandardMaterial({ color: 0xe9d5ff, emissive: 0xa855f7, emissiveIntensity: 1.5, roughness: 0.2 })
        );
        orb.position.set(0.32, 1.32, 0);
        sg.add(post, arm, orb);
        return sg;
      };

      placeRelTo(specs.tent, -1.75, 1.65, makeJackOLantern(1.05), 0.2);
      placeRelTo(specs.tent, 1.75, 1.65, makeJackOLantern(0.9), -0.25);
      placeRelTo(specs.merchant, -1.8, 1.5, makeSpookyLamp(), 0.3);
      placeRelTo(specs.campfire, -1.65, 1.3, makeJackOLantern(0.95), 0.4);
      placeRelTo(specs.farm1, -2.5, -2.0, makeSpookyLamp(), 0);
      placeRelTo(specs.pasture1, 2.7, 2.1, makeSpookyLamp(), Math.PI);
      placeRelTo(specs.forest, -2.3, 2.0, makeJackOLantern(1.0), 0.1);
      placeOnGround(-1.3, -1.6, makeJackOLantern(1.0), 0.3);
    } else if (festId === "mid_autumn") {
      // 1. 緩緩升空的精緻天燈（木框＋暖橘燈罩＋底部火芯）
      const lanMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf97316,
        emissiveIntensity: 0.95,
        roughness: 0.38
      });
      for (let i = 0; i < 14; i++) {
        const skyL = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.14, 0.36, 6), lanMat);
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        flame.position.y = -0.14;
        skyL.add(body, flame);
        skyL.position.set((Math.random() - 0.5) * 24, 1 + Math.random() * 14, -14 + Math.random() * 22);
        skyL.userData = { speed: 0.55 + Math.random() * 0.5, phase: Math.random() * Math.PI * 2, baseX: skyL.position.x };
        this.scene.add(skyL);
        this.festivalSkyLanterns.push(skyL);
      }

      // 2. 精緻玉兔＋搗藥臼＋發光滿月燈
      const makeJadeRabbit = () => {
        const rg = new THREE.Group();
        const rabbitMat = stdMat(0xf8fafc, 0.85);
        const pinkMat = stdMat(0xf9a8d4, 0.8);
        const eyeMat = stdMat(0xdc2626, 0.4);
        const moonMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfde047, emissiveIntensity: 0.9, roughness: 0.25 });

        const body = new THREE.Mesh(new THREE.SphereGeometry(0.23, 12, 10), rabbitMat);
        body.scale.set(0.95, 1.1, 1.15); body.position.y = 0.21; body.castShadow = true;
        const tail = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), rabbitMat);
        tail.position.set(0, 0.14, -0.24);
        const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), rabbitMat);
        head.position.set(0, 0.44, 0.1); head.castShadow = true;
        [-0.06, 0.06].forEach((ex) => {
          const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.24, 8), rabbitMat);
          ear.position.set(ex, 0.64, 0.06); ear.rotation.z = ex < 0 ? 0.15 : -0.15;
          const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.18, 6), pinkMat);
          inner.position.set(ex, 0.64, 0.08); inner.rotation.z = ear.rotation.z;
          const eye = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), eyeMat);
          eye.position.set(ex * 1.1, 0.47, 0.24);
          rg.add(ear, inner, eye);
        });
        const mortar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.08, 0.16, 10), stdMat(0x94a3b8, 0.85));
        mortar.position.set(-0.26, 0.08, 0.2);
        const orb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 12), moonMat);
        orb.position.set(0.36, 0.2, 0.1);
        rg.add(body, tail, head, mortar, orb);
        return rg;
      };

      // 3. 桂花盆景（54片 InstancedMesh 桂葉＋20朵金桂花）
      const makeOsmanthusPot = () => {
        const og = new THREE.Group();
        const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.19, 0.3, 12), stdMat(0x52331b, 0.85));
        pot.position.y = 0.15; pot.castShadow = true;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 0.5, 8), stdMat(0x5c3a21, 0.9));
        stem.position.y = 0.5;
        og.add(pot, stem);

        const leafCount = 54;
        const inst = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.08, 0), stdMat(0xffffff, 0.8), leafCount);
        const dummy = new THREE.Object3D();
        const c1 = new THREE.Color(0x166534);
        const c2 = new THREE.Color(0x4ade80);
        const tmp = new THREE.Color();
        for (let i = 0; i < leafCount; i++) {
          const a = i * 2.39996;
          const r = 0.06 + ((i % 7) / 6) * 0.28;
          const y = 0.65 + (i / leafCount) * 0.38;
          dummy.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
          dummy.rotation.set(i * 0.35, a, 0);
          dummy.scale.set(1.2, 0.72, 1.2);
          dummy.updateMatrix();
          inst.setMatrixAt(i, dummy.matrix);
          tmp.lerpColors(c1, c2, i / leafCount);
          inst.setColorAt(i, tmp);
        }
        inst.instanceMatrix.needsUpdate = true;
        if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
        og.add(inst);

        const flMat = stdMat(0xfde047, 0.45);
        for (let f = 0; f < 16; f++) {
          const a = f * 1.95;
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.034, 6, 6), flMat);
          fl.position.set(Math.cos(a) * 0.28, 0.7 + (f % 4) * 0.08, Math.sin(a) * 0.28);
          og.add(fl);
        }
        return og;
      };

      placeRelTo(specs.tent, -1.85, 1.6, makeJadeRabbit(), 0.25);
      placeRelTo(specs.tent, 1.85, 1.6, makeOsmanthusPot(), 0);
      placeRelTo(specs.merchant, -1.75, 1.5, makeOsmanthusPot(), 0);
      placeRelTo(specs.campfire, -1.65, 1.3, makeJadeRabbit(), 0.4);
      placeRelTo(specs.forest, -2.3, 2.0, makeOsmanthusPot(), 0);
      placeOnGround(-1.3, -1.6, makeJadeRabbit(), 0.2);
    }
    if (this.festivalGroup) {
      const lanternSet = new Set(this.festivalSkyLanterns || []);
      mergeStaticGroup(this.festivalGroup, { excludeSet: lanternSet });
    }
    if (this.festivalPoints) this.festivalPoints.visible = this.mode !== "tent";
  }

  _registerHit(mesh, zoneId, extra = {}) {
    mesh.userData = { zoneId, ...extra };
    this.zoneHitMeshes.push(mesh);
  }

  _buildTentZone() {
    const ext = buildTentExteriorLevels((m, z) => this._registerHit(m, z, { buildId: "tent" }));
    this.tentExtRoot = ext.group;
    this.tentExteriors = ext.levels;
    this.islandGroup.add(ext.group);
  }

  _buildFarmZone() {
    const g = new THREE.Group();
    g.position.set(-2.4, 0, -1.8);
    g.rotation.y = 0;
    this.farmGroup = g;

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

      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.95), stdMat(0x6b4428, 0.95, 0.02, { map: TEX.soil, noCache: true }));
      soil.userData.noMerge = true;
      soil.receiveShadow = true;
      slotGroup.add(soil);

      const cropHolder = new THREE.Group();
      cropHolder.position.y = 0.08;
      slotGroup.add(cropHolder);

      this._registerHit(soil, "farm", { plotIndex: i, buildId: "farm1" });
      g.add(slotGroup);
      this.plotMeshes.push({ slotGroup, soil, cropHolder, index: i });
    }

    // 溫室農田玻璃屋結構（升級 farm_greenhouse 後顯示）
    this.greenhouseGroup = new THREE.Group();
    const frameMat = stdMat(0xe2e8f0, 0.36, 0.62, { map: TEX.metalBrushed });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xa7f3d0,
      transparent: true,
      opacity: 0.18,
      roughness: 0.1,
      metalness: 0.15,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const growLightMat = stdMat(0xfef9c3, 0.2, 0.1, { emissive: 0xfde047, emissiveIntensity: 0.9 });

    const eaveY = 1.62;
    const peakY = 2.28;
    const halfW = 2.36;
    const halfD = 1.86;

    [-halfW, 0, halfW].forEach((px) => {
      [-halfD, halfD].forEach((pz) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, eaveY - 0.1, 0.08), frameMat);
        post.position.set(px, (eaveY + 0.1) * 0.5, pz);
        post.castShadow = true;
        this.greenhouseGroup.add(post);
      });
      // 人字型屋頂桁架
      const slopeLen = Math.hypot(halfD, peakY - eaveY);
      const slopeAng = Math.atan2(peakY - eaveY, halfD);
      [-1, 1].forEach((dir) => {
        const rafter = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, slopeLen), frameMat);
        rafter.position.set(px, (eaveY + peakY) * 0.5, dir * halfD * 0.5);
        rafter.rotation.x = -dir * slopeAng;
        this.greenhouseGroup.add(rafter);
      });
    });

    // 縱向屋脊與簷口橫樑
    const ridge = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 0.1, 0.08, 0.08), frameMat);
    ridge.position.set(0, peakY, 0);
    this.greenhouseGroup.add(ridge);

    const growLight = new THREE.Mesh(new THREE.BoxGeometry(halfW * 1.75, 0.04, 0.09), growLightMat);
    growLight.position.set(0, peakY - 0.06, 0);
    this.greenhouseGroup.add(growLight);

    [-halfD, halfD].forEach((pz) => {
      const eaveBeam = new THREE.Mesh(new THREE.BoxGeometry(halfW * 2 + 0.08, 0.07, 0.07), frameMat);
      eaveBeam.position.set(0, eaveY, pz);
      this.greenhouseGroup.add(eaveBeam);
    });
    [-halfW, halfW].forEach((px) => {
      const sideBeam = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, halfD * 2), frameMat);
      sideBeam.position.set(px, eaveY, 0);
      this.greenhouseGroup.add(sideBeam);
    });

    // 半透明玻璃屋頂與側牆
    const roofSlopeLen = Math.hypot(halfD, peakY - eaveY);
    const roofSlopeAng = Math.atan2(peakY - eaveY, halfD);
    [-1, 1].forEach((dir) => {
      const roofGlass = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, roofSlopeLen), glassMat);
      roofGlass.position.set(0, (eaveY + peakY) * 0.5, dir * halfD * 0.5);
      roofGlass.rotation.x = Math.PI / 2 - dir * roofSlopeAng;
      this.greenhouseGroup.add(roofGlass);
    });
    [-halfW, halfW].forEach((px) => {
      const sideGlass = new THREE.Mesh(new THREE.PlaneGeometry(halfD * 2, eaveY - 0.12), glassMat);
      sideGlass.position.set(px, (eaveY + 0.12) * 0.5, 0);
      sideGlass.rotation.y = Math.PI / 2;
      this.greenhouseGroup.add(sideGlass);
    });
    const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(halfW * 2, eaveY - 0.12), glassMat);
    backGlass.position.set(0, (eaveY + 0.12) * 0.5, -halfD);
    this.greenhouseGroup.add(backGlass);

    mergeStaticGroup(this.greenhouseGroup);
    this.greenhouseGroup.visible = false;
    g.add(this.greenhouseGroup);

    this.islandGroup.add(g);

    // 第二農田（解鎖 farm2_unlock 後顯示：緊鄰第一農田橫向並排，索引 12~23）
    this.secondFarmGroup = new THREE.Group();
    this.secondFarmGroup.position.set(2.4, 0, -1.8);
    this.secondFarmGroup.rotation.y = 0;

    const border2 = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 3.8), stdMat(0x9a6b42, 0.9, 0.04, { map: TEX.wood }));
    border2.position.y = 0.04;
    border2.receiveShadow = true;
    this.secondFarmGroup.add(border2);

    for (let i = 0; i < 12; i++) {
      const col = i % 4;
      const row = Math.floor(i / 4);
      const px = (col - 1.5) * 1.1;
      const pz = (row - 1) * 1.1;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(px, 0.12, pz);

      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.95), stdMat(0x6b4428, 0.95, 0.02, { map: TEX.soil, noCache: true }));
      soil.userData.noMerge = true;
      soil.receiveShadow = true;
      slotGroup.add(soil);

      const cropHolder = new THREE.Group();
      cropHolder.position.y = 0.08;
      slotGroup.add(cropHolder);

      this._registerHit(soil, "farm", { plotIndex: 12 + i, buildId: "farm2" });
      this.secondFarmGroup.add(slotGroup);
      this.plotMeshes.push({ slotGroup, soil, cropHolder, index: 12 + i });
    }

    this.secondGreenhouseGroup = this.greenhouseGroup.clone();
    this.secondGreenhouseGroup.visible = false;
    this.secondFarmGroup.add(this.secondGreenhouseGroup);
    this.secondFarmGroup.visible = false;
    this.islandGroup.add(this.secondFarmGroup);
  }

  _buildForestZone() {
    const g = new THREE.Group();
    g.position.set(6.6, 0, 5.2);
    g.rotation.y = 0;
    this.forestGroup = g;

    const borderMat = stdMat(0x7c5333, 0.9, 0.04, { map: TEX.wood });
    const base = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.12, 4.0), stdMat(0x5c7c48, 0.92, 0.02, { map: TEX.grass }));
    base.position.y = 0.04;
    base.receiveShadow = true;
    g.add(base);

    // 木圍欄邊框與四隅木樁
    const railDefs = [
      [4.0, 0.1, 0.1, 0, 0.36, -1.95],
      [4.0, 0.1, 0.1, 0, 0.36, 1.95],
      [0.1, 0.1, 4.0, -1.95, 0.36, 0],
      [0.1, 0.1, 4.0, 1.95, 0.36, 0]
    ];
    railDefs.forEach(([w, h, d, rx, ry, rz]) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), borderMat);
      m.position.set(rx, ry, rz);
      m.castShadow = true;
      g.add(m);
    });
    [[-1.95, -1.95], [1.95, -1.95], [-1.95, 1.95], [1.95, 1.95]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.65, 0.16), borderMat);
      post.position.set(px, 0.32, pz);
      post.castShadow = true;
      g.add(post);
    });

    // 小木牌標示
    const signPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.85, 6), borderMat);
    signPost.position.set(-1.6, 0.42, -2.12);
    const signBoard = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.36, 0.08), stdMat(0xd6a472, 0.86, 0.04, { map: TEX.wood }));
    signBoard.position.set(-1.6, 0.78, -2.12);
    g.add(signPost, signBoard);

    this.forestMeshes = [];
    for (let i = 0; i < 9; i++) {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const px = (col - 1) * 1.15;
      const pz = (row - 1) * 1.15;

      const slotGroup = new THREE.Group();
      slotGroup.position.set(px, 0.11, pz);
      slotGroup.userData.noMerge = true;

      const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.1, 10), stdMat(0x5b3b24, 0.95, 0.02, { map: TEX.soil, noCache: true }));
      soil.receiveShadow = true;
      slotGroup.add(soil);

      const treeHolder = new THREE.Group();
      treeHolder.position.y = 0.05;
      slotGroup.add(treeHolder);

      this._registerHit(soil, "forest", { forestIndex: i, buildId: "forest" });
      g.add(slotGroup);
      this.forestMeshes.push({ slotGroup, soil, treeHolder, index: i });
    }

    const forestHit = new THREE.Mesh(new THREE.BoxGeometry(4.0, 1.2, 4.0), new THREE.MeshBasicMaterial({ visible: false }));
    forestHit.position.y = 0.6;
    g.add(forestHit);
    this._registerHit(forestHit, "forest", { buildId: "forest" });

    mergeStaticGroup(g);
    this.islandGroup.add(g);
  }

  _makeFishActor(fishDef, isReady, isGolden = false) {
    const g = new THREE.Group();
    const bodyCol = isGolden ? new THREE.Color("#facc15") : new THREE.Color(fishDef.bodyColor || "#fb923c");
    const accCol = isGolden ? new THREE.Color("#fef08a") : new THREE.Color(fishDef.accentColor || "#fde68a");
    const bodyMat = isGolden
      ? stdMat(bodyCol, 0.22, 0.55, { emissive: 0xd97706, emissiveIntensity: 0.45 })
      : stdMat(bodyCol, 0.45, 0.12);
    const finMat = isGolden
      ? stdMat(accCol, 0.25, 0.4, { emissive: 0xf59e0b, emissiveIntensity: 0.35 })
      : stdMat(accCol, 0.55, 0.08);
    const eyeW = stdMat(0xffffff, 0.3, 0.05);
    const eyeB = stdMat(0x0f172a, 0.2, 0.1);

    const body = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), bodyMat);
    body.scale.set(1.65, 0.85, 0.72);
    body.castShadow = true;
    g.add(body);

    const tailPivot = new THREE.Group();
    tailPivot.position.set(-0.22, 0, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 4), finMat);
    tail.rotation.z = -Math.PI / 2;
    tail.scale.set(1, 1, 0.35);
    tail.position.set(-0.07, 0, 0);
    tailPivot.add(tail);
    g.add(tailPivot);

    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.11, 4), finMat);
    dorsal.position.set(0.0, 0.12, 0);
    dorsal.rotation.z = 0.25;
    dorsal.scale.set(1.4, 1, 0.3);
    g.add(dorsal);

    [-0.075, 0.075].forEach((ez) => {
      const ew = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), eyeW);
      ew.position.set(0.14, 0.035, ez);
      const eb = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), eyeB);
      eb.position.set(0.16, 0.038, ez * 1.12);
      g.add(ew, eb);
    });

    let goldenHalo = null;
    if (isGolden) {
      goldenHalo = new THREE.Group();
      const haloRing = new THREE.Mesh(
        new THREE.RingGeometry(0.24, 0.31, 18),
        new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
      );
      haloRing.rotation.x = -Math.PI / 2;
      haloRing.position.y = -0.02;
      const crown = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.065, 0),
        stdMat(0xfef08a, 0.2, 0.5, { emissive: 0xf59e0b, emissiveIntensity: 0.85 })
      );
      crown.position.set(0.04, 0.24, 0);
      goldenHalo.add(haloRing, crown);
      g.add(goldenHalo);
    }

    let readyMarker = null;
    if (isReady) {
      readyMarker = new THREE.Group();
      readyMarker.position.set(0, 0.48, 0);
      const badgeMat = stdMat(0xfde047, 0.25, 0.2, { emissive: 0xf59e0b, emissiveIntensity: 0.75 });
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.22, 0.075), badgeMat);
      bar.position.y = 0.09;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), badgeMat);
      dot.position.y = -0.07;
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.16, 0.22, 16),
        new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = -0.3;
      readyMarker.add(bar, dot, ring);
      g.add(readyMarker);
    }

    g.traverse((n) => { if (n.isMesh) n.castShadow = false; });
    tailPivot.userData.noMerge = true;
    if (readyMarker) {
      mergeStaticGroup(readyMarker);
      readyMarker.userData.noMerge = true;
    }
    if (goldenHalo) goldenHalo.userData.noMerge = true;
    mergeStaticGroup(g);

    const baseScale = (fishDef.scale || 1) * (isReady ? 1.0 : 0.66) * (isGolden ? 1.1 : 1);
    g.scale.setScalar(baseScale);
    return { group: g, tailPivot, readyMarker, goldenHalo };
  }

  _buildPondZone() {
    const g = new THREE.Group();
    g.position.set(-3.6, 0, -7.2);
    g.rotation.y = 0;
    this.pondGroup = g;

    // 池底深水與柔和底座
    const bed = new THREE.Mesh(
      new THREE.CylinderGeometry(1.76, 1.92, 0.14, 20),
      stdMat(0x0f3b5c, 0.92, 0.05)
    );
    bed.position.y = 0.05;
    bed.receiveShadow = true;
    g.add(bed);

    // 流動半透明青藍水面
    const waterMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(1.72, 1.72, 0.05, 22),
      stdMat(0x38bdf8, 0.18, 0.12, {
        map: TEX.water,
        transparent: true,
        opacity: 0.78,
        emissive: 0x0e7490,
        emissiveIntensity: 0.22
      })
    );
    waterMesh.position.y = 0.16;
    waterMesh.receiveShadow = true;
    g.add(waterMesh);
    this.pondWaterMesh = waterMesh;

    // 外圈不規則 Low-Poly 鵝卵石堤岸（18 顆交錯堆疊）
    const rockPalette = [0x94a3b8, 0x8294a8, 0x64748b, 0xa8b5c4];
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      // 保留東北角空隙讓木質釣魚棧板嵌入
      if (ang > -0.95 && ang < -0.25) continue;
      const rr = 1.78 + ((i * 19) % 5 - 2) * 0.04;
      const sz = 0.28 + ((i * 7) % 4) * 0.05;
      const rock = new THREE.Mesh(
        new THREE.DodecahedronGeometry(sz, 0),
        stdMat(rockPalette[i % rockPalette.length], 0.92, 0.04, { map: TEX.rock })
      );
      rock.scale.set(1.25, 0.68, 1.05);
      rock.position.set(Math.cos(ang) * rr, 0.18, Math.sin(ang) * rr);
      rock.rotation.set(((i * 13) % 7) * 0.2, ang + i * 0.5, ((i * 11) % 5) * 0.15);
      rock.castShadow = true;
      rock.receiveShadow = true;
      g.add(rock);
    }

    // 岸邊翠綠水草與香蒲蘆葦
    const reedMat = stdMat(0x3d7c54, 0.85, 0.04);
    const cattailMat = stdMat(0x78350f, 0.88, 0.04);
    [[-1.65, -0.75], [-1.52, 0.95], [1.48, 1.05], [0.25, -1.82]].forEach(([rx, rz], idx) => {
      for (let b = 0; b < 3; b++) {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.45 + b * 0.12, 5), reedMat);
        stem.position.set(rx + (b - 1) * 0.08, 0.34, rz + (b % 2) * 0.07);
        stem.rotation.z = (b - 1) * 0.18;
        g.add(stem);
        if (b === 1) {
          const head = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.14, 6), cattailMat);
          head.position.set(rx, 0.62, rz + 0.07);
          g.add(head);
        }
      }
    });

    // 水底青色魔晶（呼應浮空島風格）
    const cryMat = stdMat(0x2dd4bf, 0.22, 0.15, { emissive: 0x14b8a6, emissiveIntensity: 0.65 });
    [[-0.85, 0.65, 0.22], [0.55, -0.82, 0.19], [1.05, 0.48, 0.17]].forEach(([cx, cz, s], idx) => {
      const cry = new THREE.Mesh(new THREE.OctahedronGeometry(s, 0), cryMat);
      cry.scale.set(0.65, 1.45, 0.65);
      cry.position.set(cx, 0.22, cz);
      cry.rotation.set(0.2, idx * 1.1, idx % 2 ? 0.25 : -0.2);
      g.add(cry);
    });

    // 浮萍睡蓮葉與粉紅蓮花
    const padMat = stdMat(0x22c55e, 0.78, 0.04);
    [[-0.95, -0.35, 0.28], [-0.55, -0.62, 0.21], [0.85, 0.85, 0.26]].forEach(([px, pz, r], idx) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.025, 10, 1, false, 0.35, Math.PI * 1.8), padMat);
      pad.position.set(px, 0.2, pz);
      pad.rotation.y = idx * 1.6;
      g.add(pad);
    });
    const lotus = new THREE.Group();
    lotus.position.set(0.85, 0.24, 0.85);
    const petalMat = stdMat(0xf472b6, 0.6, 0.05, { emissive: 0xdb2777, emissiveIntensity: 0.18 });
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      const p = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.14, 4), petalMat);
      p.position.set(Math.cos(a) * 0.07, 0.04, Math.sin(a) * 0.07);
      p.rotation.set(0.45 * Math.sin(a), -a, -0.45 * Math.cos(a));
      lotus.add(p);
    }
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 6), stdMat(0xfde047, 0.4, 0.05));
    core.position.y = 0.05;
    lotus.add(core);
    g.add(lotus);

    // 角落木質釣魚小棧板 + 暖光燈籠 + 木桶 + 釣竿
    const woodMat = stdMat(0xa16207, 0.86, 0.05, { map: TEX.wood });
    const darkWoodMat = stdMat(0x78350f, 0.9, 0.05, { map: TEX.wood });
    const pier = new THREE.Group();
    pier.position.set(1.22, 0, -1.12);
    pier.rotation.y = -0.62;

    for (let pl = 0; pl < 5; pl++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.07, 0.22), woodMat);
      plank.position.set(0, 0.34, -0.48 + pl * 0.24);
      plank.castShadow = true;
      plank.receiveShadow = true;
      pier.add(plank);
    }
    [[-0.48, -0.42], [0.48, -0.42], [-0.48, 0.42], [0.48, 0.42]].forEach(([px, pz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.56, 6), darkWoodMat);
      leg.position.set(px, 0.22, pz);
      leg.castShadow = true;
      pier.add(leg);
    });

    // 燈柱與暖黃燈籠
    const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.38, 6), darkWoodMat);
    lampPost.position.set(0.44, 0.98, -0.38);
    lampPost.castShadow = true;
    const lampArm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.06), darkWoodMat);
    lampArm.position.set(0.25, 1.62, -0.38);
    const lantern = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.07, 0.2, 6),
      stdMat(0xfef08a, 0.25, 0.08, { emissive: 0xf59e0b, emissiveIntensity: 0.9 })
    );
    lantern.position.set(0.08, 1.46, -0.38);
    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.08, 6), darkWoodMat);
    lanternCap.position.set(0.08, 1.59, -0.38);
    pier.add(lampPost, lampArm, lantern, lanternCap);

    // 木桶與斜放釣竿
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.26, 8), darkWoodMat);
    bucket.position.set(0.28, 0.5, 0.18);
    bucket.castShadow = true;
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.028, 1.45, 6), darkWoodMat);
    rod.position.set(-0.36, 0.56, 0.18);
    rod.rotation.z = 1.18;
    rod.rotation.y = 0.25;
    pier.add(bucket, rod);
    g.add(pier);

    // 動態游魚容器
    if (this.pondWaterMesh) this.pondWaterMesh.userData.noMerge = true;
    this.pondFishGroup = new THREE.Group();
    this.pondFishGroup.userData.noMerge = true;
    this.pondFishActors = [];
    this._lastPondSig = "";
    g.add(this.pondFishGroup);

    // 隱形互動與建造選取盒（尺寸與林場相近）
    const pondHit = new THREE.Mesh(new THREE.BoxGeometry(4.1, 1.2, 4.1), new THREE.MeshBasicMaterial({ visible: false }));
    pondHit.position.y = 0.6;
    g.add(pondHit);
    this._registerHit(pondHit, "pond", { buildId: "pond" });

    mergeStaticGroup(g);
    this.islandGroup.add(g);
  }

  _buildCampfireZone() {
    const g = new THREE.Group();
    g.position.set(3.4, 0, -7.2);
    this.campfireGroup = g;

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

    // 柔和漸層發光火焰（交叉火舌光暈＋平滑內芯，無圓錐生硬稜角）
    this.flameParts = [];
    const flameMat = new THREE.MeshBasicMaterial({
      map: TEX.flame,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    for (let i = 0; i < 3; i++) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.18), flameMat);
      plane.position.set(0, 0.58, 0);
      plane.rotation.y = (i / 3) * Math.PI;
      g.add(plane);
      this.flameParts.push(plane);
    }
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 10),
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    core.scale.set(0.85, 1.45, 0.85);
    core.position.y = 0.38;
    g.add(core);
    this.flameParts.push(core);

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
    this.kitchenGroup.position.set(1.48, 0, -0.18);

    const aluMat = stdMat(0xdbe4ee, 0.34, 0.72, { map: TEX.metalBrushed });
    const darkAluMat = stdMat(0x475569, 0.42, 0.65, { map: TEX.metalBrushed });
    const coatOliveMat = stdMat(0x4f6f52, 0.72, 0.12, { map: TEX.enamelCoat });
    const coatSandMat = stdMat(0xd6c3a5, 0.74, 0.08, { map: TEX.enamelCoat });
    const bambooMat = stdMat(0xffffff, 0.68, 0.04, { map: TEX.bambooTop });
    const ironMat = stdMat(0xffffff, 0.62, 0.45, { map: TEX.castIron });
    const rubberMat = stdMat(0x1e293b, 0.92, 0.02);

    // 1. 折疊鋁合金桌腳與 X 型交叉支架
    const legCoords = [[-0.62, -0.34], [0.62, -0.34], [-0.62, 0.34], [0.62, 0.34]];
    legCoords.forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 8), aluMat);
      leg.position.set(lx, 0.36, lz);
      leg.castShadow = true;
      this.kitchenGroup.add(leg);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.044, 0.05, 8), rubberMat);
      foot.position.set(lx, 0.025, lz);
      this.kitchenGroup.add(foot);
    });
    [-0.62, 0.62].forEach((sx) => {
      const braceA = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.76), darkAluMat);
      braceA.position.set(sx, 0.36, 0);
      braceA.rotation.x = 0.62;
      this.kitchenGroup.add(braceA);
      const braceB = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.026, 0.76), darkAluMat);
      braceB.position.set(sx, 0.36, 0);
      braceB.rotation.x = -0.62;
      this.kitchenGroup.add(braceB);
    });

    // 2. 下層軍綠粉體塗層收納櫃（含前門片與拉鍊手把）
    const cabinet = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.44, 0.62), coatOliveMat);
    cabinet.position.set(-0.28, 0.42, 0);
    cabinet.castShadow = true;
    this.kitchenGroup.add(cabinet);
    const cabFlap = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.34, 0.03), coatSandMat);
    cabFlap.position.set(-0.28, 0.42, 0.315);
    this.kitchenGroup.add(cabFlap);
    const cabHandle = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.03, 0.03), rubberMat);
    cabHandle.position.set(-0.28, 0.5, 0.335);
    this.kitchenGroup.add(cabHandle);

    // 右側下層摺疊置物架
    const lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.035, 0.58), darkAluMat);
    lowerShelf.position.set(0.34, 0.24, 0);
    this.kitchenGroup.add(lowerShelf);

    // 3. 主檯面：左半竹木料理台 + 右半不鏽鋼雙口爐檯面
    const prepTop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.06, 0.76), bambooMat);
    prepTop.position.set(-0.31, 0.73, 0);
    prepTop.castShadow = true;
    prepTop.receiveShadow = true;
    this.kitchenGroup.add(prepTop);

    const stoveBase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.08, 0.74), aluMat);
    stoveBase.position.set(0.36, 0.74, 0);
    stoveBase.castShadow = true;
    this.kitchenGroup.add(stoveBase);

    // 砧板與備料細節
    const cuttingBoard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.34), stdMat(0xf5d0a9, 0.72, 0.03, { map: TEX.bambooTop }));
    cuttingBoard.position.set(-0.32, 0.77, 0.06);
    this.kitchenGroup.add(cuttingBoard);

    // 4. 雙口卡式爐架、旋鈕與三面摺疊擋風板
    [0.2, 0.52].forEach((bx) => {
      const burnerGlow = new THREE.Mesh(
        new THREE.TorusGeometry(0.085, 0.016, 6, 14),
        stdMat(0x38bdf8, 0.2, 0.1, { emissive: 0xf97316, emissiveIntensity: 0.9 })
      );
      burnerGlow.rotation.x = Math.PI / 2;
      burnerGlow.position.set(bx, 0.785, 0.02);
      this.kitchenGroup.add(burnerGlow);

      const grate = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.014, 6, 8), ironMat);
      grate.rotation.x = Math.PI / 2;
      grate.position.set(bx, 0.805, 0.02);
      this.kitchenGroup.add(grate);

      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.03, 10), stdMat(0xd97706, 0.35, 0.5));
      knob.rotation.x = Math.PI / 2;
      knob.position.set(bx, 0.74, 0.38);
      this.kitchenGroup.add(knob);
    });

    const windBack = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.24, 0.025), coatOliveMat);
    windBack.position.set(0.36, 0.89, -0.35);
    this.kitchenGroup.add(windBack);
    [-0.32, 0.32].forEach((wx) => {
      const windSide = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.24, 0.52), coatOliveMat);
      windSide.position.set(0.36 + wx, 0.89, -0.09);
      this.kitchenGroup.add(windSide);
    });

    // 5. 鑄鐵荷蘭鍋 + 平底煎鍋
    const dutchOven = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 0.16, 12), ironMat);
    dutchOven.position.set(0.2, 0.89, 0.02);
    dutchOven.castShadow = true;
    this.kitchenGroup.add(dutchOven);
    const ovenLid = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.025, 12), ironMat);
    ovenLid.position.set(0.2, 0.98, 0.02);
    this.kitchenGroup.add(ovenLid);
    const lidKnob = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), stdMat(0xfbbf24, 0.28, 0.7));
    lidKnob.position.set(0.2, 1.01, 0.02);
    this.kitchenGroup.add(lidKnob);

    const skillet = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.05, 12), ironMat);
    skillet.position.set(0.52, 0.835, 0.02);
    this.kitchenGroup.add(skillet);
    const skilletHandle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.22), bambooMat);
    skilletHandle.position.set(0.52, 0.845, 0.22);
    this.kitchenGroup.add(skilletHandle);

    // 6. 鋁合金高架燈桿、掛鉤廚具與露營掛燈
    const rackPoleL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.82, 8), aluMat);
    rackPoleL.position.set(-0.62, 1.14, -0.32);
    this.kitchenGroup.add(rackPoleL);
    const rackPoleR = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.82, 8), aluMat);
    rackPoleR.position.set(0.02, 1.14, -0.32);
    this.kitchenGroup.add(rackPoleR);
    const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.72, 8), aluMat);
    rackBar.rotation.z = Math.PI / 2;
    rackBar.position.set(-0.3, 1.52, -0.32);
    this.kitchenGroup.add(rackBar);

    [-0.44, -0.28].forEach((ux, idx) => {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), aluMat);
      stem.position.set(ux, 1.4, -0.32);
      this.kitchenGroup.add(stem);
      const head = idx === 0
        ? new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), aluMat)
        : new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.07, 0.012), aluMat);
      head.position.set(ux, 1.29, -0.32);
      this.kitchenGroup.add(head);
    });

    const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.06, 8), coatOliveMat);
    lanternCap.position.set(-0.08, 1.43, -0.32);
    this.kitchenGroup.add(lanternCap);
    const lanternBulb = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.042, 0.1, 8),
      stdMat(0xfef08a, 0.2, 0.1, { emissive: 0xfbbf24, emissiveIntensity: 1.4 })
    );
    lanternBulb.position.set(-0.08, 1.36, -0.32);
    this.kitchenGroup.add(lanternBulb);

    const kitchenHit = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.5, 0.9), new THREE.MeshBasicMaterial({ visible: false }));
    kitchenHit.position.set(0, 0.75, 0);
    this.kitchenGroup.add(kitchenHit);

    mergeStaticGroup(this.kitchenGroup);
    this.kitchenGroup.userData.noMerge = true;
    this.kitchenGroup.visible = false;
    g.add(this.kitchenGroup);

    const hit = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 1.2, 10), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 0.6;
    g.add(hit);
    this._registerHit(hit, "campfire", { buildId: "campfire" });
    this._registerHit(kitchenHit, "campfire", { buildId: "campfire" });

    const fireExclude = new Set([...(this.flameParts || []), ...(this.flameSparks || [])]);
    mergeStaticGroup(g, { excludeSet: fireExclude });
    this.islandGroup.add(g);
  }

  _buildAnimalZone() {
    const g = new THREE.Group();
    g.position.set(-4.4, 0, 6.2);
    g.rotation.y = 0;
    this.firstPastureGroup = g;

    const pasture = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.08, 3.5), stdMat(0xb8f3c6, 0.9, 0.03, { map: TEX.grass }));
    pasture.position.y = 0.04;
    pasture.receiveShadow = true;
    g.add(pasture);
    this.pastureMesh = pasture;

    this.pastureFenceGroup = new THREE.Group();
    g.add(this.pastureFenceGroup);

    const nest = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.16, 6, 12), stdMat(0xdcb45c, 0.92));
    nest.rotation.x = Math.PI / 2;
    nest.position.set(-1.05, 0.18, -0.85);
    g.add(nest);

    // 基礎牧場：小乾草堆
    const hayMat = stdMat(0xeab308, 0.92, 0.02);
    this.hayStarter = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.24, 8), hayMat);
    this.hayStarter.position.set(1.48, 0.2, -1.25);
    this.hayStarter.castShadow = true;
    g.add(this.hayStarter);

    // 升級牧場設施（解鎖 pen_6 / pen_9 後顯示：遮陽木棚、大乾草捆、飲水槽與保溫孵蛋燈）
    this.pastureUpgradeGroup = new THREE.Group();
    const shelterM = stdMat(0x8d5b32, 0.88, 0.04, { map: TEX.wood });
    const roofM = stdMat(0xc27b48, 0.85, 0.04, { map: TEX.wood });

    this.pastureShelterGroup = new THREE.Group();
    [[-0.72, -0.62], [0.72, -0.62], [-0.72, 0.62], [0.72, 0.62]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.35, 0.1), shelterM);
      post.position.set(px, 0.72, pz);
      post.castShadow = true;
      this.pastureShelterGroup.add(post);
    });
    const shelterRoof = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.1, 1.55), roofM);
    shelterRoof.position.set(0, 1.42, 0);
    shelterRoof.rotation.z = -0.14;
    shelterRoof.castShadow = true;
    this.pastureShelterGroup.add(shelterRoof);
    [
      [-0.22, 0.26, -0.05, 0],
      [0.2, 0.26, -0.07, 0.3],
      [-0.01, 0.56, -0.06, -0.2]
    ].forEach(([hx, hy, hz, ry]) => {
      const bale = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 10), hayMat);
      bale.rotation.z = Math.PI / 2;
      bale.rotation.y = ry;
      bale.position.set(hx, hy, hz);
      bale.castShadow = true;
      this.pastureShelterGroup.add(bale);
    });
    this.pastureUpgradeGroup.add(this.pastureShelterGroup);

    // 飲水木槽
    this.pastureTroughGroup = new THREE.Group();
    const trough = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.22, 0.38), shelterM);
    trough.position.set(0, 0.19, 0);
    trough.castShadow = true;
    const troughWater = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.06, 0.28), new THREE.MeshBasicMaterial({ color: 0x54ccf6 }));
    troughWater.position.set(0, 0.28, 0);
    this.pastureTroughGroup.add(trough, troughWater);
    this.pastureUpgradeGroup.add(this.pastureTroughGroup);

    // 保溫孵蛋燈架
    const lampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 1.15, 6), shelterM);
    lampArm.position.set(-1.68, 0.65, -1.35);
    const lampCross = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.05, 0.05), shelterM);
    lampCross.position.set(-1.35, 1.2, -1.1);
    lampCross.rotation.y = -0.4;
    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.18, 8), stdMat(0xd97706, 0.4, 0.4));
    lampShade.position.set(-1.05, 1.1, -0.85);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), stdMat(0xfde047, 0.2, 0.1, { emissive: 0xfbbf24, emissiveIntensity: 1.6 }));
    lampBulb.position.set(-1.05, 1.0, -0.85);
    this.pastureUpgradeGroup.add(lampArm, lampCross, lampShade, lampBulb);
    this.pastureUpgradeGroup.visible = false;
    g.add(this.pastureUpgradeGroup);

    // 恆溫生態牧場設施（解鎖 pen_nursery 後顯示：恆溫玻璃育幼棚＋暖光魔晶＋營養飼料槽）
    this.pastureNurseryGroup = new THREE.Group();
    const nurseryFrameM = stdMat(0xd97706, 0.65, 0.2);
    const nurseryGlassM = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      transparent: true,
      opacity: 0.34,
      roughness: 0.18,
      metalness: 0.05
    });
    const canopyCenter = [-1.05, -0.85];
    [[-0.68, -0.68], [0.68, -0.68], [-0.68, 0.68], [0.68, 0.68]].forEach(([ox, oz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.38, 0.07), nurseryFrameM);
      post.position.set(canopyCenter[0] + ox, 0.72, canopyCenter[1] + oz);
      post.castShadow = true;
      this.pastureNurseryGroup.add(post);
    });
    const canopyRoof = new THREE.Mesh(new THREE.ConeGeometry(1.08, 0.48, 4), nurseryGlassM);
    canopyRoof.position.set(canopyCenter[0], 1.62, canopyCenter[1]);
    canopyRoof.rotation.y = Math.PI / 4;
    this.pastureNurseryGroup.add(canopyRoof);
    const canopyCrystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.14, 0),
      stdMat(0xf59e0b, 0.2, 0.3, { emissive: 0xfbbf24, emissiveIntensity: 1.4 })
    );
    canopyCrystal.position.set(canopyCenter[0], 1.88, canopyCenter[1]);
    this.pastureNurseryGroup.add(canopyCrystal);

    // 自動營養飼料槽（置於牧場左下角）
    this.pastureFeederGroup = new THREE.Group();
    const feederBase = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.24, 0.42), shelterM);
    feederBase.position.set(0, 0.16, 0);
    feederBase.castShadow = true;
    const feederGrain = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.08, 0.3), stdMat(0xfacc15, 0.85));
    feederGrain.position.set(0, 0.28, 0);
    const feederHopper = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.46, 8), stdMat(0xd97706, 0.7, 0.15));
    feederHopper.position.set(-0.22, 0.48, 0);
    feederHopper.castShadow = true;
    this.pastureFeederGroup.add(feederBase, feederGrain, feederHopper);
    this.pastureNurseryGroup.add(this.pastureFeederGroup);

    this.pastureNurseryGroup.visible = false;
    g.add(this.pastureNurseryGroup);

    this.eggsGroup = new THREE.Group();
    this.eggsGroup.position.set(-1.05, 0.2, -0.85);
    g.add(this.eggsGroup);

    this.animalsGroup = new THREE.Group();
    g.add(this.animalsGroup);

    this._pastureTier = -1;
    this._applyPastureTier(0);

    this._registerHit(pasture, "animals", { buildId: "pasture1" });
    this.islandGroup.add(g);

    // 第二牧場（解鎖 pen2_unlock 後顯示：與第一牧場擺正相連於南側草地，可依 pen2_6 / pen2_9 擴建至 8.0x6.6）
    this.secondPastureGroup = new THREE.Group();
    this.secondPastureGroup.position.set(0.4, 0, 6.2);
    this.secondPastureGroup.rotation.y = 0;

    const secondPasture = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.08, 4.2), stdMat(0xb8f3c6, 0.9, 0.03, { map: TEX.grass }));
    secondPasture.position.y = 0.04;
    secondPasture.receiveShadow = true;
    this.secondPastureGroup.add(secondPasture);
    this.secondPastureMesh = secondPasture;

    this.secondPastureFenceGroup = new THREE.Group();
    this.secondPastureGroup.add(this.secondPastureFenceGroup);

    const spNest = nest.clone();
    spNest.position.set(-1.05, 0.18, -0.85);
    this.secondPastureGroup.add(spNest);

    this.spHayStarter = this.hayStarter.clone();
    this.secondPastureGroup.add(this.spHayStarter);

    const spFenceM = stdMat(0xb88655, 0.88, 0.04, { map: TEX.wood });
    this.secondPastureUpgradeGroup = new THREE.Group();
    this.spShelter = this.pastureShelterGroup.clone();
    this.spTrough = this.pastureTroughGroup.clone();
    const spLampArm = lampArm.clone();
    const spLampCross = lampCross.clone();
    const spLampShade = lampShade.clone();
    const spLampBulb = lampBulb.clone();
    this.secondPastureUpgradeGroup.add(this.spShelter, this.spTrough, spLampArm, spLampCross, spLampShade, spLampBulb);
    this.secondPastureUpgradeGroup.visible = false;
    this.secondPastureGroup.add(this.secondPastureUpgradeGroup);

    this.secondPastureNurseryGroup = new THREE.Group();
    [[-0.68, -0.68], [0.68, -0.68], [-0.68, 0.68], [0.68, 0.68]].forEach(([ox, oz]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.38, 0.07), nurseryFrameM);
      post.position.set(canopyCenter[0] + ox, 0.72, canopyCenter[1] + oz);
      post.castShadow = true;
      this.secondPastureNurseryGroup.add(post);
    });
    const spCanopyRoof = canopyRoof.clone();
    const spCanopyCrystal = canopyCrystal.clone();
    this.spFeederGroup = this.pastureFeederGroup.clone();
    this.secondPastureNurseryGroup.add(spCanopyRoof, spCanopyCrystal, this.spFeederGroup);
    this.secondPastureNurseryGroup.visible = false;
    this.secondPastureGroup.add(this.secondPastureNurseryGroup);

    this.secondPastureEggsGroup = new THREE.Group();
    this.secondPastureEggsGroup.position.set(-1.05, 0.2, -0.85);
    this.secondPastureGroup.add(this.secondPastureEggsGroup);

    this.secondPastureAnimalsGroup = new THREE.Group();
    this.secondPastureGroup.add(this.secondPastureAnimalsGroup);
    this._secondPastureTier = -1;
    this._applySecondPastureTier(0);

    this._registerHit(secondPasture, "animals", { buildId: "pasture2" });
    this.secondPastureGroup.visible = false;
    this.islandGroup.add(this.secondPastureGroup);
  }

  _applySecondPastureTier(tier) {
    if (this._secondPastureTier === tier) return;
    this._secondPastureTier = tier;
    const dims = [
      { w: 4.8, d: 4.2 },
      { w: 6.4, d: 5.4 },
      { w: 8.0, d: 6.6 }
    ][tier] || { w: 4.8, d: 4.2 };
    const hw = dims.w * 0.5;
    const hd = dims.d * 0.5;

    this.secondPastureMesh.scale.set(dims.w / 4.8, 1, dims.d / 4.2);
    this.secondPastureBounds = { minX: -(hw - 0.38), maxX: hw - 0.38, minZ: -(hd - 0.38), maxZ: hd - 0.38 };

    clearGroupWithDispose(this.secondPastureFenceGroup);
    const fenceM = stdMat(0xb88655, 0.88, 0.04, { map: TEX.wood });
    const addSpRail = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceM);
      m.position.set(x, y, z);
      m.castShadow = true;
      this.secondPastureFenceGroup.add(m);
    };
    const gateW = Math.max(0.8, (dims.w - 1.2) * 0.5);
    addSpRail(gateW, 0.11, 0.1, -(hw - gateW * 0.5), 0.48, -hd);
    addSpRail(gateW, 0.11, 0.1, hw - gateW * 0.5, 0.48, -hd);
    addSpRail(dims.w, 0.11, 0.1, 0, 0.48, hd);
    addSpRail(0.1, 0.11, dims.d, -hw, 0.48, 0);
    addSpRail(0.1, 0.11, dims.d, hw, 0.48, 0);
    const postCols = tier === 2 ? 8 : tier === 1 ? 7 : 5;
    for (let i = 0; i < postCols; i++) {
      const px = -hw + (i / (postCols - 1)) * dims.w;
      addSpRail(0.14, 0.72, 0.14, px, 0.36, -hd);
      addSpRail(0.14, 0.72, 0.14, px, 0.36, hd);
    }
    mergeStaticGroup(this.secondPastureFenceGroup);

    this.spHayStarter.position.set(hw - 0.52, 0.2, -(hd - 0.5));
    this.spShelter.position.set(hw - 0.95, 0, -(hd - 0.92));
    this.spTrough.position.set(hw - 0.55, 0, hd - 0.5);
    this.spFeederGroup.position.set(-(hw - 0.78), 0, hd - 0.54);

    this.secondPastureDefaultPos = { x: 0.0 + hw, z: 5.2 };
    if (!this.store?.camp?.campLayout?.pasture2) {
      this.secondPastureGroup.position.set(0.0 + hw, 0, 5.2);
    }

    if (this.secondPasturePathStones && this.secondPasturePathStones.length >= 2) {
      const px = this.secondPastureGroup.position.x;
      const pz = this.secondPastureGroup.position.z;
      const pts = [
        [px, pz - (hd + 1.35)],
        [px, pz - (hd + 0.56)]
      ];
      pts.forEach(([sx, sz], i) => {
        const st = this.secondPasturePathStones[i];
        const sy = this.getGrassHeight ? this.getGrassHeight(sx, sz) : 0;
        st.position.set(sx, sy + 0.03, sz);
      });
    }
  }

  _applyPastureTier(tier) {
    if (this._pastureTier === tier) return;
    this._pastureTier = tier;
    const dims = [
      { w: 4.8, d: 4.2 },
      { w: 6.4, d: 5.4 },
      { w: 8.0, d: 6.6 }
    ][tier] || { w: 4.8, d: 4.2 };
    const hw = dims.w * 0.5;
    const hd = dims.d * 0.5;

    this.firstPastureDefaultPos = { x: 0.0 - hw, z: 5.2 };
    if (this.firstPastureGroup && !this.store?.camp?.campLayout?.pasture1) {
      this.firstPastureGroup.position.set(0.0 - hw, 0, 5.2);
      const az = ZONES.find((z) => z.id === "animals");
      if (az) az.pos.set(0.0 - hw, 0, 5.2);
    }

    this.pastureMesh.scale.set(dims.w / 4.0, 1, dims.d / 3.5);
    this.pastureBounds = { minX: -(hw - 0.38), maxX: hw - 0.38, minZ: -(hd - 0.38), maxZ: hd - 0.38 };

    clearGroupWithDispose(this.pastureFenceGroup);
    const fenceM = stdMat(0xb88655, 0.88, 0.04, { map: TEX.wood });
    const addRail = (w, h, d, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), fenceM);
      m.position.set(x, y, z);
      m.castShadow = true;
      this.pastureFenceGroup.add(m);
    };
    const gateW = Math.max(0.8, (dims.w - 1.2) * 0.5);
    addRail(gateW, 0.11, 0.1, -(hw - gateW * 0.5), 0.48, -hd);
    addRail(gateW, 0.11, 0.1, hw - gateW * 0.5, 0.48, -hd);
    addRail(dims.w, 0.11, 0.1, 0, 0.48, hd);
    addRail(0.1, 0.11, dims.d, -hw, 0.48, 0);
    addRail(0.1, 0.11, dims.d, hw, 0.48, 0);

    const postCols = tier === 2 ? 8 : tier === 1 ? 7 : 5;
    for (let i = 0; i < postCols; i++) {
      const px = -hw + (i / (postCols - 1)) * dims.w;
      addRail(0.14, 0.72, 0.14, px, 0.36, -hd);
      addRail(0.14, 0.72, 0.14, px, 0.36, hd);
    }
    mergeStaticGroup(this.pastureFenceGroup);

    this.hayStarter.position.set(hw - 0.52, 0.2, -(hd - 0.5));
    this.pastureShelterGroup.position.set(hw - 0.95, 0, -(hd - 0.92));
    this.pastureTroughGroup.position.set(hw - 0.55, 0, hd - 0.5);
    if (this.pastureFeederGroup) {
      this.pastureFeederGroup.position.set(-(hw - 0.78), 0, hd - 0.54);
    }

    if (this.pasturePathStones && this.pasturePathStones.length >= 2) {
      const px = 0.0 - hw;
      const pz = 5.2;
      const pts = [
        [px, pz - (hd + 1.35)],
        [px, pz - (hd + 0.56)]
      ];
      pts.forEach(([sx, sz], i) => {
        const st = this.pasturePathStones[i];
        const sy = this.getGrassHeight ? this.getGrassHeight(sx, sz) : 0;
        st.position.set(sx, sy + 0.03, sz);
      });
    }
  }

  _buildMerchantZone() {
    const mMeta = this.merchantMeta || { x: -9.8, z: -10.5 };
    const g = new THREE.Group();
    g.position.set(mMeta.x, 0, mMeta.z);
    g.rotation.y = 0.45;
    this.merchantGroup = g;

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

    mergeStaticGroup(g);
    g.traverse((obj) => {
      if (obj.isMesh) this._registerHit(obj, "merchant", { buildId: "merchant" });
    });
    this.islandGroup.add(g);
  }

  _buildAirshipDockZone() {
    const meta = this.airshipDockMeta || { x: -9.24, z: -15.81, ang: -2.10 };
    const g = new THREE.Group();
    g.position.set(meta.x, 0, meta.z);
    g.rotation.y = -meta.ang;

    const woodMat = stdMat(0xd6a472, 0.86, 0.05, { map: TEX.wood });
    const darkWoodMat = stdMat(0x8d5b32, 0.88, 0.05, { map: TEX.wood });

    // 貼合空島邊緣並向外懸空延伸的登艇碼頭（local +X 為向外朝向天空）
    const pier = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.26, 2.5), woodMat);
    pier.position.set(0.8, 0.14, 0);
    pier.receiveShadow = true;
    pier.castShadow = true;
    g.add(pier);

    // 碼頭支撐木樁與斜撐
    for (const [px, pz] of [[-1.3, -1.0], [1.1, -1.0], [3.1, -1.0], [-1.3, 1.0], [1.1, 1.0], [3.1, 1.0]]) {
      const piling = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.95, 7), darkWoodMat);
      piling.position.set(px, 0.42, pz);
      piling.castShadow = true;
      g.add(piling);
    }

    // 碼頭護欄橫木
    for (const pz of [-1.1, 1.1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.09, 0.09), darkWoodMat);
      rail.position.set(0.9, 0.86, pz);
      g.add(rail);
    }

    // 碼頭前端繫留柱與導引燈柱
    for (const pz of [-0.95, 0.95]) {
      const bollard = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.7, 8), darkWoodMat);
      bollard.position.set(3.05, 0.56, pz);
      g.add(bollard);
    }

    const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 6), darkWoodMat);
    lampPost.position.set(-1.1, 1.12, -1.0);
    g.add(lampPost);

    const lantern = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      stdMat(0x38bdf8, 0.2, 0.1, { emissive: 0x0ea5e9, emissiveIntensity: 1.6 })
    );
    lantern.position.set(-1.1, 2.18, -1.0);
    g.add(lantern);

    // 銜接碼頭與飛艇船艙的登艇棧橋
    const gangway = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 1.35), woodMat);
    gangway.position.set(4.55, 0.34, 0);
    gangway.rotation.z = 0.08;
    gangway.castShadow = true;
    g.add(gangway);

    // 繫留繩索（碼頭前端繫留柱 -> 飛艇船艙）
    const ropeMat = stdMat(0xe2e8f0, 0.8, 0.05);
    for (const pz of [-0.95, 0.95]) {
      const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.2, 5), ropeMat);
      rope.rotation.z = Math.PI / 2 - 0.14;
      rope.position.set(4.65, 0.82, pz * 0.86);
      g.add(rope);
    }

    // 停泊在空島旁、與碼頭緊密銜接的巨型 3D 飛艇（與群島大廳同款，放大 4.7 倍並強化細節）
    const airship = new THREE.Group();
    airship.position.set(7.6, 5.1, 0);
    airship.rotation.y = Math.PI / 2 - 0.18;
    airship.scale.setScalar(4.7);

    const envelopeGeo = new THREE.SphereGeometry(0.92, 24, 16);
    envelopeGeo.scale(1.65, 0.78, 0.92);
    const envelope = new THREE.Mesh(
      envelopeGeo,
      stdMat(0xfef3c7, 0.60, 0.06)
    );
    envelope.castShadow = true;
    airship.add(envelope);

    // 氣囊前後黃銅端帽
    const bandMat = stdMat(0xd97706, 0.42, 0.42);
    const noseCap = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), bandMat);
    noseCap.scale.set(0.7, 1, 1);
    noseCap.position.set(1.48, 0, 0);
    airship.add(noseCap);

    // 兩圈橘金環帶（高細分平滑圓環）
    [-0.52, 0.52].forEach((bx) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.06, 10, 24), bandMat);
      band.rotation.y = Math.PI / 2;
      band.scale.set(0.92, 0.78, 1);
      band.position.set(bx, 0, 0);
      airship.add(band);
    });

    // 青綠側翼（附金色前緣飾條）
    const finMat = stdMat(0x0d9488, 0.56, 0.12);
    [-1, 1].forEach((side) => {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.08, 0.64), finMat);
      fin.position.set(-0.7, 0, side * 0.88);
      fin.rotation.x = side * 0.18;
      airship.add(fin);

      const finTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.09, 0.65), bandMat);
      finTrim.position.set(-0.38, 0, side * 0.88);
      finTrim.rotation.x = side * 0.18;
      airship.add(finTrim);
    });

    // 深木船艙（高度與碼頭登艇棧橋對齊，加入艙頂、舷牆與發光舷窗）
    const woodHullMat = stdMat(0x78350f, 0.80, 0.06);
    const woodTrimMat = stdMat(0x92400e, 0.72, 0.10);
    const gondola = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.44, 0.7), woodHullMat);
    gondola.position.set(0, -1.0, 0);
    gondola.castShadow = true;
    airship.add(gondola);

    const gondolaRoof = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.07, 0.76), woodTrimMat);
    gondolaRoof.position.set(0, -0.77, 0);
    airship.add(gondolaRoof);

    const gondolaKeel = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.07, 0.58), woodTrimMat);
    gondolaKeel.position.set(0, -1.23, 0);
    airship.add(gondolaKeel);

    const glassMat = stdMat(0xfef08a, 0.2, 0.2, { emissive: 0xfbbf24, emissiveIntensity: 0.9 });
    const frontWin = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.16, 0.44), glassMat);
    frontWin.position.set(0.73, -0.95, 0);
    airship.add(frontWin);
    [-0.42, 0, 0.42].forEach((wx) => {
      [-1, 1].forEach((side) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.14, 0.03), glassMat);
        win.position.set(wx, -0.96, side * 0.355);
        airship.add(win);
      });
    });

    const strutMat = stdMat(0xcbd5e1, 0.45, 0.2);
    [[-0.44, -0.28], [0.44, -0.28], [-0.44, 0.28], [0.44, 0.28]].forEach(([sx, sz]) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.84, 8), strutMat);
      strut.position.set(sx, -0.54, sz);
      airship.add(strut);
    });

    // 船首探照燈（黃銅燈罩＋發光燈芯）
    const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.12, 10), bandMat);
    lampHousing.rotation.z = Math.PI / 2;
    lampHousing.position.set(0.76, -0.92, 0);
    airship.add(lampHousing);

    const bowLamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 10, 10),
      stdMat(0xfef9c3, 0.2, 0.1, { emissive: 0xfbbf24, emissiveIntensity: 2.0 })
    );
    bowLamp.position.set(0.84, -0.92, 0);
    airship.add(bowLamp);

    // 船尾金色螺旋槳（附中心軸帽）
    const propGroup = new THREE.Group();
    propGroup.position.set(-0.82, -0.96, 0);
    const bladeMat = stdMat(0xfbbf24, 0.3, 0.6);
    const propHub = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), bandMat);
    propGroup.add(
      propHub,
      new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.74, 0.11), bladeMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.11, 0.74), bladeMat)
    );
    airship.add(propGroup);

    propGroup.userData.noMerge = true;
    mergeStaticGroup(airship);
    airship.userData.noMerge = true;
    g.add(airship);
    mergeStaticGroup(g);
    this.airshipMesh = airship;
    this.airshipBaseY = 5.1;
    this.airshipProp = propGroup;
    this.airshipProps = null;

    g.traverse((obj) => {
      if (obj.isMesh) this._registerHit(obj, "airship");
    });
    this.islandGroup.add(g);
  }

  _buildTentInteriorScene() {
    this.tentCtrl = createTentInteriorController({
      scene: this.scene,
      camera: this.camera,
      controls: this.controls,
      canvas: this.canvas,
      store: this.store,
      onOpenChest: () => this.callbacks.onTentObjectClick && this.callbacks.onTentObjectClick("chest"),
      onExit: () => this.setMode("island"),
      onShadowDirty: () => { this._shadowDirty = true; }
    });
    this.tentGroup = this.tentCtrl.tentGroup;
    this.tentFurnMeshes = {};
    this.tentHitMeshes = [];
  }

  _buildLabels() {
    this.labelsContainer.innerHTML = "";
    this.zoneLabels = {};
    ZONES.forEach((z) => {
      const el = document.createElement("button");
      el.type = "button";
      el.className = "world-label";
      setWorldLabelHtml(el, z.iconKey, z.label);
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        this.callbacks.onZoneInteract && this.callbacks.onZoneInteract(z.id);
      });
      this.labelsContainer.appendChild(el);
      this.zoneLabels[z.id] = el;
    });
    const signEl = document.createElement("button");
    signEl.type = "button";
    signEl.className = "sponsor-slogan-sign";
    signEl.style.opacity = "0";
    signEl.style.pointerEvents = "none";
    signEl.addEventListener("click", (e) => {
      e.stopPropagation();
      this.callbacks.onZoneInteract && this.callbacks.onZoneInteract("sponsor_box");
    });
    this.labelsContainer.appendChild(signEl);
    this.sponsorSignEl = signEl;
  }

  setMode(mode) {
    this.mode = mode;
    const inTent = mode === "tent";
    this.islandGroup.visible = !inTent;
    this.clouds.forEach((c) => (c.visible = !inTent));
    if (this.festivalPoints) this.festivalPoints.visible = !inTent;
    if (this.stars) this.stars.visible = !inTent && this.store.skyMode === "night";
    this.labelsContainer.style.display = inTent ? "none" : "block";
    this._shadowDirty = true;
    if (this.renderer && this.renderer.shadowMap) {
      this.renderer.shadowMap.needsUpdate = true;
    }
    if (this.tentCtrl) this.tentCtrl.setActive(inTent);
    if (!inTent) {
      this._applyControlsMode(false);
      this._updateCameraPose();
    }
  }

  getTentFurnitureStatus() {
    return this.tentCtrl ? this.tentCtrl.getBuiltInCatalogStatus() : [];
  }

  placeTentFurniture(id, isCustom = false) {
    if (!this.tentCtrl) return;
    if (isCustom) this.tentCtrl.placeCraftFurnitureInTent(id);
    else this.tentCtrl.togglePlaceFurniture(id);
    this._shadowDirty = true;
  }

  beginTentStorageDragPlace(id, clientX, clientY) {
    return this.tentCtrl?.beginStorageDragPlace ? this.tentCtrl.beginStorageDragPlace(id, clientX, clientY) : null;
  }

  moveTentStorageDragPlace(clientX, clientY) {
    if (this.tentCtrl?.moveStorageDragPlace) this.tentCtrl.moveStorageDragPlace(clientX, clientY);
    this._shadowDirty = true;
  }

  finishTentStorageDragPlace(cancel = false) {
    const res = this.tentCtrl?.finishStorageDragPlace ? this.tentCtrl.finishStorageDragPlace(cancel) : { ok: false };
    this._shadowDirty = true;
    return res;
  }

  syncFromState() {
    const camp = this.store.camp;
    const now = Date.now();
    const tentLv = this.store.getTentLevel ? this.store.getTentLevel() : 1;

    if (this.tentExteriors) {
      [1, 2, 3, 4].forEach((lv) => {
        if (this.tentExteriors[lv]) this.tentExteriors[lv].visible = lv === tentLv;
      });
    }
    if (this.tentCtrl) {
      this.tentCtrl.syncFromState();
      this.tentCtrl.applyLevel(tentLv);
    }
    if (this.zoneLabels && this.zoneLabels.tent) {
      const names = { 1: ["tent", "冒險帳篷"], 2: ["tent", "Lv.2 雙層大帳篷"], 3: ["cabin", "Lv.3 原木小屋"], 4: ["castle", "Lv.4 石砌宅邸"] };
      const inc = this.store.getTentAccumulatedIncome ? this.store.getTentAccumulatedIncome(now) : { coins: 0 };
      const [iconKey, base] = names[tentLv] || ["tent", "冒險帳篷"];
      setWorldLabelHtml(this.zoneLabels.tent, iconKey, base, inc.coins > 0 ? "coin" : "", inc.coins > 0 ? `+${inc.coins}` : "");
    }

    if (this.kitchenGroup) this.kitchenGroup.visible = this.store.hasUpgrade("kitchen");
    if (this.greenhouseGroup) this.greenhouseGroup.visible = this.store.hasGreenhouse();
    if (this.secondFarmGroup) this.secondFarmGroup.visible = this.store.hasSecondFarm();
    if (this.secondGreenhouseGroup) this.secondGreenhouseGroup.visible = this.store.hasGreenhouse2();

    Object.entries(this.tentFurnMeshes).forEach(([id, mesh]) => {
      if (mesh) mesh.visible = camp.placedFurniture.includes(id);
    });

    const plotsSig = `${this.store.hasSecondFarm() ? 1 : 0}|` + this.plotMeshes.map((pm) => {
      if (pm.index >= 12 && !this.store.hasSecondFarm()) return "-";
      const u = this.store.isPlotUnlocked(pm.index) ? 1 : 0;
      const pl = camp.plots[pm.index];
      if (!u) return "L";
      if (!pl || !pl.cropId) return `${pl && pl.watered ? "W" : "E"}`;
      const pr = this.store.getPlotProgress(pl, now);
      return `${pl.cropId}:${pl.watered ? 1 : 0}:${Math.floor(pr.pct * 5)}:${pr.state}`;
    }).join(",");

    if (plotsSig !== this._lastPlotsSig) {
      this._lastPlotsSig = plotsSig;
      this._shadowDirty = true;
      this.plotMeshes.forEach((pm) => {
        if (pm.index >= 12 && !this.store.hasSecondFarm()) return;
        const isUnlocked = this.store.isPlotUnlocked(pm.index);
        const plot = camp.plots[pm.index];
        pm.soil.material.color.setHex(!isUnlocked ? 0x4b5563 : plot.watered ? 0x4b2f1c : 0x6b4428);

        clearGroupWithDispose(pm.cropHolder);

        if (!isUnlocked) {
          const stake = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.1), stdMat(0x64748b));
          stake.position.y = 0.17;
          pm.cropHolder.add(stake);
          return;
        }
        if (!plot || !plot.cropId) return;

        const prog = this.store.getPlotProgress(plot, now);
        const plant = buildCropMesh(plot.cropId, prog);
        pm.cropHolder.add(plant);
      });
    }

    const pastureTier = this.store.hasUpgrade("pen_9") ? 2 : this.store.hasUpgrade("pen_6") ? 1 : 0;
    this._applyPastureTier(pastureTier);
    if (this.pastureUpgradeGroup) this.pastureUpgradeGroup.visible = pastureTier >= 1;
    if (this.pastureNurseryGroup) this.pastureNurseryGroup.visible = this.store.hasNursery();
    const hasSecondPen = this.store.hasSecondPen();
    const secondPastureTier = this.store.hasUpgrade("pen2_9") ? 2 : this.store.hasUpgrade("pen2_6") ? 1 : 0;
    this._applySecondPastureTier(secondPastureTier);
    if (this.secondPastureGroup) this.secondPastureGroup.visible = hasSecondPen;
    if (this.secondPasturePathGroup) this.secondPasturePathGroup.visible = hasSecondPen;
    if (this.secondPastureUpgradeGroup) this.secondPastureUpgradeGroup.visible = secondPastureTier >= 1;
    if (this.secondPastureNurseryGroup) this.secondPastureNurseryGroup.visible = this.store.hasNursery2();

    clearGroupWithDispose(this.eggsGroup);
    if (this.secondPastureEggsGroup) clearGroupWithDispose(this.secondPastureEggsGroup);
    const eggsPen1 = [];
    const eggsPen2 = [];
    camp.incubators.forEach((egg) => {
      if (hasSecondPen && this.secondPastureEggsGroup && egg.pen === 2) eggsPen2.push(egg);
      else eggsPen1.push(egg);
    });
    const renderEggGroup = (eggs, targetGroup) => {
      const n = eggs.length;
      eggs.forEach((egg, i) => {
        const a = ANIMALS[egg.animalId];
        const prog = this.store.getEggProgress(egg, now);
        const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.16, 0), stdMat(prog.ready ? 0xfbbf24 : a.bodyColor, 0.5));
        mesh.scale.set(0.85, 1.2, 0.85);
        let ex = 0;
        let ez = 0;
        if (n === 1) {
          ex = 0; ez = 0;
        } else if (n <= 5) {
          const ang = (i / n) * Math.PI * 2;
          ex = Math.cos(ang) * 0.25;
          ez = Math.sin(ang) * 0.25;
        } else if (i === 0) {
          ex = 0; ez = 0;
        } else if (i <= 4) {
          const ang = ((i - 1) / Math.min(4, n - 1)) * Math.PI * 2;
          ex = Math.cos(ang) * 0.24;
          ez = Math.sin(ang) * 0.24;
        } else {
          const outerCount = n - 5;
          const ang = ((i - 5) / Math.max(1, outerCount)) * Math.PI * 2 + 0.4;
          ex = Math.cos(ang) * 0.44;
          ez = Math.sin(ang) * 0.44;
        }
        mesh.position.set(ex, 0.18, ez);
        mesh.userData.wobble = prog.ready ? 6 : 1.5;
        targetGroup.add(mesh);
      });
    };
    renderEggGroup(eggsPen1, this.eggsGroup);
    if (this.secondPastureEggsGroup) renderEggGroup(eggsPen2, this.secondPastureEggsGroup);

    const prevActors = new Map();
    (this.animalActors || []).forEach((a) => {
      if (a && a.uid) prevActors.set(a.uid, a);
    });
    clearGroupWithDispose(this.animalsGroup);
    if (this.secondPastureAnimalsGroup) clearGroupWithDispose(this.secondPastureAnimalsGroup);
    this.animalActors = [];
    const pb = this.pastureBounds;
    const spb = this.secondPastureBounds || pb;
    const makeSlots = (b) => [
      [b.maxX * 0.45, b.minZ * 0.45], [b.minX * 0.25, b.maxZ * 0.45], [b.maxX * 0.65, b.maxZ * 0.4],
      [b.minX * 0.6, b.maxZ * 0.35], [0.2, -0.15], [b.maxX * 0.72, -0.1],
      [b.minX * 0.65, b.maxZ * 0.68], [0.1, b.maxZ * 0.72], [b.maxX * 0.68, b.maxZ * 0.66]
    ];
    const slots1 = makeSlots(pb);
    const slots2 = makeSlots(spb);
    let idx1 = 0;
    let idx2 = 0;

    camp.animals.forEach((ani, i) => {
      const aCfg = ANIMALS[ani.animalId];
      const prog = this.store.getAnimalProgress(ani, now);
      const prod = this.store.getByproductProgress(ani, now);
      const mesh = buildAnimalMesh(ani.animalId, prog.ready);
      const useSecond = hasSecondPen && this.secondPastureAnimalsGroup && ani.pen === 2;
      const groupNum = useSecond ? 2 : 1;
      const targetGroup = useSecond ? this.secondPastureAnimalsGroup : this.animalsGroup;
      const bounds = useSecond ? spb : pb;
      const slotList = useSecond ? slots2 : slots1;
      const slotIdx = useSecond ? idx2++ : idx1++;
      const [sx, sz] = slotList[slotIdx % slotList.length];
      const uid = ani.uid || `idx_${i}`;
      const prev = prevActors.get(uid);
      const radius = Math.max(0.32, Math.min(0.62, (aCfg?.scale || 0.85) * (prog.ready ? 0.52 : 0.36)));

      let posX = sx;
      let posZ = sz;
      let targetVec;
      let waitTime;
      if (prev && prev.group === groupNum) {
        posX = THREE.MathUtils.clamp(prev.mesh.position.x, bounds.minX, bounds.maxX);
        posZ = THREE.MathUtils.clamp(prev.mesh.position.z, bounds.minZ, bounds.maxZ);
        mesh.position.set(posX, prev.mesh.position.y || 0.08, posZ);
        mesh.rotation.y = prev.mesh.rotation.y || 0;
        targetVec = prev.target ? prev.target.clone() : new THREE.Vector3(posX, 0.08, posZ);
        waitTime = typeof prev.wait === "number" ? prev.wait : 1.5;
      } else {
        mesh.position.set(posX, 0.08, posZ);
        let tx = posX;
        let tz = posZ;
        const spanX = bounds.maxX - bounds.minX;
        const spanZ = bounds.maxZ - bounds.minZ;
        for (let tries = 0; tries < 12; tries++) {
          const cx = bounds.minX + Math.random() * spanX;
          const cz = bounds.minZ + Math.random() * spanZ;
          if (Math.hypot(cx - (-1.05), cz - (-0.85)) < 0.85 + radius) continue;
          if (Math.hypot(cx - posX, cz - posZ) >= 0.7) {
            tx = cx;
            tz = cz;
            break;
          }
        }
        mesh.rotation.y = Math.atan2(tx - posX, tz - posZ);
        targetVec = new THREE.Vector3(tx, 0.08, tz);
        waitTime = 2.0 + Math.random() * 2.5;
      }

      let badgeKey = null;
      if (prod?.ready) badgeKey = "byproduct";
      else if (prog.ready) badgeKey = "ready";
      else if (ani.fedFav) badgeKey = "love";
      else if (ani.fedCount === 0) badgeKey = "hungry";

      if (badgeKey) {
        const sp = makeStatusSprite(badgeKey);
        sp.position.set(0, 1.15, 0);
        mesh.add(sp);
        mesh.userData.statusSprite = sp;
      }

      targetGroup.add(mesh);
      this.animalActors.push({
        uid,
        mesh,
        animalId: ani.animalId,
        radius,
        bounds,
        group: groupNum,
        nestCenter: [-1.05, -0.85],
        target: targetVec,
        wait: waitTime,
        gaitPhase: prev?.gaitPhase ?? Math.random() * Math.PI * 2,
        idleMode: prev?.idleMode ?? (Math.random() < 0.6 ? "graze" : "look"),
        idleTimer: prev?.idleTimer ?? (1.8 + Math.random() * 2.5)
      });
    });

    const readyCrops = camp.plots.filter((p) => this.store.isPlotUnlocked(p.index) && p.cropId && this.store.getPlotProgress(p, now).state === "ready").length;
    const readyEggs = camp.incubators.filter((e) => this.store.getEggProgress(e, now).ready).length;
    const readyAnimals = camp.animals.filter((a) => this.store.getAnimalProgress(a, now).ready).length;
    const readyByproducts = camp.animals.filter((a) => this.store.getByproductProgress(a, now)?.ready).length;

    const [farmIcon, farmName] = this.store.hasSecondFarm()
      ? (this.store.hasGreenhouse() && this.store.hasGreenhouse2() ? ["leaf", "雙區溫室農田"] : ["wheat", "雙區農田"])
      : (this.store.hasGreenhouse() ? ["leaf", "溫室農田"] : ["sprout", "戶外農地"]);
    if (this.zoneLabels.farm) setWorldLabelHtml(this.zoneLabels.farm, farmIcon, farmName, readyCrops > 0 ? "star" : "", readyCrops > 0 ? `${readyCrops}可收` : "");
    const [ranchIcon, ranchName] = this.store.hasSecondPen()
      ? (this.store.hasNursery() && this.store.hasNursery2() ? ["star", "雙區恆溫牧場"] : ["ranch", "雙區牧場"])
      : (this.store.hasNursery() ? ["star", "恆溫牧場"] : ["egg", "孵蛋與牧場"]);
    if (this.zoneLabels.animals) {
      const totalReady = readyEggs + readyAnimals + readyByproducts;
      setWorldLabelHtml(this.zoneLabels.animals, ranchIcon, ranchName, totalReady > 0 ? "star" : "", totalReady > 0 ? `${totalReady}就緒` : "");
    }

    // 同步林場 3D 樹木與標籤
    const forestPlots = camp.forestPlots || [];
    let readyTrees = 0;
    const forestSig = this.forestMeshes.map((fm) => {
      const p = forestPlots[fm.index];
      const unlocked = this.store.isForestPlotUnlocked(fm.index);
      if (!unlocked) return "L";
      if (!p || !p.treeId) return "E";
      const prog = this.store.getForestProgress(p, now);
      if (prog.state === "ready") readyTrees++;
      return `${p.treeId}:${Math.floor((prog.pct || 0) * 5)}:${prog.state}`;
    }).join(",");
    if (forestSig !== this._lastForestSig) {
      this._lastForestSig = forestSig;
      this._shadowDirty = true;
      for (const fm of this.forestMeshes) {
        const p = forestPlots[fm.index];
        const unlocked = this.store.isForestPlotUnlocked(fm.index);
        fm.soil.material.color.setHex(unlocked ? 0x5b3b24 : 0x3b332d);
        clearGroupWithDispose(fm.treeHolder);
        if (unlocked && p && p.treeId) {
          const prog = this.store.getForestProgress(p, now);
          const mesh = this._makeTreeById(p.treeId);
          const s = prog.state === "ready" ? 0.62 : (0.24 + (prog.pct || 0) * 0.36);
          mesh.scale.setScalar(s);
          fm.treeHolder.add(mesh);
        }
      }
    }
    if (this.zoneLabels.forest) {
      setWorldLabelHtml(this.zoneLabels.forest, "tree", "島嶼林場", readyTrees > 0 ? "star" : "", readyTrees > 0 ? `${readyTrees}可採` : "");
    }

    // 同步生態魚池 3D 游魚與標籤
    const pondList = Array.isArray(camp.pond) ? camp.pond : [];
    let readyFish = 0;
    const pondSig = pondList.map((slot) => {
      const prog = this.store.getFishProgress(slot, now);
      if (prog.ready) readyFish++;
      return `${slot.uid}:${slot.fishId}:${prog.ready ? 1 : 0}:${slot.isGolden ? 1 : 0}`;
    }).join(",");
    if (pondSig !== this._lastPondSig && this.pondFishGroup) {
      this._lastPondSig = pondSig;
      this._shadowDirty = true;
      clearGroupWithDispose(this.pondFishGroup);
      this.pondFishActors = [];
      pondList.forEach((slot, idx) => {
        const fDef = FISH[slot.fishId];
        if (!fDef) return;
        const prog = this.store.getFishProgress(slot, now);
        const actor = this._makeFishActor(fDef, prog.ready, Boolean(slot.isGolden));
        const ring = idx % 3;
        const rx = 0.52 + ring * 0.28 + (idx % 2) * 0.08;
        const rz = 0.48 + ring * 0.26 + ((idx + 1) % 2) * 0.07;
        const dir = idx % 2 === 0 ? 1 : -1;
        const phase = (idx / Math.max(1, pondList.length)) * Math.PI * 2 + ring * 0.7;
        const speed = (0.48 + (idx % 4) * 0.14) * (prog.ready ? 1.15 : 0.9);
        const baseY = prog.ready ? 0.23 : 0.19;
        actor.group.position.set(-0.12 + Math.cos(phase) * rx, baseY, 0.1 + Math.sin(phase) * rz);
        this.pondFishGroup.add(actor.group);
        this.pondFishActors.push({
          ...actor,
          rx,
          rz,
          cx: -0.12,
          cz: 0.1,
          dir,
          angle: phase,
          speed,
          baseY,
          isReady: prog.ready,
          wagPhase: idx * 1.4
        });
      });
    }
    if (this.zoneLabels.pond) {
      setWorldLabelHtml(this.zoneLabels.pond, "fish", "生態魚池", readyFish > 0 ? "star" : "", readyFish > 0 ? `${readyFish}可釣` : "");
    }

    // 同步玩家自由擺放的裝飾樹 (placedDecors)
    const decors = Array.isArray(camp.placedDecors) ? camp.placedDecors : [];
    const activeIds = new Set(decors.map((d) => d.uid));
    for (const [uid, entry] of this.placedDecorGroups.entries()) {
      if (!activeIds.has(uid)) {
        clearGroupWithDispose(entry.group);
        this.islandGroup.remove(entry.group);
        this.zoneHitMeshes = this.zoneHitMeshes.filter((m) => m.userData?.buildId !== uid);
        this.placedDecorGroups.delete(uid);
      }
    }
    for (const d of decors) {
      let entry = this.placedDecorGroups.get(d.uid);
      const changed = !entry || entry.treeId !== d.treeId || entry.furnId !== d.furnId;
      if (changed) {
        if (entry) {
          clearGroupWithDispose(entry.group);
          this.islandGroup.remove(entry.group);
          this.zoneHitMeshes = this.zoneHitMeshes.filter((m) => m.userData?.buildId !== d.uid);
        }
        const grp = new THREE.Group();
        const mesh = d.furnId ? buildCraftFurnitureMesh(d.furnId) : this._makeTreeById(d.treeId);
        if (d.furnId && mesh && !mesh.userData?.animate) mergeStaticGroup(mesh);
        mesh.position.set(0, 0, 0);
        grp.add(mesh);
        const hitR = d.furnId ? (CRAFT_FURN_BOUNDS[d.furnId]?.radius || 0.95) : 1.05;
        const hitH = d.furnId === "shop_sponsor_box" ? 2.5 : (d.furnId ? 1.8 : 2.8);
        const hitMesh = new THREE.Mesh(
          new THREE.CylinderGeometry(hitR * 0.92, hitR, hitH, 10),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hitMesh.position.y = hitH * 0.5;
        grp.add(hitMesh);
        this._registerHit(hitMesh, d.furnId === "shop_sponsor_box" ? "sponsor_box" : null, { buildId: d.uid });
        this.islandGroup.add(grp);
        entry = { group: grp, mesh, treeId: d.treeId || null, furnId: d.furnId || null, hitMesh, data: d };
        this.placedDecorGroups.set(d.uid, entry);
      } else {
        entry.data = d;
      }
    }

    this.applyCampLayout();
    let sponsorEntry = null;
    for (const entry of this.placedDecorGroups.values()) {
      if (entry.furnId === "shop_sponsor_box") {
        sponsorEntry = entry;
        break;
      }
    }
    this.sponsorSignAnchor = sponsorEntry ? sponsorEntry.group : null;
    if (this.sponsorSignEl) {
      const slogan = typeof camp.sponsorSlogan === "string" && camp.sponsorSlogan.trim() ? camp.sponsorSlogan.trim() : "歡迎贊助\n點擊投幣";
      if (this.sponsorSignEl.textContent !== slogan) this.sponsorSignEl.textContent = slogan;
    }
  }

  _getPastureDims(penNum) {
    const tier = penNum === 2 ? (this._secondPastureTier >= 0 ? this._secondPastureTier : 0) : (this._pastureTier >= 0 ? this._pastureTier : 0);
    return [
      { w: 4.8, d: 4.2 },
      { w: 6.4, d: 5.4 },
      { w: 8.0, d: 6.6 }
    ][tier] || { w: 4.8, d: 4.2 };
  }

  _getPastureHw(penNum) {
    return this._getPastureDims(penNum).w * 0.5;
  }

  getBuildSpecs() {
    const mMeta = this.merchantMeta || { x: -9.8, z: -10.5 };
    const p1x = this.firstPastureDefaultPos ? this.firstPastureDefaultPos.x : -this._getPastureHw(1);
    const p2x = this.secondPastureDefaultPos ? this.secondPastureDefaultPos.x : this._getPastureHw(2);
    const p1Dims = this._getPastureDims(1);
    const p2Dims = this._getPastureDims(2);
    const specs = {
      tent: { id: "tent", label: "帳篷", group: this.tentExtRoot, radius: 2.15, hl: { shape: "rect", hw: 2.05, hd: 2.05 }, defaultPos: { x: 1.2, z: -11.0, rot: 0 }, zoneId: "tent", visible: () => true },
      campfire: { id: "campfire", label: "營火＆料理", group: this.campfireGroup, radius: 1.85, hl: { shape: "circle", r: 1.35 }, defaultPos: { x: 3.4, z: -7.2, rot: 0 }, zoneId: "campfire", visible: () => true },
      merchant: { id: "merchant", label: "碼頭商店", group: this.merchantGroup, radius: 1.85, hl: { shape: "rect", hw: 1.65, hd: 1.35 }, defaultPos: { x: mMeta.x, z: mMeta.z, rot: 0.45 }, zoneId: "merchant", visible: () => true },
      farm1: { id: "farm1", label: "第一農田", group: this.farmGroup, radius: 2.35, hl: { shape: "rect", hw: 2.52, hd: 2.02 }, pairGroup: "farm", snapStepX: 4.8, snapStepZ: 3.85, defaultPos: { x: -2.4, z: -1.8, rot: 0 }, zoneId: "farm", visible: () => true },
      farm2: { id: "farm2", label: "第二農田", group: this.secondFarmGroup, radius: 2.35, hl: { shape: "rect", hw: 2.52, hd: 2.02 }, pairGroup: "farm", snapStepX: 4.8, snapStepZ: 3.85, defaultPos: { x: 2.4, z: -1.8, rot: 0 }, zoneId: null, visible: () => Boolean(this.store?.hasSecondFarm?.()) },
      pasture1: { id: "pasture1", label: "第一牧場", group: this.firstPastureGroup, radius: 2.55, hl: { shape: "rect", hw: p1Dims.w * 0.5 + 0.14, hd: p1Dims.d * 0.5 + 0.14 }, pairGroup: "pasture", snapStepX: this._getPastureHw(1) + this._getPastureHw(2), snapStepZ: 4.5, defaultPos: { x: p1x, z: 5.2, rot: 0 }, zoneId: "animals", visible: () => true },
      pasture2: { id: "pasture2", label: "第二牧場", group: this.secondPastureGroup, radius: 2.55, hl: { shape: "rect", hw: p2Dims.w * 0.5 + 0.14, hd: p2Dims.d * 0.5 + 0.14 }, pairGroup: "pasture", snapStepX: this._getPastureHw(1) + this._getPastureHw(2), snapStepZ: 4.5, defaultPos: { x: p2x, z: 5.2, rot: 0 }, zoneId: null, visible: () => Boolean(this.store?.hasSecondPen?.()) },
      forest: { id: "forest", label: "島嶼林場", group: this.forestGroup, radius: 2.35, hl: { shape: "rect", hw: 2.12, hd: 2.12 }, defaultPos: { x: 6.6, z: 5.2, rot: 0 }, zoneId: "forest", visible: () => true },
      pond: { id: "pond", label: "生態魚池", group: this.pondGroup, radius: 2.35, hl: { shape: "rect", hw: 2.12, hd: 2.12 }, defaultPos: { x: -3.6, z: -7.2, rot: 0 }, zoneId: "pond", visible: () => true }
    };
    (this.pineTrees || []).forEach((tr) => {
      specs[tr.id] = {
        id: tr.id,
        label: tr.label,
        group: tr.group,
        radius: 0.78,
        hl: { shape: "circle", r: 0.44 },
        pairGroup: "tree",
        snapStepX: 2.25,
        snapStepZ: 2.25,
        defaultPos: tr.defaultPos,
        zoneId: null,
        isTree: true,
        visible: () => !(this.store?.camp?.campLayout?.[tr.id]?.removed)
      };
    });
    this.placedDecorGroups.forEach((entry, uid) => {
      if (entry.furnId) {
        const fMeta = ALL_PLACEABLE_FURNITURE.find((f) => f.id === entry.furnId);
        const bounds = CRAFT_FURN_BOUNDS[entry.furnId];
        const radius = bounds?.radius || 0.95;
        specs[uid] = {
          id: uid,
          label: `${fMeta?.name || "自製家具"}`,
          group: entry.group,
          radius,
          hl: bounds ? { shape: "rect", hw: bounds.halfW + 0.1, hd: bounds.halfD + 0.1 } : { shape: "circle", r: radius },
          defaultPos: { x: entry.data.x, z: entry.data.z, rot: entry.data.rot || 0 },
          zoneId: null,
          isPlacedDecor: true,
          isPlacedFurn: true,
          visible: () => true
        };
      } else {
        const tName = TREES[entry.treeId]?.name || "裝飾樹";
        specs[uid] = {
          id: uid,
          label: `${tName}`,
          group: entry.group,
          radius: 0.78,
          hl: { shape: "circle", r: 0.44 },
          pairGroup: "tree",
          snapStepX: 2.25,
          snapStepZ: 2.25,
          defaultPos: { x: entry.data.x, z: entry.data.z, rot: entry.data.rot || 0 },
          zoneId: null,
          isPlacedDecor: true,
          visible: () => true
        };
      }
    });
    return specs;
  }

  getBuildLayoutOccupiedPads() {
    const specs = this.getBuildSpecs();
    const layout = this.store?.camp?.campLayout || {};
    const pads = [];
    Object.values(specs).forEach((sp) => {
      if (!sp.visible()) return;
      const saved = sp.isPlacedDecor ? null : layout[sp.id];
      const x = saved && Number.isFinite(Number(saved.x)) ? Number(saved.x) : (sp.group ? sp.group.position.x : sp.defaultPos.x);
      const z = saved && Number.isFinite(Number(saved.z)) ? Number(saved.z) : (sp.group ? sp.group.position.z : sp.defaultPos.z);
      const r = sp.radius + 0.45;
      pads.push({ x, z, rx: r, rz: r });
    });
    return pads;
  }

  applyCampLayout() {
    const specs = this.getBuildSpecs();
    const layout = this.store?.camp?.campLayout || {};
    Object.values(specs).forEach((sp) => {
      if (!sp.group) return;
      const saved = sp.isPlacedDecor ? null : layout[sp.id];
      if (sp.isTree) {
        sp.group.visible = !(saved && saved.removed);
        if (!sp.group.visible) return;
      }
      const x = saved && Number.isFinite(Number(saved.x)) ? Number(saved.x) : sp.defaultPos.x;
      const z = saved && Number.isFinite(Number(saved.z)) ? Number(saved.z) : sp.defaultPos.z;
      const rot = saved && Number.isFinite(Number(saved.rot)) ? Number(saved.rot) : sp.defaultPos.rot;
      const baseY = this.getGrassHeight ? this.getGrassHeight(x, z) : 0;
      const y = sp.id === this.buildFloatingId ? baseY + 1.45 : baseY;
      sp.group.position.set(x, y, z);
      sp.group.rotation.y = rot;
      if (sp.zoneId) {
        const zObj = ZONES.find((zn) => zn.id === sp.zoneId);
        if (zObj) zObj.pos.set(x, y, z);
      }
      if (sp.id === "campfire" && this.fireLight) {
        this.fireLight.position.set(x, y + 1.2, z);
      }
    });
    if (this.buildSelectedId) this._updateBuildHighlight();
    if (this.activeFestival && this.mode !== "build") {
      const sig = JSON.stringify(layout);
      if (this._lastFestLayoutSig !== sig) {
        this._lastFestLayoutSig = sig;
        this._rebuildFestivalScenery();
      }
    }
    this._shadowDirty = true;
  }

  setBuildMode(enabled) {
    if (this.mode === "tent" && enabled) return;
    if (!enabled && this.buildFloatingId) {
      const fid = this.buildFloatingId;
      this.buildFloatingId = null;
      this.store.storeDecorTree(fid);
      this.syncFromState();
    }
    this.mode = enabled ? "build" : "island";
    this.buildDragging = false;
    this.buildDragLastValid = null;
    if (this.controls) this.controls.enabled = true;
    if (this.labelsContainer) this.labelsContainer.style.display = enabled ? "none" : "block";
    this.selectBuildItem(null);
    if (!enabled) {
      this._rebuildFestivalScenery();
    }
  }

  selectBuildItem(buildId) {
    if (this.buildFloatingId && buildId !== this.buildFloatingId) {
      const fid = this.buildFloatingId;
      this.buildFloatingId = null;
      this.store.storeDecorTree(fid);
      this.syncFromState();
    }
    const specs = this.getBuildSpecs();
    const spec = buildId && specs[buildId] && specs[buildId].visible() ? specs[buildId] : null;
    this.buildSelectedId = spec ? spec.id : null;
    this._updateBuildHighlight();
    if (this.callbacks.onBuildSelect) {
      const rotDeg = spec && spec.group
        ? ((Math.round((Number(spec.group.rotation.y) || 0) * 180 / Math.PI) % 360) + 360) % 360
        : 0;
      this.callbacks.onBuildSelect(spec ? {
        id: spec.id,
        label: spec.label,
        isTree: Boolean(spec.isTree),
        isPlacedDecor: Boolean(spec.isPlacedDecor),
        isPlacedFurn: Boolean(spec.isPlacedFurn),
        rotDeg
      } : null);
    }
  }

  setSelectedBuildRotationDeg(deg, shouldPersist = true) {
    if (!this.buildSelectedId) return 0;
    const specs = this.getBuildSpecs();
    const sp = specs[this.buildSelectedId];
    if (!sp || !sp.group) return 0;
    const normDeg = ((Math.round(Number(deg) || 0) % 360) + 360) % 360;
    sp.group.rotation.y = normDeg * (Math.PI / 180);
    this._updateBuildHighlight(true);
    if (shouldPersist) this.saveCurrentCampLayout();
    return normDeg;
  }

  rotateSelectedBuildItem() {
    if (!this.buildSelectedId) return 0;
    const specs = this.getBuildSpecs();
    const sp = specs[this.buildSelectedId];
    if (!sp || !sp.group) return 0;
    const curDeg = Math.round((Number(sp.group.rotation.y) || 0) * 180 / Math.PI);
    return this.setSelectedBuildRotationDeg(curDeg + 15, true);
  }

  removeSelectedBuildItem() {
    if (!this.buildSelectedId) return;
    const specs = this.getBuildSpecs();
    const sp = specs[this.buildSelectedId];
    if (!sp || (!sp.isTree && !sp.isPlacedDecor) || !sp.group) return;
    if (sp.isTree) {
      sp.group.visible = false;
      this.saveCurrentCampLayout(sp.id);
      this.store.chopNativePine();
    } else if (sp.isPlacedDecor) {
      this.store.chopDecorTree(sp.id);
      this.syncFromState();
    }
    this.selectBuildItem(null);
  }

  storeSelectedBuildItem() {
    if (!this.buildSelectedId) return;
    const specs = this.getBuildSpecs();
    const sp = specs[this.buildSelectedId];
    if (!sp || !sp.isPlacedDecor) return;
    if (this.buildFloatingId === sp.id) this.buildFloatingId = null;
    this.store.storeDecorTree(sp.id);
    this.syncFromState();
    this.selectBuildItem(null);
  }

  placeDecorItemFromCatalog(itemId) {
    if (this.buildFloatingId) {
      const prevId = this.buildFloatingId;
      this.buildFloatingId = null;
      this.store.storeDecorTree(prevId);
      this.syncFromState();
    }
    const tx = this.controls?.target ? this.controls.target.x : 0;
    const tz = this.controls?.target ? this.controls.target.z : 0;
    const placed = this.store.placeDecorTree(itemId, tx, tz, 0);
    if (!placed || !placed.uid) return null;
    this.buildFloatingId = placed.uid;
    this.syncFromState();
    const sp = this.getBuildSpecs()[placed.uid];
    if (sp && sp.group) {
      const ny = this.getGrassHeight ? this.getGrassHeight(tx, tz) : 0;
      sp.group.position.set(tx, ny + 1.45, tz);
    }
    this.selectBuildItem(placed.uid);
    this._updateBuildHighlight(this.isBuildSpotValid(placed.uid, tx, tz));
    this.store.toast("✨ 物件已懸浮在空中，直接拖曳至空地即可放置");
    return placed.uid;
  }

  _projectClientToIslandGround(clientX, clientY, radius = 1.05) {
    const rect = this.canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return null;
    this.pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const pt = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.buildGroundPlane, pt)) return null;
    const ang = Math.atan2(pt.z, pt.x);
    const scale = this._islandScaleFn ? this._islandScaleFn(ang) : 1.0;
    const maxR = Math.max(4.0, 15.7 * scale - radius * 0.45);
    const dist = Math.hypot(pt.x, pt.z);
    const x = dist > maxR ? (pt.x / dist) * maxR : pt.x;
    const z = dist > maxR ? (pt.z / dist) * maxR : pt.z;
    return { x, z };
  }

  beginStorageDragPlace(itemId, clientX, clientY) {
    if (this.mode !== "build") return null;
    const radius = CRAFT_FURN_BOUNDS[itemId]?.radius || 1.05;
    const projected = this._projectClientToIslandGround(clientX, clientY, radius);
    const px = projected ? projected.x : (this.controls?.target?.x || 0);
    const pz = projected ? projected.z : (this.controls?.target?.z || 0);
    const placed = this.store.placeDecorTree(itemId, px, pz, 0);
    if (!placed || !placed.uid) return null;
    this.syncFromState();
    this.selectBuildItem(placed.uid);
    this._storageDragUid = placed.uid;
    this.buildDragging = true;
    this.buildDragLastValid = null;
    if (this.controls) this.controls.enabled = false;
    const sp = this.getBuildSpecs()[placed.uid];
    if (sp && sp.group) {
      const snapped = this._applyBuildSnap(sp, px, pz);
      const ny = this.getGrassHeight ? this.getGrassHeight(snapped.x, snapped.z) : 0;
      sp.group.position.set(snapped.x, ny, snapped.z);
      if (snapped.snappedRot !== null) sp.group.rotation.y = snapped.snappedRot;
      this._updateBuildHighlight(this.isBuildSpotValid(sp.id, snapped.x, snapped.z));
    }
    return placed.uid;
  }

  moveStorageDragPlace(clientX, clientY) {
    if (this.mode !== "build" || !this._storageDragUid) return;
    const sp = this.getBuildSpecs()[this._storageDragUid];
    if (!sp || !sp.group) return;
    const projected = this._projectClientToIslandGround(clientX, clientY, sp.radius);
    if (!projected) return;
    const snapped = this._applyBuildSnap(sp, projected.x, projected.z);
    const nx = snapped.x;
    const nz = snapped.z;
    const ny = this.getGrassHeight ? this.getGrassHeight(nx, nz) : 0;
    sp.group.position.set(nx, ny, nz);
    if (snapped.snappedRot !== null && Math.abs(sp.group.rotation.y - snapped.snappedRot) > 0.001) {
      sp.group.rotation.y = snapped.snappedRot;
    }
    const valid = this.isBuildSpotValid(sp.id, nx, nz);
    this._shadowDirty = true;
    this._updateBuildHighlight(valid);
  }

  finishStorageDragPlace(cancel = false) {
    if (!this._storageDragUid) return { ok: false, canceled: true };
    const uid = this._storageDragUid;
    this._storageDragUid = null;
    this.buildDragging = false;
    this.buildDragLastValid = null;
    if (this.controls) this.controls.enabled = true;
    const sp = this.getBuildSpecs()[uid];
    const valid = !cancel && sp && sp.group && this.isBuildSpotValid(uid, sp.group.position.x, sp.group.position.z);
    if (!valid) {
      this.selectBuildItem(null);
      this.store.storeDecorTree(uid);
      this.syncFromState();
      if (!cancel) this.store.toast("此處與其他設施重疊或超出邊界，已退回儲藏室");
      return { ok: false, canceled: cancel };
    }
    this.saveCurrentCampLayout();
    this._updateBuildHighlight(true);
    return { ok: true, uid };
  }

  resetCampLayout() {
    this.store.resetCampLayout();
    this.applyCampLayout();
    this.selectBuildItem(null);
    this._rebuildFestivalScenery();
    this._shadowDirty = true;
    this.store.toast("↺ 已恢復預設營地配置");
  }

  _applyBuildSnap(sp, nx, nz) {
    const specs = this.getBuildSpecs();
    let sx = nx;
    let sz = nz;
    let snappedRot = null;

    if (sp.pairGroup) {
      let bestDist = 1.05;
      for (const other of Object.values(specs)) {
        if (other.id === sp.id || !other.visible() || !other.group || other.pairGroup !== sp.pairGroup) continue;
        const ox = other.group.position.x;
        const oz = other.group.position.z;
        const stepX = sp.snapStepX || (sp.radius + other.radius);
        const stepZ = sp.snapStepZ || (sp.radius + other.radius);
        if (Math.hypot(nx - ox, nz - oz) > Math.max(stepX, stepZ) + 1.6) continue;
        const oRot = other.group.rotation.y;
        const c = Math.cos(oRot);
        const s = Math.sin(oRot);
        const candidates = [
          [ox + stepX * c, oz - stepX * s],
          [ox - stepX * c, oz + stepX * s],
          [ox + stepZ * s, oz + stepZ * c],
          [ox - stepZ * s, oz - stepZ * c]
        ];
        for (const [cx, cz] of candidates) {
          const d = Math.hypot(nx - cx, nz - cz);
          if (d < bestDist) {
            bestDist = d;
            sx = cx;
            sz = cz;
            snappedRot = oRot;
          }
        }
      }
    }

    // 軸線微對齊（與同類物件 X 或 Z 軸接近時自動對齊成一列）
    if (snappedRot === null) {
      for (const other of Object.values(specs)) {
        if (other.id === sp.id || !other.visible() || !other.group) continue;
        if (sp.pairGroup && other.pairGroup !== sp.pairGroup) continue;
        if (!sp.pairGroup && Math.hypot(nx - other.group.position.x, nz - other.group.position.z) > 6.5) continue;
        if (Math.abs(sx - other.group.position.x) < 0.32) sx = other.group.position.x;
        if (Math.abs(sz - other.group.position.z) < 0.32) sz = other.group.position.z;
      }
    }

    return { x: sx, z: sz, snappedRot };
  }

  isBuildSpotValid(buildId, x, z) {
    const specs = this.getBuildSpecs();
    const sp = specs[buildId];
    if (!sp) return false;
    const ang = Math.atan2(z, x);
    const scale = this._islandScaleFn ? this._islandScaleFn(ang) : 1.0;
    const maxR = Math.max(4.0, 15.7 * scale - sp.radius * 0.45);
    if (Math.hypot(x, z) > maxR) return false;

    for (const other of Object.values(specs)) {
      if (other.id === buildId || !other.visible() || !other.group) continue;
      const factor = (sp.pairGroup && other.pairGroup === sp.pairGroup) ? 0.78 : 0.88;
      const minDist = (sp.radius + other.radius) * factor;
      if (Math.hypot(x - other.group.position.x, z - other.group.position.z) < minDist) return false;
    }

    const dockMeta = this.airshipDockMeta || { x: -7.1, z: -12.1 };
    if (Math.hypot(x - dockMeta.x, z - dockMeta.z) < sp.radius + 2.4) return false;

    return true;
  }

  saveCurrentCampLayout(removedTreeId = null) {
    const specs = this.getBuildSpecs();
    const prevLayout = this.store?.camp?.campLayout || {};
    const next = {};
    Object.values(specs).forEach((sp) => {
      if (!sp.group) return;
      const px = Math.round(sp.group.position.x * 100) / 100;
      const pz = Math.round(sp.group.position.z * 100) / 100;
      const prot = Math.round(sp.group.rotation.y * 1000) / 1000;
      if (sp.isPlacedDecor) {
        this.store.updateDecorTreeTransform(sp.id, px, pz, prot);
        return;
      }
      const isRemoved = sp.isTree && (sp.id === removedTreeId || !sp.group.visible || Boolean(prevLayout[sp.id]?.removed && !sp.group.visible));
      next[sp.id] = {
        x: px,
        z: pz,
        rot: prot,
        ...(isRemoved ? { removed: true } : {})
      };
    });
    this.store.saveCampLayout(next);
    this._shadowDirty = true;
  }

  _updateBuildHighlight(valid = true) {
    if (!this.buildHighlightMesh) {
      const geo = new THREE.RingGeometry(0.84, 1.0, 36);
      geo.rotateX(-Math.PI / 2);
      const mat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
      this.buildHighlightMesh = new THREE.Mesh(geo, mat);
      this.buildHighlightMesh.visible = false;
      this.islandGroup.add(this.buildHighlightMesh);
    }
    if (!this.buildHighlightRect) {
      const grp = new THREE.Group();
      const mat = new THREE.MeshBasicMaterial({ color: 0x2dd4bf, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
      const unitPlane = new THREE.PlaneGeometry(1, 1);
      unitPlane.rotateX(-Math.PI / 2);
      const edges = Array.from({ length: 4 }, () => {
        const m = new THREE.Mesh(unitPlane, mat);
        grp.add(m);
        return m;
      });
      grp.userData = { mat, edges };
      grp.visible = false;
      this.islandGroup.add(grp);
      this.buildHighlightRect = grp;
    }
    if (this.mode !== "build" || !this.buildSelectedId) {
      this.buildHighlightMesh.visible = false;
      this.buildHighlightRect.visible = false;
      return;
    }
    const sp = this.getBuildSpecs()[this.buildSelectedId];
    if (!sp || !sp.group) {
      this.buildHighlightMesh.visible = false;
      this.buildHighlightRect.visible = false;
      return;
    }
    const col = valid ? 0x2dd4bf : 0xef4444;
    const hlY = (this.getGrassHeight ? this.getGrassHeight(sp.group.position.x, sp.group.position.z) : 0) + 0.14;
    const hl = sp.hl || { shape: "circle", r: sp.radius };
    if (hl.shape === "rect") {
      this.buildHighlightMesh.visible = false;
      this.buildHighlightRect.visible = true;
      this.buildHighlightRect.position.set(sp.group.position.x, hlY, sp.group.position.z);
      this.buildHighlightRect.rotation.y = sp.group.rotation.y || 0;
      const hw = Math.max(0.25, Number(hl.hw) || 1.0);
      const hd = Math.max(0.25, Number(hl.hd) || 1.0);
      const t = 0.11;
      const { mat, edges } = this.buildHighlightRect.userData;
      mat.color.setHex(col);
      // Top & Bottom (along Z)
      edges[0].position.set(0, 0, -hd);
      edges[0].scale.set(hw * 2 + t, 1, t);
      edges[1].position.set(0, 0, hd);
      edges[1].scale.set(hw * 2 + t, 1, t);
      // Left & Right (along X)
      edges[2].position.set(-hw, 0, 0);
      edges[2].scale.set(t, 1, Math.max(0.1, hd * 2 - t));
      edges[3].position.set(hw, 0, 0);
      edges[3].scale.set(t, 1, Math.max(0.1, hd * 2 - t));
    } else {
      this.buildHighlightRect.visible = false;
      this.buildHighlightMesh.visible = true;
      this.buildHighlightMesh.position.set(sp.group.position.x, hlY, sp.group.position.z);
      this.buildHighlightMesh.scale.setScalar(Number(hl.r) || sp.radius);
      this.buildHighlightMesh.material.color.setHex(col);
    }
  }

  _rebuildFestivalScenery() {
    if (!this.activeFestival) return;
    if (this._attachedSnowHolders && this._attachedSnowHolders.length) {
      this._attachedSnowHolders.forEach((h) => {
        clearGroupWithDispose(h);
        if (h.parent) h.parent.remove(h);
      });
      this._attachedSnowHolders = [];
    }
    if (this.festivalGroup) {
      clearGroupWithDispose(this.festivalGroup);
      this.islandGroup.remove(this.festivalGroup);
      this.festivalGroup = null;
    }
    if (this.festivalPoints) {
      this.scene.remove(this.festivalPoints);
      if (this.festivalPoints.geometry) this.festivalPoints.geometry.dispose();
      if (this.festivalPoints.material) this.festivalPoints.material.dispose();
      this.festivalPoints = null;
    }
    if (this.festivalSkyLanterns && this.festivalSkyLanterns.length) {
      this.festivalSkyLanterns.forEach((m) => {
        if (m.parent) m.parent.remove(m);
      });
    }
    this.festivalSkyLanterns = [];
    this._buildFestivalScenery();
  }

  _bindEvents() {
    window.addEventListener("resize", () => this._updateCameraPose());

    let downX = 0;
    let downY = 0;
    let downPointerId = null;
    const groundPt = new THREE.Vector3();

    this.canvas.addEventListener("pointercancel", (e) => {
      if (downPointerId === e.pointerId) downPointerId = null;
    });

    this.canvas.addEventListener("pointerdown", (e) => {
      downPointerId = e.pointerId;
      downX = e.clientX;
      downY = e.clientY;
      if (this.mode !== "build") return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      if (this.buildFloatingId) {
        const sp = this.getBuildSpecs()[this.buildFloatingId];
        if (sp && sp.group) {
          this.buildSelectedId = this.buildFloatingId;
          this.buildDragging = true;
          this.buildDragLastValid = null;
          if (this.controls) this.controls.enabled = false;
          if (this.raycaster.ray.intersectPlane(this.buildGroundPlane, groundPt)) {
            const ang = Math.atan2(groundPt.z, groundPt.x);
            const scale = this._islandScaleFn ? this._islandScaleFn(ang) : 1.0;
            const maxR = Math.max(4.0, 15.7 * scale - sp.radius * 0.45);
            const dist = Math.hypot(groundPt.x, groundPt.z);
            const rawX = dist > maxR ? (groundPt.x / dist) * maxR : groundPt.x;
            const rawZ = dist > maxR ? (groundPt.z / dist) * maxR : groundPt.z;
            const snapped = this._applyBuildSnap(sp, rawX, rawZ);
            const ny = this.getGrassHeight ? this.getGrassHeight(snapped.x, snapped.z) : 0;
            sp.group.position.set(snapped.x, ny + 1.45, snapped.z);
            if (snapped.snappedRot !== null) sp.group.rotation.y = snapped.snappedRot;
            this._updateBuildHighlight(this.isBuildSpotValid(sp.id, snapped.x, snapped.z));
          }
          return;
        }
        this.buildFloatingId = null;
      }

      const zoneHits = this.raycaster.intersectObjects(this.zoneHitMeshes, false);
      const hitBuildId = zoneHits.find((h) => h.object.userData.buildId)?.object.userData.buildId || null;
      if (hitBuildId) {
        if (this.buildSelectedId !== hitBuildId) {
          this.selectBuildItem(hitBuildId);
        }
        const sp = this.getBuildSpecs()[hitBuildId];
        if (sp && sp.group) {
          this.buildDragging = true;
          this.buildDragLastValid = { x: sp.group.position.x, z: sp.group.position.z };
          if (this.controls) this.controls.enabled = false;
        }
      }
    });

    this.canvas.addEventListener("pointermove", (e) => {
      const isFloatingHover = Boolean(this.mode === "build" && this.buildFloatingId && e.pointerType === "mouse");
      if (this.mode !== "build" || (!this.buildDragging && !isFloatingHover) || !this.buildSelectedId) return;
      const rect = this.canvas.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      if (!this.raycaster.ray.intersectPlane(this.buildGroundPlane, groundPt)) return;

      const sp = this.getBuildSpecs()[this.buildSelectedId];
      if (!sp || !sp.group) return;
      const ang = Math.atan2(groundPt.z, groundPt.x);
      const scale = this._islandScaleFn ? this._islandScaleFn(ang) : 1.0;
      const maxR = Math.max(4.0, 15.7 * scale - sp.radius * 0.45);
      const dist = Math.hypot(groundPt.x, groundPt.z);
      const rawX = dist > maxR ? (groundPt.x / dist) * maxR : groundPt.x;
      const rawZ = dist > maxR ? (groundPt.z / dist) * maxR : groundPt.z;
      const snapped = this._applyBuildSnap(sp, rawX, rawZ);
      const nx = snapped.x;
      const nz = snapped.z;
      const baseY = this.getGrassHeight ? this.getGrassHeight(nx, nz) : 0;
      const ny = sp.id === this.buildFloatingId ? baseY + 1.45 : baseY;

      sp.group.position.set(nx, ny, nz);
      if (snapped.snappedRot !== null && Math.abs(sp.group.rotation.y - snapped.snappedRot) > 0.001) {
        sp.group.rotation.y = snapped.snappedRot;
        if (this.callbacks.onBuildSelect) {
          const rotDeg = ((Math.round((snapped.snappedRot || 0) * 180 / Math.PI) % 360) + 360) % 360;
          this.callbacks.onBuildSelect({ id: sp.id, label: sp.label, isTree: Boolean(sp.isTree), rotDeg });
        }
      }
      if (sp.zoneId) {
        const zObj = ZONES.find((zn) => zn.id === sp.zoneId);
        if (zObj) zObj.pos.set(nx, baseY, nz);
      }
      if (sp.id === "campfire" && this.fireLight) {
        this.fireLight.position.set(nx, baseY + 1.2, nz);
      }
      const valid = this.isBuildSpotValid(sp.id, nx, nz);
      this._shadowDirty = true;
      this._updateBuildHighlight(valid);
    });

    this.canvas.addEventListener("pointerup", (e) => {
      if (downPointerId !== e.pointerId) return;
      downPointerId = null;
      if (this.mode === "build") {
        if (this.buildDragging && this.buildSelectedId) {
          const sp = this.getBuildSpecs()[this.buildSelectedId];
          this.buildDragging = false;
          if (this.controls) this.controls.enabled = true;
          if (sp && sp.group) {
            const valid = this.isBuildSpotValid(sp.id, sp.group.position.x, sp.group.position.z);
            if (sp.id === this.buildFloatingId) {
              if (valid) {
                const ly = this.getGrassHeight ? this.getGrassHeight(sp.group.position.x, sp.group.position.z) : 0;
                sp.group.position.y = ly;
                this.buildFloatingId = null;
                this.saveCurrentCampLayout();
                this._updateBuildHighlight(true);
                this.store.toast("✅ 已放置物件");
              } else {
                this._updateBuildHighlight(false);
                this.store.toast("⚠️ 此處與其他設施或邊界重疊，請移至空地再放開");
              }
              this._shadowDirty = true;
              this.buildDragLastValid = null;
              return;
            }
            if (!valid && this.buildDragLastValid) {
              const lx = this.buildDragLastValid.x;
              const lz = this.buildDragLastValid.z;
              const ly = this.getGrassHeight ? this.getGrassHeight(lx, lz) : 0;
              sp.group.position.set(lx, ly, lz);
              if (sp.zoneId) {
                const zObj = ZONES.find((zn) => zn.id === sp.zoneId);
                if (zObj) zObj.pos.set(lx, ly, lz);
              }
              if (sp.id === "campfire" && this.fireLight) {
                this.fireLight.position.set(lx, ly + 1.2, lz);
              }
              this._shadowDirty = true;
              this.store.toast("此處與其他設施或邊界重疊");
            } else {
              this.saveCurrentCampLayout();
            }
            this._updateBuildHighlight(true);
          }
          this.buildDragLastValid = null;
          return;
        }
        if (Math.hypot(e.clientX - downX, e.clientY - downY) <= 8) {
          const rect = this.canvas.getBoundingClientRect();
          this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
          this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
          this.raycaster.setFromCamera(this.pointer, this.camera);
          const zoneHits = this.raycaster.intersectObjects(this.zoneHitMeshes, false);
          const hitBuildId = zoneHits.find((h) => h.object.userData.buildId)?.object.userData.buildId || null;
          this.selectBuildItem(hitBuildId);
        }
        return;
      }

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
    if (this.mode === "tent") return;
    if (this.mode === "build" && this.buildFloatingId) {
      const sp = this.getBuildSpecs()[this.buildFloatingId];
      if (sp && sp.group) {
        const baseY = this.getGrassHeight ? this.getGrassHeight(sp.group.position.x, sp.group.position.z) : 0;
        sp.group.position.y = baseY + 1.45 + Math.sin(this.elapsed * 4.2) * 0.12;
      }
    }
    this.flameParts.forEach((f, i) => {
      const sy = 0.86 + Math.sin(this.elapsed * (8.5 + i * 2.4) + i * 1.3) * 0.18;
      const sxz = 0.94 + Math.cos(this.elapsed * (6 + i * 1.9) + i) * 0.08;
      f.scale.set(sxz, sy, sxz);
      f.rotation.x = Math.sin(this.elapsed * (4.5 + i) + i) * 0.09;
    });
    const lodFar = Boolean(this._lodFar);
    if (!lodFar && this.flameSparks) {
      this.flameSparks.forEach((sp) => {
        const t = (this.elapsed * 0.9 + sp.userData.phase) % 1.4;
        sp.position.y = 0.45 + t * 0.95;
        sp.position.x = sp.userData.baseX + Math.sin(this.elapsed * 5 + sp.userData.phase) * 0.08;
        sp.position.z = sp.userData.baseZ + Math.cos(this.elapsed * 4.5 + sp.userData.phase) * 0.08;
        const s = Math.max(0.05, 1.0 - t / 1.4);
        sp.scale.setScalar(s);
      });
    }
    if (TEX.water) TEX.water.offset.y += dt * 0.85;
    if (!lodFar && this.swayingFlora) {
      this.swayingFlora.forEach((f) => {
        f.group.rotation.z = Math.sin(this.elapsed * 2.1 + f.phase) * f.amp;
        f.group.rotation.x = Math.cos(this.elapsed * 1.6 + f.phase * 0.7) * (f.amp * 0.65);
      });
    }
    if (this.distantIslands) {
      this.distantIslands.forEach((isl) => {
        isl.position.y = isl.userData.baseY + Math.sin(this.elapsed * 0.75 + isl.userData.phase) * 0.35;
      });
    }
    if (!lodFar && this.distantSpinners) {
      this.distantSpinners.forEach((sp) => {
        sp.mesh.rotation.y += dt * sp.speed;
      });
    }
    if (this.festivalPoints && this.festivalPoints.geometry) {
      const posAttr = this.festivalPoints.geometry.getAttribute("position");
      const { mode, speeds, count } = this.festivalPoints.userData;
      for (let i = 0; i < count; i++) {
        let x = posAttr.getX(i);
        let y = posAttr.getY(i);
        const sp = speeds[i] || 1;
        if (mode === "rise") {
          y += dt * sp;
          if (y > 14) y = -1;
        } else {
          y -= dt * sp;
          if (y < -2) y = 16;
        }
        x += Math.sin(this.elapsed * 0.9 + i * 0.7) * dt * 0.25;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;
    }
    if (this.festivalSkyLanterns && this.festivalSkyLanterns.length) {
      this.festivalSkyLanterns.forEach((m) => {
        m.position.y += dt * m.userData.speed;
        m.position.x = m.userData.baseX + Math.sin(this.elapsed * 0.7 + m.userData.phase) * 0.45;
        if (m.position.y > 16) m.position.y = 0.5;
      });
    }
    if (this.placedDecorGroups && this.placedDecorGroups.size > 0) {
      this.placedDecorGroups.forEach((entry) => {
        if (entry?.mesh?.userData?.animate) entry.mesh.userData.animate(this.elapsed);
      });
    }
    if (this.airshipMesh) {
      const baseY = this.airshipBaseY || 2.6;
      this.airshipMesh.position.y = baseY + Math.sin(this.elapsed * 1.35) * 0.14;
      this.airshipMesh.rotation.z = Math.sin(this.elapsed * 0.85) * 0.025;
      this.airshipMesh.rotation.x = Math.cos(this.elapsed * 1.05) * 0.018;
    }
    if (this.airshipProps && this.airshipProps.length) {
      this.airshipProps.forEach((p) => { p.rotation.x += dt * 12; });
    } else if (this.airshipProp) {
      this.airshipProp.rotation.x += dt * 11;
    }
    this.fireLight.intensity = 2.3 + Math.sin(this.elapsed * 11) * 0.45;
    this.crystals.forEach((c, i) => { c.rotation.y += dt * (0.4 + (i % 2) * 0.2); });
    this.clouds.forEach((c) => {
      c.userData.angle += c.userData.speed * dt;
      c.position.x = Math.cos(c.userData.angle) * c.userData.dist;
      c.position.z = Math.sin(c.userData.angle) * c.userData.dist;
    });
    this.eggsGroup.children.forEach((e, i) => { e.rotation.z = Math.sin(this.elapsed * (e.userData.wobble || 1.5) + i) * 0.16; });
    if (this.secondPastureEggsGroup) {
      this.secondPastureEggsGroup.children.forEach((e, i) => { e.rotation.z = Math.sin(this.elapsed * (e.userData.wobble || 1.5) + i) * 0.16; });
    }
    const pb = this.pastureBounds || { minX: -1.62, maxX: 1.62, minZ: -1.36, maxZ: 1.36 };
    this.animalActors.forEach((act, idx) => {
      const bnd = act.bounds || pb;
      const spanX = bnd.maxX - bnd.minX;
      const spanZ = bnd.maxZ - bnd.minZ;
      act.wait -= dt;
      if (act.wait <= 0) {
        let bestX = act.mesh.position.x;
        let bestZ = act.mesh.position.z;
        for (let tries = 0; tries < 14; tries++) {
          const cx = bnd.minX + Math.random() * spanX;
          const cz = bnd.minZ + Math.random() * spanZ;
          if (act.nestCenter && Math.hypot(cx - act.nestCenter[0], cz - act.nestCenter[1]) < 0.85 + act.radius) continue;
          let clear = true;
          for (let j = 0; j < this.animalActors.length; j++) {
            if (j === idx) continue;
            const other = this.animalActors[j];
            if (other.group !== act.group) continue;
            const minSep = act.radius + other.radius + 0.22;
            if (Math.hypot(cx - other.mesh.position.x, cz - other.mesh.position.z) < minSep ||
                Math.hypot(cx - other.target.x, cz - other.target.z) < minSep) {
              clear = false;
              break;
            }
          }
          if (clear) {
            bestX = cx;
            bestZ = cz;
            break;
          }
        }
        act.target.set(bestX, 0.08, bestZ);
        act.wait = 2.4 + Math.random() * 3.2;
      }
      const dx = act.target.x - act.mesh.position.x, dz = act.target.z - act.mesh.position.z;
      const d = Math.hypot(dx, dz);
      const { headGroup, tail, statusSprite, legs, wings, headBaseY, headBaseZ } = act.mesh.userData;
      const aid = act.animalId;
      const isBird = aid === "chicken" || aid === "duck";
      const lerpRate = Math.min(1, dt * 8);

      if (d > 0.12) {
        // 依動物體型與品種設定真實步行速度與步頻（不再跳躍）
        const walkSpeed = aid === "cow" ? 0.5 : aid === "duck" ? 0.56 : aid === "sheep" ? 0.6 : aid === "chicken" ? 0.64 : 0.7;
        const strideFreq = aid === "cow" ? 5.2 : aid === "duck" ? 7.2 : aid === "sheep" ? 6.6 : aid === "chicken" ? 8.8 : 7.8;
        const step = Math.min(d, dt * walkSpeed);
        act.mesh.position.x += (dx / d) * step;
        act.mesh.position.z += (dz / d) * step;
        const desiredYaw = Math.atan2(dx, dz);
        let diff = desiredYaw - act.mesh.rotation.y;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        act.mesh.rotation.y += diff * lerpRate;

        act.gaitPhase = (act.gaitPhase || 0) + dt * strideFreq;
        const p = act.gaitPhase;

        // 雙腳貼地微幅自然起伏，不再離地彈跳
        const strideBob = Math.abs(Math.sin(p)) * (aid === "cow" ? 0.012 : aid === "duck" ? 0.016 : 0.014);
        act.mesh.position.y = 0.08 + strideBob;

        if (isBird) {
          const swing = aid === "duck" ? 0.42 : 0.48;
          if (legs?.l) legs.l.rotation.x = Math.sin(p) * swing;
          if (legs?.r) legs.r.rotation.x = Math.sin(p + Math.PI) * swing;
          // 鴨子左右搖擺步態；雞較穩重帶輕微側傾
          const targetRoll = Math.sin(p) * (aid === "duck" ? 0.12 : 0.045);
          act.mesh.rotation.z += (targetRoll - act.mesh.rotation.z) * lerpRate;

          if (wings?.length) {
            for (const w of wings) {
              w.mesh.rotation.z = w.baseZ + w.side * Math.sin(p) * (aid === "duck" ? 0.08 : 0.04);
            }
          }
          if (headGroup) {
            if (aid === "chicken") {
              // 雞走路時經典的前後點頭節奏
              const bob = Math.sin(p * 2);
              headGroup.position.z = (headBaseZ || 0.15) + bob * 0.032;
              headGroup.position.y = (headBaseY || 0.42) + Math.abs(Math.cos(p)) * 0.012;
              headGroup.rotation.x += (bob * 0.12 - headGroup.rotation.x) * lerpRate;
            } else {
              headGroup.position.z = headBaseZ || 0.15;
              headGroup.position.y = headBaseY || 0.42;
              headGroup.rotation.x += (Math.sin(p * 2) * 0.06 - headGroup.rotation.x) * lerpRate;
            }
            headGroup.rotation.y += (0 - headGroup.rotation.y) * lerpRate;
          }
        } else {
          // 四足動物真實步態：牛為四拍側對角步，羊與豬為對角小跑/快步
          const swing = aid === "cow" ? 0.34 : aid === "sheep" ? 0.4 : 0.44;
          const pFL = p;
          const pBR = aid === "cow" ? p + Math.PI * 0.5 : p;
          const pFR = p + Math.PI;
          const pBL = aid === "cow" ? p + Math.PI * 1.5 : p + Math.PI;
          if (legs?.fl) legs.fl.rotation.x = Math.sin(pFL) * swing;
          if (legs?.br) legs.br.rotation.x = Math.sin(pBR) * swing;
          if (legs?.fr) legs.fr.rotation.x = Math.sin(pFR) * swing;
          if (legs?.bl) legs.bl.rotation.x = Math.sin(pBL) * swing;

          const targetRoll = Math.sin(p) * (aid === "cow" ? 0.035 : 0.045);
          act.mesh.rotation.z += (targetRoll - act.mesh.rotation.z) * lerpRate;

          if (headGroup) {
            headGroup.position.z = headBaseZ || 0.26;
            headGroup.position.y = headBaseY || 0.44;
            const walkHeadX = 0.06 + Math.sin(p * 2) * (aid === "cow" ? 0.055 : 0.075);
            headGroup.rotation.x += (walkHeadX - headGroup.rotation.x) * lerpRate;
            headGroup.rotation.y += (Math.sin(p) * 0.04 - headGroup.rotation.y) * lerpRate;
          }
        }
      } else {
        // 停下時：雙腳平穩回正、身體回平，並切換「低頭吃草 / 啄地 / 拱土」與「抬頭張望」
        act.mesh.position.y += (0.08 - act.mesh.position.y) * lerpRate;
        act.mesh.rotation.z += (0 - act.mesh.rotation.z) * lerpRate;
        if (legs) {
          for (const lp of Object.values(legs)) {
            lp.rotation.x += (0 - lp.rotation.x) * lerpRate;
          }
        }
        if (wings?.length) {
          for (const w of wings) {
            w.mesh.rotation.z += (w.baseZ - w.mesh.rotation.z) * lerpRate;
          }
        }

        act.idleTimer = (act.idleTimer ?? 2.2) - dt;
        if (act.idleTimer <= 0) {
          act.idleMode = act.idleMode === "graze" ? "look" : "graze";
          act.idleTimer = act.idleMode === "graze" ? 2.6 + Math.random() * 2.8 : 1.6 + Math.random() * 2.0;
        }

        const phase = this.elapsed * 2.4 + idx * 1.7;
        if (headGroup) {
          headGroup.position.z += ((headBaseZ ?? headGroup.position.z) - headGroup.position.z) * lerpRate;
          headGroup.position.y += ((headBaseY ?? headGroup.position.y) - headGroup.position.y) * lerpRate;

          let targetHeadX = 0;
          let targetHeadY = 0;
          if (act.idleMode === "graze") {
            if (isBird) {
              // 雞 / 鴨低頭連啄草地、偶爾抬頭吞嚥
              const burst = Math.sin(phase * 2.8);
              targetHeadX = burst > -0.2 ? 0.62 + Math.max(0, Math.sin(phase * 7.5)) * 0.34 : 0.18;
              targetHeadY = Math.sin(phase * 0.9) * 0.24;
            } else if (aid === "pig") {
              // 豬低頭拱土嗅聞
              targetHeadX = 0.56 + Math.sin(phase * 3.8) * 0.14;
              targetHeadY = Math.sin(phase * 2.7) * 0.22;
            } else {
              // 牛 / 羊低頭啃草並左右緩慢掃掠咀嚼
              targetHeadX = 0.68 + Math.sin(phase * 3.6) * 0.08;
              targetHeadY = Math.sin(phase * 0.75) * 0.22;
            }
          } else {
            // 抬頭張望四周
            targetHeadX = 0.04 + Math.sin(phase * 0.9) * 0.06;
            targetHeadY = Math.sin(phase * 0.65) * 0.36;
          }
          headGroup.rotation.x += (targetHeadX - headGroup.rotation.x) * Math.min(1, dt * 5.5);
          headGroup.rotation.y += (targetHeadY - headGroup.rotation.y) * Math.min(1, dt * 4.5);
        }
      }
      if (tail) {
        if (aid === "cow" || aid === "sheep" || aid === "pig") {
          tail.rotation.z = Math.sin(this.elapsed * (d > 0.12 ? 6.5 : 4.2) + idx * 2.1) * 0.32;
        } else if (isBird) {
          tail.rotation.x = Math.sin(this.elapsed * 4.0 + idx) * (d > 0.12 ? 0.12 : 0.05);
        }
      }
      if (statusSprite) {
        statusSprite.position.y = 1.15 + Math.sin(this.elapsed * 3.4 + idx) * 0.06;
      }
    });

    // 動物彼此防重疊分離推力 + 圍欄／孵蛋巢邊界約束
    for (let i = 0; i < this.animalActors.length; i++) {
      for (let j = i + 1; j < this.animalActors.length; j++) {
        const a = this.animalActors[i];
        const b = this.animalActors[j];
        if (a.group !== b.group) continue;
        let dx = b.mesh.position.x - a.mesh.position.x;
        let dz = b.mesh.position.z - a.mesh.position.z;
        let dist = Math.hypot(dx, dz);
        const minSep = a.radius + b.radius + 0.16;
        if (dist < minSep) {
          if (dist < 0.001) { dx = 1; dz = 0; dist = 1; }
          const push = (minSep - dist) * 0.5;
          const nx = dx / dist;
          const nz = dz / dist;
          a.mesh.position.x -= nx * push;
          a.mesh.position.z -= nz * push;
          b.mesh.position.x += nx * push;
          b.mesh.position.z += nz * push;
          if (Math.hypot(a.target.x - b.mesh.position.x, a.target.z - b.mesh.position.z) < minSep ||
              Math.hypot(a.target.x - a.mesh.position.x, a.target.z - a.mesh.position.z) < 0.35) {
            a.target.set(a.mesh.position.x, 0.08, a.mesh.position.z);
            a.wait = Math.max(a.wait, 1.2 + Math.random() * 1.5);
          }
          if (Math.hypot(b.target.x - a.mesh.position.x, b.target.z - a.mesh.position.z) < minSep ||
              Math.hypot(b.target.x - b.mesh.position.x, b.target.z - b.mesh.position.z) < 0.35) {
            b.target.set(b.mesh.position.x, 0.08, b.mesh.position.z);
            b.wait = Math.max(b.wait, 1.2 + Math.random() * 1.5);
          }
        }
      }
    }
    this.animalActors.forEach((act) => {
      const bnd = act.bounds || pb;
      act.mesh.position.x = THREE.MathUtils.clamp(act.mesh.position.x, bnd.minX, bnd.maxX);
      act.mesh.position.z = THREE.MathUtils.clamp(act.mesh.position.z, bnd.minZ, bnd.maxZ);
      if (act.nestCenter) {
        const ndx = act.mesh.position.x - act.nestCenter[0];
        const ndz = act.mesh.position.z - act.nestCenter[1];
        const nd = Math.hypot(ndx, ndz);
        const nestMin = 0.8 + act.radius;
        if (nd < nestMin && nd > 0.001) {
          act.mesh.position.x = act.nestCenter[0] + (ndx / nd) * nestMin;
          act.mesh.position.z = act.nestCenter[1] + (ndz / nd) * nestMin;
        }
      }
      act.target.x = THREE.MathUtils.clamp(act.target.x, bnd.minX, bnd.maxX);
      act.target.z = THREE.MathUtils.clamp(act.target.z, bnd.minZ, bnd.maxZ);
    });
    if (this.pondFishActors && this.pondFishActors.length) {
      for (const fa of this.pondFishActors) {
        fa.angle += dt * fa.speed * fa.dir;
        const x = fa.cx + Math.cos(fa.angle) * fa.rx;
        const z = fa.cz + Math.sin(fa.angle) * fa.rz;
        const vx = -Math.sin(fa.angle) * fa.rx * fa.dir;
        const vz = Math.cos(fa.angle) * fa.rz * fa.dir;
        fa.group.position.set(x, fa.baseY + Math.sin(this.elapsed * 2.6 + fa.wagPhase) * 0.025, z);
        fa.group.rotation.y = Math.atan2(-vz, vx);
        if (!lodFar && fa.tailPivot) {
          fa.tailPivot.rotation.y = Math.sin(this.elapsed * (fa.isReady ? 10.5 : 7.5) + fa.wagPhase) * 0.42;
        }
        if (fa.readyMarker) {
          fa.readyMarker.position.y = 0.48 + Math.sin(this.elapsed * 4.5 + fa.wagPhase) * 0.08;
          fa.readyMarker.rotation.y = this.elapsed * 2.2 + fa.wagPhase;
        }
        if (fa.goldenHalo) {
          fa.goldenHalo.rotation.y = -this.elapsed * 2.4 + fa.wagPhase;
          const hs = 1 + Math.sin(this.elapsed * 5.2 + fa.wagPhase) * 0.08;
          fa.goldenHalo.scale.set(hs, 1, hs);
        }
      }
    }
  }

  _initPerfMonitor() {
    if (typeof window === "undefined") return;
    const ensureEl = () => {
      if (this._perfEl) return this._perfEl;
      const el = document.createElement("div");
      el.id = "campPerfHud";
      el.style.cssText = "position:fixed;left:8px;bottom:68px;z-index:90;padding:4px 8px;border-radius:8px;background:rgba(15,23,42,0.82);border:1px solid rgba(56,189,248,0.45);color:#7dd3fc;font:700 10.5px/1.3 monospace;pointer-events:none;white-space:nowrap;backdrop-filter:blur(4px);";
      document.body.appendChild(el);
      this._perfEl = el;
      return el;
    };
    window.__campPerfStats = () => ({
      fps: Math.round(this._perfFps || 0),
      calls: this.renderer?.info?.render?.calls ?? 0,
      triangles: this.renderer?.info?.render?.triangles ?? 0,
      geometries: this.renderer?.info?.memory?.geometries ?? 0,
      textures: this.renderer?.info?.memory?.textures ?? 0,
      lodFar: Boolean(this._lodFar),
      dpr: Number((this._curDpr || 1).toFixed(2)),
      camDist: this.camera && this.controls ? Number(this.camera.position.distanceTo(this.controls.target).toFixed(1)) : 0
    });
    window.__toggleCampPerf = (force) => {
      const want = typeof force === "boolean" ? force : !this._perfEl || this._perfEl.style.display === "none";
      if (want) {
        const el = ensureEl();
        el.style.display = "block";
      } else if (this._perfEl) {
        this._perfEl.style.display = "none";
      }
      return want;
    };
    try {
      if (new URLSearchParams(window.location.search).get("perf") === "1") {
        window.__toggleCampPerf(true);
      }
    } catch (_) {}
  }

  _updateDistanceLod() {
    if (this.mode !== "island" || !this.camera || !this.controls) return;
    const camDist = this.camera.position.distanceTo(this.controls.target);
    const nextFar = this._lodFar ? camDist > 26 : camDist >= 29;
    if (nextFar === this._lodFar) return;
    this._lodFar = nextFar;
    if (this.swayingFlora) {
      for (let i = 0; i < this.swayingFlora.length; i++) {
        this.swayingFlora[i].group.visible = !nextFar;
      }
    }
    if (this.flameSparks) {
      for (let i = 0; i < this.flameSparks.length; i++) {
        this.flameSparks[i].visible = !nextFar;
      }
    }
  }

  _updateDynamicDpr(activeCam) {
    const wantDpr = (activeCam && this.mode !== "tent") ? this._dragDpr : this._baseDpr;
    if (Math.abs(wantDpr - (this._curDpr || 0)) > 0.01) {
      this._curDpr = wantDpr;
      this.renderer.setPixelRatio(wantDpr);
    }
  }

  _updatePerfHud(nowMs) {
    this._perfFrames = (this._perfFrames || 0) + 1;
    const elapsed = nowMs - (this._perfLastSampleAt || nowMs);
    if (elapsed >= 500) {
      this._perfFps = (this._perfFrames * 1000) / Math.max(1, elapsed);
      this._perfFrames = 0;
      this._perfLastSampleAt = nowMs;
      if (this._perfEl && this._perfEl.style.display !== "none") {
        const st = window.__campPerfStats();
        this._perfEl.textContent = `FPS:${st.fps} | DC:${st.calls} | Tri:${(st.triangles / 1000).toFixed(1)}k | ${st.lodFar ? "FAR" : "NEAR"} | DPR:${st.dpr}`;
      }
    }
  }

  _updateLabelPositions() {
    if (this.mode !== "island") return;
    const w = this._viewportW || window.innerWidth;
    const h = this._viewportH || window.innerHeight;
    const tmp = this._labelTmpVec || (this._labelTmpVec = new THREE.Vector3());
    const cache = this._labelCache || (this._labelCache = new Map());
    ZONES.forEach((z) => {
      const el = this.zoneLabels[z.id];
      if (!el) return;
      tmp.set(z.pos.x, z.labelY ?? 2.2, z.pos.z).project(this.camera);
      const rawX = (tmp.x * 0.5 + 0.5) * w;
      const rawY = (-tmp.y * 0.5 + 0.5) * h;
      const hidden = tmp.z > 1 || rawX < -120 || rawX > w + 120 || rawY < -90 || rawY > h + 90;
      const prev = cache.get(z.id);
      if (hidden) {
        if (!prev || !prev.hidden) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          cache.set(z.id, { hidden: true, x: -9999, y: -9999 });
        }
      } else {
        const padX = Math.min(62, Math.max(46, w * 0.16));
        const minY = w <= 600 ? 108 : 74;
        const maxY = h - 86;
        const clampedX = Math.max(padX, Math.min(w - padX, rawX));
        const clampedY = Math.max(minY, Math.min(maxY, rawY));
        const x = Math.round(clampedX * 2) * 0.5;
        const y = Math.round(clampedY * 2) * 0.5;
        if (!prev || prev.hidden) {
          el.style.opacity = "1";
          el.style.pointerEvents = "auto";
        }
        if (!prev || prev.hidden || Math.abs(x - prev.x) >= 0.5 || Math.abs(y - prev.y) >= 0.5) {
          el.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px)`;
          cache.set(z.id, { hidden: false, x, y });
        }
      }
    });
    if (this.sponsorSignEl) {
      const signEl = this.sponsorSignEl;
      const anchor = this.sponsorSignAnchor;
      const sPrev = cache.get("__sponsor_sign");
      if (!anchor || this.buildMode) {
        if (!sPrev || !sPrev.hidden) {
          signEl.style.opacity = "0";
          signEl.style.pointerEvents = "none";
          cache.set("__sponsor_sign", { hidden: true, x: -9999, y: -9999 });
        }
      } else {
        tmp.set(anchor.position.x, anchor.position.y + 2.65, anchor.position.z).project(this.camera);
        if (tmp.z > 1) {
          if (!sPrev || !sPrev.hidden) {
            signEl.style.opacity = "0";
            signEl.style.pointerEvents = "none";
            cache.set("__sponsor_sign", { hidden: true, x: -9999, y: -9999 });
          }
        } else {
          const sx = Math.round((tmp.x * 0.5 + 0.5) * w * 2) * 0.5;
          const sy = Math.round((-tmp.y * 0.5 + 0.5) * h * 2) * 0.5;
          if (!sPrev || sPrev.hidden) {
            signEl.style.opacity = "1";
            signEl.style.pointerEvents = "auto";
          }
          if (!sPrev || sPrev.hidden || Math.abs(sx - sPrev.x) >= 0.5 || Math.abs(sy - sPrev.y) >= 0.5) {
            signEl.style.transform = `translate(-50%, -100%) translate(${sx}px, ${sy}px)`;
            cache.set("__sponsor_sign", { hidden: false, x: sx, y: sy });
          }
        }
      }
    }
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const rawDt = this.clock.getDelta();
    if (this._contextLost || document.visibilityState === "hidden") return;

    const nowMs = performance.now();
    this._accumDt = Math.min(0.1, (this._accumDt || 0) + rawDt);

    // 彈窗開啟時暫停背景 3D 重繪（拖移擺放除外），讓出 100% GPU 給列表滑動並省電降溫
    if (!this._modalBackdropEl) this._modalBackdropEl = document.getElementById("modalBackdrop");
    const modalOpen = Boolean(this._modalBackdropEl && this._modalBackdropEl.classList.contains("active")) && !document.body.classList.contains("is-storage-dragging");
    if (modalOpen) {
      this._accumDt = 0;
      return;
    }
    const camMoving = (nowMs - (this._lastCamInteractAt || 0) < 280) || this.buildDragging;
    const activeCam = camMoving || this.mode === "tent";
    const minFrameMs = this._isTouch ? (activeCam ? 20 : 33) : 0;
    if (minFrameMs > 0 && (nowMs - (this._lastRenderAt || 0)) < minFrameMs) {
      return;
    }
    this._lastRenderAt = nowMs;
    const dt = Math.min(0.06, this._accumDt);
    this._accumDt = 0;

    this._updateDynamicDpr(camMoving);
    this.elapsed += dt;
    this._updateDistanceLod();
    this._updateAnimations(dt);
    if (this.tentCtrl) this.tentCtrl.update(dt, this.elapsed);
    if (this.controls) {
      if (this.mode !== "tent") {
        const prevX = this.controls.target.x;
        const prevZ = this.controls.target.z;
        const clampedX = THREE.MathUtils.clamp(prevX, -11, 11);
        const clampedZ = THREE.MathUtils.clamp(prevZ, -11, 11);
        if (clampedX !== prevX || clampedZ !== prevZ) {
          this.camera.position.x += clampedX - prevX;
          this.camera.position.z += clampedZ - prevZ;
          this.controls.target.x = clampedX;
          this.controls.target.z = clampedZ;
        }
        if (this.controls.target.y !== 0) {
          this.camera.position.y -= this.controls.target.y;
          this.controls.target.y = 0;
        }
      }
      this.controls.update();
    }

    // 僅在靜態場景實際異動（進出帳篷、種植、放養、建造、擺放家具）時重繪陰影貼圖；動物改由輕量貼地圓影呈現，消除週期掉幀毛刺
    if (this._shadowDirty) {
      this._shadowDirty = false;
      this.renderer.shadowMap.needsUpdate = true;
    }

    const inTent = this.mode === "tent";
    for (let i = 0; i < this.scene.children.length; i++) {
      const ch = this.scene.children[i];
      if (ch.isPoints) {
        ch.visible = !inTent && (ch !== this.stars || this.store?.skyMode === "night");
      }
    }
    if (this.festivalSkyLanterns && this.festivalSkyLanterns.length) {
      for (const m of this.festivalSkyLanterns) m.visible = !inTent;
    }

    this.renderer.render(this.scene, this.camera);
    this._updateLabelPositions();
    this._updatePerfHud(nowMs);
  }
}
