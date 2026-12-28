const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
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
// Ben, Dec 22: engine + no Marauder keyword
ok('deck: 16 cards with two Herdsmen',R(`Object.values(CHARS).flatMap(c=>c.en).find(e=>e.n=='The Cicones').d.length`)==16&&R(`Object.values(CHARS).flatMap(c=>c.en).find(e=>e.n=='The Cicones').d.filter(x=>x=='cherd').length`)==2);
ok('Herdsman costs 1 and offers for 2',R(`D.cherd[1]==1&&D.cherd[9]==2`));
ok('no card says Marauder any more',!R(`['mraid','mskirm','mpill','chief','cbow','drums','burn'].some(k=>/Marauder/.test(D[k][6])||D[k][5].includes('m'))`));
E();R('G.e.bf=[]');let s=put('mskirm','e'),h=put('cherd','e');const P=u=>R(`pwr([...G.e.bf].find(x=>x.u==${u}))`);const s0=P(s),h0=P(h);put('drums','e');
ok('War Drums: Charge +1, others not',P(s)==s0+1&&P(h)==h0);
E();R('G.e.bf=[]');put('mraid','e');put('cherd','e');put('cbow','e');R('G.p.max=30;G.p.life=30;G.e.dawn=0');
ok('the AI does not cast Burn before dawn',R(`planScore(mk('burn'))`)==null||!R(`(planScore(mk('burn'))||{}).s`));
R(`FX.burn(G.e,G.p)`);ok('Burn before dawn does nothing',R('G.p.life')==30);
R('G.e.dawn=1');R(`FX.burn(G.e,G.p)`);ok('Burn after dawn: 2 per army member (3 -> 6)',R('G.p.life')==24);
E();R('G.e.bf=[]');put('chief','e');up(3);ok('Chieftain: no Raider before dawn',nr()==0);R('G.e.dawn=1');up(3);ok('Chieftain: a Raider after dawn',nr()==1);
E();R('G.e.bf=[];G.p.hand=[mk("wmonk"),mk("wmonk")]');R(`FOE.mpill.hit(G.e,G.p)`);ok('Pillager hit burns a card and banks 1 mana',R('G.p.hand.length')==1&&R('G.e.spoils')==1);
R('G.e.mana=2');R('upkeep(G.e,G.p)');ok('Spoils pay out next turn, once',R('G.e.mana')==3&&!R('G.e.spoils'));
console.log(f?f+' FAILED':'ALL OK');process.exitCode=f?1:0
