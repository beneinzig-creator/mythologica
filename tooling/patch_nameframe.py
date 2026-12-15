# patch_nameframe (Dec 2026, Ben: "on the name card, you can get rid of the 0 cost on the top right ... it doesn't need
# that 0 cost because you can't cast it anyway. The equip cost is enough.")
# A Name now uses krn.jpg: the red cartouche Name frame (krs) with the cost circle removed and the title banner run
# through where it was (made from krs.jpg with ffmpeg, mirroring the banner's left end). No cost number is drawn.
import re as _re
_o="const sf={ka:'kc',ba:'ku',ren:'krs'}[m[1]]"
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,"const sf={ka:'kc',ba:'ku',ren:'krn'}[m[1]]")
_rules=[];_i=0
while True:
    _i=out.find('af-krs',_i)
    if _i<0:break
    _a=out.rfind('}',max(0,_i-80),_i);_b=out.find('}',_i,_i+300)
    if _a>=0 and _b>0 and '{' in out[_i:_b] and '<' not in out[_a:_b]:
        _r=out[_a+1:_b+1]
        if _r not in _rules:_rules.append(_r)
    _i+=6
assert _rules,'no krs rules'
_css=''.join(r.replace('af-krs','af-krn').replace('frames/krs.jpg','frames/krn.jpg') for r in _rules)
_css+='.cd.af-krn .nm i{display:none!important}.cd.af-krn .nm b{width:76%!important}'
out = out[:out.rindex("</script>")] + "\ntry{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pnmfr';st.textContent="+repr(_css)+";document.head.appendChild(st)}}catch(e){}\n</script>" + out[out.rindex("</script>")+9:]

# The Name text read "it gains Phalanx If the wearer leaves ...": end the gained part with a full stop when it has none.
_o="+' If the wearer leaves the battlefield, the Name is lost.'}"
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,"+' If the wearer leaves the battlefield, the Name is lost.'}\n{const _nt=nameText;nameText=function(){const r=_nt.apply(this,arguments);return r.replace(/([^.)”\"]) If the wearer leaves/,'$1. If the wearer leaves')}}")
