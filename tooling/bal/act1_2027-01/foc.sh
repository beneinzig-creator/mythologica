#!/bin/bash
# foc.sh <html> <outdir> [runs per shard] : reads "hero|Opponent" lines and runs each
D=$(dirname "$0"); while IFS='|' read h n; do [ -n "$n" ] && $D/run.sh $1 $2 $h 7 ${3:-9} "$n" </dev/null; done
