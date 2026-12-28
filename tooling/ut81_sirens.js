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
// patch_sirens (Dec 2026): the Sirens rework
const dk=R(`CHARS.ody.en.find(x=>x.n=='The Sirens').d.map(c=>c.id||c).join(',')`);
const cnt=id=>dk.split(',').filter(x=>x==id).length;const cnt2=id=>R(`CHARS.ody.en.find(x=>x.n=='The Sirens').d.map(c=>c.id||c)`).filter(x=>x==id).length;
ok('Siren of Anthemoessa cut',cnt('siren')==0);ok('2 Bone Meadow Sirens',cnt('bonesir')==2);ok('3 Shipwreck Salvage',cnt('wreck')==3);ok('3 Moray Eels',cnt('eel')==3);
ok('Melody, Chorus, Shoal, Lure cost 1',['melody','skies','shoal','lure'].every(i=>R(`D.${i}[1]`)==1));
ok('Song-Caller is a 2-mana 3/3 flier',R(`[D.song[1],D.song[3],D.song[4],D.song[5]].join()`)=='2,3,3,f');ok('Eel is a 1/4',R('D.eel[3]+"/"+D.eel[4]')=='1/4');
ok('Dirge is a 3-mana spell',R(`D.dirge[1]+D.dirge[2]`)=='3S'&&!!R('FX.dirge'));
// Song-Caller: each attack draws the Sirens a card
setup('ody');put('song','e');const a=put('spear');R('G.e.deck=[mk("eel"),mk("eel")]');const h0=R('G.e.hand.length');
R(`launch(G.p,[${C(a)}])`);ok('Song-Caller draws when you attack',R('G.e.hand.length')==h0+1);
// Dirge: counts every army member that died in combat this fight; fliers get +1 power per death until end of turn
setup('ody');R('G.e.sirDead=0');let x=put('spear');R(`${C(x)}.dmg=99`);R('sweep()');ok('a death outside combat does not count',R('sirFallen()')==0);
const at=put('spear'),bl=put('eel','e');R(`G.e.life=30;G.cmb=launch(G.p,[${C(at)}],{});G.cmb.blk={[${C(at)}.u]:${C(bl)}.u};resolve();G.cmb=null;sweep()`);
ok('your attacker killed by a Venomous Eel counts ('+R('sirFallen()')+')',R('sirFallen()')>=1);
R('G.e.sirDead=4');const f1=put('scout','e'),f2=put('song','e'),gx=put("eel","e");const p1=R(`pwr(${C(f1)})`),p2=R(`pwr(${C(f2)})`),pg=R(`pwr(${C(gx)})`);
R('FX.dirge(G.e,G.p)');ok('Dirge: each flier +4 power with 4 dead',R(`pwr(${C(f1)})`)==p1+4&&R(`pwr(${C(f2)})`)==p2+4);ok('Dirge: the Eel (no Flying) gets nothing',R(`pwr(${C(gx)})`)==pg);
ok('Song of the Sirens shows the count',/4/.test(R('TRC.canto(G.e,G.p)')));
setup('ody');R('G.e.sirDead=5;G.p.life=12;G.p.bf=[]');put('scout','e');put('song','e');R(`G.e.hand=[mk('dirge')];G.e.mana=3`);
ok('AI sings the Dirge when it is lethal',(R(`(planScore(G.e.hand[0])||{}).s`)||0)>=90);
setup('ody');R('G.e.sirDead=0;G.p.life=20');put('scout','e');R(`G.e.hand=[mk('dirge')];G.e.mana=3`);ok('AI holds the Dirge with nobody dead',!R('planScore(G.e.hand[0])'));
ok('Lyre costs 2',R('D.lyre[1]')==2);
setup('ody');put('skies','e');const fl=put('scout','e'),gr=put('eel','e');
ok('Chorus: fliers +1/+1',R(`th(${C(fl)})`)==R(`D.scout[4]`)+1&&R(`pwr(${C(fl)})`)==R(`D.scout[3]`)+1);{const h1=R(`th(${C(gr)})`);R(`G.e.bf=G.e.bf.filter(x=>x.id!='skies')`);ok('Chorus: non-fliers unchanged',R(`th(${C(gr)})`)==h1)}
setup('ody');const bs=put('bonesir','e'),a1=put('spear'),a2=put('spear');const p0=R(`pwr(${C(bs)})`);R(`launch(G.p,[${C(a1)},${C(a2)}])`);
ok('Bone Meadow Siren: 2/5 Flying, +1 power per attacker ('+p0+' -> '+R(`pwr(${C(bs)})`)+')',R('D.bonesir.slice(1,6).join()')=='3,C,2,5,f'&&R(`pwr(${C(bs)})`)==p0+2);
setup('ody');put('canto','e');const sa=put('spear'),sb=put('spear');R(`(()=>{const a=${C(sa)},b=${C(sb)};a.a=4;a.d=1;b.a=2;b.d=5;a.pa=a.pd=b.pa=b.pd=0})()`);R('G.e.bf=G.e.bf.filter(x=>isId(x,"canto"));startP()');
ok('the Song forces your strongest (the 2/5, not the 4/1) to attack',R(`${C(sb)}.forced`)==1&&!R(`${C(sa)}.forced`)&&R(`G.sel.includes(${C(sb)}.u)`));
ok('the Song text says so',R('D.canto[6]')=="Ward. Opposing army members can't switch to defense form. Every turn, your opponent's strongest army member must attack.");ok('Moray Eel costs 1',R('D.eel[1]')==1&&R('cost(mk("eel"))')==1);
ok('Lure of the Deep is a quick spell',R('D.lure[2]')=='I');
setup('ody');R(`G.e.bf=[];G.e.hand=[mk('lure')];G.e.mana=1;G.e.life=20`);let la=put('spear');R(`(()=>{const c=${C(la)};c.a=3;c.d=2;c.pa=c.pd=0})()`);
R(`G.cmb=launch(G.p,[${C(la)}],{});aiBlock([${C(la)}])`);ok('the AI casts Lure on an attacker during your attack, killing a 3/2',!R(`G.p.bf.some(x=>x.u==${la})`)&&R('G.e.hand.length')==0&&R('G.e.mana')==0);
setup('ody');R(`G.e.bf=[];G.e.hand=[mk('lure')];G.e.mana=1;G.e.life=20`);la=put('spear');R(`(()=>{const c=${C(la)};c.a=3;c.d=5;c.pa=c.pd=0})()`);
R(`G.cmb=launch(G.p,[${C(la)}],{});aiBlock([${C(la)}])`);ok('but not to shave 2 damage off an unblocked 3/5 when it is not lethal',R('G.e.hand.length')==1);
setup('ody');R(`G.phase='enemy';G.e.hand=[mk('lure'),mk('song')];G.e.mana=2`);ok('while holding Lure the AI keeps 1 mana open for a filler play',!R(`(planScore(G.e.hand[1])||{}).s>0`)||R(`planScore(G.e.hand[1]).s>=12`));R("G.phase='main'");
ok('Melody is back and Chorus is out',cnt2('melody')==1&&cnt2('skies')==0);
setup('ody');R(`G.e.bf=[];G.e.hand=[mk('melody')];G.e.mana=3`);put('eel','e');const m1=put('spear'),m2=put('spear');R(`(()=>{const a=${C(m1)},b=${C(m2)};a.a=1;a.d=6;b.a=3;b.d=3;a.pa=a.pd=b.pa=b.pd=0})()`);
ok('Melody forces the unit that dies to the Venomous Eel and leaves the Eel alive (the 1/6, not the 3/3)',R(`(planScore(G.e.hand[0])||{}).t===${C(m1)}`));
ok('Melody text',R('D.melody[6]')=='Target opposing army member must attack next turn.'&&R('TXT.melody')==R('D.melody[6]'));
ok('every opening card has Ward (Song, Cave Mouth, Black Ship included)',['canto','mouth','blackship'].every(k=>R(`has(mk('${k}'),'w')&&/^Ward\\./.test((FOE['${k}']&&FOE['${k}'].t)||D['${k}'][6])`)));
setup('ody');put('canto','e');ok('the Trojan Sapper can no longer target the Song',!R(`PEND.sapper.has(G.p,G.e)`));
console.log(f?'FAILS '+f:'ALL OK')
