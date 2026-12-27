/* What happens in each place. The game's own rules stay in charge (bt, pickDraft, G.rm...): this only stages them over the plain screen,
   which stays drawn underneath and comes back by itself if anything here fails. */
(()=>{try{
 if(typeof document.createElement!='function'||!document.body||!document.body.insertAdjacentHTML||typeof performance=='undefined'||typeof WebGL2RenderingContext=='undefined')return;
 if(/[?&]oldplaces/.test(location.search||''))return;
 const PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,lerp=(a,b,k)=>a+(b-a)*k,R=document.documentElement,now=()=>performance.now()/1000,wait=ms=>new Promise(r=>setTimeout(r,V&&(V.still||Q)?0:ms));
 const reduced=()=>{try{return R.classList.contains('rmo')||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}},snd=n=>{try{if(!SFX.muted)SFX.play(n)}catch(e){}};
 // sound: every moment has a name; the sound layer (window.SCUE) plays it and answers true, else the plain old sound is used. pan -1..1, d seconds until the moment ends
 const cue=(n,old,o)=>{try{if(window.SCUE&&window.SCUE('place.'+n,Object.assign({place,realm:realm()},o)))return}catch(e){}if(old)snd(old)},lvl=(n,v)=>{try{window.SLVL&&window.SLVL('place.'+n,v)}catch(e){}},pan=x=>cl(x/innerWidth*2-1,-1,1)*.6;
 const E={io:x=>x*x*(3-2*x),in:x=>x*x*x,out:x=>1-Math.pow(1-x,3),lin:x=>x,back:x=>{x=1-x;return 1-x*x*(2.4*x-1.4)}};
 /* spots: X,Y in the painting where the words stand; hit: what answers the pointer (ellipses); lamp: what lights up under the pointer */
 const CFG={
  camp:{k:0,ttl:'Campfire',cam:{ox:90,z:.02},from:{z:-.16,y:.05,x:-.12},env:{sea:[.27,.522,.70,.590]},fire:[1505,1135],logs:[[2330,1185],[2520,1150]],lamps:[{X:1510,Y:1040,r:1.05,c:[.46,.20,.055]}],
   spots:[{id:'rest',b:'hheal',X:2390,Y:1300,t:'Rest by the fire',hit:[[1520,960,500,440],[2420,1170,320,150]],lamp:[2380,1220,.55]}]},
  craft:{k:1,ttl:'Crafting table',cam:{ox:170,z:.02},from:{z:-.16,y:.06,x:.10},env:{pit:[.905,.688,.174,.116]},pit:[2690,1050],anv:[1500,640],ham:[1560,622],lamps:[{X:2700,Y:1040,r:.75,c:[.20,.06,.012]}],
   spots:[{id:'forge',b:'hdraft',X:1526,Y:1075,t:'Forge a card',hit:[[1526,760,700,330]],lamp:[1526,640,.75]},{id:'burn',b:'hrem',X:2545,Y:1262,t:'Burn a card',hit:[[2760,1080,520,260]],lamp:[2640,1040,.5]}]},
  altar:{k:2,ttl:'Altar',cam:{ox:140,z:.02},from:{z:-.16,y:.05,x:-.10},env:{sea:[.17,.375,.72,.455]},bowl:[1467,690],mir:[2483,773,198,285],lamps:[{X:1467,Y:650,r:.85,c:[.34,.17,.06]}],
   spots:[{id:'bless',b:'hupg',X:1467,Y:1195,t:'Upgrade a card',hit:[[1467,850,620,350]],lamp:[1467,760,.7]},{id:'mirror',b:'hdup',X:2490,Y:1225,t:'Duplicate a card',hit:[[2483,860,330,400]],lamp:[2483,773,.45]}]},
  // the wares lie on the counter at X, FY; pay: where what you give goes, and the line it sinks behind; face: who trades
  market:{k:3,ttl:'Market',cam:{ox:0,oy:26,z:.02},from:{z:-.14,y:.05,x:-.10},env:{},X:[800,2272],FY:1128,pay:[800,900,963],face:[800,330],lamps:[{X:800,Y:900,r:1.0,c:[.26,.14,.05]}],spots:[]},
  // orb: middle and half size of what is looked into; near: the camera close to it; say: where the two gifts are named; solo: when there is only one
  oracle:{k:4,ttl:'Oracle',cam:{ox:0,oy:0,z:.02},from:{z:-.16,y:.05,x:-.08},orb:[1536,670,560,480],orbP:[1536,1150],near:{z:.05,ox:400,oy:-60,s:1.10,dim:.06},say:[[560,1230],[2512,1230]],solo:[1536,1330],env:{sea:[.501,.757,.250,.082]},lamps:[{X:1536,Y:1120,r:.9,c:[.05,.05,.06]}],spots:[]},
  // the games lie at X, FY; coins: your three; host: the hand they go to
  den:{k:5,ttl:'Den',cam:{ox:0,oy:26,z:.02},from:{z:-.14,y:.05,x:.10},env:{},X:[770,2302],FY:1096,coins:[2250,1366],host:[900,868],face:[1470,300],lamps:[{X:1536,Y:1000,r:1.0,c:[.10,.055,.02]}],spots:[]}};
 // where things stand in the other worlds' paintings
 const RC={ody:{},odin:{
   camp:{cam:{ox:170,z:.02},env:{sea:[.33,.492,.74,.556],hz:.485},fire:[1523,1120],logs:[[2500,1262],[2660,1216]],lamps:[{X:1523,Y:1030,r:1.05,c:[.44,.19,.055]}],spots:[{X:2590,Y:1352,hit:[[1523,950,520,440],[2590,1240,330,150]],lamp:[2570,1270,.5]}]},
   craft:{env:{pit:[.908,.713,.156,.140]},pit:[2715,1085],anv:[1490,702],ham:[1550,690],lamps:[{X:2715,Y:1070,r:.75,c:[.20,.06,.012]}],spots:[{X:1500,Y:1130,hit:[[1500,800,620,330]],lamp:[1500,700,.7]},{X:2600,Y:1330,hit:[[2760,1110,520,260]],lamp:[2660,1080,.5]}]},
   altar:{env:{sea:[.36,.40,.74,.462]},bowl:[1451,695],mir:[2514,781,205,318],lamps:[{X:1451,Y:655,r:.85,c:[.34,.17,.06]}],spots:[{},{X:2514,hit:[[2514,860,330,420]],lamp:[2514,781,.45]}]},
   market:{pay:[1760,800,868],face:[880,360],lamps:[{X:880,Y:420,r:.9,c:[.10,.13,.12]}]},
   oracle:{orb:[1540,1048,384,384],orbP:[1540,1048],near:{z:.08,ox:400,oy:215,s:1.26,dim:.06},say:[[545,1150],[2540,1150]],solo:[2540,1150],lamps:[{X:1540,Y:900,r:.8,c:[.03,.08,.075]}]},den:{host:[960,850],face:[1430,300]}},
  wukong:{
   camp:{cam:{ox:130,z:.02},env:{hz:.40},fire:[1444,1105],logs:[[2440,1252],[2600,1206]],lamps:[{X:1444,Y:1015,r:1.05,c:[.44,.19,.055]}],spots:[{X:2530,Y:1342,hit:[[1444,940,520,440],[2530,1230,330,150]],lamp:[2510,1260,.5]}]},
   craft:{env:{pit:[.888,.412,.146,.064]},pit:[2675,640],anv:[1480,590],ham:[1530,572],lamps:[{X:2675,Y:620,r:.7,c:[.22,.075,.016]}],spots:[{X:1480,Y:1090,hit:[[1480,740,680,330]],lamp:[1480,600,.7]},{X:2590,Y:1235,hit:[[2640,850,480,420]],lamp:[2560,800,.55]}]},
   altar:{env:{},bowl:[1444,758],mir:[2496,831,208,312],lamps:[{X:1444,Y:710,r:.85,c:[.34,.17,.06]}],spots:[{X:1444,hit:[[1444,900,640,340]],lamp:[1444,820,.7]},{X:2496,hit:[[2496,900,330,420]],lamp:[2496,831,.45]}]},
   market:{pay:[820,910,977],face:[880,430],lamps:[{X:242,Y:330,r:1.1,c:[.20,.09,.03]}]},
   oracle:{orb:[1494,983,318,318],orbP:[1494,983],near:{z:.09,ox:330,oy:170,s:1.36,dim:.06},say:[[545,1270],[2540,1330]],solo:[2540,1330],lamps:[{X:1494,Y:900,r:.8,c:[.07,.07,.085]}]},den:{host:[1060,850],face:[1500,340]}}};
 const VR={ody:0,odin:1,wukong:2};
 const conf=(p,r)=>{const a=CFG[p],b=(RC[r]||{})[p]||{};return {...a,...b,env:{...(b.env||a.env),vr:VR[r]||0,orb:(q=>q&&[q[0]/3072,q[1]/1536,q[2]/3072,q[3]/1536])(b.orb||a.orb)},spots:a.spots.map((s,i)=>({...s,...((b.spots||[])[i]||{})}))}};
 const root=document.createElement('div');root.id='plc';root.setAttribute('role','region');root.innerHTML='<div class="sce"></div><div class="crd"></div><div class="pui"><div class="phd"><b></b><span class="st"></span><span class="ms"></span></div><div class="spt"></div><div class="cap"></div><div class="pbt"></div></div><div class="nit"></div>';document.body.appendChild(root);
 const st=document.createElement('style');st.id='plccss';st.textContent=/*CSS*/''/*CSS*/;document.head.appendChild(st);
 const $=s=>root.querySelector(s),sce=$('.sce'),crd=$('.crd'),ui=$('.pui'),spt=$('.spt'),cap=$('.cap'),pbt=$('.pbt'),nit=$('.nit'),app=document.getElementById('app');
 let V=null,dead=0,open=false,place='',C=null,view='',busy=0,raf=0,last=0,T=0,tws=[],cards=[],hov=null,ptr=null,spots=[],hs=null,obj={},key='',seq=0,G0=null,fresh=0,Q=0;   // Q: no time passes (a game taken up again after a reload shows where it stands at once)
 const fail=e=>{try{console.warn('places',e)}catch(_){}dead=1;open=false;if(raf)cancelAnimationFrame(raf);R.classList.remove('plon','plnk');root.remove();if(app)app.inert=false};
 // ---- tweens ----
 const tw=(o,to,d,ez,dl,fn)=>new Promise(r=>{const D=V&&(V.still||Q)?0:d,q={o,to,d:Math.max(.001,D),t0:T+(V&&(V.still||Q)?0:dl||0),ez:E[ez||'io'],fn,r,f:null};tws=tws.filter(x=>!(x.o===o&&Object.keys(to).some(k=>k in x.to)&&(x.r(),1)));tws.push(q)});
 function run(){const L=tws;for(const q of L){if(!tws.includes(q))continue;const k=cl((T-q.t0)/q.d);if(T<q.t0)continue;if(!q.f){q.f={};for(const n in q.to)q.f[n]=q.o[n]}const e=q.ez(k);for(const n in q.to)q.o[n]=lerp(q.f[n],q.to[n],e);if(q.fn)q.fn(k,q.o);if(k>=1){tws=tws.filter(x=>x!=q);q.r()}}}
 // ---- cards ----
 const CW=104,CH=146,ZM=2.6;
 function add(c,s){const w=document.createElement('div');w.className='pw';const e=document.createElement('div');e.className='pc';e.innerHTML=`<div class="fr">${card(c,'v:0')}<i class="ht"></i></div><div class="bk" style="background-image:url(art/game/back/back_${G.ch||'ody'}.jpg)"></div>`;w.appendChild(e);crd.appendChild(w);
  const k=Object.assign({c,box:w,el:e,ht:e.querySelector('.ht'),x:0,y:0,w:200,rx:0,ry:0,rz:0,o:1,heat:0,gl:0,hv:0,big:0,hot:0,z:1,clip:null,ph:Math.random()*9},s);cards.push(k);fit(k);return k}
 // at this size a line may break later than on the small card: the wording is set a little smaller until all of it shows
 const fit=k=>{let n=0;const go=()=>{if(!k.box.isConnected)return;k.el.querySelectorAll('.tx').forEach(t=>{for(let i=0;i<9&&t.scrollHeight>t.clientHeight+1;i++)t.style.setProperty('font-size',(parseFloat(t.style.fontSize||getComputedStyle(t).fontSize)*.965).toFixed(3)+'px','important')});if(++n<3)setTimeout(go,120)};setTimeout(go,60)};
 const drop=k=>{k.box.remove();cards=cards.filter(x=>x!=k);if(hov==k)hov=null};
 const clear=()=>{cards.slice().forEach(drop);hov=null};
 function put(k){const v=E.io(k.hv),w=lerp(k.w,Math.max(k.w,k.big||k.w),v),h=w*CH/CW;let x=k.x,y=k.y;if(v&&k.big){x=lerp(x,cl(x,w/2+10,V.W-w/2-10),v);y=lerp(y,cl(y,h/2+8,V.H-h/2-8),v)}
  k.el.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) perspective(1500px) rotateX(${k.rx}deg) rotateY(${k.ry}deg) rotateZ(${k.rz*(1-v)}deg) scale(${(w/CW/ZM).toFixed(4)}) translate(-50%,-50%)`;k.el.style.opacity=k.o;k.box.style.zIndex=v>.02?60+Math.round(v*20):k.z;
  const H=cl(k.heat);if(H!=k._h){k._h=H;k.ht.style.opacity=H<.004?0:cl(H*1.5);k.ht.style.setProperty('--hb',(.35+H*1.5).toFixed(2))}const g=Math.max(H,k.gl);if(g!=k._g){k._g=g;k.el.style.setProperty('--gl',g.toFixed(3))}
  const cp=k.clip;if(cp!=k._c){k._c=cp;k.box.style.clipPath=cp||''}}
 // ---- what stands in the scene as its own thing: the spare logs, the hammer ----
 function img(n,s){const e=new Image();e.src=PLDIR+realm()+'_'+n+'.webp';e.className='po';e.draggable=false;V.layer.appendChild(e);return Object.assign({e,r:0,o:1,fx:1,q:1},s)}
 // held to a point of the painting: cx,cy is the spot inside the picture that sits on it
 function putObj(o){const p=o.P?V.proj(o.P):[o.x,o.y,o.k],w=o.w*p[2]*o.q;o.e.style.width=w.toFixed(1)+'px';o.e.style.transformOrigin=`${o.cx*100}% ${o.cy*100}%`;o.e.style.transform=`translate(${(p[0]-w*o.cx).toFixed(1)}px,${(p[1]-w*(o.ar||2/3)*o.cy-(o.up||0)).toFixed(1)}px) rotate(${o.r.toFixed(2)}deg)${o.fl?' scaleX(-1)':''}`;const dm=o.lit?0:Math.round(V.cam.dim*40)/40,bl=o.lit?0:Math.round(V.cam.b*4)/4;if(dm!=o.dm||bl!=o.bl){o.dm=dm;o.bl=bl;o.e.style.filter=dm||bl?`brightness(${(.86*(1-dm)).toFixed(3)}) blur(${bl}px) drop-shadow(5px 9px 7px #000c)`:''}o.e.style.opacity=o.o;o.at=p}
 // ---- which place is it ----
 const realm=()=>{try{return RLM()}catch(e){return R.dataset.realm||''}},HAVE={ody:1,odin:1,wukong:1};
 const STEPS=['give','pick','shell','show','rem','tm','dup','upg','mast','clear'];
 const here=()=>{if(!G||!G.web||!G.p||G.hs||G.tut)return '';const n=G.web.nodes[G.pos];if(!n||!CFG[n.t]||!HAVE[realm()])return '';if(innerWidth<innerHeight*1.15)return '';if(n.t=='oracle')return G.phase=='loc'?n.t:'';if(n.t=='den')return G.phase=='loc'||G.phase=='evt'&&G.evs?n.t:'';if(n.t=='market')return G.phase=='loc'||G.phase=='mkt'&&G.mk&&!G.mk.pend&&STEPS.includes(G.mk.step)?n.t:'';return G.phase=='loc'||G.phase=='remove'||G.phase=='draft'&&G.dr&&G.dr.craft?n.t:''};
 const nd=()=>G.web.nodes[G.pos],used=()=>nd().used||{};
 const say=(b,s)=>{const t=$('.phd b');if(t.textContent!=b)t.textContent=b;$('.ms').textContent=s||''};
 const stat=()=>{if(place=='oracle'){$('.st').textContent=evInfo('oracle')[1];return}const n=G.act,L=G.p.life;$('.st').innerHTML=`<i class="n1"><em>${n}</em> action point${n==1?'':'s'}</i> · <i class="n2"><em>${L}</em> life</i> · <i class="n3"><em>${G.p.recs.length}</em> cards</i>`};
 const bump=q=>{if(q=='n3')cue('deck.in');const e=$('.'+q);if(e){e.classList.remove('bp');void e.offsetWidth;e.classList.add('bp')}};
 const btns=L=>{pbt.innerHTML='';for(const [t,fn,main,sub] of L){const b=document.createElement('button');b.className=main?'pbg':'plk';b.innerHTML=t+(sub?`<i>${sub}</i>`:'');b.onclick=e=>{e.stopPropagation();if(!busy&&!dead){try{fn()}catch(x){fail(x)}}};pbt.appendChild(b)}};
 const act=b=>{bt(b)};
 const spotState=s=>{if(s.ora)return {off:0,sub:s.ora};if(s.den)return denState(s);const u=used(),n=G.act;if(s.id=='rest')return {off:n<1||(u.h||0)>=2,sub:(u.h||0)>=2?'The wood is used up':'Heal 6 life · 1 action'};if(s.id=='bless')return {off:n<1||u.u,sub:u.u?'Already used':'1 action'};if(s.d)return wareState(s);if(s.id=='mirror')return {off:n<1||u.d,sub:u.d?'Already used':'1 action, rare cards 2'};return {off:n<1,sub:'1 action'}};
 function mkSpots(){spt.innerHTML='';spots=C.spots.map(s=>{const b=document.createElement('button');b.className=s.d||s.den?'psp wr':'psp';if(s.d||s.den)b.style.width=Math.round(C.gap*V.proj(V.world(1536,C.FY))[2]*.90)+'px';b.innerHTML=`<b>${s.t}</b><i></i>`;b.onclick=e=>{e.stopPropagation();use(s.id)};b.onmouseenter=()=>{hs=q};b.onmouseleave=()=>{if(hs==q)hs=null};b.onfocus=()=>{if(b.matches(':focus-visible'))hs=q};b.onblur=()=>{if(hs==q)hs=null};spt.appendChild(b);
   const q={...s,el:b,P:V.world(s.X,s.Y),H:s.hit.map(h=>({P:V.world(h[0],h[1]),rx:h[2],ry:h[3]})),LP:V.world(s.lamp[0],s.lamp[1]),v:0};return q})}
 const paintSpots=()=>spots.forEach(s=>{const q=spotState(s);s.off=q.off;s.el.disabled=!!q.off;if(s.d||s.den)s.el.querySelector('i').innerHTML=q.sub;else s.el.querySelector('i').textContent=q.sub;s.w=s.h=0});
 function use(id){const s=spots.find(x=>x.id==id);if(!s||s.off||busy||view!='rest'||dead)return;snd('click');if(id=='rest')rest();else if(s.d)lift(s.wi);else if(s.den)denLift(s.wi);else if(s.id=='fog')orLift().catch(fail);else if(s.ora)act('evs'+s.b);else act(s.b)}
 // ---- coming and going ----
 const camRest=()=>({x:0,y:0,z:0,oy:0,s:1,dim:0,b:0,...C.cam});
 async function enter(p){open=true;place=p;C=conf(p,realm());const my=++seq;busy=1;view='';G0=G;tws=[];root.classList.remove('bye');root.dataset.r=realm();root.style.display='block';nit.style.transition='none';nit.style.opacity=1;ui.classList.remove('on');spt.innerHTML='';pbt.innerHTML='';cap.innerHTML='';clear();for(const k in obj)obj[k].e.remove();obj={};if(app)app.inert=true;R.classList.add('plon');
  try{if(!V){V=PlaceView(sce);V.lost(()=>fail('context'))}V.start(C.k,reduced(),C.env);await Promise.race([V.bind(realm()+'_'+p),new Promise((_,r)=>setTimeout(()=>r(Error('slow')),9000))])}catch(e){return fail(e)}
  if(my!=seq||!open)return;C.lamps.forEach((l,i)=>{V.L[i].P=V.world(l.X,l.Y);V.L[i].r=l.r});
  const u=used();if(p=='camp'){V.fire={X:C.fire[0],Y:C.fire[1],W:1330,hw:.27,p:.95,pre:110,sm:3};obj.log1=img('log',{P:V.world(...C.logs[0]),w:430,cx:.5,cy:.62,r:-4});obj.log2=img('log',{P:V.world(...C.logs[1]),w:390,cx:.5,cy:.62,r:9});if((u.h||0)>0)obj.log1.o=0;if((u.h||0)>1)obj.log2.o=0;V.sky=.05*(u.h||0)}
  if(p=='altar')V.fire={X:C.bowl[0],Y:C.bowl[1],W:620,hw:.17,p:.62,pre:110,sm:5,pale:.5};
  if(p=='craft'){obj.ham=img('hammer',{w:560,cx:.955,cy:.64,r:0,m:0});hamRest()}
  if(p=='market')shop();if(p=='oracle')shrine();if(p=='den')denSet();fresh=1;
  mkSpots();V.set({...camRest(),...C.from,ox:C.cam.ox},1);V.set(camRest());last=0;if(!raf)raf=requestAnimationFrame(loop);
  void nit.offsetWidth;nit.style.transition=V.still?'none':'opacity .55s ease-out';nit.style.opacity=0;busy=0;root.setAttribute('aria-label',C.ttl);cue('enter',0,{d:.55});sync();setTimeout(()=>{if(my==seq)ui.classList.add('on')},V.still?0:380)}
 function leave(){if(!open)return;cue('leave',0,{d:.52});open=false;const my=++seq;lvl('fire',0);busy=1;ui.classList.remove('on');if(app)app.inert=false;R.classList.remove('plon','plnk');{const k=document.getElementById('kdock');if(k){k.style.removeProperty('translate');k.style.visibility=''}kd=[0,0]}hov=null;const end=()=>{if(my!=seq)return;root.style.display='none';root.classList.remove('bye');if(raf)cancelAnimationFrame(raf);raf=0;clear();tws=[];busy=0;view=''};if(!V||V.still)return end();V.set({z:-.05,dim:.25});root.classList.add('bye');setTimeout(end,520)}
 // ---- the game has drawn itself: show what it is asking for ----
 function sync(){const p=here();if(!p){if(open)leave();return}if(!open||p!=place||G!==G0&&G0&&G.web!==G0.web){enter(p);return}if(busy||!V)return;if(place=='den'){G0=G;den_();return}if(place!='oracle'&&!spots.length)return;G0=G;stat();paintSpots();if(place=='oracle'){oracle_();return}
  if(G.phase=='loc')rest_();else if(G.phase=='remove'){if(G.rm>=0&&G.p.recs[G.rm])one();else deck()}else if(G.phase=='mkt')mkt();else draft()}
 const mode=v=>{view=v;root.dataset.v=v};
 function rest_(){mode('rest');gather();if(place=='market')wares();say(C.ttl,G.hubMsg||(G.act<1&&!used().t?'No action points left. Defeat enemies to earn more.':''));cap.innerHTML='';V.set(camRest());btns([['Back to the road',()=>{snd('click');act('hdone')},0,'This place closes behind you']]);if(place=='craft')pit(0)}
 const deckAt=()=>{const r=$('.n3').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,w:26}};
 // cards still lying about go back to your deck
 function gather(){const d=deckAt();cards.slice().forEach((k,i)=>{k.hot=0;if(k.gone)return;k.gone=1;tw(k,{...d,rx:0,ry:0,rz:0,heat:0,gl:0,o:.2},.34,'in',i*.008).then(()=>drop(k))})}
 // ---- the fire: rest ----
 async function rest(){busy=1;const u=used(),l=(u.h||0)?obj.log2:obj.log1,f=V.fire,from=G.p.life,n0=u.h||0;spotsOff(1);cue('camp.lift','swing',{d:.52,pan:.35});const a=V.proj(l.P),b=V.proj(V.world(C.fire[0]+25,C.fire[1]-55));Object.assign(l,{P:null,x:a[0],y:a[1],k:a[2]});
  await tw(l,{x:b[0],r:l.r-205,q:.80},.52,'lin',0,k=>{l.y=lerp(a[1],b[1],k)-Math.sin(PI*k)*V.H*.24});cue('camp.land','thud');l.o=0;V.burst(b[0],b[1],90,620);f.p=1.5;cue('camp.surge','smoke',{d:1.25});
  const s0=V.sky;V.set({dim:.10,s:1.05,ox:60});const lf={v:from},top_=Math.min(healCapX(G.p),from+6);
  await Promise.all([tw(V.o||(V.o={}),{},.01),tw(TR,{v:1},.35,'io'),tw(SK,{v:s0+.05},1.25,'io'),tw(lf,{v:from+6},.95,'io',.25,()=>{const e=$('.n2 em');if(e)e.textContent=Math.round(Math.min(lf.v,top_))}),wait(350).then(()=>bump('n2'))]);
  tw(TR,{v:0},.35,'io');cue('camp.rested','chime');f.p=.95;await wait(200);busy=0;spotsOff(0);const h=used().h||0;act('hheal');if((used().h||0)==h&&open)sync()}
 const TR={get v(){return this._||0},set v(x){this._=x;V.trail=x<.004?0:x}},SK={get v(){return V.sky},set v(x){V.sky=x}};
 const spotsOff=v=>{root.classList.toggle('acting',!!v)};
 // ---- the forge ----
 const pitAt=()=>V.proj(V.world(...C.pit)),pit=v=>{const f=V.fire;if(v){if(!f||!f.pit)V.fire={X:C.pit[0],Y:C.pit[1]+25,W:760,hw:.22,p:0,sm:2,pit:1,A:1};V.fire.p=v}else if(f&&f.pit)f.p=0};
 function hamRest(){const h=obj.ham;if(!h)return;const a=V.proj(V.world(...C.ham)),q=V.proj(V.world(...C.anv)),m=h.m;h.q=1+.42*m;h.x=lerp(a[0]+h.w*a[2]*.455,q[0]+h.w*q[2]*1.42*.79,m);h.y=lerp(a[1]-22*a[2],q[1]-6*q[2],m);h.k=lerp(a[2],q[2],m)}
 const row=(n,yk,hk)=>{const w=Math.min(V.H*hk/1.404,V.W*.86/(n*1.13)),g=w*.13;return i=>({x:V.W/2+(i-(n-1)/2)*(w+g),y:V.H*yk,w})};
 async function draft(){const L=G.dr.off;if(!L||!L.length)return;const k=G.dr.n+':'+L.map(c=>c.id+c.u).join();if(view=='draft'&&key==k)return;key=k;mode('draft');clear();busy=1;const my=seq;say('Forge a card','Take one of the three');cap.innerHTML='';btns([]);V.set({x:0,y:0,z:.20,ox:120,oy:-40,s:1.06,dim:.34,b:1.2});pit(1.1);
  await Promise.race([Promise.all(L.map(c=>new Promise(r=>{try{const i=new Image();i.onload=i.onerror=r;i.src=artu(c.id)}catch(e){r()}}))),wait(1200)]);await wait(260);if(my!=seq||view!='draft')return;
  const at=row(3,.475,.56);const P=L.map((c,i)=>{const a=pitAt(),to=at(i),k=add(c,{x:a[0],y:a[1]+30,w:to.w*.22,heat:1,rz:-40+i*30,ry:150,z:5+i});k.j=i;k.ox=a[0];k.oy=a[1];return tw(k,{x:to.x,w:to.w,rz:0,ry:0},.62,'out',i*.13,q=>{if(!k.go){k.go=1;V.burst(a[0],a[1],38,760);cue('forge.rise','smoke',{i,pan:pan(a[0]),d:.62})}k.y=lerp(a[1]+30,to.y,E.out(q))-Math.sin(PI*q)*V.H*.13}).then(()=>{cue('forge.cool','thud',{i,pan:pan(to.x),d:.62});return tw(k,{heat:0},.62,'io')}).then(()=>{k.hot=1;k.up=1})});
  await Promise.all(P);if(my!=seq)return;busy=0;pit(.25);
  btns([['Take none',()=>{snd('click');cool().then(()=>act('dpass'))},0,'Still uses the action']])}
 // those not taken melt again
 const cool=(but)=>{const a=pitAt();return Promise.all(cards.filter(k=>k!=but).map((k,i)=>{k.hot=0;k.gone=1;const y=k.y;return tw(k,{x:a[0],w:k.w*.25,heat:1,rz:60,ry:120},.46,'in',i*.05,q=>{k.y=lerp(y,a[1]+20,E.in(q))-Math.sin(PI*q)*60}).then(()=>{V.burst(a[0],a[1],26,520);cue('forge.melt',0,{pan:pan(a[0])});drop(k)})}))};
 async function forge(k){busy=1;const my=seq;btns([]);say('Forge a card','');cards.forEach(c=>{c.hot=0});cue('forge.take','click');pit(.9);cool(k);V.set({z:.16,ox:60,oy:-20,s:1.10,dim:.02,b:0});k.z=30;k.gone=1;
  const h=obj.ham,kk=()=>V.proj(V.world(...C.anv)),w=()=>430*kk()[2];
  await tw(k,{x:V.W/2,y:V.H*.36,w:k.w*.8,heat:.95},.30,'io');let p=kk();await tw(k,{x:p[0],y:p[1],w:w(),rx:66,rz:-4},.30,'in');const stick=()=>{const q=kk();k.x=q[0];k.y=q[1];k.w=w()};
  // the hammer turns about the end of its handle; two blows, and it goes back to its place
  h.e.style.zIndex=40;V.layer.classList.add('up');for(const [up,d] of [[62,.26],[44,.17]]){cue('forge.raise',0,{d});await tw(h,{r:up,m:1},d,'out',0,stick);await tw(h,{r:-3},.10,'in',0,stick);cue('forge.strike','hit',{n:up>50?1:2});const q=kk();V.burst(q[0]-20,q[1],110,980);k.heat=1;shake()}
  tw(h,{r:14,m:.5},.24,'out').then(()=>{V.layer.classList.remove('up');h.e.style.zIndex='';return tw(h,{r:0,m:0},.26,'in')});
  await tw(k,{x:V.W/2,y:V.H*.46,w:V.H*.62/1.404,rx:0,rz:0},.36,'out');cue('forge.quench','chime',{d:.45});await tw(k,{heat:0},.45,'io');await wait(260);const d=deckAt();await tw(k,{...d,o:.3},.34,'in');drop(k);bump('n3');if(my!=seq)return;busy=0;key='';pickDraft(k.j)}
 let shk=0;const shake=()=>{shk=V.still?0:1};
 // ---- your deck, laid out ----
 function grid(n){const W=V.W*.90,H=V.H*.70,g=1.09;let b={w:0};for(let c=1;c<=n;c++){const r=Math.ceil(n/c),w=Math.min(W/(c*g),H/(r*1.404*g),V.H*.30);if(w>b.w)b={w,c,r}}return i=>{const r=Math.floor(i/b.c),inr=r<b.r-1?b.c:n-b.c*(b.r-1);return {x:V.W/2+(i%b.c-(inr-1)/2)*b.w*g,y:V.H*.51+(r-(b.r-1)/2)*b.w*1.404*g,w:b.w}}}
 const WHAT={rem:['Burn a card','Choose a card to burn. It leaves your deck for good.'],dup:['Duplicate a card','Choose a card to duplicate'],upg:['Upgrade a card','Choose a card to upgrade']};
 const barred=r=>G.rmMode!='rem'&&RAR[r.id]=='L'||G.rmMode=='dup'&&RAR[r.id]=='R'&&G.act<2;
 function deck(){const md=G.rmMode,M=WHAT[md],back=[['Back',()=>{snd('click');act('hubback')}]];say(M[0],G.hubMsg||M[1]);cap.innerHTML='';btns(back);
  if(view=='deck'&&cards.some(k=>!k.gone))return;const from=view;mode('deck');V.set({...camRest(),dim:.52,b:2.2,s:1.04,ox:C.cam.ox+(md=='rem'?160:md=='dup'?120:0)});if(place=='craft')pit(.3);
  const L=G.p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)),at=grid(L.length),d=deckAt(),old=from=='one'?cards.filter(k=>!k.gone):[];let n=0;busy=1;const my=seq;
  L.forEach((x,i)=>{const to=at(i),o=old.find(k=>k.i==x.i&&!k.v)||null,k=o||add(x.c,{...d,ry:-120});k.i=x.i;k.z=2+i;k.slot=to;k.big=Math.max(to.w,Math.min(V.H*.50/1.404,V.W*.30));k.no=barred(x.r);k.el.classList.toggle('no',!!k.no);k.el.tabIndex=k.no?-1:0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label',D[x.c.id][0]);
   tw(k,{...to,ry:0,rx:0,rz:Math.sin(i*7.3)*1.1,heat:0,gl:0,o:1},.42,'out',i*.016).then(()=>{k.hot=1;if(++n==L.length&&my==seq&&view=='deck')busy=0})});old.filter(k=>!L.some(x=>x.i==k.i)||k.v).forEach(drop);if(from!='one')cue('deck.out','slide',{n:L.length,d:.42+L.length*.016});
  setTimeout(()=>{if(my==seq&&view=='deck')busy=0},V.still?0:450+L.length*18)}
 // ---- one card taken from it ----
 function one(){const md=G.rmMode,r=G.p.recs[G.rm],nm=D[r.id][0];if(view=='one')return;mode('one');G.hubMsg='';let k=cards.find(x=>x.i==G.rm&&!x.gone);if(!k)k=add(mk(r.id,r),{...deckAt(),i:G.rm});const d=deckAt();cards.slice().forEach((x,i)=>{x.hot=0;if(x!=k&&!x.gone){x.gone=1;tw(x,{...d,o:.2,rz:0},.30,'in',i*.006).then(()=>drop(x))}});k.z=20;k.big=0;k.el.tabIndex=-1;const no=['Choose another',()=>{snd('click');act('rmno')}];
  if(md=='upg'){const at=row(2,.47,.56),L=G.uo||[],rot=[-2,2];say('Upgrade '+nm,'Choose what the fire gives it');V.set({...camRest(),dim:.40,b:1.4,s:1.05});V.fire.p=.9;
   const mkc=o=>{const q=JSON.parse(JSON.stringify(r));KO[o][1](q);q.k++;return mk(r.id,q)};
   L.forEach((o,j)=>{const to=at(L.length>1?j:.5),x=add(mkc(o),{x:k.x,y:k.y,w:k.w,z:21+j,v:1,j,o:0,gl:.5});x.o=1;x.el.tabIndex=0;x.el.setAttribute('role','button');x.el.setAttribute('aria-label',koLabel(o,mk(r.id,r)));tw(x,{...to,gl:0},.42,'out',.05).then(()=>{x.hot=1;x.up=1});const s=document.createElement('div');s.className='pcl';s.textContent=koLabel(o,mk(r.id,r));s.style.left=to.x+'px';s.style.top=(to.y+to.w*.702+10)+'px';if(!j)cap.innerHTML='';cap.appendChild(s)});k.v=1;k.gone=1;drop(k);btns([no]);return}
  const side=md=='dup'?.36:.40;tw(k,{x:V.W*side,y:V.H*.47,w:V.H*.58/1.404,rz:0},.40,'out');
  if(md=='rem'){say('Burn '+nm+'?','It leaves your deck for good');V.set({z:.06,ox:420,oy:20,s:1.04,dim:.16,b:.4});pit(.7);btns([['Burn it',()=>burn(k),1],no])}
  else{const c2=RAR[r.id]=='R';say('Duplicate '+nm+'?',c2?'A rare card costs 2 actions':'1 action');V.set({z:.10,ox:520,oy:-30,s:1.10,dim:.10,b:.2});btns([['Duplicate it',()=>twin(k),1],no])}}
 async function burn(k){busy=1;const my=seq;btns([]);say(C.ttl,'');cue('burn.fly','swing',{d:.42});pit(1.0);const a=pitAt(),h0=k.w;k.gone=1;
  await tw(k,{x:a[0]-10,y:a[1]-k.w*.86,w:k.w*.74,rz:7,ry:18},.42,'io');const line=a[1]+14;pit(1.7);V.burst(a[0],a[1],80,700);cue('burn.sink','smoke',{d:.78,pan:pan(a[0])});let n=0;
  await tw(k,{y:a[1]+k.w*.9,rz:15,heat:1,rx:-14},.78,'in',0,()=>{k.clip=`inset(0 0 ${Math.max(0,V.H-line)}px 0)`;if(++n%2==0)V.burst(a[0]+(Math.random()-.5)*k.w*.8,line,5,480)});drop(k);cue('burn.gone','thud',{pan:pan(a[0])});V.burst(a[0],line,70,820);await wait(260);pit(0);if(my!=seq)return;busy=0;act('rmyes');bump('n3')}
 async function bless(k){busy=1;const my=seq;btns([]);cap.innerHTML='';say(C.ttl,'');const f=V.fire;cards.forEach(x=>{x.hot=0});const o=cards.filter(x=>x!=k);V.set({z:.16,ox:10,oy:-90,s:1.12,dim:.02,b:0});k.gone=1;k.z=30;cue('altar.fly','swing',{d:.42});
  const bowl=()=>V.proj(V.world(C.bowl[0],C.bowl[1]-35));o.forEach(x=>{x.gone=1;const y=x.y;tw(x,{w:x.w*.2,heat:1,o:.0,rz:30},.40,'in',0,q=>{const b=bowl();x.x=lerp(x.x,b[0],q*.3);x.y=lerp(y,b[1],E.in(q))}).then(()=>drop(x))});
  await tw(k,{w:k.w*.62,rz:0},.42,'io',0,q=>{const b=bowl();k.x=lerp(k.x,b[0],q);k.y=lerp(k.y,b[1]-V.H*.19,q)});f.p=1.7;cue('altar.flare','smoke',{d:.82});let b=bowl();V.burst(b[0],b[1],70,640);V.fc.style.zIndex=70;
  await tw(k,{gl:1,ry:180},.36,'in',.10);cue('altar.changed',0);b=bowl();V.burst(b[0],b[1]-V.H*.16,90,560,0);k.ry=-180;await tw(k,{ry:0},.36,'out');f.p=.62;V.fc.style.zIndex='';cue('altar.blessed','chime');await tw(k,{x:V.W/2,y:V.H*.46,w:V.H*.62/1.404,gl:.25},.34,'out');await wait(330);await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');if(my!=seq)return;busy=0;act('upg'+k.j)}
 async function twin(k){busy=1;const my=seq;btns([]);say(C.ttl,'');cue('mirror.fly','swing',{d:.40});const M=()=>V.proj(V.world(C.mir[0],C.mir[1])),c=k.c;k.gone=1;let m=M();
  await tw(k,{x:m[0]-V.W*.235,w:Math.min(k.w,V.H*.42/1.404),ry:-34,y:m[1]},.40,'io');
  // its picture wakes in the bronze: turned round, darker, held inside the rim
  const q=add(c,{x:m[0]+30,y:m[1],w:k.w*.70,ry:34,o:0,gl:.2,z:19,gone:1}),el=()=>{const m=M();q.clip=`ellipse(${C.mir[2]*m[2]}px ${C.mir[3]*m[2]}px at ${m[0]}px ${m[1]}px)`;return m};q.el.classList.add('mir');el();cue('mirror.wake','chime',{d:.55,pan:.35});await tw(q,{o:.85,x:m[0]},.42,'io',0,el);await wait(130);
  q.clip=null;q.z=31;V.burst(m[0],m[1],60,520,0);cue('mirror.step','slide',{d:.46,pan:.3});await tw(q,{x:V.W*.63,y:V.H*.47,w:V.H*.54/1.404,ry:0,o:1,gl:0},.46,'out',0,p=>{if(p>.12)q.el.classList.remove('mir')});
  await tw(k,{x:V.W*.37,y:V.H*.47,w:V.H*.54/1.404,ry:0},.28,'io');await wait(330);const d=deckAt();tw(k,{...d,o:.3},.34,'in');await tw(q,{...d,o:.3},.34,'in',.08);drop(k);drop(q);bump('n3');if(my!=seq)return;busy=0;act('rmyes')}
 // ---- the market: wares on the counter; what the game asks for next is laid out over it ----
 // Rules, prices, names and chances live in patch_market (mkDeals, mkWhy, mkPriceA, mkGetS, mkBt), never here: change them there and this follows.
 // Any number of deals is spread over the counter. A new deal needs nothing here: it gets a chest and its MKT name.
 //  - another object for a reward: WK (by d.rw) or WX (by d.k). Objects are art/game/places/<realm>_w<name>.webp
 //  - a new kind of step (G.mk.step): draw it in mkt() and add its name to STEPS. Until then the game's plain screen shows that step.
 //  - a new price: add its short form to short(), or it only shows once the ware is picked up.
 // More in tooling/places/MARKET.md
 const WK={heal:'heal',ap:'heal',restore:'heal',upg:'craft',mastery:'craft',transmute:'odd',dup:'odd',rem:'odd',shell:'odd',path:'chart',clear:'chart',hunt:'chart',legend:'gold',bounty:'gold',double:'gold'},WX={eye:'odd',heart:'odd'};
 let lifted=-1,mkey='';
 const wpos=i=>({P:V.world(C.X[i],C.FY)});
 function shop(){C.ttl=mkInfo().nm;const D3=mkDeals(nd()),seen={};lifted=-1;mkey='';const n=D3.length,[xa,xb]=C.X;C.X=D3.map((d,i)=>n<2?(xa+xb)/2:xa+(xb-xa)*i/(n-1));C.gap=n<2?xb-xa:(xb-xa)/(n-1);C.spots=D3.map((d,i)=>({id:'w'+i,wi:i,d,X:C.X[i],Y:1246,t:MKT[d.k]||d.k,hit:[[C.X[i],C.FY-150,Math.min(270,C.gap*.4),270]],lamp:[C.X[i],C.FY-110,.5]}));
  D3.forEach((d,i)=>{let n=WX[d.k]||WK[d.rw]||'chest';if(seen[n])n=['chest','odd','heal','craft','chart'].find(x=>!seen[x])||n;obj['w'+i]=img('w'+n,{...wpos(i),w:Math.min(d.rw=='legend'?430:470,C.gap*.68),cx:.5,cy:.90,ar:1,r:0,o:used().t&&used().w===i?0:1});seen[n]=1})}
 // on the counter only the short of it; the full terms stand beside a ware you take up
 const pl=(n,w)=>n+' '+w+(n>1?'s':''),short=d=>[d.life&&d.life+' life',d.heart&&'up to '+d.heart+' life',d.maxl&&d.maxl+' max life',d.give&&pl(d.give,(d.gf=='good'?'Uncommon+ ':d.gf=='R'?'Rare ':d.gf=='C'?'Common ':'')+'card'),d.rw=='trojan'&&'a Common card',d.risk&&'a risk',d.debt&&'a debt',pl(d.ap||1,'action')].filter(Boolean).join(' · ');
 const priceL=d=>mkPriceA(d),wareState=s=>{const c=used().t,why=c?'':mkWhy(s.d);return {off:!!(c||why),sub:c?(used().w===s.wi?'Yours':'The market has closed'):`<u>${short(s.d)}</u><q>${mkGetS(s.d)}</q>${why?`<s>${why}</s>`:''}`}};
 // everything lies in its place again
 function wares(){const u=used();for(let i=0;i<C.X.length;i++){const o=obj['w'+i];if(!o)continue;o.lit=0;o.e.style.zIndex='';if(u.t&&u.w===i){if(o.o>0)tw(o,{o:0},.3,'in');continue}if(!o.P){const a=V.proj(V.world(C.X[i],C.FY)),y=o.y;cue('market.back','slide',{d:.30});tw(o,{x:a[0],q:1,k:a[2],r:0,o:1},.30,'io',0,k=>{const b=V.proj(V.world(C.X[i],C.FY));o.y=lerp(y,b[1],E.io(k))}).then(()=>{if(lifted<0)o.P=V.world(C.X[i],C.FY)})}}lifted=-1;mkey=''}
 const txt=(h,x,y,w)=>{const d=document.createElement('div');d.className='wtx';d.innerHTML=h;d.style.left=x+'px';d.style.top=y+'px';d.style.width=w+'px';cap.appendChild(d);return d};
 // one ware taken up and looked at
 function lift(i){const d=mkDeals(nd())[i],o=obj['w'+i],leg=d.k=='legend';lifted=i;const me=busy={},my=seq;mode('ware');say(MKT[d.k],'');cap.innerHTML='';btns([]);cue('market.lift','slide',{d:.34,pan:pan(o.at[0])});const p=o.at;Object.assign(o,{P:null,x:p[0],y:p[1]-(o.up||0),k:p[2],up:0,lit:1});o.e.style.zIndex=5;V.set({...camRest(),z:.08,dim:.50,b:1.8,s:1.04});
  const S=Math.min(V.H*.52,V.W*.32);tw(o,{x:V.W*(leg?.14:.31),y:V.H*.50+S*(leg?.22:.40),k:1,q:S*(leg?.62:1)/o.w,r:0},.40,'out').then(()=>{if(my==seq&&busy===me)busy=0});
  if(leg){const w=V.H*.56/1.404,k=add(mk(d.leg),{x:V.W*.36,y:V.H*.60,w:w*.5,o:0,ry:-60,z:8});k.gone=0;tw(k,{y:V.H*.48,w,o:1,ry:0},.42,'out',.10).then(()=>{k.hot=1;k.up=1;k.no=true;k.fn=()=>{}})}
  const on=MKSPN[d.k]?`<em>Found only here</em>`:'';txt(`<b>You pay</b>${priceL(d).map(x=>`<p>${x}</p>`).join('')}<b>You get</b><p>${mkGetS(d)}</p>${on}`,V.W*.54,V.H*.24,Math.min(V.W*.38,560));
  btns([['Trade',()=>trade(i),1],['Put it back',()=>unlift()]])}
 function unlift(){snd('click');rest_()}
 const face=v=>{const L=V.L[1];L.P=V.world(...C.face);L.r=.55;const q={v:0};return tw(q,{v:1},.22,'out',0,()=>{L.c=[.55*q.v,(realm()=='odin'?.62:.34)*q.v,(realm()=='odin'?.60:.14)*q.v]}).then(()=>tw(q,{v:0},.75,'io',0,()=>{L.c=[.55*q.v,(realm()=='odin'?.62:.34)*q.v,(realm()=='odin'?.60:.14)*q.v]}))};
 const NOCARD={heal:1,ap:1,restore:1,path:1,bounty:1,legend:1};
 async function trade(i){const d=mkDeals(nd())[i];if(mkWhy(d))return;if(d.give){snd('click');act('mkd'+i);return}busy=1;const my=seq;btns([]);cap.innerHTML='';await pay(d);await gain_(d,i);if(my!=seq)return;busy=0;used().w=i;act('mkd'+i)}
 // what it costs you: life goes out of the count while the trader's face lights
 async function pay(d){if(d.life||d.heart||d.maxl){cue('market.life','hurt');bump('n2')}cue('market.deal','chime');face();await wait(420)}
 // the ware is yours: into your pack, or it stays before you while its cards come out
 async function gain_(d,i){const o=obj['w'+i];if(!o||o.P)return;if(NOCARD[d.rw]||!['pick','crate','shell','trojan','foreign'].includes(d.rw)){const k=cards.find(k=>!k.gone);if(d.rw=='legend'&&k){k.gone=1;k.hot=0;tw(k,{...deckAt(),o:.3},.40,'in').then(()=>{drop(k);bump('n3')})}cue('market.done','slide');const q=deckAt();await tw(o,{x:q.x,y:q.y+20,q:.12,o:0},.42,'in')}
  else{cue('market.crate','smoke',{d:.45});await tw(o,{x:V.W/2,y:V.H*.93,q:V.H*.34/o.w},.36,'io')}}
 const chestAt=()=>{const o=obj['w'+lifted];return o&&!o.P&&o.o>.1?[o.x,o.y-o.w*o.q*.45]:[V.W/2,V.H*1.05]};
 // cards you give: over the counter's far edge, or into the well
 async function hand(L){const ln=()=>V.proj(V.world(C.pay[0],C.pay[1]))[0],Y=C.pay[2],S=V.H*.20/1.404;V.set({...camRest(),dim:.10,b:0});await wait(160);await Promise.all(L.map((k,i)=>{k.hot=0;k.gone=1;k.z=40+i;const x0=k.x,y0=k.y,dx=(i-(L.length-1)/2)*S*.55;const at=()=>{const p=V.proj(V.world(C.pay[0],C.pay[1])),l=p[1]+(Y-C.pay[1])*p[2];return [p[0]+dx,l]};
   return tw(k,{w:S,rz:(i%2?1:-1)*5,gl:0,o:1},.42,'io',i*.10,q=>{const a=at(),e=E.io(q);k.x=lerp(x0,a[0],e);k.y=lerp(y0,a[1]-S*.80,e)-Math.sin(PI*q)*V.H*.06}).then(()=>{cue('market.give','slide',{d:.42,i,pan:pan(k.x)});if(realm()=='odin')setTimeout(()=>V.ripple(C.pay[0]+dx/V.cam.s,Y,1),V.still?0:120);const y=k.y;return tw(k,{ry:0},.42,'in',0,q=>{const a=at();k.x=a[0];k.y=lerp(y,a[1]+S*.85,E.in(q));k.clip=`inset(0 0 ${Math.max(0,V.H-a[1])}px 0)`})}).then(()=>drop(k))}));bump('n3')}
 // your cards in rows, to choose from
 function rows(id,o){say(o.t,G.hubMsg||o.s||'');cap.innerHTML='';btns(o.b);const L=G.p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).filter(o.f||(()=>true)),sel=o.sel||[];
  if(mkey!=id||!cards.some(k=>!k.gone)){mkey=id;mode('deck');V.set({...camRest(),dim:.56,b:2.2,s:1.04});cards.filter(k=>!k.gone).forEach(drop);const at=grid(L.length),d=deckAt();let n=0;const me=busy={},my=seq;cue('deck.out','slide',{n:L.length,d:.42+L.length*.016});
   for(let j=0;j<C.X.length;j++){const w=obj['w'+j];if(w&&!w.P)tw(w,{o:0},.25,'in')}
   L.forEach((x,i)=>{const to=at(i),k=add(x.c,{...d,ry:-120});k.i=x.i;k.z=2+i;k.slot=to;k.big=Math.max(to.w,Math.min(V.H*.50/1.404,V.W*.30));k.no=o.no(x.r,x.i);k.el.classList.toggle('no',!!k.no);k.el.tabIndex=k.no?-1:0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label',D[x.c.id][0]);tw(k,{...to,ry:0,rx:0,rz:Math.sin(i*7.3)*1.1,o:1},.42,'out',i*.016).then(()=>{k.hot=1;if(k.on)tw(k,{gl:.75,y:to.y-k.w*.10},.16,'out');if(++n==L.length&&my==seq&&busy===me)busy=0})});setTimeout(()=>{if(my==seq&&busy===me)busy=0},V.still?0:450+L.length*18)}
  cards.forEach(k=>{if(k.gone)return;k.fn=o.pick;const on=sel.includes(k.i);if(on!=!!k.on){k.on=on;if(k.hot)tw(k,{gl:on?.75:0,y:k.slot.y-(on?k.w*.10:0)},.16,'out')}k.el.setAttribute('aria-pressed',on)})}
 // cards that come out of the ware you bought
 function out_(id,L,o){if(mkey==id)return;mkey=id;mode('pick');clear();cap.innerHTML='';btns([]);say(o.t,o.s||'');const me=busy={},my=seq,n=L.length,a=chestAt(),at=row(n,n>1?.47:.46,n>3?.44:.56);V.set({...camRest(),z:.08,dim:.50,b:1.8,s:1.04});V.burst(a[0],a[1],46,620);
  return Promise.all(L.map((c,i)=>{const to=at(i),k=add(c,{x:a[0],y:a[1],w:to.w*.25,ry:o.back?180:-150,rz:(i-(n-1)/2)*12,z:20+i});k.j=i;return tw(k,{x:to.x,w:to.w,ry:o.back?180:0,rz:0},.50,'out',i*.11,q=>{if(!k.go){k.go=1;cue('market.card','slide',{d:.45,i,pan:pan(to.x)})}k.y=lerp(a[1],to.y,E.out(q))-Math.sin(PI*q)*V.H*.05}).then(()=>{k.hot=1;k.up=1;k.fn=o.pick||(()=>{});k.no=o.pick?0:true;k.el.tabIndex=0;k.el.setAttribute('role','button')})})).then(()=>{if(my!=seq||busy!==me)return;busy=0;if(o.shut)closeWare();btns(o.b||[])})}
 const toDeck=async k=>{k.gone=1;k.hot=0;k.z=40;cue('market.done','chime');await tw(k,{x:V.W/2,y:V.H*.46,w:V.H*.60/1.404,gl:.3,ry:0},.28,'out');await wait(300);await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3')},sinkBack=k0=>cards.filter(k=>k!=k0&&!k.gone).forEach((k,i)=>{const a=chestAt();k.gone=1;k.hot=0;tw(k,{x:a[0],y:a[1],w:k.w*.25,ry:150,o:.1},.36,'in',i*.04).then(()=>drop(k))});
 const closeWare=()=>{const o=obj['w'+lifted];if(o&&!o.P)tw(o,{y:V.H*1.5,o:0},.4,'in')};
 // busy holds a token: only the step that took it may give it back
 const run_=f=>async k=>{if(busy)return;const me=busy={},my=seq;btns([]);cap.innerHTML='';try{await f(k)}catch(e){return fail(e)}if(my==seq&&busy===me)busy=0};
 function mkt(){const M=G.mk,n=nd(),d=M.dd||mkDeals(n)[M.i],no=['Back',()=>{snd('click');act('mkb')}],st=M.step;lifted=M.i;const once=(ok,why)=>(r,i)=>ok(r,i)?0:(why||true);
  const many=(t,s,max,lab,ok,why,b,back)=>rows(st,{t,s,sel:st=='give'?M.gave:M.sel,no:once(ok,why),pick:k=>{snd('click');act(b+k.i)},b:[...((st=='give'?M.gave:M.sel).length&&(st!='give'||M.gave.length==d.give)?[[lab,confirm_,1]]:[]),...(back?[no]:[])]});
  const confirm_=run_(async()=>{const S=st=='give'?M.gave:M.sel,L=cards.filter(k=>S.includes(k.i)&&!k.gone),R0=cards.filter(k=>!S.includes(k.i)&&!k.gone),q=deckAt();say(C.ttl,'');cue('forge.take','click');R0.forEach((k,i)=>{k.hot=0;k.gone=1;tw(k,{...q,o:.2,rz:0},.30,'in',i*.006).then(()=>drop(k))});
   if(st=='tm'){L.forEach(k=>{k.hot=0});await Promise.all(L.map((k,i)=>tw(k,{...row(L.length,.47,.50)(i),rz:0,gl:1},.4,'out')));cue('altar.changed','chime');await Promise.all(L.map(k=>{k.gone=1;return tw(k,{ry:180},.34,'in')}));mkey='';lifted=M.i;M.flip=1}
   else{await hand(L);if(st=='give'){const o=obj['w'+M.i];if(o){if(o.P){const p=o.at||V.proj(o.P);Object.assign(o,{x:p[0],y:p[1],k:p[2],P:null,lit:1})}else{o.lit=1}o.e.style.zIndex=5;await pay(d);if(o.o<.5){const p=V.proj(V.world(C.X[M.i],C.FY));Object.assign(o,{x:p[0],y:p[1],k:p[2],q:1});await tw(o,{o:1},.12)}await gain_(d,M.i)}n.used=n.used||{};n.used.w=M.i}}
   mkey='';busy=0;act('mkc')});
  if(st=='give')return many(`Give up ${d.give}${d.gf=='good'?' Uncommon or better':d.gf=='R'?' Rare':d.gf=='C'?' Common':''} card${d.give>1?'s':''}`,'For this you get: '+mkGet(d),d.give,'Give '+(d.give>1?'them':'it'),r=>mkOkGive(d,r),d.gf=='good'?'Uncommon or better cards only':d.gf=='R'?'Rare cards only':'Common cards only','mkg',1);
  if(st=='rem'){const mx=Math.min(d.n,G.p.recs.length-6);return many(`Remove up to ${mx} card${mx>1?'s':''}`,'They leave your deck for good',mx,'Remove '+M.sel.length,()=>1,'','mkx')}
  if(st=='tm')return many('Transmute up to '+d.n+' Common cards','Each becomes a random Uncommon of the same kind',d.n,'Transmute '+M.sel.length,r=>RAR[r.id]=='C','Common cards only','mkx');
  if(st=='pick'){return out_('pick'+M.off.join(),M.off.map(id=>mk(id)),{t:'Choose one card',s:d.up?'It arrives upgraded':'',pick:run_(async k=>{sinkBack(k);closeWare();await toDeck(k);busy=0;act('mkp'+k.j)})})}
  if(st=='shell'){return out_('shell',M.off.map(id=>mk(id)),{t:'Pick a card',s:'One of these is a Rare. The other two are Common.',back:1,pick:run_(async k=>{cards.forEach(x=>{x.hot=0});cue('market.turn','slide',{d:.30,pan:pan(k.x)});await tw(k,{ry:0,gl:.5,w:k.w*1.06},.34,'io');await wait(260);await Promise.all(cards.filter(x=>x!=k).map((x,i)=>tw(x,{ry:0},.30,'io',i*.08).then(()=>x.el.classList.add('no'))));mkey='show';busy=0;act('mks'+k.j)})})}
  if(st=='show'){const go=['Continue',run_(async()=>{const L=cards.filter(k=>!k.gone),q=deckAt();closeWare();const mine=d.rw=='shell'?L.filter(k=>k.j==M.pickd):L;L.filter(k=>!mine.includes(k)).forEach(k=>{k.gone=1;tw(k,{y:V.H*1.4},.34,'in').then(()=>drop(k))});cue('market.done','chime');await Promise.all(mine.map((k,i)=>{k.gone=1;return tw(k,{...q,o:.3,gl:0},.36,'in',i*.06).then(()=>drop(k))}));bump('n3');busy=0;act('mkok')}),1];
   if(mkey=='show'){closeWare();mode('pick');say(d.rw=='shell'?'The cards are turned over':C.ttl,M.msg);btns([go]);return}
   return out_('show',M.show.map(id=>mk(id)),{shut:1,t:d.rw=='crate'?'The crate is open':d.rw=='transmute'?'Transmutation':d.rw=='trojan'?"The trader's gift":C.ttl,s:M.msg,b:[go]})}
  if(st=='clear'){if(mkey=='clear')return;mkey='clear';mode('pick');clear();say('Which guards do you bribe?','That fight counts as won, but gives no reward and no action points');cap.innerHTML='';V.set({...camRest(),dim:.55,b:2,s:1.04});btns([]);const b=document.createElement('div');b.className='wcl';mkClearable().forEach(x=>{const e=document.createElement('button');e.className='pbg';e.textContent=fo(x.o).n;e.onclick=v=>{v.stopPropagation();if(busy)return;snd('click');cap.innerHTML='';closeWare();act('mkx'+x.id)};b.appendChild(e)});cap.appendChild(b);return}
  if(st=='dup')return rows('dup',{t:'Choose a card to copy',s:'Common and Uncommon cards only',b:[],no:once(r=>['C','U'].includes(RAR[r.id]),'Common and Uncommon cards only'),pick:run_(async k=>{sendOff(k);k.z=30;k.hot=0;await tw(k,{x:V.W/2,y:V.H*.47,w:V.H*.54/1.404,rz:0},.34,'out');const q=add(k.c,{x:k.x,y:k.y,w:k.w,z:29,gone:1,gl:.6});k.gone=1;cue('mirror.step','slide',{d:.46});await Promise.all([tw(q,{x:V.W*.635,gl:0},.46,'io'),tw(k,{x:V.W*.365},.46,'io')]);await wait(300);const e=deckAt();tw(k,{...e,o:.3},.34,'in');await tw(q,{...e,o:.3},.34,'in',.08);drop(k);drop(q);bump('n3');busy=0;act('mkx'+k.i)})});
  if(st=='upg'||st=='mast'){const ms=st=='mast',ids=ms?mkMastIds():0,one1={};
   if(M.rm<0)return rows(st+M.left,{t:ms?'Choose a card to master':(d.diff&&M.done.length?'Upgrade a different card':'Upgrade one card')+(d.n>1?` (${d.n-M.left+1} of ${d.n})`:''),s:ms?'Every copy of it gets the same upgrade':'',b:[],f:ms?x=>one1[x.r.id]?false:(one1[x.r.id]=1):0,no:once((r,i)=>ms?ids.includes(r.id):mkUpgable(r)&&!(d.diff&&M.done.includes(i)),ms?'You need two copies of it':'This card cannot be upgraded here'),pick:k=>{snd('click');act('mkr'+k.i)}});
   const id='u'+M.rm+M.uo+M.left;if(mkey==id)return;mkey=id;const r=G.p.recs[M.rm],src=cards.find(k=>k.i==M.rm&&!k.gone),f=src?{x:src.x,y:src.y,w:src.w}:{...deckAt()};sendOff(src);if(src)drop(src);mode('one');cap.innerHTML='';V.set({...camRest(),dim:.52,b:1.8,s:1.05});say((ms?'Master ':'Upgrade ')+D[r.id][0],ms?'All '+G.p.recs.filter(x=>x.id==r.id).length+' copies get what you choose':'');
   const at=row(2,.47,.56),mkc=o=>{const q=JSON.parse(JSON.stringify(r));KO[o][1](q);q.k++;return mk(r.id,q)};M.uo.forEach((o,j)=>{const to=at(M.uo.length>1?j:.5),k=add(mkc(o),{...f,z:21+j,v:1,j,gl:.5});tw(k,{...to,gl:0},.42,'out',.05).then(()=>{k.hot=1;k.up=1});k.el.tabIndex=0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label',koLabel(o,mk(r.id,r)));
    k.fn=run_(async k=>{cards.filter(x=>x!=k).forEach(x=>{x.gone=1;x.hot=0;tw(x,{o:0,w:x.w*.6},.28,'in').then(()=>drop(x))});k.gone=1;k.hot=0;await tw(k,{x:V.W/2,gl:1,ry:180},.36,'in');cue('altar.changed','hit');V.burst(k.x,k.y,80,620,0);k.ry=-180;await tw(k,{ry:0,gl:.3},.34,'out');cue('altar.blessed','chime');await wait(280);await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');mkey='';busy=0;act('mku'+k.j)});
    const s=document.createElement('div');s.className='pcl';s.textContent=koLabel(o,mk(r.id,r));s.style.left=to.x+'px';s.style.top=(to.y+to.w*.702+10)+'px';cap.appendChild(s)});btns(ms||!(d.same&&M.done.length)?[['Choose another',()=>{snd('click');mkey='';clear();act('mkb')}]]:[])}}
 const sendOff=k0=>{const q=deckAt();cards.filter(k=>k!=k0&&!k.gone).forEach((k,i)=>{k.hot=0;k.gone=1;tw(k,{...q,o:.2,rz:0},.30,'in',i*.006).then(()=>drop(k))})};
/*ORACLE*/
/*DEN*/
 // ---- pointer ----
 const inC=(k,x,y)=>Math.abs(x-k.x)<k.w/2*1.04&&Math.abs(y-k.y)<k.w*.702*1.04;
 const aim=()=>{if(!ptr||busy&&view!='deck'){hov=null;return}let b=null;for(const k of cards)if(k.hot&&!k.gone&&inC(k,...ptr))b=k;hov=b};
 const spotAt=(x,y)=>{if(view!='rest'||busy)return null;let b=null,bd=1;for(const s of spots)if(!s.off)for(const h of s.H){const p=V.proj(h.P),d=Math.hypot((x-p[0])/(h.rx*p[2]),(y-p[1])/(h.ry*p[2]));if(d<bd){bd=d;b=s}}return b};
 let touch=false,armed=null;root.addEventListener('pointermove',e=>{if(!open||!V)return;touch=e.pointerType=='touch';if(!touch)V.mouse(e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1);ptr=[e.clientX,e.clientY];const on=e.target.closest&&e.target.closest('button');if(!on){hs=spotAt(...ptr)}root.classList.toggle('plpt',!!(hs||hov))});
 root.addEventListener('pointerdown',e=>{touch=e.pointerType=='touch';ptr=[e.clientX,e.clientY]});root.addEventListener('pointerleave',()=>{ptr=null;hs=null});
 const take=k=>{if(!k||!k.hot||k.gone||busy)return;if(k.fn){if(k.no){if(k.no!==true)$('.ms').textContent=k.no;return}k.fn(k);return}if(view=='deck'){snd('click');if(k.no){const r=G.p.recs[k.i];say(WHAT[G.rmMode][0],RAR[r.id]=='L'?'Legendary cards cannot be changed here':'A rare card costs 2 action points');return}G.rm=k.i;G.uo=0;G.hubMsg='';render()}else if(view=='draft')forge(k).catch(fail);else if(view=='one'&&k.v)bless(k).catch(fail)};
 root.addEventListener('click',e=>{if(!open||dead||!V)return;if(e.target.closest('button'))return;const x=e.clientX,y=e.clientY;if(e.detail==0){const k=cards.find(k=>k.el.contains(e.target));return take(k)}ptr=[x,y];aim();if(hov){if(touch&&armed!=hov&&view=='deck'){armed=hov;return}armed=null;return take(hov)}const s=spotAt(x,y);if(s)use(s.id)});
 addEventListener('keydown',e=>{if(!open||dead||e.metaKey||e.ctrlKey||e.altKey||document.querySelector('#seto.on,#mnuo.on'))return;if(e.key=='Escape'&&!busy&&(view=='deck'||view=='one'||(place=='market'||place=='den')&&view!='rest')){if(place=='den')denEsc();else if(place=='market'){if(view=='ware')unlift();else if(G.mk&&(G.mk.step=='give'||G.mk.rm>=0))act('mkb')}else act(view=='one'?'rmno':'hubback');e.preventDefault()}if((e.key=='Enter'||e.key==' ')&&document.activeElement){const k=cards.find(k=>k.el==document.activeElement);if(k){e.preventDefault();take(k)}}});
 // the wording of a hovered card stands beside it, never on it
 let kd=[0,0];function dock(){const k=document.getElementById('kdock');if(!k||!k.offsetWidth)return;const c=hov;if(!c){if(kd[0]||kd[1]){kd=[0,0];k.style.removeProperty('translate');k.style.visibility=''}return}let x;const w=lerp(c.w,Math.max(c.w,c.big||0),1),h=w*1.404,x0=cl(c.x,w/2+10,V.W-w/2-10),y0=cl(c.y,h/2+8,V.H-h/2-8),b=k.getBoundingClientRect(),below=view=='draft',rt=x0+w/2+12+b.width<V.W-8,lt=x0-w/2-12-b.width>8;let y=cl(y0-h*.35,8,V.H-8-b.height),ok=1;const out=x0<V.W/2-8?-1:x0>V.W/2+8?1:0;x=(out<0&&lt||!rt)?x0-w/2-12-b.width:x0+w/2+12;
  if(below&&y0+h/2+6+b.height<V.H-6){x=cl(x0-b.width/2,8,V.W-8-b.width);y=y0+h/2+6}else if(c.up)ok=out<0?lt:out>0?rt:0;   // never over the other cards on offer
  x=cl(x,8,V.W-8-b.width);k.style.visibility=ok?'':'hidden';kd[0]+=x-b.left;kd[1]+=y-b.top;k.style.setProperty('translate',kd[0]+'px '+kd[1]+'px','important')}
 // ---- every frame ----
 let fl=1,em=0,hs0=null,lt=0;function loop(n){raf=0;if(dead||!V)return;raf=requestAnimationFrame(loop);try{const t=n/1000,dt=last?Math.min(.05,t-last):.016;last=t;T+=dt;run();
   fl+=((.95+(Math.random()-.5)*.9)-fl)*(1-Math.exp(-dt*9));const f=V.fire,q=f?f.p:0;if(f){f.lv=(f.lv||0)+(q-(f.lv||0))*(1-Math.exp(-dt*5));f.I=fl}
   C.lamps.forEach((l,i)=>{const g=place=='craft'?1+(f?f.lv*1.1:0)+.12*(fl-1):(f?f.lv/.88:1)*(.62+.38*fl);V.L[i].c=l.c.map(v=>v*g)});
   if(hs&&(view!='rest'||hs.off))hs=null;if(hs!=hs0){hs0=hs;if(hs&&!busy)cue('hover.'+hs.id)}if(f&&(lt+=dt)>.1){lt=0;lvl('fire',f.lv)}let m=null;spots.forEach(s=>{s.v+=((s==hs&&!busy?1:0)-s.v)*(1-Math.exp(-dt*11));if(!m||s.v>m.v)m=s;const p=V.proj(s.P),hw=(s.w||(s.w=s.el.offsetWidth))/2+8,hh=(s.h||(s.h=s.el.offsetHeight))+8;p[0]=cl(p[0],hw,V.W-hw);p[1]=Math.min(p[1],V.H-hh);s.el.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px) translate(-50%,0)`;s.el.classList.toggle('hv',s==hs);if((s.d||s.den)&&obj['w'+s.wi]&&obj['w'+s.wi].P)obj['w'+s.wi].up=s.v*15});
   if(m){V.L[2].P=m.LP;V.L[2].r=m.lamp[2];V.L[2].c=[.46*m.v,.30*m.v,.13*m.v]}
   // embers from whatever burns
   if(!V.still){em+=dt*(f&&f.A>.1?(f.pit?4+f.lv*26:place=='camp'?7+f.lv*9:2+f.lv*4):0);while(em>1){em--;const p=V.proj(f.P),w=f.W*f.hw*p[2];V.spark(p[0]+(Math.random()-.5)*w*1.5,p[1]-Math.random()*w*.8,(Math.random()-.5)*70,-90-Math.random()*190,1.1+Math.random()*1.5,-46,1+Math.random()*1.1)}
    if(place=='craft'&&Math.random()<dt*5){const p=V.proj(V.world(C.pit[0]-210+Math.random()*520,C.pit[1]-50+Math.random()*120));V.spark(p[0],p[1],(Math.random()-.5)*40,-50-Math.random()*110,1.4+Math.random()*1.5,-22,1+Math.random())}}
   aim();for(const k of cards){k.hv+=((k==hov&&k.hot&&(k.big||k.up)?1:0)-k.hv)*(V.still?1:1-Math.exp(-dt*14));if(k.up)k.big=k.w*1.07;put(k)}
   if(obj.ham)hamRest();if(place=='den')denFrame(dt);for(const o in obj)putObj(obj[o]);root.classList.toggle('mov',V.calm>.9);R.classList.toggle('plnk',!hov);dock();shk*=Math.exp(-dt*11);sce.style.transform=shk>.01?`translate(${(Math.sin(T*91)*7*shk).toFixed(1)}px,${(Math.cos(T*77)*9*shk).toFixed(1)}px)`:'';V.render(T,dt)}catch(e){fail(e)}}
 addEventListener('resize',()=>{if(!open||!V)return;V.size();if(here()!=place){sync();return}if(view=='deck'){const L=cards.filter(k=>!k.gone).sort((a,b)=>a.z-b.z),at=grid(L.length);L.forEach((k,i)=>{Object.assign(k,at(i));k.big=Math.max(k.w,Math.min(V.H*.50/1.404,V.W*.30))})}else if(view=='draft'){const at=row(3,.475,.56);cards.filter(k=>!k.gone).forEach(k=>Object.assign(k,at(k.j)))}else if(place=='oracle'){if(view=='seen'&&!busy){cap.innerHTML='';orSee(1).catch(fail)}}else if(place=='den'){if(!busy)denAgain()}else if(view=='ware'){rest_()}else if(place=='market'&&view!='rest'&&!busy){mode('');clear();mkt()}else if(view=='one'&&!busy){mode('');clear();one()}});
 const _r=render;render=function(){const r=_r.apply(this,arguments);if(!dead)try{sync()}catch(e){fail(e)}return r};
 // the paintings of this realm are fetched quietly while you look at the map
 const _m=renderMap;let got='';renderMap=function(){const r=_m.apply(this,arguments);try{const h=realm();if(!dead&&HAVE[h]&&got!=h&&!G.tut){got=h;setTimeout(()=>{for(const p in CFG)for(const x of['','_d'])new Image().src=PLDIR+h+'_'+p+x+'.webp';new Image().src=PLDIR+h+'_camp_s.webp';new Image().src=PLDIR+'ody_hot.webp';for(const p of['log','hammer'])new Image().src=PLDIR+h+'_'+p+'.webp';for(const p of['chest','heal','craft','odd','chart','gold'])new Image().src=PLDIR+h+'_w'+p+'.webp';for(const p of['wheel','anvil','dcup','knife','cup','coin','coinb','dice'])new Image().src=PLDIR+h+'_'+p+'.webp'},2500)}}catch(e){}return r};
 window.__plc={get V(){return V},get view(){return view},get busy(){return !!busy},get open(){return open},get cards(){return cards},get spots(){return spots},get dead(){return dead}};
 if(here())sync();
}catch(e){try{console.warn('places off',e)}catch(_){}}})();
