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
at('fates');ok('fates: starts at 70%',R('ftOdds()')==70);R(`bt('evstight')`);ok('fates, tight: certain, and used up',R('ftOdds()')==100&&R('ND.used.t')==1);
R('FTF=null');go();const a1=R('G.fst'),b1=R('ftOdds()');go();const a2=R('G.fst'),b2=R('ftOdds()');ok('fates, tight: first in exactly 2 fights, then 70% again',a1=='p'&&b1==100&&a2=='p'&&b2==70);R("FTF='p'");
at('fates');R(`bt('evsweave')`);ok('fates, weave: 80%, and it stays in the next act',R('ftOdds()')==80&&R(`(G.a2='odin',ftOdds())`)==80);
at('fates');R(`bt('evssell')`);ok('fates, sell: 50% and 3 Rares to choose from',R('ftOdds()')==50&&R('G.phase')=='evt'&&R(`evThree(ND).length==3&&evThree(ND).every(x=>RAR[x]=='R')`));
R(`var W=evThree(ND)[1];bt('evb')`);ok('fates, sell: no taking it back',R('G.phase')=='evt');R(`bt('evp1')`);ok('fates, sell: the Rare joins',R('G.p.recs.length')==R('L0')+1&&R('G.p.recs[L0].id==W')&&R('ND.used.t')==1);R(`bt('evssell')`);ok('fates: once only',R('ftOdds()')==50);ok('fates, sell: over in the next act',R(`(G.a2='odin',ftOdds())`)==70);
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
// the chest
{const c={0:0,1:0,2:0};let bad=0,ev=0;for(let i=0;i<300;i++){R(`setChar('${['ody','odin','wukong','thoth'][i%4]}');G=null;newRun()`);const r=J('(()=>{const L=G.web.nodes.filter(n=>n.ch);return{n:L.length,b:L.filter(n=>n.t=="start"||n.id<6||EV[n.t]).length,e:G.web.ev.length}})()');c[r.n]++;bad+=r.b;if(r.e!=6)ev++}
 ok('chest: 0 to 2 on a map, beside ordinary stops only '+JSON.stringify(c),c[0]>30&&c[1]>90&&c[2]>60&&!bad);ok('chest: never costs a special spot',!ev)}
const chest=(k,life=10)=>{at('fates',life);R(`G.phase='map';G.hubMsg='';ND=G.web.nodes.find(n=>n.t=='camp');G.pos=ND.id;ND.ch=1;chOpen('${k}');render()`)};
at('fates');R(`ND=G.web.nodes.find(n=>n.t=='camp');ND.ch=1;G.pos=ND.id;G.phase='loc';render()`);ok('chest: opens on arrival',R('G.phase')=='evt'&&R('G.evs.k')=='chest'&&!R('ND.ch'));R(`bt(G.evs.tk?'evb':'evk')`);ok('chest: then the stop itself',R('G.phase')=='loc');
at('fates');R(`ND=G.web.nodes.find(n=>n.t=='fight');ND.ch=1;G.pos=ND.id;G.phase='map';render()`);ok('chest: guarded until the fight is won',R('G.phase')=='map'&&R('ND.ch')==1);R('ND.cleared=1;render()');ok('chest: opens after it',R('G.phase')=='evt');
chest('act');R(`bt('evk')`);ok('chest: 1 action',R('G.act')==4&&R('G.phase')=='map');chest('heal');ok('chest: 5 life',R('G.p.life')==15);
chest('up');ok('chest: one card upgraded',R('G.p.recs.reduce((n,r)=>n+r.k,0)')==1);chest('card');R(`bt('evb')`);ok('chest: a card can be left',R('G.p.recs.length==L0'));chest('card');R(`bt('evk')`);ok('chest: or taken',R(`G.p.recs.length==L0+1&&RAR[G.p.recs[L0].id]=='U'`));chest('rare');R(`bt('evk')`);ok('chest: a Rare',R(`RAR[G.p.recs[L0].id]=='R'`));
{const c={};for(let i=0;i<4000;i++){const k=R('chRoll()');c[k]=(c[k]||0)+1}ok('chest: odds '+JSON.stringify(c),c.act>1050&&c.rare>300&&c.rare<510&&Object.keys(c).length==5)}
// save and load
at('armory');R(`var O=evThree(ND).join();persist();G=null;loadRun()`);ok('save and load keeps the three items',R('evThree(mkNode()).join()==O'));
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
