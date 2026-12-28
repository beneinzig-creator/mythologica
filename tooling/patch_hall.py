# patch_hall (Ben, 2026-12-19): the new home screen. A title screen (the four worlds), then the Hall of Portraits for hero select:
# each hero hangs as a huge painting in a room made for them. Sources in tooling/hall/, art in art/game/hall/.
import json as _hj
_HD=S+'hall/'
_hr=lambda f:open(_HD+f,encoding='utf-8').read()
_hinfo=_hj.loads(_hr('heroes.json'))
_hboot=_hr('boot.js')
for _t,_v in (('/*INFO*/0/*INFO*/',_hj.dumps(_hinfo,ensure_ascii=False)),("/*CSS*/''/*CSS*/",_hj.dumps(_hr('hall.css')+_hr('title.css'))),("/*TITLE*/''/*TITLE*/",_hj.dumps(_hr('title.html')))):
    assert _hboot.count(_t)==1,_t
    _hboot=_hboot.replace(_t,_v)
_HJS="\n/* ===== patch_hall: title screen and the Hall of Portraits ===== */\nconst HALLDIR='art/game/hall/';\ntry{"+'\n'.join(_hr(f) for f in('wind.js','wx.js','gallery.js','props.js','table.js','draft.js','library.js','lessons.js','title.js'))+"}catch(e){}\n/* the first showChars() runs before the later patches add their cards, so a saved run holding one was judged broken and lost its Continue button until the next visit home: draw it again now */\ntry{if(G&&G.phase=='char')render()}catch(e){}\n"+_hboot
assert '</script' not in _HJS
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_HJS+out[_i:]
