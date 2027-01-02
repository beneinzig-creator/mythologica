import json,glob,sys,collections
d,tag=sys.argv[1],sys.argv[2];R=[]
for f in glob.glob(f'{d}/{tag}_*.jsonl'):
    for l in open(f):
        try:x=json.loads(l)
        except:continue
        if x.get('t')=='f':R.append(x)
p=lambda L:round(100*sum(x['w'] for x in L)/len(L)) if L else 0
for h in sorted({x['h'] for x in R}):
    print('##',h,len(R))
    for a in(1,2,3):
        for k in 'REBGF':
            L=[x for x in R if x['h']==h and x['act']==a and x['k']==k]
            if not L:continue
            print(f" act{a} {k} n={len(L)} win={p(L)}  by fight:",*(f"{p([x for x in L if x['fi']==i])}" for i in sorted({x['fi'] for x in L})),f" turns {sum(x['turns'] for x in L)/len(L):.1f}")
            o=collections.defaultdict(list)
            for x in L:o[x['opp']].append(x)
            for n,M in sorted(o.items(),key=lambda z:-p(z[1])):
                W=[x for x in M if x['w']];print(f"     {p(M):3}%  {n[:34]:34} n={len(M):4} turns {sum(x['turns'] for x in M)/len(M):4.1f} lost-in-win {sum(x['life0']-x['life1'] for x in W)/max(1,len(W)):5.1f} army {sum(x['ai']['ar'] for x in M if x.get('ai'))/max(1,sum(x['ai']['t'] for x in M if x.get('ai'))):.1f} turns>20 {sum(x['turns']>20 for x in M)}")
