# patch_eventonly (Ben, 2026-12-29): a card that comes from a map event can't be upgraded or copied, on the map or in a fight: these cards are strong, and one
# more point or a second copy can break the game. The one exception: an event's army member still earns prestige when it survives a fight (kOpts, not touched here).
# New event cards must be added to EVO. Test: ut98_eventonly.js. Runs after every patch that adds event cards or screens for them.
def _eo(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_eventonly',out.count(a),a[:90]);out=out.replace(a,b)
# the altar
_eo("""if(G.rmMode=='dup'&&RAR[G.p.recs[+rm.dataset.rm].id]=='R'&&G.act<2)""","""if(G.rmMode!='rem'&&evOnly(G.p.recs[+rm.dataset.rm])){G.hubMsg=EVONO;return render()}if(G.rmMode=='dup'&&RAR[G.p.recs[+rm.dataset.rm].id]=='R'&&G.act<2)""")
_eo("""if(b=='rmyes'&&G&&G.phase=='remove'""","""if(b=='rmyes'&&G&&G.phase=='remove'&&G.rmMode=='dup'&&G.rm>=0&&evOnly(G.p.recs[G.rm])){G.hubMsg=EVONO;G.rm=-1;return render()}
 if(b=='rmyes'&&G&&G.phase=='remove'""")
_eo("""||G.rmMode!='rem'&&RAR[r.id]=='L'||""","""||G.rmMode!='rem'&&(RAR[r.id]=='L'||evOnly(r))||""")
_eo("""${md!='rem'&&RAR[x.r""","""${md!='rem'&&evOnly(x.r)?' style="opacity:.4"':md!='rem'&&RAR[x.r""") if out.count("""${md!='rem'&&RAR[x.r""")==1 else _eo("""${md!='rem'&&RAR[x.c""","""${md!='rem'&&evOnly(x.c)?' style="opacity:.4"':md!='rem'&&RAR[x.c""")
# the market
_eo("""d.rw=='dup'&&!p.recs.some(r=>['C','U'].includes(RAR[r.id]))""","""d.rw=='dup'&&!p.recs.some(r=>['C','U'].includes(RAR[r.id])&&!evOnly(r))""")
_eo("""if(!r||!['C','U'].includes(RAR[r.id]))return;p.recs.push({...r})""","""if(!r||!['C','U'].includes(RAR[r.id])||evOnly(r))return;p.recs.push({...r})""")
_eo("""data-b="mkx${x.i}"${['C','U'].includes(RAR[x.r.id])?'':dim}""","""data-b="mkx${x.i}"${['C','U'].includes(RAR[x.r.id])&&!evOnly(x.r)?'':dim}""")
_eo("""no:once(r=>['C','U'].includes(RAR[r.id]),'Common and Uncommon cards only')""","""no:once(r=>['C','U'].includes(RAR[r.id])&&!evOnly(r),'Common and Uncommon cards only, and none from an event')""")
# the Gambler's den: Two Cups gives a copy
_eo("""g=='cups'?['C','U','R'].includes(RAR[r.id]):true""","""g=='cups'?['C','U','R'].includes(RAR[r.id])&&!evOnly(r):true""")
_eo("""p.recs.some(r=>['C','U','R'].includes(RAR[r.id]))?'':'You have no card they want.'""","""p.recs.some(r=>['C','U','R'].includes(RAR[r.id])&&!evOnly(r))?'':'You have no card they want.'""")
_eo("""'This card cannot be upgraded':'They do not play for Legendary cards'""","""'This card cannot be upgraded':evOnly(r)?EVONO:'They do not play for Legendary cards'""")
# the Occultist: The Double, the Blood Pact, and taking in another army member's strength
_eo("""ok:r=>LORE[r.id]!='Curse',q:'Which card do you want twice?'""","""ok:r=>LORE[r.id]!='Curse'&&!evOnly(r),q:'Which card do you want twice?'""")
_eo("""ok:r=>LORE[r.id]!='Curse'&&!r.bl&&""","""ok:r=>LORE[r.id]!='Curse'&&!evOnly(r)&&!r.bl&&""")
_eo("""const v=p.recs[S.sel[0]],c=mk(v.id,v);ritPay(g);""","""if(evOnly(r))return;const v=p.recs[S.sel[0]],c=mk(v.id,v);ritPay(g);""")
_eo("""if(k=='soul')return n<2?'You need 2 army members.'""","""if(k=='soul')return n<2?'You need 2 army members.':!p.recs.some(r=>X.ok(r)&&!evOnly(r))?'No army member of yours can take it in.'""")
_eo("""${X.ok(x.r)?` data-b="evc${x.i}"`:dim}""","""${X.ok(x.r)&&!(g=='soul'&&S.sel.length&&S.sel[0]!=x.i&&evOnly(x.r))?` data-b="evc${x.i}"`:dim}""")
_eo("""sel:S.sel,no:r=>X.ok(r)?0:NOPE[g],""","""sel:S.sel,no:r=>v&&r!==v&&evOnly(r)||['twin','pact'].includes(g)&&evOnly(r)?EVONO:X.ok(r)?0:NOPE[g],""")
# the Armory
_eo("""!isC(mk(r.id))||armOf(r).includes(id))return;""","""!isC(mk(r.id))||evOnly(r)||armOf(r).includes(id))return;""")
_eo("""${armOf(x.r).includes(id)?' style="opacity:.35"'""","""${evOnly(x.r)||armOf(x.r).includes(id)?' style="opacity:.35"'""")
_eo("""no:r=>armOf(r).includes(id)?'It already wears one':0""","""no:r=>evOnly(r)?EVONO:armOf(r).includes(id)?'It already wears one':0""")
_eo("""if(!evArmy().length){G.hubMsg='You have no army member to wear it.'""","""if(!evArmy().some(x=>!evOnly(x.r))){G.hubMsg='You have no army member to wear it.'""")
# in a fight
_eo("""if(p.mir&&c.id!='wmirror')""","""if(p.mir&&c.id!='wmirror'&&!evOnly(c))""")
_eo("""wchange:s=>{if(s.pid){""","""wchange:s=>{if(evOnly(s.pid))log(EVONO+'.');else if(s.pid){""")
_eo("""wecho:s=>{const id=s.pid;if(""","""wecho:s=>{const id=s.pid;if(evOnly(id))log(EVONO+'.');else if(""")
_eo("""!isC(t)||TOKE.includes(t.id)||cr(s).length>=AM())return;const c=mk(t.id);c.dis=1;""","""!isC(t)||TOKE.includes(t.id)||cr(s).length>=AM())return;if(evOnly(t)){log(EVONO+'.');return}const c=mk(t.id);c.dis=1;""")
_JSEO=r"""
/* ===== patch_eventonly: event cards can't be upgraded or copied; their army members still earn prestige ===== */
var EVONO="Event cards can't be upgraded or copied";
const EVO=new Set([...EVX,...EVG,...EVL,...EVD,...EVSOFT,...EVHARD,...ARMO,...GODS,...Object.values(MONR).map(x=>x.id)]);
function evOnly(r){return !!r&&EVO.has(typeof r=='object'?r.id:r)}
{const _u=upgOpts;upgOpts=function(r){return evOnly(r)?[]:_u.apply(this,arguments)}}
{const _t=thFxp;thFxp=function(c,L){if(c&&evOnly(c)&&LORE[c.id]!='Curse')L.push("<b>Event card</b>: can't be copied"+(isC(c)?', and is upgraded only by prestige.':' or upgraded.'));return _t.apply(this,arguments)}}
"""
out = out[:out.rindex("</script>")] + _JSEO + "\n</script>" + out[out.rindex("</script>")+9:]
