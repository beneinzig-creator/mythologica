 /* ---- the Prisoner ---- part of places.js (patch_places puts it in its place).
    The rules are in patch_events (CAPT, capFree); used().out says what he did, nothing here decides or guesses it. More in tooling/places/PRISONER.md */
 // who can be painted yet; the others keep the plain screen
 const CAPH={ody:1,odin:1,wukong:1};
 // his poses, each one its own painting: width against his height, height against width, where his head is, where his soles are
 // st stands; w1 w2 a step with the one leg and the other; g1 g2 holds out his hand; b1 b2 b3 draws back, springs, lunges; u1 u2 gets up
 const CPO={ody:{st:[0.3757,2.6906,0.497,0.9947],w1:[0.4,2.527,0.4948,0.9947],g1:[0.3892,2.5972,0.4951,0.9947],g2:[0.3703,2.7299,0.4812,0.9947],w2:[0.3973,2.5436,0.511,0.9947],b1:[0.516,1.6351,0.4809,0.9945],b2:[0.5718,1.4878,0.4031,0.9945],b3:[0.6624,1.3088,0.4496,0.9946]},odin:{st:[0.3704,2.7308,0.5162,0.9944],w1:[0.4103,2.4653,0.539,0.9944],g1:[0.3761,2.6894,0.5174,0.9944],g2:[0.3846,2.637,0.493,0.9944],w2:[0.4076,2.48,0.4838,0.9946],b1:[0.4953,1.6934,0.4955,0.9944],b2:[0.5817,1.4458,0.5559,0.9944],b3:[0.6588,1.2943,0.4575,0.9945]},wukong:{st:[0.3798,2.6619,0.4992,0.9946],w1:[0.4153,2.4408,0.5219,0.9946],g1:[0.3852,2.617,0.4907,0.9946],g2:[0.3716,2.7059,0.4958,0.9946],w2:[0.4207,2.4088,0.4714,0.9948],b1:[0.5146,1.621,0.4973,0.9944],b2:[0.6156,1.3702,0.5428,0.9944],b3:[0.6415,1.315,0.5614,0.9944],u1:[0.4866,1.5755,0.4514,0.994],u2:[0.5577,1.5514,0.466,0.9947]}};
 // in: where he gets up, thr: where he stops and looks at you (x, soles, height); hit: what is clicked; br: how much light there is; dust: its colour
 const CPR={ody:{door:[905,1165,268,1345,98],lock:[2098,742,150],fall:[2262,1392],in:[1476,1278,880],thr:[1480,1372,1040],br:.80,hit:[[1480,830,640,600],[2098,880,190,240]],lamp:[2038,860,.55],dust:'74,60,46',lab:1386},
  odin:{in:[1560,1412,1140],thr:[1560,1486,1215],br:.94,hit:[[1560,760,520,680]],lamp:[1560,800,.6],dust:'138,146,170',lab:1440,rope:[[1553,446,770],[1553,649,740],[1553,974,812]]},
  wukong:{in:[1590,1322,1040],thr:[1590,1400,1090],br:.92,hit:[[1600,800,900,560]],lamp:[1600,760,.7],dust:'84,70,52',lab:1400,rock:[1605,1150,1830],ly:[1592,1348,1300],seal:[1622,340,152]}};
 const cin=()=>place=='captive';
 let cz=0,cdr=0,cman=null;
 function capSet(){const r=realm(),c=CPR[r],t=!!used().t||!!used().out;C.X=C.X||[];C.ttl=evInfo('captive')[0];cz=V.world(r=='ody'?c.door[0]:c.in[0],r=='ody'?900:c.in[1])[2];if(!t||G.phase=='evt')C.pre=Object.keys(CPO[r]).map(n=>{const i=new Image();i.src=PLDIR+r+'_cap_'+n+'.webp';return i});cman=null;cdr=t&&c.door?c.door[4]:0;V.om.mist=t?1:0;V.om.face=0;dst=[];
  if(r=='ody'){const d=img('capdoor',{door:1});d.e.className='po cdoor';d.e.style.filter=`brightness(${c.br})`;obj.a_door=d;
   obj.b_lock=img(t?'caplockb':'caplock',t?{X:c.fall[0],Y:c.fall[1],w:c.lock[2]*1.25,cx:.5,cy:.8,ar:1.2136,r:-64,br:c.br}:{X:c.lock[0],Y:c.lock[1],w:c.lock[2],cx:.5,cy:.04,ar:1.7439,r:0,br:c.br})}
  else if(r=='odin'){if(!t){capMan();Object.assign(cman,{X:c.in[0],Y:c.in[1],h:c.in[2],br:c.br,o:1,sh:.5})}
   [.3754,.4085,.1069].forEach((ar,i)=>{const p=c.rope[i];obj['r_'+i]=img('cap_rope'+i,{X:p[0],Y:p[1],w:p[2],cx:.5,cy:0,ar,r:0,sy:1,br:c.br*.92,z:8});if(t)Object.assign(obj['r_'+i],ropeLies(i))})}
  else if(!t){const [k,l,s]=[c.rock,c.ly,c.seal];obj.k_rock=img('cap_rock',{X:k[0],Y:k[1]-k[2]*.23,w:k[2],cx:.5,cy:.573,ar:.5387,r:0,br:.86,z:1});obj.k_ly=img('cap_ly',{X:l[0],Y:l[1],w:l[2],cx:.5,cy:.98,ar:.4351,r:0,br:.92,z:3});obj.k_seal=img('cap_seal',{X:s[0],Y:s[1],w:s[2],cx:.5,cy:.03,ar:3.2051,r:0,sy:1,br:.90,z:2})}
  C.spots=[{id:'free',cap:1,t:'Set him free',X:c.thr[0],Y:c.lab,hit:c.hit,lamp:c.lamp}]}
 const capState=()=>({off:!!used().t||!!used().out,sub:''});
 // the door turns on its hinge: its free edge comes towards us and grows
 function doorPut(o){const [XH,W,T_,B]=CPR[realm()].door,a=cdr*PI/180,p=(e,y)=>{const s=7000/(7000-e*W*Math.sin(a)),x=XH+e*W*Math.cos(a);return V.proj(V.world(1536+(x-1536)*s,760+(y-760)*s,cz))},m=S2Q([p(0,T_),p(1,T_),p(1,B),p(0,B)]),w=1000,h=965;o.e.style.width=w+'px';o.e.style.height=h+'px';o.e.style.opacity=1;
  o.e.style.transform=`matrix3d(${[m[0]/w,m[3]/w,0,m[6]/w,m[1]/h,m[4]/h,0,m[7]/h,0,0,1,0,m[2],m[5],0,1].map(v=>v.toFixed(8)).join()})`}
 const capAt=(X,Y)=>V.proj(V.world(X,Y,cz));
 // ---- dust and snow that is thrown up: soft clouds that spread, slow down and settle ----
 let dst=[],dcv=null,dtx={},dT=0;
 const puffTex=c=>dtx[c]||(dtx[c]=(()=>{const k=document.createElement('canvas');k.width=k.height=160;const x=k.getContext('2d');for(let i=0;i<34;i++){const a=Math.random()*7,d=Math.sqrt(Math.random())*48,X=80+Math.cos(a)*d,Y=80+Math.sin(a)*d*.8,r=14+Math.random()*20,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(${c},.20)`);g.addColorStop(1,`rgba(${c},0)`);x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)}return k})());
 // n clouds from a line of the painting (X, Y, half width W); vx, vy: how they are thrown; s: how big; l: how long
 const puff=(X,Y,W,n,o)=>{if(V.still)return;const c=CPR[realm()].dust;for(let i=0;i<n;i++){const q=o||{},u=Math.random()*2-1,p=capAt(X+u*W,Y-Math.random()*(q.H||30)),k=p[2];dst.push({x:p[0],y:p[1],vx:((q.vx||0)+u*(q.sp==null?260:q.sp)+(Math.random()-.5)*120)*k,vy:((q.vy==null?-150:q.vy)*(.5+Math.random()))*k,s:(q.s||150)*(.5+Math.random()*1.1)*k,l:0,L:(q.l||.9)*(.7+Math.random()*.6),r:Math.random()*7,w:(Math.random()-.5)*1.2,g:(q.g||60)*k,a:(q.a||.75)*(.45+.55*Math.random()),c})}};
 function dustPut(dt){if(!dst.length){if(dcv&&dcv.dirty){dcv.getContext('2d').clearRect(0,0,dcv.width,dcv.height);dcv.dirty=0}return}if(!dcv){dcv=document.createElement('canvas');dcv.className='dst'}if(dcv.parentNode!=V.layer)V.layer.appendChild(dcv);const w=Math.round(V.W),h=Math.round(V.H);if(dcv.width!=w||dcv.height!=h){dcv.width=w;dcv.height=h}
  const x=dcv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);dcv.dirty=1;dst=dst.filter(p=>{p.l+=dt;if(p.l>=p.L)return false;const e=Math.exp(-dt*(p.dr==null?2.6:p.dr));p.vx*=e;p.vy=p.vy*e+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.r+=p.w*dt;const q=p.l/p.L,s=p.s*(.55+1.5*Math.sqrt(q)),c=Math.cos(p.r),z=Math.sin(p.r);x.globalAlpha=p.a*Math.min(1,q*9)*Math.pow(1-q,1.3);if(p.im){/* a leaf, a chip: keeps its size and turns over as it goes */const b=Math.cos(p.r*1.7+p.a*9),t=p.s,hh=t*(p.im.height/p.im.width||1);x.globalAlpha=p.a*Math.min(1,q*12,(1-q)*5);x.setTransform(c,z,-z*b,c*b,p.x,p.y);x.drawImage(p.im,-t/2,-hh/2,t,hh);return true}x.setTransform(c,z,-z,c,p.x,p.y);x.drawImage(puffTex(p.c),-s/2,-s/2,s,s);return true})}
 function capFrame(){const dt=cl(T-dT,0,.05);dT=T;dustPut(dt);for(const n in obj){const o=obj[n];if(o.door)continue;if(o.X!=null){const p=capAt(o.X,o.Y);o.x=p[0];o.y=p[1];o.k=p[2]}if(o.z!=null&&o.z!=o.zz)o.e.style.zIndex=o.zz=o.z}
  const m=cman;if(!m)return;const p=capAt(m.X,m.Y),A=CPO[realm()];
  for(const n in A){const o=obj['m_'+n],a=A[n];if(!o)continue;Object.assign(o,{x:p[0]+m.sw*m.h*p[2],y:p[1]-m.up*m.h*p[2],k:p[2],w:m.h*a[0],r:m.r,br:m.br,o:n==m.is?m.o:0,z:n==m.is?5:4})}
  const s=obj.l_sh;if(s)Object.assign(s,{x:p[0],y:p[1],k:p[2],w:m.h*.50,o:m.o*.75*m.sh,z:2})}
 // from one pose into the next at once: two paintings of him are never seen together, or he has three arms (Ben, Dec 29)
 const pose=n=>{if(cman)cman.is=n};
 function capMan(){const s=document.createElement('div');s.className='po csh';V.layer.appendChild(s);obj.l_sh={e:s,r:0,o:0,q:1,x:0,y:0,k:1,w:10,cx:.5,cy:.5,ar:.2,lit:1};const A=CPO[realm()];
  for(const n in A){const o=obj['m_'+n]=img('cap_'+n,{x:0,y:0,k:1,w:10,cx:A[n][2],cy:A[n][3],ar:A[n][1],o:0,lit:1});/* ready before its turn comes, so he never blinks out */o.e.decoding='sync';o.e.decode().catch(()=>{})}const c=CPR[realm()];cman={X:c.in[0],Y:c.in[1],h:c.in[2],sw:0,up:0,r:0,br:.05,o:0,sh:0,is:'st'}}
 const capGone=()=>{cman=null;for(const n in obj)if(n[0]=='m'&&n[1]=='_'||n=='l_sh'){obj[n].e.remove();delete obj[n]}};
 function cap_(){const u=used();if(G.phase=='evt')return capAsk();const t=!!u.t;if(cman&&t)capEnd();spots.forEach(s=>{s.el.style.display=t?'none':''});mode('rest');gather();cap.innerHTML='';V.set({...camRest(),...(t?{z:.03}:{})});say(C.ttl,G.hubMsg||(t?'There is nobody here':evInfo('captive')[1]));btns([back_(t?'This place closes behind you':'You can come back')])}
 // ---- what he holds out waits for your answer ----
 // a thing lies in his palm (PALM: from his feet, against his height), as big as it is beside him, and the camera comes close to see it
 const PALM={ody:[-.069,.505],odin:[-.063,.541],wukong:[-.063,.497]},capThing=k=>k=='bone'?{n:'*pr_bone',ar:1,w:.074,cy:.62}:{n:'*../table/idol_'+realm(),ar:1.65,w:.072,cy:.93};
 const palmAt=()=>{const m=cman,q=PALM[realm()];return {X:m.X+q[0]*m.h,Y:m.Y-q[1]*m.h}},palmCam=()=>{const q=palmAt();return {...camRest(),z:.10,ox:(q.X-1536)*.8,oy:-150,s:1.42}};
 const capGive=(k,o)=>{const t=capThing(k);return obj.gift=img(t.n,{...palmAt(),k:1,w:cman.h*t.w,ar:t.ar,cx:.5,cy:t.cy,br:k=='bone'?cman.br*.74:cman.br,z:30,o})};
 // back from a reload he stands there again, his hand held out
 const capBack=()=>{capMan();const c=CPR[realm()];Object.assign(cman,{X:1500,Y:1690,h:1440,br:Math.min(.92,c.br+.08),o:1,sh:1,is:'g2'});capFrame()};
 const giftAt=()=>({x:V.W/2,y:V.H*(used().out.k=='card'?.44:.56)}),capEnd=()=>{capGone();for(const n in obj)if(/^k_/.test(n))obj[n].o=0;if(obj.gift){obj.gift.e.remove();delete obj.gift}tw(V.om,{face:0,dark:0},.5,'io')};
 function capAsk(){const o=used().out,S=G.evs,[ttl,sub,go]=CAPS[o.k];spots.forEach(s=>{s.el.style.display='none'});
  if(o.k=='trim'){rows('cap',{t:ttl,s:sub,sel:S.sel,no:r=>evBound(r)?'This curse stays with you':0,pick:k=>{snd('click');act('evc'+k.i)},b:[[S.sel.length?'Remove '+S.sel.length:'Keep them all',run_(capVanish),1]]});return}
  mode('gift');if(!cman)capBack();V.set(o.k=='card'?{...camRest(),z:.10,oy:-10,s:1.10,dim:.10}:palmCam());say(ttl,sub);const p=giftAt();
  if(o.k=='card'){if(!cards.some(k=>!k.gone)){const k=add(mk(o.id),{...p,w:V.H*.56/1.404,z:30});capHold(k)}}
  else if(!obj.gift)capGive(o.k,1)
  btns([[go,run_(()=>capTake(1)),1],...(o.k=='card'?[['Leave it',run_(()=>capTake(0))]]:[])])}
 // the card he holds out can be pointed at and read
 const capHold=k=>{k.hot=1;k.up=1;k.no=true;k.fn=()=>{}};
 async function capTake(yes){const o=used().out,my=seq,k=cards.find(k=>!k.gone),g=obj.gift,q=deckAt();cap.innerHTML='';say(C.ttl,'');if(cman){pose('g1');wait(120).then(()=>{if(my==seq&&cman)capPass(yes?1:-1)})}
  if(k){k.hot=0;if(yes)await toDeck(k);else{k.gone=1;const h=cman?capAt(cman.X-cman.h*.083,cman.Y-cman.h*.51):[V.W/2,V.H*1.2];await tw(k,{x:h[0],y:h[1],w:k.w*.16,ry:-150,rz:-14,o:.1},.40,'in');drop(k)}}
  else if(g){cue('cap.keep','chime');Object.assign(g,{w:g.w*g.k,k:1,X:null});V.set({...camRest(),z:.10,oy:-10,s:1.10});await tw(g,{w:g.w*1.10,y:g.y-V.H*.03},.16,'out');await tw(g,{x:q.x,y:q.y,w:q.w*1.4,o:.15},.42,'in')}
  await wait(cman?620:120);if(my!=seq)return;busy=0;act(yes?'evp1':'evp0')}
 // cards he makes disappear: one after the other they turn over, and there is nothing on the other side
 async function capVanish(){const my=seq,S=G.evs.sel,L=cards.filter(k=>S.includes(k.i)&&!k.gone),q=deckAt();btns([]);say(C.ttl,'');cards.filter(k=>!S.includes(k.i)&&!k.gone).forEach((k,i)=>{k.hot=0;k.gone=1;tw(k,{...q,o:.2,rz:0},.30,'in',i*.006).then(()=>drop(k))});
  if(L.length){const at=row(L.length,.46,.48);L.forEach((k,i)=>{k.gone=1;k.hot=0;k.z=30+i});await Promise.all(L.map((k,i)=>tw(k,{...at(i),rz:0,gl:.3},.38,'io')));await wait(260);for(const k of L){if(my!=seq)return;cue('cap.vanish','smoke',{d:.3});await tw(k,{ry:90,w:k.w*.92},.17,'in');V.burst(k.x,k.y,70,520,0);drop(k);await wait(110)}bump('n3');const e=$('.n3 em');if(e)e.textContent=G.p.recs.length-L.length;await wait(380)}
  if(my!=seq)return;mkey='';busy=0;act('evk')}
 // he walks: n steps, one leg after the other, his weight goes over the leg he stands on; he ends standing unless told otherwise
 const steps=(to,n,d,e,end)=>{const m=cman;let last=-1;cue('cap.step','click',{d,n});return tw(m,to,d,e||'io',0,q=>{const x=Math.min(n-1e-4,q*n),i=x|0,f=x-i;if(q<1&&f<.70){if(i!=last){last=i;pose(i%2?'w2':'w1');if(i)puff(m.X,m.Y,60,2,{s:70,vy:-40,sp:80,l:.6,a:.4})}}else if(q<1||!end)pose('st');const g=Math.sin(PI*f);m.up=.010*g;m.sw=(i%2?1:-1)*.012*g;m.r=(i%2?1:-1)*.5*g})};
 // ---- three ways to be set free ----
 const ropeLies=i=>({Y:1392+i*22,X:1553+[-70,60,-10][i],w:[600,560,640][i],sy:[.30,.20,.42][i],r:[-5,6,-2][i],cy:.5,z:i+6});
 const CFREE={
  // the lock: two blows, and at the third it gives; the door; he gets up in the dark at the back
  async ody(ok,c){const L=obj.b_lock,at=()=>capAt(c.lock[0],c.lock[1]+130);
   for(let i=0;i<3;i++){if(!ok())return;const q=at();cue('cap.hit','anvil',{d:0,n:i});V.burst(q[0],q[1],V.still?0:8+i*9,260+i*120);tw(L,{r:i%2?-13:15},.05,'out').then(()=>i<2&&tw(L,{r:0},.22,'io'));await wait(i<2?290:40)}
   if(!ok())return;shake();L.e.src=PLDIR+realm()+'_caplockb.webp';Object.assign(L,{ar:1.2136,w:c.lock[2]*1.25,cy:.30});tw(L,{X:c.fall[0]},.46,'lin');tw(L,{r:-64},.46,'in');tw(L,{cy:.8},.46,'io');tw(L,{Y:c.fall[1]},.46,'in').then(()=>{cue('cap.lockfall','thud');puff(c.fall[0],c.fall[1],70,5,{s:90,vy:-50,l:.6})});await wait(330);if(!ok())return;
   cue('cap.door','swing',{d:.95});V.set({...camRest(),z:.06,oy:24,s:1.05});const D_={a:0};await tw(D_,{a:1},.95,'lin',0,(_,q)=>{const x=q.a;cdr=c.door[4]*(.10*sm(0,.22,x)+.90*sm(.20,.82,x)+.035*Math.sin(cl((x-.80)/.20)*PI))});if(!ok())return;
   cue('cap.rise','slide',{d:.9});await tw(V.om,{face:1},.42,'io');if(!ok())return;V.om.mist=1;capMan();const m=cman;m.h*=.80;m.o=1;tw(V.om,{face:.30},.80,'io');tw(m,{sh:1},.8,'io');tw(m,{h:c.in[2],br:.34},.46,'out');await wait(420)},
  // the knots: three cuts, from the top down; each length of rope goes slack, slides off him and lies in the snow
  async odin(ok,c){const m=cman;for(let i=0;i<3;i++){if(!ok())return;const o=obj['r_'+i];cue('cap.cut','slide',{d:.2,n:i});await tw(o,{r:i%2?-2.5:2.5,w:o.w*.985},.07,'out');tw(m,{r:i%2?.7:-.7},.10,'out').then(()=>tw(m,{r:0},.3,'io'));if(!ok())return;
    const e=ropeLies(i),y0=o.Y,d=.50-.06*i;o.z=e.z;tw(o,{X:e.X,w:e.w,sy:e.sy,cy:.5},d,'io');tw(o,{r:e.r},d,'in');tw(o,{Y:e.Y},d,'in').then(()=>{cue('cap.ropefall','thud',{n:i});puff(e.X,e.Y,250,9,{s:130,vy:-70,sp:120,l:.8})});await wait(i<2?430:380)}
   if(!ok())return;puff(c.in[0],250,980,46,{H:260,s:120,vy:150,sp:20,g:620,l:1.15,a:.7});await wait(480);tw(m,{sh:1},.3,'io');for(let i=0;i<3;i++)obj['r_'+i].z=1},
  // the seal comes off, and then the stone moves
  async wukong(ok,c){const s=obj.k_seal,k=obj.k_rock,p=c.rock;cue('cap.seal','slide',{d:.55});await tw(s,{sy:.90,r:-4},.12,'out');if(!ok())return;tw(s,{X:s.X+900,r:84},.75,'in');tw(s,{sy:.55,w:s.w*.8},.6,'io');tw(s,{Y:s.Y-420},.75,'io');tw(s,{o:0},.18,'in',.57);await wait(560);if(!ok())return;
   cue('cap.stone','thud',{d:1.5});for(let i=0;i<3;i++){if(!ok())return;shake();puff(p[0],p[1],760,7+i*4,{s:120+i*30,vy:-60,l:.7});tw(k,{r:i%2?-.6:.9},.06,'out').then(()=>tw(k,{r:0},.12,'io'));await wait(210)}
   if(!ok())return;const y0=k.Y,x0=k.X,o={v:0};let sh_=0;V.set({...camRest(),z:.03,oy:10});puff(p[0]-450,p[1],340,16,{H:120,s:210,vy:-90,l:1.1});
   // it tips over its right edge and rolls away: its middle always stands as high above the ground as a stone of this shape has to
   const A_=p[2]*.478,B_=p[2]*.231,H_=a=>Math.hypot(A_*Math.sin(a),B_*Math.cos(a));let a0=0,X_=x0;
   tw(o,{v:1},1.45,'lin',0,q=>{const a=(.10*q+.90*Math.pow(q,2.3))*PI*1.32;for(let i=1;i<=4;i++)X_+=H_(lerp(a0,a,(i-.5)/4))*(a-a0)/4*1.06;a0=a;k.r=a*180/PI;k.X=X_;k.Y=p[1]-H_(a);if(a>sh_*.52+.42){sh_++;shake();puff(Math.min(X_+260,3000),p[1]+20,260,8,{H:60,s:170,vy:-90,vx:-120,l:1.0})}}).then(()=>{k.o=0});
   await wait(1330);if(!ok())return;
   // dust hides him; when it thins he is on one knee
   puff(c.in[0],c.in[1]+60,560,46,{H:620,s:360,vy:-70,sp:110,l:1.15,a:1});await wait(300);if(!ok())return;obj.k_ly.o=0;V.om.mist=1;capMan();const m=cman;Object.assign(m,{is:'u1',o:1,br:c.br*.9,sh:1});cue('cap.rise','slide',{d:.9});await wait(520);if(!ok())return;pose('u2');await wait(360);if(!ok())return;pose('st');await wait(260)}};
 async function capFree_(){const me=busy={},my=seq,ok=()=>my==seq&&busy===me,r=realm(),c=CPR[r],p=G.p,b={a:G.act,l:p.life};spotsOff(1);btns([]);say(C.ttl,'');
  act('evsfree');const o=used().out;if(!o){spotsOff(0);busy=0;render();return}
  V.set({...camRest(),z:.05,ox:r=='ody'?120:0,oy:r=='ody'?30:0,s:1.05});await wait(260);if(!ok())return;await CFREE[r](ok,c);if(!ok())return;
  await steps({X:c.thr[0],Y:c.thr[1],h:c.thr[2],br:c.br},2,.92);if(!ok())return;
  // one held breath: nothing happens
  cue('cap.pause',0,{d:1.15});V.set({...camRest(),z:.10,oy:-10,s:1.10});await wait(1150);if(!ok())return;
  await (o.good||o.k=='rob'?capGood(o,b,ok,c):capBad(o,b,ok,c));if(!ok())return;if(!o.good)capEnd();spotsOff(0);busy=0;render()}
 // past us and away
 const capPass=(side,d)=>steps({X:1536+side*1750,Y:2500,h:2650,br:.40},3,d||1.05,'in',1);
 async function capGood(o,b,ok,c){const m=cman,p=G.p;cue('cap.come','slide',{d:.9});await steps({X:1500,Y:1690,h:1440,br:Math.min(.92,c.br+.08)},2,.90);if(!ok())return;pose('g1');await wait(150);if(!ok())return;pose('g2');await wait(230);if(!ok())return;const hand=()=>capAt(m.X-m.h*.083,m.Y-m.h*.51);
  // a card or a thing comes out of his hand and stays before you; for the third gift he holds out the empty hand, and asks for your cards
  if(o.k=='card'){const q=hand(),k=add(mk(o.id),{x:q[0],y:q[1],w:V.H*.09/1.404,ry:-150,rz:-14,z:30,gl:.6});cue('cap.gift','chime',{d:.55});await tw(k,{...giftAt(),w:V.H*.56/1.404,ry:0,rz:0,gl:.15},.55,'out');capHold(k);return}
  if(o.k=='bone'||o.k=='owe'){const g=capGive(o.k,0);cue('cap.gift','chime',{d:.6});V.set(palmCam());await tw(g,{o:1},.14,'out');await wait(560);return}
  if(o.k=='trim'){await wait(420);if(!ok())return;pose('g1');await wait(120);if(ok())await capPass(1);return}
  {cue('cap.rob','chime',{d:.6});tw(V.om,{dark:1},.7,'io');$('.st').classList.add('bigl','b1');wait(60).then(()=>bump('n1'));await count('.n1 em',b.a,G.act,.45);await wait(520);if(!ok())return;$('.st').classList.remove('bigl','b1','b2')}
  pose('g1');await wait(120);if(!ok())return;await capPass(1);if(ok())capEnd()}
 async function capBad(o,b,ok,c){const m=cman,p=G.p;cue('cap.lunge','swing',{d:.40});tw(V.om,{dark:.55},.3,'out');pose('b1');tw(m,{Y:m.Y+14,X:m.X-30},.16,'out');await wait(210);if(!ok())return;pose('b2');tw(m,{X:1500,Y:1640,h:1330},.13,'in');await wait(110);if(!ok())return;pose('b3');await tw(m,{X:1530,Y:1960,h:1680,br:.88},.15,'out');if(!ok())return;shake();
  if(o.r){const big=V.H*.56/1.404,d=deckAt(),k=add(mk(o.r.id,o.r),{...d,z:30});cue('cap.steal','slide',{d:.3});bump('n3');const q=$('.n3 em');if(q)q.textContent=p.recs.length;tw(m,{X:1290,Y:2010,h:1700},.5,'out');await tw(k,{x:V.W*.68,y:V.H*.47,w:big,rz:5},.30,'out');if(!ok())return;await wait(1050);if(!ok())return;k.gone=1;pose('b2');tw(k,{x:-big,y:V.H*.62,rz:-24,w:big*.8},.42,'in').then(()=>drop(k));tw(m,{X:-1100,Y:2350,h:2200,br:.2},.46,'in');await wait(520);return}
  cue('cap.blow','hurt');tw(V.om,{brk:1},.06,'out').then(()=>tw(V.om,{brk:0},.9,'io'));$('.st').classList.add('bigl','b2');wait(60).then(()=>bump('n2'));count('.n2 em',b.l,p.life,.5);await tw(m,{X:2900,Y:2700,h:3000,br:.12},.36,'in');m.o=0;if(!ok())return;await wait(760);if(ok())$('.st').classList.remove('bigl','b1','b2')}
