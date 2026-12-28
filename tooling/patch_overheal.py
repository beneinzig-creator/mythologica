# patch_overheal: healing stops at your maximum life (Ben, Dec 28 2026). The maximum starts at 20; map events can raise or lower it, so it may
# be more than 20. This replaces the November rule that let you heal past the maximum.
# - Every heal written as Math.min(X.max, ...) goes through healCapX(X), which is X's current maximum, for you and for opponents alike.
# - The Rest / Heal buttons are greyed out at full life, so no action is spent on nothing (web.js, patch2.py, patch19.py; painted camp: places.js).
# - instCap() in patch32.py is the safety net for heals written as life += n.
# Runs last, over every segment, so heals added by earlier patches are covered too.
import re as _reoh
_OH_n = 0
for _nm in ('head', 'mid', 'tail', 'A', 'B'):
    _t = globals()[_nm]
    _t, _k1 = _reoh.subn(r"Math\.min\(((?:\w+\.)?\w+)\.max(?=[,+])", r"Math.min(healCapX(\1)", _t)
    globals()[_nm] = _t
    _OH_n += _k1
    print('overheal', _nm, _k1)
assert _OH_n >= 10, _OH_n
_b3("showChars();\n</script>", "/* ===== patch_overheal ===== */\nfunction healCapX(s){return s.max}\nshowChars();\n</script>")
