# patch_a2odin2 (Ben, 2027-01-02): the elites and guardians of Ragnarok. See patch_a2odin.py.
_A2N2_JS=r"""
/* ---- patch_a2odin2: elites ---- */
/* an army member that starts in play and belongs to the opening trump */
const a2Big=(s,id)=>cr(s).find(x=>isId(x,id));

/* ========== Nidhogg: he eats your deck, and hurting him makes him spit it out ========== */
a2D('B',{
 nhroot:['The Gnawed Root',0,'E',0,0,'w','🌳',null,'R','Opening trump',"The ash suffers more than men know. A stag bites it from above, it rots at the side, and Nidhogg tears at it from below."],
 nhrat:['Ratatoskr',1,'C',1,2,'','🐿️',1,'U','Squirrel of the World-Tree',"He runs up and down the trunk with insults. He improves them a little on the way."],
 nhgoin:['Goin and Moin',2,'C',2,4,'v','🐍',1,'U','Serpents at the root',"More snakes lie under the ash than any fool imagines. These two lie closest."],
 nhgra:['Grabak, the Grey-Back',2,'C',3,3,'','🐍',1,'U','Serpent at the root',"He has worn a groove in the root, the way a stair gets worn."],
 nhofn:['Ofnir, the Weaver',1,'C',1,3,'','🐍',1,'C','Serpent at the root',"Odin sometimes uses his name. He has never asked for it back."],
 nhsva:['Svafnir, the Sleep-Bringer',2,'C',2,4,'','🐍',1,'U','Serpent at the root',"You feel nothing. That's how it works."],
 nhgrf:['Grafvitnir, Father of Serpents',3,'C',4,5,'','🐲',2,'R','Serpent at the root',"All the others under the tree are his sons. He taught them to chew."],
 nheag:['Eagle in the Crown',2,'C',2,3,'f','🦅',1,'U','Eagle of the World-Tree',"It knows many things, and it has been insulted every day since the beginning of time."],
 nhstg:['Stag Among the Branches',2,'C',3,4,'','🦌',1,'C','Stag of the World-Tree',"There are four of them, and they only eat the new leaves."],
 nhins:['An Insult, Carried Down',0,'S',0,0,'','💬',null,'C','Spell',"The eagle says you have a small mouth."],
 nhgnw:['Gnaw Deeper',1,'S',0,0,'','🦷',null,'U','Spell',"The whole world shakes a little. People blame the weather."],
 nhven:['Venom Through the Roof',1,'S',0,0,'','☠️',null,'C','Spell',"The hall stands on the Corpse-Shore. Its doors face north, and it's woven out of snakes."],
 nhhal:['Hall on the Corpse-Shore',1,'E',0,0,'','🏚️',null,'R','Modifier',"Nidhogg sucks the dead there. That is all the song says, and it's enough."],
 nhspl:['Splinter of the World-Tree',1,'A',0,0,'','🪵',null,'U','Item',"It still has nine worlds on it, very small."]});
D.nidh[0]='Níðhöggr, the Corpse-Gnawer';D.nidh[9]=1;LORE.nidh='Dragon at the root';
F('nidh',{c:4,a:2,h:6,f:'',ev:4,t:"When he takes damage, the last card he ate goes to its owner's hand. When he dies, the rest are shuffled back into their deck.",
 surv:(s,o,c)=>{const x=(s.ate||[]).pop();if(x){o.hand.push(mk(x.id,x.rec));log('Níðhöggr spits out '+D[x.id][0]+'.')}},
 die:(s,o)=>{const L=s.ate||[];s.ate=[];if(L.length){o.deck.push(...L.map(x=>mk(x.id,x.rec)));o.deck=sh(o.deck);log('Níðhöggr is dead. '+L.length+' eaten card'+(L.length>1?'s go':' goes')+' back into '+(o===G.p?'your':'their')+' deck.')}}});
function nhEat(s,o,n){const c=a2Big(s,'nidh');if(!c)return 0;let k=0;s.ate=s.ate||[];const N=[];while(k<n&&o.deck.length){const x=o.deck.pop();s.ate.push({id:x.id,rec:x.rec});N.push(x);k++}if(k){log('Níðhöggr eats '+N.map(x=>D[x.id][0]).join(' and ')+' from '+(o===G.p?'your':'their')+' deck.');const a=N.filter(x=>isC(x)).length;for(const h of fOn(s,'ate'))foH(h).ate(s,o,h,k,a)}return k}
F('nhroot',{t:'Níðhöggr sits in your army. At the start of your turn, he eats the top card of your opponent\'s deck and gets +1/+0 permanently.',ai:()=>({s:200}),etb:s=>{if(!a2Big(s,'nidh'))fSum(s,'nidh',1,{sick:0})},
 up:(s,o)=>{const c=a2Big(s,'nidh');if(!c)return;const k=nhEat(s,o,1+fCnt(s,'nhgrf'));if(k)c.pa++}});
TRC.nhroot=(s,o)=>{const n=(s.ate||[]).length,x=n&&s.ate[n-1];return a2Big(s,'nidh')?'Eaten: '+n+(x?'. Last: '+D[x.id][0]:'')+'.':'Níðhöggr is dead.'};TRCN.nhroot='corpses';
F('nhrat',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('nhgoin',{});F('nhstg',{});F('nheag',{});
F('nhgra',{ev:1,t:"When he deals combat damage to your opponent, Níðhöggr eats the top card of their deck.",hit:(s,o)=>nhEat(s,o,1)});
F('nhofn',{ev:1,t:'The first time Níðhöggr eats each turn, Ofnir gets +1/+0 permanently.',ate:(s,o,c)=>{const k=hfTk();if(c.ofT===k)return;c.ofT=k;c.pa++}});
F('nhsva',{ev:1.5,t:"When he enters, tap your opponent's strongest untapped army member. It doesn't untap next turn.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){fTap(t,1);log(fNm(t)+' falls asleep.')}}});
F('nhgrf',{ev:2,t:'While he is in your army, Níðhöggr eats 1 more card each turn.',ai:s=>fRoom(s)?{s:38}:null});
F('nhins',{c:0,t:'Gain 1 mana, or 2 if Níðhöggr has eaten 4 or more cards.',ai:a2Mana(s=>(s.ate||[]).length>=4?2:1),fx:s=>a2Gain(s,(s.ate||[]).length>=4?2:1,'An insult, carried down')});
F('nhgnw',{c:1,t:"Níðhöggr eats the top 2 cards of your opponent's deck and gets +1/+1 permanently.",fx:(s,o)=>{const c=a2Big(s,'nidh');if(!c)return;nhEat(s,o,2);c.pa++;c.pd++},ai:s=>a2Big(s,'nidh')?{s:22}:null});
F('nhven',{c:1,t:'Deal 2 damage to target army member.',fx:(s,o,t)=>{t.dmg+=2},ai:a2Dmg(2)});
F('nhhal',{c:1,t:'Whenever Níðhöggr eats an army member, your opponent loses 1 life.',ate:(s,o,c,k,a)=>fHurt(o,a,'The hall on the Corpse-Shore fills up. '),ai:s=>s.bf.some(x=>x.id=='nhhal')||!a2Big(s,'nidh')?null:{s:17}});
F('nhspl',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.nhspl=x=>(has(x,'f')?3:0)+a2Body(x);AMU.nhspl={eq:1,p:2,h:1};
AIDK.nhroot={a2:1,agg:1,d:1.5,k:.6,l:.6,fod:['nhrat','nhofn'],nosalv:['nidh'],want:e=>['nhgrf','nhgnw']};
a2Foe('odin','el',{n:'Níðhöggr, the Corpse-Gnawer',ic:'🐲',l:14,mt:'nhroot',bg:['#0a0c08','#4a4a2a'],
 d:'nhrat:2,nhgoin,nhgra:2,nhofn,nhsva,nhgrf:2,nheag:2,nhstg,nhins:2,nhgnw,nhven,nhhal,nhspl',
 hint:'He eats the cards you were about to draw, and grows. Hurt him without killing him, and the last one comes back to your hand.',
 lore:"Everything hangs on a tree, and under the tree there is something chewing. It has been chewing since before there were gods. There are other snakes down there too, but he is the one who never stops. When he's tired of wood, he flies to the Corpse-Shore and eats the dead instead. Nobody has ever fought him. It never seemed urgent. Odin hung on that tree once for nine nights, looking down for runes, and when he had looked long enough, he saw that somebody was looking up."});

/* ========== Loki Unbound: he wears your best ========== */
a2D('R',{
 lkunb:['The Bonds Are Broken',0,'E',0,0,'w','⛓️',null,'R','Opening trump',"They tied him to three stones with the guts of his own son. He has had time to think about who was there."],
 lkloki:['Loki, in Another Shape',4,'C',3,4,'','🎭',4,'L','The Unbound',"A salmon, a mare, a fly, an old woman who wouldn't weep. It was always him."],
 lksig:['Sigyn, with the Bowl',2,'C',1,5,'','🥣',1,'R','Wife of Loki',"She held it over his face, year after year. She only ever turned away to empty it."],
 lkfly:['Fly at the Forge',1,'C',1,1,'f','🪰',1,'C','Shape of Loki',"It bit the smith on the eyelid. That's why the hammer's handle is too short."],
 lksal:['Salmon in the Falls',1,'C',1,3,'','🐟',1,'C','Shape of Loki',"He invented the net himself, and burned it. They read the pattern in the ashes."],
 lkmar:['The White Mare',2,'C',2,3,'','🐎',1,'U','Shape of Loki',"The stallion broke loose and ran after her all night. Months later, Loki came home with a foal."],
 lkthk:['Thokk, Who Would Not Weep',2,'C',2,4,'','👵',1,'R','Shape of Loki',"Everything in the world wept for Baldr, stones too. Only one old woman in a cave had dry eyes."],
 lkval:['Vali, Turned Wolf',2,'C',3,2,'h','🐺',1,'U','Son of Loki',"The gods did it to him, and then they used what he did next."],
 lkfar:['Farbauti, the Cruel Striker',3,'C',4,4,'b','⚡',2,'R','Father of Loki',"Lightning struck a leafy island, and the fire that came of it was a son."],
 lkhol:['A Seat in the Hall',1,'C',2,2,'','🍺',1,'C','Guest of Ægir',"He had been thrown out once already that night."],
 lkkni:['A Knife Among Friends',2,'S',0,0,'','🗡️',null,'U','Spell',"You know him. That's why it works."],
 lkqua:['The Earth Shakes',1,'S',0,0,'','🌋',null,'C','Spell',"When the bowl is full and she turns away, a drop hits his face, and he pulls."],
 lklip:['Sewn Lips',0,'S',0,0,'','🪡',null,'C','Spell',"A dwarf sewed his mouth shut. He tore out the thread and kept talking."],
 lkgru:['He Remembers Everyone',1,'E',0,0,'','📜',null,'R','Modifier',"He has a list. You're not at the top, but you are on it."],
 lkfet:['Broken Fetter',1,'A',0,0,'','⛓️',null,'U','Item',"It turned to iron when they tied it. Now it's good for hitting people."]});
const LKW='fhrzsbdvax';
function lkShift(s,o){const c=a2Big(s,'lkloki');if(!c)return;const t=strongest(cr(o));if(!t)return;const nw=c.shU!==t.u,b=D.lkloki;c.pa=pw(t)-b[3]-c.ta;c.pd=Math.max(1,th(t))-b[4]-c.td-(c.def?2:0);c.f=[...LKW].filter(k=>(t.f||'').includes(k)||amK(t,k)).join('');c.shU=t.u;c.shN=D[t.id][0];if(nw){c.dmg=0;c.svd=0}else if(c.dmg>=th(c)){c.dmg=Math.max(0,th(c)-1);c.svd=c.dmg}
 log('Loki takes the shape of '+fNm(t)+'.');if(nw)for(const h of fOn(s,'shift'))foH(h).shift(s,o,h)}
F('lkloki',{ev:4,t:'When he dies, he returns to your hand.',die:(s,o,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);s.hand.push(mk('lkloki'));log('It was never him. Loki returns to '+(s===G.p?'your':'their')+' hand.')}},etb:(s,o)=>lkShift(s,o),ai:s=>fRoom(s)?{s:42}:null});
F('lkunb',{t:"Loki sits in your army. At the start of your turn and when he enters, he becomes a copy of your opponent's strongest army member: its power, health and keywords. If it is someone new, he also heals.",ai:()=>({s:200}),etb:s=>{if(!a2Big(s,'lkloki'))fSum(s,'lkloki',1,{sick:0})},up:(s,o)=>lkShift(s,o)});
TRC.lkunb=s=>{const c=a2Big(s,'lkloki');return c?(c.shN?'Loki wears the shape of '+c.shN+'.':'Loki wears his own face.'):'Loki is in hand.'};
STOK.push(['lkshape','Borrowed shape','#8a5ac0',c=>c.id=='lkloki'&&c.shN,'At the start of his side\'s turn, he copies the strongest opposing army member again. He only heals when it is someone new.']);
F('lksig',{ev:1.5,t:'While she is in your army, Loki gets +0/+2.',aura:x=>x.id=='lkloki'?[0,2]:[0,0]});
F('lkfly',{ev:1,t:"When it enters, tap your opponent's weakest untapped army member.",etb:(s,o)=>{const t=weakest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log('The fly stings '+fNm(t)+'.')}}});
F('lksal',{ev:.5,t:'When it enters, draw a card.',etb:s=>draw(s,1)});
F('lkmar',{ev:1.5,t:"When she enters, tap your opponent's strongest untapped army member.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log(fNm(t)+' runs after the White Mare.')}}});
F('lkthk',{ev:1,t:'Whenever an opposing army member dies, she gets +1/+1 permanently.',oppDie:(s,o,c)=>{c.pa++;c.pd++}});
F('lkval',{});F('lkhol',{});F('lkfar',{ai:s=>fRoom(s)?{s:30}:null});
F('lkkni',{c:2,t:'Loki deals damage equal to his power to target opposing army member, then takes 2 damage.',fx:(s,o,t)=>{const c=a2Big(s,'lkloki');if(!c)return;const n=pwr(c);t.dmg+=n;c.dmg+=2;log('Loki stabs '+fNm(t)+' for '+n+'.')},
 ai:(s,o)=>{const c=a2Big(s,'lkloki');if(!c||fHp(c)<=2)return null;return fAiKill(o,pwr(c),3)}});
F('lkqua',{c:1,t:'Deal 1 damage to each opposing army member.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('The earth shakes: 1 damage to each opposing army member.')},ai:(s,o)=>{const L=cr(o),k=L.filter(x=>fHp(x)<=1);return L.length>=2||k.length?{s:2+L.length*1.6+k.reduce((n,x)=>n+ev(x)*1.6,0)}:null}});
F('lklip',{c:0,t:'Gain 1 mana, or 2 if Loki is in your army.',ai:a2Mana(s=>a2Big(s,'lkloki')?2:1),fx:s=>a2Gain(s,a2Big(s,'lkloki')?2:1,'He tears out the thread')});
F('lkgru',{c:1,t:'Whenever Loki takes the shape of someone new, your opponent loses 2 life.',shift:(s,o)=>fHurt(o,2,'He remembers everyone. '),ai:s=>s.bf.some(x=>x.id=='lkgru')?null:{s:17}});
F('lkfet',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+2.',ai:a2Item(12)});A2WEAR.lkfet=x=>(has(x,'f')?3:0)+(x.id=='lkloki'?-2:0)+a2Body(x);AMU.lkfet={eq:1,p:1,h:2};
AIDK.lkunb={a2:1,agg:1,d:1.5,k:.5,l:.6,fod:['lksal','lkfly','lkhol'],nosalv:['lkloki'],want:e=>['lkloki','lkfar']};
a2Foe('odin','el',{n:'Loki Unbound',ic:'🎭',l:13,mt:'lkunb',bg:['#140a14','#5a2a4a'],
 d:'lksig,lkfly,lksal:2,lkmar:2,lkthk,lkval,lkfar:2,lkhol,lkkni,lkqua,lklip:2,lkgru,lkfet',
 hint:"Loki wears the shape of your strongest army member. He is only as good as the best thing you put on the table.",
 lore:"There was a cave, and three flat stones, and a snake hung above his face. He lay there until the earth shook hard enough. Now he stands in the doorway and stretches his back. He doesn't look angry. He looks like somebody you trust, and it takes you a moment to work out who. He used to be Odin's blood brother; they had mixed it themselves, when they were young and it was funny. You promised, he says, never to take a drink unless there was one for me too. Then he looks at the table to see who you've brought."});

/* ---- the guardians ---- */
/* ========== Fenrir: three chains ========== */
a2D('B',{
 fnglp:['Three Chains',0,'E',0,0,'w','⛓️',null,'R','Opening trump',"The first was called Leyding, the second Dromi. He broke them by stretching. The third was made of six things that don't exist."],
 fnwolf:['Fenrir, Son of Loki',5,'C',5,10,'','🐺',4,'L','The Wolf',"When he opens his mouth, the lower jaw is on the ground and the upper is against the sky. He'd open it wider, if there were room."],
 fnpac:['Wolf of Lyngvi',2,'C',2,3,'','🐺',1,'C','Wolf',"They swam out to the island to keep him company."],
 fnswm:['Swimmer in the Black Lake',1,'C',1,3,'','🌊',1,'C','Wolf',"The lake is called Amsvartnir. Pitch-black. It's very cold."],
 fncub:['Cub That Learned to Howl',1,'C',2,1,'','🐾',1,'C','Wolf',"He only knows one word, and it's a name."],
 fnwrg:['Warg with a Broken Collar',3,'C',4,4,'r','🐺',2,'U','Wolf',"Someone once called him a good boy."],
 fnmot:['Old Mother of the Pack',2,'C',2,4,'','🐺',1,'U','Wolf',"She has buried nine litters, and she remembers who held the spears."],
 fncro:['Crow over Lyngvi',1,'C',1,2,'f','🐦‍⬛',1,'C','Crow',"It eats what the wolf leaves. It has never been full."],
 fnvan:['Van, River of Hope',1,'E',0,0,'','🏞️',null,'R','Modifier',"They wedged his mouth open with a sword. The river is what ran out of it."],
 fnhwl:['Howl Across the Lake',1,'S',0,0,'','🌕',null,'U','Spell',"It isn't a threat. It's a date."],
 fnswd:['The Sword in His Jaws',1,'S',0,0,'','🗡️',null,'U','Spell',"The hilt stood against his lower jaw, and the point against the upper. Now it's loose."],
 fnlau:['The Gods Laughed',0,'S',0,0,'','😄',null,'C','Spell',"All except Tyr. He lost his hand."],
 fncol:['Link of Dromi',1,'A',0,0,'','🔗',null,'U','Item',"It flew so far when he broke it that they had a saying about it."]});
const fnCh=s=>s.chn==null?3:s.chn,fnW=s=>a2Big(s,'fnwolf');
function fnSpit(s,o,why){const L=s.belly||[];s.belly=[];if(!L.length)return;const back=[];for(const r of L){const c=mk(r.id,r.rec);if(cr(o).length<AM()){enter(o,c);back.push(D[r.id][0])}else{o.hand.push(c);back.push(D[r.id][0]+' (to hand)')}}log(why+': '+back.join(', ')+'.')}
function fnSnap(s,n,why){const w=fnW(s);if(!w||fnCh(s)<=0)return;for(let i=0;i<n&&fnCh(s)>0;i++){s.chn=fnCh(s)-1;log((why||'A chain breaks')+'. '+(s.chn?s.chn+' left.':'Fenrir is loose.'));for(const h of fOn(s,'snap'))foH(h).snap(s,fnOpp(s),h)}if(fnCh(s)<=0){w.stn=0;w.tap=0;w.sick=0}}
const fnOpp=s=>oppOf(s);
A2W.chain='He is chained: he can\'t attack or block.';
F('fnglp',{t:"Fenrir sits in your army, held by three chains: he is tapped and can't attack or block. At the start of every other turn of yours, and whenever Fenrir takes damage, a chain breaks. When the last one breaks, he is loose.",ai:()=>({s:200}),
 etb:s=>{s.chn=3;if(!fnW(s))fSum(s,'fnwolf',1,{stn:'chain',tap:1})},
 up:s=>{const w=fnW(s);if(!w||fnCh(s)<=0)return;s.cht=(s.cht||0)+1;if(s.cht%2==0)fnSnap(s,1);if(fnCh(s)>0)w.tap=1}});
TRC.fnglp=s=>{const w=fnW(s),k=fnCh(s),b=(s.belly||[]).map(r=>D[r.id][0]);return !w?'Fenrir is dead.':k>0?k+' chain'+(k>1?'s':'')+' left. The next breaks '+((s.cht||0)%2?'next turn':'in 2 turns')+'.':'Fenrir is loose.'+(b.length?' Swallowed: '+b.join(', ')+'.':'')};TRCN.fnglp='nails';
STOK.push(['chained','Chained','#8a8a8a',c=>c.stn=='chain','He is held by chains: he is tapped and can\'t attack or block. Each time he takes damage, a chain breaks.'],
 ['belly','Swallowed','#a03030',c=>{const s=c.id=='fnwolf'&&sideOf(c);return !!(s&&s.belly&&s.belly.length)},'He has swallowed army members. Deal him 4 or more damage at once, or kill him, and they come back.']);
F('fnwolf',{ev:5,t:"Whenever he attacks, he swallows your opponent's weakest army member. When he takes 4 or more damage at once, or dies, everyone he has swallowed comes back to your opponent's army.",
 atk:(s,o)=>{const t=weakest(cr(o));if(!t)return;o.bf.splice(o.bf.indexOf(t),1);for(const x of o.bf)if(x.on==t.u)x.on=0;if(TOKE.includes(t.id))log('Fenrir swallows '+fNm(t)+' whole.');else{(s.belly=s.belly||[]).push({id:t.id,rec:t.rec});log('Fenrir swallows '+fNm(t)+'.')}},
 surv:(s,o,c,n)=>{if(c.stn=='chain')fnSnap(s,1,'He thrashes, and a chain breaks');if(n>=4)fnSpit(s,o,'Fenrir coughs them up')},die:(s,o)=>fnSpit(s,o,'They climb out of the dead wolf')});
F('fnpac',{ev:1,t:"It gets +1/+0 for each broken chain.",self:c=>{const s=sideOf(c);return[s?3-fnCh(s):0,0]}});
F('fnswm',{ev:.5,t:'When it enters, draw a card.',etb:s=>draw(s,1)});
F('fncub',{});F('fncro',{});F('fnwrg',{ai:s=>fRoom(s)?{s:28}:null});
F('fnmot',{ev:1,t:'Whenever a chain breaks, your other Wolves get +1/+1 permanently.',snap:(s,o,c)=>{cr(s).filter(x=>x!==c&&x.id!='fnwolf'&&/^fn(pac|swm|cub|wrg|mot)$/.test(x.id)).forEach(x=>{x.pa++;x.pd++})}});
F('fnvan',{c:1,t:'Whenever a chain breaks, your opponent loses 2 life. While Fenrir is loose, they lose 1 life at the start of your turn.',snap:(s,o)=>fHurt(o,2,'The river rises. '),up:(s,o)=>{if(fnW(s)&&fnCh(s)<=0)fHurt(o,1,'The river runs on. ')},ai:s=>s.bf.some(x=>x.id=='fnvan')||!fnW(s)?null:{s:20}});
F('fnhwl',{c:1,t:'A chain breaks. If Fenrir is already loose, he gets +2/+2 permanently instead.',fx:s=>{const w=fnW(s);if(!w)return;if(fnCh(s)>0)fnSnap(s,1,'He howls, and a chain breaks');else{w.pa+=2;w.pd+=2;log('Fenrir howls: +2/+2.')}},ai:s=>fnW(s)?{s:26}:null});
F('fnswd',{c:1,t:'Deal 3 damage to target army member.',fx:(s,o,t)=>{t.dmg+=3},ai:a2Dmg(3)});
F('fnlau',{c:0,t:'Gain 1 mana, or 2 if 2 or more chains are broken.',ai:a2Mana(s=>fnCh(s)<=1?2:1),fx:s=>a2Gain(s,fnCh(s)<=1?2:1,'The gods laughed')});
F('fncol',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1.',ai:a2Item(12)});A2WEAR.fncol=x=>x.stn?0:(has(x,'f')?3:0)+a2Body(x);AMU.fncol={eq:1,p:2,h:1};
AIDK.fnglp={a2:1,agg:1,d:1.6,k:.45,l:.6,fod:['fnswm','fncub'],nosalv:['fnwolf'],want:e=>['fnwrg','fnhwl']};
a2Foe('odin','bo',{n:'Fenrir, Who Swallows the Sun',ic:'🐺',l:16,mt:'fnglp',bg:['#0c0a0c','#5a3030'],
 d:'fnpac:2,fnswm:2,fncub:2,fnwrg:2,fnmot,fncro:2,fnvan,fnhwl,fnswd,fnlau:2,fncol',
 hint:'Three chains hold him, and hurting him breaks them faster. Once he is loose he swallows your army; wound him deeply and they come back.',
 lore:"They raised him in Asgard because he was small and funny, and only Tyr dared to feed him. Then he was not so small. They told him it was a game: let us tie you up and see if you can get out. Twice he got out. The third time the rope was as soft as a ribbon, and he looked around at their faces, and asked one of them to put a hand in his mouth. It is the same wolf. He isn't evil, he only remembers the game. And he has been told since he was a cub who he's going to eat. So has Odin."});

/* ========== Surtr: the fire takes everyone ========== */
a2D('F',{
 srfir:['The World Burns',0,'E',0,0,'w','🔥',null,'R','Opening trump',"Smoke and flame. The heat plays against heaven itself."],
 srmus:['Son of Muspell',2,'C',3,3,'','🔥',1,'C','Fire giant',"They ride in a battle line that shines so much, you can't count them."],
 srspk:['Spark on the Wind',1,'C',2,1,'f','✨',1,'C','Living fire',"The sun and the stars were made out of these. Someone had to throw them."],
 srash:['Ash-Walker',1,'C',1,3,'','🌫️',1,'C','Burned man',"He isn't in pain. He's just very light."],
 srsin:['Sinmara, Keeper of the Embers',2,'C',2,4,'','🏺',1,'R','Giantess',"She has a sword locked away in an iron chest, behind nine locks."],
 srrid:['Rider on the Burning Bridge',2,'C',4,2,'','🐎',1,'U','Fire giant',"The bridge holds until the last one is over. Then it doesn't."],
 srgia:['Giant of the First Fire',3,'C',4,5,'','🌋',2,'R','Fire giant',"He was there before there was anything to burn."],
 srbif:['Bifrost Breaks',1,'S',0,0,'','🌈',null,'U','Spell',"Red was always fire. It was supposed to keep them out."],
 srhea:['Wall of Heat',1,'S',0,0,'','♨️',null,'C','Spell',"The eyebrows go first."],
 sremb:['Embers in a Pot',0,'S',0,0,'','🏺',null,'C','Spell',"Carry them from house to house, and never let them go out."],
 srnot:['Nothing Left to Burn',1,'E',0,0,'','⬛',null,'R','Modifier',"The sun turns black. The earth sinks into the sea."],
 srswo:['Brand of Muspelheim',1,'A',0,0,'','🗡️',null,'U','Item',"Nobody has made a sheath for it."]});
D.surtr[0]='Surtr, Lord of Muspelheim';D.surtr[9]=2;
const srN=s=>s.fire||1;
function srGrow(s,o,n){s.fire=srN(s)+n;log('The fire grows: it now burns for '+s.fire+'.');for(const h of fOn(s,'grow'))foH(h).grow(s,o,h)}
F('srfir',{t:'At the start of your turn, the fire burns you and your opponent for 1. Every other turn of yours, it then grows by 1.',ai:()=>({s:200}),
 up:(s,o)=>{const n=srN(s),me=!a2Big(s,'surtr');fHurt(o,n,'The world burns. ');if(me)fHurt(s,n,'The world burns. ');for(const h of fOn(s,'burn'))foH(h).burn(s,o,h,n);s.frt=(s.frt||0)+1;if(s.frt%2==0)srGrow(s,o,1)}});
TRC.srfir=s=>'The fire burns for '+srN(s)+'. It grows '+((s.frt||0)%2?'next turn':'in 2 turns')+'.'+(a2Big(s,'surtr')?' Surtr is not burned by it.':'');TRCN.srfir='rage';
F('surtr',{c:3,a:4,h:5,f:'',tag:'fire',ev:4,t:'While he is in your army, the fire burns only your opponent.',ai:s=>fRoom(s)?{s:50}:null});
F('srmus',{ev:.7,t:'While the fire burns for 2 or more, he gets +1/+1.',self:c=>{const s=sideOf(c);return s&&srN(s)>=2?[1,1]:[0,0]}});F('srspk',{});F('srrid',{});
F('srash',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('srsin',{ev:1.5,t:'Whenever the fire grows, draw a card and gain 2 life.',grow:s=>{draw(s,1);fGain(s,2,'Sinmara tends the embers: a card and 2 life.')}});
F('srgia',{ev:1,t:'Whenever the fire grows, he gets +1/+1 permanently.',grow:(s,o,c)=>{c.pa++;c.pd++},ai:s=>fRoom(s)?{s:30}:null});
F('srbif',{c:1,t:'The fire grows by 1. Draw a card.',fx:(s,o)=>{draw(s,1);srGrow(s,o,1)},ai:(s,o)=>a2Big(s,'surtr')||s.life-srN(s)*2>=o.life-srN(s)*2?{s:16}:{s:3}});
F('srhea',{c:1,t:'Deal 1 damage to target army member, plus the strength of the fire.',fx:(s,o,t)=>{t.dmg+=1+srN(s)},ai:a2Dmg(s=>1+srN(s))});
F('sremb',{c:0,t:'Gain 1 mana, or 2 if the fire burns for 3 or more.',ai:a2Mana(s=>srN(s)>=3?2:1),fx:s=>a2Gain(s,srN(s)>=3?2:1,'Embers in a pot')});
F('srnot',{c:1,t:"When the fire burns, your opponent's weakest army member takes the same damage.",burn:(s,o,c,n)=>{const t=weakest(cr(o));if(t){t.dmg+=n;log('The fire reaches '+fNm(t)+': '+n+' damage.');sweep()}},ai:s=>s.bf.some(x=>x.id=='srnot')?null:{s:19}});
F('srswo',{c:1,t:'Equip ◆1: the army member wearing it gets +3/+0.',ai:a2Item(12)});A2WEAR.srswo=x=>(has(x,'f')?4:0)+a2Body(x);AMU.srswo={eq:1,p:3,h:0};
AIDK.srfir={a2:1,agg:1,d:2,k:.3,l:.5,fod:['srash'],want:e=>['surtr','srgia']};
a2Foe('odin','bo',{n:'Surtr, Who Burns the World',ic:'🔥',l:20,mt:'srfir',bg:['#180602','#a0380a'],
 d:'surtr:2,srmus:2,srspk:2,srash:2,srsin,srrid,srgia:2,srbif,srhea,sremb:2,srnot,srswo',
 hint:'The fire burns both of you, more and more. Race him, and strike Surtr down when he comes: while he stands, it burns only you.',
 lore:"Before there was earth or sky, there was a fire in the south, and somebody sat next to it with a sword. He has sat there the whole time. He didn't take part in any of it, not the wars and not the drinking, and when Odin made the world, he used a few sparks that had blown away from him. He never asked for them back. He only said that he'd come and get them. Afterwards, they say, the earth comes up again out of the sea, green, and somebody finds the golden game pieces in the grass. But it's not clear who that is."});

/* ========== Jormungandr: the sea gives him more to work with in Act II ========== */
a2D('U',{
 jhaf:['Hafgufa, the Sea-Mist',3,'C',3,5,'','🐙',2,'R','Sea monster',"Sailors saw two rocks and sailed between them. They were its nose."],
 jlyn:['Lyngbakr, the Heather-Back',2,'C',1,6,'','🐋',1,'U','Sea monster',"They went ashore to pick berries and make a fire. It had been such a nice island."],
 jsku:['Skua over the Waves',1,'C',2,1,'f','🐦',1,'C','Sea bird',"It waits for the other birds to catch something."],
 joxh:["Hymir's Ox-Head",0,'S',0,0,'','🐂',null,'C','Spell',"Thor used it for bait. It was the biggest ox there was, and it was one bite."],
 jfog:['Venom on the Air',1,'E',0,0,'','☠️',null,'R','Modifier',"He blows so much poison that it sprinkles the sky and the sea. Thor will walk nine steps in it."],
 janc:['Anchor of the Giant Hymir',1,'A',0,0,'','⚓',null,'U','Item',"Thor braced his feet so hard, they went through the bottom of the boat."]});
/* any card that puts an army member back into its owner's hand calls this (see bounce) */
function a2Tide(s,t){try{if(!G.e||!isC(t))return;const e=oppOf(s);e.tideT=1;for(const h of fOn(e,'tideB'))foH(h).tideB(e,s,h,t)}catch(x){try{console.warn('a2 tide',x)}catch(_){}}}
LORE.jbck=LORE.jgrp=LORE.jspt='Spell';
F('jhaf',{ev:2,t:"When it enters, return your opponent's weakest army member to their hand.",etb:(s,o)=>{const t=weakest(cr(o).filter(x=>!has(x,'w')));if(t){log('Hafgufa closes its mouth on '+fNm(t)+'.');bounce(t)}},ai:(s,o)=>fRoom(s)?{s:cr(o).length?34:18}:null});
F('jlyn',{ev:.5,t:'When it enters, draw a card.',etb:s=>draw(s,1)});F('jsku',{});
F('joxh',{c:0,t:"Gain 1 mana, or 2 if an opposing army member has returned to your opponent's hand since the end of your last turn.",ai:a2Mana(s=>s.tideT?2:1),fx:s=>a2Gain(s,s.tideT?2:1,"Hymir's ox-head")});
F('jfog',{c:1,t:"Whenever an opposing army member returns to your opponent's hand, they lose 1 life.",tideB:(s,o)=>fHurt(o,1,'Venom on the air. '),end:s=>{s.tideT=0},ai:s=>s.bf.some(x=>x.id=='jfog')?null:{s:17}});
F('janc',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+2 and has Range.',ai:a2Item(11)});A2WEAR.janc=x=>a2Body(x);AMU.janc={eq:1,p:1,h:2,k:'a'};
F('ouro',Object.assign({},FOE.ouro||{},{end:s=>{s.tideT=0}}));
AIDK.ouro={a2:1,agg:0,d:1.3,k:.6,l:.8,fod:['jsku','jlyn'],want:e=>['jhaf']};
{const b=BOSS.find(x=>x.n.startsWith('Jörmungandr'));b.hint='After each of your attacks, the coils carry your most expensive attacker back to your hand. Attack with cheap army members, or hit once and hard.';b.d=ids('jsnk:3,jcrw:2,jorm,jhaf:2,jlyn:2,jsku,jgrp,jspt,joxh:2,jfog,janc')}
"""
_a2put(_A2N2_JS)
# a person who plays one of these decks in a duel picks the targets: "target opposing army member" or "target army member"
_a2("Object.assign(TSM,{xd:'Choose a damaged","for(const C of DFLIST.map(k=>CHARS[k]))if(AIDK[C.trump]&&AIDK[C.trump].a2)for(const i of C.staples){const t=D[i][2]=='S'?D[i][6]||'':'';if(!(i in DFTS)&&/target/i.test(t))DFTS[i]=/target opposing/i.test(t)?'x':'c'}\nObject.assign(TSM,{xd:'Choose a damaged")
# no card back painted yet: the back of the realm's hero
_a2("(c&&c.foe?'en/'+((SCN[c.df.n]||{}).id||'')+'.jpg'","(c&&c.foe&&!(SCN[c.df.n]||{}).id?'back_'+(c.home||'ody')+'.jpg':c&&c.foe?'en/'+((SCN[c.df.n]||{}).id||'')+'.jpg'")
# and the emblem stands in for a missing portrait in the duel list
_a2("const dfImg=C=>C.img?`<img src=\"${C.img}\" alt=\"\" draggable=\"false\">`:'';","const dfImg=C=>C.img?`<img src=\"${C.img}\" alt=\"\" draggable=\"false\">`:C.ic?`<span class=\"dfic\" style=\"font-size:1.6em;line-height:1\">${C.ic}</span>`:'';")
