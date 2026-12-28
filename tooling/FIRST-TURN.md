# Who goes first

Code: `patch_firstturn.py`. Test: `ut92_firstturn.js`. Decided by Ben, December 27, 2026.

## The rule
- At the start of every combat (regular, elite, boss) the game decides who takes the first turn: **70% you, 30% the opponent**.
- Whoever goes **second starts with one extra card**: 5 in the opening hand instead of 4. Duels already worked this way.
- If the opponent goes first, it takes a normal turn (2 mana, draws a card), then your turn 1 starts.
- Lessons always start with you, with no extra cards. Hot-seat and online duels keep their own rule.
- The Sandbox uses the same rule as a run.

## Changing the odds during a run
The base is `FTB`. Everything else is a list of changes saved with the run (`G.ftm`). They add up, and the total stays between 0 and 100.

| You want | Call |
|---|---|
| +10 points for the rest of the run | `ftAdd('oracle', 10)` |
| -20 points for the next 2 fights | `ftAdd('storm', -20, {fights: 2})` |
| +15 points until this act ends | `ftAdd('favour', 15, {act: 1})` |
| Surely go first next fight | `ftAdd('omen', 100, {fights: 1})` |
| Words for the player | add `t: 'Athena watches over you'` |
| Take a change away | `ftDrop('storm')` |
| Current odds, and what makes them up | `ftOdds()`, `ftMods()` |

Calling `ftAdd` twice with the same name stacks. Both calls return the new odds.

## Good to know
- **Reloading can't spin again.** Reloading restarts a fight, so each fight's spin is fixed by a seed saved with the run (`G.fts`). Better odds can still turn a loss into a win, because the same spin is compared with the new odds.
- **The opponent's opening turn is turn 0.** Turn numbers count your turns, so "from turn 4" rules still give you the same number of turns first.
- `G.fst` is who starts (`'p'` or `'e'`), `G.fto` the odds used in this fight, and `G.ftu` the changes that made up those odds (`{k, n, t}`). In a fight, use `G.ftu`: a one-fight change has already left `ftMods()` by then.
- For testing, set `FTF='e'` or `FTF='p'` in the console before a fight.

## The wheel
Built in `patch_firstwheel.py` (see FIRST-WHEEL.md); fights at the table use the bronze roulette in `patch_roulette.py` (see roulette/ROULETTE.md). Ben, Dec 28: use the current wheels for now, with this rule, in feat/big-map.

Define `ftSpin(odds, winner)` and return a promise. The rule calls it after the intro is clicked away and before anyone's first turn, for both results, and waits for it (20 seconds at most, so a broken wheel can't trap a fight). It must only show the result. Until it exists, a line of text says who starts.
