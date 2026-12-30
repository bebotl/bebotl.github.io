// tutti i cibi: tasto, disegno, frase, parola con la sua voce; il cioccolato non c'e' piu'. Uso: node prova-cibi.js PORTA (FOTO=cartella salva le immagini)
require('./prova-base.js')(+process.argv[2]||8971,async({nuova,errs})=>{let no=0;const F=process.env.FOTO,ok=(n,x,d)=>{if(!x)no++;console.log(x?'OK  ':'NO  ',n,d??'')};
const o=await nuova('2026-12-29T12:30:00+01:00');const{p,ev,w}=o;
await ev('ROUT=null;PORTA=VIA=STZ=null;0');await w(1200);await ev('ROUT=null;PORTA=VIA=STZ=null;fermaScena();if(PROP)chiudiProposta(0);P.posto="casa";P.stanza="cucina";P.pacchi={g:oggiN(),n:0,t:[]};MONDO.meteo="nuvoloso";MONDO.neve=0;umore("normale");B.testo=null;B.prossima=Date.now()+1e10;prossProposta=Date.now()+1e10;Object.assign(P,{pancia:50,energia:80,allegria:80,pulizia:80,fiori:80});0');
const nomi=await ev('[...document.querySelectorAll("#cibi button")].map(b=>b.textContent)');ok('tasti',nomi.join()==='Frutta,Verdure,Pasta,Pizza,Formaggio,Ciambella',nomi.join());
await ev('daiCibo();0');await w(700);if(F)await p.screenshot({path:F+'/tasti.png'});
for(const k of await ev('Object.keys(CIBI)')){await ev('P.pancia=50;P.vita&&(P.vita.cibi={});daiCibo();0');await w(300);await p.click('#cibi [data-c="'+k+'"]');await w(300);await ev('chiudiPannello();0');await w(500);
 const r=await ev('({k:B.cibo&&B.cibo.k,t:B.testo&&italiano(B.testo),p:P.pancia,it:BEBOTL["'+k+'"]})');ok(k,r.k===k&&r.p>60&&r.it&&r.t.toLowerCase().startsWith(r.it),JSON.stringify(r));if(F)await p.screenshot({path:F+'/'+k+'.png'});
 const v=await p.evaluate(async k=>{const r=await fetch('voce-'+k+'.mp3');if(!r.ok)return 0;const b=await new OfflineAudioContext(1,1,24000).decodeAudioData(await r.arrayBuffer());return b.duration},k);ok(k+': voce',v>.6&&v<2.5,v.toFixed(2)+' s');await w(5000)}
const R=await ev('["Mi dai la pasta?","Mi dai le verdure?","Mi dai il formaggio?"].map(t=>{const s=sceltaRisposta(t);B.cibo=null;P.pancia=50;if(s)s[1]();return B.cibo&&B.cibo.k})');ok('risposte alle domande',R.join()==='pastatl,quilitl,formaggiotl',R.join());
const g=await ev('(()=>{vita().cibi={xocolatl:9,formaggiotl:3};return [preferito(),fraseVita&&GUSTO[preferito()]]})()');ok('chi preferiva il cioccolato',g[0]==='formaggiotl',g.join());
ok('nessuna frase col cioccolato',await ev('!/xocolatl|cioccolat/i.test(JSON.stringify([FRASI,PARLATE,FRASI_INTERE,BEBOTL,GUSTO])+document.getElementById("storia").innerHTML+voc.innerHTML)'));
ok('nessun errore',!errs.length,errs.join());console.log(no?no+' DA CORREGGERE':'TUTTO BENE')});
