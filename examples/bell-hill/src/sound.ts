import type { Ev } from './sim.ts';

export class Sound {
  // everything made in code, no files
  private c?: AudioContext;
  private out!: GainNode;
  private roll!: GainNode;
  private filt!: BiquadFilterNode;
  private noise!: AudioBuffer;
  private on = true;
  start() {
    if (this.c) { if (this.c.state === 'suspended') this.c.resume(); return; }
    const c = this.c = new AudioContext();
    this.out = c.createGain();
    this.out.gain.value = 0.7;
    const lim = c.createDynamicsCompressor();
    this.out.connect(lim).connect(c.destination);
    const n = this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = n.getChannelData(0);
    let b = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      b = b * 0.97 + w * 0.09;
      d[i] = b + w * 0.12;
    }
    const s = c.createBufferSource();
    s.buffer = n;
    s.loop = true;
    this.filt = c.createBiquadFilter();
    this.filt.type = 'lowpass';
    this.roll = c.createGain();
    this.roll.gain.value = 0;
    s.connect(this.filt).connect(this.roll).connect(this.out);
    s.start();
  }
  mute() { this.on = !this.on; if (this.c) this.out.gain.value = this.on ? 0.7 : 0; }
  update(v: number, big: number) {
    if (!this.c) return;
    const t = this.c.currentTime;
    this.roll.gain.setTargetAtTime(v / 23 * (0.5 + big * 0.7), t, 0.06);
    this.filt.frequency.setTargetAtTime(1500 - big * 1050 + v * 18, t, 0.08);
  }
  private hiss(f: number, len: number, vol: number, type: BiquadFilterType = 'lowpass') {
    const c = this.c!, s = c.createBufferSource(), g = c.createGain(), q = c.createBiquadFilter(), t = c.currentTime;
    s.buffer = this.noise;
    s.playbackRate.value = 0.95 + Math.random() * 0.1;
    q.type = type;
    q.frequency.value = f;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    s.connect(q).connect(g).connect(this.out);
    s.start(t, Math.random());
    s.stop(t + len);
  }
  private tone(f: number, len: number, vol: number, to = f, at = 0) {
    const c = this.c!, o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at, p = 0.95 + Math.random() * 0.1;
    o.frequency.setValueAtTime(f * p, t);
    o.frequency.exponentialRampToValueAtTime(to * p, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(this.out);
    o.start(t);
    o.stop(t + len);
  }
  event(e: Ev) {
    if (!this.c) return;
    if (e.type === 'smash') {
      this.hiss(3200, 0.28, 1.1, 'bandpass');
      this.tone(170 - e.r * 30, 0.25, 0.8, 50);
      this.tone(620 + e.r * 160, 0.16, 0.12, 900);
    }
    if (e.type === 'bite') { this.hiss(700, 0.4, 1.8); this.tone(120, 0.4, 1, 34); }
    if (e.type === 'deep') {
      this.hiss(1900, 0.35, 0.5, 'bandpass');
      this.tone(520, 0.14, 0.12, 660);
      this.tone(780, 0.2, 0.1, 990, 0.07);
    }
    if (e.type === 'fail') { this.tone(420, 0.35, 0.3, 300); this.tone(300, 0.7, 0.3, 140, 0.22); }
    if (e.type === 'bell') {
      const f = 520 - e.r * 110;
      [1, 2.01, 2.76, 5.4].forEach((m, i) => this.tone(f * m, 4 - i * 0.8, 0.5 / (i + 1), f * m));
      this.tone(90, 0.5, 1, 40);
    }
  }
}
