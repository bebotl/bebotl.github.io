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
 },
 {
  "t": "La principessina sul pisello",
  "g": 10.2,
  "a": "Fiaba di H. C. Andersen",
  "b": "Legge Maria Grazia Tundo",
  "p": [
   "C’era una volta un principe che voleva sposare una principessa; ma aveva ad essere proprio una principessa vera. Fece dunque il giro del mondo per trovarla. Né di principesse c’era penuria, ma non poteva mai sincerarsi se fossero vere principesse.",
   "Sempre qualche cosa in esse gli pareva sospetto; e così se ne tornò a casa, afflittissimo per non aver trovato quello che desiderava.",
   "Una sera il tempo era orribile: i lampi s’incrociavano, il tuono rumoreggiava, la pioggia cadeva a torrenti, uno spavento!",
   "Fu picchiato alla porta della città, ed il vecchio re si affrettò ad aprire. Era una principessa; ma, Dio mio, com’era conciata dalla pioggia e dal vento! L’acqua le gocciolava dai capelli e dalle vesti, le entrava dall’orlo delle scarpe e le usciva dalle suole.",
   "Pure, dichiarò di essere una vera principessa. «Non dubitare, che tra poco lo sapremo!» pensò la vecchia regina; ma non disse nulla. Andò nella camera, disfece il letto e mise un pisello sul fondo del fusto.",
   "Poi prese venti materasse e le distese sul pisello, e poi venti piumini e li pose sopra le materasse; e fu quello il letto destinato alla principessa.",
   "La mattina dopo le domandarono come avesse passata la notte. «Oh, malissimo!» rispose. «Non ho quasi potuto chiuder occhio in tutta la notte! Sa Dio che ci fosse nel letto! Ci sentivo qualche cosa di duro, che mi ha ridotto la pelle tutta lividure. Un martirio!»",
   "Dalla risposta si comprese subito che era una vera principessa, poiché aveva sentito un pisello attraverso a venti materasse ed a venti piumini: chi, se non una principessa, può avere la pelle così delicata?",
   "Il principe, ben persuaso che era una principessa vera, la tolse in moglie.",
   "Ed il pisello fu posto nel museo, ove dev’essere ancora, se nessuno l’ha rubato."
  ],
  "m": "Perché la storia, vedete, è vera quanto la principessa."
 },
 {
  "t": "I vestiti nuovi dell’imperatore",
  "g": 9.4,
  "a": "Fiaba di H. C. Andersen",
  "b": "Legge Maria Grazia Tundo",
  "lungo": 1,
  "p": [
   "Molti anni or sono viveva un imperatore, il quale dava tanta importanza alla bellezza ed alla novità dei vestiti, che spendeva per adornarsi la maggior parte dei suoi denari. Non si curava dei suoi soldati, non di teatri o di scampagnate, se non in quanto gli servissero di pretesto a far mostra di qualche nuovo vestito. Per ogni ora della giornata aveva una foggia speciale; e, come degli altri re si dice ordinariamente: «È al consiglio», di lui si diceva sempre: «È nello spogliatoio.»",
   "Nella grande città dov’egli dimorava, la vita era molto gaia, ed ogni giorno ci capitavano forestieri. Una volta ci vennero anche due bricconi, i quali si spacciarono per tessitori e raccontarono di saper tessere la più bella stoffa che si potesse vedere al mondo. Non solo i colori e il disegno erano straordinariamente belli, ma i vestiti che si facevano con tale stoffa avevano questa ammirabile proprietà: ad ogni uomo inetto al proprio ufficio, o più stupido di quanto sia lecito comunemente, essi rimanevano invisibili.",
   "«Ah, questi sì sarebbero vestiti magnifici!» pensò l’imperatore. «Quando li avessi indosso, verrei subito a sapere quali sono nel mio regno gli uomini inetti all’ufficio che coprono; e saprei subito distinguere i savii dagli stolti! Sì, sì; bisogna che mi faccia tessere questa stoffa.» E anticipò intanto ai due bricconi una buona somma di denaro, perché potessero incominciare il lavoro.",
   "Essi prepararono due telai e fecero mostra di mettersi a lavorare; ma sui telai non avevano nulla di nulla. Nel domandare, però, non si peritavano: domandavano sempre le sete più preziose e l’oro più fino; e la roba se la mettevano in tasca, e continuavano a lavorare ai telai vuoti, magari sino a notte inoltrata.",
   "«Mi piacerebbe sapere a che punto sono col lavoro», pensava l’imperatore; ma l’angustiava un poco il fatto che chiunque fosse troppo sciocco od impari al proprio ufficio non avrebbe potuto vedere la stoffa. Sapeva bene che, per conto suo, non c’era di che crucciarsi; ma in ogni modo stimò più opportuno di mandare prima un altro a vedere come andasse la faccenda. In città tutti oramai sapevano la meravigliosa proprietà della stoffa, ed ognuno era curioso di vedere sino a che punto giungesse la stupidità o la buaggine del suo vicino.",
   "«Manderò dai tessitori il mio vecchio onesto ministro!» pensò l’imperatore. «Può giudicare il lavoro meglio di chiunque altro, perché ha ingegno, e nessuno è più di lui adatto alla propria carica.» E il buon vecchio ministro andò nella sala dove i due mariuoli facevano mostra di lavorare dinanzi ai telai vuoti. «Dio mi assista!» fece il vecchio ministro, e sgranò tanto d’occhi. «Io non vedo nulla di nulla!» Ma però si guardò bene dal dirlo.",
   "I due bricconi lo pregarono di farsi più presso: non era bello il disegno, e i colori non erano bene assortiti? E accennavano qua e là entro al telaio vuoto. Il povero ministro non si stancava di spalancar tanto d’occhi, ma nulla riusciva a vedere, poiché nulla c’era. «Mio Dio!» pensava. «Ma che io sia proprio stupido? Non l’ho mai creduto; ma questo, già, di per sé stesso nessuno lo crede.",
   "E se non fossi adatto a coprire la mia carica? No, no; non è davvero il caso di andare a raccontare che non vedo la stoffa!» «E così, non dice nulla?» domandò uno degli uomini che stava al telaio. «Oh, perfetto! Magnifico! Proprio magnifico!» disse il vecchio ministro, e guardò attraverso gli occhiali. «Che disegno! Che colori! Sì, dirò a Sua Maestà che il lavoro mi piace immensamente!»",
   "«Oh, questo ci fa davvero tanto piacere!» dissero entrambi i tessitori. Indicavano i colori per nome e additavano i particolari del disegno. Il vecchio ministro stava ben attento, per poter dire le stesse cose quando fosse tornato dall’imperatore; e così fece. Intanto i due bricconi domandarono dell’altro denaro, dell’altra seta, dell’altro oro, tutto per adoprarlo nel tessuto, naturalmente. E tutto mettevano invece nelle proprie tasche; e sul telaio non ne andava nemmeno un filo; ma continuavano, come prima, a lavorare al telaio vuoto.",
   "L’imperatore mandò poco dopo un altro ottimo ufficiale dello Stato, affinché gli riferisse sull’andamento del lavoro, e se mancasse poco alla fine. Ed accadde anche a lui precisamente quello che era accaduto al ministro: guardava e guardava, e poiché sul telaio vuoto nulla c’era, nulla riusciva a vedere. «Non è vero che è un bel genere di stoffa?» domandavano tutti e due i mariuoli; e mostravano e spiegavano le bellezze della stoffa che non c’era.",
   "«Eppure io non sono sciocco!» pensava l’ufficiale. «E allora, gli è che non sono adatto al mio alto ufficio. Sarebbe strana! In ogni modo, bisogna almeno non lasciarlo scorgere!» Perciò vantò la stoffa che non vedeva, e si dichiarò pienamente soddisfatto, tanto dei bellissimi colori, quanto dell’eccellente disegno. «È proprio stupendo!» disse poi all’imperatore. E in città non si faceva che parlare di questa magnifica stoffa.",
   "Poi, l’imperatore stesso volle esaminare il tessuto, sin che stava ancora sul telaio. Accompagnato da tutto un seguito di eletti cortigiani, tra i quali si trovavano anche i due vecchi valentuomini che prima v’erano andati, si recò da quei furbi mariuoli. Essi lavoravano ora con più lena che mai, ma sempre senza trama e senza fili. «Non è vero che è proprio stupenda?» dissero tutti e due i probi ufficiali. «Si degni la Maestà Vostra di osservare quest’ornato, questi colori!» Ed accennavano al telaio vuoto, sempre credendo, ben inteso, che gli altri potessero vedere la stoffa.",
   "«Che affare è questo?» pensò l’imperatore. «Io non ci vedo nulla! Questa è grossa! Fossi mai per caso un grullo? O non fossi buono a far l’imperatore? Sarebbe il peggio che mi potesse capitare!» «Oh, è bellissimo!» disse ad alta voce. «È proprio di mio pieno gradimento!» Ed approvò soddisfatto, esaminando il telaio vuoto, perché non voleva confessare di non vedervi nulla. Tutto il seguito che lo accompagnava aveva un bell’aguzzare gli occhi: non riusciva a vedervi più che non vi avessero veduto gli altri.",
   "E però tutti dissero con l’imperatore: «Bellissimo! Magnifico!» e gli consigliarono di indossare per la prima volta il vestito fatto con quella splendida stoffa nel corteo di gala ch’egli doveva guidare alla prossima festa. «Splendido! Magnifico! Meraviglioso!» si ripeté di bocca in bocca, e tutti se ne rallegrarono cordialmente. L’imperatore concedette ai due bricconi il permesso di portare all’occhiello il nastrino di cavaliere, col titolo di tessitori della Casa Imperiale.",
   "Tutta la notte che precedeva il giorno di festa, i due bricconi rimasero alzati a lavorare, ed accesero più di sedici candele. Tutti poterono vedere quanto s’affaccendassero a terminare i nuovi vestiti dell’imperatore. Fecero mostra di levare la stoffa dal telaio, tagliarono l’aria con certe grosse forbici, cucirono con l’ago senza gugliata, ed alla fine dissero: «Ecco, i vestiti sono pronti!»",
   "L’imperatore stesso venne allora con i più compiti cavalieri, e i due bricconi levarono il braccio in aria, come se reggessero qualche cosa, e dicevano: «Ecco i calzoni, ecco la giubba, ecco il mantello!» e così via. «Son leggeri come ragnateli! Sembra di non portare nulla sul corpo; ma questo è il loro maggior pregio!» «Già!» fecero tutti i cortigiani; ma niente riuscirono a vedere, poiché niente c’era.",
   "«Si degni la Maestà Vostra di deporre i vestiti che indossa», dissero i furfanti, «e noi misureremo alla Maestà Vostra i nuovi, dinanzi a questo grande specchio.» L’imperatore si spogliò, e quei bricconi fecero come se gli indossassero capo per capo i vestiti nuovi, che dicevano d’aver preparati; e lo strinsero ai fianchi, fingendo di agganciargli qualche cosa che doveva figurare lo strascico; e l’imperatore si volgeva e si girava dinanzi allo specchio. «Come gli tornano bene! Divinamente!» esclamarono tutti. «Che ornati! Che colori! È proprio un vestito magnifico!»",
   "«Fuori è pronto il baldacchino di gala, sotto al quale la Maestà Vostra guiderà la processione!» annunziò il gran cerimoniere. «Eccomi all’ordine!» disse l’imperatore. «Non mi sta bene?» E si volse di nuovo allo specchio, perché voleva fare come se esaminasse minuziosamente il proprio abbigliamento. I paggi, i quali dovevano reggere lo strascico, camminavano chini a terra, come se tenessero realmente in mano un lembo di stoffa: camminavano con le mani tese all’aria dinanzi a sé, perché non osavano lasciar vedere di non averci nulla.",
   "E così l’imperatore si mise alla testa del corteo solenne, sotto il superbo baldacchino; e tutta la gente ch’era nelle strade e alle finestre esclamava: «Mio Dio, come son fuor del comune i nuovi vestiti dell’imperatore! Che stupendo strascico porta la veste! Come tutto l’insieme gli torna bene!» Nessuno voleva dare a divedere che nulla scorgeva, altrimenti non sarebbe stato atto al proprio impiego, o sarebbe stato troppo sciocco. Nessuno dei vestiti imperiali aveva mai suscitato tanta ammirazione.",
   "«Ma non ha niente indosso!» gridò ad un tratto un bambinetto. «Signore Dio, sentite la voce dell’innocenza!» esclamò il padre; e l’uno venne sussurrando all’altro quel che il piccino aveva detto. «Non ha niente indosso! C’è là un bambino, piccino piccino, il quale dice che l’imperatore non ha vestito indosso!» «Non ha niente indosso!» gridò alla fine tutto il popolo. L’imperatore si rodeva, perché anche a lui sembrava veramente che il popolo avesse ragione; ma pensava: «Qui non c’è scampo! Qui ne va del decoro della processione, se non si rimane imperterriti!»"
  ],
  "m": "E prese un’andatura ancora più maestosa; e i paggi continuarono a camminare chini, reggendo lo strascico che non c’era."
 },
 {
  "t": "Pollicina",
  "g": 13,
  "a": "Fiaba di Andersen, capitolo 1",
  "b": "Legge Maria Grazia Tundo",
  "cap": {
   "s": "Pollicina",
   "n": 1,
   "di": 5
  },
  "lungo": 1,
  "p": [
   "C’era una volta una donna che si struggeva di avere una bambina, magari piccina così, ma non sapeva come fare a trovarsela. Andò dunque da una vecchia strega, e le disse: «Desidererei tanto di avere una bambina piccina; sapete dirmi dove potrei trovarne una?» «Oh, è presto fatto!» disse la strega. «Ecco qui un chicco d’orzo. Non è della specie solita, che cresce nei poderi dei contadini e si dà a mangiare ai pulcini. Piantatelo in un vaso da fiori, e vedrete!»",
   "«Grazie!» disse la donna; e diede alla strega dodici soldi, prezzo fisso. Andò a casa, piantò il grano d’orzo, e lì per lì spuntò un bel fiore, che somigliava al tulipano, con i petali però chiusi strettamente, come se fosse ancora in boccio. «Che bel fiore!» disse la donna, e baciò i petali rossi e gialli. Per l’appunto mentre lo baciava, il fiore fece «pa!» e si aperse. Era un vero tulipano, ora si conosceva benissimo; ma nel mezzo del fiore, seduta sui verdi stami vellutati, c’era una bambina, delicata e graziosina, che era un piacere vederla.",
   "Era alta forse appena mezzo pollice, e perciò le misero nome Pollicina. Un bel guscio di noce ben lucidato le serviva da culla, le materasse erano petali di viole del pensiero, morbidi come il velluto; una foglia di rosa formava la coperta. Là dentro dormiva la notte; ma il giorno giocava sopra la tavola, dove la donna aveva posto un piatto, con una ghirlandetta di fiori tutta all’ingiro dell’orlo. Lo stelo dei fiori era immerso nell’acqua, e sull’acqua galleggiava un grande petalo di tulipano. In questo la fanciullina poteva starsene seduta e vogare da un lato all’altro del piatto, servendosi di due setole bianche a guisa di remi. Faceva proprio un bellissimo vedere.",
   "Pollicina poi sapeva anche cantare, e così aggraziato, così dolce era il suo canto, che mai si era sentito l’uguale. Una notte se ne stava nel suo bel lettino, quando capitò un vecchio rospo, che si era ficcato dentro per un vetro rotto della finestra. Il rospo era molto brutto, grosso e viscido. Saltò addirittura sulla tavola, dove Pollicina dormiva sotto la sua foglia di rosa. «Ecco una bella sposina per il mio figliuolo!» disse il rospo. Prese il guscio di noce, dove Pollicina giaceva addormentata, e via, ad un salto, in giardino.",
   "Là c’era un largo fossato d’acqua corrente; ma il margine era fangoso e molle, e qui vi abitava il rospo col suo figliuolo. Uh, com’era brutto anche lui! Tutto il ritratto di suo padre. «Coax, coax, brekkekekex!» Ecco tutto quello che seppe dire, quando vide la bella ragazzina dentro al guscio di noce. «Non parlare così forte, che la svegli!» disse il vecchio rospo. «Potrebbe scapparci: è leggera come una piuma di cigno! La metteremo nel fossato, sopra una di quelle grandi foglie di ninfea: piccola e leggera com’è, si troverà quasi in un’isola; così non potrà fuggire, mentre noi prepareremo le sale di cerimonia, nel pantano, dove avete da metter su casa.»",
   "Nel fosso crescevano infatti molte ninfee, con grandi foglie verdi che pareva navigassero sull’acqua. La foglia più lontana dalla riva era la più grande; e da quella si diresse, nuotando, il vecchio rospo, e vi depose Pollicina col suo guscio di noce. La piccolina si svegliò di buon mattino, e quando vide dov’era si mise a piangere amaramente, perché l’acqua circondava da tutte le parti la grande foglia verde, e non c’era modo di tornare a terra.",
   "Il vecchio rospo era nel pantano, affaccendato ad addobbare le stanze con giunchi e ninfee gialle: voleva farle proprio belle per la giovine nuora. Poi si avvicinò, col suo brutto figliuolo, alla foglia dove stava Pollicina. Volevano prendere il suo bel lettino e portarlo nella camera nuziale, prima di menarci la sposa. Il vecchio rospo fece un profondo inchino nell’acqua, e le disse: «Ecco mio figlio: egli sarà tuo sposo, e vivrete magnificamente nel pantano.» «Coax, coax, brekkekekex!» Fu tutto quanto il figliuolo trovò di meglio.",
   "Presero il bel lettino, e via a nuoto con esso; e Pollicina rimase lì, tutta in lacrime, sulla sua foglia verde, perché non le piaceva appunto di andare a vivere con quello schifoso vecchio rospo, e di avere per marito il suo brutto figliuolo. I pesciolini che nuotavano sott’acqua avevano sentito le parole del rospo, e perciò levarono il capo dall’acqua, curiosi di vedere la ragazzina. Quando la videro così bella, erano tutti dispiacenti che avesse da andare a stare con quei brutti rospacci. No, no, non era vita per lei! Si riunirono tutti intorno al gambo della foglia sulla quale stava la ragazzina, e coi loro dentini la spezzarono, per modo che la foglia fu portata via dalla corrente."
  ],
  "m": "E così Pollicina se ne andò sull’acqua, lontano lontano, dove i rospi non la potevano più pigliare."
 },
 {
  "t": "Pollicina",
  "g": 13,
  "a": "Fiaba di Andersen, capitolo 2",
  "b": "Legge Maria Grazia Tundo",
  "cap": {
   "s": "Pollicina",
   "n": 2,
   "di": 5
  },
  "lungo": 1,
  "p": [
   "Pollicina viaggiò attraverso villaggi e città, e gli uccellini dei cespugli, quando la vedevano passare, dicevano: «Che bella ragazzina!» La foglia navigava sempre avanti e avanti, sinché Pollicina uscì dai confini del regno. Un bel farfallone bianco svolazzava sempre intorno alla foglia, e alla fine vi si posò. Pollicina gli piaceva; ed essa era molto contenta: oramai i rospi non potevano più pigliarla, ed erano così belli i paesi per cui passava! Il sole brillava sull’acqua, e l’acqua scintillava come il più splendido oro.",
   "Pollicina si tolse la cintura, ne legò un capo intorno al corpo del farfallone, ed assicurò l’altro capo del nastro alla foglia. Passò per l’aria un maggiolino: la vide, e subito le abbrancò con le zampine la vita sottile, e volò via con essa su di un albero. La foglia verde continuò a navigare, portata dall’acqua, e con essa andò il farfallone, perché vi era legato e non poteva liberarsi. Misericordia, che paura ebbe la povera Pollicina, quando si sentì portata a volo sull’albero! Ma specialmente le rincresceva per il bel farfallone bianco, che essa aveva legato alla foglia; perché, se non gli riusciva di liberarsi, gli sarebbe toccato morire di fame.",
   "Il maggiolino, invece, non si prendeva pensiero di tutto ciò. Si era seduto con lei sulla foglia più grande dell’albero, le aveva fatto mangiare la parte più dolce dei fiori, e le aveva dichiarato che era molto carina, sebbene non somigliasse per nulla ad un maggiolino. Poi ricevettero la visita di tutti i maggiolini, pigionali dello stesso albero. Essi guardavano Pollicina, e dicevano: «Peccato! Due gambe sole! Che miseria! E nemmeno ha le antenne! Che vita sottile! Somiglia ad una creatura umana! Dio, come è brutta!» dicevano tutte le signore.",
   "Eppure Pollicina era tanto bella! Anche il maggiolino che l’aveva rapita l’aveva compreso; ma quando tutti gli altri dissero che era brutta, dové anch’egli persuadersene, alla fine, e non volle più saperne: andasse pure dove più le piaceva! E allora la portarono giù dall’albero a volo, e la deposero su di una margheritina; ed essa rimase lì a piangere, perché era tanto brutta che nemmeno i maggiolini volevano saperne di lei. Invece non era vero: era la più bella creaturina che si potesse immaginare, fragile e delicata come una foglia di rosa.",
   "Per tutta l’estate, la povera Pollicina visse sola soletta nell’immensa foresta. Si intrecciò un lettino di fili d’erba, e lo appese sotto un trifoglio, per essere al riparo dalla pioggia; si cibava del miele che sta dentro ai fiori, e beveva la rugiada che trovava ogni mattina, fresca, nel cavo delle foglie. L’estate e l’autunno passarono così, alla meglio; ma ora veniva l’inverno, il lungo, crudo inverno. Tutti gli uccellini, che avevano cantato così dolcemente intorno a lei, se ne volavano via; alberi e fiori perdevano le foglie.",
   "Intirizzito, il grande trifoglio sotto il quale aveva vissuto rabbrividiva tutto, ed era ridotto oramai un povero gambo vizzo e giallo. Ed essa pure aveva tanto freddo, con le vesti così a brandelli, fragile e delicata com’era! Povera Pollicina, si sentiva gelare! Cominciò a nevicare; ed ogni fiocco di neve che le cadeva sopra era per essa come tutta una palata sopra uno di noi, perché noi siamo grandi, ed essa era alta forse appena due dita. Si ravvolse in una foglia secca; ma quella si spaccò per metà, e non valse a riscaldarla; ed essa tremava di freddo.",
   "Vicino al bosco nel quale abitava, c’era un campo di grano; il grano però non c’era più da un pezzo: soltanto le stoppie secche spuntavano dal terreno gelato, e queste, per essa, rappresentavano come una grande foresta, dove si aggirava tutta tremante di freddo. Una volta arrivò all’uscio del topo di campo. Questo topo s’era fatto un piccolo buco sotto i fusti del grano, e là viveva al caldo, con tutti i suoi comodi, ed aveva una stanza intera piena di grano, una magnifica cucina ed una dispensa.",
   "La povera Pollicina stava alla porta, proprio come una piccola mendicante, e domandò in carità un mezzo chicco d’orzo, perché erano due giorni che non aveva assaggiato nemmeno un bocconcino. «Povera creaturina!» esclamò il topo, perché, dopo tutto, era un buon vecchio topone. «Vieni nella mia stanza calda, e desina con me!» E poi, siccome i modi di Pollicina gli piacquero, le disse:"
  ],
  "m": "«Se vuoi, puoi rimanere con me anche tutto l’inverno; ma in pagamento devi tenermi pulite e ordinate le stanze, e raccontarmi qualche novellina, perché ho un debole per le novelle, io!»"
 },
 {
  "t": "Pollicina",
  "g": 13,
  "a": "Fiaba di Andersen, capitolo 3",
  "b": "Legge Maria Grazia Tundo",
  "cap": {
   "s": "Pollicina",
   "n": 3,
   "di": 5
  },
  "lungo": 1,
  "p": [
   "E Pollicina fece come aveva detto il buon vecchio topone, e passò un ottimo periodo di quiete in casa di lui. «Presto avremo una visita», disse il topo. «Il mio vicino ha preso l’abitudine di venirmi a trovare una volta alla settimana. È anche meglio provveduto di me: ha certe grandi sale, ed una magnifica pelliccia di velluto nero. Basterebbe che tu riuscissi a farti sposare: saresti sistemata bene per sempre. Peccato che non ci veda! Devi raccontargli le più belle novelle che sai.»",
   "Ma a Pollicina poco importava di ciò, e non sapeva che farsi del vicino, perché era un talpone. Venne, in pelliccia nera, a fare la sua visita. Il topo badava a dire che era ricchissimo e molto istruito, e che la casa di lui era venti volte più grande della sua, e che aveva molta erudizione; ma non amava il sole né i bei fiori, e non sapeva che dirne male, perché non li aveva mai veduti. Pollicina dovette cantare, e cantò «Maggiolino, vola, vola!» e «Quando il priore gira pei prati»; e allora il talpone si innamorò di lei per la sua deliziosa voce, ma non disse nulla, perché era un talpone riflessivo.",
   "Tra la sua casa e la loro il talpone aveva scavato da poco una lunga galleria, e Pollicina e il vecchio topo ebbero licenza di passeggiarvi qualunque volta loro piacesse. Egli si credette in dovere di avvisarli, però, che non avessero da impaurirsi di un uccello morto che giaceva nel corridoio. Era un uccello intero, col becco e le ali; doveva essere morto da poco, al principiar dell’inverno, ed era sepolto per l’appunto dove il talpone aveva aperto il suo passaggio. Il talpone prese in bocca un pezzetto di legno fracido, che brillava come un lumicino, e andò innanzi a far loro strada per il lungo corridoio buio.",
   "Quando arrivarono al luogo dove giaceva l’uccello morto, il talpone urtò la volta con quel suo nasaccio, formando così un grande foro, che lasciò penetrare la luce del giorno. Nel mezzo del pavimento giaceva una rondine morta, con le belle ali strette lungo il corpo, ed il capino e le zampe raccolte sotto le penne: il povero uccelletto era certo morto di freddo. Pollicina ne fu molto dolente: provava una grande tenerezza per tutti gli uccellini, che aveva sentiti cantare e cinguettar così bene durante l’estate.",
   "Ma il talpone gli diede una spinta con quelle sue gambe torte, e disse: «Questo, almeno, ha finito di zufolare! Deve essere una grande miseria, nascere uccelli! Ringrazio Dio che a nessuno dei miei figliuoli possa toccare. Un uccello come questo non ha altro che il suo “vide-vit, vide-vit!” e poi, nell’inverno, gli tocca morir di fame!» «Eh sì, avete ragione di parlare così, voi che siete savio!» approvò il topo. «A che serve tutto il loro “vide-vit, vide-vit!” quando viene l’inverno? Bisogna che muoiano di fame e di freddo. Dicono però che questo sia di ottimo gusto e molto aristocratico!»",
   "Pollicina non disse nulla; ma quando i due ebbero voltate le spalle all’uccellino morto, si chinò, scostò le penne al di sopra del capino, e lo baciò sugli occhi chiusi. «Forse era lui che sentivo cantare così bene, nell’estate!» pensò. «Quanto piacere mi faceva, povero bell’uccellino!» Il talpone rinchiuse il buco da cui penetrava la luce del giorno, e riaccompagnò gli ospiti a casa.",
   "Ma nella notte Pollicina non poteva chiuder occhio; e allora si alzò, tessé un bel tappeto di pagliuzze e fili d’erba secca, e andò a distenderlo sul corpo dell’uccellino. Poi, perché stesse ben caldo, gli sparse ai lati certi sottili stami di fiori, soffici come il cotone, che aveva trovati nella camera del topo. «Addio, bell’uccellino caro!» gli disse. «Addio, e grazie per le tue dolci canzoni di quest’estate, quando tutti gli alberi eran verdi, ed il sole splendeva così caldo sopra di noi!» E si strinse sul cuore il capino della rondinella.",
   "Ma l’uccello non era morto: era soltanto intorpidito dal freddo, ed ora, sentendo un po’ di tepore, riprendeva i sensi. Nell’autunno, tutte le rondini volano verso i paesi caldi; ma se una ritarda, e si lascia sorprendere dal freddo, cade come morta, e rimane lì dove è caduta, sinché la neve gelida la ricopre. Pollicina tremava tutta: era stata una tale sorpresa! E poi, la rondine era grande, molto grande, a paragone di lei, che era alta appena mezzo pollice."
  ],
  "m": "Ma si fece animo; mise i soffici stami ancora più accosto al povero uccello, andò a prendere una foglia che formava la coperta del suo lettino, e gliela pose sul capo."
 },
 {
  "t": "Pollicina",
  "g": 13,
  "a": "Fiaba di Andersen, capitolo 4",
  "b": "Legge Maria Grazia Tundo",
  "cap": {
   "s": "Pollicina",
   "n": 4,
   "di": 5
  },
  "lungo": 1,
  "p": [
   "La notte dopo, tornò pian pianino nella galleria. La rondine oramai era viva, ma tanto debole! Poté appena aprire gli occhi per un momento, e guardare Pollicina, la quale le stava dinanzi con un pezzetto di legno imporrito in mano, perché lanterne non ne aveva. «Grazie, mia bella bambina!» mormorò la rondinella malata. «Mi hai riscaldato magnificamente. Tra poco riprenderò le mie forze, e sarò di nuovo capace di volare al sole caldo.» «Oh!» diss’ella «è così freddo fuori! Nevica e gela dappertutto! Sta’ nel tuo lettino caldo, ed io ti farò da infermiera.»",
   "Poi portò alla rondine un po’ d’acqua nel petalo di un fiore; e la rondine bevette, e le raccontò come si fosse ferita un’ala in un pruneto, e non avesse quindi potuto volare rapida come le compagne, le quali erano andate lontano lontano, «via di lì, via di lì!» nei paesi caldi. E così aveva finito per cadere a terra; ma poi non ricordava più altro, e non sapeva come fosse capitata nella buca dove Pollicina l’aveva trovata. Tutto l’inverno la rondine rimase lì, e Pollicina la curò del suo meglio, prestandole la più tenera assistenza. Né il topo né il talpone ne seppero nulla; e fu bene, perché non potevano soffrire le rondini.",
   "Appena venne la primavera ed il sole riscaldò la terra, la rondine disse addio a Pollicina, e questa riaperse il buco che il talpone aveva fatto nella volta. Il sole irruppe allora trionfalmente nel sotterraneo, e la rondine domandò a Pollicina se non le sarebbe piaciuto di partir con lei: poteva sederlesi sul dorso, e sarebbero volate insieme nella verde foresta. Ma Pollicina sapeva che il vecchio topo avrebbe provato molto dolore per la sua partenza.",
   "«No, non posso!» disse alla rondine. «Addio, allora, addio, mia bella bambina buona!» disse la rondine, e volò via al sole. Pollicina la seguì con lo sguardo, sinché gli occhi le si riempirono di lacrime, perché era cordialmente affezionata al povero uccellino. «Vide-vit, vide-vit!» fece la rondinella, e volò nell’immensa foresta. Pollicina divenne molto triste. Non le era permesso di uscire nel tepore del sole. Il grano, che era seminato sopra la casa del topo, cresceva alto alto nell’aria, e formava un bosco addirittura impenetrabile per la ragazzina, che misurava appena mezzo pollice.",
   "«Durante l’estate bisognerà pensare al corredo, Pollicina!» disse il topo di campo. Il vicino infatti, quel noioso di un talpone con la pelliccia di velluto, era venuto a domandarla in isposa. «È una grande fortuna, questa, per una povera figliuola come te! Ora bisogna che tu ti dia le mani attorno, per prepararti un po’ di biancheria e un po’ di vestiario. La biancheria da letto e quella da tavola te la darò io; e quando sarai la moglie del talpone, non mancherai di nulla.»",
   "Pollicina dovette mettersi al filatoio, e il topo stipendiò quattro ragni, perché avessero a tessere per lei giorno e notte. Ogni sera il talpone veniva a farle la sua visita, e sempre badava a dire che, finita l’estate, quando il sole non bruciasse più a quel modo, ché ora aveva ridotto la terra dura come la pietra, finita l’estate avrebbero fatto le nozze. Ma Pollicina non era appunto contenta, perché quel noioso talpone non le piaceva.",
   "Ogni mattina, allo spuntar del sole, ogni sera, al tramonto, si affacciava un pochino all’uscio; e quando il vento, soffiando tra il grano, scostava un po’ le foglie e le pannocchie, così da permetterle di vedere un lembo di cielo, pensava come era bello e luminoso lassù, e si struggeva di rivedere la sua cara rondinella. Certo, oramai, essa era volata via per sempre, «via di lì, via di lì!» nella verde foresta. Intanto venne l’autunno, e il corredo di Pollicina era tutto pronto. «Tra quattro settimane si celebreranno le nozze!» disse il topo di campo a Pollicina.",
   "Ma Pollicina si mise a piangere; dichiarò che non voleva saperne di quel noioso talpone. «Non dire sciocchezze! Fammi il piacere!» esclamò il topo. «E soprattutto non farmi l’ostinata, sai? Se no, coi miei denti bianchi, son capace di ridurti alla ragione. È un buon partito, e tu lo sposerai. Nemmeno la regina ha una pelliccia di velluto nero come ce l’ha lui; e nella sua cucina e nelle cantine c’è ogni ben di Dio. Ringrazia il Signore, piuttosto, della fortuna che ti è toccata!» E così giunse il giorno delle nozze. Il talpone era già venuto a prendere Pollicina, ed essa doveva andare a vivere con lui, giù giù sotto terra, senza mai poter uscire alla luce del sole, perché il sole a lui non piaceva."
  ],
  "m": "La povera piccolina era disperata: doveva dire addio per sempre al bel sole, cui il topo di campo, almeno, le aveva concesso di guardare ogni tanto dalla soglia dell’uscio."
 },
 {
  "t": "Pollicina",
  "g": 13,
  "a": "Fiaba di Andersen, capitolo 5",
  "b": "Legge Maria Grazia Tundo",
  "cap": {
   "s": "Pollicina",
   "n": 5,
   "di": 5
  },
  "lungo": 1,
  "p": [
   "«Addio, bel sole mio!» disse, e tese le braccia verso il cielo; poi si allontanò di qualche passo dalla casa del topo, perché ora le pannocchie erano colte, e non rimanevano più nel campo che i fusti secchi. «Addio!» ripeté ancora una volta; e buttò le braccia intorno alla corolla di un fiorellino rosso, l’unico che ancora rimanesse nel campo. «E tu, salutami la cara rondinella, se la vedi!» «Vide-vit, vide-vit!» sentì ad un tratto sopra il suo capo. Guardò su: era la rondinella, che per l’appunto passava di lì a volo.",
   "Quando scorse Pollicina, fu tutta contenta; e Pollicina le raccontò come fosse disperata, perché le toccava prendere per marito quel brutto talpone, e andare a vivere sotto terra, dove non riluce mai sole; e non poteva rattenere il pianto.",
   "«L’inverno è vicino», disse la rondine, «ed io sto per prendere il volo verso i paesi caldi. Vuoi venire con me? Ti metterai sul mio dorso, e voleremo lontano dal brutto talpone e dal suo buio palazzo, via di qui, via di qui, nei paesi caldi, di là dai monti, dove il sole è più ardente; via di qui, dove è sempre estate; via di qui, dove ci sono sempre i fiori! Vieni, vieni con me, cara Pollicina, che mi hai salvato la vita, quando giacevo gelata nel buio sotterraneo!»",
   "«Sì, verrò con te!» disse Pollicina; e sedette sul dorso dell’uccello, posò i piedini su di un’ala spiegata, e legò fortemente la propria cintura ad una delle penne maestre. Poi la rondinella spiccò il volo, per boschi e per mari, su, su, alto, al di sopra delle montagne dove la neve non si scioglie mai. E Pollicina sentiva freddo, nell’aria frizzante; ma allora si ficcava sotto le penne della rondine, e stava lì al calduccino, e non metteva fuori il capo, se non per ammirare tutte quelle bellezze tra le quali passava.",
   "Alla fine arrivarono nei paesi caldi. Là il sole splendeva più vivido che da noi, il cielo sembrava il doppio più alto; sui poggi e nei campi filari di vite che non finivano più, e sulle viti grappoloni enormi, color di viola e d’oro; i limoni e gli aranci formavano boschi addirittura, tutti carichi di frutta; l’aria era profumata di mirto e di rose, e nelle strade era tutta un’allegria di bimbi che giocavano a rincorrere le farfalle, screziate di mille colori. Ma la rondine non si fermò neppur lì; e vola, e vola, e vola! Più volavano, e più bello diveniva tutto all’intorno.",
   "Finalmente, sotto a certi begli alberi verdi, alti alti, presso ad un lago azzurro, eccoti un bel palazzo di marmo, bianco e lucente. La vite si arrampicava per gli alti colonnati. Sotto al tetto c’erano molti nidi di rondine, ed in uno di questi stava la casa della rondinella che aveva portato Pollicina. «Ecco la mia casa!» disse la rondine. «Ma non è giusto che tu abbia ad abitare qui; non è ancora in ordine, troppo ci manca, e tu non ti troveresti bene. Scegli tu uno di quei magnifici fiori che crescono laggiù, ed io ti ci poserò; e là dentro tu avrai tutto quello che puoi desiderare.»",
   "«Che gioia!» disse Pollicina, e batté le manine. C’era là vicino una grande colonna di marmo, caduta a terra e rotta in tre pezzi; ma intorno a quei frammenti crescevano grandi fiori bianchi, di meravigliosa bellezza. La rondine volò giù dal nido con Pollicina, e la depose su una di quelle grandi foglie. Ma quale non fu la sua sorpresa! Nel mezzo del fiore, bianco e trasparente che pareva di cristallo, stava seduto un omettino piccino piccino.",
   "Aveva sul capo la più bella coroncina d’oro, e sulle spalle due alucce, una più lucente dell’altra. Tra tutto, era poco più alto di Pollicina. Era il genio del fiore, e in ogni fiore ce n’era uno, un omino o una donnina, grandi così; ma quello era il re, che comandava a tutti gli altri. «Ah, com’è bello!» sussurrò Pollicina alla rondinella. Il piccolo principe ebbe un grande spavento alla vista della rondine, perché era un uccello addirittura gigantesco, a paragone di lui, così piccolino; ma quando vide Pollicina fu tutto contento: era la più bella ragazzina che avesse mai veduta.",
   "Perciò si tolse la corona d’oro e la pose sul capo di lei; poi le domandò che nome avesse, e se volesse essere sua moglie: ché sarebbe divenuta regina di tutti i fiori. Ora, questo era tutt’altra specie di pretendente dal figlio del rospo e dal talpone con la pelliccia vellutata! Non c’è da meravigliarsi, dunque, che al bel principe Pollicina dicesse di sì. E fuori da ogni fiore vennero un cavaliere e una damina, così bellini che era un incanto starli a guardare; e ciascuno portò a Pollicina il suo regalo di nozze. Ma il regalo più gradito fu un bel paio d’ali, che aveva appartenuto ad una grande mosca bianca.",
   "Queste furono attaccate alle spalle di Pollicina, e allora ella poté volare da fiore a fiore. E fecero grandi feste, e pregarono la rondinella di cantare, dall’alto del suo nido, la canzone di nozze. La rondinella ci mise tutto l’impegno, e cantò del suo meglio; ma in fondo al cuore era triste, perché voleva tanto bene a Pollicina, tanto bene, e avrebbe voluto tenerla sempre con sé. «Non devi più chiamarti Pollicina», le disse il re. «È un nome troppo brutto, e tu sei troppo bella. Da ora in poi, ti chiameremo Maia.» «Addio, addio!» disse la rondinella; e dai paesi caldi volò via di nuovo, via di lì, via di lì, verso il pallido cielo di Danimarca."
  ],
  "m": "Ritrovò il suo piccolo nido sopra la finestra dell’uomo che sapeva raccontare le novelle, ed a lui cantò tutto quanto: «Vide-vit, vide-vit, vide-vit!» E così siamo venuti a risaperlo anche noi."
 }
];
