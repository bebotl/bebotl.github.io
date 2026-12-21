// prova: i 6 giochi di "Gioca con lui", missione, premi, e BeBotl mai fuori dallo schermo
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{try{localStorage.setItem("bebo-chiesto","1")}catch(e){}});await p.route(/googleapis|gstatic/,r=>r.abort());await p.clock.install({time:new Date("2026-12-21T15:00:00")});await p.goto('http://localhost:8811/index.html');await p.clock.runFor(4000);
await p.evaluate(()=>{__bebo.MONDO.prossMeteo=__bebo.MONDO.prossPosto=Date.now()+1e10});
const click=async(x,y)=>{const o=await p.evaluate(()=>{const r=document.getElementById('cv').getBoundingClientRect();return[r.left,r.top]});await p.mouse.click(o[0]+x,o[1]+y)};
const g=(f,a)=>p.evaluate(f,a);const nomi=[];
for(let giro=0;giro<6;giro++){await g(()=>{__bebo.P().energia=90;document.getElementById('c-gioca').click()});const t=await g(()=>__bebo.B.gioco&&__bebo.B.gioco.tipo);nomi.push(t);await p.clock.runFor(2600);let foto=0;
 for(let i=0;i<400&&await g(()=>!!__bebo.B.gioco);i++){
  const q=await g(()=>{const G=__bebo.B.gioco;if(!G)return null;const W=document.getElementById('palco').clientWidth,H=document.getElementById('palco').clientHeight;if(G.tipo==='bolle'||G.tipo==='stelle'){const o=(G.ogg.length?G.ogg:G.stelle)[0];return o&&o.y>60&&[o.x,o.y]}if(G.tipo==='palleggi')return G.b.vy>0&&G.b.y>H*.5&&[G.b.x,G.b.y];if(G.tipo==='frutta'){const o=G.ogg[0];return o&&[o.x,300]}if(G.tipo==='cucu')return G.fase==='scegli'&&[W*(.18+.32*G.dove),H*.7];if(G.tipo==='colori'){return G.fase==='tocca'&&G.punti<4&&[W/2+(G.seq[G.i]-1.5)*Math.min(W*.235,120),H*.27]}});
  if(foto<1&&i>6){foto++;await p.screenshot({path:`/tmp/gg_${giro}.png`})}
  if(q){await click(q[0],q[1])}
  else if(t==='colori'&&await g(()=>__bebo.B.gioco&&__bebo.B.gioco.punti>=4))await g(()=>{__bebo.B.gioco.fine=Date.now()});
  await p.clock.runFor(300)}
 console.log(t,'=>',await p.textContent('#fum'));await p.clock.runFor(1500)}
console.log('giochi diversi:',new Set(nomi).size);
// nascondino interrotto: deve tornare dentro
await g(()=>{__bebo.prova('nascondino','casa')});await p.clock.runFor(2500);await g(()=>document.getElementById('t-calcoli').click());await p.clock.runFor(6000);console.log('posizione dopo nascondino interrotto:',await g(()=>Math.round(__bebo.B.x)));await p.click('#k-chiudi');
// missione
await p.click('#miss');await p.clock.runFor(300);await p.screenshot({path:'/tmp/gg_6.png'});console.log('missione',await g(()=>JSON.stringify(__bebo.P().miss)),await p.textContent('#miss'));
await g(()=>{__bebo.P().bulloni=200;document.getElementById('miss').click();document.getElementById('miss').click()});
const premi=await p.$$eval('#premi button',x=>x.map(y=>y.dataset.p));let n=7;
for(const id of premi){await g(i=>document.querySelector(`#premi [data-p="${i}"]`).click(),id);await g(()=>{const x=document.getElementById('pannello');if(!x.hidden)document.getElementById('pchiudi').click()});await p.clock.runFor(4200);await p.screenshot({path:`/tmp/gp_${id}.png`,clip:{x:0,y:330,width:390,height:450}})}
console.log('premi',premi.length,'bulloni rimasti',await g(()=>__bebo.P().bulloni),await g(()=>JSON.stringify(__bebo.P().addosso)));
// testo lungo nel fumetto
await g(()=>{__bebo.gioca('stelle');__bebo.B.gioco.fine=Date.now()});await p.clock.runFor(9000);await g(()=>__bebo.prova('pulisci','mare'));await g(()=>{const a=__bebo.B.att;a.v.presi=a.v.ogg.map(o=>o.tipo);a.inizio=Date.now()-a.dur*2});await p.clock.runFor(8200);await p.screenshot({path:'/tmp/gg_7.png'});console.log(await p.textContent('#fum'),await g(()=>document.getElementById('fum').className));
console.log(errs);await b.close()})();
