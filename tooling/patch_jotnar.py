# patch_jotnar (Ben, 2026-12-25): the Jotnar were the easiest regular (77% player wins).
# - Both Avalanches out (they spent the winter their own giants grow from); a second Ice Spear and a third Frost Giant in
# - AI: with nothing else to cast, it offers a spare Rime-Witch for a Frost Giant (the trace caught three giants in hand,
#   2 mana unspent and three witches out; their -1/-0 doesn't stack). Offering more freely, giants first, made it EASIER (77% vs 70%).
# - Hint: the winter deepens every turn (the text still said every other turn)
_JT_JS=r"""
/* ---- patch_jotnar ---- */
DK('The Jotnar',{d:'ithrl:3,rimew:4,hgnt:3,fgnt:3,icesp:2,wtithe:2',hint:'The winter deepens every turn; the giants grow in it, and the jötnar can cash it in for mana. While a Rime-Witch lives your army is weakened'});
{const spare=()=>{try{const e=G.e;if(cr(e).filter(x=>x.id=='rimew').length<2)return 0;
  return !e.hand.some(c=>cost(c)<=e.mana&&(D[c.id][2]!='C'||cr(e).length<AM())&&(()=>{const P=planScore(c);return P&&P.s>0})())}catch(x){return 0}};
 Object.defineProperty(AIDK.rwall,'fod',{get:()=>spare()?['ithrl','rimew']:['ithrl']})}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_JT_JS+out[_i:]
