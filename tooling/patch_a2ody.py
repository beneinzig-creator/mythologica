# patch_a2ody (Ben, 2027-01-02): Odysseus's Act II, the Wrath of Olympus. Six regular opponents, two elites, three guardians.
# Every opponent has one rule that no other opponent has; the counters for it stand on its opening trump (TRC) and on the army members
# it touches (STOK). Engine, draw, an answer to fliers and a finisher in every deck. ART: none yet, the cards show their emoji.
_a2("log('The Sly Imp is gone: '+fNm(c)","log((r.nm||'The Sly Imp')+' is gone: '+fNm(c)")
_a2("log('The Sly Imp is gone, but '","log((r.nm||'The Sly Imp')+' is gone, but '")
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
 d:'fuclyt:2,fukin:2,fuasp:2,fumega:2,fualec:2,futisi:2,fusong:2,fupool:2,fuscour,fumad',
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
 d:'hkhera:2,hklion:2,hkhyd:2,hkboar:2,hkbird:2,hkbull,hkgery,hkiol:2,hkclub,hkshirt:2,hkdone:2',
 hint:'Everything he brings must attack, and every wound it survives makes it stronger. Wait, block well, and kill in one blow.',
 lore:"He is the strongest man who ever lived, and Hera has hated him since before he was born. When he had a wife and children and was happy, she sent the madness, and when it lifted he had killed them. The labours were his penance. Now Odysseus has angered Olympus, and the queen of the gods remembers how easily Heracles breaks. He does not know where he is. He sees the lion again, and the hydra, and the birds with the bronze wings, and he fights beside them as if they had always been his. He can't stop. Hurting him only makes it worse."});

/* ========== 3. The Automatons of Hephaestus: strong while they are wound up ========== */
a2D('W',{
 auforge:['The Forge of Hephaestus',0,'E',0,0,'w','⚒️',null,'R','Opening trump',"Twenty bellows breathe on their own, and golden girls with minds of their own hold up the lame god as he walks."],
 autalo:['Talos',3,'C',6,6,'','🗿',2,'R','Automaton',"He walked around Crete three times a day and threw rocks at ships. One vein ran from his neck to his ankle, closed with a single nail."],
 auhand:['Golden Handmaiden',1,'C',1,3,'','👩',1,'R','Handmaiden of the forge',"Made of gold, and she can think and speak. She notices first when something has stopped."],
 auhound:['Hounds of Gold and Silver',1,'C',3,3,'','🐕',1,'C','Automaton',"Hephaestus made them to guard a king's door. They don't age, and they don't sleep."],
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
 d:'autalo:2,auhand:2,auhound:3,aubull:2,aueagl:2,autrip:2,auceda,aurock:2,auichor:2,aukey,auanvil',
 hint:'They hit harder than anything their size, and then they run down. Hold out, strike while they stand still, and get rid of the Golden Handmaiden.',
 lore:"Hephaestus was thrown from Olympus twice and lives down in the fire now, where no one laughs at how he walks. He makes things that don't laugh. Dogs of gold and silver, bulls with fire in their mouths, tables that roll to dinner on their own, and Talos, who is as tall as a harbour wall. Poseidon is his uncle, and has asked a favour. They come down the beach all at once, with a sound like a hundred pans. Every one of them has a key in its back, and every key is turning."});

/* ========== 4. Hermes, God of Thieves: what he takes, he holds ========== */
a2D('U',{
 hmlight:['The Light-Fingered God',0,'E',0,0,'w','👟',null,'R','Opening trump',"He was born at dawn, and by evening he had stolen fifty cattle. Apollo found him back in his cradle, pretending to sleep."],
 hmwing:['Winged Thief',1,'C',1,2,'f','🧚',1,'C','Thief',"One of the god's own. You feel a breath of air, and then you check your belt."],
 hmcut:['Cutpurse of Cyllene',1,'C',2,2,'','🔪',1,'C','Thief',"On the mountain where Hermes was born, they pray to him before every night's work."],
 hmprom:['Prometheus, Fire-Thief',2,'C',2,4,'','🔥',1,'R','Thief',"He hid one spark in a stalk of fennel and walked out past all of them."],
 hmsisy:['Sisyphus, Who Cheated Death',2,'C',3,2,'','🪨',1,'R','Thief',"Death came with a pair of chains. Sisyphus asked how they worked."],
 hmgod:['Hermes',3,'C',3,4,'f','🪽',2,'R','Thief',"God of roads, markets and liars. He is the friendliest of the gods, and the last one you should shake hands with."],
 hmspy:['Listener at the Crossroads',1,'C',1,3,'a','👂',1,'U','Lookout',"Every crossroads has a stone with his head on it. Somebody is usually sitting behind it."],
 hmcad:['The Sleep-Wand',1,'S',0,0,'','🪄',null,'U','Spell',"He touched the hundred-eyed watchman with it, and the eyes closed one after another."],
 hmsand:['Stolen Sandals',1,'A',0,0,'','👡',null,'U','Item',"They still have somebody else's sand in them."],
 hmcap:["Cap of Invisibility",1,'A',0,0,'','🎩',null,'U','Item',"It belongs to Hades. Hermes says he only borrowed it."],
 hmsell:['Sold by Nightfall',0,'S',0,0,'','💰',null,'C','Spell',"The market at the crossroads asks no questions."],
 hmstone:["The Watchman's Stone",1,'S',0,0,'','🥌',null,'C','Spell',"When all hundred eyes were shut, he picked up a stone."],
 hmcow:['Cattle Led Backwards',1,'C',1,3,'','🐄',2,'U','Stolen herd',"He made them walk backwards, so that the tracks led to the meadow and not away from it."]});
AMU.hmsand={eq:1,p:1,h:0,k:'f'};AMU.hmcap={eq:1,p:0,h:2,k:'w'};
const hmHeld=s=>cr(s).reduce((n,x)=>n+imHeld(x).length,0),hmThief=x=>!!foH(x)&&foH(x).tag=='thief';
function hmSteal(s,o,c){if(!s.bf.includes(c))return 0;let t=null,from='hand';if(o.hand.length)t=o.hand.splice(Math.random()*o.hand.length|0,1)[0];else if(o.deck.length){t=o.deck.pop();from='deck'}if(!t)return 0;
 (G.imh=G.imh||[]).push({iu:c.u,c:t,own:dfSd(o),nm:(/,/.test(fNm(c))||c.id=='hmgod'?'':'The ')+fNm(c)});log(fNm(c)+' steals '+fNm(t)+' from '+(o===G.p?'your ':'their ')+from+' and holds it. Defeat the thief to get it back.');return 1}
F('hmlight',{t:"The first time each turn one of your Thieves deals combat damage to your opponent, it steals a random card from their hand (from their deck if their hand is empty). The Thief holds the card, and when it leaves play the card goes back to its owner's hand.",ai:()=>({s:200})});
TRC.hmlight=s=>{const n=hmHeld(s);return n?'Stolen cards held: '+n+'.':'Nothing stolen yet.'};TRCN.hmlight='hoard';
const hmHit=(s,o,c)=>{if(!s.bf.some(x=>isId(x,'hmlight'))||s.hmT===hfTk())return;s.hmT=hfTk();hmSteal(s,o,c)};
F('hmwing',{tag:'thief',ev:1,hit:hmHit});F('hmcut',{tag:'thief',ev:.5,hit:hmHit});
F('hmprom',{tag:'thief',ev:1,t:'He gets +1/+1 for each card your Thieves are holding.',hit:hmHit,self:c=>{const s=sideOf(c),n=s?hmHeld(s):0;return[n,n]}});
F('hmsisy',{tag:'thief',ev:1.5,t:'The first time he dies, he returns to your hand.',hit:hmHit,die:(s,o,c)=>{if(c.chd)return;const i=s.gy.indexOf(c);if(i<0)return;s.gy.splice(i,1);const n=mk('hmsisy');n.chd=1;s.hand.push(n);log('Sisyphus talks his way out of the underworld.')}});
F('hmgod',{tag:'thief',ev:3,t:"When he enters, he steals a random card from your opponent's hand and holds it.",hit:hmHit,etb:hmSteal,ai:s=>fRoom(s)?{s:46}:null});
F('hmspy',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('hmcad',{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log(fNm(t)+' falls asleep.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));return t&&pw(t)>=2?{s:5+ev(t),t}:null}});
F('hmsand',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+0 and Flying.',ai:a2Item(15)});A2WEAR.hmsand=x=>has(x,'f')||!hmThief(x)?0:3+pwr(x)*2+a2Body(x)*.4;
F('hmcap',{c:1,t:'Equip ◆1: the army member wearing it gets +0/+2 and Ward.',ai:a2Item(10)});A2WEAR.hmcap=x=>(imHeld(x).length?8:0)+(hmThief(x)?3:0)+ev(x)*.4;
F('hmsell',{c:0,t:'Gain 1 mana for each card your Thieves are holding.',ai:a2Mana(hmHeld),fx:s=>a2Gain(s,hmHeld(s),'Sold by nightfall')});
F('hmstone',{c:1,t:'Deal 2 damage to target army member, plus 1 for each card your Thieves are holding.',fx:(s,o,t)=>{t.dmg+=2+hmHeld(s)},ai:a2Dmg(s=>2+hmHeld(s))});
F('hmcow',{});
AIDK.hmlight={a2:1,agg:1,d:1.8,k:.3,l:.7,b:S=>{const s=G.e;return s.hmT===hfTk()?0:S.some(x=>hmThief(x)&&!cr(G.p).some(b=>!b.tap&&canBlock(b,x)))?2.5:0},fod:['hmcow','hmspy'],want:e=>['hmgod']};
a2Foe('ody','en',{n:'Hermes, God of Thieves',ic:'🪽',l:14,mt:'hmlight',bg:['#0c1018','#3a5a7a'],
 d:'hmwing:3,hmcut:2,hmprom:2,hmsisy,hmgod:2,hmspy:2,hmcad,hmsand,hmcap,hmsell:2,hmstone:2,hmcow',
 hint:'His Thieves take a card each time they get through, and hold on to it. Kill the thief and the card comes straight back.',
 lore:"Of all the gods, Hermes was always the kind one. He gave Odysseus the herb against Circe, and he carried the message that set him free. They are even family: his mother's father was the best thief in Greece, and had it from the god himself. So when Hermes sits down on the milestone by the road and smiles, it is hard not to smile back. He says it is nothing personal. His father is angry, and a messenger goes where he is sent. Then he asks what you have in the bag, and you find that it is already open."});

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
 d:'mdmedu:2,mdsthe:2,mdeury,mdgirl:3,mdvip,mdgrai:2,mdchry,mdhall,mdshat:2,mdtoll:2,mdmeet:2,mdvial',
 hint:"Whoever fights a Gorgon turns to stone for a while. Send the army member you can spare, keep the strong one's eyes shut, and watch for Shatter.",
 lore:"In the land of the dead, Odysseus turned and ran. He had talked with ghosts all night without fear, but then he thought that Persephone might send up the Gorgon's head, and he would not wait to see it. He was right to run. There are three of them, in a garden at the edge of the world, and nobody there has moved for years. You can walk among the statues and look at the faces. None of them look brave. They look as if someone had called their name."});

/* ========== 6. The Court of Nemesis: whoever is ahead gets struck ========== */
a2D('W',{
 nmscal:['The Scales of Nemesis',0,'E',0,0,'w','⚖️',null,'R','Opening trump',"She carries a measuring rod and a bridle. No one is ever too happy near her for very long."],
 nmnem:['Nemesis',3,'C',4,4,'f','🪽',2,'R','Goddess of due measure',"Her name means giving what is due. She isn't cruel. She only counts."],
 nmweigh:['Weigher of Deeds',1,'C',1,3,'','📜',1,'C','Officer of the court',"He writes down everything, and he writes it down twice."],
 nmjur:['Juror of the Court',1,'C',2,2,'','🗳️',1,'C','Officer of the court',"One white pebble, one black pebble, and a jar."],
 nmexec:['Executioner of the Court',2,'C',3,3,'','🪓',1,'U','Officer of the court',"He has never once been angry."],
 nmgrif:['Griffin of Nemesis',2,'C',3,3,'f','🦅',1,'U','Griffin',"Black griffins draw her chariot. One wheel is always turning."],
 nmcroe:['Croesus, the Richest Man Alive',1,'C',1,2,'','👑',2,'U','Fallen king',"He asked a wise man who was the happiest person in the world, and waited to hear his own name."],
 nmpool:['The Pool of Narcissus',1,'S',0,0,'','🪞',null,'R','Spell',"She led him to still water and let him look."],
 nmtall:['Cut Down the Tallest',1,'S',0,0,'','🌾',null,'U','Spell',"The tyrant asked how to rule. His friend walked through the corn and knocked off every ear that stood above the rest."],
 nmhub:['Hubris',0,'S',0,0,'','🦚',null,'C','Spell',"He told the Cyclops his real name. He could have just sailed away."],
 nmeven:['Even the Scales',2,'S',0,0,'','⚖️',null,'R','Spell',"One side goes down and the other comes up. It's the same movement."],
 nmrod:['The Measuring Rod',1,'A',0,0,'','📏',null,'U','Item',"This long, and no longer."],
 nmwheel:['The Turning Wheel',1,'E',0,0,'','☸️',null,'R','Modifier',"Croesus said it to the king who had beaten him: there is a wheel, and it doesn't let the same man stay on top."]});
AMU.nmrod={eq:1,p:1,h:1};
const nmL=(s,o)=>o.life>s.life,nmA=(s,o)=>cr(o).length>cr(s).length,nmAny=(s,o)=>nmL(s,o)||nmA(s,o);
function nmStrike(s,o){let hit=0;const a=nmL(s,o)?o:nmL(o,s)?s:0,b=nmA(s,o)?o:nmA(o,s)?s:0;
 if(a){a.life-=2;log('The Scales tip: '+(a===G.p?'you have':a.nm+' has')+' more life and '+(a===G.p?'lose':'loses')+' 2.');if(a===o)hit++}
 if(b){const t=strongest(cr(b));if(t){t.dmg+=2;log('The Scales tip: '+(b===G.p?'your':'their')+' army is larger, and '+fNm(t)+' takes 2 damage.');if(b===o)hit++}}
 if(hit)for(const x of fOn(s,'tipped'))foH(x).tipped(s,o,x,hit);sweep();return hit}
F('nmscal',{t:'At the start of your turn, whoever has more life loses 2 life, and the strongest army member of whoever has more army members takes 2 damage.',ai:()=>({s:200}),up:(s,o)=>{nmStrike(s,o)}});
TRC.nmscal=(s,o)=>{o=o||oppOf(s);const w=(x,y,p,q)=>x>y?'you':y>x?'they':'no one';const me=s===G.p,A=o.life>s.life?(me?'your opponent':'you'):s.life>o.life?(me?'you':'they'):'no one',B=nmA(s,o)?(me?'your opponent':'you'):nmA(o,s)?(me?'you':'they'):'no one';
 return 'More life: '+A+'. More army members: '+B+'.'};TRCN.nmscal='ledger';
F('nmnem',{ev:3,t:'When she enters, the Scales strike at once.',etb:(s,o)=>{nmStrike(s,o)},ai:(s,o)=>fRoom(s)?{s:cr(o).length>cr(s).length+1||nmL(s,o)?46:20}:null});
F('nmweigh',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('nmjur',{ev:.5,t:'He gets +1/+1 while your opponent has more life than you.',self:c=>{const s=sideOf(c);return s&&nmL(s,oppOf(s))?[1,1]:[0,0]}});
F('nmexec',{ev:1,t:'He gets +2/+1 while your opponent has more army members than you.',self:c=>{const s=sideOf(c);return s&&nmA(s,oppOf(s))?[2,1]:[0,0]}});
F('nmgrif',{});F('nmcroe',{});
F('nmpool',{c:1,t:'Target opposing army member deals damage equal to its power to itself.',fx:(s,o,t)=>{const n=pwr(t);t.dmg+=n;log(fNm(t)+' can\'t look away: '+n+' damage to itself.')},
 ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>pwr(x)>=fHp(x)));if(t&&ev(t)>=3)return{s:12+ev(t),t};const u=fTg(o).filter(x=>pwr(x)>=3).sort((a,b)=>pwr(b)-pwr(a))[0];return u?{s:4+pwr(u),t:u}:null}});
F('nmtall',{c:1,t:"Deal 3 damage to your opponent's strongest army member.",fx:(s,o)=>{const t=strongest(cr(o));if(t){t.dmg+=3;log('The tallest is cut down: 3 damage to '+fNm(t)+'.')}},
 ai:(s,o)=>{const t=strongest(cr(o));return t?{s:fHp(t)<=3?14+ev(t):4+ev(t)*.4}:null}});
F('nmhub',{c:0,t:'Gain 1 mana if your opponent has more life than you, and 1 mana if they have more army members.',ai:a2Mana((s,o)=>(nmL(s,o)?1:0)+(nmA(s,o)?1:0)),fx:(s,o)=>a2Gain(s,(nmL(s,o)?1:0)+(nmA(s,o)?1:0),'Hubris')});
F('nmeven',{c:2,t:'If your opponent has more life than you, they lose 3 life and you gain 3.',fx:(s,o)=>{if(nmL(s,o)){fHurt(o,3,'The scales even out. ');fGain(s,3)}},ai:(s,o)=>nmL(s,o)?{s:o.life<=3?90:s.life<=6?24:13}:null});
F('nmrod',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+1, or +3/+2 while your opponent is ahead on life or army members.',ai:a2Item(12)});A2WEAR.nmrod=x=>(has(x,'f')?3:0)+a2Body(x);
{const nmr=(c,i)=>{const s=sideOf(c);return s&&amOf(c).some(a=>a.id=='nmrod')&&nmAny(s,oppOf(s))?[2,1][i]:0};const _p=px;px=function(c){let n=_p(c);try{if(G&&G.e&&c)n+=nmr(c,0)}catch(e){}return n};const _t=tx;tx=function(c){let n=_t(c);try{if(G&&G.e&&c)n+=nmr(c,1)}catch(e){}return n}}
F('nmwheel',{c:1,t:'Whenever the Scales strike your opponent, your weakest army member gets +2/+2 permanently.',tipped:s=>{const t=weakest(cr(s));if(t){t.pa+=2;t.pd+=2;log('The wheel turns: '+fNm(t)+' rises (+2/+2).')}},ai:s=>s.bf.some(x=>x.id=='nmwheel')?null:{s:18}});
AIDK.nmscal={a2:1,agg:0,d:1.3,k:.6,l:.8,fod:['nmcroe','nmweigh'],want:e=>['nmnem']};
a2Foe('ody','en',{n:'The Court of Nemesis',ic:'⚖️',l:13,mt:'nmscal',bg:['#100e14','#5a5068'],
 d:'nmnem:2,nmweigh:2,nmjur:3,nmexec:2,nmgrif:2,nmcroe,nmpool:2,nmtall,nmhub:2,nmeven,nmrod,nmwheel',
 hint:'Whoever is ahead gets struck. Keep your army no larger than theirs, and win by a little, not by a lot.',
 lore:"There is a court that no one is summoned to. You are simply in it, one day, when things are going well. Its judge is Nemesis. She sends Narcissus to the pool and Croesus to the fire, and she takes note when a man who has just blinded a Cyclops stands up in his boat and shouts his own name. She isn't angry with Odysseus. She has nothing against luck. She measures, and where someone has more than their share, she takes the rest away."});
"""
_a2put(_A2O_JS)
