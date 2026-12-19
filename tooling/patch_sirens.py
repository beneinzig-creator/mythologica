# patch_sirens (Ben, 2026-12-19): the Sirens' plan is to force your army to attack into the rocks.
# Scouts, the Melody and the opening Song make you attack; Moray Eels (Venomous, defend only) kill what attacks;
# Shipwreck Salvage pays mana for every attacker; Song-Caller and Dirge of the Deep cash in on each attack.
# - Siren of Anthemoessa cut (it only hurt itself, and its art is too close to Chorus of the Deep)
# - Shipwreck Salvage 2 -> 3, Moray Eel 1 -> 3 and a 1/4 (Venomous kills what it blocks anyway)
# - Chorus of the Deep: flying army members get +1 health as well as +1 power
# - Enthralling Melody, Chorus of the Deep, Jagged Shoal, Lure of the Deep cost 1
# - Song-Caller: 3/3 Flying, draws a card each time you attack (was a 3/3 that drew one card on entering)
# - Dirge of the Deep: the win condition. A 3-mana spell: their fliers get +1 power for each army member (either side)
#   that died in combat this fight, until end of turn. The count shows on Song of the Sirens.
#   (was a 4-mana spell that dealt damage equal to their fliers' total power)
# - Lyre of the Deep costs 2
# - Song of the Sirens also forces your strongest army member to attack each turn (Ben, Dec 20)
# - Moray Eel costs 1 (Ben, Dec 20)
# - Song of the Sirens, Cave Mouth and The Black Ship get Ward, like every other opening card (Ben, Dec 20)
# - Enthralling Melody back in, Chorus of the Deep out; the AI forces what will die into its blockers (Ben, Dec 20)
# - Lure of the Deep is a quick spell; the AI casts it during your attack, after its blocks (Ben, Dec 20)
# - Siren of the Bone Meadow (new, x2): 3 mana 2/5 Flying, +1 power permanently whenever you attack (Ben, Dec 20)
_SIR_JS=r"""
/* ---- patch_sirens ---- */
D.melody[1]=1;D.skies[1]=1;D.shoal[1]=1;D.lure[1]=1;
/* Ben, Dec 20: the Song already keeps them out of defense form, so Melody's text drops the switch (it still switches a unit that was in defense form before the Song) */
D.melody[6]='Target opposing army member must attack next turn.';if(typeof TXT!='undefined')TXT.melody=D.melody[6];
F('song',{c:2,a:3,h:3,f:'f',tag:'siren',t:'Flying. Whenever its opponent attacks, its controller draws a card.',
 dfd:(s,o,c,S)=>{if(!S||!S.length||!s.bf.includes(c))return;draw(s,1);log((s===G.e?'The Sirens learn':'You learn')+' from the song: a card is drawn.')}});
/* Dirge of the Deep (Ben, Dec 19 round 3): the win condition. Every army member that dies in combat, on either side,
   is one more voice in the dirge; when it is sung, every flier gets +1 power per voice for one huge attack. */
D.dirge[2]='S';LORE.dirge='Spell';IV.dirge=0;
function sirFallen(){return(G&&G.e&&G.e.sirDead)||0}
{const _d=egDie;egDie=function(s,c){_d(s,c);try{if(G&&G.e&&G.cmb&&isC(c))G.e.sirDead=(G.e.sirDead||0)+1}catch(e){}}}
F('dirge',{c:3,t:'Your army members with Flying get +1 power for each army member that died in combat this fight, until end of turn.',
 fx:s=>{const n=sirFallen(),L=cr(s).filter(x=>has(x,'f'));L.forEach(x=>{x.ta+=n});log('The Sirens sing a dirge for '+n+' drowned: their fliers get +'+n+' power.')},
 ai:(s,o,c)=>{const n=sirFallen();if(n<2)return null;const R=cr(s).filter(x=>has(x,'f')&&canAtk(x));if(!R.length)return null;
  const blk=cr(o).filter(b=>!b.tap&&(has(b,'f')||has(b,'a'))).length,hit=R.map(x=>pwr(x)+n).sort((a,b)=>b-a).slice(blk).reduce((a,b)=>a+b,0);
  /* Dec 20: tried singing for any +2 swing: easier (Odysseus 61% -> 65%) because the Dirge got spent before the big
     turn; 2 Dirges without Lure was easier still (74%). So it waits for the real swing. */
  if(hit>=o.life)return{s:95};if(n*R.length>=6&&hit>=o.life*.5)return{s:25};return null}});
TRC.canto=s=>{const n=sirFallen();return 'Died in combat this fight: '+n+'. Dirge of the Deep would give each flier +'+n+' power.'};try{TRCN.canto='the drowned'}catch(e){}
D.lyre[1]=2;
DK('The Sirens',{hint:'The Sirens look harmless. Every army member that dies in combat, theirs or yours, swells their Dirge: when they sing it, all their fliers strike at once.'});
/* Ben, Dec 19 round 2: Eel 1/4 (Venomous does the work), Song-Caller back to 3/3, Chorus +1/+1, Salvage wording */
D.eel[3]=1;D.eel[4]=4;if(FOE.eel){FOE.eel.a=1;FOE.eel.h=4}
D.wreck[6]="Gain 1 mana for each of your opponent's army members that attacked on their last turn (at most 3).";if(FOE.wreck)FOE.wreck.t=D.wreck[6];
{const o=FOE.skies||{};F('skies',Object.assign({},o,{t:'Flying army members you control get +1 power and +1 health.',aura:(c,x)=>[0,isC(c)&&has(c,'f')?1:0]}))}
/* Ben, Dec 20: a beefy payoff for making them attack. The Sirens sit in a meadow heaped with the bones of men who came
   to them: every attack makes this one stronger, and it's the best body for the Dirge */
D.bonesir=['Siren of the Bone Meadow',3,'C',2,5,'f','','🦴','U',2];LORE.bonesir='Siren';
F('bonesir',{c:3,a:2,h:5,f:'f',tag:'siren',t:'Flying. Whenever an opposing army member attacks, this gets +1 power permanently.',
 dfd:(s,o,c,S)=>{if(!S||!S.length||!s.bf.includes(c))return;c.pa+=S.length;log('The meadow of bones grows: '+fNm(c)+' gets +'+S.length+' power.')}});
try{Object.assign(LB.cards,{bonesir:"Around them lies a great heap of bones, the skin still shrivelling on them. Every sailor who answered the song is still here."})}catch(e){}
DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,melody,lure,dirge,bonesir:2'});
/* AI: the Dirge comes down once something can make you attack into it; Scouts have done their job once they've entered */
AIDK.canto={d:2,k:.2,l:.5,fod:['scout'],want:e=>{const F=cr(e).filter(x=>has(x,'f')),w=sirFallen()>=3?['dirge','wreck']:['wreck'];if(F.length>=2)w.push('lyre','skies');return w}};

/* Ben, Dec 20: the Song forces an attack every turn: the strongest army member (power + health) that can attack hears it */
D.canto[6]="Opposing army members can't switch to defense form. Every turn, your opponent's strongest army member must attack.";
{const _u=upkeep;upkeep=function(s,o){const r=_u.apply(this,arguments);try{if(o&&o.bf.some(x=>isId(x,'canto'))){
 const t=strongest(cr(s).filter(x=>!has(x,'k')&&!x.tap&&!(x.frz)&&!x.forced));if(t){t.forced=1;t.def=0;log(fNm(t)+' hears the song and must attack.')}}}catch(e){}return r}}
/* Ben, Dec 20: Moray Eel costs 1 */
D.eel[1]=1;if(FOE.eel)FOE.eel.c=1;

/* Ben, Dec 20: Lure of the Deep is a quick spell, and the AI uses it as one: after it sets its blocks against your attack
   it can cast Lure on an attacker, to kill it, to win a block, to save a blocker, or to stop lethal damage. On its own
   turn it still casts Lure to kill outright, and while holding Lure it keeps 1 mana open unless the play is a strong one. */
D.lure[2]='I';
function sirLure(){try{const e=G.e,p=G.p,C=G.cmb;if(!e||!C||C.side!='p')return 0;const c=e.hand.find(x=>isId(x,'lure'));if(!c||cost(c)>e.mana)return 0;
 const A=(C.atk||[]).map(u=>p.bf.find(x=>x.u==u)).filter(Boolean);if(!A.length)return 0;
 const free=A.filter(a=>!C.blk[a.u]&&!C.tg[a.u]),hit=free.reduce((n,a)=>n+pwr(a),0);let best=null,bv=0;
 for(const a of A){if(has(a,'w'))continue;let v=0;const b=C.blk[a.u]&&e.bf.find(x=>x.u==C.blk[a.u]);
  if(fHp(a)<=2)v=10+swV(a);
  else if(b){if(!kw(b,'v')&&pwr(b)<fHp(a)&&pwr(b)>=fHp(a)-2)v=Math.max(v,8+swV(a));if(pwr(a)>=fHp(b)&&pwr(a)-2<fHp(b))v=Math.max(v,6+swV(b))}
  else if(hit>=e.life&&hit-Math.min(2,pwr(a))<e.life)v=100;
  if(v>bv){bv=v;best=a}}
 if(!best||bv<6)return 0;e.mana-=cost(c);e.hand=e.hand.filter(x=>x!==c);log(e.nm+' casts Lure of the Deep on '+fNm(best)+'.');try{FX.lure(e,p,best)}catch(z){}bury(e,c);sweep();return 1}catch(z){return 0}}
{const _b=aiBlock;aiBlock=function(){const r=_b.apply(this,arguments);try{if(!duelOn()&&!(typeof hsOn=='function'&&hsOn()))sirLure()}catch(z){}return r}}
{const _p=planScore;planScore=function(c){const P=_p.apply(this,arguments);try{const e=G.e;if(P&&G.phase=='enemy'&&c&&!isId(c,'lure')&&e.hand.some(x=>isId(x,'lure'))&&e.mana-cost(c)<1&&(P.s||0)<12)return null}catch(z){}return P}}

/* Ben, Dec 20: Melody back, Chorus out. The AI picks what to force: an army member that will die attacking into its
   blockers (a Venomous Eel, or a blocker strong enough), best of all one whose blocker survives; failing that, one
   sitting in defense form. Never the one the Song is already forcing. */
function sirMelT(e,p){const B=cr(e).filter(b=>!has(b,'n')&&(!b.tap||has(b,'k')));let best=null,bv=0;
 for(const x of tg(p)){if(!isC(x)||has(x,'k')||x.forced||has(x,'w'))continue;let v=0;
  for(const b of B){if(kw(b,'v')||pwr(b)>=fHp(x)){const surv=kw(x,'v')?0:pwr(x)<fHp(b);v=Math.max(v,6+swV(x)+(surv?3:0))}}
  if(!v&&x.def)v=4;if(v>bv){bv=v;best=x}}return best?{s:bv,t:best}:null}
{const _p=planScore;planScore=function(c){if(c&&isId(c,'melody')&&G.e&&G.p&&(G.e.hand.includes(c))){try{return sirMelT(G.e,G.p)}catch(z){}}return _p.apply(this,arguments)}}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_SIR_JS+out[_i:]
