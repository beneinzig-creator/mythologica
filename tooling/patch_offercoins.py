# patch_offercoins (Dec 2026, Ben): numbered Offering coins.
# The Offer button on an army member with art was the hero's coin with a painted digit laid over it ("+2").
# It is now one coin image per value, with the number struck into the coin (art/game/icons/[<hero>/]offering_N.png,
# 0-6, made by art/make_offer_coins.swift), same size on the card but much easier to read at phone sizes.
# On phones (landscape, 520 px tall or less) the coin is twice its desktop share of the art (29%, about 16 px on screen), so the number can be read (Ben).
# Values with no image (7+), or an image that fails to load, fall back to the plain number on the old coin.
def _oo(a, b):
    global out
    assert out.count(a) == 1, ('patch_offercoins', a[:60], out.count(a))
    out = out.replace(a, b)
_oo("""title="Offer for ${ofv(c)} mana">${ARTF[c.id]?OBI:'💀'}${ofv(c)}</b>""",
    """title="Offer for ${ofv(c)} mana">${ARTF[c.id]?OBC(ofv(c)):'💀'+ofv(c)}</b>""")
_oo("""class="ob so">${ARTF[c.id]?OBI:'💀'}${sv(c)}</b>""",
    """class="ob so">${ARTF[c.id]?OBC(sv(c)):'💀'+sv(c)}</b>""")
out = out[:out.rindex("</script>")] + """
/* ===== patch_offercoins: numbered Offering coins ===== */
const OBCS={odin:'odin/',wukong:'wukong/',thoth:'thoth/'};
function OBC(v){if(!(v>=0&&v<=6&&v%1==0))return OBI+v;let h='';try{h=OBCS[document.documentElement.dataset.hero]||''}catch(e){}return`<img class="obn" src="art/game/icons/${h}offering_${v}.png" alt="${v}" draggable="false" onerror="this.replaceWith(document.createTextNode(this.alt))">`}
try{const st=document.createElement('style');st.id='poffc';st.textContent='.cd.af .ar>.ob:has(.obn){background:none!important}.cd.af .ar>.ob .obn{display:block;width:100%;height:100%;pointer-events:none}.ob .obn{width:1.6em;height:1.6em}@media (max-height:520px){.cd.af .ar>.ob:has(.obn){width:29%}}';document.head.appendChild(st)}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
