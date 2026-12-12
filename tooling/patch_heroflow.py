# patch_heroflow (Ben, 2026-12-12): make the heroes flow. Thoth gets a light touch (Spirits fly again, in thoth.js; a
# free-equip starting modifier). Odin and Odysseus get the bigger pass; see tooling/bal/heroflow/REPORT.md.

# --- Thoth: an item played from hand with the House of Gold out is equipped for free (once) ---
_oc("const eqCost=(a,s)=>Math.max(0,((AMU[a.id]||{}).eq||0)-nOn(s,'ysmith')-(a.ren&&s.frN?1:0));",
    "const eqCost=(a,s)=>a.fq?0:Math.max(0,((AMU[a.id]||{}).eq||0)-nOn(s,'ysmith')-(a.ren&&s.frN?1:0));")
_oc("if(a.ren&&!free&&s.frN)s.frN=0;a.on=t.u;", "if(a.ren&&!free&&s.frN)s.frN=0;a.on=t.u;a.fq=0;")

_JSHF = r"""
/* ===== patch_heroflow: Thoth ===== */
D.tgold=['House of Gold',1,'E',0,0,'','Items you play from your hand can be equipped for free.','🏛️','A'];
LORE.tgold='Workshop';
{const _c=cast;cast=function(c){const r=_c.apply(this,arguments);try{const p=G.p;if(AMU[c.id]&&p.bf.includes(c)&&p.bf.some(x=>isId(x,'tgold')))c.fq=1}catch(e){}return r}}
/* the House of Gold replaces Medjay of the Temple as a starting card; the Medjay can still be drafted */
CHARS.thoth.staples=CHARS.thoth.staples.map(x=>x=='tmedj'?'tgold':x);if(!CHARS.thoth.pool.includes('tmedj'))CHARS.thoth.pool.push('tmedj');

/* ===== patch_heroflow: shared ===== */
/* temporary keywords (until end of turn): c.hfk={b:turn} */
{const _a=amK;amK=function(c,x){try{if(c&&c.hfk&&c.hfk[x]===G.turn)return true;if(x=='b'&&G&&TAG[c.id]=='B'&&G.ch=='odin'){const s=sideOf(c);if(s===G.p){rgSync(s);if((s.rage||0)>=RAGE_F)return true}}}catch(e){}return _a.apply(this,arguments)}}
{const _s=startP;startP=function(){try{if(G)G.hfMine=1}catch(e){}return _s.apply(this,arguments)}}
{const _e=enemyTurn;enemyTurn=function(){try{if(G)G.hfMine=0}catch(e){}return _e.apply(this,arguments)}}
const hfNew=(id,d,o)=>{D[id]=d;if(o.lore)LORE[id]=o.lore;if(o.tag)TAG[id]=o.tag;if(o.r)RAR[id]=o.r;if(o.hero&&!CHARS[o.hero].pool.includes(id))CHARS[o.hero].pool.push(id);if(o.etb)ETB[id]=o.etb;if(o.fx)FX[id]=o.fx;try{if(typeof TXT!='undefined')TXT[id]=d[6]}catch(e){}};

/* ===== patch_heroflow: Odin ===== */
/* Blood price is a flat 2 (odin.js). Frenzy (Rage 6+) also gives Berserkers Bulldoze, so a bleeding Odin breaks walls. */
/* a cheaper curve: Odin played 1.1 cards a turn on 2 mana (Wukong 2.3) */
HX('bsrk',{c:1,a:2,h:1});
HX('wulf',{c:2});
HX('hamr',{c:2});
HX('huscl',{c:2,a:2,h:2});
HX('lstd',{c:1});HX('vmar',{c:1});HX('rage',{c:2});HX('roar',{c:2});
HX('rend',{c:2});HX('hela',{c:2});HX('rfly',{c:2});
HX('ygg',{c:3});HX('hrav',{c:3});HX('odn',{c:4});HX('gunn',{c:3});HX('host',{c:3});HX('vfea',{c:3});HX('mjol',{c:3});HX('slei',{c:3});
/* iteration 2: Odin's most-drafted 2-cost commons cost 1, with a little less health (decks were 25% 1-drops vs Wukong's 58% 0-1) */
HX('shmd',{c:1,h:2});HX('stdb',{c:1,h:1});HX('skld',{c:1,h:1});HX('muni',{c:1,h:1});HX('skal',{c:1,h:2});
/* new: Gates of Valhalla, mana from the fallen on your own turn (rewards attacking into blockers) */
hfNew('vgate',['Gates of Valhalla',1,'E',0,0,'','Each time one of your army members dies on your turn, gain 1 mana (at most 2 a turn).','🚪','W'],{lore:'The doors stand open',tag:'V',r:'U',hero:'odin'});
{const _d=onDie;onDie=function(s,c){const r=_d.apply(this,arguments);try{if(s===G.p&&G.hfMine&&s.bf.some(x=>isId(x,'vgate'))){if(s.vgt!==G.turn){s.vgt=G.turn;s.vgn=0}const n=Math.min(2-s.vgn,s.bf.filter(x=>isId(x,'vgate')).length);if(n>0){s.vgn+=n;s.mana+=n;log('The Gates of Valhalla open: +'+n+' mana.')}}}catch(e){}return r}}

/* ===== patch_heroflow: Odysseus ===== */
/* the starting trick never got cast (13%): cheaper, and it replaces itself */
{const f0=FX.aegis;FX.aegis=(s,o,t)=>{f0(s,o,t);draw(s,1)};}
HX('aegis',{c:1,t:'Target army member gets +2/+2 until end of turn. Draw a card.'});
/* a cheaper curve */
HX('drill',{c:1});HX('closer',{c:1});HX('bastion',{c:2});HX('testudo',{c:1});HX('rally',{c:1});
HX('muse',{c:1});HX('games',{c:1});
HX('veteran',{c:2});HX('pikeman',{c:2});HX('reaver',{c:2});HX('sapper',{c:2});HX('plunder',{c:2});HX('pegasus',{c:2});HX('nike',{c:2});
/* iteration 2: cheap bodies for the offering engine and the Phalanx (1 mana, a little less health) */
HX('peltast',{c:1,a:1});HX('augur',{c:1,h:2});HX('pythia',{c:1,h:2});HX('telem',{c:1,h:1});HX('owl',{c:1,h:1});
/* new: Shield-Push, the Phalanx's way to win a standoff */
hfNew('push',['Shield-Push',2,'S',0,0,'','Your Phalanx army members leave defense form and get +3/+0 and Bulldoze until end of turn.','🛡️','W'],{lore:'Othismos',tag:'P',r:'U',hero:'ody',
 fx:s=>{cr(s).filter(c=>has(c,'p')).forEach(c=>{c.def=0;c.ta+=3;c.hfk=Object.assign(c.hfk||{},{b:G.turn})});log('Shield-Push: the Phalanx drives forward.')}});
/* new: Temple Acolyte, a cheap offering that brings its own Camp Follower */
hfNew('acol',['Temple Acolyte',1,'C',1,2,'o','When it enters, a Camp Follower joins your hand.','🕯️','W',1],{lore:'Keeper of the altar fire',tag:'O',r:'C',hero:'ody',etb:s=>hxCamp(s,'The Temple Acolyte brings a helper')});
"""
i = out.rindex("\n</script>")
out = out[:i] + "\n" + _JSHF + out[i:]
