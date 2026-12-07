#!/bin/bash
# Sandbox playtest batch: four AI players (one per hero, each with its own Sandbox deck) all face ONE opponent.
# usage (from tooling/bal/playtest):  ./sbx_batch.sh "<opponent name>" [fight 0-3] [action points, default auto]
#   e.g. ./sbx_batch.sh "Polyphemus" 2
# auto action points = what a run would have by then, per hero: 2 per fight slot (fight 1 = 2, fight 3 = 6, guardian = 10),
# plus 10 for each earlier act. The same opponent can be Act I for one hero and Act II for another, so each hero gets its own amount.
# Starts servers on ports 8791-8794 (Chrome debug 9415-9418), sets up each fight, then prints the agent briefs to start.
# Stop them afterwards with:  ./sbx_batch.sh stop
cd "$(dirname "$0")"
if [ "$1" = stop ]; then for p in 8791 8792 8793 8794; do lsof -ti tcp:$p -sTCP:LISTEN | xargs kill 2>/dev/null; done; echo stopped; exit 0; fi
FOE="$1"; FI="${2:-2}"; POOL="${3:-auto}"
[ -z "$FOE" ] && { echo 'usage: ./sbx_batch.sh "<opponent name>" [fight 0-3] [action points, default auto]'; exit 1; }
SLUG=$(echo "$FOE" | tr 'A-Z' 'a-z' | tr -cs 'a-z0-9' '-' | sed 's/-$//')
ROOT="$(cd ../../.. && pwd)"
HEROES=(ody odin wukong thoth)
DECKS=("phalanx and offerings" "berserkers and blood price" "staff and momentum" "scribes and names")
enc() { python3 -c 'import sys,urllib.parse;print(urllib.parse.quote(sys.argv[1]))' "$1"; }
for i in 0 1 2 3; do
  P=$((8791+i)); H=${HEROES[$i]}; OUT="runs/sbx/$SLUG/$H"; mkdir -p "$OUT"
  lsof -ti tcp:$P -sTCP:LISTEN | xargs kill 2>/dev/null
  (node pt_server.mjs "$ROOT" "$OUT" $P > "$OUT/server.log" 2>&1 &)
done
for i in 0 1 2 3; do P=$((8791+i)); for t in $(seq 1 90); do curl -s -m 20 localhost:$P/foes 2>/dev/null | grep -q "Regular |" && break; sleep 1; done; done
for i in 0 1 2 3; do
  P=$((8791+i)); H=${HEROES[$i]}
  # a fresh browser profile can reload the page once right after it first loads, so retry until the fight is set up
  echo "== port $P"; for t in 1 2 3 4 5 6; do R=$(curl -s -m 115 "localhost:$P/sandbox?hero=$H&deck=$(enc "${DECKS[$i]}")&foe=$(enc "$FOE")&fi=$FI&pool=$POOL"); case "$R" in SANDBOX:*|ERROR*) break;; esac; sleep 3; done; echo "$R"
done
echo; echo "Ready. Start one agent per port with the Sandbox brief in README.md (fill in PORT, OPPONENT and HERO)."
