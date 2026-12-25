---
name: game-studio
description: Runs a small game studio from one chat. Takes a game idea to a small playable browser game by picking 2 to 4 of 18 GitHub repos (skills, libraries, open models, a Blender link) for level, physics, characters, effects, water, grass, sky, music and online play. Starts with a grey box level that is fun before it is pretty, then feel, then light. Use when the user wants to make a browser game, a playable prototype, a runner, racer, boss fight, dungeon, arena or exploration game, wants a prototype to feel or look better, or asks which game repo runs on their computer. Checks the machine first, plays its own game in a real browser, looks at the screenshots, measures frame rate and fixes what is broken before it says done.
license: MIT
---

# Game Studio

Goal: one small game that a stranger plays twice without being asked. Then a bigger one.

A game is one thing you do with your hands that feels good. So this skill builds **one core action in grey boxes**
first, and only buys light, water and grass for a game that is already fun. The 18 repos are departments. A game
needs 2 to 4 of them, never all.

Checked against the READMEs, docs and npm on 2026-12-25. Repos change, so open the README before you install.

## Ground rules

- **Original games only.** Own names, own characters, own maps. No existing games, no "make it like" a title, no logos,
  no real car or team brands. Describe the feeling: speed, weight, camera, light.
- **Ask once before installing.** One message: repo, what for, size if known, licence, and whether it needs a key or money. Then wait.
- **No paid service without a yes per job.** Everything below has a free way.
- **Keys stay out of the game code.** Anything in the browser can be read by every player.
- **Play it.** "It compiles" is not a check. Neither is "the scene renders".
- **Say what is true.** What you measured, on which graphics chip, what you did not test.

## 1. Ask three things, then check the machine

Ask only what you cannot find out. Three questions at most, in one message:

1. What does the player **do** all the time? One verb: steer, jump, dodge, throw, dig.
2. Where will people play: computer, phone, or both?
3. Is there a picture, photo or mood they want to hit?

If they say "just go", choose yourself, write your three answers in one line and start.

Then look, do not ask:

```bash
node -v
git --version
python --version
uv --version
blender --version
nvidia-smi --query-gpu=name,memory.total --format=csv
```

A missing command is an answer, not an error. Pick the lane and tell the user which one.

| Lane | What works | Leave out |
|---|---|---|
| **Any computer with Node** (Windows, Mac, Linux) | 11 of the 18: Three.js Game Skills, Claude Code Game Studios, Rapier, three.quarks, pixelfx, Procedural Terrains, Ultra Water, WeedsJS, Three Geospatial, Postprocessing, Colyseus | nothing you need for a good game |
| **plus Blender and uv** | Blender MCP | |
| **plus a webcam** | MediaPipe | |
| **plus .NET** | WaveFunctionCollapse as it comes. Without it: a port, see section 5 | |
| **Mac or Linux** | img2threejs. **Windows is not supported yet** | |
| **NVIDIA, 8 GB or more** | UniRig | |
| **NVIDIA, about 17 GB**, or a smaller card with the text part on the CPU | Kimodo. Made and tested mostly on Linux | |
| **Any modern card, slow on a CPU** | ACE-Step 1.5 | |

No graphics card for models? Say so and carry on. Nobody ever stopped playing because the bones were not made by a model.

## 2. The 18, by department

| Repo | Kind | Take it for | It will not |
|---|---|---|---|
| [Three.js Game Skills](https://github.com/majidmanzarpour/threejs-game-skills) | 10 skills | a whole browser game with menus, HUD and tests | need a paid key. Tripo, Gemini and ElevenLabs are optional |
| [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | project template | a longer project with design, code, art and test roles | drop into an existing game. You start inside its folder |
| [Rapier](https://github.com/dimforge/rapier) | physics engine | crashes, stacks, ragdolls, vehicles | draw anything |
| [Colyseus](https://github.com/colyseus/colyseus) | server | friends in the same match | host itself. You need a server that stays on |
| [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | level generator | one sample or tile set grows into full maps | make 3D or check that the exit can be reached |
| [Procedural Terrains](https://github.com/ZyFou/ProceduralTerrains) | Three.js library | hills, islands, planets, endless ground | use your scene lights. It has its own sun |
| [Blender MCP](https://github.com/ahujasid/mcp-for-blender) | Blender add-on | real props, buildings and layouts, exported as GLB | work without Blender open |
| [img2threejs](https://github.com/img2threejs/img2threejs) | skill | one photo of a hard object to 3D code | see the back. It guesses it. Not on Windows |
| [UniRig](https://github.com/VAST-AI-Research/UniRig) | model | bones and skin weights for any creature | animate it |
| [Kimodo](https://github.com/nv-tlabs/kimodo) | model | human moves from a typed line | move animals, or fit your character by itself |
| [three.quarks](https://github.com/Alchemist0823/three.quarks) | Three.js library | 3D fire, sparks, smoke, trails | bring textures. Draw or make them |
| [pixelfx](https://github.com/patch-gg/pixelfx) | skill + code | 244 pixel art effects for 2D games | suit a realistic 3D game |
| [Ultra Water](https://github.com/IanCadle/Ultra-Water) | demo project | open sea, foam, shore, underwater | install as a package, or curl a wave into a tube |
| [WeedsJS](https://github.com/maxliebscher/WeedsJS) | Three.js library | grass, flowers, crops that move and part | run its live fields on the classic WebGLRenderer |
| [Three Geospatial](https://github.com/takram-design-engineering/three-geospatial) | Three.js library | real sky, sun, haze, volumetric clouds | be cheap. Both parts are Beta |
| [Postprocessing](https://github.com/pmndrs/postprocessing) | Three.js library | bloom, depth of field, tone mapping, colour | save a scene with bad light, or work on WebGPURenderer |
| [MediaPipe](https://github.com/google-ai-edge/mediapipe) | browser library | a hand or face as controller | work without camera permission |
| [ACE-Step 1.5](https://github.com/ACE-Music/ACE-Step-1.5) | music model | loops and boss tracks, 10 seconds to 10 minutes | make short hit sounds |

## 3. Pick 2 to 4

One for the **core action**, one for the **world**, one for the **hit or the light**, and at most one odd thing.

| The game | Start with | Then maybe |
|---|---|---|
| Runner, lanes, coins | Three.js Game Skills | three.quarks, Postprocessing |
| Racer, crash, demolition | Rapier | Procedural Terrains, Postprocessing |
| Boss fight, melee | three.quarks | ACE-Step, Blender MCP |
| 2D action | pixelfx | WaveFunctionCollapse, ACE-Step |
| Dungeon, maze, city blocks | WaveFunctionCollapse | three.quarks, Blender MCP |
| Walk and explore | WeedsJS, or Procedural Terrains | Blender MCP |
| Sea, boats, surf | Ultra Water | Rapier |
| Flying, driving at sunset | Three Geospatial | Postprocessing, MediaPipe |
| Play with friends | Colyseus | Rapier |
| Giant creature | UniRig | Procedural Terrains, ACE-Step |

**First ask if you need one at all.** A runner, a dodger or a top-down fight needs no physics engine: distance checks in 30 lines are faster to tune.
Take Rapier when things must stack, tip over or swing.

Say out loud what you left out and why. Each repo costs load time, a version to keep and one more thing that breaks.
Claude Code Game Studios and Three.js Game Skills both run the whole project: use one of them, not both.

### Will they fit together

Versions on npm on 2026-12-25. `three` itself was at 0.188.0, and that is **too new** for several of these.

| Package | Wants `three` | Renderer |
|---|---|---|
| three.quarks 0.18.0 | 0.182.0 or newer | WebGL, or WebGPU through `three.quarks/webgpu` |
| postprocessing 6.39.6 | 0.168 up to, not including, 0.188 | WebGL only |
| @takram/three-atmosphere 0.19.1 | 0.170 or newer, plus postprocessing | WebGL. A WebGPU version of the atmosphere exists |
| @takram/three-clouds 0.7.6 | 0.170 or newer, plus postprocessing | WebGL only for now |
| procedural-terrains 2.1.0 | 0.185.x only | WebGL2 |
| weedsjs 0.24.1 | 0.185.1 up to, not including, 0.188. README pins 0.187.0 | WebGPURenderer, falls back to WebGL2 |
| Ultra Water, not a package | 0.186.x | WebGL2 with its own post effects |

- **Pick the renderer first.** WebGL side: Postprocessing, Three Geospatial, Procedural Terrains, Ultra Water. WebGPU side: live WeedsJS fields.
  three.quarks goes with either. For grass on the WebGL side use `weedsjs/geometry` and your own material and wind.
- `three@0.185.1` satisfies every npm package in this table. Install that exact version first, then read `npm ls three`. **One copy only.** Two copies give a black screen or odd errors.
- TypeScript: three has no types inside. Add `npm i -D @types/three@0.185`, the same minor version, or `npm run build` fails.
- Ultra Water and Postprocessing both want to own the final picture. Keep one.

## 4. The order of work

Do not jump ahead. A wrong jump costs a minute in grey and a day in finished art.

| # | Step | Deliver | Time box |
|---|---|---|---|
| 1 | One line | "You [verb] a [thing] through [place], and [what goes wrong]." | 5 minutes |
| 2 | Grey box | one level in boxes, one core action, start, end, restart | the first session |
| 3 | Fun check | the user plays it. Keep, change or drop the action | their call |
| 4 | Feel | camera, timing, hit, sound | until the grey box is fun |
| 5 | Light | one sun, one sky, one colour plan. Still boxes | short |
| 6 | World | real shapes, then **one** of water, grass, terrain | one at a time |
| 7 | Effects | hits, dust, glow | last |
| 8 | Playtest | section 9, three rounds | never skipped |

**Stop and show the user** after 2, 4 and 5. Those are the cheap moments to change your mind.
Commit or copy the folder after every step that works, so a bad idea costs nothing.

### Grey box rules

- One flat colour for floor, one for walls, one bright colour for things that hurt, one for things you want. Nothing else.
- Real sizes in metres: person 1.8, door 1 x 2.1, step 0.3, car 4.5 x 1.8, lane 2 to 3.5 wide.
- Every jump, gap and turn stands in **one settings file** with names, so tuning is one line and not a search.
- The first 10 seconds teach the action without words. First danger after about 5 seconds, first reward before it.
- Fail and restart in **under 1 second**, on one key, no page reload.
- Run physics and rules on a fixed step of 1/60 s and draw in between. Cap a long frame at 0.1 s, or a background tab launches the player into space.
- Same seed, same level. Otherwise you cannot repeat a bug.
- **Rules and pictures in two files.** The rules file never imports three: `step(dt, keys)` in, positions and events out. It makes the next check possible.
- Keep the grey version for good, behind `?grey` in the address. You need it each time you ask "is it the game or the paint".

**Let bots play first.** With the rules in their own file, Node plays 40 seeds in a second, without a browser:

| Bot | Must happen | If not |
|---|---|---|
| does nothing | loses nearly always | the level plays itself. Put the first obstacle where the last free way was |
| follows the free way | wins nearly always, almost no hits | gaps too tight, or too little time to cross |
| runs for every reward | sometimes ends better, sometimes much worse than the careful one | always the same: no risk. Always worse: the reward is too small |

Change the settings until all three are true, then show the user. This takes minutes and saves the first boring version.

**The fun test:** can the user play three rounds in grey boxes and want a fourth? If not, change the action, the speed or the
goal. Never answer "it is boring" with textures.

## 5. Commands

Blocks are for Bash. On Windows use Git Bash, or run the lines one by one in PowerShell without `&&`.
A new browser game: `npm create vite@latest my-game -- --template vanilla-ts --no-interactive`, then `cd my-game` and `npm install`.
Delete the demo in `src/` and `public/`. The template is strict: no unused names, and no `constructor(public x)`, write the field out.

### Skills

```bash
npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y
git clone https://github.com/Donchitos/Claude-Code-Game-Studios.git my-game && cd my-game && claude
npx --yes img2threejs@latest install && npx --yes img2threejs@latest doctor
```

- Three.js Game Skills: start with `/threejs-game-director`. In the old Windows Command Prompt the quotes around `*` do not work, use PowerShell or Git Bash.
- Claude Code Game Studios: type `/prototype` and the idea. Needs Python 3, Git Bash on Windows, and Chrome or Edge.
- img2threejs: macOS and Linux only, Node 18+, Git, Python 3.10+. `doctor` must say `managed`. Then `/img2threejs` with the photo.
- pixelfx, typed inside Claude Code: `/plugin marketplace add patch-gg/pixelfx`, then `/plugin install pixelfx@pixelfx`. For the game itself: `npm i github:patch-gg/pixelfx`.
- Restart Claude Code after adding skills.

### Browser libraries

```bash
npm install three@0.185.1
npm install @dimforge/rapier3d-compat
npm install three.quarks
npm install postprocessing
npm install procedural-terrains
npm install @takram/three-atmosphere
npm install @takram/three-clouds
npm install @mediapipe/tasks-vision
npm install three@0.187.0 https://github.com/maxliebscher/WeedsJS/archive/main.tar.gz
```

Take only the lines you picked. The last line is the documented one for WeedsJS alone. Next to Procedural Terrains keep `three@0.185.1`.

- **Rapier** `await RAPIER.init()` before the first world. The `-compat` package carries its own WASM file, so it works without bundler tricks. Draw `world.debugRender()` once to see if shapes and pictures match.
- **three.quarks** one `BatchedRenderer` in the scene, `update(delta)` every frame. For each effect: `batch.addSystem(system)` **and** put `system.emitter` into the scene. Remove finished effects with `QuarksUtil.setAutoDestroy`.
  The texture can be a soft white dot drawn on a 64 px canvas. Fade out with `new ColorOverLife(new Gradient(colours, alphas))`.
- **Postprocessing** renderer with `antialias: false`, `toneMapping` left at `NoToneMapping`, composer with `HalfFloatType` and `multisampling: 4` for clean edges, tone mapping as the **last** effect that changes light. Without that, bright light clips to white.
- **Procedural Terrains** `terrain.sampleHeight(x, z)` is close, not exact. Keep feet and wheels right by asking for the height under each of them and lifting by a few centimetres. Its shaders give finished screen colours, so do not run a second tone mapping over them.
- **Three Geospatial** npm also brings React in with the clouds, your game does not have to use it. It works in real Earth metres. Put your little world at a real place and follow the README for the origin.
- **MediaPipe** also needs the model file `hand_landmarker.task`. Camera pages must run on `localhost` or https. Smooth the hand, always keep keys as a second way to play.
  The picture stays on the device, but the library sends usage numbers to Google. Tell the players and ask them, its README puts that on you.

### Ultra Water

```bash
git clone https://github.com/IanCadle/Ultra-Water.git && cd Ultra-Water
npm install
npm run dev
```

It is a finished demo, not a package. Copy `src/water/` with what it imports, keep its licence and `THIRD_PARTY_NOTICES.md`, or build
your game inside that project. For things that float, `WaterQuery.js` gives the height of the drawn sea. Its README says it plainly: breakers lean but never curl into a tube, and boats leave no wake yet.

### Colyseus

```bash
npm create colyseus-app@latest ./my-server
cd my-server
npm start
```

Node 22+. In the game: `npm install --save @colyseus/sdk`. The **server** decides hits, score and speed, the browser only sends what was pressed.
Show other players about 100 ms in the past and blend between positions. Test with two windows, and once with 150 ms of added delay.

### WaveFunctionCollapse

```bash
git clone https://github.com/mxgmn/WaveFunctionCollapse.git && cd WaveFunctionCollapse
dotnet run --configuration Release WaveFunctionCollapse.csproj
```

Writes pictures to `output/`, settings in `samples.xml`. For a browser game use the JavaScript port linked in the README
(`npm install wavefunctioncollapse`, last published 2021), or write the small tile version yourself: tiles with named edges, pick the cell
with the fewest options, remove what no longer fits, start again on a dead end. The sample pictures in the repo are **not** under its licence, draw your own tiles. Then **flood fill** from the door and throw away maps where key or exit cannot be reached.

### Blender MCP

```bash
uvx mcp-for-blender setup
claude mcp add blender uvx mcp-for-blender
```

The first line sets up everything, the second is the manual way for Claude Code. Blender 3.0+ and [uv](https://docs.astral.sh/uv/). It can run any Python inside Blender: save the file first.
Export GLB with metres and applied scale. `DISABLE_TELEMETRY=true` switches off its anonymous usage record.

### UniRig

Follow the README for PyTorch, `spconv` and `torch_scatter`, they depend on your CUDA version. Python 3.11, CUDA card with 8 GB or more. The README has no Windows steps.

```bash
bash launch/inference/generate_skeleton.sh --input creature.glb --output results/creature_skeleton.fbx
bash launch/inference/generate_skin.sh --input results/creature_skeleton.fbx --output results/creature_skin.fbx
bash launch/inference/merge.sh --source results/creature_skin.fbx --target creature.glb --output results/creature_rigged.glb
```

Open the skeleton in Blender before line two. A missing tail bone ruins the skin. Merge the **skin** file, the skeleton file alone moves nothing.

### Kimodo

```bash
conda create -n kimodo python=3.10 && conda activate kimodo
hf auth login
pip install git+https://github.com/nv-tlabs/kimodo.git
kimodo_gen "A person slips, falls on one hip and gets up." --duration 5.0 --output fall --bvh
```

Install a PyTorch that fits your card first. Needs a Hugging Face token and access to a Llama 3 text model. About 17 GB of video memory, under 3 GB with `TEXT_ENCODER_DEVICE=cpu` in front of the command.
`--bvh` gives a file for the SOMA skeleton. Moving it onto your character is a separate job (Blender, or `BVHLoader` and `SkeletonUtils.retargetClip` in Three.js). Check the feet.

### ACE-Step 1.5

```bash
git clone https://github.com/ACE-Music/ACE-Step-1.5.git && cd ACE-Step-1.5
uv sync
uv run acestep
```

Python 3.11 or 3.12. Page on port 7860. Fix BPM, key and length yourself. Make a calm and a wild version with the same BPM and key, start both together and fade between them.

## 6. Feel: numbers to start from

These are our starting values, not laws. Put them in the settings file and change them while playing.

| Thing | Start here |
|---|---|
| Key press to something moving | the next frame. Over 100 ms feels broken |
| Jump forgiven after leaving an edge | 0.10 s |
| Jump remembered before landing | 0.12 s |
| Gravity while falling | 1.6 to 2 times the gravity while rising |
| Lane change | 0.15 to 0.20 s, fast out, soft in |
| Hit pause, light / heavy | 0.05 s / 0.12 s, only the two who touch |
| Screen shake | 0.2 s, fading, turned by angle more than moved. Off switch in the menu |
| Knock-back | most of the way in the first 0.1 s |
| Safe time after being hit | 0.8 s |
| Boss warning before a hit | 0.6 to 0.9 s, later 0.4 s. Never less |
| Dodge | 0.35 s, safe for the first 0.2 s |
| Camera follow | reaches the player in about 0.15 s, looks 1 to 2 s ahead of travel |
| Field of view at top speed | 8 to 12 degrees wider than at rest |

**Order of juice for one hit:** pose, pause, flash of 1 to 2 frames, sound, sparks, knock-back, number. If you have time for two, take pause and sound.

**Sound comes with feel, not at the end.** Five sounds first: step or engine, jump, pick-up, hit, fail. Change pitch by up to 5 percent each
time so it does not turn into a machine gun. Browsers start sound only after a click: begin it on the first key press.

## 7. Light, then the rest

1. **Turn every texture off.** One sun, one soft sky light, grey boxes. If it already has mood, go on. If not, textures will not help.
2. Low sun, 10 to 25 degrees, makes shape and long shadows. Warm light, cool shadow, or the other way round. Not both warm.
3. Fog in the sky's colour hides the end of the world and gives depth.
4. **The player is the clearest thing on screen.** Squint, or shrink the shot to 160 pixels: player, danger and way forward must be readable.
   Same colour as the ground? Give the player a bright rim, a dark ground shadow and a trail.
5. Three jobs for colour: world, danger, reward. Danger never uses a world colour. When grey boxes become real shapes, the red and the gold must **stay on them**: a scarf, a stripe, a painted cross. Otherwise the pretty version is harder to read than the grey one.
6. Now one big surface: water **or** grass **or** terrain.
7. Effects and glow at the end. Bloom only on things that really shine, threshold near 1. If everything glows, nothing does.

## 8. Speed budget

60 frames a second is 16.7 ms for everything. Leave room for a slower computer: aim for 12 ms of real work. A 60 Hz screen always shows 16.7 at best.
On phones aim for a steady 30 first.

| Budget for a small game | Computer | Phone |
|---|---|---|
| Draw calls | under 300 | under 120 |
| Triangles on screen | under 1.5 million | under 300,000 |
| Shadow map | one, 2048 | one, 1024, or none |
| Pixel ratio | at most 2 | at most 1.5 |
| Full-screen effects | 3 or 4 | 1 |
| First download | under 15 MB | under 8 MB |

House numbers, not limits of the browser. `renderer.info.render` shows calls and triangles. With a composer it only counts the last pass: set `renderer.info.autoReset = false` and call `renderer.info.reset()` once per frame.
Cut in this order: pixel ratio, shadow size and distance, clouds and reflections, effects, grass distance, then models.
Build player, level parts and effects **once** and use them again after a restart. Repeat things with `InstancedMesh`. Reuse vectors in the loop, or the game hiccups every few seconds.

## 9. Playtest your own game

Give the game a small window for tests:

```js
window.__game = {
  state: () => ({ t: time, x: player.x, z: player.z, speed, score, hp, over }), // over: '' while playing
  bot: () => ['ArrowLeft'],      // the keys a careful player holds right now, [] for none
  skip: metres => {},            // run the rules without drawing up to there, for pictures of the end
  info: () => renderer.info.memory,
};
```

Install once, after asking: `npm i -D playwright`. The script uses the Chrome or Edge that is already there. Only if there is none: `npx playwright install chromium`, a big download.
Save this as `playtest.mjs` and change the two lines with keys:

```js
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
```

Start the dev server first, then `node playtest.mjs`, and `node playtest.mjs "http://localhost:5173/?grey"` for the grey version. Write `localhost`, Vite does not answer on 127.0.0.1.
It takes about 4 minutes: run it in the background. Then:

- **Open `shots/sheet.png`**, all pictures of all rounds in one. Then open the three most important ones at full size. Describe what you see before you say whether it is good. Never judge a picture you did not open.
- **Read the table.** The bot wins or gets far, idle loses, `again` is under 1000 ms, no errors.
- **Frame rate only counts in a visible window.** If `chip` says SwiftShader or llvmpipe, there was no graphics card and the number means nothing. Taking a screenshot also costs a frame or two, so read `typical_ms` and `slow_ms` first. 33 means every second frame was missed.
- No graphics card in your shell? Add `HEADLESS=1 ARGS=--use-angle=swiftshader`, make the window 960 x 540, use `skip()` to reach the end, and tell the user that the speed is not measured.
- **Memory:** press restart ten times and compare `__game.info()`. If `geometries` grows, something is built again each time and never thrown away.
- Play a whole round from start to fail to restart, and one to the end.
- The phone round taps once, then uses keys. Touch steering you still have to test by hand.
- You cannot feel the controls or hear the sound. Say that, and ask the user to play for two minutes.

Write down the three worst things, fix the worst one, run it again. **Three rounds at least.**

## 10. Before you say done

- [ ] A stranger knows what to do in 10 seconds, without a text wall.
- [ ] The core action still feels good with the sound off and textures off.
- [ ] Fail to playing again takes under 1 second.
- [ ] Start, play, fail, restart and finish all work, checked by playing them.
- [ ] No red lines in the console over 3 minutes of play.
- [ ] On the user's 60 Hz screen `typical_ms` is about 16.7 and `slow_ms` stays under 20, or the user said that less is fine.
- [ ] A bot that does nothing loses. A careful bot wins on at least 38 of 40 seeds.
- [ ] Memory does not climb over 10 restarts: `renderer.info.memory` returns to the same numbers.
- [ ] Nothing falls through the floor, no wall you can walk through, no place to get stuck.
- [ ] Player, danger and way forward are readable in a 160 pixel screenshot.
- [ ] Sound starts after the first key press. There is a mute key.
- [ ] Shake and flashes can be turned off. Nothing flashes more than 3 times a second.
- [ ] No names, logos, characters, maps or music of existing games.
- [ ] No keys in the code. Every asset has a source and a licence.
- [ ] `npm run build` works, and the **built** version was played, not only the dev one.

## 11. When it goes wrong

| You see | Why | Do this |
|---|---|---|
| Black screen after adding a repo | two copies of three, or wrong renderer | `npm ls three`, one version, table in section 3 |
| It looks nice and is boring | step 3 was skipped | back to grey boxes, change the action |
| Nobody steers and still wins | the level leaves the middle free | an obstacle where the last free way was, or bends that push outward |
| Grey was easier to read than the finished game | danger lost its colour | red and gold marks on the finished shapes |
| Slower after every restart | things are built again each time | build once, use again, dispose the rest |
| `Could not find a declaration file for module 'three'` | no types installed | `npm i -D @types/three@0.185` |
| Playtest cannot reach the page | server not up yet, or 127.0.0.1 | wait, use `localhost` |
| It feels like ice | speed grows and dies too slowly | full speed in 0.15 s, stop in 0.1 s |
| It feels like glue | animation decides when you may move | move first, let the pose catch up |
| Hits feel soft | nothing stops | 0.05 to 0.12 s pause, a sound, one flash |
| Player falls through the floor | thin floor, long frame | thicker colliders, fixed step, Rapier's CCD on fast bodies |
| Everything explodes at the start | bodies begin inside each other | leave a 1 cm gap, look at `debugRender()` |
| Fast on your side, slow for others | pixel ratio, shadows | cap pixel ratio, cut in the order of section 8 |
| A hiccup every few seconds | new objects in the loop | reuse vectors, pool bullets and sparks |
| A hiccup at the first explosion | shader is built at that moment | play each effect once behind the loading screen |
| White blobs of light | bloom before tone mapping is set right | `HalfFloatType`, threshold near 1, tone mapping last |
| Grey, washed-out picture | tone mapping twice | only in one place |
| Other players teleport | drawn at the raw server position | show them 100 ms late and blend |
| No sound | browser waits for a click | start audio on the first key press |
| The generated level has no way out | generator only knows neighbours | flood fill, throw away, next seed |
| You added a sixth repo | hope | take out two |

## 12. Licences in one look

| Licence | Repos | What it means for you |
|---|---|---|
| MIT | Three.js Game Skills, Claude Code Game Studios, Colyseus, WaveFunctionCollapse, Procedural Terrains, UniRig, three.quarks, pixelfx, Ultra Water, WeedsJS, Three Geospatial, ACE-Step 1.5 | use freely, keep the notice |
| Apache-2.0 | Rapier, img2threejs, MediaPipe | use freely, keep the notice, say what you changed |
| Zlib | Postprocessing | use freely, do not claim you wrote it |
| Apache-2.0 for code, NVIDIA licences for models | Kimodo | read the licence of the model you load. The SMPL-X one is for research only |
| GPL-3.0 | Blender MCP | fine to use, your exported models are yours. Only shipping its code would bind you |

Read on 2026-12-25. Model files, fonts, sounds and textures can have their own. This is not legal advice.

## 13. Hand over

Give the user: how to start it, the controls, the settings file, which repos made what, licences that matter for them,
typical and slow frame time **with the name of the graphics chip**, which checks passed, and the three weakest spots. If you did not test something, say so.
