# Art brief: the 432 new opponent cards (Ben, January 2, 2027)

Ben's words: "you can have the new cards arted ... we can do the card arts themselves now". **Card pictures only.** The battle screens, medallions and backgrounds for the new opponents wait until Ben has gone through the fights and okayed them.

- **The list:** `art/new-cards-2027-01.json`, one line per card: id, name, hero, act, opponent, role, cost, type, stats, rules text, rarity, colour, type line and flavour line. The flavour line usually holds the scene.
- **Where:** branch `feat/act1-rework` (PR #266). It contains the cards of PR #265 (Act II) too. Work on a new branch from it, in a worktree of your own. Neither pull request is merged; don't merge anything.
- **Old cards keep their pictures.** Only the ids in the list get art. `fenr` is now called "Mánagarm, the Moon-Hound" and keeps its wolf picture.

## Rules
- `art/STYLE.md` as always: 1990s gouache, watercolour and ink, dark with bold accents, one clear subject that reads at 90 px, true to the myth, no text.
- Every card in one opponent's deck must be easy to tell apart: another shot, angle and colour key each. Run `check_similarity.py`.
- Paint what the flavour line and the myth say, in the right world: Bronze Age Aegean, Norse, or Journey to the West.
- A figure who already has a picture in the game (Hector, Circe, Zeus, Loki, Fenrir, the Bull Demon King and so on) should look like the same person, in a new scene.
- Cards with the role `opening trump` show the fight's rule and place, not a portrait. `prize card` is a gift the guardian leaves the hero, shown like a relic. `joins mid-fight` cards are bodies that appear during the fight.
- Children (the King's Daughter, Angrboda's children) are dressed, calm and not harmed in the picture.

## Order
1. A test batch first: about eight cards, a mix of the three heroes and of army members, spells and items. Show Ben, wait for his picks.
2. Then one opponent at a time, in the order below (Act I first). Show each group on the review page, so he can cut or change a card before much is painted. Cards may still change while he reviews the fights.
3. Every card needs an entry in `art/game/cards.json` and a file in `art/game/cards/`, then a rebuild and the tests (`ut106`, `ut105`, `ut95`).

**Quality mix, as before (Ben asked for it again):** Rares and Legendaries at high (140 cards), Commons and Uncommons at medium (292 cards). One picture each comes to about $9 with gpt-image-2.5-sunburst. Tell Ben before spending clearly more than that.

## The cards by opponent

### Odysseus, Act I

**Circe, Witch of Aeaea** (6): Acorns and Cornel Cherries `a1acrn`, Picus the Woodpecker `a1picus`, Boar of the Sty `a1boar`, Circe's Loom `a1loom`, A Second Cup `a1cup2`, The Silver-White Robe `a1robe`

**Cattle of the Sun** (6): Fat Sheep of Thrinacia `a1flock`, Horse of the Sun `a1horse`, Meat on the Spits `a1spit`, Eurylochus's Advice `a1eury`, The Sun Stands Still `a1noon`, A Crown of Rays `a1ray`

**Hector, Tamer of Horses** (7): Andromache on the Wall `a1andr`, Paris, the Archer `a1paris`, Aeneas `a1aen`, Grain Behind the Walls `a1grain`, Fire to the Ships `a1fire`, The Stone at the Gate `a1stone`, The Armour of Achilles `a1arm`

**Scylla** (7): Dog at Her Waist `a1hdog`, Crataeis, Mother of Scylla `a1crat`, Bones on the Ledge `a1bones`, Fishing from the Cave `a1fish`, Six at Once `a1six`, A Cliff as Smooth as Glass `a1cliff`, Three Rows of Teeth `a1teeth`

**Charybdis** (5): Sea Beast of the Strait `a1cet`, Three Times a Day `a1three`, The Tide Turns `a1turn2`, The Keel Comes Back `a1keel`, A Broken Mast `a1mast2`

### Odin, Act I

**The Drowned of Rán** (14): Rán's Net `rnet`, Rán, Who Takes the Drowned `rran`, Ægir, Brewer for the Gods `raeg`, Kolga, the Cold Wave `rkol`, Hrönn, the Grasping Wave `rhro`, Blóðughadda, the Red-Haired Wave `rblo`, Himinglæva, Clear as Heaven `rhim`, Oarsman from the Deep `roarm`, Gull over the Wreck `rgull`, Gold for Rán's Hall `rgold`, Drag Under `rdrag`, Boathook in the Dark `rhook`, The Gold-Lit Hall `rlamp`, Whale Harpoon `rharp`

**The Mountain Trolls** (14): The Long Night `tnight`, The Old Man of Dovre `tking`, Three-Headed Troll `tthree`, Troll-Wife of the Fells `twife`, Troll Under the Bridge `tbrid`, Troll Boy `tboy`, Troll-Cat `tcat`, Huldra `thuld`, Eagle-Owl of the Fells `towl`, Fog on the Fells `tfog`, Gold in the Mountain `trgld`, Thrown Boulder `trock`, Uprooted Pine `tpine`, A Cave Deep Enough `tcave`

**Thjazi, the Eagle-Giant** (14): Idunn's Stolen Apples `jappl`, Thjazi, the Eagle-Giant `jthja`, Skadi, Daughter of Thjazi `jskad`, Elli, Old Age Herself `jelli`, Gang, Brother of Thjazi `jgang`, Idi, the Gold-Mouthed `jidi`, Stable-Boy of Thrymheim `jlad`, Young Eagle of Thrymheim `jegl`, The Ox That Would Not Cook `jox`, A Bite Too Late `jwith`, The Pole Holds Fast `jpole`, A Mouthful of Gold `jgold`, Wind from His Wings `jstorm`, The Giant's Helmet `jhelm`

**The Norns** (6): Ratatoskr, Bearer of Insults `a1ratt`, The Eagle at the Top `a1eagle`, Dáinn, the Stag `a1stag`, Water and White Clay `a1clay`, The Thread Is Cut `a1cut`, Runes on a Norn's Nail `a1nail`

**Fáfnir, the Hoard-Dragon** (6): Andvari the Pike `a1andv`, Talking Nuthatch `a1nut`, Hreidmar `a1hrei`, The Otter's Ransom `a1otr`, The Helm of Terror `a1helm2`, Andvaranaut `a1aring`

**The Wild Hunt** (5): Night Raven `a1rav`, Swept-Up Traveller `a1swept`, The Last Sheaf `a1sheaf`, Over the Rooftops `a1roof`, A Saddle with No Rider `a1sadl`

**Hrungnir, the Stone-Hearted** (6): Gold-Mane `a1gull`, Giant at Stone-Fence Farm `a1keep`, A Boast in Odin's Hall `a1boast`, Thor's Own Cups `a1cups`, One Foot Out of the Ring `a1foot`, A Three-Cornered Heart `a1heart`

### Sun Wukong, Act I

**The Spider Cave** (6): Adopted Son `a1son`, Bather at the Hot Spring `a1bath`, The Hundred-Eyed Taoist `a1taoist`, Poisoned Tea `a1tea`, The Table Is Laid `a1feast`, Silk as Thick as an Egg `a1rope`

**The Gold and Silver Horn Kings** (6): Quick-Witted Imp `a1ghost`, The Nine-Tailed Grandmother `a1fox`, The Fox Uncle `a1uncle`, Melted to Soup `a1melt`, Plantain Fan of the Cave `a1psalm`, Seven-Star Sword `a1seven`

**The Heavenly Host** (5): Drummer of the Vanguard `a1drum`, The Giant Spirit God `a1giant`, Archer of the Cloud Gate `a1arch`, The Muster Roll `a1roll`, Demon-Reflecting Mirror `a1mirr`

**Red Boy** (6): Fog-in-the-Clouds `a1fog`, Quick-as-the-Wind `a1quick`, Rain on the Fire `a1rain`, Push Out the Carts `a1cart`, Smoke in the Pine Ravine `a1smoke`, Fire-Tipped Lance `a1lance`

**The White Bone Spirit** (7): Toad from the Rice Basket `a1toad`, Vulture of White Tiger Ridge `a1vult`, Voice Calling a Daughter `a1weep`, A Basket of Fragrant Rice `a1rice`, The Letter of Dismissal `a1lett`, Finger Bones `a1claw`, Shroud of Mist `a1shr`

**The Yellow Wind Ridge** (6): Yellow-Furred Marten `a1mart`, Patrol on the Ridge `a1cub`, Three Breaths from the Southeast `a1brea`, Sand in Every Eye `a1sand`, Carried Off in the Wind `a1carr`, Three-Pronged Steel Fork `a1fork`

**Erlang Shen, the Three-Eyed** (7): Straw-Headed God `a1straw`, Grass-Headed Archer `a1grass`, Falcon of Guan River `a1falc`, Master of Hawk and Hound `a1mast`, Change for Change `a1chg`, Laozi's Diamond Ring `a1ring`, Silver Pellet Bow `a1bow`

**Princess Iron Fan** (6): Farmer from the Flaming Mountain `a1farm`, Sword-Maid of Plantain Cave `a1maid`, A Gust at the Gate `a1gust`, The False Fan `a1false`, A Mother's Grudge `a1grud`, Twin Blue Swords `a1blue`

**The Six-Eared Macaque** (6): The False Tripitaka `a1trip`, The False Pigsy `a1pigs`, The False Sandy `a1sand2`, Stolen Travel Papers `a1pass`, Two Sages at the Gate `a1two`, The Other Golden Hoop `a1hoop`

**The Bull Demon King** (7): The Jade-Faced Princess `a1jade`, The Golden-Eyed Water Beast `a1beast`, The Immortal of Abortion Spring `a1ruyi`, Feast Under the Green Lake `a1party`, Call Him a Cow `a1goad`, Trampled `a1tramp`, Mixed-Iron Club `a1club`

**The Buddha's Palm** (6): Earth God of the Mountain `a1earth`, Guardian of the Five Directions `a1five`, Six Golden Words `a1words`, Pink Clouds at the End of the World `a1cloud`, The Hand Turns Over `a1turn`, Iron Pills `a1iron`

### Odysseus, Act II

**The Furies** (12): Blood Guilt `fublood`, Erinys `fuery`, Alecto, the Unceasing `fualec`, Megaera, the Grudging `fumega`, Tisiphone, Avenger of Murder `futisi`, Clytemnestra's Ghost `fuclyt`, Slain Kinsman `fukin`, Serpent of the Furies `fuasp`, The Binding Song `fusong`, Blood on the Ground `fupool`, Brass-Studded Scourge `fuscour`, Madness of the Hunted `fumad`

**Heracles, Driven Mad** (12): The Madness of Hera `hkmad`, Heracles `hkhera`, Nemean Lion `hklion`, Lernaean Hydra `hkhyd`, Erymanthian Boar `hkboar`, Stymphalian Birds `hkbird`, Cretan Bull `hkbull`, Geryon, the Three-Bodied `hkgery`, Iolaus, the Torch-Bearer `hkiol`, Olive-Wood Club `hkclub`, Shirt of Nessus `hkshirt`, A Labour Done `hkdone`

**The Automatons of Hephaestus** (12): The Forge of Hephaestus `auforge`, Talos `autalo`, Golden Handmaiden `auhand`, Hounds of Gold and Silver `auhound`, Bronze-Hoofed Bulls `aubull`, The Liver-Eating Eagle `aueagl`, Walking Tripod `autrip`, Cedalion `auceda`, Hurled Boulder `aurock`, Fresh Ichor `auichor`, Bronze Nail `aukey`, The Unwearied Anvil `auanvil`

**Hecate** (13): The Three Roads `hcroad`, Hecate `hchec`, Medea, Priestess of Hecate `hcmed`, Hecuba, the Queen Who Barked `hchecu`, Black Hound `hchnd`, Galinthias the Polecat `hcgal`, Empusa `hcemp`, Screech Owl `hcstr`, Drawing Down the Moon `hcmoon`, Supper at the Crossroads `hcsup`, Curse on a Lead Sheet `hctab`, Twin Torches `hctor`, The Pillar with Three Faces `hcpil`

**Medusa and the Gorgons** (14): The Garden of Statues `mdgaze`, Medusa `mdmedu`, Stheno, the Mighty `mdsthe`, Euryale, the Far-Crying `mdeury`, Young Gorgon `mdgirl`, Libyan Viper `mdvip`, The Grey Sisters `mdgrai`, Chrysaor, the Golden Sword `mdchry`, Winged Foal `mdfoal`, Hall of the Stone Guests `mdhall`, Shatter `mdshat`, Gifts of the Frightened `mdtoll`, Meet Her Eyes `mdmeet`, Gorgon's Blood `mdvial`

**King Midas** (14): The Golden Touch `mitouch`, King Midas `miking`, The King's Daughter `midau`, Silenus, Lost in the Roses `misil`, Pan, Who Lost the Contest `mipan`, The Eagle on the Yoke `mieag`, The Ox-Cart of Gordius `micart`, Satyr of the Vineyard `misat`, The Barber Who Knew `mibar`, The Whispering Reeds `mireed`, Nothing to Eat `mieat`, A Feast of Gold `mifeast`, The Sands of Pactolus `misand`, The King's Tall Cap `micap`

**Artemis and Apollo** (13): The Twins' Quiver `twquiv`, Artemis `twart`, Apollo `twapo`, Golden-Horned Hind `twhind`, Actaeon's Hounds `twhound`, Huntress of Artemis `twnymph`, Bear of Brauron `twbear`, Crow of Apollo `twcrow`, Priest of the Silver Bow `twpyth`, Tears of Niobe `twniob`, The Insulted Priest `twpray`, The Silver Bow `twbow`, Orion, the Great Hunter `tworio`

**Hera, Queen of the Gods** (13): The Golden Apple `hrapple`, Hera, Queen of the Gods `hrhera`, Peacock of Hera `hrpea`, Argus Panoptes `hrarg`, Serpents in the Cradle `hrsnk`, Echo `hrecho`, Io, the White Heifer `hrheif`, Ladon, Keeper of the Apples `hrlad`, Daughter of Evening `hrhesp`, The Gadfly `hrgad`, Jealous Rage `hrrage`, The Queen's Price `hrdow`, The Borrowed Sash `hrsash`

**Poseidon, Shaker of the Earth** (14): The Rising Sea `psea`, Poseidon, Shaker of the Earth `ppose`, Ketos `pketo`, Hippocamp `phipp`, Triton, the Sea-Herald `ptrit`, Nereid `pnere`, Shipwrecked Crew `pwreck`, Bull from the Sea `pbull`, Storm Petrel `ppetr`, Earthquake `pquak`, The Cyclops's Prayer `pgrud`, Salt Spring `pspri`, Three-Pronged Spear `pspear`, Poseidon's Great Wave `pzwave`

**Ares, Butcher of Men** (15): The Joy of War `zwar`, Ares `zares`, Phobos, the Fear `zphob`, Deimos, the Terror `zdeim`, Enyo, Sacker of Cities `zenyo`, Sown Man `zsown`, The Dragon's Teeth `zteeth`, Dragon of the Spring `zdrag`, Daughter of the Thermodon `zamaz`, Battlefield Vulture `zvult`, Herald of Ares `zhera`, Strip the Dead `zspoil`, Man for Man `zslau`, Chariot of the War-God `zchar`, The Joy of War `pzwar`

**Zeus, Father of Gods and Men** (14): The Gathering Thunder `zbolt`, Zeus, Father of Gods and Men `zzeus`, Storm-Eagle `zeagl`, Ganymede, the Cupbearer `zgany`, Kratos, the Strength `zkrat`, Bia, the Force `zbia`, Themis, Keeper of Oaths `zthem`, Brontes, the Thunder-Smith `zbron`, Briareus, the Hundred-Handed `zbria`, Cloud-Gatherer `zcloud`, Hail Out of a Clear Sky `zhail`, Broken Hospitality `zoath`, Sceptre of Kings `zscep`, A Spark of the Thunderbolt `pzbolt`

### Odin, Act II

**Muspelheim** (1): Logi, the Wildfire `mlogi`

**Hel's Legion** (1): Helhest, the Three-Legged Horse `helho`

**The Axe-Age** (13): The Axe-Age `axage`, Brother-Slayer `axbro`, Oath-Breaker `axoath`, Eggther, the Glad Watchman `axegg`, Hodr, the Blind Brother `axhod`, Sea-King Without a Country `axking`, Shield-Biter `axbear`, Raven of the Slain `axrav`, An Old Quarrel `axquar`, Hack-Silver `axhack`, The Sword-Age `axsword`, The Wolf-Age `axwolf`, Bearded Axe `axaxe`

**The Valkyrie Rebellion** (13): Choosers of the Slain `vachoo`, Sigrdrifa, Who Disobeyed `vasig`, Gondul, the Wand-Bearer `vagon`, Mist, the Youngest `vamis`, Hild, Who Wakes the Dead `vahil`, Turned Einherjar `vaein`, Riderless Horse `vahors`, Keeper of the Mead `vameb`, Shield-Maiden of the Revolt `vashe`, The Loom of Spears `valoom`, Spilled Mead `vaspil`, Spear from the Saddle `vaspr`, Swan-Skin `vacloak`

**Hrym's Longships** (14): The Flood Tide `hytide`, Karve `hykar`, Snekkja `hysne`, Dragon-Ship `hydrg`, Frost-Raider `hyraid`, Berg-Giant `hyberg`, Hrym, at the Helm `hyhrym`, Giant at the Steering Oar `hymate`, Lookout in the Bow `hylook`, Storm Gull `hygull`, Row, You Dogs `hyrow`, Ice in the Fjord `hyice`, Shields Along the Rail `hyrail`, The Horn from the East `hyhorn`

**Angrboda's Children** (17): Ironwood in the Dark `aniron`, Angrboda, Who Bodes Sorrow `anang`, Wolf in the Cradle `anwo`, Snake in the Bathwater `ansn`, The Girl Who Is Half Blue `angi`, The One Without a Name `annone`, Hag of Ironwood `anhag`, Wolf-Rider `anride`, Jarnvidja, Mother of Wolves `anjar`, Night-Raven `anbat`, Wolf's Milk `anmilk`, Feeding Time `anfeed`, Lullaby in the Dark `anlul`, First Teeth `anbite`, Gryla, Who Counts the Children `angry`, Gnawed Cradle-Board `anham`, The Iron Cradle `ancrad`

**Níðhöggr, the Corpse-Gnawer** (14): The Gnawed Root `nhroot`, Ratatoskr `nhrat`, Goin and Moin `nhgoin`, Grabak, the Grey-Back `nhgra`, Ofnir, the Weaver `nhofn`, Svafnir, the Sleep-Bringer `nhsva`, Grafvitnir, Father of Serpents `nhgrf`, Eagle in the Crown `nheag`, Stag Among the Branches `nhstg`, An Insult, Carried Down `nhins`, Gnaw Deeper `nhgnw`, Venom Through the Roof `nhven`, Hall on the Corpse-Shore `nhhal`, Splinter of the World-Tree `nhspl`

**Loki Unbound** (15): The Bonds Are Broken `lkunb`, Loki, in Another Shape `lkloki`, Sigyn, with the Bowl `lksig`, Fly at the Forge `lkfly`, Salmon in the Falls `lksal`, The White Mare `lkmar`, Thokk, Who Would Not Weep `lkthk`, Vali, Turned Wolf `lkval`, Farbauti, the Cruel Striker `lkfar`, A Seat in the Hall `lkhol`, A Knife Among Friends `lkkni`, The Earth Shakes `lkqua`, Sewn Lips `lklip`, He Remembers Everyone `lkgru`, Broken Fetter `lkfet`

**Fenrir, Who Swallows the Sun** (14): Three Chains `fnglp`, Fenrir, Son of Loki `fnwolf`, Wolf of Lyngvi `fnpac`, Swimmer in the Black Lake `fnswm`, Cub That Learned to Howl `fncub`, Warg with a Broken Collar `fnwrg`, Old Mother of the Pack `fnmot`, Crow over Lyngvi `fncro`, Van, River of Hope `fnvan`, Howl Across the Lake `fnhwl`, The Sword in His Jaws `fnswd`, The Gods Laughed `fnlau`, Link of Dromi `fncol`, A Link of Gleipnir `pzgleip`

**Surtr, Who Burns the World** (13): The World Burns `srfir`, Son of Muspell `srmus`, Spark on the Wind `srspk`, Ash-Walker `srash`, Sinmara, Keeper of the Embers `srsin`, Rider on the Burning Bridge `srrid`, Giant of the First Fire `srgia`, Bifrost Breaks `srbif`, Wall of Heat `srhea`, Embers in a Pot `sremb`, Nothing Left to Burn `srnot`, Brand of Muspelheim `srswo`, Surtr's Sword `pzsword`

**Jörmungandr, the World Serpent** (7): Hafgufa, the Sea-Mist `jhaf`, Lyngbakr, the Heather-Back `jlyn`, Skua over the Waves `jsku`, Hymir's Ox-Head `joxh`, Venom on the Air `jfog`, Anchor of the Giant Hymir `janc`, A Vial of Serpent Venom `pzvial`
