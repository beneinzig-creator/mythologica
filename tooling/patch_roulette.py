# patch_roulette (Ben, 2026-12-28, DRAFT): the bronze roulette wheel that shows who goes first, on Odysseus's fight table.
# Needs patch_table.py (the table) and patch_firstturn.py (the rule: 70/30 and what changes it). See roulette/ROULETTE.md
import json as _rj
_rr=lambda f:open(S+'roulette/'+f,encoding='utf-8').read()
def _rl(a,b):
    global out
    assert out.count(a)==1,('patch_roulette',out.count(a),a[:70])
    out=out.replace(a,b)
# before the table's opening deal the wheel has its turn
_rl("await new Promise(r=>setTimeout(r,60));if(my!==tok)return;clock+=.01}","await new Promise(r=>setTimeout(r,60));if(my!==tok)return;if(G.fst&&!G.turn&&typeof RLT!='undefined'){T.rl=1;wake(12);await RLT.play(G.fto,G.fst,G.e.nm,()=>my===tok&&T.on);if(my!==tok)return}clock+=.01}")
# the wheel has already moved the camera, so the table's own opening swing is left out; the turn stone lies on the winner's side
_rl("if(!still()){Object.assign(cam,{k:1.9,x:-720,y:0});dark.v=.7;","const e1=G.fst=='e'&&!G.turn;stone.im[0].style.opacity=e1?0:1;stone.im[1].style.opacity=e1?1:0;const rl=T.rl?.85:0;if(T.rl)T.rl=0;else if(!still()){Object.assign(cam,{k:1.9,x:-720,y:0});dark.v=.7;")
# with the camera already in place, dice and cards follow at once
_rl("life('e',S.el,.95,1);life('p',S.pl,1.15,1);boom(1.2,4);boom(1.42,5);let t=1.55;","life('e',S.el,.95-rl,1);life('p',S.pl,1.15-rl,1);boom(1.2-rl,4);boom(1.42-rl,5);let t=1.55-rl;")
_rl("await Promise.race([ftSpin(G.fto,G.fst),wait(12000)])","await Promise.race([ftSpin(G.fto,G.fst),wait(20000)])")
_RJS="\n/* ===== patch_roulette ===== */\n"+_rr('sim.js')+_rr('roulette.js')+"\ntry{const st=document.createElement('style');st.id='prl';st.textContent="+_rj.dumps(_rr('roulette.css'))+";document.head.appendChild(st)}catch(e){}\n"
assert '</script' not in _RJS
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_RJS+out[_i:]
