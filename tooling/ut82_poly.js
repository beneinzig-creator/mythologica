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
// patch_poly (Dec 2026): Polyphemus, the item fight
const dk=R(`CHARS.ody.en.find(x=>x.n=='Polyphemus').d.map(c=>c.id||c).join(',')`);
ok('deck has 2 Clubs and 2 Cheese Racks',dk.split(',').filter(x=>x=='club').length==2&&dk.split(',').filter(x=>x=='cheese').length==2);
setup('ody');put('mouth','e');const cv=put('cave','e');
ok('2-power Cave Dweller has no Bulldoze',!R(`kw(${C(cv)},'b')`));
R(`(()=>{const a=mk('club');G.e.bf.push(a);G.e.mana=1;polyClubs(G.e)})()`);
ok('AI equips the Club for 1 mana',R(`amOf(${C(cv)}).length==1&&G.e.mana==0`));
ok('Club: +2 power, 4 power = Bulldoze',R(`pwr(${C(cv)})`)==4&&R(`kw(${C(cv)},'b')`));
setup('ody');const b2=put('brute','e'),s2=put('sheep','e');R(`(()=>{const a=mk('club');G.e.bf.push(a);G.e.mana=5;polyClubs(G.e)})()`);
ok('Club goes to the Brute it pushes to Bulldoze, not the Sheep',R(`amOf(${C(b2)}).length`)==1);
setup('ody');R('G.e.deck=[mk("sheep"),mk("sheep"),mk("sheep")]');const h0=R('G.e.hand.length');R(`(()=>{const c=mk('elder');enter(G.e,c)})()`);
ok('Elder: 3 mana 4/2 Resilient',R('D.elder.slice(1,6).join()')=='3,C,4,2,z');ok('Elder draws two cards',R('G.e.hand.length')==h0+2);
setup('ody');const one=put('wmonk');R(`${C(one)}.a=1;${C(one)}.pa=0`);put('mouth','e');ok('1-power army members can attack again',R(`canAtk(${C(one)})`));
setup('ody');R('G.e.mana=0');R(`FX.cheese(G.e,G.p)`);ok('Cheese Racks: +2 mana',R('G.e.mana')==2);
// the boulder rule is gone: hitting them while Polyphemus is untapped still deals damage
ok('no boulder rule left',!R(`String(resolve)`).includes("isId(x,'poly')&&!x.tap"));
let miss=0;for(let i=0;i<200;i++){R(`setChar('ody');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[2,0,1,3,4,5];fight()`);if(!R("G.e.hand.some(x=>isId(x,'sheep'))"))miss++}
ok('opening hand always has a Flock Sheep (200 deals, '+miss+' without)',miss==0);ok('deck still 18 cards in all',R('G.e.hand.length+G.e.deck.length')>=18);
console.log(f?'FAILS '+f:'ALL OK')
