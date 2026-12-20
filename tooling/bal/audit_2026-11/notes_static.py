# Static report text (method, bot story, caveats, appendix). Imported by build_notes.py.
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
B = json.load(open(os.path.join(HERE, 'bots_bench.json')))
HN = {'ody': 'Odysseus', 'odin': 'Odin', 'wukong': 'Sun Wukong', 'thoth': 'Thoth'}

def bot_chart():
    labels = [('s0', 'Old bot'), ('s1c', 'Stage 1: drafting + every card'), ('s1d', 'Stage 1 + defense form (used for the audit)'), ('ch2', 'Final bot + look-ahead')]
    W, L, rowh, top = 680, 250, 22, 10
    heroes = ['ody', 'odin', 'wukong', 'thoth']
    cols = {'ody': 'var(--h1)', 'odin': 'var(--h2)', 'wukong': 'var(--h3)', 'thoth': 'var(--h4)'}
    H = top + len(labels) * (rowh * 4 + 14) + 30
    X = lambda v: L + (W - L - 50) * v / 100
    s = [f'<svg viewBox="0 0 {W} {H}" class="chart" role="img" aria-label="Act I win rate by bot version and hero">']
    for v in range(0, 101, 25):
        s.append(f'<line x1="{X(v):.1f}" x2="{X(v):.1f}" y1="{top}" y2="{H-26}" class="g"/><text x="{X(v):.1f}" y="{H-10}" class="ax" text-anchor="middle">{v}%</text>')
    y = top
    for key, lab in labels:
        s.append(f'<text x="0" y="{y+rowh*2+4}" class="lb" fill="currentColor">{lab}</text>')
        for h in heroes:
            n, w = B.get(key, {}).get(h, [0, 0])
            p = 100 * w / n if n else 0
            s.append(f'<rect x="{L}" y="{y+3}" width="{X(p)-L:.1f}" height="{rowh-7}" rx="2" fill="{cols[h]}"/><text x="{X(p)+5:.1f}" y="{y+rowh-8}" class="ax">{p:.0f}% {HN[h]}</text>')
            y += rowh
        y += 14
    s.append('</svg>')
    return ''.join(s)

def total(key):
    n = sum(v[0] for v in B[key].values()); w = sum(v[1] for v in B[key].values())
    return 100 * w / n

BOTS = f'''<section id="bot"><h2>First, a better bot</h2>
<p>Every number in this report comes from the game playing itself. The old test bot turned out to be a poor player. Its numbers mostly showed how well the bot played, not how strong the cards and enemies are. So before the audit I rebuilt it in steps and checked each step against the last on the same Act I fights:</p>
<ul class="tight">
<li><b>Drafting by measured value.</b> The old bot picked cards from a hand-written list that favoured expensive cards. The new one uses card values measured in the first round of sims. Wukong keeps its old list, which was already good.</li>
<li><b>Using every card.</b> The old bot never cast about a fifth of the card pool: most quick spells, combat tricks and many modifiers, including the Aegis Blessing starter card. The new bot casts pump spells during combat when they win a fight or save an army member. It also uses every other card according to its text: removal at enemies, buffs on its own army, sacrifices on its weakest member.</li>
<li><b>Using defense form.</b> The old bot never switched an army member into defense form. That throws away +2 health for everyone and +2 power for Phalanx, and makes every "in defense form" card useless. This was the biggest single gain.</li>
<li><b>Look-ahead (try, undo, pick).</b> Using the same snapshot as the in-game Undo button, the bot tried several plans each turn, let the enemy answer, and replayed the best. Your own deck and the enemy's hidden cards were reshuffled before every try, so it couldn't peek. Before defense form was added it came out level with stage 1, at about 20 times the cost. On top of the final bot it did <em>worse</em>, by 5–15 points depending on the hero: judging one turn ahead, it undervalues holding members back in defense. So it was used only as a check, and the audit runs use the final rule-based bot.</li>
</ul>
{bot_chart()}
<p class="cap">Act I fights 1–4 (regular and elite) won, about 480 fights per bar (180 for the look-ahead). All heroes together: old bot {total("s0"):.0f}%, stage 1 {total("s1c"):.0f}%, with defense form {total("s1d"):.0f}%.</p>
<div class="callout"><b>What this means for earlier balance work.</b> Enemy life and the hidden per-hero adjustments were tuned against the old bot. A player who uses defense form and plays cheap cards wins far more often than those sims suggested. Expect Acts I and II to feel easier than intended and the real difficulty to sit in Act III, as the tables below show.</div>
</section>'''

METHOD = '''<section id="method"><h2>How the numbers were made</h2>
<ul class="tight">
<li><b>{RUNS} full runs, {FIGHTS} fights</b> with the improved bot: 1,800 runs per hero through Act I, Act II (a random other realm) and Act III (generals and the Beast). A lost fight doesn't end the run in the sim: life refills and the run carries on, so every run produces data for every stage.</li>
<li>In two thirds of the runs, 70% of draft picks were random. Every card then turns up in many different decks, so its effect can be separated from the cards it usually comes with. The other third drafted normally; those runs give the enemy numbers and the pick rates.</li>
<li><b>Card value</b> comes from a statistical model of fight wins. It accounts for the stage of the run (act and fight number), the opponent, the deck size and every card in the deck, all at once. The result is "win-rate points from one more copy of this card instead of a typical card". Each number has a 95% range; most are within ±1–2 points.</li>
<li><b>Second check:</b> for each hero's top three and bottom three cards, one copy was added to a normally drafted deck and Act I played 400 times. That gives about 2,000 fights per card, compared with the same setup without the card.</li>
<li><b>Enemy difficulty</b> is the gap between the actual win rate against an opponent and the win rate expected for that hero at that point in the run against an average opponent. A gap of −15 means "15 points harder than a typical opponent in the same slot".</li>
<li><b>Old bot as a second opinion:</b> the same model was run on about 3,900 old-bot runs. Where both bots agree, the finding doesn't depend on play style.</li>
</ul>
<div class="callout"><b>Where the bot can still mislead.</b> It plans one turn at a time. It undervalues cards whose payoff comes later (set-up modifiers, graveyard and Foresee engines, the Thoth Recorder line) and cards that need clever targeting or timing (Five Elements Mountain, Transformation, Senet with the Moon). It never takes Lucifer's Bargain unless it can cast something with the mana. Legendary and some Rare cards are offered so rarely that they appear in only a few hundred fights, so their numbers are rough. Treat "bot rarely plays" and "too few fights" cards as unmeasured, not weak.</div>
</section>'''

APPENDIX = '''<section id="files"><h2>Files and how to re-run</h2>
<p>Everything is in <code>tooling/bal/audit_2026-11/</code>. No game files were changed.</p>
<ul class="tight">
<li><code>audit.js</code> is the full-run sim driver. <code>BOT=1</code> is the old bot, <code>BOT=2</code> the improved one, <code>BOT=3</code> adds the look-ahead. <code>RAND</code> sets the share of random draft picks.</li>
<li><code>bot2.js</code>, <code>bot_fallback.js</code> and <code>la.js</code> are the bot upgrades; they are loaded only in the sim. <code>rate2.json</code> holds the measured drafting values.</li>
<li><code>analyze.js</code> builds <code>results.json</code>, <code>center.py</code> makes the "versus the typical card" version, and <code>gen_report.py</code> builds this page.</li>
<li><code>forced.py</code> runs the add-one-card check, <code>tune.py</code> and <code>bsum.py</code> run the bot benchmarks, and <code>run_final.sh</code> runs the full batch (about 80 minutes on this Mac).</li>
</ul></section>'''
