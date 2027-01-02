# The five new event screens (2 Jan 2027)

Code: `events3.js` (part of `places.js`), the scene `evs3()` in `scene.js` (k 15 to 19). Rules, offers and words stay in `patch_events3.py`. `E3H` says which lands are painted; every other land and hero keeps the plain screen. Painted: **Odysseus, Odin, Wukong** (Thoth and Act III not).

| | Painting | What moves |
|---|---|---|
| star | Phaethon's Fall; A Spark from Muspelheim; A Star of the Northern Dipper | deep blue, pink and white only (Ben's colours for this event). Three splinters are the wishes; the one you pick goes back into the star, and the star goes cold |
| feast | the Table of Olympus; the Benches of Valhalla; the Peach Banquet | bread, wine, honey, meat are lifted, and can be put back |
| river | the Lethe; the Heron's pool; Old Lady Meng's stall | chosen cards are laid on the water, drift off and sink |
| comp | the Swineherd's Yard; outside Valhalla's gate; before the Water Curtain Cave | each animal is a cut-out of its own (`CMP3`, by hero); met again, it stands there alone |
| winds | the Bag of Aeolus; the Four Dwarves and their knot; the Wind Grandmother | looking at a direction lets its wind blow (`WXD` says which `WX3` recipe); East, South and North then ask for an event or opponent (`wind2`), West blows at once; the bag empties when you choose |

To paint another land: `<land>_<event>.webp` + `_d.webp` (depth), add it to `E3H` (`A3`), its food to `FE3_`, what holds its winds to `BG3_`, set its places in `RC` (places.js) and its own masks in `evs3` (by uVr). The new lands were painted with Odysseus's picture as the layout, so the places of things are nearly the same. Companions need cut-outs for that hero in `CMP3`.
Only `wind_charge.webp` is still used: the sign of the West wind while free things are left (end of `chest.js`). The other seven emblems are not used since the winds change the map (Jan 2 2027).
Prompts: `art/places/`. Not made yet: models on the map, own sounds (the old general sounds play).
