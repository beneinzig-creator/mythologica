import sys,json,base64,urllib.request,urllib.error,threading,uuid,os,time
S='/private/tmp/claude-501/s/004331955375/scratchpad/anim/';M='/Users/beneinzig/Desktop/Mythologica/.worktrees/mapwukong/art/map3d/'
sys.path.insert(0,'/Users/beneinzig/Desktop/Mythologica-art/art');import generate
from places_acts import A as ACTS
MODEL=os.environ.get('MODEL','gpt-image-2.6-sunburst');SIZE=os.environ.get('SIZE','3072x1536');TAG=os.environ.get('TAG','')
HEAD="A hand-animated SPRITE SHEET made from the attached painting: exactly 8 frames in a strict grid of 4 columns and 2 rows, all cells the same size, read left to right, top row then bottom row. The frames are consecutive moments of ONE continuous looping movement, and frame 8 leads smoothly back into frame 1. "
TAIL=" Only these things move, clearly and visibly. In every frame it is exactly the same place as in the attached painting: same building or ship, same objects, colours, proportions, same size, same camera seen from slightly above, same light and the same rich dark oil painting finish. Everything that does not move (walls, posts, stones, steps, tables, barrels) stays at exactly the same spot in its cell in all 8 frames, so the frames can be laid over each other. Spread the movement evenly over the 8 frames with no two alike. No people. LEAVE OUT the loose ground round it: no patch of snow, earth, grass or scattered rocks under it, no shadow; the things stand by themselves. Each frame lies completely inside its own cell with a clear empty margin on all sides. Fully transparent background, no haze or glow filling the cell, clean edges, no grid lines, no numbers, no text."
def mp(fields,files):
    b=uuid.uuid4().hex;o=[]
    for k,v in fields.items():o.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode())
    for k,(fn,d,ct) in files:o.append(f'--{b}\r\nContent-Disposition: form-data; name="{k}"; filename="{fn}"\r\nContent-Type: {ct}\r\n\r\n'.encode()+d+b'\r\n')
    o.append(f'--{b}--\r\n'.encode());return b''.join(o),f'multipart/form-data; boundary={b}'
key=generate.get_key()
def go(n):
    act=ACTS[n];p=HEAD+'The movement: '+act+TAIL
    body,ct=mp({'model':MODEL,'prompt':p,'size':SIZE,'quality':'high','background':'transparent','output_format':'png','n':'1'},[('image[]',(n+'.png',open(S+f'pl/{n}.png','rb').read(),'image/png'))])
    t=time.time()
    try:
        j=json.loads(urllib.request.urlopen(urllib.request.Request(generate.API+'/images/edits',data=body,method='POST',headers={'Authorization':'Bearer '+key,'Content-Type':ct}),timeout=560).read())
        open(f'{S}s_{n}{TAG}.png','wb').write(base64.b64decode(j['data'][0]['b64_json']));json.dump({'id':n+'_anim','model':MODEL,'size':SIZE,'transparent':True,'quality':'high','references':[n+'_l.png'],'prompt':p},open(f'{S}s_{n}{TAG}.json','w'),indent=1);print('ok',n,round(time.time()-t),flush=True)
    except urllib.error.HTTPError as e:print('err',n,e.code,e.read()[:400].decode(),flush=True)
    except Exception as e:print('err',n,type(e).__name__,flush=True)
if __name__=='__main__':
    T=[threading.Thread(target=go,args=(n,)) for n in sys.argv[1:]];[t.start() for t in T];[t.join() for t in T]
