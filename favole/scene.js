// Le scene: per ogni favola quattro figure, piu' quello che sta nel medaglione d'oro davanti e dietro.
const TINTE={
 alba:['#ff9a76','#ffc48a','#ffe6b0','#f08a6b','#b9546a','#3d1a3f','#ffd98a','#ff6b4a','#fff1bd'],
 giorno:['#19a7b8','#7fd6c9','#e9f5c3','#56bfae','#25808a','#0d3b4a','#ffe27a','#ff8a3c','#fff3b0'],
 prato:['#f2b63c','#f8d77a','#fdf0b8','#a9c25a','#5f9455','#1f3b2a','#ffeaa0','#e2503a','#fff6cf'],
 rosa:['#c2417c','#f47c7c','#ffc98f','#d5557f','#8a2f73','#33124a','#ffcf70','#ff8f5a','#ffe9ae'],
 tramonto:['#4b3fa7','#e8708a','#ffc56b','#b04c86','#653079','#1c1746','#ffd166','#ff6a3d','#fff0b0'],
 notte:['#141a4a','#2c3f8a','#5a78b8','#27357a','#1b2560','#0b0f30','#ffe08a','#e8705a','#fff3c4'],
 neve:['#6f9fd0','#a9cbe6','#e4f0f6','#c3d9ea','#93b5d4','#1f2f55','#ffe3a0','#e04a3a','#fffbe6'],
 pioggia:['#46618c','#7391b0','#b2c5cc','#5b7d92','#3c5a78','#17253f','#ffdf8c','#ff7a4a','#dfe8ea'],
 casa:['#b5532f','#d97f45','#f0ab62','#a3472a','#8a3a24','#341420','#ffdc8a','#2f9c97','#ffeab0'],
 casanotte:['#2b2a63','#3a3a80','#4c4b98','#25245a','#1f1e4e','#100f2e','#ffe08a','#d9604f','#fff3c4']};
const astro=([x,y,r])=>[x,y,r];
const stelle=(n=11,y1=170)=>Array.from({length:n},(_,i)=>`<path transform="translate(${(i*97+31)%392} ${18+(i*61)%y1}) scale(${i%3?.65:1.05})" fill="#fff0b0" d="M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2z"/>`).join('');
const luna=(x,y,r,liscia)=>e(x,y,r*2.1,r*2.1,'#fff3c4',.16)+e(x,y,r*1.5,r*1.5,'#fff3c4',.16)+e(x,y,r,r,'#fff3c4')+(liscia?'':e(x-r*.3,y-r*.25,r*.16,r*.16,'#e9d59a')+e(x+r*.3,y+r*.2,r*.22,r*.22,'#e9d59a')+e(x-r*.1,y+r*.5,r*.12,r*.12,'#e9d59a'));
const stanza=(pavimento)=>Array.from({length:9},(_,i)=>`<rect x="${i*50}" width="25" height="352" fill="#fff" opacity=".05"/>`).join('')+`<rect y="338" width="400" height="10" fill="${K}" opacity=".45"/><rect y="348" width="400" height="60" fill="${K}"/>`;
const acqua=(x1,x2)=>p(`M${x1} 354Q${(x1+x2)/2} 348 ${x2} 354V400H${x1+(x1>0?46:0)}Q${x1+(x1>0?14:0)} 380 ${x1} 354z`,'#3f9fc0')+[366,380,393].map((y,j)=>s(`M${x1+(x1>0?34:14)+j*11} ${y}q9-6 18 0t18 0M${(x1+x2)/2+j*7} ${y+3}q9-6 18 0t18 0`,2.6,'#c9f0f5',.8)).join('');
let nsc=0;
// t = tinta; o = {sole:[x,y,r], luna:[x,y,r], stelle, nuvole:[[x,y,s]], stanza, neve, fiori:[[x,h]], colli:0, erba:0}
const scena=(t,o,fn)=>()=>{const[a,b,c,h1,h2,k,l,ac,so]=TINTE[t];K=k;L=l;A=ac;const id='g'+nsc++,[sx,sy,sr]=o.sole||[0,-400,10];let x=cielo(id,a,b,c,sx,sy,sr,so);
if(o.stelle||t=='notte')x+=stelle();if(o.luna)x+=luna(...o.luna);
if(o.stanza)x+=stanza();else{x+=(o.nuvole||[]).map(([X,Y,S])=>nuvola(X,Y,S,o.cn||b)).join('');
if(o.colli!==0)x+=colle('M0 276Q100 224 210 264T400 238',h1)+colle('M0 312Q140 276 250 308T400 292',h2);
x+=(o.dietro?o.dietro():'');
if(o.neve)x+=colle('M0 346Q200 330 400 344','#f6f9fb')+s('M20 372q40-10 80 0M210 382q50-12 110 0',3,'#c9dbea');
else{x+=colle('M0 348Q200 336 400 346',K);if(o.erba!==0)x+=erba(K,351)}
if(t=='neve'&&o.fiocchi!==0)x+=anima('piove',Array.from({length:26},(_,i)=>e((i*83)%400,(i*47)%330,i%3?2.4:3.8,i%3?2.4:3.8,'#fff')).join(''))}
return x+fn()+(o.fiori||[]).map(([X,H])=>fiore(X,356,H,K,A)).join('')};
const C=(fig,x,y,sc)=>m(x,sc,fig,{y});
// medaglione: cerchio di centro 217,335 e raggio 118; il terreno e' a y=412
const neg=f=>()=>{const k=K,l=L;K=l;L=k;const x=f();K=k;L=l;return x};
const Qo=neg(()=>F.pecora()), colOro=(o)=>neg(()=>F.colomba(o))(), sole0=neg(()=>F.soleFaccia()), vento0=neg(()=>F.testaVento({c:O})), nube0=neg(()=>F.nuvoletta({c:O}));
const T=[];
// nel medaglione tutto diventa oro: chiaro, brunito o cuoio
const inOro=x=>x.replace(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/g,c=>{if(c==O||c==scuro)return c;const h=c.length<5?[...c.slice(1)].map(q=>q+q).join(''):c.slice(1),l=(parseInt(h.slice(0,2),16)*.3+parseInt(h.slice(2,4),16)*.59+parseInt(h.slice(4),16)*.11)/255;return l<.25?scuro:l<.66?'#a9853f':O});
const V=(fronte,scene,retro)=>T.push({fronte,scene,retro});
const P=(o)=>F.persona(o);
const nonno={barba:1,cap:'lana'}, nonna={gonna:1,crocchia:1,h:100}, bimba={gonna:1,trecce:1,h:78}, pastore={cap:'paglia',h:100}, signore={mantello:1,cap:'piuma',h:120};
const Q=()=>F.pecora();

// 1 lepre e tartaruga
V(()=>C(F.lepre(),156,412,.72)+C(F.tarta(),264,412,-.72),[
()=>{K='#3d1a3f';L='#ffd98a';A='#ff6b57';return cielo('a','#ff9a76','#ffc48a','#ffe6b0',205,205,108,'#fff1bd')+nuvola(28,86,.9,'#ffe0b8')+nuvola(286,64,.75,'#ffd3ad')+colle('M0 282Q90 220 190 268T400 236','#f08a6b')+colle('M0 312Q120 270 230 304T400 284','#b9546a')+colle('M0 346Q200 326 400 342',K)+erba(K,348)+g('translate(46 154) scale(1.14)',lepre(K,L))+g('translate(364 254) scale(-1 1)',tarta(K,L))+fiore(28,350,44,K,A)+fiore(196,352,30,K,A)+fiore(380,350,52,K,A)+p('M400 104Q340 116 300 108l-2 5Q344 124 400 116z')+uccello(330,99,K,L,-.8)+uccello(376,97,K,L,-.7)},
scena('giorno',{sole:[312,92,40],nuvole:[[196,140,.8],[20,60,.7]],fiori:[[376,46],[26,34]]},()=>m(112,1.26,albero('#17606e','#9be3a0'))+g('translate(136 268) scale(1.24)',dorme(K,L))+zeta(186,226,'#fff')+uccello(70,54,K,L)),
scena('rosa',{sole:[86,150,56],nuvole:[[180,80,1]],fiori:[[300,30],[382,46],[12,38]],dietro:()=>g('translate(338 300) scale(.92)',albero('#5b1f61','#f47c7c'))+g('translate(262 244) scale(.86)',dorme('#5b1f61','#ffb98a'))+g('scale(.8)',zeta(322,272,'#ffe9ae'))},()=>g('translate(8 212) scale(1.46)',tarta(K,L,1))),
scena('tramonto',{sole:[178,262,62],stelle:1},()=>m(322,1.24,albero(K,'#ff9d6e'))+s('M178 350V176',7)+s('M178 184Q206 214 262 196',3)+[[184,190,'#ff5722'],[206,200,'#ffd166'],[228,202,'#5fd0c5']].map(([x,y,c])=>p(`M${x} ${y}l18 3-11 19z`,c)).join('')+g('translate(362 262) scale(-.98 .98)',tarta(K,L))+g('translate(12 252) scale(.86)',anima('corre',corsa(K,L)))+s('M-6 300h26M-10 322h18M0 280h16',4,'#fff0b0',.8)+uccello(178,170,K,L,.9))],
()=>C(F.lepreDorme(),168,412,.62)+C(F.tarta(),272,412,-.62));
// 2 leone e topolino
V(()=>C(F.leone(),200,412,.86)+C(F.topo(),294,412,-.6),[
scena('prato',{sole:[300,110,46],nuvole:[[60,80,.8]],fiori:[[372,40]]},()=>m(170,1.5,F.leoneDorme('apri'))+m(262,.62,F.topo(),{y:238})),
scena('giorno',{sole:[80,90,36],nuvole:[[250,90,.9]],fiori:[[30,40]]},()=>m(150,1.5,F.leone('ride'))+m(338,.95,F.topo({o:'ride'}),{})+s('M352 316q14-10 6-24',0)),
scena('rosa',{sole:[320,96,44]},()=>m(170,1.25,F.leone())+m(190,1,F.rete(330,220))+s('M190 132V0',5)+m(346,-.85,F.topo())),
scena('tramonto',{sole:[200,230,80],stelle:1,fiori:[[24,44],[380,50]]},()=>m(170,1.5,F.leone('ride'))+m(272,.6,F.topo({o:'ride'}),{y:146,a:'dond'})+m(346,1.2,F.cuore(),{y:150}))],
()=>C(F.leoneDorme(),214,412,.72)+C(F.topo({o:'dorme'}),192,370,.5));
// 3 cicala e formica
V(()=>s('M96 340Q200 326 330 344',6)+C(F.cicala({chitarra:1,o:'ride'}),226,336,1.15)+C(F.formica({seme:1}),206,412,1),[
scena('prato',{sole:[70,80,40],fiori:[[24,60],[60,40]]},()=>s('M400 176Q280 190 130 178',11)+p('M190 180q20-26 40-6q-20 14-40 6zM330 184q14-28 40-14q-14 20-40 14z','#5f9455')+m(262,1.35,F.cicala({chitarra:1,o:'ride'}),{y:180,a:'dond'})+m(140,.9,F.nota(),{y:130})+m(110,.7,F.nota(),{y:96})+m(90,1.15,F.formica({seme:1}))+m(220,1.15,F.formica({seme:1}))+m(345,1.15,F.formica({seme:1}))),
scena('neve',{neve:1},()=>m(300,1.7,F.casetta(),{y:350})+s('M280 246H330',0)+m(130,1.6,F.cicala({zitta:1}))+m(40,1.1,albero(K,'#fff'))),
scena('casa',{stanza:1},()=>m(80,.8,F.finestra(130,150,stelle(6)+e(30,-20,60,20,'#fff'),'#2c3f8a'),{y:250})+m(200,1.15,F.tavola(170))+m(170,1,F.piatto(),{y:281})+m(236,1,F.piatto(),{y:281})+m(78,1.7,F.formica({o:'ride',sciarpa:1}))+m(322,-1.5,F.cicala({chitarra:1,o:'ride'}))+m(250,.9,F.nota(),{y:190})+m(290,.7,F.nota(),{y:160})),
scena('giorno',{sole:[200,130,60],nuvole:[[30,80,.8],[300,70,.8]],fiori:[[24,52],[380,44]]},()=>m(120,1.5,F.formica({seme:1}))+m(286,1.6,F.cicala({o:'ride'}))+m(300,1.1,p('M-24-50C-10-66 14-64 20-50C8-40-12-40-24-50z',A),{y:330}))],
()=>C(F.formica({o:'dorme'}),164,412,1)+C(F.cicala({chitarra:1,o:'dorme'}),264,412,.95));
// 4 volpe e uva
V(()=>s('M110 252Q210 224 330 254',5)+C(F.uva(),256,280,.95)+C(F.volpe(),196,412,.98),[
scena('rosa',{sole:[90,120,44]},()=>s('M400 70Q300 40 210 78M330 52V20',9)+m(262,1.25,F.uva(),{y:118})+p('M340 60q26-30 50-4q-20 22-50 4z','#4f8a4a')+m(150,1.35,F.volpe())),
scena('rosa',{sole:[90,120,44]},()=>s('M400 50Q300 20 210 58',9)+m(270,1.1,F.uva(),{y:98})+m(170,1.25,F.volpe('ride'),{y:290,r:-34,a:'corre'})+s('M60 340q-16 8-30 4M96 348q-10 10-24 8',3,L)),
scena('tramonto',{sole:[300,180,60]},()=>s('M400 50Q300 20 210 58',9)+m(280,1.1,F.uva(),{y:98})+m(230,-1.4,F.volpe('dorme'))),
scena('prato',{sole:[80,90,40],fiori:[[24,40]]},()=>s('M400 70Q300 40 190 88',9)+m(320,1,F.uva(),{y:112})+m(228,1.4,F.uccello(),{y:74})+m(140,1.35,F.volpe('ride'))+[[262,190],[284,250],[258,300]].map(([x,y])=>anima('corre',e(x,y,10,10,A)+e(x-3,y-3,2.6,2.6,L))).join(''))],
()=>C(F.volpe('dorme'),200,412,.95)+C(F.uva(),300,372,.6));
// 5 corvo e brocca
V(()=>C(F.brocca({h:40,sassi:5}),266,412,1.12)+C(F.corvo(),166,412,1.05),[
scena('alba',{sole:[90,100,54],erba:0},()=>m(290,1.65,F.brocca({h:12}))+m(140,1.6,F.corvo())),
scena('alba',{sole:[310,90,54],erba:0},()=>m(250,1.65,F.brocca({h:12}))+m(96,1.6,F.corvo())+s('M180 280l14 4M176 300l16 0M180 320l14-4',4,L)+m(330,1.1,F.sasso())+m(352,1.4,F.sasso())+m(370,1,F.sasso())),
scena('prato',{sole:[200,90,44],erba:0},()=>m(290,1.65,F.brocca({h:26,sassi:4}))+m(150,1.7,F.corvo(),{y:300})+m(150,2.4,F.sasso(),{y:362})+p('M80 352Q150 288 214 352z')+anima('corre',e(280,150,11,9))+s('M280 172v12M268 168l-4 10M292 168l4 10',3,L)+[20,46,60,380,362].map((x,i)=>m(x,1+i%2*.3,F.sasso())).join('')),
scena('giorno',{sole:[80,80,40],nuvole:[[200,70,.8]],fiori:[[22,50]]},()=>m(280,1.65,F.brocca({h:72,sassi:11}))+m(150,1.75,F.corvo(),{y:268})+p('M70 352Q130 256 196 268L214 352z')+m(360,1.7,F.uccello(),{y:140,a:'nuv'}))],
()=>C(F.brocca({h:72,sassi:11}),180,412,1)+C(F.uccello(),180,310,1.4)+C(F.corvo(),284,412,-.8));
// 6 topi
V(()=>C(F.formaggio(),217,412,1.4)+C(F.topo({cappello:1}),146,412,1)+C(F.topo(),288,412,-1),[
scena('prato',{sole:[310,90,42],fiori:[[24,60],[380,50]]},()=>m(110,1.5,F.topo({cappello:1}))+m(306,-1.5,F.topo({o:'ride'}))+[180,204,226].map((x,i)=>m(x,1.5,F.ghianda(),{y:346-i%2*3})).join('')+s('M340 352Q350 280 344 220M352 352Q366 300 372 240',4)+e(344,214,6,14,A)+e(374,232,6,14,A)),
scena('casa',{stanza:1},()=>m(330,1,F.finestra(110,150,stelle(5),'#27357a'),{y:230})+m(170,1.9,F.tavola(170))+m(130,1.35,F.torta(),{y:234})+m(224,1.35,F.formaggio(),{y:234})+m(330,-1.7,F.gatto())+m(90,1.1,F.topo({cappello:1,o:'x'}))+m(180,1.1,F.topo())),
scena('casa',{stanza:1},()=>p('M250 348V150Q250 110 300 110Q350 110 350 150V348z','#ffe6b0')+p('M262 348Q300 300 340 348z','#a9c25a')+e(318,160,18,18,'#ff9a76')+m(90,1.6,F.topo({o:'ride'}))+m(236,1.6,F.topo({cappello:1,o:'ride'}))+m(166,1.5,F.ghianda(),{y:340})),
scena('tramonto',{sole:[196,220,64],stelle:1},()=>[[-10,120],[24,150],[80,176]].map(([x,h])=>`<rect x="${x}" y="${350-h-60}" width="34" height="${h+60}" fill="${K}"/>`+[0,1,2,3].map(i=>`<rect x="${x+9}" y="${350-h-44+i*30}" width="7" height="11" fill="${L}"/><rect x="${x+20}" y="${350-h-44+i*30}" width="7" height="11" fill="${L}"/>`).join('')).join('')+m(330,1.1,albero(K,'#ff9d6e'))+m(166,1.1,F.topo({o:'ride'}))+m(262,1.1,F.topo({cappello:1,o:'ride'})))],
()=>C(F.casetta(),217,412,1.1)+C(F.topo({o:'dorme'}),140,412,.7)+C(F.topo({o:'dorme'}),294,412,-.7));
// 7 vento e sole
V(()=>C(sole0(),268,290,.72)+C(vento0(),160,280,.72)+C(P(signore),222,412,.62),[
scena('giorno',{},()=>m(104,1.15,F.testaVento({c:'#e9f5f5'}),{y:120})+m(300,1,F.soleFaccia(),{y:124})+m(200,1.05,P(signore))+m(350,.9,albero('#17606e','#9be3a0'))),
scena('pioggia',{},()=>m(90,1.2,F.testaVento({soffia:1,c:'#e9f1f5'}),{y:120})+m(270,1.35,P({...signore,a1:[8,-46],a2:[14,-60]}),{r:9})+s('M40 240Q120 220 180 246M20 290Q110 270 190 292',4,'#e9f1f5',.8)+m(360,.9,albero(K,L),{r:12})+[[230,120],[330,160],[180,190]].map(([x,y],i)=>m(x,.6,F.foglia(),{y,r:i*50})).join('')),
scena('prato',{},()=>m(270,1.35,F.soleFaccia(),{y:120})+m(150,1.35,P({cap:'piuma',h:120,a1:[-34,-50],a2:[22,-62],o:'ride'}))+p('M112 284q-26 6-30 60q14 10 34 4q8-34-4-64z',A)+m(340,1,Q())),
scena('alba',{sole:[0,-300,10],fiori:[[24,54],[376,60],[340,40]]},()=>m(100,1,F.testaVento({stupito:1,c:'#fff6e2'}),{y:110})+m(300,1.05,F.soleFaccia(),{y:120})+m(200,1.2,P({cap:'piuma',h:120,o:'ride',a1:[30,-96]}))+m(300,1,F.farfalla(),{y:260}))],
()=>C(sole0(),270,290,.75)+C(vento0(),196,362,.9));
// 8 volpe e cicogna
V(()=>C(F.cicogna(),270,412,-.95)+C(F.volpe(),160,412,.8)+C(F.vaso(),224,412,.8),[
scena('casa',{stanza:1},()=>m(200,1.1,F.tavola(170))+m(200,1.5,F.piatto(),{y:284})+m(70,1.35,F.volpe('ride'))+m(318,-1.35,F.cicogna())),
scena('giorno',{sole:[60,80,36],nuvole:[[220,60,.8]]},()=>m(200,1.1,F.tavola(170))+m(200,1.2,F.vaso(),{y:284})+m(74,1.35,F.volpe('triste'))+m(322,-1.35,F.cicogna())),
scena('rosa',{sole:[200,150,66],fiori:[[200,40]]},()=>m(110,1.35,F.volpe('dorme'))+m(310,-1.4,F.cicogna())),
scena('tramonto',{sole:[200,230,60],stelle:1},()=>m(200,1.1,F.tavola(190))+m(160,1.15,F.piatto(),{y:284})+m(246,1.05,F.vaso(),{y:284})+m(62,1.3,F.volpe('ride'))+m(338,-1.35,F.cicogna()))],
()=>C(F.piatto(),170,412,1.5)+C(F.vaso(),262,412,1.5)+C(F.cuore(),217,320,1.3));
// 9 al lupo
V(()=>C(P({...pastore,bastone:28,a1:[26,-54]}),150,412,1.15)+C(Qo(),226,412,.85)+C(Qo(),284,412,.85),[
scena('prato',{sole:[320,90,42],nuvole:[[40,80,.7]]},()=>m(110,1.5,P({...pastore,bastone:28,a1:[26,-54],a2:[-26,-84],grida:1,o:'ride'}))+m(210,1.15,Q())+m(300,1.15,Q())+m(360,.9,Q(),{y:330})+m(260,.8,Q(),{y:312})),
scena('alba',{sole:[200,170,80]},()=>m(90,1.4,P({...pastore,o:'ride',a1:[26,-90],a2:[-24,-90]}))+m(210,-1.25,P({cap:'lana',a1:[30,-70]}))+m(270,-1.15,P({...nonna,a1:[28,-60]}))+m(330,-1.3,P({barba:1,a1:[30,-80]}))+m(376,-1,Q())),
scena('notte',{luna:[320,80,34]},()=>m(80,1.25,P({...pastore,grida:1,a1:[26,-92],a2:[-24,-92]}),{y:352})+m(166,.95,F.cane({}))+m(330,-1,F.lupo('oh'))+s('M224 262l12-6M226 276h13M224 290l12 6',3.6,L)),
scena('giorno',{sole:[70,80,38],nuvole:[[210,80,.8]],fiori:[[24,44]]},()=>m(330,1.3,F.casetta(),{y:350})+m(210,-1.25,P({...nonno,a1:[26,-70]}))+m(120,1.4,P({...pastore,a1:[24,-60]}))+m(46,1,F.cane({o:'ride'}))+m(268,-1.1,P(nonna)))],
()=>C(Qo(),150,412,.9)+C(Qo(),216,412,.9)+C(F.cane({o:'dorme'}),288,412,-.6));
// 10 formica e colomba
V(()=>C(colOro({foglia:1}),200,300,1.15)+C(F.formica(),217,412,1.2),[
scena('giorno',{sole:[330,80,36]},()=>m(60,1.1,albero('#17606e','#9be3a0'))+acqua(90,400)+m(160,1.25,F.colomba({foglia:0}),{y:140})+m(260,2.2,F.foglia(),{y:364})+m(262,1.25,F.formica(),{y:358,a:'dond'})),
scena('rosa',{sole:[80,100,40]},()=>s('M400 110Q320 124 240 112',9)+m(306,-1.2,F.colomba(),{y:104})+m(150,1.55,P({cap:'piuma',h:118,a1:[44,-88]}))+s('M218 214L262 150',5)+m(276,.42,F.rete(170,150),{y:170,r:200})+m(214,1,F.formica())),
scena('prato',{sole:[320,90,40]},()=>m(120,1.6,P({cap:'piuma',h:118,o:'ride',grida:1,a1:[32,-104],a2:[-30,-100]}),{r:-8})+m(168,1.05,F.formica({o:'ride'}))+m(320,.8,F.rete(170,60),{y:350})+m(290,1.3,F.colomba(),{y:120,r:-14})+s('M196 330l10-6M198 342h12',3,A)),
scena('alba',{sole:[200,180,80],fiori:[[30,60],[372,50]]},()=>s('M400 160Q330 172 260 160',9)+m(320,-1.3,F.colomba(),{y:154})+m(130,1.8,F.formica({o:'ride'}))+m(214,1.2,F.cuore(),{y:200}))],
()=>C(colOro({}),230,310,1.1)+C(F.formica({o:'dorme'}),190,412,1.1));
// 11 cane e riflesso
V(()=>C(F.cane({osso:1}),210,412,1.15),[
scena('prato',{sole:[320,90,42],nuvole:[[60,70,.8]],fiori:[[24,50]]},()=>m(150,1.6,F.cane({osso:1,o:'ride'}),{a:'corre'})+m(350,.9,F.casetta(),{y:340})),
scena('giorno',{sole:[70,70,34],erba:0},()=>acqua(0,400)+m(200,1.35,F.ponte(260),{y:300})+m(186,1.1,F.cane({osso:1}),{y:262})+g('translate(186 306) scale(1.1 -.55)','<g opacity=".45">'+F.cane({osso:1})+'</g>')),
scena('giorno',{sole:[70,70,34],erba:0},()=>acqua(0,400)+m(200,1.35,F.ponte(260),{y:300})+m(186,1.1,F.cane({}),{y:262})+g('translate(186 306) scale(1.1 -.55)','<g opacity=".45">'+F.cane({})+'</g>')+m(326,1.1,F.osso(),{y:356,r:28})+s('M306 336q-8-16-18-18M326 330v-20M346 336q8-16 18-18',4,'#c9f0f5')),
scena('tramonto',{sole:[110,220,56],stelle:1},()=>m(320,1.4,F.casetta(),{y:350})+m(140,1.5,F.cane({o:'ride'})))],
()=>C(F.osso(),217,390,1.6)+C(F.cane({o:'dorme'}),217,412,0.001)+C(F.cane({o:'dorme'}),205,372,.8));
// 12 bastoncini
V(()=>C(P(nonno),158,412,1.25)+C(F.fascio(9),262,392,1.4),[
scena('alba',{sole:[320,100,46]},()=>m(90,1.6,P({...nonno,a1:[36,-62]}))+m(170,.8,F.fascio(1),{y:252})+[[220,1.35],[284,1.2],[342,1]].map(([x,z],i)=>m(x,-z,P({h:84,cap:i==1?'lana':i?'':'paglia',a1:[24,-46]}))+m(x-28*z,.45,F.fascio(1),{y:352-46*z,r:i*20-20})).join('')),
scena('alba',{sole:[80,100,46]},()=>m(100,1.6,P({...nonno,a1:[30,-70]}))+m(270,1.75,P({h:84,cap:'lana',a1:[-26,-52],a2:[26,-52],o:'ride'}))+m(270,1.35,F.fascio(8),{y:258})+m(350,-1,P({h:70,cap:'paglia'}))+s('M232 200l-10-12M308 200l10-12M270 190v-14',4,A)),
scena('casa',{stanza:1},()=>m(320,.9,F.finestra(110,140,e(20,-90,24,24,'#fff3b0'),'#f47c7c'),{y:220})+m(110,1.8,P({...nonno,a1:[40,-74],o:'ride'}))+m(196,1.2,F.fascio(8),{y:220,r:-14})+[[250,1.4],[310,1.25],[362,1.05]].map(([x,z],i)=>m(x,-z,P({h:84,cap:i==1?'lana':i?'':'paglia'}))).join('')),
scena('giorno',{sole:[80,80,38],nuvole:[[200,60,.8]],fiori:[[380,50]]},()=>m(200,1.7,F.capanna())+m(70,1.35,P({h:84,cap:'paglia',a1:[28,-72],o:'ride'}))+m(326,-1.25,P({h:84,cap:'lana',a1:[28,-70],o:'ride'}))+m(200,.9,P({h:84,o:'ride'})))],
()=>C(F.capanna(),217,412,1.1));
// 13 rana e bue
V(()=>C(F.bue(),182,412,.88)+C(F.rana(),288,412,.8),[
scena('prato',{sole:[320,90,42]},()=>m(140,1.6,F.bue())+acqua(230,400)+m(320,.95,F.rana(),{y:356})),
scena('giorno',{sole:[70,80,36]},()=>acqua(0,400)+m(170,2.6,F.foglia('#4f9a6a'),{y:364})+m(320,1.6,F.foglia('#4f9a6a'),{y:368})+m(168,1,F.rana({g:2.6}),{y:358})+m(318,-.75,F.rana(),{y:362})+m(360,-.75,F.rana(),{y:354})+s('M60 190l-14-10M280 170l14-12M168 160v-16',4,A)),
scena('rosa',{sole:[320,90,40]},()=>acqua(200,400)+m(110,1.35,F.bue('ride'))+m(300,2,F.foglia('#4f9a6a'),{y:366})+m(300,1.15,F.rana({ride:1}),{y:360})),
scena('tramonto',{sole:[200,220,70],stelle:1},()=>acqua(0,400)+[70,200,330].map(x=>m(x,1.7,F.foglia('#4f9a6a'),{y:368})).join('')+s('M74 330Q150 150 250 214',3.4,L,.6)+m(240,1.35,F.rana({ride:1}),{y:250,r:-18,a:'corre'})+m(330,-.8,F.rana(),{y:360})+m(70,.8,F.rana({ride:1}),{y:360}))],
()=>s('M110 412H324',5)+C(F.foglia(O),217,408,3)+C(F.rana({ride:1}),217,400,1.4));
// 14 quercia e canna
V(()=>C(F.albero(L),180,412,.86)+C(F.canna(26),288,412,.86),[
scena('giorno',{sole:[320,80,38],nuvole:[[250,120,.7]]},()=>acqua(240,400)+m(120,1.4,albero('#17606e','#9be3a0'))+m(286,1.1,F.canna(14))),
scena('pioggia',{},()=>acqua(240,400)+m(120,1.4,F.albero(L),{r:4})+m(272,1.05,F.canna(96))+m(200,1.6,F.gocce(20,380),{y:-20})+s('M0 90Q120 70 200 96M150 170Q260 150 380 180',4,'#e9f1f5',.8)+s('M210 230l34 24l-8 16l30 18',9)),
scena('alba',{sole:[200,150,70]},()=>acqua(240,400)+m(120,1.4,F.albero('#ff9d6e'))+m(286,1.15,F.canna(6))+s('M196 340l50 4l20-8',9)),
scena('prato',{sole:[320,80,38]},()=>acqua(240,400)+anima('dond',m(120,1.4,albero(K,'#a9c25a'),{r:5}))+m(272,1.05,F.canna(46),{a:'dond'})+s('M10 60q60-20 110 0t80-6M200 150q50-18 100 0t70-6',4,'#fff6cf')+[[230,100],[300,200]].map(([x,y])=>m(x,.55,F.foglia('#5f9455'),{y,r:30})).join(''))],
()=>C(F.albero(L),180,412,.86)+C(F.canna(60),268,412,.86));
// 15 rapa
V(()=>C(F.rapa(),217,392,1.35)+C(F.topo(),134,412,.72),[
scena('prato',{sole:[320,80,40],fiori:[[24,44]]},()=>m(240,1.7,F.rapa(),{y:340})+p('M130 356Q240 330 350 356V400H130z')+m(92,1.6,P({...nonno,a1:[46,-88],a2:[40,-72]}))),
scena('prato',{sole:[60,80,38]},()=>m(330,1.35,F.rapa(),{y:340})+p('M250 356Q330 334 400 356V400H250z')+[[258,1.3,{...nonno,a1:[34,-88]}],[206,1.25,{...nonna,a1:[34,-60]}],[158,1.3,{...bimba,a1:[34,-48]}]].map(([x,z,o])=>m(x,z,P(o),{r:-9})).join('')+m(92,.72,F.cane({}),{r:-6})+m(28,.72,F.gatto())),
scena('alba',{sole:[200,130,60]},()=>m(346,1.2,F.rapa(),{y:340})+p('M280 356Q346 336 400 356V400H280z')+[[284,1.15,{...nonno,a1:[34,-88]}],[238,1.1,{...nonna,a1:[34,-60]}],[196,1.15,{...bimba,a1:[34,-48]}]].map(([x,z,o])=>m(x,z,P(o),{r:-12})).join('')+m(138,.62,F.cane({}),{r:-8})+m(84,.62,F.gatto(),{r:-8})+m(36,.62,F.topo())),
scena('casa',{stanza:1},()=>m(200,1.5,F.tavola(200))+m(200,1.5,F.pentola(),{y:258})+s('M180 196q-8-12 0-24M204 192q-8-12 0-24M228 196q-8-12 0-24',4,L,.7)+m(50,1.4,P({...nonno,o:'ride'}))+m(350,-1.4,P({...nonna,o:'ride'}))+m(300,-1.2,P({...bimba,o:'ride'}))+m(110,.7,F.gatto('ride'))+m(250,.8,F.topo({o:'ride'}),{y:258}))],
()=>C(F.pentola(),217,412,2.2)+s('M190 320q-8-12 0-24M217 316q-8-12 0-24M244 320q-8-12 0-24',4));
// 16 guanto
V(()=>C(F.guanto(),206,412,1.05)+C(F.topo(),272,412,.7),[
scena('neve',{neve:1},()=>m(330,1.05,albero('#5f86ad','#fff'),{y:320})+m(170,1.4,F.guanto(),{y:362})+m(346,-1.1,F.topo(),{y:368})),
scena('neve',{neve:1},()=>m(256,1.15,F.orso('ride'),{y:366})+m(116,1.55,F.guanto(),{y:368})+m(100,.9,F.volpe('ride'),{y:238})+m(350,.9,F.rana(),{y:388})+m(286,.8,F.topo(),{y:390})+m(232,.5,F.lepre(),{y:392})),
scena('neve',{neve:1},()=>m(110,1.3,F.guanto(),{y:362})+m(270,1,F.orso('ride'),{y:250,r:-14})+m(120,.9,F.volpe('ride'),{y:170,r:-20})+m(340,.9,F.rana({ride:1}),{y:330,r:20})+m(210,.9,F.topo({o:'ride'}),{y:120,r:24})+m(330,.5,F.lepre(),{y:130,r:16})+s('M330 190l16-10M334 206h20',4,A)),
scena('neve',{neve:1,sole:[80,90,36]},()=>m(260,1.9,P({...nonno,a1:[-34,-72],a2:[30,-52],o:'ride'}),{y:358})+m(188,.62,F.guanto(),{y:236,r:-70})+s('M150 170q-6-10 0-20M170 160q-6-10 0-20',4,'#fff')+m(60,1,albero('#5f86ad','#fff'),{y:330}))],
()=>C(F.guanto(),217,412,1.05)+C(F.zz(O),250,300,1.2));
// 17 nuvola
V(()=>C(nube0(),217,300,1)+C(F.fior({h:60}),217,412,.8),[
scena('giorno',{nuvole:[]},()=>m(200,1.15,F.nuvoletta({sforzo:1}),{y:150})+m(66,.62,F.nuvoletta({c:'#d8eef0'}),{y:80})+m(66,1,F.gocce(8,80),{y:100})+m(336,.62,F.nuvoletta({c:'#d8eef0'}),{y:90})+m(336,1,F.gocce(8,80),{y:112})),
scena('prato',{sole:[330,70,34]},()=>m(190,1.2,F.nuvoletta({}),{y:150})+p('M100 356L120 190H270L290 356z',K,.16)+m(190,1.35,F.fior({giu:1}))),
scena('pioggia',{},()=>m(200,1.3,F.nuvoletta({}),{y:120})+m(200,1.3,F.gocce(16,150),{y:160})+m(200,1.35,F.fior({giu:1}))),
scena('giorno',{sole:[340,70,34]},()=>g('translate(200 352)',F.arco(190))+m(200,1.35,F.fior({h:90}))+m(96,.95,F.nuvoletta({}),{y:110})+`<rect y="350" width="400" height="60" fill="${K}"/>`)],
()=>C(nube0(),217,350,1.1)+C(F.stella(12,{muta:1}),160,262,1)+C(F.stella(9,{muta:1}),270,270,1));
// 18 stellina
V(()=>C(F.stella(40),217,310,1)+C(F.uccello(),217,412,1.6),[
scena('notte',{},()=>m(200,1,F.stella(30,{triste:1}),{y:180})+[[70,70,46],[330,80,50],[60,220,40],[340,230,42]].map(([x,y,r])=>m(x,1,F.stella(r),{y})).join('')),
scena('notte',{},()=>m(300,1.15,F.albero(L))+m(296,1,F.stella(20),{y:50})+m(90,1.8,F.uccello(),{y:230,a:'corre'})+s('M124 214Q200 170 262 90',3,L,.5)),
scena('notte',{},()=>s('M400 250Q280 270 120 246',12)+m(270,1.5,F.nido(),{y:250})+m(250,1.5,F.uccello(),{y:218})+m(300,-2,F.uccello('ride'),{y:222})+m(130,1.7,F.uccello(),{y:170,r:12,a:'corre'})+m(280,1,F.stella(24),{y:70})),
scena('notte',{},()=>m(200,1,F.stella(48),{y:150})+s('M0 300Q100 290 170 304',10)+m(130,1.8,F.uccello(),{y:290})+m(280,1.1,F.cuore(),{y:230}))],
()=>C(F.stella(44),217,320,1));
// 19 riccio
V(()=>C(F.riccio(),200,412,1.5),[
scena('rosa',{sole:[320,90,42]},()=>m(78,1.35,F.riccio({triste:1}))+m(236,-1,F.lepre())+m(330,-1.3,F.scoiattolo())+s('M182 280l8-10M190 296l12-4',4,A)),
scena('pioggia',{nuvole:[[60,80,1],[260,60,.9]]},()=>m(100,1.5,F.riccio({triste:1}))+m(318,-.95,F.tarta())),
scena('giorno',{sole:[200,110,50]},()=>m(120,1.6,F.riccio({giu:1,o:'dorme'}))+m(300,-1.25,F.tarta())+s('M200 280q10-14 24-6M214 256q12-16 28-8',3.4,'#fff')),
scena('tramonto',{sole:[200,210,76],stelle:1},()=>m(80,1.35,F.riccio({giu:1,o:'ride'}))+m(166,-.95,F.tarta())+m(262,-.95,F.lepre())+m(346,-1.15,F.scoiattolo('ride'))+m(118,1.3,F.cuore(),{y:230}))],
()=>C(F.riccio({giu:1,o:'dorme'}),170,412,1.1)+C(F.tarta(),278,412,-.62));
// 20 lumaca
V(()=>C(F.lumaca(),200,412,1.6),[
scena('alba',{sole:[330,90,44],fiori:[[24,60]]},()=>m(110,1.35,F.lumaca('ride'))+s('M200 352Q220 250 280 230',4)+p('M200 300q40-34 70-10q-30 24-70 10z')+m(284,1,F.goccia(20),{y:262})+m(330,1.2,F.fungo())+m(246,1.3,F.coccinella())),
scena('tramonto',{sole:[120,220,56],stelle:1},()=>s('M160 130Q270 180 400 126',3)+[180,222,264,306,348].map((x,i)=>p(`M${x} ${140+[6,14,16,14,6][i]}l16 0l-8 20z`,[A,L,'#5fd0c5'][i%3])).join('')+m(80,1.35,F.lumaca())+m(250,-.9,F.lepre())+m(336,-1.2,F.scoiattolo())),
scena('notte',{luna:[320,70,32]},()=>m(200,1.4,F.lumaca('ride'))+m(66,1,F.topo())+m(320,-.8,F.lepre())+m(370,-.8,F.topo())+e(110,130,46,38,L,.9)+m(86,.7,F.goccia(20),{y:134})+m(116,.8,F.coccinella(),{y:138})+m(140,.62,F.fungo(),{y:146})+e(150,196,8,7,L,.9)+e(166,216,5,4.500,L,.9)),
scena('prato',{sole:[70,80,38],fiori:[[24,50],[380,60]]},()=>m(310,1.25,F.lumaca('ride'))+m(200,.8,F.lepre())+m(116,1.05,F.scoiattolo())+m(48,.9,F.topo({o:'ride'}))+m(200,1,F.farfalla(),{y:110}))],
()=>C(F.lumaca('dorme'),160,412,1.05)+C(F.fungo(O),280,412,1.3));

const B=o=>F.bebo(o);
// 21 farfalla
V(()=>C(B({a2:[52,-70]}),200,412,1.1)+C(F.farfalla(),268,310,.8),[
scena('alba',{sole:[90,100,46],fiori:[[24,60],[376,54]]},()=>m(180,1.7,B({a2:[62,-62],dx:3}))+m(290,1.15,F.farfalla(),{y:222})),
scena('prato',{sole:[320,80,40],fiori:[[24,44]]},()=>m(180,1.7,B({a2:[58,-50],dx:3,dy:1}))+m(286,1.15,F.farfalla(),{y:246})),
scena('rosa',{sole:[90,130,50],fiori:[[24,54]]},()=>m(150,1.6,B({a2:[52,-104],dx:3,dy:-3,triste:1}))+m(310,.9,F.farfalla(),{y:90,r:16})+s('M250 180q20-40 10-60t30-20',2.6,L,.7)),
scena('giorno',{sole:[330,80,36],fiori:[[30,60],[370,64],[330,40]]},()=>m(200,1.7,B({o:'ride'}))+m(200,.5,F.farfalla(),{y:242})+m(84,1.1,F.farfalla({c:'#c2417c'}),{y:180})+m(320,1.1,F.farfalla({c:'#ffe27a'}),{y:200}))],
()=>C(F.farfalla(),217,330,1.6)+C(F.farfalla(),150,396,.6)+C(F.farfalla(),288,392,.6));
// 22 luna
V(()=>C(B({dx:3,dy:3}),160,412,1.05)+C(F.secchio({luna:1}),268,412,1),[
scena('notte',{luna:[330,60,28]},()=>m(140,1.6,B({o:'oh',dx:3,dy:4}))+m(290,1.35,F.secchio({luna:1}))),
scena('notte',{luna:[330,60,28]},()=>m(140,1.6,B({a2:[70,-66],dx:3,dy:3}))+m(290,1.35,F.secchio({luna:1,rotta:1}))+m(262,1.2,F.cucchiaio(),{y:240,r:150})+m(66,1.2,F.colino(),{y:350})),
scena('notte',{luna:[290,100,56]},()=>m(150,1.55,B({dx:4,dy:-5,a1:[-44,-30],a2:[50,-66]}),{y:352})+m(320,1.1,F.secchio({}))),
scena('notte',{},()=>luna(210,140,84,1)+[180,240].map(x=>s(`M${x-10} 130q10-10 20 0`,4,'#b99a4e')).join('')+s('M184 162q26 24 52 0',4,'#b99a4e')+m(110,1.05,B({o:'ride',a2:[44,-90]}))+m(330,.9,F.albero('#27357a')))],
()=>e(217,320,58,58,O)+[199,235].map(x=>s(`M${x-9} 314q9-9 18 0`,4,L)).join('')+s('M196 338q21 18 42 0',4,L));
// 23 vento
V(()=>C(B({a2:[40,-84],dx:3,dy:-3}),160,412,1.05)+C(F.cappello(),272,296,.9)+s('M110 270q40-16 80 0t80-6',4),[
scena('giorno',{nuvole:[[250,60,.8]]},()=>m(70,.9,F.testaVento({soffia:1,c:'#e9f5f5'}),{y:90})+m(300,1.2,F.cappello(),{y:170,r:20,a:'corre'})+m(170,1.55,B({o:'oh',a2:[62,-86],a1:[-52,-30],dx:3,dy:-3}))),
scena('prato',{sole:[320,70,36]},()=>s('M400 210Q300 228 200 204',11)+m(270,1.8,F.cappello(),{y:206,r:180})+m(270,1.35,F.uccello(),{y:172})+m(120,1.55,B({dx:4,dy:-4}))),
scena('rosa',{sole:[90,120,48]},()=>s('M400 210Q300 228 200 204',11)+m(280,1.8,F.cappello(),{y:206,r:180})+m(280,1.35,F.uccello('ride'),{y:172})+m(120,1.6,B({o:'ride',a2:[58,-86]}))+m(196,1.1,F.cuore(),{y:150})),
scena('alba',{sole:[320,110,50],fiori:[[24,50]]},()=>m(180,1.7,B({o:'ride',a2:[56,-56]}))+m(180,1.25,F.cappello(),{y:182})+g('translate(300 262) rotate(-40)',p('M-34 0Q0-18 40-4Q4 16-34 0z','#fff')+s('M-46 2L34-3',2.4,A))+s('M20 80q40-18 80 0t90-6M240 60q40-14 80 0t60-4',4,'#fff6e2'))],
()=>C(F.cappello(),217,380,1.7)+C(F.uccello(),217,338,1.2));
// 24 seme
V(()=>C(B({o:'ride',dx:3}),160,412,1.05)+C(F.fior({h:74}),272,412,.95),[
scena('alba',{sole:[320,90,46]},()=>m(140,1.6,B({dx:4,dy:5,a2:[50,-6]}))+p('M240 356Q290 326 340 356z','#6b3a1a')+e(290,376,9,12,A)+s('M290 366v-10',2,L)),
scena('giorno',{sole:[70,80,36]},()=>m(150,1.6,B({o:'dorme',a2:[62,-54]}))+p('M250 356Q300 326 350 356z','#6b3a1a')+g('translate(262 262) rotate(28)',p('M-22 0V-30H20V0zM20-24L48-40L50-34L20-10z',A)+s('M-22-24q-20 0-18 12t18 8',5,A))+m(312,1,F.gocce(5,30),{y:240})+m(230,.8,F.nota('#fff'),{y:160})+m(256,.6,F.nota('#fff'),{y:130})),
scena('prato',{sole:[320,80,38]},()=>m(110,1.55,B({o:'oh',dx:4,dy:4}))+p('M200 356Q280 330 390 356z','#6b3a1a')+m(222,1.1,F.germoglio(12),{y:348})+m(280,1.2,F.germoglio(34),{y:344})+m(344,1.3,F.bocciolo(56),{y:348})),
scena('rosa',{sole:[200,140,76]},()=>{A='#ffc52e';return m(120,1.6,B({o:'ride',a1:[-54,-84],a2:[54,-84]}),{r:-6,a:'dond'})+m(290,1.6,F.fior({h:92}))+m(220,.9,F.nota(),{y:120})+m(350,.8,F.nota(),{y:90})})],
()=>C(F.fior({h:92}),217,412,1.35));
// 25 buio
V(()=>s('M150 240H284V390H150zM217 240V390M150 315H284',5)+C(F.stella(12,{muta:1}),184,276,1)+C(F.stella(9,{muta:1}),250,350,1)+C(B({dx:-3,dy:-3}),217,412,.72),[
scena('casanotte',{stanza:1},()=>m(300,1,F.finestra(130,170,'','#141a4a'),{y:240})+m(140,1.65,B({o:'oh',a1:[-16,-58],a2:[16,-58]}))),
scena('casanotte',{stanza:1},()=>m(260,1.2,F.finestra(170,190,stelle(5)+s('M100-60Q40-90-10-84M40-80l-20-24M20-82l-10 20',7,'#0b0f30'),'#27357a'),{y:270})+m(90,1.55,B({o:'dorme',dx:3}))+s('M236 140l-12-10M250 132l-4-14M232 158l-16-2',4,L)),
scena('casanotte',{stanza:1},()=>m(200,2,B({dx:0,dy:5,a1:[-14,-32],a2:[14,-32]}))+m(292,1.3,F.cuore(),{y:170})+m(330,1,F.cuore(),{y:130})+m(108,1.1,F.cuore(),{y:150})),
scena('casanotte',{stanza:1},()=>g('translate(210 290)',`<rect x="-120" y="-250" width="240" height="250" fill="#1d2a72"/>`+[[-60,-226],[-20,-196],[10,-232],[-44,-160],[24,-150],[-70,-110],[60,-120],[0,-176],[-30,-128],[62,-180]].map(([x,y],i)=>m(x,1,F.stella(i%3?5:8,{muta:1}),{y})).join('')+luna(42,-206,19)+s('M-120-250H120V0H-120z',8))+m(210,1.15,F.tenda(260,226),{y:292})+m(210,1.25,B({o:'ride',a1:[-56,-74],a2:[56,-74]})))],
()=>[[170,280,14],[230,262,10],[270,310,16],[200,340,9],[160,360,11],[260,370,10]].map(([x,y,r])=>C(F.stella(r,{muta:1}),x,y,1)).join('')+C(B({o:'dorme'}),217,412,.62));
// 26 cioccolata
V(()=>C(B({o:'ride',a2:[44,-50]}),170,412,1.05)+C(F.tazza(),270,412,1.05),[
scena('casa',{stanza:1},()=>m(320,.95,F.finestra(110,150,e(0,-10,90,30,'#fff')+e(20,-110,3,3,'#fff')+e(-24,-80,3,3,'#fff')+e(30,-60,3,3,'#fff')+e(-30,-130,3,3,'#fff'),'#6f9fd0'),{y:230})+m(150,1.75,B({o:'ride',a2:[56,-50]}))+m(274,1.25,F.tazza(),{y:286})),
scena('casa',{stanza:1},()=>m(120,1.6,B({a2:[54,-34],dx:4,dy:3}))+m(218,1,F.tazza(),{y:330})+m(300,-1,F.topo())+m(356,-.8,F.gatto())+m(300,-1.4,F.uccello(),{y:200})),
scena('casa',{stanza:1},()=>m(180,1.9,B({dx:3,dy:4,a2:[40,-46]}))+m(276,1.25,F.tazza({vuota:1}),{y:290})),
scena('casanotte',{stanza:1},()=>{const r=e(200,260,190,140,'#ffb45a',.25);return r+m(200,1.75,B({o:'ride'}))+m(200,1.35,F.uccello('dorme'),{y:148})+m(306,-1.15,F.gatto('dorme'))+m(196,.95,F.topo({o:'dorme'}),{y:356})+m(84,1,F.tazza({vuota:1}))+m(110,1.2,F.cuore(),{y:150})})],
()=>C(F.tazza(),217,408,2.1));
// 27 torre
V(()=>[0,1,2,3].map(i=>C(F.cubo(44-i*6),276,412-[0,44,82,114][i],1)).join('')+C(B({a2:[44,-74],dx:3}),160,412,1.05),[
scena('casa',{stanza:1},()=>m(120,1.6,B({o:'oh',a2:[56,-90],dx:3}))+[['#2f9c97',290,352,0],['#e2574c',250,352,20],['#ffc52e',336,346,-24],['#4a78b5',300,280,34],['#e2574c',262,220,-20],['#ffc52e',326,190,14]].map(([c,x,y,r])=>m(x,1,F.cubo(42,c),{y,r})).join('')),
scena('casa',{stanza:1},()=>m(150,1.75,B({o:'dorme',rabbia:1,triste:1}))+[['#2f9c97',290,352,0],['#e2574c',340,352,8],['#ffc52e',316,310,-10],['#4a78b5',250,352,-6]].map(([c,x,y,r])=>m(x,1,F.cubo(40,c),{y,r})).join('')),
scena('casa',{stanza:1},()=>m(110,1.6,B({dx:4,dy:1,a2:[60,-46]}))+[['#2f9c97',72],['#e2574c',56],['#ffc52e',42]].reduce(([h0,x],[c,w])=>[h0-w,x+m(280,1,F.cubo(w,c),{y:h0})],[348,''])[1]+m(356,1,F.cubo(30,'#4a78b5'))),
scena('casa',{stanza:1},()=>[['#2f9c97',66],['#e2574c',56],['#ffc52e',48],['#4a78b5',41],['#e2574c',35],['#2f9c97',29],['#ffc52e',24]].reduce(([h0,x],[c,w])=>[h0-w,x+m(286,1,F.cubo(w,c),{y:h0})],[348,''])[1]+m(120,1.65,B({o:'ride',a1:[-52,-86],a2:[54,-86]})))],
()=>[50,42,35,29,24].reduce(([y,x],w)=>[y-w,x+C(F.cubo(w),217,y,1)],[412,''])[1]);
// 28 pioggia
V(()=>C(F.gocce(12,190,O),217,240,1)+C(B({o:'ride',a2:[46,-60]}),190,412,1.05)+C(F.pentola(),278,412,.9),[
scena('casa',{stanza:1},()=>m(250,1.3,F.finestra(190,190,g('translate(0 -190)',F.gocce(18,190))+g('translate(0 -90)',F.gocce(16,190)),'#5b7d92'),{y:290})+m(120,1.6,B({triste:1,dx:4,dy:-2}))),
scena('casa',{stanza:1},()=>m(250,1.3,F.finestra(190,190,g('translate(0 -190)',F.gocce(18,190))+g('translate(0 -90)',F.gocce(16,190)),'#5b7d92'),{y:290})+m(130,1.6,B({o:'ride',a2:[62,-80]}))+m(252,1,F.nota('#fff'),{y:130})+m(300,.8,F.nota('#fff'),{y:170})),
scena('casa',{stanza:1},()=>m(320,.9,F.finestra(120,170,g('translate(0 -170)',F.gocce(12,120))+g('translate(0 -75)',F.gocce(11,120)),'#5b7d92'),{y:220})+m(150,1.7,B({o:'ride',a2:[60,-78],dy:3}))+m(270,1.35,F.pentola())+g('translate(262 226) rotate(40)',F.cucchiaio())+m(230,.9,F.nota(),{y:110})+m(60,.8,F.nota(),{y:140})),
scena('giorno',{sole:[320,90,42],nuvole:[[40,70,.7]]},()=>g('translate(200 380)',F.arco(230))+`<rect y="348" width="400" height="60" fill="${K}"/>`+e(200,370,120,16,'#4fb6cf')+m(200,1.65,B({o:'ride',a1:[-54,-80],a2:[54,-80]}),{y:344,a:'corre'})+s('M96 350q-20-16-34-40M120 344q-12-24-14-44M304 350q20-16 34-40M280 344q12-24 14-44',5,'#8fdcf0'))],
()=>C(F.gocce(14,200,O),217,236,1.3)+e(217,404,70,7,L));
// 29 amico nuovo
V(()=>C(B({o:'ride'}),152,412,.95)+C(B({rame:1,o:'ride'}),282,412,.95)+C(F.palla(12),217,412,1),[
scena('giorno',{sole:[70,80,36],nuvole:[[200,60,.7]]},()=>m(120,1.6,B({o:'ride',a2:[54,-92],dx:3}))+m(320,1.05,B({rame:1,dx:-3,triste:1}))+m(352,1.3,albero(K,'#9be3a0'))),
scena('prato',{sole:[320,80,38],fiori:[[24,40]]},()=>m(110,1.45,B({dx:4,dy:3}),{y:352})+m(312,1.45,B({rame:1,dx:-4,dy:5}))+m(236,1.1,F.palla())+s('M160 340h26M156 326h18',3.4,L)),
scena('rosa',{sole:[200,130,60]},()=>m(100,1.55,B({o:'ride',a2:[54,-30]}))+m(302,1.55,B({rame:1,o:'ride',a1:[-54,-30]}))+m(200,1.1,F.palla(),{a:'corre'})),
scena('tramonto',{sole:[200,220,70],stelle:1},()=>m(110,1.5,B({o:'ride',a2:[52,-94]}))+m(320,1.2,B({rame:1,o:'ride',a1:[-50,-94]}))+m(214,1.2,F.cuore(),{y:150}))],
()=>C(B({o:'dorme'}),164,412,.85)+C(B({rame:1,o:'dorme'}),270,412,.85));
// 30 buonanotte
V(()=>C(F.stella(12,{muta:1}),150,280,1)+C(F.stella(9,{muta:1}),286,290,1)+C(B({o:'dorme'}),217,412,1.15)+C(F.zz(O),262,300,1),[
scena('tramonto',{sole:[310,250,46],stelle:1},()=>m(170,1.75,B({a2:[52,-88]}))),
scena('notte',{luna:[300,90,40]},()=>m(200,1.5,B({o:'ride',a2:[52,-90]}))+m(60,1,F.bocciolo(70))+m(100,1,F.bocciolo(50))+m(330,1,F.bocciolo(64))+m(366,1,F.bocciolo(46))+s('M30 130q40-16 80 0t70-6',4,'#a9b8e0',.8)),
scena('casanotte',{stanza:1},()=>m(310,1,F.finestra(130,170,stelle(6)+luna(26,-120,18),'#1d2a72'),{y:230})+m(150,1.75,B({o:'dorme',a1:[-16,-58]}))),
scena('casanotte',{stanza:1},()=>m(310,1,F.finestra(130,170,stelle(6)+luna(26,-120,18),'#1d2a72'),{y:220})+`<rect x="30" y="286" width="340" height="66" rx="16" fill="${K}"/><rect x="22" y="210" width="16" height="142" rx="8" fill="${K}"/>`+e(110,276,66,24,'#fff6e2')+g('translate(196 268) rotate(-84) scale(1.2)',B({o:'dorme'}))+p('M170 230Q260 204 366 250V330H170z',A)+[[210,256],[262,246],[310,264],[236,298],[290,304],[342,300]].map(([x,y])=>`<path transform="translate(${x} ${y})" fill="${L}" d="M0-8L2-2 8 0 2 2 0 8-2 2-8 0-2-2z"/>`).join('')+m(130,1.2,F.zz('#fff'),{y:200}))],
()=>C(B({o:'dorme'}),217,412,1.05)+C(F.zz(O),262,310,1));
// La principessina sul pisello
const RE=(o={})=>F.reale({h:112,barba:1,mantello:1,...o}), REGINA=(o={})=>F.reale({...nonna,h:112,...o}), PRINCIPE=(o={})=>F.reale({mantello:1,h:112,...o}), PRINCIPESSA=(o={})=>F.reale({gonna:1,trecce:1,h:104,...o});
V(()=>C(F.lettone([10,8],{w:128,sponda:60}),217,412,1)+C(g('scale(.8)',F.sdraiata()),221,281,1),[
scena('giorno',{sole:[330,70,34],nuvole:[[40,70,.8],[210,50,.6]],fiori:[[24,44],[380,52]],dietro:()=>m(70,.62,F.castello(),{y:262})+m(330,.78,F.castello(),{y:300})},()=>m(190,1.55,PRINCIPE({a1:[-26,-40],a2:[36,-88],o:'ride'}),{a:'corre'})),
scena('tramonto',{sole:[90,210,56],stelle:1,dietro:()=>m(306,1.15,F.castello(),{y:345})},()=>m(130,1.6,PRINCIPE({o:'dorme',a2:[14,-44]}),{r:5})),
scena('pioggia',{nuvole:[[20,80,1.3],[150,60,1.5],[270,84,1.3]],cn:'#2f4560'},()=>m(210,1.55,F.castello())+m(80,1.15,F.lampo(),{y:84})+m(330,1.3,F.lampo(),{y:80})+m(200,1,F.gocce(34,400),{y:120})+m(200,1,F.gocce(34,400),{y:240})),
scena('pioggia',{nuvole:[[10,70,1.2]],cn:'#2f4560'},()=>`<rect x="216" y="0" width="184" height="352" fill="${K}"/><path d="M252 352V176Q312 96 372 176V352z" fill="#ffd98a"/>`+m(318,1.4,g('scale(-1 1)',RE({a2:[34,-58]})))+m(262,1,F.lanterna(),{y:300})+m(112,1.55,PRINCIPESSA({a1:[-24,-50],a2:[26,-60]}),{r:-3})+[[70,200],[154,214],[62,262],[166,270],[84,318],[146,322]].map(([x,y])=>m(x,.34,F.goccia(),{y})).join('')+e(112,356,70,7,'#8fdcf0',.8)+m(108,1,F.gocce(22,216),{y:80})+m(108,1,F.gocce(22,216),{y:210})),
scena('casanotte',{stanza:1},()=>m(330,.8,F.finestra(110,150,F.gocce(12,110)+g('translate(0 -80)',F.gocce(12,110)),'#1d2a72'),{y:190})+m(270,1.12,F.lettone([0,0],{pisello:0}))+m(262,1.7,F.pisello(9),{y:319})+m(96,1.6,REGINA({a2:[52,-52]}))+e(262,303,40,40,'#e4f7c8',.16)),
scena('casanotte',{stanza:1},()=>m(210,1,F.lettone([20,20],{w:210}))+m(352,1.12,F.scala(228))+m(66,1.25,REGINA({a1:[-20,-62],a2:[22,-92],o:'ride'}))),
scena('casa',{stanza:1},()=>m(330,.8,F.finestra(110,150,e(0,-70,28,28,'#fff1bd'),'#8fd0e0'),{y:200})+m(214,1.55,PRINCIPESSA({a1:[-24,-70],a2:[24,-70],grida:1}))+m(78,1.35,RE({a2:[22,-52]}))+m(338,-1.3,REGINA({a2:[24,-64]}))),
scena('casa',{stanza:1},()=>m(290,1,F.pensiero(m(0,.32,F.lettone([20,20]),{y:29})),{y:92})+m(204,1.55,PRINCIPESSA({o:'ride',a1:[-18,-46],a2:[18,-46]}))+m(80,1.4,REGINA({a1:[-14,-60],a2:[30,-94],o:'ride'}))+m(332,-1.4,PRINCIPE({a2:[26,-70],o:'ride'}))),
scena('rosa',{sole:[200,170,74],fiori:[[24,50],[60,38],[344,40],[380,52]],dietro:()=>m(200,1.15,F.castello(),{y:318})},()=>m(146,1.6,PRINCIPE({o:'ride',a2:[32,-56]}))+m(254,-1.6,PRINCIPESSA({o:'ride',a2:[32,-58]}))+m(200,1.5,F.cuore(),{y:126,a:'dond'})+m(140,.8,F.cuore(),{y:84})+m(262,.8,F.cuore(),{y:78})),
scena('casa',{stanza:1},()=>[34,128,272,366].map(x=>m(x,1.1,F.colonna(),{y:348})).join('')+e(200,190,96,96,'#fff1cf',.28)+m(200,1.35,F.teca())+m(76,1.25,P({...bimba,a2:[28,-74],o:'ride'}))+m(330,-1.25,P({...nonno,h:104,a2:[26,-56]})))],
()=>C(F.teca(),217,418,1.05));
// I vestiti nuovi dell'imperatore (pagine col testo lungo: del disegno si vede da y=121 in giu')
{const IM=(o)=>F.imperatore(o),LUI=F.magro,LUI2=F.basso,TELE=(...a)=>F.telaio(...a),sala=(t,fn)=>scena(t,{stanza:1},fn);
const strada=(x=0)=>'<g opacity=".42">'+m(30+x,1,F.casa(76,150),{y:350})+m(118+x,1,F.casa(66,118),{y:350})+m(300-x,1,F.casa(70,124),{y:350})+m(378-x,1,F.casa(76,156),{y:350})+'</g>';
const corte=(xs,o={})=>xs.map((x,i)=>m(x,(i%2?-1:1)*1.05,F.cortigiano(i,{o:i%3?0:'ride',...o}))).join('');
V(()=>C(IM({nudo:1,o:'ride',a2:[46,-92]}),217,412,1.2),[
sala('casa',()=>[40,92,144].map((x,i)=>s(`M${x} 176l-14 12M${x} 176l14 12`,4)+p(`M${x-24} 192L${x} 180L${x+24} 192L${x+14} 208V280H${x-14}V208z`,[A,'#e2574c','#fff1cf'][i])).join('')+s('M14 172H170',6)+m(330,1,F.specchio(),{y:350})+m(232,1.5,IM({a2:[42,-84],o:'ride'}))),
scena('giorno',{sole:[210,170,30],colli:0,dietro:()=>m(210,.95,F.castello(),{y:330})+strada()},()=>m(166,1.1,LUI({a2:[30,-88],o:'ride'}))+m(236,1.1,LUI2({a1:[-24,-60],a2:[30,-70],o:'ride'}))+m(278,.8,F.gomitolo())),
sala('casa',()=>m(110,1.5,IM({a2:[56,-60],o:'ride'}))+m(204,1,F.sacco())+m(276,-1.25,LUI({a2:[40,-52],o:'ride'}))+m(344,-1.25,LUI2({a2:[34,-50],o:'ride'}))),
sala('casanotte',()=>m(112,1.05,TELE())+m(290,-1.05,TELE())+m(200,1.15,LUI({a1:[-34,-74],a2:[30,-84],o:'ride'}))+m(362,-1.05,LUI2({a2:[30,-60],o:'ride'}))+m(30,.9,F.sacco())+m(246,.7,F.gomitolo())+m(270,.7,F.gomitolo('#ffd166'))),
sala('casa',()=>m(300,.95,F.pensiero(m(0,.46,TELE(),{y:30})),{y:176})+m(190,1.5,IM({a2:[18,-88],a1:[-44,-40]}))+m(60,1.15,F.ministro({a2:[22,-50]}))),
sala('casa',()=>m(262,1.2,TELE())+m(110,1.45,F.ministro({a1:[-30,-80],a2:[32,-82],grida:1}))+m(360,-1.15,LUI({a2:[34,-80],o:'ride'}))),
sala('casa',()=>m(200,1.15,TELE())+m(70,1.35,F.ministro({a2:[18,-76]}))+m(306,-1.25,LUI({a2:[48,-88],o:'ride'}))+m(362,-1.2,LUI2({a2:[40,-66],o:'ride'}))),
sala('casa',()=>m(96,1.1,TELE())+m(206,-1.5,F.ministro({a1:[-22,-84],a2:[34,-84],o:'ride'}))+m(318,-1.25,LUI2({a2:[24,-70],o:'ride'}))),
sala('casanotte',()=>m(250,1.15,TELE())+m(80,1.25,LUI({a1:[-30,-56],a2:[30,-54],o:'ride'}))+m(128,.95,F.sacco())+m(36,.8,F.sacco())+m(352,-1.2,LUI2({a2:[34,-60],o:'ride'}))+[170,196].map((x,i)=>m(x,.7,F.gomitolo(i?ORO:A))).join('')),
sala('casa',()=>m(250,1.2,TELE())+m(110,1.35,F.ufficiale({a1:[-20,-50],a2:[24,-86]}))+m(352,-1.2,LUI({a2:[36,-86],o:'ride'}))),
sala('casa',()=>m(270,1.45,IM({a2:[40,-76],o:'ride'}))+m(110,1.4,F.ufficiale({a1:[-30,-80],a2:[40,-88],o:'ride'}))),
sala('casa',()=>m(300,1.1,TELE())+m(382,-1.1,LUI({a2:[34,-84],o:'ride'}))+m(182,1.35,IM({a2:[36,-60]}))+m(96,1.15,F.ministro({a2:[40,-76],o:'ride'}))+m(40,1.1,F.ufficiale({a2:[38,-76],o:'ride'}))),
sala('casa',()=>m(296,1.25,TELE())+m(150,1.5,IM({a1:[-46,-88],a2:[46,-90],grida:1}))+m(40,1.05,F.cortigiano(1))),
sala('rosa',()=>m(200,1.45,IM({a1:[-54,-66],a2:[54,-66],o:'ride'}))+m(66,1.2,LUI({a2:[34,-60],o:'ride'}))+m(334,-1.2,LUI2({a2:[34,-56],o:'ride'}))+[[104,268],[296,280]].map(([x,y])=>e(x,y,8,8,ORO)+p(`M${x-5} ${y+6}l-3 17 8-6 8 6-3-17z`,'#e2574c')).join('')),
sala('casanotte',()=>[24,48,72,96,120,144,168,192,216,240,264,288,312,336,360,384].map((x,i)=>m(x,.8,F.candela(18+i*7%16),{y:172})).join('')+s('M0 174H400',4)+m(320,.95,TELE())+m(120,1.3,LUI({a1:[-26,-70],a2:[40,-78],o:'ride'}))+m(186,1.05,F.forbici(),{y:262,r:62})+m(244,-1.2,LUI2({a1:[-20,-40],a2:[26,-72],o:'ride'}))),
sala('casa',()=>m(300,1.45,IM({a1:[-40,-60],a2:[40,-50],o:'ride'}))+m(80,1.25,LUI({a1:[-30,-96],a2:[44,-96],o:'ride'}))+m(176,1.2,LUI2({a1:[-34,-88],a2:[34,-90],o:'ride'}))+`<path d="M34 236Q74 250 128 234M34 236V318M128 234V318M138 246Q174 256 214 244V318M138 246V318" fill="none" stroke="${L}" stroke-width="2.6" stroke-dasharray="3 9" stroke-linecap="round" opacity=".85"/>`),
sala('casa',()=>m(322,1.15,F.specchio(m(4,.98,IM({nudo:1,o:'ride'}),{y:-18})))+m(180,1.5,IM({nudo:1,a1:[-48,-70],a2:[46,-84],o:'ride'}))+m(56,1.15,LUI2({a2:[52,-40],o:'ride'}))+m(20,.9,F.cortigiano(0,{a2:[20,-90]}))),
sala('casa',()=>m(300,1.4,IM({nudo:1,a2:[42,-84]}))+[160,76].map((x,i)=>g(`translate(${x} 352) rotate(16) scale(1.2)`,P({h:78,cap:'lana',a1:[36,-34],a2:[42,-42]}))).join('')+`<path d="M250 304Q206 336 120 316" fill="none" stroke="${L}" stroke-width="2.6" stroke-dasharray="3 9" stroke-linecap="round"/>`),
scena('giorno',{sole:[0,-300,10],colli:0,dietro:()=>strada()+F.festoni(40,200,196)+F.festoni(200,366,196)},()=>m(226,1.02,F.baldacchino(150,176))+m(226,1.22,IM({nudo:1,a2:[44,-86],o:'ride'}))+[118,66].map(x=>g(`translate(${x} 352) rotate(14) scale(.98)`,P({h:78,cap:'lana',a1:[36,-34],a2:[42,-42]}))).join('')+m(330,-1,F.cortigiano(1,{a2:[26,-96],o:'ride'}))+m(376,-1,F.cortigiano(2,{a2:[22,-96],o:'ride'}))),
scena('giorno',{sole:[0,-300,10],colli:0,dietro:()=>strada()},()=>m(250,1.5,IM({nudo:1,a1:[-44,-40],a2:[44,-40]}))+m(110,1.35,P({h:62,a1:[-14,-22],a2:[34,-54],grida:1}))+m(48,1.3,F.persona({h:108,barba:1,a1:[-10,-84],a2:[22,-50]}))+m(360,-1.1,F.cortigiano(1,{a2:[10,-76],grida:1})))],
()=>C(F.telaio(),217,412,1.15));
}
// Pollicina, cinque capitoli (pagine col testo lungo: si vede da y=121 in giu')
TINTE.tana=['#4a2f1c','#7a5230','#a87746','#5a3a22','#4a2f1c','#24140c','#ffdc8a','#2f9c97','#ffeab0'];
{const G=F.polli,S=F.polliSeduta,R=F.rana,T=F.talpone,W=F.rondine;
const onde=(y,c)=>Array.from({length:14},(_,i)=>s(`M${(i*67+13)%380} ${y+10+(i*29)%(390-y)}q9-6 18 0t18 0`,2.6,c,.75)).join('');
const lago=(y=292)=>`<rect y="${y}" width="400" height="120" fill="#3f9fc0"/>`+s(`M0 ${y}H400`,3,'#c9f0f5',.8)+onde(y,'#c9f0f5');
const SX=(x,y,sc,f)=>m(x,sc,f,{y}),FO=(x,y,w=110)=>m(x,1,F.ninfea(w),{y});
// il maggiolino tiene Pollicina con le zampine
const rapita=(x,y,sc=1)=>m(x,sc,F.maggiolino({vola:1}),{y})+m(x,sc*.8,G({a1:[-12,-88],a2:[14,-88],grida:1}),{y:y+58*sc});
// galleria: volta di terra scura con le radici
const volta=(foro)=>p(foro?`M0 0H${foro-34}Q${foro-28} 150 ${foro-44} 178Q80 150 0 200zM400 0H${foro+34}Q${foro+26} 150 ${foro+46} 176Q340 158 400 196z`:'M0 0H400V196Q300 150 200 168T0 200z')+(foro?`<path d="M${foro-34} 0H${foro+34}L${foro+92} 352H${foro-92}z" fill="#fff2b8" opacity=".5"/>`:'')+[40,96,160,300,356].filter(x=>!foro||Math.abs(x-foro)>50).map((x,i)=>s(`M${x} 150q${i%2?8:-8} 24 0 44`,3,'#8a6238')).join('');
const tana=(fn,foro)=>scena('tana',{colli:0,erba:0,dietro:()=>volta(foro)},fn);
const casaT=(fn)=>tana(()=>m(348,.9,F.tavola(90))+m(348,.8,F.tazza?F.tazza():'',{y:300})+[14,34,54,24,44].map((x,i)=>e(x,346-(i>2?12:0),11,7,ORO)).join('')+fn());
const giunchi=(xs,y=300)=>xs.map((x,i)=>m(x,1,s(`M0 0Q4-50 ${i%2?8:-6}-${88+i%3*14}`,4,'#2f6f3a')+e(i%2?8:-6,-(90+i%3*14),5,13,'#7a4a24'),{y})).join('');
const M=F.maggiolino,sega=(x,y,r)=>g(`translate(${x} ${y}) scale(${r})`,F.gigliacqua('#ffd84a'));

// 1. il fiore, il rospo
V(()=>C(F.tulipano({h:70,aperto:1,dentro:m(0,.95,G({o:'ride',a1:[-26,-80],a2:[26,-82]}),{y:4})}),217,412,1.25),[
scena('casa',{stanza:1},()=>m(110,1.35,P({gonna:1,crocchia:1,a1:[-22,-50],a2:[36,-60]}))+m(286,-1.35,P({gonna:1,cap:'piuma',mantello:1,bastone:-30,h:100,a2:[44,-62]}))+m(196,1,e(0,0,8,5,ORO)+e(0,0,18,14,'#ffe9a0',.3),{y:262})+m(362,.8,F.pentola())),
scena('casa',{stanza:1},()=>m(300,.95,F.finestra(110,120,'','#8fd0e0'),{y:276})+m(228,1,p('M-26 0L-34-44H34L26 0z','#b9603a')+s('M-37-44H37',8,'#c9764a'))+m(228,.92,F.tulipano({h:84,aperto:1,dentro:m(0,.86,G({o:'ride',a2:[24,-84]}),{y:4})}),{y:310})+m(100,1.4,P({gonna:1,crocchia:1,a2:[40,-86],a1:[-28,-76],o:'ride'}))),
scena('casa',{stanza:1},()=>s('M0 330H400',16)+m(118,1.35,F.noce(1),{y:314})+m(275,1,e(0,0,118,22,'#fff6e2')+e(0,-3,96,15,'#3f9fc0'),{y:312})+m(275,1.15,p('M-50-12Q0 10 50-14Q34 12 0 12Q-34 12-50-12z','#e2574c')+m(-4,.92,S({o:'ride',a1:[-26,-16],a2:[26,-18]}),{y:0})+s('M-34-30L-52 10M20-30L44 10',2.6,'#fff'),{y:304})+[164,190,222,256,294,330,362,386].map((x,i)=>m(x,.36,F.fior({h:26}),{y:i%2?336:330})).join('')),
scena('casanotte',{stanza:1},()=>m(280,1.05,F.finestra(130,130,stelle(9,120)+luna(34,-70,15),'#24306e'),{y:286})+s('M250 210l14 16-8 10 16 14',3,'#fff')+s('M0 330H400',16)+m(110,1.15,F.noce(),{y:314})+m(296,-1.75,R(),{y:322})),
scena('notte',{luna:[330,166,20],dietro:()=>lago(312)},()=>giunchi([14,34,384,366],330)+p('M0 330Q110 318 190 352V400H0z')+p('M400 330Q320 326 260 354V400H400z')+m(84,1.5,R(),{y:338})+m(176,1.1,F.noce(),{y:352})+m(306,-1.5,R({ride:1}),{y:346})),
scena('alba',{sole:[70,190,24],dietro:()=>lago(286)},()=>[[40,330,44],[370,346,50],[330,300,34]].map(a=>FO(...a)).join('')+sega(352,332,1)+FO(200,344,130)+m(150,.95,F.noce(1),{y:342})+m(236,1.15,S({piange:1,a2:[12,-38]}),{y:342})),
scena('giorno',{dietro:()=>lago(286)},()=>giunchi([12,30,50],330)+sega(76,330,1.2)+sega(24,346,1)+m(120,1.55,R(),{y:350})+m(66,1.2,R({ride:1}),{y:362})+FO(290,342,104)+m(306,-1.1,S({piange:1,a1:[-14,-60]}),{y:340})+m(236,.62,F.noce(1),{y:338})),
scena('giorno',{sole:[330,170,20],dietro:()=>lago(280)},()=>m(50,.95,R(),{y:304})+m(92,.6,F.noce(1),{y:292})+FO(212,326,116)+m(212,1.2,S({piange:1}),{y:324})+[[90,362,1,A],[150,380,1,'#ffd84a'],[262,384,-1,A],[318,366,-1,'#ffd84a'],[364,346,-1,A]].map(([x,y,v,c])=>g(`translate(${x} ${y}) scale(${v*1.1} 1.1) rotate(-24)`,F.pesce(c))).join(''))],
()=>C(F.ninfea(92)+S({o:'ride',a2:[24,-60]}),217,404,1.3));

// 2. il viaggio, i maggiolini, l'inverno
V(()=>C(g('rotate(-6)',F.farfalla({c:'#fff'})),217,340,2),[
scena('giorno',{sole:[330,170,24],nuvole:[[90,160,.7]],dietro:()=>'<g opacity=".5">'+m(60,.8,F.casa(60,60),{y:290})+m(130,.8,F.casa(50,84),{y:290})+m(190,.7,F.casa(60,56),{y:290})+'</g>'+lago(288)},()=>FO(200,344,124)+m(180,1.25,S({o:'ride',a2:[28,-62]}),{y:342})+m(272,1.05,F.farfalla({c:'#fff'}),{y:300})+m(40,1.2,F.uccello(),{y:270})),
scena('giorno',{dietro:()=>lago(300)},()=>m(20,1.7,F.albero('#4f9a4c'),{y:330})+rapita(200,238,1.1)+FO(300,350,84)+s('M290 346Q300 320 318 316',3,A)+m(330,.95,F.farfalla({c:'#fff'}),{y:308})),
scena('prato',{colli:0,erba:0},()=>p('M0 340Q200 300 400 336V400H0z','#7a5230')+p('M30 330C100 270 300 270 372 322C300 366 100 370 30 330z','#5f9455')+s('M30 330Q200 306 372 322',3,'#a9c25a')+m(130,1.1,S({o:'ride'}),{y:326})+m(210,1.15,M(),{y:330})+m(282,1.1,M({gonna:1,c:'#b5702f'}),{y:328})+m(342,1,M({gonna:1,c:'#7a4a24'}),{y:326})+m(52,1,M({c:'#7a4a24'}),{y:324})),
scena('prato',{sole:[60,170,22]},()=>m(220,1,s('M0 0Q8-46 0-86',6,'#3f8f4f')+g('translate(0 -90) scale(1 .5)',petali(0,0,40,14,11,26,'#fff',1))+e(0,-92,32,15,ORO)+m(-6,1.05,S({piange:1,a2:[12,-38]}),{y:-94}))+m(330,.8,M({vola:1}),{y:206})+m(382,.6,M({vola:1}),{y:180})+m(70,.8,F.fior({h:70}))),
scena('prato',{sole:[336,172,24]},()=>m(150,1.05,F.trifoglio({h:176}))+m(260,.8,F.trifoglio({h:120}))+s('M98 232Q104 290 124 300M208 232Q204 290 190 300',2.4,'#a9c25a')+p('M104 294Q158 336 210 294Q200 326 158 328Q114 326 104 294z','#a9c25a')+m(156,.95,S({o:'ride',a2:[24,-46]}),{y:312})+m(330,.9,F.fior({h:92}))+m(54,.8,F.fior({h:70}))+m(300,.9,F.uccello({}),{y:196})),
scena('neve',{neve:1},()=>m(130,1.1,F.trifoglio({secco:1,h:160}))+m(230,1.4,G({o:'dorme',a1:[14,-40],a2:[18,-34]}))+g('translate(214 300) rotate(74) scale(2.1 1.7)',F.foglia('#b9783a'))+m(330,.8,F.trifoglio({secco:1,h:110}))),
scena('neve',{neve:1},()=>[20,52,84,118,232,262].map((x,i)=>m(x,1.5,F.stoppia(56+i%3*16))).join('')+m(172,1.25,G({a1:[14,-40],a2:[20,-38]}))+p('M250 356Q276 262 336 262Q390 262 404 356z','#7a5230')+p('M302 354V322Q302 296 328 296Q354 296 354 322V354z','#ffdc8a')+m(330,1,F.stoppia(40),{y:266})+m(364,1,F.stoppia(50),{y:276})),
scena('neve',{neve:1,fiocchi:0},()=>p('M190 0H400V400H190Q214 300 200 240T190 0z','#7a5230')+p('M236 354V258Q236 206 300 206Q380 206 400 240V354z','#ffdc8a')+m(320,-1.6,F.topo({o:'ride',cappello:1}))+[372,392,382].map((x,i)=>e(x,346-(i==2?12:0),12,8,ORO)).join('')+m(140,1.35,G({a1:[30,-44],a2:[34,-50]}))+m(40,1.5,F.stoppia(64)))],
()=>C(F.topo({o:'ride',cappello:1}),210,412,1.6));

// 3. il talpone e la rondine
V(()=>C(T({legno:1}),200,412,1.35),[
casaT(()=>m(110,1.35,G({o:'ride',a1:[-22,-44],a2:[30,-72]}))+m(210,-1.7,F.topo({o:'ride',cappello:1}))),
casaT(()=>m(100,1.3,G({a1:[-34,-66],a2:[34,-66],grida:1}))+m(278,-1.45,T({cilindro:1}))+m(184,.8,F.topo({o:'ride'}))+m(146,.9,F.nota(L),{y:240})+m(176,.8,F.nota(L),{y:216})),
tana(()=>m(240,1.35,T({legno:1}))+m(120,1.15,G({a2:[24,-50]}))+m(48,1.05,F.topo())),
tana(()=>m(214,1.25,W({giace:1}))+m(330,-1.1,T())+m(80,1.15,G({a1:[-14,-40],a2:[12,-72]})),210),
tana(()=>m(190,1.05,W({giace:1}))+m(318,-1.35,T())+m(56,1.15,F.topo({cappello:1})),180),
tana(()=>m(190,1.35,W({giace:1}))+g('translate(326 350) scale(-1.15 1.15) rotate(18)',G({o:'dorme',a1:[24,-40],a2:[30,-52]}))+m(46,.6,T({legno:1}))),
tana(()=>m(180,1.4,W({giace:1}))+p('M76 352Q90 296 190 292Q236 292 240 352z','#d9b45a')+Array.from({length:16},(_,i)=>s(`M${84+i*9.6} 350l${i%2?16:-6}-${34+i%4*6}`,2,i%2?'#a8842e':'#f2dc96')).join('')+[92,118,150,236,256].map((x,i)=>e(x,350,13,8,'#fff6e2')).join('')+m(318,-1.2,G({a1:[34,-28],a2:[38,-38],o:'dorme'}))),
tana(()=>m(180,1.4,W({giace:1,sveglia:1}))+p('M76 352Q90 300 180 296Q226 296 232 352z','#d9b45a')+m(334,-1.2,G({a1:[-30,-70],a2:[30,-70],grida:1})))],
()=>C(W({giace:1}),217,412,1.05));

// 4. l'addio alla rondine e il corredo
V(()=>C(W(),214,406,1.9),[
tana(()=>m(170,1.4,W({giace:1,sveglia:1}))+p('M66 352Q80 306 164 300Q212 300 220 352z','#4f9a4c')+m(332,-1.25,G({a2:[30,-54]}))+m(292,1,s('M0 0L-4-26',5,'#bfe08a')+e(-4,-28,20,20,'#d9f59a',.4)+e(-4,-28,8,8,'#eeffc0'),{y:292})),
tana(()=>m(150,1.5,W())+m(290,-1.25,G({a1:[34,-50],a2:[38,-58],o:'ride'}))+m(236,1,p('M-18-8Q0 6 18-8Q12 10 0 10T-18-8z','#e4607e')+e(0,-5,13,3,'#7fd4ee'),{y:286})),
tana(()=>m(190,1.6,W({canta:1}))+m(310,-1.3,G({a2:[30,-84],o:'ride'})),200),
scena('prato',{sole:[320,170,26]},()=>[14,40,66,280,306,332,358,384].map((x,i)=>m(x,1.15,F.spiga(120+i%3*26,i%2?5:-5))).join('')+m(170,1.35,G({a2:[30,-88],piange:1}))+m(216,.9,W({vola:1}),{y:182})),
casaT(()=>m(270,-1.7,F.topo({cappello:1}))+m(110,1.35,G({a1:[-14,-44],a2:[20,-46]}))+[0,1,2].map(i=>`<rect x="26" y="${330-i*13}" width="46" height="11" rx="4" fill="${['#fff6e2','#e4607e','#fff6e2'][i]}"/>`).join('')),
tana(()=>m(180,1.1,F.filatoio())+m(90,1.2,G({a1:[30,-56],a2:[40,-60]}))+[252,296,340,384].map((x,i)=>m(x,.8,F.ragno({f:120+i%2*30}),{y:228+i%2*26})).join('')+m(330,-1,T({cilindro:1}))),
scena('tramonto',{sole:[210,236,30]},()=>[20,48,76,104,296,324,352,382].map((x,i)=>m(x,1.25,F.spiga(118+i%3*24,i%2?7:-7))).join('')+m(200,1.35,G({a1:[-30,-86],a2:[30,-88]}))),
casaT(()=>m(90,1.3,G({piange:1,a2:[12,-66]}))+m(196,-1.35,F.topo({cappello:1}))+m(300,-1.4,T({cilindro:1})))],
()=>C(F.soleFaccia(40),217,320,1.4));

// 5. nei paesi caldi
const inVolo=(x,y,sc,o={})=>m(x,sc,W({vola:1})+m(6,.62,S({o:'ride',a2:[22,-30],...o}),{y:-12}),{y});
V(()=>C(W({vola:1})+m(6,.62,S({o:'ride',a2:[22,-30]}),{y:-12}),226,358,1.25),[
scena('tramonto',{sole:[330,220,26]},()=>[20,52,90,290,330,376].map((x,i)=>m(x,1.3,F.stoppia(36+i%3*10))).join('')+m(214,1,F.fior({h:84}))+m(166,1.35,G({a1:[34,-54],a2:[34,-66],piange:1}))+m(110,.85,W({vola:1}),{y:176})),
scena('tramonto',{sole:[60,220,24]},()=>m(150,1.6,W())+m(276,-1.4,G({piange:1,a1:[34,-50],a2:[-22,-54]}))+m(350,1.3,F.stoppia(44))+m(30,1.3,F.stoppia(50))),
scena('tramonto',{sole:[320,190,26]},()=>m(120,1.7,W({canta:1}))+m(230,-1.4,G({a1:[-20,-84],a2:[30,-76]}))+m(350,1,p('M-48 4Q-30-44 0-44Q34-44 50 4z','#4a2f1c')+e(0,-6,17,12))+m(352,-.62,T(),{y:350})),
scena('neve',{sole:[330,170,22],colli:0,erba:0,fiocchi:0,nuvole:[[60,180,.8]],dietro:()=>m(60,1.2,F.monte(190,130),{y:400})+m(330,1.3,F.monte(200,150,'#5a6ea0'),{y:410})+m(200,1,F.monte(210,120,'#7d90bd'),{y:410})},()=>inVolo(204,268,1.45)+nuvola(330,330,.8,'#fff')+nuvola(60,346,.9,'#fff')),
scena('giorno',{sole:[336,168,24]},()=>m(60,1.05,F.agrumi())+m(150,.9,F.agrumi('#ffe14a'))+m(352,1.05,F.vite())+m(216,1,P({h:58,a1:[-20,-56],a2:[24,-60],o:'ride'}))+m(266,.42,F.farfalla(),{y:262})+m(268,-.9,P({h:58,gonna:1,trecce:1,a2:[24,-62],o:'ride'}))+inVolo(196,196,.62)),
scena('giorno',{sole:[40,170,20],dietro:()=>lago(330)},()=>m(26,1.5,F.albero('#4f9a4c'),{y:352})+m(258,1.22,F.palazzo(),{y:340})+inVolo(120,232,.75)),
scena('giorno',{sole:[340,170,20]},()=>g('translate(70 336) rotate(84)',`<rect x="-15" y="-60" width="30" height="110" fill="#fffdf4"/>`+s('M-6-58V48M6-58V48',2,'#d9cfb6'))+g('translate(350 340) rotate(96)',`<rect x="-14" y="-40" width="28" height="80" fill="#fffdf4"/>`+s('M-5-38V38M6-38V38',2,'#d9cfb6'))+m(272,1.15,F.biancofiore({h:84,dentro:m(0,.62,F.principe({o:'ride'}),{y:2})}))+m(160,1,F.biancofiore({h:46}))+m(166,1.05,G({a1:[-22,-84],a2:[24,-84],o:'ride'}),{y:342})+m(66,.95,W(),{y:312})),
scena('rosa',{sole:[60,180,22]},()=>m(262,1.7,F.biancofiore({h:50,dentro:m(0,.6,F.principe({o:'ride',a1:[-26,-60],a2:[24,-66]}),{y:2})}))+m(150,1.2,G({a2:[30,-60],o:'ride'}))+m(56,1.15,W())),
scena('rosa',{sole:[200,190,28]},()=>[34,366].map((x,i)=>m(x,.95,F.biancofiore({h:70,dentro:m(0,.5,i?F.principe({corona:0}):G({ali:1}),{y:0})}))).join('')+m(160,1.4,F.principe({corona:0,a2:[40,-76],o:'ride'}))+m(250,-1.4,G({corona:1,a1:[-20,-40],a2:[30,-54],o:'ride'}))),
scena('rosa',{sole:[330,180,22]},()=>[50,130,210,290,366].map((x,i)=>m(x,.78,F.biancofiore({h:40+i%2*20}))).join('')+m(130,1.05,G({ali:1,corona:1,a1:[-30,-70],a2:[30,-70],o:'ride'}),{y:266})+m(222,1.05,F.principe({a1:[-28,-64],a2:[30,-74],o:'ride'}),{y:262})+m(330,.9,W({vola:1}),{y:196}))],
()=>C(F.nido()+m(4,.95,W({canta:1}),{y:-16}),217,404,1.35));
}
// Cenerentola, due capitoli
{const Z=F.cen,Q=F.gala,D=F.dama,CO=F.comare,PR=PRINCIPE,sala=(t,fn)=>scena(t,{stanza:1},fn);
const topini=(xs)=>xs.map((x,i)=>m(x,.5,F.topo({o:'ride'}),{y:352})).join('');
const ballo=(fn)=>scena('rosa',{stanza:1},()=>[36,120,280,364].map(x=>m(x,1,s('M0 0V-230',12,'#fff',.18))).join('')+m(200,1,s('M0-60V-22',3,ORO)+s('M-46-14Q0 14 46-14M-28-8Q0 6 28-8',4,ORO)+[-46,-28,0,28,46].map(x=>m(x,.55,F.candela(20),{y:-12})).join(''),{y:176})+fn());
const notte=(fn,o={})=>scena('notte',{luna:[330,170,20],...o},fn);
const finestra=(x,y=276,sc=.85,d)=>m(x,sc,F.finestra(110,130,d||stelle(6,100)+luna(24,-80,14),'#24306e'),{y});
V(()=>C(F.zucca(),217,412,1.7)+m(286,.9,F.topo({o:'ride'}),{y:412}),[
sala('casa',()=>m(88,1.3,P({h:112,barba:1,a2:[28,-60]}))+m(26,1.15,Z({h:78,a2:[24,-50]}))+m(196,1.35,D(2,{a1:[-34,-60],a2:[36,-86]}))+m(284,1.05,D(0))+m(352,1.05,D(1))),
sala('casa',()=>m(96,1.4,D(2,{a2:[46,-84],grida:1}))+m(230,1.3,Z({a1:[24,-34],a2:[34,-30]}))+m(290,1.1,F.secchio())+m(352,1.1,F.scala(150))+m(194,1,e(0,0,20,4,'#bfeaf5'),{y:350})),
sala('casanotte',()=>p('M0 0H400V210L200 110L0 210z','#100f2e')+finestra(300,280,.6)+p('M40 352V332Q100 312 176 332V352z','#b98b45')+[50,74,100,128,156].map((x,i)=>s(`M${x} 334l${i%2?8:-8}-14`,3,'#d9b45a')).join('')+m(230,1.3,Z({a1:[-20,-40],a2:[20,-44]}))+m(350,.6,F.topo())),
sala('casanotte',()=>m(310,1.15,F.camino())+m(196,1.35,Z({a2:[34,-56],a1:[-18,-40]}))+e(204,351,60,8,'#6b6478')+m(120,1.15,F.scopa(),{r:8})+m(40,.95,D(0,{a2:[34,-76],o:'ride'}))),
sala('casa',()=>m(80,1.25,D(0,{a1:[-30,-90],a2:[34,-90],o:'ride'}))+m(166,1.15,D(1,{a2:[34,-84],o:'ride'}))+m(320,1.1,F.tavola(120))+m(262,1.25,Z({a2:[38,-66]}))+p('M300 278h70l-6 14h-60z','#fff6e2')+m(318,1,p('M-14 0H16L10-14H-8z','#5d6a78')+s('M-6-14q8-10 16 0',3),{y:280})),
sala('casa',()=>m(330,1.1,F.specchio())+m(220,1.35,D(0,{a2:[36,-80],o:'ride'}))+m(134,1.2,D(1,{a1:[-34,-80],a2:[30,-90],o:'ride'}))+m(46,1.15,P({gonna:1,cap:'piuma',a2:[38,-88],o:'ride'}))),
sala('casa',()=>m(236,1.3,D(0,{o:'ride'}))+m(334,1.2,D(1,{a1:[-40,-84],o:'ride'}))+m(140,1.35,Z({a2:[60,-94],a1:[30,-70]}))+m(228,.5,F.fior({h:20}),{y:196})+m(40,.9,F.tavola(70))),
sala('casa',()=>m(326,1.2,F.specchio())+m(224,1.35,D(0,{a1:[-34,-60],a2:[34,-60]}))+m(130,1.25,Z({a1:[44,-60],a2:[50,-68]}))+s('M184 262Q196 268 214 262',3,'#fff6e2')+m(44,1.1,D(1,{a2:[30,-86],grida:1}))),
sala('casanotte',()=>finestra(96,290,1)+m(180,1.35,Z({piange:1,a2:[14,-66]}))+m(320,-1.35,CO({a1:[-20,-50]}))),
notte(()=>m(90,1.2,CO({a2:[40,-54]}))+m(250,1,F.carrozza())+m(364,-1.2,Z({o:'ride',a1:[-22,-88],a2:[28,-88]}))+[[180,220],[320,214],[206,190]].map(([x,y])=>m(x,.6,F.stella(9),{y})).join('')),
notte(()=>m(44,.95,F.trappola())+topini([100,136])+m(180,1.15,CO({a2:[34,-66]}))+m(346,.95,F.cavallo('#a3abbd'),{y:348})+m(284,1.05,F.cavallo())),
sala('casanotte',()=>m(60,1.1,F.trappola())+m(130,.95,F.topo({o:'ride'}))+m(214,1.25,CO({a2:[34,-74]}))+m(328,1.5,P({h:112,barba:1,cap:'piuma',mantello:1,a1:[-30,-50],a2:[24,-70],o:'ride'}))),
notte(()=>m(120,1.05,F.carrozza())+[196,238,280].map((x,i)=>m(x,1,P({h:96,cap:'piuma',sciarpa:1,a2:[20,-70],o:'ride'}))).join('')+[320,352,384].map((x,i)=>m(x,.85,F.lucertola(),{y:346-i%2*10})).join('')+m(30,1.05,CO({a2:[34,-70]}))),
notte(()=>m(96,1.3,CO({a2:[42,-80]}))+m(216,1.5,Q({o:'ride',a1:[-40,-60],a2:[38,-64]}))+m(336,.95,F.carrozza())+[[160,190],[270,186],[250,160]].map(([x,y])=>m(x,.6,F.stella(9),{y})).join(''))],
()=>C(F.carrozza(),217,412,1.3));
V(()=>C(F.scarpina(2.4),222,396,1),[
ballo(()=>m(170,1.35,PR({a2:[34,-66],o:'ride'}))+m(260,1.4,Q({a1:[-38,-66],o:'ride'}))+m(48,1.05,D(0,{grida:1}))+m(360,-1.1,F.cortigiano(2,{grida:1}))),
ballo(()=>m(120,1.35,RE({a2:[30,-90],o:'ride'}))+m(50,1.25,REGINA({a2:[24,-70]}))+m(240,1.45,Q({o:'ride'}))+m(326,-1.05,D(1))+m(380,-1.05,D(2))),
ballo(()=>m(160,1.4,PR({a1:[-28,-80],a2:[44,-88],o:'ride'}))+m(262,-1.45,Q({a1:[-40,-60],a2:[36,-84],o:'ride'}))+m(60,.9,F.nota(ORO),{y:240})+m(340,.9,F.nota(ORO),{y:220})+m(366,.8,F.nota(ORO),{y:260})),
ballo(()=>m(196,1.4,Q({a2:[50,-60],a1:[-36,-50]}))+m(290,-1.15,D(0,{a2:[34,-64]}))+m(362,-1.15,D(1,{a2:[20,-80]}))+[[262,270],[274,262]].map(([x,y])=>e(x,y,8,8,'#ff9a2e')).join('')+m(66,1.15,F.orologio(11,45))),
sala('casanotte',()=>m(300,1.25,D(0,{a1:[-32,-84],o:'ride'}))+m(366,1.15,D(1,{o:'ride'}))+m(170,1.4,Z({o:'dorme',a1:[-32,-104],a2:[32,-106]}))+m(60,1,F.camino())),
sala('casa',()=>m(120,1.35,D(0,{a2:[40,-86],grida:1}))+m(40,1.2,D(1,{a2:[26,-90],o:'ride'}))+m(320,-1.35,Z({o:'ride',a1:[-20,-60],a2:[22,-60]}))+[[206,344],[222,346],[214,332]].map(([x,y])=>e(x,y,8,8,'#ff9a2e')).join('')),
sala('casa',()=>m(110,1.4,Z({a2:[36,-74],o:'ride'}))+m(250,-1.45,D(1,{a2:[44,-88],grida:1,c:1}))+m(330,1,s('M-30-124H30',4)+p('M-20-122H20L34-30H-34z','#ffd84a')+p('M-20-122L-34-96L-24-90L-14-104zM20-122L34-96L24-90L14-104z','#ffd84a'))),
ballo(()=>m(156,1.35,PR({a2:[38,-70],o:'ride'}))+m(250,1.45,Q({c:'#bfe3f2',a1:[-38,-64],a2:[36,-80],o:'ride'}))+m(356,1.1,F.orologio(0,0))+m(150,.7,F.cuore('#e2405e'),{y:186})+m(196,.5,F.cuore('#e2405e'),{y:172})),
notte(()=>m(70,1,F.castello(),{y:330})+p('M96 352L150 316H200L176 352z','#5a78b8')+m(196,1.25,PR({a2:[42,-76],grida:1}))+m(330,1.3,Q({c:'#bfe3f2',a1:[-40,-72],a2:[42,-76]}),{r:6})+m(262,.8,F.scarpina())),
notte(()=>m(70,1.05,F.castello(),{y:330})+m(160,1.2,F.sentinella())+m(230,1.2,PR({a2:[-34,-70]}))+m(346,1.2,Z({a1:[-24,-46],a2:[30,-50]}),{r:4})),
sala('rosa',()=>m(160,1.5,PR({a2:[46,-66],o:'ride'}))+m(252,1,F.cuscino()+m(0,.8,F.scarpina(),{y:-28}),{y:268})+m(252,1,F.tavola(110),{y:352})+m(348,1.1,P({h:110,cap:'piuma',a2:[-50,-92],a1:[-44,-84],o:'ride'}))+m(200,.6,F.cuore('#e2405e'),{y:176})),
sala('casa',()=>m(200,1.2,F.sedia?F.sedia():'')+m(80,1.35,D(0,{a1:[24,-30],a2:[40,-36],grida:1}))+m(158,1,F.cuscino()+m(0,.8,F.scarpina(),{y:-26}))+m(238,-1.3,P({h:110,cap:'piuma',mantello:1,a2:[40,-60]}))+m(348,-1.3,Z({o:'ride',a2:[34,-70]}))),
sala('casa',()=>m(120,1.35,Z({o:'ride',a2:[36,-50]}))+m(180,1,F.cuscino()+m(0,.8,F.scarpina(),{y:-26}))+m(250,-1.35,P({h:112,cap:'piuma',mantello:1,a1:[34,-40],a2:[44,-50]}))+m(330,-1.1,D(0,{grida:1}))+m(382,-1.1,D(1))),
sala('rosa',()=>m(196,1.5,Q({c:'#ffe27a',o:'ride',a1:[-40,-62],a2:[40,-64]}))+m(80,1.3,CO({a2:[46,-84]}))+m(300,-1.15,D(0,{grida:1}))+m(368,-1.15,D(1,{grida:1}))+[[150,176],[250,170],[232,150]].map(([x,y])=>m(x,.6,F.stella(9),{y})).join('')),
sala('rosa',()=>m(130,1.45,Q({c:'#ffe27a',o:'ride',a2:[48,-56]}))+m(250,-1.15,D(0,{a2:[40,-70],o:'ride'}))+m(336,-1.15,D(1,{a2:[40,-70],o:'ride'}))+m(192,.7,F.cuore('#e2405e'),{y:200})),
scena('rosa',{sole:[200,186,30],dietro:()=>m(330,1,F.castello(),{y:340})},()=>m(150,1.4,PR({a2:[34,-60],o:'ride'}))+m(236,-1.45,Q({c:'#ffe27a',a2:[36,-58],o:'ride'}))+[[90,180,.7],[60,220,.5],[130,160,.4]].map(([x,y,r])=>m(x,r,F.cuore('#fff1cf'),{y})).join('')+m(30,1,F.fior({h:70}))+m(376,1,F.fior({h:60})))],
()=>C(F.stella(70),217,330,1));
}
// La diligenza da dodici posti
{const DI=(x,sc=1,o)=>m(x,sc,F.diligenza(o)),SE=F.sentinella,neve=(fn,o={})=>scena('notte',{neve:1,luna:[330,166,18],...o},()=>fn()+anima('piove',Array.from({length:20},(_,i)=>e((i*83)%400,(i*47)%330,2.6,2.6,'#fff')).join('')));
const porta=(x=344)=>m(x,1,`<path d="M-60 0V-190H60V0H34V-90Q34-124 0-124Q-34-124-34-90V0z" fill="#4a3a5a"/>`+[-60,-28,4,36].map(q=>`<rect x="${q}" y="-206" width="22" height="18" fill="#4a3a5a"/>`).join('')+e(-46,-110,7,10,'#ffe08a'));
const case_=()=>'<g opacity=".55">'+m(40,1,F.casa(76,120),{y:350})+m(126,1,F.casa(66,90),{y:350})+m(212,1,F.casa(72,130),{y:350})+m(300,1,F.casa(76,100),{y:350})+m(378,1,F.casa(66,136),{y:350})+'</g>';
const fuochi=(xs)=>xs.map(([x,y,c])=>[0,45,90,135,180,225,270,315].map(a=>g(`translate(${x} ${y}) rotate(${a})`,s('M8 0H22',3,c)+e(28,0,2.6,2.6,c))).join('')).join('');
const dopo=(t,o,fn)=>scena(t,o,()=>DI(48,.95)+fn());
V(()=>C(F.diligenza(),212,412,1),[
neve(()=>fuochi([[90,186,'#ff9a3c'],[250,176,'#8fd0e0']])+m(200,1,F.colonna?'':'')+m(296,1,`<rect x="-26" y="-190" width="52" height="190" fill="#3a3560"/>`+p('M-34-188L0-236L34-188z')+e(0,-160,18,18,'#fff6e2')+s('M0-160V-174M0-160V-171',3,'#26140c')),{dietro:case_}),
neve(()=>DI(150,1.15)+m(330,1.25,F.cavallo())),
scena('casanotte',{stanza:1},()=>m(330,.9,F.finestra(110,130,stelle(7,110),'#24306e'),{y:280})+m(170,1.2,F.tavola(170))+[[60,0],[130,1],[220,2],[300,3]].map(([x,i])=>m(x,i>1?-1.2:1.2,F.cortigiano(i,{a2:[30,-104],o:'ride'}))).join('')+[[98,216],[166,214],[182,214],[262,218]].map(([x,y])=>m(x,1,p('M-7-16H7L4-4H-4z','#ffd84a')+s('M0-4V6M-5 6H5',2,'#fff'),{y})).join('')),
neve(()=>porta()+DI(60,.95)+m(226,1.6,P({h:108,barba:1,cap:'lana',a2:[30,-60]}))+p('M196 330Q190 240 226 232Q262 240 258 330z','#8a5a34')+[204,220,236,250].map((x,i)=>s(`M${x} ${260+i*14}l4 10M${x-4} ${296+i%2*10}l4 9`,2.4,'#b98b5a')).join('')+m(300,-1.2,SE({a2:[34,-60]}))),
neve(()=>m(160,1.6,P({h:108,barba:1,cap:'lana',a1:[-32,-60],a2:[36,-86],o:'ride'}))+p('M130 330Q124 240 160 232Q196 240 192 330z','#8a5a34')+m(262,1.05,F.sacco())+m(318,.9,`<rect x="-22" y="-24" width="44" height="24" fill="#e2574c"/><rect x="-22" y="-24" width="44" height="7" fill="#fff"/>`+s('M0-24V0',5,ORO)+s('M0-24q-14-14-14 0M0-24q14-14 14 0',3,ORO))+m(60,1,p('M-40 0L-30 16H34L44 0z')+s('M0 0V-60',4)+p('M4-58L34-14H4z','#fff6e2')+p('M-54 20L-30-6L-6 20zM20 20L40-2L60 20z','#dff1fa'),{y:326})),
dopo('rosa',{},()=>m(210,1.5,P({h:98,cap:'piuma',sciarpa:1,a1:[-36,-90],a2:[36,-92],o:'ride'}))+m(320,1.5,F.botte())+Array.from({length:22},(_,i)=>`<rect x="${(i*61)%390}" y="${140+(i*37)%180}" width="7" height="4" transform="rotate(${i*31} ${(i*61)%390} ${140+(i*37)%180})" fill="${['#ffd84a','#8fe0c0','#fff','#ff6a5a'][i%4]}"/>`).join('')),
scena('rosa',{},()=>m(120,1.6,P({h:98,cap:'piuma',mantello:1,a1:[-34,-86],a2:[40,-70],o:'ride'}))+g('translate(136 208) scale(1.6)',p('M-14-4Q0-12 14-4Q10 6 2 2Q-8 8-14-4z','#26140c'))+m(290,-1.4,SE({a2:[36,-90],grida:1}))+Array.from({length:16},(_,i)=>e((i*61)%390,140+(i*37)%180,3,3,['#ffd84a','#8fe0c0','#fff'][i%3])).join('')),
dopo('pioggia',{nuvole:[[90,190,.9],[280,180,1.1]]},()=>m(230,1.7,P({h:118,barba:1,a2:[26,-60],a1:[-30,-50]}))+e(238,264,3,3,'#8a5ac8')+e(244,260,3,3,'#8a5ac8')+e(246,267,3,3,'#a77ae0')+s('M274 262h34v-24h-34z',3,'#fff6e2')+e(291,250,6,6,ORO)+m(350,1,F.fior({h:36,boccio:1}))+m(376,.8,F.fior({h:28,boccio:1}))),
scena('prato',{nuvole:[[290,190,.8]]},()=>DI(20,.9)+m(260,1.6,P({h:118,barba:1,a1:[-26,-60]}))+m(166,1.45,P({h:92,cap:'piuma',sciarpa:1,a2:[52,-86],o:'ride'}))+m(244,1,F.pesce('#e8842c'),{y:300,r:-70})+m(350,1,F.fior({h:60}))),
scena('pioggia',{sole:[70,176,22],cn:'#8fa5bd',nuvole:[[260,176,1]]},()=>m(200,1.6,P({h:94,cap:'piuma',sciarpa:1,a1:[-32,-52],a2:[28,-74],o:'ride'}))+m(246,1.4,F.ombrello(),{y:270})+m(300,1.3,F.valigia())+m(136,1.3,F.manicotto(),{y:268})+anima('piove',Array.from({length:14},(_,i)=>s(`M${214+(i*43)%180} ${190+(i*31)%130}l-4 10`,2.4,'#dff1fa')).join(''))+m(60,1,F.fior({h:60}))),
dopo('prato',{sole:[330,170,22]},()=>m(210,1.6,P({gonna:1,trecce:1,h:98,a1:[-30,-70],a2:[34,-84],grida:1}))+g('translate(196 188)',[-10,0,10].map(x=>e(x,0,5,5,'#fff')).join(''))+p('M182 340L198 268H222L246 340z','#8fd08a')+m(346,1.1,F.albero('#8fd08a'))+m(262,.8,F.nota('#fff6cf'),{y:236})+m(286,.9,F.uccello({}),{y:190})+m(364,1,F.fior({h:60}))),
dopo('giorno',{sole:[330,172,28]},()=>m(220,1.6,D_({a1:[-34,-60],a2:[36,-76]}))+m(330,1.1,F.tavola(110))+m(330,.8,F.torta(),{y:294})+m(376,1,F.fior({h:96}))),
scena('giorno',{sole:[70,176,30],dietro:()=>`<rect y="300" width="400" height="60" fill="#3f9fc0"/>`+s('M20 320q9-6 18 0t18 0M150 330q9-6 18 0t18 0M300 318q9-6 18 0t18 0',2.6,'#c9f0f5')},()=>m(210,1.65,P({h:96,cap:'paglia',a1:[-34,-50],a2:[34,-60],o:'ride'}))+m(266,1.1,p('M-16 0H16L12 20H2L0 10L-2 20H-12z','#e2574c'),{y:262})+m(330,1.2,F.ombrello('#ffd84a'),{y:352})),
scena('prato',{sole:[330,170,28]},()=>[14,40,340,366,390].map((x,i)=>m(x,1.1,F.spiga(120+i%3*22,i%2?5:-5))).join('')+m(190,1.65,D_({c:1,a1:[-40,-56],a2:[42,-60],o:'ride'}))+m(270,1.2,p('M-26-24H26L20 0H-20z','#b98b45')+s('M-26-24Q0-56 26-24',3,'#8a6238')+[-14,0,14].map((x,i)=>e(x,-27,9,9,['#e2405e','#ff9a2e','#8fbf4a'][i])).join(''))+m(100,1.05,F.brocca({h:40}))),
scena('tramonto',{sole:[330,186,24]},()=>m(66,1.25,F.albero('#e8842c'))+m(330,1.25,F.albero('#d8402f'))+m(190,1.6,P({h:106,barba:1,cap:'piuma',a1:[-32,-64],a2:[38,-80],o:'ride'}))+m(136,1.3,F.tavolozza(),{y:250})+s('M250 226l14-22',4,'#8a6238')+e(265,203,5,5,'#e2574c')+m(270,1.1,p('M-18-44H18V0H-18z','#e8b04a')+p('M-20-44Q0-60 20-44z','#fff6e2')+s('M18-36h12v24h-12',5,'#e8b04a')+s('M-18-8Q0-30 18-34',3,'#4f9a4c'))+[[110,200],[150,180],[290,220],[240,170]].map(([x,y],i)=>m(x,.6,F.foglia(i%2?'#ffb03a':'#e2574c'),{y,r:i*40})).join('')),
scena('tramonto',{sole:[60,186,22]},()=>m(170,1.55,P({h:112,cap:'paglia',a1:[-30,-60],a2:[34,-56]}))+s('M130 340L214 218',5,'#3a2415')+m(56,.8,F.cane({}))+m(300,1.15,F.aratro())+[[240,346],[254,348],[246,336]].map(([x,y])=>e(x,y,7,6,'#9a5a2c')).join('')+m(370,1.05,F.albero('#e8842c'))),
scena('pioggia',{nuvole:[[80,176,1],[270,170,1.2]]},()=>m(170,1.55,P({h:104,barba:1,sciarpa:1,cap:'lana',a1:[-28,-50],a2:[18,-86],o:'dorme'}))+p('M194 214l16 0l4 18l-20-2z','#fff')+m(290,1.1,s('M-40-10H40M-34-22H34M-26-34H26',13,'#8a5a34')+[[-40,-10],[40,-10],[-34,-22],[34,-22],[-26,-34],[26,-34]].map(([x,y])=>e(x,y,7,7,'#d9b45a')).join(''))+m(60,1.15,F.albero('#5b7d92'))+m(250,1,s('M0 0L30-60',5,'#8a6238')+p('M22-66l24 8-8 14-20-8z','#cfd8de'))),
neve(()=>m(160,1.55,P({h:102,barba:1,cap:'lana',mantello:1,a1:[-30,-46],a2:[40,-62],o:'ride'}))+m(238,1,p('M-18 0L-24-26H24L18 0z','#b9603a')+m(0,.7,F.abete(120),{y:-24}),{y:276})+m(112,.9,p('M-16-20H16L12 0H-12z','#8a4d32')+e(0,-20,14,5,'#ff8a3c')+s('M-16-20Q0-46 16-20',3),{y:290})+m(340,1.3,F.abete(130))),
scena('casanotte',{stanza:1},()=>m(300,1.25,F.abete(170,{luci:1}))+m(110,1.45,P({h:102,barba:1,cap:'lana',a1:[24,-52],a2:[34,-54],o:'ride'}))+p('M140 262l22-8 22 8v20l-22-8-22 8z','#fff6e2')+[186,216].map((x,i)=>m(x,-1.1,P({h:60,gonna:i,trecce:i,cap:i?0:'lana',o:'ride'}))).join('')+m(232,1,e(-10,-8,10,5,ORO)+e(10,-8,10,5,ORO)+p('M-6 0H6L10 24H-10z','#fff')+e(0,-8,6,6,'#fff6e2'),{y:190})),
neve(()=>porta(350)+DI(60,.95,{})+m(214,1.4,P({h:108,barba:1,cap:'lana',mantello:1,a2:[34,-60]}))+m(300,-1.4,P({h:110,cap:'piuma',sciarpa:1,a2:[40,-66]}))+p('M246 252h18v24h-18z','#fff6e2')+e(255,262,4,4,'#e2574c'))],
()=>C(F.orologio(0,0),217,414,1.05));
function D_(o){return F.dama(1,o)}
}
// Le fate
{const BU=F.cen,MA=(o)=>F.dama(0,o),CE=(o)=>F.dama(1,o),VE=(o)=>P({gonna:1,crocchia:1,cap:'paglia',bastone:-26,h:92,...o}),FA=(o={})=>g('translate(0 6)',ali_()).replace(/$/,'')+F.gala({c:'#d9b8f0',...o})+F.bacchetta(...(o.a2||[34,-46])),ali_=()=>e(-30,-60,28,14,'#fff',.7)+e(-26,-36,20,10,'#fff',.6);
const casa=(fn)=>scena('casa',{stanza:1},fn),bosco=(t,o,fn)=>scena(t,{dietro:()=>m(20,1.3,F.albero('#4f9a4c'))+m(384,1.35,F.albero('#4f9a4c')),...o},fn),fonte=(x,sc=1.2)=>m(x,sc,F.fonte());
V(()=>C(F.gemma('#e2405e',44),217,334,1)+m(150,1.7,F.rosa(),{y:400})+m(290,1.7,F.rosa(),{y:400}),[
casa(()=>m(90,1.45,MA({a1:[-30,-60],a2:[34,-50]}))+m(180,1.3,CE({}))+m(320,-1.35,BU({o:'ride',a2:[24,-50]}))+m(260,.9,F.scopa())),
casa(()=>m(300,1.1,F.camino())+m(200,1.3,BU({a1:[-24,-50],a2:[24,-50]}))+m(150,1,F.brocca({h:40}))+m(60,1.3,MA({a2:[42,-86],grida:1}))),
bosco('prato',{sole:[90,176,22]},()=>fonte(280)+m(176,1.4,BU({a2:[44,-76],o:'ride'}))+m(248,.55,F.brocca({h:60}),{y:270})+m(84,1.4,VE({a2:[34,-60]}))),
bosco('prato',{sole:[200,176,30]},()=>m(110,1.4,VE({a2:[36,-76],o:'ride'}))+m(232,-1.4,BU({a2:[24,-60],o:'ride'}))+fonte(330,1.05)+[[150,186],[176,200],[196,176]].map(([x,y])=>m(x,.7,F.stella(9),{y})).join('')),
casa(()=>m(270,-1.4,BU({a2:[24,-46]}))+m(226,1,F.gioie(5),{y:226})+[[212,346],[190,348],[228,349]].map(([x,y],i)=>g(`translate(${x} ${y})`,i?F.gemma(['','#4f9ae0','#35b080'][i]):F.rosa())).join('')+m(100,1.45,MA({a1:[-34,-96],a2:[38,-96],grida:1}))+m(350,1,F.brocca({h:40}))),
casa(()=>m(180,1.4,MA({a1:[-40,-84],a2:[42,-84],o:'ride'}))+m(80,1.3,BU({o:'ride'}))+[[112,250],[124,270],[132,292],[118,346],[138,348]].map(([x,y],i)=>g(`translate(${x} ${y})`,F.gemma(['#e2405e','#f2a83a','#e2405e','#f2a83a','#e2405e'][i],7))).join('')+m(320,-1.35,CE({a1:[-30,-60]}))),
bosco('giorno',{sole:[300,172,22]},()=>m(80,.9,F.casetta())+m(210,1.45,CE({a1:[-32,-50],a2:[36,-56]}))+m(266,.7,p('M-12 0Q-24-24-12-44V-58H12V-44Q24-24 12 0z','#dfe6ee')+s('M-12-46H12',3,'#9fb0c0'),{y:290})),
bosco('giorno',{sole:[60,176,20]},()=>fonte(346,1.05)+m(248,-1.4,CE({a2:[34,-60]}))+m(74,1.45,FA({a2:[36,-70],a1:[-34,-50]}))),
bosco('giorno',{},()=>fonte(350,1)+m(258,-1.4,CE({a2:[30,-60],grida:1}))+m(72,1.45,FA({a2:[44,-84],a1:[-34,-50]}))+[[186,180],[206,166],[212,196]].map(([x,y])=>m(x,.6,F.stella(9),{y})).join('')),
casa(()=>m(120,1.4,MA({a1:[-34,-92],a2:[36,-94],grida:1}))+m(280,-1.4,CE({a2:[30,-40],grida:1}))+m(206,.7,F.rana(),{y:350})+m(230,.9,F.vipera(),{y:262})+m(168,.6,F.rana(),{y:350})+m(340,1,F.vipera('#8f7a3a'),{y:350})),
bosco('prato',{sole:[200,170,24]},()=>m(120,1.4,BU({piange:1,a2:[16,-70]}))+m(152,.9,F.gioie(4),{y:236})+[[150,347],[170,349]].map(([x,y],i)=>g(`translate(${x} ${y})`,i?F.gemma('#4f9ae0'):F.rosa())).join('')+m(230,-1.4,PRINCIPE({a2:[36,-64]}))+m(316,-1.1,F.cavallo())),
scena('rosa',{sole:[90,180,26],dietro:()=>m(320,1.05,F.castello(),{y:340})},()=>m(150,1.45,PRINCIPE({a2:[34,-60],o:'ride'}))+m(238,-1.45,F.gala({a2:[38,-58],o:'ride'}))+[[196,190,.8],[170,166,.5]].map(([x,y,r])=>m(x,r,F.cuore('#fff1cf'),{y})).join('')+[[196,346],[60,346],[290,348],[320,346]].map(([x,y],i)=>g(`translate(${x} ${y})`,i%2?F.gemma('#e2405e'):F.rosa())).join(''))],
()=>C(F.rosa(),205,330,7));
}
