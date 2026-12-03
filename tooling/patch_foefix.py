# patch_foefix: foe portraits that are there from the first frame, and pre-fight paintings that always show the whole figure
# (Ben, Dec 2026: "the crocodile guy on Thoth wasn't there in the beginning of the fight, then it appeared", and Sobek's
# face sat above the top of the screen on the pre-fight painting).
# 1. Mood portraits load ahead: on the map, every fight you can walk to next (and the act's bosses and elites) quietly
#    loads its five mood portraits along with its other art. Before, they only started downloading when the fight opened.
# 2. The medallion waits for its painting: it pops in once the neutral portrait has loaded and decoded (capped at 12s, like the loading screen),
#    so it never pops in as an empty ring and fills in a moment later. The other four moods load right behind it.
# 3. The pre-fight painting is shown whole (contained) instead of cropped to fill the window, so a head near the top of
#    the painting, like Sobek's, can never be cut off on a wide window, and a figure off to one side can't be cut off on
#    a tall phone, and it sits above the foe's name and description rather than under them. A blurred, darkened copy of the same painting fills the space around it, and the edges fade into it.
# 4. The loading screen also covers the pre-fight painting (it looked for a class the intro never had) and the medallion:
#    the fight shows only once the foe's neutral portrait is ready, as it already did for the rest of the fight's art.

# 1. preload mood portraits with the rest of a foe's art
out = rep(out, "if(typeof FIG!='undefined'&&FIG[n])L.push('art/game/figures/'+FIG[n]+'.webp');",
          "if(typeof FIG!='undefined'&&FIG[n])L.push('art/game/figures/'+FIG[n]+'.webp');L.push(...ldMoods(n));")
out = rep(out, "function ldFoeUrls(o){",
          "const ldMK=['neutral','angry','happy','hurt','sad'];"
          "function ldMoods(n,one){try{const f=typeof FIG!='undefined'&&FIG[n];if(!f||typeof FMOOD=='undefined'||!FMOOD.has(f))return[];"
          "return(one?ldMK.slice(0,1):ldMK).map(k=>'art/game/figures/moods/'+f+'_'+k+'.webp')}catch(e){return[]}}\n"
          "function ldFoeUrls(o){")
out = rep(out, "for(const b of BOSS)if(b&&(G.a3?b.a3:!b.a3))L.push(...ldFoeUrls(b).slice(0,2));",
          "for(const b of BOSS)if(b&&(G.a3?b.a3:!b.a3))L.push(...ldFoeUrls(b).slice(0,2),...ldMoods(b.n));")
out = rep(out, " ldPre(L)}catch(e){}}",
          " if(typeof ELITES!='undefined')for(const b of ELITES)if(b&&b.n)L.push(...ldMoods(b.n,1));\n ldPre(L)}catch(e){}}")

# 4. the loading screen covers the pre-fight painting (#fxin is an id, not a class)
# (the pre-fight painting also waits for the medallion's neutral portrait, so the medallion is ready when the fight shows)
out = rep(out, "if(n.classList&&n.classList.contains('fxin')){const L=ldBg(n)",
          "if(n.classList&&(n.classList.contains('fxin')||n.id=='fxin')){const L=ldBg(n).concat(n.id=='fxin'&&G&&G.e?ldMoods(G.e.nm,1).map(ldAbs):[])")
out = rep(out, "document.querySelectorAll('.tmap,.fxin,#vico.final')", "document.querySelectorAll('.tmap,.fxin,#fxin,#ffp .ffp-img,#vico.final')")
out = rep(out, "'.fxin.ldw{visibility:hidden}'", "'.fxin.ldw,#fxin.ldw{visibility:hidden}'") if "'.fxin.ldw{visibility:hidden}'" in out else \
      rep(out, ".fxin.ldw{visibility:hidden}", ".fxin.ldw,#fxin.ldw{visibility:hidden}")

# 2. the medallion pops in only once its painting is ready
out = rep(out, "if(fig&&FMOOD.has(fig)){d.classList.add('pm');",
          "JU.rdy=null;if(fig&&FMOOD.has(fig)){d.classList.add('pm');"
          "if(typeof ldUrl=='function'){const mu=k=>'art/game/figures/moods/'+fig+'_'+k+'.webp';JU.rdy=ldUrl(mu('neutral'));"
          "JU.rdy.then(()=>{if(typeof ldPre=='function')ldPre(['angry','happy','hurt','sad'].map(mu))})}")
out = rep(out, "gsap.to(inn,{scale:1,opacity:1,rotation:0,duration:.6,delay:.45,ease:'back.out(1.8)'})};pop()}}",
          "const go=()=>{if(JU.el===d&&!JU.dead)gsap.to(inn,{scale:1,opacity:1,rotation:0,duration:.6,delay:.45,ease:'back.out(1.8)'})};"
          "if(JU.rdy)Promise.race([JU.rdy,new Promise(r=>setTimeout(r,12000))]).then(go);else go()};pop()}}")

# 3. the pre-fight painting, whole
out = rep(out, "if(fig)o.style.backgroundImage=`linear-gradient(#0000 55%,#000b 100%),radial-gradient(ellipse at 50% 45%,#0000 55%,#0007 100%),url(art/game/figures/${fig}.webp)`;",
          "if(fig){o.style.backgroundImage=`url(art/game/figures/${fig}.webp)`;o.style.setProperty('--fig',`url(art/game/figures/${fig}.webp)`)}")
# Where the painting goes, chosen per window so the name and description never cover the figure:
#  - stacked (tall windows: phones held upright, tablets, squarish screens): the painting above, the text below it
#  - side by side (wide or short windows: laptops, phones on their side): the painting on the left at full height,
#    the text in a column on the right
# whichever gives the bigger painting. Only if neither leaves room (a tiny window) does the text overlap its bottom edge.
out = rep(out, "document.body.appendChild(o);SFX.play(boss?'gong':'stamp');",
          "document.body.appendChild(o);if(fig)fxFit(o);SFX.play(boss?'gong':'stamp');")
out = rep(out, "function fxIntro(){",
          "function fxFit(o){const go=()=>{if(!o.isConnected){removeEventListener('resize',go);return}const t=o.querySelector('.fxin-in');if(!t)return;"
          "const dt=o.classList.contains('det');o.classList.remove('det');"
          "const vw=innerWidth,vh=innerHeight,full=Math.min(vh,vw/1.5),m=Math.max(8,vw*.015),set=(k,v)=>o.style.setProperty(k,v.toFixed(1)+'px');"
          "o.classList.remove('side');const pb=parseFloat(getComputedStyle(o).paddingBottom)||0,gap=Math.max(8,vh*.02),avail=vh-t.offsetHeight-pb-gap;"
          "const hs=Math.max(0,Math.min(full,avail)),col=Math.min(400,Math.max(240,vw*.26)),hd=Math.max(0,Math.min(vh,(vw-col-2*m)/1.5));"
          "let h,top,left;"
          "if(hd>hs*1.08&&hd>=vh*.5){o.classList.add('side');set('--fm',m);left=m;"
          # a long description gets a wider column: shrink the painting step by step until the text fits beside it
          " for(h=hd;;h*=.93){set('--tw',vw-left-h*1.5-m);if(t.offsetHeight<=vh-4||h*.93<Math.max(hs,vh*.42))break}top=(vh-h)/2;"
          " if(t.offsetHeight>vh-4){o.classList.remove('side');h=Math.min(full,Math.max(avail,vh*.6));left=(vw-h*1.5)/2;top=Math.max(0,Math.min((avail-h)/2,vh-h))}}"
          "else{h=Math.min(full,Math.max(avail,Math.min(full,vh*.6,hs>=vh*.45?hs:vh*.6)));if(hs>=vh*.45)h=hs;left=(vw-h*1.5)/2;top=Math.max(0,Math.min((avail-h)/2,vh-h))}"
          "set('--fh',h);set('--fw',h*1.5);set('--ft',top);set('--fl',left);if(dt)o.classList.add('det')};"
          "go();addEventListener('resize',go)}\n"
          "function fxIntro(){")
_CSSFF = (
    # the painting fills the window as a blurred, darkened backdrop ...
    '#fxin.fig::before{content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;'
    '-webkit-backdrop-filter:blur(22px) brightness(.45) saturate(.9);backdrop-filter:blur(22px) brightness(.45) saturate(.9)}'
    # ... and sits whole on top of it, 3:2, as large as the window allows, its edges fading into the backdrop
    '#fxin.fig::after{content:"";position:absolute;z-index:-1;pointer-events:none;left:var(--fl,calc(50% - min(100vw,150vh) / 2));top:var(--ft,calc(50% - min(100vh,66.667vw) / 2));'
    'width:var(--fw,min(100vw,150vh));height:var(--fh,min(100vh,66.667vw));'
    'background:linear-gradient(#0000 60%,#0009 100%),radial-gradient(ellipse at 50% 45%,#0000 60%,#0006 100%),var(--fig) center/100% 100% no-repeat;'
    '-webkit-mask-image:linear-gradient(90deg,#0000,#000 3%,#000 97%,#0000),linear-gradient(#0000,#000 3%,#000 97%,#0000);'
    '-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#0000,#000 3%,#000 97%,#0000),linear-gradient(#0000,#000 3%,#000 97%,#0000);'
    'mask-composite:intersect}'
    # side by side: the text in a column to the right of the painting
    '#fxin.fig.side{place-items:center end;padding:0 var(--fm,12px) 0 0}'
    '#fxin.fig.side .fxin-in{width:var(--tw);box-sizing:border-box;padding:12px 10px;background:none}'
    '#fxin.fig.side .fxin-n{font-size:clamp(22px,min(3.4vw,7vh),48px)}'
    '#fxin.fig.side .fxin-l{font-size:clamp(12px,calc(1.4vh + 6px),18px)}'
)
out = rep(out, "#fxin.fig .fxin-ic{font-size:0;filter:none}", _CSSFF + "#fxin.fig .fxin-ic{font-size:0;filter:none}")

# 5. Odysseus's boss and elite splash (patch50) is a close-up painting that fills the screen. On a very wide window it
#    cropped from the top too, cutting off Helios's head, Hector's crest and Circe's crown; it now keeps the top edge
#    and crops only from the bottom, behind the text.
out = rep(out, "var(--bart) center 35%/cover no-repeat", "var(--bart) center top/cover no-repeat")

# 6. The lore goes behind a Details button (Ben, Dec 2026: "make another button on the screen that says 'details' and put
#    the white text behind that"). The screen shows only the essentials: what kind of foe, its name, its gameplay hint
#    and its trump card, so the painting gets the room. Details opens the whole lore, not just its first two sentences.
out = rep(out, r"""const lore=boss&&B.lore?B.lore.split(/(?<=\.)\s+/).slice(0,2).join(' '):((B.lore?B.lore.split(/(?<=\.)\s+/).slice(0,2).join(' ')+'<span class="fxin-h">'+fxDot(B.hint)+'</span>':(B.hint||''))),tn=""",
          r"""const lr=B.lore||'',ht=boss?'':fxDot(B.hint||''),lore=lr||ht,tn=""")
out = rep(out, """<div class="fxin-n">${B.n}</div>${lore?`<div class="fxin-l">${lore}</div>`:''}${tn?`<div class="fxin-t"><span>Trump</span>${tn}</div>`:''}<div class="fxin-c">Click to begin</div></div>`;""",
          """<div class="fxin-n">${B.n}</div>${ht?`<div class="fxin-h">${ht}</div>`:''}${tn?`<div class="fxin-t"><span>Trump</span>${tn}</div>`:''}${lr?`<div class="fxin-l">${lr}</div>`:''}<div class="fxin-b">${lr?'<button type="button" class="fxin-d">Details</button>':''}<div class="fxin-c">Click to begin</div></div></div>`;""")
out = rep(out, "document.body.appendChild(o);if(fig)fxFit(o);",
          "document.body.appendChild(o);{const db=o.querySelector('.fxin-d');if(db){db.addEventListener('click',e=>{e.stopPropagation();o.classList.add('det');db.blur()});o.addEventListener('click',e=>{if(o.classList.contains('det')){e.stopImmediatePropagation();o.classList.remove('det')}},true)}}if(fig)fxFit(o);")
out = rep(out, "if(lore)tl.from(o.querySelector('.fxin-l'),{opacity:0,y:10,duration:.6},'-=.2');",
          "if(ht)tl.from(o.querySelector('.fxin-h'),{opacity:0,y:10,duration:.6},'-=.2');")
out = rep(out, "tl.from(o.querySelector('.fxin-c'),{opacity:0,duration:.5},'+=.3');",
          "tl.from(o.querySelectorAll('.fxin-b>*'),{opacity:0,duration:.5},'+=.3');")
_CSSDET = (
    '#fxin .fxin-in>.fxin-h{display:block;margin:10px auto 0;max-width:34em;font-style:normal;font-size:clamp(13px,calc(1.2vh + 6px),17px);line-height:1.4;opacity:1;color:#eadcb4;text-shadow:0 1px 2px #000,0 0 8px #000,0 0 16px #000}'
    '#fxin .fxin-l{display:none}'
    # Details opens the lore in a panel over the screen; a tap anywhere closes it again (and doesn't start the fight)
    '#fxin.det .fxin-l{display:block;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:5;box-sizing:border-box;'
    'width:min(600px,90vw);max-height:86vh;overflow:auto;margin:0;padding:clamp(14px,3vh,26px) clamp(16px,3vw,30px);border-radius:14px;'
    'background:#0d0a07f2;border:1px solid #c9a24a77;box-shadow:0 0 0 100vmax #0009,0 10px 40px #000;text-align:left;'
    'font-size:clamp(15px,calc(1.5vh + 7px),19px);line-height:1.5}'
    '#fxin.det .fxin-l::after{content:"Tap anywhere to close";display:block;margin-top:12px;text-align:center;font:12px var(--fb);'
    'font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:#eadcb4;opacity:.6}'
    # side by side on a short window: the trump banner scales with the window height
    '#fxin.fig.side .fxin-t{font-size:clamp(13px,2.6vh,20px);padding:clamp(3px,.8vh,6px) clamp(10px,1.8vh,18px)}'
    '#fxin.fig.side .fxin-t span{font-size:clamp(8px,1.4vh,11px)}'
    '#fxin .fxin-b{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;margin-top:14px}'
    '#fxin .fxin-b .fxin-c{margin:0}'
    '#fxin .fxin-d{font:600 13px var(--fb);letter-spacing:.12em;text-transform:uppercase;color:#f0dca4;background:#0009;'
    'border:1px solid #c9a24a99;border-radius:999px;padding:6px 16px;cursor:pointer;text-shadow:0 1px 2px #000}'
    '#fxin .fxin-d:hover{background:#000c;border-color:#e6c06a;color:#fff3cc}'
)
out = rep(out, "#fxin.fig .fxin-ic{font-size:0;filter:none}", _CSSDET + "#fxin.fig .fxin-ic{font-size:0;filter:none}")
