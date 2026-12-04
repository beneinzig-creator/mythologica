# patch_namecarry: a Name carries ALL of its original's abilities (Ben, Dec 2026), not just keywords and "when it dies".
# The wearer gets c.al = the ids of the cards whose Names it wears (thWear in thoth.js). Every card-id ability check in
# the game, x.id=='foo', becomes isId(x,'foo'), so the wearer counts as the original for auras, triggers and counts,
# and every FOE[x.id] hook lookup becomes foH(x), which merges the original's hooks into the wearer's.
# "When it enters" abilities are not re-run: ETB fires from enter(), and attaching a Name isn't entering.
# Runs last, on the whole built page. isId()/foH() themselves compare against variables, so they aren't rewritten.
import re as _rnc
_n1 = [0]
def _isid(m):
    _n1[0] += 1
    return 'isId(%s,%s%s%s)' % (m.group(1), m.group(2), m.group(3), m.group(2))
out = _rnc.sub(r"(?<![\w$.])([A-Za-z_$][\w$]*)\.id==(['\"])([\w$]+)\2(?!=)", _isid, out)
_n2 = [0]
def _fo(m):
    _n2[0] += 1
    return 'foH(%s)' % m.group(1)
out = _rnc.sub(r"FOE\[([A-Za-z_$][\w$]*)\.id\](?!\s*=[^=])", _fo, out)
print('namecarry isId', _n1[0], 'fo', _n2[0])
# define the helpers in the page's first script too, so code in any script block can call them during load
_i = out.index('<script>') + len('<script>')
out = out[:_i] + "\nfunction isId(c,id){return !!c&&(c.id==id||(!!c.al&&c.al.length>0&&c.al.includes(id)))}\n" + out[_i:]
