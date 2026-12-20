// Stage-2 look-ahead helpers (audit only; runs inside the sim's vm, the game is unchanged).
// The harness (audit.js, BOT=3) drives the search: for each of the bot's turns it saves the fight with the
// same snapshot the in-game Undo uses, tries several variants of the stage-1 plan (each a few times), lets
// the enemy answer, scores the position at the start of the bot's next turn, restores the fight, and then
// replays the actions of the best variant on the real fight.
// Fairness: before every try the bot's own deck and the enemy's unseen cards (hand + deck) are reshuffled,
// so a try never reveals what will really be drawn or what the enemy is holding.
var LA_ON=0,LA_DEPTH=0,LA_LOG=[],LA_S0=null,BOTVAR=0,LA_TRIAL=0,BV2=null;
var LAW={life:1,low:1,elife:1.6,board:1,hand:.6,perm:2};
function LA_snap(){return JSON.stringify({g:snapG(),U:U,recs:G.p.recs})}
function LA_restore(s){const o=JSON.parse(s),live=G.p.recs;live.length=0;o.recs.forEach(r=>live.push(r));const g=unsnap(o.g,G.phase=='main'||JSON.parse(o.g).phase=='main'?live:null);G=g;U=o.U;try{instCap()}catch(_){}}
function LA_shuf(a){for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
function LA_fog(){const p=G.p,e=G.e;LA_shuf(p.deck);if(e){const keep=e.hand.filter(c=>c.boss),rest=LA_shuf(e.hand.filter(c=>!c.boss).concat(e.deck));const n=e.hand.length-keep.length;e.hand=keep.concat(rest.slice(0,n));e.deck=rest.slice(n)}}
function LA_board(s){let v=0;for(const c of s.bf){if(isC(c))v+=Math.max(0,pwr(c))+.5*Math.max(0,th(c)-c.dmg);else v+=LAW.perm}return v}
function LA_eval(){const ph=G.phase;if(ph=='lost')return -1000;if(ph=='kleos'||ph=='victory'||(G.e&&G.e.life<=0))return 1000+G.p.life;
 const p=G.p,e=G.e,L=p.life;return LAW.life*L-LAW.low*Math.max(0,6-L)*1.5-LAW.elife*Math.max(0,e.life)+LAW.board*(LA_board(p)-LA_board(e))+LAW.hand*p.hand.length}
// record top-level player actions during a try
var _hdLA=hd,_btLA=bt;
hd=function(z){if(LA_ON&&LA_DEPTH==0)LA_LOG.push('hd('+JSON.stringify(z)+')');LA_DEPTH++;try{return _hdLA.apply(this,arguments)}finally{LA_DEPTH--}};
bt=function(b){if(LA_ON&&LA_DEPTH==0)LA_LOG.push((b==='atk'?'G.sel='+JSON.stringify(G.sel||[])+';G.tg='+JSON.stringify(G.tg||{})+';':'')+'bt('+JSON.stringify(b)+')');LA_DEPTH++;try{return _btLA.apply(this,arguments)}finally{LA_DEPTH--}};
// variants of the stage-1 plan: 0 = as is, 1 = no attack, 2 = attack with everything, 3+ = shuffled play order with random skips
var _orderLA=orderHand;orderHand=function(p){let h=_orderLA(p);if(BV2&&BV2.first){const f=h.filter(c=>c.id===BV2.first);h=f.concat(h.filter(c=>c.id!==BV2.first))}else if(BOTVAR>=3&&!BV2){LA_shuf(h)}return h};
var _planLA=plan;plan=function(c){if(BV2&&BV2.hold===c.id)return null;if(BOTVAR>=3&&!BV2&&LA_TRIAL&&Math.random()<.25)return null;return _planLA(c)};
var _atkLA=botAttack;botAttack=function(){const A=BV2?BV2.atk:BOTVAR;if(A==1)return;if(A==2){const p=G.p,at=cr(p).filter(canAtk);if(at.length){G.sel=at.map(c=>c.u);G.tg={};bt('atk');if(G.phase==='dmgP')bt('res')}return}return _atkLA()};
