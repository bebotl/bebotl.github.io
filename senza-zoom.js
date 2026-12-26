// BEDO 26/12/2026: l'app e i libri non si ingrandiscono mai, ne' col pizzico ne' col doppio tocco.
// Va messo nell'<head> di ogni pagina. L'iPhone ignora user-scalable=no, percio' i blocchi sono tre:
// 1) touch-action senza pinch-zoom (ferma anche il doppio tocco); 2) gesturestart di Safari; 3) touchmove con due dita.
// Con un dito non tocca niente: sfogliare, scorrere e giocare restano come prima.
// I campi da scrivere devono avere lettere di almeno 16px, altrimenti l'iPhone ingrandisce la pagina da solo.
{
  const stile=document.createElement("style");
  stile.textContent=":where(html:not(.ingrandito)),:where(html:not(.ingrandito) *){touch-action:pan-x pan-y}";
  document.head.prepend(stile);
  // se il telefono si trova gia' ingrandito per altre vie, il pizzico resta libero: serve per tornare indietro
  let vista=window.visualViewport;try{vista=top.visualViewport||vista}catch(e){}
  const ingrandito=()=>!!vista&&vista.scale>1.01;
  const segna=()=>document.documentElement.classList.toggle("ingrandito",ingrandito());
  if(vista)vista.addEventListener("resize",segna);
  segna();
  const ferma=e=>{if(e.cancelable&&!ingrandito())e.preventDefault()},opz={capture:true,passive:false};
  for(const t of["gesturestart","gesturechange"])document.addEventListener(t,ferma,opz);
  document.addEventListener("touchmove",e=>{if(e.touches.length>1)ferma(e)},opz);
}
