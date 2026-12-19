#!/usr/bin/env python3
"""Shifts card values so 0 = the hero's median pool card (cards in 1000+ fights). Writes results_c.json."""
import json,statistics as st,sys
r=json.load(open(sys.argv[1]))
for h,v in r['heroes'].items():
    C=[c for c in v['cards'] if not c['staple'] and c['n']>=1000]
    m=st.median(c['effect'] for c in C);v['median']=m
    for c in v['cards']:
        for k in ('effect','lo','hi'):
            if c[k] is not None: c[k]-=m
json.dump(r,open(sys.argv[2],'w'))
