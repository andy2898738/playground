import * as THREE from "three";
import { buildCharacterRig, updateCharacterRig } from "./avatar.js";

export class AvatarPreview {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x102338);

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 20);
    this.camera.position.set(0, 0.82, 2.5);
    this.camera.lookAt(0, 0.68, 0);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    const hemi = new THREE.HemisphereLight(0x6495ed, 0x0b192c, 0.95);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff1d6, 1.35);
    key.position.set(3, 5, 4);
    this.scene.add(key);

    // 浮空魔晶小底座（呼應大廳）
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.62, 0.1, 10),
      new THREE.MeshStandardMaterial({ color: 0x3d7c54, roughness: 0.82, flatShading: true })
    );
    pedestal.position.y = -0.05;
    this.scene.add(pedestal);

    this.rig = null;
    this.yaw = 0.35;
    this.dragging = false;
    this.lastX = 0;
    this.running = false;
    this.elapsed = 0;
    this.clock = new THREE.Clock();

    canvas.addEventListener("pointerdown", (e) => {
      this.dragging = true;
      this.lastX = e.clientX;
    });
    window.addEventListener("pointermove", (e) => {
      if (!this.dragging) return;
      this.yaw += (e.clientX - this.lastX) * 0.015;
      this.lastX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      this.dragging = false;
    });
  }

  setAvatar(config) {
    if (this.rig) this.scene.remove(this.rig.root);
    this.rig = buildCharacterRig(config);
    this.rig.root.rotation.y = this.yaw;
    this.scene.add(this.rig.root);
    this.resize();
  }

  resize() {
    const w = this.canvas.clientWidth || 220;
    const h = this.canvas.clientHeight || 220;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    const tick = () => {
      if (!this.running) return;
      requestAnimationFrame(tick);
      const dt = Math.min(0.05, this.clock.getDelta());
      this.elapsed += dt;
      if (this.rig) {
        if (!this.dragging) this.yaw += dt * 0.55;
        this.rig.root.rotation.y = this.yaw;
        updateCharacterRig(this.rig, dt, 0, this.elapsed);
      }
      this.renderer.render(this.scene, this.camera);
    };
    tick();
  }

  stop() {
    this.running = false;
  }
}
