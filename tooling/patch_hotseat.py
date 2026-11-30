# patch_hotseat: Hot-seat duel, two players on one screen (Draft Duels milestone 1, Nov 2026).
# Design doc: "Mythologica Multiplayer: Room-Code Draft Duels" (claude.ai artifact).
#
# From the home screen, "Hot-seat duel" opens a setup screen: each player picks a hero, and the decks are either drafted
# (the normal 11-round starting draft, one player after the other) or random (the same draft, picked at random).
# Then the two decks fight on the normal fight engine, both sides played by people.
#
# How it works: the fight engine always plays the active player as G.p and the opponent as G.e. At every hand-off the
# two seats swap (hsSwap): G.p <-> G.e, the hero (G.ch / setChar) and the fallen counters. So every rule, card and
# hero power keeps working as written, from the point of view of whoever is holding the device.
# - End turn: enemyTurn() is replaced by a swap and a "pass the device" screen; the next player's turn is a normal startP.
# - Attacks: the AI's aiBlock is skipped. The seats swap and the defender blocks on the normal block screen (blockP),
#   with quick spells and offerings as usual. "Resolve combat" swaps back and the attacker gets the normal dmgP window
#   (quick spells after blocks), then resolves.
# - The pass screen covers the whole board, so neither player sees the other's hand.
# - Rounds: G.turn counts rounds (it only goes up on the first player's turn), so the anti-stall clock ticks once a
#   round, at the first player's start, as in a normal fight.
# - Life 20 each, no trumps or scaling. The second player opens with 5 cards instead of 4.
# - Win: chk() is caught. Whoever drops to 0 loses; both at 0 is a draw. Rematch keeps the decks (loser goes first).
# - Separation from normal runs: while G.hs is set, persist(), clearSave() and run telemetry do nothing, so the saved
#   run is never touched. The menu's End run returns home.
# - UI: a banner names whose turn it is; the opponent's name drops the fight number; the AI opponent's portrait and taunts
#   (#ffp, patch_juice) are hidden, since the opponent is a person.
# Test: tooling/ut61_hotseat.js.

_CSSHS = r"""
.hs .hsrow{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center}
.hs .hsrow .hsl{font-family:var(--fd);font-weight:700;color:var(--gold);min-width:96px;text-align:right}
.hs .b.on{filter:drop-shadow(0 0 8px #ffd45a) brightness(1.25)}
.hs .dsub{max-width:560px;text-align:center}
.hs .hsbig{font-size:clamp(28px,5vw,48px);font-family:var(--fd);font-weight:700;color:var(--gold);text-align:center;text-shadow:0 0 24px var(--gl),0 3px 0 #000a}
.hs .hsscore{font-size:18px;opacity:.85}
.hsbanner{position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:40;background:#0b1820e6;border:1px solid #d8b45a88;border-radius:10px;padding:4px 14px;font:700 15px var(--fd);color:var(--gold);pointer-events:none;letter-spacing:.04em}
.hhs{margin:4px 0;text-align:center}
html.hson #ffp{display:none!important}
"""

_JSHS = r"""
/* ===== patch_hotseat: two players, one screen ===== */
const HSN=['Player 1','Player 2'];
const hsH=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const hsOn=()=>!!(G&&G.hs);
const hsName=i=>HSN[i]+' ('+((CHARS[G.hs.h[i]]||CHARS.ody).n)+')';
function hsOpen(){UND=null;U=0;A2R='';
 G={phase:'hsSetup',hs:{h:[(typeof CH!='undefined'&&CHARS[CH])?CH:'ody','odin'],mode:'draft',recs:[null,null],first:0,cur:0,score:[0,0],pass:0,dseat:0,blk:0,win:-2},log:[],fi:0,sel:[],tg:{},p:side([],20)};
 render()}
function hsHome(){G={phase:'char',lib:0,log:[],fi:0,sel:[],tg:{},p:side([],20)};showChars()}
/* ---- drafting: the normal starting draft, once per seat ---- */
function hsDraft(i){const H=G.hs;H.dseat=i;setChar(H.h[i]);G.ch=H.h[i];G.p=side([],20);G.cs=0;G.cn=0;G.lib=0;
 G.dr={mode:'start',rounds:ROUNDS,n:0,picks:[],off:[],busy:0,pause:0};G.phase='draft';dealDraft();
 if(H.mode=='random'){let k=0;while(G.phase=='draft'&&G.hs&&G.hs.dseat==i&&G.dr&&k++<40)pickDraft(Math.floor(Math.random()*G.dr.off.length));return}
 render()}
/* ---- pass-the-device screen ---- */
function hsPass(seat,kind){G.hs.pass={seat,kind};G.phase='hsPass';render()}
function hsGo(){const H=G.hs,P=H.pass;if(!P)return;H.pass=0;
 if(P.kind=='draft')return hsDraft(P.seat);
 if(P.kind=='start')return hsStartDuel();
 if(P.kind=='turn')return startP();
 if(P.kind=='block'){G.phase='blockP';G.blk=0;G.msg=G.e.nm+' attacks! Click your army member, then the attacker to block (two blockers can gang up on one attacker). Quick spells and offerings work now. Then press Resolve combat.';return render()}
 if(P.kind=='dmg'){G.phase='dmgP';G.msg='Blocks are set. Cast quick spells or offer army members, then resolve.';return render()}}
/* ---- the duel ---- */
function hsSeat(i){const H=G.hs,s=side([],20);s.recs=JSON.parse(JSON.stringify(H.recs[i]));s.deck=sh(s.recs.map(r=>mk(r.id,r)));
 s.fl=0;s.bp=0;s.et=0;s.sp=0;s.seat=i;s.ch=H.h[i];s.nm=hsName(i);return s}
function hsStartDuel(){const H=G.hs,f=H.first,A=hsSeat(f),B=hsSeat(1-f);UND=null;
 Object.assign(G,{p:A,e:B,ch:A.ch,boss:0,elt:0,bi:0,a2:'',a3:0,fin:0,fi:0,rt:[],lanes:[],turn:0,hq:0,hdisc:0,ft:0,fte:0,cmb:0,sel:[],tg:{},mode:0,blk:0,lib:0,pend:0,pc:0,endstep:0,kl:0,rv:0,atkd:0,log:[]});
 A2R='';setChar(A.ch);H.cur=f;H.win=-2;H.blk=0;
 G.deal69=1;try{draw(A,4);draw(B,5)}finally{G.deal69=0}
 log('Hot-seat duel: '+A.nm+' against '+B.nm+'. '+A.nm+' goes first.');
 startP()}
function hsSwap(){const H=G.hs;const t=G.p;G.p=G.e;G.e=t;H.cur=G.p.seat;const f=G.ft||0;G.ft=G.fte||0;G.fte=f;
 G.ch=G.p.ch;setChar(G.ch);if(G.cmb)G.cmb.side=G.cmb.side=='p'?'e':'p';
 G.sel=[];G.tg={};G.mode=0;G.cur=0;G.blk=0;G.pend=0;G.pc=0;G.pendEnd=0;G.hq=0;G.hdisc=0;G.lib=0;UND=null}
function hsFinish(){const H=G.hs,pd=G.p.life<=0,ed=G.e.life<=0;
 H.win=pd&&ed?-1:pd?G.e.seat:G.p.seat;if(H.win>=0)H.score[H.win]++;
 G.phase='hsEnd';G.kl=0;G.cmb=0;G.sel=[];G.mode=0;G.pend=0;G.rv=0;G.hq=0;
 try{document.documentElement.classList.remove('fxhold')}catch(e){}}
function hsRematch(){const H=G.hs;H.first=H.win>=0?1-H.win:1-H.first;hsPass(H.first,'start')}
/* ---- screens ---- */
function hsRender(){const app=document.getElementById('app'),H=G.hs,ph=G.phase;let h='';
 try{const R=document.documentElement.style;R.setProperty('--b1','#0b1820');R.setProperty('--b2','#1d4452')}catch(e){}
 if(ph=='hsSetup'){const row=i=>`<div class="hsrow"><span class="hsl">${HSN[i]}</span>${Object.keys(CHARS).map(k=>`<button class="b gh${H.h[i]==k?' on':''}" data-hs="h:${i}:${k}">${hsH(CHARS[k].n)}</button>`).join('')}</div>`;
  h=`<div class="dft hs" style="gap:16px"><div class="hsbig">Hot-seat duel</div><div class="dsub">Two players, one screen. Each player gets a deck, then you take turns. When the screen says so, hand the device to the other player.</div>
${row(0)}${row(1)}
<div class="hsrow"><span class="hsl">Decks</span><button class="b gh${H.mode=='draft'?' on':''}" data-hs="mode:draft">Draft (11 picks each)</button><button class="b gh${H.mode=='random'?' on':''}" data-hs="mode:random">Random draft</button></div>
<div class="dsub">Both players start at 20 life. The first player is chosen at random; the second player opens with an extra card.</div>
<div class="hsrow"><button class="b" data-hs="start">Start</button><button class="b gh" data-hs="home">Back to home</button></div></div>`}
 else if(ph=='hsPass'){const P=H.pass,i=P.seat,what={draft:'Draft your deck. The other player should look away.',start:'You go first.',turn:'Your turn.',block:'You are being attacked: choose your blockers.',dmg:'Blocks are set. Your move before combat resolves.'}[P.kind]||'';
  h=`<div class="dft hs" style="gap:18px"><div class="dsub">Hand the device to</div><div class="hsbig">${hsH(hsName(i))}</div><div class="dsub" style="font-size:18px">${what}</div>${P.kind!='draft'&&G.p&&G.e&&G.p.seat!=null?`<div class="dsub">${hsH(HSN[0])}: ${Math.max(0,(G.p.seat==0?G.p:G.e).life)} life · ${hsH(HSN[1])}: ${Math.max(0,(G.p.seat==1?G.p:G.e).life)} life</div>`:''}<button class="b" data-hs="go">I'm ${hsH(HSN[i])}: show my screen</button></div>`}
 else if(ph=='hsEnd'){const w=H.win;
  h=`<div class="dft hs" style="gap:16px"><div class="hsbig">${w<0?'A draw!':hsH(hsName(w))+' wins!'}</div><div class="hsscore">Score: ${hsH(HSN[0])} ${H.score[0]} · ${hsH(HSN[1])} ${H.score[1]}</div>
<div class="hsrow"><button class="b" data-hs="rematch">Rematch (same decks)</button><button class="b gh" data-hs="setup">New duel</button><button class="b gh" data-hs="home">Back to home</button></div></div>`}
 app.innerHTML=h}
function hsBanner(){try{document.documentElement.classList.toggle('hson',hsOn())}catch(e){}try{let b=document.getElementById('hsbn');const on=hsOn()&&G.p&&G.p.seat!=null&&['main','blockP','dmgP'].includes(G.phase);
 if(!on){if(b)b.remove();return}if(!b){b=document.createElement('div');b.id='hsbn';b.className='hsbanner';document.body.appendChild(b)}
 b.textContent=G.p.nm+(G.phase=='blockP'?' · blocking':G.phase=='dmgP'?' · before damage':' · your turn')}catch(e){}}
function hsDo(a){const[c,x,y]=a.split(':');
 if(c=='open')return hsOpen();
 if(!hsOn())return;
 if(c=='home')return hsHome();
 if(c=='setup'){const H=G.hs;G={phase:'hsSetup',hs:Object.assign(H,{recs:[null,null],score:[0,0],pass:0,win:-2}),log:[],fi:0,sel:[],tg:{},p:side([],20)};return render()}
 if(c=='h'&&G.phase=='hsSetup'&&CHARS[y]){G.hs.h[+x]=y;return render()}
 if(c=='mode'&&G.phase=='hsSetup'){G.hs.mode=x=='random'?'random':'draft';return render()}
 if(c=='start'&&G.phase=='hsSetup'){G.hs.first=Math.random()<.5?0:1;G.hs.recs=[null,null];if(G.hs.mode=='random')return hsDraft(0);return hsPass(0,'draft')}
 if(c=='go'&&G.phase=='hsPass')return hsGo();
 if(c=='rematch'&&G.phase=='hsEnd')return hsRematch()}
/* ---- hooks into the game ---- */
{const _f=finishDraft;finishDraft=function(){if(!(hsOn()&&G.dr&&G.dr.mode=='start'))return _f.apply(this,arguments);
 const H=G.hs,i=H.dseat,nr=id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0});H.recs[i]=[...STAPLES,...G.dr.picks].map(nr);G.dr=0;G.lib=0;
 if(i==0)return H.mode=='random'?hsDraft(1):hsPass(1,'draft');return hsPass(H.first,'start')}}
{const _t=enemyTurn;enemyTurn=function(){if(!hsOn())return _t.apply(this,arguments);hsSwap();return hsPass(G.p.seat,'turn')}}
{const _s=startP;startP=function(){if(hsOn()&&G.hs.cur!=G.hs.first)G.turn--;return _s.apply(this,arguments)}}
{const _c=clockTick;clockTick=function(){if(hsOn()&&G.hs.cur!=G.hs.first)return 0;return _c.apply(this,arguments)}}
{const _m=turnMsg;turnMsg=function(){const m=_m.apply(this,arguments);return hsOn()&&G.p&&G.p.nm?G.p.nm+': '+m:m}}
{const _a=aiBlock;aiBlock=function(){if(hsOn()){G.hs.blk=1;return}return _a.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(hsOn()&&b=='res'&&G.phase=='blockP'){hsSwap();return hsPass(G.p.seat,'dmg')}
 const r=_b.apply(this,arguments);if(hsOn()&&G.hs.blk){G.hs.blk=0;if(G.cmb&&G.phase=='dmgP'){hsSwap();hsPass(G.p.seat,'block')}}return r}}
{const _k=chk;chk=function(){const r=_k.apply(this,arguments);try{if(hsOn()&&G.p&&G.p.seat!=null&&['kleos','victory','lost','a3front'].includes(G.phase)){hsFinish();return 1}}catch(e){}return r}}
{const _r=render0;render0=function(){if(hsOn()&&['hsSetup','hsPass','hsEnd'].includes(G.phase))return hsRender();return _r.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);hsBanner();return r}}
{const _p=persist;persist=function(){if(hsOn())return;return _p.apply(this,arguments)}}
{const _c=clearSave;clearSave=function(){if(hsOn())return;return _c.apply(this,arguments)}}
{const _s=sendRec;sendRec=function(kind){if(hsOn()&&kind=='runs')return Promise.resolve(0);return _s.apply(this,arguments)}}
{const _e=endRunNow;endRunNow=function(){if(hsOn())return hsHome();return _e.apply(this,arguments)}}
{const _si=savedInfo;savedInfo=function(){return _si.apply(this,arguments)+'<div class="hhs"><button class="b gh" data-hs="open">Hot-seat duel: two players, one screen</button></div>'}}
if(typeof document!='undefined'&&typeof document.addEventListener=='function'){
 document.addEventListener('click',ev=>{const t=ev.target&&ev.target.closest&&ev.target.closest('[data-hs]');if(!t||t.disabled)return;ev.stopPropagation();ev.preventDefault();try{SFX.play('click')}catch(e){}hsDo(t.dataset.hs)},true)}
try{const st=document.createElement('style');st.id='phs';st.textContent=HSCSS;document.body.appendChild(st)}catch(e){}
"""

_b3('${G.fi+1}. ${e.nm}', "${G.hs?'':(G.fi+1)+'. '}${e.nm}")
_b3("showChars();\n</script>", "const HSCSS=" + repr(_CSSHS) + ";\n" + _JSHS + "showChars();\n</script>")
