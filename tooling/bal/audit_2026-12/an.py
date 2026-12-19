# Per-opponent summary of the Dec 2026 audit: win rates by hero and act, fight length, damage taken, and how the AI played.
import json,glob,sys,collections as C
pat=sys.argv[1] if len(sys.argv)>1 else 'data/full_*.jsonl'
F=[]
for f in glob.glob(pat):
    for l in open(f):
        try:r=json.loads(l)
        except:continue
        if r.get('t')=='f' and r['act']<=2:F.append(r)
H=['ody','odin','wukong','thoth']
by=C.defaultdict(list)
for r in F: by[r['opp']].append(r)
out={}
for o,L in by.items():
    d={'kind':L[0]['k'],'realm':L[0]['realm'],'n':len(L),'win':sum(r['w'] for r in L)/len(L)}
    d['hero']={h:(sum(r['w'] for r in L if r['h']==h)/max(1,sum(1 for r in L if r['h']==h)),sum(1 for r in L if r['h']==h)) for h in H}
    d['act']={a:(sum(r['w'] for r in L if r['act']==a)/max(1,sum(1 for r in L if r['act']==a)),sum(1 for r in L if r['act']==a)) for a in (1,2)}
    d['turns']=sum(r['turns'] for r in L)/len(L)
    W=[r for r in L if r['w']];d['lostWin']=sum(r['life0']-max(r['life1'],0) for r in W)/max(1,len(W))
    d['long']=sum(1 for r in L if r['turns']>=20)/len(L)
    A=[r['ai'] for r in L if r.get('ai')]
    t=sum(a['t'] for a in A) or 1
    d['ai']={'mana':sum(a['mn'] for a in A)/t,'army':sum(a['ar'] for a in A)/t,'playsPerTurn':sum(sum(a['pl'].values()) for a in A)/t,
      'holdback':sum(a['hb'] for a in A)/max(1,sum(a['ad'] for a in A)),'atkShare':sum(a['ua'] for a in A)/max(1,sum(a['ra'] for a in A)),
      'plays':dict(C.Counter({k:v for a in A for k,v in a['pl'].items()}).most_common()),'offers':dict(C.Counter({k:v for a in A for k,v in a['of'].items()}).most_common()),
      'held':{k:v/t for k,v in C.Counter({k:v for a in A for k,v in a['hd'].items()}).most_common()}}
    # proper sums (Counter update)
    pl=C.Counter();of=C.Counter();hd=C.Counter()
    for a in A: pl.update(a['pl']);of.update(a['of']);hd.update(a['hd'])
    d['ai']['plays']={k:round(v/len(A),2) for k,v in pl.most_common()};d['ai']['offers']={k:round(v/len(A),2) for k,v in of.most_common()};d['ai']['held']={k:round(v/t,2) for k,v in hd.most_common()}
    out[o]=d
if '--json' in sys.argv: print(json.dumps(out,indent=1));sys.exit()
K={'R':0,'E':1,'B':2}
for o,d in sorted(out.items(),key=lambda x:(H.index(x[1]['realm']) if x[1]['realm'] in H else 9,K.get(x[1]['kind'],3),x[0])):
    if d['kind'] not in K:continue
    a=d['ai']
    print('%-34s %s %-6s n%4d win %3.0f%% | %s | A1 %3.0f A2 %3.0f | t%4.1f lostW %4.1f long%3.0f%% | mana %.1f army %.1f plays %.1f hold %.0f%% atk %.0f%%'%(o[:34],d['kind'],d['realm'],d['n'],100*d['win'],' '.join('%s %3.0f'%({'ody':'Oy','odin':'On','wukong':'Wu','thoth':'Th'}[h],100*d['hero'][h][0]) for h in H),100*d['act'][1][0],100*d['act'][2][0],d['turns'],d['lostWin'],100*d['long'],a['mana'],a['army'],a['playsPerTurn'],100*a['holdback'],100*a['atkShare']))
