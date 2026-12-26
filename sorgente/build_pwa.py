import re,sys
s=open('/home/claude/web/index.html').read()
def rep(a,b):
    global s; assert s.count(a)==1,a[:60]; s=s.replace(a,b)
rep('<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">','''<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1, user-scalable=no">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icona-192.png">
<link rel="apple-touch-icon" href="icona-180.png">
<meta name="theme-color" content="#1E3A5F">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="BeBotl">''')
rep('header{flex:none;background:var(--stage);color:#fff;padding:8px 14px 0;','header{flex:none;background:var(--stage);color:#fff;padding:calc(8px + env(safe-area-inset-top)) calc(14px + env(safe-area-inset-right)) 0 calc(14px + env(safe-area-inset-left));')
rep('</body>','<script>if("serviceWorker"in navigator){const avevaSW=!!navigator.serviceWorker.controller;addEventListener("load",()=>navigator.serviceWorker.register("sw.js").then(r=>{r.update();document.addEventListener("visibilitychange",()=>{if(!document.hidden)r.update()})}).catch(()=>{}));navigator.serviceWorker.addEventListener("controllerchange",()=>{if(avevaSW&&!window.__rl){window.__rl=1;location.reload()}})}</script>\n</body>')
rep('"voce/"+n+".mp3"','"voce-"+n+".mp3"')
open('/home/claude/pwa/index.html','w').write(s)
v=sys.argv[1]
sw=open('/home/claude/pwa/sw.js').read();sw=re.sub(r'const VERSIONE="[^"]+"','const VERSIONE="%s"'%v,sw);open('/home/claude/pwa/sw.js','w').write(sw)
print("ok",v)
