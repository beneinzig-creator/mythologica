# The "who goes first" wheel

Code: `patch_firstwheel.py`. Rule and odds: `patch_firstturn.py` (see FIRST-TURN.md). Art: `art/game/first/`.

- `ftSpin(odds, winner)` shows the wheel and resolves when it is gone. It only plays the result it is given.
- The split is drawn from the number every time. Never paint it into the picture.
- One wheel per hero (`FWH`): `c` centre, `i`/`o` inner and outer edge of the plain field, `h` height, all as parts of the picture's width.
- Wukong's staff turns over a still compass (`needle`). The other wheels turn under a fixed pointer, and their middle stays upright.
- Timing is in `FWD` (milliseconds): about 2.7 seconds in all. A click, Enter, Space or Escape jumps to the result; again closes it.
- Reduced motion shows the result without a spin.
- Active changes to the odds that carry words (`ftAdd(..., {t: '...'})`) are listed under the result.
- Files per hero: `<hero>_wheel`, `_ptr` (point at the bottom), `_p` (your emblem), `_e` (the opponent's).
