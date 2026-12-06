# Opponents that need Ben's individual tuning (running list)

Started 2026-12-06 from the AI playtests and bot sims. Add to it as new data comes in, and strike an entry once Ben has tuned it.

## 1. The AI stalls (sims: 100 bot runs, 12,500 enemy turns)
"Idle" means the enemy played nothing and didn't attack. Enemies get 2 mana a turn (bosses get their own amount).

**Stuck on 3+ cost cards** (holds only cards it can't afford, so plays nothing):

| Opponent | Turns stuck | Cards it gets stuck holding |
|---|---|---|
| Polyphemus | 27% | Boulder Hurl (3), Cave Dweller (3), Cyclops Brute (3), Polyphemus (4) |
| The Bull Demon King (boss) | 24% | Buffalo Captain (3), Horned Vanguard (4), the Bull Demon King (5) |
| Set, Lord of the Red Desert (boss) | 24% | Storm of the Desert (3), Sandstorm (3), Set (5) |
| Cattle of the Sun (elite) | 14% | Sun-Scorch (3), Bull of Helios (3), Helios (4) |
| Apophis (boss) | 13% | Chaos Coil (3), Apophis (5) |

**Holds cards it could play but doesn't:** Loki's Court (Skin-Changer, Barbed Words), the Phaeacians (Scherian Guard, King Alcinous), the Sirens (Siren of Anthemoessa, Lyre of the Deep) and Charybdis (hand of 7). These are partly mana and partly the AI rejecting a card that has no good target.

**Idle because its army is full (fine):** Hrungnir, Beelzebub, Abaddon, the White Bone Spirit and the Six-Eared Macaque. Hrungnir's deck has no answer to flyers, so a single flyer can win the Holmgang.

**Rarely attacks:** Muspelheim (attacks on 23% of turns, though it's meant to race), the Shades of Hades (16%), the Bull Demon King (15%), the Buddha's Palm (18%) and the Great Sphinx (19%).

**Possible fixes (Ben's pick):**
- **A. Enemies bank 1 unspent mana** into the next turn. It's general and only matters on turns the AI couldn't spend, so a stuck 3-drop comes down every other turn. This is the smallest change.
- **B. Per opponent:** drop the 3-cost cards they get stuck on to 2, or swap one or two of them for 2-drops.
- **C. Enemy mana goes to 3 from turn 4.** This fixes every stall, but it makes every fight harder, so the curve would need retuning.

## 2. Balance flags
| Opponent | Problem | Source |
|---|---|---|
| Cattle of the Sun (elite) | Three flyers behind 0/8 cows nearly shut out decks without flyers; shrunken flyers get offered for mana; the sacrilege rule rarely matters. | P4 |
| The Jotnar | Resilient Hill Giants plus stacking Rime-Witch −1/−0 wall off a wide army. | P3 |
| Fenrir's Brood | A wall of wolves in defense form. It now starts at 8 life (the floor), not 2. | P2 |
| Princess Iron Fan (elite) | Act II: Odin wins 20%, Thoth 29%. | curve sims |
| Fáfnir (elite) | Act I 40%, and Odysseus 27% in Act II. | curve sims |
| The Great Sphinx (elite) | Act II: Odin 33%, but Odysseus and Wukong 83–89%. | curve sims |
| Act III elites | Thoth wins 25%. | curve sims |
| Bosses | See the boss pass (memory: boss-curve-pass-2026-12). | |

## 3. Low printed life (the new floor lifts these)
Floors: 8 life in Act I, 12 in Acts II and III. Printed life: Fenrir's Brood 6, the Jotnar 8, the Cicones 9, the Heavenly Host 9, Polyphemus 11, the Spider Cave 11, Lilith 7 (Act III elite).
