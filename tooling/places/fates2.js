 /* ---- the Fates in the other lands ---- part of places.js, read just before events2.js.
    Odin: the names of the first two Norns are cut into a root of the World Tree; a knife cuts them deeper, carves four more, or scrapes them off.
    Wukong: the clerk's open register; a brush rings your name in red, writes a line in, or strikes one out.
    Runes and brush writing are drawn here, never painted into the picture, so words and order can be changed freely. The rules are in patch_events2. */
 let fw=null;
 // runes as strokes in a box 1 wide, 1 high
 const S_=[[.2,0],[.2,1]],RUNE={u:[[[.15,1],[.15,0],[.85,.35],[.85,1]]],r:[S_,[[.2,0],[.8,.25],[.2,.5],[.88,1]]],th:[S_,[[.2,.22],[.8,.5],[.2,.78]]],w:[S_,[[.2,0],[.8,.25],[.2,.5]]],e:[[[.1,1],[.1,0],[.5,.35],[.9,0],[.9,1]]],a:[S_,[[.2,0],[.85,.32]],[[.2,.32],[.85,.64]]],n:[[[.5,0],[.5,1]],[[.15,.35],[.85,.65]]],d:[[[.1,0],[.1,1],[.9,0],[.9,1],[.1,0]]],i:[[[.5,0],[.5,1]]],g:[[[.1,0],[.9,1]],[[.9,0],[.1,1]]],f:[S_,[[.2,.35],[.85,.02]],[[.2,.66],[.85,.32]]]};
 // the words on the root: [rune, X]; Y and height are the same for all
 const RW={sell:[['u',430],['r',565],['th',700]],tight:[['w',1070],['e',1190],['r',1315],['th',1430],['a',1545],['n',1655],['d',1770],['i',1880]],weave:[['g',2260],['i',2370],['f',2480],['u',2600]]},RY=1120,RH=150,RB=88;
 // The cuts are made in the painting itself: its own wood is taken pixel by pixel, given a V-shaped groove and lit from above like the rest of the picture,
 // then put back (V.mend). So grain, camera, lamp and shade all run through the runes; nothing lies on top.
 const rnd=(a,b)=>{const v=Math.sin(a*12.9898+b*78.233)*43758.5453;return v-Math.floor(v)},
  vno=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);return lerp(lerp(rnd(i,j),rnd(i+1,j),a),lerp(rnd(i,j+1),rnd(i+1,j+1),a),b)};
 const AGED=9.5,SX=[330,810],RSH=236,RSY=1080;   // where the scraper goes; the strip of root the runes are cut in
 // a word is one piece of wood. Every straight line is a cut of its own: set in hard, drawn out to a point, a little past the corner
 function runeMk(L){let t=0;const cuts=[];for(const [r,X] of L){const tl=(rnd(X,1)-.5)*.10,hs=.93+rnd(X,2)*.13,dy=(rnd(X,3)-.5)*10,P=q=>{const x=(q[0]-.5)*RB,y=(q[1]-.5)*RH*hs;return [X+x-y*tl+(rnd(X+q[0]*9,q[1]*7+4)-.5)*5,RY+RH/2+dy+y+x*tl+(rnd(X+q[0]*5,q[1]*3+6)-.5)*5]};
   for(const s of RUNE[r])for(let i=1;i<s.length;i++){const a=P(s[i-1]),b=P(s[i]),l=Math.hypot(b[0]-a[0],b[1]-a[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=3+rnd(X+i,8)*5;
    const c={a:[a[0]-u[0]*2,a[1]-u[1]*2],u,l:l+2+o,w:.86+rnd(X+i,9)*.3,t0:t};t+=c.l/RH+.10;cuts.push(c)}}
  const x0=Math.max(0,L[0][1]-110),W=Math.min(3072-x0,L[L.length-1][1]+110-x0);return {x0,W,cuts,T:t}}
 // the wood under a word, and how its grain pulls the knife about
 function wood(r){const W=r.W,c=document.createElement('canvas');c.width=W;c.height=RSH;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(fw.im,r.x0,RSY,W,RSH,0,0,W,RSH);const q=x.getImageData(0,0,W,RSH);r.b=q.data;r.o=new Uint8ClampedArray(q.data);r.g=new Float32Array(W*RSH*2);r.d=new Float32Array(W*RSH);r.f=new Float32Array(W*RSH);
  for(let j=0,i=0;j<RSH;j++)for(let k=0;k<W;k++,i++){const X=r.x0+k,Y=RSY+j;r.g[i*2]=vno(X/34,Y/4.5)*.6+vno(X/9,Y/2.2)*.4-.5;r.g[i*2+1]=vno(X/23,Y/17)*.7+vno(X/8,Y/6)*.3-.5}}
 // cut the columns xa..xb: go = how far the knife has come, hw = half the width of a cut, fr = how fresh the wood in it is (0 old and dark), sc = how far the scraper has come
 // (over = the word stands there already, old, and is being cut deeper)
 function cut(r,xa,xb,go,HW,fr,sc,over){if(!r.b)wood(r);const {b:B,o:O,g,d,f:F,W}=r;xa=Math.max(0,Math.floor(xa));xb=Math.min(W-1,Math.ceil(xb));for(let j=0;j<RSH;j++)d.fill(0,j*W+xa,j*W+xb+1);
  for(const [go_,hw,fr_] of over?[[1e9,AGED,0],[go,HW,fr]]:[[go,HW,fr]])for(const c of r.cuts){const L=Math.min(c.l,(go_-c.t0)*RH);if(L<=1)continue;const ex=c.a[0]+c.u[0]*L,ey=c.a[1]+c.u[1]*L,m=hw*1.5+9,
    x0=Math.max(xa,Math.floor(Math.min(c.a[0],ex)-m-r.x0)),x1=Math.min(xb,Math.ceil(Math.max(c.a[0],ex)+m-r.x0)),y0=Math.max(0,Math.floor(Math.min(c.a[1],ey)-m-RSY)),y1=Math.min(RSH-1,Math.ceil(Math.max(c.a[1],ey)+m-RSY));
   for(let j=y0;j<=y1;j++)for(let k=x0;k<=x1;k++){const i=j*W+k,X=r.x0+k+(g[i*2+1]*.30+g[i*2]*.16)*hw-c.a[0],Y=RSY+j+g[i*2+1]*hw*.22-c.a[1],s=X*c.u[0]+Y*c.u[1],q=Math.abs(Y*c.u[0]-X*c.u[1]);if(s<-9||s>L+9)continue;
    const w=hw*c.w*Math.min(1,.45+Math.max(0,s)/12,.16+Math.max(0,L-s)/30),e=s<0?Math.hypot(q,s):s>L?Math.hypot(q,s-L):q,v=e<w?w-e:-1.5*Math.exp(-(e-w)/2.6)*(w/hw);
    if(v>0?v>d[i]:d[i]<=0&&v<d[i]){d[i]=v;F[i]=fr_}}}
  for(let j=0;j<RSH;j++)for(let k=xa;k<=xb;k++){const i=j*W+k,p=i*4;let R=B[p],G_=B[p+1],Q=B[p+2],f=1;
   if(sc>0){const X=r.x0+k,Y=RSY+j,n=g[i*2],ed=Math.min((X-SX[0]+n*70)/34,(SX[1]-X+n*70)/34,(Y-1098+n*26+10*Math.sin(X/47))/13,(1290+12*Math.sin(X/61+1)-Y+n*26)/13),m=cl(ed)*cl((SX[0]-20+sc*(SX[1]-SX[0]+70)-X+n*50)/22);
    if(m>0){f=1-.88*m;const q=Y/31+.35*Math.sin(X/83)+n*.5,z=q-Math.floor(q),sh=.93+.20*z-(z<.10?.24*(1-z/.10):0)+n*.10,l=(R*.35+G_*.5+Q*.15)*.45+44;R=lerp(R,l*1.42*sh,m*.72);G_=lerp(G_,l*1.06*sh,m*.72);Q=lerp(Q,l*.72*sh,m*.72)}}
   if(d[i]){const dx=(d[k<W-1?i+1:i]-d[k?i-1:i])*.5*f,dy=(d[j<RSH-1?i+W:i]-d[j?i-W:i])*.5*f,lt=(-.42*dx-.78*dy+.62)/Math.hypot(dx,dy,1)/.62,dp=Math.max(0,d[i]*f)/10,fr=F[i],a=cl(dp*2.4),
     S=Math.min(1.34,Math.max(.20,lerp(1,lt,.80)))*(1-(.36-.12*fr)*Math.min(1,dp*1.15))*(1+g[i*2]*.34*a);
    R*=S*lerp(1,lerp(.90,1.30,fr),a);G_*=S*lerp(1,lerp(.80,1.16,fr),a);Q*=S*lerp(1,lerp(.72,.92,fr),a)}
   O[p]=R;O[p+1]=G_;O[p+2]=Q}
  V.mend(O,r.x0,RSY,W,RSH);fw.mip=1}
 // cut again only what has changed since the last frame
 function carve(id,go,hw,fr,sc=0,over=0){const r=fw.L[id],q=Math.round(go*r.T*1e3)/1e3,k=[hw.toFixed(1),fr.toFixed(2),over].join(),l=r.l;if(l&&l.k==k&&l.q==q&&l.sc==sc)return;
  let a=0,b=r.W;if(l&&l.k==k){a=1e9;b=-1e9;if(l.q!=q){const lo=Math.min(l.q,q),hi=Math.max(l.q,q);for(const c of r.cuts)if(c.t0<=hi&&c.t0+c.l/RH>=lo-.01){const e=c.a[0]+c.u[0]*c.l;a=Math.min(a,c.a[0]-r.x0-30,e-r.x0-30);b=Math.max(b,c.a[0]-r.x0+30,e-r.x0+30)}}
   if(l.sc!=sc){const f=v=>SX[0]-20+v*(SX[1]-SX[0]+70)-r.x0;a=Math.min(a,f(Math.min(l.sc,sc))-60);b=Math.max(b,f(Math.max(l.sc,sc))+60)}}
  r.l={k,q,sc};if(b>a)cut(r,a,b,q,hw,fr,sc,over)}
 const tipAt=(id,k)=>{const r=fw.L[id],go=k*r.T;for(const c of r.cuts){const q=(go-c.t0)*RH;if(q<=c.l+.10*RH){const l=cl(q/c.l)*c.l;return V.proj(V.world(c.a[0]+c.u[0]*l,c.a[1]+c.u[1]*l))}}return null};
 // little curls of wood that fall
 let CHP=null;const chipTex=()=>CHP||(CHP=[0,1,2].map(i=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.lineCap='round';x.lineWidth=9-i*2;x.strokeStyle='#5a3d22';x.beginPath();x.arc(32,34,14+i*3,.4+i,3.6+i*1.3);x.stroke();x.lineWidth=5-i;x.strokeStyle='#c9a271';x.beginPath();x.arc(31,32,14+i*3,.5+i,3.4+i*1.3);x.stroke();return c}));
 const chips=(p,n,s=1)=>{if(V.still)return;const L=chipTex();for(let i=0;i<n;i++)dst.push({im:L[i%3],x:p[0],y:p[1],vx:(Math.random()-.5)*340*p[2]*s,vy:-(60+Math.random()*260)*p[2]*s,s:(16+Math.random()*22)*p[2]*s,l:0,L:.6+Math.random()*.6,r:Math.random()*7,w:(Math.random()-.5)*14,g:1500*p[2],dr:.6,a:1})};

 // ---- the register: two pages as four corners each, columns read from the right ----
 const PG=[[[1575,548],[2208,540],[2392,1172],[1575,1188]],[[872,532],[1532,548],[1532,1188],[752,1160]]],INKF="'Kaiti SC','STKaiti','KaiTi','BiauKai','DFKai-SB','Songti SC','SimSun','Noto Serif CJK SC',serif";
 // [page, u (0 left..1 right), v of the first sign, size, words, how dark]
 const BKW=[[0,.90,.05,.090,'魂字一千三百五十號',.62],[0,.44,.06,.092,'天產石猴',.60],[0,.27,.06,.092,'該壽三百四十二歲',.60],[0,.10,.06,.092,'水簾洞主',.50],[1,.90,.05,.092,'花果山猴屬之類',.50],[1,.40,.06,.088,'通背猿猴',.34],[1,.25,.10,.088,'赤尻馬猴',.30]],
  BNM=[0,.67,.10,.150,'孫悟空'],BSE=[1,.66,.12,.165,'洪福齊天'],BWE=[1,.085,.07,.120,'再添一紀好運'];
 const bq=(g,u,v)=>{const [a,b,c,d]=PG[g],m=(i)=>lerp(lerp(a[i],b[i],u),lerp(d[i],c[i],u),v);return V.proj(V.world(m(0),m(1)))};
 // one sign, lying in the page; k: how much of it is written
 function sign(x,g,u,v,s,ch,col,k=1){const h=s,w=s*.94,c=bq(g,u,v),a=bq(g,u+w/2,v),b=bq(g,u,v+h/2);x.save();x.transform((a[0]-c[0])/50,(a[1]-c[1])/50,(b[0]-c[0])/50,(b[1]-c[1])/50,c[0],c[1]);if(k<1){x.beginPath();x.rect(-60,-62,120,124*k);x.clip()}x.fillStyle=col;x.font='92px '+INKF;x.textAlign='center';x.textBaseline='middle';x.fillText(ch,0,4);x.restore()}
 const column=(x,[g,u,v,s,t],col,k=1)=>{const n=t.length;for(let i=0;i<n;i++){const q=cl(k*n-i);if(q>0)sign(x,g,u,v+s*(i+.5),s,t[i],col(i),q)}};
 // the wet stroke of a brush along points: many hairs side by side, thick and thin, running dry toward the end
 const HAIR=[...Array(15)].map((_,j)=>{const r=q=>{const v=Math.sin(j*12.9898+q*78.233)*43758.5453;return v-Math.floor(v)};return {o:(j/7-1)*.5,p:r(1)*7,e:Math.abs(j/7-1)>.7?.72+r(2)*.24:.90+r(2)*.14,g:r(3),w:.13+r(4)*.09}});
 function wet_(x,P,k,w,col){const N=P.length-1,m=Math.max(1,Math.floor(N*k));x.save();x.lineCap='round';x.lineJoin='round';for(const pass of[0,1])for(const h of HAIR){if(pass&&h.g<.45)continue;x.strokeStyle=col[pass];x.lineWidth=Math.max(.5,w*h.w*P[0][2]*(pass?.55:1.25));x.beginPath();let up=1;for(let i=0;i<=m;i++){const t=i/N,a=P[Math.max(0,i-1)],b=P[Math.min(N,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,q=w*P[i][2]*(1+.22*Math.sin(t*9+1)+.10*Math.sin(t*23+2))*Math.min(1,.55+t*9)*(1-.45*Math.max(0,t-.8)*5*.8)*(h.o+.05*Math.sin(t*17+h.p));
   if(t>h.e||t>.62&&Math.sin(t*46+h.p*5)>1.25-t*.9*h.g-.25*h.g){up=1;continue}const X=P[i][0]-(b[1]-a[1])/l*q,Y=P[i][1]+(b[0]-a[0])/l*q;up?x.moveTo(X,Y):x.lineTo(X,Y);up=0}x.stroke()}x.restore();return P[m]}
 const ringP=()=>{const [g,u,v,s]=BNM,L=[];for(let i=0;i<=70;i++){const a=-1.9+i/70*6.75,r=1+.05*Math.sin(i*.21);L.push(bq(g,u+Math.cos(a)*.115*r,v+s*1.5+Math.sin(a)*s*1.86*r))}return L},strikeP=()=>{const [g,u,v,s]=BSE,L=[];for(let i=0;i<=50;i++){const t=i/50;L.push(bq(g,u+.012*Math.sin(t*5)+.02*(t-.5),v-.02+t*(s*4+.05)))}return L};

 const FTS={
 odin:{org:[2380,640],spots:[['sell',560,[560,1190,300,190]],['tight',1475,[1475,1190,520,190]],['weave',2430,[2430,1190,320,190]]],LY:1372,FY:1300,lamp:.30,done:'They carve on as if you were never there',rest:{X:905,Y:1215,r:-13},
  set(){const u=used(),f=fw={L:{sell:runeMk(RW.sell),tight:runeMk(RW.tight),weave:runeMk(RW.weave)},sell:u.th=='sell'?1:0,tight:u.th=='tight'?1:0,weave:u.th=='weave'?1:0,run:'',tip:null};const R_=this.rest;obj.tool=img('*ev_knife',{P:V.world(R_.X,R_.Y),w:84,ar:5.4222,cx:.5,cy:.985,r:R_.r});V.fetch('odin_fates').then(q=>{f.im=q[0]}).catch(()=>{})},
  draw(x,hot){const f=fw;if(!f.im)return;carve('sell',1,AGED,0,f.sell);f.tight>0?carve('tight',f.tight,13,.62,0,1):carve('tight',1,AGED,0);
   if(f.weave>0)carve('weave',f.weave,11.5,.70);else{const h=Math.round(hot.weave*5)/2;carve('weave',h?1:0,h||1,.45)}   // under the hand: only a scratch where they would go
   if(f.tight>0&&f.tight<1)f.tip=tipAt('tight',f.tight);else if(f.weave>0&&f.weave<1)f.tip=tipAt('weave',f.weave);if(f.mip){f.mip=0;V.mips()}},
  async do(k,ok){const f=fw,o=obj.tool,go=(X,Y,r)=>{const b=V.proj(V.world(X,Y)),a=o.P?V.proj(o.P):[o.x,o.y,o.k];Object.assign(o,{P:null,x:a[0],y:a[1],k:a[2]});cue('fates.lift','slide',{d:.34});return tw(o,{x:b[0],r,k:b[2]},.34,'io',0,q=>{o.y=lerp(a[1],b[1],q)-Math.sin(PI*q)*V.H*.10})};
   if(k!='sell'){const X=RW[k][0][1];fatCam(k=='tight'?1475:2380,{z:.15,s:1.22,oy:120});await go(X-RB*.3,RY,24);if(!ok())return;cue('fates.cut',0,{d:k=='tight'?1.5:1.7});let c=0;f.tip=null;
    await tw(f,{[k]:.9999},k=='tight'?1.5:1.7,'lin',0,q=>{const t=f.tip;if(t){o.x=t[0];o.y=t[1];o.r=24+Math.sin(q*70)*5;if((c+=1)%5==0)chips(t,1);if(c%14==0)cue('fates.chip')}});if(!ok())return;f[k]=1;f.fl=1;if(k=='tight'){cue('fates.ring','chime',{d:1.6});shake()}else cue('fates.woven','chime');tw(f,{fl:0},1.5,'io');const b=V.proj(V.world(this.rest.X,this.rest.Y));tw(o,{x:b[0],r:this.rest.r},.5,'io',.15).then(()=>{o.P=V.world(this.rest.X,this.rest.Y)});const y=o.y;tw({v:0},{v:1},.5,'io',.15,q=>{if(!o.P)o.y=lerp(y,b[1],q)-Math.sin(PI*q)*V.H*.08})}
   else{fatCam(620,{z:.16,s:1.24,oy:120});await go(400,1110,58);if(!ok())return;cue('fates.scrape','slide',{d:1.15});let c=0;
    await tw(f,{sell:1},1.15,'lin',0,q=>{const s=(q*5)%1,X=360+q*430+(s<.7?s/.7:(1-s)/.3)*70,Y=1105+(s<.7?s/.7:(1-s)/.3)*170,b=V.proj(V.world(X,Y));o.x=b[0];o.y=b[1];o.r=58+s*10;if(s<.7&&(c+=1)%3==0)chips(b,1,1.5)});if(!ok())return;shake();const b=V.proj(V.world(this.rest.X,this.rest.Y)),y=o.y;tw(o,{x:b[0],r:this.rest.r},.45,'io',0,q=>{o.y=lerp(y,b[1],q)-Math.sin(PI*q)*V.H*.08}).then(()=>{o.P=V.world(this.rest.X,this.rest.Y)})}}},
 wukong:{org:[1552,760],spots:[['weave',905,[930,860,230,360]],['sell',1400,[1335,860,190,360]],['tight',2110,[2060,860,260,360]]],LY:1262,FY:1200,lamp:.13,done:'He turns the page as if you were never there',rest:{X:560,Y:1128,r:21},
  set(){const u=used(),R_=this.rest;fw={sell:u.th=='sell'?1:0,tight:u.th=='tight'?1:0,weave:u.th=='weave'?1:0,fl:0,tip:null};obj.tool=img('*ev_brush',{P:V.world(R_.X,R_.Y),w:80,ar:6.0476,cx:.5,cy:.985,r:R_.r})},
  draw(x,hot){const f=fw,ink=a=>()=>`rgba(24,17,14,${a})`;for(const c of BKW)column(x,c,ink(c[5]));const g=Math.max(f.fl,hot.tight*.0);
   column(x,BNM,()=>`rgba(${22+90*f.fl*f.tight|0},14,11,.92)`);column(x,BSE,ink(.86));
   if(f.weave>0){column(x,BWE,()=>f.weave<1?'rgba(20,13,10,.97)':`rgba(${20+150*f.fl|0},${13+88*f.fl|0},${10+20*f.fl|0},.95)`,f.weave);const n=BWE[4].length,q=f.weave*n,i=Math.min(n-1,q|0),z=q-i;f.tip=bq(BWE[0],BWE[1]+Math.sin(z*19)*.035,BWE[2]+BWE[3]*(i+.1+z*.8))}else if(hot.weave>.01)column(x,BWE,ink((hot.weave*.30).toFixed(3)));
   const RD=a=>[`rgba(110,18,12,${a})`,`rgba(178,42,26,${a*.8})`],BK=a=>[`rgba(14,9,8,${a})`,`rgba(34,24,20,${a*.8})`];
   if(f.tight>0)f.tip=wet_(x,ringP(),f.tight,24*(1+.5*f.fl),RD(.94));else if(hot.tight>.01)wet_(x,ringP(),1,17,RD(hot.tight*.34));
   if(f.sell>0)f.tip=wet_(x,strikeP(),f.sell,46,BK(.95));else if(hot.sell>.01)wet_(x,strikeP(),1,34,BK(hot.sell*.26))},
  async do(k,ok){const f=fw,o=obj.tool,P0=k=='tight'?ringP()[0]:k=='sell'?strikeP()[0]:bq(BWE[0],BWE[1],BWE[2]),a=V.proj(o.P);const D={tight:.95,weave:1.8,sell:.42}[k];Object.assign(o,{P:null,x:a[0],y:a[1],k:a[2]});fatCam({tight:1960,weave:1080,sell:1280}[k],{z:.10,s:1.10,oy:-70});cue('fates.lift','slide',{d:.36});
   await tw(o,{x:P0[0],r:26,k:P0[2]},.38,'io',0,q=>{const b=k=='tight'?ringP()[0]:k=='sell'?strikeP()[0]:bq(BWE[0],BWE[1],BWE[2]);o.y=lerp(a[1],b[1],q)-Math.sin(PI*q)*V.H*.10});if(!ok())return;cue('fates.write','slide',{d:D});
   await tw(f,{[k]:.9999},D,k=='sell'?'in':k=='tight'?'io':'lin',0,()=>{const t=f.tip;if(t){o.x=t[0];o.y=t[1];o.r=26+(k=='weave'?Math.sin(T*23)*3:0)}});if(!ok())return;f[k]=1;if(k=='sell'){shake();cue('fates.struck','thud')}else{f.fl=1;tw(f,{fl:0},1.4,'io');cue(k=='tight'?'fates.ring':'fates.woven','chime',{d:1.4});if(k=='tight')shake()}
   const b=V.proj(V.world(this.rest.X,this.rest.Y)),y=o.y;tw(o,{x:b[0],r:this.rest.r},.5,'io',.1,q=>{o.y=lerp(y,b[1],q)-Math.sin(PI*q)*V.H*.10}).then(()=>{o.P=V.world(this.rest.X,this.rest.Y)})}}};
 const ftx=()=>FTS[realm()];
 function fatSet2(){const F=ftx(),o=evOpts(nd());C.gap=820;C.FY=F.FY;C.spots=F.spots.map(([id,X,h])=>({id,evn:1,t:o.find(x=>x[0]==id)[1],X,Y:F.LY,hit:[h],lamp:[X,h[1],F.lamp]}));if(!tcv){tcv=document.createElement('canvas');tcv.className='thr'}V.layer.appendChild(tcv);F.set();try{document.fonts&&document.fonts.load('92px '+INKF,'孫')}catch(e){}}
 function fatFrame2(dt){dustPut(dt);if(!fw||!tcv)return;const w=Math.round(V.W),h=Math.round(V.H);if(tcv.width!=w||tcv.height!=h){tcv.width=w;tcv.height=h}const x=tcv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.clearRect(0,0,w,h);x.lineCap='round';x.lineJoin='round';const hot={sell:0,tight:0,weave:0};for(const s of spots)if(s.id in hot&&!s.off&&view=='rest')hot[s.id]=s.v||0;ftx().draw(x,hot);tcv.style.filter=V.cam.dim>.02?`brightness(${(1-V.cam.dim).toFixed(2)}) blur(${(V.cam.b*.8).toFixed(1)}px)`:''}
 async function fatDo2(k){const o=evOpts(nd()).find(x=>x[0]==k);if(!o||o[4])return;const me=busy={},my=seq,ok=()=>my==seq&&busy===me,a=ftOdds();spotsOff(1);btns([]);say(C.ttl,'');used().th=k;await ftx().do(k,ok);if(!ok())return;
  if(k=='tight'){$('.st').innerHTML='<i class="n1">You go first in your next <em>3</em> fights</i>'+HID;$('.st').classList.add('bigl');bump('n1');await wait(1500)}else{await luck(a,ftPl(k=='weave'?10:-20),.8);await wait(k=='weave'?700:520)}
  if(!ok())return;$('.st').classList.remove('bigl');spotsOff(0);busy=0;act('evs'+k)}
