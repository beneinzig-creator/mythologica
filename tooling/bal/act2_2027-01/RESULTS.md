# Act II in the own realm: Odysseus and Odin (2027-01-02)
Hero win rates with the improved bot (BOT=2), whole journeys through Acts I-II. Final build (r9) pooled with r8 for decks that did not change in between.

```
ody   Regular   The Furies                           55% 192
ody   Regular   Heracles, Driven Mad                 42% 210
ody   Regular   The Automatons of Hephaestus         59% 172
ody   Regular   Hecate of the Three Roads            49% 149
ody   Regular   Medusa and the Gorgons               59% 194
ody   Regular   King Midas                           46% 142
ody   Elite     Artemis and Apollo                   42% 95
ody   Elite     Hera, Queen of the Gods              49% 201
ody   Guardian  Poseidon, Shaker of the Earth        59% 132
ody   Guardian  Ares, Butcher of Men                 44% 55
ody   Guardian  Zeus, Father of Gods and Men         41% 58
odin  Regular   Muspelheim                           41% 169
odin  Regular   Hel's Legion                         52% 181
odin  Regular   The Axe-Age                          46% 189
odin  Regular   The Valkyrie Rebellion               39% 161
odin  Regular   Hrym's Longships                     59% 203
odin  Regular   Angrboda's Children                  56% 179
odin  Elite     Níðhöggr, the Corpse-Gnawer          51% 207
odin  Elite     Loki Unbound                         41% 182
odin  Guardian  Jörmungandr, the World Serpent       41% 121
odin  Guardian  Fenrir, Who Swallows the Sun         43% 46
odin  Guardian  Surtr, Who Burns the World           54% 129
a1    Regular   The Wolves of Ironwood               55% 183
a1    Regular   The Drowned of Rán                   49% 201
a1    Regular   The Mountain Trolls                  47% 191
a1    Guardian  Thjazi, the Eagle-Giant              63% 122
```

Before (main): Odysseus Act II regulars 56, elites 52, bosses 63. Odin Act II 54 / 56 / 63.

Commands: `run.sh <html> <out> base 20 9` (HEROES="ody odin"), `cmp.py <out> base`, `page.js <html> <out>[,<older out>] page.html` (review page; CHANGED="a|b" leaves opponents out of the pooling).

Last tuning round: Zeus's bolt 5 -> 6 turns; the twins lost one Artemis and one extra shot; Fenrir one Howl; Ares one Enyo; Loki heals only when his shape changes; Thjazi needs 5 attacks.

**King Midas and Hecate** (Ben, 2027-01-02) replaced the Court of Nemesis and Hermes after that round; focused sims on the final build (m5). Midas 57 -> 67 -> 76 -> 67 -> 46%: turning to gold also helps the hero (1 more mana when offered), so the fix was his own side (bigger bodies, mana as soon as anything is gold, a second ox-cart). Hecate 38 -> 43 -> 33 -> 49%: she now costs 4 and the deck has one Drawing Down the Moon.

Fighting style (careful/normal/rushing) made little difference; the rules and the card mix decide.

Still weak spots elsewhere, not touched: Odin's Act I guardian Hrungnir (91%), Odysseus's Act I guardians (72-87%), the Dwarven Forge (27%), the Suitors (32%).
Not built: the Act II-only events. No art or sound yet: emblems, and borrowed scenes (A2SUB in patch_a2prize.py).
