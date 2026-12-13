// Runes + Valhalla rework (Dec 13 2026): healing never lowers Rage; 14 Runes; Rune support; Valhalla heals, returns and flies
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,document:{getElementById:()=>({}),querySelector:()=>null}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const setup=()=>R(`setChar('odin');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();G.phase='main';G.hfMine=1;G.p.hand=[];G.p.bf=[];G.p.mana=30;G.p.max=30;G.p.life=20;G.e.bf=[];G.e.life=30;rgSync(G.p);rgSync(G.e)`);
const put=(id,s='p',bf)=>R(`(()=>{const c=mk('${id}');${bf?`c.sick=0;G.${s}.bf.push(c)`:`G.${s}.hand.push(c)`};return c.u})()`);
const C=u=>`[...G.p.bf,...G.e.bf,...G.p.hand,...G.p.gy,...G.p.deck].find(x=>x.u==${u})`;
const play=id=>{const u=put(id);R(`cast(${C(u)})`);return u};
const deck=ids=>R(`G.p.deck=${JSON.stringify(ids)}.map(id=>mk(id))`);

// Rage: healing never lowers it
setup();R(`G.p.life-=5;rgSync(G.p);G.p.life+=4;rgSync(G.p)`);ok('healing leaves Rage at 5',R('G.p.rage')==5);
ok('no "lower your Rage" text left',!R(`Object.keys(D).some(k=>/lower (your )?Rage/.test(D[k][6]||''))`));

// pool shape
ok('14 Runes in Odin\'s pool',R(`CHARS.odin.pool.filter(x=>RUNES.includes(x)).length`)==14);
ok('Runes family is 24 cards',R(`CHARS.odin.pool.filter(x=>TAG[x]=='H').length`)==24);
ok('Raven Banner and Valhalla Initiate are out',!R(`CHARS.odin.pool.includes('rfly')||CHARS.odin.pool.includes('vinit')`));
ok('Seidr Hex and Tyr are neutral, Blot Bowl is a Berserker card',R(`!TAG.seid&&!TAG.tyr&&TAG.blot=='B'&&TAG.skal=='V'&&TAG.fylg=='V'`));

// Fehu
setup();put('fehu','p',1);R(`G.p.mana=1;thEnd(G.p)`);ok('Fehu: 1 life lost with mana left',R('G.p.life')==19);
R(`G.p.mana=0;thEnd(G.p)`);ok('Fehu: nothing with no mana left',R('G.p.life')==19);
// Uruz
setup();put('ruru','p',1);const ua=put('bsrk','p',1);R(`G.cmb={side:'p',atk:[${ua}],blk:{},tg:{}};resolve()`);ok('Uruz: unblocked attacker grows +1/+1',R(`pw(${C(ua)})`)==3||R(`${C(ua)}.pa`)==1);
// Ansuz
setup();put('ansu','p',1);const an=put('hird','p',1);ok('Ansuz: army has Rally',R(`has(${C(an)},'y')`));
// Othala
setup();put('othala','p',1);R(`G.p.gy=[mk('hird'),mk('odn')];G.p.odT=G.turn;thEnd(G.p)`);ok('Othala: most expensive returns to hand',R(`G.p.hand.some(x=>x.id=='odn')`));
setup();put('othala','p',1);R(`G.p.gy=[mk('odn')];thEnd(G.p)`);ok('Othala: nothing if no death this turn',R('G.p.hand.length')==0);
// Tiwaz
setup();put('tiwa','p',1);const tf=put('thrl','p',1);const te=put('hird','e',1);put('thrl','e',1);R(`offer(G.p,${C(tf)})`);ok('Tiwaz: offering taps their strongest',R(`${C(te)}.tap&&${C(te)}.frz`));
// Hagalaz
setup();put('hagl','p',1);const h1=put('thrl','p',1),h2=put('thrl','e',1);R(`upkeep(G.p,G.e)`);ok('Hagalaz: 1 damage to both armies',R(`${C(h1)}.dmg==1&&${C(h2)}.dmg==1`));
// Rune of Eir
setup();put('reir','p',1);const r1=put('thrl','p',1);const base=R(`D.thrl[4]`);ok('Rune of Eir: +0/+2',R(`th(${C(r1)})`)==base+2);
R(`G.p.life-=4;rgSync(G.p)`);ok('Rune of Eir: +0/+3 while Wounded',R(`th(${C(r1)})`)==base+3);
// Algiz
setup();put('alg','p',1);R(`G.p.life-=5;rgSync(G.p)`);ok('Algiz: lose 5 → lose 3',R('G.p.life')==17);
R(`G.p.life-=5;rgSync(G.p)`);ok('Algiz: only once per turn',R('G.p.life')==12);
// Raidho
setup();put('rraid','p',1);const rd=play('hird');ok('Raidho: first army member can attack now',R(`canAtk(${C(rd)})`));
const rd2=play('hird');ok('Raidho: only the first',!R(`canAtk(${C(rd2)})`));
// Naudiz
setup();put('rnaud','p',1);const nu=put('odn');ok('Naudiz: no discount when not Wounded',R(`cost(${C(nu)})`)==4);
R(`G.p.life-=4;rgSync(G.p)`);ok('Naudiz: 1 less while Wounded',R(`cost(${C(nu)})`)==3);R(`cast(${C(nu)})`);const nu2=put('odn');ok('Naudiz: only the first card',R(`cost(${C(nu2)})`)==4);
// Kenaz
setup();put('rkena','p',1);put('fehu','p',1);put('alg','p',1);const kb=put('odn','e',1);put('thrl','e',1);R(`upkeep(G.p,G.e)`);ok('Kenaz: 3 Runes → 3 damage to their strongest',R(`${C(kb)}.dmg`)==3);
// Gebo
setup();put('rgebo','p',1);deck(['hird','hird']);R(`bpHooks(G.p);bpHooks(G.p)`);ok('Gebo: one card per turn from Blood price',R('G.p.hand.length')==1);
// Berkano
setup();put('rberk','p',1);R(`upkeep(G.p,G.e)`);ok('Berkano: a Thrall enters the army',R(`cr(G.p).some(x=>x.id=='thrl')`));
put('hird','p',1);put('hird','p',1);R(`upkeep(G.p,G.e)`);ok('Berkano: not with 3 army members',R(`cr(G.p).length`)==3);
// Isa
setup();put('risa','p',1);R(`enter(G.e,mk('hird'))`);ok('Isa: opposing army members enter tapped',R(`cr(G.e)[0].tap`)==1);
R(`enter(G.p,mk('hird'))`);ok('Isa: not your own',!R(`cr(G.p)[0].tap`));

// support
setup();deck(['hird','fehu','hird','alg','hird']);play('hgod');ok('Hanged God: fetches 2 Runes',R(`G.p.hand.filter(isRune).length`)==2);
setup();deck(['fehu','hird']);play('scrb');ok('Rune-Scribe: fetches a Rune',R(`G.p.hand.some(x=>x.id=='fehu')`));
setup();deck(['hagl','hird']);play('volv');ok('Volva: a Rune into play and 2 damage',R(`G.p.bf.some(x=>x.id=='hagl')`)&&R('G.p.life')==18);
setup();deck(['fehu','hird','hird','hird']);play('hugi');ok('Huginn: no Rune in top 3 → draws',R('G.p.hand.length')==1&&R(`G.p.hand[0].id`)=='hird');
setup();deck(['hird','fehu','hird']);play('hugi');ok('Huginn: takes the Rune from the top 3',R(`G.p.hand.some(x=>x.id=='fehu')`)&&R('G.p.deck.length')==2);
setup();const mu=put('muni','p',1);put('fehu','p',1);put('alg','p',1);ok('Muninn: +2/+2 with 2 Runes',R(`pwr(${C(mu)})`)==4&&R(`th(${C(mu)})`)==5);
setup();put('fehu','p',1);deck(['hird','hird','hird']);play('hrav');ok('Hrafnagud: draws 1 per Rune',R('G.p.hand.length')==1);
setup();put('rser','p',1);play('fehu');ok('Rune-Carver: a Rune deals 1',R('G.e.life')==29);
setup();put('bragi','p',1);const bf=put('fehu'),bh=put('hird');ok('Bragi: Runes cost 1 less, others not',R(`cost(${C(bf)})`)==0&&R(`cost(${C(bh)})`)==D_h());
function D_h(){return R('D.hird[1]')}
setup();put('ygg','p',1);put('fehu','p',1);put('alg','p',1);const yg=put('thrl','p',1);ok('Yggdrasil: +2/+2 with 2 Runes',R(`pwr(${C(yg)})`)==R('D.thrl[3]')+2);
setup();put('mimr','p',1);deck(['hird','fehu']);R(`upkeep(G.p,G.e)`);ok("Mimir's Well: top Rune to hand",R(`G.p.hand.some(x=>x.id=='fehu')`));
ok('lcost: no more Rune-Carver discount',R(`(()=>{G.p.bf.push(mk('rser'));return lcost(mk('fehu'))})()`)==2);

// Valhalla
const die=(u)=>R(`(()=>{const c=${C(u)};c.dmg=99;sweep()})()`);
setup();const e1=put('einw','p',1);die(e1);ok('Einherjar Warrior: +2 life on death (not Wounded)',R('G.p.life')==22);
setup();const s1=put('shmd','p',1);die(s1);ok('Shield-Maiden: +3',R('G.p.life')==23);
setup();const t1=put('thegn','p',1);deck(['hird']);die(t1);ok('Thegn: draws and +1',R('G.p.life')==21&&R('G.p.hand.length')==1);
setup();put('skal','p',1);put('vout','p',1);const sk=put('hird','p',1);die(sk);ok('Skaldic Bard + Valkyrie Outrider: +1 each per death',R('G.p.life')==22);
setup();const ei=put('eir','p',1);die(ei);ok('Eir: +3 when she dies (no self-trigger)',R('G.p.life')==23);
setup();put('ghall','p',1);const gh=put('hird','p',1);die(gh);ok('Hall of the Slain: +1 life while not Wounded',R('G.p.life')==21&&R('G.e.life')==29);
setup();R(`G.p.fl=4`);play('vmar');ok('Marshal the Dead: +4 life',R('G.p.life')==24);
setup();R(`G.p.fl=2`);play('host');ok('Host of Valhalla: +2 life',R('G.p.life')==22);
setup();R(`G.p.gy=[mk('odn')]`);play('vfea');ok('Feast of Heroes: +3 life',R('G.p.life')==23);
setup();R(`G.p.gy=[mk('hird'),mk('odn')]`);play('swan');ok('Swan-Maiden: priciest back to hand',R(`G.p.hand.some(x=>x.id=='odn')`)&&R(`D.swan[5]`).includes('f'));
setup();const sg=put('sigur','p',1),sv=put('thrl','e',1);R(`G.cmb={side:'p',atk:[${sg}],blk:{${sg}:${sv}},tg:{}};resolve()`);ok('Sigurd: kills a blocker → +3 life',R('G.p.life')==23);
ok('Valkyrie 2/3, Standard-Bearer 2/2, Skald 1/3',R(`D.valk[4]==3&&D.stdb[3]==2&&D.stdb[4]==2&&D.skld[4]==3`));
console.log(f?f+' FAILED':'all ok');process.exit(f?1:0);
