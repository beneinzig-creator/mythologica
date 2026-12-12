# patch_odyengine (Ben, 2026-12-12): Odysseus's Act I opponents stalled at 2 mana a turn. Each gets a mana engine
# that pays off its own plan, plus obvious stat fixes. Polyphemus is untouched (on target; its Sheep are its engine).
_oc("garden:n=>`Drowsy +${1+n}/+${1+n}`","garden:n=>`Opportunist +${1+n}/+${1+n}`")
_JSOE = r"""
/* ---- The Lotus-Eaters: sleep is the engine. Islanders and Dart-Throwers put something to sleep when they enter,
   then offer for 2 */
D.lharv=['Lotus Harvest',0,'S',0,0,'','Gain 1 mana for each tapped opposing army member (at most 3).','🪷','G'];
LORE.lharv='Spell';
const oeTapN=o=>Math.min(3,cr(o).filter(x=>x.tap).length);
F('lharv',{c:0,t:D.lharv[6],
 ai:(s,o,c)=>{const n=oeTapN(o);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null},
 fx:(s,o)=>{const n=oeTapN(o);s.mana+=n;log(s.nm+' harvest the lotus: +'+n+' mana.')}});
D.isl[9]=2;D.lbow[9]=2;D.titan[1]=3;D.reaper[1]=2;
/* Ben, 2026-12-12: condense. Many cards did the same thing, so one card per job:
   - Poppy Priest is the one "put their strongest to sleep" card (Hypnotic Sip, Poppy Censer and Poppy Dart-Thrower cut)
   - Dreamless Sleep is the one "tap their whole army" card, at Narcotic Fog's old cost (Narcotic Fog cut)
   - Nightshade Draught cut: it doesn't fit the deck
   - Drowsy Titan, the win condition, gets a second copy; Lotus Harvest a third */
D.dream[1]=3;D.priest[9]=2;
/* Ben: "Drowsy" isn't a real concept; the Garden buffs Opportunist units (all of theirs) */
D.garden[6]='Your Opportunist army members get +1/+1.';
/* Ben: bring back one cheap tapping spell: Hypnotic Sip at 1 mana (a Priest makes room; the third one sat in hand) */
D.sip[1]=1;
/* Ben: no "asleep" in the rules text; say what happens (tapped, doesn't untap) */
/* Ben: Titan loses Ruthless and drains for up to 3 */
D.titan[5]='q';D.titan[6]="Opportunist. It skips its next untap after attacking. At the end of your opponent's turn, they lose 1 life for each of their tapped army members that didn't attack (at most 3).";if(FOE.titan){FOE.titan.t=D.titan[6];FOE.titan.oend=(s,o)=>{const n=Math.min(3,fSleepers(o).length);if(n)fHurt(o,n,'Your sleeping crew forget the way home. ')}}
/* Ben: bring back a Range unit: Poppy Dart-Thrower replaces Poppy Priest */
D.lbow[6]="Range. When it enters, your opponent's strongest untapped army member is tapped and doesn't untap next turn.";if(FOE.lbow)FOE.lbow.t=D.lbow[6];
D.isl[6]="Opportunist. When it enters, your opponent's weakest untapped army member is tapped and doesn't untap next turn.";if(FOE.isl)FOE.isl.t=D.isl[6];
/* the subtitle slot (LORE) says what kind of card it is */
Object.assign(LORE,{wtithe:'Spell',stoke:'Spell',spark:'Spell'});
/* Ben: plain wording, no "falls asleep" */
D.priest[6]="Opportunist. When it enters, your opponent's strongest untapped army member is tapped and doesn't untap next turn.";
DK('The Lotus-Eaters',{l:16,d:'isl:3,lot:2,lbow:2,sip:2,reaper:2,titan:2,dream:2,garden,lharv:3'});

/* ---- The Sirens: lure them in, then cash in. Scouts force an attack and offer for 2; the Siren gets sturdier */
D.wreck=['Shipwreck Salvage',0,'S',0,0,'','Gain 1 mana for each opposing army member that attacked on their last turn (at most 3).','⚓','U'];
LORE.wreck='Spell';
const oeAttN=o=>Math.min(3,cr(o).filter(x=>x.att).length);
F('wreck',{c:0,t:D.wreck[6],
 ai:(s,o,c)=>{const n=oeAttN(o);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null},
 fx:(s,o)=>{const n=oeAttN(o);s.mana+=n;log(s.nm+' salvage the wrecks: +'+n+' mana.')}});
D.scout[9]=2;D.siren[4]=3;D.song[4]=3;D.dirge[1]=4;D.scout[3]=2;D.lure[1]=2;
DK('The Sirens',{d:'scout:3,song:3,siren:3,eel,lyre,skies,shoal,melody,lure,dirge,wreck:2'});

/* ---- The Phaeacians: the fleet pays for itself. Harder-hitting oarsmen, a cheaper King */
D.feast=["Alcinous's Feast",0,'S',0,0,'','Gain 1 mana for each Fleet army member you have (at most 3).','🍇','W'];
LORE.feast='Spell';
const oeFleetN=s=>Math.min(3,cr(s).filter(x=>has(x,'l')).length);
F('feast',{c:0,t:D.feast[6],
 ai:(s,o,c)=>{const n=oeFleetN(s);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null},
 fx:(s,o)=>{const n=oeFleetN(s);s.mana+=n;log(s.nm+' feast in the hall of Alcinous: +'+n+' mana.')}});
D.oarsman[9]=2;D.navig[3]=2;D.phguard[3]=2;D.alcinous[1]=4;
DK('The Phaeacians',{d:'oarsman:2,navig:3,phguard:3,nausi,alcinous,sails,gift,trident,feast:2'});

/* ---- The Shades of Hades: the Hungry Dead is already an engine; the payoffs were too dear and the Shades too frail */
D.tiresias[1]=3;D.libation[1]=3;D.shade1[9]=2;
/* round 2: the Shades died the turn they landed (2 health), so nothing ever attacked */
D.mourner[4]=3;D.shade1[3]=2;D.warden[1]=2;
/* round 3: Restless Shades kept coming back into a full hand; one fewer, one more Warden */
DK('The Shades of Hades',{l:15,d:'shade1:4,mourner:4,warden:4,tiresias,libation,pit'});

/* ---- The Cicones: a rush that ran out of time. More life, Raiders offer for 2 */
D.mraid[9]=2;D.chief[1]=3;D.mpill[1]=2;
DK('The Cicones',{l:12});

/* AI: simple entries (Ben: the decks will change, don't over-tune) */
Object.assign(AIDK,{
 /* Islanders and Dart-Throwers have done their job once they've entered: offer them to reach anything bigger */
 /* sweep (Dec 12): postures all within noise (27-33%); all-in kept */
 lhz:{agg:1,d:2.2,k:.15,l:.35,fod:['isl','lbow'],want:e=>['titan','dream','reaper','lot','garden']},
 canto:{d:2,k:.2,l:.5,fod:['scout'],want:e=>{const F=cr(e).filter(x=>has(x,'f')),d=F.reduce((n,x)=>n+pwr(x),0);
  const w=[];if(d>=G.p.life||d>=6)w.push('dirge');if(F.length>=2)w.push('lyre','skies');return w}},
 blackship:{d:1.5,k:.4,l:.8,fod:['oarsman'],want:e=>['alcinous']},
 hdead:{d:2.2,k:.15,l:.35,fod:['shade1'],want:e=>['tiresias','libation']},
 hitr:{d:2.2,k:.15,l:.35,fod:['mraid'],want:e=>['chief','mpill','burn']}});
/* Hypnotic Sip (Lotus-Eaters): tap their best untapped unit; worth more with a Titan out (it drains for sleepers) */
{const _p=planScore;planScore=function(c){const r=_p.apply(this,arguments);try{const e=G.e,p=G.p;if(c.id=='sip'&&e.hand.includes(c)&&e.bf.some(x=>x.id=='lhz')){const T=cr(p).filter(x=>!x.tap).sort((a,b)=>ev(b)-ev(a))[0];if(T){const ti=e.bf.some(x=>x.id=='titan');return{s:Math.max(r&&r.s||0,5+ev(T)*.5+(ti?4:0)+cr(e).filter(canAtk).length),t:T}}}}catch(x){}return r}}
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSOE + out[i:]
