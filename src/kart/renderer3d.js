import * as THREE from "three";
import { buildDetailedKartMesh } from "./karts.js";

export class KartRenderer3D {
  constructor(canvas) {
    this.canvas = canvas;
    const isMobile = (navigator.maxTouchPoints > 0) || window.innerWidth <= 960;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: isMobile ? "default" : "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.5, 820);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.kartMeshes = new Map();
    this.itemBoxMeshes = [];
    this.hazardMeshes = new Map();
    this.projectileMeshes = new Map();
    this.sparkPool = [];
    this.skidPool = [];
    this.skidCursor = 0;

    this.camPos = new THREE.Vector3(0, 6, 12);
    this.camLook = new THREE.Vector3(0, 1, 0);
    this.currentFov = 62;

    this._setupLights();
    this._initSparkPool();
    this._initSkidPool();
    this.resize();
  }

  _setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.25);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
    this.dirLight.position.set(60, 110, 45);
    this.scene.add(this.dirLight);

    this.rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    this.rimLight.position.set(-50, 40, -60);
    this.scene.add(this.rimLight);
  }

  _initSparkPool() {
    const geo = new THREE.SphereGeometry(0.16, 6, 6);
    for (let i = 0; i < 40; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.sparkPool.push({ mesh, life: 0, vx: 0, vy: 0, vz: 0 });
    }
  }

  _initSkidPool() {
    const geo = new THREE.PlaneGeometry(0.28, 1.15);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0x090d16,
      transparent: true,
      opacity: 0.48,
      depthWrite: false
    });
    for (let i = 0; i < 180; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.skidPool.push({ mesh, life: 0 });
    }
  }

  spawnSkidPair(kart) {
    const totalYaw = kart.yaw + (kart.slipAngle || 0);
    const fwdX = Math.sin(totalYaw);
    const fwdZ = Math.cos(totalYaw);
    const rightX = Math.cos(totalYaw);
    const rightZ = -Math.sin(totalYaw);
    const moveAngle = kart.moveYaw !== undefined ? kart.moveYaw : kart.yaw;
    for (const side of [-0.72, 0.72]) {
      const slot = this.skidPool[this.skidCursor];
      this.skidCursor = (this.skidCursor + 1) % this.skidPool.length;
      slot.mesh.position.set(
        kart.pos.x - fwdX * 0.95 + rightX * side,
        kart.pos.y + 0.045,
        kart.pos.z - fwdZ * 0.95 + rightZ * side
      );
      slot.mesh.rotation.y = moveAngle;
      slot.mesh.visible = true;
      slot.life = 2.6;
    }
  }

  spawnSpark(pos, colorHex) {
    for (const sp of this.sparkPool) {
      if (sp.life <= 0) {
        sp.life = 0.28;
        sp.mesh.position.copy(pos);
        sp.mesh.material.color.setHex(colorHex);
        sp.mesh.visible = true;
        sp.vx = (Math.random() - 0.5) * 6;
        sp.vy = 2 + Math.random() * 4;
        sp.vz = (Math.random() - 0.5) * 6;
        break;
      }
    }
  }

  resize() {
    const w = this.canvas.clientWidth || window.innerWidth || 800;
    const h = this.canvas.clientHeight || window.innerHeight || 450;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  clearWorld() {
    while (this.worldGroup.children.length > 0) {
      const child = this.worldGroup.children[0];
      this.worldGroup.remove(child);
    }
    this.kartMeshes.clear();
    this.itemBoxMeshes = [];
    this.hazardMeshes.forEach((m) => this.scene.remove(m));
    this.hazardMeshes.clear();
    this.projectileMeshes.forEach((m) => this.scene.remove(m));
    this.projectileMeshes.clear();
  }

  buildTrackScene(track, mode) {
    this.clearWorld();
    const cfg = track.cfg;

    this.scene.background = new THREE.Color(cfg.skyColor);
    this.scene.fog = new THREE.Fog(cfg.fogColor, cfg.fogNear, cfg.fogFar + 80);

    const cx = (track.bounds.minX + track.bounds.maxX) * 0.5;
    const cz = (track.bounds.minZ + track.bounds.maxZ) * 0.5;
    const groundRadius = Math.max(220, Math.max(track.bounds.spanX, track.bounds.spanZ) * 0.65);

    const { seaTex, groundTex } = this._createEnvTextures(cfg);

    // Base water / lava sea with baked pattern
    const seaGeo = new THREE.PlaneGeometry(1100, 1100);
    const seaMat = new THREE.MeshBasicMaterial({ map: seaTex, color: 0xffffff });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.set(cx, -1.6, cz);
    this.worldGroup.add(sea);

    // Island ground pad under track with baked terrain texture
    const groundGeo = new THREE.CircleGeometry(groundRadius, 48);
    const groundMat = new THREE.MeshLambertMaterial({ map: groundTex, color: 0xffffff });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(cx, -0.35, cz);
    this.worldGroup.add(ground);

    // 2.5D Layered Horizon Panorama Cylinder (1 draw call!)
    this._createHorizonBackdrop(cfg, cx, cz, Math.max(360, groundRadius + 115));

    // Build road & curb geometry from spline samples
    this._buildRoadRibbon(track);
    this._buildElevatedSupports(track);

    // Themed 3D Shortcut Bridges
    const shortcuts = track.shortcuts || cfg.shortcuts || [];
    shortcuts.forEach((sc) => this._buildShortcutBridge(track, sc));

    // Start/Finish Gantry
    this._buildStartGantry(track);

    // Boost pads (metallic frame + glowing chevron texture pointing forward along +Z)
    const boostTex = this._createBoostPadTexture();
    const padFrameGeo = new THREE.BoxGeometry(5.5, 0.08, 6.8);
    const padFrameMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
    const padTopGeo = new THREE.PlaneGeometry(5.0, 6.3);
    padTopGeo.rotateX(-Math.PI / 2);
    padTopGeo.rotateY(Math.PI);
    const padTopMat = new THREE.MeshBasicMaterial({ map: boostTex, side: THREE.DoubleSide });
    track.boostPads.forEach((pad) => {
      const yaw = Math.atan2(pad.tangent.x, pad.tangent.z);
      const grp = new THREE.Group();
      grp.position.copy(pad.pos);
      grp.rotation.y = yaw;
      const frame = new THREE.Mesh(padFrameGeo, padFrameMat);
      frame.position.y = 0.04;
      const top = new THREE.Mesh(padTopGeo, padTopMat);
      top.position.y = 0.09;
      grp.add(frame, top);
      this.worldGroup.add(grp);
    });

    // Item boxes (textured '?' mystery crystal cube)
    if (mode === "item") {
      const itemTex = this._createItemBoxTexture();
      const boxGeo = new THREE.BoxGeometry(1.5, 1.5, 1.5);
      const coreGeo = new THREE.OctahedronGeometry(0.55, 0);
      const coreMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const boxMat = new THREE.MeshPhongMaterial({
        map: itemTex,
        color: 0xffffff,
        emissive: 0xd97706,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: 0.92
      });
      track.itemBoxes.forEach((ib) => {
        const grp = new THREE.Group();
        grp.position.copy(ib.pos);
        const outer = new THREE.Mesh(boxGeo, boxMat);
        const core = new THREE.Mesh(coreGeo, coreMat);
        grp.add(outer, core);
        this.worldGroup.add(grp);
        this.itemBoxMeshes.push({ data: ib, mesh: grp });
      });
    }

    // Scenery props
    this._buildScenery(track);
  }

  _buildShortcutBridge(track, sc) {
    const tid = track.cfg.id;
    const len = sc.start.distanceTo(sc.end);
    if (len < 1) return;
    const mid = sc.start.clone().add(sc.end).multiplyScalar(0.5);
    const angle = Math.atan2(sc.end.x - sc.start.x, sc.end.z - sc.start.z);

    const palette = tid === "coral"
      ? { deck: 0xb45309, rail: 0x38bdf8, post: 0xfef08a, strip: 0x22d3ee }
      : tid === "volcano"
        ? { deck: 0x292524, rail: 0xf97316, post: 0x44403c, strip: 0xfbbf24 }
        : tid === "sakura"
          ? { deck: 0x57534e, rail: 0xf472b6, post: 0xfef08a, strip: 0xf9a8d4 }
          : tid === "highway"
            ? { deck: 0x334155, rail: 0xef4444, post: 0xf8fafc, strip: 0x38bdf8 }
            : tid === "glacier"
              ? { deck: 0x93c5fd, rail: 0xf8fafc, post: 0x38bdf8, strip: 0xe0f2fe }
              : tid === "desert"
                ? { deck: 0xb45309, rail: 0xfde68a, post: 0x78350f, strip: 0xf59e0b }
                : tid === "forest"
                  ? { deck: 0x78350f, rail: 0x4ade80, post: 0x451a03, strip: 0x86efac }
                  : tid === "harbor"
                    ? { deck: 0x475569, rail: 0xfacc15, post: 0xef4444, strip: 0x38bdf8 }
                    : { deck: 0x0f172a, rail: 0x22d3ee, post: 0xe879f9, strip: 0xe879f9 };

    const dir = sc.end.clone().sub(sc.start).normalize();
    const scNormal = new THREE.Vector3(-dir.z, 0, dir.x).normalize();
    const halfW = sc.width * 0.5;

    // Trim left/right start & end corners flush along main road outer edges (never overlapping existing road)
    const trimToEdge = (basePt, sideOffset, edgePt, nOut, dirSign) => {
      const p = basePt.clone().addScaledVector(scNormal, sideOffset);
      if (edgePt && nOut) {
        const denom = dir.x * nOut.x + dir.z * nOut.z;
        if (Math.abs(denom) > 0.15) {
          const u = -((p.x - edgePt.x) * nOut.x + (p.z - edgePt.z) * nOut.z) / denom;
          const clampedU = Math.max(-halfW * 2.5, Math.min(halfW * 2.5, u));
          p.addScaledVector(dir, clampedU);
        }
      }
      // Ensure corner never overlaps onto existing road even on tangent/curved exits
      for (let step = 0; step < 30; step++) {
        const pr = track.projectPoint(p.x, p.z, -1, p.y);
        if (Math.abs(pr.lateral) >= pr.halfWidth - 0.02) break;
        p.addScaledVector(dir, dirSign * 0.35);
      }
      return p;
    };

    const sL = trimToEdge(sc.start, -halfW, sc.edge1, sc.nOut1, 1);
    const sR = trimToEdge(sc.start, halfW, sc.edge1, sc.nOut1, 1);
    const eL = trimToEdge(sc.end, -halfW, sc.edge2, sc.nOut2, -1);
    const eR = trimToEdge(sc.end, halfW, sc.edge2, sc.nOut2, -1);

    // Build custom flush-trimmed 3D prism deck (top at y, bottom at y - 0.42)
    const depth = 0.42;
    const sLb = sL.clone(); sLb.y -= depth;
    const sRb = sR.clone(); sRb.y -= depth;
    const eLb = eL.clone(); eLb.y -= depth;
    const eRb = eR.clone(); eRb.y -= depth;

    const dPos = [];
    const dIdx = [];
    const pushQuad = (a, b, c, d) => {
      const base = dPos.length / 3;
      dPos.push(a.x, a.y, a.z, b.x, b.y, b.z, c.x, c.y, c.z, d.x, d.y, d.z);
      dIdx.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    };
    pushQuad(sL, sR, eL, eR);     // top
    pushQuad(sRb, sLb, eRb, eLb); // bottom
    pushQuad(sL, sLb, eL, eLb);   // left wall
    pushQuad(sRb, sR, eRb, eR);   // right wall

    const deckGeo = new THREE.BufferGeometry();
    deckGeo.setAttribute("position", new THREE.Float32BufferAttribute(dPos, 3));
    deckGeo.setIndex(dIdx);
    deckGeo.computeVertexNormals();
    const deckMat = new THREE.MeshLambertMaterial({ color: palette.deck, side: THREE.DoubleSide });
    this.worldGroup.add(new THREE.Mesh(deckGeo, deckMat));

    // Side rails (trimmed between start & end corners, inset 0.8m from road edges)
    const railMat = new THREE.MeshBasicMaterial({ color: palette.rail });
    for (const [pA, pB, inSign] of [[sL, eL, 1], [sR, eR, -1]]) {
      const rLen = pA.distanceTo(pB);
      if (rLen <= 2.0) continue;
      const rMid = pA.clone().add(pB).multiplyScalar(0.5);
      const rYaw = Math.atan2(pB.x - pA.x, pB.z - pA.z);
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, rLen - 1.6), railMat);
      rail.position.copy(rMid).addScaledVector(scNormal, inSign * 0.14);
      rail.position.y += 0.20;
      rail.rotation.y = rYaw;
      this.worldGroup.add(rail);
    }

    const g = new THREE.Group();
    g.position.copy(mid);
    g.rotation.y = angle;

    // Center glowing boost chevrons / guide pads (kept strictly inside shortcut span)
    const padCount = Math.max(2, Math.floor(len / 14));
    const padGeo = new THREE.PlaneGeometry(sc.width * 0.46, 3.0);
    const padMat = new THREE.MeshBasicMaterial({ color: palette.strip, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const innerSpan = Math.max(4, len - halfW * 2.4);
    for (let i = 0; i < padCount; i++) {
      const zOff = -innerSpan * 0.42 + (i / Math.max(1, padCount - 1)) * (innerSpan * 0.84);
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0, 0.025, zOff);
      g.add(pad);
    }

    // Support pilings / piers underneath (skip if over a lower road or too close to ends)
    const postCount = Math.max(2, Math.floor(len / 20));
    const postGeo = new THREE.BoxGeometry(sc.width * 0.72, 0.7, 1.1);
    const postMat = new THREE.MeshLambertMaterial({ color: palette.post });
    const dirX = Math.sin(angle);
    const dirZ = Math.cos(angle);
    for (let i = 0; i < postCount; i++) {
      const zOff = -innerSpan * 0.38 + (i / Math.max(1, postCount - 1)) * (innerSpan * 0.76);
      const wx = mid.x + dirX * zOff;
      const wz = mid.z + dirZ * zOff;
      let overRoad = false;
      for (let k = 0; k < track.sampleCount; k += 6) {
        const sp = track.samples[k];
        if (sp.point.y >= mid.y - 1.2) continue;
        const dx = wx - sp.point.x;
        const dz = wz - sp.point.z;
        if (dx * dx + dz * dz < (sp.halfWidth + 2.0) ** 2) {
          overRoad = true;
          break;
        }
      }
      if (overRoad) continue;
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(0, -0.55, zOff);
      g.add(post);
    }

    this.worldGroup.add(g);
  }

  _buildRoadRibbon(track) {
    const samples = track.samples;
    const N = samples.length;
    const cfg = track.cfg;

    const roadPositions = [];
    const roadUvs = [];
    const roadIndices = [];
    const curbPositions = [];
    const curbColors = [];
    const curbIndices = [];

    const colA = new THREE.Color(cfg.shoulderColorA);
    const colB = new THREE.Color(cfg.shoulderColorB);

    const lRoadPts = [];
    const rRoadPts = [];
    const lCurbPts = [];
    const rCurbPts = [];

    for (let i = 0; i < N; i++) {
      const sp = samples[i];
      const hw = sp.halfWidth;
      const cw = hw + 1.1;
      lRoadPts.push(sp.point.clone().addScaledVector(sp.normal, -hw));
      rRoadPts.push(sp.point.clone().addScaledVector(sp.normal, hw));
      lCurbPts.push(sp.point.clone().addScaledVector(sp.normal, -cw));
      rCurbPts.push(sp.point.clone().addScaledVector(sp.normal, cw));
    }

    // Clamp inner-edge vertices cleanly at turn apexes so no triangle ever folds backward
    const clampInnerApex = (pts) => {
      for (let i = 1; i < N; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const tang = samples[i].tangent;
        const fwd = (curr.x - prev.x) * tang.x + (curr.z - prev.z) * tang.z;
        if (fwd < 0) {
          curr.x = prev.x;
          curr.z = prev.z;
        }
      }
    };
    clampInnerApex(lRoadPts);
    clampInnerApex(rRoadPts);
    clampInnerApex(lCurbPts);
    clampInnerApex(rCurbPts);

    for (let i = 0; i <= N; i++) {
      const idx = i % N;
      const lRoad = lRoadPts[idx];
      const rRoad = rRoadPts[idx];
      roadPositions.push(lRoad.x, lRoad.y + 0.02, lRoad.z);
      roadPositions.push(rRoad.x, rRoad.y + 0.02, rRoad.z);
      const vCoord = i * 0.22;
      roadUvs.push(0, vCoord, 1, vCoord);

      const lCurb = lCurbPts[idx];
      const rCurb = rCurbPts[idx];
      // Two separate outer shoulder strips: [lCurb..lRoad] and [rRoad..rCurb] (never passing under/over road)
      curbPositions.push(
        lCurb.x, lCurb.y + 0.01, lCurb.z,
        lRoad.x, lRoad.y + 0.01, lRoad.z,
        rRoad.x, rRoad.y + 0.01, rRoad.z,
        rCurb.x, rCurb.y + 0.01, rCurb.z
      );

      const c = (Math.floor(i / 4) % 2 === 0) ? colA : colB;
      curbColors.push(
        c.r, c.g, c.b, c.r, c.g, c.b,
        c.r, c.g, c.b, c.r, c.g, c.b
      );

      if (i < N) {
        const b = i * 2;
        roadIndices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        const cb = i * 4;
        // Left shoulder quad
        curbIndices.push(cb, cb + 1, cb + 4, cb + 1, cb + 5, cb + 4);
        // Right shoulder quad
        curbIndices.push(cb + 2, cb + 3, cb + 6, cb + 3, cb + 7, cb + 6);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute("position", new THREE.Float32BufferAttribute(roadPositions, 3));
    roadGeo.setAttribute("uv", new THREE.Float32BufferAttribute(roadUvs, 2));
    roadGeo.setIndex(roadIndices);
    roadGeo.computeVertexNormals();
    const roadTex = this._createAsphaltTexture(cfg.roadColor);
    const roadMat = new THREE.MeshLambertMaterial({
      map: roadTex,
      color: 0xffffff,
      side: THREE.DoubleSide
    });
    this.worldGroup.add(new THREE.Mesh(roadGeo, roadMat));

    const curbGeo = new THREE.BufferGeometry();
    curbGeo.setAttribute("position", new THREE.Float32BufferAttribute(curbPositions, 3));
    curbGeo.setAttribute("color", new THREE.Float32BufferAttribute(curbColors, 3));
    curbGeo.setIndex(curbIndices);
    curbGeo.computeVertexNormals();
    const curbMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    this.worldGroup.add(new THREE.Mesh(curbGeo, curbMat));
  }

  _buildElevatedSupports(track) {
    const samples = track.samples;
    const N = samples.length;
    const cfg = track.cfg;

    // 1. Sloped terrain embankments for ramp approaches (0.2 < y < 2.2)
    //    and solid 3D bridge box-deck + parapets for elevated spans (y >= 2.2)
    const bankPos = [];
    const bankIdx = [];
    const deckPos = [];
    const deckIdx = [];
    const railPos = [];
    const railIdx = [];

    const addQuad = (posArr, idxArr, p0, p1, p2, p3) => {
      const base = posArr.length / 3;
      posArr.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z, p3.x, p3.y, p3.z);
      idxArr.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    };

    const isNearLowerRoad = (wx, wz, curIdx, curY) => {
      for (let j = 0; j < N; j += 4) {
        if (Math.min(Math.abs(curIdx - j), N - Math.abs(curIdx - j)) < 35) continue;
        const other = samples[j];
        if (other.point.y >= curY - 1.0) continue;
        const dx = wx - other.point.x;
        const dz = wz - other.point.z;
        if (dx * dx + dz * dz < (other.halfWidth + 2.2) ** 2) return true;
      }
      return false;
    };

    for (let i = 0; i < N; i++) {
      const a = samples[i];
      const b = samples[(i + 1) % N];
      const maxY = Math.max(a.point.y, b.point.y);
      if (maxY <= 0.22) continue;

      const cwA = a.halfWidth + 1.1;
      const cwB = b.halfWidth + 1.1;
      const laTop = a.point.clone().addScaledVector(a.normal, -cwA); laTop.y -= 0.02;
      const raTop = a.point.clone().addScaledVector(a.normal, cwA);  raTop.y -= 0.02;
      const lbTop = b.point.clone().addScaledVector(b.normal, -cwB); lbTop.y -= 0.02;
      const rbTop = b.point.clone().addScaledVector(b.normal, cwB);  rbTop.y -= 0.02;

      if (maxY < 2.4) {
        // Sloped terrain/rock embankment down to island ground (y = -0.45)
        const baseOutA = cwA + Math.max(1.8, a.point.y * 1.35);
        const baseOutB = cwB + Math.max(1.8, b.point.y * 1.35);
        const laBot = a.point.clone().addScaledVector(a.normal, -baseOutA);
        const raBot = a.point.clone().addScaledVector(a.normal, baseOutA);
        const lbBot = b.point.clone().addScaledVector(b.normal, -baseOutB);
        const rbBot = b.point.clone().addScaledVector(b.normal, baseOutB);
        if (isNearLowerRoad(laBot.x, laBot.z, i, a.point.y)) laBot.copy(laTop);
        if (isNearLowerRoad(raBot.x, raBot.z, i, a.point.y)) raBot.copy(raTop);
        if (isNearLowerRoad(lbBot.x, lbBot.z, i, b.point.y)) lbBot.copy(lbTop);
        if (isNearLowerRoad(rbBot.x, rbBot.z, i, b.point.y)) rbBot.copy(rbTop);
        laBot.y = -0.45; raBot.y = -0.45; lbBot.y = -0.45; rbBot.y = -0.45;

        addQuad(bankPos, bankIdx, laTop, laBot, lbTop, lbBot);
        addQuad(bankPos, bankIdx, raBot, raTop, rbBot, rbTop);
      } else {
        // Solid 3D viaduct bridge deck (thickness 0.9m) + low side parapets
        const depth = 0.9;
        const laBot = laTop.clone(); laBot.y -= depth;
        const raBot = raTop.clone(); raBot.y -= depth;
        const lbBot = lbTop.clone(); lbBot.y -= depth;
        const rbBot = rbTop.clone(); rbBot.y -= depth;

        // Left wall, right wall, underside soffit
        addQuad(deckPos, deckIdx, laTop, laBot, lbTop, lbBot);
        addQuad(deckPos, deckIdx, raBot, raTop, rbBot, rbTop);
        addQuad(deckPos, deckIdx, laBot, raBot, lbBot, rbBot);

        // Low side parapet walls (0.45m high)
        const laRail = laTop.clone(); laRail.y += 0.45;
        const raRail = raTop.clone(); raRail.y += 0.45;
        const lbRail = lbTop.clone(); lbRail.y += 0.45;
        const rbRail = rbTop.clone(); rbRail.y += 0.45;
        addQuad(railPos, railIdx, laRail, laTop, lbRail, lbTop);
        addQuad(railPos, railIdx, raTop, raRail, rbTop, rbRail);
      }
    }

    if (bankPos.length > 0) {
      const bankGeo = new THREE.BufferGeometry();
      bankGeo.setAttribute("position", new THREE.Float32BufferAttribute(bankPos, 3));
      bankGeo.setIndex(bankIdx);
      bankGeo.computeVertexNormals();
      const bankMat = new THREE.MeshLambertMaterial({ color: cfg.groundColor, side: THREE.DoubleSide });
      this.worldGroup.add(new THREE.Mesh(bankGeo, bankMat));
    }

    if (deckPos.length > 0) {
      const deckGeo = new THREE.BufferGeometry();
      deckGeo.setAttribute("position", new THREE.Float32BufferAttribute(deckPos, 3));
      deckGeo.setIndex(deckIdx);
      deckGeo.computeVertexNormals();
      const deckMat = new THREE.MeshLambertMaterial({
        color: cfg.id === "neon" ? 0x1e293b : cfg.id === "volcano" ? 0x44403c : 0x94a3b8,
        side: THREE.DoubleSide
      });
      this.worldGroup.add(new THREE.Mesh(deckGeo, deckMat));
    }

    if (railPos.length > 0) {
      const railGeo = new THREE.BufferGeometry();
      railGeo.setAttribute("position", new THREE.Float32BufferAttribute(railPos, 3));
      railGeo.setIndex(railIdx);
      railGeo.computeVertexNormals();
      const railMat = new THREE.MeshLambertMaterial({ color: cfg.shoulderColorA, side: THREE.DoubleSide });
      this.worldGroup.add(new THREE.Mesh(railGeo, railMat));
    }

    // 2. Concrete/steel bridge piers under elevated spans (skipping if overlapping a lower road or shortcut)
    const pierMat = new THREE.MeshLambertMaterial({
      color: cfg.id === "neon" ? 0x334155 : cfg.id === "volcano" ? 0x292524 : 0xcbd5e1
    });
    const footMat = new THREE.MeshLambertMaterial({ color: 0x475569 });

    for (let i = 0; i < N; i += 24) {
      const sp = samples[i];
      if (sp.point.y < 2.4) continue;

      // Ensure pier does not land on a lower road segment or shortcut
      let blockedByLowerRoad = false;
      for (let j = 0; j < N; j += 4) {
        if (Math.min(Math.abs(i - j), N - Math.abs(i - j)) < 40) continue;
        const other = samples[j];
        if (other.point.y >= sp.point.y - 1.5) continue;
        const dx = sp.point.x - other.point.x;
        const dz = sp.point.z - other.point.z;
        if (dx * dx + dz * dz < (other.halfWidth + 4.0) ** 2) {
          blockedByLowerRoad = true;
          break;
        }
      }
      if (!blockedByLowerRoad && track.shortcuts) {
        for (const sc of track.shortcuts) {
          const abx = sc.end.x - sc.start.x;
          const abz = sc.end.z - sc.start.z;
          const lenSq = abx * abx + abz * abz;
          if (lenSq < 0.01) continue;
          const t = Math.max(0, Math.min(1, ((sp.point.x - sc.start.x) * abx + (sp.point.z - sc.start.z) * abz) / lenSq));
          const cx = sc.start.x + abx * t;
          const cz = sc.start.z + abz * t;
          if (Math.hypot(sp.point.x - cx, sp.point.z - cz) < sc.width * 0.5 + 3.5) {
            blockedByLowerRoad = true;
            break;
          }
        }
      }
      if (blockedByLowerRoad) continue;

      const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
      const pierGroup = new THREE.Group();
      pierGroup.position.set(sp.point.x, 0, sp.point.z);
      pierGroup.rotation.y = yaw;

      const deckBottomY = sp.point.y - 0.9;
      const capGeo = new THREE.BoxGeometry(sp.halfWidth * 1.5, 0.7, 1.8);
      const cap = new THREE.Mesh(capGeo, pierMat);
      cap.position.y = deckBottomY - 0.35;
      pierGroup.add(cap);

      const colH = Math.max(1.0, deckBottomY - 0.35 + 0.5);
      const colGeo = new THREE.BoxGeometry(1.9, colH, 1.6);
      const col = new THREE.Mesh(colGeo, pierMat);
      col.position.y = -0.5 + colH * 0.5;
      pierGroup.add(col);

      const footGeo = new THREE.BoxGeometry(3.1, 0.7, 2.8);
      const foot = new THREE.Mesh(footGeo, footMat);
      foot.position.y = -0.25;
      pierGroup.add(foot);

      this.worldGroup.add(pierGroup);
    }
  }

  _createBoostPadTexture() {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 160;
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, 128, 160);
    for (let i = 0; i < 3; i++) {
      const y = 26 + i * 44;
      ctx.fillStyle = i === 0 ? "#22d3ee" : i === 1 ? "#38bdf8" : "#fbbf24";
      ctx.beginPath();
      ctx.moveTo(18, y + 26); ctx.lineTo(64, y); ctx.lineTo(110, y + 26);
      ctx.lineTo(94, y + 36); ctx.lineTo(64, y + 16); ctx.lineTo(34, y + 36);
      ctx.closePath(); ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _createItemBoxTexture() {
    const c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 128, 128);
    g.addColorStop(0, "#fbbf24"); g.addColorStop(0.5, "#f59e0b"); g.addColorStop(1, "#d97706");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = "#fef08a";
    ctx.lineWidth = 10;
    ctx.strokeRect(5, 5, 118, 118);
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 82px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("?", 64, 68);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildStartGantry(track) {
    const sp = track.samples[0];
    const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
    const gantry = new THREE.Group();
    gantry.position.copy(sp.point);
    gantry.rotation.y = yaw;

    const hw = sp.halfWidth + 1.0;
    const steelMat = new THREE.MeshLambertMaterial({ color: 0x334155 });
    const trimMat = new THREE.MeshLambertMaterial({ color: 0xe2e8f0 });
    const footMat = new THREE.MeshLambertMaterial({ color: 0x475569 });

    // Concrete footings + steel truss towers
    for (const side of [-1, 1]) {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.7, 1.7), footMat);
      foot.position.set(side * hw, 0.35, 0);
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.85, 6.6, 0.85), trimMat);
      col.position.set(side * hw, 3.3, 0);
      const brace = new THREE.Mesh(new THREE.BoxGeometry(1.05, 5.8, 0.4), steelMat);
      brace.position.set(side * hw, 3.3, 0);
      gantry.add(foot, col, brace);
    }

    // Overhead truss beam + race banner
    const beam = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 1.6, 0.55, 1.1), steelMat);
    beam.position.set(0, 6.65, 0);
    gantry.add(beam);

    const bCvs = document.createElement("canvas");
    bCvs.width = 512; bCvs.height = 96;
    const bctx = bCvs.getContext("2d");
    bctx.fillStyle = "#0f172a"; bctx.fillRect(0, 0, 512, 96);
    for (let x = 0; x < 512; x += 24) {
      bctx.fillStyle = (x / 24) % 2 === 0 ? "#f8fafc" : "#1e293b";
      bctx.fillRect(x, 0, 24, 16);
      bctx.fillRect(x, 80, 24, 16);
    }
    bctx.fillStyle = "#ef4444"; bctx.fillRect(0, 16, 512, 64);
    bctx.fillStyle = "#ffffff"; bctx.font = "bold 40px sans-serif";
    bctx.textAlign = "center"; bctx.textBaseline = "middle";
    bctx.fillText("START  •  KART ISLAND  •  FINISH", 256, 50);
    const bTex = new THREE.CanvasTexture(bCvs);
    bTex.colorSpace = THREE.SRGBColorSpace;

    const banner = new THREE.Mesh(new THREE.BoxGeometry(hw * 2 + 0.6, 1.35, 0.72), new THREE.MeshLambertMaterial({ map: bTex }));
    banner.position.set(0, 5.95, 0);
    gantry.add(banner);

    // 5 F1-style starting light pods
    const podMat = new THREE.MeshLambertMaterial({ color: 0x090d16 });
    const bulbMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
    for (let i = -2; i <= 2; i++) {
      const pod = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.5, 0.9), podMat);
      pod.position.set(i * 1.45, 5.05, 0);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), bulbMat);
      bulb.position.set(i * 1.45, 5.05, 0.42);
      gantry.add(pod, bulb);
    }

    // Crisp black-and-white checkered start/finish strip on asphalt
    const chkCvs = document.createElement("canvas");
    chkCvs.width = 512; chkCvs.height = 64;
    const cctx = chkCvs.getContext("2d");
    for (let y = 0; y < 2; y++) {
      for (let x = 0; x < 16; x++) {
        cctx.fillStyle = (x + y) % 2 === 0 ? "#f8fafc" : "#0f172a";
        cctx.fillRect(x * 32, y * 32, 32, 32);
      }
    }
    const chkTex = new THREE.CanvasTexture(chkCvs);
    chkTex.colorSpace = THREE.SRGBColorSpace;
    const stripGeo = new THREE.PlaneGeometry(sp.halfWidth * 1.94, 2.5);
    const strip = new THREE.Mesh(stripGeo, new THREE.MeshBasicMaterial({ map: chkTex, side: THREE.DoubleSide }));
    strip.rotation.x = -Math.PI / 2;
    strip.position.y = 0.05;
    gantry.add(strip);

    this.worldGroup.add(gantry);
  }

  _createEnvTextures(cfg) {
    const tid = cfg.id;
    const makeTex = (size, drawFn, rep) => {
      const c = document.createElement("canvas");
      c.width = size;
      c.height = size;
      const ctx = c.getContext("2d");
      drawFn(ctx, size);
      const tex = new THREE.CanvasTexture(c);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(rep, rep);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    const waterHex = `#${cfg.waterColor.toString(16).padStart(6, "0")}`;
    const groundHex = `#${cfg.groundColor.toString(16).padStart(6, "0")}`;

    const seaTex = makeTex(256, (ctx, s) => {
      ctx.fillStyle = waterHex;
      ctx.fillRect(0, 0, s, s);
      if (tid === "neon") {
        ctx.strokeStyle = "rgba(34, 211, 238, 0.28)";
        ctx.lineWidth = 2;
        for (let g = 0; g < s; g += 32) {
          ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, s); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(s, g); ctx.stroke();
        }
      } else if (tid === "volcano") {
        for (let i = 0; i < 28; i++) {
          ctx.fillStyle = i % 2 === 0 ? "rgba(251, 191, 36, 0.28)" : "rgba(124, 45, 18, 0.35)";
          ctx.beginPath();
          ctx.ellipse((i * 53) % s, (i * 97) % s, 26, 9, (i % 5) * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
        ctx.lineWidth = 2.5;
        for (let y = 16; y < s; y += 32) {
          ctx.beginPath();
          for (let x = 0; x <= s; x += 16) {
            const wy = y + Math.sin((x / s) * Math.PI * 4 + y) * 4;
            if (x === 0) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }
      }
    }, 22);

    const groundTex = makeTex(256, (ctx, s) => {
      ctx.fillStyle = groundHex;
      ctx.fillRect(0, 0, s, s);
      if (tid === "coral") {
        for (let i = 0; i < 90; i++) {
          ctx.fillStyle = i % 3 === 0 ? "rgba(245, 158, 11, 0.16)" : "rgba(255, 255, 255, 0.18)";
          ctx.fillRect((i * 37) % s, (i * 73) % s, 14, 4);
        }
      } else if (tid === "sakura") {
        for (let i = 0; i < 80; i++) {
          ctx.fillStyle = i % 4 === 0 ? "rgba(244, 114, 182, 0.35)" : "rgba(34, 197, 94, 0.18)";
          ctx.beginPath();
          ctx.arc((i * 41) % s, (i * 67) % s, i % 4 === 0 ? 3.2 : 8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (tid === "volcano") {
        for (let i = 0; i < 70; i++) {
          ctx.fillStyle = i % 5 === 0 ? "rgba(249, 115, 22, 0.2)" : "rgba(0, 0, 0, 0.22)";
          ctx.beginPath();
          ctx.arc((i * 59) % s, (i * 83) % s, 6 + (i % 5) * 2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.strokeStyle = "rgba(139, 92, 246, 0.22)";
        ctx.lineWidth = 1.5;
        for (let g = 0; g < s; g += 32) {
          ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, s); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(s, g); ctx.stroke();
        }
      }
    }, 16);

    return { seaTex, groundTex };
  }

  _createHorizonBackdrop(cfg, cx, cz, radius) {
    const tid = cfg.id;
    const w = 2048;
    const h = 512;
    const cvs = document.createElement("canvas");
    cvs.width = w;
    cvs.height = h;
    const ctx = cvs.getContext("2d");

    const skyHex = `#${cfg.skyColor.toString(16).padStart(6, "0")}`;
    const fogHex = `#${cfg.fogColor.toString(16).padStart(6, "0")}`;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, skyHex);
    grad.addColorStop(0.62, fogHex);
    grad.addColorStop(1, fogHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Sun / Moon atmospheric glow
    const sunX = tid === "neon" ? 1480 : 1020;
    const sunY = tid === "volcano" ? 260 : 145;
    const sunCol = tid === "volcano" ? "rgba(251, 146, 60, 0.7)" : tid === "neon" ? "rgba(224, 242, 254, 0.75)" : "rgba(255, 251, 235, 0.85)";
    const sg = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 150);
    sg.addColorStop(0, sunCol);
    sg.addColorStop(0.35, tid === "volcano" ? "rgba(234, 88, 12, 0.28)" : "rgba(255, 255, 255, 0.24)");
    sg.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = sg;
    ctx.fillRect(sunX - 160, sunY - 160, 320, 320);

    // Volumetric-style layered clouds (day/spring maps)
    if (tid === "coral" || tid === "sakura" || tid === "highway" || tid === "glacier" || tid === "forest" || tid === "harbor") {
      for (let i = 0; i < 20; i++) {
        const x = (i * 115 + 25) % w;
        const y = 78 + (i % 4) * 38;
        ctx.fillStyle = "rgba(148, 163, 184, 0.22)";
        ctx.beginPath(); ctx.ellipse(x, y + 8, 66, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.beginPath();
        ctx.ellipse(x, y, 62, 18, 0, 0, Math.PI * 2);
        ctx.ellipse(x - 26, y - 8, 34, 15, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 28, y - 10, 38, 17, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (tid === "coral") {
      // Far misty mountain ridge
      ctx.fillStyle = "rgba(12, 107, 148, 0.34)";
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 64) {
        ctx.lineTo(x, h - 105 - Math.sin(x * 0.008) * 38 - Math.cos(x * 0.02) * 18);
      }
      ctx.lineTo(w, h); ctx.fill();

      // Closer lush tropical islands
      ctx.fillStyle = "rgba(21, 128, 61, 0.58)";
      for (let i = 0; i < 9; i++) {
        const x = i * 240;
        ctx.beginPath(); ctx.moveTo(x, h);
        ctx.quadraticCurveTo(x + 115, h - 110 - (i % 3) * 32, x + 235, h);
        ctx.fill();
      }
      // Striped coastal lighthouse + yachts
      ctx.fillStyle = "#f8fafc"; ctx.fillRect(460, h - 165, 18, 72);
      ctx.fillStyle = "#dc2626"; ctx.fillRect(460, h - 148, 18, 14); ctx.fillRect(460, h - 118, 18, 14);
      ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(469, h - 170, 9, 0, Math.PI * 2); ctx.fill();
      for (const bx of [210, 880, 1420, 1810]) {
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.beginPath(); ctx.moveTo(bx, h - 32); ctx.lineTo(bx + 12, h - 68); ctx.lineTo(bx + 24, h - 32); ctx.fill();
      }
    } else if (tid === "volcano") {
      // Multi-layered jagged volcanic calderas + smoke plumes + magma fissures
      for (let layer = 0; layer < 2; layer++) {
        ctx.fillStyle = layer === 0 ? "rgba(68, 64, 60, 0.65)" : "rgba(28, 25, 23, 0.92)";
        const step = layer === 0 ? 180 : 145;
        for (let i = 0; i < Math.ceil(w / step) + 1; i++) {
          const x = i * step - 20;
          const pk = (layer === 0 ? 175 : 135) + (i % 4) * 36;
          ctx.beginPath(); ctx.moveTo(x - 30, h); ctx.lineTo(x + step * 0.45, h - pk); ctx.lineTo(x + step * 0.58, h - pk + 12); ctx.lineTo(x + step + 30, h); ctx.fill();
          if (layer === 1 && i % 3 === 0) {
            ctx.fillStyle = "rgba(249, 115, 22, 0.72)";
            ctx.beginPath(); ctx.ellipse(x + step * 0.5, h - pk + 8, 16, 6, 0, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = "rgba(28, 25, 23, 0.92)";
          }
        }
      }
    } else if (tid === "sakura") {
      // Layered misty blue-green hills + shaded snow-capped Mt Fuji + Pagoda silhouette
      ctx.fillStyle = "rgba(71, 85, 105, 0.35)";
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 64) ctx.lineTo(x, h - 115 - Math.sin(x * 0.007) * 35);
      ctx.lineTo(w, h); ctx.fill();

      // Mt Fuji with ridge shading
      ctx.fillStyle = "rgba(71, 85, 105, 0.68)";
      ctx.beginPath(); ctx.moveTo(740, h); ctx.lineTo(960, h - 245); ctx.lineTo(1060, h - 245); ctx.lineTo(1280, h); ctx.fill();
      ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
      ctx.beginPath(); ctx.moveTo(902, h - 180); ctx.lineTo(960, h - 245); ctx.lineTo(1060, h - 245); ctx.lineTo(1118, h - 180);
      ctx.lineTo(1065, h - 195); ctx.lineTo(1010, h - 175); ctx.lineTo(955, h - 195); ctx.fill();

      // Foreground green hills + 5-tier pagoda silhouette
      ctx.fillStyle = "rgba(54, 83, 20, 0.52)";
      for (let i = 0; i < 10; i++) {
        const x = i * 210;
        ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + 105, h - 98 - (i % 2) * 28, x + 215, h); ctx.fill();
      }
      ctx.fillStyle = "rgba(30, 41, 59, 0.72)";
      for (let t = 0; t < 4; t++) {
        const rw = 42 - t * 6;
        ctx.fillRect(420 - rw * 0.5, h - 95 - t * 22, rw, 14);
      }
      ctx.fillRect(418, h - 195, 4, 30);
    } else if (tid === "highway") {
      // Sunny Town Highway green hills + colorful daytime town skyline
      ctx.fillStyle = "rgba(74, 222, 128, 0.35)";
      for (let i = 0; i < 10; i++) {
        const x = i * 220;
        ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + 110, h - 105 - (i % 3) * 22, x + 225, h); ctx.fill();
      }
      const townCols = ["#e2e8f0", "#cbd5e1", "#bae6fd", "#fef3c7", "#fecdd3"];
      for (let i = 0; i < 44; i++) {
        const x = i * 47;
        const bh = 70 + ((i * 41) % 130);
        ctx.fillStyle = townCols[i % townCols.length];
        ctx.fillRect(x, h - bh, 38, bh);
        ctx.fillStyle = i % 2 === 0 ? "#ef4444" : "#3b82f6";
        ctx.fillRect(x - 2, h - bh - 8, 42, 10);
        ctx.fillStyle = "rgba(56, 189, 248, 0.55)";
        for (let wy = h - bh + 12; wy < h - 14; wy += 16) {
          ctx.fillRect(x + 7, wy, 9, 8);
          ctx.fillRect(x + 22, wy, 9, 8);
        }
      }
    } else if (tid === "glacier") {
      // Snow-capped Alpine mountain peaks
      for (let i = 0; i < 14; i++) {
        const x = i * 165 - 20;
        const pk = 130 + (i % 4) * 38;
        ctx.fillStyle = "rgba(100, 116, 139, 0.55)";
        ctx.beginPath(); ctx.moveTo(x - 35, h); ctx.lineTo(x + 80, h - pk); ctx.lineTo(x + 195, h); ctx.fill();
        ctx.fillStyle = "rgba(248, 250, 252, 0.92)";
        ctx.beginPath(); ctx.moveTo(x + 36, h - pk * 0.62); ctx.lineTo(x + 80, h - pk); ctx.lineTo(x + 124, h - pk * 0.62); ctx.fill();
      }
    } else if (tid === "desert") {
      // Warm sunset sand dunes & distant pyramids
      ctx.fillStyle = "rgba(180, 83, 9, 0.45)";
      for (let i = 0; i < 9; i++) {
        const x = i * 240;
        ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x + 120, h - 85 - (i % 2) * 24, x + 245, h); ctx.fill();
      }
      for (const px of [280, 720, 1240, 1680]) {
        const ph = 140 + (px % 55);
        ctx.fillStyle = "#b45309";
        ctx.beginPath(); ctx.moveTo(px - 110, h); ctx.lineTo(px, h - ph); ctx.lineTo(px + 110, h); ctx.fill();
        ctx.fillStyle = "#d97706";
        ctx.beginPath(); ctx.moveTo(px - 110, h); ctx.lineTo(px, h - ph); ctx.lineTo(px + 10, h); ctx.fill();
      }
    } else if (tid === "forest") {
      // Layered misty emerald forest ridges
      ctx.fillStyle = "rgba(22, 101, 52, 0.45)";
      ctx.beginPath(); ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 48) ctx.lineTo(x, h - 125 - Math.sin(x * 0.01) * 35);
      ctx.lineTo(w, h); ctx.fill();
      ctx.fillStyle = "rgba(21, 128, 61, 0.72)";
      for (let i = 0; i < 36; i++) {
        const x = i * 60;
        const th = 75 + (i % 4) * 22;
        ctx.beginPath(); ctx.moveTo(x - 24, h); ctx.lineTo(x, h - th); ctx.lineTo(x + 24, h); ctx.fill();
      }
    } else if (tid === "harbor") {
      // Distant port gantry cranes & cargo ships
      ctx.fillStyle = "rgba(51, 65, 85, 0.55)";
      ctx.fillRect(0, h - 42, w, 42);
      for (const cxp of [260, 640, 1180, 1580]) {
        ctx.fillStyle = "#dc2626";
        ctx.fillRect(cxp, h - 165, 10, 125);
        ctx.fillRect(cxp + 46, h - 165, 10, 125);
        ctx.fillRect(cxp - 26, h - 158, 110, 9);
      }
    } else {
      // Deep night harbor skyline + lit windows + suspension bridge
      for (let i = 0; i < 56; i++) {
        const x = i * 37;
        const bh = 95 + ((i * 53) % 190);
        ctx.fillStyle = i % 2 === 0 ? "#090d1a" : "#0f172a";
        ctx.fillRect(x, h - bh, 33, bh);
        ctx.fillStyle = i % 3 === 0 ? "rgba(34, 211, 238, 0.7)" : "rgba(232, 121, 249, 0.65)";
        ctx.fillRect(x + 4, h - bh + 8, 25, 3);
        for (let wy = h - bh + 18; wy < h - 14; wy += 13) {
          if ((wy + i) % 3 !== 0) {
            ctx.fillStyle = (wy + i) % 2 === 0 ? "rgba(224, 242, 254, 0.45)" : "rgba(253, 230, 138, 0.4)";
            ctx.fillRect(x + 6, wy, 7, 6);
            ctx.fillRect(x + 20, wy, 7, 6);
          }
        }
      }
      // Illuminated suspension bridge silhouette
      ctx.strokeStyle = "rgba(56, 189, 248, 0.65)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(1200, h - 180); ctx.quadraticCurveTo(1450, h - 65, 1700, h - 180); ctx.stroke();
      ctx.fillStyle = "#1e293b";
      ctx.fillRect(1194, h - 185, 12, 185);
      ctx.fillRect(1694, h - 185, 12, 185);
    }

    const tex = new THREE.CanvasTexture(cvs);
    tex.colorSpace = THREE.SRGBColorSpace;
    const cylGeo = new THREE.CylinderGeometry(radius, radius, 175, 48, 1, true);
    const cylMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
    const cyl = new THREE.Mesh(cylGeo, cylMat);
    cyl.position.set(cx, 62, cz);
    this.worldGroup.add(cyl);
  }

  _createAsphaltTexture(roadColorHex) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const baseHex = `#${roadColorHex.toString(16).padStart(6, "0")}`;
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle tire-wear racing lines
    ctx.fillStyle = "rgba(0, 0, 0, 0.14)";
    ctx.fillRect(54, 0, 38, 256);
    ctx.fillRect(164, 0, 38, 256);

    // Fine asphalt aggregate grain
    for (let i = 0; i < 650; i++) {
      const x = (i * 73) % 256;
      const y = (i * 139) % 256;
      ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.12)";
      ctx.fillRect(x, y, 2, 2);
    }

    // Crisp outer edge lines
    ctx.fillStyle = "rgba(248, 250, 252, 0.72)";
    ctx.fillRect(8, 0, 4, 256);
    ctx.fillRect(244, 0, 4, 256);

    // Dashed center lane line
    ctx.fillStyle = "rgba(248, 250, 252, 0.55)";
    ctx.fillRect(126, 16, 4, 96);
    ctx.fillRect(126, 144, 4, 96);

    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _createBarkTexture(hex = "#4a3222") {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 128;
    const ctx = c.getContext("2d");
    ctx.fillStyle = hex;
    ctx.fillRect(0, 0, 64, 128);
    for (let i = 0; i < 48; i++) {
      ctx.fillStyle = i % 2 === 0 ? "rgba(0,0,0,0.22)" : "rgba(255,255,255,0.08)";
      ctx.fillRect((i * 11) % 64, (i * 19) % 128, 3, 18 + (i % 14));
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  _buildScenery(track) {
    const tid = track.cfg.id;
    const isCoral = tid === "coral";
    const isSakura = tid === "sakura";
    const isNeon = tid === "neon";
    const isHighway = tid === "highway";
    const isGlacier = tid === "glacier";
    const isDesert = tid === "desert";
    const isForest = tid === "forest";
    const isHarbor = tid === "harbor";

    const isClearOfAllRoads = (x, z, margin = 4.2) => {
      for (let k = 0; k < track.sampleCount; k += 2) {
        const s = track.samples[k];
        const dx = x - s.point.x;
        const dz = z - s.point.z;
        const minR = s.halfWidth + margin;
        if (dx * dx + dz * dz < minR * minR) return false;
      }
      const scList = track.shortcuts || [];
      for (const sc of scList) {
        const abx = sc.end.x - sc.start.x;
        const abz = sc.end.z - sc.start.z;
        const lenSq = abx * abx + abz * abz;
        if (lenSq < 0.01) continue;
        const t = ((x - sc.start.x) * abx + (z - sc.start.z) * abz) / lenSq;
        if (t >= -0.15 && t <= 1.15) {
          const cx = sc.start.x + abx * Math.max(0, Math.min(1, t));
          const cz = sc.start.z + abz * Math.max(0, Math.min(1, t));
          const dist = Math.hypot(x - cx, z - cz);
          if (dist < sc.width * 0.5 + margin) return false;
        }
      }
      return true;
    };

    const placements = [];
    for (let i = 0; i < track.sampleCount; i += 12) {
      const sp = track.samples[i];
      const side = (i % 24 === 0) ? 1 : -1;
      const dist = sp.halfWidth + 6.2 + (i % 6);
      const pos = sp.point.clone().addScaledVector(sp.normal, side * dist);
      if (!isClearOfAllRoads(pos.x, pos.z, 4.6)) continue;
      placements.push({ x: pos.x, z: pos.z, side, i, yaw: Math.atan2(sp.tangent.x, sp.tangent.z) });
    }
    if (placements.length === 0) return;

    const dummy = new THREE.Object3D();
    const upVec = new THREE.Vector3(0, 1, 0);
    const addInstanced = (geo, mat, items, setupFn) => {
      if (items.length === 0) return null;
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((p, idx) => {
        setupFn(dummy, p, idx, im);
        dummy.updateMatrix();
        im.setMatrixAt(idx, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
      if (im.instanceColor) im.instanceColor.needsUpdate = true;
      this.worldGroup.add(im);
      return im;
    };

    const alignDummyDir = (d, start, end, radiusScale = 1) => {
      const dir = end.clone().sub(start);
      const len = dir.length();
      d.position.copy(start).lerp(end, 0.5);
      if (len > 0.001) {
        d.quaternion.setFromUnitVectors(upVec, dir.normalize());
      }
      d.scale.set(radiusScale, len, radiusScale);
    };

    if (isCoral) {
      // 1. Camp-grade Coconut Palm Trees: root flares + 4-seg curved bark trunk + 9 multi-leaflet arching fronds + coconuts
      const barkMat = new THREE.MeshLambertMaterial({ map: this._createBarkTexture("#6d4c37") });
      const cylUnit = new THREE.CylinderGeometry(0.82, 1.0, 1.0, 8);
      const rootItems = [];
      const segItems = [];
      const frondSpines = [];
      const leaflets = [];
      const coconuts = [];
      const rockClusters = [];

      placements.forEach((p, idx) => {
        const sc = 1.05 + (p.i % 3) * 0.14;
        // Root flares
        for (let r = 0; r < 4; r++) {
          const a = (r / 4) * Math.PI * 2 + p.i * 0.2;
          const sPt = new THREE.Vector3(p.x + Math.cos(a) * 0.55, -0.1, p.z + Math.sin(a) * 0.55);
          const ePt = new THREE.Vector3(p.x, 0.85, p.z);
          rootItems.push({ sPt, ePt, r: 0.18 });
        }
        // 4-segment curved trunk
        let cur = new THREE.Vector3(p.x, -0.1, p.z);
        const leanAngle = p.side * 0.11;
        for (let s = 0; s < 4; s++) {
          const tilt = leanAngle * (s + 0.8);
          const next = new THREE.Vector3(
            cur.x + Math.sin(-tilt) * 1.5 * sc,
            cur.y + Math.cos(tilt) * 1.55 * sc,
            cur.z + Math.cos(p.i + s) * 0.12
          );
          segItems.push({ sPt: cur, ePt: next, r: (0.34 - s * 0.045) * sc });
          cur = next;
        }
        // 9 arching fronds with 5 pairs of individual leaflets along each spine
        for (let f = 0; f < 9; f++) {
          const ang = (f / 9) * Math.PI * 2 + (p.i % 5) * 0.25;
          const fLen = (2.7 + (f % 2) * 0.45) * sc;
          const droop = 0.35 + (f % 3) * 0.18;
          const fDir = new THREE.Vector3(Math.sin(ang), 0.42 - droop * 0.5, Math.cos(ang)).normalize();
          const tip = cur.clone().addScaledVector(fDir, fLen);
          tip.y -= 0.55 * sc;
          frondSpines.push({ sPt: cur, ePt: tip, r: 0.055 * sc });

          const right = new THREE.Vector3(-fDir.z, 0, fDir.x).normalize();
          for (let lf = 1; lf <= 5; lf++) {
            const t = lf / 5.5;
            const basePt = cur.clone().lerp(tip, t);
            basePt.y += Math.sin(t * Math.PI) * 0.35 * sc;
            const leafW = (1.15 - Math.abs(t - 0.45) * 0.9) * sc;
            for (const lr of [-1, 1]) {
              const lTip = basePt.clone().addScaledVector(right, lr * leafW).addScaledVector(fDir, 0.35 * sc);
              lTip.y -= 0.38 * sc;
              leaflets.push({ sPt: basePt, ePt: lTip, r: 0.11 * sc, col: lf % 2 === 0 ? 0x15803d : 0x22c55e });
            }
          }
        }
        for (let k = 0; k < 4; k++) {
          const a = (k / 4) * Math.PI * 2;
          coconuts.push({ x: cur.x + Math.cos(a) * 0.34, y: cur.y - 0.28, z: cur.z + Math.sin(a) * 0.34 });
        }
        // Multi-boulder coastal reef rocks every 3rd tree (only if clear of all roads & shortcuts)
        if (idx % 3 === 0) {
          const rx = p.x + p.side * 3.2;
          const rz = p.z + 1.8;
          if (isClearOfAllRoads(rx, rz, 3.2)) {
            rockClusters.push({ x: rx, y: 0.2, z: rz, sx: 1.5, sy: 0.95, sz: 1.3, col: 0x94a3b8 });
            rockClusters.push({ x: rx + 1.1, y: 0.0, z: rz - 0.6, sx: 0.9, sy: 0.65, sz: 0.9, col: 0x64748b });
            rockClusters.push({ x: rx - 0.8, y: 0.1, z: rz + 0.9, sx: 0.75, sy: 0.55, sz: 0.8, col: 0xcbd5e1 });
          }
        }
      });

      addInstanced(cylUnit, barkMat, rootItems, (d, r) => alignDummyDir(d, r.sPt, r.ePt, r.r));
      addInstanced(cylUnit, barkMat, segItems, (d, s) => alignDummyDir(d, s.sPt, s.ePt, s.r));
      addInstanced(cylUnit, new THREE.MeshLambertMaterial({ color: 0x3f6212 }), frondSpines, (d, f) => alignDummyDir(d, f.sPt, f.ePt, f.r));

      const leafBladeGeo = new THREE.ConeGeometry(1.0, 1.0, 4);
      leafBladeGeo.scale(1.0, 1.0, 0.22);
      const leafMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const tmpC = new THREE.Color();
      addInstanced(leafBladeGeo, leafMat, leaflets, (d, l, idx, im) => {
        alignDummyDir(d, l.sPt, l.ePt, l.r);
        im.setColorAt(idx, tmpC.setHex(l.col));
      });

      const cocoGeo = new THREE.SphereGeometry(0.24, 8, 6);
      addInstanced(cocoGeo, new THREE.MeshLambertMaterial({ color: 0x5c3a21 }), coconuts, (d, c) => {
        d.position.set(c.x, c.y, c.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1.15, 1);
      });

      const boulderGeo = new THREE.IcosahedronGeometry(1.0, 1);
      addInstanced(boulderGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), rockClusters, (d, r, idx, im) => {
        d.position.set(r.x, r.y, r.z);
        d.rotation.set(0.2, idx * 0.7, 0.1);
        d.scale.set(r.sx, r.sy, r.sz);
        im.setColorAt(idx, tmpC.setHex(r.col));
      });
    } else if (isSakura) {
      // Direct Camp-grade Sakura Trees: root flares + curved 2-seg trunk + 5 primary limbs + 15 fine twigs + 75 dispersed florets/tree + Stone Lanterns
      const barkMat = new THREE.MeshLambertMaterial({ map: this._createBarkTexture("#3f2422") });
      const cylUnit = new THREE.CylinderGeometry(0.75, 1.0, 1.0, 8);

      const barkLimbs = [];
      const florets = [];
      const lanterns = [];
      let seed = 137;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

      const primaryDirs = [
        new THREE.Vector3(-0.95, 0.58, 0.36),
        new THREE.Vector3(1.02, 0.65, -0.26),
        new THREE.Vector3(0.24, 0.68, 0.96),
        new THREE.Vector3(-0.3, 0.72, -0.92),
        new THREE.Vector3(0.08, 0.98, 0.08)
      ];

      placements.forEach((p, idx) => {
        const sc = 2.05 + (p.i % 3) * 0.18;
        const ox = p.x, oz = p.z;
        // 4 root flares
        for (let r = 0; r < 4; r++) {
          const a = (r / 4) * Math.PI * 2 + 0.4;
          barkLimbs.push({
            sPt: new THREE.Vector3(ox + Math.cos(a) * 0.48 * sc, -0.1, oz + Math.sin(a) * 0.48 * sc),
            ePt: new THREE.Vector3(ox, 0.36 * sc, oz),
            r: 0.11 * sc
          });
        }
        // 2-segment gnarled trunk
        const pMid = new THREE.Vector3(ox - 0.05 * sc, 0.75 * sc, oz);
        const pFork = new THREE.Vector3(ox + 0.12 * sc, 1.32 * sc, oz + 0.05 * sc);
        barkLimbs.push({ sPt: new THREE.Vector3(ox, -0.1, oz), ePt: pMid, r: 0.23 * sc });
        barkLimbs.push({ sPt: pMid, ePt: pFork, r: 0.16 * sc });

        const tips = [];
        primaryDirs.forEach((dirV, bi) => {
          const dirN = dirV.clone().normalize();
          const len = (bi === 4 ? 0.78 : 1.06) * sc;
          const endPt = pFork.clone().addScaledVector(dirN, len);
          barkLimbs.push({ sPt: pFork, ePt: endPt, r: 0.085 * sc });
          tips.push(endPt);

          // 3 fine twigs per primary limb
          for (let ti = 0; ti < 3; ti++) {
            const startPt = pFork.clone().lerp(endPt, 0.55 + ti * 0.2);
            const ang = bi * 2.1 + ti * 2.09;
            const twigDir = new THREE.Vector3(
              dirN.x * 0.7 + Math.cos(ang) * 0.55,
              0.25 + (ti === 1 ? 0.32 : 0.08),
              dirN.z * 0.7 + Math.sin(ang) * 0.55
            ).normalize();
            const twigEnd = startPt.clone().addScaledVector(twigDir, (0.44 + (ti % 2) * 0.14) * sc);
            barkLimbs.push({ sPt: startPt, ePt: twigEnd, r: 0.036 * sc });
            tips.push(twigEnd);
          }
        });

        // Dispersed fine florets around every twig tip (like Camp _makeSakuraTree!)
        tips.forEach((tip) => {
          for (let k = 0; k < 5; k++) {
            const a = rand() * Math.PI * 2;
            const rad = (0.08 + Math.pow(rand(), 0.75) * 0.36) * sc;
            const dy = (rand() - 0.38) * 0.26 * sc;
            const fsc = (0.11 + rand() * 0.09) * sc;
            florets.push({
              x: tip.x + Math.cos(a) * rad,
              y: tip.y + dy,
              z: tip.z + Math.sin(a) * rad,
              sc: fsc,
              rx: rand() * Math.PI,
              ry: rand() * Math.PI,
              tone: rand()
            });
          }
        });

        // Japanese Stone Lanterns every 3rd tree (only if clear of all roads & shortcuts)
        if (idx % 3 === 0) {
          const lx = ox - p.side * 2.2;
          const lz = oz;
          if (isClearOfAllRoads(lx, lz, 2.6)) {
            lanterns.push({ x: lx, z: lz });
          }
        }
      });

      addInstanced(cylUnit, barkMat, barkLimbs, (d, b) => alignDummyDir(d, b.sPt, b.ePt, b.r));

      const blossomGeo = new THREE.DodecahedronGeometry(1, 0);
      const blossomMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const colDeep = new THREE.Color(0xf472b6);
      const colMid = new THREE.Color(0xf9a8d4);
      const colTip = new THREE.Color(0xfff1f7);
      const tmpC = new THREE.Color();
      addInstanced(blossomGeo, blossomMat, florets, (d, fl, idx, im) => {
        d.position.set(fl.x, fl.y, fl.z);
        d.rotation.set(fl.rx, fl.ry, 0);
        d.scale.set(fl.sc * 1.25, fl.sc * 0.78, fl.sc * 1.25);
        im.setColorAt(idx, tmpC.copy(fl.tone < 0.33 ? colDeep : fl.tone < 0.72 ? colMid : colTip));
      });

      // Detailed Japanese Stone Lanterns (base + post + warm firebox + pagoda roof)
      if (lanterns.length > 0) {
        const stoneMat = new THREE.MeshLambertMaterial({ color: 0x94a3b8 });
        addInstanced(new THREE.BoxGeometry(0.9, 0.35, 0.9), stoneMat, lanterns, (d, l) => {
          d.position.set(l.x, 0.05, l.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
        });
        addInstanced(new THREE.CylinderGeometry(0.2, 0.28, 1.35, 6), stoneMat, lanterns, (d, l) => {
          d.position.set(l.x, 0.85, l.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
        });
        addInstanced(new THREE.BoxGeometry(0.55, 0.55, 0.55), new THREE.MeshBasicMaterial({ color: 0xfef08a }), lanterns, (d, l) => {
          d.position.set(l.x, 1.75, l.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
        });
        addInstanced(new THREE.ConeGeometry(0.85, 0.5, 4), stoneMat, lanterns, (d, l) => {
          d.position.set(l.x, 2.25, l.z); d.rotation.set(0, Math.PI * 0.25, 0); d.scale.set(1, 1, 1);
        });
      }
    } else if (isNeon) {
      // Multi-tiered Architectural Skyscrapers + Highway Streetlights
      const facCvs = document.createElement("canvas");
      facCvs.width = 128;
      facCvs.height = 256;
      const fctx = facCvs.getContext("2d");
      fctx.fillStyle = "#111827";
      fctx.fillRect(0, 0, 128, 256);
      for (let y = 10; y < 246; y += 16) {
        for (let x = 8; x < 120; x += 18) {
          const lit = ((x * 7 + y * 13) % 5) !== 0;
          fctx.fillStyle = lit ? (((x + y) % 3 === 0) ? "#bae6fd" : "#fde68a") : "#1f2937";
          fctx.fillRect(x, y, 10, 9);
        }
      }
      const facTex = new THREE.CanvasTexture(facCvs);
      facTex.colorSpace = THREE.SRGBColorSpace;

      const towerMat = new THREE.MeshLambertMaterial({ map: facTex, color: 0xffffff });
      const podiumMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });
      addInstanced(new THREE.BoxGeometry(4.8, 2.4, 4.8), podiumMat, placements, (d, p) => {
        d.position.set(p.x, 0.8, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      addInstanced(new THREE.BoxGeometry(3.8, 13.5, 3.8), towerMat, placements, (d, p) => {
        const hs = 0.75 + (p.i % 4) * 0.42;
        d.position.set(p.x, 6.2 * hs + 1.0, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, hs, 1);
      });
      addInstanced(new THREE.BoxGeometry(2.4, 2.2, 2.4), towerMat, placements, (d, p) => {
        const hs = 0.75 + (p.i % 4) * 0.42;
        d.position.set(p.x, 13.0 * hs + 2.0, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      addInstanced(new THREE.CylinderGeometry(0.05, 0.18, 3.2, 6), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), placements, (d, p) => {
        const hs = 0.75 + (p.i % 4) * 0.42;
        d.position.set(p.x, 13.0 * hs + 4.4, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });

      // Highway Streetlights (verified clear of all roads & shortcuts)
      const lights = placements.filter((p) => isClearOfAllRoads(p.x - p.side * 2.4, p.z, 2.4));
      const metalMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
      addInstanced(new THREE.CylinderGeometry(0.1, 0.14, 5.2, 6), metalMat, lights, (d, p) => {
        d.position.set(p.x - p.side * 2.4, 2.3, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      addInstanced(new THREE.BoxGeometry(1.1, 0.18, 0.35), new THREE.MeshBasicMaterial({ color: 0xe0f2fe }), lights, (d, p) => {
        d.position.set(p.x - p.side * 2.9, 4.9, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
    } else if (isHighway) {
      // Town Highway: Colorful Daytime Town Buildings + Green Town Trees + Green Highway Gantries
      const bldgCvs = document.createElement("canvas");
      bldgCvs.width = 128;
      bldgCvs.height = 256;
      const bctx = bldgCvs.getContext("2d");
      bctx.fillStyle = "#f1f5f9";
      bctx.fillRect(0, 0, 128, 256);
      for (let y = 12; y < 244; y += 20) {
        for (let x = 10; x < 118; x += 22) {
          bctx.fillStyle = ((x + y) % 3 === 0) ? "#38bdf8" : "#60a5fa";
          bctx.fillRect(x, y, 13, 12);
        }
      }
      const bldgTex = new THREE.CanvasTexture(bldgCvs);
      bldgTex.colorSpace = THREE.SRGBColorSpace;
      const bldgMat = new THREE.MeshLambertMaterial({ map: bldgTex, color: 0xffffff });
      const bldgPlacements = placements.filter((_, idx) => idx % 2 === 0);
      const treePlacements = placements.filter((_, idx) => idx % 2 === 1);

      const wallCols = [0xfef3c7, 0xe0f2fe, 0xfecdd3, 0xdcfce7, 0xf1f5f9];
      const roofCols = [0xef4444, 0x3b82f6, 0xf97316, 0x10b981];
      const tmpC = new THREE.Color();
      addInstanced(new THREE.BoxGeometry(4.4, 9.0, 4.4), bldgMat, bldgPlacements, (d, p, idx, im) => {
        const hs = 0.7 + (p.i % 3) * 0.45;
        d.position.set(p.x, 4.5 * hs - 0.1, p.z); d.rotation.set(0, p.yaw, 0); d.scale.set(1, hs, 1);
        im.setColorAt(idx, tmpC.setHex(wallCols[idx % wallCols.length]));
      });
      addInstanced(new THREE.BoxGeometry(4.8, 0.7, 4.8), new THREE.MeshLambertMaterial({ color: 0xffffff }), bldgPlacements, (d, p, idx, im) => {
        const hs = 0.7 + (p.i % 3) * 0.45;
        d.position.set(p.x, 9.0 * hs + 0.25, p.z); d.rotation.set(0, p.yaw, 0); d.scale.set(1, 1, 1);
        im.setColorAt(idx, tmpC.setHex(roofCols[idx % roofCols.length]));
      });

      // Green Town Trees
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x78350f });
      const leafMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      addInstanced(new THREE.CylinderGeometry(0.24, 0.36, 2.8, 7), trunkMat, treePlacements, (d, p) => {
        d.position.set(p.x, 1.3, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      const crowns = [];
      treePlacements.forEach((p, idx) => {
        crowns.push({ x: p.x, y: 3.3, z: p.z, r: 1.55, col: idx % 2 === 0 ? 0x22c55e : 0x16a34a });
        crowns.push({ x: p.x - 0.85, y: 2.8, z: p.z + 0.45, r: 1.1, col: 0x4ade80 });
        crowns.push({ x: p.x + 0.85, y: 2.9, z: p.z - 0.45, r: 1.15, col: 0x15803d });
      });
      addInstanced(new THREE.DodecahedronGeometry(1, 1), leafMat, crowns, (d, c, idx, im) => {
        d.position.set(c.x, c.y, c.z); d.rotation.set(0, idx * 0.6, 0); d.scale.setScalar(c.r);
        im.setColorAt(idx, tmpC.setHex(c.col));
      });

      // Overhead Green Highway Gantry Signs at key straights
      const gantryS = [0.04, 0.42, 0.56, 0.88];
      const poleMat = new THREE.MeshLambertMaterial({ color: 0x15803d });
      const signMat = new THREE.MeshLambertMaterial({ color: 0x16a34a });
      const trimMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      gantryS.forEach((s) => {
        const idx = Math.floor(s * track.sampleCount) % track.sampleCount;
        const sp = track.samples[idx];
        const span = sp.halfWidth * 2 + 2.4;
        const gg = new THREE.Group();
        gg.position.copy(sp.point);
        gg.rotation.y = Math.atan2(sp.tangent.x, sp.tangent.z);
        for (const side of [-1, 1]) {
          const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 7.2, 8), poleMat);
          post.position.set(side * (span * 0.5), 3.6, 0);
          gg.add(post);
        }
        const beam = new THREE.Mesh(new THREE.BoxGeometry(span + 0.6, 0.42, 0.42), poleMat);
        beam.position.set(0, 7.0, 0);
        gg.add(beam);
        const sign = new THREE.Mesh(new THREE.BoxGeometry(span * 0.58, 1.9, 0.22), signMat);
        sign.position.set(0, 6.8, 0);
        gg.add(sign);
        const border = new THREE.Mesh(new THREE.BoxGeometry(span * 0.54, 0.16, 0.26), trimMat);
        border.position.set(0, 7.45, 0);
        gg.add(border);
        this.worldGroup.add(gg);
      });

      // Iconic KartRider Town Highway Yellow & Purple Roadside Banners + Curved Streetlights
      const bannerPosts = [];
      for (let i = 0; i < track.sampleCount; i += 14) {
        const sp = track.samples[i];
        const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
        for (const side of [-1, 1]) {
          const bx = sp.point.x + sp.normal.x * side * (sp.halfWidth + 1.55);
          const bz = sp.point.z + sp.normal.z * side * (sp.halfWidth + 1.55);
          bannerPosts.push({
            x: bx,
            y: sp.point.y,
            z: bz,
            side,
            yaw,
            isYellow: ((i / 14) + (side > 0 ? 1 : 0)) % 2 === 0
          });
        }
      }
      const bPoleMat = new THREE.MeshLambertMaterial({ color: 0x166534 });
      addInstanced(new THREE.CylinderGeometry(0.11, 0.13, 5.4, 6), bPoleMat, bannerPosts, (d, b) => {
        d.position.set(b.x, b.y + 2.7, b.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      const flagMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      addInstanced(new THREE.BoxGeometry(0.08, 2.3, 0.95), flagMat, bannerPosts, (d, b, idx, im) => {
        d.position.set(b.x, b.y + 3.6, b.z);
        d.rotation.set(0, b.yaw, 0);
        d.scale.set(1, 1, 1);
        im.setColorAt(idx, tmpC.setHex(b.isYellow ? 0xfacc15 : 0x9333ea));
      });
      // Streetlight arms
      const lightPosts = bannerPosts.filter((_, idx) => idx % 2 === 0);
      addInstanced(new THREE.BoxGeometry(1.5, 0.18, 0.18), new THREE.MeshLambertMaterial({ color: 0x64748b }), lightPosts, (d, b) => {
        d.position.set(b.x, b.y + 5.3, b.z); d.rotation.set(0, b.yaw, 0); d.scale.set(1, 1, 1);
      });
    } else if (isGlacier) {
      // Glacier: Snow-capped Layered Pine Trees + Ice Crystal Spires
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c4033 });
      const snowPineMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const tmpC = new THREE.Color();
      const treeSpots = placements.filter((_, i) => i % 3 !== 0);
      const iceSpots = placements.filter((_, i) => i % 3 === 0);
      addInstanced(new THREE.CylinderGeometry(0.24, 0.36, 2.4, 7), trunkMat, treeSpots, (d, p) => {
        d.position.set(p.x, 1.1, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      const cones = [];
      treeSpots.forEach((p) => {
        cones.push({ x: p.x, y: 2.7, z: p.z, r: 2.0, h: 2.4, col: 0x1e3a5f });
        cones.push({ x: p.x, y: 4.1, z: p.z, r: 1.55, h: 2.1, col: 0x0284c7 });
        cones.push({ x: p.x, y: 5.2, z: p.z, r: 1.05, h: 1.6, col: 0xf8fafc });
      });
      addInstanced(new THREE.ConeGeometry(1, 1, 8), snowPineMat, cones, (d, c, idx, im) => {
        d.position.set(c.x, c.y, c.z); d.rotation.set(0, idx * 0.4, 0); d.scale.set(c.r, c.h, c.r);
        im.setColorAt(idx, tmpC.setHex(c.col));
      });
      addInstanced(new THREE.OctahedronGeometry(2.0, 0), new THREE.MeshLambertMaterial({ color: 0x7dd3fc }), iceSpots, (d, p) => {
        const hs = 1.1 + (p.i % 3) * 0.5;
        d.position.set(p.x, 1.6 * hs, p.z); d.rotation.set(0.1, p.i * 0.5, 0.1); d.scale.set(0.9, hs, 0.9);
      });
    } else if (isDesert) {
      // Desert: Sandstone Pyramids + Saguaro Cacti + Red Canyon Pillars
      const pyrSpots = placements.filter((_, i) => i % 4 === 0);
      const cacSpots = placements.filter((_, i) => i % 4 !== 0);
      addInstanced(new THREE.ConeGeometry(4.8, 7.2, 4), new THREE.MeshLambertMaterial({ color: 0xd97706 }), pyrSpots, (d, p) => {
        const sc = 0.9 + (p.i % 3) * 0.35;
        d.position.set(p.x, 3.4 * sc, p.z); d.rotation.set(0, Math.PI * 0.25, 0); d.scale.setScalar(sc);
      });
      const cacMat = new THREE.MeshLambertMaterial({ color: 0x15803d });
      addInstanced(new THREE.CylinderGeometry(0.32, 0.38, 3.6, 8), cacMat, cacSpots, (d, p) => {
        d.position.set(p.x, 1.7, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      addInstanced(new THREE.CylinderGeometry(0.22, 0.24, 1.4, 7), cacMat, cacSpots, (d, p) => {
        d.position.set(p.x + 0.55, 2.3, p.z); d.rotation.set(0, 0, -0.45); d.scale.set(1, 1, 1);
      });
    } else if (isForest) {
      // Forest: Tall Multi-tiered Camp-Grade Oaks & Pines + Wooden Watchtowers
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x5c4033 });
      const leafMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const tmpC = new THREE.Color();
      addInstanced(new THREE.CylinderGeometry(0.28, 0.42, 3.4, 7), trunkMat, placements, (d, p) => {
        d.position.set(p.x, 1.6, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
      const crowns = [];
      placements.forEach((p, idx) => {
        crowns.push({ x: p.x, y: 4.1, z: p.z, r: 1.85, col: idx % 2 === 0 ? 0x15803d : 0x166534 });
        crowns.push({ x: p.x - 1.0, y: 3.4, z: p.z + 0.6, r: 1.35, col: 0x22c55e });
        crowns.push({ x: p.x + 1.0, y: 3.5, z: p.z - 0.5, r: 1.3, col: 0x4ade80 });
      });
      addInstanced(new THREE.DodecahedronGeometry(1, 1), leafMat, crowns, (d, c, idx, im) => {
        d.position.set(c.x, c.y, c.z); d.rotation.set(0, idx * 0.5, 0); d.scale.setScalar(c.r);
        im.setColorAt(idx, tmpC.setHex(c.col));
      });
    } else if (isHarbor) {
      // Harbor: Stacked Colorful Shipping Containers + Red Port Cranes
      const boxGeo = new THREE.BoxGeometry(5.2, 2.5, 2.4);
      const boxMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const tmpC = new THREE.Color();
      const cCols = [0xef4444, 0x3b82f6, 0xf59e0b, 0x10b981, 0x6366f1];
      const stacks = [];
      placements.forEach((p, idx) => {
        stacks.push({ x: p.x, y: 1.2, z: p.z, yaw: p.yaw, col: cCols[idx % cCols.length] });
        if (idx % 2 === 0) {
          stacks.push({ x: p.x, y: 3.7, z: p.z, yaw: p.yaw, col: cCols[(idx + 2) % cCols.length] });
        }
      });
      addInstanced(boxGeo, boxMat, stacks, (d, s, idx, im) => {
        d.position.set(s.x, s.y, s.z); d.rotation.set(0, s.yaw, 0); d.scale.set(1, 1, 1);
        im.setColorAt(idx, tmpC.setHex(s.col));
      });
    } else {
      // Volcano: Multi-tiered Jagged Basalt Crags + Scorched Branching Dead Trees + Magma Pools
      const rockGeo = new THREE.IcosahedronGeometry(2.4, 1);
      const rockMat = new THREE.MeshLambertMaterial({ color: 0xffffff });
      const tmpC = new THREE.Color();
      const crags = [];
      const scorchedLimbs = [];
      const lavaItems = [];

      placements.forEach((p, idx) => {
        crags.push({ x: p.x, y: 1.0, z: p.z, sx: 1.1, sy: 1.6 + (p.i % 3) * 0.65, sz: 1.0, col: 0x292524 });
        if (isClearOfAllRoads(p.x + 1.4, p.z - 1.1, 2.8)) {
          crags.push({ x: p.x + 1.4, y: 0.3, z: p.z - 1.1, sx: 0.75, sy: 0.9, sz: 0.8, col: 0x44403c });
        }
        if (idx % 2 === 1) {
          const tx = p.x - p.side * 2.0, tz = p.z + 1.6;
          if (isClearOfAllRoads(tx, tz, 3.0)) {
            const trunkTop = new THREE.Vector3(tx + 0.3, 3.4, tz);
            scorchedLimbs.push({ sPt: new THREE.Vector3(tx, -0.2, tz), ePt: trunkTop, r: 0.24 });
            scorchedLimbs.push({ sPt: trunkTop, ePt: new THREE.Vector3(tx - 1.1, 4.7, tz + 0.7), r: 0.1 });
            scorchedLimbs.push({ sPt: trunkTop, ePt: new THREE.Vector3(tx + 1.3, 4.5, tz - 0.6), r: 0.09 });
          }
        }
        if (idx % 3 === 0) {
          const lx = p.x + p.side * 4.2, lz = p.z;
          if (isClearOfAllRoads(lx, lz, 4.6)) {
            lavaItems.push({ x: lx, z: lz });
          }
        }
      });

      addInstanced(rockGeo, rockMat, crags, (d, c, idx, im) => {
        d.position.set(c.x, c.y, c.z);
        d.rotation.set(0.15, idx * 0.5, 0.1);
        d.scale.set(c.sx, c.sy, c.sz);
        im.setColorAt(idx, tmpC.setHex(c.col));
      });

      const cylUnit = new THREE.CylinderGeometry(0.7, 1.0, 1.0, 7);
      addInstanced(cylUnit, new THREE.MeshLambertMaterial({ color: 0x1c1917 }), scorchedLimbs, (d, b) => alignDummyDir(d, b.sPt, b.ePt, b.r));

      const poolGeo = new THREE.CircleGeometry(4.0, 14);
      poolGeo.rotateX(-Math.PI / 2);
      addInstanced(poolGeo, new THREE.MeshBasicMaterial({ color: 0xea580c }), lavaItems, (d, p) => {
        d.position.set(p.x, -0.25, p.z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1);
      });
    }
  }

  _createKartMesh(kart) {
    const built = buildDetailedKartMesh(kart.kartId || "formula", kart.color);
    if (kart.team === "red" || kart.team === "blue") {
      const ringGeo = new THREE.RingGeometry(1.15, 1.42, 24);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: kart.team === "red" ? 0xef4444 : 0x3b82f6,
        transparent: true,
        opacity: 0.72,
        side: THREE.DoubleSide
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.y = 0.04;
      built.root.add(ringMesh);
      built.teamRing = ringMesh;
    }
    this.worldGroup.add(built.root);
    return built;
  }

  syncAndRender(karts, playerKart, itemMgr, dt, nowSec) {
    // 1. Update karts
    for (const k of karts) {
      let km = this.kartMeshes.get(k.id);
      if (!km) {
        km = this._createKartMesh(k);
        this.kartMeshes.set(k.id, km);
      }

      km.root.position.set(k.pos.x, k.pos.y + 0.05, k.pos.z);
      km.root.rotation.order = "YXZ";
      km.root.rotation.y = k.yaw;
      km.root.rotation.x = -(k.pitch || 0);
      km.bodyGroup.rotation.y = k.slipAngle;
      km.bodyGroup.rotation.z = k.isDrifting ? k.driftDir * -0.09 : k.steerInput * -0.05;

      // Wheel rotation
      for (const w of km.wheels) {
        if (w.isFront) w.pivot.rotation.y = -k.wheelSteer;
        w.wMesh.rotation.x = k.wheelSpin;
      }

      // Boost flame
      const boosting = k.nitroTimer > 0 || k.miniTurboTimer > 0 || k.boostPadTimer > 0;
      km.flameL.visible = boosting;
      km.flameR.visible = boosting;
      if (boosting) {
        const isTeam = k.nitroTimer > 0 && k.isTeamNitro;
        const s = (isTeam ? 1.25 : 0.85) + Math.sin(nowSec * 36) * 0.25;
        km.flameMat.color.setHex(
          isTeam ? 0x0ea5e9 : k.nitroTimer > 0 ? 0x38bdf8 : 0xf97316
        );
        km.flameL.scale.set(isTeam ? 1.35 : 1, isTeam ? 1.35 : 1, s);
        km.flameR.scale.set(isTeam ? 1.35 : 1, isTeam ? 1.35 : 1, s);
      }

      // Drift sparks & tire skid marks
      if (k.isDrifting && k.grounded) {
        if (Math.random() < 0.72) {
          this.spawnSkidPair(k);
        }
        if (Math.random() < 0.7) {
          const sparkCol = k.driftCharge > 0.7 ? 0x38bdf8 : k.driftCharge > 0.3 ? 0xf97316 : 0xfef08a;
          const backOffset = new THREE.Vector3(
            -Math.sin(k.yaw) * 1.1,
            0.25,
            -Math.cos(k.yaw) * 1.1
          );
          this.spawnSpark(k.pos.clone().add(backOffset), sparkCol);
        }
      }

      // Shield & Bubble
      km.shieldMesh.visible = k.shieldTimer > 0;
      if (k.shieldTimer > 0) km.shieldMesh.rotation.y += dt * 2.2;
      km.bubbleMesh.visible = k.bubbleTimer > 0;
      if (k.bubbleTimer > 0) {
        km.bodyGroup.position.y = Math.sin(nowSec * 8) * 0.22 + 0.35;
      } else {
        km.bodyGroup.position.y = 0;
      }
    }

    // 2. Update item boxes
    for (const ib of this.itemBoxMeshes) {
      ib.mesh.visible = ib.data.active;
      if (ib.data.active) {
        ib.mesh.rotation.y += dt * 2.2;
        ib.mesh.rotation.x += dt * 1.1;
        ib.mesh.position.y = ib.data.pos.y + Math.sin(nowSec * 3.5 + ib.data.s * 10) * 0.2;
      }
    }

    // 3. Update sparks & skid marks
    for (const sp of this.sparkPool) {
      if (sp.life > 0) {
        sp.life -= dt;
        sp.mesh.position.x += sp.vx * dt;
        sp.mesh.position.y += sp.vy * dt;
        sp.mesh.position.z += sp.vz * dt;
        sp.vy -= 14 * dt;
        if (sp.life <= 0) sp.mesh.visible = false;
      }
    }
    for (const sk of this.skidPool) {
      if (sk.life > 0) {
        sk.life -= dt;
        if (sk.life <= 0) sk.mesh.visible = false;
      }
    }

    // 4. Sync hazards (bananas) & projectiles (missiles)
    this._syncDynamicEntities(itemMgr);

    // 5. Chase camera (blends moveYaw & yaw so player sees sideways drift drag)
    if (playerKart) {
      const mYaw = playerKart.moveYaw !== undefined ? playerKart.moveYaw : playerKart.yaw;
      let yawDiff = playerKart.yaw - mYaw;
      while (yawDiff > Math.PI) yawDiff -= Math.PI * 2;
      while (yawDiff < -Math.PI) yawDiff += Math.PI * 2;
      const camYaw = mYaw + yawDiff * 0.32;

      const fwdX = Math.sin(camYaw);
      const fwdZ = Math.cos(camYaw);
      const distBack = 7.4;
      const heightUp = 3.6;

      const desiredPos = new THREE.Vector3(
        playerKart.pos.x - fwdX * distBack,
        playerKart.pos.y + heightUp,
        playerKart.pos.z - fwdZ * distBack
      );
      const desiredLook = new THREE.Vector3(
        playerKart.pos.x + fwdX * 6.0,
        playerKart.pos.y + 1.2,
        playerKart.pos.z + fwdZ * 6.0
      );

      this.camPos.lerp(desiredPos, Math.min(1, dt * 10));
      this.camLook.lerp(desiredLook, Math.min(1, dt * 14));
      this.camera.position.copy(this.camPos);
      this.camera.lookAt(this.camLook);

      const targetFov = playerKart.nitroTimer > 0 ? 74 : (playerKart.miniTurboTimer > 0 || playerKart.boostPadTimer > 0) ? 68 : 62;
      this.currentFov = THREE.MathUtils.lerp(this.currentFov, targetFov, Math.min(1, dt * 8));
      if (Math.abs(this.camera.fov - this.currentFov) > 0.05) {
        this.camera.fov = this.currentFov;
        this.camera.updateProjectionMatrix();
      }
    }

    this.renderer.render(this.scene, this.camera);
  }

  _syncDynamicEntities(itemMgr) {
    if (!itemMgr) return;

    // Hazards
    const activeHIds = new Set(itemMgr.hazards.map((h) => h.id));
    for (const [id, mesh] of this.hazardMeshes.entries()) {
      if (!activeHIds.has(id)) {
        this.scene.remove(mesh);
        this.hazardMeshes.delete(id);
      }
    }
    for (const h of itemMgr.hazards) {
      if (!this.hazardMeshes.has(h.id)) {
        const bg = new THREE.Group();
        const peelMat = new THREE.MeshLambertMaterial({ color: 0xfacc15 });
        for (let k = 0; k < 3; k++) {
          const ang = (k / 3) * Math.PI * 2;
          const petal = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.72, 6), peelMat);
          petal.position.set(Math.cos(ang) * 0.22, 0.16, Math.sin(ang) * 0.22);
          petal.rotation.z = -Math.cos(ang) * 0.95;
          petal.rotation.x = Math.sin(ang) * 0.95;
          bg.add(petal);
        }
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.28, 6), new THREE.MeshLambertMaterial({ color: 0x713f12 }));
        stem.position.y = 0.42;
        bg.add(stem);
        bg.position.copy(h.pos);
        this.scene.add(bg);
        this.hazardMeshes.set(h.id, bg);
      }
    }

    // Projectiles (finned rocket missile with thruster)
    const activePIds = new Set(itemMgr.projectiles.map((p) => p.id));
    for (const [id, mesh] of this.projectileMeshes.entries()) {
      if (!activePIds.has(id)) {
        this.scene.remove(mesh);
        this.projectileMeshes.delete(id);
      }
    }
    for (const p of itemMgr.projectiles) {
      let m = this.projectileMeshes.get(p.id);
      if (!m) {
        const mg = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.05, 8), new THREE.MeshLambertMaterial({ color: 0xe2e8f0 }));
        body.rotation.x = Math.PI / 2;
        const nose = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.5, 8), new THREE.MeshLambertMaterial({ color: 0xef4444 }));
        nose.rotation.x = Math.PI / 2;
        nose.position.z = 0.76;
        const finMat = new THREE.MeshLambertMaterial({ color: 0xef4444 });
        const finH = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.35), finMat);
        finH.position.z = -0.35;
        const finV = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.75, 0.35), finMat);
        finV.position.z = -0.35;
        const glow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 6, 6), new THREE.MeshBasicMaterial({ color: 0xf97316 }));
        glow.position.z = -0.6;
        mg.add(body, nose, finH, finV, glow);
        m = mg;
        this.scene.add(m);
        this.projectileMeshes.set(p.id, m);
      }
      m.position.copy(p.pos);
      m.rotation.y = p.yaw;
    }
  }
}
