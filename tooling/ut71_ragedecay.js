// ut71: Rage drops by 3 at the end of each of its owner's turns (Ben, 2026-12-07)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const ctx=vm.createContext({window:{},console:{log(){},warn(){}},setTimeout:()=>{},requestAnimationFrame:()=>{},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
R(`setChar('odin');newRun();for(let i=0;i<11;i++)pickDraft(0);G.fi=0;G.elt=0;G.boss=0;G.rt[0]=0;fight();G.phase='main';G.p.life=20;G.p.rl=20;G.p.prev=0;G.p.lost=0;G.p.rage=0`);
const rg=()=>R('rgSync(G.p);G.p.rage');
R('G.p.life-=5');ok('losing 5 life gives 5 Rage at once',rg()==5);
R('upkeep(G.p,G.e)');ok('your turn starts: Rage stays 5',rg()==5);
R('upkeep(G.e,G.p)');ok('your turn ends: Rage drops by 3, to 2',rg()==2);
R('upkeep(G.p,G.e);upkeep(G.e,G.p)');ok('a quiet round later: Rage 0, never below',rg()==0);
R('G.p.life-=12');ok('Rage caps at 9',rg()==9);
R('upkeep(G.p,G.e);upkeep(G.e,G.p);G.p.life-=2');ok('drops to 6, then 2 more life lost makes 8',rg()==8);
ok('rules text says it drops by 3',/drops by 3/.test(R('JSON.stringify(GLX)||""'))||/drops by 3/.test(fs.readFileSync(process.argv[2]||'n1.html','utf8')));
console.log(f?'FAILED '+f:'ALL OK');
