#!/bin/bash
# Sirens + Polyphemus reworks + low-health offering rule (Dec 19 2026): all heroes, Acts I-II, same bot as the Dec audit.
# Usage: run.sh [html]  (pass a frozen copy of n1.html so rebuilds during the run don't mix builds)
cd "$(dirname "$0")/../.."; H="${1:-n1.html}"; D=bal/rework_2026-12/data; P="$(cat bal/audit_2026-12/aistat.js)"; export P H
for h in ody odin wukong thoth; do for i in $(seq 1 11); do echo "$h $i"; done; done | xargs -P 11 -L 1 bash -c 'BOT=2 STOPACT=2 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT='"$D"'/rw_$0_$1.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/rw_$0_$1.log 2>&1'
echo DONE > $D/DONE
