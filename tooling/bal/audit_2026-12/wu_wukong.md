# Sun Wukong's realm

All twelve opponents here have the same main problem: **no AI playbook and no engine.** With 2 mana a turn and nothing to ramp or offer for, they play their 1–2 cost cards and keep their 3–5 cost payoffs in hand. Every write-up below assumes that gets fixed first (see the cross-cutting section). Their win rates today describe decks that never play their best cards.

## The Spider Cave
<!--S:The Spider Cave-->
**Meant to do:** silk weakens your army members (-1/-0 each), three silk cocoons one (stays tapped), and the Matron eats what is cocooned. You shed silk by resting, keep it by attacking.
**Works:** the silk rule is clear and the spiderlings and Spinners apply it. Cocoon gets cast.
**Doesn't:** the Web-Weaver (3 mana) is cast about once in 25 fights and the Matron (4) almost never, so nothing ever eats a cocoon. The fight's threat is missing.
**I'd change:** a playbook that offers spiderlings for the Matron once something is cocooned, or an engine: "the brood feeds: gain 1 mana for each of your cocooned army members". Then judge.

## The Gold and Silver Horn Kings
<!--S:The Gold and Silver Horn Kings-->
**Meant to do:** the gourd calls one of your army members by name each turn; if it attacks or blocks, it's swallowed for good. Carriers add calls; killing a carrier steals the gourd.
**Works:** a great puzzle rule ("don't let the called one fight"), and the rope and bottle get cast.
**Doesn't:** the Silver Horn King (3) is cast about once in 9 fights and the Gold Horn King (4) almost never, so the "you take damage equal to its cost" payoff never happens. Starting life 20 makes it long.
**I'd change:** engine first (e.g. "each army member the gourd swallows gives them 1 mana"), which fits the myth. Then lower life if it's still long.

## The Heavenly Host
<!--S:The Heavenly Host-->
**Meant to do:** ranks: kill an officer and a Soldier is promoted; Generals call in more Soldiers each turn; Li Jing makes promotions +2/+2; Nezha strikes three.
**Works:** Soldiers and Hounds flood the board and the Decree tax works.
**Doesn't:** Nezha, Li Jing and the Net are almost never cast, so the promotion engine has nothing to promote into most fights. It's a pile of 2/2s.
**I'd change:** the Generals' Soldier could instead be "+1 mana if you have 3+ Soldiers" (the host musters), or a playbook that offers Soldiers for officers. The promotion rule only works if officers arrive.

## Red Boy
<!--S:Red Boy-->
**Meant to do:** True Samadhi Fire punishes your healing; fire-carts (Imps) heat his breath; Red Boy burns your strongest every turn; Spearmen leave burning wounds.
**Works:** the healing punishment is a smart anti-heal rule.
**Doesn't:** Red Boy himself (3 mana) lands about once in 10 fights; without him the deck is Imps and Guards, and it's one of the easiest regulars in the game. The fuzz test also found a bug here: the spear-fire burn at the start of your turn left army members at 0 health on your battlefield (fixed in the PR).
**I'd change:** playbook to bring Red Boy out by turn 3–4 (offer Imps, which come back via Samadhi Guards anyway). That's the whole deck's payoff.

## The White Bone Spirit
<!--S:The White Bone Spirit-->
**Meant to do:** her disguises give you guilt when killed; at 2 guilt the monk banishes your strongest. She herself must die three times.
**Works:** the guilt rule fires (disguises get played and killed), and it's thematic.
**Doesn't:** The Old Hag (3) is held almost every turn, and the Spirit herself (4) is almost never cast. So the "kill her three times" fight never happens, and with life 23 it's a long slog against 2/2s and 3/3s.
**I'd change:** engine plus lower life: she should arrive. E.g. each guilt you take gives her 1 mana. With her in play, life back to the high teens.

## The Yellow Wind Ridge
<!--S:The Yellow Wind Ridge-->
**Meant to do:** everything charges; bats and the Yellow Wind Monster blind your army (can't block); Three-Sacrifice Gale punishes the blinded.
**Works:** fast and readable; Tigers shed their skin and come back.
**Doesn't:** the Monster (4) is almost never cast, so mass blindness and the Gale combo never happen. The Gale is held most turns because single blinds aren't worth it.
**I'd change:** playbook to save for the Monster then Gale the next turn. Gale at 1 mana so single blinds are worth it.

## Erlang Shen, the Three-Eyed (elite)
<!--S:Erlang Shen, the Three-Eyed-->
**Meant to do:** every army member you play gets a predator one power stronger; every spell you cast grows their weakest; Erlang himself becomes the predator.
**Works:** the Third Eye works, and Hounds get played.
**Doesn't:** Erlang (4) is cast about once in 20 fights and the Three-Pointed Blade (3) about once in 30. The elite is its trump plus a pile of 2-drops.
**I'd change:** engine and playbook. Fitting: "whenever one of theirs becomes a predator, gain 1 mana next turn".

## Princess Iron Fan (elite)
<!--S:Princess Iron Fan-->
**Meant to do:** the fan blows your costliest army member (4+, or 3+ with a Fan Maiden) back into your deck every other turn; the Princess blows two on arrival.
**Works:** the fan fires, and it punishes big-card decks as designed (Iron Fan was 80–96% for Wukong last time, whose cards are cheap).
**Doesn't:** the Princess (4) lands rarely and the Palm-Leaf Guard (3) almost never. Against cheap-card heroes the whole rule does nothing.
**I'd change:** the fan also blows away your *newest* army member when nothing is costly enough, so cheap decks feel it too. Plus a playbook for the Princess.

## The Six-Eared Macaque (boss)
<!--S:The Six-Eared Macaque-->
**Meant to do:** he steals the top of your deck every turn (army members fight for him), copies your newest, and gains every keyword your army has.
**Works:** the best-working boss in this realm: steals happen every turn and the Macaque lands in about a quarter of fights.
**Doesn't:** starting life 9 makes it short; the copies depend entirely on your deck, so some fights he steals spells and has nothing.
**I'd change:** when he steals a non-army card, he gets 1 mana instead (the luggage is sold). Life up a little only after that.

## The Bull Demon King (boss)
<!--S:The Bull Demon King-->
**Meant to do:** rage builds when his army survives combat damage; at 4 rage the King becomes the white bull (+4/+4, Bulldoze); Horned Vanguard hits harder alongside the bull.
**Works:** Buffalo Captains and Bull Guards play and build rage.
**Doesn't:** the King himself (5) and Horned Vanguard (4) are each cast about once in 25 fights, so the white bull never appears. Life 24 makes a long fight against 3/3s.
**I'd change:** at 4 rage the King charges in from hand or deck (as Fáfnir does at a full Hoard). The rage meter then is the countdown, which is exactly what the trump promises.

## The Buddha's Palm (boss)
<!--S:The Buddha's Palm-->
**Meant to do:** the 4th card you play each turn costs more (more with Fingers); the Palm comes down on their 5th turn and presses 3 a turn. Reworked in PR #105.
**Works:** the forced Palm on turn 5 guarantees the threat lands, which is why this boss works better than its neighbours. Stone Disciples grow.
**Doesn't:** the Mountain Warden (3) is held most turns. The tax hits Wukong (who plays many cards) much harder than other heroes.
**I'd change:** nothing now (Ben reworked it). Watch the per-hero split once Wukong's own runs are in.
