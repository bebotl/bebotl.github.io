// prova: impostazioni a gruppi, suoni, nomi, vocabolario a gruppi, testata che ci sta
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,h] of [[390,844],[360,640],[1100,760]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(e.message));await p.route(/googleapis|gstatic/,r=>r.abort());
await p.addInitScript(()=>{if(!localStorage.getItem('bebo-nome')){localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Bedo');localStorage.setItem('bebo-profili','{"Sara":{}}')}});
await p.goto('http://localhost:8811/index.html');await p.waitForTimeout(1500);const vis=s=>p.isVisible(s),N=w+'_'+h;
await p.click('#imp');await p.waitForTimeout(300);await p.screenshot({path:`/tmp/im_${N}_0.png`});
const over=await p.evaluate(()=>{const h=document.querySelector('header'),e=document.getElementById('pannello');return [h.scrollWidth>innerWidth,h.offsetHeight,e.scrollHeight+'/'+e.clientHeight,e.scrollWidth>e.clientWidth].join(' ')});console.log(N,'testata esce, alta, pannello, largo:',over);
await p.click('#i-suoni');console.log(' suoni',await p.getAttribute('#i-suoni','aria-checked'),await p.textContent('#i-suoni-t'),'aperto',await vis('#pannello'));
await p.click('#modi [data-m=tranquillo]');await p.waitForTimeout(250);console.log(' modo',await p.getAttribute('#modi [data-m=tranquillo]','aria-pressed'),'aperto',await vis('#pannello'));
await p.click('#mod-nomi summary');await p.fill('#nome','Marco');await p.click('#nome-ok');await p.waitForTimeout(200);console.log(' nomi',await p.textContent('#chi-gioca'),'|',await p.textContent('#togli-nomi'));await p.screenshot({path:`/tmp/im_${N}_1.png`});
await p.click('#togli-nomi button');await p.click('#togli-nomi button');console.log(' tolto:',await p.textContent('#chi-gioca'));
await p.click('#schede [data-sez=parole]');await p.click('#voc details:nth-child(4) summary');await p.waitForTimeout(200);await p.screenshot({path:`/tmp/im_${N}_2.png`});await p.click('#voc details:nth-child(4) button');console.log(' parole',await p.$$eval('#voc button',x=>x.length),await p.$$eval('#voc summary',x=>x.map(y=>y.textContent).join(', ')),await p.textContent('#fum'));
await p.click('#imp');await p.click('#chi-gioca button:last-child');console.log(' altro nome:',await vis('#benv'),await vis('#pannello'));await p.close()}
console.log(errs);await b.close()})();
