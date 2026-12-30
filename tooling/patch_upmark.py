# patch_upmark (Ben, 2026-12-29: "the icon that signifies that a card is upgraded is weak"): an upgraded card wears a small painted shield at the
# lower left of its picture, across from the offering coin and a little bigger than it, with one chevron for each upgrade (three at most; past
# that, the number too). Each hero has his own shield (Odysseus a round hoplite's, Odin a Viking kite, Wukong a cloud-topped Chinese one), and its
# colours and wear follow the card's frame: common, uncommon, rare, legendary. Thoth keeps one red badge until he gets his own.
# It replaces the little stars after the name. Every screen draws its cards with card(), so all of them have it.
# On phones the coin sits at the lower left, so there the shield goes to the upper left.
# Art: art/game/icons/[odin/|wukong/]upg_<c|u|r|l><1-3>.webp, thoth/upg1-3.webp (prompts in art/icons/<hero>/upg*.json). Test: ut99_upmark.js.
def _um(a,b):
    global out
    assert out.count(a)==1,('patch_upmark',out.count(a),a[:90]);out=out.replace(a,b)
_um("const k=c.rec&&c.rec.k?'★'.repeat(c.rec.k):'',cc=cost(c)","const cc=cost(c)")
_um("${d[0]}${k}</b>${c.rec&&c.rec.bl","${d[0]}</b>${c.rec&&c.rec.bl")
_um("${ARTF[c.id]?'':d[7]}${so}</div>","${ARTF[c.id]?'':d[7]}${upMark(c)}${so}</div>")
_JSUM=r"""
/* ===== patch_upmark: the badge of an upgraded card ===== */
/* whose shield and which colours: read from the card's frame (c, us, or, wl, ...); a frame that belongs to no hero takes the hero in play */
function upShield(id){const f=String(ARTF[id]&&afc(id)||''),m=/^([ow]?)([curl])s?$/.exec(f);if(m)return[{o:'odin/',w:'wukong/'}[m[1]]||'',m[2]];if(/^[tk]/.test(f))return['thoth/',''];
 const h=ARH();return h=='thoth'?['thoth/','']:[{odin:'odin/',wukong:'wukong/'}[h]||'',{U:'u',R:'r',L:'l'}[RAR[id]]||'c']}
function upMark(c){const n=c.rec&&c.rec.k|0;if(!(n>0))return'';const[d,r]=upShield(c.id);return`<span class="upk" role="img" aria-label="Upgraded${n>1?' '+n+' times':''}" style="background-image:url(art/game/icons/${d}upg${r?'_'+r:''}${Math.min(3,n)}.webp)">${n>3?`<u>${n}</u>`:''}</span>`}
try{const st=document.createElement('style');st.id='upkst';st.textContent=`
.cd .ar>.upk{position:absolute;left:2%;bottom:3.5%;width:21%;aspect-ratio:1;background:center/contain no-repeat;filter:drop-shadow(0 0 .5px #140a04) drop-shadow(.5px 1px 1px #000c);pointer-events:none;z-index:2}
.cd:has(>.glp) .ar>.upk{left:13%}
html.ph :is(.fld,.hand) .cd .ar>.upk{top:2%;bottom:auto;left:2%;width:33%}
html.ph :is(.fld,.hand) .cd:has(>.glp) .ar>.upk{left:24%}
.cd .upk>u{position:absolute;right:-6%;bottom:2%;font:700 9px/1 var(--fd,Georgia),Georgia,serif;text-decoration:none;color:#fff3cf;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 2px #000}
`;document.body.appendChild(st)}catch(e){}
"""
assert '</script' not in _JSUM
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSUM+out[_i:]
