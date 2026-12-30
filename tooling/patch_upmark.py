# patch_upmark (Ben, 2026-12-29: "the icon that signifies that a card is upgraded is weak"): an upgraded card wears a painted war badge at the
# lower left of its picture, across from the offering coin, with one gold chevron for each upgrade (three at most; past that, the number too).
# It replaces the little stars after the name, so the name has its whole bar again. Every screen draws its cards with card(), so all of them have it.
# On phones the coin sits at the lower left, so there the badge goes to the upper left.
# Art: art/game/icons/upg1-3.webp (prompts in art/icons/upg*.json). Test: ut99_upmark.js.
def _um(a,b):
    global out
    assert out.count(a)==1,('patch_upmark',out.count(a),a[:90]);out=out.replace(a,b)
_um("const k=c.rec&&c.rec.k?'★'.repeat(c.rec.k):'',cc=cost(c)","const cc=cost(c)")
_um("${d[0]}${k}</b>${c.rec&&c.rec.bl","${d[0]}</b>${c.rec&&c.rec.bl")
_um("${ARTF[c.id]?'':d[7]}${so}</div>","${ARTF[c.id]?'':d[7]}${upMark(c)}${so}</div>")
_JSUM=r"""
/* ===== patch_upmark: the badge of an upgraded card ===== */
function upMark(c){const n=c.rec&&c.rec.k|0;return n>0?`<span class="upk" role="img" aria-label="Upgraded${n>1?' '+n+' times':''}" style="background-image:url(art/game/icons/upg${Math.min(3,n)}.webp)">${n>3?`<u>${n}</u>`:''}</span>`:''}
try{const st=document.createElement('style');st.id='upkst';st.textContent=`
.cd .ar>.upk{position:absolute;left:-3.5%;bottom:2.5%;width:25%;aspect-ratio:1;background:center/contain no-repeat;filter:drop-shadow(0 0 .7px #140a04) drop-shadow(0 0 .7px #140a04) drop-shadow(.6px 1.4px 1.2px #000b);pointer-events:none;z-index:2}
.cd:has(>.glp) .ar>.upk{left:15%}
.cd.af:has(.upk)>.ar{overflow:visible}
html.ph :is(.fld,.hand) .cd .ar>.upk{top:0;bottom:auto;left:-2%;width:36%}
html.ph :is(.fld,.hand) .cd:has(>.glp) .ar>.upk{left:24%}
.cd .upk>u{position:absolute;right:-6%;bottom:2%;font:700 9px/1 var(--fd,Georgia),Georgia,serif;text-decoration:none;color:#fff3cf;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 2px #000}
`;document.body.appendChild(st)}catch(e){}
"""
assert '</script' not in _JSUM
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSUM+out[_i:]
