# patch_market: the barter market, a map spot (Ben, Dec 2026). There is no gold in the game: the merchant trades in cards and
# action points and hands out side quests. Ben, Dec 26: nothing here costs life or max life.
# - 2 markets per map, dealt with the other stops (patch_bigmap). Visiting is free; a deal costs action points (1 unless it
#   says more) on top of its price. One deal per market, then it closes. Walking away closes it too.
# - Each market shows 3 deals from the realm's mix. Legendaries must be a hard decision, never easy (Ben).
# - Quests: parcel (carry it to the other market, which is marked on the map), hunt (beat a named regular foe), bounty (beat an elite).
# - The cards on offer are hidden until you pay (like the crafting table's draft); the Legendary is shown.
# - Sims can turn markets off with MKTN=0 and read every deal from G.mkLog.

_JSMKT = r"""
/* ===== patch_market: barter market ===== */
LOCN.market=['⚖️','Market'];try{SAFE.push('mkt')}catch(e){}
var MKTN=1,MKT2=0,MKL=.15;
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
 ody:{nm:'Phoenician Trader',line:"A Phoenician ship's master has spread his wares on the beach. He takes no coin, only cards from your deck.",w:{trade:3,supply:3,tradein:2,crate:2},sp:'trojan'},
 odin:{nm:"Mímir's Well",line:"Mímir's head keeps the well of wisdom. Odin paid him an eye for one drink. He asks less than an eye of you, but he asks for good cards.",w:{upg:3,rare:3,deck:3,supply:2},sp:'eye'},
 wukong:{nm:'Night Market',line:'Lanterns sway over a ghost market on the road west. The fox-spirit stallkeepers love to haggle over cards.',w:{trade:3,crate:3,tradein:3},sp:'shell'},
 thoth:{nm:'Bazaar of the Nile',line:"A scribe weighs every trade on the scales of Ma'at: your heart against a feather.",w:{upg:3,deck:3,trade:2},sp:'heart'},
 act3:{nm:'Merchants of Tyre',line:'The traders of Tyre still deal in the shadow of the war in heaven. Pride is the one thing they never sell.',w:{rare:3,trade:2,tradein:2,upg:2},sp:'tyrian'}};
// Ben (Dec 14): similar deals share one slot on the wheel; when that slot comes up, each deal in it is equally likely.
const MKFAM={trade:['swap','two','stall'],rare:['vital','credit'],tradein:['tradeup','bulk'],upg:['smith'],deck:['clean'],supply:['sell','hands','restore'],crate:['crate'],quest:['parcel','hunt']};
const MKBIG={foreign:['foreign'],transmute:['transmute'],mastery:['mastery'],chart:['path','clear']};
const MKLEG=['legend','bounty','double'];
const MKALL=[].concat(...Object.values(MKFAM),...Object.values(MKBIG),MKLEG);
const MKSPN={trojan:'ody',eye:'odin',shell:'wukong',heart:'thoth',tyrian:'act3'};
var MKSP=.35,MKFORCE='',MKBG=.5;
const MKW={swap:{C:5,U:4,R:.7,L:0},two:{C:0,U:3,R:3,L:0},vital:{C:0,U:0,R:1,L:0},stall:{C:3,U:3,R:2,L:0}};
function mkInfo(){return MKR[mkRlm()]||MKR.ody}
/* Ben, Dec 26: nothing in the market costs life or max life; health is the Occultist's price */
function mkMake(k){return {
 swap:{give:1,rw:'pick',W:'swap'},two:{give:2,rw:'pick',W:'two'},vital:{give:1,gf:'good',ap:2,rw:'pick',W:'vital'},
 sell:{give:1,rw:'heal',amt:8},hands:{give:2,rw:'ap',amt:2},clean:{rw:'rem',n:2},crate:{give:1,rw:'crate'},
 smith:{give:1,rw:'upg',n:2,diff:1},tradeup:{give:1,gf:'R',rw:'pick',W:'vital'},bulk:{give:3,gf:'C',rw:'pick',W:'vital'},credit:{debt:2,rw:'pick',W:'vital'},
 restore:{ap:2,rw:'restore',amt:3},stall:{give:1,ap:2,rw:'pick',W:'stall',n:5},
 parcel:{rw:'parcel'},hunt:{rw:'hunt'},
 foreign:{give:2,rw:'foreign'},transmute:{ap:2,rw:'transmute',n:3},mastery:{ap:3,rw:'mastery'},path:{ap:2,rw:'path'},clear:{give:1,rw:'clear'},
 bounty:{risk:1,rw:'bounty'},double:{give:1,gf:'R',rw:'double'},
 trojan:{rw:'trojan'},eye:{give:2,gf:'good',rw:'pick',W:'vital',n:5,up:1},shell:{give:1,rw:'shell'},heart:{give:1,rw:'upg',n:2,same:1},tyrian:{give:1,ap:2,rw:'upg',n:2,same:1},
 legend:{give:3,ap:2,gf:'good',rw:'legend'}}[k]}
function mkD(k){const d=mkMake(k);d.k=k;return d}
const mkAny=a=>a[Math.random()*a.length|0];
function mkSpin(w){const tot=Object.values(w).reduce((a,b)=>a+b,0);let r=Math.random()*tot;for(const k in w){r-=w[k];if(r<0)return k}return Object.keys(w).slice(-1)[0]}
function mkLegOf(){const L=POOL.filter(x=>RAR[x]=='L');return mkAny(L)}
function mkDeals(nd){if(nd.deals)return nd.deals;const R=mkInfo(),w={};for(const f in MKFAM)w[f]=R.w[f]||(f=='quest'?3:1);const ks=[];
 // slots 1 and 2: everyday deals from two different families; slot 3: a big deal half the time
 for(let i=0;i<3;i++){if(i==2&&Math.random()<MKBG){ks.push(mkAny(MKBIG[mkSpin({foreign:1,transmute:1,mastery:1,chart:1})]));break}const f=mkSpin(w);delete w[f];ks.push(mkAny(MKFAM[f]))}
 const D2=ks.map(mkD);
 if(R.sp&&Math.random()<MKSP)D2[1]=mkD(R.sp);
 if(Math.random()<MKL)D2[2]=mkD(mkAny(MKLEG));
 if(MKFORCE&&!D2.some(d=>d.k==MKFORCE))D2[0]=mkD(MKFORCE);
 D2.forEach(d=>{if(d.k=='legend')d.leg=mkLegOf();if(d.k=='hunt'){const a=mkHuntable();d.tg=a.length?mkAny(a).o:-1}});
 return nd.deals=D2}
const MKT={parcel:'Deliver a parcel',hunt:'The hunt',swap:'Swap',two:'Two for one',blood:'Blood for craft',vital:'Quality for power',sell:'Sell for supplies',hands:'Hired hands',mirror:'Blood mirror',clean:'Clean slate',crate:'Sealed crate',smith:'Master smith',tradeup:'Trade up',bulk:'Bulk lot',credit:'On credit',restore:'Restore strength',stall:'Pick of the stall',trojan:'The Trojan gift',foreign:'Foreign wares',transmute:'Transmutation',mastery:'Mastery',path:'Hidden path',clear:'Bribed guards',bounty:"The merchant's bounty",double:'Double or nothing',eye:'An eye for wisdom',shell:"The fox's shell game",heart:'Weighing of the heart',tyrian:'Tyrian purple',legend:'Legendary price'};
function mkHuntable(){try{return G.web.nodes.filter(n=>n.t=='fight'&&!n.el&&!n.cleared)}catch(e){return []}}
function mkTg(d){try{return d.tg>=0?fo(d.tg).n:'a foe'}catch(e){return 'a foe'}}
const mkOther=()=>G.web.nodes.find(n=>n.t=='market'&&n.id!=G.pos);
function mkGood(r){return ['U','R','L'].includes(RAR[r.id])}
function mkOkGive(d,r){return d.gf=='good'?mkGood(r):d.gf=='R'?RAR[r.id]=='R':d.gf=='C'?RAR[r.id]=='C':true}
function mkUpgable(r){try{return RAR[r.id]!='L'&&upgOpts(r).length>0}catch(e){return false}}
function mkGain(d){return ['pick','crate','shell','legend'].includes(d.rw)?1:0}
function mkWhy(d){const p=G.p,ap=d.ap||1;if(G.act<ap)return 'You need '+ap+' action point'+(ap>1?'s':'')+'.';
 if(d.life&&p.life<=d.life)return 'You need more than '+d.life+' life.';
 if(d.heart&&p.life*2<p.max&&p.life<=d.heart)return 'You need more than '+d.heart+' life.';
 if(d.maxl&&p.max-d.maxl<10)return 'Your max life is too low.';
 if(d.debt&&G.mkDebt>0)return 'You still owe a merchant.';
 if(d.give){const ok=p.recs.filter(r=>mkOkGive(d,r)).length;if(ok<d.give)return d.gf=='good'?'You need '+d.give+' Uncommon or better cards.':d.gf=='R'?'You need a Rare card to trade.':d.gf=='C'?'You need '+d.give+' Common cards.':'Not enough cards.'}
 if(p.recs.length-(d.give||0)+mkGain(d)<6)return 'Your library is too small.';
 if(d.rw=='rem'&&p.recs.length<7)return 'Your library is too small.';
 if(d.rw=='upg'&&p.recs.filter(mkUpgable).length<((d.diff?d.n:1)+(d.give||0)))return 'No card here can be upgraded.';
 if(d.rw=='dup'&&!p.recs.some(r=>['C','U'].includes(RAR[r.id])))return 'You have no Common or Uncommon card.';
 if(d.rw=='trojan'&&!p.recs.some(r=>RAR[r.id]=='C'))return 'You have no Common card.';
 if(d.rw=='transmute'&&!p.recs.some(r=>RAR[r.id]=='C'))return 'You have no Common card.';
 if(d.rw=='mastery'&&!mkMastIds().length)return 'You need 2 copies of a card that can be upgraded.';
 if(d.rw=='path'&&!mkPathTo())return 'No elite fight is left to reach.';
 if(d.rw=='clear'&&!mkClearable().length)return G.fi>=FLOORS-1?'You must win your last fight yourself.':'No regular fight is left.';
 if(d.rw=='parcel'&&G.mkParcel)return 'You already carry a parcel.';
 if(d.rw=='parcel'&&!mkOther())return 'There is no other market on this map.';
 if(d.rw=='hunt'&&G.mkHunt)return 'You are already on a hunt.';
 if(d.rw=='hunt'&&!mkHuntable().some(n=>n.o==d.tg))return 'That foe is already beaten.';
 if(d.rw=='bounty'&&G.mkBounty)return 'You already hold a bounty.';
 if(d.rw=='bounty'&&!G.web.nodes.some(n=>n.t=='fight'&&n.el&&!n.cleared))return 'No elite fight is left on this map.';
 if(d.rw=='double'&&G.mkStake)return 'You already have a stake riding.';
 return ''}
function mkPriceA(d){const a=[];if(d.life)a.push(d.life+' life');if(d.heart)a.push('Nothing if your life is at least half your max; otherwise '+d.heart+' life');if(d.maxl)a.push(d.maxl+' max life, for good');
 if(d.give)a.push(d.give+(d.gf=='good'?' Uncommon-or-better':d.gf=='R'?' Rare':d.gf=='C'?' Common':'')+' card'+(d.give>1?'s':'')+' from your deck');
 if(d.rw=='trojan')a.push('A random Common card from your deck');if(d.risk)a.push('If you fail: a random Uncommon-or-better card from your deck');if(d.debt)a.push('Later: your next '+d.debt+' victories give no action points');
 a.push((d.ap||1)+' action point'+((d.ap||1)>1?'s':''));return a}
function mkPriceL(d){return mkPriceA(d).map(x=>'<div>'+x+'</div>').join('')}
function mkPrice(d){const s=mkPriceA(d).join(', ');return s[0].toUpperCase()+s.slice(1)}
function mkGetS(d){return {parcel:'Carry a parcel to the other market (marked on your map) before this act ends: choose 1 of 3 Rare cards',hunt:'Beat <b>'+mkTg(d)+'</b> before this act ends: choose 1 of 3 Uncommon or Rare cards',swap:'Choose 1 of 3 cards (mostly Common and Uncommon)',two:'Choose 1 of 3 Uncommon or Rare cards',blood:'Upgrade any card except a Legendary',vital:'Choose 1 of 3 Rare cards',
 sell:'Heal '+d.amt+' life',hands:d.amt+' action points',mirror:'Copy a Common or Uncommon card',clean:'Remove up to '+d.n+' cards from your deck',crate:'1 random card, unseen until opened: 1 in 4 is a Rare',
 smith:'Upgrade 2 different cards',tradeup:'Choose 1 of 3 Rare cards',bulk:'Choose 1 of 3 Rare cards',credit:'Choose 1 of 3 Rare cards now',restore:'+'+d.amt+' max life (and '+d.amt+' life)',
 stall:'Choose 1 of 5 cards of any rarity except Legendary',trojan:'A random Rare card',eye:'Choose 1 of 5 Rare cards; it arrives upgraded',shell:'Pick 1 of 3 face-down cards: one Rare, two Commons',
 heart:'Upgrade 1 card twice',tyrian:'Upgrade 1 card twice',
 foreign:"Choose 1 of 3 Uncommon or Rare cards from another hero's set",transmute:'Choose up to 3 Common cards: each becomes a random Uncommon of the same kind (army member or spell)',mastery:'Every copy of one card gets the upgrade you pick',
 path:'A new path from this market to an elite fight',clear:'Choose a regular fight: it counts as won, without a battle (no reward, no action points)',
 bounty:'Beat an elite before this act ends: choose 1 of 2 Legendaries',double:'Win your next fight losing 5 life or less: choose 1 of 2 Legendaries. Lose more: your Rare is gone',legend:'The Legendary <b>'+(d.leg?D[d.leg][0]:'')+'</b>'}[d.k]}
function mkGet(d){return mkGetS(d).replace(/<\/?b>/g,'')}
function mkPoolR(cls){return POOL.filter(x=>!STAPLES.includes(x)&&RAR[x]==cls)}
function mkOffers(W,n){n=n||3;const rest=POOL.filter(x=>!STAPLES.includes(x)&&W[RAR[x]]>0),off=[];
 while(off.length<n&&rest.length){const tot=rest.reduce((s,x)=>s+W[RAR[x]],0);let r=Math.random()*tot,j=rest.length-1;for(let i=0;i<rest.length;i++){r-=W[RAR[rest[i]]];if(r<0){j=i;break}}off.push(rest.splice(j,1)[0])}return off}
function mkRandOf(cls){const a=mkPoolR(cls);return a[Math.random()*a.length|0]}
function mkNode(){return G.web.nodes[G.pos]}
function mkForeign(){const me=(G&&G.ch)||CH,ids=[];for(const h of ['ody','odin','wukong','thoth'])if(h!=me&&CHARS[h])CHARS[h].pool.forEach(x=>{if(['U','R'].includes(RAR[x])&&!ids.includes(x))ids.push(x)});return ids}
function mkMastIds(){const c={};G.p.recs.forEach(r=>{if(mkUpgable(r))c[r.id]=(c[r.id]||0)+1});return Object.keys(c).filter(k=>c[k]>=2)}
function mkPathTo(){const me=mkNode(),N=G.web.nodes;return N.filter(n=>n.t=='fight'&&n.el&&!n.cleared&&!me.adj.includes(n.id)).sort((a,b)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(b.x-me.x,b.y-me.y))[0]}
function mkClearable(){if(G.fi>=FLOORS-1)return [];const seen={};return G.web.nodes.filter(n=>{if(n.t!='fight'||n.el||n.cleared||seen[n.o]||G.mkHunt&&G.mkHunt.o==n.o)return false;seen[n.o]=1;return true})}
function mkLeg2(){const L=POOL.filter(x=>RAR[x]=='L');return sh(L.slice()).slice(0,2)}
const nrMk=id=>({id,a:0,d:0,c:0,s:0,k:0,fl:0});
function mkPay(d){const p=G.p;G.act-=(d.ap||1);if(d.life)p.life-=d.life;if(d.heart&&p.life*2<p.max)p.life-=d.heart;if(d.maxl){p.max-=d.maxl;if(p.life>p.max)p.life=p.max}if(d.debt)G.mkDebt=(G.mkDebt||0)+d.debt;
 if(G.mk&&G.mk.gave&&G.mk.gave.length){const gv=G.mk.gave.slice().sort((a,b)=>b-a);G.mk.lost=gv.map(i=>p.recs[i].id);gv.forEach(i=>p.recs.splice(i,1))}
 const nd=mkNode();nd.used=nd.used||{};nd.used.t=1;(G.mkLog=G.mkLog||[]).push({k:d.k,act:G.a3?3:G.a2?2:1,leg:d.leg||0,lost:(G.mk&&G.mk.lost)||[]})}
function mkDone(msg){const pd=G.mk&&G.mk.pend,bk=pd&&G.mk.back;G.mk=0;G.phase=pd&&!bk?'map':'loc';G.lib=0;G.hubMsg=msg||'The trade is done.';if(pd)G.msg=G.hubMsg;render()}
function mkReward(d){const p=G.p,M=G.mk;
 if(d.rw=='pick'){M.off=mkOffers(MKW[d.W],d.n);M.step='pick';return render()}
 if(d.rw=='heal'){const b=p.life,cap=p.max;p.life=Math.min(cap,p.life+d.amt);return mkDone('You heal '+(p.life-b)+' life.')}
 if(d.rw=='ap'){G.act+=d.amt;return mkDone('You gain '+d.amt+' action points.')}
 if(d.rw=='restore'){p.max+=d.amt;p.life+=d.amt;return mkDone('Your max life rises by '+d.amt+'.')}
 if(d.rw=='legend'){p.recs.push(nrMk(d.leg));return mkDone('The trade is done: '+D[d.leg][0]+' joins your deck.')}
 if(d.rw=='crate'){const r=Math.random(),cls=r<.25?'R':r<.6?'U':'C',id=mkRandOf(cls);p.recs.push(nrMk(id));M.show=[id];M.msg='The crate holds '+D[id][0]+'.';M.step='show';return render()}
 if(d.rw=='trojan'){const cs=p.recs.map((r,i)=>i).filter(i=>RAR[p.recs[i].id]=='C'),i=cs[Math.random()*cs.length|0],lost=p.recs[i].id;p.recs.splice(i,1);const id=mkRandOf('R');p.recs.push(nrMk(id));M.show=[id];M.msg='The trader took '+D[lost][0]+' and left you '+D[id][0]+'.';M.step='show';return render()}
 if(d.rw=='shell'){M.off=sh([mkRandOf('R'),mkRandOf('C'),mkRandOf('C')]);M.step='shell';return render()}
 if(d.rw=='upg'){M.left=d.n;M.done=[];M.step='upg';return render()}
 if(d.rw=='dup'){M.step='dup';return render()}
 if(d.rw=='rem'){M.sel=[];M.step='rem';return render()}
 if(d.rw=='foreign'){const a=sh(mkForeign().slice());M.off=a.slice(0,3);M.step='pick';return render()}
 if(d.rw=='transmute'){M.sel=[];M.step='tm';return render()}
 if(d.rw=='mastery'){M.step='mast';M.rm=-1;return render()}
 if(d.rw=='path'){const e=mkPathTo(),me=mkNode();me.adj.push(e.id);e.adj.push(me.id);G.web.edges.push([me.id,e.id]);return mkDone('A hidden path now leads from here to '+fo(e.o).n+', an elite fight.')}
 if(d.rw=='clear'){M.step='clear';return render()}
 if(d.rw=='parcel'){const o=mkOther();G.mkParcel={to:o.id};G.web.mark=o.id;return mkDone('The parcel is yours to carry. The other market is marked on your map.')}
 if(d.rw=='hunt'){G.mkHunt={o:d.tg};return mkDone('The hunt is on: beat '+mkTg(d)+' before this act ends.')}
 if(d.rw=='bounty'){G.mkBounty={act:G.a3?3:G.a2?2:1,risk:d.risk};return mkDone('The bounty is set. Beat an elite before this act ends.')}
 if(d.rw=='double'){G.mkStake={id:G.mk.lost[0],l0:null};return mkDone('Your '+D[G.mk.lost[0]][0]+' is staked on your next fight.')}}
function mkStart(i){const nd=mkNode(),d=mkDeals(nd)[i];if(!d||(nd.used&&nd.used.t)||mkWhy(d))return render();
 G.mk={i,step:'give',gave:[],rm:-1,uo:0,off:[]};G.phase='mkt';G.lib=0;G.hubMsg='';
 if(d.give)return render();mkPay(d);return mkReward(d)}
function mkUpgOpen(i){const M=G.mk,r=G.p.recs[i];const o=sh(upgOpts(r)).slice(0,2);if(!o.length)return 0;M.rm=i;M.uo=o;return 1}
function mkBt(b){const nd=mkNode(),M=G.mk,d=M&&(M.dd||mkDeals(nd)[M.i]),p=G.p;if(!M||!d)return;
 if(b=='mkb'){if(M.step=='give'){G.mk=0;G.phase='loc';return render()}if(M.step=='upg'&&M.rm>=0&&!(d.same&&M.done.length)){M.rm=-1;M.uo=0;return render()}return}
 if(b.startsWith('mkg')&&M.step=='give'){const i=+b.slice(3),r=p.recs[i];if(!r)return;const j=M.gave.indexOf(i);if(j>=0)M.gave.splice(j,1);else{if(!mkOkGive(d,r))return;if(M.gave.length>=d.give)M.gave.shift();M.gave.push(i)}return render()}
 if(b=='mkc'&&M.step=='give'){if(M.gave.length!=d.give)return;mkPay(d);return mkReward(d)}
 if(b.startsWith('mkp')&&M.step=='pick'){const id=M.off[+b.slice(3)];if(!id)return;const r=nrMk(id);p.recs.push(r);let up='';if(d.up&&mkUpgable(r)){const o=sh(upgOpts(r))[0];KO[o][1](r);r.k++;up=', upgraded'}return mkDone('The trade is done: '+D[id][0]+' joins your deck'+up+'.')}
 if(b.startsWith('mkr')&&M.step=='upg'){const i=+b.slice(3),r=p.recs[i];if(!r||!mkUpgable(r))return;if(d.diff&&M.done.includes(i))return;if(d.same&&M.done.length&&i!=M.done[0])return;if(!mkUpgOpen(i)){G.hubMsg='That card has no available upgrade.';return render()}G.hubMsg='';return render()}
 if(b.startsWith('mku')&&M.step=='upg'&&M.rm>=0){const o=M.uo[+b.slice(3)];if(o==null)return;const i=M.rm,r=p.recs[i],nm=D[r.id][0];KO[o][1](r);r.k++;M.left--;M.done.push(i);M.rm=-1;M.uo=0;
  if(M.left>0){if(d.same){if(mkUpgOpen(i))return render();return mkDone(nm+' is upgraded (it had no second upgrade).')}
   if(p.recs.some((x,j)=>mkUpgable(x)&&!M.done.includes(j)))return render()}
  return mkDone(d.n>1&&!d.same?'The trade is done: 2 cards are upgraded.':'The trade is done: '+nm+' is upgraded'+(d.same?' twice':'')+'.')}
 if(b.startsWith('mkx')&&M.step=='dup'){const r=p.recs[+b.slice(3)];if(!r||!['C','U'].includes(RAR[r.id]))return;p.recs.push({...r});return mkDone('The trade is done: you now have another '+D[r.id][0]+'.')}
 if(b.startsWith('mkx')&&M.step=='rem'){const i=+b.slice(3);if(!p.recs[i]||evBound(p.recs[i]))return;const j=M.sel.indexOf(i),mx=Math.min(d.n,p.recs.length-6);if(j>=0)M.sel.splice(j,1);else{if(M.sel.length>=mx)M.sel.shift();M.sel.push(i)}return render()}
 if(b.startsWith('mkx')&&M.step=='tm'){const i=+b.slice(3),r=p.recs[i];if(!r||RAR[r.id]!='C')return;const j=M.sel.indexOf(i);if(j>=0)M.sel.splice(j,1);else{if(M.sel.length>=d.n)M.sel.shift();M.sel.push(i)}return render()}
 if(b=='mkc'&&M.step=='tm'){if(!M.sel.length)return;const out=[];M.sel.forEach(i=>{const arm=isC(mk(p.recs[i].id)),a=mkPoolR('U').filter(x=>isC(mk(x))==arm),id=a.length?a[Math.random()*a.length|0]:mkRandOf('U');out.push(id);p.recs[i]=nrMk(id)});M.show=out;M.msg=out.length+' Common card'+(out.length>1?'s':'')+' became '+out.map(x=>D[x][0]).join(', ')+'.';M.step='show';return render()}
 if(b=='mkc'&&M.step=='rem'){if(!M.sel.length)return;const nm=M.sel.map(i=>D[p.recs[i].id][0]);M.sel.slice().sort((a,b)=>b-a).forEach(i=>p.recs.splice(i,1));return mkDone('Removed: '+nm.join(', ')+'.')}
 if(b.startsWith('mks')&&M.step=='shell'){const j=+b.slice(3),id=M.off[j];if(!id)return;p.recs.push(nrMk(id));M.show=[id];M.pickd=j;M.msg=RAR[id]=='R'?'You found the Rare: '+D[id][0]+'.':'The fox grins. You get '+D[id][0]+'.';M.step='show';return render()}
 if(b=='mkok'&&M.step=='show')return mkDone(M.msg)
 if(b.startsWith('mkr')&&M.step=='mast'){const i=+b.slice(3),r=p.recs[i];if(!r||!mkMastIds().includes(r.id))return;if(!mkUpgOpen(i))return;return render()}
 if(b.startsWith('mku')&&M.step=='mast'&&M.rm>=0){const o=M.uo[+b.slice(3)];if(o==null)return;const id=p.recs[M.rm].id;let n=0;p.recs.forEach(r=>{if(r.id==id&&RAR[r.id]!='L'){try{KO[o][1](r);r.k++;n++}catch(e){}}});return mkDone('Mastery: '+n+' copies of '+D[id][0]+' are upgraded.')}
 if(b=='mkb'&&M.step=='mast'&&M.rm>=0){M.rm=-1;M.uo=0;return render()}
 if(b.startsWith('mkx')&&M.step=='clear'){const n=G.web.nodes[+b.slice(3)];if(!n||!mkClearable().includes(n))return;n.cleared=1;G.web.nodes.forEach(x=>{if(x.t=='fight'&&x.o==n.o&&!x.cleared){x.cleared=1;x.neutral=1}});G.fi++;return mkDone('The guards look away: '+fo(n.o).n+' counts as beaten.')}}
// Legendary wagers settle after a fight (called from the victory code) and at the end of an act.
function mkWin(){const p=G.p;
 if(G.mkStake&&G.mkStake.l0!=null){const lost=G.mkStake.l0-p.life,id=G.mkStake.id;G.mkStake=0;(G.mkPend=G.mkPend||[]).push(lost<=5?{off:mkLeg2(),msg:'You won the wager (you lost '+Math.max(0,lost)+' life). Choose your Legendary.'}:{note:'You lost '+lost+' life in that fight. The merchant keeps your '+D[id][0]+'.'})}
 {const nd=mkNode();if(G.mkHunt&&!G.elt&&nd&&nd.o==G.mkHunt.o){G.mkHunt=0;(G.mkPend=G.mkPend||[]).push({off:mkOffers(MKW.two),ttl:'The hunt is over',msg:'The merchant keeps their word. Choose your reward.'})}}
 if(G.elt&&G.mkBounty){G.mkBounty=0;(G.mkPend=G.mkPend||[]).push({off:mkLeg2(),msg:'The bounty is yours. Choose your Legendary.'})}}
function mkActEnd(){let m='';G.mkParcel=0;G.mkHunt=0;if(G.mkBounty){G.mkBounty=0;const a=G.p.recs.map((r,i)=>i).filter(i=>mkGood(G.p.recs[i]));if(a.length&&G.p.recs.length>6){const i=mkAny(a),id=G.p.recs[i].id;G.p.recs.splice(i,1);m='You failed the merchant\'s bounty: '+D[id][0]+' is gone. '}else m='You failed the merchant\'s bounty, but you had nothing worth taking. '}return m}
{const f0=fight;fight=function(){if(G&&G.mkStake&&G.mkStake.l0==null)G.mkStake.l0=G.p.life;return f0.apply(this,arguments)}}
{const f0=startAct2;startAct2=function(){const m=mkActEnd();const r=f0.apply(this,arguments);if(m){G.hubMsg=m+(G.hubMsg||'');G.msg=G.hubMsg}return r}}
{const f0=startAct3;startAct3=function(){const m=mkActEnd();const r=f0.apply(this,arguments);if(m){G.hubMsg=m+(G.hubMsg||'');G.msg=G.hubMsg}return r}}
/* the parcel arrives: the reward opens at once, then the market itself */
{const _g=goNode;goNode=function(){const r=_g.apply(this,arguments);try{if(G&&G.mkParcel&&G.pos==G.mkParcel.to&&(G.phase=='map'||G.phase=='loc')){G.mkParcel=0;G.web.mark=null;(G.mkPend=G.mkPend||[]).push({off:mkOffers(MKW.vital),ttl:'The parcel is delivered',msg:'Choose your reward.',back:G.phase=='loc'?1:0});G.phase='map';render()}}catch(e){}return r}}
function mkPendOpen(){const q=G.mkPend.shift();if(!G.mkPend.length)G.mkPend=0;
 if(typeof botMarket=='function'){if(q.off){const id=q.off.sort((a,b)=>botMkVal(b)-botMkVal(a))[0];G.p.recs.push(nrMk(id))}return}
 G.mk=q.off?{pend:1,back:q.back||0,ttl:q.ttl||'',step:'pick',off:q.off,msg:q.msg,dd:{k:'pend',rw:'pick'},gave:[],rm:-1}:{pend:1,step:'show',show:[],msg:q.note,dd:{k:'pend',rw:'note'}};G.hubMsg='';G.phase='mkt'}
function renderMktLoc(){const p=G.p,n=G.act,nd=mkNode(),u=nd.used||(nd.used={}),R=mkInfo(),ds=mkDeals(nd);
 const deal=(d,i)=>{const why=u.t?'':mkWhy(d);return `<div class="mkdeal${d.k=='legend'?' leg':''}${MKSPN[d.k]?' sp':''}"><div class="mkk">${MKT[d.k]}</div>${MKSPN[d.k]?`<div class="mkonly">Only at ${(MKR[MKSPN[d.k]]||R).nm}</div>`:''}<div class="mkp"><span>You pay</span>${mkPriceL(d)}</div><div class="mkg"><span>You get</span>${mkGetS(d)}</div><button class="b" data-b="mkd${i}"${u.t||why?' disabled':''}>${u.t?'Market closed':'Trade'}</button>${why?`<div class="mkwhy">${why}</div>`:''}</div>`};
 const lg=ds.find(d=>d.k=='legend');
 document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market"><div class="ovt locttl mkttl">${R.nm}</div><div class="dsub mkline">${R.line}</div><div class="dsub mkstat">${n} action point${n==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards${G.mkDebt>0?' · owed: '+G.mkDebt+' victor'+(G.mkDebt>1?'ies':'y'):''}</div><div class="mkdeals">${ds.map(deal).join('')}${lg?`<div class="mklegrow"><div class="mklegl">On offer</div><div class="mklegc">${card(mk(lg.leg),'v:0')}</div></div>`:''}</div><div class="hub"><button class="b" data-b="hdone" style="background:#555;color:#efe6cf;box-shadow:none">${u.t?'Leave':'Walk away'} (this market closes)</button></div><div class="dsub">${G.hubMsg||(n<1&&!u.t?'You have no action points. Defeat enemies to earn more.':'Pick one deal, or walk away.')}</div></div>`}
function renderMkt(){const p=G.p,M=G.mk,nd=mkNode(),d=M.dd||mkDeals(nd)[M.i];let h='',ttl='',btn='',sub='';
 const L=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)),dim=' style="opacity:.35"';
 const bk=`<div class="mkfd" style="background-image:url(art/game/back/back_${typeof CH!='undefined'&&['ody','odin','wukong','thoth'].includes(CH)?CH:'ody'}.jpg)"></div>`;
 if(M.step=='give'){ttl=`Give up ${d.give}${d.gf=='good'?' Uncommon-or-better':d.gf=='R'?' Rare':d.gf=='C'?' Common':''} card${d.give>1?'s':''}`;h=L.map(x=>`<div class="rmw mkw${M.gave.includes(x.i)?' on':''}" data-b="mkg${x.i}"${mkOkGive(d,x.r)?'':dim}>${card(x.c,'v:'+x.i)}</div>`).join('');
  btn=`<button class="b" data-b="mkc"${M.gave.length==d.give?'':' disabled'}>Confirm trade (${M.gave.length}/${d.give})</button><button class="b" data-b="mkb">Back</button>`;sub=mkPrice(d)+'.'}
 else if(M.step=='pick'){ttl=M.pend?(M.ttl||'A Legendary, as promised'):'Choose one card';sub=M.pend?(M.msg||''):'The trade is paid. Take one card'+(d.up?'; it arrives upgraded':'')+'.';h=M.off.map((id,j)=>`<div class="rmw mkw" data-b="mkp${j}">${card(mk(id),'v:'+j)}</div>`).join('')}
 else if(M.step=='upg'){const X=M.rm>=0?L.find(x=>x.i==M.rm):0;const of=d.n>1?` (${d.n-M.left+1} of ${d.n})`:'';
  if(X){ttl='Upgrade '+D[X.r.id][0]+of;h=`<div class="big">${card(X.c,'v:0')}</div>`;btn=M.uo.map((o,j)=>`<button class="b" data-b="mku${j}">${koLabel(o,X.c)}</button>`).join('')+(d.same&&M.done.length?'':'<button class="b" data-b="mkb">Back</button>')}
  else{ttl=(d.diff&&M.done.length?'Upgrade a different card':'Upgrade one card')+of;sub='The trade is paid. Choose the card to upgrade.';h=L.map(x=>`<div class="rmw mkw" data-b="mkr${x.i}"${!mkUpgable(x.r)||(d.diff&&M.done.includes(x.i))?dim:''}>${card(x.c,'v:'+x.i)}</div>`).join('')}}
 else if(M.step=='dup'){ttl='Choose a card to copy';sub='The trade is paid. Common and Uncommon cards only.';h=L.map(x=>`<div class="rmw mkw" data-b="mkx${x.i}"${['C','U'].includes(RAR[x.r.id])?'':dim}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 else if(M.step=='rem'){const mx=Math.min(d.n,p.recs.length-6);ttl=`Remove up to ${mx} card${mx>1?'s':''}`;sub='The trade is paid. Choose the cards to throw out.';h=L.map(x=>`<div class="rmw mkw${M.sel.includes(x.i)?' on':''}" data-b="mkx${x.i}">${card(x.c,'v:'+x.i)}</div>`).join('');btn=`<button class="b" data-b="mkc"${M.sel.length?'':' disabled'}>Remove (${M.sel.length})</button>`}
 else if(M.step=='shell'){ttl='Pick a card';sub='One of these is a Rare. The other two are Commons.';h=M.off.map((id,j)=>`<div class="rmw mkw" data-b="mks${j}">${bk}</div>`).join('')}
 else if(M.step=='mast'){const X=M.rm>=0?L.find(x=>x.i==M.rm):0,ids=mkMastIds();if(X){const n=p.recs.filter(r=>r.id==X.r.id).length;ttl='Master '+D[X.r.id][0]+' ('+n+' copies)';h=`<div class="big">${card(X.c,'v:0')}</div>`;btn=M.uo.map((o,j)=>`<button class="b" data-b="mku${j}">${koLabel(o,X.c)}</button>`).join('')+'<button class="b" data-b="mkb">Back</button>'}
  else{ttl='Choose a card to master';sub='The trade is paid. Every copy of the card you choose gets the same upgrade.';const one={};h=L.filter(x=>{if(one[x.r.id])return false;one[x.r.id]=1;return true}).map(x=>`<div class="rmw mkw" data-b="mkr${x.i}"${ids.includes(x.r.id)?'':dim}>${card(x.c,'v:'+x.i)}</div>`).join('')}}
 else if(M.step=='tm'){ttl='Transmute up to '+d.n+' Common cards';sub='The trade is paid. Each card you choose becomes a random Uncommon of the same kind.';h=L.map(x=>`<div class="rmw mkw${M.sel.includes(x.i)?' on':''}" data-b="mkx${x.i}"${RAR[x.r.id]=='C'?'':dim}>${card(x.c,'v:'+x.i)}</div>`).join('');btn=`<button class="b" data-b="mkc"${M.sel.length?'':' disabled'}>Transmute (${M.sel.length})</button>`}
 else if(M.step=='clear'){ttl='Which guards do you bribe?';sub='The trade is paid. The fight you choose counts as won, but gives no reward and no action points.';h=mkClearable().map(n=>`<button class="b mkclr" data-b="mkx${n.id}">${fo(n.o).n}</button>`).join('')}
 else if(M.step=='show'){ttl=d.rw=='note'?'The wager is settled':d.rw=='crate'?'The crate is open':d.rw=='shell'?'The cards are turned over':d.rw=='transmute'?'Transmutation':'The trader\'s gift';sub=M.msg;
  h=d.rw=='shell'?M.off.map((id,j)=>`<div class="rmw mkw${j==M.pickd?' on':''}"${j==M.pickd?'':dim}>${card(mk(id),'v:'+j)}</div>`).join(''):M.show.map((id,j)=>M.show.length>1?`<div class="rmw mkw">${card(mk(id),'v:'+j)}</div>`:`<div class="big">${card(mk(id),'v:'+j)}</div>`).join('');btn='<button class="b" data-b="mkok">Continue</button>'}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub} ${btn}<br>${G.hubMsg||''}</div></div></div>`}
{const _r=renderLoc;renderLoc=function(){try{if(G&&G.web&&mkNode().t=='market')return renderMktLoc()}catch(e){}return _r.apply(this,arguments)}}
{const _r=render0;render0=function(){try{if(G&&G.phase=='map'&&G.mkPend&&G.mkPend.length)mkPendOpen()}catch(e){}if(G&&G.phase=='mkt'&&G.mk)return renderMkt();return _r.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(typeof b=='string'&&G&&G.web){if(b.startsWith('mkd')&&G.phase=='loc')return mkStart(+b.slice(3));if(/^mk(b|g|c|p|r|u|x|s|ok)/.test(b)&&G.phase=='mkt')return mkBt(b)}return _b.apply(this,arguments)}}
{const _t=nodeTip;nodeTip=function(n){if(n&&n.t=='market'){const R=mkInfo();return `<b>${R.nm}</b><br>A barter market. Spend action points and cards for one of 3 deals: new cards, upgrades, supplies, and now and then a quest.${n.done?'<br><i>This market has closed.</i>':''}`}return _t.apply(this,arguments)}}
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
.mkclr{margin:6px;min-width:220px}
.mkdeal .mkonly{font-style:italic;font-size:13px;color:#4a300f;margin-top:-4px}
.mkfd{width:180px;aspect-ratio:5/7;border-radius:10px;background:center/cover no-repeat;box-shadow:0 6px 16px #000a;border:3px solid #5e4520}
.mkw .mkfd:hover{transform:translateY(-4px)}
html.ph .mkdeal .mkonly{font-size:9px;margin-top:-2px}
html.ph .mkfd{width:110px}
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
_vk="G.fi++;G.act+=2+(G.elt?1:0);"
assert out.count(_vk)==1
out = out.replace(_vk,"G.fi++;try{mkWin()}catch(e){}if(G.mkDebt>0)G.mkDebt--;else G.act+=2+(G.elt?1:0);")
out = out[:out.rindex("</script>")] + _JSMKT + "\n</script>" + out[out.rindex("</script>")+9:]
