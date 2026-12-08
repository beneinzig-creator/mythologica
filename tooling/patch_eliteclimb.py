# patch_eliteclimb (Dec 2026 climb pass): elites are each act's peak in Acts I and II. On top of the ramp for their
# slot, Act I elites get +2 life, Act II elites +1 life and +0/+1, Act III elites +2 life and +0/+1. Scaling is silent (Ben, 2026-12-04): the map's old "Next opponent" line is removed. Act III keeps its own tables.
_oc("if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);", "if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);if(G.elt&&!G.boss)scaleEnemy(G.e,ELX[G.a3?3:G.a2?2:1]);")
_oc("${G.fi>=FLOORS&&!G.spent?GIFTB:`<div class=\"dsub\" style=\"opacity:.8\">Next opponent: ${s0[0]>=0?'+':''}${s0[0]} ❤, +${s0[1]}/+${s0[2]} on army members</div>`}", "${G.fi>=FLOORS&&!G.spent?GIFTB:''}")  # Ben: scaling happens behind the scenes, no map readout
i = out.rindex("\n</script>")
out = out[:i] + "\n/* ===== climb pass: elite extra (patch_eliteclimb) ===== */\nconst ELX={1:[2,0,0],2:[1,0,1],3:[2,0,1]};\n" + out[i:]
