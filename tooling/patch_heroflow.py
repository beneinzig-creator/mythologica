# patch_heroflow (Ben, 2026-12-12): make the heroes flow. Thoth gets a light touch (Spirits fly again, in thoth.js; a
# free-equip starting modifier). Odin and Odysseus get the bigger pass; see tooling/bal/heroflow/REPORT.md.

# --- Thoth: an item played from hand with the House of Gold out is equipped for free (once) ---
# Aspis Wall and Phalanx Doctrine no longer give stats (reworked to offense in the JS below)
_oc("(has(c,'p')?omg(c,'wall'):0)+", "")
_oc("+(c.def?omg(c,'doct'):0)", "")
_oc("const eqCost=(a,s)=>Math.max(0,((AMU[a.id]||{}).eq||0)-nOn(s,'ysmith')-(a.ren&&s.frN?1:0));",
    "const eqCost=(a,s)=>a.fq?0:Math.max(0,((AMU[a.id]||{}).eq||0)-nOn(s,'ysmith')-(a.ren&&s.frN?1:0));")
_oc("if(a.ren&&!free&&s.frN)s.frN=0;a.on=t.u;", "if(a.ren&&!free&&s.frN)s.frN=0;a.on=t.u;a.fq=0;")

# Runes rework: Uruz, Algiz and Yggdrasil no longer give flat stats (their new effects are in the Odin block below)
_oc("return n+omg(c,'ruru')+omg(c,'ygg')+amP(c)", "return n+amP(c)")
_oc("const a=omg(c,'alg');if(a)n+=1+a;const y=omg(c,'ygg');if(y)n+=1+y;return n+amH(c)", "return n+amH(c)")
# Legendaries round (Dec 13): the Book of Thoth no longer costs life; the Trojan Horse opens next turn
_oc("p.life-=1;log('The Book of Thoth writes on your army; it costs you 1 life.')", "log('The Book of Thoth writes on your army.')")
_oc("if(isId(c,'horse')&&++c.t>=2)", "if(isId(c,'horse')&&++c.t>=1)")
_JSHF = r"""
/* ===== patch_heroflow: Thoth ===== */
D.tgold=['House of Gold',1,'E',0,0,'','Items you play from your hand can be equipped for free.','🏛️','A'];
LORE.tgold='Workshop';
{const _c=cast;cast=function(c){const r=_c.apply(this,arguments);try{const p=G.p;if(AMU[c.id]&&p.bf.includes(c)&&p.bf.some(x=>isId(x,'tgold')))c.fq=1}catch(e){}return r}}
/* the House of Gold replaces Medjay of the Temple as a starting card; the Medjay can still be drafted */
CHARS.thoth.staples=CHARS.thoth.staples.map(x=>x=='tmedj'?'tgold':x);if(!CHARS.thoth.pool.includes('tmedj'))CHARS.thoth.pool.push('tmedj');

/* ===== patch_heroflow: shared ===== */
/* temporary keywords (until end of turn): c.hfk={b:turn} */
{const _a=amK;amK=function(c,x){try{if(c&&c.hfk&&c.hfk[x]===G.turn)return true;if(x=='s'&&c&&c.f.includes('p')&&own(c,'doct'))return true}catch(e){}return _a.apply(this,arguments)}}
{const _s=startP;startP=function(){try{if(G)G.hfMine=1}catch(e){}return _s.apply(this,arguments)}}
{const _e=enemyTurn;enemyTurn=function(){try{if(G)G.hfMine=0}catch(e){}return _e.apply(this,arguments)}}
const hfNew=(id,d,o)=>{D[id]=d;if(o.lore)LORE[id]=o.lore;if(o.tag)TAG[id]=o.tag;if(o.r)RAR[id]=o.r;if(o.hero&&!CHARS[o.hero].pool.includes(id))CHARS[o.hero].pool.push(id);if(o.etb)ETB[id]=o.etb;if(o.fx)FX[id]=o.fx;try{if(typeof TXT!='undefined')TXT[id]=d[6]}catch(e){}};

/* ===== patch_heroflow: Odin ===== */
/* Blood price is a flat 2 (odin.js). Ben: Odin's costs stay a little above Odysseus's, since Blood price is a built-in mana engine. */
/* a cheaper curve: Odin played 1.1 cards a turn on 2 mana (Wukong 2.3) */
HX('wulf',{c:2});
HX('hamr',{c:2});
HX('lstd',{c:1});HX('vmar',{c:1});HX('rage',{c:2});HX('roar',{c:2});
HX('rend',{c:2});HX('hela',{c:2});HX('rfly',{c:3});
HX('ygg',{c:3});HX('hrav',{c:3});HX('odn',{c:4});HX('gunn',{c:3});HX('host',{c:3});HX('vfea',{c:3});HX('mjol',{c:3});HX('slei',{c:3});
/* iteration 2: Odin's most-drafted 2-cost commons cost 1, with a little less health (decks were 25% 1-drops vs Wukong's 58% 0-1) */
HX('shmd',{c:1,h:2});HX('muni',{c:1,h:1});HX('skal',{c:1,h:2});
/* Frenzy (Ben, Dec 12): the top step of Battle-rage (+3 instead of +2, in hero_flow.js), plus three cards that ask for it */
const hfFrz=s=>{if(!s||!G)return false;rgSync(s);return (s.rage||0)>=RAGE_F};
HX('egil',{t:'While you are in a Frenzy (6+ Rage), it gets +2/+2.',self:c=>hfFrz(sideOf(c))?[2,2]:[0,0]});
HX('ulfk',{t:'While you are in a Frenzy (6+ Rage), your other army members with Battle-rage get +1/+1.',aura:(c,x)=>hfFrz(sideOf(x))&&has(c,'i')?[1,1]:[0,0]});
FX.rage=s=>{const n=(hfFrz(s)?7:wnd(s)?5:3)+mg();cr(s).forEach(c=>{c.ta+=n})};
HX('rage',{t:'Your army members get +3/+0 until end of turn (+5/+0 if you are Wounded, +7/+0 in a Frenzy).'});
/* new: Gates of Valhalla, mana from the fallen on your own turn (rewards attacking into blockers) */
hfNew('vgate',['Gates of Valhalla',1,'E',0,0,'','Each time one of your army members dies on your turn, gain 1 mana (at most 2 a turn).','🚪','W'],{lore:'The doors stand open',tag:'V',r:'U',hero:'odin'});
{const _d=onDie;onDie=function(s,c){const r=_d.apply(this,arguments);try{if(s===G.p&&G.hfMine&&s.bf.some(x=>isId(x,'vgate'))){if(s.vgt!==G.turn){s.vgt=G.turn;s.vgn=0}const n=Math.min(2-s.vgn,s.bf.filter(x=>isId(x,'vgate')).length);if(n>0){s.vgn+=n;s.mana+=n;log('The Gates of Valhalla open: +'+n+' mana.')}}}catch(e){}return r}}

/* ===== Runes + Valhalla rework (Ben, Dec 13 2026; design: tooling/bal/heroflow/RUNES.md, VALHALLA.md) =====
   Healing never lowers Rage (hero_flow.js), so Valhalla is where Odin wins back the life he spends.
   Runes: 14 "Rune of ..." modifiers, each doing what its rune means; 10 more cards find, count or pay them off. */
const RUNES=['fehu','ruru','ansu','othala','tiwa','hagl','reir','alg','rraid','rnaud','rkena','rgebo','rberk','risa'];
const isRune=c=>!!c&&RUNES.some(r=>isId(c,r));
const nRunes=s=>s&&s.bf?s.bf.filter(isRune).length:0;
const hfOwn=(s,id)=>s&&s.bf?s.bf.filter(x=>isId(x,id)).length:0;
const hfGain=(s,n,why)=>{if(!s||n<=0)return;s.life+=n;if(why)log(why+': '+(s===G.p?'you gain ':(s.nm||'the enemy')+' gains ')+n+' life.')};
const hfMyTurn=s=>!!G&&((s===G.p)===!!G.hfMine);
const hfTk=()=>G.turn*2+(G.hfMine?0:1);
/* put Runes from the deck into the hand (or into play), nearest the top first */
const hfFetch=(s,n,into)=>{let k=0;for(let i=s.deck.length-1;i>=0&&k<n;i--){const c=s.deck[i];if(!isRune(c))continue;if(!into&&s.hand.length>=10)break;s.deck.splice(i,1);k++;
 if(into){enter(s,c);try{ETB[c.id]&&ETB[c.id](s,oppOf(s))}catch(e){}log(D[c.id][0]+' is carved into play.')}else{s.hand.push(c);try{flyIn(c,s)}catch(e){}log(D[c.id][0]+' is put into '+(s===G.p?'your':'its')+' hand.')}}return k};
const hfStrong=L=>L.slice().sort((a,b)=>pwr(b)-pwr(a)||(th(b)-b.dmg)-(th(a)-a.dmg))[0];
const hfDefRune=(id,o)=>{const d=D[id]||(D[id]=['',0,'E',0,0,'','','ᚱ','U']);d[0]=o.n;d[1]=o.c;d[2]='E';d[3]=0;d[4]=0;d[5]='';d[6]=o.t;if(o.e)d[7]=o.e;
 if(o.lc)LC[id]=o.lc;else delete LC[id];LORE[id]=o.lore;TAG[id]='H';RAR[id]=o.r;if(!CHARS.odin.pool.includes(id))CHARS.odin.pool.push(id);delete UPS[id];delete FX[id];try{if(typeof TXT!='undefined')TXT[id]=o.t}catch(e){}};
hfDefRune('fehu',{n:'Fehu, Rune of Wealth',c:1,lc:2,r:'R',lore:'Rune of wealth',t:'Carve 2. At the start of your turn, gain 1 mana. If you end your turn with mana left, lose 1 life.'});
hfDefRune('ruru',{n:'Uruz, Rune of Strength',c:1,lc:2,r:'U',lore:'Rune of strength',t:'Carve 2. Each time one of your army members deals combat damage and survives, it gets +1/+1 permanently.'});
hfDefRune('ansu',{n:'Ansuz, Rune of Speech',c:2,lc:1,r:'C',lore:'Rune of speech',t:'Carve 1. Your army members have Rally.'});
hfDefRune('othala',{n:'Othala, Rune of Heritage',c:2,r:'L',lore:'Rune of heritage',t:'At the end of your turn, if one of your army members died this turn, return the most expensive army member in your graveyard to your hand.'});
hfDefRune('tiwa',{n:'Tiwaz, Rune of Victory',c:1,lc:2,r:'U',lore:'Rune of victory',t:'Carve 2. The first time you offer an army member each turn, tap the strongest untapped opposing army member. It doesn\'t untap next turn.'});
hfDefRune('hagl',{n:'Hagalaz, Rune of Hail',c:2,r:'R',lore:'Rune of hail',t:'At the start of your turn, deal 1 damage to every army member (yours too).'});
hfDefRune('reir',{n:'Rune of Eir',c:2,r:'C',lore:'Rune of healing',t:'Your army members get +0/+2 (+0/+3 while you are Wounded).'});
hfDefRune('alg',{n:'Algiz, Rune of Protection',c:1,lc:2,r:'C',lore:'Rune of protection',t:'Carve 2. The first time each turn you would lose 3 or more life at once, you lose 2 less.'});
hfDefRune('rraid',{n:'Raidho, Rune of the Ride',c:1,lc:1,r:'C',e:'ᚱ',lore:'Rune of the ride',t:'Carve 1. The first army member you play each turn has Charge.'});
hfDefRune('rnaud',{n:'Naudiz, Rune of Need',c:1,r:'U',e:'ᚾ',lore:'Rune of need',t:'While you are Wounded, the first card you play each turn costs 1 less.'});
hfDefRune('rkena',{n:'Kenaz, Rune of the Torch',c:2,r:'U',e:'ᚲ',lore:'Rune of the torch',t:'At the start of your turn, deal 1 damage to the strongest opposing army member for each Rune you control (up to 3).'});
hfDefRune('rgebo',{n:'Gebo, Rune of the Gift',c:1,r:'U',e:'ᚷ',lore:'Rune of the gift',t:'The first time you pay Blood price each turn, draw a card.'});
hfDefRune('rberk',{n:'Berkano, Rune of the Birch',c:1,r:'C',e:'ᛒ',lore:'Rune of the birch',t:'At the start of your turn, if you have 2 or fewer army members, a Thrall (1/3) enters your army.'});
hfDefRune('risa',{n:'Isa, Rune of Ice',c:2,lc:1,r:'U',e:'ᛁ',lore:'Rune of ice',t:'Carve 1. Opposing army members enter tapped.'});
/* the Carve cards that are no longer Runes keep Carve; the old tap abilities are gone */
delete TAPA.reir;delete TAPA.tiwa;delete UPS.ygg;delete UPS.ruru;delete UPS.alg;
/* support: find, count or pay off Runes */
const hfSup=(id,o)=>{HX(id,o);if(o.r)RAR[id]=o.r;TAG[id]='H';if('lc' in o){if(o.lc)LC[id]=o.lc;else delete LC[id]}if(o.lore)LORE[id]=o.lore};
hfSup('hgod',{c:3,lc:3,r:'R',t:'Carve 3. When it enters, put 2 Runes from your deck into your hand. You can pay Blood price twice per turn.'});ETB.hgod=s=>{hfFetch(s,2)};
hfSup('scrb',{c:2,a:2,h:3,r:'C',t:'When it enters, put a Rune from your deck into your hand.'});ETB.scrb=s=>{hfFetch(s,1)};
hfSup('volv',{c:3,a:3,h:4,r:'U',t:'When it enters, put a Rune from your deck into play and deal 2 damage to you.'});ETB.volv=s=>{hfFetch(s,1,1);s.life-=2;log('The Volva sees far: 2 damage.')};
hfSup('hugi',{c:2,a:2,h:2,r:'C',t:'When it enters, look at the top 3 cards of your deck. Put a Rune from among them into your hand; if there isn\'t one, draw a card.'});
ETB.hugi=s=>{const T=s.deck.slice(-3).reverse(),c=T.find(isRune);if(c&&s.hand.length<10){s.deck.splice(s.deck.indexOf(c),1);s.hand.push(c);try{flyIn(c,s)}catch(e){}log('Huginn brings back '+D[c.id][0]+'.')}else draw(s,1)};
hfSup('muni',{c:3,a:2,h:3,r:'U',t:'Gets +1/+1 for each Rune you control (up to +3/+3).',self:c=>{const k=Math.min(3,nRunes(sideOf(c)));return[k,k]}});delete DEATH.muni;
hfSup('hrav',{c:4,a:4,h:5,r:'R',t:'When it enters, draw a card for each Rune you control (up to 2).'});ETB.hrav=s=>{const n=Math.min(2,nRunes(s));if(n){draw(s,n);log('Hrafnagud reads your Runes: you draw '+n+'.')}};
hfSup('rser',{c:2,a:2,h:3,r:'U',t:'Each time you play a Rune, deal 1 damage to the opponent.'});
hfSup('bragi',{c:3,a:3,h:4,r:'L',t:'When it enters, draw a card. Your Runes cost 1 less.'});ETB.bragi=s=>{draw(s,1)};
hfSup('ygg',{c:3,lc:2,r:'L',t:'Carve 2. Your army members get +1/+1 for each Rune you control (up to +3/+3).',aura:(c,x)=>{if(!isC(c))return[0,0];const k=Math.min(3,nRunes(sideOf(x)));return[k,k]}});
hfSup('mimr',{c:1,r:'R',t:'At the start of your turn, look at the top card of your deck. If it\'s a Rune, put it into your hand.'});
FOE.reir=Object.assign(FOE.reir||{},{aura:(c,x)=>isC(c)?[0,wnd(sideOf(x))?3:2]:[0,0]});
/* family moves (Ben): Raven Banner cut; Seidr Hex and Tyr become neutral; Blot Bowl joins the Berserkers; Skaldic Bard and Fylgja join Valhalla */
delete TAG.seid;delete TAG.tyr;TAG.blot='B';TAG.skal='V';TAG.fylg='V';
/* Rune hooks */
{const _a=amK;amK=function(c,x){try{if(x=='y'&&c&&isC(c)&&hfOwn(sideOf(c),'ansu'))return true;if(x=='h'&&c&&c.rdh===G.turn)return true}catch(e){}return _a.apply(this,arguments)}}
{const _e=ecx;ecx=function(c){let r=_e.apply(this,arguments);try{const p=G.p;if(p&&p.hand&&p.hand.includes(c)){if(isRune(c)&&hfOwn(p,'bragi'))r-=1}}catch(e){}return r}}
{const _c=cast;cast=function(c,t){const p=G.p,inH=p&&p.hand.includes(c),first=p&&p.c1T!==G.turn;const r=_c.apply(this,arguments);
 try{if(inH&&!p.hand.includes(c)){p.c1T=G.turn;
  if(isC(c)&&p.bf.includes(c)&&hfOwn(p,'rraid')&&p.rdT!==G.turn){p.rdT=G.turn;c.rdh=G.turn;c.sick=0;log('Raidho: '+D[c.id][0]+' rides in with Charge.')}}}catch(e){}return r}}
{const _e=enter;enter=function(s,c){const r=_e.apply(this,arguments);try{if(isC(c)&&hfOwn(oppOf(s),'risa'))c.tap=1}catch(e){}return r}}
const hfGebo=p=>{if(hfOwn(p,'rgebo')&&p.gbT!==hfTk()){p.gbT=hfTk();draw(p,1);log('Gebo: a gift for a gift. A card is drawn.')}};
{const _b=bpHooks;bpHooks=function(p){const r=_b.apply(this,arguments);try{hfGebo(p)}catch(e){}return r}}
{const _o=offer;offer=function(s,c){const r=_o.apply(this,arguments);try{if(isC(c)&&hfOwn(s,'tiwa')&&s.twT!==hfTk()){const T=hfStrong(cr(oppOf(s)).filter(x=>!x.tap));if(T){s.twT=hfTk();T.tap=1;T.frz=1;log('Tiwaz binds '+D[T.id][0]+'.')}}}catch(e){}return r}}
{const _r=rgSync;rgSync=function(p){try{if(p&&p.rl!=null&&G&&G.turn&&p.life<=p.rl-3&&hfOwn(p,'alg')&&p.algT!==hfTk()){p.algT=hfTk();p.life+=2;log('Algiz shields '+(p===G.p?'you':(p.nm||'the enemy'))+': 2 less life lost.')}}catch(e){}return _r.apply(this,arguments)}}
{const _u=upkeep;upkeep=function(s,o){const r=_u.apply(this,arguments);try{o=o||oppOf(s);
 const h=hfOwn(s,'hagl');if(h&&cr(o).length){cr(o).forEach(c=>{c.dmg+=h});log('Hagalaz: hail strikes the enemy army for '+h+'.');sweep()}
 if(s===G.p){rgSync(s);hfNaud(s,1)}
 {const n=hfOwn(s,'othala');if(n){draw(s,n);log('Othala: your ancestors send you a card.')}}
 const k=hfOwn(s,'rkena');if(k){const n=Math.min(3,nRunes(s))*k,T=hfStrong(tg(o));if(T&&n){T.dmg+=n;log('Kenaz burns '+D[T.id][0]+' for '+n+'.');sweep()}}
 for(let i=hfOwn(s,'rberk');i>0;i--)if(cr(s).length<=2&&cr(s).length<AM()){enter(s,mk('thrl'));log('Berkano: a Thrall joins the army.')}
 for(let i=hfOwn(s,'mimr');i>0;i--){const c=s.deck[s.deck.length-1];if(c&&s.hand.length<10){s.deck.pop();s.hand.push(c);try{flyIn(c,s)}catch(e){}if(!isRune(c)){s.life-=1;log("Mimir's Well: wisdom at a price. 1 damage.")}else log("Mimir's Well gives up "+D[c.id][0]+'.')}}
 chk()}catch(e){}return r}}
{const _t=thEnd;thEnd=function(s){const r=_t.apply(this,arguments);try{
 const f=hfOwn(s,'fehu');if(f&&s.mana>0){s.life-=f;log('Fehu: unspent wealth breeds strife. You lose '+f+' life.')}
 if(hfOwn(s,'othala')&&s.hand.length<10){const g=s.gy.filter(x=>isC(x)&&!TOKE.includes(x.id)).sort((a,b)=>D[b.id][1]-D[a.id][1])[0];if(g){s.gy.splice(s.gy.indexOf(g),1);g.sick=1;s.hand.push(g);log('Othala: '+D[g.id][0]+' comes home to your hand.')}}
 }catch(e){}return r}}
/* Uruz grows the survivors of combat; Sigurd heals per kill */
{const _r=resolve;resolve=function(){let F=[];try{const c=G.cmb;if(c){const A=c.side=='p'?G.p:G.e,N=c.side=='p'?G.e:G.p;
 for(const u of c.atk){const a=A.bf.find(x=>x.u==u);if(!a)continue;const bs=[c.blk[u],c.bx&&c.bx[u],c.tg&&c.tg[u]].filter(Boolean).map(b=>N.bf.find(x=>x.u==b)).filter(Boolean);
  F.push({s:A,o:N,c:a,p:pwr(a),f:bs});bs.forEach(b=>F.push({s:N,o:A,c:b,p:pwr(b),f:[a]}))}}}catch(e){F=[]}
 const r=_r.apply(this,arguments);
 try{const seen=new Set();for(const x of F){if(seen.has(x.c))continue;seen.add(x.c);if(!x.s.bf.includes(x.c))continue;
  const k=hfOwn(x.s,'ruru');if(k&&x.p>0){x.c.pa+=k;x.c.pd+=k;log('Uruz: '+D[x.c.id][0]+' grows +'+k+'/+'+k+'.')}
  if(isId(x.c,'sigur')){const n=x.f.filter(y=>!x.o.bf.includes(y)&&isC(y)).length;if(n)hfGain(x.s,3*n,'Sigurd tastes the dragon\'s blood')}}}catch(e){}return r}}
/* ---- Valhalla: heal from deaths, bring the dead back, or fly ---- */
{const _d=onDie;onDie=function(s,c){const r=_d.apply(this,arguments);try{if(s&&s.bf&&isC(c)){if(hfMyTurn(s))s.odT=G.turn;
 const n=s.bf.filter(x=>x!==c&&isC(x)&&(isId(x,'skal')||isId(x,'vout')||isId(x,'eir'))).length;if(n)hfGain(s,n,'The fallen are sung home')}}catch(e){}return r}}
const hfDie=(id,why,n)=>{const d=DEATH[id],f=d&&d.fn;DEATH[id]={p:d?d.p:2,fn:(s,o,c)=>{if(f)f(s,o,c);hfGain(s,n,why)}};if(FOE[id])delete FOE[id].die};
hfDie('einw','The Einherjar is carried to the hall',2);HX('einw',{t:'When it dies, deal 1 damage to each opposing army member and gain 2 life.'});
hfDie('huscl','The Housecarl falls',2);HX('huscl',{t:'When it dies, deal 3 damage to the opponent and gain 2 life.'});
hfDie('stdb','The standard falls',2);HX('stdb',{a:2,h:2,t:'When it dies, your other army members get +1/+1 permanently and you gain 2 life.'});
hfDie('thegn','The Thegn falls',1);HX('thegn',{t:'When it dies, draw a card and gain 1 life.'});
DEATH.shmd={p:1,fn:s=>hfGain(s,3,'The Shield-Maiden falls')};HX('shmd',{t:'When it dies, gain 3 life.'});
DEATH.eir={p:1,fn:s=>hfGain(s,3,'Eir is taken to the hall')};HX('eir',{t:'Each time another army member of yours dies, gain 1 life. When it dies, gain 3 life.'});
delete ETB.skal;HX('skal',{t:'Each time another army member of yours dies, gain 1 life.'});
HX('ghall',{t:'Each time one of your army members dies, deal 1 damage to the opponent and gain 1 life.'});
HX('skld',{h:3});HX('valk',{h:3});
FX.vmar=s=>{hfGain(s,Math.min(6,s.fl||0),'Marshal the Dead');const n=1+mg();cr(s).forEach(c=>{c.ta+=n;c.td+=n})};
HX('vmar',{t:'Gain 1 life for each of your army members that has died this fight (up to 6). Your army members get +1/+1 until end of turn.'});UPS.vmar=n=>`+${1+n}/+${1+n}`;
{const f=FX.host;FX.host=(s,o,t)=>{f(s,o,t);hfGain(s,Math.min(6,s.fl||0),'The hall feasts')}}
HX('host',{t:'Create a 3/3 Einherjar for every 2 of your army members that have died this fight (at least 1, up to 3). Gain 1 life for each of them (up to 6).'});
{const f=FX.vfea;FX.vfea=(s,o,t)=>{f(s,o,t);hfGain(s,3,'The feast')}}
HX('vfea',{t:'Return the most expensive army member in your graveyard to your army. It gets +1/+1 permanently. Gain 3 life.'});
HX('sigur',{t:'Each time it destroys an army member in combat, gain 3 life.'});
hfNew('vout',['Valkyrie Outrider',2,'C',2,2,'f','Each time another army member of yours dies, gain 1 life.','🪽','W',1],{lore:'Chooser of the slain',tag:'V',r:'C',hero:'odin'});
hfNew('swan',['Swan-Maiden',3,'C',2,3,'f','When it enters, return the most expensive army member in your graveyard to your hand.','🦢','W',2],{lore:'Valkyrie in swan-feathers',tag:'V',r:'U',hero:'odin',
 etb:s=>{const g=s.gy.filter(x=>isC(x)&&!TOKE.includes(x.id)).sort((a,b)=>D[b.id][1]-D[a.id][1])[0];if(g&&s.hand.length<10){s.gy.splice(s.gy.indexOf(g),1);g.sick=1;s.hand.push(g);log('The Swan-Maiden carries '+D[g.id][0]+' back to your hand.')}}});
/* hero blurb: the flat Blood price, Valhalla healing, Runes as modifiers */
CHARS.odin.play='Life is a resource. Pay Blood price (2 life) for 1 mana once per turn, and grow stronger when you are Wounded. Berserkers hit hardest when hurt, Valhalla wins life back from the fallen, and Runes change how you fight, at a cost in blood. 20 life.';
/* pool: Raven Banner and Valhalla Initiate leave Odin's pool */
CHARS.odin.pool=CHARS.odin.pool.filter(x=>x!='rfly'&&x!='vinit');
/* glossary: a Rune is now a type, not "any card with Carve" */
try{for(const g of GLX){if(g[1]=='Rune')g[2]='one of Odin\'s Rune modifiers (its type line says Rune). "Runes you control" counts your Runes on the battlefield.';if(g[1]=='Carve')g[2]=g[2].replace(' Rune-Carver reduces Carve by 1.','')}}catch(e){}

/* ===== Tune round 5 (Dec 13 2026): the weakest Odin cards in the round-4 sims, and Legendaries that weren't clearly above average ===== */
/* Legendaries */
hfDefRune('othala',{n:'Othala, Rune of Heritage',c:2,r:'L',lore:'Rune of heritage',t:'At the end of your turn, return the most expensive army member in your graveyard to your hand.'});
hfSup('ygg',{t:'Carve 2. Your army members get +1/+1, plus +1/+1 for each Rune you control (up to +4/+4 in all).',aura:(c,x)=>{if(!isC(c))return[0,0];const k=1+Math.min(3,nRunes(sideOf(x)));return[k,k]}});
hfSup('bragi',{t:'When it enters, put a Rune from your deck into play and draw a card. Your Runes cost 1 less.'});ETB.bragi=s=>{hfFetch(s,1,1);draw(s,1)};
HX('brynh',{a:4,h:5});HX('odn',{a:4});HX('thor',{c:4});
HX('bald',{f:'z'});
/* weak cards */
HX('blod',{f:'d'});
hfDefRune('rnaud',{n:'Naudiz, Rune of Need',c:1,r:'U',e:'ᚾ',lore:'Rune of need',t:'The first time you are Wounded during each of your turns, gain 1 mana (at the start of your turn, or the moment you become Wounded).'});
const hfNaud=(s,start)=>{try{if(!G||!s||s!==G.p||!G.hfMine||!(start||['main','blockP','dmgP','atkP'].includes(G.phase)))return;const n=hfOwn(s,'rnaud');if(n&&(s.rage||0)>=RAGE_W&&s.ndT!==G.turn){s.ndT=G.turn;s.mana+=n;log('Naudiz: need kindles fire. +'+n+' mana.')}}catch(e){}};
{const _r=rgSync;rgSync=function(p){const r=_r.apply(this,arguments);hfNaud(p);return r}}
hfSup('rser',{t:'Each time a Rune enters under your control, deal 1 damage to the opponent.'});
{const _e=enter;enter=function(s,c){const r=_e.apply(this,arguments);try{if(isRune(c)){const n=hfOwn(s,'rser');if(n){oppOf(s).life-=n;log('The Rune-Carver\'s mark strikes for '+n+'.')}}}catch(e){}return r}}
hfDefRune('ansu',{n:'Ansuz, Rune of Speech',c:1,lc:1,r:'C',lore:'Rune of speech',t:'Carve 1. When it enters, draw a card. Your army members have Rally.'});ETB.ansu=s=>draw(s,1);
hfDefRune('hagl',{n:'Hagalaz, Rune of Hail',c:2,r:'R',lore:'Rune of hail',t:'At the start of your turn, deal 1 damage to each opposing army member.'});
hfDefRune('mimr',{n:"Mimir's Well",c:1,r:'R',lore:'The well of wisdom',t:'At the start of your turn, put the top card of your deck into your hand. If it isn\'t a Rune, deal 1 damage to you.'});
hfDefRune('alg',{n:'Algiz, Rune of Protection',c:1,r:'C',lore:'Rune of protection',t:'The first time each turn you would lose 3 or more life at once, you lose 2 less.'});
hfDefRune('rraid',{n:'Raidho, Rune of the Ride',c:1,r:'C',e:'ᚱ',lore:'Rune of the ride',t:'The first army member you play each turn has Charge.'});
delete LC.blot;HX('blot',{t:'Your Blood price costs 1 less (never less than 1).'});
HX('mhall',{t:'Your army members get +1/+0. Those with Bloodlust or Battle-rage get +1/+1 instead.',aura:x=>isC(x)&&!(has(x,'u')||has(x,'i'))?[1,0]:[0,0]});
HX('bldr',{c:1});

/* ===== Legendaries (Ben, Dec 13 2026: every Legendary should be above average) =====
   Forced test (one copy added to a starting deck, Act I, ~960 fights each): 3-mana Legendaries beat the average card, almost every
   4-mana one fell 2-12 points short, since 4 mana is two whole turns on a flat 2 mana a turn. So the 4-mana ones that fell short cost 3,
   and the cheap ones that fell short get stronger effects. Data: tooling/bal/heroflow/REPORT.md, round 5. */
/* Odin */
HX('odn',{c:3});HX('thor',{c:3,a:5,h:4});HX('freyja',{c:3});HX('star',{c:3,a:5,h:5});HX('brynh',{c:3});
hfSup('ygg',{lc:0,t:'Your army members get +1/+1, plus +1/+1 for each Rune you control (up to +4/+4 in all).'});
hfDefRune('othala',{n:'Othala, Rune of Heritage',c:2,r:'L',lore:'Rune of heritage',t:'At the start of your turn, draw a card. At the end of your turn, return the most expensive army member in your graveyard to your hand.'});
/* Odysseus */
HX('hades',{c:3});HX('pent',{c:3});HX('achil',{c:3});HX('leon',{c:3});HX('thermo',{c:3});HX('ajax',{c:3,a:4,h:8});HX('charon',{c:2,a:2,h:3});
HX('horse',{t:'At the start of your next turn: make three 2/3 Greek Soldiers, then sacrifice this.'});
FX.horde=s=>cr(s).forEach(c=>{c.ta+=(has(c,'r')?4:3)+mg()});HX('horde',{t:'Your army members get +3/+0 until end of turn (+4/+0 for Raiders).'});
/* Thoth */
HX('yall',{c:3});HX('iweret',{c:3,a:4,h:4});HX('ysenet',{c:2});HX('ytruth',{c:1});
HX('ithoth',{t:'At the start of your turn, Inscribe a random keyword onto each of your army members.'});
FX.gweigh=(s,o)=>{for(const x of cr(o)){if(D[x.id][1]>glyphsOn(x)+amOf(x).length)x.dmg=99}log('The hearts are weighed against the feather.')};
HX('gweigh',{t:'Destroy each opposing army member whose cost is greater than its number of glyphs plus amulets.'});
FX.iname=(s,o,t)=>{if(t&&typeof t=='object'){thErase(t,s);t.pa-=2;t.pd-=2}draw(s,1)};HX('iname',{t:'Erase target opposing army member. It gets -2/-2 permanently. Draw a card.'});
/* Devouring Jaws used to Sunder, which handed the opponent a flying Spirit with all the power: Ammit now eats the whole heart */
FX.dammit=(s,o,t)=>{if(!t||typeof t!='object')return;const h=Math.max(0,th(t)-t.dmg),z=sideOf(t);if(z){destroyIt(z,t);o.life-=h;log('Ammit devours the heart: they lose '+h+' life.')}};
HX('dammit',{t:'Destroy target opposing army member. The opponent loses life equal to its remaining health.'});
/* neutral Legendaries (every hero) */
HX('dint',{c:1});
HX('karma',{c:2,t:'Leftover mana carries over to your next turn. When it enters, draw a card.'});ETB.karma=s=>draw(s,1);
/* ===== Legendaries round 7 (forced test F6: each one that came in at or under its hero's average reference card gets a buff) ===== */
/* Odin */
HX('ygg',{c:2});HX('othala',{c:1});HX('bald',{c:3});HX('star',{a:6});HX('bodvar',{a:5});
PEND.thor.fn=T=>{T.dmg+=4};PEND.thor.m="Thor: click an opposing army member to deal 4 damage to it.";
HX('thor',{t:'When it enters, deal 4 damage to target opposing army member.'});
/* Odysseus */
HX('horse',{c:2});HX('thermo',{c:2});HX('achil',{a:6});
{const f0=FX.horde;FX.horde=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('horde',{t:'Your army members get +3/+0 until end of turn (+4/+0 for Raiders). Draw a card.'});
/* Thoth */
{const f0=ETB.yall;ETB.yall=(s,o)=>{draw(s,1);f0(s,o)};}
HX('yall',{t:'It can wear any number of Names. When it enters, draw a card, then it wears every unattached Name you have, for free.'});
ETB.iweret=s=>{cr(s).filter(x=>x.id!='iweret').forEach(x=>{const ks='fwhzrd'.split('').filter(k=>!x.f.includes(k));if(ks.length)inscribe(x,ks[Math.random()*ks.length|0])})};
HX('iweret',{t:'When it enters, Inscribe a random keyword onto each of your other army members. Whenever you Inscribe a keyword onto an army member, also Inscribe +1/+1 onto it if it has room.'});
HX('ysenet',{c:1});HX('iname',{c:1});HX('dosir',{c:3});HX('gweigh',{c:3});
{const f0=ETB.dbook;ETB.dbook=(s,o)=>{if(f0)f0(s,o);draw(s,1)};}
HX('dbook',{t:'When it enters, draw a card. Whenever you Sunder an army member, an extra Spirit of it joins your army.'});
/* neutral */
HX('karma',{c:1});
/* round 8: the five still at average after the round 7 retest */
HX('bodvar',{f:'z'});
{const f0=ETB.thermo;ETB.thermo=(s,o)=>{if(f0)f0(s,o);draw(s,1)};}
HX('thermo',{t:'Your Phalanx army members get +2/+2. In defense form they get +2/+2 more and have Resilient. When it enters, draw 2 cards.'});
{const f0=ETB.othala;ETB.othala=(s,o)=>{if(f0)f0(s,o);draw(s,1)};}
HX('othala',{t:'When it enters, draw a card. At the start of your turn, draw a card. At the end of your turn, return the most expensive army member in your graveyard to your hand.'});
{const f0=ETB.dbook;ETB.dbook=(s,o)=>{f0(s,o);draw(s,1)};}
HX('dbook',{t:'When it enters, draw 2 cards. Whenever you Sunder an army member, an extra Spirit of it joins your army.'});
/* round 9: Thermopylae and the All-Seeing Scribe still sat at average */
HX('yall',{c:2,a:4,h:5});
HX('thermo',{t:'Your Phalanx army members get +2/+2. In defense form they get +2/+2 more and have Resilient. When it enters, two Greek Soldiers (2/3) join your army and you draw 2 cards.',
 etb:s=>{draw(s,1);const room=Math.max(0,AM()-cr(s).length);for(let i=0;i<Math.min(2,room);i++)enter(s,mk('sold'));log('The Spartans hold the pass: Greek Soldiers join your army.')}});
/* ===== Card proposals (Ben OK'd Dec 13; card performance report, section Recommendations): cards that added nothing to the board ===== */
/* Odysseus: Raider gear brings a body */
{const e0=FOE.ares&&FOE.ares.etb;HX('ares',{t:'Your Raiders have Bulldoze. When it enters, a Camp Follower joins your hand.',etb:(s,o)=>{if(e0)e0(s,o);hxCamp(s,'The Spear of Ares draws a follower')}});}
{const e0=FOE.banner&&FOE.banner.etb;HX('banner',{t:'Your Raiders get +1 power. When it enters, a Camp Follower joins your hand.',etb:(s,o)=>{if(e0)e0(s,o);hxCamp(s,'The Banner of the Argives draws a follower')}});}
HX('sack',{c:2});
HX('shield',{t:'Your Phalanx army members get +0/+1 and have Resilient.',aura:(c,x)=>isC(c)&&has(c,'p')?[0,1]:[0,0]});
/* Odin: Runes that only taxed you */
hfSup('risa',{c:1,lc:0,t:'Opposing army members enter tapped.'});
hfSup('hgod',{lc:1,t:'Carve 1. When it enters, put 2 Runes from your deck into your hand. You can pay Blood price twice per turn. The first time you pay it each turn, draw a card.'});
/* Dec 20 (Ben): the Hanged God pays you in cards (same once-a-turn rule as Gebo); Tithe of the Slain costs 1 */
{const _b=bpHooks;bpHooks=function(p){const r=_b.apply(this,arguments);try{if(hfOwn(p,'hgod')&&p.hgT!==hfTk()){p.hgT=hfTk();draw(p,1);log('The Hanged God trades blood for wisdom. A card is drawn.')}}catch(e){}return r}}
HX('tithe',{c:1});
hfSup('ansu',{lc:0,t:'When it enters, draw a card. Your army members have Rally.'});
HX('mhall',{c:1});
/* Thoth: the starting removal handed the foe two bodies and nothing back */
{const f0=FX.tsun;FX.tsun=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('tsun',{t:"Sunder target army member: its Spirit gets all its power and its Body all its health, and its Name goes to its owner's items. Draw a card."});

/* ===== patch_heroflow: Odysseus ===== */
/* the starting trick never got cast (13%): cheaper, and it replaces itself */
{const f0=FX.aegis;FX.aegis=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('aegis',{c:1,t:'Target army member gets +2/+2 until end of turn. Draw a card.'});
/* a cheaper curve */
HX('drill',{c:1});HX('closer',{c:1});HX('bastion',{c:1});HX('testudo',{c:1});HX('rally',{c:1});
HX('muse',{c:1});HX('games',{c:1});
HX('veteran',{c:2});HX('pikeman',{c:2});HX('reaver',{c:2});HX('sapper',{c:2});HX('plunder',{c:2});HX('pegasus',{c:2});HX('nike',{c:2});
/* iteration 2: cheap bodies for the offering engine and the Phalanx (1 mana, a little less health) */
HX('peltast',{c:1,a:1});HX('augur',{c:1,h:2});HX('pythia',{c:1,h:2});HX('telem',{c:1,h:1});HX('owl',{c:1,h:1});
/* Phalanx: fewer plain auras, more ways to turn defense into offense (Ben, Dec 12) */
/* Aspis Wall: a wall that hurts to stand in front of */
HX('wall',{c:2,t:'At the end of your turn, if you didn\'t attack, the opponent loses 1 life for each of your Phalanx army members in defense form.'});
UPS.wall=n=>`${1+n} life per Phalanx in defense form`;
{const _t=thEnd;thEnd=function(s){try{if(G&&G.e&&s===G.p&&!G.atkd){const w=s.bf.filter(x=>isId(x,'wall'));if(w.length){const m=1+Math.max(...w.map(x=>(x.rec&&x.rec.m)||0));const n=cr(s).filter(c=>has(c,'p')&&c.def).length*m;if(n){G.e.life-=n;log('The Aspis Wall holds: they lose '+n+' life.');try{chk()}catch(e){}}}}}catch(e){}return _t.apply(this,arguments)}}
/* Phalanx Doctrine: the Phalanx attacks without dropping its guard */
HX('doct',{c:1,t:'Your Phalanx army members have Steadfast (they don\'t tap when they attack).'});
if(FOE.doct)delete FOE.doct.aura;delete UPS.doct;
/* new: Shield-Push, the Phalanx's way to win a standoff */
hfNew('push',['Shield-Push',2,'S',0,0,'','Your Phalanx army members leave defense form and get +3/+0 and Bulldoze until end of turn.','🛡️','W'],{lore:'Othismos',tag:'P',r:'U',hero:'ody',
 fx:s=>{cr(s).filter(c=>has(c,'p')).forEach(c=>{c.def=0;c.ta+=3;c.hfk=Object.assign(c.hfk||{},{b:G.turn})});log('Shield-Push: the Phalanx drives forward.')}});
/* new: Temple Acolyte, a cheap offering that brings its own Camp Follower */
hfNew('acol',['Temple Acolyte',1,'C',1,2,'o','When it enters, a Camp Follower joins your hand.','🕯️','W',1],{lore:'Keeper of the altar fire',tag:'O',r:'C',hero:'ody',etb:s=>hxCamp(s,'The Temple Acolyte brings a helper')});
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSHF + out[i:]
