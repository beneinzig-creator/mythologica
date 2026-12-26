/* The Hall of Portraits (hero select). Each hero hangs as a colossal oil painting in a room built for them; the arrows walk you
   to the next room. render(t,ta): t = time, ta = time since arriving. Layout: H = height of the room picture in px. */
window.Hall=function(root){
 const {cl,lerp,ss,rng,glow,cloud,weather}=WX,$=s=>root.querySelector(s);
 const HS=['ody','odin','wukong','thoth'],IW=2304,IH=1024;
 // per room: canvas corners in the 2304x1024 picture, plaque centre, fires [x%,y%,kind: 1 great fire, 0 candle, 2 lantern], what drifts in its air
 const ROOM={
  ody:{q:[[848,81],[1457,81],[1479,673],[826,673]],p:[50,81.8],f:[[24.2,45.9,1],[75.7,46.9,1],[3.5,52.5,0],[10,61.5,0],[96.7,52.5,0],[90,62,0],[21.5,63.8,0],[27.2,61,0],[29.7,63.8,0],[70.4,63.8,0],[72.7,61,0],[78.3,64.7,0]],air:'dust'},
  odin:{q:[[868,96],[1406,96],[1423,653],[852,653]],p:[49.4,80],f:[[25.2,46.3,1],[74.6,47,1],[1.8,41.6,0],[7,61,0],[98,41.6,0],[93,61,0]],air:'snow'},
  wukong:{q:[[870,82],[1435,82],[1453,649],[854,649]],p:[50.1,78],f:[[25.7,54.8,1],[75.4,54,1],[25.6,15.4,2],[75,15.4,2],[10.5,33.4,2],[89.3,33.4,2]],air:'petal'},
  thoth:{q:[[874,89],[1432,89],[1453,672],[851,672]],p:[50,82.2],f:[[24.5,47.5,1],[75.5,47.5,1],[8.2,63,0],[91.6,63,0]],air:'sand'}};
 // a 3D transform taking a w x h box onto a quad
 function homog(w,h,q){const s=[[0,0],[w,0],[w,h],[0,h]],A=[],B=[];for(let i=0;i<4;i++){const [x,y]=s[i],[u,v]=q[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);B.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);B.push(v)}
  for(let c=0;c<8;c++){let p=c;for(let r=c+1;r<8;r++)if(Math.abs(A[r][c])>Math.abs(A[p][c]))p=r;[A[c],A[p]]=[A[p],A[c]];[B[c],B[p]]=[B[p],B[c]];for(let r=0;r<8;r++)if(r!=c){const f=A[r][c]/A[c][c];for(let k=c;k<8;k++)A[r][k]-=f*A[c][k];B[r]-=f*B[c]}}
  const m=B.map((b,i)=>b/A[i][i]);return `matrix3d(${m[0]},${m[3]},0,${m[6]},${m[1]},${m[4]},0,${m[7]},0,0,1,0,${m[2]},${m[5]},0,1)`}
 const cam=$('.cam'),track=$('.track'),bays=HS.map(h=>$('.bay.b-'+h)),pics=bays.map(b=>b.querySelector('.pic')),PN=bays.map(b=>b.querySelector('.pnt')),IM=PN.map(p=>p.querySelector('img')),
  arL=$('.arr.l'),arR=$('.arr.r'),dim=$('.dim'),ui=$('.hui'),inf=HS.map(h=>$('.inf.i-'+h)),gc=$('canvas.fx'),b=gc.getContext('2d'),fgc=document.getElementById('hallfog'),fx=fgc.getContext('2d');
 let cur=0,prv=0,navAt=-99,now=0,dpr=1,W=0,H=0,key='',still=false,tall=false,top=0;
 function layout(){const w=innerWidth,h=innerHeight,k=w+'x'+h+'@'+(devicePixelRatio||1);if(k==key)return;key=k;
  dpr=Math.min(1.5,devicePixelRatio||1);W=w;tall=w/h<.95;
  // the whole frame must fit across; the room must cover the window, or on a tall window its upper part
  H=tall?Math.min(h*.72,w/.82):Math.max(h*1.06,w*IH/IW*1.02);top=tall?0:-(H-h)*(h<520?1:H>h*1.1?.7:.5);
  root.classList.toggle('tall',tall);root.classList.toggle('small',h<520||w<700);root.style.setProperty('--H',H.toFixed(1)+'px');root.style.setProperty('--top',top.toFixed(1)+'px');
  gc.width=Math.round(w*dpr);gc.height=Math.round(h*dpr);fgc.width=Math.round(w/3);fgc.height=Math.round(h/3);   // the smoke is all soft: a third of the size looks the same

  HS.forEach((hh,i)=>{PN[i].style.transform=homog(1000,1000,ROOM[hh].q.map(([x,y])=>[x/IH*H,y/IH*H]))})}
 function go(i){if(i<0||i>=HS.length||i==cur)return false;if(now-navAt<.5)return false;prv=cur;cur=i;navAt=now;info();return true}
 function info(){inf.forEach((e,i)=>e.classList.toggle('on',i==cur));arL.disabled=cur==0;arR.disabled=cur==HS.length-1}
 function render(t,ta){now=t;layout();
  const ar=still?1:ss(ta/6.5),k=still?1:ss((t-navAt)/1.7),pos=k>=1?cur:lerp(prv,cur,k),walk=still?0:Math.pow(Math.sin(Math.PI*cl((t-navAt)/1.7)),2);
  // out of the smoke, a slow step toward the wall; walking on, a slight step back and forth so it feels like moving, not sliding
  const sc=lerp(1.28,1,ar)*(1-.02*walk)+(still?0:.003*(1+Math.sin(t*.4)));
  cam.style.transform=`scale(${sc.toFixed(4)})`;track.style.transform=`translate3d(${(-pos*W).toFixed(2)}px,0,0)`;
  ui.style.opacity=(still?1:ss((ta-2.6)/1.4)).toFixed(3);ui.style.pointerEvents=still||ta>2.6?'auto':'none';
  const fl=1-ss((t-navAt-.1)/.8),dir=Math.sign(cur-prv);arL.style.setProperty('--f',(dir<0?fl:0).toFixed(3));arR.style.setProperty('--f',(dir>0?fl:0).toFixed(3));
  dim.style.opacity=(.86+(still?0:.05*(.6*Math.sin(t*7.3)+.4*Math.sin(t*11.9+1)))).toFixed(3);
  HS.forEach((h,i)=>{const v=Math.abs(i-pos)<1;bays[i].style.display=v?'block':'none';if(v)IM[i].style.transform=`translate3d(${(still?0:Math.sin(t*.19)*.4).toFixed(3)}%,0,0) scale(${(1.03+(still?0:.04*ss((i==cur?t-navAt-1:0)/14))).toFixed(4)})`});
  // the smoke we came through
  fx.setTransform(1,0,0,1,0,0);const wisp=still?0:ss((ta+2.6)/1.6)*(1-ss((ta-1)/2.4)),full=still?0:ss((ta+1.3)/1.1)*(1-ss((ta-.3)/2.8)),FW=fgc.width,FH=fgc.height;
  if(wisp>0||full>0){fgc.style.display='block';fx.clearRect(0,0,FW,FH);
   if(full>0){const G=fx.createRadialGradient(FW/2,FH/2,0,FW/2,FH/2,Math.max(FW,FH)*.75);G.addColorStop(0,`rgba(70,56,44,${full})`);G.addColorStop(.6,`rgba(40,30,24,${full})`);G.addColorStop(1,`rgba(14,10,8,${full})`);fx.fillStyle=G;fx.fillRect(0,0,FW,FH)}
   for(let i=0;i<60;i++){const sp=.3+rng(i,1)*.4,u=((ta+4)*sp*.3+rng(i,2))%1,an=rng(i,3)*6.283,d=Math.pow(u,2.4)*1.2;cloud(fx,FW*(.5+Math.cos(an)*d*.8),FH*(.5+Math.sin(an)*d*.65),(50+u*u*700+rng(i,4)*100)/3,wisp*.22*Math.sin(Math.PI*u),i%3?'110,100,92':'150,110,80')}
  }else fgc.style.display='none';
  b.setTransform(1,0,0,1,0,0);b.globalAlpha=1;b.clearRect(0,0,gc.width,gc.height);if(still)return;
  b.globalCompositeOperation='lighter';const u=Math.min(gc.width,gc.height),cx=W/2,cy=top+H*.92,PW=H*IW/IH;
  HS.forEach((h,i)=>{if(Math.abs(i-pos)>=1)return;
   // picture % -> canvas px, through the camera's scale about its origin
   const ox=(i-pos)*W+(W-PW)/2,X=x=>(cx+(ox+x/100*PW-cx)*sc)*dpr,Y=y=>(cy+(top+y/100*H-cy)*sc)*dpr,hu=H*sc*dpr;
   ROOM[h].f.forEach(([fx0,fy,kind],j)=>{const f=.75+.15*Math.sin(t*8+j*2+i)+.1*Math.sin(t*13.7+j+i*3),big=kind==1,x=X(fx0),y=Y(fy);if(x<-hu*.3||x>gc.width+hu*.3)return;
    if(kind==2)return glow(b,x,y,hu*.14,'255,70,40',.2*(.85+.15*Math.sin(t*1.3+j*2)));
    glow(b,x,y,hu*(big?.2:.06),'255,150,60',(big?.16:.1)*f);glow(b,x,y,hu*(big?.05:.018),'255,215,140',(big?.35:.22)*f);
    if(big)for(let s=0;s<10;s++){const kk=(t*(.4+rng(s+j*10,1)*.3)+rng(s+j*10,2))%1;glow(b,x+(rng(s,3)-.5)*hu*.03+Math.sin(t*2+s)*hu*.006*kk,y-kk*hu*.16,(1.2+rng(s,4)*1.4)*dpr,'255,170,80',.8*(1-kk))}});
   // the weather inside the painting, clipped to its canvas
   const q=ROOM[h].q.map(([x,y])=>[X(x/IW*100),Y(y/IH*100)]);b.save();b.beginPath();q.forEach(([x,y],j)=>j?b.lineTo(x,y):b.moveTo(x,y));b.closePath();b.clip();
   const l=q[3][0],r=q[2][0],tp=q[0][1],bt=q[3][1];weather(b,dpr,h,Math.max(0,i==cur?t-navAt:99)+i*7,(ix,iy)=>[l+ix*(r-l),tp+iy*(bt-tp)],(bt-tp)*1.4,.85);b.restore();
   air(ROOM[h].air,t,(i-pos)*gc.width,(1-Math.min(1,Math.abs(i-pos)))*ss((ta-1)/2))});
 }
 // the air of the room: it belongs to the room, so it slides away with it as you walk on
 function air(kind,t,ox,A){if(A<=0)return;const W=gc.width,HH=gc.height,M=Math.min(W,HH)/900;
  if(kind=='snow')for(let i=0;i<110;i++){const z=rng(i,5),k=(t*(.035+z*.06)+rng(i,2))%1,side=rng(i,6)<.5?rng(i,3)*.34:1-rng(i,3)*.34,x=(i%4?side:rng(i,3))+Math.sin(t*(.4+z*.5)+i)*.018+k*.03;glow(b,ox+x*W,(k*1.1-.05)*HH,(1.4+z*z*4.5)*M,'205,225,255',A*(.35+.4*z)*Math.min(1,(1-k)*5))}
  else if(kind=='sand')for(let i=0;i<70;i++){const z=rng(i,5),k=(t*(.02+z*.03)+rng(i,2))%1,x=k*1.2-.1,y=.35+rng(i,3)*.62+Math.sin(t*.5+i)*.02-k*.05,tw=.5+.5*Math.sin(t*(1+rng(i,7)*2)+i*2);glow(b,ox+x*W,y*HH,(1.2+z*2.4)*M,'255,214,130',A*.6*tw*Math.sin(Math.PI*k))}
  else if(kind=='petal'){b.globalCompositeOperation='source-over';for(let i=0;i<26;i++){const z=rng(i,5),k=(t*(.028+z*.03)+rng(i,2))%1,lf=i%2,x=(lf?.04+rng(i,3)*.2:.96-rng(i,3)*.2)+(lf?1:-1)*k*.12+Math.sin(t*.9+i)*.02,y=.3+k*.68,s=(4+z*7)*M,f=Math.cos(t*(1.1+z*1.4)+i);
    b.save();b.globalAlpha=A*.85*Math.min(1,k*8)*Math.min(1,(1-k)*5);b.translate(ox+x*W,y*HH);b.rotate(t*(.4+z*.6)+i);b.scale(Math.max(.15,Math.abs(f)),1);b.fillStyle=f>0?'#e9a3ad':'#b65a6b';b.beginPath();b.moveTo(0,-s);b.bezierCurveTo(s*.95,-s*.5,s*.6,s*.7,0,s);b.bezierCurveTo(-s*.6,s*.7,-s*.95,-s*.5,0,-s);b.fill();b.restore()}b.globalCompositeOperation='lighter'}
  else for(let i=0;i<40;i++){const k=(t*(.02+rng(i,1)*.03)+rng(i,2))%1,x=rng(i,3)+Math.sin(t*.3+i)*.02;glow(b,ox+x*W,(1-k)*HH,(1+rng(i,4)*1.5)*dpr,'255,200,140',A*.35*Math.sin(Math.PI*k))}}
 info();
 return {render,go,homog,view:()=>{layout();return {H,top}},quad:h=>ROOM[h].q,step:d=>go(cur+d),get cur(){return cur},get tall(){return tall},get hero(){return HS[cur]},set still(v){still=v},set at(i){cur=prv=i;navAt=-99;info()},ready:()=>Promise.all([...root.querySelectorAll('.b-'+HS[cur]+' img')].map(i=>i.decode().catch(()=>0)))};
};
