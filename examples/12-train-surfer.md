# Cartridge 12: Train Surfer

**Harbour trams, late for dinner.** A brief for [Three.js Game Skills](https://github.com/majidmanzarpour/threejs-game-skills), licence MIT.

**You need:** no graphics card, no paid key needed.

Ten skills that cover a whole browser game: play, graphics, effects, menus, testing. Tripo, Gemini and ElevenLabs keys are optional and cost money.

## Install

In a terminal:

```bash
npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y
```

Use PowerShell or Git Bash on Windows, the old Command Prompt trips over the quotes. Restart Claude Code after it.

## The brief

Open Claude Code in an empty folder and paste this. It works with the [studio skill](../skills/game-studio/SKILL.md) or without it.

```text
Use /threejs-game-director. No paid keys, everything from code.

An endless runner in the browser: Pim, a dock cook in a yellow raincoat, runs over the roofs
of moving harbour trams to bring soup home while it is hot. The soup cools down, that is the
clock.

Core action: three lanes, left, right, jump, slide.
Numbers: lanes 2.6 m, lane change 0.17 s, jump 0.62 s in the air, start 11 m/s, up to 22
after two minutes. A jump pressed 0.12 s too early still counts. Always one free way, seen
at least 1.2 s ahead.

Stage 1: grey roofs, red boxes for danger, yellow dots for spoons. Stop. I play three rounds
and say yes or no.
Stage 2: feel. Lean into the lane, land with bent knees, camera dips 15 cm, five sounds.
Stage 3: harbour at dusk after rain: wet tin roofs, cranes, warm windows, gulls that fly
off. Pim is the only yellow thing.
Stage 4: menu, score, pause, touch swipes.

Check: a bot plays 20 runs with 20 seeds. No run may end where no free way existed. Fail to
running again in under 1 second. Show me screenshots at 10, 60 and 120 seconds, computer and
phone size, and the frame time with the name of the graphics chip.
```

This is our own brief for a new game. It is not the prompt of [the clip](https://x.com/Leo_Elory/status/2136176405067223504), and the author did not say they used this repo.
