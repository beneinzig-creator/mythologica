# patch_firstwheel (Ben, 2026-12-27): the wheel that shows who goes first, one per hero. The rule is patch_firstturn.py; this only
# plays the result it is given: ftSpin(odds, winner). The split is drawn from the number, never painted. See FIRST-WHEEL.md.
_FW_JS=r"""
/* ---- patch_firstwheel ---- */
/* c: centre, i/o: inner and outer edge of the plain field, h: height; all as parts of the picture's width.
   lit/dark: how the two sides are coloured. needle: the pointer turns over a still wheel */
const FWH={
 ody:{c:[0.4997,0.4951],i:0.1921,o:0.3824,h:1.004,lit:.5,dark:'#050302c4',ptr:[.236*.66,.36],fade:1},
 odin:{c:[0.499,0.4964],i:0.2169,o:0.3675,h:1.002,lit:.5,dark:'#060303cc',ptr:[.0616,.38]},
 wukong:{c:[0.5043,0.4979],i:0.1657,o:0.3819,h:1.002,lit:.5,dark:'#080204cc',ptr:[0,.60],needle:.43},
 thoth:{c:[0.5002,0.4997],i:0.1443,o:0.4076,h:1.003,lit:.16,dark:'#050a24dc',ptr:[0,.34]}};
const FWD={in:170,read:200,spin:1250,hold:950,out:140,turns:3};          /* milliseconds, and full turns */
const fwArt=(h,p)=>'art/game/first/'+h+'_'+p+'.webp',fwSeen={};
function fwLoad(h){return fwSeen[h]=fwSeen[h]||Promise.all(['wheel','ptr','p','e'].map(p=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=fwArt(h,p);fwSeen['_'+h+p]=i})))}
if(typeof Image!='undefined'&&typeof document!='undefined'&&document.body&&document.body.animate){
/* fetch this hero's wheel while the map is open, so the first fight doesn't wait for it */
{const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(G&&!G.tut&&!G.hs&&FWH[G.ch]&&!fwSeen[G.ch]&&G.phase=='map')setTimeout(fwLoad,900,G.ch)}catch(e){}return x}}
window.ftSpin=async function(odds,win){
 const g=G,h=FWH[g.ch]?g.ch:'ody',W=FWH[h],esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'),still=document.documentElement.classList.contains('rmo')||matchMedia('(prefers-reduced-motion:reduce)').matches;
 odds=Math.max(0,Math.min(100,Math.round(odds)));await Promise.race([fwLoad(h),new Promise(r=>setTimeout(r,1500))]);if(G!==g)return;
 const A=odds*3.6,S=-A/2,both=odds>0&&odds<100,m=(W.i+W.o)/2,pc=v=>(v*100).toFixed(3)+'%',c=W.c,el=document.createElement('div');el.id='ftw';el.className='h-'+h+(W.needle?' fwnd':'');el.setAttribute('role','status');
 const ring=`left:${pc(c[0]-W.o)};top:${pc((c[1]*W.h-W.o)/W.h)};width:${pc(2*W.o)};aspect-ratio:1;--m:radial-gradient(circle closest-side,#0000 ${pc(W.i/W.o)},#000 calc(${pc(W.i/W.o)} + 1px),#000 calc(100% - 1px),#0000)`;
 const cone=(p,q)=>both?`conic-gradient(from ${S}deg,${p} ${A}deg,${q} ${A}deg)`:odds?p.includes('g')?p:`linear-gradient(${p},${p})`:`linear-gradient(${q},${q})`;
 const mods=(g.ftu||[]).filter(x=>x.t).slice(-3).map(x=>`<p><b class="${x.n<0?'fwdn':'fwup'}">${x.n<0?'\u2212':'+'}${Math.abs(x.n)}</b> ${esc(x.t)}</p>`).join('');
 const lab=(k,v)=>`<div class="fwlb ${k}"><img src="${fwArt(h,k)}" alt=""><b>${v}%</b></div>`;
 el.innerHTML=`<div class="fwst" style="--h:${W.h}"><div class="fwwl"><div class="fwds"><img class="fwfc" src="${fwArt(h,'wheel')}" alt=""><i class="fwlt" style="${ring};background:${cone('#c4b8aa','#0000')};opacity:${W.lit}"></i><i class="fwdk" style="${ring};background:repeating-linear-gradient(45deg,#c9402a2e 0 3px,#0000 3px 11px),linear-gradient(${W.dark},${W.dark});--n:${cone('#0000','#000')}"></i>${both?`<i class="fwln" style="${ring};background:conic-gradient(from ${S-.7}deg,#f3cf7a 1.4deg,#0000 1.4deg ${A}deg,#f3cf7a ${A}deg ${A+1.4}deg,#0000 0)"></i>`:''}<i class="fwno" style="${ring}"></i></div>`+
  (W.needle?'':`<img class="fwhb" src="${fwArt(h,'wheel')}" alt="" style="clip-path:circle(${pc(W.i-.004)} at ${pc(c[0])} ${pc(c[1])})">`)+`<img class="fwpt${W.fade?' fwfd':''}" src="${fwArt(h,'ptr')}" alt="">${odds?lab('p',odds):''}${odds<100?lab('e',100-odds):''}</div></div><div class="fwtx2"><h2>Who goes first?</h2><div class="fwsb">${mods}</div></div>`;
 document.body.appendChild(el);const q=s=>el.querySelector(s),wl=q('.fwwl'),ds=q('.fwds'),pt=q('.fwpt'),L=[['p',0],['e',180]].map(([k,a])=>[q('.fwlb.'+k),a]).filter(x=>x[0]);
 ds.style.transformOrigin=pc(c[0])+' '+pc(c[1]);
 const Z=wl.offsetWidth,arc=(n)=>Math.min(1,Math.max(0,n/100*2*Math.PI*m/.2)),place=R=>{for(const [e,a] of L){const t=(a+R)*Math.PI/180,s=arc(e.classList.contains('p')?odds:100-odds);e.style.transform=`translate(${(c[0]+Math.sin(t)*m)*Z}px,${(c[1]*W.h-Math.cos(t)*m)*Z}px) translate(-50%,-50%) scale(${s.toFixed(3)})`}};
 /* where it stops: anywhere on the winner's side, but never so close to the line that it looks like a tie */
 const half=(win=='p'?A:360-A)/2,room=Math.max(0,half-Math.min(9,half*.3)),stop=(win=='p'?0:180)+(Math.random()*2-1)*room;
 const end=W.needle?360*FWD.turns+stop:360*FWD.turns-stop,PL=W.ptr[1]*Z*(W.needle?1.32:1);
 pt.style.height=PL+'px';let bend=0,vel=0;
 const point=a=>{if(W.needle)pt.style.transform=`translate(${c[0]*Z}px,${c[1]*W.h*Z}px) rotate(${a+180}deg) translate(-50%,${-W.needle*100}%)`;
  else pt.style.transform=`translate(${c[0]*Z}px,${(c[1]*W.h-W.o*.93)*Z}px) translate(-50%,-100%) rotate(${bend.toFixed(2)}deg)`};
 const draw=a=>{if(W.needle)point(a);else{ds.style.transform=`rotate(${a}deg)`;place(a);point(0)}};
 place(0);draw(W.needle?end-360*FWD.turns-stop:0);
 const snd_=(n,o)=>{try{if(window.SCUE&&window.SCUE('first.'+n,{hero:h}))return}catch(e){}try{if(o&&!SFX.muted)SFX.play(o)}catch(e){}};
 let skip=0,wake=null;const tap=e=>{e.preventDefault();e.stopPropagation();skip++;if(wake)wake()};
 const key=e=>{if(['Enter',' ','Escape'].includes(e.key))tap(e)};el.addEventListener('pointerdown',tap);el.addEventListener('click',e=>e.stopPropagation());addEventListener('keydown',key,true);
 const pause=(ms,n)=>skip>n?Promise.resolve():new Promise(r=>{const t=setTimeout(r,ms);wake=()=>{if(skip>n){clearTimeout(t);r()}}});
 try{
  if(!still){el.animate([{opacity:0},{opacity:1}],{duration:FWD.in,easing:'ease-out'});wl.animate([{transform:'scale(.82)'},{transform:'none'}],{duration:FWD.in,easing:'cubic-bezier(.2,.8,.3,1)'})}
  if(!still){await pause(FWD.in+FWD.read,0);
   if(!skip&&G===g){snd_('spin','swing');await new Promise(done=>{let t0=0,last=0,pg=0,was=0;const step=t=>{if(!t0)t0=last=t;const x=Math.min(1,(t-t0)/FWD.spin),dt=Math.min(.034,(t-last)/1000);last=t;if(skip||G!==g||x>=1)return done();
     /* friction: it slows evenly, then drags to a stop */
     const a=end*(1-Math.pow(1-x,2.5)),p=Math.floor((a+7.5)/15);if(p!=pg){pg=p;if(!W.needle){vel-=170;}if(t-was>55){was=t;snd_('tick','click')}}
     /* the pointer is knocked aside by the pegs on the rim and springs back */
     vel+=(-bend*900-vel*34)*dt;bend=Math.max(-9,Math.min(3,bend+vel*dt));draw(a);requestAnimationFrame(step)};requestAnimationFrame(step)})}}
  if(G!==g)return;bend=0;draw(end);snd_('stop','thud');
  el.classList.add('fwdone',win=='p'?'wp':'we');q('.fwno').style.background=both?`conic-gradient(from ${S}deg,${win=='p'?'#0000':'#000a'} ${A}deg,${win=='p'?'#000a':'#0000'} ${A}deg)`:'none';
  q('h2').textContent=win=='p'?'You go first'+ftBowT():'First turn: '+(g.e&&g.e.nm||'your opponent');q('.fwsb').insertAdjacentHTML('afterbegin',`<p class="fwxc">${win=='p'?'Your opponent starts':'You start'} ${ftXt(win)}</p>`);
  const n=skip;await pause(FWD.hold+(still?500:0),n);
  if(!still){await el.animate([{opacity:1},{opacity:0}],{duration:FWD.out,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{})}
 }finally{removeEventListener('keydown',key,true);el.remove()}
};
try{const st=document.createElement('style');st.id='ftwc';st.textContent=`
#ftw{position:fixed;inset:0;z-index:535;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:min(3vh,26px);background:radial-gradient(circle at 50% 48%,#0a0604d9 0,#0a0604c4 45%,#0a060478 100%);cursor:pointer;user-select:none;-webkit-user-select:none;--z:min(56vh,46vw)}
#ftw .fwst{position:relative;padding-top:calc(var(--z)*.24)}#ftw.fwnd .fwst{padding-top:0}
#ftw .fwwl{position:relative;width:var(--z);height:calc(var(--z)*var(--h));filter:drop-shadow(0 14px 22px #000c)}
#ftw .fwds{position:absolute;inset:0;isolation:isolate;will-change:transform}
#ftw .fwfc,#ftw .fwhb{position:absolute;inset:0;width:100%;height:100%;display:block}
#ftw i{position:absolute;border-radius:50%;-webkit-mask:var(--m);mask:var(--m)}
#ftw .fwlt{mix-blend-mode:color-dodge}
#ftw .fwdk{-webkit-mask:var(--m),var(--n);mask:var(--m),var(--n);-webkit-mask-composite:source-in;mask-composite:intersect}
#ftw .fwno{opacity:0;transition:opacity .16s}#ftw.fwdone .fwno{opacity:1}
#ftw .fwpt{position:absolute;left:0;top:0;width:auto;max-width:none;transform-origin:0 0;will-change:transform;filter:drop-shadow(0 5px 5px #000a)}
#ftw:not(.fwnd) .fwpt{transform-origin:50% 0}
#ftw .fwpt.fwfd{-webkit-mask:linear-gradient(#0000 2%,#000 34%);mask:linear-gradient(#0000 2%,#000 34%)}
#ftw .fwlb{position:absolute;left:0;top:0;display:flex;flex-direction:column;align-items:center;will-change:transform;transition:opacity .16s}
#ftw .fwlb img{height:calc(var(--z)*.125);width:auto;display:block;filter:drop-shadow(0 0 3px #000) drop-shadow(0 2px 3px #000b)}
#ftw .fwlb b{font:700 calc(var(--z)*.064)/1 var(--fd,'Cinzel Decorative'),'Fell Digits','IM Fell English',serif;color:#fff3d0;text-shadow:0 0 4px #000,0 1px 3px #000,0 0 10px #000;margin-top:calc(var(--z)*-.006)}
#ftw .fwlb.e b{color:#f0a897}
#ftw.wp .fwlb.e,#ftw.we .fwlb.p{opacity:.35}
#ftw .fwtx2{text-align:center;color:#ead9b4;min-height:calc(var(--z)*.16 + 12px);max-width:92vw;text-shadow:0 2px 6px #000}
#ftw h2{margin:0;font:700 clamp(19px,calc(var(--z)*.064),40px)/1.15 'Cinzel Decorative','IM Fell English',serif;color:#f2dfb0}
#ftw.we h2{color:#f0a897}
#ftw .fwsb p{margin:.25em 0 0;font:italic clamp(14px,calc(var(--z)*.036),21px)/1.25 'IM Fell English',Georgia,serif}
#ftw .fwsb b{font-style:normal}#ftw .fwup{color:#ffd98a}#ftw .fwdn{color:#f0a897}
@media(max-height:560px){#ftw{flex-direction:row;gap:5vw;--z:min(74vh,46vw)}#ftw.fwnd{--z:min(88vh,46vw)}#ftw .fwtx2{text-align:left;width:34vw;min-height:0}}
`;document.head.appendChild(st)}catch(e){}
}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_FW_JS+out[_i:]
