// v127: Steady climb: one visible ramp, elite/boss extras per act, enemy spells grow with the ramp's power, Whirlpool text
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e.replace(/\bconst /g,"var "),ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const J=x=>JSON.stringify(R(x));
ok('ramp has 12 entries, Act I starts at -6 life',R('SCL.length')==12&&J('SCL[0]')=='[-6,0,0]'&&J('SCL[7]')=='[14,0,0]'&&J('SCL[11]')=='[13,1,0]');
R("setChar('ody');newRun();G.p.recs='spear,spear,sailor,sailor,peltast,peltast,hopl,hopl,thess,thess,ox,ox,camp,argus,charon'.split(',').map(id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0}))");
// Act I regular fight 1: base life + SCL[0], no spell bonus
R("G.fi=0;G.boss=0;G.elt=0;G.rt[0]=0;fight()");
ok('Act I fight 1 life = base + ramp',R('G.e.max')==R('EN[0].l+SCL[0][0]'));
ok('Act I regular enemy spells: no bonus',R('xb(G.e)')==0);
// Act I elite: ramp + elite extra (+4 life, +1 power) and spells +1
R("G.fi=1;G.elt=1;fight()");
ok('Act I elite life = base + ramp + 4',R('G.e.max')==R('ELITES[0].l+SCL[1][0]+4'));
ok('Act I elite spells grow by its +1 power',R('xb(G.e)')==1);
ok('Act I elite army members got +1 power',R('G.e.sx')==1);
// Act I boss: sc + 4
R("G.elt=0;G.boss=1;G.bi=0;fight()");
ok('Act I boss life = base + sc + 4',R('G.e.max')==R('BOSS[0].l+BOSS[0].sc[0]+4'));
ok('bosses keep their +2 spell bonus',R('xb(G.e)')==2);
// Act II boss: +4/+1 built in, +6 life from the climb
R("G.a2='odin';G.boss=1;G.bi=0;fight()");
ok('Act II boss life = base + sc + 10',R('G.e.max')==R('BOSS[0].l+BOSS[0].sc[0]+10'));
// Act III regular: power ramp now reaches spells
R("G.a2=0;G.a3=1;G.boss=0;G.elt=0;G.fi=0;G.rt[0]=0;fight()");
ok('Act III regular spells grow by the ramp power (+1)',R('xb(G.e)')==1);
// Beast finale: A3BS + finale extra
R("G.boss=1;G.fin=1;G.bi=BOSS.findIndex(b=>b.n.startsWith('The Beast'));fight()");
ok('the Beast gets A3BS + the finale extra (+17 life)',R('G.e.max')==R('BOSS[G.bi].l+BOSS[G.bi].sc[0]+17'));
ok('player sees opponent spells only, not their own, boosted',R('xb(G.p)')==0);
ok('Whirlpool text says every fourth turn',/every fourth turn/.test(src)&&!/every third turn of your opponent/.test(src));
ok('boss life after the pass',R("BOSS.find(b=>b.n.startsWith('Jörmungandr')).l")==19&&R("BOSS.find(b=>b.n.startsWith('Abaddon')).l")==13);
console.log(f?'FAILS '+f:'ALL OK');
