// Dumps every opponent deck with card stats and rules text (read-only).
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}}});
vm.runInContext(src,ctx);
const o=vm.runInContext(`(()=>{const cd=id=>{const d=D[id]||[id];return [id,d[0],d[1],d[2],d[3],d[4],d[5],(typeof ETX!=='undefined'&&ETX[id])||d[6]]};
const dk=(f,kind,realm)=>({kind,realm,n:f.n,l:f.l,trump:f.trump||f.mt||'',trumpCard:(f.trump||f.mt)?cd(f.trump||f.mt):null,cards:(f.d||[]).map(x=>Array.isArray(x)?x[0]:x).reduce((m,id)=>{m[id]=(m[id]||0)+1;return m},{}),sc:f.sc});
const L=[];for(const k in CHARS){CHARS[k].en.forEach(f=>L.push(dk(f,'R',k)))}
ELITES.forEach((f,i)=>L.push(dk(f,'E',i<8?['ody','ody','odin','odin','wukong','wukong','thoth','thoth'][i]:'heaven')));
BOSS.forEach((f,i)=>L.push(dk(f,i<12?'B':i<15?'G':'F',i<12?['ody','odin','wukong','thoth'][i/3|0]:'heaven')));A3.en.forEach(f=>L.push(dk(f,'R','heaven')));
const C={};L.forEach(x=>{for(const id in x.cards)C[id]=cd(id);if(x.trump)C[x.trump]=cd(x.trump)});return JSON.stringify({L,C})})()`,ctx);
fs.writeFileSync(process.argv[3],o);
