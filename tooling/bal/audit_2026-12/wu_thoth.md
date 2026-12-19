# Thoth's realm

Same story as Wukong's realm: **no AI playbooks and no engines**, so the 3–5 cost cards that carry each deck's identity almost never get cast. The numbers today mostly measure their 1–2 drops.

## The Tomb Robbers
<!--S:The Tomb Robbers-->
**Meant to do:** cowards in numbers: while they outnumber you, they steal your items, modifiers or cards, Robbers get +1/+0 and Diggers can't be blocked. The Fence sells the loot for cards, and the Master of Thieves steals from your hand.
**Works:** Grave Robbers and Diggers come down fast and the "outnumber" check is a clean rule.
**Doesn't:** the Fence (3) and the Master of Thieves (4) are essentially never cast, so stolen goods never turn into anything. Torchlight is held most turns waiting for a damaged target.
**I'd change:** the engine is right there in the theme: "sell stolen goods: gain 1 mana for each stolen card (at most 2)". Torchlight deals 2 to anything, 4 to damaged, and the AI should cast it on 2-health targets.

## The Scorpions of Serket
<!--S:The Scorpions of Serket-->
**Meant to do:** every scorpion that dies or stings adds venom; at 5, Tefen kills your strongest and you lose 3. Handmaidens heal; the Scorpion King grows with venom; Sting spends venom to destroy.
**Works:** the venom pool fills and fires (Brood give 2 when they die); Sting gets cast. It's a good countdown rule.
**Doesn't:** the Handmaiden (3) and Scorpion King (4) are almost never cast. Life 22 is high for a deck of 1/2s and 3/2s, and the AI holds back with ready attackers half the time, which makes it slow.
**I'd change:** playbook to throw Brood at you (their death is the point), the King cast at 3+ venom, and life down a few once the King shows up.

## Servants of the Tomb
<!--S:Servants of the Tomb-->
**Meant to do:** Shabti die in their masters' place; mummies heal fully each turn; the Embalming Priest and Mummy King grow the Shabti.
**Works:** the Shabti Oath and the Servants' "here I am!" trade work, and Tomb Mummies (3) do get cast.
**Doesn't:** the Mummy King (4) lands about once in 6 fights, and Waters of the Nile is held often. The heroes who meet it in Act II win more than 4 in 5; Thoth wins half, in long fights (one in nine runs past 20 turns).
**I'd change:** the Mummy King is the payoff: playbook to offer Shabti tokens (which already appear for free) to bring him by turn 4.

## The Crocodiles of Sobek
<!--S:The Crocodiles of Sobek-->
**Meant to do:** they drag your army members into the river (held, not killed) and grow fat on them; kill Sobek and the river gives everything back.
**Works:** Nile Crocodiles and Lurkers are played.
**Doesn't:** Priest of Sobek (3) is cast about once in 25 fights, Sobek (5) never in 900 fights, and Drag Below about once in 4. So the river is almost never filled and the "kill Sobek to get it back" fight never happens. The heroes who meet it in Act II win almost 9 times in 10; Thoth wins half.
**I'd change:** engine: "each army member in the river gives them 1 extra mana" (they feast), and a playbook to bring Sobek. That makes the river a growing threat and Sobek the target.

## The Jackals of Anubis
<!--S:The Jackals of Anubis-->
**Meant to do:** Anubis claims your dead into their graveyard; every soul makes the Jackals stronger; Jackal Guards grow and heal per claim; Wepwawet makes attackers unblockable; the Packleader leads souls into the Hall.
**Works:** it's by far the hardest regular in Thoth's realm, because the claimed souls snowball Jackals and Guards.
**Doesn't:** it's hard for the wrong reason. The AI holds back with ready attackers about half the time; in one trace it held back for 23 turns straight. Fights run long (the most 20-turn fights of any regular). Wepwawet (3) and the Packleader (4) are essentially never cast. The difficulty comes from a turtling wall of growing Guards, not from the pack hunting.
**I'd change:** a playbook with an attacking posture (Jackals have Charge; they should hunt), Wepwawet cast once two attackers are ready. Then re-measure; it will likely get harder but shorter, which is the right kind of hard.

## The Priests of Heka
<!--S:The Priests of Heka-->
**Meant to do:** curses on the cards in your hand: cursed cards cost 1 more, Cobras burn you for playing them, the Magician destroys a cursed card, the High Priest curses more each turn.
**Works:** Priests and Cobras play, and the curse tax reads well.
**Doesn't:** the Magician (3) and High Priest (4) are almost never cast. Curse of the Pharaoh is held most turns. The heroes who meet it in Act II win about 4 in 5 (Thoth, in Act I, 37%), and the curse rarely decides the fight.
**I'd change:** engine: "whenever you play a cursed card, they gain 1 mana" (the name feeds them). Then the Magician and High Priest arrive and cursing becomes a real squeeze.

## Ammit, the Devourer (elite)
<!--S:Ammit, the Devourer-->
**Meant to do:** each turn your most powerful army member is weighed against the feather (5 power, lighter with Guardians and dead Wailing Souls); if heavier, Ammit eats it for good and grows.
**Works:** the weighing is a strong, simple rule, and it's a real fight.
**Doesn't:** Ammit herself (4) lands about once in 16 fights and the Guardians of the Scales (3) are held most turns, so the feather rarely gets light enough to bite.
**I'd change:** Ammit is a "can only defend" 4/6 that needs to be on the board. Playbook to land her early. Wailing Souls should be thrown away freely (they lighten the feather when they die).

## The Great Sphinx (elite)
<!--S:The Great Sphinx-->
**Meant to do:** each turn the Sphinx names a card type; play one and you draw, fail and you lose 2. The Sphinx guards until you fail a riddle; every failure grows the Sentinels.
**Works:** the riddle is a good idea and it fires.
**Doesn't:** the three heroes who meet it in Act II win about 95% of the time (Thoth, in Act I, about half). The deck is 7 "can only defend" Sentinels, a Sphinx that can only defend until you fail, and 5 Sphinx Guardians (3 mana) that are held almost every turn. It has almost no way to damage you. The riddle rewards you with cards most turns.
**I'd change:** Guardians to 2 mana and the AI casts them; fewer Sentinels (4 instead of 7). Failed riddles also wake the Sphinx *and* give the Guardians +1/+0. The riddle should cost more than it gives.

## Apophis, the Serpent of Chaos (boss)
<!--S:Apophis, the Serpent of Chaos-->
**Meant to do:** every turn your strongest is Erased (loses name, keywords and abilities); Chaos Coils erase what they block; Apophis stops the sun boat on arrival and can never be destroyed, only driven back into the deck.
**Works:** Erase is a strong, thematic rule and fires every turn.
**Doesn't:** the longest fight in the game (about 11 turns, one in eight past 20) and one of the most passive: it attacks with only about 15% of what it could. Spawn of Apophis is held 2 per turn. Apophis (5) lands in about half the fights. It grinds rather than threatens.
**I'd change:** an attacking posture (Spawn are infinite; they should swarm), and Apophis rising on a fixed turn. A chaos boss should feel relentless, not stalled.

## Set, Lord of the Red Desert (boss)
<!--S:Set, Lord of the Red Desert-->
**Meant to do:** Set sunders your strongest (3+ cost) every turn; Beasts sunder your weakest when they hit; Storms damage your Bodies and Spirits; Set wrestles your strongest when he attacks.
**Works:** the sundering fires every turn and is a good fit for Thoth's own Sunder mechanic.
**Doesn't:** Set himself (5) is cast about once in 14 fights. Storms of the Desert are held more than once a turn, and Sandstorm too.
**I'd change:** Set arrives on a fixed turn (he's the boss), and the AI offers Beasts for him. The contest (wrestling) is a great moment that players almost never see.

## Sekhmet, the Eye of Ra (boss)
<!--S:Sekhmet, the Eye of Ra-->
**Meant to do:** every turn their army gets +1/+0 permanently but burns them 1 per army member (her rage costs her too); Lionesses hunt in prides; Sekhmet grows on deaths and falls asleep when you gain life (the red beer).
**Works:** the Eye of Ra is a fine self-limiting rule, and the Lionesses play every fight.
**Doesn't:** Sekhmet herself (5) was never cast in these runs, and the Bringer of Plague (3) almost never. So the red-beer counterplay, her whole story, never happens. It's a pride of 2/3s.
**I'd change:** Sekhmet arrives when her rage has burned them for a total of 5 (she comes to stop the slaughter), from hand or deck. Then the beer becomes your answer.
