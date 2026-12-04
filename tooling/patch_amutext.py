# patch_amutext (Dec 2026): amulets and Names no longer end with "Not equipped: click it to equip (◆X)." /
# "Not attached: click it to attach (◆X)." The card's own text already gives the equip/attach cost, so the line
# was redundant. "Worn by X." still shows once an amulet or Name is on someone.
out=rep(out,"""return(b?' Worn by '+D[b.id][0]+'.':' Not '+(c.ren?'attached: click it to attach':'equipped: click it to equip')+' (◆'+(s?eqCost(c,s):AMU[c.id].eq)+').')""",
"""return(b?' Worn by '+D[b.id][0]+'.':'')""")
