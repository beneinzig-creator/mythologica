# The roulette wheel: who goes first (28 Dec 2026)
Only on Odysseus's fight table (`patch_table.py`). `patch_firstturn.py` decides (70% you, `ftAdd` changes it); the wheel only shows that result.
- `sim.js` rolls the marble. All pockets are alike to it, so the roll comes first and the colours are then laid so that it rests in the winner's.
- 20 pockets, one for every 5%. Blue is yours, red the foe's, drawn from the odds. Odds between two steps are rounded for the picture; the numbers beside it are exact.
- `roulette.js`: `look(u)` is the camera (0 = the painting, 1 = straight down), `A` in `play` is the timing. A click, Enter, Space or Escape jumps to the result; again puts the wheel away. Reduced motion: no camera move, no spin.
- `patch_roulette.py` starts it before the table's opening deal. Fights on the old screen keep the painted wheel (`patch_firstwheel.py`), which also steps in if the roulette's pictures don't load. Never both.
- Events that changed the odds with words (`ftAdd(..., {t})`) are listed under your number.
- Art `art/game/roulette/ody_*`: bowl, hub (owl), ball painted for this; pockets and partitions cut from the den's wheel. Another hero needs those six.

The wheel and its lettering lie in `.rfit`, a layer of their own beside the table's `.fit`: that frame cuts off at 16:9 (and fades by a mask, which Chrome clips wrongly with moving 3D pieces), so in taller windows the wheel lost its lower edge. `look()` copies the frame's and the camera's transforms onto it each frame.

**One more spin (29 Dec 2026).** `RLT.ask` (`may, img, name, on, go, no, end`) puts a thing on the cloth beside the wheel; the Prisoner's Crooked Knucklebone uses it (`patch_prisoner.py`). When the result stands, the wheel waits for `.rqa` (Spin again, Keep it). Spin again: the bone is thrown, and the same wheel with the same colours turns on; only the marble is rolled anew until it rests in the new winner's colour. The winner's column has the class `wins`, not `won`: that one belongs to the Victory lettering and moved it off the screen.
