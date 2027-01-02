# cmp.py <dir> <tag> [<tag>...] : win rates by opponent, one column per tag, from run.sh output
import sys,json,glob
d,tags=sys.argv[1],sys.argv[2:];T={}
for i,t in enumerate(tags):
    for f in glob.glob(f'{d}/{t}_*.jsonl'):
        for l in open(f):
            try:r=json.loads(l)
            except:continue
            if r.get('t')!='f':continue
            a=T.setdefault((r['h'],r['act'],'REBGF'.index(r['k']),r['opp']),[[0,0] for _ in tags])[i];a[1]+=1;a[0]+=r['w']
for k in sorted(T):print(k[0].ljust(5),k[1],'REBGF'[k[2]],k[3][:34].ljust(35),*[('%3.0f%% (%d)'%(100*a/b,b) if b else '-').ljust(11) for a,b in T[k]])
