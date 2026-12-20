# patch_ailow (Ben, 2026-12-19): every AI treats a badly hurt army member as offering material. "When something is
# super low, it becomes more valuable to sacrifice it": a Brute at 2/1 is a prime offering.
# - "low" = 1 health left, or damaged down to a third of its health or less
# - salvage (offer a low army member when its mana buys a play right now) now counts "low", not just 1 health,
#   and runs for every opponent: playbook regulars, the ones without a playbook, elites and bosses
# - when choosing what to offer, low (hurt) army members go first; a full-health 2-health unit is no longer "low"
#   (before, anything at 2 health or less jumped the playbook's order, so a fresh 4/2 Elder went before Sheep)
# - Ben: but not if its ability is still working for it. A low army member is kept when it holds something (a Sly
#   Imp's stolen card, a worn Name or amulet), has Ward, or has a lasting ability (an aura that's buffing someone
#   right now, start/end of turn effects, reactions to attacks, deaths, damage...). One-time "when it enters"
#   abilities are already spent, so those army members are fair game. The keep check only decides about hurt army
#   members: a healthy one the playbook or the old offering rule picks is offered as before (sim: Apophis stopped
#   offering his Chaos Coils, whose block ability counted as lasting, and never reached Apophis: 56% -> 78%).
_LOW_JS=r"""
/* ---- patch_ailow ---- */
const AIK_ON=['up','end','oend','dfd','oppDie','allyDie','allyEnter','oppEnter','dmgIn','dmgOut','atk','hit','blk','tax','self','oppCast','allySac'];
function aiKeep(x){try{if(!isC(x))return 0;if(x.boss||has(x,'w'))return 1;
 if(typeof imHeld=='function'&&imHeld(x).length)return 1;if(amOf(x).some(a=>!isId(a,'club')))return 1;
 const h=foH(x);if(!h)return 0;if(AIK_ON.some(k=>typeof h[k]=='function'))return 1;
 const s=sideOf(x),o=s&&oppOf(s);if(h.aura&&cr(s).some(c=>c!==x&&((h.aura(c,x)||[])[0]||(h.aura(c,x)||[])[1])))return 1;
 if(h.oaura&&o&&cr(o).some(c=>((h.oaura(c,x)||[])[0]||(h.oaura(c,x)||[])[1])))return 1}catch(e){}return 0}
const aiLow=x=>isC(x)&&(fHp(x)<=1||(x.dmg>0&&fHp(x)*3<=th(x)));
/* strict (bosses and opponents without a playbook): only for a card that costs 3+ and beats every play it can already
   afford by 3+, the same bar the old offering rule used. Otherwise a boss spends the mana it was saving on filler
   (sim: Apophis offered his hurt Spawn for more Spawn and stopped reaching Apophis himself, 56% -> 82%). */
const aiPS=c=>{try{const P=planScore(c);return P&&P.s>0?P.s:0}catch(z){return 0}};
aiSalvage=function(e,C,strict){C=C||{};const L=cr(e).filter(x=>aiLow(x)&&!aiKeep(x)&&!x.risen&&!has(x,'w')&&!(C.nosalv||[]).includes(x.id)).sort((a,b)=>fHp(a)-fHp(b)||ev(a)-ev(b));
 if(!L.length)return 0;const best=strict?Math.max(0,...e.hand.filter(c=>cost(c)<=e.mana).map(aiPS)):0;
 for(const x of L){const after=e.mana+sv(x);if(e.hand.some(c=>cost(c)>e.mana&&cost(c)<=after&&(D[c.id][2]!='C'||cr(e).length<=AM())&&(!strict||cost(c)>=3&&aiPS(c)>=best+3)&&aiPS(c)>0)){offer(e,x);return 1}}return 0};
{const _r=aiRush;aiRush=function(e){const r=_r.apply(this,arguments);if(r)return r;try{if(e===G.e&&(G.boss||!aiTr(e))&&aiSalvage(e,{},1))return 1}catch(x){}return 0}}
"""
_b="sort((a,b)=>(fHp(a)<=2?0:1)-(fHp(b)<=2?0:1)||C.fod.indexOf(a.id)"
assert out.count(_b)==1
out=out.replace(_b,"sort((a,b)=>(aiLow(a)&&!aiKeep(a)?0:1)-(aiLow(b)&&!aiKeep(b)?0:1)||C.fod.indexOf(a.id)")
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_LOW_JS+out[_i:]
