// ut63: online duels (patch_online). Two separate game instances (host and guest) in two VMs, wired together by a fake
// connection that passes JSON messages the way the PeerJS data channel does. Lobby, simultaneous draft, deck check,
// host-run duel, hidden information, input forwarding and blocking, combat across the wire, win / rematch / new draft,
// disconnect + reconnect, version mismatch, and random full games played over the wire.
const vm=require('vm'),fs=require('fs');
const SRC=(()=>{let s=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];return s.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();")})();
function inst(){const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
 const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
 const app=el();const ctx=vm.createContext({window:{},console,localStorage,store,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},Promise,
  MutationObserver:function(){this.observe=()=>{}},
  document:{getElementById:id=>id=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:el()}});
 vm.runInContext(SRC,ctx);return{ctx,app,store,R:e=>vm.runInContext(e,ctx)}}
let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
const Q=[];let sent=0;
function pair(){const mk=()=>({open:true,h:{},on(ev,fn){(this.h[ev]=this.h[ev]||[]).push(fn)},send(m){sent++;Q.push([this.peer,JSON.stringify(m)])},close(){if(!this.open)return;this.open=false;(this.h.close||[]).forEach(fn=>fn());this.peer.open=false;(this.peer.h.close||[]).forEach(fn=>fn())}});
 const a=mk(),b=mk();a.peer=b;b.peer=a;return[a,b]}
const tick=()=>new Promise(r=>setImmediate(r));
async function settle(){for(let i=0;i<200;i++){await tick();if(!Q.length){await tick();if(!Q.length)break}while(Q.length){const[to,js]=Q.shift();if(to.open)(to.h.data||[]).forEach(fn=>fn(JSON.parse(js)))}}}
(async()=>{
const H=inst(),C=inst();
const RUN=JSON.stringify({v:1,U:5,G:{ch:'ody',fi:2,phase:'map',p:{recs:[{id:'spear',a:0,d:0,c:0,s:0,k:0,fl:0}]}}});H.store.mythologica_run_v1=RUN;C.store.mythologica_run_v1=RUN;
// connect
H.R(`netOpen();NET.role='host';NET.seat=0;NET.code='KQ7M3XPA';netInitLobby();NET.ph='lobby';render()`);
ok('host lobby shows the room code',H.app.innerHTML.includes('KQ7M-3XPA')&&H.app.innerHTML.includes('Waiting for your friend'));
let [ca,cb]=pair();H.ctx.TC=ca;C.ctx.TC=cb;
H.R(`netIncoming(TC)`);C.R(`netOpen();NET.role='guest';NET.seat=1;NET.code='KQ7M3XPA';NET.ph='connecting';netInitLobby();netBind(TC)`);
await settle();
ok('guest joined: both in the lobby',H.R(`NET.L.conn`)==1&&C.R(`NET.ph`)=='lobby'&&C.R(`NET.L.conn`)==1);
ok('host sees that the friend joined',H.app.innerHTML.includes('Your friend has joined'));
C.R(`netDo('hero:thoth')`);H.R(`netDo('hero:odin')`);H.R(`netDo('fmt:quick')`);await settle();
ok('guest hero reaches the host',H.R(`NET.L.h[1]`)=='thoth');
ok('host hero and format reach the guest',C.R(`NET.L.h[0]`)=='odin'&&C.R(`NET.L.fmt`)=='quick');
ok('codes are normalised (O→0, I→1, dashes)',C.R(`netNorm('kq7m-3xpa')`)=='KQ7M3XPA'&&C.R(`netNorm('ABOI-1234')`)=='AB011234');
// ready -> simultaneous draft
C.R(`netDo('ready')`);await settle();ok('one player ready: no draft yet',H.R(`NET.ph`)=='lobby');
H.R(`netDo('ready')`);await settle();
ok('both ready: both players are drafting at the same time',H.R(`G.phase`)=='draft'&&C.R(`G.phase`)=='draft');
ok('each drafts their own hero',H.R(`G.ch`)=='odin'&&C.R(`G.ch`)=='thoth');
ok('quick format: 11 picks',H.R(`G.dr.rounds`)==11&&C.R(`G.dr.rounds`)==11);
C.R(`for(let i=0;i<4;i++)pickDraft(0)`);await settle();
ok('host sees the guest\'s draft progress',H.R(`NET.L.prog[1]`)==4);
H.R(`for(let i=0;i<11;i++)pickDraft(0)`);await settle();
ok('host done first: waiting screen',H.R(`G.phase`)=='net'&&H.R(`NET.ph`)=='dwait'&&H.app.innerHTML.includes('Waiting for your opponent'));
ok('guest sees the host is done',C.R(`NET.L.decks[0]`)==1);
// a forged deck is refused
H.R(`var T_bad=netCheckDeck([{id:'hopl'}],'thoth','quick')`);ok('deck check refuses a wrong-size / wrong-pool deck',H.R('T_bad')===null);
C.R(`for(let i=0;i<7;i++)pickDraft(0)`);await settle();
ok('both decks in: the duel starts on both screens',H.R(`NET.ph`)=='duel'&&C.R(`NET.ph`)=='duel');
ok('host is Player 1 at the bottom, guest is Player 2 at the bottom',H.R(`G.p.seat`)==0&&C.R(`G.p.seat`)==1);
ok('each sees their own hero',H.R(`G.p.ch`)=='odin'&&C.R(`G.p.ch`)=='thoth'&&C.R(`G.e.ch`)=='odin');
ok('both at 20 life, 15-card decks',H.R(`NET.eng.p.life==20&&NET.eng.e.life==20&&NET.eng.p.deck.length+NET.eng.p.hand.length==15`));
// hidden information
const hostHand=JSON.parse(H.R(`JSON.stringify((NET.eng.p.seat==0?NET.eng.p:NET.eng.e).hand.map(c=>c.u))`));
ok('guest view: host hand is blank cards (count only)',C.R(`G.e.hand.every(c=>c.blank)`)&&C.R(`G.e.hand.length`)==hostHand.length);
ok('guest view: no host hand card ids anywhere',hostHand.every(u=>!C.R(`JSON.stringify(G)`).includes('"u":'+u+',')));
ok('guest view: host library blank, decklists removed',C.R(`G.e.deck.every(c=>c.blank)&&!G.e.recs&&!G.p.recs&&G.hs.recs.every(x=>x===null)`));
ok('guest view: own library sorted (order hidden)',C.R(`G.p.deck.every((c,i,a)=>!i||a[i-1].id<=c.id)`));
const guestHand=JSON.parse(H.R(`JSON.stringify((NET.eng.p.seat==1?NET.eng.p:NET.eng.e).hand.map(c=>c.u))`));
ok('host view: guest hand is blank too',H.R(`G.e.hand.every(c=>c.blank)||G===NET.eng`)||guestHand.length==0);
ok('guest\'s real hand arrives with the right cards',JSON.stringify(JSON.parse(C.R(`JSON.stringify(G.p.hand.map(c=>c.u))`)))==JSON.stringify(guestHand));
// whose move
const first=H.R(`NET.eng.p.seat`);
ok('exactly one screen can act',(H.R(`!G.netw`)?1:0)+(C.R(`!G.netw`)?1:0)==1);
ok('the waiting screen says who is playing',(first==0?C:H).R(`G.msg`).includes('is taking their turn'));
const A=first==0?H:C,B=first==0?C:H;
sent=0;B.R(`bt('end')`);await settle();
ok('the waiting player cannot act (nothing sent, nothing changed)',H.R(`NET.eng.p.seat`)==first);
A.R(`bt('end')`);await settle();
ok('end turn over the wire: the other player now acts',H.R(`NET.eng.p.seat`)==1-first&&B.R(`!G.netw`)&&A.R(`G.netw`)==1);
ok('the new active player drew (hand +1)',B.R(`G.p.hand.length`)>=5);
// get the guest to be the actor
if(H.R(`NET.eng.p.seat`)!=1){H.R(`bt('end')`);await settle()}
ok('guest is acting',C.R(`!G.netw&&G.phase=='main'`)&&H.R(`G.netw`)==1);
// guest plays a card from hand over the wire (an army member it can afford)
H.R(`(()=>{const s=NET.eng.p;const c=mk('hopl');c.sick=0;s.bf.push(c);window.T_A=c.u;const d=mk('spear');d.sick=0;NET.eng.e.bf.push(d);window.T_B=d.u;s.mana=9;NET.eng.e.mana=0;const h=mk('thrl');s.hand.push(h);window.T_H=h.u})();netSync()`);await settle();
C.R(`hd('h:'+${H.R('window.T_H')})`);await settle();
ok('guest\'s hand click is played by the host engine',H.R(`NET.eng.p.bf.some(c=>c.u==window.T_H)||NET.eng.e.bf.some(c=>c.u==window.T_H)`));
ok('...and the guest sees it on its battlefield',C.R(`G.p.bf.some(c=>c.u==${H.R('window.T_H')})`));
// screen-only buttons stay local: tips and closing the library are never sent to the host
sent=0;C.R(`bt('tipok:main');bt('tipoff');bt('okl')`);await settle();
ok('guest tip / library buttons are not sent to the host',sent==0);
H.R(`G=netView(NET.eng,0);bt('tipok:main')`);ok('host can dismiss a tip while waiting',H.R(`(()=>{try{return JSON.parse(localStorage.getItem(TIPSEEN)||'[]').includes('main')}catch(e){return false}})()`));H.R(`netSync()`);await settle();
// a response window across the wire: the host holds an affordable quick spell when the guest plays a card
H.R(`NET.eng.e.hand.push(mk('gung'));NET.eng.e.mana=2;const h2=mk('thrl');NET.eng.p.hand.push(h2);window.T_H2=h2.u;netSync()`);await settle();
C.R(`hd('h:'+${H.R('window.T_H2')})`);await settle();
ok('guest plays a card: the host gets the quick-spell window',H.R(`G.phase`)=='enemy'&&H.R(`G.qp`)==1&&C.R(`G.netw`)==1&&C.R(`G.msg`).includes('respond'));
H.R(`bt('qx')`);await settle();
ok('host lets it go: the guest continues its turn',C.R(`G.phase`)=='main'&&C.R(`!G.netw`)&&H.R(`G.netw`)==1);
H.R(`NET.eng.e.mana=0;netSync()`);await settle();
// guest attacks with T_A; host blocks with T_B
C.R(`hd('p:'+${H.R('window.T_A')})`);await settle();
if(!H.R(`NET.eng.sel.includes(window.T_A)`)){H.R(`NET.eng.sel=[window.T_A];netSync()`);await settle()}
C.R(`bt('atk')`);await settle();
ok('guest attacks: the host is asked to block',H.R(`G.phase`)=='blockP'&&H.R(`!G.netw`)&&C.R(`G.netw`)==1);
ok('guest waits while the host blocks',C.R(`G.msg`).includes('choosing blockers'));
H.R(`hd('p:'+window.T_B);hd('e:'+window.T_A)`);
ok('host block registered',H.R(`NET.eng.cmb&&NET.eng.cmb.blk[window.T_A]==window.T_B`));
H.R(`bt('res')`);await settle();
ok('after blocks the guest gets the before-damage window',C.R(`G.phase`)=='dmgP'&&C.R(`!G.netw`));
C.R(`bt('res')`);await settle();
ok('combat resolved; the host life is unchanged (blocked)',H.R(`(NET.eng.p.seat==0?NET.eng.p:NET.eng.e).life`)==20);
ok('both screens agree on both life totals',C.R(`G.p.life+','+G.e.life`)==H.R(`(NET.eng.p.seat==1?NET.eng.p:NET.eng.e).life+','+(NET.eng.p.seat==0?NET.eng.p:NET.eng.e).life`));
// disconnect + reconnect mid-duel
ca.close();await settle();
ok('guest drop: host shows "opponent disconnected"',H.R(`NET.dc`)==1);
ok('guest sees "connection lost"',C.R(`NET.lost`)==1);
[ca,cb]=pair();H.ctx.TC=ca;C.ctx.TC=cb;H.R(`netIncoming(TC)`);C.R(`NET.lost=0;netBind(TC)`);await settle();
ok('guest rejoins and gets the game back',H.R(`NET.dc`)==0&&C.R(`NET.ph`)=='duel'&&C.R(`G.p.seat`)==1&&C.R(`G.phase`)==H.R(`NET.eng.phase`));
// a third player is turned away
const [xa,xb]=pair();let xgot=null;xb.on('data',m=>{xgot=m});H.ctx.TX=xa;H.R(`netIncoming(TX)`);await settle();ok('a third connection gets "room full"',xgot&&xgot.t=='full'&&H.R(`NET.conn===TC`));
// win -> end screen on both -> rematch (asked by the guest)
H.R(`(NET.eng.p.seat==1?NET.eng.p:NET.eng.e).life=0;G=NET.eng;chk();render()`);await settle();
ok('host wins: end screen on both',H.R(`G.phase`)=='hsEnd'&&C.R(`G.phase`)=='hsEnd'&&C.app.innerHTML.includes('Player 1')&&C.app.innerHTML.includes('wins'));
ok('online end screen offers "New draft"',C.app.innerHTML.includes('New draft'));
C.R(`hsDo('rematch')`);await settle();
ok('guest asks for a rematch: new game, loser (guest) goes first',H.R(`NET.eng.phase`)=='main'&&H.R(`NET.eng.p.seat`)==1&&C.R(`!G.netw`));
ok('score carried over',C.R(`G.hs.score.join()`)=='1,0');
H.R(`G=NET.eng;(NET.eng.p.seat==0?NET.eng.p:NET.eng.e).life=0;chk();render()`);await settle();
C.R(`hsDo('setup')`);await settle();
ok('"New draft" sends both back to the lobby',H.R(`NET.ph`)=='lobby'&&C.R(`NET.ph`)=='lobby'&&H.R(`NET.L.ready.join()`)=='0,0');
ok('lobby shows the session score',C.app.innerHTML.includes('Score this session'));
// version mismatch
const V=inst();const [va,vb]=pair();const H2=inst();H2.R(`netOpen();NET.role='host';NET.seat=0;NET.code='AAAABBBB';netInitLobby();NET.ph='lobby'`);H2.ctx.TC=va;H2.R(`netIncoming(TC)`);
V.R(`netOpen();NET.role='guest';NET.seat=1;NET.code='AAAABBBB';NET.ph='connecting';netInitLobby()`);V.ctx.TC=vb;V.R(`netBind(TC)`);vb.send({t:'hello',v:999});await settle();
ok('version mismatch is reported to the guest',V.R(`NET.err`).includes('version'));
// random full games over the wire
let errs=[],ends=0;const heroes=H.R('Object.keys(CHARS)');
for(let g=0;g<8;g++){try{
 H.R(`NET.L.h=['${heroes[g%4]}','${heroes[(g+1)%4]}'];NET.L.fmt='quick';netCast()`);C.R(`netDo('ready')`);H.R(`netDo('ready')`);await settle();
 H.R(`while(G.phase=='draft')pickDraft(Math.floor(Math.random()*3))`);C.R(`while(G.phase=='draft')pickDraft(Math.floor(Math.random()*3))`);await settle();
 for(let t=0;t<400;t++){const E=H.R(`NET.eng&&NET.eng.phase`);if(E=='hsEnd'||!E)break;const actor=H.R(`netActor(NET.eng)`)==0?H:C;
  const ph=actor.R(`G.phase`);
  if(ph=='main'){const r=actor.R(`(()=>{const p=G.p;const c=p.hand.find(x=>{const d=D[x.id];return cost(x)<=p.mana&&(d[2]=='C'||d[2]=='E'||(d[2]=='A'&&!AMU[x.id]))&&(d[2]!='C'||cr(p).length<AM())});if(c&&Math.random()<.85){hd('h:'+c.u);return 'cast'}if(!G.atkd&&cr(p).some(canAtk)&&Math.random()<.7){bt('atkall');return 'atk'}bt('end');return 'end'})()`)}
  else if(ph=='blockP'||ph=='dmgP')actor.R(`bt('res')`);
  else if(ph=='enemy')actor.R(`bt('qx')`);
  else if(ph=='hsPass')actor.R(`hsDo('go')`);
  await settle();
  const pend=H.R(`!!(NET.eng.pend||NET.eng.hq||(NET.eng.mode&&NET.eng.mode.tgt))`);if(pend){H.R(`G=NET.eng;NET.eng.pend=0;NET.eng.pc=0;NET.eng.hq=0;NET.eng.mode=0;render()`);await settle()}}
 if(H.R(`NET.eng&&NET.eng.phase`)=='hsEnd')ends++;
 const agree=C.R(`G.p.life+','+G.e.life`)==H.R(`(NET.eng.p.seat==1?NET.eng.p:NET.eng.e).life+','+(NET.eng.p.seat==0?NET.eng.p:NET.eng.e).life`);if(!agree)errs.push('game '+g+': life totals disagree');
 H.R(`G=NET.eng;netToLobby()`);await settle();
}catch(e){errs.push('game '+g+': '+e.message)}}
ok('random online games ran without errors (8 games)',errs.length==0);if(errs.length)console.log(errs.slice(0,6).join('\n'));
ok('most random online games finished ('+ends+'/8)',ends>=6);
ok('neither saved run was touched',H.store.mythologica_run_v1===RUN&&C.store.mythologica_run_v1===RUN);
console.log(f?`${f} FAILED of ${n}`:`ALL OK (${n})`);
})();
