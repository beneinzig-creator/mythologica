import json,glob,sys
from collections import Counter
for d in sys.argv[1:]:
    F=[json.loads(l) for f in glob.glob(d+'/*.jsonl') for l in open(f)]
    S=[x for x in F if x.get('t')=='f' and x['opp']=='The Shades of Hades']
    def w(L): return f"{100*sum(x['w'] for x in L)/max(1,len(L)):.0f}% (n {len(L)})"
    T=sum(x['turns'] for x in S)
    print('==',d,'| player wins',w(S),'|',' '.join(h+' '+w([x for x in S if x['h']==h]) for h in('ody','odin','wukong','thoth')))
    W=[x for x in S if x['w']]
    print('  turns %.1f | 20+ turns %.0f%% | life lost in wins %.1f'%(T/len(S),100*sum(x['turns']>20 for x in S)/len(S),sum(x['life0']-x['life1'] for x in W)/max(1,len(W))))
    A=[x['ai'] for x in S if x.get('ai')];pl=Counter();of=Counter();hd=Counter()
    for a in A: pl.update(a['pl']);of.update(a['of']);hd.update(a['hd'])
    ad=sum(a['ad'] for a in A);ra=sum(a['ra'] for a in A);n=len(A);t=sum(a['t'] for a in A)
    print('  holds back %.0f%% | attacks with %.0f%% of ready | army %.1f | unspent mana %.2f'%(100*sum(a['hb'] for a in A)/max(1,ad),100*sum(a['ua'] for a in A)/max(1,ra),sum(a['ar'] for a in A)/t,sum(a['mn'] for a in A)/t))
    print('  plays/fight:',', '.join(f'{k} {v/n:.2f}' for k,v in pl.most_common()));print('  offers/fight:',', '.join(f'{k} {v/n:.2f}' for k,v in of.most_common(5)));print('  held/turn:',', '.join(f'{k} {v/t:.2f}' for k,v in hd.most_common(10)))
