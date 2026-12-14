# patch_counterstacks (Dec 2026, Ben: the numbered counter coins from patch_trumpcounters "feel kind of jank" and look
# like the Offering number; he wants "a stack of tokens that has some verticality to it", with the count on hover).
# A trump's counters are now a pile of its realm's coins, laid at an angle with a milled edge
# (art/game/icons/counter/<name>_tilt.png, made by art/make_counter_stacks.swift), one coin per counter, each set a
# little off true as if dropped by hand. No numbers on the card: hovering the pile says how many there are (and the
# most it can hold), then the trump's live line. A count of 0 leaves one faint, greyed coin so the hover stays.
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_counterstacks: trump counters as a stack of coins ===== */
const TRSX=[0,3,-2,4,-3,1,-4,2,-1,3,-2,1];
function trStack(x){const n=Math.min(12,Math.max(0,x.v|0)),src='art/game/icons/counter/'+x.k+'_tilt.png';
 const tip=(n?n+' counter'+(n==1?'':'s'):'No counters')+(x.m?' (most '+x.m+')':'')+'. '+String(x.t).replace(/<[^>]+>/g,'');
 let im='';for(let k=0;k<Math.max(1,n);k++)im+='<img src="'+src+'" alt="" draggable="false" style="--k:'+k+';--x:'+TRSX[k]+'%">';
 return '<i class="trn tst'+(n?'':' t0')+'" title="'+tip.replace(/"/g,'&quot;')+'" aria-label="'+tip.replace(/"/g,'&quot;')+'">'+im+'</i>'}
{const _cd=card;card=function(c){let h=_cd.apply(this,arguments);try{if(c&&typeof TRCN!='undefined'&&TRCN[c.id]&&typeof h=='string'){const i=h.indexOf('<i class="trn"');
 if(i>=0){const j=h.indexOf('</i>',i);const x=trCount(c);if(j>0&&x)h=h.slice(0,i)+trStack(x)+h.slice(j+4)}}}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='ptrst';
 st.textContent='.cd .ar>.trn.tst{right:4%;bottom:5%;width:36%;aspect-ratio:192/124;filter:drop-shadow(0 2px 2px #000d)}'
 +'.cd .ar>.trn.tst>img{position:absolute;left:0;bottom:0;width:100%;height:auto;transform:translate(var(--x),calc(var(--k) * -12.9%))}'
 +'.cd .ar>.trn.tst.t0>img{opacity:.38;filter:grayscale(.85) brightness(.8)}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
