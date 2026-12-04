import * as THREE from "three";
import { buildCharacterRig, updateCharacterRig } from "./avatar.js";

export class AvatarPreview {
  constructor(canvas) {
    this.canvas = canvas;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x1b2838);

    this.camera = new THREE.PerspectiveCamera(36, 1, 0.1, 30);
    this.camera.position.set(0, 1.32, 3.95);
    this.camera.lookAt(0, 1.12, 0);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.1;

    const hemi = new THREE.HemisphereLight(0xfff5e4, 0x2c3e55, 0.95);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff6e8, 1.45);
    key.position.set(3.2, 5.2, 4.2);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.9);
    rim.position.set(-3.5, 3.2, -3.5);
    this.scene.add(rim);

    // 腳下旋轉底座
    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.85, 0.95, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 0x33475c, roughness: 0.65 })
    );
    pedestal.position.y = -0.07;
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
