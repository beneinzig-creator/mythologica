// ut105: Act II in the hero's own realm (patch_a2core, a2ody, a2ody2, odin1b, a2odin, a2odin2). Lists, deck shape, and every opponent's rule.
// Usage: node ut105_act2own.js [n1.html]
const vm=require('vm'),fs=require('fs'),W=[];
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){},contains:()=>false},dataset:{},appendChild(){},remove(){},setAttribute(){},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[]});
const con=Object.assign({},console,{warn:(...a)=>W.push(a.map(x=>x&&x.stack||x).join(' ').slice(0,300))});
const ctx=vm.createContext({window:{},console:con,setTimeout:()=>{},clearTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,MutationObserver:function(){this.observe=()=>{}},localStorage:{getItem:()=>null,setItem:()=>{},removeItem(){}},document:{getElementById:()=>el(),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:el(),body:el(),documentElement:el()}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c,x)=>{n++;if(!c)f++;console.log(c?'ok  ':'FAIL',m,c||x===undefined?'':'-> '+JSON.stringify(x))};
R(`function T0(h,t){setChar(h);newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';for(const s of[G.p,G.e]){s.hand=[];s.bf=[];s.gy=[];s.deck=ids('wmonk,wmonk,wmonk,wmonk,wmonk,wmonk').map(x=>mk(x));s.mana=0;s.life=20;s.max=20}G.mode=0;G.atkd=0;G.turn=3;
 enter(G.e,mk(t))}
function P(s,id,o){const c=mk(id);enter(s,c);c.sick=0;Object.assign(c,o||{});return c}
function UP(){G.turn++;upkeep(G.e,G.p);sweep()}
function ENDT(){for(const x of fOn(G.e,'end'))foH(x).end(G.e,G.p,x)}
function KILL(c){c.dmg=99;sweep()}
function CAST(id,t){FX[id](G.e,G.p,t);sweep()}
/* one fight: L attackers of side s, B {attacker u: blocker u} */
function FIGHT(s,L,B){G.cmb={side:s===G.p?'p':'e',atk:L.map(x=>x.u),blk:B||{},tg:{},bx:{}};L.forEach(x=>{x.tap=1;if(FOE[x.id]&&FOE[x.id].atk)foH(x).atk(s,oppOf(s),x)});resolve()}
var big=o=>P(G.p,'mino',Object.assign({pa:3,pd:20},o)),sml=o=>P(G.p,'spear',o||{});`);
const near=(a,b)=>JSON.stringify(a)==JSON.stringify(b);
// ---- lists ----
ok('Odysseus: 6 regulars, 2 elites, 3 guardians in Act II',near(R(`[A2O.ody.en.length,A2O.ody.el.length,A2O.ody.bo.length]`),[6,2,3]));
ok('Odin: 6 regulars, 2 elites, 3 guardians in Act II',near(R(`[A2O.odin.en.length,A2O.odin.el.length,A2O.odin.bo.length]`),[6,2,3]));
ok('Odin keeps 6 regulars, 2 elites and 3 guardians in Act I',near(R(`[CHARS.odin.en.length,CHARS.odin.el.length,CHARS.odin.bo.length]`),[6,2,3]),R(`CHARS.odin.en.map(e=>e.n)`));
ok('nobody stands in both of Odin\'s acts',!R(`A2O.odin.en.some(e=>CHARS.odin.en.includes(e))||A2O.odin.bo.some(i=>CHARS.odin.bo.includes(i))`));
ok('Odysseus and Odin stay in their own realm, the others travel',R(`['ody','odin','wukong','thoth'].map(h=>{G={ch:h};return a2Realm()==h}).join()`)=='true,true,false,false');
const all=`[...['ody','odin'].flatMap(h=>[...A2O[h].en,...A2O[h].el.map(i=>ELITES[i]),...A2O[h].bo.map(i=>BOSS[i])]),...CHARS.odin.en,...CHARS.odin.bo.map(i=>BOSS[i])]`;
const NEW=`${all}.filter(f=>AIDK[f.mt||f.trump]&&AIDK[f.mt||f.trump].a2&&!AIDK[f.mt||f.trump].a1)`;
ok('every new opponent is new or reworked: 23 decks',R(`${NEW}.length`)==23,R(`${NEW}.map(f=>f.n)`));
let bad=R(`${NEW}.filter(f=>f.d.length<16||f.d.length>22).map(f=>f.n+' '+f.d.length)`);ok('decks hold 16 to 22 cards',!bad.length,bad);
bad=R(`${NEW}.filter(f=>new Set(f.d).size<10).map(f=>f.n+' '+new Set(f.d).size)`);ok('at least 10 different cards each',!bad.length,bad);
bad=R(`${NEW}.flatMap(f=>f.d.concat(f.mt||f.trump).filter(i=>!D[i]||!LORE[i]||!LB.cards[i]).map(i=>f.n+':'+i))`);ok('every card exists with a type line and lore',!bad.length,bad);
bad=R(`${NEW}.filter(f=>!foeLore(f)||!f.hint).map(f=>f.n)`);ok('every opponent has lore and a hint',!bad.length,bad);
bad=R(`${NEW}.filter(f=>!f.d.some(i=>/[fa]/.test(D[i][5])||AMU[i]&&/[fa]/.test(AMU[i].k||'')||D[i][2]=='S'&&/damage|destroy|Deal|returns?/i.test(D[i][6]||(FOE[i]||{}).t||''))).map(f=>f.n)`);ok('every deck can answer a flier',!bad.length,bad);
bad=R(`${NEW}.filter(f=>D[f.mt||f.trump][1]!=0||!/w/.test(D[f.mt||f.trump][5])||!TRC[f.mt||f.trump]&&f.trump!='ouro').map(f=>f.n)`);ok('opening trumps are free, have Ward and show a counter',!bad.length,bad);
bad=R(`[...new Set(${NEW}.flatMap(f=>f.d.concat(f.mt||f.trump)))].filter(i=>/player|creature|unit\\b|minion|[—–]/.test(D[i][6]||''))`);ok('card texts use the house words',!bad.length,bad);
// ---- Odin, Act I ----
R(`T0('odin','rnet');var b=big(),s=sml();UP()`);ok('Rán: the net takes the strongest',R(`b.stn`)=='net'&&!R(`canAtk(b)`)&&!R(`s.stn`));
R(`var d=P(G.e,'roarm');KILL(d)`);ok('killing one of hers opens the net',!R(`b.stn`));
R(`UP();UP();UP();UP()`);ok('otherwise it drowns three turns later',!R(`G.p.bf.includes(b)`));
R(`T0('odin','tnight');var t=P(G.e,'tbrid')`);ok('trolls: +2/+1 at night',R(`pwr(t)+'/'+th(t)`)=='4/5',R(`pwr(t)+'/'+th(t)`));
R(`UP();UP();UP()`);ok('the sun turns them to stone, tapped',R(`t.stn+t.tap`)=='sun1'&&R(`pwr(t)`)==2,R(`[t.stn,t.tap,G.e.night]`));
R(`UP()`);ok('night sets them free',!R(`t.stn`)&&!R(`t.tap`)&&R(`pwr(t)`)==4);
R(`T0('odin','jappl');var b=big(),p0=pw(b);UP();UP()`);ok('Thjazi: everyone ages each turn',R(`p0-pw(b)`)==2);
R(`for(let i=0;i<5;i++){b.tap=0;G.e.life=40;FIGHT(G.p,[b],{})}`);ok('five attacks that get through bring Idunn home and the years back',R(`pw(b)==p0`)&&!R(`G.e.bf.some(x=>x.id=='jappl')`),R(`[pw(b),p0,G.e.idun]`));
ok('the Wolves keep their rule under their new name',R(`CHARS.odin.en[0].n`)=='The Wolves of Ironwood'&&R(`D.fenr[0]`).startsWith('Mánagarm'));
// ---- Ragnarok ----
R(`T0('odin','axage');var b=big(),s1=sml({pa:0,pd:4}),s2=sml({pa:0,pd:5});UP();UP()`);ok('Axe-Age: the two weakest fight every other turn',R(`s1.dmg>0&&s2.dmg>0&&!b.dmg`),R(`[s1.dmg,s2.dmg,b.dmg]`));
R(`T0('odin','vachoo');var b=big(),v=P(G.e,'vagon')`);ok('a Valkyrie chooses the strongest',R(`v.cho==b.u`));R(`UP();UP()`);ok('and carries it off two turns later',R(`G.e.bf.includes(b)`));
R(`T0('odin','vachoo');var b=big(),v=P(G.e,'vagon');KILL(v);UP();UP()`);ok('kill her first and it stays',R(`G.p.bf.includes(b)`));
R(`T0('odin','hytide');var v=P(G.e,'hysne')`);ok('ships wait at sea, tapped',R(`v.tap+v.stn`)=='1sea');R(`UP();UP()`);ok('two turns later the crew lands',R(`cr(G.e).filter(x=>x.id=='hyraid').length`)==3&&R(`G.p.life`)==18);
R(`T0('odin','hytide');var v=P(G.e,'hysne');KILL(v);UP();UP()`);ok('a sunk ship lands no one',R(`cr(G.e).length`)==0);
R(`T0('odin','aniron');UP();UP()`);ok('Angrboda bears a child a turn, each worse',R(`cr(G.e).map(x=>x.id).join()`)=='anang,anwo,ansn',R(`cr(G.e).map(x=>x.id).join()`));ok('her children shield her',R(`a2Shel(cr(G.e)[0])`)===true);
R(`T0('odin','nhroot');var d0=G.p.deck.length;UP()`);ok('Níðhöggr eats the top card and grows',R(`d0-G.p.deck.length`)==1&&R(`G.e.ate.length`)==1);
R(`var h0=G.p.hand.length,c=a2Big(G.e,'nidh');c.dmg+=1;sweep()`);ok('hurting him gives the last card back to hand',R(`G.p.hand.length-h0`)==1&&!R(`G.e.ate.length`));
R(`UP();UP();var d1=G.p.deck.length,k=G.e.ate.length;KILL(c)`);ok('killing him returns the rest to the deck',R(`G.p.deck.length-d1==k&&k>0`));
R(`T0('odin','lkunb');var b=P(G.p,'mino',{pa:3,pd:4});fKey(b,'f');UP();var l=a2Big(G.e,'lkloki')`);ok('Loki copies power, health and keywords',R(`pw(l)==pw(b)&&th(l)==th(b)&&has(l,'f')`),R(`[pw(l),pw(b),th(l),th(b),l.f]`));
R(`KILL(l)`);ok('and returns to hand when killed',R(`G.e.hand.some(x=>x.id=='lkloki')`));
R(`T0('odin','fnglp');var w=a2Big(G.e,'fnwolf')`);ok('Fenrir starts chained, tapped and still',R(`w.stn+w.tap`)=='chain1'&&!R(`canAtk(w)`));
R(`w.dmg+=1;sweep()`);ok('hurting him breaks a chain',R(`G.e.chn`)==2);R(`UP();UP();UP();UP()`);ok('the last chain sets him loose',R(`G.e.chn`)==0&&!R(`w.stn`));
R(`var b=big(),s=sml();FIGHT(G.e,[w],{})`);ok('he swallows the weakest when he attacks',!R(`G.p.bf.includes(s)`)&&R(`G.e.belly.length`)==1);
R(`w.pd+=9;w.dmg+=4;sweep()`);ok('4 damage at once and it comes back',R(`G.p.bf.some(x=>x.id=='spear')`)&&!R(`G.e.belly.length`));
R(`T0('odin','srfir');UP()`);ok('Surtr: the fire burns both',R(`G.p.life+','+G.e.life`)=='19,19');R(`UP();P(G.e,'surtr');UP()`);ok('it grows, and spares them while Surtr stands',R(`G.p.life+','+G.e.life`)=='16,18',R(`G.p.life+','+G.e.life`));
R(`T0('odin','ouro');P(G.e,'jfog',{q:1});var b=sml();bounce(b)`);ok('Jörmungandr: venom when an army member returns to hand',R(`G.p.life`)==19);
// ---- Olympus ----
R(`T0('ody','twquiv');var b=big(),s=sml({pd:9});UP()`);ok('Artemis shoots the strongest',R(`b.dmg+','+s.dmg`)=='2,0',R(`b.dmg+','+s.dmg`));R(`UP()`);ok('then Apollo hits everyone',R(`b.dmg+','+s.dmg`)=='3,1');
R(`T0('ody','hrapple');var b=big(),p0=pwr(b);UP()`);ok('Hera: the strongest holds the Apple, +2/+2, and must be attacked',R(`b.apple&&pwr(b)==p0+2&&a2Bait(b)`));
R(`T0('ody','psea');var s=sml(),b=big(),e=P(G.e,'pbull',{q:1});UP();UP();UP()`);ok('Poseidon: the third rise drowns the weakest on each side',!R(`G.p.bf.includes(s)`)&&R(`G.p.bf.includes(b)`)&&!R(`G.e.bf.includes(e)`));
R(`T0('ody','zwar');var a=P(G.e,'zares'),p0=pwr(a),s=sml();KILL(s)`);ok('Ares grows with every death',R(`pwr(a)-p0`)==1);
R(`T0('ody','zbolt');var b=big(),s=sml();for(let i=0;i<5;i++)UP()`);ok('Zeus: nothing for five turns',R(`G.p.bf.includes(b)`));R(`UP()`);ok('then the Thunderbolt takes the strongest and 2 life',!R(`G.p.bf.includes(b)`)&&R(`G.p.life`)==18);
R(`T0('ody','auforge');var h=P(G.e,'auhound');for(let i=0;i<3;i++)ENDT()`);ok('Automatons run down after three turns',R(`h.stn`)=='stop');R(`CAST('auichor')`);ok('Fresh Ichor winds them up again for mana',!R(`h.stn`)&&R(`G.e.mana`)==2);
// ---- King Midas and Hecate ----
ok('Midas and Hecate stand in for Nemesis and Hermes',R(`A2O.ody.en.some(f=>f.n=='King Midas')&&A2O.ody.en.some(f=>f.n=='Hecate of the Three Roads')&&!A2O.ody.en.some(f=>/Hermes|Nemesis/.test(f.n))`));
R(`T0('ody','mitouch');var b=big(),s=sml(),p0=pw(b),h0=th(b),v0=sv(b);UP()`);ok('Midas: the strongest turns to gold: -2/+1, offers for 1 more',R(`b.gdn`)==1&&R(`p0-pw(b)`)==2&&R(`th(b)-h0`)==1&&R(`sv(b)-v0`)==1,R(`[p0,pw(b),h0,th(b),v0,sv(b)]`));
ok('only one at a time',!R(`s.gdn`));R(`UP()`);ok('the next one a turn later, and never twice',R(`s.gdn`)==1&&R(`p0-pw(b)`)==2);
R(`var m=P(G.e,'miking')`);ok('the King grows with the gold in play',R(`pwr(m)`)==6);
R(`var l=G.p.life;P(G.e,'mireed');UP()`);ok('the reeds cost 1 life for each golden one, at most 3',R(`l-G.p.life`)==2);
R(`G.e.mana=0;CAST('misand')`);ok('Pactolus gives 2 with two golden',R(`G.e.mana`)==2);
R(`bounce(b);var c=G.p.hand.find(x=>x.id=='mino')`);ok('back in hand it is flesh again',R(`!!c&&!c.gdn`));
R(`T0('ody','hcroad');var b=big(),s=sml();UP()`);ok('Hecate: first the torches',R(`b.dmg`)==2&&!R(`G.e.hand.length`));
R(`UP()`);ok('then the keys',R(`G.e.hand.length`)==1);R(`UP()`);ok('then the hounds',R(`cr(G.e).filter(x=>x.id=='hchnd').length`)==1);
R(`var l=G.p.life;b.dmg=0;P(G.e,'hcmed');P(G.e,'hchec')`);ok('she takes all three at once, and Medea counts them',R(`b.dmg`)==2&&R(`l-G.p.life`)==3&&R(`cr(G.e).filter(x=>x.id=='hchnd').length`)==2);
R(`var H=cr(G.e).find(x=>x.id=='hchnd');P(G.e,'hchecu')`);ok('Hecuba leads the hounds',R(`pwr(H)`)==3);
// ---- prizes ----
for(const[h,b,id]of[['ody','Poseidon','pzwave'],['ody','Ares','pzwar'],['ody','Zeus','pzbolt'],['odin','Fenrir','pzgleip'],['odin','Surtr','pzsword'],['odin','Jörmungandr','pzvial']]){R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.a2='${h}';A2R='${h}';applyRealm('${h}');G.boss=1;G.bi=A2O.${h}.bo.find(i=>BOSS[i].n.startsWith('${b}'));fight();G.phase='victory';var n0=G.p.recs.length;startAct3()`);ok('prize of '+b,R(`G.p.recs.length-n0`)==1&&R(`G.p.recs[G.p.recs.length-1].id`)==id&&R(`G.hubMsg`).includes(R(`D.${id}[0]`))&&R(`EVO.has('${id}')`))}
R(`T0('ody','twquiv');G.e.bf=[];var a=P(G.e,'spear'),b=P(G.e,'mino',{pd:9});FX.pzwave(G.p,G.e);sweep()`);ok('the wave returns the small and taps the big',!R(`G.e.bf.includes(a)`)&&R(`b.tap`)==1);
R(`FX.pzgleip(G.p,G.e,b);FX.pzbolt(G.p,G.e,b);sweep()`);ok('the spark destroys',!R(`G.e.bf.includes(b)`)&&R(`G.e.life`)==18);
R(`var m=P(G.p,'mino');m.tap=1;G.atkd=1;FX.pzwar(G.p,G.e)`);ok('the joy of war: untapped, and a second attack',R(`m.tap+G.atkd`)==0);
ok('no rule failed on the way',!W.length,W.slice(0,4));
console.log(`\n${n-f} of ${n} passed`);process.exit(f?1:0);
