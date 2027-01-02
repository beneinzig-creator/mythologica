# patch_act1wk (Ben, 2027-01-02): the Act I fights nobody had reworked yet, part 1: Sun Wukong's eleven opponents.
# Every fight keeps its rule, its name and its painted cards. What changes: the payoff card can actually be reached, a mana card with a
# condition, some card draw, at most 3 copies of anything, and an AI playbook (AIDK). Part 2 (Odysseus, Odin): patch_act1gn.py
# Code names of new cards start with "a1".
_a2("sv=c=>D[c.id][9]+(c.rec?c.rec.s:0)+(c.gdn?1:0);","sv=c=>D[c.id][9]+(c.rec?c.rec.s:0)+(c.gdn?1:0)+(SVX&&SVX[c.id]?SVX[c.id](c):0);")
_a2("function applyRealm(r){","var SVX={};/* offering values that depend on the board */\nfunction applyRealm(r){")
# the Bull Demon King comes by himself when the rage is full
_a2("const fRage=(s,n)=>{s.rage=(s.rage||0)+n;log('The Bull Demon King\\'s rage grows ('+Math.min(4,s.rage)+' of 4).');if(s.rage>=4)cr(s).filter(x=>isId(x,'bdk')).forEach(fWhite)};",
 "const BRG=6;const fRage=(s,n)=>{const was=s.brage||0;s.brage=was+n;if(was<BRG)log('The Bull Demon King\\'s rage grows ('+Math.min(BRG,s.brage)+' of '+BRG+').');if(s.brage>=BRG){if(was<BRG&&!s.bf.some(x=>isId(x,'bdk')))a1Come(s,'bdk','The Bull Demon King has had enough: he comes out himself.');cr(s).filter(x=>isId(x,'bdk')).forEach(fWhite)}};")
_a2("c.white=1;c.pa+=4;c.pd+=4;fKey(c,'b')","c.white=1;c.pa+=2;c.pd+=2;fKey(c,'b')")
_a2("bfury:s=>s.white?'The white bull is loose.':'Rage: '+Math.min(4,s.rage||0)+' of 4.'","bfury:s=>cr(s).some(x=>x.white)?'The white bull is loose.':'Rage: '+Math.min(6,s.brage||0)+' of 6.'")
_a2("if(e.bf.some(x=>isId(x,'bfury'))){cr(e)","if(e.bf.some(x=>isId(x,'bfury'))&&(e.brage||0)>=3){cr(e)")
_a2("It sheds 1 silk at the end of your turn.'","It can shed 1 silk at the end of your turn.'")
_a2("Sheds 1 silk at the end of any turn it does not attack.'","At the end of your turn, your most silked army member that did not attack sheds 1 silk.'")
_A1W_JS=r"""
/* ---- patch_act1wk: shared ---- */
/* change a card that exists: cost, power, health, keywords, text, and any hooks on top of the ones it has */
function a1T(id,o){const d=D[id];if(!d){console.warn('a1: no card',id);return}const I={c:1,a:3,h:4,f:5,t:6,v:9},F0=FOE[id]||(FOE[id]={});
 for(const k in o)if(k in I)d[I[k]]=o[k];else if(k=='fx'){F0.fx=o.fx;FX[id]=(s,op,t)=>o.fx(s,op,t);SPA[id]=id}else if(k=='ev')ETBV[id]=o.ev;else F0[k]=o[k];
 if(o.t!=null){if(TXT[id])delete TXT[id];if(DYN[id]&&!TRC[id])delete DYN[id]}}
/* the whole deck, its hint and its playbook */
function a1Deck(n,o){DK(n,{d:o.d,hint:o.hint});const f=fFoe(n),t=f.mt||f.trump;if(o.l)f.l=o.l;AIDK[t]=Object.assign({a2:1,a1:1,agg:1,d:1.5,k:.5,l:.6,fod:[],want:()=>[]},o.ai);return f}
/* a unique card comes into play from hand or deck; a full army makes room with its weakest */
function a1Come(s,id,why){let c=s.hand.find(x=>x.id==id);if(c)s.hand.splice(s.hand.indexOf(c),1);else{c=s.deck.find(x=>x.id==id);if(!c)return null;s.deck.splice(s.deck.indexOf(c),1)}
 if(!fRoom(s)){const w=weakest(cr(s).filter(x=>x.id!=id));if(w)offer(s,w)}enter(s,c);log(why);return c}
Object.assign(LORE,{undertow:'Spell',mecho:'Spell',cwand:'Spell',cdraft:'Spell',scorch:'Spell',ndoom:'Spell',dbrth:'Spell',fspit:'Spell',esw:'Spell',cocn:'Spell',hrope:'Spell',hbot:'Spell',hnet:'Spell',rflm:'Spell',ygale:'Spell',cwolf:'Once a man',clion:'Once a man',cmaid:'Nymph of Aeaea',circe:'Daughter of the Sun',lamp:'Herdswoman of the Sun',neith:'Herdswoman of the Sun',urd:'Norn',verd:'Norn',skuld:'Norn',nspin:'Lesser Norn',nwarr:'Marked for death',fafn:'Dragon',fgrd:'Guard of the gold',fworm:'Serpent',regin:'Brother of Fáfnir'});
const a1Card=(id,who)=>F(id,{ev:.5,t:'When '+who+' enters, draw a card.',etb:s=>draw(s,1)});
const a1Mana=(id,ok,txt,why)=>F(id,{c:0,t:'Gain 1 mana, or 2 if '+txt+'.',ai:a2Mana((s,o)=>ok(s,o)?2:1),fx:(s,o)=>a2Gain(s,ok(s,o)?2:1,why)});
const A1KW={a:'Range',f:'Flying',w:'Ward',b:'Bulldoze',r:'Ruthless',h:'Charge',z:'Resilient'};
function a1Item(id,p,h,k,who){AMU[id]=Object.assign({eq:1,p,h},k?{k}:{});F(id,{c:1,t:'Equip ◆1: the army member wearing it gets +'+p+'/+'+h+(k?' and has '+A1KW[k]:'')+'.',ai:a2Item(12)});
 A2WEAR[id]=x=>x.stn||k=='f'&&has(x,'f')?0:(who&&who(x)||0)+(has(x,'f')?3:0)+a2Body(x)}
const a1Hit=(id,n,txt)=>F(id,{c:1,t:txt||'Deal '+n+' damage to target army member.',fx:(s,o,t)=>{t.dmg+=typeof n=='function'?n(s,o,t):n},ai:typeof n=='function'?(s,o)=>{const T=fTg(o).filter(x=>fHp(x)<=n(s,o,x)).sort((a,b)=>ev(b)-ev(a))[0];return T&&ev(T)>=2.2?{s:2.5+ev(T)*.8,t:T}:null}:a2Dmg(n)});
const a1Hold=(id,nm)=>F(id,{c:1,t:"Tap target army member. It doesn't untap next turn.",fx:(s,o,t)=>{fTap(t,1);log(fNm(t)+' '+nm+'.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));return t&&pw(t)>=2?{s:5+ev(t),t}:null}});
const a1One=(id,s)=>s.bf.some(x=>x.id==id)?null:{s:19};

/* ========== The Spider Cave ========== */
a2D(D.cweb[8],{
 a1son:['Adopted Son',1,'C',1,1,'f','🐝',1,'C','Captured insect',"The sisters caught him in the web one summer, and he begged so nicely that they made him their son. He calls all seven of them Mother."],
 a1bath:['Bather at the Hot Spring',1,'C',1,3,'','♨️',1,'U','Spider spirit',"The pilgrim with the pig's nose turned into a catfish to get a better look. She has never told anyone how that ended."],
 a1taoist:['The Hundred-Eyed Taoist',3,'C',3,4,'','👁️',2,'R','Centipede spirit',"Under his robe he has a hundred eyes, and when he lifts his arms they all open. He calls the spiders his little sisters."],
 a1tea:['Poisoned Tea',1,'S',0,0,'','🍵',null,'U','Spell',"Three red dates in every cup. The host took the one with black dates, and only one of his guests noticed."],
 a1feast:['The Table Is Laid',0,'S',0,0,'','🥢',null,'C','Spell',"They told the monk it was all vegetarian. He looked at it for a long time."],
 a1rope:['Silk as Thick as an Egg',1,'A',0,0,'','🧵',null,'U','Item',"It comes out of the navel, warm and sticky, and it doesn't burn."]});
SVX.a1son=c=>{const s=sideOf(c);return s&&fCocooned(oppOf(s)).length?1:0};
F('a1son',{t:'Offers for 1 more while an opposing army member is cocooned.'});
a1Card('a1bath','she');
F('a1taoist',{ev:2.5,t:'When he enters, put 1 silk on each opposing army member.',etb:(s,o)=>{cr(o).forEach(x=>fSilk(x,1));log('A hundred eyes open: golden light, and silk on everyone.')},ai:(s,o)=>fRoom(s)?{s:14+cr(o).length*6}:null});
F('a1tea',{c:1,t:'Put 1 silk on target opposing army member. If that cocoons it, draw a card.',fx:(s,o,t)=>{const was=t.coc;fSilk(t,1);log(fNm(t)+' drinks the tea: 1 silk.');if(t.coc&&!was)draw(s,1)},
 ai:(s,o)=>{const L=fTg(o).filter(x=>!x.coc&&pw(x)>0).sort((a,b)=>(b.silk==2)-(a.silk==2)||ev(b)-ev(a));return L[0]?{s:(L[0].silk==2?16:3)+ev(L[0])*.5,t:L[0]}:null}});
a1Mana('a1feast',(s,o)=>fCocooned(o).length,'an opposing army member is cocooned','The table is laid');
a1Item('a1rope',1,2,'a');
const a1Eat=(s,o,c)=>{const t=fTop(fCocooned(o));if(t){fDestroy(t);c.pa++;c.pd++;log('The Spider-Spirit Matron feeds on '+fNm(t)+'.');sweep()}};
a1T('spd2',{t:'Ward. When it enters and at the start of your turn, put 1 silk on the opposing army member with the most power that is not cocooned.',etb:(s,o,c)=>FOE.spd2.up(s,o,c)});
a1T('spdq',{c:3,h:5,ev:2,t:'When it enters and at the start of your turn, it eats a cocooned opposing army member and gets +1/+1 permanently.',etb:a1Eat,up:a1Eat});
a1T('cweb',{t:"Ward. At the start of your turn, put 1 silk on your opponent's strongest army member that isn't cocooned. Each silk gives -1/-0 (never below 0 power; at most 3 silk). At 3 silk an army member is cocooned and stays tapped. At the end of your opponent's turn, their army member with the most silk that didn't attack sheds 1 silk.",
 oend:(s,o)=>{const t=cr(o).filter(x=>x.silk&&x.lastAtk!==G.turn).sort((a,b)=>b.silk-a.silk||swS(a,b))[0];if(t)fSilk(t,-1)},
 up:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.coc));if(t){fSilk(t,1);log('The web closes around '+fNm(t)+'.')}}});
a1T('cocn',{c:1,t:'Target opposing army member with silk gets 3 silk and is cocooned.',ai:(s,o)=>{const T=fTop(fTg(o).filter(x=>x.silk&&!x.coc));return T?{s:6+ev(T)*.9,t:T}:null}});
a1Deck('The Spider Cave',{l:13,d:'spd1:3,a1son:2,a1bath:2,spd2:2,spd3,spdq:2,a1taoist,cocn,a1tea:2,a1feast:2,a1rope',
 hint:'Silk weakens your army, and 3 silk is a cocoon. The Matron eats whoever is cocooned. Each turn the one with the most silk sheds 1 unless it attacks, so give it a rest.',
 ai:{agg:1,fod:['a1son','spd1','a1bath'],want:e=>fCocooned(G.p).length?['spdq','a1taoist']:['a1taoist','spdq']}});

/* ========== The Gold and Silver Horn Kings ========== */
a2D(D.gourd[8],{
 a1ghost:['Quick-Witted Imp',1,'C',1,3,'','👺',1,'C','Cave servant',"He traded the treasure gourd for one that could hold the whole sky. It was a very good trade until he tried it."],
 a1fox:['The Nine-Tailed Grandmother',2,'C',2,4,'','🦊',1,'R','Fox spirit',"The two kings bow to her and call her Mother. She came in a litter to eat a piece of the monk."],
 a1uncle:['The Fox Uncle',2,'C',3,3,'','🦊',1,'U','Fox spirit',"He heard what happened to his sister and put on his armour, still chewing."],
 a1melt:['Melted to Soup',0,'S',0,0,'','🫗',null,'C','Spell',"An hour and three quarters, and there is nothing left but a slosh when you shake it."],
 a1psalm:['Plantain Fan of the Cave',1,'S',0,0,'','🔥',null,'U','Spell',"One wave makes a fire out of nothing. It isn't a fire for cooking."],
 a1seven:['Seven-Star Sword',1,'A',0,0,'','🗡️',null,'U','Item',"Laozi used it to tame demons. His servants took it with them when they left."]});
a1Card('a1ghost','he');
F('a1fox',{ev:1.5,t:'Called opposing army members get -1/-0.',oaura:x=>[x.callT>=G.turn?-Math.min(1,Math.max(0,pw(x))):0,0]});
F('a1uncle',{});
a1Mana('a1melt',s=>(s.swal||0)>0,'the gourd has swallowed an army member this fight','Something sloshes in the gourd');
a1Hit('a1psalm',(s,o,t)=>t.callT>=G.turn?3:2,'Deal 2 damage to target army member, or 3 if it has been called by name.');
a1Item('a1seven',2,1);
a1T('hgol',{c:4,a:4,h:4});a1T('hrope',{c:2});a1T('hbot',{c:3});
TRC.gourd=(s,o)=>{const L=fCalled(o);return(L.length?'Called: '+a2Names(L)+'.':'Nobody is called.')+(s.swal?' Swallowed: '+s.swal+'.':'')};TRCN.gourd='souls';
a1Deck('The Gold and Silver Horn Kings',{d:'hsol:3,a1ghost:3,hcap,a1fox,a1uncle:2,hsil,hgol,hrope,hbot,a1psalm,a1melt:2,a1seven',
 hint:'Whoever the gourd calls must not attack or block until their next turn, or it is swallowed for good. Kill a Cave Captain and the gourd itself is destroyed.',
 ai:{fod:['a1ghost','hsol'],want:e=>['hgol','hsil']}});

/* ========== The Heavenly Host ========== */
a2D(D.decree[8],{
 a1drum:['Drummer of the Vanguard',1,'C',1,3,'','🥁',1,'C','Soldier of Heaven',"One beat for forward, two for back. There has never been a call for two."],
 a1giant:['The Giant Spirit God',2,'C',4,4,'','🪓',1,'R','Officer of Heaven',"He was the first to be sent down against the monkey, and he came back with the handle of his axe."],
 a1arch:['Archer of the Cloud Gate',2,'C',3,3,'a','🏹',1,'U','Soldier of Heaven',"From up here you can hit anything, if you give it time to fall."],
 a1roll:['The Muster Roll',0,'S',0,0,'','📜',null,'C','Spell',"A hundred thousand names, and every one of them answers."],
 a1mirr:['Demon-Reflecting Mirror',1,'A',0,0,'','🪞',null,'U','Item',"Hold it up, and the thing in front of you forgets what it was pretending to be."]});
RANK.a1giant=2;
a1Card('a1drum','it');
F('a1giant',{tag:'host',t:'Rank 2.'});
a1T('hgn',{a:4,h:5});
F('a1arch',{ev:1,t:"When it enters, your opponent's weakest army member takes 1 damage.",etb:(s,o)=>{const t=weakest(cr(o));if(t)t.dmg++}});
a1Mana('a1roll',s=>fCnt(s,'hsd')>=2,'you have 2 or more Heavenly Soldiers','The host is counted');
a1Item('a1mirr',1,2,'a');
a1T('hpg',{c:3});a1T('hnet',{c:1,t:"Tap an opposing army member for each Heavenly Soldier you have."});
TRC.decree=s=>'Heavenly Soldiers: '+fCnt(s,'hsd')+'. Officers: '+cr(s).filter(x=>RANK[x.id]>=2).length+'.';TRCN.decree='heralds';
a1Deck('The Heavenly Host',{l:12,d:'hsd:3,a1drum:2,hhd:2,a1giant,a1arch:2,hgn:2,hnz,hpg,hnet,a1roll:2,a1mirr',
 hint:'When an officer dies, a Heavenly Soldier takes its place. Clear away the soldiers first, and there is nobody left to promote.',
 ai:{fod:['a1drum'],want:e=>fCnt(e,'hsd')<2?['hsd','hgn','hpg']:['hgn','hpg','hnz']}});

/* ========== Red Boy ========== */
a2D(D.sfire[8],{
 a1fog:['Fog-in-the-Clouds',1,'C',1,3,'','🌫️',1,'C','Captain of Fire-Cloud Cave',"One of six captains. His brother is called Clouds-in-the-Fog. Nobody has ever been able to tell them apart."],
 a1quick:['Quick-as-the-Wind',2,'C',4,3,'h','💨',1,'U','Captain of Fire-Cloud Cave',"He is sent to fetch the boy's father for dinner. He brings back the wrong one."],
 a1rain:['Rain on the Fire',1,'S',0,0,'','🌧️',null,'U','Spell',"The Dragon King poured out half the sea. It was like oil."],
 a1cart:['Push Out the Carts',0,'S',0,0,'','🛞',null,'C','Spell',"Gold, wood, water, fire and earth. He counts to five, punches himself on the nose, and breathes."],
 a1smoke:['Smoke in the Pine Ravine',1,'E',0,0,'','🌋',null,'R','Modifier',"It wasn't the fire that nearly killed the monkey. It was the smoke, and then the cold water."],
 a1lance:['Fire-Tipped Lance',1,'A',0,0,'','🔥',null,'U','Item',"Eighteen feet long, for a boy who comes up to your belt."]});
a1Card('a1fog','he');F('a1quick',{});
F('a1rain',{c:1,t:'Deal 1 damage to each opposing army member.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg++});log('The rain falls like oil: 1 damage to each opposing army member.')},ai:(s,o)=>{const L=cr(o),k=L.filter(x=>fHp(x)<=1);return L.length>=3||k.length?{s:2+L.length*1.6+k.reduce((n,x)=>n+ev(x)*1.6,0)}:null}});
a1Mana('a1cart',s=>fCarts(s)>=2,'you have 2 or more fire-carts','The carts roll out');
F('a1smoke',{c:1,t:'Whenever one of your fire-carts dies, your opponent loses 1 life.',allyDie:(s,o,c,x)=>{if(isId(x,'rimp'))fHurt(o,1,'The smoke gets in everywhere. ')},ai:s=>a1One('a1smoke',s)});
a1Item('a1lance',2,0,'r');
a1T('rflm',{c:1});a1T('rspr',{a:3,h:3});a1T('rgrd',{a:3,h:3});
a1T('sfire',{t:'Ward. At the start of your turn, your opponent takes 1 damage for each fire-cart you have (at most 3), plus twice the life they gained since your last turn. Army members that block yours or are blocked by them take 1 damage first.'});
{const u=FOE.sfire.up;FOE.sfire.up=(s,o,c)=>{u(s,o,c);const n=Math.min(3,fCarts(s));if(n)fHurt(o,n,'The carts burn. ')}}
TRC.sfire=s=>'Fire-carts: '+fCarts(s)+'.';TRCN.sfire='rage';
a1Deck('Red Boy',{l:15,d:'rimp:3,a1fog:2,rgrd:2,rspr:2,a1quick:2,rboy:2,rflm,a1rain,a1cart:2,a1smoke,a1lance',
 hint:'Each Fire-Wheel Imp is a fire-cart, and every cart makes his breath hotter. Burn the carts first. Healing only feeds the fire.',
 ai:{d:1.7,k:.35,l:.5,fod:['a1fog','rgrd'],want:e=>['rboy']}});

/* the fire burns whoever fights his army, attacker or blocker, whichever seat he sits in */
sFire=function(c){if(!c)return;for(const s of[G.e,G.p]){if(!s||!s.bf.some(x=>isId(x,'sfire')))continue;const o=oppOf(s),mine=c.side==(s===G.p?'p':'e'),S=new Set();
 for(const u of c.atk){const B=[c.blk[u],c.bx&&c.bx[u]].filter(Boolean);if(mine)B.forEach(b=>S.add(b));else if(B.length)S.add(u)}
 for(const u of S){const b=o.bf.find(x=>x.u==u);if(b){b.dmg++;log('True Samadhi Fire scorches '+fNm(b)+' for 1.')}}}};

/* ========== The White Bone Spirit ========== */
a2D(D.bone[8],{
 a1toad:['Toad from the Rice Basket',1,'C',1,1,'v','🐸',1,'C','What the rice was',"He broke the spell with one blow, and there was no rice in the basket. There were toads, and long white maggots."],
 a1vult:['Vulture of White Tiger Ridge',1,'C',1,2,'f','🦅',1,'C','Carrion bird',"No villages, no fields, no smoke. And yet here came a girl with a lunch basket."],
 a1weep:['Voice Calling a Daughter',1,'C',1,3,'','🗣️',1,'U','Disguise',"You hear her long before you see her. That is the idea."],
 a1rice:['A Basket of Fragrant Rice',0,'S',0,0,'','🍚',null,'C','Spell',"It is for my husband in the field, said the girl. But he can wait, and a monk shouldn't go hungry."],
 a1lett:['The Letter of Dismissal',1,'S',0,0,'','✉️',null,'R','Spell',"The monk wrote it on his knee. The monkey folded it very small, and bowed, and the monk turned his back."],
 a1claw:['Finger Bones',1,'S',0,0,'','🦴',null,'U','Spell',"On the last one, along the spine, four characters were written: Lady White Bone."],
 a1shr:['Shroud of Mist',1,'A',0,0,'','🌫️',null,'U','Item',"She leaves the body lying on the road, and goes up as a little cold wind."]});
F('a1toad',{});F('a1vult',{});a1Card('a1weep','it');
a1Mana('a1rice',(s,o)=>(o.guilt||0)>0,'your opponent has guilt','Nobody asks what is in the basket');
F('a1lett',{c:1,t:'Your opponent gets 1 guilt. Draw a card.',fx:(s,o)=>{fGuilt(o,1,'The monk writes a letter.');draw(s,1)},ai:(s,o)=>({s:(o.guilt||0)>=1&&cr(o).length?22:6})});
a1Hit('a1claw',(s,o)=>(o.guilt||0)>0?3:2,'Deal 2 damage to target army member, or 3 if your opponent has guilt.');
a1Item('a1shr',1,2);
a1T('bsp',{c:4,a:4,h:5});
a1Deck('The White Bone Spirit',{d:'bsk:3,a1weep:2,a1toad,a1vult:2,bghl:3,bhag:2,bsp,a1rice:2,a1lett,a1claw,a1shr',
 l:20,hint:'Each disguise you kill gives you guilt, and at 2 guilt the monk sends your strongest army member away. Kill them when it costs you little, and strike her down three times.',
 ai:{d:1.7,k:.35,l:.5,fod:['a1weep','bsk'],want:e=>['bsp','bhag']}});

/* ========== The Yellow Wind Ridge ========== */
a2D(D.ywind[8],{
 a1mart:['Yellow-Furred Marten',1,'C',1,3,'','🦦',1,'C','Ridge spirit',"He used to live under the altar on Spirit Mountain, and he drank the oil out of the holy lamps. Then he had to leave quickly."],
 a1cub:['Patrol on the Ridge',2,'C',4,3,'','🐯',1,'U','Tiger spirit',"Every day he brings back a few ordinary travellers for the kitchen. He is hoping for a monk."],
 a1brea:['Three Breaths from the Southeast',0,'S',0,0,'','🌬️',null,'C','Spell',"He turns to the southeast, opens his mouth three times, and the lid comes off the world."],
 a1sand:['Sand in Every Eye',1,'E',0,0,'','🏜️',null,'R','Modifier',"Even the monkey, whose eyes had been through Laozi's furnace, sat down and wept."],
 a1carr:['Carried Off in the Wind',1,'S',0,0,'','🌪️',null,'U','Spell',"The tiger left his skin on a rock. While they were hitting it, he picked up the monk and went home."],
 a1fork:['Three-Pronged Steel Fork',1,'A',0,0,'','🔱',null,'U','Item',"He fought the monkey for thirty rounds with it, and only then did he use the wind."]});
a1Card('a1mart','it');F('a1cub',{});
a1Mana('a1brea',(s,o)=>cr(o).some(x=>x.blind),'an opposing army member is blinded','The wind gets up');
F('a1sand',{c:1,t:'At the end of your turn, each blinded opposing army member takes 1 damage.',end:(s,o)=>{const L=cr(o).filter(x=>x.blind);L.forEach(x=>{x.dmg++});if(L.length)log('Sand in every eye: 1 damage to each blinded army member.')},ai:s=>a1One('a1sand',s)});
F('a1carr',{c:1,t:"Return target opposing army member that costs 2 or less to its owner's hand.",fx:(s,o,t)=>{bounce(t);log(fNm(t)+' is carried off in the wind.')},ai:(s,o)=>{const t=fTop(fTg(o).filter(x=>D[x.id][1]<=2));return t&&ev(t)>=3?{s:3+ev(t)*.7,t}:null}});
a1Item('a1fork',2,1);
a1T('ygale',{c:1,t:'Each opposing army member takes 1 damage, or 2 if it is blinded.',fx:(s,o)=>{cr(o).forEach(x=>{x.dmg+=x.blind?2:1});log('The Three-Sacrifice Gale: 1 damage to each opposing army member, 2 to the blinded.')},ai:(s,o)=>{const L=cr(o),d=x=>x.blind?2:1,k=L.filter(x=>fHp(x)<=d(x));return L.length>=3||k.length?{s:2+L.reduce((n,x)=>n+d(x),0)*1.3+k.reduce((n,x)=>n+ev(x)*1.6,0)}:null}});
a1T('ygen',{c:3,a:4,h:5});a1T('ybat',{a:2,h:2});a1T('ytig',{a:3,h:3});a1T('ydef',{a:3,h:4});
a1Deck('The Yellow Wind Ridge',{d:'ybat:3,a1mart,ytig:2,ydef:2,a1cub:2,ygen:2,ygale,a1brea:2,a1sand,a1carr,a1fork',
 hint:"Everything they have charges, and whoever is blinded can't block until the end of your next turn. Kill the Yellow Wind Monster and everyone can see again.",
 ai:{d:1.2,k:.55,l:.5,fod:['a1mart'],want:e=>['ygen']}});

/* ========== Erlang Shen ========== */
function fPredator(s,o,x){const er=s.bf.find(y=>isId(y,'eerl')),t=er||fLow(cr(s));if(!t)return;const want=pw(x)+1;if(pw(t)<want)t.pa+=want-pw(t);t.pred=1;
 if(er)x.f.split('').forEach(k=>{if('fwhrvdbsxyq'.includes(k))fKey(t,k)});if(isId(t,'eplum'))fKey(t,'f');log(fNm(t)+' becomes the predator of '+fNm(x)+' (power '+pw(t)+').');for(const h of fOn(s,'preyed'))foH(h).preyed(s,o,h,t)}
a2D(D.eye[8],{
 a1straw:['Straw-Headed God',1,'C',1,3,'','🌾',1,'C','Follower of Erlang',"There are twelve hundred of them, and not one has ever been heard to complain about the name."],
 a1grass:['Grass-Headed Archer',1,'C',2,1,'a','🏹',1,'C','Follower of Erlang',"He isn't much of a god. He is a very good shot."],
 a1falc:['Falcon of Guan River',1,'C',1,2,'f','🦅',1,'U','Hunting bird',"The monkey turned into a sparrow. She had been hoping for something bigger."],
 a1mast:['Master of Hawk and Hound',2,'C',2,4,'','🦮',1,'R','Brother of Plum Mountain',"He gives the hound one word and the hawk another, and then he sits down and eats his lunch."],
 a1chg:['Change for Change',0,'S',0,0,'','🎭',null,'C','Spell',"Sparrow, hawk. Fish, heron. Snake, crane. In the end the monkey became a temple, and didn't know where to put the tail."],
 a1ring:["Laozi's Diamond Ring",1,'S',0,0,'','⭕',null,'R','Spell',"The old man leaned over the edge of Heaven and dropped his bracelet on the monkey's head."],
 a1bow:['Silver Pellet Bow',1,'A',0,0,'','🏹',null,'U','Item',"Golden bow, silver pellets. He uses it for birds, and for people who are pretending to be birds."]});
a1Card('a1straw','it');F('a1grass',{});F('a1falc',{});
F('a1mast',{ev:1.2,t:'Whenever one of your army members becomes a predator, it also gets +0/+1 permanently.',preyed:(s,o,c,t)=>{t.pd+=1}});
a1Mana('a1chg',s=>cr(s).some(x=>x.pred),'you have a predator','Change for change');
a1Hold('a1ring',"is knocked down by Laozi's ring");
a1Item('a1bow',1,1,'a');
a1T('eerl',{c:3,a:4,h:4,t:"Resilient. While it lives, it becomes the predator of each army member your opponent plays that costs 2 or more, and also takes that army member's keywords."});
a1T('eye',{t:"Ward. Whenever your opponent plays an army member that costs 2 or more, one of yours becomes its predator: its power becomes that army member's power +1.",oppEnter:(s,o,c,x)=>{if(D[x.id][1]>=2)fPredator(s,o,x)}});
delete FOE.eye.oppCast;/* it gave +1/+1 for every spell you cast, and the card never said so */a1T('esw',{c:2});
STOK.push(['pred','Predator','#4a7a5a',c=>c.pred,'It has become a predator: its power was raised above the power of the army member it hunts.']);
TRC.eye=s=>{const L=cr(s).filter(x=>x.pred);return L.length?'Predators: '+L.length+'.':'No predator yet.'};TRCN.eye='pups';
a1Deck('Erlang Shen, the Three-Eyed',{d:'a1straw:2,a1grass:2,a1falc:2,eplum:2,ehnd:2,a1mast,eerl,esw,a1chg:2,a1ring,a1bow',
 hint:"Every army member you play that costs 2 or more makes one of his stronger than it. Cheap ones don't wake the eye, and killing the predator undoes the whole answer.",
 ai:{agg:0,d:1.4,k:.6,l:.8,fod:['a1straw','a1grass'],want:e=>['eerl']}});

/* ========== Princess Iron Fan ========== */
{const _b=fBlow;fBlow=function(o,t){const had=t&&o.bf.includes(t),r=_b.apply(this,arguments);if(had&&!o.bf.includes(t)){const s=oppOf(o);s.blwn=1;for(const h of fOn(s,'blown'))foH(h).blown(s,o,h)}return r}}
a2D(D.ifan[8],{
 a1farm:['Farmer from the Flaming Mountain',1,'C',1,3,'','👨‍🌾',1,'C','Villager',"Once in ten years they bring her pigs, geese and wine, and she comes and waves the fan, and they can plant."],
 a1maid:['Sword-Maid of Plantain Cave',2,'C',3,3,'','⚔️',1,'U','Guard',"She asks who is at the gate. If it's a monkey, she has orders."],
 a1gust:['A Gust at the Gate',0,'S',0,0,'','🍃',null,'C','Spell',"The first wave puts out the fire, the second brings wind, and the third brings rain."],
 a1false:['The False Fan',1,'S',0,0,'','🔥',null,'U','Spell',"She lent him one. He waved it at the mountain, and the flames went up ten thousand feet."],
 a1grud:["A Mother's Grudge",1,'E',0,0,'','💔',null,'R','Modifier',"He's alive, said the monkey. He is with Guanyin, he'll live forever. And when will I see him, she said."],
 a1blue:['Twin Blue Swords',1,'A',0,0,'','🗡️',null,'U','Item',"She hit him on the head with them a dozen times, and then she got tired."]});
a1Card('a1farm','it');F('a1maid',{});
a1Mana('a1gust',s=>s.blwn,'an opposing army member has been blown away since your last turn ended','The wind is up');
a1Hit('a1false',3);
F('a1grud',{c:1,t:'Whenever an opposing army member is blown away, your opponent loses 2 life.',blown:(s,o)=>fHurt(o,2,'She thinks of her son. '),ai:s=>a1One('a1grud',s)});
a1Item('a1blue',2,1);
a1T('imaid',{a:3,h:3});
a1T('ifan',{t:"Ward. On your first turn with the fan in play and every other turn after that, it blows away your opponent's most expensive army member, if it costs 4 or more: three cards down in their deck. If there is none, their newest army member returns to their hand.",
 end:s=>{s.blwn=0},
 up:(s,o)=>{s.waves=(s.waves||0)+1;if(s.waves%2==0)return;const min=s.bf.some(x=>isId(x,'imaid'))?2:4,L=cr(o).filter(x=>!has(x,'w')),t=L.filter(x=>D[x.id][1]>=min).sort((a,b)=>D[b.id][1]-D[a.id][1]||ev(b)-ev(a))[0];
  if(t)return fBlow(o,t);const n=L.sort((a,b)=>(b.eN||0)-(a.eN||0))[0];if(n){bounce(n);log('The fan blows '+fNm(n)+' back to where it came from.');s.blwn=1;for(const h of fOn(s,'blown'))foH(h).blown(s,o,h)}}});
TRC.ifan=s=>(s.waves||0)%2?'The fan rests next turn.':'The fan blows next turn.';TRCN.ifan='river';
a1Deck('Princess Iron Fan',{d:'iwnd:3,a1farm:2,imaid:2,a1maid:2,iguard:2,iprin:2,a1gust:2,a1false,a1grud,a1blue',
 hint:'Every other turn the fan blows away your most expensive army member, and Fan Maidens make it blow away cheap ones too. Play your big ones right after it has blown.',
 ai:{agg:1,fod:['a1farm','iwnd'],want:e=>['iprin','iguard']}});

/* ========== The Six-Eared Macaque ========== */
a2D(D.mtrump[8],{
 a1trip:['The False Tripitaka',1,'C',1,3,'','📿',1,'U','Copied pilgrim',"Same robe, same voice, same horse. This one never complains, and that should have told them."],
 a1pigs:['The False Pigsy',2,'C',4,4,'','🐷',1,'U','Copied pilgrim',"He found the real one insulting."],
 a1sand2:['The False Sandy',2,'C',2,4,'a','🧔',1,'U','Copied pilgrim',"The real one killed him with a single blow. Underneath was an ordinary monkey."],
 a1pass:['Stolen Travel Papers',0,'S',0,0,'','📜',null,'C','Spell',"He read them aloud on his mountain, from the first stamp to the last. He did the emperor's voice too."],
 a1two:['Two Sages at the Gate',2,'S',0,0,'','🐒',null,'R','Spell',"They fought all the way to Heaven, and all the way down to Hell. Nobody could tell which one was which."],
 a1hoop:['The Other Golden Hoop',1,'A',0,0,'','⭕',null,'U','Item',"The monk said the spell, and both of them fell down screaming."]});
a1Card('a1trip','it');F('a1pigs',{});F('a1sand2',{});
a1T('mtrump',{t:"Ward. At the start of your turn, take the top card of your opponent's deck. If it is an army member, a copy of it fights for you. If it is anything else, you gain 1 mana.",
 up:(s,o)=>{const x=o.deck[o.deck.length-1];if(!x)return;s.stoln=(s.stoln||0)+1;fSteal(s,o,'The Six-Eared Macaque steals ');if(!isC(x))a2Gain(s,1,'He sells it')}});
a1Mana('a1pass',s=>cr(s).some(x=>x.dis),'a stolen army member fights for you','The papers are in order');
F('a1two',{c:2,t:"A copy of your opponent's strongest army member joins your army.",fx:(s,o)=>{const t=strongest(cr(o));if(!t||!fRoom(s))return;const n=mk(t.id);n.dis=1;enter(s,n);log('Now there are two of '+fNm(t)+'.')},ai:(s,o)=>{const t=strongest(cr(o));return t&&fRoom(s)&&D[t.id][3]+D[t.id][4]>=5?{s:8+D[t.id][3]+D[t.id][4]}:null}});
a1Item('a1hoop',2,1);
a1T('mecho',{c:1});a1T('mape',{a:3,h:4});a1T('mear',{c:2,a:2,h:4});a1T('mmon',{h:3});a1T('mac6',{c:3,a:4,h:5});
TRC.mtrump=s=>'Cards stolen: '+(s.stoln||0)+'.';TRCN.mtrump='hoard';
a1Deck('The Six-Eared Macaque',{l:14,d:'mmon:3,a1trip:2,mape:2,a1pigs,a1sand2:2,mear,mac6:2,mecho,a1pass:2,a1two,a1hoop',
 hint:"Each turn he takes the top card of your deck, and army members among them fight for him. He copies what you have, so don't give him anything big to look at.",
 ai:{agg:1,fod:['a1trip','mmon'],want:e=>['mac6']}});

/* ========== The Bull Demon King ========== */
a2D(D.bfury[8],{
 a1jade:['The Jade-Faced Princess',1,'C',1,3,'','💎',1,'U','Fox spirit',"She brought a dowry of a million. He moved in the same week, and his wife lives on the other mountain."],
 a1beast:['The Golden-Eyed Water Beast',2,'C',3,3,'h','🐲',1,'U','Mount of the king',"He tied it up outside a party at the bottom of a lake. When he came out it was gone, and so was the monkey."],
 a1ruyi:['The Immortal of Abortion Spring',2,'C',2,4,'','🏺',1,'R','Brother of the king',"He charges for the water, and he hooks the legs of anyone who tries to take it for nothing."],
 a1party:['Feast Under the Green Lake',0,'S',0,0,'','🍶',null,'C','Spell',"The dragon pours, the turtles dance, and the king tells the story about his horns again."],
 a1goad:['Call Him a Cow',1,'S',0,0,'','💢',null,'U','Spell',"They were sworn brothers once. They know exactly what to say."],
 a1tramp:['Trampled',1,'S',0,0,'','🐾',null,'U','Spell',"A thousand feet from head to tail. You don't see the hoof, only the weather changing."],
 a1club:['Mixed-Iron Club',1,'A',0,0,'','🏏',null,'U','Item',"He and the monkey fought over the mountain for a day and a night, and neither would be the first to sit down."]});
a1Card('a1jade','she');F('a1beast',{});
F('a1ruyi',{ev:1.5,t:"When he enters, tap your opponent's strongest untapped army member.",etb:(s,o)=>{const t=strongest(cr(o).filter(x=>!x.tap));if(t){t.tap=1;log('The hook catches '+fNm(t)+' by the leg.')}}});
/* his rage has a counter of its own (brage): it used to share one with Odin's Rage, which is rewritten every turn, so it never built up */
a1T('bcap',{self:c=>[Math.min(3,Math.floor((sideOf(c).brage||0)/2)),0]});
a1Mana('a1party',s=>(s.brage||0)>=2,'your rage is 2 or more','Another round');
F('a1goad',{c:1,t:'Your rage grows by 1. Draw a card.',fx:s=>{fRage(s,1);draw(s,1)},ai:s=>({s:(s.brage||0)==BRG-1?30:7})});
a1Hit('a1tramp',3);a1Item('a1club',2,1);
a1T('bfury',{t:'Ward. Whenever one of your army members survives combat damage, rage grows by 1. At 6 rage, the Bull Demon King joins your army from your hand or deck and becomes the white bull. At the start of your turn, if rage is 3 or more, your army members get +1/+0 until end of turn.'});
a1T('bdk',{c:4,a:5,h:6,t:'Resilient. At 6 rage it becomes the white bull: +2/+2 and Bulldoze.',etb:(s,o,c)=>{if((s.brage||0)>=BRG)fWhite(c)}});
a1T('bhrn',{c:3,a:4,h:3});
a1Deck('The Bull Demon King',{d:'bgrd:2,a1jade:2,a1beast:2,a1ruyi,bcap:3,bhrn,bdk,a1tramp,a1goad,a1party:2,a1club',
 hint:"Each of his army members that survives a fight makes him angrier, and at 6 rage he comes himself. Kill what you hit, or don't hit it.",
 ai:{fod:['a1jade'],want:e=>['bdk','bhrn']}});

/* ========== The Buddha's Palm ========== */
a2D(D.palm[8],{
 a1earth:['Earth God of the Mountain',1,'C',1,3,'','🏔️',1,'C','Local god',"His orders are to give the prisoner iron balls when he is hungry and melted copper when he is thirsty. He adds a few berries."],
 a1five:['Guardian of the Five Directions',2,'C',3,4,'','🧭',1,'U','Guardian',"There are five of them, and they look away politely when the monkey talks to himself."],
 a1words:['Six Golden Words',1,'S',0,0,'','📿',null,'R','Spell',"A slip of paper on a rock. That is all it ever was, and for five hundred years nobody could lift it."],
 a1cloud:['Pink Clouds at the End of the World',0,'S',0,0,'','☁️',null,'C','Spell',"He saw five pink pillars and thought: this must be the edge. He even signed his name."],
 a1turn:['The Hand Turns Over',1,'S',0,0,'','🖐️',null,'U','Spell',"It wasn't done in anger. That was the worst part."],
 a1iron:['Iron Pills',1,'A',0,0,'','⚫',null,'U','Item',"You get used to them in the second century."]});
a1Card('a1earth','it');F('a1five',{});
a1Hold('a1words','is held down by six golden words');
a1Mana('a1cloud',s=>fCnt(s,'pfin')>=1,'you have a Finger of the Mountain','Pink clouds gather');
a1Hit('a1turn',3);a1Item('a1iron',1,3);
TRC.palm=(s,o)=>{const g=s.bf.find(x=>isId(x,'palm')),n=4-(g&&g.pt||0);return s.bf.some(x=>isId(x,'plm'))?'The hand is down.':n>0?'The hand comes down in '+n+' turn'+(n>1?'s':'')+'.':''};TRCN.palm='tower';
a1Deck("The Buddha's Palm",{d:'pdis:3,a1earth:2,pfin:3,a1five:2,pgrd:2,plm,a1words,a1turn,a1cloud:2,a1iron',
 hint:"The fourth card you play in a turn costs more, so stop at three. On his fifth turn the hand comes down and presses every turn. Win before it has pressed too often.",
 ai:{agg:0,d:1.4,k:.6,l:.8,fod:['a1earth','pdis'],want:e=>['pgrd']}});
"""
# the fan's text in a duel (a copy of its own) follows its new rule
import re as _re
_i=out.index(' ifan:"Ward. On your first turn');_j=out.index('"};',_i);out=out[:_i]+""" ifan:"Ward. On your first turn with the fan in play and every other turn after that, it blows away your opponent's most expensive army member, if it costs 4 or more: three cards down in their deck. If there is none, their newest army member returns to their hand."""+out[_j:]
_a2put(_A1W_JS)
