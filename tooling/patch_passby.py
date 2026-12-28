# patch_passby (Ben, 2026-12-28): a stop that is not a fight asks first: stop here, or pass by and come back later. Passing costs nothing and leaves
# the place as it was. Walking on to the next stop while it asks is the same as passing. While you stand at a place you passed, pressing it asks again.
# Fights and elites never ask, and neither does a place that is used up. G.ask=1 while the question is open (saved with the run). Test: ut94_passby.js.
def _pb1(a,b,n=1):
    global out
    assert out.count(a)==n,(out.count(a),a[:90]);out=out.replace(a,b)
_pb1("if(nd.t!='fight'&&nd.t!='start'&&!nd.done){G.phase='loc';G.lib=0;return render()}\nrender()}",
     "if(pbAsk(nd)){G.ask=1;G.lib=0;return render()}\nrender()}\nconst pbAsk=n=>!!n&&n.t!='fight'&&n.t!='start'&&n.t!='chest'/* a small chest is free and simply opens */&&!n.done,PBC={camp:1,craft:1,altar:1,market:1};/* these four close once you leave them */\n")
_pb1("function goNode(id){const W=G.web,nd=W.nodes[id],cu=W.nodes[G.pos];","function goNode(id){const W=G.web,nd=W.nodes[id],cu=W.nodes[G.pos];if(G.phase=='map'&&id==G.pos&&pbAsk(nd)){G.ask=1;return render()}")
_pb1("G.pos=id;G.hubMsg='';\nif(nd.t=='fight'","G.pos=id;G.ask=0;G.hubMsg='';\nif(nd.t=='fight'")
# the place you stand at can be pressed
_pb1("${adj||(n.t=='start'&&G.fi>=FLOORS&&!G.spent)?`data-b=","${adj||here&&pbAsk(n)||(n.t=='start'&&G.fi>=FLOORS&&!G.spent)?`data-b=")
_PBJ=r"""
/* ===== patch_passby: stop here, or pass by ===== */
{const _b=bt0;bt0=function(b){if(b=='askin'||b=='askby'){if(!G||G.phase!='map'||!G.ask)return;G.ask=0;if(b=='askin'&&pbAsk(G.web.nodes[G.pos])){G.phase='loc';G.lib=0;G.hubMsg=''}return render()}return _b.apply(this,arguments)}}
{const _t=nodeTip;nodeTip=function(n){return _t.apply(this,arguments)+(G&&G.web&&G.phase=='map'&&!G.ask&&n&&n.id==G.pos&&pbAsk(n)?'<br><i>You are here. Click to stop.</i>':'')}}
/* the lettering of the painted places: gold title, italic line, words you can press, no box */
function pbHtml(){const n=G.web.nodes[G.pos],m=/^\s*<b>([\s\S]*?)<\/b>(?:<br>)?([\s\S]*)$/.exec(nodeTip(n))||[0,'',nodeTip(n)],t=m[2].replace(/^<i>[^<]*<\/i><br>/,'')/* what kind of place it is already stands under it on the map */;
return `<div class="pby"><div class="pbt"><b>${m[1]}</b><span>${t}</span></div><div class="pbb"><button class="pbg" data-b="askin">Stop here${PBC[n.t]?'<small>It closes when you leave</small>':''}</button><button class="pbg pbn" data-b="askby">Pass by<small>You can come back later</small></button></div></div>`}
{const _r=render0;render0=function(){const r=_r.apply(this,arguments);try{if(G&&G.phase=='map'&&G.ask&&G.web&&!G.mkPend&&!G.lib){if(!pbAsk(G.web.nodes[G.pos]))G.ask=0;else document.getElementById('app').insertAdjacentHTML('beforeend',pbHtml())}}catch(e){}return r}}
try{const st=document.createElement('style');st.textContent=`
.pby{position:fixed;left:0;right:0;bottom:0;z-index:170;pointer-events:none;box-sizing:border-box;padding:0 max(90px,8vw) max(18px,2.8vh);text-align:center;color:#ffe9b8;animation:pbin .24s ease-out}
.pby::before{content:'';position:absolute;z-index:-1;inset:-11vh 0 0;background:radial-gradient(ellipse 46% 100% at 50% 100%,#000000eb,#000000c4 46%,#0000)}
@keyframes pbin{from{opacity:0;transform:translateY(12px)}}html.rmo .pby{animation:none}
.pby .pbt b:first-child{display:block;font:700 clamp(22px,3.7vh,38px)/1.1 'Cinzel Decorative',Georgia,serif;letter-spacing:.05em;color:#f0ddb2}
.pby .pbt b:first-child,.pby .pbg{font-variant-ligatures:none;font-feature-settings:'liga' 0,'dlig' 0,'clig' 0,'calt' 0}
.pby,.pby *{text-shadow:0 1px 2px #000,0 0 10px #000,0 0 22px #000}
.pby .pbt>span{display:block;max-width:min(760px,100%);margin:3px auto 0;font:italic clamp(15px,2.15vh,22px)/1.35 'IM Fell English','Palatino Linotype',Georgia,serif;color:#e6cf9c;text-wrap:balance}
.pby .pbb{display:flex;gap:clamp(40px,6vw,104px);justify-content:center;align-items:flex-start;margin-top:max(10px,1.7vh)}
.pby .pbb .pbg{pointer-events:auto;margin:0;padding:6px 12px;min-width:190px;border:0;border-radius:0;background:none;box-shadow:none;cursor:var(--cup,pointer);font:700 clamp(18px,2.8vh,28px)/1.15 'Cinzel Decorative',Georgia,serif;letter-spacing:.04em;color:#f0ddb2;transition:color .15s}
.pby .pbb .pbn{color:#cdb383}.pby .pbb small{display:block;font:italic clamp(13px,1.85vh,18px)/1.3 'IM Fell English','Palatino Linotype',Georgia,serif;letter-spacing:0;text-transform:none;color:#d9ba7c;margin-top:1px}
.pby .pbb .pbg:hover,.pby .pbb .pbg:focus-visible{color:#fff6dc;text-shadow:0 1px 2px #000,0 0 14px #e09a46cc,0 0 26px #000;outline:0}
@media (max-height:520px){.pby{padding-bottom:6px}.pby .pbt b:first-child{font-size:19px}.pby .pbt>span{font-size:13px;line-height:1.2;margin-top:0}.pby .pbb{margin-top:2px}.pby .pbb .pbg{font-size:16px;padding:4px 10px;min-width:150px}.pby .pbb small{font-size:12px}}
`;document.head.appendChild(st)}catch(e){}
"""
_i=out.rfind('</script>');assert _i>0;out=out[:_i]+_PBJ+out[_i:]
