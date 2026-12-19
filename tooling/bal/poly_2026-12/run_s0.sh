#!/bin/bash
# Flock Sheep at 0 mana vs 1 (PR #183 build): Odysseus Act I, Polyphemus is his third regular. Usage: run_s0.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/poly_2026-12/data_s0; A="$(cat bal/audit_2026-12/aistat.js)"
for v in c1 c0; do for i in $(seq 1 11); do echo "$v $i"; done; done | A="$A" H="$H" xargs -P 11 -L 1 bash -c 'P="$A"; [ $0 = c0 ] && P="$A;D.sheep[1]=0;"; BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/$0_$1.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/$0_$1.log 2>&1'
echo DONE > $D/DONE
