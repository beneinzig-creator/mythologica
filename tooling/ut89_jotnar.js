const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// patch_jotnar (Ben, Dec 25 2026): no Avalanche, 2 Ice Spears, 3 Frost Giants; hint; AI lands Frost Giants
R("var _e=CHARS.odin.en.find(x=>x.n=='The Jotnar')");
const c={};JSON.parse(R("JSON.stringify(_e.d)")).forEach(i=>c[i]=(c[i]||0)+1);
ok('deck: 17 cards, 3 Frost Giants, 2 Ice Spears, no Avalanche',c.fgnt==3&&c.icesp==2&&!c.avlch&&Object.values(c).reduce((a,b)=>a+b,0)==17);
ok('hint says every turn',R("/deepens every turn;/.test(_e.hint)"));
const jot=(bf,hand,mana)=>{setup('odin');R(`G.e.bf=[mk('rwall')];`);bf.forEach(i=>put(i,'e'));R(`G.e.mana=${mana};G.e._rt=-1;G.aft=1;G.e.hand=${JSON.stringify(hand)}.map(i=>mk(i))`);const r=R('aiRush(G.e)');R('G.aft=0');return r};
ok('winter deepens every turn',(()=>{setup('odin');return R(`G.e.bf=[mk('rwall')];G.e.winter=0;FOE.rwall.up(G.e,G.p);FOE.rwall.up(G.e,G.p);G.e.winter`)==2})());
const n=i=>R(`G.e.bf.filter(x=>x.id=='${i}').length`);
ok('offers a spare Rime-Witch for a Frost Giant',jot(['rimew','rimew'],['fgnt'],2)&&n('rimew')==1&&R('G.e.mana')>=3);
ok('keeps its only Rime-Witch',!jot(['rimew'],['fgnt'],2)&&n('rimew')==1);
ok('casts what it can before offering a witch',!jot(['rimew','rimew'],['fgnt','hgnt'],2)&&n('rimew')==2);
ok('offers a Frost Thrall for a Frost Giant',jot(['ithrl','rimew'],['fgnt'],2)&&n('ithrl')==0&&n('rimew')==1);
ok('does not offer a Thrall played this turn',(()=>{setup('odin');R("G.e.bf=[mk('rwall')]");put('ithrl','e');R("cr(G.e)[0].sick=1;G.e.mana=2;G.e._rt=-1;G.e.hand=[mk('fgnt')]");return !R('aiRush(G.e)')&&n('ithrl')==1})());
ok('full army: trades a Thrall up for a Hill Giant',jot(['ithrl','fgnt','fgnt','hgnt','hgnt'],['hgnt'],2)&&n('ithrl')==0&&R("G.eForce.id")=='hgnt');
ok('full army of giants: offers nothing',!jot(['hgnt','fgnt','fgnt','hgnt','hgnt'],['hgnt'],2));
const spear=(w,foe,hand,mana)=>{setup('odin');R(`G.e.bf=[mk('rwall')];G.e.winter=${w};G.e.mana=${mana};G.e.hand=${JSON.stringify(hand)}.map(i=>mk(i))`);foe.forEach(i=>put(i));return R("(()=>{const c=G.e.hand.find(x=>x.id=='icesp'||x.id=='wtithe');const r=planScore(c);return !!(r&&r.s>0)})()")};
ok('Ice Spear wounds a big threat when nothing else can be cast',spear(0,['poly'],['icesp'],2));
ok('Ice Spear waits when a giant can be cast',!spear(0,['poly'],['icesp','hgnt'],2));
{const t0=Date.now();spear(0,['poly'],['icesp','icesp','wtithe','wtithe','fgnt'],1);ok('spear and tithe do not loop',Date.now()-t0<200)}
console.log(f?'FAILS '+f:'ALL OK');process.exit(f?1:0);
