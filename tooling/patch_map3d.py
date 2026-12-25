# patch_map3d (Ben, 2026-12-20): Odysseus' map is a real landscape. Mountains, sea, woods and ruins stand up in depth and the routes are
# paved roads that wind between them. Built fresh around each run's web. Sources in tooling/map3d/, art in art/game/map3d/ody/. ?oldmap shows the flat one.
import json as _mj
_MD=S+'map3d/'
_mr=lambda f:open(_MD+f,encoding='utf-8').read()
_mboot=_mr('boot.js')
assert _mboot.count("/*CSS*/''/*CSS*/")==1
_mboot=_mboot.replace("/*CSS*/''/*CSS*/",_mj.dumps(_mr('map3d.css')))
import os as _mo
# every realm with a painted land gets its sprite boxes; the map only appears where they exist
_mspr='{'+','.join('"%s":%s'%(_r,open(S+'../art/game/map3d/%s/sprites.json'%_r,encoding='utf-8').read()) for _r in ('ody','odin','wukong','thoth') if _mo.path.exists(S+'../art/game/map3d/%s/sprites.json'%_r))+'}'
_MJS="\n/* ===== patch_map3d: the map as a landscape ===== */\ntry{(()=>{const SPRA="+_mspr+";let SPRITES=SPRA.ody;\n"+_mr('lay.js')+_mr('terrain.js')+_mr('relief.js')+_mr('reliefgl.js')+_mr('paint.js')+_mr('idle.js')+_mr('act.js')+_mr('view.js')+_mboot+"})()}catch(e){}\n"
assert '</script' not in _MJS
# the start is not always in the middle any more
for _a,_b in (('return to the altar at the center of the map.','return to the altar where you set out.'),('Now return to the <b>center of the map</b>. Your starting point','Now return to <b>where you set out</b>. Your starting point'),('return to the centre of the map and make','return to where you set out and make')):
    assert out.count(_a)>=1,_a;out=out.replace(_a,_b)
# fewer roads (Ben, 2026-12-20): the tree that joins every stop, plus only 6 to 8 loops, never a short triangle, never a 4th road at a stop
_fr_old='for(const[dd,i,j]of P)if(dd<220&&!has2(i,j)&&Math.random()<.6&&ok(i,j))add(i,j);'
_fr_new='{let k=0;const K=6+Math.floor(Math.random()*3),hop=(a,b)=>{const h={[a]:0},q=[a];while(q.length){const x=q.shift();if(x==b)return h[x];for(const y of N[x].adj)if(h[y]==null){h[y]=h[x]+1;q.push(y)}}return 99};for(const[dd,i,j]of P){if(k>=K)break;if(dd<215&&!has2(i,j)&&N[i].adj.length<3&&N[j].adj.length<3&&Math.random()<.5&&hop(i,j)>=4&&ok(i,j)){add(i,j);k++}}}'
assert out.count(_fr_old)==1;out=out.replace(_fr_old,_fr_new)
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_MJS+out[_i:]
