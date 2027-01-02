/* The Sleeping Monster, painted and moving (Ben, 2026-12-31: "a slow build to see if it was going to wake up"). One canvas over the still picture:
   it breathes, you creep closer, the breath stops, the lid lifts a little; then it sinks again, or it opens and the eye finds you.
   The rules have settled and saved the step before any of this starts, and nothing before the end of the held breath may differ between the outcomes.
   Without WebGL, with reduced motion or on a failure the screen simply changes, as before. Eye outlines are measured in a 2x crop of the painting (og = its corner). */
const MONV=(()=>{try{
 const CFG={
  ody:{og:[880,920],ac:[425,305],wc:[425,250],sc:1,pu:[423,245],T:60,B:520,
   c:[[240,430],[280,437],[320,438],[360,428],[400,410],[440,400],[480,385],[520,355],[560,310],[600,262]],
   u:[[265,285],[290,250],[320,215],[360,190],[400,170],[440,158],[480,152],[520,150],[560,170],[585,220]],l:[[265,285],[290,305],[320,330],[360,348],[400,352],[440,350],[480,340],[520,320],[560,275],[585,220]],
   lie:[[.70,.79,.20,.15,.94,.8],[.44,.55,.24,.12,.70,.8]],ex:[.80,.30,.09,.26],br:[.222,.790,-.9,.32],bub:0,jaw:[.27,.80],from:[[.60,.86],[.72,.66],[.80,.30]]},
  odin:{og:[760,700],ac:[385,262],wc:[257,256],sc:.8,pu:[265,240],T:20,B:470,
   c:[[200,215],[240,242],[280,262],[320,285],[360,300],[400,312],[440,322],[480,332],[520,345],[560,352]],
   u:[[65,165],[80,125],[120,100],[160,106],[200,120],[240,145],[280,170],[320,193],[360,220],[400,245],[440,278],[455,292]],l:[[65,165],[80,220],[120,280],[160,315],[200,340],[240,355],[280,362],[320,362],[360,357],[400,340],[440,305],[455,292]],
   lie:[[.60,.46,.24,.20,.70,.7],[.28,.30,.22,.13,.50,.7]],ex:[.795,.34,.09,.29],br:[.470,.690,.9,.10],bub:0,jaw:[.40,.68],from:[[.62,.80],[.62,.50],[.80,.36]]},
  wukong:{og:[860,720],ac:[400,215],wc:[400,215],sc:1,pu:[390,215],T:10,B:440,
   c:[[160,318],[200,308],[240,300],[280,296],[320,292],[360,288],[400,283],[440,275],[480,262],[520,248],[560,230],[600,205],[640,170]],
   u:[[235,240],[250,192],[280,162],[320,135],[360,118],[400,107],[440,98],[480,90],[520,85],[560,95],[590,150]],l:[[235,240],[250,275],[280,298],[320,318],[360,326],[400,327],[440,322],[480,310],[520,290],[560,250],[590,150]],
   lie:[[.78,.62,.17,.24,.90,.7],[.52,.44,.18,.14,.70,.6]],ex:[.845,.20,.05,.14],br:[.215,.560,0,0],bub:1,jaw:[.22,.68],from:[[.62,.84],[.66,.60],[.845,.21]]}};
 const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D A,S,W,N;uniform float uT,uQ,uG,uE,uJ,uB,uPu,uX,uH,uBb,uV,uSc;uniform float K[33];uniform vec4 uK,uBr,uXc,uLi[2];uniform vec3 uLg[2];uniform vec2 uOg,uAc,uWc,uPp,uJw,uL,uEy;
const vec2 SZ=vec2(3072.,1536.);
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.29+n(p*4.3+7.)*.16;}
float el(vec2 u,vec4 e,float w){return smoothstep(1.,1.-w,length((u-e.xy)/e.zw));}
float cv(int c,float x){float q=clamp(x,0.,9.999);int i=int(q);float f=q-float(i);float a=K[c*11+max(i-1,0)],b=K[c*11+i],d=K[c*11+i+1],e=K[c*11+min(i+2,10)];return b+.5*f*(d-a+f*(2.*a-5.*b+4.*d-e+f*(3.*(b-d)+e-a)));}
// the ribs lift: the sleeping body grows away from the ground it lies on; the treasure hangs still
vec2 lift(vec2 u){float ex=1.-el(u,uXc,.35);for(int i=0;i<2;i++){float a=el(u,uLi[i],.75)*ex;u.y+=max(0.,uLg[i].x-u.y)*a*uLg[i].z*uLg[i].y*.055;}return u;}
// the treasure is painted a little differently in each picture: the first one's is kept
float tre(vec2 u){return el(u,vec4(uXc.xy,uXc.zw*1.5),.30);}
vec3 wk(vec2 u){vec3 c=texture(W,u).rgb;float t=tre(u);return t>0.?mix(c,texture(A,u).rgb,t):c;}
vec3 base(vec2 u,float m){vec3 a=texture(A,u).rgb;return uQ>0.?mix(a,texture(S,u).rgb,uQ*(1.-m)*(1.-tre(u))):a;}
vec2 toW(vec2 q){return ((uWc+(q-uAc)/uSc)*.5+uOg)/SZ;}
// one eyelid: the skin above and below the slit is pushed aside, and the eye behind it stays where it is
vec3 lidded(vec2 u){vec2 q=(u*SZ-uOg)*2.;float m=el(q,vec4(uAc,360.,280.),.55);if(m<=0.)return base(u,0.);vec3 b0=base(u,m);if(uE<=.0005)return b0;
 float x=(q.x-uK.x)/uK.y,e=uE,k=smoothstep(-.2,.7,x)*smoothstep(10.2,9.3,x),yc=cv(0,x),yu=cv(1,x),yl=max(cv(2,x),yu),up=mix(yc,yu,e),lo=max(mix(yc,yl,e),up),y=q.y,T=uK.z,Bm=uK.w,s=y;
 if(y>T&&y<Bm){if(y<up)s=T+(y-T)*(yc-T)/max(up-T,1.);else if(y>lo)s=yc+(y-lo)*(Bm-yc)/max(Bm-lo,1.);else s=yc;}
 vec2 us=vec2(q.x,mix(y,s,k*m));vec3 c=base((us*.5+uOg)/SZ,m);float sk=smoothstep(.45,1.,e)*m;c=mix(c,texture(W,toW(q)).rgb,sk);
 float in_=smoothstep(-2.,2.,y-up)*smoothstep(-2.,2.,lo-y)*k*step(1.,lo-up);if(in_>0.){vec2 g=vec2(q.x,clamp(y,yu+3.,yl-3.));vec2 w=uWc+(g-uAc)/uSc;vec2 d=w-uPp;w-=uL*vec2(9.,5.)*smoothstep(150.,20.,length(d));w.x=uPp.x+(w.x-uPp.x)*mix(1.,mix(.46,1.,uPu),smoothstep(75.,0.,abs(d.x)));vec3 i=texture(W,(w*.5+uOg)/SZ).rgb;
  float sh=mix(.30,1.,smoothstep(0.,16.+34.*e,y-up))*mix(.60,1.,smoothstep(0.,14.,lo-y));i*=mix(sh,1.,smoothstep(.75,1.,e))*mix(1.25,1.,smoothstep(.3,1.,e));c=mix(c,i,in_);}
 c*=1.-.5*smoothstep(7.,0.,abs(y-up+3.))*k*(1.-sk)*smoothstep(0.,.10,e);return c;}
// the last prize is yours: it turns to golden light from below, and its glow leaves the rest of the painting with it (N: the painting without it)
vec3 gone(vec2 u,vec3 c){if(uG<=0.)return c;vec3 e=texture(N,u).rgb;if(uG>=1.)return e;float t=tre(u),y=clamp((uXc.y+uXc.w-u.y)/(2.*uXc.w),0.,1.),w=uG*1.7-y*.45-fb(u*vec2(46.,23.))*.55,k=smoothstep(0.,.22,w),b=smoothstep(0.,.10,w)*smoothstep(.42,.12,w)*smoothstep(.05,.30,length(c-e))*t;
 return mix(c,e,mix(smoothstep(.1,.9,uG),k,t))+vec3(1.,.70,.28)*b*.55;}
vec3 full(vec2 u){if(uJ>=1.)return wk(u);vec3 c=gone(u,lidded(u));return uJ>0.?mix(c,wk(u),uJ):c;}
uniform vec4 uC;
void main(){vec2 u=uC.xy+(v-.5)*uC.zw,b=lift(u);vec3 c=full(b);if(uB>.001){vec2 r=(b-uJw)*uB*.10;for(int i=1;i<7;i++)c+=full(b-r*float(i)/6.);c/=7.;}
 if(uBb<.5){vec2 w=(u-uBr.xy)*vec2(2.,1.);vec2 dr=normalize(vec2(uBr.z*2.,uBr.w));float al=dot(w,dr),ac=abs(dot(w,vec2(-dr.y,dr.x)))/(.018+.34*max(0.,al)),pf=smoothstep(.0,.03,al)*smoothstep(uX*.42+.02,uX*.20,al)*smoothstep(1.,.2,ac)*smoothstep(.30,.75,fb(vec2(w.x*13.+uT*1.3,w.y*17.-uT*.35)))*uH;c=mix(c,vec3(.50,.47,.44),clamp(pf*.42,0.,.8));}
 else{for(int i=0;i<9;i++){float f=float(i),q=uX*1.5-f*.09;if(q<=0.||q>=1.)continue;float r=.0035+.006*h(vec2(f,3.))+.004*q;vec2 w=(u-uBr.xy-vec2(sin(q*9.+f*2.)*.006+(h(vec2(f,9.))-.5)*.03*q,-.42*q))*vec2(2.,1.);float d=length(w)/r;float ri=smoothstep(1.,.86,d)*smoothstep(.55,.95,d),hl=smoothstep(.34,.0,length(w/r-vec2(-.35,-.35)));c+=(vec3(.34,.46,.42)*ri+vec3(.6,.7,.62)*hl)*smoothstep(1.,.75,q)*smoothstep(0.,.06,q)*min(uH,1.);}}
 // the held breath: everything but the head sinks into the dark
 if(uV>.001){vec2 k=(u-uEy)/uC.zw*vec2(1.,.8);c*=1.-uV*.88*smoothstep(.12,.62,length(k));}
 c+=(h(gl_FragCoord.xy)-.5)/255.;o=vec4(c,1.);}`;
 let cv=null,gl,U,im='',C,ready=0,busy=0,raf=0,T=0,last=0,TW=[],ph=0,shk=0,mx=0,my=0,lx=0,ly=0,home=0,wr=0;const s={};
 const cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,EZ={lin:x=>x,io:x=>x*x*(3-2*x),in:x=>x*x*x,out:x=>1-Math.pow(1-x,3)};
 const reduced=()=>{try{return document.documentElement.classList.contains('rmo')||RMO()}catch(e){return false}};
 const tw=(o,to,d,e,dl)=>new Promise(r=>TW.push({o,to,d,e:EZ[e||'io'],t0:T+(dl||0),r,f:null})),wait=d=>tw({},{},d,'lin');
 const breath=x=>{x=((x%1)+1)%1;return x<.36?EZ.io(x/.36):x<.44?1:x<.84?1-EZ.io((x-.44)/.40):0};
 /* ---- sounds made on the spot, until recorded ones exist: its breath, your heart, a step in the leaves, a growl. window.SCUE('place.sleep.…') may take any of them over ---- */
 const cue=n=>{try{return !!(window.SCUE&&window.SCUE('place.sleep.'+n,{place:'sleep',realm:mkRlm()}))}catch(e){return false}};
 let nb=null;const syn=f=>{try{const c=SFX.ctx;if(!c||SFX.muted||c.state!='running')return;f(c,c.currentTime,SFX.out)}catch(e){}};
 const air=(c,t,out,{f,f2,q=.7,a,d,v,type='bandpass'})=>{if(!nb||nb.sampleRate!=c.sampleRate){nb=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const b=nb.getChannelData(0);for(let i=0;i<b.length;i++)b[i]=Math.random()*2-1}const n=c.createBufferSource(),l=c.createBiquadFilter(),g=c.createGain();n.buffer=nb;n.loop=true;l.type=type;l.Q.value=q;l.frequency.setValueAtTime(f,t);l.frequency.linearRampToValueAtTime(f2||f,t+a+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.linearRampToValueAtTime(0,t+a+d);n.connect(l);l.connect(g);g.connect(out);n.start(t);n.stop(t+a+d+.05)};
 const low=(c,t,out,f,f2,d,v,type='sine')=>{const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.05)};
 const snd={sigh:v=>cue('breath')||syn((c,t,o)=>{air(c,t,o,{f:340,f2:170,a:.35,d:1.5,v:.22*v});air(c,t,o,{f:900,f2:420,a:.25,d:1.1,v:.05*v})}),
  heart:v=>cue('heart')||syn((c,t,o)=>{low(c,t,o,64,38,.20,.85*v);low(c,t+.25,o,56,34,.24,.60*v)}),step:()=>cue('step')||syn((c,t,o)=>{air(c,t,o,{f:1500,f2:700,a:.02,d:.16,v:.07});air(c,t+.05,o,{f:260,a:.01,d:.12,v:.20,type:'lowpass'})}),
  lid:()=>cue('lid')||syn((c,t,o)=>air(c,t,o,{f:520,f2:260,a:.10,d:.40,v:.06,q:2})),roar:()=>cue('roar')||syn((c,t,o)=>{low(c,t,o,92,44,1.5,.34,'sawtooth');low(c,t+.03,o,61,33,1.6,.40,'triangle');air(c,t,o,{f:700,f2:220,a:.05,d:1.4,v:.45,q:.5})})};
 /* ---- framing: the same as the still pictures' (cover, 38% 60%, scaled about a point), so nothing jumps when the canvas takes over ---- */
 const win=()=>{const r=innerWidth/innerHeight;return r<2?[r/2,1]:[1,2/r]},pt=t=>t.split(' ').map(x=>parseFloat(x)/100);
 const frame=(z,o)=>{const [w,h]=win(),[ox,oy]=pt(o);return {Z:z,cx:(1-w)*.38+w*(ox+(.5-ox)/z),cy:(1-h)*.60+h*(oy+(.5-oy)/z)}},R_=()=>monR(),rest=st=>frame(1+Math.min(st,2)*R_().st,R_().o),awake=()=>frame(R_().wz,R_().wo);
 const eye=()=>[(C.og[0]+C.ac[0]/2)/3072,(C.og[1]+C.ac[1]/2)/1536];
 const vw=()=>{const [w,h]=win();const a=w/s.Z,b=h/s.Z;return [cl(s.cx,a/2,1-a/2),cl(s.cy,b/2,1-b/2),a,b]},scr=(x,y)=>{const q=vw();return [((x-q[0])/q[2]+.5)*innerWidth,((y-q[1])/q[3]+.5)*innerHeight]};
 const face=z=>{const e=eye();return {Z:z,cx:e[0]+.02,cy:e[1]+.02}};
 /* the painting without the prize is only fetched once the prize is within reach */
 function need(st){if(st<2||cv.N)return;const mine=cv;cv.N=1;tex(3,im+'_e').then(()=>{if(cv==mine)cv.N=2}).catch(()=>{})}
 function put(st,aw){TW=[];busy=0;shk=0;Object.assign(s,aw?awake():rest(st),{E:aw?1:0,J:aw?1:0,Q:st>=2?1:0,G:st>2?1:0,B:0,V:0,amp:1,rate:aw?1.7:1+st*.12,pu:1,sy:0});home=aw?'w':st}
 function drop(){cancelAnimationFrame(raf);raf=0;TW.splice(0).forEach(q=>q.r());if(gl){try{const x=gl.getExtension('WEBGL_lose_context');x&&x.loseContext()}catch(e){}}if(cv)cv.remove();cv=gl=null;im='';ready=busy=0}
 const tex=(i,f)=>{const mine=cv;return new Promise((r,j)=>{const g=new Image();g.onload=()=>{if(cv!=mine)return r();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,g);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);r()};g.onerror=j;g.src='art/game/places/'+f+'.webp'})};
 function make(){cv=document.createElement('canvas');cv.className='monc';gl=cv.getContext('webgl2',{antialias:false});if(!gl){cv=null;return false}
  const mk=(t,x)=>{const q=gl.createShader(t);gl.shaderSource(q,x);gl.compileShader(q);if(!gl.getShaderParameter(q,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(q));return q},p=gl.createProgram();
  gl.attachShader(p,mk(gl.VERTEX_SHADER,`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;gl_Position=vec4(p*2.-1.,0,1);v=vec2(p.x,1.-p.y);}`));gl.attachShader(p,mk(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));gl.useProgram(p);const L={};U=n=>n in L?L[n]:L[n]=gl.getUniformLocation(p,n);
  C=CFG[mkRlm()]||CFG.ody;im=monR().im;ready=0;
  const at=(P,x)=>{if(x<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++)if(x<=P[i][0]){const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}return P[P.length-1][1]},m=P=>P.map(q=>[C.ac[0]+(q[0]-C.wc[0])*C.sc,C.ac[1]+(q[1]-C.wc[1])*C.sc]),u=m(C.u),l=m(C.l),x0=u[0][0],dx=(u[u.length-1][0]-x0)/10,K=[];
  for(const P of[C.c,u,l])for(let i=0;i<11;i++)K.push(at(P,x0+dx*i));gl.uniform1fv(U('K'),K);gl.uniform4f(U('uK'),x0,dx,C.T,C.B);gl.uniform1f(U('uSc'),C.sc);for(const [n,z] of[['uOg',C.og],['uAc',C.ac],['uWc',C.wc],['uPp',C.pu],['uJw',C.jaw],['uEy',eye()]])gl.uniform2f(U(n),...z);
  gl.uniform4fv(U('uLi'),C.lie.flatMap(q=>q.slice(0,4)));gl.uniform4f(U('uXc'),...C.ex);gl.uniform4f(U('uBr'),...C.br);gl.uniform1f(U('uBb'),C.bub);
  const mine=cv;cv.N=0;gl.uniform1i(U('N'),3);Promise.all(['a','s','w'].map((n,i)=>tex(i,im+'_'+n).then(()=>{if(cv==mine)gl.uniform1i(U('ASW'[i]),i)}))).then(()=>{if(cv==mine)ready=1}).catch(()=>{if(cv==mine)drop()});
  return true}
 function draw(now){raf=0;if(!cv)return;if(!cv.isConnected)return drop();raf=requestAnimationFrame(draw);const dt=last?cl((now-last)/1000,0,.05):.016;last=now;T+=dt;
  for(const q of TW.slice()){if(T<q.t0)continue;if(!q.f){q.f={};for(const n in q.to)q.f[n]=q.o[n]}const k=q.d?cl((T-q.t0)/q.d):1,e=q.e(k);for(const n in q.to)q.o[n]=q.f[n]+(q.to[n]-q.f[n])*e;if(q.o.el)place(q.o);if(k>=1){TW.splice(TW.indexOf(q),1);q.r()}}
  if(!ready)return;if(cv.style.opacity!='1')cv.style.opacity='1';const st=reduced(),p0=((ph%1)+1)%1;if(!st)ph+=dt*s.rate/5.6;const x=((ph%1)+1)%1;if(p0<.44&&x>=.44&&s.amp>.3&&home!='w')snd.sigh(Math.min(1.5,s.amp)*(busy?1:.45));
  const a=1-Math.exp(-dt*5);lx+=(mx-lx)*a;ly+=(my-ly)*a;shk*=Math.exp(-dt*6);const w=innerWidth,h=innerHeight,d=Math.min(1.5,devicePixelRatio||1);if(cv.width!=Math.round(w*d)||cv.height!=Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}gl.viewport(0,0,cv.width,cv.height);
  if(!busy)Object.assign(s,home=='w'?awake():rest(home));const q=vw(),J=shk>.01?[Math.sin(T*91)*.004*shk,Math.cos(T*77)*.007*shk]:[0,0];gl.uniform4f(U('uC'),q[0]+J[0],q[1]+J[1]+s.sy,q[2],q[3]);const ex=x>.44&&x<.98?(x-.44)/.54:0,br=[breath(ph)*s.amp,breath(ph-.06)*s.amp];
  gl.uniform3fv(U('uLg'),C.lie.flatMap((l,i)=>[l[4],l[5],st?0:br[i]]));gl.uniform2f(U('uL'),lx,ly);for(const [n,z] of[['uT',st?0:T],['uQ',s.Q],['uG',cv.N==2?s.G:0],['uE',s.E],['uJ',s.J],['uB',s.B],['uPu',s.pu],['uV',s.V],['uX',ex],['uH',ex?Math.sin(Math.min(1,ex*1.15)*Math.PI)*s.amp:0]])gl.uniform1f(U(n),z);gl.drawArrays(gl.TRIANGLES,0,3)}
 /* ---- the cards you hold: a row while you choose, a small pile in the corner while you creep ---- */
 const place=c=>{c.el.style.transform=`translate(${(c.x/c.f).toFixed(2)}px,${(c.y/c.f).toFixed(2)}px) rotateY(${c.ry.toFixed(1)}deg) rotate(${c.rz.toFixed(2)}deg) scale(${c.k.toFixed(4)})`;c.el.style.opacity=c.o};
 const hold=el=>{el.style.transform='translate(100px,0px)';const a=el.getBoundingClientRect().left;el.style.transform='none';const r=el.getBoundingClientRect();return {el,f:(a-r.left)/100||1,X:r.left+r.width/2,Y:r.top+r.height/2,h:r.height,x:0,y:0,ry:0,rz:0,k:1,o:1}},rowOf=()=>[...document.querySelectorAll('.monloot>.monlc')].map(hold);
 const pile=(c,i)=>({x:innerWidth*(.93+i*.018)-c.X,y:innerHeight*.86+i*3-c.Y,rz:-7+i*8,k:innerHeight*.17/c.h});
 const off=(v,now)=>{const m=document.querySelector('.monloc');if(!m)return;if(now)m.classList.add('nw');m.classList.toggle('bz',!!v);if(now){void m.offsetWidth;m.classList.remove('nw')}m.querySelectorAll('button').forEach(b=>b.disabled=!!v)};
 /* the picture is put over (or stays over) the screen that has just been written */
 function show(st,aw){const m=document.querySelector('.monloc'),b=m&&m.querySelector('.monbg');if(!b)return;try{if(cv&&(im!=monR().im||gl.isContextLost()))drop();const fresh=!cv;if(fresh&&!make())return;b.after(cv);if(fresh||!busy&&home!=(aw?'w':st))put(st,aw);if(!aw)need(st);if(!raf){last=0;raf=requestAnimationFrame(draw)}}catch(e){try{drop()}catch(x){cv=null}}}
 /* st: which step this is (0 to 2); woke: what the rules decided; fin: writes the screen of the result */
 async function creep(st,woke,fin){const g=G,me=cv,ok=()=>{if(G!==g||cv!==me||!me)throw 0};busy=1;let done=0;const end=()=>{if(!done){done=1;busy=0;fin()}};
  try{const row=rowOf();off(1);await Promise.all([wait(.30),...row.map((c,i)=>tw(c,pile(c,i),.55,'io',i*.05))]);ok();
   // closer, a step at a time, and slower each time
   const n=3+st,d=1.30+st*.30,z=rest(st+1);for(let i=0;i<n;i++)wait(d*i/n+.08).then(()=>{if(cv===me)snd.step()});tw(s,z,d,'io');for(let i=0;i<n;i++){await tw(s,{sy:.0045},d/n*.45,'io');await tw(s,{sy:0},d/n*.55,'io');ok()}
   // the breath stops
   const f=face(z.Z*(1.45+st*.08)),b=.55+st*.25;tw(s,{amp:0},.7);tw(s,{V:1},1.5);tw(s,f,2.3+b,'io');for(let i=0;i<3+st;i++)wait(.45+i*(.92-st*.08)).then(()=>{if(cv===me&&busy)snd.heart(.55+.12*i)});await wait(1.45+b);ok();
   // the lid lifts a little: nobody knows yet
   s.pu=0;snd.lid();await tw(s,{E:.17},.60,'io');await wait(.45+st*.15);ok();
   if(woke){tw(s,{E:.11},.25,'io');await wait(.30);snd.lid();tw(s,{pu:1},.40,'out',.45);await tw(s,{E:1},.75,'io');snd.heart(1);await wait(.85);ok();
    tw(s,{Z:f.Z*1.45,cx:C.jaw[0]+.03,cy:C.jaw[1]-.04},.30,'in');tw(s,{B:.8},.12,'in');await wait(.12);ok();shk=1.3;snd.roar();monSnd('stamp','hurt');row.forEach((c,i)=>{tw(c,{y:c.y+innerHeight*.45,rz:c.rz+(i%2?50:-65),x:c.x-60-i*50},.75,'in',.05*i);tw(c,{o:0},.2,'lin',.55)});tw(s,{V:0},.5);await tw(s,{J:1},.12,'lin');tw(s,{B:0},.22,'out');shk=1.5;await wait(.40);tw(s,{...awake(),rate:1.7,amp:1},1.0,'io');await wait(.75);ok();home='w';end();off(1,1);await wait(.05);off(0);return}
   snd.lid();await tw(s,{E:0},.70,'io');ph=.42;s.amp=.4;tw(s,{amp:1.7},.5);tw(s,{V:0},1.3);if(st==1)tw(s,{Q:1},1.6);tw(s,z,1.5,'io',.15);await wait(1.25);ok();s.rate=1+(st+1)*.12;tw(s,{amp:1},2.5);
   // and what you came for is in your hands
   home=st+1;const N=row.length;wr=1;done=1;try{fin()}finally{wr=0}off(1,1);const now=rowOf();now.slice(0,N).forEach((c,i)=>{Object.assign(c,pile(c,i));place(c);tw(c,{x:0,y:0,rz:0,k:1},.60,'io',.25+i*.05)});
   const c=now[N];if(c){const q=scr(...C.from[st]);Object.assign(c,{x:cl(q[0],60,innerWidth-60)-c.X,y:cl(q[1],60,innerHeight-60)-c.Y,ry:88,rz:-9,k:.10,o:0});place(c);if(st==2){tw(s,{G:1},1.5,'lin');await wait(.55);ok()}tw(c,{o:1},.18,'lin');monSnd('slide');await tw(c,{x:(innerWidth/2-c.X)*.55,y:0,ry:0,rz:-3,k:1.16},.70,'out');if(st==2)monSnd('chime');await wait(st==2?.75:.40);await tw(c,{x:0,y:0,rz:0,k:1},.45,'io')}
   busy=0;off(0);document.querySelectorAll('.monlc').forEach(e=>{e.style.transform='';e.style.opacity=''})}
  catch(e){busy=0;if(G===g){if(!done){done=1;fin()}off(0)}if(e)console.error(e)}}
 if(document.addEventListener)document.addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
 return {show,creep,get busy(){return !!busy},get wr(){return !!wr},get can(){return !!(cv&&ready&&cv.isConnected&&!reduced())},get s(){return s},get err(){return gl&&gl.getError()}}}catch(e){return null}})();
