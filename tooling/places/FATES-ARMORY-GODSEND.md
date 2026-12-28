# The Fates, the Armory, the Godsend and the Small Chest (28 Dec 2026)

Code: `events2.js` (part of `places.js`), `chest.js`, the scene `evs()` in `scene.js`. Rules, odds, offers and words stay in `patch_events2.py`.
Painted for Odysseus only. `EVH` lists who is painted; anybody else keeps the plain screens. The chest is the same for everyone.

- **The Fates.** One painting (`ody_fates`). The thread is drawn over it (`thr`), through the hands listed in `FP`: pull it tight, weave a second strand in, or cut and sell it. Then the odds count to the new number, and a sale lays out its three cards.
- **The Armory.** `ody_armory`, and `_o` when the fire is out and he has gone. Lift a piece to see its card; choose who wears it; two hammer blows. The worn piece is then shown on that card everywhere outside play (`.arw`).
- **The Godsend.** `ody_godsend`; Hermes (`ev_herm`, `ev_hermup`) drops in, lays out three gifts, and leaps off once one is taken. A feather comes down. When a godsend card is played it burns up in gold (`godFx`), as it never goes to the graveyard.
- **The Small Chest.** `ch_box`, `ch_lid` (shut), `ch_up` (raised). A little one stands beside its stop on the map; it opens over the map in one second. `mapUp()` in `map3d/view.js` keeps the map drawing behind it.
- The twelve cards are in `art/game/cards/`, their loose objects `it_<id>`. Prompts in `art/found/` and `art/places/`.
- Another hero needs: three places with their depth (and `_o` for the armory), a line in `EVH`, the hands in `FP`, and somebody to bring the gifts.
