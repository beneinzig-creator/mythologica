# The Prisoner as a place (27 Dec 2026)

Code: `captive.js` (part of `places.js`), the scene `capt()` in `scene.js`. Rules, chances, names and texts stay in `patch_events.py` (`CAPT`, `capFree`, `evInfo`).
Painted for Odysseus (the Pirate Cage), Odin (the Bound Stranger) and Wukong (the Prisoner Under the Rock). `CAPH` lists who is painted; anybody else keeps the plain screen.

- **The place.** Odysseus: `ody_captive` (door off, he sits there) and `_o` (nobody). Wukong: `wukong_captive` (he lies in the hollow) and `_o` (empty). Odin: one painting, the bare tree; the man in front of it is a sprite from the start. `_d` is the depth.
- **The man** is a set of poses, each its own painting: `st` stands, `w1` `w2` one step with each leg, `g1` `g2` holds out a hand, `b1` `b2` `b3` draws back, springs, lunges (Wukong also `u1` `u2`, getting up). `CPO` holds their measures: width against a standing man's height, height against width, where the head is, where the soles are. All share one scale, one ground line, and level eyes. `pose()` changes from one to the next at once: with a fade both were seen together for a moment, and he had three arms; `steps()` walks.
- **Being freed** is in `CFREE`, one function per hero: three blows on the lock and the door; three cuts, each length of rope slides off and stays lying in the snow; the seal comes off and the stone rolls away. The change from the painted man to the walking one is always covered: darkness in the cage, snow off the branches, dust.
- After that all three are the same: two steps, a held breath of 1.15 s, then `capGood` or `capBad`. The rules settle everything at the first click, and nothing before the end of that breath may differ between outcomes.
- `rob` looks like a gift until the dusk falls, so his face never gives it away.
- **Gifts wait for an answer** (29 Dec 2026): phase `evt`, `G.evs={k:'cap',sel}`. The bone and the carving lie in his open palm (`PALM`, `capGive`) and the camera comes closer; after a reload `capBack()` puts him there again. `capAsk()` shows the thing he holds out (`CAPS` has the words) and the buttons `evp1` (take), `evp0` (leave, cards only); `trim` uses `rows()` with `evc<i>` and `evk`. A reload comes back to the same question.
- The things: `art/game/places/pr_bone.webp`, `art/game/table/idol_<hero>.webp`. The carving on the fight table is in `patch_prisoner.py` (`IDP` = where it stands and how wide).
- A reload in the middle shows the empty place and the result in words.
- `puff()` throws up dust or snow (a canvas over the scene, `.dst`).
- Another hero needs: the place and its depth, the poses, a line in `CPO`, `CPR` and `CAPH`, and a function in `CFREE`.
- Sounds: `cue('cap.…')`: hit, lockfall, door, cut, ropefall, seal, stone, rise, step, pause, come, gift, heal, road, rob, lunge, steal, blow.
