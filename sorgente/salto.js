const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.clock.install({time:new Date("2026-12-20T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(3000);
await p.click('#schede [data-sez="gioca"]');await p.clock.runFor(300);await p.click('#t-festa');await p.clock.runFor(200);
const tops=[],ys=[];for(let i=0;i<30;i++){await p.clock.runFor(100);const r=await p.evaluate(()=>[parseFloat(document.getElementById('fum').style.top),parseFloat(document.getElementById('fum').style.left),__bebo.B.y]);tops.push(Math.round(r[0])+'/'+Math.round(r[1]));ys.push(Math.round(r[2]))}
console.log('fumetto top/left:',[...new Set(tops)].join(' '));console.log('salto B.y min',Math.min(...ys));console.log(JSON.stringify(errs));await b.close()})();
