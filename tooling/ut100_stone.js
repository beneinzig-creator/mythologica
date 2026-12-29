// ut100_stone: the Oracle's scrying stone (patch_stone, patch_events evStone)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
const at=(h='ody')=>R(`setChar('${h}');G=null;do{newRun()}while(!G.web.ev.includes('oracle'));for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);var ND=G.web.nodes.find(n=>n.t=='oracle');G.pos=ND.id;G.phase='loc';render()`);
const fg=(h='ody')=>R(`G.p.life=20;G.act=3;G.fi=1;G.rt[1]=0;G.phase='main';FTF='p';fight();if(G.phase=='enemy')startP();G.phase='main';G.e.life=30;G.p.mana=9;render()`);
for(const h of ['ody','odin','wukong','thoth']){at(h);ok(h+': no stone at the start of a journey',!R('G.scs'));R(`bt('evsstone')`);ok(h+': she gives the stone, and is used up',R('G.scs')==1&&R('ND.used.t')==1&&R('G.hubMsg').includes('scrying stone'));
 const a=R('G.act');R(`bt('evsask')`);ok(h+': stone or guardian, not both, and free',!R('ND.used.see')&&R('G.act')==a);
 fg(h);ok(h+': ready on your turn',R('scMay()'));
 R(`var T0=G.p.deck.at(-1).u,N0=G.p.deck.length,H0=G.p.hand.map(c=>c.u).join(),B0=G.p.deck[0].u,O0=G.p.deck.map(c=>c.u).join();bt('scry')`);
 ok(h+': shows the top card, and only that',R('G.tpw')=='stone'&&R('G.tpk.length==1&&G.tpk[0]==T0')&&R('evMapHtml()').includes('Put it on the bottom'));
 R(`bt('end');bt('tpk0');hd0('h:'+G.p.hand[0].u)`);ok(h+': nothing else can happen first',R('evAsks()')&&R('G.p.hand.map(c=>c.u).join()==H0')&&R(`G.phase=='main'`));
 R(`bt('sc0')`);ok(h+': left on top, nothing changes',R('G.p.deck.map(c=>c.u).join()==O0')&&!R('evAsks()')&&R('G.p.hand.map(c=>c.u).join()==H0'));
 R(`bt('scry')`);ok(h+': once each fight',!R('G.tpk')&&!R('scMay()'));
 fg(h);ok(h+': ready again in the next fight',R('scMay()'));
 R(`T0=G.p.deck.at(-1).u;var S0=G.p.deck.at(-2).u;N0=G.p.deck.length;bt('scry');bt('sc1')`);ok(h+': put on the bottom, the next card is on top',R('G.p.deck[0].u==T0&&G.p.deck.at(-1).u==S0&&G.p.deck.length==N0'));
 R(`draw(G.p,1)`);ok(h+': you draw the other card',R('G.p.hand.at(-1).u==S0'))}
ok('the hover on the map names all three gifts',R(`EVTIP.oracle.includes('scrying stone')&&EVTIP.oracle.includes('whole map')&&EVTIP.oracle.includes('guardian')`));
at();R(`bt('evsask');bt('evsstone')`);ok('guardian or stone, not both',!R('G.scs'));
at();R(`G.scs=1;bt('evsstone')`);ok('never given twice',!R('ND.used.t'));
at();fg();R(`bt('scry')`);ok('without the stone nothing happens',!R('G.tpk')&&!R('G.scu'));
at();R(`G.scs=1`);fg();R(`G.phase='enemy'`);ok("not on the opponent's turn",!R('scMay()'));R(`G.phase='main';G.p.deck=[]`);ok('not with an empty deck',!R('scMay()'));
fg();R(`G.p.deck.splice(1);bt('scry');bt('sc1')`);ok('a deck of one card is safe',R('G.p.deck.length')==1);
fg();R(`bt('scry');var Z=JSON.parse(JSON.stringify(G));G=Z;render()`);ok('a saved game still asks',R('evAsks()')&&R(`(bt('sc1'),!evAsks())`));
fg();R(`FX.bmap(G.p,G.e)`);ok('the Torn Map still works',R(`G.tpw=='map'&&!scMay()`)&&R(`(H0=G.p.hand.length,bt('tpk0'),G.p.hand.length==H0+1)`));
console.log(f?'FAILS '+f:'all '+n+' passed');process.exit(f?1:0);
