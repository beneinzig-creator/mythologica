const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
// Ben, Dec 22 2026: the Cicones' dawn comes on the 4th turn, not the 6th
const E=()=>{setup('ody');R(`G.e.deck=[];G.turn=1`);put('hitr','e');put('mskirm','e')};
const up=t=>R(`G.turn=${t};upkeep(G.e,G.p)`),nr=()=>R(`G.e.bf.filter(x=>x.id=='mraid').length`);
E();up(3);ok('no dawn on turn 3',!R('G.e.dawn')&&nr()==0);
up(4);ok('dawn on turn 4: two Raiders join',R('G.e.dawn')==1&&nr()==2);
ok('dawn gives the army +1/+0',R(`pwr(G.e.bf.find(x=>x.id=='mskirm'))`)>=4);
up(5);ok('dawn comes once',nr()==2);
const t=R(`D.hitr?(FOE.hitr.t+' | '+(typeof TXT!='undefined'&&TXT.hitr||'')):''`);ok('trump text says fourth ('+t.slice(0,90)+')',/fourth/.test(t)&&!/sixth/.test(t));
E();R('G.turn=2');ok('countdown shows 2 turns until dawn',/Turns until dawn: 2/.test(R(`(trCount(G.e.bf.find(x=>x.id=='hitr'))||{}).t||''`)));
ok('hint says fourth',/fourth/.test(R(`Object.values(CHARS).flatMap(c=>c.en).find(e=>e.n=='The Cicones').hint`)));
console.log(f?f+' FAILED':'ALL OK');process.exitCode=f?1:0
