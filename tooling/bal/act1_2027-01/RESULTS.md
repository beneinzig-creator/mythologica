# Act I: the twenty fights reworked on 2027-01-02
Wukong's eleven, and the elites and guardians of Odysseus (5) and Odin (4). Hero win rates with the improved bot (BOT=2, whole Act I journeys). Every fight against an opponent counts, in any batch (`pool.py`).

| Hero | Opponent | Before | Now | Fights | Turns |
|---|---|---|---|---|---|
| wukong | The Spider Cave | 69% | 45% | 107 | 6.4 |
| wukong | The Gold and Silver Horn Kings | 79% | 43% | 116 | 7.4 |
| wukong | The Heavenly Host | 71% | 52% | 328 | 5.8 |
| wukong | Red Boy | 78% | 56% | 340 | 5.0 |
| wukong | The White Bone Spirit | 73% | 55% | 363 | 8.1 |
| wukong | The Yellow Wind Ridge | 83% | 58% | 129 | 4.6 |
| wukong | Erlang Shen, the Three-Eyed | 34% | 61% | 467 | 7.8 |
| wukong | Princess Iron Fan | 79% | 59% | 483 | 5.4 |
| wukong | The Six-Eared Macaque | 85% | 45% | 296 | 5.7 |
| wukong | The Bull Demon King | 27% | 55% | 291 | 6.7 |
| wukong | The Buddha's Palm | 84% | 54% | 289 | 8.5 |
| ody | Circe, Witch of Aeaea | 77% | 50% | 422 | 7.7 |
| ody | Cattle of the Sun | 76% | 53% | 469 | 7.4 |
| ody | Hector, Tamer of Horses | 82% | 59% | 142 | 8.5 |
| ody | Scylla | 72% | 46% | 142 | 6.9 |
| ody | Charybdis | 87% | 48% | 168 | 8.2 |
| odin | The Norns | 68% | 48% | 191 | 6.7 |
| odin | Fáfnir, the Hoard-Dragon | 56% | 44% | 175 | 7.3 |
| odin | The Wild Hunt | 55% | 53% | 152 | 6.3 |
| odin | Hrungnir, the Stone-Hearted | 91% | 60% | 149 | 9.1 |

## Real bugs found on the way
- **The Bull's rage never built up.** It shared a field with Odin's Rage, which is rewritten every turn. It has its own counter now (`brage`).
- **Erlang's eye gave him a hidden +1/+1 per spell** that no card mentioned. Removed.
- **Charybdis struck every fourth turn**, the card says every third. Now every third.
- **The Wild Hunt dealt 3 extra to the Quarry**, the card says 2. Now 2.
- **Circe's cup** said cost 3 or more, the code used 2. The text now says 2.
- **The Three-Sacrifice Gale was almost never playable**: it only hurt blinded army members, who were usually cured by then. It now deals 1 damage to everyone and 2 to the blinded.

## Decisions to check with Ben
- Red Boy, the Heavenly Host, the Spider Cave and the Macaque had 9 to 12 life from their old decks and died before their new cards mattered. They now have 12 to 15. Rule changes came first; three rule variants for the Macaque (`var.sh`) moved his number by less than this did.
- White Bone went from 23 to 20 life because her fights dragged.

## Commands
`round.sh <html> <out>` all twenty · `pool.py <out>` win rates (firmer than `all.py`, which reads only the focused fights) · `cards.py <out> <name>` what the AI plays · `trace.sh` one fight turn by turn · `var.sh` rule variants · `page.js <html> <out> page.html` review page.
