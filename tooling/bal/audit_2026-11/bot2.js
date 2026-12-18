// Stage-1 bot upgrade (audit only; loaded after bot.js inside the sim, the game itself is unchanged).
// 1) Drafting: card ratings come from measured card values (RATE2, injected by the harness) instead of the
//    hand-written RATE list. Cards the old bot never played get a neutral rating.
// 2) Combat tricks: any quick spell whose text is a plain stat buff ("Target army member gets +X/+Y",
//    "Your army members get +X/+Y") is considered right before combat damage, on attack and on defence,
//    and cast when it wins a fight, saves an army member, or makes an unblocked attack lethal.
// 3) Every other card the old bot had no plan for (FBIDS) gets the generic plan from bot_fallback.js.
if(typeof RATE2!=='undefined')for(const k in RATE2)RATE[k]=RATE2[k];
function trickOf(c){const d=D[c.id];if(!d||d[2]!=='I')return null;const t=((typeof ETX!=='undefined'&&ETX[c.id])||d[6]||'');
 let m=t.match(/[Tt]arget (?:army member|creature)(?: you control)? gets \+(\d+)\/\+(\d+)/);if(m)return {one:1,a:+m[1],b:+m[2]};
 m=t.match(/[Tt]arget (?:army member|creature)(?: you control)? gets \+X\/\+X/);if(m)return {one:1,a:Math.max(1,(G.p.mo||0)),b:Math.max(1,(G.p.mo||0))};
 m=t.match(/[Yy]our (?:army members|Raiders)(?: in defense form)? get \+(\d+)\/\+(\d+)/);if(m)return {one:0,a:+m[1],b:+m[2]};
 return null}
function cmbPairs(){const p=G.p,e=G.e,c=G.cmb;if(!c||!c.blk)return [];const P=[];
 for(const au in c.blk){const bu=c.blk[au];const A=p.bf.find(x=>x.u==au)||e.bf.find(x=>x.u==au),B=p.bf.find(x=>x.u==bu)||e.bf.find(x=>x.u==bu);if(!A||!B)continue;
  const mine=p.bf.includes(A)?A:p.bf.includes(B)?B:null,foe=mine===A?B:A;if(mine&&foe&&e.bf.includes(foe))P.push({m:mine,f:foe,att:mine===A})}return P}
function pairGain(P,a,b){let g=0;for(const q of P){const m=q.m,f=q.f;const k0=kills(m,f),d0=kills(f,m);m.ta=(m.ta||0)+a;m.td=(m.td||0)+b;const k1=kills(m,f),d1=kills(f,m);m.ta-=a;m.td-=b;
  if(!k0&&k1)g+=Math.max(2,val(f));if(d0&&!d1)g+=Math.max(2,val(m))}return g}
function genTricks(){const p=G.p,e=G.e;if(!G.cmb)return;for(let n=0;n<4;n++){let best=null,bv=2.5;
 const P=cmbPairs();const atk=(G.cmb.atk||[]).map(u=>p.bf.find(x=>x.u==u)).filter(Boolean);const unb=atk.filter(a=>!(G.cmb.blk&&G.cmb.blk[a.u])&&!(G.cmb.tg&&G.cmb.tg[a.u]));
 const dmgNow=unb.reduce((s,a)=>s+pwr(a),0);
 for(const c of p.hand){if(cost(c)>p.mana||(lcost(c)>0&&p.life<=lcost(c)+4))continue;const t=trickOf(c);if(!t)continue;
  if(t.one){for(const q of P){const v=pairGain([q],t.a,t.b)-cost(c)*.5;if(v>bv){bv=v;best={c,t:'p:'+q.m.u}}}
   if(unb.length&&t.a>0&&e.life>dmgNow&&e.life<=dmgNow+t.a){bv=99;best={c,t:'p:'+unb[0].u}}}
  else{let v=pairGain(P,t.a,t.b);if(t.a>0&&unb.length&&e.life>dmgNow&&e.life<=dmgNow+t.a*unb.length)v=99;v-=cost(c)*.5;if(v>bv){bv=v;best={c}}}}
 if(!best)return;const before=p.hand.length;try{exec(best.c,best.t?{t:best.t}:{})}catch(_){return}if(p.hand.length>=before)return}}
var _btS1=bt;bt=function(b){if(b==='res'&&(G.phase==='dmgP'||G.phase==='blockP')){try{genTricks()}catch(_){}}return _btS1.apply(this,arguments)};
// 4) Stances: the stock bot never shifted stance, so defense form (+2 health; Phalanx +2 power) was never used.
//    Before attacking: a member in defense form that the attack plan would use shifts back to attack; every
//    other member that won't attack (and could be attacked into) holds defense form this turn.
function botStance(){const p=G.p,e=G.e;if(G.atkd||G.phase!=='main')return;const M=cr(p);
 const defs=M.filter(c=>c.def&&!c.sw);for(const c of defs){c.def=0;}let pl=null;try{pl=attackPlan(p,e)}catch(_){}for(const c of defs){c.def=1}
 const want=new Set(pl&&pl.S?pl.S.map(x=>x.u):[]);
 for(const c of defs)if(want.has(c.u)&&!has(c,'k')){try{hd('s:'+c.u)}catch(_){}}
 if(!cr(e).length)return;
 for(const c of cr(p))if(!c.def&&!c.sw&&!c.att&&!want.has(c.u)&&!has(c,'n')&&!c.forced){try{hd('s:'+c.u)}catch(_){}}}
var _atkS1=botAttack;botAttack=function(){try{botStance()}catch(_){}return _atkS1.apply(this,arguments)};
