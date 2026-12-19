# patch_defendonly (Ben, 2026-12-19): an army member that can only defend is always in defense form.
# enter() already sets it, but some effects put a card back on the battlefield with its stance reset
# (Object.assign(...,{def:0,...})) without going through enter(). After every sweep and at each upkeep,
# any 'k' army member that is not in defense form is put back into it.
_DO_JS=r"""
/* ---- patch_defendonly ---- */
function defOnly(){try{for(const s of[G.p,G.e])if(s&&s.bf)for(const c of s.bf)if(isC(c)&&has(c,'k')&&!c.def){c.def=1;c.forced=0}}catch(e){}}
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);defOnly();return r}}
{const _u=upkeep;upkeep=function(){const r=_u.apply(this,arguments);defOnly();return r}}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_DO_JS+out[_i:]
