#!/usr/bin/env python3
"""Before/after comparison of normally drafted runs. usage: cmp.py BEFORE_DIR AFTER_DIR [opponent names...]"""
import json,glob,sys,collections
OUT=["The Prophets of Baal","The Crocodiles of Sobek","The Scorpions of Serket","Loki's Court","The White Bone Spirit","The Jotnar","The Watchers","Fenrir's Brood"]
def load(d):
    S=collections.defaultdict(lambda:[0,0]);O=collections.defaultdict(lambda:[0,0]);OH=collections.defaultdict(lambda:[0,0])
    for f in glob.glob(d+'/N_*.jsonl'):
        for l in open(f):
            x=json.loads(l)
            if x['t']!='f':continue
            k=(x['h'],x['act'],'boss' if x['k'] in 'BGF' else 'fight');S[k][0]+=1;S[k][1]+=x['w']
            S[(x['h'],'all','')][0]+=1;S[(x['h'],'all','')][1]+=x['w']
            O[x['opp']][0]+=1;O[x['opp']][1]+=x['w'];OH[(x['opp'],x['h'])][0]+=1;OH[(x['opp'],x['h'])][1]+=x['w']
    return S,O,OH
a,ao,aoh=load(sys.argv[1]);b,bo,boh=load(sys.argv[2])
p=lambda v:f"{100*v[1]/v[0]:4.0f}%" if v[0] else '   -'
print('hero    stage            before  after   (n after)')
for h in ['ody','odin','wukong','thoth']:
    for k in [(h,'all','')]+[(h,ac,t) for ac in (1,2,3) for t in ('fight','boss')]:
        print(f"{h:7} {str(k[1])+' '+k[2]:15} {p(a[k])}  {p(b[k])}   ({b[k][0]})")
print();print('opponent                         before  after   by hero after')
for o in OUT+sys.argv[3:]:
    print(f"{o[:32]:32} {p(ao[o])}  {p(bo[o])}   "+' '.join(f"{h}:{p(boh[(o,h)])}" for h in ['ody','odin','wukong','thoth']))
