/* Odin's land in true relief: a real mesh with terraces, cliffs, fjords and a snow range behind, seen from low down so near things are large and far
   things small. Same interface as M3T. Units: x right, z toward the viewer, y up. Whatever stands in front of a stop or a road is cut down to the line of sight. */
const M3R=(()=>{
 const opt={},PITCH=.45,SP=Math.sin(PITCH),CP=Math.cos(PITCH),D=1060,KZ=1.62,Z0=560,BEND=.00105,cs=5;
 const mul=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const noise=R=>{const g=new Float32Array(4096);for(let i=0;i<4096;i++)g[i]=R();const at=(x,y)=>g[(x&63)+(y&63)*64],sm=t=>t*t*t*(t*(t*6-15)+10);
  return (x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v}};
 const ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
 const bend=z=>{const q=Math.max(0,-z-Z0);return BEND*q*q};
 // c={f,cx,cy, yaw,dp: turn and tilt, tx,tz,ty: where it looks, dz: how much further off it stands}
 const proj=(c,x,y,z)=>{y-=bend(z)+(c.ty||0);x-=c.tx||0;z-=c.tz||0;const a=c.yaw||0,p=PITCH+(c.dp||0),sp=Math.sin(p),cp=Math.cos(p),ca=Math.cos(a),sa=Math.sin(a),x1=x*ca-z*sa,z1=x*sa+z*ca,d=Math.max(40,D+(c.dz||0)-z1*cp-y*sp),k=c.f/d;return [c.cx+x1*k,c.cy-(y*cp-z1*sp)*k,k,d]};
 // how high every stop stands: the land climbs away from you, no two neighbours quite level, and never so steep that a road could not go
 function lift(N){if(N.e)return N.e;let h=7;N.forEach(n=>h=(Math.imul(h,31)+Math.round(n.x*7+n.y*13))|0);const R=mul(h^0x51ed),e=N.map(n=>{const t=1-(n.y-56)/616;return 26+150*Math.pow(Math.max(0,t),1.15)+(R()-.5)*92}),at=i=>{const z=(N[i].y-360)*KZ,d=D-z*CP-e[i]*SP;return [(N[i].x-500)*1.45,-(e[i]*CP-z*SP)/d*1040]};
  for(let it=0;it<130;it++)for(let i=0;i<N.length;i++)for(let j=i+1;j<N.length;j++){const a=at(i),b=at(j),dx=Math.abs(a[0]-b[0]),dy=a[1]-b[1];const nr=Math.max(0,Math.min(1,(N[i].y-56)/616)),RX=118+80*nr,RY=100+66*nr;if(dx<RX&&Math.abs(dy)<RY){const s=(dy>0?-1:1)*1.5,u=(a[0]<b[0]?-1:1)*.7;e[i]+=s;e[j]-=s;N[i].x=Math.max(50,Math.min(950,N[i].x+u));N[j].x=Math.max(50,Math.min(950,N[j].x-u));N[i].y=Math.max(56,Math.min(672,N[i].y-s*.45));N[j].y=Math.max(56,Math.min(672,N[j].y+s*.45))}
    const L=Math.hypot((N[i].x-N[j].x)*1.6,(N[i].y-N[j].y)*KZ),df=e[i]-e[j];if(Math.abs(df)>L*.40+8){const s=Math.sign(df)*1.6;e[i]-=s;e[j]+=s}}
  return N.e=e.map(v=>Math.max(16,v))}
 function fit(N,W,H,T,kx){const e=lift(N),B=H-Math.max(34,H*.05),L=Math.max(74,W*.062),u=N.map((n,i)=>{const z=(n.y-360)*KZ,q=proj({f:1,cx:0,cy:0},0,e[i],z);return [Math.abs(n.x-500)*Math.pow(q[3]/D,.9)*q[2],q[1]]});let y0=1e9,y1=-1e9,xm=0;u.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);xm=Math.max(xm,q[0])});
  let f=(B-T)/(y1-y0);if(!kx)kx=Math.max(1.1,Math.min(2.3,(W/2-L)/(f*xm)));f=Math.min(f,(W/2-L)/(xm*kx));return {c:{f,cx:W/2,cy:T-y0*f+Math.max(0,(B-T)-(y1-y0)*f)/2,yaw:0,dp:0},kx}}
 function build(web,W,H,T,SPR,N0,wet0,strict){
  let seed=7;web.nodes.forEach(n=>{seed=(Math.imul(seed,31)+Math.round(n.x*7+n.y*13))|0});
  const R=mul(seed),n1=noise(R),e=lift(N0),{c,kx}=fit(N0,W,H,T),P=N0.map((n,i)=>{const z=(n.y-360)*KZ,d=D-z*CP-e[i]*SP;return {x:(n.x-500)*kx*Math.pow(d/D,.9),y:e[i],z}});
  const no=(x,y)=>n1(x,y)*.55+n1(x*2.1+9,y*2.1+4)*.3+n1(x*4.3+3,y*4.3+7)*.15;
  // sharp-backed ridges, each octave riding on the one below
  const ridge=(x,y)=>{let s=0,a=.55,w=1,f=1;for(let i=0;i<5;i++){let v=1-Math.abs(n1(x*f+i*17.3,y*f+i*9.1)*2-1);v*=v;v*=w;w=Math.min(1,v*1.9);s+=v*a;a*=.48;f*=2.07}return s};
  const yx=seed&1?1:-1,ZA=-1330,skyY=(ys,z)=>{const m=(c.cy-ys)/c.f;return (m*(D-z*CP)+z*SP)/(CP+m*SP)+bend(z)},ZB=Math.ceil(Math.max(...P.map(p=>p.z))+250),XW=Math.ceil(Math.max((W/2)*(D-ZA*CP)/c.f*.86,Math.max(...P.map(p=>Math.abs(p.x)))+260));
  const px=P.map(p=>proj(c,p.x,p.y,p.z)),sprites=[],taken=[],disc=px.map((q,i)=>({x:q[0],y:q[1]-40*q[2],r:54*q[2]}));
  const seg=(x,z)=>{let m=1e9;for(const [a,b] of web.edges){const A=P[a],B=P[b],dx=B.x-A.x,dz=B.z-A.z,t=Math.max(0,Math.min(1,((x-A.x)*dx+(z-A.z)*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(x-A.x-dx*t,z-A.z-dz*t))}return m};
  // fjords: two at most, in the widest empty places toward the front, where you can see down into them
  const gulf=[];{const L=[];for(let i=0;i<900;i++){const x=(R()*2-1)*XW*.7,z=-120+R()*(ZB-60),q=proj(c,x,0,z);if(q[0]<-40||q[0]>W+40||q[1]>H+60)continue;L.push({x,z,r:Math.min(230,seg(x,z))})}L.sort((a,b)=>b.r-a.r);for(const g of L){if(gulf.length>=2||g.r<70)break;if(gulf.some(o=>Math.hypot(o.x-g.x,o.z-g.z)<700))continue;gulf.push(g)}}
  // roads: cheapest way over a grid; ridges, fjords and other roads cost
  const C=10,X0=Math.max(...P.map(p=>Math.abs(p.x)))+140,Z1=Math.min(...P.map(p=>p.z))-120,gw=Math.ceil(2*X0/C),gh=Math.ceil((ZB-60-Z1)/C),gx=i=>-X0+i*C,gz=j=>Z1+j*C,cost=new Float32Array(gw*gh),road=new Uint8Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=gx(i),z=gz(j);let v=1+7*Math.pow(no(x*.011+20,z*.011+20),2);for(const o of gulf)if(Math.hypot(o.x-x,o.z-z)<o.r+10)v+=14;cost[j*gw+i]=v}
  const cell=p=>[Math.round((p.x+X0)/C),Math.round((p.z-Z1)/C)];
  const route=(a,b,ease)=>{const [ai,aj]=cell(P[a]),[bi,bj]=cell(P[b]),S=aj*gw+ai,E=bj*gw+bi,g=new Float32Array(gw*gh).fill(1e9),from=new Int32Array(gw*gh).fill(-1),heap=[[0,S]];g[S]=0;
   const push=x=>{let i=heap.push(x)-1;while(i){const p=i-1>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i,a1=2*i+1;if(a1<heap.length&&heap[a1][0]<heap[m][0])m=a1;if(a1+1<heap.length&&heap[a1+1][0]<heap[m][0])m=a1+1;if(m==i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
   const extra=(i,j)=>{const x=gx(i),z=gz(j);let e=0;for(let n=0;n<P.length;n++)if(n!=a&&n!=b){const q=Math.hypot(P[n].x-x,P[n].z-z);if(q<88)e+=q<58?60:14*Math.max(.3,ease)}const da=Math.hypot(P[a].x-x,P[a].z-z),db=Math.hypot(P[b].x-x,P[b].z-z),rd=road[j*gw+i];if(rd)e+=Math.min(da,db)<46?(rd==3?3:0):rd==3?45:(rd==2?10:2.5)*ease;return e};
   while(heap.length){const [,u]=pop();if(u==E)break;const ui=u%gw,uj=(u/gw)|0;for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]]){const i=ui+dx,j=uj+dz;if(i<0||j<0||i>=gw||j>=gh)continue;const v=j*gw+i,w=g[u]+Math.hypot(dx,dz)*(1+(cost[v]-1)*ease+extra(i,j));if(w<g[v]-1e-4){g[v]=w;from[v]=u;push([w+Math.hypot(bi-i,bj-j),v])}}}
   let q=[],u=E;while(u!=-1){q.push({x:gx(u%gw),z:gz((u/gw)|0)});u=from[u]}q.reverse();q[0]={...P[a]};q[q.length-1]={...P[b]};
   q=q.filter((p,i)=>i==0||i==q.length-1||i%3==0);for(let k=0;k<3;k++){const o=[q[0]];for(let i=0;i<q.length-1;i++){const A=q[i],B=q[i+1];o.push({x:A.x*.75+B.x*.25,z:A.z*.75+B.z*.25},{x:A.x*.25+B.x*.75,z:A.z*.25+B.z*.75})}o.push(q[q.length-1]);q=o}
   const L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+Math.hypot(q[i].x-q[i-1].x,q[i].z-q[i-1].z));const T1=L[L.length-1],n=Math.max(6,Math.round(T1/6)),o=[];let s=0;
   for(let i=0;i<=n;i++){const t=T1*i/n;while(s<L.length-2&&L[s+1]<t)s++;const f=(t-L[s])/((L[s+1]-L[s])||1),r=ss(.10,.90,i/n);o.push({x:q[s].x+(q[s+1].x-q[s].x)*f,z:q[s].z+(q[s+1].z-q[s].z)*f,l:t,y:P[a].y+(P[b].y-P[a].y)*r})}
   o.forEach(p=>{const [i,j]=cell(p);for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const I=i+x,J=j+y;if(I>=0&&J>=0&&I<gw&&J<gh){const m=Math.max(Math.abs(x),Math.abs(y)),v=m<3?3:m<5?2:1,o=J*gw+I;if(road[o]<v)road[o]=v}}});return o};
  const roads={};web.edges.map(e=>[Math.hypot(P[e[0]].x-P[e[1]].x,P[e[0]].z-P[e[1]].z),e]).sort((a,b)=>a[0]-b[0]).forEach(([,[a,b]])=>{const lo=Math.min(a,b),hi=Math.max(a,b),st=Math.hypot(P[lo].x-P[hi].x,P[lo].z-P[hi].z),old=road.slice();let r;for(const e of [1,.45,.2,.08,.02]){road.set(old);r=route(lo,hi,e);if(r[r.length-1].l<st*1.17+8)break}roads[lo+'-'+hi]=r});
  if(strict){const K=Object.keys(roads);let pl=0;for(const k of K){const A=roads[k],ka=k.split('-');if(A[A.length-1].l>Math.hypot(P[ka[0]].x-P[ka[1]].x,P[ka[0]].z-P[ka[1]].z)*1.42)return null;
   for(const o of K){if(k==o)continue;const B=roads[o],sh=o.split('-').filter(v=>ka.includes(v)).map(v=>P[v]);for(let i=2;i<A.length-2;i+=2){const p=A[i];if(sh.some(s=>Math.hypot(s.x-p.x,s.z-p.z)<110))continue;for(let j=2;j<B.length-2;j+=2){const e=B[j];if(Math.hypot(e.x-p.x,e.z-p.z)<48){const ax=A[i+2].x-p.x,az=A[i+2].z-p.z,bx=B[j+2].x-e.x,bz=B[j+2].z-e.z;if(Math.abs(ax*bx+az*bz)/(Math.hypot(ax,az)*Math.hypot(bx,bz)||1)>.85){pl+=10;break}}}}}}if(pl>50)return null}
  // ---- the relief
  const HW=Math.ceil(2*XW/cs),HH=Math.ceil((ZB-ZA)/cs),hx=i=>-XW+(i+.5)*cs,hz=j=>ZA+(j+.5)*cs,n=HW*HH,dist=new Float32Array(n).fill(400),dr=new Float32Array(n).fill(400),sw=new Float32Array(n),sh=new Float32Array(n);
  const each=(x,z,r,f)=>{const ci=(x+XW)/cs-.5,cj=(z-ZA)/cs-.5,q=r/cs;for(let j=Math.max(0,Math.ceil(cj-q));j<=Math.min(HH-1,cj+q);j++)for(let i=Math.max(0,Math.ceil(ci-q));i<=Math.min(HW-1,ci+q);i++){const d=Math.hypot(i-ci,j-cj)*cs;if(d<r)f(j*HW+i,d)}};
  const rp=[];for(const k in roads)roads[k].forEach((p,i)=>{if(i%2==0)rp.push(p)});
  // the ground takes its level from the nearest roads and stops, and is trodden flat beside them
  rp.forEach(p=>each(p.x,p.z,230,(o,d)=>{const w=1/Math.pow(d*d+90,2);sw[o]+=w;sh[o]+=w*p.y;if(d<dist[o])dist[o]=d;if(d<dr[o])dr[o]=d}));
  P.forEach(p=>each(p.x,p.z,260,(o,d)=>{const q=Math.max(0,d-46),w=5/Math.pow(q*q+90,2);sw[o]+=w;sh[o]+=w*p.y;if(d-46<dist[o])dist[o]=d-46;if(d-40<dr[o])dr[o]=d-40}));
  const gz0=-1010,gk=c.f/(D-gz0*CP),gx0=-yx*W*.325/gk,gw0=Math.min(560,W*.165/gk),gh0=gw0*SPR.fig0.r,gy0=skyY(H*.045,gz0)-gh0;
  const h=new Float32Array(n),lev=new Float32Array(n),cap=new Float32Array(n).fill(1e4);
  // lines of sight: from every stop and road back to the eye, nothing may stand higher than the line
  {const ey=D*SP,ez=D*CP;const ray=(p,r,m)=>{const vx=-p.x,vy=ey-p.y,vz=ez-p.z,l=Math.hypot(vx,vz),ux=vx/l,uz=vz/l,s=vy/l;for(let t=0;t<620&&t*s<430;t+=cs*1.6)each(p.x+ux*t,p.z+uz*t,r+t*.03,(o)=>{const v=p.y+t*s-m;if(v<cap[o])cap[o]=v})};rp.forEach((p,i)=>{if(i%2==0)ray(p,17,-3)});P.forEach(p=>{ray({x:p.x,y:p.y,z:p.z+6},80,-1)})}
  for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const o=j*HW+i,x=hx(i),z=hz(j),t=ss(ZB-200,-480,z),slope=26+150*Math.pow(t,1.15),far=ss(150,330,dist[o]);const b=(sw[o]?sh[o]/sw[o]:slope)*(1-far)+slope*far;lev[o]=b;
   const wx=x+(no(x*.006+40,z*.006)-.5)*150,wz=z+(no(x*.006,z*.006+80)-.5)*150,rg=ridge(wx*.0042+3,wz*.0042+7),up=ss(16,105,dist[o]),back=ss(-500,-860,z),side=ss(XW*.45,XW*.8,Math.abs(x))*ss(100,-300,z);
   // terraces: the slope breaks into steps, so there are ledges and faces and not just mounds
   let m=rg*(215+190*side)*up;const st=46,q=m/st,fl=Math.floor(q);m=m*.45+.55*st*(fl+ss(.28,.80,q-fl));
   let v=b+m-26*up*(1-ss(.10,.32,rg))+(no(x*.05,z*.05)-.5)*9*ss(8,50,dist[o]);
   let gu=0;for(const g of gulf)gu=Math.max(gu,ss(1.12,.80,Math.hypot(g.x-x,g.z-z)/g.r+(no(x*.012+5,z*.012+60)-.5)*.7));gu*=ss(26,58,dist[o]);v=v*(1-gu)-34*gu;
   v=Math.min(v,cap[o]+(v>cap[o]?Math.min(6,(v-cap[o])*.05):0));
   // the great range: bare peaks that climb out of the mist behind the last stops
   if(back>0){const r2=ridge(wx*.0015+30,wz*.0024+11),r3=ridge(wx*.0062+3,wz*.0062+21);const t2=ss(-620,-1230,z),px1=c.cx+x*c.f/(D-z*CP),gp=Math.exp(-Math.pow((px1-W*(.5+.315*yx))/(W*.115),2)),top=skyY(H*(.275-.175*t2*(1-gp*.92)+.05*(no(x*.004+9,z*.004)-.5)),z),r=Math.min(1.06,Math.pow(Math.max(0,r2/.80),1.1)*.92+r3*.16);v=v*(1-back)+back*(Math.min(v,40)+(top-Math.min(v,40))*r);const u=(x-gx0)/(gw0*.62),b2=Math.exp(-u*u*u*u);if(z<-1000)v=Math.min(v,v*(1-b2)+b2*skyY(H*.215,z));else if(z<-800){const w2=b2*ss(-800,-850,z)*ss(-1000,-960,z),t3=skyY(H*(.178+.10*(no(x*.012+3,7)-.42)+.03*Math.abs(u)),z);v=v*(1-w2)+w2*t3}}h[o]=v}
  // two soft passes so cuts made for the eye do not look sawn, keeping roads exactly where they are
  for(let k=0;k<2;k++){const a=h.slice();for(let j=1;j<HH-1;j++)for(let i=1;i<HW-1;i++){const o=j*HW+i;if(hz(j)<-900)continue;h[o]=a[o]*.4+(a[o-1]+a[o+1]+a[o-HW]+a[o+HW])*.15}}
  const hAt=(x,z)=>{const a=Math.max(0,Math.min(HW-1.001,(x+XW)/cs-.5)),b=Math.max(0,Math.min(HH-1.001,(z-ZA)/cs-.5)),i=a|0,j=b|0,u=a-i,v=b-j;return (h[j*HW+i]*(1-u)+h[j*HW+i+1]*u)*(1-v)+(h[(j+1)*HW+i]*(1-u)+h[(j+1)*HW+i+1]*u)*v};
  const slopeAt=(x,z)=>Math.hypot(hAt(x+8,z)-hAt(x-8,z),hAt(x,z+8)-hAt(x,z-8))/16;
  P.forEach(p=>p.y=hAt(p.x,p.z));
  // how shut in each spot is: hollows go dark, crests stay open
  const box=(a,r)=>{const t=new Float32Array(n),o=new Float32Array(n);for(let j=0;j<HH;j++){let s=0;for(let i=-r;i<HW;i++){s+=a[j*HW+Math.min(HW-1,i+r)];if(i>r)s-=a[j*HW+i-r-1];else if(i>=0)s-=0;if(i>=0)t[j*HW+i]=s/Math.min(i+r+1,2*r+1)}}for(let i=0;i<HW;i++){let s=0;for(let j=-r;j<HH;j++){s+=t[Math.min(HH-1,j+r)*HW+i];if(j>r)s-=t[(j-r-1)*HW+i];if(j>=0)o[j*HW+i]=s/Math.min(j+r+1,2*r+1)}}return o};
  const b1=box(h,4),b2=box(h,14),tx=new Float32Array(n*4);for(let o=0;o<n;o++){tx[o*4]=h[o];tx[o*4+1]=Math.max(.12,Math.min(1.25,1+Math.min(.18,(h[o]-b1[o])*.022)-Math.max(0,b1[o]-h[o])*.030-Math.max(0,b2[o]-h[o])*.0105));tx[o*4+2]=Math.min(1,dr[o]/100);tx[o*4+3]=lev[o]}
  // ---- what stands on it
  const rpx=rp.map(p=>proj(c,p.x,p.y,p.z)),rect=(s,x,z,w,y)=>{const q=proj(c,x,y,z),hh=w*s.r;return {l:q[0]-w/2*q[2],r:q[0]+w/2*q[2],b:q[1]+w*.05*q[2],t:q[1]-hh*q[2],k:q[2]}};
  const hitDisc=(a,g,z)=>disc.some((d,i)=>{if(P[i].z>z+30)return false;const x=Math.max(a.l,Math.min(d.x,a.r)),y=Math.max(a.t,Math.min(d.y,a.b));return Math.hypot(x-d.x,y-d.y)<d.r+g}),hitRoad=(a,g)=>rpx.some(q=>q[0]>a.l+(a.r-a.l)*.15-g&&q[0]<a.r-(a.r-a.l)*.15+g&&q[1]>a.t+(a.b-a.t)*.15&&q[1]<a.b+g);
  const near=(x,z,r)=>taken.some(t=>Math.abs(t.x-x)<t.r+r&&Math.hypot(t.x-x,t.z-z)<t.r+r),put=(k,x,z,w,o)=>{const s=SPR[k],e=Object.assign({k,x,z,w,h:w*s.r,flip:R()<.5&&!s.nf,y:hAt(x,z)-w*.035},o);sprites.push(e);return e},of=t=>Object.keys(SPR).filter(k=>SPR[k].t==t);
  const free=(k,x,z,w,g,tr,sea,mx)=>{const y=hAt(x,z);if(sea?y>-14||hAt(x-w*.42,z)>-5||hAt(x+w*.42,z)>-5||hAt(x,z+w*.2)>-5:y<6||slopeAt(x,z)>mx)return false;if(near(x,z,tr))return false;const a=rect(SPR[k],x,z,w,Math.max(0,y));return !(a.r<-30||a.l>W+30||a.t>H+20)&&!hitDisc(a,g,z)&&!hitRoad(a,g*.5)};
  // a giant wades through the far range, only his shoulders clear of the peaks
  sprites.push({k:'fig0',x:gx0,z:gz0,w:gw0,h:gh0,flip:gx0>0,far:1,giant:1,y:gy0});
  const rz=()=>-520+R()*(ZB+500),rx=z=>(R()*2-1)*(W/2)*(D-z*CP)/c.f*1.02;
  for(const [k,ws,m] of [['land1',[150,120,95],.35],['land3',[130,105,85],.6],['land5',[150,120,95],.4],['fig2',[80,62],.4],['fig4',[78,60],.35],['fig5',[84,64],.4]])for(const w of ws){let ok=0;for(let i=0;i<300&&!ok;i++){const z=rz(),x=rx(z);if(free(k,x,z,w,5,w*.55,0,m)){put(k,x,z,w,{});taken.push({x,z,r:w*.5});ok=1}}if(ok)break}
  for(const k of ['sea0','sea5','sea2'])for(const w of [120,96,76]){let ok=0;for(let i=0;i<260&&!ok;i++){const g=gulf[i%Math.max(1,gulf.length)];if(!g)break;const x=g.x+(R()*2-1)*g.r,z=g.z+(R()*2-1)*g.r;if(free(k,x,z,w,6,w*.7,1)){put(k,x,z,w,{sea:1,y:0,bob:SPR[k].bob||0});taken.push({x,z,r:w*.7});ok=1}}if(ok)break}
  const hl=['hill1','hill2','hill6','hill7'];for(let i=0;i<420;i++){const k=hl[Math.floor(R()*4)],z=rz(),x=rx(z),w=30+R()*46;if(free(k,x,z,w,2,w*.5,0,.7)){put(k,x,z,w,{});taken.push({x,z,r:w*.42})}}
  // spruce woods: big ones close to you, whole forests like bristles on the far slopes. This is what tells the eye how large everything is
  const cap2=950;let nt=0;for(let i=0;i<14000&&nt<cap2;i++){const far=i%2<1,z=far?-1080+R()*620:rz(),x=rx(z)*(far?1:1),y=hAt(x,z),g=no(x*.008+50,z*.008+50);if(R()>ss(.40,.62,g)+.03)continue;if(far&&(y>lev[0]+330||slopeAt(x,z)>1.15))continue;const k=R()<.12?['tree1','tree4','tree3'][Math.floor(R()*3)]:SPR.tree6&&R()<.6?'tree6':R()<.5?'tree0':'tree4',big=k=='tree6'?1.5:1,w=(far?11+R()*8:22+R()*16)*big;
   if(free(k,x,z,w,0,w*(far?.14:.26),0,far?1.2:.85)){put(k,x,z,w,{sway:1,far:far?1:0});taken.push({x,z,r:w*.2});nt++}}
  sprites.sort((a,b)=>a.z-b.z);
  return {relief:1,yx,tx,cs,wet:[],gulf,whirl:null,disc,rpx,seed,kx,c,P,roads,sprites,h,HW,HH,XW,ZA,ZB,dist,dr,hAt,no,R,T,W,H,lev}}
 return {build,fit,proj,PITCH,D,Z0,BEND,opt,CP}})();
