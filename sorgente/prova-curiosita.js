// uso: node prova-curiosita.js PORTA [altro|braille|cinema|abbracci|memoria|apertura|seconda|tranquillo] (senza parte: tutte)
// prova: la curiosita' del giorno (testi, comparsa alla prima apertura, attesa, richiami, modalita' tranquilla, giorno senza curiosita')
const lib=require('./prova-base.js');lib(+process.argv[2]||8918,async({nuova})=>{let male=0;const ok=(n,x,d)=>{if(!x)male++;console.log(x?'OK  ':'NO  ',n,d??'')};
const FOTO=process.env.FOTO,SOLO=process.argv[3];const fai=x=>!SOLO||SOLO===x;
if(fai('altro')){const{p,ev}=await nuova('2026-12-27T15:00:00+01:00');
 const r=JSON.parse(await ev(`(()=>{const m=[];for(const[k,u]of Object.entries(CURIOSITA)){const[a,b]=k.split("-").map(Number),d=new Date(2028,a-1,b);if(d.getMonth()!==a-1||d.getDate()!==b)m.push(k+" data");if(!u.e||!u.n||!u.t)m.push(k+" manca un campo");if(u.t.length>190)m.push(k+" lungo "+u.t.length);
 for(const t of u.r){if(italiano(t)!==t)m.push(k+" tradotto: "+italiano(t));if(t.length>75)m.push(k+" frase lunga");if(/\\?$/.test(t)&&!sceltaRisposta(t.toLowerCase()))m.push(k+" domanda senza risposta: "+t)}}return JSON.stringify(m)})()`));
 ok('testi a posto ('+await ev('Object.keys(CURIOSITA).length')+' giorni)',!r.length,r.join(' | '));await p.close()}
const prep=ev=>ev('fermaScena();B.testo=null;fum.classList.remove("su");if(PROP)lasciaDomanda();umore("normale");Object.assign(P,{pancia:80,energia:90,allegria:80,pulizia:90,fiori:90,favProssima:Date.now()+1e10,labProssimo:Date.now()+1e10});prossProposta=Date.now()+1e10;visitaDopo=Date.now()+1e10;B.fermo=0;B.x=B.tx=W/2;B.ultimoTocco=Date.now();0');
const attesa=async(ev,w,cond,sec)=>{for(let i=0;i<sec;i++){await ev('B.ultimoTocco=Date.now();if(PROP&&!curOggi()?.r.includes(B.testo)){lasciaDomanda();B.testo=null}0');await w(1000);if(await ev(cond))return true}return false};
const aperta='!!B.curio&&!tesEl.hidden';
/* riapre l'app come farebbe il bambino: pagina nuova, stessa memoria */
const riapri=async(p,w,ms)=>{await p.evaluate(()=>__ev('salva();0'));await p.reload();await w(ms)};
for(const[giorno,atteso,foto]of[['2027-01-04','giornata mondiale del Braille','braille'],['2026-12-28','fratelli Lumière','cinema'],['2027-01-21','abbracci','abbracci'],['2027-01-27','hanno sofferto','memoria']]){if(!fai(foto))continue;
 const{p,ev,w}=await nuova(giorno+'T15:00:00+01:00',true);p.setDefaultTimeout(4000);await ev('P.curio=null;B.curio=false;tesEl.hidden=true;0');await riapri(p,w,3500);
 ok(giorno+': compare da sola',await ev(aperta)&&(await p.innerText('#te-testo')).includes(atteso),await p.innerText('#te-testo'));if(foto==='memoria')ok('giorno serio: non fa festa',await ev('B.umore')==='normale');
 if(FOTO)await p.screenshot({path:FOTO+'/'+foto+'-1.png'});
 await p.click('#te-ok');await w(1500);ok(giorno+': poi saluta',/^Niltze/.test(await ev('B.testo||""')),await ev('B.testo'));await prep(ev);const n=await ev('curOggi().r.length');const viste=[];
 for(let i=0;i<n;i++){await ev('curStato().pr=0;0');const s=await attesa(ev,w,'curOggi().r.includes(B.testo)',20);viste.push(await ev('B.testo'));if(i===0&&FOTO){await w(400);await p.screenshot({path:FOTO+'/'+foto+'-2.png'})}if(!s)break;await w(200);
  if(await ev('/\\?$/.test(B.testo||"")')){ok(giorno+': la domanda ha i bottoni',await ev('!!PROP'),await ev('pSi.textContent'));await p.click('#p-si');await w(600)}await prep(ev)}
 ok(giorno+': richiami tutti diversi',new Set(viste).size===n,viste.join(' / '));
 await ev('curStato().pr=0;0');ok(giorno+': poi basta',!(await attesa(ev,w,'curOggi().r.includes(B.testo)||'+aperta,15)));await p.close()}
if(fai('apertura')){const{p,ev,w}=await nuova('2027-01-04T15:00:00+01:00',true);p.setDefaultTimeout(4000);
 await ev('P.curio=null;B.curio=false;tesEl.hidden=true;0');await riapri(p,w,3500);ok('prima apertura: compare',await ev(aperta));
 await p.mouse.click(8,300);ok('un tocco fuori non la chiude',await ev(aperta));
 const strane=[];for(let i=0;i<18;i++){await ev('B.ultimoTocco=Date.now();fumetto("Prova!",3);frase("Prova!",true);proponiCosa("Prova?",()=>{});0');await w(10000);const s=await ev('('+aperta+')+"|"+(B.testo||"")+"|"+!!PROP+"|"+(B.att?B.att.tipo:"")');if(s!=='true||false|')strane.push(s)}
 ok('dopo 3 minuti è ancora lì e BeBotl ha aspettato',!strane.length,strane.join(' '));
 await riapri(p,w,3500);ok('app chiusa senza leggerla: ricompare',await ev(aperta));
 await p.click('#te-ok');await w(1500);ok('chiusa',await ev('tesEl.hidden&&!B.curio&&curStato().v===1'));ok('dopo BeBotl riparte',await ev('B.prossima-Date.now()<60000&&!!B.testo'));
 await riapri(p,w,8000);ok('seconda apertura: non ricompare',await ev('!B.curio&&tesEl.hidden'));ok('e saluta subito',/^Niltze/.test(await ev('B.testo||""')),await ev('B.testo'));
 // app rimasta aperta con una domanda in sospeso: il giorno dopo ricompare
 await ev('P.curio={g:oggiN()-1,v:1,r:[],pr:0};document.dispatchEvent(new Event("visibilitychange"));0');await w(2500);ok('il giorno dopo, tornando sull\'app, ricompare',await ev(aperta));await p.click('#te-ok');
 // di notte dorme: la curiosita' compare e lui resta addormentato
 await ev('P.curio=null;if(PROP)lasciaDomanda();fum.classList.remove("su");B.testo=null;nanna(true);0');await w(15000);await ev('B.curio=false;tesEl.hidden=true;P.curio=null;0');await riapri(p,w,5000);const o=await ev('('+aperta+')+" "+!!P.nanna');ok('se dorme compare senza svegliarlo',o==='true true',o+' '+await ev('JSON.stringify([B.testo,!!PROP,!!PORTA,!!VIA,!!dialoghiAperti()])'));await p.click('#te-ok');await w(1500);ok('e dopo dorme ancora',await ev('!!P.nanna'));await p.close()}
if(fai('seconda')){const{p,ev,w}=await nuova('2027-01-04T10:00:00+01:00');p.setDefaultTimeout(4000);const rile='!!PROP&&/rileggiamo/.test(B.testo||"")';
 await ev('P.curio=null;mostraCuriosita();0');await p.click('#te-ok');const ore=await ev('(curStato().d-Date.now())/36e5');ok('la seconda volta è dopo 4 ore',Math.abs(ore-4)<.1,ore);await prep(ev);await ev('curStato().r=[0,1,2];0');
 const cerca=async sec=>{for(let i=0;i<sec;i++){await ev('B.ultimoTocco=Date.now();if(PROP&&!/rileggiamo/.test(B.testo||"")){lasciaDomanda();B.testo=null}0');await w(1000);if(await ev(rile))return true}return false};
 ok('prima delle 4 ore non la ripropone',!(await cerca(20)));await ev('curStato().d=Date.now();gioca("bolle");0');await w(500);const g=await ev('!!B.gioco');const nel=await cerca(8);ok('durante un gioco aspetta',g&&!nel);await ev('B.gioco=null;0');await prep(ev);
 ok('poi la ripropone',await cerca(60),await ev('B.testo'));if(FOTO)await p.screenshot({path:FOTO+'/seconda.png'});await p.click('#p-si');await w(400);ok('con Sì si riapre',await ev(aperta));await p.click('#te-ok');await prep(ev);ok('mai una terza volta',!(await cerca(40)));await p.close()}
if(fai('tranquillo')){const{p,ev,w}=await nuova('2027-01-04T15:00:00+01:00');await prep(ev);await ev('P.modo="tranquillo";curStato().pr=0;0');ok('tranquillo: niente frasi',!(await attesa(ev,w,'curOggi().r.includes(B.testo)',15)));
 await ev('apri("parole");0');await w(400);if(FOTO)await p.screenshot({path:FOTO+'/tasto.png'});await p.click('#t-curioso');await w(500);ok('ma il tasto la apre',await ev('!tesEl.hidden&&pannello.hidden'));await p.click('#te-ok');
 for(const q of['Che giornata è oggi?','che giorno è?']){await prep(ev);await ev('apriDomanda();domIn.value='+JSON.stringify(q)+';chiedi();0');await w(1700);const t=await ev('B.testo');await w(2000);const c=await ev(aperta);ok(q,/Braille/.test(t)||c,t);if(c)await p.click('#te-ok')}
 await ev('mostraTesoro(0,1,"x");0');ok('il pacchetto usa ancora il suo cartoncino',(await p.innerText('#te-ok'))==='Che bello!');await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2027-01-27T15:00:00+01:00');await ev('mostraCuriosita();0');await p.click('#te-ok');await ev('mostraTesoro(0,1,"x");0');ok('dopo un giorno serio il tasto torna normale',(await p.innerText('#te-ok'))==='Che bello!');await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2027-01-04T15:00:00+01:00',true);await ev('window.CURIOSITA={};B.curio=false;tesEl.hidden=true;P.curio=null;0');await prep(ev);ok('giorno senza curiosità: niente cartoncino e niente tasto',!(await attesa(ev,w,aperta,20))&&await ev('document.getElementById("t-curioso").hidden'));await p.close()}
if(fai('altro')){const{p,ev,w}=await nuova('2026-12-31T23:59:50+01:00');const a=await ev('curStato().v');await w(15000);ok('a mezzanotte cambia',a===1&&await ev('curStato().v===0&&curOggi().g==="Capodanno"'));await p.close()}
console.log(male?'NO: '+male+' prove sbagliate':'TUTTO OK')});
