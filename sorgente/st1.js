const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:2});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.clock.install({time:new Date("2026-12-20T15:00:00")});await p.goto('http://localhost:8812/index.html');await p.clock.runFor(4000);
await p.evaluate(()=>{const B=__bebo.B;B.prossima=Date.now()+1e12;B.x=195;B.tx=195;B.ultimoTocco=Date.now()+1e9});
const st=[["normale",null],["felice","felice"],["triste","triste"],["pensa","pensa"],["festa","festa"],["stupito","avviso"],["parla","parla"],["dorme","dorme"]];
for(const [n,u] of st){await p.evaluate(u=>{const B=__bebo.B;B.testo=null;document.querySelector('#fum').classList.remove('su');B.saluta=0;B.parla=0;if(u==="parla"){B.umore="normale";B.parla=40}else if(u){B.umore=u;B.fine=Date.now()+60000}else{B.umore="normale";B.fine=0}},u);
 await p.clock.runFor(n==="dorme"?2500:900);await p.screenshot({path:`/tmp/st_${n}.png`,clip:{x:110,y:380,width:170,height:230}})}
console.log(JSON.stringify(errs));await b.close()})();
