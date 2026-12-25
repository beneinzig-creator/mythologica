# The Cicones, Dec 22 2026 (Ben's changes)
Forced sims (every regular fight of Acts I-II is the Cicones, 4 heroes, BOT=2), ~540 fights a row; +/-4 overall, ~+/-12 on Ody Act I.
Run with `bal/suitors_2026-12/run.sh <html> <dir> "The Cicones" <tag> 5`, summarize with `an.py`.

| build | player win | Ody | Odin | Wukong | Thoth | Ody Act I | turns | life lost in wins |
|---|---|---|---|---|---|---|---|---|
| before (dawn turn 6) | 56 | 71 | 59 | 64 | 30 | 78 | 5.2 | 7.1 |
| dawn turn 4 only | 42 | 59 | 42 | 56 | 9 | 61 | 4.5 | 6.8 |
| **all of Ben's changes** | **37** | 47 | 39 | 55 | 9 | 46 | 4.4 | 6.9 |
| same, second run | 37 | 42 | 39 | 56 | 11 | 48 | 4.5 | 7.8 |

Correction: the old Hit and Run bounce looked active (hitRun is still called in resolve) but foes_greek.js replaces it with an empty function, so it never fires. The "bounce off" row is just a second run of the same deck.
AI fix from the trace: Burn the Granaries was being forced onto turn 1 for 0 damage; it's now never wanted or scored before dawn.
