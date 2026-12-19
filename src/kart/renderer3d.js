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

    // Boost pads
    track.boostPads.forEach((pad) => {
      const geo = new THREE.PlaneGeometry(5.2, 6.5);
      const mat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        side: THREE.DoubleSide
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(pad.pos);
      mesh.position.y += 0.07;
      mesh.rotation.x = -Math.PI / 2;
      mesh.rotation.z = -Math.atan2(pad.tangent.x, pad.tangent.z);
      this.worldGroup.add(mesh);
    });

    // Item boxes (in item mode)
    if (mode === "item") {
      const boxGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45);
      track.itemBoxes.forEach((ib) => {
        const mat = new THREE.MeshPhongMaterial({
          color: 0xfbbf24,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.5,
          transparent: true,
          opacity: 0.92
        });
        const mesh = new THREE.Mesh(boxGeo, mat);
        mesh.position.copy(ib.pos);
        this.worldGroup.add(mesh);
        this.itemBoxMeshes.push({ data: ib, mesh });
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
          : { deck: 0x0f172a, rail: 0x22d3ee, post: 0xe879f9, strip: 0xe879f9 };

    const g = new THREE.Group();
    g.position.copy(mid);
    g.rotation.y = angle;

    // Main solid bridge deck
    const deckGeo = new THREE.BoxGeometry(sc.width, 0.42, len);
    const deckMat = new THREE.MeshLambertMaterial({ color: palette.deck });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = -0.18;
    g.add(deck);

    // Side rails + glowing trim
    const railGeo = new THREE.BoxGeometry(0.26, 0.42, len);
    const railMat = new THREE.MeshBasicMaterial({ color: palette.rail });
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(railGeo, railMat);
      rail.position.set(side * (sc.width * 0.5 - 0.14), 0.18, 0);
      g.add(rail);
    }

    // Center glowing boost chevrons / guide pads
    const padCount = Math.max(2, Math.floor(len / 14));
    const padGeo = new THREE.PlaneGeometry(sc.width * 0.48, 3.2);
    const padMat = new THREE.MeshBasicMaterial({ color: palette.strip, side: THREE.DoubleSide });
    for (let i = 0; i < padCount; i++) {
      const zOff = -len * 0.38 + (i / Math.max(1, padCount - 1)) * (len * 0.76);
      const pad = new THREE.Mesh(padGeo, padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0, 0.05, zOff);
      g.add(pad);
    }

    // Support pilings / piers underneath
    const postCount = Math.max(2, Math.floor(len / 20));
    const postGeo = new THREE.BoxGeometry(sc.width * 0.72, 0.7, 1.1);
    const postMat = new THREE.MeshLambertMaterial({ color: palette.post });
    for (let i = 0; i < postCount; i++) {
      const zOff = -len * 0.36 + (i / Math.max(1, postCount - 1)) * (len * 0.72);
      const post = new THREE.Mesh(postGeo, postMat);
      post.position.set(0, -0.52, zOff);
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

    for (let i = 0; i <= N; i++) {
      const sp = samples[i % N];
      const hw = sp.halfWidth;
      const cw = hw + 1.1;

      const lRoad = sp.point.clone().addScaledVector(sp.normal, -hw);
      const rRoad = sp.point.clone().addScaledVector(sp.normal, hw);
      roadPositions.push(lRoad.x, lRoad.y + 0.02, lRoad.z);
      roadPositions.push(rRoad.x, rRoad.y + 0.02, rRoad.z);
      const vCoord = i * 0.22;
      roadUvs.push(0, vCoord, 1, vCoord);

      const lCurb = sp.point.clone().addScaledVector(sp.normal, -cw);
      const rCurb = sp.point.clone().addScaledVector(sp.normal, cw);
      curbPositions.push(lCurb.x, lCurb.y - 0.02, lCurb.z);
      curbPositions.push(rCurb.x, rCurb.y - 0.02, rCurb.z);

      const c = (Math.floor(i / 4) % 2 === 0) ? colA : colB;
      curbColors.push(c.r, c.g, c.b, c.r, c.g, c.b);

      if (i < N) {
        const b = i * 2;
        roadIndices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
        curbIndices.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
      }
    }

    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute("position", new THREE.Float32BufferAttribute(roadPositions, 3));
    roadGeo.setAttribute("uv", new THREE.Float32BufferAttribute(roadUvs, 2));
    roadGeo.setIndex(roadIndices);
    roadGeo.computeVertexNormals();
    const roadTex = this._createAsphaltTexture(cfg.roadColor);
    const roadMat = new THREE.MeshLambertMaterial({ map: roadTex, color: 0xffffff, side: THREE.DoubleSide });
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
        const slopeOutA = cwA + Math.max(1.8, a.point.y * 1.35);
        const slopeOutB = cwB + Math.max(1.8, b.point.y * 1.35);
        const laBot = a.point.clone().addScaledVector(a.normal, -slopeOutA); laBot.y = -0.45;
        const raBot = a.point.clone().addScaledVector(a.normal, slopeOutA);  raBot.y = -0.45;
        const lbBot = b.point.clone().addScaledVector(b.normal, -slopeOutB); lbBot.y = -0.45;
        const rbBot = b.point.clone().addScaledVector(b.normal, slopeOutB);  rbBot.y = -0.45;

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

    // 2. Concrete/steel bridge piers under elevated spans (skipping if overlapping a lower road)
    const pierMat = new THREE.MeshLambertMaterial({
      color: cfg.id === "neon" ? 0x334155 : cfg.id === "volcano" ? 0x292524 : 0xcbd5e1
    });
    const footMat = new THREE.MeshLambertMaterial({ color: 0x475569 });

    for (let i = 0; i < N; i += 24) {
      const sp = samples[i];
      if (sp.point.y < 2.4) continue;

      // Ensure pier does not land on a lower road segment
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

  _buildStartGantry(track) {
    const sp = track.samples[0];
    const yaw = Math.atan2(sp.tangent.x, sp.tangent.z);
    const gantry = new THREE.Group();
    gantry.position.copy(sp.point);
    gantry.rotation.y = yaw;

    const hw = sp.halfWidth + 0.8;
    const pillarGeo = new THREE.BoxGeometry(0.9, 6.2, 0.9);
    const pillarMat = new THREE.MeshLambertMaterial({ color: 0xf8fafc });

    const leftP = new THREE.Mesh(pillarGeo, pillarMat);
    leftP.position.set(-hw, 3.1, 0);
    gantry.add(leftP);

    const rightP = new THREE.Mesh(pillarGeo, pillarMat);
    rightP.position.set(hw, 3.1, 0);
    gantry.add(rightP);

    const bannerGeo = new THREE.BoxGeometry(hw * 2 + 1.2, 1.4, 0.7);
    const bannerMat = new THREE.MeshLambertMaterial({ color: 0xef4444 });
    const banner = new THREE.Mesh(bannerGeo, bannerMat);
    banner.position.set(0, 6.0, 0);
    gantry.add(banner);

    // Checkered strip on road
    const stripGeo = new THREE.PlaneGeometry(sp.halfWidth * 1.9, 2.2);
    const stripMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, side: THREE.DoubleSide });
    const strip = new THREE.Mesh(stripGeo, stripMat);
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
    const w = 1536;
    const h = 384;
    const cvs = document.createElement("canvas");
    cvs.width = w;
    cvs.height = h;
    const ctx = cvs.getContext("2d");

    const skyHex = `#${cfg.skyColor.toString(16).padStart(6, "0")}`;
    const fogHex = `#${cfg.fogColor.toString(16).padStart(6, "0")}`;
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, skyHex);
    grad.addColorStop(0.68, fogHex);
    grad.addColorStop(1, fogHex);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    if (tid === "coral") {
      // Soft clouds
      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      for (let i = 0; i < 16; i++) {
        const x = (i * 110 + 30) % w;
        const y = 75 + (i % 3) * 35;
        ctx.beginPath();
        ctx.ellipse(x, y, 52, 16, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 26, y - 8, 34, 14, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // Distant turquoise islands & lighthouse silhouettes
      ctx.fillStyle = "rgba(14, 116, 144, 0.45)";
      for (let i = 0; i < 8; i++) {
        const x = i * 195;
        ctx.beginPath();
        ctx.moveTo(x, h);
        ctx.quadraticCurveTo(x + 90, h - 95 - (i % 3) * 28, x + 195, h);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(248, 250, 252, 0.85)";
      ctx.fillRect(380, h - 135, 16, 60);
      ctx.fillStyle = "#ef4444";
      ctx.fillRect(380, h - 120, 16, 12);
    } else if (tid === "volcano") {
      // Jagged volcanic peaks & glowing lava fissures
      ctx.fillStyle = "rgba(28, 25, 23, 0.85)";
      for (let i = 0; i < 12; i++) {
        const x = i * 132;
        const pk = 110 + (i % 4) * 38;
        ctx.beginPath();
        ctx.moveTo(x - 20, h);
        ctx.lineTo(x + 65, h - pk);
        ctx.lineTo(x + 150, h);
        ctx.fill();
        if (i % 3 === 0) {
          ctx.fillStyle = "rgba(249, 115, 22, 0.6)";
          ctx.beginPath();
          ctx.arc(x + 65, h - pk + 6, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "rgba(28, 25, 23, 0.85)";
        }
      }
    } else if (tid === "sakura") {
      // Misty layered hills + Mt Fuji peak
      ctx.fillStyle = "rgba(244, 114, 182, 0.25)";
      for (let i = 0; i < 10; i++) {
        const x = i * 160;
        ctx.beginPath();
        ctx.moveTo(x, h);
        ctx.quadraticCurveTo(x + 80, h - 90 - (i % 2) * 30, x + 165, h);
        ctx.fill();
      }
      // Mt Fuji silhouette
      ctx.fillStyle = "rgba(100, 116, 139, 0.52)";
      ctx.beginPath();
      ctx.moveTo(560, h);
      ctx.lineTo(720, h - 185);
      ctx.lineTo(790, h - 185);
      ctx.lineTo(950, h);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.82)";
      ctx.beginPath();
      ctx.moveTo(682, h - 140);
      ctx.lineTo(720, h - 185);
      ctx.lineTo(790, h - 185);
      ctx.lineTo(828, h - 140);
      ctx.fill();
    } else {
      // Cyber skyscraper skyline with lit neon windows
      for (let i = 0; i < 42; i++) {
        const x = i * 37;
        const bh = 70 + ((i * 53) % 150);
        ctx.fillStyle = "#090d1a";
        ctx.fillRect(x, h - bh, 32, bh);
        ctx.fillStyle = i % 2 === 0 ? "rgba(34, 211, 238, 0.65)" : "rgba(232, 121, 249, 0.65)";
        ctx.fillRect(x + 4, h - bh + 8, 24, 3);
        for (let wy = h - bh + 18; wy < h - 12; wy += 14) {
          if ((wy + i) % 3 === 0) {
            ctx.fillStyle = "rgba(224, 242, 254, 0.35)";
            ctx.fillRect(x + 6, wy, 7, 6);
            ctx.fillRect(x + 19, wy, 7, 6);
          }
        }
      }
    }

    const tex = new THREE.CanvasTexture(cvs);
    tex.colorSpace = THREE.SRGBColorSpace;
    const cylGeo = new THREE.CylinderGeometry(radius, radius, 155, 48, 1, true);
    const cylMat = new THREE.MeshBasicMaterial({ map: tex, side: THREE.BackSide, fog: false });
    const cyl = new THREE.Mesh(cylGeo, cylMat);
    cyl.position.set(cx, 56, cz);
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

  _buildScenery(track) {
    const tid = track.cfg.id;
    const isCoral = tid === "coral";
    const isSakura = tid === "sakura";
    const isNeon = tid === "neon";

    const placements = [];
    for (let i = 0; i < track.sampleCount; i += 10) {
      const sp = track.samples[i];
      const side = (i % 20 === 0) ? 1 : -1;
      const dist = sp.halfWidth + 5.4 + (i % 6);
      const pos = sp.point.clone().addScaledVector(sp.normal, side * dist);
      const check = track.projectPoint(pos.x, pos.z);
      if (Math.abs(check.lateral) < check.halfWidth + 3.5) continue;
      placements.push({ x: pos.x, z: pos.z, side, i });
    }
    if (placements.length === 0) return;

    const dummy = new THREE.Object3D();
    const addInstanced = (geo, mat, items, setupFn) => {
      if (items.length === 0) return;
      const im = new THREE.InstancedMesh(geo, mat, items.length);
      items.forEach((p, idx) => {
        setupFn(dummy, p, idx);
        dummy.updateMatrix();
        im.setMatrixAt(idx, dummy.matrix);
      });
      im.instanceMatrix.needsUpdate = true;
      this.worldGroup.add(im);
    };

    if (isCoral) {
      // Realistic Coconut Palm Trees: 3-segment curved trunk + 7 arching fronds + 3 coconuts
      const segGeo = new THREE.CylinderGeometry(0.24, 0.34, 2.0, 7);
      const trunkMat = new THREE.MeshLambertMaterial({ color: 0x7c5338 });
      const trunkSegs = [];
      const fronds = [];
      const coconuts = [];

      placements.forEach((p) => {
        const lean = p.side * 0.14;
        const hScale = 0.9 + (p.i % 3) * 0.15;
        let cx = p.x, cy = 0.7, cz = p.z;
        for (let s = 0; s < 3; s++) {
          const tilt = lean * (s + 1);
          trunkSegs.push({ x: cx, y: cy, z: cz, rz: tilt, sy: hScale, sx: 1 - s * 0.14 });
          cx += Math.sin(-tilt) * 1.65 * hScale;
          cy += Math.cos(tilt) * 1.75 * hScale;
        }
        const crownY = cy - 0.15;
        for (let f = 0; f < 7; f++) {
          const ang = (f / 7) * Math.PI * 2 + (p.i % 5) * 0.3;
          fronds.push({ x: cx, y: crownY, z: cz, ry: ang, droop: 0.42 + (f % 2) * 0.14, len: 0.95 + (f % 3) * 0.12 });
        }
        for (let k = 0; k < 3; k++) {
          const ang = (k / 3) * Math.PI * 2;
          coconuts.push({ x: cx + Math.cos(ang) * 0.32, y: crownY - 0.25, z: cz + Math.sin(ang) * 0.32 });
        }
      });

      addInstanced(segGeo, trunkMat, trunkSegs, (d, s) => {
        d.position.set(s.x, s.y, s.z);
        d.rotation.set(0, 0, s.rz);
        d.scale.set(s.sx, s.sy, s.sx);
      });

      // Arching palm frond blade (elongated tapered diamond)
      const frondGeo = new THREE.ConeGeometry(0.46, 3.5, 4);
      frondGeo.scale(1.0, 1.0, 0.18);
      frondGeo.translate(0, 1.6, 0);
      frondGeo.rotateX(Math.PI * 0.42);
      const frondMat = new THREE.MeshLambertMaterial({ color: 0x228b22 });
      addInstanced(frondGeo, frondMat, fronds, (d, f) => {
        d.position.set(f.x, f.y, f.z);
        d.rotation.set(f.droop, f.ry, 0);
        d.scale.set(1, f.len, 1);
      });

      const cocoGeo = new THREE.DodecahedronGeometry(0.24, 0);
      const cocoMat = new THREE.MeshLambertMaterial({ color: 0x5c3a21 });
      addInstanced(cocoGeo, cocoMat, coconuts, (d, c) => {
        d.position.set(c.x, c.y, c.z);
        d.rotation.set(0, 0, 0);
        d.scale.set(1, 1.15, 1);
      });
    } else if (isSakura) {
      // Realistic Branching Sakura Trees: tapered trunk + 3 forked limbs + 6 blossom clusters
      const trunkGeo = new THREE.CylinderGeometry(0.26, 0.46, 3.6, 7);
      const branchGeo = new THREE.CylinderGeometry(0.11, 0.21, 2.3, 6);
      branchGeo.translate(0, 1.0, 0);
      const barkMat = new THREE.MeshLambertMaterial({ color: 0x4a3222 });

      const branches = [];
      const clustersA = [];
      const clustersB = [];

      addInstanced(trunkGeo, barkMat, placements, (d, p) => {
        d.position.set(p.x, 1.5, p.z);
        d.rotation.set(0, p.i * 0.5, p.side * 0.06);
        d.scale.set(1, 1, 1);

        for (let b = 0; b < 3; b++) {
          const ang = (b / 3) * Math.PI * 2 + (p.i % 4) * 0.4;
          branches.push({ x: p.x, y: 2.9, z: p.z, ry: ang, tilt: 0.52 });
          const bx = p.x + Math.sin(ang) * 1.35;
          const bz = p.z + Math.cos(ang) * 1.35;
          (b % 2 === 0 ? clustersA : clustersB).push({ x: bx, y: 4.55 + (b % 2) * 0.35, z: bz, s: 0.95 + (b % 3) * 0.14 });
        }
        clustersA.push({ x: p.x, y: 5.25, z: p.z, s: 1.25 });
        clustersB.push({ x: p.x + 0.45, y: 4.85, z: p.z - 0.35, s: 1.0 });
      });

      addInstanced(branchGeo, barkMat, branches, (d, b) => {
        d.position.set(b.x, b.y, b.z);
        d.rotation.set(b.tilt, b.ry, 0);
        d.scale.set(1, 1, 1);
      });

      const leafGeo = new THREE.IcosahedronGeometry(1.35, 1);
      addInstanced(leafGeo, new THREE.MeshLambertMaterial({ color: 0xf472b6 }), clustersA, (d, c) => {
        d.position.set(c.x, c.y, c.z);
        d.rotation.set(0, c.x, 0);
        d.scale.set(c.s * 1.15, c.s * 0.78, c.s * 1.15);
      });
      addInstanced(leafGeo, new THREE.MeshLambertMaterial({ color: 0xfbcfe8 }), clustersB, (d, c) => {
        d.position.set(c.x, c.y, c.z);
        d.rotation.set(0, c.z, 0);
        d.scale.set(c.s * 1.1, c.s * 0.75, c.s * 1.1);
      });
    } else if (isNeon) {
      // Realistic Lit-Window Skyscrapers + rooftop spires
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

      const towerGeo = new THREE.BoxGeometry(3.8, 14, 3.8);
      const towerMat = new THREE.MeshLambertMaterial({ map: facTex, color: 0xffffff });
      addInstanced(towerGeo, towerMat, placements, (d, p) => {
        const hs = 0.75 + (p.i % 4) * 0.42;
        d.position.set(p.x, 6.2 * hs - 0.5, p.z);
        d.rotation.set(0, 0, 0);
        d.scale.set(1, hs, 1);
      });

      const spireGeo = new THREE.CylinderGeometry(0.05, 0.22, 3.2, 6);
      addInstanced(spireGeo, new THREE.MeshBasicMaterial({ color: 0x38bdf8 }), placements, (d, p) => {
        const hs = 0.75 + (p.i % 4) * 0.42;
        d.position.set(p.x, 13.2 * hs + 0.8, p.z);
        d.rotation.set(0, 0, 0);
        d.scale.set(1, 1, 1);
      });
    } else {
      // Realistic Multi-tiered Basalt Crags + Magma Vents
      const rockGeo = new THREE.IcosahedronGeometry(2.6, 1);
      const rockMat = new THREE.MeshLambertMaterial({ color: 0x292524 });
      addInstanced(rockGeo, rockMat, placements, (d, p) => {
        const sy = 1.6 + (p.i % 3) * 0.65;
        d.position.set(p.x, 1.1, p.z);
        d.rotation.set(0.15, p.i * 0.3, 0.1);
        d.scale.set(1.15, sy, 1.05);
      });

      const lavaItems = placements.filter((_, idx) => idx % 3 === 0);
      const poolGeo = new THREE.CircleGeometry(4.0, 12);
      poolGeo.rotateX(-Math.PI / 2);
      addInstanced(poolGeo, new THREE.MeshBasicMaterial({ color: 0xea580c }), lavaItems, (d, p) => {
        d.position.set(p.x + p.side * 4.2, -0.25, p.z);
        d.rotation.set(0, 0, 0);
        d.scale.set(1, 1, 1);
      });
    }
  }

  _createKartMesh(kart) {
    const built = buildDetailedKartMesh(kart.kartId || "formula", kart.color);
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

      km.root.position.copy(k.pos);
      km.root.rotation.y = k.yaw;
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
        const s = 0.85 + Math.sin(nowSec * 36) * 0.25;
        km.flameMat.color.setHex(k.nitroTimer > 0 ? 0x38bdf8 : 0xf97316);
        km.flameL.scale.set(1, 1, s);
        km.flameR.scale.set(1, 1, s);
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
        const m = new THREE.Mesh(
          new THREE.ConeGeometry(0.55, 0.9, 8),
          new THREE.MeshLambertMaterial({ color: 0xfacc15 })
        );
        m.position.copy(h.pos);
        this.scene.add(m);
        this.hazardMeshes.set(h.id, m);
      }
    }

    // Projectiles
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
        const geo = new THREE.ConeGeometry(0.45, 1.4, 8);
        geo.rotateX(Math.PI / 2);
        m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0xef4444 }));
        this.scene.add(m);
        this.projectileMeshes.set(p.id, m);
      }
      m.position.copy(p.pos);
      m.rotation.y = p.yaw;
    }
  }
}
