#!/bin/bash
# Full audit Dec 2026: 4 heroes x 16 shards x 50 runs, Acts I-III, BOT=2 with hero-flow ratings, enemy AI stats per fight.
cd "$(dirname "$0")/../.."; D=bal/audit_2026-12/data; P="$(cat bal/audit_2026-12/aistat.js)"; export P
for h in ody odin wukong thoth; do for i in $(seq 1 16); do echo "$h $i"; done; done | xargs -P 11 -L 1 bash -c 'BOT=2 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT='"$D"'/full_$0_$1.jsonl node bal/audit_2026-11/audit.js n1.html 50 > '"$D"'/full_$0_$1.log 2>&1'
echo FULLDONE_7f3a > $D/FULL.done
