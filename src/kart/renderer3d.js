import * as THREE from "three";

export class KartRenderer3D {
  constructor(canvas) {
    this.canvas = canvas;
    const isMobile = (navigator.maxTouchPoints > 0) || window.innerWidth <= 960;
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.5, 450);

    this.worldGroup = new THREE.Group();
    this.scene.add(this.worldGroup);

    this.kartMeshes = new Map();
    this.itemBoxMeshes = [];
    this.hazardMeshes = new Map();
    this.projectileMeshes = new Map();
    this.sparkPool = [];

    this.camPos = new THREE.Vector3(0, 6, 12);
    this.camLook = new THREE.Vector3(0, 1, 0);
    this.currentFov = 62;

    this._setupLights();
    this._initSparkPool();
    this.resize();
  }

  _setupLights() {
    this.hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.15);
    this.scene.add(this.hemiLight);

    this.dirLight = new THREE.DirectionalLight(0xfffbeb, 1.25);
    this.dirLight.position.set(60, 110, 45);
    this.scene.add(this.dirLight);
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
    this.scene.fog = new THREE.Fog(cfg.fogColor, cfg.fogNear, cfg.fogFar);

    // Base water / lava sea
    const seaGeo = new THREE.PlaneGeometry(900, 900);
    const seaMat = new THREE.MeshBasicMaterial({ color: cfg.waterColor });
    const sea = new THREE.Mesh(seaGeo, seaMat);
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -1.6;
    this.worldGroup.add(sea);

    // Island ground pad under track
    const groundGeo = new THREE.CircleGeometry(210, 48);
    const groundMat = new THREE.MeshLambertMaterial({ color: cfg.groundColor });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.set(45, -0.35, 5);
    this.worldGroup.add(ground);

    // Build road & curb geometry from spline samples
    this._buildRoadRibbon(track);

    // Shortcuts (e.g., Volcano lava bridge)
    if (cfg.shortcuts && cfg.shortcuts.length > 0) {
      cfg.shortcuts.forEach((sc) => {
        const len = sc.start.distanceTo(sc.end);
        const mid = sc.start.clone().add(sc.end).multiplyScalar(0.5);
        const angle = Math.atan2(sc.end.x - sc.start.x, sc.end.z - sc.start.z);
        const bridgeGeo = new THREE.BoxGeometry(sc.width, 0.35, len);
        const bridgeMat = new THREE.MeshLambertMaterial({ color: 0xf97316, emissive: 0x9a3412, emissiveIntensity: 0.45 });
        const bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
        bridge.position.copy(mid);
        bridge.position.y -= 0.08;
        bridge.rotation.y = angle;
        this.worldGroup.add(bridge);
      });
    }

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

  _buildRoadRibbon(track) {
    const samples = track.samples;
    const N = samples.length;
    const cfg = track.cfg;

    const roadPositions = [];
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
    roadGeo.setIndex(roadIndices);
    roadGeo.computeVertexNormals();
    const roadMat = new THREE.MeshLambertMaterial({ color: cfg.roadColor, side: THREE.DoubleSide });
    this.worldGroup.add(new THREE.Mesh(roadGeo, roadMat));

    const curbGeo = new THREE.BufferGeometry();
    curbGeo.setAttribute("position", new THREE.Float32BufferAttribute(curbPositions, 3));
    curbGeo.setAttribute("color", new THREE.Float32BufferAttribute(curbColors, 3));
    curbGeo.setIndex(curbIndices);
    curbGeo.computeVertexNormals();
    const curbMat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    this.worldGroup.add(new THREE.Mesh(curbGeo, curbMat));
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

  _buildScenery(track) {
    const isCoral = track.cfg.id === "coral";
    const trunkGeo = new THREE.CylinderGeometry(0.28, 0.45, 5.2, 6);
    const trunkMat = new THREE.MeshLambertMaterial({ color: 0x92400e });
    const leafGeo = new THREE.ConeGeometry(2.6, 1.6, 6);
    const leafMat = new THREE.MeshLambertMaterial({ color: 0x16a34a });

    const rockGeo = new THREE.DodecahedronGeometry(2.8, 0);
    const rockMat = new THREE.MeshLambertMaterial({ color: isCoral ? 0xfb7185 : 0x1c1917 });
    const lavaGlowMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });

    for (let i = 0; i < track.sampleCount; i += 18) {
      const sp = track.samples[i];
      const side = (i % 36 === 0) ? 1 : -1;
      const dist = sp.halfWidth + 5.5 + (i % 5);
      const pos = sp.point.clone().addScaledVector(sp.normal, side * dist);

      // Ensure prop doesn't collide with another part of the track
      const check = track.projectPoint(pos.x, pos.z);
      if (Math.abs(check.lateral) < check.halfWidth + 3.5) continue;

      if (isCoral) {
        const palm = new THREE.Group();
        palm.position.set(pos.x, -0.3, pos.z);
        const trunk = new THREE.Mesh(trunkGeo, trunkMat);
        trunk.position.y = 2.6;
        trunk.rotation.z = side * 0.12;
        palm.add(trunk);

        const crown = new THREE.Mesh(leafGeo, leafMat);
        crown.position.set(side * -0.3, 5.4, 0);
        palm.add(crown);
        this.worldGroup.add(palm);

        if (i % 54 === 0) {
          const coral = new THREE.Mesh(rockGeo, rockMat);
          coral.position.set(pos.x + side * 3.5, 0.2, pos.z);
          coral.scale.set(0.7, 0.9, 0.7);
          this.worldGroup.add(coral);
        }
      } else {
        const pillar = new THREE.Mesh(rockGeo, rockMat);
        pillar.position.set(pos.x, 1.4, pos.z);
        pillar.scale.set(1.1, 2.2 + (i % 3) * 0.6, 1.1);
        this.worldGroup.add(pillar);

        if (i % 36 === 0) {
          const pool = new THREE.Mesh(new THREE.CircleGeometry(4.2, 10), lavaGlowMat);
          pool.rotation.x = -Math.PI / 2;
          pool.position.set(pos.x + side * 4.5, -0.25, pos.z);
          this.worldGroup.add(pool);
        }
      }
    }
  }

  _createKartMesh(kart) {
    const root = new THREE.Group();

    // Blob shadow
    const shadowGeo = new THREE.CircleGeometry(1.35, 14);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x000000,
      transparent: true,
      opacity: 0.35
    });
    const shadow = new THREE.Mesh(shadowGeo, shadowMat);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.06;
    root.add(shadow);

    const bodyGroup = new THREE.Group();
    root.add(bodyGroup);

    // Main chassis
    const bodyMat = new THREE.MeshLambertMaterial({ color: kart.color });
    const accentMat = new THREE.MeshLambertMaterial({ color: kart.accentColor });
    const darkMat = new THREE.MeshLambertMaterial({ color: 0x1e293b });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.55, 2.2), bodyMat);
    chassis.position.y = 0.55;
    bodyGroup.add(chassis);

    const nose = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.38, 0.7), accentMat);
    nose.position.set(0, 0.48, 1.2);
    bodyGroup.add(nose);

    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 0.42), accentMat);
    spoiler.position.set(0, 1.05, -0.95);
    bodyGroup.add(spoiler);

    // Driver Q-head & helmet
    const head = new THREE.Mesh(
      new THREE.SphereGeometry(0.42, 12, 10),
      new THREE.MeshLambertMaterial({ color: 0xfef3c7 })
    );
    head.position.set(0, 1.18, -0.05);
    bodyGroup.add(head);

    const helmet = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.58),
      bodyMat
    );
    helmet.position.set(0, 1.21, -0.05);
    bodyGroup.add(helmet);

    // 4 wheels
    const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.28, 12);
    wheelGeo.rotateZ(Math.PI / 2);
    const wheelOffsets = [
      [-0.78, 0.34, 0.75, true],
      [0.78, 0.34, 0.75, true],
      [-0.82, 0.36, -0.75, false],
      [0.82, 0.36, -0.75, false]
    ];
    const wheels = [];
    wheelOffsets.forEach(([x, y, z, isFront]) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      const wMesh = new THREE.Mesh(wheelGeo, darkMat);
      pivot.add(wMesh);
      bodyGroup.add(pivot);
      wheels.push({ pivot, wMesh, isFront });
    });

    // Nitro exhaust flames
    const flameGeo = new THREE.ConeGeometry(0.22, 0.9, 8);
    flameGeo.rotateX(-Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const flameL = new THREE.Mesh(flameGeo, flameMat);
    flameL.position.set(-0.35, 0.52, -1.5);
    flameL.visible = false;
    bodyGroup.add(flameL);

    const flameR = new THREE.Mesh(flameGeo, flameMat);
    flameR.position.set(0.35, 0.52, -1.5);
    flameR.visible = false;
    bodyGroup.add(flameR);

    // Shield dome
    const shieldMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.65, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.32,
        wireframe: true
      })
    );
    shieldMesh.position.y = 0.85;
    shieldMesh.visible = false;
    root.add(shieldMesh);

    // Bubble trap
    const bubbleMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 16, 12),
      new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.45
      })
    );
    bubbleMesh.position.y = 1.0;
    bubbleMesh.visible = false;
    root.add(bubbleMesh);

    this.worldGroup.add(root);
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

      // Drift sparks
      if (k.isDrifting && k.grounded && Math.random() < 0.65) {
        const sparkCol = k.driftCharge > 0.7 ? 0x38bdf8 : k.driftCharge > 0.3 ? 0xf97316 : 0xfef08a;
        const backOffset = new THREE.Vector3(
          -Math.sin(k.yaw) * 1.1,
          0.25,
          -Math.cos(k.yaw) * 1.1
        );
        this.spawnSpark(k.pos.clone().add(backOffset), sparkCol);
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

    // 3. Update sparks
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

    // 4. Sync hazards (bananas) & projectiles (missiles)
    this._syncDynamicEntities(itemMgr);

    // 5. Chase camera
    if (playerKart) {
      const fwdX = Math.sin(playerKart.yaw);
      const fwdZ = Math.cos(playerKart.yaw);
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
