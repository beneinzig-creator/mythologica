# patch_act1gn (Ben, 2027-01-02): the Act I fights nobody had reworked yet, part 2: the elites and guardians of Odysseus and Odin.
# Same idea as patch_act1wk.py (which has the shared helpers a1T, a1Deck, a1Come, a1Card, a1Mana, a1Item, a1Hit, a1Hold, a1One).
# the whirlpool strikes every third turn, as its card has always said (the code had four), and Charybdis and her Leviathans ride it out
_a2("const WFREE=0,WHIRL=4,WHDMG=2;","const WFREE=0,WHIRL=3,WHDMG=2;")
_a2("L.forEach(c=>bounce(c))}\nfunction whStep","L.filter(c=>!isId(c,'chary')&&!isId(c,'clev')).forEach(c=>bounce(c))}\nfunction whStep")
# the Walls of Troy need someone on them
_a2("x=>isId(x,'walls')))?Math.max(0,n-WFREE):0;","x=>isId(x,'walls'))&&cr(G.e).some(x=>!x.tap&&has(x,'p')))?Math.max(0,n-WFREE):0;")
# the Hunt deals 2 extra damage to the Quarry, as its card says (the code had three)
_a2("HUNT.includes(src.id))d+=3;return d}","HUNT.includes(src.id))d+=2;return d}")
_A1G_JS=r"""
/* ========== Circe ========== */
const a1Swn=o=>cr(o).some(x=>isId(x,'swine'));
a2D(D.cup[8],{
 a1acrn:['Acorns and Cornel Cherries',0,'S',0,0,'','🌰',null,'C','Spell',"She threw them their dinner over the fence. They wept, and then they ate it."],
 a1picus:['Picus the Woodpecker',1,'C',1,2,'f','🐦',1,'C','Once a king',"He was a king and he told her no. Now he hits his head against oak trees, still angry."],
 a1boar:['Boar of the Sty',2,'C',3,3,'','🐗',1,'U','Once a man',"He remembers his name on some days. On those days he is worse."],
 a1loom:["Circe's Loom",1,'E',0,0,'','🧵',null,'R','Modifier',"They heard her singing as she wove, and the whole floor hummed with it. So they called out to her."],
 a1cup2:['A Second Cup',2,'S',0,0,'','🍷',null,'R','Spell',"Barley and cheese and yellow honey in Pramnian wine. Nobody ever asked what else was in it."],
 a1robe:['The Silver-White Robe',1,'A',0,0,'','👗',null,'U','Item',"Fine as mist, with a golden belt. She put it on for the goodbye."]});
a1Mana('a1acrn',(s,o)=>a1Swn(o),'your opponent has a Swine','Acorns for dinner');
F('a1picus',{});F('a1boar',{});
F('a1loom',{c:1,t:'At the start of your turn, if your opponent has a Swine, draw a card.',up:(s,o)=>{if(a1Swn(o)){draw(s,1);log('Circe sings at her loom and draws a card.')}},ai:s=>a1One('a1loom',s)});
F('a1cup2',{c:2,t:'Target opposing army member that costs 3 or less becomes a 1/1 Swine. When the Swine leaves play, the original returns to their hand, 1 cheaper.',fx:(s,o,t)=>{const i=o.bf.indexOf(t);if(i<0)return;const w=mk('swine');w.orig=t;w.sick=t.sick;w.tap=t.tap;w.def=t.def;o.bf[i]=w;log('A second cup: '+fNm(t)+' becomes a Swine.')},
 ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>D[x.id][1]<=3&&!TOKE.includes(x.id)));return t&&swV(t)>=5?{s:4+ev(t),t}:null}});
a1Item('a1robe',1,2,'a');
a1T('circe',{c:3,a:3,h:5});a1T('cwand',{c:1});a1T('cdraft',{c:2});a1T('clion',{a:4,h:4});
a1T('cup',{t:'Ward. At the start of your turn, if your opponent has no Swine, their strongest untapped army member that costs 2 or more becomes a 1/1 Swine. When the Swine leaves play, the original returns to their hand, 1 cheaper.'});
TRC.cup=(s,o)=>{const w=cr(o).find(x=>isId(x,'swine'));return w?'Swine: '+(w.orig?fNm(w.orig):'1')+'.':'The cup is full.'};TRCN.cup='drowned';
a1Deck('Circe, Witch of Aeaea',{d:'cwolf:3,clion:2,cmaid:2,a1picus:2,a1boar:2,circe:2,cwand,cdraft,a1cup2,a1loom,a1acrn:2,a1robe',
 hint:"Her cup turns your strongest untapped army member into a pig. Attack with it first and it's tapped when the cup comes round. When the pig dies, the original comes back to your hand, 1 cheaper.",
 ai:{d:1.7,k:.4,l:.6,fod:['cmaid','a1picus'],want:e=>['circe','clion']}});

/* ========== Cattle of the Sun ========== */
const a1Tly=s=>{const t=sacTrump(s);return t?(t.k||0):0};
a2D(D.sacril[8],{
 a1flock:['Fat Sheep of Thrinacia',1,'C',1,3,'','🐑',1,'C','Sacred flock',"Seven flocks of fifty. None are ever born and none ever die, and the girls know each one by name."],
 a1horse:['Horse of the Sun',2,'C',3,3,'h','🐎',1,'U','Sun horse',"Four of them pull the day across the sky. They don't like to stop."],
 a1spit:['Meat on the Spits',0,'S',0,0,'','🍖',null,'C','Spell',"The hides began to crawl, and the meat lowed on the spits, both the roasted and the raw."],
 a1eury:["Eurylochus's Advice",1,'S',0,0,'','🗣️',null,'R','Spell',"Every death is hateful, he said, but the worst is to starve. They agreed with him. They were all dead by the end of the month."],
 a1noon:['The Sun Stands Still',1,'S',0,0,'','🔆',null,'U','Spell',"Pay me for my cattle, he said, or I'll go down to Hades and shine among the dead."],
 a1ray:['A Crown of Rays',1,'A',0,0,'','👑',null,'U','Item',"Heavy, and hot, and you can't look at whoever is wearing it."]});
a1Card('a1flock','it');F('a1horse',{});
a1Mana('a1spit',s=>a1Tly(s)>0,'you have a Sacrilege counter','The meat lows on the spits');
F('a1eury',{c:1,t:'Add a Sacrilege counter. Draw a card.',fx:s=>{sacrilege(s);draw(s,1)},ai:()=>({s:9})});
a1Hit('a1noon',s=>Math.min(4,2+a1Tly(s)),'Deal 2 damage to target army member, plus 1 for each Sacrilege counter (at most +2).');
a1Item('a1ray',2,1);
a1T('bull',{c:2,a:3,h:5,f:'b',t:"Bulldoze. Sacred: when it dies, the Sun God's tally grows (unless you offered it)."});
a1T('scorch',{c:2});
a1T('helios',{c:4,a:5,h:5,t:"Flying. At the start of your turn, if the Sun God's tally is 2 or more, your opponent's strongest army member takes 2 damage."});
TRCN.sacril='dawn';
a1Deck('Cattle of the Sun',{d:'cow:3,a1flock:2,bull:2,lamp:2,neith:2,a1horse:2,helios,scorch,a1noon,a1eury,a1spit:2,a1ray',
 hint:"Each sacred animal you kill makes Helios burn you every turn. Offer an army member to take a counter away, or go round the herd and win quickly.",
 ai:{d:1.7,k:.4,l:.6,fod:['a1flock'],want:e=>['helios','neith']}});

/* ========== Hector ========== */
const a1Phx=s=>cr(s).filter(x=>has(x,'p')).length,a1Wall=s=>cr(s).filter(x=>!x.tap&&has(x,'p')).length;
a2D(D.walls[8],{
 a1andr:['Andromache on the Wall',1,'C',1,3,'','👩‍👦',1,'U','Wife of Hector',"She ran to the gate with the baby. He took his helmet off, because the plume made the boy cry."],
 a1paris:['Paris, the Archer',2,'C',2,3,'a','🏹',1,'R','Prince of Troy',"He is late to every battle, he looks wonderful, and he only ever aims at the heel."],
 a1aen:['Aeneas',3,'C',4,4,'z','🛡️',2,'R','Prince of the Dardanians',"The gods keep carrying him off the field in a cloud. They have plans for him."],
 a1grain:['Grain Behind the Walls',0,'S',0,0,'','🌾',null,'C','Spell',"Ten years, and the storerooms of Priam are still not empty. That's what it means to have friends in Thrace."],
 a1fire:['Fire to the Ships',1,'S',0,0,'','🔥',null,'R','Spell',"Bring fire, he shouted, and all together now. He had one hand on the stern of a ship."],
 a1stone:['The Stone at the Gate',1,'S',0,0,'','🪨',null,'U','Spell',"Two strong men today couldn't lift it onto a wagon. He threw it by himself, and the gate came in."],
 a1arm:['The Armour of Achilles',1,'A',0,0,'','🛡️',null,'R','Item',"He took it off Patroclus and put it on. Zeus saw him do it, and shook his head."]});
a1Card('a1andr','she');
F('a1paris',{ev:1,t:'Range. At the end of your turn, if he is untapped, your opponent loses 1 life.',end:(s,o,c)=>{if(!c.tap)fHurt(o,1,'An arrow from the wall. ')}});
F('a1aen',{});
a1Mana('a1grain',s=>a1Phx(s)>=2,'you have 2 or more Phalanx army members','The storerooms open');
F('a1fire',{c:1,t:'Your opponent loses 1 life for each Phalanx army member you have.',fx:(s,o)=>fHurt(o,a1Phx(s),'Fire to the ships! '),ai:(s,o)=>{const n=a1Phx(s);return n>=3||n>=o.life?{s:n>=o.life?60:4+n*2}:null}});
a1Hit('a1stone',3);a1Item('a1arm',1,3,null,x=>x.id=='hector'?6:0);
a1T('walls',{t:'Ward. While you have an untapped Phalanx army member, attacking costs your opponent 1 mana per army member they attack with.'});
a1T('hector',{c:3,a:4,h:5,f:'phz',t:'Charge. Attacks each turn if able. When it enters, your other Phalanx army members get +1/+1 permanently.'});
a1T('priam',{c:1});a1T('hmil',{a:2,h:3});a1T('hspr',{a:3,h:4});a1T('hgua',{c:2,a:3,h:4});
TRC.walls=s=>{const n=a1Wall(s);return n?'On the walls: '+n+'.':'Nobody is on the walls.'};TRCN.walls='tower';
a1Deck('Hector, Tamer of Horses',{d:'hmil:3,hspr:2,hgua:2,a1andr:2,hchar,a1paris,a1aen,hector:2,priam,a1stone,a1fire,a1grain:2,a1arm',
 hint:'While an untapped Phalanx army member stands on the walls, each of your attackers costs 1 mana. Tap or kill the ones on the wall, then attack with everything.',
 ai:{agg:1,d:1.2,k:.6,l:.6,fod:['a1andr'],want:e=>['hector','a1aen']}});

/* ========== Scylla ========== */
const a1Hd=x=>!!x&&['sh1','sh2','sh3','sh4'].includes(x.id);
a2D(D.heads[8],{
 a1hdog:['Dog at Her Waist',2,'C',3,3,'','🐕‍🦺',1,'U','Part of Scylla',"She looked down into the water and saw them, and tried to run away from them, and they came along."],
 a1crat:['Crataeis, Mother of Scylla',2,'C',2,4,'','🌊',1,'R','Sea goddess',"Don't fight her daughter, said Circe. Row hard, and call for the mother."],
 a1bones:['Bones on the Ledge',0,'S',0,0,'','🦴',null,'C','Spell',"She eats in the doorway of her cave. Below it, the water is very clean."],
 a1fish:['Fishing from the Cave',1,'S',0,0,'','🐬',null,'U','Spell',"She leans out for dolphins and dogfish, and for anything bigger that happens to come by."],
 a1six:['Six at Once',2,'S',0,0,'','😱',null,'R','Spell',"I looked back at my ship, and I saw their hands and feet already high above me. They called my name."],
 a1cliff:['A Cliff as Smooth as Glass',1,'E',0,0,'','⛰️',null,'U','Modifier',"A man with twenty hands and twenty feet couldn't climb it. It looks as if somebody had polished it."],
 a1teeth:['Three Rows of Teeth',1,'A',0,0,'','🦷',null,'U','Item',"Close together, and full of black death."]});
F('a1hdog',{});
F('a1crat',{ev:1,t:'The first time one of your Heads dies each turn, draw a card.',allyDie:(s,o,c,x)=>{if(a1Hd(x)&&c.crT!==G.turn+'_'+(G.cmb&&G.cmb.side||'')){c.crT=G.turn+'_'+(G.cmb&&G.cmb.side||'');draw(s,1)}}});
a1Mana('a1bones',s=>(s.hdl||0)>0,'one of your Heads has died this fight','Bones on the ledge');
F('a1fish',{c:1,t:'Deal 2 damage to target army member. If it dies, draw a card.',fx:(s,o,t)=>{t.dmg+=2;if(fHp(t)<=0)draw(s,1)},ai:(s,o)=>fAiKill(o,2,.5)});
F('a1six',{c:2,t:'Your opponent offers their weakest army member.',fx:(s,o)=>{const t=weakest(cr(o));if(t){log('Six at once: '+fNm(t)+' is taken.');offer(o,t)}},ai:(s,o)=>{const t=weakest(cr(o));return t&&swV(t)>=4?{s:3+ev(t)}:null}});
F('a1cliff',{c:1,t:'Your Heads get +0/+1.',aura:x=>[0,a1Hd(x)?1:0],ai:s=>a1One('a1cliff',s)});
a1Item('a1teeth',2,1);
a1T('heads',{t:'Ward. Each time your opponent\'s army members deal damage to you, they must offer their weakest army member. When your fourth Head has died, Scylla joins your army from your hand or deck.',
 allyDie:(s,o,c,x)=>{if(!a1Hd(x))return;s.hdl=(s.hdl||0)+1;if(s.hdl==4)s.hdc=1},up:s=>{},end:s=>{}});
/* she comes once the dying is over, never in the middle of it */
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);try{for(const s of[G.e,G.p])if(s&&s.hdc){s.hdc=0;a1Come(s,'scyl','Four heads are gone. Scylla comes out of her cave.')}}catch(e){}return r}}
a1T('scyl',{c:5,a:5,h:6});a1T('sh3',{a:2,h:2});a1T('sh4',{c:2,a:2,h:2});
TRC.heads=s=>(s.hdl||0)>=4?'Scylla is awake.':'Heads lost: '+(s.hdl||0)+' of 4.';TRCN.heads='venom';
a1Deck('Scylla',{d:'sh1:3,sh2:3,sh3:2,sh4:2,a1hdog:2,a1crat,scyl,a1bones:2,a1fish,a1six,a1cliff,a1teeth',
 hint:'Whenever you hurt her, she takes your weakest army member, so attack with a few strong ones and keep a small one to give her. When four heads have died, she comes out herself.',
 ai:{d:1.9,k:.25,l:.45,fod:['sh1'],want:e=>['scyl']}});

/* ========== Charybdis ========== */
const a1Whl=s=>{const w=s.bf.find(x=>isId(x,'whirl'));return w?WHIRL-(w.t||0):9};
a2D(D.whirl[8],{
 a1cet:['Sea Beast of the Strait',2,'C',3,3,'','🐋',1,'U','Sea beast',"It comes up for air every hour, and every hour something is there to meet it."],
 a1three:['Three Times a Day',0,'S',0,0,'','🌀',null,'C','Spell',"Three times a day she sucks it down, and three times a day she throws it up again. Don't be there for the first one."],
 a1turn2:['The Tide Turns',1,'S',0,0,'','🌊',null,'R','Spell',"The water went down and down until you could see the sand at the bottom, dark blue."],
 a1keel:['The Keel Comes Back',1,'S',0,0,'','🪵',null,'U','Spell',"He hung from the fig tree like a bat until evening. Then, late, his timbers came up again."],
 a1mast2:['A Broken Mast',1,'A',0,0,'','🪝',null,'U','Item',"He tied it to the keel with an ox-hide rope and sat on it for nine days."]});
F('a1cet',{});
a1Mana('a1three',s=>a1Whl(s)==1,'the Whirlpool strikes on the next turn','The sea goes down');
F('a1turn2',{c:1,t:'The Whirlpool strikes one turn sooner. Draw a card.',fx:s=>{const w=s.bf.find(x=>isId(x,'whirl'));if(w&&(w.t||0)<WHIRL-1)w.t=(w.t||0)+1;draw(s,1);log('The tide turns: the Whirlpool comes sooner.')},ai:(s,o)=>({s:a1Whl(s)>1&&cr(o).length>=cr(s).length?18:5})});
F('a1keel',{c:1,t:"Return target opposing army member that costs 2 or less to its owner's hand.",fx:(s,o,t)=>{bounce(t);log(fNm(t)+' is thrown back.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>D[x.id][1]<=2));return t&&ev(t)>=3?{s:3+ev(t)*.7,t}:null}});
a1Item('a1mast2',1,3);
a1T('undertow',{c:1});a1T('honey',{});
a1T('whirl',{t:"Ward. At the start of every third turn of your opponent's, they lose 2 life and all army members on both sides return to their owners' hands, except Charybdis and your Leviathans."});
a1T('clev',{t:'Resilient. The Whirlpool can\'t move it. +2/+2 on every third turn.',self:()=>(G.turn||0)%3==0?[2,2]:[0,0]});
a1T('chary',{t:'The Whirlpool can\'t move it. When it enters, tap all opposing army members.'});
TRC.whirl=s=>{const n=a1Whl(s);return n==1?'It strikes next turn.':'It strikes in '+n+' turns.'};TRCN.whirl='river';
a1Deck('Charybdis',{d:'cdro:3,cspa:3,ceel:3,a1cet:2,clev:2,chary,undertow,a1turn2,a1keel,a1three:2,a1mast2',
 hint:'Every third turn the Whirlpool drags almost everyone back to hand. Play what gives you something when it arrives, and attack just before it strikes.',
 ai:{d:1.8,k:.3,l:.5,fod:['cdro'],want:e=>['chary','clev']}});

/* ========== The Norns ========== */
a2D(D.fate[8],{
 a1ratt:['Ratatoskr, Bearer of Insults',1,'C',1,3,'','🐿️',1,'U','Squirrel of Yggdrasil',"He runs up and down the tree with messages. Nobody has ever sent a nice one."],
 a1eagle:['The Eagle at the Top',2,'C',2,3,'f','🦅',1,'U','Bird of Yggdrasil',"It knows a great many things. Between its eyes sits a hawk, and nobody knows what the hawk knows."],
 a1stag:['Dáinn, the Stag',2,'C',3,3,'','🦌',1,'C','Stag of Yggdrasil',"Four stags walk in the branches and eat the buds. The tree suffers more than people think."],
 a1clay:['Water and White Clay',0,'S',0,0,'','🏺',null,'C','Spell',"Every day they pour it over the roots, so that the tree won't rot today."],
 a1cut:['The Thread Is Cut',1,'S',0,0,'','✂️',null,'R','Spell',"It doesn't make a sound. People always ask about that."],
 a1nail:["Runes on a Norn's Nail",1,'A',0,0,'','💅',null,'U','Item',"On glass and on gold, on the wolf's claw and the eagle's beak, and on the nail of the Norn."]});
STOK.push(['doom','Doomed','#7a6a9a',c=>c.doom,'Doomed: a Thread-Spinner has carved its fate. It has -1/-1 permanently.']);
a1Card('a1ratt','he');F('a1eagle',{});F('a1stag',{});
a1Mana('a1clay',(s,o)=>cr(o).some(x=>x.doom),'an opposing army member is doomed','The roots are watered');
a1Hit('a1cut',(s,o,t)=>t.doom?4:2,'Deal 2 damage to target army member, or 4 if it is doomed.');
a1Item('a1nail',2,1);
a1T('nspin',{etb:(s,o)=>{const t=fLow(cr(o));if(t){t.pa--;t.pd--;t.doom=1;log('A Thread-Spinner carves '+fNm(t)+'\'s doom.')}}});
a1T('skuld',{c:3,a:4,h:4});a1T('ndoom',{c:2});
TRCN.fate='souls';
a1Deck('The Norns',{d:'urd,verd:2,skuld,nspin:3,nwarr:3,a1ratt:2,a1eagle:2,a1stag,ndoom,a1cut,a1clay:2,a1nail',
 hint:'The card they foretell is played for free on their next turn, and you can see it coming. Keep a blocker or some mana back for it.',
 ai:{d:1.7,k:.4,l:.55,fod:['nspin','a1ratt'],want:e=>['skuld']}});

/* ========== Fáfnir ========== */
a2D(D.hoard[8],{
 a1andv:['Andvari the Pike',1,'C',1,3,'','🐟',1,'U','Dwarf',"He lived under the waterfall as a fish, and he had all the gold in the world, and then Loki came with a net."],
 a1nut:['Talking Nuthatch',1,'C',1,2,'f','🐦',1,'C','Bird',"Seven of them sat in the bushes and talked about the boy. Taste the blood, and you can understand every word."],
 a1hrei:['Hreidmar',2,'C',3,3,'','🧙',1,'U','Father of Fáfnir',"He counted the gold and found one whisker that wasn't covered. So they gave him the ring too."],
 a1otr:["The Otter's Ransom",0,'S',0,0,'','🦦',null,'C','Spell',"Fill the skin with gold, and then cover it with gold. That is what a son costs."],
 a1helm2:['The Helm of Terror',1,'S',0,0,'','😨',null,'R','Spell',"I wore it over all men while I lay on the gold, he said, and I never met anyone who was my equal."],
 a1aring:['Andvaranaut',1,'A',0,0,'','💍',null,'U','Item',"The dwarf asked to keep just this one. When they took it, he told them what it would do."]});
a1Card('a1andv','he');F('a1nut',{});F('a1hrei',{});
a1Mana('a1otr',s=>goldN(s)>=1,'the Hoard holds Gold','The skin is filled');
a1Hold('a1helm2','freezes before the Helm of Terror');a1Item('a1aring',2,1);
a1T('dbrth',{c:3});a1T('fworm',{a:3,h:3});
TRCN.hoard='hoard';
a1Deck('Fáfnir, the Hoard-Dragon',{d:'fafn,fgrd:3,fworm:3,regin:2,a1andv:2,a1nut,a1hrei,dbrth,fspit:2,a1helm2,a1otr:2,a1aring',
 hint:'Every army member he plays adds Gold, and a full Hoard wakes the Dragon. Blockers hurt him more: his belly is soft.',
 ai:{d:1.6,k:.5,l:.65,fod:['a1andv','a1nut'],want:e=>['regin','dbrth']}});

/* ========== The Wild Hunt ========== */
a2D(D.hunt[8],{
 a1rav:['Night Raven',1,'C',1,2,'f','🐦‍⬛',1,'C','Bird of the Hunt',"It flies in front, and it is never heard before midnight."],
 a1swept:['Swept-Up Traveller',1,'C',1,3,'','🚶',1,'C','Taken by the Hunt',"He should have stayed indoors, or lain down in the middle of the road. He waved."],
 a1sheaf:['The Last Sheaf',0,'S',0,0,'','🌾',null,'C','Spell',"Leave it standing in the corner of the field. It is for his horse, and you don't want him to have to ask."],
 a1roof:['Over the Rooftops',1,'S',0,0,'','🏚️',null,'U','Spell',"The dogs under the table stop eating. Then the fire goes flat, and then you hear it."],
 a1sadl:['A Saddle with No Rider',1,'A',0,0,'','🐴',null,'U','Item',"There is always one. It is brushed and it is ready."]});
Object.assign(LORE,{hhrn:'Spell',hhbt:'Spell',hwhet:'Spell'});F('a1rav',{});a1Card('a1swept','he');
a1Mana('a1sheaf',(s,o)=>cr(o).some(x=>x.qy&&x.tap),'the Quarry is tapped','A sheaf for the horses');
F('a1roof',{c:1,t:'Deal 1 damage to each opposing army member.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('The Hunt passes over the rooftops.')},ai:(s,o)=>FOE.a1rain.ai(s,o)});
a1Item('a1sadl',1,1,'f');
a1T('hhbt',{c:1});a1T('hhnd',{a:2,h:2});
TRC.hunt=(s,o)=>{const q=cr(o).find(x=>x.qy);return q?'The Quarry: '+fNm(q)+'.':'No Quarry yet.'};TRCN.hunt='pups';
a1Deck('The Wild Hunt',{d:'hhnd:3,hrdr:3,hwld:2,hmst,a1rav:2,a1swept:2,hhrn,hhbt,a1roof,a1sheaf:2,a1sadl',
 hint:'Your strongest army member is always the Quarry, and the riders hit it harder. Keep it out of their way, or give them a Quarry you can spare.',
 ai:{d:1.8,k:.35,l:.5,fod:['a1swept'],want:e=>['hmst']}});

/* ========== Hrungnir ========== */
a2D(D.holm[8],{
 a1gull:['Gold-Mane',2,'C',3,2,'fh','🐴',1,'R','Horse of Hrungnir',"Through air and over water it was nearly as fast as Sleipnir. Nearly was the whole trouble."],
 a1keep:['Giant at Stone-Fence Farm',2,'C',3,4,'','🧱',1,'U','Giant',"If he loses, they said, none of us will be safe. So they went down to the river and started digging clay."],
 a1boast:["A Boast in Odin's Hall",0,'S',0,0,'','🍺',null,'C','Spell',"He'd carry Valhalla home with him, he said, and sink Asgard, and keep only Freyja and Sif. Freyja was the only one still pouring."],
 a1cups:["Thor's Own Cups",1,'S',0,0,'','🏆',null,'U','Spell',"They gave him the ones Thor drinks from. He emptied both, and he didn't get any quieter."],
 a1foot:['One Foot Out of the Ring',1,'S',0,0,'','👣',null,'U','Spell',"One foot past the hazel rods, and they say he yields. Both feet, and they say he runs."],
 a1heart:['A Three-Cornered Heart',1,'A',0,0,'','🪨',null,'R','Item',"Hard stone with three sharp corners. People carve it on things to this day."]});
F('a1gull',{});F('a1keep',{});
a1Mana('a1boast',s=>cr(s).length<=1,'you have at most 1 army member','Hrungnir boasts');
F('a1cups',{c:1,t:'Draw 2 cards. Your opponent gains 2 life.',fx:(s,o)=>{draw(s,2);o.life+=2},ai:()=>({s:8})});
a1Hold('a1foot','has one foot out of the ring');a1Item('a1heart',1,3);
a1T('hwhet',{c:2});a1T('hmokk',{c:3});
TRC.holm=s=>{const n=8-(G.turn||0)-(typeof DFT=='number'?DFT:0);return n>=1?'The duel lasts '+n+' more turn'+(n==1?'':'s')+'.':n==0?'The duel ends this turn.':'The duel is over.'};TRCN.holm='tower';
a1Deck('Hrungnir, the Stone-Hearted',{d:'hrung:2,htrl:2,hgrt:3,hmokk,a1gull,a1keep,hwhet:2,a1cups:2,a1foot:2,a1boast:2,a1heart',
 hint:'In the duel each side has two army members and attacks with one. He shrugs off anything that walks, so send something with wings, or wear him down with spells.',
 ai:{agg:1,d:1.6,k:.6,l:.7,fod:['htrl','a1gull','a1keep'],want:e=>['hrung','hgrt']}});
"""
_a2put(_A1G_JS)
