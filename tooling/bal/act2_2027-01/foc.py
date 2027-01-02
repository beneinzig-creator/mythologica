# foc.py <dir> : results of focused runs (one opponent forced per tag), pooled by opponent
import json,glob,sys,collections as C
T=C.defaultdict(list)
for f in glob.glob(sys.argv[1]+'/*.jsonl'):
    for l in open(f):
        try:r=json.loads(l)
        except:continue
        if r.get('t')=='f':T[(f.split('/')[-1].split('_')[0],r['opp'],r['act'])].append(r)
import re
for (t,o,a),L in sorted(T.items()):
    if re.sub('[^A-Za-z]','',o)[:10]==t:print(f"{o[:36]:37} act{a} {100*sum(x['w'] for x in L)/len(L):3.0f}% n={len(L)} turns {sum(x['turns'] for x in L)/len(L):.1f}")
