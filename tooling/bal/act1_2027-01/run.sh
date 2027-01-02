#!/bin/bash
# run.sh <html> <outdir> <hero> <shards> <runs> "Opponent" ["extra js"] : journeys that end after Act I, every regular / elite / guardian fight
# (whichever it is) being that opponent. Results: <outdir>/<tag>_<hero><n>.jsonl, read with ../act2_2027-01/foc.py
cd "$(dirname "$0")/../.."; export H=$1 O=$2 HE=$3 N=$5; F=$6; mkdir -p "$O"; export T=$(echo "$F"|tr -cd 'A-Za-z'|cut -c1-10)
X="$7;{const F=\"$F\";for(const r in CHARS){const A=CHARS[r];if(!A.en)continue;const t=A.en.find(e=>e.n==F);if(t)A.en=A.en.map(()=>t);const i=(A.el||[]).find(i=>ELITES[i].n==F);if(i!=null)A.el=[i,i];const b=(A.bo||[]).find(i=>BOSS[i].n==F);if(b!=null)A.bo=[b]}}"
export P="$(cat bal/audit_2026-12/aistat.js)
;$X"
seq 1 $4 | xargs -P ${JOBS:-7} -I{} bash -c 'BOT=2 STOPACT=1 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$HE RAND=0.3 PATCH="$P" OUT="$O/${T}_${HE}{}.jsonl" node bal/audit_2026-11/audit.js "$H" $N > "$O/${T}_${HE}{}.log" 2>&1'
