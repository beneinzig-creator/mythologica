 /* ---- the Forgotten Library and the Occultist ---- part of places.js (patch_places puts it in its place).
    The rules are in patch_events (evPages, evLib, RIT, ritInit, ritWhy, ritBt); nothing here decides anything. More in tooling/places/LIBRARY-AND-OCCULTIST.md */
 const RIN={library:1,occult:1},rin=()=>!!RIN[place];
 const rinSet=()=>place=='library'?libSet():occSet(),rin_=()=>{stat();place=='library'?lib_():occ_()},rinFrame=dt=>place=='library'?libFrame():occFrame(dt);
 // a card can lie on a page or a table: its four corners go from the picture of an upright card to four points of the painting (k.lq), k.ly says how far
 const lieT=k=>{const w=k.w,h=w*CH/CW,R_=[[k.x-w/2,k.y-h/2],[k.x+w/2,k.y-h/2],[k.x+w/2,k.y+h/2],[k.x-w/2,k.y+h/2]],q=k.lq(),e=k.ly,m=S2Q(R_.map((p,i)=>[lerp(p[0],q[i][0],e),lerp(p[1],q[i][1],e)])),W=CW*ZM,H=CH*ZM;return `matrix3d(${[m[0]/W,m[3]/W,0,m[6]/W,m[1]/H,m[4]/H,0,m[7]/H,0,0,1,0,m[2],m[5],0,1].map(v=>v.toFixed(8)).join()})`};
 // ---- the library ----
 // LB: the open book in the painting, half by half: the far and the near edge of the page, from the spine outwards. s,t: where on the right page a card lies; bend: how soft a leaf is
 // LAMP: how bright the lamp burns at each of the five pages
 const Z_=(ox,oy,k,L)=>L.map(p=>[ox+p[0]*k,oy+p[1]*k]),LB={
  ody:{bend:1.25,d:.95,s:[.22,.76],t:[.05,.93],R:[Z_(420,880,1.25,[[908,104],[940,89],[985,80],[1100,78],[1300,79],[1518,80]]),Z_(420,880,1.25,[[911,345],[945,322],[1000,306],[1080,301],[1300,300],[1500,302],[1690,290]])],L:[Z_(420,880,1.25,[[907,104],[870,91],[820,83],[700,87],[500,90],[290,88]]),Z_(420,880,1.25,[[908,345],[870,322],[820,307],[750,293],[600,290],[350,293],[110,293]])]},
  odin:{bend:.62,d:.98,s:[.20,.78],t:[.06,.95],R:[[[1560,1042],[2290,1048]],[[1560,1336],[2500,1330]]],L:[[[1490,1042],[840,1048]],[[1530,1336],[570,1336]]]},
  wukong:{bend:1.45,d:.90,s:[.22,.76],t:[.05,.93],R:[Z_(420,980,1.25,[[838,95],[865,74],[910,64],[1000,68],[1200,76],[1415,78]]),Z_(420,980,1.25,[[846,280],[880,252],[930,238],[1030,234],[1200,246],[1400,252],[1545,249]])],L:[Z_(420,980,1.25,[[835,95],[800,72],[740,60],[600,68],[400,74],[255,84]]),Z_(420,980,1.25,[[832,280],[790,252],[740,238],[600,242],[400,242],[250,248],[112,242]])]}},LAMP=[1,.80,.61,.43,.27];
 const edg=(L,s)=>{const X=lerp(L[0][0],L[L.length-1][0],s),d=L[1][0]>L[0][0]?1:-1;let i=1;while(i<L.length-1&&(X-L[i][0])*d>0)i++;const a=L[i-1],b=L[i];return [X,lerp(a[1],b[1],(X-a[0])/(b[0]-a[0]||1))]};
 // a point of the open book: x from -1 (free edge of the left page) over the spine to 1, t from the far to the near edge
 const bkH=(H,s,t)=>{const a=edg(H[0],s),b=edg(H[1],s);return [lerp(a[0],b[0],t),lerp(a[1],b[1],t)]};
 const bkP=(x,t)=>{const B=LB[realm()],g=realm()=='odin'?.07:.012;if(x>=g)return bkH(B.R,x,t);if(x<=-g)return bkH(B.L,-x,t);const a=bkH(B.L,g,t),b=bkH(B.R,g,t),k=(x+g)/g/2;return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)]};
 let bkZ=null;const bkS=(X,Y,t)=>{if(!bkZ){const f=t=>{const [x,y]=bkP(.5,t);return 1/V.world(x,y)[2]};bkZ=[f(.12),f(.88)]}return V.proj(V.world(X,Y,1/lerp(bkZ[0],bkZ[1],(t-.12)/.76)))};
 const onP=(s,t)=>bkS(...bkP(s,t),t);
 const lieAt=()=>{const {s:[s0,s1],t:[t0,t1]}=LB[realm()];return ()=>[onP(s0,t0),onP(s1,t0),onP(s1,t1),onP(s0,t1)]};
 // ---- a leaf goes over. It is bent like a real sheet: lifted at its free edge, it leads on the way up and trails on the way down
 const NS=30,NT=6;let leaf=null;
 function leafPut(p){const L=leaf,B=LB[realm()],W=NT+1,a=L.a,Q=L.q,sn=Math.sin(PI*p),wr=sm(0,.07,p)*(1-sm(.93,1,p));let n=0;
  for(let j=0;j<=NT;j++){const t=j/NT,pt=cl(p+.055*(t-.5)*sn),th=PI*E.io(pt),b=B.bend*Math.sin(2*PI*pt);let x=0,h=0;const wd=Math.abs(bkP(1,t)[0]-bkP(-1,t)[0])/2;
   for(let i=0;i<=NS;i++){const s=i/NS,ph=cl(th+b*(s-.28),0,PI);if(i){const m=(ph+L.ph)/2;x+=Math.cos(m)/NS;h+=Math.sin(m)/NS}L.ph=ph;
    let [X,Y]=bkP(x,t);const r=bkH(p<.5?B.R:B.L,s,t);X=lerp(r[0],X,wr);Y=lerp(r[1],Y,wr);const g=bkS(X,Y,t),y=g[1]-h*wd*.70*g[2],xx=g[0]+(g[0]-V.W/2)*h*.09,q=Q[i*W+j];q[0]=xx;q[1]=y;q[2]=ph;
    const S_=Math.sin(ph),o=(i*W+j)*9,f=bkH(B.R,s,t),k=bkH(B.L,s,t),rim=s>.985?.12*sn:0;a[o]=f[0]/3072;a[o+1]=f[1]/1536;a[o+2]=xx/V.W*2-1;a[o+3]=1-y/V.H*2;a[o+4]=1+.20*Math.sin(2*ph)-.20*S_*S_+rim;a[o+5]=1-.52*S_*S_+rim;a[o+6]=k[0]/3072;a[o+7]=k[1]/1536;a[o+8]=-h*.8;if(i==NS)L.e[j]=x}}
  // its shadow on the pages below
  const e0=bkP(L.e[0],0),e1=bkP(L.e[NT],1),X=V.fd.X;X[0]=e0[0]/3072;X[1]=e1[0]/3072;X[2]=.55*Math.pow(sn,.7);
  L.n.el.style.filter=p>.6||V.still?'':`brightness(${lerp(.34,1,sm(.06,.50,p)).toFixed(3)})`;
  // the card that lies on it goes over with it, strip by strip
  const {s:[s0,s1],t:[t0,t1]}=B,P=(s,t)=>{const u=s*NS,v=t*NT,i=Math.min(NS-1,u|0),j=Math.min(NT-1,v|0),f=u-i,g=v-j,A=Q[i*W+j],B_=Q[(i+1)*W+j],C_=Q[i*W+j+1],D_=Q[(i+1)*W+j+1];return [0,1,2].map(c=>lerp(lerp(A[c],B_[c],f),lerp(C_[c],D_[c],f),g))},w=CW*ZM,H=CH*ZM;
  L.st.forEach((e,i)=>{const N=L.st.length,u0=i/N,u1=(i+1)/N,q=[P(lerp(s0,s1,u0),t0),P(lerp(s0,s1,u1),t0),P(lerp(s0,s1,u1),t1),P(lerp(s0,s1,u0),t1)],ln=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])||1,ok=q.every((v,c)=>{const n=q[(c+1)%4],l=q[(c+3)%4];return ((n[0]-v[0])*(l[1]-v[1])-(n[1]-v[1])*(l[0]-v[0]))>.09*ln(v,n)*ln(v,l)})&&ln(q[0],q[1])>1.2&&ln(q[3],q[2])>1.2;if(!ok){e.style.visibility='hidden';return}e.style.visibility='';
   const m=mul3(S2Q(q),[1/(u1-u0),0,-u0/(u1-u0),0,1,0,0,0,1]),ph=q[0][2];e.style.transform=`matrix3d(${[m[0]/w,m[3]/w,0,m[6]/w,m[1]/H,m[4]/H,0,m[7]/H,0,0,1,0,m[2],m[5],0,m[8]].map(v=>v.toFixed(8)).join()})`;e.style.filter=`brightness(${(1+.16*Math.sin(2*ph)-.34*Math.pow(Math.sin(ph),2)).toFixed(3)})`});
  // where the leaf hangs over itself, its back covers the card
  let i0=-1;for(let i=1;i<=NS;i++)if(Q[i*W][2]>PI*.5&&Q[i*W+NT][2]>PI*.5){i0=i-1;break}
  const cl_=i0<0||i0>=NS?'':(()=>{const p=[];for(let i=i0;i<=NS;i++)p.push(Q[i*W]);for(let i=NS;i>=i0;i--)p.push(Q[i*W+NT]);return `path(evenodd,"M0 0H${V.W}V${V.H}H0ZM${p.map(v=>v[0].toFixed(1)+' '+v[1].toFixed(1)).join('L')}Z")`})();if(cl_!=L.cl)L.bx.style.clipPath=L.cl=cl_}
 // the painted leaf is laid over the next card: exactly its outline is copied out of the scene
 function leafTop(sc){const L=leaf;if(!L)return;const c=L.cv,x=L.x,k=sc.width/V.W;if(c.width!=sc.width||c.height!=sc.height){c.width=sc.width;c.height=sc.height}x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.save();x.setTransform(k,0,0,k,0,0);x.beginPath();const Q=L.q,W=NT+1;
  for(let i=0;i<NS;i++){const e=Math.min(NS,i+2),p=[];for(let j=0;j<=NT;j++)p.push(Q[i*W+j]);for(let j=NT;j>=0;j--)p.push(Q[e*W+j]);let ar=0;p.forEach((v,c)=>{const o=p[(c+1)%p.length];ar+=v[0]*o[1]-o[0]*v[1]});if(ar<0)p.reverse();p.forEach((v,c)=>c?x.lineTo(v[0],v[1]):x.moveTo(v[0],v[1]));x.closePath()}
  x.clip();x.setTransform(1,0,0,1,0,0);x.drawImage(sc,0,0);x.restore()}
 function leafUp(k,n){const cv=document.createElement('canvas');cv.className='lfc';const bx=document.createElement('div');bx.className='lfb';const N=12,st=Array.from({length:N},(_,i)=>{const e=k.el.cloneNode(true);e.querySelector('.bk').remove();e.style.opacity=1;e.style.clipPath=`inset(0 ${(100-(i+1)*100/N-(i<N-1?.25:-.1)).toFixed(3)}% 0 ${(i*100/N).toFixed(3)}%)`;bx.appendChild(e);return e});crd.append(cv,bx);
  leaf={n,k,cv,bx,st,x:cv.getContext('2d'),ns:NS,nt:NT,a:new Float32Array((NS+1)*(NT+1)*9),q:Array.from({length:(NS+1)*(NT+1)},()=>[0,0,0]),e:Array(NT+1).fill(1),cl:'',ph:0};V.page=leaf;V.post=leafTop}
 function leafOff(){if(!leaf)return;V.page=null;V.post=null;V.fd.X[2]=0;leaf.cv.remove();leaf.bx.remove();leaf.n.el.style.filter='';leaf=null}
 const libUp=()=>({x:V.W/2,y:V.H*.462,w:Math.min(V.H*.555/1.404,V.W*.40)}),libCam=()=>({...camRest(),z:.05,dim:.10,b:.35,oy:30}),libLow=()=>({...camRest(),z:.13,oy:200,s:1.16,dim:0,b:0});
 function libSet(){C.ttl=evInfo('library')[0];bkZ=null;leafOff();V.om.mist=used().t?0:LAMP[used().pg||0]}
 function libFrame(){if(leaf)leafPut(leaf.p||0)}
 const libCard=(i,s)=>{const r=evPages(nd())[i],k=add(mk(r.id,r),{...libUp(),ly:1,lq:lieAt(),pg:i,z:20,...s});k.leg=RAR[r.id]=='L'&&!EVL.includes(r.id);return k};
 const libText=()=>{const L=evPages(nd()),i=used().pg||0,m=/class="dsub">([^<]*)/.exec(evLibHtml(nd()));say(C.ttl,'Page '+(i+1)+' of '+L.length+(m?' · '+m[1]:''));btns([['Take it',()=>libTake().catch(fail),1],...(i<L.length-1?[['Turn the page',()=>libTurn().catch(fail),0,'This page is lost for good']]:[]),['Back to the road',()=>{snd('click');act('hdone')},0,'You can come back']])};
 // the card gets up from its page
 const rise=async(k,d)=>{cue(k.leg?'lib.legend':'lib.rise',k.leg?'chime':'slide',{d});if(k.leg)k.gl=1;V.set(libCam());await tw(k,{ly:0,gl:0},d,'out');k.hot=1;k.up=1;k.no=true;k.fn=()=>{}};
 async function lib_(){const u=used(),i=u.pg||0,fr=fresh;fresh=0;if(u.t){libDark(fr);return}mode('page');V.om.mist=LAMP[i];
  if(cards.some(k=>!k.gone&&k.pg==i)){V.set(libCam());libText();return}
  clear();const me=busy={},my=seq,k=libCard(i);say(C.ttl,'');btns([]);V.set(fr?libLow():libCam(),0);await wait(fr?620:120);if(my!=seq)return;await rise(k,.55);if(my!=seq)return;if(busy===me)busy=0;if(open)libText()}
 async function libTurn(){const me=busy={},my=seq,i=used().pg||0,r=realm(),k=cards.find(q=>!q.gone&&q.pg==i);if(!k)return;btns([]);say(C.ttl,'');k.hot=0;k.up=0;k.gone=1;k.z=22;
  cue('lib.lay','slide',{d:.30});V.set(libLow());await tw(k,{ly:1},.32,'in');if(my!=seq)return;const n=libCard(i+1,{gone:1,z:20});cue('lib.turn.'+r,'slide',{d:LB[r].d});
  const l0=V.om.mist;leafUp(k,n);const L=leaf;L.p=0;leafPut(0);k.o=0;await tw(L,{p:1},LB[r].d,'lin',0,(_,q)=>{V.om.mist=lerp(l0,LAMP[i+1],q.p)});if(my!=seq){if(leaf==L)leafOff();return}
  leafOff();drop(k);n.gone=0;
  await rise(n,.40);if(my!=seq||busy!==me)return;busy=0;act('evsturn')}
 async function libTake(){const me=busy={},my=seq,k=cards.find(q=>!q.gone);if(!k)return;btns([]);say(C.ttl,'');await toDeck(k);if(my!=seq)return;await libOut();if(my!=seq||busy!==me)return;busy=0;act('evstake')}
 const libOut=()=>{cue('lib.out','smoke',{d:.7});V.set({...camRest(),z:.04});tw(V.om,{brk:1},.35,'out').then(()=>tw(V.om,{brk:0},2.4,'io'));return tw(V.om,{mist:0},.65,'out')};
 function libDark(quick){mode('rest');cards.forEach(k=>{k.gone=0});gather();cap.innerHTML='';V.set({...camRest(),z:.04},quick);if(quick||V.om.mist<.2)V.om.mist=0;else libOut();say(C.ttl,G.hubMsg||'The lamp has burned out');btns([back_('This place closes behind you')])}
 // ---- the Occultist ----
 // X: where the three things lie; Y: the line they lie on; top: the far edge of his table; eyes: see EYE in finds.js
 const OCR={ody:{X:[500,1560,2470],Y:1180},odin:{X:[600,1420,2500],Y:1200},wukong:{X:[600,1640,2520],Y:1262}};
 // w: how wide it lies there; sy: how flat; r: turned; cy: what point of it stands on the line; ar: height to width
 const RO={ink:{w:330,sy:.86,ar:.922},twin:{w:430,sy:.52,r:-14,ar:1.096},soul:{w:190,sy:.62,r:76,ar:1.853},pact:{w:170,sy:.94,cy:.66,ar:1.761},unb:{w:430,sy:.60,ar:.928},dem:{w:270,sy:.80,ar:1.307},burn:{w:270,sy:.84,ar:1.014,cy:.56},vein:{w:350,sy:.66,ar:.77,cy:.6},poss:{w:128,sy:.90,r:-24,ar:2.109,cy:.62}};
 Object.assign(EYE,{ody_occult:[.4801,.1693],odin_occult:[.4466,.2565],wukong_occult:[.5052,.2279]});
 let rIt=-1,eyX=0,eyY=0;const bA=()=>[0,.40,.70,1][Object.keys(used().r||{}).length]||0,pics=n=>'*rit_'+n;
 function occSet(){const O=OCR[realm()],K=ritInit(nd());C.ttl=evInfo('occult')[0];C.FY=O.Y;const hw=innerWidth/Math.max(innerWidth/3072,innerHeight/1536)/2.09-270,X=O.X.map(x=>cl(x,1536-hw,1536+hw));C.X=X;C.gap=Math.min(X[1]-X[0],X[2]-X[1])*1.04;rIt=-1;V.om.mist=bA();eyX=eyY=0;
  C.spots=K.map((k,i)=>({id:'w'+i,wi:i,rit:k,X:X[i],Y:O.Y+84,t:RIT[k].n,hit:[[X[i],O.Y,Math.min(270,C.gap*.42),190]],lamp:[X[i],O.Y-30,.42]}));
  K.forEach((k,i)=>{const o=RO[k];obj['w'+i]=img(pics(k),{P:V.world(X[i],O.Y),cx:.5,cy:.5,...o,r:o.r||0,r0:o.r||0,s0:o.sy,sp:(used().r||{})[k]?1:0})})}
 const ritState=s=>{const o=evOpts(nd()).find(x=>x[0]==s.rit)||[],d=(used().r||{})[s.rit];return {off:!!(d||o[4]),sub:d?'It is done':`<u class="mx">${o[2]}</u><q>${o[3]}</q>${o[4]?`<s>${o[4]}</s>`:''}`}};
 function ritUse(i){const k=C.spots[i].rit;rIt=i;cue('occ.pick','click');const o=obj['w'+i];gaze();mkey='';act('evs'+k);if(o&&G.evs)o.up=0}
 // his eye follows what you do
 function occFrame(dt){const e=EYE[kk_()],p=at_(e),q=hs&&hs.P?V.proj(hs.P):ptr||[V.W/2,V.H*.9],x=cl((q[0]-p[0])/(V.W*.45),-1,1),y=cl((q[1]-p[1])/(V.H*.55),-1,1),a=1-Math.exp(-dt*7);eyX=lerp(eyX,V.still?0:x,a);eyY=lerp(eyY,V.still?.6:y,a);V.sky=eyX;V.trail=eyY;if(V.fire&&V.fire.occ)V.fire.P=V.world(V.fire.X,V.fire.Y);cards.forEach(k=>{if(k.chn)chainPut(k)})}
 const occHome=()=>C.X.forEach((X,i)=>{const o=obj['w'+i];if(!o)return;behind(o);const sp=(used().r||{})[C.spots[i].rit]?1:0;o.lit=0;o.e.style.zIndex='';o.sp=sp;if(o.P){if(o.o<1)tw(o,{o:1},.3,'io');return}const a=V.proj(V.world(X,C.FY)),y=o.y;if(o.o<.1){Object.assign(o,{x:a[0],y:a[1],k:a[2],q:1,sy:o.s0,r:o.r0});tw(o,{o:1},.4,'io').then(()=>{o.P=V.world(X,C.FY)});return}tw(o,{x:a[0],k:a[2],q:1,r:o.r0,sy:o.s0,o:1},.42,'io',0,k=>{o.y=lerp(y,V.proj(V.world(X,C.FY))[1],E.io(k))}).then(()=>{o.P=V.world(X,C.FY)})});
 function occRest(fr){mode('rest');mkey='';rIt=-1;cards.forEach(k=>{k.gone=0});gather();cap.innerHTML='';if(V.fire){V.fire.p=0;const F_=V.fire;tw(F_,{A:0},.3,'io').then(()=>{if(V.fire==F_)V.fire=null})}V.set(camRest());$('.st').classList.remove('bigl');occHome();if(fr)V.om.mist=bA();paintSpots();say(C.ttl,G.hubMsg||(used().t?'He has nothing more for you':evInfo('occult')[1]));btns([back_(used().t?'This place closes behind you':'You can come back')])}
 // the thing is taken up from the table and stands before you
 const upObj=(o,to,d)=>{if(!o)return Promise.resolve();if(o.P){const p=o.at||V.proj(o.P);Object.assign(o,{x:p[0],y:p[1]-(o.up||0),k:p[2],P:null,up:0})}o.lit=1;o.e.style.zIndex=5;return tw(o,{k:1,sy:1,r:0,...to},d||.40,'io')};
 // what it costs: max life goes out of the world as colour, and does not come back
 async function occPay(g,X_){const X={max:ritCost(g)},p=G.p,o=V.om,my=seq,st=$('.st'),t=X_||[1536,OCR[realm()].Y];V.fd.X[0]=t[0]/3072;V.fd.X[1]=t[1]/1536;st.classList.add('bigl');gaze();
  {const m=p.max-X.max;cue('occ.max','hurt',{d:.85});count('.mx',p.max,m,.70,.08);if(p.life>m)count('.n2 em',p.life,m,.70,.08);wait(60).then(()=>{bump('n2');if(my==seq)shake()});await tw(o,{dark:1},.42,'out')}
  if(my!=seq)return;st.classList.remove('bigl')}
 // afterwards it has soaked into the wood
 const occSoak=()=>{const o=V.om,n=[0,.40,.70,1][Math.min(3,Object.keys(used().r||{}).length+1)];tw(o,{dark:0},.8,'io');if(o.face>0)tw(o,{mist:n},.35,'io').then(()=>tw(o,{face:0},.4,'io'));else tw(o,{mist:n},.8,'io')};
 const occEnd=(b,my,me)=>{if(my!=seq||busy!==me)return;occSoak();busy=0;mkey='';act(b)};
 const NOPE={ink:'This card cannot be upgraded',twin:'A curse cannot be copied',soul:'Only an army member can do this',pact:'This card cannot be bound',burn:'Rare and Legendary cards only',poss:'Only an army member can be taken',unb:true};
 const occBack=['Back',()=>{snd('click');mkey='';act('evb')}];
 function occ_(){const S=G.phase=='evt'?G.evs:null,fr=fresh;fresh=0;if(!S||!RIT[S.g]){occRest(fr);return}const g=S.g,X=RIT[g],i=C.spots.findIndex(s=>s.rit==g);rIt=i;lifted=-1;
  const price=S.paid?'The price is paid':`You pay ${ritPrice(g)}`+(innerHeight<=520?'. '+X.t:'');
  if(S.k=='oy'){veinAsk(price);return}if(S.k=='od'){demons(price);return}if(S.k=='ou'){inkTwo(S,price);return}
  const v=g=='soul'&&S.sel.length?G.p.recs[S.sel[0]]:null;
  rows('oc'+g,{t:v?'Who takes in the power and health of '+D[v.id][0]+'?':X.q,s:price,sel:S.sel,no:r=>X.ok(r)?0:NOPE[g],
   pick:k=>{if(g=='ink'||g=='unb'||g=='soul'&&(!S.sel.length||S.sel[0]==k.i)){snd('click');act('evc'+k.i);return}RITE[g](k,S).catch(fail)},
   b:[...(g=='unb'&&S.sel.length?[['Be rid of '+(S.sel.length>1?'them':'it'),()=>RITE.unb(null,S).catch(fail),1]]:[]),occBack]})}
 const begin=()=>{btns([]);cap.innerHTML='';say(RIT[G.evs.g].n,'');cards.forEach(k=>{k.hot=0;k.up=0});return [busy={},seq,obj['w'+rIt]]},stage=s=>V.set({...camRest(),z:.10,oy:C.cam.oy+20,s:1.08,dim:.12,b:.4,...s});
 const OW=()=>V.H*.50/1.404,recard=(k,c)=>{k.c=c;const f=k.el.querySelector('.fr .cd');if(f)f.outerHTML=card(c,'v:0');fit(k)};
 // blood runs down over a card, and off it
 async function smear(k,mid,d){const e=document.createElement('div');e.className='bld';k.el.querySelector('.fr').appendChild(e);const n=72,a_=Math.random()*9,ph=Array.from({length:n+1},(_,i)=>.17*Math.pow(.5+.5*Math.sin(i*.52+a_),3)+.13*Math.pow(.5+.5*Math.sin(i*.31+a_*2),4)+.02*Math.sin(i*.9)-.06),ed=(q,m)=>ph.map((h,i)=>[i/n*100,cl(q*1.45-.22+h*m,0,1)*100]),P=L=>L.map(p=>p[0].toFixed(1)+'% '+p[1].toFixed(1)+'%').join(),o={v:0};
  await tw(o,{v:1},d,'io',0,(_,q)=>{e.style.clipPath=`polygon(0 0,100% 0,${P(ed(q.v,1).reverse())})`});if(mid)mid();o.v=0;await tw(o,{v:1},d*1.1,'io',0,(_,q)=>{e.style.clipPath=`polygon(${P(ed(q.v,1.5))},100% 100%,0 100%)`});e.remove()}
 // a chain over a card: two halves that spring apart when it is struck
 const chain_=k=>{k.chn=[0,1].map(i=>{const e=new Image();e.src=PLDIR+'bind_chain.webp';e.className='bnd ever chn';e.draggable=false;e.style.clipPath=i?'inset(-20% -9% -20% 49.6%)':'inset(-20% 49.6% -20% -9%)';crd.appendChild(e);return {e,x:0,y:0,r:0,o:0}})};
 const chainPut=k=>k.chn.forEach((c,i)=>{const w=k.w*1.42,h=w*.17;c.e.style.width=w+'px';c.e.style.height=h+'px';c.e.style.zIndex=k.z+2;c.e.style.opacity=c.o*k.o;c.e.style.transformOrigin='50% 50%';c.e.style.transform=`translate(${(k.x-w/2+c.x).toFixed(1)}px,${(k.y-h/2+c.y).toFixed(1)}px) rotate(${(-17+c.r).toFixed(1)}deg)`});
 const front=(o,z)=>{if(o){crd.appendChild(o.e);o.e.style.zIndex=z||60}},behind=o=>{if(o&&o.e.parentNode!=V.layer)V.layer.appendChild(o.e)};
 // the Open Vein asks first: nothing is chosen, so the knife itself is held out
 function veinAsk(price){if(mkey=='oy')return;mkey='oy';mode('one');clear();cap.innerHTML='';stage({dim:.34,b:1.2});const o=obj['w'+rIt];cue('occ.lift','slide',{d:.4});front(o);upObj(o,{x:V.W/2,y:V.H*.48,q:V.W*.30/o.w},.42);say(RIT.vein.n,RIT.vein.t+'. '+price);btns([['Cut the vein',()=>RITE.vein().catch(fail),1],occBack])}
 const clone=r=>JSON.parse(JSON.stringify(r));
 const RITE={
  // the card goes into the coals, and three others come up out of the ash
  async burn(k){const [me,my,o]=begin(),L=burnPlan(k.i),cx=V.W/2,cy=V.H*.60;sendOff(k);k.gone=1;k.z=30;stage();cue('occ.lift','slide',{d:.4});await Promise.all([upObj(o,{x:cx,y:V.H*.70,q:V.H*.46/o.ar/o.w},.42),tw(k,{x:cx,y:V.H*.27,w:OW()*.78,rz:0,gl:0},.40,'io'),occPay('burn')]);if(my!=seq)return;
   cue('occ.burn','smoke',{d:.8});await tw(k,{y:cy,w:k.w*.36,heat:1,rz:12},.62,'in',0,()=>{if(!V.still&&Math.random()<.6)V.burst(k.x,k.y,2,260)});drop(k);shake();cue('forge.melt','hit');V.burst(cx,cy,120,900,0);if(my!=seq)return;
   const at=row(L.length,.44,.50),Q=L.map((x,j)=>{const to=at(j),r=clone(x.r),q=add(mk(r.id,r),{x:cx,y:cy,w:to.w*.2,heat:1,rz:(j-1)*16,z:31+j,gone:1});return tw(q,{x:to.x,w:to.w,rz:0,heat:0},.60,'out',j*.12,p=>{q.y=lerp(cy,to.y,E.out(p))-Math.sin(PI*p)*V.H*.08}).then(()=>{KO[x.o][1](r);r.k++;recard(q,mk(r.id,r));cue('altar.changed','chime');V.burst(q.x,q.y,46,480,0);return tw(q,{gl:.35},.2,'out')}).then(()=>q)});
   const C_=await Promise.all(Q);await wait(1100);if(my!=seq)return;tw(o,{y:V.H*1.5,o:0},.4,'in');await Promise.all(C_.map((q,j)=>tw(q,{...deckAt(),o:.3,gl:0},.34,'in',j*.06).then(()=>drop(q))));bump('n3');occEnd('evc'+k.i,my,me)},
  // you are cut once, and it stays open
  async vein(){const [me,my,o]=begin(),om=V.om;stage();const pay=occPay('vein');cue('occ.blood','hurt',{d:.75});tw(om,{brk:1},.18,'out').then(()=>tw(om,{brk:0},.75,'io'));shake();V.burst(V.W/2,V.H*.48,60,520,0);await Promise.all([pay,tw(om,{face:1},.80,'io')]);if(my!=seq)return;tw(o,{o:0,y:V.H*.62},.4,'in');await wait(260);occEnd('evk',my,me)},
  // the doll looks at your army member, and something else looks back
  async poss(k){const [me,my,o]=begin();sendOff(k);k.gone=1;k.z=30;stage();cue('occ.lift','slide',{d:.4});await Promise.all([upObj(o,{x:V.W*.32,y:V.H*.50,q:V.H*.62/o.ar/o.w},.42),tw(k,{x:V.W*.64,y:V.H*.48,w:OW(),rz:0,gl:0},.40,'io'),occPay('poss')]);if(my!=seq)return;
   cue('occ.melt','smoke',{d:.7});await tw(k,{heat:1},.60,'in',0,p=>{k.rz=V.still?0:Math.sin(p*40)*3*p;if(!V.still&&Math.random()<.5)V.spark(lerp(o.x,k.x,Math.random()),V.H*(.44+Math.random()*.08),260,(Math.random()-.5)*60,.5,300,2.2)});k.rz=0;await tw(k,{ry:90},.16,'in');recard(k,mk(nd().pd));shake();cue('occ.answer','hurt');V.burst(k.x,k.y,110,820,0);k.ry=-90;tw(o,{o:0,y:V.H*.62},.4,'in');await tw(k,{ry:0,heat:0,gl:.6,x:V.W/2,w:OW()*1.12},.42,'out');await wait(1100);if(my!=seq)return;await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');occEnd('evc'+k.i,my,me)},
  // your card looks into the bloody mirror, and what looks back steps out
  async twin(k){const [me,my,o]=begin();sendOff(k);k.gone=1;k.z=30;stage();const w=V.H*.62,mx=V.W*.655,my_=V.H*.55;cue('occ.lift','slide',{d:.4});const lift=upObj(o,{x:mx,y:my_,q:w/o.w},.42);await Promise.all([lift,tw(k,{x:V.W*.30,y:V.H*.47,w:OW(),rz:0},.40,'io'),occPay('twin')]);if(my!=seq)return;
   const gl=[mx+(.366-.5)*w,my_+(.340-.5)*w*o.ar,w*.292];cue('mirror.wake','chime',{d:.5});await tw(k,{x:V.W*.31,ry:-32},.22,'io');const q=add(k.c,{x:gl[0]+18,y:gl[1],w:k.w*.80,ry:32,o:0,z:29,gone:1}),el=()=>{q.clip=`ellipse(${gl[2]}px ${gl[2]}px at ${gl[0]}px ${gl[1]}px)`};q.el.classList.add('mir');el();await tw(q,{o:.9,x:gl[0]},.36,'io',0,el);await wait(120);if(my!=seq)return;
   q.clip=null;q.z=32;shake();cue('mirror.step','slide',{d:.44});V.burst(gl[0],gl[1],46,520,0);tw(o,{y:V.H*1.6,r:30},.5,'in');await Promise.all([tw(q,{x:V.W*.635,y:V.H*.47,w:OW(),ry:0,o:1},.44,'out',0,p=>{if(p>.10)q.el.classList.remove('mir')}),tw(k,{x:V.W*.365,ry:0},.40,'io')]);await wait(420);if(my!=seq)return;const d=deckAt();tw(k,{...d,o:.3},.34,'in');await tw(q,{...d,o:.3},.34,'in',.08);drop(k);drop(q);bump('n3');o.o=0;occEnd('evc'+k.i,my,me)},
  // one is melted down into the wax, and the wax runs into the other
  async soul(k,S){const [me,my,o]=begin(),v=cards.find(q=>q.i==S.sel[0]&&!q.gone),vr=G.p.recs[S.sel[0]],kr=G.p.recs[k.i];if(!v)return fail('soul');cards.filter(q=>q!=k&&q!=v).forEach((q,i)=>{q.gone=1;tw(q,{...deckAt(),o:.2,rz:0},.30,'in',i*.006).then(()=>drop(q))});v.gone=k.gone=1;v.z=30;k.z=31;stage();const h=V.H*.60,cx=V.W/2;
   cue('occ.lift','slide',{d:.4});await Promise.all([upObj(o,{x:cx,y:V.H*.50,q:h/o.ar/o.w},.42),tw(v,{x:V.W*.225,y:V.H*.47,w:OW()*.92,rz:0,gl:0},.40,'io'),tw(k,{x:V.W*.775,y:V.H*.47,w:OW()*.92,rz:0,gl:0},.40,'io'),occPay('soul')]);if(my!=seq)return;
   cue('occ.melt','smoke',{d:.7});const y0=v.y,x0=v.x;await tw(v,{w:v.w*.30,heat:1,rz:16},.62,'in',0,q=>{const e=E.in(q);v.x=lerp(x0,cx-h*.09,e);v.y=lerp(y0,V.H*.44,e)-Math.sin(PI*q)*V.H*.06;if(!V.still&&Math.random()<.5)V.burst(v.x,v.y,2,260)});drop(v);shake();cue('occ.soul','hit');V.burst(cx,V.H*.45,70,620,0);if(my!=seq)return;
   // the wax gives way and runs across
   const c=mk(vr.id,vr),r2={...kr,a:kr.a+c.a,d:kr.d+c.d};tw(o,{sy:.16,q:o.q*1.25,y:V.H*.76,o:.0},.62,'in');const s={v:0};tw(s,{v:1},.5,'io',0,q=>{if(!V.still)for(let i=0;i<3;i++){const t=cl(q-Math.random()*.2);V.spark(lerp(cx,k.x,t),V.H*.46-Math.sin(PI*t)*V.H*.10+(Math.random()-.5)*26,(Math.random()-.5)*90,(Math.random()-.5)*90,.5,400,2.2)}});await wait(380);await tw(k,{gl:1,ry:180},.32,'in');recard(k,mk(r2.id,r2));cue('altar.changed','hit');V.burst(k.x,k.y,60,560,0);k.ry=-180;await tw(k,{ry:0},.32,'out');await tw(k,{x:V.W/2,w:OW()*1.1,gl:.3},.30,'io');await wait(420);if(my!=seq)return;await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');occEnd('evc'+k.i,my,me)},
  // the bone stamp comes down on the price of the card
  async pact(k){const [me,my,o]=begin();sendOff(k);k.gone=1;k.z=4;const r=G.p.recs[k.i];stage();const w=OW()*1.12,S_=V.H*.44/o.ar/o.w;cue('occ.lift','slide',{d:.4});const lift=upObj(o,{x:V.W*.70,y:V.H*.40,q:S_},.42);front(o);await Promise.all([lift,tw(k,{x:V.W*.47,y:V.H*.50,w,rz:0},.40,'io'),occPay('pact')]);if(my!=seq)return;
   const tx=k.x+w*.405,ty=k.y-w*.702+w*.105,y1=V.H*.02;await tw(o,{x:tx,y:ty-V.H*.24,r:-6},.24,'out');cue('occ.stamp','hit');await tw(o,{y:ty-o.w*S_*o.ar*(.80-o.cy),r:0},.10,'in');shake();recard(k,mk(r.id,{...r,bl:1}));V.burst(tx,ty,90,700,0);cue('forge.strike','hit');tw(k,{y:k.y+V.H*.012},.05,'out').then(()=>tw(k,{y:V.H*.50},.12,'io'));await wait(260);if(my!=seq)return;
   tw(o,{y:-V.H*.5,x:tx+V.W*.10,r:14},.42,'in').then(()=>{o.o=0});await tw(k,{x:V.W/2,gl:.25},.42,'io');await wait(560);if(my!=seq)return;await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');occEnd('evc'+k.i,my,me)},
  // they are chained to you; the hammer sets you free
  async unb(_,S){const [me,my,o]=begin(),L=cards.filter(q=>S.sel.includes(q.i)&&!q.gone);cards.filter(q=>!L.includes(q)).forEach((q,i)=>{q.gone=1;tw(q,{...deckAt(),o:.2,rz:0},.30,'in',i*.006).then(()=>drop(q))});stage();const at=row(L.length,.50,.54);cue('occ.lift','slide',{d:.4});L.forEach((k,i)=>{k.gone=1;k.z=20+i;chain_(k)});tw(o,{o:0},.25,'io');
   await Promise.all([...L.map((k,i)=>tw(k,{...at(i),rz:0,gl:0},.40,'io')),occPay('unb')]);if(my!=seq)return;cue('occ.chain','hit');await Promise.all(L.flatMap(k=>k.chn.map(c=>tw(c,{o:1},.16,'io'))));
   const hw=V.H*.62,H_=obj.hamm=img(pics('hamm'),{x:V.W,y:V.H*1.2,k:1,w:hw,cx:.03,cy:.97,ar:.892,r:40,lit:1,sy:1});front(H_);
   for(const [i,k] of L.entries()){const bx_=k.x-hw*.78,by=k.y+hw*.80;if(i)await tw(H_,{x:bx_,y:by,r:-46},.24,'io');else{Object.assign(H_,{x:bx_-V.W*.1,y:V.H*1.35,r:-60});await tw(H_,{x:bx_,y:by,r:-46},.30,'out')}cue('forge.raise',0);await wait(60);await tw(H_,{r:4},.11,'in');if(my!=seq)return;shake();cue('occ.break','hit');V.burst(k.x,k.y,120,980,0);
    k.chn.forEach((c,j)=>tw(c,{x:(j?1:-1)*V.W*.20,r:(j?1:-1)*70,o:0},.55,'out',0,q=>{c.y=V.H*(.9*q*q-.22*q)}));
    // the card itself is broken in two
    const hv=[0,1].map(j=>{const q=add(k.c,{x:k.x,y:k.y,w:k.w,z:k.z,gone:1});q.el.style.clipPath=j?'polygon(100% 0,100% 100%,46% 100%,58% 78%,41% 60%,57% 41%,44% 22%,55% 0)':'polygon(0 0,55% 0,44% 22%,57% 41%,41% 60%,58% 78%,46% 100%,0 100%)';return q});k.o=0;hv.forEach((q,j)=>{const x=q.x,y=q.y;tw(q,{rz:(j?1:-1)*44,heat:.8},.75,'lin',0,z=>{q.x=x+(j?1:-1)*V.W*.10*z;q.y=y+V.H*(1.25*z*z-.12*z)}).then(()=>drop(q))});tw(H_,{r:-20},.20,'out');await wait(240)}
   await tw(H_,{x:-V.W*.4,y:V.H*1.5,r:-80},.36,'in');H_.e.remove();delete obj.hamm;if(my!=seq)return;await wait(200);L.forEach(k=>{k.chn.forEach(c=>c.e.remove());k.chn=null;drop(k)});bump('n3');occEnd('evk',my,me)}};
 // Blood Ink: two ways to write it, twice
 function inkTwo(S,price){const id='ou'+S.i+S.n+S.o.join();if(mkey==id)return;mkey=id;const r=G.p.recs[S.i],src=cards.find(k=>k.i==S.i&&!k.gone),f=src?{x:src.x,y:src.y,w:src.w}:deckAt();sendOff(src);if(src)drop(src);mode('one');cap.innerHTML='';stage({dim:.40,b:1.4});const o=obj['w'+rIt];if(o&&S.paid&&!o.P)tw(o,{y:V.H*1.4,o:0},.3,'in');
  say((S.paid?'Once more: ':'Write on ')+D[r.id][0],price);const at=row(2,.47,.54),mkc=o=>{const q=JSON.parse(JSON.stringify(r));KO[o][1](q);q.k++;return mk(r.id,q)};
  S.o.forEach((o,j)=>{const to=at(S.o.length>1?j:.5),k=add(mkc(o),{...f,z:21+j,j,gl:.4});tw(k,{...to,gl:0},.42,'out',.05).then(()=>{k.hot=1;k.up=1});k.el.tabIndex=0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label',koLabel(o,mk(r.id,r)));k.fn=k=>inkDo(k,S).catch(fail);const s=document.createElement('div');s.className='pcl';s.textContent=koLabel(o,mk(r.id,r));s.style.left=to.x+'px';s.style.top=(to.y+to.w*.702+10)+'px';cap.appendChild(s)});btns(S.paid?[]:[occBack])}
 async function inkDo(k,S){const [me,my,o]=begin(),r=G.p.recs[S.i],nw=k.c;cards.filter(x=>x!=k).forEach(x=>{x.gone=1;tw(x,{o:0,w:x.w*.6},.28,'in').then(()=>drop(x))});k.gone=1;recard(k,mk(r.id,r));stage({dim:.16});const w=OW()*1.05,b=V.H*.40;Object.assign(o,{o:1});const go=[tw(k,{x:V.W/2,y:V.H*.53,w,rz:0,gl:0},.36,'io'),upObj(o,{x:V.W*.5-w*1.05,y:V.H*.36,q:b/o.w,r:0},.42)];front(o);if(!S.paid)go.push(occPay('ink'));cue('occ.lift','slide',{d:.4});await Promise.all(go);if(my!=seq)return;
  // the bowl is tipped over it
  cue('occ.pour','swing',{d:.8});tw(o,{r:72,x:V.W*.5-w*.36,y:V.H*.27},.34,'io');await wait(200);await smear(k,()=>{recard(k,nw);cue('altar.changed','chime')},.42);if(my!=seq)return;await tw(o,{r:0,x:-V.W*.25,o:0},.30,'in');k.gl=0;await tw(k,{gl:.35,y:V.H*.47},.24,'out');await wait(180);if(my!=seq||busy!==me)return;
  // is this the last of it? The rules say so after the second time, or when nothing more can be written
  if(S.n>1){k.gone=0;k.i=S.i;busy=0;mkey='';occSoak();act('evu'+k.j);return}
  await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');occEnd('evu'+k.j,my,me)}
 // the Summoning: three of them come up out of the coals
 function demons(price){if(mkey=='od')return;mkey='od';const me=busy={},my=seq,o=obj['w'+rIt],X=C.X[rIt],Y=C.FY;mode('pick');clear();cap.innerHTML='';btns([]);say('Which one do you call?',price);stage({ox:(X-1536)*.35,dim:.30,b:1});V.fire={X,Y:Y+20,W:760,hw:.17,p:1.15,sm:4,occ:1,pre:20};cue('occ.summon','smoke',{d:.9});shake();
  const at=row(nd().dem.length,.47,.54),a=()=>V.proj(V.world(X,Y-60));Promise.all(nd().dem.map((id,i)=>{const p=a(),to=at(i),k=add(mk(id),{x:p[0],y:p[1],w:to.w*.2,heat:1,rz:i?24:-24,ry:150,z:20+i});k.j=i;let g=0;return tw(k,{x:to.x,w:to.w,rz:0,ry:0},.62,'out',.16+i*.20,q=>{if(!g){g=1;V.burst(a()[0],a()[1],60,820);cue('forge.rise','smoke',{i})}k.y=lerp(a()[1],to.y,E.out(q))-Math.sin(PI*q)*V.H*.10}).then(()=>tw(k,{heat:0},.55,'io')).then(()=>{k.hot=1;k.up=1;k.el.tabIndex=0;k.el.setAttribute('role','button');k.el.setAttribute('aria-label',D[id][0]);k.fn=q=>callUp(q).catch(fail)})})).then(()=>{if(my!=seq||busy!==me)return;busy=0;if(V.fire)V.fire.p=.55;btns([occBack])}).catch(fail)}
 async function callUp(k){const [me,my,o]=begin(),X=C.X[rIt],Y=C.FY;if(V.fire)V.fire.p=1.3;k.gone=1;k.z=30;const other=cards.filter(q=>q!=k&&!q.gone),a=V.proj(V.world(X,Y-40));other.forEach(q=>{q.gone=1;const y=q.y;tw(q,{x:a[0],w:q.w*.22,heat:1,rz:50,ry:120},.52,'in',.12,z=>{q.y=lerp(y,a[1],E.in(z))-Math.sin(PI*z)*70}).then(()=>{V.burst(a[0],a[1],50,700);cue('forge.melt',0);drop(q)})});
  await Promise.all([occPay('dem',[X,Y+60]),tw(k,{x:V.W/2,y:V.H*.47,w:OW()*1.12,gl:.8},.45,'out')]);if(my!=seq)return;shake();cue('occ.answer','hurt');await tw(k,{gl:1},.12,'out');await tw(k,{gl:.3},.4,'io');if(my!=seq)return;await tw(k,{...deckAt(),o:.3,gl:0},.34,'in');drop(k);bump('n3');occEnd('evp'+k.j,my,me)}
