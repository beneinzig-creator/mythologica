/* Wires the title screen and the Hall of Portraits over the old home screen. The old screen stays underneath: its buttons do the
   work (each button here presses its twin), the card library still opens on it, and if anything here fails it simply shows. */
(()=>{try{
 if(typeof document.createElement!='function'||!document.body||!document.body.insertAdjacentHTML||typeof performance=='undefined')return;
 const INFO=/*INFO*/0/*INFO*/,HS=Object.keys(INFO);if(!HS.every(h=>CHARS[h]))return;
 const gi=HALLDIR,q=new URLSearchParams(location.search||'');if(q.has('oldhome'))return;
 const reduced=()=>{try{return document.documentElement.classList.contains('rmo')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
 const st=document.createElement('style');st.id='hallcss';st.textContent=/*CSS*/''/*CSS*/;document.head.appendChild(st);
 const R=document.createElement('div');R.id='hall';R.setAttribute('role','region');R.setAttribute('aria-label','Choose your hero');
 R.innerHTML=`<div class="cam"><div class="track">${HS.map((h,i)=>{const I=INFO[h];return `<div class="bay b-${h}" style="left:${i*100}%"><div class="pic"><img class="wall" data-src="${gi}room_${h}.webp" alt=""><div class="pnt"><img data-src="${gi}hero_${h}.webp" alt="${I[0]}"></div><div class="plq" style="left:${I[5][0]}%;top:${I[5][1]}%"><div class="n">${I[0]}</div><div class="ep">${I[1]}</div><div class="q">${I[2]}</div></div></div></div>`}).join('')}</div></div>
 <div class="dim"></div><canvas class="fx"></canvas>
 <div class="hui"><div class="cont"><button class="beg" data-tw='[data-b="cont"]'></button></div><div class="sm"></div>
 <button class="arr l" aria-label="Previous hero"></button><button class="arr r" aria-label="Next hero"></button>
 ${HS.map(h=>{const I=INFO[h];return `<div class="inf i-${h}"><div class="pl">${I[3]} <i>${I[4].join(' · ')} · 20 life</i></div><div class="row"><button class="lk" data-do="startcards:${h}">Starting cards</button><button class="beg" data-do="pick:${h}">Begin as ${I[0]}</button><button class="lk" data-do="fullib:${h}">Full card pool</button></div></div>`}).join('')}
 <div class="mn l"><button class="lk" data-tw='[data-b="tutmenu"]'>How to play</button><button class="lk" data-tw='[data-sx="open"]'>Sandbox</button></div>
 <div class="mn r"><button class="lk" data-tw='[data-hs="open"]'>Hot-seat duel</button><button class="lk" data-tw='[data-net="open"]'>Online duel</button></div></div>
 <div class="veil"></div>`;
 const app=document.getElementById('app'),snd=()=>{try{if(!SFX.muted)SFX.play('click')}catch(e){}};
 const load=h=>R.querySelectorAll('.b-'+h+' img[data-src]').forEach(i=>{i.src=i.dataset.src;i.removeAttribute('data-src')});
 // Cinzel Decorative fuses some lowercase pairs (he, oo) even with ligatures off: give the second letter a box of its own
 const zj=(e,x)=>{e.innerHTML=x.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/(h)(e)|(o)(o)/g,(m,a,b,c,d)=>(a||c)+'<span style="display:inline-block">'+(b||d)+'</span>')};
 R.querySelectorAll('.lk,.beg,.ep,.n').forEach(e=>zj(e,e.textContent));
 document.body.appendChild(R);const FG=document.createElement('canvas');FG.id='hallfog';document.body.appendChild(FG);const hall=Hall(R);let TB=null;   // the smoke lies over the title as well, so it has its own layer
 const BLANK='<div class="dft"><div class="dhd"></div><div class="dlibw"></div></div>',tipCls=on=>document.documentElement.classList.toggle('tbtip',on);let dft=null,leaving=0,tu=null,ltH='';   // tu: the lessons lie on the table, ltH: whose table it was
 const isT=()=>!!(G&&/^tut(menu|end|journey)$/.test(G.phase));   // dft: the opening draft is being played on the table
 const want=()=>!!(G&&(G.phase=='char'&&!G.lib||dft&&G.phase=='draft'||tu&&isT()||leaving));
 let title=null,TT=null,raf=0,open=false,t0=0,arr=0,prev=0,skip=0,busy=0,seen=false;
 const brass=on=>document.documentElement.classList.toggle('hallon',on);   // the corner buttons match the hall while it is up
 const clock=n=>(n-t0)/1000+skip;
 function refresh(){const N=app?[...app.querySelectorAll('.dft.hsel .dsub')].map(e=>e.textContent.trim()).filter(Boolean):[];R.querySelector('.sm').textContent=N.join(' ');
  const c=app&&app.querySelector('[data-b="cont"]'),w=R.querySelector('.cont');w.classList.toggle('on',!!c);if(c)zj(w.firstChild,c.textContent);
  const h=app&&app.querySelector('[data-b="tutmenu"]');if(h)zj(R.querySelector('.mn.l .lk'),h.dataset.full||h.textContent)}
 function show(){ // called whenever the old home screen has just been drawn
  if(!want()){hide();return}refresh();if(open){if(app)app.inert=true;if(dft){if(TB&&TB.on&&TB.scene==dft)TB.close();drop()}if(tu&&G.phase=='char'){tu=null;if(TB&&TB.on)TB.close()}return}open=true;brass(true);R.classList.remove('out');busy=0;hall.still=reduced();if(app)app.inert=true;
  const i=HS.indexOf(CH);if(!seen&&i>=0)hall.at=i;load(hall.hero);
  const go=()=>{HS.forEach(load)};hall.ready().then(go,go);
  if(!t0){t0=performance.now()}if(!title){R.style.display='block';arr=clock(performance.now())-(seen?4.4:1.2)}seen=true;if(!raf)raf=requestAnimationFrame(loop)}
 /* the table behind you: a hero's cards are looked at there, not on a flat screen (table.js) */
 const table=()=>{if(TB==null)try{TB=window.HallTable&&HallTable(R,{homog:hall.homog,view:hall.view,quad:hall.quad,text:zj,fail:()=>{if(TB){TB.end();TB=0}}})||0}catch(e){TB=0;try{console.warn('table',e)}catch(_){}}return TB};
 const TBL={startcards:h=>{const L=CHARS[h].staples.map(id=>card(mk(id),'v:0'));return {sc:table().rowScene(L),info:{title:`<b>Starting cards</b><span>${INFO[h][0]} begins every run with these ${L.length}</span>`,back:'Back to the painting'}}},
  fullib:h=>{hero_(h);return {sc:HallLibrary(table(),h,{click:snd})}}};
 const hero_=h=>{if(CH!=h)setChar(h)};   // card texts follow the hero that is set
 const lay=d=>{const [k,h]=d.split(':');if(!TBL[k]||hall.tall||!table()||TB.on||TB.busy)return false;busy=1;const X=TBL[k](h);if(X.info)TB.info(X.info);TB.open(h,X.sc,reduced()).then(ok=>{busy=0;if(!ok)bt(d);else{const b=R.querySelector('.tbk');if(b)b.focus({preventScroll:true})}});return true};
 /* the opening draft on the table (draft.js). start() deals the run */
 const mine=()=>G&&G.phase=='draft'&&G.dr&&G.dr.mode=='start'&&!G.hs&&!G.tut;
 const drop=()=>{if(dft&&dft.free)dft.free();dft=null;tipCls(false)};
 const draft=(h,start,old)=>{if(dft||hall.tall||!window.HallDraft||!table()||TB.on||TB.busy)return false;busy=1;const S=dft=HallDraft(TB,{click:snd,settled:v=>tipCls(v!==false)}),b0=S.begin;S.begin=function(){start();return mine()?b0.call(S):false};
  TB.open(h,S,reduced()).then(ok=>{busy=0;if(!ok){drop();old()}},()=>{busy=0;TB.end();drop();old()});return true};
 if(typeof tipFit=='function'){const _tf=tipFit;tipFit=function(){if(!dft)return _tf.apply(this,arguments);const el=document.getElementById('tutc');if(el)['left','top','right','bottom'].forEach(p=>el.style.removeProperty(p))}}
 const _rd=renderDraft;renderDraft=function(){if(dead||!open||!mine())return _rd.apply(this,arguments);
  if(!dft)return _rd.apply(this,arguments);if(app)app.innerHTML=BLANK;if(TB&&TB.on&&TB.scene==dft)dft.sync()};
 /* the lessons on the table (lessons.js): from the hall the camera turns round; after a lesson, or from the settings, you are at the table at once */
 const LO={click:snd,hero:h=>{ltH=h;hall.at=HS.indexOf(h);load(h)},ended:()=>G.phase=='tutend'&&G.tut?{i:G.tut.i,won:G.tut.won}:null,
  phase:(b,h)=>{quiet=1;try{if(G)G.th=h;tutBt(b)}finally{quiet=0}},page:b=>{quiet=1;try{tutBt(b)}finally{quiet=0}},start:(i,h)=>{ltH=h;const r=render;render=()=>{};try{tutBt('tut:'+i)}finally{render=r}render()},
  // a run begun from the last page: the draft is dealt on the same table
  run:h=>{const S=dft=HallDraft(TB,{click:snd,settled:v=>tipCls(v!==false)}),b0=S.begin;S.begin=function(){G.th=h;tutBt('tjrun');tu=null;return mine()?b0.call(S):false};if(!TB.next(S)){tu=null;drop();hide();render()}}};let quiet=0;
 const stage=old=>function(){if(dead||hall.tall||!window.HallLessons||!table())return old.apply(this,arguments);const a=arguments,me=this;
  if(app)app.innerHTML=BLANK;if(tu){if(!quiet&&TB.on&&TB.scene==tu)tu.sync();return}
  const near=open&&!title&&!TB.on&&!TB.busy;if(title)endTitle();if(TB.on||TB.busy)TB.end();drop();const h=near?hall.hero:HS.includes(G.th)?G.th:ltH||(G.tut&&TUT[G.tut.i].h)||'ody',S=tu=HallLessons(TB,LO);ltH=h;
  if(!near){if(!open){open=true;brass(true);R.classList.remove('out')}seen=true;if(!t0)t0=performance.now();skip=0;arr=clock(performance.now())-4.4;hall.still=reduced();LO.hero(h);R.style.display='block';R.classList.add('fin');setTimeout(()=>R.classList.remove('fin'),700);if(!raf)raf=requestAnimationFrame(loop)}
  if(app)app.inert=true;busy=1;const off=()=>{busy=0;if(tu!=S)return;TB.end();tu=null;hide();old.apply(me,a)};TB.open(h,S,reduced(),!near).then(ok=>{busy=0;if(!ok)off()},off)};
 renderTutMenu=stage(renderTutMenu);renderTutEnd=stage(renderTutEnd);renderTutJourney=stage(renderTutJourney);
 // the last card is taken: the table fades away over whatever comes next
 const _rn=render;render=function(){const was=(dft&&TB&&TB.on&&TB.scene==dft)||(tu&&TB&&TB.on&&TB.scene==tu),r=_rn.apply(this,arguments);try{if(was&&(dft||tu)&&G&&G.phase!='draft'&&G.phase!='char'&&!isT()&&!leaving){leaving=1;if(tu){const D=document.documentElement.classList;D.add('lesin');setTimeout(()=>{D.replace('lesin','lesout');setTimeout(()=>D.remove('lesout'),600)},reduced()?60:850)}tu=null;busy=1;if(app)app.inert=false;brass(false);R.classList.add('fade');setTimeout(()=>{leaving=0;busy=0;drop();hide();R.classList.remove('fade')},reduced()?0:950)}}catch(e){}return r};
 function hide(){if(!open)return;if(TB&&TB.on)TB.end();drop();tu=null;open=false;brass(false);R.style.display='none';FG.style.display='none';R.classList.remove('out');if(app)app.inert=false;if(title)endTitle()}
 function endTitle(){if(title){try{title.free()}catch(e){}title=null;TT=null}}
 function loop(n){raf=0;if(!open)return;if(!want()){hide();return}raf=requestAnimationFrame(loop);
  try{const dt=prev?Math.min(.1,(n-prev)/1000):0;prev=n;
   if(title){if(!TT.on)return;if(TT.rush&&clock(n)<title.FLY)skip+=dt*5;const t=clock(n);if(TT.rush&&t>=title.FLY&&title.clickAt==null){title.click(t);arr=t+4.2}
    title.render(t,dt);const ta=title.clickAt==null?-9:t-arr;if(ta>-2.7){R.style.display='block';hall.render(t,ta)}if(ta>=.2)endTitle();return}
   hall.still=reduced();if(TB&&TB.on)TB.render();if(!(TB&&TB.on&&TB.full))hall.render(clock(n),clock(n)-arr);if(TB===null&&clock(n)-arr>3.5&&!hall.tall)table();if(TB&&clock(n)-arr>3.5)TB.preload(hall.hero)}
  catch(e){try{console.warn('hall',e)}catch(_){}fail()}}
 function fail(){drop();tu=null;leaving=0;open=false;brass(false);if(raf)cancelAnimationFrame(raf);raf=0;endTitle();R.remove();FG.remove();if(app)app.inert=false;dead=1}
 let dead=0;
 // the title screen, once per visit to the page
 function startTitle(){if(reduced()||q.has('notitle')||!window.HallTitle)return;
  document.body.insertAdjacentHTML('beforeend',/*TITLE*/''/*TITLE*/);const T=document.getElementById('ttl');
  try{title=HallTitle();TT={on:0,rush:0}}catch(e){title=null;T.remove();return}
  const begin=()=>{if(title&&TT){TT.rush=1}};T.addEventListener('click',begin);TT.begin=begin;
  // start the clock when everything is in; if the art is slow or missing, go straight to the hall
  const imgs=[...T.querySelectorAll('img')].map(i=>i.decode().catch(()=>0)),lg=new Image();lg.src=gi+'logo.webp';
  const t1=title,wait=Promise.all([title.ready,...imgs,lg.decode().catch(()=>0)]);
  const ld=()=>{const o=document.getElementById('ldov');if(title!==t1)return;if(o&&o.classList.contains('on'))return setTimeout(ld,60);t0=performance.now();skip=0;prev=0;TT.on=1};
  const drop=()=>{if(title===t1&&!TT.on){endTitle();if(open){R.style.display='block';t0=performance.now();arr=-1.2}}};
  wait.then(ld,drop);setTimeout(drop,15000)}
 R.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(!b||busy||dead)return;if(b.classList.contains('tbk')){if(TB&&TB.on&&!TB.busy){if(dft)dft.back&&dft.back();else if(!(TB.scene&&TB.scene.back&&TB.scene.back())){snd();if(tu)showChars();else TB.close()}}return}if(TB&&TB.on){const k=b.dataset.tb;if(k&&!TB.busy&&TB.scene&&TB.scene.press)TB.scene.press(k);return}
  if(b.classList.contains('arr')){if(hall.step(b.classList.contains('l')?-1:1)){snd();load(hall.hero)}return}
  if(b.dataset.tw){const tw=app&&app.querySelector(b.dataset.tw);if(tw){app.inert=false;tw.click();if(open&&want())app.inert=true}return}
  const d=b.dataset.do;if(!d)return;if(d.startsWith('pick:')){snd();const h=d.slice(5),old=()=>{if(G.phase!='draft')bt(d);else render()};if(draft(h,()=>bt(d),old))return;busy=1;R.classList.add('out');setTimeout(()=>{bt(d)},reduced()?0:380)}else{snd();if(!lay(d))bt(d)}});
 addEventListener('keydown',e=>{if(!open||dead||e.metaKey||e.ctrlKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test((e.target||{}).tagName||'')||document.querySelector('#seto.on,#mnuo.on'))return;
  if(title){if(e.key=='Enter'||e.key==' ')TT.begin();return}
  if(TB&&TB.on){if(e.key=='Escape'&&!TB.busy){if(dft){if(!dft.view)return;dft.back()}else if(!(TB.scene&&TB.scene.back&&TB.scene.back())){snd();if(tu)showChars();else TB.close()}e.preventDefault()}return}
  if(e.key=='ArrowLeft'||e.key=='ArrowRight'){if(hall.step(e.key=='ArrowLeft'?-1:1)){snd();load(hall.hero)}e.preventDefault()}});
 let sx=null,sy=0;R.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY},{passive:true});
 R.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;sx=null;if(TB&&TB.on)return;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5&&hall.step(dx>0?-1:1)){snd();load(hall.hero)}},{passive:true});
 const _rc=renderChar;renderChar=function(){const r=_rc.apply(this,arguments);if(!dead)try{show()}catch(e){fail()}return r};
 window.__hall={hall,get table(){return TB},get open(){return open},get title(){return !!title},get ta(){return clock(performance.now())-arr}};
 startTitle();if(want())renderChar();   // (patch_hall.py has just redrawn it with every card known)
}catch(e){try{console.warn('hall off',e)}catch(_){}}})();
