const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:1});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.clock.install({time:new Date("2026-12-20T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(3000);
await p.evaluate(()=>{__bebo.centro().P.pulizia=20;__bebo.centro().P.allegria=30});
await p.click('#schede [data-sez="cura"]');await p.clock.runFor(300);await p.click('#c-lava');await p.clock.runFor(1500);
await p.screenshot({path:'/tmp/cura0.png'});
const cv=await p.$('#cv');const bb=await cv.boundingBox();
let c=await p.evaluate(()=>__bebo.centro());console.log('modo',c.cura,'pulizia',c.P.pulizia);
await p.mouse.move(bb.x+c.x-25,bb.y+c.y);await p.mouse.down();
let fumMax=0;
for(let i=0;i<120;i++){const dx=(i%2?25:-25);await p.mouse.move(bb.x+c.x+dx,bb.y+c.y+((i%4)-2)*6,{steps:3});await p.clock.runFor(100);
 const st=await p.evaluate(()=>({f:document.getElementById('fum').classList.contains('su'),t:document.getElementById('fum').textContent,c:__bebo.centro()}));
 if(st.f&&st.c.cura)fumMax++; if(i==40)await p.screenshot({path:'/tmp/cura1.png'}); if(!st.c.cura){console.log('finito dopo',(i+1)*0.1,'s; pulizia',st.c.P.pulizia.toFixed(0));break}}
await p.mouse.up();await p.clock.runFor(500);
console.log('fumetti durante:',fumMax,'| dopo:',await p.textContent('#fum'));
// coccole
await p.click('#schede [data-sez="cura"]');await p.clock.runFor(300);await p.click('#c-coccole');await p.clock.runFor(500);
c=await p.evaluate(()=>__bebo.centro());await p.mouse.move(bb.x+c.x-20,bb.y+c.y-30);await p.mouse.down();
for(let i=0;i<150;i++){await p.mouse.move(bb.x+c.x+(i%2?20:-20),bb.y+c.y-30,{steps:3});await p.clock.runFor(100);const st=await p.evaluate(()=>__bebo.centro());if(!st.cura){console.log('coccole finite dopo',(i+1)*0.1,'s allegria',st.P.allegria.toFixed(0));break}}
await p.mouse.up();await p.clock.runFor(500);console.log('dopo coccole:',await p.textContent('#fum'));
// abbandono
await p.click('#schede [data-sez="cura"]');await p.clock.runFor(300);await p.evaluate(()=>{__bebo.centro().P.pulizia=50});await p.click('#c-lava');await p.clock.runFor(21000);console.log('dopo 21s senza toccare, cura:',(await p.evaluate(()=>__bebo.centro())).cura);
console.log(JSON.stringify(errs));await b.close()})();
