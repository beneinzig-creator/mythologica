# patch_amulettuck (Dec 2026, Ben: "attached amulets shouldn't just be like effects that are on the card ... the card
# itself of the amulet should be nested behind the card it's attached to ... because the amulet is still there. However,
# the names can be attached the way that they are ... It needs a new UI though ... that icon doesn't look good").
# 1. A worn amulet (not a Name) is drawn as its own card, tucked behind its wearer and peeking out at the top left (clear of the form button),
#    so you can see it's still there. Each extra amulet peeks out a little further. It keeps its data-z, so it can be
#    hovered for the loupe and targeted ("destroy target item") like any card on the field.
#    The offset uses the translate/rotate properties, which stack on top of the board's own card transforms
#    (the opponent's lane tilts its cards), so it lines up on both sides.
#    It sits in a zero-width slot just before the wearer in the lane (.amslot), so the lane's spacing doesn't change.
# 3. Hovering a wearer (and its cartouche) lists a worn Name by what it gives ("Name of Ithacan Spearman: Phalanx."),
#    not by its item text; a worn amulet drops its "Amulet (equip ◆N)." opener (it's already worn) ("Attach (◆1) to one of your army members: ... If the wearer leaves ..."). Ben, Dec 2026.
# 2. A worn Name keeps its little marker on the art (its effects are already listed on the wearer), but the dark box
#    with a scroll emoji becomes a golden lapis cartouche charm (art/game/icons/thoth/am_name.png; source art/icons/thoth/am_name.png/.json).
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_amulettuck: worn amulets tucked behind their wearer; Names as cartouches ===== */
const amTuck=c=>typeof amOf=='function'&&isC(c)?amOf(c).filter(a=>!a.ren):[];
{const _cd=card;card=function(c,z,zi,yo){let h=_cd.apply(this,arguments);try{
 if(typeof h=='string'&&typeof z=='string'&&/^[pe]:/.test(z)&&arguments.length>=3&&c){const A=amTuck(c);if(A.length){const t=z[0];
  const slot=A.map((a,k)=>card(a,t+':'+a.u).replace('class="cd','class="cd amtk').replace(/style="/,'style="--k:'+k+';')).reverse().join('');
  h='<div class="amslot" style="z-index:'+Math.max(0,(zi||1)-1)+';top:'+(yo||0)+'px">'+slot+'</div>'+h}}}catch(e){}return h}}
/* a worn Name shows only what it gives the wearer, not its "Attach (◆1) ..." item text */
function nmWorn(a){const t=String(TXT[a.id]||D[a.id][6]||'').replace(/<[^>]+>/g,'');const m=/it gains (.*?)(?: \(“When it enters” doesn't happen again\.\))? If the wearer leaves/.exec(t);if(!m)return t;const x=m[1].replace(/\.$/,'');return x.charAt(0).toUpperCase()+x.slice(1)+'.'}
{const _tf=thFxp;thFxp=function(c,L){try{if(!isC(c))return;const g=c.gl||[];if(g.length)L.push('<b>Glyphs</b> ('+g.length+'/3): '+g.map(glName).join(', ')+'.');
 if(typeof amOf=='function')amOf(c).forEach(a=>{const d=D[a.id];L.push('<b>'+(a.ren?d[0]:'Wears '+d[0])+'</b>: '+(a.ren?nmWorn(a):String(TXT[a.id]||d[6]).replace(/^\s*Amulet \(equip [^)]*\)\.\s*/,''))+((a.gl||[]).length?' Glyphs: '+a.gl.map(glName).join(', ')+'.':''))})}catch(e){return _tf.apply(this,arguments)}}}
{const _ab=amBadge;amBadge=function(c,t){try{if(typeof amOf!='function')return _ab.apply(this,arguments);const N=amOf(c).filter(a=>a.ren);if(!N.length)return'';const M=G&&G.mode;
 return'<div class="amw">'+N.map(a=>{const d=D[a.id],tz=M&&M.tgt&&(t=='p'||t=='e')&&typeof tsOk=='function'&&tsOk(M.tgt,a,t);
  return'<b class="amb nmb'+(tz?' tok':'')+'"'+(tz?' data-z="'+t+':'+a.u+'"':'')+' title="'+(d[0]+': '+nmWorn(a)).replace(/"/g,'&quot;')+'"><img src="art/game/icons/thoth/am_name.png" alt="Name" draggable="false" onerror="ldErr(this)"></b>'}).join('')+'</div>'}catch(e){return _ab.apply(this,arguments)}}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='pamtk';
 st.textContent='.ly>.amslot{position:relative;flex:0 0 0;width:0;margin-right:-10px;align-self:flex-start;pointer-events:none}'
 +'.ly>.amslot>.cd.amtk{position:absolute!important;left:0;top:0!important;margin:0!important;pointer-events:auto;translate:calc(-15% - var(--k)*8%) calc(-13% - var(--k)*8%);rotate:calc(-4deg - var(--k)*2deg);filter:brightness(.9) drop-shadow(0 2px 4px #000c);transition:translate .15s}'
 +'.ly>.amslot>.cd.amtk:hover{filter:brightness(1.05) drop-shadow(0 2px 6px #000c)}'
 +'.ly>.amslot>.cd.amtk .ob,.ly>.amslot>.cd.amtk .sb,.ly>.amslot>.cd.amtk .fxp{display:none!important}'
 +'.cd .amw{left:auto}.cd .amw .amb.nmb{width:34px;height:34px;margin-right:-8px;margin-top:-2px;padding:0;background:none;border:0;border-radius:0;box-shadow:none;filter:drop-shadow(0 1px 2px #000d) drop-shadow(0 0 3px #f3d58a66)}'
 +'.cd .amw .amb.nmb img{display:block;width:100%!important;height:100%!important;max-width:none;object-fit:contain}.cd .amw .amb.nmb.tok{outline:2px solid #7be08a;outline-offset:1px;border-radius:40%}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
