# The painted Oracle and Gambler's den

`oracle.js` and `den.js` go into `places.js` at the `/*ORACLE*/` and `/*DEN*/` markers (`tooling/patch_places.py`). They only draw. The rules stay in `tooling/patch_events.py`; every click goes through the same actions as the plain screen (`evs…`, `evc…`, `evb`, `evu…`, `evt…`, `evk`, `hdone`), and the result is read back from `G.evs`.

| You want to | Change |
|---|---|
| Odds, prices, prizes, wording | The rules. Nothing about odds is painted into a picture. The wheel's numbers come from `DWH`. |
| Where things stand, after a painting is redone | `CFG.oracle`, `CFG.den` and `RC.<realm>.oracle` / `.den` in `places.js`: `orb` (centre and radii of the bowl or ball, in picture pixels), `say` (labels), `X` and `FY` (games on the table), `host`. |
| Bones | One die per number in `G.evs.d`, in a row (`bnAt`), the count beside it (`bnCol`). They come to rest on the face the rules gave. |
| The pyramid die | `pyr`, `PV`, `FC`: four painted sides, the number that is up stands upright along the foot of every side you see and lights up. `<realm>_d4.webp` holds the four sides in the order of `FC`, `<realm>_d4n.webp` the lit numbers 1 to 4. Repainting the sides means cutting the same numbers in the same places. |
| The Masked Four | `<realm>_mask.webp` is the back. After the shuffle the cards are made anew in the rules' order, so nothing on screen can be followed; a masked card says only "Masked card 1" to a screen reader. |
| High or Low, the same cost | `hiTie`: the card turns, is laid aside (`hoAt`, drawn from `G.evs.out`), another is dealt into the gap. In a small deck it changes places with a card further along the row. |
| A played game | `isPl`, `wAt`, `wq`, `spent`: pushed back, aside and dark. |
| The guardian shown by the Oracle | `art/game/figures/<name>.webp` before `<realm>_land.webp`. After a change the picture breaks up and nothing about the new guardian is shown. |
| A new game | Lying on the table: `DP`. Before the rules are asked: `PRE`. While it is played: `DG`. The result: `DR`. Until those exist that game shows the plain screen. |

A game reloaded, or a window resized, in the middle is set up again as it stands, without replaying anything or paying twice.
Reduced motion (`html.rmo`) goes straight to the result. `?oldplaces` shows the plain screens.
Art: `art/game/places/<realm>_{oracle,den}.webp` with depth `_d`, objects `wheel anvil dcup knife cup coin coinb dice d4 d4n mask land`. Prompts: `art/places/`.
Sound cues sent: oracle.stir, land, face, break, changed; den.lift, win, lose, none, sweep; den.wheel.spin, tick; den.dice.you, hit; den.anvil.lay, slip; den.cut.in, slice, chop, fall, extra; den.cups.down, swap, up, lost; den.hilo.right, take; den.pot.stake, toss, land, win, take.
