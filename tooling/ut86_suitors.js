const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},setImmediate,requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){}}}}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=h=>R(`setChar('${h}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.deck=[mk('wmonk'),mk('wmonk'),mk('wmonk'),mk('wmonk')];G.e.bf=[];G.e.hand=[];G.e.life=30;G.atkd=0;G.mode=0`);
const put=(id,s='p')=>R(`(()=>{const c=mk('${id}');enter(G.${s},c);c.sick=0;return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// patch_suitors (Ben, Dec 20 2026): the Suitors replace the Phaeacians
const en=`CHARS.ody.en[4]`;
ok('the Suitors stand where the Phaeacians stood',R(`${en}.n`)=='The Suitors'&&!R(`CHARS.ody.en.some(e=>/Phaeac/.test(e.n))`));
ok('13 life, 18 cards, trump The Endless Feast',R(`${en}.l`)==13&&R(`${en}.d.length`)==18&&R(`${en}.mt`)=='sfeast');
R(`setChar('ody');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[4,4,4,4,4,4];fight()`);
ok('a real fight starts against them with the trump in hand or play',R(`G.e.nm`)=='The Suitors'&&R(`[...G.e.hand,...G.e.bf].some(x=>x.id=='sfeast')`));
console.log('     trump cost',R(`cost([...G.e.hand,...G.e.bf].find(x=>x.id=='sfeast'))`),'in play',R(`G.e.bf.map(x=>x.id).join()`));
const E=()=>{setup('ody');R(`G.p.life=20;G.p.max=20;G.e.deck=ids('sambush,sambush,sambush,sambush').map(x=>mk(x));G.e.bn=0;G.e.suOf=0;G.e._ro=0;G.e.mana=0`);put('sfeast','e')};
const n=id=>R(`G.e.bf.filter(x=>x.id=='${id}').length`),st=u=>R(`pwr(${C(u)})+'/'+th(${C(u)})`),up=()=>R(`G.turn++;upkeep(G.e,G.p)`);
// the feast
E();for(const[k,w]of[[1,0],[2,1],[3,1],[4,2],[5,2]]){R(`G.e.bf=G.e.bf.filter(x=>!isC(x));G.p.life=20`);for(let i=0;i<k;i++)put('ysuit','e');up();ok(`feast: ${k} army members take ${w}`,20-R('G.p.life')==w)}
for(const[k,w]of[[1,1],[2,1],[3,2],[4,2],[5,3]]){R(`G.e.bf=G.e.bf.filter(x=>!isC(x));G.p.life=20`);put('sirus','e');for(let i=1;i<k;i++)put('ysuit','e');up();ok(`feast with Irus: ${k} army members take ${w}`,20-R('G.p.life')==w)}
E();put('slord','e');put('ysuit','e');put('ysuit','e');up();ok('the feast counts before the Lord\'s new suitor sits down',R('G.p.life')==19&&n('ysuit')==3);
E();put('slord','e');for(let i=0;i<4;i++)put('ysuit','e');up();ok('a full hall takes no more',R('cr(G.e).length')==5);
ok('the trump is the first thing they play',R(`FOE.sfeast.ai().s`)>60);
// Antinous
E();let a=put('santin','e');ok('Antinous is 1/3',st(a)=='1/3');put('seury','e');ok('Eurymachus and his suitor: two arrivals, Antinous 3/5 ('+st(a)+')',st(a)=='3/5'&&n('ysuit')==1);
put('slord','e');up();ok('a Lord and his suitor: 5/7 ('+st(a)+')',st(a)=='5/7');put('smast','e');ok('a modifier is not an arrival',st(a)=='5/7');
// Masters
E();let y=put('ysuit','e'),l=put('slord','e');put('smast','e');ok('Masters: Young Suitor 2/2, the Lord unchanged',st(y)=='2/2'&&st(l)=='1/3');put('smast','e');ok('two Masters stack: 3/3',st(y)=='3/3');
// items
E();let m=put('smelan','e');ok('Melanthius arrives as a 2/4 with the shield ('+st(m)+')',st(m)=='2/4'&&R(`amOf(${C(m)}).length`)==1);
R(`${C(m)}.dmg=9;sweep();amFall()`);ok('the shield is left behind when he dies',R(`G.e.bf.some(x=>x.id=='slaer'&&!x.on)`));
E();y=put('ysuit','e');put('sarms','e');R(`G.e.mana=1;thWear(G.e.bf.find(x=>x.id=='sarms'),${C(y)},G.e)`);ok('Stolen Arms: +3/+1 and Range for 1 mana ('+st(y)+')',st(y)=='4/2'&&R(`has(${C(y)},'a')`)&&R('G.e.mana')==0);
const fl=put('ysuit');R(`fKey(${C(fl)},'f')`);ok('it can block a flier, a bare suitor can\'t',R(`canBlock(${C(y)},${C(fl)})`)&&!R(`canBlock(${C(put('ysuit','e'))},${C(fl)})`));
// Maid
E();put('smaid','e');ok('the Maid draws when she enters',R('G.e.hand.length')==1);y=put('ysuit','e');let y2=put('ysuit','e');R(`offer(G.e,${C(y)})`);ok('first offering each turn draws',R('G.e.hand.length')==2);R(`offer(G.e,${C(y2)})`);ok('the second does not',R('G.e.hand.length')==2);
y=put('ysuit','e');R(`G.turn++;offer(G.e,${C(y)})`);ok('next turn it does again',R('G.e.hand.length')==3);
// spells
E();for(let i=0;i<5;i++)put('ysuit','e');R(`FX.sround(G.e,G.p)`);ok('Another Round: 2 mana for 5 army members',R('G.e.mana')==2);
const tgt=put('spear');R(`FX.sambush(G.e,G.p,${C(tgt)})`);ok('Ambush at Sea deals 2 to its target',R(`${C(tgt)}.dmg`)==2);
// AI plan
E();for(let i=0;i<4;i++)put('ysuit','e');put('slord','e');R(`G.e._rt=0;G.e.mana=0;G.e.life=30`);R('aiRush(G.e)');ok('full hall with a Lord: it offers a Young Suitor for the seat',n('ysuit')==3&&R('G.e.mana')==1);
R('aiRush(G.e)');ok('and stops at 4 at the table',R('cr(G.e).length')==4);
E();for(let i=0;i<3;i++)put('ysuit','e');put('slord','e');put('sirus','e');R(`G.e.mana=0;G.e.life=30`);R('aiRush(G.e)');ok('with Irus the fifth is not spare: nobody leaves',R('cr(G.e).length')==5);
E();put('ysuit','e');R(`G.e.hand=[mk('santin')];G.e.mana=0;G.e.life=30`);R('aiRush(G.e)');ok('it trades a Young Suitor for Antinous',n('ysuit')==0&&R('G.e.mana')==1&&R(`G.eForce&&G.eForce.id`)=='santin');
E();for(let i=0;i<4;i++)put('ysuit','e');R(`G.e.hand=[mk('sround'),mk('santin')];G.e.mana=0;G.e.life=30`);R('aiRush(G.e)');ok('Another Round comes before any offering',R('cr(G.e).length')==4&&R('G.e.mana')==2);
E();R(`G.e.hand=[mk('santin'),mk('seury'),mk('slord')]`);ok('Antinous is played before anyone else',R(`planScore(G.e.hand[0]).s>Math.max(planScore(G.e.hand[1]).s,planScore(G.e.hand[2]).s)`));
E();y=put('ysuit','e');const big=put('agam');R(`suiSettle(G.e,0)`);ok('a suitor with nothing to gain digs in',R(`${C(y)}.def`)==1);
ok('every Suitors card has lore and text',R(`[...new Set(${en}.d),'sfeast','slaer'].every(i=>LB.cards[i]&&D[i][6])&&!!LB.cards.ysuit`));
ok('what the cards show is what they do (no stale text)',R(`[...new Set(${en}.d),'sfeast'].every(i=>!TXT[i]||TXT[i]==D[i][6])`));
console.log(f?'FAILS '+f:'ALL OK')
