
/* ===== patch_tutguide: guided lessons (Ben, Dec 26 2026) =====
   1. Only the guide's next move works. Anything else says "Not now" and does nothing.
   2. tutWant() names that move. The lock, the highlight, the "do this" line and the test bot all read it, so they can't disagree.
   3. A lesson's enemy follows `foe` in tutorial.js: what it plays, whom it attacks, what blocks.
   Never trap: when tutWant() finds nothing to ask for, everything is allowed. */
const tutOn=()=>!!(G&&G.tut&&G.phase!='tutend');
function tutSpec(c,spec){if(!c)return false;const [id,q]=String(spec).split(':');if(!tMatch(c,id))return false;
 return q=='hurt'?c.dmg>0:q=='fresh'?!c.dmg:q=='free'?!(G.cmb&&G.cmb.tg&&G.cmb.tg[c.u]):true}
const tutFind=(k,spec)=>(k=='h'?G.p.hand:k=='e'?G.e.bf:G.p.bf).filter(c=>tutSpec(c,spec));
const tutSel=(k,spec)=>tutFind(k,spec).map(c=>`.f${k} .cd[data-z="${k}:${c.u}"]`).join(',');

/* the moves allowed right now, best first ('b:' = a button). null = no limits. */
function tutWant(){if(!tutOn())return null;const p=G.p,e=G.e;if(G.rv)return['b:ok'];
 const s=tutStep();if(!s||s.k=='fin'||s.k=='free')return null;const z=(k,L)=>L.map(c=>k+':'+c.u);
 if(G.phase=='enemy')return[];if(G.phase=='dmgP')return['b:res'];
 if(G.phase=='blockP')return tutWantBlock(s);
 if(G.phase!='main')return null;if(s.next)return['b:tutnext'];
 let w=[];
 if(G.mode||G.pend){const t=s.tgt||'';if(t=='ef')w=['ef'];else if(s.k=='equip')w=z('p',tutFind('p',t));
  else if(t){const k=t[0],L=tutFind(k,t.slice(2)),un=k=='e'?L.filter(c=>!c.tap):L;w=z(k,un.length?un:L)}
  return w.length?w:null}
 switch(s.k){
  case'play':w=z('h',tutFind('h',s.id));break;
  case'offer':w=z('o',tutFind('p',s.id));break;
  case'stance':w=z('s',tutFind('p',s.id).filter(c=>!!c.def!=!!s.want));break;
  case'bp':w=['b:bp'];break;
  case'end':w=['b:end'];break;
  case'speak':{const L=p.bf.filter(c=>canSpeak(c));w=z('spk',L);if(w.length)w.push(...(G.spkm?z('p',L):['b:spkm']));if(typeof PHON!='undefined'&&PHON&&w.length)w=[...w.filter(a=>!a.startsWith('spk:')),...w.filter(a=>a.startsWith('spk:'))];break}
  case'equip':w=z('p',p.bf.filter(c=>tMatch(c,s.id)&&!c.on));break;
  case'atk':w=tutWantAtk(s);break}
 return w.length?w:null}
function tutWantAtk(s){if(s.all)return['b:atkall'];const used=new Set(),B=G.p.bf;
 for(const x of s.ids){const [id,t]=Array.isArray(x)?x:[x],C=B.filter(c=>!used.has(c.u)&&canAtk(c)&&tutSpec(c,id));if(!C.length)continue;
  const on=C.filter(c=>G.sel.includes(c.u)),ok=c=>!t||tutSpec(G.e.bf.find(y=>y.u==G.tg[c.u]),t),done=on.find(ok);
  if(done){used.add(done.u);continue}
  if(on.length){const T=tutFind('e',t).filter(y=>y.tap);if(T.length)return T.map(y=>'e:'+y.u);used.add(on[0].u);continue}
  return C.map(c=>'p:'+c.u)}
 return G.sel.length?['b:atk']:[]}
function tutWantBlock(s){const C=G.cmb;if(!C)return null;if(G.mode&&s.qt){const L=tutFind(s.qt[0],s.qt.slice(2));return L.length?L.map(c=>s.qt[0]+':'+c.u):null}
 const A=C.atk.map(u=>G.e.bf.find(x=>x.u==u)).filter(Boolean),used=new Set(),taken=new Set();
 for(const [mine,theirs] of s.blk||[]){const hit=A.find(a=>!taken.has(a.u)&&tutSpec(a,theirs)&&C.blk[a.u]&&tutBlkIs(C.blk[a.u],mine));
  if(hit){taken.add(hit.u);used.add(C.blk[hit.u]);continue}
  const B=G.p.bf.filter(b=>!b.tap&&!used.has(b.u)&&!Object.values(C.blk).includes(b.u)&&tutSpec(b,mine)&&!has(b,'n')),T=A.filter(a=>!C.blk[a.u]&&tutSpec(a,theirs));
  if(!B.length||!T.length)continue;
  if(G.blk&&B.some(b=>b.u==G.blk))return T.map(a=>'e:'+a.u);return B.map(b=>'p:'+b.u)}
 if(s.q){const L=tutFind('h',s.q).filter(c=>cost(c)<=G.p.mana);if(L.length)return L.map(c=>'h:'+c.u)}
 return['b:res']}
const tutBlkIs=(u,mine)=>tutSpec(G.p.bf.find(b=>b.u==u),mine);

/* ---- the lock ---- */
let TUTD=0,TUTP=[0,0];
const TUTFREE=['tutmenu','okl'];
function tutOk(a){const w=tutWant();return!w||w.includes(a)}
function tutNo(){if(typeof document==='undefined'||!document.body||!document.createElement)return;try{let n=document.getElementById('tutno');if(!n){n=document.createElement('div');n.id='tutno';n.setAttribute('role','status');document.body.appendChild(n)}
 n.textContent='Not now';n.classList.remove('on');void n.offsetWidth;n.classList.add('on');
 n.style.left=Math.max(70,Math.min(innerWidth-70,TUTP[0]))+'px';n.style.top=Math.max(50,TUTP[1]-18)+'px';
 const el=document.getElementById('tutc');if(el){el.classList.remove('nudge');void el.offsetWidth;el.classList.add('nudge')}}catch(e){}}
{const _b=bt;bt=function(b){if(TUTD||!tutOn()||TUTFREE.includes(b)||tutOk('b:'+b)){TUTD++;try{return _b.apply(this,arguments)}finally{TUTD--}}return tutNo()}}
{const _h=hd;hd=function(z){if(!tutOn()||String(z).startsWith('v:')||tutOk(String(z)))return _h.apply(this,arguments);return tutNo()}}
/* the game's own shortcuts stay out of a lesson: no auto end of turn, no undo past the guide */
try{addEventListener('pointerdown',e=>{TUTP=[e.clientX,e.clientY]},true)}catch(e){}

/* ---- following the guide exactly (tests, the video bot): click what the lock allows, through the lock ---- */
function tutGo(){const w=tutWant();if(!w||!w.length)return false;const a=w[0];if(a.startsWith('b:'))bt(a.slice(2));else hd(a);return true}
{const _a=tutAuto;tutAuto=function(){if(!tutGo())return _a.apply(this,arguments)}}
{const _a=tutAutoBlock;tutAutoBlock=function(){if(!tutGo())return _a.apply(this,arguments)}}

/* ---- the scripted enemy ---- */
const tutFoe=()=>{const L=G&&G.tut&&TUT[G.tut.i];return L&&L.foe?L.foe[G.turn]||{}:null};
{const _p=aiPlays;aiPlays=async function(e,p,g,pause){const F=tutFoe();if(!F)return _p.apply(this,arguments);
 for(const id of F.play||[]){let c=e.hand.find(x=>x.id==id);if(!c){c=e.deck.find(x=>x.id==id)||mk(id);e.deck=e.deck.filter(x=>x!==c);e.hand.push(c)}
  e.mana=Math.max(0,e.mana-cost(c));e.hand=e.hand.filter(x=>x!==c);log(e.nm+' plays '+D[c.id][0]+'.');if(D[c.id][2]!='C'&&!await reveal(c))return;
  enter(e,c);if(ETB[c.id])ETB[c.id](e,p);sweep();if(chk())return render();if(!await pause())return}
 return 1}}
{const _s=aiStances;aiStances=async function(){return tutFoe()?1:_s.apply(this,arguments)}}
{const _a=attackPlan;attackPlan=function(e,p){const F=tutFoe();if(!F)return _a.apply(this,arguments);const S=[],tgm={};
 for(const x of F.atk||[]){const [id,t]=Array.isArray(x)?x:[x],a=e.bf.find(c=>!S.includes(c)&&tutSpec(c,id)&&canAtk(c));if(!a)continue;S.push(a);
  if(t){const T=p.bf.find(c=>tutSpec(c,t)&&canHit(a,c));if(T)tgm[a.u]=T.u}}
 return{S,tgm}}}
{const _b=aiBlock;aiBlock=function(at){const F=tutFoe();if(!F)return _b.apply(this,arguments);const C=G.cmb;C.bx=C.bx||{};
 for(const [m,b] of Object.entries(F.blk||{})){const A=at.find(c=>tutSpec(c,m)),B=G.e.bf.find(c=>tutSpec(c,b)&&!Object.values(C.blk).includes(c.u)&&A&&canBlock(c,A));if(A&&B)C.blk[A.u]=B.u}}}

/* ---- highlight and texts ---- */
function tutWantSel(a){const i=a.indexOf(':'),k=a.slice(0,i<0?9:i),v=a.slice(i+1);
 return k=='b'?`[data-b="${v}"]`:a=='ef'?'.eh .hp':k=='h'?`.hand .cd[data-z="${a}"]`:k=='o'?`.fp .ob[data-z="${a}"]`:k=='s'?`.fp .sb[data-z="${a}"]`:k=='spk'?'.fp .spk':`.f${k} .cd[data-z="${a}"]`}
{const _h=tutHi;tutHi=function(s){if(s.hi)return typeof s.hi=='function'?s.hi():s.hi;if(s.k=='hover')return hiHand(s.id)();const w=tutWant();
 if(w)return w.filter(a=>a!='b:tutnext').map(tutWantSel).join(',');return _h.apply(this,arguments)}}
/* one plain line for the next click */
function tutDo(){const w=tutWant();if(!w||!w.length)return'';const a=w[0],i=a.indexOf(':'),k=a.slice(0,i<0?9:i),u=+a.slice(i+1);
 const c=[...G.p.hand,...G.p.bf,...G.e.bf].find(x=>x.u==u),n=c?'<b>'+D[c.id][0]+'</b>':'';
 if(k=='b'){const v=a.slice(2);return({atk:'Press <b>Attack</b>.',atkall:'Press <b>Attack with all</b>.',res:'Press <b>Resolve combat</b>.',end:'Press <b>End turn</b>.',bp:'Press <b>Blood price</b>.',ok:'Press <b>OK</b>.',spkm:'Press <b>Speak the Name</b>.'})[v]||''}
 if(a=='ef')return'Click the enemy\'s life, top left.';
 const ph=typeof PHON!='undefined'&&PHON;if(k=='h')return'Click '+n+' in your hand.';
 if(ph&&k=='o')return'Tap your '+n+', then <b>Offer for mana</b>.';if(ph&&k=='s')return'Tap your '+n+', then <b>Switch to '+(c.def?'Attack':'Defense')+'</b>.';
 if(k=='o')return'Click the <b>offering coin</b> on your '+n+'.';
 if(k=='s')return'Click the <b>'+(c.def?'shield':'crossed swords')+'</b> under your '+n+'.';if(k=='spk')return'Click the <b>coin</b> on the Name in your items.';
 if(k=='e')return G.phase=='main'&&!G.mode&&!G.pend?'Now click the tapped '+n+(c.dmg?' that is hurt.':'.'):'Now click the enemy '+n+'.';
 return'Click your '+n+'.'}
const tutTouch=()=>{try{return document.documentElement.classList.contains('ph')||matchMedia('(hover:none)').matches}catch(e){return false}};
function tutText(s){if(s.k=='hover')return tutTouch()?s.mt:s.m;const ph=G.phase;
 if(ph=='enemy')return s.em||'The enemy is taking their turn.';if(ph=='blockP'&&s.bm)return s.bm;if(ph=='dmgP')return s.rm||'Blocks are set. Now both sides deal their damage.';
 /* the lock keeps the script on course, so the old hints for straying players are only for after the last step */
 return s.k=='fin'||s.k=='free'?tutMsg(s):s.m}
{const _c=coachPost;coachPost=function(){if(typeof document==='undefined'||!document.createElement||!document.body)return _c.apply(this,arguments);
 const R=document.documentElement,on=tutOn();R.classList.toggle('tutfight',on);if(!on){const el=document.getElementById('tutc');if(el)el._h='';return _c.apply(this,arguments)}
 tutTick();const L=TUT[G.tut.i],s=tutStep();let el=document.getElementById('tutc');if(!s){if(el)el.style.display='none';return}
 if(!el){el=document.createElement('div');el.id='tutc';document.body.appendChild(el)}const up=el._h&&el.style.display!='none'?el.offsetHeight:0;el.style.display='block';
 const n=Math.min(G.tut.s+1,L.steps.length),d=tutDo(),nx=s.next&&G.phase=='main';
 const h=`<div class="tutch">${L.t}<span>${n} / ${L.steps.length}</span></div><i class="tutpr"><i style="width:${Math.round(n/L.steps.length*100)}%"></i></i><div class="tutcm">${tutText(s)}</div>`
  +(d?`<div class="tutdo">${d}</div>`:'')+`<div class="tutcb">${nx?'<button class="b" data-b="tutnext">Next</button>':''}<button class="tutx" data-b="tutmenu">Leave lesson</button></div>`;
 if(el._h!==h){el._h=h;el.innerHTML=h;el.classList.remove('nudge');
  /* it unrolls when the lesson begins; a longer text only draws it out further */
  try{const nh=el.offsetHeight;if(window.HSC&&nh>up+4)HSC.open(el,up/nh)}catch(e){}}
 document.querySelectorAll('.tuthi').forEach(x=>x.classList.remove('tuthi'));const q=tutHi(s);if(q)try{document.querySelectorAll(q).forEach(x=>x.classList.add('tuthi'))}catch(e){}}}

/* the hover step: resting the mouse on the named card is the move. The board is left alone, so the hover box stays open. */
try{let tm=0;addEventListener('pointerover',e=>{clearTimeout(tm);if(!tutOn()||e.pointerType=='touch')return;const s=tutStep();if(!s||s.k!='hover')return;
 const c=e.target.closest&&e.target.closest('.hand .cd');if(!c||c.dataset.z!='h:'+handU(s.id))return;const g=G,at=G.tut.s;
 tm=setTimeout(()=>{if(G===g&&tutOn()&&G.tut.s==at){G.tut.s++;coachPost()}},2600)},true)}catch(e){}

/* the last blow is seen on the battlefield: nothing is redrawn while the enemy crumbles (or gloats), and only then does the
   lesson table or the end screen come */
{const _r=render;render=function(){const t=G&&G.phase=='tutend'&&G.tut;if(!t||t.hold==2)return _r.apply(this,arguments);if(t.hold==1)return;
 let A=null,ok=false;try{A=document.getElementById('app');ok=GSOK()&&!!A.querySelector('.eh')&&!document.hidden}catch(e){}
 if(!ok){t.hold=2;return _r.apply(this,arguments)}
 t.hold=1;A.inert=true;const g=G,t0=Date.now(),R=document.documentElement;
 try{const h=A.querySelector(t.won?'.eh .hp':'.fp .hp'),w=h&&document.createTreeWalker(h,4);for(let n;w&&(n=w.nextNode());)if(/\d/.test(n.data)){n.data=n.data.replace(/-?\d+/,'0');break}}catch(e){}
 try{const el=document.getElementById('tutc');if(el)el.style.display='none';document.querySelectorAll('.tuthi').forEach(x=>x.classList.remove('tuthi'));const on=R.classList.contains('ffon');juPost();if(on)R.classList.add('ffon')}catch(e){}
 const go=()=>{if(G!==g)return;const q=Date.now()-t0;if(q<700||q<4500&&JU.dying)return setTimeout(go,80);t.hold=2;A.inert=false;render()};setTimeout(go,300)}}

/* a scripted lesson keeps its painted training ground whatever its enemy is called */
try{TUT.forEach(L=>{if(!SCN[L.ename])SCN[L.ename]=SCN['Training Camp']})}catch(e){}
try{const st=document.createElement('style');st.id='ptg';st.textContent=TUTGCSS;document.body.appendChild(st)}catch(e){}
