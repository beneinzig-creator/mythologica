/* Places (Ben, 2026-12-26): the campfire, the crafting table and the altar as real spots you walk into. Each is one oil painting with a
   depth picture: the painting is hung on its own relief, so the camera really moves through it. Fire is simulated air, not a loop.
   Painting coordinates (X,Y) are pixels of the 3072x1536 picture; its eye is at 0,0,0 looking along +z. */
window.PlaceView=function(root){
 const IW=3072,IH=1536,F=2400,PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,Z=m=>1/(.08+.92*m);
 const NS=`float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}`;
 const mk=(cls,o)=>{const c=document.createElement('canvas');c.className=cls;root.appendChild(c);const g=c.getContext('webgl2',o);if(!g)throw Error('no webgl2');return [c,g]};
 const prog=(gl,v,f)=>{const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,'#version 300 es\nprecision highp float;\n'+s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x},p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,v));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,f));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));const u={},k=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<k;i++){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}return {p,u}};
 // ---- the painting ----
 const [sc,gl]=mk('ps',{antialias:true,alpha:false,powerPreference:'high-performance'});const layer=document.createElement('div');layer.className='pob';root.appendChild(layer);
 const P0=prog(gl,`in vec2 a;layout(location=1) in vec4 pq;layout(location=2) in vec3 pb;out vec2 v,vB;out vec3 P,PB;out vec2 vS;uniform float uPg;uniform sampler2D d,ob;uniform float uK,uVr;uniform vec4 uOm;uniform vec3 uC;uniform vec4 uS;void main(){v=a;vec2 c=1.-abs(1.-mod(a,2.));float m=textureLod(d,c,0.).r;if(uK>5.5&&uK<7.5)m=mix(m,textureLod(ob,c,0.).r,smoothstep(.05,1.,uOm.x));if(uK>7.5&&uVr<.5){float t=clamp((c.y-.462)/.122,0.,1.),w=smoothstep(.022,.008,abs(c.x-.5046))*smoothstep(.452,.468,c.y)*smoothstep(.600,.584,c.y);if(w>0.)m=mix(m,mix(textureLod(d,vec2(.5038,.462),0.).r,textureLod(d,vec2(.5052,.584),0.).r,t),w);}float z=1./(.08+.92*m);P=vec3((a.x-.5)*1.28*z,(.5-a.y)*.64*z,z);vec3 q=P-uC;float w=max(q.z,.02);gl_Position=vec4((q.x*${F}.-uS.x*w)*uS.z,(q.y*${F}.+uS.y*w)*uS.w,w*(w-.02)/(14.)*2.-w,w);vS=vec2(1.);vB=v;PB=P;if(uPg>.5){gl_Position=vec4(pq.xy,pb.z,1.);vS=pq.zw;vB=pb.xy;float zb=1./(.08+.92*textureLod(d,vB,0.).r);PB=vec3((vB.x-.5)*1.28*zb,(.5-vB.y)*.64*zb,zb);}}`,
 `in vec2 v,vB,vS;uniform float uPg;in vec3 PB;in vec3 P;out vec4 o;uniform sampler2D s,d,sk;uniform float uT,uK,uDim,uB,uSky,uTr;uniform vec4 uL[3],uSea,uPit,uRip;uniform float uVr,uHz;uniform sampler2D ob,cq;uniform vec4 uOb,uOm;uniform vec3 uLc[3];uniform vec2 uR;${NS}
 float lum(vec3 c){return dot(c,vec3(.3,.55,.15));}
 vec3 px(vec2 u,float b){return textureLod(s,1.-abs(1.-mod(u,2.)),b).rgb;}
 float dep(vec2 u){return textureLod(d,u,0.).r;}
 // paint that runs: two copies of the picture slide and take turns, so it flows without ever drifting away
 vec3 flow(vec2 u,vec2 dir,float sp,float b){float f=fract(uT*sp),g=fract(uT*sp+.5);vec2 n=(vec2(vn(u*vec2(90.,40.)+vec2(0.,-uT*.6)),vn(u*vec2(80.,45.)+9.))-.5)*.004;return mix(px(u-dir*f+n*f,b),px(u-dir*g+n*g,b),abs(f*2.-1.));}
 float bx(vec2 u,vec4 r,float e){vec2 q=smoothstep(vec2(0.),vec2(e),u-r.xy)*smoothstep(vec2(0.),vec2(e),r.zw-u);return q.x*q.y;}
 float bx1(vec2 u,vec4 r,float e){return r.z>r.x?bx(u,r,e):0.;}
 // snow: three depths of flakes, falling and drifting in the window's own space
 float snow(vec2 p){float s=0.;for(int i=0;i<3;i++){float k=float(i),z=16.+k*11.;vec2 q=p*z;q.y+=uT*(2.6+k*.5);q.x+=sin(uT*.35+k*2.)*.9+uT*.5;vec2 c=floor(q),f=fract(q)-.5;float r=h1(c+k*17.);f-=vec2(r-.5,h1(c+3.+k)-.5)*.7;s+=smoothstep((.10-.015*k)*(.55+.75*h1(c+9.)),.0,length(f*vec2(1.,.72)))*step(.62,r)*(.75-.2*k);}return s;}
 // rain: thin slanting strokes, two depths
 float rain(vec2 p){float s=0.;for(int i=0;i<2;i++){float k=float(i);vec2 q=vec2(p.x+p.y*.10,p.y)*vec2(95.+k*60.,5.+k*3.);float c=floor(q.x),h=h1(vec2(c,k*7.));q.y-=uT*(9.+h*5.+k*3.);float r=h1(vec2(c,floor(q.y)));s+=smoothstep(.5,.0,abs(fract(q.x)-.5))*smoothstep(0.,.5,fract(q.y))*smoothstep(1.,.75,fract(q.y))*step(.62,r)*(.8-.3*k);}return s;}
 // ---- treasure, grave and fountain: two paintings of the same place, closed (s) and opened (sk). What moves is cut out of a painting and carried from where it lay to where it ends.
 // uOm: opened 0..1, the water's light, used up, the cold of a curse. uFx: dust x, y, how much; light from inside or below
 uniform mat3 uPm[2];uniform vec2 uPp[16];uniform float uPn[2];uniform vec4 uPe,uPo[2],uFx;
 vec3 po(vec2 u,float b){return textureLod(sk,1.-abs(1.-mod(u,2.)),b).rgb;}
 // a sky that moves, and takes nothing with it that stands in front of it
 vec3 flowK(vec2 u,vec2 dir,float sp,float b,vec3 c){float f=fract(uT*sp),g=fract(uT*sp+.5),k=abs(f*2.-1.);vec2 n=(vec2(vn(u*vec2(90.,40.)+vec2(0.,-uT*.6)),vn(u*vec2(80.,45.)+9.))-.5)*.004,p=u-dir*f+n*f,q=u-dir*g+n*g;float x=(1.-k)*smoothstep(.03,.012,dep(p)),y=k*smoothstep(.03,.012,dep(q));return (px(p,b)*x+px(q,b)*y+c*.04)/(x+y+.04);}
 float el(vec2 u,vec4 e,float w){return smoothstep(1.,1.-w,length((u-e.xy)/e.zw));}
 float psd(vec2 s,int k){if(uPn[k]<-.5)return (1.-length((s-uPe.xy)/uPe.zw))*uPe.w;float d=9.;int n=int(uPn[k]+.5);for(int i=0;i<8;i++){if(i>=n)break;vec2 p=uPp[k*8+i],q=uPp[k*8+(i+1==n?0:i+1)],e=(q-p)*vec2(2.,1.),w=(s-p)*vec2(2.,1.);d=min(d,(e.x*w.y-e.y*w.x)/length(e));}return d;}
 vec3 pcs(vec3 c,vec2 u,float b){for(int k=0;k<2;k++){if(uPo[k].y<.003||uPn[k]==0.)continue;
   vec3 h=uPm[k]*vec3(u+vec2(-.007,-.013),1.);vec2 s=h.xy/h.z;c*=1.-.55*uPo[k].w*uPo[k].y*smoothstep(-.012,.012,psd(s,k))*step(u.y,uPo[k].z);
   h=uPm[k]*vec3(u,1.);s=h.xy/h.z;float a=smoothstep(-.0010,.0032,psd(s,k)+(vn(s*vec2(240.,120.))-.5)*.0022)*uPo[k].y*smoothstep(uPo[k].z+.004,uPo[k].z-.004,u.y);if(a<=0.)continue;
   vec3 q;if(uPo[k].x>.5){q=po(s,b);a*=smoothstep(.16,.30,textureLod(ob,s,0.).r);}
   else{if(uK>6.5&&uVr<.5){float f=el(s,vec4(.47,.90,.13,.085),.35);q=mix(px(s,b),px(s-vec2(-.03,.145),b),f);}else q=px(s,b);}
   // between the meshes of Andvari's net the water behind it is seen, not a cut-out of the painting
   if(uK<6.5&&uVr>.5&&uVr<1.5)a*=1.-smoothstep(.15,.30,lum(q))*smoothstep(-.03,.02,q.b-q.r)*(k==0?1.:smoothstep(.56,.46,s.y));
   c=mix(c,q,a);}return c;}
 // Andvari's cave with nothing but the taut rope on the hook: what is seen while the net is drawn tight and the hoard comes up
 vec3 cp(vec2 u,float b){return textureLod(cq,u,b).rgb;}
 vec3 finds(vec2 u,float b,float m){float t=uOm.x,g=uOm.y,dk=uOm.z,lv=1.-dk;vec3 c;
  if(uK>7.5){ // the fountain: light rises from the deep and spreads to the rim
   vec4 e=uVr<.5?vec4(.470,.735,.420,.180):uVr<1.5?vec4(.455,.755,.195,.165):vec4(.450,.680,.370,.190);vec2 p=(u-e.xy)/e.zw;float r=length(p),w=smoothstep(1.02,.90,r);
   vec2 n=vec2(vn(vec2(u.x*26.+uT*.20,u.y*90.-uT*.42)),vn(vec2(u.x*34.-uT*.18,u.y*76.+uT*.34)))-.5;vec2 q=u+n*vec2(.0016,.0024)*w*(.25+.75*lv);float hi=0.;
   if(uRip.w>.001){vec2 y=(u-uRip.xy)*vec2(1.,2.4);float d=length(y),en=exp(-pow((d-uRip.z*.13)*15.,2.))*exp(-uRip.z*1.1)*uRip.w*w;q+=normalize(y+1e-5)*sin((d-uRip.z*.13)*140.)*en*.010;hi=max(0.,cos((d-uRip.z*.13)*140.))*en;}
   vec3 a=px(q,b),o=po(q,b);float rd=length(p*vec2(1.,.9));float k=smoothstep(rd-.55,rd+.55,g*2.4-.45);k=mix(smoothstep(.35,1.,g),k,smoothstep(1.7,.9,r))*step(.001,g);c=mix(a,o,clamp(k,0.,1.));
   float ca=fb(vec2(u.x*11.+uT*.10,u.y*34.-uT*.16)+n*.8);c*=1.+w*lv*(ca-.5)*.34;c+=vec3(.42,.31,.14)*w*g*smoothstep(.50,.85,ca)*.20+vec3(.16,.16,.12)*hi;
   if(uVr<.5){ // the lion is stone: only the stream moves, from inside his mouth down to the water. Every copy of it is taken from the stream itself, never from above it
    float v0=.4550,v1=.5805,t=(u.y-v0)/(v1-v0);if(t>0.&&t<1.02){float cx=mix(.50390,.50520,smoothstep(0.,.65,t)),hw=mix(.0036,.0027,smoothstep(0.,.45,t))+.0006*k,s_=(u.x-cx)/hw,f=smoothstep(1.12,.72,abs(s_))*smoothstep(0.,.06,t)*smoothstep(1.02,.96,t);
     if(f>0.){float a=fract(uT*.85),g2=fract(uT*.85+.5),rm=.040*smoothstep(0.,.34,t);vec2 p0=vec2(u.x,u.y-rm*a),p1=vec2(u.x,u.y-rm*g2);float m2=abs(a*2.-1.);vec3 q=mix(mix(px(p0,b),px(p1,b),m2),mix(po(p0,b),po(p1,b),m2),clamp(k,0.,1.));
      float sp=vn(vec2(s_*2.6+7.,u.y*70.-uT*4.6))*.65+vn(vec2(s_*5.+3.,u.y*150.-uT*8.2))*.35;q*=.80+.62*sp;q+=mix(vec3(.26,.24,.19),vec3(.42,.30,.12),k)*smoothstep(.62,.86,sp)*(1.-.5*abs(s_));c=mix(c,q,f*.92);}}}
   if(uVr>.5&&uVr<1.5){vec2 y=(u-vec2(.455,.655))*vec2(1.,2.2);float d=length(y);c*=1.+w*lv*.34*sin(d*190.-uT*3.)*smoothstep(.10,.0,d)*.6;}
   float sk_=smoothstep(.03,.0,m)*smoothstep(.46,.36,u.y);if(sk_>0.)c=mix(c,flow(u,vec2(.016,0.),.032,b),sk_*(1.-k*.7));
   c*=mix(1.,.80,dk);c=mix(c,vec3(lum(c)),dk*.30);
   // bathing: the light climbs over the picture like water seen from below
   if(uFx.w>.001){vec2 y=gl_FragCoord.xy/uR;float ed=uFx.w*1.35-.12+.06*(fb(vec2(y.x*5.,uT*.5))-.5),z=smoothstep(ed+.10,ed-.22,y.y);vec2 cv=y*vec2(5.,3.4)+vec2(fb(y*3.+uT*.22),fb(y*3.+7.-uT*.2))*1.8;float cw=smoothstep(.35,.95,1.-abs(fb(cv)*2.-1.));c=mix(c,c*.80+vec3(.30,.225,.105)*(.45+.55*cw),z*.80);}
   return c;}
  vec3 a=px(u,b),o=po(u,b);float rv,on=step(.0005,t),sl=smoothstep(.12,.95,t),late=smoothstep(.83,1.,t);
  if(uK<6.5){
   if(uVr<.5){rv=mix(sl,on,el(u,vec4(.503,.350,.186,.352),.03));rv*=1.-el(u,vec4(.722,.385,.098,.385),.12)*(1.-late);}
   else if(uVr<1.5){float nt=0.;if(t>0.&&t<1.){a=mix(a,cp(u,b),max(smoothstep(0.,.14,t),step(u.y,.57))*(1.-step(.688,u.y)*smoothstep(.42,.56,t)));nt=bx(u,vec4(.38,.10,.80,.76),.03);}rv=sl*(1.-nt*(1.-late));}
   else{float y=mix(.500,.272,smoothstep(.06,.84,t)),in_=bx(u,vec4(.283,.235,.717,.560),.004);rv=mix(sl,smoothstep(y-.004,y+.004,u.y)*on,in_);}}
  else{
   if(uVr<.5){rv=mix(sl,on,el(u,vec4(.468,.745,.352,.180),.04));rv*=1.-bx(u,vec4(-.5,.57,.215,1.5),.02)*(1.-late);}
   else if(uVr<1.5){rv=mix(sl,on,bx(u,vec4(.322,.212,.664,.812),.004));rv*=1.-bx(u,vec4(.652,.13,.905,.86),.012)*(1.-late);}
   else{float n=fb(vec2(u.x*22.,u.y*9.-uT*.8));rv=smoothstep(n-.10,n+.10,t*2.0-u.y*.55-.10);rv=mix(rv,on,bx(u,vec4(.364,.580,.599,.812),.006));rv*=1.-smoothstep(.806,.814,u.y)*(1.-late);}}
  c=mix(a,o,clamp(rv,0.,1.));float md=mix(m,textureLod(ob,u,0.).r,step(.5,t));
  // what is alive in the place
  if(uK<6.5){
   if(uVr<.5){float w=bx(u,vec4(.755,.585,1.2,.830),.02);float n=vn(vec2(u.x*70.+uT*.25,u.y*520.-uT*1.1))*vn(vec2(u.x*150.-uT*.4,u.y*800.+uT*.7));c*=1.+w*(n*3.-.70)*smoothstep(.02,.12,lum(c));float cg=smoothstep(.01,.05,c.g-c.r)*smoothstep(.56,.40,u.y)*step(.70,u.x);c*=1.+cg*1.1*(vn(vec2(u.x*22.+uT*.30,u.y*30.-uT*.22))-.45);}
   else if(uVr<1.5){if(t>0.){float hid=smoothstep(.12,.3,textureLod(ob,u,0.).r);if(t<1.)md=mix(md,u.y<.565?0.:.5,hid*bx(u,vec4(.38,.19,.78,.74),.004));}
    float f=smoothstep(.10,.02,md)*bx(u,vec4(.16,.08,.90,.565),.03);f*=smoothstep(.09,.22,lum(c))*(1.-.8*bx(u,vec4(.635,.02,.715,.33),.02));if(f>0.){vec2 y0=u-vec2(0.,fract(uT*.55)*.09),y1=u-vec2(0.,fract(uT*.55+.5)*.09);vec3 q=mix(t>0.?cp(y0,b):px(y0,b),t>0.?cp(y1,b):px(y1,b),abs(fract(uT*.55)*2.-1.));float g2=vn(vec2(u.x*90.,u.y*9.-uT*4.2));c=mix(c,q,f*.80)*(1.+f*(g2-.5)*.45);}
    float w=el(u,vec4(.455,.765,.365,.190),.10)*step(md,.75)*(1.-step(1.,t)*el(u,vec4(.603,.550,.158,.148),.06));float n=vn(vec2(u.x*50.+uT*.3,u.y*300.-uT*.9));c*=1.+w*(n-.5)*.9;float r=length((u-vec2(.62,.70))*vec2(1.,2.6));c*=1.+w*.35*sin(r*120.-uT*4.)*smoothstep(.22,.0,r)*smoothstep(.55,1.,t)*lv;}
   else{float d=u.x*1.6-u.y*.55;float sh=vn(vec2(d*13.+uT*.10,uT*.07))*.65+vn(vec2(d*29.-uT*.13,3.))*.35;c*=1.+(sh-.48)*.85*smoothstep(.02,.10,c.b-c.r*.6)*smoothstep(.62,.20,u.y);float fl_=smoothstep(.80,.90,u.y);vec2 q=u*vec2(26.,48.)+uT*vec2(.16,-.11);float cw=pow(1.-abs(fb(q)*2.-1.),4.);c*=1.+fl_*(cw*.55-.10);
    for(int i=0;i<2;i++){vec2 z=(u*vec2(2.,1.))*(14.+float(i)*9.)+vec2(uT*.10,uT*(.16+.05*float(i)));vec2 ce=floor(z),f=fract(z)-.5;f-=vec2(h1(ce)-.5,h1(ce+5.)-.5)*.7;c+=vec3(.20,.27,.25)*smoothstep(.055,.0,length(f))*step(.72,h1(ce+9.))*.5;}}
   c*=1.-dk*.42*smoothstep(.02,.16,c.r-c.b)*smoothstep(.10,.35,lum(c));}
  else{
   if(uVr<.5){float f=smoothstep(.03,.0,md)*smoothstep(.47,.38,u.y);if(f>0.)c=mix(c,flow(u,vec2(.026,-.002),.05,b),f);float s_=bx(u,vec4(-.2,.500,1.2,.585),.01)*smoothstep(.20,.05,md);c*=1.+s_*(vn(vec2(u.x*60.+uT*.2,u.y*420.-uT*1.))-.5)*1.2;
    float mi=el(u,vec4(.47,.74,.37,.21),.5)*t*lv;c=mix(c,vec3(.25,.21,.26),mi*.42*smoothstep(.38,.80,fb(vec2(u.x*9.-uT*.10,u.y*22.+uT*.13))));}
   else if(uVr<1.5){for(int i=0;i<3;i++){vec2 z=(u-(i<1?vec2(.127,.205):i<2?vec2(.386,.305):vec2(.612,.305)))*vec2(2.,1.);float fk=vn(vec2(uT*2.8,float(i)*9.))-.5+.5*(vn(vec2(uT*7.,float(i)*5.))-.5);c*=1.+smoothstep(.42,.02,length(z))*.60*fk*(i<1?1.:on);}
    float glo=smoothstep(.20,.50,c.r-c.b);c*=1.+glo*.22*(vn(vec2(uT*3.1,2.))-.5);}
   else{float f=smoothstep(.03,.0,md)*smoothstep(.30,.22,u.y);if(f>0.)c=mix(c,flow(u,vec2(.030,-.002),.06,b),f);float rr=bx(u,vec4(-.2,.375,1.2,.560),.03)*smoothstep(.30,.12,md);if(rr>0.)c=mix(c,flow(u,vec2(-.030,.002),.10,b),rr);
    float du=fb(vec2(u.x*5.+uT*.42,u.y*16.+sin(u.x*4.+uT*.3)*.6));c=mix(c,vec3(.56,.38,.20),smoothstep(.55,.88,du)*.24*smoothstep(.25,.75,u.y));}
   c*=1.-.20*dk;}
  c=pcs(c,u,b);
  if(uFx.z>.001){vec2 z=(u-uFx.xy)*vec2(2.,1.);float n=fb(vec2(u.x*13.-uT*.5,u.y*17.+uT*.7)),k=smoothstep(.62,.05,length(z*vec2(.62,1.9)))*smoothstep(.30,.75,n)*uFx.z;vec3 dc=uK<6.5&&uVr>.5?(uVr<1.5?vec3(.42,.46,.50):vec3(.40,.42,.32)):uK>6.5&&uVr>1.5?vec3(.62,.44,.24):uVr>.5?vec3(.40,.25,.15):vec3(.34,.27,.20);c=mix(c,dc,k*.80);}
  if(uFx.w>.001){vec2 z=(u-uFx.xy)*vec2(2.,1.);float l=length(z);c+=c*vec3(2.3,1.55,.62)*uFx.w*exp(-l*l*3.2)+vec3(.30,.19,.06)*uFx.w*exp(-l*l*9.)*(.75+.25*fb(u*20.+uT));}
  if(uOm.w>.001){float L=lum(c);c=mix(c,mix(vec3(L),c,.35)*vec3(.62,.50,.78),uOm.w*.85);}
  return c;}
 // ---- the library: one lamp that burns lower with every page. uOm: the lamp, how far the page has turned, unused, smoke from the wick
 vec3 lib(vec2 u,float b,float m){float lv=uOm.x,p=uOm.y;vec2 w0=uVr<.5?vec2(.1471,.7565):uVr<1.5?vec2(.1660,.7617):vec2(.1146,.7526);vec3 c=px(u,b);
  // the shadow of a page that is being turned: uFx: how far its free edge has come at the far and at the near side, how dark, unused
  if(uFx.z>.001){vec4 y_=uVr<.5?vec4(.655,.826,.505,.506):uVr<1.5?vec4(.679,.868,.497,.498):vec4(.700,.849,.477,.479);float t=(u.y-y_.x)/(y_.y-y_.x),sp_=mix(y_.z,y_.w,t),e=mix(uFx.x,uFx.y,t),lo_=min(sp_,e),hi=max(sp_,e);c*=1.-uFx.z*smoothstep(lo_-.012,lo_+.012,u.x)*smoothstep(hi+.022,hi-.030,u.x)*smoothstep(-.05,.04,t)*smoothstep(1.06,.97,t);}
  // the flame: it grows shorter, and goes out
  float fk=.94+.12*vn(vec2(uT*3.1,1.))-.10*vn(vec2(uT*8.3,4.))*(1.4-lv);vec2 e=(u-w0)*vec2(2.,1.);float bxf=smoothstep(.036,.022,abs(e.x))*smoothstep(-.092,-.070,e.y)*smoothstep(.004,-.002,e.y);
  if(bxf>0.){float h=max(.16,.34+.72*lv)*fk,wd=max(.25,.55+.45*lv);vec2 q=w0+vec2((u.x-w0.x-.0022*(vn(vec2(uT*2.7,u.y*30.))-.5)*smoothstep(0.,-.05,e.y))/wd,(u.y-w0.y)/h);vec3 f=px(q,b);vec3 off_=px(u+vec2(.024,-.004),b+1.5);f=mix(off_,f,smoothstep(.0,.07,lv));c=mix(c,f,bxf);}
  // what the lamp lit falls dark; what the moon lights stays
  float L0=lum(c),cool=smoothstep(-.03,.03,c.b-c.r),d=length((u-w0)*vec2(2.,1.)),nr=exp(-d*.95),k=lv*(.90+.16*fk*lv);if(uVr>1.5){vec2 a=(u-vec2(.218,.095))*vec2(2.,1.);nr=max(nr,exp(-length(a)*2.6));}
  float lt=mix(1.,.38+.62*k,clamp(nr*1.5,0.,.94))*mix(.62,1.,pow(clamp(lv,0.,1.),.8));lt=mix(lt,1.,cool*.8);c*=lt;c=mix(c,vec3(L0*lt)*vec3(.66,.82,1.04),(1.-lv)*.52);
  c+=vec3(.34,.17,.05)*exp(-d*d*42.)*lv*(fk-.35)*.42;
  // the light outside, and dust in it
  if(uVr<.5){float w=smoothstep(.02,.10,c.b-c.r)*smoothstep(.62,.50,u.y);c*=1.+w*.35*(fb(vec2(u.x*9.+uT*.05,u.y*7.-uT*.03))-.45);}
  else if(uVr<1.5){float w=smoothstep(.0,.05,c.g-c.r)*smoothstep(.56,.48,u.y);float g=vn(vec2(u.x*46.+uT*.45,u.y*26.-uT*.30))*vn(vec2(u.x*33.-uT*.36,u.y*39.+uT*.22));c*=1.+w*(g*3.2-.78);}
  else{float w=smoothstep(.0,.05,c.b-c.r)*smoothstep(.62,.70,u.x)*smoothstep(.82,.78,u.x);c*=1.+w*(vn(vec2(u.x*40.+uT*.32,u.y*24.-uT*.16))-.45)*.9;}
  for(int i=0;i<2;i++){vec2 z=(u*vec2(2.,1.))*(17.+float(i)*10.)+vec2(uT*.07,uT*(.09+.04*float(i)));vec2 ce=floor(z),f=fract(z)-.5;f-=vec2(h1(ce)-.5,h1(ce+5.)-.5)*.7;c+=mix(vec3(.24,.16,.08)*lv*nr,vec3(.16,.20,.25),cool)*smoothstep(.05,.0,length(f))*step(.76,h1(ce+9.))*smoothstep(.70,.5,u.y)*.55;}
  if(uOm.w>.001){float y=-e.y,x=e.x+(fb(vec2(y*7.-uT*.9,uT*.35))-.5)*.10*smoothstep(0.,.3,y),k2=smoothstep(.012+y*.10,.0,abs(x))*smoothstep(0.,.02,y)*smoothstep(.42,.10,y)*uOm.w;c=mix(c,vec3(.36,.36,.37),k2*.50*(.5+fb(vec2(x*30.,y*12.-uT*1.4))));}
  return c;}
 // ---- the Occultist. uOm: blood already on the table, blood that is being given, life gone for good, the pulse in your eyes. uFx.xy: where the blood runs to. uSky,uTr: where the eye looks
 float eyw(vec2 u,vec2 e,vec2 r){float d=length((u-e)/r);d=max(0.,1.-d*d);return d*d*(3.-2.*d);}
 vec3 bld(vec2 w){float n=fb(w*vec2(9.,9.)+vec2(uT*.03,0.)),g=fb(w*vec2(26.,21.)+3.);return mix(vec3(.080,.006,.004),vec3(.235,.018,.012),n)+vec3(.40,.17,.12)*pow(clamp(g*1.25-.22,0.,1.),9.);}
 vec3 occ(vec2 u,float b,float m){vec2 q=u,lk=vec2(uSky,uTr);
  if(uVr<.5)q-=lk*vec2(.0056,.0092)*eyw(u,vec2(.4801,.1693),vec2(.0120,.0210));else if(uVr<1.5)q-=lk*vec2(.0028,.0040)*(eyw(u,vec2(.4466,.2565),vec2(.0085,.0135))+eyw(u,vec2(.4902,.2279),vec2(.0085,.0135)));else q-=lk*vec2(.0036,.0056)*eyw(u,vec2(.5052,.2279),vec2(.0110,.0190));
  vec3 c=px(q,b);
  // what burns here
  vec4 fo=uVr<.5?vec4(.115,.47,.17,.30):uVr<1.5?vec4(.060,.42,.15,.22):vec4(.185,.60,.10,.16);float hot=smoothstep(.10,.40,c.r-c.b*1.4),r=length((u-fo.xy)/fo.zw),fk=vn(vec2(uT*2.3,3.))*.6+vn(vec2(uT*6.1,8.))*.4-.5;c*=1.+smoothstep(1.35,.1,r)*fk*.75;
  c*=1.+hot*smoothstep(1.2,.8,r)*(vn(vec2(u.x*40.,u.y*30.+uT*1.7))-.45)*1.1;
  for(int i=0;i<3;i++){vec2 a=uVr<.5?(i<1?vec2(.826,.255):i<2?vec2(.799,.325):vec2(.848,.305)):uVr<1.5?(i<1?vec2(.888,.445):i<2?vec2(.901,.460):vec2(9.)):(i<1?vec2(.288,.485):i<2?vec2(.316,.440):vec2(.932,.540));float k=smoothstep(.13,.01,length((u-a)*vec2(2.,1.)));c*=1.+k*(vn(vec2(uT*4.1,float(i)*7.))-.5)*.75;}
  if(uVr<.5){float w=bx(u,vec4(.895,.345,1.2,.515),.015)*smoothstep(.10,.03,m);c*=1.+w*(vn(vec2(u.x*90.+uT*.3,u.y*620.-uT*1.2))*2.-1.)*.8;}
  else if(uVr<1.5){float w=bx(u,vec4(.935,.245,1.2,.62),.006)*smoothstep(.12,.05,m);c+=vec3(.22,.27,.34)*snow(vec2(u.x*2.,u.y)*1.6)*w;}
  else{float w=bx(u,vec4(.805,.29,.925,.545),.03)*smoothstep(.02,-.02,c.r-c.b-.05);c=mix(c,flow(u,vec2(.004,-.022),.16,b),w*.8);}
  // blood
  float yT=uVr<.5?.702:uVr<1.5?.708:.762,t=(u.y-yT)/(1.-yT);if(t>-.02){vec2 w=vec2((u.x-.5)*2./(.62+.55*t),t*1.25);float n=fb(w*vec2(3.1,3.6)+5.)*.70+fb(w*11.)*.30,ed=smoothstep(-.02,.05,t);
   float A=uOm.x,d1=n+(t-.55)*.34-mix(1.02,.44,A);
   float k=0.;if(uOm.y>.001){vec2 a=vec2(.5,1.04),e=uFx.xy,W=vec2(2.,1.6);float g=clamp((1.04-u.y)/(1.04-e.y),0.,1.),run=uOm.y*1.5,px_=mix(a.x,e.x,g*g*(3.-2.*g))+(fb(vec2(g*4.,7.))-.5)*.10*sin(g*3.1416),wd=(.020+.022*n)*smoothstep(run,run-.16,g)*step(e.y-.01,u.y);float s1=wd-abs(u.x-px_);float rd=smoothstep(.45,1.,uOm.y)*.115,s2=rd*(.62+.75*n)-length((u-e)*W);k=max(s1,s2);k=smoothstep(-.002,.004,k);}
   float bl=max(smoothstep(.0,.018,d1)*step(.001,A),k)*ed;if(bl>0.){float rim=max(smoothstep(.05,.0,d1)*step(.001,A)*step(k,.5),0.);vec3 z=bld(w);c=mix(c,z*(.80+.6*lum(px(u,5.))*4.)*(1.-.35*rim),bl*.94);}}
  if(uOm.z>.001){float L=lum(c);c=mix(c,L*vec3(.86,.92,1.)*.80,uOm.z*.86);}
  if(uOm.w>.001){vec2 y=gl_FragCoord.xy/uR-.5;float k=smoothstep(.18,.78,length(y*vec2(1.15,1.)))*uOm.w;c=mix(c,c*vec3(.75,.10,.08)+vec3(.16,.004,.002),k);}
  return c;}
 // ---- the prisoner: the same place with him (s) and without him (sk); only the inside of the cage ever changes. uOm: he is gone, the dark in the cage, a blow, dusk
 vec3 capt(vec2 u,float b,float m){float in_=uVr<.5?bx(u,vec4(.296,.165,.674,.905),.010):uVr<1.5?0.:bx(u,vec4(.265,.485,.775,.905),.045);
  vec3 c=po(u,b);float sk_=smoothstep(.44,.36,u.y)*(1.-smoothstep(.02,.09,m));if(sk_>0.){float f=fract(uT*.03),g=fract(uT*.03+.5);c=mix(c,mix(po(u-vec2(.030,0.)*f,b),po(u-vec2(.030,0.)*g,b),abs(f*2.-1.)),sk_);}
  if(uVr<.5){
  float s_=el(u,vec4(.146,.640,.030,.135),.6);if(s_>0.){vec2 n=vec2(sin(u.y*34.+uT*1.3)*.0030,0.)*smoothstep(.80,.55,u.y);float f=fract(uT*.22),g=fract(uT*.22+.5);c=mix(c,mix(po(u+n+vec2(0.,.05)*f,b),po(u+n+vec2(0.,.05)*g,b),abs(f*2.-1.)),s_*.8);}}
  c=mix(c,px(u,b),in_*(1.-uOm.x));
  if(uVr<.5){
  float w=bx(u,vec4(.705,.478,1.3,.640),.008)*step(u.y,.640-.0*u.x);if(w>0.){float n=vn(vec2(u.x*60.+uT*.3,u.y*420.-uT*1.2))*vn(vec2(u.x*130.-uT*.5,u.y*700.+uT*.8));c*=1.+w*(n*2.6-.62);}
  float gr=bx(u,vec4(-.2,.44,.225,.70),.03)*smoothstep(.10,.22,c.r-c.b);if(gr>0.){float a=(vn(vec2(u.x*5.-uT*.55,2.))-.5)*.0075;c=mix(c,po(u+vec2(a*smoothstep(.70,.46,u.y),0.),b),gr);}
  if(uOm.y>.001){vec2 z=(u-vec2(.487,.60))/vec2(.215,.46);float n=(fb(u*vec2(9.,6.)+uT*.12)-.5)*.35;c*=1.-uOm.y*bx(u,vec4(.312,.17,.660,.895),.05)*(.26+.71*smoothstep(1.02,.30,length(z)+n*.6));}}
  else if(uVr<1.5){c+=vec3(.30,.33,.40)*snow(vec2(u.x*2.,u.y)*1.15)*.75;}
  else{ // mist drifts between the peaks
   float mi=bx(u,vec4(-.1,.20,1.1,.72),.08)*smoothstep(.30,.08,m)*(1.-sk_);if(mi>0.){float f=fract(uT*.045),g=fract(uT*.045+.5);vec2 d=vec2(.034,-.003);c=mix(c,mix(po(u-d*(f-.5),b),po(u-d*(g-.5),b),abs(f*2.-1.)),mi*(1.-in_*(1.-uOm.x)));}}
  c*=1.-.60*uOm.z;if(uOm.w>.001){float r=length((u-.5)*vec2(1.5,1.7));c=mix(c,vec3(.20,.008,.006)*(.35+r),uOm.w*(.45+.55*smoothstep(.1,.9,r)));}
  return c;}
 // ---- the Fallen Star, the Feast, the River, the Companion, the Four Winds. uOm.x: mist; uOm.y: a flash of light; uOm.z: it is over; uFx: which wind you look at, how much
 float in3(float x,float a,float b,float e){return smoothstep(a-e,a,x)*smoothstep(b+e,b,x);}
 vec3 evs3(vec2 u,float b,float m){vec3 c=px(u,b);
  if(uK<15.5){float pk=smoothstep(.06,.36,c.r-c.g),sm=pk*smoothstep(.20,.08,m)*smoothstep(.56,.48,u.y);if(sm>0.)c=mix(c,flow(u,vec2(.006,-.045),.085,b),sm);
   float n=fb(vec2(u.x*18.-uT*.05,u.y*13.-uT*.22));c*=1.+pk*((n-.42)*1.25+.13*sin(uT*1.1))*smoothstep(.05,.2,m)*(1.-uOm.z)*1.1;
   float st=smoothstep(.45,.75,lum(c))*smoothstep(.10,.0,m)*smoothstep(.34,.28,u.y)*smoothstep(.45,.2,c.r-c.g);c*=1.+st*(vn(vec2(uT*2.2,floor(u.x*14.)))-.5)*1.3;
   float k=floor(uT/5.5),f=fract(uT/5.5)*5.;if(f<1.&&m<.02){vec2 a=vec2(.25+.6*h1(vec2(k,2.)),.02+.10*h1(vec2(k,5.))),d=normalize(vec2(h1(vec2(k,9.))<.5?-1.:1.,.42)),q=u-a-d*f*.38;q.y*=.5;d=normalize(d*vec2(1.,.5));float l=-dot(q,d),w=abs(q.x*d.y-q.y*d.x);c+=vec3(.95,.80,1.)*smoothstep(.0016,.0,w)*smoothstep(.13,.0,l)*step(0.,l)*sin(f*3.14);}
   float r=length((u-vec2(.513,.575))*vec2(2.,1.));c+=c*vec3(1.9,1.1,1.7)*uOm.y*exp(-r*2.6)*1.6+vec3(.55,.22,.45)*uOm.y*exp(-r*6.);
   float L=lum(c);float ds=max(pk,smoothstep(.0,.10,c.r-c.g));c=mix(c,vec3(L)*vec3(.62,.70,1.12)*(1.-.45*pk),uOm.z*(.55+.45*ds));}
  else if(uK<16.5){float s=smoothstep(.02,.0,m);if(uVr>.5&&uVr<1.5)s*=smoothstep(.56,.50,u.y)*max(smoothstep(.115,.095,u.x),smoothstep(.895,.915,u.x));if(s>0.)c=mix(c,flowK(u,vec2(.020,-.001),.032,b,c),s);
   float lf=smoothstep(.02,.08,m)*smoothstep(.34,.22,m)*smoothstep(.40,.20,u.y)*(uVr>1.5?smoothstep(.08,.20,c.r-c.g):uVr>.5?0.:smoothstep(.02,.10,c.g-c.b));if(uVr>1.5)lf=smoothstep(.03,.12,m)*smoothstep(.27,.18,u.y)*smoothstep(.06,.16,c.r-c.g);if(lf>0.)c=mix(c,px(u+vec2(sin(uT*1.1+u.x*22.+u.y*9.)*.0016,sin(uT*.9+u.x*31.)*.0012),b),lf);
   float fk=vn(vec2(uT*2.6,1.))*.6+vn(vec2(uT*6.9,4.))*.4-.5;for(int i=0;i<2;i++){vec2 p=uVr<.5?(i==0?vec2(.1045,.660):vec2(.9165,.655)):uVr<1.5?(i==0?vec2(.0845,.690):vec2(.9175,.690)):(i==0?vec2(.0870,.585):vec2(.9210,.580));float r=length((u-p)*vec2(2.,1.));c*=1.+smoothstep(.42,.02,r)*(fk*.34+.06);float f=bx(u,vec4(p-vec2(.010,.032),p+vec2(.010,.022)),.005);if(f>0.)c=mix(c,flow(u,vec2(0.,-.012),1.6,b),f*.75);}
   float r=length((u-.5)*vec2(1.5,1.1));c+=c*vec3(1.2,.85,.35)*uOm.y*exp(-r*2.2)*1.5;
   if(uVr>.5&&uVr<1.5)c*=1.+smoothstep(.10,.35,c.r-c.b)*smoothstep(.62,.30,u.y)*(vn(vec2(uT*1.9,u.x*7.))-.5)*.55;}
  else if(uK<17.5){float top=uVr<.5?.437+.088*smoothstep(.34,.03,u.x)+.072*smoothstep(.72,1.,u.x):uVr<1.5?.425+.115*smoothstep(.30,.10,u.x)+.10*smoothstep(.72,1.,u.x):.455+.085*smoothstep(.42,.05,u.x)+.045*smoothstep(.66,1.,u.x),w=smoothstep(top,top+.03,u.y)*smoothstep(.70,.60,m)*smoothstep(.865,.84,u.y);
   if(w>0.){float y=u.y-.42;vec2 n=vec2(vn(vec2(u.x*16.+uT*.16,u.y*90.-uT*.55))-.5,vn(vec2(u.x*22.-uT*.2,u.y*120.-uT*.7))-.5)*vec2(.020,.006)*y*2.;vec2 rp=(u-uRip.xy)*vec2(2.,4.6)/max(.15,y*2.2);float rr=length(rp),tt=uRip.z,ri=uRip.w*exp(-tt*1.3)*sin(rr*70.-tt*11.)*smoothstep(tt*.20+.02,tt*.20-.05,rr)*smoothstep(2.6,1.6,tt);n+=normalize(rp+1e-4)*ri*.006;
    vec3 q=flow(u+n,vec2(.0,.016),.11,b);q*=1.+(vn(vec2(u.x*30.-uT*.2,u.y*190.-uT*1.1))-.45)*smoothstep(.10,.45,lum(q))*1.1;q+=vec3(.20,.22,.26)*max(0.,ri)*.8;c=mix(c,q,w);}
   float lv=smoothstep(.10,.20,m)*smoothstep(.56,.48,m)*smoothstep(.50,.10,u.y)*smoothstep(.66,.60,u.x);if(uVr>.5&&uVr<1.5)lv*=1.-.85*bx(u,vec4(.19,.13,.38,.55),.03);if(uVr>1.5)lv*=1.-bx(u,vec4(.15,.20,.36,.56),.03);if(lv>0.)c=mix(c,px(u+vec2(sin(uT*.8+u.y*14.+u.x*8.)*.0024*smoothstep(.05,.4,u.y),0.),b),lv);
   float fl=smoothstep(.62,.72,m)*smoothstep(1.02,.80,u.y);if(fl>0.)c=mix(c,px(u+vec2(sin(uT*.9+u.x*12.)*.0030*smoothstep(1.,.5,u.y),0.),b),fl);
   if(uVr>1.5){float fk=vn(vec2(uT*2.1,3.))-.5;c*=1.+smoothstep(.16,.0,length((u-vec2(.222,.30))*vec2(2.,1.)))*fk*.7;/* her kettle steams */
    float se=exp(-pow((u.x-.296-(.41-u.y)*.06)*34.,2.))*in3(u.y,.10,.40,.10);if(se>0.)c=mix(c,vec3(.62,.62,.64),se*.62*smoothstep(.34,.78,fb(vec2(u.x*26.+uT*.06,u.y*13.+uT*.42))));}
   float mi=in3(u.y,.33,.50,.13)*smoothstep(.42,.20,m);c+=vec3(.16,.155,.18)*mi*fb(vec2(u.x*6.-uT*.07,u.y*13.+uT*.03))*1.1;
   c=mix(c,vec3(.50,.51,.56)*(.35+.9*fb(vec2(u.x*5.+uT*.10,u.y*6.-uT*.16))),uOm.x*.62);}
  else if(uK<18.5){float s=smoothstep(.02,.0,m)*smoothstep(.50,.40,u.y);if(s>0.)c=mix(c,flowK(u,vec2(.018,-.001),.030,b,c),s);
   float sk=uVr<.5?bx(u,vec4(.09,-.1,.19,.085),.03):uVr<1.5?bx(u,vec4(.205,-.1,.31,.095),.02):0.;if(sk>0.)c=mix(c,flow(u,vec2(.006,-.040),.16,b),sk);
   float lf=smoothstep(.45,.52,u.x)*smoothstep(.34,.24,u.y)*smoothstep(.04,.12,m);if(uVr>.5)lf=uVr<1.5?0.:smoothstep(.03,.12,m)*smoothstep(.36,.26,u.y)*smoothstep(.05,.14,c.r-c.g);if(uVr>1.5){float wf=bx(u,vec4(.148,.20,.226,.60),.010);if(wf>0.)c=mix(c,flow(u,vec2(.0,.055),.75,b)*1.05,wf*.9);}if(lf>0.)c=mix(c,px(u+vec2(sin(uT*1.2+u.x*26.+u.y*11.)*.0020,sin(uT*.95+u.x*34.)*.0014),b),lf);
   float fk=vn(vec2(uT*2.4,1.))*.6+vn(vec2(uT*6.1,4.))*.4-.5,r=length((u-(uVr<.5?vec2(.112,.52):uVr<1.5?vec2(.181,.455):vec2(.088,.515)))*vec2(2.,1.));c*=1.+smoothstep(.34,.02,r)*fk*.5*smoothstep(.0,.2,c.r-c.b);float f=bx(u,uVr<.5?vec4(.098,.47,.125,.55):uVr<1.5?vec4(.165,.42,.198,.478):vec4(.070,.48,.106,.535),.006);if(f>0.)c=mix(c,flow(u,vec2(0.,-.014),1.4,b),f*.7);
   c*=1.+(vn(vec2(uT*.25,u.x*2.))-.5)*.10;}
  else{float s=smoothstep(.02,.0,m),hz=smoothstep(.66,.60,u.y);if(s>0.){vec2 d=mix(vec2(.030,.010),vec2(.034,-.006),smoothstep(.2,.4,u.x));d=mix(d,vec2(-.018,-.002),smoothstep(.55,.75,u.x));d=mix(d,vec2(-.036,.004),smoothstep(.80,.92,u.x));float sea=smoothstep(.475,.50,u.y);c=mix(c,flowK(u,mix(d,vec2(.010,.001),sea),mix(.10,.16,sea),b,c),s);c*=1.+s*sea*(vn(vec2(u.x*50.-uT*.5,u.y*120.+uT*.9))-.45)*.5;}
   float rb;if(uVr<.5)rb=in3(u.y,.37,.62,.02)*max(max(smoothstep(.070,.20,u.x)*step(u.x,.22),smoothstep(.322,.46,u.x)*step(u.x,.52)),max(smoothstep(.655,.77,u.x)*step(u.x,.80),smoothstep(.930,.80,u.x)*step(.79,u.x)))*smoothstep(.55,.35,m);
   else if(uVr<1.5)rb=in3(u.y,.43,.66,.02)*max(max(smoothstep(.155,.23,u.x)*step(u.x,.25),smoothstep(.385,.49,u.x)*step(u.x,.51)),max(smoothstep(.675,.77,u.x)*step(u.x,.79),max(smoothstep(.845,.775,u.x)*step(.765,u.x),smoothstep(.91,1.,u.x))))*smoothstep(.55,.35,m);
   else rb=in3(u.y,.28,.55,.02)*max(max(smoothstep(.074,.20,u.x)*step(u.x,.235),smoothstep(.326,.47,u.x)*step(u.x,.50)),max(smoothstep(.660,.80,u.x)*step(u.x,.82),smoothstep(.935,.78,u.x)*step(.75,u.x)))*smoothstep(.55,.35,m);
   if(rb>0.)c=mix(c,px(u+vec2(0.,sin(u.x*46.-uT*7.)*.010+sin(u.x*83.-uT*11.)*.004)*rb,b),smoothstep(.08,.2,m+rb*.2));
   c+=vec3(.44,.50,.58)*snow(vec2(u.x*2.-uT*.25,u.y)*1.1)*smoothstep(.32,.14,u.x)*(1.-.5*min(1.,uB));
   float li=step(.80,h1(vec2(floor(uT*.45),3.)))*pow(max(0.,1.-fract(uT*.45)*3.),2.)*(.6+.4*sin(uT*60.));c*=1.+li*1.5*s*in3(u.x,.22,.44,.10)*hz;
   float q=uFx.x<.5?in3(u.x,-.1,.17,.17):uFx.x<1.5?in3(u.x,.27,.42,.17):uFx.x<2.5?in3(u.x,.60,.73,.17):in3(u.x,.86,1.1,.17);c*=1.+uFx.w*(q*.30-.30*(1.-q));}
  return c;}
 // ---- the Fates, the Armory, the Godsend. uOm.y: a blow at the anvil lights the hall; uOm.z: it is over; uFx: gold light
 vec3 evs(vec2 u,float b,float m){vec3 c=px(u,b);
  if(uK<12.5&&uVr>.5){if(uVr<1.5){ // the Norns: cold light moves on the well behind them, a little snow sifts down
    float w=bx(u,vec4(.315,.27,.70,.485),.03)*smoothstep(.10,.03,m)*smoothstep(.0,.05,c.b-c.r);if(w>0.){c=mix(c,flow(u,vec2(.010,.002),.10,b),w);c*=1.+w*(fb(vec2(u.x*26.-uT*.16,u.y*60.+uT*.22))-.42)*1.5;}
    c+=vec3(.20,.22,.25)*snow(gl_FragCoord.xy/uR.y)*(1.-.6*min(1.,uB))*(1.-smoothstep(.55,.72,u.y))*.8;}
   else{ // the register: the little lamp, the ghost lanterns
    float r=length((u-vec2(.170,.645))*vec2(2.,1.)),fk=vn(vec2(uT*2.6,1.))*.6+vn(vec2(uT*7.3,4.))*.4-.5;c*=1.+smoothstep(.70,.02,r)*fk*.40;float f=bx(u,vec4(.157,.605,.184,.682),.005);if(f>0.)c=mix(c,flow(u,vec2(0.,-.012),1.5,b),f*.65);
    float g=max(el(u,vec4(.274,.115,.045,.11),.8),el(u,vec4(.777,.145,.04,.10),.8))*smoothstep(.02,.10,c.g-c.r);c*=1.+g*(vn(vec2(uT*1.1,u.x*20.))-.45)*.8;}}
  else if(uK<12.5){ // hundreds of threads run down out of the dark; the little lamp
   float th=smoothstep(.05,.16,lum(c))*smoothstep(.46,.34,u.y)*smoothstep(.16,.09,m);c*=1.+th*(vn(vec2(u.x*150.,u.y*7.-uT*.75))-.42)*1.0;
   float r=length((u-vec2(.112,.795))*vec2(2.,1.)),fk=vn(vec2(uT*2.6,1.))*.6+vn(vec2(uT*7.3,4.))*.4-.5;c*=1.+smoothstep(.62,.02,r)*fk*.42;
   float f=bx(u,vec4(.100,.745,.124,.815),.004);if(f>0.)c=mix(c,flow(u,vec2(0.,-.010),1.5,b),f*.6);}
  else if(uK>14.5)return evs3(u,b,m);
  else if(uK<13.5){float t=uOm.z,on=1.-smoothstep(0.,.52,t);
   float fu=bx(u,uVr<.5?vec4(.372,.125,.728,.640):uVr<1.5?vec4(.390,.220,.670,.640):vec4(.362,.165,.642,.645),.02)*smoothstep(.17,.09,m)*smoothstep(.10,.28,c.r-c.b);if(fu>0.)c=mix(c,flow(u,vec2(.004,-.050),.34,b),fu*.85)*(1.+fu*(fb(vec2(u.x*16.,u.y*11.+uT*1.5))-.45)*1.5);
   float fk=vn(vec2(uT*1.7,2.))*.6+vn(vec2(uT*4.9,6.))*.4-.5,hot=smoothstep(.03,.22,c.r-c.b);c*=1.+hot*(fk*.32+uOm.y*.38);c+=vec3(.07,.022,.006)*uOm.y*smoothstep(.85,.1,length((u-vec2(.5,.80))*vec2(1.6,1.)));
   if(t>.001){vec3 o=po(u,b);float em=bx(u,uVr<.5?vec4(.40,.56,.70,.70):uVr<1.5?vec4(.42,.53,.64,.665):vec4(.40,.52,.61,.65),.03)*smoothstep(.06,.25,o.r-o.b);o*=1.+em*(fb(vec2(u.x*30.,u.y*30.-uT*.15)+uT*.12)-.45)*1.4;c=mix(c*mix(.05,1.,on),o*1.35*smoothstep(.46,1.,t),smoothstep(.42,.56,t));}}
  else{float s=smoothstep(.02,.0,m)*(uVr<.5?smoothstep(.31,.24,u.y):uVr<1.5?smoothstep(.37,.28,u.y):smoothstep(.46,.36,u.y));if(s>0.)c=mix(c,flow(u,vec2(.022,-.002),.035,b),s);
   float L=lum(c);c=mix(c,mix(vec3(L),c,.62)*vec3(.62,.68,.86),uOm.z*.75);
   if(uFx.w>.001){vec2 z=gl_FragCoord.xy/uR-uFx.xy;c+=c*vec3(1.6,1.1,.42)*uFx.w*exp(-dot(z,z)*3.)*2.+vec3(.20,.13,.04)*uFx.w*exp(-dot(z,z)*5.);}}
  return c;}
 void main(){float b=uB;bool bk=uPg>.5&&!gl_FrontFacing;vec2 u=bk?vB:v;vec3 P_=bk?PB:P;float m=dep(1.-abs(1.-mod(u,2.)));vec3 c=px(u,b);
  if(uK>11.5)c=evs(u,b,m);else if(uK>10.5)c=capt(u,b,m);else if(uK>9.5)c=occ(u,b,m);else if(uK>8.5)c=lib(u,b,m);
  else if(uK>5.5)c=finds(u,b,m);
  else if(uK>3.5){
   if(uK<4.5){ // the oracle: mist that turns inside the seeing-object, and what forms in it. uOm: mist, picture, gone dark, breaking up
    vec2 p=(u-uOb.xy)/uOb.zw;float r=length(p),dk=uOm.z;
    if(uVr<.5){ // the bowl at Delphi: still black water, breath from the cleft in the rock, and a pillar of vapour over the bowl
     vec2 w=(u-uSea.xy)/uSea.zw;float wa=smoothstep(1.,.90,length(w));float g=vn(vec2(u.x*15.+uT*.10,u.y*92.-uT*.28))*.6+vn(vec2(u.x*29.-uT*.14,u.y*170.+uT*.22))*.4;g*=g;
     c*=1.+wa*(g*1.5-.36)*smoothstep(.02,.12,lum(c));vec3 av=textureLod(ob,vec2(.5+w.x*.3,.8-w.y*.12),4.5).rgb;c+=wa*(av*.20*uOm.y+vec3(.10,.095,.11)*uOm.x*.5)*(.5+g*1.7);
     float cx=mix(.235,.075,smoothstep(.62,1.,u.y+.04)),cr=smoothstep(.10,.0,abs(u.x-cx+.03*(vn(vec2(u.y*7.+uT*.22,2.))-.5)))*smoothstep(.36,.66,u.y);c+=vec3(.15,.14,.165)*cr*smoothstep(.36,.85,fb(vec2(u.x*17.,u.y*8.+uT*.30)))*(1.-.7*dk);
     float n=fb(vec2(p.x*2.1+.35*sin(p.y*2.4+uT*.3),p.y*1.7+uT*.34)+.8*vec2(vn(p*2.+uT*.12),0.)),e=r*(p.y>0.?1.+p.y*.18:1.);
     float ms=smoothstep(1.12,.35,e+(n-.5)*.9)*uOm.x;vec3 mc=mix(vec3(.075,.068,.085),vec3(.56,.52,.55),smoothstep(.24,.80,n));c=mix(c,mc,ms*(.40+.75*n));
     float k=smoothstep(1.02,.60,e+(n-.5)*.50)*smoothstep(n-.30,n+.30,uOm.y*1.65-.30);vec2 q=p*.50+.5+(vec2(fb(p*2.3+uT*.4),fb(p*2.3+9.-uT*.4))-.5)*(.012+uOm.w*.75);vec3 f=textureLod(ob,clamp(q,0.,1.),b).rgb;f=mix(f,mc,.10+.22*smoothstep(.45,1.,e));c=mix(c,f*1.30,k*(1.-uOm.w*.35));}
    else{ // a ball: the picture and the mist are seen through its curve
     float z=sqrt(max(0.,1.-r*r)),in_=smoothstep(1.,.965,r),hd=mix(1.,smoothstep(.09,.24,lum(c)),smoothstep(.45,.72,p.y));in_*=hd;vec2 q=p/(.55+.45*z);
     vec2 wv=vec2(fb(q*1.4+uT*.10),fb(q*1.4+7.-uT*.085));float n=fb(q*1.7+wv*1.7+vec2(uT*.05,-uT*.08));vec3 m0=c*(.42+1.12*n);vec3 sm=px(uOb.xy+(u-uOb.xy)*.55,5.)*(.36+1.25*smoothstep(.25,.8,n));m0=mix(m0,sm,.55*uOm.x);
     {float h=mix(.34,.24,uOm.x),L=max(lum(m0),h);m0*=(h+(1.-exp(-(L-h)*1.7))*.36)/L;}float k=smoothstep(n-.30,n+.30,uOm.y*1.65-.30);vec2 f2=p*(.44+.05*r*r)+.5+(vec2(fb(q*2.4+uT*.4),fb(q*2.4+9.-uT*.4))-.5)*(.010+uOm.w*.75);vec3 f=textureLod(ob,clamp(f2,0.,1.),b).rgb;f*=min(1.10,.30/max(.05,lum(textureLod(ob,vec2(.5),8.).rgb)))*(1.-.56*pow(r,5.));f+=c*(.10+.55*smoothstep(.72,1.,r));
     vec3 g=mix(m0,f,k*(1.-uOm.w*.35));{float L=max(lum(g),.36);g*=(.36+(1.-exp(-(L-.36)*1.7))*.34)/L;} // no glare: the brightest parts stay oil paint
   g=mix(g,vec3(lum(g))*mix(vec3(.12,.13,.14),vec3(.16,.15,.15),step(1.5,uVr)),dk);c=mix(c,g,in_);
     c*=1.-dk*(1.-in_)*.62*smoothstep(3.0,.9,r);c+=(1.-in_)*c*uOm.y*.30*smoothstep(2.2,1.,r);
     if(uVr<1.5){float w=smoothstep(.80,.86,u.x)*smoothstep(.62,.48,u.y)*smoothstep(.20,.06,m);if(w>0.)c+=vec3(.30,.36,.46)*snow(vec2(u.x*2.,u.y)*1.5)*w;}
     else{float w=smoothstep(.755,.785,u.x)*smoothstep(.72,.60,u.y)*smoothstep(.26,.10,m);if(w>0.){float g2=vn(vec2(u.x*90.,u.y*420.-uT*1.2));c*=1.+w*smoothstep(.36,.46,u.y)*(g2-.5)*1.3*smoothstep(.05,.2,lum(c));c+=vec3(.20,.24,.32)*rain(vec2(u.x*2.,u.y))*w*.55;}
      vec2 e=(u-vec2(.053,.375))*vec2(2.,1.);c*=1.+smoothstep(.16,.02,length(e))*.42*(vn(vec2(uT*2.6,4.))-.5);}}}
   else{ // the gambler's table: two lamps that burn unevenly, weather outside
    vec2 l=uVr<.5?vec2(.079,.110):uVr<1.5?vec2(.084,.090):vec2(.083,.160);
    for(int i=0;i<2;i++){vec2 e=(u-vec2(i<1?l.x:(uVr>1.5?.948:.926),l.y))*vec2(2.,1.);float fk=vn(vec2(uT*2.4,float(i)*9.))-.5+.5*(vn(vec2(uT*6.5,float(i)*5.))-.5);c*=1.+smoothstep(.34,.03,length(e))*.42*fk;}
    c*=1.+.05*(vn(vec2(uT*2.1,3.))-.5);
    if(uVr<.5){float w=smoothstep(.05,.0,m)*bx(u,vec4(.50,.08,.70,.36),.02);if(w>0.){float g=vn(vec2(u.x*120.+uT*.3,u.y*620.-uT*1.2));c*=1.+w*smoothstep(.24,.27,u.y)*(g-.5)*1.5;c=mix(c,flow(u,vec2(.010,0.),.04,b),w*smoothstep(.22,.18,u.y));}}
    else if(uVr<1.5){float w=smoothstep(.13,.05,m)*bx(u,vec4(.575,.11,.775,.56),.012);if(w>0.){c=mix(c,flow(u,vec2(-.012,.004),.34,b),w*smoothstep(.30,.36,u.y)*.85);c+=vec3(.17,.21,.27)*rain(vec2(u.x*2.,u.y)*1.1+vec2(u.y*.35,0.))*w*.75;}}
    else{float w=smoothstep(.085,.02,m)*smoothstep(.60,.50,u.y);if(w>0.)c=mix(c,flow(u,vec2(.018,-.001),.04,b),w);}}}
  else if(uK<.5){ // the beach: the sky turns while you sleep, the stars drawing out into lines; moonlight moves on the water
   float a=smoothstep(.022,.0,m)*smoothstep(uHz,uHz-.035,u.y);if(a>0.){vec3 t=vec3(0.);vec2 pv=vec2(.36,-.30);int n=uTr>.001?30:1;float j=h1(gl_FragCoord.xy);for(int i=0;i<n;i++){float k=(float(i)+(n>1?j:0.))/30.,an=uSky-uTr*k*.20;vec2 q=(u-pv)*vec2(2.,1.);float cs=cos(an),sn=sin(an);q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs)/vec2(2.,1.)+pv;q=1.-abs(1.-mod(q,2.));t=max(t,textureLod(sk,q,b).rgb*(1.-.55*k*step(.001,uTr)));}
    t=mix(t,t*1.15+vec3(.018,.022,.030),smoothstep(.18,.50,u.y));c=mix(c,t,a);}
   if(uVr>1.5){float cu=bx(u,vec4(-.1,.335,1.1,.50),.03)*smoothstep(.20,.05,m)*(1.-a);if(cu>0.)c=mix(c,flow(u,vec2(.022,.0),.045,b),cu);}
   float se=bx1(u,uSea,.012)*smoothstep(.16,.02,m);float glt=vn(vec2(u.x*70.+uT*.25,u.y*620.-uT*1.1))*vn(vec2(u.x*150.-uT*.4,u.y*900.+uT*.7));c*=1.+se*(glt*3.4-.75)*smoothstep(.05,.22,lum(c));}
  else if(uK<1.5){ // the forge: the lava falls, the pit crawls, the air above it shakes
   float hz=bx(u,vec4(uPit.x-.20,uPit.y-.40,1.06,uPit.y+.01),.10);u+=hz*(vec2(vn(vec2(u.x*42.,u.y*30.+uT*1.5)),vn(vec2(u.x*38.+5.,u.y*26.+uT*1.3)))-.5)*.0032;
   vec3 k=px(u,b);float hot=smoothstep(.10,.42,k.r-k.b*1.2)*smoothstep(.30,.60,k.r);
   float ly=step(uVr,.5),fa=ly*bx(u,vec4(.470,-.05,.560,.385),.012)*step(m,.35);float pt=smoothstep(1.,.93,length((u-uPit.xy)/uPit.zw));float lo=ly*bx(u,vec4(.24,.44,.385,.60),.02)*step(m,.5);
   c=k;if(fa>0.)c=mix(c,flow(u,vec2(0.,.050),.85,b)*(1.+.25*(vn(vec2(u.x*160.,u.y*30.-uT*5.))-.5)),fa*smoothstep(.02,.25,hot+.15));
   if(pt>0.){vec3 q=ly>.5?flow(u,vec2(-.014,.0045),.11,b):px(u,b);float cr=smoothstep(.16,.5,q.r-q.b);float pul=vn(vec2(u.x*26.-uT*.10,u.y*44.+uT*.05));q*=1.+cr*(pul*1.1-.35);q+=vec3(1.,.34,.05)*cr*smoothstep(.62,.9,pul)*.35;c=mix(c,q,pt);}
   if(lo>0.)c=mix(c,flow(u,vec2(0.,.020),.45,b),lo*hot);
   c*=1.+hot*(1.-pt)*(ly>.5?.16:.55)*(vn(vec2(uT*1.7,u.x*4.))-.5);
   if(uVr>.5&&uVr<1.5){float w=bx(u,vec4(.738,.17,.856,.50),.006)*smoothstep(.16,.06,m);if(w>0.)c=mix(c,c*.95+vec3(.42,.47,.54)*snow(vec2(u.x*2.,u.y)*1.9),w);}
   if(uVr>1.5){float w=bx(u,vec4(.20,.02,.86,.36),.03)*smoothstep(.10,.03,m);if(w>0.)c=mix(c,flow(u,vec2(.020,-.003),.05,b),w);}}
  else if(uK>2.5){ // the market: water and light behind the counter
   if(uVr<.5){float se=bx(u,vec4(.495,.447,.915,.615),.012)*smoothstep(.30,.08,m);float g=vn(vec2(u.x*80.+uT*.25,u.y*520.-uT*1.1))*vn(vec2(u.x*170.-uT*.4,u.y*800.+uT*.7));c*=1.+se*(g*3.2-.70)*smoothstep(.05,.25,lum(c));float cu=smoothstep(.02,.0,m)*smoothstep(.42,.32,u.y);if(cu>0.)c=mix(c,flow(u,vec2(.018,0.),.030,b),cu);}
   else if(uVr<1.5){float w=bx(u,vec4(.05,.485,.965,.632),.016)*smoothstep(.66,.54,m);if(w>0.){vec2 n=vec2(vn(vec2(u.x*22.+uT*.22,u.y*110.-uT*.5)),vn(vec2(u.x*30.-uT*.2,u.y*90.+uT*.4)))-.5;vec2 q=u+n*vec2(.007,.010);float hi=0.;
      if(uRip.w>.001){vec2 e=(u-uRip.xy)*vec2(1.,3.6);float r=length(e),ph=(r-uRip.z*.13)*150.,en=exp(-pow((r-uRip.z*.13)*16.,2.))*exp(-uRip.z*1.1)*uRip.w;q+=normalize(e+1e-5)*sin(ph)*en*.010;hi=max(0.,cos(ph))*en;}
      vec3 k=px(q,b);k*=1.+.55*(vn(vec2(u.x*46.+uT*.3,u.y*260.-uT*.8))-.45);k+=vec3(.10,.17,.14)*hi;c=mix(c,k,w);}
    float gr=smoothstep(.02,.10,c.g-max(c.r,c.b)*.9)*smoothstep(.42,.30,u.y)*smoothstep(.12,.03,m);if(gr>0.){vec3 k=flow(u,vec2(.012,-.010),.07,b);k*=.72+.75*vn(vec2(u.x*46.-uT*.16,uT*.10));c=mix(c,k,gr);}}
   else{float wf=bx(u,vec4(.735,.285,.805,.475),.014)*smoothstep(.40,.20,m);if(wf>0.)c=mix(c,flow(u,vec2(0.,.030),.62,b),wf);float mi=bx(u,vec4(.36,.24,.90,.60),.05)*smoothstep(.20,.06,m)*(1.-wf);if(mi>0.)c=mix(c,flow(u,vec2(.020,-.002),.045,b),mi);
    for(int i=0;i<2;i++){vec2 e=(u-vec2(i<1?.079:.943,.150))*vec2(2.,1.);c*=1.+smoothstep(.13,.05,length(e))*.38*(vn(vec2(uT*2.3,float(i)*9.))-.5);}}}
  else{ // the altar: the last light on the sea, slow cloud, and a dim glow that wanders over the mirror
   float se=bx1(u,uSea,.012)*smoothstep(.14,.02,m);float g=vn(vec2(u.x*90.+uT*.2,u.y*700.-uT*.9));c*=1.+se*(g-.5)*1.3*smoothstep(.05,.25,lum(c));
   float cu=smoothstep(.02,.0,m)*smoothstep(.36,.28,u.y);if(cu>0.){vec3 q=flow(u,vec2(.020,.0),.030,b);c=mix(c,q,cu);}}
  // light: every lamp warms what is near it in the real space of the picture
  vec3 g=c;for(int i=0;i<3;i++){vec3 q=P_-uL[i].xyz;float r=dot(q,q)/(uL[i].w*uL[i].w);g+=(c*2.2+vec3(.006))*uLc[i]*exp(-r*1.6);}
  vec2 e=gl_FragCoord.xy/uR-.5;g*=1.-.42*smoothstep(.30,.95,length(e*vec2(1.,1.1)));if(uVr>.5&&uVr<1.5&&uK>1.5&&uK<2.5)g+=vec3(.30,.31,.34)*snow(gl_FragCoord.xy/uR.y*vec2(1.,1.))*(1.-.6*min(1.,uB));g*=(1.-uDim)*(bk?vS.y:vS.x);g+=(h1(gl_FragCoord.xy)-.5)/255.;o=vec4(g,1.);}`);
 {const nx=520,ny=260,V=new Float32Array((nx+1)*(ny+1)*2),I=new Uint32Array(nx*ny*6);let k=0;for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){V[k++]=-.13+1.26*i/nx;V[k++]=-.13+1.26*j/ny}k=0;for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const p=j*(nx+1)+i;I.set([p,p+1,p+nx+1,p+1,p+nx+2,p+nx+1],k);k+=6}
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,V,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);const q=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,q);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);gl.enable(gl.DEPTH_TEST);var NI=I.length}
 // ---- fire: moving air with heat in it (stable fluids), drawn over the picture ----
 const [fc,fx]=mk('pf',{antialias:false,alpha:true,premultipliedAlpha:true});const NX=256,NY=224;
 const FV=`in vec2 a;out vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}`,PX=`const vec2 px=vec2(${(1/NX).toFixed(7)},${(1/NY).toFixed(7)}),dom=vec2(1.,${(NY/NX).toFixed(5)});`;
 let air=null;if(fx.getExtension('EXT_color_buffer_float')||fx.getExtension('EXT_color_buffer_half_float')){fx.getExtension('OES_texture_float_linear');air={
  st:prog(fx,FV,`in vec2 u;out vec4 o;uniform sampler2D s;uniform float uD,uT,uP,uWd,uHw,uSm;${PX}${NS}
   float cu(vec2 p){return (texture(s,p+vec2(px.x,0.)).y-texture(s,p-vec2(px.x,0.)).y)-(texture(s,p+vec2(0.,px.y)).x-texture(s,p-vec2(0.,px.y)).x);}
   void main(){vec2 v=texture(s,u).xy;vec2 m=u-.5*uD*v/dom;v=texture(s,m).xy;vec4 c=texture(s,u-uD*v/dom);float k=cu(u);vec2 e=vec2(abs(cu(u+vec2(0.,px.y)))-abs(cu(u-vec2(0.,px.y))),abs(cu(u-vec2(px.x,0.)))-abs(cu(u+vec2(px.x,0.))));e/=length(e)+1e-4;
   vec2 w=u*dom;w.x-=.5;c.xy+=uD*e*k*4.2;float rx=w.x/uHw;c.z=max(0.,c.z*exp(-uD*.8)-uD*(1.85+.45*rx*rx));c.w*=exp(-uD*.55);float f=0.;
   for(int i=0;i<7;i++){float a=float(i),q=(a-3.)/3.,z=vn(vec2(uT*(1.05+.21*a),a*7.3));vec2 g=w-vec2(q*uHw*.82+.12*uHw*(vn(vec2(uT*.8,a*3.1+40.))-.5),.085+.030*sin(a*2.4+1.)*uHw*4.);f=max(f,smoothstep(1.,.25,length(g/vec2(uHw*.36,.036)))*smoothstep(.10,.50,z+.24*(1.-abs(q)))*(1.-.55*abs(q)));}
   f*=uP;c.z=mix(c.z,1.28,clamp(f*uD*20.,0.,1.));c.w=mix(c.w,1.,clamp(f*uD*uSm,0.,1.));c.y+=uD*(c.z*6.4+c.w*.8);c.x+=uD*c.z*((vn(vec2(w.x*13.,w.y*9.-uT*4.2))-.5)*6.+(vn(vec2(w.x*5.+9.,w.y*4.-uT*2.1))-.5)*4.-w.x*1.2);
   c.x+=uD*uWd*(.35+w.y);c.xy*=exp(-uD*.9);float b=smoothstep(0.,.05,u.x)*smoothstep(1.,.95,u.x);c.xy*=b;c.zw*=b;c.y*=smoothstep(0.,.02,u.y);o=c;}`),
  dv:prog(fx,FV,`in vec2 u;out vec4 o;uniform sampler2D s;${PX}void main(){o=vec4(.5*(texture(s,u+vec2(px.x,0.)).x-texture(s,u-vec2(px.x,0.)).x+texture(s,u+vec2(0.,px.y)).y-texture(s,u-vec2(0.,px.y)).y),0.,0.,1.);}`),
  jc:prog(fx,FV,`in vec2 u;out vec4 o;uniform sampler2D s,d;${PX}void main(){float p=texture(s,u+vec2(px.x,0.)).x+texture(s,u-vec2(px.x,0.)).x+texture(s,u+vec2(0.,px.y)).x+texture(s,u-vec2(0.,px.y)).x;o=vec4((p-texture(d,u).x)*.25*step(u.y,1.-px.y),0.,0.,1.);}`),
  pj:prog(fx,FV,`in vec2 u;out vec4 o;uniform sampler2D s,d;${PX}void main(){vec4 c=texture(s,u);c.xy-=.5*vec2(texture(d,u+vec2(px.x,0.)).x-texture(d,u-vec2(px.x,0.)).x,texture(d,u+vec2(0.,px.y)).x-texture(d,u-vec2(0.,px.y)).x);o=c;}`)};
  const T=()=>{const t=fx.createTexture();fx.bindTexture(fx.TEXTURE_2D,t);fx.texImage2D(fx.TEXTURE_2D,0,fx.RGBA16F,NX,NY,0,fx.RGBA,fx.HALF_FLOAT,null);for(const k of[fx.TEXTURE_WRAP_S,fx.TEXTURE_WRAP_T])fx.texParameteri(fx.TEXTURE_2D,k,fx.CLAMP_TO_EDGE);for(const k of[fx.TEXTURE_MIN_FILTER,fx.TEXTURE_MAG_FILTER])fx.texParameteri(fx.TEXTURE_2D,k,fx.LINEAR);const f=fx.createFramebuffer();fx.bindFramebuffer(fx.FRAMEBUFFER,f);fx.framebufferTexture2D(fx.FRAMEBUFFER,fx.COLOR_ATTACHMENT0,fx.TEXTURE_2D,t,0);return {t,f}};
  air.S=[T(),T()];air.P=[T(),T()];air.D=T();if(fx.checkFramebufferStatus(fx.FRAMEBUFFER)!=fx.FRAMEBUFFER_COMPLETE)air=null}
 // flames painted in five tones with a ragged brush edge; uCol 1: the altar's paler offering fire
 const PF=prog(fx,`in vec2 a;out vec2 u,w;uniform vec4 uQ;void main(){u=a*.5+.5;w=a;gl_Position=vec4(uQ.xy+a*uQ.zw,0.,1.);}`,`in vec2 u,w;out vec4 o;uniform sampler2D s;uniform float uA,uCol;${NS}void main(){vec2 q=u+(vec2(vn(w*70.),vn(w*70.+9.))-.5)*.007;vec4 c=texture(s,q);float br=vn(vec2(u.x*90.+c.x*3.,u.y*26.));float top=smoothstep(1.,.80,u.y),t=c.z*top*(.80+.40*br);
  vec3 k=mix(vec3(.30,.045,.01),vec3(.86,.24,.03),smoothstep(.10,.42,t));k=mix(k,vec3(1.,.52,.11),smoothstep(.34,.70,t));k=mix(k,vec3(1.,.84,.46),smoothstep(.70,1.14,t));k=mix(k,mix(vec3(.55,.20,.06),vec3(1.,.93,.72),smoothstep(.2,.9,t)),uCol*.55);
  float a=smoothstep(.05,.34,t)*(.80+.20*smoothstep(.12,.30,u.y))*smoothstep(.030,.105,u.y+(vn(vec2(u.x*34.,u.y*9.-c.x*.2))-.5)*.075-.030*smoothstep(.10,.30,abs(u.x-.5)));o=vec4(k*a*1.1,a*.84)*uA;}`);
 const PG=prog(fx,`in vec2 a;out vec2 w;uniform vec4 uQ;void main(){w=a;gl_Position=vec4(uQ.xy+a*uQ.zw,0.,1.);}`,`in vec2 w;out vec4 o;uniform vec3 uCo;void main(){float r=length(w);o=vec4(uCo*exp(-r*r*4.2)*smoothstep(1.,.6,r),0.);}`);
 // sparks: short strokes along their path
 const PS=prog(fx,`in vec4 a;out vec2 v;void main(){v=a.zw;gl_Position=vec4(a.xy,0.,1.);}`,`in vec2 v;out vec4 o;void main(){float e=1.-abs(v.x);o=vec4((vec3(1.,.36,.06)*e+vec3(1.,.72,.38)*e*e*e)*v.y,0.);}`);
 const qb=fx.createBuffer();fx.bindBuffer(fx.ARRAY_BUFFER,qb);fx.bufferData(fx.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),fx.STATIC_DRAW);const sb=fx.createBuffer(),SB=new Float32Array(700*24);fx.bindBuffer(fx.ARRAY_BUFFER,sb);fx.bufferData(fx.ARRAY_BUFFER,SB.byteLength,fx.DYNAMIC_DRAW);fx.enableVertexAttribArray(0);
 let obT=null;const obSet=im=>{gl.activeTexture(gl.TEXTURE3);if(obT)gl.deleteTexture(obT);obT=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,obT);if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)};obSet(0);
 const quad=()=>{fx.bindBuffer(fx.ARRAY_BUFFER,qb);fx.vertexAttribPointer(0,2,fx.FLOAT,false,0,0)},T5=(t,k)=>{fx.activeTexture(fx.TEXTURE0+k);fx.bindTexture(fx.TEXTURE_2D,t)};
 // a fire is {X,Y: the middle of its foot in the painting, W: width of its air, hw: half width of what burns, p: how strong, on: 0..1}
 let fire=null,sim=0,acc=0,wind=0;
 function airStep(dt){sim+=dt;fx.disable(fx.BLEND);fx.viewport(0,0,NX,NY);quad();const D=()=>fx.drawArrays(fx.TRIANGLE_STRIP,0,4),to=k=>fx.bindFramebuffer(fx.FRAMEBUFFER,k.f),use=p=>{fx.useProgram(p.p);return p.u};let u=use(air.st);fx.uniform1i(u.s,0);T5(air.S[0].t,0);fx.uniform1f(u.uD,dt);fx.uniform1f(u.uT,sim);fx.uniform1f(u.uP,fire.p*fire.on);fx.uniform1f(u.uHw,fire.hw);fx.uniform1f(u.uWd,wind);fx.uniform1f(u.uSm,fire.sm||0);to(air.S[1]);D();air.S.reverse();
  u=use(air.dv);fx.uniform1i(u.s,0);T5(air.S[0].t,0);to(air.D);D();u=use(air.jc);fx.uniform1i(u.s,0);fx.uniform1i(u.d,1);T5(air.D.t,1);for(let i=0;i<16;i++){T5(air.P[0].t,0);to(air.P[1]);D();air.P.reverse()}
  u=use(air.pj);fx.uniform1i(u.s,0);fx.uniform1i(u.d,1);T5(air.S[0].t,0);T5(air.P[0].t,1);to(air.S[1]);D();air.S.reverse();fx.bindFramebuffer(fx.FRAMEBUFFER,null)}
 const wipe=()=>{if(!air)return;for(const k of [...air.S,...air.P]){fx.bindFramebuffer(fx.FRAMEBUFFER,k.f);fx.clearColor(0,0,0,0);fx.clear(fx.COLOR_BUFFER_BIT)}fx.bindFramebuffer(fx.FRAMEBUFFER,null)};
 // ---- pictures ----
 const cache={},pict=(u,n)=>{const i=new Image();i.src=u;return i.decode().then(()=>i,e=>{if(n)throw e;return new Promise(r=>setTimeout(r,350)).then(()=>pict(u,1))})};
 const fetch_=n=>cache[n]||(cache[n]=Promise.all([pict(PLDIR+n+'.webp'),pict(PLDIR+n+'_d.webp'),...(/_camp$/.test(n)?[pict(PLDIR+n+'_s.webp')]:[]),...(/_(cache|grave|fount)$|(ody|wukong)_captive$|_armory$/.test(n)?[pict(PLDIR+n+'_o.webp')]:[]),...(/_(cache|grave)$/.test(n)?[pict(PLDIR+n+'_od.webp')]:[]),...(n=='odin_cache'?[pict(PLDIR+n+'_c.webp')]:[])]).catch(e=>{delete cache[n];throw e}));
 let tex=[],cur='',dm=null;
 async function bind(n){if(cur==n)return;const im=await fetch_(n),bm=await Promise.all(im.map(i=>createImageBitmap(i)));tex.forEach(t=>gl.deleteTexture(t));tex=bm.map((b,i)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,b);if(i!=1)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,i==1?gl.LINEAR:gl.LINEAR_MIPMAP_LINEAR);for(const w of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE);b.close();return t});
  const c=document.createElement('canvas');c.width=768;c.height=384;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im[1],0,0,768,384);dm=x.getImageData(0,0,768,384).data;cur=n}
 const zAt=(X,Y)=>Z(dm[(cl(Math.round(Y/4),0,383)*768+cl(Math.round(X/4),0,767))*4]/255);
 const world=(X,Y,z)=>{z=z||zAt(X,Y);return [(X-IW/2)/F*z,(IH/2-Y)/F*z,z]};
 // ---- the camera: a place in the picture's space, a shift of the lens and a zoom; it follows its goal like a weight on a spring ----
 const KEY=['x','y','z','ox','oy','s','dim','b'],cam={},vel={},goal={};let W=0,H=0,dpr=1,k0=1,mx=0,my=0,sx=0,sy=0,still=false,kind=0,env={},rip=[0,0,9,0];const om={mist:0,face:0,dark:0,brk:0},fd={M:new Float32Array(18),P:new Float32Array(32),N:new Float32Array(2),E:new Float32Array([.5,.5,.1,.1]),O:new Float32Array(8),X:new Float32Array(4)};
 const fitK=()=>Math.max(innerWidth/IW,innerHeight/IH)*1.045;
 const set=(o,now)=>{Object.assign(goal,o);if(now||still)for(const k of KEY){cam[k]=goal[k];vel[k]=0}};
 const proj=P=>{const z=P[2]-cam.z,x=(P[0]-cam.x-sx)/z*F-lx(),y=-(P[1]-cam.y-sy)/z*F-ly(),k=k0*cam.s;return [W/2+x*k,H/2+y*k,k*P[2]/z]};   // third: painting pixels -> screen pixels at that distance
 const lx=()=>{const m=Math.max(0,IW/2*1.04-W/2/(k0*cam.s));return cl(cam.ox,-m,m)},ly=()=>{const m=Math.max(0,IH/2*1.04-H/2/(k0*cam.s));return cl(cam.oy,-m,m)};
 const L=[0,1,2].map(()=>({P:[0,0,1],r:1,c:[0,0,0]}));let sky=0,trail=0,pg=null,post=null,pgA=null;
 // a page that is being turned: a net of points on the screen, each with its place in the painting for the front and for the back
 function pageDraw(u){if(!pgA){const n=pg.ns*pg.nt*6,I=new Uint16Array(n);let k=0;const w=pg.nt+1;for(let i=0;i<pg.ns;i++)for(let j=0;j<pg.nt;j++){const a=i*w+j;I.set([a,a+1,a+w,a+w,a+1,a+w+1],k);k+=6}
   pgA={v:gl.createVertexArray(),b:gl.createBuffer(),n};gl.bindVertexArray(pgA.v);gl.bindBuffer(gl.ARRAY_BUFFER,pgA.b);[[0,2,0],[1,4,8],[2,3,24]].forEach(([l,c,o])=>{gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,c,gl.FLOAT,false,36,o)});gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW)}
  gl.bindVertexArray(pgA.v);gl.bindBuffer(gl.ARRAY_BUFFER,pgA.b);gl.bufferData(gl.ARRAY_BUFFER,pg.a,gl.DYNAMIC_DRAW);gl.clear(gl.DEPTH_BUFFER_BIT);gl.uniform1f(u.uPg,1);gl.uniform4f(u.uFx,0,0,0,0);gl.drawElements(gl.TRIANGLES,pgA.n,gl.UNSIGNED_SHORT,0);gl.uniform1f(u.uPg,0);gl.bindVertexArray(null)}
 // ---- sparks: thrown in the space of the screen, under gravity ----
 let sp=[];const spark=(x,y,vx,vy,l,g,w)=>{if(sp.length<690)sp.push({x,y,vx,vy,l,m:l,g:g==null?1500:g,w:w||2,p:Math.random()*9})};
 const burst=(x,y,n,v,up)=>{for(let i=0;i<n;i++){const a=up==null?-PI*Math.random():up+(Math.random()-.5)*2.4,q=v*(.25+Math.random()*Math.random()*1.1);spark(x+(Math.random()-.5)*30,y,Math.cos(a)*q,Math.sin(a)*q,.25+Math.random()*.75,1500,1.4+Math.random()*2)}};
 function size(){const w=innerWidth,h=innerHeight,q=Math.min(1.5,devicePixelRatio||1);if(w==W&&h==H&&q==dpr)return;W=w;H=h;dpr=q;k0=fitK();for(const c of[sc,fc]){c.width=Math.round(w*q);c.height=Math.round(h*q)}}
 function render(t,dt){size();for(const k of KEY){const w=k=='dim'||k=='b'?7:4.6,a=(goal[k]-cam[k])*w*w-2*w*vel[k];vel[k]+=a*dt;cam[k]+=vel[k]*dt}const e=1-Math.exp(-dt*2.6);sx+=((still?0:mx*.045)-sx)*e;sy+=((still?0:-my*.018)-sy)*e;
  gl.viewport(0,0,sc.width,sc.height);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(P0.p);const u=P0.u,k=k0*cam.s;gl.uniform1i(u.s,0);gl.uniform1i(u.d,1);gl.uniform1i(u.sk,tex.length>2?2:0);gl.uniform1i(u.cq,tex.length>4?4:0);tex.forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)});
  gl.uniform3f(u.uC,cam.x+sx,cam.y+sy,cam.z);gl.uniform4f(u.uS,lx(),ly(),2*k/W,2*k/H);gl.uniform1f(u.uT,still?0:t);gl.uniform1f(u.uK,kind);gl.uniform1f(u.uDim,cam.dim);gl.uniform1f(u.uB,Math.max(0,cam.b));gl.uniform1f(u.uSky,sky);gl.uniform1f(u.uTr,trail);rip[2]+=dt;gl.uniform1f(u.uVr,env.vr||0);gl.uniform1f(u.uHz,env.hz||.525);gl.uniform4fv(u.uSea,env.sea||[0,0,0,0]);gl.uniform4fv(u.uPit,env.pit||[.905,.688,.174,.116]);gl.uniform4fv(u.uRip,rip);gl.uniform1i(u.ob,3);gl.activeTexture(gl.TEXTURE3);gl.bindTexture(gl.TEXTURE_2D,tex[3]||obT);if(kind>5){gl.uniformMatrix3fv(u.uPm,false,fd.M);gl.uniform2fv(u.uPp,fd.P);gl.uniform1fv(u.uPn,fd.N);gl.uniform4fv(u.uPe,fd.E);gl.uniform4fv(u.uPo,fd.O);gl.uniform4fv(u.uFx,fd.X)}gl.uniform4fv(u.uOb,env.orb||[.5,.5,.1,.2]);gl.uniform4f(u.uOm,om.mist,om.face,om.dark,om.brk);gl.uniform2f(u.uR,sc.width,sc.height);
  gl.uniform4fv(u.uL,L.flatMap(l=>[...l.P,l.r]));gl.uniform3fv(u.uLc,L.flatMap(l=>l.c));gl.uniform1f(u.uPg,0);gl.drawElements(gl.TRIANGLES,NI,gl.UNSIGNED_INT,0);if(pg)pageDraw(u);if(post)post(sc);
  // the fire
  fx.viewport(0,0,fc.width,fc.height);if(fire&&air&&!still){acc=Math.min(.05,acc+dt);while(acc>=1/60){acc-=1/60;airStep(1/60)}}
  fx.bindFramebuffer(fx.FRAMEBUFFER,null);fx.viewport(0,0,fc.width,fc.height);fx.clearColor(0,0,0,0);fx.clear(fx.COLOR_BUFFER_BIT);fx.enable(fx.BLEND);fx.blendFunc(fx.ONE,fx.ONE_MINUS_SRC_ALPHA);const N=(x,y,w,h)=>[x/W*2-1,1-y/H*2,w/W,h/H];
  if(fire&&air&&fire.A>.003){const p=proj(fire.P),w=fire.W*p[2],h=w*NY/NX;quad();fx.useProgram(PG.p);fx.uniform4fv(PG.u.uQ,N(p[0],p[1]-h*.18,w*1.5,h*1.2));const g=.20*fire.A*fire.I;fx.uniform3f(PG.u.uCo,g,g*.42,g*.10);fx.drawArrays(fx.TRIANGLE_STRIP,0,4);
   fx.useProgram(PF.p);T5(air.S[0].t,0);fx.uniform1i(PF.u.s,0);fx.uniform1f(PF.u.uA,fire.A);fx.uniform1f(PF.u.uCol,fire.pale||0);fx.uniform4fv(PF.u.uQ,N(p[0],p[1]-h*(.5-.075),w,h));fx.drawArrays(fx.TRIANGLE_STRIP,0,4)}
  if(sp.length){let n=0;sp=sp.filter(q=>{q.l-=dt;if(q.l<=0)return false;const dr=q.g>400?1.2:.8;q.vy+=(q.g-q.vy*dr)*dt;q.vx+=((q.g<400?Math.sin(q.p+q.l*6)*60+wind*60:0)-q.vx*dr)*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;
    const b=cl(q.l/q.m*1.8)*(.7+.3*Math.sin(q.p+q.l*37)),v=Math.hypot(q.vx,q.vy)||1,ln=Math.max(q.w*1.2,Math.min(26,v*.022)),ux=q.vx/v,uy=q.vy/v,ax=q.x-ux*ln,ay=q.y-uy*ln,nx=-uy*q.w,ny=ux*q.w,A=(x,y,s,z)=>{SB[n++]=x/W*2-1;SB[n++]=1-y/H*2;SB[n++]=s;SB[n++]=z};
    A(q.x+nx,q.y+ny,-1,b);A(q.x-nx,q.y-ny,1,b);A(ax+nx*.4,ay+ny*.4,-1,b*.2);A(ax+nx*.4,ay+ny*.4,-1,b*.2);A(q.x-nx,q.y-ny,1,b);A(ax-nx*.4,ay-ny*.4,1,b*.2);return q.y<H+40});
   fx.useProgram(PS.p);fx.bindBuffer(fx.ARRAY_BUFFER,sb);fx.vertexAttribPointer(0,4,fx.FLOAT,false,0,0);fx.bufferSubData(fx.ARRAY_BUFFER,0,SB.subarray(0,n));fx.drawArrays(fx.TRIANGLES,0,n/4)}}
 return {layer,fc,om,fd,set page(p){pg=p},set post(f){post=f},pic:u=>pict(u).then(i=>obSet(i)),bind,fetch:fetch_,mend(d,x,y,w,h){if(!tex[0])return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[0]);gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(d.buffer))},mips(){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex[0]);gl.generateMipmap(gl.TEXTURE_2D)},world,proj,set,render,spark,burst,size,L,get W(){return W},get H(){return H},get cam(){return cam},get calm(){return Math.abs(goal.z-cam.z)*8+Math.abs(goal.ox-cam.ox)/90+Math.abs(goal.s-cam.s)*12},
  start(k,s,e){kind=k;still=s;env=e||{};rip=[0,0,9,0];Object.assign(om,{mist:0,face:0,dark:0,brk:0});fd.N.fill(0);fd.O.fill(0);fd.X.fill(0);sp=[];sky=trail=0;pg=post=null;fire=null;wipe();sim=3;acc=0;for(const q of KEY){cam[q]=goal[q]=0;vel[q]=0}cam.s=goal.s=1;L.forEach(l=>{l.c=[0,0,0]});size()},
  set fire(f){fire=f;if(f){f.P=world(f.X,f.Y,f.z);f.on=f.on==null?1:f.on;f.A=f.A==null?1:f.A;f.I=1;wipe();if(air)for(let i=0;i<(still?150:f.pre||0);i++)airStep(1/60)}},get fire(){return fire},set wind(v){wind=v},ripple(X,Y,s){rip=[X/IW,Y/IH,0,still?0:s||1]},
  set sky(v){sky=v},get sky(){return sky},set trail(v){trail=v},mouse(x,y){mx=x;my=y},get still(){return still},
  lost(fn){for(const c of[sc,fc])c.addEventListener('webglcontextlost',e=>{e.preventDefault();fn()})}}};
