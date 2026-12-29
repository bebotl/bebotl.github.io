// BeBo: funziona anche senza internet. Cambiare VERSIONE a ogni aggiornamento.
const VERSIONE="bebo-122";
const FILE=["./","index.html","manifest.webmanifest","icona-192.png","icona-512.png","icona-180.png","font-nunito-600.woff2","font-nunito-800.woff2","font-comicneue-700.woff2","font-cormorant-500.woff2","font-cormorant-700.woff2","font-cormorant-500i.woff2","font-imfell-400.woff2","font-imfell-400i.woff2","voce-ahuiyac.mp3","voce-amo.mp3","voce-atl.mp3","voce-ayyo.mp3","voce-bedotl.mp3","voce-buonotl.mp3","voce-caffetl.mp3","voce-calli.mp3","voce-caloriferotl.mp3","voce-cecec.mp3","voce-chiamatl.mp3","voce-ciambelotl.mp3","voce-cochi.mp3","voce-contento.mp3","voce-cualli-cualli.mp3","voce-cualli.mp3","voce-cuica.mp3","voce-goltl.mp3","voce-messaggiotl.mp3","voce-metztli.mp3","voce-mitotia.mp3","voce-nehuatl.mp3","voce-niltze.mp3","voce-pataplotl.mp3","voce-pistolotl.mp3","voce-pizzatl.mp3","voce-quema.mp3","voce-quen-tinemi.mp3","voce-quiahuitl.mp3","voce-risatina.mp3","voce-sbadiglio.mp3","voce-segreteriatl.mp3","voce-tecnicotl.mp3","voce-tehuatl.mp3","voce-tepoztli.mp3","voce-tlacualli.mp3","voce-tlazohcamati.mp3","voce-tlein.mp3","voce-tletl.mp3","voce-tonatiuh.mp3","voce-totonqui.mp3","voce-uh.mp3","voce-xochitl.mp3","voce-xocolatl.mp3","voce-yohualtl.mp3","voce-yolic.mp3","voce-ehecatl.mp3","voce-xocotl.mp3","favole/index.html","favole/testi.js","favole/figure.js","favole/scene.js","libro/page-flip.js","senza-zoom.js","curiosita.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSIONE).then(c=>c.addAll(FILE.map(f=>new Request(f,{cache:"reload"})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("bebo-")&&n!==VERSIONE).map(n=>caches.delete(n)))));self.clients.claim()});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(u.hostname==="fonts.googleapis.com"||u.hostname==="fonts.gstatic.com"){e.respondWith(caches.open(VERSIONE).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(x=>{c.put(e.request,x.clone());return x}))));return}
  if(e.request.mode==="navigate"||u.pathname.endsWith(".html")||u.pathname.endsWith("/")){e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(VERSIONE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("index.html"))));return}
  /* parole insegnate dal bambino (voce A): si salvano la prima volta che servono, poi vanno anche senza internet */
  if(u.pathname.endsWith("/parole-a.bin")){e.respondWith(caches.open("parole-a1").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x}))));return}
  /* voce delle favole: si salva la prima volta che si ascolta. L'iPhone chiede l'audio a pezzi (Range) e vuole risposte 206 */
  if(u.pathname.includes("/favole/voci/")){e.respondWith(voceFavola(e.request));return}
  e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
async function voceFavola(q){const c=await caches.open("favole-voci1");let r=await c.match(q.url);
  if(!r){const x=await fetch(q.url);if(!x.ok)return x;try{await c.put(q.url,x.clone())}catch(e){}r=x}
  const m=/bytes=(\d*)-(\d*)/.exec(q.headers.get("range")||"");if(!m)return r;
  const b=await r.arrayBuffer(),n=b.byteLength,da=m[1]?+m[1]:Math.max(0,n-+m[2]),a=m[1]&&m[2]?Math.min(+m[2],n-1):n-1;
  if(da>=n)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});
  return new Response(b.slice(da,a+1),{status:206,headers:{"Content-Type":"audio/mpeg","Accept-Ranges":"bytes","Content-Range":`bytes ${da}-${a}/${n}`,"Content-Length":String(a-da+1)}})}
