// pulisce il mare col retino: si volta verso il mare, immerge la rete, porta ogni rifiuto al secchio e lo svuota (BEDO 1/1/2027)
// uso: node sorgente/prova-retino.js PORTA [cartella per le foto]
const fs=require('fs');require('./prova-base.js')(+process.argv[2],async({nuova,errs})=>{const{p,ev,w}=await nuova('2027-01-01T10:35:00+01:00');const dir=process.argv[3];
await ev('P.posto="mare";MONDO.meteo="sereno";B.x=B.tx=W*.45;P.energia=P.pancia=P.pulizia=90;0');await w(7000);
await ev('PORTA=VIA=STZ=META=null;P.posto="mare";MONDO.prossPosto=Date.now()+1e10;B.ultimoTocco=Date.now();pulisciMare();0');await w(1200);
// il bambino ne sceglie uno col dito
await ev('{const o=B.att.v.ogg[4];ATT.pulisci.tocca(B.att,o.x,o.y)}0');
const visti={};let male=0,primo=null,t=0,n=0;for(;t<170;t+=.2){await w(200);const s=await ev('(B.att&&B.att.tipo==="pulisci"?{f:B.att.v.sel?B.att.v.sel.fase:"-",via:B.att.v.sel&&B.att.v.sel.o.via,ys:B.ysal||0,pr:B.att.v.presi.length,i:B.att.v.sel?B.att.v.ogg.indexOf(B.att.v.sel.o):-1,l:B.att.v.sel&&B.att.v.sel.lato,giu:B.att.v.n?B.att.v.n.g:0,d:B.att.v.sel&&B.att.v.n?Math.hypot(B.x+B.att.v.n.x-B.att.v.sel.o.x,G+B.att.v.n.y-B.att.v.sel.o.y)/k:0}:null)');
 if(!s)break;if(s.i>=0&&primo===null)primo=s.i;if(s.i>=0){const v=visti[s.i]=visti[s.i]||{};if(s.giu>.8&&!s.via){v.acqua=1;v.d=s.d}if(s.via&&!v.preso){v.preso=1;v.spalle=Math.cos(s.ys)<-.8&&Math.sign(Math.sin(s.ys))===-s.l}}
 if(dir&&n++%3===0)await p.screenshot({path:dir+'/'+String(n).padStart(4,'0')+'.png'})}
const l=Object.values(visti);const dico=(ok,x)=>console.log(ok?'OK  ':'NO  ',x);
dico(primo===4,'comincia da quello toccato');dico(l.length===5,'pescati '+l.length+' su 5');dico(l.every(v=>v.spalle),'sempre voltato verso il mare quando pesca');dico(l.every(v=>v.acqua&&v.d<5),'la rete entra in acqua e arriva sul rifiuto');dico(t<120,'finito in '+t.toFixed(0)+' s');
await w(2500);dico(await ev('!B.ysal&&!B.yret'),'alla fine torna a guardarci');
// interrotto a meta', mentre e' di spalle
await ev('fermaScena();B.ultimoTocco=Date.now();MONDO.prossPosto=Date.now()+1e10;pulisciMare();0');for(let i=0;i<60&&!await ev('Math.abs(B.ysal||0)>2');i++)await w(200);await ev('fermaScena();0');await w(1500);dico(await ev('!B.ysal&&!B.yret'),"interrotto mentre pesca: si rigira")});
