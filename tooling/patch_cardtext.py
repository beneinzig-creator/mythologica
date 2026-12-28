# patch_cardtext (Ben, 2026-12-28): plain card text for Odysseus, Odin and Wukong.
# - no lore line in front of an effect, no text that repeats the cost, the name, the type line or the hover
# - hover boxes: no doubled offering line, no Graveyard / Attack form lines, Frenzy explained as Rage on Odin's cards,
#   shorter Wounded and Rune lines. "Permanently" stays (Ben).
# - the type line of a spell, item or modifier says what it is; Wukong's cards all say Strike, Trick or Leap
# - one wording: "opposing", "deck", "up to", "doesn't untap next turn"
# Only text changes, plus: Hearth of Ithaca no longer offers its "Stronger" upgrade, which did nothing.
# Runs after every patch that writes card text.
_JSCT = r"""
/* ===== patch_cardtext ===== */
{const T={
 dio2:'When it attacks, deal 1 damage to a random opposing army member.',
 tbull:'When it dies or is offered, draw a card and deal 1 damage to each opposing army member.',
 wpig:'When it enters, add a Peach to your hand.',
 waugury:'Your Momentum rises by 1 for each Spare Hair and Peach in your hand (up to 3).',
 wsent:'',camp:'',ox:'',sold:'',ein:'',wchamel:'',
 wwt:'Cannot be cast.',
 host:'Create a 3/3 Einherjar for every 2 of your army members that have died this fight (at least 1, up to 3). Gain 1 life for each of your army members that has died this fight (up to 6).',
 wdart:'Deal 1 damage to target opposing army member or the opponent.',
 wskin:'Add a Spare Hair to your hand.',
 wtypes:'Deal damage to target opposing army member equal to the number of different types (Strike, Trick, Leap) you have played this turn.',
 wcycle:'If you have played a Strike, a Trick and a Leap this turn (including this card), deal 4 damage to the opponent.',
 wbreath:'Your Spare Hairs deal 1 more damage.',
 wmount:"Shuffle 3 Weights of the Mountain into the opponent's deck.",
 rnaud:'The first time you are Wounded during each of your turns, gain 1 mana.',
 testudo:"This turn, your Phalanx army members in defense form can attack, keep their +2/+2 and don't tap. They return to defense form at the end of your turn.",
 cass:'When it dies or is offered, deal 3 damage to a random opposing army member.',
 thanat:'It gets +1/+1 for each army member you have offered this fight (up to +3/+3). When it dies or is offered, deal 5 damage to a random opposing army member.',
 sapper:'When it enters, destroy target opposing item or modifier.',
 plunder:'Destroy target opposing item or modifier. If they have none, deal 2 damage to target opposing army member instead. Draw a card.',
 hammer:'Destroy target opposing item or modifier.',
 wburn:'Disintegrate the top card of your deck. Deal damage to the opponent equal to its cost plus 1.',
 wheist:"Put a copy of the top card of the opponent's deck into your hand. It costs 1 less and Disintegrates.",
 wseal:"Tap target opposing army member; it doesn't untap next turn.",
 wbear:'When it enters, the opponent takes damage equal to your Momentum (up to 3).',
 wmillion:'Put Clones of the Great Sage into play until your army is full (up to 3).',
 vgate:'Each time one of your army members dies on your turn, gain 1 mana (up to 2 a turn).',
 bow:'Tap: deal 1 damage to any target.'};
 for(const k in T){D[k][6]=T[k];delete TXT[k]}
 /* type lines */
 const W={C:'Army member',I:'Quick spell',S:'Spell',E:'Modifier',A:'Item'};
 'games horde closer thermo karma dint horse push hoff roar tithe blot mimr hgod kvas vgate'.split(' ').forEach(k=>{LORE[k]=W[D[k][2]]});
 Object.assign(LORE,{wking:'Strike · Monkey King',wsix:'Trick · Mimic',wnez:'Leap · Reborn warrior',wfan:'Leap · Spell',wbreath:'Trick · Modifier',sold:'Human soldier · Token',ein:'Hero of Valhalla · Token'});
 delete UPS.hearth;
 UPS.waugury=n=>'Up to '+(3+n);
 FXD.Wounded='your Rage is '+RAGE_W+' or more. Rage goes up 1 for each life you lose (at most 9) and down '+RAGE_DECAY+" at the end of your turn; healing doesn't lower it.";
 const RUNE="one of Odin's Rune modifiers.",tx=c=>String(TXT[c.id]||D[c.id][6]||'');
 const _t=fxTidy;fxTidy=function(c,L){
  /* an army member already says what offering it gives */
  if(isC(c))for(let i=L.length-1;i>=0;i--)if(/^<b>Offer<\/b>: /.test(L[i]))L.splice(i,1);
  _t.apply(this,arguments);
  for(let i=L.length-1;i>=0;i--){const m=/^<b>([^<]+)<\/b>: /.exec(L[i]);if(!m)continue;const n=m[1],put=s=>{L[i]='<b>'+n+'</b>: '+s};
   if(n=='Graveyard'||n=='Attack form')L.splice(i,1);
   else if(n=='Frenzy'&&!/\bFrenzy: /.test(tx(c)))put('your Rage is '+RAGE_F+' or more. Battle-rage gives +3 instead of +2.');
   else if(n=='Rune')put(RUNE+(/Runes? you control/.test(tx(c))?' "Runes you control" counts yours on the battlefield.':''));
   else if(n=='Disintegrate'&&c.id=='wburn')put('removed for the rest of the fight. It never reaches your graveyard, so nothing can bring it back.');
   else if(L[i].startsWith(m[0]+n+': '))L[i]=m[0]+L[i].slice(m[0].length+n.length+2)}}}
"""
_a="if(isId(c,'horse'))L.push('Opens in '+(2-c.t)+' turn(s).')"
assert out.count(_a)==1
out=out.replace(_a,'')
_i=out.rindex('</script>')
out=out[:_i]+_JSCT+out[_i:]
print('cardtext: ok')
