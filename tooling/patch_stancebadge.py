# patch_stancebadge (Dec 2026, Ben: "remake the attack/defend icon on the cards to fit the cards better ... you probably
# will need a different one for each rarity of each character's cards ... it should blend into the card better").
# The stance badge under an army member was a dark coin with a grey emoji. Now it is cut from the card's own frame:
# the frame's cost-circle medallion (its own metal, stone, jade ... per hero and rarity), with a sword pair (attack,
# oxblood ink) or a shield (defense, blue ink) printed on its parchment. Every frame gets its badge from the .nm i box
# the frame CSS already has, so new frames get one too. Cards without frame art keep the old coin.
import urllib.parse as _up
_boxes={};_i=0
while True:
    _i=out.find(' .nm i{left:',_i)
    if _i<0:break
    _a=out.rfind('.cd.af-',max(0,_i-40),_i);_b=out.find('}',_i,_i+120)
    if _a>=0 and _b>0:
        _k=out[_a+7:_i]
        if _k.replace('_','').isalnum() and _k not in _boxes:
            try:
                _v=dict(p.split(':') for p in out[_i+7:_b].split(';'))
                _boxes[_k]=[float(_v[x].rstrip('%')) for x in ('left','top','width','height')]
            except Exception:pass
    _i+=10
assert len(_boxes)>=30,len(_boxes)

def _svg(body):
    return 'url("data:image/svg+xml,'+_up.quote('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'+body+'</svg>',safe='/:=')+'")'
_sw=('<g id="s"><path d="M32 2 L36.6 9 L36.6 39.5 L27.4 39.5 L27.4 9 Z"/><path d="M18.5 39 Q17.5 45 22 45.2 L42 45.2 Q46.5 45 45.5 39 Z"/>'
     '<rect x="29.2" y="44" width="5.6" height="10" rx="1.6"/><circle cx="32" cy="57.5" r="4.6"/></g>')
_ATK=_svg('<defs>'+_sw+'<mask id="m"><rect width="64" height="64" fill="#fff"/><use href="#s" transform="rotate(-42 32 32)" stroke="#000" stroke-width="2.8" stroke-linejoin="round"/></mask></defs>'
          '<g fill="#000"><use href="#s" transform="rotate(42 32 32)" mask="url(#m)"/><use href="#s" transform="rotate(-42 32 32)"/></g>')
_sh='M32 5 C40 9 47 9.5 54 9.5 L54 29 C54 44 44 53 32 59.5 C20 53 10 44 10 29 L10 9.5 C17 9.5 24 9 32 5 Z'
_si='M32 10.5 C38.5 13.5 44 14 49 14 L49 29 C49 41 41 48.5 32 54 C23 48.5 15 41 15 29 L15 14 C20 14 25.5 13.5 32 10.5 Z'
_DEF=_svg('<defs><mask id="m"><rect width="64" height="64" fill="#fff"/><path d="'+_si+'" fill="#000"/>'
          '</mask>'
          '<mask id="f"><path d="'+_si+'" fill="#fff" transform="translate(32 31) scale(.78) translate(-32 -31)"/>'
          '<path d="M29.6 12 h4.8 v44 h-4.8 Z M12 24.6 h40 v4.8 h-40 Z" fill="#000"/></mask></defs>'
          '<path d="'+_sh+'" mask="url(#m)"/><rect width="64" height="64" mask="url(#f)"/><circle cx="32" cy="27" r="4.4"/>')

_css=('.fld .cd[class*=" af-"]>.sb{width:30px;height:30px;bottom:-19px!important;border:0;border-radius:50%;'
      'background-color:#d9c9a3;background-image:var(--fr);background-repeat:no-repeat;'
      'box-shadow:0 2px 5px #000c,0 0 0 1px #0006;font-size:0!important;color:transparent;overflow:hidden}'
      '.fld .cd[class*=" af-"]>.sb>*{display:none!important}'
      '.fld .cd[class*=" af-"]>.sb:after{content:"";position:absolute;inset:17%;background:#6e1610;'
      '-webkit-mask:'+_ATK+' center/contain no-repeat;mask:'+_ATK+' center/contain no-repeat;mix-blend-mode:multiply;opacity:.92}'
      '.fld .cd[class*=" af-"]>.sb.d:after{background:#173a6b;-webkit-mask-image:'+_DEF+';mask-image:'+_DEF+'}'
      '.fld .cd[class*=" af-"]>.sb.d{box-shadow:0 2px 5px #000c,0 0 0 1px #0006,0 0 7px 1px #5c97d8aa}'
      '.fld .cd[class*=" af-"]>.sb.lk{opacity:.7;filter:saturate(.6)}'
      'html.ph .fld .cd[class*=" af-"]>.sb{width:24px;height:24px}')
# where the painted ring sits when the cost-number box is off it (centre x, centre y, size; px of the 640x960 frame)
_RING={'wu':(561,63,88),'tl':(546,97,67),'tc':(556,72,79)}
for _k,(_l,_t,_w,_h) in sorted(_boxes.items()):
    # square up the box (cards are 2:3) and grow it 4% so the whole ring shows inside the round badge
    _cx,_cy=_l+_w/2,_t+_h/2;_s=max(_w,_h*1.5)*1.04;_W,_H=_s,_s/1.5
    if _k in _RING:_px,_py,_ps=_RING[_k];_cx,_cy,_W,_H=_px/6.4,_py/9.6,_ps/6.4,_ps/9.6
    _l,_t=_cx-_W/2,_cy-_H/2
    _css+=('.fld .cd.af-%s>.sb{background-size:%.3f%% %.3f%%;background-position:%.3f%% %.3f%%}'
           %(_k,10000/_W,10000/_H,100*_l/(100-_W),100*_t/(100-_H)))
out = out[:out.rindex("</script>")] + "\ntry{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pstb';st.textContent="+repr(_css)+";document.head.appendChild(st)}}catch(e){}\n</script>" + out[out.rindex("</script>")+9:]
print('stancebadge frames',len(_boxes))
