# patch_trumpcounters (Dec 2026, Ben: "any of these trumps that have some kind of a count going should have a counter on
# them that's visible always"). Every trump with a live count (TRC in foes_clarity.js) now carries a painted counter coin
# on its art, with the number struck into it (art/game/icons/counter/<name>_N.png, made by art/make_trump_counters.swift),
# and a small "of N" beside it when the count has a top. The number is read from the trump's own live line (TRC), so the
# coin always matches the text. The line itself is the coin's hover. No count to show (Naglfar sailed, the bull loose,
# dawn come) means no coin. A value with no coin image falls back to the plain number on a dark disc.
out = out[:out.rindex("</script>")] + r"""
/* ===== patch_trumpcounters: a counter coin on every trump with a live count ===== */
const TRCN={rwall:'winter',corp:'nails',serk:'venom',bone:'guilt',bfury:'rage',xbab:'tower',hdead:'blood',xmast:'ledger',xpaim:'heralds',sobk:'river',anub:'souls',hitr:'dawn',pgrow:'pups'};
function trCount(c){try{if(typeof TRC=='undefined'||!TRCN[c.id]||!TRC[c.id]||!G)return null;const s=sideOf(c)||(G.e&&G.e.bf&&G.e.bf.includes(c)?G.e:null);if(!s)return null;
 const t=TRC[c.id](s,oppOf(s));if(!t)return null;
 if(c.id=='pgrow')return{k:'pups',v:/next turn/.test(t)?1:2,m:0,t};const n=(t.match(/\d+/g)||[]).map(Number);if(!n.length)return null;
 if(c.id=='hitr')return{k:'dawn',v:Math.max(0,n[0]-(n[1]||0)),m:0,t:t+' Turns until dawn: '+Math.max(0,n[0]-(n[1]||0))+'.'};
 const m=/(\d+) of (\d+)/.exec(t);return{k:TRCN[c.id],v:m?+m[1]:n[0],m:m?+m[2]:0,t}}catch(e){return null}}
{const _cd=card;card=function(c){let h=_cd.apply(this,arguments);try{if(c&&TRCN[c.id]){const x=trCount(c);if(x){const i=h.indexOf('<div class="ar');const j=i<0?-1:h.indexOf('>',i);
 if(j>0){const tok='<i class="trn" title="'+x.t.replace(/<[^>]+>/g,'').replace(/"/g,'&quot;')+'"><img src="art/game/icons/counter/'+x.k+'_'+x.v+'.png" alt="'+x.v+'" draggable="false" onerror="this.replaceWith(Object.assign(document.createElement(\'b\'),{textContent:this.alt}))">'+(x.m?'<s>of '+x.m+'</s>':'')+'</i>';h=h.slice(0,j+1)+tok+h.slice(j+1)}}}}catch(e){}return h}}
try{if(typeof document!='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.id='ptrn';st.textContent='.cd .ar>.trn{position:absolute;right:3%;bottom:4%;width:34%;aspect-ratio:1;z-index:6;display:block;font-style:normal;font-size:9px;pointer-events:auto;filter:drop-shadow(0 1px 2px #000c)}.cd .ar>.trn img{display:block;width:100%;height:100%}.cd .ar>.trn>b{display:grid;place-items:center;width:100%;height:100%;border-radius:50%;background:radial-gradient(circle at 38% 32%,#3a3026,#14100a);border:1px solid #c9a24c;color:#f3ead0;font:700 1.6em/1 "Palatino Linotype",Palatino,Georgia,serif}.cd .ar>.trn>s{position:absolute;right:100%;bottom:8%;margin-right:1px;text-decoration:none;white-space:nowrap;font:700 .9em/1.1 "Palatino Linotype",Palatino,Georgia,serif;color:#f3ead0;background:#14100ae6;border:1px solid #c9a24c99;border-radius:6px;padding:1px 4px}';document.head.appendChild(st)}}catch(e){}
</script>""" + out[out.rindex("</script>")+9:]
