# Odysseus: archetype review (no new sims)
Dec 14 2026 · built from data that already existed:
- **F10:** 3,837 Act I fights on the round-10 build, BOT=2. Per-card lift = win rate when drawn minus win rate when not drawn, compared within fights of the same length.
- **N4:** flow trace from round 4. It's older and predates the round-10 bot and card changes.
- **Current card text:** read from `n1.html`.

Lift is noisy below ~300 fights. Those cards are marked *(low data)*.

## The whole hero
| | Odysseus | for comparison |
|---|---|---|
| Act I win rate (F10) | 62% | Odin 64%, Thoth 53% |
| fight length (F10) | 8.3 turns | |
| cards per turn (N4) | 1.29 | Odin 1.24 |
| face damage per turn (N4) | 1.21 | Odin 1.19 |
| turns with an army but no attack (N4) | **53%** | Odin 46% |
| offers per turn (N4) | **0.29** | |

The pool has 25 Phalanx, 24 Raider and 25 Offering cards, plus 12 neutral cards.

## Win rate by deck type (F10, Act I)
"Leaning" means 3 or more cards more of that archetype than of either other one.

| deck | fights | win | turns | fights of 11+ turns |
|---|---|---|---|---|
| Raider-leaning | 1,523 | **66.5%** | **7.7** | 19% |
| Offering-leaning | 1,011 | 59.8% | 8.5 | 23% |
| Phalanx-leaning | 522 | 58.4% | **9.5** | **32%** |
| mixed | 781 | 57.2% | 8.2 | 20% |
| 8+ Phalanx cards | 672 | 58.5% | 9.3 | 30% |
| fewer than 5 Phalanx cards | 2,643 | 64.5% | 7.9 | 19% |

Raiders flow. Phalanx stalls: its fights are 2 turns longer, and a third of them drag past turn 11. Mixed decks do worst, so the archetypes don't hand off to each other well yet.

---

## Raiders: works best, but has dead weight
**Works:** cheap attackers.

| card | lift | cast when drawn |
|---|---|---|
| Harbor Harrier | +10.8 | 86% |
| Nike | +10.7 | 91% |
| Cicone Corsair | +8.9 | 84% |
| Venomous Reaver | +6.2 | 89% |
| Berserker of Ares | +5.8 | 89% |
| Ithacan Raider | +5.2 | 87% |
| Charge of the Amazons | +5.8 | 50% |

**Doesn't work:**

| card | lift | cast | why |
|---|---|---|---|
| Sack of Ismarus | −20.9 | 94% | F10 ran before the "wait for 3 Raiders" bot fix (1afdeac). Re-measure before judging. |
| Diomedes the Bold | −10.1 *(low data)* | 55% | 3-drop that gets stuck |
| Siege Ram Crew | −9.9 | 68% | 3-mana 4/4. Siege rarely matters. |
| Temple Plunder | −4.6 | 42% | dead card against foes with no item or modifier |
| Agamemnon | −2.4 | 60% | 3-drop that gets stuck |
| Spear of Ares | −2.2 | 83% | |
| Trojan Sapper | −1.4 | | its entry effect is often wasted |
| Thessalian Rider | −1.2 | | vanilla 2/2 Charge |
| Eurylochus | +1.2 | 61% | 3-drop that gets stuck |

**Doesn't make sense:**
- Thessalian Rider, Trojan Sapper and Chariot of the Sun are Raider-archetype cards without Ruthless. The game counts a "Raider" by Ruthless, so these three don't count for Sack, Spoils, Banner, Spear of Ares, Penthesilea or Eurylochus. Meanwhile the starter Sailor of the Fleet *does* count.
- Every Raider 3-drop is cast only 55–68% of the time when drawn. Raider decks barely offer, so with 2 mana a turn their 3-drops sit in hand.
- Three cards do the same narrow job of breaking an item or modifier: Trojan Sapper, Temple Plunder and Hephaestus' Hammer.

## Offerings: the engine works, but the bot underuses its payoffs
**Works:** the mana and draw core.

| card | lift | cast when drawn |
|---|---|---|
| Iphigenia | +15.0 | 63% |
| Sacred Ox | +11.4 | 81% |
| Minotaur of Crete | +8.9 | 62% |
| Hades | +8.7 | 84% |
| Camp Follower | +8.5 | 96% |
| Charon | +9.2 (round 9) | |
| Funeral Games | +5.2 | 67% |

**Doesn't work:**

| card | lift | cast | why |
|---|---|---|---|
| Cassandra | −6.4 | 59% | a 3-mana card that offers for only 2 mana, with random 3 damage |
| Cerberus | −5.9 | 49% | 5 mana, too expensive |
| Hermes' Messenger | −4.8 | | 2 mana for a 1/2 that offers for only 1 |
| Eternal Pyre | −2.8 | | |
| Votive Altar | −1.3 | | |
| Temple Acolyte | −1.0 | | |
| Telemachus | +0.6 | | |
| Hecatomb | +1.2 | | |
| Thanatos | +1.8 | 59% | |
| Requiem | +6.1 | 31% | 5 mana; it's a late-game card, so Act I can't really judge it |

**Doesn't make sense:**
- **The bot only offers to afford a card** (0.29 offers a turn). It never offers *for* a payoff: Hades (3 to face per offer), Eternal Pyre (2), Telemachus, Altar of Zeus, or using a death trigger before a body dies anyway. This is the Blood-price problem Odin had in round 5. The payoff numbers above are a bot limit until that's fixed.
- Votive Altar's text says "sacrifice a creature". Every other card says "offer an army member". It's the same action, so it should use the same words.

## Phalanx: good bodies, but the support stalls fights
**Works:** the bodies.

| card | lift | cast when drawn |
|---|---|---|
| Marathon Veteran | +34 *(low data)* | 95% |
| Hoplite Captain | +22.0 | 84% |
| Last Stand at Thermopylae | +20.2 | 85% |
| Athena's Owl | +12.6 | 85% |
| Ajax | +11.2 | 91% |
| Gatekeeper of Mycenae | +10.8 | 95% |
| Taphian Pikeman | +9.0 | 89% |
| Myrmidon Shield-Bearer | +7.7 | 82% |
| Rampart of Troy | +7.6 | 81% |

**Doesn't work:** nearly all the non-body support.

| card | lift | cast | notes |
|---|---|---|---|
| Shield of Achilles | −12.2 | | parent session is reworking it |
| Phalanx Drill | −11.9 | | |
| Phalanx Doctrine | −9.3 | | |
| Testudo | −8.6 | 41% | |
| Aspis Wall | −6.7 | | parent session is reworking it |
| Brasidas | −5.9 | | |
| Army Surgeon | −3.2 | | |
| Argive Sentinel | −2.1 | | |
| Bastion of Sparta | −1.2 | | |
| Asclepius' Salve | −1.2 | | |
| Shield-Push | −0.8 | 41% | |
| Close Ranks | +2.4 | 44% | |

**Doesn't make sense (the root of the stall):**
1. **The keyword pays you not to attack.** Phalanx gets +2 power only in defense form, and defense form can't attack. Enemies learn not to attack into it, so nothing happens.
2. **Eight cards are plain "+X/+X to Phalanx".** Drill, Bastion, Close Ranks, Brasidas, Leonidas, Thermopylae, Myrmidon Shield-Bearer and Shield of Achilles all do this. Bigger walls on a board where nobody attacks just make fights longer. Ben already asked for fewer auras in round 2, and there are still eight.
3. **Phalanx Doctrine doesn't combine with the keyword.** Steadfast only helps a member that attacks, and an attacking Phalanx member is in attack form, where it has lost its +2. So Doctrine turns the Phalanx into plain bodies that don't tap.
4. **The only ways to turn defense into damage are weak and conditional:** Aspis Wall (−6.7) and Shield-Push (−0.8, cast 41%).
5. **Argive Sentinel and Testudo only work when the enemy attacks**, and enemies mostly don't attack into a wall.

## How well the archetypes connect
- **Camp Follower is the right glue:**
  - Raiders make them: Reaver, Siege Ram, Banner, Spear of Ares.
  - Phalanx makes them: Captain, Sentinel.
  - Offerings eat them.
- **Agamemnon** links Raiders and Phalanx. **Myrmidon Shield-Bearer** links Phalanx and Offerings.
- **What's missing is Offering power going into attacks.** Mana from offers mostly goes into more bodies. Only Hades and Pyre turn it into damage, and the bot doesn't use them. One or two Offering cards that pump attackers would let Offering decks hand off to Raider and Phalanx decks.

---

## What I'd change (for Ben to pick from)
I left alone the six cards the parent session is already reworking. Card names and art stay the same, and every effect is written on the card.

**0. Bot first (no card changes).** Teach the bot to offer for value, the way Odin's bot learned to pay Blood price:
- Offer Camp Followers and other cheap bodies when Hades, Pyre, Telemachus or Altar of Zeus is out.
- Offer a death-trigger body before it would die in combat anyway.
- Offer for lethal.

Then re-measure Sack once (its F10 data predates the bot fix). Without this, the Offering payoff numbers can't be trusted.

**Raiders (small fixes):**
- **Make the three missing cards count as Raiders:** give Ruthless to Thessalian Rider, Trojan Sapper and Chariot of the Sun.
- **Temple Plunder:** make it never dead. *"Destroy target opponent's item or modifier, or deal 2 damage to target army member. Draw a card."*
- **Siege Ram Crew:** cost 3 → 2 with a little less stats, or give it Charge. Diomedes and Eurylochus are the same "stuck 3-drop" story: watch them after the offering bot fix before changing them.

**Offerings:**
- **Cassandra:** offers for 3 (its cost), so offering her isn't a loss.
- **Cerberus:** 5 → 4 mana.
- **Hermes' Messenger:** cost 1, or offers for 2.
- **Votive Altar:** change the wording to *"Each time you offer an army member, gain 1 extra mana."* Add *"When it enters, a Camp Follower joins your hand."*
- **New link (optional):** one Offering card that pumps attackers. For example, *"Each time you offer an army member, your attacking army members get +1/+0 until end of turn."*

**Phalanx (the real job). Direction: walls that advance, not walls that wait.**
- **Phalanx Doctrine:** *"Your Phalanx army members keep their Phalanx +2 power in attack form."* This is a card modifier, not a rule patch, and it makes the Doctrine deck an attacking Phalanx.
- **Testudo** (the historical testudo was an *advancing* formation): *"Your Phalanx army members in defense form can attack this turn and keep their defense-form bonuses."* This is the offensive trick the archetype lacks. The bot will need a plan for it.
- **Phalanx Drill and Bastion of Sparta:** keep the buff and add *"Draw a card."* These are cheap and keep the hand moving. Alternatively, cut one of the eight auras into something else.
- **Brasidas:** 2/5 → 3/5, so the 3-drop body is worth casting by itself.
- **Argive Sentinel:** the Camp Follower comes *"when it enters"* instead of when it blocks, so it feeds Offerings without needing the enemy to attack.

## Side notes (outside the card pool)
- **The longest fights are Act I stall matchups:** Hector 13.5 turns, Charybdis 11.1, Shades of Hades 11.0. Those opponents are worth checking for walls.
- **The Lotus-Eaters are the hardest fight:** 40% win, in 5.7 turns.
- **Wording consistency:** Spear Cast, Wine-Dark Gale and Votive Altar still say "creature" instead of "army member".

## Done: the sim bot now offers for value (Dec 14, `bot.js`, test `ut77_offerbot.js`)
The bot used to offer only to afford a card. After it has cast what it can, it now offers an army member when the offer is worth more than the body and the blocking it gives up. It weighs:
- Hades 3, Eternal Pyre 2, Altar of Zeus (a card), Telemachus (+1/+1)
- the body's own "when offered" effect
- mana, but only if it lets the bot cast something it otherwise couldn't

Before attacking it only offers bodies that can't attack this turn, unless the offers alone are lethal. It keeps a blocker when losing it would let a big hit through. The change affects Odysseus only.

Sim: same build, 958 vs 959 Act I fights, BOT=2. Win rates have ±3 points of noise.

| | old bot | new bot |
|---|---|---|
| Act I win rate | 61.7% | 63.3% |
| fight length | 8.09 turns | 7.83 turns |
| fights of 11+ turns | 22% | 19% |
| offers per turn | 0.36 | 0.46 (0.12 of them for value) |
| face damage from value offers | 0 | 1.06 per fight |

Win rate in fights where the payoff was drawn:

| card | old bot | new bot | fights (old / new) |
|---|---|---|---|
| Eternal Pyre | 61% | 78% | 190 / 153 |
| Altar of Zeus | 49% | 64% | 82 / 86 |
| Telemachus | 62% | 75% | 103 / 87 |
| Iphigenia | 64% | 77% | 121 / 94 |
| Hades | 63% | 88% *(low data)* | 68 / 40 |

The Offering payoffs judged weak above were weak because of the bot, not the cards. Eternal Pyre, Altar of Zeus and Telemachus should be re-judged before anyone changes them. Cassandra, Cerberus and Hermes' Messenger still need a per-card measure on the new bot.
