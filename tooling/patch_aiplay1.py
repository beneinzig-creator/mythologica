# patch_aiplay1 (AI playtest batch 1, 2026-12-06; Ben's calls the same day)
# - Offering counts as dying, for every hero and opponent.
# - The Offer button shows the mana you actually get (altar included) as "+N".
# - No opponent starts a fight below 6 life (Act I) or 12 life (Acts II and III). Fenrir's Brood had 2.
# - Enemy spells never actually grew in later fights, so "(more in later fights)" is removed: the printed number is the real one.
# - The battle lesson (Army and battle) now covers one combat per turn, flyers, and tapped enemies.
# - Text fixes: winter counter, Iron Fan, Rune defined, "Asleep" on the prestige screen, the clock on end screens,
#   a one-line rule on the boss choice screen, and log lines when Rage drops.
# - Eir the Healer and Skaldic Bard heal without lowering Rage.

# --- life floor, after every other adjustment (ramp, elite extra, per-foe and per-hero tweaks) ---
_oc("if(ca)scaleEnemy(G.e,ca)}p.deck=sh(", "if(ca)scaleEnemy(G.e,ca);const lf=(G.a2||G.a3)?12:6;if(G.e.life<lf){G.e.max+=lf-G.e.life;G.e.life=lf}}p.deck=sh(")

# --- Offer button and hover show the real amount ---
_oc("""title="Offer for ${sv(c)} mana">${ARTF[c.id]?OBI:'💀'}${sv(c)}</b>""", """title="Offer for ${ofv(c)} mana">${ARTF[c.id]?OBI:'💀'}${ofv(c)}</b>""")
_oc("L.push('Offering it gives '+sv(c)+' mana.');", "L.push('Offering it gives '+ofv(c)+' mana. Offering counts as dying.');")

# --- enemy spells: the number on the card is the real one ---
out = out.replace(" (more in later fights)", "")

# --- winter counter: the winter goes to 2 at most ---
_oc("s.winter=Math.min(3,s.winter)-1;log('The witch falls: the winter eases ('+s.winter+' of 3).')", "s.winter=Math.min(2,s.winter)-1;log('The witch falls: the winter eases ('+s.winter+' of 2).')")

# --- Iron Fan: say when it blows, and that it reads printed cost ---
_oc("t:'Ward. Every other turn (on their first, third, fifth…), the fan blows away your most expensive army member that costs 4 or more, 84,000 li away: three cards down in your deck.',",
    "t:'Ward. On her first turn with the fan in play, and every other turn after that, it blows away your army member with the highest printed cost, if that is 4 or more: 84,000 li away, three cards down in your deck.',")
_oc('"ifan": "Ward. On your first, third, fifth… turn, the fan blows away your opponent\'s most expensive army member that costs 4 or more: three cards down in their deck."',
    '"ifan": "Ward. On her first turn with the fan in play, and every other turn after that, it blows away your army member with the highest printed cost, if that is 4 or more: three cards down in your deck."')

# --- temporary health (Blood Oath etc.) wearing off keeps earlier damage instead of healing it; it still can't kill ---
_oc("if(c.td>0){const rem=th(c)-c.dmg;c.ta=c.td=0;if(rem>0)c.dmg=Math.max(0,th(c)-rem)}", "if(c.td>0){const rem=th(c)-c.dmg;c.ta=c.td=0;if(rem>0)c.dmg=Math.max(0,Math.min(c.dmg,th(c)-1))}")

# --- Cobweb: the old "your strongest attacker doesn't untap" hook outlived its text (silk replaced it) ---
_oc("function webHook(c){if(!c||c.side!='p'||!G.e.bf.some(x=>isId(x,'cweb')))return;", "function webHook(c){return;if(!c||c.side!='p'||!G.e.bf.some(x=>isId(x,'cweb')))return;")

# --- Shift-click inspects a card (Ben, 2026-12-07): it stays open while Shift is held and closes when Shift is released; Shift-clicking another card switches to it ---
_oc("addEventListener('pointerdown',e=>{if(e.button>0)return;const c=find(e.target);if(!c)return;",
    "let stk=false;const kill1=()=>{const k=ev=>{ev.stopPropagation();ev.preventDefault()};addEventListener('click',k,true);setTimeout(()=>removeEventListener('click',k,true),350)};const unstk=()=>{if(stk){stk=false;hide();shown=false}};addEventListener('keyup',e=>{if(e.key=='Shift')unstk()},true);addEventListener('keydown',e=>{if(e.key=='Escape')unstk()},true);addEventListener('blur',unstk);addEventListener('pointerdown',e=>{if(stk&&!e.shiftKey){unstk();kill1();e.stopPropagation();e.preventDefault();return}if(e.button>0)return;const c=find(e.target);if(!c){if(stk){kill1();e.stopPropagation();e.preventDefault()}return}if(e.shiftKey){clearTimeout(tm);tm=0;show(c);stk=true;kill1();e.stopPropagation();e.preventDefault();return}")
_oc("const end=()=>{const was=shown;hide();shown=false;", "const end=()=>{if(stk)return;const was=shown;hide();shown=false;")

# --- prestige screen: winners are awake ---
_oc("G.phase='kleos';G.msg='Victory! Surviving", "cr(G.p).forEach(c=>{c.tap=0;c.frz=0});G.phase='kleos';G.msg='Victory! Surviving")

# --- the clock badge doesn't show on win/loss screens ---
_oc("function clkBadge(){if(!clkOn()||", "function clkBadge(){if(!clkOn()||['victory','kleos','lost'].includes(G.phase)||")

# --- boss choice: one line on how each guardian fights (its trump card) ---
_oc("""<div class="lr">${b.lore}</div><button class="b" data-b="bpick""", """${b.trump&&D[b.trump]?`<div class="dsub" style="opacity:.95;margin:4px 0"><b>${D[b.trump][0]}:</b> ${(typeof TXT!='undefined'&&TXT[b.trump])||D[b.trump][6]}</div>`:''}<div class="lr">${b.lore}</div><button class="b" data-b="bpick""")

# --- battle lesson: one combat per turn, tapped enemies, flyers ---
_oc("S.info('The Sailor is tired: army members can\\'t attack the turn they arrive unless they have Charge.'),",
    "S.info('The Sailor is tired: army members can\\'t attack the turn they arrive unless they have Charge.'),\n S.info('You get <b>one combat per turn</b>: choose all your attackers first, then resolve. After that nothing else can attack this turn, not even an army member with Charge that you play afterward.'),")
_oc("S.info('Your Spearman held. <b>Damage stays</b>",
    "S.info('The Brute attacked, so it stays <b>tapped</b> (turned sideways) until its next turn. Tapped army members <b>can\\'t block</b>. Your attackers can also <b>target</b> a tapped enemy: select an attacker, then click the tapped enemy, and it hits that army member instead of their life.','.fe .cd'),\n S.info('Your Spearman held. <b>Damage stays</b>")
_oc("S.play('thess','Play <b>Thessalian Rider</b> (Charge).'),",
    "S.play('thess','Play <b>Thessalian Rider</b> (Charge).'),\n S.info('One more rule: an army member with <b>Flying</b> can only be blocked by other flyers. Check an enemy\\'s keywords before you plan your blocks.'),")

i = out.rindex("\n</script>")
out = out[:i] + r"""
/* ===== playtest batch 1 (patch_aiplay1) ===== */
const ofv=c=>sv(c)+(((G&&sideOf(c))||(G&&G.p)||{bf:[]}).bf.some(x=>isId(x,'altar'))?1:0);
/* Offering counts as dying (Ben, 2026-12-06): after the offer's own effects, run the same death triggers as sweep().
   Cards that already said "dies or is offered" keep one trigger, not two. Sacred cattle keep their printed exception
   ("unless its owner offers it"). */
const OFFD=['argus','cass','thanat','tbull','mino','sphinx','cerb','augur','cow','bull'];
{const _o=offer;offer=function(s,c){
  const F0=c&&FOE[c.id],sac=F0&&F0.die&&F0.sac;if(sac)F0.sac=null;
  let r;try{r=_o.apply(this,arguments)}finally{if(sac)F0.sac=sac}
  try{if(G&&G.e&&c&&isC(c)&&!s.bf.includes(c)){
    const n=s.bf.filter(x=>isId(x,'pit')).length;if(n){oppOf(s).life-=n;log('The Pit of the Dead strikes for '+n+'.')}
    try{onDie(s,c)}catch(e){}
    const Q=[];const t=!OFFD.includes(c.id)&&DEATH[c.id];if(t)Q.push(t);(c.wr||[]).forEach(w=>{const t2=DEATH[w];if(t2)Q.push(t2)});
    Q.sort((x,y)=>x.p-y.p).forEach(q=>q.fn(s,oppOf(s),c));
    sweep()}}catch(e){try{console.warn('offer-dies',e)}catch(_){}}
  return r}}
/* Rage: say when it drops (Odin only) */
if(typeof rgSync=='function'){const _r=rgSync;rgSync=function(p){const b=p&&p.rage,healed=p&&p.rl!=null&&p.life>p.rl;const r=_r.apply(this,arguments);
  try{if(p&&G&&p===G.p&&G.ch=='odin'&&healed&&b!=null&&p.rage<b)log('Healing lowers your Rage to '+p.rage+'.')}catch(e){}return r}}
{const _u=upkeep;upkeep=function(s,o){let b=null;try{if(s&&G&&s===G.p&&G.ch=='odin'&&typeof rgSync=='function'){rgSync(s);b=s.rage||0}}catch(e){}
  const r=_u.apply(this,arguments);
  try{if(b!=null){rgSync(s);const a=s.rage||0;if(a<b)log('Your Rage fades to '+a+': life you lost before your last turn no longer counts.')}}catch(e){}return r}}
/* Rage-safe heals: bigger heals that don't lower Rage */
if(D.eir){DEATH.eir={p:1,fn:s=>{s.life+=hcap(s,4)}};D.eir[6]='When it dies, gain 4 life (this doesn\'t lower your Rage).';if(typeof TXT!='undefined'&&TXT.eir)TXT.eir=D.eir[6]}
if(D.skal){ETB.skal=s=>{s.life+=hcap(s,3)};D.skal[6]='When it enters, gain 3 life (this doesn\'t lower your Rage).';if(typeof TXT!='undefined'&&TXT.skal)TXT.skal=D.skal[6]}
/* Opponents that stalled holding 3-cost cards with 2 mana (sims: 13-27% of their turns): their 3-drops cost 2 and lose 2 points of stats (softened after the first sims made Odysseus's Act I too hard).
   Ben, 2026-12-07: fix the opponents' builds, not the core rules. Data: tooling/bal/enemy_tuning.md */
[['brute',2,2,4],['cave',2,2,4],['bcap',2,3,3],['setst',2,2,2],['lamp',2,2,2],['apcoil',2,2,3],['skinw',2,3,3],['phguard',2,1,3],['siren',2,3,2]].forEach(([id,c,a,h])=>{if(D[id]){D[id][1]=c;D[id][3]=a;D[id][4]=h}});
/* Rune, defined in the hover */
if(typeof GLX!='undefined')GLX.push([/\brunes?\b/i,'Rune','a card with Carve. It can be an item, a modifier or a spell. "Runes you control" counts your items and modifiers with Carve on the battlefield.']);
""" + out[i:]
