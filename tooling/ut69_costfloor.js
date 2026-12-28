// ut69: cost cuts never go more than 1 below the printed cost (Ben, 2026-12-06)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const ctx=vm.createContext({window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
R(`setChar('odin');newRun();for(let i=0;i<11;i++)pickDraft(0);G.fi=0;G.rt[0]=0;G.elt=0;G.boss=0;fight();G.phase='main';G.p.hand=[]`);
R(`var sk=mk('skul',{c:1,a:0,d:0,s:0,k:1});G.p.hand.push(sk)`);
ok('Skull-Cleaver with a cost-1 upgrade costs printed - 1',R('cost(sk)')==R('D.skul[1]-1'));
R(`sk.disc=2`);ok('extra discounts cannot take it lower',R('cost(sk)')==R('D.skul[1]-1'));
R(`var h=mk('hird');G.p.hand.push(h);h.disc=5`);ok('a 1-cost card can go to 0 at most',R('cost(h)')==0);
R(`var g=mk('gung');G.p.hand.push(g);g.free=1`);ok('free casts stay free',R('cost(g)')==0);
R(`g.free=0;g.disc=0`);ok('a plain 2-cost card costs 2',R('cost(g)')==2);
ok('"Costs 1 less" is not offered again on a card already cut',[...Array(40)].every(()=>!R(`kOpts(mk('skul',{c:1,a:0,d:0,s:0,k:1}))`).includes(2)));
ok('  but is offered on an uncut card costing 2+ sometimes',[...Array(60)].some(()=>R(`kOpts(mk('skul'))`).includes(2)));
ok('Phalanx has a hover definition',/Phalanx/.test(R('KWL.p')||''));
console.log(f?'FAILED '+f:'ALL OK');
