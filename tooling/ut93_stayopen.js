const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};

R(`if(typeof FTF!='undefined')FTF='p'`);/* the player always goes first here: fights are ended at once, before an opening enemy turn could play */
// the fights left over stay on the map after the fourth victory (patch_stayopen)
const start=(h,act)=>R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);${act>1?'startAct2();':''}${act>2?'startAct3();':''}G.web.nodes.forEach(n=>{delete n.ch});/* no small chests: one can open after a win, before the map */`);
const next=el=>R(`G.web.nodes.findIndex(n=>n.t=='fight'&&!n.cleared&&${el?'n.el':'!n.el'})`);
const go=i=>R(`{const n=G.web.nodes[${i}];if(!n.adj.includes(G.pos)){G.pos=n.adj[0]}G.phase='map';goNode(${i})}`);
const win=()=>R(`startReward();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0)`);
const st=()=>JSON.parse(R(`JSON.stringify([G.e.life,G.e.max])`));
for(const h of ['ody','odin','wukong','thoth'])for(const act of [1,2,3]){const t=h+' act '+act+': ';start(h,act);let bad=0;
 for(let i=0;i<4;i++){go(next());if(R('G.phase')=='map')bad++;win()}
 ok(t+'four fights won',!bad&&R('G.fi')==4&&R('G.phase')=='map');
 const left=R(`G.web.nodes.filter(n=>n.t=='fight'&&!n.cleared).length`);ok(t+'fights are left on the map ('+left+')',left>2&&!R(`G.web.nodes.some(n=>n.closed)`));
 R('render()');ok(t+'the altar is open',R(`nodeTip(G.web.nodes[0])`).includes('One True God'));
 // same foe, fourth fight and fifth: equally strong
 const k=next(),a0=R('G.act');go(k);const five=st();ok(t+'a fifth fight starts',R('G.phase')!='map'&&R('!!G.e'));R(`G.rt[3]=G.rt[4];G.fi=3;G.phase='map';fight()`);const four=st();ok(t+'as strong as the fourth '+four+' / '+five,four.join()==five.join());
 R('G.fi=4');win();ok(t+'it pays 2 action points',R('G.act')==a0+2&&R('G.fi')==5&&R('vicN()')=='4/4 (+1 extra)');
 const e=next(1);if(e>=0){const a1=R('G.act'),c=R('G.p.recs.length');go(e);win();ok(t+'an extra elite pays 3 and a card',R('G.act')==a1+3&&R('G.p.recs.length')==c+1)}else ok(t+'an elite is left',false);
 let g=0;while(next()>=0&&g++<20){go(next());win()}while(next(1)>=0&&g++<20){go(next(1));win()}ok(t+'every fight can be fought',next()<0&&next(1)<0&&g<20);
 R(`G.pos=0;G.phase='map';goNode(0)`);ok(t+'then the altar',R('G.phase')=='otg');R(`bt('otgn')`);ok(t+'and back to the map',R('G.phase')=='map');R('otgOffer();bossPick(G.bs[0])');ok(t+'the guardian fight starts',R('G.boss')==1)}
start('ody',1);R(`G.fi=4;G.gift=1;G.web.nodes.forEach(n=>{if(n.t=='fight'&&!n.cleared){n.cleared=1;n.neutral=1;n.closed=1}});render()`);ok('an old save gets its closed fights back',R(`G.web.nodes.filter(n=>n.t=='fight'&&!n.cleared&&!n.closed&&!n.neutral).length`)==8);
R(`G.fi=6`);ok('names',R('fgtN(7)')=='Extra fight 3'&&R('fgtN(4)')=='Fight 4 of 4');
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
