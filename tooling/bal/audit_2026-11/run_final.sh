#!/bin/bash
# Final audit batch with the stage-1 bot (BOT=2). N = bot drafting, R = 70% random draft picks. 100 runs per job.
# usage: run_final.sh GAME.html DATADIR
HERE="$(cd "$(dirname "$0")" && pwd)"; G="$1"; D="$2"
jobs=()
for i in $(seq 1 12); do for h in ody odin wukong thoth; do
  [ $i -le 6 ] && jobs+=("N $h $i 100 0")
  jobs+=("R $h $i 100 0.7")
done; done
printf '%s\n' "${jobs[@]}" | xargs -P 12 -L 1 bash -c 'BOT=2 CHAR=$1 RAND=$4 OUT='"$D"'/$0_$1_$2.jsonl node '"$HERE"'/audit.js '"$G"' $3 > '"$D"'/$0_$1_$2.log 2>&1'
echo FINALDONE
