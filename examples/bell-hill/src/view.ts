// camera, ball, shake. Picks the grey look or the finished one
import * as THREE from 'three';
import { S, THINGS, type Kind } from './settings.ts';
import { Sim, bend, ground, rng, type Ev } from './sim.ts';
import { Look } from './look.ts';
import { LookFull } from './look-full.ts';
const V = (x: number, s: number, up = 0, o = new THREE.Vector3()) => o.set(x + bend(s), ground(x, s) + up, -s);
const RED = new THREE.Color('#d8343a'), GOLD = new THREE.Color('#ffb52e');

export class View {
  calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  private ren: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private cam = new THREE.PerspectiveCamera(S.fov, 1, 0.1, 900);
  private ball!: THREE.Mesh;
  private things: { q: Sim['things'][0]; m: THREE.Group; hot: THREE.Material[]; on: boolean }[] = [];
  private world = new THREE.Group();
  private pos = new THREE.Vector3();
  private aim = new THREE.Vector3();
  private shakeT = 0;
  private time = 0;
  private squash = 0;
  private lag = new THREE.Vector3();
  private prev = new THREE.Vector3();
  private flash = 0;
  private look: Look | LookFull;
  private bell!: THREE.Group;
  constructor(grey: boolean) {
    this.ren = new THREE.WebGLRenderer({ antialias: grey, powerPreference: 'high-performance' });
    document.body.prepend(this.ren.domElement);
    this.look = grey ? new Look(this.ren, this.scene, this.cam, grey) : new LookFull(this.ren, this.scene, this.cam);
    this.scene.add(this.world);
    const fit = () => {
      const w = innerWidth, h = innerHeight, dpr = Math.min(devicePixelRatio, w < 700 ? 1.5 : 2);
      this.ren.setPixelRatio(dpr);
      this.ren.setSize(w, h);
      this.cam.aspect = w / h;
      this.cam.updateProjectionMatrix();
      this.look.size(w, h);
    };
    addEventListener('resize', fit);
    fit();
  }
  reset(sim: Sim) {
    this.look.clear();
    for (const o of [...this.world.children]) {
      this.world.remove(o);
      o.traverse(m => {
        const a = m as THREE.Mesh;
        if (a.isMesh && !a.userData.keep) {
          a.geometry.dispose();
          ([] as THREE.Material[]).concat(a.material).forEach(x => x.dispose());
        }
      });
    }
    this.things = [];
    this.squash = 0;
    this.shakeT = 0;
    this.world.add(this.look.land(sim));
    this.ball = this.look.ball();
    this.world.add(this.ball);
    for (const q of sim.things) {
      const { m, hot } = this.look.thing(q.kind, q.turn);
      V(q.x, q.s, 0, m.position);
      m.rotation.y = -Math.atan2(bend(q.s + 1) - bend(q.s - 1), 2) + (q.turn - 0.5) * 0.5;
      this.world.add(m);
      this.things.push({ q, m, hot, on: false });
    }
    this.bell = this.look.gate();
    V(0, S.length, 0, this.bell.position);
    this.bell.rotation.y = -Math.atan2(bend(S.length + 1) - bend(S.length - 1), 2);
    this.world.add(this.bell);
    this.place(sim, 1);
    this.prev.copy(this.ball.position);
  }
  private place(sim: Sim, k: number) {
    V(sim.x, sim.s, sim.r * 0.92, this.ball.position);
    const b = sim.big, back = S.camBack + b * 5.5, up = S.camUp + b * 2.6, wide = innerWidth < innerHeight ? 1.25 : 1;
    const want = V(sim.x * 0.72, sim.s - back * wide, 0, this.lag);
    want.y = Math.max(ground(sim.x * 0.72, sim.s - back * wide) + 1.8, this.ball.position.y - sim.r + up * wide + back * S.slope * 0.75);
    if (k === 1) this.pos.copy(want);
    else { this.pos.lerp(want, k); this.pos.z = want.z; }
    const ah = Math.max(8, sim.v * S.camAhead), look = V(sim.x * 0.55, sim.s + ah, 0.6, new THREE.Vector3());
    if (k === 1) this.aim.copy(look);
    else { this.aim.lerp(look, k); this.aim.z = look.z; }
  }
  event(e: Ev) {
    const p = V(e.x, e.s, 0.8);
    if (e.type === 'smash') {
      this.flash = 0.034;
      this.squash = 1;
      this.shakeT = THINGS[e.kind!].heavy ? S.shake : S.shake * 0.4;
    }
    if (e.type === 'bite') { this.squash = 1.4; this.shakeT = S.shake * 1.4; }
    this.look.burst(e, p);
  }
  draw(sim: Sim, dt: number, steer: number, started: boolean, endT: number) {
    this.time += dt;
    this.place(sim, 1 - Math.exp(-dt / S.camLag * 1.6));
    const d = this.ball.position.clone().sub(this.prev);
    this.prev.copy(this.ball.position);
    if (d.lengthSq() > 1e-8 && d.length() < 5) this.ball.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(d.z, 0, -d.x).normalize(), d.length() / sim.r));
    this.squash = Math.max(0, this.squash - dt * 6);
    const q = this.squash * 0.14 * Math.cos(this.squash * 9), gone = sim.over === 'fail' ? Math.max(0, 1 - endT * 5) : 1;
    this.ball.scale.setScalar(sim.r * (1 + q) * gone + 1e-4);
    this.flash = Math.max(0, this.flash - dt);
    for (const t of this.things) {
      const ds = t.q.s - sim.s;
      t.m.visible = !t.q.gone && ds > -30 && ds < 330;
      if (!t.m.visible) continue;
      const can = sim.r >= THINGS[t.q.kind].need;
      if (can !== t.on || t.hot[0]?.userData.first !== true) {
        t.on = can;
        t.hot.forEach(m => { m.userData.first = true; this.look.mark(m as any, can ? GOLD : RED, can); });
      }
    }
    this.look.frame(sim, dt, this.ball, this.time, this.flash > 0, started, endT);
    this.cam.position.copy(this.pos);
    this.cam.lookAt(this.aim);
    this.shakeT = Math.max(0, this.shakeT - dt);
    this.cam.rotateZ(-sim.vx * 0.006 - steer * 0.004);
    if (!this.calm && this.shakeT > 0) {
      const k = this.shakeT / S.shake * S.shakeAngle;
      this.cam.rotateZ(Math.sin(this.time * 91) * k);
      this.cam.rotateX(Math.sin(this.time * 77 + 1) * k * 0.6);
    }
    const f = S.fov + (S.fovFast - S.fov) * Math.min(1, sim.v / S.speedBig) + (innerWidth < innerHeight ? 10 : 0);
    if (Math.abs(f - this.cam.fov) > 0.05) {
      this.cam.fov += (f - this.cam.fov) * (1 - Math.exp(-dt * 5));
      this.cam.updateProjectionMatrix();
    }
    this.look.render(dt);
  }
  info() {
    const i = this.look.stats;
    return { ...i, geometries: this.ren.info.memory.geometries, textures: this.ren.info.memory.textures };
  }
}
export { V, rng, type Kind };
