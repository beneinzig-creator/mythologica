# patch_firstturn (Ben, 2026-12-27): who goes first is decided at the start of every combat. 70% you, 30% the opponent,
# and whoever goes second starts with one extra card (as duels already did). See FIRST-TURN.md for how events change the odds.
def _ft(a,b):
    global out
    assert out.count(a)==1,('patch_firstturn',out.count(a),a[:70])
    out=out.replace(a,b)
_ft("try{draw(p,4);startHand(f)}finally{G.deal69=0}G.cmb=0;","try{draw(p,4);startHand(f);ftDeal()}finally{G.deal69=0}G.cmb=0;")
_ft("' of '+FLOORS+': '+f.n);startP()}","' of '+FLOORS+': '+f.n);ftGo()}")
# the opponent's opening turn is turn 0: its draw still flies in, and "every other turn" doesn't count it
_ft("if(!G||!(G.turn||G.deal69||FXH.rel))return;","if(!G||!(G.turn||G.deal69||FXH.rel||G.fst=='e'))return;")
_ft("if(a3Has(s,'xsmoke')&&G.turn%2==0&&a3Room(s))","if(a3Has(s,'xsmoke')&&G.turn&&G.turn%2==0&&a3Room(s))")
_FT_JS=r"""
/* ---- patch_firstturn: who goes first ---- */
const FTB=70;          /* your chance to go first, in percent, before anything changes it */
let FTF=null;          /* tests only: 'p' or 'e' forces the result */
const ftAct=()=>G.a3?3:G.a2?2:1;
/* changes to the odds: G.ftm=[{k,n,f,a,t}], saved with the run. n: points (+10, -20). f: fights left. a: only during that act. t: words for the player */
const ftMods=()=>((G&&G.ftm)||[]).filter(m=>(m.f==null||m.f>0)&&(!m.a||m.a==ftAct()));
function ftOdds(){return Math.max(0,Math.min(100,Math.round(ftMods().reduce((n,m)=>n+m.n,FTB))))}
function ftAdd(k,n,o){o=o||{};const m={k,n};if(o.fights)m.f=o.fights;if(o.act)m.a=ftAct();if(o.t)m.t=o.t;(G.ftm=G.ftm||[]).push(m);return ftOdds()}
/* lasting gifts of the Fates, G.ftk={spin,mana,hands,bow}: more cards or mana whenever you go second, no extra card for an opponent who does;
   bow: fights left in which going first gives 1 extra mana (G.fbo: this fight is one of them) */
const ftPk=k=>(G&&!G.hs&&!G.tut&&G.ftk&&G.ftk[k])||0;
const ftCards=win=>win=='p'?(ftPk('hands')?0:1):1+ftPk('spin'),ftBow=()=>G.fbo&&!G.hs&&!G.tut?1:0,ftMana=()=>G.turn!=1?0:G.fst=='e'?ftPk('mana'):ftBow();
const ftBowT=()=>ftBow()?' with 1 extra mana':'';
/* what the side that goes second starts with: "with an extra card" */
function ftXt(win){const n=ftCards(win),m=win=='p'?0:ftPk('mana');return 'with '+(n>1?n+' extra cards':n?'an extra card':'no extra card')+(m?' and '+m+' extra mana':'')}
function ftDrop(k){G.ftm=(G.ftm||[]).filter(m=>m.k!=k);return ftOdds()}
/* the spin for each fight is fixed by a seed saved with the run: reloading restarts a fight, and must not spin again */
function ftSeed(){if(!G.fts)G.fts=1+Math.floor(Math.random()*4294967294);return G.fts}
function ftRoll(){const s=ftSeed()+'|'+ftAct()+'|'+G.fi+'|'+(G.boss?1:0)+'|'+(G.fin?1:0);let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);
 h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296*100}
{const _p=persist;persist=function(){try{if(G&&G.phase&&!G.tut&&!G.hs&&!G.sbx)ftSeed()}catch(e){}return _p.apply(this,arguments)}}
/* during the opening deal: decide, and give whoever goes second one more card. Lessons always start with you, with no extra cards */
function ftDeal(){G.ftu=[];G.fbo=ftPk('bow')?1:0;if(G.fbo)G.ftk.bow--;if(G.tut){G.fst='p';G.fto=100;return}
 G.fto=ftOdds();G.ftu=ftMods().map(m=>({k:m.k,n:m.n,t:m.t}));G.fst=FTF||(ftRoll()<G.fto?'p':'e');if(G.ftm)G.ftm=G.ftm.filter(m=>m.f==null||--m.f>0);
 const n=ftCards(G.fst);if(n)draw(G.fst=='p'?G.e:G.p,n)}
/* the wheel, once it exists: ftSpin(odds, winner) returns a promise. It only shows the result; without it the fight just begins */
function ftGo(){const foe=G.fst=='e',wheel=typeof ftSpin=='function'&&!G.tut;
 if(!G.tut)log(foe?G.e.nm+': first turn ('+(100-G.fto)+'% chance). You start '+ftXt('e')+'.':'You take the first turn'+ftBowT()+' ('+G.fto+'% chance). '+G.e.nm+' starts '+ftXt('p')+'.');
 if(!foe&&!wheel)return startP();
 G.phase='enemy';G.p.mana=0;G.atkd=0;G.tg={};if(foe)G.msg=G.e.nm+': first turn. You start '+ftXt('e')+'.';render();ftRun(G,G.e,foe,wheel)}
async function ftRun(g,e,foe,wheel){const ok=()=>g===G&&G.e===e&&G.phase=='enemy'&&!G.turn;await null;
 while(ok()&&FXH.on)await wait(100);if(!ok())return;
 if(wheel){try{await Promise.race([ftSpin(G.fto,G.fst),wait(12000)])}catch(x){}}else await wait(1500);
 if(ok())foe?enemyTurn():startP()}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_FT_JS+out[_i:]
