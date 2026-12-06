# AI playtest findings: running log

Every finding from the AI playtesters, with its status. Add new findings at the top of their section. Statuses:
- **Fixed:** changed in the game (PR noted).
- **Not a bug:** works as intended; the note says why.
- **Open:** needs Ben's decision or more work.
- **Harness:** the playtester's view was wrong, not the game.

## Pilot 1: Odin, 2026-12-06 (won Act I fights 1–4; interrupted at the Act I boss)
Raw notes: `pilot1_odin_notes.md`.

| # | Finding | Status |
|---|---|---|
| 1 | Cost cuts stack: Skull-Cleaver went to 1 mana (a 6/5 Bulldoze) after the fight-1 "costs 1 less" upgrade plus the altar's. | **Fixed** (PR "Playtest 1"): no card can cost more than 1 below its printed cost, from any source (upgrades, discounts, effects). Free casts stay free. "Costs 1 less" is offered only once per card. Test: ut69. |
| 2 | Act I too easy with Skull-Cleaver: fights ended on turns 3–4, before opponents' themes came online. | **Open:** recheck after fix 1. Skull-Cleaver (3 mana 5/5 Battle-rage) may still be strong. |
| 3 | Battle-rage, Carve and Rally never explained. | **Not a bug:** all three are in the hover box. The text harness couldn't hover. Phalanx was the only keyword missing from the hover; **fixed**. |
| 4 | Nothing says life carries over between fights. | **Open:** suggest one line in Odin's intro or the first map screen. |
| 5 | Couldn't find how to offer army members (💀). | **Harness:** the offer and stance buttons sit on top of each card, and the harness hid them. **Fixed** in the harness. |
| 6 | Loki's Toll didn't raise Blood Oath's cost. | **Not a bug:** it did (Blood Oath showed 2 mana on turn 2). It only taxes the first spell each turn, so a later spell in that turn costs normal. |
| 7 | Blood Oath "dropped to 1 mana with no upgrade". | **Not a bug:** Blood Oath's printed cost is 1. It showed 2 earlier because Loki's Toll taxed it. |
| 8 | Sly Imp's swap had no visible effect and picked a 3-power unit over a 4-power one. | **Not a bug:** swapping a 5/5 changes nothing. "Strongest" means most valuable (power, health and keywords), not highest power. **Open:** consider defining "strongest" in the hover. |
| 9 | Skull-Cleaver shows 3 mana on the board but 2 in hand. | **Harness:** the board showed printed cost. The harness now says "printed cost". |
| 10 | Hrungnir's Holmgang doesn't say what happens after turn 8. | **Fixed:** "After your 8th turn the duel ends: both sides go back to a full army of 5 and may attack and block with any number." |
| 11 | Home screen says "Continue run: fight 5 of 4" at the boss. | **Fixed:** says "Continue run: the guardian". |
| 12 | The crafting table's draft is titled "Spoils of victory". | **Fixed:** "Crafting table: draft a card". |
| 13 | "One True God" altar wording feels odd in Norse Act I. | **Open (lore):** intentional tie to Act III's War in Heaven; Ben's call. |
| 14 | Leaving mid-boss and continuing restarts the fight (save-scumming possible). | **Open (design):** intended ("a fight in progress restarts when you continue"). Ben's call whether to resume mid-fight. |
| 15 | Altar duplicate list doesn't show rarity (rares cost 2 AP); upgrade list doesn't preview options. | **Open:** check visually; may be visible in the real UI. |
| 16 | Base mana stays at 2, so 3- and 4-drops need Blood price or offering. | **Not a bug:** by design. Finding 5 made offering look missing. |
| 17 | Blood price → Wounded → Battle-rage is the most fun part of Odin. | Positive. Keep. |
| 18 | Run replaced by an Odysseus run mid-boss. | **Harness:** another session's recorder used the same Chrome debug port (9333). The harness now uses 9411+. |
| — | Found while checking: Circe's rule text still said "costs 3 or more … costs 1 less" after PR #140 changed it. | **Fixed:** text now matches (2 or more, returns at full cost). |
