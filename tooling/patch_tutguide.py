# patch_tutguide (Ben, Dec 26 2026): "you can only do what the tutorial is telling you to do ... if the player tries to do
# anything besides what you're supposed to do, it says Not now", a bigger guide panel in the hover boxes' parchment, and an
# enemy that fights back exactly as scripted. Code and notes in tutguide.js, the lesson itself in tutorial.js (ody1).
# In a lesson: the turn never ends by itself, and Undo is off (both would step around the guide).
_o="const idle=()=>{const p=G.p;return!"
assert out.count(_o)==1;out=out.replace(_o,"const idle=()=>{const p=G.p;return!G.tut&&!")
_o="const uOK=()=>!!(G&&G.p"
assert out.count(_o)==1;out=out.replace(_o,"const uOK=()=>!!(G&&!G.tut&&G.p")
# the hover box keeps clear of the guide panel, as it does of the cards
_o="FPEN=a=>{const o=FL.reduce("
assert out.count(_o)==1;out=out.replace(_o,"TPN=document.documentElement.classList.contains('tutfight')&&document.getElementById('tutc'),TPR=TPN?TPN.getBoundingClientRect():null,"+_o)
_o="+(q>0?2e5+q:0)}"
assert out.count(_o)==1;out=out.replace(_o,"+(q>0?2e5+q:0)+(TPR&&ov(a,TPR)>0?2e6+ov(a,TPR)*10:0)}")
_tgcss=r"""
html.tutfight #app>.mid{display:none!important}
/* the guide, the run tips and "Not now" are the painted scroll every hover uses (patch_hoverscroll), a size larger */
html:root body #tutc,html:root body #tutno{box-sizing:border-box;color:#241307!important;text-shadow:none!important;background:none!important;box-shadow:none!important;border-radius:0!important;border-style:solid!important;border-color:transparent!important;border-width:var(--hsh) var(--hsw)!important;
 border-image:url(art/game/map3d/ui/tip.webp) 104 186 104 186 fill/var(--hsh) var(--hsw) stretch!important;filter:brightness(.97) drop-shadow(0 8px 9px #000c)}
#tutc{--hsh:20px;--hsw:36px}html.tutfight:not(.ph) #tutc{--hsh:27px;--hsw:48px}html.ph #tutc{--hsh:12px;--hsw:21px}
html:root:root:root:root body #tutc.hsm{overflow:visible!important}
html.tutfight:not(.ph) #tutc{width:min(620px,44vw)!important;font-size:22px;line-height:1.4;padding:8px 12px 8px!important}
/* the armies stand left of the panel, so no card is ever under it */
html.tutfight:not(.ph) .board .fld>.lys{translate:-16vw 0}
html.tutfight.ph .board .fld>.lys{translate:-13vw 0}
html.tutfight .cd.tuthi{outline:4px solid #ffd873!important;outline-offset:3px;box-shadow:0 0 0 2px #3b2508,0 0 34px 8px #ffcf5acc!important}
html.tutfight:not(.ph) #tutc .tutch{font-size:24px;margin-bottom:4px}
html.tutfight:not(.ph) #tutc .tutch span{font-size:17px;opacity:1;color:#4a2c12}
html.tutfight:not(.ph) #tutc .tutcb .b{font-size:20px;padding:8px 30px}
html.tutfight:not(.ph) #tutc .tutx{font-size:15px}
#tutc .tutpr{display:block;height:3px;margin:0 0 9px;background:#3b2c1433;border-radius:2px;overflow:hidden}
#tutc .tutpr>i{display:block;height:100%;background:#7a2a12;transition:width .3s}
#tutc .tutcm{color:#1d150b}
#tutc .tutcm b,#tutc .tutdo b{color:#7a1f0c!important}
#tutc .tutdo{margin-top:9px;padding:7px 12px;background:#2a1c0c;color:#f3e6c6;border-radius:5px;font-weight:600}
#tutc .tutdo b{color:#ffd98a!important}
@keyframes tutnudge{0%,100%{transform:none}20%{transform:translateX(-9px)}45%{transform:translateX(8px)}70%{transform:translateX(-5px)}}
#tutc.nudge{animation:tutnudge .38s ease-out}
#tutno{position:fixed;white-space:nowrap;z-index:540;pointer-events:none;translate:-50% -100%;opacity:0;padding:3px 12px;font:600 22px/1.3 var(--fb);--hsh:15px;--hsw:27px}
@keyframes tutno{0%{opacity:0;transform:translateY(8px)}12%,70%{opacity:1;transform:none}100%{opacity:0}}
#tutno.on{animation:tutno 1.3s ease-out forwards}
/* phone: the panel sits at the top, so the items under it (Names, Runes, the Staff) can still be tapped */
html.ph #tutc{font-size:13px!important;top:42px!important;bottom:auto!important}html.ph.tutfight .tutch{font-size:12.5px;letter-spacing:.01em;align-items:baseline;gap:8px}.tutch span{white-space:nowrap}html.ph .tutch span{opacity:.9}html.ph #tutno{font-size:15px;--hsh:10px;--hsw:18px}
@media (prefers-reduced-motion:reduce){#tutc.nudge{animation:none}}
"""
_i=out.rindex('</script>')
out=out[:_i]+"\nconst TUTGCSS="+repr(_tgcss)+";"+open(S+'tutguide.js',encoding='utf-8').read()+out[_i:]
