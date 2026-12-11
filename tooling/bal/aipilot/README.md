# Making an opponent's AI play optimally

Ben's rule (Dec 2026): the enemy AI must play each opponent **optimally**. Every opponent plays differently, so there is no universal fix. We can't judge an opponent's balance until its AI plays it right. Repeat this process for every opponent we design or rework.

"Optimal" here means two things, checked in this order:
1. **It plays its plan.** The AI does what the deck is built to do: the engine fires, the payoff lands, and no card sits in hand without a reason.
2. **It's the hardest version of itself.** Of the reasonable ways to play the deck, keep the one the player beats least often in sims.

## Step 1: write the playbook (by hand, from the design talk)

Answer these for the opponent, in a comment next to its entry in `AIDK` in `tooling/patch_aipilot.py`:
- **Win conditions.** What it's trying to land or assemble (Fenrir, or Hati and Skoll together; Loki stealing your best; a Golem wearing armor).
- **Engine.** Where its extra mana or cards come from. Regular opponents get only 2 mana a turn, so every opponent needs one. If traces show it stalling, the deck needs ramp: flag it to Ben as a design problem.
- **Fodder and keep value.** Which units exist to be offered (`fod`), and when a unit is too good to offer (`keep`: the power + health above which it stays). A unit at 1–2 health is always fine to offer.
- **Card timing.** When each spell or special card is worth casting. Take a good chance rather than holding forever.
- **Attack posture.** Racer, grinder or control. This is only a starting guess; step 4 decides it.

## Step 2: code it (`AIDK.<trump id>` in patch_aipilot.py)

| Field | What it does |
|---|---|
| `want(e)` | Payoff cards in priority order. The AI offers fodder to afford them, and they beat ordinary plays. |
| `fod` | Units it may offer, in order. Low-health units go first. |
| `keep` | Power + health at or above which a fodder unit stays (unless it's at 1–2 health). Default 6. |
| `always(e)` | A deck-specific step run before every play, e.g. Fenrir eating Pups. |
| `d`, `k`, `l`, `agg`, `b(S)` | Attack posture: weight on damage, fear of the counterattack, care about losses, whether 1-health units may attack, and a bonus for specific attackers. |

Shared rules for every opponent in `AIDK`:
- **Salvage:** a unit at 1 health is offered when that mana buys a play right now.
- **Safety:** at 5 life or less, the AI plays it safe.

Card-specific `ai:` scores (when to cast) live on the card's `F(...)` entry.

## Step 3: trace it

```
SP=/some/scratch tooling/bal/aipilot/aitrace.sh <build.html> "<Opponent name>" <hero> 3
```

The trace reports:
- attack decisions, and how often it held back while it had ready attackers;
- average unspent mana and army size;
- what it played and what it offered;
- **cards held at the end of its turns.**

Read the held list against the playbook. A payoff stuck in hand, an engine card that never fires, a strong unit being offered, or an army that never grows each means the AI or the deck needs a fix. Read the raw `LOG`/`ST` lines in `$SP/ait_*.txt` for single fights.

## Step 4: sweep the posture, keep the hardest

Run the balance sim (`bal/audit_2026-11/audit.js`, BOT=2, 40 runs per hero, all four heroes, opponent forced via PATCH). Run it once per posture, overriding the deck's AIDK entry in the PATCH, for example:
- **A:** as written
- **B:** cautious, `Object.assign(AIDK.x,{agg:0,d:1,k:1,l:1})`
- **C:** all-in, `Object.assign(AIDK.x,{agg:1,d:2.2,k:.15,l:.35})`
- plus any deck-specific knob in doubt (e.g. `keep`)

Keep the variant with the lowest player win rate. Also check that the player still takes real damage when they win (the `life0 - life1` field). Bake the winner into AIDK.

## Step 5: then balance

Only now compare against peers and tune cards. The target for these opponents is a 30–40% average player win rate. If the opponent is too weak even when played optimally, that's a design fix, not an AI fix.
