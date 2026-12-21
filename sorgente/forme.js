const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.clock.install({time:new Date("2026-12-21T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(4000);
const visti={},tagli=new Set();
for(const l of [0,1,2])for(let g=0;g<3;g++){await p.evaluate(()=>document.getElementById('t-forme').click());await p.clock.runFor(200);if(!l&&!g)await p.screenshot({path:'/tmp/fo_0.png'});await p.click(`#f-risposte [data-l="${l}"]`);
 for(let i=0;i<5;i++){await p.clock.runFor(100);const o=await p.$$eval('#f-risposte button',x=>x.map(y=>[y.dataset.f,y.scrollWidth>y.clientWidth]));o.forEach(x=>x[1]&&tagli.add(x[0]));if(!g&&!i)await p.screenshot({path:`/tmp/fo_${l+1}.png`});
  for(const [x] of o){await p.click(`#f-risposte [data-f="${x}"]`);await p.clock.runFor(50);if(await p.$('#f-risposte .ok')){break}}
  const ok=await p.textContent('#f-risposte .ok');(visti[l]=visti[l]||new Set()).add(ok);if(l===2&&!g&&!i)await p.screenshot({path:'/tmp/fo_4.png'});await p.clock.runFor(6500)}
 if(!g)console.log(l,await p.textContent('#fum'),await p.evaluate(()=>document.getElementById('forme').hidden))}
console.log(Object.values(visti).map(x=>[...x].join(',')),'tagliati',[...tagli],errs);
/* tavola con tutte le figure */
await p.evaluate(()=>{});await b.close()})();
