// ut102_upcap: a card can hold 3 upgrades (patch_upcap)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
const start=h=>R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=20;G.act=9;G.mk=0;G.evs=0`);
const J=e=>JSON.parse(R(`JSON.stringify(${e})`));
R(`var spot=(t,u)=>{const nd=G.web.nodes.find(n=>n.t==t)||G.web.nodes.find(n=>n.t!='fight'&&n.t!='start');nd.t=t;nd.used={};nd.done=0;G.pos=nd.id;G.phase='loc';render();return nd};var up=(id,k)=>({...nrMk(id),k});var click=(sel,ds)=>document.onclick({target:{closest:q=>q=='['+sel+']'?{dataset:ds}:null}});var html=()=>document.getElementById('app').innerHTML`);
R(`{const mkA=()=>({innerHTML:'',classList:{add(){},remove(){},toggle(){},contains:()=>false},style:{setProperty(){}},querySelectorAll:()=>[],querySelector:()=>null}),M={};document.getElementById=i=>M[i]||(M[i]=mkA())}`);
for(const h of ['ody','odin','wukong','thoth']){start(h);
 // every pool card, whatever it is offered, stops at 3
 const r=J(`(()=>{let over=0,three=0,n=0;for(const id of POOL){if(RAR[id]=='L'&&!isC(mk(id)))continue;n++;const r=nrMk(id);for(let i=0;i<30;i++){const o=kOpts(mk(id,r))[0];if(o==null)break;KO[o][1](r);r.k++}if(r.k>3)over++;if(r.k==3)three++}return {over,three,n}})()`);
 ok(h+': '+r.three+' of '+r.n+' cards reach 3, none goes past',r.over==0&&r.three>r.n*.9);
 // prestige
 R(`var C1=POOL.filter(x=>isC(mk(x))&&!EVO.has(x)&&RAR[x]!='L');var a=mk(C1[0],up(C1[0],3)),b=mk(C1[1],up(C1[1],2)),c=mk(C1[2],up(C1[2],5));G.p.recs.push(a.rec,b.rec,c.rec);var fn=G.web.nodes.find(n=>n.t=='fight'&&!n.el);G.phase='map';G.pos=fn.adj[0];goNode(fn.id);G.p.bf=[a,b,c];G.boss=0;G.e.life=0;chk()`);
 ok(h+': prestige: only the survivor with room is offered one',R(`G.phase=='kleos'&&G.kl.map(x=>x.o.length).join()`)=='0,2,0');
 R('render()');const H=R('html()');ok(h+': and the others say why',H.split('Fully upgraded').length==3);
 R(`click('data-k',{k:'1:0'})`);ok(h+': the choice brings it to 3',R('b.rec.k')==3&&R('a.rec.k')==3&&R('c.rec.k')==5);
 R(`bt('next')`);ok(h+': the journey goes on',R('G.phase')!='kleos')}
start('ody');R(`var cu=POOL.filter(x=>['C','U'].includes(RAR[x])&&!EVO.has(x));var X=cu[0],Y=cu[1];`);
const deck=l=>R(`G.p.recs=${l};G.p.life=20;G.p.max=40;G.act=9;G.mk=0;G.evs=0;G.hubMsg=''`);
// altar
deck(`[up(X,3),up(Y,2),...cu.slice(2,9).map(x=>nrMk(x))]`);R(`spot('altar');bt('hupg');click('data-rm',{rm:'0'})`);
ok('altar: a full card is refused, and says why',R('G.rm')==-1&&R('G.hubMsg')=='This card already has 3 upgrades, the most it can have.'&&R('html()').includes('the most it can have'));
R(`click('data-rm',{rm:'1'});bt('upg0')`);ok('altar: from 2 to 3',R('G.p.recs[1].k')==3&&R('G.act')==8);
// market
const deal=k=>R(`{const nd=spot('market');nd.deals=[mkD('${k}')];nd.deals[0].give=0;G.phase='loc'}`),why=()=>R(`mkWhy(mkDeals(mkNode())[0])`);
deck(`cu.slice(0,8).map(x=>up(x,3))`);deal('smith');ok('market: nothing to upgrade, said before you pay',why()=='No card here can be upgraded.');
deck(`cu.slice(0,8).map(x=>up(x,2))`);deal('heart');ok('market: two upgrades on one card need room for both',why()=='You need a card with room for 2 upgrades.');
deck(`[up(X,2),up(Y,1),...cu.slice(2,9).map(x=>up(x,3))]`);deal('heart');R(`bt('mkd0');if(G.mk.step=='give')mkReward(G.mk.dd||mkDeals(mkNode())[0]);bt('mkr0')`);const m0=R('G.mk.rm');R(`bt('mkr1');bt('mku0');bt('mku0')`);ok('  a card with 2 is refused, a card with 1 gets both',m0==-1&&R('G.p.recs[1].k')==3&&R('G.p.recs[0].k')==2);
deck(`[up(X,3),up(X,2),up(X,0),...cu.slice(1,8).map(x=>up(x,3))]`);deal('mastery');R(`bt('mkd0');bt('mkr0');var mh=html();bt('mku0')`);ok('mastery: reaches the copies with room, whichever copy you click',R('G.p.recs.slice(0,3).map(r=>r.k).join()')=='3,3,1'&&R('mh').includes('2 of 3 copies'));
deck(`[up(X,3),up(X,2),...cu.slice(1,8).map(x=>up(x,3))]`);deal('mastery');ok('mastery: needs two copies with room',why()=='You need 2 copies of a card that can be upgraded.');
// the Occultist
deck(`[up(X,2),up(Y,1),...cu.slice(2,9).map(x=>nrMk(x))]`);R(`{const nd=spot('occult');nd.rit=['ink','burn','vein'];G.phase='loc'};bt('evsink');bt('evc0')`);const o0=R('G.evs.k');R(`bt('evc1');bt('evu0');bt('evu0')`);ok('Blood Ink: only a card with room for both',o0=='oc'&&R('G.p.recs[1].k')==3&&R('G.p.recs[0].k')==2);
let bad=0;for(let i=0;i<60;i++){deck(`[nrMk(mkRandOf('R')),up(X,2),up(Y,2),up(cu[2],2),up(cu[3],2)]`);R(`{const nd=spot('occult');nd.rit=['ink','burn','vein'];delete nd.bp;burnPlan(0);const j=nd.bp[0].L[0][0];G.p.recs[j].k=3;nd._j=j}`);if(!R(`burnPlan(0).length==3&&burnPlan(0).every(x=>x.r.k<3)`))bad++}ok('the Burning: a plan made earlier passes over a card that has filled up',bad==0);
// den, chest
deck(`[up(X,3),nrMk(Y)]`);ok('the Anvil: refuses a full card',!R(`denOk('anvil',G.p.recs[0])`)&&R(`denOk('anvil',G.p.recs[1])`)&&R(`upWhy(G.p.recs[0])`).startsWith('This card already has 3'));
deck(`cu.slice(0,8).map(x=>up(x,3))`);R(`spot('altar');chOpen('up')`);ok('chest: with a full deck it gives an action instead',R(`G.p.recs.every(r=>r.k==3)`)&&R('G.act')==10);
deck(`[up(X,2),...cu.slice(1,8).map(x=>up(x,3))]`);R(`spot('altar');chOpen('up')`);ok('chest: finds the one card with room',R('G.p.recs[0].k')==3&&R('G.p.recs.slice(1).every(r=>r.k==3)'));
// practice mode
R(`var SX=[sbxNew(X)];for(let i=0;i<8;i++){const o=sbxOpts(SX[0]);sbxUpgrade(SX,0,o.length?o[0]:0,99)}`);ok('practice mode: stops at 3',R('SX[0].k')==3);
// a copy keeps its count; an old card past 3 is left alone
deck(`[up(X,3),up(Y,6)]`);R(`G.p.recs.push({...G.p.recs[0]})`);ok('a copy of a full card is full',!R('upgOpts(G.p.recs[2]).length'));
ok('an old card past 3 keeps its upgrades and gets no more',R('G.p.recs[1].k')==6&&!R('upgOpts(G.p.recs[1]).length')&&R(`card(mk(Y,G.p.recs[1]),'v:0')`).includes('<u>6</u>'));
ok("the enemy's cards have no record",R(`kOpts(mk(C1[0])).length`)==2);
// "Costs 1 less": once, to 1 below the printed cost
for(const h of ['ody','odin','wukong','thoth']){start(h);const r=J(`(()=>{const bad=[],ones=[],off=[];for(const id of POOL){const b=D[id][1],r=nrMk(id);let got=0;for(let i=0;i<60;i++)if(kOpts(mk(id,r)).includes(2))got=1;if(b==0&&got)bad.push(id);if(b==0||EVO.has(id))continue;if(!got)off.push(id);const z=cost(mk(id,r));KO[2][1](r);r.k=1;if(cost(mk(id,r))!=Math.max(z-1,b-1))bad.push(id+cost(mk(id,r)));if(b==1)ones.push(cost(mk(id,r)));for(let i=0;i<40;i++)if(kOpts(mk(id,r)).includes(2)){bad.push(id+'again');break}r.c=2;if(cost(mk(id,r))<b-1)bad.push(id+'low')}return {bad,off,ones}})()`);
 ok(h+': every card that costs 1 or more can cost 1 less, once, never 2 less '+r.bad.join(),!r.bad.length&&!r.off.length);ok(h+': cards that cost 1 go to 0 ('+r.ones.length+')',r.ones.length>5&&r.ones.every(x=>x==0))}
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
