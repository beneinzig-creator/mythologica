/* ---------- after the win: prestige, still at the table ----------
   Put into TFT by patch_table.py, so it uses the table's own cards, props and movements.
   The foe lies beaten, his cards burn away, your hand goes back to your library, and your survivors come to the middle.
   Before each lie its upgrades, written on strips of papyrus: the one you pick stays with the card, the other burns.
   The game's own click does the picking (data-k) and the going on (data-b="next"). */
const SPX=772,SPW=1050;let GL=null;
const spSlot=n=>Math.min(236,SPW/Math.max(1,n)),spX=(i,n)=>SPX+(i-(n-1)/2)*spSlot(n);
// where a survivor lies; under the pointer it comes up and grows away from its strips
function spRest(u,s){const L=s.order.pb,n=L.length,i=L.indexOf(u),q=tab(spX(i,n),500),w=Math.min(158,spSlot(n)-20)/q.k,up=hov&&hov.u==u;
 return up?{x:q.x,s:q.s-w*.085,z:20,rx:0,ry:0,rz:0,w:w*1.12,so:.9,br:1}:{x:q.x,s:q.s,z:3,rx:0,ry:0,rz:((u*37)%5-2)*.5,w,so:.9,br:1}}
/* a strip lies in the table's plane like everything else */
function slip(txt_,X,Y,W,attr){const q=tab(X,Y),e=document.createElement('button');e.type='button';e.className='slp';for(const a in attr)e.setAttribute(a,attr[a]);e.innerHTML='<i></i><span></span><b></b>';e.children[1].textContent=txt_;paper(e.firstChild,DIR+'slip.webp');GL.box.appendChild(e);
 const o={e,x:q.x,s:q.s,z:1.5,rz:((X*7+Y*3)%5-2)*.55,k:W/q.k/360,o:0,g:0,X,Y};o.go=()=>{e.style.transform=`translate3d(${o.x}px,${o.s}px,${o.z}px) rotateZ(${o.rz}deg) scale(${o.k})`;e.style.opacity=o.o;e.lastChild.style.opacity=o.g};o.go();
 // the longest names are written smaller, on two lines if need be
 const t=e.children[1];for(let f=44;f>24&&(t.scrollWidth>t.clientWidth||t.offsetHeight>84);f-=2)t.style.fontSize=f+'px';return o}
const spTo=(o,d,v,ease,delay)=>gsap.to(o,{...v,duration:still()?.001:d,delay:still()?0:delay||0,ease:ease||'power2.out',onUpdate:o.go,overwrite:'auto'});
const spLay=(o,delay)=>{const s=o.s;o.s=s+70;o.z=60;o.go();spTo(o,.34,{s,z:1.5,o:1},'power2.out',delay)};
const spBurn=o=>{o.e.classList.add('gone');o.e.disabled=true;spTo(o,.22,{g:1,z:20});if(!still()){fx.push({t:clock,d:1,n:22,x:o.X,y:o.Y-6,v:60,up:90,f:80});wake(1.2)}gsap.to(o,{o:0,duration:still()?.001:.34,delay:still()?0:.24,onUpdate:o.go,onComplete:()=>o.e.remove()})};
/* the table is cleared and the survivors step forward */
function spoils(S){const pb=new Map((G.kl||[]).map((x,i)=>[x.c.u,i])),z=new Map(),kl=G.kl||[],n=kl.length;hov=null;R.classList.add('glory');gsap.to(stone.e,{opacity:0,duration:.4});R.classList.remove('holds');
 GL={S:0,box:document.createElement('div'),sl:[],k:kl.map(x=>x.d)};GL.box.className='ko slps';plane.appendChild(GL.box);
 let q=0;for(const k of[...C.values()]){if(k.gone||k.zone=='pg'||k.zone=='eg')continue;if(pb.has(k.u))continue;const a=.03*q++;
  if(k.side=='p'&&k.zone=='ph'){k.e.classList.remove('hot','t-can','t-dim','t-pick');const key=k.u;to(k,a,.42,{x:DP.x,s:DP.s,z:26,rx:0,ry:180,rz:0,w:DP.w});call(a+.46,()=>{if(C.get(key)===k)kill(k)})}else gone(k,a)}
 if(q)snd('slide');call(.5,()=>{thick(deckP,S.d+S.order.ph.length)});
 for(const [u,it] of S.z)if(it.zone=='pg'||it.zone=='eg')z.set(u,it);
 kl.forEach((x,i)=>{const w=S.z.get(x.c.u);z.set(x.c.u,{...w,zone:'pb',side:'p',on:0,st:'',cls:'',tap:false,def:false,fl:false,dmg:0,html:card(x.c,'k:'+i)})});
 const s2=GL.S={...S,z,gl:1,cmb:null,mode:0,sel:[],rv:0,end:'',order:{ph:[],eh:[],eb:[],pb:kl.map(x=>x.c.u)}};last=s2;
 for(const x of kl){const u=x.c.u,it=z.get(u);let k=C.get(u);if(!k){k=mkCard(u,'p');const r=spRest(u,s2);Object.assign(k,{x:r.x,s:r.s+60,z:80,ry:0,w:r.w,o:0})}dress(k,it);const r=spRest(u,s2);setHome(k,r);mv(k,.25+pb.get(u)*.06,.55,{...r,o:1},70)}
 // what is written on the cloth where his cards lay
 const h=GL.hd=document.createElement('div'),p=tab(SPX,338);h.className='won';h.innerHTML='<div>Victory</div><p></p>';h.lastChild.textContent=n?n>1?'Choose one prestige for each survivor':'Choose one prestige for your survivor':'No survivors earned glory';h.style.transform=`translate3d(${p.x}px,${p.s}px,.6px) scale(${1/p.k})`;GL.box.appendChild(h);
 if(!still())gsap.from(h,{opacity:0,duration:.6,delay:.35});snd('win');
 kl.forEach((x,i)=>{const W=Math.min(206,spSlot(n)-8);GL.sl[i]=x.o.map((o,j)=>{const l=slip(koLabel(o,x.c),spX(i,n),662+j*64,W,{'data-k':i+':'+j});spLay(l,.7+i*.07+j*.05);return l})});
 GL.nx=slip('Continue',SPX,826,196,{'data-b':'next'});GL.nx.e.classList.add('nx');spLay(GL.nx,.8+n*.07);
 say(s2);ask='';askB=[];write();props(s2);{const b=bell.e;b.classList.add('use');b.classList.remove('off');b.dataset.b='next';b.dataset.stip='Continue';b.setAttribute('role','button');b.setAttribute('aria-label','Continue')}wake(2.4);kl.forEach((x,i)=>x.d&&spTake(i,1))}
/* one is chosen: its strip slides under the card's foot and stays, the other burns */
function spTake(i,quick){const x=G.kl[i],L=GL.sl[i],j=x.d-1,o=L[j],u=x.c.u,k=C.get(u),n=G.kl.length;GL.k[i]=x.d;L.forEach((l,q)=>{if(q!=j)spBurn(l)});if(!o)return;o.e.disabled=true;o.e.classList.add('took');o.e.removeAttribute('data-k');
 const q=tab(spX(i,n),652);spTo(o,.34,{x:q.x,s:q.s,z:2.5,rz:0,k:o.k*1.04},'power2.inOut',.12);
 if(k&&!quick){to(k,.1,.22,{gl:.75});to(k,.36,.5,{gl:0});const p=scr(k.x,k.s);call(.3,()=>{if(!still())fx.push({t:clock,d:.9,n:26,x:p[0],y:p[1]+70,v:80,up:70,f:120});snd('chime')})}wake(1.6)}
function spAfter(){if(!GL||G.phase!='kleos')return;G.kl.forEach((x,i)=>{if(x.d&&!GL.k[i])spTake(i)})}
// the evening ends in the dark, then the road goes on
function spNext(){if(GL.out)return;GL.out=1;snd('thud');R.classList.add('holds');noScroll();const go=()=>{if(T.on&&GL&&G.phase=='kleos')bt('next')};if(still())return go();to($('.cv'),0,.34,{opacity:1},'power1.in');gsap.delayedCall(.36,go)}
// what a strip means is told on a scroll under that card's strips, never over the card or the other choice
addEventListener('pointerover',e=>{const b=T.on&&GL&&e.target.closest&&e.target.closest('#tt .slp[data-k]'),tp=b&&document.getElementById('kotip');if(!tp)return;const L=GL.sl[+b.dataset.k.split(':')[0]].map(o=>o.e.getBoundingClientRect()),x=(L[0].left+L[0].right)/2,y=Math.max(...L.map(r=>r.bottom))+10;
 tp.style.left=Math.round(Math.min(Math.max(8,x-tp.offsetWidth/2),innerWidth-tp.offsetWidth-8))+'px';tp.style.top=Math.round(Math.min(y,innerHeight-tp.offsetHeight-8))+'px'});
function spClear(){if(GL){GL.sl.flat().concat(GL.nx||[]).forEach(o=>gsap.killTweensOf(o));GL.box.remove();GL=null}if(R){R.classList.remove('glory');gsap.killTweensOf(stone.e);stone.e.style.opacity=''}}
