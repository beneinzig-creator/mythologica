#!/bin/bash
# Polyphemus with 0-mana Sheep, 2 Elders / 1 Hurl, and a Sheep always in the opening hand: Odysseus Act I. Usage: run_v3.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/poly_2026-12/data_v3; P="$(cat bal/audit_2026-12/aistat.js)"; export P H
for i in $(seq 1 11); do echo "$i"; done | xargs -P 11 -L 1 bash -c 'BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/v3_$0.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/v3_$0.log 2>&1'
echo DONE > $D/DONE
