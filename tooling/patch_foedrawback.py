# patch_foedrawback (Dec 2026, Ben: an opponent's card flying from its library to its hand showed the hero's card back).
# flyIn() flies a clone of the waiting hand slot inside a bare ".eHand" wrapper, but the foe's own back is set by
# ENB() as a --eb style on the real .eHand, so the clone fell back to the hero's back. Copy --eb onto the wrapper.
_o="inr.className=mine?'hand':'eHand';inr.style.cssText='position:static;inset:auto;margin:0;padding:0;width:max-content;height:auto;max-width:none;display:block;overflow:visible;transform:none;translate:none;scale:none';"
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,_o+"if(!mine)try{const eh=dst0.closest('.eHand'),eb=eh&&eh.style.getPropertyValue('--eb');if(eb)inr.style.setProperty('--eb',eb)}catch(e){}")
