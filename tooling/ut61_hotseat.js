// ut61: Hot-seat duel (patch_hotseat). Setup, drafting for both seats, seat swaps at turn end and during combat
// (defender blocks, attacker gets the after-blocks window), round counting, win / draw / rematch, that the normal
// run's save is never touched, and random full games for all 16 hero pairings without errors.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
const app=el();
const ctx=vm.createContext({window:{},console,localStorage,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},
 MutationObserver:function(){this.observe=()=>{}},
 document:{getElementById:id=>id=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:el()}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
const RUN=JSON.stringify({v:1,U:5,G:{ch:'ody',fi:2,phase:'map',p:{recs:[{id:'spear',a:0,d:0,c:0,s:0,k:0,fl:0}]}}});
store.mythologica_run_v1=RUN;

// setup + random draft
R(`hsOpen();G.hs.fmt='quick';hsDo('h:0:ody');hsDo('h:1:odin');hsDo('mode:random')`);
ok('setup screen renders',R(`G.phase`)=='hsSetup'&&app.innerHTML.includes('Hot-seat duel'));
R(`hsDo('start')`);
ok('both decks drafted (15 cards each)',R(`G.hs.recs[0].length==15&&G.hs.recs[1].length==15`));
ok('Odysseus deck holds Odysseus cards, Odin deck Odin cards',R(`G.hs.recs[0].every(r=>CHARS.ody.pool.includes(r.id)||CHARS.ody.staples.includes(r.id))&&G.hs.recs[1].every(r=>CHARS.odin.pool.includes(r.id)||CHARS.odin.staples.includes(r.id))`));
ok('pass screen before the first turn',R(`G.phase=='hsPass'&&G.hs.pass.kind=='start'`)&&app.innerHTML.includes('Hand the device'));
const first=R('G.hs.first');
R(`hsDo('go')`);
ok('first player is G.p, in the main phase, turn 1',R(`G.phase=='main'&&G.p.seat==${first}&&G.turn==1`));
ok('first player: 4 + 1 draw; second player: 5 cards',R(`G.p.hand.length==5&&G.e.hand.length==5`));
ok('both at 20 life',R(`G.p.life==20&&G.e.life==20`));
ok('hero follows the active seat',R(`G.ch==G.hs.h[${first}]&&CH==G.ch`));
ok('message names the active player',R(`G.msg.startsWith(G.p.nm)`));
// end turn -> pass -> other seat
R(`bt0('end')`);
ok('end turn shows the pass screen for the other player',R(`G.phase=='hsPass'&&G.hs.pass.kind=='turn'&&G.hs.pass.seat==${1-first}`));
R(`hsDo('go')`);
ok('second player now G.p, still round 1',R(`G.phase=='main'&&G.p.seat==${1-first}&&G.turn==1&&G.p.hand.length==6`));
ok('hero switched with the seat',R(`G.ch==G.hs.h[${1-first}]`));
R(`bt0('end');hsDo('go')`);
ok('round 2 on the first player\'s next turn',R(`G.turn==2&&G.p.seat==${first}`));
// combat: attacker + defender
R(`var A=mk('hopl');A.sick=0;G.p.bf.push(A);var B=mk('thrl');B.sick=0;G.e.bf.push(B);G.sel=[A.u];G.atkd=0;bt0('atk')`);
ok('attack hands the device to the defender',R(`G.phase=='hsPass'&&G.hs.pass.kind=='block'&&G.p.seat==${1-first}`));
ok('from the defender\'s seat the attacker is the opponent',R(`G.cmb&&G.cmb.side=='e'&&G.e.bf.some(c=>c.u==A.u)`));
R(`hsDo('go')`);
ok('defender is on the block screen',R(`G.phase=='blockP'`));
R(`G.cmb.blk[A.u]=B.u;bt0('res')`);
ok('after blocks the attacker gets the device back',R(`G.phase=='hsPass'&&G.hs.pass.kind=='dmg'&&G.p.seat==${first}&&G.cmb.side=='p'`));
R(`hsDo('go')`);
ok('attacker is in the after-blocks window',R(`G.phase=='dmgP'`));
const bdmg0=R('B.dmg');
R(`bt0('res')`);
ok('combat resolves on the attacker\'s turn',R(`G.phase=='main'||G.phase=='hsPass'`)&&R('!G.cmb'));
ok('the block happened (Thrall took damage or died)',R(`B.dmg>${bdmg0}||!G.e.bf.includes(B)`));
ok('defender life unchanged by the blocked attack',R(`G.e.life==20`));
// unblocked attack hurts
R(`if(G.phase=='hsPass')hsDo('go');G.atkd=0;A.tap=0;G.sel=[A.u];bt0('atk');hsDo('go');bt0('res');hsDo('go');bt0('res')`);
ok('an unblocked attack hits the defender',R(`(G.p.seat==${first}?G.e:G.p).life<20`));
// win
R(`if(G.phase=='hsPass')hsDo('go');G.e.life=0;chk();render()`);
ok('opponent at 0 life ends the duel',R(`G.phase=='hsEnd'&&G.hs.win==G.p.seat`));
ok('score counts the win',R(`G.hs.score[G.hs.win]==1`));
ok('end screen renders',app.innerHTML.includes('wins!'));
const winner=R('G.hs.win');
R(`hsDo('rematch')`);
ok('rematch: loser goes first',R(`G.phase=='hsPass'&&G.hs.pass.kind=='start'&&G.hs.first==${1-winner}`));
R(`hsDo('go')`);
ok('rematch starts fresh at 20 life with the same decks',R(`G.p.life==20&&G.e.life==20&&G.p.deck.length+G.p.hand.length==15`));
R(`G.p.life=0;G.e.life=0;chk()`);
ok('both at 0 is a draw',R(`G.phase=='hsEnd'&&G.hs.win==-1`));
// draft mode passes the device between drafts
R(`hsDo('setup');hsDo('mode:draft');hsDo('start')`);
ok('draft mode: pass screen before Player 1 drafts',R(`G.phase=='hsPass'&&G.hs.pass.kind=='draft'&&G.hs.pass.seat==0`));
R(`hsDo('go')`);
ok('Player 1 drafts on the normal draft screen',R(`G.phase=='draft'&&G.dr.mode=='start'&&G.dr.off.length==3`));
R(`for(let i=0;i<11;i++)pickDraft(0)`);
ok('after 11 picks the device goes to Player 2',R(`G.phase=='hsPass'&&G.hs.pass.kind=='draft'&&G.hs.pass.seat==1&&G.hs.recs[0].length==15`));
R(`hsDo('go');for(let i=0;i<11;i++)pickDraft(0)`);
ok('after Player 2 drafts, the duel is ready',R(`G.phase=='hsPass'&&G.hs.pass.kind=='start'&&G.hs.recs[1].length==15`));
ok('the saved run was never touched',store.mythologica_run_v1===RUN);

// random full games for every pairing: play cards, attack with everything, no blocks
const heroes=R('Object.keys(CHARS)');let errs=[],games=0,ends=0;
for(const a of heroes)for(const b of heroes){for(let g=0;g<3;g++){games++;
 try{R(`hsOpen();G.hs.h=['${a}','${b}'];G.hs.mode='random';hsDo('start');hsDo('go')`);
  for(let t=0;t<80&&R(`G.phase`)!='hsEnd';t++){
   R(`(function(){const p=G.p;for(let k=0;k<6;k++){const c=p.hand.find(x=>{const d=D[x.id];return cost(x)<=p.mana&&d[2]!='I'&&!(d[2]=='S'&&/target|offer one|choose|return/i.test(TXT[x.id]||d[6]))&&!AMU[x.id]&&(d[2]!='C'||cr(p).length<AM())});if(!c)break;
     try{cast(c,null)}catch(e){throw new Error('cast '+c.id+': '+e.message)}if(G.pend){G.pend=0;G.pc=0}if(G.phase!='main')return}
     if(G.phase!='main')return;const at=cr(p).filter(canAtk);if(at.length&&!G.atkd){G.sel=at.map(c=>c.u);bt0('atk');if(G.phase=='hsPass'){hsDo('go');bt0('res');hsDo('go');bt0('res')}}})()`);
   const ph=R('G.phase');if(ph=='hsEnd')break;if(ph=='hsPass'){R(`hsDo('go')`);continue}
   if(ph=='main'){R(`G.pend=0;G.pc=0;G.hq=0;bt0('end')`);if(R('G.phase')=='hsPass')R(`hsDo('go')`)}
   else if(ph=='blockP'||ph=='dmgP')R(`bt0('res')`);
   else if(ph=='enemy')R(`bt('qx')`);
  }
  if(R('G.phase')=='hsEnd')ends++;
 }catch(e){errs.push(a+' vs '+b+': '+e.message)}}}
ok('random games ran without errors ('+games+' games)',errs.length==0);if(errs.length)console.log(errs.slice(0,8).join('\n'));
ok('most random games reach a result ('+ends+'/'+games+')',ends>=games*.8);
ok('the saved run is still untouched',store.mythologica_run_v1===RUN);
console.log(f?`${f} FAILED of ${n}`:`ALL OK (${n})`);
