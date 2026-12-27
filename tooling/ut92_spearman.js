// patch_spearman: the Ithacan Spearman says Phalanx and is a Phalanx card, but a starting card never bends the draft toward its archetype.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
ok('it is a Phalanx card',R("TAG.spear=='P'"));
ok('the card prints "Phalanx." and nothing else; the hover explains it',R("(()=>{G={ch:'ody',p:side([],20),e:side([],20),phase:'main',turn:1,log:[],sel:[],tg:{}};const t=(card(mk('spear'),'h')||'').replace(/<[^>]*>/g,' ').replace(/ +/g,' ');return /Human soldier Phalanx\\. 1 \\/ 3/.test(t)&&/Phalanx : \\+2 power in defense form/.test(t)})()"));
ok('defense form gives it +2 power and +2 health',R("(()=>{const c=mk('spear');G={p:side([],20),e:side([],20),phase:'main',turn:1,log:[]};G.p.bf=[c];const a=pwr(c),b=th(c);c.def=1;return pwr(c)==a+2&&th(c)==b+2})()"));
// same random numbers, with and without the archetype on the Spearman: every offer must be the same
R(`var MR=Math.random,sd=1;var deal=(mode,tag,rec)=>{if(tag)TAG.spear='P';else delete TAG.spear;sd=7;Math.random=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};const out=[];
 G={ch:'ody',p:{recs:rec.map(id=>({id})),hand:[],bf:[],deck:[]},log:[],phase:'draft'};for(let i=0;i<150;i++){G.cs=G.cn=0;G.dr={mode,picks:mode=='start'?rec:[]};const r=dealDraft();out.push((r||G.dr.off).map(x=>x.id||x).join())}Math.random=MR;TAG.spear='P';return out.join('|')}`);
const S=JSON.stringify(['spear','spear','spear','spear']);
for(const m of ['start','reward'])ok(`draft (${m}): four Spearmen in the deck change no offer`,R(`deal('${m}',1,${S})==deal('${m}',0,${S})`));
ok('while a drafted Phalanx card does (the test can tell)',R(`deal('reward',1,['hopl','hopl','hopl','hopl'])!=deal('reward',1,${S})`));
console.log(f?'FAILS '+f:'ALL OK');
