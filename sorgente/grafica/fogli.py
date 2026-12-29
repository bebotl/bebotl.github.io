# Dai fogli generati in Subframe (3x3 figure ciascuno) alle immagini dell'app. Uso: python3 -I fogli.py CARTELLA_FOGLI CARTELLA_GIARDINO CARTELLA_USCITA
import sys,os
from PIL import Image,ImageDraw
F,G,O=sys.argv[1:4];L=132
def pulita(im):
    a=im.getchannel('A').point(lambda v:255 if v>20 else 0).getbbox();return im.crop(a)
fuori=Image.new('RGBA',(L*9,L*6))
def metti(im,i,m=5):
    im=pulita(im);s=(L-2*m)/max(im.size);im=im.resize((max(1,round(im.width*s)),max(1,round(im.height*s))),Image.LANCZOS)
    fuori.paste(im,(i%9*L+(L-im.width)//2,i//9*L+(L-im.height)//2))
for r,n in enumerate('abcdef'):
    s=Image.open(f'{F}/{n}.png').convert('RGBA');t=s.width/3
    for i in range(9):
        if (n,i)==('f',7):continue
        metti(s.crop((round(i%3*t),round(i//3*t),round((i%3+1)*t),round((i//3+1)*t))),r*9+i)
# il righello (Misura quanto e' alto) e' disegnato qui
r=Image.new('RGBA',(600,600));d=ImageDraw.Draw(r);d.rounded_rectangle((210,20,390,580),26,fill='#FFC94A',outline='#16233F',width=16)
for i in range(9):d.line((226,75+i*56,300 if i%2==0 else 265,75+i*56),fill='#16233F',width=12)
metti(r.rotate(-35,Image.BICUBIC,expand=True),52)
fuori.save(f'{O}/menu.webp',quality=86,method=6)
def salva(n,im,h):
    im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS);im.save(f'{O}/{n}.webp',quality=84,method=6);print(n,im.size,os.path.getsize(f'{O}/{n}.webp')//1024,'KB')
A=lambda n:Image.open(f'{G}/{n}.png').convert('RGBA')
salva('casa',pulita(A('casa')),742);salva('albero',pulita(A('albero')),800)
salva('colline',A('colline').crop((0,195,1493,640)),380);salva('prato',A('prato').crop((0,326,1493,640)),314)
s=A('staccionata');salva('staccionata',s.crop((37,163,37+587,685)),300)
p=A('pezzi');t=1024/3;u=Image.new('RGBA',(220*8,220))
for j,i in enumerate([0,1,2,3,4,5,6,7]):
    q=pulita(p.crop((round(i%3*t),round(i//3*t),round((i%3+1)*t),round((i//3+1)*t))));k=212/max(q.size);q=q.resize((round(q.width*k),round(q.height*k)),Image.LANCZOS);u.paste(q,(j*220+(220-q.width)//2,(220-q.height)//2))
u.save(f'{O}/pezzi.webp',quality=86,method=6);print('menu',os.path.getsize(f'{O}/menu.webp')//1024,'pezzi',os.path.getsize(f'{O}/pezzi.webp')//1024)
