// prova: le parole del libretto e del vocabolario si sentono sempre quando si toccano (dopo un minuto di lettura, di notte, in modalita' tranquilla)
const lib=require('./prova-base.js');lib(+process.argv[2]||8917,async({nuova})=>{let male=0;
const CASI=[['letto da 5 minuti','2026-12-27T13:00:00+01:00',300,'normale',1],['notte','2026-12-27T22:30:00+01:00',20,'normale',1],['tranquillo','2026-12-27T13:00:00+01:00',20,'tranquillo',1],['suoni spenti','2026-12-27T13:00:00+01:00',300,'normale',0]];
for(const[nome,ora,sec,modo,atteso]of CASI){const{p,ev}=await nuova(ora);
await ev('sblocca();window.__s=[];suona=l=>{__s.push(...l)};0');await p.evaluate(()=>document.getElementById('chi').click());
for(const dove of['#st-libro','#voc','#st-es']){const parole=await p.evaluate(d=>[...new Set([...document.querySelectorAll(d+' [data-p]')].map(b=>b.dataset.p))],dove);let ok=0;
for(const w of parole){await ev(`B.ultimoTocco=Date.now()-${sec*1000};P.modo="${modo}";voce=${!!atteso};__s.length=0;0`);await p.evaluate(([d,w])=>document.querySelector(`${d} [data-p="${w}"]`).click(),[dove,w]);if(await p.evaluate(w=>__s.includes(w),w))ok++}
const bene=parole.length>0&&ok===(atteso?parole.length:0);if(!bene)male++;console.log(bene?'OK':'NO',nome,dove,ok+'/'+parole.length)}await p.close()}
console.log(male?'NO: '+male+' casi sbagliati':'TUTTO OK')});
