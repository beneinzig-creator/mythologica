# Opponent audit, December 2026

Full balance audit on today's main (after PRs #175–#177), a whole-game fuzz test, and a write-up of every Act I–II opponent. Balance is read-only: **no opponent was changed.** The two bugs the fuzz test found are fixed in a separate PR.

## Headlines

1. **32 of 44 opponents almost never play their best cards.** Only Odysseus's and Odin's 12 regulars have a ramp card and an AI playbook. Everyone else (all Wukong and Thoth regulars, every elite, every boss) runs on 2 mana a turn and keeps its 3–5 cost payoffs in hand: Sekhmet was never cast in 527 fights, Sobek never in 900. Fix that first; today's win rates for those opponents measure decks of cheap cards.
2. **Thoth is far behind the other heroes.** He wins 42–46% of Act I regular fights against 52–87% for the others, and 34–44% in Act II. Wukong is still the strongest everywhere.
3. **The fuzz test found two real bugs:** a crash casting stolen enemy spells with Heavenly Heist, and dead army members left on the battlefield after start-of-turn damage. Both are fixed, and 2,880 fuzzed fights since then are clean.
4. **Hardest regulars:** Loki's Court (Odin wins about 1 in 4 in Act I) and the Jackals of Anubis (Thoth 25%), the second for the wrong reason (a turtling AI). **Easiest:** Red Boy, the Great Sphinx (in Act II), and Odysseus's Act I bosses.

## How it was measured

- Sim bot BOT=2 with the hero-flow card ratings, 800 full runs per hero (Acts I–III), 30% random drafts. **51,160 fights, 0 errors.**
- New this time: every fight also records how the enemy AI played: cards played, offered and held each turn, unspent mana, and turns it held back with ready attackers. That's where the "cast about once in N fights" numbers come from.
- Losses don't end a run (life refills), so every stage gets data. All win rates are the player's.

## Win rates by stage (player wins)


| Stage | All | Odysseus | Odin | Wukong | Thoth |
|---|---|---|---|---|---|
| A1 R1 | 66% | 73 | 66 | 84 | 42 |
| A1 R2 | 65% | 69 | 60 | 87 | 45 |
| A1 R3 | 62% | 67 | 55 | 82 | 46 |
| A1 R4 | 62% | 69 | 52 | 83 | 46 |
| A1 E | 70% | 80 | 68 | 78 | 52 |
| A1 B | 75% | 89 | 74 | 80 | 58 |
| A2 R1 | 68% | 71 | 78 | 79 | 44 |
| A2 R2 | 62% | 70 | 69 | 67 | 40 |
| A2 R3 | 61% | 65 | 69 | 74 | 37 |
| A2 R4 | 58% | 65 | 65 | 69 | 34 |
| A2 E | 65% | 71 | 72 | 75 | 42 |
| A2 B | 62% | 70 | 65 | 74 | 40 |

Act III (not written up, as asked): regulars 67% (Thoth 48), generals 55% (Thoth 37), elites 59% (Thoth 35), the Beast 79% (Thoth 67).

## Fuzz test

`tooling/ut79_fuzz.js` plays full runs for all four heroes, mixing the sim bot with random input: random cards and targets, offers, stance flips, attacks, Blood price, Undo, End turn at odd moments, and random market trades. After every step it checks for exceptions, stuck screens, cards in two places, unknown cards, NaN or negative numbers, and army members alive at 0 health.

Found on today's main and fixed in `tooling/patch_fuzzfix.py` (test: `ut80_fuzzfix.js`):
- **Heavenly Heist crash.** Wukong's Heist steals a copy of the enemy's top card. Enemy spells had no player targeting rule, so casting a stolen targeted spell (Mending Tide, Javelin Volley, Drowning Grip, Spear of Light, Fire from Heaven…) threw an error. Now it asks you for a target, like your own spells, and Afterimage no longer re-casts them.
- **Dead army members at the start of your turn.** Damage dealt as your turn starts (Apollyon's Five months of torment, Red Boy's spear-fire) wasn't followed by a death check, so army members at 0 health stayed on your battlefield all turn and could attack, block or be offered. They now die at once.

After the fix: 192 fuzzed runs (2,880 fights, 241 market visits) are clean, and the full test suite shows no regressions (ut62_hotseat2 is the known flaky test).

## Cross-cutting findings

### 1. Most opponents never play their best cards (the big one)
Every opponent gets 2 mana a turn (Hrungnir 3), plus whatever it offers. The twelve Odysseus and Odin regulars were given two things in November and December: a 0-cost ramp spell that fits their theme (Lotus Harvest, Shipwreck Salvage, Alcinous's Feast, Winter's Tithe, Stoke the Fires, Loki's Wager…) and an AI playbook (`AIDK`) that offers fodder to pay for their payoffs. **No other opponent has either.** That's all 12 Wukong and Thoth regulars, all 8 elites and all 12 bosses.

The result shows up plainly in the AI data. Cards costing 3–5 that carry each opponent's identity are cast in fewer than 1 fight in 20: Sobek, the Bull Demon King, Erlang Shen, Set, Sekhmet (never), Scylla, the White Bone Spirit, Wepwawet, the Matron, the Horn Kings, the Yellow Wind Monster, Nezha, the Master of Thieves, the High Priest of Heka… Their win rates today measure decks of 1- and 2-drops.

**What I'd do, before any other balance change:** give each of these 32 opponents the same treatment Odysseus's and Odin's regulars got:
- an engine card that fits its story (most write-ups suggest one), and
- an `AIDK` playbook (payoffs to save for, fodder to offer, posture),

then trace and re-measure, following `tooling/bal/aipilot/README.md`. For bosses, a simpler route several write-ups suggest is **arriving on a fixed turn or trigger** (as the Buddha's Palm and Fáfnir already do). A boss should always show up.

### 2. Some opponents hold back with ready attackers
A few decks turtle when they should hunt: the Jackals of Anubis (holds back about half its turns; one trace held back 23 turns in a row), Apophis, Hector, the Scorpions, Red Boy. That makes fights long rather than hard. Posture sweeps (README step 4) fix this per deck.

### 3. Central rules that rarely fire
- The Cicones' dawn comes on their 6th turn, but fights average under 6 turns.
- The Sirens' "sail past and they die" is mostly unreachable because the deck forces attacks.
- Cattle of the Sun has two different texts for the same punishment.
- Circe's hint says 2+ cost, the card says 3+.

### 4. Too easy / too hard, as of today
- **Hardest regulars:** Loki's Court (33%; Odin wins about 1 in 4 in Act I, too hard there), the Jackals of Anubis (37%; Thoth 25%), the Lotus-Eaters (49%), Fenrir's Brood (51%).
- **Easiest regulars:** Red Boy (87%), the Yellow Wind Ridge (79%), the Spider Cave (75%), and the Sirens for Odysseus (80%).
- **Elites:** the Great Sphinx is about 95% for the heroes who meet it in Act II; Fáfnir is the hardest (50%).
- **Bosses:** in Act I mostly easy for their own hero (Odysseus: Charybdis 92%, Hector 89%, Scylla 86%; Wukong: Macaque 92%), and they barely play their boss cards yet.
- **Swingy by hero:** Charybdis (Odysseus 92%, Thoth 23%), Fenrir's Brood (Odin 62%, Odysseus 34%), the Wild Hunt (Wukong 71%, Thoth 18%).

### 5. Sim limits worth knowing
- The sim bot never visits the market (barter deals aren't measured).
- It underweights mana taxes (Walls of Troy, Heavenly Decree, the Buddha's Palm), so those fights are harder for people than the sims show.
- Per-elite and per-boss cells have fewer fights (n about 100–300), so treat differences under about 8 points as noise.

## Odysseus's realm

### The Lotus-Eaters
*49% player wins (n 886) · Odysseus 54 · Odin 41 · Wukong 62 · Thoth 28 · Act I 54 / Act II 44 · 5.4 turns · life you lose when you win 7.0 · AI holds back 7% of turns, attacks with 77% of its ready army*
**Meant to do:** put your army to sleep (Lotus Haze, Drowsy Islander, Poppy Dart-Thrower, Hypnotic Sip, Dreamless Sleep), turn your sleeping army into mana for them (Lotus Harvest), and make you pay for every sleeper that didn't attack (Drowsy Titan).
**Works:** this is the best-piloted deck in the realm. The AI plays every card, almost never holds back, and Lotus Harvest gives it a real engine. It's the hardest Odysseus regular, close to the 30–40% target.
**Doesn't:** the Titan's drain counts army members that *their own cards* put to sleep, so you lose life for being tapped. That punishes you twice for one thing, and the hint ("attack to drag them back") can't be followed by a tapped army member. Two copies of Dreamless Sleep (tap everything, no untap next turn) can take away two whole turns.
**I'd change:** the Titan counts only army members that were untapped and chose not to attack. Keep one Dreamless Sleep, or drop its "doesn't untap" part.

### The Sirens
*70% player wins (n 889) · Odysseus 80 · Odin 71 · Wukong 76 · Thoth 29 · Act I 80 / Act II 59 · 7.2 turns · life you lose when you win 3.9 · AI holds back 6% of turns, attacks with 79% of its ready army*
**Meant to do (deck on main today):** fliers (Siren Scout, Song-Caller, Siren of Anthemoessa) plus Song of the Sirens (no defense form) and Melody/Scout forcing attacks. The attacks feed Jagged Shoal, the Moray Eel and Shipwreck Salvage (mana per attacker). Dirge of the Deep finishes. The way out: if you don't attack, each Siren of Anthemoessa takes 2.
**Works:** the AI plays the whole deck and Shipwreck Salvage is a fitting engine (your forced attacks pay for their turn). The theme is clear.
**Doesn't:** it's easy for Odysseus (80%), and you lose little life beating it. The two rules fight each other: the forcing cards make you attack, and any attack protects the Sirens, so the advertised way out is rarely available. Only 3 cards care about being passed by. Small bug: if your only attacker died in its attack, the Siren still takes 2 as if you'd sailed past.
**I'd change:** forced attacks don't count as "choosing" to attack (or let you pay 1 life to block your ears with wax). Every Siren-tagged flier takes 1 when you sail past, the Anthemoessa Siren 2. Song of the Sirens only locks army members that attacked last turn. Fix the attacker-died bug. Then add bite (a second Melody or Lure) rather than life.

### Polyphemus
*63% player wins (n 891) · Odysseus 68 · Odin 65 · Wukong 74 · Thoth 38 · Act I 68 / Act II 57 · 5.8 turns · life you lose when you win 5.2 · AI holds back 9% of turns, attacks with 66% of its ready army*
**Meant to do:** Cave Mouth stops your 1-power army members from attacking, the Cyclopes eat or batter your small army members, and Polyphemus's boulder blocks all combat damage to them while he sits untapped. You strike after he goes out to attack.
**Works:** a clear puzzle with a clear counterplay. The AI lands Polyphemus about once a fight and offers its sheep correctly.
**Doesn't:** Boulder Hurl (3 mana) sits in hand almost every turn and is cast about once in 20 fights. Great Olive Club is the same. Two of its strongest cards are dead.
**I'd change:** fix the AI first: let the playbook cast Hurl on a kill and the Club once two 3-power army members are out, offering sheep to pay. If it's still too easy, Hurl to 2 mana.

### The Shades of Hades
*66% player wins (n 873) · Odysseus 68 · Odin 63 · Wukong 75 · Thoth 49 · Act I 68 / Act II 62 · 8.4 turns · life you lose when you win 4.1 · 7% of fights past 20 turns · AI holds back 35% of turns, attacks with 34% of its ready army*
**Meant to do:** every death on either side fills the blood pit; their Shades drink on entering and grow; Tiresias cashes in the pit for cards; the Pit of the Dead pings you when theirs die.
**Works:** the engine fires (Hungry Dead mana from deaths), and fights feel like a grind as designed.
**Doesn't:** fights are the longest in the realm, with more 20-turn fights than any other regular, and the AI attacks with only about a third of what it could. It hoards cheap Shades in hand instead of committing them. It's slow rather than dangerous: you lose little life when you win.
**I'd change:** sweep its posture toward attacking (Restless Shade comes back anyway, so trading is free for it) and make Mourning Shade's "can't be blocked" its main threat. One idea: Shades that drank get Charge.

### The Phaeacians
*62% player wins (n 877) · Odysseus 70 · Odin 63 · Wukong 80 · Thoth 21 · Act I 70 / Act II 53 · 5.8 turns · life you lose when you win 2.5 · AI holds back 19% of turns, attacks with 61% of its ready army*
**Meant to do:** the Black Ship's games each turn (strongest army member, most army members, costliest). Win and they honour you with a card; lose and you lose 2. A Fleet that grows wider.
**Works:** the games are a good, readable rule, and the AI plays the whole deck.
**Doesn't:** it has almost no teeth. When you win, you lose only about 2 life on average, the least of any regular in the game. Half its cards are healing and life gain (Nausicaa, Alcinous, Gift, Oarsman), so it stalls instead of threatening. The games also reward you with cards when you're ahead, which snowballs your lead.
**I'd change:** swap one healing card for pressure (Poseidon's Trident ×2, or Favoring Winds giving +1/+1). Make the prize for winning the games smaller (scry or 1 life) so being ahead doesn't also draw you cards.

### The Cicones
*64% player wins (n 897) · Odysseus 77 · Odin 62 · Wukong 69 · Thoth 29 · Act I 77 / Act II 53 · 5.2 turns · life you lose when you win 6.2 · AI holds back 28% of turns, attacks with 57% of its ready army*
**Meant to do:** a weak start, then at dawn on their 6th turn two Raiders join and their whole army gets +1/+0 and Charge. The chieftain adds Raiders from turn 5. "Win fast."
**Works:** the Marauders hit hard early and the AI offers Raiders for mana correctly.
**Doesn't:** fights average under 6 turns, so dawn (their 6th turn) usually never arrives. The deck's central rule decides almost no fights. Burn the Granaries waits in hand for Marauders to count.
**I'd change:** dawn on their 4th turn with a visible countdown on the trump. Then the "win fast" race is real.

### Circe, Witch of Aeaea (elite)
*75% player wins (n 480) · Odysseus 83 · Odin 65 · Wukong 85 · Thoth 41 · Act I 83 / Act II 66 · 6.9 turns · life you lose when you win 4.2 · AI holds back 22% of turns, attacks with 54% of its ready army*
**Meant to do:** Circe's Cup turns your best army member that costs 3+ into a Swine every turn you don't have one. The wolves and lions (once men) grow while you have a Swine. Circe and her spells lock you down.
**Works:** the Cup fires and it's a memorable rule. Wolves come down on time.
**Doesn't:** Circe herself, the Mountain Lions and Draught of Forgetting (3–4 mana) are stuck in hand. She's cast about once in 5 fights, the Lions about once in 7, and the Draught is held almost every turn. The hint says the Cup takes army members costing 2 or more; the card says 3+.
**I'd change:** give the AI a playbook (offer Handmaids for Circe or a Lion) or an engine card, for example "the swine feast: gain 1 mana for each Swine you hold". Make the hint and the card agree.

### Cattle of the Sun (elite)
*70% player wins (n 473) · Odysseus 77 · Odin 68 · Wukong 75 · Thoth 44 · Act I 77 / Act II 62 · 8.1 turns · life you lose when you win 4.3 · 4% of fights past 20 turns · AI holds back 28% of turns, attacks with 40% of its ready army*
**Meant to do:** a wall of sacred cattle you mustn't kill: each death (unless offered) adds Sacrilege, and Helios burns you. Fliers pass over; offering atones.
**Works:** a genuinely different fight: you choose fliers, offers or eating the sacrilege. The AI plays its herd and fliers.
**Doesn't:** two rules describe the same punishment differently (the trump: Helios burns you for 1 per counter each turn; the Helios card: at 2+, your strongest takes 2). Bull of Helios and Sun-Scorch (3 mana) sit in hand. Helios himself is cast in only about 2 fights in 5, so the threat often never arrives.
**I'd change:** one clear sacrilege rule on the trump (with a counter), and Helios as the payoff. Add a playbook so the AI offers cows to bring Helios out.

### Hector, Tamer of Horses (boss)
*79% player wins (n 521) · Odysseus 89 · Odin 83 · Wukong 72 · Thoth 51 · Act I 89 / Act II 69 · 11.0 turns · life you lose when you win 4.5 · 8% of fights past 20 turns · AI holds back 45% of turns, attacks with 23% of its ready army*
**Meant to do:** the Walls of Troy tax every attacker 1 mana; a Phalanx wall behind it; Hector rides out every turn.
**Works:** the AI lands Hector, Priam and the Charioteer, and the fight feels like a siege.
**Doesn't:** Odysseus beats it about 9 times in 10, and it's one of the longest fights in the game (about 10 turns): the AI holds back with ready attackers almost half the time. The sim bot underweights mana taxes, so real players may find the Walls harder than the sims show, but the boss itself barely threatens.
**I'd change:** the Walls tax only army members attacking past an untapped Phalanx (so killing the wall matters), and give Hector's arrival a real swing (e.g. Charge for the Trojans that turn). Then judge in play-tests, since the tax is under-measured.

### Scylla (boss)
*74% player wins (n 533) · Odysseus 86 · Odin 71 · Wukong 73 · Thoth 40 · Act I 86 / Act II 62 · 6.7 turns · life you lose when you win 2.2 · AI holds back 21% of turns, attacks with 53% of its ready army*
**Meant to do:** heads that keep coming back, and every time her heads hurt you, you must offer your weakest army member (the six heads each take a man).
**Works:** the heads recycle and the offer rule fits the myth.
**Doesn't:** Scylla herself (5 mana) is cast about once in 12 fights; the boss rarely shows up. Players who win lose only about 1–2 life, the lowest of any boss. The heads trade away too cheaply to threaten.
**I'd change:** this needs an engine: Scylla arrives on a fixed turn (as the Palm does), or each head that dies gives her 1 mana. Then her Ruthless 5/6 plus the Six Heads offer is a real threat.

### Charybdis (boss)
*71% player wins (n 514) · Odysseus 92 · Odin 48 · Wukong 86 · Thoth 23 · Act I 92 / Act II 51 · 9.3 turns · life you lose when you win 6.1 · AI holds back 17% of turns, attacks with 57% of its ready army*
**Meant to do:** every third turn the whirlpool sends everything back to hand and costs you 2 life, so you must win between the tides; her Drowned Sailors bounce back to her hand.
**Works:** a distinct rhythm, and in Act II it's a real fight.
**Doesn't:** it swings hugely by hero: Odysseus beats it about 9 times in 10 in Act I, while Odin and Thoth (who meet it in Act II) win about half and about a quarter. The whirlpool resets her own board too, and with only 2 mana a turn she can't rebuild faster than a fast hero. Leviathan and Charybdis herself land in only about a third of fights.
**I'd change:** the whirlpool returns only *your* army (she lives in it), or her army members come back for free the turn after. Give the AI a playbook to rebuild first.

## Odin's realm

### Fenrir's Brood
*51% player wins (n 964) · Odysseus 34 · Odin 62 · Wukong 67 · Thoth 22 · Act I 62 / Act II 40 · 5.3 turns · life you lose when you win 6.6 · AI holds back 27% of turns, attacks with 53% of its ready army*
**Meant to do:** Wolf Pups gather every other turn, Grey Wolves bring more, the Brood offers pups to pay for Hati, Skoll and Fenrir, and each offer grows Fenrir, who breaks loose on their 6th turn.
**Works:** the engine works exactly as written: the AI offers about 6 pups a fight and lands Fenrir often. It's one of the hardest regulars in the game.
**Doesn't:** it swings by hero more than any other regular (much harder for Odysseus in Act II than for Odin in Act I). A starting life of 6 makes it a race only the wolves usually win early or lose fast.
**I'd change:** little. If Odysseus's Act II number holds after his opponents are fixed, look at Fenrir's growth per offer (cap at +3/+3) rather than the pups.

### The Jotnar
*69% player wins (n 879) · Odysseus 61 · Odin 81 · Wukong 76 · Thoth 39 · Act I 81 / Act II 59 · 5.8 turns · life you lose when you win 5.4 · AI holds back 14% of turns, attacks with 65% of its ready army*
**Meant to do:** winter deepens every turn (up to 3); Hill Giants grow with it, Rime-Witches weaken your whole army, and Winter's Tithe and Avalanche spend winter for mana and damage.
**Works:** no longer the wall it was in November; the AI plays its giants and the Tithe gives it an engine.
**Doesn't:** Avalanche is held more than any other card (it waits for 2+ winter, then often isn't worth it), and Frost Giant (3 mana) waits in hand. The spending cards fight the giants for the same winter, so the AI often can't do both.
**I'd change:** Avalanche doesn't spend winter (it's a 1-mana removal spell that scales). Then winter only has one spender (the Tithe) and the giants stay big.

### The Dwarven Forge
*55% player wins (n 906) · Odysseus 59 · Odin 50 · Wukong 79 · Thoth 42 · Act I 50 / Act II 59 · 5.1 turns · life you lose when you win 7.6 · AI holds back 7% of turns, attacks with 75% of its ready army*
**Meant to do:** armor one champion, feed the forge (every item grows their strongest), Iron Golems grow with items, Fire-Keg pings, Draupnir ramps.
**Works:** one of the best-piloted decks: almost no unspent mana, it attacks with most of what it can, and you take real damage when you win. Right around the difficulty it should be.
**Doesn't:** Dwarf Bomber and Dwarf Smith sit in hand (fodder that's never needed). It's very swingy: some fights a Golem in three pieces of armor ends it on turn 4.
**I'd change:** nothing structural. Optionally, Dwarf Smith's discount could also apply to Mjölnir so it's worth playing.

### Muspelheim
*57% player wins (n 919) · Odysseus 54 · Odin 69 · Wukong 65 · Thoth 27 · Act I 69 / Act II 48 · 5.9 turns · life you lose when you win 7.3 · AI holds back 12% of turns, attacks with 77% of its ready army*
**Meant to do:** Scorched Earth burns your whole army each turn; their fire-giants burn themselves out (Burnout); every death stokes the fires (mana); Surtr kills anything at 1 health. Outlast them.
**Works:** fast, aggressive and well-piloted; Stoke the Fires is a great engine and the AI uses it.
**Doesn't:** Scorched Earth plus Surtr plus Burnout means small armies on both sides melt, which makes the fight mostly a coin flip on who draws more threats. The Molten Spear is rarely cast.
**I'd change:** little. If anything, make Surtr's sword hit only army members that took damage this turn, so a fully healed army can survive him.

### Hel's Legion
*65% player wins (n 909) · Odysseus 70 · Odin 64 · Wukong 80 · Thoth 48 · Act I 64 / Act II 65 · 6.8 turns · life you lose when you win 5.6 · AI holds back 25% of turns, attacks with 51% of its ready army*
**Meant to do:** every death adds a corpse to Naglfar; at 3, the healthiest dead from either graveyard rises for Hel. Draugr crawl back; Hel makes offers count as corpses.
**Works:** after the December rework, the Wight/Hel engine fires and the AI no longer clogs its army with Draugr.
**Doesn't:** Grasp of the Grave is held often (it needs a damaged target). Garm ("when it fights, both die") trades evenly, which feeds your corpses as much as theirs.
**I'd change:** Garm counts as two corpses when it dies, so its trade feeds Naglfar faster than yours. Otherwise leave it.

### Loki's Court
*33% player wins (n 950) · Odysseus 39 · Odin 26 · Wukong 53 · Thoth 29 · Act I 26 / Act II 40 · 6.7 turns · life you lose when you win 6.9 · AI holds back 12% of turns, attacks with 66% of its ready army*
**Meant to do:** tricks and stolen cards: Sly Imps steal from your hand, Skin-Changers copy your best, every card Loki plays fuels the next (Wager, Barbed Words), and Loki takes your strongest army member.
**Works:** the most dangerous regular in the game, and the AI pilots it well: Loki the Shapeshifter (5 mana) lands almost every fight thanks to the Wager chain.
**Doesn't:** it's too hard for where it sits. Odin meets it in Act I and wins only about 1 in 4. Losing your best army member to a 5-mana steal, plus a stolen card, plus a copy of it, all in one fight, is a lot of "you lost your thing".
**I'd change:** Loki takes your strongest army member *until he dies* (it returns when Loki falls). Keep one Loki instead of two. That keeps the identity and gives you a way back.

### The Norns (elite)
*66% player wins (n 499) · Odysseus 65 · Odin 75 · Wukong 66 · Thoth 44 · Act I 75 / Act II 58 · 7.7 turns · life you lose when you win 6.4 · 3% of fights past 20 turns · AI holds back 30% of turns, attacks with 39% of its ready army*
**Meant to do:** each turn they foretell their costliest playable card, shown to you and played free next turn. Thread-Spinners doom your weakest, Doomed Warriors make the next card cheaper.
**Works:** the foretelling is the best "plan around it" rule in the game, and it's also the engine that gets the 3–4 cost Norns into play.
**Doesn't:** Thread-Spinners are held a lot (the AI plays them as fodder too late). The army gets wide (3.6 army members on average, the most of any elite), but it attacks with little of it.
**I'd change:** a more aggressive posture (Doomed Warriors want to die), and Thread-Spinners played early. Otherwise a good fight.

### Fáfnir, the Hoard-Dragon (elite)
*50% player wins (n 515) · Odysseus 47 · Odin 61 · Wukong 44 · Thoth 26 · Act I 61 / Act II 39 · 7.3 turns · life you lose when you win 7.7 · AI holds back 26% of turns, attacks with 46% of its ready army*
**Meant to do:** every army member they play adds Gold; a full Hoard brings Fáfnir in, grown, and the gold is spent. Fáfnir takes 2 extra from blockers (the sword from below).
**Works:** after the December fix the fight always builds to the dragon. It's a hard, dramatic elite, and you take real damage.
**Doesn't:** Dragon's Breath (4 mana) is cast about once in 25 fights. The weakness ("blockers deal 2 extra") only matters when he attacks into you, so the sim rarely shows the heroic kill.
**I'd change:** Dragon's Breath to 3 mana. Keep the rest.

### Jörmungandr, the World Serpent (boss)
*71% player wins (n 511) · Odysseus 81 · Odin 69 · Wukong 90 · Thoth 52 · Act I 69 / Act II 74 · 8.1 turns · life you lose when you win 5.2 · AI holds back 12% of turns, attacks with 68% of its ready army*
**Meant to do:** Ouroboros sends your costliest attacker back to hand after combat; Brine-Wyrms bounce what they block; Sea-Snakes recycle; the Serpent arrives and kills your biggest army member.
**Works:** a coherent "the sea takes back" identity; the AI plays Snakes and Wyrms.
**Doesn't:** the Serpent himself (5 mana) lands about once in 4 fights, and Brine-Wyrms (3) are often held. The bounce rules mostly make the fight long, not dangerous.
**I'd change:** the Serpent surfaces on a fixed turn (like the Palm), or each Sea-Snake that returns to their deck gives 1 mana next turn. A boss should always show up.

### The Wild Hunt (boss)
*55% player wins (n 530) · Odysseus 57 · Odin 63 · Wukong 71 · Thoth 18 · Act I 63 / Act II 47 · 5.9 turns · life you lose when you win 5.1 · AI holds back 16% of turns, attacks with 62% of its ready army*
**Meant to do:** each turn the Hunt marks your strongest as the Quarry; riders deal 2 extra to it, and killing it grows the rider and draws.
**Works:** the best-tuned boss in this realm: fast, readable and dangerous, and the AI plays it well.
**Doesn't:** Hel-Hounds (tap the Quarry) are held while the AI spends mana on riders. Starting life 10 makes it short.
**I'd change:** nothing beyond a posture check. A good model for the other bosses.

### Hrungnir, the Stone-Hearted (boss)
*71% player wins (n 596) · Odysseus 72 · Odin 89 · Wukong 61 · Thoth 33 · Act I 89 / Act II 55 · 10.4 turns · life you lose when you win 7.4 · AI holds back 32% of turns, attacks with 38% of its ready army*
**Meant to do:** the Holmgang: two army members a side, one attacker, one blocker, until their 8th turn. Hrungnir shrugs off non-fliers.
**Works:** the most distinctive fight in Odin's realm, and the only boss with 3 mana a turn.
**Doesn't:** with only 2 slots, Rock-Trolls sit in hand (more than 2 per turn), and the fight runs long (about 10 turns). Odin wins it 9 times in 10 and Thoth a third of the time; Hrungnir's armour makes fliers the whole answer.
**I'd change:** let Hrungnir himself attack *and* block in the duel (he's the champion), and have trolls that can't fit in the duel be offered for mana. Re-check the flier weakness against Odin, who has few fliers.

## Sun Wukong's realm

All twelve opponents here have the same main problem: **no AI playbook and no engine.** With 2 mana a turn and nothing to ramp or offer for, they play their 1–2 cost cards and keep their 3–5 cost payoffs in hand. Every write-up below assumes that gets fixed first (see the cross-cutting section). Their win rates today describe decks that never play their best cards.

### The Spider Cave
*75% player wins (n 868) · Odysseus 75 · Odin 64 · Wukong 91 · Thoth 37 · Act I 91 / Act II 59 · 6.0 turns · life you lose when you win 3.6 · AI holds back 20% of turns, attacks with 57% of its ready army*
**Meant to do:** silk weakens your army members (-1/-0 each), three silk cocoons one (stays tapped), and the Matron eats what is cocooned. You shed silk by resting, keep it by attacking.
**Works:** the silk rule is clear and the spiderlings and Spinners apply it. Cocoon gets cast.
**Doesn't:** the Web-Weaver (3 mana) is cast about once in 25 fights and the Matron (4) almost never, so nothing ever eats a cocoon. The fight's threat is missing.
**I'd change:** a playbook that offers spiderlings for the Matron once something is cocooned, or an engine: "the brood feeds: gain 1 mana for each of your cocooned army members". Then judge.

### The Gold and Silver Horn Kings
*72% player wins (n 917) · Odysseus 74 · Odin 69 · Wukong 80 · Thoth 43 · Act I 80 / Act II 63 · 8.1 turns · life you lose when you win 3.2 · AI holds back 27% of turns, attacks with 46% of its ready army*
**Meant to do:** the gourd calls one of your army members by name each turn; if it attacks or blocks, it's swallowed for good. Carriers add calls; killing a carrier steals the gourd.
**Works:** a great puzzle rule ("don't let the called one fight"), and the rope and bottle get cast.
**Doesn't:** the Silver Horn King (3) is cast about once in 9 fights and the Gold Horn King (4) almost never, so the "you take damage equal to its cost" payoff never happens. Starting life 20 makes it long.
**I'd change:** engine first (e.g. "each army member the gourd swallows gives them 1 mana"), which fits the myth. Then lower life if it's still long.

### The Heavenly Host
*72% player wins (n 921) · Odysseus 68 · Odin 80 · Wukong 78 · Thoth 48 · Act I 78 / Act II 65 · 5.2 turns · life you lose when you win 4.7 · AI holds back 24% of turns, attacks with 51% of its ready army*
**Meant to do:** ranks: kill an officer and a Soldier is promoted; Generals call in more Soldiers each turn; Li Jing makes promotions +2/+2; Nezha strikes three.
**Works:** Soldiers and Hounds flood the board and the Decree tax works.
**Doesn't:** Nezha, Li Jing and the Net are almost never cast, so the promotion engine has nothing to promote into most fights. It's a pile of 2/2s.
**I'd change:** the Generals' Soldier could instead be "+1 mana if you have 3+ Soldiers" (the host musters), or a playbook that offers Soldiers for officers. The promotion rule only works if officers arrive.

### Red Boy
*87% player wins (n 909) · Odysseus 88 · Odin 90 · Wukong 92 · Thoth 67 · Act I 92 / Act II 82 · 5.5 turns · life you lose when you win 2.9 · AI holds back 40% of turns, attacks with 36% of its ready army*
**Meant to do:** True Samadhi Fire punishes your healing; fire-carts (Imps) heat his breath; Red Boy burns your strongest every turn; Spearmen leave burning wounds.
**Works:** the healing punishment is a smart anti-heal rule.
**Doesn't:** Red Boy himself (3 mana) lands about once in 10 fights; without him the deck is Imps and Guards, and it's one of the easiest regulars in the game. The fuzz test also found a bug here: the spear-fire burn at the start of your turn left army members at 0 health on your battlefield (fixed in the PR).
**I'd change:** playbook to bring Red Boy out by turn 3–4 (offer Imps, which come back via Samadhi Guards anyway). That's the whole deck's payoff.

### The White Bone Spirit
*73% player wins (n 895) · Odysseus 74 · Odin 73 · Wukong 73 · Thoth 69 · Act I 73 / Act II 72 · 8.5 turns · life you lose when you win 4.2 · 5% of fights past 20 turns · AI holds back 40% of turns, attacks with 35% of its ready army*
**Meant to do:** her disguises give you guilt when killed; at 2 guilt the monk banishes your strongest. She herself must die three times.
**Works:** the guilt rule fires (disguises get played and killed), and it's thematic.
**Doesn't:** The Old Hag (3) is held almost every turn, and the Spirit herself (4) is almost never cast. So the "kill her three times" fight never happens, and with life 23 it's a long slog against 2/2s and 3/3s.
**I'd change:** engine plus lower life: she should arrive. E.g. each guilt you take gives her 1 mana. With her in play, life back to the high teens.

### The Yellow Wind Ridge
*79% player wins (n 867) · Odysseus 85 · Odin 74 · Wukong 89 · Thoth 47 · Act I 89 / Act II 70 · 5.5 turns · life you lose when you win 4.4 · AI holds back 35% of turns, attacks with 40% of its ready army*
**Meant to do:** everything charges; bats and the Yellow Wind Monster blind your army (can't block); Three-Sacrifice Gale punishes the blinded.
**Works:** fast and readable; Tigers shed their skin and come back.
**Doesn't:** the Monster (4) is almost never cast, so mass blindness and the Gale combo never happen. The Gale is held most turns because single blinds aren't worth it.
**I'd change:** playbook to save for the Monster then Gale the next turn. Gale at 1 mana so single blinds are worth it.

### Erlang Shen, the Three-Eyed (elite)
*72% player wins (n 504) · Odysseus 80 · Odin 90 · Wukong 69 · Thoth 59 · Act I 69 / Act II 76 · 6.5 turns · life you lose when you win 4.5 · AI holds back 22% of turns, attacks with 40% of its ready army*
**Meant to do:** every army member you play gets a predator one power stronger; every spell you cast grows their weakest; Erlang himself becomes the predator.
**Works:** the Third Eye works, and Hounds get played.
**Doesn't:** Erlang (4) is cast about once in 20 fights and the Three-Pointed Blade (3) about once in 30. The elite is its trump plus a pile of 2-drops.
**I'd change:** engine and playbook. Fitting: "whenever one of theirs becomes a predator, gain 1 mana next turn".

### Princess Iron Fan (elite)
*73% player wins (n 510) · Odysseus 75 · Odin 61 · Wukong 87 · Thoth 38 · Act I 87 / Act II 58 · 6.9 turns · life you lose when you win 3.2 · AI holds back 28% of turns, attacks with 42% of its ready army*
**Meant to do:** the fan blows your costliest army member (4+, or 3+ with a Fan Maiden) back into your deck every other turn; the Princess blows two on arrival.
**Works:** the fan fires, and it punishes big-card decks as designed (Iron Fan was 80–96% for Wukong last time, whose cards are cheap).
**Doesn't:** the Princess (4) lands rarely and the Palm-Leaf Guard (3) almost never. Against cheap-card heroes the whole rule does nothing.
**I'd change:** the fan also blows away your *newest* army member when nothing is costly enough, so cheap decks feel it too. Plus a playbook for the Princess.

### The Six-Eared Macaque (boss)
*75% player wins (n 577) · Odysseus 68 · Odin 59 · Wukong 92 · Thoth 52 · Act I 92 / Act II 60 · 5.2 turns · life you lose when you win 3.0 · AI holds back 25% of turns, attacks with 44% of its ready army*
**Meant to do:** he steals the top of your deck every turn (army members fight for him), copies your newest, and gains every keyword your army has.
**Works:** the best-working boss in this realm: steals happen every turn and the Macaque lands in about a quarter of fights.
**Doesn't:** starting life 9 makes it short; the copies depend entirely on your deck, so some fights he steals spells and has nothing.
**I'd change:** when he steals a non-army card, he gets 1 mana instead (the luggage is sold). Life up a little only after that.

### The Bull Demon King (boss)
*61% player wins (n 514) · Odysseus 69 · Odin 71 · Wukong 65 · Thoth 28 · Act I 65 / Act II 56 · 7.3 turns · life you lose when you win 5.5 · AI holds back 23% of turns, attacks with 40% of its ready army*
**Meant to do:** rage builds when his army survives combat damage; at 4 rage the King becomes the white bull (+4/+4, Bulldoze); Horned Vanguard hits harder alongside the bull.
**Works:** Buffalo Captains and Bull Guards play and build rage.
**Doesn't:** the King himself (5) and Horned Vanguard (4) are each cast about once in 25 fights, so the white bull never appears. Life 24 makes a long fight against 3/3s.
**I'd change:** at 4 rage the King charges in from hand or deck (as Fáfnir does at a full Hoard). The rage meter then is the countdown, which is exactly what the trump promises.

### The Buddha's Palm (boss)
*79% player wins (n 508) · Odysseus 84 · Odin 67 · Wukong 85 · Thoth 70 · Act I 85 / Act II 73 · 7.5 turns · life you lose when you win 4.4 · AI holds back 32% of turns, attacks with 34% of its ready army*
**Meant to do:** the 4th card you play each turn costs more (more with Fingers); the Palm comes down on their 5th turn and presses 3 a turn. Reworked in PR #105.
**Works:** the forced Palm on turn 5 guarantees the threat lands, which is why this boss works better than its neighbours. Stone Disciples grow.
**Doesn't:** the Mountain Warden (3) is held most turns. The tax hits Wukong (who plays many cards) much harder than other heroes.
**I'd change:** nothing now (Ben reworked it). Watch the per-hero split once Wukong's own runs are in.

## Thoth's realm

Same story as Wukong's realm: **no AI playbooks and no engines**, so the 3–5 cost cards that carry each deck's identity almost never get cast. The numbers today mostly measure their 1–2 drops.

### The Tomb Robbers
*62% player wins (n 890) · Odysseus 81 · Odin 69 · Wukong 74 · Thoth 49 · Act I 49 / Act II 75 · 6.9 turns · life you lose when you win 5.7 · AI holds back 36% of turns, attacks with 40% of its ready army*
**Meant to do:** cowards in numbers: while they outnumber you, they steal your items, modifiers or cards, Robbers get +1/+0 and Diggers can't be blocked. The Fence sells the loot for cards, and the Master of Thieves steals from your hand.
**Works:** Grave Robbers and Diggers come down fast and the "outnumber" check is a clean rule.
**Doesn't:** the Fence (3) and the Master of Thieves (4) are essentially never cast, so stolen goods never turn into anything. Torchlight is held most turns waiting for a damaged target.
**I'd change:** the engine is right there in the theme: "sell stolen goods: gain 1 mana for each stolen card (at most 2)". Torchlight deals 2 to anything, 4 to damaged, and the AI should cast it on 2-health targets.

### The Scorpions of Serket
*66% player wins (n 848) · Odysseus 75 · Odin 76 · Wukong 71 · Thoth 57 · Act I 57 / Act II 74 · 8.6 turns · life you lose when you win 6.2 · 5% of fights past 20 turns · AI holds back 51% of turns, attacks with 34% of its ready army*
**Meant to do:** every scorpion that dies or stings adds venom; at 5, Tefen kills your strongest and you lose 3. Handmaidens heal; the Scorpion King grows with venom; Sting spends venom to destroy.
**Works:** the venom pool fills and fires (Brood give 2 when they die); Sting gets cast. It's a good countdown rule.
**Doesn't:** the Handmaiden (3) and Scorpion King (4) are almost never cast. Life 22 is high for a deck of 1/2s and 3/2s, and the AI holds back with ready attackers half the time, which makes it slow.
**I'd change:** playbook to throw Brood at you (their death is the point), the King cast at 3+ venom, and life down a few once the King shows up.

### Servants of the Tomb
*67% player wins (n 900) · Odysseus 81 · Odin 83 · Wukong 87 · Thoth 52 · Act I 52 / Act II 84 · 9.0 turns · life you lose when you win 5.3 · 11% of fights past 20 turns · AI holds back 37% of turns, attacks with 28% of its ready army*
**Meant to do:** Shabti die in their masters' place; mummies heal fully each turn; the Embalming Priest and Mummy King grow the Shabti.
**Works:** the Shabti Oath and the Servants' "here I am!" trade work, and Tomb Mummies (3) do get cast.
**Doesn't:** the Mummy King (4) lands about once in 6 fights, and Waters of the Nile is held often. The heroes who meet it in Act II win more than 4 in 5; Thoth wins half, in long fights (one in nine runs past 20 turns).
**I'd change:** the Mummy King is the payoff: playbook to offer Shabti tokens (which already appear for free) to bring him by turn 4.

### The Crocodiles of Sobek
*68% player wins (n 900) · Odysseus 82 · Odin 90 · Wukong 86 · Thoth 50 · Act I 50 / Act II 86 · 8.6 turns · life you lose when you win 5.4 · 5% of fights past 20 turns · AI holds back 36% of turns, attacks with 33% of its ready army*
**Meant to do:** they drag your army members into the river (held, not killed) and grow fat on them; kill Sobek and the river gives everything back.
**Works:** Nile Crocodiles and Lurkers are played.
**Doesn't:** Priest of Sobek (3) is cast about once in 25 fights, Sobek (5) never in 900 fights, and Drag Below about once in 4. So the river is almost never filled and the "kill Sobek to get it back" fight never happens. The heroes who meet it in Act II win almost 9 times in 10; Thoth wins half.
**I'd change:** engine: "each army member in the river gives them 1 extra mana" (they feast), and a playbook to bring Sobek. That makes the river a growing threat and Sobek the target.

### The Jackals of Anubis
*37% player wins (n 948) · Odysseus 46 · Odin 46 · Wukong 52 · Thoth 25 · Act I 25 / Act II 48 · 9.0 turns · life you lose when you win 7.6 · 13% of fights past 20 turns · AI holds back 52% of turns, attacks with 29% of its ready army*
**Meant to do:** Anubis claims your dead into their graveyard; every soul makes the Jackals stronger; Jackal Guards grow and heal per claim; Wepwawet makes attackers unblockable; the Packleader leads souls into the Hall.
**Works:** it's by far the hardest regular in Thoth's realm, because the claimed souls snowball Jackals and Guards.
**Doesn't:** it's hard for the wrong reason. The AI holds back with ready attackers about half the time; in one trace it held back for 23 turns straight. Fights run long (the most 20-turn fights of any regular). Wepwawet (3) and the Packleader (4) are essentially never cast. The difficulty comes from a turtling wall of growing Guards, not from the pack hunting.
**I'd change:** a playbook with an attacking posture (Jackals have Charge; they should hunt), Wepwawet cast once two attackers are ready. Then re-measure; it will likely get harder but shorter, which is the right kind of hard.

### The Priests of Heka
*58% player wins (n 919) · Odysseus 80 · Odin 86 · Wukong 78 · Thoth 37 · Act I 37 / Act II 81 · 7.7 turns · life you lose when you win 5.2 · 5% of fights past 20 turns · AI holds back 28% of turns, attacks with 46% of its ready army*
**Meant to do:** curses on the cards in your hand: cursed cards cost 1 more, Cobras burn you for playing them, the Magician destroys a cursed card, the High Priest curses more each turn.
**Works:** Priests and Cobras play, and the curse tax reads well.
**Doesn't:** the Magician (3) and High Priest (4) are almost never cast. Curse of the Pharaoh is held most turns. The heroes who meet it in Act II win about 4 in 5 (Thoth, in Act I, 37%), and the curse rarely decides the fight.
**I'd change:** engine: "whenever you play a cursed card, they gain 1 mana" (the name feeds them). Then the Magician and High Priest arrive and cursing becomes a real squeeze.

### Ammit, the Devourer (elite)
*63% player wins (n 501) · Odysseus 63 · Odin 58 · Wukong 86 · Thoth 56 · Act I 56 / Act II 70 · 7.7 turns · life you lose when you win 4.2 · 5% of fights past 20 turns · AI holds back 35% of turns, attacks with 38% of its ready army*
**Meant to do:** each turn your most powerful army member is weighed against the feather (5 power, lighter with Guardians and dead Wailing Souls); if heavier, Ammit eats it for good and grows.
**Works:** the weighing is a strong, simple rule, and it's a real fight.
**Doesn't:** Ammit herself (4) lands about once in 16 fights and the Guardians of the Scales (3) are held most turns, so the feather rarely gets light enough to bite.
**I'd change:** Ammit is a "can only defend" 4/6 that needs to be on the board. Playbook to land her early. Wailing Souls should be thrown away freely (they lighten the feather when they die).

### The Great Sphinx (elite)
*72% player wins (n 466) · Odysseus 95 · Odin 92 · Wukong 94 · Thoth 48 · Act I 48 / Act II 94 · 6.8 turns · life you lose when you win 4.0 · AI holds back 8% of turns, attacks with 67% of its ready army*
**Meant to do:** each turn the Sphinx names a card type; play one and you draw, fail and you lose 2. The Sphinx guards until you fail a riddle; every failure grows the Sentinels.
**Works:** the riddle is a good idea and it fires.
**Doesn't:** the three heroes who meet it in Act II win about 95% of the time (Thoth, in Act I, about half). The deck is 7 "can only defend" Sentinels, a Sphinx that can only defend until you fail, and 5 Sphinx Guardians (3 mana) that are held almost every turn. It has almost no way to damage you. The riddle rewards you with cards most turns.
**I'd change:** Guardians to 2 mana and the AI casts them; fewer Sentinels (4 instead of 7). Failed riddles also wake the Sphinx *and* give the Guardians +1/+0. The riddle should cost more than it gives.

### Apophis, the Serpent of Chaos (boss)
*56% player wins (n 558) · Odysseus 73 · Odin 54 · Wukong 73 · Thoth 44 · Act I 44 / Act II 67 · 11.6 turns · life you lose when you win 6.4 · 17% of fights past 20 turns · AI holds back 52% of turns, attacks with 21% of its ready army*
**Meant to do:** every turn your strongest is Erased (loses name, keywords and abilities); Chaos Coils erase what they block; Apophis stops the sun boat on arrival and can never be destroyed, only driven back into the deck.
**Works:** Erase is a strong, thematic rule and fires every turn.
**Doesn't:** the longest fight in the game (about 11 turns, one in eight past 20) and one of the most passive: it attacks with only about 15% of what it could. Spawn of Apophis is held 2 per turn. Apophis (5) lands in about half the fights. It grinds rather than threatens.
**I'd change:** an attacking posture (Spawn are infinite; they should swarm), and Apophis rising on a fixed turn. A chaos boss should feel relentless, not stalled.

### Set, Lord of the Red Desert (boss)
*68% player wins (n 505) · Odysseus 59 · Odin 58 · Wukong 62 · Thoth 76 · Act I 76 / Act II 60 · 8.0 turns · life you lose when you win 5.1 · AI holds back 38% of turns, attacks with 50% of its ready army*
**Meant to do:** Set sunders your strongest (3+ cost) every turn; Beasts sunder your weakest when they hit; Storms damage your Bodies and Spirits; Set wrestles your strongest when he attacks.
**Works:** the sundering fires every turn and is a good fit for Thoth's own Sunder mechanic.
**Doesn't:** Set himself (5) is cast about once in 14 fights. Storms of the Desert are held more than once a turn, and Sandstorm too.
**I'd change:** Set arrives on a fixed turn (he's the boss), and the AI offers Beasts for him. The contest (wrestling) is a great moment that players almost never see.

### Sekhmet, the Eye of Ra (boss)
*66% player wins (n 527) · Odysseus 68 · Odin 81 · Wukong 79 · Thoth 57 · Act I 57 / Act II 76 · 5.8 turns · life you lose when you win 6.8 · AI holds back 17% of turns, attacks with 70% of its ready army*
**Meant to do:** every turn their army gets +1/+0 permanently but burns them 1 per army member (her rage costs her too); Lionesses hunt in prides; Sekhmet grows on deaths and falls asleep when you gain life (the red beer).
**Works:** the Eye of Ra is a fine self-limiting rule, and the Lionesses play every fight.
**Doesn't:** Sekhmet herself (5) was never cast in these runs, and the Bringer of Plague (3) almost never. So the red-beer counterplay, her whole story, never happens. It's a pride of 2/3s.
**I'd change:** Sekhmet arrives when her rage has burned them for a total of 5 (she comes to stop the slaughter), from hand or deck. Then the beer becomes your answer.

## Suggested order

1. An engine and AI playbook pass for the 32 opponents without one, following `tooling/bal/aipilot/README.md` (playbook, trace, posture sweep). For bosses: arrive on a fixed turn or trigger.
2. Rule fixes that don't depend on numbers: the Cicones' dawn earlier, the Sirens' pass-by, Cattle's double text, Circe's hint, the Lotus Titan.
3. Rerun this audit and only then tune numbers, including Odysseus's strength and Thoth's weakness.

## Rerun

```
tooling/bal/audit_2026-12/run_full.sh      # 64 shards, about 2.5 hours on 11 cores
python3 tooling/bal/audit_2026-11/st.py "tooling/bal/audit_2026-12/data/full_*.jsonl" e
cd tooling/bal/audit_2026-12 && python3 build_report.py   # summary.json + REPORT.md
node tooling/bal/audit_2026-12/dump_opp.js tooling/n1.html opponents_dump.md
node tooling/ut79_fuzz.js tooling/n1.html 8 <seed>
```
