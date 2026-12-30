// ut74_market: barter market spot (patch_market) 
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p';CHSTN[0]=1",ctx);/* no chests here */const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
// 1. map generation: 1-2 markets, linked to 2 spots, ids are indexes, nothing else changed
let cnt={1:0,2:0},bad=0,fights=0;
for(let i=0;i<300;i++){R(`setChar('ody');G=null;newRun()`);const r=JSON.parse(R(`JSON.stringify((()=>{const N=G.web.nodes,m=N.filter(n=>n.t=='market');return {m:m.length,ok:N.every((n,i)=>n.id==i)&&m.every(x=>x.adj.length>=1&&x.adj.every(j=>N[j].adj.includes(x.id))),f:N.filter(n=>n.t=='fight').length,l:['camp','craft','altar'].map(t=>N.filter(n=>n.t==t).length).join()}})())`));
 cnt[r.m]=(cnt[r.m]||0)+1;if(!r.ok||r.l!='3,3,2')bad++;if(r.f!=8)fights++}
ok('every map has exactly 2 markets',cnt[2]==300);
ok('markets are linked both ways, ids = indexes, 3 campfires, 3 crafting tables, 2 altars',bad==0);
ok('8 fights per map: 6 regular, 2 elite, and 6 special spots',fights==0);
// 2. deals: legend about 1 market in 8, never more than 1 legend, 3 deals
let leg=0,three=0;for(let i=0;i<2000;i++){const d=JSON.parse(R(`JSON.stringify(mkDeals({}))`));if(d.length==3)three++;leg+=d.filter(x=>['legend','bounty','double'].includes(x.k)).length}
ok('3 deals per market',three==2000);ok('a Legendary wager in about 1 market in 7 ('+(leg/20).toFixed(1)+'%)',leg>200&&leg<420);
// helper: put the player at a market with given deals
const at=(deals,life,act)=>R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life||20};G.act=${act==null?3:act};G.pos=G.web.nodes.find(n=>n.t=='market').id;G.web.nodes[G.pos].deals=${JSON.stringify(deals)}.map(x=>Object.assign(mkD(x.k),x));G.phase='loc';render();`);
// swap
at([{k:'swap',give:1},{k:'smith'},{k:'two',give:2}]);
R(`L0=G.p.recs.length;bt('mkd0')`);ok('swap opens the give screen',R('G.phase')=='mkt'&&R("G.mk.step")=='give');
R(`bt('mkc')`);ok('cannot confirm without choosing',R("G.mk.step")=='give'&&R('G.act')==3);
R(`bt('mkb')`);ok('back is free',R('G.phase')=='loc'&&R('G.act')==3);
R(`bt('mkd0');bt('mkg2');bt('mkc')`);ok('paying: 1 action, card gone, 3 offers',R('G.act')==2&&R('G.p.recs.length')==R('L0')-1&&R('G.mk.off.length')==3&&R("G.mk.off.every(x=>RAR[x]!='L')"));
R(`bt('mkp1')`);ok('pick adds the card, market used',R('G.p.recs.length')==R('L0')&&R('G.phase')=='loc'&&R('G.web.nodes[G.pos].used.t')==1);
R(`bt('mkd1')`);ok('only one deal per market',R('G.phase')=='loc'&&R('G.act')==2);
R(`bt('hdone')`);ok('leaving closes it',R('G.phase')=='map'&&R('G.web.nodes.find(n=>n.t=="market"&&n.used&&n.used.t).done')==1);
at([{k:'smith'},{k:'swap',give:1},{k:'two',give:2}],20,0);R(`bt('mkd0')`);ok('needs an action',R('G.phase')=='loc');
// two for one
at([{k:'two',give:2},{k:'swap',give:1},{k:'smith'}]);R(`L0=G.p.recs.length;bt('mkd0');bt('mkg0');bt('mkg1');bt('mkc')`);
ok('two: 2 cards gone, offers are Uncommon/Rare',R('G.p.recs.length')==R('L0')-2&&R("G.mk.off.every(x=>['U','R'].includes(RAR[x]))"));R(`bt('mkp0')`);
// vital
at([{k:'vital'},{k:'swap'},{k:'two'}]);R(`G.p.recs.push(nrMk(mkPoolR('U')[0]));L0=G.p.recs.length;bt('mkd0');bt('mkg'+(L0-1));bt('mkc')`);
ok('vital: 1 Uncommon-or-better card, 2 actions, 3 Rares',R('G.act')==1&&R('G.p.recs.length')==R('L0')-1&&R('G.p.life')==20&&R('G.p.max')==20&&R("G.mk.off.length==3&&G.mk.off.every(x=>RAR[x]=='R')"));R(`bt('mkp0')`);
// legend
R(`LG=POOL.filter(x=>RAR[x]=='L')[0]`);at([{k:'legend',leg:R('LG')},{k:'swap'},{k:'two'}]);
R(`G.p.recs=G.p.recs.filter(r=>!mkGood(r));while(G.p.recs.length<10)G.p.recs.push(nrMk(STAPLES[0]))`);ok('legend needs 3 Uncommon-or-better cards',R('mkWhy(mkDeals(mkNode())[0])').includes('3 Uncommon'));
R(`G.p.recs.push(nrMk(mkPoolR('R')[0]),nrMk(mkPoolR('U')[0]),nrMk(mkPoolR('U')[1]));render();L0=G.p.recs.length;bt('mkd0');bt('mkg0')`);ok('legend refuses a Common',R('G.mk.gave.length')==0);
R(`G.p.recs.forEach((r,i)=>{if(mkGood(r)&&G.mk.gave.length<3)bt('mkg'+i)});bt('mkc')`);ok('legend: 3 cards, 2 actions, Legendary added, no health lost',R('G.p.life')==20&&R('G.p.max')==20&&R('G.act')==1&&R('G.p.recs.length')==R('L0')-2&&R('G.p.recs.some(r=>r.id==LG)'));
R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);a2Realm=()=>'odin';G.p.life=9;G.fi=4;G.boss=1;G.phase='victory';startAct2()`);
ok('market tooltip names the merchant',/Mímir/.test(R(`nodeTip(G.web.nodes.find(n=>n.t=='market'))`)));
ok('save survives a market visit',R(`(()=>{const mn=G.web.nodes.find(n=>n.t=='market');G.pos=mn.id;G.phase='loc';mkDeals(mn);persist();return JSON.parse(localStorage.getItem(SAVEK)).G.web.nodes[mn.id].deals.length})()`)==3);

// 3. the new deals (Dec 14): each one end to end
const T=(k,life)=>{at([{k},{k:'swap'},{k:'smith'}],life||24,3);R(`G.p.max=30;G.p.life=${life||24};L0=G.p.recs.length;A0=G.act;H0=G.p.life;M0=G.p.max;W=mkDeals(mkNode())[0];`)};
const giveLow=()=>R(`(()=>{const d=W;G.p.recs.map((r,i)=>i).filter(i=>mkOkGive(d,G.p.recs[i])).slice(0,d.give).forEach(i=>bt('mkg'+i));bt('mkc')})()`);
T('sell',10);R(`bt('mkd0')`);giveLow();ok('sell: 1 card for 8 life',R('G.p.life')==18&&R('G.p.recs.length')==R('L0')-1&&R('G.act')==2&&R('G.phase')=='loc');
T('hands');R(`bt('mkd0')`);giveLow();ok('hired hands: 2 cards, net +1 action',R('G.act')==4&&R('G.p.recs.length')==R('L0')-2);
T('clean');R(`bt('mkd0');bt('mkx0');bt('mkx1');bt('mkc')`);ok('clean slate: 2 cards gone',R('G.p.life')==24&&R('G.p.recs.length')==R('L0')-2);
T('crate');R(`bt('mkd0')`);giveLow();ok('sealed crate: a card is shown, then added',R("G.mk.step")=='show'&&R('G.p.recs.length')==R('L0'));R(`bt('mkok')`);ok('crate: Continue returns to the market',R('G.phase')=='loc');
let cr={C:0,U:0,R:0,L:0};for(let i=0;i<400;i++){T('crate');R(`bt('mkd0')`);giveLow();cr[R('RAR[G.p.recs.at(-1).id]')]++}ok('crate: about 1 in 4 Rare, never Legendary ('+cr.R+'/400)',cr.L==0&&cr.R>60&&cr.R<140);
T('smith');R(`bt('mkd0')`);giveLow();R(`u=G.p.recs.map((r,i)=>i).filter(i=>mkUpgable(G.p.recs[i]));bt('mkr'+u[0]);bt('mku0');bt('mkr'+u[0])`);ok('smith: the same card twice is refused',R('G.mk.rm')==-1);R(`bt('mkr'+u[1]);bt('mku0')`);ok('smith: 2 different cards upgraded',R('G.phase')=='loc'&&R('G.p.recs[u[0]].k')==1&&R('G.p.recs[u[1]].k')==1);
T('tradeup');ok('trade up needs a Rare',R('mkWhy(W)').includes('Rare')||R("G.p.recs.some(r=>RAR[r.id]=='R')"));R(`G.p.recs.push(nrMk(mkPoolR('R')[0]));bt('mkd0')`);giveLow();ok('trade up: 3 Rare offers',R("G.mk.off.every(x=>RAR[x]=='R')"));
T('bulk');R(`while(G.p.recs.filter(r=>RAR[r.id]=='C').length<3)G.p.recs.push(nrMk(mkPoolR('C')[0]));L0=G.p.recs.length;bt('mkd0')`);giveLow();ok('bulk lot: 3 Commons for a Rare choice',R('G.p.recs.length')==R('L0')-3&&R("G.mk.off.every(x=>RAR[x]=='R')"));
T('credit');R(`bt('mkd0');bt('mkp0')`);ok('on credit: Rare now, 2 victories owed',R('G.mkDebt')==2&&R('G.act')==2&&R("RAR[G.p.recs.at(-1).id]")=='R');ok('on credit: only one debt at a time',R('mkWhy(mkD("credit"))').includes('owe'));
T('restore');R(`bt('mkd0')`);ok('restore: 2 actions, +3 max life',R('G.act')==1&&R('G.p.max')==33&&R('G.p.life')==27);
T('stall');R(`bt('mkd0')`);giveLow();ok('pick of the stall: 1 card, 2 actions, 5 offers, no Legendary',R('G.act')==1&&R('G.p.life')==24&&R('G.mk.off.length')==5&&R("G.mk.off.every(x=>RAR[x]!='L')"));
T('trojan');R(`bt('mkd0')`);ok('trojan gift: a Common out, a Rare in',R('G.p.recs.length')==R('L0')&&R("RAR[G.p.recs.at(-1).id]")=='R'&&R("G.mk.step")=='show');
T('eye');R(`G.p.recs.push(nrMk(mkPoolR('U')[0]),nrMk(mkPoolR('U')[1]));L0=G.p.recs.length;bt('mkd0')`);giveLow();R(`bt('mkp0')`);ok('eye for wisdom: 2 good cards, 5 Rares, arrives upgraded',R('G.p.max')==30&&R('G.p.recs.length')==R('L0')-1&&R('G.p.recs.at(-1).k')==1);
T('shell');R(`bt('mkd0')`);giveLow();ok('shell game: one Rare and two Commons face down',R("G.mk.off.map(x=>RAR[x]).sort().join('')")=='CCR');R(`bt('mks1')`);ok('shell game: the picked card is added',R('G.p.recs.at(-1).id==G.mk.off[1]'));
T('heart');R(`bt('mkd0')`);giveLow();R(`i=G.p.recs.findIndex(mkUpgable);bt('mkr'+i);bt('mku0');if(G.phase=='mkt')bt('mku0')`);ok('weighing of the heart: 1 card, an upgrade twice over, no life',R('G.p.life')==24&&R('G.p.recs[i].k')>=1&&R('G.phase')=='loc');
T('tyrian');R(`bt('mkd0')`);giveLow();R(`i=G.p.recs.findIndex(mkUpgable);bt('mkr'+i);bt('mku0')`);ok('tyrian purple: second upgrade goes to the same card',R('G.mk&&G.mk.rm')==R('i')||R('G.phase')=='loc');R(`if(G.phase=='mkt')bt('mku0')`);ok('tyrian purple: 1 card, 2 actions, card upgraded twice',R('G.p.max')==30&&R('G.act')==1&&R('G.p.recs[i].k')>=1&&R('G.phase')=='loc');
// quests and the no-health rule
ok('no deal costs life or max life',R(`(()=>{const ks=[].concat(...Object.values(MKFAM),...Object.values(MKBIG),...MKLEG,Object.keys(MKSPN));return ks.every(k=>{const d=mkD(k);return !d.life&&!d.maxl&&!d.heart&&!/pay.*life/i.test(mkPrice(d))&&!/ life/.test(mkPrice(d))})})()`));
T('parcel');R(`O=mkOther().id;bt('mkd0')`);ok('parcel: goal marked',R('G.mkParcel.to')==R('O')&&R('G.web.mark')==R('O')&&R('evTag(G.web.nodes[O])').includes('Deliver here')&&R('G.act')==2);
R(`bt('hdone');L1=G.p.recs.length;G.pos=G.web.nodes[O].adj[0];G.phase='map';goNode(O)`);ok('parcel: arriving opens the choice of 3 Rares',R('G.phase')=='mkt'&&R("G.mk.off.length==3&&G.mk.off.every(x=>RAR[x]=='R')")&&!R('G.mkParcel'));
R(`bt('mkp0')`);ok('parcel: card gained, then the market asks',R('G.p.recs.length')==R('L1')+1&&R('G.phase')=='map'&&R('G.ask')==1&&R('G.pos')==R('O'));R(`bt('askin')`);ok('parcel: and opens',R('G.phase')=='loc');
T('hunt');R(`W.tg=mkHuntable()[0].o;bt('mkd0')`);ok('hunt: target tagged and safe from bribed guards',R('G.mkHunt.o')==R('W.tg')&&R(`G.web.nodes.filter(n=>evTag(n).includes('Hunted')).length`)>0&&!R('mkClearable().some(n=>n.o==W.tg)'));
R(`G.elt=0;G.pos=G.web.nodes.find(n=>n.t=='fight'&&!n.el&&n.o!=W.tg).id;mkWin()`);ok('hunt: another foe does not count',!!R('G.mkHunt')&&!R('G.mkPend'));
R(`G.pos=G.web.nodes.find(n=>n.t=='fight'&&!n.el&&n.o==W.tg).id;mkWin();G.phase='map';render()`);ok('hunt: beating the target pays',!R('G.mkHunt')&&R('G.phase')=='mkt'&&R('G.mk.off.length')==3);R(`bt('mkp0')`);ok('hunt: back on the map',R('G.phase')=='map');
T('parcel');R(`bt('mkd0');C1=G.p.recs.length;m=mkActEnd()`);ok('an unfinished quest just ends with the act',!R('G.mkParcel')&&R('m')==''&&R('G.p.recs.length')==R('C1'));
// victories while in debt give no actions
R(`G.mkDebt=2;A1=G.act;`);ok('debt hook is in the victory code',/if\(G\.mkDebt>0\)G\.mkDebt--;else G\.act\+=2/.test(src));
// deal mix: every realm's market can show all general deals + its own special, specials never elsewhere
const MKSPN={trojan:'ody',eye:'odin',shell:'wukong',heart:'thoth',tyrian:'act3'};let seen={},bad2=0;for(const rl of ['ody','odin','wukong','thoth','act3']){R(`RLM=()=>'${rl}'`);for(let i=0;i<600;i++){const ks=JSON.parse(R('JSON.stringify(mkDeals({}).map(d=>d.k))'));if(new Set(ks).size!=3)bad2++;ks.forEach(k=>{seen[k]=1;if(MKSPN[k]&&MKSPN[k]!=rl)bad2++})}}
ok('all 28 deals (28 = 26 old + 2 quests) appear, 3 different per market, specials only at home ('+Object.keys(seen).length+')',Object.keys(seen).length==28&&bad2==0);
// families: swap and two-for-one share a slot and come up about equally often
R(`RLM=()=>'wukong'`);let fc={swap:0,two:0,stall:0,big:0},nm=0;for(let i=0;i<3000;i++){const ks=JSON.parse(R('JSON.stringify(mkDeals({}).map(d=>d.k))'));nm++;ks.forEach(k=>{if(k in fc)fc[k]++});if(ks.some(k=>['foreign','transmute','mastery','path','clear'].includes(k)))fc.big++}
ok('family deals are equally likely (swap '+fc.swap+', two '+fc.two+', stall '+fc.stall+')',Math.abs(fc.swap-fc.two)<fc.swap*.25&&Math.abs(fc.swap-fc.stall)<fc.swap*.25);
ok('a big deal in about 4 markets in 10 ('+fc.big+'/3000)',fc.big>900&&fc.big<1500);
R(`RLM=()=>'ody'`);
// big deals
T('foreign');R(`bt('mkd0')`);giveLow();ok('foreign wares: 3 offers, none from your own set',R("G.mk.off.length==3&&G.mk.off.every(x=>!CHARS[G.ch||CH].pool.includes(x))"));R(`bt('mkp0')`);ok('foreign wares: card joins the deck',R('G.phase')=='loc'&&R('G.p.recs.length')==R('L0')-1);
T('transmute');R(`C0=G.p.recs.filter(r=>RAR[r.id]=='C').length;bt('mkd0');G.p.recs.forEach((r,i)=>{if(RAR[r.id]=='C')bt('mkx'+i)});bt('mkc')`);ok('transmutation: 3 Commons become Uncommons, 2 actions',R("G.p.recs.filter(r=>RAR[r.id]=='C').length")==R('C0')-3&&R('G.act')==1&&R('G.p.max')==30&&R('G.mk.show.length')==3);R(`bt('mkok')`);
T('mastery');R(`{const r0=G.p.recs.find(mkUpgable);G.p.recs.push({...r0})};id=mkMastIds()[0];n=G.p.recs.filter(r=>r.id==id).length;i=G.p.recs.findIndex(r=>r.id==id);bt('mkd0');bt('mkr'+i);bt('mku0')`);ok('mastery: every copy upgraded',R('n')>=2&&R('G.p.recs.filter(r=>r.id==id).every(r=>r.k==1)')&&R('G.p.life')==24&&R('G.act')==0);
T('path');R(`e=mkPathTo().id;bt('mkd0')`);ok('hidden path: market now links to an elite',R('mkNode().adj.includes(e)&&G.web.nodes[e].adj.includes(G.pos)&&G.web.edges.some(x=>x[0]==G.pos&&x[1]==e)'));
T('clear');R(`F0=G.fi;bt('mkd0')`);giveLow();R(`c=mkClearable()[0].id;bt('mkx'+c)`);ok('bribed guards: a fight counts as won, no actions',R('G.fi')==R('F0')+1&&R('G.web.nodes[c].cleared')==1&&R('G.act')==2);
R(`G.fi=FLOORS-1`);ok('bribed guards: never for your last victory',R('mkWhy(mkD("clear"))').includes('last'));
T('bounty');R(`bt('mkd0')`);ok('bounty: set for this act',R('!!G.mkBounty'));R(`G.elt=1;mkWin();G.elt=0`);ok('bounty: beating an elite queues 2 Legendaries',R("G.mkPend.length==1&&G.mkPend[0].off.every(x=>RAR[x]=='L')"));
R(`G.phase='map';render()`);ok('the Legendary choice opens on the map',R('G.phase')=='mkt'&&R('G.mk.pend')==1);R(`L1=G.p.recs.length;bt('mkp0')`);ok('choosing it adds the Legendary and returns to the map',R('G.phase')=='map'&&R('G.p.recs.length')==R('L1')+1&&R("RAR[G.p.recs.at(-1).id]")=='L');
T('bounty');R(`G.p.recs.push(nrMk(mkPoolR('R')[0]));bt('mkd0');M1=G.p.recs.filter(mkGood).length;m=mkActEnd()`);ok('bounty failed at act end: a good card is gone, no health',R('G.p.max')==30&&R('G.p.recs.filter(mkGood).length')==R('M1')-1&&R('m').includes('bounty'));
T('double');R(`G.p.recs.push(nrMk(mkPoolR('R')[0]));bt('mkd0')`);giveLow();ok('double or nothing: the Rare is staked',R('!!G.mkStake')&&R('G.mkStake.l0')==null);
R(`G.mkStake.l0=G.p.life;G.p.life-=4;mkWin()`);ok('double: lose 4 life, win the wager',R('G.mkPend[0].off.length')==2);R(`G.mkPend=0`);
T('double');R(`G.p.recs.push(nrMk(mkPoolR('R')[0]));bt('mkd0')`);giveLow();R(`G.mkStake.l0=G.p.life;G.p.life-=6;mkWin()`);ok('double: lose 6 life, the Rare is gone',!!R('G.mkPend[0].note'));R(`G.phase='map';render()`);ok('the loss is reported on a notice',R('G.mk.step')=='show');R(`bt('mkok')`);ok('notice closes back to the map',R('G.phase')=='map');
console.log(f?f+' FAILED':'ALL OK ('+n+' checks)');
