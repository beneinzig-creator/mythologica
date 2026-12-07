# patch_particles: a Particles slider in Settings (Ben, Dec 2026: the backdrops' particles are distracting).
# Four steps, Off / Low / Normal / High, saved as myth_ptc (0-3, default 2 = Normal, the look before this patch).
# It scales every backdrop's particles, not just fights: PTC2 (fx2.js) draws the same canvas for fights, the map,
# camp, victory/defeat and home, so one setting calms them all. Counts per layer are x0 / x0.3 / x1 / x2
# (the per-layer cap of 170 doubles on High). Off draws nothing: no particles, no lightning flashes, the canvas is
# hidden and its animation loop stops. Moving the slider reseeds the canvas at once, no reload.
# Reduced animations already turns PTC2 off completely, so the slider is greyed out while that is on.

# PTC2: a level multiplier, read once from localStorage and cached until the slider moves
_oc("const PSPEC=(()=>{",
    "const PLN=['Off','Low','Normal','High'],PLM=[0,.3,1,2];let PLVv=null;\n"
    "function PLI(){let v=2;try{v=parseInt(lsGet('myth_ptc','2'),10)}catch(e){}return v>=0&&v<=3?v:2}\n"
    "function PLV(){if(PLVv==null)PLVv=PLM[PLI()];return PLVv}\n"
    "const PSPEC=(()=>{")
_oc("nextFlash=performance.now()+rr(4000,9000);if(!spec)return;const area=W*H/1e6;",
    "nextFlash=performance.now()+rr(4000,9000);if(cv)cv.style.display=PLV()?'':'none';if(!spec||!PLV())return;const area=W*H/1e6;")
_oc("const n=Math.min(170,Math.max(1,Math.round(L.n*area*2.5)));",
    "const n=Math.min(170*Math.max(1,PLV()),Math.max(1,Math.round(L.n*area*2.5*PLV())));")
_oc("if(fl&&t>nextFlash){flash=1;",
    "if(fl&&PLV()&&t>nextFlash){flash=1;")
_oc("return{set,get key(){return key}}})();",
    "function redo(){if(!cv)return;seed();if(!PLV()){cx.clearRect(0,0,W,H);flash=0;if(raf)cancelAnimationFrame(raf);raf=0}else if(!raf)raf=requestAnimationFrame(step)}\n"
    " return{set,redo,get key(){return key},get count(){return parts.length},get running(){return !!raf}}})();")
# with Off, set() (called on every render) must not restart the loop
_oc("seed();if(!raf)raf=requestAnimationFrame(step);cv.dataset.scene=k}",
    "seed();if(!raf&&PLV())raf=requestAnimationFrame(step);cv.dataset.scene=k}")

# Settings panel: the slider row under Animations, kept by Reset progress
_oc("const SETKEEP=['myth_mute','myth_vol','myth_rmo','myth_tips'];",
    "const SETKEEP=['myth_mute','myth_vol','myth_rmo','myth_tips','myth_ptc'];")
_oc("o.addEventListener('input',e=>{if(e.target.id=='setvol')",
    "o.addEventListener('input',e=>{if(e.target.id=='setptc'){lsSet('myth_ptc',e.target.value);PLVv=null;try{PTC2.redo()}catch(x){}const l=document.getElementById('setpl');if(l)l.textContent=PLN[+e.target.value]||'';e.target.setAttribute('aria-valuetext',PLN[+e.target.value]||'');return}if(e.target.id=='setvol')")
_oc("v=Math.round(SVOL()*100);\n o.innerHTML=",
    "v=Math.round(SVOL()*100),pl=PLI();\n o.innerHTML=")
_oc("${rmo?'Reduced':'Full'}</button></div>",
    "${rmo?'Reduced':'Full'}</button></div>\n"
    "  <label class=\"srow\" for=\"setptc\"${rmo?' title=\"Particles are off while animations are reduced\"':''}><span>Particles <b id=\"setpl\">${rmo?'Off':PLN[pl]}</b></span><input type=\"range\" id=\"setptc\" min=\"0\" max=\"3\" step=\"1\" value=\"${pl}\" aria-valuetext=\"${PLN[pl]}\"${rmo?' disabled':''}></label>")
_oc("Your sound and animation settings stay.", "Your settings stay.")
print('particles slider ok')
