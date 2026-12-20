#!/bin/bash
# Sirens rework sims: Act I only, all heroes, same bot and settings as the Dec 2026 audit.
cd "$(dirname "$0")/../.."; D=bal/sirens_2026-12/data; P="$(cat bal/audit_2026-12/aistat.js)"; export P
for h in ody odin wukong thoth; do for i in $(seq 1 8); do echo "$h $i"; done; done | xargs -P 11 -L 1 bash -c 'BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT='"$D"'/s_$0_$1.jsonl node bal/audit_2026-11/audit.js n1.html 50 > '"$D"'/s_$0_$1.log 2>&1'
echo DONE > $D/DONE
