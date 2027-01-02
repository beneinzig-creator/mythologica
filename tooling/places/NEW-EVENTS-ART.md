# Five new map events: art brief (Ben approved them for art on 2027-01-02)

Code: branch `events/six-new`, PR #263, worktree `.worktrees/rings`; rules in `tooling/patch_events3.py`, screens are plain for now (`ut104_events3.js` tests them).
**Four Winds** was added the same day, after Ben approved its redesign. Not in this brief: **Oath Stone** (put off).
The rules are approved. The numbers on the star cards will still change, so leave numbers out of the pictures, as always.

## 1. Card pictures (15). Show Ben these first
The cards belong to the events, not to a hero: one picture each, no per-hero versions. None exist yet, they show an emoji.

**Fallen Star, 3 Legendaries.** One family: metal and light from the same fallen star.
- `stblade` **Starforged Blade** (item; +4/+3 and Flying to whoever wears it). A sword hammered from star metal, still lit from inside. Lore: "The smith had one night before the metal cooled for good. He never made anything else worth keeping."
- `stchild` **Child of the Star** (4/4, Ward, enters: draw 2). A being born of the star, standing barefoot in or beside its crater. It does NOT have Flying: feet on the ground, no wings. "It walked out of the crater barefoot and asked what the ground was called."
- `stheart` **Heart of the Star** (modifier; burns everyone opposing each turn). The glowing core, far too hot to come near. "It has been falling for longer than there have been eyes to see it, and it is still hot."

**Loyal Companion, 12 animals**, three per hero, in that hero's card style. They should look like they belong to somebody: loyal, alert, looking at you or ready to go. None of them has Flying.
| id | name | what it is |
|---|---|---|
| `cpodyf` | Xanthos, the Talking Horse | 3/2 Bulldoze. The immortal horse of Achilles: wild, powerful, mid-charge |
| `cpodys` | Argos | 1/5. Odysseus's old dog, worn and grey, who never stopped waiting. Won't budge |
| `cpodyc` | Athena's Little Owl | 1/2, draws a card. A small owl, **perched**, wise eyes |
| `cpodinf` | Geri | 3/2 Bulldoze. One of Odin's two wolves |
| `cpodins` | Saehrimnir the Boar | 1/5. The boar eaten in Valhalla every night and alive again every morning; big, calm, unbothered |
| `cpodinc` | Ratatoskr the Squirrel | 1/2, draws a card. The gossip of Yggdrasil, caught mid-message |
| `cpwukongf` | Mountain Leopard | 3/2 Bulldoze. From Flower Fruit Mountain, bows to the Monkey King |
| `cpwukongs` | White Dragon Horse | 1/5. The dragon prince in the shape of a white horse; a hint of scales. Steady, patient |
| `cpwukongc` | The Little Monkey | 1/2, draws a card. Small, quick, clever. Must look different from the monkeys already in his deck |
| `cpthothf` | The Great Cat of Heliopolis | 3/2 Bulldoze. The sun's cat who fights the serpent |
| `cpthoths` | Sacred Hippo | 1/5. Taweret's animal: huge, protective |
| `cpthothc` | The Sacred Baboon | 1/2, draws a card. Hands raised to the sunrise. Must look different from Baboon of the Dawn |

## 2. The places (painted screen and map model), per land, like the other events
| event (key) | Odysseus | Odin | Wukong |
|---|---|---|---|
| Fallen Star (`star`), very rare, outer ring | Phaethon's Fall: a smoking crater, a piece of the sun chariot | A Spark from Muspelheim in snow | A Star of the Northern Dipper lying in a field |
| Feast of the Gods (`feast`), very rare, middle | The Table of Olympus | The Benches of Valhalla | The Queen Mother's Peach Banquet |
| River of Forgetting (`river`), very rare, inner | The River Lethe | The Heron of Forgetfulness over a dark pool | Old Lady Meng's Soup: her stall by the bridge |
| Loyal Companion (`comp`), rare, inner | The Swineherd's Yard (Eumaeus), three animals waiting | The Beasts of the Hall, outside Valhalla's gate | The Beasts of Flower Fruit Mountain |
| Four Winds (`winds`), uncommon, outer ring | The Bag of Aeolus: a great leather bag, silver cord, straining | The Four Dwarves who hold up the corners of the sky | The Wind Grandmother, sitting on her sack |

What a screen has to carry:
- **star**: three wishes (Power, Mastery, Life). Power opens a choice of the 3 Legendaries, with Back. It has to feel like the best thing you can find on the map.
- **feast**: three gifts to pick from the table: bread, wine, honey (warm, generous; the same three things everywhere, Wukong's can look Chinese).
- **river**: one action, Drink, then the whole deck to choose from (any number, toggled, confirm); chosen cards could sink or wash away.
- **comp**: pick one of three animals. When you already have one, only that one is there and it gets +1/+1, so each animal should be able to stand alone.
- **winds**: two steps. First a direction (East, South, West, North), then one of its two winds, with Back. Each wind could show what it does in the air itself (ice, heat, leaves, souls). It blows for BOTH sides in every fight of this land, so it is a wager, not a gift.
  - West: The Racing Wind (all army members have Charge), The Battering Wind (Bulldoze)
  - North: The Wind of Ice (Resilient), The Biting Wind (Venomous)
  - South: The Warm Wind (Draining), The Harvest Wind (both sides draw 1 extra card each turn)
  - East: The Morning Wind (Steadfast), The Wind of Souls (when an army member dies, its side draws a card)
  - No cards. Eight small emblems, one per wind, the same in every land, would be useful: the chosen wind's emblem replaces the emoji sign shown on the map and in fights (`e3Chips`).
Thoth and Act III have no painted places yet, so skip them, except for Thoth's three animal cards.

## Order
1. The 15 card pictures; Ben picks. 2. One place, all the way (suggest the Fallen Star for Odysseus), for Ben's look. 3. The rest.
No clue in a picture may give away an outcome. Until a place is painted, its plain screen and name plate stay, so everything can land bit by bit.
