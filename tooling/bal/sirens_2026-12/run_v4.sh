#!/bin/bash
# The Dec 20 Sirens (Song forces your strongest, 1-mana Eel, quick-spell Lure, Melody for Chorus, 2 Bone Meadow Sirens):
# Odysseus Act I, where the Sirens are his second fight. Usage: run_v4.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/sirens_2026-12/data_v4; P="$(cat bal/audit_2026-12/aistat.js)"; export P H
for i in $(seq 1 11); do echo "$i"; done | xargs -P 11 -L 1 bash -c 'BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/v4_$0.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/v4_$0.log 2>&1'
echo DONE > $D/DONE
