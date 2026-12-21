// prova del compagno di compiti: studio, silenzio, pausa, altro giro, app chiusa e riaperta
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const cx=await b.newContext({viewport:{width:390,height:844}});const p=await cx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.clock.install({time:new Date("2026-12-21T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(4000);
const g=(f,a)=>p.evaluate(f,a),t=s=>p.textContent(s);
await p.click('#schede [data-sez="gioca"]');await p.clock.runFor(400);await p.screenshot({path:'/tmp/co_0.png'});await p.click('#t-compiti');await p.clock.runFor(500);await p.screenshot({path:'/tmp/co_1.png'});
await p.click('#s-scelte [data-m="10"]');await p.clock.runFor(8000);await p.screenshot({path:'/tmp/co_2.png'});console.log('studio',await t('#o-tempo'),await g(()=>__bebo.B.att&&__bebo.B.att.tipo),'pannello aperto:',await g(()=>!document.getElementById('pannello').hidden));
// zitto: in 5 minuti nessun fumetto da solo e nessuna altra scena
const v=new Set(),sc=new Set();await p.clock.runFor(12000);for(let i=0;i<100;i++){await p.clock.runFor(3000);v.add(await g(()=>document.getElementById('fum').classList.contains('su')?document.getElementById('fum').textContent:''));sc.add(await g(()=>(__bebo.B.att||{}).tipo+'/'+(__bebo.B.mossa||{}).tipo+'/'+__bebo.B.umore))}
console.log('fumetti da solo:',[...v],'scene:',[...sc]);
await p.click('#schede [data-sez="mosse"]');await p.clock.runFor(300);console.log('se tocca i menu:',await t('#fum'),await g(()=>document.getElementById('pannello').hidden));
// app chiusa e riaperta a meta'
await p.reload();await p.clock.runFor(6000);console.log('riaperta:',await t('#o-tempo'),await g(()=>(__bebo.B.att||{}).tipo));
await p.click('#o-stop');await p.clock.runFor(200);console.log(await t('#o-stop'));await p.clock.runFor(4000);console.log(await t('#o-stop'));
for(let i=0;i<150&&await t('#o-che')==='Compiti';i++)await p.clock.runFor(3000);await p.clock.runFor(1500);await p.screenshot({path:'/tmp/co_3.png'});console.log('poi',await t('#o-che'),await t('#o-tempo'),await t('#fum'),'|',await t('#toast'),'| bulloni',await g(()=>__bebo.P().bulloni));
const w=new Set();for(let i=0;i<110&&await g(()=>document.getElementById('compiti').hidden);i++){await p.clock.runFor(3000);w.add(await t('#fum'))}console.log('consigli visti:',[...w].filter(x=>/Alzati|Bevi|Guarda fuori|respiri|Stira/.test(x)));
await p.clock.runFor(300);await p.screenshot({path:'/tmp/co_4.png'});console.log(await t('#s-chiede'),await t('#s-nota'));await p.click('#s-scelte [data-m="0"]');await p.clock.runFor(500);console.log(await t('#fum'),await g(()=>document.getElementById('orol').hidden));
// chiusa durante lo studio e riaperta un'ora dopo
await g(()=>document.getElementById('t-compiti').click());await p.click('#s-scelte [data-m="15"]');await p.clock.runFor(3000);await p.goto('about:blank');await p.clock.runFor(3600000);await p.goto('http://localhost:8811/index.html');await p.clock.runFor(3000);console.log("un'ora dopo:",await t('#s-chiede'),await t('#s-nota'));
console.log(errs);await b.close()})();
