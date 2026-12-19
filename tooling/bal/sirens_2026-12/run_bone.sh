#!/bin/bash
# Siren of the Bone Meadow (Dec 20), Odysseus Act I: O = no Bone Meadow (Shoal + Melody), A = 2 Bone Meadow for Shoal +
# Melody (as built), B = 2 Bone Meadow added, Shoal + Melody kept (20 cards). Usage: run_bone.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/sirens_2026-12/data_bone; A="$(cat bal/audit_2026-12/aistat.js)"
O="DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,skies,shoal,melody,lure,dirge'});"
B="DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,skies,shoal,melody,lure,dirge,bonesir:2'});"
for v in O A B; do for i in $(seq 1 7); do echo "$v $i"; done; done | A="$A" B="$B" O="$O" H="$H" xargs -P 11 -L 1 bash -c 'P="$A"; [ $0 = B ] && P="$A;$B"; [ $0 = O ] && P="$A;$O"; BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/$0_$1.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/$0_$1.log 2>&1'
echo DONE > $D/DONE
