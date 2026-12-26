// Favole da sbloccare: tre aperte da subito, un gioco vinto o un esame superato apre un libro a scelta, chi aveva gia' l'app non perde niente
const ok=(n,x)=>{console.log(x?'ok  ':'NO  ',n);if(!x)process.exitCode=1};const F=process.env.FOTO||'/tmp';
require('./prova-base.js')(8932,async({nuova})=>{
const vai=async({p,ev,w})=>{await ev('B.testo=null;fermaScena();apriFavole();0');await p.waitForSelector('#favole iframe');const f=await(await p.$('#favole iframe')).contentFrame();await f.waitForSelector('#libri a');await w(500);return f};
const conta=f=>f.evaluate(()=>[document.querySelectorAll('#libri a').length,document.querySelectorAll('#chiusi a').length,document.querySelector('#avviso').hidden]);
const quieto='fermaScena();B.testo=null;fum.classList.remove("su");umore("normale");B.ultimoTocco=Date.now();favDaDireDopo=0;0';
// 1. bimbo nuovo
let A=await nuova(),{p,c,ev,w}=A;let f=await vai(A);
ok('bimbo nuovo: 3 aperti e gli altri chiusi',(await conta(f)).join()=='3,8,true');ok('FAV_TOT come testi.js',await f.evaluate(()=>TESTI.length)==await ev('FAV_TOT'));await p.screenshot({path:F+'/lucc-1.png'});
await f.evaluate(()=>{location.hash='favola-35'});await w(300);ok('un libro chiuso non si apre dall\'indirizzo',await f.evaluate(()=>document.querySelector('main').hidden));await f.evaluate(()=>{location.hash=''});await w(200);
await f.click('#chiusi a:nth-child(1)');await w(300);await p.screenshot({path:F+'/lucc-2.png'});ok('senza premio propone di giocare: '+await f.textContent('#c-tasti'),(await f.$$('#c-tasti button')).length==3);
await f.click('#c-tasti button:nth-child(3)');ok('Dopo chiude il cartello',await f.evaluate(()=>document.querySelector('#cartello').hidden));
await f.click('#chiusi a:nth-child(1)');await f.click('#c-tasti button:nth-child(1)');await w(700);ok('Faccio un gioco: parte '+await ev('B.gioco&&B.gioco.tipo'),await ev('!!B.gioco&&!FAVOLE'));
await ev('B.gioco.punti=1;fineGioco();0');ok('gioco non vinto: niente libro',!await ev('P.favPremi'));
f=await vai(A);await f.click('#chiusi a:nth-child(1)');await f.click('#c-tasti button:nth-child(2)');await w(700);ok('Faccio un esame: ne parte uno',await ev('[quizEl,calcEl,formeEl,riciEl].filter(x=>!x.hidden).length==1'));
await ev('quizEl.hidden=calcEl.hidden=formeEl.hidden=riciEl.hidden=true;0');
// 2. si vince davvero, rispondendo ai conti
await ev('apriCalcoli();0');await p.click('#calc button[data-l="0"]');for(let i=0;i<5;i++){await w(150);await p.click(`#calc button[data-r="${await ev('KC.q.r')}"]`);await w(2300)}
ok('esame superato: un libro vinto',await ev('P.favPremi')==1);ok('il bottone lo dice',/hai vinto/.test(await p.textContent('#t-favola')));
await ev(quieto);await w(900);ok('lo propone: '+await ev('PROP&&PROP[0]'),/Scegliamo il libro/.test(await ev('PROP?PROP[0]:""')));await p.screenshot({path:F+'/lucc-3.png'});
await p.click('#p-si');await p.waitForSelector('#favole iframe');f=await(await p.$('#favole iframe')).contentFrame();await f.waitForSelector('#libri a');await w(900);ok('scaffale con avviso',(await conta(f)).join()=='3,8,false');await p.screenshot({path:F+'/lucc-4.png'});
await f.click('#chiusi a[data-n="33"]');await w(200);await p.screenshot({path:F+'/lucc-5.png'});await f.click('#c-tasti button:nth-child(2)');ok('puo\' cambiare idea',await ev('P.favPremi')==1);
await f.click('#chiusi a[data-n="33"]');await f.click('#c-tasti button:nth-child(1)');await w(450);await p.screenshot({path:F+'/lucc-6.png'});await w(1900);
ok('il libro scelto si apre',f.url().endsWith('#favola-34')&&await f.isVisible('#leggitu'));await p.screenshot({path:F+'/lucc-7.png'});await f.click('#torna');await w(200);ok('4 aperti, premio speso',(await conta(f)).join()=='4,7,true'&&await ev('P.favPremi')==0);await f.click('#esci');await w(300);
await p.reload();await w(2500);ok('dopo aver chiuso l\'app resta aperto',(await ev('P.favLibri')).includes(34));
// 3. gli altri giochi e le soglie
const vince=async(n,x,si)=>{await ev('P.favPremi=0;0');await ev(x+';0');ok(n,(await ev('P.favPremi||0'))==(si?1:0))};
for(const[t,n]of[['bolle',5],['stelle',5],['palleggi',5],['frutta',5],['cucu',3],['colori',4]])for(const d of[0,1])await vince(`${t} ${n-d}: ${d?'no':'vinto'}`,`avviaGioco("${t}");B.gioco.punti=${n-d};fineGioco()`,!d);
await vince('forme 3 su 5','FO={l:0,ok:3};fineForme()',1);await vince('forme 2 su 5','FO={l:0,ok:2};fineForme()',0);await vince('inglese 3 su 5','Q={l:0,ok:3};fineQuiz()',1);await vince('inglese 2 su 5','Q={l:0,ok:2};fineQuiz()',0);await vince('differenziata 4 su 6','RC={ok:4};fineRiciclo()',1);await vince('differenziata 3 su 6','RC={ok:3};fineRiciclo()',0);
// 4. a voce e da solo pesca solo tra gli aperti
ok('pesca solo tra gli aperti',await ev('Array.from({length:200},prossimaFavola).every(n=>P.favLibri.includes(n)&&!FAV_VIA.includes(n))'));
ok('non comincia da un capitolo avanzato',await ev('{const v=P.favLibri;P.favLibri=[1,2,3,31,32,33,34];const l=localStorage.getItem("bebo-favole");localStorage.setItem("bebo-favole","[31,32]");const a=Array.from({length:50},prossimaFavola).every(n=>n==33);localStorage.setItem("bebo-favole","[31,32,33]");const b=Array.from({length:50},prossimaFavola).every(n=>n==34);localStorage.setItem("bebo-favole",l||"[]");P.favLibri=v;a&&b}'));
ok('le favole tolte non si vincono',await ev('{P.favPremi=1;P.favLibri=[31,32,33];const x=apriLibroVinto(2);P.favPremi=0;!x}'));
await ev('P.favPremi=0;P.favLibri=Array.from({length:FAV_TOT},(_,i)=>i+1);vinciFavola();0');ok('tutti aperti: niente da vincere',await ev('P.favPremi')==0);f=await vai(A);ok('tutti aperti: scaffale semplice',(await conta(f)).join()=='11,0,true');await p.screenshot({path:F+'/lucc-8.png'});
await ev('P.favPremi=3;scriviFavBottone();favDaDire=true;0');await f.click('#esci');await w(300);await ev(quieto);await w(900);ok('premi avanzati e niente da aprire: non lo propone',!await ev('PROP&&/Scegliamo/.test(PROP[0])')&&!/hai vinto/.test(await p.textContent('#t-favola')));await ev('if(PROP)chiudiProposta(0);0');
// 5. capitoli in ordine
await ev('P.favLibri=[31,32,33];P.favPremi=2;0');f=await vai(A);await f.evaluate(()=>{location.hash='favola-31'});await w(300);await f.click('#torna');await w(300);
await f.click('#chiusi a[data-n="34"]');ok('capitolo 3 dopo il 2: '+await f.textContent('#c-testo'),/capitolo 2/.test(await f.textContent('#c-testo')));await f.click('#c-tasti button');
await f.click('#chiusi a[data-n="33"]');await f.click('#c-tasti button');await w(1700);await f.click('#torna');await w(200);await f.click('#chiusi a[data-n="34"]');ok('poi si puo\' aprire il 3',/^Apro/.test(await f.textContent('#c-testo')));
// 6. chi aveva gia' l'app (110): tiene libri aperti, parole e progressi; anche gli altri nomi
const V=await nuova();await V.ev('cambioNome=true;0');await V.p.evaluate(()=>{const P=JSON.parse(localStorage.getItem('bebo-cura-v1'));delete P.favLibri;delete P.favPremi;P.bulloni=37;P.provaParole=['ciao'];localStorage.clear();localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Luca');localStorage.setItem('bebo-cura-v1',JSON.stringify(P));localStorage.setItem('bebo-profili',JSON.stringify({Mia:{pancia:50,bulloni:9}}));localStorage.setItem('bebo-favole','[5,30,2]')});
await V.p.reload();await V.w(2500);const s=JSON.parse(await V.ev('JSON.stringify([P.favLibri,P.bulloni,P.provaParole,leggiProfili().Mia])'));
ok('gia\' lette restano aperte: '+s[0],[...s[0]].sort((a,b)=>a-b).join()=='2,5,30,31,32,33');ok('bulloni e parole intatti',s[1]==37&&s[2][0]=='ciao');ok('anche l\'altro nome',s[3].favLibri.includes(30)&&s[3].bulloni==9);
await V.ev('cambiaChi("Leo");0');await V.w(3000);ok('un nome nuovo parte da tre',(await V.ev('P.favLibri')).join()=='31,32,33');
await V.ev('cambiaChi("Luca");0');await V.w(3000);const u=JSON.parse(await V.ev('JSON.stringify([NOME,P.favLibri,P.bulloni])'));ok('tornando, Luca ha i suoi: '+u.join(' '),u[1].length==6&&u[2]==37);
// 7. chi viene dalla 112: le favole tolte spariscono, le tre fiabe nuove si aprono, i libri e i premi restano
const N=await nuova();await N.ev('cambioNome=true;0');await N.p.evaluate(()=>{const P=JSON.parse(localStorage.getItem('bebo-cura-v1'));P.favLibri=[1,2,3,7];P.favPremi=1;delete P.favResi;localStorage.setItem('bebo-cura-v1',JSON.stringify(P));localStorage.setItem('bebo-lucchetti','1');localStorage.setItem('bebo-profili',JSON.stringify({Mia:{pancia:50,bulloni:9,favLibri:[1,2,3,12],favPremi:2}}))});
await N.p.reload();await N.w(2500);f=await vai(N);const vis=await f.evaluate(()=>[...document.querySelectorAll('#libri a')].map(a=>a.hash.slice(8)).sort((a,b)=>a-b).join());ok('dalla 112 vede aperti: '+vis,vis=='31,32,33');ok('dalla 112 il premio resta, e il libro 7 tolto ne vale uno',await N.ev('P.favPremi')==2);
ok('le tolte non si vedono',await f.evaluate(()=>[...document.querySelectorAll('.libri a')].every(a=>+a.hash.slice(8)>30)));await N.p.screenshot({path:F+'/lucc-9.png'});
await f.evaluate(()=>{location.hash='favola-2'});await N.w(300);ok('una tolta non si apre dall\'indirizzo',await f.evaluate(()=>document.querySelector('main').hidden));await f.evaluate(()=>{location.hash=''});await f.click('#esci');
await N.ev('cambiaChi("Mia");0');await N.w(3000);const mi=JSON.parse(await N.ev('JSON.stringify([P.favLibri,P.favPremi])'));ok('anche l\'altro nome le riceve: '+mi.join(' '),[12,31,32,33].every(n=>mi[0].includes(n))&&mi[1]==3)});
