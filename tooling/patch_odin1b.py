# patch_odin1b (Ben, 2027-01-02): Odin's Act I, now that the great names of Ragnarok wait for Act II.
# - Fenrir's Brood becomes the Wolves of Ironwood: Managarm the Moon-Hound leads them (same card id "fenr", same rules and art)
# - The Drowned of Ran and the Mountain Trolls replace Muspelheim and Hel's Legion, which move to Act II
# - Thjazi the Eagle-Giant replaces Jormungandr, who moves to Act II
_a2("""TBO={"Fenrir's Brood":'fenrir',""","""TBO={"The Wolves of Ironwood":'fenrir',""")
_a2(""" "Fenrir's Brood":{h:'odin',id:'fenrir',back:'fenrir',""",""" "The Wolves of Ironwood":{h:'odin',id:'fenrir',back:'fenrir',""")
out=out.replace("log('Gleipnir snaps: Fenrir is loose.')","log('The moon goes dark: Mánagarm is loose.')").replace("log('Fenrir feeds on the offering: +1/+1.')","log('Mánagarm feeds on the offering: +1/+1.')")
_OD1_JS=r"""
/* ---- patch_odin1b: Odin's Act I ---- */
A2O.odin={en:[],el:[],bo:[]};
{const f=fFoe("Fenrir's Brood"),n='The Wolves of Ironwood';for(const M of[SCN,FIG])if(M[f.n])M[n]=M[f.n];f.n=n;D.fenr[0]='Mánagarm, the Moon-Hound';LORE.fenr='Moon-hound';
 LB.cards.fenr="The strongest wolf in Ironwood. He fills himself with the flesh of the dying, and when he is full he will swallow the moon, and there will be blood on the sky.";
 f.hint='Wolf Pups gather every other turn, and the pack offers them up until the Moon-Hound is fed. He gets loose on its sixth turn.';
 f.lore=LB.foes[n]="East of Midgard lies Ironwood, where the trees are black and an old giantess raises wolves. Two of them have already left. They run behind the sun and the moon, a little closer every night. But the strongest is still at home. His name is Mánagarm, the Moon-Hound, and he is not fast, he is only hungry. The pups come and lie down in front of him one after another. Odin has sat in this wood before and asked the old woman how it all ends. She told him, and then she whistled for the dogs.";}
/* who leaves Act I */
{const C=CHARS.odin,take=n=>{const i=C.en.findIndex(e=>e.n==n);return C.en.splice(i,1)[0]};
 const mu=take('Muspelheim'),he=take("Hel's Legion");A2O.odin.en.push(mu,he);
 const j=BOSS.findIndex(b=>b.n.startsWith('Jörmungandr'));A2O.odin.bo.push(j);C.bo=C.bo.filter(i=>i!=j)}

/* ========== The Drowned of Ran: the net pulls them under ========== */
a2D('U',{
 rnet:["Rán's Net",0,'E',0,0,'w','🕸️',null,'R','Opening trump',"She has a net for every man who goes to sea, and she is never in a hurry to pull it up."],
 rran:['Rán, Who Takes the Drowned',3,'C',3,5,'','👑',2,'R','Goddess of the deep',"Sailors carried a little gold in their pockets, so that they would not come to her hall with empty hands."],
 raeg:['Ægir, Brewer for the Gods',2,'C',2,5,'','🍺',1,'R','Giant of the sea',"His cups fill themselves, and his hall is lit with gold instead of fire. His wife brings home the guests."],
 rkol:['Kolga, the Cold Wave',1,'C',1,3,'','🌊',1,'U','Daughter of Rán',"One of nine sisters. She is the one you don't feel until afterwards."],
 rhro:['Hrönn, the Grasping Wave',2,'C',3,3,'','🌊',1,'U','Daughter of Rán',"She lets go of the sand a little, and takes hold of it a little further up."],
 rblo:['Blóðughadda, the Red-Haired Wave',2,'C',3,2,'b','🌊',1,'U','Daughter of Rán',"Her hair is the foam after a sea battle."],
 rhim:['Himinglæva, Clear as Heaven',2,'C',2,4,'w','🌊',1,'U','Daughter of Rán',"You can see all the way to the bottom through her. That is how you know how far down it is."],
 roarm:['Oarsman from the Deep',1,'C',2,1,'','🚣',1,'C','Guest of Rán',"He isn't dead, exactly. He is a guest, and the party is very long."],
 rgull:['Gull over the Wreck',1,'C',1,2,'f','🐦',1,'C','Sea bird',"They say that a drowned man's last breath turns into one."],
 rgold:["Gold for Rán's Hall",0,'S',0,0,'','🪙',null,'C','Spell',"Everyone who drowns pays at the door."],
 rdrag:['Drag Under',2,'S',0,0,'','🌀',null,'U','Spell',"It is quiet down there. Everyone says so."],
 rhook:['Boathook in the Dark',1,'S',0,0,'','🪝',null,'C','Spell',"Something has hold of the other end."],
 rlamp:['The Gold-Lit Hall',1,'E',0,0,'','🏮',null,'R','Modifier',"There is always one more place laid at the table."],
 rharp:['Whale Harpoon',1,'A',0,0,'','🔱',null,'U','Item',"It still has somebody's rope on it."]});
AMU.rharp={eq:1,p:2,h:0,k:'a'};
const rnIn=s=>{const o=oppOf(s);return s.net&&o.bf.find(x=>x.u===s.net&&x.stn=='net')||null};
function rnLet(s){const x=rnIn(s);s.net=0;if(x){x.stn=0;x.ntT=0;log('The net lets go of '+fNm(x)+'.')}}
function rnDrown(s,o,x){s.net=0;x.stn=0;log(fNm(x)+' drowns.');fDestroy(x);sweep();for(const h of fOn(s,'drowned'))foH(h).drowned(s,o,h)}
function rnCatch(s,o){if(rnIn(s))return;const t=strongest(cr(o).filter(x=>!x.stn));if(!t)return;s.net=t.u;t.stn='net';t.ntT=3;log("Rán's net closes around "+fNm(t)+'.')}
F('rnet',{t:"At the start of your turn, if the net is empty, it catches your opponent's strongest army member: it can't attack or block, and it drowns at the start of your third turn after that. Whenever one of your army members dies, the net lets go.",ai:()=>({s:200}),
 up:(s,o)=>{const x=rnIn(s);if(x){x.ntT-=1+(0);if(x.ntT<=0)rnDrown(s,o,x);else return}rnCatch(s,o)},allyDie:(s,o,c,x)=>{if(x!==c)rnLet(s)}});
TRC.rnet=s=>{const x=rnIn(s);return x?'In the net: '+fNm(x)+', drowns in '+x.ntT+' turn'+(x.ntT>1?'s':'')+'.':'The net is empty.'};TRCN.rnet='drowned';
STOK.push(['net2','Netted: 2 turns or more','#3a7ab0',c=>c.stn=='net'&&c.ntT>1,'Caught in Rán\'s net: it can\'t attack or block, and it drowns in 2 turns or more (the net shows how many). Kill one of Rán\'s army members to free it.'],
 ['net1','Netted: 1 turn','#c23b3b',c=>c.stn=='net'&&c.ntT<=1,'Caught in Rán\'s net: it drowns at the start of the next turn of the Drowned. Kill one of Rán\'s army members to free it.']);
F('rran',{ev:2.5,t:"When she enters, the net closes at once if it is empty. If it is full, its catch drowns a turn sooner.",etb:(s,o)=>{const x=rnIn(s);if(!x)rnCatch(s,o);else{x.ntT--;if(x.ntT<=0)rnDrown(s,o,x)}},ai:s=>fRoom(s)?{s:45}:null});
F('raeg',{ev:1.5,t:'At the start of your turn, gain 2 life.',up:s=>fGain(s,2,'Ægir fills the cups: +2 life.')});
F('rkol',{ev:1,t:"When she enters, tap your opponent's weakest untapped army member. It doesn't untap next turn.",etb:(s,o)=>{const t=weakest(cr(o).filter(x=>!x.tap&&!x.stn));if(t){fTap(t,1);log('Kolga chills '+fNm(t)+' to the bone.')}}});
F('rhro',{ev:.7,t:'Whenever an army member drowns, she gets +1/+1 permanently.',drowned:(s,o,c)=>{c.pa++;c.pd++;log('Hrönn swells: +1/+1.')}});
F('rblo',{});F('rhim',{});F('rgull',{});
F('roarm',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('rgold',{c:0,t:'Gain 1 mana, or 2 if the net holds an army member.',ai:a2Mana(s=>rnIn(s)?2:1),fx:s=>a2Gain(s,rnIn(s)?2:1,"Gold for Rán's hall")});
F('rdrag',{c:2,t:'The army member in the net drowns now.',fx:(s,o)=>{const x=rnIn(s);if(x)rnDrown(s,o,x)},ai:s=>{const x=rnIn(s);return x&&ev(x)>=3?{s:12+ev(x)+x.ntT*2}:null}});
F('rhook',{c:1,t:'Deal 2 damage to target army member.',fx:(s,o,t)=>{t.dmg+=2},ai:(s,o)=>fAiKill({...o,bf:o.bf.filter(x=>x.stn!='net')},2,2.4)});
F('rlamp',{c:1,t:'Whenever an army member drowns, your opponent loses 2 life and you draw a card.',drowned:(s,o)=>{fHurt(o,2,'Another guest for the gold-lit hall. ');draw(s,1)},ai:s=>s.bf.some(x=>x.id=='rlamp')?null:{s:19}});
F('rharp',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+0 and has Range.',ai:a2Item(11)});A2WEAR.rharp=x=>a2Body(x);
AIDK.rnet={a2:1,agg:0,d:1.1,k:.8,l:1.3,fod:['roarm','rkol'],want:e=>['rran']};
{const x={n:'The Drowned of Rán',ic:'🕸️',l:14,mt:'rnet',bg:['#04121a','#1c5060'],d:ids('rran:2,raeg,rkol:2,rhro:2,rblo:2,rhim:2,roarm:2,rgull,rgold:2,rdrag,rhook:2,rlamp,rharp'),
 hint:"The net takes your strongest army member, and three turns later it drowns. Kill any one of Rán's army members in time, and it comes up again.",
 lore:"Nobody dies at sea in the north. They are only collected. Rán walks along the bottom with her net, and when she feels a weight in it, she doesn't pull. She waits. Her husband brews the beer, and her nine daughters are the waves, each with her own name and her own way of taking hold of a ship. It is said to be a very good party. Odin has drunk there himself, in a hall lit by gold, and he noticed that all the other guests had wet hair."};
 LB.foes[x.n]=x.lore;D.rnet[1]=0;CHARS.odin.en.push(x);SCN[x.n]={bg:x.bg}}

/* ========== The Mountain Trolls: huge at night, stone by day ========== */
a2D('G',{
 tnight:['The Long Night',0,'E',0,0,'w','🌙',null,'R','Opening trump',"In the far north the sun hardly gets up in winter. Some of the people who live there prefer it that way."],
 tking:['The Old Man of Dovre',3,'C',4,5,'','👑',2,'R','Troll king',"King of every troll under the mountain. He has a long nose, a short temper and eleven daughters."],
 tthree:['Three-Headed Troll',3,'C',3,6,'','👹',2,'R','Troll',"The heads don't like each other. They agree on dinner."],
 twife:['Troll-Wife of the Fells',2,'C',2,4,'','👵',1,'U','Troll',"She can smell a visitor through a mile of rock."],
 tbrid:['Troll Under the Bridge',2,'C',3,4,'','🌉',1,'U','Troll',"Who is that walking on my bridge?"],
 tboy:['Troll Boy',1,'C',1,3,'','👦',1,'C','Troll',"He is only three hundred years old, and no one has told him how strong he is."],
 tcat:['Troll-Cat',1,'C',1,2,'','🐈',1,'U','Creature of a witch',"A ball of yarn and hair that rolls out at night and comes home full of other people's milk."],
 thuld:['Huldra',1,'C',1,3,'','🧝‍♀️',1,'U','Lady of the forest',"She is very beautiful from the front. Don't walk behind her, and don't mention the tail."],
 towl:['Eagle-Owl of the Fells',1,'C',2,1,'f','🦉',1,'C','Night bird',"When it calls, somebody in the mountain is getting dressed."],
 tfog:['Fog on the Fells',1,'S',0,0,'','🌫️',null,'U','Spell',"Morning comes, but you wouldn't know it."],
 trgld:['Gold in the Mountain',0,'S',0,0,'','🪙',null,'C','Spell',"They don't spend it. They like to hear it."],
 trock:['Thrown Boulder',1,'S',0,0,'','🪨',null,'C','Spell',"There is one next to every old church. The trolls missed."],
 tpine:['Uprooted Pine',1,'A',0,0,'','🌲',null,'U','Item',"Still has an owl in it."],
 tcave:['A Cave Deep Enough',1,'E',0,0,'','🕳️',null,'R','Modifier',"The clever ones are home by four."]});
AMU.tpine={eq:1,p:2,h:1,k:'b'};
const isTroll=x=>!!foH(x)&&foH(x).tag=='troll',tDay=s=>!!s.day,tN=s=>s.night==null?3:s.night;
function tDawn(s){s.day=1;s.night=0;let L=cr(s).filter(isTroll);log('The sun comes up.');const k=s.bf.filter(x=>isId(x,'tcave')).length;if(k){const t=strongest(L);if(t){L=L.filter(x=>x!==t);log(fNm(t)+' is home in time.')}}L.forEach(x=>{x.stn='sun';x.tap=1});if(L.length)log('Sunlight turns '+a2Names(L)+' to stone.');sweep()}
function tDusk(s,n){s.day=0;s.night=n+fCnt(s,'tking');log('Night falls.');cr(s).filter(x=>x.stn=='sun').forEach(x=>{x.stn=0;x.tap=0})}
F('tnight',{t:'At night your Trolls get +2/+1. Each night lasts 2 of your turns (the first one 3). Then the sun comes up, and until your next turn your Trolls are stone: they are tapped and can\'t attack or block.',ai:()=>({s:200}),
 etb:s=>{s.night=3;s.day=0},up:(s,o)=>{if(tDay(s))tDusk(s,2);else{s.night=tN(s)-1;if(s.night<=0)tDawn(s)}},
 aura:(x,c)=>{const s=sideOf(c);return s&&!tDay(s)&&isTroll(x)?[2,1]:[0,0]},
 allyEnter:(s,o,c,x)=>{if(tDay(s)&&isTroll(x)){x.stn='sun';x.tap=1}}});
TRC.tnight=s=>tDay(s)?'Day. Night falls next turn.':'Night. The sun comes up in '+tN(s)+' turn'+(tN(s)>1?'s':'')+'.';TRCN.tnight='dawn';
STOK.push(['sunst','Stone until night','#9a8f7a',c=>c.stn=='sun','Sunlight has turned it to stone: it is tapped and can\'t attack or block until night falls at the start of its owner\'s next turn.']);
F('tking',{tag:'troll',ev:2,t:'While he is in your army, each night lasts 1 turn longer.',etb:s=>{if(!tDay(s)){s.night=tN(s)+1;log('The Old Man of Dovre holds the night.')}},ai:s=>fRoom(s)?{s:tDay(s)?12:44}:null});
F('tthree',{tag:'troll',ev:1,t:"When it attacks, your opponent's weakest untapped army member is tapped.",atk:(s,o)=>{const t=weakest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log('One of the heads grabs '+fNm(t)+'.')}},ai:s=>fRoom(s)?{s:tDay(s)?10:32}:null});
F('twife',{tag:'troll',ev:1,t:'When she enters, draw a card.',etb:s=>draw(s,1)});
F('tbrid',{tag:'troll',ev:1.2,t:'Whenever an opposing army member enters, it takes 1 damage.',oppEnter:(s,o,c,x)=>{x.dmg++;log('The troll under the bridge takes its toll: 1 damage to '+fNm(x)+'.')}});
F('tboy',{tag:'troll'});
F('tcat',{ev:1,t:'At the start of your turn, your opponent loses 1 life and you gain 1.',up:(s,o)=>{fHurt(o,1,'The Troll-Cat has been at the milk. ');fGain(s,1)}});
F('thuld',{ev:1,t:"When she enters, tap your opponent's strongest untapped army member.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log(fNm(t)+' follows the Huldra into the trees.')}}});
F('towl',{});
F('tfog',{c:1,t:'The night lasts 1 turn longer. If it is day, night falls now. Draw a card.',fx:s=>{draw(s,1);if(tDay(s))tDusk(s,2);else{s.night=tN(s)+1;log('Fog on the fells: the night lasts 1 turn longer.')}},ai:s=>{const n=cr(s).filter(isTroll).length;return{s:tDay(s)?(n?60:6):(tN(s)<=1?18:5)+n*2}}});
F('trgld',{c:0,t:'Gain 1 mana, or 2 at night.',ai:a2Mana(s=>tDay(s)?1:2),fx:s=>a2Gain(s,tDay(s)?1:2,'Gold in the mountain')});
F('trock',{c:1,t:'Deal 2 damage to target army member, or 3 at night.',fx:(s,o,t)=>{t.dmg+=tDay(s)?2:3},ai:a2Dmg(s=>tDay(s)?2:3)});
F('tpine',{c:1,t:'Equip ◆1: the army member wearing it gets +2/+1 and has Bulldoze.',ai:a2Item(12)});A2WEAR.tpine=x=>x.stn?0:a2Body(x)+(has(x,'f')?3:0);
F('tcave',{c:1,t:"When the sun comes up, your strongest Troll isn't turned to stone.",ai:s=>s.bf.some(x=>x.id=='tcave')?null:{s:cr(s).some(isTroll)?17:7}});
AIDK.tnight={a2:1,agg:1,d:1.8,k:.35,l:.6,fod:['tcat','towl'],want:e=>tDay(e)?[]:['tking','tthree']};
{const x={n:'The Mountain Trolls',ic:'👹',l:14,mt:'tnight',bg:['#0a0e14','#3a4a5a'],d:ids('tking:2,tthree,twife:2,tbrid:2,tboy:2,tcat,thuld,towl:2,tfog:2,trgld:2,trock:2,tpine,tcave'),
 hint:'At night the trolls are bigger than anything you have. Then the sun comes up and they stand there, tapped and made of stone. Hit them then.',
 lore:"They were here before anyone. Before the churches, before the farms, before the first man who chopped down a tree and heard somebody say ouch. Trolls are not clever, and they are not exactly evil. They are only very large, and they don't like noise. Thor used to come through these valleys once a year and thin them out. The one thing they fear more than him is the morning. Look at the mountains when the sun comes up, and count the noses."};
 LB.foes[x.n]=x.lore;D.tnight[1]=0;CHARS.odin.en.push(x);SCN[x.n]={bg:x.bg}}

/* ========== Thjazi: the apples are gone, and everyone grows old ========== */
a2D('H',{
 jappl:["Idunn's Stolen Apples",0,'E',0,0,'w','🍏',null,'R','Opening trump',"She carries them in a box of ash wood. As long as the gods may have one now and then, they don't grow old."],
 jthja:['Thjazi, the Eagle-Giant',4,'C',5,5,'f','🦅',2,'L','Giant of Thrymheim',"He flew with an eagle's wings and a giant's appetite, and he had Idunn in his claws, turned into a nut."],
 jskad:['Skadi, Daughter of Thjazi',3,'C',3,4,'a','🎿',2,'R','Huntress on skis',"When he didn't come home, she put on his helmet and his mail and walked to Asgard to ask about it."],
 jelli:['Elli, Old Age Herself',2,'C',1,4,'','👵',1,'R','Nurse of the giants',"Thor wrestled her and went down on one knee. No one has ever done better."],
 jgang:['Gang, Brother of Thjazi',2,'C',3,4,'','🧌',1,'U','Giant',"When their father died, the brothers divided his gold by the mouthful. Gang has the biggest mouth."],
 jidi:['Idi, the Gold-Mouthed',1,'C',1,3,'','🪙',1,'U','Giant',"You can hear that he's still keeping some of it in his cheek."],
 jlad:['Stable-Boy of Thrymheim',1,'C',2,3,'','🧒',1,'C','Giant',"He looks after the oxen. They are afraid of him."],
 jegl:['Young Eagle of Thrymheim',1,'C',2,1,'f','🦅',1,'C','Eagle',"It sits on the roof and watches the road from Asgard."],
 jox:['The Ox That Would Not Cook',1,'C',1,3,'','🐂',2,'U','Enchanted ox',"Three gods built a fire under it and waited all day. Up in the oak tree, somebody was laughing."],
 jwith:['A Bite Too Late',1,'S',0,0,'','🍏',null,'U','Spell',"He looked at his hands, and they were his father's."],
 jpole:['The Pole Holds Fast',1,'S',0,0,'','🪵',null,'U','Spell',"Loki hit the eagle with a pole. The pole stuck to the eagle, and Loki stuck to the pole."],
 jgold:['A Mouthful of Gold',0,'S',0,0,'','💰',null,'C','Spell',"It is still called that, in old poems: the giant's talk."],
 jstorm:['Wind from His Wings',1,'S',0,0,'','💨',null,'C','Spell',"The doors of the hall blew open, and there was nobody there."],
 jhelm:["The Giant's Helmet",1,'A',0,0,'','🪖',null,'U','Item',"Skadi found it on its hook."]});
AMU.jhelm={eq:1,p:1,h:3};
const JNEED=4,jHome=s=>!s.bf.some(x=>isId(x,'jappl')),jAge=(x,n)=>{x.aged=(x.aged||0)+n;x.pa-=n};
function jBack(s,o){const t=s.bf.find(x=>isId(x,'jappl'));if(!t)return;s.bf.splice(s.bf.indexOf(t),1);s.idun=0;for(const S of[s,o])for(const x of cr(S))if(x.aged){x.pa+=x.aged;x.aged=0}
 log('Idunn is home. '+(o===G.p?'Your army is':'Their army is')+' young again.')}
F('jappl',{t:"At the start of your turn, each opposing army member ages: -1/-0 permanently. When your opponent has dealt combat damage to you in 4 attacks, Idunn is won back: this card is destroyed and everyone is young again.",ai:()=>({s:200}),
 up:(s,o)=>{const L=cr(o).filter(x=>pw(x)>0);L.forEach(x=>jAge(x,1));if(L.length)log((o===G.p?'Your':'Their')+' army grows older: -1/-0 each.')}});
TRC.jappl=s=>'Idunn: '+(s.idun||0)+' of '+JNEED+' attacks.';TRCN.jappl='heralds';
STOK.push(['aged1','Aged','#b0a890',c=>c.aged==1,'It has aged: -1/-0. It is young again when Idunn is won back.'],['aged2','Aged twice','#9a9078',c=>c.aged==2,'It has aged twice: -2/-0. It is young again when Idunn is won back.'],['aged3','Very old','#7a705a',c=>c.aged>=3,'It has aged three times or more. It is young again when Idunn is won back.']);
/* combat damage to the one who holds her brings her closer to home */
{const _r=resolve;resolve=function(){let N=null,l0=0,A=null;try{const c=G.cmb;if(c){N=c.side=='p'?G.e:G.p;A=c.side=='p'?G.p:G.e;l0=N.life;
   let d=0;for(const u of c.atk){const a=A.bf.find(x=>x.u==u);if(!a)continue;const b=c.blk[u]&&N.bf.find(x=>x.u==c.blk[u]);if(!b&&!(c.tg&&c.tg[u]))d+=pwr(a);else if(b&&kw(a,'b')){const b2=c.bx&&c.bx[u]&&N.bf.find(x=>x.u==c.bx[u]);d+=Math.max(0,pwr(a)-(th(b)-b.dmg)-(b2?th(b2)-b2.dmg:0))}}if(d<=0)N=null}}catch(e){N=null}
 const g=G,r=_r.apply(this,arguments);
 try{if(N&&g===G&&N.bf.some(x=>isId(x,'jappl'))&&!['victory','lost','kleos'].includes(G.phase)){N.idun=(N.idun||0)+1;log('Idunn is '+(N.idun>=JNEED?'free':'closer to home ('+N.idun+' of '+JNEED+')')+'.');if(N.idun>=JNEED)jBack(N,A);if(G.phase=='main')render()}}catch(e){}return r}}
F('jthja',{ev:2,t:"When he deals combat damage to your opponent, Idunn is carried off again: 1 attack less counts.",hit:(s)=>{if(!jHome(s)&&s.idun>0){s.idun--;log('Thjazi carries Idunn off again.')}},ai:s=>fRoom(s)?{s:46}:null});
F('jskad',{ev:2,t:"At the start of your turn, she shoots: 2 damage to your opponent's weakest army member.",up:(s,o)=>{const t=weakest(cr(o));if(t){t.dmg+=2;log('Skadi shoots '+fNm(t)+' for 2.');sweep()}},ai:s=>fRoom(s)?{s:40}:null});
F('jelli',{ev:2,t:'An army member that fights her ages twice: -2/-0 permanently.',clash:(s,o,c,m,x)=>{if(m===c&&o.bf.includes(x)){jAge(x,2);log(fNm(x)+' wrestles with Old Age and loses: -2/-0.')}}});
F('jgang',{});F('jlad',{});F('jegl',{});F('jox',{});
F('jidi',{ev:.5,t:'When he enters, draw a card.',etb:s=>draw(s,1)});
F('jwith',{c:1,t:'Target opposing army member ages twice: -2/-0 permanently.',fx:(s,o,t)=>{jAge(t,2);log(fNm(t)+' ages twice: -2/-0.')},ai:(s,o)=>{const t=fTg(o).filter(x=>pw(x)>=2).sort((a,b)=>pwr(b)-pwr(a)||ev(b)-ev(a))[0];return t?{s:5+pwr(t)*1.5,t}:null}});
F('jpole',{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log(fNm(t)+' is stuck fast.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));return t&&pw(t)>=2?{s:5+ev(t),t}:null}});
F('jgold',{c:0,t:'Gain 1 mana, or 2 if 2 or more opposing army members have aged.',ai:a2Mana((s,o)=>cr(o).filter(x=>x.aged).length>=2?2:1),fx:(s,o)=>a2Gain(s,cr(o).filter(x=>x.aged).length>=2?2:1,'A mouthful of gold')});
F('jstorm',{c:1,t:'Deal 1 damage to each opposing army member.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('Wind from his wings: 1 damage to each opposing army member.')},ai:(s,o)=>{const L=cr(o),k=L.filter(x=>fHp(x)<=1);return L.length>=2||k.length?{s:2+L.length*1.6+k.reduce((n,x)=>n+ev(x)*1.6,0)}:null}});
F('jhelm',{c:1,t:'Equip ◆1: the army member wearing it gets +1/+3.',ai:a2Item(11)});A2WEAR.jhelm=x=>(x.id=='jelli'?4:0)+a2Body(x);
AIDK.jappl={a2:1,agg:0,d:1.3,k:.9,l:.9,fod:['jox','jidi'],want:e=>['jthja','jskad']};
{const b={n:'Thjazi, the Eagle-Giant',ic:'🦅',l:18,sc:[0,0,0],trump:'jappl',bg:['#0c1016','#5a5a4a'],d:ids('jthja:2,jskad:2,jelli:2,jgang:2,jidi:2,jlad:2,jegl:2,jox,jwith:2,jpole,jgold:2,jstorm,jhelm'),
 hint:"Your army grows older every turn. Get through to Thjazi in four attacks, and Idunn comes home with the apples.",
 lore:"The gods grow old like everyone else. They only know a woman with a box of apples. Then Loki, to save his own skin, talked her out through the gate, and an eagle came down and took her. Within days they had grey hair and could not find their keys. The eagle is Thjazi, the richest giant there is, and he sits on his mountain at Thrymheim with the whole youth of the world in a wooden box. He hasn't eaten one. He likes to open the lid sometimes and look at them, and think about Odin trying to get up a flight of stairs."};
 LB.foes[b.n]=b.lore;D.jappl[1]=0;BOSS.push(b);CHARS.odin.bo.push(BOSS.length-1);SCN[b.n]={bg:b.bg}}
"""
_a2put(_OD1_JS)
