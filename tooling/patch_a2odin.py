# patch_a2odin (Ben, 2027-01-02): Odin's Act II, Ragnarok. Six regular opponents (Muspelheim and Hel's Legion moved here from Act I),
# two elites and three guardians (Jormungandr moved here). Same rules of the house as patch_a2ody.py.
_A2N_JS=r"""
/* ---- patch_a2odin: Ragnarok ---- */
/* the two that moved: their giants wait as guardians and elites now, so a captain and a horse take their places */
a2D('F',{mlogi:['Logi, the Wildfire',3,'C',4,4,'hu','🔥',4,'R','Fire captain',"Loki once raced him at eating. Loki ate all the meat off the bones. Logi ate the meat, the bones and the trough."]});
F('mlogi',{c:3,a:4,h:4,f:'hu',tag:'fire',t:"When he attacks, each opposing army member with 1 health or less dies.",atk:(s,o)=>{const L=cr(o).filter(x=>fHp(x)<=1);if(L.length){L.forEach(fDestroy);log('Logi eats what is left: '+a2Names(L)+'.');sweep()}}});
a2D('H',{helho:['Helhest, the Three-Legged Horse',3,'C',4,5,'',"🐴",2,'R','Horse of Hel',"It limps through the village in plague years. You hear it before you see it: one, two, three, and then nothing."]});
F('helho',{c:3,tag:'hel',t:'Whenever a corpse is added to Naglfar, it gets +1/+1 permanently.',allyDie:(s,o,c,x)=>{c.pa++;c.pd++},oppDie:(s,o,c,x)=>{if(G.offd===x)return;c.pa++;c.pd++}});
AIDK.bland.want=e=>['mlogi','surtr','mgnt'];
{const _a=nagAI;nagAI=function(s){const r=_a.apply(this,arguments);try{if(s===G.e&&!dfOn()){const big=s.hand.find(x=>x.id=='helho'&&cost(x)>s.mana);if(big){const wt=cr(s).find(x=>x.id=='wight'),dr=cr(s).find(x=>x.id=='draug');if(dr&&s.mana+1>=cost(big))offer(s,dr);else if(wt&&s.mana+3>=cost(big))offer(s,wt)}}}catch(e){}return r}}
DK('Muspelheim',{d:'ember:3,fraid:3,lava:2,mgnt:2,mlogi:2,spark:2,mspear,stoke:3',hint:"Everything burns: your army takes 1 damage each turn. Muspelheim's army members burn out fast too, so survive the first rush."});
DK("Hel's Legion",{d:'draug:3,wight:3,garm:2,helho:2,hel,hgrasp:2,modg:2,sickb:2,famine'});

/* ========== The Axe-Age: brothers fight ========== */
a2D('R',{
 axage:['The Axe-Age',0,'E',0,0,'w','🪓',null,'R','Opening trump',"Brothers will fight and kill each other. It is hard in the world: an axe-age, a sword-age, and no one will spare another."],
 axbro:['Brother-Slayer',2,'C',3,3,'','🗡️',1,'U','Outlaw',"They had argued about a fence."],
 axoath:['Oath-Breaker',1,'C',2,2,'','💍',1,'C','Outlaw',"He swore on the ring, on the ship's side, on the horse's shoulder and on the sword's edge. Then he went home and thought about it."],
 axegg:['Eggther, the Glad Watchman',1,'C',1,2,'','🎻',1,'R','Giant herdsman',"He sits on a mound and plays his harp. He has been looking forward to this for a very long time."],
 axhod:['Hodr, the Blind Brother',3,'C',2,4,'','🌿',2,'R','Son of Odin',"Somebody put a twig in his hand and showed him where to throw it. Everyone was laughing."],
 axking:['Sea-King Without a Country',3,'C',4,4,'','⛵',2,'U','Viking chief',"He burned his own hall, so that no one else would have it."],
 axbear:['Shield-Biter',2,'C',4,2,'','🐻',1,'C','Berserk',"They found him in the morning, still chewing."],
 axrav:['Raven of the Slain',1,'C',1,2,'f','🐦‍⬛',1,'C','Raven',"It follows the army that it thinks will lose."],
 axquar:['An Old Quarrel',1,'S',0,0,'','🔥',null,'U','Spell',"It began with their grandfathers, and nobody knows over what."],
 axhack:['Hack-Silver',0,'S',0,0,'','🪙',null,'C','Spell',"An arm-ring, half a brooch and the corner of a cup. It all weighs the same."],
 axsword:['The Sword-Age',1,'E',0,0,'','⚔️',null,'R','Modifier',"Shields are split."],
 axwolf:['The Wolf-Age',1,'E',0,0,'','🐺',null,'R','Modifier',"And after the sword-age come the wind and the wolf, before the world goes over the edge."],
 axaxe:['Bearded Axe',1,'A',0,0,'','🪓',null,'U','Item',"The hook is for pulling down the other man's shield."]});
AMU.axaxe={eq:1,p:2,h:1};
function axFight(s,o,a,b){const x=s.bf.filter(y=>isId(y,'axsword')).length,na=pwr(a)+x,nb=pwr(b)+x;a.dmg+=nb;b.dmg+=na;log(fNm(a)+' and '+fNm(b)+' turn on each other ('+nb+' and '+na+' damage).')}
const axTwo=o=>cr(o).slice().sort(swW).slice(0,2);
function axRun(s,o){const[a,b]=axTwo(o);if(a&&b){axFight(s,o,a,b);sweep();return 1}return 0}
F('axage',{t:"At the start of every other turn of yours, your opponent's two weakest army members fight each other: each deals damage equal to its power to the other.",ai:()=>({s:200}),up:(s,o)=>{s.axT=(s.axT||0)+1;if(s.axT%2==0)axRun(s,o)},oppDie:s=>{s.axD=1},end:s=>{s.axD=0}});
TRC.axage=(s,o)=>{const[a,b]=axTwo(o||oppOf(s));const w=(s.axT||0)%2?'Next turn: ':'In 2 turns: ';return w+(a&&b?fNm(a)+' and '+fNm(b)+' fight.':'no two to set against each other.')};TRCN.axage='dawn';
STOK.push(['quarrel','Will fight','#c26b3b',c=>{const s=sideOf(c);if(!s||!G.e)return false;const o=oppOf(s);return o.bf.some(x=>isId(x,'axage'))&&cr(s).length>1&&axTwo(s).includes(c)},'One of the two weakest: the next time the Axe-Age calls, these two fight each other.']);
F('axbro',{ev:1,t:'Whenever an opposing army member dies, he gets +1/+1 permanently.',oppDie:(s,o,c)=>{c.pa++;c.pd++}});
F('axoath',{ev:.5,t:"When he enters, deal 1 damage to your opponent's weakest army member.",etb:(s,o)=>{const t=weakest(cr(o));if(t){t.dmg++;log('The Oath-Breaker cuts '+fNm(t)+': 1 damage.')}}});
F('axegg',{ev:1,t:'The first time an opposing army member dies each turn, draw a card.',oppDie:s=>{const k=hfTk();if(s.egT===k)return;s.egT=k;draw(s,1);log('Eggther plays on, gladly: a card.')}});
F('axhod',{ev:3,t:"When he enters, your opponent's strongest army member deals damage equal to its power to their second strongest.",etb:(s,o)=>{const L=cr(o).slice().sort(swS),a=L[0],b=L[1];if(a&&b){b.dmg+=pwr(a);log('Someone guides Hodr\'s hand: '+fNm(a)+' strikes '+fNm(b)+' for '+pwr(a)+'.');sweep()}},ai:(s,o)=>fRoom(s)?{s:cr(o).length>1?44:16}:null});
F('axking',{ai:s=>fRoom(s)?{s:28}:null});F('axbear',{});F('axrav',{});
F('axquar',{c:1,t:"Your opponent's two weakest army members fight each other now.",fx:(s,o)=>axRun(s,o),ai:(s,o)=>{const[a,b]=axTwo(o);if(!a||!b)return null;const x=s.bf.filter(y=>y.id=='axsword').length,v=(pwr(b)+x>=fHp(a)?ev(a)+1:pwr(b)*.5)+(pwr(a)+x>=fHp(b)?ev(b)+1:pwr(a)*.5);return v>=2.5?{s:5+v*1.5}:null}});
F('axhack',{c:0,t:'Gain 1 mana, or 2 if an opposing army member has died since the end of your last turn.',ai:a2Mana(s=>s.axD?2:1),fx:s=>a2Gain(s,s.axD?2:1,'Hack-silver')});
F('axsword',{c:1,t:"When your opponent's army members fight each other, both take 1 more damage.",ai:s=>s.bf.some(x=>x.id=='axsword')?null:{s:17}});
F('axwolf',{c:1,t:'Whenever an opposing army member dies, your opponent loses 1 life.',oppDie:(s,o)=>fHurt(o,1,'The wolf-age takes its share. '),ai:s=>s.bf.some(x=>x.id=='axwolf')?null:{s:15}});
F('axaxe',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.axaxe=x=>(has(x,'f')?3:0)+(x.id=='axbro'?2:0)+a2Body(x);
AIDK.axage={a2:1,agg:1,d:1.7,k:.35,l:.5,fod:['axoath','axegg'],want:e=>['axhod','axking']};
a2Foe('odin','en',{n:'The Axe-Age',ic:'🪓',l:14,mt:'axage',bg:['#160a08','#6a3020'],
 d:'axbro:2,axoath:3,axegg,axhod:2,axking,axbear:2,axrav:2,axquar:2,axhack:2,axsword,axwolf,axaxe',
 hint:'Every other turn your two weakest army members fight each other. Keep one alone, or two that can take it.',
 lore:"The seeress said that it would not begin with the wolf. It would begin at home. Three winters come with no summer between them, and the corn fails, and a man counts his sacks and looks over at his brother's. By the time the Fenrir-wolf shakes itself and stands up, there is hardly anyone left for it to eat. These are not monsters. They are farmers and cousins, and some of them still have bread in their pockets. They want to know which side you're on. Then they want to know which side your friend is on."});

/* ========== The Valkyrie Rebellion: chosen, and carried off ========== */
a2D('H',{
 vachoo:['Choosers of the Slain',0,'E',0,0,'w','🪽',null,'R','Opening trump',"That is all the word means. Odin told them whom to choose, and for a long time they did."],
 vasig:['Sigrdrifa, Who Disobeyed',3,'C',3,3,'f','👸',2,'R','Valkyrie',"Two kings fought. Odin had promised victory to the old one. She looked at the young one and made up her own mind."],
 vagon:['Gondul, the Wand-Bearer',2,'C',2,2,'f','🪄',1,'R','Valkyrie',"She set two kings at war and gave them a drink, so that they wouldn't remember why."],
 vamis:['Mist, the Youngest',1,'C',1,1,'f','🌫️',1,'C','Valkyrie',"Her horse shakes its mane, and dew falls in the valleys."],
 vahil:['Hild, Who Wakes the Dead',3,'C',2,4,'f','🌙',2,'R','Valkyrie',"Every night she walks over the battlefield, and every morning they all get up and start again."],
 vaein:['Turned Einherjar',1,'C',2,2,'','🍺',1,'C','Fallen warrior',"He drank Odin's mead for three hundred years. He drank it with the girls who poured it."],
 vahors:['Riderless Horse',1,'C',1,3,'','🐎',2,'C','Horse of the Valkyries',"It knows the way home, but it isn't going there."],
 vameb:['Keeper of the Mead',1,'C',1,3,'','🍯',1,'U','Servant of Valhalla',"The goat on the roof never runs dry. She has the key to the goat."],
 vashe:['Shield-Maiden of the Revolt',2,'C',3,4,'','🛡️',1,'U','Shield-maiden',"She isn't a Valkyrie yet. She's been promised."],
 valoom:['The Loom of Spears',1,'E',0,0,'','🧶',null,'R','Modifier',"Twelve women wove on it in a hut in Caithness. The weights were men's heads, and the thread was not wool."],
 vaspil:['Spilled Mead',0,'S',0,0,'','🍷',null,'C','Spell',"For the first time in the history of the hall, a cup is empty."],
 vaspr:['Spear from the Saddle',1,'S',0,0,'','🔱',null,'C','Spell',"They used to throw it over the ones who would win."],
 vacloak:['Swan-Skin',1,'A',0,0,'','🦢',null,'U','Item',"Three of them left theirs on the shore while they were swimming. That was a mistake they made once."]});
AMU.vacloak={eq:1,p:1,h:1,k:'f'};
const isValk=x=>!!foH(x)&&foH(x).tag=='valk',vaBy=(s,t)=>cr(s).find(x=>x.cho===t.u),chosenN=c=>{const s=sideOf(c);if(!s||!G.e)return 0;const v=vaBy(oppOf(s),c);return v?v.chT:0};
function vaPick(s,o,v){const t=strongest(cr(o).filter(x=>!vaBy(s,x)));if(!t){v.cho=0;return}v.cho=t.u;v.chT=isId(v,'vasig')?1:2;log(fNm(v)+' chooses '+fNm(t)+'.')}
function vaCarry(s,o,v,t){v.cho=0;if(!fRoom(s)){t.dmg+=2;log('There is no room for '+fNm(t)+' in the saddle: it takes 2 damage instead.');return}
 o.bf.splice(o.bf.indexOf(t),1);for(const x of o.bf)if(x.on==t.u)x.on=0;Object.assign(t,{sick:1,tap:0,def:0,att:0,sw:0,forced:0,on:0,stn:0});t.risen=1;t.rOwn=dfSd(o);s.bf.push(t);log(fNm(v)+' carries '+fNm(t)+' off to fight for the rebels.')}
F('vachoo',{t:"When a Valkyrie enters your army, she chooses your opponent's strongest army member that isn't chosen yet. At the start of your second turn after that, she carries it off: it joins your army. If she dies first, it stays where it is.",ai:()=>({s:200}),
 etb:(s,o)=>cr(s).filter(isValk).forEach(v=>vaPick(s,o,v)),allyEnter:(s,o,c,x)=>{if(isValk(x))vaPick(s,o,x)},
 up:(s,o)=>{for(const v of cr(s).filter(isValk)){const t=v.cho&&o.bf.find(x=>x.u===v.cho);if(!t){vaPick(s,o,v);continue}v.chT--;if(v.chT<=0)vaCarry(s,o,v,t)}}});
TRC.vachoo=(s,o)=>{o=o||oppOf(s);const L=cr(o).filter(x=>vaBy(s,x));return L.length?'Chosen: '+L.map(x=>fNm(x)+' ('+vaBy(s,x).chT+')').join(', ')+'.':'No one is chosen.'};TRCN.vachoo='heralds';
STOK.push(['chosen2','Chosen: 2 turns','#8a6ad0',c=>chosenN(c)>1,'Chosen by a Valkyrie: in 2 turns she carries it off to fight for her side. Kill her to keep it.'],
 ['chosen1','Chosen: 1 turn','#c23b6b',c=>chosenN(c)==1,'Chosen by a Valkyrie: at the start of her side\'s next turn she carries it off. Kill her to keep it.'],
 ['chooser','Chooser','#8a6ad0',c=>c.cho&&G&&G.e&&[G.p,G.e].some(s=>s.bf.some(x=>x.u===c.cho)),'She has chosen an opposing army member. Kill her, and it stays where it is.']);
F('vasig',{tag:'valk',ev:3,t:'She carries off the one she chooses a turn sooner.',ai:(s,o)=>fRoom(s)?{s:cr(o).length?46:20}:null});
F('vagon',{tag:'valk',ev:2,ai:(s,o)=>fRoom(s)?{s:cr(o).length?30:12}:null});
F('vamis',{tag:'valk',ev:1.5,ai:(s,o)=>fRoom(s)?{s:cr(o).some(x=>!vaBy(s,x))?26:8}:null});
F('vahil',{tag:'valk',ev:2.5,t:'The first time another of your army members dies each turn, it returns to your hand.',allyDie:(s,o,c,x)=>{const k=hfTk();if(x===c||s.hiT===k||x.risen||TOKE.includes(x.id))return;const i=s.gy.indexOf(x);if(i<0)return;s.hiT=k;s.gy.splice(i,1);s.hand.push(mk(x.id));log('Hild wakes '+fNm(x)+': back to hand.')},ai:s=>fRoom(s)?{s:34}:null});
F('vaein',{});F('vahors',{});F('vashe',{});
F('vameb',{ev:.5,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('valoom',{c:1,t:"Chosen army members can't block.",ai:(s,o)=>s.bf.some(x=>x.id=='valoom')?null:{s:cr(o).some(x=>vaBy(s,x))?18:8}});
A2NB.push(b=>{const s=sideOf(b);return s&&oppOf(s).bf.some(x=>isId(x,'valoom'))&&chosenN(b)>0});
F('vaspil',{c:0,t:'Gain 1 mana, or 2 if you have 2 or more Valkyries.',ai:a2Mana(s=>cr(s).filter(isValk).length>1?2:1),fx:s=>a2Gain(s,cr(s).filter(isValk).length>1?2:1,'Spilled mead')});
F('vaspr',{c:1,t:'Deal 2 damage to target army member.',fx:(s,o,t)=>{t.dmg+=2},ai:(s,o)=>fAiKill({...o,bf:o.bf.filter(x=>!vaBy(s,x))},2,2.4)});
F('vacloak',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+1 and Flying.',ai:a2Item(12)});A2WEAR.vacloak=x=>(has(x,'f')?0:3)+(isValk(x)&&x.cho?3:0)+a2Body(x);
AIDK.vachoo={a2:1,agg:0,d:1.4,k:.6,l:1,fod:['vahors','vameb','vaein'],want:e=>['vasig','vahil'],b:S=>-S.filter(x=>x.cho&&cr(G.p).some(b=>!b.tap&&canBlock(b,x))).length*2};
a2Foe('odin','en',{n:'The Valkyrie Rebellion',ic:'🪽',l:14,mt:'vachoo',bg:['#0e1018','#5a5a80'],
 d:'vasig,vagon:2,vamis:3,vahil,vaein:3,vahors,vameb:2,vashe:2,valoom,vaspil:2,vaspr:2,vacloak',
 hint:'Each Valkyrie picks out one of your army members and comes back for it two turns later. Bring her down before she does.',
 lore:"Odin gave the orders. This one wins, that one dies, bring me the best of them. Sigrdrifa once let the wrong king live, and for that he put her to sleep behind a wall of fire. Her sisters said nothing. They went on pouring the mead. But the last battle is coming, and everyone in the hall knows how it ends, because he told them himself. So tonight the cups are empty, and the stable is empty. They still choose the best warriors on the field. They have only stopped asking him which side to bring them to."});

/* ========== Hrym's Longships: count the days until they land ========== */
a2D('U',{
 hytide:['The Flood Tide',0,'E',0,0,'w','🌊',null,'R','Opening trump',"Hrym steers from the east with his shield in front of him, and the serpent is churning up the water."],
 hykar:['Karve',1,'C',0,3,'k','🛶',1,'C','Ship',"Six oars on each side, and room for a sheep."],
 hysne:['Snekkja',2,'C',0,5,'k','⛵',1,'U','Ship',"Long and thin, and it can land on any beach you were thinking of sleeping on."],
 hydrg:['Dragon-Ship',3,'C',0,7,'k','🐉',2,'R','Ship',"You take the dragon's head down when you come as a friend. They have not taken it down."],
 hyraid:['Frost-Raider',0,'C',2,2,'','🪓',1,'C','Giant raider',"He jumps over the side before the keel touches."],
 hyberg:['Berg-Giant',0,'C',4,5,'','🧊',1,'U','Giant',"They had to seat him in the middle."],
 hyhrym:['Hrym, at the Helm',3,'C',4,5,'','🧭',2,'R','Captain of the giants',"He has steered this course in his head for a thousand years, and he knows every rock."],
 hymate:['Giant at the Steering Oar',2,'C',3,5,'','🚣',1,'U','Giant',"Starboard is the side he is standing on."],
 hylook:['Lookout in the Bow',1,'C',1,3,'a','🔭',1,'U','Giant',"Land. He says it very quietly."],
 hygull:['Storm Gull',1,'C',2,1,'f','🐦',1,'C','Sea bird',"Where the gulls are, there will be ships tomorrow."],
 hyrow:['Row, You Dogs',0,'S',0,0,'','🥁',null,'C','Spell',"The drum gets a little faster."],
 hyice:['Ice in the Fjord',1,'S',0,0,'','🧊',null,'U','Spell',"You can't run on it, and you can't row through it."],
 hyrail:['Shields Along the Rail',1,'E',0,0,'','🛡️',null,'U','Modifier',"Black and yellow, black and yellow, all the way to the stern."],
 hyhorn:['The Horn from the East',1,'S',0,0,'','📯',null,'U','Spell',"It is answered by another horn, and that one is closer."]});
TOKE.push('hyraid','hyberg');
const isShip=x=>!!foH(x)&&foH(x).tag=='ship',HYC={hykar:[2,0],hysne:[3,0],hydrg:[2,1]};
function hyLand(s,o,x){const i=s.bf.indexOf(x);if(i<0)return;s.bf.splice(i,1);const[n,b]=HYC[x.id];if(b)fSum(s,'hyberg',b,{sick:0});const k=fSum(s,'hyraid',n,{});for(const c of cr(s))if((c.id=='hyraid'||c.id=='hyberg')&&c.sick&&!c.hyL){c.hyL=1;c.sick=0}
 log('The '+fNm(x)+' lands: '+(b?'a Berg-Giant and ':'')+k+' Frost-Raider'+(k==1?'':'s')+' jump ashore.');const w=s.bf.filter(y=>isId(y,'hytide')).length;if(w)fHurt(o,2,'The beach burns. ');sweep()}
function hyTick(s,o,n){for(const x of cr(s).filter(isShip)){x.sea=(x.sea||1)-n;if(x.sea<=0)hyLand(s,o,x)}}
F('hytide',{t:"Your Ships enter tapped and stay at sea: they can't untap, attack or block. At the start of your second turn after that, a Ship lands: it is replaced by its crew, ready to attack, and your opponent loses 2 life. A Ship that is sunk first lands no one.",ai:()=>({s:200}),
 up:(s,o)=>{cr(s).filter(isShip).forEach(x=>{x.tap=1});hyTick(s,o,1)},allyEnter:(s,o,c,x)=>{if(isShip(x)){x.sea=x.id=='hykar'?1:2;x.tap=1;x.stn='sea'}}});
A2W.sea='It is still at sea: it can\'t attack or block.';
TRC.hytide=s=>{const L=cr(s).filter(isShip);return L.length?'At sea: '+L.map(x=>fNm(x)+' ('+x.sea+')').join(', ')+'.':'No sails in sight.'};TRCN.hytide='drowned';
STOK.push(['sea2','Lands in 2 turns','#3a8ab0',c=>c.sea>1,'At sea: it lands in 2 turns and its crew joins the fight. It is tapped, so it can be attacked. Sink it first.'],['sea1','Lands in 1 turn','#c23b3b',c=>c.sea==1,'At sea: it lands at the start of its owner\'s next turn and its crew joins the fight. It is tapped, so it can be attacked. Sink it first.']);
const hyAi=v=>s=>fRoom(s)?{s:v}:null;
F('hykar',{tag:'ship',ev:3,t:'Lands 1 turn sooner. Crew: two Frost-Raiders (2/2).',ai:hyAi(30)});F('hysne',{tag:'ship',ev:4.5,t:'Crew: three Frost-Raiders (2/2).',ai:hyAi(34)});F('hydrg',{tag:'ship',ev:7,t:'Crew: a Berg-Giant (4/5) and two Frost-Raiders (2/2).',ai:hyAi(44)});
F('hyraid',{});F('hyberg',{});F('hymate',{});F('hygull',{});
F('hyhrym',{ev:2,t:'When he enters, your Ships come 1 turn closer to land.',etb:(s,o)=>{log('Hrym takes the helm.');hyTick(s,o,1)},ai:s=>fRoom(s)?{s:cr(s).some(isShip)?42:22}:null});
F('hylook',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('hyrow',{c:0,t:'Gain 1 mana for each of your Ships at sea, up to 2.',ai:a2Mana(s=>Math.min(2,cr(s).filter(isShip).length)),fx:s=>a2Gain(s,Math.min(2,cr(s).filter(isShip).length),'The drum gets faster')});
F('hyice',{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log(fNm(t)+' is stuck in the ice.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));return t&&pw(t)>=2?{s:5+ev(t)+(cr(s).some(x=>isShip(x)&&x.sea==1)?4:0),t}:null}});
F('hyrail',{c:1,t:'Your Ships get +0/+3.',aura:x=>isShip(x)?[0,3]:[0,0],ai:s=>s.bf.some(x=>x.id=='hyrail')?null:{s:cr(s).some(isShip)?16:6}});
F('hyhorn',{c:1,t:'Your Frost-Raiders and Berg-Giants get +1/+1 permanently.',fx:s=>{cr(s).filter(x=>x.id=='hyraid'||x.id=='hyberg').forEach(x=>{x.pa++;x.pd++});log('The horn from the east: +1/+1 for everyone ashore.')},ai:s=>{const n=cr(s).filter(x=>x.id=='hyraid'||x.id=='hyberg').length;return n>=2?{s:8+n*5}:null}});
AIDK.hytide={a2:1,agg:1,d:1.7,k:.35,l:.5,fod:['hylook','hygull'],want:e=>['hydrg','hyhrym']};
a2Foe('odin','en',{n:"Hrym's Longships",ic:'⛵',l:14,mt:'hytide',bg:['#081018','#3a5a70'],
 d:'hykar:3,hysne:3,hydrg:2,hyhrym:2,hymate,hylook:2,hygull:2,hyrow:2,hyice:2,hyrail,hyhorn',
 hint:"Ships do nothing until they land, and they lie there tapped. Sink them before their crews jump ashore.",
 lore:"From the east comes Hrym, with a shield in front of his face. He is old even for a giant, and he has spent his life building ships in a place where there is no wood. Nobody asked him what he was going to use them for. When the sea serpent turns over in its sleep and the water climbs up over the fields, every one of them lifts off the ground at the same time. From the beach you see only a row of small lights. You can count them, and you can count how long you have."});

/* ========== Angrboda's Children: each one is worse ========== */
a2D('B',{
 aniron:['Ironwood in the Dark',0,'E',0,0,'w','🌲',null,'R','Opening trump',"The old one sits in the east, in Ironwood, and raises the brood."],
 anang:['Angrboda, Who Bodes Sorrow',0,'C',0,7,'k','🤰',1,'L','Giantess of Ironwood',"She had three children with Loki. The gods heard about it and came in the night with a sack."],
 anwo:['Wolf in the Cradle',0,'C',2,1,'','🐺',1,'C','Child of Angrboda',"He has had his first tooth since he was born. He has had all of them."],
 ansn:['Snake in the Bathwater',0,'C',1,2,'v','🐍',1,'C','Child of Angrboda',"It was the length of her arm in the morning."],
 angi:['The Girl Who Is Half Blue',0,'C',2,4,'','👧',1,'U','Child of Angrboda',"She never cries. She looks at you as if she were writing something down."],
 annone:['The One Without a Name',0,'C',4,4,'','👶',1,'U','Child of Angrboda',"Even its mother only calls it you."],
 anhag:['Hag of Ironwood',1,'C',1,3,'','🧙‍♀️',1,'U','Troll-woman',"She has delivered every wolf in this forest."],
 anride:['Wolf-Rider',2,'C',3,3,'','🐺',1,'U','Troll-woman',"She uses snakes for reins."],
 anjar:['Jarnvidja, Mother of Wolves',3,'C',3,5,'','🌲',2,'R','Troll-woman',"Iron trees, iron needles, and something breathing in between."],
 anbat:['Night-Raven',1,'C',1,2,'f','🐦‍⬛',1,'C','Ghost bird',"An unbaptised child flies like that, until somebody gives it a name."],
 anmilk:["Wolf's Milk",1,'S',0,0,'','🍼',null,'U','Spell',"It tastes of iron."],
 anfeed:['Feeding Time',0,'S',0,0,'','🥩',null,'C','Spell',"She counts them first, and then she counts the guests."],
 anlul:['Lullaby in the Dark',1,'S',0,0,'','🎵',null,'U','Spell',"It only has one verse, and it's about you."],
 anbite:['First Teeth',1,'S',0,0,'','🦷',null,'C','Spell',"He's only playing."],
 angry:['Gryla, Who Counts the Children',2,'C',2,5,'','👹',1,'U','Troll-woman',"She has a sack, and she has heard about you."],
 anham:['Gnawed Cradle-Board',1,'A',0,0,'','🦴',null,'U','Item',"Every one of them has chewed on it. It hits very hard."],
 ancrad:['The Iron Cradle',1,'E',0,0,'','🛏️',null,'R','Modifier',"She stopped making them out of wood."]});
TOKE.push('anang','anwo','ansn','angi','annone');
const ANC=['anwo','ansn','angi','annone'],isKid=x=>ANC.includes(x.id),anHer=s=>cr(s).find(x=>isId(x,'anang'));
const anNext=s=>ANC[Math.min(3,s.kid||0)];
function anBear(s){if(!anHer(s)||!fRoom(s))return 0;const id=anNext(s),x=Math.max(0,(s.kid||0)-3);s.kid=(s.kid||0)+1;fSum(s,id,1,{pa:x,pd:x});log('Angrboda bears a child: '+D[id][0]+(x?' (+'+x+'/+'+x+')':'')+'.');return 1}
F('aniron',{t:"Angrboda sits in your army. At the start of your turn she bears a child, and each one is worse than the last. While you have another army member, she can't be attacked.",ai:()=>({s:200}),
 etb:s=>{if(!anHer(s)){fSum(s,'anang',1)}},up:s=>{const a=anHer(s);if(a){anBear(s);a.tap=1}}});
TRC.aniron=s=>anHer(s)?'Next child: '+D[anNext(s)][0]+((s.kid||0)>3?' (+'+((s.kid||0)-3)+'/+'+((s.kid||0)-3)+')':'')+'.':'Angrboda is dead.';
const a2Shel=T=>{const s=sideOf(T);return !!s&&isId(T,'anang')&&cr(s).length>1};
F('anang',{tag:'kin',ev:7,t:'Her children stand in front of her: she can only be attacked when she is alone.'});
STOK.push(['shel','Shielded','#6a8a5a',a2Shel,'Her children stand in front of her. She can only be attacked when she is the only army member on her side. Spells can still hit her.']);
F('anwo',{});F('ansn',{});F('angi',{});F('annone',{});F('anbat',{});
F('anhag',{ev:.5,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('anride',{ev:1,t:"She gets +1/+1 while Angrboda lives.",self:c=>{const s=sideOf(c);return s&&anHer(s)?[1,1]:[0,0]}});
F('anjar',{ev:2,t:"Angrboda's children get +1/+1.",aura:x=>isKid(x)?[1,1]:[0,0],ai:s=>fRoom(s)?{s:30+cr(s).filter(isKid).length*5}:null});
F('anmilk',{c:1,t:"Your strongest child of Angrboda gets +2/+2 permanently.",fx:s=>{const t=strongest(cr(s).filter(isKid));if(t){t.pa+=2;t.pd+=2;log(fNm(t)+' drinks: +2/+2.')}},ai:s=>{const t=strongest(cr(s).filter(isKid));return t?{s:12+ev(t)*.5}:null}});
F('anfeed',{c:0,t:"Gain 1 mana for each of Angrboda's children in your army, up to 2.",ai:a2Mana(s=>Math.min(2,cr(s).filter(isKid).length)),fx:s=>a2Gain(s,Math.min(2,cr(s).filter(isKid).length),'Feeding time')});
F('anlul',{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log(fNm(t)+' falls asleep.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));return t&&pw(t)>=2?{s:5+ev(t),t}:null}});
F('anbite',{c:1,t:"Deal 1 damage to target army member, plus 1 for each of Angrboda's children in your army.",fx:(s,o,t)=>{t.dmg+=1+cr(s).filter(isKid).length},ai:a2Dmg(s=>1+cr(s).filter(isKid).length)});
F('angry',{ev:1,t:"When she enters, tap your opponent's weakest untapped army member.",etb:(s,o)=>{const t=weakest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log('Gryla puts '+fNm(t)+' in her sack for a while.')}}});
F('anham',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.anham=x=>isId(x,'anang')?0:(has(x,'f')?3:0)+a2Body(x);AMU.anham={eq:1,p:2,h:1};
F('ancrad',{c:1,t:"Angrboda's children enter with +1/+1.",allyEnter:(s,o,c,x)=>{if(isKid(x)){x.pa++;x.pd++}},ai:s=>s.bf.some(x=>x.id=='ancrad')||!anHer(s)?null:{s:32}});
AIDK.aniron={a2:1,agg:1,d:1.4,k:.6,l:.7,fod:['anhag','anwo','anbat'],nosalv:['anang'],want:e=>['anjar']};
a2Foe('odin','en',{n:"Angrboda's Children",ic:'🤰',l:13,mt:'aniron',bg:['#0a0c0a','#3a4a30'],
 d:'anhag:2,anride:2,angry,anjar:2,anbat:2,anmilk:2,anfeed:2,anlul,anbite:2,ancrad,anham',
 hint:"She bears a worse child every turn and hides behind them. Get her alone, or reach her with spells, before the nameless ones come.",
 lore:"The gods took her children once. They threw the snake into the sea, and they threw the girl down into the dark, and they kept the wolf because he was sweet. Nobody asked what became of the mother. She went home to Ironwood and had more. They don't have famous names. She doesn't tell anyone what they are called, she has learned that much. Each one is a little bigger than the last, and when strangers come, they all come and stand in front of her. They only know one thing about the gods. She has told it to them every night."});
"""
_a2("return s?s.bf.find(x=>x!==T&&isId(x,'shajax')&&isC(x)&&!x.tap):0};","return s?(s.bf.find(x=>x!==T&&isId(x,'shajax')&&isC(x)&&!x.tap)||(typeof a2Shel=='function'&&a2Shel(T)?T:0)):0};")
_a2("{const w=shWall(T);if(w)return msg(D[w.id][0]+' stands over '","{const w=shWall(T);if(w===T)return msg('Her children stand in front of her. She can only be attacked when she is alone.');if(w)return msg(D[w.id][0]+' stands over '")
_a2put(_A2N_JS)
