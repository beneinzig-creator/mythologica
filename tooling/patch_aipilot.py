# patch_aipilot (Ben, 2026-12-10): the enemy AI must pilot each reworked deck the way it's meant to be played.
# Sim traces showed the six Odin opponents "holding position" on most turns: the attack planner discounts any attack
# that leaves it open whenever its own life is 12 or less, so racing decks turtled. Each deck now has an attack style
# keyed by its trump (default unchanged for every other opponent), plus deck-specific play fixes.

_oc("ret=FUT?0:(()=>{const c=counter(S);return c>=e.life?1000:c*(e.life<=12?1.2:.6)})();sc=w*r.dmg+r.gain-(FUT?.5:1)*r.loss-ret+(S.length?.01:0)}",
    "ret=FUT?0:(()=>{const c=counter(S);return c>=e.life?1000:c*(e.life<=12?1.2:.6)*aiSty(e).k})();const _y=aiSty(e);sc=w*r.dmg+r.gain-(FUT?.5:1)*r.loss*_y.l-ret+(S.length?.01:0)+_y.b(S)}")

_JSAP = r"""
/* ===== patch_aipilot (2026-12-10): attack styles and deck-specific play for the reworked Odin opponents ===== */
const AISTY={
 bland:{k:.25,l:1,b:S=>S.filter(x=>['fraid','lava','mgnt'].includes(x.id)).length*1.2},   /* Muspelheim: race; Burnout units lose health anyway */
 pgrow:{k:.5,l:1,b:S=>0},                                                                     /* Fenrir's Brood: the pack hunts */
 naglf:{k:.6,l:.6,b:S=>0},                                                                    /* Hel's Legion: every trade is a corpse */
 ffire:{k:.7,l:1,b:S=>0},                                                                     /* the Dwarven Forge: the champion swings */
 rwall:{k:.8,l:1,b:S=>0}};
const AIDEF={k:1,l:1,b:S=>0};
function aiSty(e){try{if(!e||e!==G.e||G.boss)return AIDEF;for(const x of e.bf){const s=AISTY[x.id];if(s){if(x.id=='pgrow'&&e.bf.some(y=>y.id=='fenr'&&y.free6))return{k:.3,l:1,b:S=>0};return s}}}catch(x){}return AIDEF}
/* Fenrir's Brood: once Fenrir is loose, the pack goes all in */
/* Loki's Court: Loki is worth offering for, so the AI cashes Imps and Skin-Changers to reach him */
{const f=FOE.lokis;if(f){const a0=f.ai;f.ai=(s,o,c)=>{if(cost(c)>s.mana)return fRoom(s)&&cr(o).length?{s:25}:null;return a0?a0(s,o,c):{s:30}}}}
/* Muspelheim: Searing Bolt whenever it kills something of theirs and doesn't cost more than it gains */
{const f=FOE.fbolt;if(f)f.ai=(s,o)=>{let v=0,k=0;for(const x of cr(o)){if(fHp(x)<=1){v+=ev(x)+2;k++}else v+=.5}for(const x of cr(s))v-=fHp(x)<=1?ev(x)+1:(has(x,'u')&&!x.dmg?-1:.3);return k&&v>=1.5?{s:v+2}:null}}
/* Hel's Legion: Draugr come last (they keep coming back); Garm and the Wights go first */
{const f=FOE.draug;if(f)f.ai=s=>!fRoom(s)?null:s.hand.some(x=>x.id!='draug'&&D[x.id][2]=='C'&&cost(x)<=s.mana)?{s:2}:{s:6}}
{const f=FOE.garm;if(f)f.ai=s=>fRoom(s)?{s:12}:null}
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSAP + out[i:]
