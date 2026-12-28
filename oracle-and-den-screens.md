# Oracle and Gambler's den: screen briefs

For Odysseus, Odin and Sun Wukong. Thoth and Act III come later. Same family as the painted campfire, crafting table, altar and market: a place you walk into, with real objects you click, and real cards.

What Ben decided is marked **(Ben)**. Everything else is a suggestion and open to better ideas.

---

## 1. The Oracle

**What it does (Ben)**
- A person with a crystal ball, or some other way of seeing the future.
- You get ONE of two things, for free:
  1. **Lift the fog** on the map, a long way around the Oracle.
  2. **See the guardian** (boss) who waits at the end of this act.
- If you chose to see the guardian, you may then change it, once, for free. You are told only that it changed, never to whom.
- No action points anywhere on this screen.

**Moments to stage**
1. **Arrival.** The seer sits behind the seeing-object, which is dark or clouded. Two clear choices: "Lift the fog" and "See who waits at the end".
2. **Lift the fog.** The mist in the seeing-object is drawn out or blown away, and for a second the land shows inside it. Line: "The fog draws back for a long way around."
3. **See the guardian.** The mist thickens, then the guardian's existing painting forms inside it. Name, and the text of its opening trump, underneath. Then two choices: "Change who waits" or leave. The player can also leave and come back to change it later.
4. **Change who waits.** The guardian's face breaks up and the object clouds over completely. A shape must NOT be recognisable: no silhouette, colour or sound that hints at the new one. Line: "It is done. Someone else waits for you now."
5. **Used up.** The object is dark and the seer is finished with you.

**Per hero**

| Hero | Name on screen | Who | Seeing-object | Setting |
|---|---|---|---|---|
| Odysseus | The Oracle of Delphi | The Pythia, veiled, on her bronze tripod | A wide bronze bowl of dark water, with vapour rising from a crack in the rock; pictures form on the water and in the smoke | A low stone chamber under the temple, laurel branches, one shaft of light |
| Odin | The Seeress's Mound | A dead seeress, woken and unwilling, hooded, with an iron staff | A ball of cloudy rock crystal held in her hands, lit from inside by cold blue-green light | An opened burial mound at night, snow at the entrance, grave goods around her |
| Wukong | The Fortune-Teller of Changan | Yuan Shoucheng, a calm and amused old scholar | A large glowing pearl on a carved stand, with tortoise shell and coins beside it | A small lamplit shop in the city at dusk, hanging charts, rain outside |

Keep the Norse one clearly apart from the market (Mimir's head at the well), so no well and no water.

---

## 2. The Gambler's den

**What it does (Ben)**
- You get 3 free coins. The house offers 3 of 7 games. Each play takes 1 coin, and any game can be repeated.
- The win-or-lose games run 55-45 in the player's favour. If that proves too generous it may become 50-50, so **never paint a percentage or number into a picture**. The game supplies them as text.

**The room**
One table seen from the player's seat, with the host behind it. The 3 offered games lie on the table as objects. Click one and it comes forward with what is at stake and what can happen; then "Play (1 coin)" or "Put it back". Your 3 coins lie on your side, and paying slides one across to the host. The game is then played on that same table. When the coins are gone, the host sweeps the table clear.

| Hero | Name on screen | Host | Setting | Coins |
|---|---|---|---|---|
| Odysseus | Palamedes' Dice | Palamedes, clever and too friendly | A tent in the Greek camp at night, oil lamps, soldiers watching | Silver, with an owl |
| Odin | The Dice of Hising | A one-eared old island king in furs | A turf hall by the sea, whale-oil light, a storm outside | Cut silver and ring-money |
| Wukong | The Immortals' Wager | Three smiling Taoists | A stone table on a cloud terrace, pines, a crane, peach wine | Bronze coins with a square hole |

**The 7 games**

| Game | Rules the screen has to show | How I picture it |
|---|---|---|
| **Wheel of Years** | Spin for max HP. 8 equal slots in this order: -2, +2, 0, -2, +4, -2, 0, +2 | A heavy wheel beside or on the table. It slows and ticks, and nearly stops on the slot before. Ody: a painted chariot wheel. Odin: a round shield with runes. Wukong: a bronze zodiac disc. Losing slots look dead and grey, +4 is gold |
| **The Anvil** | Choose a card. 55%: choose 1 of 2 upgrades. 45%: it is damaged for good (costs 1 more, or loses 1 power or 1 health) | A small table anvil. Reuse the crafting-table hammer blow. A win rings and glows. On a miss the hammer slips and leaves a real dent on the card, then the changed number shows |
| **Bones** | 2 dice each. Higher: heal 6 life. Lower: lose 4. Tie: nothing | Real tumbling dice, the house first so your own throw decides it. Ody: knucklebone-white dice. Odin: antler dice with ring dots. Wukong: jade dice |
| **Cut the Deck** | Choose a card you want gone. 55%: it leaves your deck. 45%: it stays and a random Common joins it | Your card is pushed into a deck and the host cuts with a knife. Win: the card is sliced and falls apart. Lose: the host turns over an extra card and slides both to you |
| **Two Cups** | Choose a card, not a Legendary. 55%: it comes back with a copy. 45%: it is gone | The card shrinks to a token under one of 2 cups, they shuffle fast, you pick one. Ody: clay wine cups. Odin: drinking horns set upside down. Wukong: lidded tea bowls |
| **Double or Nothing** | You stake 1 of YOUR OWN action points on top of the coin. 55%: it becomes 2. 45%: lost. Then take the 2, or flip once more for 4 | One big coin, thrown high and caught on the host's hand. The staked point is visibly taken from your side first. Winnings pile up in a pot, and "Take it" or "Flip for 4" is the tense moment |
| **High or Low** | A card from your deck is shown. Will the next one cost more or less? The same cost counts as right. 1 right: heal 3 life. 2 right: 2 action points. 3 right: a random Rare. One mistake loses it all | Your real cards dealt in a row of 4, face down but the first. Three prizes sit along the far edge and light up one by one. "Stop" is always there after the first right answer |

**Feel:** quick. A play should be about 2 to 4 seconds from paying to result, because it can happen 3 times in one visit. Losing should feel fair and a little funny, not grim. Reduced motion: show the result at once.

---

## 3. How it connects to the game

- The rules are in `/Users/beneinzig/Desktop/Mythologica/.worktrees/bigmap/tooling/patch_events.py`. **Read only, please:** that worktree is mine and still being changed. Nothing in it is committed yet.
- The screens should only draw. The rules decide every result as soon as the button action is called, so call the action first or hold it until the animation needs it, and always animate towards what the game says.
- Which place: `mkNode().t` is `'oracle'` or `'den'`. Phase is `'loc'` in the room and `'evt'` during a den game. Leave with `bt('hdone')`.
- Titles and lines: `evInfo('oracle')` and `evInfo('den')` give `[name, line]` for the current realm.

**Oracle** (`u = mkNode().used`)
- Fog offered only if `evFog()` is true. Actions: `evsfog`, `evsask`, `evsswap`.
- `u.see` = guardian revealed. `u.t` = finished. The guardian is `BOSS[evGuards()[0]]`; read it only while `u.see && !u.t`.
- On maps without fog (Thoth, Act III, phones) only "See who waits" is offered, so the layout must work with one choice.

**Den**
- `u.gm` = the 3 games offered, `u.co` = coins left. `DEN[k]` = `[name, stake, rules text, p => reason it can't be played]`. Start with `evs` + key: `wheel anvil dice cut cups pot hilo`.
- During a game, `G.evs.k` is: `dc` choose a card (`evc` + index, `denOk(game, rec)` says which are allowed, `evb` backs out for free), `du` choose an upgrade (`evu0`, `evu1`), `cups` (`evt0`, `evt1`), `pot` (`evt0` take, `evt1` flip; `n` = size of the pot), `hilo` (`evt0` higher, `evt1` lower, `evt2` stop; `q` = the 4 cards, `n` = right so far), `dr` result (`ttl`, `msg`, `evk` continues).
- In a result: wheel `s` = slot 0 to 7 (values in `DWH`); dice `a` and `b` = your dice and the house's; `show` = the card, `lost` = it is gone.
- Two Cups: the 55-45 is decided when a cup is pressed, whichever it is. So put the card under the pressed cup on a win and under the other on a loss, and never let the shuffle be trackable.
- After the last coin the game goes back to the room by itself with `u.t` set.

---

## 4. Order of work

1. Two test paintings for **Odysseus** first: the Oracle and the den. Show Ben and wait for an OK on the look before painting the rest.
2. Then the same two for Odin and Wukong, plus the objects.
3. Then the working screens, in your own branch, as two new places next to camp, craft, altar and market. This step needs the rules above in your branch: I will send the branch name once Ben lets me commit it.
4. Nothing merges without Ben's say.

**Also good to know:** on my branch the market changed. It no longer takes life or max HP, Blood for Craft and the Blood Mirror are gone, and there are two new quests, `parcel` and `hunt`, that have no object of their own yet. Nothing to do now; it comes up when the branches meet.
