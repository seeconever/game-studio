# Bell Hill

You roll a snowball down a mountain, and every rock takes a bite out of it.

We made this game to test the [studio skill](../../skills/game-studio/SKILL.md). It is one small test, not a finished product.

```bash
npm install
npm run dev
```

Node 22.18 or newer. Open the address it prints. Add `?grey` to see the same game as grey boxes.

| Key | |
|---|---|
| left, right, or hold a side of the screen | steer |
| R | start again |
| M | sound off |
| F | screen shake off |

Red is bigger than you and bites. Gold is smaller than you and breaks. Deep golden snow makes you grow fast, and often lies next to something red.

## What is inside

| File | What it does |
|---|---|
| `src/settings.ts` | every number for tuning |
| `src/sim.ts` | the rules, no pictures |
| `src/look.ts`, `src/look-full.ts` | grey boxes, finished look |
| `src/world.ts`, `src/sound.ts` | shapes and sounds, all made in code |
| `bots.mjs` | `npm run bots`: three bots play 40 levels each |
| `playtest.mjs` | `npm run playtest`: plays in Chrome or Edge, with `npm run dev` running |

Used: [three.quarks](https://github.com/Alchemist0823/three.quarks) for the snow dust and [Postprocessing](https://github.com/pmndrs/postprocessing) for glow and colour, both on [three.js](https://github.com/mrdoob/three.js).

**Not tested:** frame rate on a graphics card, touch steering by hand, and whether people find it fun. Nobody has listened to the sound yet.

Our code is [MIT](../../LICENSE). three.js and three.quarks are MIT, Postprocessing is Zlib. They are installed by npm and not part of this folder.
