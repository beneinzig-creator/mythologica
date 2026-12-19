#!/bin/bash
# Round 3 (Eel 1/4, Song-Caller 3/3, Chorus +1/+1, Lyre 2, Dirge = fliers +1 power per combat death) with the Polyphemus rework: Odysseus Act I, the others to the end of Act II.
cd "$(dirname "$0")/../.."; D=bal/sirens_2026-12/data_r2; P="$(cat bal/audit_2026-12/aistat.js)"; export P
for h in ody odin wukong thoth; do for i in $(seq 1 8); do echo "$h $i"; done; done | xargs -P 11 -L 1 bash -c 'S=2; [ $0 = ody ] && S=1; BOT=2 STOPACT=$S RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT='"$D"'/r2_$0_$1.jsonl node bal/audit_2026-11/audit.js n1.html 50 > '"$D"'/r2_$0_$1.log 2>&1'
echo DONE > $D/DONE
