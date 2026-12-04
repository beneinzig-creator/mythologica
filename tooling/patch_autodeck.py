# patch_autodeck: "Build me a deck" in the Sandbox (Ben, Dec 2026).
# The player types what they want in plain words ("an Odysseus deck that builds on offerings"), presses Build,
# and the Sandbox builds a deck for that hero and spends the Upgrade points box on upgrades that help the plan.
# Works offline: keyword / synonym matching from the typed text to themes, no API.
#
# - Hero: named in the text (Odysseus / Odin / Wukong and synonyms), otherwise the selected Sandbox tab.
#   Thoth was added after his Names rework (Dec 2026): Sundered, Scribes (glyphs), Names, and amulets.
# - Themes come from the real card data: archetype tags (TAG), keyword letters (D[id][5]), card text (D[id][6]),
#   Wukong's Strike/Trick/Leap types (WT). Each theme has roles (e.g. offerings: fodder / payoffs / draw on offer)
#   with a target count per 15 cards.
# - Deck: 15 cards by default ("20 cards" in the text changes it, 5-40), filled greedily: theme fit, role targets,
#   a soft mana curve, a minimum number of army members, copy limits (C 3, U 2, R 2, L 1) and few legendaries
#   unless the player asks for big / legendary cards. Gaps are filled with the best general cards.
# - Upgrades: every point in the box is spent with the altar's own upgrade (sbxUpgrade), on the deck's key cards,
#   at most 2 per card, using the option the theme wants (offering value on fodder, Charge on aggro, health on
#   defense, draw / cheaper on spells...).
# - A one-line summary says what was built. Undo restores the previous deck. Nothing matched -> example phrases.

_CSSAD = r"""
.sbx .sbxad{display:flex;gap:6px 10px;align-items:center;flex-wrap:wrap;justify-content:center;font-size:14px;background:#0008;border:1px solid #d8b45a44;border-radius:10px;padding:6px 12px;max-width:100%;box-sizing:border-box}
.sbx .sbxad input#sbxadq{width:min(520px,70vw)}
.sbx .sbxad .adm{flex-basis:100%;text-align:center;color:#efe6cf;font-size:13.5px;line-height:1.4}
.sbx .sbxad .adm b{color:var(--gold)}
.sbx .sbxad .adm.bad{color:#ffb8a8}
.sbx .sbxad .adm i{opacity:.8}
html.ph .sbx .sbxad input#sbxadq{width:min(440px,52vw)}
"""

_JSAD = r"""
/* ===== patch_autodeck: "Build me a deck" from a typed description (Sandbox only, offline) ===== */
const AD={q:'',msg:'',bad:0,prev:null,prevHero:''};
const ADHEROES=['ody','odin','wukong','thoth'];
const ADHN=[['ody',/\b(odysseus|odyss\w*|ulysses|ithaca\w*|greek|greece|\body\b)/],['odin',/\b(odin|allfather|norse|viking\w*|asgard)\b/],['wukong',/\b(wukong|wu kong|sun wukong|monkey king|great sage|chinese|china)\b/],['thoth',/\b(thoth|egypt\w*|ibis)\b/]];
const ADCAP={C:3,U:2,R:2,L:1},ADRB={C:0,U:.3,R:.6,L:.9};
/* card facts used by every theme test */
function adInfo(id){const d=D[id],c=mk(id);return{id,c,n:d[0],cost:cost(c),ty:d[2],cr:d[2]=='C',fl:d[5]||'',tx:(d[6]||'').toLowerCase(),tg:TAG[id]||'',rar:RAR[id]||'C',a:d[3]|0,d:d[4]|0,wt:(typeof WT!='undefined'&&WT[id])||''}}
const adK=(i,s)=>s.split('').some(k=>i.fl.includes(k));
const adPump=i=>!i.cr&&/(gets?|get) \+\d+\/\+\d+/.test(i.tx);
const adAnswer=i=>/destroy target|damage to target (opposing )?(army member|creature)|damage to each opposing|tap (all|target) opposing|-\d\/-\d|return target opposing|return all opposing|erase target opposing/.test(i.tx);
/* themes: k, name, hero ('' = any), words, roles [label, per-15 target, test], tag (archetype letter), upgrade wishes
   (creatures / other cards: KO index numbers or ability names), curve [0-1,2,3,4+] per 15, min army members */
const ADT=[
 {k:'offer',n:'Offering',h:'ody',tag:'O',w:/offer|sacrific|\bsac\b|fodder|aristocrat|graveyard|hades|iphigenia|charon/,
  roles:[['payoffs',5,i=>/each time you (offer|sacrifice)|offer another|your offering army|when it dies or is offered, (deal|return)|cards in your graveyard|shakes the earth/.test(i.tx)],
         ['draw on offer',4,i=>/offer[^.]*draw|offered[^.]*draw|draw[^.]*offer|offer one of your army members|when offered, gain|each time you sacrifice/.test(i.tx)&&!/^when it enters/.test(i.tx)],
         ['fodder',6,i=>i.cr&&i.fl.includes('o')&&(i.cost<=2||/meant to be offered|when offered/.test(i.tx))]],
  up:{fodder:[3,2],payoffs:[2,1],'draw on offer':[3,2,5]},pw:i=>i.cr&&i.fl.includes('o')?.25*(D[i.id][9]||0):0,show:[2,0,1]},
 {k:'raid',n:'Raider',h:'ody',tag:'R',w:/raid|ruthless|pirat|plunder|pillag|\bsack|amazon|achilles|charge/,
  roles:[['raiders',8,i=>i.cr&&(i.fl.includes('r')||i.tg.includes('R'))],['raid support',4,i=>!i.cr&&i.tg.includes('R')]],up:{raiders:['Charge',0,'Bulldoze'],'raid support':[2,6,5]}},
 {k:'phal',n:'Phalanx',h:'ody',tag:'P',w:/phalanx|hoplite|spart|shield|defen[cs]e form|formation|leonidas|testudo|thermopyl/,
  roles:[['phalanx',8,i=>i.cr&&i.fl.includes('p')],['phalanx support',4,i=>!i.cr&&i.tg.includes('P')]],up:{phalanx:[1,'Resilient',0],'phalanx support':[2,6]}},
 {k:'bers',n:'Berserker',h:'odin',tag:'B',w:/berserk|\brage|wound|bloodlust|battle.?rage|frenzy|bear|wolf|wolves|fury|ulfhed/,
  roles:[['berserkers',8,i=>i.cr&&(i.tg.includes('B')||/wounded/.test(i.tx))],['war cries',4,i=>!i.cr&&i.tg.includes('B')]],up:{berserkers:[0,'Charge',1],'war cries':[2,6]}},
 {k:'blood',n:'Blood price',h:'odin',tag:'',w:/blood|pay(ing)? life|self.?damage|pain|hurt (myself|yourself)/,
  roles:[['blood payoffs',5,i=>/blood price/.test(i.tx)],['self-wounding',5,i=>/damage to you|carve/.test(i.tx)],['wounded payoffs',4,i=>/wounded/.test(i.tx)]],up:{'blood payoffs':[0,1],'self-wounding':[2,5],'wounded payoffs':[0,1]}},
 {k:'valh',n:'Valhalla',h:'odin',tag:'V',w:/valhall|\bdies?\b|death|\bdying|einherjar|slain|\bdead\b|afterlife|fallen|recur|valkyr/,
  roles:[['dies-for-value',7,i=>i.cr&&/when it dies/.test(i.tx)],['death payoffs',5,i=>/died|dies|graveyard|einherjar/.test(i.tx)]],up:{'dies-for-value':[2,1,0],'death payoffs':[2,1,6]}},
 {k:'rune',n:'Rune',h:'odin',tag:'H',w:/rune|carve|raven|seid|wisdom|yggdrasil|mimir|huginn|muninn/,
  roles:[['runes',6,i=>/carve|rune/.test(i.tx)||/rune/i.test(i.n)],['ravens & seers',5,i=>i.tg.includes('H')]],up:{runes:[2,6,5],'ravens & seers':[1,4,0]},cv:[6,5,3,1]},
 {k:'staff',n:'Staff',h:'wukong',tag:'W',w:/staff|momentum|strike|ruyi|smash/,
  roles:[['momentum cards',7,i=>/momentum/.test(i.tx)],['staff strikes',4,i=>i.tg.includes('W')]],up:{'momentum cards':[2,5,6,0],'staff strikes':[2,6,5,0]}},
 {k:'clone',n:'Clone',h:'wukong',tag:'C',w:/clone|hair|cop(y|ies)|monkeys|million|swarm/,
  roles:[['hair makers',6,i=>/add (a|\d) spare hairs?|spare hair to your hand|clones? of the great sage/.test(i.tx)],['hair payoffs',3,i=>/spare hairs? (you have played|deal)|each spare hair/.test(i.tx)],['clones',3,i=>i.tg.includes('C')]],up:{'hair makers':[2,5,0],'hair payoffs':[6,2],clones:[0,1,2]}},
 {k:'trick',n:'Trickster',h:'wukong',tag:'T',w:/trickster|peach|disintegrat|bounce|steal|heist|immortal|cloud|leap/,
  roles:[['peaches',4,i=>/peach/.test(i.tx)],['tricks',6,i=>i.tg.includes('T')]],up:{peaches:[2,5],tricks:[2,5,6]}},
 {k:'combo',n:'Combo',h:'wukong',tag:'',w:/combo|chain|storm|many cards|lots of cards|cards played|cheap|zero|free|tempo/,
  roles:[['combo payoffs',5,i=>/cards you have played|(2nd|3rd|6th) card|played this turn|play a card/.test(i.tx)],['free & cheap',7,i=>i.cost<=0||(i.cost<=1&&/draw|mana|costs 1 less/.test(i.tx))]],up:{'combo payoffs':[2,6,0],'free & cheap':[5,6]},cv:[9,4,2,0],minC:3},
 {k:'types',n:'Three Forms',h:'wukong',tag:'',w:/\btypes?\b|three forms|full circle|mix|variety|strike.{0,12}trick/,
  roles:[['type payoffs',3,i=>/different types|a strike, a trick and a leap/.test(i.tx)],['any-type cards',3,i=>i.wt=='any'],['type mix',6,i=>!!i.wt]],up:{'type payoffs':[2,6],'any-type cards':[2,0],'type mix':[2,0]}},
 {k:'sund',n:'Sunder',h:'thoth',tag:'D',w:/sunder|split|\bsouls?\b|bod(y|ies)|spirits?|reunit|\bakh\b|osiris|duat|mumm|embalm|afterlife|field of reeds/,
  roles:[['Body & Spirit payoffs',6,i=>/whenever (one of your army members|an opposing army member|you sunder)|is sundered|your bodies|your spirits|reunite|body or spirit|body and spirit|your akh/.test(i.tx)],
         ['sunder cards',5,i=>/sunder (target|each|the)/.test(i.tx)],['sturdy bodies',2,i=>i.cr&&i.d>=3&&(!i.tg||i.tg.includes('D'))]],
  up:{'Body & Spirit payoffs':[2,1,0,5],'sunder cards':[2,5],'sturdy bodies':[1,0]}},
 {k:'glyph',n:'Glyph',h:'thoth',tag:'I',w:/glyph|inscri|scribe|\bink|writ|keyword|papyrus|seshat|hieroglyph|carv/,
  roles:[['glyph payoffs',5,i=>/glyphs? (on|among)|with 3 glyphs|each glyph|first time you inscribe|whenever you inscribe|every 2 glyphs|fewest glyphs/.test(i.tx)],
         ['inscribers',7,i=>/inscribe/.test(i.tx)]],up:{'glyph payoffs':[1,0,2],inscribers:[2,5]}},
 {k:'name',n:'Names',h:'thoth',tag:'Y',w:/\bnames?\b|speak|attach|\bwear|ma.?at|archiv|ledger|moon|khonsu/,
  roles:[['Name payoffs',5,i=>/attach (a|your) names?|you attach|speak a name|wears? a name|unattached name|any number of names/.test(i.tx)],
         ['Name copiers',4,i=>/cop(y|ies) the names?|names? of .* into your items/.test(i.tx)],['Name support',3,i=>i.tg.includes('Y')]],
  up:{'Name payoffs':[1,2,0],'Name copiers':[2,5],'Name support':[2,5,1]}},
 {k:'amul',n:'Amulet',h:'thoth',tag:'',w:/amulet|equip|jewel|charm|trinket|talisman|scarab|ankh|feather|\brings?\b/,
  /* amulets need cheap bodies to wear them early (sim: 40% with 7 pricey bearers, 73% with cheap ones); Body/Spirit-only amulets stay out */
  roles:[['amulets',6,i=>i.ty=='A'&&/amulet/.test(i.tx)&&!/body or spirit|sundered/.test(i.tx)],['amulet payoffs',3,i=>/amulet/.test(i.tx)&&i.ty!='A'],['cheap bearers',5,i=>i.cr&&i.cost<=2]],
  up:{amulets:[2],'amulet payoffs':[1,2,0,5],'cheap bearers':[1,0]},minC:8},
 /* themes for every hero */
 {k:'aggro',n:'Aggro',h:'',tag:'',w:/aggr|fast|rush|charge|attack|beat ?down|face|offen[cs]|hit hard|quick kill|kill (them|the opponent) (fast|quick)/,
  roles:[['attackers',7,i=>i.cr&&(adK(i,'hrbxiu')||(i.a>=i.d&&i.a>=2&&i.cost<=3))],['pumps',3,i=>adPump(i)&&/until end of turn/.test(i.tx)],['burn',2,i=>/damage to (the opponent|target opposing army member or the opponent)|opponent takes damage/.test(i.tx)]],
  up:{attackers:['Charge',0,'Ruthless','Bulldoze'],pumps:[2,6],burn:[6,2]},cv:[6,5,3,1]},
 {k:'def',n:'Defensive',h:'',tag:'',w:/defen[cs]|tank|wall|sturd|tough|surviv|heal|\blife\b|protect|safe|careful|resilien|\bblock|turtle|slow/,
  roles:[['walls',7,i=>i.cr&&(i.d>=4||adK(i,'pzwks'))],['healing',3,i=>/gain \d+ life|restore|\+0\/\+\d|health/.test(i.tx)&&!/damage to you/.test(i.tx)],['answers',3,i=>adAnswer(i)]],
  up:{walls:[1,'Resilient','Ward','Steadfast'],healing:[2,6,5],answers:[6,2,5]}},
 {k:'ctrl',n:'Control',h:'',tag:'',w:/control|remov|kill (their|every)|destroy|answers?|board wipe|wipe|freeze|lock/,
  roles:[['answers',7,i=>adAnswer(i)],['card draw',3,i=>/draw/.test(i.tx)],['walls',3,i=>i.cr&&i.d>=4]],up:{answers:[6,2,5],'card draw':[2,5],walls:[1,'Ward']},minC:4},
 {k:'spell',n:'Spell',h:'',tag:'',w:/spells?\b|magic|instants?|quick spells?|sorcer|non.?creature|few creatures|no creatures/,
  roles:[['quick spells',4,i=>i.ty=='I'],['spells',5,i=>i.ty=='S'],['items & modifiers',1,i=>i.ty=='E'||i.ty=='A']],up:{'quick spells':[5,2,6],spells:[5,2,6],'items & modifiers':[2]},minC:5,cv:[6,5,3,1]},
 {k:'big',n:'Big',h:'',tag:'',w:/\bbig|legend|bomb|\bgods?\b|huge|expensive|late.?game|ramp|titan|giants?|heroes|powerful|strongest|best cards/,
  roles:[['big hitters',6,i=>i.rar=='L'||i.cost>=4],['ramp & draw',3,i=>/extra mana|gain \d+ mana|gain 1 mana|leftover mana|costs? \d less/.test(i.tx)]],up:{'big hitters':[2,0,1],'ramp & draw':[2,3,5]},cv:[4,4,3,4],legs:5},
 {k:'fly',n:'Flying',h:'',tag:'',w:/\bfl(y|ie|ye|yi)|\bair\b|\bsky|wing|bird|raven|eagle/,
  roles:[['fliers',7,i=>i.cr&&i.fl.includes('f')],['air support',2,i=>/flying/.test(i.tx)&&!i.cr]],up:{fliers:[0,1,2],'air support':[2]},flyUp:1},
 {k:'draw',n:'Card-draw',h:'',tag:'',w:/\bdraw|card advantage|value|cards in hand|grind/,
  roles:[['card draw',7,i=>/draw/.test(i.tx)]],up:{'card draw':[5,2,1]}},
 {k:'wide',n:'Go-wide',h:'',tag:'',w:/swarm|\bwide|go wide|many (small|army|creatures)|tokens?|small|cheap|low curve|weenie|horde|army of/,
  roles:[['small army members',8,i=>i.cr&&i.cost<=2],['anthems',3,i=>/your (other )?(army members|[a-z]+ army members|raiders|phalanx army members) (get|have)|each army member you control gets/.test(i.tx)]],up:{'small army members':[0,1],anthems:[2,6]},cv:[7,5,2,1]}
];
const ADEX={ody:['offerings deck that builds on offerings','aggressive raiders with charge','defensive phalanx','spells and card draw','big legendaries'],
 odin:['berserkers who get stronger when wounded','valhalla: army members that come back when they die','runes and ravens','blood price deck','big legendaries'],
 wukong:['spare hair clones','momentum staff deck','peaches and tricks','cheap combo deck with lots of cards','defensive wall of monkeys'],
 thoth:['sunder my own army and reunite them','glyphs: inscribe keywords onto my army','names deck that attaches and speaks Names','amulets','control deck that erases and sunders their army']};
function adHero(q,fb){for(const [h,re] of ADHN)if(re.test(q))return h;return fb}
function adPool(h){const C=CHARS[h];return [...new Set([...C.staples,...C.pool])].filter(id=>D[id]).map(adInfo)}
/* role of a card inside a theme: the first role whose test passes, else -1 */
const adRole=(T,i)=>{for(let r=0;r<T.roles.length;r++){try{if(T.roles[r][2](i))return r}catch(e){}}return -1};
/* cards that only work with a kind of army member ("Your Phalanx army members get..."): a test for that kind */
function adNeed(i){const t=i.tx;if(/your (other )?phalanx|phalanx army members/.test(t))return x=>x.fl.includes('p');if(/your (other )?raiders|for each raider/.test(t))return x=>x.fl.includes('r');
 if(/your offering army/.test(t))return x=>x.fl.includes('o');if(/your flying army/.test(t))return x=>x.fl.includes('f');if(/bloodlust or battle-rage/.test(t))return x=>/[iu]/.test(x.fl);if(/for each rune you control/.test(t))return x=>/carve/.test(x.tx);
 if(/wears? a name or an amulet/.test(t))return x=>x.ty=='A';return null}
function adPower(i,h){let p=ADRB[i.rar]||0;if(i.cr)p+=Math.min(.6,(i.a+i.d)/Math.max(1,i.cost)*.12);if(/draw/.test(i.tx))p+=.2;if(adAnswer(i))p+=.25;if(CHARS[h].staples.includes(i.id))p+=.15;return p}
/* the plan for a typed request: hero, themes (strongest first), deck size; or an error message */
function adPlan(q,fb){q=String(q||'').toLowerCase();const h=adHero(q,fb);
 if(!ADHEROES.includes(h))return{err:'hero',h};
 const sz=(q.match(/\b(\d{1,2})\s*(cards?|card deck)\b/)||[])[1];const N=Math.max(5,Math.min(40,sz?+sz:15));
 const hit=ADT.filter(T=>!T.h||T.h==h).map(T=>{const m=q.match(new RegExp(T.w.source,'g'));return{T,m:m?m.length:0,first:m?q.search(T.w):999}}).filter(x=>x.m>0)
  .sort((a,b)=>b.m-a.m||(a.T.h?0:1)-(b.T.h?0:1)||a.first-b.first);
 /* an archetype name like "offerings" names the hero's theme even when the hero isn't named */
 return{h,N,themes:hit.slice(0,3).map(x=>x.T)}}
function adBuild(q,fb){const P=adPlan(q,fb);if(P.err)return P;const {h,N,themes}=P;if(!themes.length)return{h,none:1};
 const W=themes.map((T,j)=>j?.55:1),pool=adPool(h),sc=N/15,T0=themes[0];
 pool.forEach(i=>{i.roles=themes.map(T=>adRole(T,i));i.fit=themes.reduce((s,T,j)=>s+W[j]*(i.roles[j]>=0?1:(T.tag&&i.tg.includes(T.tag)?.4:0)),0);i.pw=adPower(i,h)+themes.reduce((s,T,j)=>s+(T.pw?W[j]*T.pw(i):0),0);i.need=adNeed(i)});
 const cv=(themes.find(T=>T.cv)||{}).cv||(h=='wukong'?[8,4,2,1]:[5,5,3,2]),cvT=cv.map(x=>x*sc),bk=i=>Math.min(3,Math.max(0,i.cost-1));
 const minC=Math.round(Math.min(...themes.map(T=>T.minC||(h=='wukong'?3:6)))*sc),legs=Math.max(...themes.map(T=>T.legs||2));
 const cnt={},rc=themes.map(T=>T.roles.map(()=>0)),cb=[0,0,0,0],deck=[];let nC=0,nL=0;
 for(let s=0;s<N;s++){let best=null,bv=-1e9;const left=N-s;
  for(const i of pool){const k=cnt[i.id]|0;if(k>=(ADCAP[i.rar]||2))continue;if(i.rar=='L'&&nL>=legs)continue;
   let v=3*i.fit+i.pw-.6*k;
   themes.forEach((T,j)=>{const r=i.roles[j];if(r>=0&&rc[j][r]<T.roles[r][1]*sc)v+=1.6*W[j]});
   const b=bk(i);if(cb[b]>=cvT[b])v-=1.1*(cb[b]-cvT[b]+1);
   if(!i.cr&&minC-nC>=left)v-=20;
   if(i.need&&deck.filter(i.need).length<3)v-=2;
   if(v>bv){bv=v;best=i}}
  if(!best)break;deck.push(best);cnt[best.id]=(cnt[best.id]|0)+1;cb[bk(best)]++;if(best.cr)nC++;if(best.rar=='L')nL++;
  themes.forEach((T,j)=>{const r=best.roles[j];if(r>=0)rc[j][r]++})}
 /* order like the deck pane and turn into records */
 const recs=deck.map(i=>sbxNew(i.id));
 const ups=adUpgrade(recs,deck,themes,SBX.pool);
 /* summary: roles of the main theme, then upgrades */
 const parts=(T0.show||T0.roles.map((r,ri)=>ri)).map(ri=>[rc[0][ri],T0.roles[ri][0]]).filter(x=>x[0]>0).map(x=>x[0]+' '+x[1]);
 const other=N-rc[0].reduce((a,b)=>a+b,0);if(other>0)parts.push(other+' support');
 const also=themes.slice(1).map(T=>T.n.toLowerCase());
 return{h,recs,N:recs.length,themes,parts,ups,also}}
/* spend the points: key cards first (best theme fit, then rarity), at most 2 points per card, the option the theme wants */
function adUpgrade(recs,deck,themes,pool){const ord=recs.map((r,x)=>x).filter(x=>RAR[recs[x].id]!='L').sort((a,b)=>deck[b].fit-deck[a].fit||(ADRB[deck[b].rar]||0)-(ADRB[deck[a].rar]||0)||deck[b].cost-deck[a].cost);
 const done={};let spent=0;
 const want=(x)=>{const i=deck[x],L=[];themes.forEach((T,j)=>{const r=i.roles[j];if(r>=0){(T.up[T.roles[r][0]]||[]).forEach(o=>L.push(o))}else if(T.flyUp&&i.cr)L.push(4)});
  if(i.cr)L.push(0,1,2);else L.push(2,5,6);return L.map(o=>typeof o=='number'?o:KO.findIndex(k=>k[0]=='Gains '+o)).filter(o=>o>=0)};
 for(let pass=0;pass<2&&spent<pool;pass++)for(const x of ord){if(spent>=pool)break;const O=sbxOpts(recs[x]);if(!O.length)continue;
  /* cheapening twice and identical upgrades on one card are allowed by the altar; prefer variety on a second pass */
  const L=want(x).filter(o=>O.includes(o)&&!(pass&&done[x]&&done[x].includes(o)&&o!=3));const o=L[0]!=null?L[0]:O[0];
  if(sbxUpgrade(recs,x,o,pool)){spent++;(done[x]=done[x]||[]).push(o)}}
 const by={};Object.keys(done).forEach(x=>{const n=D[recs[x].id][0];by[n]=(by[n]||0)+done[x].length});
 return{spent,by}}
function adSummary(R){const n=CHARS[R.h].n,T=R.themes[0].n;
 const ups=Object.entries(R.ups.by).sort((a,b)=>b[1]-a[1]);const ut=ups.length?ups.slice(0,4).map(([k,v])=>k+(v>1?' ×'+v:'')).join(', ')+(ups.length>4?' and '+(ups.length-4)+' more':''):'';
 return `<b>${sbxH(T)} deck for ${sbxH(n)}</b> (${R.N} cards${R.also.length?', also leaning '+sbxH(R.also.join(' and ')):''}): ${sbxH(R.parts.join(', '))}. ${R.ups.spent?`${R.ups.spent} upgrade point${R.ups.spent==1?'':'s'} on ${sbxH(ut)}.`:'No upgrade points to spend.'}`}
function adRun(){const q=AD.q.trim();AD.bad=0;
 if(!q){AD.bad=1;AD.msg=`Describe the deck you want first, e.g. <i>“${sbxH(ADEX[ADHEROES.includes(SBX.hero)?SBX.hero:'ody'][0])}”</i>.`;return}
 const R=adBuild(q,SBX.hero);
 if(R.err){AD.bad=1;AD.msg='The deck builder knows Odysseus, Odin, Sun Wukong and Thoth.';return}
 if(R.none){AD.bad=1;AD.msg=`I couldn't find a deck style in that for ${sbxH(CHARS[R.h].n)}. Try something like: ${ADEX[R.h].map(x=>'<i>“'+sbxH(x)+'”</i>').join(', ')}.`;return}
 if(SBX.hero!=R.h){SBX.hero=R.h;sbxScreen()}
 AD.prev=sbxClone(sbxDeck());AD.prevHero=R.h;SBX.decks[R.h]=R.recs;SBX.loaded='';SBX.clr=0;AD.msg=adSummary(R)}
function sbxAdBar(){if(!ADHEROES.includes(SBX.hero))return `<div class="sbxad"><span style="opacity:.75">Build me a deck: not available for ${sbxH(CHARS[SBX.hero].n)} while the hero is being reworked.</span></div>`;
 return `<div class="sbxad"><span>Build me a deck:</span><input id="sbxadq" maxlength="200" placeholder="Describe it, e.g. “${sbxH(ADEX[SBX.hero][0])}”" value="${sbxH(AD.q)}"><button class="b" data-sx="adbuild">Build</button>${AD.prev&&AD.prevHero==SBX.hero?'<button class="b gh" data-sx="adundo">Undo</button>':''}${AD.msg?`<div class="adm${AD.bad?' bad':''}">${AD.msg}</div>`:''}</div>`}
{const _d=sbxDo;sbxDo=function(a){if(a=='adbuild'&&SBX.on){const el=document.getElementById('sbxadq');if(el)AD.q=el.value;adRun();sbxStore();return render()}
 if(a=='adundo'&&SBX.on){if(AD.prev&&AD.prevHero==SBX.hero){SBX.decks[SBX.hero]=AD.prev;AD.prev=null;AD.msg='Previous deck restored.';AD.bad=0}sbxStore();return render()}
 if(typeof a=='string'&&/^(hero|clryes|load):/.test(a+':')){AD.msg='';AD.prev=null}
 return _d.apply(this,arguments)}}
if(typeof document!='undefined'&&typeof document.addEventListener=='function'){
 document.addEventListener('input',ev=>{if(SBX.on&&ev.target&&ev.target.id=='sbxadq')AD.q=ev.target.value},true);
 document.addEventListener('keydown',ev=>{if(SBX.on&&ev.key=='Enter'&&ev.target&&ev.target.id=='sbxadq'){ev.preventDefault();ev.stopPropagation();sbxDo('adbuild')}},true)}
try{const st=document.createElement('style');st.id='pad';st.textContent=ADCSS;document.body.appendChild(st)}catch(e){}
"""

_b3('${res}${bar}${bar2}', '${res}${bar}${bar2}${sbxAdBar()}')
_b3("showChars();\n</script>", "const ADCSS=" + repr(_CSSAD) + ";\n" + _JSAD + "showChars();\n</script>")
