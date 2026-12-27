# patch_events (Ben, 2026-12-26): special spots. Every map draws EVK of them from the pool EV, a different mix each time, and each one takes the place
# of a repeated regular fight. None is near the start; treasure, grave and gambler lie on the outer ring. No art yet: they borrow an existing
# stop's model on the 3D map and wear a name tag. Function only. Test: ut85_events.js. Runs after patch_bigmap.
def _ev(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
_ev("return{nodes:N,edges:E}}\nthrow new Error('web gen failed')","return evAdd({nodes:N,edges:E})}\nthrow new Error('web gen failed')")
_ev("<span class=\"tipx${top?' dn':''}\">${nodeTip(n)}</span></button>`});","${evTag(n)}<span class=\"tipx${top?' dn':''}\">${nodeTip(n)}</span></button>`});")
_ev("G.bs=sh(((G.a3?A3:CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]).slice()).slice(0,2);G.phase='bossp'","G.bs=evGuards().slice();G.phase='bossp'")
# Ben, Dec 26: one boss waits at the end of an act, not a choice of two; the Oracle names it and can change it, without saying to whom
for _a,_b in (("${G.a3?'Two generals answer':'Two guardians answer'}","${B.length>1?(G.a3?'Two generals answer':'Two guardians answer'):(G.a3?'A general answers':'A guardian answers')}"),
    ("Choose which one to face.</div>","${B.length>1?'Choose which one to face.':'There is no other way through.'}</div>")):
    assert out.count(_a)>=1,_a;out=out.replace(_a,_b)
_ev('<div class="seam"></div><div class="vs">OR</div>','${B.length>1?\'<div class="seam"></div><div class="vs">OR</div>\':\'\'}')
_ev('innerHTML=`<div class="bsx">${B.map(','innerHTML=`<div class="bsx${B.length>1?\'\':\' one\'}">${B.map(')
_JSEV=r"""
/* ===== patch_events: special spots drawn from a pool ===== */
/* edge: 1 = outer ring only, 0 = anywhere past the first ring, 2 = the middle ring if possible */
const EV={host:{n:'Friendly hosts',edge:0},oracle:{n:'Oracle',edge:2},cache:{n:'Buried treasure',edge:1},grave:{n:"Fallen hero's grave",edge:1},den:{n:"Gambler's den",edge:1}};
var EVK=3; /* how many a map gets; 6 leaves no repeated regular foe (sims: 0 turns them off) */
Object.assign(LOCN,{host:['🍇','Friendly hosts'],oracle:['🕯️','Oracle'],cache:['🗝️','Buried treasure'],grave:['⚰️',"Fallen hero's grave"],den:['🎲',"Gambler's den"]});try{SAFE.push('evt')}catch(e){}
const EVR={
 host:{ody:['The Phaeacians','King Alcinous seats every stranger at his table before asking a name.'],odin:["Ægir's Hall",'The sea-giant brews ale for the gods, and tonight there is a place on the bench for you.'],wukong:['Gao Village','Old Squire Gao has not forgotten who rid his house of a demon son-in-law.'],thoth:['House of the Feast','The doors stand open for the festival. No one asks who you are.'],act3:['The Tents of Mamre','Here a stranger is fed first and questioned later, for some have hosted angels unawares.']},
 oracle:{ody:['The Oracle of Delphi','The Pythia breathes the smoke and speaks. Her words are true, though seldom kind.'],odin:["The Seeress's Mound",'Odin himself woke a dead seeress to learn how it all ends.'],wukong:['The Fortune-Teller of Changan','Yuan Shoucheng once told the Dragon King the hour of the rain, to the drop.'],thoth:['The Oracle of Siwa','Far out in the sand, the god Amun answers kings with a nod.'],act3:['The Medium of Endor','She called a prophet up from his grave for a frightened king. She can look ahead for you.']},
 cache:{ody:['The Cave of the Nymphs','Someone hid their gifts here behind a great stone, and never came back.'],odin:["Andvari's Hoard",'Gold under the waterfall, taken from a dwarf who was in no mood to give it.'],wukong:["The Dragon King's Vault",'The Eastern Sea keeps its old weapons here, and has lost count of them.'],thoth:['The Sealed Chamber','The seal on the door is whole. No robber has ever come this far.'],act3:['The Hidden Vessels','The treasures of the Temple were carried off and buried, and the place was forgotten.']},
 grave:{ody:['The Grave of Ajax','He died angry, and his armour lies with him.'],odin:["A Warrior's Barrow",'The dead man still sits upright in the dark, his hand on his sword.'],wukong:['The Lost Pilgrim','Nine pilgrims came this way before you. This one still holds what he carried.'],thoth:['The Forgotten General','Even the curse carved over the door has begun to fade. Only begun.'],act3:['The Grave of a Giant','One of the mighty men of old lies here, with his weapons under his head.']},
 den:{ody:["Palamedes' Dice",'The man who invented dice taught them to the whole army. The army has been poorer since.'],odin:['The Dice of Hising','Two kings once threw dice for this island. The board is still out.'],wukong:["The Immortals' Wager",'Three smiling Taoists will bet on anything, and with anyone.'],thoth:["Khonsu's Game",'Thoth once won five days from the moon at this table.'],act3:['The Casting of Lots','The lot is cast into the lap, and no one here says who decides it.']}};
function evInfo(t){return EVR[t][mkRlm()]||EVR[t].ody}
const EVCU='gcurse';
D[EVCU]=['Grave Curse',2,'S',0,0,'','You lose 2 life. Draw a card.','⚰️','N'];FX[EVCU]=s=>{s.life-=2;draw(s,1)};
{const _k=kOpts;kOpts=function(c){return c&&c.id==EVCU?[]:_k.apply(this,arguments)}}
{const _g=mkOkGive;mkOkGive=function(d,r){return r&&r.id==EVCU?false:_g.apply(this,arguments)}}
function evHops(N){const h=N.map(()=>99),q=[0];h[0]=0;while(q.length){const x=q.shift();for(const y of N[x].adj)if(h[y]>h[x]+1){h[y]=h[x]+1;q.push(y)}}return h}
/* deal the special spots: unseen ones first (not on the map just left), each swapped in for a second copy of a regular foe */
function evAdd(W){try{if(!EVK)return W;const N=W.nodes,h=evHops(N),old=(typeof G!='undefined'&&G&&G.web&&G.web.ev)||[],K=Object.keys(EV),pick=sh(K.filter(k=>!old.includes(k))).concat(sh(K.filter(k=>old.includes(k)))).slice(0,EVK),got=[];
 const cand=(...f)=>{for(const g of f){const a=N.filter(n=>n.id>5&&h[n.id]>1&&!EV[n.t]&&g(n));if(a.length)return a}return []};
 for(const k of pick){const e=EV[k].edge,C=e==1?cand(n=>n.id>13&&h[n.id]>2,n=>n.id>13):e==2?cand(n=>n.id<14,()=>1):cand(()=>1);if(!C.length)continue;
  const cnt={};N.forEach(n=>{if(n.t=='fight'&&!n.el)cnt[n.o]=(cnt[n.o]||0)+1});let dup=sh(N.filter(n=>n.t=='fight'&&!n.el&&cnt[n.o]>1));/* Act III has 10 foes: one of them may sit a map out */if(!dup.length&&Object.keys(cnt).length>6)dup=sh(N.filter(n=>n.t=='fight'&&!n.el));if(!dup.length)break;
  const far=n=>Math.min(1e3,...got.map(g=>Math.hypot(g.x-n.x,g.y-n.y))),T=sh(C.slice()).slice(0,4).sort((a,b)=>far(b)-far(a))[0],F=dup.includes(T)?T:dup[0];
  if(F!==T)['t','o','el','used','done'].forEach(x=>{if(T[x]===undefined)delete F[x];else F[x]=T[x]});
  T.t=k;T.used={};delete T.o;delete T.el;delete T.done;got.push(T)}
 W.ev=got.map(n=>n.t)}catch(e){}return W}
/* the act's one guardian is settled the first time anyone asks: the Oracle, or the altar at the end */
function evBosses(){return (G.a3?A3:CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]}
function evGuards(){const W=G.web;return W.gd||(W.gd=sh(evBosses().slice()).slice(0,1))}
function evSeen(){const W=G&&G.web;return W&&W.orc!=null&&W.gd&&!W.osw?W.gd.map(i=>BOSS[i].n.split(',')[0]).join(' and '):''}
function evTag(n){const q=G.mkParcel&&n.id==G.mkParcel.to?'Deliver here':G.mkHunt&&n.t=='fight'&&!n.el&&!n.cleared&&n.o==G.mkHunt.o?'Hunted':'';if(q)return `<i class="evtag qu${n.x<90?' l':n.x>910?' r':''}">${q}</i>`;return n&&EV[n.t]?`<i class="evtag${n.done?' off':''}${n.x<90?' l':n.x>910?' r':''}">${EV[n.t].n}</i>`:''}
function evOff(nd,k){nd.off=nd.off||(k=='games'?mkOffers({C:0,U:3,R:3,L:0},3):mkOffers({C:0,U:0,R:1,L:0},2));return nd.off}
function evArmy(){return G.p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).filter(x=>isC(x.c))}
const evOdds=a=>Math.max(0,Math.min(6,a));
function evOpts(nd){const u=nd.used,x=[];
 if(nd.t=='host'){x.push(['rest','Rest','Nothing','Heal 8 life (never above your maximum)',G.p.life>=G.p.max?'You are at full life.':'']);x.push(['gift','A parting gift','Nothing','2 action points','']);x.push(['games','The games','Nothing, win or lose','If your champion matches a rival of power 1 to 6: choose 1 of 3 Uncommon or Rare cards',evArmy().length?'':'You have no army member.'])}
 if(nd.t=='cache')x.push(['dig','Dig','Nothing','Choose 1 of 2 Rare cards','']);
 if(nd.t=='grave')x.push(['rob','Open the grave','A <b>Grave Curse</b> joins your deck (2 mana: you lose 2 life, draw a card)','Choose 1 of 2 Rare cards; it arrives upgraded','']);
 return x}
function evEnd(m){mkNode().used.t=1;G.evs=0;G.phase='loc';G.lib=0;G.hubMsg=m;render()}
function evGo(s){G.evs=s;G.phase='evt';G.lib=0;G.hubMsg='';render()}
/* the Oracle (Ben, Dec 26): one free gift, either the fog lifted for a long way round, or a look at the guardian who waits. Whoever looks may
   change the guardian once, also free, and is never told to whom. Maps without fog (Thoth, Act III, phones) only have the second */
function evFog(){try{return !!(window.__m3&&window.__m3.fog)}catch(e){return false}}
function evLift(){const nd=mkNode(),u=nd.used;if(u.t||u.see||!evFog())return render();G.web.lit=nd.id;evEnd('The fog draws back for a long way around.')}
function evAsk(){const u=mkNode().used;if(u.t||u.see)return render();evGuards();u.see=1;G.web.orc=mkNode().id;render()}
function evSwap(){const u=mkNode().used,cur=evGuards()[0],o=evBosses().filter(i=>i!=cur);if(u.t||!u.see||!o.length)return render();G.web.gd=[mkAny(o)];G.web.osw=1;evEnd('It is done. Someone else waits for you now.')}
function evStart(k){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;if(nd.t=='oracle')return k=='fog'?evLift():k=='ask'?evAsk():k=='swap'?evSwap():0;if(nd.t=='den')return denPlay(k);const o=evOpts(nd).find(x=>x[0]==k);if(!o||u.t||o[4])return render();
 if(k=='rest'){const b=p.life,cap=Math.max(b,p.max);p.life=Math.min(cap,b+8);return evEnd('You heal '+(p.life-b)+' life.')}
 if(k=='gift'){G.act+=2;return evEnd('You gain 2 action points.')}
 if(k=='games')return evGo({k:'champ'});
 if(k=='dig')return evGo({k:'pick',w:'dig'});
 if(k=='rob')return evGo({k:'pick',w:'rob'});
}
function evBt(b){const S=G.evs,nd=mkNode(),p=G.p,i=+b.slice(3);if(!S)return;
 if(b=='evb'){if(S.k=='champ'||S.k=='dc'||(S.k=='pick'&&S.w!='games')){G.evs=0;G.phase='loc';return render()}return}
 if(nd.t=='den')return denBt(b,S,i);
 if(b=='evk'){if(S.k!='show')return;if(S.win)return evGo({k:'pick',w:'games'});return evEnd(S.msg)}
 if(b.startsWith('evc')&&S.k=='champ'){const r=p.recs[i];if(!r||!isC(mk(r.id)))return;const a=mk(r.id,r).a,v=1+(Math.random()*6|0),w=a>=v;nd.used.g=1;
  return evGo({k:'show',ttl:w?'Your champion wins':'Your champion is beaten',show:r,win:w?1:0,msg:D[r.id][0]+' has power '+a+'. The rival had power '+v+'. '+(w?'Choose your prize.':'No prize this time, but no harm done.')})}
 if(b.startsWith('evp')&&S.k=='pick'){const id=evOff(nd,S.w)[i];if(!id)return;const r=nrMk(id);let m=D[id][0]+' joins your deck';
  if(S.w=='rob'){const o=mkUpgable(r)?sh(upgOpts(r))[0]:null;if(o!=null){KO[o][1](r);r.k++;m+=', upgraded'}p.recs.push(r,nrMk(EVCU));return evEnd(m+'. So does a Grave Curse.')}
  p.recs.push(r);return evEnd(m+'.')}}
function renderEvLoc(){try{otgInit()}catch(e){}const p=G.p,n=G.act,nd=mkNode(),u=nd.used||(nd.used={}),I=evInfo(nd.t);
 const box=([k,t,pay,get,why])=>`<div class="mkdeal"><div class="mkk">${t}</div><div class="mkp"><span>You pay</span><div>${pay}</div></div><div class="mkg"><span>You get</span>${get}</div><button class="b" data-b="evs${k}"${why?' disabled':''}>Choose</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`;
 if(nd.t=='den')denInit(nd);let gd='';
 if(nd.t=='oracle'){const b=BOSS[evGuards()[0]],bt=(k,t)=>`<button class="b" data-b="evs${k}">${t}</button>`;
  gd=u.t?`<div class="evorb off"></div>`:!u.see?`<div class="evorb"></div><div class="evask">${evFog()?bt('fog','Lift the fog'):''}${bt('ask','See who waits at the end')}</div>`:`<div class="bsp evgd"><div class="bsc"><div class="ic">${b.ic}</div><div class="nm2">${b.n}</div>${b.trump&&D[b.trump]?`<div class="dsub"><b>${D[b.trump][0]}:</b> ${(typeof TXT!='undefined'&&TXT[b.trump])||D[b.trump][6]}</div>`:''}<div class="evme">Waits at the end of this act</div></div></div>${bt('swap','Change who waits')}`;gd=`<div class="evora">${gd}</div>`}
 document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market loc-event" style="--locbg:linear-gradient(#2a3a40,#0b1820)"><div class="ovt locttl mkttl">${I[0]}</div><div class="dsub mkline">${EV[nd.t].n}. ${I[1]}</div><div class="dsub mkstat">${n} action point${n==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards</div>${gd}<div class="mkdeals">${u.t?'':nd.t=='den'?denBox(nd):evOpts(nd).map(box).join('')}</div><div class="hub"><button class="b" data-b="hdone" style="background:#555;color:#efe6cf;box-shadow:none">${u.t?'Leave':'Leave (you can come back)'}</button></div><div class="dsub">${G.hubMsg||(nd.t=='den'&&!u.t?'The house gives you 3 free coins. Each game takes 1.':nd.t=='oracle'&&!u.t?(u.see?'You can change it once. You will not be told who comes instead.':evFog()?'She will do one of these for you.':'Asking is free.'):evOpts(nd).length>1&&!u.t?'Choose one.':'')}</div></div>`}
function renderEvt(){if(mkNode().t=='den')return renderDen();const S=G.evs,nd=mkNode(),dim=' style="opacity:.35"';let ttl='',sub='',h='',btn='<button class="b" data-b="evb">Back</button>';
 const lib=a=>a.sort((x,y)=>rsort(x.c,y.c));
 if(S.k=='champ'){ttl='Choose your champion';sub='The rival has power 1 to 6, each as likely. You win if your army member is at least as strong. It comes home either way.';h=lib(evArmy()).map(x=>`<div class="rmw mkw evw" data-b="evc${x.i}">${card(x.c,'v:'+x.i)}<div class="evo">Wins ${evOdds(x.c.a)} in 6</div></div>`).join('')}
 else if(S.k=='pick'){ttl='Choose one card';sub=S.w=='rob'?'It arrives upgraded. A Grave Curse joins your deck with it.':S.w=='games'?'Your prize from the games.':'';if(S.w=='games')btn='';h=evOff(nd,S.w).map((id,j)=>`<div class="rmw mkw" data-b="evp${j}">${card(mk(id),'v:'+j)}</div>`).join('')+(S.w=='rob'?`<div class="rmw mkw evc2">${card(mk(EVCU),'v:9')}<div class="evo">Comes with it</div></div>`:'')}
 else{ttl=S.ttl;sub=S.msg;h=`<div class="big"${S.lost?dim:''}>${card(mk(S.show.id,S.show),'v:0')}</div>`;btn='<button class="b" data-b="evk">Continue</button>'}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub} ${btn}</div></div></div>`}

/* ===== the Gambler's den: 3 free coins, 3 of 7 games, play any of them as often as the coins last ===== */
const DWH=[-2,2,0,-2,4,-2,0,2];
/* Ben, Dec 26: the straight win-or-lose games run 55-45; if the den proves too generous, set DWIN to .5 (the texts follow) */
const DWIN=.55,DWT=Math.round(DWIN*100)+'%',DLT=Math.round(100-DWIN*100)+'%';
const DEN={
 wheel:['Wheel of Years','2 max HP','Spin for your max HP: 3 slots in 8 lose 2, 2 give nothing, 2 win 2, and 1 wins 4',p=>p.max<12?'Your max HP is too low.':''],
 anvil:['The Anvil','The card you choose',DWT+': the card is upgraded. '+DLT+': it is damaged (costs 1 more, or loses 1 power or 1 health)',p=>p.recs.some(mkUpgable)?'':'No card here can be upgraded.'],
 dice:['Bones','4 life','Roll 2 dice against the house. Higher: heal 6 life. Lower: lose 4. A tie: nothing',p=>p.life<=4?'You need more than 4 life.':p.life>=p.max?'You are at full life.':''],
 cut:['Cut the Deck','Nothing up front','Choose a card you want gone. '+DWT+': it leaves your deck. '+DLT+': it stays, and a random Common joins it',p=>p.recs.length<7?'Your library is too small.':''],
 cups:['Two Cups','A card, not a Legendary','Your card goes under one of 2 cups. '+DWT+': you find it and also get a copy. '+DLT+': you miss and it is gone',p=>p.recs.length<7?'Your library is too small.':p.recs.some(r=>['C','U','R'].includes(RAR[r.id]))?'':'You have no card they want.'],
 pot:['Double or Nothing','1 action point','Flip for it. '+DWT+': it becomes 2. '+DLT+': it is lost. Then take the 2, or flip once more for 4',()=>G.act<1?'You need 1 action point.':''],
 hilo:['High or Low','Nothing up front','Will the next card of your deck cost more or less? 1 right: heal 3 life. 2 right: 2 action points. 3 right: a random Rare. One mistake and it is all gone',()=>'']};
function denInit(nd){const u=nd.used;if(!u.gm){u.gm=sh(Object.keys(DEN)).slice(0,3);u.co=3}}
const denCoins=n=>`<span class="dcoins" title="${n} coins left">${[0,1,2].map(i=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function denBox(nd){const u=nd.used;return `<div class="dencol">${denCoins(u.co)}<div class="mkdeals">${u.gm.map(k=>{const g=DEN[k],why=g[3](G.p);return `<div class="mkdeal"><div class="mkk">${g[0]}</div><div class="mkp"><span>At stake</span><div>${g[1]}</div></div><div class="mkg"><span>The game</span>${g[2]}</div><button class="b" data-b="evs${k}"${why?' disabled':''}>Play (1 coin)</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`}).join('')}</div></div>`}
function denCoin(){mkNode().used.co--}
function denRes(g,ttl,msg,x){evGo(Object.assign({k:'dr',g,ttl,msg},x||{}))}
function denPlay(g){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;denInit(nd);if(u.t||u.co<1||!u.gm.includes(g)||DEN[g][3](p))return render();
 if(g=='wheel'){denCoin();const s=Math.random()*8|0,v=DWH[s];if(v<0){p.max+=v;if(p.life>p.max)p.life=p.max}else if(v>0){p.max+=v;p.life+=v}return denRes(g,v>0?'You win '+v+' max HP':v<0?'You lose 2 max HP':'Nothing gained, nothing lost','Your max HP is now '+p.max+'.',{s})}
 if(g=='dice'){denCoin();const d=()=>1+(Math.random()*6|0),a=[d(),d()],b=[d(),d()],x=a[0]+a[1],y=b[0]+b[1],l=p.life,cap=Math.max(l,p.max);if(x>y)p.life=Math.min(cap,l+6);else if(x<y)p.life-=4;return denRes(g,x>y?'You heal '+(p.life-l)+' life':x<y?'You lose 4 life':'A tie','You rolled '+x+'. The house rolled '+y+'.',{a,b})}
 if(g=='pot'){denCoin();G.act--;return denFlip(1)}
 if(g=='hilo'){denCoin();return evGo({k:'hilo',q:sh(p.recs.map((r,i)=>i)).slice(0,4),n:0})}
 return evGo({k:'dc',g})}
/* Double or Nothing: the stake is the player's own action point, so the first flip comes straight away */
function denFlip(n){if(Math.random()>=DWIN)return denRes('pot','The pot is lost','The coin falls the wrong way. You lose '+(n>1?'the pot, and ':'')+'your action point.',{fl:1});n*=2;if(n>=4){G.act+=n;return denRes('pot','The pot is full','You take '+n+' action points.',{fl:1,n})}evGo({k:'pot',n,won:1})}
function denOk(g,r){return g=='anvil'?mkUpgable(r):g=='cups'?['C','U','R'].includes(RAR[r.id]):true}
/* the Anvil's damage: whatever the card has to lose */
function denHurt(r){const c=mk(r.id,r),o=[];if(D[r.id][1]>0&&r.c>-2)o.push(['costs 1 more',()=>r.c--]);if(isC(c)&&c.a>0)o.push(['loses 1 power',()=>r.a--]);if(isC(c)&&c.d>1)o.push(['loses 1 health',()=>r.d--]);if(!o.length)return 'comes off with only a scratch';const x=mkAny(o);x[1]();return x[0]}
const denCost=i=>{const r=G.p.recs[i];return cost(mk(r.id,r))};
function denBack(m){const u=mkNode().used;if(u.co<1)return evEnd((m?m+' ':'')+'Your coins are spent.');G.evs=0;G.phase='loc';G.hubMsg=m||'';render()}
function denBt(b,S,i){const p=G.p;
 if(b=='evk'&&S.k=='dr')return denBack('');
 if(b.startsWith('evc')&&S.k=='dc'){const r=p.recs[i];if(!r||!denOk(S.g,r)||DEN[S.g][3](p))return;const nm=D[r.id][0];denCoin();
  if(S.g=='anvil'){if(Math.random()<DWIN)return evGo({k:'du',i,o:sh(upgOpts(r)).slice(0,2)});const h=denHurt(r);return denRes('anvil','The hammer slips',nm+' '+h+', for good.',{show:{...r}})}
  if(S.g=='cut'){if(Math.random()<DWIN){p.recs.splice(i,1);return denRes('cut','A clean cut',nm+' leaves your deck.',{show:r,lost:1})}const n=nrMk(mkRandOf('C'));p.recs.push(n);return denRes('cut','The house deals you in',nm+' stays, and '+D[n.id][0]+' joins your deck.',{show:n})}
  return evGo({k:'cups',i})}
 if(b.startsWith('evu')&&S.k=='du'){const o=S.o[i],r=p.recs[S.i];if(o==null)return;KO[o][1](r);r.k++;return denRes('anvil','The metal holds',D[r.id][0]+' is upgraded.',{show:{...r}})}
 if(b.startsWith('evt')){
  if(S.k=='cups'){const r=p.recs[S.i],w=Math.random()<DWIN,nm=D[r.id][0];if(w)p.recs.push({...r});else p.recs.splice(S.i,1);return denRes('cups',w?'You found it':'The wrong cup',w?nm+' comes back, with a copy.':nm+' is gone.',{show:r,lost:!w})}
  if(S.k=='pot'){if(i==0){G.act+=S.n;return denRes('pot','You take the pot','You take '+S.n+' action points.')}if(i==1)return denFlip(S.n);return}
  if(S.k=='hilo'){if(i==2){if(!S.n)return;if(S.n==1){const l=p.life;p.life=Math.min(Math.max(l,p.max),l+3);return denRes('hilo','You walk away','You heal '+(p.life-l)+' life.')}G.act+=2;return denRes('hilo','You walk away','You gain 2 action points.')}
   const a=denCost(S.q[S.n]),c=denCost(S.q[S.n+1]),ok=i==0?c>=a:c<=a,r=p.recs[S.q[S.n+1]];if(!ok)return denRes('hilo','Wrong',D[r.id][0]+' costs '+c+'. You leave with nothing.',{show:r});
   if(S.n==2){const n=nrMk(mkRandOf('R'));p.recs.push(n);return denRes('hilo','Three in a row',D[n.id][0]+' joins your deck.',{show:n})}return evGo({k:'hilo',q:S.q,n:S.n+1})}}}
function renderDen(){const S=G.evs,p=G.p,dim=' style="opacity:.35"',g=DEN[S.g]||DEN[S.k]||DEN.anvil;let ttl='',sub='',h='',btn='';const big=(r,l)=>`<div class="big"${l?dim:''}>${card(mk(r.id,r),'v:0')}</div>`,B=(b,t,d)=>`<button class="b" data-b="${b}"${d?' disabled':''}>${t}</button>`;
 if(S.k=='dc'){ttl=S.g=='cut'?'Which card do you want gone?':S.g=='anvil'?'Which card goes on the anvil?':'Which card goes under the cups?';sub=g[2]+'.';btn=B('evb','Back');h=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw"${denOk(S.g,x.r)?` data-b="evc${x.i}"`:dim}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 else if(S.k=='du'){const r=p.recs[S.i];ttl='The metal holds';sub='Choose the upgrade.';h=big(r);btn=S.o.map((o,j)=>B('evu'+j,koLabel(o,mk(r.id,r)))).join('')}
 else if(S.k=='cups'){ttl='Which cup?';sub='The cups stop moving.';h=`<div class="dcups"><button data-b="evt0" aria-label="Left cup"></button><button data-b="evt1" aria-label="Right cup"></button></div>`}
 else if(S.k=='pot'){ttl='The pot holds '+S.n+' action points';sub='The coin falls your way. Take it, or flip once more: '+DWT+' for '+S.n*2+', '+DLT+' for nothing.';h=`<div class="dpot">${S.n}</div>`;btn=B('evt0','Take it')+B('evt1','Flip for '+S.n*2)}
 else if(S.k=='hilo'){const r=p.recs[S.q[S.n]];ttl='This card costs '+denCost(S.q[S.n]);sub=(S.n?S.n+' right so far. ':'')+'Is the next one higher or lower? The same cost counts as right.';h=big(r);btn=B('evt0','Higher')+B('evt1','Lower')+(S.n?B('evt2',S.n==1?'Stop: heal 3 life':'Stop: 2 action points'):'')}
 else{ttl=S.ttl;sub=S.msg;btn=B('evk','Continue');if(S.g=='wheel')h=`<div class="dwheel"><div class="dw" style="--to:${1440-S.s*45}deg">${DWH.map((v,i)=>`<b style="--r:${i*45}deg">${v>0?'+'+v:v}</b>`).join('')}</div><u></u></div>`;
  else if(S.g=='dice')h=`<div class="ddice"><div><span>You</span>${S.a.map(x=>`<i>${x}</i>`).join('')}</div><div><span>The house</span>${S.b.map(x=>`<i>${x}</i>`).join('')}</div></div>`;else if(S.show)h=big(S.show,S.lost)}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov denov${S.g=='wheel'&&S.k=='dr'?' spin':''}"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub"><span>${sub}</span> ${btn}<br>${denCoins(mkNode().used.co)}</div></div></div>`}
{const _r=renderLoc;renderLoc=function(){if(G&&G.web&&EV[mkNode().t])return renderEvLoc();return _r.apply(this,arguments)}}
{const _r=render0;render0=function(){if(G&&G.phase=='evt'&&G.evs)return renderEvt();return _r.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(typeof b=='string'&&G&&G.web&&EV[(mkNode()||{}).t]){if(G.phase=='loc'&&b.startsWith('evs'))return evStart(b.slice(3));if(G.phase=='evt'&&/^ev[bkcput]/.test(b))return evBt(b);
  if(b=='hdone'&&G.phase=='loc'){const nd=mkNode();if(nd.used&&(nd.used.t))nd.done=1;G.phase='map';G.hubMsg='';return render()}}return _b.apply(this,arguments)}}
const EVTIP={host:'Rest, take a gift, or send a champion to their games. Free; choose one.',oracle:'Free. Lift the fog around her, or see the guardian waiting at the end of this act and change it if you like.',cache:'Free. Choose 1 of 2 Rare cards.',grave:'Choose 1 of 2 Rare cards, already upgraded. A curse card joins your deck with it.',den:'The house gives you 3 free coins. Spend them on any of 3 games.'};
{const _t=nodeTip;nodeTip=function(n){if(n&&EV[n.t]){const s=evSeen();return `<b>${evInfo(n.t)[0]}</b><br><i>${EV[n.t].n}</i><br>${n.t=='oracle'&&G.web.osw?'The guardian was changed. No one will say to whom.':n.t=='oracle'&&s?'The guardian is '+s+'. You may still change it, but you will not learn to whom.':EVTIP[n.t]+(n.done?'<br><i>You have already used this place.</i>':'')}`}
 const r=_t.apply(this,arguments);if(n&&n.t=='start'){const s=evSeen();if(s)return r+'<br><i>The Oracle named '+s+'.</i>'}return r}}
try{const st=document.createElement('style');st.id='pevt';st.textContent=`
.wn .evtag{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);white-space:nowrap;font:700 13px/1 var(--fd);font-style:normal;color:#f6e7bd;background:#1a1108e0;border:1px solid #a8813f;border-radius:4px;padding:4px 7px;pointer-events:none;z-index:3}
.wn .evtag.off{opacity:.45}
.wn .evtag.qu{background:#5a1408e8;border-color:#e0a040}
html:not(.m3on) .wn .evtag.l{left:0;transform:none}html:not(.m3on) .wn .evtag.r{left:auto;right:0;transform:none}
html .wn.loc .mi:not(:has(img)){font-size:26px!important;color:#f6e7bd!important}
html:not(.ph) .mkov .big{padding:48px 90px}html:not(.ph) .mkov .lib:has(>.big){overflow:visible!important}
.bsx.one .hf{position:absolute!important;inset:0!important;width:100%!important;clip-path:none!important}.bsx.one .btx{left:0!important;right:0!important;width:min(720px,90vw)!important;margin:0 auto!important;text-align:center!important}.evora{display:flex;flex-direction:column;align-items:center;gap:14px;margin:14px}.evask{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.evorb{width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#e9f6ff,#7fb2cf 30%,#2b5470 65%,#0c1c28);box-shadow:0 0 50px #7fc4e855}.evorb.off{filter:grayscale(.8) brightness(.6)}html.ph .evorb{width:90px;height:90px}.evme{color:#f0c96a;font-weight:700;margin-top:8px}.evgd .b{margin-top:8px}.dft .evgd{max-width:1180px!important;flex-wrap:nowrap}html.ph .evgd .b{font-size:10px}
.denov .dsub{text-align:center!important}.denov .dcoins{display:flex;justify-content:center;width:100%;margin:10px 0 0}.dencol{display:flex;flex-direction:column;align-items:center;gap:12px}.dcoins{display:inline-flex;gap:9px;margin:4px}.dcoins i{width:26px;height:26px;border-radius:50%;border:2px solid #6b5a34;background:#0006}.dcoins i.on{background:radial-gradient(circle at 35% 30%,#ffe9a8,#c8922e 60%,#7a5214);border-color:#f0cf7a}
.dwheel{position:relative;width:300px;height:300px;margin:26px auto 12px}.dwheel .dw{width:100%;height:100%;box-sizing:border-box;border-radius:50%;border:8px solid #7a5a26;background:conic-gradient(from -22.5deg,#6e1f16 0 45deg,#c8922e 0 90deg,#3a3428 0 135deg,#6e1f16 0 180deg,#e8c25a 0 225deg,#6e1f16 0 270deg,#3a3428 0 315deg,#c8922e 0);transform:rotate(var(--to));animation:denspin 2.8s cubic-bezier(.12,.7,.1,1)}
.dwheel b{position:absolute;left:50%;top:50%;font:700 24px var(--fd);color:#fff;text-shadow:0 2px 3px #000;transform:translate(-50%,-50%) rotate(var(--r)) translateY(-104px)}.dwheel u{position:absolute;left:50%;top:-16px;margin-left:-13px;border:13px solid transparent;border-top:24px solid #f6e7bd}
@keyframes denspin{from{transform:rotate(0)}}@keyframes denshow{from,96%{opacity:0}}.denov.spin .ovt,.denov.spin .dsub{animation:denshow 2.9s}html.rmo .denov *{animation:none!important}
.ddice{display:flex;gap:60px;margin:26px}.ddice div{display:flex;gap:12px;align-items:center}.ddice span{font:700 16px var(--fd);color:#f3e2b0;margin-right:6px}.ddice i{width:62px;height:62px;border-radius:10px;background:#efe4c6;color:#2a1a08;font:700 34px/62px var(--fd);text-align:center;box-shadow:0 6px 12px #000a}
.dcups{display:flex;gap:50px;margin:34px}.dcups button{width:120px;height:140px;border:0;cursor:pointer;background:linear-gradient(90deg,#5a3a16,#b98a44 40%,#6b4619);clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}.dcups button:hover{filter:brightness(1.3)}
.dpot{width:150px;height:150px;margin:26px auto;border-radius:50%;font:700 76px/150px var(--fd);text-align:center;color:#3a2206;background:radial-gradient(circle at 35% 30%,#ffe9a8,#c8922e 62%,#7a5214)}
html.ph .dwheel{width:170px;height:170px;margin:14px auto 4px}html.ph .dwheel b{font-size:14px;transform:translate(-50%,-50%) rotate(var(--r)) translateY(-56px)}html.ph .dpot{width:80px;height:80px;font-size:40px;line-height:80px;margin:8px auto}
.evw{position:relative}.evo{text-align:center;font:700 14px var(--fd);color:#f3e2b0;margin-top:4px}
.evc2{cursor:default}
html.ph .wn .evtag{font-size:10px;padding:2px 4px;bottom:-14px}
`;document.body.appendChild(st)}catch(e){}
"""
out = out[:out.rindex("</script>")] + _JSEV + "\n</script>" + out[out.rindex("</script>")+9:]
