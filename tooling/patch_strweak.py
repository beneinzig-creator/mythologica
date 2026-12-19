# patch_strweak (Ben, 2026-12-20): one plain meaning for "strongest" and "weakest", everywhere.
# - strongest = the army member with the most power + health added up (current health, after damage); a tie goes to
#   the one with more power. weakest = the least power + health; a tie goes to the one with less power.
# - no keyword bonuses: before, most cards ranked by a hidden value score (Flying +1.5, Venomous +2 ...), some by power
#   only, some by health only. Ben: "factoring in keywords is gonna make it too complicated".
# - the hover menu defines both words wherever a card uses them.
# - only the rules change. When the AI is weighing a play (planScore) it keeps ranking targets by its value score.
# - cards that say "the most power" or "the least health" keep doing exactly that.
# Runs last, so it sees every earlier patch's card code: keep it the last exec in build.py.
def _sw(a,b,n=1):
    # n=0: at least once (the count differs with and without patch_poly's copy of the Cyclops Brute)
    global out
    assert (out.count(a)>=1 if n==0 else out.count(a)==n),(a[:70],out.count(a))
    out=out.replace(a,b)
def _sws(anchor,a,b,n=1):
    """replace a (n times) inside the code that follows anchor (up to the next F(' definition)"""
    global out
    i=out.find(anchor);assert i>=0,anchor
    j=out.find("F('",i+len(anchor));j=len(out) if j<0 else j
    seg=out[i:j];assert seg.count(a)==n,(anchor,a[:60],seg.count(a))
    out=out[:i]+seg.replace(a,b)+out[j:]

# the shared rule, declared where the foe helpers live (function declarations, so every script can call them)
_sw("const fTop=L=>L.slice().sort((a,b)=>ev(b)-ev(a))[0];\nconst fLow=L=>L.slice().sort((a,b)=>ev(a)-ev(b))[0];",
"function swV(x){return pwr(x)+Math.max(0,th(x)-x.dmg)} function swS(a,b){return swV(b)-swV(a)||pwr(b)-pwr(a)} "
"function swW(a,b){return swV(a)-swV(b)||pwr(a)-pwr(b)} function strongest(L){return L&&L.length?L.slice().sort(swS)[0]:undefined} "
"function weakest(L){return L&&L.length?L.slice().sort(swW)[0]:undefined} function swPw(L){const t=strongest(L);return t?pw(t):0} var SWAI=0; "
"const fTop=L=>SWAI?L.slice().sort((a,b)=>ev(b)-ev(a))[0]:strongest(L); const fLow=L=>SWAI?L.slice().sort((a,b)=>ev(a)-ev(b))[0]:weakest(L);")

# cards that ranked by power only
_sw("priest:(s,o)=>{const b=best(tg(o).filter(c=>!c.tap));if(b)b.tap=1}","priest:(s,o)=>{const b=strongest(tg(o).filter(c=>!c.tap));if(b)b.tap=1}")
_sw("{const t=best(tg(o).filter(c=>!c.tap));if(t){t.tap=1;log('Poppy smoke","{const t=strongest(tg(o).filter(c=>!c.tap));if(t){t.tap=1;log('Poppy smoke")
_sw("skinw:(s,o)=>{const t=best(tg(o));","skinw:(s,o)=>{const t=strongest(tg(o));")
_sw("lokis:(s,o)=>{const t=best(tg(o));","lokis:(s,o)=>{const t=strongest(tg(o));")
_sw("const Q=best(cr(p));if(Q){Q.qy=1;","const Q=strongest(cr(p));if(Q){Q.qy=1;")
_sw("const t=best(cr(e));if(t){t.pa++;t.pd++;log('The Forge-Fire flares","const t=strongest(cr(e));if(t){t.pa++;t.pd++;log('The Forge-Fire flares",2)
_sw("const t=best(tg(o).filter(x=>!x.tap))||best(tg(o));if(t){t.tap=1;t.frz=1;","const t=strongest(tg(o).filter(x=>!x.tap))||strongest(tg(o));if(t){t.tap=1;t.frz=1;")
_sw("verd:(s,o)=>{const t=best(tg(o).filter(x=>!x.tap));","verd:(s,o)=>{const t=strongest(tg(o).filter(x=>!x.tap));")
_sw(",strong=o=>cr(o).slice().sort((a,b)=>pw(b)-pw(a))[0];",",strong=o=>strongest(cr(o));")
_sw("const hfStrong=L=>L.slice().sort((a,b)=>pwr(b)-pwr(a)||(th(b)-b.dmg)-(th(a)-a.dmg))[0];","const hfStrong=L=>strongest(L);")
_sw("oppCast:(s,o)=>{const t=cr(s).sort((a,b)=>pw(a)-pw(b))[0];","oppCast:(s,o)=>{const t=weakest(cr(s));")
_sws("F('lokis',","const L=cr(o).slice().sort((a,b)=>pw(b)-pw(a));const a=L[0]","const L=cr(o).slice().sort(swS);const a=L[0]")
# "equal to the power of ... strongest": the power of the strongest, not the highest power
_sws("F('esw',","Math.max(0,...cr(s).filter(x=>x.pred).map(pw))","swPw(cr(s).filter(x=>x.pred))",2)
_sws("F('mecho',","Math.max(0,...cr(o).map(pw))","swPw(cr(o))",2)
_sws("F('xclub',","Math.max(0,...cr(s).map(pw))","swPw(cr(s))",2)
_sw("['boxing','the strongest army member',s=>Math.max(0,...cr(s).map(pw))]","['boxing','the strongest army member',s=>{const t=strongest(cr(s));return t?swV(t):0}]")
# cards that ranked by health only
_sw("tg(o).sort((a,b)=>(th(a)-a.dmg)-(th(b)-b.dmg))[0]","weakest(tg(o))",2)
_sw("const t=L.slice().sort((a,b)=>(th(a)-a.dmg)-(th(b)-b.dmg)||pwr(a)-pwr(b))[0];log('The Six Heads","const t=weakest(L);log('The Six Heads")
_sw("const t=L.slice().sort((a,b)=>(pw(a)+th(a))-(pw(b)+th(b)))[0];t.pa++;t.pd++;log('The Pack grows","const t=weakest(L);t.pa++;t.pd++;log('The Pack grows")
# cards that ranked by the hidden value score
_sw("hekmag:(s,o)=>{const t=tg(o).sort((a,b)=>ev(b)-ev(a))[0]","hekmag:(s,o)=>{const t=strongest(tg(o))")
_sw("const L=tg(p).filter(c=>!c.tap&&D[c.id][1]>=2&&!TOKE.includes(c.id)).sort((a,b)=>ev(b)-ev(a));const t=L[0];",
    "const L=tg(p).filter(c=>!c.tap&&D[c.id][1]>=2&&!TOKE.includes(c.id));const t=strongest(L);")
_sw("const t=cr(p).filter(x=>nameInfo(x).keys||nameInfo(x).die.length||nameInfo(x).ab.length).sort((a,b)=>ev(b)-ev(a))[0];",
    "const t=strongest(cr(p).filter(x=>nameInfo(x).keys||nameInfo(x).die.length||nameInfo(x).ab.length));")
_sw("const t=cr(o).filter(x=>!x.id.startsWith('nm')).sort((a,b)=>ev(b)-ev(a))[0];if(t)thErase(t,s)","const t=strongest(cr(o).filter(x=>!x.id.startsWith('nm')));if(t)thErase(t,s)")
_sw("const t=cr(o).filter(x=>!x.part&&D[x.id][1]>=2).sort((a,b)=>ev(b)-ev(a))[0];if(t)thSunder(t,s)","const t=strongest(cr(o).filter(x=>!x.part&&D[x.id][1]>=2));if(t)thSunder(t,s)")
_sw("if(a3Has(s,'xaza')&&isC(c)){const t=cr(o).sort((a,b)=>ev(b)-ev(a))[0];","if(a3Has(s,'xaza')&&isC(c)){const t=strongest(cr(o));")
_sw("const t=cr(o).filter(x=>!x.mk).sort((a,b)=>ev(b)-ev(a))[0];if(t){t.mk=1;","const t=strongest(cr(o).filter(x=>!x.mk));if(t){t.mk=1;")
_sw("cr(o).slice().sort((a,b)=>ev(a)-ev(b)).slice(0,2)","cr(o).slice().sort(swW).slice(0,2)",0)

_SW_JS=r"""
/* ---- patch_strweak ---- */
/* while the AI weighs a play it ranks targets by its own value score, keywords included */
{const _p=planScore;planScore=function(){SWAI++;try{return _p.apply(this,arguments)}finally{SWAI--}}}
GLX.push(
 [/\bstrongest\b/i,'Strongest','the army member with the most power and health added together. If two are tied, the one with more power.'],
 [/\bweakest\b/i,'Weakest','the army member with the least power and health added together. If two are tied, the one with less power.']);
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_SW_JS+out[_i:]
