#!/usr/bin/env python3
"""Bot benchmark/tuning runner (Act I only). Each config = tag + extra env; runs every hero in parallel chunks.
usage: tune.py GAME OUTDIR RUNS_PER_CHUNK CHUNKS 'tag:K=V,K=V' ['tag2:...' ...] [--heroes ody,odin]"""
import os, sys, json, subprocess, argparse
from concurrent.futures import ThreadPoolExecutor
ap=argparse.ArgumentParser();ap.add_argument('game');ap.add_argument('out');ap.add_argument('n');ap.add_argument('chunks',type=int);ap.add_argument('cfg',nargs='+');ap.add_argument('--heroes',default='ody,odin,wukong,thoth');ap.add_argument('-j',type=int,default=12)
a=ap.parse_args();H=os.path.dirname(os.path.abspath(__file__))
def cfg(s):
    t,_,kv=s.partition(':');env={}
    for p in kv.split(';') if kv else []:
        k,_,v=p.partition('=');env[k]=v
    return t,env
J=[(t,env,h,i) for t,env in map(cfg,a.cfg) for h in a.heroes.split(',') for i in range(a.chunks)]
def go(j):
    t,env,h,i=j;e=dict(os.environ,CHAR=h,STOPACT='1',OUT=f'{a.out}/{t}_{h}_{i}.jsonl',**env)
    with open(f'{a.out}/{t}_{h}_{i}.log','w') as lg: subprocess.run(['node',os.path.join(H,'audit.js'),a.game,a.n],env=e,stdout=lg,stderr=subprocess.STDOUT)
with ThreadPoolExecutor(a.j) as ex: list(ex.map(go,J))
print('TUNEDONE')
