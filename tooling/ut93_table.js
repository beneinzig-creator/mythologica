// patch_table: without a page the table stays out of the way, and the pictures it needs exist.
const vm=require('vm'),fs=require('fs'),path=require('path');
const html=fs.readFileSync(process.argv[2]||'n1.html','utf8'),src=html.match(/<script>([\s\S]*)<\/script>/)[1];
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:undefined});
let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const t=fs.readFileSync(path.join(__dirname,'table/table.js'),'utf8');
ok('the build carries the table',src.includes('patch_table: the Polyphemus fight'));
const A=path.join(__dirname,'../art/game/table/');
for(const n of['horn','bell','ship','eye','raven','serp','stave0','stave1','knife','staff0','staff1','seal_st','seal_tr','seal_lp','monkey','demon','ledger','slab','slip','win_ody','win_odin','win_wukong','lost_ody','lost_odin','lost_wukong','bead','jar0','jar1','m_bronze','m_bone',...['poly','circe','sirens','cicones','shades','lotus','suitors','cattle','hector','scylla','charybdis','fenrir','jotnar','forge','muspelheim','hel','loki','norns','fafnir','jormungandr','wildhunt','hrungnir','spider','whitebone','yellowwind','hornkings','heavenlyhost','redboy','erlang','ironfan','macaque','bulldemon','buddhapalm'].flatMap(f=>['bg','grin','roar','wince','dead'].map(m=>f+'/'+m))])ok('picture '+n,fs.existsSync(A+n+'.webp'));
for(const n of['Polyphemus','Circe, Witch of Aeaea','The Sirens','The Cicones','The Shades of Hades','The Lotus-Eaters','The Suitors','Cattle of the Sun','Hector, Tamer of Horses','Scylla','Charybdis',"Fenrir's Brood","The Jotnar","The Dwarven Forge","Muspelheim","Hel's Legion","Loki's Court","The Norns","Fáfnir, the Hoard-Dragon","Jörmungandr, the World Serpent","The Wild Hunt","Hrungnir, the Stone-Hearted","The Spider Cave","The White Bone Spirit","The Yellow Wind Ridge","The Gold and Silver Horn Kings","The Heavenly Host","Red Boy","Erlang Shen, the Three-Eyed","Princess Iron Fan","The Six-Eared Macaque","The Bull Demon King","The Buddha's Palm"])ok('the foe exists by that name: '+n,src.includes("n:'"+n+"'")||src.includes('n:"'+n+'"')||src.includes("n:'"+n.replace("'","\\'")+"'")||src.includes("x.n='"+n+"'"));
// every counter coin a card can ask for has a picture (the Sirens' and the Suitors' once had none)
for(const k of new Set([...src.matchAll(/TRCN(?:\.\w+=|=\{)([^};]*)/g)].flatMap(m=>[...m[1].matchAll(/'([^']+)'/g)].map(x=>x[1]))))ok('counter coin '+k,fs.existsSync(path.join(__dirname,'../art/game/icons/counter/'+k+'_tilt.png')));
ok('what a foe does in answer to a spell is shown at once',src.includes('TFT.again()'));
ok('a guardian\'s fall and a defeat end at the table',src.includes('function ends(S)')&&src.includes('const endOk=')&&src.includes('function endClear()'));
ok('prestige is chosen at the table',src.includes('function spoils(S)')&&!src.includes('/*SPOILS*/'));
ok('no loading screen can open over a fight',src.includes("if(!o)return;if(on&&ldLive())return;")&&/function ldLive\(\)/.test(src));
// duels: the empty-seat painting, a card back for everyone who can be played, and the seat rules are in the build
ok('duels are played at the table',src.includes('const duel=()=>')&&src.includes('G.hs?duel():')&&fs.existsSync(A+'duel/bg.webp'));
ok('the other hand is never named at the table',src.includes("put('eh',c,'e','',0,du?slot(i):0)"));
{const c2=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},document:{getElementById:()=>({innerHTML:'',style:{},classList:{add(){},remove(){},toggle(){}}}),documentElement:{style:{setProperty(){}},classList:{add(){},remove(){},toggle(){}},dataset:{}},querySelectorAll:()=>[],querySelector:()=>null,createElement:()=>({style:{}}),body:{appendChild(){}},head:{appendChild(){}}}});let L=null;try{vm.runInContext(src,c2);L=vm.runInContext("DFLIST.map(k=>(SCN[CHARS[k].df.n]||{}).id||CHARS[k].n)",c2)}catch(e){console.log(e.message)}
 ok('every playable opponent has a card back',!!L&&L.length>50&&L.every(i=>fs.existsSync(path.join(__dirname,'../art/game/back/en/'+i+'.jpg'))||(console.log('  no back:',i),false)))}
const cut=t.slice(0,t.indexOf('\nif(TFT.want'));ok('no page: off, and wants nothing',vm.runInContext('(()=>{'+cut+';return TFT.on===false&&TFT.want()===false&&!TFT.load})()',ctx));
console.log(f?'FAILS '+f:'ALL OK');process.exit(f?1:0);
