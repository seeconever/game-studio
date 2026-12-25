# Cartridge 13: Petal Blade

**Tea house, closing time.** A brief for [pixelfx](https://github.com/patch-gg/pixelfx), licence MIT.

**You need:** nothing special, Node 18+ for sprite sheets.

244 pixel art effects as small pieces of code, with wind-up, freeze and recovery. For 2D pixel games. The skill also makes new ones.

## Install

Type this inside Claude Code:

```text
/plugin marketplace add patch-gg/pixelfx
/plugin install pixelfx@pixelfx
```

Type both lines inside Claude Code. For the game itself: npm i github:patch-gg/pixelfx.

## The brief

Open Claude Code in an empty folder and paste this. It works with the [studio skill](../skills/game-studio/SKILL.md) or without it.

```text
Make a one-room pixel fight in the browser, canvas, no engine. A tiny tea lady with a broom
clears her tea house of rude teapots at closing time. Seen from above at an angle, 320 x 180
pixels, scaled up in whole steps so every pixel stays square.

Step 1, plain squares: walk 70 px/s, broom swing with 0.08 s wind-up, 0.10 s hit, 0.18 s
rest. Third swing in a row is a big one. Teapots warn 0.6 s before they jump. Fun with
squares first.

Step 2, the pixelfx skill (patch-gg/pixelfx). Pick only six: sword slash, blunt hit,
critical hit, poof, leaf storm for her special move, coin collect. Read the act data of
each: use its freeze times, push and shake in the game, do not invent new ones. Recolour
everything with one palette of 24 colours: jade, cherry, old gold, ink.

Step 3: draw her in 4 directions, 6 frames of walking, and give the broom weight.

Check: strip of 10 frames of the third swing, enlarged 4 times without smoothing. There is a
frame where everything stands still, the teapot flies away from the broom and not into it,
no half pixels anywhere. Then clear the room once by script, and once by losing.
```

This is our own brief for a new game. It is not the prompt of [the clip](https://x.com/hakimieiqbal/status/2135708835759210558), and the author did not say they used this repo.
