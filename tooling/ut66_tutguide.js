// patch_tutguide: in a lesson only the guide's next move works, and following it always wins.
// Random clicks (cards, targets, coins, stances, every button) are thrown at every lesson between the guide's moves. Each
// must be refused with the game unchanged, unless it is the move being asked for. Every lesson must then end in a win.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const tick=()=>new Promise(r=>setImmediate(r));
R('var NO=0;tutNo=()=>{NO++}');
const st=R(`var ST=()=>JSON.stringify([G.phase,G.turn,G.tut.s,G.p.life,G.e.life,G.p.mana,G.atkd,G.sel,G.tg,G.blk,G.cmb&&G.cmb.blk,!!G.mode,!!G.pend,[G.p.hand,G.p.bf,G.e.bf].map(L=>L.map(c=>[c.u,c.dmg,c.tap,c.def,c.on]))]);ST`)&&(()=>R('ST()'));
let seed=+process.env.SEED||11;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return (seed>>8)%n};
const ids=JSON.parse(R('JSON.stringify(TUT.map(L=>L.id))'));
(async()=>{
 const N=+process.argv[3]||3;let clicks=0,leaks=[],lost=[],skipped=[],open=[];
 for(const id of ids)for(let n=0;n<N;n++){R(`tutStart(TUT.findIndex(L=>L.id=='${id}'))`);const seen=new Set();
  for(let g=0;g<3000&&R('G.phase')!='tutend';g++){if(R('G.phase')=='enemy'){await tick();continue}
   seen.add(R('G.tut.s'));const w=JSON.parse(R('JSON.stringify(tutWant())'));
   if(!w){open.push(id+'#'+(R('G.tut.s')+1)+' '+R('G.phase'));R('tutAuto()');await tick();continue}
   const all=JSON.parse(R("JSON.stringify(['ef',...G.p.hand.map(c=>'h:'+c.u),...G.p.bf.flatMap(c=>['p:'+c.u,'o:'+c.u,'s:'+c.u,'spk:'+c.u]),...G.e.bf.map(c=>'e:'+c.u),...['atk','atkall','end','res','bp','cancel','pskip','tutnext','spkm','qs','tutskip','tutfree'].map(b=>'b:'+b)])"));
   for(let k=0;k<4;k++){const a=all[rnd(all.length)];if(w.includes(a))continue;clicks++;const s0=st(),n0=R('NO');
    R(a.startsWith('b:')?`bt('${a.slice(2)}')`:`hd('${a}')`);if(st()!=s0||R('NO')!=n0+1)leaks.push(id+'#'+(R('G.tut.s')+1)+' '+a)}
   R('tutGo()');await tick()}
  const len=R('TUT[G.tut.i].steps.length');if(!(R('G.phase')=='tutend'&&R('G.tut.won')==1))lost.push(id);
  for(let i=0;i<len;i++)if(!seen.has(i)&&!R(`!!TUT[G.tut.i].steps[${i}].when`))skipped.push(id+'#'+(i+1))}
 ok(`every wrong click is refused and changes nothing (${clicks} clicks, ${ids.length} lessons)${leaks.length?' LEAKS: '+[...new Set(leaks)].slice(0,12).join(', '):''}`,!leaks.length&&clicks>400);
 ok(`following the guide wins every lesson${lost.length?' LOST: '+lost.join():''}`,!lost.length);
 ok(`no step is skipped${skipped.length?': '+[...new Set(skipped)].join():''}`,!skipped.length);
 ok(`the guide always names a move${open.length?', but not at: '+[...new Set(open)].join('; '):''}`,!open.length);
 // ody3, the long fight, really is one
 const L3=R("TUT.findIndex(L=>L.id=='ody3')");R(`tutStart(${L3})`);const ev=[];let hits={};for(let g=0;g<3000&&R('G.phase')!='tutend';g++){if(R('G.phase')=='blockP')hits[R('G.turn')]=JSON.parse(R("JSON.stringify(G.cmb.atk.map(u=>{const T=G.p.bf.find(x=>x.u==G.cmb.tg[u]);return T?T.id+(T.tap?':tapped':''):'you'}))"));if(R('G.phase')!='enemy')R('tutGo()');await tick()}
 ok('ody3: the enemy attacks on turns 1, 2 and 3, tapped army members included',JSON.stringify(hits)=='{"1":["corsair:tapped","you"],"2":["thess:tapped"],"3":["you","you"]}');
 ok('ody3: you lose two army members and no life, and win on turn 5',R("['corsair','thess'].every(inGy)")&&R('G.p.life')==20&&R('G.turn')==5&&R('G.tut.won')==1);
 ok('only cards that already existed',R("!TUT.flatMap(L=>L.edeck).some(id=>['tdum','tblk','tbrute','tspear','tgiant'].includes(id))"));
 R('tutStart(0)');ok('no undo in a lesson',!R('uOK()'));ok('the turn never ends by itself in a lesson',R('(()=>{G.p.hand=[];return !idle()})()'));
 // never trap: if the asked-for card is gone, the guide moves on instead of locking the game
 R("tutStart(0);bt('tutnext');bt('tutnext');bt('tutnext');G.p.hand=G.p.hand.filter(c=>c.id!='spear');render()");ok('a step that can\'t be done is passed over',R('tutStep().id')=='corsair');
 R("tutStart(0);G.p.deck=[];render()");ok('an empty lesson deck refills',R('G.p.deck.length')>0);
 ok('every lesson\'s enemy plays and attacks from its first turn',R("TUT.every(L=>L.foe[1].play.length&&L.foe[1].atk.length)"));
 // runs are untouched
 R("G={...G,tut:null}");ok('outside lessons nothing is locked',R('tutWant()')===null&&R('tutFoe()')===null);
 console.log(f?'FAILS '+f:'ALL OK');process.exit(0)})();
