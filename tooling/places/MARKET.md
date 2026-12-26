# The painted market

The screen (`places.js`, `scene.js`, `places.css`) only draws. The rules stay in the market code in `n1.html`, built from its patch file.

| You want to | Change |
|---|---|
| Prices, chances, wording, which deals exist | The market rules (`mkDeals`, `mkD`, `mkWhy`, `mkPriceA`, `mkGetS`, `MKT`). The screen reads them each time. |
| More or fewer deals at once | Return more or fewer from `mkDeals`. They spread evenly over the counter (tried with 2, 3, 4 and 5). |
| Which object stands for a deal | `WK` (by reward `d.rw`) or `WX` (by deal `d.k`): chest, heal, craft, odd, chart, gold. The art is `art/game/places/<realm>_w<name>.webp`, 512 x 512, clear background. |
| A new step in a trade | Draw it in `mkt()` and add its name to `STEPS`. Until then that step shows the plain screen, and the painted one comes back after it. |
| A new kind of price | It shows in full when the ware is picked up. Add a short form to `short()` for the counter. |
| Where things stand in a painting | `CFG.market` and `RC.<realm>.market`: `X` (leftmost, rightmost ware), `FY` (counter height), `pay` (where given cards go), `face` (who trades). |
| Bounty and wager prizes opened from the map | Not painted yet: they use the plain screen (`G.mk.pend`). |

`?oldplaces` in the address shows the plain screens, for comparison.
After any change: `bash tooling/rebuild.sh`, then rebuild `index.html`, and click through a trade in every realm.
Sound cues sent: market.lift, back, life, deal, give, crate, card, turn, done.
