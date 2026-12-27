// uso: node prova-togli.js PORTA [feste|capi|altri]; FOTO=cartella salva le immagini
// prova: nel guardaroba si toglie tutto, anche quello che BeBotl si mette da solo, e non torna da solo
const lib=require('./prova-base.js');const F=process.env.FOTO,Q=process.argv[3],fa=x=>!Q||Q===x;lib(+process.argv[2]||8918,async({nuova})=>{let male=0;const ok=(n,x)=>{if(!x)male++;console.log(x?'OK':'NO',n)};
const apri=async(p,ev,f)=>{await ev('apriArmadio();0');await p.click(`#a-file [data-f=${f}]`)},foto=async(p,n)=>{if(F)await p.screenshot({path:`${F}/${n}.png`})};
// cappello delle feste messo da BeBotl da solo
if(fa('feste'))for(const[nome,ora]of[['27 dicembre','2026-12-27T13:00:00+01:00'],['Befana','2027-01-06T13:00:00+01:00']]){const{p,ev,w}=await nuova(ora);await ev('P.festaSi=false;P.noFesta=false;MONDO.festaFino=Date.now()+90000;MONDO.festaProssima=Date.now()+1e6;0');
await apri(p,ev,'testa');await w(500);const t=()=>p.textContent('#a-cose [data-x=festa] small');ok(nome+': col cappello in testa si legge Togli',await t()==='Togli');await foto(p,'feste-prima-'+ora.slice(0,10));
await p.click('#a-cose [data-x=festa]');await w(500);ok(nome+': al primo tocco si toglie',await t()==='Metti'&&await ev('P.noFesta&&!suDaSolo(DASOLO[0])'));await foto(p,'feste-dopo-'+ora.slice(0,10));
await ev('chiudiArmadio();0');await ev('MONDO.festaProssima=1;0');for(let i=0;i<4;i++){await p.clock.fastForward(150000);await w(3500)}ok(nome+': dopo dieci minuti non e\' tornato',await ev('!suDaSolo(DASOLO[0])&&!(MONDO.festaFino>0)'));
await apri(p,ev,'testa');await p.click('#a-cose [data-x=festa]');ok(nome+': si puo\' rimettere',await ev('suDaSolo(DASOLO[0])'));
await p.click('#a-cose [data-p=cappellino]');await p.click('#a-cose [data-p=cappellino]');ok(nome+': tolto il cappellino, testa libera',await ev('!addosso("testa")&&!suDaSolo(DASOLO[0])'));await p.close()}
// ogni capo si mette e si toglie; Togli tutto
if(fa('capi')){const{p,ev,w}=await nuova('2026-12-27T13:00:00+01:00');const capi=await ev('missione();P.premi=PREMI.map(x=>x[0]);PREMI.filter(x=>["testa","occhi","corpo","collo","colore"].includes(x[4])).map(x=>[x[0],x[4]])');let b=0;
for(const[id,d]of capi){await apri(p,ev,d);await p.click(`#a-cose [data-p=${id}]`);const su=await ev(`addosso("${d}")==="${id}"`);await p.click(`#a-cose [data-p=${id}]`);if(su&&await ev(`!addosso("${d}")`))b++;else console.log('  male',id)}ok(`capi che si mettono e si tolgono ${b}/${capi.length}`,b===capi.length);
await ev('B.etaProva=4;P.noFesta=P.noCinta=P.noMed=false;P.festaSi=false;P.addosso.testa="mago";P.addosso.occhi="stella";P.addosso.corpo="mantello";P.addosso.collo="papillon";disegnaArmadio();0');await w(500);await foto(p,'tutto-prima');
await p.click('#a-nudo');await w(500);await foto(p,'tutto-dopo');ok('Togli tutto: non resta niente',await ev('!vestitoOra()')&&await p.isDisabled('#a-nudo'));
await ev('salva();0');ok('Togli tutto: resta salvato',await p.evaluate(()=>{const x=JSON.parse(localStorage.getItem('bebo-cura-v1'));return!x.addosso.testa&&!x.addosso.corpo&&x.noFesta&&x.noCinta&&x.noMed&&x.noSole}));
for(const[f,x]of[['corpo','cinta'],['collo','cuorino']]){await p.click(`#a-file [data-f=${f}]`);await p.click(`#a-cose [data-x=${x}]`);ok(x+': si rimette',await ev(`suDaSolo(DASOLO.find(x=>x[0]==="${x}"))`));await p.click(`#a-cose [data-x=${x}]`);ok(x+': si toglie',!await ev(`suDaSolo(DASOLO.find(x=>x[0]==="${x}"))`))}
await ev('B.etaProva=2;P.noSegno=false;P.addosso.corpo="mantello";0');await apri(p,ev,'collo');await p.click('#a-cose [data-x=segno]');ok('sciarpina: si mette',await ev('suDaSolo(DASOLO[3])'));await p.click('#a-cose [data-x=segno]');ok('sciarpina: si toglie',!await ev('suDaSolo(DASOLO[3])'));await p.close()}
// carnevale e sole
if(fa('altri'))for(const[nome,ora,i,pre]of[['mascherina','2027-02-09T13:00:00+01:00',1,'0'],['occhiali per il sole','2026-07-10T13:00:00+02:00',2,'P.posto="mare";MONDO.meteo="sereno";0']]){const{p,ev,w}=await nuova(ora);await ev(pre);const x=await ev(`DASOLO[${i}][0]`);ok(nome+': compare',await ev(`suDaSolo(DASOLO[${i}])`));await apri(p,ev,'occhi');await w(300);await foto(p,x+'-prima');await p.click(`#a-cose [data-x=${x}]`);await w(300);await foto(p,x+'-dopo');ok(nome+': si toglie',!await ev(`suDaSolo(DASOLO[${i}])`));await p.close()}
console.log(male?'NO: '+male+' casi sbagliati':'TUTTO OK')});
