# patch_upcap (Ben, 2026-12-29: "the most upgrades you can have on a card is 3 ... like that"): a card can hold 3 upgrades, and no place gives it a fourth.
# It is decided in one spot, kOpts (what a card may be offered): the altar, the market, the Occultist, the den, the chest, prestige and practice mode all ask it.
# What is below that is the reason shown to the player, and the places that upgrade twice, or every copy, at once.
# A card saved with more than 3 keeps what it has. Only your own cards carry a record, so the enemy's cards are not touched. Test: ut102_upcap.js.
def _uc(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_upcap',out.count(a),a[:90]);out=out.replace(a,b)
# prestige after a win: a survivor with 3 stays on the table, and is told so in place of a choice
_uc("""</button>`).join('')}</div></div>`).join('')||'<p>No survivors earned glory.</p>')""","""</button>`).join('')||(upFull(x.c.rec)?`<em>${UPHAS}</em>`:'')}</div></div>`).join('')||'<p>No survivors earned glory.</p>')""")
_uc("""h.lastChild.textContent=n?n>1?'Choose one prestige for each survivor':'Choose one prestige for your survivor':'No survivors earned glory'""","""h.lastChild.textContent=n?!kl.some(x=>x.o.length)?(n>1?'Your survivors have all their upgrades':'Your survivor has all its upgrades'):n>1?'Choose one prestige for each survivor':'Choose one prestige for your survivor':'No survivors earned glory'""")
_uc("""GL.sl[i]=x.o.map((o,j)=>{""","""if(!x.o.length&&upFull(x.c.rec)){const l=slip(UPHAS,spX(i,n),662,W,{});l.e.disabled=true;l.e.classList.add('full');spLay(l,.7+i*.07);GL.sl[i]=[];return}GL.sl[i]=x.o.map((o,j)=>{""")
# the altar
_uc("""if(G.rmMode!='rem'&&evOnly(G.p.recs[+rm.dataset.rm])){""","""if(G.rmMode=='upg'&&upFull(G.p.recs[+rm.dataset.rm])){G.hubMsg=UPNO+'.';return render()}if(G.rmMode!='rem'&&evOnly(G.p.recs[+rm.dataset.rm])){""")
_uc("""${md!='rem'&&evOnly(x.c)?' style="opacity:.4"'""","""${md!='rem'&&evOnly(x.c)||md=='upg'&&upFull(x.c.rec)?' style="opacity:.4"'""")
_uc("""||G.rmMode!='rem'&&(RAR[r.id]=='L'||evOnly(r))||""","""||G.rmMode!='rem'&&(RAR[r.id]=='L'||evOnly(r))||G.rmMode=='upg'&&upFull(r)||""")
_uc("""RAR[r.id]=='L'?'Legendary cards cannot be changed here':'A rare card costs 2 action points'""","""RAR[r.id]=='L'?'Legendary cards cannot be changed here':evOnly(r)?EVONO:G.rmMode=='upg'&&upFull(r)?UPNO:'A rare card costs 2 action points'""")   # 'points' goes at the end of build.py
# the market: two upgrades for one card need room for both; mastery passes over the copies that are full
_uc("""if(d.rw=='upg'&&p.recs.filter(mkUpgable).length<((d.diff?d.n:1)+(d.give||0)))return 'No card here can be upgraded.';""","""if(d.rw=='upg'&&p.recs.filter(r=>d.same?mkUp2(r):mkUpgable(r)).length<((d.diff?d.n:1)+(d.give||0)))return d.same?'You need a card with room for 2 upgrades.':'No card here can be upgraded.';""")
_uc("""if(d.same&&M.done.length&&i!=M.done[0])return;""","""if(d.same&&(M.done.length?i!=M.done[0]:!mkUp2(r)))return;""")
_uc("""data-b="mkr${x.i}"${!mkUpgable(x.r)||""","""data-b="mkr${x.i}"${!(d.same?mkUp2(x.r):mkUpgable(x.r))||""")
_uc("""ms?ids.includes(r.id):mkUpgable(r)&&!(d.diff&&M.done.includes(i)),ms?'You need two copies of it':'This card cannot be upgraded here')""","""ms?ids.includes(r.id):(d.same?mkUp2(r):mkUpgable(r))&&!(d.diff&&M.done.includes(i)),ms?'You need two copies of it that can be upgraded':r=>upWhy(r,d.same))""")
_uc("""const once=(ok,why)=>(r,i)=>ok(r,i)?0:(why||true);""","""const once=(ok,why)=>(r,i)=>ok(r,i)?0:(typeof why=='function'?why(r):why||true);""")
_uc("""const i=+b.slice(3),r=p.recs[i];if(!r||!mkMastIds().includes(r.id))return;if(!mkUpgOpen(i))return;""","""const i=+b.slice(3),r=p.recs[i];if(!r||!mkMastIds().includes(r.id))return;if(!mkUpgOpen(mkUpgable(r)?i:p.recs.findIndex(x=>x.id==r.id&&mkUpgable(x))))return;""")
_uc("""if(r.id==id&&RAR[r.id]!='L'){try{""","""if(r.id==id&&mkUpgable(r)){try{""")
_uc("""ms?x=>one1[x.r.id]?false:""","""ms?x=>one1[x.r.id]||ids.includes(x.r.id)&&!mkUpgable(x.r)?false:""")
_uc("""h=L.filter(x=>{if(one[x.r.id])return false;""","""h=L.filter(x=>{if(one[x.r.id]||ids.includes(x.r.id)&&!mkUpgable(x.r))return false;""")
_uc("""const n=p.recs.filter(r=>r.id==X.r.id).length;ttl='Master '+D[X.r.id][0]+' ('+n+' copies)'""","""ttl='Master '+D[X.r.id][0]+' ('+mkMastN(X.r.id)+' copies)'""")
_uc("""ms?'All '+G.p.recs.filter(x=>x.id==r.id).length+' copies get what you choose':''""","""ms?mkMastN(r.id).replace(/^\\d+$/,'All $&')+' copies get what you choose':''""")
# the Occultist: Blood Ink writes twice; the Burning's plan is made anew if a card in it has filled up since
_uc("""t:'Upgrade one card twice',ok:r=>mkUpgable(r)""","""t:'Upgrade one card twice',ok:r=>mkUp2(r)""")
_uc("""if(!B[i]||B[i].n!=R.length)B[i]=""","""if(!B[i]||B[i].n!=R.length||B[i].L.some(([j])=>!R[j]||!mkUpgable(R[j])))B[i]=""")
_uc("""EVONO:X.ok(r)?0:NOPE[g],""","""EVONO:X.ok(r)?0:g=='ink'?upWhy(r,1):NOPE[g],""")
# the Gambler's den
_uc("""g=='anvil'?'This card cannot be upgraded':""","""g=='anvil'?upWhy(r):""")
# practice mode
_uc("""'<div class="dsub">This card has no available upgrade.</div>'""","""`<div class="dsub">${upFull(r)?UPNO:'This card has no available upgrade'}.</div>`""")
# where the rule is told
_uc("""Legendary cards can\\'t be duplicated or upgraded here.',""","""Legendary cards can\\'t be duplicated or upgraded here. A card can have 3 upgrades at most.',""")
_uc("""Keeping your army alive makes your deck stronger.'""","""Keeping your army alive makes your deck stronger. A card can have 3 upgrades at most.'""")
# "Costs 1 less" (Ben, 2026-12-30: "if something costs 2, it can go to 1, but it can't ever go to 0. If something costs 1, it can go to 0"): once per card, never more
# than 1 below its printed cost, and cards that cost 1 are offered it too. patch_costfloor.py keeps the floor for every other discount.
_uc("""(i!=2||(D[c.id][1]>1&&!(c.rec&&c.rec.c)))""","""(i!=2||(D[c.id][1]>0&&!(c.rec&&c.rec.c)))""")
_uc("""if(D[c.id][1]>1&&!(c.rec&&c.rec.c))o.push(2)""","""if(D[c.id][1]>0&&!(c.rec&&c.rec.c))o.push(2)""")
_uc("""(b&&c.rec?Math.max(1,b-c.rec.c):b)""","""(b&&c.rec?Math.max(b-1,b-c.rec.c):b)""")
_JSUC=r"""
/* ===== patch_upcap: a card can hold 3 upgrades ===== */
const UPMAX=3,UPNO='This card already has 3 upgrades, the most it can have',UPHAS='Fully upgraded';
const upFull=r=>((r&&r.k)|0)>=UPMAX;
{const _k=kOpts;kOpts=function(c){return c&&upFull(c.rec)?[]:_k.apply(this,arguments)}}
/* room for two more, for the places that upgrade one card twice */
const mkUp2=r=>mkUpgable(r)&&(r.k|0)+2<=UPMAX;
const upWhy=(r,two)=>evOnly(r)?EVONO:RAR[r.id]=='L'?'Legendary cards cannot be upgraded here':upFull(r)?UPNO:two&&mkUpgable(r)?'This card has room for only 1 more upgrade':'This card cannot be upgraded here';
/* how many copies mastery reaches: '3', or '2 of 3' when one is full */
const mkMastN=id=>{const L=G.p.recs.filter(r=>r.id==id),n=L.filter(mkUpgable).length;return n<L.length?n+' of '+L.length:''+n};
try{const st=document.createElement('style');st.id='upcst';st.textContent='#tt .slp.full{pointer-events:none;filter:drop-shadow(4px 7px 5px #000c) brightness(.8) saturate(.7)}';document.body.appendChild(st)}catch(e){}
"""
assert '</script' not in _JSUC
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSUC+out[_i:]
