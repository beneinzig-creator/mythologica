Act III (not written up, as asked): regulars 67% (Thoth 48), generals 55% (Thoth 37), elites 59% (Thoth 35), the Beast 79% (Thoth 67).

## Fuzz test

`tooling/ut79_fuzz.js` plays full runs for all four heroes, mixing the sim bot with random input: random cards and targets, offers, stance flips, attacks, Blood price, Undo, End turn at odd moments, and random market trades. After every step it checks for exceptions, stuck screens, cards in two places, unknown cards, NaN or negative numbers, and army members alive at 0 health.

Found on today's main and fixed in `tooling/patch_fuzzfix.py` (test: `ut80_fuzzfix.js`):
- **Heavenly Heist crash.** Wukong's Heist steals a copy of the enemy's top card. Enemy spells had no player targeting rule, so casting a stolen targeted spell (Mending Tide, Javelin Volley, Drowning Grip, Spear of Light, Fire from Heaven…) threw an error. Now it asks you for a target, like your own spells, and Afterimage no longer re-casts them.
- **Dead army members at the start of your turn.** Damage dealt as your turn starts (Apollyon's Five months of torment, Red Boy's spear-fire) wasn't followed by a death check, so army members at 0 health stayed on your battlefield all turn and could attack, block or be offered. They now die at once.

After the fix: 192 fuzzed runs (2,880 fights, 241 market visits) are clean, and the full test suite shows no regressions (ut62_hotseat2 is the known flaky test).
