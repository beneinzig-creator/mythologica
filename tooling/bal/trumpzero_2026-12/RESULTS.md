# Every opening trump costs 0 (Dec 26 2026)

624 runs per version, Acts I-III, Odysseus, Odin and Wukong (Thoth left out), BOT=2. cost1 = main at 32fab4a, cost0 = patch_trumpzero.py. '*' = trump was already free (control group). Lost fights give no draft pick, so more losses can weaken later decks; the control group's drop is probably that.

```
                                         n0    n1 cost1 cost0   diff
ALL                                    9979  9980    69    61   -8.5  +/- 1.3  turns  6.6> 6.7
trump cost 1                           6550  6506    69    58  -10.9  +/- 1.6  turns  6.2> 6.2
trump was free                         3429  3474    71    67   -4.1  +/- 2.2  turns  7.5> 7.7
regular act 1 changed                  1614  1631    64    54  -10.0  +/- 3.4  turns  6.6> 6.3
regular act 2 changed                  1671  1649    70    58  -11.1  +/- 3.2  turns  6.1> 6.1
regular act 3 changed                  1915  1904    73    62  -11.3  +/- 2.9  turns  5.6> 5.7
elite act 1 changed                     347   322    71    59  -12.2  +/- 7.2  turns  7.3> 7.7
elite act 2 changed                     299   283    53    51   -2.3  +/- 8.1  turns  5.9> 6.1
elite act 3 changed                     353   369    63    54   -9.2  +/- 7.2  turns  6.0> 6.6
boss act 1 changed                      208   208    80    62  -17.3  +/- 8.5  turns  6.3> 6.5
boss act 2 changed                      143   140    77    56  -21.2  +/-10.7  turns  6.3> 8.2
ody changed                            2116  2107    67    55  -12.3  +/- 2.9  turns  6.2> 6.4
odin changed                           2148  2101    64    54   -9.9  +/- 2.9  turns  6.6> 6.5
wukong changed                         2286  2298    74    64  -10.6  +/- 2.7  turns  5.7> 5.7
suitors as ody                          131   114    44    40   -3.9  +/-12.4  turns  6.9> 6.5

  R The Nephilim                        205   193    91    67  -24.4  +/- 7.7  turns  5.0> 5.4
  R Muspelheim                          173   189    66    43  -23.0  +/-10.0  turns  6.3> 6.1
  R Fenrir's Brood                      192   176    60    42  -18.4  +/-10.1  turns  5.3> 5.2
  R King Paimon's Procession            220   213    72    55  -17.3  +/- 8.9  turns  5.8> 6.7
  R The Jackals of Anubis               120   116    51    37  -13.8  +/-12.5  turns  8.0> 7.7
  R The Watchers                        206   218    63    50  -13.1  +/- 9.4  turns  6.6> 6.1
  R The Spider Cave                     208   194    80    67  -12.8  +/- 8.6  turns  5.9> 6.1
  R The Lotus-Eaters                    186   203    52    39  -12.7  +/- 9.8  turns  5.2> 4.6
  R The Pairikas                        192   241    74    61  -12.5  +/- 8.7  turns  4.9> 5.4
* R The Tomb Robbers                    125   110    85    74  -11.2  +/-10.4  turns  5.1> 4.9
  R The Sirens                          197   198    55    44  -10.9  +/- 9.8  turns  7.9> 7.3
  R The Shades of Hades                 179   186    59    48  -10.8  +/-10.2  turns  6.3> 6.3
  R The Prophets of Baal                206   206    69    58  -10.7  +/- 9.2  turns  6.1> 5.6
  R The Dwarven Forge                   188   185    57    46  -10.4  +/-10.1  turns  5.1> 5.0
  R Mammon's Hoard                      210   226    88    78  -10.2  +/- 7.0  turns  4.4> 4.8
  R The Crocodiles of Sobek             130   104    84    74   -9.8  +/-10.5  turns  6.2> 7.1
  R Mastema's Spirits                   216   209    70    61   -9.6  +/- 9.0  turns  6.2> 6.0
  R The Yellow Wind Ridge               200   199    86    76   -9.1  +/- 7.7  turns  5.2> 5.3
  R The Gold and Silver Horn Kings      195   172    74    66   -8.7  +/- 9.4  turns  8.1> 7.6
  R Sons of Darkness                    223   210    65    57   -8.3  +/- 9.2  turns  5.8> 5.9
  R Red Boy                             191   203    89    81   -7.7  +/- 7.0  turns  5.3> 5.8
  R The White Bone Spirit               206   197    68    60   -7.6  +/- 9.3  turns  8.4> 8.4
  R Hel's Legion                        193   224    63    56   -7.4  +/- 9.4  turns  6.8> 6.6
* R Legion                              226   222    68    61   -7.3  +/- 8.8  turns  5.0> 5.4
  R The Priests of Heka                 123   120    85    78   -7.1  +/- 9.8  turns  5.9> 6.4
* R The Heavenly Host                   183   206    79    74   -5.4  +/- 8.4  turns  4.8> 5.0
  R The Suitors                         192   197    51    46   -4.8  +/- 9.9  turns  6.5> 6.0
  R Polyphemus                          171   201    52    47   -4.8  +/-10.2  turns  5.6> 5.3
  R Servants of the Tomb                120   111    78    73   -4.5  +/-11.1  turns  6.7> 6.1
  R The Scorpions of Serket             121   105    72    68   -4.3  +/-12.0  turns  6.4> 6.7
* R The Jotnar                          194   214    66    62   -3.8  +/- 9.3  turns  5.4> 5.6
* R The Cicones                         198   208    49    45   -3.8  +/- 9.7  turns  4.5> 4.6
  R The Builders of Babel               237   188    68    71   +3.2  +/- 8.8  turns  5.7> 5.6
* R Loki's Court                        190   190    54    58   +4.2  +/-10.0  turns  6.7> 6.7
  E Erlang Shen, the Three-Eyed         103   116    75    45  -29.9  +/-12.3  turns  5.8> 6.8
  E Lilith                               83    91    46    30  -16.1  +/-14.2  turns  5.7> 5.9
  E Asmodeus                             87    75    80    65  -15.1  +/-13.6  turns  4.9> 5.3
  E Circe, Witch of Aeaea               106   111    79    70   -9.0  +/-11.5  turns  6.9> 6.7
* E Cattle of the Sun                   110   118    77    69   -8.6  +/-11.5  turns  7.1> 7.9
  E Azazel, the Scapegoat                97   101    68    60   -7.6  +/-13.3  turns  5.8> 6.1
  E Princess Iron Fan                   117   104    59    52   -7.1  +/-13.1  turns  6.3> 6.7
  E Ammit, the Devourer                  74    56    57    55   -1.4  +/-17.2  turns  5.8> 5.5
  E Fáfnir, the Hoard-Dragon            144   115    47    46   -1.1  +/-12.2  turns  7.5> 7.5
  E The Norns                           102   103    64    63   -0.6  +/-13.2  turns  7.1> 7.7
* E The Great Sphinx                     58    58    95    95   +0.0  +/- 8.1  turns  5.4> 5.2
  E Beelzebub, Lord of the Flies         86   102    57    61   +3.8  +/-14.1  turns  7.9> 8.6
  B The Bull Demon King                 121   128    74    40  -33.7  +/-11.6  turns  6.8> 7.9
  B The Buddha's Palm                   123   113    85    74  -10.2  +/-10.3  turns  7.3> 8.0
* B The Wild Hunt                       119   117    70    60   -9.9  +/-12.1  turns  6.1> 6.1
  B The Six-Eared Macaque               107   107    78    68   -9.3  +/-11.8  turns  4.7> 5.3
* B Jörmungandr, the World Serpent      118   107    73    65   -7.5  +/-12.1  turns  7.8> 7.9
* B Scylla                              110   114    79    73   -6.3  +/-11.2  turns  6.8> 7.2
* B Hrungnir, the Stone-Hearted         107   125    80    75   -5.2  +/-10.7  turns 10.2>10.0
* B Set, Lord of the Red Desert          69    64    57    53   -3.4  +/-16.9  turns  6.8> 7.6
* B Sekhmet, the Eye of Ra               82    65    65    63   -1.6  +/-15.6  turns  5.9> 5.5
* B Charybdis                           122   121    78    77   -1.0  +/-10.5  turns  8.4> 9.1
* B Hector, Tamer of Horses             103   121    79    83   +4.8  +/-10.3  turns 10.9>12.0
* B Apophis, the Serpent of Chaos        67    66    63    71   +8.5  +/-15.9  turns 10.4>11.8
* G Lucifer, the Morning Star           190   206    53    42  -10.9  +/- 9.8  turns  6.3> 6.2
* G Abaddon, the Opened Abyss           218   202    57    50   -6.8  +/- 9.5  turns  7.7> 7.6
* G Ahriman, the Smiling Stranger       216   216    69    65   -4.2  +/- 8.9  turns  7.2> 7.0
* F The Beast of the Sea                624   624    83    81   -2.1  +/- 4.2  turns 11.2>11.8
base first turn n 6545 unspent 0.23 army 0.80 empty board 25% trump out 100%
   no trump: []
zero first turn n 6501 unspent 0.09 army 1.19 empty board 2% trump out 100%
   no trump: []
--- start of fight life
base chg life 17.3/18.9 decksize 27.4
base free life 17.1/18.6 decksize 31.1
zero chg life 17.3/19.0 decksize 26.5
zero free life 17.3/18.7 decksize 29.7
chg, full life                         4445  4460    70    58  -11.4  +/- 2.0  turns  6.3> 6.4
free, full life                        2412  2566    72    67   -4.5  +/- 2.5  turns  7.8> 8.1
--- regular by act,fight no
act1 R fi0                              531   518    70    60   -9.6  +/- 5.7  turns  6.4> 6.3
act1 R fi1                              515   533    64    57   -7.2  +/- 5.9  turns  6.2> 6.0
act1 R fi2                              504   518    60    54   -6.5  +/- 6.1  turns  6.4> 6.1
act1 R fi3                              525   530    62    53   -8.3  +/- 5.9  turns  6.4> 6.4
act1 R ody                              688   697    54    44  -10.2  +/- 5.2  turns  6.4> 6.2
act1 R odin                             676   701    57    51   -6.8  +/- 5.3  turns  6.4> 6.3
act1 R wukong                           711   701    80    73   -6.4  +/- 4.4  turns  6.4> 6.1
act1 all R                             2075  2099    64    56   -8.0  +/- 3.0  turns  6.4> 6.2
act1 all E                              419   395    72    62   -9.8  +/- 6.4  turns  7.3> 7.7
act2 R fi0                              540   543    71    64   -6.7  +/- 5.6  turns  6.2> 6.3
act2 R fi1                              520   532    70    60   -9.5  +/- 5.7  turns  6.4> 6.3
act2 R fi2                              531   525    68    57  -11.2  +/- 5.8  turns  5.5> 5.3
act2 R fi3                              509   509    67    54  -13.2  +/- 6.0  turns  5.6> 5.6
act2 R ody                              686   702    73    61  -11.3  +/- 4.9  turns  6.1> 6.6
act2 R odin                             705   707    64    54  -10.6  +/- 5.1  turns  6.5> 6.0
act2 R wukong                           709   700    70    62   -8.2  +/- 4.9  turns  5.2> 5.1
act2 all R                             2100  2109    69    59  -10.1  +/- 2.9  turns  5.9> 5.9
act2 all E                              395   386    62    58   -3.7  +/- 6.9  turns  5.9> 6.2
act3 R fi0                              544   539    75    66   -8.8  +/- 5.4  turns  5.8> 5.8
act3 R fi1                              542   542    73    61  -12.2  +/- 5.5  turns  5.4> 5.7
act3 R fi2                              521   522    72    61  -10.5  +/- 5.7  turns  5.2> 5.6
act3 R fi3                              534   523    71    58  -12.3  +/- 5.7  turns  5.8> 5.7
act3 R ody                              709   697    72    60  -11.5  +/- 4.9  turns  5.7> 5.8
act3 R odin                             724   711    70    63   -7.2  +/- 4.9  turns  6.0> 6.3
act3 R wukong                           708   718    76    62  -14.2  +/- 4.7  turns  5.0> 5.0
act3 all R                             2141  2126    73    62  -10.9  +/- 2.8  turns  5.6> 5.7
act3 all E                              353   369    63    54   -9.2  +/- 7.2  turns  6.0> 6.6
--- own realm act I
ody Polyphemus                          100   122    58    48   -9.6  +/-13.1  turns  6.1> 5.6
ody The Cicones                         126   115    54    44   -9.6  +/-12.6  turns  5.0> 5.3
ody The Lotus-Eaters                    115   117    56    41  -14.6  +/-12.7  turns  5.4> 4.9
ody The Shades of Hades                  97   113    62    44  -17.6  +/-13.3  turns  6.7> 7.1
ody The Sirens                          119   116    55    46   -8.9  +/-12.7  turns  8.4> 7.6
ody The Suitors                         131   114    44    40   -3.9  +/-12.4  turns  6.9> 6.5
odin Fenrir's Brood                     123   105    61    43  -18.1  +/-12.8  turns  5.5> 5.5
odin Hel's Legion                       123   134    60    53   -7.2  +/-12.1  turns  7.2> 7.0
odin Loki's Court                       107   105    42    55  +13.2  +/-13.3  turns  7.0> 7.2
odin Muspelheim                         102   119    67    42  -24.6  +/-12.7  turns  7.2> 6.7
odin The Dwarven Forge                  112   117    43    41   -1.8  +/-12.8  turns  5.6> 5.2
odin The Jotnar                         109   121    72    69   -3.0  +/-11.8  turns  5.7> 5.9
wukong Red Boy                          105   116    91    83   -8.7  +/- 8.7  turns  5.2> 5.3
wukong The Gold and Silver Horn King    117   101    72    65   -6.4  +/-12.4  turns  8.5> 7.6
wukong The Heavenly Host                119   127    83    77   -6.0  +/- 9.9  turns  4.5> 4.6
wukong The Spider Cave                  125   113    82    77   -4.6  +/-10.3  turns  5.6> 5.6
wukong The White Bone Spirit            124   123    63    55   -7.6  +/-12.2  turns  9.0> 8.6
wukong The Yellow Wind Ridge            121   121    90    83   -7.4  +/- 8.6  turns  5.2> 5.3
--- first turn army/unspent
The Bull Demon King ['base army 0.00 empty 100% unspent 1.00', 'zero army 1.00 empty 0% unspent 0.00']
Erlang Shen, the Three-Eyed ['base army 0.00 empty 100% unspent 1.00', 'zero army 1.00 empty 0% unspent 0.00']
The Suitors ['base army 0.97 empty 9% unspent 0.11', 'zero army 1.43 empty 2% unspent 0.09']
Muspelheim ['base army 0.33 empty 67% unspent 0.21', 'zero army 0.88 empty 11% unspent 0.02']
The Nephilim ['base army 0.00 empty 100% unspent 1.00', 'zero army 0.96 empty 3% unspent 0.05']
Fenrir's Brood ['base army 1.73 empty 1% unspent 0.02', 'zero army 2.34 empty 0% unspent 0.00']
The Spider Cave ['base army 0.88 empty 12% unspent 0.12', 'zero army 1.21 empty 3% unspent 0.16']
The Builders of Babel ['base army 0.85 empty 15% unspent 0.15', 'zero army 1.14 empty 0% unspent 0.06']
The Norns ['base army 0.90 empty 9% unspent 0.10', 'zero army 1.05 empty 0% unspent 0.00']
Polyphemus ['base army 1.98 empty 0% unspent 0.27', 'zero army 2.13 empty 0% unspent 0.23']
```
