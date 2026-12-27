/* The table behind you (Ben, 2026-12-25). In the Hall you look up at a painting; ask for a hero's cards and the camera turns round in the
   same room, walks to a table and looks down at the cards being dealt. The room is a real space: a box painted on four sides, a table
   whose top, rim and standing candles are lifted out of one painting (projected back from the eye it was painted for), one camera.
   Units: metres. The hall's eye is at the origin of the floor plan, 1.5 up, looking along +z; the table stands behind it. */
window.HallTable=function(root,o){
 const {cl,lerp,ss}=WX,PI=Math.PI,IW=3072,IH=1536,TF=1484,TY=.85,A=1.25,ZN=-2.7;
 // each table painting (3072x1536): far edge y, its left and right end, and how far above the middle its sides would meet
 const TB={ody:[283,403,2679,2360],odin:[212,322,2752,3300],wukong:[293,258,2818,2592],thoth:[314,392,2697,2394]};
 const geo=h=>{const [fy,xl,xr,vh]=TB[h],th=Math.atan(vh/TF),s=Math.sin(th),c=Math.cos(th),at=y=>{const v=IH/2-y,up=c*v-s*TF,fw=s*v+c*TF;return [fw/-up*A,A/-up]},[df,kf]=at(fy),dn=at(IH-46)[0],zc=ZN+dn;
  return {th,df,dn,hw:(xr-xl)/2*kf,x0:-((xl+xr)/2-IW/2)*kf,C:[0,TY+A,zc],zf:zc-df,fy,at}};
 const VS=`#version 300 es
 in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`,FS=`#version 300 es
 precision highp float;out vec4 o;uniform vec2 uR;uniform vec4 uL;uniform vec3 uP0,uP1;uniform vec3 uA0,uA1;uniform float uN,uT,uE,uTh,uSt;uniform vec4 uTb;uniform vec3 uC;uniform mat3 uQ;uniform sampler2D s0,s1,s2,s3,s4,s5;uniform vec4 uB[2];uniform vec3 uV,uLp[2];uniform vec2 uI;uniform float uPr;
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 void bas(float a,float p,out vec3 R,out vec3 U,out vec3 F){float s=sin(a),c=cos(a),q=sin(p),k=cos(p);F=vec3(s*k,q,c*k);R=vec3(c,0.,-s);U=vec3(-s*q,k,-c*q);}
 // one painted side of the room, seen from the hall's eye; below the picture the floor goes on into the dark
 vec3 wall(sampler2D s,vec2 u,float l){vec2 v=clamp(u,vec2(.002),vec2(.998));float b=max(0.,u.y-.998),t=max(0.,.002-u.y),e=max(0.,abs(u.x-.5)-.498);vec3 c=textureLod(s,v,l+min(5.,b*26.)+min(4.,t*20.)).rgb;return c*exp(-b*4.5-t*5.-e*14.);}
 vec3 room(vec3 d,float l){float ax=abs(d.x),az=abs(d.z);
  if(az>=ax){if(d.z>0.){vec2 u=vec2(1152.+967.*d.x/d.z,870.-967.*d.y/d.z);vec3 q=uQ*vec3(u,1.);vec2 p=q.xy/q.z;if(p.x>0.&&p.x<1.&&p.y>0.&&p.y<1.){vec3 c=textureLod(s1,(p-.5)/1.035+.5,l+.3).rgb*.93;vec2 g=min(p,1.-p);return c*smoothstep(-.02,.06,min(g.x,g.y));}return wall(s0,u/vec2(2304.,1024.),l);}
   return wall(s3,vec2(.5-.42*d.x/az,.8-.84*d.y/az),l);}
  return wall(s2,vec2(.5+(d.x>0.?-1.:1.)*.42*d.z/ax,.8-.84*d.y/ax),l);}
 vec2 tuv(vec3 P){vec3 R,U,F,q=P-uC;bas(${PI.toFixed(6)},-uTh,R,U,F);float z=dot(q,F);return vec2(1536.+1484.*dot(q,R)/z,768.-1484.*dot(q,U)/z)/vec2(3072.,1536.);}
 vec3 tab(vec2 u,float l){return textureLod(s4,u,l).rgb;}
 // the two things that stand on the table: each a picture on a plane that faces the resting eye
 vec4 obj(int i,vec3 ro,vec3 rd,float l,out float s){vec3 B=vec3(uB[i].x,${TY.toFixed(2)},uB[i].y),n=vec3(0.,-uV.z,uV.y);float k=dot(rd,n);s=dot(B-ro,n)/k;if(s<=0.)return vec4(0.);vec3 Q=ro+rd*s-B;float x=.5-Q.x/uB[i].z,y=dot(Q,uV)/uB[i].z/1.5;if(x<.004||x>.996||y<0.||y>1.)return vec4(0.);return textureLod(s5,vec2((x+float(i))*.5,y),l);}
 // firelight on the wood, the shadow each thing throws in the other's light, and its dim reflection in the polish
 vec3 lit(vec3 Q,vec3 rd,vec3 c,float l){if(uPr<.5)return c;vec3 a=c,m=vec3(0.);float s,dk=1.;for(int i=0;i<2;i++){float z=uB[i].z;vec2 q=(Q.xz-vec2(uB[i].x,uB[i].y-.20*z))/z;float r=dot(q/vec2(.50,.27),q/vec2(.50,.27));dk*=1.-.82*exp(-r*r*.9);
   vec3 L=uLp[i]-Q;float sd=1.;vec4 b=obj(1-i,Q,L,3.2,s);if(s<1.)sd=1.-.80*b.a;float f=uI[i]/(1.+dot(L.xz,L.xz)*7.5);a+=(c*vec3(2.3,1.75,1.10)+vec3(.020,.011,.004))*f*sd;
   vec4 k=obj(i,Q,vec3(rd.x,-rd.y,rd.z),l+2.6,s);m+=k.rgb*.20*smoothstep(.75,.0,s/z*.8);}return a*dk+m*(.4+.6*dk);}
 vec3 trace0(vec3 ro,vec3 rd,float l){
  // the room: a box; every point is looked up in the direction the hall's eye would see it, so near things slide over far ones
  vec3 b=(sign(rd)*vec3(6.,3.4,6.)-(ro-vec3(0.,3.4,0.)))/rd;float t=min(b.x,min(b.y,b.z));vec3 P=ro+rd*t,D=P-vec3(0.,1.5,0.),col=room(D,l);{float ax=abs(D.x),az=abs(D.z),k=abs(ax-az)/max(ax,az);col*=mix(.30,1.,smoothstep(0.,D.z>0.&&az>ax?.10:.22,k));}
  float ft=(-ro.y)/rd.y;if(rd.y<0.&&ft>0.){vec3 Q=ro+rd*ft;vec2 d=max(abs(Q.xz-vec2(uTb.x,(uTb.z+uTb.w)*.5))-vec2(uTb.y,abs(uTb.z-uTb.w)*.5),0.);col*=mix(1.,smoothstep(-.1,1.1,length(d)),.85);}
  // candles and other things along the far edge stand up on it; what was dark behind them in the painting is the room
  {float s=(uTb.w-ro.z)/rd.z;if(s>0.&&s<t){vec3 Q=ro+rd*s;if(Q.y>${TY.toFixed(2)}){vec2 u=tuv(Q);u.x=mix(tuv(vec3(Q.x,${TY.toFixed(2)},uTb.w)).x,u.x,uSt);if(u.x>0.&&u.x<1.&&u.y>0.){vec3 c=tab(u,l);float in_=step(abs(Q.x-uTb.x),uTb.y*1.02);float al=max(uE,in_*smoothstep(.10,.30,max(c.r,max(c.g,c.b)))*smoothstep(.0,.012,u.y));col=mix(col,c,al);}}}}
  // table top
  {float s=(${TY.toFixed(2)}-ro.y)/rd.y;if(s>0.&&rd.y<0.){vec3 Q=ro+rd*s;bool in_=abs(Q.x-uTb.x)<uTb.y&&Q.z<uTb.z&&Q.z>uTb.w;vec2 u=tuv(Q);bool pic=u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&Q.z<uC.z-.02;if(in_&&pic)return lit(Q,rd,tab(u,l),l);if(in_)return lit(Q,rd,tab(clamp(u,vec2(.003),vec2(.997)),l)*.8,l);if(pic&&uE>0.)col=mix(col,tab(u,l),uE);}}
  // its front, only seen while walking up to it
  if(ro.z>uTb.z){float s=(uTb.z-ro.z)/rd.z;if(s>0.&&s<t){vec3 Q=ro+rd*s;if(abs(Q.x-uTb.x)<uTb.y&&Q.y<${TY.toFixed(2)}&&Q.y>0.){float d=(${TY.toFixed(2)}-Q.y)/${TY.toFixed(2)};float r=d<.16?mix(.915,.968,d/.16):.80-.25*d;col=tab(vec2(.5-(Q.x-uTb.x)/uTb.y*.47,r),l)*(d<.16?.9:.42*(1.-.8*d));}}}
  return col;}
 vec3 trace(vec3 ro,vec3 rd,float l){vec3 c=trace0(ro,rd,l);if(uPr>.5)for(int i=0;i<2;i++){float s;vec4 k=obj(i,ro,rd,l,s);c=k.rgb+c*(1.-k.a);}return c;}
 void main(){vec2 px=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec3 s=vec3(0.);float j=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);int n=int(uN);
  for(int i=0;i<n;i++){float k=n>1?(float(i)+j)/uN:1.;vec3 a=mix(uA0,uA1,k),R,U,F;bas(a.x,a.y,R,U,F);vec2 q=(px-uL.yz)/uL.x;float c=cos(a.z),w=sin(a.z);q=vec2(q.x*c-q.y*w,q.x*w+q.y*c);s+=trace(mix(uP0,uP1,k),F+R*q.x-U*q.y,uL.w);}
  s/=uN;vec2 v=gl_FragCoord.xy/uR-.5;s*=1.-uE*.34*smoothstep(.45,1.,length(v*vec2(1.05,1.1)));s+=(j-.5)/255.;o=vec4(s,1.);}`;
 const cv=document.createElement('canvas');cv.className='tb3';root.insertBefore(cv,root.querySelector('.dim'));
 const gl=cv.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});if(!gl){cv.remove();return null}
 const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},pr=gl.createProgram();
 gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);{const l=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0)}
 const U={};for(const k of 'uR uL uP0 uP1 uA0 uA1 uN uT uE uTh uSt uTb uC uQ s0 s1 s2 s3 s4 s5 uB uV uLp uI uPr'.split(' '))U[k]=gl.getUniformLocation(pr,k);for(let i=0;i<6;i++)gl.uniform1i(U['s'+i],i);
 let PR=null;try{PR=HallProps(gl)}catch(e){PR=null}gl.useProgram(pr);let PL=null;
 let lost=false;cv.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;o.fail&&o.fail()});
 // pictures: one hero's room at a time on the graphics card, the rest only in the browser's cache
 const SET=h=>['room_','hero_','side_','back_','table_'].map(k=>HALLDIR+k+h+'.webp');let texs=null,texH='',ld={};
 const pict=(u,n)=>{const i=new Image();i.src=u;return i.decode().then(()=>i,e=>{if(n)throw e;return new Promise(r=>setTimeout(r,350)).then(()=>pict(u,1))})};   // one dropped file is asked for again
 const fetchSet=h=>ld[h]||(ld[h]=Promise.all(SET(h).map(u=>pict(u))).then(async a=>{if(PR)try{a.pr=await Promise.all(PR.names(h).map(n=>pict(HALLDIR+'prop_'+n+'.webp')))}catch(e){}return a}).catch(e=>{delete ld[h];throw e}));
 async function bind(h){if(texH==h)return;const im=await fetchSet(h),bm=await Promise.all(im.map(i=>createImageBitmap(i)));if(texs)texs.forEach(t=>gl.deleteTexture(t));if(PR&&im.pr)PR.bind(h,im.pr);
  texs=bm.map((b,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);b.close();return t});texH=h}
 // ---- the camera ----
 const box=document.createElement('div');box.className='tbl';box.innerHTML='<div class="crd"></div><div class="lite"></div><div class="tui"><div class="tt"></div><div class="trw"><span class="tbx"></span><button class="beg tbk"></button></div></div><div class="nit"></div>';root.insertBefore(box,root.querySelector('.veil'));
 const crd=box.querySelector('.crd'),lite=box.querySelector('.lite');
 // one soft shadow, blurred once and shared: a live blur under every card is too slow when 86 of them fly
 try{const k=document.createElement('canvas');k.width=140;k.height=180;const x=k.getContext('2d');x.shadowColor='#000';x.shadowBlur=15;x.shadowOffsetX=400;x.fillRect(-400+22,22,96,136);const st=document.createElement('style');st.textContent='#hall .ts{background-image:url('+k.toDataURL()+')!important}';document.head.appendChild(st)}catch(e){}
 let g=null,hero='',on=false,u=0,dir=0,T0=0,last=0,cam=null,pcam=null,cards=[],full=false,W=0,H=0,dpr=1,mode='',still=false;
 const io=x=>{x=cl(x);return x*x*x*(x*(6*x-15)+10)},seg=(a,b,x)=>io((x-a)/(b-a));
 function camAt(x){const w=innerWidth,h=innerHeight,hl=o.view(),s=hl.H/1024,k=Math.max(w/IW,h/IH)*1.012,m=seg(.26,1,x),le=seg(0,.5,x),yaw=PI*seg(0,.74,x),
   p=-.10*Math.sin(PI*seg(.1,.7,x))-g.th*seg(.46,1,x),hop=.05*Math.sin(PI*m);
  return {x:lerp(0,g.C[0],m),y:lerp(1.5,g.C[1],Math.pow(m,1.25))-hop,z:lerp(0,g.C[2],m),yaw,p,r:.045*Math.sin(yaw)*(dir<0?-1:1),f:Math.exp(lerp(Math.log(967*s),Math.log(TF*k),seg(.1,1,x))),cx:w/2,cy:lerp(hl.top+870*s,h/2,le)}}
 // world -> screen through the camera of the moment
 function proj(P){const c=cam,s=Math.sin(c.yaw),k=Math.cos(c.yaw),q=Math.sin(c.p),e=Math.cos(c.p),X=P[0]-c.x,Y=P[1]-c.y,Z=P[2]-c.z,z=X*s*e+Y*q+Z*k*e,x=X*k-Z*s,y=-X*s*q+Y*e-Z*k*q;if(z<.05)return null;
  let a=x/z,b=-y/z;const cr=Math.cos(c.r),sr=Math.sin(c.r);return [c.cx+(a*cr+b*sr)*c.f,c.cy+(-a*sr+b*cr)*c.f,z]}
 // a place on the table: x to the viewer's right, d ahead of the resting eye, h above the wood
 const at=(x,d,h)=>[g.C[0]-x,TY+h,g.C[2]-d];
 const pic=(X,Y)=>{const [d,k]=g.at(Y);return [(X-IW/2)*k,d]};   // from a point in the painting to the table
 // where the two things stand: in a narrow window they move in, so that they are never cut off
 function stand(){PL=null;if(!PR||!PR.cfg||PR.hero!=hero)return;const k=Math.max(innerWidth/IW,innerHeight/IH)*1.012,m=IW/2-innerWidth/2/k;PL=['L','R'].map((n,i)=>{const c=PR.cfg[n],e=m+c.W*.5+(i?200:60),X=i?Math.min(IW-e,c.X):Math.max(e,c.X),[x,d]=pic(X,c.Y),[,kx]=g.at(c.Y),P=at(x,d,0);return {X,W:c.W,x:P[0],z:P[2],s:c.W*kx}});const c=PR.cfg.L,f=g.th-Math.atan((IH/2-c.Y+c.W*.5)/TF);PL.up=[0,Math.cos(f),-Math.sin(f)]}
 function draw(t){const w=innerWidth,h=innerHeight,q=Math.min(1.5,devicePixelRatio||1)*(moving()?.8:1);if(w!=W||h!=H||q!=dpr){W=w;H=h;dpr=q;cv.width=Math.round(w*q);cv.height=Math.round(h*q);stand()}
  if(PL&&u>.3)PR.render(t,still);gl.useProgram(pr);gl.uniform1f(U.uPr,PL?1:0);if(PL){gl.uniform4fv(U.uB,PL.flatMap(p=>[p.x,p.z,p.s,0]));gl.uniform3fv(U.uV,PL.up);gl.uniform2fv(U.uI,PR.I);gl.uniform3fv(U.uLp,PL.flatMap((p,i)=>{const l=PR.lamp(i);return [p.x-l[0]*p.s,TY+l[1]*p.s*PL.up[1]+.02,p.z+l[1]*p.s*PL.up[2]]}))}
  gl.viewport(0,0,cv.width,cv.height);const a=pcam||cam,b=cam,sp=Math.abs(b.yaw-a.yaw)+Math.abs(b.p-a.p),n=still?1:Math.max(1,Math.min(12,Math.round(sp*130)));
  gl.uniform2f(U.uR,cv.width,cv.height);gl.uniform4f(U.uL,b.f*q,b.cx*q,b.cy*q,0);gl.uniform3f(U.uP0,a.x,a.y,a.z);gl.uniform3f(U.uP1,b.x,b.y,b.z);
  const m=.75;gl.uniform3f(U.uA0,lerp(b.yaw,a.yaw,m),lerp(b.p,a.p,m),b.r);gl.uniform3f(U.uA1,b.yaw,b.p,b.r);gl.uniform1f(U.uN,n);gl.uniform1f(U.uT,still?0:t);gl.uniform1f(U.uE,seg(.86,1,u));gl.uniform1f(U.uTh,g.th);gl.uniform1f(U.uSt,seg(.55,1,u));gl.uniform4f(U.uTb,g.x0,g.hw,ZN,g.zf);gl.uniform3f(U.uC,...g.C);
  gl.uniformMatrix3fv(U.uQ,false,qm);for(let i=0;i<5;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,texs[i])}gl.drawArrays(gl.TRIANGLES,0,3)}
 const moving=()=>dir!=0;
 // canvas corners in the room picture -> 0..1 over the portrait, as a column-major 3x3
 let qm=new Float32Array(9);function quad(q){const M=/matrix3d\((.*)\)/.exec(o.homog(1,1,q))[1].split(',').map(Number),a=M[0],d=M[1],e=M[3],b=M[4],f=M[5],h=M[7],c=M[12],i=M[13],k=1,D=a*(f*k-i*h)-b*(d*k-i*e)+c*(d*h-f*e);
  const I=[(f*k-i*h),-(b*k-c*h),(b*i-c*f),-(d*k-i*e),(a*k-c*e),-(a*i-c*d),(d*h-f*e),-(a*h-b*e),(a*f-b*d)].map(v=>v/D);qm=new Float32Array([I[0],I[3],I[6],I[1],I[4],I[7],I[2],I[5],I[8]])}
 // ---- cards ----
 const CW=104,CH=146,THK=.022,now=()=>performance.now()/1000;let scene=null,ptr=null,hov=null;
 const KEYS=['x','d','h','a','f','w','l'];   // l: how far it is raised towards you, standing on its near edge
 // the corners of a card on screen: middle at x,d; h up; turned by a; f 0 face down .. 1 face up; leaning towards you by k
 function corners(x,d,h,a,f,w,k){const hh=w*CH/CW/2,hw=w/2,ca=Math.cos(a),sa=Math.sin(a),ph=PI*(1-f),cf=Math.cos(ph),sf=Math.sin(ph),ck=Math.cos(k),sk=Math.sin(k),P=[];
  for(const [i,j] of [[-1,1],[1,1],[1,-1],[-1,-1]]){const lx=i*hw*cf,lz=Math.abs(sf)*hw*(1+i*Math.sign(sf||1))*.9,ly=j*hh,y1=ly*ck,z1=lz+(ly+hh)*sk*.9,p=proj(at(x+lx*ca+y1*sa,d-lx*sa+y1*ca,h+z1+.004));if(!p)return null;P.push([p[0],p[1]])}return P}
 // the thickness of a card: its underside, seen past the near edge; when it stands on edge, the long side itself
 function edge(c,x,d,h,a,f,w,k){const t=w*THK,hh=w*CH/CW/2,hw=w/2,ca=Math.cos(a),sa=Math.sin(a),ph=PI*(1-f),cf=Math.cos(ph),sf=Math.sin(ph),sg=Math.sign(sf||1);let nx=-Math.abs(sf)*.9*sg,nz=cf;if(nz<0){nx=-nx;nz=-nz}const nl=Math.hypot(nx,nz);nx/=nl;nz/=nl;const on=Math.abs(cf)<.2,ck=Math.cos(k),sk=Math.sin(k),P=[];
  for(const [i,j] of [[-1,1],[1,1],[1,-1],[-1,-1]]){const q=on?sg:i,o=on?(i>0?0:t):t,lx=q*hw*cf-nx*o,lz=Math.abs(sf)*hw*(1+q*sg)*.9-nz*o,ly=j*hh,y1=ly*ck+(on?0:o*sk*nz),z1=lz+(ly+hh)*sk*.9,p=proj(at(x+lx*ca+y1*sa,d-lx*sa+y1*ca,h+z1+.004));if(!p)return null;P.push([p[0],p[1]])}return P}
 function place(c){const v=c.hv,b=c.big?lerp(c.w,c.big,v):c.w,gx=(b-c.w)/2,sx=c.big?Math.max(-gx*.8,Math.min(gx*.8,-c.x*.12))*v:-c.x*.10*v,d=c.d+(c.big?(mid()-c.d)*.35*v:.01*v),h=c.h+v*(c.big?.06:.20)*(c.up1||1),lim=c.big&&v?Math.max(0,across(d-b*.7)*.5*(1-h/A)-b*.53):9,x=c.x+sx+(Math.max(-lim,Math.min(lim,c.x+sx))-c.x-sx)*v,   // an enlarged card stays inside the window
  a=c.a*(1-v),f=c.f,w=b,k=v*(c.big?.05:.10)+c.l,P=corners(x,d,h,a,f,w,k);
  if(!P){c.el.style.display=c.eg.style.display='none';c.sh.style.display='none';return}
  if(c.cov!=c.cv0){c.cv0=c.cov;c.el.style.visibility=c.cov?'hidden':''}if(c.cov){c.el.style.display='';c.sh.style.display=c.eg.style.display='none';return}
  const up=f>.5;if(up!=c.up){c.up=up;c.el.classList.toggle('dn',!up)}const Q=up?P:[P[1],P[0],P[3],P[2]];
  c.el.style.display='';c.el.style.transform=o.homog(CW*c.Z,CH*c.Z,Q);c.el.style.zIndex=v>.02?300+Math.round(v*50):c.A?200+c.z:100+c.z;
  {const E=edge(c,x,d,h,a,f,w,k);c.eg.style.display=E?'':'none';if(E){c.eg.style.transform=o.homog(CW,CH,E);c.eg.style.zIndex=c.el.style.zIndex}}
  if(c.flat){c.sh.style.display='none';return}
  const hw=w/2,hh=w*CH/CW/2,cf=Math.abs(Math.cos(PI*(1-f))),ca=Math.cos(a),sa=Math.sin(a),S=[];for(const [i,j] of [[-1,1],[1,1],[1,-1],[-1,-1]]){const lx=i*hw*Math.max(.25,cf)*(1+h*.4),ly=j*hh*(1+h*.4),p=proj(at(x+lx*ca+ly*sa+h*.16,d-lx*sa+ly*ca-h*.35-.004,.001));if(!p)return;S.push([p[0],p[1]])}
  c.sh.style.display='';c.sh.style.transform=o.homog(100,140,S)+' translate(-20px,-20px)';c.sh.style.opacity=cl(.78-h*1.1).toFixed(3)}
 // a new card; html '' is a bare back
 function add(html,st,Z){const e=document.createElement('div'),s=document.createElement('div'),eg=document.createElement('div');eg.className='te';e.className='tc dn';s.className='ts';e.style.setProperty('--z',Z||2.3);e.innerHTML=html+`<i class="tcb" style="background-image:url(art/game/back/back_${hero}.jpg)"></i>`;crd.append(s,eg,e);
  const c=Object.assign({el:e,sh:s,eg,Z:Z||2.3,x:0,d:0,h:0,a:0,f:0,w:.3,l:0,hv:0,z:0,A:null,hot:0,up:false},st);cards.push(c);return c}
 const face=(c,html)=>c.el.insertAdjacentHTML('afterbegin',html);
 const drop=c=>{c.el.remove();c.eg.remove();c.sh.remove();cards=cards.filter(k=>k!=c);if(hov==c)hov=null};
 // send a card somewhere: after `wait`, over `dur` seconds, rising by `lift` on the way
 function mv(c,to,wait,dur,lift,done){c.on=0;const F={};for(const k of KEYS)F[k]=c[k];if(still){wait=0;dur=.001}c.A={F,to,t0:now()+(wait||0),dur:Math.max(.001,dur||0),lift:lift||0,done,go:0}}
 function cardsAt(t,dt){aim();for(const c of cards.slice()){const A=c.A;if(A){const q0=cl((t-A.t0)/A.dur);if(q0>0){if(!A.go){A.go=1;A.start&&A.start()}const q=ss(q0);for(const k of KEYS)if(k in A.to)c[k]=lerp(A.F[k],A.to[k],k=='f'?cl((q-.12)/.76):q);c.h+=Math.sin(PI*q)*A.lift;if(A.fn)A.fn(q0,c);if(q0>=1){c.A=null;for(const k in A.to)c[k]=A.to[k];A.done&&A.done(c)}}}
   const want=c==hov&&c.hot&&!c.A?1:0;c.hv+=(want-c.hv)*Math.min(1,still?1:dt*13);if(c.hv<.001)c.hv=0;if(cards.includes(c))place(c)}
  side();if(scene&&scene.tick)scene.tick(t)}
 // which card the pointer is on: where a card lies counts first, so a lifted one never hides its neighbours
 const inQ=(P,x,y)=>{if(!P)return false;let s=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],k=(b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0]);if(k*s<0)return false;s=k||s}return true};
 function aim(){if(!ptr||!on||dir!=0||!cam){hov=null;return}let b=null;for(const c of cards)if(c.hot&&!c.A&&inQ(corners(c.x,c.d,c.h,c.a,c.f,c.w,c.l),...ptr)&&(!b||c.z>b.z))b=c;if(!b&&hov&&hov.hot&&!hov.A){const r=hov.el.getBoundingClientRect();if(ptr[0]>r.left&&ptr[0]<r.right&&ptr[1]>r.top&&ptr[1]<r.bottom)b=hov}hov=b}
 crd.addEventListener('pointermove',e=>{ptr=[e.clientX,e.clientY];aim()});crd.addEventListener('pointerleave',()=>{ptr=null;hov=null});
 // on a touch screen the first tap lifts a card, the second one takes it
 let armed=null,tch=false;crd.addEventListener('pointerdown',e=>{tch=e.pointerType=='touch';ptr=[e.clientX,e.clientY];aim()});
 crd.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('.tc'),c=e.detail==0?cards.find(k=>k.el==el):(aim(),hov||cards.find(k=>k.el==el&&k.hot));if(!c||!c.hot||c.A||dir!=0||!scene||!scene.click)return;if(tch&&e.detail&&!c.tap&&armed!=c){armed=c;return}armed=null;scene.click(c)});
 crd.addEventListener('keydown',e=>{if(e.key!='Enter'&&e.key!=' ')return;const c=cards.find(k=>k.el==document.activeElement);if(c&&c.hot&&!c.A&&dir==0&&scene&&scene.click){e.preventDefault();scene.click(c)}});
 // the game's info box lies under the lifted card, or beside it where there is no room: never over its name
 let kd=[0,0];function side(){const k=document.getElementById('kdock');if(!k)return;const c=hov;if(!c||!k.offsetWidth)return;const r=c.el.getBoundingClientRect(),b=k.getBoundingClientRect(),rt=r.right+10+b.width<innerWidth-8;
  tp=document.getElementById('tutc'),tq=tp&&tp.offsetWidth&&getComputedStyle(tp).visibility!='hidden',out=r.left+r.width/2<innerWidth/2-r.width*.4&&r.left-14-b.width>0;let x,y;
  if(!c.big&&!tq&&r.bottom+b.height+14<innerHeight){x=r.left+r.width/2-b.width/2;y=r.bottom+8}else{x=out||!rt?r.left-4-b.width:r.right+4;y=r.top+r.height*.12}
  kd[0]+=Math.max(8,Math.min(innerWidth-8-b.width,x))-b.left;kd[1]+=Math.max(8,Math.min(innerHeight-8-b.height,y))-b.top;k.style.setProperty('translate',kd[0]+'px '+kd[1]+'px','important')}
 const unside=()=>{const k=document.getElementById('kdock');kd=[0,0];if(k)k.style.removeProperty('translate')};
 // measures: A is the eye's height over the wood; how much table fits across the window at a depth; the depth of the middle row
 const mid=()=>pic(IW/2,820)[1],restCam=fn=>{const k=cam;cam=camAt(1);const r=fn();cam=k;return r},across=d=>restCam(()=>{const a=proj(at(-.1,d,0)),b=proj(at(.1,d,0));return .2/(b[0]-a[0])*innerWidth});
 // ---- the plainest scene: a small pile that is dealt out in one row ----
 function rowScene(list){let L=[];const n=list.length,slot=i=>{const k=Math.min(1,across(mid())*.93/(n*.315*A+(n-1)*.075*A)),w=.315*A*k,gp=.075*A*k;return {x:-(n-1)/2*(w+gp)+i*(w+gp),d:mid()+Math.sin(i*3.1)*.012,h:0,a:Math.sin(i*7.3+2)*.035,f:1,w}},pile=i=>({x:0,d:mid(),h:(n-1-i)*.006,a:(i-1.5)*.03,f:0});
  return {begin(){L=list.map((h,i)=>add(h,{...pile(i),w:slot(i).w,z:n-i}))},arrive(){L.forEach((c,i)=>{mv(c,slot(i),.12+i*.17,.62,.20,()=>{c.z=i;c.hot=1})})},layout(){L.forEach((c,i)=>{if(c.hot)Object.assign(c,slot(i))})},leave(){L.forEach((c,i)=>{c.hot=0;mv(c,pile(i),0,.38,.2)})}}}
 const loading=()=>{try{if(typeof AL!='undefined'&&AL&&AL.on)return true}catch(e){}const l=document.getElementById('ldov');return !!l&&l.classList.contains('on')};
 const nit=box.querySelector('.nit'),wait=ms=>new Promise(r=>setTimeout(r,ms));let pend=0;   // nit: the dark between two tables
 const api={get on(){return on},get full(){return full},get busy(){return dir!=0},get u(){return u},preload:h=>{fetchSet(h).catch(()=>0)},
  get still(){return still},get hero(){return hero},get scene(){return scene},A,add,face,drop,mv,mid,across,pic,rowScene,now,
  // a draught over the table; and how far to each side the wood is free between the two things, at a height in the painting
  gust:s=>{if(PR&&!still)PR.gust(s)},props:()=>PR&&PL?{PR,PL}:null,free:Y=>PL?Math.min(IW/2-PL[0].X-PL[0].W*.46,PL[1].X-PL[1].W*.46-IW/2)*g.at(Y)[1]:1e9,
  // where a spot on the table is on the screen right now
  spot:(x,d,h)=>cam&&g?proj(at(x,d,h||0)):null,
  info(i){box.querySelector('.tt').innerHTML=i.title;const b=box.querySelector('.tbk');b.style.display=i.back?'':'none';if(i.back)o.text(b,i.back);const x=box.querySelector('.tbx');x.innerHTML='';for(const n of i.btn||[])if(n){const e=document.createElement('button');e.className=n[2]?'beg':'lk';e.dataset.tb=n[1];o.text(e,n[0]);x.appendChild(e)}},box,
  warm:h=>{if(!ld[h])SET(h).concat(PR?PR.names(h).map(n=>HALLDIR+'prop_'+n+'.webp'):[]).forEach(u=>{new Image().src=u})},
  // another hero's table in the same place: a draught, the candles go out; in the dark the room is changed (fn puts the new cards down); they light again
  async swap(h,fn){const f=nit;let ok=true;if(!still){this.gust(2.4);PR&&PR.snuff&&PR.snuff(0);await wait(90)}f.style.transition=still?'none':'opacity .30s ease-in';f.style.opacity=1;const t=wait(still?0:310);try{await Promise.race([fetchSet(h),new Promise((_,r)=>setTimeout(()=>r(Error('slow')),9000))]);await t;await bind(h)}catch(e){ok=false;await t}
   if(!on||dir!=0)return ok;if(ok){hero=h;g=geo(h);stand();quad(o.quad(h));fn&&fn()}await wait(still?0:40);PR&&PR.snuff&&PR.snuff(1);f.style.transition=still?'none':'opacity .55s ease-out';f.style.opacity=0;return ok},
  // the next thing to do at the same table
  next(sc){if(!on||dir!=0)return false;unside();if(scene&&scene.free)scene.free();crd.innerHTML='';cards=[];hov=null;scene=sc;if(sc.begin()===false){this.end();return false}pend=1;return true},
  async open(h,sc,rs,here){if(on||lost)return false;on=true;hero=h;still=rs;try{await Promise.race([bind(h),new Promise((_,r)=>setTimeout(()=>r(Error('slow')),9000))])}catch(e){on=false;return false}
   g=geo(h);stand();quad(o.quad(h));crd.innerHTML='';cards=[];hov=ptr=null;scene=sc;u=still||here?1:0;pend=0;if(sc.begin()===false){on=false;scene=null;return false}dir=still||here?0:1;T0=now();last=0;nit.style.transition='none';nit.style.opacity=0;PR&&PR.snuff&&PR.snuff(1);pcam=null;full=false;root.classList.add('tb');cv.style.display='block';box.style.display='block';box.classList.toggle('up',u==1);if(u==1)pend=1;return true},
  close(){if(!on||dir<0)return;if(still){this.end();return}dir=-1;T0=now();box.classList.remove('up');hov=null;unside();if(scene&&scene.leave)scene.leave()},
  end(){unside();if(scene&&scene.free)scene.free();on=false;dir=0;u=0;full=false;hov=null;scene=null;root.classList.remove('tb','tbf');cv.style.display='none';box.style.display='none';crd.innerHTML='';cards=[]},
  render(){if(!on||!g)return;const t=performance.now()/1000,dt=last?Math.min(.05,t-last):.016;last=t;
   if(dir>0&&u==0&&loading())T0=t;   // the turn waits behind the act's loading screen, so that nobody misses it
   if(pend&&!loading()){pend=0;if(scene&&scene.arrive)scene.arrive()}
   if(dir>0){u=cl((t-T0)/2.75);if(u>=1){dir=0;T0=t;box.classList.add('up');if(scene&&scene.arrive)scene.arrive()}}else if(dir<0){u=1-cl((t-T0-.30)/2.1);if(u<=0){this.end();return}}
   full=u>.12;root.classList.toggle('tbf',full);cv.style.opacity=full?1:ss(u/.07).toFixed(3);
   cam=camAt(u);
   const rz=W+'x'+H;draw(t);pcam=cam;if(rz!=W+'x'+H&&scene&&scene.layout)scene.layout();crd.style.visibility=Math.abs(cam.yaw-PI)<1.0?'visible':'hidden';if(crd.style.visibility=='visible')cardsAt(t,dt);
   lite.style.opacity=(seg(.8,1,u)*(PL?.72+.18*PR.I[0]:.9)).toFixed(3)}};
 return api};
