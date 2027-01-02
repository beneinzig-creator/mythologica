/* ===== the small chest: one second in which it opens over the map; the mark of a bound item on its card; a
   godsend that is spent burns up in gold. Part of patch_places. The rules are in patch_events2 (chOpen, chBt, armOf, god1). ===== */
try{(()=>{
 const PD='art/game/places/',CP=()=>{try{return chPic()}catch(e){return 'ch_'}},CH=(c)=>`<span class="chx ${CP()} ${c||''}"><img src="${PD+CP()}box.webp" class="xb" alt="" draggable="false"><img src="${PD+CP()}up.webp" class="xu" alt="" draggable="false"><img src="${PD+CP()}lid.webp" class="xl" alt="" draggable="false"></span>`;
 const reduced=()=>{try{return typeof RMO=='function'&&RMO()||matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
 const snd=n=>{try{if(!SFX.muted)SFX.play(n)}catch(e){}},cue=(n,old,o)=>{try{if(window.SCUE&&window.SCUE('place.'+n,Object.assign({place:'chest'},o)))return}catch(e){}if(old)snd(old)};
 const fit=e=>{if(!e)return;const h=e.offsetHeight;if(h)e.style.zoom=Math.min(innerHeight*.52,540)/h};
 let from=null;
 // where the little one stands is where the big one comes from
 {const _o=chOpen;chOpen=function(){try{const e=document.querySelector('.wn.cur'),r=e&&e.getBoundingClientRect(),w=r&&Math.max(40,r.width*.8);from=r&&r.width?{left:r.left+r.width/2-w/2,top:r.top+r.height/2-w*.4,width:w,height:w*.8}:null}catch(e){from=null}return _o.apply(this,arguments)}}
 // while it is open you are still on the map: no change of screen, the full window and its background stay
 const onMap=()=>G&&G.phase=='evt'&&G.evs&&G.evs.k=='chest';
 {const _s=scrBg;scrBg=function(){if(!onMap())return _s();G.phase='map';try{return _s()}finally{G.phase='evt'}}}
 const plain=chRender;
 chRender=function(){const S=G.evs;try{
  // the map stays where it is, behind it
  const ph=G.phase;G.phase='map';try{renderMap()}finally{G.phase=ph}
  const a=document.getElementById('app'),nw=!S.shown&&!reduced();S.shown=1;const big=S.w=='act'?'1 action':S.w=='heal'?S.ttl.replace('You heal','Heal'):'';
  a.insertAdjacentHTML('beforeend',`<div class="cho${nw?' go':''}${S.r?' wc':''}" data-w="${S.w}"><div class="chs">${CH()}</div><div class="cht">${S.r?`<div class="chc">${card(mk(S.r.id,S.r),'v:0')}</div>`:`<b class="chn">${big}</b>`}${S.how?`<p>${S.how}</p>`:''}</div><div class="chb_"><button class="b" data-b="evk">${S.tk?'Take it':'Continue'}</button>${S.tk?'<button class="b lk" data-b="evb">Leave it</button>':''}</div></div>`);
  const o=a.lastElementChild;fit(o.querySelector('.chc .cd'));const z=o.getBoundingClientRect(),c=o.querySelector('.chs');if(nw){const r=c.getBoundingClientRect(),k=z.width/o.offsetWidth||1;if(from){c.style.setProperty('--fx',((from.left+from.width/2-r.left-r.width/2)/k)+'px');c.style.setProperty('--fy',((from.top+from.height/2-r.top-r.height/2)/k)+'px');c.style.setProperty('--fs',from.width/r.width)}
   cue('chest.come','slide',{d:.3});setTimeout(()=>cue('chest.open','click',{d:.35}),300);setTimeout(()=>cue('chest.'+S.w,S.w=='heal'?'heal':'chime',{d:.4}),600)}
  from=null}catch(e){try{console.warn('chest',e)}catch(_){}plain()}};
 // what is bound to a card is seen on it, wherever it is not already lying beside it in play
 {const _c=card;card=function(c,z){let h=_c.apply(this,arguments);try{if(c&&c.rec&&c.rec.arm&&!/^[pe]/.test(String(z))){const i=h.lastIndexOf('</div>');if(i>0)h=h.slice(0,i)+armOf(c.rec).map((id,n)=>`<img class="arw" style="--n:${n}" src="${PD}it_${id}.webp" alt="" draggable="false">`).join('')+h.slice(i)}}catch(e){}return h}}
 // a godsend played for the only time
 window.godFx=c=>{try{if(typeof document=='undefined'||typeof botMarket=='function'||reduced())return;const d=document.createElement('div');d.className='gdb';d.innerHTML=`<div class="gdc">${card(c,'v:0')}<i></i></div>`;document.body.appendChild(d);fit(d.querySelector('.cd'));cue('god.burn','smoke',{d:1.0});setTimeout(()=>d.remove(),1450)}catch(e){}};
 const st=document.createElement('style');st.id='pchest';st.textContent=`
.chx{position:relative;display:block;aspect-ratio:1/.8028;width:100%}.chx img{position:absolute;left:0;width:100%;display:block;max-width:none}.chx .xb{bottom:0}.chx .xu{top:0;transform-origin:50% 100%;transform:scaleY(0)}.chx .xl{width:101%;left:-.5%;top:28.5%;transform-origin:50% 42%}.chx.odin_ch_{aspect-ratio:1/.8653}.chx.odin_ch_ .xl{top:30.5%}.chx.wukong_ch_{aspect-ratio:1/.8212}.chx.wukong_ch_ .xl{top:28.6%}
.cho{position:fixed;inset:0;z-index:180;background:radial-gradient(ellipse at 50% 52%,#0a060490,#040302d8 80%);display:block;overflow:hidden;font-family:'IM Fell English','Palatino Linotype',Georgia,serif;color:#f6e7c4;text-align:center}
.cho .chs{position:absolute;left:50%;top:64%;width:min(38vw,54vh);transform:translate(-50%,-50%);filter:sepia(.42) saturate(1.35) brightness(.86) drop-shadow(0 16px 18px #000d)}
.cho .chx .xu{transform:none}.cho .chx .xl{transform:scaleY(0)}
.cho .cht{position:absolute;left:0;right:0;top:24%;transform:translateY(-50%)}.cho .cht p{margin:.5em 0 0;font-size:clamp(17px,2.7vh,27px);text-shadow:0 1px 3px #000,0 0 14px #000}
.cho.wc .cht{top:32%}.cho.wc .chs{top:73.5%;width:min(30vw,30vh)}
.cho .chc{pointer-events:none;height:min(52vh,540px);display:flex;justify-content:center;align-items:center}.cho .chc .cd{margin:0!important;transform:none!important}
.cho .chn{font:700 clamp(34px,8.5vh,84px)/1.05 'Cinzel Decorative',Georgia,serif;color:#ffe9b8;text-shadow:0 2px 3px #000,0 0 24px #000}
.cho .chb_{position:absolute;left:0;right:0;bottom:max(14px,2.4vh);display:flex;gap:28px;justify-content:center;align-items:center}
.cho .chb_ .b{font:700 clamp(17px,2.6vh,26px)/1.15 'Cinzel Decorative',Georgia,serif;letter-spacing:.04em;color:#ffe9b8;padding:11px 32px;border:1px solid #c89a4a;border-radius:0;background:linear-gradient(#3a2410f2,#1c1007f2)!important;box-shadow:inset 0 0 0 3px #0008,inset 0 0 0 4px #8a642c,0 5px 16px #000c;text-shadow:0 1px 2px #000;cursor:var(--cup,pointer)}.cho .chb_ .b:hover{background:linear-gradient(#573514,#2a180a);color:#fff6da}.cho .chb_ .lk{background:none!important;border:0;box-shadow:none;color:#e2c68c}
.cho.go{animation:chbg .3s ease-out both}@keyframes chbg{from{background-color:#0000;opacity:.2}}
.cho.go .chs{animation:chin .34s cubic-bezier(.3,.1,.2,1) both}@keyframes chin{from{transform:translate(calc(-50% + var(--fx,0px)),calc(-50% + var(--fy,-20vh))) scale(var(--fs,.3))}}
.cho.go .chx .xl{animation:chl .17s .34s ease-in both}@keyframes chl{from{transform:scaleY(1)}to{transform:scaleY(0)}}
.cho.go .chx .xu{animation:chu .20s .51s cubic-bezier(.2,.8,.3,1.25) both}@keyframes chu{from{transform:scaleY(0)}to{transform:none}}
.cho.go .cht{animation:chr .46s .58s cubic-bezier(.2,.7,.25,1) both}@keyframes chr{from{transform:translateY(calc(-50% + 40vh)) scale(.12);opacity:0}25%{opacity:1}}
.cho.go .chb_{animation:chf .3s 1s both}@keyframes chf{from{opacity:0}}
.cd .arw{position:absolute;right:4%;top:calc(38% + var(--n,0)*9%);width:34%;height:17%;object-fit:contain;object-position:100% 50%;filter:drop-shadow(0 1px 1px #000) drop-shadow(0 0 2px #000);pointer-events:none;z-index:6}
.gdb{position:fixed;inset:0;z-index:260;pointer-events:none;display:flex;align-items:center;justify-content:center}.gdc{position:relative;height:min(52vh,540px);animation:gdo 1.4s both}.gdc .cd{margin:0!important;transform:none!important;}
@property --gb{syntax:'<percentage>';inherits:true;initial-value:112%}
.gdc{-webkit-mask:linear-gradient(#000 calc(var(--gb) - 5%),#0000 var(--gb));mask:linear-gradient(#000 calc(var(--gb) - 5%),#0000 var(--gb))}.gdc .cd{-webkit-mask:none;mask:none}
.gdc>i{position:absolute;inset:0;z-index:99;border-radius:4%;background:linear-gradient(#0000 calc(var(--gb) - 34%),#b8741fcc calc(var(--gb) - 17%),#e9b04a calc(var(--gb) - 8%),#ffe6a6 calc(var(--gb) - 3%))}
@keyframes gdo{0%{opacity:0;transform:scale(.8);--gb:112%}14%{opacity:1;transform:none}40%{--gb:108%}100%{--gb:-6%;opacity:1;transform:translateY(-2%)}}
html.rmo .cho.go,html.rmo .cho.go *{animation:none!important}`;document.head.appendChild(st);
})()}catch(e){try{console.warn('chest off',e)}catch(_){}}

/* the wind that blows in this land wears its painted emblem on the map and in fights (the sign list is e3Chips in patch_events3) */
try{const _c=e3Chips;e3Chips=function(){const w=G&&G.web&&G.web.wind;return _c.apply(this,arguments).map(x=>x[0]=='💨'&&WDN[w]?[`<img src="art/game/places/wind_${w}.webp" alt="" draggable="false" style="width:100%;height:100%;display:block">`,x[1]]:x)}}catch(e){}
