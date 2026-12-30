// ut99_upmark: the badge of an upgraded card (patch_upmark)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};
const el=()=>({style:{},dataset:{},classList:{add(){},remove(){},contains:()=>false,toggle(){}},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({innerWidth:1280,innerHeight:720,sendBeacon:()=>0,fetch:()=>Promise.resolve({}),window:{},console,setTimeout:()=>{},requestAnimationFrame:()=>{},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v},removeItem:k=>{delete store[k]}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],createElement:el,head:{appendChild:()=>{}},body:{appendChild:()=>{}},addEventListener:()=>{},documentElement:{classList:{add(){},remove(){},contains:()=>false,toggle(){}},style:{setProperty(){}},dataset:{}}}});
vm.runInContext(src,ctx);vm.runInContext("FTF='p'",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};

const src0=fs.readFileSync(process.argv[2]||'n1.html','utf8');
const DIR={ody:'',odin:'odin/',wukong:'wukong/',thoth:'thoth/'},FR={ody:/^([curl])s?$/,odin:/^o([curl])s?$/,wukong:/^w([curl])s?$/},there=u=>fs.existsSync(require('path').join(__dirname,'..',u));
for(const h of ['ody','odin','wukong','thoth']){R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0)`);
 for(const z of ['v:0','h:1','p:1','e:1']){const face=k=>R(`card(mk(G.p.recs[0].id,{...G.p.recs[0],k:${k}}),'${z}')`),pic=k=>(face(k).match(/art\/game\/icons\/[a-z]*\/?upg[^)]*/g)||[]);
  ok(h+' '+z+': none without an upgrade',!/upk/.test(face(0)));
  for(const k of [1,2,3])ok(h+' '+z+': '+k+' upgrade(s), '+k+' chevron(s), once',(face(k).match(/class="upk"/g)||[]).length==1&&pic(k).length==1&&pic(k)[0].endsWith(k+'.webp')&&!/<u>/.test(face(k)));
  ok(h+' '+z+': past three it says how many',pic(5)[0].endsWith('3.webp')&&face(5).includes('<u>5</u>'));ok(h+' '+z+': no stars after the name',!face(3).includes('\u2605'))}
 // every card of the hero: his own shield, in the colours of its frame, and the picture exists
 const L=JSON.parse(R(`JSON.stringify(CHARS['${h}'].pool.filter(i=>ARTF[i]).map(i=>[i,afc(i),upShield(i)]))`));
 const own=L.filter(x=>!FR[h]||FR[h].test(x[1]));ok(h+': '+own.length+' of '+L.length+' cards have his own frames',own.length>40);
 ok(h+': his shield, in the colours of the frame',own.every(([i,f,[d,r]])=>d==DIR[h]&&r==(FR[h]?FR[h].exec(f)[1]:'')));
 if(FR[h])ok(h+': all four rarities come up',new Set(own.map(x=>x[2][1])).size==4);
 ok(h+': every picture is there',L.every(([,,[d,r]])=>[1,2,3].every(k=>there('art/game/icons/'+d+'upg'+(r?'_'+r:'')+k+'.webp'))))}
ok('every other card finds a picture too',JSON.parse(R(`JSON.stringify(Object.keys(D).map(upShield))`)).every(([d,r])=>there('art/game/icons/'+d+'upg'+(r?'_'+r:'')+'1.webp')));
ok('a card without a record has none',!R(`card(mk(POOL[0]),'e:1')`).includes('upk'));
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
