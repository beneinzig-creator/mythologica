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

**Done (2026-12-07, Ben: fix the opponents' builds, not the core rules; no banked mana):** the nine stalling opponents' 3-drops now cost 2 and are a point smaller: Cyclops Brute 3/4, Cave Dweller 3/4, Buffalo Captain 3/4, Storm of the Desert 2/3, Lampetia 2/3, Chaos Coil 2/4, Skin-Changer, Scherian Guard 2/3, Siren of Anthemoessa 3/3 (in `tooling/patch_aiplay1.py`). Recheck their win rates and idle turns after each tuning pass.

## 2. Balance flags
| Opponent | Problem | Source |
|---|---|---|
| Cattle of the Sun (elite) | Three flyers behind 0/8 cows nearly shut out decks without flyers; shrunken flyers get offered for mana; the sacrilege rule rarely matters. | P4 |
| The Jotnar | Resilient Hill Giants plus stacking Rime-Witch −1/−0 wall off a wide army. | P3 |
| Fenrir's Brood | A wall of wolves in defense form. It now starts at 6 life (the floor), not 2. | P2 |
| Princess Iron Fan (elite) | Act II: Odin wins 20%, Thoth 29%. | curve sims |
| Fáfnir (elite) | Act I 40%, and Odysseus 27% in Act II. | curve sims |
| The Great Sphinx (elite) | Act II: Odin 33%, but Odysseus and Wukong 83–89%. | curve sims |
| Act III elites | Thoth wins 25%. | curve sims |
| Bosses | See the boss pass (memory: boss-curve-pass-2026-12). | |

## 2b. Sandbox batches 1–2 (fight 3, 4 heroes; details in `playtest/FINDINGS.md` S1–S8)
| Opponent | Record | Needs |
|---|---|---|
| Fenrir's Brood | 3–4, 1 stall | Fenrir (5 mana) never arrives despite the hint; pack snowballs to 10+ power; AI holds then alpha-strikes. |
| The Jotnar | 3–4, 1 stall | Swingy by deck: burst wins, board decks never damage it. Rime-Witch flood; Ice Spear; no winter counter. |
| The Dwarven Forge | 4–3 | Item theme never shows (AI plays no items); Smith/Anvil/Forge-Fire stack too high in long fights; hoards vs fast decks. |
| Muspelheim | 5–3 | Scorched Earth unanswerable and its text is confusing; Flame Raider (2-mana 4/3 Charge) strong; self-burn theme missing. |
| Hel's Legion | 4–3 | Draining heals past max life (likely bug); Grasp of the Grave + lasting damage; nail payoff never lands. |
| Loki's Court | 7–1 | Still passive after the re-cost (hoards cards, rarely attacks); needs pressure or a finisher. |

## 3. Low printed life (the new floor lifts these)
Floors: 6 life in Act I, 12 in Acts II and III. Printed life: Fenrir's Brood 6, the Jotnar 8, the Cicones 9, the Heavenly Host 9, Polyphemus 11, the Spider Cave 11, Lilith 7 (Act III elite).
