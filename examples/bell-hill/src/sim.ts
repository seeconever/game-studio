// rules only, no pictures. Fixed step, seeded, so the same keys give the same run
import { S, THINGS, type Kind } from './settings.ts';
export type Thing = { kind: Kind; x: number; s: number; gone: boolean; turn: number };
export type Patch = { x: number; s: number; half: number; long: number };
export type Ev = { type: 'smash' | 'bite' | 'deep' | 'fail' | 'bell'; x: number; s: number; kind?: Kind; r: number };

export const rng = (n: number) => () => {
  n = (n + 0x6d2b79f5) | 0;
  let t = Math.imul(n ^ (n >>> 15), 1 | n);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const cl = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
export const bend = (s: number) => (Math.sin(s * 0.0105) * 16 + Math.sin(s * 0.027 + 1) * 4) * cl(s / 90, 0, 1); // the valley turns

export const ground = (x: number, s: number) => {
  // x from the middle of the valley
  const e = Math.max(0, Math.abs(x) - S.halfWidth);
  return -S.slope * s + Math.sin(s * 0.045) * 1.6 + Math.sin(s * 0.11 + x * 0.12) * 0.35 + 11 * (1 - Math.exp(-e * e / 190)) + e * 0.2;
};

export function level(seed: number) {
  const R = rng(seed), things: Thing[] = [], snow: Patch[] = [], path: [number, number][] = [];
  let s = S.firstDanger, way = 0;
  snow.push({ x: 0, s: 34, half: 1.6, long: 9 });
  while (s < S.length - 45) {
    const p = s / S.length, big = 0.5 + p * 1.25; // ball you probably have here
    const old = way;
    way = cl(way + (R() - 0.5) * 10, -6.2, 6.2);
    if (Math.abs(way - old) < 3.6) way = old > 0 ? old - 4 - R() * 2 : old + 4 + R() * 2;
    path.push([s, way]);
    const free = big + 1.6, pool: Kind[] = p < 0.12 ? ['stump', 'stump', 'fence'] : p < 0.35 ? ['stump', 'fence', 'snowman', 'rock'] : p < 0.65 ? ['fence', 'snowman', 'rock', 'pine'] : ['snowman', 'rock', 'cabin', 'pine', 'fence'];
    const n = 1 + Math.floor(R() * 1.6 + p * 1.8);
    for (let i = 0, t = 0; i < n && t < 14; t++) {
      const kind = pool[Math.floor(R() * pool.length)], x = i === 0 && t < 6 ? old + (R() - 0.5) * 1.6 : (R() * 2 - 1) * (S.halfWidth - 0.6), o = s + (i === 0 ? 0 : (R() - 0.5) * 3); // the first one stands where the last free way was
      if (Math.abs(x - way) < free + THINGS[kind].half) continue;
      if (things.some(q => Math.abs(q.s - o) < 7 && Math.abs(q.x - x) < THINGS[kind].half + THINGS[q.kind].half + 0.7)) continue;
      things.push({ kind, x, s: o, gone: false, turn: R() });
      i++;
    }
    if (R() < 0.62) {
      // deep snow, often next to something that bites
      const x = cl(way + (R() < 0.5 ? -1 : 1) * (R() * 3.2), -7, 7);
      if (!things.some(q => Math.abs(q.s - s - 9) < 9 && Math.abs(q.x - x) < 1.4 + THINGS[q.kind].half)) snow.push({ x, s: s + 9, half: 1.35, long: 6 + R() * 5 });
    }
    s += (S.speedSmall + (S.speedBig - S.speedSmall) * p * 0.75) * S.rowGap * (1.05 - p * 0.18);
  }
  path.push([S.length, 0]);
  return { things, snow, path };
}

export class Sim {
  t = 0;
  x = 0;
  s = 0;
  v = 0;
  vx = 0;
  r = S.startR;
  hold = 0;
  safe = 0;
  over: '' | 'fail' | 'bell' = '';
  hits = 0;
  smashed = 0;
  best = S.startR;
  things: Thing[];
  snow: Patch[];
  path: [number, number][];
  ev: Ev[] = [];
  private wasDeep = false;
  seed: number;
  constructor(seed: number) {
    this.seed = seed;
    const l = level(seed);
    this.things = l.things;
    this.snow = l.snow;
    this.path = l.path;
  }
  get big() { return cl((this.r - S.startR) / (S.maxR - S.startR), 0, 1); }
  step(dt: number, steer: number) {
    if (this.over) return;
    if (this.hold > 0) { this.hold -= dt; return; }
    this.t += dt;
    this.safe = Math.max(0, this.safe - dt);
    const b = this.big, vt = S.speedSmall + (S.speedBig - S.speedSmall) * b;
    this.v += (vt - this.v) * (1 - Math.exp(-dt * 2.2 / S.speedUp));
    const side = S.sideSmall + (S.sideBig - S.sideSmall) * b, grip = S.gripSmall + (S.gripBig - S.gripSmall) * b;
    const push = -(bend(this.s + 2) - 2 * bend(this.s) + bend(this.s - 2)) / 4 * this.v * this.v * S.curvePush; // bends carry you outward
    this.vx += (steer * side + push - this.vx) * (1 - Math.exp(-dt / grip));
    this.x += this.vx * dt;
    this.s += this.v * dt;
    const lim = S.halfWidth + 1.2 - this.r * 0.4;
    if (Math.abs(this.x) > lim) { this.x = Math.sign(this.x) * lim; this.vx *= -0.35; }
    this.r += S.growPerMetre * this.v * dt * (this.r < 1.6 ? 1 : 0.6);
    const deep = this.snow.some(q => Math.abs(q.s - this.s) < q.long && Math.abs(q.x - this.x) < q.half + this.r * 0.4);
    if (deep) {
      this.r += S.deepSnow * this.v * dt;
      if (!this.wasDeep) this.ev.push({ type: 'deep', x: this.x, s: this.s, r: this.r });
    }
    this.wasDeep = deep;
    this.r = Math.min(S.maxR, this.r);
    for (const q of this.things) {
      if (q.gone || Math.abs(q.s - this.s) > 6) continue;
      const k = THINGS[q.kind], dx = Math.max(0, Math.abs(q.x - this.x) - k.half), ds = Math.max(0, Math.abs(q.s - this.s) - k.deep), reach = this.r * 0.82;
      if (dx * dx + ds * ds > reach * reach) continue;
      if (this.r >= k.need) {
        q.gone = true;
        this.smashed++;
        this.r = Math.min(S.maxR, this.r + S.smashGain);
        this.v *= S.smashSpeed;
        this.hold = k.heavy ? S.pauseHeavy : S.pauseLight;
        this.ev.push({ type: 'smash', x: q.x, s: q.s, kind: q.kind, r: this.r });
      } else if (this.safe <= 0) {
        this.hits++;
        this.r *= 1 - S.biteShare;
        this.v *= S.biteSpeed;
        this.safe = S.safeTime;
        this.hold = S.pauseHeavy;
        const away = Math.sign(this.x - q.x) || 1;
        this.vx = away * 9;
        if (q.kind !== 'pine') q.gone = true;
        this.ev.push({ type: 'bite', x: q.x, s: q.s, kind: q.kind, r: this.r });
        if (this.r < S.minR) {
          this.over = 'fail';
          this.ev.push({ type: 'fail', x: this.x, s: this.s, r: this.r });
          return;
        }
      }
    }
    this.best = Math.max(this.best, this.r);
    if (this.s >= S.length) {
      this.over = 'bell';
      this.ev.push({ type: 'bell', x: this.x, s: this.s, r: this.r });
    }
  }
}
