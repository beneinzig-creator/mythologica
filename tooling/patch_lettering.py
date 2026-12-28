# patch_lettering (Ben, 2026-12-28): hover scrolls use the lettering of the painted places.
# Titles and defined words are Cinzel Decorative; sentences stay IM Fell English, the small text of those same screens.
_LT=r"""
/* ===== patch_lettering ===== */
try{const st=document.createElement('style');st.id='lettering';
const Q=['#kdock','#kotip','#stip','#tip','.tip','.wn .tipx','#insp .iinfo','#loupe .lx'],all=(p,s)=>Q.map(q=>p+' body '+q+(s||'')).join(','),R='html:root:root:root:root',F="'Cinzel Decorative',Georgia,serif";
st.textContent=`${all(R,' b:not(.fxo):not(.fxf)')},${all(R,' .rrh')}{font-family:${F};font-weight:700;font-size:.93em;letter-spacing:.015em;font-variant-ligatures:none;font-feature-settings:'liga' 0,'dlig' 0,'clig' 0,'calt' 0}
${R} body .wn .tipx>b:first-child{display:inline-block;font-size:1.2em;line-height:1.12;margin-bottom:1px}`;document.head.appendChild(st)}catch(e){}
"""
_i=out.rindex('</script>')
out=out[:_i]+_LT+out[_i:]
