// prova: guardaroba, casa arredata, Dadotl, foto, feste
const {chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.stack.slice(0,300)));await p.addInitScript(()=>{try{if(!localStorage.getItem('bebo-nome')){localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Luca')}}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.goto('http://localhost:8811/index.html');await p.waitForTimeout(1500);
const ferma=()=>p.evaluate(()=>{const m=__bebo.MONDO;m.prossMeteo=m.prossPosto=Date.now()+1e7;__bebo.B.prossima=Date.now()+1e7;__bebo.B.festaProva='';__bebo.B.etaProva=2;__bebo.P().bulloni=200});await ferma();await p.waitForTimeout(3000);
for(let i=0;i<8;i++)try{fs.unlinkSync(`/tmp/cr${i}.png`)}catch(e){}let n=0;const f=()=>p.screenshot({path:`/tmp/cr${n++}.png`});
await p.click('#schede [data-sez="cura"]');await p.waitForTimeout(300);await p.click('#c-vesti');await p.waitForTimeout(1500);await f();
const veste=async(fila,id)=>{await p.click(`#a-file [data-f=${fila}]`);await p.click(`#a-cose [data-p=${id}]`)};
for(const[o,v,k,t]of[['tondi','righe','papillon','cappellino'],['stella','tuta','arcobaleno','casco'],['cuore','tutu','fiori','fiocco'],['sole','mantello','medaglia','corona'],['pilota','spazio','cravatta',0]]){await veste('occhi',o);await veste('corpo',v);await veste('collo',k);if(t)await veste('testa',t);await p.waitForTimeout(900);await f()}
for(const v of['salopette','pigiama','maglione']){await veste('corpo',v);await p.waitForTimeout(700);await f()}
await p.click('#a-chiudi');await p.waitForTimeout(1500);console.log(await p.textContent('#fum'));await f();
await p.evaluate(()=>{const P=__bebo.P();P.posto='casa';for(const[d,x]of[['tappeto','tappeto'],['pianta','pianta'],['parete','poster'],['luci','luci'],['libreria','libreria'],['casa','acquario']]){P.premi.push(x);P.addosso[d]=x}P.vita.x={giocoso:6};__bebo.B.prossima=Date.now()+1e7;__bebo.B.tx=100});await p.waitForTimeout(9500);console.log(await p.textContent('#fum'));await f();
await p.click('#scatta');await p.waitForTimeout(900);console.log(await p.textContent('#toast'));
for(let i=0;i<4;i++){await p.waitForTimeout(6000);if(i%2)await f();console.log(await p.textContent('#fum'))}
await p.click('#schede [data-sez="cura"]');await p.waitForTimeout(300);await p.click('#c-diario');await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('.fotine').scrollIntoView({block:'center'}));await f();await p.click('.fotine button');await p.waitForTimeout(300);await f();await p.click('#fo-chiudi');
await p.evaluate(()=>{const P=__bebo.P();P.addosso={};P.posto='giardino'});await p.click('#pchiudi');
for(const x of['carnevale','pasqua','zucche','capodanno','comple']){await p.evaluate(x=>{__bebo.B.festaProva=x==='comple'?'':x;__bebo.B.compleProva=x==='comple'},x);await p.waitForTimeout(700);await f()}
console.log('foto KB',await p.evaluate(()=>Math.round(Object.entries(localStorage).filter(([k])=>k.startsWith('bebo-foto')).reduce((a,[,v])=>a+v.length,0)/1024)));console.log(n);await b.close()})()
