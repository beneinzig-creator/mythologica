# patch_market: the barter market, a new map spot (Ben, Dec 2026). There is no gold in the game, so the merchant
# trades life or cards.
# - genWeb adds exactly 1 market to every act map (Ben: one per act). It is placed in a free spot on the
#   map (never closer than 84 to another spot) and linked to its 2 nearest spots without crossing an existing route.
# - Visiting is free; making a deal costs 1 action point, like a campfire or altar, on top of the deal's price. One deal
#   per market, then it closes. Walking away is free (the market closes too, like the other rest stops).
# - Each market shows 3 deals, drawn from the realm's mix (Mímir wants blood, the Night Market wants cards...):
#     swap    give up 1 card              -> choose 1 of 3 cards (Common/Uncommon, Rare now and then)
#     two     give up 2 cards             -> choose 1 of 3 Uncommon/Rare cards (half Rares)
#     blood   pay 4 life                  -> upgrade any card (not Legendary)
#     vital   pay 2 max life for good     -> choose 1 of 3 Rare cards
#     legend  (only 1 market in 8)  pay 6 max life for good AND give up 2 Uncommon-or-better cards -> one named
#             Legendary, shown up front. Ben's rule: Legendaries must be a hard decision, never easy.
#   Max life is a real, permanent cost: outside fights your life can't be healed above it (instCap). A deal never
#   takes max life below 10. Realm prices: Norse life prices -1; Act III every life and max-life price +1.
# - The cards on offer are hidden until you pay (like the crafting table's draft); the Legendary is shown.
# - Sims can turn markets off with MKTN=0 and read every deal from G.mkLog.

_JSMKT = r"""
/* ===== patch_market: barter market ===== */
LOCN.market=['⚖️','Market'];try{SAFE.push('mkt')}catch(e){}
var MKTN=1,MKT2=0,MKL=.125;
function mktAdd(W){try{if(!W||!W.nodes||!MKTN)return W;const N=W.nodes,E=W.edges,want=Math.random()<MKT2?2:1;
 const ccw=(a,b,c)=>(c.y-a.y)*(b.x-a.x)-(b.y-a.y)*(c.x-a.x),cross=(p,q,r,s)=>p!==r&&p!==s&&q!==r&&q!==s&&ccw(p,q,r)*ccw(p,q,s)<0&&ccw(r,s,p)*ccw(r,s,q)<0;
 for(let m=0;m<want;m++)for(let t=0;t<500;t++){const a=Math.random()*6.2832,rr=140+Math.random()*200,x=500+Math.cos(a)*rr*1.3,y=360+Math.sin(a)*rr*.95;
  if(x<70||x>930||y<55||y>665||N.some(n=>Math.hypot(n.x-x,n.y-y)<84))continue;
  const me={id:N.length,t:'market',x,y,adj:[],used:{}},near=N.filter(n=>n.t!='start').map(n=>[Math.hypot(n.x-x,n.y-y),n]).sort((p,q)=>p[0]-q[0]).slice(0,5),link=[];
  for(const [dd,n] of near){if(link.length>=2||dd>230)break;if(n.t=='market')continue;if(E.some(([c,e])=>cross(me,n,N[c],N[e])))continue;link.push(n)}
  if(link.length<2)continue;N.push(me);link.forEach(n=>{me.adj.push(n.id);n.adj.push(me.id);E.push([me.id,n.id])});break}
 }catch(e){}return W}
{const g0=genWeb;genWeb=function(){return mktAdd(g0.apply(this,arguments))}}
function mkRlm(){try{return RLM()}catch(e){return 'ody'}}
const MKR={
 ody:{nm:'Phoenician Trader',line:"A Phoenician ship's master has spread his wares on the beach. He takes no coin, only offerings: a card from your deck, or your own strength.",w:{swap:3,two:3,blood:2,vital:2},lm:0,pay:'offering'},
 odin:{nm:"Mímir's Well",line:"Mímir's head keeps the well of wisdom. Odin paid him an eye for one drink. He takes blood more gladly than cards.",w:{swap:2,two:2,blood:4,vital:3},lm:-1,pay:'blood price'},
 wukong:{nm:'Night Market',line:'Lanterns sway over a ghost market on the road west. The fox-spirit stallkeepers love to haggle over cards.',w:{swap:4,two:3,blood:2,vital:1},lm:0,pay:'haggle'},
 thoth:{nm:'Bazaar of the Nile',line:"A scribe weighs every trade on the scales of Ma'at: your heart against a feather.",w:{swap:3,two:2,blood:3,vital:2},lm:0,pay:'weighing'},
 act3:{nm:'Merchants of Tyre',line:'The traders of Tyre still deal in the shadow of the war in heaven. Their prices have grown with their pride.',w:{swap:2,two:3,blood:2,vital:3},lm:1,mm:1,pay:'price'}};
const MKW={swap:{C:5,U:4,R:.7,L:0},two:{C:0,U:3,R:3,L:0},vital:{C:0,U:0,R:1,L:0}};
function mkInfo(){return MKR[mkRlm()]||MKR.ody}
function mkDeals(nd){if(nd.deals)return nd.deals;const R=mkInfo(),w=Object.assign({},R.w),ks=[];
 while(ks.length<3){const tot=Object.values(w).reduce((a,b)=>a+b,0);let r=Math.random()*tot;for(const k in w){r-=w[k];if(r<0||k==Object.keys(w).slice(-1)[0]){ks.push(k);delete w[k];break}}}
 const lm=R.lm||0,mm=R.mm||0,D2=ks.map(k=>k=='swap'?{k,give:1}:k=='two'?{k,give:2}:k=='blood'?{k,life:4+lm}:{k,maxl:2+mm});
 const L=POOL.filter(x=>RAR[x]=='L');if(L.length&&Math.random()<MKL)D2[2]={k:'legend',maxl:6+mm,give:2,leg:L[Math.random()*L.length|0]};
 return nd.deals=D2}
function mkGood(r){return ['U','R','L'].includes(RAR[r.id])}
function mkWhy(d){const p=G.p;if(G.act<1)return 'You need 1 action point.';if(d.life&&p.life<=d.life)return 'You need more than '+d.life+' life.';if(d.maxl&&p.max-d.maxl<10)return 'Your max life is too low.';
 if(d.give){const ok=d.k=='legend'?p.recs.filter(mkGood).length:p.recs.length;if(ok<d.give)return d.k=='legend'?'You need 2 Uncommon or better cards to give.':'Not enough cards.';if(p.recs.length-d.give+1<6)return 'Your library is too small.'}return ''}
const MKT={swap:'Swap',two:'Two for one',blood:'Blood for craft',vital:'Strength for power',legend:'Legendary price'};
function mkPrice(d){const a=[];if(d.life)a.push('pay '+d.life+' life');if(d.maxl)a.push((a.length?'':'pay ')+d.maxl+' max life for good');if(d.give)a.push('give up '+d.give+(d.k=='legend'?' Uncommon-or-better':'')+' card'+(d.give>1?'s':'')+' from your deck');const s=a.join(d.k=='legend'?', ':' and ');return s[0].toUpperCase()+s.slice(1)}
function mkPriceL(d){const a=[];if(d.life)a.push(d.life+' life');if(d.maxl)a.push(d.maxl+' max life, for good');if(d.give)a.push(d.give+(d.k=='legend'?' Uncommon-or-better':'')+' card'+(d.give>1?'s':'')+' from your deck');a.push('1 action point');return a.map(x=>'<div>'+x+'</div>').join('')}
function mkGetS(d){return d.k=='swap'?'Choose 1 of 3 cards (mostly Common and Uncommon)':d.k=='two'?'Choose 1 of 3 Uncommon or Rare cards':d.k=='blood'?'Upgrade any card except a Legendary':d.k=='vital'?'Choose 1 of 3 Rare cards':'The Legendary <b>'+D[d.leg][0]+'</b>'}
function mkGet(d){return d.k=='swap'?'Choose 1 of 3 cards (mostly Common and Uncommon)':d.k=='two'?'Choose 1 of 3 Uncommon or Rare cards':d.k=='blood'?'Upgrade any card (not Legendary)':d.k=='vital'?'Choose 1 of 3 Rare cards':'This Legendary card: '+D[d.leg][0]}
function mkOffers(W){const rest=POOL.filter(x=>!STAPLES.includes(x)&&W[RAR[x]]>0),off=[];
 while(off.length<3&&rest.length){const tot=rest.reduce((n,x)=>n+W[RAR[x]],0);let r=Math.random()*tot,j=rest.length-1;for(let i=0;i<rest.length;i++){r-=W[RAR[rest[i]]];if(r<0){j=i;break}}off.push(rest.splice(j,1)[0])}return off}
function mkNode(){return G.web.nodes[G.pos]}
function mkPay(d){const p=G.p;G.act--;if(d.life)p.life-=d.life;if(d.maxl){p.max-=d.maxl;if(p.life>p.max)p.life=p.max}
 if(G.mk&&G.mk.gave&&G.mk.gave.length){const gv=G.mk.gave.slice().sort((a,b)=>b-a);G.mk.lost=gv.map(i=>p.recs[i].id);gv.forEach(i=>p.recs.splice(i,1))}
 const nd=mkNode();nd.used=nd.used||{};nd.used.t=1;(G.mkLog=G.mkLog||[]).push({k:d.k,act:G.a3?3:G.a2?2:1,leg:d.leg||0,lost:(G.mk&&G.mk.lost)||[]})}
function mkDone(msg){G.mk=0;G.phase='loc';G.lib=0;G.hubMsg=msg||'The trade is done.';render()}
const nrMk=id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0});
function mkStart(i){const nd=mkNode(),d=mkDeals(nd)[i];if(!d||(nd.used&&nd.used.t)||mkWhy(d))return render();
 G.mk={i,step:d.give?'give':d.k=='blood'?'upg':'pick',gave:[],rm:-1,uo:0,off:[]};
 if(d.k=='vital'){mkPay(d);G.mk.off=mkOffers(MKW.vital)}
 G.phase='mkt';G.lib=0;G.hubMsg='';render()}
function mkBt(b){const nd=mkNode(),M=G.mk,d=M&&mkDeals(nd)[M.i],p=G.p;if(!M||!d)return;
 if(b=='mkb'){if(M.step=='pick')return;if(M.step=='upg'&&M.rm>=0){M.rm=-1;M.uo=0;return render()}G.mk=0;G.phase='loc';return render()}
 if(b.startsWith('mkg')&&M.step=='give'){const i=+b.slice(3),r=p.recs[i];if(!r)return;const j=M.gave.indexOf(i);if(j>=0)M.gave.splice(j,1);else{if(d.k=='legend'&&!mkGood(r))return;if(M.gave.length>=d.give)M.gave.shift();M.gave.push(i)}return render()}
 if(b=='mkc'&&M.step=='give'){if(M.gave.length!=d.give)return;mkPay(d);if(d.k=='legend'){p.recs.push(nrMk(d.leg));return mkDone('The trade is done: '+D[d.leg][0]+' joins your deck.')}M.step='pick';M.off=mkOffers(MKW[d.k]);return render()}
 if(b.startsWith('mkp')&&M.step=='pick'){const id=M.off[+b.slice(3)];if(!id)return;p.recs.push(nrMk(id));return mkDone('The trade is done: '+D[id][0]+' joins your deck.')}
 if(b.startsWith('mkr')&&M.step=='upg'){const i=+b.slice(3),r=p.recs[i];if(!r||RAR[r.id]=='L')return;const o=sh(upgOpts(r)).slice(0,2);if(!o.length){G.hubMsg='That card has no available upgrade.';return render()}M.rm=i;M.uo=o;G.hubMsg='';return render()}
 if(b.startsWith('mku')&&M.step=='upg'&&M.rm>=0){const o=M.uo[+b.slice(3)];if(o==null)return;const r=p.recs[M.rm],nm=D[r.id][0];mkPay(d);KO[o][1](r);r.k++;return mkDone('The trade is done: '+nm+' is upgraded.')}}
function renderMktLoc(){const p=G.p,n=G.act,nd=mkNode(),u=nd.used||(nd.used={}),R=mkInfo(),ds=mkDeals(nd);
 const deal=(d,i)=>{const why=u.t?'':mkWhy(d);return `<div class="mkdeal${d.k=='legend'?' leg':''}"><div class="mkk">${MKT[d.k]}</div><div class="mkp"><span>You pay</span>${mkPriceL(d)}</div><div class="mkg"><span>You get</span>${mkGetS(d)}</div><button class="b" data-b="mkd${i}"${u.t||why?' disabled':''}>${u.t?'Market closed':'Trade'}</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`};
 document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market"><div class="ovt locttl mkttl">${R.nm}</div><div class="dsub mkline">${R.line}</div><div class="dsub mkstat">${n} action point${n==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards</div><div class="mkdeals">${ds.map(deal).join('')}${ds.some(d=>d.k=='legend')?`<div class="mklegrow"><div class="mklegl">On offer</div><div class="mklegc">${card(mk(ds.find(d=>d.k=='legend').leg),'v:0')}</div></div>`:''}</div><div class="hub"><button class="b" data-b="hdone" style="background:#555;color:#efe6cf;box-shadow:none">${u.t?'Leave':'Walk away'} (this market closes)</button></div><div class="dsub">${G.hubMsg||(n<1&&!u.t?'You have no action points. Defeat enemies to earn more.':'Pick one deal, or walk away.')}</div></div>`}
function renderMkt(){const p=G.p,M=G.mk,nd=mkNode(),d=mkDeals(nd)[M.i];let h='',ttl='',btn='';
 const L=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c));
 if(M.step=='give'){ttl=`Give up ${d.give} card${d.give>1?'s':''}${d.k=='legend'?' (Uncommon or better)':''}`;h=L.map(x=>{const bad=d.k=='legend'&&!mkGood(x.r);return `<div class="rmw mkw${M.gave.includes(x.i)?' on':''}" data-b="mkg${x.i}"${bad?' style="opacity:.35"':''}>${card(x.c,'v:'+x.i)}</div>`}).join('');
  btn=`<button class="b" data-b="mkc"${M.gave.length==d.give?'':' disabled'}>Confirm trade (${M.gave.length}/${d.give})</button><button class="b" data-b="mkb">Back</button>`}
 else if(M.step=='pick'){ttl='Choose one card';h=M.off.map((id,j)=>`<div class="rmw mkw" data-b="mkp${j}">${card(mk(id),'v:'+j)}</div>`).join('')}
 else{const X=M.rm>=0?L.find(x=>x.i==M.rm):0;if(X){ttl='Upgrade '+D[X.r.id][0];h=`<div class="big">${card(X.c,'v:0')}</div>`;btn=M.uo.map((o,j)=>`<button class="b" data-b="mku${j}">${koLabel(o,X.c)}</button>`).join('')+'<button class="b" data-b="mkb">Back</button>'}
  else{ttl='Upgrade one card';h=L.map(x=>`<div class="rmw mkw" data-b="mkr${x.i}"${RAR[x.r.id]=='L'?' style="opacity:.35"':''}>${card(x.c,'v:'+x.i)}</div>`).join('');btn='<button class="b" data-b="mkb">Back</button>'}}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${M.step=='pick'?'The trade is paid. Take one card.':mkPrice(d)+', plus 1 action point.'} ${btn}<br>${G.hubMsg||''}</div></div></div>`}
{const _r=renderLoc;renderLoc=function(){try{if(G&&G.web&&mkNode().t=='market')return renderMktLoc()}catch(e){}return _r.apply(this,arguments)}}
{const _r=render0;render0=function(){if(G&&G.phase=='mkt'&&G.mk)return renderMkt();return _r.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(typeof b=='string'&&G&&G.web){if(b.startsWith('mkd')&&G.phase=='loc')return mkStart(+b.slice(3));if(/^mk[bgcpru]/.test(b)&&G.phase=='mkt')return mkBt(b)}return _b.apply(this,arguments)}}
{const _t=nodeTip;nodeTip=function(n){if(n&&n.t=='market'){const R=mkInfo();return `<b>${R.nm}</b><br>A barter market. Spend 1 action point and pay life or cards for one of 3 deals: new cards, an upgrade, now and then a Rare.${n.done?'<br><i>This market has closed.</i>':''}`}return _t.apply(this,arguments)}}
try{const st=document.createElement('style');st.id='pmkt';st.textContent=`
.loc-market .mkline{max-width:640px;font-style:italic;opacity:.9}
.mkdeals{display:flex;gap:22px;flex-wrap:nowrap;justify-content:center;max-width:96vw}
.mkdeal{width:252px;flex:none;box-sizing:border-box;aspect-ratio:2/3;display:flex;flex-direction:column;padding:40px 26px 42px;color:#24170a;text-align:center;font-family:'IM Fell English','Palatino Linotype',Palatino,Georgia,serif;font-size:17.5px;line-height:1.3;position:relative;
 background:url(art/game/icons/ui_plaque.jpg) center/100% 100% no-repeat;border-radius:6px;box-shadow:0 8px 20px #000a;transition:transform .15s,box-shadow .15s}
.mkdeal:hover{transform:translateY(-3px);box-shadow:0 12px 26px #000c}
.mkdeal .mkk{display:flex;font-variant-ligatures:none;align-items:center;justify-content:center;font-family:var(--fd);font-weight:700;font-size:21px;line-height:1.1;letter-spacing:.03em;color:#3a1d06;text-shadow:0 1px 0 #f6ecd2aa;text-align:center;padding-bottom:7px;border-bottom:2px solid #6b4a1f88}
.mkdeal span{display:block;font-family:var(--fd);font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:#5a3b14;font-weight:700;margin-bottom:5px}
.mkdeal .mkp{margin-top:auto;color:#132038;font-weight:700}
.mkdeal .mkp div+div{margin-top:2px}
.mkdeal .mkg{margin-top:16px;padding-top:12px;border-top:1px solid #6b4a1f66}
.mkdeal .mkg b{font-weight:700}
.mkdeal .b{margin-top:auto;font-size:14px;padding:6px 10px}
.mkdeal .mkwhy{font-size:13px;color:#24170a;font-style:italic;margin-top:4px}
html:not(.ph) .dft.loc-market{gap:20px}
.loc-market .mkttl{font-size:50px!important;letter-spacing:.04em;margin:0!important}
.dft.loc-market .dsub.mkline{font-size:17px;margin:2px 0 0;max-width:720px}
.dft.loc-market .dsub.mkstat{font-size:16px;letter-spacing:.02em;margin:6px 0 10px}
.mkdeal.leg{background-image:url(art/game/icons/ui_plaque_gold.jpg);box-shadow:0 0 18px #e8b92355,0 8px 20px #000a}
.mkdeal.leg:hover{box-shadow:0 0 24px #e8b92377,0 12px 26px #000c}
.mklegrow{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;flex:none}
.mklegl{font-family:var(--fd);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:#f3e2b0;text-shadow:0 1px 3px #000}
.mklegc{zoom:1.15}
html[data-realm="ody"][data-hero] .dft.loc-market{--locbg:url(art/game/icons/ui_market.jpg)}
html[data-realm="odin"][data-hero] .dft.loc-market{--locbg:url(art/game/icons/odin/ui_market.jpg)}
html[data-realm="wukong"][data-hero] .dft.loc-market{--locbg:url(art/game/icons/wukong/ui_market.jpg)}
html[data-realm="thoth"][data-hero] .dft.loc-market{--locbg:url(art/game/icons/thoth/ui_market.jpg)}
html[data-realm="act3"][data-hero] .dft.loc-market{--locbg:url(art/game/icons/act3/ui_market.jpg)}
.mkw{cursor:pointer;border-radius:10px}
.mkw.on{outline:4px solid #e0b04a;outline-offset:3px;box-shadow:0 0 18px #e0b04a}
html.ph .mkdeals{gap:10px;flex-wrap:nowrap;max-width:none}
html.ph .mkdeal{width:auto;height:58vh;font-size:11px;line-height:1.18;padding:24px 14px 20px}
html.ph .mkdeal .mkk{font-size:13px;padding-bottom:3px;border-bottom-width:1px}
html.ph .mkdeal span{font-size:7.5px;margin-bottom:2px}
html.ph .mkdeal .mkg{margin-top:6px;padding-top:5px}
html.ph .mkdeal .b{font-size:11px;padding:3px 6px}
html.ph .mkdeal .mkwhy{font-size:9.5px}
html.ph .loc-market .mkttl{font-size:26px!important}
html.ph .dft.loc-market .dsub.mkstat{font-size:11px;margin:2px 0 4px}
html.ph .loc-market .hub .b{font-size:12px;padding:4px 10px}
html.ph .loc-market .locttl{margin:0!important}
html.ph .loc-market .mkline{display:none}
html.ph .mklegrow{display:none}
`;document.body.appendChild(st)}catch(e){}
"""
out = out[:out.rindex("</script>")] + _JSMKT + "\n</script>" + out[out.rindex("</script>")+9:]
