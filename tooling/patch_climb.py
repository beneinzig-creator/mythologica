# v127 (patch_climb): the Steady climb difficulty curve, picked by Ben from the Dec 2026 boss + curve pass.
# - bal/climb.js replaces the enemy ramp (SCL) for all 12 regular fights and gives elites and bosses an extra
#   per act, so each act climbs and its elite and boss are the peaks. Calibrated with tooling/bal/bosscurve (pat/A3.js).
# - Enemy spells (Hurl, Javelin, Curse, Lure, Fire Bolt...) now grow with the power the enemy's army got from the
#   ramp. They used to read the Act I table, so Act II/III enemies' spells never grew. Bosses keep their +2.
# - Boss life, fitted on the new curve (replay sims at -4..+4 life): Jörmungandr +4, Bull Demon King +10,
#   Six-Eared Macaque +3, Wild Hunt -3, Charybdis -5, Hrungnir -5, Sekhmet -4, Abaddon -4, Ahriman +5.
CLB = open(S+'bal/climb.js', encoding='utf-8').read()
def _oc(o, n):
    global out
    assert out.count(o) == 1, (out.count(o), o[:60]); out = out.replace(o, n)
_oc("if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);", "if(G.boss&&G.a3)scaleEnemy(G.e,A3BS);{const cx=climbX();if(cx)scaleEnemy(G.e,cx)}")
_oc("function scaleEnemy(e,v){const s=Array.isArray(v)?v:sclOf(v);", "function scaleEnemy(e,v){const s=Array.isArray(v)?v:sclOf(v);e.sx=(e.sx||0)+s[1];")
_oc("xb=s=>s===G.e?(G.boss?BOSSX:sclOf(G.fi)[1]):0;", "xb=s=>s===G.e?(G.boss?BOSSX:Math.max(0,G.e.sx||0)):0;")
i = out.rindex("\n</script>")
out = out[:i] + "\n/* ===== v127 Steady climb ===== */\n" + CLB + out[i:]
