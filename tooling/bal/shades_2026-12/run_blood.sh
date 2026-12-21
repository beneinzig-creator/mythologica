#!/bin/bash
# Shades of Hades, focused sims. usage: run.sh game.html OUTDIR RUNS CHUNKS   (pass a frozen copy of n1.html)
cd "$(dirname "$0")/../.."; H=$1; D=$2; N=${3:-8}; K=${4:-3}; mkdir -p "$D"; P="$(cat bal/audit_2026-12/aistat.js bal/shades_2026-12/only.js bal/shades_2026-12/blood_stats.js)"; export P H D N
for h in ody odin wukong thoth; do for i in $(seq 1 $K); do echo "$h $i"; done; done | xargs -P ${J:-10} -L 1 bash -c 'S=2; [ $0 = ody ] && S=1; BOT=2 STOPACT=$S RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT="$D/$0_$1.jsonl" node bal/audit_2026-11/audit.js "$H" $N > "$D/$0_$1.log" 2>&1'
