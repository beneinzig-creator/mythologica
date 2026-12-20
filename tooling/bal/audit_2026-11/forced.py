#!/usr/bin/env python3
"""Second-method card check: add ONE copy of a card to a normally drafted starting deck, play Act I
(losses continue), and compare the Act I fight win rate with the same setup and no card added ('-').
usage: forced.py GAME OUTDIR RUNS_PER_CHUNK CHUNKS hero:card[,hero:card...] [--env 'BOT=2'] [--tag T]"""
import os, json, subprocess, argparse, glob, collections
from concurrent.futures import ThreadPoolExecutor
ap=argparse.ArgumentParser();ap.add_argument('game');ap.add_argument('out');ap.add_argument('n');ap.add_argument('chunks',type=int);ap.add_argument('cards')
ap.add_argument('--env',default='BOT=2');ap.add_argument('--tag',default='fc');ap.add_argument('-j',type=int,default=12)
a=ap.parse_args();H=os.path.dirname(os.path.abspath(__file__))
EX=dict(p.split('=',1) for p in a.env.split(';') if p)
def go(j):
    hc,i=j;h,c=hc.split(':')
    p='' if c=='-' else ("var _fdA=finishDraft;finishDraft=function(){const st=G.dr&&G.dr.mode=='start';_fdA();if(st)G.p.recs.push({id:'%s',a:0,d:0,c:0,s:0,k:0,fl:0})};"%c)
    e=dict(os.environ,CHAR=h,STOPACT='1',PATCH=p,OUT=f"{a.out}/{a.tag}_{h}_{c}_{i}.jsonl",**EX)
    subprocess.run(['node',os.path.join(H,'audit.js'),a.game,a.n],env=e,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
J=[(hc,i) for hc in a.cards.split(',') for i in range(a.chunks)]
with ThreadPoolExecutor(a.j) as ex: list(ex.map(go,J))
R={}
for hc in a.cards.split(','):
    h,c=hc.split(':');n=w=0
    for f in glob.glob(f"{a.out}/{a.tag}_{h}_{c}_*.jsonl"):
        for l in open(f):
            x=json.loads(l)
            if x['t']=='f' and x['act']==1: n+=1;w+=x['w']
    R[hc]=[n,w];print(f"{hc:22} fights {n:6} win {100*w/max(1,n):5.1f}%")
json.dump(R,open(f"{a.out}/{a.tag}_summary.json",'w'))
