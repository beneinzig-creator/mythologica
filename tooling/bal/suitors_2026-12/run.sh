#!/bin/bash
# run.sh <html> <outdir> <opponent> <tag> <shards> [extra patch js] : prints the jobs' commands through xargs.
# Every regular fight of Acts I-II is this opponent, all four heroes, 4 runs a shard.
cd "$(dirname "$0")/../.."; export H=$1 O=$2 F=$3 T=$4 X=$6; mkdir -p "$O"
export P="$(cat bal/audit_2026-12/aistat.js)
;{const T=Object.values(CHARS).flatMap(c=>c.en||[]).find(e=>e.n==\"$F\");for(const k in CHARS)CHARS[k].en=CHARS[k].en.map(()=>T)};$X"
for i in $(seq 1 $5); do for h in ${HEROES:-ody odin wukong thoth}; do echo "$h $i"; done; done | xargs -P ${JOBS:-10} -L 1 bash -c 'BOT=2 STOPACT=2 RATE2FILE=bal/audit_2026-11/rate2_hf.json CHAR=$0 RAND=0.3 PATCH="$P" OUT="$O/${T}_$0$1.jsonl" node bal/audit_2026-11/audit.js "$H" 4 > "$O/${T}_$0$1.log" 2>&1'
