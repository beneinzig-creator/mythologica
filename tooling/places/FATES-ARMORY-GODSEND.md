# The Fates, the Armory, the Godsend and the Small Chest (28 Dec 2026)

Code: `events2.js` and `fates2.js` (part of `places.js`), `chest.js`, the scene `evs()` in `scene.js`. Rules, odds, offers and words stay in `patch_events2.py`.
Painted for Odysseus, Odin and Wukong (`EVH`); Thoth keeps the plain screens.

| | Odysseus | Odin | Wukong |
|---|---|---|---|
| Fates | the three Fates and their thread | the Norns cut runes into the root (`FTS.odin`) | the Book of Life and Death, brush and ink (`FTS.wukong`) |
| Armory | the armory | Brokk and Sindri's forge | the Armory of Aolai |
| Godsend | Hermes drops in | Idunn, in a gust of leaves | Guanyin, on a cloud |

## To balance
Everything is at the top of `patch_events2.py`. Odin's and Wukong's items and gifts are only a name and a picture (`EVOWN`); cost, numbers, text and effect are read from Odysseus's row, so **one change reaches all three heroes**. To let one hero differ, overwrite that row after the copy. Ids are the base id with `n` (Odin) or `w` (Wukong) in front: `arsand`, `narsand`, `warsand`. The odds are in `evOpts`, what a chest holds in `CHSTW`, how many chests in `CHSTN`, how long a road must be in `CHROAD`.

## The screens
- **The Fates.** Odysseus: the thread is drawn over the painting (`thr`), through the hands listed in `FP`. Odin and Wukong: runes and writing are drawn by code on the painting, with a knife or a brush moving along the strokes. Then the odds count to the new number, and a sale lays out its three cards. There are 9 options at 3 seats (`FTO` in `patch_events2.py`: tight, weave, sell); each visit offers one option per seat and every option of a seat plays that seat's gesture. Short labels: `FSH`, the line afterwards: `FBIG`.
- **The Armory.** `<hero>_armory`, and `_o` when the fire is out and the smith has gone. Lift a piece to see its card; choose who wears it; two hammer blows. The worn piece is then shown on that card everywhere outside play (`.arw`).
- **The Godsend.** Positions and way of arriving for each hero are in `HERS`. When a godsend card is played it burns up in gold (`godFx`), as it never goes to the graveyard.
- **The Small Chest.** A stop of its own (`t:'chest'`, `on:[a,b]`) halfway along a long road, 0 to 2 on a map, always last in `web.nodes`. It is **extra**: the 26 ordinary stops, the fights and the three special places are the same as without it. It opens by itself the first time you arrive, costs no action, and afterwards is an ordinary piece of road. `lay.js` lays the land out without chests, then sets each on its road's midpoint, so other roads do not change.
- The cards are in `art/game/cards/`, their loose objects `it_<id>`. Prompts in `art/found/` and `art/places/`.

Tests: `ut93_events2.js`, `ut85_events.js`.

Odin's Fates are called **The Rune Carvers** (Ben, 2026-12-28): The Norns are already one of Odin's fights, so the event may not use that name. The runes are cut into the painting's own wood (`cut()` in fates2.js, put back with `V.mend`), never drawn on top.
