#!/usr/bin/env python3
"""Builds the balance-audit report page from results.json (+ forced.json, a3bank.json, notes.json).
usage: gen_report.py results.json forced.json a3bank.json notes.json out.html"""
import json, sys, html, math
R = json.load(open(sys.argv[1])); FO = json.load(open(sys.argv[2])); A3B = json.load(open(sys.argv[3])); NO = json.load(open(sys.argv[4])); OUT = sys.argv[5]
E = html.escape
HN = {'ody': 'Odysseus', 'odin': 'Odin', 'wukong': 'Sun Wukong', 'thoth': 'Thoth'}
ARCH = {'ody': {'P': 'Phalanx', 'R': 'Raiders', 'O': 'Offerings'}, 'odin': {'B': 'Berserkers', 'V': 'Valhalla', 'H': 'Runes'},
        'wukong': {'C': 'Clones', 'W': 'Staff', 'T': 'Trickster'}, 'thoth': {'D': 'Sundered', 'I': 'Scribes', 'Y': 'Recorder'}}
TYPE = {'C': 'Army member', 'S': 'Spell', 'I': 'Quick spell', 'E': 'Modifier', 'A': 'Item'}
RARN = {'C': 'Common', 'U': 'Uncommon', 'R': 'Rare', 'L': 'Legendary'}
LOWPLAY = 0.15

def tier(e):
    return 'S' if e >= 2 else 'A' if e >= 0.75 else 'B' if e >= -0.75 else 'C' if e >= -2 else 'D'
MINN = 600

def pct(x, d=0):
    return '–' if x is None else f"{100*x:.{d}f}%"

def sg(x, d=1):
    return '–' if x is None else f"{x:+.{d}f}"

def cpf(c):
    return '–' if c['castsPerFight'] is None else f"{c['castsPerFight']:.2f}"

def chip(c, h):
    a = ARCH[h].get(c['arch'][:1], 'Neutral') if c['arch'] else 'Neutral'
    low = c['playRate'] is not None and c['playRate'] < LOWPLAY
    wide = False
    title = f"{c['name']}: {sg(c['effect'])} pts per copy (95% range {sg(c['lo'])} to {sg(c['hi'])}), in {c['n']:,} fights, played {pct(c['playRate'])} of the times drawn"
    flags = ('<i class="fl" title="The bot rarely casts this card, so the number mostly measures a dead draw">bot rarely plays</i>' if low else '') + \
            ('<i class="fl" title="Few fights; the true value could be well above or below">few fights</i>' if wide else '')
    return (f'<li class="chip a-{E(c["arch"][:1] or "n")}" title="{E(title)}"><span class="cn">{E(c["name"])}</span>'
            f'<span class="cm">{c["cost"]}◆ · {TYPE.get(c["type"], c["type"])} · {a}</span>'
            f'<b class="ce">{sg(c["effect"])}</b>{flags}</li>')

def svg_cost(H):
    # grouped bars: average value per card group, one cluster per hero
    G = [('a02', 'Army member, 0–2 cost'), ('a3', 'Army member, 3+ cost'), ('o02', 'Other card, 0–2 cost'), ('o3', 'Other card, 3+ cost')]
    gc = {'a02': 'var(--tA)', 'a3': 'var(--tB)', 'o02': 'var(--tS)', 'o3': 'var(--tD)'}
    W, Hh, L, B, T = 680, 270, 40, 56, 12
    ymin, ymax = -2, 2
    Y = lambda v: T + (Hh - T - B) * (ymax - v) / (ymax - ymin)
    hs = list(H.keys()); cw = (W - L - 10) / len(hs); bw = cw / 6
    s = [f'<svg viewBox="0 0 {W} {Hh}" class="chart" role="img" aria-label="Average card value by card group for each hero">']
    for v in range(ymin, ymax + 1):
        s.append(f'<line x1="{L}" x2="{W-10}" y1="{Y(v):.1f}" y2="{Y(v):.1f}" class="{"g0" if v==0 else "g"}"/><text x="{L-8}" y="{Y(v)+4:.1f}" class="ax" text-anchor="end">{v:+d}</text>')
    for hi, h in enumerate(hs):
        x0 = L + hi * cw + bw
        for gi, (k, lab) in enumerate(G):
            val = H[h].get(k)
            if val is None: continue
            v, n = val; v = max(ymin, min(ymax, v)); x = x0 + gi * bw
            y1, y2 = sorted([Y(0), Y(v)])
            s.append(f'<rect x="{x:.1f}" y="{y1:.1f}" width="{bw*0.85:.1f}" height="{max(1,y2-y1):.1f}" fill="{gc[k]}"><title>{HN[h]} · {lab}: {val[0]:+.1f} ({n} cards)</title></rect>')
        s.append(f'<text x="{x0+2*bw:.1f}" y="{Hh-B+18}" class="lb" fill="currentColor" text-anchor="middle">{HN[h]}</text>')
    lx = L
    for k, lab in G:
        s.append(f'<rect x="{lx}" y="{Hh-16}" width="10" height="10" fill="{gc[k]}"/><text x="{lx+14}" y="{Hh-7}" class="ax">{lab}</text>'); lx += 160
    s.append('</svg>')
    return ''.join(s)

def bars(rows, lo=-40, hi=40):
    # horizontal diverging bars for enemy effects
    out = ['<div class="bars">']
    for r in rows:
        v = max(lo, min(hi, r['effect'])); w = abs(v) / (hi - lo) * 100; left = (min(0, v) - lo) / (hi - lo) * 100
        cls = 'hard' if r['effect'] <= -8 else 'easy' if r['effect'] >= 8 else 'ok'
        out.append(f'<div class="br"><span class="bn">{E(r["name"])}</span><span class="bt"><i class="z"></i><i class="bv {cls}" style="left:{left:.1f}%;width:{w:.1f}%"></i></span>'
                   f'<span class="bx">{sg(r["effect"],0)}</span><span class="bw">{pct(r["win"])} <small>n{r["n"]:,}</small></span></div>')
    out.append('</div>')
    return ''.join(out)

parts = []
# ---------------- header / summary
parts.append(NO['summary_html'])
# ---------------- method
parts.append(NO.get('bots_html', ''))
parts.append(NO['method_html'].replace('{FIGHTS}', f"{R['meta']['fights']:,}").replace('{RUNS}', f"{R['meta']['runs']:,}"))
# ---------------- hero overview table
rows = []
for h in HN:
    if h not in R['heroes']: continue
    st = R['curves'][h]['stage']; g = lambda k: (st[k]['w'] / st[k]['n']) if k in st and st[k]['n'] else None
    a1 = [g(f'1R{i}') for i in range(4)]
    rows.append(f"<tr><th>{HN[h]}</th><td>{pct(g('1R0'))}</td><td>{pct(sum(a1)/4)}</td><td>{pct(g('1B'))}</td><td>{pct(sum(g(f'2R{i}') for i in range(4))/4)}</td><td>{pct(g('2B'))}</td>"
                f"<td>{pct(sum(g(f'3R{i}') for i in range(4))/4)}</td><td>{pct(g('3G'))}</td><td>{pct(g('3F'))}</td><td>{R['curves'][h]['reach']['n']:,}</td></tr>")
parts.append('<section id="heroes-overview"><h2>How each hero fares</h2><p class="lede">' + NO['overview_intro'] + '</p><div class="tw"><table class="num"><thead><tr><th>Hero</th><th>Act I fight 1</th><th>Act I fights 1–4</th><th>Act I guardian</th><th>Act II fights</th><th>Act II guardian</th><th>Act III fights</th><th>General</th><th>Beast</th><th>Runs</th></tr></thead><tbody>' + ''.join(rows) + '</tbody></table></div>' + NO.get('overview_after', '') + '</section>')
# ---------------- cost chart
cost = {}
for h, v in R['heroes'].items():
    by = {}
    for c in v['cards']:
        if c['staple'] or c['n'] < MINN or (c['playRate'] is not None and c['playRate'] < LOWPLAY): continue
        k = ('a' if c['type'] == 'C' else 'o') + ('02' if c['cost'] <= 2 else '3')
        by.setdefault(k, []).append(c['effect'])
    cost[h] = {k: (sum(x)/len(x), len(x)) for k, x in by.items() if len(x) >= 3}
parts.append('<section id="cost"><h2>The biggest pattern: cheap army members</h2>' + NO['cost_html'] + svg_cost(cost) + '<p class="cap">Average value of one copy compared with the hero&rsquo;s typical card, in win-rate points, by card group. Cards seen in under 600 fights, and cards the bot rarely casts, are left out; groups with fewer than three cards are not drawn. Hover a bar for its card count.</p></section>')
# ---------------- per hero
for h in HN:
    if h not in R['heroes']: continue
    v = R['heroes'][h]; N = NO['heroes'][h]
    C = [c for c in v['cards'] if not c['staple']]
    S = [c for c in v['cards'] if c['staple']]
    parts.append(f'<section class="hero" id="{h}"><h2>{HN[h]}</h2>')
    parts.append(f'<p class="lede">{N["theme"]}</p>')
    # archetype table
    arows = []
    for k, nm in ARCH[h].items():
        cs = [c for c in C if c['arch'][:1] == k]
        if not cs: continue
        pl = [c for c in cs if (c['playRate'] is None or c['playRate'] >= LOWPLAY) and c['n'] >= MINN]
        av = sum(c['effect'] for c in pl) / max(1, len(pl))
        pr = [c['pickRate'] for c in cs if c['pickRate'] is not None]
        ts = {t: sum(1 for c in pl if tier(c['effect']) == t) for t in 'SABCD'}
        dead = len(cs) - len(pl)
        arows.append(f"<tr><th>{nm}</th><td>{len(cs)}</td><td>{sg(av)}</td><td>{pct(sum(pr)/max(1,len(pr)))}</td><td>{ts['S']+ts['A']}</td><td>{ts['C']+ts['D']}</td><td>{dead}</td></tr>")
    neu = [c for c in C if not c['arch']]
    if neu:
        pl = [c for c in neu if (c['playRate'] is None or c['playRate'] >= LOWPLAY) and c['n'] >= MINN]
        arows.append(f"<tr><th>Neutral</th><td>{len(neu)}</td><td>{sg(sum(c['effect'] for c in pl)/max(1,len(pl)))}</td><td>{pct(sum(c['pickRate'] or 0 for c in neu)/len(neu))}</td><td>{sum(1 for c in pl if tier(c['effect']) in 'SA')}</td><td>{sum(1 for c in pl if tier(c['effect']) in 'CD')}</td><td>{len(neu)-len(pl)}</td></tr>")
    parts.append('<h3>Archetypes</h3><div class="tw"><table class="num"><thead><tr><th>Archetype</th><th>Cards</th><th>Average value</th><th>Bot pick rate</th><th>S/A cards</th><th>C/D cards</th><th>Unmeasured</th></tr></thead><tbody>' + ''.join(arows) + '</tbody></table></div>')
    parts.append(N.get('arch_html', ''))
    # tier list
    parts.append('<h3>Tier list</h3><p class="cap">Number = how many win-rate points one copy adds compared with a typical card of this hero (0 = the hero&rsquo;s median card). Hover or tap-and-hold a card for its sample size and 95% range. Cards seen in fewer than 600 fights are listed separately.</p>')
    played = [c for c in C if not (c['playRate'] is not None and c['playRate'] < LOWPLAY)]
    low = [c for c in C if c['playRate'] is not None and c['playRate'] < LOWPLAY]
    few = [c for c in played if c['n'] < MINN]
    played = [c for c in played if c['n'] >= MINN]
    for t, lab in (('S', '+2 or more'), ('A', '+0.75 to +2'), ('B', '±0.75'), ('C', '−0.75 to −2'), ('D', 'below −2')):
        cs = sorted([c for c in played if tier(c['effect']) == t], key=lambda c: -c['effect'])
        parts.append(f'<div class="tier t{t}"><div class="tl"><b>{t}</b><small>{lab}</small></div><ul>' + ''.join(chip(c, h) for c in cs) + '</ul></div>')
    if few:
        parts.append('<div class="tier tX"><div class="tl"><b>–</b><small>too few fights</small></div><ul>' + ''.join(chip(c, h) for c in sorted(few, key=lambda c: -c['effect'])) + '</ul></div>')
    if low:
        parts.append('<div class="tier tX"><div class="tl"><b>?</b><small>bot rarely plays</small></div><ul>' + ''.join(chip(c, h) for c in sorted(low, key=lambda c: -c['effect'])) + '</ul></div>')
    fo = [(k.split(':')[1], v) for k, v in FO.items() if k.startswith(h + ':')]
    if fo:
        base = dict(fo).get('-')
        nm = {c['id']: c['name'] for c in v['cards']}
        ef = {c['id']: c['effect'] for c in v['cards']}
        rows2 = ''.join(f"<tr><th>{E(nm.get(cid, cid))}</th><td>{sg(ef.get(cid))}</td><td>{sg(100*(w/n - base[1]/base[0]))}</td><td>{n:,}</td></tr>" for cid, (n, w) in fo if cid != '-' and base)
        parts.append('<details><summary>Second check: add one copy to a normal deck</summary><p class="cap">Act I win rate with one extra copy of the card, compared with the same bot and draft rules and no extra card (' + (f"{100*base[1]/base[0]:.1f}% over {base[0]:,} fights" if base else '') + '). Differences under about 3 points are within noise.</p><div class="tw"><table class="num sm"><thead><tr><th>Card</th><th>Main estimate</th><th>Second check</th><th>Fights</th></tr></thead><tbody>' + rows2 + '</tbody></table></div></details>')
    parts.append(N.get('tier_after', ''))
    # full table (collapsible)
    trs = []
    for c in sorted(C + S, key=lambda c: -c['effect']):
        trs.append(f"<tr><th>{E(c['name'])}</th><td>{'Starter' if c['staple'] else tier(c['effect'])}</td><td>{c['cost']}</td><td>{TYPE.get(c['type'],c['type'])}</td><td>{ARCH[h].get(c['arch'][:1],'Neutral') if c['arch'] else 'Neutral'}</td><td>{RARN.get(c['rar'] or '', '')}</td>"
                   f"<td>{sg(c['effect'])}</td><td>{sg(c['lo'])} / {sg(c['hi'])}</td><td>{c['n']:,}</td><td>{pct(c['pickRate'])}</td><td>{pct(c['playRate'])}</td><td>{cpf(c)}</td><td>{sg(c['upEffect']) if c['upN']>=150 else '–'}</td></tr>")
    parts.append('<details><summary>Full card table for ' + HN[h] + '</summary><div class="tw"><table class="num sm"><thead><tr><th>Card</th><th>Tier</th><th>Cost</th><th>Type</th><th>Archetype</th><th>Rarity</th><th>Value</th><th>95% range</th><th>Fights in deck</th><th>Bot pick rate</th><th>Played when drawn</th><th>Casts per fight</th><th>Upgrade adds</th></tr></thead><tbody>' + ''.join(trs) + '</tbody></table></div><p class="cap">Starter cards are in every deck, so their value cannot be separated from the baseline and shows as about zero. "Upgrade adds" is the extra value of an upgraded copy, shown when at least 150 fights had one.</p></details>')
    parts.append('<h3>Why the best cards are good</h3>' + N['top_html'])
    parts.append('<h3>Why the weakest cards struggle</h3>' + N['bottom_html'])
    parts.append('<h3>Making ' + HN[h] + ' play more smoothly</h3>' + N['recs_html'])
    parts.append('</section>')
# ---------------- enemies
parts.append('<section id="enemies"><h2>Enemies and guardians</h2>' + NO['enemy_intro'])
groups = [('Act I and II regular fights', lambda o: o['k'] == 'R' and o['realm'] != 'heaven'), ('Act I and II elites', lambda o: o['k'] == 'E' and o['realm'] != 'heaven'),
          ('Act I and II guardians', lambda o: o['k'] == 'B'), ('Act III regular fights', lambda o: o['k'] == 'R' and o['realm'] == 'heaven'),
          ('Act III elites', lambda o: o['k'] == 'E' and o['realm'] == 'heaven'), ('Act III generals and the Beast', lambda o: o['k'] in 'GF')]
EN = []
for nm, o in R['enemies'].items():
    k = max(o['kinds'], key=o['kinds'].get); EN.append(dict(name=nm, k=k, realm=o['realm'], n=o['n'], win=o['win'], effect=o['effect'], byHero=o['byHero'], turns=o['turns']/o['n'], long=o['long']/o['n'], exp=o['expected']))
for gname, f in groups:
    rs = sorted([x for x in EN if f(x)], key=lambda x: x['effect'])
    parts.append(f'<h3>{gname}</h3>' + bars(rs))
    trs = ''.join(f"<tr><th>{E(x['name'])}</th><td>{pct(x['win'])}</td><td>{pct(x['exp'])}</td><td>{sg(x['effect'],0)}</td>" + ''.join(f"<td>{pct(x['byHero'][hh]['w']/x['byHero'][hh]['n']) if hh in x['byHero'] and x['byHero'][hh]['n']>=30 else '–'}<small> {x['byHero'][hh]['n'] if hh in x['byHero'] else ''}</small></td>" for hh in HN) + f"<td>{x['turns']:.1f}</td><td>{pct(x['long'])}</td><td>{x['n']:,}</td></tr>" for x in rs)
    parts.append('<details><summary>Numbers by hero</summary><div class="tw"><table class="num sm"><thead><tr><th>Opponent</th><th>Win</th><th>Expected</th><th>Gap</th>' + ''.join(f'<th>{HN[hh]}</th>' for hh in HN) + '<th>Turns</th><th>Over 20 turns</th><th>Fights</th></tr></thead><tbody>' + trs + '</tbody></table></div></details>')
parts.append(NO['enemy_after'])
parts.append('</section>')
parts.append(NO.get('flow_html', ''))
parts.append(NO['plan_html'])
parts.append(NO['appendix_html'])
body = '\n'.join(parts)
page = open(sys.argv[0].replace('gen_report.py', 'report_shell.html')).read().replace('{{BODY}}', body).replace('{{TOC}}', NO['toc_html'])
open(OUT, 'w').write(page)
print('wrote', OUT, len(page))
