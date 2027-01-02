# patch_events3 (Ben, 2026-12-31): six more map events: the Fallen Star, the Feast of the Gods, the River of Forgetting, the Loyal Companion, the Oath Stone
# and the Four Winds. They have no paintings yet: plain screens, and signs instead of pictures.
# TO BALANCE: every number is in E3N below; the cards are the st* and cp* rows; how often each one comes is p in EV (see patch_events, evMix).
# What is kept: G.fst3 {bread,wine,honey} and G.cmp {n: nature, l: level} for the journey; G.web.wind (the last wind), G.web.fr (free things left) and G.web.oath {k,n,st} for this land only.
# Test: ut104_events3.js. Runs after patch_occult and patch_upcap.
def _e3(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_events3',out.count(a),a[:90]);out=out.replace(a,b)
# Ben, 2027-01-02: Star, Feast, River and Companion approved (star cards to be balanced later); wine 2 turns; three animals per hero; the winds redesigned
# (abilities, no plain power or health, two to each direction); the Oath Stone is put off: built and tested, but OATHON=0 keeps it off the map.
# the winds (Ben, 2027-01-02, third pass): they change the map and never a fight. East: an event you used can be used again, any of them. South: 1 of 3 events that are
# not in this land, drawn by their own chances, comes to where you beat an opponent. West: the next 2 things you would pay actions for are free. North: one opponent,
# an elite too, is blown away: a victory without rewards.


# the West wind: what you would pay actions for is free (acN: what you can afford, acPay: pay)
for _a,_b,_k in [("if(nd.t!='camp'||G.act<1||","if(nd.t!='camp'||acN()<1||",1),("if(nd.t!='craft'||G.act<1)","if(nd.t!='craft'||acN()<1)",2),("u.d||G.act<1)","u.d||acN()<1)",1),("u.u||G.act<1)","u.u||acN()<1)",1),
 ("if(G.act<cs)","if(acN()<cs)",1),("u.d=1;G.act-=cs}else{p.recs.splice(G.rm,1);G.act--}}","u.d=1;acPay(cs)}else{p.recs.splice(G.rm,1);acPay(1)}}",1),("u.h=(u.h||0)+1;G.act--;","u.h=(u.h||0)+1;acPay(1);",1),
 ("r.k++;u.u=1;G.act--;","r.k++;u.u=1;acPay(1);",1),("else{G.act--;G.phase='loc'}G.dr=0;","else{acPay(1);G.phase='loc'}G.dr=0;",1),("return render()}G.act--;G.phase='loc';G.dr=0;","return render()}acPay(1);G.phase='loc';G.dr=0;",1),
 ("no=n<1?' disabled':''","no=acN()<1?' disabled':''",1),("G.hubMsg||(n<1?'You have no","G.hubMsg||(acN()<1?'You have no",1),("=='R'&&G.act<2)","=='R'&&acN()<2)",1),("G.act-=(d.ap||1);","acPay(d.ap||1);",1),("if(G.act<ap)return","if(acN()<ap)return",1),
 ("G.hubMsg||(n<1&&!u.t?","G.hubMsg||(acN()<1&&!u.t?",1),("()=>G.act<1?'You need 1 action","()=>acN()<1?'You need 1 action",1),("denMark(g);G.act--;","denMark(g);acPay(1);",1)]:_e3(_a,_b,_k)
# the Feast's wine: more mana on the first turns
_e3("p.mana=(dfMp(p)||2)+ftMana()+","p.mana=(dfMp(p)||2)+ftMana()+e3Wine()+")
# the Heart of the Star strikes at the end of your turn
_e3("G.endstep=0;thEnd(G.p);","G.endstep=0;e3End(G.p);thEnd(G.p);")
# the new places have no model of their own yet: on the painted map they borrow one, and carry their sign and name
_e3("fates:'altar',armory:'craft',godsend:'camp'})","fates:'altar',armory:'craft',godsend:'camp',star:'altar',feast:'market',river:'altar',comp:'camp',oath:'altar',winds:'altar'})")
_JSE3=r"""
/* ===== patch_events3: six more events ===== */
const E3N={
 star:{life:10},                                   /* the Life wish: max life */
 feast:{bread:2,wine:1,wineTurns:2,honeyMax:1,honeyHeal:5,meatMax:8}, /* always these four gifts; only the meat heals you at once (Ben, 2027-01-02). Cards at the start; extra mana, on how many of your first turns; after each victory */
 river:{min:8},                                    /* cards that must stay in the deck */
 comp:{grow:1,draw:1},                             /* +1/+1 on meeting it again; cards the clever one brings */
 oath:{haste:2,hasteAct:3,patience:2,hardMax:5,few:2,fewCut:3,gloryAct:4,pilgrim:5},
 wind:{free:2,show:3}};                            /* West: things that are free; South: events to choose from */
var COMPON=0,WINDSON=0;                            /* Ben, 2027-01-02: Star, Feast and River go live first; 1 puts the Loyal Companion and the Four Winds on the map */
var OATHON=0;                                      /* 1 puts the Oath Stone on the map */
/* ---- the cards ---- */
Object.assign(D,{
stblade:['Starforged Blade',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +4/+3 and Flying.','🌠','N'],
stchild:['Child of the Star',2,'C',4,4,'w','Ward. When it enters, draw 2 cards.','🌟','N',2],
stheart:['Heart of the Star',1,'E',0,0,'','At the end of your turn, deal 1 damage to your opponent and each opposing army member.','☄️','N']});
AMU.stblade={eq:1,p:4,h:3,k:'f'};ETB.stchild=s=>draw(s,2);
const E3ST=['stblade','stchild','stheart'];E3ST.forEach(k=>{RAR[k]='L';EVO.add(k)});Object.assign(LORE,{stblade:'Item',stchild:'Starborn',stheart:'Modifier'});
try{Object.assign(LB.cards,{stblade:'The smith had one night before the metal cooled for good. He never made anything else worth keeping.',stchild:'It walked out of the crater barefoot and asked what the ground was called.',stheart:'It has been falling for longer than there have been eyes to see it, and it is still hot.'})}catch(e){}
function e3End(s){const n=s&&s.bf?s.bf.filter(c=>isId(c,'stheart')).length:0;if(!n)return;const o=oppOf(s);o.life-=n;cr(o).forEach(c=>{c.dmg+=n});log('The Heart of the Star burns: '+n+' damage to the opponent and each opposing army member.');sweep()}
/* the companion: three animals for each hero, one of each kind. It has no record, so it earns no prestige and is never part of the deck */
const CPN={fierce:{a:3,d:2,f:'b',t:'Bulldoze. '},steady:{a:1,d:5,f:'',t:''},clever:{a:1,d:2,f:'',t:'You draw '+(E3N.comp.draw>1?E3N.comp.draw+' extra cards':'1 extra card')+' at the start of each fight. '}},
 CPH={ody:{fierce:['Xanthos, the Talking Horse','🐎'],steady:['Argos','🐕'],clever:["Athena's Little Owl",'🦉']},
  odin:{fierce:['Geri','🐺'],steady:['Saehrimnir the Boar','🐗'],clever:['Ratatoskr the Squirrel','🐿️']},
  wukong:{fierce:['Mountain Leopard','🐆'],steady:['White Dragon Horse','🐴'],clever:['The Little Monkey','🐒']},
  thoth:{fierce:['The Great Cat of Heliopolis','🐈'],steady:['Sacred Hippo','🦛'],clever:['The Sacred Baboon','🐵']}};
for(const h in CPH)for(const n in CPN){const id='cp'+h+n[0],X=CPN[n];D[id]=[CPH[h][n][0],1,'C',X.a,X.d,X.f,X.t+'It starts every fight on your battlefield.',CPH[h][n][1],'N',1];TOKE.push(id);LORE[id]='Companion';EVO.add(id)}
const cpHs=()=>CPH[G.ch]||CPH.ody,cpId=n=>'cp'+(CPH[G.ch]?G.ch:'ody')+n[0],cpNm=n=>cpHs()[n||G.cmp.n][0];
function cpCard(n,l){const c=mk(cpId(n));c.pa+=l;c.pd+=l;return c}
/* ---- the places ---- */
Object.assign(EV,{star:{n:'Fallen Star',ring:3,p:.15},feast:{n:'Feast of the Gods',ring:2,p:.15},river:{n:'River of Forgetting',ring:1,p:.15},comp:{n:'Loyal Companion',ring:1,p:.3,ok:()=>!!COMPON},oath:{n:'Oath Stone',ring:1,p:.57,ok:()=>!!OATHON},winds:{n:'Four Winds',ring:3,p:.57,ok:()=>!!WINDSON}});
const E3T=['star','feast','river','comp','oath','winds'];
Object.assign(LOCN,{star:['🌠','Fallen Star'],feast:['🍷','Feast of the Gods'],river:['🌊','River of Forgetting'],comp:['🐾','Loyal Companion'],oath:['🪨','Oath Stone'],winds:['💨','Four Winds']});
Object.assign(EVTIP,{star:'Free. Make one wish: a Legendary found nowhere else, an upgrade for every Common card in your deck, or a much longer life.',feast:'Free. Take one of four gifts, for the whole journey.',river:'Free. Remove as many cards from your deck as you like.',comp:'Free. An animal joins you, and starts every fight on your battlefield.',oath:'Free. Swear 1 of 3 oaths. Keep it, and you are rewarded. Break it, and you only lose the reward.',winds:'Free. Let one wind out: use an event again, bring a new one here, pay no actions for a while, or blow an opponent away.'});
Object.assign(EVR,{
star:{ody:["Phaethon's Fall",'He drove the chariot of the sun for one morning. Something of it is still burning here.'],odin:['A Spark from Muspelheim','The gods made the stars from sparks of the fire world. This one came loose.'],wukong:['A Star of the Northern Dipper','There are six lights in the Dipper tonight. The seventh is lying in this field.'],thoth:['The Benben Stone','It fell on the first hill of the world, and the priests have kept it warm.'],act3:['The Star Wormwood','It fell burning like a torch, and the rivers turned bitter. It has one kindness left.']},
feast:{ody:['The Table of Olympus','No mortal has a seat here. Tonight somebody has pulled out a chair.'],odin:['The Benches of Valhalla','The boar is roasted every night and is whole again by morning. There is room on the bench.'],wukong:["The Queen Mother's Peach Banquet",'The last time, you were not invited and ate everything. This time there is a place with your name.'],thoth:['The Table of Ra','The boat of the sun has stopped, and the gods are eating on the shore.'],act3:['The Great Supper','The invitation went out to the highways and the hedges, and so it reached you.']},
river:{ody:['The River Lethe','One mouthful and the dead forget their own names. You can choose what to forget.'],odin:['The Heron of Forgetfulness','It hovers over the ale and steals the minds of men. It takes only what you hold up to it.'],wukong:["Old Lady Meng's Soup",'She gives every soul a bowl before it is born again. She lets you decide how deep to drink.'],thoth:['The Waters of Nun','Everything came out of this water, and anything can go back into it.'],act3:['The Waters of Jordan','People go down into it carrying a great deal, and come up with less.']},
comp:{ody:["The Swineherd's Yard",'Eumaeus says his animals have been watching this road for days. One of them wants to go with you.'],odin:['The Beasts of the Hall','They slipped out of the gate behind you. Only one can come along.'],wukong:['The Beasts of Flower Fruit Mountain','They walked all this way to find their king. Only one can stay with him.'],thoth:['The Temple Animals','They are fed before the priests are. This morning they left the bowl and followed you.']},
oath:{ody:['The Oath by the Styx','Even the gods keep their word when they swear by this water.'],odin:['The Oath Ring','It is red with the blood of the last man who swore on it, and he kept his word.'],wukong:['The Oath before Heaven','Burn the incense, say it out loud, and Heaven writes it down.'],thoth:["The Hall of Ma'at",'Your heart will be weighed one day. What you say here will be in it.'],act3:['The Stone of Witness','Joshua set it up under an oak and said: this stone has heard everything.']},
winds:{ody:['The Bag of Aeolus','Four winds in one leather bag. He asks you to open it a little more carefully this time.'],odin:['The Four Dwarves','North, South, East and West hold up the corners of the sky. One of them will let go for a moment.'],wukong:['The Wind Grandmother','She sits on her sack and grumbles. For you she will loosen one string.'],thoth:['The Breath of Shu','He holds the sky away from the earth, and breathes out when he is asked politely.'],act3:['The Four Angels','They stand at the four corners of the earth and hold back the winds. One turns to look at you.']}});
EVR.comp.act3=EVR.comp.ody;
/* the companion is the hero's own animal in every land */
{const _i=evInfo;evInfo=function(t){return t=='comp'&&G&&EVR.comp[G.ch]?EVR.comp[G.ch]:_i.apply(this,arguments)}}
/* ---- the winds: each does one thing to this land, and nothing in a fight ---- */
const E3W=E3N.wind,WDG={east:'East wind',south:'South wind',west:'West wind',north:'North wind'},
 WDT={east:()=>'An event you used in this land can be used again',south:()=>'Choose 1 of '+E3W.show+' new events. It comes to where you beat an opponent',west:()=>'The next '+E3W.free+' things you would pay actions for in this land are free',north:()=>'Blow away an opponent you have found, even an elite. A victory without rewards'};
function acN(){return G&&G.web&&G.web.fr>0?99:G.act}
function acPay(n){if(G.web&&G.web.fr>0)G.web.fr--;else G.act-=n}
/* only opponents you have found: what still lies in the fog is not given away (Ben, 2027-01-02) */
function wdSeen(n){if(!evFog()||G.web.lit!=null)return true;const v=window.__m3&&window.__m3.sees&&window.__m3.sees(n.id);if(v!=null)return v;const b=new Set([0,G.pos]);for(const k in G.trail||{})k.split('-').forEach(i=>b.add(+i));return b.has(n.id)||n.adj.some(i=>b.has(i))||G.web.mark===n.id}
const wdUsed=()=>G.web.nodes.filter(n=>EV[n.t]&&n.id!=G.pos&&(n.done||n.used&&n.used.t)),wdFoes=()=>G.web.nodes.filter(n=>n.t=='fight'&&!n.cleared&&wdSeen(n)),
 wdFree=()=>{const me=mkNode(),d=n=>Math.hypot(n.x-me.x,n.y-me.y);return G.web.nodes.filter(n=>n.t=='fight'&&n.cleared&&!n.el).sort((a,b)=>d(a)-d(b))},
 wdP=k=>k=='occult'?OCP:EV[k].p,wdNew=()=>Object.keys(EV).filter(k=>!G.web.nodes.some(n=>n.t==k)&&(!EV[k].ok||EV[k].ok())&&(k!='occult'||!evMet()));
/* South: the same chances as on a new map, one after the other; kept, so that looking twice shows the same three */
function wdThree(nd){if(!nd.so){let L=wdNew();nd.so=[];while(L.length&&nd.so.length<E3W.show){let x=Math.random()*L.reduce((s,k)=>s+wdP(k),0),i=0;while(i<L.length-1&&(x-=wdP(L[i]))>=0)i++;nd.so.push(L[i]);L.splice(i,1)}}return nd.so}
const wdWhy={east:()=>wdUsed().length?'':'You have not used another event here yet.',south:()=>!wdFree().length?'You have not beaten a regular opponent here yet.':wdNew().length?'':'Every event is here already.',west:()=>'',north:()=>wdFoes().length?'':'You have found nobody here who is still standing.'};
/* what there is to choose from: [node or kind, name, what it is, picture] */
const wdEvL=(k,n)=>[n||k,evInfo(k)[0],EV[k].n+'. '+(EVTIP[k]||''),LOCN[k][0]+(NMD[RLM()]==null||RLM()=='act3'?'':`<img src="art/game/places/${RLM()}_${k}.webp" alt="" draggable="false" onerror="this.remove()">`)];
function wdList(g){if(g=='east')return wdUsed().map(n=>wdEvL(n.t,n));if(g=='south')return wdThree(mkNode()).map(k=>wdEvL(k));return wdFoes().map(n=>{const f=fo(n.o);return [n,f.n,n.el?'Elite':'Opponent',NMED(n)||f.ic]})}
const WDQ={east:'Which event do you want to use again?',south:'Which event do you want in this land?',north:'Who gets blown away?'};
/* a spot made new: only what the map gave it stays. The land is a new object, so the painted map is drawn again */
function wdFresh(n,t){const q={id:n.id,t,x:n.x,y:n.y,adj:n.adj,used:{}};if(n.on)q.on=n.on;G.web.nodes[n.id]=q;G.web={...G.web}}
function wdBlow(g,i){const nd=mkNode(),L=g=='west'?[]:wdList(g),x=L[i];if(nd.used.t||wdWhy[g]()||g!='west'&&!x)return render();G.web.wind=g;let m;
 if(g=='west'){G.web.fr=(G.web.fr||0)+E3W.free;m=WDT.west()+'.'}
 if(g=='east'){if(x[0].t=='oracle'&&G.web.osw){G.web.osw=0;G.web.orc=null}/* who waits was changed: ask again */wdFresh(x[0],x[0].t);m=x[1]+' can be used again.'}
 if(g=='south'){const k=x[0],to=wdFree()[0];wdFresh(to,k);G.web.ev=G.web.ev.concat(k);if(k=='occult')G.web.oc=1;m=x[1]+' has come to this land, where you beat '+fo(to.o).n.replace(/^The /,'the ')+'.'}
 if(g=='north'){const n=x[0],h=G.mkHunt&&!n.el&&n.o==G.mkHunt.o;n.cleared=1;n.blown=1;G.fi++;if(h)G.mkHunt=0;m=x[1]+(/s$/.test(x[1])?' are':' is')+' gone with the wind. You have '+G.fi+' victor'+(G.fi==1?'y':'ies')+' in this land.'+(h?' The hunt is off.':'');
  if(G.fi>=FLOORS&&!G.gift){G.gift=1;G.act+=2}/* the gift for the fourth victory point: the map says it was given */}
 evEnd(m)}
{const _e=enter;enter=function(s,c){const r=_e.apply(this,arguments);if(G&&G.p&&s===G.p)e3Cnt();return r}}
/* ---- the feast ---- */
const e3F=k=>(G&&!G.hs&&!G.tut&&!G.sbx&&G.fst3&&G.fst3[k])||0;
function e3Wine(){return G.turn>=1&&G.turn<=E3N.feast.wineTurns?E3N.feast.wine*e3F('wine'):0}
/* ---- the oaths: one of each kind on the stone ---- */
const E3O=E3N.oath,acts=n=>n+' action point'+(n==1?'':'s');
const e3El=()=>G.web.nodes.filter(n=>n.el&&n.cleared).length,e3Ev=()=>G.web.nodes.filter(n=>EV[n.t]&&n.t!='oath'&&(n.done||n.used&&n.used.t)).length,e3Rest=()=>G.web.nodes.reduce((s,n)=>s+(n.t=='camp'&&n.used&&n.used.h||0),0),e3Left=()=>G.web.nodes.filter(n=>n.t=='fight'&&!n.cleared).length;
const OAT={
 haste:{g:0,n:'Haste',t:()=>'Win your next '+E3O.haste+' fights without stopping at any place on the way',r:()=>acts(E3O.hasteAct),ok:()=>e3Left()>=E3O.haste},
 patience:{g:0,n:'Patience',t:()=>'Your opponents go first in your next '+E3O.patience+' fights, and you win them',r:()=>'You go first against the guardian of this land',ok:()=>e3Left()>=E3O.patience},
 hard:{g:1,n:'Hardship',t:()=>'Heal at no campfire in this land from now on',r:()=>'+'+E3O.hardMax+' life and max life when you face the guardian',ok:()=>1},
 few:{g:1,n:'The Few',t:()=>'Win a fight in this land without ever having more than '+E3O.few+' army members',r:()=>'Remove up to '+E3O.fewCut+' cards from your deck',ok:()=>G.p.recs.length>6},
 glory:{g:2,n:'Glory',t:()=>'Defeat both elites in this land',r:()=>acts(E3O.gloryAct),ok:()=>e3El()<2},
 pilgrim:{g:2,n:'The Pilgrim',t:()=>'Use '+E3O.pilgrim+' other events in this land',r:()=>'Copy a card in your deck',ok:()=>e3Ev()<E3O.pilgrim}};
function e3Oaths(nd){if(!nd.oa)nd.oa=[0,1,2].map(g=>{const L=Object.keys(OAT).filter(k=>OAT[k].g==g),A=L.filter(k=>OAT[k].ok());return mkAny(A.length?A:L)});return nd.oa}
const oaNow=()=>G&&!G.hs&&!G.tut&&G.web&&G.web.oath&&G.web.oath.st=='on'?G.web.oath:null;
function oaBreak(){const o=oaNow();if(!o)return;o.st='broken';G.hubMsg='Your oath is broken: '+OAT[o.k].n+'. The reward is lost, and nothing else.';log(G.hubMsg)}
function oaKeep(){const o=oaNow();if(!o)return;o.st='kept';const k=o.k,X=OAT[k];
 /* actions won from the guardian are for the next land */
 if(k=='haste'||k=='glory'){const n=k=='haste'?E3O.hasteAct:E3O.gloryAct;if(G.boss)G.oaA=(G.oaA||0)+n;else G.act+=n}
 if(k=='patience')G.web.oaf=1;if(k=='hard'){G.p.max+=E3O.hardMax;G.p.life+=E3O.hardMax}if(k=='few')G.oaR='rm';if(k=='pilgrim')G.oaR='cp';
 G.oaM='You kept your oath: '+X.n+'. '+X.r()+'.';log(G.oaM)}
/* what the opponent's first turns and yours do to the wheel */
const oaFst=()=>!G||G.hs||G.tut||!G.web?0:G.boss?(G.web.oaf?1:0):oaNow()&&oaNow().k=='patience'?-1:0;
{const _o=ftOdds;ftOdds=function(){const f=['loc','evt'].includes(G&&G.phase)?0:oaFst();return f>0?100:f<0?0:_o.apply(this,arguments)}}
function e3Cnt(){if(G&&G.p&&G.p.bf)G.mx3=Math.max(G.mx3||0,cr(G.p).length)}
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);e3Cnt();return r}}
/* a fight is won, once: the honey, and what it does for the oath */
function e3Win(){const p=G.p,h=e3F('honey');if(h){p.max+=E3N.feast.honeyMax*h;p.life=Math.max(p.life,Math.min(healCapX(p),p.life+E3N.feast.honeyHeal*h));log('Honey from the feast: +'+E3N.feast.honeyMax*h+' max life, and you heal.')}
 const o=oaNow();if(!o)return;
 if(o.k=='haste'&&++o.n>=E3O.haste)oaKeep();else if(o.k=='patience'){if(!G.boss&&++o.n>=E3O.patience)oaKeep()}
 else if(o.k=='few'){if((G.mx3||0)<=E3O.few)oaKeep()}else if(o.k=='glory'){const nd=mkNode();if(!G.boss&&e3El()+(nd&&nd.el&&!nd.cleared?1:0)>=2)oaKeep()}}
{const _c=chk;chk=function(){const r=_c.apply(this,arguments);try{if(G&&G.e&&G.p&&!G.hs&&!G.tut&&!G.sbx&&G.e.life<=0&&['kleos','victory','a3front'].includes(G.phase)&&!G.e.w3){G.e.w3=1;e3Win()}}catch(e){}return r}}
{const _f=fight;fight=function(){if(G&&G.p){G.mx3=0;if(G.boss&&oaNow()&&oaNow().k=='hard')oaKeep()}return _f.apply(this,arguments)}}
for(const n of ['startAct2','startAct3']){const f=n=='startAct2'?startAct2:startAct3,g=function(){const r=f.apply(this,arguments);if(G.oaA){G.act+=G.oaA;G.oaA=0;render()}return r};if(n=='startAct2')startAct2=g;else startAct3=g}
/* the opening deal: the companion is already there, then the cards */
{const _d=ftDeal;ftDeal=function(){const r=_d.apply(this,arguments);if(G.hs||G.tut||G.sbx)return r;const p=G.p,b=E3N.feast.bread*e3F('bread');
 if(G.cmp){enter(p,cpCard(G.cmp.n,G.cmp.l||0));if(G.cmp.n=='clever')draw(p,E3N.comp.draw);ledNote(p,cpNm()+' is at your side')}
 if(b){draw(p,b);ledNote(p,'Bread from the feast: '+b+' extra cards')}
 return r}}
/* ---- what each place offers ---- */
{const _o=evOpts;evOpts=function(nd){if(!E3T.includes(nd.t))return _o.apply(this,arguments);const p=G.p,F=E3N.feast,N='Nothing';
 if(nd.t=='star')return[['power','Power',N,'Choose 1 of 3 Legendaries found nowhere else',''],['mast','Mastery',N,'Upgrade every Common card in your deck once',e3Com().length?'':'You have no Common card that can be upgraded.'],['life','Life',N,'+'+E3N.star.life+' max life, and heal to full','']];
 if(nd.t=='feast')return[['bread','Bread',N,'Draw '+F.bread+' extra cards at the start of every fight',''],['wine','Wine',N,F.wine+' extra mana on each of your first '+F.wineTurns+' turns, in every fight',''],['honey','Honey',N,'After every victory, +'+F.honeyMax+' max life and heal '+F.honeyHeal,''],['meat','Meat',N,'+'+F.meatMax+' max life, and heal to full','']];
 if(nd.t=='river')return[['drink3','Drink',N,'Remove as many cards as you like, even curses that can\'t be removed anywhere else. You must keep '+E3N.river.min,p.recs.length<=E3N.river.min?'Your deck is too small.':'']];
 if(nd.t=='comp')return G.cmp?[['again','Welcome '+cpNm()+' back',N,cpNm()+' gets +'+E3N.comp.grow+'/+'+E3N.comp.grow+' for the rest of the journey','']]:Object.keys(CPN).map(k=>['n'+k,cpNm(k),N,CPN[k].a+'/'+CPN[k].d+'. '+CPN[k].t+'It starts every fight on your battlefield','']);
 if(nd.t=='oath')return e3Oaths(nd).map(k=>['o'+k,OAT[k].n,OAT[k].t(),OAT[k].r(),OAT[k].ok()?'':'You can no longer swear this.']);
 return Object.keys(WDG).map(g=>['g'+g,WDG[g],N,WDT[g](),wdWhy[g]()])}}
const e3Com=()=>G.p.recs.filter(r=>RAR[r.id]=='C'&&mkUpgable(r));
{const _s=evStart;evStart=function(k){const nd=mkNode(),p=G.p;if(!E3T.includes(nd.t))return _s.apply(this,arguments);const u=nd.used||(nd.used={}),o=evOpts(nd).find(x=>x[0]==k);if(u.t||!o||o[4])return render();
 if(k=='power')return evGo({e3:'st'});
 if(k=='mast'){const L=e3Com();for(const r of L){const j=sh(upgOpts(r))[0];KO[j][1](r);r.k++}return evEnd(L.length+' Common card'+(L.length==1?' is':'s are')+' upgraded.')}
 if(k=='life'){p.max+=E3N.star.life;p.life=Math.max(p.life,p.max);return evEnd('You gain '+E3N.star.life+' max life. You now have '+p.life+'/'+p.max+' life.')}
 if(k=='meat'){p.max+=E3N.feast.meatMax;p.life=Math.max(p.life,p.max);return evEnd('You gain '+E3N.feast.meatMax+' max life. You now have '+p.life+'/'+p.max+' life.')}
 if(nd.t=='feast'){const f=G.fst3||(G.fst3={});f[k]=(f[k]||0)+1;return evEnd('The '+o[1].toLowerCase()+' goes with you. '+o[3]+'.')}
 if(k=='drink3')return evGo({e3:'rm',max:p.recs.length-E3N.river.min,sel:[],river:1});
 if(k=='again'){G.cmp.l=(G.cmp.l||0)+E3N.comp.grow;return evEnd(cpNm()+' is stronger than you remember: +'+G.cmp.l+'/+'+G.cmp.l+' in all.')}
 if(nd.t=='comp'){G.cmp={n:k.slice(1),l:0};return evEnd(cpNm()+' will start every fight at your side.')}
 if(nd.t=='oath'){G.web.oath={k:k.slice(1),n:0,st:'on',c:e3Rest()};return evEnd('You swear it. '+o[2]+'. The reward: '+o[3]+'.')}
 if(k=='gwest')return wdBlow('west');evGo({e3:'wd',g:k.slice(1)})}}
/* ---- choosing cards: st = a card of the star, rm = remove (the river, The Few), cp = copy (The Pilgrim). The last two may open on the map, so they never ask what place this is ---- */
const e3On=()=>!!(G&&G.phase=='evt'&&G.evs&&G.evs.e3),e3Cp=r=>LORE[r.id]!='Curse'&&RAR[r.id]!='L'&&!evOnly(r);
function e3Map(m){G.evs=0;G.lib=0;G.phase='map';G.hubMsg=m||'';render()}
function e3Bt(b){const S=G.evs,p=G.p,i=+b.slice(3);
 if(S.e3=='wd'){if(b=='evb'){G.evs=0;G.phase='loc';return render()}if(b.startsWith('evp'))wdBlow(S.g,i);return}
 if(S.e3=='st'){if(b=='evb'){G.evs=0;G.phase='loc';return render()}const id=b.startsWith('evp')&&E3ST[i];if(!id)return;p.recs.push(nrMk(id));return evEnd(D[id][0]+' joins your deck.')}
 if(S.e3=='rm'){if(b.startsWith('evc')){const r=p.recs[i];if(!r||!S.river&&evBound(r))return;const j=S.sel.indexOf(i);if(j>=0)S.sel.splice(j,1);else if(S.sel.length<S.max)S.sel.push(i);return render()}
  if(b=='evb'){if(S.river){G.evs=0;G.phase='loc';return render()}return e3Map()}
  if(b!='evk'||!S.sel.length)return;const n=S.sel.length;p.recs=p.recs.filter((r,j)=>!S.sel.includes(j));const m=n+' card'+(n==1?' is':'s are')+' gone for good. '+p.recs.length+' are left.';return S.river?evEnd(m):e3Map(m)}
 if(S.e3=='cp'){if(b=='evb')return e3Map();const r=b.startsWith('evc')&&p.recs[i];if(!r||!e3Cp(r))return;p.recs.push({...r});return e3Map('There are two of '+D[r.id][0]+' now.')}}
function e3Render(){const S=G.evs,p=G.p,B=(b,t,d)=>`<button class="b" data-b="${b}"${d?' disabled':''}>${t}</button>`,all=()=>p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c));let ttl,sub,h;
 if(S.e3=='wd')return void(document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market loc-event" style="--locbg:linear-gradient(#24343a,#0c1418)"><div class="ovt locttl mkttl">${WDG[S.g]}</div><div class="dsub mkline">${WDQ[S.g]}</div><div class="wll">${wdList(S.g).map((x,j)=>`<button class="wli" data-b="evp${j}"><span class="wlp">${x[3]}</span><span><b>${x[1]}</b><i>${x[2]}</i></span></button>`).join('')}</div><div class="hub">${B('evb','Back')}</div></div>`)
 else if(S.e3=='st'){ttl='Choose one card';sub='Each is found nowhere else. '+B('evb','Back');h=E3ST.map((id,j)=>`<div class="rmw mkw" data-b="evp${j}">${card(mk(id),'v:'+j)}</div>`).join('')}
 else if(S.e3=='rm'){const n=S.sel.length;ttl=S.river?'What do you want to forget?':'The Few: remove up to '+S.max+' cards';sub=(S.river?n+' chosen. '+(p.recs.length-n)+' stay, and at least '+E3N.river.min+' must. ':'')+B('evk',n?'Remove '+n:'Remove',!n)+' '+B('evb',S.river?'Back':'Keep them all');
  h=all().map(x=>{const on=S.sel.includes(x.i);return `<div class="rmw mkw evw${on?' on':''}"${!S.river&&evBound(x.r)?' style="opacity:.35"':` data-b="evc${x.i}"`}>${card(x.c,'v:'+x.i)}${on?'<div class="evo">Goes</div>':''}</div>`}).join('')}
 else{ttl='The Pilgrim: which card do you want twice?';sub='Not Legendary cards, event cards or curses. '+B('evb','None');h=all().map(x=>`<div class="rmw mkw"${e3Cp(x.r)?` data-b="evc${x.i}"`:' style="opacity:.35"'}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub}</div></div></div>`}
{const _b=bt0;bt0=function(b){if(e3On())return e3Bt(b);const r=_b.apply(this,arguments);
 try{const o=oaNow(),nd=G&&G.web&&mkNode();if(o){if(o.k=='haste'&&G.phase=='loc'&&nd.t!='oath')oaBreak();else if(o.k=='hard'&&e3Rest()>o.c){oaBreak();render()}else if(o.k=='pilgrim'&&['map','loc'].includes(G.phase)&&e3Ev()>=E3O.pilgrim){oaKeep();render()}}}catch(e){}return r}}
{const _r=render0;render0=function(){if(G&&G.p&&G.web&&!G.hs&&!G.tut){
  if(G.phase=='map'&&!G.evs&&!G.mkPend&&!G.ask){if(G.oaM){G.hubMsg=G.oaM;G.oaM=''}
   if(G.oaR){const w=G.oaR;G.oaR=0;const ok=w=='rm'?G.p.recs.length>6:G.p.recs.some(e3Cp);if(ok){G.evs={e3:w,sel:[],max:Math.min(E3O.fewCut,G.p.recs.length-6)};G.phase='evt';G.lib=0;if(typeof botE3Pick=='function')return botE3Pick()}}}
  if(e3On())return e3Render()}
 return _r.apply(this,arguments)}}
/* no pictures yet: the sign itself on the map */
{const _t=evTag;evTag=function(n){const h=_t.apply(this,arguments);return n&&E3T.includes(n.t)&&!/ qu/.test(h)?h.replace('evtag','evtag e3t').replace('">','">'+LOCN[n.t][0]+' '):h}}
{const _n=NMED;NMED=function(n){return n&&E3T.includes(n.t)?'':_n.apply(this,arguments)}}
/* ---- what goes with you: small signs on the map and in a fight, each says what it does ---- */
function e3Chips(){if(!G||G.hs||G.tut||G.sbx||!G.web)return [];const L=[],F=E3N.feast,o=G.web.oath,X=o&&OAT[o.k],n=k=>e3F(k)>1?' (×'+e3F(k)+')':'';
 if(G.cmp)L.push([cpHs()[G.cmp.n][1],cpNm()+' ('+(CPN[G.cmp.n].a+(G.cmp.l||0))+'/'+(CPN[G.cmp.n].d+(G.cmp.l||0))+'): starts every fight on your battlefield.'+(G.cmp.n=='clever'?' You draw 1 extra card then.':'')]);
 if(e3F('bread'))L.push(['🍞','Bread'+n('bread')+': draw '+F.bread*e3F('bread')+' extra cards at the start of every fight.']);
 if(e3F('wine'))L.push(['🍷','Wine'+n('wine')+': '+F.wine*e3F('wine')+' extra mana on each of your first '+F.wineTurns+' turns.']);
 if(e3F('honey'))L.push(['🍯','Honey'+n('honey')+': after every victory, +'+F.honeyMax*e3F('honey')+' max life and heal '+F.honeyHeal*e3F('honey')+'.']);
 if(G.web.fr>0)L.push(['💨','West wind: the next '+(G.web.fr>1?G.web.fr+' things':'thing')+' you would pay actions for in this land '+(G.web.fr>1?'are':'is')+' free.']);
 if(X&&o.st=='on')L.push(['🪨','Your oath, '+X.n+': '+X.t()+'.'+(['haste','patience'].includes(o.k)?' Won: '+o.n+'.':o.k=='glory'?' Defeated: '+e3El()+'.':o.k=='pilgrim'?' Used: '+e3Ev()+'.':'')+' Reward: '+X.r()+'.']);
 if(G.web.oaf)L.push(['🪨','You kept your oath: you go first against the guardian.']);return L}
if(typeof document!='undefined'&&document.body){
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{document.querySelectorAll('.e3c').forEach(e=>e.remove());const fi=['main','enemy','blockP','dmgP'].includes(G.phase),L=G.phase=='map'||fi?e3Chips():G.web&&G.web.fr>0&&['loc','mkt'].includes(G.phase)?e3Chips().filter(x=>/^West wind/.test(x[1])):[];
  if(L.length){const d=document.createElement('div');d.className='e3c'+(fi?' fi':'');d.innerHTML=L.map(([i,t])=>`<span tabindex="0" data-stip="${t.replace(/"/g,'&quot;')}" aria-label="${t.replace(/"/g,'&quot;')}">${i}</span>`).join('');document.body.appendChild(d)}}catch(e){}return r};
 const st=document.createElement('style');st.id='pevt3';st.textContent=`
.wll{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;max-width:1120px;margin:10px auto;max-height:58vh;overflow:auto;padding:6px}
.wli{display:flex;align-items:center;gap:14px;width:520px;max-width:92vw;text-align:left;padding:10px 16px;border:1px solid #a8813f;border-radius:10px;background:#1a1108e0;color:#f6e7bd;font:17px/1.25 var(--fb);cursor:var(--cup,pointer)}.wli:hover,.wli:focus-visible{background:#33210fe8;border-color:#e6c16a}
.wli b{display:block;font:700 20px/1.2 var(--fd)}.wli i{opacity:.85}.wlp{flex:0 0 62px;height:62px;display:grid;place-items:center;font-size:36px;position:relative}.wlp img{width:62px;height:62px;object-fit:contain}.wlp img[src*="/places/"]{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:8px;border:1px solid #a8813f;box-sizing:border-box}
html.ph .wli{width:44vw;padding:5px 9px;font-size:12px}html.ph .wli b{font-size:14px}html.ph .wlp{flex-basis:38px;height:38px}html.ph .wlp img{width:38px;height:38px}
.wn .evtag.e3t{display:block!important;visibility:visible!important;opacity:1}.wn.m3dk .evtag.e3t{display:none!important}.wn .evtag.e3t.off{opacity:.45}
body:has(#fxin) .e3c.fi{display:none}
.e3c{position:fixed;left:22px;top:22px;z-index:901;display:flex;gap:8px}.e3c span{width:42px;height:42px;display:grid;place-items:center;font-size:23px;line-height:1;border-radius:50%;background:#1a1108e0;border:1px solid #a8813f;box-shadow:0 2px 5px #000a}
html.ph .e3c{left:8px;top:8px;gap:4px}html.ph .e3c span{width:28px;height:28px;font-size:15px}`;document.head.appendChild(st)}
"""
assert '</script' not in _JSE3
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSE3+out[_i:]
