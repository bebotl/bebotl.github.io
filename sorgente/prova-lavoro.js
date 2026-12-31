// in laboratorio si mette sempre subito al lavoro (BEDO 31/12/2026), chiesto da ogni posto e in ogni momento
// uso: node sorgente/prova-lavoro.js PORTA [quante] [da quale caso]   (si possono lanciare piu' prove insieme con porte diverse)
require('./prova-base.js')(+process.argv[2],async({nuova})=>{const{ev,w}=await nuova('2026-12-29T15:00:00+01:00');const n=+process.argv[3]||6,da=+process.argv[4]||0;
const CASI=[['soggiorno','ferma'],['cucina','mossa'],['bagno','scena'],['mare','ferma'],['cameretta','mossa in arrivo'],['laboratorio','mossa'],['giardino','ferma'],['cameretta','in cammino'],['laboratorio','ferma'],['soggiorno','mossa in arrivo'],['laboratorio','scena'],['cucina','mentre esce'],['cucina','ha mangiato'],['cameretta','barzelletta'],['bagno','barzelletta'],['laboratorio','ha mangiato']];
for(let i=da;i<da+n;i++){const[p,come]=CASI[i%CASI.length],fuori=p==='mare'||p==='giardino';
 await ev(`fermaScena();P.nanna=false;umore("normale");B.gioco=null;CURA=null;PORTA=VIA=STZ=META=null;B.labDopo=0;B.resta=0;P.posto="${fuori?p:'casa'}";P.stanza="${fuori?'soggiorno':p}";P.energia=P.pancia=P.pulizia=90;B.x=B.tx=W*.5;B.prossima=Date.now()+1e10;MONDO.meteo="sereno";MONDO.prossPosto=Date.now()+1e10;P.labProssimo=Date.now()+1e10;0`);await w(400);
 if(come==='mossa')await ev('mossa("voltati");0');if(come==='scena')await ev('avviaScena("ginnastica");0');if(come==='ha mangiato'){await ev('mangia("formaggio");0');await w(6000)}if(come==='in cammino'){await ev('vaiCasaStanza("cucina");0');await w(2500)}if(come==='mentre esce'){await ev('vaiIn("giardino");0');await w(1500)}await w(300);
 await ev('B.ultimoTocco=Date.now();B.prossima=Date.now()+5000;document.getElementById("t-laboratorio").click();0');if(come==='barzelletta')await ev('P.barzProssima=1;B.umore="normale";0');
 let arr=-1,lav=-1,t=0,m=0;for(;t<75&&lav<0;t+=.5){await w(500);const s=await ev('({l:P.posto==="casa"&&stanzaOra()==="laboratorio"&&!STZ&&!PORTA,o:!!B.att&&B.att.tipo==="officina",m:B.mossa&&B.mossa.tipo,a:B.att&&B.att.tipo})');
  if(s.l&&arr<0){arr=t+.5;if(come==='mossa in arrivo'&&!s.o&&!m){m=1;await ev('mossa("voltati");0')}}if(s.o)lav=t+.5}
 let dura=0;if(lav>=0)for(;dura<12;dura++){await w(1000);if(!await ev('!!B.att&&B.att.tipo==="officina"'))break}
 const ok=lav>=0&&lav-arr<=2&&dura===12;console.log(ok?'OK  ':'NO  ',`${i+1} da ${p}, ${come}:`,lav<0?'NON lavora (arrivato '+arr+')':`arrivato in ${arr} s, al lavoro dopo ${(lav-arr).toFixed(1)} s, continua ${dura} s su 12`)}
});
