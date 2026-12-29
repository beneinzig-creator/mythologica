/* ===== patch_loading: one loading screen per act (loading.js) =====
   Starting an act (or loading a save) shows the Ouroboros with a progress bar while everything that act can show is
   downloaded: your cards, the foes actually on this map, the map, menus and voices. The fight music and the guardians'
   art, which can't be needed until later, follow as soon as the screen closes. The next act then downloads quietly while you play; its realm is drawn early (G.n2,
   same odds as before) so we know what to fetch. Files stay referenced so the browser doesn't drop them, and sw.js keeps
   them on the device for the next visit. If something is slow, "Play now" appears and the rest loads in the background.
   Only on http(s): node tests, sims and a local file play exactly as before. */
const AL=(()=>{
 if(typeof window=='undefined'||typeof location=='undefined'||!/^https?:$/.test(location.protocol)||typeof fetch!='function'||typeof Image!='function')return null;
 const NMDIR={ody:'',odin:'odin/',wukong:'wukong/',thoth:'thoth/',act3:'act3/'},SCP={ody:'',odin:'odin_',wukong:'wk_',thoth:'th_',act3:'a3_'},MUS={ody:'greek',odin:'norse',thoth:'egypt',wukong:'china',act3:'heaven'};
 let man=null;
 // the file list: tried a few times, because without it nothing on the map can be loaded ahead
 const manP=(async()=>{for(let i=0;i<4&&!man;i++){if(i)await new Promise(r=>setTimeout(r,300*i));try{const r=await fetch('assets.json');if(r.status==404)return;if(r.ok)man=(await r.json()).f||null}catch(e){}}})();
 // sw.js starts only once the list is here: taking over the page cancels a request that is still waiting (first visit, slow line)
 manP.then(()=>{if(navigator.serviceWorker&&(location.protocol=='https:'||/[?&]sw=1/.test(location.search)))navigator.serviceWorker.register('sw.js').catch(()=>{})});
 const held=new Map(),bytes=new Map();                      // url -> promise; the Image / sound bytes themselves
 const has=u=>held.has(u)&&held.get(u).done;
 function get(u,low){if(held.has(u))return held.get(u).p;const h={done:false};held.set(u,h);
  h.p=new Promise(res=>{const fin=ok=>{h.done=true;h.ok=ok;res()};let n=0;
   if(/\.mp3$/.test(u)){const go=()=>fetch(u,low?{priority:'low'}:undefined).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{bytes.set(u,b);fin(true)}).catch(()=>{if(n++<1)setTimeout(go,400);else{held.delete(u);fin(false)}});go();return}
   const go=()=>{const im=h.im=new Image();try{im.decoding='async';if(low)im.fetchPriority='low'}catch(e){}
    im.onload=()=>{LD.ok.add(ldAbs(u));fin(true)};im.onerror=()=>{if(n++<1)setTimeout(go,400);else{held.delete(u);fin(false)}};im.src=n?u+'?r=1':u};go()});
  return h.p}
 window.__sndBytes=name=>{const b=bytes.get('audio/'+name+'.mp3');return b?Promise.resolve(b.slice(0)):null};
 // several at once; onDone(url) after each
 function run(list,width,low,onDone,live){let i=0;const one=()=>{if(i>=list.length||live&&!live())return Promise.resolve();const u=list[i++];return get(u,low).then(()=>{if(onDone)onDone(u);return one()})};
  return Promise.all(Array.from({length:Math.min(width,list.length)},one))}
 /* ---------- what an act needs ---------- */
 const cards=ids=>{const L=[];for(const id of ids){if(!id||!ARTF[id])continue;L.push(artu(id));const f=typeof afc=='function'?afc(id):ARTF[id];if(f)L.push('art/game/frames/'+f+'.jpg')}return L};
 const dir=(d,re)=>man?Object.keys(man).filter(p=>p.startsWith(d)&&!p.slice(d.length).includes('/')&&(!re||re.test(p.slice(d.length)))):[];
 // who is fought across a table, and the folder of his paintings (tooling/table/)
 const TBW={"The Spider Cave":'spider',"The White Bone Spirit":'whitebone',"The Yellow Wind Ridge":'yellowwind',"The Gold and Silver Horn Kings":'hornkings',"The Heavenly Host":'heavenlyhost',"Red Boy":'redboy',"Erlang Shen, the Three-Eyed":'erlang',"Princess Iron Fan":'ironfan',"The Six-Eared Macaque":'macaque',"The Bull Demon King":'bulldemon',"The Buddha's Palm":'buddhapalm'},
  TBO={"Fenrir's Brood":'fenrir',"The Jotnar":'jotnar',"The Dwarven Forge":'forge',"Muspelheim":'muspelheim',"Hel's Legion":'hel',"Loki's Court":'loki',"The Norns":'norns',"Fáfnir, the Hoard-Dragon":'fafnir',"Jörmungandr, the World Serpent":'jormungandr',"The Wild Hunt":'wildhunt',"Hrungnir, the Stone-Hearted":'hrungnir'},
  TB={Polyphemus:'poly','Circe, Witch of Aeaea':'circe','The Sirens':'sirens','The Cicones':'cicones','The Shades of Hades':'shades','The Lotus-Eaters':'lotus','The Suitors':'suitors','Cattle of the Sun':'cattle','Hector, Tamer of Horses':'hector',Scylla:'scylla',Charybdis:'charybdis',...TBO,...TBW},TBH=n=>TBO[n]?'odin':TBW[n]?'wukong':'ody'; // and on whose table
 function realmFoes(r,web){const S=r=='act3'?A3:CHARS[r],F=[];
  if(web)for(const n of web.nodes){if(n.t=='fight'){const o=n.o>=100?ELITES[n.o-100]:S.en[n.o];if(o)F.push(o)}else if(n.t=='sleep')F.push(ELITES[MONI])}
  else F.push(...S.en,...(S.el||[]).map(i=>ELITES[i]));
  F.push(...(S.bo||[]).map(i=>BOSS[i]));if(r=='act3'&&S.fin>=0)F.push(BOSS[S.fin]);return[...new Set(F.filter(Boolean))]}
 function list(r,h,web,recs){const L=[],C=CHARS[h];
  // the map and menus first, then your cards, then foes: the order they are needed in
  const d=NMDIR[r];L.push(...dir('art/game/icons/',/^(?!med_|ui_defeat|defeat2)/),...dir('art/game/icons/'+d,/^(?!med_)/),...dir('art/game/icons/'+NMDIR[h],/^(?!med_|ui_|node_)/),...dir('art/game/icons/counter/'));
  if(man)L.push('art/game/icons/token/'+h+'.png','art/game/back/back_'+h+'.jpg','art/game/back/back.jpg',...dir('art/game/back/',/^sigil/));
  L.push(...dir('art/game/map3d/'+r+'/'),...dir('art/game/map3d/ui/',r=='ody'?/^[a-z]+\.webp$/:new RegExp('^(tip|[a-z]+_'+r+')\\.webp$')));
  L.push(...dir('art/game/scenes/',new RegExp('^s_'+SCP[r]+(r=='ody'?'(?!odin_|wk_|th_|a3_)':'')+'(?!tut)')));
  L.push(...cards([...C.staples,...C.pool,...(recs||[]).map(x=>x&&x.id||x)]),...dir('art/game/cards/'+h+'/'));
  L.push(...dir('art/game/first/',new RegExp('^'+h+'_')));
  if(!web||web.nodes.some(n=>n.t=='chest'))L.push(...dir('art/game/places/',r=='odin'||r=='wukong'?new RegExp('^'+r+'_ch_'):/^ch_/));
  if(!web||web.nodes.some(n=>n.t=='armory'||n.t=='godsend'))L.push(...dir('art/game/places/',{odin:/^it_n(ar|dv)/,wukong:/^it_w(ar|dv)/}[r]||/^it_(ar|dv)/));
  if(web&&web.nodes.some(n=>n.t=='sleep'||n.mon))L.push(...dir('art/game/places/',new RegExp('^'+r+'_mon_')),...cards(['cdrag','cgold','cfleece','csown']));
  const snd=typeof AUDF!='undefined'?Object.keys(AUDF):[],F=realmFoes(r,web),fg=new Set(F.map(o=>FIG[o.n]).filter(Boolean));
  for(const o of F){L.push(...ldFoeUrls(o));const id=SCN[o.n]&&SCN[o.n].id,f=FIG[o.n];if(man)L.push('art/game/back/en/'+id+'.jpg','art/game/icons/'+d+'med_'+f+'.png')}
  {const Q=F.filter(o=>TB[o.n]&&TBH(o.n)==h);if(Q.length)L.push(...dir('art/game/roulette/',new RegExp('^(ody|'+h+')_')),...dir('art/game/table/',/^[^/]+$/),...Q.flatMap(o=>dir('art/game/table/'+TB[o.n]+'/')))} // fought across a table (tooling/table/)
  for(const n of snd){const p=n.split('/');if(p[0]=='sfx'||p[0]=='hero'&&p[1]==h||p[0]=='foe'&&fg.has(p[1])||p[0]=='music'&&(p[1].startsWith(MUS[r]+'-')||[...fg].some(f=>p[1].startsWith('foe-'+f+'-'))))L.push('audio/'+n+'.mp3')}
  return[...new Set(L)].filter(u=>!man||man[u])}
 // not needed until well into the act: the fight music, and everything only a guardian uses
 function later(r,h,web,recs,L){const S=r=='act3'?A3:CHARS[r],b=new Set([...(S.bo||[]),...(r=='act3'?[S.fin]:[])].map(i=>BOSS[i]).filter(Boolean)),F=realmFoes(r,web),need=new Set([...cards([...CHARS[h].staples,...CHARS[h].pool]),...F.filter(o=>!b.has(o)).flatMap(ldFoeUrls)]),only=new Set([...b].flatMap(ldFoeUrls).filter(u=>!need.has(u)));
  const bt=[...b].some(o=>TB[o.n]&&TBH(o.n)==h)?[...b].map(o=>TB[o.n]).filter(Boolean).map(f=>'art/game/table/'+f+'/'):[];
  return new Set(L.filter(u=>only.has(u)||bt.some(t=>u.startsWith(t))||/^audio\/music\/foe-/.test(u)))}
 const size=u=>man&&man[u]?man[u][1]:60000;
 /* ---------- the loading screen ---------- */
 let on=false,ready='',tok=0,box=null;
 const _show=v=>ldShow(v);                                  // ldShow itself refuses to close while AL.on (patch_loading.py)
 function bar(r){const o=document.getElementById('ldov');if(!o)return null;let b=o.querySelector('.alb');if(!b){b=document.createElement('div');b.className='alb';o.appendChild(b)}
  const act=G.a3?'Act III':G.a2?'Act II':'Act I';b.innerHTML='<div class="alt">'+act+'</div><div class="alr" role="progressbar" aria-label="Loading '+act+'" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="alp">0%</div><button class="b gh alg" type="button" hidden>Play now</button>';return b}
 const key=()=>{try{return G&&G.ch&&G.web&&G.p&&!G.tut&&!G.hs&&!G.sbx&&CHARS[G.ch]&&['draft','map','loc','hub','remove','otg','bossp'].includes(G.phase)?RLM()+'|'+G.ch:''}catch(e){return''}};
 function gate(k){ready=k;const my=++tok,[r]=k.split('|');on=true;box=bar(r);_show(true);
  const end=()=>{if(my!==tok||!on)return;on=false;if(box){box.remove();box=null}ldGate(false);if(!ldUrls().length)_show(false)};
  let goT=0;manP.then(()=>{if(my!==tok)return;const L=list(r,G.ch,G.web,G.p.recs),lt=later(r,G.ch,G.web,G.p.recs,L),L1=L.filter(u=>!lt.has(u)),tot=L1.reduce((a,u)=>a+size(u),0)||1;let got=0;
   const paint=()=>{if(!box||my!==tok)return;const n=Math.min(100,Math.floor(got/tot*100));box.querySelector('i').style.transform='scaleX('+got/tot+')';box.querySelector('.alp').textContent=n+'%';box.querySelector('.alr').setAttribute('aria-valuenow',n)};
   goT=setTimeout(()=>{const g=box&&my===tok&&box.querySelector('.alg');if(g){g.hidden=false;g.onclick=end}},15000);
   const keep=new Set(L);
   run(L1,12,false,u=>{got+=size(u);paint()},()=>my===tok).then(()=>{if(my!==tok)return;clearTimeout(goT);end();
    for(const u of [...held.keys()])if(!keep.has(u)&&held.get(u).done){held.delete(u);bytes.delete(u)}   // let the last act go
    return run([...lt],6,false,null,()=>my===tok).then(()=>{if(my!==tok)return;keepAll();setTimeout(()=>ahead(my),2500)})})}).catch(()=>{clearTimeout(goT);end()})}
 // files that arrived before sw.js was in charge: ask it to save those too
 function keepAll(){try{const c=navigator.serviceWorker&&navigator.serviceWorker.controller;if(c)c.postMessage({keep:[...new Set([...held.keys(),...performance.getEntriesByType('resource').map(e=>e.name)])]})}catch(e){}}
 // the next act, a few files at a time, while this one is played
 function ahead(my){try{if(my!==tok||!key()&&!G.e||G.a3||G.tut||G.hs||G.sbx)return;let r='act3';if(!G.a2){if(!G.n2)G.n2=a2Realm();r=G.n2}
   run(list(r,G.ch,null,[]),3,true,null,()=>my===tok)}catch(e){}}
 function check(){const k=key();if(!k){if(G&&(G.phase=='char'||G.tut||G.hs||G.sbx)&&ready){ready='';tok++;if(on){on=false;if(box){box.remove();box=null}_show(false)}}return}if(k!==ready)gate(k)}
 return {check,list,later,has,held,get on(){return on},get ready(){return ready},get man(){return man}}})();
/* A fight is never covered (Ben, 28 Dec 2026: the screen flashed up on every card played). Whatever can appear in it is
   fetched before it starts, also the cards that only other cards bring in; a straggler simply fades in on its card. */
function ldLive(){try{return !!(G&&G.p&&G.e&&(['main','enemy','blockP','dmgP'].includes(G.phase)||['kleos','victory','lost'].includes(G.phase)&&typeof TFT!='undefined'&&TFT.on)&&!document.getElementById('fxin')&&!(AL&&AL.on)&&(G.turn>0||typeof TFT!='undefined'&&TFT.on))}catch(e){return false}}
// the cards a card can call up, read from its own rules
const ldKin=(()=>{const M=new Map(),src=o=>!o?'':typeof o=='function'?String(o):Array.isArray(o)?o.map(src).join():typeof o=='object'?Object.values(o).map(src).join():typeof o=='string'?"'"+o+"'":'';
 const one=id=>{if(!M.has(id)){let t='';try{t+=src(FOE[id])}catch(e){}try{t+=src(FX[id])}catch(e){}M.set(id,[...new Set([...t.matchAll(/['"`](\w+)['"`]/g)].map(m=>m[1]))].filter(k=>k!=id&&D[k]&&ARTF[k]))}return M.get(id)};
 return ids=>{const S=new Set(ids),Q=[...S];while(Q.length)for(const k of one(Q.pop()))if(!S.has(k)){S.add(k);Q.push(k)}return[...S]}})();
{const _f=ldFoeUrls;ldFoeUrls=function(o){const L=_f.apply(this,arguments);try{if(o)for(const id of ldKin([o.mt,o.trump,o.trump2,...(o.d||[]).map(x=>x&&x.id||x)].filter(Boolean))){if(!ARTF[id])continue;L.push(artu(id));const f=typeof afc=='function'?afc(id):ARTF[id];if(f)L.push('art/game/frames/'+f+'.jpg')}}catch(e){}return[...new Set(L)]}}
// everything this fight can show, at once and ahead of the quiet downloads; the table waits for it before dealing, but never long
let ldReady=Promise.resolve();
if(typeof document!='undefined'&&typeof Image=='function'){const _f=fight;fight=function(){const r=_f.apply(this,arguments);try{if(G&&G.e&&G.p){const n=G.e.nm,o=[...EN,...ELITES,...BOSS].find(x=>x&&x.n==n)||{},A=c=>c&&c.id,mine=ldKin([G.p,G.e].flatMap(s=>[...s.lib||[],...s.hand||[],...s.bf||[]]).map(A).filter(Boolean)).filter(k=>ARTF[k]);
  const L=[...ldFoeUrls(o).filter(u=>!/figures|scenes/.test(u)),...mine.flatMap(k=>[artu(k),'art/game/frames/'+(typeof afc=='function'?afc(k):ARTF[k])+'.jpg'])];
  ldReady=Promise.race([Promise.all([...new Set(L)].map(u=>ldUrl(u))),new Promise(z=>setTimeout(z,4000))]).catch(()=>{})}}catch(e){}return r}}
if(AL){
 // a picture that isn't in the file list doesn't exist: never wait for it
 {const _l=ldUrls,b=location.origin+'/';ldUrls=function(){const L=_l.apply(this,arguments),m=AL.man;return m?L.filter(u=>{const p=u.startsWith(b)?decodeURIComponent(u.slice(b.length).split(/[?#]/)[0]):'';return!/^art\/game\//.test(p)||m[p]}):L}}
 {const _a=a2Realm;a2Realm=function(){const r=G&&G.n2;return r&&r!=G.ch&&CHARS[r]&&CHARS[r].en&&CHARS[r].en.length?r:_a()}}
 {const _r=render;render=function(){const x=_r.apply(this,arguments);try{AL.check()}catch(e){try{console.warn('loading',e)}catch(_){}}return x}}
}
