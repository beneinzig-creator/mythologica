 /* ---- Buried treasure, the Cursed Hero's Gravesite, the Fountain of Youth ---- part of places.js (patch_places puts it in its place).
    The rules are in patch_events (evInfo, evLoot, evBound, evst<i>, evsdrink, evsbathe); nothing here decides anything.
    Two paintings of each place, closed and opened: scene.js cuts what moves out of the one and carries it to where it lies in the other. PM says what, from where, to where.
    More in tooling/places/TREASURE-GRAVE-FOUNTAIN.md */
 const FIN={cache:1,grave:1,fount:1},fin=()=>!!FIN[place];
 const OPN={cache:{ody:'Roll the stone aside',odin:'Haul up the net',wukong:'Open the chest'},grave:{ody:'Open the grave',odin:'Open the barrow',wukong:'Open the pack'}};
 let binds=[],fnV=0,foe=null;
 // a square bent onto four corners, and the way back: how a piece of a painting is carried to another spot
 const S2Q=p=>{const [a,b,c,d]=p,x1=b[0]-c[0],x2=d[0]-c[0],sx=a[0]-b[0]+c[0]-d[0],y1=b[1]-c[1],y2=d[1]-c[1],sy=a[1]-b[1]+c[1]-d[1],n=x1*y2-x2*y1,g=(sx*y2-x2*sy)/n,h=(x1*sy-sx*y1)/n;return [b[0]-a[0]+g*b[0],d[0]-a[0]+h*d[0],a[0],b[1]-a[1]+g*b[1],d[1]-a[1]+h*d[1],a[1],g,h,1]};
 const inv3=m=>{const [a,b,c,d,e,f,g,h,i]=m,A=e*i-f*h,B=f*g-d*i,C=d*h-e*g,D=a*A+b*B+c*C||1e-9;return [A/D,(c*h-b*i)/D,(b*f-c*e)/D,B/D,(a*i-c*g)/D,(c*d-a*f)/D,C/D,(b*g-a*h)/D,(a*e-b*d)/D]};
 const mul3=(a,b)=>{const r=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]);return r};
 const mixQ=(a,b,k)=>a.map((p,i)=>[lerp(p[0],b[i][0],k),lerp(p[1],b[i][1],k)]),sm=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
 // piece k: q0 where it lies in its painting, q1 where it is now; o: 1 = taken from the opened painting; a: how much it shows; clip: hidden below this line; sh: its shadow
 function piece(k,q0,q1,pts,o,a,clip,sh){const f=V.fd,m=mul3(S2Q(q0),inv3(S2Q(q1)));for(let c=0;c<3;c++)for(let r=0;r<3;r++)f.M[k*9+c*3+r]=m[r*3+c];f.N[k]=pts?pts.length:-1;(pts||[]).forEach((p,i)=>{f.P[k*16+i*2]=p[0];f.P[k*16+i*2+1]=p[1]});f.O.set([o,a,clip==null?9:clip,sh==null?1:sh],k*4)}
 const flipQ=L=>L.map(([x,y])=>[.963-x,y]).reverse();   // the right half of the pilgrim's pack
 const ROPE=.667,APEX=.674;   // where Andvari's rope hangs, and where the full net is tied
 const PM={
  // the spinning face turns into the stone as the opened painting shows it while it still rolls, so nothing changes once it stands
  ody_cache(t){const k=sm(0,.92,t),c=[lerp(.503,.7065,k),lerp(.360,.380,k)],r=[lerp(.180,.0600,Math.pow(k,1.7)),lerp(.342,.3335,k)],w=k*2.35,b=(x,y)=>{const X=x*Math.cos(w)-y*Math.sin(w),Y=x*Math.sin(w)+y*Math.cos(w);return [c[0]+X*r[0],c[1]+Y*r[1]]},R=(x,y)=>[c[0]+x*r[0],c[1]+y*r[1]];V.fd.E.set([.503,.360,.180,.342]);
   piece(0,[[.323,.018],[.683,.018],[.683,.702],[.323,.702]],[b(-1,-1),b(1,-1),b(1,1),b(-1,1)],null,0,k<.86?1:0,null,1);
   piece(1,[[.6465,.0465],[.7665,.0465],[.7665,.7135],[.6465,.7135]],[R(-1,-1),R(1,-1),R(1,1),R(-1,1)],[[.722,.0465],[.754,.085],[.766,.28],[.756,.60],[.717,.7125],[.669,.655],[.6475,.36],[.671,.12]],1,t<1?sm(.42,.80,k):0,null,0);return [lerp(.50,.70,k),.70]},
  // two heaves, and it slides off
  ody_grave(t){const k=.30*sm(.02,.30,t)+.70*sm(.42,.86,t),A=[[.255,.580],[.737,.580],[.822,.910],[.128,.910]],B=[[-.295,.410],[.165,.700],[.125,.900],[-.375,1.320]],q=mixQ(A,B,k).map(p=>[p[0],p[1]-.035*Math.sin(PI*k)]);
   piece(0,A,q,[[.255,.582],[.735,.582],[.760,.620],[.818,.860],[.795,.905],[.150,.908],[.133,.880],[.220,.620]],0,1-sm(.84,1,t));return [lerp(.62,.10,k),.86]},
  odin_grave(t){const k=.24*sm(.02,.28,t)+.76*sm(.40,.86,t),A=[[.330,.285],[.664,.283],[.667,.806],[.330,.806]],B=[[.748,.190],[.872,.185],[.768,.806],[.656,.806]];
   piece(0,A,mixQ(A,B,k),[[.350,.284],[.662,.284],[.666,.803],[.331,.803],[.336,.330]],0,1-sm(.84,1,t));return [lerp(.50,.72,k),.80]},
  // the slack net is drawn tight until it is only a rope, and up that rope comes the full one, heavy, turning a little, to the hook
  odin_cache(t){const s=1-.94*sm(.02,.30,t),X=x=>ROPE+(x-.668)*s,A=[[.40,.22],[.70,.22],[.70,.71],[.40,.71]];piece(0,A,A.map(p=>[X(p[0]),p[1]]),[[.655,.232],[.682,.232],[.702,.600],[.590,.708],[.402,.630],[.402,.600]],0,1-sm(.24,.33,t),.700,0);
   const u=cl((t-.24)/.70),y=.50*(1-(.24*sm(0,.36,u)+.76*sm(.40,1,u))),sw=.013*Math.sin(u*9)*(1-u)*sm(0,.1,u),Q0=[[.44,.19],[.77,.19],[.77,.71],[.44,.71]],Q1=Q0.map((p,i)=>[p[0]+(i>1?sw:0)+(ROPE-APEX)*Math.min(1,y*8),p[1]+y]);
   piece(1,Q0,Q1,[[.672,.203],[.746,.425],[.757,.535],[.700,.645],[.590,.694],[.495,.648],[.451,.540],[.476,.438]],1,t>.24&&t<1?1:0,t<.93?.690:9,0);return [.605,.70]},
  // the lid goes up: its face narrows to a rim while the inside comes into sight under it
  wukong_cache(t){const k=sm(.06,.84,t),A=[[.278,.360],[.722,.360],[.722,.502],[.278,.502]],B=[[.298,.262],[.702,.262],[.702,.276],[.298,.276]],q=mixQ(A,B,k);q[0][0]-=.012*Math.sin(PI*k);q[1][0]+=.012*Math.sin(PI*k);piece(0,A,q,[[.312,.364],[.500,.358],[.688,.364],[.714,.420],[.721,.498],[.279,.498],[.286,.420]],0,1-sm(.80,.90,t),null,.6);V.fd.O[5]=0;return [.50,.80]},
  // the cords give, and the front of the pack comes down towards us like a drawbridge: first its outer side, past the edge its red inside
  wukong_grave(t){const k=sm(.08,.30,t)*.10+.90*Math.pow(cl((t-.26)/.44),2.1),bn=t>.70&&t<.90?Math.sin((t-.70)/.20*PI)*.07:0,h=(k-bn)*PI/2,c=Math.cos(h),n=Math.sin(h),y=.808-.242*c+.147*n,w=.114+.086*n,v=.117+.016*n,out=c*.242>n*.147?1:0,q=[[.4815-w,y],[.4815+w,y],[.4815+v,.808],[.4815-v,.808]];
   piece(0,[[.3675,.566],[.5955,.566],[.5985,.808],[.3645,.808]],q,[[.3685,.567],[.5945,.567],[.5975,.807],[.3655,.807]],0,out,null,.7);
   piece(1,[[.2800,.955],[.6800,.955],[.6145,.808],[.3485,.808]],q,[[.3485,.809],[.6145,.809],[.6790,.954],[.2810,.954]],1,(1-out)*(1-sm(.94,1,t)),null,.7);return [.4815,lerp(.84,.95,k)]}};
 const FX={ody_cache:[2.1,'stone'],odin_cache:[2.2,'net'],wukong_cache:[1.6,'lid'],ody_grave:[2.4,'slab'],odin_grave:[2.4,'slab'],wukong_grave:[1.8,'cloth']};
 // where the things come out, and where the dead one watches from
 const OUT={ody_cache:[.50,.60],odin_cache:[.605,.60],wukong_cache:[.50,.52],ody_grave:[.47,.74],odin_grave:[.485,.74],wukong_grave:[.4815,.72]},EYE={ody_grave:[.495,.155],odin_grave:[.488,.245],wukong_grave:[.495,.335]};
 const at_=(u)=>V.proj(V.world(u[0]*3072,u[1]*1536)),kk_=()=>realm()+'_'+place;
 function finSet(){const I=evInfo(place);C.ttl=I[0];binds=[];fnV='';const s=(id,t,X,Y,hit,lamp,sub)=>({id,fin:sub||' ',t,X,Y,hit,lamp});
  if(place=='fount'){const c=C.cup;obj.cup=img('fcup',{P:V.world(c[0],c[1]),w:c[2],cx:.5,cy:.97,ar:C.car,r:0});obj.cupf=img('fcupf',{P:V.world(c[0],c[1]),w:c[2],cx:.5,cy:.97,ar:C.car,r:0,o:0});
   C.spots=[s('drink','Drink',c[0]+C.dx,c[1]+18,[[c[0],c[1]-110,300,210]],[c[0],c[1]-120,.5]),s('bathe','Bathe',C.st[0],C.st[1],[[C.st[0],C.st[1]-120,430,220]],[C.st[0],C.st[1]-120,.6])]}
  else{const b=C.op;C.spots=[s('open',OPN[place][realm()],b[0],b[1],[[b[2],b[3],b[4],b[5]]],[b[2],b[3],.6])]}}
 // the reason a thing cannot be done comes from the rules
 const finState=s=>{if(s.id=='open')return {off:!!used().t,sub:''};const o=evOpts(nd()).find(x=>x[0]==s.id);return {off:!!(used().t||!o||o[4]),sub:o?o[4]||(s.id=='drink'?'+6 life and +6 max life':'Heal to full'):''}};
 const finStat=()=>{const p=G.p,h=`<i class="n2"><em>${p.life}</em>/<em class="mx">${p.max}</em> life</i>`;return place=='fount'?h+'<i class="n3" style="position:absolute;left:50%;top:100vh"></i>':h+` · <i class="n3"><em>${p.recs.length}</em> cards</i>`};
 const back_=sub=>['Back to the road',()=>{snd('click');act('hdone')},0,sub],finUse=id=>{(id=='open'?opening():id=='drink'?drink():bathe()).catch(fail)};
 const DUST={ody_cache:.85,odin_cache:.35,wukong_cache:.55,ody_grave:1,odin_grave:.9,wukong_grave:.40};
 async function opening(){const me=busy={},my=seq,k=kk_(),[D_,w]=FX[k];spotsOff(1);btns([]);say(C.ttl,'');used().op=1;const near={...camRest(),...C.nr};V.set(near);const fd=V.fd,o=OUT[k];
  cue('find.open.'+w,w=='cloth'?'slide':w=='net'?'swing':'smoke',{d:D_});if(w=='slab')wait(D_*42).then(()=>{if(my==seq)shake()});if(w=='net')wait(D_*300).then(()=>{if(my==seq)V.ripple(1860,1075,1)});
  await tw(V.om,{mist:1},D_,'lin',0,q=>{const p=PM[k](q);const mv=sm(.02,.12,q)*(1-sm(.80,1,q));fd.X[0]=p[0];fd.X[1]=k=='wukong_grave'?.93:p[1];fd.X[2]=DUST[k]*mv});
  if(my!=seq)return;fd.X[2]=0;cue('find.opened','thud');if(w=='stone'||w=='slab')shake();spotsOff(0);await finds_lay(0);if(my!=seq)return;if(busy===me)busy=0;render()}
 // the cards: a row for the hoard, pairs for the grave
 function places_(L){const n=L.length;if(place=='cache'){const r=row(n,.485,.56),ord=n==3?[1,0,2]:[1,0];return i=>r(ord[i])}
  const cw=Math.min(V.W*.94/3,V.H*.47/1.404*1.62),w=cw/1.62,c=w*.66,y=V.H*.435;const gp=Math.min(cw*1.075,(V.W*.97-cw)/2);return i=>{const cx=V.W/2+(i-1)*gp;return {x:cx-cw/2+w/2,y,w,c:{x:cx+cw/2-c/2,y:y+(w-c)*.702+w*.07,w:c}}}}
 async function finds_lay(quick){const L=evLoot(nd()),at=places_(L),g=place=='grave',my=seq,k0=kk_();mode('finds');fnV=1;clear();unbind();cap.innerHTML='';btns([]);
  const near={...camRest(),...C.nr,dim:.42,b:1.5};V.set(near,quick);say(C.ttl,'');const o=OUT[k0],fd=V.fd;fd.X[0]=o[0];fd.X[1]=o[1];
  await Promise.race([Promise.all(L.flatMap(x=>[x.r.id,x.cu]).filter(Boolean).map(id=>new Promise(r=>{try{const i=new Image();i.onload=i.onerror=r;i.src=artu(id)}catch(e){r()}}))),wait(1000)]);if(my!=seq)return;
  // the rare thing comes last
  const order=g?[0,1,2]:[...L.keys()].slice(1).concat(0),still=quick||V.still;let n=0;
  for(const i of order){const x=L[i],to=at(i);if(x.tk)continue;const leg=!g&&RAR[x.r.id]=='L',p=at_(o),last=!g&&i==0;
   if(leg&&!still){cue('find.legend','smoke',{d:.9});shake();tw(fd.X,{3:1.25},.55,'io').then(()=>tw(fd.X,{3:.0},1.5,'io'));await wait(620);if(my!=seq)return}else if(!still)tw(fd.X,{3:g?.25:last?.8:.45},.16,'out').then(()=>tw(fd.X,{3:0},.7,'io'));
   const k=add(mk(x.r.id,x.r),still?{...to,z:20+i}:{x:p[0],y:p[1],w:to.w*.16,rz:(i-1)*16,ry:-150,z:20+i,gl:leg?1:0});k.j=i;k.nm=D[x.r.id][0];let c=null;
   if(x.cu){c=add(mk(x.cu),still?{...to.c,z:30+i}:{x:p[0],y:p[1],w:to.c.w*.16,rz:0,ry:150,z:30+i});c.j=i;c.crs=1;c.el.classList.add('crsd');bind_(k,c,evBound({id:x.cu}))}
   const pick=run_(async()=>take_(i));for(const q of[k,c])if(q){q.fn=pick;q.el.tabIndex=0;q.el.setAttribute('role','button');q.el.setAttribute('aria-label',(q==c?D[x.cu][0]:k.nm))}
   const done=()=>{k.hot=1;k.up=1;if(c){c.hot=1;c.big=Math.max(c.w,V.H*.50/1.404)}},lab=()=>{if(!c)return;const s=document.createElement('div');s.className='pcl fcl'+(evBound({id:x.cu})?' ever':'');s.dataset.j=i;s.textContent=evBound({id:x.cu})?'Comes with it, forever':'Comes with it';s.style.left=(to.x-to.w/2+to.c.x+to.c.w/2)/2+'px';s.style.top=(to.c.y+to.c.w*.702+8)+'px';cap.appendChild(s)};
   if(still){done();lab();continue}
   const d=leg?.95:g?.66:.56;cue(leg?'find.legend.rise':g?'find.grave.rise':'find.rise',leg?'chime':'slide',{i:n,d,pan:pan(to.x)});n++;
   const up=(q,T_,dl)=>tw(q,{x:T_.x,w:T_.w,rz:0,ry:0,gl:0},d,'out',dl,z=>{q.y=lerp(p[1],T_.y,E.out(z))-Math.sin(PI*z)*V.H*(g?.03:.11)});const a=up(k,to,0);if(c)up(c,to.c,.12);a.then(()=>{done();lab()});await wait(last?0:g?300:210);if(last||g&&i==2)await a;if(my!=seq)return}
  if(my!=seq)return;await wait(g?140:0);if(my!=seq)return;finText()}
 const finText=()=>{const g=place=='grave';say(C.ttl,G.hubMsg||(g?'Each card brings its curse':'Take what you want'));btns([back_('The rest stays here')])};
 // what ties a curse to its card: iron that never comes off, or a cord that may give way
 function bind_(k,c,ever){const e=new Image();e.src=PLDIR+'bind_'+(ever?'chain':'cord')+'.webp';e.className='bnd'+(ever?' ever':'');e.draggable=false;crd.appendChild(e);binds.push({e,k,c,ever,ar:ever?.140:.170})}
 const unbind=()=>{binds.forEach(b=>b.e.remove());binds=[]};
 function finFrame(dt){for(const b of binds){const {k,c,e}=b,v=Math.max(k.hv,c.hv),ax=k.x+k.w*(b.pull?0:.20),ay=k.y+k.w*(b.pull?0:.02),bx_=c.x+c.w*(b.pull?0:.10),by=c.y-c.w*(b.pull?0:.40),dx=bx_-ax,dy=by-ay,l=Math.hypot(dx,dy)||1,h=b.pull?b.h:(b.h=l*b.ar);e.style.width=l.toFixed(1)+'px';e.style.height=h.toFixed(1)+'px';e.style.transform=`translate(${ax.toFixed(1)}px,${(ay-h/2).toFixed(1)}px) rotate(${Math.atan2(dy,dx).toFixed(4)}rad)`;e.style.opacity=(b.o==null?Math.min(k.o,c.o,1)*(k.ry<-60?0:1):b.o)*(1-Math.min(1,v*2.2));e.style.zIndex=b.pull?58:45}}
 // taking one. In the grave its curse is dragged up after it, stands before you, and goes down into your deck
 async function take_(i){const x=evLoot(nd())[i],k=cards.find(q=>q.j==i&&!q.crs&&!q.gone),c=cards.find(q=>q.j==i&&q.crs&&!q.gone),my=seq;if(!k)return;cards.forEach(q=>{q.hot=0});[...cap.children].forEach(e=>{if(e.dataset.j==i)e.remove()});say(C.ttl,'');
  if(!c){await toDeck(k)}else{const b=binds.find(q=>q.c==c),S=V.H*.60/1.404;k.gone=1;c.gone=1;k.z=50;c.z=52;b.pull=1;b.h*=1.25;const rest_c=cards.filter(q=>q!=k&&q!=c);rest_c.forEach(q=>{q.w0=q.w;tw(q,{o:.25},.25,'io')});[...cap.children].forEach(e=>e.style.opacity=.15);binds.forEach(q=>{if(q!=b)q.o=.2});
   cue('find.take','slide',{d:.34});await tw(k,{x:V.W*.40,y:V.H*.44,w:S*.86,gl:.2,rz:-2},.34,'out');cue('grave.pull','swing',{d:.40});tw(V.om,{brk:1},.45,'io');gaze();
   tw(k,{...deckAt(),o:.3,gl:0},.42,'in').then(()=>{drop(k);bump('n3')});await wait(120);await tw(c,{x:V.W/2,y:V.H*.47,w:S,rz:0},.40,'back');if(my!=seq)return;shake();cue('grave.curse','hurt');
   // it holds you a moment
   tw(c,{gl:1},.22,'out').then(()=>tw(c,{gl:.45},.34,'io'));if(b.ever){b.k=c;b.hold=1;cue('grave.chain','hit')}await wait(b.ever?760:520);if(my!=seq)return;const d=deckAt();binds=binds.filter(q=>q!=b);const be=b.e;be.style.transition='opacity .2s';be.style.opacity=0;setTimeout(()=>be.remove(),220);
   cue('grave.sink','smoke',{d:.62});const x0=c.x,y0=c.y;await tw(c,{w:30,rz:200,ry:30,gl:1},.62,'in',0,q=>{const e=E.in(q),a=(1-e)*V.W*.09*Math.sin(PI*q*1.6);c.x=lerp(x0,d.x,e)+a;c.y=lerp(y0,d.y,e)});drop(c);const n=$('.n3');n.classList.add('crs');setTimeout(()=>n.classList.remove('crs'),900);bump('n3');cue('grave.bound','thud');tw(V.om,{brk:0},.7,'io');
   rest_c.forEach(q=>tw(q,{o:1},.3,'io'));[...cap.children].forEach(e=>e.style.opacity='');binds.forEach(q=>{q.o=null})}
  if(my!=seq)return;cards.forEach(q=>{if(!q.gone)q.hot=1});busy=0;act('evst'+i)}
 // the dead one looks up
 const gaze=()=>{const e=EYE[kk_()];if(!e)return;const L=V.L[1];L.P=V.world(e[0]*3072,e[1]*1536);L.r=.34;const q={v:0},cr=realm()=='odin'?[1.5,.62,.12]:realm()=='wukong'?[1.1,.50,.14]:[1.25,.16,.10].map(z=>place=='occult'?z*.26:z);const f=()=>{L.c=cr.map(z=>z*q.v)};tw(q,{v:1.6},.5,'out',0,f).then(()=>tw(q,{v:0},1.5,'io',0,f))};
 const finDone=quick=>{fnV='';unbind();gather();cap.innerHTML='';mode('rest');spots.forEach(s=>s.el.remove());spots=[];V.set(camRest(),quick);if(place!='fount'){V.om.mist=1;V.fd.O.fill(0)}if(quick)V.om.dark=1;else tw(V.om,{dark:1},1.1,'io');say(C.ttl,G.hubMsg||(place=='fount'?'The water is only water now':'Nothing is left here'));btns([back_('This place closes behind you')])};
 function finds_(){const u=used(),fr=fresh;fresh=0;if(u.t){finDone(fr);return}
  if(place=='fount'){mode('rest');cap.innerHTML='';V.set(camRest());say(C.ttl,G.hubMsg||'Choose one');btns([back_('You can come back')]);return}
  if(u.op||evLoot(nd()).some(x=>x.tk)){spots.forEach(s=>s.el.remove());spots=[];V.om.mist=1;V.fd.O.fill(0);if(view!='finds'||!fnV){const me=busy={};finds_lay(1).then(()=>{if(busy===me)busy=0}).catch(fail)}else finText();return}
  mode('rest');cap.innerHTML='';V.set(camRest());say(C.ttl,G.hubMsg||'');btns([back_('You can come back')])}
 // ---- the fountain ----
 const count=(cls,a,b,d,dl)=>{const o={v:a};return tw(o,{v:b},d,'io',dl||0,()=>{const e=$(cls);if(e)e.textContent=Math.round(o.v)})};
 async function drink(){const me=busy={},my=seq,c=obj.cup,f=obj.cupf,p=G.p,q0=at_([C.cup[0]/3072,C.cup[1]/1536]);spotsOff(1);btns([]);say(C.ttl,'');V.set({...camRest(),...C.nr});Object.assign(c,{P:null,x:q0[0],y:q0[1],k:q0[2],lit:1});Object.assign(f,{P:null,x:q0[0],y:q0[1],k:q0[2],lit:1,o:0});c.e.style.zIndex=f.e.style.zIndex=6;cue('fount.lift','slide',{d:.42});
  const W_=()=>V.proj(V.world(C.dip[0],C.dip[1])),y0=c.y;let w=W_();await tw(c,{x:w[0],r:-10,q:1.12},.46,'io',0,k=>{w=W_();c.y=lerp(y0,w[1]-V.H*.045,E.io(k))-Math.sin(PI*k)*V.H*.13});if(my!=seq)return;
  // down into it, and up again full
  cue('fount.dip','swing',{d:.5});V.ripple(C.dip[0],C.dip[1],1.4);tw(V.om,{face:1},1.1,'io');const clip=()=>{const h=c.w*c.q*c.k*c.ar,b=Math.max(0,c.y-W_()[1]-h*.02);for(const o of[c,f])o.e.style.clipPath=`inset(-20% -20% ${b.toFixed(1)}px -20%)`};
  await tw(c,{y:w[1]+V.H*.085,r:-26},.24,'io',0,clip);Object.assign(f,{x:c.x,y:c.y,r:c.r,q:c.q,o:1});c.o=0;const g={...f};await tw(f,{x:V.W/2,y:V.H*.70,r:0,q:V.H*.62/(f.w*f.k)},.62,'out',0,k=>{Object.assign(c,{x:f.x,y:f.y,q:f.q});clip()});for(const o of[c,f])o.e.style.clipPath='';if(my!=seq)return;
  cue('fount.drink','chime',{d:.8});$('.st').classList.add('bigl');const y1=f.y;tw(f,{r:-7},.6,'io');V.fd.X[0]=.5;V.fd.X[1]=.5;count('.mx',p.max,p.max+6,.75,.1);count('.n2 em',p.life,p.life+6,.75,.1);wait(120).then(()=>bump('n2'));await tw(f,{y:V.H*.90,q:f.q*1.25},.78,'io');
  await tw(f,{y:V.H*1.75},.30,'in');f.o=0;await wait(160);if(my!=seq)return;tw(V.om,{face:0},1.0,'io');V.set(camRest());for(const n of['cup','cupf']){obj[n].e.remove();delete obj[n]}cupBack();spotsOff(0);$('.st').classList.remove('bigl');if(busy===me)busy=0;act('evsdrink')}
 // the empty cup stands on the rim again
 const cupBack=()=>{const c=C.cup;obj.cup=img('fcup',{P:V.world(c[0],c[1]),w:c[2],cx:.5,cy:.97,ar:C.car,r:0,o:0});tw(obj.cup,{o:1},.5,'io')};
 async function bathe(){const me=busy={},my=seq,p=G.p,to=Math.max(p.life,p.max);spotsOff(1);btns([]);say(C.ttl,'');cue('fount.step','slide',{d:.6});V.set({...camRest(),z:.16,oy:C.by||150,ox:0,s:1.16});V.ripple(C.st[0]-160,C.st[1]-130,1.5);tw(V.om,{face:1},1.0,'io');tw(obj.cup,{o:0},.5,'io');await wait(560);if(my!=seq)return;
  cue('fount.rise','smoke',{d:.9});await tw(V.fd.X,{3:1},.80,'io');cue('fount.heal','chime',{d:.8});$('.st').classList.add('bigl');count('.n2 em',p.life,to,.80);wait(100).then(()=>bump('n2'));await wait(920);if(my!=seq)return;V.set(camRest());tw(V.om,{face:0},1.2,'io');tw(obj.cup,{o:1},.6,'io',.5);await tw(V.fd.X,{3:0},.85,'io');V.ripple(C.dip[0],C.dip[1],1);if(my!=seq)return;spotsOff(0);$('.st').classList.remove('bigl');if(busy===me)busy=0;act('evsbathe')}
