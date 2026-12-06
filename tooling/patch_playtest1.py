# patch_playtest1 (AI playtest, 2026-12-06): text fixes from the first Odin playtest.
# The home screen said "Continue run: fight 5 of 4" at the guardian; the crafting table's draft was titled "Spoils of victory".
_oc("Continue run: fight '+(g.fi+1)+' of '+FLOORS+',", "Continue run: '+(g.fi>=FLOORS?'the guardian':'fight '+(g.fi+1)+' of '+FLOORS)+',")
_oc("if(nd.t!='craft'||G.act<1)return;G.dr={mode:'reward',rounds:1,", "if(nd.t!='craft'||G.act<1)return;G.dr={mode:'reward',craft:1,rounds:1,")
_oc("${rw?(dr.elite?'Elite spoils: a free draft':'Spoils of victory'):", "${rw?(dr.elite?'Elite spoils: a free draft':dr.craft?'Crafting table: draft a card':'Spoils of victory'):")
