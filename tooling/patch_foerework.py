# patch_foerework (Ben, 2026-12-08): Fenrir's Brood, the Jotnar and Loki's Court reworked after Sandbox batch 1.
# Fenrir's Brood: lots of small wolves that get offered to free Fenrir by turn 5-6.
#   - The Pack Grows: a Wolf Pup joins every other turn (was: weakest gets +1/+1).
#   - Wolf Pup loses its death buff. The Brood starts each fight with 2 Wolf Pups.
#   - Fenrir: +1/+1 whenever an army member is offered (was: every turn). Gleipnir still holds him until turn 6.
#   - AI: from turn 4 it offers up to 3 wolves to bring Fenrir out.
# The Jotnar: winter goes to 3 and deepens every other turn; trump text trimmed; "Giant." dropped from card text.
#   - Hill Giant 2/4 (was 2/5). Frost Thrall 1/4, freezes the attacker it blocks (was: deepens the winter when it dies).
#   - New card Avalanche: deal 1 damage per winter, then the winter eases by 1.
# Loki's Court: cheap tricks that chain into Loki.
#   - Raven, Trick, Mischief and Barbed Words cost 1; Wind of Mischief costs 0 (shuffle graveyard in, draw 2).
#     Only one Wind in the deck: two 0-cost copies shuffle each other back forever (an endless loop in sims).
#   - New card Loki's Wager (0): gain 1 mana for each other card played this turn.
#   - Barbed Words: 1 damage to each tapped opposing army member per other card played this turn.
#   - Sly Imp steals a card from your hand (Loki plays it for 0). Skin-Changer 1/1.
#   - Loki, the Shapeshifter: gains control of your strongest army member.
#   - Loki's Toll: +1 mana at the start of Loki's turn if you played an army member (was: spell tax).
#   - AI: plays its cheap cards first, then the Wager, then Loki; Barbed Words last.
# The Dwarven Forge: one champion in forged armor, plus bombs.
#   - Forge-Fire: items only. Armor (Shield, Helm, Mjolnir) equips with the Thoth amulet system (equip cost); Smiths cut it by 1.
#   - Dwarf Bomber explodes when it dies; Fire-Keg pings each turn. Iron Golem 3 mana, no Resilient. No crossbows, no Bolt.

# count the cards the enemy plays each turn
_oc("e.hand=e.hand.filter(x=>x!==pl);log(e.nm+' plays '+d[0]+'.');",
    "e.hand=e.hand.filter(x=>x!==pl);e.cpt=(e.cpt||0)+1;log(e.nm+' plays '+d[0]+'.');")
# a stolen player spell that misbehaves for the enemy must not break its turn
_oc("}else{FX[pl.id](e,p,P.t);bury(e,pl)}", "}else{try{FX[pl.id](e,p,P.t)}catch(e3){}bury(e,pl)}")
# Fenrir's Brood offers its wolves eagerly (see fenOff/fenOk)
_oc("if(ns<2)for(const x of opts", "if(ns<(fenOff()?4:2))for(const x of opts")
_oc("const ok=tgtOk&&gn>=need&&S.length<=2&&",
    "const ok=fenOk(c)?(tgtOk&&gn>=need&&S.length<=(c.id=='fenr'?4:2)&&S.every(y=>c.id=='fenr'?(FOE[y.id]&&FOE[y.id].tag=='wolf'&&y.id!='fenr'):y.id=='pup')):tgtOk&&gn>=need&&S.length<=2&&")

_JSFR = r"""
/* ===== patch_foerework (2026-12-08): Fenrir's Brood, the Jotnar, Loki's Court ===== */
/* the Brood trades its Wolf Pups in eagerly: for Fenrir from its third turn (up to 4 wolves), and Pups for any other 3+ card */
const fenBrood=()=>!!(G&&G.e&&!G.boss&&G.e.bf.some(x=>x.id=='pgrow'));
function fenOff(){return fenBrood()&&G.turn>=3}
function fenOk(c){return !!(c&&fenBrood()&&(c.id=='fenr'?G.turn>=3:cost(c)>=3))}
/* --- Fenrir's Brood --- */
D.pup[3]=1;D.pup[4]=1;D.pup[6]='Pack.';if(FOE.pup)delete FOE.pup.die;
D.pgrow[6]='Ward. At the start of every other turn of yours, a Wolf Pup joins you.';
mtUp=function(s,o){const n=id=>s.bf.filter(x=>isId(x,id)).length;egUp(s,o);
 if(n('pgrow')&&(s.pgt=!s.pgt)){if(fRoom(s)){fSum(s,'pup',1);log('The Pack grows: a Wolf Pup joins the Brood.')}}
 if(o&&o.bf.some(x=>isId(x,'bland'))){const L=cr(s);L.forEach(x=>{x.dmg+=1});if(L.length){log('Scorched Earth: each of '+(s===G.p?'your':'their')+' army members takes 1 damage.');sweep()}}};
TRC.pgrow=s=>s.pgt?'Next Wolf Pup: in two turns.':'Next Wolf Pup: next turn.';
F('fenr',{c:5,a:5,h:5,f:'jb',tag:'wolf',t:'Pack. Bulldoze. Whenever an army member is offered, +1/+1 permanently. It can\'t attack before your sixth turn.',
 ai:(s,o,c)=>cr(s).length>=AM()?null:{s:40},
 up:(s,o,c)=>{if(G.turn<6)c.sick=1;else if(!c.free6){c.free6=1;log('Gleipnir snaps: Fenrir is loose.')}},etb:(s,o,c)=>{if(G.turn<6)c.sick=1}});
{const _o=offer;offer=function(s,c){const was=c&&isC(c);const r=_o.apply(this,arguments);if(was)for(const S of[G.p,G.e])if(S&&S.bf)for(const f of S.bf)if(f.id=='fenr'&&f!==c){f.pa++;f.pd++;log('Fenrir feeds on the offering: +1/+1.')}return r}}
{const _h=startHand;startHand=function(f){const r=_h.apply(this,arguments);try{if(!G.boss&&f&&f.mt=='pgrow'){fSum(G.e,'pup',2);log('The Brood gathers: two Wolf Pups.')}}catch(e){}return r}}
DK("Fenrir's Brood",{d:'pup:4,wolf:4,hati,skoll,fenr,maul',hint:'Wolf Pups gather every other turn; the Brood offers them to free Fenrir by the sixth turn'});
/* --- The Jotnar --- */
const fW3=s=>Math.min(3,s.winter||0);
const fD3=(s,n)=>{const w=fW3(s);s.winter=Math.min(3,(s.winter||0)+n);if(s.winter>w)log('Fimbulwinter deepens: winter '+s.winter+' of 3.')};
const fE3=(s,n)=>{if((s.winter||0)<=0)return;s.winter=Math.max(0,Math.min(3,s.winter)-n);log('The winter eases ('+s.winter+' of 3).')};
F('rwall',{t:'Ward. At the start of every other turn of yours, the winter deepens (at most 3).',up:s=>{s.wt=(s.wt||0)+1;if(s.wt%2==0)fD3(s,1)}});
TRC.rwall=s=>'Winter: '+fW3(s)+' of 3.';
F('ithrl',{c:1,a:1,h:4,f:'c',tag:'giant',t:'When it blocks, the attacker doesn\'t untap next turn.',
 blk:(s,o,c)=>{const cm=G.cmbLast;if(!cm)return;for(const[a,b]of Object.entries(cm.blk||{}))if(b==c.u){const A=o.bf.find(x=>x.u==a);if(A){fTap(A,1);log('The Frost Thrall freezes '+fNm(A)+'.')}}}});
F('rimew',{c:2,a:2,h:3,f:'c',tag:'giant',t:'While any Rime-Witch lives, opposing army members get -1/-0. When it enters, your opponent\'s weakest army member takes 1 damage for each winter. When it dies, the winter eases by 1.',
 oaura:(x,c)=>{const s=sideOf(c);return[s&&s.bf.find(y=>y.id=='rimew')===c?-1:0,0]},
 etb:(s,o)=>{const t=fLow(cr(o)),n=fW3(s);if(t&&n){t.dmg+=n;log('Rime-sorcery: '+fNm(t)+' takes '+n+'.')}},die:s=>fE3(s,1)});
F('hgnt',{c:2,a:2,h:4,f:'cz',tag:'giant',t:'Resilient. +1/+1 for each winter.',self:c=>{const n=fW3(sideOf(c)||{});return[n,n]}});
F('icesp',{c:2,t:'Deal 2 damage plus 1 for each winter to target army member.',ai:(s,o)=>fAiKill(o,2+fW3(s),2.5),fx:(s,o,t)=>{if(t)t.dmg+=2+fW3(s)}});
D.avlch=['Avalanche',1,'S',0,0,'','Deal 1 damage for each winter to target army member, then the winter eases by 1.','🏔️','U'];
LORE.avlch='When the long winter breaks, the mountains come down with it.';
F('avlch',{c:1,t:D.avlch[6],ai:(s,o)=>fW3(s)>=2?fAiKill(o,fW3(s),2.5):null,fx:(s,o,t)=>{const n=fW3(s);if(t&&n){t.dmg+=n;log('The Avalanche buries '+fNm(t)+' for '+n+'.')}fE3(s,1)}});
DK('The Jotnar',{d:'ithrl:3,rimew:4,hgnt:3,fgnt:2,icesp:1,avlch:2',hint:'The winter deepens every other turn and the giants grow in it; while a Rime-Witch lives your army is weakened'});
/* --- Loki's Court --- */
const lkN=s=>Math.max(0,(s.cpt||1)-1); /* other cards played this turn (the card itself is already counted) */
const lkCheap=(s,c)=>s.hand.some(x=>x!==c&&!['lwager','lokib','lokis'].includes(x.id)&&cost(x)<=s.mana&&(()=>{try{const P=planScore(x);return P&&P.s>0}catch(e){return false}})());
D.lrav[1]=1;
D.lsnare[1]=1;D.lcurse[1]=1;
F('lgale',{c:0,t:'Shuffle your graveyard into your deck, then draw two cards.',ai:s=>(s.lgT!==G.turn&&s.deck.length+s.gy.length)?{s:9}:null,
 fx:s=>{s.lgT=G.turn;s.deck.push(...s.gy.map(x=>mk(x.id)));s.gy=[];s.deck=sh(s.deck);draw(s,2);log('Wind of Mischief: '+(s===G.e?G.e.nm+' draws':'you draw')+' two.')}});
D.lwager=["Loki's Wager",0,'S',0,0,'','Gain 1 mana for each other card you\'ve played this turn.','🪙','M'];
LORE.lwager='Loki once wagered his own head, and kept it on a technicality.';
F('lwager',{c:0,t:D.lwager[6],
 ai:(s,o,c)=>{const n=s.cpt||0;if(!n||lkCheap(s,c))return null;const m=s.mana+n;
  if(s.hand.some(x=>x.id=='lokis'&&cost(x)>s.mana&&cost(x)<=m)&&cr(s).length<AM()-1&&tg(o).length)return{s:60};
  return s.hand.some(x=>x!==c&&x.id!='lwager'&&cost(x)>s.mana&&cost(x)<=m)?{s:30}:null},
 fx:s=>{const n=lkN(s);s.mana+=n;log("Loki's Wager: +"+n+' mana.')}});
F('lokib',{c:1,t:'Deal 1 damage to each tapped opposing army member for each other card you\'ve played this turn.',
 ai:(s,o,c)=>{const n=s.cpt||0;if(!n||lkCheap(s,c))return null;const T=cr(o).filter(x=>x.tap);if(!T.length)return null;let v=0;for(const t of T)v+=fHp(t)<=n?ev(t)+2:n*.6;return v>=2?{s:3+v}:null},
 fx:(s,o)=>{const n=lkN(s);if(!n)return;for(const t of cr(o).filter(x=>x.tap))t.dmg+=n;log('Barbed Words: each tapped opposing army member takes '+n+'.')}});
F('imp',{c:2,a:2,h:3,f:'',tag:'loki',t:'When it enters, take a random card from your opponent\'s hand. You can play it for 0 mana.',
 ai:(s,o,c)=>cr(s).length>=AM()?null:{s:ev(c)+(o.hand.length?4:1)},
 etb:(s,o)=>{if(!o.hand.length)return;const t=o.hand.splice(Math.random()*o.hand.length|0,1)[0];t.free=1;t.stolen=1;s.hand.push(t);log('A Sly Imp steals '+fNm(t)+' from '+(o===G.p?'your':'their')+' hand.')}});
D.skinw[3]=1;D.skinw[4]=1;
F('lokis',{c:5,a:4,h:5,f:'',tag:'loki',t:'When it enters, gain control of your opponent\'s strongest army member.',
 ai:(s,o,c)=>{if(cr(s).length>=AM())return null;if(cost(c)>s.mana)return{s:1};const t=fTop(tg(o));return t&&cr(s).length<AM()-1?{s:30+ev(t)}:{s:4}},
 etb:(s,o,c)=>{if(cr(s).length>=AM())return log('Loki has no room to take anyone.');const t=fTop(tg(o));if(!t)return;o.bf.splice(o.bf.indexOf(t),1);for(const x of o.bf)if(x.on==t.u)x.on=0;
  Object.assign(t,{sick:1,tap:0,def:0,att:0,sw:0,forced:0,on:0});s.bf.push(t);log('Loki, the Shapeshifter, takes '+fNm(t)+' for his own.')}});
D.ltax[6]='Ward. At the start of your turn, if your opponent played an army member last turn, gain 1 mana.';
ltx=function(){return 0};
{const _c=cast;cast=function(c,t){const u=c&&D[c.id]&&D[c.id][2]=='C';const r=_c.apply(this,arguments);try{if(u&&G&&G.p&&!G.p.hand.includes(c))G.p.ltA=1}catch(e){}return r}}
{const _u=upkeep;upkeep=function(s,o){try{if(G&&s===G.p)s.ltA=0;if(G&&s===G.e){s.cpt=0;if(s.bf.some(x=>x.id=='ltax')&&o&&o.ltA){s.mana=(s.mana||0)+1;log("Loki's Toll: you played an army member, so Loki gains 1 mana.")}}}catch(e){}return _u.apply(this,arguments)}}
/* stolen cards: Loki plays them for 0 */
{const _p=planScore;planScore=function(c){if(c&&c.stolen&&G&&G.e&&G.e.hand.includes(c)){const e=G.e,p=G.p,t=D[c.id][2];
  if(t=='C')return cr(e).length>=AM()?null:{s:ev(c)+3};if(t=='E'||t=='A')return e.bf.some(x=>x.id==c.id)?null:{s:5};
  if(!FX[c.id])return null;const code=TS[c.id];if(!code)return{s:4};const P=tg(p);let T=null;
  if(code=='x'||code=='xf')T=fTop(P);else if(code=='x3')T=fTop(P.filter(x=>D[x.id][1]<=3));else if(code=='pc')T=fTop(cr(e));else if(code=='d')T=fTop(P.filter(x=>x.dmg>0));else if(code=='ei')T=p.bf.find(x=>!isC(x)&&!has(x,'w'));
  return T?{s:4,t:T}:null}return _p.apply(this,arguments)}}
DK("Loki's Court",{d:'lrav,imp:2,skinw:2,lokis:2,lsnare:2,lcurse,lgale,lokib:2,lwager:2',hint:'Tricks and stolen cards; every card Loki plays fuels the next, until he takes your strongest army member'});
/* --- The Dwarven Forge (Ben, 2026-12-08): one champion in forged armor, plus bombs. Fewer troops, more cheap items; no Resilient --- */
D.ffire[6]='Ward. Whenever you play an item, your strongest army member gets +1/+1 permanently.';
ffGrow=function(e,pl){if(pl.id=='ffire'||D[pl.id][2]!='A'||!e.bf.some(x=>x.id=='ffire'))return;const t=best(cr(e));if(t){t.pa++;t.pd++;log('The Forge-Fire flares: '+D[t.id][0]+' gets +1/+1.')}};
F('dsmith',{c:2,a:1,h:3,f:'t',tag:'dwarf',t:'Forged. Your armor costs 1 less to equip.'});
F('golem',{c:1,a:1,h:4,f:'tz',tag:'dwarf',t:'Forged. Resilient. +1/+1 for each item you have.',self:c=>{const n=fItems(sideOf(c)||{bf:[]});return[n,n]},ai:s=>cr(s).some(x=>x.id=='golem')?{s:4}:{s:50}});
/* the Golem is the champion: a cheap one is always in the Forge's opening hand, and armor waits for it */
const fGolemWait=s=>!cr(s).some(x=>x.id=='golem')&&s.hand.some(x=>x.id=='golem');
{const _h=startHand;startHand=function(f){const r=_h.apply(this,arguments);try{const e=G.e;if(!G.boss&&f&&f.mt=='ffire'&&!e.hand.some(x=>x.id=='golem')){const i=e.deck.findIndex(x=>x.id=='golem');const j=e.hand.findIndex(x=>x.id!=f.mt);if(i>=0&&j>=0){const g=e.deck[i];e.deck[i]=e.hand[j];e.hand[j]=g}}}catch(x){}return r}}
D.dbomb=['Dwarf Bomber',2,'C',1,2,'t','Forged. When it dies, it explodes: each opposing army member takes 1 damage.','💣','A',1];
LORE.dbomb='The forge burns hot enough to split stone, and some of the smiths carry it with them.';
F('dbomb',{c:2,a:1,h:2,f:'t',tag:'dwarf',t:D.dbomb[6],die:(s,o)=>{const L=cr(o);L.forEach(x=>{x.dmg+=1});if(L.length)log('A Dwarf Bomber explodes: each of '+(o===G.p?'your':'their')+' army members takes 1.')}});
const fArm=(id,nm,c,eq,p,h,k,tx,ic,lore)=>{D[id]=[nm,c,'A',0,0,'','Armor (equip ◆'+eq+'). '+tx,ic,'A'];AMU[id]={eq,p,h,k,forge:1};LORE[id]=lore;
 F(id,{c,t:D[id][6],ai:s=>{const g=s.hand.find(x=>x.id=='golem');if(g&&fGolemWait(s)&&cost(g)<=s.mana)return{s:1};return cr(s).length?{s:7}:{s:2}}})};
fArm('dshld','Dwarf-Forged Shield',1,1,1,2,'','The wearer gets +1/+2.','🛡️','A shield hammered from a single sheet, without a seam.');
fArm('dhelm','Dwarven Helm',1,1,1,1,'','The wearer gets +1/+1.','⛑️','Eitri\'s helms fit any head, and remember it.');
fArm('dmjol','Mjölnir, the Short-Handled',2,1,2,0,'b','The wearer gets +2/+0 and Bulldoze.','🔨','A fly stung Brokk at the bellows, so the handle came out short. It still never misses.');
D.dkeg=['Fire-Keg',1,'A',0,0,'','At the start of your turn, the opposing army member with the least health takes 1 damage.','🛢️','A'];
LORE.dkeg='Dwarven fire, sealed in oak, and opened at the worst possible moment.';
F('dkeg',{c:1,t:D.dkeg[6],ai:()=>({s:6}),up:(s,o)=>{const t=cr(o).slice().sort((a,b)=>fHp(a)-fHp(b))[0];if(t){t.dmg+=1;log('The Fire-Keg bursts on '+fNm(t)+'.')}}});
D.drpn[1]=3;
/* the Forge equips its armor on its strongest army member (at the start of its turn, and with mana left over) */
{const _w=thEnemyWear;thEnemyWear=function(e,early){let n=0;try{n=_w.apply(this,arguments)||0}catch(x){}
 try{const sm=e.bf.filter(x=>x.id=='dsmith').length;if(fGolemWait(e))return n;for(const a of e.bf.filter(x=>AMU[x.id]&&AMU[x.id].forge&&!x.on)){const q=Math.max(0,AMU[a.id].eq-sm);if(e.mana<q)break;
  const L=cr(e);if(!L.length)break;const t=L.find(x=>x.id=='golem')||L.slice().sort((x,y)=>ev(y)-ev(x))[0];e.mana-=q;thWear(a,t,e,true);n++}}catch(x){}return n}}
DK('The Dwarven Forge',{d:'dmin:2,dsmith:2,dbomb:2,brokk,golem:2,dshld:2,dhelm:2,dmjol,dkeg,drpn',hint:'They forge armor for one champion and carry fire-kegs; every item they play makes their strongest stronger'});

/* --- Muspelheim (Ben, 2026-12-08): everything burns. Their fire burns out (Burnout), your army smoulders (Scorched Earth); outlast each other --- */
GLX.push([/\bburnout\b/i,'Burnout','at the end of its controller\'s turn, it takes 1 damage.']);
const fBurn=(s,o,c)=>{c.dmg+=1;log(fNm(c)+' burns down by 1.')};
D.bland[6]='Ward. At the start of each of your opponent\'s turns, each of their army members takes 1 damage.';
F('ember',{c:1,a:2,h:1,f:'h',tag:'fire',t:'When it dies, the opposing player takes 1 damage.',die:(s,o)=>fHurt(o,1)});
F('fraid',{c:2,a:3,h:2,f:'hu',tag:'fire',t:'Burnout. When it deals combat damage to a player, one of their items burns (destroyed).',end:fBurn,
 hit:(s,o)=>{const t=fRnd(o.bf.filter(x=>!isC(x)&&!has(x,'w')));if(t){o.bf.splice(o.bf.indexOf(t),1);bury(o,t);try{amFall()}catch(e){}log('The Flame Raider burns '+fNm(t)+'.')}}});
F('lava',{c:2,a:2,h:3,f:'ru',tag:'fire',t:'Burnout.',end:fBurn});
F('mgnt',{c:3,a:4,h:4,f:'ru',tag:'fire',t:'Burnout.',end:fBurn});
F('surtr',{c:4,a:5,h:5,f:'hu',tag:'fire',t:'At the start of your turn, each opposing army member with 1 health or less dies.',
 up:(s,o)=>{const L=cr(o).filter(x=>fHp(x)<=1);if(L.length){L.forEach(fDestroy);log('Surtr\'s sword falls on the weakened.');sweep()}}});
F('fbolt',{c:2,t:'Deal 1 damage to each army member, yours included.',
 ai:(s,o)=>{let v=0;for(const x of cr(o))v+=fHp(x)<=1?ev(x)+2:.5;for(const x of cr(s))v-=fHp(x)<=1?ev(x)+1:(has(x,'u')&&!x.dmg?-1:.3);return v>=3?{s:v}:null},
 fx:(s,o)=>{for(const x of [...cr(s),...cr(o)])x.dmg+=1;log('Searing Bolt: every army member takes 1 damage.')}});
DK('Muspelheim',{d:'ember:3,fraid:3,lava:2,mgnt:2,surtr,fbolt:2,mspear',hint:'Their fire burns itself out, but your army smoulders too: outlast them'});
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSFR + out[i:]
