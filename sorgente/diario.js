const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.addInitScript(()=>{try{if(!localStorage.getItem("bebo-nome")){localStorage.setItem("bebo-chiesto","1");localStorage.setItem("bebo-nome","Luca")}}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.goto('http://localhost:8811/index.html');await p.waitForTimeout(1500);
const apri=async f=>{await p.click('#schede [data-sez="cura"]');await p.waitForTimeout(300);await p.click('#c-diario');await p.waitForTimeout(700);await p.screenshot({path:f})};
await apri('/tmp/d0.png');console.log((await p.textContent('#diario')).slice(0,160));await p.click('#pchiudi');
await p.evaluate(()=>{for(let i=0;i<6;i++)__bebo.impara('curioso',1,'libro');__bebo.impara('buffo',3,'buffo');__bebo.impara('tenero',5,'abbraccio');const P=__bebo.P();P.vita.cibi={pizzatl:4};__bebo.B.umore='normale'});await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/d1.png'});await p.waitForTimeout(5000);
await apri('/tmp/d2.png');console.log(await p.evaluate(()=>[...new Set(Array.from({length:40},()=>__bebo.fraseVita()))]));
await p.reload();await p.waitForTimeout(1500);console.log('dopo riapertura',await p.evaluate(()=>JSON.stringify(__bebo.P().vita)).then(x=>x.slice(0,300)));
await apri('/tmp/d3.png');await p.click('#d-via');await p.waitForTimeout(200);console.log(await p.textContent('#d-via'));await p.click('#d-via');await p.waitForTimeout(200);console.log(await p.evaluate(()=>[__bebo.P().vita.ric.length,document.getElementById('pannello').hidden]));await p.click('#pchiudi');
// tasto buffone: 8 volte, scene diverse
const v=[];for(let i=0;i<9;i++){await p.click('#schede [data-sez="mosse"]');await p.waitForTimeout(250);await p.click('#t-buffo');await p.waitForTimeout(500);v.push(await p.evaluate(()=>{const B=__bebo.B;const r=B.mossa?B.mossa.tipo:B.att?B.att.tipo+(B.att.v.rock?' rock':''):'niente';return r}))}console.log(v.join(', '));
await p.evaluate(()=>document.querySelector('#storia')&&[...document.querySelectorAll('header button,button')].find(b=>/Chi è BeBotl/.test(b.textContent)).click());await p.waitForTimeout(500);for(let i=0;i<4;i++){await p.evaluate(i=>{document.querySelector('#storia article').scrollTop=1500+i*430},i);await p.waitForTimeout(150);await p.screenshot({path:`/tmp/st${i}.png`})}
await b.close()})();
