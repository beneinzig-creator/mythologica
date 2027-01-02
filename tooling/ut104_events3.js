// ut104_events3: the Fallen Star, the Feast, the River, the Companion, the Oath Stone, the Four Winds (patch_events3)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={},APP={innerHTML:'',querySelectorAll:()=>[],querySelector:()=>null};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 app:APP,document:{getElementById:k=>k=='app'?APP:({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};
vm.runInContext(`var set=(m,l)=>{G.p.bf=[];G.p.gy=[];G.p.hand=[];G.e.bf=[];G.e.gy=[];G.e.life=40;G.p.mana=m;G.p.life=l||20;G.turn=5;G.phase='main';G.mode=0;G.pend=0;G.tpk=G.tpm=0;G.p.evT=G.p.oathT=0;G.p.deck=['hopl','spear','sent','hopl','spear'].map(k=>mk(k))},
 pt=(k,s)=>{const c=mk(k);c.sick=0;(s||G.p).bf.push(c);return c},hv=k=>{const c=mk(k);G.p.hand.push(c);return c},pl=(c,t)=>{hd('h:'+c.u);if(t)hd('p:'+t.u)},wear=(k,t)=>{const a=pt(k);a.on=t.u;return a}`,ctx);
const at=(t,h='ody',life=20)=>R(`setChar('${h}');G=null;do{newRun()}while(!G.web.ev.includes('${t}'));for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=${life};G.act=3;var ND=G.web.nodes.find(n=>n.t=='${t}');G.pos=ND.id;G.phase='loc';render();var L0=G.p.recs.length,M0=G.p.max`);
R(`var APPH=()=>app.innerHTML`);R('COMPON=WINDSON=1');/* tested here as if they were on the map */const J=e=>JSON.parse(R(`JSON.stringify(${e})`));
const go=(boss=0,el=0)=>R(`G.elt=${el};G.boss=${boss};G.bi=0;G.phase='map';G.evs=0;G.rt[G.fi]=0;fight()`);
/* win the fight that is on: at a fight's own spot, so the reward screen has a place */
const win=()=>R(`G.phase='main';G.e.life=0;G.pos=G.web.nodes.find(n=>n.t=='fight'&&!n.cleared&&!n.el).id;chk()`),done=()=>R(`G.phase='kleos';startReward();if(!e3On()){G.phase='map';G.dr=0;G.evs=0}`);
const T=J('E3T');
// words and places
ok('eighteen events in all',R(`Object.keys(EV).filter(k=>k!='host').length`)==18);
for(const r of ['ody','odin','wukong','thoth','act3'])ok(r+': every new place has a name and a line',T.every(t=>R(`EVR['${t}']['${r}'].length==2&&EVR['${t}']['${r}'].every(x=>x.length>3)`)));
ok('no "run", no "action point", no undefined in their words',R('OATHON=1')&&T.every(t=>{at(t);const h=R(`app.innerHTML`);return !/undefined|NaN|action point|\brun\b/i.test(h.replace(/<style[\s\S]*?<\/style>/g,''))}));
R('OATHON=0');
// the Oath Stone is put off (Ben, Jan 2 2027): off the map, its rules still hold
ok('the Oath Stone is off the map',R(`(()=>{for(let i=0;i<150;i++)if(genWeb().ev.includes('oath'))return false;return true})()`));R('OATHON=1');
// the star
at('star','ody',7);R(`bt('evslife')`);ok('star, life: +10 max life and full',R('G.p.max==M0+10&&G.p.life==G.p.max&&ND.used.t==1'));R(`bt('evspower')`);ok('star: one wish only',R(`G.phase=='loc'`));
at('star');R(`bt('evspower')`);ok('star, power: three cards to choose from',R(`G.evs.e3=='st'`)&&R(`E3ST.every(k=>app.innerHTML.includes(D[k][0]))`));R(`bt('evb')`);ok('star, power: Back takes it back',R(`G.phase=='loc'&&!ND.used.t`));R(`bt('evspower');bt('evp1')`);ok('star, power: the card joins',R(`G.p.recs.length==L0+1&&G.p.recs.at(-1).id=='stchild'&&ND.used.t==1`));
at('star');R(`G.p.recs[0]=nrMk(G.p.recs.find(r=>RAR[r.id]=='C').id);G.p.recs[0].k=3;var CM=e3Com().length,K0=G.p.recs.reduce((n,r)=>n+(RAR[r.id]=='C'?0:r.k),0),C0=G.p.recs.reduce((n,r)=>n+(RAR[r.id]=='C'?r.k:0),0);bt('evsmast')`);ok('star, mastery: every Common once, nothing else, and never a fourth upgrade',R(`CM>3&&G.p.recs.reduce((n,r)=>n+(RAR[r.id]=='C'?r.k:0),0)==C0+CM&&G.p.recs.reduce((n,r)=>n+(RAR[r.id]=='C'?0:r.k),0)==K0&&G.p.recs.every(r=>r.k<=3)`));
ok('its cards cannot be upgraded or copied',R(`E3ST.every(k=>evOnly(k)&&!upgOpts(nrMk(k)).length&&RAR[k]=='L')`));
R(`go_=()=>{G.elt=0;G.boss=0;G.rt[G.fi]=0;fight()}`);go();R(`set(9);var t=pt('hopl'),P0=pwr(t),H0=th(t),b=wear('stblade',t)`);ok('Starforged Blade: +4/+3 and Flying',R(`pwr(t)==P0+4&&th(t)==H0+3&&has(t,'f')`));
R(`set(9);pl(hv('stchild'))`);ok('Child of the Star: 4/4, Ward, 2 cards',R(`G.p.hand.length==2&&pwr(G.p.bf[0])==4&&th(G.p.bf[0])==4&&has(G.p.bf[0],'w')&&G.p.mana==7`));
R(`set(9);pt('stheart');pt('hopl',G.e);var x=G.e.bf[0],D0=x.dmg,E0=G.e.life;e3End(G.p)`);ok('Heart of the Star: 1 to the opponent and each army member',R(`G.e.life==E0-1&&x.dmg==D0+1`));R(`set(9);pt('stheart');G.e.life=1;bt('end')`);ok('Heart of the Star: it can win the fight',R(`G.phase=='kleos'`));
// the feast
at('feast','ody',5);R(`bt('evsbread')`);ok('bread: does not heal you',R('G.p.life==5'));go();ok('bread: 2 extra cards',R('G.p.hand.length')==J('4+1+2'));
at('feast','ody',5);R(`bt('evswine')`);ok('wine: does not heal you, and does not say so',R('G.p.life==5')&&!/heal|whole/i.test(R(`G.hubMsg||''`)));ok('feast: always bread, wine, honey, meat; only the meat heals to full',R(`evOpts({t:'feast'}).map(o=>o[0]+/to full/.test(o[3])).join()`)=='breadfalse,winefalse,honeyfalse,meattrue');go();{const m=[];for(let i=0;i<5;i++){m.push(R('G.p.mana'));R(`startP()`)}ok('wine: 1 extra mana on the first 2 turns only '+m,m.join()=='3,3,2,2,2')}
at('feast','ody',5);R(`bt('evshoney')`);ok('honey: does not heal you at once',R('G.p.life==5'));go();R(`G.p.life=8`);win();ok('honey: +1 max life and heal 5, once a win',R('G.p.max==M0+1&&G.p.life==13'));R('chk()');ok('honey: never twice for one win',R('G.p.max==M0+1&&G.p.life==13'));
at('feast','ody',5);R(`bt('evsmeat')`);ok('meat: +8 max life, healed to full, place used up',R('G.p.max==M0+8&&G.p.life==G.p.max&&ND.used.t==1'));R(`bt('evsmeat')`);ok('meat: only once',R('G.p.max==M0+8'));
at('feast');R(`G.fst3={bread:1};bt('evsbread')`);go();ok('a second feast adds up',R('G.p.hand.length')==9);
// the river
at('river');R(`G.p.recs.push(nrMk('gdebt'));bt('evsdrink3');for(let i=0;i<99;i++)bt('evc'+i)`);ok('river: never below 8',R('G.evs.sel.length==G.p.recs.length-8'));R(`bt('evb')`);ok('river: Back forgets nothing',R('G.p.recs.length==L0+1&&!ND.used.t'));R(`bt('evsdrink3');bt('evc'+(G.p.recs.length-1));bt('evc0');bt('evc0');bt('evk')`);ok('river: a bound curse can go, and a card clicked twice stays',R(`G.p.recs.length==L0&&!G.p.recs.some(r=>r.id=='gdebt')&&ND.used.t==1`));
// the companion
ok('three animals for each hero, 12 names',R(`new Set(Object.values(CPH).flatMap(h=>Object.values(h).map(x=>x[0]))).size`)==12);
for(const h of ['ody','odin','wukong','thoth']){at('comp',h);R(`bt('evsnsteady')`);go();ok(h+': '+R('cpNm()')+' stands there from the start, 1/5',R(`G.p.bf.length>=1&&TOKE.includes(G.p.bf.find(c=>/^cp/.test(c.id)).id)&&th(G.p.bf.find(c=>/^cp/.test(c.id)))-(G.p.bf.find(c=>/^cp/.test(c.id)).def?2:0)==5&&G.p.recs.length==L0`))}
at('comp');R(`bt('evsnclever')`);go();ok('clever: 1 extra card',R('G.p.hand.length')==6);win();ok('the companion earns no prestige',R(`!G.kl.some(x=>/^cp/.test(x.c.id))`));go();ok('and is back in the next fight',R(`G.p.bf.filter(c=>/^cp/.test(c.id)).length`)==1);
at('comp');R(`G.cmp={n:'fierce',l:0};bt('evsagain')`);go();ok('meeting it again: +1/+1',R(`(c=>pwr(c)==4&&th(c)==3&&has(c,'b'))(G.p.bf.find(c=>/^cp/.test(c.id)))`));
at('star');ok('Companion and Winds wait: not on any map, not in the South wind',R(`(()=>{const a=[COMPON,WINDSON];COMPON=WINDSON=0;let r=true;for(let i=0;i<150;i++)if(genWeb().ev.some(k=>k=='comp'||k=='winds'))r=false;r=r&&!wdNew().some(k=>k=='comp'||k=='winds');[COMPON,WINDSON]=a;return r})()`));
// the winds: they change the land, never a fight (Ben, Jan 2 2027)
const use=(t,keep)=>R(`var UE=G.web.nodes.find(n=>EV[n.t]&&n.t!='winds'&&('${t||''}'==''||n.t=='${t||''}'));UE.used={t:1,zz:1};UE.done=1;UE.loot=[1]`);
const beat=()=>R(`var BF=G.web.nodes.filter(n=>n.t=='fight'&&!n.el)[0];BF.cleared=1;G.fi=1`);
at('winds');ok('winds: East and South wait until there is something for them',R(`evOpts(ND).map(o=>!!o[4]).join()`)=='true,true,false,false');R(`bt('evsgeast')`);ok('winds: and cannot be taken before',R(`G.phase=='loc'&&!ND.used.t`));
R(`bt('evsgnorth');bt('evb')`);ok('winds: Back takes the direction back',R(`G.phase=='loc'&&!G.web.wind&&!ND.used.t`));
use();R(`bt('evsgeast');var NL=wdList('east').length;bt('evp0')`);ok('east: the event is as new',R(`(n=>NL==1&&!n.done&&!n.used.t&&!n.used.zz&&!n.loot&&n.t==UE.t&&n.adj===UE.adj)(G.web.nodes[UE.id])&&ND.used.t==1`));
{let bad=[];for(const k of J(`Object.keys(EV).filter(k=>k!='host'&&k!='winds'&&k!='sleep')`)){at('winds');R(`var K9=G.web.nodes.find(n=>EV[n.t]&&n.t!='winds');K9.t='${k}';K9.used={t:1};K9.done=1;if('${k}'=='occult')G.web.oc=1;bt('evsgeast');bt('evp0');G.pos=K9.id;G.phase='loc';render()`);if(!R(`G.web.nodes[K9.id].t=='${k}'&&!mkNode().used.t&&G.phase=='loc'`)||/undefined/.test(R('APPH()')))bad.push(k)}ok('east: every event can be brought back, without exceptions '+bad,!bad.length)}
at('winds');beat();R(`bt('evsgsouth')`);const S1=J('ND.so');R(`bt('evb');bt('evsgsouth')`);ok('south: three events that are not here, the same three when you look again',S1.length==3&&J('ND.so').join()==S1.join()&&S1.every(k=>!J('G.web.ev').includes(k))&&new Set(S1).size==3);
R(`bt('evp1')`);ok('south: it comes to where you beat someone, and can be used',R(`G.web.nodes[BF.id].t`)==S1[1]&&R(`(n=>!n.done&&!n.used.t&&n.o==null&&!n.cleared)(G.web.nodes[BF.id])&&G.web.ev.includes('${S1[1]}')&&G.fi==1`));
at('winds');{const c={};R(`var EVS=G.web.nodes.filter(n=>EV[n.t]).map(n=>n.t);G.web.nodes.forEach(n=>{if(EV[n.t]&&n.t!='winds'){n.t='fight';n.o=0}})`);for(let i=0;i<4000;i++){const k=R(`delete ND.so,wdThree(ND)[0]`);c[k]=(c[k]||0)+1}const a=(c.den+c.fates+c.oracle+c.captive)/4,b=(c.star+c.feast+c.river)/3;ok('south: a very rare event comes about 5 times less often than a common one ('+(a/b).toFixed(1)+')',a/b>3.5&&a/b<6.5)}
at('winds');R(`G.act=0;bt('evsgwest')`);ok('west: 2 free things',R(`G.web.fr==2&&ND.used.t==1`));R(`G.p.life=5;G.pos=G.web.nodes.find(n=>n.t=='camp').id;G.phase='loc';render();bt('hheal');bt('hheal')`);ok('west: healing twice costs nothing, even with no actions',R(`G.p.life==17&&G.act==0&&G.web.fr==0`));
R(`G.pos=G.web.nodes.find(n=>n.t=='camp'&&n.id!=G.pos).id;bt('hheal')`);ok('west: then it is over',R('G.p.life==17'));
at('winds');R(`G.act=3;bt('evsgwest');G.pos=G.web.nodes.find(n=>n.t=='altar').id;G.phase='loc';render();bt('hdup');G.rm=G.p.recs.findIndex(r=>RAR[r.id]=='C');bt('rmyes')`);ok('west: copying a card is free',R(`G.p.recs.length==L0+1&&G.act==3&&G.web.fr==1`));
at('winds');R(`var F0=wdFoes().length,LF=G.p.life;bt('evsgnorth');bt('evp0')`);ok('north: a victory, no actions, no cards',R(`G.fi==1&&G.act==3&&G.p.recs.length==L0&&G.p.life==LF&&wdFoes().length==F0-1&&G.phase=='loc'`));
at('winds');R(`bt('evsgnorth');var EI=wdFoes().findIndex(n=>n.el),EN9=wdFoes()[EI];bt('evp'+EI)`);ok('north: an elite too, and still no reward',R(`EN9.cleared==1&&G.fi==1&&G.act==3&&G.phase=='loc'`));
at('winds');R(`var FOG0=evFog;evFog=()=>true;G.trail={};var SE=new Set(ND.adj.concat(G.web.nodes[0].adj,0,ND.id));bt('evsgnorth')`);ok('north: lists only opponents you have found',R(`(L=>L.every(x=>SE.has(x[0].id))&&L.length==G.web.nodes.filter(n=>n.t=='fight'&&SE.has(n.id)).length&&L.length<G.web.nodes.filter(n=>n.t=='fight').length)(wdList('north'))`));R(`G.web.lit=1`);ok('north: all of them once the Oracle has lifted the fog',R(`wdList('north').length==G.web.nodes.filter(n=>n.t=='fight').length`));R(`evFog=FOG0`);
at('winds');R(`G.fi=3;bt('evsgnorth');bt('evp0')`);ok('north: it can be the fourth victory, and the map opens the last altar',R(`G.fi==4&&G.gift==1&&G.act==5`));
at('winds');R(`bt('evsgwest')`);go();ok('nothing of it in a fight',R(`G.p.hand.length==5&&G.p.mana==2`));
R(`G.web=genWeb()`);ok('the wind stays behind in its land',R('!G.web.fr&&!G.web.wind'));
ok('the Heart of the Star costs 1',R(`D.stheart[1]===1&&cost(mk('stheart'))===1`));
// the oaths
const oa=k=>{at('oath');R(`ND.oa=['${k}'];bt('evso${k}')`)};
{at('oath');let g=1;const s=new Set();for(let i=0;i<120;i++){const L=J('(delete ND.oa,e3Oaths(ND))');g&=L.length==3&&L.map(k=>R(`OAT.${k}.g`)).join()=='0,1,2';L.forEach(k=>s.add(k))}ok('stone: one of each kind, all 6 turn up',g&&s.size==6)}
oa('haste');go();win();done();go();win();ok('haste: 2 fights, 3 actions',R(`G.web.oath.st=='kept'`));{const a=R('G.act');ok('haste: the actions are there',a>=6)}
oa('haste');go();win();done();R(`G.pos=G.web.nodes.find(n=>n.t=='camp').id;G.phase='map';G.phase='loc';bt('x')`);ok('haste: stopping at a place breaks it',R(`G.web.oath.st=='broken'`)&&R('G.p.life>0'));
oa('patience');R('FTF=null');go();ok('patience: the opponent goes first',R(`G.fst=='e'`));win();done();go();ok('patience: twice',R(`G.fst=='e'`));win();done();ok('patience: kept',R(`G.web.oath.st=='kept'`));{let y=0;for(let i=0;i<30;i++){R('G.fts=0');go(1);if(R(`G.fst=='p'`))y++}ok('patience: you go first against the guardian, always',y==30)}
R(`G.web=genWeb();G.phase='map';G.boss=0`);ok('patience: over with the land',R('ftOdds()')==70);R("FTF='p'");
oa('hard');go(1);ok('hardship: +5 life and max life before the guardian',R('G.p.max==M0+5&&G.p.life==25'));oa('hard');R(`G.p.life=5;G.pos=G.web.nodes.find(n=>n.t=='camp').id;G.phase='loc';bt('hheal')`);ok('hardship: resting breaks it',R(`G.web.oath.st=='broken'`)&&R('G.p.life==11'));go(1);ok('hardship: broken, no reward and no penalty',R('G.p.max==M0'));
oa('hard');R(`G.pos=G.web.nodes.find(n=>n.t=='camp').id;G.phase='loc';bt('hdone')`);ok('hardship: only looking in is fine',R(`G.web.oath.st=='on'`));
oa('few');go();R(`G.p.bf=[];G.mx3=0;['hopl','hopl','hopl'].forEach(k=>enter(G.p,mk(k)))`);win();ok('the few: three army members is too many, but you may try again',R(`G.web.oath.st=='on'`));done();go();R(`G.p.bf=[];G.mx3=0;['hopl','hopl'].forEach(k=>enter(G.p,mk(k)))`);win();ok('the few: two is kept',R(`G.web.oath.st=='kept'`));done();R(`render()`);ok('the few: choose up to 3 on the map',R(`G.phase=='evt'&&G.evs.e3=='rm'&&G.evs.max==3`));R(`var L1=G.p.recs.length;[0,1,2,3].forEach(i=>bt('evc'+i));bt('evk')`);ok('the few: three gone, back on the map',R(`G.p.recs.length==L1-3&&G.phase=='map'&&!G.evs`));
oa('glory');R(`var EL=G.web.nodes.filter(n=>n.el)`);const elw=i=>R(`G.elt=EL[${i}].el;G.boss=0;G.pos=EL[${i}].id;fight();G.phase='main';G.e.life=0;chk();`);elw(0);R(`EL[0].cleared=1`);ok('glory: one elite is not enough',R(`G.web.oath.st=='on'`));const a0=R('G.act');elw(1);ok('glory: both, 4 actions',R(`G.web.oath.st=='kept'`)&&R('G.act')==a0+4);
oa('pilgrim');R(`G.web.nodes.filter(n=>EV[n.t]&&n.t!='oath').slice(0,5).forEach(n=>{n.used={t:1};n.done=1});bt('hdone')`);ok('pilgrim: five events, then a copy',R(`G.web.oath.st=='kept'&&G.phase=='evt'&&G.evs.e3=='cp'`));R(`var L1=G.p.recs.length,q=G.p.recs.findIndex(e3Cp);bt('evc'+q)`);ok('pilgrim: the copy joins',R(`G.p.recs.length==L1+1&&G.phase=='map'&&G.p.recs.at(-1).id==G.p.recs[q].id&&G.p.recs.at(-1)!==G.p.recs[q]`));
oa('haste');R(`G.web.oath.n=1`);go(1);win();R(`var OA=G.oaA;startAct2()`);ok('actions won from the guardian wait in the next land',R('OA==3&&G.act==5&&!G.oaA'));R(`A2R=''`);
// saved and loaded, and left alone in duels and lessons
at('comp');R(`bt('evsnfierce');G.web.fr=2;G.fst3={wine:1};G=JSON.parse(JSON.stringify(G))`);go();ok('all of it survives a save',R(`G.p.mana==3&&G.web.fr==2&&G.p.bf.some(c=>/^cp/.test(c.id))`));R(`G.hs={h:['ody','odin']}`);ok('none of it reaches a duel',R(`!e3Wine()&&!e3Chips().length`));
console.log(f?'FAILS '+f:'ALL OK '+n);process.exit(f?1:0);
