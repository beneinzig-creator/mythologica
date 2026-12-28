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
function pbHtml(){const n=G.web.nodes[G.pos];return `<div class="pby"><div class="pbt">${nodeTip(n)}${PBC[n.t]?'<br><i>If you stop, it closes when you leave.</i>':''}</div><div class="pbb"><button class="b" data-b="askin">Stop here</button><button class="b pbn" data-b="askby">Pass by<small>You can come back later</small></button></div></div>`}
{const _r=render0;render0=function(){const r=_r.apply(this,arguments);try{if(G&&G.phase=='map'&&G.ask&&G.web&&!G.mkPend&&!G.lib){if(!pbAsk(G.web.nodes[G.pos]))G.ask=0;else document.getElementById('app').insertAdjacentHTML('beforeend',pbHtml())}}catch(e){}return r}}
try{const st=document.createElement('style');st.textContent=`
.pby{position:fixed;left:50%;bottom:max(16px,3vh);transform:translateX(-50%);z-index:170;box-sizing:border-box;width:min(600px,94vw);padding:18px 26px 16px;text-align:center;color:#f6e7c4;font:19px/1.35 'IM Fell English','Palatino Linotype',Georgia,serif;background:linear-gradient(#241709f5,#120b05f8);border:1px solid #c89a4a;box-shadow:inset 0 0 0 3px #0008,inset 0 0 0 4px #8a642c,0 10px 34px #000d;animation:pbin .22s ease-out}
@keyframes pbin{from{opacity:0;transform:translate(-50%,14px)}}html.rmo .pby{animation:none}
.pby .pbt b:first-child{display:inline-block;font:700 26px/1.2 'Cinzel Decorative',Georgia,serif;color:#ffe9b8;margin-bottom:2px}.pby .pbt i{color:#d9c08d}
.pby .pbb{display:flex;gap:16px;justify-content:center;align-items:stretch;margin-top:13px}
.pby .pbb .b{flex:1 1 0;margin:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 20px/1.15 'Cinzel Decorative',Georgia,serif;color:#ffe9b8;padding:9px 12px;border:1px solid #c89a4a;border-radius:0;background:linear-gradient(#5a3715,#2c1a0a)!important;box-shadow:inset 0 0 0 3px #0008,inset 0 0 0 4px #8a642c;text-shadow:0 1px 2px #000}
.pby .pbb .pbn{background:linear-gradient(#2a1d10,#170e06)!important;color:#e2c68c}.pby .pbb .b:hover{filter:brightness(1.25)}
.pby .pbb small{font:italic 14px/1.2 'IM Fell English',Georgia,serif;letter-spacing:0;text-transform:none;margin-top:2px}
@media (max-height:480px){.pby{bottom:6px;padding:9px 14px 8px;font-size:14px;line-height:1.2}.pby .pbt b:first-child{font-size:17px}.pby .pbb{margin-top:6px}.pby .pbb .b{font-size:15px;padding:5px 8px}.pby .pbb small{font-size:11px}}
`;document.head.appendChild(st)}catch(e){}
"""
_i=out.rfind('</script>');assert _i>0;out=out[:_i]+_PBJ+out[_i:]
