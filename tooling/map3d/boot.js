try{const st=document.createElement('style');st.id='m3css';st.textContent=/*CSS*/''/*CSS*/;document.head.appendChild(st)}catch(e){}
/* after every draw of the map, the land goes in under the buttons */
{const r0=render;render=function(){const o=r0.apply(this,arguments);try{M3V.show()}catch(e){}return o}}
try{addEventListener('resize',()=>setTimeout(()=>{try{if(G&&G.phase=='map')M3V.show()}catch(e){}},40))}catch(e){}
/* fetch the art while the player is still drafting, so the first map opens on it */
{const n0=newRun;newRun=function(){try{M3V.pre(typeof CH=='undefined'?'ody':CH)}catch(e){}return n0.apply(this,arguments)}}
{const g0=goNode;goNode=function(id){const me=this,a=arguments;try{if(M3V.busy)return;const cu=G&&G.web&&G.web.nodes[G.pos];if(G.phase=='map'&&cu&&id!==G.pos&&cu.adj.includes(id)&&M3V.travel(id,()=>g0.apply(me,a)))return}catch(e){}return g0.apply(me,a)}}
try{window.__m3=M3V}catch(e){}
/* Odin's land is wide enough that you see part of it at a time: deal the same foes and the same kinds of place far from each other */
{const g1=genWeb;genWeb=function(){const w=g1.apply(this,arguments);try{if(typeof RLM!='function'||!/^(ody|odin|wukong)$/.test(RLM()))return w;const N=w.nodes,d=(a,b)=>Math.hypot(a.x-b.x,(a.y-b.y)*1.2);
 for(const [set,key] of [[N.filter(n=>n.t=='fight'&&!n.el),'o'],[N.filter(n=>n.t!='fight'&&n.t!='start'&&!n.el&&['camp','craft','altar'].includes(n.t)),'t']]){const near=(n,v)=>set.reduce((s,m)=>m!==n&&m[key]===v?s+Math.pow(190/d(n,m),4):s,0);
  for(let r=0,go=1;r<30&&go;r++){go=0;for(let i=0;i<set.length;i++)for(let j=i+1;j<set.length;j++){const a=set[i],b=set[j],x=a[key],y=b[key];if(x===y)continue;const q=near(a,x)+near(b,y);a[key]=y;b[key]=x;if(near(a,y)+near(b,x)<q-1e-6)go=1;else{a[key]=x;b[key]=y}}}}}catch(e){}return w}}
/* the hover scroll opens on the far side of the stop from your piece (Ben): moving right, it sits to the right; moving up, above; so the way between you and it stays clear */
try{document.addEventListener('mouseover',e=>{try{const H=document.documentElement;if(!H.classList.contains('m3on')||H.classList.contains('ph'))return;const wn=e.target&&e.target.closest&&e.target.closest('.mapfull .wn');if(!wn||wn.contains(e.relatedTarget))return;const t=wn.querySelector('.tipx');if(!t)return;
 const S=(k,v)=>t.style.setProperty(k,v,'important');['left','top','right','bottom','transform'].forEach(k=>t.style.removeProperty(k));
 const b=wn.getBoundingClientRect(),cu=document.querySelector('.mapfull .wn.cur'),a=cu?cu.getBoundingClientRect():b,r0=t.getBoundingClientRect();if(!r0.width)return;
 const sc=r0.width/(t.offsetWidth||r0.width)||1,w=r0.width,h=r0.height,bx=b.left+b.width/2,by=b.top+b.height/2,dx=bx-(a.left+a.width/2),dy=by-(a.top+a.height/2),M=10;
 const hd=document.querySelector('.mapfull>.mhd'),hr=hd?hd.getBoundingClientRect():null;
 // where each side would put the box on screen, then the first that fits, starting with the side away from the piece
 const at={r:[bx+56,by-h/2],l:[bx-56-w,by-h/2],u:[bx-w/2,by-96-h],d:[bx-w/2,by+44]},hz=Math.abs(dx)>=Math.abs(dy)*.8,
  pref=cu===wn||(!dx&&!dy)?(bx<innerWidth/2?['r','l','u','d']:['l','r','u','d']):hz?(dx>0?['r','u','d','l']:['l','u','d','r']):(dy<0?['u','r','l','d']:['d','r','l','u']);
 const fr=/^(ody|odin|wukong)$/.test(H.dataset.m3r),ms=fr?Math.max(.35,parseFloat(wn.style.getPropertyValue('--m3s'))||1):1;if(fr){at.r=[bx+26+74*ms,by-h/2-40*ms];at.l=[bx-26-74*ms-w,by-h/2-40*ms];at.u=[bx-w/2,b.bottom-178*ms-h];at.d=[bx-w/2,b.bottom+16]}
 const clash=(x,y)=>hr&&x<hr.right+20&&x+w>hr.left-20&&y<hr.bottom+16;
 if(fr&&hr)for(const k of ['r','l'])if(clash(...at[k]))at[k][1]=hr.bottom+17;
 const pc=cu&&cu!==wn?(fr?[a.left-80,a.bottom-165,a.right+80,a.bottom+30]:[a.left-40,a.top-110,a.right+40,a.bottom+20]):null,onp=(x,y)=>pc&&x<pc[2]&&x+w>pc[0]&&y<pc[3]&&y+h>pc[1];
 const fits=([x,y])=>x>=M&&y>=M&&x+w<=innerWidth-M&&y+h<=innerHeight-M&&!clash(x,y)&&!onp(x,y);
 const all=pref.concat(['r','l','u','d'].filter(s=>!pref.includes(s))),cl=([x,y])=>[Math.max(M,Math.min(innerWidth-M-w,x)),Math.max(M,Math.min(innerHeight-M-h,y))],ov=(x,y,q)=>x<q[2]&&x+w>q[0]&&y<q[3]&&y+h>q[1],me=[bx-30,by-30,bx+30,by+30];let k=all[0],x=0,y=0,best=1e9;all.forEach((sd,o)=>{const p=at[sd],[cx,cy]=cl(p),sc2=(clash(cx,cy)?1e4:0)+(ov(cx,cy,me)?1e3:0)+(onp(cx,cy)?100:0)+(fits(p)?0:10)+o;if(sc2<best){best=sc2;k=sd;x=cx;y=cy}});
 t.dataset.side=k;S('left',((x-b.left)/sc).toFixed(1)+'px');S('top',((y-b.top)/sc).toFixed(1)+'px');S('right','auto');S('bottom','auto');S('transform','none');S('margin','0');
 // a relief land drifts with the mouse and carries the scroll along: hold it inside the window while the view settles
 if(/^(ody|odin|wukong)$/.test(H.dataset.m3r)){const t1=performance.now()+2200,hold=()=>{if(performance.now()>t1||!wn.isConnected||!wn.matches(':hover'))return;const r=t.getBoundingClientRect(),q=(lo,hi,v)=>lo<6?6-lo:hi>v-6?v-6-hi:0,ex=q(r.left,r.right,innerWidth),ey=q(r.top,r.bottom,innerHeight);if(r.width&&ex)S('left',(parseFloat(t.style.left)+ex/sc).toFixed(1)+'px');if(r.width&&ey)S('top',(parseFloat(t.style.top)+ey/sc).toFixed(1)+'px');requestAnimationFrame(hold)};requestAnimationFrame(hold)}}catch(err){}},true)}catch(e){}
