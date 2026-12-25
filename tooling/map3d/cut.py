"""Cuts the painted sheets in art/map3d/<realm>/ into the game's webp sheets plus sprites.json (box of each object, 0..1). Needs ffmpeg."""
import subprocess,json,sys,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');realm=sys.argv[1] if len(sys.argv)>1 else 'ody'
S=f'{R}/art/map3d/{realm}/';O=f'{R}/art/game/map3d/{realm}/';W,H,Q=1536,1024,4
GR={'mtn':(3,2),'hill':(4,2),'tree':(4,2),'land':(3,2),'sea':(3,2),'fig':(3,2),'men':(3,2)};out={}
def ff(*a):return subprocess.run(['ffmpeg','-v','error','-y',*a],capture_output=True,check=True).stdout
if realm=='wukong':del GR['mtn']
for n,(c,r) in GR.items():
    a=ff('-i',S+n+'.png','-vf',f'alphaextract,scale={W//Q}:{H//Q}:flags=area,format=gray','-f','rawvideo','-');w,h=W//Q,H//Q
    lab=[-1]*(w*h);comps=[]
    for s in range(w*h):
        if a[s]<14 or lab[s]>=0:continue
        st=[s];lab[s]=len(comps);px=[]
        while st:
            u=st.pop();px.append(u);x,y=u%w,u//w
            for X,Y in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                if 0<=X<w and 0<=Y<h and lab[Y*w+X]<0 and a[Y*w+X]>=14:lab[Y*w+X]=lab[s];st.append(Y*w+X)
        comps.append(px)
    # objects drawn touching (wide snowy bases) run together: then each grid cell is one object
    if sum(1 for q in comps if len(q)>w*h*.008)<c*r:
        dy=11 if (realm,n)==('odin','fig') else 0  # his giant hangs a little below the middle line
        comps=[[] for _ in range(c*r)];lab=[-1]*(w*h)
        for s in range(w*h):
            if a[s]>=14:lab[s]=max(0,min(r-1,(s//w-dy)*r//h))*c+min(c-1,(s%w)*c//w)
        # an edge that spills over the grid line goes back to the object it is joined to, not to the neighbour
        seen=[0]*(w*h);bits=[]
        for s in range(w*h):
            if lab[s]<0 or seen[s]:continue
            st=[s];seen[s]=1;px=[];nb={}
            while st:
                u=st.pop();px.append(u);x,y=u%w,u//w
                for X,Y in((x+1,y),(x-1,y),(x,y+1),(x,y-1)):
                    if 0<=X<w and 0<=Y<h and lab[Y*w+X]>=0:
                        v=Y*w+X
                        if lab[v]!=lab[u]:nb[lab[v]]=nb.get(lab[v],0)+1
                        elif not seen[v]:seen[v]=1;st.append(v)
            bits.append((len(px),lab[s],px,nb))
        bits.sort(key=lambda q:-q[0]);got=set()
        for m,k,px,nb in bits:
            if k in got and nb:
                k=max(nb,key=nb.get)
                for q in px:lab[q]=k
            got.add(k);comps[k]+=px
        print(n,'split by grid')
    # the c*r biggest blobs are the objects; loose bits (birds, sparks, pebbles) join the nearest one
    bb=lambda q:[min(p%w for p in q),min(p//w for p in q),max(p%w for p in q)+1,max(p//w for p in q)+1]
    main=sorted(range(len(comps)),key=lambda i:-len(comps[i]))[:c*r];mb={i:bb(comps[i]) for i in main}
    main.sort(key=lambda i:(int((mb[i][1]+mb[i][3])/2*r/h),mb[i][0]));own={}
    for i,q in enumerate(comps):
        if i in mb:own[i]=main.index(i);continue
        x,y=sum(p%w for p in q)/len(q),sum(p//w for p in q)/len(q)
        own[i]=main.index(min(main,key=lambda m:max(mb[m][0]-x,0,x-mb[m][2])**2+max(mb[m][1]-y,0,y-mb[m][3])**2))
    # solid paint (the sheets come back slightly see-through) and broader daubs: fine detail turns to noise at map size
    HL="r='if(gt(val,120),120+(val-120)*.5,val)':g='if(gt(val,120),120+(val-120)*.5,val)':b='if(gt(val,125),125+(val-125)*.55,val)':" 
    raw=ff('-i',S+n+'.png','-vf',"format=gbrap,median=radius=2:planes=7,lutrgb="+HL+"a='clip((val-40)*1.75,0,255)'",'-f','rawvideo','-pix_fmt','rgba','-');objs=[[p for i,q in enumerate(comps) if own[i]==k for p in q] for k in range(c*r)]
    # repack with clear gaps so no sprite shows a scrap of its neighbour
    G=12;pos=[];y=G;rows=[]
    for j in range(r):
        bs=[bb(objs[j*c+i]) for i in range(c)];x=G;rh=0
        for q in bs:pos.append((x,y,q));x+=(q[2]-q[0]+2)*Q+G;rh=max(rh,(q[3]-q[1]+2)*Q)
        rows.append(x);y+=rh+G
    OW,OH=max(rows),y;sheet=bytearray(OW*OH*4)
    for k,(x0,y0,q) in enumerate(pos):
        cells=set(objs[k]);cells|={p+d for p in objs[k] for d in(1,-1,w,-w) if 0<=p+d<w*h and (lab[p+d]<0 or own[lab[p+d]]==k)}
        for p in cells:
            cx,cy=p%w,p//w;dx,dy=x0+(cx-q[0]+1)*Q,y0+(cy-q[1]+1)*Q
            if not(0<=dx<=OW-Q):continue
            for l in range(Q):
                so=((cy*Q+l)*W+cx*Q)*4;do=((dy+l)*OW+dx)*4
                if 0<=dy+l<OH:sheet[do:do+Q*4]=raw[so:so+Q*4]
        bw,bh=(q[2]-q[0]+2)*Q,(q[3]-q[1]+2)*Q
        # snowy feet are pale: let the last stretch of each one thin out so it melts into the ground instead of ending in a line
        if 1:
            for yy in range(int(bh*.72),bh):
                f=max(0.,(bh-yy)/(bh*.28));f=f*f*(3-2*f)
                if 0<=y0+yy<OH:
                    o=((y0+yy)*OW+x0)*4
                    for xx in range(bw):
                        i=o+xx*4+3
                        if i<len(sheet):sheet[i]=int(sheet[i]*f)
        out[f'{n}{k}']={'t':n,'b':[round(x0/OW,5),round(y0/OH,5),round((x0+bw)/OW,5),round((y0+bh)/OH,5)],'r':round(bh/bw,3)}
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',f'{OW}x{OH}','-i','-','-c:v','libwebp','-quality','86',O+n+'.webp'],input=bytes(sheet),check=True);print(n,OW,OH)
for k in ('sea2',) if realm=='wukong' else ('sea0','sea1','sea2'):out[k]['bob']=1
json.dump(out,open(O+'sprites.json','w'),separators=(',',':'))
# ground textures: take out the painting's own light and dark corners so they repeat, and set how bright each one is (r,g,b)
LEV={# Odysseus: sun-dead grass over dark earth, weathered limestone, a dusty track, a storm-dark sea
     'ody':{'grass':(82,73,48),'snow':(66,58,42),'rock':(98,90,78),'road':(126,104,74),'water':(30,40,42)},
     # Odin: a dark snowy moor, black rock, a paler trodden track, a black sea of ice
     'odin':{'grass':(76,84,96),'earth':(48,53,62),'road':(92,98,108),'water':(13,19,28)},
     # Wukong: old moss and earth, dry grass, bare limestone, a pale dusty track, cloud in the gorges
     'wukong':{'grass':(92,82,54),'snow':(66,66,48),'rock':(98,94,86),'road':(132,110,78),'water':(104,96,94)}}
for n,(r,g,b) in LEV.get(realm,LEV['ody']).items():
    ff('-i',S+n+'.png','-filter_complex',f"[0]format=gbrp,median=radius=3,split[a][b];[b]gblur=sigma=110[b];[a][b]blend=c0_expr='clip(A-B+{g},0,255)':c1_expr='clip(A-B+{b},0,255)':c2_expr='clip(A-B+{r},0,255)',crop=960:960",'-c:v','libwebp','-quality','84',O+n+'.webp')
if realm in('wukong','ody'):
    for n in('dusk','ygg','fore'):ff('-i',S+n+'.png','-c:v','libwebp','-quality','88',O+n+'.webp')
    sys.exit()
ff('-i',S+'sky.png','-vf','crop=1500:760:18:8','-c:v','libwebp','-quality','88',O+'sky.webp')
ff('-i',S+'dais.png','-vf','scale=512:512','-c:v','libwebp','-quality','88',O+'dais.webp')
