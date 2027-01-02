#!/bin/bash
# var.sh <html> <outdir> <hero> "Opponent" <runs per shard> : reads "name|extra js" lines and plays the same opponent with each change
D=$(dirname "$0"); while IFS='|' read v js; do [ -n "$v" ] && $D/run.sh $1 $2/$v $3 7 $5 "$4" "$js" </dev/null; done
