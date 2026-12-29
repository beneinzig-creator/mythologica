# patch_prisoner (Ben, 2026-12-29): what only the Prisoner can give. Two cards a hero, found nowhere else, take one or leave it; the Crooked
# Knucklebone (once each fight, spin again for who goes first); and the little wooden carving that says he owes you a life.
# The place itself is in patch_events.py (CAPT, capFree) and places/captive.js. Test: ut99_prisoner.js. Runs after patch_eventonly (EVO) and patch_roulette.
def _pr(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_prisoner',out.count(a),a[:90]);out=out.replace(a,b)
# the hover of a card tied down
_pr("L.push(c.frz?'Frozen: tapped and skips its next untap.'","L.push(c.tied?\"Tied down: it doesn't untap for the rest of the fight.\":c.frz?'Frozen: tapped and skips its next untap.'")
# who has the extra card: it goes back if the wheel is spun again
_pr("const n=ftCards(G.fst);if(n)draw(G.fst=='p'?G.e:G.p,n)}","G.rsp=0;ftExtra()}\n/* the cards for whoever goes second, remembered in G.ftx: a second spin takes them back */\nfunction ftExtra(){const n=ftCards(G.fst),q=G.fst=='p'?G.e:G.p,h=q.hand.map(c=>c.u);if(n)draw(q,n);G.ftx=q.hand.map(c=>c.u).filter(u=>!h.includes(u))}")
_pr("function ftGo(){const foe=G.fst=='e',wheel=typeof ftSpin=='function'&&!G.tut;","function ftGo(){const wheel=typeof ftSpin=='function'&&!G.tut;if(!wheel&&prMay()&&G.fst=='e')ftAgain();const foe=G.fst=='e';")
# the fight waits as long as you think about it, and starts with whoever the last spin named
_pr("await Promise.race([ftSpin(G.fto,G.fst),wait(20000)])","await Promise.race([ftSpin(G.fto,G.fst),prWait(20000)])")
_pr(" if(ok())foe?enemyTurn():startP()}"," if(ok())G.fst=='e'?enemyTurn():startP()}")
# on the table the wheel is asked about before the cards are dealt
_pr("()=>my===tok&&T.on);if(my!==tok)return}clock+=.01}","()=>my===tok&&T.on);if(my!==tok)return;if(G.rsp)Object.assign(S,note(G.phase))}clock+=.01}")
# ---- the carving on the table ----
_pr("AR={horn:.7104,bell:1.6289,","AR={idol_ody:IDR,horn:.7104,bell:1.6289,")
_pr("const D0=1000,Y0=232,","const IDR=1.65,IDP={ody:[228,804,82],odin:[316,648,56],wukong:[316,648,56]};let idl=null,idz=null,ids=null;\n// its shadow lies on the table by itself, drawn for a carving 100 wide and 165 high: dark where the base stands, long to the lower right, away from the lamp\nconst IDSH='<svg viewBox=\"0 0 100 165\"><defs><filter id=\"si1\" x=\"-40%\" y=\"-50%\" width=\"180%\" height=\"200%\"><feGaussianBlur stdDeviation=\"6\"/></filter><filter id=\"si2\" x=\"-30%\" y=\"-30%\" width=\"160%\" height=\"160%\"><feGaussianBlur stdDeviation=\"2\"/></filter><radialGradient id=\"si3\"><stop offset=\"0\" stop-color=\"#c0803a\" stop-opacity=\".3\"/><stop offset=\"1\" stop-color=\"#a8662a\" stop-opacity=\"0\"/></radialGradient></defs><ellipse cx=\"78\" cy=\"140\" rx=\"150\" ry=\"82\" fill=\"url(#si3)\"/><path d=\"M6 128L46 168C76 180 112 190 142 182C168 174 166 150 140 142L98 122L56 92Z\" filter=\"url(#si1)\" opacity=\".9\"/><path d=\"M3 127L46 169L104 137L98 120L54 92Z\" filter=\"url(#si2)\"/></svg>';\nconst D0=1000,Y0=232,")
_pr("horn.e.classList.add('prop');","ids=document.createElement('div');ids.className='ids';ids.innerHTML=IDSH;objs.appendChild(ids);idl=spr(228,804,82,['idol_ody']);idl.e.classList.add('idl');idz=document.createElement('div');idz.className='zn idz';hot.appendChild(idz);horn.e.classList.add('prop');")
_pr("H.classList.add('tfon');R.style.display='';","{const p=IDP[hero()]||IDP.ody,h=p[2]*IDR;Object.assign(idl,{X:p[0],Y:p[1],W:p[2]});idl.e.style.width=p[2]+'px';idl.e.style.height=h+'px';ids.style.cssText=`left:${p[0]-p[2]/2}px;top:${p[1]-h/2}px;width:${p[2]}px;height:${h}px`;put(idl.im[0],DIR+'idol_'+(IDP[hero()]?hero():'ody')+'.webp');idz.style.cssText=`left:${p[0]-p[2]*.6}px;top:${p[1]-h*.55}px;width:${p[2]*1.2}px;height:${h*1.1}px`;idz.dataset.stip=PROWE;idz.setAttribute('role','img');idz.setAttribute('aria-label',PROWE);idolSet(G.owe==1)}H.classList.add('tfon');R.style.display='';")
_pr("/* ---------- where a card rests ---------- */","""const idolSet=on=>{if(!idl)return;gsap.killTweensOf(idl);Object.assign(idl,{r:0,q:1,sx:1,dy:0});gsap.killTweensOf(ids);ids.style.opacity=idl.e.style.opacity=on?1:0;idl.e.classList.remove('lit');idz.style.display=on?'':'none'};
// the debt is paid: the carving lifts, burns bright, and falls to ash
const idolPay=t=>{call(t,()=>{idz.style.display='none';idl.e.classList.add('lit');gsap.to(ids,{opacity:.45,duration:.45});snd('chime')});to(idl,t,.45,{dy:-34,q:1.35},'power2.out');call(t+.95,()=>{fx.push({t:clock,d:1.5,n:46,x:idl.X,y:idl.Y-30,v:96,up:130,f:170});wake(1.8);snd('crack');snd('smoke');gsap.to([idl.e,ids],{opacity:0,duration:.45})});to(idl,t+.95,.45,{q:1.55,dy:-44},'power2.in')};
/* ---------- where a card rests ---------- */""")
_pr("sel:(G.sel||[]).slice(),blk:G.blk,","sel:(G.sel||[]).slice(),blk:G.blk,owe:G.owe||0,")
_pr("function step(P,S,t=0){seat(P,S);const cards=()=>[...C.values()];","function step(P,S,t=0){seat(P,S);const cards=()=>[...C.values()];if(P&&P.owe==1&&S.owe==2)idolPay(P.cmb&&!S.cmb?.9:.35);")
_pr(" if(!blow){dead();hurt()}\n"," if(!blow){dead();hurt()}if(P.owe==1&&S.owe==2)add('p','The Prisoner pays his debt: '+me_+' stays at 1 life');\n")
_JSPR=r"""
/* ===== patch_prisoner: the Prisoner's own gifts ===== */
Object.assign(D,{
prauto:['Autolycus, Prince of Thieves',2,'C',4,4,'','Whenever it deals combat damage to the opponent, take a random card from their hand. It costs\u00a00.','🗝️','N',2],
prshare:["The Raiders' Share",0,'S',0,0,'','Gain 2 mana. Draw 2 cards.','🪙','N'],
prvarg:['Vargr, the Outlaw',2,'C',4,3,'','Whenever you lose life, deal that much damage to the opponent.','🐺','N',2],
prknots:['The Careful Knots',1,'S',0,0,'',"Tap target opposing army member. It doesn't untap for the rest of the fight.",'🪢','N'],
prrock:['The One Under the Rock',1,'C',2,4,'','At the start of your turn, it gets +1/+1 permanently.','⛰️','N',1],
prseal:['The Peeled Seal',0,'S',0,0,'','Draw 2 cards. Your Momentum rises by 1.','📜','N']});
const PRC={ody:['prauto','prshare'],odin:['prvarg','prknots'],wukong:['prrock','prseal']},PRALL=Object.values(PRC).flat();
PRALL.forEach(k=>{EVO.add(k);RAR[k]='R';if(typeof ARTF!='undefined'&&!ARTF[k])ARTF[k]=D[k][2]=='C'?'nc':'ncs'});
Object.assign(LORE,{prauto:'Thief',prshare:'Spell',prvarg:'Outlaw',prknots:'Spell',prrock:'Prisoner',prseal:'Spell'});
try{Object.assign(LB.cards,{
prauto:"Autolycus lived on Parnassus and outdid all men in thieving and in swearing oaths. It was he who gave his grandson the name Odysseus.",
prshare:"Raiders divide what they took before they are safe, because none of them expects the others to wait.",
prvarg:"The law called an outlaw vargr, wolf, and anyone might kill him. He has stopped waiting for them to try.",
prknots:"Whoever tied him knew his work. The outlaw kept the rope and learned every knot of it with his fingertips.",
prrock:"Moss grew in his hair and the seasons went over him. The mountain got lighter every year, or so it seemed to him.",
prseal:"Six golden words held a mountain down. Peeled off, they are a strip of paper, still warm."})}catch(e){}
TS.prknots='x';
Object.assign(FX,{
prshare:s=>{s.mana+=2;draw(s,2)},
prknots:(s,o,t)=>{if(t){t.tap=1;t.frz=99;t.tied=1;log(D[t.id][0]+' is tied down for the rest of the fight.')}},
prseal:s=>{draw(s,2);s.mo=(s.mo||0)+1;wkMom(s)}});
/* tied down: nothing that untaps an army gets it up again. It is free once it leaves the table */
const prTied=()=>{if(G)for(const s of[G.p,G.e])if(s&&s.bf)for(const c of s.bf)if(c.tied){c.tap=1;c.frz=99}};
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);prTied();return r}}{const _r=render0;render0=function(){try{prTied()}catch(e){}return _r.apply(this,arguments)}}
{const _e=enter;enter=function(s,c){if(c&&c.tied){c.tied=0;c.frz=0;c.tap=0}return _e.apply(this,arguments)}}
FOE.prauto={hit:(s,o)=>{if(!o.hand.length||s.hand.length>=10)return;const t=o.hand.splice(Math.random()*o.hand.length|0,1)[0];t.free=1;s.hand.push(t);try{fzStolenTS(t)}catch(e){}log('Autolycus takes '+D[t.id][0]+' from '+(o===G.p?'your':'their')+' hand. It costs 0.')}};
FOE.prrock={up:(s,o,c)=>{c.pa=(c.pa||0)+1;c.pd=(c.pd||0)+1;log('The One Under the Rock grows: +1/+1.')}};
/* Vargr: life lost since the last look, times how many of him stood there then (so one that falls in the same blow still strikes back).
   What he deals never sets off another Vargr */
const prCnt=s=>s&&s.bf?s.bf.filter(x=>isId(x,'prvarg')).length:0,prMark=()=>{for(const s of[G.p,G.e])if(s){s.prl=s.life;s.prn=prCnt(s)}};
function prSync(){if(!G||!G.p||!G.e)return;const L=[];for(const s of[G.p,G.e])if(s.prn&&s.prl!=null&&s.life<s.prl)L.push([s,(s.prl-s.life)*s.prn]);
 for(const[s,n]of L){const o=oppOf(s);o.life-=n;log('Vargr: '+(o===G.p?'you take ':(o.nm||'the opponent')+' takes ')+n+'.')}prMark()}
/* he owes you a life: checked after every card that saves you on its own; not needed if the opponent falls in the same moment */
const PROWE="The Prisoner's Carving: he owes you a life. The first time you would drop to 0 life this journey, you stay at 1 instead.";
function prOwe(){if(!G||G.owe!=1||!G.p||!G.e||G.p.life>0||G.e.life<=0||G.hs||G.tut)return;G.p.life=1;G.owe=2;log('The Prisoner owed you a life. You stay at 1.');G.msg='The Prisoner owed you a life. You stay at 1.'}
{const _d=dintChk;dintChk=function(){const r=_d.apply(this,arguments);try{prOwe()}catch(e){}return r}}
{const _c=chk;chk=function(){try{prSync()}catch(e){}const r=_c.apply(this,arguments);try{if(G&&G.p&&G.e)prMark()}catch(e){}return r}}
{const _r=render0;render0=function(){try{if(G&&G.p&&G.e)for(const s of[G.p,G.e])if(s.prl==null||s.life>s.prl||!s.prn){s.prl=s.life;s.prn=prCnt(s)}}catch(e){}return _r.apply(this,arguments)}}
{const _f=fight;fight=function(){try{if(G&&G.p)G.p.prl=null,G.p.prn=0}catch(e){}return _f.apply(this,arguments)}}
/* ---- the Crooked Knucklebone: once each fight, spin again ---- */
const PRBONE='Once each fight, you may spin again to decide who goes first.';
let prAsk=0;
const prMay=()=>!!(G&&G.knu&&!G.rsp&&!G.hs&&!G.tut&&!G.turn&&G.fto>0&&G.fto<100);
const prWait=async ms=>{for(let t=0;t<ms;t+=200){await wait(200);if(prAsk)t-=200}};
/* the second spin is fixed by the same seed, so loading the game again changes nothing. The extra cards go to whoever is second now */
function ftAgain(){G.rsp=1;const s=ftSeed;let v;ftSeed=()=>s()+'again';try{v=ftRoll()}finally{ftSeed=s}const w=v<G.fto?'p':'e';
 if(w!=G.fst){const a=G.fst=='p'?G.e:G.p,X=G.ftx||[];G.fst=w;G.deal69=1;try{a.hand.filter(c=>X.includes(c.u)).reverse().forEach(c=>a.deck.push(c));a.hand=a.hand.filter(c=>!X.includes(c.u));ftExtra()}finally{G.deal69=0}}
 log('The Crooked Knucklebone: the wheel spins again. '+(w=='p'?'You take the first turn.':G.e.nm+': first turn.'));return w}
if(typeof ftSpin=='function'&&typeof document!='undefined'&&document.body){
 /* the question, over the table or the old screen. true: spin again */
 window.prOffer=()=>new Promise(done=>{if(!prMay())return done(false);prAsk=1;const g=G,d=document.createElement('div');d.id='pra';d.setAttribute('role','dialog');d.setAttribute('aria-label','The Crooked Knucklebone');
  d.innerHTML=`<div class="prb"><img src="art/game/places/pr_bone.webp" alt="" draggable="false"><h2>The Crooked Knucklebone</h2><p>${G.fst=='p'?'You go first'+ftBowT():'You go second, '+ftXt('e')}. Spin again?</p><div><button class="pr1">Spin again</button><button class="pr0">Keep it</button></div></div>`;
  const end=v=>{if(!d.isConnected)return;clearInterval(iv);removeEventListener('keydown',key,true);prAsk=0;d.classList.add('bye');setTimeout(()=>d.remove(),220);if(v&&G===g){try{SFX.play('dice')}catch(e){}ftAgain()}else if(G===g)G.rsp=0;done(v&&G===g)},key=e=>{if(e.key=='Escape'){e.preventDefault();e.stopPropagation();end(false)}},iv=setInterval(()=>{if(G!==g)end(false)},300);
  d.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(b)end(b.className=='pr1')});for(const n of['pointerdown','mousedown'])d.addEventListener(n,e=>e.stopPropagation());addEventListener('keydown',key,true);document.body.appendChild(d);d.querySelector('.pr1').focus({preventScroll:true})});
 let done=null;
 // on the painted table it lies beside the wheel, and the same wheel turns again (roulette.js). A second window only on the old screen
 if(typeof RLT!='undefined')RLT.ask={may:prMay,img:'art/game/places/pr_bone.webp',name:'The Crooked Knucklebone',on(){prAsk=1;done=G.e},go(){prAsk=0;return ftAgain()},no(){prAsk=0;G.rsp=0},end(){prAsk=0}};
 {const _s=ftSpin;window.ftSpin=async function(o,w){const e=G.e;await _s.apply(this,arguments);if(G.e===e&&done!==e){done=e;if(await prOffer()&&G.e===e){render();await _s.call(this,G.fto,G.fst)}}}}
 /* on the old fight screen and on the map: what he gave you, as small things you can point at */
 const chips=()=>{if(!G||G.hs||G.tut||!(G.owe==1||G.knu))return '';const h=['ody','odin','wukong'].includes(G.ch)?G.ch:'ody';return (G.owe==1?`<span class="prc" tabindex="0" data-stip="${PROWE}"><img src="art/game/table/idol_${h}.webp" alt="He owes you a life"></span>`:'')+(G.knu?`<span class="prc" tabindex="0" data-stip="The Crooked Knucklebone: ${PRBONE}"><img src="art/game/places/pr_bone.webp" alt="The Crooked Knucklebone"></span>`:'')};
 {const _r=render;render=function(){const r=_r.apply(this,arguments);try{const a=document.getElementById('app'),h=chips();a.querySelectorAll('.prcs').forEach(e=>e.remove());if(h){const m=G.phase=='map'?a.querySelector('.mapfull')||a:a.querySelector('.me');if(m)m.insertAdjacentHTML('beforeend',`<span class="prcs${G.phase=='map'?' prm':''}">${h}</span>`)}}catch(e){}return r}}
 const st=document.createElement('style');st.id='pprs';st.textContent=`
#pra{position:fixed;inset:0;z-index:560;display:grid;place-items:center;background:radial-gradient(circle,#0a0604b8,#0a0604ec);animation:hfade .25s ease-out;color:#f0dfb8;font-family:var(--fb);text-align:center}#pra.bye{opacity:0;transition:opacity .2s}
#pra img{height:min(30vh,250px);display:block;margin:0 auto;filter:drop-shadow(8px 18px 14px #000c)}#pra h2{margin:18px 0 4px;font-size:clamp(22px,3.4vh,34px);color:#e8c37a}#pra p{margin:0 0 20px;font-size:clamp(15px,2.2vh,20px)}
#pra button{font:700 clamp(17px,2.6vh,25px) var(--fd2);letter-spacing:.04em;padding:11px 18px;margin:0 8px;min-height:44px;cursor:var(--cup,pointer);color:#e2c68c;background:none;border:0;text-shadow:0 1px 2px #000,0 0 8px #000}#pra button:hover,#pra button:focus-visible{color:#fff1c8}#pra button:focus-visible{outline:none;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px}
.prcs{display:inline-flex;gap:8px;align-items:flex-end;vertical-align:bottom}.prc img{height:44px;display:block;filter:drop-shadow(2px 4px 3px #000c)}.prcs.prm{position:absolute;left:22px;bottom:22px;z-index:900}.prcs.prm .prc img{height:66px}html.ph .prc img{height:26px}html.ph .prcs.prm{left:10px;bottom:10px}html.ph .prcs.prm .prc img{height:40px}
#tt .ids{position:absolute;pointer-events:none}#tt .ids svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}#tt .idl{filter:brightness(.84) saturate(.82);transition:filter .35s}#tt .idl.lit{filter:brightness(1.7) drop-shadow(0 0 22px #ffb350)}`;document.head.appendChild(st)}
"""
assert '</script' not in _JSPR
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSPR+out[_i:]
