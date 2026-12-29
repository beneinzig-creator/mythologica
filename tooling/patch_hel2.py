# patch_hel2 (Ben, 2026-12-23): Hel's Legion, round 2. Fewer Wights, more distinct cards, card draw.
# - Deck 18: Draugr 3, Barrow-Wight 3 (was 6), Garm 2, Nidhogg 2 (was 1), Hel 1, Grasp of the Grave 2,
#   Modgud x2 (new), Sickbed x2 (new), Famine, Hel's Knife x1 (new)
# - Hel: while she lives Naglfar needs only 2 corpses; when she enters, the army member with the most health in
#   their graveyard returns to their hand (her old "offered army members count as corpses" is gone)
# - Modgud (2, 1/4): the first time one of your army members dies each turn, draw a card
# - Sickbed (1, spell): deal 2 damage to target army member (damage stays, so Grasp of the Grave can follow)
# - Famine, Hel's Knife (1, item): Equip 1: +2/+0 and Venomous
# - Nidhogg costs 3 (was 4)
# - Lore: the old "at eight, the ship of nails sails" line now matches the 3-corpse ship
def _hl(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:70],out.count(a))
    out=out.replace(a,b)
_hl(" if(G.offd===x&&!s.bf.some(y=>y.id=='hel'))return;"," if(G.offd===x)return;")
_hl("log('A corpse comes aboard Naglfar ('+Math.min(s.corpses,nagMax)+' of '+nagMax+').');\n if(s.corpses>=nagMax&&nagRaise(s))s.corpses=0}",
    "const nm=nagN(s);log('A corpse comes aboard Naglfar ('+Math.min(s.corpses,nm)+' of '+nm+').');\n if(s.corpses>=nm&&nagRaise(s))s.corpses=0}")
_hl("TRC.naglf=s=>'Corpses: '+Math.min(s.corpses||0,nagMax)+' of '+nagMax+'.';","TRC.naglf=s=>{const n=nagN(s);return 'Corpses: '+Math.min(s.corpses||0,n)+' of '+n+'.'};")
_hl("const nagMax=3;","const nagMax=3;const nagN=s=>s&&s.bf&&s.bf.some(y=>y.id=='hel')?2:nagMax;")
# offering a Draugr with Hel out no longer feeds the ship
_hl("  if(dr&&hel&&loops<2){loops++;offer(s,dr);continue}\n","")
_HL_JS=r"""
/* ---- patch_hel2 ---- */
/* Ben, Dec 23: Nidhogg costs 3 so the Legion's threat lands earlier (Hel stays at 4) */
D.nidh[1]=3;FOE.nidh.c=3;
D.hel[6]='While Hel lives, Naglfar needs only 2 corpses. When she enters, the army member with the most health in your graveyard returns to your hand.';
FOE.hel.t=D.hel[6];
FOE.hel.etb=(s,o)=>{const L=s.gy.filter(x=>D[x.id]&&D[x.id][2]=='C').sort((a,b)=>D[b.id][4]-D[a.id][4]||D[b.id][1]-D[a.id][1]);const x=L[0];
 if(x){s.gy.splice(s.gy.indexOf(x),1);Object.assign(x,{tap:0,dmg:0,def:0,att:0,sw:0,sick:0,frz:0,pa:0,pd:0});delete x.risen;delete x.rOwn;s.hand.push(x);log('Hel calls '+D[x.id][0]+' back from the dead.')}
 try{if(s.corpses>=nagN(s)&&nagRaise(s))s.corpses=0}catch(e){}};
D.modg=['Modgud, Warden of the Bridge',2,'C',1,4,'','The first time one of your army members dies each turn, draw a card.','🌉','H',1];
D.sickb=['Sickbed',1,'S',0,0,'','Deal 2 damage to target army member.','🛏️','H'];
D.famine=["Famine, Hel's Knife",1,'A',0,0,'','Equip ◆1: the army member wearing it gets +2/+0 and is Venomous.','🔪','H'];
AMU.famine={eq:1,p:2,h:0,k:'v'};
Object.assign(LORE,{modg:'Giantess of the bridge',sickb:'Spell',famine:'Item'});
Object.assign(RAR,{modg:'R',sickb:'C',famine:'U'});
try{Object.assign(LB.cards,{
 modg:"Modgud guards the golden bridge over the river Gjöll. Five troops of the dead crossed it in a day and it barely rang; the living make it thunder.",
 sickb:"Those who die of sickness and old age do not go to Valhalla. They take the long road down to Hel.",
 famine:"Hel eats from a dish called Hunger with a knife called Famine."})}catch(e){}
F('modg',{c:2,a:1,h:4,f:'',tag:'hel',t:D.modg[6],allyDie:(s,o,c,x)=>{if(x===c)return;const k=hfTk();if(s.modT===k)return;s.modT=k;draw(s,1);log('Modgud points the dead down the road to Hel: '+(s===G.e?s.nm+' draws':'you draw')+' a card.')}});
F('sickb',{c:1,t:D.sickb[6],ai:(s,o)=>{const k=fAiKill(o,2,2.5);if(k)return k;
  /* no kill: wound the biggest threat anyway (damage stays, and Grasp of the Grave finishes it); a cheap play when nothing better is around */
  const T=fTop(cr(o).filter(x=>!has(x,'w')&&!x.dmg));if(!T)return null;return{s:(s.hand.some(x=>x.id=='hgrasp')?3:1.5)+ev(T)*.4,t:T}},
 fx:(s,o,t)=>{if(t){t.dmg+=2;log('Sickness takes hold of '+fNm(t)+'.')}}});
F('famine',{c:1,t:D.famine[6],ai:s=>{const free=s.bf.filter(x=>AMU[x.id]&&!x.on&&!x.ren).length;if(free||!cr(s).length)return null;return{s:12}}});
/* the Legion wears the knife (Dec 29): only with mana it can't use on a card this turn, on a lasting army member (not the Draugr and
   Wights it offers), best one that isn't Venomous yet. When the wearer leaves, the knife is free again and can be worn by the next one */
{const _w=thEnemyWear;thEnemyWear=function(e,early){let n=_w.apply(this,arguments)||0;try{const k=e.bf.find(x=>x.id=='famine'&&!x.on);if(k){const q=eqCost(k,e);
  if(e.mana>=q&&!(early&&e.hand.some(c=>cost(c)<=e.mana&&cost(c)>e.mana-q))){const v=x=>(has(x,'v')?0:8)+(x.id=='draug'||x.id=='wight'?0:6)+(x.tap||x.sick?0:4)+Math.min(4,th(x)-(x.dmg||0));
   const t=cr(e).filter(x=>!has(x,'k')).sort((a,b)=>v(b)-v(a))[0];if(t&&!(early&&(t.id=='draug'||t.id=='wight'))){thWear(k,t,e);n++}}}}catch(x){}return n}}
try{const L="Every death adds a corpse, and at three, Naglfar raises the strongest of the fallen to fight for Hel.";
 for(const k in CHARS)for(const e of CHARS[k].en||[])if(e.n=="Hel's Legion"){if(e.lore)e.lore=e.lore.replace(/On this field[\s\S]*$/,'')+L}
 if(LB.foes["Hel's Legion"])LB.foes["Hel's Legion"]=LB.foes["Hel's Legion"].replace(/On this field[\s\S]*$/,'')+L}catch(e){}
DK("Hel's Legion",{d:'draug:3,wight:3,garm:2,nidh:2,hel,hgrasp:2,modg:2,sickb:2,famine'});
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_HL_JS+out[_i:]
