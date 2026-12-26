# patch_aiafter (Ben, 2026-12-25): opponents can play cards after combat too, when that's better.
# The AI used to cast only before its attack. Now its card-playing step (aiPlays) runs twice:
#  - before combat, as before. New: a body it wants to offer attacks first if nothing can block it, and the mana for
#    the card it pays for is kept back (aiWait)
#  - after combat (aiAfter): refill space freed by deaths, finish wounded army members, offer spent attackers.
#    Not cast after combat: "until end of turn" and tapping spells (they only help an attack)
def _af(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:70],out.count(a))
    out=out.replace(a,b)
_s=out.index("let ns=0;const lethalNow=()=>")
_m=out.index("try{if(thEnemyWear(e,0)){render()}}catch(e2){}",_s)
_t=out.index("/* stances */",_m)
_p=out.index("let plan=attackPlan(e,p);",_t)
_plays,_wear,_st=out[_s:_m],out[_m:_t],out[_t:_p]
def _in(t,a,b):
    assert t.count(a)==1,(a[:60],t.count(a))
    return t.replace(a,b)
_plays=_in(_plays,"if(lethalNow())break;","if(!G.aft&&lethalNow())break;")
_plays=_in(_plays,"filter(x=>x.pl&&x.pl.s>0)","filter(x=>x.pl&&x.pl.s>0&&!(G.aft&&aiPre(x.c)))")
_plays=_in(_plays,"aff=opts.filter(x=>cost(x.c)<=e.mana)","aff=opts.filter(x=>cost(x.c)<=aiFree(e))")
_plays=_in(_plays,"if(ok){S.forEach(","if(ok&&!aiWait(e,c,S)){S.forEach(")
_st=_in(_st,"LETHAL=r0.length&&","LETHAL=!G.aft&&r0.length&&")
_st=_in(_st,"if(!!c.def!=!!want&&","if(!!c.def!=!!want&&(want||!G.aft)&&")
_st=_in(_st,"try{suiSettle(e,LETHAL)}catch(x){}","if(!G.aft)try{suiSettle(e,LETHAL)}catch(x){}")
_st=_in(_st,"if(!await pause())return","if(!await pause())return 0")
_FN=("async function aiPlays(e,p,g,pause){"+_plays+"return 1}\n"
"async function aiStances(e,p,pause){"+_st+"return 1}\n")
out=out[:_s]+"e._rsv=0;G.aft=0;if(!await aiPlays(e,p,g,pause))return;\n"+_wear+"if(!await aiStances(e,p,pause))return;\n"+out[_p:]
_i=out.index("async function enemyTurn(){")
out=out[:_i]+_FN+out[_i:]
_af("log(e.nm+' holds position.');return endE()}","log(e.nm+' holds position.');return aiAfter()}")
_af("render()}else endE()}","render()}else aiAfter()}")
_af("S.forEach(f=>{offer(e,f);e._ro++});G.eForce=c;return 1}","if(aiWait(e,c,S))return 0;S.forEach(f=>{offer(e,f);e._ro++});G.eForce=c;return 1}")
_af("catch(z){return false}})())){offer(e,x);return 1}}return 0}","catch(z){return false}})())){const _b=e.hand.find(c=>cost(c)>e.mana&&cost(c)<=after&&(()=>{try{const P=planScore(c);return P&&P.s>0}catch(z){return false}})());if(_b&&aiWait(e,_b,[x]))return 0;offer(e,x);return 1}}return 0}")
_af("const canAtk=c=>{","const canAtk=c=>{if(G&&G.aft&&G.e&&G.e.bf.includes(c))return false;")
_AF_JS=r"""
/* ---- patch_aiafter ---- */
/* spells that only help an attack */
function aiPre(c){const d=D[c.id],t=String(d[6]||'');return 'SI'.includes(d[2])&&!AMU[c.id]&&(/until end of turn/i.test(t)||/\btaps?\b/i.test(t)&&!/untap|stays? tapped/i.test(t))}
/* mana left once the card waiting for after combat is paid for */
function aiFree(e){const r=e._rsv;return r&&!G.aft&&e.hand.includes(r.c)?Math.max(0,Math.min(e.mana,e.mana+r.g-cost(r.c))):e.mana}
/* 1: attack with these bodies first and offer them after combat (nothing can block them, and the card they pay for gains nothing by coming early) */
function aiWait(e,c,S){try{if(G.aft||G.tut||e!==G.e)return 0;if(e._rsv)return e.hand.includes(e._rsv.c)?1:0;
 const d=D[c.id];if(d[2]!='C'||has(c,'h')||(d[5]||'').includes('h')||ETB[c.id]||FOE[c.id]&&(FOE[c.id].etb||FOE[c.id].aura||FOE[c.id].oaura||FOE[c.id].allyEnter))return 0;
 const B=cr(G.p).filter(b=>!b.tap&&!has(b,'n'));
 if(!S.every(f=>canAtk(f)&&pwr(f)>0&&!B.some(b=>canBlock(b,f))))return 0;
 e._rsv={c,g:S.reduce((n,f)=>n+sv(f),0)};return 1}catch(x){return 0}}
async function aiAfter(){const g=G,e=G.e,p=G.p;
 if(!e||G.tut||(typeof hsOn=='function'&&hsOn()))return endE();
 await Promise.resolve();if(g!=G||['victory','lost','kleos'].includes(G.phase))return;
 G.phase='enemy';G.qp=0;G.qk=0;G.qrs=0;G.eForce=0;G.aft=1;
 const PT=e.bf.some(x=>isId(x,'fate'))?5000:3000;
 const pause=async()=>{render();let r=PT;while(r>0){await wait(100);if(g!=G)return false;if(G.phase!='enemy')return false;if(G.qp)continue;if(G.qrs){G.qrs=0;r=PT;continue}r-=100}return g==G&&G.phase=='enemy'};
 try{const h=e.hand.length,b=cr(e).length;
  /* Hel's Legion offers through its own routine: run it again if that lands a card now */
  if(!G.boss&&aiTr(e)=='naglf'&&e.hand.some(x=>x.id!='draug'&&D[x.id][2]=='C'&&cost(x)<=e.mana+1)&&cr(e).some(x=>x.id=='draug'))nagAI(e);
  if(!await aiPlays(e,p,g,pause))return;
  if(e.hand.length!=h||cr(e).length!=b){try{if(thEnemyWear(e,0))render()}catch(x){}if(!await aiStances(e,p,pause))return}
 }catch(x){console.error('aiAfter',x)}finally{g.aft=0;e._rsv=0}
 return endE()}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_AF_JS+out[_i:]
