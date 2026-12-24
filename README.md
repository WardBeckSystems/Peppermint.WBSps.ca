# Peppermint.WBSps.ca

**Peppermint** is the Ward-Beck XTM's Christmas gremlin: a tiny elf (40 × 54 px) who walks along the tops of the
console's modules and plays happy tricks on the screen. He never touches the sound, the Audio Tap or a setting, and
every trick goes away by itself or with a click.

## What he does

- **As he walks, things go peppermint.** Under his path the keys, lamps, fader caps, meters and module tops turn
  candy-striped. They go back half a minute after he has passed.
- **He strings up Christmas lights** behind him as he walks: swags of twinkling bulbs along the module tops, taken
  down half a minute after he has gone (or click them down).
- **Halfway, or when you click him, he plays one trick:**

  | Trick | On the screen |
  |---|---|
  | Hanging on a VU meter | By both hands from a VU meter's bottom edge, swinging, the meter's face peppermint, 12 s (four times in ten) |
  | Candy cane mode | Striped fader caps, lit keys and module tops for 30 s |
  | Hooked fader | A candy cane hung on a fader cap; it rides the cap as the fader moves |
  | Reindeer | The model numbers on the module tops read DASHER, DANCER, PRANCER… for 20 s |
  | Lighting gel | A red gel on one module and a green gel on the next for 10 s |
  | Colour bars | A spinning peppermint swirl over a module for 12 s |
  | Teleprompter | A "NORTH POLE BUREAU" line crawls along the top |
  | Sleigh bells | The keys on the screen jingle |

## When

He visits from 1 December to 6 January, every three to seven minutes. **SETTINGS ▸ THEME ▸ PEPPERMINT** switches him
on or off on any day. **CANE** keeps candy cane mode on.

| localStorage | Value |
|---|---|
| `xtm.peppermint` | `on` / `off` (unset: the season decides) |
| `xtm.peppermint.cane` | `1`: candy cane mode stays on |

## In the XTM

`web/index.ts` exports `initialisePeppermint()` (called at start-up), `mountPeppermintKeys(host)` (the SETTINGS keys),
`peppermintVisit()` and `peppermintTrick(name?)`. In a browser console: `xtmPeppermint.visit()`,
`xtmPeppermint.trick('swirl')`.

The tricks come from a list of happy studio pranks the user brought: canes on the faders, reindeer on the scribble
strips, a gel slipped on a light, a peppermint swirl for the colour bars, a line in the teleprompter, sleigh bells.

Licensed under the Apache License, Version 2.0 (LICENSE, NOTICE).
