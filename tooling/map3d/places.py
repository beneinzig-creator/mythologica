"""Builds the sheets of map stops: pl.webp (alight) and pd.webp (light gone out), same layout, plus their boxes in sprites.json. Run after cut.py. Needs ffmpeg."""
import subprocess,json,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..');S=R+'/art/map3d/ody/';O=R+'/art/game/map3d/ody/'
L=[('poly','a',0),('circe','a',1),('cattle','a',3),('lotus','a',4),('shades','a',5),('sirens','d',0),('scylla','d',1),('hector','d',2),('phaeacians','d',3),('suitors','e',4),('start','d',4),('greataltar','d',5),('charybdis','b',1),('cicones','b',2),('camp','c',0),('craft','c',1),('altar','c',2),('market','c',4)]
TOK=['ody','odin','wukong','thoth'];N=384;C=6;RW=4
# the painted ground at each foot thins out softly, so the piece runs into the land instead of sitting on it
FOOT="split[q][q2];[q2]gblur=sigma=17[q3];[q][q3]blend=all_expr='A*(1-clip((Y/H-.66)/.14,0,1))+clip((Y/H-.66)/.14,0,1)*A*clip((B-96)/130,0,1)'"
for lit,out in(('l','pl'),('d','pd')):
    ins=[];fc=[]
    for i,(n,sh,c) in enumerate(L):
        ins+=['-i',S+f'p{lit}{sh}.png','-i',S+f'pl{sh}.png'];cw=528 if n=='camp' else 512;cr=f'crop={cw}:512:{c%3*512}:{c//3*512}'
        a=f"[{2*i}]{cr},format=rgba,alphaextract,lutyuv=y='clip((val-36)*1.6,0,255)'"
        # one dark sheet came back with haze round the pieces: hold it to the outline of the lit one
        a+=f"[a{i}];[{2*i+1}]{cr},format=rgba,alphaextract,lutyuv=y='clip((val-60)*2,0,255)',gblur=sigma=2[m{i}];[a{i}][m{i}]blend=all_mode=darken," if (lit,sh)==('d','b') else ','
        fc.append(a+FOOT.replace('[q]',f'[q{i}]').replace('[q2]',f'[r{i}]').replace('[q3]',f'[s{i}]')+f"[k{i}];[{2*i}]{cr},format=rgb24[c{i}];[c{i}][k{i}]alphamerge,format=rgba,scale={N}:{N}:flags=area[z{i}]")
    # the heroes' bronze statues share the sheet, after the stops
    for j,h in enumerate(TOK):
        ins+=['-i',R+f'/art/map3d/tok/tok_{h}.png'];fc.append(f"[{2*len(L)+j}]format=rgba,scale=-1:{N-8}:flags=area,pad={N}:{N}:(ow-iw)/2:4:color=black@0[z{len(L)+j}]")
    ins+=['-i',R+'/art/map3d/tok/arrow.png'];fc.append(f"[{2*len(L)+len(TOK)}]format=rgba,scale={N-8}:-1:flags=area,pad={N}:{N}:(ow-iw)/2:(oh-ih)/2:color=black@0[z{len(L)+len(TOK)}]")
    k=len(L)+len(TOK)+1;fc.append(''.join(f'[z{i}]' for i in range(k))+f"xstack=inputs={k}:layout="+'|'.join(f'{i%C*N}_{i//C*N}' for i in range(k))+":fill=black@0,format=rgba[o]")
    subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[o]','-frames:v','1','-c:v','libwebp','-quality','88',O+out+'.webp'],check=True)
j=json.load(open(O+'sprites.json'));e=2/(N*C)
for i,(n,_,_) in enumerate(L):
    x,y=i%C/C,i//C/RW
    for t in('pl','pd'):j[f'{t}_{n}']={'t':t,'b':[round(x+e,5),round(y+e,5),round(x+1/C-e,5),round(y+1/RW-e,5)],'r':1}
for i,h in enumerate(TOK+['arrow'],len(L)):x,y=i%C/C,i//C/RW;j['tok_'+h]={'t':'pl','b':[round(x+e,5),round(y+1/(N*RW),5),round(x+1/C-e,5),round(y+1/RW-1/(N*RW),5)],'r':1}
json.dump(j,open(O+'sprites.json','w'),separators=(',',':'));print(len(L),'places')
