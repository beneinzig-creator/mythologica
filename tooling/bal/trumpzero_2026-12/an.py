import json,glob,sys,collections,math
d=sys.argv[1];D={'base':[],'zero':[]};T1={'base':[],'zero':[]}
for a in D:
    for f in glob.glob(f'{d}/{a}_*.jsonl'):
        for l in open(f):
            try:x=json.loads(l)
            except:continue
            if x.get('t')=='f':D[a].append(x)
    for f in glob.glob(f'{d}/{a}_*.log'):
        for l in open(f):
            if l.startswith('T1 '):T1[a].append(json.loads(l[3:]))
C0=set('Cicones|Jotnar|Loki|Heavenly Host|Tomb Robbers|Cattle|Sphinx|Hector|Scylla|Charybdis|Jörmungandr|Wild Hunt|Hrungnir|Apophis|Set, Lord|Sekhmet|Lucifer|Ahriman|Abaddon|Beast of|Legion'.split('|'))
free=lambda n:n!="Hel's Legion" and any(k in n for k in C0)
p=lambda L:100*sum(x['w'] for x in L)/len(L) if L else float('nan')
def row(n,f):
    A,B=[[x for x in D[a] if f(x)] for a in('base','zero')]
    if not A or not B:return None
    a,b=p(A),p(B);se=math.sqrt(a*(100-a)/len(A)+b*(100-b)/len(B))
    w=lambda L:sum(x['turns'] for x in L)/len(L)
    print(f"{n[:36]:37}{len(A):6}{len(B):6}{a:6.0f}{b:6.0f}{b-a:+7.1f}  +/-{1.96*se:4.1f}  turns {w(A):4.1f}>{w(B):4.1f}")
print(f"{'':37}{'n0':>6}{'n1':>6}{'cost1':>6}{'cost0':>6}{'diff':>7}")
row('ALL',lambda x:1)
for fr in(0,1):row('trump was free' if fr else 'trump cost 1',lambda x:free(x['opp'])==bool(fr))
for k,n in(('R','regular'),('E','elite'),('B','boss'),('G','act3 general'),('F','final')):
  for act in(1,2,3):row(f'{n} act {act} changed',lambda x:x['k']==k and x['act']==act and not free(x['opp']))
for h in('ody','odin','wukong'):row(h+' changed',lambda x:x['h']==h and not free(x['opp']))
row('suitors as ody',lambda x:x['h']=='ody' and 'Suitors' in x['opp'])
print()
for k in 'REBGF':
    N=sorted({x['opp'] for a in D for x in D[a] if x['k']==k},key=lambda n:p([x for x in D['zero'] if x['opp']==n])-p([x for x in D['base'] if x['opp']==n]))
    for n in N:row(('* ' if free(n) else '  ')+k+' '+n,lambda x:x['opp']==n and x['k']==k)
for a in T1:
    L=[x for x in T1[a] if not free(x[0])]
    if L:print(a,'first turn n',len(L),'unspent %.2f'%(sum(x[2] for x in L)/len(L)),'army %.2f'%(sum(x[4] for x in L)/len(L)),'empty board %d%%'%(100*sum(x[4]==0 for x in L)/len(L)),'trump out %d%%'%(100*sum(bool(x[3]) for x in L)/len(L)))
    Z=[x for x in T1[a] if x[3] is False];print('   no trump:',collections.Counter(x[0] for x in Z).most_common(6))
