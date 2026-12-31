# Peppermint.WBSps.ca

<!-- made:top -->
No module of its own: Peppermint is a seasonal screen gremlin, not a module: he has no face and no card (his keys are SETTINGS ▸ THEME ▸ PEPPERMINT / CANE, and he brings the hour cups of the coffee counter).
<!-- /made:top -->

**Peppermint** is the Christmas gremlin of the Ward-Beck XTM (XTM console). He is a small elf (40 × 54 px). He walks
along the tops of the modules and plays tricks on the screen. He does not touch the sound, the Audio Tap or a setting.
Each trick goes away by itself. Most of them also go away with a click.

## Manual

**What it is.** Peppermint is a small Christmas elf that walks over the XTM. He is a decoration. He changes only the
picture on your screen. The sound, the controls and the Audio Tap stay as they are.

**He rests now.** Since 29 December 2026 the XTM does not start him, and SETTINGS does not show his keys. The text below
tells how he works in an XTM that starts him.

**When he comes.** From 1 December to 6 January he is on by himself. The first visit comes 45 seconds after the XTM
starts. The next visits come three to seven minutes apart, while the browser tab is on the screen.

### How to turn him on or off

1. Open SETTINGS and go to THEME.
2. Push PEPPERMINT. When the key is lit, he is on, and he comes at once. When it is dark, he is off and goes away.
3. Push CANE to keep the candy stripes on the fader caps, the lit keys and the module tops. Push it again to remove them.

This browser keeps the two keys. On any other date, he comes only when you push PEPPERMINT.

### What you see

- He walks along the tops of the modules. The parts below him get candy stripes, and a line of lights stays behind him.
- Halfway he plays one trick, such as a candy cane on a fader cap or reindeer names in place of the model numbers.
- Click him, and he plays his trick at once. Click the lights to remove them.
- The stripes, the lights and the tricks go away by themselves. The lights stay the longest: 30 seconds after he leaves.

### If something is wrong

| What you see | Cause | What to do |
|---|---|---|
| A module shows a reindeer name in place of its model number. | This is one of his tricks. | Wait 20 seconds: the model number comes back. |
| The candy stripes do not go away. | CANE is lit. | Push CANE in SETTINGS, THEME. |
| SETTINGS, THEME has no PEPPERMINT key. | This XTM does not start him. | Nothing. He is not in this version. |
| He does not come in December. | PEPPERMINT is dark, or the browser tab is hidden. | Push PEPPERMINT, and keep the tab on the screen. |

## How to use

He visits from 1 December to 6 January. The first visit is 45 seconds after the XTM starts. The next visits are three
to seven minutes apart. He does not visit while the browser tab is hidden.

Go to **SETTINGS ▸ THEME**:

- **PEPPERMINT** turns him on or off, on any day.
- **CANE** keeps candy cane mode on. The VU meter needles then become candy canes.

| localStorage key | Value |
|---|---|
| `xtm.peppermint` | `on` or `off`. Not set: the date decides. |
| `xtm.peppermint.cane` | `1`: candy cane mode stays on. |

## Hooks and handles

<!-- made:hooks -->
### Face

| Export | File | What it is |
|---|---|---|
| `peppermintOn()` | [web/index.ts](web/index.ts) | True when Peppermint visits. |
| `peppermintTrick(name?)` | [web/index.ts](web/index.ts) | Plays trick `name`, or one at random that can play now. |
| `peppermintVisit(options)` | [web/index.ts](web/index.ts) | Peppermint walks along the top of a row of modules, minting all under him; halfway (or clicked) he plays a trick. |
| `peppermintBrings(horizontal, vertical, says, drop)` | [web/index.ts](web/index.ts) | Peppermint brings a coffee cup: he pops up beside the point (`horizontal`, `vertical`) of the screen, says what the hour is, puts the cup down (`drop` runs … |
| `mountPeppermintKeys(host)` | [web/index.ts](web/index.ts) | The PEPPERMINT and CANE keys (SETTINGS ▸ THEME). |
| `initialisePeppermint()` | [web/index.ts](web/index.ts) | Starts Peppermint: the patterns, candy cane mode if kept, the first visit. |

`data-*` handles (the code looks for them): `data-pep`, `data-says`.
<!-- /made:hooks -->

## Build with it

<!-- made:build -->
Build and test:

```sh
# the face, in the XTM
git clone --recurse-submodules https://github.com/WardBeckSystems/XTM.WBSps.ca && cd XTM.WBSps.ca
npm install && npx vite
```
<!-- /made:build -->

## Reuse it

<!-- made:reuse -->
- **As a face**: the XTM mounts this repo as `Peppermint.WBSps.ca/`. The face imports the parts that it shares (the module shell, the dot screens) from the `src/` of the XTM, so it runs inside the XTM or a page with that folder. The XTM uses it so (`src/app.ts`):

  ```ts
  import { initialisePeppermint } from '../Peppermint.WBSps.ca/web';
  ```
- **Licence**: Apache 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Keep the notices. Ward-Beck Systems is a trademark; the licence does not cover the name.
<!-- /made:reuse -->

## Test

<!-- made:test -->
The tests and the procedure by hand: [TEST.md](TEST.md).
<!-- /made:test -->

## What he does

- **He makes things peppermint.** The keys, lamps, fader caps, meters and module tops under his path get candy stripes.
  The stripes go away after 30 seconds.
- **He puts up Christmas lights** along the module tops behind him. The lights go away 30 seconds after he leaves.
  Click the lights to remove them.
- **He plays one trick** halfway across the screen, or when you click him. In four cases of ten he tries to hang on a VU
  (Volume Unit) meter first.
- **He brings a coffee cup** for each hour of use. If he is off, the cup comes without him.

| Trick name | What shows on the screen |
|---|---|
| `hang` | He hangs from the bottom of a VU meter and swings, 12 s. |
| `cane` | Striped fader caps, lit keys and module tops, 30 s. |
| `hook` | A candy cane on a fader cap, 30 s. It moves with the fader. |
| `reindeer` | Reindeer names replace the model numbers on the module tops, 20 s. |
| `gel` | A red gel on one module and a green gel on the next, 10 s. |
| `swirl` | A peppermint swirl over a module, 12 s. |
| `prompter` | A "NORTH POLE BUREAU" line along the top, 20 s. |
| `bells` | The keys on the screen jingle, 4 s. |

## API (Application Programming Interface)

Peppermint runs only in the browser. He has no Tap path. `web/index.ts` exports these functions:

| Function | What it does |
|---|---|
| `initialisePeppermint()` | Starts Peppermint. The XTM calls it at start (`src/app.ts`). |
| `mountPeppermintKeys(host)` | Puts the PEPPERMINT and CANE keys into `host`. |
| `peppermintOn()` | Gives `true` when he visits. |
| `peppermintVisit()` | Starts a visit now. |
| `peppermintTrick(name?)` | Plays the named trick, or a random trick. Gives the trick name or `null`. |
| `peppermintBrings(horizontal, vertical, says, drop)` | Brings the hour cup. Gives `false` when he is off. |

In a browser console: `xtmPeppermint.visit()`, `xtmPeppermint.trick('swirl')`.

The tricks come from a list of studio pranks that the user brought.

## MIDI 2.0

The draft profile is in [midi/README.md](midi/README.md) and [midi/profile.json](midi/profile.json). Peppermint has no
Tap plugin. Thus he is not a MIDI 2.0 device.

## Build, test and deploy

Peppermint needs no separate installation. He is part of the XTM.

- **Build:** this repository is a submodule of [XTM.WBSps.ca](https://github.com/WardBeckSystems/XTM.WBSps.ca). In the XTM folder, run `npm run build`.
- **Test:** see [TEST.md](TEST.md).
- **Publish (maintainer only):** commit here. Update the submodule pointer in the XTM. In the XTM folder, run `tools/deploy-window.sh "<short description>"`. This command builds the site, uploads it, commits and pushes.

## Files

| File | Job |
|---|---|
| `web/index.ts` | The visits, the tricks, the keys and the hour cup |
| `web/peppermint.css` | The stripes, the lights and the animations |
| `module.json` | States that Peppermint has no module, and why |

## Licence

Apache License, Version 2.0 ([LICENSE](LICENSE), [NOTICE](NOTICE)). Copyright (c) 2016 Tony Kuzub, contributor and maintainer.
