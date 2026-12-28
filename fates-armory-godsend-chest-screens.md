# The Fates, the Armory, the Godsend and the Small Chest: screen briefs

**Odysseus first (Ben).** Odin and Sun Wukong follow once he likes these; their settings are at the end so nothing has to be redone. Thoth and Act III come later.

Same family as the Oracle, the den, the treasure, the gravesite, the Library and the Occultist: a place you walk into, real objects you click, real cards. What Ben decided is marked **(Ben)**. Everything else is my suggestion and open to better ideas.

All four are free. The game now says **"actions"**, never "action points" **(Ben)**.

Rules: `tooling/patch_events2.py` in `.worktrees/bigmap` (feat/big-map), being built now and not committed.

---

## 1. The Fates (node type `fates`)

**What it does (Ben):** changes your chance to go first. Every fight now opens with a wheel: 70% you, 30% the opponent, and whoever goes second gets an extra card. Choose ONE thread:

| Key | Choice | Effect |
|---|---|---|
| `tight` | Pull it tight | You are certain to go first in your next 2 fights |
| `weave` | Weave it in | +10% for the rest of the run (70% becomes 80%) |
| `sell` | Sell it | -20% for the rest of the act. Choose 1 of 3 Rares now |

**Setting for Odysseus:** the three Fates at their work in a dark cave. Clotho spins, Lachesis measures, Atropos holds the shears. One of the threads is yours.

**Moments to stage**
1. **Arrival.** They don't look up. The thread runs through all three pairs of hands.
2. **The choice.** Three places on one thread, or three threads. The current chance has to be readable as a live number (never painted in).
3. **The result.** Tight: the thread goes taut and rings. Weave: a gold strand is worked in. Sell: the shears close, and a length of your thread stays with them.
4. **After selling:** three real cards to choose from.
5. **Used up.** They go on spinning as if you were never there.

---

## 2. The Armory (node type `armory`)

**What it does:** you see 3 items and choose one. Then you choose an army member from your deck, who always enters play already wearing it. No mana for the item, none to equip. If the wearer leaves play, the item goes too, and comes back when the wearer is played again.

**Setting for Odysseus:** The Forge of Hephaestus. Fire, bronze, the lame smith at the anvil, his golden helpers in the shadows, finished arms on the wall.

**Moments to stage**
1. **Arrival.** Heat and noise; three pieces lie finished and waiting.
2. **The three items.** Seen as real objects first, each with its card readable.
3. **Who wears it?** Your army members to pick from.
4. **The fitting.** The beat to remember: the item is hammered onto that card and stays there.
5. **Used up.** The forge has gone dark, the other two pieces are gone.

**Cards that need art (6).** Mythic, made by a god, better than the old finds from the treasure. Numbers may still move, so never paint one in.

| Id | Card | The wearer gets |
|---|---|---|
| `arsand` | Winged Sandals | +1/+1 and Charge |
| `arshld` | Tower Shield | +0/+4 and Ward |
| `arplat` | Bronze Breastplate | +2/+3 |
| `arspr` | Long Spear | +3/+1 |
| `arblad` | Thirsty Blade | +2/+1 and Draining |
| `arveno` | Hydra's Fang | +1/+1 and Venomous |

---

## 3. The Godsend (node type `godsend`)

The name is **Godsend (Ben)**.

**What it does:** choose 1 of 3 very strong cards. Each costs 0 and leaves your deck for good once it is played.

**Setting for Odysseus:** Hermes on the road. He met Odysseus on the path to Circe and put a plant in his hand. Young traveller, winged sandals, staff, no hurry, amused.

**Moments to stage**
1. **Arrival.** An ordinary road, and someone who wasn't there a moment ago.
2. **The three gifts.** Held out or laid on a cloak. They should feel alive and brief: things that won't last.
3. **Taking one.** It glows as it joins your deck.
4. **He is gone.** Only footprints, or a feather.

**In a fight:** a small effect when one is played would help: the card burns up in gold light instead of going to the graveyard.

**Cards that need art (6).** Gold light, a god's hand in it, clearly not an ordinary card. They need to suit every hero, so no named god.

| Id | Card | Text |
|---|---|---|
| `dvbolt` | Thunderbolt | Destroy target opposing army member. |
| `dvamb` | Ambrosia | Heal 12 life. |
| `dvins` | Divine Insight | Draw 4 cards. |
| `dvfury` | Divine Fury | Your army members get +3/+3 this turn. |
| `dvwave` | The Great Wave | Return all opposing army members to their owner's hand. |
| `dvhorn` | Horn of Plenty | Gain 3 mana. Draw 2 cards. |

---

## 4. The Small Chest (a bonus, not a place)

**What it does:** a small extra that never takes up a spot on the map **(Ben)**. 0 to 2 lie on each map, beside ordinary stops. Reach that stop and the chest opens. One random thing inside: 1 action, 5 life, an Uncommon card, an upgrade for a random card, or now and then a Rare. Cards can be left behind.

**Needed**
- A small chest for the 3D map that sits beside a stop without hiding it. Small and modest: it must not promise as much as Buried Treasure.
- A very short opening, about a second: the lid, then what is inside. No full scene and no arrival. The same chest can serve every hero.

---

## Later: Odin and Wukong

| Place | Odin | Sun Wukong |
|---|---|---|
| Fates | The Norns at the well under Yggdrasil | The Book of Life and Death, from which he struck his own name |
| Armory | The forge of the dwarves Brokk and Sindri | The Armory of Aolai, which he emptied to arm his monkeys |
| Godsend | Idunn and her apples | Guanyin, who gave him three hairs that would save his life |

**Painting rules:** no text or numbers in any picture, no nudity, no gore. Keep the Fates apart from the Oracle (no smoke, no tripod) and from Medea (no herbs, no cauldron). Keep the forge apart from the crafting table: grander, a god's workshop.
