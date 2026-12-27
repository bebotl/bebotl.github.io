// uso: node prova-curiosita.js PORTA [altro|braille|cinema|abbracci|memoria|tranquillo] (senza parte: tutte)
// prova: la curiosita' del giorno (testi, proposta, cartoncino, richiami, modalita' tranquilla, giorno senza curiosita')
const lib=require('./prova-base.js');lib(+process.argv[2]||8918,async({nuova})=>{let male=0;const ok=(n,x,d)=>{if(!x)male++;console.log(x?'OK  ':'NO  ',n,d??'')};
const FOTO=process.env.FOTO,SOLO=process.argv[3];const fai=x=>!SOLO||SOLO===x;
if(fai('altro')){const{p,ev}=await nuova('2026-12-27T15:00:00+01:00');
 const r=JSON.parse(await ev(`(()=>{const m=[];for(const[k,u]of Object.entries(CURIOSITA)){const[a,b]=k.split("-").map(Number),d=new Date(2028,a-1,b);if(d.getMonth()!==a-1||d.getDate()!==b)m.push(k+" data");if(!u.e||!u.n||!u.t)m.push(k+" manca un campo");if(u.t.length>190)m.push(k+" lungo "+u.t.length);
 for(const t of[...u.r,u.g?"Oggi è "+u.g+"! Vuoi sapere una curiosità?":""])if(t&&italiano(t)!==t)m.push(k+" tradotto: "+italiano(t));for(const t of u.r){if(t.length>75)m.push(k+" frase lunga");if(/\\?$/.test(t)&&!sceltaRisposta(t.toLowerCase()))m.push(k+" domanda senza risposta: "+t)}}return JSON.stringify(m)})()`));
 ok('testi a posto ('+await ev('Object.keys(CURIOSITA).length')+' giorni)',!r.length,r.join(' | '));await p.close()}
const prep=ev=>ev('fermaScena();B.testo=null;fum.classList.remove("su");if(PROP)lasciaDomanda();umore("normale");Object.assign(P,{pancia:80,energia:90,allegria:80,pulizia:90,fiori:90,favProssima:Date.now()+1e10,labProssimo:Date.now()+1e10});prossProposta=Date.now()+1e10;visitaDopo=Date.now()+1e10;B.fermo=0;B.x=B.tx=W/2;B.ultimoTocco=Date.now();0');
const attesa=async(ev,w,cond,sec)=>{for(let i=0;i<sec;i++){await ev('B.ultimoTocco=Date.now();if(PROP&&!/curios|importante/.test(B.testo||"")&&!curOggi()?.r.includes(B.testo)){lasciaDomanda();B.testo=null}0');await w(1000);if(await ev(cond))return true}return false};
for(const[giorno,atteso,foto]of[['2027-01-04','giornata mondiale del Braille','braille'],['2026-12-28','Ho scoperto','cinema'],['2027-01-21','abbracci','abbracci'],['2027-01-27','giorno importante','memoria']]){if(!fai(foto))continue;
 const{p,ev,w}=await nuova(giorno+'T15:00:00+01:00');await prep(ev);
 const v=await attesa(ev,w,'!!PROP&&/curios|importante/.test(B.testo||"")',60);p.setDefaultTimeout(4000);ok(giorno+': la propone',v&&(await ev('B.testo')).includes(atteso),await ev('B.testo'));if(foto==='memoria')ok('giorno serio: non fa festa',await ev('B.umore')==='normale');await w(500);
 if(FOTO)await p.screenshot({path:FOTO+'/'+foto+'-1.png'});
 await p.click('#p-si');await w(500);ok(giorno+': si apre il cartoncino',await ev('!tesEl.hidden'),await p.innerText('#te-testo'));if(FOTO)await p.screenshot({path:FOTO+'/'+foto+'-2.png'});
 await p.click('#te-ok');await prep(ev);const n=await ev('curOggi().r.length');const viste=[];
 for(let i=0;i<n;i++){await ev('curStato().pr=0;0');const s=await attesa(ev,w,'curOggi().r.includes(B.testo)',20);viste.push(await ev('B.testo'));if(i===0&&FOTO){await w(400);await p.screenshot({path:FOTO+'/'+foto+'-3.png'})}if(!s)break;await w(200);
  if(await ev('/\\?$/.test(B.testo||"")')){ok(giorno+': la domanda ha i bottoni',await ev('!!PROP'),await ev('pSi.textContent'));await p.click('#p-si');await w(600)}await prep(ev)}
 ok(giorno+': richiami tutti diversi',new Set(viste).size===n,viste.join(' / '));
 await ev('curStato().pr=0;0');ok(giorno+': poi basta',!(await attesa(ev,w,'curOggi().r.includes(B.testo)||!!PROP&&/curios/.test(B.testo||"")',15)));await p.close()}
if(fai('tranquillo')){const{p,ev,w}=await nuova('2027-01-04T15:00:00+01:00');await prep(ev);await ev('P.modo="tranquillo";curStato().pr=0;0');ok('tranquillo: non la propone',!(await attesa(ev,w,'!!PROP&&/curios/.test(B.testo||"")',15)));
 await ev('apri("parole");0');await w(400);if(FOTO)await p.screenshot({path:FOTO+'/tasto.png'});await p.click('#t-curioso');await w(500);ok('ma il tasto la apre',await ev('!tesEl.hidden&&pannello.hidden'));await p.click('#te-ok');
 for(const q of['Che giornata è oggi?','che giorno è?']){await prep(ev);await ev('apriDomanda();domIn.value='+JSON.stringify(q)+';chiedi();0');await w(1700);const t=await ev('B.testo');await w(2000);ok(q,/Braille/.test(t)||await ev('!tesEl.hidden'),t);await ev('tesEl.hidden=true;0')}
 await ev('mostraTesoro(0,1,"x");0');ok('il pacchetto usa ancora il suo cartoncino',(await p.innerText('#te-ok'))==='Che bello!');await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2027-01-27T15:00:00+01:00');await ev('mostraCuriosita();mostraTesoro(0,1,"x");0');ok('dopo un giorno serio il tasto torna normale',(await p.innerText('#te-ok'))==='Che bello!');await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2027-01-04T15:00:00+01:00');await ev('window.CURIOSITA={};0');await prep(ev);ok('giorno senza curiosità: niente proposta e niente tasto',!(await attesa(ev,w,'!!PROP&&/curios/.test(B.testo||"")',30))&&await ev('document.getElementById("t-curioso").hidden'));await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2026-12-31T23:59:50+01:00');await ev('mostraCuriosita();0');const a=await ev('curStato().v');await w(15000);ok('a mezzanotte cambia',a===1&&await ev('curStato().v===0&&curOggi().g==="Capodanno"'));await p.close()}
console.log(male?'NO: '+male+' prove sbagliate':'TUTTO OK')});
