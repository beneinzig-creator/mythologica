#!/bin/bash
# round.sh <html> <outdir> [scale] : all twenty fights, three streams at once (regulars come up ~3 times per journey, so they need fewer)
cd "$(dirname "$0")/../.."; F=bal/act1_2027-01/foc.sh; K=${3:-1}
L(){ grep "^$1" bal/act1_2027-01/fights.txt; }
L wukong | head -6 | JOBS=4 $F $1 $2 $((5*K)) & L wukong | tail -5 | JOBS=4 $F $1 $2 $((13*K)) & (L ody;L odin) | JOBS=4 $F $1 $2 $((13*K)) & wait
python3 bal/act1_2027-01/all.py $2; grep -h errs $2/*.log | grep -v "errs 0" | head -3; true
