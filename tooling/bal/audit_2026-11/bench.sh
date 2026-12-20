#!/bin/bash
# Quick bot benchmark on Act I only: bench.sh GAME OUTDIR TAG RUNS JOBS "ENV..."   (ENV e.g. "BOT=3 LAK=1 LAR=1")
G=$1;D=$2;T=$3;N=$4;J=$5;shift 5;HERE="$(cd "$(dirname "$0")" && pwd)"
for h in ody odin wukong thoth; do for i in $(seq 1 $J); do echo "$h $i"; done; done | xargs -P 12 -L 1 bash -c 'env '"$*"' CHAR=$0 STOPACT=1 OUT='"$D"'/'"$T"'_$0_$1.jsonl node '"$HERE"'/audit.js '"$G"' '"$N"' > '"$D"'/'"$T"'_$0_$1.log 2>&1'
