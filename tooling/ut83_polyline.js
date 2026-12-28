// patch_poly (Dec 2026): the Polyphemus AI plays Ben's line: Brute, then Club + equip + attack, then offer for Polyphemus
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const ctx=vm.createContext({window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},document:{getElementById:()=>({}),querySelector:()=>null}});
ctx.globalThis=ctx;vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
/* the opponent's whole turn: a body nothing can block attacks first and is offered after combat (patch_aiafter) */
const full=async()=>{await R('enemyTurn()');if(R('G.phase')=='blockP'){R('resolve()');for(let k=0;k<80&&R('G.phase')!='main';k++)await new Promise(r=>setImmediate(r))}};
(async()=>{
const poly=()=>R(`setChar('ody');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[2,0,1,3,4,5];fight();G.p.life=20;G.p.bf=[];G.p.hand=[];G.e.bf=[mk('mouth')];G.e.hand=[];G.e.deck=[mk('sheep'),mk('sheep'),mk('sheep'),mk('sheep'),mk('sheep')]`);
poly();ok('fight is Polyphemus',R('G.e.nm').includes('Polyphemus')&&R("G.e.bf.some(x=>isId(x,'mouth'))"));
// turn 2: a Brute from last turn, a Club and a Sheep in hand, 2 mana: Club, equip, attack
R(`(()=>{const b=mk('brute');enter(G.e,b);b.sick=0;G.e.hand=[mk('club'),mk('sheep')]})()`);
await full();
const br=R("JSON.stringify((()=>{const b=G.e.bf.find(x=>isId(x,'brute'));return{club:amOf(b).length,pw:pwr(b),bz:kw(b,'b'),att:b.att||0}})())");
console.log('   brute after turn 2:',br,'| hand:',R("G.e.hand.map(c=>c.id).join()"));
const B=JSON.parse(br);ok('turn 2: the Club is played and equipped to the Brute',B.club==1);ok('the Brute is a 5-power Bulldozer',B.pw>=5&&B.bz);ok('the Brute attacks',B.att==1);
// turn 4: Elder in play, Polyphemus in hand, 2 mana: offer the Elder (3) and bring out Polyphemus
poly();R(`(()=>{const e=mk('elder');enter(G.e,e);e.sick=0;const s=mk('sheep');enter(G.e,s);s.sick=0;G.e.hand=[mk('poly')]})()`);
await full();
ok('turn 4: Polyphemus comes out ('+R("cr(G.e).map(x=>x.id).join()")+')',R("G.e.bf.some(x=>isId(x,'poly'))"));

// patch_ailow: a Brute beaten down to 2/1 is offered when its mana buys a play
poly();R(`(()=>{const b=mk('brute');enter(G.e,b);b.sick=0;b.dmg=3;G.e.hand=[mk('elder')]})()`);ok('Brute offers for 2',R('D.brute[9]')==2);
R('enemyTurn=enemyTurn');R(`G.e.mana=1`);ok('aiLow sees the 2/1 Brute',R(`aiLow(G.e.bf.find(x=>isId(x,'brute')))`));
ok('it is offered to afford the Elder',R('aiRush(G.e)')==1&&!R(`G.e.bf.some(x=>isId(x,'brute'))`)&&R('G.e.mana')==3);
poly();R(`(()=>{const b=mk('brute');enter(G.e,b);b.sick=0;b.dmg=1;G.e.hand=[mk('elder')];G.e.mana=1})()`);ok('a healthy 2/3 Brute is not salvaged',!R('aiSalvage(G.e,{})'));
// every AI: an opponent without a playbook (Wukong's Red Boy) salvages a low army member too
R(`setChar('wukong');newRun();for(let i=0;i<11;i++)pickDraft(0);G.elt=0;G.boss=0;G.fi=0;G.rt=[0,1,2,3,4,5];fight();`);const nm=R('G.e.nm');
R(`(()=>{G.e.bf=G.e.bf.filter(x=>!isC(x));const u=mk('brute');enter(G.e,u);u.sick=0;u.dmg=3;G.e.hand=[mk('elder')];G.e.mana=1})()`);
ok('no-playbook opponent ('+nm+', playbook: '+R('aiTr(G.e)')+') offers a low army member for a play',R('aiRush(G.e)')==1&&R('G.e.mana')==3);
// Ben: keep a low army member whose ability is still working for it
poly();R(`(()=>{const s=mk('song');enter(G.e,s);s.sick=0;s.dmg=s.d-1;G.e.hand=[mk('elder')];G.e.mana=1})()`);
ok('a Song-Caller at 1 health (it draws whenever you attack) is kept',R(`aiKeep(G.e.bf.find(x=>isId(x,'song')))`)&&!R('aiSalvage(G.e,{})'));
poly();R(`(()=>{const s=mk('scout');enter(G.e,s);s.sick=0;s.dmg=1;G.e.hand=[mk('elder')];G.e.mana=1})()`);
ok('a Siren Scout at 1 health (its ability was on entering) is offered',!R(`aiKeep(G.e.bf.find(x=>isId(x,'scout')))`)&&R('aiSalvage(G.e,{})')==1);
poly();R(`(()=>{const w=mk('warden');enter(G.e,w);w.dmg=w.d-1})()`);ok('a Warden with nothing to buff is not kept',!R(`aiKeep(G.e.bf.find(x=>isId(x,'warden')))`));
R(`FOE.warden.aura=x=>[0,1];enter(G.e,mk('shade1'))`);ok('an army member whose aura buffs another is kept',R(`aiKeep(G.e.bf.find(x=>isId(x,'warden')))`)==1);
// offering order for Polyphemus: Cheese first, then Sheep, Scouts, then the Elder
poly();R(`(()=>{for(const id of ['elder','cscout','sheep']){const u=mk(id);enter(G.e,u);u.sick=0}G.e.hand=[mk('poly'),mk('cheese')]})()`);
await full();const left=R("cr(G.e).map(x=>x.id).join()");
ok('Cheese eaten, one Sheep offered, Polyphemus out; Elder and Scout stay ('+left+')',R("G.e.bf.some(x=>isId(x,'poly'))")&&left.includes('elder')&&left.includes('cscout')&&R("G.e.gy.some(x=>isId(x,'sheep'))"));
poly();R(`(()=>{for(const id of ['elder','cscout','sheep']){const u=mk(id);enter(G.e,u);u.sick=0}G.e.hand=[mk('poly')]})()`);
await full();const l2=R("cr(G.e).map(x=>x.id).join()");
ok('no Cheese: Sheep then Scout go, the Elder stays ('+l2+')',R("G.e.bf.some(x=>isId(x,'poly'))")&&l2.includes('elder'));
// a Sly Imp at 1 health holding your card is kept (patch_lokiimp)
poly();R(`(()=>{const i=mk('imp');enter(G.e,i);i.dmg=i.d-1;G.imh=G.imh||[];G.imh.push({iu:i.u,c:mk('spear'),own:'p'})})()`);
ok('a 1-health Sly Imp holding a card is kept',R(`aiKeep(G.e.bf.find(x=>isId(x,'imp')))`)==1);
console.log(f?'FAILS '+f:'ALL OK')})();
