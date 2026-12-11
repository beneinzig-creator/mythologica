# patch_mapclean: a cleaner act map (Ben, Dec 2026). The painted map art stays; the spots and routes on top of it
# now show what matters now, in the map's own pen-and-ink look. Works on every hero map, Act II realm, Act III and
# the phone layout (html.ph). It only restyles what renderMap draws (runs after mapFit and mapPaths).
# - Spot states, from a walk outward from your position:
#     next   a spot next to you that still has something to do: bigger, bright, soft gold glow
#     near   two steps away: a little smaller
#     far    three or more steps away: smaller and faded
#     spent  cleared fights, used rest stops, closed fights: small and greyed
#   A rest stop or market you can't use for lack of action points shows as "far".
# - A distinct shape per spot type: fights are round portraits of the foe (art/game/figures/moods/<id>_neutral.webp,
#   FIG name -> id; falls back to the old icon); elites get a gold spiked ring; campfire, crafting table, altar and
#   market are small square parchment plaques with an ink icon (SVG); the guardian's altar (after 4 victories) is one
#   big gold medallion.
# - Routes are thin ink lines. The step you can take now is gold; routes onward from you fade with distance; the road
#   you travelled is a faint rust dashed line; routes that only lead into spent spots almost vanish.
# - mapFit leaves wider margins so spots keep off the painted borders and corners.
# - Header: three big counters (action points, victories, life) with the card count small beside them.
# - Hover box: a small dark parchment card: name, "Regular · Greece", then what it does with the real numbers.

_STAR = "50.0% 0.0%,55.4% 9.4%,62.9% 1.7%,65.7% 12.1%,75.0% 6.7%,75.0% 17.5%,85.4% 14.6%,82.5% 25.0%,93.3% 25.0%,87.9% 34.3%,98.3% 37.1%,90.6% 44.6%,100.0% 50.0%,90.6% 55.4%,98.3% 62.9%,87.9% 65.7%,93.3% 75.0%,82.5% 75.0%,85.4% 85.4%,75.0% 82.5%,75.0% 93.3%,65.7% 87.9%,62.9% 98.3%,55.4% 90.6%,50.0% 100.0%,44.6% 90.6%,37.1% 98.3%,34.3% 87.9%,25.0% 93.3%,25.0% 82.5%,14.6% 85.4%,17.5% 75.0%,6.7% 75.0%,12.1% 65.7%,1.7% 62.9%,9.4% 55.4%,0.0% 50.0%,9.4% 44.6%,1.7% 37.1%,12.1% 34.3%,6.7% 25.0%,17.5% 25.0%,14.6% 14.6%,25.0% 17.5%,25.0% 6.7%,34.3% 12.1%,37.1% 1.7%,44.6% 9.4%"

_JSMC = r"""
/* ===== patch_mapclean: cleaner act map ===== */
const MCRN={ody:'Greece',odin:'Norse lands',wukong:'China',thoth:'Egypt',act3:'War in Heaven'};
function mcRealm(){try{return MCRN[RLM()]||'Greece'}catch(e){return 'Greece'}}
function mcOto(n){return n.t=='start'&&G.fi>=FLOORS&&!G.spent}
function mcFresh(n){if(n.t=='fight')return !n.cleared&&!n.closed&&!n.neutral;if(n.t=='start')return mcOto(n);return !n.done}
function mcState(){const N=G.web.nodes,d=N.map(()=>1e9),q=[G.pos];d[G.pos]=0;
 while(q.length){const a=q.shift();N[a].adj.forEach(b=>{if(d[b]>d[a]+1){d[b]=d[a]+1;q.push(b)}})}
 const live=N.map(mcFresh),ord=N.map((n,i)=>i).sort((a,b)=>d[b]-d[a]);
 for(const v of ord)if(!live[v])live[v]=N[v].adj.some(w=>d[w]==d[v]+1&&live[w]);live[G.pos]=true;return {d,live}}
const MCI={
 camp:'<path d="M12 2.5c.8 2.6 4.6 4.8 4.6 9.2a4.6 4.6 0 0 1-9.2 0c0-2.2 1.2-3.6 2.3-4.6-.1 2 .8 3.3 2 3.6-.9-2.7-.4-5.6.3-8.2z" fill="#c2410c" stroke="#2b1a0b" stroke-width="1.1"/><path d="M4.5 21.5l15-4M4.5 17.5l15 4" stroke="#2b1a0b" stroke-width="2.2" stroke-linecap="round"/>',
 craft:'<path d="M2.8 12.5h13.7c0 2.2-1.6 3.4-3.7 3.8V19h2.7v2.3H7.4V19h2.7v-2.7C6.3 15.9 3.8 14.6 2.8 12.5z" fill="#2b1a0b"/><path d="M13.6 2.6l5.8 5.8-1.8 1.8-1.3-1.3-4.9 4.9-1.9-1.9 4.9-4.9-1.3-1.3z" fill="#7a4a1c" stroke="#2b1a0b" stroke-width=".9"/>',
 altar:'<path d="M3.5 20.3h17v2h-17zM5.5 10.6h13l-.9 1.9H6.4zM6.7 12.5h2v7.8h-2zM11 12.5h2v7.8h-2zM15.3 12.5h2v7.8h-2z" fill="#2b1a0b"/><path d="M12 2.4c.6 1.6 2.5 2.7 2.5 4.8a2.5 2.5 0 0 1-5 0c0-1.2.7-2.1 1.3-2.6 0 1 .5 1.7 1.2 1.9-.5-1.4-.3-2.7 0-4.1z" fill="#d97706" stroke="#2b1a0b" stroke-width=".8"/>',
 market:'<path d="M3 8.5l2-4.8h14l2 4.8z" fill="#1f5f5a" stroke="#2b1a0b" stroke-width="1"/><path d="M8 3.7L7 8.5M12 3.7v4.8M16 3.7l1 4.8" stroke="#e8d7b0" stroke-width="1.3"/><path d="M3 8.5h18c0 1.5-1 2.4-2.25 2.4S16.5 10 16.5 8.5c0 1.5-1 2.4-2.25 2.4S12 10 12 8.5c0 1.5-1 2.4-2.25 2.4S7.5 10 7.5 8.5c0 1.5-1 2.4-2.25 2.4S3 10 3 8.5z" fill="#e8d7b0" stroke="#2b1a0b" stroke-width="1"/><path d="M5.2 11.2V20h13.6v-8.8" fill="none" stroke="#2b1a0b" stroke-width="1.8"/><path d="M2.5 20.6h19" stroke="#2b1a0b" stroke-width="2.2" stroke-linecap="round"/><path d="M8 17.6l2.2-3.2 2.2 3.2zM13.4 17.6h3.6" stroke="#2b1a0b" stroke-width="1.2" fill="#b8860b"/><circle cx="15.2" cy="16.2" r="1.4" fill="#b8860b" stroke="#2b1a0b" stroke-width=".8"/>'};
function mcTip(n){const R=mcRealm(),sub=t=>`<div class="mct-sub">${t}</div>`,used=n.done?'<div class="mct-x">Already used.</div>':'';
 if(n.t=='fight'){const o=fo(n.o),k=n.el?'Elite':'Regular',h=`<b>${o.n}</b>`+sub(k+' · '+R);
  if(n.closed)return h+'The way is closed. Four victories are enough: return to the altar at the centre.';
  if(n.neutral)return h+'Already defeated elsewhere. Nothing is left here.';if(n.cleared)return h+'Defeated.';
  const lo=typeof foeLore=='function'&&foeLore(o);return h+(lo?`<span class="flore">${sent1(lo)}</span>`:'')+`<div>${o.hint||''}</div><div class="mct-r">${n.el?'Win: 🏆 +1 · ⚡ +3 · a free draft with better odds of rare cards':'Win: 🏆 +1 · ⚡ +2'}</div>`}
 if(n.t=='start')return mcOto(n)?'<b>Altar to the One True God</b>'+sub('Guardian · '+R)+'Offer your four victory points here to face a guardian of '+RWORD()+'.':'<b>Starting point</b>'+sub(R)+'All journeys must begin somewhere. Come back here after 4 victories.';
 if(n.t=='camp')return '<b>Campfire</b>'+sub('Rest stop · '+R)+'1 ⚡: heal 6 life. Up to 2 times.'+used;
 if(n.t=='craft')return '<b>Crafting table</b>'+sub('Rest stop · '+R)+'1 ⚡: draft a card.<br>1 ⚡: remove a card.'+used;
 if(n.t=='altar')return '<b>Altar</b>'+sub('Rest stop · '+R)+'1 ⚡: duplicate a card, once (2 ⚡ for a Rare).<br>1 ⚡: upgrade any card, once.<br><i>Not Legendary cards.</i>'+used;
 if(n.t=='market'){const M=typeof mkInfo=='function'?mkInfo():{nm:'Market'};return `<b>${M.nm}</b>`+sub('Market · '+R)+'1 ⚡ plus life or cards: pick one of 3 deals (new cards, an upgrade, now and then a Rare).'+(n.done?'<div class="mct-x">This market has closed.</div>':'')}
 return nodeTip(n)}
function mcHead(){const ds=[...document.querySelectorAll('#app .mapscr .dsub')].find(x=>/action point/.test(x.textContent));if(!ds)return;const p=G.p,a=G.act;
 ds.classList.add('mcnt');ds.innerHTML=`<span class="mcc" title="Action points: spend them at campfires, crafting tables, altars and markets. Wins give more.">⚡<b>${a}</b><small>action point${a==1?'':'s'}</small></span><span class="mcc" title="Victory points: win 4 fights, then return to the altar at the centre.">🏆<b>${G.fi}/${FLOORS}</b><small>victories</small></span><span class="mcc" title="Your life">❤<b>${p.life}/${p.max}</b><small>life</small></span><span class="mcc mcs" title="${p.recs.length} cards in your library">${p.recs.length} cards</span>`}
function mcDeco(){const ms=document.querySelector('#app .mapscr'),t=ms&&ms.querySelector('.tmap');if(!t||!G||!G.web)return;ms.classList.add('mcl');
 const N=G.web.nodes,E=G.web.edges,{d,live}=mcState();
 t.querySelectorAll(':scope>.wn').forEach((b,i)=>{const n=N[i];if(!n)return;const mi=b.querySelector('.mi'),oto=mcOto(n),fr=mcFresh(n),loc=!['fight','start'].includes(n.t),noap=loc&&G.act<1;
  let st=i==G.pos?'mc-cur':!fr?(d[i]==1?'mc-walk':'mc-spent'):noap?'mc-far':d[i]==1?'mc-next':d[i]==2?'mc-near':'mc-far';if(oto)st+=' mc-boss';
  b.classList.add('mc','mc-t-'+n.t,...st.split(' '));if(n.el)b.classList.add('mc-elite');if(loc)b.classList.add('mc-loc');
  if(mi&&n.t=='fight'){const o=fo(n.o),id=o&&FIG[o.n];if(id){const keep=mi.innerHTML;mi.innerHTML=`<img class="mcp" src="art/game/figures/moods/${id}_neutral.webp" alt="" draggable="false">`+(n.cleared?'<i class="mcx">✕</i>':'');mi.querySelector('img').onerror=function(){mi.innerHTML=keep}}}
  if(mi&&loc&&MCI[n.t])mi.innerHTML=`<svg class="mcic" viewBox="0 0 24 24" aria-hidden="true">${MCI[n.t]}</svg>`;
  const tp=b.querySelector('.tipx');if(tp)try{tp.innerHTML=mcTip(n)}catch(e){}});
 const P=[...t.querySelectorAll('svg path.tr')];P.forEach((p,j)=>{const e=E[j];if(!e)return;const [a,c]=e,key=Math.min(a,c)+'-'+Math.max(a,c);let k;
  if(a==G.pos||c==G.pos)k=(mcFresh(N[a==G.pos?c:a])||live[a==G.pos?c:a])?'mc-gold':'mc-e1';else if(G.trail&&G.trail[key])k='mc-trail';else if(live[a]&&live[c]){const m=Math.min(d[a],d[c]);k=m<=1?'mc-e1':m==2?'mc-e2':'mc-e3'}else k='mc-dead';
  p.classList.add(k);const u=p.previousElementSibling;if(u&&u.classList.contains('tru'))u.classList.add(k)});
 mcHead()}
function mapFit(){const ms=document.querySelector('#app>.mapscr'),t=ms&&ms.querySelector('.tmap');if(!t||document.documentElement.classList.contains('ph')||!G||!G.web)return;
 ms.classList.add('mapfull');let hd=ms.querySelector(':scope>.mhd');if(!hd){hd=document.createElement('div');hd.className='mhd';[...ms.children].filter(e=>e!==t).forEach(e=>hd.appendChild(e));ms.insertBefore(hd,t)}
 const W=innerWidth,H=innerHeight,hb=hd.getBoundingClientRect(),N=G.web.nodes,xs=N.map(n=>n.x),ys=N.map(n=>n.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),
  s=Math.max(.6,Math.min(1.5,Math.min(W/WEBW,(H-hb.bottom)/WEBH)*1.15)),R=27*s,P=R+Math.max(40,W*.075),T=hb.bottom+R+Math.max(14,H*.025),B=R+Math.max(36,H*.07),
  sx=(W-2*P)/Math.max(1,x1-x0),sy=Math.max(.2,(H-T-B)/Math.max(1,y1-y0)),X=x=>P+(x-x0)*sx,Y=y=>T+(y-y0)*sy;
 t.style.width=t.style.height=t.style.zoom='';let Z=1;for(let e=t;e&&e.nodeType==1;e=e.parentElement){const z=parseFloat(getComputedStyle(e).zoom);if(z>0)Z*=z}
 t.querySelectorAll(':scope>.wn').forEach((b,i)=>{const n=N[i];if(!n)return;b.style.zoom=(s/Z).toFixed(4);b.style.left=(X(n.x)/s-27).toFixed(1)+'px';b.style.top=(Y(n.y)/s-27).toFixed(1)+'px'});
 const sv=t.querySelector(':scope>svg');if(sv){sv.setAttribute('width',W/Z);sv.setAttribute('height',H/Z);sv.setAttribute('viewBox',[x0-P/sx,y0-T/sy,W/sx,H/sy].map(v=>v.toFixed(2)).join(' '));sv.setAttribute('preserveAspectRatio','none')}}
{const r2=renderMap;renderMap=function(){const out=r2.apply(this,arguments);try{mcDeco()}catch(e){}return out}}
try{const st=document.createElement('style');st.id='pmcl';st.textContent=`
.mcl .tmap .wn{--mcs:1}
.mcl .tmap .wn .mi{position:relative;z-index:1;transform:scale(var(--mcs))!important;transition:transform .18s,box-shadow .18s,opacity .18s,filter .18s}
.mcl .tmap .wn.go:hover .mi,.mcl .tmap .wn.walk:hover .mi{transform:scale(calc(var(--mcs) * 1.1))!important}
.mcl .tmap .wn.mc-next{--mcs:1.2;z-index:6}
.mcl .tmap .wn.mc-near{--mcs:.9}
.mcl .tmap .wn.mc-far{--mcs:.76}.mcl .tmap .wn.mc-far .mi{opacity:.82;filter:saturate(.7) brightness(.95)}
.mcl .tmap .wn.mc-spent{--mcs:.58}.mcl .tmap .wn.mc-spent .mi{opacity:.5!important;filter:grayscale(1) sepia(.35);box-shadow:0 1px 3px #0006!important}
.mcl .tmap .wn.mc-walk{--mcs:.64}.mcl .tmap .wn.mc-walk .mi{opacity:.78!important;filter:grayscale(.9) sepia(.3)}
.mcl .tmap .wn.mc-cur{--mcs:.86;z-index:7}.mcl .tmap .wn.mc-cur>.mi{opacity:.75!important;filter:grayscale(.6) sepia(.3)}
.mcl .tmap .wn:disabled{opacity:1}
.mcl .tmap .wn.mc-next .mi{opacity:1;animation:mcglow 2.2s ease-in-out infinite!important;border-color:#f3c552!important}
@keyframes mcglow{0%,100%{box-shadow:0 0 0 2.5px #f3c552,0 0 10px 3px #f3c552aa,0 3px 8px #000b}50%{box-shadow:0 0 0 2.5px #ffe08a,0 0 20px 8px #f3c552cc,0 3px 8px #000b}}
.mcl .tmap .wn.mc-t-fight .mi{overflow:hidden;padding:0;border:2.5px solid #2a1a0c!important;background:#3a2a17!important;box-shadow:0 0 0 2px #e6d4a6,0 3px 8px #000a}
.mcl .tmap .wn .mcp{width:100%;height:100%;object-fit:cover;object-position:50% 22%;border-radius:50%;display:block;-webkit-user-drag:none}
.mcl .tmap .wn .mcx{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:38px;font-weight:900;color:#5a1408;text-shadow:0 0 3px #f1e4c4,0 0 6px #f1e4c4}
.mcl .tmap .wn.elt:after{content:none!important}
.mcl .tmap .wn.mc-elite::before{content:'';position:absolute;inset:-10px;z-index:0;pointer-events:none;transform:scale(var(--mcs));transition:transform .18s;
 clip-path:polygon(${_STAR});background:conic-gradient(from 0deg,#f6d77a,#a8741e,#f6d77a,#8a5a14,#f6d77a,#a8741e,#f6d77a);filter:drop-shadow(0 2px 3px #000)}
.mcl .tmap .wn.mc-elite.mc-spent::before,.mcl .tmap .wn.mc-elite.mc-walk::before{filter:grayscale(1);opacity:.45}
.mcl .tmap .wn.mc-elite .mi{border-color:#7a4a10!important}
.mcl .tmap .wn.mc-loc .mi{width:44px!important;height:44px!important;margin:5px;border-radius:6px!important;padding:0;overflow:hidden;
 background:radial-gradient(ellipse at 40% 30%,#f4e8c8,#d8c391 70%,#bea36a)!important;border:2.5px solid #3f2a12!important;box-shadow:inset 0 0 0 1.5px #c9a24c,0 3px 7px #000a!important}
.mcl .tmap .wn.mc-loc.mc-next .mi{border-color:#f3c552!important}
.mcl .tmap .wn .mcic{width:36px;height:36px;display:block}
.mcl .tmap .wn.mc-t-start:not(.mc-boss){--mcs:.6}.mcl .tmap .wn.mc-t-start:not(.mc-boss) .mi{filter:grayscale(.7) sepia(.4);opacity:.7!important}
.mcl .tmap .wn.mc-boss{--mcs:1.6;z-index:8}.mcl .tmap .wn.mc-boss .mi{opacity:1!important;filter:none!important;border:3px solid #f3c552!important;animation:mcglow 1.8s ease-in-out infinite!important}
.mcl .tmap svg path.tru{display:none}
.mcl .tmap svg path.tr{fill:none;stroke:#2b1b0c!important;stroke-width:1.7!important;stroke-dasharray:none!important;stroke-linecap:round;filter:none!important;opacity:0;animation:none!important}
.mcl .tmap svg path.tr.mc-e1{opacity:.66}
.mcl .tmap svg path.tr.mc-e2{opacity:.42}
.mcl .tmap svg path.tr.mc-e3{opacity:.24}
.mcl .tmap svg path.tr.mc-dead{opacity:.07}
.mcl .tmap svg path.tr.mc-trail{stroke:#8a2f12!important;stroke-dasharray:5 6!important;opacity:.6;stroke-width:2!important}
.mcl .tmap svg path.tr.mc-gold{stroke:#f6cc5a!important;stroke-width:3.4!important;opacity:1}
.mcl .tmap svg path.tru.mc-gold{display:inline;stroke:#2b1b0c!important;stroke-width:6.5!important;opacity:.8!important;stroke-dasharray:none!important}
html body .mcl .tmap .wn .tipx{width:230px;padding:8px 11px!important;font-size:13px!important;line-height:1.35;text-align:left;
 background:radial-gradient(ellipse at 30% 15%,#6a5232,#3e2d18 65%,#2b1e0f)!important;color:#f0e2c0!important;border:1px solid #c9a24c!important;border-image:none!important;border-radius:8px!important;box-shadow:0 10px 24px #000d,inset 0 0 0 1px #0007!important;text-shadow:none!important}
html body .mcl .tmap .wn .tipx b{color:#ffd98a!important;font-family:var(--fd);font-size:15px;letter-spacing:.02em}
html body .mcl .tmap .wn .tipx .mct-sub{font-size:10.5px;text-transform:uppercase;letter-spacing:.12em;color:#d4b679;margin:1px 0 5px;border-bottom:1px solid #c9a24c44;padding-bottom:3px}
html body .mcl .tmap .wn .tipx .flore{color:#e6d3a8;opacity:.85;margin:0 0 3px}
html body .mcl .tmap .wn .tipx .mct-r{margin-top:4px;color:#ffe3a0;font-weight:700}
html body .mcl .tmap .wn .tipx .mct-x{margin-top:4px;font-style:italic;color:#e0a080}
.mcl .mcnt{display:flex!important;gap:20px;align-items:flex-end;justify-content:center;flex-wrap:wrap;border-top:0!important;font-style:normal!important}
.mcl .mcnt .mcc{display:inline-flex;align-items:baseline;gap:6px;font-size:clamp(20px,1.7vw,26px);color:#2b1d0e;line-height:1}
.mcl .mcnt .mcc b{font-family:var(--fd);font-weight:700;font-size:1.15em}
.mcl .mcnt .mcc small{font-size:.5em;text-transform:uppercase;letter-spacing:.1em;opacity:.75}
.mcl .mcnt .mcc.mcs{font-size:clamp(12px,.95vw,14px);opacity:.7;font-style:italic;align-self:center}
html.ph .mcl .mcnt{gap:4px 10px;justify-content:flex-start}
html.ph .mcl .mcnt .mcc{font-size:17px;gap:3px}
html.ph .mcl .mcnt .mcc small{display:none}
html.ph .mcl .mcnt .mcc.mcs{font-size:11px}
html.ph .mcl .ninfo .mct-sub{font-size:10px;text-transform:uppercase;letter-spacing:.1em;opacity:.8}
`;document.body.appendChild(st)}catch(e){}
"""
_JSMC = _JSMC.replace('${_STAR}', _STAR)
out = out[:out.rindex("</script>")] + _JSMC + "\n</script>" + out[out.rindex("</script>")+9:]
