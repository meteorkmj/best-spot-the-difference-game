# Twinlight Atelier — Spot the Seven

An original spot-the-difference game that runs offline in a desktop browser
from static files. No build step, no network requests, no external assets:
every painting is drawn on canvas and every sound is synthesised with
WebAudio.

## Play

```sh
node serve.ts          # serves game/ on http://localhost:8080
```

Or open `game/index.html` directly in Chrome.

Six paintings hang in pairs — Harbor Dawn, Night Market, The Greenhouse,
Mountain Cabin, Aquarium Hall and Bakery Window. The right-hand twin of
each pair is altered in exactly seven places: a lighthouse stripe lost, a
gull flown away, a cherry stolen from the cake. Click either painting to
mark a difference; found spots are ringed in green on both panels with a
check badge, named in a catalogue strip below, and counted down in the
brass medallion between the frames ("4 of 7 still hiding").

Three modes: Relaxed (no clock, five hearts), Classic (three minutes,
three hearts, a wrong mark also costs five seconds) and Blitz (95 seconds,
two hearts, double score). Combo streaks raise each find's value, hints
ring the neighbourhood of a hidden difference without centring the answer,
and finishing a scene earns one to three stars, saved between visits.
Full keyboard play: arrows move the brass ring, Tab switches paintings,
Enter marks, H hints, P pauses, R restarts, 1–6 jump between scenes.

## Layout

- `game/index.html` — page, gilt frame styling, buttons
- `game/src/art.js` — canvas painting kit (lanterns, cats, fish, pines…)
- `game/src/scenes.js` — the six scenes, each drawn twice with seven
  declared differences
- `game/src/audio.js` — WebAudio chimes, no audio files
- `game/src/main.js` — game state, HUD, markers, hints, overlays, input
- `screenshots/` — four real renders (`?shot=play|market|complete|title`)
- `main.ts` — hand-in program: copies `game/` + `screenshots/` to
  `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes `dossier.json`
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed (see `LICENSE`).

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/meteorkmj/best-spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/meteorkmj/best-spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
