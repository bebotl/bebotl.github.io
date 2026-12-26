// Favole: si aprono con "Raccontami una favola", la voce legge e gira le pagine, si torna da BeBotl; proposta ogni tanto, mai mentre dorme
const ok=(n,x)=>console.log(x?'ok  ':'NO  ',n);
require('./prova-base.js')(8931,async({nuova})=>{const {p,ev,w}=await nuova();await w(300);
const apre=async(n)=>{await p.waitForSelector('#favole iframe',{timeout:6000});const f=await(await p.$('#favole iframe')).contentFrame();await f.waitForSelector(n?'#leggitu':'#esci',{timeout:6000});await w(700);return f};
await p.click('#schede [data-sez=gioca]');await p.screenshot({path:'/tmp/fav-gioca.png'});await p.click('#t-favola');let f=await apre();
ok('scaffale con 11 libri',await f.evaluate(()=>document.querySelectorAll('.libri a').length)==11);ok('BeBotl zitto e fermo',await ev('dialoghiAperti()&&!suoniOk()'));await p.screenshot({path:'/tmp/fav-scaffale.png'});
await f.click('#libri a:nth-child(3)');await w(900);await p.screenshot({path:'/tmp/fav-libro.png'});await f.click('#leggitu');await w(6500);ok('la voce legge e gira: '+await f.textContent('#conta'),await f.textContent('#conta')=='Pagina 1 di 8');
await f.click('#voce');await f.click('#torna');await w(200);await f.click('#esci');await w(400);ok('torna da BeBotl',await ev('!FAVOLE&&favEl.hidden&&!favEl.innerHTML'));ok('contento: '+await ev('B.testo'),/favola/.test(await ev('B.testo||""')));
const attesa=async nanna=>{for(let i=0;i<13;i++){await ev('if(!PROP){fermaScena();PORTA=VIA=STZ=null;B.testo=null;umore("normale");P.nanna='+nanna+';B.ultimoTocco=Date.now();P.favProssima=1;B.prossima=Date.now()+1e9}0');await w(450);if(await ev('!!PROP'))break}};
await attesa(false);ok('propone: '+await ev('PROP&&PROP[0]'),await ev('!!PROP&&/favola/.test(PROP[0])'));await p.screenshot({path:'/tmp/fav-proposta.png'});
await p.click('#p-si');f=await apre(1);const u=f.url();ok('apre una favola: '+u.split('/').pop(),/#favola-\d+$/.test(u)&&!u.endsWith('-33'));await f.click('#torna');await f.click('#esci');await w(300);
await attesa(true);ok('mentre dorme non propone',await ev('!PROP'));await ev('P.nanna=false;umore("normale");0');
await ev('B.testo=null;apriDomanda();domIn.value="Raccontami una favola";chiedi();0');f=await apre(1);ok('a parole apre una favola',/#favola-/.test(f.url()));await f.click('#torna');await f.click('#esci');
await ev('B.testo=null;P.posto="casa";P.stanza="cameretta";0');await w(900);ok('in cameretta c\'e\' tra le cose da fare',await ev('FARE.cameretta.some(x=>x[1]=="Raccontami una favola")'))});
