#!/bin/bash
# run.sh <html> <outdir> <tag> <shards> <runs> ["Opponent"] ["extra js"] : whole journeys through Acts I-II, heroes in HEROES.
# With an opponent named, every regular fight, every elite fight or the guardian of Act II (whichever it is) is that opponent.
cd "$(dirname "$0")/../.."; export H=$1 O=$2 T=$3 N=$5; mkdir -p "$O"
F=$6; X=$7
if [ -n "$F" ]; then X="$X;{const F=\"$F\";for(const r in A2O){const A=A2O[r];const t=A.en.find(e=>e.n==F);if(t)A.en=A.en.map(()=>t);const i=A.el.find(i=>ELITES[i].n==F);if(i!=null)A.el=[i,i];const b=A.bo.find(i=>BOSS[i].n==F);if(b!=null)A.bo=[b]}for(const r in CHARS){const A=CHARS[r];if(!A.en)continue;const t=A.en.find(e=>e.n==F);if(t)A.en=A.en.map(()=>t);const b=(A.bo||[]).find(i=>BOSS[i].n==F);if(b!=null)A.bo=[b]}}"; fi
export P="$(cat bal/audit_2026-12/aistat.js)
;$X"
for i in $(seq 1 $4); do for h in ${HEROES:-ody}; do echo "$h $i"; done; done | xargs -P ${JOBS:-10} -L 1 bash -c 'BOT=2 STOPACT=2 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT="$O/${T}_$0$1.jsonl" node bal/audit_2026-11/audit.js "$H" $N > "$O/${T}_$0$1.log" 2>&1'
