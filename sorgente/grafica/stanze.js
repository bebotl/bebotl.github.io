/* ---------- Mare e stanze disegnati (BEDO 29/12/2026: "procedi con mare e casa"): figure/mobili.webp, marepezzi, promontorio, sabbia.
   Posizioni e punti da toccare sono quelli di prima. Finche' le figure non sono arrivate si vedono le stanze vecchie. ---------- */
const MOB={frigo:[0,0,223,472],frigoAp:[227,0,223,472],finestra:[454,0,246,350],tendaR:[704,0,149,336],tendaA:[857,0,149,336],tendaV:[1010,0,149,336],doccia:[1163,0,242,317],stelo:[0,476,125,310],bombole:[129,476,199,306],estintore:[332,476,153,300],base:[489,476,209,299],forno:[702,476,222,299],lavatrice:[928,476,213,299],pensile:[1145,476,205,286],lavabo:[0,790,223,275],zaino:[227,790,208,267],vasca:[439,790,320,264],pianta:[763,790,202,252],calorifero:[969,790,283,224],scrivania:[0,1069,297,222],divano:[301,1069,357,214],quadroEl:[662,1069,172,214],manometro:[838,1069,173,212],banco:[1015,1069,322,209],lettoNo:[0,1295,315,206],lettoSi:[319,1295,314,206],attrezzi:[637,1295,304,203],zainoAp:[945,1295,166,190],rubinetto:[1115,1295,142,189],specchio:[1261,1295,130,189],lampadina:[0,1505,141,189],scalda:[145,1505,118,189],bicchiere:[267,1505,112,188],quadro:[383,1505,242,178],libri:[629,1505,159,176],pentola:[792,1505,237,165],conchiglia:[1033,1505,167,159],lampada:[1204,1505,202,157],mensolaA:[0,1698,319,140],mensolaB:[323,1698,320,118],coperchio:[647,1698,191,95]},MAREP={barca:[0,0,372,398],ombrellone:[376,0,378,389],sdraio:[0,402,352,337],gabbiano:[356,402,380,281]},VETRO=[48,66,197,294];
TINTE_P.sera="rgba(26,20,54,.34)";
const mobOk=()=>!!PAE.mobili,mareOk=()=>["marepezzi","promontorio","sabbia","pezzi"].every(n=>PAE[n]);
/* disegna la figura n nel rettangolo x,y,w,h (se manca h, in proporzione) */
function mob(n,x,y,w,h,t){const m=MOB[n];c.drawImage(tinta("mobili",t),m[0],m[1],m[2],m[3],x,y,w,h??w*m[3]/m[2])}
/* figura appoggiata: centro cx, base yb, la piu' grande che sta in w per h */
function posa(n,cx,yb,w,h,t){const m=MOB[n],s=Math.min(w/m[2],h/m[3]),a=m[2]*s,b=m[3]*s;mob(n,cx-a/2,yb-b,a,b,t);return[cx-a/2,yb-b,a,b]}
/* figura allungata in altezza senza rovinare il bordo in alto (tende) */
function tendaLunga(n,x,y,w,h,t,su){const m=MOB[n],g=tinta("mobili",t),a=su*w/m[2],q=Math.min(a,h*.4);c.drawImage(g,m[0],m[1],m[2],su,x,y,w,q);c.drawImage(g,m[0],m[1]+su,m[2],m[3]-su,x,y+q-.5,w,h-q+.5)}
const ombraT=(x,w,a)=>ell(x,G+1,w,Math.max(3,(H-G)*.05),"rgba(30,20,40,"+(a||.22)+")");
/* finestra: il cielo, il sole o la luna e la pioggia si vedono nei vetri; x,y,w,h sono i vetri */
function finestraBella(x,y,w,h,m,c1,c2,tenda,t){const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillRect(x,y,w,h);
  c.save();c.beginPath();c.rect(x,y,w,h);c.clip();const r=Math.min(w*.5,h*.4);if(m==="notte")pezzo(6,x+w*.7,y+h*.27,r,0)||ell(x+w*.7,y+h*.3,r/3,r/3,"#FFF6C9");else if(MONDO.meteo==="sereno")pezzo(2,x+w*.7,y+h*.27,r*1.2,0)||ell(x+w*.7,y+h*.3,r/3,r/3,"#FFE066");
  if(m!=="notte")pezzo(0,x+((B.t*.05)%(w*1.6))-w*.3,y+h*.62,w*.6,MONDO.meteo==="sereno"?0:"grigio");particelle(x,y,w,h);c.fillStyle="rgba(255,255,255,.13)";c.beginPath();c.moveTo(x+w*.1,y);c.lineTo(x+w*.3,y);c.lineTo(x+w*.05,y+h);c.lineTo(x-w*.15,y+h);c.fill();c.restore();
  const F=MOB.finestra,sx=w/(VETRO[2]-VETRO[0]),sy=h/(VETRO[3]-VETRO[1]),fx=x-VETRO[0]*sx,fy=y-VETRO[1]*sy,fw=F[2]*sx,fh=F[3]*sy;mob("finestra",fx,fy,fw,fh,t);
  if(tenda){const tw=fw*.3,ty=fy-h*.05,th=fh*1.1;linea(fx-tw*.75,ty+3,fx+fw+tw*.75,ty+3,4,"#5A3A22");ell(fx-tw*.75,ty+3,4.5,4.5,"#5A3A22");ell(fx+fw+tw*.75,ty+3,4.5,4.5,"#5A3A22");tendaLunga(tenda,fx-tw*.6,ty-2,tw,th,t,24);tendaLunga(tenda,fx+fw-tw*.4,ty-2,tw,th,t,24)}
  return[fx,fy,fw,fh]}
/* calorifero: valvola a sinistra, poi quanti elementi ci stanno */
function caloriferoBello(x,yb,w,h,st,scala){const t=momento()==="notte"?"sera":0,u=Math.min(H/92,W/105),top=yb-h,g=tinta("mobili",t);
  if(scala)mob("scalda",x,top,w,h,t);
  else{const m=MOB.calorifero,s=h/m[3],a=62,p=33,d=62,n=Math.max(1,Math.round((w/s-a-d)/p));let q=x+(w-(a+d+n*p)*s)/2;const pez=(o,l)=>{c.drawImage(g,m[0]+o,m[1],l,m[3],q,top,l*s+.6,h);q+=l*s};x=q;pez(0,a);for(let i=0;i<n;i++)pez(a,p);pez(m[2]-d,d);w=q-x}
  if(freddoFuori()){c.strokeStyle="rgba(255,138,80,.4)";c.lineWidth=Math.max(1.4,.9*u);for(let j=0;j<3;j++){const ox=x+w*(.25+j*.25),q=(B.t*.018+j*.33)%1;c.globalAlpha=1-q;c.beginPath();for(let s=0;s<=8;s++){const yy=top-2*u-q*10*u-s*1.6*u,xx=ox+Math.sin(s*.9+B.t*.07+j)*1.4*u;s?c.lineTo(xx,yy):c.moveTo(xx,yy)}c.stroke()}c.globalAlpha=1}
  if(MONDO.panno===st){c.beginPath();c.moveTo(x+w*.22,top-1.5*u);c.lineTo(x+w*.68,top-1.5*u);c.lineTo(x+w*.72,top+h*.62);c.quadraticCurveTo(x+w*.46,top+h*.7,x+w*.2,top+h*.6);c.closePath();c.fillStyle="#EF5350";c.fill();c.strokeStyle="#5B1F22";c.lineWidth=1.6;c.stroke();c.fillStyle="#FFCDD2";for(let i=0;i<3;i++)c.fillRect(x+w*.23,top+h*(.12+i*.16),w*.45,.9*u)}
  zona(x-4*u,top-4*u,x+w+2*u,yb+2*u,(zx,zy)=>toccaCalorifero(st,zx,zy))}
function rubinettoBello(x,y,dx,st){const u=Math.min(H/92,W/105),w=Math.max(dx*1.9,8*u),h=w*1.33;mob("rubinetto",x-w*.1,y-1.5*u-h*.3,w,h,momento()==="notte"?"sera":0);
  if(MONDO.goccia===st){const q=(B.t*.05)%1;ell(x,y+q*7*u,.8*u,1.1*u,"rgba(60,150,240,.95)");if(q>.85)ell(x,y+7*u,1.8*u*(q-.6),.4*u,"rgba(100,181,246,.6)")}
  zona(x-5*u,y-7*u,x+w,y+7*u,(zx,zy)=>toccaRubinetto(st,zx,zy))}
/* muro a tinta calda con le righe, e zoccolino */
function muro(a,b,riga,notte){const p=P3();c.fillStyle=lg(0,0,0,p.GW,[[0,a],[1,b]]);c.fillRect(0,0,W,p.GW);if(riga){c.fillStyle=riga;const s=Math.max(26,W*.085);for(let x=0;x<W;x+=s)c.fillRect(x,0,s*.45,p.GW)}}
function zoccolo(col,h){const p=P3();c.fillStyle=col;c.fillRect(0,p.GW-h,W,h);c.fillStyle="rgba(50,30,40,.55)";c.fillRect(0,p.GW-h-1,W,1.6);c.fillRect(0,p.GW-1,W,1.6)}
function mattonelle(t0,t1,x0,x1,ts,a,b,riga){c.fillStyle=lg(0,t0,0,t1,[[0,a],[1,b]]);c.fillRect(x0,t0,x1-x0,t1-t0);c.strokeStyle=riga;c.lineWidth=1.4;c.beginPath();for(let x=x0;x<=x1;x+=ts){c.moveTo(x,t0);c.lineTo(x,t1)}for(let y=t0;y<=t1;y+=ts){c.moveTo(x0,y);c.lineTo(x1,y)}c.stroke();c.fillStyle="rgba(255,255,255,.4)";for(let x=x0+ts*.15;x<x1-ts*.3;x+=ts)for(let y=t0+ts*.16;y<t1-ts*.1;y+=ts)c.fillRect(x,y,ts*.28,Math.max(1.4,ts*.07))}
function tappetoBello(cx,cy,a,b,col,bordo){for(const[q,k2]of[[1,"rgba(40,25,45,.75)"],[.97,col],[.8,bordo],[.72,col]]){c.beginPath();c.moveTo(cx-a*q*.86,cy-b*q);c.lineTo(cx+a*q*.86,cy-b*q);c.lineTo(cx+a*q,cy+b*q);c.lineTo(cx-a*q,cy+b*q);c.closePath();c.fillStyle=k2;c.fill()}}
const suMuro=()=>H>520?H*.045:0;/* sui telefoni la striscia in alto copre un pezzo di muro: quadri e finestre scendono un po' */
function soggiornoNuovo(m,c1,c2){const u=Math.min(H/92,W/105),notte=m==="notte",t=notte?"sera":0,p=P3(),N=(a,b)=>notte?b:a,su=suMuro();
  muro(N("#FFE3AE","#7A6A72"),N("#FFEFCF","#8F7C7C"),N("rgba(236,160,72,.16)","rgba(20,10,40,.10)"));zoccolo(N("#FFFFFF","#A79BA0"),2.6*u);pavimentoLegno3D(N("#C98A58","#6E4C44"),N("#B9784A","#62433D"));
  const fh=H*.24,fw=Math.min(W*.2,fh*.75,150),fx=W*.7,fy=H*.13+su;const F=finestraBella(fx,fy,fw,fh,m,c1,c2,"tendaR",t);
  calorifero(fx-fw*.2,p.GW-H*.005,fw*1.4,H*.13,"soggiorno");
  {const qw=Math.min(W*.27,150),qx=W*.06,qy=H*.12+su;c.fillStyle="rgba(40,25,45,.2)";c.fillRect(qx+3,qy+5,qw,qw*.735);mob("quadro",qx,qy,qw,qw*.735,t)}
  disegnaPorta(portaDi("casa"),apertaPorta("casa"),notte,true);
  tappetoBello(W*.34,(p.GW+(G-p.GW)*.4+G+(H-G)*.55)/2,W*.25,(G+(H-G)*.55-p.GW-(G-p.GW)*.4)/2,N("#D9564E","#7A3340"),N("#FFD98A","#A08058"));
  {const dw=Math.min(W*.36,210,H*.42),dx=W*.015;ombraT(dx+dw/2,dw*.5);mob("divano",dx,G+1.5*u-dw*.6,dw,dw*.6,t)}
  {const lh=H*.38,lx=W*.92;ombraT(lx,5*u);posa("stelo",lx,G+1*u,lh*.42,lh,t);if(notte){const ly=G-lh*.82,g=c.createRadialGradient(lx,ly,4,lx,ly,H*.5);g.addColorStop(0,"rgba(255,224,130,.55)");g.addColorStop(1,"rgba(255,224,130,0)");c.fillStyle=g;c.fillRect(0,0,W,H)}}
  if(W>H)posa("pianta",W*.62,G+1*u,W*.08,H*.26,t);
  luceStanza(notte,F[0],F[2])}
function cucinaNuova(m,c1,c2){const u=Math.min(H/92,W/105),notte=m==="notte",t=notte?"sera":0,p=P3(),N=(a,b)=>notte?b:a,su=suMuro();
  muro(N("#FFF0C9","#857A72"),N("#FFF7E2","#9A8E84"),null);pavimento3D(N("#F6E3BF","#8E8078"),N("#E2A66E","#765A50"));
  const yt=G-H*.22,xc1=W*.64,x0=W*.02,pt=p.by(yt),t0=H*.2+su;mattonelle(t0,pt+2,p.bx(x0),p.bx(xc1),Math.max(14,W*.05),N("#FFFFFF","#B9AFAE"),N("#E8F6F8","#A59C9E"),N("rgba(70,130,150,.28)","rgba(20,20,50,.3)"));
  const fh=H*.17,fw=Math.min(W*.13,fh*.75,110),F=finestraBella(W*.55,H*.13+su,fw,fh,m,c1,c2,"tendaA",t);
  {const p0=W*.02,p1=W*.43,y0=H*.075+su,ph=H*.19,n=Math.max(2,Math.round((p1-p0)/(ph*.72))),d=(p1-p0)/n;c.fillStyle=lg(0,y0+ph,0,y0+ph+H*.05,[[0,"rgba(40,30,50,.25)"],[1,"rgba(40,30,50,0)"]]);c.fillRect(p0,y0+ph,p1-p0,H*.05);for(let i=0;i<n;i++)mob("pensile",p0+d*i,y0,d,ph,t)}
  {let n=Math.max(3,Math.round((xc1-x0)/((G-yt)*.72)));if(n%2===0)n++;const d=(xc1-x0)/n;ombraT((x0+xc1)/2,(xc1-x0)*.52);for(let i=0;i<n;i++)mob(i===(n-1)/2?"forno":"base",x0+d*i,yt-1*u,d,G-yt+1.5*u,t)}
  prisma(x0-1*u,yt-1.8*u,xc1+1*u,yt+1.2*u,N("#C98A4E","#7C5548"),N("#E5AE6C","#94695A"),N("#A9703C","#694640"),null);
  {const a=yt-1.8*u,b=p.by(a);c.strokeStyle="#4A2C22";c.lineWidth=1.8;c.lineJoin="round";c.strokeRect(x0-1*u,a,xc1-x0+2*u,3*u);c.beginPath();c.moveTo(x0-1*u,a);c.lineTo(p.bx(x0-1*u),b);c.lineTo(p.bx(xc1+1*u),b);c.lineTo(xc1+1*u,a);c.stroke()}
  const a0=yt-1.8*u,tm=(a0+p.by(a0))/2,ry=a0-p.by(a0),sx=W*.11;ell(sx,tm,W*.062,ry*.46,"#4A4F5C");ell(sx,tm,W*.056,ry*.38,N("#DCE5EA","#8D8FA0"));ell(sx,tm+.3*u,W*.046,ry*.26,N("#A9BAC4","#6C6F82"));rubinetto(sx,p.by(yt)-6*u,W*.04,"cucina");
  const gx=W*.31,ty=tm;for(const ox of[-W*.07,W*.01]){ell(gx+ox,ty,W*.042,ry*.42,"#20242E");ell(gx+ox,ty,W*.026,ry*.24,"#4A5160")}for(let i=-2;i<=2;i++)ell(gx+W*.01+i*1.4*u,ty-.6*u-Math.abs(Math.sin(B.t*.4+i))*u,.7*u,1.3*u,"#42A5F5");
  const pw=Math.min(W*.18,H*.13),ph=pw*.695,px=gx+W*.01-pw/2,py=ty-ph+.4*u;ell(px+pw/2,ty,pw*.36,1.4*u,"rgba(0,0,0,.3)");mob("pentola",px,py,pw,ph,t);
  if(MONDO.coperchio){mob("coperchio",px+pw*.08,py-pw*.2,pw*.84,pw*.4,t);c.strokeStyle="rgba(255,255,255,.7)";c.lineWidth=1.6;const q=(B.t*.02)%1;c.globalAlpha=(1-q)*.7;c.beginPath();c.moveTo(px+pw*.9,py-q*8*u);c.quadraticCurveTo(px+pw,py-4*u-q*8*u,px+pw*.9,py-8*u-q*8*u);c.stroke();c.globalAlpha=1}
  else{c.strokeStyle=N("rgba(150,190,210,.75)","rgba(255,255,255,.7)");c.lineWidth=Math.max(1.8,u);for(let j=0;j<4;j++){const q=(B.t*.025+j*.25)%1,ox=px+pw*(.27+j*.15);c.globalAlpha=1-q;c.beginPath();c.moveTo(ox,py-q*14*u);c.bezierCurveTo(ox-3*u,py-4*u-q*14*u,ox+3*u,py-8*u-q*14*u,ox,py-12*u-q*14*u);c.stroke()}c.globalAlpha=1}
  zona(px-2*u,py-12*u,px+pw+2*u,yt,()=>{if(!MONDO.coperchio){MONDO.coperchio=true;premio(px+pw/2,py,2);detto("Coperchio sulla pentola: l'acqua bolle prima e si usa meno gas!",4.5)}else{MONDO.coperchio=false;consiglio("cucina")}});
  const fm=Math.min(W*.2,150),fa=Math.min(H*.56,Math.max(H*.3,fm/.47*1.3)),fl=Math.min(fm,fa*.5),fx=W*.665,ft=G-fa,ap=MONDO.frigo&&Date.now()<MONDO.frigo;ombraT(fx+fl/2,fl*.56);mob(ap?"frigoAp":"frigo",fx,ft,fl,fa+1*u,t);firmaBMX(fx+fl*.5,ft+fa*.94,Math.min(fl*.08,2.8*u),"#90A4AE",.32);
  zona(fx,ft,fx+fl,G,()=>{MONDO.frigo=Date.now()+1800;setTimeout(()=>detto("Il frigo si apre e si chiude in fretta: così il freddo resta dentro!",4),700)});
  calorifero(W*.875,p.GW-H*.005,Math.min(W*.115,100),H*.11,"cucina");
  luceStanza(notte,F[0],F[2]);
  if(notte){const g=c.createRadialGradient(W*.25,H*.05,4,W*.25,H*.05,H*.6);g.addColorStop(0,"rgba(255,224,130,.28)");g.addColorStop(1,"rgba(255,224,130,0)");c.fillStyle=g;c.fillRect(0,0,W,H)}}
function bagnoNuovo(m,c1,c2){const u=Math.min(H/92,W/105),notte=m==="notte",t=notte?"sera":0,p=P3(),N=(a,b)=>notte?b:a,su=suMuro();
  muro(N("#CFF1F5","#6C8290"),N("#E2F8F8","#7D929C"),null);const t0=H*.36;mattonelle(t0,p.GW,0,W,Math.max(16,W*.06),N("#FFFFFF","#9FAFB8"),N("#DDF3F6","#8A9CA6"),N("rgba(30,120,150,.26)","rgba(20,20,60,.3)"));c.fillStyle=N("#FF9FB0","#8A6478");c.fillRect(0,t0-2.4*u,W,2.4*u);c.fillStyle="rgba(50,30,60,.5)";c.fillRect(0,t0-2.4*u,W,1.5);c.fillRect(0,t0,W,1.5);
  pavimento3D(N("#EAF7F8","#75869A"),N("#A9D9E3","#5F7186"),Math.max(22,W*.08));
  const fh=H*.14,fw=Math.min(W*.13,fh*.8,100),F=finestraBella(W*.27,H*.12+su,fw,fh,m,c1,c2,null,t);
  const vw=Math.min(W*.42,H*.34),v0=W*.01,v1=v0+vw,vh=vw*.825,vt=G+1*u-vh*.72;
  {const y=H*.155+su,x0=0,x1=vw*.42;linea(x0,y,W*.24,y,4,"#5C6674");linea(x0,y-.7,W*.24,y-.7,1.6,"#C9D6DE");tendaLunga("doccia",x0-2,y-3,x1,vt+vh*.2-y,t,26)}
  ombraT(v0+vw/2,vw*.44);mob("vasca",v0,G+1.2*u-vh,vw,vh,t);
  zona(v0,H*.16+su,v1,G,()=>detto(pick(["Meglio una doccia veloce che il bagno nella vasca: si usa molta meno acqua!","Cinque minuti di doccia bastano per essere puliti!"]),4.5));
  const sx=W*.57,yt=G-H*.24;posa("specchio",p.bx(sx),G-H*.35,W*.2,H*.19,t);
  {const w=Math.min(W*.25,H*.3),h=H*.24+3*u;ombraT(sx,w*.25);mob("lavabo",sx-w/2,G+1*u-h,w,h,t)}
  rubinetto(sx,p.by(yt)-6*u,W*.03,"bagno");{const b=Math.min(W*.05,H*.05);mob("bicchiere",sx-w0(b),yt-b*1.5,b,b*1.68,t)}
  const lw=Math.min(W*.19,H*.2,130),lx=W*.71,lh=lw*1.36,lt=G-lh;ombraT(lx+lw/2,lw*.5);mob("lavatrice",lx,lt,lw,lh+1*u,t);
  c.save();c.translate(lx+lw*.488,lt+lh*.548);c.beginPath();c.arc(0,0,lw*.2,0,7);c.clip();c.globalAlpha=.85;c.rotate(B.t*.03);ell(lw*.08,0,lw*.07,lw*.05,"#FF8A65");ell(-lw*.07,lw*.05,lw*.06,lw*.045,"#81C784");ell(0,-lw*.08,lw*.06,lw*.04,"#FFF176");c.restore();firmaBMX(lx+lw*.3,lt+lh*.94,lw*.065,"#90A4AE",.32);
  zona(lx,lt,lx+lw,G,()=>detto("La lavatrice si accende solo quando è piena, e a 30 gradi lava benissimo!",4.5));
  {const h=H*.2,w=Math.min(W*.13,h*.63);calorifero(W*.985-w,t0+3*u+h,w,h,"bagno",true)}
  tappetoBello(W*.55,G+(H-G)*.42,W*.14,(H-G)*.17,N("#C58BE0","#6E5688"),N("#F1D3FF","#9A84AE"));luceStanza(notte,F[0],F[2])}
const w0=b=>W*.09+b*.1;
function camerettaNuova(m,c1,c2){const u=Math.min(H/92,W/105),notte=m==="notte",t=notte?"sera":0,p=P3(),N=(a,b)=>notte?b:a,su=suMuro();
  muro(N("#DCD2FF","#5F5880"),N("#F1E9FF","#746A92"),null);for(let i=0;i<26;i++){const x=(i*97+20)%W,y=(i*53)%(G*.7)+10,s=1+(i%3)*.35;c.fillStyle=notte?(i%2?"rgba(255,236,150,.35)":"rgba(255,255,255,.18)"):(i%2?"rgba(255,201,74,.55)":"rgba(150,115,225,.28)");c.beginPath();for(let j=0;j<10;j++){const a=j*Math.PI/5-Math.PI/2,r=(j%2?1.2:2.6)*u*s;c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.fill()}
  zoccolo(N("#FFFFFF","#9C94AC"),2.6*u);pavimentoLegno3D(N("#E0A46C","#6C5058"),N("#D2925A","#604650"));
  const fh=H*.2,fw=Math.min(W*.17,fh*.75,130),fx=W*.42,F=finestraBella(fx,H*.13+su,fw,fh,m,c1,c2,"tendaV",t);
  calorifero(fx-fw*.2,p.GW-H*.005,fw*1.4,H*.13,"cameretta");
  {const cy=G+(H-G)*.42,a=W*.17,b=(H-G)*.2;ell(W*.5,cy,a+2,b+2,"rgba(40,25,60,.6)");ell(W*.5,cy,a,b,N("#7EC4FF","#48648E"));ell(W*.5,cy,a*.78,b*.76,N("#BFE3FF","#6E88AC"));ell(W*.5,cy,a*.6,b*.56,N("#7EC4FF","#48648E"))}
  const bw=Math.min(W*.4,H*.36,300),b0=W*.01,b1=b0+bw,bh=bw*.654;ombraT(b0+bw/2,bw*.5);mob(P.letto===oggiN()?"lettoSi":"lettoNo",b0,G+1.5*u-bh,bw,bh,t);
  zona(b0,G-bh,b1,G,(zx,zy)=>{if(P.letto!==oggiN()){P.letto=oggiN();premio(zx,zy,1);P.allegria=lim(P.allegria+3);umore("felice",3);detto("Letto rifatto! La giornata parte bene.",3)}else consiglio("cameretta")});
  const d0=W*.6,d1=Math.min(W*.865,d0+190),dw=d1-d0,dh=Math.min(H*.17,dw*1.05),dt=G-dh*.93;ombraT((d0+d1)/2,dw*.5);mob("scrivania",d0,G+1*u-dh,dw,dh,t);
  {const l=Math.min(dw*.34,11*u);mob("libri",d0+dw*.08,dt-l*.95,l,l*1.1,t)}
  const lh=Math.min(dw*.6,18*u),lw=lh*.746,lx=d1-dw*.06-lw,acc=notte?P.luceCam!==false:P.luceCam===true;mob("lampadina",lx,dt-lh*.93,lw,lh,acc?0:t);
  if(acc){const g=c.createRadialGradient(lx+lw*.8,dt-lh*.6,2,lx+lw*.8,dt-lh*.6,H*.3);g.addColorStop(0,"rgba(255,224,130,.6)");g.addColorStop(1,"rgba(255,224,130,0)");c.fillStyle=g;c.fillRect(0,0,W,H)}
  zona(lx-2*u,dt-lh,lx+lw+2*u,dt+1*u,()=>{if(notte){P.luceCam=P.luceCam===false;salva();detto(P.luceCam===false?"Luce spenta: quando non serve, si spegne!":"Luce accesa per studiare!",3)}else if(P.luceCam===true){P.luceCam=false;premio(lx,dt-12*u,2);salva();detto("Luce spenta! Di giorno basta la luce del sole.",3.2)}else detto("Di giorno basta la luce del sole: la lampada resta spenta!",3.5)});
  const cpr=P.cartella===oggiN(),zw=Math.min(W*.125,80),zh=zw*(cpr?1.28:1.145),zx=Math.min(W-zw-1,zainoX()-zw*.4);ombraT(zx+zw/2,zw*.5);mob(cpr?"zaino":"zainoAp",zx,G+2*u-zh,zw,zh,t);
  zona(zx,G-zh,zx+zw,G+2*u,()=>{if(!cpr){P.cartella=oggiN();salva();P.allegria=lim(P.allegria+2);umore("felice",2);detto("Cartella pronta: quaderni, libri e astuccio!",3)}else detto("La cartella è già pronta per domani!",3)});
  luceStanza(notte,F[0],F[2])}
function laboratorioNuovo(m,c1,c2){const u=Math.min(H/92,W/105),notte=m==="notte",t=notte?"sera":0,L=labGeo(),N=(a,b)=>notte?b:a,su=suMuro(),sotto2=H*.045;
  c.fillStyle=lg(0,0,0,G,[[0,N("#E9D3AE","#5E5560")],[1,N("#F6E6C8","#74686F")]]);c.fillRect(0,0,W,G);
  /* mattoni qua e la' */
  {c.lineWidth=1.3;for(const[x,y]of[[.05,.44],[.13,.47],[.56,.2],[.62,.23],[.46,.4],[.9,.37],[.82,.4],[.3,.52]]){const a=Math.max(16,W*.055);rr(W*x,H*y,a,a*.42,3);c.fillStyle=N("rgba(222,130,88,.5)","rgba(140,84,80,.45)");c.fill();c.strokeStyle=N("rgba(120,62,40,.4)","rgba(30,18,40,.4)");c.stroke()}}
  mattonelle(G-H*.2,G,0,W,Math.max(16,W*.06),N("#F4FAF6","#8C9099"),N("#DCEAE4","#7A7E8A"),N("rgba(60,110,100,.28)","rgba(20,20,50,.3)"));c.fillStyle=N("#5FA08F","#4A5E68");c.fillRect(0,G-H*.2-2*u,W,2*u);c.fillStyle="rgba(40,30,50,.5)";c.fillRect(0,G-H*.2-2*u,W,1.5);
  const fh=H*.11,fw=Math.min(W*.12,fh*.8,90),F=finestraBella(W*.485,H*.125+su,fw,fh,m,c1,c2,null,t);
  {const pw=Math.min(W*.4,260,H*.36),px=W*.03,py=H*.075+su,ph=pw*.668;c.fillStyle="rgba(40,25,45,.2)";c.fillRect(px+3,py+4,pw,ph);mob("attrezzi",px,py,pw,ph,t);zona(px,py,px+pw,py+ph,()=>detto("Ogni attrezzo al suo posto: così non si perde niente!",3.5))}
  const ty=H*.31+su+sotto2*.3;{const g=lg(0,ty,0,ty+2.6*u,[[0,N("#F0A868","#96685A")],[1,N("#B8703A","#6E483E")]]);c.fillStyle="#4A2C22";c.fillRect(0,ty-1.6,W,2.6*u+3.2);c.fillStyle=g;c.fillRect(0,ty,W,2.6*u);const x=W*.6,y1=G-H*.12;c.fillStyle="#4A2C22";c.fillRect(x-1.6,ty+2.6*u,2.6*u+3.2,y1-ty);c.fillStyle=lg(x,0,x+2.6*u,0,[[0,N("#F0A868","#96685A")],[1,N("#B8703A","#6E483E")]]);c.fillRect(x,ty+1,2.6*u,y1-ty+1*u);
   for(const jx of[W*.3,W*.6+1.3*u]){rr(jx-2.4*u,ty-1.2*u,4.8*u,5*u,1*u);c.fillStyle=N("#C97B3E","#7A5045");c.fill();c.strokeStyle="#4A2C22";c.lineWidth=1.8;c.stroke()}
   const mw=13*u,my=ty+H*.05,mh=mw*1.225;mob("manometro",x+1.3*u-mw/2,my,mw,mh,t);const mx=x+1.3*u,m2=my+mh*.4,an=-.6+Math.sin(B.t*.02)*.2;linea(mx,m2,mx+4*u*Math.cos(an),m2+4*u*Math.sin(an),.8*u,"#E53935")}
  const sx0=W*.66,sw=Math.min(W*.33,300,H*.4),sA=H*.075+su,hA=sw*.44,sB=Math.min(sA+hA+H*.012,ty-sw*.37-2);
  mob("mensolaA",sx0,sA,sw,hA,t);mob("mensolaB",sx0,sB,sw,sw*.37,t);zona(sx0,sA,sx0+sw,sB+sw*.37,()=>detto("Le cose vecchie non si buttano: si riparano! Così ci sono meno rifiuti.",4));
  zona(sx0+sw*.66,sA,sx0+sw*.83,sA+hA*.6,()=>detto("Un barattolo di bulloni! Dadotl dice che sono tutti suoi cugini.",3.8));
  {const ty2=ty+5*u,qh=Math.min(19*u,L.by-9*k-ty2),qw=qh*.804,qx=L.bx0+2*u;if(qh>7*u){linea(qx+qw*.5,ty2,qx+qw*.5,ty+2.4*u,Math.max(2,u*.7),"#5C6674");mob("quadroEl",qx,ty2,qw,qh,t);zona(qx,ty2,qx+qw,ty2+qh,()=>detto("Il quadro elettrico! Prima di riparare qualcosa si stacca la corrente. E lo fa un grande!",4.2))}}
  /* pavimento prima dei mobili */
  c.fillStyle=lg(0,G,0,H,[[0,N("#B9C0C4","#565868")],[1,N("#A3ABB0","#474958")]]);c.fillRect(0,G-2,W,H-G+2);c.fillStyle="rgba(40,30,50,.45)";c.fillRect(0,G-3,W,1.8);{let r=11;const R=()=>(r=(r*9301+49297)%233280)/233280;for(let i=0;i<70;i++)ell(R()*W,G+R()*(H-G),1+R()*2,.8+R(),R()<.5?"rgba(60,60,80,.13)":"rgba(255,255,255,.22)")}
  for(const[x,y,a,b]of[[.22,.3,.07,.06],[.58,.55,.05,.035],[.9,.25,.06,.05]]){ell(W*x,G+(H-G)*y,W*a,(H-G)*b,"rgba(50,45,70,.3)");ell(W*x-W*a*.25,G+(H-G)*(y-b*.25),W*a*.35,(H-G)*b*.3,"rgba(190,170,240,.35)")}
  {const h=Math.min(36*u,G-ty-6*u),q=posa("bombole",W*.735,G+1*u,W*.24,h,t);ombraT(W*.735,q[2]*.45);zona(q[0],q[1],q[0]+q[2],G,()=>detto("Le bombole per saldare: ossigeno e gas. Si tengono legate e lontane dal fuoco!",4.2))}
  {const cw=Math.min(W*.16,44*k),ch=cw*1.35,cx=W*.895,cb=G-2*u;OGG.caldaia(cx,cb,cw,ch,false);c.strokeStyle="#33405A";c.lineWidth=2;rr(cx-cw/2,cb-ch,cw,ch,cw*.08);c.stroke();[-.25,0,.25].forEach(p=>{c.fillStyle="#C97B3E";c.fillRect(cx+cw*p-1.5,cb,3,2*u)});zona(cx-cw/2,cb-ch,cx+cw/2,cb,()=>detto("La caldaia va controllata ogni anno dal tecnico: consuma meno e inquina meno!",4.5))}
  {const h=Math.min(17*u,(G-H*.4)*.6),q=posa("estintore",W*.635,G+1.2*u,W*.13,h,t);zona(q[0],q[1],q[0]+q[2],G,()=>detto("L'estintore: in ogni laboratorio deve esserci, vicino alla porta. Lo usano solo i grandi!",4.2))}
  {const{bx0,bx1,by}=L,bw=bx1-bx0,bh=(G+1*u-by)/.79;ombraT((bx0+bx1)/2,bw*.52);mob("banco",bx0,G+1*u-bh,bw,bh,t);
   const lx=(bx0+bx1)/2,ly=Math.max(ty+4*u,by-36*k),lw=13*k;linea(lx,ty+2.6*u,lx,ly+1*k,2.4,"#33405A");
   if(notte){c.fillStyle="rgba(255,240,150,.2)";c.beginPath();c.moveTo(lx-5*k,ly+8*k);c.lineTo(lx+5*k,ly+8*k);c.lineTo(lx+24*k,by);c.lineTo(lx-24*k,by);c.closePath();c.fill()}mob("lampada",lx-lw/2,ly,lw,lw*.777,0);
   zona(bx0,by-10*k,bx1,G,()=>detto(pick(["Il mio banco da lavoro! Qui smonto, riparo e… a volte avanza un bullone.","Prima di riparare si spegne sempre la corrente: sicurezza!"]),4))}}
/* ---------- il mare ---------- */
function mp(n,x,y,w,t,gira,spec){const m=MAREP[n],h=w*m[3]/m[2];c.save();c.translate(x,y);if(gira)c.rotate(gira);if(spec)c.scale(-1,1);c.drawImage(tinta("marepezzi",t),m[0],m[1],m[2],m[3],-w/2,-h/2,w,h);c.restore()}
function mareNuovo(m,c1,c2){const notte=m==="notte",t=notte?"notte":0,orizz=G*.6,g=c.createLinearGradient(0,0,0,orizz);g.addColorStop(0,c1);g.addColorStop(1,c2);c.fillStyle=g;c.fillRect(0,0,W,orizz+1);
  if(notte){c.fillStyle="#fff";for(let i=0;i<40;i++){const x=(i*97%W),y=(i*53%(orizz*.8));c.globalAlpha=.4+.6*Math.abs(Math.sin(B.t*.05+i));c.fillRect(x,y,2,2)}c.globalAlpha=1;pezzo(6,W*.8,H*.19,48,0)}
  else if(MONDO.meteo==="sereno"){const sx=W*.82,sy=H*.21,sg=c.createRadialGradient(sx,sy,8,sx,sy,64);sg.addColorStop(0,"rgba(255,236,120,.9)");sg.addColorStop(1,"rgba(255,236,120,0)");c.fillStyle=sg;c.fillRect(sx-64,sy-64,128,128);pezzo(2,sx,sy,82,0)}
  const grigie=MONDO.meteo!=="sereno";let nn=0;for(const n of MONDO.nuvole){n.x+=n.v*F*(grigie?2:1)*(1+5*ventoOra());if(n.x>1.2)n.x=-.2;pezzo(nn++%2,n.x*W,n.y*H*.9+H*.06,n.s*(grigie?1.3:1)*k*19,notte?"notte":grigie?"grigio":0)}
  const mg=c.createLinearGradient(0,orizz,0,G);[[0,"#0C2148","#5E8CA6","#1F8FE0"],[.45,"#123163","#74A5B8","#36B4F0"],[1,"#1C4A7E","#93C3CB","#7FE3EC"]].forEach(([q,a,b,d])=>mg.addColorStop(q,notte?a:grigie?b:d));c.fillStyle=mg;c.fillRect(0,orizz,W,G-orizz+4);
  c.fillStyle=notte?"rgba(160,200,255,.22)":"rgba(255,255,255,.55)";c.fillRect(0,orizz-1,W,2);
  {const pw=Math.min(W*.62,H*.55),ph=pw*PAE.promontorio.h/PAE.promontorio.w;c.drawImage(tinta("promontorio",t),0,orizz-ph+H*.012,pw,ph);
   if(notte){c.fillStyle="#FFD86B";for(let i=0;i<16;i++){const q=(i*37%100)/100,x=pw*(.12+q*.68),y=orizz-ph*(.1+((i*53)%100)/100*.42*(1-q*.6));c.fillRect(x,y,2.4,3)}}}
  /* onde: righe chiare che vanno piano, piu' grandi vicino alla riva */
  c.lineCap="round";for(let i=0;i<20;i++){const q=((i*37)%100)/100,y=orizz+10+q*q*(G-orizz-26)+q*8,a=8+q*20,x=((i*71+B.t*(.3+q*.5))%(W+80))-40;c.strokeStyle=notte?"rgba(170,205,255,"+(.18+q*.2)+")":"rgba(255,255,255,"+(.45+q*.4)+")";c.lineWidth=1.4+q*1.6;c.beginPath();c.moveTo(x-a,y);c.quadraticCurveTo(x-a*.5,y-a*.28,x,y);c.quadraticCurveTo(x+a*.5,y-a*.28,x+a,y);c.stroke()}
  if(!grigie){c.fillStyle=notte?"rgba(255,246,201,.3)":"rgba(255,250,200,.6)";for(let i=0;i<7;i++)ell(W*.82-18+((B.t*.7+i*13)%36),orizz+8+i*10,6+i,1.4,c.fillStyle)}
  {const bw=Math.min(W*.17,90),bx=((B.t*.35)%(W+160))-80;mp("barca",bx,orizz+H*.02-bw*.42+Math.sin(B.t*.06)*1.5,bw,t,Math.sin(B.t*.05)*.03)}
  if(!notte)for(let i=0;i<2;i++){const gx=(B.t*(.5+i*.2)+i*140)%(W+80)-40,gy=H*(.24+i*.08)+Math.sin(B.t*.1+i)*6;mp("gabbiano",gx,gy,30-i*8,grigie?"grigio":0,Math.sin(B.t*.08+i)*.12,true)}
  /* schiuma sulla riva, poi la sabbia */
  const sh=(H-G)+20,y0=G-14;for(const[dy,al]of[[-9,.5],[-3,.95]]){c.beginPath();c.moveTo(0,G+10);for(let x=0;x<=W+16;x+=16)c.lineTo(x,y0+dy+Math.sin(B.t*.05+x*.035+dy)*3);c.lineTo(W,G+10);c.closePath();c.fillStyle=notte?"rgba(150,180,220,"+al*.6+")":"rgba(255,255,255,"+al+")";c.fill()}
  striscia("sabbia",t,0,y0,sh);
  {const uh=H*.4,uw=uh*.97,ux=W*.86;ombraT(ux,H*.03);mp("ombrellone",ux,G+6-uh/2,uw,t);const sw=Math.min(H*.17,W*.3);ombraT(ux-H*.09,sw*.4,.18);mp("sdraio",ux-H*.09,G+4-sw*.479,sw,t)}
  particelle(0,0,W,G+6)}
