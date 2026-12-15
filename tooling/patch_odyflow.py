# patch_odyflow (Ben, 2026-12-14): Odysseus pass, archetype by archetype (see tooling/bal/heroflow/ODYSSEUS.md).
# Raiders: every "Raider" card counts army members with Ruthless, and three Raider cards gain Ruthless.
# Offerings: more cards grow with the number of army members you have offered this fight.
# Phalanx: fewer plain stat buffs; the Phalanx turns its defense form into damage and cards.
# Only Odysseus's cards change here. Every effect is stated on the card.

# Phalanx Doctrine no longer gives Steadfast (it now keeps the Phalanx +2 power in attack form, below)
_oc("if(x=='s'&&c&&c.f.includes('p')&&own(c,'doct'))return true", "")
# Aspis Wall: no "if you didn't attack" clause any more
_oc("if(G&&G.e&&s===G.p&&!G.atkd){const w=s.bf.filter(x=>isId(x,'wall'))", "if(G&&G.e&&s===G.p){const w=s.bf.filter(x=>isId(x,'wall'))")
# Hearth of Ithaca: no longer heals the army every turn (it now feeds Camp Followers to a held line, below)
_oc("if(s.bf.some(x=>isId(x,'hearth'))&&cr(s).some(c=>c.dmg>0))", "if(false)")
# Ossuary of Heroes: no longer a flat +1/+1 for Offering army members (it now grows with offers, below)
_oc("(has(c,'o')?omg(c,'ossuary'):0)+", "")

_JSOF = r"""
/* ===== patch_odyflow: Odysseus (Dec 14 2026) ===== */
/* --- offers this fight: s.ofn counts the army members you have offered since the fight began --- */
{const _f=fight;fight=function(){try{if(G&&G.p)G.p.ofn=0}catch(e){}return _f.apply(this,arguments)}}
{const _o=offer;offer=function(s,c){try{if(s&&isC(c))s.ofn=(s.ofn||0)+1}catch(e){}return _o.apply(this,arguments)}}
const ofnOf=c=>{const s=sideOf(c);return s?(s.ofn||0):0};

/* ===== Raiders: "Raider" means an army member with Ruthless, so the cards say so ===== */
HX('thess',{f:'rh'});HX('sapper',{f:'r'});HX('sunch',{f:'fr'});
HX('banner',{t:'Your army members with Ruthless get +1 power. When it enters, a Camp Follower joins your hand.'});
HX('ares',{t:'Your army members with Ruthless have Bulldoze. When it enters, a Camp Follower joins your hand.'});
HX('pent',{t:'Your other army members with Ruthless have Charge and get +1 power.'});
HX('horde',{t:'Your army members get +3/+0 until end of turn (+4/+0 for those with Ruthless). Draw a card.'});
HX('eury',{t:'When it enters, your other army members with Ruthless get +1/+1 permanently.'});
HX('spoils',{t:'Deal 1 damage to the opponent for each of your army members with Ruthless. Draw a card.'});
HX('sack',{t:'Deal 2 damage to the opponent for each of your army members with Ruthless.'});
UPS.sack=n=>`${2+n} damage per Ruthless member`;UPS.spoils=n=>`${1+n} damage per Ruthless member`;UPS.horde=n=>`Ruthless +${4+n}/+0`;
/* Siege Ram Crew: Charge as well as Siege (still 3 mana) */
HX('ram',{f:'rxh'});
/* Temple Plunder: never a dead card. With no item or modifier to break, it hits an army member instead */
Object.defineProperty(TS,'plunder',{configurable:true,enumerable:true,get(){try{return G&&G.e&&G.e.bf.some(x=>!isC(x)&&!has(x,'w'))?'ei':'x'}catch(e){return 'ei'}}});
FX.plunder=(s,o,t)=>{if(t&&typeof t=='object'&&isC(t)){t.dmg+=2+mg();log('Temple Plunder: '+D[t.id][0]+' takes '+(2+mg())+'.');try{sweep()}catch(e){}}else if(t)destroyIt(o,t);draw(s,1)};
HX('plunder',{t:"Destroy target opponent's item or modifier. If they have none, deal 2 damage to target opposing army member instead. Draw a card."});
UPS.plunder=n=>`${2+n} damage when it hits an army member`;

/* ===== Offerings: more cards grow with your offers ===== */
D.cass[9]=3;                       /* Cassandra offers for her full cost */
HX('cerb',{c:4});
HX('herm',{c:1});
/* Votive Altar: the offer pumps the rest of the army (the bridge from Offerings into attacks) */
HX('altar',{t:'Each time you offer an army member, gain 1 extra mana and your other army members get +1/+0 until end of turn. When it enters, a Camp Follower joins your hand.',
 etb:s=>hxCamp(s,'The Votive Altar draws a worshipper')});
{const _o=offer;offer=function(s,c){const r=_o.apply(this,arguments);try{const n=s.bf.filter(x=>isId(x,'altar')).length;if(n&&isC(c)){cr(s).forEach(x=>{x.ta+=n});log('The Votive Altar: your army gets +'+n+'/+0 until end of turn.')}}catch(e){}return r}}
/* Ossuary of Heroes: the bones of the offered arm the living */
HX('ossuary',{t:'Your army members get +1/+0 for every 2 army members you have offered this fight (up to +3/+0).',aura:(c,x)=>isC(c)?[Math.min(3,Math.floor(ofnOf(x)/2)),0]:[0,0]});
UPS.ossuary=n=>`+1/+0 per 2 offers, up to +${3+n}`;
/* Temple Acolyte and Thanatos grow with each offering */
HX('acol',{t:'When it enters, a Camp Follower joins your hand. It gets +1/+0 for each army member you have offered this fight (up to +3/+0).',self:c=>[Math.min(3,ofnOf(c)),0]});
HX('thanat',{t:'It gets +1/+1 for each army member you have offered this fight (up to +3/+3). When it dies or is offered, deal 5 damage to a random opponent army member.',self:c=>{const n=Math.min(3,ofnOf(c));return[n,n]}});

/* ===== Phalanx: defense turns into damage and cards ===== */
/* Phalanx Doctrine: the Phalanx keeps its +2 power when it steps out to attack */
HX('doct',{t:'Your Phalanx army members keep the Phalanx +2 power in attack form.',aura:(c,x)=>isC(c)&&has(c,'p')&&!c.def?[2,0]:[0,0]});
/* Testudo: the shield-roof advances and closes again */
HX('testudo',{t:'Your Phalanx army members in defense form can attack this turn: until end of turn they keep their +2/+2 from defense form and don\'t tap when they attack. At the end of your turn they return to defense form.'});
FX.testudo=s=>{let n=0;cr(s).filter(c=>has(c,'p')&&c.def).forEach(c=>{c.def=0;c.ta+=2+mg();c.td+=2+mg();c.tsd=G.turn;c.hfk=Object.assign(c.hfk||{},{s:G.turn});n++});log('Testudo: '+n+' Phalanx army member'+(n==1?'':'s')+' advance under the shield-roof.')};
UPS.testudo=n=>`+${2+n}/+${2+n} while they advance`;
{const _t=thEnd;thEnd=function(s){try{if(G&&G.e&&s===G.p)cr(s).filter(c=>c.tsd===G.turn&&!c.def).forEach(c=>{c.def=1;c.tsd=0})}catch(e){}return _t.apply(this,arguments)}}
/* Close Ranks: the wall of spears strikes */
TS.closer='x';
FX.closer=(s,o,t)=>{cr(s).filter(x=>has(x,'p')&&!x.att).forEach(x=>{x.def=1});const n=cr(s).filter(x=>has(x,'p')&&x.def).length+mg();if(t&&typeof t=='object'&&isC(t)&&n){t.dmg+=n;log('Close Ranks: the spears strike '+D[t.id][0]+' for '+n+'.');try{sweep()}catch(e){}}};
HX('closer',{t:'Your Phalanx army members switch to defense form. Then deal 1 damage to target opposing army member for each of your Phalanx army members in defense form.'});
UPS.closer=n=>`+${n} damage`;
/* Bastion of Sparta: a held line buys time to plan */
FX.bastion=s=>{const n=Math.min(3+mg(),cr(s).filter(x=>has(x,'p')&&x.def).length);if(n)draw(s,n);log('Bastion of Sparta: you draw '+n+'.')};
HX('bastion',{t:'Draw a card for each of your Phalanx army members in defense form (up to 3).'});
UPS.bastion=n=>`up to ${3+n} cards`;
/* Phalanx Drill: replaces itself */
{const f0=FX.drill;FX.drill=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('drill',{t:'Your Phalanx army members get +1/+1 permanently. Draw a card.'});
/* Brasidas: a body worth casting by itself */
HX('brasidas',{a:3});
/* Argive Sentinel: brings its Camp Follower when it arrives, not when the enemy attacks into it */
if(FOE.sent)delete FOE.sent.blk;
HX('sent',{t:'Can only defend. When it enters, a Camp Follower joins your hand.',etb:s=>hxCamp(s,'The Argive Sentinel brings a camp follower')});
/* Aspis Wall (rework draft, Ben OK'd Dec 14): the drain no longer asks you to skip your attack */
HX('wall',{t:'At the end of your turn, the opponent loses 1 life for each of your Phalanx army members in defense form.'});
/* Shield of Achilles (rework draft, Ben OK'd Dec 14): brings its own body */
HX('shield',{t:'When it enters, a Greek Soldier (2/3) joins your army. Your Phalanx army members get +0/+1 and have Resilient.',
 etb:s=>{if(cr(s).length<AM()){enter(s,mk('sold'));log('A Greek Soldier takes up the Shield of Achilles.')}}});
/* Hearth of Ithaca: home sends help to the line that holds (Phalanx into Offerings) */
HX('hearth',{t:'At the start of your turn, if you have a Phalanx army member in defense form, a Camp Follower joins your hand.',
 up:(s,o,c)=>{if(cr(s).some(x=>has(x,'p')&&x.def))hxCamp(s,'Hearth of Ithaca sends help')}});
/* Rallying Cry: replaces itself */
{const f0=FX.rally;FX.rally=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('rally',{t:'Your army members get +1/+1 until end of turn. Draw a card.'});
/* ===== Tutorial: the Phalanx lesson teaches the new Testudo; the Raiders lesson says "Ruthless" ===== */
try{(()=>{const L=TUT.find(x=>x.id=='ody3');if(!L)return;const i=L.steps.findIndex(x=>x.k=='info'&&x.m.startsWith('In defense form the Spearman hits'));if(i<0)return;
 const eBf=id=>!!(G.e&&G.e.bf.some(x=>x.id==id));
 const inf=S.info('Both Brutes are gone: time to strike back. <b>Testudo</b> lets your Phalanx in defense form attack without dropping their guard.');inf.when=()=>!eBf('tbrute');
 L.steps=L.steps.slice(0,i+1).concat([
  S.end('Press <b>End turn</b>. When the next Brute charges, block it with your <b>unhurt Spearman</b>, then press <b>Resolve combat</b>.',[['spear','tbrute']]),
  inf,
  S.play('testudo','Cast <b>Testudo</b>: your Spearmen in defense form can attack this turn with their +2/+2, and go back to defense form at the end of your turn.'),
  S.atk(['spear','spear'],'Attack with both Spearmen, then <b>Resolve combat</b>.')]);
 const R=TUT.find(x=>x.id=='ody4'||x.steps.some(s=>s.k=='play'&&s.id=='spoils'));
 for(const T of TUT)for(const st of T.steps)if(st.k=='play'&&st.id=='spoils')st.m='Some spells count your army members with <b>Ruthless</b>. Cast <b>Spoils of War</b>: 1 damage to the enemy for each of them, and draw a card.';
})()}catch(e){try{console.warn('odyflow tutorial',e)}catch(_){}}

"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSOF + out[i:]
