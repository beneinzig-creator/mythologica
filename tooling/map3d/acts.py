"""Puts the measurements of the moving foes (art/map3d/<realm>/acts/<foe>.json) into the realm's sprites.json as act_<foe>. Run after places.py: acts.py <realm>"""
import json,glob,os,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..')
for r in sys.argv[1:] or ('ody','odin','wukong'):
    f=R+f'/art/game/map3d/{r}/sprites.json';j=json.load(open(f));j={k:v for k,v in j.items() if not k.startswith('act_')}
    for a in sorted(glob.glob(R+f'/art/map3d/{r}/acts/*.json')):
        n=os.path.basename(a)[:-5]
        if n.endswith('_paint'):continue
        d=json.load(open(a));j['act_'+n]={k:d[k] for k in('s','x','y','m')}
    json.dump(j,open(f,'w'),separators=(',',':'));print(r,sum(k.startswith('act_') for k in j),'moving')
