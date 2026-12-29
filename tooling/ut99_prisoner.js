// ut99_prisoner: the Prisoner's own cards, the Crooked Knucklebone and the life he owes you (patch_prisoner)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};


const fg=(h='ody')=>R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=20;G.act=3;G.fi=1;G.rt[1]=0;G.phase='main';FTF='p';fight();if(G.phase=='enemy')startP();G.phase='main';G.e.bf=[];G.p.bf=[];G.e.life=30;G.p.mana=9;render();var aA`);
const put=(id,s='p',m='')=>R(`aA=mk('${id}');enter(G.${s},aA);aA.sick=0;${m};aA`),cast=(id,t='0')=>R(`(()=>{const c=mk('${id}');G.p.hand.push(c);cast(c,${t})})()`);
ok('six cards, texts, lore, rarity, none in a pool or offer',R(`PRALL.length==6&&PRALL.every(k=>D[k]&&D[k][6]&&LORE[k]&&LB.cards[k]&&EVO.has(k)&&RAR[k]=='R')`)&&['ody','odin','wukong','thoth'].every(h=>R(`(setChar('${h}'),PRALL.every(k=>!POOL.includes(k))&&[...Array(300)].every(()=>mkOffers({C:1,xU:1,R:3,L:1},3).every(k=>!PRALL.includes(k))&&!PRALL.includes(mkRandOf('R'))))`)));
// Autolycus
fg();put('prauto');R(`var xU=aA.u,xH=G.e.hand.length,xM=G.p.hand.length;G.cmb={side:'p',atk:[xU],blk:{},bx:{},tg:{}};resolve()`);ok('Autolycus: 4 damage, takes a card, it costs 0, the opponent has one less',R('G.e.life')==26&&R('G.e.hand.length==xH-1')&&R('G.p.hand.length==xM+1')&&R('cost(G.p.hand.at(-1))')==0);
fg();put('prauto');put('sheep','e');R(`var xU=G.p.bf[0].u,xH=G.e.hand.length;G.cmb={side:'p',atk:[xU],blk:{[xU]:G.e.bf[0].u},bx:{},tg:{}};resolve()`);ok('Autolycus: blocked, he takes nothing',R('G.e.hand.length==xH'));
fg();put('prauto');R(`G.e.hand=[];var xM=G.p.hand.length;G.cmb={side:'p',atk:[aA.u],blk:{},bx:{},tg:{}};resolve()`);ok('Autolycus: an empty hand is safe',R('G.p.hand.length==xM'));
fg();R(`var h0=G.p.hand.length,m0=G.p.mana`);cast('prshare');ok("The Raiders' Share: free, 2 mana, 2 cards",R('G.p.mana==m0+2&&G.p.hand.length==h0+2'));
// Vargr
fg('odin');put('prvarg');R(`chk();G.p.life-=5;chk()`);ok('Vargr: 5 lost, 5 dealt',R('G.e.life')==25);R(`chk();chk()`);ok('Vargr: only once',R('G.e.life')==25);R(`G.p.life+=3;chk();G.p.life-=1;chk()`);ok('Vargr: gaining life is nothing, the next loss counts again',R('G.e.life')==24);
R(`var a=G.e.life;bt('bp')`);ok('Vargr: paying life for mana counts',R('a-G.e.life')>=1);
fg('odin');put('prvarg');put('prvarg','e');R(`chk();G.p.life-=4;chk();chk()`);ok('Vargr against Vargr: no endless exchange',R('G.e.life')==26&&R('G.p.life')==16);
fg('odin');put('prvarg','p');put('mpill','e');put('mpill','e');R(`chk();var V9=G.p.bf[0],x9=G.e.bf[0],y9=G.e.bf[1];G.cmb={side:'e',atk:[x9.u,y9.u],blk:{[x9.u]:V9.u},bx:{},tg:{}};var l0=G.p.life,e0=G.e.life;resolve()`);ok('Vargr: falls in the same blow and still strikes back',!R('G.p.bf.some(c=>c.id=="prvarg")')&&R('l0-G.p.life')>0&&R('e0-G.e.life==l0-G.p.life'));
fg('odin');put('prvarg');R(`chk();G.e.life=3;G.p.life-=20;chk()`);ok('Vargr: your death blow can kill them first',['kleos','victory'].includes(R('G.phase')));
fg('odin');R('chk();G.p.life-=5;chk()');ok('no Vargr, no damage',R('G.e.life')==30);
// the Careful Knots
fg('odin');put('mpill','e');cast('prknots','G.e.bf[0]');ok('The Careful Knots: tapped',R('G.e.bf[0].tap')==1);R(`for(let i=0;i<6;i++){for(const c of G.e.bf){if(c.frz)c.frz--;else c.tap=0}G.e.bf[0].tap=0;sweep()}`);ok('The Careful Knots: never gets up',R('G.e.bf[0].tap')==1);R(`var c=G.e.bf.pop();enter(G.e,c)`);ok('The Careful Knots: free again once it has left',R('G.e.bf[0].tap')==0&&!R('G.e.bf[0].tied'));
// The One Under the Rock, The Peeled Seal
fg('wukong');put('prrock');R(`upkeep(G.p,G.e);upkeep(G.p,G.e)`);ok('The One Under the Rock: +1/+1 each turn',R('pwr(G.p.bf[0])')==4&&R('th(G.p.bf[0])')==6);R('upkeep(G.e,G.p)');ok('  not on the opponent\'s',R('pwr(G.p.bf[0])')==4);
fg('wukong');R(`var h0=G.p.hand.length;G.p.mo=0;G.p.flw=0`);cast('prseal');ok('The Peeled Seal: 2 cards, Momentum up by 1',R('G.p.hand.length==h0+2')&&R('G.p.mo')==1);
// the life he owes
fg();R(`G.owe=1;G.p.life=-4;chk()`);ok('the debt: you stay at 1, once',R('G.p.life')==1&&R('G.owe')==2&&R('G.phase')=='main');R(`G.p.life=0;chk()`);ok('the debt: the second time you fall',R('G.phase')=='lost');
fg();R(`G.owe=1;G.p.bf.push(mk('dint'));G.p.life=0;chk()`);ok('the debt: a card that saves you goes first',R('G.p.life')==5&&R('G.owe')==1);
fg();R(`G.owe=1;G.p.life=0;G.e.life=0;chk()`);ok('the debt: not spent when they fall too',R('G.owe')==1&&R('G.phase')!='lost');
fg('odin');put('prvarg');R(`G.owe=1;chk();G.p.life=5;chk();G.e.life=30;G.p.life-=9;chk()`);ok('the debt and Vargr: 9 lost is 9 dealt, you stand at 1',R('G.p.life')==1&&R('G.e.life')==21);
ok('the debt is in the save',R(`JSON.parse(JSON.stringify(G)).owe`)==2);
// the Crooked Knucklebone
{let ch=0,same=0,bad=0;for(let i=0;i<120;i++){R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.fi=1;G.rt[1]=0;FTF=null;var _g=ftGo;ftGo=()=>{};try{fight()}finally{ftGo=_g}`);const n=()=>R('[G.fst,G.p.hand.length,G.e.hand.length,G.p.hand.length+G.p.deck.length,G.e.hand.length+G.e.deck.length].join()').split(',');const a=n();if(R('prMay()'))bad++;R('G.knu=1');if(!R('prMay()'))bad++;const w=R('ftAgain()'),b=n();if(R('prMay()'))bad++;if(w!=a[0])ch++;else same++;const d=b[0]=='p'?[0,1]:[1,0];if(b[0]!=w||+b[1]-+b[2]!=(+a[1]-+a[2])+(w==a[0]?0:w=='p'?-2:2)||a[3]!=b[3]||a[4]!=b[4])bad++}
 ok(`the knucklebone: once a fight, the extra card changes hands, no card lost (${ch} changed, ${same} the same)`,bad==0&&ch>20&&same>20)}
{let bad=0,ch=0;for(let i=0;i<60;i++){R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.ftk={hands:1,spin:1};G.fi=1;G.rt[1]=0;G.knu=1;FTF=null;var _g=ftGo;ftGo=()=>{};try{fight()}finally{ftGo=_g}`);const d=()=>R('G.p.hand.length-G.e.hand.length'),want=()=>R('G.fst')=='p'?0:2,base=d()-want(),w0=R('G.fst');R('ftAgain()');if(R('G.fst')!=w0)ch++;if(d()-want()!=base)bad++}ok(`the knucklebone keeps to the Fates' gifts: 2 more cards going second, none for an opponent who does (${ch} changed)`,bad==0&&ch>8)}
R(`setChar('ody');G=null;newRun();G.knu=1;G.fst='p';G.fto=70;G.turn=0;G.rsp=0;G.tut={i:0}`);ok('the knucklebone: not in lessons',!R('prMay()'));
console.log(f?f+' FAILED':'ALL OK '+n);process.exit(f?1:0)
