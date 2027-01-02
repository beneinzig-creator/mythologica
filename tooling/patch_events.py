# patch_events (Ben, 2026-12-26): special spots. Every map draws EVK of them from the pool EV, a different mix each time.
# evDeal gives every stop of the map its kind, ring by ring. No art yet: the events borrow an existing
# stop's model on the 3D map and wear a name tag. Function only. Test: ut85_events.js. Runs after patch_bigmap.
def _ev(a,b):
    global out
    assert out.count(a)==1,(out.count(a),a[:80]);out=out.replace(a,b)
# the whole deal (which kind of stop lies where) is evDeal, below; genWeb itself only lays out the spots and the roads
_i=out.index("const ids=sh(N.slice(1).map(n=>n.id)),ops=[]");_j=out.index("return{nodes:N,edges:E}}\nthrow new Error('web gen failed')",_i)
assert _j-_i<900,_j-_i
out=out[:_i]+"return evDeal({nodes:N,edges:E})}"+out[_j+len("return{nodes:N,edges:E}}"):]
_ev("<span class=\"tipx${top?' dn':''}\">${nodeTip(n)}</span></button>`});","${evTag(n)}<span class=\"tipx${top?' dn':''}\">${nodeTip(n)}</span></button>`});")
_ev("G.bs=sh(((G.a3?A3:CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]).slice()).slice(0,2);G.phase='bossp'","G.bs=evGuards().slice();G.phase='bossp'")
# Ben, Dec 26: one boss waits at the end of an act, not a choice of two; the Oracle names it and can change it, without saying to whom
for _a,_b in (("${G.a3?'Two generals answer':'Two guardians answer'}","${B.length>1?(G.a3?'Two generals answer':'Two guardians answer'):(G.a3?'A general answers':'A guardian answers')}"),
    ("Choose which one to face.</div>","${B.length>1?'Choose which one to face.':'There is no other way through.'}</div>")):
    assert out.count(_a)>=1,_a;out=out.replace(_a,_b)
_ev('<div class="seam"></div><div class="vs">OR</div>','${B.length>1?\'<div class="seam"></div><div class="vs">OR</div>\':\'\'}')
_ev('innerHTML=`<div class="bsx">${B.map(','innerHTML=`<div class="bsx${B.length>1?\'\':\' one\'}">${B.map(')
# the found cards' hooks in the base rules
_ev("const c=s.deck.pop();s.hand.push(c);try{flyIn(c,s)}catch(e){}}};","const c=s.deck.pop();s.hand.push(c);const c1=evHand(s,c);evDrawn(s,c1);try{flyIn(c1,s)}catch(e){}}};")
_ev("const i=s.bf.indexOf(t);if(i<0)return;s.bf.splice(i,1);bury(s,t);log(D[t.id][0]+' is destroyed.')};","if(!s.bf.includes(t)||evNoKill(s,t))return;s.bf.splice(s.bf.indexOf(t),1);bury(s,t);log(D[t.id][0]+' is destroyed.')};")
_ev("if(c.tap)return msg(D[c.id][0]+' is tapped.');if(!['main','blockP','dmgP'].includes(G.phase))return;const A=TAPA[c.id];","if(TAPA[c.id].no&&TAPA[c.id].no(c))return msg(TAPA[c.id].no(c));if(c.tap)return msg(D[c.id][0]+' is tapped.');if(!['main','blockP','dmgP'].includes(G.phase))return;const A=TAPA[c.id];")
_ev("c.tap=1;A.fn(p);chk();","c.tap=1;A.fn(p,c);chk();")
_ev("const cost=c=>{const b=D[c.id][1];if(c.free)return 0;","const cost=c=>{const b=D[c.id][1];if(c.free||(c.rec&&c.rec.bl))return 0;")
_ev("const lcost=c=>LC[c.id]||0;","const lcost=c=>(LC[c.id]||0)+(c.rec&&c.rec.bl?2:0);")
_ev("return msg('Carve '+lcost(c)+': you cannot spare that much life.')","return msg((LC[c.id]?'Carve '+lcost(c):'It costs '+lcost(c)+' life')+': you cannot spare that much life.')")
_ev("${cc||(d[2]!='E'&&d[1]===0)?`","${c.rec&&c.rec.bl?'<i class=\"blc\">2</i>':cc||d[2]!='E'||d[1]>0?`")
_a="+(c.dis&&!WDIS.includes(c.id)?' Disintegrate.':'')+(isC(c)?'':amTxt(c));";_ev(_a,"+(c.rec&&c.rec.bl?' Blood Pact: costs 2 life instead of mana.':'')"+_a)
_ev("log('Senet with the Moon: you take an extra turn.')","log((G.p.xtL?'The Last Chapter':'Senet with the Moon')+': you take an extra turn.');G.p.xtL=0")
_ev("if(isId(x.c,'sigur')){","if(isId(x.c,'dhung')&&x.s.bf.includes(x.c)){const n=x.f.filter(y=>!x.o.bf.includes(y)&&isC(y)).length;if(n)hgFeed(x.s,x.c,n)}\n  if(isId(x.c,'sigur')){")
_JSEV=r"""
/* ===== patch_events: special spots drawn from a pool ===== */
/* ring: where it mostly lies, 1 = inner, 2 = middle, 3 = outer (the odds: RGW) */
var HOSTON=0;/* Ben, Dec 28: off the map until the Phaeacian mini-games exist; 1 brings the placeholder back */
/* p: the chance to be on a map (Ben, Dec 30): .72 common, .57 uncommon, .3 rare, .15 very rare. Those add up to 8 a map now that there are 18 events. Each act rolls anew, see evMix. The Occultist's is OCP */
const EV={host:{n:'Friendly hosts',ring:2,p:.57,ok:()=>!!HOSTON},oracle:{n:'Oracle',ring:1,p:.72},cache:{n:'Buried treasure',ring:3,p:.3},grave:{n:"Cursed hero's gravesite",ring:3,p:.57},den:{n:"Gambler's den",ring:2,p:.72},fount:{n:'Fountain of youth',ring:3,p:.57},library:{n:'Forgotten library',ring:2,p:.3},occult:{n:'Occultist',ring:3},captive:{n:'Prisoner',ring:2,p:.72}};
var EVK=8; /* how many a map gets (Ben, Dec 30). With 0 (sims) their spots are regular fights */
Object.assign(LOCN,{host:['🍇','Friendly hosts'],oracle:['🕯️','Oracle'],cache:['🗝️','Buried treasure'],grave:['⚰️',"Cursed hero's gravesite"],den:['🎲',"Gambler's den"],fount:['⛲','Fountain of youth'],library:['📚','Forgotten library'],occult:['🕯️','Occultist'],captive:['⛓️','Prisoner']});try{SAFE.push('evt')}catch(e){}
const EVR={
 host:{ody:['The Phaeacians','King Alcinous seats every stranger at his table before asking a name.'],odin:["Ægir's Hall",'The sea-giant brews ale for the gods, and tonight there is a place on the bench for you.'],wukong:['Gao Village','Old Squire Gao has not forgotten who rid his house of a demon son-in-law.'],thoth:['House of the Feast','The doors stand open for the festival. No one asks who you are.'],act3:['The Tents of Mamre','Here a stranger is fed first and questioned later, for some have hosted angels unawares.']},
 oracle:{ody:['The Oracle of Delphi','The Pythia breathes the smoke and speaks. Her words are true, though seldom kind.'],odin:["The Seeress's Mound",'Odin himself woke a dead seeress to learn how it all ends.'],wukong:['The Fortune-Teller of Changan','Yuan Shoucheng once told the Dragon King the hour of the rain, to the drop.'],thoth:['The Oracle of Siwa','Far out in the sand, the god Amun answers kings with a nod.'],act3:['The Medium of Endor','She called a prophet up from his grave for a frightened king. She can look ahead for you.']},
 cache:{ody:['The Cave of the Nymphs','Someone hid their gifts here behind a great stone, and never came back.'],odin:["Andvari's Hoard",'Gold under the waterfall, taken from a dwarf who was in no mood to give it.'],wukong:["The Dragon King's Vault",'The Eastern Sea keeps its old weapons here, and has lost count of them.'],thoth:['The Sealed Chamber','The seal on the door is whole. No robber has ever come this far.'],act3:['The Hidden Vessels','The treasures of the Temple were carried off and buried, and the place was forgotten.']},
 fount:{ody:['The Spring of Kanathos','Hera bathes here once a year and walks out young.'],odin:["Idunn's Spring",'It rises among the roots of her apple trees. The gods come here when they feel old.'],wukong:['The Jade Pool','The Queen Mother of the West keeps this water for her guests. You were not invited.'],thoth:['The Pool of the Phoenix','The sun washes here every morning before it rises, and is never a day older.'],act3:['The Pool of Bethesda','An angel stirs the water, and whoever steps in first is made whole.']},
 library:{ody:['The House of the Muses','Every song was written down here once. No one has come back for the scrolls.'],odin:["Sága's Hall",'Under cold waves the goddess drinks with Odin each day and forgets nothing. Tonight she is away.'],wukong:['The Scripture Pavilion','Some of these scrolls are blank. The monks swear those are the best ones.'],thoth:['The Flooded Archive','The river took the lower shelves. The upper ones are still dry, for now.'],act3:['The Sealed Scrolls','They were shut up until the time of the end. It is close enough.']},
 occult:{ody:['The Telchine','He forged for the gods until they drowned his people. He works in flesh now.'],odin:['The Hamstrung Smith','A king cut his sinews to keep his smith. He has been collecting ever since.'],wukong:['The White Deer Spirit','He sold a king a long life. The price was written very small.'],thoth:['The Keeper of Heka','He knows the words that bind, and what they are paid in.'],act3:['The Witch of Endor','She calls up what should sleep. A king came to her once, in disguise.']},
 captive:{ody:['The Pirate Cage','The raiders sailed without him. He swears he is no thief. They all swear that.'],odin:['The Bound Stranger','Someone took care with these knots. Whoever it was did not want him to walk away.'],wukong:['The Prisoner Under the Rock','You lay five hundred years under a mountain. Someone else is still under this one.'],thoth:['The Quarry Cell','His name has been scratched off the wall, so no one can say what he did.'],act3:['The Inner Prison','The doors shook open once, and he did not run. Perhaps he should have.']},
 grave:{ody:['The Grave of Ajax','He died angry, and his armour lies with him.'],odin:["A Warrior's Barrow",'The dead man still sits upright in the dark, his hand on his sword.'],wukong:['The Lost Pilgrim','Nine pilgrims came this way before you. This one still holds what he carried.'],thoth:['The Forgotten General','Even the curse carved over the door has begun to fade. Only begun.'],act3:['The Grave of a Giant','One of the mighty men of old lies here, with his weapons under his head.']},
 den:{ody:["Palamedes' Dice",'The man who invented dice taught them to the whole army. The army has been poorer since.'],odin:['The Dice of Hising','Two kings once threw dice for this island. The board is still out.'],wukong:["The Immortals' Wager",'Three smiling Taoists will bet on anything, and with anyone.'],thoth:["Khonsu's Game",'Thoth once won five days from the moon at this table.'],act3:['The Casting of Lots','The lot is cast into the lap, and no one here says who decides it.']}};
function evInfo(t){return EVR[t][mkRlm()]||EVR[t].ody}
const EVCU='gcurse';
D[EVCU]=['Grave Curse',2,'S',0,0,'','You lose 2 life. Draw a card.','⚰️','N'];FX[EVCU]=s=>{s.life-=2;draw(s,1)};
/* ===== found cards and curses (Ben, Dec 26-27): only buried treasure and the Cursed Hero's Gravesite give them, to any hero. None is in a draft or a market ===== */
const EVX=['bspell','bmap','bjar','bcrown','bknife','bshield','bcoins','bidol','bchest','bcloak','banchor','bsailor','bbottle','bharp','bbell'],EVG=['gsword','gmask','gshade','glast','garmor','ghorse','grise','gpyre','grobd','goath'];
/* these always bring a curse that never leaves the deck */
const EVTOP=['glast','garmor','grobd','goath'];
/* EVSOFT can be removed like any card; EVHARD never leave the deck */
const EVSOFT=['gcurse','gweight','gwhisp','gbones'],EVHARD=['gdebt','ggrudge'];
Object.assign(D,{
bspell:['Waterlogged Spellbook',1,'S',0,0,'','Draw 2 cards. They cost 1 less this turn.','📖','N'],
bmap:['Torn Map',0,'S',0,0,'','Look at the top 3 cards of your deck. Put one into your hand.','🗺️','N'],
bjar:['Sealed Jar',1,'S',0,0,'','Gain 2 mana.','🏺','N'],
bcrown:['Rusted Crown',1,'A',0,0,'',"Equip ◆1: the army member wearing it gets +2/+2 and gains Ward.",'👑','N'],
bknife:["Diver's Knife",0,'A',0,0,'','Equip ◆0: the army member wearing it gets +2/+0.','🔪','N'],
bshield:['Barnacled Shield',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +0/+5.','🛡️','N'],
bcoins:['Bag of Old Coins',1,'A',0,0,'','Starts with 3 counters. Tap: remove a counter to gain 1 mana.','💰','N'],
gsword:["The Hero's Broken Sword",1,'A',0,0,'','Equip ◆1: the army member wearing it gets +4/+1 and Bulldoze.','🗡️','N'],
gmask:['Burial Mask',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +2/+2. The first time it would die each fight, it is fully healed instead.','🎭','N'],
gshade:["Hero's Shade",2,'C',5,5,'n','','👤','N',2],
glast:['Last Stand',1,'S',0,0,'','Return your strongest army member from the graveyard to the battlefield with Charge.','⚔️','N'],
bidol:['Sunken Idol',1,'E',0,0,'','The first card you play each turn costs 1 less.','🗿','N'],
bchest:['Locked Chest',0,'A',0,0,'','At the start of your turn, put a counter on this. At 2 counters, it opens: draw 3 cards.','🧰','N'],
bcloak:['Feathered Cloak',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +3/+1 and Flying.','🪶','N'],
banchor:['Anchor Chain',1,'S',0,0,'',"Tap target opposing army member. It doesn't untap on its next 2 turns.",'⚓','N'],
bsailor:['Giant Eel',2,'C',1,5,'v','','🐍','N',1],
bbottle:['Message in a Bottle',0,'I',0,0,'','Draw a card. At the start of your next turn, draw an extra card.','🍾','N'],
bharp:['Old Harpoon',1,'S',0,0,'','Deal 4 damage to target opposing army member.','🔱','N'],
bbell:["Ship's Bell",1,'E',0,0,'','The first army member you play each turn has Charge.','🔔','N'],
garmor:["The Hero's Armor",1,'A',0,0,'','Equip ◆0: the army member wearing it gets +3/+3.','🦺','N'],
ghorse:["The Hero's Horse",2,'C',4,3,'h','When it dies, return it to your hand.','🐎','N',1],
grise:['The Dead Rise',2,'S',0,0,'','Create a 2/2 Skeleton for each army member in your graveyard (up to 3).','☠️','N'],
gpyre:['Funeral Pyre',2,'S',0,0,'','Deal 3 damage to each opposing army member.','🔥','N'],
grobd:['Robbing the Dead',0,'S',0,0,'','Draw 3 cards. Lose 3 life.','⛏️','N'],
goath:['Final Oath',1,'I',0,0,'',"Your army members can't die this turn. They stay with 1 health instead.",'🤝','N'],
gweight:['Dead Weight',3,'S',0,0,'','Does nothing.','🪨','N'],
gwhisp:['Whispers',1,'S',0,0,'','Discard a random card. Draw a card.','👂','N'],
gbones:['Restless Bones',1,'S',0,0,'','Your opponent gets a 2/2 Skeleton.','🦴','N'],
gdebt:['Blood Debt',0,'S',0,0,'',"When you draw this, lose 1 life. It can't be removed from your deck.",'🩸','N'],
ggrudge:["The Hero's Grudge",9,'S',0,0,'',"It can't be played. While it is in your hand, your other cards cost 1 more. It can't be removed from your deck.",'😠','N'],
gskel:['Skeleton',0,'C',2,2,'','','💀','N',1]});
TOKE.push('gskel');
Object.assign(AMU,{bcrown:{eq:1,p:2,h:2,k:'w'},bknife:{eq:0,p:2},bshield:{eq:1,h:5},gsword:{eq:1,p:4,h:1,k:'b'},gmask:{eq:1,p:2,h:2},bcloak:{eq:1,p:3,h:1,k:'f'},garmor:{eq:0,p:3,h:3}});
Object.assign(RAR,{bspell:'U',bmap:'U',bjar:'U',bknife:'U',bshield:'U',bcoins:'U',bcrown:'R',gsword:'R',gmask:'R',gshade:'R',glast:'R',bidol:'R',bchest:'U',bcloak:'U',banchor:'U',bsailor:'U',bbottle:'U',bharp:'U',bbell:'R',garmor:'R',ghorse:'R',grise:'R',gpyre:'R',grobd:'R',goath:'R'});TS.banchor=TS.bharp='x';
[...EVX,...EVG].forEach(k=>LORE[k]=D[k][2]=='A'?'Item':'SI'.includes(D[k][2])?'Spell':D[k][2]=='E'?'Modifier':k=='ghorse'?'Steed':k=='bsailor'?'Sea beast':'Shade');[...EVSOFT,...EVHARD].forEach(k=>LORE[k]='Curse');LORE.gskel='Token';
/* the library's own spells; the occultist's demons */
const EVL=['lknow','lburn','lnames','lsil','lword','llast'],EVD=['ddemon','dfam','dhung','dcred','dname','dgrin'];
Object.assign(D,{
lknow:['Forbidden Knowledge',1,'S',0,0,'','Put any card from your deck into your hand.','👁️','N'],
lburn:['Burn the Shelves',2,'S',0,0,'','Discard your hand. Draw 5 cards.','🔥','N'],
lnames:['Names of the Dead',1,'S',0,0,'','Return 2 cards of your choice from your graveyard to your hand.','📜','N'],
lsil:['Silence',1,'S',0,0,'','Target opposing army member loses all its abilities. Draw a card.','🤫','N'],
lword:['The Wordless Page',0,'S',0,0,'',"When it comes into your hand, it becomes a random Legendary from your hero's cards and costs 1 less.",'📄','N'],
llast:['The Last Chapter',3,'S',0,0,'','Take another turn after this one. Works once each fight.','🔚','N'],
ddemon:['Bound Demon',2,'C',7,7,'','At the start of your turn, lose 1 life.','👹','N',2],
dfam:['Blood Familiar',1,'C',1,3,'','Tap: your opponent loses 1 life, and you draw a card.','🦇','N',1],
dcred:['The Creditor',2,'C',5,5,'G','Wellspring. When it dies, you start your next turn with 2 less mana.','🪙','N',1],
dname:['The Nameless Thing',3,'C',8,8,'f',"Flying. When it enters, destroy another army member you control. If you can't, lose 4 life.",'👁️','N',3],
dgrin:['The Wide Smile',3,'C',4,5,'','When it enters, it swallows target opposing army member, which is gone for the rest of the fight.','👁️','N',2],
dhung:['The Hungry One',1,'C',2,3,'h','Each time it destroys an army member in combat, it gets +2/+1 for the rest of the journey.','👄','N',1]});
Object.assign(RAR,{lknow:'R',lburn:'R',lnames:'R',lsil:'R',lword:'R',llast:'L',ddemon:'R',dfam:'R',dhung:'R',dcred:'R',dname:'R',dgrin:'R'});TS.lsil='x';
EVL.forEach(k=>LORE[k]='Spell');EVD.forEach(k=>LORE[k]='Demon');
const evBound=r=>!!r&&EVHARD.includes(r.id);
function evWorn(s,c,id){return s&&s.bf?s.bf.find(a=>a.on===c.u&&isId(a,id)):null}
/* stays at 1 health, or (full) is fully healed, whatever it was that would have killed it */
function evKeep1(c,full){c.vn=0;if(th(c)<=0)c.pd+=1-th(c);c.dmg=full?0:Math.max(0,th(c)-1)}
function evSpare(s,c){if(s.oathT&&s.oathT===hfTk()){log('The Final Oath holds: '+D[c.id][0]+' stays standing.');return 3}
 const m=evWorn(s,c,'gmask');if(m&&!m.mu){m.mu=1;log('The Burial Mask takes the blow: '+D[c.id][0]+' is whole again.');return 1}return 0}
{const _s=scarabSave;scarabSave=function(s,c){const k=evSpare(s,c);if(k){evKeep1(c,k==1);return true}return _s.apply(this,arguments)}}
/* outright destruction (called from destroyIt) */
function evNoKill(s,c){if(!isC(c))return 0;const k=evSpare(s,c);if(k)evKeep1(c,k==1);return k}
Object.assign(TAPA,{bcoins:{no:c=>(c.n3||0)>=3?'The bag is empty.':'',fn:(p,c)=>{c.n3=(c.n3||0)+1;p.mana+=1;log('An old coin: +1 mana'+(c.n3>=3?'. The bag is empty.':'.'))}}});
/* a card arrives in the hand: the Wordless Page turns into something else */
function evHand(s,c){if(c.id!='lword'||s!==G.p)return c;const id=mkLegOf();if(!id)return c;const n=mk(id);n.disc=1;s.hand.splice(s.hand.indexOf(c),1,n);log('The Wordless Page fills with ink: '+D[id][0]+'.');return n}
function evTop(s,c){if(s.deck.includes(c)){s.deck.splice(s.deck.indexOf(c),1);s.hand.push(c)}else{s.gy.splice(s.gy.indexOf(c),1);c=mk(c.id,c.rec);s.hand.push(c)}c=evHand(s,c);try{flyIn(c,s)}catch(e){}}
/* the player picks n cards from a list: the top of the deck (map), all of it (know), or the graveyard (names) */
function evOpen(s,w,L,n){if(!L.length)return;if(s!==G.p||L.length<=n)return L.slice(0,n).forEach(c=>evTop(s,c));if(G.tpk){G.tpm=(G.tpm||0)+1;return}G.tpw=w;G.tpn=n;G.tpk=L.map(c=>c.u)}
const TPF={map:'bmap',know:'lknow',names:'lnames'},evZone=()=>G.tpw=='names'?G.p.gy:G.p.deck;
function evPick(j){const c=evZone().find(x=>x.u==G.tpk[j]);if(!c)return;evTop(G.p,c);G.tpn--;G.tpk=G.tpn>0?G.tpk.filter(u=>u!=c.u):0;if(!G.tpk&&G.tpm){G.tpm--;FX[TPF[G.tpw]](G.p,G.e)}sweep();render()}
Object.assign(FX,{
bspell:s=>{const h=s.hand.slice();draw(s,2);s.hand.forEach(c=>{if(!h.includes(c))c.tl=G.turn})},
bmap:s=>evOpen(s,'map',s.deck.slice(-3).reverse(),1),
lknow:s=>evOpen(s,'know',s.deck.slice().sort(rsort),1),
lnames:s=>evOpen(s,'names',s.gy.slice().sort(rsort),2),
lburn:s=>{s.hand.splice(0).forEach(c=>bury(s,c));draw(s,5)},
lsil:(s,o,t)=>{if(t){const was=D[t.id][0];if(thErase(t,s)){D[t.id][0]='Silenced '+was.split(',')[0];D[t.id][6]=''}}draw(s,1)},
lword:()=>{},llast:s=>{s.xt=1;s.xtL=1;s.xlU=1},
bjar:s=>{s.mana+=2},
glast:s=>{const L=s.gy.filter(x=>isC(x)&&!TOKE.includes(x.id));if(!L.length||cr(s).length>=AM())return;const c=L.sort((a,b)=>(b.a+b.pa+b.d+b.pd)-(a.a+a.pa+a.d+a.pd)||(b.a+b.pa)-(a.a+a.pa))[0];s.gy.splice(s.gy.indexOf(c),1);if(!c.f.includes('h'))c.f+='h';enter(s,c);c.sick=0;log(D[c.id][0]+' stands up once more.')},
banchor:(s,o,t)=>{if(t){t.tap=1;t.frz=Math.max(t.frz||0,2)}},
bharp:(s,o,t)=>{if(t)t.dmg+=4},
bbottle:s=>{draw(s,1);s.btl=(s.btl||0)+1},
grise:s=>{const n=Math.min(3,s.gy.filter(isC).length,AM()-cr(s).length);for(let i=0;i<n;i++)enter(s,mk('gskel'))},
gpyre:(s,o)=>cr(o).forEach(c=>{c.dmg+=3}),
grobd:s=>{draw(s,3);s.life-=3},
goath:s=>{s.oathT=hfTk()},
gweight:()=>{},ggrudge:()=>{},gdebt:()=>{},
gwhisp:s=>{if(s.hand.length){const c=mkAny(s.hand);s.hand=s.hand.filter(x=>x!==c);bury(s,c);log((s===G.p?'You discard ':'They discard ')+D[c.id][0]+'.')}draw(s,1)},
gbones:s=>{const o=oppOf(s);if(cr(o).length<AM())enter(o,mk('gskel'))}});
DEATH.ghorse={p:0,fn:(s,o,c)=>{const i=s.gy.indexOf(c);if(i<0)return;s.gy.splice(i,1);s.hand.push(mk(c.id,c.rec));log("The Hero's Horse finds its way back to "+(s===G.p?'your':'their')+' hand.')}};
/* the chest counts its owner's turns */
{const _u=upkeep;upkeep=function(s){const r=_u.apply(this,arguments);try{const dn=s.bf.filter(x=>isId(x,'ddemon')).length;if(dn){s.life-=dn;log('The Bound Demon takes its due: '+dn+' life.')}for(const c of s.bf.filter(x=>x.id=='bchest')){c.n3=(c.n3||0)+1;if(c.n3>=2){s.bf.splice(s.bf.indexOf(c),1);bury(s,c);log('The Locked Chest opens: 3 cards.');draw(s,3)}}if(s.btl){const n=s.btl;s.btl=0;log('The message in the bottle: '+(n>1?n+' extra cards':'an extra card')+'.');draw(s,n)}}catch(e){}return r}}
{const _c=cast;cast=function(c){const p=G.p,inH=p&&p.hand.includes(c),k=inH?hfTk():0;
 /* the Ship's Bell: the first army member played each turn */
 const f0=c.f,ch1=inH&&isC(c)&&p.belT!==k,bl=ch1&&!f0.includes('h')&&p.bf.some(x=>isId(x,'bbell'));if(bl)c.f+='h';
 const r=_c.apply(this,arguments);if(inH){if(p.hand.includes(c)){if(bl)c.f=f0}else{p.evT=k;if(ch1)p.belT=k}}return r}}
/* the bag and the chest show their counters as a pile of coins (trStack, patch_counterstacks), in play only; none left, no pile */
const EVCT={bcoins:c=>3-(c.n3||0),bchest:c=>c.n3||0},EVCX={bcoins:'Coins left in the bag',bchest:'It opens at 2'};
{const _cd=card;card=function(c){let h=_cd.apply(this,arguments);try{if(c&&EVCT[c.id]&&typeof h=='string'&&sideOf(c)){const n=EVCT[c.id](c),i=h.indexOf('<div class="ar'),j=i<0?-1:h.indexOf('>',i);if(n>0&&j>0)h=h.slice(0,j+1)+trStack({k:'hoard',v:n,m:0,t:EVCX[c.id]+'.'})+h.slice(j+1)}}catch(e){}return h}}
function evDrawn(s,c){if(c&&c.id=='gdebt'){s.life-=1;log('Blood Debt: '+(s===G.p?'you lose':'they lose')+' 1 life.')}}
{const _e=ecx;ecx=function(c){let r=_e.apply(this,arguments);try{const p=G.p;if(p&&p.hand&&p.hand.includes(c)){if(c.tl&&c.tl===G.turn)r-=1;if(p.evT!==hfTk())r-=p.bf.filter(x=>x.id=='bidol').length;if(c.id!='ggrudge')r+=p.hand.filter(x=>x.id=='ggrudge').length}}catch(e){}return r}}
/* the Torn Map asks before anything else may happen */
/* playing the map can itself draw a card (Momentum): what is offered is always the top of the deck as it is now */
function evAsks(){if(!G||!G.tpk||!['main','blockP','dmgP','enemy'].includes(G.phase))return false;const d=evZone();
 if(!G.tpk.every(u=>d.some(c=>c.u==u)))G.tpk=G.tpw=='map'?d.slice(-3).reverse().map(c=>c.u):G.tpk.filter(u=>d.some(c=>c.u==u));if(!G.tpk.length){G.tpk=0;return false}return true}
{const _f=fight;fight=function(){if(G){G.tpk=G.tpm=0;if(G.p)G.p.evT=G.p.belT=G.p.btl=G.p.oathT=G.p.xt=G.p.xtL=G.p.xlU=0}return _f.apply(this,arguments)}}
{const _h=hd0;hd0=function(z){if(evAsks())return;const m=/^h:(.+)$/.exec(z||'');if(m&&G.p&&G.phase=='main'){const c=G.p.hand.find(x=>x.u==m[1]);if(c&&c.id=='ggrudge'&&!G.mode&&!G.pend&&!G.hq)return msg("The Hero's Grudge can't be played.");if(c&&c.id=='glast'){if(!G.p.gy.some(x=>isC(x)&&!TOKE.includes(x.id)))return msg('No army member lies in your graveyard.');if(cr(G.p).length>=AM())return msg('Your army is full.')}if(c&&c.id=='llast'&&G.p.xlU)return msg('The Last Chapter works once each fight.');if(c&&c.id=='lnames'&&!G.p.gy.length)return msg('Your graveyard is empty.');if(c&&c.id=='grise'){if(!G.p.gy.some(isC))return msg('No army member lies in your graveyard.');if(cr(G.p).length>=AM())return msg('Your army is full.')}}return _h.apply(this,arguments)}}
function evMapHtml(){return `<div class="ov rmv mkov evmap"><div class="ovb"><div class="ovt">${G.tpw=='know'?'Forbidden Knowledge':G.tpw=='names'?'Names of the Dead':'The Torn Map'}</div><div class="lib">${G.tpk.map(u=>evZone().find(c=>c.u==u)).filter(Boolean).map((c,j)=>`<div class="rmw mkw" data-b="tpk${G.tpk.indexOf(c.u)}">${card(c,'v:'+j)}</div>`).join('')}</div><div class="dsub">${G.tpw=='know'?'Put any one card into your hand.':G.tpw=='names'?(G.tpn>1?'Choose 2 cards to return to your hand.':'Choose 1 more.'):'Put one into your hand. The others stay on top of your deck.'}</div></div></div>`}
{const _k=kOpts;kOpts=function(c){return c&&(EVSOFT.includes(c.id)||EVHARD.includes(c.id))?[]:_k.apply(this,arguments)}}
{const _g=mkOkGive;mkOkGive=function(d,r){return r&&(EVSOFT.includes(r.id)||evBound(r))?false:_g.apply(this,arguments)}}
function evHops(N){const h=N.map(()=>99),q=[0];h[0]=0;while(q.length){const x=q.shift();for(const y of N[x].adj)if(h[y]>h[x]+1){h[y]=h[x]+1;q.push(y)}}return h}
/* ---- what lies where (Ben, Dec 29): 26 spots in rings of 7, 9 and 10. 6 fights, 2 elites, 2 markets, 2 altars, 3 crafting tables, 3 campfires, 8 events ----
   Every place and event has a ring it mostly lies in and can turn up in the others too. The campfires are even: always one in each ring. */
const RGW=[0,[50,35,15],[20,60,20],[5,20,75]],/* mostly inner, mostly middle, mostly outer: percent for the inner, middle and outer ring */
 RGP={craft:1,altar:2,market:2},RGC=[5,8,9];/* RGC: at most this many stops of a ring are not fights, so there is always a fight or two near the start */
const evRing=n=>n.id<1||n.id>26?0:n.id<8?1:n.id<17?2:3;
/* this map's events. The rare and very rare ones roll one by one; the others share the places left, each by its own chance p: their odds are bent together (t)
   until they fill exactly those places, so with no rare event about they all come a little more often */
const EVVR=.3;
function evMix(){if(!EVK)return [];const K=Object.keys(EV).filter(k=>k!='occult'&&(!EV[k].ok||EV[k].ok())),got=evOcc()?['occult']:[];K.forEach(k=>{if(EV[k].p<=EVVR&&Math.random()<EV[k].p)got.push(k)});
 const L=sh(K.filter(k=>EV[k].p>EVVR)),need=EVK-got.length;/* too few frequent events: a rare one more, never a very rare one, so that every map has its 8 */if(L.length<need)got.push(...sh(K.filter(k=>EV[k].p<=EVVR&&EV[k].p>.2&&!got.includes(k))).slice(0,need-L.length));if(L.length<=need)return got.concat(L);
 const q=(k,t)=>1-Math.pow(1-EV[k].p,t);let a=0,b=50;for(let i=0;i<50;i++){const t=(a+b)/2;if(L.reduce((s,k)=>s+q(k,t),0)<need)a=t;else b=t}
 let c=Math.random(),u=c;L.forEach((k,i)=>{const d=i==L.length-1?u+need:c+q(k,a);if(Math.floor(d)>Math.floor(c))got.push(k);c=d});return got}
function evDeal(W){const N=W.nodes,free=[1,2,3].map(r=>sh(N.filter(n=>evRing(n)==r))),room=RGC.slice(),ev=evMix(),got=[];
 const far=n=>Math.min(1e3,...got.map(g=>Math.hypot(g.x-n.x,g.y-n.y))),put=(t,r)=>{const F=free[r],n=EV[t]?F.slice(0,4).sort((a,b)=>far(b)-far(a))[0]:F[0];F.splice(F.indexOf(n),1);room[r]--;n.t=t;n.used={};if(EV[t])got.push(n);if(t=='market'&&!MKTN)n.done=1};
 for(const r of [0,1,2])put('camp',r);
 for(const t of sh(['craft','craft','craft','altar','altar','market','market'].concat(ev))){const w=RGW[EV[t]?EV[t].ring:RGP[t]].map((v,r)=>room[r]>0?v:0);let x=Math.random()*w.reduce((a,b)=>a+b),r=0;while(r<2&&(x-=w[r])>=0)r++;put(t,r)}
 const F=sh(free.flat()),el=(G&&G.a3)?sh(A3.el.slice()).slice(0,2):((CHARS[A2R||CH]||CHARS.ody).el||[]),ops=[];while(ops.length<F.length)ops.push(...sh(EN.map((x,i)=>i)));
 F.forEach((n,k)=>{n.t='fight';n.used={};if(k<el.length){n.el=el[k]+1;n.o=100+el[k]}else n.o=ops[k-el.length]});
 W.ev=ev;if(evMet()||ev.includes('occult'))W.oc=1;return W}
/* the Occultist: at most once a journey, on OCP of the maps until he has been met. evNew: this map opens a new journey, whatever G still holds */
var OCP=.3,evNew=0;const evMet=()=>!evNew&&typeof G!='undefined'&&!!(G&&G.web&&G.web.oc),evOcc=()=>!evMet()&&Math.random()<OCP;
{const _n=newRun;newRun=function(){evNew=1;try{return _n.apply(this,arguments)}finally{evNew=0}}}
/* the act's one guardian is settled the first time anyone asks: the Oracle, or the altar at the end */
function evBosses(){return (G.a3?A3:CHARS[G.a2||G.ch||'ody']).bo||[0,1,2]}
function evGuards(){const W=G.web;return W.gd||(W.gd=sh(evBosses().slice()).slice(0,1))}
function evSeen(){const W=G&&G.web;return W&&W.orc!=null&&W.gd&&!W.osw?W.gd.map(i=>BOSS[i].n.split(',')[0]).join(' and '):''}
function evTag(n){const q=G.mkParcel&&n.id==G.mkParcel.to?'Deliver here':G.mkHunt&&n.t=='fight'&&!n.el&&!n.cleared&&n.o==G.mkHunt.o?'Hunted':'';if(q)return `<i class="evtag qu${n.x<90?' l':n.x>910?' r':''}">${q}</i>`;return n&&EV[n.t]?`<i class="evtag${n.done?' off':''}${n.x<90?' l':n.x>910?' r':''}">${EV[n.t].n}</i>`:''}
function evOff(nd){nd.off=nd.off||mkOffers({C:0,U:3,R:3,L:0},3);return nd.off}
/* what lies in the treasure or the grave: each thing is {r: the card, cu: the curse that comes with it, tk: taken} */
const EVGLEG=.35;/* how often the grave holds a Legendary */
function evLoot(nd){if(nd.loot)return nd.loot;const up=r=>{const o=mkUpgable(r)?sh(upgOpts(r))[0]:null;if(o!=null){KO[o][1](r);r.k++}return r},rare=()=>mkRandOf('R');
 if(nd.t=='cache')return nd.loot=sh(EVX.slice()).slice(0,Math.random()<.5?2:3).sort((a,b)=>(RAR[b]=='R')-(RAR[a]=='R')).map(id=>({r:nrMk(id)}));/* Ben, Dec 28: only the treasure's own cards, nothing from a hero's pool */
 /* one card found only here, one upgraded Rare, and one that may be a Legendary; the strongest carry a curse that never leaves */
 const S=sh(EVSOFT.slice()),H=sh(EVHARD.slice()),X=sh(EVG.slice()),a=rare();let b=rare();for(let i=0;i<20&&b==a;i++)b=rare();
 const T=[{r:nrMk(X[0])},{r:up(nrMk(a))}];T.push(Math.random()<EVGLEG?{r:nrMk(mkLegOf())}:Math.random()<.5?{r:nrMk(X[1])}:{r:up(nrMk(b))});
 T.forEach(x=>x.cu=RAR[x.r.id]=='L'||EVTOP.includes(x.r.id)?H.pop():S.pop());return nd.loot=sh(T)}
/* the Forgotten Library: 5 pages, read one at a time, no way back */
function evPages(nd){if(nd.pages)return nd.pages;const r=nrMk(mkRandOf('R')),o=mkUpgable(r)?sh(upgOpts(r))[0]:null;if(o!=null){KO[o][1](r);r.k++}
 return nd.pages=sh([...sh(EVL.slice()).slice(0,3).map(nrMk),r,nrMk(mkLegOf())])}
function evLib(nd,k){const u=nd.used,L=evPages(nd),i=u.pg||0;if(u.t)return render();if(k=='turn'){if(i<L.length-1)u.pg=i+1;return render()}if(k!='take')return;G.p.recs.push(L[i]);return evEnd(D[L[i].id][0]+' joins your deck. The lamp goes out.')}
function evLibHtml(nd){const L=evPages(nd),i=nd.used.pg||0,last=i==L.length-1,leg=L.findIndex(r=>RAR[r.id]=='L'&&!EVL.includes(r.id));
 return `<div class="evlib"><div class="evpg">Page ${i+1} of ${L.length}</div><div class="evlc">${card(mk(L[i].id,L[i]),'v:0')}</div><div class="hub"><button class="b" data-b="evstake">Take it</button>${last?'':'<button class="b" data-b="evsturn">Turn the page</button>'}</div><div class="dsub">${last?'This is the last page.':leg>i?'Your Legendary is still ahead.':leg==i?'This is the Legendary.':'The Legendary is behind you.'}</div></div>`}
/* the Occultist (Ben, Dec 29): 3 of 9 rituals, each once, all paid in MAX life (max), because life comes back at a campfire. Each ritual already done here
   adds 1 to the next price, and nobody goes below RITMIN. Two of the nine give a demon, never both on one table. He is rare: see OCP */
const RITMIN=8,RIT={
 ink:{n:'Blood Ink',max:4,t:'Upgrade one card twice',ok:r=>mkUpgable(r),q:'Which card do you write on?'},
 twin:{n:'The Double',max:6,t:'Copy any card in your deck, even a Legendary',ok:r=>LORE[r.id]!='Curse',q:'Which card do you want twice?'},
 soul:{n:'Two Souls, One Body',max:3,t:'Destroy one army member in your deck. Another one gains its power and health',ok:r=>isC(mk(r.id)),q:'Which army member do you give up?'},
 pact:{n:'Blood Pact',max:4,t:'Choose a card. From now on it costs 2 life instead of mana',ok:r=>LORE[r.id]!='Curse'&&!r.bl&&cost(mk(r.id,r))>0,q:'Which card do you bind in blood?'},
 unb:{n:'The Unbinding',max:3,t:"Remove up to 2 cards from your deck, even curses that can't be removed anywhere else",ok:()=>true,q:'Choose up to 2 cards to be rid of.'},
 burn:{n:'The Burning',max:2,t:'Destroy a Rare or Legendary card in your deck. 3 random cards are each upgraded once',ok:r=>LORE[r.id]!='Curse'&&['R','L'].includes(RAR[r.id])&&burnUp(r).length>=3,q:'Which card do you burn?'},
 vein:{n:'The Open Vein',max:1,t:'For the rest of the journey, you start each fight by losing 2 life and drawing 2 extra cards',ok:()=>true,q:'Do you open the vein?'},
 dem:{n:'The Summoning',max:4,t:'Choose 1 of 3 demons for your deck',ok:()=>true},
 poss:{n:'The Possession',max:3,t:'Choose an army member in your deck. A random demon takes its place',ok:r=>isC(mk(r.id)),q:'Which army member do you hand over?'}};
const ritCost=k=>RIT[k].max+Object.keys((mkNode()&&mkNode().used&&mkNode().used.r)||{}).length;
/* what the Burning can upgrade once r is gone */
const burnUp=r=>G.p.recs.filter(x=>x!==r&&mkUpgable(x));
/* settled the first time it is asked, so the screen can show it: [{r, o}], o = which upgrade */
function burnPlan(i){const nd=mkNode(),B=nd.bp||(nd.bp={}),R=G.p.recs;if(!B[i]||B[i].n!=R.length)B[i]={n:R.length,L:sh(burnUp(R[i])).slice(0,3).map(x=>[R.indexOf(x),mkAny(upgOpts(x))])};return B[i].L.map(([j,o])=>({r:R[j],o})).filter(x=>x.r)}
function ritWhy(nd,k){const p=G.p,X=RIT[k],L=p.recs.filter(X.ok),n=L.length;if((nd.used.r||{})[k])return 'Done.';if(p.max-ritCost(k)<RITMIN)return 'Your max life is too low.';
 if(k=='vein')return G.vein?'Your vein is already open.':'';
 if(k=='soul')return n<2?'You need 2 army members.':p.recs.length<7?'Your deck is too small.':'';if(k=='unb')return p.recs.length<7?'Your deck is too small.':'';
 if(k=='burn')return !n?(p.recs.some(r=>['R','L'].includes(RAR[r.id]))?'You need 3 other cards that can be upgraded.':'You have no Rare or Legendary card.'):p.recs.length<7?'Your deck is too small.':'';return n?'':'You have no card for this.'}
function ritInit(nd){if(!nd.rit){let d=0;nd.rit=sh(Object.keys(RIT)).filter(k=>!(k=='dem'||k=='poss')||!d++).slice(0,3);nd.dem=sh(EVD.slice()).slice(0,3)}if(!nd.pd)nd.pd=mkAny(EVD);return nd.rit}
function ritPay(k){const p=G.p;p.max-=ritCost(k);if(p.life>p.max)p.life=p.max}
function ritDone(k,m){const nd=mkNode(),u=nd.used;(u.r=u.r||{})[k]=1;if(ritInit(nd).every(x=>u.r[x]))u.t=1;G.evs=0;G.phase='loc';G.hubMsg=m;render()}
function ritGo(k){return evGo(k=='dem'?{k:'od',g:k}:k=='vein'?{k:'oy',g:k}:{k:'oc',g:k,sel:[]})}
function ritBt(b,S,i){const nd=mkNode(),p=G.p,g=S.g,X=RIT[g];if(b=='evb'){if(S.k=='ou'&&S.paid)return;G.evs=0;G.phase='loc';return render()}if(!S.paid&&ritWhy(nd,g))return;
 if(b.startsWith('evp')&&S.k=='od'){const id=nd.dem[i];if(!id)return;ritPay(g);p.recs.push(nrMk(id));return ritDone(g,D[id][0]+' answers, and joins your deck.')}
 if(b.startsWith('evu')&&S.k=='ou'){const o=S.o[i],r=p.recs[S.i];if(o==null)return;if(!S.paid)ritPay(g);KO[o][1](r);r.k++;const q=S.n>1&&mkUpgable(r)?sh(upgOpts(r)).slice(0,2):[];if(q.length)return evGo({k:'ou',g,i:S.i,n:S.n-1,o:q,paid:1});return ritDone(g,D[r.id][0]+' is written in blood.')}
 if(b=='evk'&&S.k=='oy'){ritPay(g);G.vein=1;return ritDone(g,'The vein is open. It will not close again.')}
 if(S.k!='oc')return;
 if(b=='evk'){if(g!='unb'||!S.sel.length)return;ritPay(g);const nm=S.sel.map(j=>D[p.recs[j].id][0]);p.recs=p.recs.filter((r,j)=>!S.sel.includes(j));return ritDone(g,nm.join(' and ')+(nm.length>1?' are':' is')+' gone for good.')}
 if(!b.startsWith('evc'))return;const r=p.recs[i];if(!r||!X.ok(r))return;const nm=D[r.id][0];
 if(g=='ink')return evGo({k:'ou',g,i,n:2,o:sh(upgOpts(r)).slice(0,2)});
 if(g=='burn'){const L=burnPlan(i);if(L.length<3)return;ritPay(g);for(const x of L){KO[x.o][1](x.r);x.r.k++}p.recs=p.recs.filter(x=>x!==r);return ritDone(g,nm+' burns. '+L.map(x=>D[x.r.id][0]).join(', ').replace(/, ([^,]*)$/,' and $1')+' are upgraded.')}
 if(g=='poss'){ritPay(g);const id=mkNode().pd||mkAny(EVD);p.recs[i]=nrMk(id);return ritDone(g,D[id][0]+' looks out of '+nm+', and takes its place in your deck.')}
 if(g=='twin'){ritPay(g);p.recs.push({...r});return ritDone(g,'There are two of '+nm+' now.')}
 if(g=='pact'){ritPay(g);r.bl=1;return ritDone(g,nm+' costs 2 life instead of mana from now on.')}
 if(g=='unb'){const j=S.sel.indexOf(i);if(j>=0)S.sel.splice(j,1);else{if(S.sel.length>=2)S.sel.shift();S.sel.push(i)}return render()}
 if(g=='soul'){if(!S.sel.length){S.sel=[i];return render()}if(S.sel[0]==i){S.sel=[];return render()}const v=p.recs[S.sel[0]],c=mk(v.id,v);ritPay(g);r.a+=c.a;r.d+=c.d;p.recs=p.recs.filter(x=>x!==v);return ritDone(g,nm+' gains +'+c.a+'/+'+c.d+'. '+D[v.id][0]+' is gone.')}}
function renderRit(){const S=G.evs,p=G.p,g=S.g,X=RIT[g],nd=mkNode(),B=(b,t,d)=>`<button class="b" data-b="${b}"${d?' disabled':''}>${t}</button>`,dim=' style="opacity:.35"',pr=ritPrice(g);let ttl=X.q,sub='You pay '+pr+'.',h='',btn=B('evb','Back');
 if(S.k=='oy'){h='';sub=X.t+'. '+sub;btn=B('evk','Cut the vein')+btn}
 else if(S.k=='od'){ttl='Which one do you call?';h=nd.dem.map((id,j)=>`<div class="rmw mkw" data-b="evp${j}">${card(mk(id),'v:'+j)}</div>`).join('')}
 else if(S.k=='ou'){const r=p.recs[S.i];ttl=S.paid?'Once more':'Choose the first upgrade';if(S.paid)sub='The price is paid.';h=`<div class="big">${card(mk(r.id,r),'v:0')}</div>`;btn=S.o.map((o,j)=>B('evu'+j,koLabel(o,mk(r.id,r)))).join('')+(S.paid?'':btn)}
 else{if(g=='soul'&&S.sel.length)ttl='Who takes in '+D[p.recs[S.sel[0]].id][0]+"'s power and health?";if(g=='unb')btn=B('evk','Remove ('+S.sel.length+')',!S.sel.length)+btn;
  h=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw${S.sel.includes(x.i)?' on':''}"${X.ok(x.r)?` data-b="evc${x.i}"`:dim}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub} ${btn}</div></div></div>`}
const ritPrice=k=>ritCost(k)+' max life';
function evTake(nd,i){const L=evLoot(nd),x=L[i];if(!x||x.tk||nd.used.t)return render();x.tk=1;G.p.recs.push(x.r);if(x.cu)G.p.recs.push(nrMk(x.cu));if(L.every(y=>y.tk))nd.used.t=1;
 G.hubMsg=D[x.r.id][0]+(x.cu?' and '+D[x.cu][0]+' join':' joins')+' your deck.';render()}
function evLootHtml(nd){const g=nd.t=='grave';return `<div class="evloot${g?' gr':''}">${evLoot(nd).map((x,i)=>`<div class="evit${x.tk?' tk':''}"><div class="evc1">${card(mk(x.r.id,x.r),'v:'+i)}</div>${g?`<div class="evcu">${card(mk(x.cu),'v:'+(i+5))}<div class="evo">${evBound({id:x.cu})?'Comes with it, forever':'Comes with it'}</div></div>`:''}<button class="b" data-b="evst${i}"${x.tk?' disabled':''}>${x.tk?'Taken':g?'Take both':'Take it'}</button></div>`).join('')}</div>`}
function evArmy(){return G.p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).filter(x=>isC(x.c))}
const evOdds=a=>Math.max(0,Math.min(6,a));
function evOpts(nd){const u=nd.used,x=[];
 if(nd.t=='occult')return ritInit(nd).map(k=>[k,RIT[k].n,ritPrice(k),RIT[k].t,ritWhy(nd,k)]);
 if(nd.t=='captive')x.push(['free','Set him free','Nothing up front','He was locked up for a reason. But a man like that can be useful, if he is grateful','']);
 if(nd.t=='fount'){x.push(['drink','Drink','Nothing','+6 life and +6 max life','']);x.push(['bathe','Bathe','Nothing','Heal to full',G.p.life>=G.p.max?'You are at full life.':''])}
 if(nd.t=='host'){x.push(['rest','Rest','Nothing','Heal 8 life (never above your maximum)',G.p.life>=G.p.max?'You are at full life.':'']);x.push(['gift','A parting gift','Nothing','2 action points','']);x.push(['games','The games','Nothing, win or lose','If your champion matches a rival of power 1 to 6: choose 1 of 3 Uncommon or Rare cards',evArmy().length?'':'You have no army member.'])}
 return x}
/* the Prisoner (Ben, Dec 29): free him or walk on. What he does then is chance, and the odds are against you: he was a prisoner for a reason.
   Nothing on the screen gives it away. Weights add up to 100: 35 good, 65 bad. The result stays in nd.used.out={k,good,id?,r?,n?} for the screen.
   card: one of his two cards for this hero (PRC in patch_prisoner), take it or leave it. bone: the Crooked Knucklebone. trim: remove up to 3 cards.
   owe: he owes you a life. The good ones wait in G.evs={k:'cap',sel} until you have answered */
const CAPT={card:[15,1],bone:[8,1],trim:[6,1],owe:[6,1],stab:[26,0],rob:[22,0],steal:[10,0],maul:[7,0]},CAPN=3;
function capRoll(){let x=Math.random()*100;for(const k in CAPT){x-=CAPT[k][0];if(x<0)return k}return 'stab'}
/* the thief knows what is worth taking: a Rare, or an Uncommon if you have none */
const capLoot=p=>{const f=c=>p.recs.filter(r=>RAR[r.id]==c&&LORE[r.id]!='Curse'&&!evBound(r)),a=f('R');return a.length?a:f('U')};
/* each of his gifts exists once: what you already have can't be offered again */
const capCards=()=>((typeof PRC!='undefined'&&PRC[G.ch])||[]).filter(id=>!G.p.recs.some(r=>r.id==id));
const capCut=()=>Math.min(CAPN,G.p.recs.length-6,G.p.recs.filter(r=>!evBound(r)).length);
const capHas={card:()=>capCards().length>0,trim:()=>capCut()>0,bone:()=>!G.knu,owe:()=>G.owe!=1};
function capFree(k){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;if(u.t||u.out)return render();k=k||capRoll();
 /* an outcome that can't happen now becomes the nearest one that can */
 if(capHas[k]&&!capHas[k]())k=Object.keys(capHas).find(x=>capHas[x]())||'stab';
 if(k=='rob'&&G.act<1)k='stab';if(k=='steal'&&(p.recs.length<7||!capLoot(p).length))k='stab';
 const hard=k=='maul';if(hard)k='stab';/* the screen shows both as one blow */
 const o=u.out={k,good:CAPT[k][1]};let m='';
 if(o.good){if(k=='card')o.id=mkAny(capCards());return evGo({k:'cap',sel:[]})}
 if(k=='steal'){const r=o.r=mkAny(capLoot(p));p.recs.splice(p.recs.indexOf(r),1);m='By morning he is gone, and so is '+D[r.id][0]+'.'}
 if(k=='stab'){const b=p.life;p.life=Math.max(1,b-(hard?Math.floor(b/2):3));o.n=b-p.life;m=(hard?'He waited until your back was turned. You lose ':'He was locked up for a reason. You lose ')+o.n+' life.'}
 if(k=='rob'){G.act-=o.n=1;m='He sends you the wrong way. You lose 1 action point.'}
 return evEnd(m)}
/* what he says with each gift: title, words, the button */
const CAPS={card:['He holds out a card','Take it or leave it. It is found nowhere else.','Take it'],bone:['The Crooked Knucklebone','Once each fight, you may spin again to decide who goes first.','Take it'],owe:['He owes you a life','The first time you would drop to 0 life this journey, you stay at 1 instead.','Take it'],trim:['He is good at making things disappear','Choose up to 3 cards. They leave your deck for good.','']};
/* your answer. evp1: take it. evp0: leave it. evc<i>: choose a card he should make disappear. evk: be rid of the chosen ones, or keep them all */
function capBt(b,S){const u=mkNode().used,o=u.out,p=G.p;if(!o||u.t)return;
 if(o.k=='trim'){if(b.startsWith('evc')){const i=+b.slice(3),j=S.sel.indexOf(i),r=p.recs[i];if(!r||evBound(r))return;if(j>=0)S.sel.splice(j,1);else{if(S.sel.length>=capCut())S.sel.shift();S.sel.push(i)}return render()}
  if(b!='evk')return;const L=S.sel.map(i=>D[p.recs[i].id][0]);o.n=L.length;p.recs=p.recs.filter((r,i)=>!S.sel.includes(i));return evEnd(L.length?(L.length>1?L.slice(0,-1).join(', ')+' and ':'')+L[L.length-1]+(L.length>1?' are':' is')+' gone for good.':'You keep your deck as it is.')}
 if(b=='evp0'&&o.k=='card'){o.no=1;return evEnd('You leave '+D[o.id][0]+' with him.')}
 if(b!='evp1')return;
 if(o.k=='card'){p.recs.push(nrMk(o.id));return evEnd(D[o.id][0]+' joins your deck.')}
 if(o.k=='bone'){G.knu=1;return evEnd('The Crooked Knucklebone is yours. '+CAPS.bone[1])}
 G.owe=1;return evEnd('He owes you a life. '+CAPS.owe[1])}
function capHtml(S){const o=mkNode().used.out,B=(b,t)=>`<button class="b" data-b="${b}">${t}</button>`,[ttl,sub,go]=CAPS[o.k];
 if(o.k=='trim')return{ttl,sub,btn:B('evk',S.sel.length?'Remove '+S.sel.length:'Keep them all'),h:G.p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw evw${S.sel.includes(x.i)?' on':''}"${evBound(x.r)?' style="opacity:.35"':` data-b="evc${x.i}"`}>${card(x.c,'v:'+x.i)}${S.sel.includes(x.i)?'<div class="evo">Goes</div>':''}</div>`).join('')};
 return{ttl,sub,btn:B('evp1',go)+(o.k=='card'?B('evp0','Leave it'):''),h:`<div class="big">${o.k=='card'?card(mk(o.id),'v:0'):`<img src="art/game/${o.k=='bone'?'places/pr_bone':'table/idol_'+(['ody','odin','wukong'].includes(G.ch)?G.ch:'ody')}.webp" alt="" style="height:min(42vh,320px)">`}</div>`}}
function evEnd(m){mkNode().used.t=1;G.evs=0;G.phase='loc';G.lib=0;G.hubMsg=m;render()}
function evGo(s){G.evs=s;G.phase='evt';G.lib=0;G.hubMsg='';render()}
/* the Oracle (Ben, Dec 26): one free gift, either the fog lifted from the whole map (Ben, Dec 29), a look at the guardian who waits, or the scrying stone (patch_stone; kept for the journey, so never offered twice). Whoever looks at the guardian may
   change the guardian once, also free, and is never told to whom. Maps without fog (Thoth, Act III, phones) don't have the first */
function evFog(){try{return !!(window.__m3&&window.__m3.fog)}catch(e){return false}}
function evLift(){const nd=mkNode(),u=nd.used;if(u.t||u.see||!evFog())return render();G.web.lit=nd.id;evEnd('The fog lifts from the whole land.')}
function evStone(){const u=mkNode().used;if(u.t||u.see||G.scs)return render();G.scs=1;evEnd('The scrying stone is yours. '+SCTX)}
function evAsk(){const u=mkNode().used;if(u.t||u.see)return render();evGuards();u.see=1;G.web.orc=mkNode().id;render()}
function evSwap(){const u=mkNode().used,cur=evGuards()[0],o=evBosses().filter(i=>i!=cur);if(u.t||!u.see||!o.length)return render();G.web.gd=[mkAny(o)];G.web.osw=1;evEnd('It is done. Someone else waits for you now.')}
function evStart(k){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;if(nd.t=='oracle')return k=='fog'?evLift():k=='ask'?evAsk():k=='swap'?evSwap():k=='stone'?evStone():0;if(nd.t=='den')return denPlay(k);if(nd.t=='cache'||nd.t=='grave')return evTake(nd,+k.slice(1));if(nd.t=='library')return evLib(nd,k);const o=evOpts(nd).find(x=>x[0]==k);if(!o||u.t||o[4])return render();if(nd.t=='occult')return ritGo(k);
 if(k=='free')return capFree();
 if(k=='rest'){const b=p.life,cap=Math.max(b,p.max);p.life=Math.min(cap,b+8);return evEnd('You heal '+(p.life-b)+' life.')}
 if(k=='drink'){p.max+=6;p.life+=6;return evEnd('You gain 6 life and 6 max life. You now have '+p.life+'/'+p.max+' life.')}
 if(k=='bathe'){const b=p.life;p.life=Math.max(b,p.max);return evEnd('You heal '+(p.life-b)+' life.')}
 if(k=='gift'){G.act+=2;return evEnd('You gain 2 action points.')}
 if(k=='games')return evGo({k:'champ'});
}
function evBt(b){const S=G.evs,nd=mkNode(),p=G.p,i=+b.slice(3);if(!S)return;if(S.k=='cap')return capBt(b,S);if(nd.t=='occult')return ritBt(b,S,i);
 if(b=='evb'){if(S.k=='champ'||S.k=='dc'||S.k=='sh'){G.evs=0;G.phase='loc';return render()}return}
 if(nd.t=='den')return denBt(b,S,i);
 if(b=='evk'){if(S.k!='show')return;if(S.win)return evGo({k:'pick',w:'games'});return evEnd(S.msg)}
 if(b.startsWith('evc')&&S.k=='champ'){const r=p.recs[i];if(!r||!isC(mk(r.id)))return;const a=mk(r.id,r).a,v=1+(Math.random()*6|0),w=a>=v;nd.used.g=1;
  return evGo({k:'show',ttl:w?'Your champion wins':'Your champion is beaten',show:r,win:w?1:0,msg:D[r.id][0]+' has power '+a+'. The rival had power '+v+'. '+(w?'Choose your prize.':'No prize this time, but no harm done.')})}
 if(b.startsWith('evp')&&S.k=='pick'){const id=evOff(nd)[i];if(!id)return;p.recs.push(nrMk(id));return evEnd(D[id][0]+' joins your deck.')}}
function renderEvLoc(){try{otgInit()}catch(e){}const p=G.p,n=G.act,nd=mkNode(),u=nd.used||(nd.used={}),I=evInfo(nd.t);
 const box=([k,t,pay,get,why])=>`<div class="mkdeal"><div class="mkk">${t}</div><div class="mkp"><span>You pay</span><div>${pay}</div></div><div class="mkg"><span>You get</span>${get}</div><button class="b" data-b="evs${k}"${why?' disabled':''}>Choose</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`;
 if(nd.t=='den')denInit(nd);let gd='';
 if(nd.t=='oracle'){const b=BOSS[evGuards()[0]],bt=(k,t)=>`<button class="b" data-b="evs${k}">${t}</button>`;
  gd=u.t?`<div class="evorb off"></div>`:!u.see?`<div class="evorb"></div><div class="evask">${evFog()?bt('fog','Lift the fog'):''}${bt('ask','See who waits at the end')}${G.scs?'':bt('stone','Take the scrying stone')}</div>`:`<div class="bsp evgd"><div class="bsc"><div class="ic">${b.ic}</div><div class="nm2">${b.n}</div>${b.trump&&D[b.trump]?`<div class="dsub"><b>${D[b.trump][0]}:</b> ${(typeof TXT!='undefined'&&TXT[b.trump])||D[b.trump][6]}</div>`:''}<div class="evme">Waits at the end of this act</div></div></div>${bt('swap','Change who waits')}`;gd=`<div class="evora">${gd}</div>`}
 document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market loc-event" style="--locbg:linear-gradient(#2a3a40,#0b1820)"><div class="ovt locttl mkttl">${I[0]}</div><div class="dsub mkline">${EV[nd.t].n}. ${I[1]}</div><div class="dsub mkstat">${n} action point${n==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards</div>${gd}<div class="mkdeals">${nd.t=='cache'||nd.t=='grave'?evLootHtml(nd):u.t?(u.out&&u.out.r?`<div class="evlc"${u.out.good?'':' style="opacity:.4"'}>${card(mk(u.out.r.id,u.out.r),'v:0')}</div>`:''):nd.t=='library'?evLibHtml(nd):nd.t=='den'?denBox(nd):evOpts(nd).map(box).join('')}</div><div class="hub"><button class="b" data-b="hdone" style="background:#555;color:#efe6cf;box-shadow:none">${u.t?'Leave':'Leave (you can come back)'}</button></div><div class="dsub">${G.hubMsg||(nd.t=='den'&&!u.t?'You can play each game once.':nd.t=='oracle'&&!u.t?(u.see?'You can change it once. You will not be told who comes instead.':G.scs?(evFog()?'She will do one of these for you.':'Asking is free.'):'She will do one of these for you. The scrying stone: once each fight, look at the top card of your deck. You may put it on the bottom.'):nd.t=='library'&&!u.t?'Your lamp is almost out. A turned page is gone for good.':nd.t=='occult'&&!u.t?'Do as many as you can bear. Each works once.':nd.t=='captive'&&!u.t?'You can also leave him where he is.':nd.t=='cache'?'Take what you like. It costs nothing.':nd.t=='grave'?'Take as many as you like. Each card brings its own curse into your deck.':evOpts(nd).length>1&&!u.t?'Choose one.':'')}</div></div>`}
function renderEvt(){if(mkNode().t=='den')return renderDen();if(mkNode().t=='occult')return renderRit();const S=G.evs,nd=mkNode(),dim=' style="opacity:.35"';let ttl='',sub='',h='',btn='<button class="b" data-b="evb">Back</button>';
 const lib=a=>a.sort((x,y)=>rsort(x.c,y.c));
 if(S.k=='champ'){ttl='Choose your champion';sub='The rival has power 1 to 6, each as likely. You win if your army member is at least as strong. It comes home either way.';h=lib(evArmy()).map(x=>`<div class="rmw mkw evw" data-b="evc${x.i}">${card(x.c,'v:'+x.i)}<div class="evo">Wins ${evOdds(x.c.a)} in 6</div></div>`).join('')}
 else if(S.k=='pick'){ttl='Choose one card';sub='Your prize from the games.';btn='';h=evOff(nd).map((id,j)=>`<div class="rmw mkw" data-b="evp${j}">${card(mk(id),'v:'+j)}</div>`).join('')}
 else if(S.k=='cap'){const x=capHtml(S);ttl=x.ttl;sub=x.sub;h=x.h;btn=x.btn}
 else{ttl=S.ttl;sub=S.msg;h=`<div class="big"${S.lost?dim:''}>${card(mk(S.show.id,S.show),'v:0')}</div>`;btn='<button class="b" data-b="evk">Continue</button>'}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub} ${btn}</div></div></div>`}

/* ===== the Gambler's den: 3 of 9 games, each played at most once a visit (Ben, Dec 30; it was 3 coins to spend freely) ===== */
const DWH=[-4,4,-4,4,-4,8,-4,4];
/* Ben, Dec 30: the straight win-or-lose games run 50-50 (they were 55-45); the texts follow DWIN */
const DWIN=.5,DWT=Math.round(DWIN*100)+'%',DLT=Math.round(100-DWIN*100)+'%';
const DEN={
 wheel:['Wheel of Years','4 max life, if you lose','8 slots: 4 lose 4 max life, 3 win 4, and 1 wins 8',p=>p.max<12?'Your max life is too low.':''],
 anvil:['The Anvil','The card you choose',DWT+': the card is upgraded. '+DLT+': it is damaged (costs 1 more, or loses 1 power or 1 health)',p=>p.recs.some(mkUpgable)?'':'No card here can be upgraded.'],
 dice:['Bones','5 life, if you lose','Roll one die at a time and add them up. Stop on 10: nothing. On 11: 1 action. On 12: 2 actions. Over 12 you lose 5 life',p=>p.life<=5?'You need more than 5 life.':''],
 cut:['Cut the Deck','Nothing up front','Choose a card you want gone. '+DWT+': it leaves your deck. '+DLT+': it stays, and a random Common joins it',p=>p.recs.length<7?'Your library is too small.':''],
 cups:['Two Cups','A card, not a Legendary','Your card goes under one of 2 cups. '+DWT+': you find it and also get a copy. '+DLT+': you miss and it is gone',p=>p.recs.length<7?'Your library is too small.':p.recs.some(r=>['C','U','R'].includes(RAR[r.id]))?'':'You have no card they want.'],
 pot:['Double or Nothing','1 action','Flip for it. '+DWT+': it becomes 2. '+DLT+': it is lost. Then take the 2, or flip once more for 4',()=>G.act<1?'You need 1 action.':''],
 hilo:['High or Low','Nothing up front','Will the next card of your deck cost more or less? 1 right: heal 3 life. 2 right: 2 actions. 3 right: a random Rare. The same cost: another card is dealt and you guess again. One mistake and it is all gone',()=>''],
 mask:['The Masked Four','An Uncommon card','You see a Rare, an Uncommon and 2 Commons. They are turned over and shuffled, and the one you pick replaces your card. You may pay 3 life to look at one first',p=>p.recs.some(r=>denOk('mask',r))?'':'You have no Uncommon card.'],
 shot:['The Long Shot','2 max life, if you lose','Name a number from 1 to 4 and roll the four-sided die. If it comes up: a random Legendary. If not: you lose 2 max life',p=>p.max<10?'Your max life is too low.':'']};
function denInit(nd){const u=nd.used;if(!u.gm)u.gm=sh(Object.keys(DEN)).slice(0,3);if(!u.pl)u.pl={}}
/* why a game can't be played now: played already, or nothing to stake */
const denWhy=g=>(mkNode().used.pl||{})[g]?'You have played this one.':DEN[g][3](G.p);
function denBox(nd){const u=nd.used;return `<div class="dencol"><div class="mkdeals">${u.gm.map(k=>{const g=DEN[k],why=denWhy(k);return `<div class="mkdeal"><div class="mkk">${g[0]}</div><div class="mkp"><span>At stake</span><div>${g[1]}</div></div><div class="mkg"><span>The game</span>${g[2]}</div><button class="b" data-b="evs${k}"${why?' disabled':''}>Play</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`}).join('')}</div></div>`}
function denMark(g){mkNode().used.pl[g]=1}
function denRes(g,ttl,msg,x){evGo(Object.assign({k:'dr',g,ttl,msg},x||{}))}
function denPlay(g){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;denInit(nd);if(u.t||!u.gm.includes(g)||denWhy(g))return render();
 if(g=='wheel'){denMark(g);const s=Math.random()*8|0,v=DWH[s];p.max+=v;if(v>0)p.life+=v;else if(p.life>p.max)p.life=p.max;return denRes(g,v>0?'You win '+v+' max life':'You lose '+-v+' max life','Your max life is now '+p.max+'.',{s})}
 if(g=='dice'){denMark(g);return denBone([])}
 if(g=='shot')return evGo({k:'sh',g});
 if(g=='pot'){denMark(g);G.act--;return denFlip(1)}
 if(g=='hilo'){denMark(g);return evGo({k:'hilo',q:sh(p.recs.map((r,i)=>i)).slice(0,4),n:0})}
 return evGo({k:'dc',g})}
/* High or Low, the same cost (Ben, Dec 30): neither right nor wrong. The tied card is laid aside (out) and another takes its place; tie = the card just laid aside.
   Laid-aside cards come back once the deck runs dry. If every card left costs the same there is nothing to guess: 0, and it counts as right */
function denTie(S){const a=denCost(S.q[S.n]),seen=S.q.slice(0,S.n+1),all=G.p.recs.map((r,i)=>i).filter(i=>!seen.includes(i));if(!all.some(i=>denCost(i)!=a))return 0;
 const x=S.q[S.n+1],later=S.q.slice(S.n+2),dif=L=>L.some(i=>denCost(i)!=a);let out=(S.out||[]).concat(x),L=all.filter(i=>!out.includes(i)&&!later.includes(i));if(!dif(L)){out=[x];L=all.filter(i=>i!=x&&!later.includes(i))}
 /* the only different cards already lie further along the row: the tied card changes places with one of them */
 let nx=sh(L)[0];if(!dif(L)){const j=later.findIndex(i=>denCost(i)!=a);nx=later[j];later[j]=x;out=[]}
 return {k:'hilo',q:seen.concat(nx,later),n:S.n,out,tie:x,tn:(S.tn||0)+1}}
/* Bones: S.d holds the rolls so far. Stopping is only offered from 10 up, 12 stops by itself */
const denSum=d=>d.reduce((a,b)=>a+b,0);
function denBone(d){d=d.concat(1+(Math.random()*6|0));const t=denSum(d);if(t>12){G.p.life-=5;return denRes('dice','Over 12','You rolled '+t+'. You lose 5 life.',{d})}return t==12?denBoneEnd(d):evGo({k:'bn',g:'dice',d,t})}
function denBoneEnd(d){const t=denSum(d),n=t-10;G.act+=n;return denRes('dice',n?'You win '+n+' action'+(n>1?'s':''):'Nothing gained, nothing lost','You stopped on '+t+'.',{d,n})}
/* the Masked Four: q = the house's cards in the order they lie (face up while st is 0), see = the one looked at, pk = choosing which to look at */
function denMask(i){const p=G.p,had=[p.recs[i].id],pk=c=>{let x;for(let n=0;n<40;n++){x=mkRandOf(c);if(!had.includes(x))break}had.push(x);return nrMk(x)};evGo({k:'mk',g:'mask',i,st:0,q:[pk('R'),pk('U'),pk('C'),pk('C')],see:-1,pk:0})}
/* Double or Nothing: the stake is the player's own action, so the first flip comes straight away */
function denFlip(n){if(Math.random()>=DWIN)return denRes('pot','The pot is lost','The coin falls the wrong way. You lose '+(n>1?'the pot, and ':'')+'your action.',{fl:1});n*=2;if(n>=4){G.act+=n;return denRes('pot','The pot is full','You take '+n+' actions.',{fl:1,n})}evGo({k:'pot',n,won:1})}
function denOk(g,r){return g=='mask'?RAR[r.id]=='U':g=='cut'?!evBound(r):g=='anvil'?mkUpgable(r):g=='cups'?['C','U','R'].includes(RAR[r.id]):true}
/* the Anvil's damage: whatever the card has to lose */
function denHurt(r){const c=mk(r.id,r),o=[];if(D[r.id][1]>0&&r.c>-2)o.push(['costs 1 more',()=>r.c--]);if(isC(c)&&c.a>0)o.push(['loses 1 power',()=>r.a--]);if(isC(c)&&c.d>1)o.push(['loses 1 health',()=>r.d--]);if(!o.length)return '';const x=mkAny(o);x[1]();return x[0]}
const denCost=i=>{const r=G.p.recs[i];return cost(mk(r.id,r))};
function denBack(m){const u=mkNode().used;if(u.gm.every(g=>u.pl[g]))return evEnd((m?m+' ':'')+'You have played every game.');G.evs=0;G.phase='loc';G.hubMsg=m||'';render()}
function denBt(b,S,i){const p=G.p;
 if(b=='evk'&&S.k=='dr')return denBack('');
 if(b.startsWith('evc')&&S.k=='dc'){const r=p.recs[i];if(!r||!denOk(S.g,r)||DEN[S.g][3](p))return;const nm=D[r.id][0];denMark(S.g);if(S.g=='mask')return denMask(i);
  if(S.g=='anvil'){if(Math.random()<DWIN)return evGo({k:'du',i,o:sh(upgOpts(r)).slice(0,2)});const h=denHurt(r);return denRes('anvil','The hammer slips',h?nm+' '+h+', for good.':nm+' comes off with only a scratch.',{show:{...r}})}
  if(S.g=='cut'){if(Math.random()<DWIN){p.recs.splice(i,1);return denRes('cut','A clean cut',nm+' leaves your deck.',{show:r,lost:1})}const n=nrMk(mkRandOf('C'));p.recs.push(n);return denRes('cut','The house deals you in',nm+' stays, and '+D[n.id][0]+' joins your deck.',{show:n})}
  return evGo({k:'cups',i})}
 if(b.startsWith('evu')&&S.k=='du'){const o=S.o[i],r=p.recs[S.i];if(o==null)return;KO[o][1](r);r.k++;return denRes('anvil','The metal holds',D[r.id][0]+' is upgraded.',{show:{...r}})}
 if(b.startsWith('evt')){
  if(S.k=='bn')return i==0?denBone(S.d):i==1&&S.t>9?denBoneEnd(S.d):0;
  if(S.k=='sh'){if(!(i>=0&&i<4)||denWhy('shot'))return;denMark('shot');const v=1+(Math.random()*4|0),w=v==i+1;if(w){const n=nrMk(mkRandOf('L'));p.recs.push(n);return denRes('shot','It comes up '+v,D[n.id][0]+' joins your deck.',{v,n:i+1,show:n})}p.max-=2;if(p.life>p.max)p.life=p.max;return denRes('shot','It comes up '+v,'You named '+(i+1)+'. You lose 2 max life.',{v,n:i+1})}
  if(S.k=='mk'){if(!S.st)return i==0?evGo({...S,st:1,q:sh(S.q.slice())}):0;
   if(i==4)return S.see<0&&p.life>3?evGo({...S,pk:S.pk?0:1}):0;if(!(i>=0&&i<4))return;
   if(S.pk){if(p.life<=3)return;p.life-=3;return evGo({...S,see:i,pk:0})}
   const o=p.recs[S.i],n=S.q[i];p.recs[S.i]=n;return denRes('mask',D[n.id][0],'It takes the place of '+D[o.id][0]+' in your deck.',{show:n,q:S.q,i,old:o})}
  if(S.k=='cups'){const r=p.recs[S.i],w=Math.random()<DWIN,nm=D[r.id][0];if(w)p.recs.push({...r});else p.recs.splice(S.i,1);return denRes('cups',w?'You found it':'The wrong cup',w?nm+' comes back, with a copy.':nm+' is gone.',{show:r,lost:!w})}
  if(S.k=='pot'){if(i==0){G.act+=S.n;return denRes('pot','You take the pot','You take '+S.n+' actions.')}if(i==1)return denFlip(S.n);return}
  if(S.k=='hilo'){if(i==2){if(!S.n)return;if(S.n==1){const l=p.life;p.life=Math.min(Math.max(l,p.max),l+3);return denRes('hilo','You walk away','You heal '+(p.life-l)+' life.')}G.act+=2;return denRes('hilo','You walk away','You gain 2 actions.')}
   const a=denCost(S.q[S.n]),c=denCost(S.q[S.n+1]),ok=i==0?c>=a:c<=a,r=p.recs[S.q[S.n+1]];if(i!=0&&i!=1)return;if(c==a){const t=denTie(S);if(t)return evGo(t)}if(!ok)return denRes('hilo','Wrong',D[r.id][0]+' costs '+c+'. You leave with nothing.',{show:r});
   if(S.n==2){const n=nrMk(mkRandOf('R'));p.recs.push(n);return denRes('hilo','Three in a row',D[n.id][0]+' joins your deck.',{show:n})}return evGo({k:'hilo',q:S.q,n:S.n+1,out:S.out})}}}
function renderDen(){const S=G.evs,p=G.p,dim=' style="opacity:.35"',g=DEN[S.g]||DEN[S.k]||DEN.anvil;let ttl='',sub='',h='',btn='';const big=(r,l)=>`<div class="big"${l?dim:''}>${card(mk(r.id,r),'v:0')}</div>`,B=(b,t,d)=>`<button class="b" data-b="${b}"${d?' disabled':''}>${t}</button>`;
 if(S.k=='dc'){ttl=S.g=='cut'?'Which card do you want gone?':S.g=='anvil'?'Which card goes on the anvil?':S.g=='mask'?'Which Uncommon do you put up?':'Which card goes under the cups?';sub=g[2]+'.';btn=B('evb','Back');h=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw"${denOk(S.g,x.r)?` data-b="evc${x.i}"`:dim}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 else if(S.k=='du'){const r=p.recs[S.i];ttl='The metal holds';sub='Choose the upgrade.';h=big(r);btn=S.o.map((o,j)=>B('evu'+j,koLabel(o,mk(r.id,r)))).join('')}
 else if(S.k=='cups'){ttl='Which cup?';sub='The cups stop moving.';h=`<div class="dcups"><button data-b="evt0" aria-label="Left cup"></button><button data-b="evt1" aria-label="Right cup"></button></div>`}
 else if(S.k=='pot'){ttl='The pot holds '+S.n+' actions';sub='The coin falls your way. Take it, or flip once more: '+DWT+' for '+S.n*2+', '+DLT+' for nothing.';h=`<div class="dpot">${S.n}</div>`;btn=B('evt0','Take it')+B('evt1','Flip for '+S.n*2)}
 else if(S.k=='hilo'){const r=p.recs[S.q[S.n]];ttl='This card costs '+denCost(S.q[S.n]);sub=(S.tie!=null?D[p.recs[S.tie].id][0]+' costs the same. Another card is dealt. ':'')+(S.n?S.n+' right so far. ':'')+'Is the next one higher or lower?';h=big(r);btn=B('evt0','Higher')+B('evt1','Lower')+(S.n?B('evt2',S.n==1?'Stop: heal 3 life':'Stop: 2 actions'):'')}
 else if(S.k=='bn'){ttl='You have '+S.t;sub=S.t<10?'Roll again.':S.t==10?'Stop with nothing lost, or roll again.':'Stop and take 1 action, or roll again.';h=`<div class="ddice"><div><span>${denSum(S.d)}</span>${S.d.map(x=>`<i>${x}</i>`).join('')}</div></div>`;btn=B('evt0','Roll')+(S.t>9?B('evt1','Stop'):'')}
 else if(S.k=='sh'){ttl='Name a number';sub=g[2]+'.';btn=[0,1,2,3].map(i=>B('evt'+i,i+1)).join('')+B('evb','Back')}
 else if(S.k=='mk'){const nm=D[p.recs[S.i].id][0];ttl=!S.st?"The house's four":S.pk?'Look at which one?':'Pick one';sub=!S.st?'One of them will replace '+nm+'.':S.pk?'It costs 3 life.':'It replaces '+nm+'.';h=S.q.map((r,i)=>S.st&&S.see!=i?`<div class="rmw dmask" data-b="evt${i}"><u>${i+1}</u></div>`:`<div class="rmw mkw"${S.st?` data-b="evt${i}"`:''}>${card(mk(r.id,r),'v:'+i)}</div>`).join('');btn=!S.st?B('evt0','Turn them over'):S.see<0?B('evt4',S.pk?'Never mind':'Look at one (3 life)',p.life<=3):''}
 else{ttl=S.ttl;sub=S.msg;btn=B('evk','Continue');if(S.g=='wheel')h=`<div class="dwheel"><div class="dw" style="--to:${1440-S.s*45}deg">${DWH.map((v,i)=>`<b style="--r:${i*45}deg">${v>0?'+'+v:v}</b>`).join('')}</div><u></u></div>`;
  else if(S.g=='dice')h=`<div class="ddice"><div><span>${denSum(S.d)}</span>${S.d.map(x=>`<i>${x}</i>`).join('')}</div></div>`;else if(S.show)h=big(S.show,S.lost)}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov denov${S.g=='wheel'&&S.k=='dr'?' spin':''}"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub"><span>${sub}</span> ${btn}</div></div></div>`}
{const _r=renderLoc;renderLoc=function(){if(G&&G.web&&EV[mkNode().t])return renderEvLoc();return _r.apply(this,arguments)}}
{const _r=render0;render0=function(){if(G&&G.phase=='evt'&&G.evs)return renderEvt();const r=_r.apply(this,arguments);if(evAsks()){const a=document.getElementById('app');if(a&&a.insertAdjacentHTML)a.insertAdjacentHTML('beforeend',evMapHtml())}return r}}
{const _b=bt0;bt0=function(b){if(evAsks()){const m=/^tpk(\d+)$/.exec(b);if(m)evPick(+m[1]);return}
 if(b=='rmyes'&&G&&G.phase=='remove'&&G.rm>=0&&G.p.recs[G.rm]&&(G.rmMode=='rem'?evBound(G.p.recs[G.rm]):G.rmMode=='dup'&&LORE[G.p.recs[G.rm].id]=='Curse')){G.hubMsg=G.rmMode=='dup'?"A curse can't be copied.":"This curse can't be removed.";G.rm=-1;return render()}return _b.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(typeof b=='string'&&G&&G.web&&EV[(mkNode()||{}).t]){if(G.phase=='loc'&&b.startsWith('evs'))return evStart(b.slice(3));if(G.phase=='evt'&&/^ev[bkcput]/.test(b))return evBt(b);
  if(b=='hdone'&&G.phase=='loc'){const nd=mkNode();if(nd.used&&(nd.used.t))nd.done=1;G.phase='map';G.hubMsg='';return render()}}return _b.apply(this,arguments)}}
const EVTIP={captive:'Set him free or walk on. Few are grateful, but those few are worth it.',library:'Free. Read 5 pages one at a time and take one. A turned page is gone. One of them is a Legendary.',occult:'3 dark rituals, paid in max life. Each one costs more than the last. Do as many as you can bear.',fount:'Free. Drink for +6 life and +6 max life, or bathe to heal to full.',host:'Rest, take a gift, or send a champion to their games. Free; choose one.',oracle:'Free; choose one. Lift the fog from the whole map, see the guardian waiting at the end of this act and change it if you like, or take a scrying stone.',cache:'Free. A Rare or Legendary card, and something odd besides. Take what you like.',grave:'Free. 3 strong cards, each with its own curse. Take as many as you like.',den:'3 games of chance. Play each of them once, or leave them be.'};
{const _t=nodeTip;nodeTip=function(n){if(n&&EV[n.t]){const s=evSeen();return `<b>${evInfo(n.t)[0]}</b><br><i>${EV[n.t].n}</i><br>${n.t=='oracle'&&G.web.osw?'The guardian was changed. No one will say to whom.':n.t=='oracle'&&s?'The guardian is '+s+'. You may still change it, but you will not learn to whom.':EVTIP[n.t]+(n.done?'<br><i>You have already used this place.</i>':'')}`}
 const r=_t.apply(this,arguments);if(n&&n.t=='start'){const s=evSeen();if(s)return r+'<br><i>The Oracle named '+s+'.</i>'}return r}}
{const _t=thFxp;thFxp=function(c,L){if(c&&c.rec&&c.rec.bl)L.push('Blood Pact: costs 2 life instead of mana.');return _t.apply(this,arguments)}}
try{const st=document.createElement('style');st.id='pevt';st.textContent=`
.wn .evtag{position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);white-space:nowrap;font:700 13px/1 var(--fd);font-style:normal;color:#f6e7bd;background:#1a1108e0;border:1px solid #a8813f;border-radius:4px;padding:4px 7px;pointer-events:none;z-index:3}
.wn .evtag.off{opacity:.45}
.wn .evtag.qu{background:#5a1408e8;border-color:#e0a040}
html:not(.m3on) .wn .evtag.l{left:0;transform:none}html:not(.m3on) .wn .evtag.r{left:auto;right:0;transform:none}
html .wn.loc .mi:not(:has(img)){font-size:26px!important;color:#f6e7bd!important}
html:not(.ph) .mkov .big{padding:48px 90px}html:not(.ph) .mkov .lib:has(>.big){overflow:visible!important}
.bsx.one .hf{position:absolute!important;inset:0!important;width:100%!important;clip-path:none!important}.bsx.one .btx{left:0!important;right:0!important;width:min(720px,90vw)!important;margin:0 auto!important;text-align:center!important}.evora{display:flex;flex-direction:column;align-items:center;gap:14px;margin:14px}.evask{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.evorb{width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 35% 28%,#e9f6ff,#7fb2cf 30%,#2b5470 65%,#0c1c28);box-shadow:0 0 50px #7fc4e855}.evorb.off{filter:grayscale(.8) brightness(.6)}html.ph .evorb{width:90px;height:90px}.evme{color:#f0c96a;font-weight:700;margin-top:8px}.evgd .b{margin-top:8px}.dft .evgd{max-width:1180px!important;flex-wrap:nowrap}html.ph .evgd .b{font-size:10px}
.denov .dsub{text-align:center!important}.dencol{display:flex;flex-direction:column;align-items:center;gap:12px}.dmask{width:190px;height:266px;border-radius:12px;border:3px solid #8a6a30;background:#1d140b;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}.dmask:hover{border-color:#ffe9a8}.dmask u{font:700 54px var(--fd);color:#c8922e;text-decoration:none}html.ph .dmask{width:84px;height:118px}
.dwheel{position:relative;width:300px;height:300px;margin:26px auto 12px}.dwheel .dw{width:100%;height:100%;box-sizing:border-box;border-radius:50%;border:8px solid #7a5a26;background:conic-gradient(from -22.5deg,#6e1f16 0 45deg,#c8922e 0 90deg,#6e1f16 0 135deg,#c8922e 0 180deg,#6e1f16 0 225deg,#ffe9a8 0 270deg,#6e1f16 0 315deg,#c8922e 0);transform:rotate(var(--to));animation:denspin 2.8s cubic-bezier(.12,.7,.1,1)}
.dwheel b{position:absolute;left:50%;top:50%;font:700 24px var(--fd);color:#fff;text-shadow:0 2px 3px #000;transform:translate(-50%,-50%) rotate(var(--r)) translateY(-104px)}.dwheel u{position:absolute;left:50%;top:-16px;margin-left:-13px;border:13px solid transparent;border-top:24px solid #f6e7bd}
@keyframes denspin{from{transform:rotate(0)}}@keyframes denshow{from,96%{opacity:0}}.denov.spin .ovt,.denov.spin .dsub{animation:denshow 2.9s}html.rmo .denov *{animation:none!important}
.ddice{display:flex;gap:60px;margin:26px}.ddice div{display:flex;gap:12px;align-items:center}.ddice span{font:700 16px var(--fd);color:#f3e2b0;margin-right:6px}.ddice i{width:62px;height:62px;border-radius:10px;background:#efe4c6;color:#2a1a08;font:700 34px/62px var(--fd);text-align:center;box-shadow:0 6px 12px #000a}
.dcups{display:flex;gap:50px;margin:34px}.dcups button{width:120px;height:140px;border:0;cursor:pointer;background:linear-gradient(90deg,#5a3a16,#b98a44 40%,#6b4619);clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}.dcups button:hover{filter:brightness(1.3)}
.dpot{width:150px;height:150px;margin:26px auto;border-radius:50%;font:700 76px/150px var(--fd);text-align:center;color:#3a2206;background:radial-gradient(circle at 35% 30%,#ffe9a8,#c8922e 62%,#7a5214)}
html.ph .dwheel{width:170px;height:170px;margin:14px auto 4px}html.ph .dwheel b{font-size:14px;transform:translate(-50%,-50%) rotate(var(--r)) translateY(-56px)}html.ph .dpot{width:80px;height:80px;font-size:40px;line-height:80px;margin:8px auto}
.evw{position:relative}.evo{text-align:center;font:700 14px var(--fd);color:#f3e2b0;margin-top:4px}
.cd i.blc{color:#ffe3c4!important;text-shadow:0 1px 1px #000,0 0 3px #000,0 0 5px #000!important;background:none!important;isolation:isolate}.cd i.blc::before{content:'';position:absolute;z-index:-1;left:50%;top:54%;width:1.95em;height:2.2em;transform:translate(-50%,-50%);background:url(art/game/places/rit_seal.webp) center/100% 100%;pointer-events:none}.loc-event{justify-content:safe center!important}.evlib{display:flex;flex-direction:column;align-items:center;gap:10px}.evlib .hub{display:flex;gap:12px}.evpg{font-family:var(--fd);letter-spacing:.08em;color:#e9d9ae}.evlc{zoom:1.35}html.ph .evlc{zoom:1}@media (max-height:480px){.evlc{zoom:1}}.evloot{display:flex;gap:44px;justify-content:center;align-items:flex-start}.evit{position:relative;display:flex;flex-direction:column;align-items:center;gap:12px}.evit.tk .evc1,.evit.tk .evcu{opacity:.3}.evcu{zoom:.62;text-align:center}.evcu .evo{font-size:22px}html.ph .evloot{gap:14px}html.ph .evit{gap:5px}html.ph .evloot.gr .evit{display:grid;grid-template-columns:auto auto;align-items:center;justify-items:center;gap:5px 8px}html.ph .evloot.gr .evit>.b{grid-column:1/3}html.ph .evcu .evo{max-width:110px;line-height:1.1}@media (max-height:480px){.evloot{gap:14px}.evit{gap:5px}.evloot.gr .evit{display:grid;grid-template-columns:auto auto;align-items:center;justify-items:center;gap:5px 8px}.evloot.gr .evit>.b{grid-column:1/3}.evcu .evo{max-width:110px;line-height:1.1}}
html.ph .wn .evtag{font-size:10px;padding:2px 4px;bottom:-14px}
`;document.body.appendChild(st)}catch(e){}
"""
out = out[:out.rindex("</script>")] + _JSEV + "\n</script>" + out[out.rindex("</script>")+9:]
