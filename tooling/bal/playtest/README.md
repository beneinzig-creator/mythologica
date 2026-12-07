# AI playtesters

AI players play the real game in a hidden Chrome and write playtest reports. Findings go in `FINDINGS.md`.

## Harness
- `pt_server.mjs <repo root> <out dir> <port>` serves the game as text on `localhost:<port>`:
  - `/state` shows the screen plus numbered actions.
  - `/do/N` clicks one of them.
  - `POST /note` appends to `<out dir>/notes.md`.
  - `/shot` saves a screenshot.
  
  Chrome's debug port is 9411 + (port − 8787), with sound muted. It plays `index.html` from the repo root.
- `viewer.mjs <out dir> <debug port> <view port>` is a read-only live view (screenshot every second, plus the last actions and the journal). Open it in the Browser pane.
- One server per player. Use separate ports and out dirs, and never share one between players.

## Ready to run: four more Odin players (not started yet)
Each player gets its own server, then an agent with the brief below. Fill in PORT and STYLE.

| Player | Port | Out dir | Style |
|---|---|---|---|
| 2 | 8791 | runs/odin2 | **Berserker rush:** go all in on Berserkers and Battle-rage, and race. |
| 3 | 8792 | runs/odin3 | **Valhalla:** build around army members dying and being offered (Fallen, Valhalla cards). |
| 4 | 8793 | runs/odin4 | **Runes and Blood price:** carve runes early, pay life for value, and play the long game. |
| 5 | 8794 | runs/odin5 | **Careful new player:** play safe and defensive, read every popup, and note anything confusing. |

Start a server (from tooling/):
```
node bal/playtest/pt_server.mjs "$(cd .. && pwd)" bal/playtest/runs/odin2 8791
```

### Brief (same for each, with PORT and STYLE filled in)
> You're an AI playtester for Mythologica, a deck-building roguelike card game. Play ONE full run as Odin in this style: STYLE. Take playtest notes the designer can act on.
>
> Use Bash with curl only:
> - `curl -s -m 115 localhost:PORT/state` shows the screen and numbered actions.
> - `curl -s -m 115 localhost:PORT/do/N` clicks action N from the last screen you read (5–15 s each; one per call).
> - `curl -s -m 30 -X POST --data-binary @- localhost:PORT/note <<'EOF' … EOF` writes a journal note.
>
> Cards, army members and the opponent are clickable. Each of your army members also has an OFFER action (sacrifice it for mana) and a stance action. The screen lists combat blocks. Action numbers change after every click, so always pick from the latest screen.
>
> Start a NEW run as Odin and play the whole run (all acts, or until you lose). Play to win in your assigned style.
>
> Write a short note after each fight (opponent, result, life before → after, turns) and whenever something stands out. Look for: confusing or vague text (quote it), slogs, dead turns, unfair or trivial fights, whether Odin's mechanics are fun and worth using, draft and reward choices, awkward flow, and bugs.
>
> Before writing up a bug, check `tooling/bal/playtest/FINDINGS.md` to see whether it's already known (reading that file is allowed). At the end, write a final note "SUMMARY": your top 5 findings ranked, and what you'd change. Then reply with that summary, how far you got, and any harness problems.
>
> Don't edit files. Only use curl to your own port.

After a batch, add each player's findings to `FINDINGS.md` with a status.

## Sandbox batches: four players vs ONE opponent (Ben, 2026-12-07)
Instead of full runs, each batch puts four AI players against the same opponent in the Sandbox. Each player has a different hero and a Sandbox-built deck. Each one writes a report about that opponent, and we compare where the reports overlap. Over time this covers every opponent.

**Start a batch** (from tooling/bal/playtest):
```
./sbx_batch.sh "<opponent name>" [fight 0-3] [action points, default auto]
```
- It starts four servers (ports 8791–8794) and sets up the fight on each, using the Sandbox's own deck builder (`adBuild`):

  | Port | Hero | Deck request |
  |---|---|---|
  | 8791 | Odysseus | phalanx and offerings |
  | 8792 | Odin | berserkers and blood price |
  | 8793 | Sun Wukong | staff and momentum |
  | 8794 | Thoth | scribes and names |

- The fight number sets the scaling, as in a run (0–3; elites use it too, guardians ignore it). **Baseline is fight 3** (index 2, the default; Ben, 2026-12-07).
- To run several batches at once, give each its own ports: `PORT0=8795 ./sbx_batch.sh "The Jotnar"` uses 8795–8798. Stop it with `PORT0=8795 ./sbx_batch.sh stop`.
- **Action points in each deck match the fight** (Ben, 2026-12-07): 2 per fight slot (fight 1 = 2, fight 3 = 6, guardian = 10), plus 10 for each earlier act. The same opponent can be Act I for its own hero and Act II for the others, so each player gets its own amount. Pass a number as the third argument to override it.
- `./sbx_batch.sh stop` stops all four. `curl localhost:8791/foes` lists every opponent name.
- Notes go to `runs/sbx/<opponent>/<hero>/notes.md`. Each player's deck is written at the top.

**Brief** (one agent per port; fill in PORT, HERO and OPPONENT):
> You're an AI playtester for Mythologica, a deck-building card game. You're playing HERO in the Sandbox against one opponent, OPPONENT, with a deck that's already built. The fight is set up. Your job is a report on this opponent: is it fair, fun and readable, and what does it need?
>
> Use Bash with curl only:
> - `curl -s -m 115 localhost:PORT/state` shows the screen and numbered actions.
> - `curl -s -m 115 localhost:PORT/do/N` clicks action N from the last screen you read (one per call).
> - `curl -s -m 30 -X POST --data-binary @- localhost:PORT/note <<'EOF' … EOF` writes a journal note.
>
> Play the fight to win. When it ends, press "Fight again" and play again: 3 fights in total, or stop after 2 if both were long slogs. Close tip popups first ("TIP POPUP" actions). Action numbers change after every click.
>
> After each fight, write a note: result, turns, your life at the end, and the moment that decided it.
>
> Then write a final note "REPORT: OPPONENT". It should cover:
> 1. Overall: too easy, fair, or too hard for this deck, and why.
> 2. Does the opponent's theme and trump rule actually show up and matter? Quote any confusing text.
> 3. AI behavior: dead turns, holding cards, never attacking, odd plays.
> 4. Unfair or unfun moments (hard counters, slogs, swingy draws).
> 5. Bugs or text that doesn't match what happened. Check `tooling/bal/playtest/FINDINGS.md` first to see whether it's known.
> 6. Your top 3 suggested changes for this opponent.
>
> Reply with that report and any harness problems. Don't edit files. Only use curl to your own port.

**After a batch:** compare the four reports. Add the overlapping points to `FINDINGS.md` under that opponent, and add the tuning needs to `../enemy_tuning.md`.

**Suggested order** (flagged opponents first; see `../enemy_tuning.md`): Cattle of the Sun, the Jotnar, Fenrir's Brood, Polyphemus, the Bull Demon King, Set, Apophis, Princess Iron Fan, Fáfnir, the Great Sphinx, Loki's Court, Muspelheim. After that, the rest of the 62 in the `/foes` list.
