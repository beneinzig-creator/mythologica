// patch_fuzzfix (Dec 2026): bugs found by ut79_fuzz.js.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// patch_defendonly (Ben, Dec 19): an army member that can only defend is always in defense form
const K=R(`Object.keys(D).filter(k=>D[k][2]=='C'&&String(D[k][5]).includes('k'))`);
ok('there are defend-only army members ('+K.length+')',K.length>=10);
setup('ody');
let bad=[];for(const id of K){const u=put(id,'e');if(!R(`${C(u)}.def`))bad.push(id)}
ok('every defend-only card enters in defense form',bad.length==0);
// an effect that resets the stance without going through enter(): the guard puts it back
const u=put('eel','e');R(`Object.assign(${C(u)},{def:0,forced:1})`);R('sweep()');
ok('Moray Eel reset to attack form goes back to defense form after a sweep',R(`${C(u)}.def`)==1&&!R(`${C(u)}.forced`));
const v=put('sent','p');R(`${C(v)}.def=0`);R('upkeep(G.p,G.e)');ok('a defend-only card of yours is back in defense form at upkeep',R(`${C(v)}.def`)==1);
// ordinary army members are untouched
const w=put('spear','p');R(`${C(w)}.def=0`);R('sweep()');ok('ordinary army members keep attack form',R(`${C(w)}.def`)==0);
console.log(f?'FAILS '+f:'ALL OK');
