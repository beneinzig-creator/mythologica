# patch_eliteclimb (Dec 2026 climb pass): elites are each act's peak in Acts I and II. On top of the ramp for their
# slot, Act I elites get +2 life and Act II elites +1 life and +0/+1 on army members. The map's "Next opponent" line says so. Act III keeps its own tables.
_oc("if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);", "if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);if(G.elt&&!G.boss&&!G.a3)scaleEnemy(G.e,ELX[G.a2?2:1]);")
_oc("+${s0[1]}/+${s0[2]} on army members</div>`}", "+${s0[1]}/+${s0[2]} on army members${G.a3?'':(e=>' (elites: +'+e[0]+' ❤'+(e[1]||e[2]?' and +'+e[1]+'/+'+e[2]:'')+' more)')(ELX[G.a2?2:1])}</div>`}")
i = out.rindex("\n</script>")
out = out[:i] + "\n/* ===== climb pass: elite extra (patch_eliteclimb) ===== */\nconst ELX={1:[2,0,0],2:[1,0,1]};\n" + out[i:]
