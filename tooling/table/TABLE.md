# The table fight
Odysseus against Polyphemus is played across a table. `patch_table.py` puts `dice.js`, `table.js` and `table.css` into the game; the pictures are in `art/game/table/`.

- **The rules are not touched.** `#app` is still drawn but hidden. After each `render()`, `note()` writes down how the fight stands, `step(before, after)` plays the difference, and `settle()` puts every card where it belongs, whatever the story missed.
- **Clicks** go through the game's own `document.onclick`: cards keep `data-z`, the horn is `res`/`atk`/`atkall`, the bell is `end`, the tablet lists any other button of the moment.
- **Things**: d20s = life, jars = mana, stone (ship/eye) = whose turn, red beads = damage, round counter = stance, tablet = messages.
- **When it is on**: `TFT.want()`: Odysseus, a foe listed in `FOES`, not the tutorial or a phone. Duels have their own rule, see below. On any error it turns itself off (`TFT.dead`) and the old screen carries on.
- **Another foe**: paint `art/game/table/<id>/{bg,grin,roar,wince,dead}.webp`, all from the same camera, and add a line to `FOES`. The foe's card back is still fixed in `EB()`, and so is Odysseus in `want()` and `OB()`.

- **Where things lie** (28 Dec 2026, Ben's layout): `tab(X,Y)` turns a spot on the 1600 x 900 picture into a place on the table. Left edge: dice, jars and the items in play. Right edge: his library and graveyard, the ledger, your library and graveyard, the horn and the bell. Everything between `LX` and `RX` belongs to the two armies. A place in a row is always wide enough for a card on its side.
- **To be read**: the whole hand is on show and gets narrower, never overlapped. `fitTx` sets long rules a little smaller until every word fits. A card in play grows under the pointer.
- **What a card is doing**: on its side and darker = tired; red rim and forward = attacking; blue rim, shield badge and a step back = defense form; pale rim against its attacker = blocking.

Stance badges: the ones from patch_stancebadge.py (cut from each card's own frame ring; red crossed swords = attack form, blue shield = defense form). patch_table.py reads those rules back and aims them at the table's cards, so change them there, not here.

Hover scroll (`#kdock`): `T.dock()` lays it beside the card pointed at, never on it. Held cards (`held()`, hand and hovered items) must keep a depth of about 290 or more, or shadows on the table are painted across them. Anything drawn on a card needs a z-index above the card's (1); rims lie outside the card.

## More foes at the table
`FOES` in `table.js` lists who gets the table: Polyphemus, Circe (an elite), the Sirens, the Cicones, the Shades of Hades, the Lotus-Eaters, the Suitors, the Cattle of the Sun and his guardians Hector, Scylla and Charybdis (all of Odysseus's realm); everyone else keeps the old screen.
To add one: five paintings, 2560x1440, in `art/game/table/<id>/` (`bg` calm, `grin`, `roar`, `wince`, `dead`), a line in `TB` in `loading.js`, a line in `FOES` (id, card back, big card, the words for attacking and blocking), a button in `fights.html`, and the names in `ut93_table.js`.
The far edge of the table must lie 400 px from the top of all five: only the part above it changes with the mood. Paint the calm one first, then edit that one for the other four. Give a finished table (e.g. `cicones/bg`) as the camera picture: the edge then lands at 400 px first time and no repair painting is needed.
Then compare with the old fight screen: trump coins, counters, tokens, flyers.

## The test page and its decks
`fights.html` (serve the repo folder, open /tooling/table/fights.html) goes straight into any table fight. Each hero has a menu for the deck. It is built by the Sandbox's "Build me a deck" (`adBuild` in `patch_autodeck.py`): 15 cards and 10 upgrade points. "A strong deck" (the default) picks one of the hero's first three styles in `DK`, never the same twice running; "My own words" takes the same descriptions as the Sandbox; "Random draft" is the old way.
Bot win rates over all 11 foes of each hero, 8 fights each (29 Dec 2026): random draft 25% Odysseus, 22% Odin, 15% Wukong. Built: Offerings 98, Card draw 89, Aggressive 77 (Odysseus); Valhalla 93, Aggressive 68, Defensive 63 (Odin); Peaches and tricks 89, Aggressive 73, Staff 72 (Wukong). All fights start as the second fight of a run, guardians too.

## Flyers
`note()` asks the rules whether a card on the field is flying (also when it was only lent it), and `rest()` then lets it lie `LIFT.up` above the table (`LIFT.tap` when tapped). `drift()` moves it about that place, only the shadow stays on the cloth; under the pointer it stands still. With "less motion" on, it is lifted but does not drift. What it wears moves with it.
- **The ledger** (28 Dec 2026): a papyrus lying in the table's own plane (`.led` in `.plane`, `art/game/table/ledger.webp`). `record(P,S)` writes one short line per deed from the difference between two snapshots; `say()` puts what you are asked to do under them (`.ask`, its links are the game's own `data-b` buttons). Pointed at, it is held up (`lift(1)`) and shows the whole fight; it stays down while it holds a link.
- **Never covered** (28 Dec 2026): the loading screen can't open over a fight (`ldLive()` in `loading.js`, checked inside `ldShow`). `fight()` fetches every card both sides can bring, with those only other cards call up (`ldKin`), and the table waits for them (4 s at most) before dealing.
- **Odin** (28 Dec 2026): `KIT` says what lies on the table for each hero, `h` in `FOES` whose table a foe belongs to (none = Odysseus). Odin has a raven / serpent turn stone, a raven hub on the first-turn wheel, a rune stave that burns with his Rage (`rage()`, one rune a point, plate = the number, `STV` = how far each rune reaches) and a knife that is his Blood price button (`data-b="bp"`). First foe: Fenrir's Brood. In `loading.js` add a foe to `TB` and to `TBH`.
- **The opponent's hand** lies in the middle of the far edge (`HE`, x around 0; 28 Dec 2026, Ben). So every new painting keeps the middle of that edge free: no hand, claw or mouth between 1160 and 1400 px. When the opponent is beaten his cards fade, so nothing hides the fallen face.
- **Odin's eleven** are all in `FOES` (`h:'odin'`) and `TBO` in `loading.js`.
- **Sun Wukong** (28 Dec 2026): monkey / demon turn stone, monkey hub on the wheel, his iron staff (`chain()`: one golden ring per point of Momentum, three = Flow, the plate shows the number) and three seals (Strike, Trick, Leap; the type played last glows). His eleven foes are all in `FOES` (`h:'wukong'`) and `TBW` in `loading.js`. Red Boy is a child: he is never shown hurt (he coughs smoke; beaten = tamed by the five golden hoops, as in the book). The Buddha is always shown with respect (beaten = he bows, dawn breaks).

## After the win: prestige (28 Dec 2026)
`spoils.js` is put into `TFT` by `patch_table.py` (at `/*SPOILS*/`). When the foe is down and the phase is `kleos`, `go()` calls `spoils(S)` instead of leaving: his cards burn away, the hand goes back to the library, the survivors come to the middle and their upgrades lie before them on strips of papyrus (`slip.webp`). The strips are the game's own `data-k` buttons, "Continue" and the bell are `data-b="next"`; `spNext()` darkens the table before the map or the reward draft. The guardians' victory page and a defeat keep their own screens.
The horn and the bell cast their shadows from `shades()`, apart from the things themselves, so the glow of a usable one does not wash them out.

## The last page of a journey (28 Dec 2026)
`ends.js` goes into `TFT` right after `spoils.js`. When a guardian of Act I is beaten (phase `victory`) or the hero falls (phase `lost`), the table stays instead of the old full pages: "Victory" or "Fallen" is woven into the cloth, the hero's trophy (`win_<hero>.webp`) or his broken things (`lost_<hero>.webp`) drop on to it, and the choices lie on papyrus strips with `data-fin` = `a2` (Continue to Act II, also the bell), `new`, `rep`. `endOk()` says when this applies; Act II, Act III, Thoth, the sandbox, duels, the tutorial and upright phones keep `#vico` and `#fxlost`. A run closed on its victory opens on the table again (`reopen`). `ldLive()` in `loading.js` counts both phases as live at the table, so no loading screen covers them. The six pictures are shared by all fights of a hero, so a new foe needs nothing for this.


## Duels (29 Dec 2026)
Hot-seat and online duels are played at the table too (`duel.js`, put into `TFT` after `ends.js`), for every hero and opponent deck. Phones keep the old screen.
- One table for all: `duel/bg.webp`, Troy at dusk with nobody across from you (put together from the paintings of Hector and the Cicones). No moods.
- Each hero keeps their own things (Odin's stave and knife, Wukong's staff and seals). Thoth's Ink and what the other player has gathered stand in words (`.rsc`).
- **Hot-seat**: the pass page comes between turns. `handoff()` keeps how things stood from the new seat, `lay()` puts it back at once, `step()` plays what is new. The ledger goes on across hand-offs and names Player 1 and Player 2.
- **Online**: every screen follows its own view; `hold()` skips the moments when the host's game stands in the guest's seat. `G.tfe` tells both screens about spells and offerings.
- The other hand lies there as numbered places (`slot`), never as real cards. `seat()` lets a played card come out of it.
