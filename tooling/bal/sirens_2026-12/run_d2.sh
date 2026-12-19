#!/bin/bash
# Dirge AI "take the swing" (Dec 20): A = 1 Dirge + Lure, B = 2 Dirges, no Lure. Odysseus to the end of Act I, the
# others to the end of Act II (they meet the Sirens there). Usage: run_d2.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/sirens_2026-12/data_d2; A="$(cat bal/audit_2026-12/aistat.js)"
B="DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,skies,shoal,melody,dirge:2'});"
for v in A B; do for h in ody odin wukong thoth; do for i in 1 2 3; do echo "$v $h $i"; done; done; done | A="$A" B="$B" H="$H" xargs -P 11 -L 1 bash -c 'P="$A"; [ $0 = B ] && P="$A;$B"; S=2; [ $1 = ody ] && S=1; BOT=2 STOPACT=$S RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$1 RAND=0.3 PATCH="$P" OUT='"$D"'/$0_$1_$2.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/$0_$1_$2.log 2>&1'
echo DONE > $D/DONE
