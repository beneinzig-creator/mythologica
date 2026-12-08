# AI playtest findings: running log

Every finding from the AI playtesters, with its status. Add new findings at the top of their section. Statuses:
- **Fixed:** changed in the game (PR noted).
- **Not a bug:** works as intended; the note says why.
- **Open:** needs Ben's decision or more work.
- **Harness:** the playtester's view was wrong, not the game.

## Sandbox batch 2: Dwarven Forge, Muspelheim, Hel's Legion at fight 3, 2026-12-07
Same setup as batch 1 (four heroes, 2 fights each). Raw notes: `runs/sbx/<opponent>/<hero>/notes.md`.

| Opponent | Odysseus | Odin | Wukong | Thoth | Total |
|---|---|---|---|---|---|
| The Dwarven Forge | 0–2 | 2–0 | 2–0 | 0–1, 1 unfinished (losing) | 4–3 |
| Muspelheim | 1–1 | 1–1 | 2–0 | 1–1 | 5–3 |
| Hel's Legion | 0–1, 1 stall | 2–0 | 2–0 | 0–2 | 4–3 |

**Pattern across both batches (6 opponents):** Odin and Wukong won 19 of 22 fights; Odysseus (phalanx) and Thoth (scribes) won 6 of 22. The slow decks run out of cards by turns 7–9, can't close, and lose to the AI's hold-then-alpha-strike. This may be as much the Sandbox-built decks as the opponents.

| # | Finding | Seen by | Status |
|---|---|---|---|
| S13 | Hel's Legion's life went above its max (31/12, 25/12, 16/12) from Draining. Enemy healing is meant to cap at max (`healCapX`), so Draining likely bypasses it. | Odysseus, Thoth, Odin | **Open (likely bug).** |
| S14 | Grasp of the Grave ("destroy an army member that has damage on it") plus damage that stays makes any block a free kill. | Odysseus, Thoth | **Open (tuning).** |
| S15 | Hel's Legion: the Naglfar nail count only shows in the log, reached 3–7 of 8, never paid off. Corpse-Cold's "your army members" reads as the player's. Mostly the enemy's own deaths add nails. | 4 of 4 | **Open (text/readability).** |
| S16 | Dwarven Forge's theme is missing for fast decks: the AI played no items, so Forge-Fire, Crossbowman and Smith never fired; intro says "arms their whole army" but the trump buffs only the strongest. Against slow decks the Smith/Anvil/Forge-Fire stack reaches 7–8 power. | 4 of 4 | **Open (tuning + text).** |
| S17 | Muspelheim's Scorched Earth reads "they lose 1 life" (meaning the player), can't be removed (Ward), and costs 8–10 life in long fights. The intro's "burn themselves and the bridge" never shows. Flame Raider (2 mana 4/3 Charge) is the main threat. | 4 of 4 | **Open (text + tuning).** |
| S18 | Trump runes have Ward but Ward isn't explained where players look; "Opening trump Ward. Whenever you play…" runs the keyword into the rule text. | 4 | **Open (text).** |
| S19 | The Dwarven Forge and Hel's Legion held 3–6 cards and "held position" against Odin and Wukong. Same hoarding as Loki's Court (S4). | 4 | **Open (AI, see enemy_tuning).** |
| S20 | Gatekeeper of Mycenae can only defend, but its card text doesn't say so ("Sentinels can only defend" only appears when you try). | Odysseus ×2 | **Open (text).** |
| S21 | Range blocking flyers and stance changing toughness (Ember Sprite 2/3 → 2/1) were unexplained. Blood price button shows a number but not the life it costs. | 3 | **Open (teach).** |
| — | Not bugs: "as fight 1234 of 4" is the fight picker's four buttons flattened by the text harness; Blood price rising 2→3→4 is by design. | — | **Harness / by design.** |

## Sandbox batch 1: Odin's opponents at fight 3, 2026-12-07
Four players per opponent (Odysseus, Odin, Wukong, Thoth; Sandbox decks with fight-3 action points), 2 fights each. Raw notes: `runs/sbx/<opponent>/<hero>/notes.md` (not committed). A usage-limit pause killed the servers mid-batch; 8 players resumed on fresh fights.

| Opponent | Odysseus | Odin | Wukong | Thoth | Total |
|---|---|---|---|---|---|
| The Jotnar | 0–1, 1 stall | 1–1 | 2–0 | 0–2 | 3–4, 1 stall |
| Fenrir's Brood | 0–1, 1 stall | 1–1 | 1–1 | 1–1 | 3–4, 1 stall |
| Loki's Court | 1–1 | 2–0 | 2–0 | 2–0 | 7–1 |

| # | Finding | Seen by | Status |
|---|---|---|---|
| S1 | Fenrir, the Unbound costs 5 but the enemy has 2 mana, so he almost never comes out, yet the Brood's hint says "Fenrir breaks free on their sixth turn". | 3 of 4 (Fenrir) | **Open (tuning):** confirmed in code. The card only "can't attack before your sixth turn"; nothing puts him in play. |
| S2 | Fenrir's Brood snowballs: wolves reach 5–7 power by turn 4 and 10–11 by turn 14 (The Pack Grows + pup-death +1/+0 + Grey Wolf pups). The AI holds, then alpha-strikes with no warning. | 4 of 4 | **Open (tuning).** |
| S3 | The Pack Grows text ("every second turn of yours, starting with the first") is confusing, and the growth isn't logged. | 3 of 4 | **Open (text).** |
| S4 | Loki's Court is still passive after the re-cost: holds 3–6 cards, "holds position", rarely attacks (only the Raven does). Too easy for 3 of 4 decks. | 4 of 4 | **Open (tuning):** the B5 re-cost wasn't enough for this one. |
| S5 | Loki's Toll looked inconsistent. It only taxes spells (not units or items), which players didn't realise, and the hand cost display flickers as runes come and go. | 3 of 4 | **Open (check display).** |
| S6 | Sly Imp swaps undo buffs and kill units mid-combat with no before/after shown. Fun identity, poor readability. | 3 of 4 | **Open (readability).** |
| S7 | The Jotnar swing by deck: burst (Wukong) wins easily and never sees winter matter; board decks (Thoth, Odysseus) never damage it. Rime-Witches flood (3–4 by turn 5) and only die if blocked. Ice Spear snipes the best buffed unit every time. | 4 of 4 | **Open (tuning).** |
| S8 | Rimewall: no visible winter counter; "Your Hill Giants and Ice Spears grow" reads as the player's units; timing ("every second turn") unclear. | 3 of 4 | **Open (text).** |
| S9 | Inscribe (Words of Heka, Sacred Text, Ink of Seshat) sometimes did nothing with no log line; glyphs not always shown on cards. | Thoth ×2 | **Open (check):** may be the glyph cap with no feedback. |
| S10 | Damage stays on units across turns; players expected it to clear. | 3 | **Open (teach):** by design (heals and Hearth mend it), but never stated. |
| S11 | Offer mana per card isn't previewed in text (Sacred Ox +4, Spearman +1). | 2 | **Harness:** the game button shows it (B7); the text harness doesn't. |
| S12 | Not bugs: Staff-Bearer at 1 mana and Obelisk at 2 were Sandbox upgrades ("costs 1 less"); Monkey Sentry "cannot attack yet" vs text needs a check. | — | Sentry **Open (check).** |
| H2 | Harness: action numbers shift after every click (misclicks into End turn/Menu); the post-fight screen dumps the whole deck builder; a mid-fight server death loses the fight. | most | **Open (harness).** |

## Batch 1: four Odin players, 2026-12-06
Raw notes: `runs/odin2–5/notes.md` (not committed).
- **P2, Berserker rush:** lost Act I fight 1 (Fenrir's Brood).
- **P3, Valhalla:** won fight 1, then lost to the Jotnar (they were at 2 life).
- **P4, Runes and Blood price:** won all of Act I and the boss, plus Act II fight 1, then lost to the elite Cattle of the Sun.
- **P5, careful new player:** won all of Act I and the boss, plus 3 Act II fights, then lost to the elite Iron Fan (she was at 1 life).

| # | Finding | Seen by | Status |
|---|---|---|---|
| B1 | Offering doesn't trigger "when it dies" (Housecarl, Shield-Maiden, Fallen Jarl, Einherjar), yet Valhalla cards count offered units as died. | P2–P5 | **Fixed** (PR "AI playtest batch 1"): Ben ruled offering counts as dying, for every card. Cards that already said "dies or is offered" trigger once; Sacred Cattle keep their printed exception. Test: ut70. |
| B2 | Rimewall says winter "at most 2", but a Rime-Witch death logs "winter eases (0 of 3)". | P3, P4 | **Fixed:** the log now says "of 2". |
| B3 | Act I fight 1 Fenrir's Brood has 2 life (printed 6, minus 4 ramp). | P2 | **Fixed:** opponents start at 6 life or more in Act I (Ben, 2026-12-07) and 12 or more in Acts II–III, after all scaling. P2 lost because the Brood walled up in defense form and Housecarl's death damage didn't fire on an offer (now it does). |
| B4 | Act II normal fights trivial (8/15/9 life, dead by turn 2–3), then the map leaves only elites for the 4th win. | P5 | **Partly fixed:** the 12-life floor lifts the weakest Act II opponents (8 and 9 life). Passive AI is the other cause; see `bal/enemy_tuning.md`. Ben: being forced into an elite is fine. |
| B5 | Enemy AI passive: Loki's Court and Polyphemus "hold position" 3+ turns with full hands; Muspelheim's Charge units rarely attack; Hrungnir never appears and just defends after deck-out. | P4, P5 | **Fixed (builds, not rules):** Ben ruled out changing enemy mana (2026-12-07). Sims showed the AI rarely leaves an affordable card unplayed; it's either out of room in its army or stuck holding only 3-cost cards. The 3-drops of the nine stalling opponents now cost 2 and are a point smaller (Cyclops Brute, Cave Dweller, Buffalo Captain, Storm of the Desert, Lampetia, Chaos Coil, Skin-Changer, Scherian Guard, Siren of Anthemoessa). See `bal/enemy_tuning.md`. |
| B6 | Rage decays or resets (8→0, 3→0) with no log line; healing knocks you out of Wounded; Blood price climbs too fast to use after turn 3. | P2–P5 | **Partly fixed:** the log now says when Rage fades and when healing lowers it. Eir the Healer (4) and Skaldic Bard (3) now heal without lowering Rage. Rage no longer resets after one quiet round: it drops by 3 at the end of each of your turns (Ben, 2026-12-07; PR "Rage decay", test ut71; Odin sims about even). The Blood price curve is still open. |
| B7 | Offer mana isn't shown on the button (Thrall +2, Fallen Jarl +3). | P2, P4 | **Fixed:** the button already showed 💀N; it now shows the total (altar included) as a plain number, with the altar's +1, and its tooltip and hover say offering counts as dying. Not checked visually. |
| B8 | Cattle of the Sun: three flyers behind 0/8 cows nearly hard-counter decks without flyers; shrunken flyers get offered for mana; the sacrilege rule never comes up. | P4 | **Open (balance).** |
| B9 | Jotnar: Resilient Hill Giants plus stacking Rime-Witch −1/−0 wall a wide army; 6 life hides the difficulty. | P3 | **Open (balance).** |
| B10 | Valhalla too weak to build around (payoffs mostly "gain 2 life", few offered in drafts). Rush has no way through a wide wall. | P2, P3 | **Open (design).** |
| B11 | Iron Fan "on their first, third, fifth… turn" didn't match turn numbers, and blew away 3-cost units. | P5 | **Fixed (text):** "On her first turn with the fan in play, and every other turn after that… highest printed cost, if that is 4 or more". |
| B12 | Whetstone "deal 4" killed an undamaged 8/5. | P4, P5 | **Fixed:** enemy spells never actually grew, so "(more in later fights)" is gone from all 14 cards. The printed number is the real one. |
| B13 | Blood Oath's +3/+3 wearing off seemed to heal damage (3/1 → 3/4). | P4 | **Fixed, real bug:** when a temporary health boost ended, the game kept the unit's remaining health instead of its damage, so damage taken before the boost was healed. Now damage stays, and ending the boost still can't kill. Test: ut70. |
| B14 | Cobweb keeps an attacker tapped, but the trump text doesn't say so. | P5 | **Fixed, real bug:** Cobweb's old rule ("your strongest attacker doesn't untap") was still running after the silk rework replaced its text. The leftover is removed, so Cobweb does what it says. ut44 updated. |
| B15 | Combat line showed one blocker, but two Wind Spirits died. | P5 | **Harness, fixed:** the COMBAT line now lists the second blocker too. |
| B16 | Rune labels mixed: Ansuz is "rune" in hand but "Modifier" at the altar; Tiwaz is an "item"; Hagalaz is a spell. Confusing with Bragi's "each Rune you control". | P4 | **Fixed:** Rune is now defined in the hover (a card with Carve; "Runes you control" counts your items and modifiers with Carve). |
| B17 | Crafting table says "draft or remove a card" but allowed two actions. | P4 | **Not a bug:** the crafting table gives 2 action points, 1 per draft or removal. |
| B18 | Rules never stated: one combat per turn, only flyers block flyers, tapped enemies can't block, nothing happens at deck-out, life carries over and heals between fights, campfire vanishes after using the crafting table. | P3, P5 | **Partly fixed:** the battle lesson now teaches one combat per turn, flyers, and tapped enemies (can't block, can be targeted). Deck-out, life carry-over and the campfire are still open (#4). |
| B19 | Small text: "Asleep Sleipnir" on the prestige screen; Act I win screen "Ragnarök draws near · in 4 turns"; unfought closed elites marked "[done]"; Resilient shown as 3/0; boss choice screen has no one-line mechanic; "Opportunist" undefined. | P4, P5 | **Partly fixed:** "Asleep" no longer shows on the prestige screen; the clock badge is hidden on end screens; the boss choice screen shows each guardian's trump rule. "[done]" on closed elites and "3/0" were harness labels. Opportunist is already in the hover. |
| B20 | Positive: Blood price → Wounded → Battle-rage, Brynhild + Blood Oath, Tithe of the Slain, Seidr Hex. | P4, P5 | Keep. |
| H | Harness: tip popups swallow the first click on the intro; tip text and intro DETAILS cut off; a phase string read "[object Object]"; once lost a unit's actions after a stance click. | all | **Harness, fixed:** tip popups show their text and are listed first ("TIP POPUP (close it first)"); intro details show up to 1,500 characters; the mode shows a name, not [object Object]; map nodes say [won] or [closed] instead of [done]. Not reproduced: a unit's actions vanishing after a stance click during the enemy's attack. |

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
