# patch_places (Ben, 2026-12-26): the campfire, the crafting table, the altar and the market as places you walk into. Sources in tooling/places/,
# art in art/game/places/. Painted for Odysseus, Odin and Wukong; Thoth and act III keep the plain screens. Changing the market: tooling/places/MARKET.md
import json as _pj
_pr=lambda f:open(S+f,encoding='utf-8').read()
# the corner buttons wear the same bronze as in the hall
_pc='\n'.join(l.replace('hallon','plon') for l in _pr('hall/hall.css').split('\n') if l.startswith('html.hallon') and '#tutc' not in l)
_pb=_pr('places/places.js')
assert _pb.count("/*CSS*/''/*CSS*/")==1
_PJS="\n/* ===== patch_places: the campfire, the crafting table and the altar ===== */\nconst PLDIR='art/game/places/';\ntry{"+_pr('places/scene.js')+"}catch(e){}\n"+_pb.replace("/*CSS*/''/*CSS*/",_pj.dumps(_pr('places/places.css')+'\n'+_pc))
assert '</script' not in _PJS
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_PJS+out[_i:]
