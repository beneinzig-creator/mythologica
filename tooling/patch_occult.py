# patch_occult (Ben, 2026-12-29): what the Occultist's demons do in a fight, and the Open Vein. The rituals, prices, card texts and how rare he is are in
# patch_events (RIT, EVD, OCP), his painted table in places/rites.js. Test: ut101_occult.js. Runs after patch_stone.
#   ddemon Bound Demon: unchanged, in patch_events.     dhung The Hungry One: G.hgr={index in p.recs: kills} during the fight, so Undo takes a
#   kill back; written into the card for good when the fight is over (hgBurn).     dfam Blood Familiar: click it. If it could attack, it asks first.
#   dcred The Creditor: p.crD = the mana owed next turn, however it leaves for the graveyard (killed, destroyed or offered).
#   Wellspring (Ben, 2026-12-29: a named ability for later cards too) = the letter G in a card's flags: 1 mana at the start of its controller's turn.
#   dgrin The Wide Smile: holds the army member it swallowed in G.imh, like Loki's Sly Imp (drawn tucked behind it), with bf:1 = back to the battlefield.
#   dname The Nameless Thing: must eat another of your army members; nobody there: 4 life.     G.vein=1: the Open Vein.
def _oc(a,b,n=1):
    global out
    assert out.count(a)==n,('patch_occult',out.count(a),a[:90]);out=out.replace(a,b)
_oc("[/\\bopportunist\\b/i,'Opportunist',KWL.q],","[/\\bopportunist\\b/i,'Opportunist',KWL.q],[/\\bwellspring\\b/i,'Wellspring',KWL.G],")
_oc("if(on(r.iu))return true;const s=r.own==dfSd(G.p)?G.p:G.e;const c=r.c;","if(on(r.iu))return true;const s=r.own==dfSd(G.p)?G.p:G.e;const c=r.c;if(r.bf){grinBack(s,c);return false}")
_oc("imHeld(c).forEach(a=>L.push(","imHeld(c).forEach(a=>L.push(isId(c,'dgrin')?'<b>Swallowed '+D[a.id][0]+'</b>: it returns to the battlefield when this army member leaves.':")
# no Skip while the Nameless Thing waits to be fed
_oc("""b='<button class="b" data-b="pskip">Skip</button><button class="b" data-b="end">End turn</button>'""","""b=G.pend=='dname'?'':'<button class="b" data-b="pskip">Skip</button><button class="b" data-b="end">End turn</button>'""")
_oc("const bury=(s,c)=>{if(c.burn)return;","const bury=(s,c)=>{if(c.burn)return;crDebt(s,c);")
_oc("evZone=()=>G.tpw=='names'?G.p.gy:","evZone=()=>G.tpw=='fam'?G.p.bf:G.tpw=='names'?G.p.gy:")
_oc("function pendM(P){const m=(P&&P.m)||'Choose a target.';","function pendM(P){const m=(P&&P.m)||'Choose a target.';if(P&&P===PEND.dname)return m;")
# nobody else there to eat
_oc("G.msg=pendM(P)}}else ETB[c.id]","G.msg=pendM(P)}else if(c.id=='dname')ETB.dname(p)}else ETB[c.id]")
_JSOC=r"""
/* ===== patch_occult: the Occultist's demons, and the Open Vein ===== */
/* a line of its own on the painted table's ledger (table.js, record): G.ln=[[id,side,text]] */
let ledN=0;function ledNote(s,t){if(!G)return;(G.ln=G.ln||[]).push([++ledN,s===G.p?'p':'e',t]);if(G.ln.length>30)G.ln.shift()}
/* The Hungry One */
const hgKey=c=>c&&c.rec&&G.p&&G.p.recs?G.p.recs.indexOf(c.rec):-1;
function hgSet(c){const i=hgKey(c);if(i<0)return;const n=(G.hgr||{})[i]||0,d=D.dhung;c.a=d[3]+c.rec.a+2*n;c.d=d[4]+c.rec.d+n}
function hgFeed(s,c,n){const i=s===G.p?hgKey(c):-1;if(i<0){c.a+=2*n;c.d+=n}else{(G.hgr=G.hgr||{})[i]=(G.hgr[i]||0)+n;hgSet(c)}ledNote(s,'The Hungry One grows: +'+2*n+'/+'+n);log('The Hungry One feeds: +'+2*n+'/+'+n+' for the rest of the journey.')}
function hgBurn(){if(!G||!G.hgr||!G.p||!G.p.recs)return;const H=G.hgr;G.hgr=0;for(const i in H){const r=G.p.recs[i];if(r&&r.id=='dhung'){r.a+=2*H[i];r.d+=H[i]}}}
/* sent back to the hand or drawn again, it is still as big as it has become */
{const _s=sweep;sweep=function(){const r=_s.apply(this,arguments);if(G&&G.hgr&&G.p)for(const z of['hand','deck','gy'])for(const c of G.p[z])if(c.id=='dhung')hgSet(c);return r}}
{const _e=enter;enter=function(s,c){if(c&&c.id=='dhung'&&G&&G.hgr&&s===G.p)hgSet(c);return _e.apply(this,arguments)}}
/* Wellspring */
KWT.G='Wellspring.';KWL.G='Wellspring: at the start of your turn, gain 1 mana.';NMK.G=GLN.G='Wellspring';
/* The Creditor */
function crDebt(s,c){if(G&&s&&isId(c,'dcred')&&c.eT!=null&&!c.crP){c.crP=1;s.crD=(s.crD||0)+2;ledNote(s,'The Creditor is dead: 2 less mana next turn');log('The Creditor is dead, and the debt comes due: 2 less mana next turn.')}}
{const _u=upkeep;upkeep=function(s){const r=_u.apply(this,arguments),n=s.bf.filter(x=>has(x,'G')).length;if(n){s.mana+=n;ledNote(s,'Wellspring gives '+n+' mana');log('Wellspring: '+(s===G.p?'you gain ':'your opponent gains ')+n+' mana.')}if(s.crD){const q=Math.min(s.mana,s.crD);s.crD=0;s.mana-=q;ledNote(s,'The Creditor\'s debt: '+q+' less mana');log('You pay the Creditor: '+q+' less mana.')}return r}}
/* The Nameless Thing */
PEND.dname={who:'p',ok:(T,c)=>isC(T)&&T!==c,fn:T=>destroyIt(G.p,T),has:(s,o,c)=>cr(s).some(x=>x!==c),m:'The Nameless Thing is hungry: click another of your army members. It will be destroyed.'};
ETB.dname=s=>{s.life-=4;log('The Nameless Thing finds nobody else to eat: you lose 4 life.')};
/* The Wide Smile. It cannot swallow one part of the Beast of Act III: that is one body */
{const ok=T=>isC(T)&&!has(T,'w')&&!A3ONE.includes(T.id);PEND.dgrin={who:'e',ok,has:(s,o)=>cr(o).some(ok),fn:T=>{const s=sideOf(T);if(!s||!G.pc)return;s.bf.splice(s.bf.indexOf(T),1);(G.imh=G.imh||[]).push({iu:G.pc.u,c:T,own:dfSd(s),bf:1});try{amFall()}catch(e){}ledNote(G.p,'The Wide Smile swallows '+D[T.id][0]);log('The Wide Smile swallows '+D[T.id][0]+'.')},m:'The Wide Smile opens: click an opposing army member to swallow it.'}}
/* what was swallowed comes back unhurt; with a full army it goes to its owner's hand, or the graveyard */
function grinBack(s,c){Object.assign(c,{dmg:0,tap:0,def:0,att:0,sw:0,ta:0,td:0,vn:0,frz:0,forced:0});const nm=D[c.id][0];log('The Wide Smile is gone: '+nm+' returns.');if(cr(s).length<AM())enter(s,c);else if(s.hand.length<10){s.hand.push(c);ledNote(s,nm+' returns to the hand')}else s.gy.push(c)}
/* The Blood Familiar */
function famUse(c){const p=G.p;c.tap=1;G.sel=G.sel.filter(u=>u!=c.u);G.e.life-=1;log('The Blood Familiar drinks: '+G.e.nm+' loses 1 life, and you draw a card.');draw(p,1);sweep();chk();render()}
let famGo=0;
{const _h=hd0;hd0=function(z){const m=/^p:(.+)$/.exec(z||'');if(m&&!famGo&&G&&G.p&&G.e&&G.phase=='main'&&!G.mode&&!G.pend&&!G.hq&&!G.rv&&!evAsks()){const c=G.p.bf.find(x=>x.u==m[1]);
  if(c&&c.id=='dfam'&&!c.tap&&!G.sel.includes(c.u)){if(canAtk(c)&&!G.atkd){G.tpw='fam';G.tpn=1;G.tpk=[c.u];return render()}return famUse(c)}}return _h.apply(this,arguments)}}
{const _b=bt0;bt0=function(b){if(G&&G.pend=='dname'&&(b=='pskip'||b=='end'))return msg('The Nameless Thing will not wait. Choose who it eats.');
 if(G&&G.tpw=='fam'&&evAsks()){if(!/^fam[012]$/.test(b))return;const c=evZone().find(x=>x.u==G.tpk[0]);G.tpk=0;G.tpw='';if(b=='fam0')return famUse(c);if(b=='fam1'){famGo=1;try{return hd0('p:'+c.u)}finally{famGo=0}}return render()}return _b.apply(this,arguments)}}
{const _m=evMapHtml;evMapHtml=function(){if(G.tpw!='fam')return _m.apply(this,arguments);const c=evZone().find(x=>x.u==G.tpk[0]);
 return `<div class="ov rmv mkov evmap scov"><div class="ovb"><div class="ovt">The Blood Familiar</div><div class="lib"><div class="rmw mkw">${c?card(c,'v:0'):''}</div></div><div class="dsub">What should it do this turn?</div><div class="scbs"><button class="scb" data-b="fam0">Drink and draw</button><button class="scb" data-b="fam1">Attack</button><button class="scb" data-b="fam2">Not yet</button></div></div></div>`}}
/* The Open Vein: with the opening cards. It never kills */
{const _d=ftDeal;ftDeal=function(){const r=_d.apply(this,arguments);if(G.vein&&!G.tut){const p=G.p,n=Math.min(2,p.life-1);if(n>0)p.life-=n;draw(p,2);ledNote(p,'The open vein: '+Math.max(0,n)+' life lost, 2 extra cards');log('The open vein: you lose '+Math.max(0,n)+' life and draw 2 extra cards.')}return r}}
{const _f=fight;fight=function(){hgBurn();if(G){G.ln=[];if(G.p)G.p.crD=0}return _f.apply(this,arguments)}}
{const _r=render;render=function(){if(G&&G.hgr&&!['main','blockP','dmgP','enemy','lost'].includes(G.phase))hgBurn();return _r.apply(this,arguments)}}
"""
assert '</script' not in _JSOC
_i=out.rfind('</script>');assert _i>0
out=out[:_i]+_JSOC+out[_i:]
