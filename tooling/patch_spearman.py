# Ithacan Spearman (Ben, Dec 26 2026): it reads "Phalanx" (printed by patch_hoverscroll) and it is a Phalanx card, so it shows
# the archetype mark. It is a starting card, and starting cards never count in the draft's "more of what you already have"
# weighting (dealDraft leaves STAPLES out), so this changes no draft odds: ut92_spearman.js proves it.
_i=out.rindex('</script>')
out=out[:_i]+"\nTAG.spear='P';\n"+out[_i:]
print('spearman: Phalanx tag')
