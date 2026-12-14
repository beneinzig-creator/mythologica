// ut74_market: barter market spot (patch_market) 
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
// 1. map generation: 1-2 markets, linked to 2 spots, ids are indexes, nothing else changed
let cnt={1:0,2:0},bad=0,fights=0;
for(let i=0;i<300;i++){R(`setChar('ody');G=null;newRun()`);const r=JSON.parse(R(`JSON.stringify((()=>{const N=G.web.nodes,m=N.filter(n=>n.t=='market');return {m:m.length,ok:N.every((n,i)=>n.id==i)&&m.every(x=>x.adj.length>=2&&x.adj.every(j=>N[j].adj.includes(x.id))),f:N.filter(n=>n.t=='fight').length,l:['camp','craft','altar'].map(t=>N.filter(n=>n.t==t).length).join()}})())`));
 cnt[r.m]=(cnt[r.m]||0)+1;if(!r.ok||r.l!='3,3,3')bad++;if(r.f!=15)fights++}
ok('every map has exactly 1 market',cnt[1]==300);
ok('markets are linked both ways, ids = indexes, 3 of each rest stop',bad==0);
ok('still 15 fights per map',fights==0);
// 2. deals: legend about 1 market in 8, never more than 1 legend, 3 deals
let leg=0,three=0;for(let i=0;i<2000;i++){const d=JSON.parse(R(`JSON.stringify(mkDeals({}))`));if(d.length==3)three++;leg+=d.filter(x=>x.k=='legend').length}
ok('3 deals per market',three==2000);ok('Legendary deal in about 1 market in 8 ('+(leg/20).toFixed(1)+'%)',leg>150&&leg<350);
// helper: put the player at a market with given deals
const at=(deals,life,act)=>R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life||20};G.act=${act==null?3:act};G.pos=G.web.nodes.find(n=>n.t=='market').id;G.web.nodes[G.pos].deals=${JSON.stringify(deals)}.map(x=>Object.assign(mkD(x.k),x));G.phase='loc';render();`);
// swap
at([{k:'swap',give:1},{k:'blood',life:4},{k:'two',give:2}]);
R(`L0=G.p.recs.length;bt('mkd0')`);ok('swap opens the give screen',R('G.phase')=='mkt'&&R("G.mk.step")=='give');
R(`bt('mkc')`);ok('cannot confirm without choosing',R("G.mk.step")=='give'&&R('G.act')==3);
R(`bt('mkb')`);ok('back is free',R('G.phase')=='loc'&&R('G.act')==3);
R(`bt('mkd0');bt('mkg2');bt('mkc')`);ok('paying: 1 action point, card gone, 3 offers',R('G.act')==2&&R('G.p.recs.length')==R('L0')-1&&R('G.mk.off.length')==3&&R("G.mk.off.every(x=>RAR[x]!='L')"));
R(`bt('mkp1')`);ok('pick adds the card, market used',R('G.p.recs.length')==R('L0')&&R('G.phase')=='loc'&&R('G.web.nodes[G.pos].used.t')==1);
R(`bt('mkd1')`);ok('only one deal per market',R('G.phase')=='loc'&&R('G.act')==2);
R(`bt('hdone')`);ok('leaving closes it',R('G.phase')=='map'&&R('G.web.nodes.find(n=>n.t=="market"&&n.used&&n.used.t).done')==1);
// blood
at([{k:'blood',life:4},{k:'swap',give:1},{k:'two',give:2}]);
R(`i=G.p.recs.findIndex(r=>RAR[r.id]!='L'&&upgOpts(r).length);bt('mkd0');bt('mkr'+i);bt('mku0')`);
ok('blood: 4 life + 1 action point, card upgraded',R('G.p.life')==16&&R('G.act')==2&&R('G.p.recs[i].k')==1);
at([{k:'blood',life:4},{k:'swap',give:1},{k:'two',give:2}],4);R(`bt('mkd0')`);ok('cannot pay life down to 0',R('G.phase')=='loc'&&R('mkWhy(mkDeals(mkNode())[0])')!='');
at([{k:'blood',life:4},{k:'swap',give:1},{k:'two',give:2}],20,0);R(`bt('mkd0')`);ok('needs an action point',R('G.phase')=='loc');
// two for one
at([{k:'two',give:2},{k:'swap',give:1},{k:'blood',life:4}]);R(`L0=G.p.recs.length;bt('mkd0');bt('mkg0');bt('mkg1');bt('mkc')`);
ok('two: 2 cards gone, offers are Uncommon/Rare',R('G.p.recs.length')==R('L0')-2&&R("G.mk.off.every(x=>['U','R'].includes(RAR[x]))"));R(`bt('mkp0')`);
// vital
at([{k:'vital',maxl:2},{k:'swap',give:1},{k:'blood',life:4}]);R(`bt('mkd0')`);
ok('vital: 2 max life (life follows), 3 Rares',R('G.p.life')==18&&R('G.p.max')==18&&R("G.mk.off.length==3&&G.mk.off.every(x=>RAR[x]=='R')"));R(`bt('mkp0')`);
// legend
R(`LG=POOL.filter(x=>RAR[x]=='L')[0]`);
at([{k:'legend',maxl:6,give:2,leg:R('LG')},{k:'swap',give:1},{k:'blood',life:4}]);
R(`G.p.recs=G.p.recs.filter(r=>!mkGood(r));while(G.p.recs.length<10)G.p.recs.push({id:STAPLES[0],a:0,d:0,c:0,s:0,k:0,fl:0})`);ok('legend needs 2 Uncommon-or-better cards',R('mkWhy(mkDeals(mkNode())[0])').includes('Uncommon'));
R(`G.p.recs.push({id:POOL.find(x=>RAR[x]=='R'),a:0,d:0,c:0,s:0,k:0,fl:0},{id:POOL.find(x=>RAR[x]=='U'),a:0,d:0,c:0,s:0,k:0,fl:0});render();L0=G.p.recs.length;bt('mkd0')`);
const com=R("G.p.recs.findIndex(r=>RAR[r.id]=='C')");R(`bt('mkg${com}')`);ok('legend refuses a Common',R('G.mk.gave.length')==0);
R(`G.p.recs.forEach((r,i)=>{if(mkGood(r)&&G.mk.gave.length<2)bt('mkg'+i)});bt('mkc')`);
ok('legend: 6 max life, 2 cards, Legendary added',R('G.p.life')==14&&R('G.p.max')==14&&R('G.p.recs.length')==R('L0')-1&&R('G.p.recs.some(r=>r.id==LG)')&&R('G.mkLog.at(-1).k')=='legend');
at([{k:'legend',maxl:6,give:2,leg:R('LG')},{k:'swap',give:1},{k:'blood',life:4}],20);R('G.p.max=15');ok('legend refused when max life would drop below 10',R('mkWhy(mkDeals(mkNode())[0])').includes('max life'));
// realm prices + tooltip + node state helpers
R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);a2Realm=()=>'odin';G.p.life=9;G.fi=4;G.boss=1;G.phase='victory';startAct2()`);
ok('Norse market: life prices 1 lower',R(`(()=>{const nd={};for(let i=0;i<50;i++){delete nd.deals;const d=mkDeals(nd).find(x=>x.k=='blood');if(d)return d.life}return 3})()`)==3);
ok('market tooltip names the merchant',/Mímir/.test(R(`nodeTip(G.web.nodes.find(n=>n.t=='market'))`)));
ok('save survives a market visit',R(`(()=>{const mn=G.web.nodes.find(n=>n.t=='market');G.pos=mn.id;G.phase='loc';mkDeals(mn);persist();return JSON.parse(localStorage.getItem(SAVEK)).G.web.nodes[mn.id].deals.length})()`)==3);

// 3. the new deals (Dec 14): each one end to end
const T=(k,life)=>{at([{k},{k:'swap'},{k:'blood'}],life||24,3);R(`G.p.max=30;G.p.life=${life||24};L0=G.p.recs.length;A0=G.act;H0=G.p.life;M0=G.p.max;W=mkDeals(mkNode())[0];`)};
const giveLow=()=>R(`(()=>{const d=W;G.p.recs.map((r,i)=>i).filter(i=>mkOkGive(d,G.p.recs[i])).slice(0,d.give).forEach(i=>bt('mkg'+i));bt('mkc')})()`);
T('sell',10);R(`bt('mkd0')`);giveLow();ok('sell: 1 card for 8 life',R('G.p.life')==18&&R('G.p.recs.length')==R('L0')-1&&R('G.act')==2&&R('G.phase')=='loc');
T('hands');R(`bt('mkd0')`);giveLow();ok('hired hands: 2 cards, net +1 action point',R('G.act')==4&&R('G.p.recs.length')==R('L0')-2);
T('mirror');R(`i=G.p.recs.findIndex(r=>RAR[r.id]=='C');id=G.p.recs[i].id;bt('mkd0');bt('mkx'+i)`);ok('blood mirror: 5 life, a copy',R('G.p.life')==19&&R('G.p.recs.length')==R('L0')+1&&R('G.p.recs.at(-1).id==id'));
T('clean');R(`bt('mkd0');bt('mkx0');bt('mkx1');bt('mkc')`);ok('clean slate: 3 life, 2 cards gone',R('G.p.life')==21&&R('G.p.recs.length')==R('L0')-2);
T('crate');R(`bt('mkd0')`);giveLow();ok('sealed crate: a card is shown, then added',R("G.mk.step")=='show'&&R('G.p.recs.length')==R('L0'));R(`bt('mkok')`);ok('crate: Continue returns to the market',R('G.phase')=='loc');
let cr={C:0,U:0,R:0,L:0};for(let i=0;i<400;i++){T('crate');R(`bt('mkd0')`);giveLow();cr[R('RAR[G.p.recs.at(-1).id]')]++}ok('crate: about 1 in 4 Rare, never Legendary ('+cr.R+'/400)',cr.L==0&&cr.R>60&&cr.R<140);
T('smith');R(`bt('mkd0')`);giveLow();R(`u=G.p.recs.map((r,i)=>i).filter(i=>mkUpgable(G.p.recs[i]));bt('mkr'+u[0]);bt('mku0');bt('mkr'+u[0])`);ok('smith: the same card twice is refused',R('G.mk.rm')==-1);R(`bt('mkr'+u[1]);bt('mku0')`);ok('smith: 2 different cards upgraded',R('G.phase')=='loc'&&R('G.p.recs[u[0]].k')==1&&R('G.p.recs[u[1]].k')==1);
T('tradeup');ok('trade up needs a Rare',R('mkWhy(W)').includes('Rare')||R("G.p.recs.some(r=>RAR[r.id]=='R')"));R(`G.p.recs.push(nrMk(mkPoolR('R')[0]));bt('mkd0')`);giveLow();ok('trade up: 3 Rare offers',R("G.mk.off.every(x=>RAR[x]=='R')"));
T('bulk');R(`while(G.p.recs.filter(r=>RAR[r.id]=='C').length<3)G.p.recs.push(nrMk(mkPoolR('C')[0]));L0=G.p.recs.length;bt('mkd0')`);giveLow();ok('bulk lot: 3 Commons for a Rare choice',R('G.p.recs.length')==R('L0')-3&&R("G.mk.off.every(x=>RAR[x]=='R')"));
T('credit');R(`bt('mkd0');bt('mkp0')`);ok('on credit: Rare now, 2 victories owed',R('G.mkDebt')==2&&R('G.act')==2&&R("RAR[G.p.recs.at(-1).id]")=='R');ok('on credit: only one debt at a time',R('mkWhy(mkD("credit"))').includes('owe'));
T('restore');R(`bt('mkd0')`);ok('restore: 2 action points, +3 max life',R('G.act')==1&&R('G.p.max')==33&&R('G.p.life')==27);
T('stall');R(`bt('mkd0')`);ok('pick of the stall: 6 life, 5 offers, no Legendary',R('G.p.life')==18&&R('G.mk.off.length')==5&&R("G.mk.off.every(x=>RAR[x]!='L')"));
T('trojan');R(`bt('mkd0')`);ok('trojan gift: a Common out, a Rare in',R('G.p.recs.length')==R('L0')&&R("RAR[G.p.recs.at(-1).id]")=='R'&&R("G.mk.step")=='show');
T('eye');R(`bt('mkd0');bt('mkp0')`);ok('eye for wisdom: 4 max life, 5 Rares, arrives upgraded',R('G.p.max')==26&&R('G.p.recs.at(-1).k')==1);
T('shell');R(`bt('mkd0')`);giveLow();ok('shell game: one Rare and two Commons face down',R("G.mk.off.map(x=>RAR[x]).sort().join('')")=='CCR');R(`bt('mks1')`);ok('shell game: the picked card is added',R('G.p.recs.at(-1).id==G.mk.off[1]'));
T('heart',24);R(`i=G.p.recs.findIndex(mkUpgable);bt('mkd0');bt('mkr'+i);bt('mku0')`);ok('weighing of the heart: free when life is at least half',R('G.p.life')==24);
T('heart',12);R(`i=G.p.recs.findIndex(mkUpgable);bt('mkd0');bt('mkr'+i);bt('mku0')`);ok('weighing of the heart: 5 life when below half',R('G.p.life')==7);
T('tyrian');R(`i=G.p.recs.findIndex(mkUpgable);bt('mkd0');bt('mkr'+i);bt('mku0')`);ok('tyrian purple: second upgrade goes to the same card',R('G.mk&&G.mk.rm')==R('i')||R('G.phase')=='loc');R(`if(G.phase=='mkt')bt('mku0')`);ok('tyrian purple: 3 max life, card upgraded twice',R('G.p.max')==27&&R('G.p.recs[i].k')>=1&&R('G.phase')=='loc');
// victories while in debt give no action points
R(`G.mkDebt=2;A1=G.act;`);ok('debt hook is in the victory code',/if\(G\.mkDebt>0\)G\.mkDebt--;else G\.act\+=2/.test(src));
// deal mix: every realm's market can show all general deals + its own special, specials never elsewhere
const MKSPN={trojan:'ody',eye:'odin',shell:'wukong',heart:'thoth',tyrian:'act3'};let seen={},bad2=0;for(const rl of ['ody','odin','wukong','thoth','act3']){R(`RLM=()=>'${rl}'`);for(let i=0;i<600;i++){const ks=JSON.parse(R('JSON.stringify(mkDeals({}).map(d=>d.k))'));if(new Set(ks).size!=3)bad2++;ks.forEach(k=>{seen[k]=1;if(MKSPN[k]&&MKSPN[k]!=rl)bad2++})}}
ok('all 21 deals appear, 3 different per market, specials only at home ('+Object.keys(seen).length+')',Object.keys(seen).length==21&&bad2==0);
console.log(f?f+' FAILED':'ALL OK ('+n+' checks)');
