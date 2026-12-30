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
for(const h of ['ody','odin','wukong','thoth']){R(`setChar('${h}');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0)`);
 for(const z of ['v:0','h:1','p:1','e:1']){const face=k=>R(`card(mk(G.p.recs[0].id,{...G.p.recs[0],k:${k}}),'${z}')`);
  ok(h+' '+z+': none without an upgrade',!/upk/.test(face(0)));
  for(const k of [1,2,3])ok(h+' '+z+': '+k+' upgrade(s), '+k+' chevron(s), once',(face(k).match(/class="upk"/g)||[]).length==1&&face(k).includes('icons/upg'+k+'.webp')&&!/<u>/.test(face(k)));
  ok(h+' '+z+': past three it says how many',face(5).includes('upg3.webp')&&face(5).includes('<u>5</u>'));ok(h+' '+z+': no stars after the name',!face(3).includes('\u2605'))}}
ok('a card without a record has none',!R(`card(mk(POOL[0]),'e:1')`).includes('upk'));
for(const k of [1,2,3])ok('the picture upg'+k+' is there',fs.existsSync(require('path').join(__dirname,'../art/game/icons/upg'+k+'.webp')));
console.log(f?f+' FAILED':'ALL OK',n);process.exit(f?1:0);
