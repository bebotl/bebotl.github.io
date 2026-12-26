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
 },
 {
  "t": "Cenerentola",
  "g": 11.4,
  "a": "Fiaba di Perrault, capitolo 1",
  "b": "Legge Francesca Gonella",
  "cap": {
   "s": "Cenerentola",
   "n": 1,
   "di": 2
  },
  "lungo": 1,
  "p": [
   "C’era una volta un gentiluomo, che in seconde nozze aveva sposato la donna più bisbetica e superbiosa che fosse mai stata sotto la cappa del cielo. Costei aveva due figliuole stravaganti come la mamma, e somiglianti a lei come se fossero uscite dal medesimo stampo. Dal canto suo il marito aveva una figlia più giovane, carina e buona al di là d’ogni espressione: in questo tirava dalla madre sua, che era stata la più angelica creatura di questo basso mondo.",
   "Il matrimonio appena celebrato, si scatenò l’inferno in casa. La matrigna diede sfogo al suo pessimo carattere. Le prese più specialmente a noia quella povera fanciulla, le cui eccellenti qualità rendevano più antipatiche e odiose, per il confronto, le sue proprie figliole. A lei sola dette l’incarico delle più vili e umilianti faccende della famiglia: lavare i piatti, strofinare le scale, dare la segatura nelle camere della signora padrona e delle sue figlie illustrissime.",
   "E poi la mandò a dormire in una soffitta cieca, sopra un sudiciume di pagliericcio, mentre le sorellastre avevano le più belle stanze, con l’impiantito di legname, letti di parata all’ultima moda, e specchi colossali, dove si potevano mirare dalla cima dei capelli alla punta dei piedi. La ragazzina sopportava tutto con rassegnazione, e nemmeno aveva coraggio di lamentarsene con suo padre, che l’avrebbe sgridata, perché la nuova moglie lo menava assolutamente per il naso.",
   "Quando aveva finito di fare i servizi, la poverina si ritirava per lo più in un cantuccio del focolare, e si metteva a sedere sullo zoccolo, fra la cenere spenta. La seconda figliuola della signora sposa, che era meno sboccata della sorella maggiore, le aveva messo nome Cenerentola. Pur tuttavia Cenerentola, con quei quattro straccetti addosso, era cento volte più bella delle altre due pettegole, che giravano per le stanze vestite in gran lusso.",
   "Si diede il caso che il figliuolo del Re volle fare a palazzo una gran festa da ballo, e invitò tutte le persone dell’alta sfera. Anche le due arcifanfane furono invitate, perché in paese facevano una delle prime figure. Immaginarsi quanto misero su gallo, e come si occuparono affannosamente a scegliere gli abiti e le pettinature che tornavano meglio a viso! Tutta fatica di più per la povera Cenerentola, visto che toccava a lei stirare la biancheria delle sorellastre, e dar l’amido alle sottane e la gomma ai manichini e merletti.",
   "Non si parlava più d’altro che della maniera di vestirsi per la festa. «Io» diceva la maggiore «mi metto l’abito di velluto rosso, con la guarnizione di trina d’Inghilterra.» «E io» saltava su la seconda «mi metterò il solito vestito, ma con sopra la coda a strascico di broccato a fiori d’oro, e il mio vezzo di brillanti, che è una cosa bella.» Mandarono anche a chiamare la pettinatrice di Corte, per farsi fare i riccioli a due file, e comprarono i nèi da quella che li fabbricava tanto bene.",
   "Poi domandarono sopra ogni cosa il parere di Cenerentola, che era intelligente e di buon gusto; e lei non si fece pregare a dare eccellenti consigli; anzi si offrì volentieri a metter loro i fiori e i gioielli in capo: offerta che fu accettata generosamente. Mentre Cenerentola si occupava con tanto amore della loro acconciatura, le due damigelle le domandavano ridendo: «O tu, ci verresti volentieri alla festa da ballo?» «Eh, loro signorine vogliono scherzare!» rispondeva la buona figliola. «Certe cose a me non mi toccano.» «Dici bene! Chissà come tutti riderebbero!»",
   "Qualunque altra ragazza, meno lei, avrebbe ridotto quelle teste come due cesti di indivia spampanata; ma lei era buona come una pasta di zucchero, e le accomodò che stavano veramente benino. Due giorni quasi non mangiarono nemmeno un boccone, tanto erano fuori di sé dalla gioia! Ruppero dieci o dodici stringhe ad allacciarsi la fascetta, per la smania di fare il vitino, e passarono le giornate intere davanti allo specchio.",
   "Finalmente la gran sera arrivò. Tutte andarono alla festa, e Cenerentola tenne loro dietro con gli occhi dalla finestra, finché fu possibile vederle. Quando non le vide più, diede in uno scoppio di pianto. La sua comare, che la trovò così tutta in lacrime, le domandò: «Che cos’hai?» «Oddio! Vorrei… vorrei…» Ma piangeva e singhiozzava tanto forte, che non poteva assolutamente finire. La comare sua, che era fata, indovinò come stavano le cose, e le disse: «Tu vorresti andare alla festa a Corte, eh?» «Ah, sì, purtroppo!» rispose Cenerentola sospirando. «Senti ve’», continuò la comare «se tu sarai sempre buona figliuola, ti ci faccio andare io!»",
   "E la condusse prima in camera sua, dove borbottò certe parolette sottovoce, poi disse a Cenerentola: «Dammi una corsa giù in giardino, e portami una zucca.» Detto fatto, lei scese, staccò dalla pianta la più bella, la più grossa zucca, e la portò alla comare, senza poter indovinare come mai con una zucca di quelle dimensioni era possibile mandare una ragazza alla festa da ballo. La vecchia prese la zucca, ci fece un buco nella pancia, la sbuzzò e la scarnì tutta di dentro, finché ci rimase solamente la grossezza della buccia; poi ci dette sopra un colpettino con la bacchetta, e la zucca si trasformò in una bellissima carrozza tutta dorata.",
   "Allora andò a dare un’occhiata a certa trappola, che aveva teso dietro un paravento, e ci trovò sei topini vivi vivi. Chiamò Cenerentola, le insegnò a tenere un po’ alzata la saracinesca della trappola, e ogni topino che scappava fuori, lei lo toccava con la bacchetta fatata, e quello si mutava subito in un bel cavallo; di modo che si fece, con poca fatica, uno splendido attacco a sei magnifici cavalli di mantello bigio-topo pallato.",
   "Veramente stava un po’ soprappensiero per il cocchiere. «Vada a vedere», disse vivamente Cenerentola, che ci aveva preso gusto, «se ci fosse qualche talpone nella tagliola! Non se ne potrebbe fare un cocchiere adattato?» «Dici bene!» esclamò la comare. «Corri svelta!» E pena poco a tornare. Nella tagliola c’erano tre sorci colossali: la fata ne scelse uno, che aveva tanto di baffi, e con un colpo di bacchetta ne fece un cocchiere stupendo, con un par di basette da rimanere a bocca aperta a guardarlo.",
   "Poi disse a Cenerentola: «Da’ una capatina nell’orto: troverai sei lucertole dietro l’annaffiatoio; pigliale e portamele.» Appena le ebbe in mano, le tramutò in sei bellissimi staffieri, che montarono in un attimo dietro la carrozza, con le loro magnifiche livree tutte gallonate, e ci stavano ritti, tenendosi attaccati alle maniglie, come se avessero fatto quel mestiere tutta la vita. Dopo di che la fata si volse a Cenerentola: «E che ti pare?» le disse. «Con quell’attacco si può andare a qualunque festa.» «Sì», rispose la ragazza «ma con questo cencio di vestito?»",
   "La comare allungò la solita bacchetta fatata, e quegli stracci furono prontamente cambiati in un meraviglioso abbigliamento femminile, tutto di stoffa d’oro e d’argento, con le pietre preziose cucite sopra a migliaia; e, per mettersi in piedi, le dette finalmente un paio di scarpettine di cristallo che erano un prodigio. Quando Cenerentola fu così vestita e adornata come una regina, montò in carrozza; ma la comare le raccomandò caldamente di badar bene a non passare la mezzanotte: perché, se rimaneva alla festa ogni un minuto di più, la carrozza sarebbe ritornata zucca, i cavalli topi, gli staffieri lucertole, e gli abiti di lusso avrebbero ripreso la loro forma di stracci."
  ],
  "m": "Ma lei promise che prima di mezzanotte sarebbe uscita dalla sala; e partì, che non stava più in sé dalla gioia."
 },
 {
  "t": "Cenerentola",
  "g": 11.4,
  "a": "Fiaba di Perrault, capitolo 2",
  "b": "Legge Francesca Gonella",
  "cap": {
   "s": "Cenerentola",
   "n": 2,
   "di": 2
  },
  "lungo": 1,
  "p": [
   "Il figliuolo del Re fu avvertito dagli ufficiali di Corte che era giunta a palazzo una gran principessa, di cui nessuno conosceva il nome. Sua Altezza andò immediatamente a riceverla, le dette la mano per aiutarla a scendere di carrozza, e la condusse, tenendola a braccetto, nel salone dove era tutta la compagnia. Nella sala si fece un gran silenzio: a quello spettacolo tutti si fermarono in tronco; le danze furono interrotte, i violini non seppero più suonare; tutti restarono attoniti a contemplare la divina bellezza sfolgorante di quella incognita principessa.",
   "Non si sentiva altro che un mormorio confuso in tutto il palazzo: «Quant’è bella! Mio Dio, quant’è bella!» Lo stesso Re padre, vecchio barbogio com’era, non le levava mai gli occhi da addosso, e ripeteva sottovoce alla Regina, che da molti e molti anni non aveva veduto una ragazza così bella. Tutte le dame di Corte sgranavano tanto d’occhi, studiando com’era pettinata e vestita, per poi insegnare alle cameriere e alle sarte i nuovi modelli dell’ultimo figurino, pregando Dio di poter trovare delle stoffe altrettanto ricche e delle lavoranti altrettanto brave.",
   "Il figliuolo del Re dette a Cenerentola il posto d’onore, e sollecitò la grazia di ballare il primo minuetto con lei. E lei ballò, cari miei, con tale eleganza, con tal soavità di movenze e di atteggiamenti, che un sussurro di ammirazione echeggiò per tutta la sala. Furono serviti copiosissimi rinfreschi e dolci d’ogni genere, che il Principe non assaggiò neppure, rapito come era nella contemplazione di quella bellezza.",
   "Cenerentola andò a sedere vicino alle sue sorellastre, facendo loro mille e mille gentilezze, e offrendo loro una parte degli aranci e dei confetti che il Principe le aveva regalato; e quelle rimasero attonite, perché non la conoscevano affatto. Sul più bello della conversazione, Cenerentola sentì suonare le undici e tre quarti. Subito, di punto in bianco, fece una gran bella riverenza a tutta la nobile compagnia, e uscì dalla sala più in fretta che non era venuta.",
   "Appena rientrata in casa, corse in camera dalla comare, le raccontò tutto; e dopo averla ringraziata mille volte, le disse che desiderava tanto tornare al ballo la sera di poi, perché il Principe l’aveva invitata con tante preghiere. Durava ancora il racconto, quando le due sorellastre bussarono alla porta, e Cenerentola andò ad aprire. «O come siete tornate tardi!» disse loro sbadigliando, e stropicciandosi gli occhi, e stirando le braccia, come se si fosse destata allora allora; e sì che non aveva avuto davvero voglia di dormire, dal momento che si erano lasciate.",
   "«Se tu fossi venuta alla festa», le disse una di quelle due petulanti, «non ti saresti annoiata di sicuro. C’è arrivata, Dio sa donde, una principessa divinamente bella; nessuno la conosceva. A noi due ci ha usato ogni sorta di gentilezze, e ci ha regalato aranci e confetti, per tenerci a bocca dolce.» Cenerentola andava in brodo di giuggiole dalla contentezza, e domandò se poi non erano riuscite a saperne almeno il nome; ma risposero le sorellastre che non si era scoperto nulla circa la principessa, che il figliuolo del Re ci perdeva il sonno, l’appetito e il giudizio, e che avrebbe dato di certo qualunque cosa al mondo per sapere chi era quella donna.",
   "Sorrise la ragazza, e disse: «Ma dunque era proprio bella? Felici voi che l’avete veduta! O non la potrei vedere anch’io? Ecco, signora Giacomina, non mi potrebbe prestare lei il suo vestito giallo di tutti i giorni?» «Oh, sicuro! Prestare un vestito mio! Se fossi pazza!» Cenerentola si aspettava quel rifiuto, e ci aveva gusto: se quella avesse detto di sì, lei si sarebbe trovata in un grande imbarazzo.",
   "Il giorno di poi le due sorelle ritornarono alla festa, e Cenerentola arrivò subito dopo di loro, ma vestita anche più magnificamente della prima volta. Il figliuolo del Re non si staccò mai dal suo fianco, e le mormorò sempre all’orecchio mille galanterie, mille tenerezze. Quella buona figliuola si divertiva assai; si divertiva tanto, che dimenticò assolutamente la raccomandazione della comare, e sentì suonare il primo colpo di mezzanotte, quando lei credeva che fossero le undici appena.",
   "Saltò in piedi, prese la corsa e fuggì via, leggera come una gazzella. Il Principe la voleva trattenere, e la seguì anche egli correndo, ma non la raggiunse: solamente trovò e raccolse una delle scarpettine di cristallo che la fanciulla aveva perduto nel fuggire. Arrivò Cenerentola a casa col fiato grosso, scalmanata, stanchissima, senza carrozza, senza staffieri, coperta dei suoi miseri cenci. Di tutte le sue magnificenze, le era rimasta soltanto una babbuccia di cristallo, la compagna di quella che le era uscita di piede.",
   "Al palazzo del Re furono interrogate le guardie e le sentinelle al portone, se non avevano veduto andar via una principessa fatta così e così. Risposero che non avevano visto uscire nessuno, tranne una ragazza vestita piuttosto maluccio, che pareva più una contadina che una dama di Corte. Rientrate in casa anche le due sorelle, Cenerentola domandò da capo se si erano divertite molto, se la bella principessa c’era stata. E quelle risposero che effettivamente c’era venuta, ma al primo colpo di mezzanotte era scappata via così precipitosamente, da perdere una scarpettina di cristallo tanto carina.",
   "Che il figliuolo del Re l’aveva raccattata, e per tutta la notte, finché durò la festa, non aveva fatto altro che guardare quella babbuccia; e che oramai sicurissimamente il Principe era innamorato cotto della bella ragazza che aveva perduto la scarpetta. E dicevano la verità. Pochi giorni appresso, il figliuolo di Sua Maestà, principe ereditario di quegli Stati, fece notificare ai popoli, a suono di trombetta, che intendeva di sposare quella donna qualunque, di cui il piede entrasse per l’appunto nella scarpetta di vetro summenzionata.",
   "La babbuccia fu provata subito alle principesse del sangue, poi alle duchesse, poi alle semplici dame, insomma a tutte le cariche e le dignità di Corte, femminili si intende; ma fu tutto tempo perso. Allora la portarono a giro per tutti i palazzi della città; inutilmente. Poi la presentarono anche alle due sorelle, che fecero sforzi titanici per infilarci il piede dentro; ma sì! tant’era fare entrare un elefante in uno scatolino. Cenerentola, che stava lì a guardare, disse ridendo, perché aveva riconosciuto la sua scarpetta: «Lasciatemi un po’ vedere, se per caso stesse bene a me!»",
   "Le sorellastre dettero in una gran risataccia, e cominciarono a canzonarla: «Sì, giusto lei! Passa via! In cucina, brutta Cenerentola!» Ma il gentiluomo incaricato di fare le prove della babbuccia, piantò gli occhi in viso alla ragazza, e la trovò tanto bella, che disse: «Eh, bisogna che la provi anche lei! L’ordine è perentorio, e l’editto porta che la scarpetta si provi a tutte quante le fanciulle del regno. Dunque venga qui: tocca a lei!» Fece mettere a sedere Cenerentola, e avvicinando al suo piedino la babbuccia, vide che le stava proprio come dipinta.",
   "La meraviglia delle due petulanti sorellastre fu grande; immensa poi, quando Cenerentola cavò fuori di tasca l’altra scarpettina di vetro, che faceva il paio, e se la calzò tranquillamente all’altro piede. Il colpo di grazia poi fu quando arrivò la comare, frammezzo a tutto quel bisbiglio, e toccando con la punta della bacchetta il vestituccio di Cenerentola, lo fece diventare un abito di gala, più ricco e abbagliante d’oro e di gemme dei primi due.",
   "Allora le due sorelle riconobbero in lei la bellissima fanciulla che avevano veduto alla festa di ballo, e si gettarono ginocchioni ai suoi piedi, per domandarle perdono di tutti i mali trattamenti che le avevano fatto soffrire. Cenerentola, sempre buona e generosa, le rialzò, le abbracciò, disse loro che le perdonava con tutto il cuore, e che si raccomandava loro, perché le volessero sempre bene.",
   "Fu condotta subito presso il Principe, tutta vestita in gran gala com’era; e lui la trovò più bella ancora del solito, e in meno di una settimana la fece sua sposa. Cenerentola non volle nemmeno allora smentire il suo eccellente carattere: chiamò seco le due sorelle in palazzo, e il giorno medesimo le maritò a due grandi dignitari della Corte reale."
  ],
  "m": "Imparate, fanciulle, e tenete a mente: tutto si ottiene con grazia, e senza grazia niente."
 },
 {
  "t": "La diligenza da dodici posti",
  "g": 10,
  "a": "Fiaba di H. C. Andersen",
  "b": "Legge Francesca Gonella",
  "lungo": 1,
  "p": [
   "Faceva un freddo intenso, pungente; il cielo luccicava tutto di stelle; non tirava un alito di vento. Pum! Ecco che una vecchia stagna da petrolio venne a colpire l’uscio di una casa. Pim! Pam! fecero i mortaretti di rimando; perché si faceva festa all’anno nuovo. Era la notte di San Silvestro, e l’orologio della chiesa aveva suonato allora allora dodici tocchi.",
   "«Trot, trot, trot! Tereteté!» Il carrozzone della diligenza arrivava, pesante, mezzo sconquassato, e si fermò alla porta della città. Dentro c’erano dodici passeggeri, né di più avrebbe potuto portarne: tutti i posti erano presi. «Evviva! Evviva!» gridava la gente in tutte le case della città, perché era l’ultima sera dell’anno, e allo scoccar della mezzanotte tutti riempirono i bicchieri, e bevettero alla fortuna dell’anno nuovo.",
   "«Buon anno! Buon anno!» era l’augurio di tutti. «Salute, pace, felicità, figli maschi, e quattrini in quantità!» Tutti ripetevano l’augurio, i bicchieri si toccavano, tintinnavano; e proprio in quel momento, alla porta della città si fermava il carrozzone con i dodici forestieri. Chi erano quei viaggiatori? Ciascuno aveva il suo passaporto ed il suo bagaglio, e portavano persino dei regali per te, per me, per tutta la gente della città. Ma chi erano? Che volevano? Che cosa portavano poi?",
   "«Buon anno!» gridarono alla sentinella, che era di guardia alla porta della città. «Buon anno!» rispose la sentinella. E al primo che scese dalla diligenza: «Il suo nome e la professione?» domandò. «Veda lei nel passaporto», rispose l’uomo. «Io son chi sono!» Ed era un bel tipo davvero, tutto ravvolto in una pelliccia d’orso, e con gli scarponi col pelo.",
   "«Sono colui su cui tanti e tanti concentrano le speranze. Venga da me domani, e le darò una bella strenna di capo d’anno. Spargo per tutto mance e doni, e faccio inviti a balli e a feste; ma più di trentuna non ne posso dare. Le mie navi sono in mezzo ai ghiacci, ma nel mio scrittoio è caldo e si sta bene. Sono negoziante all’ingrosso: il mio nome è Gennaro, e porto con me una quantità di conti e di polizze.»",
   "Scese a terra il secondo. Era un allegro camerata: impresario di teatri, direttore di balli figurati, anima di tutti i divertimenti possibili e immaginabili. Tutto il suo bagaglio consisteva in un grosso barile. «Quando c’è questo, l’allegria non manca mai!» disse egli. «Voglio far divertire, ma voglio anche divertirmi, poiché ho poco tempo da vivere.",
   "Di tutta la famiglia sono quello che vive meno: ventotto giorni soltanto! Tutt’al più, ogni tanto, mi buttano là un giorno per soprammercato; ma non ci conto molto, e faccio buon sangue ugualmente. Viva!» «Non tanto chiasso!» fece la sentinella. «Posso fare quanto chiasso mi pare e piace!» ribatté il viaggiatore. «Sono il principe Carnevale, e viaggio incognito, sotto il nome di Febbraio.»",
   "Scese il terzo. Era magro come la Quaresima, ma camminava col naso all’aria, perché era parente dei Quaranta Cavalieri danesi e del nostro Pescatore di Chiaravalle, di Maranguelone da Tuornia e dello Schieson: faceva lunari, e prediceva il tempo e le stagioni. Il mestiere però non era troppo lucroso, ed ecco perché consigliava tanto i digiuni. Portava all’occhiello un mazzolino di violette, ma piccine piccine, stente.",
   "«Don Marzo! Don Marzo!» gli gridò il viaggiatore sceso dopo di lui, e gli batté sulla spalla. «Non senti un buon odorino? Va’ subito nella saletta dei doganieri: stanno bevendo il ponce, la tua bevanda prediletta. L’ho sentita subito, la fragranza! Corri, corri, Don Marzo!» Ma non era vero affatto. Colui che parlava non voleva se non fargli una chiapperella, uno dei suoi famosi pesci; perché aveva nome Aprile, e col primo pesce cominciava la sua carriera nella città.",
   "Sembrava molto allegro; lavorava poco, ma perché aveva più vacanze di tutti. «Basterebbe che ci fosse un po’ più di stabilità in questo mondo!» disse. «Ma talvolta siamo di umore gaio, tal’altra uggioso, secondo le circostanze. Ora piove, ora fa sole; ora si sgombera, ora si torna. Io tengo una specie di agenzia di collocamenti, fitti e vendite, e ho anche l’impresa dei trasporti funebri: rido o piango, a seconda del momento. In questa valigia ho i miei vestiti da estate, ma non sono tanto sciocco da mettermeli. Eccomi qui! La domenica vado alla messa con le calze di seta traforate e col manicotto.»",
   "Dopo di lui scese una giovinetta. Aveva nome Maggiolina; portava un leggero vestito da estate, d’un verde tenero, e sopra le scarpette un paio di galosce. Nei capelli aveva un mazzolino di anemoni; ed era tanto profumata di timo, che la sentinella starnutì. «Dio vi benedica!» esclamò la fanciulla, e quello fu il suo saluto. Come era bella, e come sapeva cantare! Non era cantatrice da teatro né da camera: era cantatrice di bosco, perché andava errando lietamente per la verde foresta, e cantava per suo piacere. Nella borsetta da lavoro aveva due libriccini, uno di poesie, uno di fiabe.",
   "«Largo, che scende la signora!» disse il conduttore della diligenza. Scese a terra una giovane dama, un po’ altera nella sua delicata bellezza. Si vedeva subito che era una dama: la dama di Giugno, abituata ad essere servita dai Sette Dormienti. Dava una gran festa nel giorno più lungo dell’anno, perché gli ospiti avessero tempo di approfittare di tutti i piatti della sua ricchissima tavola. Veramente, ella teneva carrozza per conto suo, ma viaggiava in diligenza con gli altri, perché non avessero a dire che era boriosa.",
   "Non viaggiava però sola, né senza protezione: aveva con sé il suo fratello minore, Luglio. Era questi un giovanotto grassoccio, vestito da estate, con un grande cappello Panama. Non aveva che poco bagaglio, perché, col caldo, tutto dà noia. Perciò non portava con sé che le mutandine da bagno, e quelle, poco ingombro gli davano.",
   "Veniva poi mamma Agostina, venditrice di frutta all’ingrosso, proprietaria di una grande quantità di vivai da pesca, e coltivatrice di vasti terreni. Aveva una crinolina molto rigonfia, era grassa e accaldata, sapeva lavorare con le sue mani, e portava ella stessa il mezzo vino nei campi ai lavoratori. «Ti guadagnerai il pane col sudore della fronte!» diceva. «È scritto nel Libro! E soltanto dopo vengono le gite, le scampagnate, i balli, i giochi nei boschi, e le feste del Messidoro.» È una brava massaia, mamma Agostina!",
   "Dopo di lei, scese dalla diligenza un pittore, il grande colorista professor Settembre. Tutta la foresta lo conosce. Le foglie mutano colore, e con che magnificenza! al solo suo cenno: ben presto il bosco splenderà di rosso acceso, di giallo, di bruno dorato. Il maestro zufola come un merlo, lavora spedito, e intreccia i verdi viticci del luppolo intorno al suo boccale di birra. Così ornato, il boccale ha un bellissimo aspetto; ed in verità, il professor Settembre ha per l’ornamentazione un gusto squisito. Era arrivato con i suoi tubetti di colore, che formavano tutto il suo bagaglio.",
   "Lo seguiva un signore di campagna, uno che non si occupa se non di seminare, di arare e di dissodare, e ha la passione dei cavalli e della caccia: il conte Ottobre. Aveva con sé il cane, il fucile, e la carniera piena di noci, che facevano un rumorino secco quando camminava. Tra i suoi innumerevoli bagagli, aveva persino un aratro di fabbrica inglese; e non parlava che di agricoltura; ma a malapena si sentiva quel che diceva, per la gran tosse e le rumorose soffiate di naso del suo vicino.",
   "Quegli che tossiva così era Novembre, molto seccato da una tremenda infreddatura. Già, a lui, diceva, fruttava più il naso della tasca. E, a malgrado dell’infreddatura, gli toccava andare in giro con le nuove cuoche e le domestiche, per condurle a fare le provviste, e insegnar loro il servizio d’inverno. Diceva che si sarebbe liberato dei suoi malanni andando al bosco a far legna: doveva spaccarla e segarla, perché era gran guardiano nella Confraternita dei Segantini, e fornitore del focolare. Passava la sera a intagliare suole di legno per i pattini, perché sapeva bene, diceva, che tra poche settimane ci sarebbe grande richiesta di quel genere di calzature.",
   "Finalmente comparve l’ultimo viaggiatore: il vecchio nonno Decembre, con lo scaldino in mano. Era tutto intirizzito, ma gli occhi gli brillavano vividi come due stelle; e teneva tra le braccia un vaso di fiori dove cresceva un piccolo abete. «Avrò cura di quest’alberello, perché cresca bene, e per la sera di Natale possa arrivare con la vetta a toccare il soffitto, e adornarsi di cento candeline colorate, e di mele d’argento, e di figurine una più bella dell’altra.",
   "Questo scaldino manda un calore che pare una stufa. Caverò di tasca il libro delle novelle, e leggerò forte, per far che tutti i bambini di casa siano buoni buoni; e allora, le figurine dell’albero di Natale diverranno vive, e il piccolo angelo di cera spiegherà le alucce di stagnola dorata, e volerà giù dalla vetta dell’albero, e bacerà grandi e piccini, tutti quelli che sono nel salotto caldo, e anche i poveri bambini che stanno fuori, in strada, e cantano la canzone della stella di Betlemme.»",
   "«Bene! Ora la diligenza può andare!» disse la sentinella. «Tutti i dodici passeggeri sono scesi. Frusta, cocchiere!» «Prima bisogna che i dodici viaggiatori vengano qui da me», disse il gabelliere, «uno per volta! I passaporti restano a me. Ognuno è valido per un mese. Finito il mese, scriverò sul passaporto le generalità e le note, a seconda della loro condotta. Don Gennaro, abbia la bontà di venire qui!» E don Gennaro si presentò al gabelliere. «Di qui a un anno, credo che sarò in grado di dirvi quello che i dodici viaggiatori avranno portato in dono a me, a voi, a tutti."
  ],
  "m": "Ora non lo so, parola d’onore; e sto per dire che forse non lo sanno nemmeno loro. Si vive in certi tempi così curiosi!»"
 },
 {
  "t": "Le fate",
  "g": 13,
  "a": "Fiaba di Perrault e Collodi",
  "b": "Legge Marco Catanossi",
  "lungo": 1,
  "p": [
   "C’era una volta una vedova che aveva due figliuole. La maggiore somigliava tutta alla mamma, di lineamenti e di carattere, e chi vedeva lei, vedeva sua madre, tale e quale. Tutte e due erano tanto antipatiche e così gonfie di superbia, che nessuno le voleva avvicinare. Viverci insieme poi, era impossibile addirittura. La più giovane invece, per la dolcezza dei modi e per la bontà del cuore, era tutto il ritratto del suo babbo… e tanto bella poi, tanto bella, che non si sarebbe trovata l’uguale.",
   "E naturalmente, poiché ogni simile ama il suo simile, quella madre andava pazza per la figliuola maggiore, e sentiva per quell’altra un’avversione, una ripugnanza spaventevole. La faceva mangiare in cucina, e tutte le fatiche e i servizi della casa toccavano a lei. Fra le altre cose, bisognava che quella povera ragazza andasse due volte al giorno ad attingere acqua a una fontana distante più di un miglio e mezzo, e ne riportasse una brocca piena.",
   "Un giorno, mentre stava appunto lì alla fonte, le apparve accanto una povera vecchia, che la pregò in carità di darle da bere. «Ma volentieri, nonnina mia…» rispose la bella fanciulla «aspettate; vi sciacquo la brocca…» E subito dette alla mezzina una bella risciacquata, la riempì di acqua fresca, e gliela presentò sostenendola in alto con le proprie mani, affinché la vecchiarella bevesse con tutto il suo comodo.",
   "Quando ebbe bevuto, disse la nonnina: «Tu sei tanto bella, quanto buona e quanto per benino, figliuola mia, che non posso fare a meno di lasciarti un dono.» Quella era una Fata, che aveva preso la forma di una povera vecchia di campagna, per vedere fino a dove arrivava la bontà della giovinetta. E continuò: «Ti do in dono che per ogni parola che pronunzierai ti esca di bocca o un fiore o una pietra preziosa.»",
   "«Mamma, abbi pazienza, ti domando scusa…» disse la figliuola tutta umile; e intanto che parlava, le uscirono di bocca due rose, due perle e due brillanti grossi. «Ma che roba è questa!?» esclamò la madre stupefatta. «Sbaglio, o tu sputi perle e brillanti!… O come mai, figlia mia?» Era la prima volta in tutta la sua vita che la chiamava così, e in tono affettuoso.",
   "La fanciulla raccontò ingenuamente quel che le era accaduto alla fontana; e durante il racconto, figuratevi i rubini, i topazi che le caddero giù dalla bocca! «Oh, che fortuna!» disse la madre. «Bisogna che ci mandi subito anche quest’altra. Senti, Cecchina, guarda che cosa esce dalla bocca della tua sorella quando parla. Ti piacerebbe avere anche per te lo stesso dono? Basta che tu vada alla fonte; e se una vecchia ti chiede da bere, daglielo con buona maniera.»",
   "«E non ci mancherebbe altro!» rispose quella sbadata. «Andare alla fontana ora!» «Ti dico che tu ci vada… e subito!» gridò la mamma. Brontolò, brontolò; ma brontolando prese la strada, portando con sé la più bella fiasca d’argento che fosse in casa. La superbia, capite, e l’infingardaggine!…",
   "Appena arrivata alla fonte, eccoti apparire una gran signora vestita magnificamente, che le chiede un sorso d’acqua. Era la medesima Fata, apparsa poco prima a quell’altra sorella; ma aveva preso l’aspetto e il vestiario di una principessa, per vedere fino a quale punto giungeva la malcreanza di quella pettegola.",
   "«Oh sta’ a vedere» rispose la superba «che son venuta qui per dar da bere a voi! Sicuro!… per abbeverare vostra Signora, non per altro!… Guardate, se avete sete, la fonte eccola lì.» «Avete poca educazione, ragazza…» rispose la Fata senza adirarsi punto «e giacché siete così sgarbata, vi do per dono che ad ogni parola pronunziata da voi vi esca di bocca un rospo o una serpe.»",
   "Appena la mammina la vide tornare da lontano, le gridò a piena gola: «Dunque, Cecchina, com’è andata?» «Non mi seccate, mamma!» replicò la monella; e sputò due vipere e due rospacci. «O Dio!… che vedo!» esclamò la madre. «La colpa deve essere tutta di tua sorella, ma me la pagherà…» E si mosse per picchiarla. Quella povera figliuola fuggì via di rincorsa, e andò a rifugiarsi nella foresta vicina.",
   "Il figliuolo del Re, che ritornava da caccia, la incontrò per un viottolo, e vedendola così bella, le domandò che cosa faceva in quel luogo sola sola, e perché piangeva tanto. «La mamma…» disse lei «m’ha mandato via di casa e mi voleva picchiare…» Il figliuolo del Re, che vide uscire da quella bocchina cinque o sei perle e altrettanti brillanti, la pregò di raccontare come mai era possibile una cosa tanto meravigliosa. E la ragazza raccontò per filo e per segno tutto quello che le era accaduto.",
   "Il Principe reale se ne innamorò subito e, considerando che il dono della Fata valeva più di qualunque grossa dote che potesse avere da un’altra donna, la condusse senz’altro al palazzo del Re suo padre, e se la sposò. Quell’altra sorella, frattanto, si fece talmente odiare da tutti, che sua madre stessa la cacciò via di casa."
  ],
  "m": "«Gli smeraldi, le perle ed i diamanti abbagliano gli occhi col vivo splendore; ma le dolci parole e i dolci pianti hanno spesso più forza e più valore.»"
 }
];
