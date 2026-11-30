# patch_hometidy: home screen tidy-up (Ben, Nov 2026). "How to play", "Sandbox" and "Hot-seat duel" were three
# separate items in the home screen's column, stacked between the title and the heroes with uneven gaps and widths,
# (on phones the screen even scrolled). They now sit in one row of equal-width buttons under "Choose your character",
# above the heroes (the space under the heroes is kept for the hero details panel). The buttons are moved, not rebuilt: their click handlers are delegated on
# document, so nothing else changes. A MutationObserver re-groups them whenever the home screen is drawn.

_CSSHT = r"""
#app .hsel .hbtns{display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;gap:14px;margin:0 0 6px}
#app .hsel .hbtns>div{margin:0;display:flex}
#app .hsel .hbtns .b{width:330px;margin:0;white-space:nowrap}
html.ph #app .hsel .hbtns{gap:10px;margin-top:0}
html.ph #app .hsel .hbtns .b{width:min(220px,calc((100vw - 48px)/3));white-space:normal;font-size:11px;line-height:1.2;padding:5px 8px}
"""
_JSHT = ("/* ===== patch_hometidy: home screen buttons in one row above the heroes ===== */\n"
         "try{const st=document.createElement('style');st.id='pht';st.textContent=" + repr(_CSSHT) + ";document.body.appendChild(st)}catch(e){}\n"
         "function homeRow(){try{const h=document.querySelector('#app .dft.hsel');if(!h||h.querySelector('.hbtns'))return;"
         "const L=[h.querySelector('.tutbtn'),h.querySelector('.hsbx'),h.querySelector('.hhs')].filter(Boolean),at=h.querySelector('.chrow');"
         "if(!L.length||!at)return;const w=document.createElement('div');w.className='hbtns';L.forEach(x=>w.appendChild(x));at.before(w)}catch(e){}}\n"
         "try{const a=document.getElementById('app');if(a)new MutationObserver(homeRow).observe(a,{childList:true,subtree:true});homeRow()}catch(e){}\n")
_b3("showChars();\n</script>", _JSHT + "showChars();\n</script>")
