const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
// patch_firstturn (Ben, Dec 27 2026): 70/30 who goes first, second player gets an extra card, odds can change mid-run
const tick=()=>new Promise(r=>setImmediate(r)),drain=async n=>{for(let i=0;i<(n||40);i++)await tick()};
const run=(h,x)=>R(`setChar('${h||'ody'}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];${x||''}`);
const H=()=>R('JSON.stringify([G.p.hand.length,G.e.hand.length,G.turn,G.phase,G.fst])');
(async()=>{
 run();ok('base odds are 70',R('ftOdds()')==70);
 {let w=0;const N=6000;for(let i=0;i<N;i++)w+=R(`G.fts=${1+i*7919};ftRoll()<ftOdds()?1:0`);ok('about 70% over many runs ('+(100*w/N).toFixed(1)+')',Math.abs(w/N-.7)<.02)}
 {let w=0;const N=1500;for(let i=0;i<N;i++)for(const f of[0,1,2,3])w+=R(`G.fts=${5+i};G.fi=${f};ftRoll()<70?1:0`);ok('about 70% with neighbouring seeds and fights',Math.abs(w/N/4-.7)<.02);R('G.fi=0')}
 run();R("FTF='p';fight()");let h=JSON.parse(H());ok('you first: 4+1 cards, they start with 5 '+h,h[0]==5&&h[1]==5&&h[2]==1&&h[3]=='main');
 run();R("FTF='e';G.p.mana=7;fight()");h=JSON.parse(H());ok('them first: you start with 5, they with 4 '+h,h[0]==5&&h[1]==4&&h[2]==0&&h[3]=='enemy');ok('no mana left over from the last fight',R('G.p.mana')===0);
 await drain();if(R('G.phase')=='enemy')await drain(400);ok('their turn 0 runs and hands over to your turn 1 '+H(),R("G.phase=='main'&&G.turn==1||G.phase=='blockP'&&G.turn==0"));ok('they played their trump',R('G.e.bf.some(c=>MT.includes(c.id))'));
 if(R("G.phase=='main'"))ok('you then draw for your turn: 6 cards, 2 mana',R('G.p.hand.length')==6&&R('G.p.mana')==2);
 // odds that change
 run();R('FTF=null');ok('ftAdd changes the odds',R("ftAdd('wind',-20)")==50&&R("ftAdd('omen',15,{fights:2})")==65);
 R('fight()');ok('the fight uses the changed odds',R('G.fto')==65);R("G.phase='map';fight()");ok('a two-fight change still counts in the second',R('G.fto')==65);ok('the fight still lists the changes it used',R("JSON.stringify(G.ftu.map(m=>m.k+m.n))")=='["wind-20","omen15"]'&&R('ftMods().length')==1);R("G.phase='map'");ok('and is gone after it',R('ftOdds()')==50);
 ok('ftDrop removes one',R("ftDrop('wind')")==70);ok('odds stay between 0 and 100',R("ftAdd('a',500)")==100&&R("ftDrop('a');ftAdd('b',-500)")==0);R("ftDrop('b')");
 R("ftAdd('act',10,{act:1})");ok('an act-long change ends with the act',R('ftOdds()')==80&&R("G.a2='odin';ftOdds()")==70);
 // at 0 and 100 the result is certain
 run();R("ftAdd('x',-100)");let e=0;for(let i=1;i<200;i++)e+=R(`G.fts=${i*31};ftRoll()<ftOdds()?1:0`);ok('0% never goes first',e==0);R("ftDrop('x');ftAdd('y',100)");e=0;for(let i=1;i<200;i++)e+=R(`G.fts=${i*31};ftRoll()<ftOdds()?1:0`);ok('100% always does',e==199);
 // reload: same spin, same odds, whatever stop you pick
 run();R("G.phase='map';ftAdd('q',-20,{fights:1});persist()");const sv=R('JSON.stringify(G)');ok('the seed is saved with the run',/"fts":\d+/.test(sv));const out=[];for(let i=0;i<12;i++){R(`G=JSON.parse(${JSON.stringify(sv)});G.rt[0]=${i%6};fight()`);out.push(R("G.fst+G.fto"))}ok('reloading never spins again '+[...new Set(out)],new Set(out).size==1&&/50$/.test(out[0]));
 // lessons and duels are left alone
 R("FTF='e';tutStart(0)");ok('lessons: you always start',R("G.phase")=='main'&&R('G.turn')==1);
 // the wheel hook: shown for both results, only plays towards the result, and can't trap a fight
 R("var SP=[];ftSpin=(o,w)=>{SP.push([o,w,G.phase]);return Promise.resolve()}");for(const w of['p','e']){run();R(`FTF='${w}';fight()`);ok('waits for the wheel ('+w+')',R('G.turn')==0);await drain(400)}
 ok('the wheel gets the odds and the winner '+R('JSON.stringify(SP)'),R('JSON.stringify(SP)')=='[[70,"p","enemy"],[70,"e","enemy"]]');
 R("ftSpin=()=>{throw new Error('broken')}");run();R("FTF='p';fight()");await drain(100);ok('a broken wheel still starts the fight',R("G.phase=='main'&&G.turn==1"));
 console.log(f?'FAILS '+f:'ALL OK');process.exit(f?1:0)})();
