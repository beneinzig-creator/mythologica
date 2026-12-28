# The table fight
Odysseus against Polyphemus is played across a table. `patch_table.py` puts `dice.js`, `table.js` and `table.css` into the game; the pictures are in `art/game/table/`.

- **The rules are not touched.** `#app` is still drawn but hidden. After each `render()`, `note()` writes down how the fight stands, `step(before, after)` plays the difference, and `settle()` puts every card where it belongs, whatever the story missed.
- **Clicks** go through the game's own `document.onclick`: cards keep `data-z`, the horn is `res`/`atk`/`atkall`, the bell is `end`, the tablet lists any other button of the moment.
- **Things**: d20s = life, jars = mana, stone (ship/eye) = whose turn, red beads = damage, round counter = stance, tablet = messages.
- **When it is on**: `TFT.want()`: Odysseus, a foe listed in `FOES`, not the tutorial, two-player, online or a phone. On any error it turns itself off (`TFT.dead`) and the old screen carries on.
- **Another foe**: paint `art/game/table/<id>/{bg,grin,roar,wince,dead}.webp`, all from the same camera, and add a line to `FOES`. The foe's card back is still fixed in `EB()`, and so is Odysseus in `want()` and `OB()`.

- **Where things lie** (28 Dec 2026, Ben's layout): `tab(X,Y)` turns a spot on the 1600 x 900 picture into a place on the table. Left edge: dice, jars and the items in play. Right edge: his library and graveyard, the wax tablet, your library and graveyard, the horn and the bell. Everything between `LX` and `RX` belongs to the two armies. A place in a row is always wide enough for a card on its side.
- **To be read**: the whole hand is on show and gets narrower, never overlapped. `fitTx` sets long rules a little smaller until every word fits. A card in play grows under the pointer.
- **What a card is doing**: on its side and darker = tired; red rim and forward = attacking; blue rim, shield badge and a step back = defense form; pale rim against its attacker = blocking.

Stance badges: the ones from patch_stancebadge.py (cut from each card's own frame ring; red crossed swords = attack form, blue shield = defense form). patch_table.py reads those rules back and aims them at the table's cards, so change them there, not here.

Hover scroll (`#kdock`): `T.dock()` lays it beside the card pointed at, never on it. Held cards (`held()`, hand and hovered items) must keep a depth of about 290 or more, or shadows on the table are painted across them. Anything drawn on a card needs a z-index above the card's (1); rims lie outside the card.

## More foes at the table
`FOES` in `table.js` lists who gets the table: Polyphemus, Circe (an elite), the Sirens, the Cicones, the Shades of Hades, the Lotus-Eaters, the Suitors, the Cattle of the Sun and his guardians Hector, Scylla and Charybdis (all of Odysseus's realm); everyone else keeps the old screen.
To add one: five paintings, 2560x1440, in `art/game/table/<id>/` (`bg` calm, `grin`, `roar`, `wince`, `dead`), a line in `TB` in `loading.js`, a line in `FOES` (id, card back, big card, the words for attacking and blocking), a button in `fights.html`, and the names in `ut93_table.js`.
The far edge of the table must lie 400 px from the top of all five: only the part above it changes with the mood. Paint the calm one first, then edit that one for the other four. Give a finished table (e.g. `cicones/bg`) as the camera picture: the edge then lands at 400 px first time and no repair painting is needed.
Then compare with the old fight screen: trump coins, counters, tokens, flyers.

## Flyers
`note()` asks the rules whether a card on the field is flying (also when it was only lent it), and `rest()` then lets it lie `LIFT.up` above the table (`LIFT.tap` when tapped). `drift()` moves it about that place, only the shadow stays on the cloth; under the pointer it stands still. With "less motion" on, it is lifted but does not drift. What it wears moves with it.
