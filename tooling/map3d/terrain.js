/* Builds the land around a run's web of stops: where the sea, mountains, roads, woods and landmarks go.
   Same web in, same land out (seeded), so a saved run keeps its map. World units are the web's own pixels: x right, z toward the viewer, y up. */
const M3T=(()=>{
 // per realm: land pushes the sea further out, bay scales how deep the bays bite
 const opt={land:0,bay:1,fill:1,wav:0};
 const PITCH=.83,SP=Math.sin(PITCH),CP=Math.cos(PITCH),D=1650,Z0=345,BEND=.0085;
 const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const noise=R=>{const g=new Float32Array(4096);for(let i=0;i<4096;i++)g[i]=R();const at=(x,y)=>g[(x&63)+(y&63)*64],sm=t=>t*t*(3-2*t);
  const n=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(x-i),v=sm(y-j);return (at(i,j)*(1-u)+at(i+1,j)*u)*(1-v)+(at(i,j+1)*(1-u)+at(i+1,j+1)*u)*v};
  return (x,y)=>n(x,y)*.55+n(x*2.1+9,y*2.1+4)*.3+n(x*4.3+3,y*4.3+7)*.15};
 const bend=z=>{const q=Math.max(0,-z-Z0);return BEND*q*q};
 // projection shared with the shader. c={f,cx,cy,yaw,dp,tx}
 const proj=(c,x,y,z)=>{y-=bend(z);const a=c.yaw||0,p=PITCH+(c.dp||0),sp=Math.sin(p),cp=Math.cos(p),ca=Math.cos(a),sa=Math.sin(a),x1=x*ca-z*sa,z1=x*sa+z*ca,d=D-z1*cp-y*sp,k=c.f/d;return [c.cx+x1*k,c.cy-(y*cp-z1*sp)*k,k]};
 // camera that fits every stop in the free area of the screen
 function fit(N,W,H,T,kx){const B=H-Math.max(30,H*.045),L=Math.max(44,W*.045),u=N.map(n=>{const x=n.x-500,z=n.y-360;return proj({f:1,cx:0,cy:0},x,9,z)});
  let y0=1e9,y1=-1e9,xm=0;u.forEach(q=>{y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);xm=Math.max(xm,Math.abs(q[0]))});
  let f=(B-T)/(y1-y0);if(!kx)kx=Math.max(.9,Math.min(1.7,(W/2-L)/(f*xm)));f=Math.min(f,(W/2-L)/(xm*kx));
  return {c:{f,cx:W/2,cy:T-y0*f+Math.max(0,(B-T)-(y1-y0)*f)/2,yaw:0,dp:0},kx}}
 function build(web,W,H,T,SPR,N0,wet,strict){
  let seed=7;web.nodes.forEach(n=>{seed=(Math.imul(seed,31)+Math.round(n.x*7+n.y*13))|0});
  const R=rng(seed),no=noise(R),{c,kx}=fit(N0,W,H,T),P=N0.map(n=>({x:(n.x-500)*kx,z:n.y-360}));
  const XW=Math.ceil((W/2)*(D+640*CP)/c.f*1.12+40),ZA=-640,ZB=Math.ceil(Math.max(440,((H-c.cy)/c.f*D)/SP*.98+90));
  const px=P.map(p=>proj(c,p.x,9,p.z)),sprites=[],taken=[];
  // the room each stop's own building or beast needs
  const disc=px.map(q=>({x:q[0],y:q[1]-30*q[2],r:46*q[2]}));
  const rect=(s,x,z,w,y)=>{const q=proj(c,x,y||6,z),h=w*s.r;return {l:q[0]-w/2*q[2],r:q[0]+w/2*q[2],b:q[1]+w*.05*q[2],t:q[1]-h*q[2],k:q[2]}};
  const hitDisc=(a,g)=>disc.some(d=>{const x=Math.max(a.l+(a.r-a.l)*.08,Math.min(d.x,a.r-(a.r-a.l)*.08)),y=Math.max(a.t+(a.b-a.t)*.06,Math.min(d.y,a.b));return Math.hypot(x-d.x,y-d.y)<d.r+g});
  const near=(x,z,r)=>taken.some(t=>Math.hypot(t.x-x,(t.z-z)*1.35)<t.r+r);
  const put=(k,x,z,w,o)=>{const s=SPR[k],e=Object.assign({k,x,z,w,h:w*s.r,flip:R()<.5&&!s.nf},o);sprites.push(e);return e};
  const of=t=>Object.keys(SPR).filter(k=>SPR[k].t==t);
  // 0. gulfs: the widest empty stretches between the straight routes are kept for the sea, so there is room for ships
  const seg=(x,z)=>{let m=1e9;for(const [a,b] of web.edges){const A=P[a],B=P[b],dx=B.x-A.x,dz=B.z-A.z,t=Math.max(0,Math.min(1,((x-A.x)*dx+(z-A.z)*dz)/(dx*dx+dz*dz)));m=Math.min(m,Math.hypot(x-A.x-dx*t,z-A.z-dz*t))}return m},gulf=[];
  {const L=[];for(let i=0;i<900;i++){const x=(R()*2-1)*(443*kx+60),z=-290+R()*(ZB+190),a=proj(c,x,0,z);if(a[0]<70||a[0]>W-70||a[1]>H-25)continue;L.push({x,z,r:Math.min(150,seg(x,z))})}L.sort((a,b)=>b.r-a.r);
   for(const g of L){if(gulf.length>=5||g.r<42)break;if(gulf.some(o=>Math.hypot(o.x-g.x,o.z-g.z)<(o.r+g.r)*.95+30))continue;gulf.push(g)}}
  const inGulf=(x,z,g)=>gulf.some(o=>Math.hypot(o.x-x,o.z-z)<o.r+(g||0));
  // 1. the far range against the sky
  const mt=of('mtn'),big=mt.filter(k=>k!='mtn4');
  // the Cyclops keeps a gap in the range, clear of the title plate
  const half=(W/2)*(D+430*CP)/c.f,gap=(R()<.5?-1:1)*half*(.52+R()*.2);sprites.push({k:'fig0',x:gap,z:-425,w:172,h:172*SPR.fig0.r,flip:gap>0,far:1,giant:1});taken.push({x:gap,z:-425,r:60});
  for(let x=-XW*.97;x<XW*.97;x+=52+R()*66){const w=88+R()*80;if(Math.abs(x-gap)<52+w*.4)continue;const z=-388-R()*70;let k=mt[Math.floor(R()*mt.length)];if(k=='mtn4'&&sprites.some(s=>s.k==k))k='mtn0';const a=rect(SPR[k],x,z,w);if(hitDisc(a,2))continue;put(k,x,z,w,{far:1});taken.push({x,z,r:w*.36})}
  // 2. mountains inside the web, biggest first, anywhere that doesn't hide a stop
  let vol=sprites.some(s=>s.k=='mtn4'),nm=0;const inner=[];
  for(const w0 of [235,195,160,130,105,86])for(let i=0;i<170&&nm<17;i++){const x=(R()*2-1)*(443*kx+70),z=-330+R()*690,w=w0*(.92+R()*.16),k=!vol&&w0>120?'mtn4':big[Math.floor(R()*big.length)];
   if(seg(x,z-w*.06)<w*.33+12||seg(x,z-w*.34)<w*.20+10||P.some(p=>Math.hypot(p.x-x,(p.z-z)*1.25)<w*.42+34)||near(x,z,w*.4+12)||inGulf(x,z,w*.34))continue;const a=rect(SPR[k],x,z,w);if(hitDisc(a,5)||a.l<-60||a.r>W+60||a.b>H+10)continue;
   if(k=='mtn4')vol=true;inner.push(put(k,x,z,w,{}));taken.push({x,z,r:w*.4});nm++}
  // 3. roads: cheapest way over a grid, where mountains, the ground hidden behind them, the sea and other roads all cost
  const C=8,gw=Math.ceil(2*(443*kx+110)/C),gh=Math.ceil(800/C),gx=i=>-(443*kx+110)+i*C,gz=j=>-400+j*C,cost=new Float32Array(gw*gh),road=new Uint8Array(gw*gh);
  for(let j=0;j<gh;j++)for(let i=0;i<gw;i++){const x=gx(i),z=gz(j);let v=1+3.4*Math.pow(no(x*.017+20,z*.017+20),2)*3.6;
   for(const m of sprites){const dx=Math.abs(x-m.x)/(m.w*.5),dz=(z-m.z);if(dx<1.12&&dz>-m.h*CP/SP*.95&&dz<16){const f=dz>-m.w*.2?34:16*Math.max(0,1-dx*.75);v+=dx>1?f*.3:f}}
   for(const o of gulf){const q=Math.hypot(o.x-x,o.z-z);if(q<o.r+6)v+=12}
   cost[j*gw+i]=v}
  const cell=p=>[Math.round((p.x+443*kx+110)/C),Math.round((p.z+400)/C)];
  const route=(a,b,ease)=>{const [ai,aj]=cell(P[a]),[bi,bj]=cell(P[b]),S=aj*gw+ai,E=bj*gw+bi,g=new Float32Array(gw*gh).fill(1e9),from=new Int32Array(gw*gh).fill(-1),heap=[[0,S]];g[S]=0;
   const push=x=>{let i=heap.push(x)-1;while(i){const p=i-1>>1;if(heap[p][0]<=heap[i][0])break;[heap[p],heap[i]]=[heap[i],heap[p]];i=p}},pop=()=>{const t=heap[0],l=heap.pop();if(heap.length){heap[0]=l;let i=0;for(;;){let m=i,a1=2*i+1;if(a1<heap.length&&heap[a1][0]<heap[m][0])m=a1;if(a1+1<heap.length&&heap[a1+1][0]<heap[m][0])m=a1+1;if(m==i)break;[heap[m],heap[i]]=[heap[i],heap[m]];i=m}}return t};
   const extra=(i,j)=>{const x=gx(i),z=gz(j);let e=0;for(let n=0;n<P.length;n++)if(n!=a&&n!=b){const q=Math.hypot(P[n].x-x,(P[n].z-z)*1.1);if(q<62)e+=q<40?60:14*Math.max(.3,ease)}
    const da=Math.hypot(P[a].x-x,P[a].z-z),db=Math.hypot(P[b].x-x,P[b].z-z);const rd=road[j*gw+i];if(rd)e+=Math.min(da,db)<34?(rd==3?3:0):rd==3?45:(rd==2?10:2.5)*ease;return e};
   while(heap.length){const [,u]=pop();if(u==E)break;const ui=u%gw,uj=(u/gw)|0;if(g[u]>=1e9)continue;
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1],[2,1],[2,-1],[-2,1],[-2,-1],[1,2],[1,-2],[-1,2],[-1,-2]]){const i=ui+dx,j=uj+dz;if(i<0||j<0||i>=gw||j>=gh)continue;const v=j*gw+i,w=g[u]+Math.hypot(dx,dz)*(1+(cost[v]-1)*ease+extra(i,j));
     if(w<g[v]-1e-4){g[v]=w;from[v]=u;push([w+Math.hypot(bi-i,bj-j),v])}}}
   let q=[],u=E;while(u!=-1){q.push({x:gx(u%gw),z:gz((u/gw)|0)});u=from[u]}q.reverse();q[0]={...P[a]};q[q.length-1]={...P[b]};
   // thin, round off, then resample evenly
   q=q.filter((p,i)=>i==0||i==q.length-1||i%3==0);for(let k=0;k<3;k++){const o=[q[0]];for(let i=0;i<q.length-1;i++){const A=q[i],B=q[i+1];o.push({x:A.x*.75+B.x*.25,z:A.z*.75+B.z*.25},{x:A.x*.25+B.x*.75,z:A.z*.25+B.z*.75})}o.push(q[q.length-1]);q=o}
   const L=[0];for(let i=1;i<q.length;i++)L.push(L[i-1]+Math.hypot(q[i].x-q[i-1].x,q[i].z-q[i-1].z));const T1=L[L.length-1],n=Math.max(6,Math.round(T1/5)),o=[];let s=0;
   for(let i=0;i<=n;i++){const t=T1*i/n;while(s<L.length-2&&L[s+1]<t)s++;const f=(t-L[s])/((L[s+1]-L[s])||1);o.push({x:q[s].x+(q[s+1].x-q[s].x)*f,z:q[s].z+(q[s+1].z-q[s].z)*f,l:t})}
   o.forEach(p=>{const [i,j]=cell(p);for(let y=-6;y<=6;y++)for(let x=-6;x<=6;x++){const I=i+x,J=j+y;if(I>=0&&J>=0&&I<gw&&J<gh){const m=Math.max(Math.abs(x),Math.abs(y)),v=m<3?3:m<5?2:1,o=J*gw+I;if(road[o]<v)road[o]=v}}});return o};
  const roads={};web.edges.map(e=>[Math.hypot(P[e[0]].x-P[e[1]].x,P[e[0]].z-P[e[1]].z),e]).sort((a,b)=>a[0]-b[0]).forEach(([,[a,b]])=>{const lo=Math.min(a,b),hi=Math.max(a,b);const st=Math.hypot(P[lo].x-P[hi].x,P[lo].z-P[hi].z),old=road.slice();
   // a road may wind, but never wander: if it comes out much longer than the straight way, it is laid again more directly
   let r;for(const e of [1,.45,.2,.08,.02]){road.set(old);r=route(lo,hi,e);if(r[r.length-1].l<st*1.17+6)break}roads[lo+'-'+hi]=r});
  // would a traveller find these roads odd? one wandering far off its way, or two running on side by side
  if(strict){const K=Object.keys(roads);let pl=0;for(const k of K){const A=roads[k],ka=k.split('-');if(A[A.length-1].l>Math.hypot(P[ka[0]].x-P[ka[1]].x,P[ka[0]].z-P[ka[1]].z)*1.42)return null;
   for(const o of K){if(k==o)continue;const B=roads[o],sh=o.split('-').filter(v=>ka.includes(v)).map(v=>P[v]);for(let i=2;i<A.length-2;i+=2){const p=A[i];if(sh.some(s=>Math.hypot(s.x-p.x,s.z-p.z)<75))continue;for(let j=2;j<B.length-2;j+=2){const e=B[j];if(Math.hypot(e.x-p.x,e.z-p.z)<34){const ax=A[i+2].x-p.x,az=A[i+2].z-p.z,bx=B[j+2].x-e.x,bz=B[j+2].z-e.z;if(Math.abs(ax*bx+az*bz)/(Math.hypot(ax,az)*Math.hypot(bx,bz)||1)>.85){pl+=10;break}}}}}}if(pl>50)return null}
  // 4. height: flat under roads and stops, hilly between, sea where nothing is near
  const HW=360,HH=Math.round(HW*(ZB-ZA)/(2*XW)),hx=i=>-XW+(i+.5)*2*XW/HW,hz=j=>ZA+(j+.5)*(ZB-ZA)/HH;
  const dist=new Float32Array(HW*HH).fill(1e4),dr=new Float32Array(HW*HH).fill(1e4),cs=2*XW/HW;
  const stamp=(A,x,z,r,off)=>{const ci=(x+XW)/cs,cj=(z-ZA)/cs,q=Math.ceil(r/cs);for(let j=Math.max(0,Math.floor(cj-q));j<Math.min(HH,cj+q);j++)for(let i=Math.max(0,Math.floor(ci-q));i<Math.min(HW,ci+q);i++){const d=Math.hypot(hx(i)-x,hz(j)-z)-off;if(d<A[j*HW+i])A[j*HW+i]=d}};
  const rp=[];for(const k in roads)roads[k].forEach((p,i)=>{if(i%2==0)rp.push(p)});
  rp.forEach(p=>{stamp(dist,p.x,p.z,190,0);stamp(dr,p.x,p.z,90,0)});P.forEach(p=>{stamp(dist,p.x,p.z,190,18);stamp(dr,p.x,p.z,110,26)});sprites.forEach(m=>stamp(dist,m.x,m.z,m.w*.5+190,m.w*.42));
  const h=new Float32Array(HW*HH),ss=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
  for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const o=j*HW+i,x=hx(i),z0=hz(j),z=z0+opt.wav*((no(x*.0045+17,9.3)-.5)*170+(no(x*.017+3,2.1)-.5)*40),n=no(x*.009+5,z0*.009+5),wob=no(x*.02+3,z0*.02+60);let lim=26+opt.land+64*no(x*.0065+31,z0*.0065+11)+ss(-250,-380,z)*260;
   let gu=0;for(const q of gulf)gu=Math.max(gu,ss(1.28,.95,Math.hypot(q.x-x,q.z-z0)/(q.r+26)+(wob-.5)*.5));gu*=opt.bay;lim=lim*(1-gu)+(17+9*wob)*gu;const sea=ss(lim,lim+26+70*ss(-285,-340,z),dist[o]);
   const flat=ss(12,62,dr[o]),land=9+flat*(34*Math.max(0,n-.28)*1.5+7*no(x*.05,z0*.05));h[o]=(z<-290?land+(5-land)*ss(-290,-345,z)*ss(26,-14,dist[o]-lim):land)*(1-sea)-26*sea}
  // fill in puddles: only real stretches of sea stay
  {const seen=new Uint8Array(HW*HH);for(let s=0;s<HW*HH;s++){if(seen[s]||h[s]>0)continue;const q=[s];seen[s]=1;for(let i=0;i<q.length;i++){const u=q[i],x=u%HW;for(const v of [x?u-1:-1,x<HW-1?u+1:-1,u-HW,u+HW])if(v>=0&&v<HW*HH&&!seen[v]&&h[v]<=3){seen[v]=1;q.push(v)}}if(q.length<260)q.forEach(u=>h[u]=5+Math.max(0,h[u])*.5)}}
  // a stop that stands in the sea has its own small water round it, with the road running out to it on a bank
  // (only where the real sea is close by; inland it would be a puddle)
  wet=wet.filter(n=>{let a=0,b=0;for(let j=0;j<HH;j++)for(let i=0;i<HW;i++)if(Math.hypot(hx(i)-P[n].x,hz(j)-P[n].z)<105){b++;if(h[j*HW+i]<0)a++}return a/b>.14});
  if(wet.length){const ro=new Float32Array(HW*HH).fill(1e4);rp.forEach(p=>stamp(ro,p.x,p.z,40,0));for(const n of wet){const p=P[n];for(let j=0;j<HH;j++)for(let i=0;i<HW;i++){const x=hx(i),z=hz(j),d=Math.hypot(x-p.x,(z-p.z-8)*1.45);if(d>100)continue;const o=j*HW+i,v=ss(74,58,d+(no(x*.05+7,z*.05+3)-.5)*44)*ss(11,19,ro[o]+(no(x*.09,z*.09)-.5)*6);if(v>0)h[o]=Math.min(h[o],h[o]*(1-v)-13*v)}}}
  const hAt=(x,z)=>{const a=Math.max(0,Math.min(HW-1.001,(x+XW)/cs-.5)),b=Math.max(0,Math.min(HH-1.001,(z-ZA)/cs-.5)),i=a|0,j=b|0,u=a-i,v=b-j;return (h[j*HW+i]*(1-u)+h[j*HW+i+1]*u)*(1-v)+(h[(j+1)*HW+i]*(1-u)+h[(j+1)*HW+i+1]*u)*v};
  const dAt=(A,x,z)=>A[Math.max(0,Math.min(HH-1,Math.round((z-ZA)/cs-.5)))*HW+Math.max(0,Math.min(HW-1,Math.round((x+XW)/cs-.5)))];
  // 5. landmarks, hills, woods: never over a road or a stop
  const rpx=rp.map(p=>proj(c,p.x,9,p.z));
  const hitRoad=(a,g)=>{const l=a.l+(a.r-a.l)*.1-g,r=a.r-(a.r-a.l)*.1+g,t=a.t+(a.b-a.t)*.1,b=a.b+g;return rpx.some(q=>q[0]>l&&q[0]<r&&q[1]>t&&q[1]<b)};
  const free=(k,x,z,w,g,tr,land)=>{const y=hAt(x,z);if(land?y<5:(y>-13||hAt(x-w*.4,z)>-6||hAt(x+w*.4,z)>-6))return false;if(near(x,z,tr))return false;const a=rect(SPR[k],x,z,w,Math.max(0,y));return !(a.t<T-34&&a.l<W/2+190&&a.r>W/2-190&&!land)&&!hitDisc(a,g+3)&&!hitRoad(a,g)};
  const rx=()=>(R()*2-1)*Math.min(XW*.92,443*kx+190),rz=()=>-365+R()*(365+ZB-70);
  // nothing that could be taken for a stop: no camps, forts, villages or caves; the watchtower only in the far range
  for(const k of ['land1','land3','land5'].sort(()=>R()-.5))for(const w of [112,94,78,64]){let ok=0;for(let i=0;i<260&&!ok;i++){const x=rx(),z=rz(),a=proj(c,x,0,z);if(z<-250&&Math.abs(x-gap)<w*.6+60)continue;if(k=='land3'?z>-255:i<170&&w>70&&z<-265)continue;if(a[0]<w*.6||a[0]>W-w*.6||a[1]>H-12)continue;if(free(k,x,z,w,4,w*.5,1)){put(k,x,z,w,{});taken.push({x,z,r:w*.5});ok=1}}if(ok)break}
  const sea=of('sea'),ships=[];for(const k of ['sea0','sea2','sea1','sea3','sea5','sea4'])if(SPR[k])for(const w of k=='sea0'?[136,116,96,78]:[100,84,66,52]){let ok=0;for(let i=0;i<320&&!ok;i++){const gg=gulf.length&&i<200?gulf[i%gulf.length]:0,x=gg?gg.x+(R()-.5)*gg.r*1.3:(R()*2-1)*XW*.9,z=gg?gg.z+(R()-.3)*gg.r:rz(),a=proj(c,x,0,z);if(z<-170&&Math.abs(x-gap)<w*.5+75)continue;if(a[0]<w*.55||a[0]>W-w*.55||a[1]>H-14)continue;if(free(k,x,z,w,6,w*.7,0)){const e=put(k,x,z,w,{sea:1,bob:SPR[k].bob||0});taken.push({x,z,r:w*.75});ok=1;if(e.bob)ships.push(e)}}if(ok)break}
  // a whirlpool in one stretch of open water
  let whirl=null;for(const rr of web.whirl===0?[]:[62,50,40]){for(let i=0;i<400&&!whirl;i++){const g=gulf.length&&i<300?gulf[i%gulf.length]:0,x=g?g.x+(R()-.5)*g.r*1.6:(R()*2-1)*XW*.9,z=g?g.z+(R()-.5)*g.r*1.6:rz(),a=proj(c,x,0,z);if(a[0]<rr||a[0]>W-rr||a[1]>H-rr*.6||near(x,z,rr*.9))continue;
   if([0,1,2,3,4,5,6,7].every(q=>hAt(x+Math.cos(q*.785)*rr*1.1,z+Math.sin(q*.785)*rr*1.1)<-8)&&hAt(x,z)<-8&&!sprites.some(s=>s.z>z&&s.z-z<s.h&&Math.abs(s.x-x)<s.w*.5+rr*.8)){whirl={x,z,r:rr};taken.push({x,z,r:rr})}}if(whirl)break}
  // what the war left behind
  for(const k of ['fig2','fig4','fig2'])for(const w of [74,62,50,42]){let ok=0;for(let i=0;i<200&&!ok;i++){const x=rx(),z=rz(),a=proj(c,x,0,z);if(z<-290||a[0]<w*.5||a[0]>W-w*.5||a[1]>H-10)continue;if(free(k,x,z,w,2,w*.45,1)){put(k,x,z,w,{});taken.push({x,z,r:w*.45});ok=1}}if(ok)break}
  const hl=of('hill').filter(k=>k!='hill4');for(let i=0;i<520*opt.fill;i++){const k=hl[Math.floor(R()*hl.length)],x=rx(),z=rz(),w=34+R()*44;if(free(k,x,z,w,1,w*.42,1)){put(k,x,z,w,{});taken.push({x,z,r:w*.4})}}
  const tr=of('tree');for(let i=0;i<1500;i++){const sh=i%9==0,x=rx()*1.08,z=sh?-352-R()*45:rz(),g=sh?1:no(x*.012+50,z*.012+50);if(R()>ss(.36-.12*(opt.fill-1),.62-.12*(opt.fill-1),g)*.95+.05)continue;const k=tr[Math.floor(Math.max(0,Math.min(.999,no(x*.02+80,z*.02)*1.5-.25+(R()-.5)*.5))*tr.length)],w=SPR[k].r>1.3?13+R()*9:24+R()*20;if(z<-300&&Math.abs(x-gap)<70)continue;if(free(k,x,z,w,0,sh?-8:w*.3,1)){put(k,x,z,w,{sway:1});taken.push({x,z,r:w*.3})}}
  sprites.forEach(s=>{s.y=s.giant?-14:s.sea?0:Math.max(1,s.far?6:hAt(s.x,s.z))-(s.w>90?3:1)});sprites.sort((a,b)=>a.z-b.z);
  return {wet,gulf,whirl,disc,rpx,seed,kx,c,P,roads,sprites,h,HW,HH,XW,ZA,ZB,dist,dr,hAt,dAt,no,R,T,W,H}}
 return {build,fit,proj,PITCH,D,Z0,BEND,opt}})();
