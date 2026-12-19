#!/usr/bin/env python3
"""Summarise bench runs: bsum.py DIR TAG... -> Act I win rate per hero (fights 1-4 regular+elite, guardian)."""
import json,glob,sys,collections
D=sys.argv[1]
for T in sys.argv[2:]:
    a=collections.defaultdict(lambda:[0,0,0,0])
    for f in glob.glob(f'{D}/{T}_*.jsonl'):
        for l in open(f):
            x=json.loads(l)
            if x['t']!='f' or x['act']!=1: continue
            k=x['h'];i=2 if x['k']=='B' else 0;a[k][i]+=1;a[k][i+1]+=x['w']
    print(T.ljust(10),'  '.join(f"{h}: f1-4 {100*v[1]/max(1,v[0]):4.1f}% (n{v[0]}) guard {100*v[3]/max(1,v[2]):4.1f}%" for h,v in sorted(a.items())))
