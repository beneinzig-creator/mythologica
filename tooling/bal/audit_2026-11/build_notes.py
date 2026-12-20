#!/usr/bin/env python3
"""Writes notes.json (all report prose) for gen_report.py. Numbers quoted in the prose come from results_c.json
(final run, stance-aware bot, 7,200 runs) and the forced-inclusion check; tables and charts are generated."""
import json, os
from notes_static import BOTS, METHOD, APPENDIX
from notes_flow import FLOW
H = os.path.dirname(os.path.abspath(__file__))

SUMMARY = '''<header class="top"><p class="eyebrow">Balance audit · 27 November 2026 · read-only, no game changes</p>
<h1>Mythologica balance audit</h1>
<p class="lede">The game played itself 7,200 times, about 115,000 fights in all. That covered every hero, every act, every enemy and nearly every card, with a test bot rebuilt to play properly first. Below: what's strong, what's weak, why, and what to change first.</p></header>
<section id="summary"><h2>The short version</h2>
<div class="key">
<div><b>The old test bot was the biggest problem</b><p>It never used defense form and never cast about a fifth of the cards. The rebuilt bot wins 71% of Act I fights against the old bot's 39%. Earlier balance passes were tuned against that weak player, so a good player has an easier time than the old numbers suggested.</p></div>
<div><b>Wukong is clearly the strongest hero</b><p>He is also the one that has had recent design work, so he&rsquo;s the model, not a target for nerfs. Wukong wins 70% of all fights; the other three win 48–52%. Wukong is the only hero whose runs often get through with no losses (28 of 600 beat the Beast; the others managed 0). Peaches, Feint and Slip Away give extra mana on top of the 2 per turn everyone gets, and no other hero can do that.</p></div>
<div><b>Odysseus and Thoth fall away in Act III</b><p>They win about 30% of Act III fights; Odin and Wukong win 55–60%. Hidden per-hero tables give every Act III enemy +6 life against Odysseus and Thoth but −3 against Odin. Those numbers were set against the old bot.</p></div>
<div><b>Cheap cards that act now beat expensive set-up</b><p>Everyone gets a flat 2 mana a turn. So 0–2 cost army members, cheap removal and card draw sit at the top of every list. The bottom is full of 3–4 cost modifiers, items and set-up spells that need a board you rarely have yet.</p></div>
<div><b>A few enemies are far off</b><p>Too easy: the Prophets of Baal (82% wins), the Crocodiles of Sobek (88%), the Scorpions of Serket (86%), Loki's Court (84%) and the White Bone Spirit (91%). Too hard: the Jotnar (30%), the Watchers (19%) and Fenrir's Brood (38%). Charybdis is close to unbeatable for Odin and Thoth (3% and 2%) but easy for Wukong (89%).</p></div>
<div><b>No crashes or stuck fights</b><p>115,000 fights ran with zero errors. The main design debt is the hidden per-hero enemy adjustments, which go against the "nothing hidden" rule and now point the wrong way.</p></div>
</div>
<p><a href="#plan">Jump to the prioritised plan</a> · <a href="#bot">How the bot was improved</a> · <a href="#enemies">Enemies</a></p>
</section>'''

TOC = '<nav class="toc" aria-label="Sections"><a href="#summary">Summary</a><a href="#bot">Bot</a><a href="#method">Method</a><a href="#heroes-overview">Heroes</a><a href="#cost">Cost</a><a href="#ody">Odysseus</a><a href="#odin">Odin</a><a href="#wukong">Wukong</a><a href="#thoth">Thoth</a><a href="#enemies">Enemies</a><a href="#flow">Flow plans</a><a href="#plan">Plan</a></nav>'

OVERVIEW_INTRO = 'Share of fights won by the improved bot at each stage. Lost fights don&rsquo;t end the run in the sim, so later stages include decks that lost earlier. The numbers are for comparing heroes and stages, not real run win rates.'
OVERVIEW_AFTER = '''<p class="cap">About 7,200 fights per hero per act. Each number is within about ±2–4 points.</p>
<p>Two things stand out. Wukong leads at every stage and is the only hero above 60% in Act III. And each hero&rsquo;s curve has its own shape. Odin is the only hero who does <em>better</em> against Act I elites (about 80%) than against Act I regular fights (about 50%), because his elites (the Norns and Fáfnir) are softer than his regulars. Thoth wins 75–78% of Act I regular fights but drops to 29–50% in Act II, and Odysseus drops from about 60% in Act II to 21–40% when Act III starts.</p>'''

COST = '''<p>Every hero gets 2 mana per turn, with no ramp. A 3- or 4-cost card can only be played by offering an army member or by using one of the few mana cards (Fehu, Peaches, Pythia, Iphigenia). So a cheap card that puts something on the board straight away is worth more than its printed numbers suggest.</p>
<p>That shows up for all four heroes in the same way. <b>Army members costing 0–2 are the best group</b>, at +1.2 to +1.8 points above a typical card. <b>Cards costing 3 or more are below typical for every hero</b>, from −0.6 to −1.5. The worst group for Odysseus and Odin is expensive non-army cards: modifiers, items and set-up spells. The pattern is milder than the first sims suggested, because once the bot used defense form, some sturdy 3–4 cost bodies (Ajax, Brasidas, Sleipnir) became good. But it is the same everywhere: the expensive version of an effect is usually the weak one.</p>'''

HEROES = {
'ody': dict(
theme='''<b>Odysseus</b> has three archetypes. <b>Raiders</b> are cheap attackers that get +1 power on the attack. <b>Offerings</b> are fodder you sacrifice for mana, cards and damage. <b>Phalanx</b> members get +2 power in defense form. With the improved bot all three are about level on average, and Odysseus wins 48% of all fights (regular fights: Act I 70%, Act II 60%, Act III 30%). The card pool splits cleanly: the army members of all three archetypes are good, and their <em>support cards</em> (Banner, Spear of Ares, Phalanx Doctrine, Drill, Bastion, Shield of Achilles, Hecatomb, the altars) are almost all C or D.''',
arch_html='''<p>The archetypes hold together on the board but not in their support cards. A Raider deck wants the cheap Raiders and nothing else. An Offering deck wants Sacred Ox, Camp Follower and Iphigenia, not the engine permanents. Phalanx works through its sturdy members (Ajax, Brasidas, Athena&rsquo;s Owl) and defense form itself, not through the Phalanx spells and modifiers.</p>''',
top_html='''<ul class="tight">
<li><b>Harbor Harrier (+4.6), Ithacan Raider (+3.3), Cicone Corsair (+3.0), Thessalian Rider (+2.5).</b> Two-power Raiders for 1–2 mana. They come down on turn one or two, attack at once for 3 with the Raider bonus, and trade evenly with most enemy cards at a fraction of the cost. The second check confirmed it: one extra Ithacan Raider in the starting deck adds about 5 points of Act I win rate, and a Harbor Harrier about 3.</li>
<li><b>Sacred Ox (+3.1) and Camp Follower (+3.1).</b> Offering fodder for 1 and 0 mana. Offering one gives mana back, so these let you cast a 3–4 cost card on turn two or three, which is otherwise impossible at 2 mana a turn.</li>
<li><b>Iphigenia (+3.4).</b> 3 mana for a 2/4 that, when offered, gives 3 mana and draws 2 cards. She pays herself back and refills your hand. This is what an Offering payoff should look like.</li>
<li><b>Ajax the Great (+2.9) and Brasidas (+2.3).</b> A 3/9 wall, and a 2/5 that gives the Phalanx +1/+1 permanently. In defense form they hold the line on their own. These were near the bottom with the old bot, which never used defense form.</li>
</ul>''',
bottom_html='''<ul class="tight">
<li><b>Hecatomb (−4.5; second check −8.1).</b> Offer an army member, draw 2, for 2 mana. You lose a body <em>and</em> your whole turn&rsquo;s mana. Other offer effects give mana back; this one doesn&rsquo;t, so it is the worst card in the pool.</li>
<li><b>Banner of the Argives (−2.6), Spear of Ares (−2.4), Sack of Ismarus (−2.2), Charge of the Amazons (−1.6).</b> Raider support that costs 2–4 mana and only pays off with three or more Raiders on the board. On the turn you cast it, nothing attacks. The bot still picks Charge of the Amazons 82% of the time it&rsquo;s offered.</li>
<li><b>Phalanx Doctrine (−2.7), Phalanx Drill (−2.4), Shield of Achilles (−2.6), Bastion of Sparta (−2.2), Aspis Wall (−1.6).</b> Phalanx support: small, slow bonuses for a full turn&rsquo;s mana. Defense form already gives +2/+2 for free, so the extra +1 rarely changes a fight.</li>
<li><b>Hoplite Captain (−2.4), Gatekeeper of Mycenae (−2.3), Diomedes (−3.4), Bull of Poseidon (−3.4).</b> 3–4 mana bodies with no strong ability. Two 2-cost Raiders cost the same and do more. Bull of Poseidon draws a card when it dies, which Faithful Argus does for 1 mana.</li>
<li><b>Asclepius&rsquo; Salve (−2.5).</b> Heal 4 on one army member: almost never the difference in a fight.</li>
</ul>''',
recs_html='''<ol class="tight">
<li><b>Hecatomb: add &ldquo;gain 2 mana&rdquo;</b> (Offer one of your army members, gain 2 mana, draw 2 cards). It then matches the other offer cards and becomes a real Offering engine. Expected: from about −4.5 to around 0.</li>
<li><b>Raider support costs 1 less:</b> Banner of the Argives 3→2, Spear of Ares 3→2, Sack of Ismarus 4→3, Charge of the Amazons 2→1. Expected: each moves up about 1.5–2.5 points, into B. Raiders get payoffs worth building toward.</li>
<li><b>Phalanx Doctrine: cost 2→1, and &ldquo;+1 power&rdquo; → &ldquo;+1/+1&rdquo;</b> for members in defense form. <b>Phalanx Drill 3→2. Bastion of Sparta 4→3.</b> Expected: C/D → B.</li>
<li><b>Hoplite Captain 4→3 mana; Gatekeeper of Mycenae 3→2.</b> Bull of Poseidon: keep the cost, make it 3/4. Mid-cost bodies are what Odysseus lacks between the 2-drops and Ajax.</li>
<li><b>Act III: remove the hidden +6 life / +1 attack Odysseus gets</b> (A3H ody [6,1,0] → [0,0,0]; A3HB ody +6 → 0). This is the main reason Odysseus wins only about 30% in Act III. See the plan.</li>
</ol>'''),
'odin': dict(
theme='''<b>Odin</b> has three archetypes. <b>Berserkers</b> pay life (Blood price, Carve, self-damage) and hit hard while Wounded. <b>Valhalla</b> cards trigger when your army members die. <b>Runes</b> are cheap permanents paid for with life. Overall Odin wins 52% of fights and is the steadiest hero across acts (regular fights: Act I 52%, Act II 57%, Act III 54%). <b>Valhalla and Runes carry him. Berserkers are the weakest archetype in the game:</b> its big bodies are almost all D.''',
arch_html='''<p>Valhalla holds together well: cheap bodies that are worth something when they die, plus Sleipnir and Valkyrie on top. Runes work through the cheap ones (Fehu, Tiwaz, Othala, Uruz, Algiz). The 4-mana Rune pieces (Raven Banner, Yggdrasil) don&rsquo;t pay off. The Berserker plan fights itself: it asks you to lose life to get stronger, but its 3–5 mana bodies arrive too late to make that worth it.</p>''',
top_html='''<ul class="tight">
<li><b>Thegn of the Hall (+3.5).</b> 1 mana, 1/2, draws a card when it dies. It trades with anything early and replaces itself, and it&rsquo;s the best Valhalla starter. The bot picks it 98% of the time.</li>
<li><b>Sleipnir (+3.3), Valkyrie (+2.6), Brynhild (+1.7).</b> Fliers. Few enemy decks block in the air, so these deal damage every turn.</li>
<li><b>Fehu (+2.2), Othala (+1.6), Uruz and Algiz (+1.5).</b> 1–2 mana Runes that keep working every turn. Fehu&rsquo;s extra mana each turn is a 50% increase on the 2-mana budget. Tiwaz also scores well in the main model (+2.7), but the second check didn&rsquo;t confirm it (−3.5 in Act I), so treat it as average.</li>
<li><b>Last Stand of the Doomed (+2.5).</b> Your army gets +2/+2 (+3/+3 while Wounded) for 2 mana, at instant speed. It wins a whole combat.</li>
<li><b>Bragi (+2.4) and Einherjar Warrior (+2.1).</b> Card draw that scales with Runes, and a 2-drop whose death damages the whole enemy army.</li>
</ul>''',
bottom_html='''<ul class="tight">
<li><b>Blood-Drinker (−3.4; second check −5.5).</b> A 4/4 for 3 mana that deals 3 damage to you. Losing 3 of your 20 life every time is too steep for a body that trades with one enemy 3-drop.</li>
<li><b>Mead-Hall Fury (−3.5).</b> A 3-mana modifier giving +1/+1 to Bloodlust or Battle-rage members. It does nothing the turn you cast it, and most of those members are themselves weak.</li>
<li><b>Skull-Cleaver (−3.0), Bödvar Bjarki (−3.2), Starkad (−2.7), Ulf (−2.3).</b> 4–5 mana Berserker bodies. At 2 mana a turn they need one or two offers to cast, and when they land they are a big body with no immediate effect.</li>
<li><b>Skull-Splitter (−2.0).</b> 4 mana for 6 damage plus 2 to yourself. Gungnir&rsquo;s Throw does most of that for 2.</li>
<li><b>Raven Banner (−2.1) and Idunn&rsquo;s Apples (−2.6).</b> 3–4 mana permanents with small ongoing effects.</li>
</ul>''',
recs_html='''<ol class="tight">
<li><b>Blood-Drinker: &ldquo;deal 3 damage to you&rdquo; → &ldquo;deal 1 damage to you&rdquo;</b> (still enough to make you Wounded sooner). Expected: D → B.</li>
<li><b>Berserker bodies cost 1 less:</b> Skull-Cleaver 4→3, Bödvar Bjarki 4→3, Ulf 4→3, Starkad 5→4. This gives the archetype a curve that fits 2 mana a turn. Expected: +1.5–2.5 each.</li>
<li><b>Mead-Hall Fury: cost 3→2, and it also gives +1/+0 to all your army members while you are Wounded.</b> It then helps on the turn you cast it.</li>
<li><b>Skull-Splitter: cost 4→3.</b> Idunn&rsquo;s Apples 3→2. Raven Banner 4→3.</li>
<li><b>Act III:</b> Odin&rsquo;s hidden −3 life on Act III enemies and −7/−9 on two generals made sense against the old bot. With good play he doesn&rsquo;t need them. Set them to 0 together with the other heroes&rsquo; tables.</li>
</ol>'''),
'wukong': dict(
theme='''<b>Sun Wukong</b> has three archetypes. <b>Clones</b> make Spare Hairs and cheap monkeys. <b>Staff</b> builds Momentum from playing many cards in a turn. <b>Trickster</b> brings Peaches (+1 mana), tricks and card flow. Wukong wins 70% of fights (regular fights: Act I 83%, Act II 64%, Act III 60%) and is the strongest hero at every stage. The reason is mana. Peaches, Feint, Slip Away and Nimble Footwork add mana or cut costs, so Wukong plays 3–5 cards a turn while everyone else plays 1–2. (An earlier version of this report said his Act I enemies had hidden life cuts. That was wrong: those tables are already empty in the live game.)''',
arch_html='''<p>Trickster is the strongest archetype (Peach Tree, Cloud Rider, Slip Away, Juggler, Drum-Beater). Clones are solid. <b>Staff is the weak one.</b> Its damage spells (Heaven-Splitting Blow, Myriad Staffs, Flurry of Blows, Somersault Strike) and Ruyi Jingu Bang all land in C/D. They need a big Momentum count, and the cheap creatures already win the fight before that builds up.</p>''',
top_html='''<ul class="tight">
<li><b>Cloud Rider (+7.0).</b> The single best-measured card in the game: 2 mana, 2/2, flying, draws a card when it dies. It attacks over most boards and replaces itself.</li>
<li><b>Immortal Peach Tree (+5.7).</b> For 2 mana, every turn you gain 2 life and a Peach (+1 mana). That&rsquo;s a permanent 50% mana boost with healing on top. The second check confirmed it: one extra copy adds about 5 points of Act I win rate, even for a hero already winning 83% there.</li>
<li><b>Zhu Bajie (+4.8) and Hair-Born Legion (+4.4).</b> A 3/3 or a 2/3 for 2 mana that also adds a Peach or two Spare Hairs to your hand. They come with a free card.</li>
<li><b>Slip Away (+4.2), Feint (+2.4), Heavenly Wine (+2.1).</b> 0-cost cards that draw or save mana. They fuel Momentum for nothing.</li>
<li><b>Drum-Beater (+2.8), Acrobat (+2.2), Juggler (+2.3).</b> 1–2 mana monkeys that grow or deal damage whenever Momentum rises.</li>
</ul>''',
bottom_html='''<ul class="tight">
<li><b>Monkey Sentry (−3.0).</b> A 1/4 that can only defend. Wukong wins by attacking with many small monkeys, so a body that never attacks is a wasted slot.</li>
<li><b>Tang Sanzang (−2.4) and Equal to Heaven (−2.3).</b> A 1/3 that draws when you play your 3rd card of a turn, and a 4-mana 3/5. Both are slow, and Wukong already draws plenty.</li>
<li><b>Whirlwind Vanguard (−2.2).</b> A 2/1 that grows with Momentum but dies to almost any blocker first.</li>
<li><b>Ruyi Jingu Bang (−2.1).</b> A 2-mana modifier that strikes on your 3rd, 6th and 9th card. It&rsquo;s too slow to matter before the monkeys have already won.</li>
<li><b>Great Wall Monkey (−2.0), Orchard Raid (−2.1), Sha Wujing (−1.9).</b> Defensive or slow value in a hero who wins on tempo.</li>
</ul>''',
recs_html='''<ol class="tight">
<li><b>No nerf planned.</b> Per Ben&rsquo;s direction, Wukong stays as he is. He is the model for how the other heroes should feel, and the plan is to raise them to his level.</li>
<li><b>Monkey Sentry: drop &ldquo;can only defend&rdquo;, or make it 2/4.</b> Tang Sanzang: draw on your 2nd card instead of the 3rd. These two only need a nudge.</li>
<li><b>Staff payoffs: Ruyi Jingu Bang cost 2→1. Heaven-Splitting Blow and Myriad Staffs: count Momentum +1.</b> Makes the Staff deck a real alternative to Trickster without raising Wukong&rsquo;s overall power much.</li>
</ol>'''),
'thoth': dict(
theme='''<b>Thoth</b> has three archetypes. <b>Sundered</b> splits army members into Body and Spirit: removal for enemies, value for your own. <b>Scribes</b> Inscribe glyphs (keywords, +1/+1) onto your own members. <b>Recorder</b> Foresees and Records the enemy&rsquo;s cards. Thoth wins 49% of fights: very strong in Act I (76% of regular fights), weak in Act II (29–50%) and Act III (25–38%). Sundered and Scribes hold together. <b>Recorder is the weakest archetype</b>, though the bot can&rsquo;t use the information Foresee gives it, so part of that is the bot.''',
arch_html='''<p>Sundered works because its spells are cheap removal: Parting of Souls, Scattering of the Pieces, Devouring Jaws. Its <em>reunite</em> half is the weak part (Reunion, Book of Gates, Gate of the Duat, Akh). Scribes work through cheap, immediate buffs (Apprentice Scribe, Reed Pen, Ink of Seshat, Ankh of Life). Recorder&rsquo;s cheap creatures (Ibis, Baboon, Watcher at the Gate) are fine. Its payoffs (Judge of Words, The All-Seeing Scribe, Recorded History, Senet) are not.</p>''',
top_html='''<ul class="tight">
<li><b>Apprentice Scribe (+4.6).</b> 2 mana for a 1/3 that gives an army member +1/+1 permanently. That&rsquo;s two bodies&rsquo; worth of stats for one card, and it&rsquo;s picked 93% of the time.</li>
<li><b>Ankh of Life (+4.3).</b> A 2-mana amulet: +1/+1 and Draining (life gain on damage). The main model rates it highly over whole runs, but the Act I-only second check came out level (−0.5). Its life gain probably matters more in the longer Act II and III fights. Treat it as good, not proven top-tier.</li>
<li><b>Scattering of the Pieces (+4.0), Parting of Souls (+3.4), Devouring Jaws (+2.7).</b> Removal. Scattering Sunders every enemy member that costs 2 or less. Against the swarm decks most realms field, that clears the board.</li>
<li><b>Body-Keeper (+3.8), Reed Pen (+3.3), Names of the Dead (+3.1).</b> A 1-mana 1/3 that makes your Bodies hit for +2, a free Flying glyph, and card advantage from your graveyard.</li>
</ul>''',
bottom_html='''<ul class="tight">
<li><b>Reunion in the Field of Reeds (−4.0).</b> It reunites your <em>own</em> Body and Spirit pairs. Two bodies become one again, so you lose an army member for +1/+1 and a card. The second check agrees: one extra copy costs about 6 points of Act I win rate.</li>
<li><b>Book of Gates (−3.5).</b> A 3-mana modifier that only pays off on future Sunders.</li>
<li><b>Senet with the Moon (−2.8).</b> An extra turn for 3 mana. The bot can&rsquo;t plan an extra turn well, so treat this one as unmeasured.</li>
<li><b>Judge of Words (−2.8), The All-Seeing Scribe (−2.1), Recorded History (−2.1).</b> Recorder payoffs costing 4–5 mana, or effects that only matter later.</li>
<li><b>Amulet of Words (−2.4).</b> It moves glyphs onto an amulet: a clever rule with almost no effect in a fight.</li>
</ul>''',
recs_html='''<ol class="tight">
<li><b>Remove Thoth&rsquo;s hidden Act III boosts</b> (A3H thoth +6 life → 0; A3HG thoth generals +8 / +7 → 0; A3HB thoth Beast +6 → 0). Expected: Act III from about 30% to about 40–45%.</li>
<li><b>Reunion in the Field of Reeds: reunited members get +2/+2 (not +1/+1), and the cost drops 2→1.</b> Expected: from D up to about B.</li>
<li><b>Book of Gates 3→2. Gate of the Duat: 1 damage → 2 damage.</b></li>
<li><b>Recorder payoffs cheaper:</b> Judge of Words 4→3, The All-Seeing Scribe 5→4. Recorded History: also draws a card.</li>
<li><b>Act II:</b> Thoth falls hardest when visiting other realms (Charybdis 2%, Spider Cave 35%, Gold and Silver Horn Kings 20%). Of the four, he most needs a cheap answer to swarms and bounces. Scattering of the Pieces already does this well, so consider moving it from Rare to Uncommon so it turns up more often.</li>
</ol>'''),
}

ENEMY_INTRO = '''<p>The bars show each opponent&rsquo;s <b>gap</b>: actual win rate minus the win rate expected against an average opponent at the same stage, for the same hero. Red means harder than expected, green easier. The numbers come from the normally drafted runs (2,400 per hero). A gap within ±8 is within normal spread. All three bots (old, improved without defense form, final) agree on the direction for almost every opponent flagged below. The full by-hero numbers are in the tables.</p>'''

ENEMY_AFTER = '''<h3>Too easy</h3>
<ul class="tight">
<li><b>The Prophets of Baal</b> (Act III regular, 82% won, +38; old bot +19). The deck damages itself. Prophet of Baal (1/2) takes 1 damage every turn, the Altar of Carmel deals 1 to each other member every turn, and Dancers hurt themselves when they attack. Half the army dies to its own rules. <i>Fix:</i> Prophet of Baal 1/2 → 1/3, and the Altar only damages members with 2+ health left. Expected: about 55–60%.</li>
<li><b>The Crocodiles of Sobek</b> (Act I/II regular, 88%, +25). Built to block: Nile Crocodiles are strong only in defense form, and Lurkers and Sobek drag attackers under. Players simply don&rsquo;t attack into it and build up instead. <i>Fix:</i> Nile Crocodile gets +1/+0 when attacking too, and Jaws of Sobek drags one damaged member each turn. Expected: about 65%.</li>
<li><b>The Scorpions of Serket</b> (86%, +24). Six 1/1 Scorpion Brood die to anything, and the venom pool needs 7 to sting. <i>Fix:</i> sting at 5 venom; Brood 1/1 → 1/2.</li>
<li><b>Loki&rsquo;s Court</b> (84%, +22). Mostly 2/2s and tricks. Sly Imp&rsquo;s power/health swap often helps the player (a 1/3 sentinel becomes 3/1). <i>Fix:</i> Sly Imp 2/2 → 2/3 and its swap targets the strongest member <em>with more power than health</em>; life 13 → 16.</li>
<li><b>The White Bone Spirit</b> (91%, +21). No spells or removal, only bodies. Guilt needs 3 kills before anything happens. <i>Fix:</i> guilt triggers at 2; add 2 copies of a removal spell; life 17 → 19.</li>
<li><b>Set, Jörmungandr, the Bull Demon King</b> (guardians, 77–81%, +16 to +20). Set&rsquo;s trump only Sunders members costing 3+, so cheap decks ignore it. Jörmungandr has only 11 life. The Bull Demon King&rsquo;s rage needs 6 survived hits. <i>Fixes:</i> Set&rsquo;s Dismemberment hits cost 2+; Jörmungandr life 11 → 15; Bull rage 6 → 4.</li>
<li><b>Circe</b> (elite, 82%, +19), <b>Beelzebub</b> (Act III elite, 58%, +14), <b>the Pairikas</b> (+13): mild. +2–3 life each.</li>
</ul>
<h3>Too hard</h3>
<ul class="tight">
<li><b>The Jotnar</b> (Odin&rsquo;s realm, 30% won by every hero, −33; old bot −14). Five Rime-Witches each give your whole army −1/−0, Frost Thralls are 2/3 for 1 mana, and Hill Giants (3/5, Resilient) grow with every winter. Cheap, sturdy and debuffing at once. <i>Fix:</i> Frost Thrall 2/3 → 1/3, and the winter caps at 2 instead of 3. Expected: about 50%.</li>
<li><b>The Watchers</b> (Act III regular, 19%, −25). Fliers that grow with hand size, a trump that draws a card whenever you cast a spell, Kokabiel drawing 2, and Forbidden Charm for −4/−4. They out-draw and out-fly you. <i>Fix:</i> Forbidden Arts draws at most 1 a turn (not 2); Teacher of Charms grants Flying only. Expected: about 35%.</li>
<li><b>Fenrir&rsquo;s Brood</b> (38%, −24). Ten wolves that grow when their packmates die, a trump growing the weakest wolf every turn, and Fenrir 5/5 growing each turn. Only 6 life, but the bot can&rsquo;t reach it through the swarm. <i>Fix:</i> The Pack Grows triggers every second turn.</li>
<li><b>Charybdis</b> (guardian; Odin 3%, Thoth 2%, Odysseus 42%, Wukong 89%). Every third turn the whirlpool returns both armies to hand and drains 2. Decks built around 3–4 cost members can&rsquo;t rebuild; Wukong replays 0–1 cost monkeys at once. <i>Fix:</i> the whirlpool returns only army members that cost 2 or less, or comes every 4th turn. Either narrows the 87-point gap between heroes.</li>
<li><b>Princess Iron Fan</b> (elite; Odin 12%, Odysseus 27%, Wukong 80%) and <b>Ammit</b> (elite; Odin 16%). Both punish expensive members every turn (blown back to the deck, or eaten for good). <i>Fixes:</i> the fan blows only members costing 4+; Ammit&rsquo;s feather starts at 5.</li>
<li><b>The Spider Cave</b> (Odin 10%, Odysseus 32%, Thoth 35%, Wukong 77%). Silk shuts down big members, and non-Wukong decks rely on them. <i>Fix:</i> Silk-Spinner puts 1 silk (not 2) per turn.</li>
<li><b>The Wild Hunt</b> (guardian, −18), <b>Azazel</b> and <b>Lilith</b> (Act III elites, −10/−11), and <b>Mastema&rsquo;s Spirits</b> (−12): mild. −2 to −3 life each.</li>
<li><b>Polyphemus, the Dwarven Forge, Muspelheim</b> (−20 to −23) are only clearly hard with the final bot, and they are home-realm fights (Odysseus, Odin). Recheck them after the hidden Act I life cuts are removed, since those cuts change the baseline.</li>
</ul>
<h3>Fight length</h3>
<p>Most fights take 6–10 turns. Three drag: <b>Hector</b> (16 turns on average, 39% past turn 20), <b>Hrungnir</b> (16 turns, 33%) and <b>the Beast of the Sea</b> (16 turns, 37%). With defense form in play, Hector&rsquo;s attack tax and Hrungnir&rsquo;s Holmgang turn into slow stand-offs that the anti-stall clock has to settle. <i>Fix:</i> Walls of Troy taxes only the 2nd and later attacker each turn; Hrungnir&rsquo;s duel rule ends on his 8th turn; the Beast gets −3 life once the per-hero tables are removed.</p>'''

PLAN = '''<section id="plan"><h2>Forward plan</h2>
<p>In priority order. Each change is small enough to try on its own and re-measure with the same scripts.</p>
<ol class="plan">
<li><b class="t">1. Remove the hidden per-hero enemy tables, then re-tune openly</b><span class="pill p1">PR #117</span><p>XADJ shifts Act II enemy life per hero and realm (+0 to +14). A3H, A3HG and A3HB add or remove Act III life per hero (+6 against Odysseus and Thoth, −3 against Odin, up to +10 on single generals). The Act I tables (CFA/CFAE) are already empty. The live tables were set against the old bot, players can&rsquo;t see them, and they now push the wrong way. <b>Evidence:</b> Act III fights won: Wukong 60%, Odin 54%, Odysseus 30%, Thoth 31%. <b>Done in PR #117:</b> the tables are deleted and their average is in the shared ramp (Act II +7 life, Act III +3). Act III fights won are now Odysseus 40%, Odin 46%, Wukong 59%, Thoth 35%.</p></li>
<li><b class="t">2. Fix the eight biggest enemy outliers</b><span class="pill p1">PR #117</span><p>Prophets of Baal, Crocodiles of Sobek, Scorpions of Serket, Loki&rsquo;s Court and the White Bone Spirit are too easy. The Jotnar, the Watchers and Fenrir&rsquo;s Brood are too hard. Each is 20–38 points off, with the same direction under all three bots. The specific changes are in the Enemies section. <b>Expected:</b> each within ±10 of its slot.</p></li>
<li><b class="t">3. Raise Odysseus, Odin and Thoth to Wukong&rsquo;s level of flow</b><span class="pill p2">Next</span><p>Wukong is not being nerfed. He is the template. The other three need the same qualities: cheap plays that feed a running counter, cards that make more cards, and no three-piece combos. Steps 4 and 5 are part of this.</p></li>
<li><b class="t">4. Make support cards pay off on the turn you play them</b><span class="pill p2">Soon</span><p>One rule fixes most D-tier cards. A 3–4 cost modifier, item or set-up spell needs either cost −1 or an immediate effect, because at 2 mana a turn it costs your whole turn. The concrete list: Banner of the Argives, Spear of Ares, Sack of Ismarus, Phalanx Doctrine, Phalanx Drill, Bastion of Sparta, Mead-Hall Fury, Raven Banner, Ruyi Jingu Bang, Book of Gates, plus Hecatomb (+2 mana) and Reunion (+2/+2, cost 1). <b>Expected:</b> each hero&rsquo;s weakest archetype (Odysseus&rsquo;s support cards, Odin&rsquo;s Berserkers, Wukong&rsquo;s Staff, Thoth&rsquo;s Recorder) becomes a real choice.</p></li>
<li><b class="t">5. Even out visiting-realm matchups in Act II</b><span class="pill p3">Later</span><p>Several enemies are tuned against their home hero&rsquo;s strengths and crush everyone else. Charybdis, Princess Iron Fan, Ammit and the Spider Cave all punish expensive members (Odin 3–16%), while Wukong&rsquo;s cheap deck walks through. Tone down their &ldquo;expensive member&rdquo; punishment as listed in the Enemies section.</p></li>
<li><b class="t">6. Use the improved bot for all future balance work</b><span class="pill p3">Tooling</span><p>Copy <code>bot2.js</code> and <code>bot_fallback.js</code> into the main tooling (sim only) so future sims don&rsquo;t repeat the old bot&rsquo;s blind spots. After steps 1–4, run <code>run_final.sh</code> again: it takes about 80 minutes and gives a fresh version of this report.</p></li>
</ol>
<h3>Bugs and oddities</h3>
<ul class="tight">
<li><b>No game bugs found</b> in 115,000 fights: no errors and no stuck fights. The three long fights above are the only pacing problem.</li>
<li><b>Fragile, not broken:</b> <code>newRun()</code> builds the map while the previous run&rsquo;s state is still loaded. If that run was in Act III, the new Act I map gets Act III elites. Players can&rsquo;t hit this today, because &ldquo;New run&rdquo; goes through the character screen, which clears the state first. But anything that calls <code>newRun()</code> directly (a future &ldquo;restart&rdquo; button, the sims) will.</li>
<li><b>Legendary cards hardly appear.</b> Achilles was in a deck for only 61 of about 29,000 Odysseus fights, and Thor for 53 of Odin&rsquo;s. Most Legendaries can&rsquo;t shape runs at their current offer rate. If they&rsquo;re meant to be run-defining, raise their draft weight.</li>
<li><b>Bot-only gaps</b> (not game bugs): Loki&rsquo;s Snare, Berserkergang, Staff of Ten Thousand Jin, Million Monkeys, Transformation and Temple Plunder are still rarely or never cast by the bot, so they&rsquo;re listed as unmeasured.</li>
</ul></section>'''

NO = dict(summary_html=SUMMARY, toc_html=TOC, bots_html=BOTS, method_html=METHOD, overview_intro=OVERVIEW_INTRO, overview_after=OVERVIEW_AFTER,
          cost_html=COST, flow_html=FLOW, heroes=HEROES, enemy_intro=ENEMY_INTRO, enemy_after=ENEMY_AFTER, plan_html=PLAN, appendix_html=APPENDIX)
json.dump(NO, open(os.path.join(H, 'notes.json'), 'w'))
print('notes ok')
