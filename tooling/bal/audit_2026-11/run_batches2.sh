#!/bin/bash
# Second, evenly split batch (the first batch only reached Odysseus). 150 runs per job.
HERE="$(cd "$(dirname "$0")" && pwd)"; G="$1"; D="$2"
jobs=()
for h in odin wukong thoth; do for i in 1 2 3 4; do jobs+=("N $h $i 150 0"); done; done
for h in odin wukong thoth; do for i in 1 2 3 4 5 6 7 8; do jobs+=("R $h $i 150 0.7"); done; done
for i in 7 8 9; do jobs+=("R ody $i 150 0.7"); done
printf '%s\n' "${jobs[@]}" | xargs -P 12 -L 1 bash -c 'CHAR=$1 RAND=$4 OUT='"$D"'/$0_$1_$2.jsonl node '"$HERE"'/audit.js '"$G"' $3 > '"$D"'/$0_$1_$2.log 2>&1'
echo ALLDONE
