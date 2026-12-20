# Opponent audit, December 2026

Full balance audit on today's main (after PRs #175–#177), a whole-game fuzz test, and a write-up of every Act I–II opponent. Balance is read-only: **no opponent was changed.** The two bugs the fuzz test found are fixed in a separate PR.

## Headlines

1. **32 of 44 opponents almost never play their best cards.** Only Odysseus's and Odin's 12 regulars have a ramp card and an AI playbook. Everyone else (all Wukong and Thoth regulars, every elite, every boss) runs on 2 mana a turn and keeps its 3–5 cost payoffs in hand: Sekhmet was never cast in 527 fights, Sobek never in 900. Fix that first; today's win rates for those opponents measure decks of cheap cards.
2. **Thoth is far behind the other heroes.** He wins 42–46% of Act I regular fights against 52–87% for the others, and 34–44% in Act II. Wukong is still the strongest everywhere.
3. **The fuzz test found two real bugs:** a crash casting stolen enemy spells with Heavenly Heist, and dead army members left on the battlefield after start-of-turn damage. Both are fixed, and 2,880 fuzzed fights since then are clean.
4. **Hardest regulars:** Loki's Court (Odin wins about 1 in 4 in Act I) and the Jackals of Anubis (Thoth 25%), the second for the wrong reason (a turtling AI). **Easiest:** Red Boy, the Great Sphinx (in Act II), and Odysseus's Act I bosses.

## How it was measured

- Sim bot BOT=2 with the hero-flow card ratings, 800 full runs per hero (Acts I–III), 30% random drafts. **51,160 fights, 0 errors.**
- New this time: every fight also records how the enemy AI played: cards played, offered and held each turn, unspent mana, and turns it held back with ready attackers. That's where the "cast about once in N fights" numbers come from.
- Losses don't end a run (life refills), so every stage gets data. All win rates are the player's.

## Win rates by stage (player wins)

