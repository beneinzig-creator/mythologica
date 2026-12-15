# Odysseus pass: what changed, and what the sims say (Dec 14 2026)

Only Odysseus's cards change. No names or art change. Every effect is written on its card.
- Code: `tooling/patch_odyflow.py`, run right after patch_heroflow in build.py.
- Bot: `tooling/bot.js`.
- Tests: `ut77_offerbot.js` and `ut78_odyflow.js`. `ut48` and `ut74_heroflow` were updated for the new Close Ranks, Doctrine and Aspis Wall.
- The review this builds on is [ODYSSEUS.md](ODYSSEUS.md).

## Ben's follow-up edits (Dec 14, after the sims below)
Sack of Ismarus and Spear of Ares now cost 1, and Spear of Ares no longer brings a Camp Follower. Close Ranks is back to its original text. Bastion of Sparta now costs 0. The sim numbers below were measured before these edits.

A short re-run checked the four edited cards: about 1,080 fights across the normal, Phalanx and Raider decks. The table shows each card's win rate in fights where it was cast, compared with the overall rate. Odysseus's overall win rate didn't move: 71.0% → 72.5%, within noise.

| card | edit | cast when drawn | win when cast vs overall |
|---|---|---|---|
| Sack of Ismarus | 2 → 1 mana | 93% → 85% | −13 → **0** |
| Spear of Ares | 2 → 1 mana, no Camp Follower | 78% → 71% | −10 → **0** |
| Bastion of Sparta | 1 → 0 mana | 67% → 67% | −10 → **+6** |
| Close Ranks | reverted to the original | 32% → 52% | −6 → **+20** (54 fights; it was +18 before this pass) |

**Power.** Odysseus is strong right now, but his opponents haven't been tuned yet. Ben's call: tune the opponents first, then judge whether Odysseus is too strong.

## The short version
- **Flow is much better for every deck type.** Fights are 1.2 to 2.0 turns shorter, and long fights (11+ turns) dropped from 15–26% to 7–18%. Odysseus plays more cards and makes more offers each turn, and turns where he has an army but doesn't attack fell from about 53% to about 46%.
- **Phalanx is fixed the most in how it plays, but it is still the slowest deck.** The new Phalanx cards now get cast two to five times as often. They turn defense form into attacks, damage and card draw. The Phalanx deck still averages 7.6 turns, with 18% long fights.
- **Odysseus is now much stronger.** He wins about 18 points more, which overshoots the approved difficulty curve. The Raider changes add the most power (about +7 points) and the Offering changes next (about +5). The Phalanx changes add flow but almost no power. Some trims to choose from are at the end.

## How this was measured
- Sim bot BOT=2 plays Acts I–II with the hero-flow card ratings: 36 runs per deck type and about 360 fights per row.
- "Before" is origin/main: the old cards and the old bot. "After" is this branch: the new cards and the new bot.
- Deck types:
  - **Natural** is the bot's normal draft.
  - **Phalanx, Raider and Offering** force the draft toward that archetype, so about 14–17 of the deck's archetype cards are of that kind.
  - Forcing didn't work in the earlier hero-flow sims: the harness never passed it to the bot. It does now.
- Noise is about ±3 points on win rate and about ±0.2 on turns.

| deck | | win | turns per fight | long fights (11+) | cards per turn | offers per turn | face damage per turn | turns with an army but no attack |
|---|---|---|---|---|---|---|---|---|
| Natural | before | 55.8% | 8.12 | 22% | 1.37 | 0.32 | 1.30 | 53% |
| | after | 73.5% | **6.08** | **9%** | **1.68** | **0.51** | **1.75** | **46%** |
| Phalanx | before | 55.2% | 8.87 | 26% | 1.32 | 0.27 | 1.11 | 55% |
| | after | 67.8% | **7.63** | **18%** | **1.57** | 0.41 | **1.42** | **46%** |
| Raider | before | 65.0% | 7.10 | 15% | 1.34 | 0.32 | 1.56 | 47% |
| | after | 71.8% | **6.30** | **8%** | 1.37 | 0.36 | 1.72 | 45% |
| Offering | before | 56.1% | 7.92 | 18% | 1.50 | 0.43 | 1.30 | 57% |
| | after | 71.1% | **5.93** | **7%** | **1.74** | **0.64** | 1.47 | 49% |

**What adds the power.** Each row below is the natural draft with one archetype's changes taken out (about 360 fights each):

| build | win | turns |
|---|---|---|
| all changes | 73.5% | 6.08 |
| without the Raider changes | 66.9% (−6.6) | 6.75 |
| without the Offering changes | 68.9% (−4.6) | 6.89 |
| without the Phalanx changes | 73.0% (−0.5) | 6.86 |

The rest of the gain (about 6 points) comes from the bot now playing the cards properly, and from how the changes combine. Offering for value alone was worth about +2.

## Every card that changed: before → after, and why

### Raiders
In the code, a "Raider" is any army member with **Ruthless**, so the cards now say "army members with Ruthless", and three Raider cards gain Ruthless.

| card | before | after | why |
|---|---|---|---|
| Thessalian Rider | 2/2 Charge | 2/2 **Ruthless**, Charge | Ben: it is a Raider, so it counts for the Raider cards |
| Trojan Sapper | 2/3, destroys an item when it enters | same, plus **Ruthless** | same |
| Chariot of the Sun | 5/5 Flying | 5/5 Flying, **Ruthless** | same |
| Banner of the Argives | "Your Raiders get +1 power…" | "Your army members with Ruthless get +1 power…" | says what the game actually counts |
| Sack of Ismarus | 2 mana | **1 mana** (Ben, Dec 14) | it was weak when cast, before and after the wording change |
| Spear of Ares | 2 mana: Raiders have Bulldoze; a Camp Follower when it enters | **1 mana**: army members with Ruthless have Bulldoze. **No Camp Follower** (Ben, Dec 14) | weak when cast |
| Penthesilea, Charge of the Amazons, Eurylochus, Spoils of War, Sack of Ismarus | "Raiders" | "army members with Ruthless" | same, with the upgrade texts too |
| Siege Ram Crew | 3 mana, 4/4 Ruthless, Siege | 3 mana, 4/4 Ruthless, Siege, **Charge** | Ben: it hits the turn it arrives and brings its Camp Follower sooner |
| Temple Plunder | 2 mana: destroy an opponent's item or modifier, draw a card | same, but **if they have none, deal 2 damage to an opposing army member instead**; draw a card | it was a dead card in most fights (cast 23–28% of the times it was drawn). Now it is cast 50–80% of the time |

### Offerings
More cards grow with how many army members you have offered this fight. A per-fight count `ofn` sits behind them.

| card | before | after | why |
|---|---|---|---|
| Votive Altar | 1 mana: +1 mana per offer | 1 mana: +1 mana per offer **and your other army members get +1/+0 until end of turn. When it enters, a Camp Follower joins your hand.** | the bridge from offering into attacking, and it brings its own fodder |
| Ossuary of Heroes | 1 mana: Offering army members +1/+1 | 1 mana: **all your army members get +1/+0 for every 2 offers this fight (up to +3/+0)** | Ben: payoffs like Hades, but weaker |
| Temple Acolyte | 1/2 Offering, Camp Follower when it enters | same, plus **+1/+0 for each offer this fight (up to +3/+0)** | a cheap body that grows with your offers |
| Thanatos | 3/3 Offering, 5 damage when it dies or is offered | same, plus **+1/+1 for each offer this fight (up to +3/+3)** | the mid-cost payoff that grows with offers |
| Cassandra | offer value 2 | offer value **3** | offering her now pays like a 3-mana card |
| Cerberus | 5 mana | **4 mana** | it was cast only 21–46% of the times it was drawn. Now 50–74% |
| Hermes' Messenger | 2 mana | **1 mana** | cheap fodder that replaces itself, to fuel offering turns |

### Phalanx
Fewer plain stat boosts. Defense form now turns into attacks, damage and cards.

| card | before | after | why |
|---|---|---|---|
| Testudo | 1 mana quick spell: army members in defense form +2/+2 this turn (a blocking trick) | 1 mana: **your Phalanx in defense form can attack this turn, keeping their +2/+2 and not tapping. At the end of your turn they return to defense form** | Ben's Testudo idea: the line attacks without dropping its guard |
| Close Ranks | 1 mana: Phalanx switch to defense form and get +1/+1 permanently | **unchanged** (it was reworked into damage per Phalanx in defense form, then reverted by Ben on Dec 14) | the damage version was weak and rarely cast |
| Bastion of Sparta | 1 mana: Phalanx +1/+3 permanently | **0 mana**: **draw a card for each Phalanx in defense form (up to 3)** | card draw instead of a stat boost |
| Phalanx Drill | 1 mana: Phalanx +1/+1 permanently | same, **plus draw a card** | Ben: extra card draw |
| Phalanx Doctrine | 1 mana: Phalanx have Steadfast | 1 mana: **Phalanx keep their +2 power in attack form** | an offensive version: the Phalanx hits as hard going in |
| Aspis Wall (rework draft) | "…if you didn't attack, the opponent loses 1 life per Phalanx in defense form" | **the "if you didn't attack" clause is gone** | it no longer asks you to stall |
| Shield of Achilles (rework draft) | 2 mana: Phalanx +0/+1 and Resilient | same, plus **when it enters, a Greek Soldier (2/3) joins your army** | brings its own body instead of being a pure stat item |
| Brasidas | 3 mana, 2/5 | 3 mana, **3/5** | a body worth casting by itself |
| Argive Sentinel | Camp Follower when it blocks (once a turn) | **Camp Follower when it enters** | the old version paid off only if the enemy attacked into it |
| Hearth of Ithaca | heals 1 health on each of your army members every turn | **at the start of your turn, if you have a Phalanx in defense form, a Camp Follower joins your hand** | healing every turn dragged fights out. Now a held line feeds the offering side |
| Rallying Cry (any hero can take it; only Odysseus uses it) | 1 mana: +1/+1 until end of turn | same, **plus draw a card** | it was cast 13–45% of the times it was drawn. It is still rare (see below) |

**Tutorial.** The Phalanx lesson used to teach Testudo as a blocking trick. It now teaches the new Testudo: block with the Spearmen, then cast Testudo and attack with them. I played the lesson through and it is won on turn 3. In the Raiders lesson, the Spoils of War step now says "army members with Ruthless". The lesson tests (ut66 fuzz, ut50, ut43) pass.

**Not changed:** the other Odysseus cards. Their cast rates and win lift were fine.

## Bot changes (sim only, not the game's AI)
- **Offers for value.** It offers to Hades, Eternal Pyre, Altar of Zeus, Telemachus and the offer-trigger cards, counts mana only when the mana lets it cast something, and avoids offers that leave it open to a lethal attack.
- **New card plans:**
  - **Testudo:** before attacking, switch ready Phalanx into defense form, then cast it.
  - **Close Ranks:** used after combat, to kill the most valuable enemy it can.
  - **Bastion of Sparta:** cast with at least one Phalanx in defense form.
  - **Doctrine, Aspis Wall and Hearth of Ithaca:** cast with one Phalanx on the board.
  - **Shield of Achilles:** cast when the army has room.
  - **Temple Plunder:** breaks gear if there is any, otherwise kills a small army member.
- **Bug fix:** forced drafting (FORCE=P/R/O) never reached the bot, because the sim sandbox has no `process`. Now it does.

How often the reworked Phalanx cards get cast in the Phalanx deck:

| card | old cards, old bot | new cards, first bot | new cards, final bot |
|---|---|---|---|
| Testudo | 34% | 14% | **50%** |
| Close Ranks | 63% | 31% | 41% |
| Bastion of Sparta | 88% | 41% | **72%** |
| Phalanx Doctrine | 70% | 45% | 63% |
| Aspis Wall | 72% | 46% | 68% |
| Shield of Achilles | 82% | 68% | 65% |

## What works now
- **Offerings flow best:**
  - the shortest fights (5.9 turns, 7% long)
  - the most cards played (1.74 per turn)
  - 0.64 offers per turn, up from 0.43
- **The Ossuary, Acolyte and Thanatos scalers get played.** They give the offering deck a reason to offer early, not just a mana trick.
- **Temple Plunder, Cerberus and Hermes went from dead to played.**
  - Temple Plunder: cast 23–28% of the times it was drawn → 50–85%.
  - Cerberus: 21–46% → 50–74%.
- **Raiders stay the fastest damage deck,** now with fewer long fights (15% → 8%). Every Raider card says what it counts, and the count includes Rider, Sapper and Chariot.
- **The Phalanx deck no longer has to stall to win:**
  - turns with an army but no attack: 55% → 46%
  - face damage per turn: 1.11 → 1.42
  - fights: 8.9 turns → 7.6
- Testudo, Close Ranks, Bastion and Aspis Wall are now how the deck pushes damage. Their cast rates are back up from the first bot's low point.

## What still doesn't work
1. **Odysseus is too strong now.**
   - He wins about 18 points more overall. Act I regular fights went from 47% to 72% in this harness.
   - Raiders add about 7 points and Offerings about 5.
   - Trims to choose from:
     - Temple Plunder's fallback: 2 damage → 1.
     - Cerberus back to 5 mana, or Hermes back to 2.
     - Ossuary capped at +2/+0.
     - Votive Altar loses either the Camp Follower or the pump.
   - Or keep the cards and re-run the Act I–II curve for him.
   - Not done yet: it trades against what Ben asked for, so it's Ben's call.
2. **Phalanx is still the slowest deck.** 7.6 turns, 18% long fights, against about 6 for the others.
   - The deck is built of high-health bodies. The new cards help, but a pure Phalanx deck still trades slowly.
   - Next steps:
     - more Phalanx members that pay off when they block or attack (like Taphian Pikeman)
     - or Aspis Wall at 2 life per Phalanx in defense form
3. **Close Ranks and Testudo are still situational.** They are cast 41% and 50% of the times they are drawn. Both need two or more Phalanx in play, and the bot holds them until then. A real player may do better with them than the bot.
4. **Rallying Cry is still rare** (29–58% cast). It is a 1-mana trick the bot seldom wants. It may need a stronger effect, or to come out of Odysseus's pool.
5. **Requiem (5 mana) is still often stuck in hand.** It is cast only 14–41% of the times it is drawn. Hecatomb (79–80%) and Funeral Games (56–68%) are fine. Requiem is a candidate for the next pass.
6. **Bosses and elites were not tuned.** As Ben said, only the Lotus-Eaters are balanced. The win-rate gains above include boss fights, so read them as a rough guide.

## How to re-run
The scripts are in the session scratchpad and are not committed. `flow/patch.js` logs each turn; `run.sh TAG ARM FORCE JOBS RUNS` runs the sims; `an.py TAG cards` summarizes them. The harness is `tooling/bal/audit_2026-11/` (BOT=2, RATE2FILE=rate2_hf.json, CHAR=ody, STOPACT=2), with forcing through `var FORCEX='P',FORCEW=2.5;` in PATCH.
