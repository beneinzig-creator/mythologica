# patch_monster (Ben, 2026-12-27, reworked Dec 29): the Sleeping Monster spot (realms of Odysseus, Odin and Wukong; table MONR). You creep closer in 3 steps for an upgraded Uncommon, an
# upgraded Rare and the realm's own Legendary (fleece, skglove, pgrelic: Ben's numbers). What you take is yours once you slip away; if the Dragon wakes, you lose what you took here and nothing else.
# There is NO fight at the spot. The fight below (cdrag, monFight) was built first and set aside; no map leads to it, only ut92 plays it.
# A monster IS the opponent: one huge army member, there from the first turn. Its health is the opponent's life, it has no hand or deck, it makes one
# move each turn that is shown ahead, and it rages at half health. Test: ut92_monster.js. Runs right after patch_events.
def _mo(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
_mo("const canBlock=(b,a)=>!b.tap&&","const canBlock=(b,a)=>!(a.swp&&pwr(b)<=2)&&!b.tap&&")
_mo("const canAtk=c=>{if(G&&G.aft","const canAtk=c=>{if(c.coil)return false;if(G&&G.aft")
_mo("return msg(has(c,'k')?'Sentinels can only defend.'","return msg(c.coil?'Crushed in the coils: it can\\'t attack this turn.':has(c,'k')?'Sentinels can only defend.'")
_mo("if(!canBlock(b,a))return msg('Only flyers can block a flyer.');","if(!canBlock(b,a))return msg(a.swp&&pwr(b)<=2?'The tail sweeps it aside: only army members with 3 or more power can block this turn.':'Only flyers can block a flyer.');")
_mo("K=Object.keys(EV),oc=","K=Object.keys(EV).filter(k=>!EV[k].ok||EV[k].ok()),oc=")
# the Pagoda Relic costs 0: say so on the card (other free modifiers are trumps, which show no cost)
_mo("cc||d[2]!='E'||d[1]>0?`","cc||d[2]!='E'||d[1]>0||c.id=='pgrelic'?`")
_JSMO=r"""
/* ===== patch_monster: monsters that are the whole fight ===== */
const MONID='cdrag',MONB=4,MONT=6;/* damage when something would remove it; damage in one turn that wins the Fleece */
Object.assign(D,{
cdrag:['The Dragon of Colchis',0,'C',4,30,'s',"Steadfast. It doesn't attack on its first turn. Its health is your opponent's life: when it dies, you win. It is too big to tap, destroy, steal or return to a hand: that deals 4 damage to it instead. Its power can't drop below 3.",'🐉','N'],
cgold:['The Golden Fleece',0,'E',0,0,'w','Ward. The Dragon heals 1 at the start of its turn. Deal 6 or more damage to it in one turn, and the attacker that dealt the most takes the Fleece.','🐏','N'],
cfleece:['The Golden Fleece',0,'A',0,0,'','The army member wearing it gets +2/+2, and you heal 2 life at the start of your turn. The Dragon always attacks it. If it leaves the battlefield, the Dragon takes the Fleece back.','🐏','N'],
csown:['Sown Warrior',0,'C',3,3,'','','⚔️','N',1],
fleece:['The Golden Fleece',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +2/+2, and you heal 2 life at the start of your turn.','🐏','N'],
skglove:["Skrýmir's Glove",0,'A',0,0,'','Equip ◆1: the army member wearing it gets +2/+2, and takes 2 less damage each time it is damaged.','🧤','N'],
pgrelic:['The Pagoda Relic',0,'E',0,0,'','At the start of your turn, gain 1 mana.','🪔','N']});
TOKE.push('csown');AMU.cfleece={eq:0,p:2,h:2};LORE.cdrag='Dragon';LORE.cgold='Treasure';LORE.cfleece='Treasure';LORE.csown='Token';
/* the last prizes of the three sleepers: in no draft or market */
AMU.fleece={eq:1,p:2,h:2};RAR.fleece='L';LORE.fleece='Item';AMU.skglove={eq:1,p:2,h:2};RAR.skglove=RAR.pgrelic='L';LORE.skglove='Item';
{const _u=upkeep;upkeep=function(s){const r=_u.apply(this,arguments);for(const f of s.bf.filter(x=>x.id=='fleece'&&s.bf.some(y=>y.u===x.on&&isC(y)))){const b=s.life;s.life=Math.max(b,Math.min(healCapX(s),b+2));if(s.life>b)log('The Golden Fleece heals '+(s.life-b)+' life.')}return r}}
{const _u=upkeep;upkeep=function(s){const r=_u.apply(this,arguments),n=s.bf.filter(x=>x.id=='pgrelic').length;if(n){s.mana+=n;log('The Pagoda Relic glows: +'+n+' mana.')}return r}}
/* the Glove: damage is added to c.dmg in well over a hundred places, so the wearer's own dmg takes 2 off every increase. Copies (undo, reload) are plain again and get it back here */
const glvOn=c=>!!G&&[G.p,G.e].some(s=>s&&s.bf&&s.bf.includes(c)&&s.bf.some(a=>a.id=='skglove'&&a.on===c.u));
function glvArm(){if(!G)return;for(const s of[G.p,G.e])if(s&&s.bf)for(const a of s.bf)if(a.id=='skglove'&&a.on){const c=s.bf.find(x=>x.u===a.on);if(!c||(Object.getOwnPropertyDescriptor(c,'dmg')||{}).set)continue;let v=c.dmg||0;
 Object.defineProperty(c,'dmg',{enumerable:true,configurable:true,get:()=>v,set:n=>{v=n>v&&glvOn(c)?Math.max(v,n-2):n}})}}
{const _s=sweep;sweep=function(){glvArm();const r=_s.apply(this,arguments);glvArm();return r}}
{const _r=resolve;resolve=function(){glvArm();return _r.apply(this,arguments)}}
{const _r=render0;render0=function(){glvArm();return _r.apply(this,arguments)}}
const MONM={
 coil:{n:'Coil',ic:'➰',t:"Your strongest army member takes 3 damage and can't attack next turn."},
 breath:{n:'Venom Breath',ic:'☠️',t:'2 damage to each of your army members.'},
 sweep:{n:'Tail Sweep',ic:'🌀',t:"Army members with 2 or less power can't block this turn."},
 eye:{n:'The Unsleeping Eye',ic:'👁️',t:'The next spell you play does nothing.'}};
const MONI=ELITES.push({n:'The Dragon of Colchis',l:30,ic:'🐉',hint:'One huge enemy, and killing it wins the fight. It shows you its next move. Hurt it badly in one turn to take the Golden Fleece',bg:['#120d06','#8a5a1c'],d:[],mt:'cgold',mon:1,lore:'King Aeëtes hung the Golden Fleece on an oak in the grove of Ares and set a serpent to guard it that never slept. Jason only got past it because Medea put it to sleep. You have no Medea.'})-1;
try{SCN['The Dragon of Colchis']={bg:['#120d06','#8a5a1c'],id:'colchis'};FIG['The Dragon of Colchis']='colchis'}catch(e){}
const monOn=()=>!!(G&&G.mon&&G.e&&G.p&&!['kleos','victory','lost','map','loc','draft','evt'].includes(G.phase));
/* a2: more life in Act II, a2p: more power there, wk: no attack on its first turn, heal: what the Fleece heals it for. From the sims of Dec 27: the bot wins 35%
   in Act I and 29% in Act II, against about 50% for an elite. */
const MONS={hp:30,fi:0,a2:12,a2p:1,pw:4,wk:1,heal:1};
{const _h=startHand;startHand=function(f){const r=_h.apply(this,arguments);G.mon=0;if(!f||!f.mon||G.boss)return r;const e=G.e,c=mk(MONID),hp=MONS.hp+MONS.fi*G.fi+(G.a2?MONS.a2:0);
 e.hand=[];e.deck=[];e.gy=[];c.sick=0;c.a=MONS.pw+(G.a2?MONS.a2p:0);c.d=hp;e.life=e.max=hp;e.bf=[c,mk('cgold')];
 G.mon={c,a:c.a,max:hp,hp,d:0,l:hp,dt:0,fl:0,eye:0,rage:0,last:'',tops:[]};monNext();return r}}
function monNext(){const M=G.mon,p=G.p,L=Object.keys(MONM).filter(k=>k!=M.last&&!(k=='eye'&&M.eye)&&!((k=='coil'||k=='breath')&&!cr(p).length));M.next=mkAny(L.length?L:['sweep']);return M.next}
/* One truth for the Dragon's health. Whatever hit the card or the opponent's life since the last look comes off the same number, and whatever would have
   removed or held it becomes 4 damage. Runs before and after every settling of the board. */
function monSync(){if(!monOn())return;const M=G.mon,e=G.e,p=G.p;/* undo and reload copy the game: find the same cards again */{const q=[...e.bf,...p.bf].find(x=>x.u===M.c.u);if(q)M.c=q;if(M.fl)M.fl=p.bf.find(x=>x.u===M.fl.u)||M.fl}const c=M.c;let big=0;
 if(c.id!=MONID||!c.f.includes('s')||c.part){c.id=MONID;c.f=D[MONID][5];c.a=M.a;c.part=0;big=1}
 if(!e.bf.includes(c)){for(const s of[p,e])for(const z of['bf','hand','deck','gy'])s[z]=s[z].filter(x=>x!==c&&x.id!=MONID&&x.src!==c.u);e.bf.unshift(c);big=1}
 if(c.tap||c.frz||c.vn){big=1}c.tap=0;c.frz=0;c.vn=0;c.def=0;c.sick=0;if(!M.f)c.forced=0;
 for(const k of['pd','td']){if(c[k]<0)c.dmg-=c[k];c[k]=0}if(c.a+c.pa<3)c.pa=3-c.a;if(c.a+c.pa+c.ta<3)c.ta=3-c.a-c.pa;c.d=M.max;
 if(big){c.dmg+=MONB;log('The Dragon is too big for that: it takes '+MONB+' damage instead.')}
 const n=(c.dmg-M.d)+(M.l-e.life);M.hp=Math.min(M.max,M.hp-n);if(n>0&&actSide()===p)M.dt+=n;
 e.max=M.max;e.life=Math.max(0,M.hp);c.dmg=M.max-Math.max(1,M.hp);M.d=c.dmg;M.l=e.life;if(M.hp>0)monFleece()}
function monFleece(){const M=G.mon,e=G.e,p=G.p;
 if(M.fl){const f=M.fl;if(p.bf.includes(f)&&p.bf.some(x=>x.u===f.on&&isC(x)))return;for(const z of['bf','hand','deck','gy'])p[z]=p[z].filter(x=>x!==f&&x.id!='cfleece');M.fl=0;M.dt=0;e.bf.push(mk('cgold'));log('The Dragon takes the Golden Fleece back.');M.ev='lost';return}
 if(M.dt<MONT)return;const w=M.tops.map(u=>p.bf.find(x=>x.u===u)).find(x=>x&&isC(x)&&x.dmg<th(x)&&!x.vn)||strongest(cr(p).filter(x=>x.dmg<th(x)&&!x.vn));if(!w)return;
 const f=mk('cfleece');f.on=w.u;e.bf=e.bf.filter(x=>x.id!='cgold');p.bf.push(f);M.fl=f;M.ev='won';log(D[w.id][0]+' tears the Golden Fleece from the oak!')}
{const _s=sweep;sweep=function(){monSync();const r=_s.apply(this,arguments);monSync();return r}}
{const _c=chk;chk=function(){monSync();return _c.apply(this,arguments)}}
{const _r=resolve;resolve=function(){if(monOn()&&G.cmb&&G.cmb.side=='p')G.mon.tops=G.cmb.atk.map(u=>G.p.bf.find(x=>x.u==u)).filter(Boolean).sort((a,b)=>pwr(b)-pwr(a)).map(x=>x.u);return _r.apply(this,arguments)}}
{const _u=upkeep;upkeep=function(s,o){const r=_u.apply(this,arguments);if(monOn()&&s===G.p){const M=G.mon;monSync();M.dt=0;M.tops=[];M.c.swp=0;M.now='';if(M.fl){s.life+=2;log('The Golden Fleece heals you for 2.')}monNext()}return r}}
/* the Unsleeping Eye: the next spell is paid for and does nothing */
{const _c=cast;cast=function(c,t){const p=G.p;if(!monOn()||!G.mon.eye||!'SI'.includes(D[c.id][2]))return _c.apply(this,arguments);
 p.mana-=cost(c);p.life-=lcost(c);p.sp=G.turn;p.hand=p.hand.filter(x=>x!==c);bury(p,c);G.mon.eye=0;G.mon.ev='eye';log('The Eye sees it coming: '+D[c.id][0]+' does nothing.');G.msg='The Unsleeping Eye saw it coming.';sweep();chk();if(G.qp){G.qp=0;G.qk=0;G.qrs=1}render()}}
function monMove(k){const M=G.mon,p=G.p;M.last=k;M.now=k;log('The Dragon: '+MONM[k].n+'.');
 if(k=='coil'){const t=strongest(tg(p));if(t){t.dmg+=3;t.coil=1;log(D[t.id][0]+' is crushed for 3.')}}
 if(k=='breath')cr(p).forEach(x=>{x.dmg+=2});if(k=='sweep')M.c.swp=1;if(k=='eye')M.eye=1}
async function monTurn(){const g=G,e=G.e,p=G.p,M=G.mon,c=M.c;G.phase='enemy';G.sel=[];G.mode=0;G.hfMine=0;e.mana=0;cr(p).forEach(x=>{x.coil=0});
 for(const x of e.bf){if(x.frz)x.frz--;else x.tap=0;x.sick=0;x.att=0;x.sw=0}
 G.qp=0;G.qk=0;G.qrs=0;const pause=async n=>{render();let r=n;while(r>0){await wait(100);if(g!=G||G.phase!='enemy')return false;if(G.qp)continue;if(G.qrs){G.qrs=0;r=n;continue}r-=100}return g==G&&G.phase=='enemy'};
 upkeep(e,p);if(!M.fl&&M.hp<M.max){e.life+=MONS.heal;log('The Golden Fleece heals the Dragon for '+MONS.heal+'.')}sweep();if(chk())return render();
 G.msg='The Dragon stirs…';if(!await pause(1200))return;
 if(!M.rage&&M.hp*2<=M.max){M.rage=1;M.ev='rage';c.pa+=2;for(let i=0;i<2&&cr(e).length<AM();i++)enter(e,mk('csown'));log('The Dragon rages: +2 power, and two Sown Warriors rise.');G.msg='The Dragon rages! It gains 2 power, and two Sown Warriors climb out of the ground.';sweep();if(!await pause(2600))return}
 const k=M.next;monMove(k);G.msg='<b>'+MONM[k].n+'.</b> '+MONM[k].t;sweep();if(chk())return render();if(!await pause(2600))return;
 if(MONS.wk&&!M.up){M.up=1;log('The Dragon is still waking: it does not attack this turn.');return endE()}
 c.forced=1;M.f=1;let plan=null;try{plan=attackPlan(e,p)}catch(x){}c.forced=0;M.f=0;if(!plan||!plan.S.includes(c))plan={S:[c,...(plan?plan.S:[])],tgm:plan?plan.tgm:{}};
 if(M.fl)plan.tgm[c.u]=M.fl.on;
 G.cmb=launch(e,plan.S,plan.tgm);G.phase='blockP';G.blk=0;const w=M.fl&&p.bf.find(x=>x.u===M.fl.on);
 G.msg=(w?'The Dragon goes for the Fleece and attacks '+D[w.id][0]+'!':'The Dragon attacks!')+' Click your army member, then the attacker to block.'+(c.swp?' Only army members with 3 or more power can block.':'');chk();render()}
{const _e=enemyTurn;enemyTurn=function(){return monOn()?monTurn():_e.apply(this,arguments)}}
{const _a=aiAfter;aiAfter=function(){return monOn()?endE():_a.apply(this,arguments)}}
{const _s=startP;startP=function(){const r=_s.apply(this,arguments);return r}}
/* the prize: a Legendary of your choice takes the place of an elite's draft */
{const _w=mkWin;mkWin=function(){const nd=mkNode(),r=_w.apply(this,arguments);if(nd&&nd.mon&&G.elt){(G.mkPend=G.mkPend||[]).push({off:mkLeg2(),ttl:'The Dragon is dead',msg:'Its treasure is yours. Choose your Legendary.'});G.elt=0;G.act++}G.mon=0;return r}}

/* ===== the Sleeping Monster spot: creep closer for better prizes, slip away with them, or wake it and lose them ===== */
const MONW=[.15,.35,.60];/* chance that each step wakes it */
var MONON=1;/* 0 takes the spot off every map */
var MONRDY=['ody','odin','wukong'];/* realms whose sleeper is painted (<im>_a, _s, _w and the prize's card picture) */
/* who sleeps in which realm: im = its paintings art/game/places/<im>_a, _s, _w, and _e once the prize is gone; id = the last prize; st = how much closer each step comes, o = towards which point; wz, wo = the same once it is awake. Thoth's is tabled until his own pass */
const MONR={ody:{im:'ody_mon',id:'fleece',nm:'The Dragon',st:.1,o:'75% 60%',wz:1.5,wo:'38% 72%'},odin:{im:'odin_mon',id:'skglove',nm:'The wyrm',st:.07,o:'62% 30%',wz:1.3,wo:'6% 62%'},wukong:{im:'wukong_mon',id:'pgrelic',nm:'The Beast',st:.07,o:'100% 6%',wz:1.35,wo:'18% 62%'}},monR=()=>MONR[mkRlm()]||MONR.ody;
EV.sleep={n:'Sleeping monster',edge:1,ok:()=>!!MONON&&MONRDY.includes((typeof A2R!='undefined'&&A2R)||CH)&&!(typeof G!='undefined'&&G&&G.a3)};
LOCN.sleep=['🐉','Sleeping monster'];EVR.sleep={ody:['The Dragon of Colchis','It never sleeps, they say. Tonight it does, coiled around the oak where the Golden Fleece hangs.'],
 odin:['The Frost Wyrm','Skrýmir hung his glove on this tree and never came back for it. The wyrm beneath it may be why.'],
 wukong:['The Nine-Headed Beast','It stole the light of a temple and took it down into the lake. All nine heads are asleep.']};
const monNm=()=>D[monR().id][0].replace(/^The /,'the ');
Object.defineProperty(EVTIP,'sleep',{enumerable:true,configurable:true,get:()=>'Free. Creep closer for better prizes, up to '+monNm()+'. Each step is more likely to wake '+monR().nm.replace('The','the')+', and then you lose what you took here.'});
const monPc=st=>Math.round(MONW[st]*100)+'%',monP=st=>['an upgraded Uncommon card','an upgraded Rare card',monNm()][st];
/* nd.used: st = steps taken, loot = card records taken but not yet yours, t = over, woke = it woke */
function monPrize(st){if(st==2)return nrMk(monR().id);const cls=st?'R':'U',L=mkPoolR(cls).filter(id=>mkUpgable(nrMk(id))),r=nrMk(L.length?mkAny(L):mkRandOf(cls)),o=mkUpgable(r)?sh(upgOpts(r))[0]:null;if(o!=null){KO[o][1](r);r.k++}return r}
function monKeep(u){G.p.recs.push(...u.loot);u.t=1}
/* taking a card, the last prize, and the waking make a sound */
const monSnd=(...L)=>{try{L.forEach(n=>n&&SFX.play(n))}catch(e){}};
/* the step is settled and saved at the click; the picture then tells it (monster_view.js), and only at its end is the new screen written */
function monStart(k){const u=mkNode().used||(mkNode().used={}),st=u.st||0;if(MONV&&MONV.busy)return;if(u.t||k!='creep'||st>2)return render();u.loot=u.loot||[];let fin,quiet;
 if(Math.random()<MONW[st]){const n=u.loot.length;u.loot=[];u.woke=1;u.t=1;G.hubMsg=n?'It woke, and you dropped what you took here.':'It woke, and you ran.';fin=()=>evGo({k:'mw',n});quiet=['stamp','hurt']}
 else{const r=monPrize(st);u.loot.push(r);u.st=st+1;quiet=['slide',st==2&&'chime'];if(st==2){monKeep(u);fin=()=>evEnd(monR().nm+' never woke. '+D[monR().id][0]+' is yours, and so is everything else you took.')}
  else{const m=G.hubMsg=monIt(1)+' sleeps on'+(st?', but not as deeply':'')+'. You take '+D[r.id][0]+'.';fin=()=>{G.hubMsg=m;render()}}}
 persist();if(MONV&&MONV.can)return MONV.creep(st,!!u.woke,fin);monSnd(...quiet);fin()}
function monFight(){const nd=mkNode();nd.t='fight';nd.mon=1;nd.o=100+MONI;nd.el=MONI+1;G.evs=0;G.phase='map';G.hubMsg='';G.rt[G.fi]=nd.o;G.elt=nd.el;return fight()}
{const _s=evStart;evStart=function(k){return mkNode().t=='sleep'?monStart(k):_s.apply(this,arguments)}}
{const _b=evBt;evBt=function(b){if(mkNode().t!='sleep')return _b.apply(this,arguments);if(G.evs&&G.evs.k=='mw'&&b=='evk'){G.evs=0;G.phase='loc';return bt0('hdone')}}}
/* slipping away makes the loot yours and ends the visit; with nothing taken yet you can come back */
{const _b=bt0;bt0=function(b){if(b=='hdone'&&G&&G.phase=='loc'&&G.web&&mkNode().t=='sleep'){const u=mkNode().used||{};if(!u.t&&u.loot&&u.loot.length)monKeep(u)}return _b.apply(this,arguments)}}
const monIt=c=>c?'It':'it';
/*MONVIEW*/
const MONBG=(im,z,o)=>`<div class="monbg" style="transform-origin:${o};background-image:url(art/game/places/${im}.webp);--z:${z}"></div>`;
{const _r=renderEvLoc;renderEvLoc=function(){const nd=mkNode();if(nd.t!='sleep')return _r.apply(this,arguments);if(MONV&&MONV.busy&&nd.used&&!MONV.wr)return;const u=nd.used||(nd.used={}),st=u.st||0,L=u.loot||[],I=evInfo('sleep'),p=G.p;
 const bt=(k,t,d)=>`<div><button class="b" data-b="${k}">${t}</button><div class="mond">${d}</div></div>`;
 document.getElementById('app').innerHTML=`<div class="monloc">${MONBG(monR().im+(st>2?'_e':st>=2?'_s':'_a'),1+Math.min(st,2)*monR().st,monR().o)}<div class="monui"><div class="ovt locttl">${I[0]}</div><div class="dsub mkline">${st>2?I[1].replace('Fleece hangs','Fleece hung'):I[1]}</div><div class="dsub mkstat">${G.act} action${G.act==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards</div></div>${L.length?`<div class="monloot">${L.map((r,j)=>`<div class="monlc">${card(mk(r.id,r),'v:'+j)}</div>`).join('')}</div>`:''}<div class="monft"><div class="dsub monmsg">${G.hubMsg||(u.t?'You have already been here.':'')}</div><div class="monrow">${u.t?bt('hdone','Leave',''):bt('evscreep',st?'Creep closer':'Creep past '+(monR().he?'him':'it'),`Prize: ${monP(st)}. ${monPc(st)} chance that ${monIt()} wakes${L.length?' and you lose what you took':''}.`)+bt('hdone','Slip away',L.length?`Keep the ${L.length>1?'cards':'card'} you took.`:'You can come back.')}</div></div></div>`;if(MONV)MONV.show(st)}}
{const _r=renderEvt;renderEvt=function(){if(mkNode().t!='sleep')return _r.apply(this,arguments);const n=G.evs.n;
 document.getElementById('app').innerHTML=`<div class="monloc wake">${MONBG(monR().im+'_w',monR().wz,monR().wo)}<div class="monft"><div class="ovt">${monIt(1)} is awake</div><div class="dsub monmsg">${n?`You drop the ${n>1?'cards':'card'} you took here, and run.`:'You run, with nothing to show for it.'}</div><div class="monrow"><div><button class="b" data-b="evk">Run</button></div></div></div></div>`;if(MONV)MONV.show(2,1)}}
/* what it does next, beside the Dragon */
function monPlace(){try{const f=document.querySelector('.fld.fp'),x=document.querySelector('.monx'),b=document.querySelector('.fld.fe');if(!f||!x)return;const z=x.getBoundingClientRect().height/(x.offsetHeight||1)||1,m=document.querySelector('.mdr'),t=f.getBoundingClientRect().top,q=m?m.getBoundingClientRect().bottom:t-60;x.style.setProperty('--mony',(t-40)/z+'px')}catch(e){}}
function monHtml(){const M=G.mon,k=M.now||M.next,m=MONM[k],now=!!M.now;return `<div class="monx${M.rage?' rage':''}${now?' now':''}"><div class="monk">${now?'This turn':'Its next move'}</div><div class="monn"><i>${m.ic}</i>${m.n}</div><div class="mont">${m.t}</div>${M.eye&&!now?'<div class="mone">Eye open: next spell fails</div>':''}${M.fl?'':`<div class="monf">${Math.min(M.dt,MONT)} of ${MONT} damage for the Fleece</div>`}</div>`}
{const _r=render0;render0=function(){monSync();const r=_r.apply(this,arguments);try{const on=monOn();document.documentElement.classList.toggle('mon',on);if(on){const a=document.getElementById('app');a.insertAdjacentHTML('beforeend',monHtml());const el=a.querySelector('[data-z="e:'+G.mon.c.u+'"]');if(el){el.classList.add('mdr');el.insertAdjacentHTML('beforeend','<div class="mdn">'+D[MONID][0]+'</div>');if(G.mon.rage)el.classList.add('rg')}const w=G.mon.fl&&a.querySelector('[data-z="p:'+G.mon.fl.on+'"]');if(w){w.classList.add('flc');w.insertAdjacentHTML('beforeend','<div class="flt">Golden Fleece</div>')};monPlace()}}catch(e){}return r}}
try{const st=document.createElement('style');st.id='pmon';st.textContent=`/*MONCSS*/`;document.body.appendChild(st)}catch(e){}
"""
_JSMO=_JSMO.replace("/*MONVIEW*/",open(S+'monster_view.js',encoding='utf-8').read())
_JSMO=_JSMO.replace("/*MONCSS*/",open(S+'monster.css',encoding='utf-8').read())
out = out[:out.rindex("</script>")] + _JSMO + "\n</script>" + out[out.rindex("</script>")+9:]
