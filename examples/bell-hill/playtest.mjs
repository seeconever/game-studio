import { chromium } from 'playwright';
import { readFileSync } from 'node:fs';
const url = process.argv[2] ?? 'http://localhost:5173';
const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space']; // every key of your game
const START = 'Space', AGAIN = 'Space';
let browser;
for (const channel of ['chrome', 'msedge', undefined])
  try { browser = await chromium.launch({ channel, headless: !!process.env.HEADLESS, args: process.env.ARGS?.split(' ') }); break; }
  catch (e) { if (!channel) throw e; }
const errors = [], shots = [], report = []; let chip;
async function round(name, who, seconds, phone) { // who: bot = careful player, idle = nobody, mash = random keys
  const viewport = phone ? { width: 390, height: 844 } : { width: 1280, height: 720 };
  const page = await browser.newPage({ viewport, hasTouch: !!phone, isMobile: !!phone });
  page.on('pageerror', e => errors.push(`${name}: ${e}`));
  page.on('console', m => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
  for (let i = 0; ; i++) try { await page.goto(url); break; } catch (e) { if (i > 9) throw e; await page.waitForTimeout(1000); }
  await page.waitForFunction(() => window.__game);
  chip = await page.evaluate(() => {
    const gl = document.createElement('canvas').getContext('webgl2'), e = gl?.getExtension('WEBGL_debug_renderer_info');
    window.__ms = []; let last = performance.now();
    const tick = now => { window.__ms.push(now - last); last = now; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
    return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'unknown';
  });
  const shot = async tag => { const path = `shots/${name}-${tag}.png`; await page.screenshot({ path }); shots.push(path); };
  await shot('0-start');
  if (phone) await page.touchscreen.tap(195, 422); else await page.keyboard.press(START);
  const t0 = Date.now(), gone = () => (Date.now() - t0) / 1000;
  let held = new Set(), next = 3, n = 1, s;
  do {
    s = await page.evaluate(() => ({ ...window.__game.state(), want: window.__game.bot() }));
    const want = new Set(who === 'bot' ? s.want : who === 'mash' ? KEYS.filter(() => Math.random() < .3) : []);
    for (const k of KEYS) if (want.has(k) !== held.has(k)) await page.keyboard[want.has(k) ? 'down' : 'up'](k);
    held = want;
    if (gone() > next) { await shot(n++); next = gone() + seconds / 6; }
    await page.waitForTimeout(who === 'mash' ? 150 : 30);
  } while (!s.over && gone() < seconds);
  for (const k of held) await page.keyboard.up(k);
  await page.waitForTimeout(700); await shot('9-end');
  let again = 'not over';
  if (s.over) {
    const t = Date.now(); await page.keyboard.press(AGAIN);
    again = await page.waitForFunction(() => !window.__game.state().over, null, { timeout: 5000 }).then(() => `${Date.now() - t} ms`, () => 'NO RESTART');
  }
  const ms = (await page.evaluate(() => window.__ms)).slice(30).sort((a, b) => a - b), at = q => +ms[Math.floor((ms.length - 1) * q)]?.toFixed(1);
  delete s.want; report.push({ round: name, ...s, again, typical_ms: at(.5), slow_ms: at(.95) });
  await page.close();
}
await round('bot', 'bot', 120);
await round('idle', 'idle', 90);
await round('mash', 'mash', 40);
await round('phone', 'bot', 25, true);
const sheet = await browser.newPage({ viewport: { width: 1600, height: 900 } });
await sheet.setContent('<body style="margin:0;background:#222;color:#fff;font:14px sans-serif;display:flex;flex-wrap:wrap;gap:6px">' + shots.map(p =>
  `<div><img height=218 src="data:image/png;base64,${readFileSync(p).toString('base64')}"><br>${p}</div>`).join(''));
await sheet.waitForTimeout(300); await sheet.screenshot({ path: 'shots/sheet.png', fullPage: true });
console.table(report); console.log({ chip, errors });
await browser.close();
