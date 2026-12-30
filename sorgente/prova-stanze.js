// dal mare e dal giardino ogni stanza chiesta e' quella giusta; in laboratorio salda di spalle e poi torna girato verso di noi
// uso: node sorgente/prova-stanze.js PORTA mare|giardino|fare|salda|richieste   ("fare": cosa da fare in una stanza, chiesta dal mare)
require('./prova-base.js')(+process.argv[2],async({nuova})=>{const quale=process.argv[3]||'mare',da=quale==='fare'?'mare':quale;const{ev,w}=await nuova('2026-12-29T15:00:00+01:00');
const ok=(n,x,d)=>console.log(x?'OK  ':'NO  ',n,d??'');const dove=()=>ev('P.posto+"/"+(P.stanza||"")');
const via=async s=>{await ev(`fermaScena();P.nanna=false;umore("normale");B.gioco=null;CURA=null;PORTA=VIA=STZ=null;B.labDopo=0;B.att=B.mossa=null;P.posto="${da}";P.stanza="soggiorno";P.energia=P.pancia=P.pulizia=90;B.x=B.tx=W*.5;B.prossima=Date.now()+1e10;MONDO.meteo="sereno";0`);await w(400)};
if(quale==='richieste'){ // il bambino chiede stanze in ogni momento: deve arrivarci sempre e restarci
 const S=['cameretta','bagno','soggiorno','cucina','laboratorio'],n=+process.argv[4]||12;let r=+process.argv[5]||1;const caso=m=>(r=(r*16807)%2147483647)%m;const cambi=async(s,k)=>{let fuori=0;for(let i=0;i<k;i++){await w(1000);if(await dove()!=='casa/'+s)fuori++}return fuori};
 for(let i=0;i<n;i++){const come=['ferma','in cammino','mentre esce','dal mare','dal giardino'][i%5],s=S[caso(5)],p=S.filter(x=>x!==s)[caso(4)];await via();
  await ev(`B.resta=0;P.posto="${come==='dal mare'?'mare':come==='dal giardino'?'giardino':'casa'}";P.stanza="${p}";MONDO.prossPosto=Date.now()+1e10;P.labProssimo=0;0`);await w(300);
  if(come==='in cammino'){await ev(`vaiCasaStanza("${S.filter(x=>x!==s&&x!==p)[caso(3)]}");0`);await w(600+caso(4000))}if(come==='mentre esce'){await ev('vaiIn("giardino");0');await w(500+caso(3500))}
  await ev(`B.ultimoTocco=Date.now();B.prossima=Date.now()+5000;vaiCasaStanza("${s}");0`);let t=0;while(t<60&&await dove()!=='casa/'+s){await w(1000);t++}const f=await cambi(s,40);ok(`${i+1} ${come}: da ${p} a ${s}`,t<60&&!f,`arrivato in ${t} s, fuori stanza per ${f} s su 40`)}
}else if(quale==='fare'){
 await via();await ev('window.__f=0;faiInStanza("cucina",()=>{window.__f=1});0');await w(36000);ok('cosa da fare in cucina, chiesta da '+da,await ev('window.__f===1')&&await dove()==='casa/cucina',await dove());
}else if(da!=='salda'){
 for(const [id,st] of [['casa','soggiorno'],['cucina','cucina'],['bagno','bagno'],['cameretta','cameretta'],['laboratorio','laboratorio']]){await via();await ev(`vaiCasaStanza("${st}");${id==='laboratorio'?'B.labDopo=Date.now();':''}0`);await w(34000);ok('da '+da+' a '+st,await dove()==='casa/'+st,await dove());
  if(id==='laboratorio')ok('e si mette al lavoro',await ev('!!B.att&&B.att.tipo==="officina"'))}
}else{
 await ev('P.posto="casa";P.stanza="laboratorio";B.x=B.tx=W*.9;0');await w(400);await ev('avviaScena("officina");0');await w(7000);
 ok('salda di spalle',await ev('B.ysal>3.1&&B.att.v.arco===true'),await ev('B.ysal'));ok('sta davanti al tubo',await ev('Math.abs(B.x-B.att.v.x)<5*k'));
 const fin=async(x,s)=>{for(let i=0;i<s;i++){if(await ev(x))return true;await w(1000)}return false}; // i fumetti possono allungare la scena
 ok('poi si gira verso di noi',await fin('B.ysal===0&&!B.att.v.arco&&B.att.tipo==="officina"',15));ok('pezzi sul banco',await fin('B.att.v.pezzi>2',20));ok('finisce',await fin('!B.att||B.att.tipo!=="officina"',30));
 await ev('fermaScena();B.x=B.tx=W*.5;avviaScena("officina");0');await w(7000);await ev('fermaScena();0');await w(1500);ok('se lo fermi mentre salda si rigira piano',await ev('B.ysal===0'));
}});
