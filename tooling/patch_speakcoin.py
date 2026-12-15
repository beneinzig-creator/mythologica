# patch_speakcoin (Dec 2026, Ben: the Speak the Name button "needs to be better. It should be in the same spot as the
# offering is, with a different kind of symbol, maybe like an open mouth ... but it should also have number 2 in it").
# A Name Thoth can speak now shows a lapis coin with the open-mouth hieroglyph and a gold 2
# (art/game/icons/thoth/speak_2.png, made by art/make_speak_coin.swift), in the Offer coin's place on the art (bottom right, drawn larger than the Offer coin so it reads; Ben asked for bigger),
# instead of the "◆+2" box in the top corner. Clicking it still speaks the Name (data-z "spk:<u>").
_o="Speak the copied Name: click its <b>◆+2</b>."
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,"Speak the copied Name: click the <b>blue mouth coin</b> on it for +2 mana.")
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_speakcoin: Speak the Name as a coin in the Offer coin's spot ===== */
{const _cd=card;card=function(c){let h=_cd.apply(this,arguments);try{if(typeof h=='string'&&h.indexOf('<b class="spk"')>=0){
 const i=h.indexOf('<b class="spk"'),j=h.indexOf('</b>',i);const tag=h.slice(i,j+4);const z=(/data-z="([^"]+)"/.exec(tag)||[])[1];
 if(z){h=h.slice(0,i)+h.slice(j+4);const coin='<b class="ob spk" data-z="'+z+'" title="Speak the Name: gain 2 mana (once each turn)"><img class="obn" src="art/game/icons/thoth/speak_2.png" alt="◆+2" draggable="false" onerror="this.replaceWith(document.createTextNode(this.alt))"></b>';
  const a=h.indexOf('<div class="ar"');const b=a<0?-1:h.indexOf('>',a);if(b>0)h=h.slice(0,b+1)+coin+h.slice(b+1);else h=h.replace('<div class="nm">',coin+'<div class="nm">')}}}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pspkc';
 st.textContent='.cd .ar>.ob.spk{top:auto;bottom:2px;left:auto;right:3px;width:23%!important;height:auto;aspect-ratio:1;background:none!important;border:0;box-shadow:none;padding:0!important;cursor:pointer;color:#ffd98a}.cd .ar>.ob.spk:hover{background:none!important;filter:drop-shadow(0 0 4px #7fd3ff) drop-shadow(0 1px 2px #000c)}.cd .ar>.ob.spk .obn{display:block;width:100%;height:100%;pointer-events:none}@media (max-height:520px){.cd.af .ar>.ob.spk{width:40%!important}}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
