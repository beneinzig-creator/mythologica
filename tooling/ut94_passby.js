const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};

R(`if(typeof FTF!='undefined')FTF='p'`);/* the player always goes first here: fights are ended at once, before an opening enemy turn could play */
// a stop that is not a fight asks first: stop here, or pass by and come back later (patch_passby)
const fresh=h=>R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.web.nodes.forEach(n=>{delete n.ch})`);
const put=(t,o='')=>R(`{const n=G.web.nodes.find(n=>n.t!='fight'&&n.t!='start');n.t='${t}';n.used={};n.done=0;for(const k in n)if(!['id','t','x','y','adj','used','done','cleared'].includes(k))delete n[k];G.act=3;${o}G.evs=0;G.ask=0;G.pos=n.adj[0];G.phase='map';NI=n.id;ND=n;goNode(n.id)}`);
const hid=()=>R(`(()=>{let h='';const g=document.getElementById;document.getElementById=()=>({insertAdjacentHTML:(p,x)=>{h+=x},querySelector:()=>null,querySelectorAll:()=>[]});try{render()}catch(e){h='ERR '+e}document.getElementById=g;return h})()`);
for(const h of ['ody','odin','wukong','thoth']){fresh(h);
 for(const t of ['camp','craft','altar','market',...R('Object.keys(EV)')]){put(t);ok(h+' '+t+': asks before you go in',R(`G.phase=='map'&&G.ask==1&&G.pos==NI`));
  const x=hid();ok(h+' '+t+': the question names the place and has both answers',/data-b="askin"/.test(x)&&/data-b="askby"/.test(x)&&/<b>[^<]+<\/b>/.test(x)&&!/undefined/.test(x));
  ok(h+' '+t+': says when it closes for good',/closes when you leave/.test(x)==['camp','craft','altar','market'].includes(t));
  R(`A0=G.act;L0=G.p.life;N0=G.p.recs.length;U0=JSON.stringify(ND.used);bt('askby')`);ok(h+' '+t+': passing changes nothing',R(`G.phase=='map'&&!G.ask&&!ND.done&&G.act==A0&&G.p.life==L0&&G.p.recs.length==N0&&JSON.stringify(ND.used)==U0`));
  R(`goNode(NI)`);ok(h+' '+t+': pressing the place you stand at asks again',R('G.ask==1'));R(`bt('askin')`);ok(h+' '+t+': stopping opens it',R(`G.phase=='loc'&&!G.ask`))}
 put('camp');R(`bt('askby');G.web.nodes[ND.adj[0]].t='camp';G.web.nodes[ND.adj[0]].done=1;goNode(ND.adj[0])`);ok(h+': a used-up place does not ask',R(`G.phase=='map'&&!G.ask&&G.pos==ND.adj[0]`));
 R(`goNode(NI)`);ok(h+': coming back later asks again',R('G.ask==1&&G.pos==NI'));R(`goNode(ND.adj[0])`);ok(h+': walking on is passing',R(`!G.ask&&G.pos==ND.adj[0]&&!ND.done`));
 R(`goNode(NI);bt('askin');bt('hdone')`);ok(h+': the campfire closes after you leave it',R(`ND.done==1&&G.phase=='map'&&!G.ask`));R(`goNode(NI)`);ok(h+': and then no longer asks',R('!G.ask'));
 for(const el of [0,1]){fresh(h);R(`{const n=G.web.nodes.find(n=>n.t=='fight'&&!n.cleared&&!!n.el==${!!el});G.pos=n.adj[0];G.phase='map';goNode(n.id)}`);ok(h+(el?': an elite':': a fight')+' starts without asking',R(`!G.ask&&G.phase!='map'&&G.phase!='loc'`))}
 // a small chest at the same stop opens first, the question comes after it
 R(`G.web.nodes=G.web.nodes.filter(n=>n.t!='chest');do{G.web=genWeb()}while(!G.web.nodes.some(n=>n.t=='chest'));G.phase='map';G.evs=0;G.ask=0;ND=G.web.nodes.find(n=>n.t=='chest');NI=ND.id;G.pos=ND.adj[0];goNode(NI)`);ok(h+': a small chest opens at once, without asking',R(`G.phase=='evt'&&G.evs.k=='chest'&&!G.ask`));R(`bt(G.evs.tk?'evb':'evk');goNode(NI)`);ok(h+': and never asks afterwards',R(`G.phase=='map'&&!G.ask`));}
console.log(f?f+' FAILED':'ALL OK '+n);process.exit(f?1:0);
