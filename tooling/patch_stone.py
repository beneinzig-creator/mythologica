# patch_stone (Ben, 2026-12-29): the Oracle's third gift, the scrying stone. Kept for the journey: once each fight, on your turn, look at the top
# card of your deck; you may put it on the bottom. G.scs=1: you have it. G.scu=1: looked into this fight. While you decide, the card waits in
# G.tpk/G.tpw='stone' (the Torn Map's own question, patch_events), so nothing else can happen and a saved game asks again.
# The gift is chosen in patch_events (evStone) and places/oracle.js. Test: ut100_stone.js. Runs after patch_prisoner.
def _st(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_stone',out.count(a),a[:90]);out=out.replace(a,b)
# ---- the stone on the painted table: on the boards at the left, above your life ----
_st("AR={idol_ody:IDR,","AR={stone:1,idol_ody:IDR,")
_st("let idl=null,idz=null,ids=null;","let idl=null,idz=null,ids=null,sct=null,scz=null,sch=null;const SCP=[92,476,92];")
_st("idl.e.classList.add('idl');","idl.e.classList.add('idl');sch=document.createElement('div');sch.className='scsh';sch.style.cssText=`left:${SCP[0]-SCP[2]/2}px;top:${SCP[1]-SCP[2]/2}px;width:${SCP[2]}px;height:${SCP[2]}px`;objs.appendChild(sch);sct=spr(SCP[0],SCP[1],SCP[2],['stone']);sct.e.classList.add('sct');scz=document.createElement('div');scz.className='zn scz';scz.style.cssText=`left:${SCP[0]-52}px;top:${SCP[1]-52}px;width:104px;height:104px`;hot.appendChild(scz);")
_st("/* ---------- where a card rests ---------- */","""const scSet=()=>{if(!sct)return;const on=!!(G&&G.scs&&!G.hs&&!G.tut),may=on&&scMay();sct.e.style.opacity=sch.style.opacity=on?1:0;scz.style.display=on?'':'none';sct.e.classList.toggle('use',may);sct.e.classList.toggle('spent',on&&!!G.scu);if(!on)return;scz.dataset.stip=scTip();scz.setAttribute('aria-label',scTip());scz.setAttribute('role',may?'button':'img');if(may)scz.dataset.b='scry';else delete scz.dataset.b};
/* ---------- where a card rests ---------- */""")
_st("set(bell,n,'End turn');","set(bell,n,'End turn');scSet();")
_JSST=r"""
/* ===== patch_stone: the Oracle's scrying stone ===== */
const SCTX='Once each fight, on your turn, you may look at the top card of your deck. You may put it on the bottom.';
const scMay=()=>!!(G&&G.scs&&!G.scu&&!G.hs&&!G.tut&&G.phase=='main'&&!G.mode&&!G.pend&&!G.hq&&!G.rv&&!G.tpk&&G.p&&G.p.deck.length);
const scTip=()=>'The Scrying Stone: '+(G&&G.scu&&['main','enemy','blockP','dmgP'].includes(G.phase)?'it has gone dark until the next fight.':SCTX);
function scLook(){if(!scMay())return;G.scu=1;G.tpw='stone';G.tpn=1;G.tpk=[G.p.deck.at(-1).u];log('You look into the scrying stone.');try{SFX.play('chime')}catch(e){}render()}
/* sc0: leave it on top. sc1: under the deck */
function scEnd(low){const d=G.p.deck,i=d.findIndex(c=>c.u==G.tpk[0]);if(low&&i>=0)d.unshift(...d.splice(i,1));G.tpk=0;G.tpw='';log(low?'You put the card on the bottom of your deck.':'You leave the card on top of your deck.');
 if(G.tpm){G.tpm--;FX.bmap(G.p,G.e)}render()}
{const _f=fight;fight=function(){if(G)G.scu=0;return _f.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(G&&G.tpw=='stone'&&evAsks()){if(b=='sc0'||b=='sc1')scEnd(b=='sc1');return}if(b=='scry')return scLook();return _b.apply(this,arguments)}}
{const _m=evMapHtml;evMapHtml=function(){if(G.tpw!='stone')return _m.apply(this,arguments);const c=G.p.deck.find(x=>x.u==G.tpk[0]);
 return `<div class="ov rmv mkov evmap scov"><div class="ovb"><div class="ovt">The Scrying Stone</div><div class="lib"><div class="rmw mkw">${c?card(c,'v:0'):''}</div></div><div class="dsub">This is the top card of your deck.</div><div class="scbs"><button class="scb" data-b="sc0">Leave it on top</button><button class="scb" data-b="sc1">Put it on the bottom</button></div></div></div>`}}
if(typeof document!='undefined'&&document.body){
 /* the old fight screen and the map: a small thing you can point at, beside the Prisoner's */
 const _r=render;render=function(){const r=_r.apply(this,arguments);try{const a=document.getElementById('app');a.querySelectorAll('.scc').forEach(e=>e.remove());
  if(G&&G.scs&&!G.hs&&!G.tut){const map=G.phase=='map',m=map?a.querySelector('.mapfull')||a:a.querySelector('.me');if(m){let w=m.querySelector('.prcs');if(!w){m.insertAdjacentHTML('beforeend',`<span class="prcs scc${map?' prm':''}"></span>`);w=m.querySelector('.prcs')}
   w.insertAdjacentHTML('beforeend',`<span class="prc scc" tabindex="0"${scMay()?' data-b="scry" role="button"':''} data-stip="${scTip()}"><img src="art/game/table/stone.webp" alt="The Scrying Stone"${G.scu&&!map?' style="filter:brightness(.45)"':''}></span>`)}}}catch(e){}return r};
 const st=document.createElement('style');st.id='pstone';st.textContent=`
.prc[data-b]{cursor:var(--cup,pointer);position:relative}html.ph .prc[data-b]::after{content:'';position:absolute;inset:-9px -14px -9px -4px}.scov{--fd2:'Cinzel Decorative',Georgia,serif}.scov .ovt,.scov .scb{font-variant-ligatures:none;font-feature-settings:'liga' 0,'dlig' 0,'clig' 0,'calt' 0}.scov .ovb{display:flex!important;flex-direction:column;align-items:center;gap:0!important}.scov .lib{margin:14px 0 10px!important;padding:0!important;min-height:0!important;height:auto!important;flex:none!important;overflow:visible!important}.scov .lib .rmw{margin:0!important}.scov .ovt,.scov .dsub{margin:0!important}html:not(.ph) .scov .ovb{position:absolute!important;left:0;right:0;top:4.5vh;margin:0 auto!important;height:auto!important}html.ph .scov{background:#050302ed!important}.scov .scbs{display:flex;gap:44px;justify-content:center;margin-top:4px}.scov .scb{font:700 clamp(19px,3vh,27px) var(--fd2);letter-spacing:.04em;padding:11px 18px;min-height:44px;cursor:var(--cup,pointer);color:#e2c68c;background:none;border:0;box-shadow:none;text-shadow:0 1px 2px #000,0 0 8px #000}
.scov .scb:hover,.scov .scb:focus-visible{color:#fff1c8}.scov .scb:focus-visible{outline:none;text-decoration:underline;text-underline-offset:6px;text-decoration-thickness:1px}
.scov .ovt{font-family:var(--fd2);font-size:clamp(22px,3.6vh,34px);color:#e8c37a}.scov .dsub{font-size:clamp(15px,2.2vh,20px);color:#f0dfb8}html.ph .scov .scbs{margin-top:2px}
html:not(.ph) .scov .lib{zoom:1.75}@media (max-height:620px){html:not(.ph) .scov .lib{zoom:1.1}}
#tt .scsh{position:absolute;pointer-events:none;border-radius:50%;background:radial-gradient(closest-side,#000d 45%,#0000);transform:translate(16px,20px) scale(1.18,1.02)}
#tt .sct{filter:brightness(.62) saturate(.8);transition:filter .5s}#tt .sct.use{filter:brightness(.95) drop-shadow(0 0 9px #cfe6e070)}#tt .sct.spent{filter:brightness(.3) saturate(.4)}#tt .scz[data-b]{cursor:var(--cup,pointer);border-radius:50%}
#tt:has(.scz[data-b]:hover) .sct{filter:brightness(1.25) drop-shadow(0 0 18px #dff3ecaa)}`;document.head.appendChild(st)}
"""
assert '</script' not in _JSST
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSST+out[_i:]
