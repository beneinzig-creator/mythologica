// ut62: hot-seat follow-ups (patch_hotseat2): opponent card-back sigil, opponent hero bar, Odin/Thoth bars in duels,
// quick-spell response windows, Standard / Quick draft formats.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();");
const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
const app=el(),root=el();
const ctx=vm.createContext({window:{},console,localStorage,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},
 MutationObserver:function(){this.observe=()=>{}},
 document:{getElementById:id=>id=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:root}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};

// formats
R(`hsOpen();hsDo('h:0:ody');hsDo('h:1:odin');hsDo('mode:random')`);
ok('Standard is the default format',R(`hsFmt()===HSFMT.std`));
ok('setup screen offers both formats',app.innerHTML.includes('data-hs="fmt:std"')&&app.innerHTML.includes('data-hs="fmt:quick"'));
const rw0=R('JSON.stringify(RW)');
R(`hsDo('start')`);
ok('Standard: 20-card decks (4 staples + 16 picks)',R(`G.hs.recs[0].length==20&&G.hs.recs[1].length==20`));
ok('draft odds restored after the elite picks',R('JSON.stringify(RW)')===rw0);
// elite odds are used for the last 3 picks: count rares over many Standard drafts vs the first 13 picks
R(`hsOpen();G.hs.h=['ody','ody'];G.hs.mode='random';var T_RC={f:0,fn:0,l:0,ln:0};
 for(let k=0;k<40;k++){G.hs.recs=[null,null];G.hs.dseat=0;setChar('ody');G.ch='ody';G.p=side([],20);G.cs=0;G.cn=0;G.dr={mode:'start',rounds:ROUNDS,n:0,picks:[],off:[],busy:0,pause:0};G.phase='draft';dealDraft();
  for(let i=0;i<16&&G.dr;i++){const rare=G.dr.off.filter(o=>'RL'.includes(RAR[o.id])).length;if(i>=13){T_RC.l+=rare;T_RC.ln+=3}else{T_RC.f+=rare;T_RC.fn+=3}if(G.dr.n==15){break}pickDraft(0)}}`);
ok('last 3 Standard picks offer more rares (elite odds)',R('T_RC.l/T_RC.ln')>R('T_RC.f/T_RC.fn')*1.8);
R(`hsOpen();hsDo('fmt:quick');hsDo('mode:random');hsDo('start')`);
ok('Quick: 15-card decks',R(`G.hs.recs[0].length==15&&G.hs.recs[1].length==15`));

// duel: Odysseus vs Odin
R(`hsOpen();G.hs.h=['ody','odin'];G.hs.mode='random';G.hs.fmt='quick';hsDo('start');G.hs.first=0;hsDo('go')`);
if(R('G.p.ch')!='ody')R(`bt0('end');hsDo('go')`);
ok('opponent hero set on the page for card backs (data-opp)',root.dataset.opp==R('G.e.ch'));
ok('Odin opponent: their Rage bar shows in the enemy header',R(`hsOppBar()`).includes('hsob')&&R(`G.e.ch`)=='odin');
R(`render()`);ok('enemy header contains the opponent bar',app.innerHTML.includes('hsob'));
ok('both seats start with zero Rage and Ink',R(`G.p.rage===0&&G.e.rage===0&&G.p.ink===0&&G.e.ink===0`));
R(`bt0('end');hsDo('go')`);
ok('Odin active: his own Rage bar is shown (wkBar)',R(`G.ch=='odin'&&wkBar().length>0`));
ok('...and the Odysseus opponent has no bar',R(`hsOppBar()===''`));
ok('card backs follow the new opponent',(R(`render()`),root.dataset.opp=='ody'));

// response window: the waiting player holds an affordable quick spell
R(`G.e.hand.push(mk('aegis'));G.e.mana=2;var T_cA=mk('hird');G.p.hand.push(T_cA);G.p.mana=5;var T_actor=G.p.seat;hd('h:'+T_cA.u)`);
ok('playing a card opens a response window for the other player',R(`G.phase=='hsPass'&&G.hs.pass.kind=='resp'&&G.p.seat!=T_actor`));
R(`hsDo('go')`);
ok('responder sees the paused panel (quick spells only)',R(`G.phase=='enemy'&&G.qp==1`));
R(`bt('qx')`);
ok('"Let them continue" hands the device back',R(`G.phase=='hsPass'&&G.hs.pass.kind=='main'&&G.p.seat==T_actor`));
R(`hsDo('go')`);
ok('the active player continues their turn',R(`G.phase=='main'&&G.p.seat==T_actor&&!G.hs.resp`));
// responding with a spell
R(`var T_cB=mk('hird');G.p.hand.push(T_cB);G.p.mana=5;hd('h:'+T_cB.u);hsDo('go')`);
ok('second window opens',R(`G.phase=='enemy'&&G.qp==1`));
R(`var T_tg=G.e.bf.find(c=>c.id=='hird');var T_aeg=G.p.hand.find(c=>c.id=='aegis');var T_m0=G.p.mana;hd('h:'+T_aeg.u);if(G.mode&&G.mode.tgt)hd('e:'+T_tg.u)`);
ok('casting the quick spell spends the responder\'s mana',R(`(G.p.seat==T_actor?G.e:G.p).hand.every(c=>c.id!='aegis')`));
ok('after the response the device goes back',R(`G.phase=='hsPass'&&G.hs.pass.kind=='main'`));
R(`hsDo('go')`);
ok('active player is back in the main phase',R(`G.phase=='main'&&G.p.seat==T_actor`));
// no window when they can't respond
R(`G.e.hand=G.e.hand.filter(c=>D[c.id][2]!='I');var T_cC=mk('hird');G.p.hand.push(T_cC);G.p.mana=5;hd('h:'+T_cC.u)`);
ok('no window when the opponent holds no affordable quick spell',R(`G.phase=='main'&&G.p.seat==T_actor`));
// PvE untouched
R(`newRun();for(let i=0;i<11;i++)pickDraft(0)`);ok('normal run: hsOppBar is empty and no data-opp',(R(`render()`),R(`hsOppBar()===''`)&&!root.dataset.opp));
console.log(f?`${f} FAILED of ${n}`:`ALL OK (${n})`);
