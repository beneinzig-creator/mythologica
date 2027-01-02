# patch_a2ody (Ben, 2027-01-02): Odysseus's Act II, the Wrath of Olympus. Six regular opponents, two elites, three guardians.
# Every opponent has one rule that no other opponent has; the counters for it stand on its opening trump (TRC) and on the army members
# it touches (STOK). Engine, draw, an answer to fliers and a finisher in every deck. ART: none yet, the cards show their emoji.
_a2("log('The Sly Imp is gone: '+fNm(c)","log((r.nm||'The Sly Imp')+' is gone: '+fNm(c)")
_a2("log('The Sly Imp is gone, but '","log((r.nm||'The Sly Imp')+' is gone, but '")
# a golden army member (King Midas) is worth 1 more when offered
_a2("sv=c=>D[c.id][9]+(c.rec?c.rec.s:0);","sv=c=>D[c.id][9]+(c.rec?c.rec.s:0)+(c.gdn?1:0);")
_A2O_JS=r"""
/* ---- patch_a2ody: the Wrath of Olympus ---- */

/* ========== 1. The Furies: kill, and you are hunted ========== */
a2D('B',{
 fublood:['Blood Guilt',0,'E',0,0,'w','🩸',null,'R','Opening trump',"They are older than Zeus and answer to no one. Blood spilled on the ground cannot be taken back, and it calls them by name."],
 fuery:['Erinys',0,'C',2,2,'f','🦇',1,'C','Fury',"Black-robed, wing-footed, snakes knotted in her hair. She does not hurry. She has never lost a trail."],
 fualec:['Alecto, the Unceasing',3,'C',3,4,'f','🔥',2,'R','Fury',"Alecto means the one who never rests. Once she has your name you will not sleep again either."],
 fumega:['Megaera, the Grudging',2,'C',2,4,'f','👁️',1,'R','Fury',"She keeps the oldest grudges of all and has never forgiven one."],
 futisi:['Tisiphone, Avenger of Murder',3,'C',3,3,'f','⛓️',2,'R','Fury',"She sits at the gate of Tartarus in a dress soaked with blood, and wakes when a murderer comes near."],
 fuclyt:["Clytemnestra's Ghost",1,'C',1,1,'','👻',1,'U','Murdered queen',"Her own son killed her. She shakes the sleeping Furies by the shoulder: wake up, he is getting away."],
 fukin:['Slain Kinsman',1,'C',2,2,'','🗡️',1,'C','Murdered man',"He asks for nothing but that the one who did it should never rest."],
 fuasp:['Serpent of the Furies',1,'C',1,2,'v','🐍',1,'C','Serpent',"Loosed from a Fury's hair, it goes for the heart."],
 fusong:['The Binding Song',1,'S',0,0,'','🎶',null,'U','Spell',"Over the victim they sing it, without a lyre: the song that chains the mind and withers the limbs."],
 fupool:['Blood on the Ground',0,'S',0,0,'','🩸',null,'C','Spell',"The earth drinks it, and it does not wash out."],
 fuscour:['Brass-Studded Scourge',1,'A',0,0,'','🪢',null,'U','Item',"A whip set with brass. Those who have felt it keep looking over their shoulder."],
 fumad:['Madness of the Hunted',1,'E',0,0,'','😱',null,'R','Modifier',"Orestes saw them when no one else did. He ran from city to city, and at every door they were already waiting."]});
TOKE.push('fuery');AMU.fuscour={eq:1,p:2,h:1};
const fuHunt=(s,q)=>cr(s).filter(x=>x.hunt===q.u);
const huntd=c=>{const s=sideOf(c);return !!s&&!!G.e&&oppOf(s).bf.some(x=>x.hunt===c.u)};
function fuSend(s,o,q){if(!q||!o.bf.includes(q))return 0;if(fuHunt(s,q).length)return 0;
 if(fRoom(s)){fSum(s,'fuery',1,{hunt:q.u});log('An Erinys rises and hunts '+fNm(q)+'.');return 1}
 const f=cr(s).find(x=>x.id=='fuery'&&!o.bf.some(y=>y.u===x.hunt));if(f){f.hunt=q.u;log('An Erinys turns to hunt '+fNm(q)+'.');return 1}return 0}
F('fublood',{t:"When an opposing army member kills one of yours, an Erinys (2/2, Flying) joins your army and hunts it. At the start of your turn, each Erinys deals damage equal to her power to the army member she hunts.",
 ai:()=>({s:200}),slain:(s,o,c,v,k)=>{fuSend(s,o,k)},
 up:(s,o)=>{for(const f of cr(s).filter(x=>x.hunt)){const q=o.bf.find(x=>x.u===f.hunt);if(!q){f.hunt=0;continue}const n=pwr(f);if(n>0){q.dmg+=n;log('The '+fNm(f)+' tears at '+fNm(q)+' for '+n+'.')}}sweep()}});
TRC.fublood=(s,o)=>{const L=cr(o||oppOf(s)).filter(huntd);return L.length?'Hunted: '+a2Names(L)+'.':'No one is hunted yet.'};TRCN.fublood='guilt';
STOK.push(['hunted','Hunted','#c23b3b',huntd,'Hunted by an Erinys: at the start of her side\'s turn she deals damage equal to her power to it. Kill her to end the hunt.'],
 ['hunter','Hunting','#8a3bd0',c=>c.hunt&&G&&G.e&&[G.p,G.e].some(s=>s.bf.some(x=>x.u===c.hunt)),'She is hunting an army member: at the start of her side\'s turn she deals damage equal to her power to it.']);
F('fuery',{tag:'fury'});
F('fualec',{tag:'fury',t:'Your other Flying army members get +1/+1.',aura:x=>isC(x)&&has(x,'f')?[1,1]:[0,0],ai:s=>fRoom(s)?{s:34+6*fCnt(s,'fuery')}:null});
F('fumega',{tag:'fury',ev:1,t:'Whenever a Hunted army member dies, your opponent loses 3 life.',oppDie:(s,o,c,x)=>{if(s.bf.some(y=>y.hunt===x.u))fHurt(o,3,'Megaera has her due. ')}});
F('futisi',{tag:'fury',ev:2,t:"When she enters, an Erinys joins your army and hunts your opponent's strongest army member.",etb:(s,o)=>{fuSend(s,o,strongest(cr(o).filter(x=>!huntd(x))))},
 ai:(s,o)=>fRoom(s)?{s:cr(o).some(x=>!huntd(x))?38:12}:null});
F('fuclyt',{ev:.5,t:'When she dies, draw a card.',die:s=>draw(s,1)});
F('fukin',{ev:.5,t:"When an opposing army member kills him, your opponent loses 2 life.",killed:(s,o)=>fHurt(o,2,'The murdered man is avenged. ')});
F('fuasp',{});
F('fusong',{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log('The song binds '+fNm(t)+'.')},
 ai:(s,o)=>{const L=fTg(o).filter(x=>!x.tap),t=fTop(L);if(!t||pw(t)<2)return null;return{s:5+ev(t)+(huntd(t)?3:0),t}}});
F('fupool',{c:0,t:'Gain 1 mana for each Flying army member you have.',ai:a2Mana(s=>cr(s).filter(x=>has(x,'f')).length),fx:s=>a2Gain(s,cr(s).filter(x=>has(x,'f')).length,'Blood on the ground')});
F('fuscour',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(14)});A2WEAR.fuscour=x=>(has(x,'f')?6:0)+(x.hunt?5:0)+a2Body(x);
F('fumad',{c:1,t:"Hunted army members can't block.",ai:(s,o)=>s.bf.some(x=>x.id=='fumad')?null:{s:cr(o).some(huntd)?30:8}});
A2NB.push(b=>{const s=sideOf(b);return s&&oppOf(s).bf.some(x=>isId(x,'fumad'))&&huntd(b)});
AIDK.fublood={a2:1,agg:1,d:1.6,k:.3,l:.35,fod:['fukin','fuclyt'],want:e=>['futisi','fualec']};
a2Foe('ody','en',{n:'The Furies',ic:'🦇',l:14,mt:'fublood',bg:['#14060a','#5a1620'],
 d:'fuclyt:2,fukin,fuasp:2,fumega:2,fualec:2,futisi:2,fusong:2,fupool,fuscour,fumad',
 hint:'Every kill puts a Fury on the killer. Let a small army member do the killing, or strike down the Fury before she wears it out.',
 lore:"Long before there were judges, there were the Furies. They rise from under the earth when blood is spilled, three sisters and a host behind them, and they ask one question only: who did it? Odysseus came home and filled his own hall with dead men. Their fathers have buried them, and some of them have called out a name. The sisters do not care about reasons. They do not hate him, and they cannot be bribed. They will follow whoever did the killing over land and water, until the one who killed is dead, or they are."});

/* ========== 2. Heracles, Driven Mad: wounds make them stronger ========== */
a2D('R',{
 hkmad:['The Madness of Hera',0,'E',0,0,'w','🌀',null,'R','Opening trump',"She could not stop him from being born, so she waited until he had a home and children, and then she sent the madness."],
 hkhera:['Heracles',3,'C',4,6,'b','🦁',2,'R','Son of Zeus',"His eyes rolled and there was foam in his beard. He thought he was fighting giants. Then it passed, and he saw what was on the floor."],
 hklion:['Nemean Lion',2,'C',3,3,'z','🦁',1,'U','First labour',"No spear would go through its hide. In the end he put down the club and used his arms."],
 hkhyd:['Lernaean Hydra',2,'C',3,4,'','🐉',1,'R','Second labour',"For every head he cut off, two grew back, until his nephew came running with a torch."],
 hkboar:['Erymanthian Boar',1,'C',2,3,'b','🐗',1,'C','Fourth labour',"He carried it home alive on his shoulders. King Eurystheus hid in a storage jar until it was gone."],
 hkbird:['Stymphalian Birds',1,'C',1,2,'f','🪶',1,'U','Sixth labour',"Their feathers are bronze, and they let them fall like arrows."],
 hkbull:['Cretan Bull',1,'C',4,2,'n','🐂',1,'C','Seventh labour',"It came out of the sea and ran mad across Crete. He wrestled it down and rode it home."],
 hkgery:['Geryon, the Three-Bodied',3,'C',3,7,'','🛡️',2,'R','Tenth labour',"Three bodies joined at the waist, three shields, three spears. He still only had one herd of cattle."],
 hkiol:['Iolaus, the Torch-Bearer',1,'C',1,3,'','🔥',1,'U','Nephew of Heracles',"He burned the stump before the next head could grow. He never left his uncle's side, not even in the bad years."],
 hkclub:['Olive-Wood Club',1,'A',0,0,'','🏏',null,'U','Item',"He tore up a wild olive by the roots and never found a better weapon."],
 hkshirt:['Shirt of Nessus',1,'S',0,0,'','👕',null,'U','Spell',"His wife sent it as a gift. The centaur's blood in the cloth burned to the bone, and it would not come off."],
 hkdone:['A Labour Done',0,'S',0,0,'','🏺',null,'C','Spell',"Ten labours, the oracle said. The king found fault with two of them and asked for two more."]});
AMU.hkclub={eq:1,p:2,h:1};
const hkN=s=>cr(s).filter(x=>x.hkm).length;
F('hkmad',{t:'Your army members must attack every turn if they can. Whenever one of your army members survives damage, it gets +1/+1 permanently.',ai:()=>({s:200}),
 asurv:(s,o,c,x)=>{const n=isId(x,'hkhera')?2:1;x.pa+=n;x.pd+=n;x.hkm=(x.hkm||0)+n;log(fNm(x)+' only gets angrier: +'+n+'/+'+n+'.')},
 up:s=>{cr(s).forEach(x=>{x.forced=1})}});
TRC.hkmad=s=>{const n=hkN(s);return n?'Maddened: '+a2Names(cr(s).filter(x=>x.hkm))+'.':'No one has been wounded yet.'};TRCN.hkmad='rage';
STOK.push(['madd','Maddened','#e0502d',c=>c.hkm,'It survived being hurt and grew stronger. Kill it in one blow: every wound it survives makes it stronger again.']);
F('hkhera',{ev:2,t:'The Madness of Hera gives him +2/+2 instead of +1/+1.',ai:s=>fRoom(s)?{s:45}:null});
F('hklion',{ev:1.5,ai:s=>fRoom(s)?{s:20}:null});
F('hkhyd',{ev:1.5,t:'Whenever it survives damage, it heals fully.',surv:(s,o,c)=>{c.dmg=0;c.svd=0;log('The Hydra\'s heads grow back.')}});
F('hkboar',{});F('hkbull',{});
F('hkbird',{ev:1,t:'When they enter, deal 1 damage to each other army member.',etb:(s,o,c)=>{let n=0;for(const S of[s,o])cr(S).forEach(x=>{if(x!==c){x.dmg++;n++}});if(n)log('Bronze feathers rain down: 1 damage to each other army member.')},
 ai:(s,o)=>{if(!fRoom(s))return null;let v=6+(a2Fly(s,o)>0?8:0);cr(s).forEach(x=>{v+=fHp(x)<=1?(x.id=='hklion'&&!x.rs?3:-ev(x)*1.5):2.5});cr(o).forEach(x=>{v+=fHp(x)<=1?ev(x)*1.5:.5});return v>0?{s:v}:null}});
F('hkgery',{ev:1.5,t:'Whenever he survives damage, your opponent loses 2 life.',surv:(s,o)=>fHurt(o,2,'Geryon strikes back with another arm. ')});
F('hkiol',{ev:1,t:'When he enters, draw a card and deal 1 damage to your strongest other army member.',etb:(s,o,c)=>{draw(s,1);const t=strongest(cr(s).filter(x=>x!==c));if(t){t.dmg++;log('Iolaus\'s torch burns '+fNm(t)+'.')}},
 ai:s=>{if(!fRoom(s))return null;const t=strongest(cr(s));return{s:t?(fHp(t)>1||(t.id=='hklion'&&!t.rs)?22:-1):9}}});
F('hkclub',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.hkclub=x=>(x.id=='hkhera'?6:0)+(has(x,'b')?2:0)+a2Body(x);
F('hkshirt',{c:1,t:'Deal 2 damage to target army member, yours or an opposing one.',fx:(s,o,t)=>{t.dmg+=2},
 ai:(s,o)=>{const k=fAiKill(o,2,2.4),h=cr(s).filter(x=>fHp(x)>2&&!x.sick||fHp(x)>2&&x.id=='hkhera').sort((a,b)=>(b.id=='hkhera'?9:0)-(a.id=='hkhera'?9:0)||(b.id=='hkgery'||b.id=='hkhyd'?4:0)-(a.id=='hkgery'||a.id=='hkhyd'?4:0)||fHp(b)-fHp(a))[0];
  if(k&&(!h||h.id!='hkhera'||k.s>7))return{s:k.s+10,t:k.t};if(h)return{s:h.id=='hkhera'?16:8,t:h};return null}});
F('hkdone',{c:0,t:'Gain 1 mana for each of your army members that has survived damage.',ai:a2Mana(hkN),fx:s=>a2Gain(s,hkN(s),'A labour done')});
AIDK.hkmad={a2:1,agg:1,d:1.3,k:.5,l:.7,fod:['hkiol','hkboar','hkbird'],want:e=>['hkhera','hkgery']};
a2Foe('ody','en',{n:'Heracles, Driven Mad',ic:'🦁',l:15,mt:'hkmad',bg:['#1a0a06','#8a3a1a'],
 d:'hkhera:2,hklion:2,hkhyd:2,hkboar,hkbird:2,hkbull,hkgery,hkiol:2,hkclub,hkshirt,hkdone:2',
 hint:'Everything he brings must attack, and every wound it survives makes it stronger. Wait, block well, and kill in one blow.',
 lore:"He is the strongest man who ever lived, and Hera has hated him since before he was born. When he had a wife and children and was happy, she sent the madness, and when it lifted he had killed them. The labours were his penance. Now Odysseus has angered Olympus, and the queen of the gods remembers how easily Heracles breaks. He does not know where he is. He sees the lion again, and the hydra, and the birds with the bronze wings, and he fights beside them as if they had always been his. He can't stop. Hurting him only makes it worse."});

/* ========== 3. The Automatons of Hephaestus: strong while they are wound up ========== */
a2D('W',{
 auforge:['The Forge of Hephaestus',0,'E',0,0,'w','⚒️',null,'R','Opening trump',"Twenty bellows breathe on their own, and golden girls with minds of their own hold up the lame god as he walks."],
 autalo:['Talos',3,'C',6,6,'','🗿',2,'R','Automaton',"He walked around Crete three times a day and threw rocks at ships. One vein ran from his neck to his ankle, closed with a single nail."],
 auhand:['Golden Handmaiden',1,'C',1,3,'','👩',1,'R','Handmaiden of the forge',"Made of gold, and she can think and speak. She notices first when something has stopped."],
 auhound:['Hounds of Gold and Silver',1,'C',4,3,'','🐕',1,'C','Automaton',"Hephaestus made them to guard a king's door. They don't age, and they don't sleep."],
 aubull:['Bronze-Hoofed Bulls',2,'C',3,6,'','🐂',1,'U','Automaton',"They breathe fire, and someone has to plough a field with them."],
 aueagl:['The Liver-Eating Eagle',2,'C',3,4,'f','🦅',1,'U','Automaton',"Some say he forged it himself, wound it up, and sent it to Prometheus every morning."],
 autrip:['Walking Tripod',1,'C',1,2,'','🍲',1,'C','Automaton',"Twenty tables on golden wheels roll to the gods' feast by themselves, and roll home again after."],
 auceda:['Cedalion',2,'C',2,4,'','👦',1,'R','Apprentice of Hephaestus',"The servant who rode on a blind giant's shoulders and told him where to walk. In the forge he knows where every key goes."],
 aurock:['Hurled Boulder',1,'S',0,0,'','🪨',null,'C','Spell',"The sailors saw him bend down and pick up a piece of the cliff."],
 auichor:['Fresh Ichor',0,'S',0,0,'','⚗️',null,'U','Spell',"The blood of the gods, poured in at the ankle. Then the nail goes back."],
 aukey:['Bronze Nail',1,'A',0,0,'','📌',null,'U','Item',"The whole of Talos hung on this. Medea talked him into letting her pull it out."],
 auanvil:['The Unwearied Anvil',1,'E',0,0,'','🔨',null,'R','Modifier',"What leaves the anvil twice leaves it stronger."]});
AMU.aukey={eq:1,p:1,h:2};
const AUW=3,isAuto=x=>!!foH(x)&&foH(x).tag=='auto',auKeyed=x=>amOf(x).some(a=>a.id=='aukey');
const auStop=s=>cr(s).filter(x=>x.stn=='stop');
function auWind(s,x){const was=x.stn=='stop';x.wnd=AUW;if(was){x.stn=0;x.tap=0;x.frz=0}const k=s.bf.filter(y=>isId(y,'auanvil')).length;if(k){x.pa+=k;x.pd+=k}log(fNm(x)+' is rewound'+(k?' and comes off the anvil stronger.':'.'))}
F('auforge',{t:'Your Automatons enter wound up for 3 turns. At the end of each of your turns they run down by 1, and at 0 they stop: they tap and can\'t untap, attack or block until they are rewound. Offering a stopped Automaton gives 1 more mana.',ai:()=>({s:200}),
 allyEnter:(s,o,c,x)=>{if(isAuto(x)){x.wnd=isId(x,'autalo')?2:AUW}},
 end:s=>{for(const x of cr(s)){if(!isAuto(x)||x.stn||auKeyed(x))continue;x.wnd=(x.wnd||AUW)-1;if(x.wnd<=0){x.wnd=0;x.stn='stop';x.tap=1;log(fNm(x)+' has run down and stops.')}}},
 up:s=>{auStop(s).forEach(x=>{x.tap=1})},
 allySac:(s,o,c,x)=>{if(x.stn=='stop')a2Gain(s,1,'The stopped '+fNm(x)+' is melted down')}});
TRC.auforge=s=>{const n=auStop(s).length,L=cr(s).filter(x=>isAuto(x)&&!x.stn&&x.wnd==1&&!auKeyed(x));return(n?n+' stopped. ':'')+(L.length?'About to stop: '+a2Names(L)+'.':n?'':'Everything is running.')};TRCN.auforge='nails';
STOK.push(['wnd1','1 turn left','#e8c34a',c=>!c.stn&&c.wnd==1&&!auKeyed(c),'Wound up for 1 more turn: at the end of its owner\'s turn it stops.'],
 ['wnd2','2 turns left','#d9a22b',c=>!c.stn&&c.wnd==2&&!auKeyed(c),'Wound up for 2 more turns, then it stops.'],
 ['wnd3','3 turns left','#b8862b',c=>!c.stn&&c.wnd>=3&&!auKeyed(c),'Wound up for 3 more turns, then it stops.'],
 ['stop','Stopped','#8a8a8a',c=>c.stn=='stop','Run down: it is tapped and can\'t untap, attack or block until it is rewound.']);
F('autalo',{tag:'auto',t:'He enters wound up for only 2 turns.',ai:s=>fRoom(s)?{s:45}:null});
F('auhand',{ev:3,t:'At the start of your turn, she rewinds your strongest stopped Automaton.',up:s=>{const t=strongest(auStop(s));if(t)auWind(s,t)},ai:s=>fRoom(s)?{s:fCnt(s,'auhand')?12:cr(s).length?40:18}:null});
F('auhound',{tag:'auto'});
F('aubull',{tag:'auto',ev:1,t:'When they attack, they deal 1 damage to each opposing army member.',atk:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('The bulls breathe fire: 1 damage to each opposing army member.');sweep()}});
F('aueagl',{tag:'auto'});
F('autrip',{tag:'auto',ev:.5,t:'When it enters, draw a card.',etb:s=>draw(s,1)});
F('auceda',{ev:1,t:'When he enters, rewind all your Automatons.',etb:s=>{cr(s).filter(isAuto).forEach(x=>{if(x.stn||x.wnd<AUW)auWind(s,x)})},ai:s=>{if(!fRoom(s))return null;const n=auStop(s).length,m=cr(s).filter(x=>isAuto(x)&&!x.stn&&x.wnd==1).length;return{s:8+n*14+m*6}}});
F('aurock',{c:1,t:'Deal 3 damage to target army member, or 5 if Talos is in your army.',fx:(s,o,t)=>{t.dmg+=fCnt(s,'autalo')?5:3},ai:a2Dmg(s=>fCnt(s,'autalo')?5:3)});
F('auichor',{c:0,t:'Gain 1 mana, plus 1 for each of your stopped Automatons. Then rewind them all.',ai:(s,o,c)=>auStop(s).length?{s:75}:a2Mana(()=>1)(s,o,c),fx:s=>{const L=auStop(s);a2Gain(s,1+L.length,'Fresh ichor');L.forEach(x=>auWind(s,x))}});
F('aukey',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+2 and never runs down.',ai:a2Item(13)});A2WEAR.aukey=x=>isAuto(x)?(x.stn?-1:4)+(x.id=='autalo'?8:0)+a2Body(x):0;
{const _w=thWear;thWear=function(a,t,s){const r=_w.apply(this,arguments);try{if(!r&&a&&a.id=='aukey'&&t.stn=='stop')auWind(s,t)}catch(e){}return r}}
F('auanvil',{c:1,t:'Whenever you rewind an Automaton, it gets +1/+1 permanently.',ai:s=>s.bf.some(x=>x.id=='auanvil')?null:{s:fCnt(s,'auhand')||s.hand.some(x=>x.id=='auichor'||x.id=='auceda')?20:7}});
AIDK.auforge={a2:1,agg:1,d:2.2,k:.2,l:.4,fod:['autrip'],want:e=>['autalo'],
 always:e=>{/* a stopped machine no one will rewind soon is scrap: melt it when that buys the next one */
  const L=auStop(e);if(!L.length||e._ro>=3)return 0;{const T=e.hand.find(x=>x.id=='autalo'),t=weakest(L);if(T&&t&&t.id!='autalo'&&cost(T)>e.mana&&e.mana+sv(t)+1>=cost(T)){e._ro++;offer(e,t);G.eForce=T;return 1}}const soon=e.hand.some(x=>x.id=='auichor')||e.hand.some(x=>x.id=='auceda'&&cost(x)<=e.mana);if(soon)return 0;
  const safe=fCnt(e,'auhand')?1:0;if(L.length<=safe)return 0;const t=weakest(L),g=sv(t)+1,b=e.hand.filter(x=>cost(x)>e.mana&&cost(x)<=e.mana+g&&(()=>{try{const P=planScore(x);return P&&P.s>0}catch(z){return 0}})()).sort((a,b)=>cost(b)-cost(a))[0];
  if(!b&&cr(e).length<AM())return 0;if(!b&&!e.hand.some(x=>D[x.id][2]=='C'&&cost(x)<=e.mana+g))return 0;e._ro++;offer(e,t);if(b)G.eForce=b;return 1}};
a2Foe('ody','en',{n:'The Automatons of Hephaestus',ic:'⚒️',l:14,mt:'auforge',bg:['#120c08','#8a5a1e'],
 d:'autalo:2,auhand:2,auhound:2,aubull:2,aueagl,autrip:2,auceda,aurock,auichor:2,aukey,auanvil',
 hint:'They hit harder than anything their size, and then they run down. Hold out, strike while they stand still, and get rid of the Golden Handmaiden.',
 lore:"Hephaestus was thrown from Olympus twice and lives down in the fire now, where no one laughs at how he walks. He makes things that don't laugh. Dogs of gold and silver, bulls with fire in their mouths, tables that roll to dinner on their own, and Talos, who is as tall as a harbour wall. Poseidon is his uncle, and has asked a favour. They come down the beach all at once, with a sound like a hundred pans. Every one of them has a key in its back, and every key is turning."});

/* ========== 4. Hecate of the Three Roads: torches, keys, hounds, in that order, every turn (Ben, 2027-01-02: instead of Hermes, who is the friendly visitor of the Godsend) ========== */
a2D('U',{
 hcroad:['The Three Roads',0,'E',0,0,'w','🌒',null,'R','Opening trump',"Where three roads meet stands a pillar with three faces. People leave supper at the foot of it, and nobody looks back on the way home."],
 hchec:['Hecate',4,'C',3,4,'','🌘',2,'R','Goddess of the crossroads',"Zeus took power from every one of the old gods. He left hers alone, in the sky, the earth and the sea, and nobody has ever asked him why."],
 hcmed:['Medea, Priestess of Hecate',2,'C',2,4,'','🧪',1,'R','Witch',"She swore by the goddess who lives in the corner of her hearth. She was still a girl then, and very good with plants."],
 hchecu:['Hecuba, the Queen Who Barked',2,'C',3,3,'','👑',1,'R','Queen of Troy',"She was given to Odysseus as his share of Troy. She opened her mouth to curse him, and she barked."],
 hchnd:['Black Hound',1,'C',2,2,'','🐕‍🦺',1,'C','Hound of Hecate',"First the village dogs go quiet. Then you hear hers."],
 hcgal:['Galinthias the Polecat',1,'C',1,3,'','🦡',1,'U','Servant of Hecate',"She told one good lie to help a friend, and the gods made her a polecat for it. Hecate took her in."],
 hcemp:['Empusa',2,'C',3,2,'d','🦵',1,'U','Ghost of the road',"She is a beautiful woman with one leg of bronze. If you shout insults at her, she runs away screaming, but hardly anyone thinks of it in time."],
 hcstr:['Screech Owl',1,'C',1,2,'f','🦉',1,'C','Night bird',"Old women hang whitethorn in the window against it. The child inside sleeps with his fists closed."],
 hcmoon:['Drawing Down the Moon',1,'S',0,0,'','🌕',null,'R','Spell',"The witches of Thessaly can do it with a few words. It comes down slowly, like something very heavy on a rope."],
 hcsup:['Supper at the Crossroads',0,'S',0,0,'','🍞',null,'C','Spell',"Bread, eggs and a little fish, on the last night of the month. By morning it is gone, and so are the poor."],
 hctab:['Curse on a Lead Sheet',1,'S',0,0,'','📜',null,'U','Spell',"You write the name, roll it up, drive a nail through it and drop it down a well. It works better if you spell the name right."],
 hctor:['Twin Torches',1,'A',0,0,'','🔥',null,'U','Item',"She was the only one who heard Persephone scream. She came out of her cave with a torch in each hand and went to look."],
 hcpil:['The Pillar with Three Faces',1,'E',0,0,'','🗿',null,'U','Modifier',"Every house in Athens has one by the door. You ask it before you go out."]});
AMU.hctor={eq:1,p:2,h:0,k:'a'};
const HCR=['Torches','Keys','Hounds'];
/* she takes the next road; n: how many in a row */
function hcGo(s,o,n){for(let i=0;i<(n||1);i++){const r=(s.hcr||0)%3;s.hcr=(s.hcr||0)+1;
 if(r==0){const t=strongest(cr(o));if(t)t.dmg+=2;log('The road of Torches: '+(t?fNm(t)+' takes 2 damage.':'there is no one to burn.'))}
 else if(r==1){draw(s,1);log('The road of Keys: '+(s===G.p?'you draw':s.nm+' draws')+' a card.')}
 else log('The road of Hounds: '+(fSum(s,'hchnd',1)?'a Black Hound comes running.':'there is no room for another Hound.'));
 for(const h of fOn(s,'road'))foH(h).road(s,o,h);sweep()}}
F('hcroad',{t:"At the start of your turn, take the next of the three roads. Torches: your opponent's strongest army member takes 2 damage. Keys: draw a card. Hounds: a Black Hound (2/2) joins your army.",ai:()=>({s:200}),up:(s,o)=>hcGo(s,o,1)});
TRC.hcroad=s=>'Next road: '+HCR[(s.hcr||0)%3]+'.';TRCN.hcroad='dawn';
F('hchec',{ev:4,t:'When she enters, take all three roads, one after another.',etb:(s,o)=>hcGo(s,o,3),ai:s=>fRoom(s)?{s:46}:null});
F('hcmed',{ev:1.5,t:'Whenever you take a road, your opponent loses 1 life.',road:(s,o)=>fHurt(o,1,'Medea says the words. ')});
F('hchecu',{ev:1,t:'Your Black Hounds get +1/+1.',aura:x=>isId(x,'hchnd')?[1,1]:[0,0]});
F('hchnd',{});F('hcemp',{});F('hcstr',{});
F('hcgal',{ev:.5,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('hcmoon',{c:1,t:'Take the next road now.',fx:(s,o)=>hcGo(s,o,1),ai:(s,o)=>{const r=(s.hcr||0)%3,t=strongest(cr(o));return r==0?(t?{s:fHp(t)<=2?16+ev(t):7}:null):r==1?{s:8}:fRoom(s)?{s:13}:null}});
F('hcsup',{c:0,t:'Gain 1 mana, or 2 if you have a Black Hound.',ai:a2Mana(s=>fCnt(s,'hchnd')?2:1),fx:s=>a2Gain(s,fCnt(s,'hchnd')?2:1,'Supper is laid out')});
F('hctab',{c:1,t:'Target army member gets -2/-2 permanently.',fx:(s,o,t)=>{t.pa-=Math.min(2,Math.max(0,pw(t)));t.pd-=2;log(fNm(t)+' is cursed: -2/-2.')},ai:a2Dmg(2)});
F('hctor',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+0 and has Range.',ai:a2Item(13)});A2WEAR.hctor=x=>(has(x,'f')?3:0)+a2Body(x);
F('hcpil',{c:1,t:'Whenever you take a road, gain 1 life.',road:s=>fGain(s,1),ai:s=>s.bf.some(x=>x.id=='hcpil')?null:{s:17}});
AIDK.hcroad={a2:1,agg:1,d:1.6,k:.5,l:.6,fod:['hcgal','hcstr'],want:e=>['hchec']};
a2Foe('ody','en',{n:'Hecate of the Three Roads',ic:'🌒',l:14,mt:'hcroad',bg:['#0a0a16','#5a4a7a'],
 d:'hchec:2,hcmed,hchecu,hchnd:2,hcgal:2,hcemp:2,hcstr:2,hcmoon,hcsup:2,hctab,hctor,hcpil',
 hint:'Every turn she takes the next of three roads: Torches, Keys, then Hounds. You always know which one is coming, so keep your best army member healthy when the torches are next.',
 lore:"Hecate is older than Olympus. When Zeus shared out the world he took something from every one of the old gods, but he let her keep a piece of all three parts: the sky, the earth and the sea. She never asked for a palace. She lives where roads meet, and that is where people go at night when they want something they can't ask for in a temple. Medea did. Circe did, and some say she is Hecate's daughter. So when Odysseus comes to a place where three roads meet, there is already a light there, and then there are two, and dogs. She doesn't mind him. She only wants to know which way he is going, and she has the key to every one of them."});

/* ========== 5. Medusa and the Gorgons: fight one and you turn to stone ========== */
a2D('G',{
 mdgaze:['The Garden of Statues',0,'E',0,0,'w','🗿',null,'R','Opening trump',"On the road to her cave stood men and animals of stone, all of them looking the same way."],
 mdmedu:['Medusa',3,'C',3,5,'','🐍',2,'R','Gorgon',"She was beautiful once. Athena changed that, and made sure no one would ever look at her again and say so."],
 mdsthe:['Stheno, the Mighty',2,'C',3,4,'','💪',1,'R','Gorgon',"Medusa could die. Stheno can't, and she has killed more men than both her sisters together."],
 mdeury:['Euryale, the Far-Crying',2,'C',2,4,'','📢',1,'R','Gorgon',"When they found Medusa's body, Euryale screamed. Athena made a flute to copy the sound."],
 mdgirl:['Young Gorgon',1,'C',1,3,'','👧',1,'C','Gorgon',"The snakes are still small. They already know where to look."],
 mdvip:['Libyan Viper',1,'C',1,1,'v','🐍',1,'C','Serpent',"Perseus flew home over the desert with the head in a bag. Wherever a drop fell, one of these crawled out."],
 mdgrai:['The Grey Sisters',1,'C',1,4,'','👵',1,'U','Sisters of the Gorgons',"Three old women with one eye and one tooth between them. They pass the eye around so that someone is always looking."],
 mdchry:['Chrysaor, the Golden Sword',3,'C',5,5,'','⚔️',2,'R','Son of Medusa',"When her head came off, he stepped out of her neck, fully grown, with a golden sword in his hand."],
 mdfoal:['Winged Foal',0,'C',3,3,'f','🐎',1,'U','Child of Medusa',"White, wet and furious. It was in the air before it had learned to stand."],
 mdhall:['Hall of the Stone Guests',1,'E',0,0,'','🏛️',null,'R','Modifier',"Some of them still have their mouths open."],
 mdshat:['Shatter',1,'S',0,0,'','💥',null,'U','Spell',"Stone does not bleed. It just comes apart."],
 mdtoll:['Gifts of the Frightened',0,'S',0,0,'','🎁',null,'C','Spell',"The villagers leave food at the edge of the garden and go home without looking up."],
 mdmeet:['Meet Her Eyes',1,'S',0,0,'','👁️',null,'U','Spell',"Everyone was told not to. Everyone thinks: only for a moment."],
 mdvial:["Gorgon's Blood",1,'A',0,0,'','🧪',null,'U','Item',"Blood from her left side kills, and blood from her right side raises the dead. The bottles look the same."]});
TOKE.push('mdfoal');AMU.mdvial={eq:1,p:1,h:0,k:'v'};
const isGorg=x=>!!foH(x)&&foH(x).tag=='gorgon',stoned=o=>cr(o).filter(x=>x.stn=='stone');
function mdStone(s,o,x,n){if(!o.bf.includes(x)||x.stn=='stone')return 0;x.stn='stone';x.stT=n||2;x.def=0;log(fNm(x)+' turns to stone.');for(const h of fOn(s,'petr'))foH(h).petr(s,o,h,x);return 1}
F('mdgaze',{t:"When an opposing army member fights one of your Gorgons, it turns to stone for 2 turns: it can't attack or block. The count goes down at the end of each of your opponent's turns.",ai:()=>({s:200}),
 clash:(s,o,c,m,x)=>{if(isGorg(m)&&o.bf.includes(x))mdStone(s,o,x,2)},
 oend:(s,o)=>{for(const x of stoned(o)){x.stT=(x.stT||1)-1;if(x.stT<=0){x.stn=0;log(fNm(x)+' is flesh again.')}}}});
TRC.mdgaze=(s,o)=>{const L=stoned(o||oppOf(s));return L.length?'Stone: '+L.map(x=>fNm(x)+' ('+x.stT+' turn'+(x.stT>1?'s':'')+')').join(', ')+'.':'No one has turned to stone yet.'};TRCN.mdgaze='tower';
STOK.push(['stone1','Stone: 1 turn','#9a9a8a',c=>c.stn=='stone'&&c.stT<=1,'Turned to stone: it can\'t attack or block. It is flesh again at the end of its owner\'s next turn.'],
 ['stone2','Stone: 2 turns','#7a7a6a',c=>c.stn=='stone'&&c.stT>1,'Turned to stone: it can\'t attack or block for 2 of its owner\'s turns.']);
F('mdmedu',{tag:'gorgon',ev:3,t:"When she enters, your opponent's strongest army member turns to stone. When she dies, a Winged Foal (3/3, Flying) joins your army.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.stn));if(t)mdStone(s,o,t)},die:s=>{if(fSum(s,'mdfoal',1))log('A winged foal leaps from Medusa\'s neck.')},ai:s=>fRoom(s)?{s:46}:null});
F('mdsthe',{tag:'gorgon',ev:1,t:'She gets +1/+0 for each opposing army member that is stone.',self:c=>{const s=sideOf(c);return[s?stoned(oppOf(s)).length:0,0]}});
F('mdeury',{tag:'gorgon',ev:1,t:'When another of your Gorgons dies, your opponent loses 3 life.',allyDie:(s,o,c,x)=>{if(isGorg(x))fHurt(o,3,'Euryale screams for her sister. ')}});
F('mdgirl',{tag:'gorgon',ev:1});F('mdvip',{});
F('mdgrai',{ev:.5,t:'When they enter, draw a card.',etb:s=>draw(s,1)});
F('mdchry',{ai:s=>fRoom(s)?{s:26}:null});F('mdfoal',{});
F('mdhall',{c:1,t:'Whenever an opposing army member turns to stone, your opponent loses 1 life and you gain 1.',petr:(s,o)=>{fHurt(o,1,'Another guest for the hall. ');fGain(s,1)},ai:s=>s.bf.some(x=>x.id=='mdhall')?null:{s:cr(s).some(isGorg)?19:6}});
F('mdshat',{c:1,t:'Destroy target army member that is stone.',fx:(s,o,t)=>{if(t&&t.stn=='stone'){fDestroy(t);log(fNm(t)+' shatters.')}},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>x.stn=='stone'));return t&&ev(t)>=3?{s:20+ev(t),t}:null}});
F('mdtoll',{c:0,t:'Gain 1 mana for each opposing army member that is stone.',ai:a2Mana((s,o)=>stoned(o).length),fx:(s,o)=>a2Gain(s,stoned(o).length,'Gifts of the frightened')});
F('mdmeet',{c:1,t:'Target army member turns to stone for 2 turns.',fx:(s,o,t)=>mdStone(s,o,t),ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.stn));if(!t||ev(t)<3.5)return null;const sh=s.hand.some(x=>x.id=='mdshat')&&s.mana>=2;return{s:6+ev(t)+(sh?12:0),t}}});
F('mdvial',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+0 and is Venomous.',ai:a2Item(12)});A2WEAR.mdvial=x=>has(x,'v')?0:(isGorg(x)?3:0)+a2Body(x);
AIDK.mdgaze={a2:1,agg:0,d:1.3,k:.7,l:.8,fod:['mdgrai','mdvip'],want:e=>['mdmedu','mdchry']};
a2Foe('ody','en',{n:'Medusa and the Gorgons',ic:'🐍',l:14,mt:'mdgaze',bg:['#0c120a','#4a5a32'],
 d:'mdmedu:2,mdsthe:2,mdeury,mdgirl:2,mdvip,mdgrai:2,mdchry,mdhall,mdshat,mdtoll,mdmeet:2,mdvial',
 hint:"Whoever fights a Gorgon turns to stone for a while. Send the army member you can spare, keep the strong one's eyes shut, and watch for Shatter.",
 lore:"In the land of the dead, Odysseus turned and ran. He had talked with ghosts all night without fear, but then he thought that Persephone might send up the Gorgon's head, and he would not wait to see it. He was right to run. There are three of them, in a garden at the edge of the world, and nobody there has moved for years. You can walk among the statues and look at the faces. None of them look brave. They look as if someone had called their name."});

/* ========== 6. King Midas: everything he touches turns to gold (Ben, 2027-01-02: instead of the Court of Nemesis) ========== */
a2D('W',{
 mitouch:['The Golden Touch',0,'E',0,0,'w','✨',null,'R','Opening trump',"He tried it on a twig first, and then on a stone. Then he ran through the garden and touched every apple on the tree."],
 miking:['King Midas',3,'C',4,4,'','🤴',2,'R','King of Phrygia',"A god told him he could have anything he wanted. He didn't even sit down to think."],
 midau:["The King's Daughter",1,'C',2,2,'','👧',1,'R','Princess of Phrygia',"She came running across the courtyard to hug him. He saw it a moment before she reached him."],
 misil:['Silenus, Lost in the Roses',2,'C',3,4,'','🍇',1,'R','Companion of Dionysus',"They found the old satyr asleep in the king's rose garden and tied him up in flowers. Midas kept him for ten days and poured the wine himself. The wish was the thank-you."],
 mipan:['Pan, Who Lost the Contest',2,'C',3,3,'','🐐',1,'R','God of the wild',"Pan played his pipes against Apollo's lyre, and everyone agreed that Apollo won. Midas said he liked Pan better."],
 mieag:['The Eagle on the Yoke',2,'C',3,3,'f','🦅',1,'U','Sign of Zeus',"It landed on a farmer's ox-cart and stayed there all day. The farmer was called Gordius, and by evening he was a king."],
 micart:['The Ox-Cart of Gordius',3,'C',5,5,'b','🐂',2,'U','Royal cart',"The whole kingdom began with this cart. It's tied to its post with a knot that nobody can undo."],
 misat:['Satyr of the Vineyard',1,'C',3,2,'','🍷',1,'C','Satyr',"He followed the music, then the smell of the wine, and now he works here."],
 mibar:['The Barber Who Knew',1,'C',1,3,'','✂️',1,'U','Servant of the king',"Only he had seen the ears. He couldn't tell anyone, and he couldn't keep it in, so he dug a hole and told that."],
 mireed:['The Whispering Reeds',1,'E',0,0,'','🌾',null,'R','Modifier',"They grew out of the hole the barber had dug. When the wind blows, they say: King Midas has donkey's ears."],
 mieat:['Nothing to Eat',1,'S',0,0,'','🍞',null,'U','Spell',"The bread cracked his tooth. The wine ran down his chin in a thin gold line and set."],
 mifeast:['A Feast of Gold',2,'S',0,0,'','🍽️',null,'R','Spell',"He sat down with his guests and passed the plates around."],
 misand:['The Sands of Pactolus',0,'S',0,0,'','🏞️',null,'C','Spell',"Wash in the river, said the god, and it will leave you. It did, and there has been gold in the sand ever since."],
 micap:["The King's Tall Cap",1,'A',0,0,'','👒',null,'U','Item',"He wears it indoors and out. Everyone has noticed, and nobody has asked."]});
AMU.micap={eq:1,p:1,h:2};
/* gold: -2/+1, and worth 1 more mana when offered (see sv) */
const miG=o=>cr(o).filter(x=>x.gdn).length,miAll=()=>miG(G.p)+miG(G.e);
function miGild(t){if(!t||t.gdn)return 0;t.gdn=1;t.pa-=Math.min(2,Math.max(0,pw(t)));t.pd+=1;log(fNm(t)+' turns to gold: -2/+1, and it offers for 1 more.');return 1}
const miNext=o=>strongest(cr(o).filter(x=>!x.gdn));
F('mitouch',{t:"At the start of your turn, your opponent's strongest army member that isn't gold turns to gold: it gets -2/+1 permanently and offers for 1 more.",ai:()=>({s:200}),up:(s,o)=>{miGild(miNext(o))}});
TRC.mitouch=(s,o)=>{const n=cr(s).concat(cr(o||oppOf(s))).filter(x=>x.gdn).length;return n?'Golden army members in play: '+n+'.':'Nothing is gold yet.'};TRCN.mitouch='hoard';
STOK.push(['gold','Gold','#d9a826',c=>c.gdn,'Turned to gold: -2/+1 permanently, and it offers for 1 more.']);
F('miking',{ev:3,t:"When he enters, your opponent's strongest army member that isn't gold turns to gold. He gets +1/+1 for each golden army member in play (at most +3).",etb:(s,o)=>{miGild(miNext(o))},self:()=>{const n=G&&G.p&&G.e?Math.min(3,miAll()):0;return[n,n]},ai:s=>fRoom(s)?{s:46}:null});
F('midau',{ev:1,t:'When she enters, she turns to gold: -2/+1, and she offers for 1 more.',etb:(s,o,c)=>{miGild(c)}});
F('misil',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('mipan',{ev:1.5,t:"When he enters, tap your opponent's strongest untapped army member that isn't gold.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap&&!x.gdn));if(t){t.tap=1;log('Pan shouts, and '+fNm(t)+' freezes in panic.')}}});
F('mieag',{});F('micart',{});F('misat',{});
F('mibar',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('mireed',{c:1,t:'At the start of your turn, your opponent loses 1 life for each of their golden army members (at most 3).',up:(s,o)=>{const n=Math.min(3,miG(o));if(n)fHurt(o,n,'The reeds whisper it. ')},ai:s=>s.bf.some(x=>x.id=='mireed')?null:{s:19}});
F('mieat',{c:1,t:'Deal 2 damage to target army member, or 5 if it is gold.',fx:(s,o,t)=>{t.dmg+=t.gdn?5:2},ai:(s,o)=>{const t=fTg(o).filter(x=>fHp(x)<=(x.gdn?5:2)).sort((a,b)=>ev(b)-ev(a))[0];return t&&ev(t)>=2.2?{s:3+ev(t)*.9,t}:null}});
F('mifeast',{c:2,t:'Each opposing army member turns to gold. Your opponent loses 1 life for each of their golden army members.',fx:(s,o)=>{cr(o).forEach(miGild);fHurt(o,miG(o),'The guests stop eating. ')},ai:(s,o)=>{const L=cr(o).filter(x=>!x.gdn),n=cr(o).length;return n&&n>=o.life?{s:80}:n>=2?{s:4+n*2+L.reduce((n,x)=>n+Math.min(2,pw(x)),0)*2}:null}});
F('misand',{c:0,t:'Gain 1 mana, or 2 if any army member in play is gold.',ai:a2Mana(()=>miAll()?2:1),fx:s=>a2Gain(s,miAll()?2:1,'Gold in the sand')});
F('micap',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+2.',ai:a2Item(12)});A2WEAR.micap=x=>(x.id=='miking'?5:0)+(has(x,'f')?3:0)+a2Body(x);
AIDK.mitouch={a2:1,agg:1,d:1.6,k:.5,l:.6,fod:['midau','mibar'],want:e=>['miking','micart']};
a2Foe('ody','en',{n:'King Midas',ic:'👑',l:14,mt:'mitouch',bg:['#1a1206','#b8862a'],
 d:'miking:2,midau:2,misil,mipan,mieag:2,micart:2,misat,mibar:2,mireed,mieat,mifeast,misand:2,micap',
 hint:'Each turn your strongest army member turns to gold: weaker, tougher, and worth 1 more mana when you offer it. Spend the gold before he does something with it.',
 lore:"Midas was not a bad king. He grew roses, and when a drunk old satyr fell asleep in them, he gave him a bed and ten days of dinners. The satyr turned out to be a friend of Dionysus. Name anything, said the god. Midas asked that everything he touched should turn to gold, and for one morning he was the happiest man in the world. Then he got hungry. Then his daughter came to see what he was laughing about. Now the palace is very bright and very quiet, and he keeps his hands in his lap. He would like some company. He'd like it very much if you came closer."});
"""
_a2put(_A2O_JS)
