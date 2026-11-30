# patch_fightspace: fight-screen spacing and the hover box (Ben + playtester, Nov 2026).
#
# 1. Hover box over the battlefield. Two things got in the way while blocking:
#    a) On desktop a hovered army member zooms 1.45x. Enemy cards zoomed from their top edge, so they grew DOWN over
#       your own front row, and the zoomed card kept the mouse (it sits on top), so you couldn't reach your own card
#       to block with it. Your own cards grew UP over the enemy row the same way. Now enemy cards grow upward (into
#       the space by their hand). Your own cards keep growing upward from their bottom edge (growing them downward pushed
#       the stance button under your hand, so you couldn't switch to defense form). While blocks and attacks are being
#       set up (phases blockP / dmgP, html.fcmb) battlefield cards don't zoom at all: attackers are tapped (turned
#       sideways), and a zoomed sideways card spills onto the other row whichever way it grows.
#    b) The hover pop-up (#kdock) was placed "above the card first"; covering other cards cost almost nothing in the
#       placer's score (x0.004), so on narrower screens (phones especially) it landed right on top of neighbouring
#       army members. Now any spot touching a battlefield card is ruled out unless no free spot exists anywhere
#       (then the one covering the least is used). Extra candidates beside the whole battlefield (left / right /
#       above it) let it use the free side of the screen. If the normal box only fits far away (a corner), a wide
#       two-column box (.kdw) is tried, which fits in the band above the battlefield; the better of the two is used.
#       On phones the wide box is three short columns that fit over the hand strip, clear of the buttons. Spots on
#       the fight buttons (.ctl) are avoided too, less strongly than battlefield cards. It never takes clicks
#       (pointer-events:none). Known limit: on a phone there is no free spot for a HAND card's box, so it covers the
#       fewest battlefield cards it can (tooling/ut55_hover.js reports these as fieldHits).
# 2. Battlefield moved up into the empty band under the opponent's hand: the board starts 100px higher (scaled with
#    the screen, --zr) and its rows are top / free middle / bottom, so the enemy row rises while your row stays near
#    your hand. Sizes: battlefield cards +10%, your hand +5%, the opponent's hand +12%. On desktop this goes through
#    the existing size fitter (--czf / --czh), so equipment cards and patch_lanefit follow automatically; the
#    width cap that keeps 5 army members on screen is unchanged. Phones (html.ph) get the same sizes with zoom,
#    a smaller top padding and the board lifted 24px so the bigger rows still clear the hand. On phones the stance
#    (defense form) button sits inside the bottom of the card: hanging below it, the hand covered all but 5px of it.

# --- 2. size fitter: field +10%, hand +5% (the field's width cap stays as it was) ---------------------------
_b3("R.setProperty('--czf',(b(Math.min(.145*H,.8*W/5.5)/(104*zc))*1.15).toFixed(3));R.setProperty('--czh',(b(.14*H/(104*zc))*1.25).toFixed(3))",
    "R.setProperty('--czf',(Math.min(b(.145*H/(104*zc))*1.1,b(.8*W/5.5/(104*zc)))*1.15).toFixed(3));"
    "R.setProperty('--czh',(b(.14*H/(104*zc))*1.25*1.05).toFixed(3))")

# --- 1b. hover pop-up: never on a battlefield card when there is any free spot --------------------------------
_b3("const cand=[[cx-w/2,R.top-g-h,0],",
    "const FL=[...document.querySelectorAll('#app .fld .cd')].filter(c=>c!==cur&&!cur.contains(c)&&!c.contains(cur)).map(c=>c.getBoundingClientRect()).filter(r=>r.width)"
    ".map(r=>({left:r.left-4,top:r.top-4,right:r.right+4,bottom:r.bottom+4})),"
    "BT=FL.length?[...document.querySelectorAll('#app .ctl .b')].map(c=>c.getBoundingClientRect()).filter(r=>r.width):[],"
    "FPEN=a=>{const o=FL.reduce((s,r)=>s+ov(a,r),0),q=BT.reduce((s,r)=>s+ov(a,r),0);return(o>0?1e6+o*10:0)+(q>0?2e5+q:0)},"
    "FB=FL.length?{l:Math.min(R.left,...FL.map(r=>r.left)),r:Math.max(R.right,...FL.map(r=>r.right)),t:Math.min(R.top,...FL.map(r=>r.top))}:null;"
    "const cand=[...(FB?[[cx-w/2,FB.t-g-h,.5],[FB.r+g,cy-h/2,1.5],[FB.l-g-w,cy-h/2,1.7]]:[]),[cx-w/2,R.top-g-h,0],")
_b3("+others.reduce((s,r)=>s+ov(a,r),0)*.004};",
    "+others.reduce((s,r)=>s+ov(a,r),0)*.004+FPEN(a)};")
_b3("if(best[0]>=1e9){for(let y=m;", "if(best[0]>=1e5){for(let y=m;")

# Wide box: when the normal box only fits far from the card (a corner or the grid search), try it wider and shorter
# (it then fits in the band above the battlefield, beside the zoomed card) and keep whichever placement scores better.
_b3("let cur=null,tm=0;", "let cur=null,tm=0,KDN=null;")
_b3("dk.innerHTML=tt||fx.innerHTML;dk.classList.remove('vis');", "dk.innerHTML=tt||fx.innerHTML;dk.classList.remove('vis','kdw');KDN=null;")
_b3("dk.style.left=Math.round(best[1])+'px';",
    "if(FL.length){if(!dk.classList.contains('kdw')){if(best[0]>=4000){KDN=best;dk.classList.add('kdw');return place()}}"
    "else if(KDN&&KDN[0]<=best[0]){dk.classList.remove('kdw');best=KDN}}KDN=null;"
    "dk.style.left=Math.round(best[1])+'px';")

# --- CSS -------------------------------------------------------------------------------------------------------
_CSSFS = r"""
#kdock,#kdock *,#tip,.fld .cd .fxp{pointer-events:none!important}
@media (min-width:561px){
 html:not(.ph) .board{margin-top:calc(-100px * var(--zr,1));grid-template-rows:auto 1fr auto}
 html:not(.ph) body .eHand .cb{zoom:calc(1.2 * 1.12)}
 html:not(.ph) body .kc>.cd{zoom:calc(var(--czf,1) / 1.1 * 1.2)}
}
@media (hover:hover) and (min-width:561px){
 html:not(.ph) body .fld.fe .cd:hover{transform-origin:50% 100%}
}
#kdock.kdw{width:min(640px,calc(100vw - 40px))!important;column-count:2;column-gap:20px}#kdock.kdw p{break-inside:avoid}
html.ph #kdock.kdw{box-sizing:border-box;width:calc(100vw - 150px)!important;column-count:3;column-gap:12px;font-size:10.5px!important;line-height:1.2!important;padding:4px 8px!important;border-width:5px!important}
html.ph #kdock.kdw p{margin:0 0 2px!important}
html.fcmb:not(.ph) body .fld .cd:hover{scale:1!important;translate:none!important}
html.ph .board{margin-top:-24px;margin-bottom:10px;grid-template-rows:auto 1fr auto}
html.ph .board .fld.fe,html.ph .board .fld.fp{padding-top:8px}
html.ph .fld .lys .cd,html.ph .fld .itc>.cd{zoom:1.1}
html.ph .hand .cd{zoom:1.05}
html.ph .eHand .cb{zoom:1.12}
html.ph .fld.fp .lys .cd>.sb,html.ph .fld.fp .lys .cd.tap>.sb{top:auto!important;bottom:3px!important;left:50%!important;transform:translateX(-50%)!important}
"""
_JSFS = ("/* ===== patch_fightspace: battlefield higher, bigger cards, hover box off the battlefield ===== */\n"
         "try{const st=document.createElement('style');st.id='pfs';st.textContent=" + repr(_CSSFS) + ";document.body.appendChild(st)}catch(e){}\n")
_JSFS += ("{const r0=render;render=function(){const o=r0.apply(this,arguments);try{document.documentElement.classList.toggle('fcmb',!!(G&&['blockP','dmgP'].includes(G.phase)))}catch(e){}return o}}\n")
_b3("showChars();\n</script>", _JSFS + "showChars();\n</script>")
