# patch_places (Ben, 2026-12-26): the campfire, the crafting table, the altar, the market, the Oracle and the Gambler's den as places you walk into. Sources in tooling/places/,
# art in art/game/places/. Painted for Odysseus, Odin and Wukong; Thoth and act III keep the plain screens. Changing the market: tooling/places/MARKET.md
import json as _pj
_pr=lambda f:open(S+f,encoding='utf-8').read()
# the corner buttons wear the same bronze as in the hall
_pc='\n'.join(l.replace('hallon','plon') for l in _pr('hall/hall.css').split('\n') if l.startswith('html.hallon') and '#tutc' not in l)
# ... and so does the sleeping monster's screen, which is drawn by patch_monster
_pc+='\n'+_pc.replace('html.plon:root','html:root:has(.monloc)')
_pb=_pr('places/places.js')
for _k,_f in(('/*ORACLE*/','places/oracle.js'),('/*DEN*/','places/den.js'),('/*FINDS*/','places/finds.js'),('/*RITES*/','places/rites.js'),('/*CAPTIVE*/','places/captive.js'),('/*EVENTS2*/','places/events2.js'),('/*EVENTS3*/','places/events3.js')):   # the Oracle, the den, the three places of 27 Dec, the library and the Occultist have files of their own
    assert _pb.count(_k)==1;_pb=_pb.replace(_k,(_pr('places/fates2.js')+'\n' if _k=='/*EVENTS2*/' else '')+_pr(_f))
assert _pb.count("/*CSS*/''/*CSS*/")==1
_PJS="\n/* ===== patch_places: the campfire, the crafting table and the altar ===== */\nconst PLDIR='art/game/places/';\ntry{"+_pr('places/scene.js')+"}catch(e){}\n"+_pb.replace("/*CSS*/''/*CSS*/",_pj.dumps(_pr('places/places.css')+'\n'+_pc))
assert '</script' not in _PJS
_PJS+='\n'+_pr('places/chest.js');assert '</script' not in _PJS   # the small chest, the bound item on its card, the burning godsend
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_PJS+out[_i:]
