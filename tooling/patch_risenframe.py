# patch_risenframe (Dec 2026, Ben: a proper border for Hel's "Risen" cards). An army member that Naglfar raises
# (c.risen, from patch_hellegion.py) wears Hel's Risen frame (art/game/frames/hc.jpg, made from art/frames/hrisen,
# boxes "hc" in art/game/cards.json): split down the middle like Hel, frost-white and blue-black, with
# fingernail-scale and grave-iron ornament. Like patch_soulframes, the frame follows the card's Risen state, not
# where the card came from, so it works on any hero's card or any foe's. Its type line reads "Risen · ...". When the
# card leaves play the risen flag is dropped (patch_hellegion) and its own frame comes back. Naglfar's counter
# shows the corpse coin (art/game/icons/counter/corpses_N.png).
# Also: the new Hel's Legion cards get short type lines instead of a lore sentence (Ben's rule from the Forge items).
out = out[:out.rindex("</script>")] + r"""
try{TRCN.naglf='corpses'}catch(e){}
try{Object.assign(LORE,{naglf:'Opening trump',hel:'Queen of the dead',garm:'Hound of Hel',wight:'Barrow-wight'})}catch(e){}
{const _cr=card;card=function(c){let h=_cr.apply(this,arguments);try{if(c&&c.risen&&typeof h=='string'){
 h=h.replace(/ af af-[a-z]+"/,' af af-hc"').replace(/(<div class="ty[^"]*">)/,'$1Risen · ')}}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='prisen2';
 st.textContent='.cd.af-hc .nm b,.cd.af-hc>.ty{text-shadow:0 0 2px #eef1f3,0 0 3px #eef1f3,0 0 5px rgba(238,241,243,.8)}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
