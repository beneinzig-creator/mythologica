// patch_tutsafe: a lesson can never trap the player. Play off-script at random for a while, then follow the guide
// (pressing End turn when its move does nothing, like a player would). Every lesson must end, End turn must never be
// refused, and the known dead ends from Ben's report must now move on.
const vm=require('vm'),fs=require('fs');
let src=fs.readFileSync(process.argv[2]||'n1.html','utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const store={};const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)}},document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[]}});
vm.runInContext(src,ctx);vm.runInContext("typeof FTF!='undefined'&&(FTF='p')",ctx);const R=e=>vm.runInContext(e,ctx);let f=0;const ok=(n,c)=>{console.log(c?'ok  ':'FAIL',n);if(!c)f++};
const tick=()=>new Promise(r=>setImmediate(r));
const settle=async()=>{for(let k=0;k<200;k++){const ph=R('G.phase');if(ph=='main'||ph=='tutend')return;if(ph=='blockP'||ph=='dmgP')R("bt('res')");await tick()}};
const play=id=>R(`hd0('h:'+G.p.hand.find(c=>c.id=='${id}').u)`);
const step=()=>R("(tutStep()||{}).k")+':'+R("JSON.stringify((tutStep()||{}).id||(tutStep()||{}).ids||'')");
let seed=+process.env.SEED||11;const rnd=n=>{seed=(seed*1103515245+12345)%2147483648;return seed%n};
(async()=>{
 // Ben's case: play the Corsair before the Sailor. The guide used to ask for the Corsair forever, with End turn locked.
 R("tutStart(TUT.findIndex(L=>L.id=='ody1'));bt('tutnext');bt('tutnext')");play('corsair');play('sailor');R('render()');
 ok('ody1: Corsair before Sailor moves the guide on to the attack',step()=='atk:["corsair"]');
 // Odin plays the Raider before paying Blood price: the guide used to wait for a Raider already on the battlefield
 R("tutStart(TUT.findIndex(L=>L.id=='odin1'));bt('tutnext')");play('fjrd');R("bt('bp')");R('render()');
 ok('odin1: Raider before Blood price moves the guide on',step()=='atk:["fjrd"]');
 // End turn mid-step: the guide jumps to the next turn's steps
 R("tutStart(TUT.findIndex(L=>L.id=='ody2'));bt('tutnext')");R("bt('end')");await settle();R('render()');
 ok('End turn mid-lesson is allowed and the guide follows to the new turn',R('G.turn')==2&&step()=='play:"ox"');
 // a step whose army member died is skipped, and 'it held' only shows when it did
 R("tutStart(TUT.findIndex(L=>L.id=='ody3'));bt('tutnext')");play('spear');R("G.p.bf=G.p.bf.filter(c=>c.id!='spear')");R('render()');
 ok('a step for a fallen army member is skipped',step()!='stance:"spear"');
 // Play freely: no steps, the win still counts
 R("tutStart(TUT.findIndex(L=>L.id=='ody4'));bt('tutfree')");ok('Play freely drops the steps',R("tutStep().k")=='free');
 R("G.e.life=0;chk()");ok('a free-play win still completes the lesson',R('G.phase')=='tutend'&&R("tutDone().includes('ody4')"));
 R("tutStart(TUT.findIndex(L=>L.id=='ody1'));bt('tutnext');bt('tutnext');bt('tutskip');render()");ok('Skip step moves on one step',R('G.tut.s')==3);
 // an empty lesson deck is shuffled back in
 R("tutStart(0);G.p.deck=[];render()");ok('an empty lesson deck refills',R('G.p.deck.length')>0);
 // fuzz
 const N=+process.argv[3]||6;let refused=0,stuck=[],games=0,won=0;
 for(let L=0;L<R('TUT.length');L++){const id=R(`TUT[${L}].id`);
  for(let n=0;n<N;n++){games++;R(`tutStart(${L})`);const K=1+rnd(10);
   for(let k=0;k<K&&R('G.phase')!='tutend';k++){const p=JSON.parse(R("JSON.stringify({h:G.p.hand.map(c=>c.u),b:G.p.bf.map(c=>c.u),e:G.e.bf.map(c=>c.u)})"));const o=rnd(9);
    if(o<4&&p.h.length){R(`hd0('h:${p.h[rnd(p.h.length)]}')`);if(R('!!(G.mode||G.pend)')){const ts=['ef',...p.e.map(u=>'e:'+u),...p.b.map(u=>'p:'+u)];R(`hd0('${ts[rnd(ts.length)]}')`);R('G.mode=null;G.pend=null')}}
    else if(o==4&&p.b.length)R(`hd0('o:${p.b[rnd(p.b.length)]}')`);
    else if(o==5&&p.b.length)R(`hd0('s:${p.b[rnd(p.b.length)]}')`);
    else if(o==6)R("bt('atkall')");else if(o==7)R("bt('bp')");
    else{const t=R('G.turn');R("bt('end')");await settle();if(R('G.turn')==t&&R('G.phase')=='main')refused++}
    await settle();R('render()')}
   let it=0;
   while(R('G.phase')!='tutend'&&it++<120){const sig=()=>R("JSON.stringify([G.tut.s,G.turn,G.p.hand.length,G.p.bf.length,G.p.mana,G.atkd,G.e.life,G.p.bf.map(c=>c.def)])");const s0=sig();
    if(R('G.phase')=='main')R('tutAuto()');else R('tutAutoBlock()');await settle();R('render()');
    if(sig()==s0){const t=R('G.turn');R("bt('end')");await settle();R('render()');if(R('G.turn')==t&&R('G.phase')=='main'){refused++;break}}}
   if(R('G.phase')!='tutend'){stuck.push(id);if(process.env.DBG)console.log(id,R("JSON.stringify({t:G.turn,s:G.tut.s,k:(tutStep()||{}).k,id:(tutStep()||{}).id,el:G.e.life,pl:G.p.life,mana:G.p.mana,hand:G.p.hand.map(c=>c.id+'/'+cost(c)),bf:G.p.bf.map(c=>c.id+(c.def?'D':'')+(c.tap?'T':'')),ebf:G.e.bf.map(c=>c.id+(c.tap?'T':'')),deck:G.p.deck.length,msg:G.msg})"))}else if(R('G.tut.won'))won++}}
 ok(`fuzz: End turn was never refused (${games} off-script games)`,refused==0);
 ok(`fuzz: every off-script game reached an end (${won} won)${stuck.length?' stuck: '+stuck.join(','):''}`,stuck.length==0);
 console.log(f?'FAILS '+f:'ALL OK')})();
