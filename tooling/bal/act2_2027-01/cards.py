# cards.py <dir> <tag> [opponent filter]: per opponent, how the AI used its cards (plays per fight, offers, card-turns stuck in hand)
import json,glob,sys,collections
d,tag=sys.argv[1:3];F=sys.argv[3] if len(sys.argv)>3 else '';O=collections.defaultdict(list)
for f in glob.glob(f'{d}/{tag}_*.jsonl'):
    for l in open(f):
        try:x=json.loads(l)
        except:continue
        if x.get('t')=='f' and x['act']==2 and x.get('ai') and F in x['opp']:O[x['opp']].append(x)
for o,L in O.items():
    n=len(L);S=lambda k:sum((collections.Counter(x['ai'][k]) for x in L),collections.Counter());t=sum(x['ai']['t'] for x in L)
    lose=[x for x in L if not x['w']];win=[x for x in L if x['w']]
    print(f"## {o} n={n} player wins {100*len(win)//n}%  turns {t/n:.1f}  unspent mana/turn {sum(x['ai']['mn'] for x in L)/max(1,t):.2f}  attacks {sum(x['ai']['ua'] for x in L)}/{sum(x['ai']['ra'] for x in L)} ready")
    P,H=S('pl'),S('hd')
    for c,k in P.most_common():
        a=[x['w'] for x in L if x['ai']['pl'].get(c)];print(f"   {c[:30]:30} played {k/n:.2f}/fight  held {H.get(c,0)/n:.2f}  player win when played {100*sum(a)//max(1,len(a))}%")
    for c,k in H.items():
        if c not in P:print('   NEVER PLAYED',c,k)
    print('   offers',', '.join(f'{c} {k/n:.2f}' for c,k in S('of').most_common(6)))
