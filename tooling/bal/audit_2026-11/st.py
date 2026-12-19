import json,glob,sys,collections as Cc
pat=sys.argv[1]
F=[]
for f in glob.glob(pat):
    for l in open(f):
        try:r=json.loads(l)
        except:continue
        if r.get('t')=='f':F.append(r)
def key(r):
    k=r['k']; 
    if k=='R': return 'A%d R%d'%(r['act'],r['fi']+1)
    return 'A%d %s'%(r['act'],k)
H=['ody','odin','wukong','thoth']
agg=Cc.defaultdict(lambda:[0,0]);hag=Cc.defaultdict(lambda:[0,0])
for r in F:
    if r['act']>2: continue
    agg[key(r)][0]+=r['w'];agg[key(r)][1]+=1
    hag[(key(r),r['h'])][0]+=r['w'];hag[(key(r),r['h'])][1]+=1
order=['A1 R1','A1 R2','A1 R3','A1 R4','A1 E','A1 B','A2 R1','A2 R2','A2 R3','A2 R4','A2 E','A2 B']
print('%-6s %5s %5s '%('stage','all','n')+' '.join('%6s'%h for h in H))
for k in order:
    a=agg[k]
    if not a[1]:continue
    print('%-6s %5.0f %5d '%(k,100*a[0]/a[1],a[1])+' '.join('%6.0f'%(100*hag[(k,h)][0]/max(1,hag[(k,h)][1])) for h in H))
if len(sys.argv)>2:
    print('\nelites by act/hero (win%, n, turns)')
    e=Cc.defaultdict(lambda:[0,0,0])
    for r in F:
        if r['k']!='E' or r['act']>2:continue
        x=e[(r['opp'],r['act'],r['h'])];x[0]+=r['w'];x[1]+=1;x[2]+=r['turns']
    for (o,a,h),x in sorted(e.items()):
        print('%-28s A%d %-7s %4.0f%% n=%3d t=%.1f'%(o,a,h,100*x[0]/x[1],x[1],x[2]/x[1]))
