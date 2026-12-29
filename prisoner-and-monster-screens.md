# Prisoner and Sleeping Monster: screen briefs

For Odysseus, Odin and Sun Wukong. Thoth and Act III come later. Same family as the Oracle, the den, the treasure, the gravesite, the fountain, the Library and the Occultist: a place you walk into, real objects you click, real cards.

What Ben decided is marked **(Ben)**. Everything else is my suggestion. Ben said on Dec 27 that the two spots are "not fully fleshed out yet" and asked for the gist, so expect details to move. **Never paint a number, a chance or a prize into a picture.**

Neither place costs action points up front.

| | Prisoner | Sleeping Monster |
|---|---|---|
| Rules | Built and tested (see 1.4) | Not built. The opponent you wake is still open (see 2.4) |
| Safe to paint now | Everything | The place, the monster asleep, stirring and awake |
| Safe to wire up now | Yes | No, only the look and the movement |

---

## 1. Prisoner

### 1.1 What it does
- Someone is locked up or tied up. You set them free, or you walk on **(Ben)**.
- What they do once they are free is chance, and the odds are against you **(Ben, Dec 29)**: 35 good to 65 bad. The prizes are big, the harm is mostly small.
- Walk on and they are still there if you come back. It works once.

| Key | Good or bad | Chance | What happens |
|---|---|---|---|
| `card` | good | 15 | One of his two cards for this hero, take it or leave it. They exist nowhere else |
| `bone` | good | 8 | The Crooked Knucklebone: once each fight, you may spin again to decide who goes first |
| `trim` | good | 6 | Up to 3 cards of your choice leave your deck |
| `owe` | good | 6 | He owes you a life: the first time you would drop to 0 this journey, you stay at 1. A wooden carving stands on the fight table until then |
| `stab` | bad | 26 | You lose 3 life; it can't kill you |
| `rob` | bad | 22 | You lose 1 action (3 life if you have none) |
| `steal` | bad | 10 | A random Rare is stolen (an Uncommon if you have none, never a Legendary) |
| `maul` | bad | 7 | You lose half your life; it can't kill you |

The cards (tooling/patch_prisoner.py, `PRC`): Autolycus, Prince of Thieves and The Raiders' Share (Odysseus); Vargr, the Outlaw and The Careful Knots (Odin); The One Under the Rock and The Peeled Seal (Wukong). Thoth has none yet: he gets the removal instead.

**Nothing on the screen may give the outcome away before it happens.** No shifty eyes for a bad one, no kinder light for a good one, no different sound. Ben turned down the Riddle Keeper because the answers would end up in a guide, and a clue here would do the same. One prisoner, one painting, one manner, whatever comes next.

### 1.3 Moments to stage
1. **Arrival.** They have heard you coming. Tired, watchful, hard to read. You should want to help and not be quite sure.
2. **Choosing.** Click the lock, rope or rock to set them free. Walking on is just as easy to find.
3. **Setting them free.** The hero does it by hand: the lock breaks, the knots are cut, the rock is lifted. Then a held breath: they stand up, and for a second nothing happens. That pause is the beat to remember.
4. **What they do.**
   - *Good:* they come towards you. They hold something out, a card, the knucklebone or a small carving, and wait for your answer; or they make cards of yours disappear.
   - *Bad:* it is quick. Your card is pulled away and they are gone, or a blow comes out of the dark. The stolen card must be seen, so the player knows what is lost.
5. **Used up.** An open cage, cut ropes, a hollow under the rock. Nobody there.

| Hero | Name on screen | Who | Setting |
|---|---|---|---|
| Odysseus | The Pirate Cage | A man the raiders left behind | A wooden cage on an empty beach, a dead fire, keel marks leading into the sea |
| Odin | The Bound Stranger | A man tied with great care, hood half over his face | A leafless ash tree in snow, many careful knots, no footprints but yours |
| Wukong | The Prisoner Under the Rock | Someone pinned under a boulder with a paper seal on it, only head and arms free | A mountain pass, moss, the seal old and peeling. An echo of Wukong's own 500 years |

**Painting rules:** adults only. No blood, no wounds, no torture, no nudity; they are held, not hurt. Keep the Bound Stranger clearly apart from Loki (no snake, no cave) and from Odin himself (no hanging, no spear, two eyes). The one under the rock is a man, not a monkey.

**Pieces that move:** the scene full and empty, the prisoner as a separate figure (held, and standing), and the lock, rope or seal.

### 1.4 How it connects
The rules are in `tooling/patch_events.py` in my worktree `.worktrees/bigmap`. They are **not committed yet**, because Ben hasn't been asked. Read them there; please don't edit or commit in that worktree.

- Place: `mkNode().t == 'captive'`. Titles: `evInfo('captive')`. Leave: `bt('hdone')`.
- Set free: `bt('evsfree')`. It settles everything at once, and the phase stays `'loc'`.
- Then `u = mkNode().used`: `u.t` = used up; `u.out = {k, good, r, n}`. `k` = the key above, `good` = 1 or 0, `r` = the card record for `join`, `gift` and `steal` (draw with `card(mk(r.id, r), ...)`), `n` = the life or action points gained or lost. `G.hubMsg` says it in words.
- `u.out` is saved with the run, so a reload can show how it ended without playing it again.
- An outcome that can't happen is swapped for one that can (healing at full life becomes action points, for example). Always read `u.out.k`, never work it out yourself.

---

## 2. Sleeping Monster

### 2.1 What it does
Ben likes this one ("That's really cool") as I described it: **sneak past for a small prize, or wake it for a hard fight with a Legendary to choose (Ben).** It lies on the outer edge of the map, as a reason to travel there.

My version of the sneaking:
- The monster sleeps on or around its treasure. You creep closer in **3 steps**.
- Each step gives a better prize, and each has a greater chance of waking it: about 15%, then 35%, then 60%.
- After any step you can slip away with what you have.
- If it wakes, you fight it at elite strength. Win, and you choose 1 of 2 Legendaries.
- You can also wake it on purpose, for the fight and the Legendary.

### 2.2 Moments to stage
1. **Arrival.** Huge, and asleep. The whole picture breathes: slow rise and fall, breath in the cold air, small things trembling with each snore. The treasure glints beyond it.
2. **A step.** The view moves closer and the monster fills more of the screen. Hold for one breath before anything is settled.
3. **It sleeps on.** The breathing settles again, and the prize is yours.
4. **It stirs.** After each step it sleeps less soundly: an ear, a claw, one eyelid. This is how the player feels the danger rise. It should show how far you have come, **not** whether the next step will wake it.
5. **It wakes.** The best beat of the screen. The breathing stops. Silence. One eye opens and finds you. Then the fight.
6. **Waking it on purpose.** A clear, separate action: a shout, a thrown stone, a hammer blow. It must never be clicked by accident while sneaking.
7. **Used up.** You slipped away: still asleep, the treasure thinner. You beat it: an empty bed.

| Hero | Name on screen | The monster | Setting |
|---|---|---|---|
| Odysseus | The Dragon of Colchis | The serpent that never sleeps, asleep for once, coiled round the oak where the Golden Fleece hangs | A sacred grove at night, the fleece the only light |
| Odin | Skrýmir's Rest | The giant so big that Thor slept in his glove and took his snoring for an earthquake | A forest clearing under snow; at first his side looks like a hill. His pack lies beside him |
| Wukong | The Nine-Headed Beast | The demon who stole a holy relic from a pagoda. Nine heads, and not all of them asleep at once | A drowned palace in Green Wave Lake, the stolen relic glowing among the coils |

**Painting rules:** no gore, no bones of victims in the foreground. Keep the Dragon of Colchis apart from Fáfnir (a serpent in a tree, not a dragon on a heap of gold), Skrýmir apart from the Jötnar we already have (sleepy and vast, not a warrior), and the Nine-Headed Beast apart from the Bull Demon King.

**Pieces that move:** each monster in three states from the same viewpoint, asleep, stirring and awake, plus the treasure as its own piece so that it can be taken.

### 2.3 What the prizes will be (not settled)
Suggested: step 1 an upgraded Uncommon, step 2 a choice of 2 Rares, step 3 a Legendary. Stage it as "a card is taken from the treasure", which fits whatever Ben picks.

### 2.4 What is still open, for Ben
1. **Who you fight.** Each realm has only 2 elites, and both already stand on every map, so the monster needs its own deck and trump. That is a proper opponent design and needs Ben's eye. Don't paint any cards for it yet.
2. **The names and monsters above.** He hasn't seen them.
3. **Whether you keep the prizes from earlier steps when it wakes.** I suggest yes.

---

## 3. Order of work

1. Finish what is open first.
2. One test painting for **Odysseus** for each of the two: the Pirate Cage, and the Dragon of Colchis asleep.
3. While Ben is away, carry on with what doesn't depend on his OK on the look: the movement (breathing, stepping closer, the pause after the prisoner is freed) and the working Prisoner screen, in your own branch with stand-in pictures.
4. Ben sees the test paintings when he is back. Odin, Wukong and the rest of the pieces come after that.
5. Nothing merges without Ben's say.
