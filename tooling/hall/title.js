/* The title screen: out of the forest, the four worlds under one sky, the name; a click flies into the smoke. */
window.HallTitle=function(){
const T=document.getElementById('ttl'),$=s=>T.querySelector(s);
const sky=$('.sky'),mid=$('.mid'),fore=$('.fore'),forest=$('.forest'),m1=$('.m1'),m2=$('.m2'),logo=$('.logo'),shine=$('.shine'),go=$('.go'),fade=$('.fade'),C=$('#mot'),g=C.getContext('2d');
const fire=$('.fire'),bolt=$('.bolt'),flash=$('.flash'),NC=$('#near'),ng=NC.getContext('2d');
const RG=(x0,y0,x1,y1,ax,ay,bend,flut)=>({rect:[x0,y0,x1,y1],anchor:[ax,ay],bend,flutter:flut});
const GL={sky:WindLayer($('#gsky'),HALLDIR+'sky.webp',{aurora:HALLDIR+'aurora.webp'}),
 mid:WindLayer($('#gmid'),HALLDIR+'mid.webp',{py:1,regions:[RG(.18,.02,.46,.37,.31,.40,.006,.0012),RG(.6,.6,1,.9,.8,.9,.012,.0015)]}),
 fore:WindLayer($('#gfore'),HALLDIR+'fore.webp',{regions:[RG(0,0,.48,.40,0,.24,.022,.0025),RG(.72,0,1,.46,1,.02,-.03,.0035),RG(.80,.33,1,.86,.9,.86,.035,.0025),RG(.15,.78,.85,1,.5,1,.03,.0015)]}),
 forest:WindLayer($('#gforest'),HALLDIR+'forest.webp',{regions:[RG(0,0,1,.34,.5,.45,.012,.003),RG(.52,.15,.80,.55,.66,.15,.04,.002),RG(.15,.1,.40,.45,.27,.1,.04,.002),RG(0,.75,1,1,.5,1,.02,.0015)]})};
const ready=Promise.all(Object.values(GL).map(l=>l.ready));
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,t)=>a+(b-a)*t;
const ss=t=>{t=cl(t);return t*t*t*(t*(t*6-15)+10)};
const rng=(i,k)=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};
const wind=t=>Math.sin(t*.8)+.45*Math.sin(t*1.9+1)+.2*Math.sin(t*4.3+2)+.35*Math.max(0,Math.sin(t*.23))**6*Math.sin(t*3.1);  // gusts
// lightning strikes: a few uneven flickers every so often
const STR=[4.2,10.6,15.1,21.9,27.4,33.8];
const strike=t=>{let v=0;for(const s of STR){const u=t-s;if(u<0||u>.7)continue;v=Math.max(v,(u<.06?u/.06:0)+(u>.11&&u<.16?.55:0)+(u>.22&&u<.42?1-(u-.22)/.2:0))}return cl(v)};
const FLY=8.5;
let W=0,H=0,dpr=1;function rs(){dpr=Math.min(1.25,devicePixelRatio||1);W=C.width=Math.round(innerWidth*dpr);H=C.height=Math.round(innerHeight*dpr);NC.width=W>>1;NC.height=H>>1}rs();addEventListener('resize',rs);
let mx=0,my=0,sx=0,sy=0,clickAt=null,last=null;
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});

function render(t,dt){
 last=t;
 const k=1-Math.exp(-dt*2);sx+=(mx-sx)*k;sy+=(my-sy)*k;
 const f=ss(t/FLY),o=clickAt==null?0:Math.pow(ss((t-clickAt)/4.4),1.7);
 // a steady camera: only a faint mouse parallax, no swaying
 const px=sx*.45*(1-o),py=sy*.45*(1-o);
 const L=(el,s,d,ty,op)=>{el.style.transform=`translate3d(${(-px*d*100).toFixed(3)}%,${(-py*d*60+ty).toFixed(3)}%,0) scale(${s.toFixed(4)})`;if(op!=null)el.style.opacity=op.toFixed(3)};
 L(sky,   lerp(.965,1,f)*lerp(1,1.18,o), .012, lerp(2,0,f));
 L(mid,   lerp(.94,1,f)*lerp(1,1.55,o),  .028, lerp(4,0,f), 1-ss((o-.25)/.5));
 L(fore,  lerp(.90,1,f)*lerp(1,2.6,o),   .055, lerp(6,0,f), 1-ss((o-.05)/.45));
 const fp=ss(t/(FLY*.95));L(forest,1+7*fp*fp*fp,.09,lerp(0,-4,fp),1-ss((t/FLY-.68)/.27));
 // wind: the GPU layers bend every branch from where it grows and flutter the leaves; the aurora flows
 const w=wind(t);
 GL.sky.draw(t,0,1);if(o<.74)GL.mid.draw(t,w*.8,0);else mid.style.display='none';if(o<.49)GL.fore.draw(t,w,0);else fore.style.display='none';if(t<FLY*.96)GL.forest.draw(t,w*1.1,0);else forest.style.display='none';
 // the Greek storm: a fire glow that flickers, and lightning
 fire.style.opacity=(.5+.16*Math.sin(t*3.1)+.1*Math.sin(t*7.3+1)+.07*Math.sin(t*12.9+2)).toFixed(3);
 const sk=strike(t);bolt.style.opacity=(sk*.95).toFixed(3);flash.style.opacity=(sk*.8).toFixed(3);
 const bi=STR.findIndex(s=>t>=s&&t<s+1);if(bi>=0){bolt.style.left=(44+rng(bi,9)*14).toFixed(2)+'%';bolt.style.transform=`scaleX(${rng(bi,8)<.5?-1:1})`}
 m1.style.transform=`translate3d(${(Math.sin(t*.05)*7-px*2).toFixed(3)}%,0,0)`;m1.style.opacity=(.5*(1-o)).toFixed(3);
 m2.style.transform=`translate3d(${(Math.sin(t*.037+2)*-8-px*4).toFixed(3)}%,0,0)`;m2.style.opacity=(.32*(1-o)).toFixed(3);
 const lg=ss((t-FLY*.62)/2.4);
 logo.style.opacity=(lg*(1-ss(o/.45))).toFixed(3);
 logo.style.transform=`translate(-50%,-50%) translate3d(${(-px*1.5).toFixed(2)}%,${(-py*1).toFixed(2)}%,0) scale(${(lerp(.92,1,lg)*lerp(1,1.12,o)).toFixed(4)})`;
 const sp=((t-FLY)%7+7)%7;shine.style.backgroundPosition=`${lerp(-150,150,ss(sp/2.8)).toFixed(2)}% 0`;shine.style.opacity=t>FLY?1:0;
 go.style.opacity=(ss((t-FLY-.6)/1.2)*(.55+.45*Math.cos((t-FLY)*2.3)**2)*(1-ss(o/.25))).toFixed(3);
 fade.style.opacity=(1-ss(t/1.6)).toFixed(3);
 parts(t,w,o,f);
}
// particles, each from its own place in the scene, at three depths (z: 0 far ... 1 near);
// near ones are bigger, faster and drawn on the blurred canvas in front of everything. Positions are pure functions of time.
function parts(t,w,o,f){
 const L=[g,ng];L.forEach(c=>{c.setTransform(c==ng?.5:1,0,0,c==ng?.5:1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H)});
 const show=1-o;if(show<=0)return;
 const glow=WX.glow;
 // fireflies inside the forest, gone once we are out of it
 const ff=(1-ss((t/FLY-.45)/.3))*ss(t/1.5);
 if(ff>0){g.globalCompositeOperation='lighter';for(let i=0;i<30;i++){const a=t*(.15+rng(i,1)*.2)+rng(i,2)*6.28,x=.5+(rng(i,3)-.5)*.9+Math.sin(a)*.04,y=.5+(rng(i,4)-.5)*.7+Math.cos(a*1.3)*.03,z=1+ss(t/FLY)*(1.5+rng(i,5)*2);
  const X=(.5+(x-.5)*z)*W,Y=(.5+(y-.5)*z)*H,bl=.5+.5*Math.sin(t*(1.5+rng(i,6)*2)+i);glow(g,X,Y,(5+bl*5)*dpr*z,'210,255,120',ff*(.25+.6*bl))}}
 const vis=ss((t-FLY*.55)/2)*show;if(vis<=0)return;
 // 1. embers thrown up by the burning Greek sky, behind the temple: they rise, curl in the wind, flicker and leave short trails
 const ember=(c,i,z)=>{const sp=(.05+rng(i,11)*.05)*(.6+z*.8),u=(t*sp+rng(i,12))%1;
   const pos=uu=>[(.03+rng(i,13)*.2+uu*(.10+z*.1)+Math.sin(t*1.3+i+uu*6)*.012*(1+z)+w*.006*uu)*W,(.5+rng(i,14)*.1-uu*(.55+z*.3))*H];
   const [x,y]=pos(u),[x0,y0]=pos(Math.max(0,u-.012*(1+z))),fl=.55+.45*Math.sin(t*(8+rng(i,15)*6)+i*2.1),a=vis*Math.sin(Math.PI*u)**.6*fl,r=(1+z*3.2+rng(i,16))*dpr;
   c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,120,30,${a*.45})`;c.lineWidth=r*.9;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x,y);c.stroke();
   glow(c,x,y,r*3.2,'255,140,40',a*.8);glow(c,x,y,r*1.1,'255,230,170',a)};
 for(let i=0;i<46;i++)ember(g,i,rng(i,10)*.6);
 for(let i=0;i<5;i++)ember(ng,100+i,.85+rng(i,17)*.15);
 // 2. sparks of green-gold light lifting off Yggdrasil's glowing heart and drifting up into its crown
 g.globalCompositeOperation='lighter';
 for(let i=0;i<30;i++){const sp=.03+rng(i,51)*.03,u=(t*sp+rng(i,52))%1,an=rng(i,53)*6.28,rad=.02+u*(.06+rng(i,54)*.05);
  const x=(.305+Math.cos(an)*rad+Math.sin(t*.9+i)*.006)*W,y=(.47+Math.sin(an)*rad*.6-u*.12)*H,pu=.5+.5*Math.sin(t*2.4+i*1.9),a=vis*Math.sin(Math.PI*u)*(.35+.65*pu);
  glow(g,x,y,(3+rng(i,55)*3)*dpr,i%3?'150,255,170':'255,225,140',a*.9)}
 // 3. blossom petals shaken loose from the branch on the right; they tumble (turning edge-on and back) and sail left on the wind
 const petal=(c,i,z)=>{const sp=(.025+rng(i,31)*.025)*(.7+z*.9),u=(t*sp+rng(i,32))%1;
   const x=(.86+rng(i,33)*.14-u*(.35+z*.35)+Math.sin(t*1.1+i)*.025-w*.012*u)*W,y=(.04+rng(i,34)*.28+u*(.7+z*.3))*H;
   const s=(2.6+z*7+rng(i,35)*1.5)*dpr,spin=t*(1.2+rng(i,36)*1.8)+i,fl=Math.cos(spin),rot=t*(.6+rng(i,37))+i;
   const a=vis*Math.min(1,u*8)*Math.min(1,(1-u)*4)*(.75+.25*Math.abs(fl));if(a<=.01)return;
   c.save();c.globalCompositeOperation='source-over';c.globalAlpha=a;c.translate(x,y);c.rotate(rot);c.scale(Math.max(.12,Math.abs(fl)),1);
   const G=c.createLinearGradient(0,-s,0,s);G.addColorStop(0,fl>0?'#ffd9e0':'#f3a3b6');G.addColorStop(1,fl>0?'#e2708a':'#b94a66');c.fillStyle=G;
   c.beginPath();c.moveTo(0,-s);c.bezierCurveTo(s*.95,-s*.55,s*.6,s*.7,0,s);c.bezierCurveTo(-s*.6,s*.7,-s*.95,-s*.55,0,-s);c.fill();c.restore()};
 for(let i=0;i<20;i++)petal(g,i,rng(i,30)*.55);
 for(let i=0;i<6;i++)petal(ng,200+i,.8+rng(i,38)*.2);
 // 4. sand blown off the dunes by the pyramids, with a few grains catching the light
 g.globalCompositeOperation='source-over';
 for(let i=0;i<5;i++){const u=(t*.04+rng(i,61))%1,x=(.68+u*.22)*W,y=(.6+rng(i,62)*.06)*H,a=vis*.12*Math.sin(Math.PI*u);
  const G=g.createRadialGradient(x,y,0,x,y,90*dpr);G.addColorStop(0,`rgba(214,170,100,${a})`);G.addColorStop(1,'rgba(214,170,100,0)');g.save();g.translate(x,y);g.scale(2.6,.5);g.translate(-x,-y);g.fillStyle=G;g.fillRect(x-90*dpr,y-90*dpr,180*dpr,180*dpr);g.restore()}
 g.globalCompositeOperation='lighter';
 for(let i=0;i<26;i++){const sp=.03+rng(i,41)*.03,u=(t*sp+rng(i,42))%1,x=(.66+rng(i,43)*.3+u*.12)*W,y=(.6+rng(i,44)*.1-u*.05+Math.sin(t*1.5+i)*.006)*H,tw=Math.max(0,Math.sin(t*(2+rng(i,46)*3)+i*2.3))**4;
  const a=vis*Math.sin(Math.PI*u),r=(1.2+rng(i,45)*1.2)*dpr;glow(g,x,y,r*2,'240,205,120',a*.55);
  if(tw>.05){g.strokeStyle=`rgba(255,240,200,${a*tw})`;g.lineWidth=1*dpr;g.beginPath();g.moveTo(x-r*4*tw,y);g.lineTo(x+r*4*tw,y);g.moveTo(x,y-r*4*tw);g.lineTo(x,y+r*4*tw);g.stroke()}}
 g.globalCompositeOperation='source-over'}

return {ready,render,FLY,click(t){if(clickAt==null)clickAt=t},get clickAt(){return clickAt},
 free(){for(const c of T.querySelectorAll('canvas.gl'))try{c.getContext('webgl').getExtension('WEBGL_lose_context').loseContext()}catch(e){}T.remove()}};
};
