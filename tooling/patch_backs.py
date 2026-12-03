# patch_backs (Dec 2026): new card backs and loading screen.
#  - each hero has its own painted back (art/game/back/back_<hero>.jpg); the hero's emblem still sits in the middle,
#    nudged per hero to the centre of that back's medallion
#  - every opponent has its own back (art/game/back/en/<SCN id>.jpg) with an emblem drawn from its medallion; the
#    enemy's hand and library show it (opponents with no back, e.g. tutorials and hot-seat, keep the normal rules)
#  - in hot-seat the other player's piles show their own hero's back
#  - the loading screen is a dark star chart on vellum instead of the dark blue gradient
out=rep(out,'<div class="eHand">','<div class="eHand"${ENB()}>')
out=rep(out,"""<div class="cb pile${e.deck.length?'':' empty'}">""","""<div class="cb pile${e.deck.length?'':' empty'}"${ENB()}>""")
_BK = {'ody': ('30%', '40%'), 'odin': ('30%', '41%'), 'wukong': ('28%', '43%'), 'thoth': ('30%', '41%')}
_css = ''.join(
    f'html[data-hero="{h}"] .cb:not(.gy){{background-image:url(art/game/back/back_{h}.jpg),radial-gradient(circle,#8a3d1a,#4a1c0c 75%)}}'
    f'html[data-hero="{h}"] .cb:not(.gy)::after{{inset:{t} 28% {b}}}'
    f'html.hson[data-opp="{h}"] .eHand .cb:not(.gy),html.hson[data-opp="{h}"] .decks .cb.pile:not(.mine):not(.gy){{background-image:url(art/game/back/back_{h}.jpg),radial-gradient(circle,#8a3d1a,#4a1c0c 75%)!important}}'
    f'html.hson[data-opp="{h}"] .eHand .cb:not(.gy)::after,html.hson[data-opp="{h}"] .decks .cb.pile:not(.mine):not(.gy)::after{{inset:{t} 28% {b}!important}}'
    for h, (t, b) in _BK.items())
_css += ('.eHand[style*="--eb"] .cb:not(.gy),.decks .cb.pile[style*="--eb"]:not(.mine):not(.gy){background-image:var(--eb),radial-gradient(circle,#3a1a10,#140806 75%)!important}'
         '.eHand[style*="--eb"] .cb:not(.gy)::after,.decks .cb.pile[style*="--eb"]:not(.mine):not(.gy)::after{display:none!important}'
         'html #ldov{background:radial-gradient(ellipse at 50% 46%,#0000 0%,#0000 30%,#0007 100%),url(art/game/back/loader.jpg) center/cover no-repeat,radial-gradient(ellipse at 50% 45%,#3a2414 0%,#1c100a 55%,#0a0604 100%)}')
out=rep(out,"\nshowChars();\n</script>","""
/* ===== patch_backs: per-hero and per-opponent card backs, loading screen ===== */
const ENBX=new Set("""+repr(sorted(f[:-4] for f in __import__('os').listdir(S+'../art/game/back/en') if f.endswith('.jpg')))+""");
function ENB(){try{if(document.documentElement.classList.contains('hson'))return'';const o=G&&G.e&&SCN[G.e.nm];return o&&ENBX.has(o.id)?' style="--eb:url(art/game/back/en/'+o.id+'.jpg)"':''}catch(e){return''}}
try{const st=document.createElement('style');st.id='pbacks';st.textContent=`"""+_css+"""`;document.head.appendChild(st)}catch(e){}
showChars();
</script>""")
