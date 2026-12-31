// ut79_fuzz: whole-game fuzz. Plays full runs (Acts I-III, every hero) mixing the sim bot with random player input:
// random cards and targets, offers, stance flips, attacks, Blood price, Undo, End turn at odd moments, and random
// market trades. After every step it checks the game state. A run must never throw, get stuck, lose or duplicate a
// card, or show NaN/negative numbers.
// usage: node ut79_fuzz.js [n1.html] [runs per hero] [seed]   (DBG=1 prints details)
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}},
 window:{addEventListener(){}},addEventListener(){},navigator:{userAgent:''},Image:function(){},Audio:function(){return{play(){return Promise.resolve()},pause(){},addEventListener(){}}}});
vm.runInContext(src,ctx);vm.runInContext(fs.readFileSync(__dirname+'/bot.js','utf8'),ctx);
const ACT=[];const R0=e=>vm.runInContext(e,ctx);const R=e=>{if(/^(hd0|bt\(|doUndo|botMain|botBlock)/.test(e)){let x=e;try{const m=e.match(/^hd0\('[a-z]+:(\d+)'\)/);if(m)x+=' ['+vm.runInContext(`(()=>{for(const s of[G.p,G.e])for(const z of['hand','bf'])for(const c of s[z])if(c.u==${m[1]})return c.id+(s===G.e?'(e)':'');return '?'})()`,ctx)+']'}catch(q){}ACT.push(x);if(ACT.length>8)ACT.shift()}return vm.runInContext(e,ctx)};const tick=()=>new Promise(r=>setImmediate(r));
let seed=+(process.argv[4]||process.env.SEED||7);const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n};
R(`Math.random=(()=>{let s=${seed}>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296}})()`);
// state checks, run after every step
R(`function FZ_INV(){const out=[];const fight=['main','blockP','dmgP','enemy'].includes(G.phase)&&G.p&&G.e;
 const num=(v,n)=>{if(typeof v!='number'||!isFinite(v))out.push(n+' is '+v)};
 if(G.p){num(G.p.life,'your life');num(G.p.max,'your max life');if(G.p.recs)G.p.recs.forEach(r=>{if(!D[r.id])out.push('deck list has unknown card '+r.id)})}
 if(fight){for(const c of G.p.hand)if(D[c.id]&&'SI'.includes(D[c.id][2])&&/target/i.test(D[c.id][6]||'')&&!/untargeted/i.test(D[c.id][6]||'')&&!TS[c.id])out.push('your hand holds '+c.id+', a targeted spell with no targeting rule');num(G.p.mana,'your mana');num(G.e.life,'enemy life');if(G.p.mana<0)out.push('your mana is '+G.p.mana);
  const seen={};for(const s of [G.p,G.e])for(const z of ['hand','bf','deck','gy'])for(const c of (s[z]||[])){
   if(!c||!D[c.id]){out.push('unknown card in '+(s===G.p?'your ':'enemy ')+z+': '+(c&&c.id));continue}
   if(c.u!=null){if(seen[c.u])out.push('card '+c.id+' is in two places ('+seen[c.u]+' and '+z+')');seen[c.u]=z}
   if(z=='bf'){num(c.dmg||0,c.id+' damage');if(D[c.id][2]=='C'&&G.phase=='main'&&!G.cmb&&th(c)-c.dmg<=0&&!c.dead)out.push(c.id+' is on the battlefield with '+(th(c)-c.dmg)+' health')}}}
 return out}`);
const BTNS=['end','atkall','atk','bp','res'];
async function randomMain(){const p=JSON.parse(R("JSON.stringify({h:G.p.hand.map(c=>c.u),b:G.p.bf.map(c=>c.u),e:G.e.bf.map(c=>c.u)})"));const o=rnd(12);
 if(o<5&&p.h.length){R(`hd0('h:${p.h[rnd(p.h.length)]}')`);for(let k=0;k<3&&R('!!(G.mode||G.pend||G.pc)');k++){const q=JSON.parse(R("JSON.stringify({h:G.p.hand.map(c=>c.u),b:G.p.bf.map(c=>c.u),e:G.e.bf.map(c=>c.u)})"));const ts=['ef','pf',...q.e.map(u=>'e:'+u),...q.b.map(u=>'p:'+u),...q.h.map(u=>'h:'+u)];R(`hd0('${ts[rnd(ts.length)]}')`)}
  if(R('!!(G.mode||G.pend||G.pc)')&&rnd(2))R('G.mode=0;G.pend=0;G.pc=0')}
 else if(o==5&&p.b.length)R(`hd0('o:${p.b[rnd(p.b.length)]}')`);
 else if(o==6&&p.b.length)R(`hd0('s:${p.b[rnd(p.b.length)]}')`);
 else if(o==7&&p.b.length)R(`hd0('a:${p.b[rnd(p.b.length)]}')`);
 else if(o==8)R(`bt('${BTNS[1+rnd(3)]}')`);
 else if(o==9&&typeof R('typeof doUndo')=='string'&&R("typeof doUndo=='function'"))R('doUndo()');
 else R("bt('end')")}
const MKB=()=>{const n=R('G.p.recs.length');const a=['mkb','mkc','mkx','mks','mkok','mkr','mku'];for(let i=0;i<3;i++)a.push('mkp'+i,'mku'+i,'mkr'+i);for(let k=0;k<4;k++)a.push('mkg'+rnd(Math.max(1,n)));return a};
(async()=>{const RUNS=+(process.argv[3]||3);const H=(process.env.HEROES||'ody,odin,wukong,thoth').split(',');
 const bugs={};const add=(k,info)=>{if(!bugs[k])bugs[k]={n:0,ex:info+'\n      last: '+ACT.join(' > ')};bugs[k].n++};let fights=0,runs=0,mk=0,und=0;
 for(const h of H)for(let r=0;r<RUNS;r++){runs++;R(`setChar('${h}');resetCnt();G=null;newRun()`);let g=0,last='',same=0,turnSteps=0,fno=-1,lastT=-1;
  for(;;){let ph;try{ph=R('G.phase')}catch(e){add('phase read: '+e.message,h);break}
   const sig=R("JSON.stringify([G.phase,G.turn,G.fi,G.pos,G.p&&G.p.life,G.p&&G.p.hand&&G.p.hand.length,G.p&&G.p.bf&&G.p.bf.length,G.e&&G.e.life,G.e&&G.e.bf&&G.e.bf.length,G.p&&G.p.mana,G.mk&&G.mk.step,G.a2,G.a3,G.act])");
   if(sig==last){if(++same>400){add('stuck in phase '+ph,h+' '+sig);if(process.env.DBG)console.log('STUCK',h,sig,R('G.msg'));break}}else{same=0;last=sig}
   try{
    if(ph=='draft')R('botDraft()');else if(ph=='remove')R('botRemove()');
    else if(ph=='loc'){const nd=R("JSON.stringify((G.web.nodes[G.pos]||{}).t)");
     if(/mkt|market/.test(nd)&&rnd(3)){const nD=R('mkDeals(mkNode()).length');R(`bt('mkd${rnd(Math.max(1,nD))}')`);if(R("G.phase")=='mkt'){mk++;for(let k=0;k<40&&R("G.phase")=='mkt';k++){const b=MKB();R(`bt('${b[rnd(b.length)]}')`);const v=R('JSON.stringify(FZ_INV())');if(v!='[]')add('market: '+JSON.parse(v)[0],h)}
       if(R("G.phase")=='mkt'){R("bt('mkb')");if(R("G.phase")=='mkt'){const st=R('G.mk&&G.mk.step');if(st=='give')add('market: Back does not leave the give step',h);R('mkDone()')}}}}
     if(R('G.phase')=='loc')R('botLoc()')}
    else if(ph=='evt')R('botEvent()');
    else if(ph=='mkt'){const b=MKB();R(`bt('${b[rnd(b.length)]}')`);if(rnd(20)==0)R("bt('mkb')");if(same>50)R('mkDone()')}
    else if(ph=='map'){if(R('G.act')<=0)R('G.act+=2');R('botMap()')}
    else if(ph=='otg')R('otgOffer()');else if(ph=='bossp')R('bossPick(G.bs[Math.random()*2|0])');
    else if(ph=='a3front')R('startFinale()');
    else if(ph=='main'){const f=R('FNO=typeof FNO=="undefined"?0:FNO');const t=R('G.turn');if(t!=lastT){lastT=t;turnSteps=0}
     if(R('G.fi')!==fno&&t<=1){fno=R('G.fi');fights++}
     if(t>60){add('fight runs past 60 turns',h+' vs '+R('G.boss?BOSS[G.bi].n:G.e.nm'));R('G.e.life=0;chk()');continue}
     if(turnSteps++>14||rnd(3)==0)R('botMain()');else{const before=R('UND?1:0');await randomMain();if(before)und++}}
    else if(ph=='blockP'){if(rnd(2))R('botBlock()');else R("bt('res')")}
    else if(ph=='dmgP')R("bt('res')");
    else if(ph=='kleos')R('botKleos()');
    else if(ph=='victory'){const a=R('G.a3?3:G.a2?2:1');if(a==1)R('startAct2()');else if(a==2)R('startAct3()');else break}
    else if(ph=='lost'){R('G.p.life=G.p.max');const b=R('G.boss'),fin=R('G.fin'),a=R('G.a3?3:G.a2?2:1');
     if(!b)R("G.web.nodes[G.pos].cleared=1;G.fi++;G.act+=2;G.phase=G.fi>=FLOORS?'otg':'map'");else if(fin)break;else if(a==1)R('startAct2()');else if(a==2)R('startAct3()');else{R("G.phase='a3front';startFinale()")}}
    else if(ph=='enemy'){}
    else{add('unexpected phase '+ph,h);break}
    const v=JSON.parse(R('JSON.stringify(FZ_INV())'));for(const x of v){add(x.replace(/\d+/g,'#'),h+' '+ph+': '+x+' vs '+R("G.e?G.e.nm:''")+(process.env.LOGS?'\n      log: '+R("G.log.slice(-6).join(' / ')"):''));if(/health/.test(x))R('sweep&&sweep()')}
   }catch(e){const where=(e.stack||'').split('\n').slice(0,3).join(' | ');add('throws: '+e.message,h+' '+ph+' vs '+R("G.boss&&G.bi!=null&&BOSS[G.bi]?BOSS[G.bi].n:(G.e?G.e.nm:'')")+' :: '+where);
    if(process.env.DBG)console.log('ERR',h,ph,e.message,where);
    try{if(['main','blockP','dmgP'].includes(R('G.phase')))R('G.mode=0;G.pend=0;G.pc=0;G.hq=0')}catch(x){}}
   await tick();if(++g>200000){add('run too long',h);break}}}
 console.log(`fuzz: ${runs} runs, ${fights} fights, ${mk} market visits`);
 const ks=Object.keys(bugs).sort((a,b)=>bugs[b].n-bugs[a].n);for(const k of ks)console.log('BUG x'+bugs[k].n+'  '+k+'\n      e.g. '+bugs[k].ex);
 console.log(ks.length?'FAILS '+ks.length:'ALL OK')})();
