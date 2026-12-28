// ut85: Ward and attacks
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// patch_wardattack (Ben, Dec 20): Ward stops spells and abilities, never attacks
R('render=()=>{}');
const W=R(`Object.keys(D).find(k=>D[k][2]=='C'&&D[k][5]=='w')`),WF=R(`Object.keys(D).find(k=>D[k][2]=='C'&&/w/.test(D[k][5])&&/f/.test(D[k][5]))`);
const click=(k,u)=>R(`hd('${k}:${u}')`);
// you attack a tapped Ward enemy, by clicking
setup('ody');
const a=put('achil','p'),t=put(W,'e');R(`${C(a)}.def=0;${C(t)}.def=0;${C(t)}.dmg=0;${C(t)}.tap=0;G.sel=[${a}];G.cur=${a};G.tg={}`);
click('e',t);ok('an untapped Ward enemy ('+W+') cannot be attacked directly',!R(`G.tg[${a}]`));
R(`${C(t)}.tap=1`);click('e',t);ok('a tapped Ward enemy can be picked as the target',R(`G.tg[${a}]`)==t);
const life=R('G.e.life');
R(`(()=>{const at=[${C(a)}],tgm={};if(canHit(at[0],${C(t)}))tgm[${a}]=${t};G.cmb=launch(G.p,at,tgm);resolve()})()`);
ok('the attack hits it, not their life',R('G.e.life')==life&&R(`(()=>{const x=${C(t)};return !x||x.dmg>0})()`));
// flying still matters
if(WF){setup('ody');const g=put('achil','p'),f1=put(WF,'e');R(`${C(f1)}.tap=1`);ok('a ground attacker still cannot hit a tapped flyer with Ward ('+WF+')',!R(`canHit(${C(g)},${C(f1)})`))}
// the AI can attack yours
setup('ody');const ea=put('achil','e'),mine=put(W,'p');R(`${C(mine)}.tap=1`);ok('their attackers can hit your tapped Ward army member',R(`canHit(${C(ea)},${C(mine)})`));
// spells and abilities still cannot
ok('tg(): spells and abilities still skip Ward',!R(`tg(G.p).some(x=>x.u==${mine})`));
setup('ody');const s1=put(W,'e'),n1=put('achil','e');R(`G.p.mana=30;const _u=mk('spearc');G.p.hand=[_u];hd('h:'+_u.u)`);
click('e',s1);ok('Spear Cast still cannot target a Ward enemy',!R(`${C(s1)}.dmg`));
R(`if(!G.mode)hd('h:'+_u.u)`);click('e',n1);ok('Spear Cast still works on an army member without Ward',R(`(()=>{const x=${C(n1)};return !x||x.dmg>0})()`));
ok('the Ward text matches the rule',R('KWL.w')=='Ward: opposing spells and abilities cannot target it. It can still be attacked while tapped.');
console.log(f?'FAILS '+f:'ALL OK');
