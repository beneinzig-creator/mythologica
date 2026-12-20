#!/usr/bin/env python3
"""Balance Audit 2 page. usage: gen_audit2.py BEFORE_DIR AFTER_DIR out.html
BEFORE = audit-1 final batch (normal drafting runs), AFTER = check batch on the PR #117 build."""
import json, glob, sys, collections, html
B, A, OUT = sys.argv[1:4]
E = html.escape
HN = {'ody': 'Odysseus', 'odin': 'Odin', 'wukong': 'Sun Wukong', 'thoth': 'Thoth'}

def load(d):
    S = collections.defaultdict(lambda: [0, 0]); O = collections.defaultdict(lambda: [0, 0]); OH = collections.defaultdict(lambda: [0, 0]); T = collections.defaultdict(list)
    for f in glob.glob(d + '/N_*.jsonl'):
        for l in open(f):
            x = json.loads(l)
            if x['t'] != 'f': continue
            for k in [(x['h'], 'all'), (x['h'], x['act'], 'boss' if x['k'] in 'BGF' else 'fight')]:
                S[k][0] += 1; S[k][1] += x['w']
            O[x['opp']][0] += 1; O[x['opp']][1] += x['w']; OH[(x['opp'], x['h'])][0] += 1; OH[(x['opp'], x['h'])][1] += x['w']; T[x['opp']].append(x['turns'])
    return S, O, OH, T
bS, bO, bOH, bT = load(B); aS, aO, aOH, aT = load(A)
p = lambda v: f"{100*v[1]/v[0]:.0f}%" if v and v[0] else '–'

def hero_table():
    rows = []
    for h in HN:
        cells = [(h, 'all')] + [(h, ac, t) for ac in (1, 2, 3) for t in ('fight', 'boss')]
        rows.append(f"<tr><th>{HN[h]}</th>" + ''.join(f"<td>{p(bS[k])} → <b>{p(aS[k])}</b></td>" for k in cells) + "</tr>")
    return ('<div class="tw"><table class="num"><thead><tr><th>Hero</th><th>All fights</th><th>Act I fights</th><th>Act I guardian</th><th>Act II fights</th><th>Act II guardian</th><th>Act III fights</th><th>General / Beast</th></tr></thead><tbody>'
            + ''.join(rows) + '</tbody></table></div>')

def opp_table(names):
    rows = []
    for n in names:
        rows.append(f"<tr><th>{E(n)}</th><td>{p(bO[n])} → <b>{p(aO[n])}</b></td>" + ''.join(f"<td>{p(aOH[(n,h)])}</td>" for h in HN)
                    + f"<td>{(sum(aT[n])/len(aT[n])) if aT[n] else 0:.1f}</td></tr>")
    return ('<div class="tw"><table class="num sm"><thead><tr><th>Opponent</th><th>Players win (before → after)</th>' + ''.join(f'<th>{HN[h]}</th>' for h in HN)
            + '<th>Turns</th></tr></thead><tbody>' + ''.join(rows) + '</tbody></table></div>')

def turns(n, T):
    t = T[n]; return f"{sum(t)/len(t):.1f} turns, {100*sum(x>20 for x in t)/len(t):.0f}% past turn 20" if t else '–'

EIGHT = ["The Prophets of Baal", "The Crocodiles of Sobek", "The Scorpions of Serket", "Loki's Court", "The White Bone Spirit", "The Jotnar", "The Watchers", "Fenrir's Brood"]
MORE = ["Set, Lord of the Red Desert", "Jörmungandr, the World Serpent", "The Bull Demon King", "Circe, Witch of Aeaea", "Beelzebub, Lord of the Flies", "The Pairikas",
        "Charybdis", "Princess Iron Fan", "Ammit, the Devourer", "The Spider Cave", "The Wild Hunt", "Azazel, the Scapegoat", "Lilith", "Mastema's Spirits",
        "Hector, Tamer of Horses", "Hrungnir, the Stone-Hearted", "Servants of the Tomb", "The Jackals of Anubis", "King Paimon's Procession"]
A3 = ["Lucifer, the Morning Star", "Ahriman, the Smiling Stranger", "Abaddon, the Opened Abyss", "The Beast of the Sea"]

def chg(rows):
    return ('<div class="tw"><table class="sm"><thead><tr><th>Card</th><th>Before</th><th>After</th></tr></thead><tbody>'
            + ''.join(f"<tr><th>{a}</th><td>{b}</td><td>{c}</td></tr>" for a, b, c in rows) + '</tbody></table></div>')

ODY = [
 ('Hecatomb (2)', 'Offer a member, draw 2', 'Offer a member, <b>gain 2 mana</b>, draw 2'),
 ('Banner of the Argives', '3 mana', '<b>2 mana</b>'), ('Spear of Ares', '3 mana', '<b>2 mana</b>'), ('Sack of Ismarus', '4 mana', '<b>3 mana</b>'),
 ('Charge of the Amazons', '2 mana', '<b>1 mana</b>'), ('Spoils of War', '2 mana', '<b>1 mana</b>'),
 ('Phalanx Doctrine', '2 mana, defense form +1 power', '<b>1 mana</b>, defense form <b>+1/+1</b>'), ('Rampart of Troy (1)', 'defense form +1 health', 'defense form <b>+2 health</b>'),
 ('Phalanx Drill', '3 mana', '<b>2 mana</b>'), ('Bastion of Sparta', '4 mana', '<b>3 mana</b>'), ('Aspis Wall', '3 mana', '<b>2 mana</b>'), ('Shield of Achilles', '3 mana', '<b>2 mana</b>'),
 ('Last Stand at Thermopylae (4)', 'Phalanx +2/+2 (+2/+2 more in defense, Resilient)', 'same, and <b>draws a card when it enters</b> (stays at 4 mana)'),
 ('Ossuary of Heroes', '2 mana', '<b>1 mana</b>'), ('Votive Altar', '2 mana', '<b>1 mana</b>'),
 ('Eternal Pyre (2)', '2 damage per offer', 'same, and <b>draws a card when it enters</b>'), ("Muse's Inspiration", '3 mana', '<b>2 mana</b>'),
 ("Asclepius' Salve (1)", 'Restore 4 health', 'Restore 4 health <b>and +1/+1 permanently</b>'),
 ('Bull of Poseidon (3)', '3/3, dies/offered: draw', '<b>3/4</b>, dies/offered: draw, and <b>Poseidon shakes the earth: 1 damage to each opposing member</b>'),
 ('Diomedes the Bold', '4 mana 4/3 Ruthless Charge', '<b>3 mana</b>, and <b>when it attacks, 1 damage to a random opposing member</b>'),
 ('Hoplite Captain', '4 mana 4/5 Phalanx', '<b>3 mana</b>, and <b>when it enters, a Camp Follower joins your hand</b>'),
 ('Gatekeeper of Mycenae', '3 mana 2/6, only defends', '<b>2 mana 2/5</b>'),
 ('Argive Sentinel (2)', '1/5 Phalanx, only defends', 'same, and <b>when it blocks (once a turn), a Camp Follower joins your hand</b>'),
 ('Venomous Reaver (3)', '2/3 Ruthless Venomous', 'same, and <b>a Camp Follower joins your hand when it hits the opponent</b>'),
 ('Siege Ram Crew (3)', '4/4 Ruthless Siege', 'same, and <b>a Camp Follower joins your hand when it hits the opponent</b>'),
 ('Agamemnon (3)', '3/4 Rally Charge', '<b>bridge card: also Ruthless and Phalanx</b> (+1 power attacking, +2 in defense form)'),
 ('Myrmidon Shield-Bearer (3)', 'enters: other Phalanx +0/+2', 'same, and <b>when offered, they get +0/+2 again</b> (bridge to Offerings)'),
 ('Eagle of Zeus', '4 mana', '<b>3 mana</b>'), ('Minotaur of Crete (4)', '4/3', '<b>4/4</b>'),
]
THO = [
 ('Ink (new counter)', '–', 'Every Foresee writes 1 Ink. At 3 Ink: draw a card, the opponent loses 2 life, Ink clears. Shown next to your life like Momentum.'),
 ('Amulets', 'equip free when played onto a member; if you had none out, you paid to equip later', 'played with no member out, the amulet <b>goes to the next member you play, for free</b>; moving it later still costs the equip price'),
 ('Reunion in the Field of Reeds', '2 mana, reunited +1/+1', '<b>1 mana</b>, reunited <b>+2/+2</b> (still draws a card for each)'),
 ('Book of Gates', '3 mana', '<b>2 mana</b>'), ('Gate of the Duat', '1 damage per Body/Spirit death', '<b>2 damage</b>'),
 ('Judge of Words', '4 mana', '<b>3 mana</b>'), ('The All-Seeing Scribe', '5 mana', '<b>4 mana</b>'), ('Recorded History', '2 fading copies', 'same, <b>and draw a card</b>'),
 ('Tutor of Scribes (1)', 'draw if a member has a glyph', 'same, and <b>+1/+0 per 2 glyphs on your army (max +2)</b>'),
 ('Seshat, Mistress of Books (3)', 'first Inscribe each turn: draw', 'same, and <b>+1/+1 per 2 glyphs on your army (max +2/+2)</b>'),
 ('Chisel (1)', 'target loses all keywords', 'same, and <b>if it costs 2 or less, it returns to its owner&rsquo;s hand</b> (answer to swarms)'),
 ('Scattering of the Pieces', 'Rare', '<b>Uncommon</b> (offered more often)'),
]
WK = [
 ('Monkey Sentry', '1/4, can only defend', '<b>can attack</b>'), ('Tang Sanzang', 'draw on your 3rd card each turn', 'draw on your <b>2nd</b> card'),
 ('Ruyi Jingu Bang', '2 mana', '<b>1 mana</b>'), ('Staff Spin', '2 mana', '<b>1 mana</b>'), ('Heaven-Splitting Blow', '2 mana', '<b>1 mana</b>'), ('Myriad Staffs', '2 mana', '<b>1 mana</b>'),
 ('Rout the Heavenly Host', '2 mana', '<b>1 mana</b>'), ('Staff of Ten Thousand Jin', '5 mana', '<b>4 mana</b>'), ('Whirlwind Vanguard', '2/1', '<b>2/2</b>'),
]
EN = [
 ('Prophets of Baal (redesign)', 'Their cuts no longer wound the prophets (that left the whole army at 1–2 health). Their power still grows (Prophet +2/+0 each turn, Dancer +2/+0 when attacking), and the blood is now paid from their life: the Altar of Carmel costs them 1 life a turn, Fire That Never Came costs 2. A race against an army that grows every turn. Prophet 1/3; life 23 → 25'),
 ('Crocodiles of Sobek', 'Nile Crocodile +1/+0 always (+2/+0 in defense form); life 14 → 23'),
 ('Scorpions of Serket', 'Tefen stings at 5 venom (was 7); Brood 1/2; life 19 → 22'),
 ("Loki's Court", 'Sly Imp 2/3; life 13 → 16'), ('White Bone Spirit', 'Punishes at 2 guilt (was 3); Wandering Corpse 3/3; life 17 → 23'),
 ('The Jotnar', 'Winter caps at 2 (was 3); Frost Thrall 1/3; Hill Giant 2/5; life 10 → 8'),
 ('The Watchers', 'Why they were too hard: 7 of 14 cards fly, and four Teachers taught Flying every turn, so the whole army flew within two turns and most heroes can&rsquo;t block fliers. Kokabiel&rsquo;s draw also powered the Charms (up to −4/−4). Now: a Teacher teaches Flying once, when it enters; Charm is at most −3/−3; they draw at most 1 a turn from your spells; life 16 → 12'),
 ("Fenrir's Brood", 'The Pack Grows on every second turn'),
 ('Set (guardian)', 'The Dismemberment hits members costing 2+ (was 3+)'), ('Jörmungandr (guardian)', 'life 11 → 15'),
 ('Bull Demon King (guardian)', 'White bull at 4 rage (was 6); Bull Guard gains Range'), ('Circe, Beelzebub, the Pairikas', '+2, +3, +2 life'),
 ('Charybdis (guardian)', 'Whirlpool every 4th turn (was 3rd); Leviathan pulses on the same rhythm'),
 ('Princess Iron Fan (elite)', 'The fan blows away members costing 4+ (was 3+; 3+ while a Fan Maiden lives)'), ('Ammit (elite)', 'The feather weighs 5 (was 4)'),
 ('The Spider Cave', 'Silk-Spinner spins 1 silk a turn (was 2)'), ('The Wild Hunt, Azazel, Lilith, Mastema', '−2, −3, −2, −2 life'),
 ('Hector (guardian)', 'Hector attacks each turn if able (so the Trojan wall can&rsquo;t stall)'), ('Hrungnir (guardian)', 'The Holmgang duel ends after your 8th turn'),
 ('Servants of the Tomb, Jackals of Anubis, King Paimon', 'One card each gains Range (Embalming Priest, Jackal Guard, Spirit of the Legions), so every deck has an answer to fliers'),
]

body = f'''<header class="top"><p class="eyebrow">Balance audit 2 · 27 November 2026 · PR #117</p>
<h1>Mythologica balance audit 2</h1>
<p class="lede">What changed in PR #117, what the sims say about it, how difficulty scales through a run, and the Wounded options for Odin. Odin now has Rage, which replaces the old half-life Wounded rule.</p></header>
<section id="summary"><h2>The short version</h2>
<div class="key">
<div><b>No more hidden per-hero rules</b><p>The hidden Act II and Act III enemy tables are gone. Every hero now meets the same enemies on the same curve. Their average went into the shared curve, so overall difficulty stayed about where it was.</p></div>
<div><b>Odysseus: about 25 cards reworked</b><p>Support cards and modifiers are cheaper or stronger. Several plain cards got their own abilities, Raiders and Phalanx now bring Camp Followers as Offering fodder, and two bridge cards link the archetypes. He now wins {p(aS[('ody','all')])} of fights (was {p(bS[('ody','all')])}), and {p(aS[('ody',3,'fight')])} of Act III fights (was {p(bS[('ody',3,'fight')])}).</p></div>
<div><b>Thoth: Ink and smoother Sundered/Recorder</b><p>Foresee now builds a visible counter that pays off. Amulets equip themselves, and Reunion, the Recorder payoffs and the glyph cards got cheaper or stronger. He now wins {p(aS[('thoth','all')])} of fights (was {p(bS[('thoth','all')])}).</p></div>
<div><b>Enemies: 27 opponents adjusted</b><p>The eight outliers are much closer to normal, the rest of the &ldquo;too easy&rdquo; and &ldquo;too hard&rdquo; lists are adjusted, and Hrungnir&rsquo;s fights are shorter. Every deck now has an answer to fliers.</p></div>
</div>
<div class="callout"><b>About the bot.</b> You&rsquo;re right that it underplays Odysseus&rsquo;s big boards with prestige upgrades, and Wukong cards like Peach-Pit Augury and Grow Tall. Read the numbers here as &ldquo;which direction and roughly how much&rdquo;, not the exact level a skilled player will reach. Odysseus in particular will be stronger in your hands than {p(aS[('ody','all')])}.</div>
</section>

<section id="heroes"><h2>Heroes: before → after</h2>
<p class="lede">Share of fights won by the improved test bot (normal drafting). Before is the audit-1 baseline (2,400 runs per hero); after is the final PR #117 build (400 runs per hero, about ±3 points per cell).</p>
{hero_table()}
<p>Odin lost his hidden Act III discount (enemies had −3 life against him, and −7 and −9 on two generals). The new Rage system and his card fixes roughly make up for that in the sims; see the Rage section.</p>
</section>

<section id="ody"><h2>Odysseus changes</h2>
<p>Following your notes: no flow counter, no forced defense form, only a few bridge cards. The theme is &ldquo;every support card is worth its mana&rdquo;. Some stay expensive but got a real effect, like Last Stand at Thermopylae and the Bull. Plain cards that only repeated another card&rsquo;s ability now have one of their own.</p>
{chg(ODY)}
<p class="cap">Fodder from play: four cards now put a 0-cost Camp Follower in your hand (two Raiders on hit, two Phalanx members on entry or block), so an Offering engine never runs dry. Bridges: Agamemnon (Raider + Phalanx) and the Myrmidon Shield-Bearer (Phalanx + Offering).</p>
</section>

<section id="thoth"><h2>Thoth changes</h2>{chg(THO)}
<p class="cap">One correction from audit 1: amulets already equipped for free when played onto an army member. The real gap was playing one with no army member out, and that case is now fixed.</p></section>

<section id="wukong"><h2>Sun Wukong changes</h2><p>No nerfs. Only the smoothing items and cheaper Staff cards.</p>{chg(WK)}</section>

<section id="draft"><h2>Legendary cards</h2>
<p>Legendaries are now offered about twice as often in the starting draft (weight 0.18 → 0.35 against Common 6, Uncommon 3, Rare 1). They also come up more often in later rewards (1.1 → 1.6) and elite rewards (1.8 → 2.5). Before, a given Legendary was in a deck for only about 1 in 500 fights.</p></section>

<section id="enemies"><h2>Enemy changes</h2>
<div class="tw"><table class="sm"><thead><tr><th>Opponent</th><th>Change</th></tr></thead><tbody>{''.join(f"<tr><th>{a}</th><td>{b}</td></tr>" for a,b in EN)}</tbody></table></div>
<h3>The eight outliers</h3>{opp_table(EIGHT)}
<h3>Everything else that changed</h3>{opp_table(MORE)}
<h3>Act III bosses (no direct changes; affected by the shared curve)</h3>{opp_table(A3)}
<h3>Fight length</h3>
<ul class="tight"><li><b>Hrungnir:</b> {turns("Hrungnir, the Stone-Hearted", bT)} → <b>{turns("Hrungnir, the Stone-Hearted", aT)}</b>.</li>
<li><b>Hector:</b> {turns("Hector, Tamer of Horses", bT)} → <b>{turns("Hector, Tamer of Horses", aT)}</b>. Making the first attacker free made him too easy without shortening his fights. So the tax is back, and Hector himself now attacks every turn instead. That shortened his fights only a little. Next step: cut one of the Trojan heals (King Priam&rsquo;s +4 life or Gift of Hospitality), since the healing is what drags the fight out.</li>
<li><b>The Beast of the Sea:</b> unchanged on purpose ({turns("The Beast of the Sea", aT)}), as you asked.</li></ul>
<h3>Still open</h3>
<ul class="tight"><li>The Prophets of Baal and the Watchers are now within about 10–15 points of a normal Act III fight. Their numbers are in the table above.</li>
<li>Several matchups still lean hard on the visiting hero. Charybdis, the Spider Cave and Princess Iron Fan are much harder for Odin than for Wukong. That is mostly Odin&rsquo;s expensive deck, and the Wounded rework may change it.</li></ul>
</section>

<section id="flying"><h2>Answers to fliers</h2>
<p>I checked every enemy deck against your rule (each deck needs Range, fliers of its own, or targeted removal):</p>
<ul class="tight"><li><b>Your rule mostly holds.</b> Almost every deck has some removal that can deal with a flier.</li>
<li><b>Blocking in the air is rare.</b> 41 of 62 decks have no fliers or Range members to <em>block</em> with, so their only answer is spending a removal spell. That is why Odin&rsquo;s fliers (Sleipnir, Valkyrie) do so well.</li>
<li><b>Four decks had no answer at all:</b> Servants of the Tomb, the Jackals of Anubis, the Bull Demon King and King Paimon&rsquo;s Procession. Each now has one card with Range.</li>
<li><b>Possible next step:</b> add a Range or flying card to the decks that rely only on removal. I left this alone because it touches a lot of decks.</li></ul>
</section>

<section id="scaling"><h2>How difficulty scales through a run</h2>
<p>Enemy cards start at their printed stats. A shared curve then adds life (and sometimes power or health) based on where you are in the run. It&rsquo;s the same for every hero now.</p>
<div class="tw"><table class="num"><thead><tr><th>Stage</th><th>Fight 1</th><th>Fight 2</th><th>Fight 3</th><th>Fight 4</th><th>Guardian</th></tr></thead><tbody>
<tr><th>Act I (your own realm)</th><td>−4 life</td><td>−2 life</td><td>+1 life</td><td>+3 life</td><td>own value (per guardian)</td></tr>
<tr><th>Act II (another hero&rsquo;s realm)</th><td>+7 life</td><td>+10 life</td><td>+13 life</td><td>+15 life, +1 power</td><td>+4 life, +1 power</td></tr>
<tr><th>Act III (War in Heaven)</th><td>+7 life, +1 power</td><td>+9 life, +1 power</td><td>+11 life, +1/+1</td><td>+13 life, +1/+1</td><td>generals and the Beast: +7 life, +1 power</td></tr>
</tbody></table></div>
<ul class="tight">
<li><b>Power and health:</b> &ldquo;+1 power&rdquo; means every enemy army member gets +1 power for that fight, and &ldquo;+1/+1&rdquo; adds +1 health too. Act I never boosts stats, only life. Power arrives at Act II fight 4 and stays for all of Act III. Elites use the same row as the fight slot they sit in. Guardians use their own value plus the Act II or Act III boss boost.</li>
<li><b>Base life:</b> each enemy has its own base life (fitted per enemy), then every enemy gets −10% (the earlier playtest dial-back). Only that base life differs between enemies; nothing differs between heroes.</li>
<li><b>Your side grows too:</b> more cards from rewards, prestige upgrades on survivors, healing at camps. That&rsquo;s why life alone can ramp gently.</li>
<li><b>Bug found:</b> about a dozen enemy damage spells say &ldquo;(more in later fights)&rdquo;, but they never get stronger. That bonus only works for the player&rsquo;s upgraded spells. Either drop the wording or make them grow, for example +1 damage in Act II and +2 in Act III. I didn&rsquo;t change it, because making them grow would make Acts II and III harder.</li>
</ul>
<h3>Making Act II make sense</h3>
<p>The problem: an Act II enemy is someone else&rsquo;s Act I enemy, designed around that hero&rsquo;s strengths. The hidden per-pair table used to patch this; now it&rsquo;s a single shared +7 to +15 life. What&rsquo;s left is matchup spread: Charybdis or Princess Iron Fan punish expensive decks, the Spider Cave punishes big members, and Odin and Thoth feel it most. Suggested approach, in order:</p>
<ol class="tight"><li><b>Keep one shared curve</b> (done) and tune the few matchup outliers in the open, through the enemy&rsquo;s own rules, as with Iron Fan, Ammit and the Spider Cave this round.</li>
<li><b>Give Act II enemies an &ldquo;Act II version&rdquo; of one rule</b> instead of only more life. For example, an Act II deck adds its strongest card twice. That raises difficulty without making fights longer, which extra life does.</li>
<li><b>Let the Act II realm choice show the matchup</b> (for example, &ldquo;this realm punishes expensive army members&rdquo;) so a player isn&rsquo;t surprised. It needs no hidden numbers.</li></ol>
</section>

<section id="wounded"><h2>Odin: Rage replaces the old Wounded rule</h2>
<p>You picked a mix of A (based on the last turn), B (a counter) and E (fix the cards). Here is how it works now:</p>
<ul class="tight">
<li><b>Rage</b> is the life you have lost since the start of your last turn, so your turn plus the enemy&rsquo;s turn. It goes up as you lose life, whether from blocks, Blood price, Carve or Blood-Drinker. <b>Healing lowers it</b>, unless the card says it doesn&rsquo;t. At the start of each of your turns it resets to what you lost over the last round, so it fades a turn after you stop bleeding.</li>
<li><b>Rage-safe heals</b> (&ldquo;this doesn&rsquo;t lower your Rage&rdquo;): Hall of the Slain, Yggdrasil, Rune of Eir, Tithe of the Slain, Einherjar Warrior, Standard-Bearer and Housecarl. These are the &ldquo;while you are Wounded&rdquo; heals, and the first three no longer stop at half life.</li>
<li><b>Wounded</b> now means Rage of 3 or more, instead of being at half life. Every existing &ldquo;while you are Wounded&rdquo; card reads the new rule automatically.</li>
<li><b>Frenzy</b> at Rage 6 or more: your Berserker army members get +1/+0.</li>
<li>Rage shows next to your life, like Momentum: &ldquo;🩸 Rage 4 · Wounded&rdquo;. The glossary, the Battle-rage keyword text and the Odin tutorial lines are updated.</li>
<li>Enemies use the same Rage and Wounded rule. No enemy card reads Wounded yet, so this matters only for future enemy cards.</li>
</ul>
<h3>Card fixes (E)</h3>
<ul class="tight"><li>Blood-Drinker deals 2 to you (was 3).</li>
<li>Skull-Cleaver, Bödvar Bjarki and Ulf cost 3 (were 4). Starkad costs 4 (was 5). Skull-Splitter costs 3 (was 4).</li>
<li>Mead-Hall Fury costs 2 (was 3), and while you are Wounded it also gives all your other army members +1/+0.</li>
<li>Einherjar Warrior, Standard-Bearer and Housecarl: if you are Wounded when they die, you gain 2 life without lowering Rage. That&rsquo;s the loop where Berserkers spend life and Valhalla gives it back.</li></ul>
<p><b>How many Odin cards changed:</b> 14 cards have new text or numbers. That&rsquo;s 7 card fixes (Blood-Drinker, Skull-Cleaver, Bödvar, Ulf, Starkad, Skull-Splitter, Mead-Hall Fury) and 7 Rage-safe heals (Einherjar Warrior, Standard-Bearer, Housecarl, Hall of the Slain, Yggdrasil, Rune of Eir, Tithe of the Slain). Another 9 behave differently under the new Wounded rule with unchanged text: Hirdman, Bear-Shirt Berserker, War Howl, Wolf-Coat Warrior, Egil the Mad, Hamramr, Berserkergang, Last Stand of the Doomed and Mimir&rsquo;s Well. That makes 23 of Odin&rsquo;s 84 cards in all.</p>
<p><b>What the sims say:</b> Odin wins {p(aS[('odin','all')])} of fights and {p(aS[('odin',3,'fight')])} of Act III fights. Before Rage it was 53% and 44%; before this whole PR, {p(bS[('odin','all')])} and {p(bS[('odin',3,'fight')])}. With healing now lowering Rage, an Odin-only check gives 55%. The bot doesn&rsquo;t pay Blood price on purpose to reach Wounded or Frenzy, so treat this as the floor. A player who times Rage should get more. The best test is your own playtest.</p>
</section>

<section id="misc"><h2>Notes</h2>
<ul class="tight"><li>Defense form is untouched: only &ldquo;can only defend&rdquo; members enter in defense form, as you said.</li>
<li>The Buddha&rsquo;s Palm unit test (ut46) has two failures that were already there before this PR.</li>
<li>All numbers come from <code>tooling/bal/audit_2026-11/</code> (<code>run_check.sh</code>, <code>cmp.py</code>).</li></ul></section>'''
toc = '<nav class="toc" aria-label="Sections"><a href="#summary">Summary</a><a href="#heroes">Heroes</a><a href="#ody">Odysseus</a><a href="#thoth">Thoth</a><a href="#wukong">Wukong</a><a href="#enemies">Enemies</a><a href="#flying">Fliers</a><a href="#scaling">Scaling</a><a href="#wounded">Odin: Rage</a></nav>'
shell = open(__file__.replace('gen_audit2.py', 'report_shell.html')).read().replace('<title>Mythologica Balance Audit</title>', '<title>Mythologica Balance Audit 2</title>')
open(OUT, 'w').write(shell.replace('{{TOC}}', toc).replace('{{BODY}}', body))
print('wrote', OUT)
