# The Gambler's den with 9 games: brief for the painted screen

Rules: `patch_events.py` (`DEN`, `DWH`, `denPlay`, `denBone`, `denMask`, `denBt`), all tested in `ut85_events.js`. They are Ben's; the painted screen (`den.js`) only draws.
The painted screen is built (`den.js`, 2026-12-30); how it works and what to change where is in ORACLE-AND-DEN.md. `?oldplaces` shows the plain screens.

## The whole den
- **No more coins.** `used().co` and the three coins on the table are gone. Three of nine games lie there; each can be played once: `used().pl[game]` is 1 once played.
- `denWhy(game)` gives the reason a game is closed (played, or nothing to stake); use it instead of `DEN[g][3](G.p)`.
- A played game should look spent at a glance (put away, face down, or dark). When all three are played the den closes (`used().t`), as before.
- Drop "Play / 1 coin", "n coins left" and the coin sliding to the host. The coin pictures stay for Double or Nothing.
- Say "actions", never "action points"; "max life", never "max HP".

## Changed games
- **Wheel of Years** (`wheel`): `DWH=[-4,4,-4,4,-4,8,-4,4]`. No empty slots. Only the 8 is the gold jackpot (now `v>3`, should be `v>4`) and deserves the big burst.
- **Bones** (`dice`): no house roll any more. One die at a time, added up.
  - `G.evs={k:'bn',g:'dice',d:[rolls],t:total}`: the newest roll is the last in `d`. `evt0` rolls again, `evt1` stops (only from 10 up).
  - Result `{k:'dr',g:'dice',d,n}`: `n` = actions won (0, 1, 2; missing when over 12).
  - Wanted: earlier dice stay on the table in a row, each new one tumbles in beside them (up to 12 dice in the rarest case), a big running total, and 10 / 11 / 12 with their prizes in sight (nothing, 1 action, 2 actions). Tension on a 10; a heavy moment when it goes over 12 and 5 life goes. The dice should look like carved bone, so the name makes sense: dice were first made of knucklebones.
- **High or Low** (`hilo`): "2 actions", and **the same cost is a redo** (Ben): neither right nor wrong.
  - After a tie `G.evs` is a new `hilo` state with the same `n`: `tie` = the deck index of the card that tied, `q[n+1]` = the new card in its place, `tn` = ties so far. A later place in `q` can change too (small decks): go by `q`, not by the row you dealt at the start.
  - Wanted: the tied card turns over so you see it costs the same, "The same cost. Guess again.", it is laid aside, and the host deals a new face-down card into the gap. Remove "The same counts as right."

## New games
- **The Masked Four** (`mask`): takes a card (`dc`, only an Uncommon; `denOk`).
  - `{k:'mk',g:'mask',i,st,q,see,pk}`. `st:0`: the house's 4 cards face up (a Rare, an Uncommon, 2 Commons); `evt0` turns them over. `st:1`: `q` is the shuffled order as they now lie; `evt0`-`evt3` picks.
  - `evt4` switches looking on or off (`pk`), free until used; with `pk` on, `evt0`-`evt3` looks at that card and costs 3 life. `see` = the card looked at, -1 = none. Once only. Closed at 3 life or less.
  - Result `{g:'mask',show,q,i,old}`: `i` = the picked place, `old` = the card it replaced. Turn the other three over too, so you see what you missed.
  - Wanted: the four wear masks when turned over (a mask on each card back, own style per realm), a real shuffle you can't follow, the staked card held by the host.
- **The Long Shot** (`shot`): `{k:'sh',g:'shot'}`: `evt0`-`evt3` names 1 to 4, `evb` goes back (nothing paid yet).
  - Result `{g:'shot',v,n,show}`: `v` = the roll, `n` = the number named, `show` = the Legendary, only on a hit. A miss costs 2 max life.
  - Wanted (Ben): a **four-sided, pyramid-shaped die**, in the same bone and per-realm style as the six-sided ones. Read it like a real one: the number stands upright along the bottom edge or at the tip on all three visible sides, and the result has to be unmistakable. A hit is the biggest moment in the den.

## Resting props on the table (`DP`)
`mask`: four masked card backs fanned out. `shot`: the pyramid die on its own. `dice`: the bone dice and the cup.
