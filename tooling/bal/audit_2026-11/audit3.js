// Balance audit driver (read-only: loads a built game file, changes nothing in it).
// Plays full runs Act I -> Act II -> Act III (generals + Beast) with the heuristic bot.
// Losses do not end the run: life is refilled and the run moves on, so every run produces
// data for every stage. One JSON line per fight (and per draft pick) goes to OUT.
// usage: CHAR=ody RAND=0.6 OUT=x.jsonl [BOT=1|2|3] node audit.js game.html RUNS
// BOT=1 old bot; BOT=2 stage 1 (bot2.js + bot_fallback.js, ratings from RATE2FILE); BOT=3 stage 1 + look-ahead (la.js; LAK variants x LAR tries)
const vm=require('vm'),fs=require('fs'),path=require('path');
const [html,Ns]=process.argv.slice(2);const N=+Ns||10,RAND=+(process.env.RAND||0),OUT=process.env.OUT;
let src=fs.readFileSync(html,'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
src=src.replace("const wait=ms=>new Promise(r=>setTimeout(r,ms));","const wait=ms=>Promise.resolve();").replace("const reveal=c=>new Promise(res=>{G.rv={c,res};render()});","const reveal=c=>Promise.resolve(1);");
const el=()=>({style:{},classList:{add(){},remove(){},contains:()=>false},appendChild(){},setAttribute(){},addEventListener(){}});
const ctx=vm.createContext({console,setTimeout:()=>{},requestAnimationFrame:()=>{},innerWidth:1400,innerHeight:900,localStorage:{getItem:()=>null,setItem:()=>{}},
 document:{getElementById:()=>({}),querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){},createElement:el,head:{appendChild(){}},body:{appendChild(){},classList:{add(){},remove(){},contains:()=>false}},documentElement:{classList:{add(){},remove(){},contains:()=>false},style:{setProperty(){}}}}});
vm.runInContext(src,ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,'..','..','bot.js'),'utf8'),ctx);
const R=e=>vm.runInContext(e,ctx);
const BOT=+(process.env.BOT||1),LOAD=f=>vm.runInContext(fs.readFileSync(path.join(__dirname,f),'utf8'),ctx);
if(BOT>=2){const fb=process.env.FBIDS||JSON.parse(fs.readFileSync(path.join(__dirname,'fb_ids.json'),'utf8'))[process.env.CHAR||'ody'].join(',');
 R('var FBIDS='+JSON.stringify(fb.split(',')));LOAD('bot_fallback.js');
 const rf=process.env.RATE2FILE||path.join(__dirname,'rate2.json');if(fs.existsSync(rf))R('var RATE2='+fs.readFileSync(rf,'utf8'));LOAD('bot2.js')}
if(BOT>=3){LOAD('la.js');if(process.env.LAW)R('Object.assign(LAW,'+process.env.LAW+')')}
if(process.env.PATCH)R(process.env.PATCH);
R(`setChar('${process.env.CHAR||'ody'}');var FOPP=-1;FOSET=0;var AUD={casts:{},picks:[]};
var FNO=0;var _fgtA=fight;fight=function(){FNO++;return _fgtA.apply(this,arguments)};var LA_TRIAL=LA_TRIAL||0;
var _cast=cast;cast=function(c){if(!LA_TRIAL&&G&&G.p&&G.p.hand&&G.p.hand.includes(c))AUD.casts[c.id]=(AUD.casts[c.id]||0)+1;return _cast.apply(this,arguments)};
var _dd=dealDraft;dealDraft=function(){const r=_dd.apply(this,arguments);DMODE=Math.random()<${RAND}?'random':'rated';return r};
var _pd=pickDraft;pickDraft=function(j){try{const dr=G.dr;AUD.picks.push({m:dr.mode,el:dr.elite?1:0,off:dr.off.map(o=>o.id),pick:dr.off[j].id,rnd:DMODE==='random'?1:0,act:G.a3?3:G.a2?2:1})}catch(e){}return _pd.apply(this,arguments)};`);
const tick=()=>new Promise(r=>setImmediate(r));
const out=OUT?fs.openSync(OUT,'a'):null;const W=o=>{if(out)fs.writeSync(out,JSON.stringify(o)+'\n')};
let errs=0;const LAK=+(process.env.LAK||6),LAR=+(process.env.LAR||2);const LAST={turns:0,tries:0,chg:0};
const drain=async()=>{for(let i=0;i<30;i++)await tick()};
async function laTurn(){ // try LAK variants (LAR tries each), keep the best, replay it on the real fight
 R('LA_S0=LA_snap()');let best=null,bs=-1e9,v0=null;const DBG=+(process.env.LADBG||0);
 if(DBG==1){R('LA_restore(LA_S0)');R('botMain()');return}
 if(DBG==2){R('LA_restore(LA_S0);LA_LOG=[];LA_ON=1');for(let s=0;s<40;s++){const ph=R('G.phase');if(ph=='main')R('botMain()');else if(ph=='dmgP')R("bt('res')");else break;await tick()}R('LA_ON=0');const lg=JSON.parse(R('JSON.stringify(LA_LOG)'));await drain();R('LA_restore(LA_S0)');for(const z of lg){if(!['main','dmgP'].includes(R('G.phase')))break;R(z);await tick()}for(let s=0;s<40;s++){const ph=R('G.phase');if(ph=='main')R('botMain()');else if(ph=='dmgP')R("bt('res')");else break;await tick()}return}
 const MODE=process.env.LAMODE||'rand';let VARS=null;if(MODE=='choice'){const ids=JSON.parse(R("JSON.stringify([...new Set(G.p.hand.filter(c=>cost(c)<=G.p.mana+3).map(c=>c.id))])"));VARS=[{},{atk:1},{atk:2}];for(const id of ids){VARS.push({hold:id});VARS.push({first:id})}}
 const NK=VARS?VARS.length:LAK;
 for(let k=0;k<NK;k++){let tot=0,log=null;R('BV2='+(VARS?JSON.stringify(VARS[k]):'null'));
  for(let r=0;r<LAR;r++){let sc;
   try{R(`LA_restore(LA_S0);${process.env.LANOFOG?'':'LA_fog();'}BOTVAR=${k};LA_TRIAL=1;LA_LOG=[];LA_ON=1`);
    if(r==0){for(let s=0;s<40;s++){const ph=R('G.phase');if(ph=='main')R('botMain()');else if(ph=='dmgP')R("bt('res')");else break;await tick()}log=R('JSON.stringify(LA_LOG)')}
    else{R('LA_ON=0');for(const z of JSON.parse(log)){if(!['main','dmgP'].includes(R('G.phase')))break;R(z);await tick()}R('BOTVAR=0;BV2=null');for(let s=0;s<40;s++){const ph=R('G.phase');if(ph=='main')R('botMain()');else if(ph=='dmgP')R("bt('res')");else break;await tick()}}
    R('LA_ON=0');const t0=R('G.turn');
    for(let s=0;s<3000;s++){const ph=R('G.phase');if(['lost','kleos','victory'].includes(ph))break;if(ph=='main'&&R('G.turn')>t0)break;if(ph=='blockP')R('botBlock()');else if(ph=='dmgP')R("bt('res')");await tick()}
    await drain();sc=R('LA_eval()')}catch(e){sc=-500;R('LA_ON=0');await drain()}
   tot+=sc;LAST.tries++}
  if(DBG==3){await drain();R('LA_restore(LA_S0);LA_TRIAL=0;BOTVAR=0;LA_ON=0');R('botMain()');return}
  const m=tot/LAR;if(k==0)v0=m;if(m>bs){bs=m;best={k,log}}}
 R('LA_restore(LA_S0);LA_TRIAL=0;BOTVAR=0;LA_ON=0;BV2=null');LAST.turns++;if(best&&best.k!=0&&bs>v0)LAST.chg++;
 if(best&&best.log)for(const z of JSON.parse(best.log)){if(!['main','dmgP'].includes(R('G.phase')))break;try{R(z)}catch(e){}await tick()}
 for(let s=0;s<40;s++){const ph=R('G.phase');if(ph=='main')R('botMain()');else if(ph=='dmgP')R("bt('res')");else break;await tick()}}
(async()=>{for(let i=0;i<N;i++){R(`setChar('${process.env.CHAR||'ody'}');resetCnt();${process.env.KEEPBUG?'':'G=null;'}newRun();AUD.picks=[]`);let WS=0;let cur=null,g=0,run=Date.now()+'_'+i+'_'+Math.random().toString(36).slice(2,6);
 const act=()=>R('G.a3?3:G.a2?2:1');
 const kind=()=>R("G.boss?(G.fin?'F':(G.a3?'G':'B')):G.elt?'E':'R'");
 const startF=()=>{R('AUD.casts={}');cur={run,h:R('G.ch'),act:act(),fi:R('G.fi'),k:kind(),opp:R('G.boss?BOSS[G.bi].n:G.e.nm'),realm:R("G.a3?'heaven':(G.a2||G.ch)"),
  ws:WS,life0:R('G.p.life'),max:R('G.p.max'),deck:R("JSON.stringify(G.p.recs.map(r=>r.id+(r.k||r.a||r.d||r.c?'+':'')))"),fno:R('FNO'),bi:R('G.boss?G.bi:-1'),a2:R('G.a2||""'),elt:R('G.elt||0'),recs:JSON.parse(R('JSON.stringify(G.p.recs)')),
  tn:0,plays:0,cast0:0,zero:0,atk:0,tapd:0,hand:0,mana:0,lastT:-1,c0:0,pl0:0,pdmg:0}; cur.deck=JSON.parse(cur.deck)};
 const turnStat=()=>{ // called on every tick in the player's main phase; samples once per player turn
  const t=R('G.turn');if(t===cur.lastT)return;
  const tot=R('Object.values(AUD.casts).reduce((a,b)=>a+b,0)');
  if(cur.lastT>=0){const n=tot-cur.c0;cur.plays+=n;if(n==0&&cur.hand0>0)cur.zero++}
  const s=JSON.parse(R("JSON.stringify({m:G.p.mana,h:G.p.hand.length,ok:G.p.hand.filter(c=>{try{return cost(c)<=G.p.mana}catch(e){return 0}}).length,atk:cr(G.p).filter(c=>!c.tap&&!c.sick).length,tap:cr(G.p).filter(c=>c.tap).length,life:G.p.life})"));
  if(cur.lastT>=0)cur.pdmg+=Math.max(0,cur.lifeT-s.life);
  cur.lastT=t;cur.c0=tot;cur.hand0=s.h;cur.lifeT=s.life;cur.tn++;cur.cast0+=s.ok;cur.atk+=s.atk;cur.tapd+=s.tap;cur.hand+=s.h;cur.mana+=s.m};
 const endF=w=>{if(!cur)return;{const tot=R('Object.values(AUD.casts).reduce((a,b)=>a+b,0)');if(cur.lastT>=0)cur.plays+=tot-cur.c0}delete cur.lastT;delete cur.c0;delete cur.hand0;delete cur.lifeT;const remain=JSON.parse(R("JSON.stringify(G.p.deck.map(c=>c.id))"));const cnt={};cur.deck.forEach(x=>{x=x.replace('+','');cnt[x]=(cnt[x]||0)+1});
  const drawn={};for(const k in cnt){const r=remain.filter(x=>x===k).length;drawn[k]=Math.max(0,cnt[k]-r)}
  WS+=w;W({t:'f',...cur,w,turns:R('G.turn'),life1:R('G.p.life'),elife:R('G.e?G.e.life:0'),drawn,cast:JSON.parse(R('JSON.stringify(AUD.casts)'))});cur=null};
 const lossCont=()=>{ // keep the run going after a loss
  const b=R('G.boss'),fin=R('G.fin'),a=act();R('G.p.life=G.p.max');
  if(!b){R("G.web.nodes[G.pos].cleared=1;G.fi++;G.act+=2;G.phase=G.fi>=FLOORS?'otg':'map'");return true}
  if(fin)return false; if(a==1){R('startAct2()');return true} if(a==2){R('startAct3()');return true}
  R("G.phase='a3front';startFinale()");startF();return true};
 try{for(;;){const ph=R('G.phase');if(process.env.STOPACT&&act()>+process.env.STOPACT){if(cur)endF(0);break}
  if(ph=='main'&&(!cur||R('FNO')!==cur.fno)){if(cur)endF(0);startF()}
  if(R('G.turn')>45&&['main','blockP','dmgP','enemy'].includes(ph)){endF(0);if(!lossCont())break;continue}
  if(ph=='draft')R('botDraft()');else if(ph=='loc')R('botLoc()');else if(ph=='remove')R('botRemove()');
  else if(ph=='map'){if(R('G.act')<=0)R('G.act+=2');R('botMap()')}
  else if(ph=='otg')R('otgOffer()');else if(ph=='bossp')R('bossPick(G.bs[Math.random()*2|0])');
  else if(ph=='a3front'){endF(1);R('startFinale()')}
  else if(ph=='main'){if(cur)turnStat();if(BOT>=3)await laTurn();else R('botMain()')}else if(ph=='blockP')R('botBlock()');else if(ph=='dmgP')R("bt('res')");
  else if(ph=='kleos'){endF(1);R('botKleos()')}
  else if(ph=='victory'){endF(1);const a=act();if(a==1){R('startAct2()');continue}if(a==2){R('startAct3()');continue}break}
  else if(ph=='lost'){endF(0);if(!lossCont())break;continue}
  await tick();if(++g>60000){console.log('STUCK',ph);break}}}catch(e){errs++;if(errs<5)console.log('ERR',e.message,e.stack.split('\n')[1])}
 W({t:'p',run,h:R('G.ch'),picks:JSON.parse(R('JSON.stringify(AUD.picks)'))})}
 console.log('done',N,'errs',errs,'lookahead',JSON.stringify(LAST))})();
