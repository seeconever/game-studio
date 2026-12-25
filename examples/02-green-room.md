# Cartridge 2: Green Room

**Last wave before dark.** A brief for [Ultra Water](https://github.com/IanCadle/Ultra-Water), licence MIT.

**You need:** any modern browser with WebGL2, its README measured about 200 fps on an RTX 3060.

A full ocean for Three.js: swell, foam, shore waves, underwater view. It is a demo project, not a package, and its breakers lean but never curl into a tube.

## Install

In a terminal:

```bash
git clone https://github.com/IanCadle/Ultra-Water.git && cd Ultra-Water
npm install
npm run dev
```

Claude has to lift the water code into your game. Keep the licence and THIRD_PARTY_NOTICES.md with it.

## The brief

Open Claude Code in an empty folder and paste this. It works with the [studio skill](../skills/game-studio/SKILL.md) or without it.

```text
Make a first-person surf game in the browser. An old lighthouse keeper with a patched wooden
board takes one last wave each evening. One wave, 40 seconds, then the score.

Core action: lean left and right to stay just ahead of the white water. Too high and you
slide back, too low and you lose speed.

First build it on a grey moving slope with boxes for foam. Only when three rides in a row
are fun, bring in Ultra Water (IanCadle/Ultra-Water, clone it, read the README, keep its
licence files). Use its Breakers view as the start. Its waves lean but do not curl into a
tube, so do not promise one: put the camera 1.4 m above the water and let the lip rise
beside the player.

Numbers: ride speed 6 to 11 m/s, field of view 70 to 82 with speed, board tilt up to 30
degrees, spray when you cut hard. Read the board height from its water query, never guess
it.

Light: sun 8 degrees above the sea, shining through the back of the wave. Green glass, warm
foam.

Check: play five rides with keys, one screenshot per second. The board never sinks and never
floats over the water. Report frame time on my computer.
```

This is our own brief for a new game. It is not the prompt of [the clip](https://x.com/sobedominik/status/2135809222478909569), and the author did not say they used this repo.
