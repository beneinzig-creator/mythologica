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
// 1. Heavenly Heist: a stolen targeted enemy spell asks for a target instead of throwing
for(const id of ['tide','javel','jgrp','xspear']){
 setup('wukong');const mine=put('spear'),theirs=put('spear','e');R(`${C(mine)}.dmg=2;G.e.deck.push(mk('${id}'))`);
 R(`(()=>{const c=mk('wheist');G.p.hand.push(c);cast(c)})()`);
 const st=R(`(G.p.hand.find(x=>x.id=='${id}')||{}).u`);ok(`Heist steals ${id}`,st!=null);
 let err='';try{R(`hd0('h:${st}')`);ok(`stolen ${id} asks for a target`,!!R('G.mode&&G.mode.tgt'));R(`hd0('${id=='tide'?'p:'+mine:'e:'+theirs}')`)}catch(e){err=e.message}
 ok(`casting stolen ${id} on a target does not throw${err?' ('+err+')':''}`,!err&&!R(`G.p.hand.some(x=>x.u==${st})`));}
setup('wukong');R(`${C(put('spear'))}.dmg=2`);R(`(()=>{const c=mk('tide');c.dis=1;G.p.hand.push(c);fzStolenTS(c);hd0('h:'+c.u)})()`);
ok('Mending Tide, stolen, heals the army member you pick',R(`(()=>{const t=G.p.bf[0];hd0('p:'+t.u);return t.dmg})()`)==0);
// 2. start-of-turn damage: a 0-health army member dies when your turn starts
setup('odin');const b=put('hird');R(`${C(b)}.burn=1;${C(b)}.dmg=th(${C(b)})-1`);
R(`G.e.nm='Red Boy';startP()`);ok('a burning army member at 0 health dies at the start of your turn',!R(`G.p.bf.some(x=>x.u==${b})`));
setup('odin');const b2=put('hird');R(`${C(b2)}.dmg=th(${C(b2)})-2`);R('startP()');ok('a damaged army member that is still alive stays',R(`G.p.bf.some(x=>x.u==${b2})`));
console.log(f?'FAILS '+f:'ALL OK')
