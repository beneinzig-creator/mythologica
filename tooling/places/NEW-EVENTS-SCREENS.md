# The five new event screens (2 Jan 2027)

Code: `events3.js` (part of `places.js`), the scene `evs3()` in `scene.js` (k 15 to 19). Rules, offers and words stay in `patch_events3.py`. `E3H` says which lands are painted; every other land and hero keeps the plain screen. So far: **Odysseus only**.

| | Painting | What moves |
|---|---|---|
| star | Phaethon's Fall | deep blue, pink and white only (Ben's colours for this event). Three splinters are the wishes; the one you pick goes back into the star, and the star goes cold |
| feast | the Table of Olympus | bread, wine, honey are lifted, and can be put back |
| river | the Lethe | chosen cards are laid on the water, drift off and sink |
| comp | the Swineherd's Yard | each animal is a cut-out of its own (`CMP3`, by hero); met again, it stands there alone |
| winds | the Bag of Aeolus | looking at a direction or a wind lets it blow (`WX3`, one recipe per wind); the bag empties when you choose |

To paint another land: `<land>_<event>.webp` + `_d.webp` (depth), add it to `E3H`, set its places in `RC` (places.js) and its own masks in `evs3`. Companions need cut-outs for that hero in `CMP3`.
The eight wind emblems (`wind_<key>.webp`) are shared by all lands and replace the sign on the map and in fights (end of `chest.js`).
Prompts: `art/places/`. Not made yet: models on the map, own sounds (the old general sounds play).
