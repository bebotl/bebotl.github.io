// prove dal vivo con il dito vero
require('./prova-base.js')(+process.argv[2],async({nuova})=>{const quale=process.argv[3];
const ORA={mangia:'2026-12-26T15:00:00+01:00'};const {p,ev,w}=await nuova(ORA[quale]||'2026-12-26T15:00:00+01:00');
const ok=(n,x,d)=>console.log(x?'OK  ':'NO  ',n,d??'');
const dove=()=>ev('P.posto+"/"+(P.stanza||"")');const vis=()=>ev('propEl.classList.contains("su")?pSi.textContent+"|"+pNo.textContent:""');
const tocca=async()=>{const q=await ev('(()=>{const r=cv.getBoundingClientRect();return [r.left+B.x+21*k,r.top+G+B.y-35*k]})()');await p.mouse.click(q[0],q[1]);await w(120)};
const calmo=async(o)=>{await ev('fermaScena();if(!pannello.hidden)chiudiPannello();if(PROP)lasciaDomanda();B.gioco=null;CURA=null;PORTA=VIA=STZ=null;B.fermo=0;B.testo=null;fum.classList.remove("su");B.prossima=Date.now()+1e10;B.mano=0;B.cibo=null;B.ultimoCibo=0;tocchi=[];B.raffica=0;MONDO.meteo="sereno";MONDO.neve=0;umore("normale");B.x=B.tx=W/2;B.vx=0;B.y=0;B.vy=0;Object.assign(P,'+JSON.stringify(o)+');0')};
if(quale==='mangia'){
 for(const pancia of [50,20]){await calmo({posto:'giardino',stanza:'soggiorno',pancia,energia:90,allegria:80,pulizia:90,fiori:90});await w(400);
  if(pancia===20){await tocca();await w(300);ok('tocco con tanta fame',/dai/.test(await ev('B.testo||""')),await ev('italiano(B.testo||"")')+' ['+await vis()+']')}else{await ev('fumetto("Ho un po\' di fame… mi dai qualcosa?");0');await w(300)}
  await p.click('#p-si');await w(300);if(await ev('!!B.cibo')){ok('Sì: mangia subito, dov è',await dove()==='giardino/soggiorno');await calmo({posto:'giardino',pancia:20});await ev('daiCibo();0')}else ok('Sì apre il cibo',await ev('!pannello.hidden&&!cibi.hidden'));
  await ev('MONDO.prossPosto=0;MONDO.prossMeteo=0;0');await w(9000);ok('col pannello aperto non si sposta',await dove()==='giardino/soggiorno',await dove());
  await p.click('#cibi button[data-c=pizzatl]');await w(500);ok('mangia sul prato',await ev('!!B.cibo&&P.posto==="giardino"&&!PORTA&&!VIA'),await ev('italiano(B.testo||"")'));
  await w(26000);ok('dopo mangiato resta sul prato',await dove()==='giardino/soggiorno',await dove());await ev('MONDO.prossPosto=Date.now()+1e10;MONDO.prossMeteo=Date.now()+1e10;0')}
 await calmo({posto:'giardino',pancia:50});await ev('vaiIn("casa");0');await w(1600);await ev('mangia("xocotl");0');await w(9000);ok('stava andando in casa: si ferma a mangiare',await dove()==='giardino/soggiorno',await dove());
 for(const st of['cucina','bagno','cameretta']){await calmo({posto:'casa',stanza:st,pancia:50});await w(300);await ev('mangia("pizzatl");0');await w(6000);ok('mangia in '+st,await dove()==='casa/'+st)}
}
if(quale==='viaggi'){
 await calmo({posto:'giardino',pancia:80,energia:90,allegria:80,pulizia:90});await ev('B.ultimoTocco=Date.now()-60000;MONDO.prossPosto=0;0');await w(16000);ok('da solo cambia ancora posto',(await dove()).startsWith('casa'),await dove());
 await calmo({posto:'giardino',pancia:20,energia:90});await w(300);await ev('vaiIn("casa");0');await w(12000);ok('nel guscio, se lo mandi in casa ci va',(await dove()).startsWith('casa'),await dove());
 await calmo({posto:'mare',pancia:80,fiori:20});await ev('fumetto("I fiori hanno sete! Li annaffiamo?");0');await w(300);await p.click('#p-si');await w(17000);ok('dal mare va in giardino ad annaffiare',await ev('P.posto==="giardino"&&(!!B.annaffia||P.fiori>98)'));
 await calmo({posto:'giardino',pancia:60});await ev('fumetto("Totonqui… un gelato e poi a casa?");0');await w(300);await p.click('#p-si');await w(16000);ok('gelato e poi a casa',(await dove()).startsWith('casa')&&await ev('P.pancia>65'));
}
if(quale==='fumetti'){
 const o={posto:'giardino',pancia:80,energia:90,allegria:80,pulizia:90,fiori:90};
 await calmo(o);await w(200);for(let i=0;i<4;i++)await tocca();await w(300);const b=await vis();ok('4 tocchi: domanda con due bottoni',/\|/.test(b),b+' / '+await ev('B.testo'));
 await w(1500);await ev('fumetto("Dai, Dadotl, vai a giocare di là!",2);0');await w(300);ok('una frase a caso non copre la domanda',/Cosa vuoi fare/.test(await ev('B.testo'))&&!!(await vis()),await ev('B.testo'));
 await tocca();await w(400);ok('se lo tocchi la domanda e i bottoni vanno via insieme',!(await ev('/Cosa vuoi fare/.test(B.testo||"")'))&&(!(await vis())||await ev('PROP&&PROP.tb===B.testo')),await ev('B.testo')+' ['+await vis()+']');
 await calmo(o);await ev('B.x=B.tx=W/2;for(const x in P)if(/pacc/i.test(x)&&typeof P[x]==="number")P[x]=Date.now()+1e10;prossProposta=0;0');await w(700);ok('proposta coerente',await ev('!!PROP&&PROP.tb===B.testo'),await ev('B.testo')+' ['+await vis()+']');
 await w(60000);ok('dopo un minuto la domanda è ancora lì',!!(await vis())&&!!(await ev('B.testo')),await vis());await p.click('#p-x');await w(400);ok('la ✕ la chiude, testo e bottoni insieme',!(await vis())&&!(await ev('B.testo')));
 await calmo(o);await ev('proponiCosa("E adesso facciamo i compiti?",()=>apriCompiti());0');await w(20000);ok('compiti: testo e bottoni restano',!!(await vis())&&!!(await ev('B.testo')));
 await ev('compEl.hidden=true;0');for(const [f,q] of [['avviaGioco("stelle");B.gioco.fine=0','!!B.gioco&&B.gioco.tipo==="stelle"']]){await calmo(o);await ev(f+';0');await w(7000);const t=await ev('B.testo'),v=await vis();await p.click('#p-si');await w(400);ok('Riproviamo? rifà lo stesso gioco',await ev(q),t+' ['+v+']')}
 await calmo({...o,energia:10});await ev('gioca();0');await w(300);const t=await ev('B.testo'),v=await vis();await p.click('#p-si');await w(400);ok('troppo stanco: pisolino',await ev('P.nanna'),t+' ['+v+']');await ev('nanna(false);0');await w(9000);
 // insegna una parola
 await calmo(o);await ev('apriInsegna();inPar.value="Luna";inScelta="🌙";disegnaEmo();document.getElementById("in-form").requestSubmit();0');await w(400);ok('insegna: bottoni',(await vis())==='Sì, bravo!|No, riprova',await ev('B.testo'));await p.click('#p-no');await w(400);ok('insegna: riprova',(await vis())==='Sì, bravo!|Non ancora',await ev('B.testo'));await p.click('#p-si');await w(400);ok('insegna: imparata',/Imparata/.test(await ev('B.testo')));
 // Dadotl
 await calmo(o);await ev('benvEl.hidden=true;vita().am=4;visitaDopo=Date.now()+1e10;0');await w(2500);await ev('D.x=B.x-20*k;D.s="cammina";D.y=0;window.R0=Math.random;Math.random=()=>.99;boing();0');
 let L=[];for(let i=0;i<70;i++){await w(300);L.push(await ev('D.s+Math.round(D.x/W*100)+(/di là/.test(B.testo||"")?"*":"")'))}ok('Dadotl va davvero di là',L.some(x=>/fuga(8|18|9\d)/.test(x))&&L.some(x=>x.startsWith('salti')),L.join(' '));await ev('Math.random=R0;0');
}
if(quale==='attesa'||quale==='tempi'){const o={posto:'giardino',pancia:80,energia:90,allegria:80,pulizia:90,fiori:90};
 if(quale==='tempi'){// quanto resta ogni frase
 for(const t of ['Hic!','Che bella carezza!','Il frigo si apre e si chiude in fretta: così il freddo resta dentro.']){await calmo(o);await ev('fumetto('+JSON.stringify(t)+',1.5);0');let n=0;while(await ev('B.testo==='+JSON.stringify(t))&&n<60){await w(500);n++}console.log('    resta '+n/2+' s: '+t)}
 // coda
 await calmo(o);await ev('fumetto("Quando esci dalla stanza spegni la luce!",3);0');await w(1500);await ev('frase("Seconda frase qui",true);0');await w(300);ok('la frase nuova aspetta',/Quando esci/.test(await ev('B.testo')));await w(6000);ok('poi arriva',/Seconda/.test(await ev('B.testo')),await ev('B.testo'));
 await calmo(o);await ev('fumetto("Quando esci dalla stanza spegni la luce!",3);fumetto("In coda",2);0');await w(500);await tocca();await w(200);ok('se lo tocchi risponde subito e la coda si svuota',!/Quando|In coda/.test(await ev('B.testo||""'))&&await ev('CODA.length===0'),await ev('B.testo'));
 // barzelletta e visita: ogni frase resta il tempo di leggerla
 for(const [nome,avvia,dur] of [['barzelletta','fanne("barzelletta")',45],['visita','vita().am=2;fanne("intruso")',45],['officina','P.posto="casa";P.stanza="laboratorio";avviaScena("officina")',45]]){await calmo(o);await ev(avvia+';0');let u=null,da=0,male=[],righe=[];for(let i=0;i<dur*4;i++){await w(250);const x=await ev('JSON.stringify([B.testo?italiano(B.testo):null,B.testo?leggi(italiano(B.testo)):0,!!PROP])');const [t,l,q]=JSON.parse(x);if(t!==(u&&u.t)){if(u&&u.t){righe.push(((i-da)/4)+'s '+u.t);if((i-da)/4<u.l-.6)male.push(u.t)}u={t,l};da=i}if(q)break}ok(nome+': nessuna frase tagliata',!male.length&&righe.length>1,JSON.stringify(righe)+' TAGLIATE '+JSON.stringify(male))}
 }
 if(quale==='attesa'){// domanda aperta e gioco
 await calmo(o);await ev('proponiCosa("E adesso facciamo i compiti?",()=>apriCompiti());0');await w(2000);await ev('gioca();0');await w(600);ok('con una domanda aperta il gioco parte',await ev('!!B.gioco')&&!(await vis()));
 await calmo(o);await ev('proponiCosa("E adesso facciamo i compiti?",()=>apriCompiti());B.prossima=Date.now()+1000;B.ultimoTocco=Date.now()-100000;0');await w(150000);ok('due minuti e mezzo: domanda ancora aperta',!!(await vis())&&!(await ev('B.att||B.mossa')));await w(45000);ok('poi si addormenta e la domanda si chiude',!(await vis())&&(await ev('B.umore'))==='dorme');}
}
if(quale==='chiedi'){const o={posto:'giardino',pancia:60,energia:90,allegria:80,pulizia:90,fiori:90};
 for(const [q,b,atteso] of [['hai fame?','si','!!B.cibo'],['sono arrabbiato','no','/respiro/.test(B.testo)'],['sei scemo','si','B.att&&B.att.tipo==="abbraccio"'],['ciao','si','/bello|Evviva/.test(B.testo)']]){await calmo(o);await ev('apriDomanda();domIn.value='+JSON.stringify(q)+';chiedi();0');await w(2000);const t=await ev('italiano(B.testo||"")'),v=await vis();if(v){await p.click('#p-'+b);await w(500)}ok(q,v&&await ev(atteso),t+' ['+v+'] -> '+await ev('B.testo'))}
}
});
