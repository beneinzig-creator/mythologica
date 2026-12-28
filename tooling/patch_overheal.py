# patch_overheal: your healing can take you above your maximum life (Ben, Nov 2026: "make it so you can have more
# than 20 health"; he chose healing past 20 in real runs, no cap). Opponents' healing stays capped at their maximum.
# - Every heal written as Math.min(X.max, ...) now uses healCapX(X): no cap for you (G.p), X.max for anyone else. That
#   covers resting at a camp, the hub heal, Odin's after-fight heal, the Act II / Act III / finale heals, Tithe of the
#   Slain, Othala, the Scribe's Clerk, Gift of the Nile, fGain (Thoth) and any other heal of that form.
# - The heal buttons (Rest / Heal 6 life) no longer grey out at full life, so you can rest above 20.
# - Your maximum stays 20: the Wounded threshold (half your maximum) is unchanged. The life readout shows e.g. 26/20.
# Runs last, over every segment, so heals added by earlier patches are covered too.
import re as _reoh
_OH_n = 0
for _nm in ('head', 'mid', 'tail', 'A', 'B'):
    _t = globals()[_nm]
    _t, _k1 = _reoh.subn(r"Math\.min\(((?:\w+\.)?\w+)\.max(?=[,+])", r"Math.min(healCapX(\1)", _t)
    _t, _k2 = _reoh.subn(r"\|\|p\.life>=p\.max", "", _t)
    globals()[_nm] = _t
    _OH_n += _k1 + _k2
    print('overheal', _nm, _k1, _k2)
assert _OH_n >= 15, _OH_n
# Dec 2026: patch32's instCap() (from before this patch) still held your life at the maximum, so none of the above showed in play. It now does
# nothing: life is a plain number again. The campfire's hover text says so too.
def _ohs(pat, rep):
    n = 0
    for _nm in ('head', 'mid', 'tail', 'A', 'B'):
        k = globals()[_nm].count(pat); n += k
        globals()[_nm] = globals()[_nm].replace(pat, rep)
    assert n == 1, (n, pat[:60])
_ohs("function instCap(){const p=G&&G.p;if(!p)return;const d=Object.getOwnPropertyDescriptor(p,'life');if(!d||d.get)return;let v=d.value;Object.defineProperty(p,'life',{get:()=>v,set:x=>{v=(x>v&&x>p.max)?Math.max(v,p.max):x},enumerable:true,configurable:true});if(v>p.max)v=p.max}", "function instCap(){}")
_ohs("to heal 6 life (never above your maximum). Up to 2 times.", "to heal 6 life, even above your maximum. Up to 2 times.")
_b3("showChars();\n</script>", "/* ===== patch_overheal ===== */\nfunction healCapX(s){return (typeof G!='undefined'&&G&&s===G.p)?Infinity:s.max}\nshowChars();\n</script>")
