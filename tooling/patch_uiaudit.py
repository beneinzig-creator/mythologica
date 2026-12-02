# patch_uiaudit: fixes from the full UI audit of 1 Dec 2026 (desktop 1440x900, phone landscape 740x360).
#
# 1. Phone Sandbox: the controls took the whole screen and the card pool / deck were squeezed to 0-28px with no way
#    to scroll. The Sandbox now scrolls on phones and the card area gets a full screen of height below the controls.
# 2. Phone fight top bar: the turn message (.mid) sat on the opponent's mana and hand. It now sits just under the top
#    bar on the right, in the space beside the opponent's row; the top bar also stops short of the sound / menu
#    buttons so the opponent's hand isn't under them.
# 3. Tip boxes (#tutc, the "Got it" tips only, not the lessons) are placed where they cover the least: cards, map
#    places, buttons, titles and the fight bars are measured and the emptiest of 8 spots is used (top-right first,
#    as before, when it is free). Tips sit above hover boxes and the defeated-opponent portrait, so their text and
#    "Got it" are never hidden. On phones tips are compact (44% of the width) so there is room to put them aside.
# 4. Opponent name: the fitter only checked whole pixels, so names 1-30px too long kept their "..." (Circe, Jormungandr,
#    the Gold and Silver Horn Kings, Ahriman). It now measures the real text width, and may shrink a name to 62%
#    (was 72%) so the three longest names fit too.
# 5. Phone home: with four buttons on two rows, "Select a hero" fell off the bottom, and with a saved run (Continue
#    button) the portraits were entirely below the screen. The small buttons get short labels and fit one row, the
#    Continue block and spacing are tighter, and portraits shrink a little only when Continue is showing.
# 6. Phone draft: the "Tap again to pick this card" hint sat on the title; it now sits at the bottom of the screen.
# 7. Phone map: the stats lines (action points, victory points, life) get a parchment backing so the icons show.
# 8. Phone wording: the click -> tap rewording only ran when the screen redrew, so text added afterwards (elite
#    intros, tips) still said "click". It now also runs on text added later.

# --- 4. opponent name fitter: measure the real text width ---------------------------------------------------------
_b3("while(b.scrollWidth>b.clientWidth&&f>f0*.72){",
    "const tw=()=>{try{const r=document.createRange();r.selectNodeContents(b);return r.getBoundingClientRect().width-b.getBoundingClientRect().width}catch(e){return 0}};"
    "while((b.scrollWidth>b.clientWidth||tw()>0.5)&&f>f0*.62){")
_b3("f=Math.max(f0*.72,f-.5);b.style.fontSize=f+'px'", "f=Math.max(f0*.62,f-.5);b.style.fontSize=f+'px'")

_CSSUA = r"""
html.ph .ov.sbx{overflow-y:auto!important;-webkit-overflow-scrolling:touch;align-items:flex-start}
html.ph .ov.sbx .ovb.sbxb{height:auto!important;max-height:none!important;overflow:visible!important}
html.ph .sbx .sbxm{flex:none!important;height:calc(var(--vh,100vh) - 20px)!important;min-height:240px}
html.ph .sbx .sbxp{min-height:0}
html.ph #app .mid{top:46px!important;right:6px!important;left:auto!important;width:min(200px,27vw)!important;max-width:none}
html.ph #app .top{padding-right:96px!important}
#tutc{z-index:530!important}
html.ph #tutc{width:min(320px,44vw)!important;font-size:11.5px!important;line-height:1.3;padding:6px 9px!important;border-width:9px!important}
html.ph #tutc .tutcb .b{padding:3px 12px!important;font-size:11px!important}
html.ph .hsel:has([data-b="cont"]) .chrow .htile .hic{width:min(21vw,30vh,130px)!important;height:min(21vw,30vh,130px)!important}
html.ph #app .dft.hsel{gap:7px!important;padding-top:6px!important;padding-bottom:6px!important}
html.ph #app .hsel>div:has(>[data-b="cont"]){margin:0!important}
html.ph #app .hsel [data-b="cont"]{font-size:12px!important;padding:4px 14px!important}
html.ph #app .hsel div:has(>[data-b="cont"])>.dsub{font-size:10px!important;margin-top:2px!important}
html.ph #app .hsel .hbtns .b{font-size:10px!important}
html.ph #loupe.hintonly{top:auto!important;bottom:6px!important;left:50%!important;transform:translateX(-50%)!important}
html.ph .mapscr>.dsub{background:linear-gradient(#ebdfc2,#ddd0af);color:#2a1d0c!important;border-radius:6px;padding:3px 7px;box-shadow:0 2px 8px #0008}
"""

_JSUA = (
"/* ===== patch_uiaudit: UI audit fixes ===== */\n"
"try{const st=document.createElement('style');st.id='pua';st.textContent=" + repr(_CSSUA) + ";document.body.appendChild(st)}catch(e){}\n"
# 3. tip placement
"function tipFit(){try{const el=document.getElementById('tutc');if(!el||el.style.display=='none'||!el.querySelector('[data-b^=\"tipok\"]'))return;"
"['left','top','right','bottom'].forEach(p=>el.style.removeProperty(p));const W=innerWidth,H=innerHeight,m=8,w=el.offsetWidth,h=el.offsetHeight;if(!w||!h)return;"
"const T=[];const add=(sel,k)=>document.querySelectorAll(sel).forEach(e=>{if(el.contains(e)||e.closest('#kdock,#insp,#ldov'))return;const r=e.getBoundingClientRect();if(r.width>1&&r.height>1&&r.bottom>0&&r.top<H)T.push([r,k])});"
"add('#app .fld .cd,#app .dcards .cd,#app .wn,#app .htile',4);add('#app .hand .cd',2);add('#app button,#app .b,.ctl .b',3);add('#app .ovt,#app .dsub,#app .eh,#app .eHand,#app .mid,#app .me',1);"
"const ov=(a,r)=>Math.max(0,Math.min(a.r,r.right)-Math.max(a.l,r.left))*Math.max(0,Math.min(a.b,r.bottom)-Math.max(a.t,r.top));"
"const R=el.getBoundingClientRect(),cand=[[R.left,R.top],[W-w-m,m],[m,m],[W-w-m,H-h-m],[m,H-h-m],[(W-w)/2,m],[(W-w)/2,H-h-m],[W-w-m,(H-h)/2],[m,(H-h)/2]];"
"let best=null;cand.forEach(([x,y],i)=>{x=Math.max(m,Math.min(W-w-m,x));y=Math.max(m,Math.min(H-h-m,y));const a={l:x,t:y,r:x+w,b:y+h};const s=T.reduce((t,[r,k])=>t+ov(a,r)*k,0)+i*50;if(!best||s<best[0])best=[s,x,y,i]});"
"if(best){el.style.setProperty('left',Math.round(best[1])+'px','important');el.style.setProperty('top',Math.round(best[2])+'px','important');el.style.setProperty('right','auto','important');el.style.setProperty('bottom','auto','important')}}catch(e){}}\n"
"{const r0=render;render=function(){const o=r0.apply(this,arguments);try{requestAnimationFrame(tipFit);setTimeout(tipFit,450);setTimeout(tipFit,1300)}catch(e){}return o}}\n"
"try{addEventListener('resize',()=>setTimeout(tipFit,80));const go=()=>{const el=document.getElementById('tutc');if(!el)return setTimeout(go,500);new MutationObserver(()=>{requestAnimationFrame(tipFit)}).observe(el,{childList:true})};go()}catch(e){}\n"
# 5b. phone home: short labels so the four small buttons fit one row (full wording kept as the tooltip / on desktop)
"try{const HSL=[['[data-b=\"tutmenu\"]','How to play'],['[data-sx=\"open\"]','Sandbox'],['[data-hs=\"open\"]','Hot-seat duel'],['[data-net=\"open\"]','Online duel']];"
"const phLab=()=>{document.querySelectorAll('#app .hbtns .b').forEach(b=>{const L=HSL.find(([q])=>b.matches(q));if(!L)return;if(!b.dataset.full)b.dataset.full=b.textContent;const t=PHON?L[1]:b.dataset.full;if(b.textContent!==t){b.textContent=t;b.title=PHON?b.dataset.full:''}})};"
"const a=document.getElementById('app');if(a)new MutationObserver(phLab).observe(a,{childList:true,subtree:true});phLab()}catch(e){}\n"
# 8. phone click -> tap on text added after a redraw
"try{const tapTx=root=>{if(!PHON||!root)return;const wk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let nd;while(nd=wk.nextNode()){const v=nd.nodeValue;if(/[Cc]lick|[Hh]over/.test(v)&&!(nd.parentNode&&nd.parentNode.closest&&nd.parentNode.closest('script,style')))"
"nd.nodeValue=v.replace(/\\bClick\\b/g,'Tap').replace(/\\bclick\\b/g,'tap').replace(/\\bClicking\\b/g,'Tapping').replace(/\\bhover(ing)? over\\b/gi,'tap').replace(/\\bHover\\b/g,'Tap').replace(/\\bhover\\b/g,'tap')}};"
"new MutationObserver(ms=>{if(!PHON)return;for(const mu of ms)for(const n of mu.addedNodes){if(n.nodeType==1)tapTx(n);else if(n.nodeType==3&&n.parentNode)tapTx(n.parentNode)}}).observe(document.body,{childList:true,subtree:true})}catch(e){}\n"
)
_b3("showChars();\n</script>", _JSUA + "showChars();\n</script>")
