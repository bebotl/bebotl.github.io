# Dai fogli generati in Subframe ai fogli unici figure/mobili.webp e figure/marepezzi.webp, piu' promontorio e sabbia.
# Stampa le mappe MOB e MARE_ da copiare in stanze.js. Uso: python3 -I mobili.py CARTELLA_FOGLI CARTELLA_USCITA
import sys,json,colorsys,os
import numpy as np
from scipy import ndimage
from PIL import Image
F,O=sys.argv[1:3]
def celle(f,nc,nr,nomi,K=.8):
    # ogni pezzo staccato va nella casella dove sta il suo centro: cosi' niente viene tagliato
    s=Image.open(f'{F}/{f}.png').convert('RGBA');a=np.array(s);L,k=ndimage.label(a[...,3]>24,np.ones((3,3)));o={}
    C=ndimage.center_of_mass(np.ones(L.shape),L,range(1,k+1));A=ndimage.sum(np.ones(L.shape),L,range(1,k+1));Q={}
    for i,(cy,cx) in enumerate(C):
        if A[i]>40:Q.setdefault(int(cy*nr//s.height)*nc+int(cx*nc//s.width),[]).append(i+1)
    for i,n in enumerate(nomi):
        q=a.copy();q[~ndimage.binary_dilation(np.isin(L,Q[i]),iterations=2)]=0;q=Image.fromarray(q);q=q.crop(q.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox())
        o[n]=q.resize((round(q.width*K),round(q.height*K)),Image.LANCZOS) if n!='finestra' else q
    return o
P={}
P|=celle('soggiorno-a',2,2,['divano','stelo','calorifero','quadro'])
P|=celle('finestra-tende',2,2,['finestra','tendaR','lampada','pianta'])
P|=celle('frigo',2,1,['frigo','frigoAp'])
P|=celle('cucina-mobili',2,2,['base','forno','pensile','pentola'])
P|=celle('bagno-mobili',2,2,['vasca','doccia','lavabo','lavatrice'])
P|=celle('cameretta-mobili',2,2,['lettoNo','lettoSi','scrivania','zaino'])
P|=celle('laboratorio-a',2,2,['attrezzi','mensolaA','mensolaB','banco'])
P|=celle('laboratorio-b',2,2,['bombole','estintore','quadroEl','manometro'])
P|=celle('piccoli',3,3,['coperchio','rubinetto','bicchiere','specchio','lampadina','libri','zainoAp','scalda','conchiglia'])
# vetri della finestra: il magenta diventa trasparente
f=P['finestra'];px=f.load();b=[9999,9999,0,0]
for y in range(f.height):
    for x in range(f.width):
        r,g,bl,a=px[x,y];m=min(r,bl)-g
        if m>60 and a>0:
            if m>200:b=[min(b[0],x),min(b[1],y),max(b[2],x),max(b[3],y)]
            k=min(1,m/200);px[x,y]=(int(90*(1-k)+60*k),int(55*(1-k)+35*k),int(30*(1-k)+20*k),int(a*(1-k)))
vetro=b
def tinge(im,dh,ds=1,dv=1):
    im=im.copy();p=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=p[x,y]
            if a:
                h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255);p[x,y]=tuple(int(255*min(1,c)) for c in colorsys.hsv_to_rgb((h+dh)%1,min(1,s*ds),min(1,v*dv)))+(a,)
    return im
P['tendaA']=tinge(P['tendaR'],.095,1,1.2);P['tendaV']=tinge(P['tendaR'],.72,.62,1.05)
P['finestra']=f.resize((round(f.width*.8),round(f.height*.8)),Image.LANCZOS);vetro=[round(v*.8) for v in vetro]
def foglio(P,nome,W=1500):
    H=[];x=y=r=0;M={}
    for n,im in sorted(P.items(),key=lambda t:-t[1].height):
        if x+im.width>W:x=0;y+=r+4;r=0
        M[n]=[x,y,im.width,im.height];x+=im.width+4;r=max(r,im.height)
    A=Image.new('RGBA',(W,y+r))
    for n,im in P.items():A.paste(im,tuple(M[n][:2]))
    A.save(f'{O}/{nome}.webp',quality=85,method=6);print(nome,A.size,os.path.getsize(f'{O}/{nome}.webp')//1024,'KB');return M
M=foglio(P,'mobili');print('VETRO',vetro);print('MOB='+json.dumps(M,separators=(',',':')).replace('"',''))
print('MARE='+json.dumps(foglio(celle('mare-pezzi',2,2,['ombrellone','sdraio','barca','gabbiano'],1),'marepezzi',900),separators=(',',':')).replace('"',''))
q=Image.open(f'{F}/mare-promontorio.png').convert('RGBA');q=q.crop(q.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox());q=q.crop((22,0,q.width,q.height));q.resize((round(q.width*.75),round(q.height*.75)),Image.LANCZOS).save(f'{O}/promontorio.webp',quality=84,method=6);print('promontorio',q.size)
q=Image.open(f'{F}/mare-sabbia.png').convert('RGBA');b=q.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox();q=q.crop((4,b[1],q.width-4,b[3]-6));q.save(f'{O}/sabbia.webp',quality=82,method=6);print('sabbia',q.size)
