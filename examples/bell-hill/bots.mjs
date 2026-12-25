// three bots play 40 seeds each, no browser: node bots.mjs
import { Sim } from './src/sim.ts';
import { S } from './src/settings.ts';
const SEEDS = 40;
const steer = (game, x) => (Math.abs(x - game.x) < 0.25 ? 0 : Math.sign(x - game.x));
const free = game => game.path.find(p => p[0] > game.s + 1) ?? [S.length, 0];
const bots = {
  careful: game => steer(game, free(game)[1]),
  'does nothing': () => 0,
  'takes every deep snow': game => {
    const snow = game.snow.find(q => q.s + q.long > game.s && q.s - q.long < game.s + 16);
    return steer(game, snow ? snow.x : free(game)[1]);
  },
};
const table = [];
for (const [name, bot] of Object.entries(bots)) {
  const sizes = [];
  let hits = 0;
  for (let seed = 1; seed <= SEEDS; seed++) {
    const game = new Sim(seed);
    for (let i = 0; !game.over && i < 20000; i++) game.step(1 / 60, bot(game));
    if (game.over === 'bell') sizes.push(game.r * 2);
    hits += game.hits;
  }
  const m = v => v.toFixed(1) + ' m';
  table.push({ bot: name, 'reached the bell': `${sizes.length} of ${SEEDS}`, smallest: m(Math.min(...sizes)), biggest: m(Math.max(...sizes)), 'hits per run': +(hits / SEEDS).toFixed(1) });
}
console.table(table);
