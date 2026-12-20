// Dumps card + opponent metadata from a built game file to JSON (read-only).
const vm=require('vm'),fs=require('fs'),path=require('path');
let src=fs.readFileSync(process.argv[2],'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}}});
vm.runInContext(src,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','..','bot.js'),'utf8'),ctx);
const R=e=>vm.runInContext(e,ctx);
const out=R(`(()=>{const txt=id=>{try{return (typeof ETX!=='undefined'&&ETX[id])||D[id][6]||''}catch(e){return D[id][6]||''}};
const card=id=>({id,n:D[id][0],c:D[id][1],ty:D[id][2],a:D[id][3],h:D[id][4],kw:D[id][5],t:D[id][6],r:(typeof RAR!=='undefined'?RAR[id]:''),g:(TAG[id]||''),rate:RATE[id]});
const H={};for(const k in CHARS){const c=CHARS[k];H[k]={staples:c.staples.map(card),pool:c.pool.map(card),en:c.en.map(e=>({n:e.n,l:e.l,d:e.d})),bo:c.bo}}
const deck=f=>({n:f.n,l:f.l,d:(f.d||[]).map(x=>Array.isArray(x)?x:[x]),trump:f.trump||f.mt||'',sc:f.sc});
return JSON.stringify({H,EL:ELITES.map(deck),BO:BOSS.map(deck),A3:{en:A3.en.map(deck),el:A3.el,bo:A3.bo,fin:A3.fin},SCL:typeof SCL!=='undefined'?SCL:null,A3BS:typeof A3BS!=='undefined'?A3BS:null})})()`);
fs.writeFileSync(process.argv[3],out);
