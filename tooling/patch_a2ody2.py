# patch_a2ody2 (Ben, 2027-01-02): the elites and guardians of Odysseus's Act II. See patch_a2ody.py.
_A2O2_JS=r"""
/* ---- patch_a2ody2: elites ---- */
/* a card the opponent plays, any kind: FOE.oppPlay(s,o,c,x) */
{const _c=cast;cast=function(c,t){const P=G&&G.p,r=_c.apply(this,arguments);try{if(G&&G.e&&G.p===P&&c&&!G.mode){fRun('oppPlay',G.e,G.p,c)}}catch(e){}return r}}

/* ========== 7. Artemis and Apollo: her arrow, then his plague ========== */
a2D('G',{
 twquiv:["The Twins' Quiver",0,'E',0,0,'w','🏹',null,'R','Opening trump',"Niobe said she had fourteen children, and their mother had only two. The two picked up their bows."],
 twart:['Artemis',3,'C',3,4,'a','🌙',2,'R','Goddess of the hunt',"She is kind to small animals and to girls who want to be left alone. She is not kind to anyone else."],
 twapo:['Apollo',3,'C',3,4,'a','☀️',2,'R','God of the silver bow',"He came down from Olympus like the night. First he shot the mules and the dogs, and then the men."],
 twhind:['Golden-Horned Hind',1,'C',1,3,'','🦌',1,'U','Sacred deer',"Heracles chased her for a whole year and never once got close enough to hurt her."],
 twhound:["Actaeon's Hounds",1,'C',2,1,'r','🐕',1,'C','Hunting pack',"Fifty of them, and they had loved him. They hunted for their master all that evening, and could not understand where he was."],
 twnymph:['Huntress of Artemis',1,'C',1,3,'a','🧝‍♀️',1,'U','Nymph',"She swore three things: no husband, no mercy, and no missed shots."],
 twbear:['Bear of Brauron',2,'C',3,4,'','🐻',1,'C','Sacred bear',"Little girls dance for her in yellow dresses. Someone once killed a bear like this, and the city had plague until it said sorry."],
 twcrow:['Crow of Apollo',1,'C',1,2,'f','🐦‍⬛',1,'U','Messenger bird',"It was white until it brought him bad news."],
 twpyth:['Priest of the Silver Bow',1,'C',1,3,'','🧙',1,'R','Priest of Apollo',"He asked for his daughter back, and they laughed at him. He walked along the sea until he was alone, and then he prayed."],
 twniob:['Tears of Niobe',1,'S',0,0,'','😢',null,'R','Spell',"She begged them to leave her the smallest one."],
 twpray:['The Insulted Priest',0,'S',0,0,'','🙏',null,'C','Spell',"Hear me, lord of the silver bow. If I ever built you a roof that pleased you, make them pay for my tears."],
 twbow:['The Silver Bow',1,'A',0,0,'','🏹',null,'U','Item',"Terrible was the sound it made."],
 tworio:['Orion, the Great Hunter',2,'C',4,3,'x','🌌',1,'U','Giant',"He boasted that he would kill every animal on earth. The earth sent a scorpion."]});
AMU.twbow={eq:1,p:2,h:0,k:'a'};
const twHurt=o=>cr(o).filter(x=>x.dmg>0);
function twShoot(s,o){const a=!s.twN;s.twN=a?1:0;if(a){const t=strongest(cr(o)),n=3+2*fCnt(s,'twart')+fCnt(s,'twnymph');if(t){t.dmg+=n;log('Artemis shoots '+fNm(t)+' for '+n+'.')}}
 else{const n=1+fCnt(s,'twapo'),L=cr(o);L.forEach(x=>{x.dmg+=n});if(L.length)log("Apollo's plague: "+n+' damage to each opposing army member.')}
 for(const x of fOn(s,a?'shotA':'shotB'))foH(x)[a?'shotA':'shotB'](s,o,x);sweep()}
F('twquiv',{t:"At the start of your turn, the twins take turns. First Artemis shoots: 3 damage to your opponent's strongest army member. The next turn Apollo shoots: 1 damage to each opposing army member. Then Artemis again.",ai:()=>({s:200}),up:(s,o)=>twShoot(s,o)});
TRC.twquiv=s=>s.twN?'Next: Apollo, '+(1+fCnt(s,'twapo'))+' damage to each.':'Next: Artemis, '+(3+2*fCnt(s,'twart')+fCnt(s,'twnymph'))+' damage to the strongest.';TRCN.twquiv='next';
F('twart',{ev:2,t:'While she is in your army, Artemis\'s arrow deals 2 more damage.',ai:s=>fRoom(s)?{s:45}:null});
F('twapo',{ev:2.5,t:"While he is in your army, Apollo's plague deals 1 more damage.",ai:s=>fRoom(s)?{s:46}:null});
F('twhind',{ev:.5,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('twhound',{});F('twbear',{});F('tworio',{});
F('twnymph',{ev:.7,t:"While she is in your army, Artemis's arrow deals 1 more damage."});
F('twcrow',{ev:.7,t:'Whenever Apollo shoots, it gets +1/+1 permanently.',shotB:(s,o,c)=>{c.pa++;c.pd++}});
F('twpyth',{ev:1,t:'Whenever Apollo shoots, draw a card.',shotB:s=>draw(s,1)});
F('twniob',{c:1,t:'The next of the twins shoots now.',fx:(s,o)=>twShoot(s,o),ai:(s,o)=>{const L=cr(o);if(!L.length)return null;if(!s.twN){const t=strongest(L),n=3+2*fCnt(s,'twart')+fCnt(s,'twnymph');return{s:fHp(t)<=n?12+ev(t):4+ev(t)*.3}}const n=1+fCnt(s,'twapo'),k=L.filter(x=>fHp(x)<=n);return L.length>1||k.length?{s:3+L.length*2+k.reduce((a,x)=>a+ev(x)*1.5,0)}:null}});
F('twpray',{c:0,t:'Gain 1 mana for each damaged opposing army member, up to 3.',ai:a2Mana((s,o)=>Math.min(3,twHurt(o).length)),fx:(s,o)=>a2Gain(s,Math.min(3,twHurt(o).length),'The priest is heard')});
F('twbow',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+0 and has Range.',ai:a2Item(11)});A2WEAR.twbow=x=>(has(x,'f')?3:0)+a2Body(x);
AIDK.twquiv={a2:1,agg:0,d:1.3,k:.6,l:.8,fod:['twhind','twpyth','twhound'],want:e=>['twapo','twart']};
a2Foe('ody','el',{n:'Artemis and Apollo',ic:'🏹',l:13,mt:'twquiv',bg:['#0c1216','#6a7a4a'],
 d:'twart:2,twapo:2,twhind:2,twhound:2,twnymph:2,twbear:2,twcrow,twpyth,twniob:2,twpray:2,twbow,tworio',
 hint:'The twins shoot in turn, and the next shot is always written down. Before Artemis, one big army member is a target. Before Apollo, many small ones are.',
 lore:"Leto had two children, on a small island, with no one there to help her. The girl was born first, and then she helped with the birth of the boy. They have been together ever since. She shoots what is strong and stands alone, and he shoots everyone. You hear a string, and far away something falls. They take turns, and they are never in a hurry, because neither of them has ever missed. Zeus asked them to come. They said they were going hunting anyway."});

/* ========== 8. Hera: the apple goes to the strongest, and everyone wants it ========== */
a2D('W',{
 hrapple:['The Golden Apple',0,'E',0,0,'w','🍎',null,'R','Opening trump',"Someone rolled it in among the wedding guests. Three words were scratched on it: for the fairest."],
 hrhera:['Hera, Queen of the Gods',3,'C',4,6,'','👑',2,'R','Queen of Olympus',"She never forgets anything. Ask the Trojans. Ask Io. Ask Heracles."],
 hrpea:['Peacock of Hera',1,'C',1,3,'f','🦚',1,'U','Sacred bird',"She took the eyes of her dead watchman and put them in its tail, so that they would not be wasted."],
 hrarg:['Argus Panoptes',2,'C',2,5,'as','👁️',1,'R','Hundred-eyed watchman',"He sleeps with two eyes at a time. The other ninety-eight are looking at you."],
 hrsnk:['Serpents in the Cradle',1,'C',1,1,'v','🐍',1,'C','Serpent',"She sent two, one for each boy. In the morning the nurse found the baby holding them like rattles."],
 hrecho:['Echo',1,'C',1,3,'','🗣️',1,'U','Cursed nymph',"She talked so much that Hera took her voice and left her only the ends of other people's words."],
 hrheif:['Io, the White Heifer',1,'C',1,3,'','🐄',2,'U','Cursed girl',"Her father only knew it was her when she wrote her name in the dust with a hoof."],
 hrlad:['Ladon, Keeper of the Apples',3,'C',4,5,'','🐉',2,'R','Dragon of the Hesperides',"He lies around the tree, and he has never closed his eyes. The apples were Hera's wedding present."],
 hrhesp:['Daughter of Evening',2,'C',2,4,'','🌅',1,'R','Hesperid',"They were told to watch the apples. They are the reason the dragon was told as well."],
 hrgad:['The Gadfly',1,'S',0,0,'','🪰',null,'U','Spell',"It followed the heifer across two continents and never let her lie down."],
 hrrage:['Jealous Rage',1,'S',0,0,'','💢',null,'U','Spell',"It is never the god who gets punished."],
 hrdow:["The Queen's Price",0,'S',0,0,'','💎',null,'C','Spell',"She offered him all of Asia. He would rather have had a pretty girl."],
 hrsash:['The Borrowed Sash',1,'A',0,0,'','🎀',null,'U','Item',"She told Aphrodite that it was for somebody else."]});
AMU.hrsash={eq:1,p:2,h:2};
A2BT.push(T=>T.apple);
const hrHold=()=>{for(const s of[G.p,G.e])for(const x of cr(s))if(x.apple)return x;return null};
function hrGive(s,o,t){for(const S of[s,o])cr(S).forEach(x=>{if(x!==t)x.apple=0});if(!t)return;const nw=!t.apple;t.apple=1;if(nw)log('The Golden Apple goes to '+fNm(t)+'.');
 if(o.bf.includes(t)){const n=fCnt(s,'hrhera');if(n){t.dmg+=3*n;log('Hera cannot forgive it: '+3*n+' damage to '+fNm(t)+'.');sweep()}}}
F('hrapple',{t:'At the start of your turn, the strongest army member in play takes the Golden Apple and gets +2/+2 while it holds it. Army members that attack its side must attack it if they can, even while it is untapped.',ai:()=>({s:200}),
 up:(s,o)=>hrGive(s,o,strongest([...cr(s),...cr(o)])),aura:x=>x.apple?[2,2]:[0,0],oaura:x=>x.apple?[2,2]:[0,0]});
TRC.hrapple=()=>{const x=hrHold();return x?'The Apple: '+fNm(x)+'.':'The Apple lies on the table.'};TRCN.hrapple='apple';
STOK.push(['apple','The Apple','#e0b43a',c=>c.apple,'Holds the Golden Apple: +2/+2. Army members that attack its side must attack it if they can, even while it is untapped.']);
F('hrhera',{ev:3,t:'Whenever an opposing army member is given the Golden Apple, or keeps it at the start of your turn, deal 3 damage to it.',ai:s=>fRoom(s)?{s:45}:null});
F('hrpea',{ev:.5,t:'It gets +2/+0 while an opposing army member holds the Golden Apple.',self:c=>{const s=sideOf(c),h=s&&hrHold();return[h&&oppOf(s).bf.includes(h)?2:0,0]}});
F('hrarg',{ev:.5});F('hrsnk',{});F('hrheif',{});
F('hrecho',{ev:.5,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('hrlad',{ev:1.5,t:'While he holds the Golden Apple, he takes 2 less damage from each army member.',dmgIn:(t,n)=>t.apple?-Math.min(n,2):0,ai:s=>fRoom(s)?{s:30}:null});
F('hrhesp',{ev:1,t:'At the start of your turn, if one of your army members holds the Golden Apple, gain 2 life and draw a card.',up:s=>{const h=hrHold();if(h&&s.bf.includes(h)){fGain(s,2);draw(s,1);log('The Daughter of Evening sings under the tree.')}}});
F('hrgad',{c:1,t:"Target opposing army member must attack on your opponent's next turn.",fx:(s,o,t)=>{t.forced=1;t.def=0;log('The gadfly stings '+fNm(t)+': it must attack.')},
 ai:(s,o)=>{const t=fTg(o).filter(x=>!x.tap&&!has(x,'k')&&!x.forced&&!x.stn).sort((a,b)=>ev(b)-ev(a)).find(x=>cr(s).some(b=>!b.tap&&canBlock(b,x)&&(kills(b,x)||fHp(b)>pwr(x)+1)));return t?{s:5+ev(t)*.6,t}:null}});
F('hrrage',{c:1,t:'Deal 4 damage to the army member holding the Golden Apple.',fx:()=>{const x=hrHold();if(x){x.dmg+=4;log('Jealous rage: 4 damage to '+fNm(x)+'.')}},ai:(s,o)=>{const x=hrHold();return x&&o.bf.includes(x)?{s:fHp(x)<=4?16+ev(x):6+ev(x)*.3}:null}});
F('hrdow',{c:0,t:'Gain 1 mana, or 2 if an opposing army member holds the Golden Apple.',ai:a2Mana((s,o)=>{const x=hrHold();return x&&o.bf.includes(x)?2:1}),fx:(s,o)=>{const x=hrHold();a2Gain(s,x&&o.bf.includes(x)?2:1,"The queen's price")}});
F('hrsash',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+2.',ai:a2Item(14)});A2WEAR.hrsash=x=>(x.apple?3:0)+(x.id=='hrlad'?3:0)+a2Body(x);
AIDK.hrapple={a2:1,agg:0,d:1.3,k:.6,l:.8,fod:['hrheif','hrecho'],want:e=>['hrhera','hrlad']};
a2Foe('ody','el',{n:'Hera, Queen of the Gods',ic:'🦚',l:15,mt:'hrapple',bg:['#14101c','#7a6a2a'],
 d:'hrhera:2,hrpea:2,hrarg:2,hrsnk,hrecho:2,hrheif:2,hrlad:2,hrhesp,hrgad,hrrage:2,hrdow:2,hrsash',
 hint:'The strongest army member in play holds the Apple. It gets stronger, and every attacker has to go for it. Decide who you want that to be.',
 lore:"The whole war began because of an apple. It was thrown among the guests at a wedding, for the fairest, and three goddesses put out a hand. Odysseus spent ten years at Troy and ten more at sea because one of them did not get it. Hera has the apple now. She rolls it across the table with one finger and lets it stop wherever it likes. She has noticed something, in all these years. You don't have to hurt people. You only have to tell them that one of them is the best."});

/* ---- the guardians ---- */
/* ========== 9. Poseidon: the sea rises ========== */
a2D('U',{
 psea:['The Rising Sea',0,'E',0,0,'w','🌊',null,'R','Opening trump',"He drives his chariot over the waves, and the sea opens for him out of joy. For everyone else it does the other thing."],
 ppose:['Poseidon, Shaker of the Earth',4,'C',5,6,'','🔱',2,'L','God of the sea',"You blinded my son, little man, and then you told him your name."],
 pketo:['Ketos',3,'C',5,5,'','🐋',2,'R','Sea monster',"He sends one whenever a king annoys him. They usually take the king's daughter."],
 phipp:['Hippocamp',1,'C',2,2,'','🐎',1,'C','Sea horse',"A horse in front, a fish behind, and it can smell a shipwreck a day away."],
 ptrit:['Triton, the Sea-Herald',2,'C',3,3,'','🐚',1,'R','Son of Poseidon',"He blows the shell, and the waves get up or lie down."],
 pnere:['Nereid',1,'C',1,3,'','🧜‍♀️',1,'U','Daughter of the sea',"Fifty sisters. They will save a drowning sailor if they like the look of him."],
 pwreck:['Shipwrecked Crew',1,'C',2,2,'','🛶',1,'C','Lost sailors',"They made the wrong offering, or the right one to the wrong god."],
 pbull:['Bull from the Sea',2,'C',4,3,'b','🐂',1,'U','Gift of Poseidon',"It walks out of the surf, white and perfect. It is meant to be given back."],
 ppetr:['Storm Petrel',1,'C',2,1,'f','🐦',1,'C','Sea bird',"Sailors don't like to see it. It only comes ashore ahead of bad weather."],
 pquak:['Earthquake',2,'S',0,0,'','🌋',null,'U','Spell',"One blow of the trident, and the walls that took ten years to build lie down."],
 pgrud:["The Cyclops's Prayer",1,'S',0,0,'','🙏',null,'R','Spell',"If he must reach home, let him come late, alone, on someone else's ship, and find trouble in his house."],
 pspri:['Salt Spring',0,'S',0,0,'','💧',null,'C','Spell',"He struck the rock on the Acropolis to win the city. Water came out, but you couldn't drink it."],
 pspear:['Three-Pronged Spear',1,'A',0,0,'','🔱',null,'U','Item',"For tuna, they say."]});
AMU.pspear={eq:1,p:2,h:1,k:'b'};
const seaDeep=x=>has(x,'f')||!!(foH(x)&&foH(x).deep),PSM=3;
function seaWave(s,o){const nP=1+(fCnt(s,'ppose')?1:0);log('The wave comes in.');let n=0;const D0=[];
 for(let i=0;i<nP;i++){const t=weakest(cr(o).filter(x=>!seaDeep(x)&&!D0.includes(x)));if(t)D0.push(t)}const m=weakest(cr(s).filter(x=>!seaDeep(x)));if(m)D0.push(m);
 for(const t of D0){const S=sideOf(t);if(!S)continue;const mine=S===s;log(fNm(t)+' drowns.');fDestroy(t);n++;if(mine&&foH(t)&&foH(t).drown)foH(t).drown(s,o,t)}
 sweep();if(n)for(const x of fOn(s,'wave'))foH(x).wave(s,o,x,n)}
function seaRise(s,o,k){for(let i=0;i<k;i++){s.sea=(s.sea||0)+1;if(s.sea%PSM==0)seaWave(s,o)}}
F('psea',{t:"At the start of your turn, the sea rises by 1. Each time it reaches a multiple of 3, a wave drowns the weakest army member on each side. Flying army members can't drown.",ai:()=>({s:200}),up:(s,o)=>{seaRise(s,o,1)}});
TRC.psea=s=>{const k=s.sea||0,n=PSM-k%PSM;return 'Sea level '+k+'. The next wave comes in '+n+'.'};TRCN.psea='sea level';
F('ppose',{deep:1,ev:3,t:"He can't drown. While he is in your army, each wave drowns your opponent's two weakest army members.",ai:s=>fRoom(s)?{s:48}:null});
F('pketo',{deep:1,t:"It can't drown.",ai:s=>fRoom(s)?{s:34}:null});F('phipp',{deep:1,t:"It can't drown."});
F('ptrit',{deep:1,ev:1.5,t:"He can't drown. When he enters, the sea rises by 1.",etb:(s,o)=>{log('Triton blows the shell.');seaRise(s,o,1)},ai:s=>fRoom(s)?{s:(s.sea||0)%PSM==PSM-1?36:18}:null});
F('pnere',{deep:1,ev:1,t:"She can't drown. Whenever a wave comes, draw a card.",wave:s=>draw(s,1)});
F('pwreck',{ev:.3,t:'When they drown, gain 2 mana.',drown:s=>a2Gain(s,2,'Gifts wash up from the wreck')});
F('pbull',{});F('ppetr',{});
F('pquak',{c:2,t:"Deal 2 damage to each army member that doesn't have Flying and can drown.",fx:(s,o)=>{let n=0;for(const S of[s,o])cr(S).forEach(x=>{if(!seaDeep(x)){x.dmg+=2;n++}});if(n)log('The earth shakes: 2 damage to '+n+' army members.')},
 ai:(s,o)=>{let v=0;cr(o).filter(x=>!seaDeep(x)).forEach(x=>{v+=fHp(x)<=2?ev(x)+2:1});cr(s).filter(x=>!seaDeep(x)).forEach(x=>{v-=fHp(x)<=2?ev(x)+.5:.7});return v>=3.5?{s:6+v*1.6}:null}});
F('pgrud',{c:1,t:'Your opponent loses 1 life for every 2 the sea has risen.',fx:(s,o)=>fHurt(o,Math.floor((s.sea||0)/2),'The sea has heard the prayer. '),ai:(s,o)=>{const n=Math.floor((s.sea||0)/2);return n>=o.life?{s:95}:n>=2?{s:5+n*2}:null}});
F('pspri',{c:0,t:'Gain 1 mana for every 3 the sea has risen.',ai:a2Mana(s=>Math.floor((s.sea||0)/3)),fx:s=>a2Gain(s,Math.floor((s.sea||0)/3),'The salt spring')});
F('pspear',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1 and has Bulldoze.',ai:a2Item(12)});A2WEAR.pspear=x=>(has(x,'f')?3:0)+(seaDeep(x)?2:0)+a2Body(x);
AIDK.psea={a2:1,agg:0,d:1.4,k:.55,l:.75,fod:['pwreck','ppetr'],want:e=>['ppose','pketo']};
a2Foe('ody','bo',{n:'Poseidon, Shaker of the Earth',ic:'🔱',l:17,mt:'psea',bg:['#04101a','#1a5a7a'],
 d:'ppose:2,pketo:2,phipp:2,ptrit:2,pnere:2,pwreck:2,pbull,ppetr:2,pquak,pgrud,pspri:2,pspear',
 hint:"The sea rises every turn, and every third step it drowns the weakest army member on each side. Keep someone you can spare, or someone who flies.",
 lore:"Everything that happened to Odysseus after Troy happened because of one sentence. He had put out the Cyclops's eye, he was already in the boat, and he was safe. Then he stood up and shouted his name. The Cyclops lifted his hands and prayed to his father. Poseidon has chased that name for ten years now. He broke the raft. He turned the ship that brought Odysseus home to stone, in sight of its own harbour. Now he stands in the surf himself, and behind him the whole bay is drawing back."});

/* ========== 10. Ares: every death feeds him ========== */
a2D('R',{
 zwar:['The Joy of War',0,'E',0,0,'w','⚔️',null,'R','Opening trump',"Zeus told him to his face that of all the gods, he was the one he hated most."],
 zares:['Ares',3,'C',2,3,'r','🪖',2,'L','God of war',"When Diomedes stabbed him, he screamed as loud as ten thousand men, and both armies stopped to listen."],
 zphob:['Phobos, the Fear',2,'C',3,2,'','😨',1,'R','Son of Ares',"He rides in front. Brave men look at him and remember something they have to do at home."],
 zdeim:['Deimos, the Terror',2,'C',2,4,'','💀',1,'R','Son of Ares',"Fear comes before the battle. His brother comes in the middle of it."],
 zenyo:['Enyo, Sacker of Cities',3,'C',4,4,'','🔥',2,'R','Goddess of war',"When the gods took sides at Thebes, she would not choose. She only wanted to be there."],
 zsown:['Sown Man',0,'C',1,1,'','🌱',1,'C','Warrior from the earth',"He comes up out of the furrow helmet first and looks around for someone to fight."],
 zteeth:["The Dragon's Teeth",1,'S',0,0,'','🦷',null,'U','Spell',"Cadmus sowed them in rows. Then he threw a stone in the middle and stood back."],
 zdrag:['Dragon of the Spring',2,'C',3,3,'','🐉',1,'R','Dragon of Ares',"It guarded the water at Thebes. Everyone who was sent for water belongs to it."],
 zamaz:['Daughter of the Thermodon',1,'C',2,2,'a','🏹',1,'C','Amazon',"The Amazons say he is their father. He has never said otherwise."],
 zvult:['Battlefield Vulture',1,'C',1,2,'f','🦅',1,'U','Sacred bird',"It gets there before the armies do."],
 zhera:['Herald of Ares',1,'C',1,3,'','📯',1,'U','Herald',"He isn't allowed to fight, and he counts the dead for both sides."],
 zspoil:['Strip the Dead',0,'S',0,0,'','🛡️',null,'C','Spell',"Good bronze. He won't be needing it."],
 zslau:['Man for Man',1,'S',0,0,'','🗡️',null,'U','Spell',"They took each other by the beard, and both put the sword in."],
 zchar:['Chariot of the War-God',1,'A',0,0,'','🐎',null,'U','Item',"Fear and Terror hold the reins. The horses breathe fire, but nobody looks at the horses."]});
TOKE.push('zsown');AMU.zchar={eq:1,p:2,h:1};
const zDead=s=>s?s.war||0:0;
const zFeed=(s,o,c,x)=>{s.war=(s.war||0)+1;s.warT=(s.warT||0)+1};
F('zwar',{t:'For each army member on either side that dies in this fight, Ares gets +1/+1 permanently, wherever he is.',ai:()=>({s:200}),allyDie:zFeed,oppDie:zFeed,end:s=>{s.warT=0}});
TRC.zwar=s=>'The fallen: '+zDead(s)+'. Ares is '+(D.zares[3]+zDead(s))+'/'+(D.zares[4]+zDead(s))+'.';TRCN.zwar='fallen';
F('zares',{ev:2,t:'When he dies, he returns to your hand.',self:c=>{const n=zDead(sideOf(c));return[n,n]},die:(s,o,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);s.hand.push(mk('zares'));log('Ares flees to Olympus, screaming. He will be back.')}},ai:s=>fRoom(s)&&!fCnt(s,'zares')?{s:20+zDead(s)*7}:null});
F('zphob',{ev:2,t:"Opposing army members with less power than him can't block."});
A2NB.push(b=>{const s=sideOf(b);if(!s)return false;return oppOf(s).bf.some(x=>isId(x,'zphob')&&pwr(b)<pwr(x))});
F('zdeim',{ev:1.5,t:"When he enters, tap your opponent's strongest untapped army member. It doesn't untap next turn.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){fTap(t,1);log(fNm(t)+' is frozen with terror.')}},ai:(s,o)=>fRoom(s)?{s:16+ev(fTop(cr(o).filter(x=>!x.tap))||{a:0,pa:0,ta:0,f:'',id:'zsown',d:0,pd:0,td:0,dmg:0})}:null});
F('zenyo',{ev:2,t:'Whenever another army member dies, your opponent loses 1 life.',allyDie:(s,o)=>fHurt(o,1,'Enyo laughs. '),oppDie:(s,o)=>fHurt(o,1,'Enyo laughs. '),ai:s=>fRoom(s)?{s:34}:null});
F('zsown',{});
F('zteeth',{c:1,t:'Two Sown Men (1/1) join your army.',fx:s=>{fSum(s,'zsown',2);log('Armed men rise from the furrow.')},ai:s=>cr(s).length<=AM()-2?{s:13}:null});
F('zdrag',{ev:1.5,t:'When it dies, two Sown Men (1/1) join your army.',die:s=>{if(fSum(s,'zsown',2))log('Its teeth fall into the earth.')}});
F('zamaz',{});
F('zvult',{ev:.7,t:'Whenever another army member dies, it gets +1/+0 permanently.',allyDie:(s,o,c)=>{c.pa++},oppDie:(s,o,c)=>{c.pa++}});
F('zhera',{ev:1,t:'The first time another army member dies each turn, draw a card.',allyDie:(s,o,c)=>zHer(s),oppDie:(s,o,c)=>zHer(s)});
function zHer(s){const k=hfTk();if(s.zhT===k)return;s.zhT=k;draw(s,1);log('The Herald counts the dead: a card.')}
F('zspoil',{c:0,t:'Gain 1 mana for each army member that has died since the end of your last turn, up to 3.',ai:a2Mana(s=>Math.min(3,s.warT||0)),fx:s=>a2Gain(s,Math.min(3,s.warT||0),'Strip the dead')});
F('zslau',{c:1,t:'Destroy the weakest army member on each side.',fx:(s,o)=>{for(const S of[s,o]){const t=weakest(cr(S));if(t){log(fNm(t)+' falls.');fDestroy(t)}}},
 ai:(s,o)=>{const a=weakest(cr(s)),b=weakest(cr(o));if(!b)return null;const v=ev(b)-(a?ev(a)*.8:0)+2;return v>=2.5?{s:5+v*2}:null}});
F('zchar',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.zchar=x=>(has(x,'f')?4:0)+(x.id=='zares'?2:0)+(x.id=='zphob'?4:0)+a2Body(x);
AIDK.zwar={a2:1,agg:1,d:1.7,k:.3,l:.35,fod:['zsown','zhera'],want:e=>['zares','zenyo']};
a2Foe('ody','bo',{n:'Ares, Butcher of Men',ic:'🪖',l:18,mt:'zwar',bg:['#1a0606','#7a1a12'],
 d:'zares,zphob:2,zdeim:2,zenyo:2,zteeth:2,zdrag:2,zamaz:2,zvult:2,zhera,zspoil:2,zslau:2,zchar',
 hint:"Every death on either side makes Ares stronger. Don't trade for the sake of trading, and keep a strong army member back for Fear.",
 lore:"The other gods want something from a war: a city, a girl, a debt repaid. Ares just likes it. He changes sides in the middle of a battle. He went into the fighting at Troy, and a man stuck a spear in his belly, and he ran home crying to his father. He has not forgotten whose army that was. His two sons walk on either side of him. Their names are Fear and Terror, and people used to leave gifts for them, before a battle, in the hope that they would stand somewhere else."});

/* ========== 11. Zeus: the thunderbolt counts down ========== */
a2D('U',{
 zbolt:['The Gathering Thunder',0,'E',0,0,'w','🌩️',null,'R','Opening trump',"The Cyclopes made it for him: three parts rain, three parts cloud, three parts fire, and one part fear."],
 zzeus:['Zeus, Father of Gods and Men',4,'C',5,6,'','⚡',2,'L','King of the gods',"He nodded, and the whole of Olympus shook."],
 zeagl:['Storm-Eagle',2,'C',2,3,'f','🦅',1,'U','Bird of Zeus',"It carries the lightning for him, and now and then a shepherd boy."],
 zgany:['Ganymede, the Cupbearer',1,'C',1,3,'','🏺',1,'U','Prince of Troy',"The eagle took him from his father's hill. His father got two very good horses."],
 zkrat:['Kratos, the Strength',2,'C',2,4,'','💪',1,'R','Servant of Zeus',"He nailed Prometheus to the rock and complained that the smith was too slow."],
 zbia:['Bia, the Force',2,'C',3,3,'r','👊',1,'U','Servant of Zeus',"She stands next to her brother and has never been heard to say a word."],
 zthem:['Themis, Keeper of Oaths',2,'C',2,4,'','📜',1,'R','Titaness',"She sits beside him and reminds him what was promised."],
 zbron:['Brontes, the Thunder-Smith',1,'C',1,3,'','🔨',1,'U','Cyclops',"One of three brothers who sat in the dark for an age of the world. They paid for their freedom in lightning."],
 zbria:['Briareus, the Hundred-Handed',3,'C',3,7,'','🖐️',2,'R','Giant',"When the others tried to tie Zeus up, he came and sat down next to the throne, and they thought better of it."],
 zcloud:['Cloud-Gatherer',0,'S',0,0,'','☁️',null,'C','Spell',"The wind drops, and it gets dark in the middle of the day."],
 zhail:['Hail Out of a Clear Sky',1,'S',0,0,'','🧊',null,'U','Spell',"He threw down stones to help his son, and the plain is still covered in them."],
 zoath:['Broken Hospitality',1,'S',0,0,'','🍞',null,'R','Spell',"The guest belongs to Zeus. So does whoever forgets it."],
 zscep:['Sceptre of Kings',1,'A',0,0,'','🪄',null,'U','Item',"Hephaestus made it for Zeus. In the end it belonged to Agamemnon, who was not improved by it."]});
AMU.zscep={eq:1,p:2,h:2};
const ZB=4,zbN=s=>s.bolt==null?ZB:s.bolt;
function zbTick(s,o,n,why){s.bolt=zbN(s)-n;if(why)log(why);if(s.bolt<=0){s.bolt=ZB;zbStrike(s,o);if(fCnt(s,'zzeus')&&G.e&&o.life>0)zbStrike(s,o)}}
function zbStrike(s,o){const t=strongest(cr(o));log('The thunderbolt falls.');if(t){log(fNm(t)+' is struck down.');fDestroy(t)}fHurt(o,2);sweep();for(const x of fOn(s,'bolted'))foH(x).bolted(s,o,x)}
F('zbolt',{t:"The Thunderbolt strikes in 4 turns. It comes 1 turn closer at the start of your turn and each time your opponent plays a card that costs 3 or more. When it strikes, it destroys your opponent's strongest army member and they lose 2 life. Then it counts down from 4 again.",ai:()=>({s:200}),
 up:(s,o)=>zbTick(s,o,1),oppPlay:(s,o,c,x)=>{if(D[x.id]&&D[x.id][1]>=3)zbTick(s,o,1,'Zeus noticed that: the Thunderbolt comes closer.')}});
TRC.zbolt=s=>'Strikes in '+zbN(s)+'.';TRCN.zbolt='turns';
F('zzeus',{ev:3,t:'While he is in your army, the Thunderbolt strikes twice.',ai:s=>fRoom(s)?{s:48}:null});
F('zeagl',{ev:1,t:'When it deals combat damage to your opponent, the Thunderbolt comes 1 turn closer.',hit:(s,o)=>zbTick(s,o,1,'The eagle brings the lightning: the Thunderbolt comes closer.')});
F('zgany',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('zkrat',{ev:1.5,t:"When he enters, tap your opponent's strongest untapped army member. It doesn't untap next turn.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){fTap(t,1);log('Kratos holds '+fNm(t)+' down.')}}});
F('zbia',{});
F('zthem',{ev:1,t:'Whenever the Thunderbolt strikes, your army members get +1/+1 permanently.',bolted:s=>{cr(s).forEach(x=>{x.pa++;x.pd++});log('Themis has reminded everyone: +1/+1.')}});
F('zbron',{ev:1,t:'When he enters, the Thunderbolt comes 1 turn closer.',etb:(s,o)=>zbTick(s,o,1,'Brontes hammers: the Thunderbolt comes closer.'),ai:(s,o)=>fRoom(s)?{s:zbN(s)==1&&!cr(o).length?4:20}:null});
F('zbria',{ev:1,ai:s=>fRoom(s)?{s:28}:null});
F('zcloud',{c:0,t:'Gain 1 mana, or 2 if the Thunderbolt strikes within 2 turns.',ai:a2Mana(s=>zbN(s)<=2?2:1),fx:s=>a2Gain(s,zbN(s)<=2?2:1,'The clouds gather')});
F('zhail',{c:1,t:'Deal 1 damage to each opposing army member.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('Hail: 1 damage to each opposing army member.')},ai:(s,o)=>{const L=cr(o),k=L.filter(x=>fHp(x)<=1);return L.length>=2||k.length?{s:2+L.length*1.6+k.reduce((n,x)=>n+ev(x)*1.6,0)}:null}});
F('zoath',{c:1,t:'The Thunderbolt comes 1 turn closer. Draw a card.',fx:(s,o)=>{draw(s,1);zbTick(s,o,1,'The oath is broken: the Thunderbolt comes closer.')},ai:(s,o)=>({s:zbN(s)==1&&cr(o).length?24:9})});
F('zscep',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+2.',ai:a2Item(12)});A2WEAR.zscep=x=>(has(x,'f')?5:0)+a2Body(x);
AIDK.zbolt={a2:1,agg:0,d:1.4,k:.55,l:.75,fod:['zgany','zbron'],want:e=>['zzeus','zbria']};
a2Foe('ody','bo',{n:'Zeus, Father of Gods and Men',ic:'⚡',l:17,mt:'zbolt',bg:['#0a0c1c','#4a5aa0'],
 d:'zzeus:2,zeagl:2,zgany:2,zkrat:2,zbia,zthem:2,zbron:2,zbria:2,zcloud:2,zhail,zoath,zscep',
 hint:'The Thunderbolt is always in sight. It falls on your strongest army member, and every expensive card you play brings it closer.',
 lore:"It was Zeus who sank the last ship. The crew had eaten the cattle of the Sun, and there had been a promise, so he raised one cloud over an empty sea and threw one bolt. Odysseus floated home on the keel. He has never complained about it, because he knows how it works. A god like this doesn't lose his temper. He gives you time. He puts the thunder where you can see it and lets you count, and then he watches what you do with the days that are left."});
"""
_a2put(_A2O2_JS)
