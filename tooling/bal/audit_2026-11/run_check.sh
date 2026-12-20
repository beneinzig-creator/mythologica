#!/bin/bash
# Quick check batch: normal drafting only, BOT=2. usage: run_check.sh GAME DATADIR RUNS_PER_JOB JOBS_PER_HERO
HERE="$(cd "$(dirname "$0")" && pwd)"; G="$1"; D="$2"; N="$3"; J="$4"
for i in $(seq 1 $J); do for h in ody odin wukong thoth; do echo "N $h $i"; done; done | xargs -P 12 -L 1 bash -c 'BOT=2 CHAR=$1 RAND=0 OUT='"$D"'/$0_$1_$2.jsonl node '"$HERE"'/audit.js '"$G"' '"$N"' > '"$D"'/$0_$1_$2.log 2>&1'
echo CHECKDONE
