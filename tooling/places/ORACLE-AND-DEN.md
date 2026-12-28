# The painted Oracle and Gambler's den

`oracle.js` and `den.js` go into `places.js` at the `/*ORACLE*/` and `/*DEN*/` markers (`tooling/patch_places.py`). They only draw. The rules stay in `tooling/patch_events.py`; every click goes through the same actions as the plain screen (`evs…`, `evc…`, `evb`, `evu…`, `evt…`, `evk`, `hdone`), and the result is read back from `G.evs`.

| You want to | Change |
|---|---|
| Odds, prices, prizes, wording | The rules. Nothing about odds is painted into a picture. The wheel's numbers come from `DWH`. |
| Where things stand, after a painting is redone | `CFG.oracle`, `CFG.den` and `RC.<realm>.oracle` / `.den` in `places.js`: `orb` (centre and radii of the bowl or ball, in picture pixels), `say` (labels), `X` and `FY` (games on the table), `coins`, `host`. |
| The dice | They land on `G.evs.a` (player) and `G.evs.b` (house). |
| The guardian shown by the Oracle | `art/game/figures/<name>.webp` before `<realm>_land.webp`. After a change the picture breaks up and nothing about the new guardian is shown. |
| A new game | Lying on the table: `DP`. Before the rules are asked: `PRE`. While it is played: `DG`. The result: `DR`. Until those exist that game shows the plain screen. |

A game reloaded, or a window resized, in the middle is set up again as it stands, without replaying anything or paying twice.
Reduced motion (`html.rmo`) goes straight to the result. `?oldplaces` shows the plain screens.
Art: `art/game/places/<realm>_{oracle,den}.webp` with depth `_d`, objects `wheel anvil dcup knife cup coin coinb dice land`. Prompts: `art/places/`.
Sound cues sent: oracle.stir, land, face, break, changed; den.lift, pay, paid, win, lose, none, sweep; den.wheel.spin, tick; den.dice.a, b, hit; den.anvil.lay, slip; den.cut.in, slice, chop, fall, extra; den.cups.down, swap, up, lost; den.hilo.right, take; den.pot.stake, toss, land, win, take.
