// ut98_eventonly: event cards cannot be upgraded or copied (patch_eventonly)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};


const EV_=JSON.parse(R('JSON.stringify([...EVO])'));ok('the list holds every event card ('+EV_.length+')',EV_.length>50&&R(`[...EVO].every(id=>D[id])`)&&R(`Object.keys(D).filter(k=>['Item','Godsend','Demon','Curse'].includes(LORE[k])&&RAR[k]!='L').every(k=>EVO.has(k)||POOL.includes(k)||!GODS.concat(ARMO,EVX,EVG,EVL,EVD).includes(k))`));
for(const h of ['ody','odin','wukong','thoth']){R(`setChar('${h}')`);ok(h+': no card of the hero\'s own is on it',R(`POOL.every(x=>!EVO.has(x))`))}
const at=(t,act=3)=>R(`setChar('ody');G=null;do{newRun()}while(!G.web.ev.includes('${t}'));for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);G.p.life=20;G.act=${act};var ND=G.web.nodes.find(n=>n.t=='${t}');G.pos=ND.id;G.phase='loc';render();G.p.recs.push(nrMk('gshade'),nrMk('bjar'));var IS=G.p.recs.length-2,IJ=G.p.recs.length-1,N0=G.p.recs.length`);
const same=()=>R(`G.p.recs.length==N0&&G.p.recs[IS].k==0&&G.p.recs[IS].a==0&&!G.p.recs[IS].bl&&!G.p.recs[IS].arm`);
at('fount');ok('nothing upgrades them on the map',R(`[...EVO].every(id=>!upgOpts(nrMk(id)).length&&!mkUpgable(nrMk(id)))`));
ok('prestige: an event army member still gets a choice after a win',R(`['gshade','bsailor','ghorse',...EVD].every(id=>kOpts(mk(id,nrMk(id))).length==2)`));
const click=i=>R(`document.onclick({target:{closest:q=>q=='[data-rm]'?{dataset:{rm:'${i}'}}:null}})`);
for(const m of ['dup','upg']){at('fount');R(`G.phase='remove';G.rmMode='${m}';G.rm=-1`);click(R('IS'));ok('altar '+m+': refused, and it says why',R('G.rm')==-1&&R('G.hubMsg==EVONO'))}
at('fount');R(`G.phase='remove';G.rmMode='rem';G.rm=-1`);click(R('IS'));ok('removing one is still allowed',R('G.rm==IS'));
at('den');ok('den: not on the anvil, not under the cups',R(`!denOk('anvil',G.p.recs[IS])&&!denOk('cups',G.p.recs[IS])&&denOk('cut',G.p.recs[IS])`));
ok('Occultist: no Blood Ink, Double or Blood Pact',R(`['ink','twin','pact'].every(k=>!RIT[k].ok(G.p.recs[IS])&&!RIT[k].ok(G.p.recs[IJ]))`));
at('occult');R(`ND.rit=['soul','twin','pact'];bt('evssoul');var HO=G.p.recs.findIndex(r=>isC(mk(r.id))&&!evOnly(r));bt('evc'+HO);bt('evc'+IS)`);ok('Two Souls: an event army member can\'t take in another',same()&&R('G.p.life')==20);
R(`G.evs.sel=[];bt('evc'+IS);bt('evc'+HO)`);ok('Two Souls: but it can be the one given up',R('G.p.recs.length')==R('N0')-1);
at('armory');R(`bt('evst0');bt('evc'+IS)`);ok('Armory: an event army member can\'t be the wearer',same());R(`bt('evc'+G.p.recs.findIndex(r=>isC(mk(r.id))&&!evOnly(r)))`);ok('Armory: any other can',R('G.p.recs.some(r=>r.arm)'));
at('market'==0?'':'fount');R(`setChar('wukong');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);FTF='p';G.elt=0;G.boss=0;G.rt=[0,0,0,0];fight();var P=G.p;P.deck=[];P.mana=0;P.mir=1;fxRun(P,mk('bjar'),null)`);
ok('Mirror Hair: an event spell is cast once, and the mirror waits',R('P.mana')==2&&R('P.mir')==1);R(`P.pid='bjar';FX.wecho(P,G.e,null)`);ok('Afterimage does not repeat it',R('P.mana')==2);R(`FX.wchange(P,G.e,null)`);ok('Seventy-Two Changes does not copy it',R('P.deck.length')==0);
R(`P.pid='wdart';FX.wchange(P,G.e,null)`);ok('but copies an ordinary card',R('P.deck.length')==2);
R(`P.bf=[mk('gshade')];var T0=P.bf[0];FX.yechoes(P,G.e,T0)`);ok('Echoes of the Past does not copy an event army member',R('P.bf.length')==1);
ok('the hover box says so',R(`(()=>{const a=[],b=[];thFxp(mk('gshade'),a);thFxp(mk('bjar'),b);return a.join().includes('only by prestige')&&b.join().includes("can't be copied or upgraded")})()`));
console.log(f?'FAILED '+f:'ALL OK '+n);if(f)process.exitCode=1;
