// ut106: Act II in the hero's own realm (patch_a2core, a2ody, a2ody2, odin1b, a2odin, a2odin2). Lists, deck shape, and every opponent's rule.
// Usage: node ut106_act2own.js [n1.html]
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

const NEW=`BOSS.concat(ELITES,...['ody','odin','wukong','thoth'].map(h=>CHARS[h].en)).filter((f,i,A)=>A.indexOf(f)==i&&AIDK[f.mt||f.trump]&&AIDK[f.mt||f.trump].a1)`;
ok('twenty reworked fights',R(`${NEW}.length`)==20,R(`${NEW}.map(f=>f.n)`));
let bad=R(`${NEW}.filter(f=>f.d.length<16||f.d.length>20).map(f=>f.n+' '+f.d.length)`);ok('decks hold 16 to 20 cards',!bad.length,bad);
bad=R(`${NEW}.filter(f=>new Set(f.d).size<10||f.d.some(i=>f.d.filter(j=>j==i).length>3)).map(f=>f.n+' '+new Set(f.d).size)`);ok('at least 10 different cards, at most 3 copies',!bad.length,bad);
bad=R(`${NEW}.flatMap(f=>f.d.concat(f.mt||f.trump).filter(i=>!D[i]||!LORE[i]||!LB.cards[i]).map(i=>f.n+':'+i))`);ok('every card exists with a type line and lore',!bad.length,bad);
bad=R(`${NEW}.filter(f=>!foeLore(f)||!f.hint||f.hint.length>230).map(f=>f.n)`);ok('every opponent has lore and a hint',!bad.length,bad);
bad=R(`${NEW}.filter(f=>!f.d.some(i=>/[fa]/.test(D[i][5])||AMU[i]&&/[fa]/.test(AMU[i].k||'')||D[i][2]=='S'&&/damage|destroy/i.test(D[i][6]))).map(f=>f.n)`);ok('every deck can answer a flier',!bad.length,bad);
bad=R(`${NEW}.filter(f=>D[f.mt||f.trump][1]!=0||!/w/.test(D[f.mt||f.trump][5])||!TRC[f.mt||f.trump]&&!['sacril','hoard','fate'].includes(f.mt||f.trump)).map(f=>f.n)`);ok('opening trumps are free, have Ward and show a counter',!bad.length,bad);
bad=R(`${NEW}.filter(f=>!f.d.some(i=>D[i][1]==0&&/Gain 1 mana, or 2 if/.test(D[i][6]))||!f.d.some(i=>/[Dd]raw/.test(D[i][6]))).map(f=>f.n)`);ok('every deck has a mana card with a condition and card draw',!bad.length,bad);
bad=R(`[...new Set(${NEW}.flatMap(f=>f.d.concat(f.mt||f.trump)))].filter(i=>/player|creature|unit\b|minion|[—–]/.test(D[i][6]||''))`);ok('card texts use the house words',!bad.length,bad);
bad=R(`[...new Set(${NEW}.flatMap(f=>f.d))].filter(i=>D[i][2]=='S'&&!FX[i])`);ok('every spell does something',!bad.length,bad);
// ---- Wukong ----
R(`T0('wukong','cweb');var b=big(),s=sml();UP()`);ok('Spider Cave: the web puts 1 silk on the strongest',R(`b.silk`)==1&&!R(`s.silk`));
R(`var m=P(G.e,'a1son'),s0=sv(m);b.silk=2;CAST('a1tea',b);var s1=sv(m),h=G.e.hand.length`);ok('the tea cocoons and draws',R(`b.coc`)==1&&R(`h`)==1);
ok('the Adopted Son offers for 1 more then',R(`s1-s0`)==1,R(`[s0,s1]`));
R(`var M=P(G.e,'spdq')`);ok('the Matron eats on arrival',!R(`G.p.bf.includes(b)`)&&R(`pw(M)`)==5);
R(`T0('wukong','gourd');var b=big();UP()`);ok('Horn Kings: the gourd calls a name',R(`b.callT>=G.turn`));
R(`var p0=pwr(b);P(G.e,'a1fox')`);ok('the Grandmother weakens the called',R(`p0-pwr(b)`)==1);
R(`T0('wukong','decree');G.e.mana=0;CAST('a1roll')`);ok('Muster Roll: 1 mana alone',R(`G.e.mana`)==1);R(`P(G.e,'hsd');P(G.e,'hsd');CAST('a1roll')`);ok('and 2 with two soldiers',R(`G.e.mana`)==3);
R(`T0('wukong','sfire');var l=G.p.life;UP()`);ok('Red Boy: no cart, no fire',R(`G.p.life`)==R(`l`));R(`P(G.e,'rimp');UP()`);ok('a cart burns for 1',R(`l-G.p.life`)==1);
R(`T0('wukong','bone');var b=big(),s=sml();CAST('a1lett')`);ok('White Bone: the letter gives guilt and draws',R(`G.p.guilt`)==1&&R(`G.e.hand.length`)==1);R(`CAST('a1lett')`);ok('at 2 guilt the strongest is sent away',!R(`G.p.bf.includes(b)`)&&R(`G.p.bf.includes(s)`));
R(`T0('wukong','ywind');var b=big(),s=sml();b.blind=1;CAST('ygale')`);ok('The Gale: 1 damage to everyone, 2 to the blinded',R(`b.dmg`)==2&&(!R(`G.p.bf.includes(s)`)||R(`s.dmg`)==1));
R(`T0('wukong','ywind');var b=big();P(G.e,'ygen');P(G.e,'a1sand');ENDT()`);ok('Yellow Wind: sand hurts the blinded',R(`b.blind`)&&R(`b.dmg`)==1);
R(`T0('wukong','eye');var g=P(G.e,'a1grass');P(G.e,'a1mast');var h0=th(g);fPredator(G.e,G.p,big())`);ok('Erlang: a predator is stronger by 1, and tougher with the Master',R(`cr(G.e).some(x=>x.pred&&pw(x)>=4)`),R(`cr(G.e).map(x=>[x.id,pw(x),th(x)])`));
R(`T0('wukong','ifan');P(G.e,'a1grud');var s=sml(),l=G.p.life;UP()`);ok('Iron Fan: with nothing big, the newest goes back to hand',!R(`G.p.bf.includes(s)`)&&R(`G.p.hand.length`)==1&&R(`l-G.p.life`)==2);
R(`var c=mk('titan');c.sick=0;G.p.bf.push(c);UP()`);ok('the fan rests every other turn',R(`G.p.bf.includes(c)`));
R(`T0('wukong','mtrump');G.p.deck=[mk('spearc')];G.e.mana=0;UP()`);ok('Macaque: a stolen spell is 1 mana',R(`G.e.mana`)==1&&!R(`G.p.deck.length`));
R(`var b=big();CAST('a1two')`);ok('Two Sages copies the strongest',R(`cr(G.e).some(x=>isId(x,'mino'))`));
R(`T0('wukong','bfury');G.e.deck.push(mk('bdk'));G.e.brage=BRG-1;CAST('a1goad')`);ok('Bull: full rage brings the King as the white bull',R(`cr(G.e).some(x=>x.id=='bdk'&&x.white)`),R(`cr(G.e).map(x=>x.id)`));
R(`T0('wukong','palm');G.e.mana=0;CAST('a1cloud');P(G.e,'pfin');CAST('a1cloud')`);ok('Palm: clouds give 1, then 2 with a Finger',R(`G.e.mana`)==3);
R(`T0('wukong','sfire');var a=big(),b=P(G.e,'hsd');FIGHT(G.p,[a],{[a.u]:b.u})`);ok('Red Boy: an attacker he blocks is scorched too',R(`a.dmg`)==R(`pw(b)`)+1,R(`[a.dmg,pw(b)]`));
R(`T0('wukong','eye');var g=P(G.e,'a1grass'),g0=pw(g);enter(G.p,mk('wmonk'))`);ok('Erlang: cheap army members do not wake the eye',R(`pw(g)`)==R(`g0`)&&R(`D.wmonk[1]`)<2);
R(`enter(G.p,mk('mino'))`);ok('bigger ones do',R(`g.pred`)==1);
R(`T0('wukong','bfury');fRage(G.e,3);UP();UP()`);ok('the rage stays from turn to turn',R(`G.e.brage`)==3);
// ---- Odysseus ----
R(`T0('ody','cup');var b=big(),s=sml();UP();circeStart()`);ok('Circe: the strongest becomes a Swine',R(`cr(G.p).some(x=>x.id=='swine'&&x.orig===b)`));
R(`P(G.e,'a1loom');var h=G.e.hand.length;UP()`);ok('the loom draws while there is a Swine',R(`G.e.hand.length-h`)==1);
R(`CAST('a1cup2',s)`);ok('a second cup makes a second one',R(`cr(G.p).filter(x=>x.id=='swine').length`)==2);
R(`KILL(cr(G.p).find(x=>x.orig===s))`);ok('the original comes back to hand',R(`G.p.hand.includes(s)`));
R(`T0('ody','sacril');G.e.mana=0;CAST('a1spit');CAST('a1eury');CAST('a1spit')`);ok('Cattle: spits give 1, then 2 with a tally',R(`G.e.mana`)==3&&R(`a1Tly(G.e)`)==1);
R(`var l=G.p.life;KILL(P(G.e,'bull'));UP();`);ok('a dead bull adds to the tally',R(`a1Tly(G.e)`)==2,R(`a1Tly(G.e)`));
R(`T0('ody','walls');G.phase='main'`);ok('Hector: nobody on the walls, no toll',R(`wallTax(3)`)==0);R(`var g=P(G.e,'hmil')`);ok('a Phalanx guard makes it 1 each',R(`wallTax(3)`)==3);R(`g.tap=1`);ok('a tapped one does not',R(`wallTax(3)`)==0);
R(`var l=G.p.life;CAST('a1fire')`);ok('Fire to the Ships counts Phalanx',R(`l-G.p.life`)==1);
R(`T0('ody','heads');G.e.deck.push(mk('scyl'));for(let i=0;i<3;i++)KILL(P(G.e,'sh2'))`);ok('Scylla waits for the fourth head',!R(`cr(G.e).some(x=>x.id=='scyl')`)&&R(`G.e.hdl`)==3);R(`KILL(P(G.e,'sh2'))`);ok('then she comes',R(`cr(G.e).some(x=>x.id=='scyl')`));
R(`T0('ody','whirl');var b=big(),c=P(G.e,'chary'),x=P(G.e,'a1cet');whStep();whStep()`);ok('Charybdis: two turns of calm',R(`G.p.bf.includes(b)`));R(`var l=G.p.life;whStep()`);ok('the third drags everyone back but her',!R(`G.p.bf.includes(b)`)&&!R(`G.e.bf.includes(x)`)&&R(`G.e.bf.includes(c)`)&&R(`l-G.p.life`)==2);
// ---- Odin ----
R(`T0('odin','fate');var s=sml();P(G.e,'nspin')`);ok('Norns: a Spinner dooms the weakest',R(`s.doom`)==1);R(`G.e.mana=0;CAST('a1clay')`);ok('clay gives 2 then',R(`G.e.mana`)==2);
R(`T0('odin','hoard');G.e.deck.push(mk('fafn'));for(const i of['fgrd','a1nut','a1hrei'])hoardAdd(G.e,P(G.e,i))`);ok('Fáfnir: a full Hoard wakes him',R(`cr(G.e).some(x=>x.id=='fafn')`));
R(`T0('odin','hunt');var b=big();markQ();P(G.e,'hhnd');G.e.mana=0;CAST('a1sheaf')`);ok('Wild Hunt: the hound taps the Quarry and the sheaf gives 2',R(`b.tap`)==1&&R(`G.e.mana`)==2);
ok('riders deal 2 extra to the Quarry',R(`dAdj(b,3,cr(G.e)[0])`)==2,R(`dAdj(b,3,cr(G.e)[0])`));
R(`T0('odin','holm')`);ok('Hrungnir: two army members each in the duel',R(`AM()`)==2);R(`G.turn=9`);ok('five once it is over',R(`AM()`)==5);
ok('no rule failed on the way',!W.length,W.slice(0,4));
console.log(`\n${n-f} of ${n} passed`);process.exit(f?1:0);
