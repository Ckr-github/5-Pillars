// Lightweight procedural Web Audio synthesizer for game feedback (zero external audio asset dependencies)

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public tone(freq: number, duration = 0.14, type: OscillatorType = 'sine', volume = 0.08, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public click() {
    this.tone(540, 0.06, 'triangle', 0.05);
  }

  public pickup() {
    this.tone(587.33, 0.1, 'sine', 0.08, 0);
    this.tone(880, 0.16, 'sine', 0.09, 0.07);
  }

  public sequenceNote(index: number) {
    const notes = [392.0, 523.25, 659.25, 783.99];
    this.tone(notes[index % notes.length], 0.22, 'triangle', 0.1);
  }

  public error() {
    this.tone(180, 0.18, 'sawtooth', 0.07, 0);
    this.tone(135, 0.25, 'sawtooth', 0.07, 0.12);
  }

  public success() {
    const chord = [523.25, 659.25, 783.99, 1046.5];
    chord.forEach((f, idx) => this.tone(f, 0.24, 'triangle', 0.08, idx * 0.07));
  }

  public fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    notes.forEach((f, idx) => this.tone(f, 0.32, 'sine', 0.09, idx * 0.09));
  }
}

export const sound = new SoundEngine();
