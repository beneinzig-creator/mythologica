const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand,...G.e.hand].find(x=>x.u==${u})`;
// patch_hel2 (Ben, Dec 23 2026)
const en=`Object.values(CHARS).flatMap(c=>c.en).find(e=>e.n=="Hel's Legion")`;
ok('18 cards, 9 different plus the trump',R(`${en}.d.length`)==18&&R(`new Set(${en}.d).size`)==9);
ok('3 Wights, 2 Nidhogg, 2 Modgud, 2 Sickbed, 1 Famine, 3 Draugr',R(`(d=>['wight',3,'nidh',2,'modg',2,'sickb',2,'famine',1,'draug',3].every((v,i,a)=>i%2||d.filter(x=>x==v).length==a[i+1]))(${en}.d)`));
ok('lore no longer says eight',!/eight/i.test(R(`LB.foes["Hel's Legion"]`))&&/at three/i.test(R(`LB.foes["Hel's Legion"]`)));
const E=()=>{setup('ody');R(`G.e.deck=[mk('wight'),mk('wight'),mk('wight')];G.e.corpses=0`);put('naglf','e')};
const kill=u=>R(`(()=>{const c=${C(u)};c.dmg=99;sweep();chk&&0})()`);
E();let a=put('draug','e'),b=put('draug','e'),c=put('draug','e');kill(a);kill(b);ok('no Hel: 2 deaths, no raise yet',R('G.e.corpses')==2);
E();put('hel','e');a=put('wight','p');b=put('wight','p');kill(a);ok('Hel: 1 corpse',R('G.e.corpses')==1);kill(b);ok('Hel: the second corpse raises (count resets)',R('G.e.corpses')==0&&R(`G.e.bf.some(x=>x.risen)`));
ok('counter reads 2 with Hel',/of 2/.test(R(`TRC.naglf(G.e)`)));
E();a=put('draug','e');R(`(()=>{const c=${C(a)};offer(G.e,c)})()`);ok('offering never adds a corpse, even with Hel',R('G.e.corpses')==0);
E();R(`G.e.gy=[mk('wight'),mk('nidh'),mk('draug')];G.e.hand=[]`);put('hel','e');ok('Hel returns the healthiest card from the graveyard',R(`G.e.hand.map(x=>x.id).join()`)=='nidh'&&R('G.e.gy.length')==2);
E();R('G.e.hand=[]');put('modg','e');a=put('draug','e');b=put('wight','e');kill(a);ok('Modgud: first death this turn draws',R(`G.e.hand.filter(x=>x.id!='draug').length`)==1);kill(b);ok('Modgud: only once a turn',R(`G.e.hand.filter(x=>x.id!='draug').length`)==1);
R('G.turn++');c=put('wight','e');kill(c);ok('Modgud: again next turn',R(`G.e.hand.filter(x=>x.id!='draug').length`)==2);
E();a=put('spear','p');const h0=R(`${C(a)}.dmg`);R(`FX.sickb(G.e,G.p,${C(a)})`);ok('Sickbed deals 2 damage',R(`${C(a)}.dmg`)==h0+2);
ok('a Sickbed-damaged card is a Grasp target',R(`(FOE.hgrasp.ai(G.e,G.p)||{}).t===${C(a)}`));
E();a=put('wight','e');const fk=put("famine","e");R(`${C(fk)}.on=${C(a)}.u`);ok('Famine: +2/+0 and Venomous',R(`pwr(${C(a)})`)==3&&R(`kw(${C(a)},'v')`));
console.log(f?f+' FAILED':'ALL OK');process.exitCode=f?1:0
