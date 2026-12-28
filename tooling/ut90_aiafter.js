// patch_aiafter (Ben, Dec 25 2026): opponents play cards after combat when that's better
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const tick=async n=>{for(let i=0;i<n;i++)await new Promise(r=>setImmediate(r))};
const go=(foe,h='odin')=>{R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];{const T=Object.values(CHARS).flatMap(c=>c.en||[]).find(e=>e.n==${JSON.stringify(foe)});CHARS['${h}'].en[0]=T}fight();G.phase='main';G.turn=5;G.p.hand=[];G.p.bf=[];G.p.mana=0;G.p.life=40;G.p.deck=Array.from({length:9},()=>mk('hird'));G.e.hand=[];G.e.life=30;G.e.max=30;G.e.bf=[];G.e.deck=[mk('avlch')]`)};
const put=(id,s,x='')=>R(`(()=>{const c=mk('${id}');G.${s}.bf.push(c);c.sick=0;${x};return c.u})()`);
const turn=async(block)=>{R("G.log.length=0;enemyTurn()");for(let i=0;i<60&&R("G.phase")=='enemy';i++)await tick(5);if(R("G.phase")=='blockP'){if(block)R(block);R("resolve()")}for(let i=0;i<60&&R("G.phase")!='main';i++)await tick(5);return R("JSON.stringify(G.log.map(x=>typeof x=='string'?x:(x.m||x.t||'')))")};
(async()=>{
 // 1. full army, an attacker dies: the freed space is refilled the same turn
 go('The Jotnar');put('rwall','e');for(let i=0;i<5;i++)put('fgnt','e','c.a=2;'+(i==0?'c.dmg=5':''));put('hird','p','c.a=9;c.d=9');
 R("G.e.hand=[mk('hgnt')]");let L=await turn("{const a=G.cmb.atk.map(u=>G.e.bf.find(x=>x.u==u)).sort((x,y)=>y.dmg-x.dmg)[0];G.cmb.blk[a.u]=G.p.bf.find(isC).u}");
 ok('turn comes back to the player',R("G.phase")=='main');ok('freed space refilled after combat',R("G.e.bf.some(x=>x.id=='hgnt')"));ok('flag cleared',!R("G.aft"));
 // 2. the damage spell finishes a blocker wounded in combat
 go('The Jotnar');put('rwall','e');put('hgnt','e');put('hgnt','e');put('hird','p','c.a=0;c.d=5');R("G.e.winter=0;G.e.hand=[mk('icesp')];FOE.icesp.ai=(s,o)=>fAiKill(o,2+fW3(s),1.5)");
 L=await turn("G.cmb.blk[G.cmb.atk[0]]=G.p.bf.find(isC).u");ok('Ice Spear finishes the wounded blocker after combat',!R("G.p.bf.some(x=>x.id=='hird'&&x.d==5)")&&!R("G.e.hand.some(x=>x.id=='icesp')"));
 // 3. free hit first, then the offering
 go('The Jotnar');put('rwall','e');put('ithrl','e');put('rimew','e');R("G.e.winter=0;G.e.hand=[mk('fgnt')]");const lf=R("G.p.life");L=await turn();
 ok('Thrall attacks before it is offered',R("G.p.life")<=lf-3&&!R("G.e.bf.some(x=>x.id=='ithrl')")&&R("G.e.bf.some(x=>x.id=='fgnt')"));
 // 4. attack-only spells are not cast after combat
 ok('tap and end-of-turn spells wait for the next attack',R("G.aft=0;aiPre({id:Object.keys(D).find(i=>D[i][2]=='S'&&/until end of turn/i.test(D[i][6]||''))})")&&!R("aiPre({id:'icesp'})"));
 // 5. no attack at all still ends the turn
 go('The Jotnar');put('rwall','e');await turn();ok('turn ends without an attack',R("G.phase")=='main');
 // 6. Hel's Legion cashes a Draugr after combat for the card in hand
 go("Hel's Legion");R("G.e.bf=[]");put('naglf','e');for(let i=0;i<5;i++)put(i<1?'draug':'garm','e','c.def=1;c.sw=1');R("G.e.hand=[mk('modg')]");await turn();ok("Hel's Legion trades a Draugr up",R("G.phase")=='main'&&R("G.e.bf.some(x=>x.id=='modg')"));
 console.log(f?'FAILS '+f:'ALL OK');process.exit(f?1:0)})();
