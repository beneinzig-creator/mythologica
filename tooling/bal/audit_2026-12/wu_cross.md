# Cross-cutting findings

## 1. Most opponents never play their best cards (the big one)
Every opponent gets 2 mana a turn (Hrungnir 3), plus whatever it offers. The twelve Odysseus and Odin regulars were given two things in November and December: a 0-cost ramp spell that fits their theme (Lotus Harvest, Shipwreck Salvage, Alcinous's Feast, Winter's Tithe, Stoke the Fires, Loki's Wager…) and an AI playbook (`AIDK`) that offers fodder to pay for their payoffs. **No other opponent has either.** That's all 12 Wukong and Thoth regulars, all 8 elites and all 12 bosses.

The result shows up plainly in the AI data. Cards costing 3–5 that carry each opponent's identity are cast in fewer than 1 fight in 20: Sobek, the Bull Demon King, Erlang Shen, Set, Sekhmet (never), Scylla, the White Bone Spirit, Wepwawet, the Matron, the Horn Kings, the Yellow Wind Monster, Nezha, the Master of Thieves, the High Priest of Heka… Their win rates today measure decks of 1- and 2-drops.

**What I'd do, before any other balance change:** give each of these 32 opponents the same treatment Odysseus's and Odin's regulars got:
- an engine card that fits its story (most write-ups suggest one), and
- an `AIDK` playbook (payoffs to save for, fodder to offer, posture),

then trace and re-measure, following `tooling/bal/aipilot/README.md`. For bosses, a simpler route several write-ups suggest is **arriving on a fixed turn or trigger** (as the Buddha's Palm and Fáfnir already do). A boss should always show up.

## 2. Some opponents hold back with ready attackers
A few decks turtle when they should hunt: the Jackals of Anubis (holds back about half its turns; one trace held back 23 turns in a row), Apophis, Hector, the Scorpions, Red Boy. That makes fights long rather than hard. Posture sweeps (README step 4) fix this per deck.

## 3. Central rules that rarely fire
- The Cicones' dawn comes on their 6th turn, but fights average under 6 turns.
- The Sirens' "sail past and they die" is mostly unreachable because the deck forces attacks.
- Cattle of the Sun has two different texts for the same punishment.
- Circe's hint says 2+ cost, the card says 3+.

## 4. Too easy / too hard, as of today
- **Hardest regulars:** Loki's Court (33%; Odin wins about 1 in 4 in Act I, too hard there), the Jackals of Anubis (37%; Thoth 25%), the Lotus-Eaters (49%), Fenrir's Brood (51%).
- **Easiest regulars:** Red Boy (87%), the Yellow Wind Ridge (79%), the Spider Cave (75%), and the Sirens for Odysseus (80%).
- **Elites:** the Great Sphinx is about 95% for the heroes who meet it in Act II; Fáfnir is the hardest (50%).
- **Bosses:** in Act I mostly easy for their own hero (Odysseus: Charybdis 92%, Hector 89%, Scylla 86%; Wukong: Macaque 92%), and they barely play their boss cards yet.
- **Swingy by hero:** Charybdis (Odysseus 92%, Thoth 23%), Fenrir's Brood (Odin 62%, Odysseus 34%), the Wild Hunt (Wukong 71%, Thoth 18%).

## 5. Sim limits worth knowing
- The sim bot never visits the market (barter deals aren't measured).
- It underweights mana taxes (Walls of Troy, Heavenly Decree, the Buddha's Palm), so those fights are harder for people than the sims show.
- Per-elite and per-boss cells have fewer fights (n about 100–300), so treat differences under about 8 points as noise.
