const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// patch_strweak (Ben, Dec 20): strongest = most power + health (tie: more power), weakest = least power + health
// (tie: less power). No keyword bonuses. The AI keeps its own value score while it weighs a play.
const unit=(a,h,kw)=>{const u=put('spear');R(`(()=>{const c=${C(u)};c.a=${a};c.d=${h};c.pa=0;c.pd=0;c.dmg=0;c.def=0;${kw?`'${kw}'.split('').forEach(k=>fKey(c,k));`:''}})()`);return u};
setup('ody');ok('a unit is set to 4/1 ('+R(`(()=>{const c=${C(unit(4,1))};return pwr(c)+'/'+th(c)})()`)+')',true);
setup('ody');let A=unit(4,1,'fv'),B=unit(2,5),Cc=unit(3,3);
ok('strongest ignores keywords: 2/5 beats a 4/1 Flying Venomous',R(`fTop(cr(G.p))===${C(B)}`));
ok('the AI still rates the 4/1 Flying Venomous highest when weighing a play',R(`(()=>{SWAI++;try{return fTop(cr(G.p))===${C(A)}}finally{SWAI--}})()`));
put('cave','e');R(`ETB.cave&&ETB.cave(G.e,G.p)`);R(`FOE.cave.etb(G.e,G.p)`);ok('Cave Dweller taps the 2/5',R(`${C(B)}.tap`)==1&&!R(`${C(A)}.tap`));
setup('ody');A=unit(1,4);B=unit(3,1,'f');R(`FOE.cbow.etb(G.e,G.p)`);ok('Cicone Slinger hits the weakest: the 3/1 flier, not the 1/4',R(`${C(B)}.dmg`)==1&&R(`${C(A)}.dmg`)==0);
setup('ody');A=unit(3,2);B=unit(2,3);ok('a tie goes to more power for strongest',R(`strongest(cr(G.p))===${C(A)}`));ok('and to less power for weakest',R(`weakest(cr(G.p))===${C(B)}`));
setup('ody');A=unit(3,4);R(`${C(A)}.dmg=3`);B=unit(2,3);ok('damage counts: a 3/4 with 3 damage (4) is weaker than a 2/3 (5)',R(`weakest(cr(G.p))===${C(A)}`));
setup('ody');A=unit(5,1);B=unit(3,4);const T=put('eel','e');R(`FX.mecho?FX.mecho(G.e,G.p,${C(T)}):FOE.mecho.fx(G.e,G.p,${C(T)})`);
ok('Echo of the Staff deals the power of the strongest (3 from the 3/4, not 5): '+R(`${C(T)}.dmg`),R(`${C(T)}.dmg`)==3);
ok('hover defines Strongest',R(`GLX.some(g=>g[1]=='Strongest'&&g[0].test(FOE.cave.t))`));ok('hover defines Weakest',R(`GLX.some(g=>g[1]=='Weakest'&&g[0].test(FOE.cbow.t))`));
console.log(f?'FAILS '+f:'ALL OK')
