# cards.py <dir> <part of the opponent's name> : how the AI used its cards: plays per fight (h = card-turns stuck in hand), offers, attacks
import json,glob,sys,collections as C
d,F=sys.argv[1:3];L=[]
for f in glob.glob(d+'/**/*.jsonl',recursive=True):
    for l in open(f):
        try:x=json.loads(l)
        except:continue
        if x.get('t')=='f' and x.get('ai') and F in x['opp']:L.append(x)
n=len(L) or 1;P=C.Counter();H=C.Counter();O=C.Counter()
for x in L:P.update(x['ai']['pl']);H.update(x['ai']['hd']);O.update(x['ai']['of'])
t=sum(x['ai']['t'] for x in L) or 1
print('##',F,n,'win',100*sum(x['w'] for x in L)//n,'turns',round(t/n,1),'unspent',round(sum(x['ai']['mn'] for x in L)/t,2),'atk',sum(x['ai']['ua'] for x in L),'/',sum(x['ai']['ra'] for x in L),'lost in wins',round(sum(x['life0']-x['life1'] for x in L if x['w'])/max(1,sum(x['w'] for x in L)),1))
print('  ',', '.join(f"{c[:20]} {k/n:.2f}(h{H[c]/n:.1f})" for c,k in P.most_common()));print('   never',[c for c in H if c not in P],'offers',dict((c,round(k/n,2)) for c,k in O.most_common(5)))
