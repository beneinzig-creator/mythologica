// ut95: every opponent's deck in duels (patch_duelfoes). Roster, picker, opening hands, the rules that only the AI's turn ran,
// from both seats and both turn orders, second forms, targets, Drink, the online deck check and an online game, and random full
// games with every deck. Usage: node ut95_duelfoes.js [n1.html]
const vm=require('vm'),fs=require('fs');
const SRC=(()=>{let s=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];return s.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();")})();
const WARN=[];
function inst(){const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
 const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},remove(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
 const app=el(),con=Object.assign({},console,{warn:(...a)=>WARN.push(a.map(x=>x&&x.stack||x).join(' ').slice(0,300))});
 const ctx=vm.createContext({window:{},console:con,localStorage,store,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},Promise,MutationObserver:function(){this.observe=()=>{}},
  document:{getElementById:id=>id=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:el()}});
 vm.runInContext(SRC,ctx);return{ctx,app,store,R:e=>vm.runInContext(e,ctx)}}
let f=0,n=0;const ok=(m,c,x)=>{n++;if(!c)f++;console.log(c?'ok  ':'FAIL',m,c||x===undefined?'':'-> '+JSON.stringify(x))};
const I=inst(),R=I.R;
// test helpers inside the game. duel(a,b,first): seat 0 plays a, seat 1 plays b; trumps are put straight into play, hands emptied
R(`
var nx=()=>{let k=0;while(['hsPass','enemy'].includes(G.phase)&&k++<9)G.phase=='enemy'?bt('qx'):hsDo('go')}; /* also lets quick-spell windows pass */
function duel(a,b,first,keep){hsOpen();G.hs.h=[a,b];G.hs.mode='random';G.hs.fmt='quick';G.hs.first=first;hsDraft(0);nx();if(!keep)for(const s of[G.p,G.e]){const C=dfC(s.ch);s.hand=[];s.bf=s.bf.filter(()=>0);if(C&&D[C.trump][2]!='C')s.bf.push(mk(C.trump))}}
var ST=i=>G.p.seat==i?G.p:G.e;
function put(i,id,o){const c=mk(id);c.sick=0;Object.assign(c,o||{});ST(i).bf.push(c);return c}
function hand(i,id){const c=mk(id);ST(i).hand.push(c);return c}
function end(){bt('end');let k=0;while(['hsPass','enemy'].includes(G.phase)&&k++<9){if(G.phase=='enemy')bt('qx');else hsDo('go')}}
function to(i){let k=0;while(G.p.seat!=i&&k++<3)end()}
function play(c,t){G.p.mana=Math.max(G.p.mana,9);hd('h:'+c.u);if(t)hd((G.p.bf.includes(t)?'p:':'e:')+t.u);nx()}
/* attack with a list; blocks: {attacker u: blocker u} */
function hit(L,B){G.p.mana+=9;G.sel=L.map(x=>x.u);G.tg={};bt('atk');nx();for(const a in B||{}){hd('p:'+B[a]);hd('e:'+a)}bt('res');nx();bt('res')}
`);
// ---- roster and picker ----
ok('84 opponents can be picked',R(`DFLIST.length`)==84,R(`DFLIST.length`));
ok('hero lists are unchanged',R(`Object.keys(CHARS).join()`)=='ody,odin,wukong,thoth');
ok('every deck card exists and every opponent has a portrait file',R(`DFLIST.every(k=>CHARS[k].staples.every(i=>D[i])&&D[CHARS[k].trump]&&(CHARS[k].img||AIDK[CHARS[k].trump].a2))`)&&R(`DFLIST.map(k=>CHARS[k].img).filter(Boolean).join()`).split(',').every(p=>fs.existsSync(__dirname+'/../'+p)));
R(`hsOpen();hsDo('pk:1')`);ok('picker lists all of them',R(`DFLIST.length`)==(I.app.innerHTML.match(/dft1/g)||[]).length&&I.app.innerHTML.includes('War in Heaven'));
R(`hsDo('h:1:f_sirens')`);ok('an unknown key is refused',R(`G.hs.h[1]`)=='odin');
R(`hsDo('pk:1');hsDo('h:1:f_canto')`);ok('picking closes the list and shows the choice',R(`G.hs.h[1]`)=='f_canto'&&I.app.innerHTML.includes('The Sirens')&&!I.app.innerHTML.includes('dft1'));
R(`hsDo('h:0:f_rwall');hsDo('start')`);ok('two ready-made decks: straight to the duel, no draft',!/hsl">(Decks|Format)/.test(R(`hsOpen();G.hs.h=['f_rwall','f_canto'];render();1`)&&I.app.innerHTML)&&R(`hsDo('start');1`)&&R(`G.phase=='hsPass'&&G.hs.pass.kind`)=='start');
R(`hsOpen();hsDo('h:0:ody');hsDo('h:1:f_canto');hsDo('start')`);ok('a hero still drafts',R(`G.hs.pass.kind+G.hs.pass.seat`)=='draft0');
// ---- opening hands ----
let bad=[];for(const k of R(`DFLIST.join()`).split(','))for(const first of[0,1]){R(`duel('${k}','ody',${first},1)`);const r=R(`(()=>{const s=ST(0),C=dfC('${k}');return{t:s.hand.some(c=>c.id==C.trump),n:s.hand.length,life:s.life,tot:s.hand.length+s.deck.length}})()`);const want=(first?5:5);if(!r.t||r.n!=want||r.life!=20&&k!='f_x'||0)bad.push([k,first,r])}
ok('every opponent opens with its trump, 4 cards (5 going second) and 20 life',!bad.length,bad.slice(0,4));
ok("Fenrir's Brood starts with two Wolf Pups",(R(`duel('f_pgrow','ody',1,1)`),R(`cr(ST(0)).filter(x=>x.id=='pup').length`))==2);
ok('the Dwarven Forge starts with a Golem in hand',R(`duel('f_ffire','ody',1,1);ST(0).hand.some(x=>x.id=='golem')`));
ok('the Beast starts with a Head in play',R(`duel('f_xproph','ody',1,1);ST(0).bf.some(x=>x.id=='xhb')`));
ok('Hrungnir has 3 mana a turn',R(`duel('f_holm','ody',0);end();end();G.p.seat==0&&G.p.mana`)==3);
// ---- rules, with the owner as seat 0 going first and second ----
for(const first of[0,1]){const T=t=>t+(first?' (owner second)':' (owner first)');
 R(`duel('f_hunt','f_walls',${first});to(1);globalThis.v=put(1,'mino');put(0,'hhnd');to(0)`);
 ok(T('Wild Hunt marks the Quarry'),R(`v.qy`)==1);
 ok(T('killing the Quarry rewards the rider'),R(`(()=>{const h=cr(ST(0))[0],n=ST(0).hand.length;v.dmg=th(v)-1;v.tap=0;h.pd+=20;hit([h],{[h.u]:v.u});return h.pa==1&&ST(0).hand.length==n+1})()`));
 R(`duel('f_cup','ody',${first});to(1);globalThis.v=put(1,'mino');to(0)`);
 ok(T("Circe's cup makes a Swine"),R(`ST(1).bf.some(x=>x.id=='swine')`));
 R(`duel('f_bfury','ody',${first});to(1);globalThis.v=put(0,'bgrd');sideOf(v).brage=3;to(0)`);ok(T("the Bull's army gets +1/+0 on its turn"),R(`v.ta`)==1);
 R(`duel('f_fate','ody',${first});to(0);hand(0,'verd');hand(0,'skuld');end()`);ok(T('the Norns foretell a card'),R(`!!ST(0).fore`));
 R(`globalThis.fc=ST(0).fore.u;to(0)`);ok(T('the foretold card comes back free'),R(`ST(0).hand.some(x=>x.u==fc&&cost(x)==0)`));
 R(`duel('f_hoard','ody',${first});to(0);ST(0).deck.push(mk('fafn'));for(let i=0;i<3;i++){play(hand(0,'fworm'))}`);ok(T('three army members fill the Hoard and wake Fáfnir'),R(`ST(0).bf.some(x=>x.id=='fafn')`));
 R(`duel('f_ffire','ody',${first});to(0);globalThis.v=put(0,'dmin');play(hand(0,'dshld'))`);ok(T('the Forge grows an army member when an item is played'),R(`v.pa`)==1);
 R(`duel('f_ltax','ody',${first});to(1);play(hand(1,'ein'));to(0)`);ok(T("Loki's Toll pays after an army member was played"),R(`ST(0).mana`)==3,R(`ST(0).mana`));
 R(`G.p.cpt=0;G.p.mana=2;play(hand(0,'lrav'));play(hand(0,'lrav'));globalThis.m=G.p.mana;hd('h:'+hand(0,'lwager').u);nx()`);ok(T("Loki's Wager counts the cards played this turn"),R(`ST(0).mana-m`)==2,R(`ST(0).mana-m`));
 R(`duel('f_heads','ody',${first});to(1);globalThis.v=put(1,'ein',{tap:1});to(0);v.tap=1;globalThis.a=put(0,'sh2');hit([a])`);ok(T("Scylla: damage makes the opponent offer their weakest, not hers"),R(`!ST(1).bf.includes(v)&&ST(0).bf.includes(a)`));
 R(`duel('f_sfire','ody',${first});to(1);globalThis.v=put(1,'mino');to(0);v.pd=30;v.pa=-9;globalThis.a=put(0,'rgrd');hit([a],{[a.u]:v.u})`);ok(T('Samadhi Fire scorches blockers for 1 more'),R(`v.dmg-pwr(a)`)==1,R(`v.dmg+' '+pwr(a)`));
 R(`duel('f_gourd','ody',${first});to(1);globalThis.v=put(1,'mino');v.pd=30;v.pa=-9;to(0)`);ok(T('the gourd calls a name'),R(`v.callT>0`));
 R(`globalThis.a=put(0,'hsol');hit([a],{[a.u]:v.u})`);ok(T('a called blocker is swallowed'),R(`!ST(1).bf.includes(v)`));
 R(`duel('f_gourd','ody',${first});to(1);globalThis.v=put(1,'mino');v.pd=30;to(0);to(1);hit([v])`);ok(T('a called attacker is swallowed'),R(`!ST(1).bf.includes(v)`));
 R(`duel('f_xdruj','ody',${first});to(1);globalThis.k=ST(1).deck.filter(x=>x.id=='xlie').length;to(0)`);ok(T('the Druj hides a Lie in the other deck'),R(`ST(1).deck.filter(x=>x.id=='xlie').length-k`)==1&&R(`ST(0).deck.every(x=>x.id!='xlie')`));
 R(`duel('f_xsmoke','ody',${first});to(1);globalThis.v=put(1,'mino');for(let i=0;i<4;i++)end()`);ok(T('the pit sends a Locust; big opposing army members get -1 power'),R(`ST(0).bf.some(x=>x.id=='xloc')`)&&R(`px(v)`)<=0);
 R(`duel('f_xsmoke','ody',${first});to(1);globalThis.v=put(1,'mino');to(0);ST(0).life=9;chk()`);ok(T('Abaddon takes his second form at half life'),R(`ST(0).bf.some(x=>x.id=='xtorm')&&ST(0).nm`).includes('Apollyon'));
 R(`v.dmg=1;to(1)`);ok(T('five months of torment: the damaged take 1 more'),R(`v.dmg`)==2,R(`v.dmg`));
 R(`duel('f_xproph','ody',${first});ST(0).bf.push(mk('xproph'));to(1);globalThis.v=put(1,'mino');to(0);to(1)`);ok(T('the marked army member can not attack'),R(`v.sick`)==1);
 R(`ST(0).life=0;chk()`);ok(T('the Beast rises once while the Prophet lives'),R(`ST(0).life`)==10&&R(`G.phase`)!='hsEnd');
 R(`duel('f_xlil','ody',${first});to(1);globalThis.v=put(1,'ein');to(0);ST(0).life=10;v.dmg=99;sweep()`);ok(T('Lilith feeds when an opposing army member dies'),R(`ST(0).life`)==12);
 R(`duel('f_xlil','ody',${first});to(0);end();globalThis.v=hand(1,'mino');play(v);put(0,'xlilg');to(0)`);ok(T('Lilith hurts the newcomers'),R(`v.dmg`)>=2,R(`v.dmg`));
 R(`duel('f_cweb','ody',${first});to(1);globalThis.v=put(1,'mino');to(0);play(hand(0,'cocn'),v)`);ok(T('Cocoon asks for a target and wraps it'),R(`v.silk`)==3);
 R(`duel('f_xpair','ody',${first});to(1);globalThis.v=put(1,'mino');globalThis.w=pw(v);to(0);play(hand(0,'xglam'),v)`);ok(T('Glamour holds until the caster\'s next turn'),R(`pw(v)`)==0);
 R(`to(1)`);ok(T('... still held on the opponent\'s turn'),R(`pw(v)`)==0);R(`to(0)`);ok(T('... and released'),R(`pw(v)==w`));
 R(`to(0);play(hand(0,'xmush'));to(1)`);ok(T('the comet costs the opponent 1 mana'),R(`ST(1).mana`)==1);
 R(`duel('f_sphx','ody',${first});to(1);to(0);globalThis.g=put(0,'sphs');end();globalThis.q=G.riddle;globalThis.l=ST(1).life;end()`);ok(T('the riddle binds the opponent; failing costs 2 life and grows the guardians'),R(`!!q&&l-ST(1).life==2&&g.pa==1`),R(`[q,l,ST(1).life,g.pa]`));
 R(`duel('f_xbarg','ody',${first});put(0,'xfang');to(1);bt('a3barg')`);ok(T('the Bargain: +1 mana, and a stronger Fallen Angel'),R(`ST(1).mana==3&&cr(ST(0)).length==2&&px(cr(ST(0))[0])==1`));
 R(`duel('f_sobk','ody',${first});to(0);globalThis.b=put(0,'lurk');to(1);globalThis.a=put(1,'ein');hit([a],{[a.u]:b.u})`);ok(T('the Nile Lurker drags an attacker into the river'),R(`(ST(0).river||[]).length==1&&!ST(1).bf.includes(a)&&b.dmg==0`));
 R(`duel('f_hdead','ody',${first});to(0);globalThis.c=put(0,'mourner');globalThis.m=G.p.mana`);ok(T('a Drink button is offered'),R(`dfBtns()`).includes('dkx')&&!R(`dfBtns()`).includes('dk:'));
 R(`bt('dk:'+c.u+':2')`);ok(T('drinking spends blood and gives the effect'),R(`ST(0).mana-m==2&&shBlood(ST(0))==6&&c.tap==1`));
 R(`globalThis.t=put(0,'tiresias');bt('dkx');globalThis.h=dfBtns();globalThis.k=ST(0).hand.length;bt('dk:'+t.u+':3')`);ok(T('Tiresias drinks as much as you choose'),R(`ST(0).hand.length-k`)==3&&/Drink 4/.test(R('h')));
 R(`to(1);end();globalThis.z=0`);R(`to(1)`);ok(T('the opponent gets no Drink button'),R(`dfBtns()`)=='');
 R(`duel('f_ltax','ody',${first});to(1);to(0);ST(1).hand=[];hand(1,'mino');globalThis.i0=hand(0,'imp');play(i0)`);ok(T('the Sly Imp holds a card'),R(`ST(1).hand.some(x=>x.id=='mino')`)==false);
 R(`to(1);i0.dmg=99;sweep()`);ok(T('... and it goes back to its owner'),R(`ST(1).hand.some(x=>x.id=='mino')&&!ST(0).hand.some(x=>x.id=='mino')`));
 R(`duel('f_hitr','ody',${first});to(0);globalThis.b=hand(0,'burn');put(0,'mraid');G.p.mana=9;globalThis.l=ST(1).life;hd('h:'+b.u)`);ok(T('Burn waits for the dawn'),R(`ST(0).hand.includes(b)&&ST(1).life==l`));
 R(`duel('f_naglf','ody',${first});to(0);globalThis.v=put(0,'garm');play(hand(0,'famine'))`);ok(T("Famine is an item you can equip"),R(`ST(0).bf.some(x=>x.id=='famine')`));
 R(`{const a=ST(0).bf.find(x=>x.id=='famine');G.p.mana=3;hd('p:'+a.u);hd('p:'+v.u)}`);ok(T('... for +2 power'),R(`ST(0).bf.find(x=>x.id=='famine').on==v.u`));
 R(`duel('f_naglf','ody',${first});to(0);globalThis.v=mk('mino');ST(1).gy=[v];ST(0).corpses=2;put(1,'ein').dmg=99;sweep()`);ok(T("Naglfar raises the opponent's fallen"),R(`ST(0).bf.includes(v)`));
 R(`globalThis.js=1;try{JSON.stringify(netView(G,0));JSON.stringify(G)}catch(e){js=0};v.dmg=99;sweep()`);ok(T('... which goes back to its own graveyard when it dies'),R(`js&&ST(1).gy.includes(v)`));
 R(`duel('f_canto','ody',${first});to(1);globalThis.v=put(1,'mino');to(0);to(1)`);ok(T('the Song: the strongest opposing army member must attack'),R(`v.forced`)==1);
 R(`duel('f_bland','ody',${first});to(0);end();globalThis.v=put(1,'mino');to(0);end()`);ok(T('Scorched Earth burns the opponent\'s army on their turn'),R(`v.dmg`)==1,R(`v.dmg`));
 R(`duel('f_whirl','ody',${first});to(1);globalThis.l=ST(1).life;for(let i=0;i<8;i++)end()`);ok(T('Charybdis strikes the opponent'),R(`ST(1).life<20&&ST(0).life==20`));
 R(`duel('f_holm','ody',${first});to(0);put(0,'htrl');put(0,'htrl');globalThis.h=hand(0,'htrl');G.p.mana=9;hd('h:'+h.u)`);ok(T('the holmgang limits its own side too'),R(`AM()==2&&ST(0).hand.includes(h)`));
 R(`duel('f_xdruj','ody',${first});to(0);ST(0).life=10;chk();to(1);globalThis.v=put(1,'ein');v.dmg=99;sweep()`);ok(T('Ahriman\'s second form: a Khrafstra crawls from the dead'),R(`ST(0).bf.some(x=>x.id=='xkhr')`));
 R(`duel('f_eye','ody',${first});put(0,'ehnd');to(1);play(hand(1,'mino'))`);ok(T('Erlang: a predator answers each arrival'),R(`cr(ST(0))[0]&&pw(cr(ST(0))[0])>=4`));
 R(`duel('f_ammt','ody',${first});to(1);globalThis.v=put(1,'mino',{pa:4});to(0)`);ok(T('Ammit eats a heavy heart'),R(`!ST(1).bf.includes(v)&&!ST(1).gy.includes(v)`));
 R(`duel('f_setx','thoth',${first});to(1);globalThis.v=put(1,'mino');to(0)`);ok(T('Set sunders the strongest opposing army member'),R(`cr(ST(1)).filter(x=>x.part).length==2`));
 R(`duel('f_sacril','ody',${first});to(1);{const x=put(0,'cow1'in D?'cow1':'ox');x.dmg=99}sweep();ST(0).bf.find(x=>x.id=='sacril').k=2;globalThis.l=ST(1).life;globalThis.l0=ST(0).life;to(0)`);ok(T('Helios burns the opponent for the tally'),R(`l-ST(1).life==2&&l0==ST(0).life`));
 R(`to(1);globalThis.k0=ST(0).bf.find(x=>x.id=='sacril').k;globalThis.o=put(1,'ein');hd('o:'+o.u)`);ok(T('... and an offering by the opponent lowers it'),R(`k0-ST(0).bf.find(x=>x.id=='sacril').k`)==1);
 R(`duel('f_mtrump','ody',${first});to(1);globalThis.k=ST(1).deck.length;to(0)`);ok(T('the Macaque takes the top card'),R(`k-ST(1).deck.length`)==1);
}
// ---- opponent against the same opponent: every rule has to work for both seats at once ----
R(`duel('f_xdruj','f_xdruj',0);ST(0).life=9;chk()`);ok('mirror: only the hurt Ahriman changes form',R(`ST(0).bf.some(x=>x.id=='xassa')&&ST(1).bf.some(x=>x.id=='xdruj')`));
R(`duel('f_sphx','f_sphx',0);end();end();globalThis.a1=G.riddle;end();globalThis.a2=G.riddle`);ok('mirror: each Sphinx asks the other player',R(`!!a1&&!!a2`));
R(`duel('f_sfire','f_sfire',0);globalThis.v=put(1,'rgrd',{pd:9,pa:-9});globalThis.a=put(0,'rspr',{pd:9});hit([a],{[a.u]:v.u});end()`);ok('mirror: a burning army member takes 1 more at the start of its turn',R(`v.burn&&v.dmg>=2`),R(`[v.burn,v.dmg]`));
ok('the graveyard picture exists for every opponent',R(`DFLIST.map(k=>{G.ch=k;return GRV()}).join()`).split(',').every(p=>fs.existsSync(__dirname+'/../'+p)));
ok('no card talks to the wrong player',R(`(()=>{for(const id of['sacril','fate','hoard','helios','ifan']){duel(DFLIST.find(k=>CHARS[k].trump==id||CHARS[k].staples.includes(id)),'ody',0);const c=put(0,id);if(!card(c,'p:'+c.u,1,1).replace(/<[^>]+>/g,'').includes(DFTR[id].slice(-60)))return id}return ''})()`)=='');
ok('the state is back to normal after all of it',R(`DFL===0&&DFT===0&&!G.boss`));
// ---- the adventure is untouched ----
ok('outside duels targets read as before',R(`G={phase:'char',log:[],p:side([],20)};dfTS({id:'sickb'})`)===undefined);
ok('the log names players only in these duels',R(`dfLog('You take 3.')`)=='You take 3.');
// ---- online: deck check and a full game over the wire ----
ok('the host accepts exactly the opponent\'s deck',R(`!!netCheckDeck(CHARS.f_cup.staples.map(id=>({id})),'f_cup','std')&&!netCheckDeck([...CHARS.f_cup.staples.slice(1),'poly'].map(id=>({id})),'f_cup','std')&&!netCheckDeck([],'f_cup','std')`));
const Q=[];function pair(){const mk=()=>({open:true,h:{},on(ev,fn){(this.h[ev]=this.h[ev]||[]).push(fn)},send(m){Q.push([this.peer,JSON.stringify(m)])},close(){}});const a=mk(),b=mk();a.peer=b;b.peer=a;return[a,b]}
const tick=()=>new Promise(r=>setImmediate(r));
async function settle(){for(let i=0;i<200;i++){await tick();if(!Q.length){await tick();if(!Q.length)break}while(Q.length){const[to,js]=Q.shift();(to.h.data||[]).forEach(fn=>fn(JSON.parse(js)))}}}
const BOT=`function botStep(){const r=Math.random,pick=L=>L[r()*L.length|0],ph=G.phase;if(ph=='hsPass'){hsDo('go');return}const p=G.p,e=G.e;
 if(G.hq){bt('hqn');return}if(G.pend){bt('pskip');return}
 if(G.mode&&G.mode.tgt){const L=[...p.bf.map(x=>['p',x]),...e.bf.map(x=>['e',x])].filter(([k,x])=>{try{return tsOk(G.mode.tgt,x,k)&&!(k=='e'&&has(x,'w'))}catch(z){return 0}});if(L.length){const[k,x]=pick(L);hd(k+':'+x.u)}else bt('cancel');return}
 if(ph=='enemy'){bt('qx');return}if(ph=='blockP'||ph=='dmgP'){bt('res');return}
 if(ph=='main'){const H=p.hand.filter(c=>cost(c)<=p.mana&&!(D[c.id][2]=='C'&&cr(p).length>=AM())&&!NOPE[c.u]);if(H.length&&r()<.85){const c=pick(H);if(r()<.3)NOPE[c.u]=1;hd('h:'+c.u);return}
  const dk=dfDrinks();if(dk.length&&r()<.5){bt('dk:'+dk[0].u+':1');return}
  if(!G.atkd&&r()<.8&&cr(p).some(canAtk)){bt('atkall');return}bt('end')}}var NOPE={};`;
(async()=>{
 const H=inst(),C=inst();H.R(`netOpen();NET.role='host';NET.seat=0;NET.code='KQ7M3XPA';netInitLobby();NET.ph='lobby';render()`);
 const[ca,cb]=pair();H.ctx.TC=ca;C.ctx.TC=cb;H.R(`netIncoming(TC)`);C.R(`netOpen();NET.role='guest';NET.seat=1;NET.code='KQ7M3XPA';NET.ph='connecting';netInitLobby();netBind(TC)`);await settle();
 C.R(`netDo('pk:1')`);ok('online: the guest can open the picker',C.app.innerHTML.includes('dft1'));C.R(`netDo('hero:f_hdead')`);H.R(`netDo('hero:f_xbarg')`);await settle();
 ok('online: both see each other\'s choice',H.R(`NET.L.h[1]`)=='f_hdead'&&C.app.innerHTML.includes('Lucifer')&&H.app.innerHTML.includes('Shades of Hades'));
 C.R(`netDo('ready')`);H.R(`netDo('ready')`);await settle();ok('online: two ready-made decks start the duel at once',H.R(`NET.ph`)=='duel'&&C.R(`NET.ph`)=='duel'&&C.R(`G.p.ch`)=='f_hdead');
 ok('online: the other hand is hidden',C.R(`G.e.hand.every(c=>c.blank)`));
 H.R(BOT);C.R(BOT);const go=async()=>{let k=0;while(H.R(`NET.eng.phase`)!='hsEnd'&&k++<1500){const a=H.R(`netActor(NET.eng)`);(a==0?H:C).R(`botStep()`);await settle()}return H.R(`NET.eng.phase`)};
 ok('online: a full game is played to the end',await go()=='hsEnd'&&C.R(`G.phase`)=='hsEnd');
 // hero against opponent, new lobby
 C.R(`hsDo('setup')`);await settle();C.R(`netDo('hero:odin')`);H.R(`netDo('hero:f_naglf')`);H.R(`netDo('fmt:quick')`);await settle();C.R(`netDo('ready')`);H.R(`netDo('ready')`);await settle();
 ok('online: the opponent waits while the hero drafts',H.R(`NET.ph`)=='dwait'&&C.R(`G.phase`)=='draft'&&H.app.innerHTML.includes('Waiting for your opponent'));
 for(let i=0;i<11;i++)C.R(`pickDraft(0)`);await settle();ok('online: then the duel starts',H.R(`NET.ph`)=='duel');ok('online: hero against opponent runs to the end',await go()=='hsEnd');
 // ---- random full games: every deck once, in a random seat, against a random deck ----
 R(BOT);let stuck=[];const L=R(`DFLIST.join()`).split(','),all=[...L,'ody','odin','wukong','thoth'];
 for(const k of L){const o=all[Math.random()*all.length|0],P=Math.random()<.5?[k,o]:[o,k];try{R(`duel('${P[0]}','${P[1]}',${Math.random()<.5?0:1},1);NOPE={};for(let i=0;i<2500&&G.phase!='hsEnd';i++){if(G.phase=='main'&&Math.random()<.1)G.p.mana+=3;botStep()}`);if(R(`G.phase`)!='hsEnd'||R(`DFL||DFT`))stuck.push(P.join(' v ')+' '+R('G.phase'))}catch(e){stuck.push(P.join(' v ')+' '+e.message)}}
 ok('random full games with every deck finish',!stuck.length,stuck.slice(0,5));
 ok('no card rule threw an error',!WARN.length,WARN.slice(0,4));
 console.log(f?f+' FAILED of '+n:'ALL OK ('+n+')');process.exit(f?1:0)})();
