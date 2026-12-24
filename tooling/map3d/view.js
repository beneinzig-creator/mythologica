/* Draws the land from terrain.js in WebGL2 and pins the game's own map buttons onto it. Anything missing (WebGL, art, big screen) leaves the old flat map in place. */
const M3V=(()=>{
 // Odin's land is a true relief (relief.js), the others the painted flat (terrain.js)
 const RL=()=>AR=='odin',TT=()=>RL()?M3R:M3T,U=()=>RL()?1.35:1,CQ=()=>RL()?M3R.CP:.675;
 let DIR='art/game/map3d/ody/';const SH=['mtn','hill','tree','land','sea','fig','men','pl','pd'];
 /* how each piece moves, part by part (the intro screen's method): [x0,y0,x1,y1, pivot x,y, bend, flutter, kind, speed]. Kinds: 0 wind, 1 a living thing, 2 oars and legs, 3 wings */
 const TR=(b,f)=>[[-.2,-.2,1.2,.84,.5,.96,b,f,0,1]],LG=(y,a,w)=>[[-.2,y,1.2,1.2,.5,y,a,0,2,w]];
 const RIG={sea0:[[.20,.03,.76,.60,.46,.07,.15,.010,0,1],[.08,.60,.68,.90,.4,.60,.055,0,2,2.3]],sea1:[[.14,.10,.86,.68,.46,.16,.17,.010,0,1.2]],sea2:[[.22,-.2,.95,.66,.55,.70,.20,0,1,.8],[.46,-.2,.95,.50,.46,.16,.26,0,1,1.7]],
  sea4:[[.26,-.2,1.2,.44,.42,.40,.17,.010,0,1]],sea5:[[.34,-.2,.72,.50,.44,.54,.10,0,0,.8],[.48,.14,.72,.52,.54,.16,.42,.010,0,1.5]],fig0:[[.30,-.2,.86,.50,.56,.46,.17,0,1,.55],[-.2,.28,.36,1.2,.22,.32,.17,0,1,.8]],
  fig1:[[.20,-.1,.76,.50,.48,.60,.05,.012,0,1.4],[.60,.22,1.1,.78,.76,.80,.07,.014,0,1.6]],fig2:[[.54,.04,.72,.42,.58,.08,.5,.012,0,1.7],[.69,.26,.86,.64,.75,.30,.5,.012,0,1.5]],fig5:[[.52,.02,1.05,.62,.56,.07,.42,.016,0,1.5]],
  land1:[[.06,-.2,.46,.36,.38,.34,.07,0,1,.6],[.72,.13,.90,.40,.75,.18,.55,.012,0,1.8]],land3:[[.58,.02,.80,.32,.60,.07,.55,.012,0,1.8]],
  tree0:TR(.17,.012),tree1:TR(.15,.016),tree2:TR(.12,.018),tree3:TR(.17,.016),tree4:TR(.19,.010),tree5:TR(.12,.008),tree6:TR(.12,.014),tree7:TR(.16,.02),hill0:[[-.2,-.2,1.2,.9,.5,1,.012,.012,0,1.2]],hill5:[[-.2,-.2,1.2,.9,.5,1,.012,.012,0,1.2]],hill7:[[-.2,-.2,1.2,.8,.5,1,.03,.010,0,1.2]],
  men0:LG(.60,.05,6.5),men1:LG(.62,.04,5),men2:LG(.42,.10,11),men3:LG(.55,.08,10),men4:[[-.2,-.2,1.2,1.2,.5,.55,.5,0,3,5.5]],men5:[[-.2,-.2,1.2,1.2,.5,.6,.42,0,3,7]]};
 /* the stops. c: the colour of its light, p: where it burns on the painting [x,y,size], r: how far it reaches, f: what the light does */
 let PL={poly:{c:[1,.56,.16],p:[[.59,.56,.17]],r:84,f:'eye'},circe:{c:[.66,.30,1],p:[[.70,.57,.24]],r:92,f:'mist'},sirens:{c:[1,.42,.50],p:[[.53,.36,.18],[.54,.86,.10]],r:92,f:'mist'},cattle:{c:[1,.78,.30],p:[[.64,.10,.34]],r:112,f:'sun'},
  lotus:{c:[.56,.95,.50],p:[[.50,.38,.34]],r:104,f:'mist',low:1},shades:{c:[.42,.70,1],p:[[.50,.50,.40]],r:100,f:'ghost'},scylla:{c:[1,.20,.12],p:[[.34,.23,.10],[.58,.10,.10],[.695,.26,.10],[.445,.33,.10],[.79,.40,.10],[.556,.48,.10]],r:80,f:'eyes'},
  charybdis:{c:[.16,.86,.74],p:[[.50,.54,.36]],r:100,f:'deep'},cicones:{c:[1,.52,.18],p:[[.34,.42,.11],[.58,.43,.11]],r:92,f:'fire'},hector:{c:[1,.45,.15],p:[[.325,.21,.17],[.73,.235,.15]],r:104,f:'fire'},phaeacians:{c:[1,.86,.56],p:[[.51,.10,.22]],r:112,f:'beam'},suitors:{c:[1,.55,.22],p:[[.50,.52,.16]],r:100,f:'fire'},
  start:{c:[1,.62,.24],p:[[.18,.51,.09]],r:50,f:'lamp'},greataltar:{c:[1,.76,.26],p:[[.53,.20,.34],[.39,.45,.08],[.646,.45,.08]],r:130,f:'sun'},camp:{c:[1,.52,.18],p:[[.53,.64,.19]],r:100,f:'fire'},craft:{c:[1,.40,.14],p:[[.45,.64,.24]],r:92,f:'forge'},altar:{c:[1,.80,.40],p:[[.50,.26,.18]],r:92,f:'fire'},market:{c:[1,.66,.26],p:[[.41,.43,.08],[.53,.43,.08],[.68,.44,.08],[.80,.43,.08]],r:88,f:'lamp'}};
 let ICP={'🪷':'lotus','🧜':'sirens','👁':'poly','🪓':'cicones','🐖':'circe','🐂':'cattle','🐴':'hector','🦑':'scylla','💀':'shades','⛵':'phaeacians','🍖':'suitors','🌀':'charybdis'};
 const placeOf=n=>n.t=='fight'?ICP[String(fo(n.o).ic).replace(/\uFE0F/g,'')]||FK:n.t=='start'?(G.fi>=FLOORS&&!G.spent?'greataltar':'start'):PL[n.t]?n.t:'camp',isOut=n=>n.t=='fight'?!!n.cleared:n.t!='start'&&!!n.done;
 Object.assign(RIG,{odin_fig0:[[-.2,-.2,1.2,.85,.5,.85,.035,0,1,.35]],odin_fig5:[[.44,-.1,.85,.56,.47,.12,.30,.012,0,1.4]],odin_sea0:[[.22,-.05,.80,.55,.5,.08,.07,.012,0,1.1]],odin_sea1:[[.18,-.05,.85,.52,.5,.06,.07,.012,0,1.2]]});
 Object.assign(RIG,{pl_odin_camp:[[.19,.12,.34,.36,.20,.17,.30,.012,0,1.5],[.70,.12,.85,.34,.71,.17,.30,.012,0,1.6]],pl_odin_greataltar:[[.30,.08,.58,.27,.45,.25,.10,0,1,.7],[.76,.20,.90,.50,.78,.22,.18,.010,0,1.2]],
  pl_odin_market:[[.05,.12,.97,.40,.5,.15,.04,.010,0,1.2],[.22,.38,.84,.53,.5,.38,.06,0,0,.9]],pl_odin_start:[[.40,.10,.95,.40,.60,.14,.12,.014,0,1.3]],pl_odin_loki:[[.02,.12,.44,.66,.40,.26,.05,.012,0,1.1]],pl_odin_muspel:[[.10,-.05,.68,.30,.20,.24,0,.012,0,1.6]],pl_odin_fenrir:[[.62,.05,1,.46,.64,.40,.06,0,1,.8]],pl_odin_jotnar:[[.60,.25,1,.72,.66,.28,.04,.006,0,1]],pl_odin_hel:[[.26,.42,.72,.90,.5,.44,.03,.008,0,1]],pl_odin_forge:[[.62,-.05,1,.24,.72,.24,.05,.014,0,.9]],pl_odin_fafnir:[[.02,-.02,.56,.60,.46,.42,.05,0,1,.5]],pl_odin_norns:[[.34,.24,.86,.50,.57,.26,.02,.008,0,1]]});
 Object.assign(RIG,{pl_start:[[.24,.06,.80,.56,.52,.14,.10,.006,0,1]],pl_scylla:[[.20,-.2,.50,.46,.50,.56,.12,0,1,.9],[.52,-.2,1.1,.50,.60,.58,.14,0,1,1.2]],pl_sirens:[[-.1,.20,.44,.62,.38,.46,.07,0,1,.8],[.62,.10,1.1,.46,.62,.34,.07,0,1,1]],pl_cattle:[[.36,-.2,.9,.36,.56,.42,.05,0,1,.6]],pl_lotus:[[.1,.2,.95,.7,.5,.72,.035,.004,1,.7]],pl_cicones:[[.1,.1,.34,.34,.14,.14,.3,.01,0,1.5],[.78,.06,1.05,.30,.80,.12,.3,.01,0,1.5]],pl_camp:[[.16,.24,.40,.42,.2,.3,.3,.01,0,1.5],[.66,.34,.85,.52,.7,.4,.3,.01,0,1.5]]});
 // these stand in the sea
 let WET=['sirens','scylla','charybdis','phaeacians'],FK='cicones';
 /* each hero's realm has its own painted land (art/game/map3d/<realm>/), stops and lights; Odin's are filled in below */
 const PLA={ody:PL,odin:{fenrir:{b:1.05,c:[1,.6,.2],p:[[.375,.52,.09]],r:76,f:'eye'},jotnar:{c:[.5,.78,1],p:[[.48,.74,.15]],r:96,f:'ghost'},forge:{b:1.12,c:[1,.42,.14],p:[[.67,.52,.16]],r:92,f:'forge',smoke:[.76,.20]},muspel:{c:[1,.6,.16],p:[[.47,.66,.17]],r:110,f:'fire'},hel:{b:1.12,c:[.6,1,.55],p:[[.62,.30,.15]],r:96,f:'ghost'},loki:{b:1.12,c:[.7,.35,1],p:[[.355,.21,.13]],r:92,f:'mist',drip:[.86,.46,.62]},fafnir:{c:[1,.62,.22],p:[[.765,.335,.05],[.42,.66,.18]],r:110,f:'eyes'},norns:{c:[.62,.76,1],p:[[.57,.48,.15]],r:100,f:'ghost'},camp:{c:[1,.52,.18],p:[[.50,.64,.19]],r:100,f:'fire',smoke:[.52,.42]},craft:{c:[1,.66,.26],p:[[.50,.60,.14]],r:88,f:'lamp',smoke:[.45,.10]},altar:{c:[.40,.60,.92],p:[[.52,.24,.18]],r:92,f:'ghost'},greataltar:{c:[1,.76,.26],p:[[.62,.25,.3]],r:130,f:'sun'},market:{c:[1,.66,.26],p:[[.40,.42,.08],[.52,.42,.08],[.64,.42,.08],[.76,.42,.08]],r:88,f:'lamp'},start:{c:[1,.62,.24],p:[[.80,.50,.09]],r:50,f:'lamp'}}},ICPA={ody:ICP,odin:{'🐺':'fenrir','🏔':'jotnar','⚒':'forge','🔥':'muspel','💀':'hel','🎭':'loki','🐲':'fafnir','🔮':'norns'}},WETA={ody:WET,odin:[]},FKA={ody:'cicones',odin:'fenrir'};
 let AR='ody';const RKEY=()=>{try{const r=typeof RLM=='function'?RLM():'ody';return SPRA[r]&&PLA[r]?r:null}catch(e){return null}};
 // the rigs in use: Odysseus's whole set, or for another realm its trees and its own stops (the shader holds 40)
 let RK,RU;const rigs=rk=>{RK=Object.keys(RIG).filter(k=>rk=='ody'?!/^pl_[a-z]+_/.test(k)&&!/^[a-z]+_/.test(k):/^tree/.test(k)||k.startsWith('pl_'+rk+'_')||k.startsWith(rk+'_')).slice(0,40);RU=[new Float32Array(RK.length*8),new Float32Array(RK.length*8),new Float32Array(RK.length*8)];RK.forEach((k,i)=>RIG[k].forEach((r,j)=>{const o=(i*2+j)*4;RU[0].set(r.slice(0,4),o);RU[1].set(r.slice(4,8),o);RU[2].set([r[8],r[9],0,0],o)}))};rigs('ody');
 // how high each painted place reaches, read off the sheet once
 const TOP={};const PRO={};function solMesh(){const n=44,v=[],ix=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)v.push(i/n,j/n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;ix.push(o,o+1,o+n+1,o+1,o+n+2,o+n+1)}buf.s=gl.createBuffer();buf.si=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf.s);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.si);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);buf.sn=ix.length}
 function tops(){const c=mk(art.pl.width>>2,art.pl.height>>2),x=c.getContext('2d',{willReadFrequently:true});x.drawImage(art.pl,0,0,c.width,c.height);for(const k in PL){const b=SPRITES['pl_'+k].b,X=b[0]*c.width|0,Y=b[1]*c.height|0,w=(b[2]-b[0])*c.width|0,h=(b[3]-b[1])*c.height|0,d=x.getImageData(X,Y,w,h).data;let y=0;for(;y<h;y++){let n=0;for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>150)n++;if(n>2)break}TOP[k]=1-y/h;if(RL()){const N=32,a=[];for(let q=0;q<N;q++){let t=0;for(let r=0;r<h;r++){let m=0;for(let i=q*w/N|0;i<((q+1)*w/N|0);i++)if(d[(r*w+i)*4+3]>150)m++;if(m>w/N*.35){t=1-r/h;break}}a.push(t)}PRO[k]=a}}}
 // the rigs are cut to Odysseus's paintings; on another realm's only the trees sway
 const rig=k=>(RK.indexOf(k)+1)*100;
 let art=null,state=0,wait=null,cv,gl,pr,tex={},T=null,webRef=null,buf={},raf=0,t0=0,last=0,yaw=0,dp=0,cam=null,torch=[],torchAt=-1,bolt={t:-9,n:5,x:.3},nodes=[],hot='',born=0,walk=null,wpos=null,wst={h:0,t:0,d:0},dead=false,fly=[],drawn='';
 const reduced=()=>{try{return document.documentElement.classList.contains('rmo')||(typeof RMO=='function'&&RMO())||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
 const img=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>y(i));let t=RL()?3:0;i.onerror=e=>t-->0?setTimeout(()=>i.src=u+'?r'+t,400):n(e);i.src=u});
 function load(cb){if(cb)wait=cb;if(state)return;state=1;Promise.all([...SH,'sky','grass','earth','road','water','dais','bolt'].concat(RL()?['rock','snow','dusk','ygg','fore','pz']:[]).map(n=>img((n=='bolt'?'art/game/hall/':DIR)+n+'.webp').then(i=>[n,i]))).then(a=>{art=Object.fromEntries(a);state=2;if(wait)wait()}).catch(()=>{state=3})}


 const COM=`#version 300 es
precision highp float;uniform vec2 uR;uniform vec4 uC;uniform vec2 uA;uniform float uT,uF;uniform vec3 uWd;uniform sampler2D sL;
const float D=${M3T.D.toFixed(1)},Z0=${M3T.Z0.toFixed(1)},BB=${M3T.BEND};
vec3 prj(vec3 p,vec2 a){float q=max(0.,-p.z-Z0);p.y-=BB*q*q;float sp=sin(a.y),cp=cos(a.y),ca=cos(a.x),sa=sin(a.x),x1=p.x*ca-p.z*sa,z1=p.x*sa+p.z*ca,k=uC.x/(D-z1*cp-p.y*sp);return vec3(uC.y+x1*k,uC.z-(p.y*cp-z1*sp)*k,k);}
vec4 clip(vec2 s){return vec4(s.x/uR.x*2.-1.,1.-s.y/uR.y*2.,0.,1.);}
uniform sampler2D sN;float fb(vec2 p){return texture(sN,p/32.).r;}
float cloud(vec2 p){return smoothstep(.42,.70,fb(p*.0030+vec2(-uT*.020,uT*.006)));}
// firelight: every torch, camp and window lights the land round it
vec3 fire(vec2 p){return texture(sL,vec2((p.x+uWd.x)/(2.*uWd.x),(p.y-uWd.y)/(uWd.z-uWd.y))).rgb*4.;}
vec3 haze(vec3 c,float z){return mix(c,vec3(@HAZE@),smoothstep(-210.,-520.,z)*.50);}
vec3 lightup(vec3 c,vec2 p,float am){c*=am*(1.-.42*cloud(p))+fire(p);return c+c*vec3(.50,.66,.95)*uF*smoothstep(.03,.22,dot(c,vec3(.33)));}
`;
 const FS_HEAD='out vec4 o;';
 const SRC={
 lit:[COM+`in vec2 a;in vec3 p;in vec3 c;out vec2 v;out vec3 k;void main(){v=a*2.-1.;k=c;vec2 w=p.xy+v*p.z*vec2(1.,.83);gl_Position=vec4(w.x/uWd.x,(w.y-uWd.y)/(uWd.z-uWd.y)*2.-1.,0.,1.);}`,COM+FS_HEAD+`in vec2 v;in vec3 k;void main(){float q=max(0.,1.-dot(v,v));o=vec4(k*q*q*.25,1.);}`],
 sky:[COM+`in vec2 a;out vec2 v;uniform vec4 uB;void main(){v=a;gl_Position=clip(mix(uB.xy,uB.zw,a));}`,
  COM+FS_HEAD+`in vec2 v;uniform sampler2D s0,s1;uniform vec4 uQ;
vec3 S(vec2 u){return texture(s0,clamp(u,.003,.997)).rgb;}
void main(){float f=smoothstep(.80,.55,v.y);vec2 w=vec2(fb(v*vec2(9.,6.)+uT*.03),fb(v*vec2(9.,6.)+40.-uT*.02))-.5;vec2 dir=vec2(.050,-.008)+w*.045;
 float p1=fract(uT*.035),p2=fract(p1+.5);vec3 c=mix(S(v-dir*f*(p1-.5)),S(v-dir*f*(p2-.5)),abs(p1*2.-1.));
 float g=dot(c,vec3(.33));c*=1.+.22*sin(uT*.31)*smoothstep(.25,.5,g);
 if(@AUR@>0.){float x=v.x*3.+sin(v.x*7.+uT*.21)*.35,cur=fb(vec2(x*2.2+uT*.05,uT*.06))*.7+.3*sin(x*9.-uT*.5),band=smoothstep(uQ.w*.34,.0,abs(v.y-uQ.y-uQ.w*(.42+.10*sin(v.x*4.+uT*.13))))*smoothstep(.90,.70,v.y);
  float ray=.55+.45*fb(vec2(v.x*60.+uT*.4,v.y*2.));c+=vec3(.12,.62,.42)*band*ray*max(cur,0.)*@AUR@*(.75+.45*sin(uT*.7+v.x*5.))+vec3(.30,.12,.45)*band*smoothstep(uQ.y+uQ.w*.3,uQ.y,v.y)*.30*@AUR@;}
 if(uF>0.){vec2 q=(v-uQ.xy)/uQ.zw;c+=vec3(.42,.47,.60)*uF*(.35+2.2*g)*exp(-3.5*length((v-uQ.xy-vec2(uQ.z*.5,uQ.w*.3))*vec2(1.5,1.)));if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){vec4 b=texture(s1,q);c=c*(1.-b.a*min(1.,uF*1.6))+b.rgb*min(1.,uF*1.6);}}
 o=vec4(c,1.);}`],
 gnd:[COM+`in vec3 a;out vec3 w;void main(){w=a;gl_Position=clip(prj(vec3(a.x,max(a.y,0.),a.z),uA).xy);}`,
  COM+FS_HEAD+`in vec3 w;uniform sampler2D s0,s1,s2;uniform vec3 uG,uW;uniform vec2 uHs;
float H(vec2 u){return texture(s1,u).r;}
vec3 sea(vec2 p){vec2 q=p*vec2(1./620.,1./430.),n=(vec2(fb(p*.021+uT*.16),fb(p*.021+50.-uT*.13))-.5)*.055;
 vec3 a=texture(s2,q+n+vec2(uT*.0065,uT*.0030)).rgb,b=texture(s2,q*1.43+.37-n+vec2(-uT*.0050,uT*.0062)).rgb;return mix(a,b,.42)*1.12+max(vec3(0.),a-.22)*.5;}
uniform float uHz;
void main(){vec2 u=vec2((w.x+uG.x)/(2.*uG.x),(w.z-uG.y)/(uG.z-uG.y));float h=H(u);vec2 e=1.5/uHs;
 vec3 n=normalize(vec3(H(u-vec2(e.x,0))-H(u+vec2(e.x,0)),13.,H(u-vec2(0,e.y))-H(u+vec2(0,e.y))));
 float l=dot(n,normalize(vec3(-.66,.55,-.35)));
 vec3 c=texture(s0,u).rgb*(.50+1.05*max(l,-.2));
 if(h<1.6){float d=max(0.,-h);vec2 p=w.xz;float sw=0.,dk=0.;vec2 r=p-uW.xy;float R=length(r)/uW.z;
  if(uW.z>0.&&R<1.){float k=(1.-R);k*=k;float an=k*5.5+uT*.55*smoothstep(1.,.75,R);p=uW.xy+mat2(cos(an),sin(an),-sin(an),cos(an))*r;sw=smoothstep(1.,.7,R);dk=smoothstep(.62,.05,R);}
  vec3 s=sea(p);
  if(sw>0.){float th=atan(r.y,r.x),arm=fb(vec2(th*5.093+0.,0.)+vec2(R*9.-uT*1.1,R*7.));float sp=.5+.5*sin(th*2.+log(R+.10)*6.+uT*1.7);s*=1.-.35*sw;s+=vec3(.21,.215,.20)*pow(sp,2.)*smoothstep(.40,.68,fb(p*.16))*sw*smoothstep(.12,.4,R);s*=1.-dk*.97;}
  s*=mix(1.2,.86,smoothstep(0.,20.,d))*vec3(@SEAT@);
  // swell breaking on the shore: ragged, dirty foam
  float j=fb(w.xz*.05),br=fb(w.xz*.21+vec2(uT*.35,-uT*.2)),wave=sin(d*.55+j*9.-uT*.95);
  float f1=smoothstep(.55,1.,wave)*smoothstep(15.,3.,d)*smoothstep(.43,.60,br),ed=smoothstep(3.4+1.8*sin(uT*.95+j*9.),.2,d)*smoothstep(.36,.56,br+.06);
  s=mix(s,vec3(@FOAM@),clamp(f1*.55+ed*.62,0.,.8));
  s+=vec3(@FAR@)*smoothstep(.16,.5,dot(s,vec3(.5)))*smoothstep(0.,-420.,w.z);
  c=mix(c*.75,s,smoothstep(1.6,-.8,h));}
 c=lightup(c,w.xz,1.12);c=haze(c,w.z);float ea=1.-@EDGE@*smoothstep(uHz+150.+110.*fb(vec2(w.x*.009,4.))+40.*fb(vec2(w.x*.04,9.)),uHz+10.,w.z);o=vec4(c*ea,ea);}`],
 rib:[COM+`in vec3 a;in vec2 b;out vec2 v;out vec2 q;void main(){v=b;q=a.xz;gl_Position=clip(prj(a+vec3(0,1.,0),uA).xy);}`,
  COM+FS_HEAD+`in vec2 v;in vec2 q;uniform vec4 uS;void main(){float e=abs(v.y),L=uS.y,d=uS.z>0.?v.x:L-v.x;vec3 c=vec3(0);float a=0.,fade=smoothstep(24.,42.,min(v.x,L-v.x));
 float rough=fb(q*.22),edge=smoothstep(.95,.25,e+(rough-.5)*.9);
 if(uS.x>1.5){a=smoothstep(.62,.12,e+(rough-.5)*1.3)*.62;c=vec3(.27,.030,.016)*a;}
 if(uS.w>.005){float br=.5+.5*sin(uT*1.6),em=fb(vec2(d*.13-uT*1.15,v.y*2.6)),run=fb(vec2(d*.028-uT*.42,3.)),s=smoothstep(.60,.78,em)*edge,g=edge*(.10+.05*br+.30*smoothstep(.5,.72,run)+.28*uS.w);
  c+=vec3(1.,.47,.12)*g+vec3(1.,.66,.26)*s*(.45+.5*uS.w);a=max(a,g*.25);}
 o=vec4(c,a)*fade;}`],
 spr:[COM+`in vec2 a;in vec3 p;in vec2 s;in vec4 b;in vec4 m;in vec4 e;out vec2 v;flat out vec4 E;out vec4 w;out vec3 loc;flat out float T;flat out vec4 B;flat out vec2 rg;
void main(){float mx=m.x,rk=floor(mx/100.);mx-=rk*100.;rg=vec2(rk-1.,m.z);B=b;E=e;float cy=1.-a.y;vec3 q=prj(p,uA),r=prj(p,vec2(0.,uC.w));vec3 q2=prj(p+vec3(0,s.y*.6,0),uA),r2=prj(p+vec3(0,s.y*.6,0),vec2(0.,uC.w));
 vec2 c=vec2((a.x-.5)*s.x,-cy*s.y+s.x*.055)*q.z;c.x+=((q2.x-q.x)-(r2.x-r.x))*cy;float ty=floor(mx/10.),ph=m.z;T=ty;
 if(ty==1.){float gu=smoothstep(.38,.75,fb(vec2(p.x*.012-uT*.75,p.z*.012)));c.x+=(.6*gu+.25*sin(uT*1.6+ph))*cy*cy*s.x*q.z*.05;}
 if(ty==2.){float an=sin(uT*.95+ph)*.085+sin(uT*.57+ph)*.03;c=vec2(c.x*cos(an)-c.y*sin(an),c.x*sin(an)+c.y*cos(an));c.y+=sin(uT*1.2+ph)*2.8*q.z;}
 if(ty==3.||ty==4.)c.y+=s.y*.5*q.z;
 float sink=0.;if(ty==5.){sink=ph;c.y+=sink*s.y*q.z;c.x+=sin(uT*.8)*cy*s.x*q.z*.05;}
 if(ty==7.){c.y-=sin(uT*.9)*cy*s.y*q.z*.03;}
 if(ty==8.){c.y-=abs(sin(uT*ph))*s.y*q.z*.05;}
 if(ty==9.){c.y+=s.y*.5*q.z;float an=ph;c=vec2(c.x*cos(an)-c.y*sin(an),c.x*sin(an)+c.y*cos(an));}
 float x=m.y>.5?1.-a.x:a.x;v=vec2(mix(b.x,b.z,x),mix(b.y,b.w,a.y));w=vec4(p.x,p.z,mx-ty*10.,m.w);loc=vec3(x,cy,sink);gl_Position=clip(q.xy+c);}`,
  COM+FS_HEAD+`in vec2 v;in vec4 w;in vec3 loc;flat in float T;flat in vec4 B;flat in vec2 rg;flat in vec4 E;uniform sampler2D s0,s1,s2,s3,s4,s5,s6,s7,s8,s9;uniform vec4 uRa[80],uRb[80],uRc[80];
vec2 move(vec2 u,float as){vec2 sp=u;for(int i=0;i<2;i++){int k=int(rg.x)*2+i;vec4 r=uRa[k],a=uRb[k],m=uRc[k];if(r.z<=r.x)continue;
  float e=smoothstep(r.x,r.x+.05,u.x)*smoothstep(r.z,r.z-.05,u.x)*smoothstep(r.y,r.y+.05,u.y)*smoothstep(r.w,r.w-.06,u.y);if(e<=0.)continue;
  vec2 rel=(u-a.xy)*vec2(1.,as);float s=clamp(length(rel)/length((r.zw-r.xy)*vec2(.8,as*.8)),0.,1.),t=uT*m.y+w.x*.021+w.y*.013;
  if(m.x>2.5){float q=abs(u.x-a.x);sp.y+=a.z*pow(q,1.25)*(sin(uT*m.y+rg.y*9.)+.25);continue;}
  if(m.x>1.5){float ph=uT*m.y+u.x*(m.y>3.?21.:2.5);float q=clamp((u.y-a.y)/(1.-a.y),0.,1.);sp+=e*a.z*q*vec2(sin(ph),m.y>3.?.3*cos(ph):.7*cos(ph));continue;}
  float g;if(m.x>.5)g=sin(t)+.35*sin(t*2.3+1.);else{float gu=smoothstep(.36,.74,fb(vec2(w.x*.012-uT*.75,w.y*.012)));g=.25+.95*gu+(.45+.55*gu)*sin(t*2.1-s*3.)*.75;}
  float an=-a.z*g*s*e,cs=cos(an),sn=sin(an);sp+=(vec2(rel.x*cs-rel.y*sn,rel.x*sn+rel.y*cs)-rel)/vec2(1.,as);
  if(a.w>0.){float p1=fb(u*9.+w.xy)*12.,p2=fb(u*9.+13.+w.xy)*12.;sp-=a.w*s*e*(.5+.8*g)*vec2(sin(uT*3.1+p1),.7*cos(uT*2.6+p2));}}
 return sp;}
void main(){vec4 c;vec2 dx=dFdx(v),dy=dFdy(v),v0=v,v=v0;float in1=1.;
 if(rg.x>=0.){vec2 bs=B.zw-B.xy,u=(v0-B.xy)/bs;vec2 q=move(u,bs.y/bs.x*.64);in1=step(0.,q.x)*step(q.x,1.)*step(0.,q.y)*step(q.y,1.);v=B.xy+clamp(q,0.,1.)*bs;}
 if(w.z<.5)c=textureGrad(s0,v,dx,dy);else if(w.z<1.5)c=textureGrad(s1,v,dx,dy);else if(w.z<2.5)c=textureGrad(s2,v,dx,dy);else if(w.z<3.5)c=textureGrad(s3,v,dx,dy);else if(w.z<4.5)c=textureGrad(s4,v,dx,dy);else if(w.z<5.5)c=textureGrad(s5,v,dx,dy);else if(w.z<6.5)c=textureGrad(s6,v,dx,dy);else if(w.z<7.5)c=textureGrad(s7,v,dx,dy);else if(w.z<8.5)c=textureGrad(s8,v,dx,dy);else c=textureGrad(s9,v,dx,dy);c*=in1;
 if(w.z>8.5){if(E.a>0.){float l=max(c.r,max(c.g,c.b));c.rgb=T==4.?E.rgb*l:E.rgb*(c.a*.30+l*1.1);}}
 else if(w.z>6.5){vec3 u=c.rgb/max(c.a,.01);float mx=max(u.r,max(u.g,u.b)),em=E.r+E.g+E.b>0.?smoothstep(.90,.985,dot(normalize(u+.001),normalize(E.rgb)))*smoothstep(.34,.66,mx):0.;vec3 f=fire(w.xy+vec2(0.,10.));
  u=mix(u,u*u*(3.-2.*u)*1.12,.75);c.rgb=u*c.a;
  vec3 k=c.rgb*(E.a*(1.26-.30*cloud(w.xy))+f*.20);k+=k*vec3(.50,.66,.95)*uF*.6;k=mix(k,vec3(@HAZE@)*c.a,smoothstep(-230.,-560.,w.y)*.4);float fk=.86+.34*fb(vec2(uT*2.1+w.x,w.y))+.10*sin(uT*5.+w.x);c.rgb=mix(k,c.rgb*1.06*fk,em);}
 else{vec3 u=c.rgb/max(c.a,.01);float hot=smoothstep(.36,.62,u.r)*smoothstep(2.1,3.2,u.r/(u.b+.04))*(w.z<2.5&&w.z>.5?0.:1.);float lum=dot(u,vec3(.33));
  if(T==6.&&loc.x>.3&&loc.x<.58){float fl=fb(vec2(loc.x*46.,loc.y*16.+uT*4.2));c.rgb*=mix(1.,.62+1.0*fl,smoothstep(.34,.55,lum));}
  if(T==5.)c*=smoothstep(.0,.10,loc.y-loc.z);
  if(w.z<1.5){float m=max(lum,.001),t=m<.30?m:.30+(m-.30)*.42;c.rgb*=mix(vec3(1.),vec3(1.02,.98,.90),step(.3,m))*t/m;}
  vec3 k=lightup(c.rgb,w.xy+vec2(0.,6.),1.22);k=mix(k,vec3(@HAZE@)*c.a,smoothstep(-210.,-520.,w.y)*@FARH@*(1.-.45*loc.y)*(T==7.?1.25:1.));k*=1.-@FARD@*smoothstep(-170.,-420.,w.y);
  float fk=.82+.5*fb(vec2(uT*3.1+w.x,w.y))+.25*sin(uT*7.+w.x);c.rgb=mix(k,c.rgb*1.5*fk,hot);}
 o=c*w.w;if(T==4.)o.a*=.06;}`],
 // weather over everything: rain in gusts, crawling fog, canvas weave and old varnish
 ovl:[COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a.x*2.-1.,1.-a.y*2.,0.,1.);}`,
  COM+FS_HEAD+`in vec2 v;uniform float uP;
// falling snow: one soft flake in some cells of a grid that drifts down and sideways
float flake(vec2 p,float sz,float sp,float sd){vec2 q=p/(sz*3.2);q.y-=uT*sp/(sz*3.2);q.x+=sin(q.y*.9+sd+uT*.4)*.30+uT*.05*sp/sz;vec2 c=floor(q),f=fract(q)-.5;float h=fract(sin(dot(c,vec2(12.9898,78.233))+sd)*43758.5453);vec2 o=(vec2(fract(h*13.1),fract(h*71.7))-.5)*.6;float r=.10+.07*fract(h*5.3);return smoothstep(r,r*.25,length(f-o))*step(.55,h)*.5;}
void main(){vec2 p=v*uR;float gust=smoothstep(.42,.68,fb(vec2(p.x*.0042-uT*.30,p.y*.002+uT*.05)));
 float r1=fb(vec2(p.x*.42+p.y*.085,p.y*.0125-uT*8.5)),r2=fb(vec2(p.x*.26+p.y*.060+9.,p.y*.0085-uT*6.2));
 float rain=(smoothstep(.70,.86,r1)*.16+smoothstep(.69,.84,r2)*.20)*(.25+.75*gust)*uP*(1.-@SNOW@);
 float sn=@SNOW@*uP*(.55+.45*gust)*(flake(p,7.,26.,1.)*.75+flake(p,11.,40.,7.)*.85+flake(p,16.,62.,13.));
 float fog=smoothstep(.46,.80,fb(vec2(p.x*.0060-uT*.085,p.y*.016+uT*.02)))*smoothstep(.62,.05,abs(v.y-.20)*2.2)*.34+smoothstep(.52,.85,fb(vec2(p.x*.0045+uT*.06,p.y*.012)))*.10;
 vec3 c=vec3(.55,.58,.60)*rain+vec3(@FOG@)*fog+vec3(.80,.85,.92)*sn;float al=rain*.35+fog+sn*.8;
 // the northern lights: green curtains with violet hems, hanging over the far ridges and moving slowly
 if(@AUR@>0.){float ax=v.x*2.6+sin(v.x*5.+uT*.15)*.45,cu=fb(vec2(ax*2.4+uT*.035,uT*.045+3.))*.8+.35*sin(ax*7.-uT*.33)-.25,hm=.05+.05*sin(v.x*3.3+uT*.09)+.03*sin(v.x*9.-uT*.2),ry=.45+.55*fb(vec2(v.x*95.+uT*.25,v.y*1.2+uT*.05)),dn=v.y-hm,cv=smoothstep(-.06,.02,dn)*smoothstep(.34,.04,dn)*smoothstep(.0,.16,v.y+.06);c+=(vec3(.07,.40,.27)*smoothstep(.0,.10,dn)+vec3(.24,.08,.32)*smoothstep(.07,.0,dn))*cv*ry*max(cu,0.)*@AUR@*(.85+.3*sin(uT*.5+v.x*4.));}
 vec2 wv=p+vec2(fb(p*.11),fb(p.yx*.11+9.))*3.;float th=fb(vec2(p.x*1.9,p.y*.10))*.5+fb(vec2(p.x*.10+40.,p.y*1.9))*.5,gr=fb(p*2.9+70.),di=smoothstep(.66,.86,fb(p*.55+33.));
 float dk=smoothstep(.56,.34,th)*.05+smoothstep(.55,.30,gr)*.10+di*.14,hi=smoothstep(.55,.72,th)*.030+smoothstep(.60,.80,gr)*.035;c=c*(1.-dk)+vec3(@VARN@)*hi;al+=dk*(1.-al);
 vec2 q=(v-vec2(.5,.5))*vec2(1.,1.04);float vg=smoothstep(.40,.78,length(q))*.62;al=al+vg*(1.-al);c*=1.-vg;o=vec4(c,al);}`]};
 const LK={ody:{HAZE:'.165,.160,.150',FOG:'.22,.215,.20',FOAM:'.50,.49,.43',FAR:'.34,.25,.11',VARN:'1.,.88,.68',TINT:'1.08,.98,.84',SNOW:'0.',AUR:'0.',SEAT:'1.,1.,1.',EDGE:'0.',FARH:'.50',FARD:'0.'},
  odin:{HAZE:'.085,.105,.140',FOG:'.15,.18,.24',FOAM:'.58,.64,.72',FAR:'.03,.13,.12',VARN:'.78,.88,1.',TINT:'.93,.99,1.10',SNOW:'1.',AUR:'0.',SEAT:'.55,.78,1.15',EDGE:'1.',FARH:'.72',FARD:'.30'}};
 const PK=(k,s)=>{s=s.map(x=>x.replace(/@(\w+)@/g,(m,n)=>(LK[AR]||LK.ody)[n]));const sh=(t,x)=>{const o=gl.createShader(t);gl.shaderSource(o,x);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error('map3d '+k+': '+gl.getShaderInfoLog(o));return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,s[0]));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,s[1]));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error('map3d '+k+': '+gl.getProgramInfoLog(p));
  const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i).name;u[a]=gl.getUniformLocation(p,a)}return {p,u,a:n=>gl.getAttribLocation(p,n)}};
 const texOf=(src,mip)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);const x=gl.getExtension('EXT_texture_filter_anisotropic');if(x)gl.texParameterf(gl.TEXTURE_2D,x.TEXTURE_MAX_ANISOTROPY_EXT,4)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t};
 const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
 // small sheet drawn here: smoke, fire glow, a crow with wings up and down, a tongue of flame, an ember
 function fxSheet(){const c=mk(1024,128),x=c.getContext('2d'),ball=(o,s)=>{const g=x.createRadialGradient(o+64,64,1,o+64,64,62);s.forEach(([t,k])=>g.addColorStop(t,k));x.fillStyle=g;x.fillRect(o,0,128,128)};
  let sd=7;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let i=0;i<26;i++){const a=rn()*6.28,d=rn()*30,r=16+rn()*18,g=x.createRadialGradient(64+Math.cos(a)*d,64+Math.sin(a)*d,1,64+Math.cos(a)*d,64+Math.sin(a)*d,r),t=44+rn()*40|0;g.addColorStop(0,`rgba(${t+8},${t+2},${t-4},.30)`);g.addColorStop(1,`rgba(${t},${t-4},${t-8},0)`);x.fillStyle=g;x.fillRect(0,0,128,128)}
  ball(128,[[0,'rgba(255,170,70,.75)'],[.18,'rgba(255,120,36,.38)'],[.5,'rgba(220,70,14,.11)'],[1,'rgba(200,60,10,0)']]);
  for(const [o,y] of [[256,-30],[384,22]]){x.beginPath();x.moveTo(o+64,60);x.quadraticCurveTo(o+44,50+y*.9,o+8,62+y);x.lineTo(o+18,68+y*.8);x.lineTo(o+24,67+y*.7);x.lineTo(o+34,74+y*.4);x.quadraticCurveTo(o+50,68+y*.3,o+60,80);x.lineTo(o+68,80);x.quadraticCurveTo(o+78,68+y*.3,o+94,74+y*.4);x.lineTo(o+104,67+y*.7);x.lineTo(o+110,68+y*.8);x.lineTo(o+120,62+y);x.quadraticCurveTo(o+84,50+y*.9,o+64,60);x.fillStyle='#0b0908';x.fill()}
  x.save();x.translate(576,0);for(const [w,h,k] of [[30,112,'rgba(190,50,8,.55)'],[21,86,'rgba(255,120,24,.75)'],[11,54,'rgba(255,214,120,.95)']]){x.beginPath();x.moveTo(0,122);x.bezierCurveTo(-w*1.5,104,-w*.8,122-h*.55,w*.12,122-h);x.bezierCurveTo(w*.55,122-h*.6,w*1.5,108,0,122);x.filter='blur(3px)';x.fillStyle=k;x.fill()}x.restore();
  ball(640,[[0,'rgba(255,225,150,1)'],[.25,'rgba(255,140,40,.8)'],[.6,'rgba(255,90,20,.15)'],[1,'rgba(255,80,10,0)']]);
  // a burst of spray, all short dabs
  for(let i=0;i<150;i++){const a=rn()*6.28,d=Math.pow(rn(),.7)*50,l=2+rn()*7;x.save();x.translate(832+Math.cos(a)*d,64+Math.sin(a)*d);x.rotate(a+rn());x.globalAlpha=(1-d/58)*(.3+rn()*.6);x.fillStyle=rn()<.5?'#b9b5a4':'#8f9390';x.fillRect(-l,-1.2-rn()*1.6,2*l,2.4+rn()*2);x.restore()}return c}
 // tiling cloud noise, 32 cells across, made once so the shaders only look it up
 function noiseTex(){const n=512,d=new Uint8Array(n*n),R=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})(4242),oct=[[32,.55],[64,.3],[128,.15]].map(([c,a])=>[c,a,Float32Array.from({length:c*c},R)]),sm=t=>t*t*(3-2*t);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){let v=0;for(const [c,a,g] of oct){const X=x/n*c,Y=y/n*c,i=X|0,j=Y|0,u=sm(X-i),w=sm(Y-j),I=(i+1)%c,J=(j+1)%c;v+=a*((g[j*c+i]*(1-u)+g[j*c+I]*u)*(1-w)+(g[J*c+i]*(1-u)+g[J*c+I]*u)*w)}d[y*n+x]=v*255}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,n,n,0,gl.RED,gl.UNSIGNED_BYTE,d);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);return t}
 const brush=(im,o)=>M3P(gl,PK,buf.q,tex.ns,texOf(im,1),im.width,im.height,o);
 function init(){cv=document.createElement('canvas');cv.id='m3c';gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl){dead=true;return false}
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;cancelAnimationFrame(raf);raf=0;try{document.documentElement.classList.remove('m3on');cv.remove();render()}catch(x){}});
  pr={};{const X=RL()?{...M3O.F,spr:M3O.spr(SRC.spr),sol:M3O.sol(M3O.spr(SRC.spr)),rib:[M3O.F.rib[0],M3O.COM+SRC.rib[1].slice(COM.length)]}:{};f16=RL()&&!!(gl.getExtension('EXT_color_buffer_float')||gl.getExtension('EXT_color_buffer_half_float'));for(const k in {...SRC,...X})pr[k]=PK(k,X[k]||SRC[k])}buf.q=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);tex.ns=noiseTex();tops();if(RL()){tex.pz=texOf(art.pz,1);solMesh()}
  SH.forEach(n=>{const m=n=='men',pl=n[0]=='p';tex[n]=brush(art[n],{cut:1,base:m||pl?0:.6,thick:pl?.28:.55,flow:700,angle:1.2,keep:(m?.35:pl?.55:.16)+(AR=='odin'?(pl?.04:.08):0),calm:AR=='odin'&&!pl?.30:0,layers:pl?[[22,7.5,1,2,0],[13,4,.2,2,.015],[7,2.3,0,1.8,.035]]:m?[[14,4.5,.3,1.2,.02]]:[[40,13,2,2.2,0],[24,7,1,2,.01],[14,3.8,.2,2.2,.025],[9,2.6,0,1.6,.06]]})});
  if(RL()){const til=(n,l)=>tex[n]=brush(art[n],{swing:.6,base:1.2,thick:.6,flow:900,angle:n=='rock'?1.5:.3,wrap:gl.MIRRORED_REPEAT,keep:.34,layers:l});til('rock',[[60,15,2.4,2,0],[30,8,1.2,1.6,.01],[14,4,0,1.2,.04]]);til('snow',[[90,20,3,2,0],[46,11,1.6,1.5,.008],[22,6,.6,1,.03]]);tex.heath=brush(art.grass,{swing:.6,base:2,thick:.5,flow:900,angle:.4,wrap:gl.MIRRORED_REPEAT,keep:.10,layers:[[70,18,3,2.2,0],[34,9,2,1.6,.01]]});tex.dusk=brush(art.dusk,{swing:.3,base:1.5,thick:.5,flow:1500,angle:.2,keep:.45,layers:[[80,22,3,2,0],[40,11,1.8,1.4,.01],[20,6,.6,1.1,.03]]});tex.ygg=texOf(art.ygg,1);tex.fore=texOf(art.fore,1)}
  else tex.sky=brush(art.sky,{swing:.3,base:2,thick:.5,flow:1500,angle:.2,keep:AR=='odin'?.16:.10,calm:AR=='odin'?.35:0,layers:[[90,26,3.4,2.4,0],[52,14,2.2,1.8,.008],[26,7,1,1.4,.03]]});tex.bolt=texOf(art.bolt);tex.water=brush(art.water,{swing:.35,base:2,thick:.55,flow:1600,angle:.15,wrap:gl.MIRRORED_REPEAT,keep:AR=='odin'?.15:0,layers:[[80,20,3,2.4,0],[44,11,1.8,1.8,.008],[24,6,.8,1.3,.03]]});tex.fx=texOf(fxSheet(),1);for(const k of ['g','gi','r','i','fq'])buf[k]=gl.createBuffer();return true}

 // ---- paint the ground once per map: meadow, bare earth, sand, shadows, plazas, roads
 // the ground's own colours: wet dark round the stops, a shore band, and trodden dabs at each stop
 const GC=()=>AR=='odin'?['#080b12','#0c1018','#6a7686','#0b0e14','#4d5766','#10141c','#7d8a98','#141a22','#2a323e','#161c25']:['#12140b','#171509','#453a2a','#15120d','#4a3b26','#1a130b','#836c4b','#2a1d11','#2c2113','#0b0805'];
 // on the relief only what people have worn into the land is painted flat: roads, trodden places, the dark under things
 function trodden(){const W=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),k=W/(2*T.GX),H=Math.round((T.GB-T.GA)*k),c=mk(W,H),x=c.getContext('2d'),X=v=>(v+T.GX)*k,Z=v=>(v-T.GA)*k,rn=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})((Math.abs(T.seed)%2147483646)+1),Rd=Object.values(T.roads);
  const blot=(px,pz,rx,rz,col,al)=>{x.save();x.translate(X(px),Z(pz));x.scale(rx*k,rz*k);const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,col);g.addColorStop(.5,col+'b8');g.addColorStop(1,col+'00');x.globalAlpha=al;x.fillStyle=g;x.fillRect(-1,-1,2,2);x.restore()};
  T.sprites.forEach(s=>{if(!s.sea&&!s.giant&&s.z>T.GA)blot(s.x+s.w*.10,s.z+s.w*.02,s.w*.62,s.w*.30,'#04060a',.62)});
  T.P.forEach(p=>{blot(p.x,p.z+6,104,66,'#59626e',.55);});
  const wob=(s,a)=>l=>Math.sin(l*.07+s)*a+Math.sin(l*.19+s*2)*a*.5,line=(p,w,col,al,off,y=x,kk=k)=>{y.save();y.globalAlpha=al;y.strokeStyle=col;y.lineWidth=w*kk;y.lineCap=y.lineJoin='round';y.beginPath();p.forEach((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],dx=b.x-c.x,dz=b.z-c.z,l=Math.hypot(dx,dz)||1,o=off(a.l),u=(a.x-dz/l*o+T.GX)*kk,v=(a.z+dx/l*o-T.GA)*kk;i?y.lineTo(u,v):y.moveTo(u,v)});y.stroke();y.restore()};
  Rd.forEach((p,i)=>line(p,44,'#0a0e15',.22,wob(i,2)));Rd.forEach((p,i)=>line(p,33,'#080b11',.45,wob(i,1.6)));
  const L=mk(W>>1,H>>1),y=L.getContext('2d'),kk=k/2;y.lineCap='round';y.strokeStyle='#000';Rd.forEach((p,i)=>{for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1],w=wob(i,1.3),l=Math.hypot(b.x-a.x,b.z-a.z)||1,nx=-(b.z-a.z)/l,nz=(b.x-a.x)/l,o=w(a.l),o2=w(b.l);y.lineWidth=(21+4*Math.sin(a.l*.10+i)*Math.sin(a.l*.037+i*2)+rn()*3)*kk;y.beginPath();y.moveTo((a.x+nx*o+T.GX)*kk,(a.z+nz*o-T.GA)*kk);y.lineTo((b.x+nx*o2+T.GX)*kk,(b.z+nz*o2-T.GA)*kk);y.stroke()}});
  y.globalCompositeOperation='destination-out';Rd.forEach(p=>{for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1],l=Math.hypot(b.x-a.x,b.z-a.z)||1;for(const s of [-1,1])if(rn()<.5){const o=s*(10.5+rn()*4),r=(1.6+rn()*3.4)*kk;y.globalAlpha=.5+rn()*.5;y.beginPath();y.ellipse((a.x-(b.z-a.z)/l*o+T.GX)*kk,(a.z+(b.x-a.x)/l*o-T.GA)*kk,r*1.5,r,rn()*3,0,7);y.fill()}}});
  y.globalAlpha=1;y.globalCompositeOperation='source-in';{const pt=y.createPattern(art.road,'repeat');pt.setTransform(new DOMMatrix().scale(.17*kk,.17*kk));y.fillStyle=pt;y.fillRect(0,0,L.width,L.height);y.globalCompositeOperation='source-atop';y.globalAlpha=.50;y.fillStyle='#8a8478';y.fillRect(0,0,L.width,L.height)}
  x.save();x.filter='blur('+(1.3*k).toFixed(1)+'px)';x.globalAlpha=.96;x.drawImage(L,0,0,W,H);x.restore();Rd.forEach((p,i)=>{for(const o of [-5,5])line(p,2.4,'#10151d',.5,l=>o+Math.sin(l*.09+i)*1.5)});
  T.P.forEach(p=>{blot(p.x+4,p.z-6,84,44,'#2a3240',.60)});
  // stones and dabs along the verges
  Rd.forEach(p=>{for(let n=1;n<p.length-1;n++)if(rn()<.55){const a=p[n],b=p[n+1],l=Math.hypot(b.x-a.x,b.z-a.z)||1,o=(rn()<.5?-1:1)*(13+rn()*7),r=(1+rn()*2.2)*k;x.globalAlpha=.75;x.fillStyle=rn()<.5?'#6d7785':'#0c1017';x.beginPath();x.ellipse(X(a.x-(b.z-a.z)/l*o),Z(a.z+(b.x-a.x)/l*o),r*1.4,r,rn()*3,0,7);x.fill()}});return c}
 function ground(){const W=Math.min(4096,gl.getParameter(gl.MAX_TEXTURE_SIZE)),k=W/(2*T.XW),H=Math.round((T.ZB-T.ZA)*k),c=mk(W,H),x=c.getContext('2d'),X=v=>(v+T.XW)*k,Z=v=>(v-T.ZA)*k,{HW,HH,h,dist,dr,no}=T;
  const rn=(s=>()=>{s=(s*16807)%2147483647;return s/2147483647})((Math.abs(T.seed)%2147483646)+1);
  const tile=(im,z)=>{const n=im.width,m=mk(n*2,n*2),y=m.getContext('2d');for(let i=0;i<4;i++){y.save();y.translate(i&1?n*2:0,i&2?n*2:0);y.scale(i&1?-1:1,i&2?-1:1);y.drawImage(im,0,0);y.restore()}const p=x.createPattern(m,'repeat');p.setTransform(new DOMMatrix().scale(z*k,z*k));return p};
  x.fillStyle=tile(art.grass,.30);x.fillRect(0,0,W,H);
  const layer=(f,paint)=>{const m=mk(HW,HH),y=m.getContext('2d'),d=y.createImageData(HW,HH);for(let j=0;j<HH;j++)for(let i=0;i<HW;i++)d.data[(j*HW+i)*4+3]=255*Math.max(0,Math.min(1,f(j*HW+i,-T.XW+(i+.5)*2*T.XW/HW,T.ZA+(j+.5)*(T.ZB-T.ZA)/HH)));y.putImageData(d,0,0);const L=mk(W>>1,H>>1),q=L.getContext('2d');q.drawImage(m,0,0,W>>1,H>>1);q.globalCompositeOperation='source-in';q.setTransform(.5,0,0,.5,0,0);q.fillStyle=paint;q.fillRect(0,0,W,H);x.drawImage(L,0,0,W,H)};
  const ss=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
  layer((o,a,b)=>ss(.46,.70,no(a*.011+70,b*.011+12))*.6,tile(art.earth,.27));
  layer((o,a,b)=>.22+.24*ss(52,18,dr[o]),GC()[0]);
  layer((o,a,b)=>ss(.4,.75,no(a*.008+10,b*.008+90))*.45,GC()[1]);
  layer((o,a,b)=>ss(9.5+3*no(a*.06,b*.06),3,h[o])*.8,GC()[2]);layer((o,a,b)=>ss(2.4,-1,h[o])*.7,GC()[3]);
  // shadows laid on the ground, down and to the right
  const dark={};SH.forEach(n=>{const m=mk(art[n].width>>1,art[n].height>>1),y=m.getContext('2d');y.drawImage(art[n],0,0,m.width,m.height);y.globalCompositeOperation='source-in';y.fillStyle='#050403';y.fillRect(0,0,m.width,m.height);dark[n]=m});
  T.sprites.concat(T.places.map(p=>({...p,k:'pd_'+p.k}))).forEach(s=>{if(s.sea)return;const q=SPRITES[s.k],d=dark[q.t],b=q.b;x.save();x.globalAlpha=.3;const g=x.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#050403');g.addColorStop(.55,'#050403bb');g.addColorStop(1,'#05040300');x.translate(X(s.x+s.w*.05),Z(s.z));x.scale(s.w*.62*k,s.w*.3*k);x.fillStyle=g;x.globalAlpha=.72;x.fillRect(-1,-1,2,2);x.restore();
   x.save();x.globalAlpha=.5;const f=s.flip?-1:1;x.setTransform(f*s.w*k,0,-s.h*.62*k,-s.h*.26*k,X(s.x),Z(s.z-s.w*.05));x.drawImage(d,b[0]*d.width,b[1]*d.height,(b[2]-b[0])*d.width,(b[3]-b[1])*d.height,-.5,0,1,1);x.restore()});
  // roads
  const R=Object.values(T.roads),line=(p,w,col,al,off)=>{x.save();x.globalAlpha=al;x.strokeStyle=col;x.lineWidth=w*k;x.lineCap=x.lineJoin='round';x.beginPath();p.forEach((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],dx=b.x-c.x,dz=b.z-c.z,l=Math.hypot(dx,dz)||1,o=off?off(a.l):0,u=X(a.x-dz/l*o),v=Z(a.z+dx/l*o);i?x.lineTo(u,v):x.moveTo(u,v)});x.stroke();x.restore()};
  const wob=(s,a)=>l=>Math.sin(l*.09+s)*a+Math.sin(l*.23+s*2)*a*.5;
  // trodden banks first, then the old paving on its own layer so its edges can be broken away
  R.forEach((p,i)=>line(p,38,'#0a0705',.22,wob(i,1.4)));R.forEach((p,i)=>line(p,29,'#080503',.55,wob(i,1.1)));R.forEach((p,i)=>line(p,25,'#080503',.8,wob(i,.9)));
  const q2=2,L=mk(W/q2|0,H/q2|0),y=L.getContext('2d'),kk=k/q2,U=v=>(v+T.XW)*kk,V=v=>(v-T.ZA)*kk;y.lineCap=y.lineJoin='round';y.strokeStyle='#000';
  R.forEach((p,i)=>{const w=wob(i,.9);for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1],l=Math.hypot(b.x-a.x,b.z-a.z)||1,o=w(a.l),o2=w(b.l),nx=-(b.z-a.z)/l,nz=(b.x-a.x)/l;y.lineWidth=((AR=='odin'?13:16.5)+3.6*Math.sin(a.l*.13+i)*Math.sin(a.l*.047+i*2)+rn()*1.6)*kk;y.beginPath();y.moveTo(U(a.x+nx*o),V(a.z+nz*o));y.lineTo(U(b.x+nx*o2),V(b.z+nz*o2));y.stroke()}});
  y.globalCompositeOperation='destination-out';R.forEach(p=>{for(let n=0;n<p.length-1;n++){const a=p[n],b=p[n+1],l=Math.hypot(b.x-a.x,b.z-a.z)||1,nx=-(b.z-a.z)/l,nz=(b.x-a.x)/l;for(const s of [-1,1])if(rn()<.38){const o=s*(9.4+rn()*3),r=(1.2+rn()*2.6)*kk;y.globalAlpha=.55+rn()*.45;y.beginPath();y.ellipse(U(a.x+nx*o),V(a.z+nz*o),r*1.5,r,rn()*3,0,7);y.fill()}}});
  y.globalAlpha=1;y.globalCompositeOperation='source-in';{const n=art.road.width,m=mk(n*2,n*2),z=m.getContext('2d');for(let i=0;i<4;i++){z.save();z.translate(i&1?n*2:0,i&2?n*2:0);z.scale(i&1?-1:1,i&2?-1:1);z.drawImage(art.road,0,0);z.restore()}const pt=y.createPattern(m,'repeat');pt.setTransform(new DOMMatrix().scale(.135*kk,.135*kk));y.fillStyle=pt;y.fillRect(0,0,L.width,L.height);y.globalCompositeOperation='source-atop';y.globalAlpha=AR=='odin'?.70:.55;y.fillStyle=AR=='odin'?'#46505d':GC()[6];y.fillRect(0,0,L.width,L.height)}
  if(AR=='odin'){x.save();x.filter='blur('+(2.2*k).toFixed(1)+'px)';x.globalAlpha=.9;x.drawImage(L,0,0,W,H);x.restore()}else x.drawImage(L,0,0,W,H);R.forEach((p,i)=>{for(const o of [-3.9,3.9])line(p,1.8,GC()[7],.42,l=>o+Math.sin(l*.11+i)*1.1)});
  // the roads run out into trodden earth at every stop, darkest right under it
  T.P.forEach((p,pi)=>{if(T.wet.includes(pi))return;for(const [r,c0,al] of AR=='odin'?[[78,'#56616f',.62],[46,GC()[8],.8],[30,GC()[9],.85]]:[[54,GC()[8],.85],[38,GC()[9],.9]]){x.save();x.translate(X(p.x),Z(p.z+4));x.scale(1,.62);const g=x.createRadialGradient(0,0,0,0,0,r*k);g.addColorStop(0,c0);g.addColorStop(.55,c0+'cc');g.addColorStop(1,c0+'00');x.globalAlpha=al;x.fillStyle=g;x.fillRect(-r*k,-r*k,2*r*k,2*r*k);x.restore()}
   for(let i=0;i<26;i++){const a=rn()*6.28,d=(26+rn()*26)*k,l=(3+rn()*7)*k;x.save();x.translate(X(p.x)+Math.cos(a)*d,Z(p.z+4)+Math.sin(a)*d*.62);x.rotate(a+1.57+(rn()-.5));x.globalAlpha=.25+rn()*.4;x.fillStyle=rn()<.5?GC()[4]:GC()[5];x.fillRect(-l,-1.4*k,2*l,(1.6+rn()*2)*k);x.restore()}});
  return c}

 function setup(web,W,H,top){web.whirl=AR!='ody'||web.nodes.some(n=>placeOf(n)=='charybdis')?0:1;{TT().opt.land=AR=='ody'?0:64;TT().opt.bay=AR=='ody'?1:.4;TT().opt.fill=AR=='ody'?1:1.9;TT().opt.wav=AR=='ody'?0:1;let L=M3L.pick(web);const h=M3L.hash(web);const wet=web.nodes.map((n,i)=>WET.includes(placeOf(n))?i:-1).filter(i=>i>=0);let q,t=null;for(let i=0;i<5&&!t;i++){q=M3L.shape(web,L,h+i*977);t=TT().build(web,W,H,top,SPRITES,q,wet,1)}if(!t){q=M3L.shape(web,L,h);t=TT().build(web,W,H,top,SPRITES,q,wet)}T=t;L=q.L;T.lay=L;T.N=q}delete web.whirl;webRef=web;T.places=web.nodes.map((n,i)=>{const p=T.P[i],k=placeOf(n),w=T.relief?Math.round((n.el?176:n.t=='fight'?152:k=='start'?98:94)*Math.pow(1-(p.z*M3R.CP)/M3R.D,.16)):Math.round((n.el?128:k=='start'?88:k=='sirens'||k=='scylla'?114:104)*(AR=='ody'?1:n.t=='fight'?1.02:.78)),out=isOut(n);return {place:1,n:i,k,P:PL[k],x:p.x,z:p.z+12,w,h:w,y:Math.max(0,T.hAt(p.x,p.z+12))-2,elt:!!n.el,pop:1,hv:0,out,lv:out?0:1,li:1,fk:1,br:1,top:TOP[k]}});const {HW,HH,XW,ZA,ZB}=T;
  ['gnd','hm'].forEach(k=>tex[k]&&gl.deleteTexture(tex[k]));if(T.relief){T.GX=Math.max(...T.P.map(p=>Math.abs(p.x)))+230;T.GA=Math.min(...T.P.map(p=>p.z))-190;T.GB=Math.max(...T.P.map(p=>p.z))+190;tex.gnd=texOf(trodden(),1)}else{const g=ground(),k=g.width/(2*T.XW);tex.gnd=brush(g,{base:2.2,thick:.6,flow:260*k,keep:AR=='odin'?.12:.10,calm:AR=='odin'?.26:0,layers:[[44*k,12*k,4,2.4,0],[25*k,7*k,3,2.2,.008],[14*k,4*k,1.8,2,.03]]})}tex.hm=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex.hm);gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);T.relief?gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA16F,HW,HH,0,gl.RGBA,gl.FLOAT,(gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false),T.tx)):gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,HW,HH,0,gl.RED,gl.FLOAT,T.h);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  if(T.relief)relMesh();else{const nx=230,nz=250,v=[],ix=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=-XW+2*XW*i/nx,z=ZA+(ZB-ZA)*j/nz;v.push(x,T.hAt(x,z),z);if(i<nx&&j<nz){const o=j*(nx+1)+i;ix.push(o,o+1,o+nx+1,o+1,o+nx+2,o+nx+1)}}
  gl.bindBuffer(gl.ARRAY_BUFFER,buf.g);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.gi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);buf.gn=ix.length}
  const r=[];T.rib={};for(const k in T.roads){const p=T.roads[k],o=r.length/5;p.forEach((a,i)=>{const b=p[Math.min(p.length-1,i+1)],c=p[Math.max(0,i-1)],dx=b.x-c.x,dz=b.z-c.z,l=Math.hypot(dx,dz)||1;for(const s of [-1,1]){const x=a.x-dz/l*11*U()*s,z=a.z+dx/l*11*U()*s;r.push(x,Math.max(0,T.hAt(x,z)),z,a.l,s)}});T.rib[k]=[o,r.length/5-o,p[p.length-1].l]}
  gl.bindBuffer(gl.ARRAY_BUFFER,buf.r);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(r),gl.STATIC_DRAW);
  T.inst=new Float32Array((T.sprites.length+1300)*17);T.hy=1e9;T.hz=null;for(let z=-345;z>=ZA;z-=5)T.hy=Math.min(T.hy,TT().proj(T.c,0,6,z)[1]);
  const carrion=T.sprites.filter(s=>['fig2','land5','fig4','land1'].includes(s.k));fly=Array.from({length:AR=='ody'?16:8},(_,i)=>{const c=carrion[i%Math.max(1,carrion.length)]||{x:0,z:0};return {a:T.R()*6.28,r:26+T.R()*44,x:c.x,z:c.z,s:(T.R()<.5?-1:1)*(.28+T.R()*.25),p:T.R()*9,h:60+T.R()*70,big:i%3==0}});torchAt=-1;
  travellers();T.ships=T.sprites.filter(s=>s.bob);T.ships.forEach(s=>{s.x0=s.x;s.ph=T.R()*6.28;let a=0;const dry=d=>[-.5,0,.5].some(q=>T.hAt(s.x+d+q*s.w,s.z)>-12||T.hAt(s.x+d+q*s.w,s.z-12)>-12)||T.sprites.some(o=>o!==s&&Math.abs(o.x-s.x-d)<(o.w+s.w)*.5&&o.z>s.z-o.w*.5&&o.z-s.z<o.h);while(a<130&&!dry(a+4)&&!dry(-a-4))a+=4;s.run=a})}

 // the mesh is laid out as the eye sees it: narrow and fine up close, wide far away
 function relMesh(){const nx=400,nz=430,v=new Float32Array((nx+1)*(nz+1)*3),ix=new Uint32Array(nx*nz*6),{XW,ZA,ZB}=T;let o=0,q=0;for(let j=0;j<=nz;j++){const t=j/nz,z=ZB+(ZA-ZB)*(t*.72+.28*t*t),hw=Math.min(XW,(T.W/2)*(M3R.D-z*M3R.CP+260)/T.c.f*1.10+90);for(let i=0;i<=nx;i++){const x=-hw+2*hw*i/nx;v[o++]=x;v[o++]=T.hAt(x,z);v[o++]=z;if(i<nx&&j<nz){const a=j*(nx+1)+i;ix[q++]=a;ix[q++]=a+1;ix[q++]=a+nx+1;ix[q++]=a+1;ix[q++]=a+nx+2;ix[q++]=a+nx+1}}}
  gl.bindBuffer(gl.ARRAY_BUFFER,buf.g);gl.bufferData(gl.ARRAY_BUFFER,v,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.gi);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);buf.gn=ix.length;frames()}
 // where the dark pine and the runestone crag may lean in from the corners without covering a stop
 function frames(){const W=T.W,H=T.H,q=T.P.map((p,i)=>{const a=TT().proj(T.c,p.x,p.y,p.z),w=T.places[i]?T.places[i].w*.5*a[2]:60;return [a[0],a[1],w]});T.frm=[];for(const sd of [0,1]){let best=null;for(const hh of [.44,.37])for(let out=.02;out<.50&&!best;out+=.04){const h=H*hh,w=h*.66,bot=H*1.07,top=bot-h,cx=sd?W-w*.5+w*out:w*.5-w*out,vis=w*(1-out);if(vis<W*.04)break;if(vis>W*.135)continue;if(!q.some(([x,y,r])=>[y+12,y-r,y-2*r].some(Y=>{if(Y<top)return false;const u=(Y-top)/h,hf=w*(.08+.42*u);return Math.abs(x-cx)<hf+r*.9})))best=[cx-w/2,top,w,h]}if(best)T.frm.push([sd,...best])}}
 // ---- the camera and the light, all moved by GSAP
 const S={yaw:0,dp:0,tx:0,tz:0,ty:0,dz:0,mx:0,my:0,sun:.5,low:0,au:1,frm:1,br:0};let f16=false,amb=[],mq=null,introd=null;
 const GS=()=>typeof gsap!='undefined'&&!reduced()?gsap:null;
 const eye=()=>RL()?Object.assign({},T.c,{yaw:S.yaw+S.mx*.040,dp:S.dp+S.my*.016,tx:S.tx+S.mx*30,tz:S.tz+S.my*16,ty:S.ty+S.br,dz:S.dz}):Object.assign({},T.c,{yaw,dp});
 function still0(){amb.forEach(t=>t.kill());amb=[];mq=null;Object.assign(S,{yaw:0,dp:0,tx:0,tz:0,ty:0,dz:0,mx:0,my:0,sun:.5,low:0,au:1,frm:1})}
 function ambient(){const g=GS();if(!g||amb.length||!RL())return;amb=[g.fromTo(S,{sun:.12},{sun:1,duration:48,ease:'sine.inOut',yoyo:true,repeat:-1}),g.fromTo(S,{au:.75},{au:1.3,duration:11,ease:'sine.inOut',yoyo:true,repeat:-1}),g.fromTo(S,{br:0},{br:7,duration:8,ease:'sine.inOut',yoyo:true,repeat:-1})];mq={x:g.quickTo(S,'mx',{duration:1.1,ease:'power3.out'}),y:g.quickTo(S,'my',{duration:1.1,ease:'power3.out'})}}
 addEventListener('pointermove',e=>{if(mq&&RL()&&G&&G.phase=='map'&&!introd&&!walk){mq.x(e.clientX/innerWidth*2-1);mq.y(e.clientY/innerHeight*2-1)}},{passive:true});
 // a new land opens low over the snow, looking at the World Tree, with the sun coming round; the eye climbs and the stops rise out of the ground
 function intro(){const g=GS();if(!g||!RL())return;const s=T.places[G.pos]||T.places[0],far=T.places.slice().sort((a,b)=>Math.hypot(a.x-s.x,a.z-s.z)-Math.hypot(b.x-s.x,b.z-s.z));T.places.forEach(p=>p.pop=0);S.frm=0;const tr=T.yx||1;
  introd=g.timeline({onComplete:()=>{introd=null}});introd.fromTo(S,{dp:-.21,tz:-330,dz:-300,ty:120,tx:tr*250,yaw:-tr*.16},{dp:0,tz:0,dz:0,tx:0,yaw:0,duration:4.2,ease:'power2.inOut'},0).to(S,{ty:0,duration:4.2,ease:'power2.inOut',overwrite:false},0).fromTo(S,{low:1},{low:0,duration:4.6,ease:'power1.out'},0).to(S,{frm:1,duration:2.2,ease:'power3.out'},2.9).to(far,{pop:1,duration:1.0,ease:'back.out(1.7)',stagger:.055},2.2);
  const skip=()=>{removeEventListener('pointerdown',skip,true);if(introd)introd.timeScale(5)};addEventListener('pointerdown',skip,true)}
 const sunv=()=>{const a=3.62-.62*S.sun-S.low*.55,e=.47+.08*Math.sin(S.sun*3.1)-S.low*.10,c=Math.cos(e);return [Math.cos(a)*c,Math.sin(e),Math.sin(a)*c]};let SV=[-.8,.5,-.3];
 let rf=null,sfb=null,fr=0;const nt=(w,h,i,f,t,l)=>{const x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texStorage2D(gl.TEXTURE_2D,1,i,w,h);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,l],[gl.TEXTURE_MAG_FILTER,l],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);return x};
 const quad=p=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
 // sky and land are drawn off to the side, brushed over in oils, and laid on the canvas with their depth, so everything after can stand behind a ridge
 function relief(w,h){if(!sfb){tex.sh=nt(1024,688,gl.RGBA8,0,0,gl.LINEAR);sfb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,sfb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.sh,0);T.shd=0}
  if(!rf||rf.w!=w||rf.h!=h){const rf0=rf;if(rf){gl.deleteTexture(tex.rc);gl.deleteTexture(tex.rd);gl.deleteFramebuffer(rf.f)}rf={w,h,f:gl.createFramebuffer()};tex.rc=nt(w,h,gl.RGBA8,0,0,gl.LINEAR);tex.rd=nt(w,h,gl.DEPTH_COMPONENT24,0,0,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,rf.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.rc,0);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,tex.rd,0);if(rf0){gl.deleteFramebuffer(rf0.m);gl.deleteRenderbuffer(rf0.a);gl.deleteRenderbuffer(rf0.b)}const n=Math.min(4,gl.getParameter(gl.MAX_SAMPLES)),rb=(i,t)=>{const r=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r);gl.renderbufferStorageMultisample(gl.RENDERBUFFER,n,i,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,t,gl.RENDERBUFFER,r);return r};rf.m=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,rf.m);rf.a=rb(gl.RGBA8,gl.COLOR_ATTACHMENT0);rf.b=rb(gl.DEPTH_COMPONENT24,gl.DEPTH_ATTACHMENT)}
  gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST);gl.depthMask(true);let p;SV=sunv();
  bumps();if(!T.shd||S.low>0||fr++%4==0){T.shd=1;gl.bindFramebuffer(gl.FRAMEBUFFER,sfb);gl.viewport(0,0,1024,688);p=pr.shd;const k=tex.sh;tex.sh=null;base(p);tex.sh=k;clean();bind(p,0,'hm');bind(p,1,'bm');quad(p)}
  gl.bindFramebuffer(gl.FRAMEBUFFER,rf.m);gl.viewport(0,0,w,h);gl.clearDepth(1);gl.clear(gl.DEPTH_BUFFER_BIT);p=pr.sky;base(p);clean();const P=(c,z,y)=>TT().proj(c,0,y||0,z),y0=P(T.c,-1050,40)[1],y1=P(cam,-1050,40)[1],ys=T.H*.225+(y1-y0),dx=(P(cam,-1330)[0]-T.W/2)*.85,sw=T.W*1.34,hh=Math.max(T.H*.52,ys+90);
  gl.uniform4f(p.u.uB,(T.W-sw)/2+dx,ys+26-hh,sw,hh);gl.uniform4f(p.u.uQ,bolt.x,.01,.085*(bolt.s||1),ys/T.H*.95);const yw=Math.min(T.W*.66,1100),yh=yw*2/3;gl.uniform4f(p.u.uY,T.W*(.5+.315*T.yx)-yw/2+dx*.92,ys+16-yh*.62,yw,yh);bind(p,0,'dusk');bind(p,1,'bolt');bind(p,2,'ygg');quad(p);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);p=pr.gnd;base(p);clean();bind(p,0,'gnd');bind(p,1,'hm');bind(p,2,'water');bind(p,3,'rock');bind(p,4,'snow');bind(p,5,'heath');gl.uniform3f(p.u.uG,T.GX,T.GA,T.GB);gl.uniform2f(p.u.uHs,T.HW,T.HH);{const a=M3R.PITCH+(cam.dp||0),d=M3R.D+cam.dz;gl.uniform3f(p.u.uE,cam.tx+Math.sin(cam.yaw)*Math.cos(a)*d,cam.ty+Math.sin(a)*d,cam.tz+Math.cos(a)*d)}gl.bindBuffer(gl.ARRAY_BUFFER,buf.g);at(p,'a',3,3,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.gi);gl.drawElements(gl.TRIANGLES,buf.gn,gl.UNSIGNED_INT,0);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER,rf.m);gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER,rf.f);gl.blitFramebuffer(0,0,w,h,0,0,w,h,gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT,gl.NEAREST);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,w,h);gl.clear(gl.DEPTH_BUFFER_BIT);gl.depthFunc(gl.ALWAYS);p=pr.oil;base(p);clean();bind(p,0,'rc');bind(p,1,'rd');gl.uniform1f(p.u.uK,4.6*w/T.W);quad(p);gl.depthFunc(gl.LEQUAL);gl.depthMask(false)}
 const BW=512,BH=384;let bmp=null,bkey='';
 function bumps(){const key=T.places.map(p=>p.k+(p.pop*20|0)+(p.out?1:0)).join();if(tex.bm&&key==bkey)return;bkey=key;bmp=bmp||new Float32Array(BW*BH);bmp.fill(0);const dx=2*T.XW/BW,dz=(T.ZB-T.ZA)/BH;
  for(const s of T.places){const pr=PRO[s.k],m=Math.min(1.1,Math.max(0,s.pop));if(!pr||m<.05)continue;const w=s.w*m*(s.out&&SPRITES['pl_'+s.k].z?.92:1),sol=SPRITES['pl_'+s.k].z,b=sol?M3O.SINK:.10,gy=T.hAt(s.x,s.z),th=w*(sol?.15:.20),i0=Math.floor((s.x-w/2+T.XW)/dx),i1=Math.ceil((s.x+w/2+T.XW)/dx),j0=Math.floor((s.z-th-T.ZA)/dz),j1=Math.ceil((s.z+th-T.ZA)/dz);
   for(let j=Math.max(0,j0);j<=Math.min(BH-1,j1);j++)for(let i=Math.max(0,i0);i<=Math.min(BW-1,i1);i++){const u=((i+.5)*dx-T.XW-s.x)/w+.5,v=((j+.5)*dz+T.ZA-s.z)/th;if(u<0||u>=1||Math.abs(v)>1)continue;const q=u*32-.5,a=Math.max(0,Math.floor(q)),c=Math.min(31,a+1),t=Math.max(0,q-a),hh=(pr[a]*(1-t)+pr[c]*t-b)*w/CQ()*(s.out?.62:.92)*Math.sqrt(1-v*v);if(hh>0)bmp[j*BW+i]=Math.max(bmp[j*BW+i],gy+hh)}}
  const n=!tex.bm;if(n)tex.bm=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,tex.bm);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,BW,BH,0,gl.RED,gl.FLOAT,bmp);if(n)for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);T.shd=0}
 // the corners: nearest of all, so they slide the most
 function corners(){const p=pr.frm;base(p);clean();bind(p,0,'fore');for(const [sd,x,y,w,h] of T.frm||[]){const o=(1-S.frm)*w*1.1*(sd?1:-1)-S.mx*46,v=-S.my*20-S.dz*.35*0;gl.uniform4f(p.u.uB,x+o,y+v+(1-S.frm)*60,w,h);sd?gl.uniform4f(p.u.uU,.535,.02,1,1):gl.uniform4f(p.u.uU,.0,.0,.475,1);quad(p)}}
 // who is out on the roads: spearmen, a shepherd, a rider with a torch, and wolves; each wanders from stop to stop
 let men=[];
 function travellers(){const N=G.web.nodes;men=[['men0',52,8],['men0',47,7],['men1',44,5],['men3',38,30],['men2',44,38],['men3',36,26]].map(([k,w,v],i)=>{const a=1+Math.floor(T.R()*(N.length-1)),b=N[a].adj[Math.floor(T.R()*N[a].adj.length)];return {k,w,h:w*SPRITES[k].r,v,a,b,d:T.R()*60,flip:false,man:1,x:0,y:9,z:0,i}});
  if(AR!='ody')men=[];
  // where the swell breaks: points just off the shore, and the foot of every rock
  T.surf=[];for(let i=0;i<900&&T.surf.length<16;i++){const x=(T.R()*2-1)*T.XW*.85,z=-280+T.R()*(T.ZB+230);if(T.hAt(x,z)>-5||T.hAt(x,z)<-16||T.hAt(x,z-16)<3&&T.hAt(x+14,z)<3&&T.hAt(x-14,z)<3)continue;if(T.surf.some(s=>Math.hypot(s.x-x,s.z-z)<70))continue;T.surf.push({x,z,w:17+T.R()*9,p:T.R()*9})}
  T.sprites.forEach(s=>{if(['sea3','sea4','sea5'].includes(s.k))for(const q of [-.32,.05,.34])T.surf.push({x:s.x+q*s.w,z:s.z+3,w:s.w*.30,p:T.R()*9})})}
 function stepMen(dt){for(const m of men){const key=()=>T.roads[Math.min(m.a,m.b)+'-'+Math.max(m.a,m.b)];let p=key();if(!p)continue;m.d+=m.v*dt;let L=p[p.length-1].l;if(m.d>=L){m.d-=L;const N=G.web.nodes,o=N[m.b].adj.filter(j=>j!=m.a),n=o.length?o[Math.floor(Math.random()*o.length)]:m.a;m.a=m.b;m.b=n;p=key();L=p[p.length-1].l;if(m.d>L)m.d=0}
   const f=(m.a<m.b?m.d:L-m.d)/L*(p.length-1),i=Math.max(0,Math.min(p.length-2,f|0)),A=p[i],Q=p[i+1],x=A.x+(Q.x-A.x)*(f-i),z=A.z+(Q.z-A.z)*(f-i),dx=x-m.x;m.x=x;m.z=z+2;m.y=Math.max(1,T.hAt(x,z))-1;m.vx=(m.vx||0)*.94+(dt?dx/dt:0)*.06;if(Math.abs(m.vx)>1.5)m.flip=m.vx<0}}
 // braziers along the roads you can take
 function torches(){const key=G.pos+'|'+(walk?1:0);if(torchAt===key)return;torchAt=key;torch=[];for(const j of G.web.nodes[G.pos].adj){const p=T.roads[Math.min(j,G.pos)+'-'+Math.max(j,G.pos)];if(!p)continue;const L=p[p.length-1].l,n=Math.max(1,Math.min(3,Math.round((L-70)/46)));
   for(let i=0;i<n;i++){const t=n==1?.5:(44+(L-88)*i/(n-1))/L,m=Math.max(1,Math.min(p.length-2,Math.round(t*(p.length-1)))),a=p[m],b=p[m+1],l=Math.hypot(b.x-a.x,b.z-a.z)||1;let best=null;for(const s of i%2?[1,-1]:[-1,1]){const x=a.x-(b.z-a.z)/l*15*U()*s,z=a.z+(b.x-a.x)/l*15*U()*s,q=TT().proj(T.c,x,9,z);if(T.hAt(x,z)<3)continue;if(T.disc.some(d=>Math.hypot(d.x-q[0],d.y-q[1]+12*q[2])<d.r+6*q[2]))continue;best={k:'fig3',x,z,w:15*U(),h:15*U()*SPRITES.fig3.r,y:T.hAt(x,z)-1,torch:1};break}if(best)torch.push(best)}}}
 const calm=()=>{try{return typeof PLV=='function'&&PLV()===0||localStorage.getItem('myth_ptc')==='0'}catch(e){return false}};
 const EM={land3:[.44,.93,1.1,140,.7],fig1:[.50,.20,.8,110,.62],mtn4:[.5,.95,.5,130,.55],land2:[.33,.40,0,90,.26],land4:[.55,.55,0,80,.18],fig3:[.5,.80,1,74,.8]};
 const base=p=>{gl.useProgram(p.p);gl.uniform2f(p.u.uR,T.W,T.H);gl.uniform4f(p.u.uC,cam.f,cam.cx,cam.cy,TT().PITCH);if(p.u.uA)gl.uniform2f(p.u.uA,cam.yaw,TT().PITCH+cam.dp);if(p.u.uT)gl.uniform1f(p.u.uT,t0);if(p.u.uF)gl.uniform1f(p.u.uF,fl);if(p.u['uRa[0]'])['a','b','c'].forEach((n,i)=>gl.uniform4fv(p.u['uR'+n+'[0]'],RU[i]));if(p.u.sN){gl.activeTexture(gl.TEXTURE14);gl.bindTexture(gl.TEXTURE_2D,tex.ns);gl.uniform1i(p.u.sN,14)}if(p.u.uWd)gl.uniform3f(p.u.uWd,T.XW,T.ZA,T.ZB);if(p.u.uM)gl.uniform4f(p.u.uM,cam.tx||0,cam.tz||0,cam.dz||0,cam.ty||0);if(p.u.uL)gl.uniform3f(p.u.uL,...SV);if(p.u.uLc){const k=1-.25*S.low;gl.uniform3f(p.u.uLc,1.08*k,(.93-.18*S.low)*k,(.78-.32*S.low)*k)}if(p.u.uAu)gl.uniform1f(p.u.uAu,S.au);if(p.u.sS){gl.activeTexture(gl.TEXTURE13);gl.bindTexture(gl.TEXTURE_2D,tex.sh);gl.uniform1i(p.u.sS,13)}if(p.u.sL){gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,tex.lm);gl.uniform1i(p.u.sL,15)}};
 const bind=(p,n,k)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(gl.TEXTURE_2D,tex[k]);gl.uniform1i(p.u['s'+n],n)};
 const at=(p,n,sz,st,off,div)=>{const l=p.a(n);if(l<0)return;gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,gl.FLOAT,false,st*4,off*4);gl.vertexAttribDivisor(l,div||0)};
 const clean=()=>{for(let i=0;i<8;i++){gl.disableVertexAttribArray(i);gl.vertexAttribDivisor(i,0)}};
 const LT=new Float32Array(120*6),FIRE=[2.5,1.42,.62];let fl=0,lfb=null,hotN=-1;
 // all the lights on the land are added up in one small picture seen from above, which the ground and every piece then read
 function lightMap(nl){const LW=RL()?768:320,LH=RL()?448:256;if(!tex.lm){tex.lm=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex.lm);gl.texStorage2D(gl.TEXTURE_2D,1,f16?gl.RGBA16F:gl.RGBA8,LW,LH);for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);lfb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,lfb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex.lm,0)}
  const p=pr.lit;gl.bindFramebuffer(gl.FRAMEBUFFER,lfb);gl.viewport(0,0,LW,LH);gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(p.p);gl.uniform3f(p.u.uWd,T.XW,T.ZA,T.ZB);clean();gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);gl.bindBuffer(gl.ARRAY_BUFFER,buf.l||(buf.l=gl.createBuffer()));gl.bufferData(gl.ARRAY_BUFFER,LT.subarray(0,nl*6),gl.DYNAMIC_DRAW);at(p,'p',3,6,0,1);at(p,'c',3,6,3,1);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,nl);clean();gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
 // the spot beside a stop where the piece is set down: dry ground, and not in front of another stop
 const seats={};function seat(i){if(seats.T!==T){for(const k in seats)delete seats[k];seats.T=T}if(seats[i])return seats[i];const p=T.P[i],C=[[34,22],[-34,22],[40,8],[-40,8]].map(([x,z],n)=>({x:p.x+x*(RL()?2.0:1),z:p.z+z*(RL()?1.7:1),c:n*3}));
  for(const j of G.web.nodes[i].adj){let r=T.roads[Math.min(i,j)+'-'+Math.max(i,j)];if(!r)continue;if(i>j)r=[...r].reverse();const q=r[Math.min(r.length-1,11)];C.push({x:q.x,z:q.z,c:14})}
  for(const c of C){if(T.hAt(c.x,c.z)<3)c.c+=400;if(c.z<p.z-4)c.c+=60;const q=TT().proj(T.c,c.x,0,c.z),w=34*q[2],h=120*q[2];for(const j of G.web.nodes[i].adj){const s=T.places[j],r=TT().proj(T.c,s.x,s.y+s.h*s.top/CQ()+22,s.z),u=w+20*r[2]-Math.abs(r[0]-q[0]),v=Math.min(r[1]+26*r[2]-q[1]+h,q[1]-r[1]+20*r[2]);if(u>0&&v>0)c.c+=20+Math.min(u,v)*1.5}T.disc.forEach((d,n)=>{const dx=Math.max(0,Math.abs(d.x-q[0])-w),dy=Math.max(0,d.y-q[1],q[1]-h-d.y),o=d.r-Math.hypot(dx,dy);if(o>0)c.c+=o*(n==i?.35:1)});if(q[0]<60||q[0]>T.W-60)c.c+=200}
  return seats[i]=C.sort((a,b)=>a.c-b.c)[0]}
 function draw(){const dpr=Math.min(1.5,devicePixelRatio||1),w=Math.round(T.W*dpr),h=Math.round(T.H*dpr);if(cv.width!=w||cv.height!=h){cv.width=w;cv.height=h}
  const quiet=calm()||reduced();torches();
  // a storm: now and then a bolt behind the mountains, with a double flicker over the land
  if(t0>bolt.n&&!quiet){bolt.t=t0;bolt.n=t0+6.5+Math.random()*9;bolt.x=Math.random()<.5?.06+Math.random()*.2:.66+Math.random()*.2;bolt.s=.75+Math.random()*.4}
  const bt=t0-bolt.t;fl=quiet||bt<0||bt>1.1?0:(bt<.09?bt/.09:bt<.2?1-(bt-.09)*6:bt<.28?.34+(bt-.2)*5:.74*Math.exp(-(bt-.28)*5))*.5;
  // everything that stands, back to front, and every fire among it
  const se=seat(G.pos),tok=walk&&wpos?{...wpos,y:Math.max(1,T.hAt(wpos.x,wpos.z))-1}:{x:se.x,z:se.z,y:Math.max(1,T.hAt(se.x,se.z))-1};
  const all=T.sprites.concat(T.places,torch,men).sort((a,b)=>a.z-b.z);let nl=0;const flick=(s,q)=>.80+.20*Math.sin(t0*8.3*q+s.x)*Math.sin(t0*5.1*q+s.z)+.10*Math.sin(t0*13.7+s.x*3);
  const light=(x,z,r,i,c)=>{if(nl<120){c=c||FIRE;if(T.relief){r*=1.5;i*=.92}LT.set([x,z,r,c[0]*i,c[1]*i,c[2]*i],nl*6);nl++}};const here=tok;light(here.x,here.z-4,132,(T.relief?.40:.72)*(1-.45*Math.min(1,wst.h/70))*flick(T.P[G.pos],.5));
  for(const s of torch)light(s.x,s.z+3,EM.fig3[3]*(walk?.7:1),EM.fig3[4]*flick(s,1));for(const m of men)if(m.k=='men0'||m.k=='men3')light(m.x,m.z,58,.42*flick(m,1.2));for(const s of T.sprites){const e=EM[s.k];if(e)light(s.x,s.z+s.w*.12,e[3],e[4]*flick(s,.8))}
  // each stop's own light: strong where you can go next, lower further off, gone once it is over
  const cu=G.web.nodes[G.pos];for(const s of T.places){const P=s.P,f=P.f,go=cu.adj.includes(s.n)&&!walk;s.go=go&&!s.out;s.br=(s.out?.80:go?1.12:.94)*(hotN==s.n?1.18:1)*(AR!='ody'&&G.web.nodes[s.n].t=='fight'&&!s.out?1.14:1);const bl=f=='eye'&&!quiet?Math.sin(t0*.9+s.x)>.997||Math.sin(t0*.53+s.z)>.9985?.45:1:1;
   s.fk=quiet?1:f=='fire'||f=='forge'?flick(s,.9):f=='eyes'?.75+.25*Math.sin(t0*1.7+s.x):f=='lamp'?.94+.06*Math.sin(t0*3+s.x):.86+.14*Math.sin(t0*1.1+s.x);s.li=s.lv*bl;const k=s.li*s.fk*(go?1.0:AR=='odin'?.64:.50);if(k>.01)light(s.x,s.z+4,P.r*(go?1.2:1),k,P.c.map(v=>v*1.25))}
  lightMap(nl);let p;if(T.relief)relief(w,h);else{gl.viewport(0,0,w,h);gl.disable(gl.BLEND);
  p=pr.sky;base(p);clean();const sw=T.W*1.10,sh=Math.max(sw*760/1500,(T.hy+10)/.80),px=-yaw*900;gl.uniform4f(p.u.uB,-T.W*.05+px,T.hy+8-sh*.885,T.W*1.05+px,T.hy+8+sh*.115);gl.uniform4f(p.u.uQ,bolt.x,.885-(T.hy+30)/sh,.085*(bolt.s||1),(T.hy+30)/sh);bind(p,0,'sky');bind(p,1,'bolt');gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);p=pr.gnd;base(p);clean();if(T.hz==null){let m=1e9;T.hz=T.ZA;for(let z=-345;z>=T.ZA;z-=5){const y=TT().proj(T.c,0,6,z)[1];if(y<m){m=y;T.hz=z}}}if(p.u.uHz)gl.uniform1f(p.u.uHz,T.hz);bind(p,0,'gnd');bind(p,1,'hm');bind(p,2,'water');gl.uniform3f(p.u.uG,T.XW,T.ZA,T.ZB);gl.uniform2f(p.u.uHs,T.HW,T.HH);const wl=T.whirl||{x:0,z:0,r:0};gl.uniform3f(p.u.uW,wl.x,wl.z,wl.r);gl.bindBuffer(gl.ARRAY_BUFFER,buf.g);at(p,'a',3,3,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.gi);gl.drawElements(gl.TRIANGLES,buf.gn,gl.UNSIGNED_SHORT,0)}
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  p=pr.rib;base(p);clean();gl.bindBuffer(gl.ARRAY_BUFFER,buf.r);at(p,'a',3,5,0);at(p,'b',2,5,3);const pos=G.pos;
  for(const k in T.rib){const [a,b]=k.split('-').map(Number),go=(a==pos||b==pos)&&!walk,dn=G.trail&&G.trail[k];if(!go&&!dn)continue;const [o,n,L]=T.rib[k];gl.uniform4f(p.u.uS,dn?2:1,L,a==pos?1:-1,go?(hot==k?1:dn?.10:.02):0);gl.drawArrays(gl.TRIANGLE_STRIP,o,n)}
  let n=0;const I=T.inst,MX=I.length/17,add=(x,y,z,w,h,b,ty,fl,ph,al,c,q)=>{if(n<MX){I.set([x,y,z,w,h,b[0],b[1],b[2],b[3],ty,fl,ph,al,c?c[0]:0,c?c[1]:0,c?c[2]:0,c?q||1:q||0],n*17);n++}},FX=i=>[i*.125+.002,0,i*.125+.123,1],up=(s,v)=>s.y+s.h*v/CQ();
  // the moving light of a stop: flames, mist, ghosts, beams
  const glowOf=s=>{const P=s.P,f=P.f,c=P.c,w=s.w,k=s.li*(s.go?1:.62),at=q=>[s.x+(q[0]-.5)*w,s.y+(1-q[1])*w/CQ()*1.0-w*.055/CQ()],tt=quiet?0:t0;
   P.p.forEach((q,i)=>{const [x,y]=at(q),g=q[2]*w*(f=='eyes'?2.2:2.9);add(x,y,s.z,g*s.fk,g*s.fk,FX(1),49,0,0,k*(f=='eyes'||f=='eye'?.60:.30)*s.fk,c);
    if(f=='fire'||f=='sun'&&i){const fw=q[2]*w*.60;for(let j=0;j<2;j++){const a=Math.sin(tt*(9+j*4)+s.x+i*3+j*2);add(x+a*fw*.10+(j-.5)*fw*.3,y,s.z,fw*(.85+.12*a)*(j?.7:1),fw*(1.5+.35*Math.sin(tt*(11+j*3)+s.z+i))*(j?.8:1),FX(4),49,a>0?1:0,0,.75*k)}}
    if(!quiet&&(f=='fire'||f=='forge'||f=='sun'))for(let j=0;j<4;j++){const a=(tt*(f=='sun'?.16:.34)+j/4+i*.17+Math.abs(s.x)*.013)%1,r=w*.5;add(x+Math.sin(a*7+j*2.1+s.x)*r*.2+(f=='sun'?(j-1.5)*w*.12:a*r*.3),y+a*r*1.3-(f=='sun'?w*.25:0),s.z,2.6,2.6,FX(5),49,0,0,Math.sin(a*3.14)*k,c)}});
   const [x,y]=at(P.p[0]);if(quiet)return;
   if(f=='mist'){for(let j=0;j<7;j++){const a=(tt*.085+j/7)%1,g=w*(.16+a*.36);add(x+Math.sin(a*5+j*2.4+s.x)*w*.10+a*w*.10,y+a*w*.75,s.z,g,g,FX(0),39,j&1,0,Math.sin(a*3.14)*.42*k,c)}
    if(P.low)for(let j=0;j<6;j++){const a=(tt*.05+j/6)%1,d=j%2?1:-1,g=w*(.30+a*.25);add(s.x+d*a*w*.72,s.y+w*(.16-.05*a),s.z+6,g*1.5,g*.7,FX(0),39,j&1,0,Math.sin(a*3.14)*.40*k,c)}}
   if(P.smoke)for(let j=0;j<5;j++){const a=(tt*.07+j/5+Math.abs(s.x)*.01)%1,[sx,sy]=P.smoke;add(s.x+(sx-.5)*w+a*w*.30+Math.sin(tt*.6+j)*w*.03,s.y+(1-sy)*w/CQ()+a*w*.55,s.z,w*(.10+a*.28),w*(.10+a*.28),FX(0),39,j&1,0,Math.sin(a*3.14)*.45*s.li)}
   if(P.drip)for(let j=0;j<3;j++){const a=(tt*.55+j/3+Math.abs(s.x)*.01)%1,[dx,y0,y1]=P.drip;add(s.x+(dx-.5)*w,s.y+(1-(y0+(y1-y0)*a*a))*w/CQ(),s.z+1,3.4,4.6,FX(5),49,0,0,(1-a*.6)*k,c)}
   if(f=='ghost')for(let j=0;j<6;j++){const a=(tt*.11+j/6)%1,g=w*(.10+.08*Math.sin(a*3.14)),o=((j*5)%6/5-.5)*w*.42;add(x+o*(1-a*.4)+Math.sin(tt*1.1+j*2)*w*.04,y-w*.12+a*w*.80,s.z,g,g*2.7,FX(0),49,j&1,0,Math.sin(a*3.14)*1.5*k,c)}
   if(f=='deep')for(let j=0;j<3;j++){const a=(tt*.16+j/3)%1;add(x,y+w*.02,s.z,w*(.95-a*.75),w*(.46-a*.36),FX(1),49,0,0,Math.sin(a*3.14)*.42*k,c)}
   if(f=='sun'){const h=w*(1.0+.06*Math.sin(tt*.8));add(x,y,s.z,h,h,FX(1),49,0,0,.17*k,c)}
   if(f=='beam'){const a=tt*.7+s.x,u=Math.cos(a),l=w*(.35+1.1*Math.abs(u));add(x+u*l*.46,y,s.z,l,w*.13*(1.3-.5*Math.abs(u)),FX(1),49,0,0,(.35+.5*Math.abs(u))*k,c);add(x-u*l*.46,y,s.z,l,w*.13*(1.3-.5*Math.abs(u)),FX(1),49,0,0,(.35+.5*Math.abs(u))*k,c)}
   if(s.elt){const g=[1,.74,.24];add(s.x,s.y+w*1.05,s.z-1,w*.70,w*2.6,FX(1),49,0,0,(.62+.06*Math.sin(tt*1.3))*s.li,g);for(let j=0;j<9;j++){const a=(tt*.10+j/9)%1,d=j*2.4+tt*.35;add(s.x+Math.cos(d)*w*.46,s.y+a*w*1.5,s.z+Math.sin(d)*5,5,5,FX(5),49,0,0,Math.sin(a*3.14)*s.li,g)}}};
  const SO=[];for(let s of all){const q=SPRITES[s.k];if(s.place&&T.relief){const m=Math.max(0,s.pop)*(1+.11*s.hv);if(m<.02)continue;s={...s,w:s.w*m,h:s.h*m,li:s.li*Math.min(1,s.pop),y:s.y-s.w*.05+s.hv*4}}let ty=0,ph=s.x*.05+s.z*.03,fx=s.flip?1:0;if(s.place){const L=SPRITES['pl_'+s.k],K=SPRITES['pd_'+s.k];if(s.li<1){if(T.relief&&L.z)SO.push(n);add(s.x,s.y,s.z,s.w,s.h,K.b,8,0,0,1,0,s.br)}if(s.li>0){{if(T.relief)add(s.x+s.w*.05,s.y+s.w*(L.z?.05:.15),s.z-2,s.w*(L.z?1.0:1.12),s.w*(L.z?.34:.34),FX(1),39,0,0,L.z?.60:.72,[0,0,0],1);const rk=AR=='ody'?'pl_'+s.k:'pl_'+AR+'_'+s.k;if(T.relief&&L.z)SO.push(n);add(s.x,s.y,s.z,s.w,s.h,L.b,7+rig(rk),0,0,s.li,s.P.c,s.br*(s.P.b||1))}glowOf(T.relief&&L.z?{...s,y:s.y-s.w*(M3O.SINK-.055)/CQ()}:s)}continue}if(s.man){add(s.x,s.y,s.z,s.w,s.h,q.b,SH.indexOf(q.t)+80+rig(s.k),fx,s.v>20?5.2:3.2,1);continue}
   if(s.k=='sea2'){const c=(t0*.045+s.ph)%1;s.x=s.x0+Math.sin(Math.floor(t0*.045+s.ph)*2.4)*s.run;ty=50;const g=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};ph=reduced()?0:1.02-g(.04,.14,c)*1.02+g(.70,.82,c)*1.02+.03*Math.sin(t0*1.1)+.03;fx=0}
   else if(s.bob){s.x=s.x0+Math.sin(t0*.14+s.ph)*Math.min(s.run,14);ty=20}
   else if(s.sway)ty=10;else if(s.k=='mtn2')ty=60;else if(s.giant)ty=70;
   if(s.giant)s.x=(s.x1??=s.x)+Math.sin(t0*.16)*(T.relief?0:16);add(s.x,s.y,s.z,s.w,s.h,q.b,SH.indexOf(q.t)+ty+(AR!='ody'&&RIG[AR+'_'+s.k]?rig(AR+'_'+s.k):RIG[s.k]?rig(s.k):0),fx,ph,1)}
  // fire, smoke and embers
  for(const s of all){const e=EM[s.k],sg=s.flip?-1:1;if(s.giant){const x=s.x+sg*(.06)*s.w+Math.sin(t0*.55+s.x*.021+s.z*.013)*s.w*-.0,b=Math.sin(t0*.37)>-.93?1:.1;add(x,up(s,.79),s.z,26,26,FX(1),49,0,0,(.5+.2*Math.sin(t0*.9))*b);continue}if(!e)continue;const f=flick(s,1),x=s.x+sg*(e[0]-.5)*s.w,t=s.torch,g=t?34:e[2]?s.w*.75:s.w*.5;
   add(x,up(s,e[1]),s.z,g*f,g*f,FX(1),49,0,0,(t?.8:e[2]?.75:.28)*f);if(!e[2])continue;
   const fw=t?9:s.k=='land3'?s.w*.24:s.k=='fig1'?s.w*.12:0;if(fw)for(let i=0;i<2;i++){const j=Math.sin(t0*(9+i*4)+s.x+i*2);add(x+(T.relief&&t?8.5:0)+j*fw*.10+(i-.5)*fw*(T.relief&&t?.12:.3),up(s,e[1])-fw*(T.relief&&t?-.42:.3),s.z+(T.relief&&t?9:0),fw*(.85+.12*j)*(i?.7:1),fw*(1.5+.35*Math.sin(t0*(11+i*3)+s.z))*(i?.8:1),FX(4),49,j>0?1:0,0,.85)}
   if(!quiet&&!(AR!='ody'&&s.k=='mtn4'))for(let i=0;i<(t?3:7);i++){const a=(t0*(t?.45:.26)+i/(t?3:7)+Math.abs(s.x)*.013)%1,r=t?30:s.w*.8;add(x+Math.sin(a*7+i*2.1+s.x)*r*.13+a*r*.42,up(s,e[1])+a*r*1.5,s.z,2.6,2.6,FX(5),49,0,0,(1-a)*.95)}
   if(!t&&!(AR!='ody'&&s.k=='mtn4'))for(let i=0;i<8;i++){const a=(t0*.06+i/8)%1,big=s.k=='mtn4'?1:.62;add(x+s.w*big*(.03+a*.75),up(s,e[1])+a*s.w*big*1.15,s.z,s.w*big*(.24+a*.62),s.w*big*(.24+a*.62),FX(0),39,i&1,0,Math.sin(Math.min(1,a*1.25)*3.14)*.62)}}
  for(const s of T.places)if(s.out&&s.lv>0&&!quiet)for(let i=0;i<7;i++){const a=((1-s.lv)*1.3+i/7)%1;add(s.x+(s.P.p[0][0]-.5)*s.w+Math.sin(i*2.4+a*4)*s.w*.12,s.y+(1-s.P.p[0][1])*s.w*1.4+a*s.w*.7,s.z,s.w*(.18+a*.4),s.w*(.18+a*.4),FX(0),39,i&1,0,Math.sin(s.lv*3.14)*.7)}
  // eyes in the caves, smoke from the hearths, spray on the rocks, foam behind the ships
  for(const s of T.sprites){if(s.k=='hill4'){const c=(t0*.13+Math.abs(s.x)*.017)%1,o=Math.min(1,Math.max(0,Math.sin(c*6.28)*3))*(Math.sin(t0*2.1+s.x)>-.96?1:0);for(const q of [-.045,.045])add(s.x+(q+Math.sin(t0*.5)*.03)*s.w,up(s,.50),s.z,s.w*.085,s.w*.085,FX(5),49,0,0,o)}
   if(s.k=='land2'||s.k=='land4')for(let i=0;i<5;i++){const a=(t0*.07+i/5)%1;add(s.x+s.w*(.10+a*.5),up(s,.72)+a*s.w*.7,s.z,s.w*(.12+a*.34),s.w*(.12+a*.34),FX(0),39,i&1,0,Math.sin(a*3.14)*.5)}
   if(s.k=='sea0'||s.k=='sea1'){const cd=.8,d=(s.k=='sea1'?-1:1)*(s.flip?-1:1);for(let i=0;i<6;i++){const a=(t0*.35+i/6)%1;add(s.x-d*s.w*(.38+a*.5*Math.abs(cd)),1,s.z+3+i%2*4,s.w*(.14+a*.16),s.w*(.06+a*.05),FX(6),39,i&1,0,(1-a)*.75*Math.min(1,.3+Math.abs(cd)*2))}for(const q of [-.36,.42])add(s.x+q*s.w,3+3*Math.sin(t0*1.2+s.ph+q*4),s.z+2,s.w*.20,s.w*.11,FX(6),39,0,0,.35+.35*Math.sin(t0*1.2+s.ph+q*4))}}
  if(!reduced())for(const s of T.surf){const c=(t0*.17+s.p)%1;if(c>.42)continue;const a=c/.42;for(let i=0;i<4;i++){const q=i/3-.5,u=Math.max(0,a-i*.05),y=Math.sin(Math.min(1,u*1.25)*3.14);add(s.x+q*s.w*(.5+u*1.1),y*s.w*(.75-Math.abs(q)*.5),s.z,s.w*(.45+u*.55),s.w*(.40+u*.5),FX(6),39,i&1,0,Math.sin(Math.min(1,u*1.1)*3.14)*.85)}}
  // birds over the dead: they wheel, bank into the turn, and beat in bursts
  for(const f of fly){const a=f.a+t0*f.s,ra=f.big,k=ra?'men4':'men5',w=ra?30:17,vx=-Math.sin(a)*f.s;add(f.x+Math.cos(a)*f.r*1.6,f.h+12*Math.sin(t0*.6+f.p),f.z+Math.sin(a)*f.r*.8,w,w*SPRITES[k].r,SPRITES[k].b,6+90+rig(k),vx<0?1:0,Math.cos(a)*.28+.08*Math.sin(t0+f.p),1)}
  // old hammered bronze arrows hang over every stop you can go to from here
  if(!walk)for(const s of T.places){if(!s.can)continue;const on=hotN==s.n,dn=s.out&&s.k!='greataltar',w=(on?64:dn?42:54)*Math.min(1,Math.max(.01,s.pop)),b=quiet?0:Math.abs(Math.sin(t0*2.1+s.n*.9)),y0=s.y+s.h*s.top/CQ()+w*.55+(quiet?4:3+9*b)+(AR!='ody'&&(s.P.f=='fire'||s.P.f=='forge')?w*.30:0),q=TT().proj(cam,s.x,y0,s.z),lo=(T.hb+w*.62*q[2]-q[1])/q[2]*1.35,y=lo>0&&Math.abs(q[0]-T.W/2)<T.tw?y0-lo:y0;
   add(s.x,y,s.z,w*1.15,w*1.25,FX(1),39,0,0,dn?.35:.6,[0,0,0]);add(s.x,y,s.z,w*1.5,w*1.5,FX(1),49,0,0,dn?.06:on?.30:.15,[.9,.6,.3]);add(s.x,y,s.z,w,w,SPRITES.tok_arrow.b,97,0,0,1,0,dn?.9:on?1.7:1.4)}
  // the piece goes on last of all, so nothing on the land can ever cut through it
  {const K='tok_'+(({odin:1,wukong:1,thoth:1})[typeof CH!='undefined'?CH:'']?CH:'ody'),bx={tok_ody:0,tok_odin:0,tok_wukong:.02,tok_thoth:.023}[K],s=tok,up=walk?wst.h:0,u=Math.min(1,up/70),w=112*(AR=='ody'?1:1.16)*(1+.10*u),y=s.y+up+w*.5/CQ();
   add(s.x+7+u*10,s.y+1,s.z,w*(.62-.14*u),w*(.22-.05*u),FX(1),39,0,0,.95-.40*u,[0,0,0],1);add(s.x,s.y+2,s.z,w*.86,w*.36,FX(1),49,0,0,(.20+.04*Math.sin(t0*1.6))*(1-.5*u),[1,.68,.24]);add(s.x,y,s.z,w*.95,w*1.25,FX(1),49,0,0,.05+.05*u,[1,.72,.30]);
   if(walk&&wst.d>0&&!quiet)for(let i=0;i<9;i++){const a=wst.d,q=i/8*2-1,g=w*(.10+a*.22);add(s.x+q*w*(.22+a*.42),s.y+4+a*9*(1-q*q),s.z,g,g*.7,FX(0),39,i&1,0,(1-a)*.75,[.62,.50,.34])}
   add(s.x-bx*w,y,s.z,w,w,SPRITES[K].b,97,0,walk?wst.t:0,1,0,T.relief?1.21:1.18)}
  p=pr.spr;base(p);clean();[...SH,'fx'].forEach((k,i)=>bind(p,i,k));gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);gl.bindBuffer(gl.ARRAY_BUFFER,buf.i);gl.bufferData(gl.ARRAY_BUFFER,I.subarray(0,n*17),gl.DYNAMIC_DRAW);{const atr=(p,o)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf.i);at(p,'p',3,17,o*17,1);at(p,'s',2,17,o*17+3,1);at(p,'b',4,17,o*17+5,1);at(p,'m',4,17,o*17+9,1);at(p,'e',4,17,o*17+13,1)};
   if(!SO.length){atr(p,0);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n)}else{const ps=pr.sol;base(ps);[...SH,'fx'].forEach((k,i)=>bind(ps,i,k));gl.activeTexture(gl.TEXTURE12);gl.bindTexture(gl.TEXTURE_2D,tex.pz);gl.uniform1i(ps.u.sZ,12);let o=0;
    for(const k of [...SO,n]){if(k>o){gl.useProgram(p.p);clean();gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);atr(p,o);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,k-o)}
     if(k<n){gl.useProgram(ps.p);clean();gl.bindBuffer(gl.ARRAY_BUFFER,buf.s);at(ps,'a',2,2,0);atr(ps,k);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,buf.si);gl.depthMask(true);gl.drawElementsInstanced(gl.TRIANGLES,buf.sn,gl.UNSIGNED_SHORT,0,1);gl.depthMask(false)}o=k+1}}clean()}
  if(T.relief){gl.disable(gl.DEPTH_TEST);gl.depthMask(true);corners()}
  p=pr.ovl;base(p);gl.uniform1f(p.u.uP,quiet?0:1);gl.bindBuffer(gl.ARRAY_BUFFER,buf.q);at(p,'a',2,2,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);clean()}

 // ---- the game's buttons stand on the land
 const spot=(x,z)=>TT().proj(cam,x,Math.max(0,T.hAt(x,z)),z);
 function pin(){const key=[cam.yaw,cam.dp,cam.tx||0,cam.tz||0,cam.dz||0,cam.ty||0].map(v=>v.toFixed(4)).join()+T.W;if(key==drawn)return;drawn=key;nodes.forEach(({b,s},i)=>{const p=T.P[i],q=spot(p.x,p.z);b.style.setProperty('--m3p',((q[0])/s-27).toFixed(2)+'px '+((q[1]+3*q[2])/s-54).toFixed(2)+'px')})}
 function tick(now){raf=0;if(dead||!cv.isConnected||!G||G.phase!='map'){return}const dt=Math.min(.05,(now-last)/1000||0);last=now;const still=reduced();if(!still)t0+=dt;
  if(walk)walk(now);for(const s of T.places)s.lv=s.out?Math.max(0,s.lv-dt/2.2):Math.min(1,s.lv+dt/1.2);if(!still)stepMen(dt);if(T.relief)cam=eye();pin();draw();if(!still||walk)raf=requestAnimationFrame(tick)}
 const go=()=>{if(!raf&&!dead)raf=requestAnimationFrame(n=>{last=n;tick(n)})};
 const want=()=>!dead&&G&&G.web&&G.phase=='map'&&innerWidth>=760&&!document.documentElement.classList.contains('ph')&&!!RKEY()&&!/[?&]oldmap/.test(location.search);
 // the words on the scroll are lettered by hand; an act's name goes above them in plain type
 function title(hd){const t=hd&&hd.querySelector('.ovt');if(!t)return;{const o=t.querySelector('.m3ttl');if(o){if(o.src.includes(AR=='ody'?'chart.webp':'chart_'+AR))return;t.textContent=(t.querySelector('.m3act')?t.querySelector('.m3act').textContent+' · ':'')+'Chart your course'}}const m=/^(?:(Act [IV]+) · )?Chart your course$/.exec(t.textContent.trim());if(!m)return;t.innerHTML=(m[1]?'<span class="m3act">'+m[1]+'</span>':'')+'<img class="m3ttl" src="art/game/map3d/ui/chart'+(AR=='ody'?'':'_'+AR)+'.webp" alt="Chart your course" draggable="false">'}
 // a different realm's map: drop this one's canvas and textures and fetch the other land
 function swap(rk){try{if(raf)cancelAnimationFrame(raf);raf=0;if(cv)cv.remove()}catch(e){}still0();if(introd)introd.kill();introd=null;rf=null;sfb=null;cv=null;gl=null;tex={};buf={};pr=null;art=null;state=0;webRef=null;T=null;nodes=[];for(const k in TOP)delete TOP[k];AR=rk;DIR='art/game/map3d/'+rk+'/';SPRITES=SPRA[rk];PL=PLA[rk];ICP=ICPA[rk];WET=WETA[rk];FK=FKA[rk];rigs(rk)}
 function pre(rk){if(!SPRA[rk]||!PLA[rk])return;if(rk!==AR)swap(rk);load()}
 function show(){const R=document.documentElement;if(!want()){R.classList.remove('m3on');return}{const rk=RKEY();if(rk!==AR)swap(rk)}
  if(state!=2){load(()=>{if(want())try{render()}catch(e){}});return}
  try{if(!cv&&!init())return;const t=document.querySelector('#app>.mapscr .tmap');if(!t)return;if(RL()){R.classList.add('m3on');R.dataset.m3r=AR}const W=innerWidth,H=innerHeight,hd=document.querySelector('.mapscr .mhd'),hb=(title(hd),hd?hd.getBoundingClientRect().bottom:100),s0=Math.max(.72,Math.min(1.5,Math.min(W/1400,H/820))),top=Math.round(Math.max(hb+122*s0,H*.185+64*s0)+16*s0);
   const fresh=webRef!==G.web;if(fresh||Math.abs(T.W/T.H-W/H)>.02||Math.abs(T.W-W)>T.W*.15){const q=performance.now();setup(G.web,W,H,top);M3V.ms=Math.round(performance.now()-q)}else if(T.W!=W||T.H!=H||Math.abs(T.T-top)>12){T.T=top;T.c=TT().fit(T.N,W,H,top,T.kx).c;T.W=W;T.H=H;T.hy=1e9;T.hz=null;for(let z=-345;z>=T.ZA;z-=5)T.hy=Math.min(T.hy,TT().proj(T.c,0,6,z)[1])}
   T.places.forEach((s,i)=>{const n=G.web.nodes[i];s.out=isOut(n);s.k=placeOf(n);s.P=PL[s.k];s.top=TOP[s.k];if(s.k=='greataltar')s.w=s.h=AR=='ody'?128:100;if(reduced())s.lv=s.out?0:1});hotN=-1;T.hb=hb+26;T.tw=(hd?hd.offsetWidth/2:300)+70;cam=eye();if(T.relief){ambient();if(fresh&&!Object.keys(G.trail||{}).length&&!reduced())intro();cam=eye();frames()}R.classList.add('m3on');R.dataset.m3r=AR;let Z=1;for(let e=t;e&&e.nodeType==1;e=e.parentElement){const z=parseFloat(getComputedStyle(e).zoom);if(z>0)Z*=z}
   cv.style.width=W/Z+'px';cv.style.height=H/Z+'px';t.insertBefore(cv,t.firstChild);nodes=[...t.querySelectorAll(':scope>.wn')].map((b,i)=>{const p=T.P[i],q=TT().proj(T.c,p.x,9,p.z),s=q[2]*.95;b.style.setProperty('--m3z',(s/Z).toFixed(4));b.style.zIndex=b.classList.contains('cur')?60:10+Math.round((p.z+400)/20);
    const k=Math.min(i,G.pos)+'-'+Math.max(i,G.pos);const hv=v=>{const g=GS();if(T.relief&&g)g.to(T.places[i],{hv:v,duration:v?.55:.35,ease:v?'back.out(2.4)':'power2.out',overwrite:'auto'})};b.onmouseenter=()=>{if(T.roads[k])hot=k;hotN=i;hv(1)};b.onmouseleave=()=>{if(hot==k)hot='';if(hotN==i)hotN=-1;hv(0)};T.places[i].can=!!b.dataset.b&&(i==G.pos||G.web.nodes[G.pos].adj.includes(i));return {b,s}});
   hot='';drawn='';pin();draw();go()}catch(e){console.error(e);dead=true;R.classList.remove('m3on');try{cv&&cv.remove();render()}catch(x){}}}
 // the piece is moved like a chess piece: picked up, carried straight across, set down
 function travel(id,done){const wr=document.querySelector('.wn.cur .ptokw'),me=nodes[G.pos];if(!T||!wr||!me||!T.P[id]||reduced()||!cv.isConnected||!document.documentElement.classList.contains('m3on'))return false;
  const a=seat(G.pos),b=seat(id),L=Math.hypot(b.x-a.x,b.z-a.z),UP=230,GO=Math.max(380,Math.min(760,260+L*1.5)),DN=210,REST=260,D=UP+GO+DN+REST,s0=performance.now(),ss=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};let over=false;{const g=GS();if(T.relief&&g){if(introd){introd.progress(1);introd=null}const x=(a.x+b.x*2)/3,z=(a.z+b.z*2)/3;g.timeline().to(S,{tx:x*.38,tz:z*.30+20,dz:-170,dp:-.045,yaw:-Math.sign(b.x-a.x||1)*.05,duration:D*.00062,ease:'power2.inOut',overwrite:'auto'}).to(S,{tx:0,tz:0,dz:0,dp:0,yaw:0,duration:1.5,ease:'power2.inOut'},'+=.25')}}wr.closest('.wn').classList.add('ptmov');document.documentElement.classList.add('m3walk');
  const end=()=>{if(over)return;over=true;walk=null;wst={h:0,t:0,d:0};document.documentElement.classList.remove('m3walk');wr.className='';done()};
  walk=now=>{const t=now-s0,e=ss((t-UP*.75)/(GO+UP*.25+DN*.25)),dw=Math.max(0,Math.min(1,(t-UP-GO)/DN)),H0=66+Math.min(26,L*.07),ld=t-UP-GO-DN,v=e*(1-e)*4;wpos={x:a.x+(b.x-a.x)*e,z:a.z+(b.z-a.z)*e};
   wst={h:ld>0?3.2*Math.max(0,Math.sin(Math.min(1,ld/110)*3.14)):H0*ss(t/UP)*(1-dw*dw)+10*v*(1-dw),t:-Math.sign(b.x-a.x||1)*v*.13*Math.min(1,Math.abs(b.x-a.x)/60)+(ld<=0?Math.sin(t/UP*3.14)*.04*(t<UP):0),d:ld>0?Math.min(1,ld/REST):0};
   const q=spot(wpos.x,wpos.z),o=spot(a.x,a.z);wr.style.translate=((q[0]-o[0])/me.s).toFixed(2)+'px '+((q[1]-o[1])/me.s).toFixed(2)+'px';if(t>=D)end()};setTimeout(end,D+900);go();return true}
 return {show,load,pre,travel,get T(){return T},get cam(){return cam},get state(){return {state,dead}},S,get busy(){return !!walk},step(t){t0=t;cam&&draw()}}})();
