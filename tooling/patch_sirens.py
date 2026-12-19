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
_SIR_JS=r"""
/* ---- patch_sirens ---- */
D.melody[1]=1;D.skies[1]=1;D.shoal[1]=1;D.lure[1]=1;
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
  if(hit>=o.life)return{s:95};if(n*R.length>=6&&hit>=o.life*.5)return{s:25};return null}});
TRC.canto=s=>{const n=sirFallen();return 'Died in combat this fight: '+n+'. Dirge of the Deep would give each flier +'+n+' power.'};try{TRCN.canto='the drowned'}catch(e){}
D.lyre[1]=2;
DK('The Sirens',{hint:'The Sirens look harmless. Every army member that dies in combat, theirs or yours, swells their Dirge: when they sing it, all their fliers strike at once.'});
/* Ben, Dec 19 round 2: Eel 1/4 (Venomous does the work), Song-Caller back to 3/3, Chorus +1/+1, Salvage wording */
D.eel[3]=1;D.eel[4]=4;if(FOE.eel){FOE.eel.a=1;FOE.eel.h=4}
D.wreck[6]="Gain 1 mana for each of your opponent's army members that attacked on their last turn (at most 3).";if(FOE.wreck)FOE.wreck.t=D.wreck[6];
{const o=FOE.skies||{};F('skies',Object.assign({},o,{t:'Flying army members you control get +1 power and +1 health.',aura:(c,x)=>[0,isC(c)&&has(c,'f')?1:0]}))}
DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,skies,shoal,melody,lure,dirge'});
/* AI: the Dirge comes down once something can make you attack into it; Scouts have done their job once they've entered */
AIDK.canto={d:2,k:.2,l:.5,fod:['scout'],want:e=>{const F=cr(e).filter(x=>has(x,'f')),w=sirFallen()>=3?['dirge','wreck']:['wreck'];if(F.length>=2)w.push('lyre','skies');return w}};
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_SIR_JS+out[_i:]
