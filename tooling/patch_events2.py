# patch_events2 (Ben, 2026-12-28): the Fates (change who goes first), the Armory (an item bound to one army member), the Traveling merchant (one-use cards; was the Godsend until Dec 30, still `godsend` in the code) and the
# small chest (a little extra stop halfway along a long road, never counted among the map's places).
# TO BALANCE: change the item and gift rows (D), AMU, FX, evOpts, CHSTN and CHSTW below. Odin's and Wukong's items and gifts (EVOWN) only have their own names and
# pictures and read everything else from Odysseus's row, so one change does all three heroes. Runs after patch_events and patch_monster; needs patch_firstturn.
# Screens: fates-armory-godsend-chest-screens.md. Test: ut93_events2.js.
def _e2(a,b):
    global out
    assert out.count(a)==1,('patch_events2',out.count(a),a[:80]);out=out.replace(a,b)
_e2("const bury=(s,c)=>{if(boneBack(s,c))return;","const bury=(s,c)=>{if(c.burn)return;if(boneBack(s,c))return;")
_e2("{if(a.ren){s.bf.splice(s.bf.indexOf(a),1);log(D[a.id][0]+' is lost with its wearer.');continue}","{if(a.ren||a.bd){s.bf.splice(s.bf.indexOf(a),1);log(D[a.id][0]+(a.bd?' leaves with its wearer.':' is lost with its wearer.'));continue}")
_e2("function thWear(a,t,s,free){if(!a||!t||!s)return 'Cancelled.';","function thWear(a,t,s,free){if(!a||!t||!s)return 'Cancelled.';if(a.bd)return D[a.id][0]+' was made for its wearer.';")
# a small chest opens over the map: that is not a change of screen (chest.js keeps the map's window and background)
_e2("const anGrp=ph=>","const anGrp=ph=>ph=='evt'&&G&&G.evs&&G.evs.k=='chest'?anGrp('map'):")
_JSE2=r"""
/* ===== patch_events2: the Fates, the Armory, the Godsend, the small chest ===== */
const ARMO=['arsand','arshld','arplat','arspr','arblad','arveno'],GODS=['dvbolt','dvamb','dvins','dvfury','dvwave','dvhorn'];
Object.assign(D,{
arsand:['Winged Sandals',1,'A',0,0,'','The army member wearing it gets +1/+1 and Charge.','👡','N'],
arshld:['Tower Shield',1,'A',0,0,'','The army member wearing it gets +0/+4 and Ward.','🛡️','N'],
arplat:['Bronze Breastplate',1,'A',0,0,'','The army member wearing it gets +2/+3.','🦺','N'],
arspr:['Long Spear',1,'A',0,0,'','The army member wearing it gets +3/+1.','🔱','N'],
arblad:['Thirsty Blade',1,'A',0,0,'','The army member wearing it gets +2/+1 and Draining.','🗡️','N'],
arveno:["Hydra's Fang",1,'A',0,0,'','The army member wearing it gets +1/+1 and Venomous.','🐍','N'],
dvbolt:['Thunderbolt',0,'S',0,0,'','Destroy target opposing army member. Leaves your deck for good when played.','⚡','N'],
dvamb:['Ambrosia',0,'S',0,0,'','Heal 12 life. Leaves your deck for good when played.','🍯','N'],
dvins:['Divine Insight',0,'S',0,0,'','Draw 4 cards. Leaves your deck for good when played.','👁️','N'],
dvfury:['Divine Fury',0,'S',0,0,'','Your army members get +3/+3 this turn. Leaves your deck for good when played.','🔥','N'],
dvwave:['The Great Wave',0,'S',0,0,'',"Return all opposing army members to their owner's hand. Leaves your deck for good when played.",'🌊','N'],
dvhorn:['Horn of Plenty',0,'S',0,0,'','Gain 3 mana. Draw 2 cards. Leaves your deck for good when played.','📯','N']});
Object.assign(AMU,{arsand:{eq:0,p:1,h:1,k:'h'},arshld:{eq:0,h:4,k:'w'},arplat:{eq:0,p:2,h:3},arspr:{eq:0,p:3,h:1},arblad:{eq:0,p:2,h:1,k:'d'},arveno:{eq:0,p:1,h:1,k:'v'}});
ARMO.forEach(k=>{RAR[k]='R';LORE[k]='Item'});GODS.forEach(k=>{RAR[k]='R';LORE[k]='Curio'});TS.dvbolt='x';const ARM0=ARMO.slice(),GOD0=GODS.slice();
/* one use: the card is noted when played and taken out of the deck once the fight is over. During the fight only G knows, so Undo gives it back */
const god1=f=>(s,o,t)=>{const c=CUR;f(s,o,t);if(c&&!c.burn){c.burn=1;const i=c.rec&&G.p.recs?G.p.recs.indexOf(c.rec):-1;if(i>=0)(G.gone=G.gone||[]).push(i);log(D[c.id][0]+' is spent, and gone for good.');try{window.godFx&&window.godFx(c)}catch(e){}}};
Object.assign(FX,{
dvbolt:god1((s,o,t)=>{if(t&&typeof t=='object')destroyIt(o,t)}),
dvamb:god1(s=>{s.life=Math.min(healCapX(s),s.life+12)}),
dvins:god1(s=>draw(s,4)),
dvfury:god1(s=>cr(s).forEach(c=>{c.ta+=3;c.td+=3})),
dvwave:god1((s,o)=>cr(o).slice().forEach(c=>bounce(c))),
dvhorn:god1(s=>{s.mana+=3;draw(s,2)})});
/* the same twelve under other names: id of the hero's own = EVPRE + Odysseus's id. Cost, words, numbers and effect all come from his */
const EVOWN={
odin:{arsand:["Loki's Shoes",'👢'],arshld:['Linden Shield','🛡️'],arplat:['Ring Mail','🥋'],arspr:['Ash Spear','🔱'],arblad:['Dainsleif','🗡️'],arveno:["Serpent's Tooth",'🐍'],
 dvbolt:['Mistletoe Dart','🌿'],dvamb:['Apple of Youth','🍎'],dvins:["Mimir's Horn",'📯'],dvfury:['Bear Shirt','🐻'],dvwave:["Hraesvelg's Wind",'🪶'],dvhorn:["Freyja's Tears",'💧']},
wukong:{arsand:['Cloud-Stepping Boots','👢'],arshld:['Tiger Shield','🛡️'],arplat:['Lamellar Coat','🥋'],arspr:['Garrison Halberd','🔱'],arblad:['Thirsty Saber','🗡️'],arveno:["Scorpion's Sting",'🦂'],
 dvbolt:['Thunder Wedge','⚡'],dvamb:['Sweet Dew','💧'],dvins:['Three Saving Hairs','🐒'],dvfury:['Immortal Wine','🍶'],dvwave:['Plantain Leaf Fan','🍃'],dvhorn:['Gourd of Golden Pills','⚱️']}},EVBASE={},EVPRE={odin:'n',wukong:'w'};
const evBase=id=>EVBASE[id]||id;
for(const h in EVOWN)for(const b in EVOWN[h]){const id=EVPRE[h]+b,L=ARM0.includes(b)?ARMO:GODS;EVBASE[id]=b;D[id]=D[b].slice();D[id][0]=EVOWN[h][b][0];D[id][7]=EVOWN[h][b][1];if(AMU[b])AMU[id]=AMU[b];if(FX[b])FX[id]=FX[b];if(TS[b])TS[id]=TS[b];RAR[id]=RAR[b];LORE[id]=LORE[b];L.push(id)}
/* which twelve this place offers: the land's own, and in Act III the hero's own */
function evSet(L){const r=mkRlm(),h=EVOWN[r]?r:r=='act3'&&EVOWN[G.ch]?G.ch:'';return h?L.map(b=>EVPRE[h]+b):L.slice()}
function godBurn(){if(G&&G.gone&&G.gone.length&&G.p&&G.p.recs){const g=G.gone;G.gone=0;G.p.recs=G.p.recs.filter((r,i)=>!(g.includes(i)&&GODS.includes(r.id)))}}
{const _f=fight;fight=function(){godBurn();return _f.apply(this,arguments)}}
{const _k=kOpts;kOpts=function(c){return c&&GODS.includes(c.id)?[]:_k.apply(this,arguments)}}
/* the Armory: r.arm lists the items bound to a card in the deck ('arsand,arspr'); each enters play with it, free and already worn */
const armOf=r=>r&&r.arm?String(r.arm).split(','):[];
{const _e=enter;enter=function(s,c){const r=_e.apply(this,arguments);try{if(G&&s===G.p&&isC(c)&&s.bf.includes(c))for(const id of armOf(c.rec)){if(s.bf.some(a=>a.bd&&a.on===c.u&&a.id==id))continue;const a=mk(id);a.bd=1;a.on=c.u;a.sick=0;s.bf.push(a);if((AMU[id].k||'').includes('h'))c.sick=0}}catch(e){}return r}}
{const _t=thFxp;thFxp=function(c,L){if(c&&c.rec&&c.rec.arm&&!(sideOf(c)))armOf(c.rec).forEach(id=>L.push('<b>Always wears '+D[id][0]+'</b>: '+D[id][6]));return _t.apply(this,arguments)}}
/* ---- the three places ---- */
Object.assign(EV,{fates:{n:'The Fates',ring:1,p:.72},armory:{n:'Armory',ring:2,p:.3},godsend:{n:'Traveling merchant',ring:2,p:.57}});
Object.assign(LOCN,{fates:['🧵','The Fates'],armory:['⚒️','Armory'],godsend:['🧺','Traveling merchant']});
Object.assign(EVR,{
fates:{ody:['The Three Fates','Clotho spins, Lachesis measures, Atropos holds the shears. One of these threads is yours.'],odin:['The Rune Carvers','At the well under Yggdrasil, three women carve what will be. They have left a little room.'],wukong:['The Book of Life and Death','He once struck his own name from these pages. The clerk has not forgotten, and slides you the brush.'],thoth:['The Seven Hathors','They stand at every cradle and name the fate that waits. Tonight they will hear you out.'],act3:['The Casting of Lots','The lot is cast into the lap. This once, you may choose how it is thrown.']},
armory:{ody:['The Forge of Hephaestus','The lame smith does not look up. Three pieces lie finished beside the anvil.'],odin:['The Forge of Brokk and Sindri','Two dwarves made the hammer of Thor here, and it came out a little short in the handle.'],wukong:['The Armory of Aolai','He emptied it once to arm his monkeys. A few good pieces were overlooked.'],thoth:['The Arsenal of Neith','The goddess who weaves the world also keeps its arrows.'],act3:['The House of the Forest','King Solomon hung his golden shields here. Some still hang.']},
godsend:{ody:['Hermes on the Road','The god of travelers and traders lays out his goods. For you, the first one is free.'],odin:['Idunn the Apple Seller','She trades from farm to farm now, and not only in apples. The first one is free.'],wukong:['Guanyin in Disguise','She once sold a holy robe in the street, dressed as a beggar monk. For you, the first one is free.'],thoth:['The Trader from Punt','His ship came up the river full of incense and stranger things. The first one is free.'],act3:['The Caravan from Sheba','Camels, spices and very much gold. The first one is free.']}});
Object.assign(EVTIP,{fates:'Free. Choose 1 of 3: change how often you go first, or what going first or second is worth.',armory:'Free. Choose 1 of 3 items for one of your army members, who always enters play wearing it.',godsend:'Free. Choose 1 of 3 powerful cards. Each can be played only once, ever.'});
const FTEV=['fates','armory','godsend'];
function evThree(nd){if(!nd.off)nd.off=nd.t=='armory'?sh(evSet(ARM0)).slice(0,3):nd.t=='godsend'?sh(evSet(GOD0)).slice(0,3):mkOffers({C:0,U:0,R:1,L:0},3);return nd.off}
/* ---- the Fates (Ben, Dec 29): 9 options at 3 seats. Each visit offers one of each seat (nd.fo); the painted screens have one gesture per seat ---- */
const FTO={tight:['tight','hands','bow'],weave:['weave','spin','mana'],sell:['sell','slip','snip']},ftSeat=k=>Object.keys(FTO).find(s=>FTO[s].includes(k))||'';
/* what the choices are called, and what is said when it is done */
const FTW={ody:{tight:['Pull it tight','The thread is pulled tight.'],bow:['String the bow','The thread is strung, and it sings.'],hands:['Tie their hands','The thread is knotted around their wrists.'],weave:['Weave it in','A gold strand is woven in.'],spin:['Spin it longer','The thread is spun longer.'],mana:['Braid in starlight','Starlight glints in the thread.'],sell:['Sell it'],slip:['Let it slip'],snip:['Snip the ends','The loose ends are gone.']},
odin:{tight:['Cut it deep','The runes are cut deep.'],bow:['Wake the spear-rune','The spear-rune wakes.'],hands:['Carve a binding','The runes hold them fast.'],weave:['Carve one more','New runes are carved.'],spin:['Carve it longer','The line of runes grows longer.'],mana:['Redden the runes','The runes are stained red.'],sell:['Scrape it away'],slip:['Let it wear away'],snip:['Shave it smooth','The rough edges are gone.']},
wukong:{tight:['Ring your name','Your name is ringed in red.'],bow:['Lead the vanguard','Your name leads the vanguard.'],hands:['Seal the page','The page is sealed against them.'],weave:['Write in a line','A line is written in.'],spin:['Add to your years','More years are written in.'],mana:['Write in a blessing','A blessing is written in.'],sell:['Strike it out'],slip:['Blot it out'],snip:['Strike out two names','The names are struck out.']}},ftW=(k,i)=>(FTW[mkRlm()]||FTW.ody)[k][i];
const ftPl=n=>Math.max(0,Math.min(100,ftMods().reduce((a,m)=>a+m.n,FTB)+n));/* the odds after a change of n */
function ftShown(nd){if(!nd.fo)nd.fo=Object.values(FTO).map(L=>mkAny(L.filter(k=>k!='hands'||!ftPk('hands'))));return nd.fo}
{const _o=evOpts;evOpts=function(nd){if(nd.t!='fates')return _o.apply(this,arguments);const o=ftOdds(),full=o>=100?'You already go first every time.':'',low=o<20?'You have too little luck left to sell.':'',to=n=>' ('+o+'% becomes '+ftPl(n)+'%)',c=1+ftPk('spin');
 const T={tight:['Nothing','You are certain to go first in your next 3 fights',full],
 hands:['Nothing',"If you go first, your opponent doesn't get the extra card for the rest of the journey",ftPk('hands')?'Your opponents already get no extra card.':''],
 bow:['Nothing','In your next '+(4+ftPk('bow'))+' fights, if you go first, you start with 1 extra mana',''],
 weave:['Nothing','+10% to go first for the rest of the run'+to(10),full],
 spin:['Nothing','For the rest of the run, whenever you go second, you start with 1 more extra card ('+(c+1)+' instead of '+c+')',''],
 mana:['Nothing','For the rest of the run, whenever you go second, you start with 1 extra mana',''],
 sell:['-20% to go first in your next 4 fights'+to(-20),'Choose 1 of 3 Rare cards',low],
 slip:['You are certain to go second in your next 3 fights','Choose 1 of 3 Rare cards; it arrives upgraded',o<=0?'You already go second every time.':''],
 snip:['-20% to go first in your next 2 fights'+to(-20),'Remove up to 2 cards from your deck',low||(G.p.recs.length<8?'Your deck is too small.':'')]};
 return ftShown(nd).map(k=>[k,ftW(k,0),...T[k]])}}
/* the three Rare cards of a sale, as they will join the deck */
function ftOffer(nd){if(nd.ofr)return nd.ofr;const up=nd.used.fk=='slip',L=up?sh(mkPoolR('R').filter(id=>mkUpgable(nrMk(id)))).slice(0,3):evThree(nd);
 return nd.ofr=L.map(id=>{const r=nrMk(id);if(up){KO[sh(upgOpts(r))[0]][1](r);r.k++}return r})}
{const _s=evStart;evStart=function(k){const nd=mkNode(),u=nd.used||(nd.used={});if(!FTEV.includes(nd.t))return _s.apply(this,arguments);if(u.t)return render();const nm=evInfo(nd.t)[0];
 if(nd.t=='fates'){const o=evOpts(nd).find(x=>x[0]==k);if(!o||o[4])return render();
  const sure=()=>{G.ftm=(G.ftm||[]).filter(m=>Math.abs(m.n)<100)};/* the last certainty counts */
  if(k=='tight'){sure();ftAdd('fates',100,{fights:3,t:nm});return evEnd(ftW('tight',1)+' You go first in your next 3 fights.')}
  if(k=='hands'){(G.ftk=G.ftk||{}).hands=1;return evEnd(ftW(k,1)+' If you go first, your opponent gets no extra card.')}
  if(k=='bow'){const f=G.ftk=G.ftk||{};f.bow=(f.bow||0)+4;return evEnd(ftW(k,1)+' In your next '+f.bow+' fights, if you go first, you start with 1 extra mana.')}
  if(k=='spin'||k=='mana'){const f=G.ftk=G.ftk||{};f[k]=(f[k]||0)+1;return evEnd(ftW(k,1)+' Whenever you go second, you start '+(k=='spin'?'with '+(1+f.spin)+' extra cards.':'with '+f.mana+' extra mana.'))}
  if(k=='weave')return evEnd(ftW('weave',1)+' You now go first '+ftAdd('fates',10,{t:nm})+'% of the time.');
  u.sold=1;u.fk=k;if(k=='slip'){sure();ftAdd('fates',-200,{fights:3,t:nm})}else ftAdd('fates',-20,{fights:k=='snip'?2:4,t:nm});
  if(k=='snip')return evGo({k:'fs',sel:[]});ftOffer(nd);return evGo({k:'fp'})}
 const i=+k.slice(1),id=evThree(nd)[i];if(!id)return render();
 if(nd.t=='godsend'){G.p.recs.push(nrMk(id));u.got=id;return evEnd(D[id][0]+' joins your deck. It can be played only once.')}
 if(!evArmy().length){G.hubMsg='You have no army member to wear it.';return render()}return evGo({k:'aw',i})}}
{const _b=evBt;evBt=function(b){const S=G.evs,nd=mkNode(),p=G.p;if(!FTEV.includes(nd.t))return _b.apply(this,arguments);if(!S)return;const i=+b.slice(3);
 if(S.k=='fp'&&b.startsWith('evp')){const r=ftOffer(nd)[i];if(!r)return;p.recs.push(r);nd.used.got=r.id;return evEnd(D[r.id][0]+' joins your deck'+(r.k?', upgraded.':'.'))}
 if(S.k=='fs'){const L=S.sel;if(b.startsWith('evc')){if(!p.recs[i]||evBound(p.recs[i]))return;const j=L.indexOf(i);if(j>=0)L.splice(j,1);else{if(L.length>1)L.shift();L.push(i)}return render()}
  if(b!='evk'||!L.length)return;const nm=L.map(j=>D[p.recs[j].id][0]);p.recs=p.recs.filter((r,j)=>!L.includes(j));return evEnd(ftW('snip',1)+' '+nm.join(' and ')+(nm.length>1?' leave':' leaves')+' your deck.')}
 if(S.k=='aw'){if(b=='evb'){G.evs=0;G.phase='loc';return render()}const r=p.recs[i],id=evThree(nd)[S.i];if(!b.startsWith('evc')||!r||!isC(mk(r.id))||armOf(r).includes(id))return;r.arm=armOf(r).concat(id).join();nd.used.got=id;return evEnd(D[r.id][0]+' will always enter play wearing '+D[id][0]+'.')}}}
{const _r=renderEvLoc;renderEvLoc=function(){const nd=mkNode(),u=nd.used||(nd.used={}),p=G.p;if(nd.t!='armory'&&nd.t!='godsend')return _r.apply(this,arguments);try{otgInit()}catch(e){}const I=evInfo(nd.t),L=u.t?[]:evThree(nd);
 document.getElementById('app').innerHTML=`<div class="dft locscr loc-camp loc-market loc-event" style="--locbg:linear-gradient(${nd.t=='armory'?'#4a2412,#120805':'#5a4a1e,#14100a'})"><div class="ovt locttl mkttl">${I[0]}</div><div class="dsub mkline">${I[1]}</div><div class="dsub mkstat">${G.act} action${G.act==1?'':'s'} · ${G.fi}/${FLOORS} victories · ${p.life}/${p.max} life · ${p.recs.length} cards</div><div class="evloot evthree">${u.t?(u.got?`<div class="evlc">${card(mk(u.got),'v:0')}</div>`:''):L.map((id,i)=>`<div class="evit"><div class="evc1">${card(mk(id),'v:'+i)}</div><button class="b" data-b="evst${i}">Choose</button></div>`).join('')}</div><div class="hub"><button class="b" data-b="hdone" style="background:#555;color:#efe6cf;box-shadow:none">${u.t?'Leave':'Leave (you can come back)'}</button></div><div class="dsub">${G.hubMsg||(u.t?'You have already used this place.':nd.t=='armory'?'Choose one, then choose who wears it. It costs no mana.':'Choose one. It costs nothing to play, and it is gone once played.')}</div></div>`}}
{const _r=renderEvt;renderEvt=function(){const nd=mkNode(),S=G.evs,p=G.p;if(S.k=='chest')return chRender();if(!FTEV.includes(nd.t))return _r.apply(this,arguments);let ttl,sub,h;
 if(S.k=='fp'){ttl='Your luck is sold. Choose one card';sub=nd.used.fk=='slip'?'You go second in your next 3 fights.':'You now go first '+ftOdds()+'% of the time in your next 4 fights.';h=ftOffer(nd).map((r,j)=>`<div class="rmw mkw" data-b="evp${j}">${card(mk(r.id,r),'v:'+j)}</div>`).join('')}
 else if(S.k=='fs'){ttl='Choose up to 2 cards to remove';sub=`<button class="b" data-b="evk"${S.sel.length?'':' disabled'}>Remove (${S.sel.length})</button>`;h=p.recs.map((r,i)=>({i,r,c:mk(r.id,r)})).sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw"${evBound(x.r)?' style="opacity:.35"':` data-b="evc${x.i}"${S.sel.includes(x.i)?' style="outline:3px solid #ffd98a;border-radius:10px"':''}`}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 else{const id=evThree(nd)[S.i];ttl='Who wears '+D[id][0]+'?';sub=D[id][6]+' <button class="b" data-b="evb">Back</button>';h=evArmy().sort((a,b)=>rsort(a.c,b.c)).map(x=>`<div class="rmw mkw"${armOf(x.r).includes(id)?' style="opacity:.35"':` data-b="evc${x.i}"`}>${card(x.c,'v:'+x.i)}</div>`).join('')}
 document.getElementById('app').innerHTML=`<div class="ov rmv mkov"><div class="ovb"><div class="ovt">${ttl}</div><div class="lib">${h}</div><div class="dsub">${sub}</div></div></div>`}}
/* ---- the small chest: a little stop of its own (t:'chest') halfway along a long road. It is extra: it takes no place's spot and is not counted. It opens when you arrive,
   costs nothing, and afterwards you just walk past it ---- */
const CHSTN=[.2,.45,.35],CHSTW={act:30,heal:25,card:20,up:15,rare:10};/* how often a map has 0, 1 or 2 chests; what is inside, in percent */
const CHROAD=130;/* a road shorter than this never gets one */
LOCN.chest=['🧰','Small chest'];
function chAdd(W,want){try{if(!W||!W.nodes||!EVK||W.nodes.some(n=>n.t=='chest'))return W;const N=W.nodes,E=W.edges;let n=want;if(n==null){let r=Math.random();n=0;while(n<2&&(r-=CHSTN[n])>=0)n++}
 const len=([a,b])=>Math.hypot(N[a].x-N[b].x,N[a].y-N[b].y),near=(x,y,e)=>Math.min(...N.map(q=>e.includes(q.id)?99:Math.hypot(q.x-x,q.y-y)));
 for(let k=0;k<n;k++){const L=E.filter(e=>!e.includes(0)&&!e.some(i=>N[i].t=='chest')&&len(e)>=CHROAD).filter(([a,b])=>near((N[a].x+N[b].x)/2,(N[a].y+N[b].y)/2,[a,b])>=58).sort((a,b)=>len(b)-len(a));if(!L.length)break;
  /* one of the longest roads; the second chest well away from the first */
  const old=N.filter(q=>q.t=='chest'),far=([a,b])=>Math.min(1e3,...old.map(q=>Math.hypot(q.x-(N[a].x+N[b].x)/2,q.y-(N[a].y+N[b].y)/2))),C=L.slice(0,Math.max(3,Math.ceil(L.length*.35))),e=old.length?C.sort((p,q)=>far(q)-far(p))[0]:C[Math.floor(Math.random()*C.length)],[a,b]=e;
  const c={id:N.length,t:'chest',x:(N[a].x+N[b].x)/2,y:(N[a].y+N[b].y)/2,adj:[a,b],used:{},on:[a,b]};N[a].adj[N[a].adj.indexOf(b)]=c.id;N[b].adj[N[b].adj.indexOf(a)]=c.id;N.push(c);E.splice(E.indexOf(e),1,[a,c.id],[c.id,b])}
 }catch(e){}return W}
{const _g=genWeb;genWeb=function(){return chAdd(_g.apply(this,arguments))}}
function chRoll(){let x=Math.random()*100;for(const k in CHSTW){x-=CHSTW[k];if(x<0)return k}return 'act'}
function chOpen(k){const nd=mkNode(),p=G.p,back='map';nd.done=1;k=k||chRoll();const U=p.recs.filter(mkUpgable);if(k=='up'&&!U.length||k=='heal'&&p.life>=p.max)k='act';const S={k:'chest',w:k,back};
 if(k=='act'){G.act++;S.ttl='1 action'}
 if(k=='heal'){const b=p.life;p.life=Math.min(healCapX(p),b+5);S.ttl='You heal '+(p.life-b)+' life'}
 if(k=='up'){const r=mkAny(U),o=sh(upgOpts(r))[0];S.how=koLabel(o,mk(r.id,r));KO[o][1](r);r.k++;S.r={...r};S.ttl=D[r.id][0]+' is upgraded'}
 if(k=='card'||k=='rare'){S.r=nrMk(mkRandOf(k=='rare'?'R':'U'));S.tk=1;S.ttl=D[S.r.id][0]}
 if(typeof botMarket=='function'){if(S.tk&&botMkVal(S.r.id)>=6)p.recs.push(S.r);G.phase=back;return}
 G.evs=S;G.phase='evt';G.lib=0}
function chBt(b){const S=G.evs;if(b!='evk'&&b!='evb'||b=='evb'&&!S.tk)return;if(S.tk&&b=='evk')G.p.recs.push(S.r);G.evs=0;G.phase=S.back;G.hubMsg='';render()}
function chRender(){const S=G.evs;document.getElementById('app').innerHTML=`<div class="ov rmv mkov chov"><div class="ovb"><div class="dsub">A small chest</div><div class="ovt">${S.ttl}</div><div class="lib">${S.r?`<div class="big">${card(mk(S.r.id,S.r),'v:0')}</div>`:`<div class="chb">${S.w=='act'?'⚡':'❤️'}</div>`}</div><div class="dsub">${S.how?S.how+'. ':''}<button class="b" data-b="evk">${S.tk?'Take it':'Continue'}</button>${S.tk?' <button class="b" data-b="evb">Leave it</button>':''}</div></div></div>`}
{const _r=render0;render0=function(){if(G&&G.p&&G.web){if(['map','loc','draft','bossp','otg','remove','evt','mkt'].includes(G.phase))godBurn();
  if((G.phase=='map'||G.phase=='loc')&&!G.evs&&!G.mkPend&&!G.tut){const nd=mkNode();if(nd&&nd.t=='chest'){if(!nd.done)chOpen();else G.phase='map'}}
  if(G.phase=='evt'&&G.evs&&G.evs.k=='chest')return chRender()}
 return _r.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(G&&G.phase=='evt'&&G.evs&&G.evs.k=='chest')return chBt(b);return _b.apply(this,arguments)}}
{const _t=nodeTip;nodeTip=function(n){return n&&n.t=='chest'?'<b>Small chest</b><br>'+(n.done?'It is empty.':'It holds one small gift. Opening it costs nothing.'):_t.apply(this,arguments)}}
{const _n=NMED;NMED=function(n){return n&&n.t=='chest'?`<img class="ico med nmed nchest" src="art/game/places/${chPic()}${n.done?'open':'all'}.webp" alt="Small chest" draggable="false" onerror="ldErr(this)">`:_n.apply(this,arguments)}}
/* each hero's land has its own chest */
function chPic(){const r=mkRlm();return EVOWN[r]?r+'_ch_':'ch_'}
try{const st=document.createElement('style');st.id='pevt2';st.textContent=`
.wn .nchest{width:74%!important;height:auto!important}
.evthree{zoom:1.5}html.ph .evthree{zoom:1}@media (max-height:620px){.evthree{zoom:1}}
.chb{font-size:96px;line-height:1.4;text-align:center;width:100%}html.ph .chb{font-size:50px}
`;document.body.appendChild(st)}catch(e){}
"""
out = out[:out.rindex("</script>")] + _JSE2 + "\n</script>" + out[out.rindex("</script>")+9:]
