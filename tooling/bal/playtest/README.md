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
