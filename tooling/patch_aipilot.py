# patch_aipilot (Ben, 2026-12-10/11): the enemy AI must pilot each reworked deck the way it's meant to be played.
# Goals, per Ben: be aggressive (the player should take damage even in fights they win), race to each deck's win
# condition (trade fodder up), use spells when there's a good chance, and every opponent needs a mana engine.
# Everything here is keyed by the opponent's trump, so other opponents are untouched.

# attack planner: per-deck aggression. d = weight on damage to the player, k = fear of the counterattack (lethal
# counterattacks still count in full), l = care about losing units in the trade.
_oc("ret=FUT?0:(()=>{const c=counter(S);return c>=e.life?1000:c*(e.life<=12?1.2:.6)})();sc=w*r.dmg+r.gain-(FUT?.5:1)*r.loss-ret+(S.length?.01:0)}",
    "_y=aiSty(e),ret=FUT?0:(()=>{const c=counter(S);return c>=e.life?1000:c*(e.life<=12?1.2:.6)*_y.k})();sc=w*r.dmg*_y.d+r.gain-(FUT?.5:1)*r.loss*_y.l-ret+(S.length?.01:0)+_y.b(S)}")
# stances: aggressive decks don't park their 1-health attackers on defense
_oc("pw(c)==0?1:th(c)-c.dmg<=1?1:", "pw(c)==0?1:(th(c)-c.dmg<=1&&!aiSty(e).agg)?1:")
# play loop: race to the win condition by offering fodder (runs before each play decision)
_oc("for(let i=0;i<14;i++){if(lethalNow())break;", "for(let i=0;i<14;i++){if(lethalNow())break;try{if(aiRush(e)){if(!await pause())return;continue}}catch(x){}")

# the generic "offer to reach a big card" step is replaced by aiRush for these decks (it was offering champions)
_oc("{let s=0;if(ns<(fenOff()?4:2))for(", "{let s=0;if(!aiTr(e)&&ns<(fenOff()?4:2))for(")

_JSAP = r"""
/* ===== patch_aipilot: how the reworked Odin opponents play ===== */
function aiTr(e){try{for(const x of e.bf)if(AIDK[x.id])return x.id}catch(x){}return null}
const AIDK={
 /* Fenrir's Brood: win by freeing Fenrir, or Hati and Skoll together. Pups and Grey Wolves are fodder. */
 pgrow:{agg:0,d:1,k:1,l:1,/* sweep: the pack is hardest when it attacks carefully and lets the offerings do the work */fod:['pup','wolf'],
  want:e=>{const w=['fenr'];if(e.bf.some(x=>x.id=='hati')||e.hand.some(x=>x.id=='hati'))w.push('skoll','hati');else w.push('hati','skoll');return w},
  always:e=>{/* Fenrir grows with every offering: once he's out, the pups feed him */
   if(!e.bf.some(x=>x.id=='fenr'))return 0;const p=cr(e).find(x=>x.id=='pup');if(p&&(e._fo||0)<3){e._fo=(e._fo||0)+1;offer(e,p);return 1}return 0}},
 /* the Jotnar: deepen the winter, land the Frost and Hill Giants, cash the winter for mana */
 rwall:{d:1.5,k:.4,l:.8,fod:['ithrl'],want:e=>['rimew','fgnt','hgnt']},
 /* Loki's Court: get Loki out to steal their best */
 ltax:{d:1.5,k:.4,l:.7,keep:9,fod:['imp','skinw','lrav'],/* sweep: offering freely to reach Loki beats hoarding; only a Skin-Changer with a big copy (9+) stays */want:e=>['lokis']},
 /* the Dwarven Forge: Draupnir and Brokkr for tempo, then the champion; Miners and Bombers are happy to go */
 ffire:{d:1.5,k:.4,l:.8,keep:7,fod:['dmin','dbomb','golem'],want:e=>['drpn','brokk','dmjol']},
 /* Muspelheim: race. Ember Sprites burn the player when they go; Surtr and the Giants are the payoff */
 bland:{d:2,k:.2,l:.4,b:S=>S.filter(x=>x.id=='ember'||(has(x,'u')&&fHp(x)<=1)).length*2,/* Embers and burning-out units lose nothing by swinging */fod:['ember','lava','fraid'],want:e=>['surtr','mgnt'],
  always:e=>{/* a Burnout unit that can't attack and will burn out tonight is free mana */
   const b=cr(e).find(x=>x.id!='surtr'&&has(x,'u')&&fHp(x)<=1&&(x.tap||x.frz));if(b){offer(e,b);return 1}return 0}},
 /* Hel's Legion: its own engine lives in nagAI (patch_hellegion); here it just fights hard */
 naglf:{d:2.2,k:.15,l:.35,/* sweep: the Legion is hardest all-in: every trade is a corpse */fod:[],want:e=>[]},
 /* the Lotus-Eaters: put the player's army to sleep, then walk past it. Drowsy Titan drains for every sleeper.
    sweep: posture doesn't matter; offering units to reach the Titan shrinks an army that's already too small, so it offers nothing */
 lhz:{d:2,k:.3,l:.6,fod:[],want:e=>['titan','reaper']},
 /* the Sirens: race in the air; Dirge of the Deep finishes; auras only once the flock is up.
    sweep: posture doesn't matter, and offering Scouts/Eels made it easier (+8 pts), so it offers nothing */
 canto:{d:2,k:.2,l:.5,fod:[],want:e=>{const F=cr(e).filter(x=>has(x,'f')),d=F.reduce((n,x)=>n+pwr(x),0);
  const w=[];if(d>=G.p.life||d>=6)w.push('dirge');if(F.length>=2)w.push('lyre','skies');return w}},
 /* Polyphemus (sweep: all three postures within noise, 35-37%; kept as written): land the Cyclops himself and the Elder; Sheep (life when they die) and spent Scouts/Brutes are fodder */
 mouth:{d:1.5,k:.4,l:.8,fod:['sheep','cscout','brute','cave'],want:e=>['poly','elder']}};
/* keep value: a unit is spare (fine to offer) if it's weak, or nearly dead anyway; a strong body stays unless it's at
   1-2 health (Ben: a Golem grown to 5/8 or a Skin-Changer with a great copy shouldn't be offered) */
const aiSpare=(C,x)=>fHp(x)<=2||pw(x)+fHp(x)<=(C.keep||6);
/* salvage: any of our army members at 1 health is worth more as mana, if that mana buys a play right now */
function aiSalvage(e,C){const L=cr(e).filter(x=>fHp(x)<=1&&!x.risen&&!(C.nosalv||[]).includes(x.id)).sort((a,b)=>ev(a)-ev(b));
 for(const x of L){const after=e.mana+sv(x);if(e.hand.some(c=>cost(c)>e.mana&&cost(c)<=after&&(D[c.id][2]!='C'||cr(e).length<=AM())&&(()=>{try{const P=planScore(c);return P&&P.s>0}catch(z){return false}})())){offer(e,x);return 1}}return 0}
const AIB0=S=>0,AIDEF={agg:0,d:1,k:1,l:1,b:AIB0};
function aiSty(e){try{if(!e||e!==G.e||G.boss)return AIDEF;const t=aiTr(e);if(!t)return AIDEF;
 /* low on life: play it safe */
 if(e.life<=5)return{agg:0,d:1.2,k:1,l:1,b:AIB0};
 const c=AIDK[t];return{agg:c.agg??1,d:c.d,k:c.k,l:c.l,b:c.b||AIB0}}catch(x){}return AIDEF}
function aiRush(e){const t=aiTr(e);if(!t||G.boss||e!==G.e)return 0;const C=AIDK[t];
 if(e._rt!==G.turn){e._rt=G.turn;e._ro=0;e._fo=0}
 if(C.always&&C.always(e))return 1;if(aiSalvage(e,C))return 1;
 for(const id of C.want(e)){const c=e.hand.find(x=>x.id==id);if(!c)continue;
  const need=cost(c)-e.mana;if(need<=0)return 0;
  const isCr=D[id][2]=='C';
  const fod=cr(e).filter(x=>C.fod.includes(x.id)&&!x.risen&&aiSpare(C,x)).sort((a,b)=>(fHp(a)<=2?0:1)-(fHp(b)<=2?0:1)||C.fod.indexOf(a.id)-C.fod.indexOf(b.id)||ev(a)-ev(b));
  const S=[];let g=0;for(const f of fod){if(g>=need)break;S.push(f);g+=sv(f)}
  if(g<need||e._ro+S.length>4)continue;
  if(isCr&&cr(e).length-S.length>=AM())continue;
  S.forEach(f=>{offer(e,f);e._ro++});G.eForce=c;return 1}
 return 0}
/* win-condition cards beat ordinary plays when affordable */
{const _p=planScore;planScore=function(c){let r=_p.apply(this,arguments);try{const e=G.e,t=aiTr(e);if(t&&!G.boss&&e.hand.includes(c)&&AIDK[t].want(e).includes(c.id)){const room=D[c.id][2]!='C'||cr(e).length<AM();if(room)r=Object.assign({},r||{},{s:Math.max(r&&r.s||0,40)})}}catch(x){}return r}}

/* --- the Jotnar's mana engine (Ben, 2026-12-11): cash the winter in --- */
D.wtithe=["Winter's Tithe",0,'S',0,0,'','Gain 1 mana for each winter, then the winter eases by 1.','❄️','J'];
LORE.wtithe='The jötnar take their due from the long winter: every frozen field is theirs to spend.';
const aiBuys=(s,c,after)=>s.hand.some(x=>x!==c&&cost(x)>s.mana&&cost(x)<=after&&(()=>{try{const P=planScore(x);return P&&P.s>0}catch(e){return false}})());
F('wtithe',{c:0,t:D.wtithe[6],
 ai:(s,o,c)=>{const w=fW3(s);if(!w)return null;return aiBuys(s,c,s.mana+w)?{s:30+w}:null},
 fx:(s,o)=>{const w=fW3(s);if(!w)return;s.mana+=w;log(s.nm+' takes the winter\'s tithe: +'+w+' mana.');fE3(s,1)}});
DK('The Jotnar',{d:'ithrl:3,rimew:4,hgnt:3,fgnt:2,icesp:1,avlch:2,wtithe:2',hint:'The winter deepens every other turn; the giants grow in it, and the jötnar can cash it in for mana. While a Rime-Witch lives your army is weakened'});
/* Jotnar spells: take a good chance */
{const f=FOE.icesp;if(f)f.ai=(s,o)=>fAiKill(o,2+fW3(s),1.5)}
{const f=FOE.avlch;if(f)f.ai=(s,o)=>fW3(s)>=2?fAiKill(o,fW3(s),1):null}

/* --- Muspelheim's mana engine (Ben, 2026-12-11): every death stokes the fire --- */
let mDeaths=0;
{const _d=egDie;egDie=function(){mDeaths++;return _d.apply(this,arguments)}}
{const _x=endE;endE=function(){try{if(G.e)G.e.stk0=mDeaths}catch(x){}return _x.apply(this,arguments)}}
const stkN=s=>Math.max(0,mDeaths-(s.stk0==null?mDeaths:s.stk0));
D.stoke=['Stoke the Fires',0,'S',0,0,'','Gain 1 mana for each army member that died since your last turn ended (either side).','🔥','R'];
LORE.stoke='In Muspelheim nothing is wasted: every life that burns out feeds the flame that comes after.';
F('stoke',{c:0,t:D.stoke[6],
 ai:(s,o,c)=>{const n=stkN(s);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null},
 fx:(s,o)=>{const n=stkN(s);s.mana+=n;s.stk0=mDeaths;log(s.nm+' stokes the fires: +'+n+' mana.')}});
DK('Muspelheim',{d:'ember:3,fraid:3,lava:2,mgnt:2,surtr,spark:2,mspear,stoke:3',hint:'Their fire burns itself out, and every death stokes it higher; your army smoulders too: outlast them'});
{const f=FOE.mspear;if(f)f.ai=(s,o)=>fAiKill(o,3,1.5)}
/* Searing Bolt: whenever it kills something of theirs and doesn't cost more than it gains */
{const f=FOE.fbolt;if(f)f.ai=(s,o)=>{let v=0,k=0;for(const x of cr(o)){if(fHp(x)<=1){v+=ev(x)+2;k++}else v+=.5}for(const x of cr(s))v-=fHp(x)<=1?(x.id=='ember'?0:ev(x)*.6):(has(x,'u')&&!x.dmg?-1:.3);return k&&v>=1?{s:v+3}:null}}

/* Hel's Legion: Draugr come last (they keep coming back); Garm and the Wights go first */
{const f=FOE.draug;if(f)f.ai=s=>!fRoom(s)?null:s.hand.some(x=>x.id!='draug'&&D[x.id][2]=='C'&&cost(x)<=s.mana)?{s:2}:{s:6}}
{const f=FOE.garm;if(f)f.ai=s=>fRoom(s)?{s:12}:null}
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSAP + out[i:]

_JSAP2 = r"""
/* Ben, 2026-12-11: Ember Sprites offer for 2; the winter deepens every turn; the Forge runs three Iron Golems */
D.ember[9]=2;D.fraid[9]=2;D.lava[9]=2;
/* Ben, 2026-12-11: Muspelheim's own fire died too fast. Sturdier bodies, and Searing Bolt (which burned its own army)
   is replaced by cheap card draw */
D.fraid[4]=3;if(FOE.fraid)FOE.fraid.h=3;D.lava[4]=4;if(FOE.lava)FOE.lava.h=4;D.mgnt[4]=5;if(FOE.mgnt)FOE.mgnt.h=5;
D.spark=['Sparks of Muspelheim',1,'S',0,0,'','Draw two cards.','✨','R'];
LORE.spark='Sparks fly from Muspelheim on every wind; where one lands, the fire giants find a way through.';
F('spark',{c:1,t:D.spark[6],ai:(s,o,c)=>s.deck.length?{s:s.hand.length<=2?20:8}:null,fx:(s,o)=>{draw(s,2);log(s.nm+' draws two cards.')}});/* Ben, 2026-12-11: Flame Raiders and Lava Hounds offer for 2 too */
/* Ben, 2026-12-11: Surtr costs 3 so Muspelheim's payoff lands before its fire burns out */
D.surtr[1]=3;if(FOE.surtr)FOE.surtr.c=3;
D.rwall[6]='Ward. At the start of each of your turns, the winter deepens (at most 3).';
F('rwall',{t:D.rwall[6],up:s=>fD3(s,1)});
DK('The Dwarven Forge',{d:'dmin:2,dsmith:2,dbomb:2,brokk,golem:3,dshld:2,dhelm:2,dmjol,dkeg,drpn',hint:'They forge armor for one champion and carry fire-kegs; Iron Golems feed the forge when offered, and every item they play makes their strongest stronger'});
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSAP2 + out[i:]
