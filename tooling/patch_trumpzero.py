# patch_trumpzero (Ben, 2026-12-25): every opening trump costs 0. The opponent always goes second, and paying 1 of its first 2 mana
# for the trump cost it most of its first turn. Runs after every foe patch, so no deck can miss it.
_TZ_JS=r"""
/* ---- patch_trumpzero ---- */
{const ids=new Set(MT);for(const h in CHARS)(CHARS[h].en||[]).forEach(f=>ids.add(f.trump||f.mt));
 [ELITES,BOSS,A3.en,A3.el].forEach(L=>(L||[]).forEach(f=>f&&typeof f=='object'&&ids.add(f.trump||f.mt)));
 ids.forEach(i=>{if(D[i])D[i][1]=0})}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_TZ_JS+out[_i:]
