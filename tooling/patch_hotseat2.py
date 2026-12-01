# patch_hotseat2: hot-seat duel follow-ups (Draft Duels, Nov 2026). Builds on patch_hotseat.
#
# 1. Card backs: the opponent's hand and library show the OPPONENT's hero sigil (html[data-opp]), not the active hero's.
# 2. The opponent's hero bar (Rage pips, Momentum, Ink) is shown under their mana, drawn from their seat (hsOppBar).
# 3. Quick-spell responses on the opponent's turn: after the active player plays a card, if the opponent holds a quick
#    spell they can afford with the mana left over from their own turn, the device goes to them. They see the normal
#    "paused" panel (the same one PvE uses during the enemy turn): cast a quick spell, or "Let ... continue". Then the
#    device goes back. The card that was played has already resolved (there is no stack), as in PvE. No window opens
#    when the opponent can't respond, so turns aren't slowed down by empty pass screens.
# 4. Odin's Rage bar and Thoth's Ink bar (attached by fight() in PvE) are attached for duels too, and each seat's
#    Rage/Ink counters start at zero.
# 5. Phone (landscape): the duel screens are compact and scroll if needed; the turn banner is hidden (it covered the
#    opponent's life; the message box says whose move it is).
# 6. Draft format: Standard (16 picks, the last 3 at elite odds RWE, 20-card decks; the default) or Quick (11 picks,
#    15 cards, the run's opening draft). Used by the hot-seat setup and by online duels (patch_online).
# Test: tooling/ut62_hotseat2.js.

_CSSHS2 = r"""
html.hson[data-opp="ody"] .eHand .cb:not(.gy)::after,html.hson[data-opp="ody"] .decks .cb.pile:not(.mine):not(.gy)::after{background-image:url(art/game/back/sigil_ody.png)!important}
html.hson[data-opp="odin"] .eHand .cb:not(.gy)::after,html.hson[data-opp="odin"] .decks .cb.pile:not(.mine):not(.gy)::after{background-image:url(art/game/back/sigil_odin.png)!important}
html.hson[data-opp="wukong"] .eHand .cb:not(.gy)::after,html.hson[data-opp="wukong"] .decks .cb.pile:not(.mine):not(.gy)::after{background-image:url(art/game/back/sigil_wukong.png)!important}
html.hson[data-opp="thoth"] .eHand .cb:not(.gy)::after,html.hson[data-opp="thoth"] .decks .cb.pile:not(.mine):not(.gy)::after{background-image:url(art/game/back/sigil_thoth.png)!important}
.eh .hsob{display:block;margin-top:3px;font-size:13px;opacity:.9;pointer-events:auto}
.eh .hsob .cn{display:inline-block}
.eh .hsob .wks span+span::before{content:' · '}
.eh .hsob .wks,.eh .hsob .wks span{display:inline}
.eh .hsob .wks{margin-left:8px}
html.ph .dft.hs{gap:6px!important;justify-content:flex-start;overflow-y:auto;max-height:var(--vh,100vh);padding:10px 0 14px;box-sizing:border-box}
html.ph .hs .hsbig{font-size:26px}
html.ph .hs .dsub{font-size:12px;max-width:92vw}
html.ph .hs .b{font-size:13px!important}
html.ph .hs .hsrow{gap:4px}
html.ph .hs .hsrow .hsl{min-width:64px;font-size:13px}
html.ph .hsbanner{display:none}
html.ph .eh .hsob{display:inline-block;vertical-align:middle;max-width:150px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin:0 0 0 8px}
"""

_JSHS2 = r"""
/* ===== patch_hotseat2: card backs, opponent bar, quick-spell responses, draft format ===== */
const HSFMT={std:{n:16,el:3,t:'Standard (16 picks, 20 cards; the last 3 picks at elite odds)'},quick:{n:11,el:0,t:'Quick (11 picks, 15 cards)'}};
const hsFmt=()=>HSFMT[(G&&G.hs&&G.hs.fmt)||'std']||HSFMT.std;
/* the opponent's hero bar, drawn from their own seat */
function hsOppBar(){if(!(G&&G.hs&&G.e&&G.e.ch&&G.p))return'';const p=G.p,ch=G.ch;let s='';try{G.p=G.e;G.ch=G.e.ch;s=wkBar()||''}catch(e){s=''}finally{G.p=p;G.ch=ch}return s?'<span class="hsob">'+s.replace(/<br\s*\/?>/g,' · ')+'</span>':''}
/* hero bars and per-fight counters: a PvE fight() attaches Odin's Rage bar and Thoth's Ink bar and resets both sides'
   Rage/Ink; a duel never calls fight(), so do the same here */
{const _s=hsSeat;hsSeat=function(){const s=_s.apply(this,arguments);try{s.ink=0;s.rage=0;s.lost=0;s.prev=0;s.rk=0;s.rl=s.life}catch(e){}return s}}
{const _d=hsStartDuel;hsStartDuel=function(){try{if(typeof hxInkBar=='function')hxInkBar();if(typeof hxRageBar=='function')hxRageBar()}catch(e){}return _d.apply(this,arguments)}}
/* quick-spell responses */
function hsCanResp(){const e=G.e;return!!(e&&e.hand&&e.hand.some(c=>D[c.id]&&D[c.id][2]=='I'&&cost(c)<=e.mana&&!(lcost(c)>0&&e.life<=lcost(c))))}
function hsRespOpen(nm){const H=G.hs;H.resp=1;H.respNm=nm;hsSwap();return hsPass(G.p.seat,'resp')}
function hsRespClose(){const H=G.hs;H.resp=0;hsSwap();G.qp=0;G.qk=0;return hsPass(G.p.seat,'main')}
function hsRespCheck(){try{const H=G&&G.hs;if(H&&H.resp&&G.phase=='enemy'&&!G.qp&&!G.pend&&!(G.mode&&G.mode.tgt))hsRespClose()}catch(e){}}
{const _c=cast;cast=function(c,t){const H=G&&G.hs,act=!!(H&&!H.resp&&G.phase=='main'),nm=c&&D[c.id]?D[c.id][0]:'';const r=_c.apply(this,arguments);
 try{if(act&&G.hs&&G.phase=='main'&&!G.pend&&!(G.mode&&G.mode.tgt)&&hsCanResp())hsRespOpen(nm)}catch(e){}return r}}
{const _b=bt;bt=function(){const r=_b.apply(this,arguments);hsRespCheck();return r}}
{const _h=hd;hd=function(){const r=_h.apply(this,arguments);hsRespCheck();return r}}
{const _g=hsGo;hsGo=function(){const H=G.hs,P=H&&H.pass;
 if(P&&P.kind=='resp'){H.pass=0;G.phase='enemy';G.qp=1;G.qk=1;G.mode=0;G.msg=G.e.nm+' played '+(H.respNm||'a card')+'. You may cast a quick spell with the mana you have left, or let them continue.';return render()}
 if(P&&P.kind=='main'){H.pass=0;G.phase='main';G.mode=0;G.msg=G.p.nm+': your turn continues.';return render()}
 return _g.apply(this,arguments)}}
{const _r=hsRender;hsRender=function(){const r=_r.apply(this,arguments);try{const app=document.getElementById('app'),H=G.hs;
 if(G.phase=='hsPass'&&H.pass&&(H.pass.kind=='resp'||H.pass.kind=='main')){const t=H.pass.kind=='resp'?'Your opponent played '+hsH(H.respNm||'a card')+'. You can respond with a quick spell.':'Your turn continues.';app.innerHTML=app.innerHTML.replace('<div class="dsub" style="font-size:18px"></div>','<div class="dsub" style="font-size:18px">'+t+'</div>')}
 if(G.phase=='hsSetup'){const f=H.fmt||'std',row=`<div class="hsrow"><span class="hsl">Format</span>${Object.keys(HSFMT).map(k=>`<button class="b gh${f==k?' on':''}" data-hs="fmt:${k}">${HSFMT[k].t}</button>`).join('')}</div>`;
  app.innerHTML=app.innerHTML.replace('<div class="dsub">Both players start',row+'<div class="dsub">Both players start').replace('Draft (11 picks each)','Draft')}}catch(e){}return r}}
{const _d=hsDo;hsDo=function(a){if(G&&G.hs&&G.phase=='hsSetup'&&a.indexOf('fmt:')==0){const k=a.slice(4);if(HSFMT[k])G.hs.fmt=k;return render()}return _d.apply(this,arguments)}}
/* draft format: number of picks, and elite odds for the last picks of Standard */
{const _d=dealDraft;dealDraft=function(){const H=G&&G.hs,dr=G&&G.dr;if(!(H&&dr&&dr.mode=='start'))return _d.apply(this,arguments);
 const F=hsFmt();if(!dr.fmtSet){dr.rounds=F.n;dr.fmtSet=1}
 if(F.el&&dr.n>=dr.rounds-F.el){const sv=Object.assign({},RW);Object.assign(RW,RWE);try{return _d.apply(this,arguments)}finally{Object.assign(RW,sv)}}
 return _d.apply(this,arguments)}}
{const _r=render;render=function(){const r=_r.apply(this,arguments);try{const R=document.documentElement,o=(G&&G.hs&&G.e&&G.e.ch)||'';if(R.dataset&&R.dataset.opp!==o)R.dataset.opp=o}catch(e){}return r}}
try{const st=document.createElement('style');st.id='phs2';st.textContent=HSCSS2;document.body.appendChild(st)}catch(e){}
"""

_b3('◆ Mana ${e.mana}</div>', '◆ Mana ${e.mana}</div>${typeof hsOppBar==\'function\'?hsOppBar():\'\'}')
_b3("showChars();\n</script>", "const HSCSS2=" + repr(_CSSHS2) + ";\n" + _JSHS2 + "showChars();\n</script>")
