# an.py <dir> [tag...] : player win % by tag, hero and act, with turns and life lost when the player wins
import json,glob,sys,collections
d=sys.argv[1];tags=sys.argv[2:] or sorted({f.split('/')[-1].rsplit('_',1)[0] for f in glob.glob(d+'/*.jsonl')})
print(f"{'tag':10}{'n':>6}{'win':>5}  ody odi wuk tho | actI actII odyI | turns long% lifelost army")
for t in tags:
    R=[]
    for f in glob.glob(f'{d}/{t}_*.jsonl'):
        for l in open(f):
            try:x=json.loads(l)
            except:continue
            if x.get('t')=='f' and x.get('k')=='R':R.append(x)
    if not R:continue
    p=lambda L:round(100*sum(x['w'] for x in L)/len(L)) if L else 0
    h=lambda k:[x for x in R if x['h']==k]
    W=[x for x in R if x['w']];T=sum(x['ai']['t'] for x in R if x.get('ai')) or 1
    print(f"{t:10}{len(R):6}{p(R):5}  "+' '.join(f'{p(h(k)):3}' for k in('ody','odin','wukong','thoth'))+f" | {p([x for x in R if x['act']==1]):4} {p([x for x in R if x['act']==2]):5} {p([x for x in h('ody') if x['act']==1]):4} | {sum(x['turns'] for x in R)/len(R):5.1f} {100*sum(x['turns']>20 for x in R)/len(R):5.1f} {sum(x['life0']-x['life1'] for x in W)/max(1,len(W)):7.1f} {sum(x['ai']['ar'] for x in R if x.get('ai'))/T:5.2f}")
