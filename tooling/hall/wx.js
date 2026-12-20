/* shared: helpers and the quiet weather inside each hero painting */
window.WX=(()=>{const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*cl(t,-9,9),ss=t=>{t=cl(t);return t*t*t*(t*(t*6-15)+10)},eo=t=>{t=cl(t);return 1-Math.pow(1-t,3)};
 const rng=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
 // a soft dot: one cached sprite per colour, drawn at any size and strength (a gradient per particle was too slow live)
 const SP={},spr=col=>{let o=SP[col];if(!o){o=SP[col]=document.createElement('canvas');o.width=o.height=128;const x=o.getContext('2d'),G=x.createRadialGradient(64,64,0,64,64,64);G.addColorStop(0,`rgba(${col},1)`);G.addColorStop(.4,`rgba(${col},.4)`);G.addColorStop(1,`rgba(${col},0)`);x.fillStyle=G;x.fillRect(0,0,128,128)}return o};
 const glow=(c,x,y,r,col,al)=>{if(al<=.003||r<=0)return;const g=c.globalAlpha;c.globalAlpha=g*Math.min(1,al);c.drawImage(spr(col),x-r,y-r,2*r,2*r);c.globalAlpha=g};
 const cloud=(c,x,y,r,al,col)=>{for(let k=0;k<5;k++)glow(c,x+Math.cos(k*1.3)*r*.45,y+Math.sin(k*2.1)*r*.25,r*(.55+.1*k),col,al)};
 let b,dpr;
 function weather(ctx,dp,h,v,P,u,a){b=ctx;dpr=dp;const T=v;
  if(h=='ody'){ // sea spray blowing across the rocks, the break of light in the storm breathing
   {const [x,y]=P(.62,.17);glow(b,x,y,u*.12,'255,236,190',a*(.16+.08*Math.sin(T*.6)))}
   for(let i=0;i<70;i++){const k=(T*(.05+rng(i,1)*.06)+rng(i,2))%1,[x,y]=P(-.05+k*1.1,.45+rng(i,3)*.55-k*.08+.02*Math.sin(T+i));glow(b,x,y,(1+rng(i,4)*2.2)*dpr,'225,240,240',a*.55*Math.sin(Math.PI*k))}
   for(let i=0;i<5;i++){const k=(T*.025+rng(i,5))%1,[x,y]=P(-.2+k*1.4,.62+rng(i,6)*.3);cloud(b,x,y,u*(.08+rng(i,7)*.06),a*.05*Math.sin(Math.PI*k),'215,225,230')}}
  if(h=='odin'){ // snow driving across the field, the red glow low in the sky smouldering
   {const [x,y]=P(.9,.28);glow(b,x,y,u*.1,'255,90,50',a*(.18+.1*Math.sin(T*.9)+.05*Math.sin(T*2.3)))}
   for(let i=0;i<110;i++){const sp=.05+rng(i,1)*.07,k=(T*sp+rng(i,2))%1,[x,y]=P(rng(i,3)*1.2-.1-k*.25+.015*Math.sin(T*1.3+i),k*1.05-.03);glow(b,x,y,(.8+rng(i,4)*2)*dpr*(rng(i,5)<.15?1.8:1),'235,240,250',a*.7*Math.min(1,Math.sin(Math.PI*k)*3))}}
  if(h=='wukong'){ // mist rolling round the crag, petals drifting, the waterfall's shimmer
   for(let i=0;i<7;i++){const k=(T*.02+rng(i,1))%1,[x,y]=P(lerp(1.15,-.2,k),.55+rng(i,2)*.45);cloud(b,x,y,u*(.09+rng(i,3)*.07),a*.07*Math.sin(Math.PI*k),'255,240,225')}
   for(let i=0;i<22;i++){const k=(T*(.03+rng(i,4)*.03)+rng(i,5))%1,[x,y]=P(lerp(1.05,-.05,k)+.03*Math.sin(T*.8+i*2),rng(i,6)*.7+k*.25);glow(b,x,y,(1.6+rng(i,7)*1.6)*dpr,'255,180,170',a*.6*Math.sin(Math.PI*k))}
   for(let i=0;i<12;i++){const k=(T*.5+rng(i,8))%1,[x,y]=P(.8+rng(i,9)*.04,.62+k*.18);glow(b,x,y,u*.008,'255,255,250',a*.35*Math.sin(Math.PI*k))}}
  if(h=='thoth'){ // the moon and the disc breathe, the lamps flicker, gold dust rises through the hall
   {const [x,y]=P(.89,.32);glow(b,x,y,u*.09,'215,228,255',a*(.22+.08*Math.sin(T*.5)))}
   {const [x,y]=P(.5,.06);glow(b,x,y,u*.07,'225,232,255',a*(.16+.07*Math.sin(T*.7+1)))}
   for(const [lx,ly,ph] of [[.26,.62,0],[.31,.73,1.7],[.72,.74,3.1],[.97,.71,4.2]]){const fl=.6+.25*Math.sin(T*7+ph)+.15*Math.sin(T*11.3+ph*2);const [x,y]=P(lx,ly);glow(b,x,y,u*.04,'255,190,90',a*.35*fl)}
   for(let i=0;i<30;i++){const k=(T*(.03+rng(i,1)*.03)+rng(i,2))%1,[x,y]=P(rng(i,3)+.02*Math.sin(T*.7+i),1-k*.9);glow(b,x,y,(1+rng(i,4)*1.6)*dpr,'255,215,140',a*.5*Math.sin(Math.PI*k))}}
 }
 return {cl,lerp,ss,eo,rng,glow,cloud,weather}})();
