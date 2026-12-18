// WebAudio synthesizer for 鬼島卡丁車 (no external audio assets required)
class KartAudio {
  constructor() {
    this.ctx = null;
    try {
      this.muted = localStorage.getItem("tower_kart_muted") === "1";
    } catch (e) {
      this.muted = false;
    }
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(m) {
    this.muted = Boolean(m);
    try {
      localStorage.setItem("tower_kart_muted", this.muted ? "1" : "0");
    } catch (e) {}
  }

  tone(freq, dur = 0.08, type = "sine", vol = 0.12, delay = 0, freqEnd = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (freqEnd !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + dur);
    }
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  countdown(isGo = false) {
    if (isGo) {
      this.tone(880, 0.28, "triangle", 0.18, 0, 1174);
    } else {
      this.tone(440, 0.14, "sine", 0.14);
    }
  }

  driftTick() {
    this.tone(240 + Math.random() * 80, 0.04, "sawtooth", 0.03);
  }

  miniTurbo() {
    this.tone(360, 0.18, "sawtooth", 0.12, 0, 720);
    this.tone(540, 0.14, "triangle", 0.1, 0.03, 960);
  }

  nitro() {
    this.tone(280, 0.35, "sawtooth", 0.14, 0, 920);
    this.tone(420, 0.35, "triangle", 0.12, 0.04, 1280);
  }

  boostPad() {
    this.tone(520, 0.2, "triangle", 0.14, 0, 1040);
  }

  itemPickup() {
    this.tone(587, 0.07, "sine", 0.12, 0);
    this.tone(880, 0.12, "sine", 0.12, 0.06);
  }

  itemUse() {
    this.tone(660, 0.1, "triangle", 0.12, 0, 440);
  }

  hit() {
    this.tone(180, 0.25, "sawtooth", 0.16, 0, 65);
  }

  shieldBlock() {
    this.tone(740, 0.12, "sine", 0.14, 0, 1100);
  }

  lap() {
    this.tone(523, 0.1, "triangle", 0.14, 0);
    this.tone(659, 0.1, "triangle", 0.14, 0.08);
    this.tone(784, 0.18, "triangle", 0.16, 0.16);
  }

  finish(rank = 1) {
    if (rank === 1) {
      [523, 659, 784, 1046].forEach((f, i) => {
        this.tone(f, 0.22, "triangle", 0.15, i * 0.09);
      });
    } else {
      [440, 523, 659].forEach((f, i) => {
        this.tone(f, 0.18, "sine", 0.12, i * 0.1);
      });
    }
  }
}

export const kartAudio = new KartAudio();
