# Dai fogli generati in Subframe a figure/premi.webp (premi, guardaroba e tesori: 9 per riga, 7 righe) e figure/regali.webp (albero di Natale, pacchetti, premi che si vedono nelle stanze e fuori).
# Stampa la mappa REG da copiare nell'app. Uso: python3 -I regali.py CARTELLA_FOGLI CARTELLA_USCITA
import sys,json,os
import numpy as np
from scipy import ndimage
from PIL import Image
F,O=sys.argv[1:3]
def celle(f,nc,nr):
    s=Image.open(f'{F}/{f}.png').convert('RGBA');a=np.array(s);L,k=ndimage.label(a[...,3]>24,np.ones((3,3)));Q={}
    C=ndimage.center_of_mass(np.ones(L.shape),L,range(1,k+1));A=ndimage.sum(np.ones(L.shape),L,range(1,k+1))
    for i,(y,x) in enumerate(C):
        if A[i]>12:Q.setdefault(int(y*nr//s.height)*nc+int(x*nc//s.width),[]).append(i+1)
    assert len(Q)==nc*nr,(f,len(Q));o=[]
    for i in range(nc*nr):
        q=a.copy();q[~ndimage.binary_dilation(np.isin(L,Q[i]),iterations=2)]=0;q=Image.fromarray(q);o.append(q.crop(q.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox()))
    return o
def tinge(im,f):
    # f(h,s,v) -> h,s,v ; h,s,v da 0 a 255
    A=im.getchannel('A');h=np.array(im.convert('RGB').convert('HSV')).astype(int);H,S,V=f(h[...,0].copy(),h[...,1].copy(),h[...,2].copy())
    q=Image.fromarray(np.stack([H%256,np.clip(S,0,255),np.clip(V,0,255)],-1).astype('uint8'),'HSV').convert('RGBA');q.putalpha(A);return q
P=[i for n in['p1','p2','p3','p4','t1','t2','t3'] for i in celle(n,3,3)]
# i colori sono quelli che BeBotl ha davvero addosso
def visiera(h,s,v):m=(h>18)&(h<50)&(s>70);h[m]=148;v[m]=v[m]*.8;return h,s,v
def blu(h,s,v):m=((h<16)|(h>240))&(s>70);h[m]=149;return h,s,v
def notte(h,s,v):m=(h>110)&(h<180);h[m]=163;s[m]=s[m]*1.35+45;v[m]=v[m]*.84;return h,s,v
def scambia(h,s,v):m=(s>60)&(v>40);h[m]=(85-h[m])%256;r=m&((h<22)|(h>232));g=m&(h>60)&(h<110);h[r]=254;s[r]=s[r]*1.15+25;v[r]=v[r]*1.5+12;s[g]=s[g]*.8;v[g]=v[g]*.72;return h,s,v
P[0]=tinge(P[0],visiera);P[6]=tinge(P[6],blu);P[8]=tinge(P[8],notte);P[9]=tinge(P[9],scambia)
def rosso(h,s,v):m=(h>110)&(h<185);h[m]=254;s[m]=s[m]*1.15+15;return h,s,v
P[19]=tinge(P[19],rosso)
L=176;f=Image.new('RGBA',(L*9,L*7))
for i,im in enumerate(P):
    s=min((L-12)/max(im.size),1.25);im=im.resize((round(im.width*s),round(im.height*s)),Image.LANCZOS);f.paste(im,(i%9*L+(L-im.width)//2,i//9*L+(L-im.height)//2))
f.save(f'{O}/premi.webp',quality=82,method=6);print('premi',f.size,os.path.getsize(f'{O}/premi.webp')//1024,'KB')
R=dict(zip(['castello','nano','uccellini','acquario'],celle('sa',2,2)));R|=dict(zip(['viola','doro','rosso','blu'],celle('pacchi',2,2)));R['albero'],=celle('albero',1,1);R['libreria'],=celle('lib',1,1);R['poster'],R['tappeto']=celle('sb',1,2)
R['tappeto']=tinge(R['tappeto'],rosso)
K={'albero':.75,'libreria':.62,'viola':.75,'doro':.75,'rosso':.4,'blu':.4,'castello':.6,'nano':.6,'uccellini':.75,'acquario':.8,'poster':.75}
R={n:(im if n not in K else im.resize((round(im.width*K[n]),round(im.height*K[n])),Image.LANCZOS)) for n,im in R.items()}
W=1100;x=y=r=0;M={}
for n,im in sorted(R.items(),key=lambda t:-t[1].height):
    if x+im.width>W:x=0;y+=r+4;r=0
    M[n]=[x,y,im.width,im.height];x+=im.width+4;r=max(r,im.height)
f=Image.new('RGBA',(W,y+r))
for n,im in R.items():f.paste(im,tuple(M[n][:2]))
f.save(f'{O}/regali.webp',quality=85,method=6);print('regali',f.size,os.path.getsize(f'{O}/regali.webp')//1024,'KB');print('REG='+json.dumps(M,separators=(',',':')).replace('"',''))
