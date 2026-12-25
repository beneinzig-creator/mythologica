/* The foes really move. Each has 16 painted drawings of one action (act_<foe>.webp, four by four; the quiet places have 8, four by two) and a map of where every dab of paint goes from one drawing to
   the next and back (way_<foe>.webp). The mesh a foe is painted on carries the paint along those paths, so there is no fading of one picture into another.
   And one sun: everything that stands throws its own outline on the land, into the same shade map the ground, the foes and the trees are lit through. */
const M3A=(()=>{
 const HEAD=`uniform sampler2D s7,sW;uniform vec4 uK,uN;vec2 wy(vec2 a,vec2 o){vec2 q=texture(sW,(o+clamp(a,vec2(.02),vec2(.98)))/vec2(4.,uK.w*2.)).rg*2.-1.;q*=step(.012,abs(q));return sign(q)*q*q*.4;}`;
 const R=(s,x,y)=>{if(!s.includes(x))throw Error('act: '+x.slice(0,60));return s.replace(x,y)};
 // a solid foe (reliefgl.js) that takes its shape from the drawing of the moment instead of a fixed depth map
 function sol(p){let [a,b]=p;
  a=R(a,'uniform sampler2D sZ;void main(){',HEAD+'out vec2 v2;void main(){');a=R(a,'z=textureLod(sZ,vec2(v.x,v.y*.5+dead*.5),0.).r-.549','z=(textureLod(s7,v,4.5).a-.6)*.15');
  a=R(a,/if\(dead<\.5\)sw=[^;]*;/.exec(a)[0],'vec2 fl=wy(a,uN.xy);v2=uN.zw+clamp(a+fl,.004,.996)*vec2(.25,1./uK.w);sw=fl.x*uK.x*s.x+sin(uT*1.1+p.x*.05)*cy*cy*s.x*.004;');
  a=R(a,`cy*s.y-s.x*${M3O.SINK}`,'(cy-fl.y*uK.x)*s.y-s.x*uK.y');
  b=R(b,'uniform sampler2D sZ;float Zz(vec2 u,float l){return textureLod(sZ,vec2(u.x,u.y*.5+step(7.5,w.z)*.5),l).r;}','in vec2 v2;uniform vec4 uK;float Zz(vec2 u,float l){return .549+(textureLod(s7,u,max(l+1.5,2.5)).a-.8)*.12;}');
  b=R(b,'else if(w.z<7.5)c=textureGrad(s7,v,dx,dy);','else if(w.z<7.5){c=textureGrad(s7,v,dx,dy);if(uK.z>0.)c=mix(c,textureGrad(s7,v2,dx,dy),uK.z);}');
  b=R(b,'*mix(.42,1.,smoothstep(.16,.40,','*mix(.74,1.,smoothstep(.10,.30,');b=R(b,'smoothstep(.34,.66,mx)','smoothstep(.55,.88,mx)');
  return [a,b]}
 // the outline of a thing laid on the ground away from the sun, softer the further it reaches
 const CS=[M3O.COM+HEAD+`in vec2 a;in vec3 p;in vec2 s;in vec4 b;in vec4 m;in vec4 e;out vec3 v;flat out vec3 k;void main(){float cy=1.-a.y;vec2 f=uK.w>.5?wy(a,uN.xy)*uK.x:vec2(0.);float t=max(cy-f.y-e.x,-.06)*s.y+p.y;vec2 d=-normalize(uL.xz)*length(uL.xz)/uL.y*1.30,g=p.xz+vec2((a.x-.5+f.x)*s.x,0.)+d*t;
  v=vec3(mix(b.x,b.z,m.y>.5?1.-a.x:a.x),mix(b.y,b.w,a.y),cy);k=vec3(m.x,m.w,m.z);vec2 u=luv(g);gl_Position=vec4(u*2.-1.,0.,1.);}`,
  M3O.COM+`out vec4 o;in vec3 v;flat in vec3 k;uniform sampler2D s0,s1,s2,s3,s4,s5,s6,s7,s8;void main(){float l=2.2+v.z*2.4,a;if(k.x<.5)a=textureLod(s0,v.xy,l).a;else if(k.x<1.5)a=textureLod(s1,v.xy,l).a;else if(k.x<2.5)a=textureLod(s2,v.xy,l).a;else if(k.x<3.5)a=textureLod(s3,v.xy,l).a;else if(k.x<4.5)a=textureLod(s4,v.xy,l).a;else if(k.x<5.5)a=textureLod(s5,v.xy,l).a;else if(k.x<6.5)a=textureLod(s6,v.xy,l).a;else if(k.x<7.5)a=textureLod(s7,v.xy,l).a;else a=textureLod(s8,v.xy,l).a;
  a=smoothstep(.12,.75,a)*smoothstep(k.z-.10,k.z+.04,v.z)*k.y*(1.-.30*v.z);o=vec4(1.-a,1.-a,1.-a,1.);}`];
 const CP=[M3O.COM+`in vec2 a;out vec2 v;void main(){v=a;gl_Position=vec4(a*2.-1.,0.,1.);}`,M3O.COM+`out vec4 o;in vec2 v;uniform sampler2D s0;void main(){o=vec4(texture(s0,v).r,1.,0.,1.);}`];
 // how long each drawing stays: quick where much moves, slow where little does; then a breath at rest before the next round
 const SLOW=1.4;/* the pace of everything that moves: higher is slower */
 const time=A=>{if(A.d)return A;A.n=A.m.length;A.d=A.n==8?A.m.map(()=>.17*SLOW):A.m.map(m=>(.30-.215*Math.min(1,m/.15))*SLOW);A.L=A.d.reduce((a,b)=>a+b,0);return A};
 const pose=(A,t,sd)=>{time(A);if(A.n==8){/* fire, cloth and water never pause */const q=(t*(.90+.2*(Math.abs(sd*.37)%1))+Math.abs(sd)*3.7)/(.17*SLOW);return [Math.floor(q)%8,q%1]}const r=1.3+(Math.abs(Math.sin(sd*12.9898)*43758.5453)%1)*1.9,T=A.L+r;let q=((t*(.94+.12*(Math.abs(sd*.37)%1))+Math.abs(sd)*3.7)%T+T)%T;if(q>A.L){const n=Math.max(1,Math.round(r/2.1));return [0,.30*(.5-.5*Math.cos((q-A.L)/r*n*6.2832))]}let k=0;while(k<A.n-1&&q>A.d[k]){q-=A.d[k];k++}return [k,Math.min(.9999,q/A.d[k])]};
 // which drawing carries the mesh, how far along its path, and how much of its neighbour shows: a short change of hands in the middle
 const put=(k,t,n)=>{const j=(k+1)%n,R=n/4,B=t>=.5,c=B?j:k,o=B?k:j,w=.5*Math.max(0,1-Math.abs(t-.5)/.16);return {c,o,B,K:B?1-t:t,w,R,box:[c%4*.25,(c>>2)/R,c%4*.25+.25,((c>>2)+1)/R],N:[c%4,(c>>2)+(B?R:0),o%4*.25,(o>>2)/R]}};
 return {sol,CS,CP,pose,put}})();
