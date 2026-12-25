<p align="center"><a href="https://www.senyo-labs.xyz/game-studio"><img src="assets/banner.webp" width="100%" alt="Game Studio. 18 viral game clips, 18 free repos, one skill for Claude Code. A see-through handheld shows a clip that starts as grey boxes and gets its colours."></a></p>

<p align="center"><b>Tell Claude Code your game idea. It builds a small browser game with you.</b><br>Plain boxes first, until it is fun. Then light, world and effects.<br>18 viral clips made with Opus 5.6 show what is possible. 18 free repos help you get there.</p>

<p align="center">
<a href="https://www.senyo-labs.xyz/game-studio"><img src="assets/btn-page.webp" height="54" alt="Open the page"></a>
<a href="https://x.com/seeconvm/status/2135124526451294633"><img src="assets/btn-course.webp" height="54" alt="Read the full course"></a>
</p>

<a id="start"></a>
<h3><img src="assets/head-start.webp" width="100%" alt="1. Press start"></h3>

You need [Claude Code](https://code.claude.com/docs) and [Node](https://nodejs.org) 22 or newer.

**1. Add the skill.** One line, the same on Windows, Mac and Linux:

```bash
npx skills add seeconever/game-studio -g -a claude-code
```

<details>
<summary>Rather copy it by hand?</summary>

Mac and Linux

```bash
git clone https://github.com/seeconever/game-studio.git
mkdir -p ~/.claude/skills
cp -r game-studio/skills/game-studio ~/.claude/skills/
```

Windows PowerShell

```powershell
git clone https://github.com/seeconever/game-studio.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse -Force game-studio\skills\game-studio "$HOME\.claude\skills\"
```

</details>

**2. Say your idea.** Open Claude Code in an empty folder and type:

```text
/game-studio a baker rolls down a hill in a runaway van and must not lose the wedding cake
```

**3. Play it in grey.** You get a level made of plain boxes. Fun? Then it gets sound, light and a world. Not fun? Change the idea while that is still cheap.

The skill checks your computer, picks 2 to 4 of the 18 repos and asks before it installs anything.
15 of the 18 run on a normal computer. The three that do not are **bold** in [the list](#list).

**We tested the skill: this game came out of it.**

<p align="center">
<img src="assets/bell-hill-grey.webp" width="49%" alt="Bell Hill as grey boxes. A white ball rolls down a valley between red and gold boxes.">
<img src="assets/bell-hill.webp" width="49%" alt="The same place in the finished look. A snowball rolls past a snowman, a fence and a rock at dusk, a village ahead.">
</p>

The same place, first in grey, then finished. It uses [three.quarks](https://github.com/Alchemist0823/three.quarks) and [Postprocessing](https://github.com/pmndrs/postprocessing), the code is in [`examples/bell-hill`](examples/bell-hill).
Not tested yet: speed on a graphics card, touch by hand, the sound, and whether people find it fun.

<a id="games"></a>
<h3><img src="assets/head-games.webp" width="100%" alt="2. 18 cartridges"></h3>

Each cartridge is one viral clip and one repo that gives your own game that part. Tap it to open the repo.

<p align="center">
<a href="https://github.com/ahujasid/mcp-for-blender"><img src="assets/carts/render.webp" width="400" alt="Cartridge 1, Fifty Years. Blender MCP: Claude builds your 3D world. 41.3K stars."></a>
<a href="https://github.com/IanCadle/Ultra-Water"><img src="assets/carts/surf2.webp" width="400" alt="Cartridge 2, Green Room. Ultra Water: real ocean, foam and breakers. 755 stars."></a>
<a href="https://github.com/colyseus/colyseus"><img src="assets/carts/cats.webp" width="400" alt="Cartridge 3, Cats vs Dogs. Colyseus: your friends join the match. 7.7K stars."></a>
<a href="https://github.com/Alchemist0823/three.quarks"><img src="assets/carts/boss.webp" width="400" alt="Cartridge 4, The Lava King. three.quarks: fire, sparks and explosions. 1.5K stars."></a>
<a href="https://github.com/maxliebscher/WeedsJS"><img src="assets/carts/terrain.webp" width="400" alt="Cartridge 5, Wild North. WeedsJS: living grass and flowers. 197 stars."></a>
<a href="https://github.com/dimforge/rapier"><img src="assets/carts/gta.webp" width="400" alt="Cartridge 6, Beach Crash. Rapier: things crash, fly and bounce. 6.5K stars."></a>
<a href="https://github.com/nv-tlabs/kimodo"><img src="assets/carts/hockey.webp" width="400" alt="Cartridge 7, Ice Night. Kimodo: type a move, players do it. 4.8K stars."></a>
<a href="https://github.com/VAST-AI-Research/UniRig"><img src="assets/carts/worm.webp" width="400" alt="Cartridge 8, Sand Rider. UniRig: puts bones in any creature. 2.8K stars."></a>
<a href="https://github.com/img2threejs/img2threejs"><img src="assets/carts/jakarta.webp" width="400" alt="Cartridge 9, City Driver. img2threejs: one photo becomes a 3D model. 23.8K stars."></a>
<a href="https://github.com/Donchitos/Claude-Code-Game-Studios"><img src="assets/carts/cozy.webp" width="400" alt="Cartridge 10, Whale Trip. Claude Code Game Studios: a whole game team inside Claude. 44.4K stars."></a>
<a href="https://github.com/ZyFou/ProceduralTerrains"><img src="assets/carts/nocam.webp" width="400" alt="Cartridge 11, Ridge Run. Procedural Terrains: endless mountains, no two alike. 794 stars."></a>
<a href="https://github.com/majidmanzarpour/threejs-game-skills"><img src="assets/carts/subway.webp" width="400" alt="Cartridge 12, Train Surfer. Three.js Game Skills: turns a test into a real game. 4.0K stars."></a>
<a href="https://github.com/patch-gg/pixelfx"><img src="assets/carts/pixel.webp" width="400" alt="Cartridge 13, Petal Blade. pixelfx: 244 pixel hits and spells. 14.1K stars."></a>
<a href="https://github.com/google-ai-edge/mediapipe"><img src="assets/carts/plane.webp" width="400" alt="Cartridge 14, Paper Pilot. MediaPipe: your hand is the controller. 38.3K stars."></a>
<a href="https://github.com/ACE-Music/ACE-Step-1.5"><img src="assets/carts/bossue.webp" width="400" alt="Cartridge 15, Cinder Hall. ACE-Step: writes your boss fight music. 16.6K stars."></a>
<a href="https://github.com/mxgmn/WaveFunctionCollapse"><img src="assets/carts/dungeon.webp" width="400" alt="Cartridge 16, Lost Key. WaveFunctionCollapse: one room grows a whole dungeon. 25.7K stars."></a>
<a href="https://github.com/takram-design-engineering/three-geospatial"><img src="assets/carts/hometown.webp" width="400" alt="Cartridge 17, River Town. Three Geospatial: real sky, sunsets and clouds. 1.8K stars."></a>
<a href="https://github.com/pmndrs/postprocessing"><img src="assets/carts/webgpu.webp" width="400" alt="Cartridge 18, Golden Hill. Postprocessing: glow, depth and film light. 3.2K stars."></a>
</p>

**The authors did not say they used these repos.** We made the pairs. The stills belong to the people who made the clips, see [credits](#credits). The grey corner is ours, drawn over the finished picture. It is not an early version of their game.

<a id="list"></a>
<h3><img src="assets/head-list.webp" width="100%" alt="3. The list"></h3>

| | Repo | What it does for you | Stars | You need | Licence |
|---|---|---|---|---|---|
| 1 | [Blender MCP](https://github.com/ahujasid/mcp-for-blender) | Claude builds your 3D world | 41.3K | Blender | GPL-3.0 |
| 2 | [Ultra Water](https://github.com/IanCadle/Ultra-Water) | real ocean, foam and breakers | 755 | any computer | MIT |
| 3 | [Colyseus](https://github.com/colyseus/colyseus) | your friends join the match | 7.7K | a server when you go live | MIT |
| 4 | [three.quarks](https://github.com/Alchemist0823/three.quarks) | fire, sparks and explosions | 1.5K | any computer | MIT |
| 5 | [WeedsJS](https://github.com/maxliebscher/WeedsJS) | living grass and flowers | 197 | any computer | MIT |
| 6 | [Rapier](https://github.com/dimforge/rapier) | things crash, fly and bounce | 6.5K | any computer | Apache-2.0 |
| 7 | [Kimodo](https://github.com/nv-tlabs/kimodo) | type a move, players do it | 4.8K | **NVIDIA card**, 17 GB. Slower way: 3 GB | code Apache-2.0, models under NVIDIA licences |
| 8 | [UniRig](https://github.com/VAST-AI-Research/UniRig) | puts bones in any creature | 2.8K | **NVIDIA card**, 8 GB | MIT |
| 9 | [img2threejs](https://github.com/img2threejs/img2threejs) | one photo becomes a 3D model | 23.8K | **Mac or Linux**, no Windows | Apache-2.0 |
| 10 | [Claude Code Game Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | a whole game team inside Claude | 44.4K | Python 3 and Git | MIT |
| 11 | [Procedural Terrains](https://github.com/ZyFou/ProceduralTerrains) | endless mountains, no two alike | 794 | any computer | MIT, the Blender plugin has its own licence |
| 12 | [Three.js Game Skills](https://github.com/majidmanzarpour/threejs-game-skills) | turns a test into a real game | 4.0K | any computer | MIT |
| 13 | [pixelfx](https://github.com/patch-gg/pixelfx) | 244 pixel hits and spells | 14.1K | any computer | MIT |
| 14 | [MediaPipe](https://github.com/google-ai-edge/mediapipe) | your hand is the controller | 38.3K | a webcam | Apache-2.0 |
| 15 | [ACE-Step](https://github.com/ACE-Music/ACE-Step-1.5) | writes your boss fight music | 16.6K | best with a graphics card, slow without | MIT |
| 16 | [WaveFunctionCollapse](https://github.com/mxgmn/WaveFunctionCollapse) | one room grows a whole dungeon | 25.7K | .NET, or let Claude write it for the browser | MIT |
| 17 | [Three Geospatial](https://github.com/takram-design-engineering/three-geospatial) | real sky, sunsets and clouds | 1.8K | any computer, a good graphics card for the clouds | MIT |
| 18 | [Postprocessing](https://github.com/pmndrs/postprocessing) | glow, depth and film light | 3.2K | any computer | Zlib |

Stars and licences were read on 25 December 2026. Licences are for the code, model files can have their own. Read them before paid work.

<a id="how"></a>
<h3><img src="assets/head-how.webp" width="100%" alt="4. How it works"></h3>

<p align="center"><img src="assets/how-it-works.webp" width="100%" alt="Eight steps: 1 one line, 2 grey box, 3 is it fun, 4 feel, 5 light, 6 world, 7 effects, 8 playtest. After steps 2, 4 and 5 it waits for your OK."></p>

Fun first, pretty later. A bad jump is quick to fix in grey and slow to fix in finished art.

After steps 2, 4 and 5 it stops and you play. At the end it plays the game itself in a real browser, looks at its own screenshots, measures the speed and fixes the worst thing.

These pictures only explain the steps. We made them from the still of cartridge 12, they are not output of the skill. Bell Hill above is.

| Inside | What it is |
|---|---|
| [`SKILL.md`](skills/game-studio/SKILL.md) | the whole studio in one file: machine check, the 18 repos, versions that fit together, bots that test the fun, feel in numbers, a playtest script, fixes |
| [`examples/`](examples) | 3 briefs ready to paste: [Green Room](examples/02-green-room.md), [Train Surfer](examples/12-train-surfer.md), [Petal Blade](examples/13-petal-blade.md). And one small game with its code: [Bell Hill](examples/bell-hill) |

The other 15 briefs are **not** in this repo. They are on [the page](https://www.senyo-labs.xyz/game-studio), free, behind two steps: paste the link to [our post](https://x.com/seeconvm/status/2136567712310792539), then follow.

**What it cannot do:** one chat gives you a small good game, not a big studio title. Claude cannot feel the controls or hear the sound, so you have to play too.

<a id="credits"></a>
<h3><img src="assets/head-credits.webp" width="100%" alt="5. Credits"></h3>

Every clip belongs to its author. They did not make this repo and are not part of it.

| | Cartridge | Clip by |
|---|---|---|
| 1 | Fifty Years | [Artun](https://x.com/boilerplatedev/status/2135389921548403091) |
| 2 | Green Room | [Dominik Sobe ツ](https://x.com/sobedominik/status/2135809222478909569) |
| 3 | Cats vs Dogs | [Bloo](https://x.com/FaZeBloo/status/2135498412682363140) |
| 4 | The Lava King | [Leo](https://x.com/Leo_Elory/status/2135219553596743873) |
| 5 | Wild North | [Shikhar](https://x.com/xikhar/status/2136005254189924362) |
| 6 | Beach Crash | [Leo](https://x.com/Leo_Elory/status/2135818473142120490) |
| 7 | Ice Night | [S](https://x.com/Rubzem/status/2135524414813004248) |
| 8 | Sand Rider | [Harukjan](https://x.com/Haruk9an/status/2135792183231869316) |
| 9 | City Driver | [Risang Pradipta](https://x.com/rsngprad/status/2135526312873980234) |
| 10 | Whale Trip | [Titi](https://x.com/Ltlisgood/status/2135185215928823810) |
| 11 | Ridge Run | [Ekta](https://x.com/ektelligence/status/2136130269724004716) |
| 12 | Train Surfer | [Leo](https://x.com/Leo_Elory/status/2136176405067223504) |
| 13 | Petal Blade | [Hakimi Eiqbal](https://x.com/hakimieiqbal/status/2135708835759210558) |
| 14 | Paper Pilot | [Daniel](https://x.com/danielmagill_/status/2135930038226669589) |
| 15 | Cinder Hall | [Mohamed Ashraf](https://x.com/MohammedAshraf/status/2135539024215658907) |
| 16 | Lost Key | [Loktar 🇺🇸](https://x.com/loktar00/status/2135188099550601454) |
| 17 | River Town | [Felix Rieseberg](https://x.com/felixrieseberg/status/2135104418165211159) |
| 18 | Golden Hill | [Adit_Yah ☄️](https://x.com/Adidotdev/status/2135388444490903605) |

Views, tools and the small print: [CREDITS.md](CREDITS.md). Your clip is here and you want it gone? [Open an issue](https://github.com/seeconever/game-studio/issues), we take the picture and the link out.

Our own text and briefs are [MIT](LICENSE). The clips, the stills and the 18 repos are not ours and not covered by it.

Independent project, not made or approved by Anthropic or by any of the people and tools named here.
