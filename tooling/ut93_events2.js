// ut93_events2: the Fates, the Armory, the Godsend, the small chest (patch_events2)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
vm.runInContext(`var set=(m,l)=>{G.p.bf=[];G.p.gy=[];G.p.hand=[];G.e.bf=[];G.e.gy=[];G.e.life=40;G.p.mana=m;G.p.life=l||20;G.turn=5;G.phase='main';G.mode=0;G.pend=0;G.tpk=G.tpm=0;G.p.evT=G.p.oathT=0;G.p.deck=['hopl','spear','sent','hopl','spear'].map(k=>mk(k))},
 pt=(k,s)=>{const c=mk(k);c.sick=0;(s||G.p).bf.push(c);return c},hv=k=>{const c=mk(k);G.p.hand.push(c);return c},pl=(c,t)=>{hd('h:'+c.u);if(t)hd('p:'+t.u)},wear=(k,t)=>{const a=pt(k);a.on=t.u;return a}`,ctx);
const at=(t,life=20,act=3)=>R(`setChar('ody');G=null;do{newRun()}while(!G.web.ev.includes('${t}'));for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life};G.act=${act};var ND=G.web.nodes.find(n=>n.t=='${t}');G.web.nodes.forEach(n=>n.ch=0);G.pos=ND.id;G.phase='loc';render();var L0=G.p.recs.length`);
const J=e=>JSON.parse(R(`JSON.stringify(${e})`));
const go=()=>R(`G.elt=0;G.boss=0;G.phase='map';G.evs=0;G.rt[G.fi]=0;fight()`);
// words
ok('the words "action point" are gone',!/action point/i.test(src));
// the Fates
const fa=(k,l)=>{at('fates',l);R(`ND.fo=Object.keys(FTO).map(s=>s==ftSeat('${k}')?'${k}':FTO[s][0]);render()`)};
fa('tight');ok('fates: starts at 70%',R('ftOdds()')==70);R(`bt('evstight')`);ok('fates, tight: certain, and used up',R('ftOdds()')==100&&R('ND.used.t')==1);
R('FTF=null');go();const a1=R('G.fst'),b1=R('ftOdds()');go();const a2=R('G.fst'),b2=R('ftOdds()');go();const a3=R('G.fst'),b3=R('ftOdds()');ok('fates, tight: first in exactly 3 fights, then 70% again',a1=='p'&&b1==100&&a2=='p'&&b2==100&&a3=='p'&&b3==70);R("FTF='p'");
fa('weave');R(`bt('evsweave')`);ok('fates, weave: 80%, and it stays in the next act',R('ftOdds()')==80&&R(`(G.a2='odin',ftOdds())`)==80);
fa('sell');R(`bt('evssell')`);ok('fates, sell: 50% and 3 Rares to choose from',R('ftOdds()')==50&&R('G.phase')=='evt'&&R(`evThree(ND).length==3&&evThree(ND).every(x=>RAR[x]=='R')`));
R(`var W=evThree(ND)[1];bt('evb')`);ok('fates, sell: no taking it back',R('G.phase')=='evt');R(`bt('evp1')`);ok('fates, sell: the Rare joins',R('G.p.recs.length')==R('L0')+1&&R('G.p.recs[L0].id==W')&&R('ND.used.t')==1);R(`bt('evssell')`);ok('fates: once only',R('ftOdds()')==50);ok('fates, sell: it follows you into the next act',R(`(G.a2='odin',ftOdds())`)==50);{R('G.a2=0');const o=[];for(let i=0;i<4;i++){go();o.push(R('ftOdds()'))}ok('fates, sell: over after exactly 4 fights',o.join()=='50,50,50,70')}
{at('fates');const seen=new Set();let good=1;for(let i=0;i<200;i++){const L=J(`(delete ND.fo,evOpts(ND).map(o=>o[0]))`);good&=L.length==3&&R(`${JSON.stringify(L)}.map(ftSeat).join()`)=='tight,weave,sell';L.forEach(x=>seen.add(x))}ok('fates: one option of each seat, and all 9 turn up',good&&seen.size==9);
 R('delete ND.fo');const q=R('evOpts(ND).join()');ok('fates: looking again shows the same three',q==R('evOpts(ND).join()'))}
const f1=who=>{R(`FTF='${who}'`);go();return J(`[G.p.hand.length,G.e.hand.length]`)},base={p:(at('fates'),f1('p')),e:f1('e')};
ok('first turn: an opponent who goes second has 1 more card',base.p[1]==base.e[1]+1);
fa('hands');R(`bt('evshands')`);{const x=f1('p'),y=f1('e');ok('fates, hands: a second opponent gets no extra card, you still do',x[0]==base.p[0]&&x[1]==base.p[1]-1&&y.join()==base.e.join());R(`G.a2='odin'`);ok('fates, hands: for good, in the next act too',f1('p')[1]==base.p[1]-1);R('G.a2=0;delete ND.fo');let h=0;for(let i=0;i<60;i++)h+=R(`(delete ND.fo,evOpts(ND).some(o=>o[0]=='hands'))`)?1:0;ok('fates, hands: never offered twice',h==0)}
fa('spin');R(`bt('evsspin')`);ok('fates, spin: 2 extra cards when second, none when first',f1('e')[0]==base.e[0]+1&&f1('p').join()==base.p.join());ok('fates, spin: the words follow',R(`ftXt('e')`)=='with 2 extra cards'&&R(`ftXt('p')`)=='with an extra card');
fa('mana');R(`bt('evsmana')`);{R(`FTF='e'`);go();R('G.turn=0;G.phase="main";startP()');const m1=R('G.p.mana');R('startP()');const m2=R('G.p.mana');R(`FTF='p'`);go();R('G.turn=0;startP()');const m3=R('G.p.mana');ok('fates, mana: 1 extra on your first turn when second, and only then',m1==3&&m2==2&&m3==2);ok('fates, mana: the words follow',R(`ftXt('e')`)=='with an extra card and 1 extra mana')}
fa('bow');R(`bt('evsbow')`);{const o=[];for(let i=0;i<5;i++){R(`FTF='${i==1?'e':'p'}'`);go();R('G.turn=0;G.phase="main";startP()');const a=R('G.p.mana');R('startP()');o.push(a+''+R('G.p.mana'))}ok('fates, bow: 1 extra mana on the first turn if first, for 4 fights, a fight going second counts too',o.join()=='32,22,32,32,22',o.join())}
fa('bow');R(`bt('evsbow')`);R(`FTF='p'`);go();ok('fates, bow: the wheel says it',R('ftBowT()')==' with 1 extra mana');R(`G.hs={}`);ok('fates, bow: not in duels',R('ftBow()')==0);R(`G.hs=0;FTF='p'`);
fa('slip');R(`bt('evsslip')`);ok('fates, slip: 3 Rares, all upgraded',R('ftOdds()')==0&&R(`G.evs.k=='fp'&&ND.ofr.length==3&&ND.ofr.every(r=>RAR[r.id]=='R'&&r.k==1)`));R(`render();bt('evp2')`);ok('fates, slip: it joins upgraded',R('G.p.recs.length')==R('L0')+1&&R('G.p.recs[L0].k')==1);
{R('FTF=null');const o=[];for(let i=0;i<4;i++){o.push(R('ftOdds()'));go();if(i<3)o.push(R('G.fst'))}ok('fates, slip: second in exactly 3 fights',o.join()=='0,e,0,e,0,e,70')}
fa('tight');R(`bt('evstight')`);R(`ND.used={};ND.fo=['tight','weave','slip'];bt('evsslip')`);ok('fates, slip after tight: the last certainty counts',R('ftOdds()')==0);
fa('snip');R(`bt('evssnip')`);ok('fates, snip: 50%, then choose cards',R('ftOdds()')==50&&R('G.evs.k')=='fs');R(`bt('evk')`);ok('fates, snip: not without a card',R('G.phase')=='evt');
R(`var K0=G.p.recs.slice();bt('evc0');bt('evc1');bt('evc1');bt('evc3')`);ok('fates, snip: a choice can be taken back',J('G.evs.sel').join()=='0,3');R(`render();bt('evk')`);ok('fates, snip: those 2 cards leave',R('G.p.recs.length')==R('L0')-2&&R('!G.p.recs.includes(K0[0])&&!G.p.recs.includes(K0[3])&&G.p.recs.includes(K0[1])')&&R('ND.used.t')==1);
{R('FTF=null');const o=[];for(let i=0;i<3;i++){o.push(R('ftOdds()'));go()}ok('fates, snip: 50% for exactly 2 fights',o.join()=='50,50,70');R(`FTF='p'`)}
fa('snip');R(`G.p.recs=G.p.recs.slice(0,7)`);ok('fates, snip: not with a tiny deck',R(`!!evOpts(ND)[2][4]`));
R(`G.ftk={spin:1,mana:1,hands:1};G.hs={}`);ok('duels know nothing of it',R(`ftCards('p')==1&&ftCards('e')==1&&ftPk('mana')==0`));R('G.hs=0;G.ftk=0');
// the Armory
at('armory');ok('armory: 3 different items',R('new Set(evThree(ND)).size')==3);R(`bt('evst0')`);ok('armory: then choose who wears it',R('G.evs.k')=='aw');R(`bt('evb')`);ok('armory: stepping back is free',R('G.phase')=='loc'&&!R('ND.used.t'));
R(`ND.off=['arsand','arplat','arshld'];bt('evst0');var AI=evArmy()[0].i;bt('evc'+AI)`);ok('armory: bound to that card, deck size unchanged',R(`G.p.recs[AI].arm=='arsand'&&G.p.recs.length==L0&&ND.used.t==1`));
R(`G.p.recs[AI].arm='arsand,arplat';var RR=G.p.recs[AI];G.elt=0;G.boss=0;G.rt[G.fi]=0;fight();set(9);c=mk(RR.id,RR);G.p.hand=[c];var A0=c.a,M0=cost(c);pl(c)`);
ok('armory: enters wearing both, only its own cost paid',R(`G.p.bf.includes(c)&&amOf(c).length==2&&pwr(c)>=A0+3&&G.p.mana==9-M0`));ok('armory: Charge works at once',R('has(c,"h")&&!c.sick'));
ok('armory: the item cannot be moved',/made for its wearer/.test(R(`thWear(G.p.bf.find(a=>a.bd),c,G.p)`)));
R(`bounce(c);amFall()`);ok('armory: leaves with the wearer',R('!G.p.bf.some(a=>a.bd)')&&R('G.p.hand.length')==1);R(`c=G.p.hand[0];G.p.mana=9;G.phase='main';pl(c)`);ok('armory: and comes back with the wearer',R('amOf(c).length')==2);
R(`var e1=mk(RR.id,RR);enter(G.e,e1)`);ok('armory: nothing for the other side',R('amOf(e1).length')==0);
for(const [id,t] of [['arshld',"has(c,'w')"],['arblad',"has(c,'d')"],['arveno',"has(c,'v')"],['arspr','pwr(c)>=A0+3']]){R(`RR.arm='${id}';set(9);c=mk(RR.id,RR);G.p.hand=[c];pl(c)`);ok('armory: '+id,R(t))}
R(`RR.arm='arplat';setChar('ody')`);ok('armory: the deck shows what it wears',R(`(()=>{const L=[];thFxp(mk(RR.id,RR),L);return L.join()})()`).includes('Bronze Breastplate'));
// the Godsend
at('godsend');R(`var W=evThree(ND)[2];bt('evst2')`);ok('godsend: 1 of 3 joins the deck',R('G.p.recs.length')==R('L0')+1&&R('G.p.recs[L0].id==W')&&R('ND.used.t')==1);
const gs=(id,pre='')=>{at('godsend');R(`G.p.recs.push(nrMk('${id}'),nrMk('${id}'));G.elt=0;G.boss=0;G.rt[G.fi]=0;fight();G.phase='main';G.p.bf=[];G.e.bf=[];G.p.gy=[];G.e.hand=[];G.p.mana=2;G.p.deck=[...Array(8)].map(()=>mk('spear'));c=mk('${id}',G.p.recs[L0]);G.p.hand=[c];${pre};var N0=G.p.recs.length`)};
gs('dvins');R('pl(c)');ok('Divine Insight: free, 4 cards, not in the graveyard',R('G.p.hand.length==4&&G.p.mana==2&&!G.p.gy.length'));ok('godsend: only gone from the deck after the fight',R('G.p.recs.length==N0&&G.gone.length')==1);
R(`G.phase='map';render()`);ok('godsend: exactly one copy leaves for good',R(`G.p.recs.length==N0-1&&G.p.recs.filter(r=>r.id=='dvins').length==1&&!G.gone`));
gs('dvhorn');R('UND=null;hd("h:"+c.u)');if(R('G.p.hand.includes(c)'))R('hd("h:"+c.u)');ok('Horn of Plenty: 3 mana, 2 cards',R('G.p.mana==5&&G.p.hand.length==2'));R('doUndo()');ok('Undo gives a one-use card back',R(`G.p.hand.length==1&&G.p.hand[0].id=='dvhorn'&&!(G.gone&&G.gone.length)`));
gs('dvamb','G.p.life=5');R('pl(c)');ok('Ambrosia: 12 life',R('G.p.life')==17);gs('dvamb','G.p.life=G.p.max-3');R('pl(c)');ok('Ambrosia: stops at the maximum while the life cap (instCap) stands',R('G.p.life==G.p.max'));
gs('dvfury',`var h=mk('hopl');G.p.bf=[h];var P0=pwr(h),T0=th(h)`);R('pl(c)');ok('Divine Fury: +3/+3',R('pwr(h)==P0+3&&th(h)==T0+3'));
gs('dvwave',`G.e.bf=[mk('hopl'),mk('spear')]`);R('pl(c)');ok('The Great Wave: all back in hand',R('cr(G.e).length==0&&G.e.hand.length==2'));
gs('dvbolt',`G.e.bf=[mk('gshade'),mk('spear')];var TT0=G.e.bf[0].u`);R(`pl(c);hd('e:'+TT0)`);ok('Thunderbolt: destroys its target',R('G.e.bf.length==1&&G.e.bf[0].id=="spear"&&!G.p.hand.length'));
gs('dvins');R(`G.phase='map';G.gone=0;const k=kOpts(mk('dvins'))`);ok('godsend: nothing to upgrade',R(`kOpts(mk('dvins')).length`)==0);
// the chest: a little stop of its own halfway along a long road, never counted among the places
{const c={0:0,1:0,2:0},bad={};let ev=0,cnt={};const B=(k,v)=>{if(v)bad[k]=(bad[k]||0)+1};for(let i=0;i<300;i++){R(`setChar('${['ody','odin','wukong','thoth'][i%4]}');G=null;newRun()`);
  const r=J(`(()=>{const N=G.web.nodes,E=G.web.edges,L=N.filter(n=>n.t=='chest'),h=evHops(N);return{n:L.length,ev:G.web.ev.length,all:N.length-L.length,ids:N.every((n,i)=>n.id==i),two:L.every(n=>n.adj.length==2&&n.adj.every(a=>N[a].t!='chest'&&N[a].t!='start'&&N[a].adj.includes(n.id)&&!N[a].adj.includes(n.adj.find(b=>b!=a)))),adj:E.every(([a,b])=>N[a].adj.includes(b)&&N[b].adj.includes(a))&&N.reduce((q,n)=>q+n.adj.length,0)==2*E.length,reach:h.every(x=>x<99),last:L.every(n=>n.id>=N.length-L.length),gap:Math.min(99,...L.flatMap(c=>N.filter(q=>q!==c).map(q=>Math.hypot(q.x-c.x,q.y-c.y)))),fight:N.filter(n=>n.t=='fight').length}})()`);
  c[r.n]++;if(r.ev!=7)ev++;cnt[r.all]=(cnt[r.all]||0)+1;B('ids',!r.ids);B('two',!r.two);B('adj',!r.adj);B('reach',!r.reach);B('last',!r.last);B('gap',r.gap<54)}
 ok('chest: 0 to 2 on a map '+JSON.stringify(c),c[0]>30&&c[1]>90&&c[2]>60);ok('chest: always in the middle of a road between two other stops '+JSON.stringify(bad),!Object.keys(bad).length);ok('chest: extra, the number of places stays '+JSON.stringify(cnt),Object.keys(cnt).every(k=>k==26||k==27));ok('chest: never costs a special spot',!ev)}
const road=(life=10)=>{at('fates',life);R(`G.web.nodes=G.web.nodes.filter(n=>n.t!='chest');do{G.web=genWeb()}while(!G.web.nodes.some(n=>n.t=='chest'));var C0=G.web.nodes.find(n=>n.t=='chest'),A0=C0.adj[0],B0=C0.adj[1];[A0,B0].forEach(i=>{const n=G.web.nodes[i];if(n.t=='fight')n.cleared=1;else n.done=1});G.trail={};G.pos=A0;G.phase='map';G.hubMsg='';G.evs=0`)};
R('var CR=chRoll');const chest=(k,life=10)=>{road(life);R(`chRoll=()=>'${k}';goNode(C0.id);chRoll=CR`)};
road();R('goNode(C0.id)');ok('chest: opens on arrival',R('G.phase')=='evt'&&R('G.evs.k')=='chest'&&R('C0.done')==1);R(`bt(G.evs.tk?'evb':'evk')`);ok('chest: then you stand on the road',R('G.phase')=='map'&&R('G.pos==C0.id'));R('goNode(B0)');ok('chest: and walk on',R('G.pos==B0&&G.phase=="map"'));R('goNode(C0.id)');ok('chest: it opens only once',R('G.pos==C0.id&&G.phase=="map"&&!G.evs'));R('goNode(A0)');ok('chest: and back',R('G.pos==A0'));
road();{const a=R('G.act');R(`chRoll=()=>'card';goNode(C0.id);bt('evb');persist();G=null;loadRun()`);ok('chest: costs no action, and stays open after a reload',R('G.act')==a&&R(`G.web.nodes.some(n=>n.t=='chest'&&n.done)&&G.phase=='map'`));R('chRoll=CR')}
chest('act');R(`bt('evk')`);ok('chest: 1 action',R('G.act')==4&&R('G.phase')=='map');chest('heal');ok('chest: 5 life',R('G.p.life')==15);
chest('up');ok('chest: one card upgraded',R('G.p.recs.reduce((n,r)=>n+r.k,0)')==1);chest('card');R(`bt('evb')`);ok('chest: a card can be left',R('G.p.recs.length==L0'));chest('card');R(`bt('evk')`);ok('chest: or taken',R(`G.p.recs.length==L0+1&&RAR[G.p.recs[L0].id]=='U'`));chest('rare');R(`bt('evk')`);ok('chest: a Rare',R(`RAR[G.p.recs[L0].id]=='R'`));
{const c={};for(let i=0;i<4000;i++){const k=R('chRoll()');c[k]=(c[k]||0)+1}ok('chest: odds '+JSON.stringify(c),c.act>1050&&c.rare>300&&c.rare<510&&Object.keys(c).length==5)}
// Odin's and Wukong's own: other names and pictures, the same rules
for(const [h,q] of [['odin','n'],['wukong','w']]){ok(h+': six items and six gifts of his own, no name used twice',R(`Object.keys(EVOWN.${h}).length==12&&Object.keys(EVOWN.${h}).every(b=>{const i='${q}'+b;return D[i]&&D[i][0]!=D[b][0]&&D[i].slice(1,7).join()==D[b].slice(1,7).join()&&AMU[i]===AMU[b]&&FX[i]===FX[b]&&TS[i]===TS[b]&&RAR[i]==RAR[b]&&Object.keys(D).filter(k=>D[k][0]==D[i][0]).length==1})`));
 R(`setChar('${h}');G=null;newRun()`);for(const [t,L] of [['armory','ARM0'],['godsend','GOD0']])ok(h+': '+t+' offers three of them',R(`(()=>{for(let i=0;i<40;i++){const o=evThree({t:'${t}'});if(o.length!=3||new Set(o).size!=3||o.some(x=>x[0]!='${q}'||!${L}.includes(evBase(x))))return false}return true})()`));
 ok(h+': his own words at the Fates',R(`(G.p.recs=G.p.recs||[],1)&&evOpts({t:'fates'}).every(o=>o[1]!=FTW.ody[o[0]][0])&&evOpts({t:'fates',fo:['tight','weave','sell']}).map(o=>o[0]).join()=='tight,weave,sell'&&Object.values(FTO).flat().every(k=>FTW[mkRlm()][k][0]!=FTW.ody[k][0])`))}
gs('ndvfury',`var h=mk('hopl');G.p.bf=[h];var P0=pwr(h)`);R('pl(c)');ok('Bear Shirt: works like Divine Fury',R('pwr(h)==P0+3'));R('godBurn()');ok('Bear Shirt: gone for good',R(`G.p.recs.filter(r=>r.id=='ndvfury').length==1`));
gs('wdvbolt',`G.e.bf=[mk('gshade'),mk('spear')];var TT0=G.e.bf[0].u`);R(`pl(c);hd('e:'+TT0)`);ok('Thunder Wedge: destroys its target',R('G.e.bf.length==1&&G.e.bf[0].id=="spear"'));
// save and load
at('armory');R(`var O=evThree(ND).join();persist();G=null;loadRun()`);ok('save and load keeps the three items',R('evThree(mkNode()).join()==O'));
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
