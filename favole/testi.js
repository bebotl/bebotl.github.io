// Testi delle favole: t = titolo, p = le quattro pagine, m = la frase finale.
const TESTI = [
 {
  "t": "La lepre e la tartaruga",
  "p": [
   "La lepre correva come il vento e prendeva in giro la tartaruga. «Sei lentissima!» La tartaruga sorrise. «Facciamo una gara?»",
   "Pronti, via! La lepre sparì in un lampo. Dopo un po’ si voltò e non vide nessuno. «Ho tutto il tempo», disse, e si sdraiò sotto un albero. Ronf, ronf.",
   "La tartaruga intanto camminava. Un passo, un altro passo, e un altro ancora. Passò piano piano accanto alla lepre che dormiva.",
   "Quando la lepre si svegliò, corse più forte che poteva. Ma la tartaruga era già al traguardo, e le aveva tenuto un posto all’ombra."
  ],
  "m": "Piano piano, si arriva lontano."
 },
 {
  "t": "Il leone e il topolino",
  "p": [
   "Un topolino correva nell’erba e, senza accorgersene, salì sul naso di un leone che dormiva. Il leone aprì un occhio e lo fermò con la zampa.",
   "«Lasciami andare», disse il topolino. «Un giorno ti aiuterò io.» Il leone rise: un aiuto da uno così piccolo! Però era di buon cuore, e lo lasciò andare.",
   "Qualche giorno dopo il leone finì in una rete. Tirava e tirava, ma non riusciva a uscire. Il topolino sentì il suo ruggito e arrivò di corsa. Rosicchiò una corda, poi un’altra, e la rete si aprì.",
   "«Grazie, piccolo amico», disse il leone. E questa volta non rise."
  ],
  "m": "Anche chi è piccolo può fare cose grandi."
 },
 {
  "t": "La cicala e la formica",
  "p": [
   "Tutta l’estate la cicala cantò sul ramo. Sotto di lei la formica portava semi, uno dopo l’altro. «Vieni a cantare!» diceva la cicala. «Prima preparo la dispensa», rispondeva la formica.",
   "Poi arrivò l’inverno, con la neve. La cicala aveva freddo e la sua dispensa era vuota. Toc toc, bussò alla formica.",
   "La formica ci pensò un momento. «Entra», disse. «Io ho i semi, tu hai le canzoni.» Quella sera mangiarono insieme, e la casa si riempì di musica.",
   "L’estate dopo, la cicala cantò la mattina e raccolse semi il pomeriggio."
  ],
  "m": "C’è un tempo per cantare e un tempo per prepararsi."
 },
 {
  "t": "La volpe e l’uva",
  "p": [
   "Una volpe aveva fame. Vide un grappolo d’uva bello, viola, tondo tondo, ma era molto in alto.",
   "Fece un salto. Niente. Prese la rincorsa e ne fece un altro, più grande. Niente! Saltò ancora, e finì seduta per terra.",
   "La volpe si pulì la coda e alzò il naso. «Tanto quell’uva è acerba», disse. «Non la volevo nemmeno.»",
   "Un uccellino, sul ramo, assaggiò un chicco. «Veramente è dolcissima! Se vuoi, te ne faccio cadere un po’.» La volpe diventò rossa. Poi disse piano: «Sì, grazie. La volevo tanto.»"
  ],
  "m": "Se una cosa non riesce, si può dire. E si può chiedere aiuto."
 },
 {
  "t": "Il corvo e la brocca",
  "p": [
   "Faceva molto caldo e il corvo aveva sete. Trovò una brocca con un po’ d’acqua, ma l’acqua era in fondo e il suo becco non ci arrivava.",
   "Provò a spingere la brocca: era troppo pesante. Allora si fermò a pensare.",
   "Per terra c’erano dei sassolini. Il corvo ne prese uno e lo lasciò cadere dentro. Plin! Ne prese un altro. Plin! E un altro ancora. Plin!",
   "A ogni sassolino l’acqua saliva un pochino. Sali, sali, sali, finché arrivò proprio in cima. Il corvo bevve felice, e lasciò la brocca lì per il prossimo uccellino assetato."
  ],
  "m": "Quando la forza non basta, ci vuole un’idea."
 },
 {
  "t": "Il topo di città e il topo di campagna",
  "p": [
   "Il topo di città andò a trovare suo cugino in campagna. Mangiarono ghiande e grano. «Buono», disse, «ma da me ci sono torte e formaggi! Vieni a vedere.»",
   "In città la tavola era davvero piena. I due topini presero un pezzetto di torta e… bum, si aprì una porta. Via, a nascondersi! Tornarono al formaggio e… miao! Via di nuovo!",
   "Il topo di campagna si rimise il cappello. «Grazie, cugino. La tua torta è buonissima, ma io preferisco le mie ghiande, mangiate in pace.»",
   "Si abbracciarono, e ognuno fu contento della propria casa."
  ],
  "m": "La casa più bella è quella dove stai tranquillo."
 },
 {
  "t": "Il vento e il sole",
  "p": [
   "Il vento e il sole discutevano. «Sono io il più forte!» diceva il vento. «Vediamo», disse il sole. «Chi riesce a far togliere il mantello a quel signore?»",
   "Il vento cominciò. Soffiò forte, fortissimo. Ma più soffiava, più il signore si stringeva nel mantello. «Brrr, che freddo!»",
   "Poi toccò al sole. Non fece rumore. Sorrise, e mandò un raggio tiepido, e poi un altro. Il signore si asciugò la fronte. «Che bella giornata!» disse, e si tolse il mantello da solo.",
   "Il vento rimase a bocca aperta. Poi fece una brezza leggera, e quel giorno si stava proprio bene."
  ],
  "m": "Con la gentilezza si ottiene più che con la forza."
 },
 {
  "t": "La volpe e la cicogna",
  "p": [
   "La volpe invitò a cena la cicogna e servì la minestra in un piatto basso basso. La volpe leccò tutto. La cicogna, con il suo becco lungo, non riuscì a prenderne nemmeno una goccia.",
   "Il giorno dopo fu la cicogna a invitare la volpe. Servì la minestra in un vaso alto e stretto. La cicogna beveva comoda. La volpe riusciva solo a leccare il bordo.",
   "«Adesso capisco», disse la volpe. «Ieri non sono stata gentile. Scusami.»",
   "La cicogna andò a prendere un piatto per la volpe. La sera dopo, sulla tavola c’erano un piatto e un vaso, e mangiarono tutte e due."
  ],
  "m": "Prima di fare una cosa, pensa a come si sente l’altro."
 },
 {
  "t": "Al lupo, al lupo!",
  "p": [
   "Un pastorello guardava le pecore e si annoiava. Così gridò: «Al lupo, al lupo!» Tutto il paese corse ad aiutarlo. Il lupo non c’era, e il pastorello rideva.",
   "Il giorno dopo lo fece di nuovo. Corsero tutti, e il lupo non c’era neanche stavolta.",
   "Poi, una sera, il lupo arrivò davvero. «Al lupo, al lupo!» gridò il pastorello. Ma tutti pensarono: «È un altro scherzo.» Per fortuna il cane abbaiò così forte che il lupo scappò via.",
   "Il pastorello andò in paese e disse: «Scusate. Non lo faccio più.» E mantenne la parola."
  ],
  "m": "Chi dice la verità viene creduto."
 },
 {
  "t": "La formica e la colomba",
  "p": [
   "Una formichina beveva al ruscello. Scivolò, e plof, cadde nell’acqua! Una colomba la vide dall’albero. Staccò una foglia e la lasciò cadere vicino a lei. La formica ci salì sopra, come su una barchetta, e arrivò a riva.",
   "Poco dopo passò un cacciatore con una rete, e la puntò verso la colomba. La formica se ne accorse. Corse sul suo piede e gli fece il solletico, forte forte.",
   "«Ah ah, ohi ohi!» gridò il cacciatore, e la rete gli cadde di mano. La colomba volò via, libera.",
   "Da quel giorno, ogni mattina, si salutano: una dall’albero, una dal prato."
  ],
  "m": "Un gesto gentile torna sempre indietro."
 },
 {
  "t": "Il cane e il suo riflesso",
  "p": [
   "Un cane trovò un bell’osso e corse verso casa, tutto contento. Per arrivarci doveva passare su un ponticello.",
   "A metà del ponte guardò giù. Nell’acqua c’era un altro cane, con un altro osso! «Il suo sembra più grande», pensò. «Lo voglio!»",
   "Aprì la bocca per abbaiare e… plof! Il suo osso cadde nel ruscello. Anche l’altro cane, adesso, era senza osso. «Ma quello sono io!» disse il cane, e mosse la coda. Anche quello nell’acqua mosse la coda.",
   "Tornò a casa senza osso, ma con una cosa in più da sapere."
  ],
  "m": "Tieni caro quello che hai."
 },
 {
  "t": "I bastoncini del nonno",
  "p": [
   "Tre fratellini litigavano sempre. Un giorno il nonno li chiamò e diede a ciascuno un bastoncino. «Provate a spezzarlo.» Crac, crac, crac. Facilissimo.",
   "Poi il nonno prese tanti bastoncini e li legò insieme con uno spago. «E adesso?»",
   "Provò il primo. Niente. Provò il secondo, con tutte e due le mani. Niente. Provò il più piccolo, diventò tutto rosso, e niente!",
   "«Vedete», disse il nonno, «da soli siete bastoncini. Insieme siete forti così.» I tre fratellini si guardarono. Poi andarono a costruire una capanna, tutti e tre insieme."
  ],
  "m": "Insieme siamo più forti."
 },
 {
  "t": "La rana che voleva essere grande",
  "p": [
   "Una ranocchia vide un bue vicino allo stagno. «Com’è grande! Voglio essere grande anch’io.»",
   "Prese aria e si gonfiò. «Sono grande come lui?» «No», risposero le sorelline. Si gonfiò ancora di più. «E adesso?» «No, no!» Si gonfiò come un palloncino, e poi… pffff! L’aria uscì tutta, e la ranocchia volò all’indietro nello stagno. Splash!",
   "Le sorelline ridevano, e rideva anche lei. Il bue si avvicinò. «Sai», disse, «io non so saltare sulle foglie. Tu sì. Mi fai vedere?»",
   "E la ranocchia fece il salto più bello di tutto lo stagno."
  ],
  "m": "Vai bene così come sei."
 },
 {
  "t": "La quercia e la canna",
  "p": [
   "Sulla riva del fiume c’erano una grande quercia e una canna sottile. «Poverina», diceva la quercia, «a ogni venticello ti pieghi!» «È vero», rispondeva la canna. «Mi piego, e poi torno su.»",
   "Una notte arrivò una tempesta. La quercia restò dura e dritta, e crac, perse un grosso ramo. La canna si piegò di qua, si piegò di là, fino a toccare l’acqua.",
   "La mattina tornò il sole, e la canna era di nuovo in piedi. «Mi insegni?» chiese la quercia.",
   "Da allora, quando soffia il vento, anche la quercia lascia ballare i suoi rami."
  ],
  "m": "A volte è più forte chi sa piegarsi."
 },
 {
  "t": "La rapa gigante",
  "p": [
   "Il nonno piantò una rapa. La rapa crebbe, crebbe, e diventò enorme. Il nonno la tirò. Tira e tira, la rapa non veniva fuori.",
   "Il nonno chiamò la nonna. La nonna tirava il nonno, il nonno tirava la rapa. Niente. Chiamarono la nipotina. Niente. Chiamarono il cane. Niente. Chiamarono il gatto. Ancora niente!",
   "Allora arrivò un topolino. «Posso aiutare?» Il topolino tirava il gatto, il gatto il cane, il cane la nipotina, la nipotina la nonna, la nonna il nonno, e il nonno la rapa.",
   "Oh, issa! E la rapa venne fuori! Quella sera ci fu zuppa per tutti, topolino compreso."
  ],
  "m": "Ogni aiuto conta, anche il più piccino."
 },
 {
  "t": "Il guanto nella neve",
  "p": [
   "Un nonno perse un guanto nella neve. Passò un topolino. «Che bella casetta calda!» E ci entrò.",
   "Arrivò una rana. «C’è posto?» «Entra pure.» Arrivò un coniglio. «C’è posto?» «Stringiamoci un po’.» Arrivò una volpe. «C’è posto?» «Stringiamoci ancora.» Alla fine arrivò perfino un orso! Il guanto era tondo come una mongolfiera.",
   "Poi si posò un moscerino, piccolo piccolo, proprio sul naso dell’orso. «E… e… etciù!» Tutti volarono fuori e finirono sulla neve morbida, ridendo.",
   "Il nonno tornò e trovò il suo guanto. Era ancora caldo caldo, e non capì mai perché."
  ],
  "m": "Quando ci si vuole bene, un po’ di posto si trova."
 },
 {
  "t": "La nuvola che non sapeva piovere",
  "p": [
   "C’era una nuvoletta che non sapeva piovere. Le altre facevano plic plic plic. Lei stringeva forte gli occhi, ma non usciva niente.",
   "Un giorno vide un fiorellino con la testa bassa. «Che cos’hai?» «Ho tanta sete», disse il fiore. La nuvoletta gli volle subito bene. Scese più vicina e gli fece un po’ d’ombra. «Resto qui con te.»",
   "E mentre gli stava vicino, sentì qualcosa di fresco nella pancia. Plic. Una goccia! Plic, plic. Pioveva!",
   "Il fiore alzò la testa e aprì tutti i petali. E la nuvoletta, dalla gioia, fece anche un piccolo arcobaleno."
  ],
  "m": "Certe cose arrivano quando vuoi bene a qualcuno."
 },
 {
  "t": "La stellina con la luce piccola",
  "p": [
   "Nel cielo c’era una stellina con la luce piccola piccola. «Io non servo a niente», diceva. «Le altre brillano molto di più.»",
   "Una notte un uccellino si perse. Le stelle grandi brillavano tutte insieme, e lui non sapeva quale seguire. Poi vide una lucina, sola, proprio sopra il suo albero. «Quella la conosco! È la stellina di casa mia.»",
   "Volò dritto verso di lei, e trovò il nido e la sua mamma.",
   "«Grazie, stellina», disse. «Io cerco sempre te.» Quella notte la stellina non diventò più grande. Però era molto, molto felice."
  ],
  "m": "Per qualcuno, la tua luce è la più importante."
 },
 {
  "t": "Il riccio che voleva un abbraccio",
  "p": [
   "Il piccolo riccio voleva un abbraccio. Andò dal coniglio. «Ahi, pungi!» Andò dallo scoiattolo. «Ahi, pungi!»",
   "Il riccio si sedette da solo, triste triste. Passò la tartaruga. «Perché piangi?» «Perché nessuno può abbracciarmi.»",
   "La tartaruga ci pensò. «Quando sei tranquillo, le tue spine si abbassano. Fai un bel respiro con me.» Il riccio respirò piano. Uno, due, tre. Le spine si abbassarono, una dopo l’altra, e la pancia era morbidissima.",
   "Allora la tartaruga lo abbracciò, piano piano. Poi tornarono il coniglio e lo scoiattolo, e si misero in fila."
  ],
  "m": "C’è un modo per abbracciare tutti."
 },
 {
  "t": "La lumaca in ritardo",
  "p": [
   "Nel prato c’era una festa, e la lumaca partì di mattina presto. Camminava piano, e intanto guardava. Vide una goccia di rugiada con dentro il sole. Vide una coccinella che faceva colazione. Vide un fungo appena nato.",
   "Quando arrivò, la festa era quasi finita. «Che peccato, ti sei persa tutto!» dissero gli altri, che erano arrivati di corsa.",
   "«Ma no», disse la lumaca. E raccontò della goccia, della coccinella e del fungo. Tutti si sedettero ad ascoltare. «Noi siamo passati di lì, e non abbiamo visto niente!»",
   "Il giorno dopo fecero una passeggiata tutti insieme, al passo della lumaca."
  ],
  "m": "Chi va piano vede tante cose."
 },
 {
  "t": "BeBotl e la farfalla",
  "p": [
   "Una mattina una farfalla si posò sulla mia mano. Nella mia lingua la farfalla si chiama papalotl.",
   "Volevo tenerla sempre con me. Ma se chiudevo la mano, le ali non potevano muoversi. Allora la lasciai aperta, e rimasi fermo fermo.",
   "La farfalla restò un pochino. Poi volò via, e io la salutai. Ero un po’ triste.",
   "Il giorno dopo ero seduto nel prato, e qualcosa mi fece il solletico sul naso. Era lei! E aveva portato due amiche."
  ],
  "m": "Le cose belle si tengono con la mano aperta."
 },
 {
  "t": "BeBotl e la luna",
  "p": [
   "Una sera vidi la luna nel secchio dell’acqua. La luna si chiama metztli. «È caduta!» dissi. «Devo rimetterla in cielo.»",
   "Presi un cucchiaio e provai a tirarla su. La luna si rompeva in mille pezzetti, e poi tornava intera. Provai con un colino. Niente.",
   "Ero stanco, e mi sdraiai sull’erba. Guardai in su e… oh! La luna era già lassù, bella tonda. «Ti sei rimessa a posto da sola!»",
   "La luna non disse niente. Ma secondo me sorrideva."
  ],
  "m": "Ogni tanto, basta alzare gli occhi."
 },
 {
  "t": "BeBotl e il vento",
  "p": [
   "Il vento si chiama ehecatl, e un giorno mi portò via il cappello. «Ridammelo!» gridai, e corsi dietro al vento.",
   "Il cappello volò sopra il prato, sopra il ruscello, e si fermò su un ramo basso. Quando arrivai, dentro c’era un uccellino che tremava di freddo.",
   "Guardai il cappello. Guardai l’uccellino. «Va bene», dissi, «per oggi è casa tua.»",
   "La mattina dopo il vento mi riportò il cappello. Dentro c’era una piuma, leggera leggera. Il vento soffiava piano, e sembrava dire grazie."
  ],
  "m": "Prestare una cosa la rende più bella."
 },
 {
  "t": "BeBotl e il seme",
  "p": [
   "Trovai un seme e lo misi sotto terra. Poi mi sedetti ad aspettare il fiore. Il fiore si chiama xochitl.",
   "Aspettai un minuto. Niente. Aspettai tutta la mattina. Niente! «Forse dorme», pensai. Gli diedi un po’ d’acqua e gli cantai una canzoncina, piano piano.",
   "Lo feci anche il giorno dopo, e quello dopo ancora. Una mattina vidi un puntino verde. Poi una fogliolina. Poi un bocciolo.",
   "E un giorno, puf, il bocciolo si aprì. Era giallo, come il sole. Quasi mi misi a ballare. Anzi, ballai proprio."
  ],
  "m": "Le cose belle hanno bisogno di tempo."
 },
 {
  "t": "BeBotl e il buio",
  "p": [
   "Una notte si spense la luce. Era tutto buio, e io avevo un po’ di paura. Per farmi coraggio dissi la mia parola della buonanotte: yohualtl.",
   "Sentii un rumore. Toc, toc, toc. «Chi è?» Nessuno rispose. Feci un respiro lungo, e ascoltai meglio. Toc, toc. Era un ramo che bussava alla finestra! Voleva solo farmi compagnia.",
   "Poi sentii un altro rumore. Tum, tum, tum. Quello ero io: era il mio cuore di robottino.",
   "Aprii la tenda, e la stanza si riempì di stelle. Con la luce accesa non le avevo mai viste così bene."
  ],
  "m": "Quando hai paura, respira e ascolta."
 },
 {
  "t": "BeBotl e la cioccolata",
  "p": [
   "Avevo una sola tazza di cioccolata. La cioccolata si chiama xocolatl, ed è la mia preferita.",
   "Stavo per berla, quando arrivò un topolino infreddolito. Gliene diedi un sorso. Poi arrivò un gattino, e gliene diedi un sorso. Poi arrivò un passerotto, e bevve una goccia.",
   "Guardai nella tazza. Ne restava pochissima. La bevvi tutta in una volta, ed era buonissima.",
   "Poi mi accorsi di una cosa. Avevo il topolino sui piedi, il gattino vicino e il passerotto sulla testa. Non avevo mai avuto così caldo!"
  ],
  "m": "Quello che dividi ti scalda due volte."
 },
 {
  "t": "BeBotl e la torre",
  "p": [
   "Costruivo una torre altissima. Un cubo, due cubi, tre cubi, quattro… e bum, cadde tutto!",
   "Mi arrabbiai tanto che la mia antenna diventò rossa. Diedi le spalle ai cubi. Poi contai piano: uno, due, tre. Piano piano, nella mia lingua, si dice yolic.",
   "Guardai i cubi per terra. Il più grande era finito in cima, e il più piccolo sotto. «Ecco perché!» Allora misi sotto quello grande, e sopra quelli piccoli.",
   "Cinque, sei, sette cubi! La torre restò in piedi. E quando poi cadde di nuovo, risi, perché sapevo come rifarla."
  ],
  "m": "Sbagliare serve a imparare."
 },
 {
  "t": "BeBotl e la pioggia",
  "p": [
   "Volevo giocare fuori, ma pioveva. La pioggia si chiama quiahuitl. «Uffa», dissi, con il naso contro il vetro.",
   "La pioggia bussava. Tic, tic, tac. Battei anch’io sul vetro: tic, tic, tac. La pioggia fece: tic, tac, tac. E io: tic, tac, tac! Stavamo suonando insieme.",
   "Presi un pentolino e un cucchiaio. Din, don! Suonammo per tutto il pomeriggio.",
   "Poi la pioggia si fermò, e uscì il sole. Quasi mi dispiacque. Ma fuori c’erano le pozzanghere. Splash!"
  ],
  "m": "In ogni giornata si nasconde un gioco."
 },
 {
  "t": "BeBotl e l’amico nuovo",
  "p": [
   "Nel prato arrivò un robottino nuovo. Stava da solo, dietro un albero, e non parlava. «Niltze!» gli dissi. Vuol dire ciao.",
   "Non rispose. Forse non conosceva la mia lingua. Allora feci rotolare una palla fino ai suoi piedi, e mi sedetti ad aspettare.",
   "Lui guardò la palla. Guardò me. Poi, piano, la fece rotolare indietro. Io la rimandai. Avanti e indietro, avanti e indietro, finché ridemmo tutti e due.",
   "Quando fu ora di tornare a casa, si voltò e disse piano: «Niltze!» Avevo un amico nuovo."
  ],
  "m": "Per fare amicizia basta un piccolo gesto."
 },
 {
  "t": "BeBotl e la buonanotte",
  "p": [
   "Era tardi, ma io non volevo dormire. «Prima devo dire buonanotte a tutti», dissi.",
   "Dissi buonanotte al sole, che era già andato via. Buonanotte ai fiori, che avevano chiuso i petali. Buonanotte al vento, che adesso soffiava piano. Buonanotte alla luna, che era appena arrivata.",
   "A ogni buonanotte gli occhi mi si chiudevano un po’ di più. Mancava ancora qualcuno. Chi era? Ah, sì.",
   "Buonanotte anche a te, che mi hai ascoltato. Dormire si dice cochi. Co… chi… Ronf."
  ],
  "m": "Domani c’è un’altra giornata bella."
 }
];
