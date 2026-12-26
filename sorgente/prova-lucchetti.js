// Favole da sbloccare: tre aperte da subito, un gioco vinto o un esame superato apre un libro a scelta, chi aveva gia' l'app non perde niente
const ok=(n,x)=>{console.log(x?'ok  ':'NO  ',n);if(!x)process.exitCode=1};const F=process.env.FOTO||'/tmp';
require('./prova-base.js')(8932,async({nuova})=>{
const vai=async({p,ev,w})=>{await ev('B.testo=null;fermaScena();apriFavole();0');await p.waitForSelector('#favole iframe');const f=await(await p.$('#favole iframe')).contentFrame();await f.waitForSelector('#libri a');await w(500);return f};
const conta=f=>f.evaluate(()=>[document.querySelectorAll('#libri a').length,document.querySelectorAll('#chiusi a').length,document.querySelector('#avviso').hidden]);
const quieto='fermaScena();B.testo=null;fum.classList.remove("su");umore("normale");B.ultimoTocco=Date.now();favDaDireDopo=0;0';
// 1. bimbo nuovo
let A=await nuova(),{p,c,ev,w}=A;let f=await vai(A);
ok('bimbo nuovo: 3 aperti e gli altri chiusi',(await conta(f)).join()=='3,27,true');ok('FAV_TOT come testi.js',await f.evaluate(()=>TESTI.length)==await ev('FAV_TOT'));await p.screenshot({path:F+'/lucc-1.png'});
await f.evaluate(()=>{location.hash='favola-9'});await w(300);ok('un libro chiuso non si apre dall\'indirizzo',await f.evaluate(()=>document.querySelector('main').hidden));await f.evaluate(()=>{location.hash=''});await w(200);
await f.click('#chiusi a:nth-child(2)');await w(300);await p.screenshot({path:F+'/lucc-2.png'});ok('senza premio propone di giocare: '+await f.textContent('#c-tasti'),(await f.$$('#c-tasti button')).length==3);
await f.click('#c-tasti button:nth-child(3)');ok('Dopo chiude il cartello',await f.evaluate(()=>document.querySelector('#cartello').hidden));
await f.click('#chiusi a:nth-child(2)');await f.click('#c-tasti button:nth-child(1)');await w(700);ok('Faccio un gioco: parte '+await ev('B.gioco&&B.gioco.tipo'),await ev('!!B.gioco&&!FAVOLE'));
await ev('B.gioco.punti=1;fineGioco();0');ok('gioco non vinto: niente libro',!await ev('P.favPremi'));
f=await vai(A);await f.click('#chiusi a:nth-child(2)');await f.click('#c-tasti button:nth-child(2)');await w(700);ok('Faccio un esame: ne parte uno',await ev('[quizEl,calcEl,formeEl,riciEl].filter(x=>!x.hidden).length==1'));
await ev('quizEl.hidden=calcEl.hidden=formeEl.hidden=riciEl.hidden=true;0');
// 2. si vince davvero, rispondendo ai conti
await ev('apriCalcoli();0');await p.click('#calc button[data-l="0"]');for(let i=0;i<5;i++){await w(150);await p.click(`#calc button[data-r="${await ev('KC.q.r')}"]`);await w(2300)}
ok('esame superato: un libro vinto',await ev('P.favPremi')==1);ok('il bottone lo dice',/hai vinto/.test(await p.textContent('#t-favola')));
await ev(quieto);await w(900);ok('lo propone: '+await ev('PROP&&PROP[0]'),/Scegliamo il libro/.test(await ev('PROP?PROP[0]:""')));await p.screenshot({path:F+'/lucc-3.png'});
await p.click('#p-si');await p.waitForSelector('#favole iframe');f=await(await p.$('#favole iframe')).contentFrame();await f.waitForSelector('#libri a');await w(900);ok('scaffale con avviso',(await conta(f)).join()=='3,27,false');await p.screenshot({path:F+'/lucc-4.png'});
await f.click('#chiusi a[data-n="6"]');await w(200);await p.screenshot({path:F+'/lucc-5.png'});await f.click('#c-tasti button:nth-child(2)');ok('puo\' cambiare idea',await ev('P.favPremi')==1);
await f.click('#chiusi a[data-n="6"]');await f.click('#c-tasti button:nth-child(1)');await w(450);await p.screenshot({path:F+'/lucc-6.png'});await w(1900);
ok('il libro scelto si apre',f.url().endsWith('#favola-7')&&await f.isVisible('#leggitu'));await p.screenshot({path:F+'/lucc-7.png'});await f.click('#torna');await w(200);ok('4 aperti, premio speso',(await conta(f)).join()=='4,26,true'&&await ev('P.favPremi')==0);await f.click('#esci');await w(300);
await p.reload();await w(2500);ok('dopo aver chiuso l\'app resta aperto',(await ev('P.favLibri')).includes(7));
// 3. gli altri giochi e le soglie
const vince=async(n,x,si)=>{await ev('P.favPremi=0;0');await ev(x+';0');ok(n,(await ev('P.favPremi||0'))==(si?1:0))};
for(const[t,n]of[['bolle',5],['stelle',5],['palleggi',5],['frutta',5],['cucu',3],['colori',4]])for(const d of[0,1])await vince(`${t} ${n-d}: ${d?'no':'vinto'}`,`avviaGioco("${t}");B.gioco.punti=${n-d};fineGioco()`,!d);
await vince('forme 3 su 5','FO={l:0,ok:3};fineForme()',1);await vince('forme 2 su 5','FO={l:0,ok:2};fineForme()',0);await vince('inglese 3 su 5','Q={l:0,ok:3};fineQuiz()',1);await vince('inglese 2 su 5','Q={l:0,ok:2};fineQuiz()',0);await vince('differenziata 4 su 6','RC={ok:4};fineRiciclo()',1);await vince('differenziata 3 su 6','RC={ok:3};fineRiciclo()',0);
// 4. a voce e da solo pesca solo tra gli aperti
ok('pesca solo tra gli aperti',await ev('Array.from({length:200},prossimaFavola).every(n=>P.favLibri.includes(n))'));
await ev('P.favPremi=0;P.favLibri=Array.from({length:30},(_,i)=>i+1);vinciFavola();0');ok('tutti aperti: niente da vincere',await ev('P.favPremi')==0);f=await vai(A);ok('tutti aperti: scaffale semplice',(await conta(f)).join()=='30,0,true');await p.screenshot({path:F+'/lucc-8.png'});
// 5. capitoli in ordine
await ev('P.favLibri=[1,2,3];P.favPremi=2;0');await f.evaluate(()=>{TESTI[10].cap={s:'x',n:1,di:2};TESTI[11].cap={s:'x',n:2,di:2};location.hash='favola-1'});await w(300);await f.click('#torna');await w(300);
await f.click('#chiusi a[data-n="11"]');ok('capitolo 2 dopo l\'1: '+await f.textContent('#c-testo'),/capitolo 1/.test(await f.textContent('#c-testo')));await f.click('#c-tasti button');
await f.click('#chiusi a[data-n="10"]');await f.click('#c-tasti button');await w(1700);await f.click('#torna');await w(200);await f.click('#chiusi a[data-n="11"]');ok('poi si puo\' aprire il 2',/^Apro/.test(await f.textContent('#c-testo')));
// 6. chi aveva gia' l'app (110): tiene libri aperti, parole e progressi; anche gli altri nomi
const V=await nuova();await V.ev('cambioNome=true;0');await V.p.evaluate(()=>{const P=JSON.parse(localStorage.getItem('bebo-cura-v1'));delete P.favLibri;delete P.favPremi;P.bulloni=37;P.provaParole=['ciao'];localStorage.clear();localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Luca');localStorage.setItem('bebo-cura-v1',JSON.stringify(P));localStorage.setItem('bebo-profili',JSON.stringify({Mia:{pancia:50,bulloni:9}}));localStorage.setItem('bebo-favole','[5,30,2]')});
await V.p.reload();await V.w(2500);const s=JSON.parse(await V.ev('JSON.stringify([P.favLibri,P.bulloni,P.provaParole,leggiProfili().Mia])'));
ok('gia\' lette restano aperte: '+s[0],[...s[0]].sort((a,b)=>a-b).join()=='1,2,3,5,30');ok('bulloni e parole intatti',s[1]==37&&s[2][0]=='ciao');ok('anche l\'altro nome',s[3].favLibri.includes(30)&&s[3].bulloni==9);
await V.ev('cambiaChi("Leo");0');await V.w(3000);ok('un nome nuovo parte da tre',(await V.ev('P.favLibri')).join()=='1,2,3');
await V.ev('cambiaChi("Luca");0');await V.w(3000);const u=JSON.parse(await V.ev('JSON.stringify([NOME,P.favLibri,P.bulloni])'));ok('tornando, Luca ha i suoi: '+u.join(' '),u[1].length==5&&u[2]==37)});
