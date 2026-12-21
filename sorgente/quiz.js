const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.clock.install({time:new Date("2026-12-20T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(3000);
await p.click('#schede [data-sez="gioca"]');await p.clock.runFor(300);await p.click('#t-quiz');await p.clock.runFor(600);
await p.screenshot({path:'/tmp/quiz1.png'});
for(let i=0;i<5;i++){await p.click('#q-risposte button >> nth=0');await p.clock.runFor(400);if(i==0)await p.screenshot({path:'/tmp/quiz2.png'});await p.clock.runFor(3700)}
await p.clock.runFor(800);console.log(await p.textContent('#fum'),await p.evaluate(()=>document.getElementById('quiz').hidden));
console.log(JSON.stringify(errs));await b.close()})();
