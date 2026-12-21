const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.clock.install({time:new Date("2026-12-21T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(4000);
let mal=0,conti=0;const calc=t=>{const [a,o,c]=t.split(' ');return o==='+'?+a+ +c:o==='×'?a*c:a-c};
for(const l of [0,1,2])for(let g=0;g<4;g++){await p.evaluate(()=>document.getElementById('t-calcoli').click());await p.clock.runFor(300);if(!l&&!g)await p.screenshot({path:'/tmp/kc_0.png'});await p.click(`#k-risposte [data-l="${l}"]`);
 for(let i=0;i<5;i++){await p.clock.runFor(200);const t=await p.textContent('#k-conto'),r=calc(t),o=await p.$$eval('#k-risposte button',x=>x.map(y=>+y.dataset.r));conti++;if(!o.includes(r)||new Set(o).size!==3||r<0||(l===0&&r>10)||(l===1&&r>20))mal++;
  if(!g&&i===0)await p.screenshot({path:`/tmp/kc_${l+1}.png`});
  if(g%2&&i<1){for(const x of o.filter(x=>x!==r)){await p.click(`#k-risposte [data-r="${x}"]`);await p.clock.runFor(200)}if(l===2&&g===1)await p.screenshot({path:'/tmp/kc_4.png'});await p.clock.runFor(5600)}
  else{await p.click(`#k-risposte [data-r="${r}"]`);await p.clock.runFor(2300)}}
 await p.clock.runFor(300);if(g<2)console.log(l,await p.textContent('#fum'),await p.evaluate(()=>document.getElementById('calc').hidden))}
console.log('conti',conti,'sbagliati',mal,errs);await b.close()})();
