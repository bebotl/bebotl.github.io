// Niente zoom: col pizzico e col doppio tocco la pagina resta a misura; con un dito si sfoglia e si scorre ancora.
// "senza blocco" e' il controllo: la stessa prova sulla pagina senza senza-zoom.js deve ingrandirsi, altrimenti la prova non vale.
const {chromium}=require(process.env.PW||'/opt/node-tools/node_modules/playwright');const http=require('http'),fs=require('fs'),path=require('path');
const D=process.env.SITO||path.join(__dirname,'..'),PORTA=8941,T={'.html':'text/html','.js':'text/javascript','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.mp3':'audio/mpeg'};
let no=0;const ok=(n,x)=>{if(!x)no++;console.log(x?'ok  ':'NO  ',n)};
const srv=http.createServer((q,r)=>{const u=decodeURIComponent(q.url.split('?')[0]),blocco=!u.startsWith('/senza/');let f=path.join(D,blocco?u:u.slice(6));if(f.endsWith('/'))f+='index.html';fs.readFile(f,(e,b)=>{
  if(!e&&!blocco){if(f.endsWith('senza-zoom.js'))b='';if(f.endsWith('.html'))b=b.toString().replace(/, ?maximum-scale=1, ?user-scalable=no/,'')}
  r.writeHead(e?404:200,{'Content-Type':T[path.extname(f)]||'text/plain'});r.end(e?'':b)})}).listen(PORTA);
(async()=>{const b=await chromium.launch(),errori=[];
const apri=async u=>{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'}),p=await c.newPage();p.on('pageerror',e=>errori.push(e.message));
  await p.addInitScript(()=>{localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Luca')});await p.goto('http://localhost:'+PORTA+u);await p.waitForTimeout(1500);
  const cd=await c.newCDPSession(p),tocco=(t,...pt)=>cd.send('Input.dispatchTouchEvent',{type:t,touchPoints:pt.map(([x,y],id)=>({x,y,id}))}),scala=()=>p.evaluate(()=>visualViewport.scale);
  const pizzico=async y=>{await tocco('touchStart',[180,y],[210,y]);for(let i=1;i<=10;i++){await tocco('touchMove',[180-i*14,y],[210+i*14,y]);await p.waitForTimeout(20)}await tocco('touchEnd');await p.waitForTimeout(500);return scala()};
  const doppio=async y=>{for(let i=0;i<2;i++){await tocco('touchStart',[195,y]);await tocco('touchEnd');await p.waitForTimeout(70)}await p.waitForTimeout(900);return scala()};
  const trascina=async(x0,x1,y0=450,y1=y0,N=12,ms=25)=>{await tocco('touchStart',[x0,y0]);for(let i=1;i<=N;i++){await tocco('touchMove',[x0+(x1-x0)*i/N,y0+(y1-y0)*i/N]);await p.waitForTimeout(ms)}await tocco('touchEnd');await p.waitForTimeout(3500)};
  return{p,c,pizzico,doppio,trascina}};
const PAG=[['app','/',400],['app, titolo','/',20],['spirale, figura','/libro/',430],['spirale, titolo','/libro/',35],['scaffale','/favole/',400],['favola','/favole/#favola-33',400],['favola, bottoni','/favole/#favola-33',25]];
await Promise.all(PAG.map(async([n,u,y])=>{const [s,[z,d]]=await Promise.all([apri('/senza'+u).then(async g=>{const x=await g.pizzico(y);await g.c.close();return x}),apri(u).then(async g=>{const x=[await g.pizzico(y),await g.doppio(y)];await g.c.close();return x})]);
  ok(`${n}: pizzico ${z}, doppio tocco ${d} (senza blocco: ${s.toFixed(2)})`,z===1&&d===1);if(n.includes('titolo'))ok(n+': la prova vale',s>1.2)}));
// i segnali di Safari (gesturestart, touchmove con due dita) qui si imitano: il vero iPhone va provato a mano
await Promise.all(['/','/libro/','/favole/'].map(async u=>{const g=await apri(u),x=await g.p.evaluate(()=>{const f=(t,n)=>{const e=new Event(t,{bubbles:true,cancelable:true});if(n)e.touches=Array(n).fill({clientX:9,clientY:9});document.querySelector('h1,header').dispatchEvent(e);return e.defaultPrevented};return[f('gesturestart'),f('gesturechange'),f('touchmove',2),f('touchmove',1)].join()});ok(u+' segnali di Safari: '+x,x==='true,true,true,false');await g.c.close()}));
let g=await apri('/libro/');const num=()=>g.p.textContent('#num');
await g.trascina(330,60);ok('spirale si apre col dito: '+await num(),/Pagina 1 /.test(await num()));
await g.pizzico(430);await g.p.waitForTimeout(1800);const prima=+(await num()).match(/\d+/)[0];ok('pizzico sul libro aperto: '+await num()+', scala '+await g.p.evaluate(()=>visualViewport.scale),await g.p.evaluate(()=>visualViewport.scale)===1);
await g.trascina(340,120,450,450,4,15);ok('spirale avanti: '+await num(),+(await num()).match(/\d+/)[0]===prima+1);await g.trascina(60,280,450,450,4,15);ok('spirale indietro: '+await num(),+(await num()).match(/\d+/)[0]===prima);await g.c.close();
g=await apri('/favole/#favola-33');await g.p.click('#leggoio');await g.p.waitForTimeout(1400);const conta=()=>g.p.textContent('#conta');await g.trascina(340,120);ok('favola avanti: '+await conta(),await conta()==='Pagina 2 di 8');await g.trascina(60,300);ok('favola indietro: '+await conta(),await conta()==='Pagina 1 di 8');await g.c.close();
g=await apri('/favole/');await g.trascina(195,195,700,300);const giu=await g.p.evaluate(()=>document.getElementById('scaffale').scrollTop);ok('lo scaffale scorre: '+Math.round(giu),giu>200);await g.c.close();
g=await apri('/');const piccoli=await g.p.evaluate(()=>[...document.querySelectorAll('input,textarea,select')].filter(e=>parseFloat(getComputedStyle(e).fontSize)<16).map(e=>e.id));ok('campi da scrivere di almeno 16px '+piccoli,!piccoli.length);
ok('nessun errore nelle pagine '+errori,!errori.length);await b.close();srv.close();process.exit(no?1:0)})();
