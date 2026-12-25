# paints the halfway drawings: mid.py NAME...
import sys,os
sys.argv,names=[sys.argv[0]],sys.argv[1:]
from sheet import *
from acts import ACTS,MID
P="The attached picture is a finished 4 by 2 sprite sheet: 8 key poses of one looping movement. Paint a SECOND sheet with 8 NEW poses that are missing from it, the in-betweens an animator's assistant draws: again exactly 8 cells in the same strict grid of 4 columns and 2 rows, same cell size. Cell n of the new sheet shows the moment exactly halfway between key pose n and key pose n+1 (cell 8: between 8 and 1). None of these poses exists in the attached sheet: do NOT copy the attached cells, in every cell the head, arms and weapons must visibly be somewhere else than in the attached cell at the same place. The new poses are: "
T=" Every limb, head, weapon, tail, cloth and flame is at the middle of its path between its two neighbours, travelling along a natural curved arc (a swinging arm or weapon goes round its joint, it does not shrink). Copy no frame unchanged. Same characters, same faces, colours, size, light and rich oil painting finish, and everything that does not move stays at exactly the same place in its cell as in the sheet. No ground, no shadows, nothing crosses into another cell, fully transparent background, no motion blur, no ghost images, no grid lines, no text."
def go2(n):
    p=P+MID.get(n,'')+T;t=time.time()
    body,ct=mp({'model':MODEL,'prompt':p,'size':SIZE,'quality':'high','background':'transparent','output_format':'png','n':'1'},[('image[]',('sheet.png',open(f'{S}s_{n}.png','rb').read(),'image/png'))])
    try:
        j=json.loads(urllib.request.urlopen(urllib.request.Request(generate.API+'/images/edits',data=body,method='POST',headers={'Authorization':'Bearer '+key,'Content-Type':ct}),timeout=560).read())
        open(f'{S}m_{n}.png','wb').write(base64.b64decode(j['data'][0]['b64_json']));json.dump({'id':n+'_anim_between','model':MODEL,'size':SIZE,'transparent':True,'quality':'high','references':[n+' sheet'],'prompt':p},open(f'{S}m_{n}.json','w'),indent=1);print('ok',n,round(time.time()-t),flush=True)
    except urllib.error.HTTPError as e:print('err',n,e.code,e.read()[:400].decode(),flush=True)
    except Exception as e:print('err',n,type(e).__name__,flush=True)
T_=[threading.Thread(target=go2,args=(n,)) for n in names];[t.start() for t in T_];[t.join() for t in T_]
