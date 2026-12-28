/* The four countries a run can be set in. All one land in one style; what changes is the outline of the coast and where you set out from.
   The game's own random web of stops and links is never changed. It is slid and shaken into the new outline until the roads lie well apart. */
const M3L=(()=>{
 const NAMES=['coast','headland','crescent','twobays'],CX=500,CY=360,AX=447,AY=327;
 const hash=web=>{let s=7;web.nodes.forEach(n=>{s=(Math.imul(s,31)+Math.round(n.x*7+n.y*13))|0});return s>>>0};
 const rng=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const ccw=(a,b,c)=>(c.y-a.y)*(b.x-a.x)-(b.y-a.y)*(c.x-a.x),X=(a,b,c,d)=>ccw(a,b,c)*ccw(a,b,d)<0&&ccw(c,d,a)*ccw(c,d,b)<0;
 // where the sea bites into the land: [x,y,rx,ry]
 const BITE=[[],[[965,700,250,200]],[[500,750,205,245]],[[25,250,185,125],[975,520,185,125]]];
 const box=p=>{p.x=Math.max(50,Math.min(950,p.x));p.y=Math.max(56,Math.min(672,p.y));return p};
 const slide=(a,b,k)=>{const r=Math.hypot(a,b);if(r>.97){a*=.97/r;b*=.97/r}const a1=(a+k)/(1+k*a);return [a1,b*Math.sqrt(Math.max(.02,1-a1*a1)/Math.max(.02,1-a*a))]};
 function bend(web,L,R){const fl=L&&R()<.5?-1:1,k=L==1?-(.62+R()*.12):L==2?(R()<.5?-1:1)*(.30+R()*.15):L==3?.55+R()*.12:0;
  return web.nodes.map(n=>{let a=(n.x-CX)/AX*fl,b=(n.y-CY)/AY;if(L==3)[b,a]=slide(b,a,k);else if(L)[a,b]=slide(a,b,k);return box({x:CX+a*AX+(R()-.5)*8,y:CY+b*AY+(R()-.5)*8})})}
 const near=q=>{let m=1e9;for(let i=0;i<q.length;i++)for(let j=i+1;j<q.length;j++)m=Math.min(m,Math.hypot(q[i].x-q[j].x,(q[i].y-q[j].y)*1.12));return m};
 const crossings=(q,E)=>{let n=0;for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const [a,b]=E[i],[c,d]=E[j];if(a!=c&&a!=d&&b!=c&&b!=d&&X(q[a],q[b],q[c],q[d]))n++}return n};
 const off=(p,A,B)=>{const vx=B.x-A.x,vy=B.y-A.y,t=Math.max(0,Math.min(1,((p.x-A.x)*vx+(p.y-A.y)*vy)/(vx*vx+vy*vy)));return [p.x-A.x-vx*t,p.y-A.y-vy*t]};
 // how much road runs side by side with another road, in steps of a sixth of a road
 const beside=(q,E)=>{let n=0;for(const [a,b] of E)for(const [c,d] of E){if(a==c&&b==d)continue;const A=q[a],B=q[b],C=q[c],Q=q[d],j=a==c||a==d?a:b==c||b==d?b:-1;if(j>=0){const u=q[a==j?b:a],v=q[c==j?d:c],J=q[j];if((u.x-J.x)*(v.x-J.x)+(u.y-J.y)*(v.y-J.y)<0)continue}const l=Math.hypot(B.x-A.x,B.y-A.y),m=Math.hypot(Q.x-C.x,Q.y-C.y);if(Math.abs((B.x-A.x)*(Q.x-C.x)+(B.y-A.y)*(Q.y-C.y))/l/m<.87)continue;for(let i=1;i<6;i++){const o=off({x:A.x+(B.x-A.x)*i/6,y:A.y+(B.y-A.y)*i/6},C,Q);if(Math.hypot(...o)<50)n++}}return n};
 function relax(q,E,L,adj,fl,LG=[]){const lg=(i,j)=>LG.some(e=>e[0]==i&&e[1]==j||e[1]==i&&e[0]==j);const mine=q.map((_,i)=>E.filter(e=>e[0]==i||e[1]==i)),cnt=i=>{let n=0;for(const [a,b] of mine[i])for(const [c,d] of E)if(a!=c&&a!=d&&b!=c&&b!=d&&X(q[a],q[b],q[c],q[d]))n++;return n};
  const B=BITE[L].map(([x,y,a,b])=>[fl<0?1000-x:x,y,a,b]);
  for(let it=0;it<260;it++){const D0=it<200?140:128;for(let i=0;i<q.length;i++){const p=q[i];let fx=0,fy=0;
    for(let j=0;j<q.length;j++)if(j!=i){const dx=p.x-q[j].x,dy=(p.y-q[j].y)*1.12,d=Math.hypot(dx,dy)||1,D=LG.length&&lg(i,j)?236:D0;if(d<D){const f=(D-d)/d*.30;fx+=dx*f;fy+=dy*f*.9}else if(d>(D==D0?200:270)&&adj[i].includes(j)){const f=(d-200)/d*.05;fx-=dx*f;fy-=dy*f}}
    // keep well off other people's roads
    for(const [a,b] of E)if(a!=i&&b!=i){const [dx,dy]=off(p,q[a],q[b]),d=Math.hypot(dx,dy)||1;if(d<70){const f=(70-d)/d*.14;fx+=dx*f;fy+=dy*f}}
    // two roads leaving one stop open out like a fork, they don't run on together
    for(const j of adj[i])for(const k of adj[j])if(k!=i){const ax=p.x-q[j].x,ay=p.y-q[j].y,bx=q[k].x-q[j].x,by=q[k].y-q[j].y,cr=bx*ay-by*ax,an=Math.abs(Math.atan2(cr,ax*bx+ay*by));if(an<.80){const f=(.80-an)*.10*(cr<0?-1:1);fx-=ay*f;fy+=ax*f}}
    for(const [x,y,a,b] of B){const gx=(p.x-x)/a,gy=(p.y-y)/b,g=Math.hypot(gx,gy)||.01;if(g<1){const f=(1-g)*.6/g;fx+=(p.x-x)*f;fy+=(p.y-y)*f}}
    const m=Math.hypot(fx,fy);if(m>14){fx*=14/m;fy*=14/m}const ox=p.x,oy=p.y,c0=cnt(i);p.x=ox+fx;p.y=oy+fy;box(p);if(cnt(i)>c0){p.x=ox;p.y=oy}}}
  return q}
 // best of several tries: no crossing roads, stops well apart, as few roads side by side as can be
 // a chest is only a little thing halfway along a road (n.on = the two stops it lies between): the land is laid out without it, with that road kept long
 function shape(web,L,sd){const ch=web.nodes.filter(n=>n.on);if(!ch.length)return shape0(web,L,sd);const c0=web.nodes.length-ch.length,E=web.edges.filter(e=>e[0]<c0&&e[1]<c0).concat(ch.map(n=>n.on)),N=web.nodes.slice(0,c0).map((n,i)=>({x:n.x,y:n.y,adj:n.adj.map(j=>{const c=web.nodes[j];return c.on?c.on[c.on[0]==i?1:0]:j})})),q=shape0({nodes:N,edges:E,long:ch.map(n=>n.on)},L,sd);
  for(const n of ch){const [a,b]=n.on;q.push({x:(q[a].x+q[b].x)/2,y:(q[a].y+q[b].y)/2})}return q}
 function shape0(web,L,sd){const R=rng(sd),adj=web.nodes.map(n=>n.adj);let best=null,bs=-1e9;
  for(let t=0;t<8;t++){const fl=L&&R()<.5?-1:1,q=relax(bend(web,L,R),web.edges,L,adj,fl,web.long),c=crossings(q,web.edges),n=near(q),bd=beside(q,web.edges),s=Math.min(n,112)-c*60-bd*5;if(s>bs){bs=s;best=q;best.c=c;best.n=n;best.b=bd}if(!c&&n>=108&&!bd)break}
  if(best.c&&L)return shape0(web,0,sd);best.L=L;return best}
 // which land this run gets: from the run's own web, never the same one twice running; kept with the save
 function pick(web){const f=/[?&]land=([0-3])/.exec(location.search);if(f)return web.lay=+f[1];if(web.lay>=0)return web.lay;let l=hash(web)%4;try{if(localStorage.getItem('myth_land')===String(l))l=(l+1+(hash(web)>>>8)%3)%4;localStorage.setItem('myth_land',l)}catch(e){}return web.lay=l}
 return {NAMES,hash,shape,pick,near,crossings,beside}})();
