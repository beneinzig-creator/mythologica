# The Jotnar, Dec 25 2026 (Odysseus, Odin, Wukong; ~480 regular fights of Acts I-II each; about +/-4)

| Version | Player wins | Act I | Act II |
|---|---|---|---|
| Live deck | 75% | 83 | 67 |
| Cards swapped (2 Avalanche out; Ice Spear, Frost Giant in), old AI | 70% | 76 | 64 |
| AI rushes Frost Giants, offers spare witches freely | 77% | 82 | 71 |
| AI offers a spare witch only when stuck | 71% | 76 | 67 |
| **Full piloting fixes (kept)** | **70%** | 75 | 65 |
| Same, more aggressive attacks | 71% | 72 | 69 |
| Same, more cautious attacks | 71% | 75 | 68 |

Kept AI by hero: Odysseus 62, Odin 68 (Act I 73), Wukong 80. Attack style is within noise.
Known limit (all opponents): the AI casts only before combat, so space freed by a death in combat isn't refilled until its next turn.
Not tested: winter cap 4.

## With every opponent able to play after combat (patch_aiafter)
| Version | Player wins | Act I | Act II | Ody | Odin | Wukong |
|---|---|---|---|---|---|---|
| Winter cap 3 | 68% | 75 | 61 | 66 | 60 | 79 |
| Winter cap 4 (trial, not in the code) | 65% | 75 | 56 | 55 | 62 | 79 |

Normal runs, all opponents and heroes (~1,120 fights each), before -> after playing post-combat:
regular 59 -> 60, elites 77 -> 60 (~134 each), bosses 71 -> 62 (224 each); elites + bosses 73 -> 61 (clear of noise).

## Avalanche hits the whole opposing army (after-combat AI, winter cap 3, ~490 fights each)
| Avalanches | Player wins | Act I | Act II | Ody | Odin | Wukong | Casts per fight |
|---|---|---|---|---|---|---|---|
| 0 | 68% | 75 | 61 | 66 | 60 | 79 | - |
| 1 | 67% | 74 | 60 | 65 | 61 | 74 | 0.22 |
| 2 | 65% | 73 | 58 | 60 | 55 | 81 | 0.40 |
| **2, with 1 Ice Spear instead of 2 (in the code)** | 60% | 67 | 53 | 52 | 61 | 68 | 0.44 |

In fights where it was cast the player won 49% (partly because it comes out in longer fights).
