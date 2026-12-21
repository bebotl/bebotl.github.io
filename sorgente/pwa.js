const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const cx=await b.newContext({viewport:{width:390,height:844}});const p=await cx.newPage();
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.goto('http://localhost:8813/');await p.waitForTimeout(2500);
console.log('sw',await p.evaluate(async()=>{const r=await navigator.serviceWorker.getRegistration();return !!(r&&r.active)}));
await cx.setOffline(true);await p.reload();await p.waitForTimeout(1000);await p.mouse.click(200,500);await p.waitForTimeout(1500);
console.log('offline ok, voce:',await p.evaluate(()=>Object.keys(__bebo.buf).length));
await p.screenshot({path:'/tmp/pwa.png'});console.log(JSON.stringify(errs));await b.close()})();
