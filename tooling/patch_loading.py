# patch_loading (Ben, 2026-12-25): one loading screen per act, instead of many small ones. Code and notes in loading.js.
# Works with assets.js (file list written on every deploy) and /sw.js (keeps files on the player's device).
# no other loader may close the screen while an act is loading, and none may open it over a fight (ldLive in loading.js)
_o="function ldShow(on){const o=document.getElementById('ldov');if(!o)return;"
assert out.count(_o)==1
out=out.replace(_o,"function ldShow(on){const o=document.getElementById('ldov');if(!o)return;if(on&&ldLive())return;if(!on)try{if(AL&&AL.on)return}catch(e){}")
_i=out.rindex('</script>')
out=out[:_i]+open(S+'loading.js',encoding='utf-8').read()+out[_i:]
_lcss=("#ldov .alb{position:absolute;left:50%;top:calc(50% + min(120px,21vmin));transform:translateX(-50%);width:min(340px,70vw);display:grid;gap:9px;justify-items:center;color:var(--gold)}"
 "#ldov .alt{font-family:'Cinzel Decorative',serif;font-weight:700;font-size:24px;letter-spacing:.06em}"
 "#ldov .alr{width:100%;height:8px;border-radius:5px;overflow:hidden;background:#0009;border:1px solid #d8b45a66}"
 "#ldov .alr i{display:block;height:100%;background:linear-gradient(90deg,#8a6420,#e8c66a);transform:scaleX(0);transform-origin:0 50%;transition:transform .2s linear}"
 "#ldov .alp{font-size:16px;font-variant-numeric:tabular-nums}#ldov .alg{margin-top:6px}")
_i=out.index('</style>');out=out[:_i]+_lcss+out[_i:]
