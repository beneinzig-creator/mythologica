#!/bin/bash
# Polyphemus rework sims: Odysseus, Act I only, 4 Sheep (as built) vs 3 Sheep. Same bot as the Dec 2026 audit.
cd "$(dirname "$0")/../.."; D=bal/poly_2026-12/data; A="$(cat bal/audit_2026-12/aistat.js)"
V3="DK('Polyphemus',{d:'sheep:3,cscout:2,cave,brute:2,elder,poly:2,hurl:2,club:2,cheese'});"
for v in s4 s3; do for i in $(seq 1 11); do echo "$v $i"; done; done | A="$A" V3="$V3" xargs -P 11 -L 1 bash -c 'P="$A"; [ $0 = s3 ] && P="$A;$V3"; BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/$0_$1.jsonl node bal/audit_2026-11/audit.js n1.html 50 > '"$D"'/$0_$1.log 2>&1'
echo DONE > $D/DONE
