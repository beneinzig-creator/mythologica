/* How Odin's relief is lit and painted. One low key light with real cast shadows, firelight that knows which way it comes from, cold sky fill, mist lying in the
   hollows and thickening with distance; then the whole land goes through an oil brush (strokes that follow the shapes) before the painted pieces are set on it. */
const M3O=(()=>{
 const COM=`#version 300 es
precision highp float;precision highp sampler2D;uniform vec2 uR;uniform vec4 uC;uniform vec2 uA;uniform vec4 uM;uniform float uT,uF,uAu;uniform vec3 uWd,uL,uLc;uniform sampler2D sL,sS;
const float D=${M3R.D.toFixed(1)},Z0=${M3R.Z0.toFixed(1)},BB=@BB@;
vec3 prj(vec3 p,vec2 a){float q=max(0.,-p.z-Z0);p.y-=BB*q*q+uM.w;p.xz-=uM.xy;float sp=sin(a.y),cp=cos(a.y),ca=cos(a.x),sa=sin(a.x),x1=p.x*ca-p.z*sa,z1=p.x*sa+p.z*ca,k=uC.x/max(40.,D+uM.z-z1*cp-p.y*sp);return vec3(uC.y+x1*k,uC.z-(p.y*cp-z1*sp)*k,k);}
vec4 put(vec3 q,float bias){float d=uC.x/q.z,z=clamp((d-bias-30.)/@DM@,0.,1.);return vec4((q.x/uR.x*2.-1.)*d,(1.-q.y/uR.y*2.)*d,(z*2.-1.)*d,d);}
vec4 clip(vec2 s){return vec4(s.x/uR.x*2.-1.,1.-s.y/uR.y*2.,0.,1.);}
uniform sampler2D sN;float fb(vec2 p){return texture(sN,p/32.).r;}
float cloud(vec2 p){return smoothstep(.40,.68,fb(p*.0021+vec2(-uT*.020,uT*.006)));}
vec2 luv(vec2 p){return vec2((p.x+uWd.x)/(2.*uWd.x),(p.y-uWd.y)/(uWd.z-uWd.y));}
vec3 fire(vec2 p){return texture(sL,luv(p)).rgb*4.;}
float shade(vec2 p){return texture(sS,luv(p)).r;}
// which way the firelight comes from: up the slope of the light map
vec3 fdir(vec2 p){float e=16.;vec3 w=vec3(.4,.4,.2);vec2 g=vec2(dot(fire(p+vec2(e,0.))-fire(p-vec2(e,0.)),w),dot(fire(p+vec2(0.,e))-fire(p-vec2(0.,e)),w));return normalize(vec3(g.x,.16+.12*dot(fire(p),w),g.y)+vec3(0.,.02,0.));}
// air: far things sink into blue dusk, with the last warm light low in it; mist lies in the hollows
vec3 air(vec3 c,float d,float hollow,vec2 p){if(@DN@>.5)d*=D/(D+uM.z);float a=1.-exp(-max(0.,d-830.)*.00090);a*=@AK@;vec3 far=mix(vec3(@A1@),vec3(@A2@),smoothstep(1250.,2250.,d));c=mix(c,far*(1.+uF*1.6),clamp(a,0.,.84));
 float m=smoothstep(4.,60.,hollow)*(.35+.75*fb(p*.007+vec2(-uT*.05,uT*.02)))*smoothstep(560.,1100.,d)*@MD@;return mix(c,vec3(@A3@)*(1.+uF*2.),clamp(m,0.,.8));}
`;
 const HD='out vec4 o;';
 const F={
 // the lamps on the land, added up from above (rgb) in linear half-floats
 // shadow: walk from every spot toward the light and see whether a peak is in the way
 shd:[COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}`,COM+HD+`in vec2 v;uniform sampler2D s0,s1;
void main(){vec4 t=texture(s0,v);vec2 st=uL.xz/length(uL.xz),sz=vec2(2.*uWd.x,uWd.z-uWd.y);float rise=uL.y/length(uL.xz),y=max(t.r,@FL@)+3.,s=1.,d=7.;for(int i=0;i<44;i++){vec2 u=v+st*d/sz;if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)break;float h=max(texture(s0,u).r,texture(s1,u).r);s=min(s,1.-smoothstep(-.035*d-1.,.05*d+3.,h-y-rise*d));if(s<.02)break;d+=5.+d*.055;}o=vec4(s,0.,0.,1.);}`],
 sky:[COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,1.,1.);}`,
  COM+HD+`in vec2 v;uniform sampler2D s0,s1,s2;uniform vec4 uQ,uY,uB;
vec3 S(vec2 u){return texture(s0,clamp(u,.004,.996)).rgb;}
void main(){vec2 px=v*uR,q=(px-uB.xy)/uB.zw;float f=smoothstep(.95,.35,q.y);vec2 w=vec2(fb(q*vec2(9.,6.)+uT*.03),fb(q*vec2(9.,6.)+40.-uT*.02))-.5,dir=vec2(.060,-.006)*(.3+f)+w*.040;
 float p1=fract(uT*.028),p2=fract(p1+.5);vec3 c=mix(S(q-dir*(p1-.5)),S(q-dir*(p2-.5)),abs(p1*2.-1.));c*=mix(1.15,.95,f);
 // northern lights behind the World Tree: hanging sheets, drawn as folds with long rays rising off a bright hem
 vec3 au=vec3(0.);for(int i=0;i<3;i++){float k=float(i),x=q.x*(2.3+k*.8)+k*1.7,fold=sin(x*2.1+uT*(.11+.03*k))*.55+sin(x*4.7-uT*.17+k)*.22+(fb(vec2(x*1.8+uT*.05,k*7.))-.5)*1.4,hem=.52+.10*k+fold*.085,up=hem-q.y,ray=.35+.95*pow(fb(vec2(q.x*70.+fold*9.+uT*.22,k*5.+q.y*1.1)),1.6),b=smoothstep(-.018,.010,up)*exp(-max(up,0.)*(6.5-k))*ray*(.55+.45*sin(x*1.3-uT*.23));au+=mix(vec3(.10,.78,.46),vec3(.42,.16,.62),smoothstep(.04,.42,up))*max(b,0.)*(1.-.25*k);}
 c+=au*uAu*@AU@*(.20+.55*dot(c,vec3(1.)));
 if(uF>0.){vec2 b=(v-uQ.xy)/uQ.zw;c+=vec3(.42,.47,.60)*uF*(.25+1.6*dot(c,vec3(.33)))*exp(-3.*length((v-uQ.xy-uQ.zw*.4)*vec2(1.5,1.)));if(b.x>0.&&b.x<1.&&b.y>0.&&b.y<1.){vec4 t=texture(s1,b);c=c*(1.-t.a*min(1.,uF*1.6))+t.rgb*min(1.,uF*1.6);}}
 vec2 t=(px-uY.xy)/uY.zw;{float r=length((t-vec2(.5,.42))*vec2(2.1,2.3));c+=(vec3(.10,.15,.145)*uAu*@AU@+vec3(.26,.15,.06)*smoothstep(.30,.62,t.y))*exp(-r*r*2.6)*(.75+.35*fb(px*.02+uT*.05));}if(t.x>0.&&t.x<1.&&t.y>0.&&t.y<1.){float cr=smoothstep(.55,.0,t.y);vec2 s=t+vec2(sin(uT*.35+t.x*9.+t.y*4.),cos(uT*.29+t.x*7.))*.0022*cr*@AU@;vec4 y=texture(s2,s);vec3 u=y.rgb/max(y.a,.02);float gold=smoothstep(@GD@,u.r-u.b);
  vec3 bk=c;u=mix(u*vec3(@YG@),bk*.25,.15);u+=u*smoothstep(.0,-.03,textureLod(s2,s+vec2(.012,.014),2.).a-y.a)*.35;u=mix(u,vec3(@YH@),smoothstep(.55,.95,t.y)*@YF@);y.a=min(1.,y.a*1.25);u+=vec3(1.,.62,.20)*gold*@GG@*(.95+.35*sin(uT*.8+t.y*14.)+.12*sin(uT*2.3+t.x*30.));c=mix(c,u,y.a*.94);c+=vec3(.55,.32,.10)*.16*exp(-pow(length((t-vec2(.5,.52))*vec2(1.9,2.6)),2.)*5.)*(.8+.2*sin(uT*.8));}
 if(@DN@>.5)c=mix(c,vec3(@EK@)*(.8+.4*fb(px*.006+uT*.02)),max(smoothstep(.95,1.0,q.y),smoothstep(.40,.72,uA.y)));
 o=vec4(c,1.);}`],
 gnd:[COM+`in vec3 a;out vec3 w;out float dd;uniform sampler2D s1;void main(){w=a;float ax=a.x;if(@CL@>.5&&@DN@>.5){float l=texture(s1,luv(a.xz)).a;ax-=(ax-uM.x)*max(0.,a.y-l)*sin(uA.y)/max(200.,D+uM.z-(a.z-uM.y)*cos(uA.y)-(l-uM.w)*sin(uA.y))*.80;}if(@CL@>.5&&@DN@<.5){float l=texture(s1,luv(a.xz)).a;ax*=1.-max(0.,a.y-l)*.4350/(D-a.z*.9004-l*.4350)*.88;}vec3 q=prj(vec3(ax,max(a.y,@FL@),a.z),uA);dd=uC.x/q.z;gl_Position=put(q,0.);}`,
  COM+HD+`in vec3 w;in float dd;uniform sampler2D s0,s1,s2,s3,s4,s5;uniform vec3 uG;uniform vec2 uHs;uniform vec3 uE;uniform vec4 uFa[12];uniform vec4 uGd[20];uniform sampler2D sGd;const vec4 GT[@GDN@*3]=@GDT@;const vec4 GK[@GDN@*3]=@GDG@;
vec4 H(vec2 u){return texture(s1,u);}
vec3 nrm(vec2 u,float k){vec2 e=k/uHs;return normalize(vec3(H(u-vec2(e.x,0.)).r-H(u+vec2(e.x,0.)).r,10.*k,H(u-vec2(0.,e.y)).r-H(u+vec2(0.,e.y)).r));}
float gr(vec3 c){return dot(c,vec3(.4,.45,.15));}
void main(){vec2 u=luv(w.xz);vec4 t=H(u);float h=t.r;vec3 n=nrm(u,1.),nb=nrm(u,3.);float sl=1.-mix(n.y,nb.y,.35),nz=fb(w.xz*.035),n2=fb(w.xz*.011+7.);
 // paint: wind-packed snow on the flats, heath showing through low down, bare stone on every face
 vec2 su=w.xz/560.;vec3 sn=texture(s4,su).rgb;sn=mix(sn,texture(s4,su.yx*.37+.21).rgb,.35);vec3 he=texture(s5,w.xz/420.).rgb*vec3(.80,.80,.78);
 vec3 rx=texture(s3,vec2(w.z,-w.y)/330.).rgb,rz=texture(s3,vec2(w.x+w.z*.3,-w.y)/330.).rgb;float ax=smoothstep(.30,.70,abs(n.x)/(abs(n.x)+abs(n.z)+.001));vec3 rk=mix(rz,rx,ax);
 float road=t.b,up=smoothstep(120.,420.,h);float rm=smoothstep(.21,.42,sl+up*-.05+(nz-.5)*.26-gr(rk)*.10+.04);rm=max(rm,smoothstep(.36,.54,sl-up*.06));
 float ho=smoothstep(.44,.62,n2)*(1.-up)*smoothstep(.1,.35,road)*@HK@;vec3 c=mix(sn*vec3(@GS@),he*@GH@,ho);c=mix(c,rk*@RK@*mix(vec3(@RC@),vec3(.98,.98,.96),nz),rm);
 vec2 g=vec2((w.x+uG.x)/(2.*uG.x),(w.z-uG.y)/(uG.z-uG.y));if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.){vec4 r=texture(s0,g);c=c*(1.-r.a)+r.rgb;}
 // the ground a foe has changed, and the print the piece presses in: patches seen from straight above (gd.webp, three to a row, GDN rows; GT its tint, GK what glows in it), laid under the same light, oils and shadows as the land they lie in
 vec3 gw=vec3(0.);{vec2 gx=dFdx(w.xz),gy=dFdy(w.xz);for(int i=0;i<20;i++){vec4 q=uGd[i];if(q.z<=0.)continue;vec2 e=(w.xz-q.xy)/q.z;if(max(abs(e.x),abs(e.y))>1.42)continue;float id=floor(q.w),an=fract(q.x*.0137+q.y*.0071)*6.2832,ca=cos(an),sa=sin(an);mat2 m=mat2(ca,sa,-sa,ca);e=m*e;if(max(abs(e.x),abs(e.y))>.99)continue;
  vec2 k0=vec2(mod(id,3.),floor(id/3.+.01));mat2 s=m*(.1667/q.z);vec4 r=textureGrad(sGd,(k0+e*.495+.5)/vec2(3.,@GDN@.),s*gx*vec2(1.,3./@GDN@.),s*gy*vec2(1.,3./@GDN@.));float al=fract(q.w)/.98,a=r.a*al*(1.-.25*rm);vec3 u=r.rgb/max(r.a,.02),u2=u*u*(3.-2.*u);/* its lights and darks pushed apart, or the fires would wash them out */vec4 gt=GT[int(id)],gk=GK[int(id)];u2=mix(u,u2,.85)*gt.rgb;u2=mix(vec3(dot(u2,vec3(.4,.45,.15))),u2,gt.a);c=mix(c,u2,a);
  float ho2=max(1.3*step(gk.y,1.)*smoothstep(@GDR@,u.r)*smoothstep(.29,.44,u.r-u.g),1.6*smoothstep(gk.x,min(gk.x+.28,gk.x*.4+.6),u.b)*smoothstep(gk.y,gk.y+.075,u.b-u.r));ho2=max(ho2,max(gk.z*1.3*smoothstep(.80,.96,u.r)*smoothstep(.30,.48,u.r-u.b),gk.w*1.5*smoothstep(.30,.55,u.g)*smoothstep(.12,.24,u.g-u.r)));gw+=u*ho2*a*(id<.5?0.:1.)*(.55+1.1*fb(w.xz*.045+vec2(uT*.35,-uT*.22)));}}
 // the thickness of the paint catches the light too
 float b0=gr(c),bx=dFdx(b0),by=dFdy(b0);
 float d=dot(n,uL),sh=shade(w.xz),cl=1.-.55*cloud(w.xz),ao=t.g;vec3 V=normalize(vec3(uE.x-w.x,uE.y-w.y,uE.z-w.z));
 float key;vec3 sky;
 float wet=1.;if(@CL@+@RB@>.5){
  // the pillars are split from top to bottom, banded across, streaked with damp, and moss sits wherever it can hold on
  float hc=mix(w.x+w.z*.35,w.z,ax),y=w.y,f1=fb(vec2(hc*.115+y*.006,y*.010)),f2=fb(vec2(hc*.38,y*.034+7.)),f3=fb(vec2(hc*.022+3.,y*.13+f1*2.)),e=.8,g1=fb(vec2((hc+3.)*.115+y*.006,y*.010))-f1,g2=fb(vec2((hc+1.)*.38,y*.034+7.))-f2;
  wet=mix(1.,mix(.34,1.22,smoothstep(.34,.60,f1))*mix(.62,1.16,smoothstep(.34,.62,f2))*mix(.80,1.12,smoothstep(.38,.60,f3)),rm);vec2 tn=ax>.5?vec2(0.,1.):vec2(1.,0.);vec3 bp=vec3(tn.x,0.,tn.y)*(g1*3.4+g2*2.0)*rm;n=normalize(n-bp);nb=normalize(nb-bp);
  float ms=rm*smoothstep(.38,.66,n.y*.55+f2*.35+fb(w.xz*.09)*.45);c=mix(c,sn*vec3(@MS@),ms*@MA@);wet=mix(wet,1.,ms*.6);
 }
 d=dot(n,uL);key=max(0.,mix(d,dot(nb,uL),.25))*sh*cl;sky=mix(vec3(@S0@),vec3(@S1@),n.y*.5+.5)*(.75+.25*cl);sky+=vec3(.015,.085,.060)*uAu*@AU@*max(0.,dot(n,normalize(vec3(.1,.6,-.8))));
 vec3 lit=sky*(ao+(1.-ao)*.35*@DN@)*(1.30+.45*@DN@)+uLc*key*(2.5-.25*@DN@);float rim=pow(1.-max(0.,dot(n,V)),3.)*max(0.,dot(normalize(uL+vec3(0.,.3,-.5)),n))*sh;lit+=uLc*rim*.55;
 vec3 fl=fire(w.xz),fd=fdir(w.xz);lit+=fl*(.22+1.05*max(0.,dot(n,fd)))*mix(ao,1.,.4);lit*=1.+clamp((bx-by)*2.2,-.18,.22);
 {float cs=texture(sS,luv(w.xz)).g;lit*=mix(mix(.56,.27,sh),1.,cs);}vec3 k=c*lit*1.30*wet+c*vec3(.55,.70,1.)*uF*(.4+1.6*max(0.,dot(n,normalize(vec3(.1,.5,-.8)))));
 k+=gw*2.1;float mist=0.;vec3 mc=vec3(0.);if(@CL@>.5){
  // waterfalls: white threads that break and drift down the faces they were given
  for(int i=0;i<12;i++){vec4 f=uFa[i];if(f.z<=0.)continue;float dy=f.w-w.y,x=w.x-f.x-(fb(vec2(w.y*.045+f.x,1.))-.5)*7.;float in1=smoothstep(f.z*(1.+max(0.,dy)*.004),f.z*.35,abs(x))*step(f.y-34.,w.z)*step(w.z,f.y+110.)*smoothstep(-5.,2.,dy);in1*=smoothstep(.12,.34,sl);if(in1<=0.)continue;float s1=fb(vec2(x*1.5+f.x,w.y*.16+uT*4.6)),s2=fb(vec2(x*.55+9.,w.y*.055+uT*2.7));float a=in1*smoothstep(.32,.54,s1*.55+s2*.55);k=mix(k,mix(vec3(.30,.33,.34),vec3(1.0,1.0,.95),s1)*(.55+.55*(sky.g*1.4+key*.9)),a*.92);mist=max(mist,in1*smoothstep(f.w-20.,-50.,w.y)*.55);}
  // the gorges are full of slow cloud: banks that roll past each other and swallow the foot of every wall
  vec2 q=w.xz*vec2(1./620.,1./470.);vec2 m=(vec2(fb(w.xz*.012+uT*.07),fb(w.xz*.012+50.-uT*.06))-.5)*.10;vec3 s=mix(texture(s2,q+m+vec2(uT*.0075,uT*.002)).rgb,texture(s2,q*1.6+.37-m-vec2(uT*.005,-uT*.003)).rgb,.45);float bk=fb(w.xz*.021+vec2(-uT*.10,uT*.03));mc=s*(.70+1.05*bk)*(vec3(.98,.95,.94)*(.80+.40*cl)+uLc*sh*cl*.75+fl*.5);if(@DN@>.5)mc*=vec3(.60,.545,.49);
  mist=max(mist,smoothstep(-6.+14.*@DN@,-62.+8.*@DN@,h+14.+(fb(vec2(w.x+w.z*.6,w.y*1.6)*.021+vec2(-uT*.10,uT*.03))-.5)*90.));
  // and it hangs between the pillars of the far range, thinning upward
  float m3=fb(vec2(w.x*.0065-uT*.030,w.y*.011+w.z*.004+uT*.012)),m4=fb(vec2(w.x*.019+uT*.045,w.y*.028+9.)),hm=smoothstep(190.,-40.,h-t.a-(m3-.5)*230.-(m4-.5)*70.)*smoothstep(1180.,1750.,@DN@>.5?dd*D/(D+uM.z):dd);vec3 hc3=mix(vec3(.24,.225,.215),vec3(.66,.57,.47),smoothstep(.30,.72,m3*.6+m4*.4))*(1.+uF);k=mix(k,hc3,hm*.90);}
 if(@CL@<.5&&h<2.){float dp=max(0.,-h);vec2 q=w.xz*vec2(1./640.,1./520.),m=(vec2(fb(w.xz*.018+uT*.16),fb(w.xz*.018+50.-uT*.13))-.5)*.05;vec3 s=mix(texture(s2,q+m+vec2(uT*.006,uT*.003)).rgb,texture(s2,q*1.43+.37-m-vec2(uT*.005,-uT*.006)).rgb,.42)*vec3(@WT@);
  s=s*(.55+.75*sh*cl)+vec3(.02,.10,.075)*uAu*fb(w.xz*vec2(.05,.010)+uT*.1);vec2 wn=vec2(fb(w.xz*.09+uT*.5),fb(w.xz*.09+20.-uT*.4))-.5;vec3 r=reflect(-V,normalize(vec3(wn.x*.5,1.,wn.y*.5)));s+=uLc*pow(max(0.,dot(r,uL)),26.)*.8*sh+fl*.45*smoothstep(.35,.7,fb(w.xz*vec2(.12,.03)+uT*.3));
  float br=fb(w.xz*.15+vec2(uT*.35,-uT*.2)),ed=smoothstep(9.,0.,dp)*smoothstep(.40,.60,br+.10*sin(uT*.9+br*9.));s=mix(s,vec3(@FM@),ed*.75);s*=mix(1.15,.62,smoothstep(0.,26.,dp));k=mix(k,s,smoothstep(2.,-.8,h));}
 {float l=gr(k);k*=1./(1.+max(0.,l-.30)*1.5);}k=mix(k,mc,mist);if(@DN@>.5){float ed=min(min(uWd.x-abs(w.x),uWd.z-w.z),w.z-uWd.y)+(fb(w.xz*.006+uT*.02)-.5)*260.;k=mix(k,vec3(@EW@)*(.8+.5*fb(w.xz*.004-uT*.015)),smoothstep(430.,60.,ed));}k=air(k,dd,(t.a-h)*(1.-mist),w.xz);if(@DN@>.5&&@CL@>.5){float ed=min(min(uWd.x-abs(w.x),uWd.z-w.z),w.z-uWd.y)+(fb(w.xz*.006+uT*.02)-.5)*260.;k=mix(k,vec3(@EK@)*(.8+.4*fb(gl_FragCoord.xy*.006+uT*.02)),smoothstep(480.,150.,ed));}o=vec4(k,1.);}`],
 // the oil brush: each spot takes the calmest nearby patch of paint, patches stretched along the shapes, with bristle marks and a lit edge
 oil:[COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}`,COM+HD+`in vec2 v;uniform sampler2D s0,s1;uniform float uK;
vec3 T(vec2 p){return textureLod(s0,p,0.).rgb;}
void main(){vec2 e=1./vec2(textureSize(s0,0));float z=texture(s1,v).r;gl_FragDepth=z;vec3 w=vec3(.35,.45,.2);
 float a=dot(T(v+e*vec2(-2.,-2.)),w),b=dot(T(v+e*vec2(0.,-2.6)),w),c=dot(T(v+e*vec2(2.,-2.)),w),d=dot(T(v+e*vec2(-2.6,0.)),w),f=dot(T(v+e*vec2(2.6,0.)),w),g=dot(T(v+e*vec2(-2.,2.)),w),h=dot(T(v+e*vec2(0.,2.6)),w),i=dot(T(v+e*vec2(2.,2.)),w);
 vec2 gd=vec2(c+2.*f+i-a-2.*d-g,g+2.*h+i-a-2.*b-c);float m=length(gd),an=mix(.5+(fb(v*uR*.030)-.5)*2.4,atan(gd.x,-gd.y),smoothstep(.02,.12,m));vec2 X=vec2(cos(an),sin(an)),Y=vec2(-X.y,X.x);
 float r=uK*mix(1.,.55,smoothstep(.25,.55,z)),A=1.+.9*smoothstep(.02,.25,m);vec3 sm=vec3(0.);float sw=0.;
 for(int s=0;s<8;s++){float th=float(s)*.7853982;vec3 q=T(v),mu=q*.5,m2=q*q*.5;float n=.5;for(int j=0;j<5;j++){float t=th+(float(j)-2.)*.19*(j==1||j==3?1.:.9),l=(j==0||j==4)?.95:(j==2?.42:.68);vec2 o2=(X*cos(t)*A+Y*sin(t)/A)*l*r*e;vec3 y=T(v+o2);mu+=y;m2+=y*y;n+=1.;}
  mu/=n;m2=abs(m2/n-mu*mu);float k=1./(1.+pow((m2.r+m2.g+m2.b)*900.,3.));k+=1e-4;sm+=mu*k;sw+=k;}
 vec3 col=sm/sw;vec2 p=v*uR;vec2 bp=vec2(dot(p,X),dot(p,Y));float br=fb(vec2(bp.x*.035,bp.y*.55))-.5,b2=fb(vec2(bp.x*.05+9.,bp.y*1.1))-.5;float th=smoothstep(.02,.30,dot(col,w));col*=1.+(br*.20+b2*.13)*mix(.5,1.,th)*(1.-.6*smoothstep(.35,.7,z));
 float em=dot(T(v-e*1.4),w)-dot(T(v+e*1.4),w);col*=1.+clamp(em*-.9,-.12,.14);vec3 cc=clamp(col*1.10,0.,1.);cc=mix(cc,cc*cc*(3.-2.*cc)*1.22,.55);float gl=dot(cc,w);cc=mix(vec3(gl),cc,1.16);o=vec4(cc,1.);}`],
 rib:[COM+`in vec3 a;in vec2 b;out vec2 v;out vec2 q;void main(){v=b;q=a.xz;gl_Position=put(prj(a+vec3(0,1.5,0),uA),16.);}`,0],
 // fog of war: the land you have not come near lies under slow cloud, laid over the finished picture at the height the eye is looking at
 fow:[COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}`,COM+HD+`in vec2 v;uniform sampler2D s0;
void main(){vec2 s=v*uR;float sp=sin(uA.y),cp=cos(uA.y),ca=cos(uA.x),sa=sin(uA.x),DD=D+uM.z,q=(s.y-uC.z)/uC.x,den=sp+q*cp,z1=q*DD/max(den,.03),x1=(s.x-uC.y)/uC.x*(DD-z1*cp);vec2 p=vec2(x1*ca+z1*sa,z1*ca-x1*sa)+uM.xy;
 float n1=fb(p*.0030+vec2(uT*.030,-uT*.011)),n2=fb(p*.0085+vec2(-uT*.045,uT*.020)+n1*2.),n3=fb(p*.024+vec2(uT*.06,uT*.03)+n2*2.);
 vec2 u=luv(p),w=min(u,1.-u)*vec2(2.*uWd.x,uWd.z-uWd.y);/* the rim of the world is always under cloud */float m=texture(s0,u).r*smoothstep(60.,430.,min(w.x,w.y))+((n1-.5)*.85+(n2-.5)*.45+(n3-.5)*.16)*.62,a=1.-smoothstep(.20,.66,m);
 // banks of cloud: lit tops, dark hollows, a paler rim where it thins out over known land
 float b=smoothstep(.30,.70,n1*.50+n2*.36+n3*.14),e=a*(1.-a)*4.;vec3 c=mix(vec3(@W1@),vec3(@W2@),b*.72+e*.16)*(1.+uF*1.4);a*=mix(.965,.88,e);a*=smoothstep(.03,.16,den);o=vec4(c*a,a);}`],
 // dark things close to the eye, out in front of everything
 frm:[COM+`in vec2 a;out vec2 v;uniform vec4 uB,uU;void main(){v=mix(uU.xy,uU.zw,a);gl_Position=clip(uB.xy+a*uB.zw);}`,COM+HD+`in vec2 v;uniform sampler2D s0;uniform vec4 uU;
void main(){vec2 t=(v-uU.xy)/(uU.zw-uU.xy);float sway=(sin(uT*.8+t.y*3.)+.5*sin(uT*1.7+t.y*7.))*.0040*(1.-t.y)*step(uU.x,.2);vec2 p=v+vec2(sway,0.);vec4 c=textureLod(s0,p,1.);vec3 u=c.rgb/max(c.a,.02);u=mix(u*u*1.7,u,.42)*vec3(@FT@);u*=.50+.62*smoothstep(1.,.15,t.y);u+=u*vec3(1.4,1.7,2.4)*uF;o=vec4(u*c.a,c.a);}`]};
 // the painted pieces keep their own shader, with depth, cast shadow, form light and the same air put in
 function spr(src){let [a,b]=src;const R=(s,x,y)=>{if(!s.includes(x))throw Error('relief spr: '+x.slice(0,60));return s.replace(x,y)};const com=a.slice(0,a.indexOf('in vec2 a;in vec3 p;'));a=COM+a.slice(com.length);b=COM+b.slice(com.length);
  a=R(a,'out vec4 w;','out vec4 w;out float dd;');a=R(a,'gl_Position=clip(q.xy+c);','dd=uC.x/q.z;gl_Position=put(vec3(q.xy+c,q.z),ty==9.?3000.:ty==7.&&mx-ty*10.<6.5?0.:ty==4.||ty==3.?(@CL@>.5?min(s.x*.5,46.):s.x*.5)+46.:s.x*.30+14.);');
  b=R(b,'in vec4 w;','in vec4 w;in float dd;');
  b=R(b,'void main(){vec4 c;',`vec4 tx(vec2 u,float l){if(w.z<.5)return textureLod(s0,u,l);if(w.z<1.5)return textureLod(s1,u,l);if(w.z<2.5)return textureLod(s2,u,l);if(w.z<3.5)return textureLod(s3,u,l);if(w.z<4.5)return textureLod(s4,u,l);if(w.z<5.5)return textureLod(s5,u,l);if(w.z<6.5)return textureLod(s6,u,l);if(w.z<7.5)return textureLod(s7,u,l);return textureLod(s8,u,l);}
// a painted piece is given a body: swollen from its outline, with the painted lights and darks as finer relief
vec3 body(vec2 u,vec2 bs){vec2 e=bs*.045;vec4 l=tx(u-vec2(e.x,0.),3.2),r=tx(u+vec2(e.x,0.),3.2),d=tx(u+vec2(0.,e.y),3.2),t=tx(u-vec2(0.,e.y),3.2);vec2 g=vec2(l.a-r.a,d.a-t.a)*1.25;vec3 k=vec3(.4,.45,.15);g+=vec2(dot(l.rgb-r.rgb,k),dot(d.rgb-t.rgb,k))*.35;return normalize(vec3(g,.62));}
vec2 so=vec2(0.);vec3 formlight(vec2 u,vec2 p,float am){vec3 n=body(u,B.zw-B.xy);n=normalize(vec3(n.x,n.y+.25,n.z));float sh=mix(.30,1.,shade(p+so)),cl=1.-.45*cloud(p);vec3 L=normalize(uL+vec3(0.,0.,.38));float d=max(0.,dot(n,L)),rim=pow(max(0.,1.-n.z),1.5)*max(0.,dot(n,normalize(uL)));vec3 f=fire(p+vec2(0.,8.)),fd=fdir(p+vec2(0.,8.));fd=normalize(fd+vec3(0.,.1,.35));
 return (vec3(@AM@)*(.72+.28*n.y)+uLc*(d*1.15+rim*1.7)*sh*cl)*am+f*(.18+1.0*max(0.,dot(n,fd)));}
void main(){vec4 c;`);
  b=R(b,'vec3 k=c.rgb*(E.a*(1.26-.30*cloud(w.xy))+f*.20);','so=normalize(uL.xz)*62.;vec3 fo=formlight(v,w.xy,1.);float fl=dot(fo,vec3(.33));fo=mix(fo,vec3(fl),.38)/(1.+.45*max(0.,fl-.8));f=f/(1.+dot(f,vec3(.33)));if(abs(E.a-1.21)<.004){fo=mix(vec3(dot(fo,vec3(.33))),fo,.30);f*=.12;c.rgb=mix(vec3(dot(c.rgb,vec3(.35,.45,.2))),c.rgb,@TS@)*@TK@;}vec3 k=c.rgb*(E.a*mix(vec3(1.02),fo*1.20,.62)+f*.10);');
  b=R(b,'k=mix(k,vec3(@HAZE@)*c.a,smoothstep(-230.,-560.,w.y)*.4);','{vec3 q=k/max(c.a,.01);k=mix(k,air(q,dd,0.,w.xy)*c.a,.55);}');
  b=R(b,'vec3 k=lightup(c.rgb,w.xy+vec2(0.,6.),1.22);k=mix(k,vec3(@HAZE@)*c.a,smoothstep(-210.,-520.,w.y)*@FARH@*(1.-.45*loc.y)*(T==7.?1.25:1.));k*=1.-@FARD@*smoothstep(-170.,-420.,w.y);','vec3 fm=formlight(v,w.xy,.92);fm/=1.+.75*max(0.,dot(fm,vec3(.33))-.75);vec3 k=c.rgb*fm*mix(.70,1.,smoothstep(0.,.45,loc.y));k+=k*vec3(.5,.66,.95)*uF;k=air(k/max(c.a,.01),dd,(1.-loc.y)*26.,w.xy)*c.a;if(T==7.){vec3 n=body(v,B.zw-B.xy);float e=pow(max(0.,1.-n.z),1.2),l=dot(c.rgb,vec3(.35,.45,.2));k=(vec3(l)*.45+c.rgb*.75)*vec3(@GT@)*(.75+.7*max(0.,n.y))+vec3(.95,.52,.26)*e*max(0.,.35+n.x*sign(uL.x))*.62*c.a;k=mix(k,vec3(@GF@)*c.a,.22+.35*(1.-loc.y));if(@CL@>.5){vec3 g=c.rgb;k=mix(g*g*1.5/max(c.a,.02),g,.55)*vec3(1.55,1.36,1.06)*(1.+.08*sin(uT*.5));k=mix(k,vec3(@GF@)*c.a,.0+.40*smoothstep(.40,.05,loc.y));}}');
  b=R(b,'vec2 dx=dFdx(v),dy=dFdy(v),v0=v','vec2 dx=dFdx(v)*(w.z<6.5?1.7:1.),dy=dFdy(v)*(w.z<6.5?1.7:1.),v0=v');
  return [a,b]}
 // a foe is a solid thing: a fine mesh pushed in and out by its depth map along the lines of sight, so from the resting eye it is the painting itself, and when the
 // eye moves its near parts slide over its far ones. It is lit by its own shape, throws shade on itself, and hides behind ridges bit by bit
 const ZK=1.45,SINK=.15;
 function sol(p){let [a,b]=p;const K=ZK.toFixed(2),R=(s,x,y)=>{if(!s.includes(x))throw Error('relief sol: '+x.slice(0,60));return s.replace(x,y)};
  a=R(a,'void main(){','uniform sampler2D sZ;void main(){');a=a.slice(0,a.lastIndexOf('dd=uC.x/q.z;'))+`{
  vec3 PO=@DN@*vec3(uM.x,uM.w,uM.y),PP=p-PO;float DR=D+@DN@*uM.z,dead=step(7.5,mx-ty*10.),z=textureLod(sZ,vec2(v.x,v.y*.5+dead*.5),0.).r-.549,sp=sin(uC.w),cp=cos(uC.w),sw=0.;
  // slow weight: what is high leans a little, breathing
  if(dead<.5)sw=sin(uT*.8+p.x*.05)*cy*cy*s.x*.010;
  vec2 S=vec2((a.x-.5)*s.x+sw,cy*s.y-s.x*${SINK});float q0=max(0.,-PP.z-Z0),py=PP.y-BB*q0*q0,d0=DR-PP.z*cp-py*sp,tn=length(vec2(uA.x,uA.y-uC.w))*7.,k=1.-z*s.x*${K}/(1.+tn*tn)/d0,d1=d0*k;
  float X=(PP.x+S.x)*k,Y=(py*cp-PP.z*sp+S.y)*k,A=DR-d1,y=Y*cp+A*sp,z1=A*cp-Y*sp,qb=max(0.,-z1-Z0);vec3 g=prj(vec3(X,y+BB*qb*qb,z1)+PO,uA);
  w=vec4(p.x,p.z,mx-ty*10.,m.w);loc=vec3(x,cy,0.);dd=uC.x/g.z;gl_Position=put(g,24.);}}`;
  b=R(b,'void main(){vec4 c;',`uniform sampler2D sZ;float Zz(vec2 u,float l){return textureLod(sZ,vec2(u.x,u.y*.5+step(7.5,w.z)*.5),l).r;}
vec3 solid(vec2 u,vec2 p,out float key){vec2 bs=B.zw-B.xy,e=bs*.0085;float z0=Zz(u,0.),k=${K}*.62/.017;
 vec2 g=vec2(Zz(u-vec2(e.x,0.),.6)-Zz(u+vec2(e.x,0.),.6),Zz(u+vec2(0.,e.y),.6)-Zz(u-vec2(0.,e.y),.6))*k;g/=1.+length(g)*.35;vec3 bd=body(u,bs);vec3 n=normalize(vec3(g*.9+bd.xy*.30,.80));
 float sp=sin(uC.w),cp=cos(uC.w);vec3 N=vec3(n.x,n.y*cp+n.z*sp,n.z*cp-n.y*sp),Lv=vec3(uL.x,uL.y*cp-uL.z*sp,uL.y*sp+uL.z*cp);
 float s=1.,t=.018;for(int i=0;i<9;i++){vec2 q=u+vec2(Lv.x,-Lv.y)*bs*t;if(q.x<B.x||q.x>B.z||q.y<B.y||q.y>B.w)break;float h=Zz(q,0.)-z0-Lv.z*t/${K},al=tx(q,0.).a;s=min(s,1.-al*smoothstep(.012,.05,h)*smoothstep(.40,.12,h));t+=.020;}
 float ao=clamp(1.-max(0.,Zz(u,3.2)-z0)*5.5,.30,1.)*mix(.42,1.,smoothstep(.16,.40,loc.y+(z0-.549)*.55));
 float sh=mix(.36,1.,shade(p+normalize(uL.xz)*75.)),cl=1.-.40*cloud(p),d=max(0.,dot(N,uL));key=d*s*sh*cl;
 float rim=pow(1.-n.z,2.)*max(0.,dot(n.xy,normalize(vec2(uL.x,Lv.y)+.001)));vec3 f=fire(p+vec2(0.,14.)),fd=fdir(p+vec2(0.,14.));{float l=dot(f,vec3(.33));f=mix(vec3(l),f,.55)/(1.+.9*l);}
 vec3 li=vec3(@AS@)*(.42+.50*max(0.,N.y))+uLc*(key*1.05+rim*.5*sh*cl);li/=1.+.55*max(0.,dot(li,vec3(.33))-.75);return li*ao+f*(.10+.85*max(0.,dot(N,normalize(fd+vec3(0.,.2,.25)))))*ao;}
void main(){vec4 c;`);
  {const i=b.indexOf('so=normalize(uL.xz)*62.;'),j=b.indexOf('+f*.10);',i);if(i<0||j<0)throw Error('relief sol: light');b=b.slice(0,i)+'float key;vec3 fo=solid(v,w.xy,key);{float a=max(c.a,.01);vec3 q=c.rgb/a;float l=dot(q,vec3(.33));q=mix(q,vec3(l)*vec3(@DS@),smoothstep(.45,.8,l)*@DK@)*mix(1.,.72,smoothstep(.40,.9,l)*step(E.r+E.g+E.b,9.)*(1.-em));c.rgb=pow(q,vec3(.86))*a;}vec3 k=c.rgb*E.a*fo*mix(1.18,1.62,step(7.5,w.z));'+b.slice(j+8)}
  b=R(b,' o=c*w.w;',' if(c.a<.05)discard;o=c*w.w;');
  return [a,b]}
 return {COM,F,spr,sol,SINK}})();
