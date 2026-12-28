# Buried treasure, the Cursed Hero's Gravesite, the Fountain of Youth

Three map places, painted for Odysseus, Odin and Wukong. The rules live in `patch_events` (`evInfo`, `evLoot`, `evBound`, `evst<i>`, `evsdrink`, `evsbathe`); the screens decide nothing and paint no numbers or odds into the pictures.

- `finds.js` is the logic. It is not loaded on its own: `tooling/patch_places.py` puts it into `places.js` at the `/*FINDS*/` marker.
- `scene.js`, function `finds()` in the shader, kinds 6 (cache), 7 (grave), 8 (fount). `V.fd` holds what moves: piece matrices, outlines, shadows, effects.
- `places.js` has the settings per place (`CFG`, `RC`), `places.css` the looks.
- Pictures: `art/game/places/<hero>_<place>*.webp`, records of how they were painted in `art/places/*.json`.

## How opening works
Every treasure and grave has two paintings, closed and opened, that match everywhere except for the thing that moves. `PM.<hero>_<place>(t)` cuts that thing out of the closed painting (four corners plus an outline) and carries it to where it lies in the opened one; the painting behind it changes over at the same time. `o:1` takes a piece from the opened painting instead. Three of them need more care:

- Odin's net: a third painting, `odin_cache_c.webp`, shows the cave with only a taut rope on the hook (`cp` in the shader). The slack net is drawn in until it is that rope, then the full net rises along it. Between the meshes the waterfall shows through.
- Odysseus's stone: the spinning face turns into the stone of the opened painting while it is still rolling, so nothing changes when it stops.
- Wukong's pack: the front flap falls forward on its hinge; the painting behind stays closed until it lands.

The Hero's Grudge is bound to the hero with a chain or cord (`art/game/places/bind_*.webp`); its length is computed from the card, not measured.

## The fountain
Drink: the cup dips and comes back full (`*_fcup`, `*_fcupf`). Bathe: soft light in the water. At full life bathing is refused and says why. The life count never runs past the maximum.

## Rebuild and check
Run `tooling/patch_places.py` through the normal build. After a change, check with real clicks: open, take, leave, come back, reload, used up, keyboard, double click, a small window and a phone held sideways. Upright phones are not supported.
