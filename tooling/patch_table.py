# patch_table (Ben, 2026-12-28): the Polyphemus fight played on a real table across from him (tooling/table/, art in art/game/table/).
# Everything is a thing on the table: life = two big d20s, mana = a jar each, attack = the war horn, end turn = the bell, messages = a papyrus ledger.
# Odysseus only, computer and tablet screens; every other fight, and phones, keep the old screen. See tooling/table/TABLE.md
import json as _tj
_tr=lambda f:open(S+'table/'+f,encoding='utf-8').read()
# the stance badges are the ones patch_stancebadge cuts from each card's own frame ring: read its rules back and aim them at the table's cards
import ast as _ta
_m="st.id='pstb';st.textContent=";_i=out.index(_m)+len(_m);_e=out.index(';document.head.appendChild(st)',_i)
_SB=_ta.literal_eval(out[_i:_e]);_SB=_SB[:_SB.index('html.ph ')]+_SB[_SB.index('}',_SB.index('html.ph '))+1:]
_SB=_SB.replace('.fld .cd[class*=" af-"]','#tt .fr .cd').replace('.fld .cd','#tt .fr .cd')
assert _SB.count('#tt .fr .cd.af-')>=30 and '.fld' not in _SB
# the hover scroll asks the table where to lie while the table is up (the old screen's cards are still there, hidden, and must not push it about)
out=rep(out,"const place=()=>{if(!cur||!document.body.contains(cur)){hide();return}","const place=()=>{if(!cur||!document.body.contains(cur)){hide();return}if(typeof TFT!='undefined'&&TFT.on&&cur.closest('#tt')&&TFT.dock(cur,dk))return;")
out=rep(out,"window.fitCards=()=>run(document.body);","window.fitCards=()=>run(document.body);window.fitCard1=fitCard;")
_TJS="\n/* ===== patch_table: the Polyphemus fight on a table ===== */\n"+_tr('dice.js')+_tr('table.js').replace('/*SPOILS*/',_tr('spoils.js')+_tr('ends.js')+_tr('duel.js'))+"\ntry{const st=document.createElement('style');st.id='ptab';st.textContent="+_tj.dumps(_SB+'\n'+_tr('table.css'))+";document.head.appendChild(st)}catch(e){}\n"
assert '</script' not in _TJS
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_TJS+out[_i:]
