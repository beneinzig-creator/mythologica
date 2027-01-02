# pool.py <dir> ... : win rate of the twenty reworked fights, counting every fight against them in any run (not only the focused ones)
import json,glob,sys,os,collections as C
N=[l.strip().split('|') for l in open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fights.txt')) if '|' in l];T=C.defaultdict(list)
for d in sys.argv[1:]:
    for f in glob.glob(d+'/*.jsonl'):
        for l in open(f):
            try:r=json.loads(l)
            except ValueError:continue
            if r.get('t')=='f' and r.get('act')==1:T[r['h'],r['opp']].append(r)
for h,o in N:
    L=next((v for (a,b),v in T.items() if a==h and b.startswith(o)),[])
    if L:print(f"{h:7}{o:30}{100*sum(x['w'] for x in L)/len(L):3.0f}% {len(L):4} turns {sum(x['turns'] for x in L)/len(L):.1f}")
