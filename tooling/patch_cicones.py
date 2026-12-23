# patch_cicones (Ben, 2026-12-22): the Cicones' engine and Marauder cleanup. Dawn on the 4th turn is in foes_greek.js.
# - Cicone Pillager: Spoils of Ismarus, a hit on the opponent gives 1 mana next turn (keeps its hand burn)
# - Herdsman of Ismarus (new, x2): costs 1, offers for 2
# - "Marauder" is gone as a keyword: War Drums buffs army members with Charge; Burn the Granaries counts every
#   army member and can only be cast after dawn; the Chieftain's Raiders come from dawn on (was the 5th turn)
# - The old Hit and Run bounce (an unblocked Cicone that hits goes back to hand, free to replay) still runs, now
#   keyed to the five old Marauder cards instead of the keyword, so nothing else changes. CIC_BOUNCE=0 turns it off.
def _ci(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:60],out.count(a))
    out=out.replace(a,b)
_ci("(has(c,'m')?omg(c,'drums'):0)","(has(c,'h')?omg(c,'drums'):0)")
_ci("burn:(s,o)=>{const n=cr(s).filter(c=>has(c,'m')).length;","burn:(s,o)=>{const n=s.dawn?cr(s).length:0;")
_ci("case'burn':{const d=2*cr(e).filter(x=>has(x,'m')).length;","case'burn':{const d=e.dawn?2*cr(e).length:0;")
_ci("if(!a||!has(a,'m')||c.blk[u]","if(!a||!CIC_BOUNCE||!CICRUN.has(a.id)||c.blk[u]")
_CI_JS=r"""
/* ---- patch_cicones ---- */
var CIC_BOUNCE=1;const CICRUN=new Set(['mraid','mskirm','mpill','chief','cbow']);
for(const i of CICRUN)D[i][5]=D[i][5].replace('m','');
D.cherd=['Herdsman of Ismarus',1,'C',1,1,'','','🐑','R',2];
Object.assign(LORE,{cherd:'Cicone herdsman'});Object.assign(RAR,{cherd:'C'});
try{LB.cards.cherd="The Greeks slaughtered the flocks of Ismarus on the beach. The herdsmen drove what was left up into the hills, to the neighbours."}catch(e){}
const _ciT={
 mraid:'Charge. When it dies, another Cicone Raider is shuffled into your deck.',
 mskirm:'Charge. +1/+0 for each turn the fight has gone past the 4th (at most +3).',
 mpill:'Charge. When it deals combat damage to your opponent, a random card in their hand is destroyed. Spoils of Ismarus: you also gain 1 mana next turn.',
 chief:'Charge. Rally. From dawn on, at the start of your turn, a Cicone Raider joins you.',
 cbow:"Range. When it enters, your opponent's weakest army member takes 1 damage.",
 drums:'Your army members with Charge get +1 power.',
 burn:'Can only be cast after dawn. Deal 2 damage to your opponent for each army member you control.'};
for(const k in _ciT){D[k][6]=_ciT[k];if(typeof TXT!='undefined'&&TXT[k])TXT[k]=_ciT[k];if(FOE[k])FOE[k].t=_ciT[k]}
{const f=FOE.mpill,h=f.hit;f.hit=(s,o)=>{h(s,o);if(s===G.e){s.spoils=(s.spoils||0)+1;log('Spoils of Ismarus: the Cicones will have 1 more mana next turn.')}}}
FOE.chief.up=s=>{if(s.dawn&&fSum(s,'mraid',1))log('The inland Cicones come down from the hills.')};
{const _u=upkeep;upkeep=function(s,o){const r=_u.apply(this,arguments);try{if(G&&s===G.e&&s.spoils){s.mana=(s.mana||0)+s.spoils;log('Spoils of Ismarus: +'+s.spoils+' mana.');s.spoils=0}}catch(e){}return r}}
AIDK.hitr.fod=['mraid','cherd'];
/* Burn only after dawn: never wanted or scored before it (the trace caught a 0-damage Burn on turn 1) */
AIDK.hitr.want=e=>['chief','mpill',...(e.dawn?['burn']:[])];
{const _p=planScore;planScore=function(c){if(c&&c.id=='burn'&&G&&G.e&&!G.e.dawn&&G.e.hand.includes(c))return null;return _p.apply(this,arguments)}}
DK('The Cicones',{d:'mraid:3,mskirm:2,mpill:2,chief,drums,burn:2,javel,cbow:2,cherd:2'});
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_CI_JS+out[_i:]
