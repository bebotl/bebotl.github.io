const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.clock.install({time:new Date("2026-12-20T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(3000);
await p.click('#schede [data-sez="gioca"]');await p.clock.runFor(300);await p.click('#t-riciclo');await p.clock.runFor(800);
await p.screenshot({path:'/tmp/ric1.png'});
for(let i=0;i<6;i++){await p.click('#r-bidoni button >> nth=0');await p.clock.runFor(500);if(i==0)await p.screenshot({path:'/tmp/ric2.png'});await p.clock.runFor(7000)}
await p.clock.runFor(600);console.log('fine:',await p.textContent('#fum'));
for(const q of ["Dove butto la lattina?","dove va il cartone della pizza?","dove butto le pile?","dove butto il giornale?"]){await p.click('#schede [data-sez="parole"]');await p.clock.runFor(300);await p.click('#t-domanda');await p.clock.runFor(300);await p.fill('#dom-testo',q);await p.press('#dom-testo','Enter');await p.clock.runFor(2200);console.log(q,'=>',await p.textContent('#fum'))}
for(const sc of ["cartaccia","albero"]){await p.evaluate(s=>__bebo.prova(s,"giardino"),sc);await p.clock.runFor(sc==="albero"?9000:6000);await p.screenshot({path:`/tmp/sc_${sc}.png`,clip:{x:0,y:300,width:390,height:380}});await p.clock.runFor(9000);console.log(sc,'=>',await p.textContent('#fum'))}
console.log(JSON.stringify(errs));await b.close()})();
