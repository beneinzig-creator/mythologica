// patch_heroflow (Dec 2026): Thoth's Spirits fly; House of Gold equips items played from hand for free;
// Odin: flat Blood price, Frenzy Bulldoze, Gates of Valhalla; Odysseus: Aegis cantrip, Shield-Push, Temple Acolyte
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,document:{getElementById:()=>({}),querySelector:()=>null}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=(ch='thoth')=>R(`setChar('${ch}');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.p.hand=[];G.p.bf=[];G.p.mana=30;G.e.bf=G.e.bf.filter(x=>!isC(x))`);
const put=(id,s='p',bf)=>R(`(()=>{const c=mk('${id}');${bf?`c.sick=0;enter(G.${s},c)`:`G.${s}.hand.push(c)`};return c.u})()`);
const card=u=>`[...G.p.bf,...G.e.bf,...G.p.hand].find(x=>x.u==${u})`;
// Spirits fly
setup();const s1=put('gpriest','p',1);R(`cast(mk('dcut'),${card(s1)})`);
ok('Spirit has Flying and still can\'t block',R(`cr(G.p).some(x=>x.part=='ba'&&has(x,'f')&&has(x,'n'))`));
ok('Body has no Flying',R(`cr(G.p).some(x=>x.part=='ka'&&!has(x,'f'))`));
// House of Gold is a starting card instead of the Medjay
ok('House of Gold is a Thoth starting card; Medjay is in the pool',R(`CHARS.thoth.staples.includes('tgold')&&!CHARS.thoth.staples.includes('tmedj')&&CHARS.thoth.pool.includes('tmedj')`));
// without House of Gold: equipping the Scarab costs 1
setup();const w1=put('gpriest','p',1);const sc=put('tscar');R(`cast(${card(sc)})`);
ok('without House of Gold: Scarab Amulet costs 1 to equip',R(`eqCost(${card(sc)},G.p)`)==1);
// with House of Gold: free, once
setup();const w2=put('gpriest','p',1);const hg=put('tgold');R(`cast(${card(hg)})`);const sc2=put('tscar');R(`cast(${card(sc2)})`);
ok('with House of Gold: Scarab played from hand equips for free',R(`eqCost(${card(sc2)},G.p)`)==0);
R('G.p.mana=5');R(`thWear(${card(sc2)},${card(w2)},G.p)`);ok('equipping it costs no mana',R('G.p.mana')==5&&R(`(${card(sc2)}).on`)==w2);
R(`(${card(sc2)}).on=0`);ok('after the free equip, moving it costs the normal 1',R(`eqCost(${card(sc2)},G.p)`)==1);
// a Name from Sunder is not "played from hand": not free
const t2=put('snake','p',1);R(`cast(mk('dcut'),${card(t2)})`);ok('a Name (from Sunder) is not made free by House of Gold',R(`eqCost(G.p.bf.find(x=>x.ren),G.p)`)==1);
// ---- Odin ----
setup('odin');R("G.p.life=30;G.p.max=30;G.p.mana=0");
const pays=[];for(let i=0;i<4;i++){R("G.p.bp=0;G.p.life=30");R("bloodPrice()");pays.push(30-R('G.p.life'))}
ok('Blood price is a flat 2: '+pays.join(','),pays.join()=='2,2,2,2');
ok('curve: Bear-Shirt 2, Wolf-Coat 2, Raven Banner 3, Herald 3, Housecarl 3',R("[D.bsrk[1],D.wulf[1],D.rfly[1],D.odn[1],D.huscl[1]].join()")=='2,2,3,3,3');
// Frenzy does not give Bulldoze (Ben: too odd)
setup('odin');const bz=put('wulf','p',1);const ho=put('hird','p',1);R("G.p.life=30;G.p.max=30;rgSync(G.p)");
ok('no Bulldoze at Rage 0',!R(`has(${card(bz)},'b')`));
R("G.p.life-=6;rgSync(G.p)");ok('Frenzy (Rage 6): still no Bulldoze',!R(`has(${card(bz)},'b')`));
// Gates of Valhalla
setup('odin');R("G.hfMine=1");put('vgate','p',1);const d1=put('hird','p',1),d2=put('hird','p',1),d3=put('hird','p',1);R("G.p.mana=0");
R(`[${d1},${d2},${d3}].forEach(u=>{const c=G.p.bf.find(x=>x.u==u);c.dmg=9});sweep()`);
ok('Gates of Valhalla: +1 mana per death on your turn, at most 2',R('G.p.mana')==2);
setup('odin');R("G.hfMine=0");put('vgate','p',1);const d4=put('hird','p',1);R("G.p.mana=0");R(`(${card(d4)}).dmg=9;sweep()`);
ok('…and nothing on the opponent\'s turn',R('G.p.mana')==0);
ok('Gates of Valhalla is in Odin\'s pool',R("CHARS.odin.pool.includes('vgate')&&RAR.vgate=='U'&&TAG.vgate=='V'"));
// ---- Odysseus ----
setup('ody');const tg=put('spear','p',1);const ae=put('aegis');R("G.p.deck=[mk('sailor')]");const h0=R('G.p.hand.length');
R(`cast(${card(ae)},${card(tg)})`);ok('Aegis Blessing costs 1, gives +2/+2 and draws',R('D.aegis[1]')==1&&R(`pwr(${card(tg)})`)==3&&R('G.p.hand.length')==h0);
setup('ody');const ph=put('hopl','p',1);const ra=put('sailor','p',1);R(`(${card(ph)}).def=1`);const p0=R(`pwr(${card(ph)})`);const sp=put('push');R(`cast(${card(sp)})`);
ok('Shield-Push: the Phalanx leaves defense form with +3/+0 and Bulldoze',R(`(${card(ph)}).def`)==0&&R(`pwr(${card(ph)})`)==3+3&&R(`has(${card(ph)},'b')`));
ok('…non-Phalanx untouched',!R(`has(${card(ra)},'b')`));
R("G.turn++");ok('…and the Bulldoze ends with the turn',!R(`has(${card(ph)},'b')`));
setup('ody');const ac=put('acol');R(`cast(${card(ac)})`);ok('Temple Acolyte brings a Camp Follower',R("G.p.hand.some(x=>x.id=='camp')")&&R("G.p.bf.some(x=>x.id=='acol')"));
ok('the new Odysseus cards are in his pool',R("['push','acol'].every(x=>CHARS.ody.pool.includes(x))"));
// Aspis Wall: life loss at end of turn if you didn't attack
setup('ody');put('wall','p',1);const aw1=put("hopl","p",1),aw2=put("gate","p",1),aw3=put("hopl","p",1);R(`(${card(aw1)}).def=1;(${card(aw2)}).def=1`);
const hp0=R(`pwr(${card(aw1)})`);ok("Aspis Wall gives no stats now",hp0==R(`pw(${card(aw1)})`)+2);
R("G.atkd=0");let el=R('G.e.life');R("thEnd(G.p)");ok('Aspis Wall: no attack, 2 Phalanx in defense form: they lose 2',el-R('G.e.life')==2);
R("G.atkd=1");el=R('G.e.life');R("thEnd(G.p)");ok('…and also after you attacked (patch_odyflow)',el-R('G.e.life')>0);
// Phalanx Doctrine: Steadfast for Phalanx only
setup('ody');put('doct','p',1);const ds1=put('hopl','p',1),ds2=put('sailor','p',1);
ok('Phalanx Doctrine no longer gives Steadfast (patch_odyflow: +2 power in attack form)',!R(`has(${card(ds1)},'s')`)&&!R(`has(${card(ds2)},'s')`));
R(`(${card(ds1)}).def=1`);ok('…and no defense-form stat bonus beyond Phalanx\'s own',R(`pwr(${card(ds1)})`)==R(`pw(${card(ds1)})`)+2&&R(`th(${card(ds1)})`)==R(`D.hopl[4]`)+2);
// Frenzy: top step of Battle-rage, plus Egil / Ulf / Berserkergang
setup('odin');const fb=put('wulf','p',1),fh=put('hamr','p',1),fe=put('egil','p',1);R("G.p.life=30;G.p.max=30;rgSync(G.p)");
const frb0=R(`pwr(${card(fb)})`),frh0=R(`pwr(${card(fh)})`),fre0=[R(`pwr(${card(fe)})`),R(`th(${card(fe)})`)];
R("G.p.life-=3;rgSync(G.p)");ok('Wounded: Battle-rage +2',R(`pwr(${card(fb)})`)==frb0+2);
R("G.p.life-=3;rgSync(G.p)");ok('Frenzy: Battle-rage +3',R(`pwr(${card(fb)})`)==frb0+3);
ok('Frenzy: no bonus without Battle-rage (Hamramr gets only its Wounded +2)',R(`pwr(${card(fh)})`)==frh0+2);
ok('Egil in a Frenzy: +3 Battle-rage and +2/+2',R(`pwr(${card(fe)})`)==fre0[0]+5&&R(`th(${card(fe)})`)==fre0[1]+2);
const fu=put('ulfk','p',1);ok('Ulf in a Frenzy: other Battle-rage members +1/+1',R(`pwr(${card(fb)})`)==frb0+4&&R(`pwr(${card(fh)})`)==frh0+2);
const frt0=R(`(${card(fh)}).ta||0`);const bg=put('rage');R(`cast(${card(bg)})`);ok('Berserkergang in a Frenzy: +7/+0',R(`(${card(fh)}).ta`)-frt0==7);
console.log(f?'FAILED '+f:'ALL OK');process.exitCode=f?1:0;
