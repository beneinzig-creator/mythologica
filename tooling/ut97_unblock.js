// ut97_unblock: taking a block back (patch_unblock)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const app={innerHTML:'',insertAdjacentHTML(a,b){this.innerHTML+=b},querySelector:()=>null,querySelectorAll:()=>[]};
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:i=>i=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx),J=e=>JSON.parse(R(`JSON.stringify(${e})`));let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.elt=0;G.rt=[0,1,2,3,4,5];fight()`);
const set=()=>R(`G.p.bf=['hopl','ajax','hopl'].map(x=>{const c=mk(x);c.sick=0;return c});G.e.bf=['hopl','hopl'].map(x=>{const c=mk(x);c.f='';c.sick=0;return c});var[A,B,C3]=G.p.bf,[X,Y]=G.e.bf;G.mode=0;G.pend=0;G.hq=0;G.sel=[];G.cmb=launch(G.e,[X,Y],{});G.phase='blockP';G.blk=0;render()`);
const p=v=>R(`hd('p:'+${v}.u)`),e=v=>R(`hd('e:'+${v}.u)`),st=()=>R(`(()=>{const n=u=>u==A.u?'A':u==B.u?'B':u==C3.u?'C':'-',b=G.cmb.blk,x=G.cmb.bx||{};return [X,Y].map(a=>(b[a.u]?n(b[a.u]):'')+(x[a.u]?n(x[a.u]):'')).join('|')+' '+(G.blk?n(G.blk):'0')})()`);
const is=(m,w)=>{const g=st();ok(m+' ['+g+']',g==w)};
set();p('A');e('X');is('one blocker','A| 0');p('A');is('click it: it stops blocking and stays picked','| A');p('A');is('click again: put down','| 0');
p('A');e('X');p('B');e('X');is('double block','AB| 0');p('A');is('first one off: the second still blocks','B| A');p('A');p('B');is('second one off: nobody blocks','| B');p('B');is('all clear','| 0');
set();p('A');e('X');p('B');e('X');p('B');is('second one off first','A| B');p('A');is('then the first (picks that one instead)','| A');
set();p('A');e('X');p('B');e('X');p('A');e('Y');is('moving one to the other attacker still works','B|A 0');p('A');e('X');is('and back into the double block','BA| 0');
set();p('A');e('X');p('A');e('X');is('off and on again','A| 0');p('B');p('C3');is('picking another without blocking','A| C');
set();p('A');e('X');R(`A.tap=1`);p('A');is('a blocker tapped by something can still be taken off','| A');
set();p('A');e('X');p('B');e('X');p('A');p('B');p('B');R(`var L=G.p.life,PW=cmbPw=pwr(X)+pwr(Y);G.phase='dmgP';resolve()`);ok('taken-back blockers do not fight: both attackers get through',R(`G.p.life==L-PW&&!A.dmg&&!B.dmg`));
set();p('A');e('X');R(`G.phase='dmgP'`);p('A');is('once blocks are set they stay','A| 0');
console.log(f?'FAILED '+f:'ALL OK '+n);process.exit(f?1:0);
