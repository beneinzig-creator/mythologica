# patch_speakcoin (Dec 2026, Ben: the Speak the Name button "needs to be better. It should be in the same spot as the
# offering is, with a different kind of symbol, maybe like an open mouth ... but it should also have number 2 in it").
# A Name Thoth can speak now shows a lapis coin with the open-mouth hieroglyph and a gold 2
# (art/game/icons/thoth/speak_2.png, made by art/make_speak_coin.swift), in the Offer coin's place on the art (bottom right, drawn larger than the Offer coin so it reads; Ben asked for bigger),
# instead of the "◆+2" box in the top corner. Clicking it still speaks the Name (data-z "spk:<u>").
_o="Speak the copied Name: click its <b>◆+2</b>."
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,"Speak the copied Name: click the <b>blue mouth coin</b> on it for +2 mana.")
# Ben, Dec 2026: "add a button in the bottom right that says speak the name when there's a possibility to speak the name.
# And then if someone clicks that, then make any names that are there light up blue. And then if they get clicked, then
# they get spoken" (for players who skipped the tutorial). The button sits above Attack in the main-phase buttons.
_o="if(ph=='main')b=`"
assert out.count(_o)==1,out.count(_o)
out=out.replace(_o,"if(ph=='main')b=`${typeof spkBtn=='function'?spkBtn():''}")
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_speakcoin: Speak the Name button: lights up spare Names; click one to speak it ===== */
function spkBtn(){try{const p=G.p;if(!p||G.ch!='thoth'||p.spk||G.mode||!p.bf.some(x=>canSpeak(x)))return'';
 return '<button class="b spkb'+(G.spkm?' on':'')+'" data-b="spkm" title="Speak a spare Name: +2 mana, once each turn">'+(G.spkm?'Cancel':'Speak the Name')+'</button>'}catch(e){return''}}
{const _bt=bt;bt=function(b){if(b=='spkm'){G.spkm=!G.spkm;return render()}if(G&&G.spkm)G.spkm=0;return _bt.apply(this,arguments)}}
{const _hd=hd;hd=function(z){if(G&&G.spkm){G.spkm=0;const m=/^p:(\d+)$/.exec(z||'');if(m){const c=G.p.bf.find(x=>x.u==+m[1]);if(c&&canSpeak(c))return _hd.call(this,'spk:'+c.u)}
 if(/^spk:/.test(z||''))return _hd.apply(this,arguments);return render()}return _hd.apply(this,arguments)}}
{const _cd2=card;card=function(c,z){let h=_cd2.apply(this,arguments);try{if(G&&G.spkm&&typeof h=='string'&&/^p:\d+$/.test(z||'')&&canSpeak(c))h=h.replace('class="cd','class="cd spkgl')}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pspkb';
 st.textContent='.ctl .b.spkb{background:linear-gradient(#1d4f8a,#0e2c52)!important;border-color:#7fc4ff!important;color:#e8f4ff!important}.ctl .b.spkb.on{background:linear-gradient(#3a3a3a,#1c1c1c)!important;border-color:#999!important}'+
 '.cd.spkgl{outline:3px solid #6cc0ff;outline-offset:1px;box-shadow:0 0 18px 6px #3a9cffcc!important;animation:spkgl 1.1s ease-in-out infinite alternate;cursor:pointer}'+
 '@keyframes spkgl{from{box-shadow:0 0 10px 3px #3a9cff99}to{box-shadow:0 0 24px 9px #59b4ffee}}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_speakcoin: Speak the Name as a coin in the Offer coin's spot ===== */
{const _cd=card;card=function(c){let h=_cd.apply(this,arguments);try{if(typeof h=='string'&&h.indexOf('<b class="spk"')>=0){
 const i=h.indexOf('<b class="spk"'),j=h.indexOf('</b>',i);const tag=h.slice(i,j+4);const z=(/data-z="([^"]+)"/.exec(tag)||[])[1];
 if(z){h=h.slice(0,i)+h.slice(j+4);const coin='<b class="ob spk" data-z="'+z+'" title="Speak the Name: gain 2 mana (once each turn)"><img class="obn" src="art/game/icons/thoth/speak_2.png" alt="◆+2" draggable="false" onerror="this.replaceWith(document.createTextNode(this.alt))"></b>';
  const a=h.indexOf('<div class="ar"');const b=a<0?-1:h.indexOf('>',a);if(b>0)h=h.slice(0,b+1)+coin+h.slice(b+1);else h=h.replace('<div class="nm">',coin+'<div class="nm">')}}}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pspkc';
 st.textContent='.cd .ar>.ob.spk{top:auto;bottom:2px;left:auto;right:3px;width:23%!important;height:auto;aspect-ratio:1;background:none!important;border:0;box-shadow:none;padding:0!important;cursor:pointer;color:#ffd98a}.cd .ar>.ob.spk:hover{background:none!important;filter:drop-shadow(0 0 4px #7fd3ff) drop-shadow(0 1px 2px #000c)}.cd .ar>.ob.spk .obn{display:block;width:100%;height:100%;pointer-events:none}@media (max-height:520px){.cd.af .ar>.ob.spk{width:40%!important}}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
