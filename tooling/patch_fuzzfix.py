# patch_fuzzfix (Dec 2026): bugs found by the whole-game fuzz test (ut79_fuzz.js).
# 1. Heavenly Heist steals a copy of an enemy card. Enemy spells had no player targeting rule, so casting a stolen
#    targeted spell (Mending Tide, Javelin, Drowning Grip, Spear of Light...) ran with no target and threw.
#    A stolen enemy spell whose effect takes a target now lets the player pick any army member, like the player's own
#    "target army member" spells. Afterimage already skips spells with a targeting rule, so it no longer re-casts them.
# 2. Start-of-turn damage on your army (Apollyon's Five months of torment, Red Boy's spear-fire, ...) left army members
#    at 0 health standing on your battlefield for the whole turn: they could attack, block or be offered.
#    After your turn starts, anything at 0 health now dies at once.
_FZ_JS=r"""
/* ---- patch_fuzzfix ---- */
function fzStolenTS(c){const k=c&&c.id;if(!k||TS[k]||!D[k]||!'SI'.includes(D[k][2])||typeof FX[k]!='function')return;
 const t=String((typeof ETX!='undefined'&&ETX&&ETX[k])||(typeof FOE!='undefined'&&FOE[k]&&FOE[k].t)||D[k][6]||'');if(/\btarget\b/i.test(t)&&!/untargeted/i.test(t))TS[k]='c'}
{const _h=FX.wheist;if(_h)FX.wheist=function(s,o){const n=s.hand.length;const r=_h.apply(this,arguments);try{if(s.hand.length>n)fzStolenTS(s.hand[s.hand.length-1])}catch(e){}return r}}
{const _sp=startP;startP=function(){const r=_sp.apply(this,arguments);try{if(G&&G.p&&G.e&&G.phase=='main'&&[...cr(G.p),...cr(G.e)].some(c=>th(c)-c.dmg<=0)){sweep();if(!chk())render()}}catch(e){}return r}}
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_FZ_JS+out[_i:]
