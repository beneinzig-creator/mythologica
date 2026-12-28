// Sim bot (Dec 14 2026): Odysseus offers for value, not only to afford a card. Loads the built game plus bot.js.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);vm.runInContext(fs.readFileSync(__dirname+'/bot.js','utf8'),ctx);const R=e=>vm.runInContext(e,ctx);
let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=(ch='ody')=>R(`setChar('${ch}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=0;G.atkd=0;G.e.bf=G.e.bf.filter(x=>!isC(x));G.e.life=12`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const ids=()=>R(`G.p.bf.map(x=>x.id).sort().join()`);
// with Hades out, after attacking, the Camp Follower and the Ox are offered (3 damage each); the Captain is kept
setup();put('hades');put('camp');put('ox');put('capt');
ok('before attacking, ready bodies are not offered',R('botOfferValue()')===false&&ids()=='camp,capt,hades,ox');
R('G.atkd=1');R('botOfferValue()');R('botOfferValue()');R('botOfferValue()');
ok('after attacking, fodder is offered into Hades',ids()=='capt,hades');
ok('Hades dealt 3 per offer',R('G.e.life')==6);
// no payoff out: Faithful Argus is kept (its card is worth less than the body)
setup();put('argus');R('G.atkd=1');
ok('no payoff: Argus is kept',R('botOfferValue()')===false);
// lethal from offers alone, even before attacking
setup();put('hades');put('pyre');put('camp');put('ox');R('G.e.life=10');
for(let i=0;i<3;i++)R('botOfferValue()');
ok('offers for lethal before attacking',R('G.e.life')<=0);
// a needed blocker is kept: a big enemy and only one blocker at low life
setup();put('hades');put('ox');put('capt','e');put('veteran','e');R('G.p.life=6;G.atkd=1');
ok('keeps its only blocker when the hit would be lethal',R('botOfferValue()')===false&&ids()=='hades,ox');
// other heroes are untouched
setup('odin');put('camp');R('G.atkd=1');ok('only Odysseus',R('botOfferValue()')===false);
console.log(f?f+' failed':'all passed');process.exit(f?1:0);
