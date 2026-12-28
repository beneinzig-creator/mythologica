// ut58: patch_overheal. Healing stops at the current maximum life, which map events can raise above 20 or lower; no action is spent at full life.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const store={};const localStorage={getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]},key:i=>Object.keys(store)[i]||null,get length(){return Object.keys(store).length}};
const el=()=>({style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){}},appendChild(){},querySelector:()=>null,querySelectorAll:()=>[],dataset:{},set innerHTML(v){this._h=v},get innerHTML(){return this._h||''}});
const app=el();
const ctx=vm.createContext({window:{},console,localStorage,setTimeout:()=>{},clearTimeout:()=>{},requestAnimationFrame:()=>{},
 MutationObserver:function(){this.observe=()=>{}},
 document:{getElementById:id=>id=='app'?app:null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),head:el(),documentElement:el()}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0,n=0;const ok=(m,c)=>{n++;console.log(c?'ok  ':'FAIL',m);if(!c)f++};

const camp=(l,m)=>R(`G.p.life=1;G.p.max=${m};G.p.life=${l};G.phase='loc';G.act=5;G.web.nodes[G.pos].t='camp';G.web.nodes[G.pos].used={};G.web.nodes[G.pos].done=0;bt0('hheal');[G.p.life,G.act].join()`);
R(`setChar('ody');G=null;newRun();for(let k=0;k<40&&G.phase=='draft';k++)pickDraft(0);render();1`);
ok('campfire 10 -> 16 of 20',camp(10,20)==='16,4');
ok('campfire 18 -> 20 of 20, not above',camp(18,20)==='20,4');
ok('full life: the campfire takes no action',camp(20,20)==='20,5');
ok('raised maximum: 20 -> 26 of 28',camp(20,28)==='26,4');
ok('raised maximum: 25 -> 28 of 28',camp(25,28)==='28,4');
ok('lowered maximum: 12 -> 15 of 15',camp(12,15)==='15,4');
const btn=l=>{app._h='';R(`G.p.max=20;G.p.life=${l};G.phase='loc';G.act=5;G.web.nodes[G.pos].used={};renderLoc();1`);return /data-b="hheal"( disabled)?/.exec(app._h||'')};
{const a=btn(20),b=btn(12);ok('the Rest button is grey at full life only',!!a&&!!a[1]&&!!b&&!b[1])}
R(`G.p.life=1;G.p.max=28;G.p.life=22;fGain(G.p,20)`);ok('fight heals stop at a raised maximum',R(`G.p.life`)===28);
R(`G.p.life=22;G.p.life+=20`);ok('so does a heal written as +=',R(`G.p.life`)===28);
R(`G.e={life:29,max:30,ovr:0};fGain(G.e,5)`);ok('opponents stop at theirs',R(`G.e.life`)===30);
const chest=l=>R(`G.phase='map';G.p.max=24;G.p.life=${l};G.act=1;chOpen('heal');[G.p.life,G.act].join()`);
ok('chest heals 5, up to the maximum',chest(10)==='15,1'&&chest(22)==='24,1');
ok('chest at full life gives an action instead',chest(24)==='24,2');
R(`G.p.max=20;G.p.life=20;G.p.max+=4;G.p.life+=4`);ok('Fountain: +4 max life gives 24/24',R(`G.p.life+'/'+G.p.max`)==='24/24');
R(`{const s=JSON.parse(JSON.stringify(G.p));G.p.life=s.life;G.elt=0;G.boss=0;G.rt[G.fi]=1;fight();render()}`);ok('24 life is kept into a fight',R(`G.p.life`)===24);
R(`G.p.life-=6;fGain(G.p,20)`);ok('and healing in it stops at 24',R(`G.p.life`)===24);
ok("Odin's Rage-safe heal gives the full amount",R(`hcap(G.p,5)`)===5);
console.log(f?'FAILED '+f:'ALL OK ('+n+' checks)');if(f)process.exitCode=1;
