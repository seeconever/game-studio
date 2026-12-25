// Bell Hill: keys, touch, the loop, and window.__game for the tests
import { S } from './settings.ts';
import { Sim } from './sim.ts';
import { View } from './view.ts';
import { Sound } from './sound.ts';
const q = new URLSearchParams(location.search);
const seed = Number(q.get('seed') ?? S.seed);
const view = new View(q.has('grey'));
const sound = new Sound();
const el = (id: string) => document.getElementById(id)!;
const size = el('size'), dot = document.querySelector<HTMLElement>('#way i')!, msg = el('msg');
let sim = new Sim(seed), started = false, endT = 0, restarts = 0, best = 0;
const keys = new Set<string>();
let touch = 0;
function restart() {
  sim = new Sim(seed);
  view.reset(sim);
  started = true;
  endT = 0;
  restarts++;
  say('');
}
function say(a: string, b = '') { msg.innerHTML = a + (b ? `<small>${b}</small>` : ''); }
const small = matchMedia('(pointer: coarse)').matches;
say(small ? 'Hold left or right' : '← →', 'Roll home. Red bites, gold breaks');
addEventListener('keydown', e => {
  if (e.repeat) return;
  sound.start();
  keys.add(e.code);
  if (e.code === 'KeyM') sound.mute();
  if (e.code === 'KeyF') view.calm = !view.calm;
  if (e.code === 'KeyR' || (sim.over && endT > 0.35 && (e.code === 'Space' || e.code === 'Enter'))) return restart();
  if (!started && /Arrow|KeyA|KeyD|Space|Enter/.test(e.code)) { started = true; say(''); }
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => { keys.clear(); touch = 0; });
const point = (e: PointerEvent) => { touch = e.clientX < innerWidth / 2 ? -1 : 1; };
addEventListener('pointerdown', e => {
  sound.start();
  if (sim.over && endT > 0.35) return restart();
  if (!started) { started = true; say(''); } point(e);
});
addEventListener('pointermove', e => { if (touch) point(e); });
addEventListener('pointerup', () => (touch = 0));
addEventListener('pointercancel', () => (touch = 0));
view.reset(sim);
let last = performance.now(), acc = 0;
const H = 1 / 60;
const loop = (now: number) => {
  requestAnimationFrame(loop);
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const steer = Math.max(-1, Math.min(1, (keys.has('ArrowRight') || keys.has('KeyD') ? 1 : 0) - (keys.has('ArrowLeft') || keys.has('KeyA') ? 1 : 0) + touch));
  if (started) for (acc += dt; acc >= H; acc -= H) sim.step(H, steer);
  for (const e of sim.ev.splice(0)) {
    view.event(e);
    sound.event(e);
    if (e.type === 'fail') say('Nothing left but a snowflake', small ? 'Tap to roll again' : 'Space to roll again');
    if (e.type === 'bell') {
      const m = e.r * 2;
      say(m > best ? `${m.toFixed(1)} m of snow rings the bell` : `${m.toFixed(1)} m. Your best is ${best.toFixed(1)} m`, small ? 'Tap to roll again' : 'Space to roll again');
      best = Math.max(best, m);
    }
  }
  if (sim.over) endT += dt;
  size.textContent = (sim.r * 2).toFixed(1) + ' m';
  dot.style.top = Math.min(100, sim.s / S.length * 100) + '%';
  sound.update(started && !sim.over ? sim.v : 0, sim.big);
  view.draw(sim, dt, steer, started, endT);
};
requestAnimationFrame(loop);
const bot = () => {
  const p = sim.path.find(p => p[0] > sim.s + 1) ?? [S.length, 0], d = p[1] - sim.x;
  return Math.abs(d) < 0.3 ? 0 : Math.sign(d);
};
(window as any).__game = {
  skip: (metres: number) => {
    started = true;
    say('');
    while (sim.s < metres && !sim.over) sim.step(H, bot());
    sim.ev.length = 0;
  },
  state: () => ({ t: +sim.t.toFixed(2), x: +sim.x.toFixed(2), z: +(-sim.s).toFixed(1), speed: +sim.v.toFixed(1), score: +(sim.r * 2).toFixed(2), hp: +(sim.r / S.minR).toFixed(2), over: sim.over, hits: sim.hits, smashed: sim.smashed, restarts }),
  bot: () => !started ? ['Space'] : ({ '-1': ['ArrowLeft'], '0': [], '1': ['ArrowRight'] } as Record<string, string[]>)[bot()],
  info: () => view.info(),
};
