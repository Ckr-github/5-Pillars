class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.biomeInterval = null;
    this.activeBiome = null;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, dur = 0.14, type = 'sine', vol = 0.08, delay = 0) {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g);
    g.connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  setBiome(worldId) {
    if (this.activeBiome === worldId) return;
    this.activeBiome = worldId;
    if (this.biomeInterval) clearInterval(this.biomeInterval);
    this.biomeInterval = setInterval(() => {
      if (!this.enabled) return;
      if (this.activeBiome === 'hub' || this.activeBiome === 'p3') {
        // Gentle birdsong / garden chime
        this.tone(1650 + Math.random() * 450, 0.08, 'sine', 0.015, 0);
        this.tone(1950 + Math.random() * 350, 0.09, 'sine', 0.015, 0.09);
      } else if (this.activeBiome === 'p1' || this.activeBiome === 'p4') {
        // Subtle tech pulse
        this.tone(220, 0.25, 'triangle', 0.014, 0);
      } else if (this.activeBiome === 'p2') {
        // Mountain breeze chime
        this.tone(440, 0.4, 'sine', 0.012, 0);
      } else if (this.activeBiome === 'p5') {
        // Cosmic harmonic pad
        this.tone(329.63, 0.55, 'sine', 0.013, 0);
        this.tone(493.88, 0.55, 'sine', 0.01, 0.1);
      }
    }, 4200);
  }

  click() { this.tone(560, 0.06, 'triangle', 0.05); }
  chime() { this.tone(523.25, 0.14, 'sine', 0.07, 0); this.tone(659.25, 0.2, 'sine', 0.07, 0.07); }
  land() { this.tone(180, 0.07, 'sine', 0.035, 0); }
  jump() {
    const c = this.ensure();
    if (!c) return;
    const t = c.currentTime;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(250, t);
    o.frequency.exponentialRampToValueAtTime(560, t + 0.14);
    g.gain.setValueAtTime(0.001, t);
    g.gain.exponentialRampToValueAtTime(0.07, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + 0.17);
  }
  pulse() {
    this.tone(440, 0.12, 'triangle', 0.08, 0);
    this.tone(880, 0.18, 'sine', 0.07, 0.04);
  }
  pickup() { this.tone(659.25, 0.1, 'sine', 0.08, 0); this.tone(987.77, 0.17, 'sine', 0.08, 0.06); }
  warp() {
    [330, 440, 587.33, 783.99].forEach((f, i) => this.tone(f, 0.22, 'sine', 0.065, i * 0.08));
  }
  error() { this.tone(210, 0.15, 'sawtooth', 0.06, 0); this.tone(160, 0.18, 'sawtooth', 0.05, 0.1); }
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.28, 'triangle', 0.085, i * 0.08));
  }
}

export const sfx = new SoundEngine();
