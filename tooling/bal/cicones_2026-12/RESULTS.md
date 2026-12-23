# The Cicones, Dec 22 2026 (Ben's changes)
Forced sims (every regular fight of Acts I-II is the Cicones, 4 heroes, BOT=2), ~540 fights a row; +/-4 overall, ~+/-12 on Ody Act I.
Run with `bal/suitors_2026-12/run.sh <html> <dir> "The Cicones" <tag> 5`, summarize with `an.py`.

| build | player win | Ody | Odin | Wukong | Thoth | Ody Act I | turns | life lost in wins |
|---|---|---|---|---|---|---|---|---|
| before (dawn turn 6) | 56 | 71 | 59 | 64 | 30 | 78 | 5.2 | 7.1 |
| dawn turn 4 only | 42 | 59 | 42 | 56 | 9 | 61 | 4.5 | 6.8 |
| **all of Ben's changes** | **37** | 47 | 39 | 55 | 9 | 46 | 4.4 | 6.9 |
| same, hidden Hit and Run bounce off | 37 | 42 | 39 | 56 | 11 | 48 | 4.5 | 7.8 |

The hidden bounce (an unblocked Cicone that hits goes back to hand, free to replay) is a leftover of the old trump; no card text mentions it. It makes no measurable difference. It's still on, pending Ben.
AI fix from the trace: Burn the Granaries was being forced onto turn 1 for 0 damage; it's now never wanted or scored before dawn.
