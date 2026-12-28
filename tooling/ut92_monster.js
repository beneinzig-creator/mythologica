// ut92_monster: the Sleeping Monster spot and the Dragon of Colchis (patch_monster)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const app={innerHTML:'',insertAdjacentHTML(a,b){this.innerHTML+=b},querySelector:()=>null,querySelectorAll:()=>[]};
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:i=>i=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx),J=e=>JSON.parse(R(`JSON.stringify(${e})`));let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
const at=(life=20)=>R(`if(typeof RND!='undefined')Math.random=RND;setChar('ody');G=null;do{newRun()}while(!G.web.ev.includes('sleep'));for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life};var ND=G.web.nodes.find(n=>n.t=='sleep');G.pos=ND.id;G.phase='loc';render();var L0=G.p.recs.length`);
// a fight with a set board: ids on the player's side, ready to act
const fight=(ids=[],hand=[])=>{at();R(`Math.random0=Math.random;monFight();G.p.hand=${JSON.stringify(hand)}.map(x=>mk(x));G.p.bf=${JSON.stringify(ids)}.map(x=>{const c=mk(x);c.sick=0;return c});G.p.mana=9;var M=G.mon,DR=M.c;M.up=1;render()`)};
const hit=async(sel)=>{R(`G.phase='main';G.sel=${sel}.map(i=>cr(G.p)[i].u);G.sel.forEach(u=>{const c=G.p.bf.find(x=>x.u==u);c.tap=0;c.sick=0});bt('atk')`);for(let k=0;k<30&&R('G.phase')!='main'&&!['kleos','lost'].includes(R('G.phase'));k++){await tick();if(R('G.cmb'))R(`resolve()`)}};
const tick=()=>new Promise(r=>setImmediate(r));
const turn=async(mv)=>{R(`G.mon.next='${mv}';G.phase='main';enemyTurn()`);for(let k=0;k<4000&&R('G.phase')=='enemy';k++)await tick()};
(async()=>{
// 1. the spot: switched off for now (MONON), so the rest of this test switches it on
{let c=0;for(let i=0;i<60;i++){R(`setChar('ody');G=null;newRun()`);if(R(`G.web.nodes.some(n=>n.t=='sleep')`))c++}ok('spot: set aside, on no map',c==0)}
R('MONON=1');
{let c=0,bad=0;for(let i=0;i<60;i++){R(`setChar('ody');G=null;newRun()`);if(R(`G.web.ev.includes('sleep')`)){c++;if(R(`G.web.nodes.find(n=>n.t=='sleep').id`)<14)bad++}}ok(`spot: on ${c} of 60 maps, always on the outer ring`,c>5&&!bad)}
{let c=0;for(const h of['odin','wukong','thoth'])for(let i=0;i<30;i++){R(`setChar('${h}');G=null;newRun()`);if(R(`G.web.ev.includes('sleep')`))c++}ok('spot: only in the realm of Odysseus until the others are built',c==0)}
R(`var RND=Math.random`);
at();R(`Math.random=()=>.99;bt('evscreep')`);ok('step 1: an upgraded Uncommon',R(`G.p.recs.length==L0+1&&RAR[G.p.recs.at(-1).id]=='U'&&G.p.recs.at(-1).k>=1&&ND.used.st==1&&G.phase=='loc'`));
R(`bt('evscreep')`);ok('step 2: a choice of 2 Rares',R(`G.phase=='evt'&&G.evs.off.length==2&&new Set(G.evs.off).size==2&&G.evs.off.every(x=>RAR[x]=='R')`));R(`bt('evb')`);ok('step 2: no way back before choosing',R('G.phase')=='evt');R(`bt('evp1')`);ok('step 2: the Rare is yours',R(`G.p.recs.length==L0+2&&G.phase=='loc'`));
R(`bt('evscreep')`);ok('step 3: a Legendary, and the spot is used up',R(`G.p.recs.length==L0+3&&RAR[G.p.recs.at(-1).id]=='L'&&!!ND.used.t`));R(`bt('evscreep');bt('evswake')`);ok('used up means used up',R(`G.phase=='loc'&&G.p.recs.length==L0+3`));
at();R(`bt('hdone')`);ok('slipping away leaves it asleep for later',R(`G.phase=='map'&&!ND.done`));
at();R(`Math.random=()=>0;bt('evscreep')`);ok('it can wake on the first step, and gives nothing then',R(`G.phase=='evt'&&G.evs.k=='mw'&&G.p.recs.length==L0`));R(`bt('evb');bt('evscreep')`);ok('once awake there is no way back',R(`G.phase=='evt'`));R(`Math.random=RND`);
at();R(`bt('evswake');G=null;loadRun()`);ok('waking it survives a reload',R(`G.phase=='evt'&&G.evs.k=='mw'`));
at();R(`G.fi=FLOORS;bt('evswake');bt('evscreep')`);ok('after four victories it is left to sleep',R(`G.phase=='loc'&&G.p.recs.length==L0`));
{const h=J(`(()=>{const o=[0,0,0];for(let s=0;s<3;s++)for(let i=0;i<4000;i++)if(Math.random()<MONW[s])o[s]++;return o.map(x=>Math.round(x/40))})()`);ok('chances 15, 35, 60: '+h.join(),Math.abs(h[0]-15)<4&&Math.abs(h[1]-35)<4&&Math.abs(h[2]-60)<4)}
// 2. the fight: one truth for its health
fight(['hopl','hopl']);ok('the Dragon and the Fleece are there from the start, no hand, no deck',R(`G.e.bf.map(x=>x.id).join()=='cdrag,cgold'&&!G.e.hand.length&&!G.e.deck.length&&G.e.life==MONS.hp&&th(DR)==MONS.hp`));
R(`DR.dmg+=3;sweep();chk()`);ok('damage on the card is damage to the opponent',R(`G.e.life==MONS.hp-3&&M.hp==G.e.life`));R(`G.e.life-=2;sweep();chk()`);ok('and the other way round',R(`DR.dmg==5&&M.hp==MONS.hp-5`));R(`G.e.life+=50;sweep()`);ok('never above its maximum',R(`G.e.life==MONS.hp&&DR.dmg==0`));
for(const[nm,x]of[['tapping','DR.tap=1;DR.frz=1'],['destroying','destroyIt(G.e,DR)'],['returning','bounce(DR)'],['stealing','G.e.bf.splice(G.e.bf.indexOf(DR),1);G.p.bf.push(DR)'],['venom','DR.vn=1'],['erasing','thErase(DR,G.p)'],['sundering','thSunder(DR,G.p)']]){fight(['hopl']);R(`${x};sweep();chk()`);ok(nm+' it deals 4 damage instead',R(`G.e.bf.filter(c=>c.id=='cdrag').length==1&&G.e.bf[0]===DR&&!DR.tap&&!DR.frz&&G.e.life==MONS.hp-4&&!G.p.bf.concat(G.p.hand,G.e.hand,G.e.gy).some(c=>c.id=='cdrag')`))}
fight(['hopl']);R(`DR.pa-=9;DR.pd-=2;sweep()`);ok('its power stops at 3, lost health is damage',R(`pwr(DR)==3&&G.e.life==MONS.hp-2`));
fight(['hopl']);R(`DR.dmg+=99;sweep();chk()`);ok('killing it wins',R(`G.phase=='kleos'`));R(`var A0=G.act,F0=G.fi;startReward()`);ok('win: 1 victory, 3 actions, a choice of 2 Legendaries instead of the draft',R(`G.fi==F0+1&&G.act==A0+3&&G.phase!='draft'&&ND.cleared==1&&!G.mon`)&&(R(`!!(G.mk&&JSON.stringify(G.mk).length)||!!G.mkPend`)));
ok('and the choice opens by itself',R(`G.phase=='mkt'&&!!G.mk`)&&/The Dragon is dead/.test(app.innerHTML));
// 3. its moves
fight(['hopl','ajax']);R(`var C=cr(G.p),T=strongest(C),H=C.map(x=>x.dmg)`);await turn('coil');ok('Coil: 3 damage to the strongest',R(`!G.p.bf.includes(T)||T.dmg>=3`));
fight(['ajax','hopl']);await turn('coil');ok('Coil: it cannot attack next turn, but it can block',R(`(()=>{const t=cr(G.p).find(x=>x.coil);return !!t&&!canAtk(t)&&canBlock(t,DR)})()`));ok('then it attacks, and stays ready to block',R(`G.phase=='blockP'&&G.cmb.atk.includes(DR.u)&&!DR.tap`));
R(`var LF=G.p.life,PW=pwr(DR);resolve()`);for(let k=0;k<200&&R('G.phase')!='main';k++)await tick();ok('unblocked, it hits you for its power',R(`G.p.life==LF-PW&&G.phase=='main'&&G.turn>=2`));ok('the crushed one is still held on your turn',R(`cr(G.p).some(x=>x.coil&&!canAtk(x))`));await turn('sweep');ok('and free the turn after',R(`!cr(G.p).some(x=>x.coil)`));
ok('Tail Sweep: power 2 or less cannot block, 3 or more can',R(`DR.swp==1&&!canBlock(Object.assign(mk('hopl'),{a:2,f:''}),DR)&&canBlock(Object.assign(mk('hopl'),{a:3,f:''}),DR)`));
fight(['ajax','ajax']);await turn('breath');ok('Venom Breath: 2 to each',R(`cr(G.p).every(x=>x.dmg==2)`));
fight(['ajax'],['spearc','spearc']);await turn('eye');R(`resolve()`);for(let k=0;k<200&&R('G.phase')!='main';k++)await tick();R(`G.p.mana=9;var HP0=G.e.life,MN=G.p.mana;cast(G.p.hand.find(x=>x.id=='spearc'),DR)`);ok('The Eye: the next spell is paid for and does nothing',R(`G.e.life==HP0&&G.p.mana<MN&&!M.eye`));R(`cast(G.p.hand.find(x=>x.id=='spearc'),DR)`);ok('and the one after that works',R(`G.e.life<HP0`));
{let bad=0;fight(['ajax']);for(let i=0;i<300;i++){const l=R('M.last=M.next'),x=R('monNext()');if(l==x)bad++}ok('never the same move twice running',!bad);R(`G.p.bf=[]`);let b2=0;for(let i=0;i<100;i++)if(['coil','breath'].includes(R('monNext()')))b2++;ok('no Coil or Breath announced against an empty board',!b2)}
// 4. the Fleece
fight(['ajax','hopl']);R(`G.p.life=10;G.e.life-=5;sweep();chk()`);ok('5 damage in a turn is not enough',R(`!M.fl`));R(`G.e.life-=1;sweep();chk()`);ok('6 is: the Fleece changes hands, +2/+2',R(`!!M.fl&&G.p.bf.includes(M.fl)&&!G.e.bf.some(x=>x.id=='cgold')&&M.fl.on==strongest(cr(G.p)).u`));
R(`var W=G.p.bf.find(x=>x.u==M.fl.on),L1=G.p.life,H1=G.e.life`);ok('the wearer has +2/+2',R(`pwr(W)-pwr(Object.assign(mk(W.id),{}))>=2`));await turn('sweep');ok('the Dragon attacks the wearer, tapped or not, and no longer heals',R(`G.cmb.tg[DR.u]==W.u&&G.e.life==H1`));R(`resolve()`);for(let k=0;k<200&&R('G.phase')!='main';k++)await tick();ok('you heal 2 at the start of your turn',R(`G.phase!='main'||!M.fl||G.p.life==L1+2`));
fight(['ajax']);R(`G.e.life-=6;sweep();chk();W=G.p.bf.find(x=>x.u==M.fl.on);W.rs=1;W.dmg=99;sweep();chk()`);ok('when the wearer dies, the Dragon has it back',R(`!M.fl&&G.e.bf.some(x=>x.id=='cgold')&&!G.p.bf.concat(G.p.gy,G.p.hand).some(x=>x.id=='cfleece')`));R(`sweep();chk()`);
fight(['ajax']);R(`G.e.life-=6;sweep();chk();offer(G.p,cr(G.p)[0]);sweep();chk()`);ok('offering the wearer gives it back too',R(`!M.fl&&G.e.bf.some(x=>x.id=='cgold')`));
fight([]);R(`G.e.life-=8;sweep();chk()`);ok('nobody to carry it: it stays on the oak',R(`!M.fl`));
fight(['ajax']);R(`G.e.life-=5;sweep();chk()`);await turn('eye');ok('the Dragon heals 2 a turn while it has the Fleece',R(`G.e.life==MONS.hp-4`));
fight(['hopl','ajax']);R(`cr(G.p)[0].pa=7;G.phase='main';G.sel=cr(G.p).map(c=>c.u);G.cmb=launch(G.p,cr(G.p),{});resolve()`);ok('the attacker that dealt the most takes it',R(`!!M.fl&&G.p.bf.find(x=>x.u==M.fl.on).id=='hopl'`));
fight(['ajax']);R('M.up=0;var LQ=G.p.life');await turn('eye');for(let k=0;k<200&&R('G.phase')!='main';k++)await tick();ok('its first turn: a move, but no attack',R(`G.phase=='main'&&!G.cmb&&G.p.life==LQ&&M.eye==1`));await turn('sweep');ok('and from then on it attacks',R(`G.phase=='blockP'`));
// 5. rage
fight(['ajax']);R(`G.e.life=Math.floor(MONS.hp/2);sweep();var P0=pwr(DR)`);await turn('eye');ok('rage: +2 power and two Sown Warriors, once',R(`M.rage&&pwr(DR)==P0+2&&G.e.bf.filter(x=>x.id=='csown').length==2`));ok('they do not attack the turn they rise',R(`G.cmb.atk.length==1`));R(`resolve()`);for(let k=0;k<200&&R('G.phase')!='main';k++)await tick();if(R('G.phase')=='main'){await turn('sweep');ok('and never again',R(`G.e.bf.filter(x=>x.id=='csown').length==2&&pwr(DR)==P0+2`))}
at();R(`G.a2=1;monFight()`);ok('Act II: 5 power, 42 life',R(`pwr(G.mon.c)==5&&G.e.life==42`));at();R(`monFight()`);ok('Act I: 4 power, 30 life',R(`pwr(G.mon.c)==4&&G.e.life==30`));
// 6. nothing leaks out of the fight
R(`G=null;setChar('ody');newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.elt=0;G.rt=[0,1,2,3,4,5];fight()`);ok('the next fight is an ordinary one',R(`!G.mon&&!G.e.bf.some(x=>x.id=='cdrag')&&G.e.deck.length>5`));
ok('its cards are in no draft or market',R(`['cdrag','cgold','cfleece','csown'].every(k=>!POOL.includes(k))`));
fight(['ajax']);R(`G.e.life-=6;sweep();chk();G=JSON.parse(JSON.stringify(G));M=G.mon;render();var H3=G.e.life;G.e.bf.find(x=>x.id=='cdrag').dmg+=2;sweep();chk()`);ok('after an undo or a reload it is still one Dragon, and the Fleece is still yours',R(`G.e.life==H3-2&&G.e.bf.filter(x=>x.id=='cdrag').length==1&&G.e.bf.includes(M.c)&&!!M.fl&&G.p.bf.includes(M.fl)&&!G.e.bf.some(x=>x.id=='cgold')`));
console.log(f?'FAILED '+f:'ALL OK '+n);process.exit(f?1:0)})();
