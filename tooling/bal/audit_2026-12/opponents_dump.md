
# Odysseus

## The Lotus-Eaters
*Regular 1 · Odysseus's realm · base life 16 · AI playbook: yes*
Hint: Your sleeping crew forget the way home; attack to drag them back to the ships
Opening card: **Lotus Haze** (lhz) x1 · 1 mana · modifier · Ward.
  Ward. The lotus haze: the first army member you play each turn enters tapped.
- **Drowsy Islander** (isl) x3 · 1 mana · army · 2/3 · Opportunist.
  Opportunist. When it enters, your opponent's weakest untapped army member is tapped and doesn't untap next turn.
    etb: (s,o)=>{const t=fLow(cr(o).filter(x=>!x.tap));if(t){fTap(t,1);log(fNm(t)+' tastes the lotus and falls asleep.')}}
- **Lotus-Eater** (lot) x2 · 2 mana · army · 3/4 · Ruthless. Opportunist.
  Ruthless. Opportunist. Forgetting the way home: when it deals combat damage to you, a random card in your hand is forgotten and shuffled back into your deck.
    hit: (s,o)=>{const x=fRnd(o.hand);if(x){o.hand=o.hand.filter(y=>y!==x);o.deck.splice(Math.random()*(o.deck.length+1)|0,0,x);log('You forget '+fNm(x)+': it is lost somewhere in your deck.')}}
- **Poppy Dart-Thrower** (lbow) x2 · 2 mana · army · 1/4 · Range.
  Range. When it enters, your opponent's strongest untapped army member is tapped and doesn't untap next turn.
    etb: (s,o)=>{const t=fTop(fTg(o).filter(x=>!x.tap));if(t)fTap(t,1)}
- **Hypnotic Sip** (sip) x2 · 1 mana · quick spell
  Tap target opposing army member; it doesn't untap next turn.
- **Slumber Reaper** (reaper) x2 · 2 mana · army · 3/4 · Siege. Opportunist.
  Siege. Opportunist. It keeps the sleepers asleep: an army member it deals combat damage to doesn't untap next turn.
    dmgOut: (c,n,t)=>{if(t&&n>0&&sideOf(t)!==sideOf(c))t.frz=Math.max(t.frz||0,1);return 0}
- **Drowsy Titan** (titan) x2 · 3 mana · army · 3/6 · Opportunist.
  Opportunist. It skips its next untap after attacking. At the end of your opponent's turn, they lose 1 life for each of their tapped army members that didn't attack (at most 3).
    oend: (s,o)=>{const n=Math.min(3,fSleepers(o).length);if(n)fHurt(o,n,'Your sleeping crew forget the way home. ')}
- **Dreamless Sleep** (dream) x2 · 3 mana · spell
  Tap all opposing army members. They don't untap next turn.
- **Lotus Garden** (garden) x1 · 2 mana · modifier
  Your Opportunist army members get +1/+1.
- **Lotus Harvest** (lharv) x3 · 0 mana · spell
  Gain 1 mana for each tapped opposing army member (at most 3).
    ai: (s,o,c)=>{const n=oeTapN(o);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null}
    fx: (s,o)=>{const n=oeTapN(o);s.mana+=n;log(s.nm+' harvest the lotus: +'+n+' mana.')}

## The Sirens
*Regular 2 · Odysseus's realm · base life 17 · AI playbook: yes*
Hint: The song draws you in; sail past without attacking and the Sirens die
Opening card: **Song of the Sirens** (canto) x1 · 1 mana · modifier
  Opposing army members can't switch to defense form.
- **Siren Scout** (scout) x3 · 1 mana · army · 2/2 · Flying.
  Flying. When it enters, your weakest army member hears the song and must attack on your next turn.
    etb: (s,o)=>{const t=fLow(cr(o).filter(x=>!has(x,'k')));if(t){t.forced=1;t.def=0;log(fNm(t)+' is drawn by the song.')}}
- **Song-Caller** (song) x3 · 2 mana · army · 3/3 · Flying.
  Flying. A song of everything that will happen: when it enters, they draw a card.
    etb: s=>draw(s,1)
- **Siren of Anthemoessa** (siren) x3 · 2 mana · army · 3/3 · Flying.
  Flying. The Sirens die if someone passes them by: at the start of their turn, if you did not attack on your last turn, it takes 2 damage.
    up: (s,o,c)=>{if(!cr(o).some(x=>x.lastAtk===G.turn)){c.dmg+=2;log('You sail past unmoved: the Siren falters.')}}
- **Moray Eel** (eel) x1 · 2 mana · army · 2/3 · Venomous. Can only defend.
  Venomous. Can only defend: it waits among the rocks below the meadow of bones.
- **Lyre of the Deep** (lyre) x1 · 3 mana · item
  Your flying army members have Draining.
- **Chorus of the Deep** (skies) x1 · 2 mana · modifier
  Your flying army members get +1 power.
- **Jagged Shoal** (shoal) x1 · 2 mana · modifier
  Non-flying attackers deal 1 damage to their controller.
- **Enthralling Melody** (melody) x1 · 2 mana · spell
  Target opposing army member switches to attack form and must attack next turn.
- **Lure of the Deep** (lure) x1 · 2 mana · spell
  Target opposing army member gets -2/-2.
- **Dirge of the Deep** (dirge) x1 · 4 mana · spell
  Deal damage to your opponent equal to the total power of your flying army members.
- **Shipwreck Salvage** (wreck) x2 · 0 mana · spell
  Gain 1 mana for each opposing army member that attacked on their last turn (at most 3).
    ai: (s,o,c)=>{const n=oeAttN(o);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null}
    fx: (s,o)=>{const n=oeAttN(o);s.mana+=n;log(s.nm+' salvage the wrecks: +'+n+' mana.')}

## Polyphemus
*Regular 3 · Odysseus's realm · base life 11 · AI playbook: yes*
Hint: While Polyphemus sits untapped in his cave, your blows can't reach them. Strike after he goes out to attack, or kill him
Opening card: **Cave Mouth** (mouth) x1 · 1 mana · modifier
  Army members with power 1 or less can't attack.
- **Flock Sheep** (sheep) x4 · 1 mana · army · 1/3
  His flock: when it dies, its controller gains 2 life.
    die: s=>{s.life+=2}
- **Cyclops Scout** (cscout) x2 · 2 mana · army · 4/3 · Ruthless. g
  Ruthless. Cyclops. Lawless: when it enters, it eats one of your army members with power 1 or less.
    etb: (s,o)=>{const t=fLow(cr(o).filter(x=>pw(x)<=1&&!has(x,'w')));if(t){fDestroy(t);log('A Cyclops snatches up '+fNm(t)+'.')}}
- **Cave Dweller** (cave) x1 · 2 mana · army · 2/4 · Phalanx. g
  Phalanx. Cyclops. It rolls the boulder across the cave mouth: when it enters, your strongest army member is shut in (tapped, doesn't untap next turn).
    etb: (s,o)=>{const t=fTop(cr(o));if(t)fTap(t,1)}
- **Cyclops Brute** (brute) x2 · 2 mana · army · 2/4 · Ruthless. g
  Ruthless. Cyclops. He eats men two at a time: when it enters, your two weakest army members take 1 damage each.
    etb: (s,o)=>{cr(o).slice().sort((a,b)=>ev(a)-ev(b)).slice(0,2).forEach(x=>{x.dmg+=1})}
- **Cyclops Elder** (elder) x1 · 4 mana · army · 5/6 · Resilient. g
  Resilient. Cyclops. He prays to his father: when it dies, Poseidon's curse strikes you for 3.
    die: (s,o)=>fHurt(o,3,'Poseidon hears the Cyclops. ')
- **Polyphemus** (poly) x2 · 4 mana · army · 6/9 · Ruthless. Bulldoze. g
  Attacks each turn if able. The boulder: while it is untapped, opposing army members deal no combat damage to you.
- **Boulder Hurl** (hurl) x2 · 3 mana · spell
  Deal 4 damage to target army member.
- **Great Olive Club** (club) x1 · 3 mana · item
  Your army members with power 3 or more have Bulldoze.

## The Shades of Hades
*Regular 4 · Odysseus's realm · base life 15 · AI playbook: yes*
Hint: Every death fills the blood pit; the shades that drink grow strong and speak. Keep the pit dry
Opening card: **The Hungry Dead** (hdead) x1 · 1 mana · modifier · Ward.
  Ward. Whenever any army member dies, a drop of blood falls into the pit (at most 4). Whenever one of your Shades enters, it drinks a drop if there is one: +1/+1, and it speaks.
    allyDie: s=>fBleed(s)
    oppDie: s=>fBleed(s)
    allyEnter: (s,o,c,x)=>{if(x!==c)fDrink(s,x)}
- **Restless Shade** (shade1) x4 · 1 mana · army · 2/2 · e
  Restless: the first time it dies, it returns to your hand.
- **Mourning Shade** (mourner) x4 · 2 mana · army · 3/3 · e
  Shade. Anticleia: if it drank, it can't be blocked: you cannot embrace the dead. When it dies, they draw a card.
    die: s=>draw(s,1)
- **Erebus Warden** (warden) x4 · 2 mana · army · 3/4 · e Resilient. Range.
  Shade. Resilient. Range. The dark of Erebus: their other Shades get +0/+1.
    aura: x=>[0,has(x,'e')?1:0]
- **Tiresias, the Seer** (tiresias) x1 · 3 mana · army · 2/3 · e
  Shade. He drinks first: when it enters, it drinks all the blood in the pit, +1/+1 for each drop, and they draw a card for each drop.
    etb: (s,o,c)=>{const n=s.blood||0;s.blood=0;c.pa+=n;c.pd+=n;if(n){draw(s,n);log('Tiresias drinks first ('+n+') and prophesies.')}}
- **Libation of Blood** (libation) x1 · 3 mana · spell
  Return the two most recent army members from your graveyard to your army.
- **Pit of the Dead** (pit) x1 · 2 mana · item
  Whenever one of your army members dies, deal 1 damage to your opponent.

## The Phaeacians
*Regular 5 · Odysseus's realm · base life 14 · AI playbook: yes*
Hint: A contest every turn: boxing, the footrace, the discus. Win the games and they honour you; lose and you are shamed
Opening card: **The Black Ship** (blackship) x1 · 1 mana · item
  Your Fleet army members have Ward. At the start of your turn, you hold a contest (strongest army member, then most army members, then costliest). If you win, your opponent loses 2 life; if not, they draw a card.
    up: (s,o)=>{s.games=(s.games||0)+1;const[g,what,f]=GAMES[(s.games-1)%3];const a=f(s),b=f(o);if(a>b){fHurt(o,2,'The games: they win '+g+' ('+what+'). ')}else if(b>a){draw(o,1);log('The games: you win '+g+' ('+what+'); the Phaeacians honour you with a gift.')}else l
- **Phaeacian Oarsman** (oarsman) x2 · 1 mana · army · 1/2 · Fleet.
  Fleet. Their ships sail by thought: when it enters, restore 1 health to each of their army members.
    etb: s=>cr(s).forEach(x=>heal(x,1))
- **Phaeacian Navigator** (navig) x3 · 2 mana · army · 2/3 · Fleet. Steadfast.
  Fleet. Steadfast. It knows men's minds: when it enters, they draw a card.
    etb: s=>draw(s,1)
- **Scherian Guard** (phguard) x3 · 2 mana · army · 2/3 · Fleet. Range.
  Fleet. Range. The games: when it enters, Euryalus taunts your strongest army member (-1/-0 until their next turn).
    etb: (s,o)=>{const t=fTop(cr(o));if(t)fHold(t,-1,0,s)}
- **Nausicaa** (nausi) x1 · 2 mana · army · 1/3 · Fleet.
  When it enters, gain 3 life.
- **King Alcinous** (alcinous) x1 · 4 mana · army · 3/5 · Fleet. Steadfast.
  When it enters, restore all your army members to full health and gain 4 life.
- **Favoring Winds** (sails) x1 · 2 mana · modifier
  Your Fleet army members get +1 power.
- **Gift of Hospitality** (gift) x1 · 2 mana · spell
  Gain 4 life. Restore 2 health to each of your army members.
- **Poseidon's Trident** (trident) x1 · 3 mana · spell
  Deal 4 damage to target army member.
- **Alcinous's Feast** (feast) x2 · 0 mana · spell
  Gain 1 mana for each Fleet army member you have (at most 3).
    ai: (s,o,c)=>{const n=oeFleetN(s);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null}
    fx: (s,o)=>{const n=oeFleetN(s);s.mana+=n;log(s.nm+' feast in the hall of Alcinous: +'+n+' mana.')}

## The Cicones
*Regular 6 · Odysseus's realm · base life 12 · AI playbook: yes*
Hint: Weak at first; at dawn on the sixth turn the inland Cicones counterattack. Win fast
Opening card: **Hit and Run** (hitr) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your sixth turn, two Cicone Raiders join you and your army gets +1/+0 permanently (army members that arrive later get it too).
    up: s=>{if(s.dawn||G.turn<6)return;s.dawn=1;fSum(s,'mraid',2);cr(s).forEach(x=>{x.pa++;fKey(x,'h')});log('Dawn: the inland Cicones counterattack, more numerous than leaves in spring.')}
    allyEnter: (s,o,c,x)=>{if(s.dawn&&x!==c){x.pa++;fKey(x,'h')}}
- **Cicone Raider** (mraid) x3 · 1 mana · army · 2/2 · m Charge.
  Marauder. Charge. The neighbours muster: when it dies, another Cicone Raider is shuffled into their deck.
    die: s=>fShuffle(s,'mraid',1)
- **Cicone Skirmisher** (mskirm) x2 · 2 mana · army · 3/3 · m Charge.
  Marauder. Charge. As many as leaves in spring: gets +1/+0 for each turn the fight has gone past the 4th (at most +3).
    self: ()=>[Math.max(0,Math.min(3,(G.turn||0)-4)),0]
- **Cicone Pillager** (mpill) x2 · 2 mana · army · 4/3 · m Charge.
  Marauder. Charge. When it deals combat damage to you, a random card in your hand is burned with the granaries.
    hit: (s,o)=>{const x=fRnd(o.hand);if(x){o.hand=o.hand.filter(y=>y!==x);bury(o,x);log('The Cicones burn '+fNm(x)+'.')}}
- **Ismarus Chieftain** (chief) x1 · 3 mana · army · 4/5 · m Charge. Rally.
  Marauder. Charge. Rally. From the fifth turn on, at the start of their turn a Cicone Raider comes down from the hills to join them.
    up: s=>{if(G.turn>=5&&fSum(s,'mraid',1))log('The inland Cicones come down from the hills.')}
- **War Drums** (drums) x1 · 2 mana · modifier
  Your Marauders get +1 power.
- **Burn the Granaries** (burn) x2 · 3 mana · spell
  Deal 2 damage to your opponent for each Marauder you control.
- **Javelin Volley** (javel) x1 · 2 mana · spell
  Deal 3 damage to target army member.
- **Cicone Slinger** (cbow) x2 · 2 mana · army · 2/3 · m Range.
  Marauder. Range. When it enters, your weakest army member takes 1 damage.
    etb: (s,o)=>{const t=fLow(cr(o));if(t)t.dmg+=1}

## Circe, Witch of Aeaea
*Elite · Odysseus's realm · base life 14 · AI playbook: none*
Hint: Her cup turns your strongest army member that costs 2 or more into a Swine. Offer the Swine, or let it die, and the original returns to your hand
Opening card: **Circe's Cup** (cup) x1 · 1 mana · modifier · Ward.
  Ward. At the start of your turn, if your opponent has no Swine, their strongest untapped non-token army member costing 3+ becomes a 1/1 Swine. When the Swine leaves play, the original returns to their hand, 1 cheaper.
- **Fawning Wolf** (cwolf) x3 · 2 mana · army · 3/2 · Ruthless.
  Ruthless. Once a man: gets +1/+1 while you have a Swine.
    self: c=>fSwine(oppOf(sideOf(c)))?[1,1]:[0,0]
- **Mountain Lion of Aeaea** (clion) x2 · 3 mana · army · 4/4 · Ruthless.
  Ruthless. Her potion lingers: when it deals combat damage to you, your newest army member forgets itself (-1/-1 permanently).
    hit: (s,o)=>{const t=fNewest(o);if(t){t.pa--;t.pd--}}
- **Handmaid of Circe** (cmaid) x4 · 1 mana · army · 1/3
  When it enters, restore 2 health to each of your army members.
- **Circe, Daughter of Helios** (circe) x1 · 4 mana · army · 3/5 · Resilient.
  When it enters, tap the strongest opposing army member; it doesn't untap next turn.
- **Circe's Wand** (cwand) x2 · 2 mana · spell
  Tap target army member; it doesn't untap next turn.
- **Draught of Forgetting** (cdraft) x2 · 3 mana · spell
  Target army member gets -2/-2.

## Cattle of the Sun
*Elite · Odysseus's realm · base life 16 · AI playbook: none*
Hint: Killing the sacred herd brings Helios' wrath. Offer your own army members to atone; flyers pass over the cattle
Opening card: **The Sun God's Tally** (sacril) x1 · 0 mana · modifier · Ward.
  Ward. Sacred cattle are the herd of Helios. Whenever one dies (not offered by their owner), a Sacrilege counter is added. At the start of their turn, Helios burns you for 1 per counter. Offering one of your army members removes a counter. Counters: 0
- **Sacred Cow** (cow) x5 · 1 mana · army · 0/4 · Can only defend.
  Sacred: when it dies, the Sun God's tally grows (unless you offered it).
- **Bull of Helios** (bull) x2 · 3 mana · army · 1/7 · Can only defend.
  Sacred: when it dies, the Sun God's tally grows (unless you offered it).
- **Lampetia, the Shining** (lamp) x2 · 2 mana · army · 2/2 · Flying.
  Flying. The herdswoman: whenever one of their cattle dies, she gets +2/+0 permanently.
    allyDie: (s,o,c,x)=>{if(isId(x,'cow')||isId(x,'bull'))c.pa+=2}
- **Phaethusa, the Radiant** (neith) x3 · 2 mana · army · 3/3 · Flying.
  Flying. She tends the herd: when it enters, their cattle are restored to full health.
    etb: s=>cr(s).filter(x=>isId(x,'cow')||isId(x,'bull')).forEach(x=>{x.dmg=0})
- **Helios, the Sun** (helios) x1 · 4 mana · army · 5/5 · Flying.
  Flying. Helios demands justice: at the start of their turn, if the Sun God's tally is 2 or more, your strongest army member takes 2 damage.
    up: (s,o)=>{const t=typeof sacTrump=='function'&&sacTrump(s);if(t&&(t.k||0)>=2){const v=fTop(cr(o));if(v){v.dmg+=2;log('Helios burns '+fNm(v)+'.')}}}
- **Sun-Scorch** (scorch) x2 · 3 mana · spell
  Deal 4 damage to target army member.

## Hector, Tamer of Horses
*Boss · Odysseus's realm · base life 14 · AI playbook: none*
Opening card: **Walls of Troy** (walls) x1 · 0 mana · modifier · Ward.
  Ward. Attacking costs your opponent 1 mana per army member they attack with.
- **Trojan Militia** (hmil) x4 · 1 mana · army · 1/3 · Phalanx.
  Phalanx. Behind the walls: +1/+0 while Hector is with them.
    self: c=>[sideOf(c).bf.some(x=>isId(x,'hector'))?1:0,0]
- **Trojan Spearman** (hspr) x4 · 2 mana · army · 2/4 · Phalanx. Range.
  Phalanx. Range. It holds the gate: when it blocks, it deals 1 more damage.
    dmgOut: (c,n,t)=>G.cmb&&G.cmb.side!==(sideOf(c)===G.p?'p':'e')?1:0
- **Ilian Guard** (hgua) x2 · 3 mana · army · 3/5 · Phalanx.
  Phalanx. The last wall: their other Phalanx army members get +0/+1.
    aura: x=>[0,has(x,'p')?1:0]
- **Charioteer of Troy** (hchar) x1 · 2 mana · army · 3/2 · Charge.
  Charge. Tamer of horses: when it enters, the chariot runs down your weakest army member (1 damage).
    etb: (s,o)=>{const t=fLow(cr(o));if(t)t.dmg+=1}
- **Hector, Tamer of Horses** (hector) x1 · 4 mana · army · 5/6 · Phalanx. Resilient.
  Attacks each turn if able. When it enters, your other Phalanx army members get +1/+1 permanently.
    up: (s,o,c)=>{c.forced=1}
- **King Priam** (priam) x1 · 2 mana · army · 1/5 · Phalanx.
  When it enters, gain 4 life.
- **Gift of Hospitality** (gift) x1 · 2 mana · spell
  Gain 4 life. Restore 2 health to each of your army members.
- **Mending Tide** (tide) x1 · 2 mana · quick spell
  Restore 3 health to target army member.

## Scylla
*Boss · Odysseus's realm · base life 14 · AI playbook: none*
Opening card: **The Six Heads** (heads) x1 · 0 mana · modifier · Ward.
  Ward. Each time your army members deal damage to your opponent, they must offer their weakest army member.
- **Snapping Head** (sh1) x4 · 1 mana · army · 1/1 · Ruthless.
  Ruthless. A head of the undying monster: when it dies, it is shuffled back into their deck.
    die: (s,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,pa:0,pd:0,rs:0});s.deck.splice(Math.random()*(s.deck.length+1)|0,0,c)}}
- **Gnashing Head** (sh2) x4 · 2 mana · army · 2/1 · Ruthless.
  Ruthless. Gets +1/+0 for each other Head.
    self: c=>[cr(sideOf(c)).filter(x=>x!==c&&/^sh\d$/.test(x.id)).length,0]
- **Baying Head** (sh3) x2 · 2 mana · army · 1/2 · Draining. Range.
  Draining. Range. Its voice is a puppy's yelp: when it enters, your weakest army member flinches (tapped).
    etb: (s,o)=>{const t=fLow(cr(o).filter(x=>!x.tap));if(t)fTap(t)}
- **Venomous Head** (sh4) x2 · 3 mana · army · 3/2 · Venomous.
  Venomous. A head of the undying monster: when it dies, it is shuffled back into their deck.
    die: (s,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,pa:0,pd:0,rs:0});s.deck.splice(Math.random()*(s.deck.length+1)|0,0,c)}}
- **Scylla** (scyl) x1 · 5 mana · army · 5/6 · Ruthless.
  When it enters, deal 2 damage to each opposing army member.
- **Withering Curse** (curse) x1 · 2 mana · spell
  Target army member gets -2/-2.
- **Javelin Volley** (javel) x1 · 2 mana · spell
  Deal 3 damage to target army member.

## Charybdis
*Boss · Odysseus's realm · base life 23 · AI playbook: none*
Opening card: **The Whirlpool** (whirl) x1 · 0 mana · modifier · Ward.
  Ward. At the start of every third turn of your opponent's, they lose 2 life and all army members on both sides return to their owners' hands.
- **Drowned Sailor** (cdro) x5 · 1 mana · army · 1/2
  Swallowed by the whirlpool: when it dies, she spits it back into their hand.
    die: (s,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,tap:0,def:0,pa:0,pd:0,ta:0,td:0,vn:0,rs:0});s.hand.push(c)}}
- **Whirlpool Spawn** (cspa) x5 · 2 mana · army · 2/3 · Range.
  When it enters, tap target opposing army member.
- **Maelstrom Eel** (ceel) x3 · 2 mana · army · 2/2 · Flying.
  When it enters, draw a card.
- **Leviathan of the Deep** (clev) x3 · 3 mana · army · 4/4 · Resilient.
  Resilient. The whirlpool's rhythm: +2/+2 on every fourth turn.
    self: ()=>(G.turn||0)%4==0?[2,2]:[0,0]
- **Charybdis** (chary) x1 · 4 mana · army · 5/6
  When it enters, tap all opposing army members.
- **Undertow** (undertow) x2 · 2 mana · spell
  Tap target opposing army member.
- **Honeyed Offering** (honey) x1 · 2 mana · spell
  Tap target opposing army member; it doesn't untap next turn.
- **Mending Tide** (tide) x1 · 2 mana · quick spell
  Restore 3 health to target army member.

# Odin

## Fenrir's Brood
*Regular 1 · Odin's realm · base life 6 · AI playbook: yes*
Hint: Wolf Pups gather every other turn; the Brood offers them to free Fenrir by the sixth turn
Opening card: **The Pack Grows** (pgrow) x1 · 1 mana · modifier · Ward.
  Ward. At the start of every other turn of yours, a Wolf Pup joins you.
- **Wolf Pup** (pup) x4 · 1 mana · army · 1/1 · Pack.
  Pack. Iron Wood brood: when it dies, the pack howls and their other wolves get +1/+0 permanently.
- **Grey Wolf** (wolf) x4 · 2 mana · army · 2/3 · Pack.
  Pack. When it enters, a Wolf Pup joins it.
    etb: s=>fSum(s,'pup',1)
- **Hati, the Moon-Chaser** (hati) x1 · 3 mana · army · 3/4 · Pack. Range.
  Pack. Range. The moon-chaser: at the start of their turn, your army member with the least health takes 1 damage.
    up: (s,o)=>{const t=cr(o).slice().sort((a,b)=>fHp(a)-fHp(b))[0];if(t){t.dmg+=1;log('Hati chases '+fNm(t)+'.')}}
- **Skoll, the Sun-Chaser** (skoll) x1 · 3 mana · army · 3/3 · Pack. Charge.
  Pack. Charge. The sun-chaser: gets +2/+0 while Hati runs with it.
    self: c=>[sideOf(c).bf.some(x=>isId(x,'hati'))?2:0,0]
- **Fenrir, the Unbound** (fenr) x1 · 5 mana · army · 5/5 · Pack. Bulldoze.
  Pack. Bulldoze. Whenever an army member is offered, +1/+1 permanently. It can't attack before your sixth turn.
    ai: (s,o,c)=>cr(s).length>=AM()?null:{s:40}
    up: (s,o,c)=>{if(G.turn<6)c.sick=1;else if(!c.free6){c.free6=1;log('Gleipnir snaps: Fenrir is loose.')}}
    etb: (s,o,c)=>{if(G.turn<6)c.sick=1}
- **Maul** (maul) x1 · 3 mana · spell
  Deal 4 damage to target army member.

## The Jotnar
*Regular 2 · Odin's realm · base life 8 · AI playbook: yes*
Hint: The winter deepens every other turn; the giants grow in it, and the jötnar can cash it in for mana. While a Rime-Witch lives your army is weakened
Opening card: **Rimewall** (rwall) x1 · 0 mana · modifier · Ward.
  Ward. At the start of each of your turns, the winter deepens (at most 3).
    up: s=>fD3(s,1)
- **Frost Thrall** (ithrl) x3 · 1 mana · army · 1/4 · c
  When it blocks, the attacker doesn't untap next turn.
    blk: (s,o,c)=>{const cm=G.cmbLast;if(!cm)return;for(const[a,b]of Object.entries(cm.blk||{}))if(b==c.u){const A=o.bf.find(x=>x.u==a);if(A){fTap(A,1);log('The Frost Thrall freezes '+fNm(A)+'.')}}}
- **Rime-Witch** (rimew) x4 · 2 mana · army · 2/3 · c
  While any Rime-Witch lives, opposing army members get -1/-0. When it enters, your opponent's weakest army member takes 1 damage for each winter. When it dies, the winter eases by 1.
    oaura: (x,c)=>{const s=sideOf(c);return[s&&s.bf.find(y=>y.id=='rimew')===c?-1:0,0]}
    etb: (s,o)=>{const t=fLow(cr(o)),n=fW3(s);if(t&&n){t.dmg+=n;log('Rime-sorcery: '+fNm(t)+' takes '+n+'.')}}
    die: s=>fE3(s,1)
- **Hill Giant** (hgnt) x3 · 2 mana · army · 2/4 · c Resilient.
  Resilient. +1/+1 for each winter.
    self: c=>{const n=fW3(sideOf(c)||{});return[n,n]}
- **Frost Giant** (fgnt) x2 · 3 mana · army · 5/6 · c Siege.
  
- **Ice Spear** (icesp) x1 · 2 mana · spell
  Deal 2 damage plus 1 for each winter to target army member.
    ai: (s,o)=>fAiKill(o,2+fW3(s),1.5)
    fx: (s,o,t)=>{if(t)t.dmg+=2+fW3(s)}
- **Avalanche** (avlch) x2 · 1 mana · spell
  Deal 1 damage for each winter to target army member, then the winter eases by 1.
    ai: (s,o)=>fW3(s)>=2?fAiKill(o,fW3(s),1):null
    fx: (s,o,t)=>{const n=fW3(s);if(t&&n){t.dmg+=n;log('The Avalanche buries '+fNm(t)+' for '+n+'.')}fE3(s,1)}
- **Winter's Tithe** (wtithe) x2 · 0 mana · spell
  Gain 1 mana for each winter, then the winter eases by 1.
    ai: (s,o,c)=>{const w=fW3(s);if(!w)return null;return aiBuys(s,c,s.mana+w)?{s:30+w}:null}
    fx: (s,o)=>{const w=fW3(s);if(!w)return;s.mana+=w;log(s.nm+' takes the winter\'s tithe: +'+w+' mana.');fE3(s,1)}

## The Dwarven Forge
*Regular 3 · Odin's realm · base life 14 · AI playbook: yes*
Hint: They forge armor for one champion and carry fire-kegs; Iron Golems feed the forge when offered, and every item they play makes their strongest stronger
Opening card: **The Forge-Fire** (ffire) x1 · 1 mana · modifier · Ward.
  Ward. Whenever you play an item, your strongest army member gets +1/+1 permanently.
- **Dwarf Miner** (dmin) x2 · 1 mana · army · 1/2 · Forged.
  Forged. Ore for the forge: when it dies, they draw a card.
    die: s=>draw(s,1)
- **Dwarf Smith** (dsmith) x2 · 2 mana · army · 1/3 · Forged.
  Forged. Your armor costs 1 less to equip.
- **Dwarf Bomber** (dbomb) x2 · 2 mana · army · 1/2 · Forged.
  Forged. When it dies, it explodes: each opposing army member takes 1 damage.
    die: (s,o)=>{const L=cr(o);L.forEach(x=>{x.dmg+=1});if(L.length)log('A Dwarf Bomber explodes: each of '+(o===G.p?'your':'their')+' army members takes 1.')}
- **Brokkr, the Master Smith** (brokk) x1 · 3 mana · army · 2/4 · Forged.
  Forged. He works the bellows: when it enters, they draw a card. Their other Forged army members get +1/+0.
    etb: s=>draw(s,1)
    aura: x=>[has(x,'t')?1:0,0]
- **Iron Golem** (golem) x3 · 1 mana · army · 1/4 · Forged. Resilient.
  Forged. Resilient. +1/+1 for each item you have.
    self: c=>{const n=fItems(sideOf(c)||{bf:[]});return[n,n]}
    ai: s=>cr(s).some(x=>x.id=='golem')?{s:4}:{s:50}
- **Dwarf-Forged Shield** (dshld) x2 · 1 mana · item
  Armor (equip ◆1). The wearer gets +1/+2.
    ai: s=>{const g=s.hand.find(x=>x.id=='golem');if(g&&fGolemWait(s)&&cost(g)<=s.mana)return{s:1};return cr(s).length?{s:7}:{s:2}}
- **Dwarven Helm** (dhelm) x2 · 1 mana · item
  Armor (equip ◆1). The wearer gets +1/+1.
    ai: s=>{const g=s.hand.find(x=>x.id=='golem');if(g&&fGolemWait(s)&&cost(g)<=s.mana)return{s:1};return cr(s).length?{s:7}:{s:2}}
- **Mjölnir, the Short-Handled** (dmjol) x1 · 2 mana · item
  Armor (equip ◆1). The wearer gets +2/+0 and Bulldoze.
    ai: s=>{const g=s.hand.find(x=>x.id=='golem');if(g&&fGolemWait(s)&&cost(g)<=s.mana)return{s:1};return cr(s).length?{s:7}:{s:2}}
- **Fire-Keg** (dkeg) x1 · 1 mana · item
  At the start of your turn, the opposing army member with the least health takes 1 damage.
    ai: ()=>({s:6})
    up: (s,o)=>{const t=cr(o).slice().sort((a,b)=>fHp(a)-fHp(b))[0];if(t){t.dmg+=1;log('The Fire-Keg bursts on '+fNm(t)+'.')}}
- **Draupnir, Ring of Gold** (drpn) x1 · 3 mana · item
  At the start of your turn, gain 1 extra mana.

## Muspelheim
*Regular 4 · Odin's realm · base life 13 · AI playbook: yes*
Hint: Their fire burns itself out, and every death stokes it higher; your army smoulders too: outlast them
Opening card: **Scorched Earth** (bland) x1 · 1 mana · modifier · Ward.
  Ward. At the start of each of your opponent's turns, each of their army members takes 1 damage.
- **Ember Sprite** (ember) x3 · 1 mana · army · 2/1 · Charge.
  When it dies, the opposing player takes 1 damage.
    die: (s,o)=>fHurt(o,1)
- **Flame Raider** (fraid) x3 · 2 mana · army · 3/3 · Charge. Bloodlust.
  Burnout. When it deals combat damage to a player, one of their items burns (destroyed).
    end: (s,o,c)=>{c.dmg+=1;log(fNm(c)+' burns down by 1.')}
    hit: (s,o)=>{const t=fRnd(o.bf.filter(x=>!isC(x)&&!has(x,'w')));if(t){o.bf.splice(o.bf.indexOf(t),1);bury(o,t);try{amFall()}catch(e){}log('The Flame Raider burns '+fNm(t)+'.')}}
- **Lava Hound** (lava) x2 · 2 mana · army · 2/4 · Ruthless. Bloodlust.
  Burnout.
    end: (s,o,c)=>{c.dmg+=1;log(fNm(c)+' burns down by 1.')}
- **Muspel Giant** (mgnt) x2 · 3 mana · army · 4/5 · Ruthless. Bloodlust.
  Burnout.
    end: (s,o,c)=>{c.dmg+=1;log(fNm(c)+' burns down by 1.')}
- **Surtr, Lord of Muspelheim** (surtr) x1 · 3 mana · army · 5/5 · Charge. Bloodlust.
  At the start of your turn, each opposing army member with 1 health or less dies.
    up: (s,o)=>{const L=cr(o).filter(x=>fHp(x)<=1);if(L.length){L.forEach(fDestroy);log('Surtr\'s sword falls on the weakened.');sweep()}}
- **Sparks of Muspelheim** (spark) x2 · 1 mana · spell
  Draw two cards.
    ai: (s,o,c)=>s.deck.length?{s:s.hand.length<=2?20:8}:null
    fx: (s,o)=>{draw(s,2);log(s.nm+' draws two cards.')}
- **Molten Spear** (mspear) x1 · 2 mana · spell
  Deal 3 damage to target army member.
- **Stoke the Fires** (stoke) x3 · 0 mana · spell
  Gain 1 mana for each army member that died since your last turn ended (either side).
    ai: (s,o,c)=>{const n=stkN(s);if(!n)return null;return aiBuys(s,c,s.mana+n)?{s:30+n}:null}
    fx: (s,o)=>{const n=stkN(s);s.mana+=n;s.stk0=mDeaths;log(s.nm+' stokes the fires: +'+n+' mana.')}

## Hel's Legion
*Regular 5 · Odin's realm · base life 15 · AI playbook: yes*
Hint: Every death is a corpse for Naglfar; at three, the ship of the dead raises the strongest of the fallen for Hel
Opening card: **Naglfar, Ship of the Dead** (naglf) x1 · 1 mana · modifier · Ward.
  Ward. Whenever an army member dies (not offered), add a corpse. At 3 corpses, the army member with the most health in either graveyard rises under your control, then the corpses reset.
    allyDie: (s,o,c,x)=>nagAdd(s,x)
    oppDie: (s,o,c,x)=>{if(G.offd===x)return;nagAdd(s,x)}
    up: (s,o)=>{try{nagAI(s)}catch(e){}}
- **Draugr** (draug) x3 · 1 mana · army · 2/3
  When it dies, a Draugr goes into your hand.
    die: s=>{s.hand.push(mk('draug'));log('The Draugr crawls back from its barrow.')}
    ai: s=>!fRoom(s)?null:s.hand.some(x=>x.id!='draug'&&D[x.id][2]=='C'&&cost(x)<=s.mana)?{s:2}:{s:6}
- **Barrow-Wight** (wight) x6 · 1 mana · army · 1/2
  
    ai: s=>fRoom(s)?{s:8}:null
- **Garm, Hound of Hel** (garm) x2 · 2 mana · army · 3/3
  When it fights an army member, both die.
    ai: s=>fRoom(s)?{s:12}:null
- **Nidhogg, the Corpse-Gnawer** (nidh) x1 · 4 mana · army · 4/5 · Flying.
  Whenever a corpse is added to Naglfar, it gets +1/+1 permanently.
- **Hel, Queen of the Dead** (hel) x1 · 4 mana · army · 4/5
  Army members you offer count as corpses.
    ai: s=>fRoom(s)?{s:45}:null
- **Grasp of the Grave** (hgrasp) x2 · 2 mana · spell
  Destroy target army member that has damage on it.
    ai: (s,o)=>{const T=fTop(cr(o).filter(x=>x.dmg>0&&!has(x,'w')));return T?{s:4+ev(T),t:T}:null}
    fx: (s,o,t)=>{if(t&&t.dmg>0){fDestroy(t);log('The grave takes '+fNm(t)+'.')}}

## Loki's Court
*Regular 6 · Odin's realm · base life 16 · AI playbook: yes*
Hint: Tricks and stolen cards; every card Loki plays fuels the next, until he takes your strongest army member
Opening card: **Loki's Toll** (ltax) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, if your opponent played an army member last turn, gain 1 mana.
- **Loki's Raven** (lrav) x1 · 1 mana · army · 1/2 · Flying.
  When it enters, draw a card.
- **Sly Imp** (imp) x2 · 2 mana · army · 2/3
  When it enters, take a random card from your opponent's hand. You can play it for 0 mana.
    ai: (s,o,c)=>cr(s).length>=AM()?null:{s:ev(c)+(o.hand.length?4:1)}
    etb: (s,o)=>{if(!o.hand.length)return;const t=o.hand.splice(Math.random()*o.hand.length|0,1)[0];t.free=1;t.stolen=1;s.hand.push(t);log('A Sly Imp steals '+fNm(t)+' from '+(o===G.p?'your':'their')+' hand.')}
- **Skin-Changer** (skinw) x2 · 2 mana · army · 1/1
  Shapeshifter: when it enters, it takes the shape of your strongest army member, copying its power, health and keywords.
    etb: (s,o,c)=>{const t=fTop(cr(o));if(!t)return;c.pa+=pw(t)-pw(c);c.pd+=th(t)-th(c);for(const k of (t.f||''))if('fwhzsrvdxbyqpa'.includes(k))fKey(c,k);log('The Skin-Changer takes the shape of '+fNm(t)+'.')}
- **Loki, the Shapeshifter** (lokis) x2 · 5 mana · army · 4/5
  When it enters, gain control of your opponent's strongest army member.
    ai: (s,o,c)=>{if(cr(s).length>=AM())return null;if(cost(c)>s.mana)return{s:1};const t=fTop(tg(o));return t&&cr(s).length<AM()-1?{s:30+ev(t)}:{s:4}}
    etb: (s,o,c)=>{if(cr(s).length>=AM())return log('Loki has no room to take anyone.');const t=fTop(tg(o));if(!t)return;o.bf.splice(o.bf.indexOf(t),1);for(const x of o.bf)if(x.on==t.u)x.on=0; Object.assign(t,{sick:1,tap:0,def:0,att:0,sw:0,forced:0,on:0});s.bf.push(t);
- **Loki's Trick** (lsnare) x2 · 1 mana · spell
  Tap target army member; it doesn't untap next turn.
- **Loki's Mischief** (lcurse) x1 · 1 mana · spell
  Target army member gets -2/-2 permanently.
- **Wind of Mischief** (lgale) x1 · 0 mana · spell
  Shuffle your graveyard into your deck, then draw two cards.
    ai: s=>(s.lgT!==G.turn&&s.deck.length+s.gy.length)?{s:9}:null
    fx: s=>{s.lgT=G.turn;s.deck.push(...s.gy.map(x=>mk(x.id)));s.gy=[];s.deck=sh(s.deck);draw(s,2);log('Wind of Mischief: '+(s===G.e?G.e.nm+' draws':'you draw')+' two.')}
- **Barbed Words** (lokib) x2 · 1 mana · spell
  Deal 1 damage to each tapped opposing army member for each other card you've played this turn.
    ai: (s,o,c)=>{const n=s.cpt||0;if(!n||lkCheap(s,c))return null;const T=cr(o).filter(x=>x.tap);if(!T.length)return null;let v=0;for(const t of T)v+=fHp(t)<=n?ev(t)+2:n*.6;return v>=2?{s:3+v}:null}
    fx: (s,o)=>{const n=lkN(s);if(!n)return;for(const t of cr(o).filter(x=>x.tap))t.dmg+=n;log('Barbed Words: each tapped opposing army member takes '+n+'.')}
- **Loki's Wager** (lwager) x2 · 0 mana · spell
  Gain 1 mana for each other card you've played this turn.
    ai: (s,o,c)=>{const n=s.cpt||0;if(!n||lkCheap(s,c))return null;const m=s.mana+n; if(s.hand.some(x=>x.id=='lokis'&&cost(x)>s.mana&&cost(x)<=m)&&cr(s).length<AM()-1&&tg(o).length)return{s:60}; return s.hand.some(x=>x!==c&&x.id!='lwager'&&cost(x)>s.mana&&cost(x)<=m)?
    fx: s=>{const n=lkN(s);s.mana+=n;log("Loki's Wager: +"+n+' mana.')}

## The Norns
*Elite · Odin's realm · base life 11 · AI playbook: none*
Hint: Each turn they foretell their costliest card, and it is played free next turn. Plan around what is coming
Opening card: **The Well of Urd** (fate) x1 · 1 mana · modifier · Ward.
  Ward. At the end of their turn, they foretell the most expensive card in their hand that they could play (cost 2 or more): it is shown to you, set aside face up, and played free at the start of their next turn, before anything else.
- **Urd, Keeper of the Past** (urd) x1 · 3 mana · army · 2/4
  When it enters, return a random army member from your graveyard to your hand.
- **Verdandi, Weaver of the Present** (verd) x2 · 2 mana · army · 2/3 · Range.
  When it enters, tap the strongest opposing army member.
- **Skuld, Maiden of the Future** (skuld) x1 · 4 mana · army · 3/5 · Resilient.
  When it enters, draw a card.
- **Thread-Spinner** (nspin) x5 · 1 mana · army · 1/3
  She carves a fate: when it enters, your weakest army member is doomed (-1/-1 permanently).
    etb: (s,o)=>{const t=fLow(cr(o));if(t){t.pa--;t.pd--;log('A Thread-Spinner carves '+fNm(t)+'\'s doom.')}}
- **Doomed Warrior** (nwarr) x4 · 2 mana · army · 3/3 · Ruthless.
  Ruthless. Fated: when it dies, Skuld foretells what comes next: their costliest army member in hand costs 1 less.
    die: s=>{const x=s.hand.filter(isC).sort((a,b)=>cost(b)-cost(a))[0];if(x){x.disc=(x.disc||0)+1;log('Skuld foretells: '+fNm(x)+' comes sooner.')}}
- **Doom Decree** (ndoom) x1 · 3 mana · spell
  Deal 4 damage to target army member.

## Fáfnir, the Hoard-Dragon
*Elite · Odin's realm · base life 20 · AI playbook: none*
Hint: Every army member he plays adds Gold to the Hoard, and the Dragon grows with it. When the Hoard fills, the Dragon comes for it
Opening card: **The Hoard of Andvari** (hoard) x1 · 1 mana · modifier · Ward.
  Ward. Whenever they play an army member, a Gold is added (up to 3). Fáfnir gets +1/+1 for each Gold. When the Hoard is full, Fáfnir comes to guard it from their hand or deck, and the gold is spent. Gold: 0/3
- **Fáfnir, the Hoard-Dragon** (fafn) x1 · 4 mana · army · 4/5 · Ruthless. Venomous. Resilient.
  +1/+1 for each Gold in the Hoard. Takes 2 extra damage from army members that block it.
    dmgIn: (t,n,src)=>G.cmb&&G.cmb.side=='e'&&src&&sideOf(src)===G.p?2:0
- **Hoard-Guard** (fgrd) x5 · 1 mana · army · 1/2
  It lies on the gold: when it enters, it adds another Gold to the Hoard.
    etb: (s,o,c)=>{try{hoardAdd(s,c)}catch(e){}}
- **Lindworm** (fworm) x4 · 2 mana · army · 3/2 · Ruthless.
  Ruthless. Poison breath: when it attacks, your army member with the least health takes 1 damage.
    atk: (s,o)=>{const t=cr(o).slice().sort((a,b)=>fHp(a)-fHp(b))[0];if(t)t.dmg+=1}
- **Regin, the Smith** (regin) x2 · 3 mana · army · 3/4
  When it enters, they draw a card. An ally of convenience: when Fáfnir dies, Regin turns on them and leaves.
    etb: s=>draw(s,1)
    allyDie: (s,o,c,x)=>{if(isId(x,'fafn')){fDestroy(c);log('Regin wanted the gold all along: he leaves the field.')}}
- **Dragon's Breath** (dbrth) x1 · 4 mana · spell
  Deal 2 damage to each opposing army member.
- **Venom Spit** (fspit) x2 · 2 mana · spell
  Deal 4 damage to target army member.

## Jörmungandr, the World Serpent
*Boss · Odin's realm · base life 15 · AI playbook: none*
Opening card: **Ouroboros** (ouro) x1 · 0 mana · modifier · Ward.
  Ward. Whenever your opponent attacks, the attacking army member with the highest cost (3 or more) that survives returns to their hand after combat.
- **Sea-Snake** (jsnk) x5 · 1 mana · army · 1/3 · Venomous.
  Venomous. The sea takes back: when it dies, it is shuffled into their deck.
    die: (s,o,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,pa:0,pd:0});s.deck.splice(Math.random()*(s.deck.length+1)|0,0,c)}}
- **Brine-Wyrm** (jcrw) x4 · 3 mana · army · 3/5 · Resilient.
  Resilient. Its coils: after it blocks an army member, the tide carries that army member back to your hand.
    blk: (s,o,c)=>{const cm=G.cmbLast;if(!cm)return;for(const[a,b]of Object.entries(cm.blk||{}))if(b==c.u){const A=o.bf.find(x=>x.u==a);if(A&&!has(A,'w'))bounce(A)}}
- **Jörmungandr, the World Serpent** (jorm) x1 · 5 mana · army · 6/9 · Venomous. Resilient.
  It enters tapped. When it enters, destroy the costliest opposing army member that costs 4 or more (not Ward).
- **The Deep Takes Back** (jbck) x2 · 2 mana · spell
  Return target army member to its owner's hand.
- **Drowning Grip** (jgrp) x2 · 2 mana · spell
  Tap target army member; it doesn't untap next turn.
- **Venom Spray** (jspt) x1 · 3 mana · spell
  Deal 3 damage to target army member.

## The Wild Hunt
*Boss · Odin's realm · base life 10 · AI playbook: none*
Opening card: **The Wild Hunt** (hunt) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, the Hunt marks your opponent's strongest army member as the Quarry. Hunt riders deal 2 extra damage to the Quarry. A rider that kills the Quarry gets +1/+1 for the rest of the fight, and you draw a card.
- **Hel-Hound** (hhnd) x3 · 1 mana · army · 2/1 · Charge.
  Charge. The hounds find the quarry: when it enters, the Quarry is tapped.
    etb: (s,o)=>{const t=cr(o).find(x=>x.qy);if(t)fTap(t)}
- **Phantom Rider** (hrdr) x3 · 2 mana · army · 3/2 · Flying.
  Flying. When it deals combat damage to you, your weakest army member is carried off (returned to your hand).
    hit: (s,o)=>{const t=fLow(cr(o).filter(x=>!has(x,'w')));if(t){bounce(t);log('The Phantom Rider carries off '+fNm(t)+'.')}}
- **Wild Huntsman** (hwld) x2 · 2 mana · army · 3/3
  The taken ride with the Hunt: whenever one of your army members dies, it gets +1/+1 permanently.
    oppDie: (s,o,c)=>{c.pa++;c.pd++}
- **Huntmaster of the Gandreid** (hmst) x1 · 3 mana · army · 4/4 · Flying. Charge.
  Flying. Charge. Master of the ghost-ride: their other riders and hounds get +1/+0.
    aura: x=>[foH(x)&&foH(x).tag=='hunt'?1:0,0]
- **Horn of the Hunt** (hhrn) x2 · 1 mana · spell
  Tap target army member; it doesn't untap next turn.
- **Hunter's Spear** (hhbt) x1 · 2 mana · spell
  Deal 3 damage to target army member.

## Hrungnir, the Stone-Hearted
*Boss · Odin's realm · base life 20 · AI playbook: none*
Opening card: **The Holmgang** (holm) x1 · 0 mana · modifier · Ward.
  Ward. A duel: each side may have only 2 army members in play (one to attack, one to defend), and may attack with only one and block with only one. After your 8th turn the duel ends: both sides go back to a full army of 5 and may attack and block with any number.
- **Hrungnir, the Stone-Hearted** (hrung) x1 · 4 mana · army · 5/6 · Resilient.
  Takes 2 less combat damage from army members without Flying.
- **Mökkurkálfi, the Clay Giant** (hmokk) x1 · 4 mana · army · 3/8 · Can only defend.
  Takes 2 extra combat damage. Can only defend.
- **Rock-Troll** (htrl) x5 · 2 mana · army · 3/3
  Stone kin: when it enters, it hurls a rock and your weakest army member takes 1 damage.
    etb: (s,o)=>{const t=fLow(cr(o));if(t)t.dmg+=1}
- **Gravel-Giant** (hgrt) x3 · 3 mana · army · 4/4
  When it dies, it shatters into gravel: each opposing army member takes 1 damage.
    die: (s,o)=>{cr(o).forEach(x=>{x.dmg+=1})}
- **Whetstone** (hwhet) x1 · 3 mana · spell
  Deal 4 damage to target army member.
- **Giant's Mead** (hmead) x1 · 2 mana · spell
  Gain 4 life. Restore 2 health to each of your army members.

# Sun Wukong

## The Spider Cave
*Regular 1 · Sun Wukong's realm · base life 11 · AI playbook: none*
Hint: Silk weakens your army (-1/-0 each); three silk is a cocoon that keeps it tapped, and the Matron eats what is cocooned. Attack to keep the silk; rest to shed it
Opening card: **Cobweb** (cweb) x1 · 1 mana · modifier · Ward.
  Ward. Each silk gives -1/-0 (never below 0 power; at most 3 silk). At 3 silk an army member is cocooned and stays tapped. At the end of your opponent's turn, each of their silked army members that didn't attack sheds 1 silk.
    oend: (s,o)=>{cr(o).forEach(x=>{if(x.silk&&x.lastAtk!==G.turn)fSilk(x,-1)})}
- **Cave Spiderling** (spd1) x5 · 1 mana · army · 2/1 · Flying.
  Flying. One of the brood: when it enters, it spins 1 silk onto your strongest army member.
    etb: (s,o)=>{const t=fTop(cr(o));if(t){fSilk(t,1);log('A Spiderling spins silk onto '+fNm(t)+'.')}}
- **Silk-Spinner** (spd2) x3 · 2 mana · army · 3/4 · Ward.
  Ward. Silk from the navel: at the start of their turn, it spins 1 silk onto your army member with the most power that is not cocooned.
    up: (s,o)=>{const t=cr(o).filter(x=>!x.coc).sort((a,b)=>pw(b)-pw(a))[0];if(t){fSilk(t,1);log('Silk pours over '+fNm(t)+'.')}}
- **Web-Weaver** (spd3) x2 · 3 mana · army · 4/3 · Ruthless.
  Ruthless. Spins the cave shut: their army members get +1/+0 for each of your cocooned army members (at most +2).
    aura: (x,c)=>[Math.min(2,fCocooned(oppOf(sideOf(c))).length),0]
    self: c=>[Math.min(2,fCocooned(oppOf(sideOf(c))).length),0]
- **Spider-Spirit Matron** (spdq) x2 · 4 mana · army · 4/4
  The eldest sister: at the start of their turn she eats one of your cocooned army members and gets +2/+2. They meant to steam the monk and eat him.
    up: (s,o,c)=>{const t=fTop(fCocooned(o));if(t){fDestroy(t);c.pa+=2;c.pd+=2;log('The Spider-Spirit Matron feeds on '+fNm(t)+'.')}}
- **Cocoon** (cocn) x2 · 2 mana · spell
  Wrapped in silk: target army member of yours gets 3 silk and is cocooned (tapped while it has 3 silk).
    ai: (s,o)=>{const T=fTop(cr(o).filter(x=>!x.coc&&!has(x,'w')));return T?{s:3+ev(T)*.7,t:T}:null}
    fx: (s,o,t)=>{if(t)fSilk(t,3)}

## The Gold and Silver Horn Kings
*Regular 2 · Sun Wukong's realm · base life 20 · AI playbook: none*
Hint: The gourd calls your army members by name; whatever answers by fighting is swallowed. Kill a carrier to take the gourd
Opening card: **Gourd of Names** (gourd) x1 · 1 mana · modifier · Ward.
  Ward. The name call: at the start of their turn, the gourd calls one of your army members by name. If it attacks or blocks before their next turn, it answers and is swallowed (gone for good).
    up: (s,o)=>fCall(s,o,1+Math.min(2,fCnt(s,'hcap')))
    dfd: (s,o,c,S)=>{S.filter(x=>x.callT>=G.turn).forEach(x=>{x.ans=1})}
    post: (s,o)=>{cr(o).filter(x=>x.ans||(x.callT>=G.turn&&x.blkd===G.turn)).forEach(x=>fSwallow(s,o,x))}
- **Horn Soldier** (hsol) x5 · 1 mana · army · 2/1
  A demon of the Lotus Cave: whenever the gourd swallows one of your army members, it gets +1/+1 permanently.
- **Cave Captain** (hcap) x3 · 2 mana · army · 2/3
  He carries the gourd: while it lives, the gourd calls one more name each turn. Kill a carrier and you trick him out of the gourd: their Gourd of Names is destroyed.
    die: s=>{const g=s.bf.find(x=>isId(x,'gourd'));if(g){s.bf.splice(s.bf.indexOf(g),1);log('You trick the carriers: the gourd is yours, and it will call no more names.')}}
- **Silver Horn King** (hsil) x3 · 3 mana · army · 3/3 · Ruthless.
  Ruthless. When it enters, he calls one more of your army members by name.
    etb: (s,o)=>fCall(s,o,1,'The Silver Horn King calls ')
- **Gold Horn King** (hgol) x1 · 4 mana · army · 4/5
  Whenever the gourd swallows one of your army members, you take damage equal to its cost.
- **Humbling Rope** (hrope) x2 · 2 mana · spell
  The golden rope binds the called: every called army member of yours gets -2/-0 until their next turn, and the gourd calls one more name.
    ai: (s,o)=>{const n=fCalled(o).length;return n||cr(o).length?{s:2.5+n}:null}
    fx: (s,o)=>{fCalled(o).forEach(x=>fHold(x,-Math.min(2,pw(x)),0,s));fCall(s,o,1)}
- **Jade-Purity Bottle** (hbot) x2 · 3 mana · spell
  The jade-purity vase: call target army member of yours by name. If it was already called, the vase swallows it now.
    ai: (s,o)=>{const k=fTop(fCalled(o).filter(x=>!has(x,'w')));if(k)return{s:3+ev(k)*.9,t:k};const t=fTop(fTg(o).filter(x=>!(x.callT>=G.turn)));return t?{s:2,t}:null}
    fx: (s,o,t)=>{if(!t)return;if(t.callT>=G.turn)fSwallow(s,o,t);else t.callT=G.turn+1}

## The Heavenly Host
*Regular 3 · Sun Wukong's realm · base life 9 · AI playbook: none*
Hint: An army with ranks: kill an officer and a soldier is promoted into its place, while the generals call in more soldiers
Opening card: **Heavenly Decree** (decree) x1 · 0 mana · modifier · Ward.
  Ward. The first army member that costs 2 or less you play each turn costs 1 more. Chain of command: when one of their officers dies, a Heavenly Soldier is promoted to take its place.
    allyDie: (s,o,c,x)=>fPromote(s,x)
- **Heavenly Soldier** (hsd) x6 · 1 mana · army · 2/2
  Rank 1, one of a hundred thousand: when an officer falls, a soldier is promoted into its place. When it dies, another soldier is shuffled into their deck.
    die: s=>fShuffle(s,'hsd',1)
- **Celestial Hound** (hhd) x3 · 2 mana · army · 3/3 · Opportunist.
  Rank 2. Opportunist. Heaven's hounds hunt in numbers: +1/+0 for each Heavenly Soldier they control (at most +3).
    self: c=>[Math.min(3,fCnt(sideOf(c),'hsd')),0]
- **Heavenly General** (hgn) x2 · 3 mana · army · 4/4 · Ward.
  Rank 3. Ward. At the start of their turn, a Heavenly Soldier reports for duty and joins them.
    up: s=>{if(fSum(s,'hsd',1))log('A Heavenly Soldier reports for duty.')}
- **Nezha, the Third Prince** (hnz) x1 · 3 mana · army · 3/3 · Charge.
  Rank 4. Charge. Three heads and six arms: when it attacks, it strikes three of your army members for 1 each.
    atk: (s,o)=>{cr(o).slice().sort((a,b)=>ev(b)-ev(a)).slice(0,3).forEach(x=>{x.dmg+=1})}
- **Pagoda-Bearing King** (hpg) x1 · 4 mana · army · 3/6 · Resilient.
  Rank 5. Resilient. Li Jing, the Pagoda-Bearing King: while he lives, every promoted soldier also gets +2/+2. His pagoda keeps Nezha obedient: their Nezha has Ward.
    etb: s=>{s.bf.filter(x=>isId(x,'hnz')).forEach(x=>fKey(x,'w'))}
    allyEnter: (s,o,c,x)=>{if(isId(x,'hnz'))fKey(x,'w')}
- **Heaven-and-Earth Net** (hnet) x1 · 3 mana · spell
  The net of heaven and earth: tap one of your army members for each Heavenly Soldier they control.
    ai: (s,o)=>{const n=Math.min(fCnt(s,'hsd'),cr(o).filter(x=>!x.tap).length);return n>=2&&cr(s).some(canAtk)?{s:3+n*1.5}:null}
    fx: (s,o)=>{cr(o).filter(x=>!x.tap).sort((a,b)=>ev(b)-ev(a)).slice(0,fCnt(s,'hsd')).forEach(x=>fTap(x))}

## Red Boy
*Regular 4 · Sun Wukong's realm · base life 12 · AI playbook: none*
Hint: Healing feeds his fire, and every fire-cart makes his breath hotter
Opening card: **True Samadhi Fire** (sfire) x1 · 1 mana · modifier · Ward.
  Ward. True Samadhi Fire, which water only feeds: at the start of their turn, you take twice the life you gained since their last turn. Army members that block their army members take 1 damage first.
    end: (s,o)=>{o.water=o.life}
    up: (s,o)=>{if(o.water!=null&&o.life>o.water){fHurt(o,2*(o.life-o.water),'Water only feeds the True Samadhi Fire. ')}}
- **Fire-Wheel Imp** (rimp) x5 · 1 mana · army · 2/1 · Charge.
  Charge. One of the five fire-carts: each cart makes Red Boy's breath and the Fire-Cloud Blast burn 1 hotter.
- **Samadhi Guard** (rgrd) x4 · 2 mana · army · 2/3
  He pushes the carts into place: whenever a fire-cart dies, a new Fire-Wheel Imp is shuffled into their deck.
    allyDie: (s,o,c,x)=>{if(isId(x,'rimp'))fShuffle(s,'rimp',1)}
- **Fire-Cloud Spearman** (rspr) x3 · 2 mana · army · 3/2 · Ruthless.
  Ruthless. The fire-tipped spear: an army member it deals combat damage to keeps burning, taking 1 damage at the start of each of your turns.
    dmgOut: (c,n,t)=>{if(t&&n>0&&sideOf(t)!==sideOf(c))t.burn=1;return 0}
- **Red Boy, the Holy Infant King** (rboy) x1 · 3 mana · army · 4/4 · Charge.
  Charge. The helpless child: Ward on the turn he arrives. At the start of their turn he breathes True Samadhi Fire: your strongest army member takes 1 damage plus 1 for each fire-cart.
    etb: (s,o,c)=>{fKey(c,'w');c.wkid=1}
    up: (s,o,c)=>{if(c.wkid){c.f=c.f.replace('w','');c.wkid=0}const t=fTop(cr(o));if(t){t.dmg+=1+fCarts(s);log('Red Boy breathes fire on '+fNm(t)+'.')}}
- **Fire-Cloud Blast** (rflm) x2 · 2 mana · spell
  Fire from the five carts: deal 2 damage plus 1 for each fire-cart to target army member.
    ai: (s,o)=>fAiKill(o,2+fCarts(s),2.5)
    fx: (s,o,t)=>{if(t)t.dmg+=2+fCarts(s)}

## The White Bone Spirit
*Regular 5 · Sun Wukong's realm · base life 23 · AI playbook: none*
Hint: Killing her disguises fills you with guilt; at two guilt the monk banishes your strongest. She herself must die three times
Opening card: **Corpse-Shedding Form** (bone) x1 · 1 mana · modifier · Ward.
  Ward. Killing your disguises gives your opponent guilt. At 2 guilt, their strongest army member is shuffled into their deck and the guilt clears.
- **Bone Soldier** (bsk) x4 · 1 mana · army · 2/2
  Her third disguise, the old father: killing it gives you 1 guilt, and she sheds a new disguise (a Wandering Corpse is shuffled into their deck).
    die: (s,o)=>{fShuffle(s,'bghl',1);fGuilt(o,1,'You struck down an old man.')}
- **Wandering Corpse** (bghl) x5 · 2 mana · army · 3/3
  Disguise, the young girl with a basket of food: killing it gives you 1 guilt.
    die: (s,o)=>fGuilt(o,1,'You struck down a young girl.')
- **The Old Hag** (bhag) x4 · 3 mana · army · 3/4
  Disguise, the grieving mother: killing it gives you 2 guilt.
    die: (s,o)=>fGuilt(o,2,'You struck down an old woman.')
- **The White Bone Spirit** (bsp) x1 · 4 mana · army · 4/5
  The true spirit: twice she sheds her corpse, returns to their hand and leaves a Wandering Corpse in her place. The third death is final.
    die: (s,o,c)=>{c.kills=(c.kills||0)+1;if(c.kills>=3){log('The third blow: the White Bone Spirit is struck down for good.');return}const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,tap:0,def:0,pa:0,pd:0,ta:0,td:0,vn:0,rs:0});s.hand.push(c);fSu

## The Yellow Wind Ridge
*Regular 6 · Sun Wukong's realm · base life 14 · AI playbook: none*
Hint: Everything charges in at once. Their bats and the Yellow Wind Monster blind your army so it can't block for a turn
Opening card: **The Yellow Wind** (ywind) x1 · 1 mana · modifier · Ward.
  Ward. Your army members have Charge.
- **Wind-Riding Bat** (ybat) x4 · 1 mana · army · 2/1 · Flying. Charge.
  Flying. Charge. When it attacks, one of your army members is blinded (it can't block until the end of your next turn).
    atk: (s,o)=>{const t=fTop(cr(o).filter(x=>!x.blind));if(t)fBlind(t)}
- **Tiger Vanguard** (ytig) x4 · 2 mana · army · 3/2 · Charge.
  Charge. It sheds its skin: the first time it dies, you have only struck the empty skin, and it returns to their hand.
    die: (s,o,c)=>{if(c.skin)return;const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,tap:0,def:0,pa:0,pd:0,ta:0,td:0,vn:0,rs:0,skin:1});s.hand.push(c);log('You strike only the Tiger Vanguard\'s empty skin.')}}
- **Ridge Guard** (ydef) x3 · 2 mana · army · 2/3 · Charge.
  Charge. Sand in the eyes: your blinded army members get -1/-0.
    oaura: x=>[x.blind?-1:0,0]
- **The Yellow Wind Monster** (ygen) x1 · 4 mana · army · 4/4 · Flying. Charge.
  Flying. Charge. When it enters, it blows the Samadhi wind: all your army members are blinded (they can't block until the end of your next turn). When it dies, they are all cured.
    etb: (s,o)=>{cr(o).forEach(fBlind);log('The Yellow Wind Monster blows: your whole army is blinded.')}
    die: (s,o)=>{fCure(o);log('The wind is fixed: your army can see again.')}
- **Three-Sacrifice Gale** (ygale) x2 · 2 mana · spell
  The wind drives sand into the eyes: each of your blinded army members takes 2 damage.
    ai: (s,o)=>{const n=cr(o).filter(x=>x.blind).length;return n>=1?{s:2+n*2}:null}
    fx: (s,o)=>{cr(o).filter(x=>x.blind).forEach(x=>{x.dmg+=2})}

## Erlang Shen, the Three-Eyed
*Elite · Sun Wukong's realm · base life 15 · AI playbook: none*
Hint: Every army member you play is answered by its predator, one power stronger, and every spell makes his weakest grow
Opening card: **The Third Eye** (eye) x1 · 1 mana · modifier · Ward.
  Ward. Change for change: whenever you play an army member, one of their army members becomes its predator: its power becomes that army member's power + 1. Whenever you cast a spell or instant, their weakest army member gets +1/+1 permanently.
    oppEnter: (s,o,c,x)=>fPredator(s,o,x)
    oppCast: (s,o)=>{const t=cr(s).sort((a,b)=>pw(a)-pw(b))[0];if(t){t.pa++;t.pd++;log('The Third Eye sees through the trick: '+fNm(t)+' gets +1/+1.')}}
- **Plum Mountain Brother** (eplum) x5 · 2 mana · army · 2/3
  A falcon on the wrist: when it becomes a predator, it also gains Flying.
- **The Howling Celestial Hound** (ehnd) x4 · 2 mana · army · 3/3 · Opportunist.
  Opportunist. It bites the leg: after it blocks an army member, that army member can't run: it doesn't untap on your next turn.
    blk: (s,o,c)=>{const cm=G.cmbLast;if(!cm)return;for(const[a,b]of Object.entries(cm.blk||{}))if(b==c.u){const A=o.bf.find(x=>x.u==a);if(A){fTap(A,1);log('The Howling Celestial Hound bites '+fNm(A)+'\'s leg.')}}}
- **Erlang Shen, the Illustrious Sage** (eerl) x2 · 4 mana · army · 4/5 · Resilient.
  Resilient. While he lives, Erlang himself answers every change: he becomes the predator, and also takes the keywords of what he hunts.
- **Three-Pointed Blade** (esw) x3 · 3 mana · spell
  The three-pointed, two-edged blade: deal damage to target army member equal to the power of their strongest predator.
    ai: (s,o)=>{const m=Math.max(0,...cr(s).filter(x=>x.pred).map(pw));return m>=3?fAiKill(o,m,3):null}
    fx: (s,o,t)=>{if(t)t.dmg+=Math.max(0,...cr(s).filter(x=>x.pred).map(pw))}

## Princess Iron Fan
*Elite · Sun Wukong's realm · base life 10 · AI playbook: none*
Hint: Her fan blows your army away by weight: light things onto your deck, heavy ones 84,000 li away, deeper in it
Opening card: **The Banana-Leaf Fan** (ifan) x1 · 1 mana · modifier · Ward.
  Ward. On her first turn with the fan in play, and every other turn after that, it blows away your army member with the highest printed cost, if that is 4 or more: 84,000 li away, three cards down in your deck.
    up: (s,o)=>{s.waves=(s.waves||0)+1;if(s.waves%2==0)return;const min=s.bf.some(x=>isId(x,'imaid'))?3:4;const t=cr(o).filter(x=>D[x.id][1]>=min&&!has(x,'w')).sort((a,b)=>D[b.id][1]-D[a.id][1]||ev(b)-ev(a))[0];if(t)fBlow(o,t)}
- **Wind Spirit** (iwnd) x6 · 1 mana · army · 2/1 · Flying.
  Flying. A breath of the fan: when it dies, your newest army member is blown away if it costs 2 or less.
    die: (s,o)=>{const t=fNewest(o);if(t&&D[t.id][1]<=2)fBlow(o,t,'A last gust blows ')}
- **Fan Maiden** (imaid) x4 · 2 mana · army · 2/3
  She guards the fan's case: while she lives, the fan also blows away army members that cost 3.
- **Palm-Leaf Guard** (iguard) x3 · 3 mana · army · 3/4 · Phalanx.
  Phalanx. The false fan: while it lives, army members the fan blows away cost 1 more to play again.
- **Princess Iron Fan** (iprin) x1 · 4 mana · army · 4/5 · Resilient.
  Resilient. One wave sends a man 84,000 li: when it enters, she blows away your two most expensive army members that cost 3 or more.
    etb: (s,o)=>{cr(o).filter(x=>D[x.id][1]>=3).sort((a,b)=>D[b.id][1]-D[a.id][1]).slice(0,2).forEach(x=>fBlow(o,x,'Princess Iron Fan blows '))}

## The Six-Eared Macaque
*Boss · Sun Wukong's realm · base life 9 · AI playbook: none*
Opening card: **The Second Self** (mtrump) x1 · 1 mana · modifier · Ward.
  Ward. The stolen luggage: at the start of their turn, he takes the top card of your deck. If it is an army member, a copy of it fights for him; anything else is simply lost.
    up: (s,o)=>fSteal(s,o,'The Six-Eared Macaque steals ')
- **Shadow Monkey** (mmon) x5 · 1 mana · army · 1/2
  A shadow with no shadow: when it enters, it takes the power and health of your newest army member.
    etb: (s,o,c)=>{const t=fNewest(o);if(t){c.a=pw(t);c.d=Math.max(1,th(t)-(t.def?2:0));log('A Shadow Monkey copies '+fNm(t)+'.')}}
- **Mimic Ape** (mape) x4 · 2 mana · army · 3/2 · Opportunist.
  Opportunist. It copies even your doubt: whenever you cast a spell, it gets +1/+1 permanently.
    oppCast: (s,o,c)=>{c.pa++;c.pd++}
- **Listening Ear** (mear) x2 · 3 mana · army · 2/5
  Six ears hear where everything is kept: when it enters, he steals the top 2 cards of your deck as well.
    etb: (s,o)=>{fSteal(s,o,'The Listening Ear finds ');fSteal(s,o,'The Listening Ear finds ')}
- **The Six-Eared Macaque** (mac6) x1 · 4 mana · army · 5/5 · Resilient.
  Resilient. The false Sage: at the start of their turn, it gains every keyword your army members have.
    up: (s,o,c)=>{const ks=new Set();cr(o).forEach(x=>x.f.split('').forEach(k=>{if('fwhrvdbsxyq'.includes(k))ks.add(k)}));ks.forEach(k=>fKey(c,k))}
- **Echo of the Staff** (mecho) x2 · 2 mana · spell
  His copied staff: deal damage to target army member equal to the power of your strongest army member.
    ai: (s,o)=>fAiKill(o,Math.max(0,...cr(o).map(pw)),3)
    fx: (s,o,t)=>{if(t)t.dmg+=Math.max(0,...cr(o).map(pw))}

## The Bull Demon King
*Boss · Sun Wukong's realm · base life 24 · AI playbook: none*
Opening card: **Fury of the Bull** (bfury) x1 · 1 mana · modifier · Ward.
  Ward. When one of your army members survives combat damage, rage grows by 1. At 4 rage, the Bull Demon King becomes the white bull. At the start of your turn, your army members get +1/+0 until end of turn.
    post: (s,o,c,hurt)=>{const n=hurt.length+hurt.filter(x=>isId(x,'bgrd')).length;if(n)fRage(s,n)}
- **Bull Guard** (bgrd) x5 · 2 mana · army · 2/4 · Range.
  A temper like dry grass: when it is damaged in combat and survives, it adds 2 rage instead of 1.
- **Buffalo Captain** (bcap) x5 · 2 mana · army · 3/3 · Ruthless. Bulldoze.
  Ruthless. Bulldoze. Gets +1/+0 for every 2 rage (at most +3).
    self: c=>[Math.min(3,Math.floor((sideOf(c).rage||0)/2)),0]
- **Horned Vanguard** (bhrn) x3 · 4 mana · army · 5/4 · Charge. Can only attack.
  Charge. Can only attack. Gets +2/+0 while the Bull Demon King is the white bull.
    self: c=>[sideOf(c).bf.some(x=>x.white)?2:0,0]
- **The Bull Demon King** (bdk) x1 · 5 mana · army · 6/7 · Resilient.
  Resilient. At 4 rage he becomes a white bull a thousand zhang long: +4/+4 and Bulldoze. If he arrives after the rage is full, he arrives as the bull.
    etb: (s,o,c)=>{if((s.rage||0)>=4)fWhite(c)}

## The Buddha's Palm
*Boss · Sun Wukong's realm · base life 25 · AI playbook: none*
Opening card: **The Five-Finger Mountain** (palm) x1 · 1 mana · modifier · Ward.
  Ward. Every step outward is still inside the hand: the fourth card you play each turn costs 2 more, plus 1 more for each Finger of the Mountain. Cards after it cost their normal amount. The hand comes down: at the start of your fifth turn, The Buddha's Palm comes into play from wherever it is.
    up: (s,o,c)=>{c.pt=(c.pt||0)+1;if(c.pt==4&&!s.bf.some(x=>isId(x,'plm'))){let x=null,i=s.hand.findIndex(y=>isId(y,'plm'));if(i>=0)x=s.hand.splice(i,1)[0];else{i=s.deck.findIndex(y=>isId(y,'plm'));if(i>=0)x=s.deck.splice(i,1)[0]}if(!x)x=mk('plm');if(cr(s).length>=AM
- **Stone Disciple** (pdis) x5 · 1 mana · army · 1/3
  He sat so still he became the mountain: at the start of their turn, +0/+1 permanently (at most +3).
    up: (s,o,c)=>{if((c.grow||0)<3){c.grow=(c.grow||0)+1;c.pd++}}
- **Finger of the Mountain** (pfin) x5 · 2 mana · army · 2/6 · Can only defend. Phalanx.
  Can only defend. One of the five pillars at the end of the world: while it lives, the Five-Finger Mountain's extra cost is 1 higher. The Sage writes his name on it: at the start of their turn, it takes 1 damage.
    up: (s,o,c)=>{c.dmg+=1}
- **Mountain Warden** (pgrd) x2 · 3 mana · army · 3/6
  The talisman, om mani padme hum: while it lives, your army members that cost 4 or more are sealed and can't attack, and the Five-Finger Mountain's extra cost falls on the third card you play each turn instead of the fourth.
    oup: (s,o)=>{cr(o).forEach(x=>{if(D[x.id][1]>=4)fFlagOn(x,'k','seal')})}
- **The Buddha's Palm** (plm) x1 · 4 mana · army · 5/9 · Can only defend. Resilient.
  Can only defend. Resilient. The mountain presses down: at the start of their turn, you take 3 damage.
    up: (s,o)=>{fHurt(o,3,'The Five Elements Mountain presses down. ')}

# Thoth

## The Tomb Robbers
*Regular 1 · Thoth's realm · base life 14 · AI playbook: none*
Hint: Cowards in numbers: they steal when they outnumber you and sell what they take
Opening card: **Grave-Goods** (trob) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, if you control more army members than your opponent, steal a random item or modifier of theirs (or a random card from their hand) for the rest of the fight.
- **Grave Robber** (grob) x5 · 1 mana · army · 2/1 · Charge.
  Charge. Strong in numbers: +1/+0 while they have more army members than you.
    self: c=>{const s=sideOf(c);return[fOut(s,oppOf(s))?1:0,0]}
- **Tunnel Digger** (tdig) x3 · 2 mana · army · 3/2
  It tunnels under the false passages: it can't be blocked while they have more army members than you.
    up: (s,o,c)=>{c.ub=fOut(s,o)?1:0}
    atk: (s,o,c)=>{c.ub=fOut(s,o)?1:0}
- **Black-Market Fence** (fence) x2 · 3 mana · army · 3/3
  When it enters, and at the start of their turn, if they hold stolen goods, they sell one: draw a card.
    etb: s=>{if((s.loot||[]).length)draw(s,1)}
    up: s=>{if((s.loot||[]).length){draw(s,1);log('The Fence sells stolen goods in the markets of Thebes.')}}
- **Master of Thieves** (mthief) x1 · 4 mana · army · 4/4 · Ruthless.
  Ruthless. When it enters, it steals a random card from your hand. The confession: when it dies, it names the gang, and each other robber takes 2 damage.
    etb: (s,o)=>{if(!o.hand.length)return;const x=fRnd(o.hand);o.hand=o.hand.filter(y=>y!==x);(s.loot=s.loot||[]).push(x);log('The Master of Thieves steals '+fNm(x)+' from your hand.')}
    die: s=>{const L=fTag(s,'rob');L.forEach(x=>{x.dmg+=2});if(L.length)log('Under questioning, the Master of Thieves names his gang.')}
- **Torchlight** (torch) x3 · 2 mana · spell
  They set the coffins alight: deal 2 damage to target army member, or 4 if it is already damaged.
    ai: (s,o)=>{const k=fTop(fTg(o).filter(x=>fHp(x)<=(x.dmg?4:2)));return k&&ev(k)>=2.5?{s:2.5+ev(k)*.8,t:k}:null}
    fx: (s,o,t)=>{if(t)t.dmg+=t.dmg?4:2}

## The Scorpions of Serket
*Regular 2 · Thoth's realm · base life 22 · AI playbook: none*
Hint: Every scorpion that dies or stings fills the venom pool; at five, Tefen stings your strongest army member
Opening card: **Serket's Venom** (serk) x1 · 1 mana · modifier · Ward.
  Ward. When one of your scorpions dies or deals combat damage to your opponent, add 1 venom. At 5 venom, your opponent's strongest army member dies, they lose 3 life, and the venom resets.
    allyDie: (s,o,c,x)=>{if(fScor.includes(x.id))fPool(s,isId(x,'sbrood')?2:1,'A scorpion\'s venom pools.')}
- **Scorpion Brood** (sbrood) x6 · 1 mana · army · 1/2 · Charge.
  Charge. One of the seven escorts: when it dies, it gives its venom to the pool twice over (+2). When it deals combat damage to you, +1.
    hit: s=>fPool(s,1,'A sting.')
- **Sand Stalker** (sstalk) x3 · 2 mana · army · 3/2
  It waits under the sand: after it blocks, the pool fills by 1.
    blk: s=>fPool(s,1,'The Sand Stalker strikes from under the sand.')
    hit: s=>fPool(s,1,'A sting.')
- **Serket's Handmaiden** (squeen) x2 · 3 mana · army · 3/3
  Serket heals stings as well as causing them: at the start of their turn, restore 2 health to each of their army members. When Tefen stings, Isis's mercy: your army members heal 1.
    up: s=>cr(s).forEach(x=>heal(x,2))
- **Scorpion King** (sking) x1 · 4 mana · army · 4/4
  The first king, named for the scorpion: gets +1/+1 for every 2 venom in the pool (at most +3/+3).
    self: c=>{const n=Math.min(3,Math.floor((sideOf(c).venom||0)/2));return[n,n]}
    hit: s=>fPool(s,1,'A sting.')
- **Sting of Serket** (sting) x2 · 2 mana · spell
  Spend 3 venom from the pool: destroy target army member. With less venom, it only deals 2 damage.
    ai: (s,o)=>{if((s.venom||0)>=3){const T=fTop(fTg(o));return T&&ev(T)>=4?{s:2+ev(T)*.8,t:T}:null}return fAiKill(o,2,2.5)}
    fx: (s,o,t)=>{if(!t)return;if((s.venom||0)>=3){s.venom-=3;fDestroy(t)}else t.dmg+=2}

## Servants of the Tomb
*Regular 3 · Thoth's realm · base life 12 · AI playbook: none*
Hint: Shabti servants die in their masters' place; the mummies endure
Opening card: **Shabti Oath** (shab) x1 · 1 mana · modifier · Ward.
  Ward. The first time each of your non-token army members dies, a 1/1 Shabti takes its place.
- **Shabti Servant** (shbs) x6 · 1 mana · army · 3/1
  "Here I am!": once each turn, when another of their army members dies, this servant dies in its place and that army member returns with 1 health.
    allyDie: (s,o,c,x)=>{if(s.answ===G.turn||isId(x,'shabt')||isId(x,'shbs')||!s.bf.includes(c)||!fRoom(s))return;s.answ=G.turn;const i=s.gy.indexOf(x);if(i<0)return;s.gy.splice(i,1);Object.assign(x,{dmg:Math.max(0,th(x)-1),tap:0,def:0,vn:0,rs:0,sick:1});fDestroy(c);s.bf.p
- **Tomb Mummy** (mumw) x3 · 3 mana · army · 4/4 · Resilient.
  Resilient. The preserved body: at the start of their turn, it is restored to full health.
    up: (s,o,c)=>{c.dmg=0}
- **Embalming Priest** (embp) x2 · 2 mana · army · 2/3 · Range.
  Seventy days of spells: when it enters, restore all their army members to full health. Their Shabti get +1/+1 permanently.
    etb: s=>{cr(s).forEach(x=>{x.dmg=0;if(isId(x,'shabt')||isId(x,'shbs')){x.pa++;x.pd++}})}
- **Mummy King** (tguard) x1 · 4 mana · army · 5/5
  The master they serve: their Shabti get +1/+1. At the start of their turn, a Shabti answers his call.
    aura: x=>(isId(x,'shabt')||isId(x,'shbs'))?[1,1]:[0,0]
    up: s=>{if(fSum(s,'shabt',1))log('A Shabti answers the Mummy King\'s call.')}
- **Waters of the Nile** (heal2) x2 · 2 mana · spell
  The Nile's yearly renewal: they gain 4 life and restore 2 health to each of their army members.
    ai: s=>{const hurt=cr(s).reduce((n,x)=>n+Math.min(2,x.dmg),0);return(s.life<=s.max-4||hurt>=3)?{s:3+(s.max-s.life)/2.5+hurt*.5}:null}
    fx: s=>{fGain(s,4);cr(s).forEach(x=>heal(x,2))}

## The Crocodiles of Sobek
*Regular 4 · Thoth's realm · base life 23 · AI playbook: none*
Hint: They drag your army into the river and grow fat on it; kill Sobek and the river gives everything back
Opening card: **Jaws of Sobek** (sobk) x1 · 1 mana · modifier · Ward.
  Ward. Opposing army members dragged under are held in the river, not killed. When Sobek dies, they return to their owner's hand.
- **Nile Crocodile** (croc) x5 · 2 mana · army · 3/3
  It lies on the bank like a log: +1/+0 (+2/+0 in defense form), and +1/+1 for each army member held in the river (at most +2/+2).
    self: c=>{const n=Math.min(2,fRiver(sideOf(c)));return[(c.def?2:1)+n,n]}
- **Nile Lurker** (lurk) x3 · 2 mana · army · 3/2
  The death roll: when it blocks an army member that has 3 or less health left, it drags it into the river before it can strike.
- **Priest of Sobek** (sobpr) x3 · 3 mana · army · 3/4
  The priests hang the sacred crocodiles with gold: their army members get +1/+0 for each army member held in the river (at most +3).
    aura: (x,c)=>[Math.min(3,fRiver(sideOf(c))),0]
    self: c=>[Math.min(3,fRiver(sideOf(c))),0]
- **Sobek, Lord of the Waters** (sobek) x1 · 5 mana · army · 5/6
  When it blocks an army member, it drags it into the river before it can strike. Gets +1/+1 for each army member held in the river. When it dies, the river gives them all back to your hand.
    self: c=>{const n=fRiver(sideOf(c));return[n,n]}
    die: (s,o)=>{const L=s.river||[];s.river=[];L.forEach(x=>o.hand.push(x));if(L.length)log('Sobek gives back what the water took: '+L.length+' army member'+(L.length==1?'':'s')+' return to your hand.')}
- **Drag Below** (drag) x2 · 2 mana · spell
  Drag below: a damaged army member of yours is dragged into the river.
    ai: (s,o)=>{const T=fTop(fTg(o).filter(x=>x.dmg>0));return T&&ev(T)>=3?{s:2+ev(T)*.8,t:T}:null}
    fx: (s,o,t)=>{if(t)fDrag(s,o,t)}

## The Jackals of Anubis
*Regular 5 · Thoth's realm · base life 17 · AI playbook: none*
Hint: Your dead are claimed by Anubis and led into the Hall; every soul they hold makes the pack stronger
Opening card: **Guides of the Dead** (anub) x1 · 1 mana · modifier · Ward.
  Ward. When an opposing army member dies, you claim it: it goes to your graveyard, not theirs.
    oppDie: (s,o,c,x)=>{const i=o.gy.indexOf(x);if(i<0)return;o.gy.splice(i,1);x.claim=1;s.gy.push(x);log('Anubis claims the soul of '+fNm(x)+'.');cr(s).filter(y=>isId(y,'jguard')).forEach(y=>{y.pa++;y.pd++;fGain(s,1)})}
- **Desert Jackal** (jack) x6 · 1 mana · army · 3/2 · Charge.
  Charge. The cemetery jackal: +1/+0 for each soul they hold (claimed dead, in their graveyard or the Hall; at most +3).
    self: c=>[Math.min(3,fSouls(sideOf(c))),0]
- **Jackal Guard** (jguard) x5 · 2 mana · army · 2/3 · Range.
  Guardian of the necropolis: whenever Anubis claims one of your dead, it gets +1/+1 permanently and they gain 1 life.
- **Wepwawet, Opener of Ways** (wepw) x2 · 3 mana · army · 4/3 · Ruthless.
  Ruthless. Opener of the ways: when it attacks, the other attackers can't be blocked this turn.
    atk: (s,o,c)=>{cr(s).filter(x=>x.att&&x!==c).forEach(x=>{x.ub=1})}
- **Jackal Packleader** (jpack) x1 · 4 mana · army · 4/4
  When it enters, and at the start of their turn, it leads one claimed soul into the Hall for good, and their Jackals get +1/+1 permanently.
    etb: (s,o,c)=>FOE.jpack.lead(s)
    up: s=>FOE.jpack.lead(s)
    lead: s=>{const x=s.gy.find(y=>y.claim);if(!x)return;s.gy.splice(s.gy.indexOf(x),1);s.hall=(s.hall||0)+1;cr(s).filter(y=>foH(y)&&foH(y).tag=='jack').forEach(y=>{y.pa++;y.pd++});log('The Packleader leads the soul of '+fNm(x)+' into the Hall.')}

## The Priests of Heka
*Regular 6 · Thoth's realm · base life 13 · AI playbook: none*
Hint: They curse the cards in your hand by name, and cursed cards hurt you to play
Opening card: **Execration** (heka) x1 · 1 mana · modifier · Ward.
  Ward. At the start of your turn, a random card in your opponent's hand is cursed.
- **Priest of Heka** (hekp) x4 · 1 mana · army · 2/2
  It commands by name: when it enters, a random card in your hand is cursed (costs 1 more).
    etb: (s,o)=>fCurseHand(o,1,'A Priest of Heka speaks a name: ')
- **Temple Cobra** (snake) x4 · 2 mana · army · 3/2 · Venomous.
  Venomous. The staff turned serpent: whenever you play a cursed card, it spits fire and you take 2.
    oppCast: (s,o,c,x)=>{if(x.cursed)fHurt(o,2,'The Temple Cobra spits fire. ')}
    oppEnter: (s,o,c,x)=>{if(x.cursed)fHurt(o,2,'The Temple Cobra spits fire. ')}
- **Magician of the Court** (hekmag) x2 · 3 mana · army · 3/4
  The wax figure is smashed: when it enters, a cursed card in your hand is destroyed.
    etb: (s,o)=>{const x=fRnd(o.hand.filter(y=>y.cursed));if(x){o.hand=o.hand.filter(y=>y!==x);bury(o,x);log('The court magician smashes the figure: '+fNm(x)+' is destroyed.')}}
- **High Priest of Heka** (hekhigh) x1 · 4 mana · army · 4/5 · Ward.
  Ward. At the start of their turn, he writes one more name: another card in your hand is cursed.
    up: (s,o)=>fCurseHand(o,1,'The High Priest writes a name on a pot: ')
- **Curse of the Pharaoh** (curse2) x3 · 2 mana · spell
  Target army member gets -2/-2, or -3/-3 if you hold a cursed card.
    ai: (s,o)=>fAiKill(o,o.hand.some(x=>x.cursed)?3:2,2.5)
    fx: (s,o,t)=>{if(!t)return;const n=o.hand.some(x=>x.cursed)?3:2;t.pa-=n;t.pd-=n}

## Ammit, the Devourer
*Elite · Thoth's realm · base life 14 · AI playbook: none*
Hint: Each turn your strongest army member is weighed: if it is too heavy, Ammit eats it
Opening card: **Devour the Unworthy** (ammt) x1 · 1 mana · modifier · Ward.
  Ward. The weighing: at the start of their turn, your army member with the most power is weighed against the feather (power 5, lighter for each Guardian of the Scales). If it is heavier, Ammit eats it: it is gone for good.
    up: (s,o)=>{const t=cr(o).filter(x=>pw(x)>=fFeather(s)).sort((a,b)=>pw(b)-pw(a))[0];if(!t)return;o.bf.splice(o.bf.indexOf(t),1);log('The heart of '+fNm(t)+' is heavier than the feather: Ammit eats it.');cr(s).filter(x=>isId(x,'ammit')).forEach(a=>{a.pa+=2;a.pd+=2}
- **Ammit, the Devourer** (ammit) x1 · 4 mana · army · 4/6 · Can only defend.
  Can only defend: she waits by the scales. Every heart she eats gives her +2/+2.
- **Wailing Soul** (soulw) x5 · 1 mana · army · 2/2
  It knows the weight of its heart: when it dies, the feather becomes 1 lighter (at most 2 lighter).
    die: s=>{if((s.light||0)<2){s.light=(s.light||0)+1;log('The feather grows lighter.')}}
- **The Unworthy Dead** (unwor) x4 · 2 mana · army · 3/3
  Hearts found heavy: when it deals combat damage to you, your strongest army member gets +1/+0 permanently (its heart grows heavier).
    hit: (s,o)=>{const t=fTop(cr(o));if(t){t.pa++;log(fNm(t)+'\'s heart grows heavier.')}}
- **Guardian of the Scales** (hguard2) x3 · 3 mana · army · 3/5
  Holds the plumb-line of the balance: the feather is 1 lighter while it lives.

## The Great Sphinx
*Elite · Thoth's realm · base life 11 · AI playbook: none*
Hint: Answer its riddle each turn and it rewards you; fail and the guardians grow
Opening card: **Riddle of the Sphinx** (sphx) x1 · 0 mana · modifier · Ward.
  Ward. At the start of their turn, the Sphinx names a card type. At the end of your turn, if you played a card of that type, it keeps its bargain and you draw a card; if not, you lose 2 life.
- **The Great Sphinx** (sphinx2) x1 · 5 mana · army · 5/7
  Horus in the horizon: it can only defend until you fail a riddle. Every riddle you fail gives it +1/+1.
    up: (s,o,c)=>{if(!G.rdFail){if(!c.f.includes('k'))c.f+='k';c.def=1}else c.f=c.f.replace('k','')}
    etb: (s,o,c)=>{if(!G.rdFail){if(!c.f.includes('k'))c.f+='k';c.def=1}}
- **Sphinx Guardian** (sphg) x5 · 3 mana · army · 3/4 · Flying.
  Flying. The avenue of sphinxes: their other army members get +0/+1.
    aura: ()=>[0,1]
- **Desert Sentinel** (sphs) x7 · 2 mana · army · 2/3 · Can only defend.
  Can only defend. Every riddle you fail gives it +1/+1.

## Apophis, the Serpent of Chaos
*Boss · Thoth's realm · base life 22 · AI playbook: none*
Opening card: **The Unmaking** (apep) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, your opponent's strongest army member is Erased: it loses its name, keywords and abilities.
- **Apophis, the Serpent of Chaos** (apepx) x1 · 5 mana · army · 5/7 · Venomous.
  Venomous. His gaze stops the sun boat: when it enters, your army members are tapped and don't untap next turn. He is never destroyed, only driven back: when it dies, it is shuffled into their deck.
    etb: (s,o)=>{cr(o).forEach(x=>fTap(x,1));log('The gaze of Apophis stops the boat.')}
    die: (s,o,c)=>{const i=s.gy.indexOf(c);if(i>=0){s.gy.splice(i,1);Object.assign(c,{dmg:0,pa:0,pd:0,rs:0});s.deck.splice(Math.random()*(s.deck.length+1)|0,0,c);log('Apophis is driven back into the dark. He will return.')}}
- **Spawn of Apophis** (apsp) x7 · 1 mana · army · 2/1
  From the coils of chaos, the coils of chaos: when it dies, a new Spawn of Apophis is shuffled into their deck.
    die: s=>fShuffle(s,'apsp',1)
- **Chaos Coil** (apcoil) x5 · 2 mana · army · 2/3
  To pass one is to forget the last: after it blocks an army member, that army member is Erased (it loses its name, keywords and abilities).
    blk: (s,o,c)=>{const cm=G.cmbLast;if(!cm)return;for(const[a,b]of Object.entries(cm.blk||{}))if(b==c.u){const A=o.bf.find(x=>x.u==a);if(A&&typeof thErase=='function')thErase(A,s)}}

## Set, Lord of the Red Desert
*Boss · Thoth's realm · base life 16 · AI playbook: none*
Opening card: **The Dismemberment** (setx) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, your opponent's strongest army member that costs 3 or more is Sundered: its Body and Spirit stay with them, but its Name is lost.
- **Set, Lord of the Red Desert** (setg) x1 · 5 mana · army · 5/6 · Ruthless.
  Ruthless. The contest: when it attacks, it wrestles your strongest army member first, and each deals damage equal to its power to the other.
    atk: (s,o,c)=>{const t=fTop(fTg(o));if(!t)return;t.dmg+=pw(c);c.dmg+=pw(t);log('Set and '+fNm(t)+' contend.')}
- **Beast of Set** (setb) x5 · 2 mana · army · 3/2 · Charge.
  Charge. When it deals combat damage to you, your weakest army member is torn apart (Sundered into its Body and Spirit; no Name for you).
    hit: (s,o)=>{const t=fLow(cr(o).filter(x=>!x.part&&!has(x,'w')));if(t&&typeof thSunder=='function')thSunder(t,s)}
- **Storm of the Desert** (setst) x4 · 2 mana · army · 2/2
  The red desert walks: at the start of their turn, each of your Bodies and Spirits takes 1 damage.
    up: (s,o)=>{const L=cr(o).filter(x=>x.part);L.forEach(x=>{x.dmg+=1});if(L.length)log('The storm scatters the pieces.')}
- **Sandstorm** (sand) x3 · 3 mana · spell
  Deal 2 damage to each opposing army member.
    ai: (s,o)=>{const L=cr(o),k=L.filter(x=>fHp(x)<=2).length;return L.length>=2&&k>=1?{s:3+k*3+L.length}:null}
    fx: (s,o)=>{cr(o).forEach(x=>{x.dmg+=2})}

## Sekhmet, the Eye of Ra
*Boss · Thoth's realm · base life 19 · AI playbook: none*
Opening card: **The Eye of Ra** (sekh) x1 · 0 mana · modifier · Ward.
  Ward. At the start of your turn, each of your army members gets +1/+0 permanently, and your rage burns you for 1 per army member you control.
- **Sekhmet, the Eye of Ra** (sekhg) x1 · 5 mana · army · 5/6
  Whenever one of your army members dies, she gets +1/+0 permanently. The red beer: whenever you gain life, she drinks, falls asleep and doesn't untap next turn.
    oppDie: (s,o,c)=>{c.pa++}
    end: (s,o,c)=>{o.beer=o.life}
    up: (s,o,c)=>{if(o.beer!=null&&o.life>o.beer){fTap(c,1);log('You gained life: Sekhmet drinks the red beer and falls asleep.')}}
- **Lioness of Sekhmet** (lion) x8 · 2 mana · army · 2/3 · Ruthless.
  Ruthless. The pride hunts together: gets +1/+0 for each other Lioness (at most +2).
    self: c=>[Math.min(2,fCnt(sideOf(c),'lion')-1),0]
- **Bringer of Plague** (plague) x4 · 3 mana · army · 3/3
  When it enters, each opposing army member takes 1 damage. Her priests are physicians: at the start of their turn, she gains 1 life.
    etb: (s,o)=>{cr(o).forEach(x=>{x.dmg+=1})}
    up: s=>fGain(s,1)