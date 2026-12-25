const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
const errs=[];p.on('pageerror',e=>errs.push(e.stack.slice(0,300)));
await p.addInitScript(()=>{try{localStorage.setItem('bebo-chiesto','1');localStorage.setItem('bebo-nome','Luca')}catch(e){}});
await p.route(/googleapis|gstatic/,r=>r.abort());await p.goto('http://localhost:8811/index.html');await p.waitForTimeout(4000);
console.log('tipi',await p.evaluate(()=>[typeof gioca,typeof fineGioco,typeof rispostaTocco,typeof gira,typeof VELOCI].join()));
// 1) giochi veloci -> calmo
const seq=await p.evaluate(async()=>{const P=__bebo.P();P.energia=100;P.giro=-1;P.veloci=[];const out=[];
 for(let i=0;i<8;i++){gioca();out.push(__bebo.B.gioco.tipo+(/tranquillo|calma|correre/.test(__bebo.B.testo||"")?"*":""));__bebo.B.gioco.punti=(['cucu','colori'].includes(__bebo.B.gioco.tipo)?0:5);fineGioco();P.energia=100}return out});
console.log('sequenza',seq.join(' '));
// 2) bonus calmo
const bb=await p.evaluate(async()=>{const P=__bebo.P();const b0=P.bulloni;P.calma=null;for(let i=0;i<5;i++){__bebo.gioca('colori');__bebo.B.gioco.punti=6;fineGioco()}return [b0,P.bulloni,P.calma.n]});
console.log('bonus calmi (prima, dopo, n)',bb.join());
// 3) raffica
await p.evaluate(()=>{__bebo.B.gioco=null;for(let i=0;i<4;i++)rispostaTocco()});await p.waitForTimeout(300);
console.log('dopo 4 tocchi:',await p.evaluate(()=>__bebo.B.testo));
await p.evaluate(()=>{for(let i=0;i<4;i++)rispostaTocco()});await p.waitForTimeout(300);
console.log('dopo altri 4:',await p.evaluate(()=>__bebo.B.testo));await p.screenshot({path:'/tmp/c1.png'});
await p.waitForTimeout(7200);console.log('fine respiro:',await p.evaluate(()=>__bebo.B.testo));
// 4) diario
await p.evaluate(()=>{const P=__bebo.P();P.letti=[];spirStoria().inizio=Date.now()-30*864e5});
await p.evaluate(()=>apriLibro('storia'));await p.waitForTimeout(800);
for(let i=0;i<4;i++){await p.evaluate(()=>gira(1));await p.waitForTimeout(1700)}
console.log('nota:',await p.evaluate(()=>document.getElementById('li-nota').textContent+' | su='+document.getElementById('li-nota').classList.contains('su')));await p.screenshot({path:'/tmp/c2.png'});
console.log('pagina storia?',await p.evaluate(()=>!!document.querySelector('#libro .li-storia')));
const b1=await p.evaluate(()=>__bebo.P().bulloni);await p.waitForTimeout(21000);
console.log('lettura:',b1,'->',await p.evaluate(()=>__bebo.P().bulloni),await p.evaluate(()=>document.getElementById('li-nota').textContent));await p.screenshot({path:'/tmp/c3.png'});
console.log('errori',errs);await b.close()})();
