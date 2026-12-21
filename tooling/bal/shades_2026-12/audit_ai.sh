#!/bin/bash
# counts suspicious AI decisions. usage: audit_ai.sh game.html OUTDIR FIGHTS
cd "$(dirname "$0")/../.."; mkdir -p $2
for h in ody odin wukong thoth; do for i in 1 2; do node bal/shades_2026-12/audit_ai.js $1 $h $3 2 > $2/$h$i.json 2>$2/$h$i.err & done; done; wait
python3 - $2 <<'P'
import json,glob,sys
from collections import Counter
C=Counter();X={};T=0
for f in glob.glob(sys.argv[1]+'/*.json'):
    try: j=json.loads(open(f).read().strip().split('\n')[-1])
    except Exception as e: print('bad',f);continue
    C.update(j['AU']);T+=j['TN']
    for k,v in j['EX'].items(): X.setdefault(k,[]).extend(v)
print('AI turns',T)
for k,v in sorted(C.items()): print(v,k)
for k in sorted(X):
    if k[0]=='!' or 'shagam' in k or 'shajax' in k or 'tiresias' in k and 'offer' in k: print('\n##',k); [print('  ',x[:260]) for x in X[k][:4]]
P
