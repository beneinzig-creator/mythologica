#!/bin/bash
# Runs the audit batches in parallel. N = normal bot drafting, R = 70% random draft picks.
# usage: run_batches.sh GAME.html DATADIR
HERE="$(cd "$(dirname "$0")" && pwd)"; G="$1"; D="$2"
jobs=()
for h in ody odin wukong thoth; do
  for i in $(seq 1 6); do jobs+=("N $h $i 250 0"); done
  for i in $(seq 1 12); do jobs+=("R $h $i 250 0.7"); done
done
printf '%s\n' "${jobs[@]}" | xargs -P 12 -L 1 bash -c 'CHAR=$1 RAND=$4 OUT='"$D"'/$0_$1_$2.jsonl node '"$HERE"'/audit.js '"$G"' $3 > '"$D"'/$0_$1_$2.log 2>&1'
echo ALLDONE
