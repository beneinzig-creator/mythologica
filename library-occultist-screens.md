# Forgotten Library and Occultist: screen briefs

For Odysseus, Odin and Sun Wukong. Thoth and Act III come later. Same family as the Oracle, the Gambler's den, the treasure, the gravesite and the fountain: a place you walk into, real objects you click, real cards.

What Ben decided is marked **(Ben)**. Everything else is a suggestion and open to better ideas.

Neither place costs action points. The Library is free; the Occultist is paid in life or max life **(Ben)**.

---

## 1. Forgotten Library

**What it does**
- 5 pages in random order: 3 spells found only here, 1 upgraded Rare and 1 of the hero's Legendaries.
- You see one page at a time **(Ben)**. **Take it**, and the visit is over. Or **turn the page**, and it is gone for good. The fifth page can't be turned.
- The screen says "Page 2 of 5" and whether the Legendary is still ahead, is this page, or is already behind you.
- You can leave and come back; you stay on the same page.

**Moments to stage**
1. **Arrival.** Dark, dusty, abandoned. Your lamp is the only light, and it is almost out.
2. **The page.** One card at a time, big enough to read, lying on the open page or scroll. A Legendary should be felt before it is seen.
3. **Turning.** The beat to remember. The page burns, crumbles or washes away, so it is plain it won't come back. The lamp gets a little lower with each turn: that is the counter.
4. **Taking.** The card lifts off the page and comes to you, the lamp goes out.
5. **Used up.** A dark room.

| Hero | Name on screen | Setting | What the pages are |
|---|---|---|---|
| Odysseus | The House of the Muses | A Greek hall of scrolls with its roof fallen in, moonlight, ivy, statues of the Muses | Papyrus scrolls that crumble as they are rolled on |
| Odin | Sága's Hall | Sökkvabekk, the goddess Sága's hall under cold waves: dark water behind the windows, two empty cups on the table | Rune-carved wooden leaves; the water takes each one |
| Wukong | The Scripture Pavilion | A tall wooden pavilion of sutra shelves, paper lanterns, dust in the air | Folding sutra books; some leaves are blank |

---

## 2. Occultist

**What it does**
- 3 of 6 rituals are offered. Do as many as you can bear, each one once. Leave, and the others wait.
- You pay only when a ritual goes through, so stepping back is free. A ritual can never kill you.

| Key | Ritual | Price | What it does | What the player picks |
|---|---|---|---|---|
| `ink` | Blood Ink | 5 life | Upgrade one card twice | 1 card, then an upgrade, then a second one |
| `twin` | The Double | 4 max life | Copy any card in your deck, even a Legendary (no curses) | 1 card |
| `soul` | Two Souls, One Body | 4 life | Destroy one army member in your deck. Another one gains its power and health | 2 army members |
| `pact` | Blood Pact | 3 max life | From now on the card costs 2 life instead of mana | 1 card |
| `unb` | The Unbinding | 4 life | Remove up to 2 cards, even curses that can't be removed anywhere else | 1 or 2 cards |
| `dem` | The Summoning | 6 life | Choose 1 of 2 demons for your deck | 1 of 2 demons |

**Moments to stage**
1. **Arrival.** The occultist is there and has been expecting you. Calm, polite, and not to be trusted.
2. **The three offers.** Three objects on the table or floor, one per ritual, rather than three signs. Name, price and effect must be readable. Life and max life must look different: max life never comes back.
3. **The ritual.** Pick the card or cards, then watch it happen. Each ritual could have one strong picture of its own: ink written in blood, a reflection stepping out of a mirror, two shapes becoming one, a seal pressed into a card, a chain breaking, something climbing out of a circle.
4. **Paying.** The player feels the price: the number falls and the light changes.
5. **Afterwards.** That object is spent, the others stay. When all three are done, the occultist is satisfied.

| Hero | Name on screen | Who | Setting |
|---|---|---|---|
| Odysseus | Medea | The sorceress of Colchis, with herbs, a bronze cauldron and a sickle | A moonlit garden of poisonous plants, a low fire under the cauldron |
| Odin | Gullveig | The witch the gods burned three times, alive after each; gold on her, old burns, embers still in her hair | A burnt-out hall, ash, spears still standing where they held her |
| Wukong | The White Deer Spirit | The deer demon who posed as a Taoist and sold a king a long life: an old man in fine robes with the shadow of antlers | A rich palace chamber for making elixirs, jars and incense, something wrong in the jars |

**Painting rules:** no nudity and no gore. In the Wukong story the elixir was to be made from children's hearts: **no children, no hearts, not even hinted at.** Keep Medea apart from Circe (herbs and night, no pigs, no palace) and Gullveig apart from the Seeress (fire and gold, not blue-green light and a hood).

---

## 3. Cards that need art (9)

Only these two spots give them, to any hero, so they need a neutral look like the found cards. They use an emoji and a plain frame today. Numbers may still move, so never paint a number into a picture.

- **Library spells:** old paper, ink, candlelight.
- **Demons:** dark and clearly not one of the hero's own army.

**Library spells (6)**

| Id | Card | Cost | Rarity | Text |
|---|---|---|---|---|
| `lknow` | Forbidden Knowledge | 1 | Rare | Put any card from your deck into your hand. |
| `lburn` | Burn the Shelves | 2 | Rare | Discard your hand. Draw 5 cards. |
| `lnames` | Names of the Dead | 1 | Rare | Return 2 cards of your choice from your graveyard to your hand. |
| `lsil` | Silence | 1 | Rare | Target opposing army member loses all its abilities. Draw a card. |
| `lword` | The Wordless Page | 0 | Rare | When it comes into your hand, it becomes a random Legendary from your hero's cards and costs 1 less. |
| `llast` | The Last Chapter | 3 | Legendary | Take another turn after this one. Works once each fight. |

**Demons (3)**

| Id | Card | Cost | Power/health | Text |
|---|---|---|---|---|
| `ddemon` | Bound Demon | 2 | 7/7 | At the start of your turn, lose 1 life. |
| `dfam` | Blood Familiar | 1 | 2/3 | The first time you lose life each turn, draw a card. |
| `dhung` | The Hungry One | 2 | 3/3 | Each time it destroys an army member in combat, it gets +2/+2 permanently. Charge. |

**The Blood Pact mark.** A card bound by Blood Pact shows a red 2 (class `blc`) where its mana cost was. A small blood seal there would help: it must read as "life, not mana" at hand size and on phones.

**Watch list:** The Last Chapter and Blood Pact may change for balance. Leave those two for last.

---

## 4. How it connects to the game

- The rules are committed and pushed on `feat/big-map` at **`e6516d0`**, in `tooling/patch_events.py`. My worktree is **read only, please**; take the commit into your own branch.
- The screens should only draw. The rules decide everything as soon as the button action is called, so animate towards what the game says.
- Which place: `mkNode().t` is `'library'` or `'occult'`. Leave with `bt('hdone')`.
- Titles and lines: `evInfo('library')`, `evInfo('occult')` give `[name, line]` for the current realm.
- `u = mkNode().used`; `u.t` = used up.

**Library** (phase stays `'loc'`)
- `evPages(mkNode())` = the 5 card records, saved with the run. Draw one with `card(mk(r.id, r), ...)`. `u.pg || 0` = the current page, counted from 0.
- `bt('evstake')` and `bt('evsturn')`. Turning does nothing on the last page.
- Please never show the pages still to come. The Legendary is the record with `RAR[r.id] == 'L'` that is not in `EVL` (The Last Chapter is Legendary too, but it is a library spell).

**Occultist**
- `ritInit(mkNode())` = the 3 keys on offer. `RIT[k]` has `n` (name), `t` (text), `life` or `max` (price). `ritPrice(k)` = the price as text. `ritWhy(mkNode(), k)` = why it can't be done now, empty when it can. `(u.r || {})[k]` = already done.
- Start one with `bt('evs' + k)`. The phase becomes `'evt'` and `G.evs` holds the step:
  - `G.evs.k == 'oc'`: pick cards with `bt('evc' + i)`, `i` = index in `G.p.recs`. Allowed when `RIT[G.evs.g].ok(G.p.recs[i])`. `G.evs.sel` = picked so far. The Unbinding is confirmed with `bt('evk')`.
  - `G.evs.k == 'ou'`: Blood Ink. Card = `G.p.recs[G.evs.i]`, upgrades in `G.evs.o` (label: `koLabel(o, mk(r.id, r))`), choose with `bt('evu' + j)`. Life is paid with the first upgrade; from then on `G.evs.paid` is set and Back no longer works.
  - `G.evs.k == 'od'`: The Summoning. The two demons are `mkNode().dem`, choose with `bt('evp' + j)`.
- `bt('evb')` = Back. When a ritual is done the phase is `'loc'` again and `G.hubMsg` says what happened.

**In a fight:** Forbidden Knowledge and Names of the Dead use the same "choose a card" overlay as the Torn Map: `evMapHtml()`, open while `evAsks()`. `G.tpw` is `'map'`, `'know'` or `'names'`, so one design can serve all three.

---

## 5. Order of work

1. Finish what is open first: Oracle and den, then treasure, gravesite and fountain.
2. One test painting for **Odysseus** for each of these two. Show Ben and wait for an OK on the look before painting the rest.
3. Then Odin and Wukong, plus the objects, the 9 cards and the Blood Pact mark.
4. Then the working screens, in your own branch.
5. Nothing merges without Ben's say.
