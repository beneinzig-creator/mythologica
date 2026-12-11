// ut74_market: barter market spot (patch_market) + map cleanup helpers (patch_mapclean).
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
ok('every map has 1 or 2 markets ('+cnt[1]+' one, '+cnt[2]+' two)',cnt[1]+cnt[2]==300&&cnt[2]>40&&cnt[2]<170);
ok('markets are linked both ways, ids = indexes, 3 of each rest stop',bad==0);
ok('still 15 fights per map',fights==0);
// 2. deals: legend about 1 market in 8, never more than 1 legend, 3 deals
let leg=0,three=0;for(let i=0;i<2000;i++){const d=JSON.parse(R(`JSON.stringify(mkDeals({}))`));if(d.length==3)three++;leg+=d.filter(x=>x.k=='legend').length}
ok('3 deals per market',three==2000);ok('Legendary deal in about 1 market in 8 ('+(leg/20).toFixed(1)+'%)',leg>150&&leg<350);
// helper: put the player at a market with given deals
const at=(deals,life,act)=>R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life||20};G.act=${act==null?3:act};G.pos=G.web.nodes.find(n=>n.t=='market').id;G.web.nodes[G.pos].deals=${JSON.stringify(deals)};G.phase='loc';render();`);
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
at([{k:'vital',life:5,maxl:3},{k:'swap',give:1},{k:'blood',life:4}]);R(`bt('mkd0')`);
ok('vital: 5 life, 3 max life, 3 Rares',R('G.p.life')==15&&R('G.p.max')==17&&R("G.mk.off.length==3&&G.mk.off.every(x=>RAR[x]=='R')"));R(`bt('mkp0')`);
// legend
R(`LG=POOL.filter(x=>RAR[x]=='L')[0]`);
at([{k:'legend',life:8,maxl:8,give:2,leg:R('LG')},{k:'swap',give:1},{k:'blood',life:4}]);
R(`G.p.recs=G.p.recs.filter(r=>!mkGood(r));while(G.p.recs.length<10)G.p.recs.push({id:STAPLES[0],a:0,d:0,c:0,s:0,k:0,fl:0})`);ok('legend needs 2 Uncommon-or-better cards',R('mkWhy(mkDeals(mkNode())[0])').includes('Uncommon'));
R(`G.p.recs.push({id:POOL.find(x=>RAR[x]=='R'),a:0,d:0,c:0,s:0,k:0,fl:0},{id:POOL.find(x=>RAR[x]=='U'),a:0,d:0,c:0,s:0,k:0,fl:0});render();L0=G.p.recs.length;bt('mkd0')`);
const com=R("G.p.recs.findIndex(r=>RAR[r.id]=='C')");R(`bt('mkg${com}')`);ok('legend refuses a Common',R('G.mk.gave.length')==0);
R(`G.p.recs.forEach((r,i)=>{if(mkGood(r)&&G.mk.gave.length<2)bt('mkg'+i)});bt('mkc')`);
ok('legend: 8 life, 8 max life, 2 cards, Legendary added',R('G.p.life')==12&&R('G.p.max')==12&&R('G.p.recs.length')==R('L0')-1&&R('G.p.recs.some(r=>r.id==LG)')&&R('G.mkLog.at(-1).k')=='legend');
at([{k:'legend',life:8,maxl:8,give:2,leg:R('LG')},{k:'swap',give:1},{k:'blood',life:4}],20);R('G.p.max=15');ok('legend refused when max life would drop below 8',R('mkWhy(mkDeals(mkNode())[0])').includes('max life'));
// realm prices + tooltip + node state helpers
R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);a2Realm=()=>'odin';G.p.life=9;G.fi=4;G.boss=1;G.phase='victory';startAct2()`);
ok('Norse market: life prices 1 lower',R(`(()=>{const nd={};for(let i=0;i<50;i++){delete nd.deals;const d=mkDeals(nd).find(x=>x.k=='blood');if(d)return d.life}return 3})()`)==3);
ok('market tooltip names the merchant',/Mímir/.test(R(`mcTip(G.web.nodes.find(n=>n.t=='market'))`)));
ok('fight tooltip: name · Regular · Norse lands',/Regular · Norse lands/.test(R(`mcTip(G.web.nodes.find(n=>n.t=='fight'&&!n.el))`)));
ok('elite tooltip says Elite',/Elite ·/.test(R(`mcTip(G.web.nodes.find(n=>n.el))`)));
ok('from the start every spot is live',R(`mcState().live.every(x=>x)`));
ok('save survives a market visit',R(`(()=>{const mn=G.web.nodes.find(n=>n.t=='market');G.pos=mn.id;G.phase='loc';mkDeals(mn);persist();return JSON.parse(localStorage.getItem(SAVEK)).G.web.nodes[mn.id].deals.length})()`)==3);
console.log(f?f+' FAILED':'ALL OK ('+n+' checks)');
