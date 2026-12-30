# The Forgotten Library and the Occultist as places (27 Dec 2026)

Code: `rites.js` (part of `places.js`), the scenes `lib()` and `occ()` in `scene.js`. Rules, prices, names and texts stay in `patch_events.py`
(`evPages`, `evLib`, `RIT`, `ritInit`, `ritWhy`, `ritBt`, `evInfo`); the screens read them and follow a change by themselves.

- **Library** (`<realm>_library.webp`, `_d`): a bound book for every hero, each of its own kind: papyrus leaves (Odysseus), wooden leaves (Odin), mulberry paper (Wukong). The card lies down on its page, the page turns over like a page, and the next card stands up. Ben wants plain page turning for all three, nothing else.
  The leaf is a mesh in the scene (`leafPut` in `rites.js`, `pageDraw` in `scene.js`): `LB` says how stiff it is, how long it takes and where the page edges are in the painting. The old card is carried over in strips on it; `leafTop` keeps the leaf in front of the next card.
- **Occultist** (`<realm>_occult.webp`, `_d`): an empty table; the three things on offer are cut-outs (`rit_<key>.webp`, one set for all heroes) laid on it by `RO`.
  `RITE` holds the moment of each ritual; Blood Ink is `inkTwo`/`inkDo`, the Summoning `demons`/`callUp`. A new ritual needs `RIT` in the rules, a `rit_<key>.webp`, a line in `RO` and one in `RITE`.
  `burnPlan(i)` and `nd.pd` settle beforehand what the Burning upgrades and which demon the Possession brings, so the screen can show it.
  `occPay`: every price is max life (`ritCost`), and it takes the colour out of the room. The table keeps the blood of every ritual done (`bA`). His eye follows the pointer (`occFrame`).
- **Blood Pact on a card**: `.cd i.blc` in `patch_events.py`, picture `rit_seal.webp`.
- Sounds: every moment calls `cue('lib.…')` or `cue('occ.…')`; until there is a sound of that name the plain one named beside it plays.
