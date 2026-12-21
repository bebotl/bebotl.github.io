// prova: vento (tasto, strisciata, ricarica), suoni e vocina
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/googleapis|gstatic/,r=>r.abort());await p.addInitScript(()=>{try{localStorage.setItem('bebo-chiesto','1')}catch(e){}window.__o=0;window.__s=[];const S=AudioContext.prototype.createOscillator;AudioContext.prototype.createOscillator=function(){__o++;return S.call(this)};const G=AudioParam.prototype.setTargetAtTime;AudioParam.prototype.setTargetAtTime=function(v,...a){if(v>0)__s.push(+v.toFixed(3));return G.call(this,v,...a)}});
await p.goto('http://localhost:8811/index.html');await p.waitForTimeout(2500);const g=(f,a)=>p.evaluate(f,a),t=s=>p.textContent(s);
await g(()=>{const P=__bebo.centro().P;P.posto='giardino';P.energia=40;__bebo.MONDO.prossMeteo=__bebo.MONDO.prossPosto=Date.now()+1e10;__bebo.meteo('sereno');__bebo.B.prossima=Date.now()+1e9;__bebo.B.mossa=null});
await p.mouse.move(60,250);await p.mouse.down();await p.mouse.move(180,255,{steps:4});await p.mouse.move(320,250,{steps:4});await p.mouse.up();await p.waitForTimeout(4500);await p.screenshot({path:'/tmp/ve_0.png'});
console.log('strisciata:',await t('#fum'),'vento',await g(()=>+__bebo.MONDO.vento.toFixed(2)),'energia',await g(()=>+__bebo.P().energia.toFixed(1)));await p.waitForTimeout(6000);console.log('dopo 6 s',await g(()=>+__bebo.P().energia.toFixed(1)));
console.log('suoni: oscillatori',await g(()=>__o),'sottofondi',await g(()=>[...new Set(__s)]));
for(const [m,pos] of [['pioggia','giardino'],['sereno','mare']]){await g(([m,pos])=>{__s=[];__bebo.centro().P.posto=pos;__bebo.meteo(m);__bebo.B.ultimoTocco=Date.now()},[m,pos]);await p.waitForTimeout(1500);console.log(m,pos,await g(()=>[...new Set(__s)]))}
const o0=await g(()=>__o);await g(()=>{__bebo.centro().P.posto='casa';__bebo.B.ultimoTocco=Date.now();document.getElementById('t-vento').click()});await p.waitForTimeout(700);console.log('in casa:',await t('#fum'),'vocina:',await g(o=>__o-o,o0));await p.waitForTimeout(5000);console.log(await g(()=>__bebo.centro().P.posto),await t('#fum'));
// da scarico si riapre col vento
await g(()=>{const P=__bebo.centro().P;P.energia=10;P.pancia=80;__bebo.MONDO.fineVento=0;__bebo.MONDO.vento=0});await p.waitForTimeout(1200);const ch=await g(()=>__bebo.B.chiuso);await g(()=>{__bebo.MONDO.fineVento=Date.now()+30000});await p.waitForTimeout(3500);console.log('scarico: chiuso',ch,'-> col vento chiuso',await g(()=>__bebo.B.chiuso));
await p.click('#schede [data-sez="cura"]');await p.waitForTimeout(400);await p.screenshot({path:'/tmp/ve_1.png'});
await p.click('#suono');const o1=await g(()=>__o);await g(()=>document.getElementById('t-ciao').click());await p.waitForTimeout(800);console.log('suoni spenti, nuovi suoni:',await g(o=>__o-o,o1),await t('#suono'));
console.log(errs);await b.close()})();
