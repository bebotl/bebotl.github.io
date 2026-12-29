# Dal foglio generato in Subframe (3x3) a figure/fiori.webp: 4 colonne x 3 righe, caselle da 240.
# 0-2 fiori freschi, 3-5 gli stessi appassiti, 6 foglia fresca, 7 foglia secca (attaccate a sinistra, a meta' altezza), 8-10 petali caduti. Uso: python3 -I fiori.py FOGLIO.png CARTELLA_USCITA
import sys,os
import numpy as np
from PIL import Image
s=Image.open(sys.argv[1]).convert('RGBA');t=s.width/3;L=240
def stretta(q):return q.crop(q.getchannel('A').point(lambda v:255 if v>24 else 0).getbbox())
P=[stretta(s.crop((round(i%3*t),round(i//3*t),round((i%3+1)*t),round((i//3+1)*t)))) for i in range(9)]
o=Image.new('RGBA',(L*4,L*3))
def metti(q,i,x,y):o.paste(q,(i%4*L+x,i//4*L+y))
for i in range(6):q=P[i];k=min(1,238/max(q.size));q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);metti(q,i,(L-q.width)//2,(L-q.height)//2)
for i,g in((6,-38.5),(7,33)):
    q=stretta(P[i].rotate(g,Image.BICUBIC,expand=True));k=236/q.width;q=q.resize((236,round(q.height*k)),Image.LANCZOS);a=np.array(q.getchannel('A'))[:,2:10];y=int(np.average(np.arange(a.shape[0]),weights=a.sum(1)+1e-6));q2=Image.new('RGBA',(236,L));q2.paste(q,(0,L//2-y));metti(q2,i,2,0)
def tinge(q,h):
    A=q.getchannel('A');v=np.array(q.convert('RGB').convert('HSV'));v[...,0]=h;r=Image.fromarray(v,'HSV').convert('RGBA');r.putalpha(A);return r
p=P[8].resize((round(P[8].width*.6),round(P[8].height*.6)),Image.LANCZOS)
for i,q in((8,p),(9,tinge(p,20)),(10,tinge(p,182))):metti(q,i,(L-q.width)//2,(L-q.height)//2)
o.save(f'{sys.argv[2]}/fiori.webp',quality=86,method=6);print(o.size,os.path.getsize(f'{sys.argv[2]}/fiori.webp')//1024,'KB')
