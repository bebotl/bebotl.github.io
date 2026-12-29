/* ---------- Il giardino disegnato (BEDO 29/12/2026): figure/*.webp. Finche' le immagini non sono arrivate si vede quello di prima ---------- */
const PAE={},FIORI_N={"#E91E63":3,"#FF9800":4,"#9C27B0":5},TINTE_P={notte:"rgba(14,24,62,.62)",grigio:"rgba(88,102,120,.5)"};
for(const n of["casa","albero","colline","staccionata","prato","pezzi","mobili","marepezzi","promontorio","sabbia"]){const i=new Image();i.onload=()=>{PAE[n]={g:i,w:i.naturalWidth,h:i.naturalHeight}};i.src="figure/"+n+".webp"}
/* copia scurita (notte) o ingrigita (brutto tempo), fatta una volta sola */
function tinta(n,t){const p=PAE[n];if(!p||!t)return p&&p.g;if(p[t])return p[t];const o=document.createElement("canvas");o.width=p.w;o.height=p.h;const x=o.getContext("2d");x.drawImage(p.g,0,0);x.globalCompositeOperation="source-atop";x.fillStyle=TINTE_P[t];x.fillRect(0,0,p.w,p.h);return p[t]=o}
/* pezzi.webp: 0-1 nuvole, 2 sole, 3-5 fiori, 6 luna, 7 cespuglio; centrati in x,y e larghi d */
function pezzo(i,x,y,d,t,gira){const g=tinta("pezzi",t);if(!g)return false;c.save();c.translate(x,y);if(gira)c.rotate(gira);c.drawImage(g,i*220,0,220,220,-d/2,-d/2,d,d);c.restore();return true}
/* neve posata: sui bordi in alto di casa e albero, e su tutto il prato */
function innevata(n,t){const p=PAE[n],q="n"+(t||0);if(p[q])return p[q];const o=document.createElement("canvas");o.width=p.w;o.height=p.h;const x=o.getContext("2d"),bianco=t?"#8FA0C0":"#FFFFFF";x.drawImage(p.g,0,0);
  if(n==="prato"){x.globalCompositeOperation="source-atop";x.globalAlpha=.88;x.fillStyle=bianco;x.fillRect(0,0,p.w,p.h)}
  else{x.globalCompositeOperation="destination-out";const d=n==="casa"?30:46;x.drawImage(p.g,0,d);if(n==="casa")x.clearRect(0,380,p.w,p.h);x.globalCompositeOperation="source-in";x.fillStyle=bianco;x.fillRect(0,0,p.w,p.h)}return p[q]=o}
/* striscia ripetuta da x0 fino a destra, una volta dritta e una specchiata (o sempre dritta) */
function striscia(n,t,x0,y,h,dritta,neve){const g=neve?innevata(n,t):tinta(n,t),w=h*PAE[n].w/PAE[n].h;for(let x=x0,i=0;x<W;x+=w-.5,i++){if(i%2&&!dritta){c.save();c.translate(x+w,y);c.scale(-1,1);c.drawImage(g,0,0,w,h);c.restore()}else c.drawImage(g,x,y,w,h)}}
function giardinoNuovo(notte){if(["casa","albero","colline","staccionata","prato","pezzi"].some(n=>!PAE[n]))return false;const t=notte?"notte":0,nv=Math.min(1,MONDO.neve||0),d=portaDi("giardino"),x1=d.x1;
  const ch=Math.max(H*.27,W*.16);striscia("colline",t,-ch*.5,G-ch+2,ch);
  const ax=Math.max(W*.64,x1+H*.15),ah=H*.5,aw=ah*PAE.albero.w/PAE.albero.h;c.drawImage(tinta("albero",t),ax-aw*.51,G-ah+H*.01,aw,ah);if(nv){c.globalAlpha=nv;c.drawImage(innevata("albero",t),ax-aw*.51,G-ah+H*.01,aw,ah);c.globalAlpha=1}
  striscia("staccionata",t,x1-4,G-H*.15,H*.13,true);
  /* casa: la porta resta quella di BeBotl (si apre); parete e tetto hanno misure diverse, cosi' il tetto non copre il cielo */
  const p=PAE.casa,g=tinta("casa",t),s=d.h*1.55/343,hx=x1-742*s,muro=d.yb+4*s-343*s,th=399*s*.62;c.drawImage(g,0,399,p.w,343,hx,muro,p.w*s,343*s);c.drawImage(g,0,0,p.w,400,hx,muro-th,p.w*s,th+1);if(nv){c.globalAlpha=nv;c.drawImage(innevata("casa",t),0,0,p.w,400,hx,muro-th,p.w*s,th+1);c.globalAlpha=1}
  if(notte){c.fillStyle="rgba(255,205,90,.5)";c.beginPath();c.ellipse(hx+232*s,muro+85*s,62*s,72*s,0,0,7);c.fill()}
  disegnaPorta(d,apertaPorta("giardino"),notte,false);c.fillStyle=notte?"#4E5A52":"#B9B2A6";rr(d.x-d.w*.75,d.yb-1,d.w*1.5,Math.max(4,k*1.8),2);c.fill();
  pezzo(7,x1+7*k,G-6*k,17*k,t);
  const ph=(H-G)*1.32;striscia("prato",t,0,H-ph,ph);if(nv){c.globalAlpha=nv;striscia("prato",t,0,H-ph,ph,false,true);c.globalAlpha=1}
  return true}
