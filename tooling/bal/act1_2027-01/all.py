# all.py <dir> ... : one line per opponent (and per variant folder) with the player's win rate, every run pooled
import json,glob,sys,re,collections as C
for d in sys.argv[1:]:
    T=C.defaultdict(list)
    for f in glob.glob(d+'/**/*.jsonl',recursive=True):
        for l in open(f):
            try:r=json.loads(l)
            except:continue
            if r.get('t')=='f' and re.sub('[^A-Za-z]','',r['opp'])[:10]==f.split('/')[-1].split('_')[0]:T[(r['opp'][:24],f[len(d):].rsplit('/',1)[0])].append(r)
    for (o,v),L in sorted(T.items()):print(f"{o:25}{v:16} {100*sum(x['w'] for x in L)/len(L):3.0f}% n={len(L):4} turns {sum(x['turns'] for x in L)/len(L):.1f} k={L[0]['k']}")
