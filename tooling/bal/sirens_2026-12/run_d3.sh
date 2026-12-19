#!/bin/bash
# Odysseus Act I (the Sirens are his second fight, so every run meets them): O = old Dirge AI (lethal or big), 1 Dirge;
# A = new AI (any swing of +2 through), 1 Dirge + Lure; B = new AI, 2 Dirges, no Lure. Usage: run_d3.sh <html>
cd "$(dirname "$0")/../.."; H="$1"; D=bal/sirens_2026-12/data_d3; A="$(cat bal/audit_2026-12/aistat.js)"
B="DK('The Sirens',{d:'scout:3,song:3,eel:3,wreck:3,lyre,skies,shoal,melody,dirge:2'});"
O="FOE.dirge.ai=(s,o,c)=>{const n=sirFallen();if(n<2)return null;const R=cr(s).filter(x=>has(x,'f')&&canAtk(x));if(!R.length)return null;const blk=cr(o).filter(b=>!b.tap&&(has(b,'f')||has(b,'a'))).length,hit=R.map(x=>pwr(x)+n).sort((a,b)=>b-a).slice(blk).reduce((a,b)=>a+b,0);if(hit>=o.life)return{s:95};if(n*R.length>=6&&hit>=o.life*.5)return{s:25};return null};"
for v in O A B; do for i in $(seq 1 7); do echo "$v $i"; done; done | A="$A" B="$B" O="$O" H="$H" xargs -P 11 -L 1 bash -c 'P="$A"; [ $0 = B ] && P="$A;$B"; [ $0 = O ] && P="$A;$O"; BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=ody RAND=0.3 PATCH="$P" OUT='"$D"'/$0_$1.jsonl node bal/audit_2026-11/audit.js "$H" 50 > '"$D"'/$0_$1.log 2>&1'
echo DONE > $D/DONE
