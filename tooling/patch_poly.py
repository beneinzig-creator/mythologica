# patch_poly (Ben, 2026-12-19): Polyphemus becomes Odysseus's item fight. Heavy bodies walk through you.
# - Cave Mouth (opening card): your army members with 4 or more power have Bulldoze (was: power 1 or less can't attack)
# - Great Olive Club: an item, 1 to play, 1 to equip, +2 power. Two copies. A 2-power Cave Dweller with a Club is a
#   4-power Bulldozer, so the payoff shows off equipping (was: one 3-mana item, power 3+ have Bulldoze)
# - Cheese Racks (new): 0 mana, gain 2 mana. Two copies (Ben: spreads the luck better than one 3-mana copy)
# - Cyclops Scout: 1 mana 3/2, draws a card when it enters (was 2 mana 4/3 Ruthless that ate a 1-power unit)
# - Cyclops Elder: 3 mana 4/2 Resilient, draws two cards when it enters (Ben: moves the deck along toward Polyphemus)
# - Polyphemus: 5 mana 7/9, attacks each turn; no Ruthless, no Bulldoze keyword (the Cave gives it), no boulder rule
# - Boulder Hurl costs 2
# - a Boulder Hurl swapped for a second Cyclops Elder (Ben, Dec 20: dig for Sheep and Polyphemus)
# - his opening hand always has a Flock Sheep (Ben, Dec 20)
# - Flock Sheep cost 0 (Ben, Dec 20): Polyphemus is reached more often; Odysseus Act I 79% -> 66%
# - Cyclops Brute offers for 2 (was 3)
# - the "Cyclops" keyword is gone; Cave Dweller is just Phalanx
# - hover: "Defense form: ... Phalanx: +2 power." repeated the Phalanx line under it; the repeat is gone
def _pr(a,b,n=1):
    global out
    assert out.count(a)==n,(a[:60],out.count(a))
    out=out.replace(a,b)
_pr("(k=='b'&&own(c,'club')&&pwr(c)>=3)","(k=='b'&&own(c,'mouth')&&pwr(c)>=4)")
_pr("&&!(o&&o.bf.some(x=>isId(x,'mouth'))&&pw(c)<=1)","")
_pr("e.bf.some(x=>isId(x,'poly')&&!x.tap))L=e.life","false)L=e.life")
_pr("+(has(c,'p')?' Phalanx: +2 power.':'')","")
_PO_JS=r"""
/* ---- patch_poly ---- */
D.club=['Great Olive Club',1,'A',0,0,'','Equip ◆1: the army member wearing it gets +2 power.','🏏','R'];LORE.club='Item';AMU.club={eq:1,p:2};
D.cheese=['Cheese Racks',0,'S',0,0,'','Gain 2 mana.','🧀','R'];LORE.cheese='Spell';
F('cheese',{c:0,t:D.cheese[6],ai:(s,o,c)=>aiBuys(s,c,s.mana+2)?{s:30}:null,fx:s=>{s.mana+=2;log(s.nm+' raid the cheese racks: +2 mana.')}});
F('mouth',{t:'Your army members with 4 or more power have Bulldoze.'});
F('cscout',{c:1,a:3,h:2,f:'',tag:'',t:'When it enters, draw a card.',etb:s=>draw(s,1)});
F('cave',{f:'p',tag:'',t:'Phalanx. When it enters, your opponent\'s strongest army member is tapped and doesn\'t untap next turn.',etb:(s,o)=>{const t=fTop(cr(o));if(t)fTap(t,1)}});
F('brute',{f:'r',tag:'',t:'Ruthless. When it enters, your opponent\'s two weakest army members take 1 damage each.',etb:(s,o)=>{cr(o).slice().sort((a,b)=>ev(a)-ev(b)).slice(0,2).forEach(x=>{x.dmg+=1})}});
F('elder',{c:3,a:4,h:2,f:'z',tag:'',t:'Resilient. When it enters, draw two cards.',etb:s=>draw(s,2)});
D.elder[9]=3;D.brute[9]=2;
F('poly',{c:5,a:7,h:9,f:'',tag:'',t:'Attacks each turn if able.'});
D.hurl[1]=2;
/* Ben, Dec 20: Flock Sheep cost 0 to get the engine going (Odysseus Act I sims: 79% -> 66% player wins) */
D.sheep[1]=0;if(FOE.sheep)FOE.sheep.c=0;
Object.assign(LB.cards,{cheese:"The cave was stacked with racks of cheese and pens of lambs. His men begged Odysseus to take the cheese and run.",
 mouth:"Whatever walks out of this cave is big enough to walk through whatever stands in its way."});
DK('Polyphemus',{d:'sheep:4,cscout:2,cave,brute:2,elder:2,poly:2,hurl,club:2,cheese:2',hint:'His army members with 4 or more power have Bulldoze, and his Clubs get them there. Kill what wears a Club.'});
/* Ben, Dec 20: the Sheep are his engine, so his opening hand always has a Flock Sheep: if none was drawn, one comes
   from his deck in place of a card that goes back to a random spot in the deck */
{const _s=startHand;startHand=function(f){const r=_s.apply(this,arguments);try{const e=G.e;if(f&&f.mt=='mouth'&&!G.boss&&!e.hand.some(x=>isId(x,'sheep'))){
 const i=e.deck.findIndex(x=>isId(x,'sheep'));const h=e.hand.findIndex(x=>!isId(x,'mouth'));if(i>=0&&h>=0){const sh=e.deck.splice(i,1)[0],back=e.hand.splice(h,1,sh)[0];e.deck.splice(Math.random()*(e.deck.length+1)|0,0,back)}}}catch(x){}return r}}
/* AI: a Club goes to whoever it pushes to 4 power (Bulldoze), else to the strongest; one Club each */
function polyClubs(e){if(!e||!e.bf)return 0;let n=0;
 for(const a of e.bf.filter(x=>isId(x,'club')&&!x.on)){const q=eqCost(a,e);if(e.mana<q)break;
  const L=cr(e).filter(x=>!amOf(x).some(y=>isId(y,'club'))&&!has(x,'k'));if(!L.length)break;
  const t=L.filter(x=>pwr(x)<4&&pwr(x)+2>=4).sort((x,y)=>ev(y)-ev(x))[0]||L.sort((x,y)=>ev(y)-ev(x))[0];
  if(thWear(a,t,e))break;n++}return n}
{const _w=thEnemyWear;thEnemyWear=function(e,early){let n=_w.apply(this,arguments)||0;try{n+=polyClubs(e)}catch(x){}return n}}
{const _p=planScore;planScore=function(c){try{if(isId(c,'club')&&G.e.hand.includes(c)){const e=G.e,free=e.bf.filter(x=>isId(x,'club')&&!x.on).length,
  L=cr(e).filter(x=>!amOf(x).some(y=>isId(y,'club'))).length;if(free>=L)return null;return{s:L?7:2}}}catch(x){}return _p.apply(this,arguments)}}
/* AI game plan (Ben): T1 a Brute; T2 a Club, equipped at once, then attack (no summoning sickness on items, so it
   catches you off guard); Sheep for pressure; the Elder draws; then eat the Cheese Racks, and offer Sheep, then spent Scouts, then the Elder, to
   bring Polyphemus out around turn 4 (Ben: the Elder is never the first to go). */
AIDK.mouth={d:1.5,k:.4,l:.8,fod:['sheep','cscout','elder','cave','brute'],want:e=>['poly']};
const polyClubTarget=e=>cr(e).some(x=>!x.sick&&!x.tap&&!has(x,'k')&&!amOf(x).some(y=>isId(y,'club')));
{const _p=planScore;planScore=function(c){const r=_p.apply(this,arguments);try{const e=G.e;if(isId(c,'club')&&e.hand.includes(c)&&r&&e.mana>=2&&polyClubTarget(e))return{s:45}}catch(x){}return r}}
{const _r=aiRush;aiRush=function(e){try{if(e===G.e&&!G.boss&&aiTr(e)=='mouth'){const P=e.hand.find(x=>isId(x,'poly')),Ch=e.hand.find(x=>isId(x,'cheese'));
 if(P&&Ch&&cost(P)>e.mana&&cr(e).length<AM()){const C=AIDK.mouth,fv=cr(e).filter(x=>C.fod.includes(x.id)&&!x.risen&&aiSpare(C,x)).reduce((n,x)=>n+sv(x),0);
  if(e.mana+2+fv>=cost(P)){e.hand=e.hand.filter(x=>x!==Ch);log(e.nm+' plays '+D.cheese[0]+'.');FX.cheese(e,G.p);bury(e,Ch);return 1}}}}catch(x){}return _r.apply(this,arguments)}}
{const _g=ffGrow;ffGrow=function(e,pl){const r=_g.apply(this,arguments);try{if(e===G.e&&isId(pl,'club'))polyClubs(e)}catch(x){}return r}}

/* Ben, Dec 20: every opening card has Ward. These three were the exceptions (kept in patch_poly so it runs after Cave Mouth is redefined; Song and Cave Mouth date from before the
   rule), so the Trojan Sapper or Volund could destroy them and switch off the whole fight's plan. */
for(const k of ['canto','mouth','blackship']){if(!D[k])continue;if(!/w/.test(D[k][5]))D[k][5]+='w';
 const W=t=>t&&!/^Ward\./.test(t)?'Ward. '+t:t;D[k][6]=W(D[k][6]);if(FOE[k]&&FOE[k].t)FOE[k].t=W(FOE[k].t);if(typeof TXT!='undefined'&&TXT[k])TXT[k]=W(TXT[k])}
if(typeof TXT!='undefined'&&TXT.mouth)TXT.mouth=FOE.mouth&&FOE.mouth.t||D.mouth[6];
"""
_i=out.rfind('</script>')
assert _i>0
out=out[:_i]+_PO_JS+out[_i:]
