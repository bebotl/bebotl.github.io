// prova: un nome nuovo chiede conferma, un nome che c'e' gia' no, e con la memoria piena non si perde niente
const base=require('./prova-base.js');
base(+process.argv[2]||8932,async({nuova})=>{let male=0;const ok=(t,v)=>{if(!v)male++;console.log(v?'ok':'NO',t)};
const st=p=>p.evaluate(()=>({n:localStorage.getItem('bebo-nome'),b:__bebo.P().bulloni,salvati:(JSON.parse(localStorage.getItem('bebo-cura-v1')||'{}')).bulloni,pr:Object.fromEntries(Object.entries(JSON.parse(localStorage.getItem('bebo-profili')||'{}')).map(([k,v])=>[k,v.bulloni])),benv:!document.getElementById('benv').hidden}));
const apri=async altri=>{const o=await nuova(null);await o.ev('salvaNome("Marco");P.bulloni=42;salva();'+(altri?'scriviProfili({Sara:Object.assign(JSON.parse(JSON.stringify(P)),{bulloni:7})});disegnaChi();':'')+'0');return o};
const scrivi=async(p,n)=>{await p.evaluate(()=>[...document.querySelectorAll('#chi-gioca button')].pop().click());await p.fill('#b-nome',n);await p.press('#b-nome','Enter');await p.waitForTimeout(400)};
const riempi=p=>p.evaluate(()=>{let s='x'.repeat(1<<20),i=0;while(s.length>200){try{localStorage.setItem('riemp'+i++,s)}catch(e){s=s.slice(s.length/2)}}});
const casi=[
async()=>{const {p}=await apri();p.setDefaultTimeout(6000);await scrivi(p,'Marko');let s=await st(p);ok('chiede conferma',s.benv&&s.n==='Marco'&&await p.isVisible('#b-no'));await p.screenshot({path:'/tmp/nome-conferma.png'});
 await p.click('#b-no');s=await st(p);ok('"No" non cambia niente',!s.benv&&s.n==='Marco'&&s.b===42&&!Object.keys(s.pr).length);
 await scrivi(p,'marco');s=await st(p);ok('stesso nome: niente cambia',!s.benv&&s.n==='Marco'&&s.b===42);
 await scrivi(p,'Marko');await Promise.all([p.waitForNavigation(),p.click('#b-si')]);await p.waitForTimeout(1500);s=await st(p);ok('"Sì" apre il nuovo e conserva Marco',s.n==='Marko'&&s.b===0&&s.pr.Marco===42);
 await Promise.all([p.waitForNavigation(),p.evaluate(()=>[...document.querySelectorAll('#chi-gioca button')].find(b=>b.textContent==='Marco').click())]);await p.waitForTimeout(1500);s=await st(p);ok('si torna a Marco con i suoi 42',s.n==='Marco'&&s.b===42&&s.pr.Marko===0)},
async()=>{const {p}=await apri(1);p.setDefaultTimeout(6000);await scrivi(p,'sara').catch(()=>{});await p.waitForTimeout(1500);const s=await st(p);ok('nome già presente: passa subito',s.n==='Sara'&&s.b===7&&s.pr.Marco===42&&!('Sara'in s.pr))},
async()=>{const {p}=await apri(1);p.setDefaultTimeout(6000);await riempi(p);await scrivi(p,'Marko');await p.click('#b-si');await p.waitForTimeout(1200);let s=await st(p);ok('memoria piena: Marco e Sara restano',s.n==='Marco'&&s.b===42&&s.salvati===42&&s.pr.Sara===7&&!s.benv);await p.screenshot({path:'/tmp/nome-pieno.png'});await p.reload();await p.waitForTimeout(1500);s=await st(p);ok('anche dopo aver riaperto',s.n==='Marco'&&s.b===42&&s.pr.Sara===7)},
async()=>{const {p,ev}=await nuova(null);await p.evaluate(()=>{localStorage.removeItem('bebo-nome')});await ev('NOME="";chiediNome(false);0');await p.fill('#b-nome','Anna');await p.press('#b-nome','Enter');await p.waitForTimeout(300);const s=await st(p);ok('primo nome: nessuna conferma',s.n==='Anna'&&!s.benv)}];
await Promise.all(casi.map(f=>f().catch(e=>{ok('errore '+e.message.slice(0,200),false)})));console.log(male?male+' NO':'TUTTO OK')});
