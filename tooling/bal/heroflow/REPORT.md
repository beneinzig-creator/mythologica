# Hero flow pass — Odin, Odysseus (and a light Thoth touch)
Dec 12 2026 · branch `feat/hero-flow` · code in `tooling/patch_heroflow.py` (plus small edits in `odin.js`, `hero_flow.js`, `patch_pool.py`, `tutorial.js`, `thoth.js`)

## What was holding them back

Everyone gets **2 mana a turn, flat**. Wukong flows because his deck is built for that: 58% of his drafted cards cost 0–1. Odin's and Odysseus's decks were only 22–27% 1-drops and half 2-drops, so most turns were "play one card and pass". The sim bot showed this plainly:

| per player turn (Acts I–II, sim bot) | Wukong | Thoth | Odysseus (before) | Odin (before) |
|---|---|---|---|---|
| cards played | 2.39 | 2.51 | 1.20 | 1.10 |
| damage to the enemy | 2.09 | 0.93 | 1.00 | 0.77 |
| turns with an army but no attack | 48% | 53% | 59% | 58% |
| average fight length (turns) | 6 | 10 | 8.5 | 9.3 |

Specific causes:
- **Odin's Blood price rose every use** (2, 3, 4, 5 life). After turn 3 it was too dear, so his late game dropped to 0.9 cards a turn with ~5 cards stuck in hand.
- **Odin had no way through a wall of blockers** apart from fliers and Roar of the Wolf-Coats, so he sat in stalls.
- **Expensive Odin cards** (4–5 mana: Raven Banner, Herald of the Allfather, Yggdrasil, Host of Valhalla…) were drawn and never cast. Combat tricks were almost never cast (Berserkergang 5%).
- **Odysseus's starting trick, Aegis Blessing,** was cast 13% of the time it was drawn.
- **Phalanx is the stall archetype.** In both the before and after sims, the Phalanx cards are at the bottom of Odysseus's list (Leonidas, Myrmidon Shield-Bearer, Pikeman, Testudo, Shield of Achilles, Drill, Close Ranks). Defense form is great when the enemy attacks, but enemies stop attacking into it and nothing breaks the standoff.

## What changed

### Odin
- **Blood price is a flat 2 life** (Blót Bowl makes it 1). It was 2, 3, 4, 5. Still once a turn (twice with the Hanged God).
- **Mead of Kvasir** (it used to reset the price, which no longer rises): *"Draw a card. You can pay Blood price one more time this turn."*
- *(Round 2, Ben: no Frenzy Bulldoze; it was too odd.)*
- **Frenzy** (round 3). It was only +1/+0 for Berserkers and Odin reached it on about 8% of turns.
  - It is now the top step of **Battle-rage**: +2 power while Wounded, +3 in a Frenzy (6+ Rage).
  - Three cards ask for it:
    - **Egil the Mad:** "While you are in a Frenzy (6+ Rage), it gets +2/+2."
    - **Ulf, the Berserk King:** "While you are in a Frenzy, your other army members with Battle-rage get +1/+1."
    - **Berserkergang:** "+3/+0 (+5/+0 if you are Wounded, +7/+0 in a Frenzy)."
- **Cheaper cards**
  - **Down 1:** Wolf-Coat Warrior 2, Hamramr 2, Berserkergang 2, Roar of the Wolf-Coats 2, Skull-Splitter 2, Hel's Embrace 2, Yggdrasil 3, Hrafnagud 3, Gunnar 3, Host of Valhalla 3, Feast of Heroes 3, Mjolnir 3, Sleipnir 3, Herald of the Allfather 4, Last Stand 1, Marshal the Dead 1.
  - **Raven Banner** 4→3.
  - **1 mana with a little less health:** Shield-Maiden 1/2, Muninn 1/1, Skaldic Bard 1/2.
  - *Round 2 (Ben: Odin's costs should sit slightly above Odysseus's because Blood price is a built-in engine). Undone:*
    - Bear-Shirt Berserker is back to 2 mana 2/2.
    - Housecarl is back to 3 mana 3/3.
    - Standard-Bearer and Skald of the Fallen are back to 2.
    - Raven Banner went to 3 instead of 2.
    - Odin's decks now average 2.07 mana a card, against 1.86 for Odysseus.
- **New card: Gates of Valhalla** (1, modifier, Valhalla, uncommon). *"Each time one of your army members dies on your turn, gain 1 mana (at most 2 a turn)."* It pays you for attacking into blockers.

### Odysseus
- **Aegis Blessing** (starting card) now costs 1 and draws a card.
- **Cheaper cards**
  - **Down 1:** Phalanx Drill, Close Ranks, Testudo, Rallying Cry, Muse's Inspiration, Funeral Games (all now 1). Bastion of Sparta, Marathon Veteran, Taphian Pikeman, Venomous Reaver, Trojan Sapper, Temple Plunder, Pegasus, Nike (all now 2).
  - **1 mana with a little less:** Argive Peltast 1/2, Delphic Augur 1/2, Pythia 0/2, Telemachus 1/1, Athena's Owl 1/1.
- **Phalanx: fewer plain auras, more defense-into-offense** (round 2, Ben's picks 1 and 4)
  - **Aspis Wall** (2, modifier), was "Phalanx +1/+1": *"At the end of your turn, if you didn't attack, the opponent loses 1 life for each of your Phalanx army members in defense form."* Its stronger-effect upgrade adds 1 life per member.
  - **Phalanx Doctrine** (1, modifier), was "defense form +1/+1": *"Your Phalanx army members have Steadfast (they don't tap when they attack)."* Steadfast is an existing keyword.
  - A Phalanx deck can now win on its own: it walls up and drains with the Aspis Wall, attacks without dropping its guard with the Doctrine, and finishes with Shield-Push.
- **New card: Shield-Push** (2, spell, Phalanx, uncommon). *"Your Phalanx army members leave defense form and get +3/+0 and Bulldoze until end of turn."* The Phalanx's way to win a standoff.
- **New card: Temple Acolyte** (1, 1/2, Offering, common). *"When it enters, a Camp Follower joins your hand."* Two offerings for one card.

### Thoth (light, as asked)
- **Spirits fly again** (Flying, can't block). Sundering an enemy gives them a flier too.
- **New starting card: House of Gold** (1, modifier). *"Items you play from your hand can be equipped for free."* It replaces Medjay of the Temple in the starting deck; the Medjay can still be drafted. The free equip only applies to items played from hand, not to Names from Sunder, and only once per item.

### Tutorial
- The Odin lesson (odin1) was rewritten for the flat price. Turn 2 now gets Wounded through Blood Oath's Carve 2.
- Rage drops by 3 each turn, so a 2-life payment alone no longer makes you Wounded.
- The lesson's enemy life went 20 → 22 to match the new damage path.
- ut50, ut43 and the ut66 tutorial-safety fuzz all pass.

## Round 2 results (after Ben's notes: no Frenzy Bulldoze, Odin slightly pricier, Phalanx reworks; 600 fights each)

| per turn | Odin before | Odin round 1 | **Odin round 2** | Odysseus before | **Odysseus round 2** |
|---|---|---|---|---|---|
| cards played | 1.10 | 1.33 | **1.21** | 1.20 | **1.26** |
| damage to the enemy | 0.77 | 1.13 | **1.05** | 1.00 | **1.13** |
| turns with army but no attack | 58% | 48% | **52%** | 59% | **55%** |
| fight length (turns) | 9.1 | 7.6 | **8.3** | 8.5 | **8.2** |

- Odin keeps most of round 1's gains: +36% damage a turn and +10% cards a turn over before. He gave some back for the higher costs, as intended.
- Odysseus is up a little on every flow measure.
- The sim bot doesn't know to hold back for the Aspis Wall, so the Phalanx rework is undersold here.
- Win rates (Odin ~56%, Odysseus ~49%) are noted but not the target. Most opponents haven't been reworked yet.

## Round 1 results (sim bot, 600 Act I–II fights per hero after; baseline 800 Odin / 1000 Odysseus)

| | Odin before | Odin after | Odysseus before | Odysseus after |
|---|---|---|---|---|
| cards per turn | 1.10 | **1.33** | 1.20 | 1.23 |
| damage to enemy per turn | 0.77 | **1.13** | 1.00 | 1.08 |
| turns with army but no attack | 58% | **48%** | 59% | 57% |
| fight length (turns) | 9.1 | **7.6** | 8.5 | 8.5 |
| 1-drops in decks | 22% | 39% | 25% | 39% |
| win rate Act I / Act II | ~36% / ~39% | **56% / 58%** | 45% / 42% | 54% / 50% |

For reference, on the same build Wukong wins 81% / 68% and Thoth 50% / 38% (unchanged within noise).

- **Odin is fixed for flow and got much stronger.** He went from the weakest hero to second, still well below Wukong. If that's too much, the knobs are: Frenzy Bulldoze back off, or Herald/Raven Banner/Housecarl back up one.
- **Odysseus barely moved on flow.** His cheap cards help, but his deck still waits on the Phalanx. In his act sims he gained about 8 points of win rate, mostly from the Raider and Offering lines.
- **Sim caveat:** the bot only offers or pays Blood price to afford one specific card. It used Blood price 0.33 times a turn and offered 0.27 times a turn, so it underuses both heroes' engines. A real player will flow better than these numbers, especially Odysseus.

## Phalanx options (decided round 2: 1 and 4; 2 and 3 rejected as one-off rules)

Options, roughly smallest to biggest:
1. **Leave it.** Shield-Push is in the pool. Play it and see.
2. **Phalanx attacks from defense form.** Attacking doesn't drop the form; it keeps its +2 power. It becomes a slow, unstoppable wall that walks forward.
3. **Blocks hurt.** "When a Phalanx member blocks, the attacker's owner loses 1 life." This punishes the enemy for attacking and gives the Phalanx reach without attacking.
4. **Fewer Phalanx auras.** Cut 2–3 of the overlapping +1/+1 auras (Aspis Wall, Phalanx Doctrine, Rampart, Drill, Bastion). Add one Phalanx card that wins games, e.g. "Leonidas: at the end of your turn, if you didn't attack, deal 1 damage to the opponent for each Phalanx member in defense form."

## Odin's weakest family: Runes
- In both the before and after sims, decks heavy in Runes and Ravens (4+ cards) win 4–6 points less than Odin's average. Valhalla and Berserker decks are at or above average.
- The weakest individual cards are Mimir's Well, Uruz, Othala, Ansuz, Algiz, Yggdrasil, Tiwaz, Blót Bowl, Rune-Carver, Rune of Eir, the Völva and Raven Banner.
- Likely cause: most Runes cost life (Carve) on top of mana and give small, slow returns, so they compete with Blood price for the same life.

## Also found
- Enemy win rates will shift. Odin now beats most Act I opponents at 50–65%. If you want the old difficulty, the enemy curve (SCL) is the place to tune, not hero nerfs. I haven't touched it.
- Combat tricks are rarely cast by the bot (it only casts them inside combat when they swing a trade). That's partly a bot limit, so I didn't redesign the tricks.
- New cards need art: House of Gold, Gates of Valhalla, Shield-Push, Temple Acolyte. Captions are in `art/game/cards.json`.

## Round 4 (Dec 13): healing rule, Runes and Valhalla
Built from RUNES.md (with Ben's picks) and VALHALLA.md.
- **Healing never lowers Rage.** It only drops by 3 at the end of your turn. Every "(this doesn't lower your Rage)" note is gone.
- **Runes:** 14 "Rune of ..." modifiers and 10 support cards. Raven Banner and Valhalla Initiate are cut. Seidr Hex and Tyr are now neutral, Blót Bowl is a Berserker card, and Skaldic Bard and Fylgja are Valhalla cards. A Rune is now a type, not "any card with Carve".
- **Valhalla:** every card now heals from deaths, brings the dead back, or flies. New: Valkyrie Outrider (C, 2-mana 2/2 flier) and Swan-Maiden (U, 3-mana 2/3 flier).
- **Implementation notes:**
  - Tiwaz and Kenaz hit "the strongest" opposing army member, so there's no extra targeting step.
  - Isa reads "Opposing army members enter tapped", which includes created tokens.
  - Mimir's Well leaves a non-Rune on top of your deck.

Odin, 6 runs × 20 fights, BOT=2:

| | Cards/turn | Face dmg/turn | No-attack with board | Wounded at turn start | Act I win (regular) | Act II win | Turns (Act I) |
|---|---|---|---|---|---|---|---|
| N3 (round 2) | 1.21 | 1.05 | 52% | 21% | 53% (45%) | 59% | 8.4 |
| **N4** | **1.24** | **1.19** | **46%** | **31%** | **61% (55%)** | **66%** | **7.7** |

- **Flow:** better on every measure. Odin attacks more and deals about 13% more face damage a turn, and fights are shorter.
- **Valhalla:** nearly every card is at or above average. The best are Feast of Heroes, Sleipnir, Thegn, Valkyrie, Skaldic Bard and Shield-Maiden.
- **Runes:** better than before but still a little below average.
  - Weakest: Naudiz, Othala, Rune-Carver, Ansuz, Hagalaz and Mimir's Well (small samples, 80–190 fights each).
  - Above average: Berkano, Kenaz, Rune of Eir and Muninn.
  - Isa and Fehu are about even.
- **Berserkers:** average. The weak cards are Blood-Drinker and Mead-Hall Fury. Combat tricks are still rarely cast (Berserkergang 17%, Hanged Man's Offering 36%), which is partly the sim bot.
- **Tests:** `ut75_runes.js` (new, 53 checks). `ut48`, `ut52` and `ut70` were updated for the new cards.

## Rounds 5–9 (Dec 13): weak-card tune and Legendaries
Full per-card write-up (every card for Odin, Odysseus and Thoth): https://claude.ai/artifact/RQuXM12VMR1ayQ73kaWw9U

- **Round 5 (tune):** reworked the weakest Odin cards from round 4.
  - Othala, Yggdrasil, Bragi, Naudiz (now also triggers the moment you become Wounded) and Rune-Carver.
  - Ansuz, Hagalaz, Mimir's Well, Algiz, Raidho, Blót Bowl, Mead-Hall Fury and Blood Rite.
  - Brynhild, Herald, Baldr and Blood-Drinker. Gebo is unchanged (Ben).
- **Bot:** now pays Blood price for its payoffs, to get Wounded before Battle-rage attacks, and before Hanged Man's Offering. This happens only while it stays at 12+ life. It still pays only 0.37 times a turn, so Blood price payoffs remain hard to judge.
- **Draft fixes:**
  - `hfSup` wiped the rarity of cards it touched twice, so draft weights became NaN and every pick offered the same three cards. Fixed, and covered by a test.
  - `rate2.json` rated Thor 1.1, so the bot never drafted him. Sims now use a corrected copy.
- **Legendaries:** forced test, one copy added to a starting deck, about 960 Act I fights each. Each result is compared with four ordinary reference cards per hero.
  - Round 6: 20 of 32 were at or below average. Most 4-mana Legendaries had already moved to 3 mana in round 5.
  - Rounds 7–9 buffed 18 of them, and each now tests above its reference average. Bragi was kept because its draw lift is +6.7.
  - Possibly too strong now: Brynhild +13, Thermopylae +12, Baldr +10, All-Seeing Scribe +9.

| Round | Changes |
|---|---|
| 7 | Yggdrasil 2, Othala 1, Baldr 3, Starkad 6/5, Bödvar 5/5, Thor deals 4, Trojan Horse 2, Thermopylae 2, Achilles 6/5, Charge of the Amazons draws, All-Seeing Scribe draws, Weret-Hekau Inscribes on entering, Senet 1, Unspoken Name 1, Osiris 3, Weighing 3, Book of Gates draws, Divine Karma 1 |
| 8 | Bödvar Resilient, Thermopylae draws 2, Othala draws on entering, Book of Gates draws 2 |
| 9 | Thermopylae brings two Greek Soldiers, All-Seeing Scribe 2-mana 4/5 |

- **Every card:** the same fights give each card's lift: win rate when drawn minus win rate when it stayed in the deck, compared within fights of the same length. Script: `scratchpad/allcards.py`.
  - Bodies win and gear loses. The bottom of each list is Raider/Phalanx gear and Odin's Runes that add no board, plus Thoth's starters (Sunder the Soul, Scarab Amulet, House of Gold).
  - The bot rarely casts combat tricks and never casts Shield-Push.
- **Odin flow (N6 vs N4):** cards/turn 1.18 (was 1.24), face damage/turn 1.28 (was 1.19), no attack with a board 46% (unchanged), Act I win 59%.
- **Reproduce:** `bal/audit_2026-11/forced.py <build> <outdir> 6 32 "odin:-,odin:thor,..." --env "BOT=2;RATE2FILE=rate2_hf.json" --tag F6 -j 12`.

## Round 10 (Dec 13): card proposals and bot fixes
Built from the performance report's recommendations, with Ben's OK. Full results are in the same doc.
- **Cards:**
  - Spear of Ares and Banner of the Argives bring a Camp Follower.
  - Shield of Achilles adds +0/+1. Sack costs 2 and Bastion costs 1.
  - Isa costs 1 with no Carve, Ansuz has no Carve, and the Hanged God is Carve 1.
  - Mead-Hall Fury costs 1. Sunder the Soul draws a card.
- **Bot (`bot.js`):**
  - `spareTricks()` plays pump tricks with spare mana when they win a fight or add face damage, and when defending.
  - It now casts Shield-Push, Weighing of the Heart (the old plan counted its own army, which the card no longer hits) and Names of the Dead (one graveyard target is enough).
  - It pays Blood price for payoffs down to 10 life, and holds attacks when Aspis Wall pays more.
  - It waits for three or more Raiders, or lethal, before casting Sack.
- **Result (F10, about 3,800 Act I fights per hero, no forced card):**
  - Baseline win rate: Odysseus 52% to 62%, Odin 61% to 64%, Thoth 49% to 53%.
  - Tricks are cast about twice as often, and Shield-Push went from 0% to 41%.
  - Banner, Spear of Ares and Bastion are now average.
  - Still weak: Shield of Achilles, the Hanged God, Tithe of the Slain, Blót Bowl, Aspis Wall and Sunder the Soul.

## Round 11 (Dec 14): Odin pays Blood price when holding back costs more

- **Ben:** the bot should pay Blood price below 10 life when not paying means taking more damage. That's a crucial part of Odin.
- **Bot change (`tooling/bot.js`, end of file):**
  - When the old rule says no, the bot now estimates the face damage the opponent's army can deal next turn. It pays to cast a blocker or a removal spell when that saves more life than the price costs, or when it turns a lethal hit into one the bot survives.
  - While blocking, it pays to fund Aegis, Blood Oath or Fury on a blocker when that saves the blocker or kills the attacker, and the value gained beats the life paid by 3.
- **Result (baseline only, 6,509 Act I fights):** Odin wins 66.8% of fights, up from 64.3% in F10.
- **Reworks:** drafts for the six still-weak cards are in the performance doc. They aren't built yet and are waiting on Ben's OK.

## Reproduce
- Sims:
  - `scratchpad/fr/flow/run2.py <build> <tag> odin:6,ody:6` runs `bal/audit_2026-11/audit.js` with BOT=2, STOPACT=2 and the flow trace in `flow/patch.js`.
  - `an.py <tag> <heroes> -c` summarises.
- Tests: `ut74_heroflow.js` (new), plus the updated `ut52.js` (flat price, Kvasir) and `ut67_thnames.js` (Flying Spirit).
