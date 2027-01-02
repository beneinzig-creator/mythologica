 /* ---- the Fates, the Armory, the Godsend ---- part of places.js (patch_places puts it in its place).
    The rules are in patch_events2 (evOpts, evThree, evStart, evBt, ftOdds, armOf); nothing here decides anything. Painted for Odysseus, Odin and Wukong (their Fates are in fates2.js); Thoth and Act III keep the plain screens.
    More in tooling/places/FATES-ARMORY-GODSEND.md */
 const EVN={fates:1,armory:1,godsend:1},EVH={ody:1,odin:1,wukong:1},evn=()=>!!(EVN[place]||E3K[place]);
 const it_=(id,s)=>img('*it_'+id,{lit:1,cx:.5,ar:IAR[id],...s});
 // height against width of each object, and how wide it lies in the painting
 const IAR={arsand:.994,arshld:1.281,arplat:1.212,arspr:.282,arblad:.2052,arveno:.4569,dvbolt:.3952,dvamb:.7143,dvins:1,dvfury:1.1859,dvwave:1.0223,dvhorn:.6667,
  narsand:1.0434,narshld:1.012,narplat:1.0671,narspr:0.3399,narblad:0.2628,narveno:0.2505,ndvbolt:0.4069,ndvamb:1.002,ndvins:1.1667,ndvfury:1.0264,ndvwave:1.151,ndvhorn:0.7917,warsand:1.0123,warshld:1.4246,warplat:1.0099,warspr:0.5221,warblad:0.2174,warveno:0.5516,wdvbolt:0.3655,wdvamb:1.5924,wdvins:0.8483,wdvfury:1.0474,wdvwave:1.0588,wdvhorn:1.5494},IW_={arsand:330,arshld:330,arplat:330,arspr:520,arblad:540,arveno:470,dvbolt:470,dvamb:330,dvins:270,dvfury:290,dvwave:330,dvhorn:430,
  narsand:300,narshld:320,narplat:330,narspr:520,narblad:560,narveno:480,ndvbolt:430,ndvamb:230,ndvins:270,ndvfury:320,ndvwave:300,ndvhorn:330,warsand:310,warshld:255,warplat:340,warspr:520,warblad:560,warveno:430,wdvbolt:430,wdvamb:190,wdvins:330,wdvfury:290,wdvwave:310,wdvhorn:200};
 const fx2=id=>D[id][6].replace(/^The army member wearing it gets /,'').replace(/ Leaves your deck for good when played\.$/,'');
 const HID='<i class="n3" style="position:absolute;left:50%;top:100vh"></i>',eStat=()=>place=='fates'?`<i class="n1"><em>${ftOdds()}</em>% to go first</i>${HID}`:`<i class="n3"><em>${G.p.recs.length}</em> cards</i>`;
 let eV='',eI=-1,dstE=0;
 function evnSet(){const t=evInfo(place)[0];C.ttl=t;eV='';eI=-1;dst=[];dT=T;if(ev3())return set3();if(place=='fates')return ftx()?fatSet2():fatSet();const u=used(),L=evThree(nd());C.gap=C.X[1]-C.X[0];
  C.spots=L.map((id,i)=>({id:'w'+i,evn:1,wi:i,X:C.X[i],Y:C.LY,t:D[id][0],hit:[[C.X[i],C.FY-130,C.gap*.40,250]],lamp:[C.X[i],C.FY-90,.42]}));
  if(!u.t)L.forEach((id,i)=>{const w=IW_[id];obj['w'+i]=it_(id,{P:V.world(C.X[i],C.FY),w,cy:.96,r:0,lit:0,o:1})});
  if(place=='armory'){obj.ham=img('hammer',{w:560,cx:.955,cy:.64,r:0,m:0});hamRest();if(!u.t)V.fire=null;else V.om.dark=1}
  else herSet()}
 const hamDim=()=>{const h=obj.ham;if(h)h.e.style.filter=`brightness(${(.86*Math.max(.06,1-E.io(cl(V.om.dark/.52)),.40*E.io(cl((V.om.dark-.46)/.54)))*(1-V.cam.dim)).toFixed(3)}) blur(${V.cam.b.toFixed(1)}px) drop-shadow(5px 9px 7px #000c)`};
 const evnState=s=>{if(ev3())return state3(s);const u=used();if(place=='fates'){const o=evOpts(nd()).find(x=>x[0]==s.id)||[];return {off:!!(u.t||o[4]),sub:u.t?'':`${o[2]&&o[2]!='Nothing'?`<u>${FSH[s.id][0]}</u>`:''}<q>${FSH[s.id][1]}</q>${o[4]?`<s>${o[4]}</s>`:''}`}}return {off:!!u.t,sub:`<q>${fx2(evThree(nd())[s.wi])}</q>`}};
 function evnUse(s){if(ev3())return use3(s);if(place=='fates')(ftx()?fatDo2:fatDo)(s.id).catch(fail);else evLift(s.wi).catch(fail)}
 const evnBack=()=>[back_(used().t?'This place closes behind you':'You can come back')];
 function evn_(){if(ev3())return ev3_();const u=used(),fr=fresh;fresh=0;stat();
  if(G.phase=='evt'&&G.evs){if(G.evs.k=='fp')return fatCards(fr);if(G.evs.k=='fs')return fatSnip();if(G.evs.k=='aw')return armWho(G.evs.i)}
  mode('rest');gather();cap.innerHTML='';V.set(camRest());paintSpots();mkey='';
  if(u.t){spots.forEach(s=>s.el.remove());spots=[];if(place=='godsend'){V.om.dark=1;if(fr)featherLies()}if(place=='armory'){for(const k in obj)if(k[0]=='w'&&obj[k].o>0)tw(obj[k],{o:0},.3,'in');V.om.dark=1}say(C.ttl,G.hubMsg||(place=='fates'&&ftx()?ftx().done:DONE[place]))}
  else{say(C.ttl,G.hubMsg||(place=='godsend'?'Choose one. It can be played only once, ever':''));evLay()}
  btns(evnBack())}
 const DONE={fates:'They spin on as if you were never there',armory:'The fire is out',godsend:'There is nobody here'};
 // every thing back in its place
 function evLay(){if(place=='fates'||her&&her.wait)return;/* nothing lies there before he has come */for(let i=0;i<3;i++){const o=obj['w'+i];if(!o)continue;o.lit=0;o.e.style.zIndex='';if(!o.P){const a=V.proj(V.world(C.X[i],C.FY)),y=o.y;cue('market.back','slide',{d:.30});tw(o,{x:a[0],q:1,k:a[2],r:0,o:1},.30,'io',0,k=>{const b=V.proj(V.world(C.X[i],C.FY));o.y=lerp(y,b[1],E.io(k))}).then(()=>{if(eI<0)o.P=V.world(C.X[i],C.FY)})}else if(o.o<1)tw(o,{o:1},.3,'io')}eI=-1}
 // one of the three taken up: the thing itself, and beside it the card it is
 async function evLift(i){const id=evThree(nd())[i],o=obj['w'+i],me=busy={},my=seq;eI=i;mode('ware');say(C.ttl,'');cap.innerHTML='';btns([]);cue('market.lift','slide',{d:.34,pan:pan(o.at[0])});const p=o.at;Object.assign(o,{P:null,x:p[0],y:p[1]-(o.up||0),k:p[2],up:0,lit:1});o.e.style.zIndex=5;V.set({...camRest(),z:.08,dim:.50,b:1.8,s:1.04});
  const S=Math.min(V.H*.50,V.W*.32),sw=Math.min(S*1.15,S/IAR[id]);const w=V.H*.60/1.404,k=add(mk(id),{x:p[0],y:p[1]-60,w:w*.3,o:0,ry:-70,z:8});
  tw(o,{x:V.W*.30,y:V.H*.50+sw*IAR[id]*.46,k:1,q:sw/o.w,r:0},.40,'out');await tw(k,{x:V.W*.63,y:V.H*.475,w,o:1,ry:0},.44,'out',.08);if(my!=seq||busy!==me)return;k.hot=1;k.up=1;k.no=true;k.fn=()=>{};busy=0;
  btns([[place=='armory'?'Choose who wears it':'Take it',()=>{snd('click');if(place=='armory')act('evst'+i);else godTake(i,k).catch(fail)},1],['Put it back',()=>{snd('click');evn_()}]])}

 // ================= the Fates =================
 // where the thread runs, in the painting: wool, the fingers of the first, both hands of the second, the fingers of the third. Between them it hangs (sag)
 const FSH={weave:['','+10% for the rest of the run'],tight:['','You go first in your next 3 fights'],sell:['-20% in your next 4 fights','Choose 1 of 3 Rare cards'],
  bow:['','In your next 4 fights, if you go first, you start with 1 extra mana'],hands:['',"If you go first, your opponent doesn't get the extra card for the rest of the journey"],spin:['','Whenever you go second, 1 more extra card for the rest of the run'],mana:['','Whenever you go second, start with 1 extra mana for the rest of the run'],
  slip:['You go second in your next 3 fights','Choose 1 of 3 Rare cards; it arrives upgraded'],snip:['-20% in your next 2 fights','Remove up to 2 cards from your deck']};
 // what the odds line says while the choice sinks in: the odds count to their new number, or the promise is spelled out
 const FBIG={tight:()=>'You go first in your next <em>3</em> fights',slip:()=>'You go second in your next <em>3</em> fights',hands:()=>'No extra card for your opponent',bow:()=>'Go first: <em>+1</em> mana for <em>4</em> fights',spin:()=>`Go second: <em>${2+ftPk('spin')}</em> extra cards`,mana:()=>`Go second: <em>+${1+ftPk('mana')}</em> mana`},FODD={weave:10,sell:-20,snip:-20};
 async function fatSay(k,a){if(FBIG[k]){$('.st').innerHTML=`<i class="n1">${FBIG[k]()}</i>`+HID;$('.st').classList.add('bigl','bigs');bump('n1');await wait(1500)}else{await luck(a,ftPl(FODD[k]),.8);await wait(k=='weave'?700:520)}}
 const FP=[[556,430],[722,536],[1353,562],[1851,562],[2700,560]],FSG=[10,58,7,84],FCUT=.70;let thr=null,tcv=null,FZ=[];
 function fatSet(){const o=evOpts(nd()),S=(q,X,h)=>{const e=o.find(x=>ftSeat(x[0])==q);return {id:e[0],seat:q,evn:1,t:e[1],X,Y:1130,hit:[h],lamp:[X,620,.42]}};C.gap=850;C.FY=1200;
  C.spots=[S('weave',620,[640,700,400,560]),S('tight',1602,[1602,700,470,560]),S('sell',2520,[2500,720,430,560])];
  const u=used(),th_=ftSeat(u.th);thr={sag:th_=='tight'?0:1,amp:0,ph:0,run:0,gold:th_=='weave'?1:0,hot:[0,0,0,0],cut:u.sold?1:0,fall:u.sold?1:0,back:u.sold?1:0,fl:0};FZ=FP.map((p,i)=>V.world(p[0],p[1])[2]);
  if(!tcv){tcv=document.createElement('canvas');tcv.className='thr'}V.layer.appendChild(tcv);
  const P=V.world(2444,905),z=V.world(2444,832)[2];for(const n of['shl','shr'])obj[n]=img('*ev_shear',{P:V.world(2444,935,z),w:68,ar:4.8278,cx:n=='shr'?.02:.98,cy:.985,r:0,fl:n=='shl',br:.92});obj.shl.r=-9;obj.shr.r=9;if(u.sold){obj.shl.r=1;obj.shr.r=-1}
  const f=document.createElement('div');f.className='po fst';V.layer.appendChild(f);f.style.backgroundImage=`url(${PLDIR}ody_fates.webp)`;obj.z_f={e:f,own:1,r:0,o:1}}
 // points of piece i of the thread on the screen
 function thPts(i,n){const [a,b]=[FP[i],FP[i+1]],L=[],s=FSG[i]*thr.sag;for(let j=0;j<=n;j++){const t=j/n,y=lerp(a[1],b[1],t)+4*s*t*(1-t)+thr.amp*Math.sin(PI*t*(i==2?1:2))*Math.cos(thr.ph+i)*(i==0?.3:1),p=V.proj(V.world(lerp(a[0],b[0],t),y,lerp(FZ[i],FZ[i+1],t)));L.push(p)}return L}
 // a loose end: hangs from (x,y), of length l, swung out by an angle that dies away
 function thLoose(x,y,z,l,sw,n){const L=[];for(let j=0;j<=n;j++){const t=j/n;L.push(V.proj(V.world(x+Math.sin(sw*(1-t*.3))*l*t+Math.sin(t*7+x)*5*t,y+Math.cos(sw*(1-t*.3))*l*t,z)))}return L}
 function thLine(x,L,h,g){if(L.length<2)return;const k=L[0][2],go=(w,c,d,o,oy)=>{x.lineWidth=w*k;x.strokeStyle=c;x.setLineDash(d||[]);x.lineDashOffset=o||0;x.beginPath();L.forEach((p,i)=>i?x.lineTo(p[0],p[1]+(oy||0)*k):x.moveTo(p[0],p[1]+(oy||0)*k));x.stroke()};
  go(7,'rgba(8,5,4,.5)',0,0,5);go(4.4,h>.02?`rgb(${150+80*h},${128+76*h},${96+50*h})`:'rgb(150,128,96)');go(2.4,`rgba(${184+60*h},${164+62*h},${128+58*h},.9)`,[9*k,6*k],-thr.run*k);go(1.6,'rgba(70,52,36,.75)',[4*k,10*k],-thr.run*k,1.2);
  if(g>0){const n=L.length-1,m=Math.max(1,Math.round(n*g));x.setLineDash([]);x.beginPath();for(let i=0;i<=m;i++){const p=L[i],w=Math.sin(i*1.55-thr.run*.05)*4.2*k;i?x.lineTo(p[0],p[1]+w):x.moveTo(p[0],p[1]+w)}x.lineWidth=4.6*k;x.strokeStyle='rgb(150,96,22)';x.stroke();x.lineWidth=2.3*k;x.strokeStyle='rgb(244,196,92)';x.stroke()}}
 function fatFrame(dt){if(!thr||!tcv)return;const w=Math.round(V.W),h=Math.round(V.H);if(tcv.width!=w||tcv.height!=h){tcv.width=w;tcv.height=h}const x=tcv.getContext('2d');x.clearRect(0,0,w,h);x.lineCap='round';x.lineJoin='round';const t=thr;if(!V.still){t.run+=dt*(t.sag>.5?26:7);t.ph+=dt*46;t.amp*=Math.exp(-dt*3.1)}
  for(let i=0;i<4;i++){const s=spots[i==1||i==0?0:i==2?1:2],v=s&&!s.off&&view=='rest'?s.v:0;t.hot[i]=Math.max(v*(i==0?.6:1),t.fl);if(i==3&&t.cut)continue;thLine(x,thPts(i,34),t.hot[i],cl(t.gold*4-i))}
  if(t.cut){const a=FP[3],b=FP[4];thLine(x,thLoose(a[0],a[1],FZ[3],250,lerp(1.15,.03,E.io(cl(t.back)))+.16*Math.sin(t.back*9)*(1-cl(t.back)),18),0,cl(t.gold*4-3));thLine(x,thLoose(b[0]-6,b[1]+4,FZ[4],330,-lerp(1.2,.02,E.io(cl(t.fall)))+.2*Math.sin(t.fall*8)*(1-cl(t.fall)),18),0,0)}
  else thLine(x,thLoose(FP[4][0]+3,FP[4][1]+6,FZ[4],175,.05,10),t.hot[3]*.6,cl(t.gold*4-3.4));
  // her fist lies over the grip of the shears: the same piece of the painting again
  const f=obj.z_f;if(f){const c=[2440,834],r=[86,48],p=V.proj(V.world(c[0],c[1])),k=p[2],s=f.e.style;s.width=r[0]*2*k+'px';s.height=r[1]*2*k+'px';s.backgroundSize=3072*k+'px '+1536*k+'px';s.backgroundPosition=`${-(c[0]-r[0])*k}px ${-(c[1]-r[1])*k}px`;s.transform=`translate(${p[0]-r[0]*k}px,${p[1]-r[1]*k}px)`;const dm=V.cam.dim,b=V.cam.b;s.filter=`brightness(${(1-dm).toFixed(3)}) blur(${b.toFixed(1)}px)`}
  tcv.style.filter=V.cam.dim>.02?`brightness(${(1-V.cam.dim).toFixed(2)}) blur(${(V.cam.b*.8).toFixed(1)}px)`:''}
 const fatCam=(X,o)=>V.set({...camRest(),z:.12,ox:(X-1536)*.45,oy:-40,s:1.14,...o});
 const luck=async(a,b,d)=>{if(a==b){bump('n1');return}$('.st').classList.add('bigl');wait(60).then(()=>bump('n1'));await count('.n1 em',a,b,d||.8)};
 async function fatDo(k){const o=evOpts(nd()).find(x=>x[0]==k);if(!o||o[4])return;const me=busy={},my=seq,ok=()=>my==seq&&busy===me,a=ftOdds(),u=used(),q_=ftSeat(k);spotsOff(1);btns([]);say(C.ttl,'');u.th=k;const L=V.L[1];
  if(q_=='tight'){fatCam(1602);await wait(420);if(!ok())return;cue('fates.pull','swing',{d:.28});tw(thr,{sag:0},.26,'in').then(()=>{if(!ok())return;thr.amp=30;thr.ph=0;cue('fates.ring','chime',{d:1.6});shake();tw(thr,{fl:1},.06,'out').then(()=>tw(thr,{fl:.12},1.5,'io'))});await wait(420);if(!ok())return;await fatSay(k,a)}
  else if(q_=='weave'){fatCam(900);await wait(380);if(!ok())return;cue('fates.weave','slide',{d:1.7});L.P=V.world(1100,560);L.r=.5;const q={v:0};tw(q,{v:1},.5,'io',0,()=>{L.c=[.30*q.v,.20*q.v,.06*q.v]});tw(V.cam,{},.01);wait(700).then(()=>ok()&&fatCam(2000));await tw(thr,{gold:1},1.7,'lin',0,()=>{const g=thr.gold*4,i=Math.min(3,g|0),f=g-i,A=FP[i],B=FP[i+1];L.P=V.world(lerp(A[0],B[0],f),560)});if(!ok())return;tw(q,{v:0},.7,'io',0,()=>{L.c=[.30*q.v,.20*q.v,.06*q.v]});cue('fates.woven','chime');await fatSay(k,a)}
  else{fatCam(2420,{z:.16,s:1.2});await wait(480);if(!ok())return;tw(obj.shl,{r:-15},.22,'out');await tw(obj.shr,{r:15},.22,'out');await wait(230);if(!ok())return;cue('fates.cut','hit',{d:.1});tw(obj.shl,{r:1},.09,'in');await tw(obj.shr,{r:-1},.09,'in');if(!ok())return;thr.cut=1;thr.amp=22;shake();tw(thr,{back:1},1.0,'lin');tw(thr,{fall:1},1.2,'lin');await wait(500);if(!ok())return;cue('fates.lost','hurt');await fatSay(k,a)}
  if(!ok())return;$('.st').classList.remove('bigl','bigs');spotsOff(0);busy=0;act('evs'+k)}
 // sold: three rare cards, out of the dark behind the shears
 function fatCards(q){if(eV=='fp'&&cards.some(k=>!k.gone))return;eV='fp';mode('pick');clear();cap.innerHTML='';btns([]);if(thr){thr.cut=1;if(thr.back<1&&q)thr.back=thr.fall=1}else if(fw)fw.sell=1;say('Choose one','');V.set({...camRest(),z:.08,dim:.52,b:1.8,s:1.04});const me=busy={},my=seq,L=ftOffer(nd()),at=row(3,.475,.56),a=V.proj(V.world(...(ftx()?ftx().org:[2444,640])));
  Promise.all(L.map((r,i)=>{const to=at(i),k=add(mk(r.id,r),{x:a[0],y:a[1],w:to.w*.22,ry:-150,rz:(i-1)*14,z:20+i});k.j=i;return tw(k,{x:to.x,w:to.w,ry:0,rz:0},.52,'out',i*.12,p=>{if(!k.go){k.go=1;cue('market.card','slide',{d:.45,i,pan:pan(to.x)})}k.y=lerp(a[1],to.y,E.out(p))-Math.sin(PI*p)*V.H*.05}).then(()=>{k.hot=1;k.up=1;k.el.tabIndex=0;k.el.setAttribute('role','button');k.fn=run_(async k=>{cards.filter(x=>x!=k&&!x.gone).forEach(x=>{x.gone=1;x.hot=0;tw(x,{x:a[0],y:a[1],w:x.w*.2,ry:150,o:.1},.36,'in').then(()=>drop(x))});await toDeck(k);busy=0;eV='';act('evp'+k.j)})})})).then(()=>{if(my==seq&&busy===me)busy=0})}

 // the ends to be snipped: up to two cards out of your deck, each cut through and dropped
 function fatSnip(){const S=G.evs;if(thr){thr.cut=1;thr.back=thr.fall=1}else if(fw)fw.sell=1;rows('fs',{t:'Choose up to 2 cards to remove',s:'',sel:S.sel,b:S.sel.length?[['Remove '+(S.sel.length>1?'them':'it'),()=>snipDo().catch(fail),1]]:[],no:r=>evBound(r)?'This card cannot be removed':0,pick:k=>{if(busy)return;snd('click');act('evc'+k.i)}})}
 async function snipDo(){const me=busy={},my=seq,ok=()=>my==seq&&busy===me,S=G.evs,L=cards.filter(k=>S.sel.includes(k.i)&&!k.gone);btns([]);say(C.ttl,'');cards.filter(k=>!L.includes(k)&&!k.gone).forEach((k,i)=>{k.gone=1;k.hot=0;tw(k,{...deckAt(),o:.2,rz:0},.30,'in',i*.006).then(()=>drop(k))});
  const at=row(L.length,.47,.54);await Promise.all(L.map((k,i)=>{k.gone=1;k.hot=0;k.z=20+i;return tw(k,{...at(i),rz:0,gl:0},.40,'io')}));if(!ok())return;await wait(260);
  await Promise.all(L.map(async(k,i)=>{await wait(i*170);if(!ok())return;cue('fates.cut','hit',{d:.1});shake();const y=k.y;await tw(k,{rz:i%2?13:-13,o:0},.55,'in',0,q=>{k.y=y+V.H*.55*q*q});drop(k)}));if(!ok())return;bump('n3');busy=0;mkey='';act('evk')}

 // ================= the Armory =================
 function armWho(i){const id=evThree(nd())[i];eI=i;for(let j=0;j<3;j++){const o=obj['w'+j];if(o&&!o.P)tw(o,{o:0},.25,'in')}
  rows('aw'+i,{t:'Who wears it?',s:fx2(id),b:[['Back',()=>{snd('click');mkey='';act('evb')}]],f:x=>isC(x.c),no:r=>armOf(r).includes(id)?'It already wears one':0,pick:k=>{if(busy)return;armFit(k,i,id).catch(fail)}})}
 // it is hammered onto the card, and stays there
 async function armFit(k,i,id){const me=busy={},my=seq,ok=()=>my==seq&&busy===me;btns([]);say(C.ttl,'');cards.forEach(c=>{c.hot=0;c.on=0});cue('forge.take','click');const d0=deckAt();cards.filter(c=>c!=k&&!c.gone).forEach((c,n)=>{c.gone=1;tw(c,{...d0,o:.2,rz:0},.30,'in',n*.006).then(()=>drop(c))});
  k.z=30;k.gone=1;const o=obj['w'+i],h=obj.ham,kk=()=>V.proj(V.world(...C.anv)),w=()=>470*kk()[2];V.set({...camRest(),z:.08,oy:240,s:1.10});
  await tw(k,{x:V.W/2,y:V.H*.36,w:V.H*.40/1.404,gl:0},.32,'io');if(!ok())return;let p=kk();await tw(k,{x:p[0],y:p[1],w:w(),rx:58,rz:-3},.30,'in');cue('forge.cool','thud');
  const iw=IW_[id]*.62,stick=()=>{const q=kk();k.x=q[0];k.y=q[1];k.w=w();if(o.on){o.x=q[0];o.y=q[1]+o.w*o.q*o.ar*.30;o.k=q[2]}};p=kk();Object.assign(o,{P:null,x:p[0],y:p[1]-V.H*.42,k:p[2],o:0,lit:1,up:0,q:iw*1.5/o.w,sy:1,cy:.55});V.layer.classList.add('up');o.e.style.zIndex=38;
  tw(o,{o:1},.16,'out',0,stick);await tw(o,{q:iw/o.w,y:p[1]+iw*o.ar*.30,sy:.62},.34,'in',0,()=>{const q=kk();k.x=q[0];k.y=q[1]});if(!ok())return;o.on=1;cue('forge.cool','thud');await wait(120);
  h.e.style.zIndex=40;for(const [up,d] of [[62,.26],[44,.17],[58,.20]]){if(!ok())return;cue('forge.raise',0,{d});await tw(h,{r:up,m:1},d,'out',0,stick);await tw(h,{r:-3},.10,'in',0,stick);cue('forge.strike','hit',{n:up>60?1:2});const q=kk();V.burst(q[0]-20,q[1],90,900);k.heat=Math.min(1,(k.heat||0)+.4);o.q*=.93;shake();tw(V.om,{face:1},.05,'out').then(()=>tw(V.om,{face:0},.5,'io'))}
  tw(h,{r:14,m:.5},.24,'out').then(()=>{h.e.style.zIndex='';V.layer.classList.remove('up');return tw(h,{r:0,m:0},.26,'in')});if(!ok())return;
  // the card with its new thing on it takes the place of the bare one while it still glows
  const r={...G.p.recs[k.i]};r.arm=armOf(r).concat(id).join();const n=add(mk(r.id,r),{x:k.x,y:k.y,w:k.w,rx:k.rx,rz:k.rz,heat:1,z:31,gone:1});tw(o,{o:0},.16,'in');drop(k);
  await tw(n,{x:V.W/2,y:V.H*.47,w:V.H*.62/1.404,rx:0,rz:0},.40,'out');cue('forge.quench','chime',{d:.45});await tw(n,{heat:0},.55,'io');await wait(950);if(!ok())return;
  // the others are carried off, the fire goes down, he turns away
  for(let j=0;j<3;j++){const q=obj['w'+j];if(q)q.o=0}tw(n,{...deckAt(),o:.3},.36,'in').then(()=>{drop(n);bump('n3')});V.set(camRest());cue('armory.dark','smoke',{d:1.3});await tw(V.om,{dark:1},1.3,'lin');if(!ok())return;busy=0;mkey='';eI=-1;act('evc'+k.i)}

 // ================= the Godsend =================
 /* who brings them. X, Y, h: where they stand and how tall; ar: height against width of the cut-out, cx: where the feet are; clip: the edge of the rock they stand behind; py: where dust flies;
    end: what is left lying there: picture, height against width, how wide, where */
 const HERS={ody:{X:1215,Y:1395,h:1060,py:985,end:['*ev_feather',.2886,250,1640,1075]},
  odin:{pic:'*ev_idun',X:1075,Y:1345,h:1000,cx:.46,ar:1.8333,py:1010,how:'gust',clip:[[240,1130],[335,1080],[560,1036],[700,1020],[1120,1006],[1680,998],[2235,990],[2610,1075]],end:['*ev_leaf',0.4846,190,1660,1085]},
  wukong:{pic:'*ev_guan',X:1235,Y:1118,h:960,cx:.5,ar:1.9638,py:1040,how:'cloud',clip:[[420,1108],[760,1075],[1000,1048],[1500,1060],[1900,1056],[2450,1048],[2750,1100]],end:['*ev_petal',0.1988,230,1650,1110]}};
 let her=null,hcl=null;const HX=()=>HERS[realm()]||HERS.ody;
 // the edge of the rock and the cloak he stands behind
 const HCL=[[930,1010],[1080,945],[1240,950],[1330,975],[1420,985],[1530,955],[1650,936],[1780,948],[1900,990],[2020,990]];
 function herSet(){const u=used(),HER=HX();if(HER.pic){her=u.t?null:{X:HER.X,Y:HER.Y,h:HER.h,is:'st',o:V.still?1:0,r:0,wl:0,wr:1};obj.a_st=img(HER.pic,{lit:1,ar:HER.ar,cx:HER.cx,cy:.995,r:0,o:0,x:0,y:0,k:1,w:10});for(let i=0;i<3;i++)if(obj['w'+i])obj['w'+i].o=her&&V.still?1:0;if(her&&!V.still)her.wait=1;if(HER.how=='gust'&&!LEAF){LEAF=new Image();LEAF.src=PLDIR+'ev_leaf.webp'}return}her=u.t?null:{X:HER.X,Y:HER.Y,h:HER.h,is:fresh_?'up':'st',o:0,r:0,cl:1};obj.a_st=img('*ev_herm',{lit:1,ar:1.9947,cx:.44,cy:.995,r:0,o:0,x:0,y:0,k:1,w:10});obj.a_up=img('*ev_hermup',{lit:1,ar:1.6021,cx:.55,cy:.995,r:0,o:0,x:0,y:0,k:1,w:10});for(let i=0;i<3;i++)if(obj['w'+i])obj['w'+i].o=u.t?0:1;if(her&&!V.still){her.wait=1;for(let i=0;i<3;i++)obj['w'+i].o=0}else if(her){her.is='st';her.o=1}}
 const fresh_=1;
 // he was not there, and then he is: down out of the evening in one step, and the gifts are on the cloak
 async function herCome(){const me=busy={},my=seq,ok=()=>my==seq&&busy===me,m=her,HER=HX();m.wait=0;spotsOff(1);if(HER.pic){await wait(420);if(!ok())return;await (HER.how=='gust'?gust(m,1):cloudy(m,1));if(!ok())return}else{Object.assign(m,{X:HER.X+520,Y:HER.Y-1500,is:'up',o:1,r:16});await wait(520);if(!ok())return;cue('god.come','swing',{d:.42});await tw(m,{X:HER.X,Y:HER.Y-40,r:0},.42,'in');if(!ok())return;m.is='st';m.sq=.90;tw(m,{sq:1},.26,'back');m.Y=HER.Y;cue('god.land','thud');shake();puffE(HER.X,985,360,22)}
  await wait(300);for(let i=0;i<3;i++){const o=obj['w'+i];if(!ok())return;const y=C.FY;cue('god.lay','slide',{i,d:.26});const s={v:0};o.up=90;o.o=1;o.lay=1;tw(s,{v:1},.26,'in',0,()=>{o.up=90*(1-s.v)}).then(()=>{o.lay=0});await wait(150)}await wait(240);if(!ok())return;spotsOff(0);busy=0;render()}
 /* Idunn: a gust of snow and old leaves goes through the orchard from the right, and where it has passed she stands; the next one takes her along */
 let LEAF=null;const gust=async(m,on)=>{cue(on?'god.come':'god.go','swing',{d:.8});const H=HX(),p=V.proj(V.world(m.X,m.Y,HZ())),hw=m.h/H.ar*p[2],x0=p[0]-hw*H.cx,top=p[1]-m.h*p[2];if(on){m.wl=1;m.wr=1;m.o=1}let c=0;
  const thr_=(x,n)=>{for(let i=0;i<n;i++){const y=top+Math.random()*(p[1]-top),k=p[2],far=Math.random();dst.push({im:LEAF,x:x+Math.random()*V.W*.12-V.W*.03,y,vx:-(900+Math.random()*900)*k,vy:(Math.random()-.6)*420*k,s:(34+far*46)*k,l:0,L:.7+Math.random()*.6,r:Math.random()*7,w:(Math.random()-.5)*16,g:260*k,dr:.7,a:1});if(i%3==0)dst.push({x:x+(Math.random()-.3)*60,y,vx:-(500+Math.random()*500)*k,vy:-60*k,s:(150+Math.random()*190)*k,l:0,L:.7+Math.random()*.5,r:Math.random()*7,w:1,g:20*k,a:.22+.22*Math.random(),c:'158,160,170'})}};
  await tw({v:0},{v:1},.72,'lin',0,q=>{const x=lerp(V.W*1.02,-V.W*.05,q),w=cl((x-x0)/hw);if(on)m.wl=w;else m.wr=w;thr_(x,8)});if(!on)m.o=0;else m.wl=0};
 /* Guanyin: down out of the evening on her cloud, and up again */
 const cloudy=async(m,on)=>{const H=HX(),y0=H.Y-1500;cue(on?'god.come':'god.go','swing',{d:.8});m.o=1;let c=0;const tr=()=>{if(c++%3)return;const p=V.proj(V.world(m.X,m.Y,HZ())),k=p[2];dst.push({x:p[0]+(Math.random()-.5)*m.h*.42*k,y:p[1]-30*k,vx:(Math.random()-.5)*160*k,vy:on?-20*k:60*k,s:(150+Math.random()*150)*k,l:0,L:.8+Math.random()*.6,r:Math.random()*7,w:.8,g:0,a:.28+.25*Math.random(),c:'120,108,98'})};if(on){m.Y=y0;await tw(m,{Y:H.Y},.92,'out',0,tr);cue('god.land','thud');puffE(m.X,H.py,330,16)}else{await tw(m,{Y:y0},.80,'in',0,tr);m.o=0}};
 // dust of the road
 const puffE=(X,Y,W,n)=>{if(V.still)return;for(let i=0;i<n;i++){const u=Math.random()*2-1,p=V.proj(V.world(X+u*W,Y)),k=p[2];dst.push({x:p[0],y:p[1]-Math.random()*20,vx:(u*300+(Math.random()-.5)*120)*k,vy:-(60+Math.random()*150)*k,s:(120+Math.random()*170)*k,l:0,L:.8+Math.random()*.7,r:Math.random()*7,w:(Math.random()-.5)*1.2,g:40*k,a:.35+.35*Math.random(),c:'120,92,62'})}};
 let blT=0;function godFrame(dt){dustPut(dt);const m=her;
  if(m){const p=V.proj(V.world(m.X,m.Y,HZ()));for(const [n,w,ar] of [['a_st',HX().pic?1/HX().ar:.5013,1.9947],['a_up',.66,1.6021]]){const o=obj[n];if(!o)continue;const on=(n=='a_st')==(m.is=='st');Object.assign(o,{x:p[0],y:p[1],k:p[2],w:m.h*w*(n=='a_st'?1/(m.sq||1):1),r:m.r,o:on?m.o:0,sy:n=='a_st'?(m.sq||1):1});o.e.style.filter=`brightness(${(.84*(1-V.cam.dim)*(1-.5*V.om.dark)).toFixed(3)}) blur(${V.cam.b.toFixed(1)}px)`;o.e.style.clipPath=on&&m.o?herClip(o):'';/* the edge of the gust is soft */const S_=HX().pic&&on&&m.o&&(m.wl>0||m.wr<1)?m.wl>0?`linear-gradient(90deg,#0000 ${(m.wl*130-26).toFixed(1)}%,#000 ${(m.wl*130).toFixed(1)}%)`:`linear-gradient(90deg,#000 ${(m.wr*130-30).toFixed(1)}%,#0000 ${(m.wr*130-4).toFixed(1)}%)`:'';if(o.msk!=S_){o.msk=S_;o.e.style.webkitMaskImage=o.e.style.maskImage=S_}}}
  // the bolt never quite lies still, and something still burns in the helmet
  if(view=='rest'&&!V.still&&!used().t){blT-=dt;const L=evThree(nd());L.forEach((id,i)=>{const o=obj['w'+i];if(!o||!o.P||!o.o||o.lay)return;const p=V.proj(o.P);if(id=='dvbolt'||id=='wdvbolt'){if(blT<0){blT=.5+Math.random()*1.5;const e=Math.random()<.5?-1:1,w=o.w*p[2]*.46;V.burst(p[0]+e*w,p[1]-o.w*o.ar*p[2]*.5,7,260,e<0?PI:0);o.fk=1;cue('god.spark',0,{pan:pan(p[0])})}o.fk=Math.max(0,(o.fk||0)-dt*5);o.br=.88+.7*(o.fk||0)}else if(evBase(id)=='dvfury'&&Math.random()<dt*7)V.spark(p[0]+(Math.random()-.5)*o.w*p[2]*.4,p[1]-o.w*o.ar*p[2]*.45,(Math.random()-.5)*30,-60-Math.random()*70,.9+Math.random()*.8,-30,1.2)})}
  const f=obj.y_ft;if(f&&f.fall!=null){const t=f.fall,p=V.proj(V.world(HX().end[3],HX().end[4]));f.x=p[0]+Math.sin(t*7.5)*V.W*.075*(1-t);f.y=lerp(V.H*.08,p[1],t);f.k=p[2];f.r=Math.cos(t*7.5)*26*(1-t)+8;f.sy=lerp(.5+.5*Math.abs(Math.cos(t*7.5)),.55,t)}}
 const HZ=()=>V.world(1500,900)[2];
 const herClip=o=>{const w=o.w*o.k*o.q,x0=o.x-w*o.cx,y0=o.y-w*o.ar*o.cy,H_=HX(),L=(H_.clip||HCL).map(([X,Y])=>{const p=V.proj(V.world(X,Y+18));return [p[0]-x0,p[1]-y0]}),e=L.length-1,big=9999;return `polygon(${[[-big,-big],[big,-big],[big,L[e][1]],...L.slice().reverse(),[-big,L[0][1]]].map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join()})`};
 function featherLies(){const E_=HX().end;obj.y_ft=img(E_[0],{x:0,y:0,k:1,w:E_[2],cx:.5,cy:.5,ar:E_[1],r:8,o:1,fall:1})}
 // it comes to you in one dull flare of gold; when you look up he is off
 async function godTake(i,k){const me=busy={},my=seq,ok=()=>my==seq&&busy===me,o=obj['w'+i],m=her;btns([]);k.hot=0;cue('god.take','chime',{d:.8});V.fd.X[0]=.5;V.fd.X[1]=.5;tw(V.fd.X,{3:.55},.24,'out').then(()=>tw(V.fd.X,{3:0},.9,'io'));
  tw(k,{gl:1},.22,'out');await tw(o,{x:k.x,y:k.y+o.w*o.q*o.ar*.2,q:o.q*.45,o:0},.34,'in');if(!ok())return;V.burst(k.x,k.y,60,520,0);tw(k,{gl:.35},.4,'io');await toDeck(k);if(!ok())return;
  V.set(camRest());for(let j=0;j<3;j++){const q=obj['w'+j];if(j!=i&&q)tw(q,{o:0,up:60},.26,'in',.05*j)}await wait(330);if(!ok())return;
  const HER=HX();if(HER.pic){await (HER.how=='gust'?gust(m,0):cloudy(m,0));if(!ok())return}else{tw(m,{sq:.88},.16,'out');await wait(170);if(!ok())return;m.is='up';m.sq=1;cue('god.go','swing',{d:.5});puffE(HER.X,1010,380,26);shake();tw(m,{X:HER.X-420,r:-14,h:HER.h*.8},.52,'in');await tw(m,{Y:HER.Y-1750},.52,'in');m.o=0;if(!ok())return}
  featherLies();obj.y_ft.fall=0;tw(V.om,{dark:1},1.8,'io');cue('god.feather',0,{d:1.7});await tw(obj.y_ft,{fall:1},1.7,'lin');if(!ok())return;busy=0;eI=-1;act('evst'+i)}

 function evnFrame(dt){root.classList.toggle('bz',!!busy);if(ev3())frame3(dt);else if(place=='fates')(ftx()?fatFrame2:fatFrame)(dt);else if(place=='armory')hamDim();else if(place=='godsend'){godFrame(dt);if(her&&her.wait&&view=='rest'&&!busy&&ui.classList.contains('on'))herCome().catch(fail)}}
 const evnOut=()=>{out3();root.classList.remove('bz');thr=null;fw=null;her=null;dst=[];if(tcv)tcv.remove();if(V)V.layer.classList.remove('up')};
