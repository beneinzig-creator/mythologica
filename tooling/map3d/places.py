"""Builds the sheets of map stops: pl.webp (alight) and pd.webp (light gone out), same layout, plus their boxes in sprites.json. Run after cut.py. Needs ffmpeg."""
import subprocess,json,os
import sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');realm=sys.argv[1] if len(sys.argv)>1 else 'ody';S=R+f'/art/map3d/{realm}/';O=R+f'/art/game/map3d/{realm}/'
LS={'odin':[('fenrir','a',0),('jotnar','a',1),('forge','a',2),('muspel','a',3),('hel','a',4),('loki','a',5),('camp','b',0),('craft','b',1),('altar','b',2),('greataltar','b',3),('market','b',4),('start','b',5),('fafnir','c',0),('norns','c',1)],
 'wukong':[('spider','a',0),('hornkings','a',1),('heavenlyhost','a',2),('redboy','a',3),('whitebone','a',4),('yellowwind','a',5),('camp','b',0),('craft','b',1),('altar','b',2),('greataltar','b',3),('market','b',4),('start','b',5),('erlang','c',0),('ironfan','c',1)]}
L=LS.get(realm) or [('poly','a',0),('circe','a',1),('cattle','a',3),('lotus','a',4),('shades','a',5),('sirens','d',0),('scylla','d',1),('hector','d',2),('phaeacians','d',3),('suitors','e',4),('start','d',4),('greataltar','d',5),('charybdis','b',1),('cicones','b',2),('camp','c',0),('craft','c',1),('altar','c',2),('market','c',4),('sleep','',0),('captive','',0),('oracle','',0),('cache','',0),('fount','',0),('library','',0),('occult','',0),('grave','',0),('den','',0),('fates','',0),('armory','',0),('godsend','',0)]
TOK=['ody','odin','wukong','thoth'];N=384;C=6
# rows of the sheet: the stops, then the four statues and the arrow
CH=R+f'/art/map3d/chest/{realm}';HAS=os.path.exists(CH+'.png') # the small chest, shut and open, shares the last cell
RW=-(-(len(L)+len(TOK)+1+HAS)//C)
# the painted ground at each foot thins out softly, so the piece runs into the land instead of sitting on it
FOOT="split[q][q2];[q2]gblur=sigma=17[q3];[q][q3]blend=all_expr='A*(1-clip((Y/H-.66)/.14,0,1))+clip((Y/H-.66)/.14,0,1)*A*clip((B-96)/130,0,1)'"
# foes that stand free (foes/<name>_l.png alive, _d beaten): each has a mask of what stands up and a depth map. The painted ground is let go except close round the feet, so they stand in the map's own snow
FOE=S+'foes/';solid=[os.path.exists(FOE+n+'_l.png') for n,_,_ in L]
KEEP={'fafnir':(.10,.52,.78,.84),'fenrir':(.46,.40,.82,.68),'whitebone':(0,.5,1,.95),'redboy':(0,.4,1,.95),'spider':(0,.6,1,.95)}
def stand(f):
    # the mask without the loose stones: a small low blob on its own is ground, anything big, tall or high up belongs to the foe
    import tempfile
    a=subprocess.run(['ffmpeg','-v','error','-i',f,'-vf',f'format=gray,scale={N}:{N}:flags=area','-f','rawvideo','-'],capture_output=True,check=True).stdout;lab=bytearray(N*N);o=bytearray(N*N);kb=KEEP.get(os.path.basename(f).split('_')[0],(2,2,2,2))
    for s in range(N*N):
        if lab[s] or a[s]<120:continue
        st=[s];lab[s]=1;px=[]
        while st:
            u=st.pop();px.append(u)
            for v in(u+1,u-1,u+N,u-N):
                if 0<=v<N*N and not lab[v] and a[v]>=120:lab[v]=1;st.append(v)
        xs=[q%N for q in px];ys=[q//N for q in px];w,h=max(xs)-min(xs)+1,max(ys)-min(ys)+1
        if len(px)>N*N*.011 or (h>w*1.25 and h>N*.09) or max(ys)<N*.56 and len(px)>30 or (kb[0]*N<sum(xs)/len(xs)<kb[2]*N and kb[1]*N<sum(ys)/len(ys)<kb[3]*N):
            for q in px:o[q]=a[q]
    t=tempfile.NamedTemporaryFile(suffix='.png',delete=False).name;subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{N}x{N}','-i','-','-frames:v','1',t],input=bytes(o),check=True);return t
# where it meets the ground, the painted patch becomes its contact shadow, lying to the right of it, away from the light
def free(i):return (f"[{2*i+1}]format=gray,scale={N}:{N}:flags=area,"+'dilation,'*4+'erosion,'*4+f"split=3[m{i}][n{i}][o{i}];[n{i}]geq=lum='p(X-9,Y-3)',gblur=sigma=8,lutyuv=y='clip(val*1.5,0,225)'[g{i}];[m{i}]split[m1{i}][m2{i}];[m1{i}][g{i}]blend=all_mode=lighten[h{i}];"
  f"[{2*i}]format=rgba,split[p{i}][q{i}];[p{i}]alphaextract,scale={N}:{N}:flags=area,lutyuv=y='clip((val-40)*1.35,0,255)'[a{i}];[a{i}][h{i}]blend=all_mode=multiply[k{i}];[o{i}]nullsink;"
  f"[q{i}]format=gbrp,median=radius=2,scale={N}:{N}:flags=area,curves=all='0/0 0.35/0.33 0.7/0.60 1/0.80'[c{i}];[c{i}][m2{i}]alphamerge,format=rgba[e{i}];color=0x05070c:s={N}x{N},format=rgba[b{i}];[b{i}][e{i}]overlay=shortest=1:format=auto,format=gbrp[t{i}];[t{i}][k{i}]alphamerge,format=rgba[z{i}]")
for lit,out in(('l','pl'),('d','pd')):
    ins=[];fc=[]
    for i,(n,sh,c) in enumerate(L):
        if solid[i]:ins+=['-i',FOE+f'{n}_{lit}.png','-i',stand(FOE+f'{n}_{lit}m.png')];fc.append(free(i));continue
        ins+=['-i',S+f'p{lit}{sh}.png','-i',S+f'pl{sh}.png'];cw=528 if (n,realm)==('camp','ody') else 512;cr=f'crop={cw}:512:{c%3*512}:{c//3*512}'
        a=f"[{2*i}]{cr},format=rgba,alphaextract,lutyuv=y='clip((val-36)*1.6,0,255)'"
        # one dark sheet came back with haze round the pieces: hold it to the outline of the lit one
        a+=f"[a{i}];[{2*i+1}]{cr},format=rgba,alphaextract,lutyuv=y='clip((val-60)*2,0,255)',gblur=sigma=2[m{i}];[a{i}][m{i}]blend=all_mode=darken," if (lit,sh)==('d','b') else ','
        fc.append(a+("geq=lum='lum(X,Y)*clip((1-hypot((X/W-.5)/.5,(Y/H-.48)/.52))*2.3,0,1)',gblur=sigma=5," if realm!='ody' else '')+FOOT.replace('[q]',f'[q{i}]').replace('[q2]',f'[r{i}]').replace('[q3]',f'[s{i}]')+f"[k{i}];[{2*i}]{cr},format=rgb24"+(",curves=all='0/0 0.35/0.30 0.7/0.55 1/0.72',eq=saturation=1.08" if realm!='ody' else '')+f"[c{i}];[c{i}][k{i}]alphamerge,format=rgba,scale={N}:{N}:flags=area[z{i}]")
    # the heroes' bronze statues share the sheet, after the stops
    for j,h in enumerate(TOK):
        ins+=['-i',R+f'/art/map3d/tok/tok_{h}.png'];fc.append(f"[{2*len(L)+j}]format=rgba,scale=-1:{N-8}:flags=area,pad={N}:{N}:(ow-iw)/2:4:color=black@0[z{len(L)+j}]")
    ins+=['-i',R+'/art/map3d/tok/arrow.png'];fc.append(f"[{2*len(L)+len(TOK)}]format=rgba,scale={N-8}:-1:flags=area,pad={N}:{N}:(ow-iw)/2:(oh-ih)/2:color=black@0[z{len(L)+len(TOK)}]")
    if HAS:
        q=2*len(L)+len(TOK)+1;h=N//2;ins+=['-i',CH+'.png','-i',CH+'_o.png'];tone="unsharp=9:9:1.3,curves=all='0/0 0.18/0.09 0.38/0.42 0.6/0.86 0.8/1 1/1',eq=saturation=.86,colorbalance=rh=.02:gh=.03:bh=-.10:rm=-.04:gm=.02" if lit=='l' else "curves=all='0/0 0.5/0.34 1/0.66'"
        fc.append(';'.join(f"[{q+u}]format=rgba,scale={w}:-1:flags=area,{tone},pad={h}:{h}:(ow-iw)/2:{int(h*.88)}-ih:color=black@0[ch{u}]" for u,w in((0,h-18),(1,int((h-18)*.832))))+f";[ch0][ch1]hstack,pad={N}:{N}:0:0:color=black@0[z{len(L)+len(TOK)+1}]")
    k=len(L)+len(TOK)+1+HAS;fc.append(''.join(f'[z{i}]' for i in range(k))+f"xstack=inputs={k}:layout="+'|'.join(f'{i%C*N}_{i//C*N}' for i in range(k))+":fill=black@0,format=rgba[o]")
    subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[o]','-frames:v','1','-c:v','libwebp','-quality','88',O+out+'.webp'],check=True)
# their depth, for the relief: near is light. Same layout as the stops, half size, alive above, beaten below; spread past the outline so the edge does not tear, and levelled so the ground under every foe is the same grey
def depth(f):
    gnd=realm=='ody' and ('shades' in f or f.endswith('_d'));M=N//2;g=lambda x,v:subprocess.run(['ffmpeg','-v','error','-i',x,'-vf',v+f'scale={M}:{M}:flags=area,format=gray','-f','rawvideo','-'],capture_output=True,check=True).stdout
    d,a,m=g(f+'z.png','format=gray,'),g(f+'.png','format=rgba,alphaextract,'),g(f+'m.png','format=gray,');I=range(M*M)
    ok=[a[o]>200 and all(0<=o+k<M*M and a[o+k]>200 for k in(1,-1,2,-2,M,-M,2*M,-2*M)) for o in I]
    gr=sorted(d[y*M+x] for y in range(int(M*.72),int(M*.82)) for x in range(int(M*.2),int(M*.8)) if ok[y*M+x] and (m[y*M+x]<60 or gnd)) or [189];gm=gr[len(gr)//(6 if gnd else 2)]
    lv=[([140+(d[o]-gm)*.75 if ok[o] else 0. for o in I],[1. if ok[o] else 0. for o in I],M)]
    while lv[-1][2]>1:
        v,w,k=lv[-1];h=(k+1)//2;V=[0.]*(h*h);W=[0.]*(h*h)
        for y in range(k):
            for x in range(k):q=y//2*h+x//2;W[q]+=w[y*k+x];V[q]+=v[y*k+x]*w[y*k+x]
        lv.append(([V[q]/W[q] if W[q] else 0. for q in range(h*h)],[min(1.,z) for z in W],h))
    for n in range(len(lv)-2,-1,-1):
        v,w,k=lv[n];V,_,h=lv[n+1]
        for o in range(k*k):
            if w[o]<1:v[o]=v[o]*w[o]+(1-w[o])*V[o//k//2*h+o%k//2]
    v=lv[0][0]
    for _ in range(2):v=[(v[o]*2+v[max(0,o-1)]+v[min(M*M-1,o+1)]+v[max(0,o-M)]+v[min(M*M-1,o+M)]+v[max(0,o-M-1)]*.5+v[min(M*M-1,o+M+1)]*.5)/7 for o in I]
    return bytes(max(0,min(255,round(z))) for z in v)
if any(solid):
    from concurrent.futures import ProcessPoolExecutor
    M=N//2;todo=[(i,q) for i in range(len(L)) if solid[i] for q in(0,1)];sheet=bytearray([140])*(M*C*M*RW*2)
    import multiprocessing as mp
    with ProcessPoolExecutor(6,mp_context=mp.get_context('fork')) as ex:
        for (i,q),z in zip(todo,ex.map(depth,[FOE+L[i][0]+'_'+'ld'[q] for i,q in todo])):
            for y in range(M):o=((i//C+q*RW)*M+y)*M*C+i%C*M;sheet[o:o+M]=z[y*M:y*M+M]
    subprocess.run(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','gray','-s',f'{M*C}x{M*RW*2}','-i','-','-c:v','libwebp','-quality','96',O+'pz.webp'],input=bytes(sheet),check=True)
j=json.load(open(O+'sprites.json'));e=2/(N*C)
for i,(n,_,_) in enumerate(L):
    x,y=i%C/C,i//C/RW
    for t in('pl','pd'):j[f'{t}_{n}']={'t':t,'b':[round(x+e,5),round(y+e,5),round(x+1/C-e,5),round(y+1/RW-e,5)],'r':1,**({'z':1} if solid[i] else {})}
for i,h in enumerate(TOK+['arrow'],len(L)):x,y=i%C/C,i//C/RW;j['tok_'+h]={'t':'pl','b':[round(x+e,5),round(y+1/(N*RW),5),round(x+1/C-e,5),round(y+1/RW-1/(N*RW),5)],'r':1}
if HAS:
    i=len(L)+len(TOK)+1;x,y=i%C/C,i//C/RW
    for u,n in enumerate(('chest','chest_o')):
        for t in('pl','pd'):j[f'{t}_{n}']={'t':t,'b':[round(x+u/2/C+e,5),round(y+e,5),round(x+(u+1)/2/C-e,5),round(y+.5/RW-e,5)],'r':1}
json.dump(j,open(O+'sprites.json','w'),separators=(',',':'));print(len(L),'places')
