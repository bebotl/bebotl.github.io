# BeBotl – sorgente (26/12/2026, versione 114)

- `sorgente-index.html` = file principale (master). Le voci stanno nella cartella `voce/NOME.mp3` (nel sito sono i file `voce-NOME.mp3`).
- `build_pwa.py bebo-NN` crea il sito (index.html + sw.js): legge `/home/claude/web/index.html`, scrive in `/home/claude/pwa/`.
- `build_store.py N` crea la versione per gli store (senza le cose dell'ufficio) in `/home/claude/store/`.
- I `.js` sono le prove automatiche con Playwright (server locali: 8811 web, 8812 store, 8813 pwa).

Per ripartire in una sessione nuova: `web/index.html` = questo sorgente, `web/voce/` = le voce-*.mp3 rinominate, `pwa/` = i file del sito.

- **Prima di pubblicare** controllare su GitHub se un'altra chat ha pubblicato nel frattempo (`git fetch; git log origin/main`): se la versione online non e' quella da cui sei partito, unire i lavori (`git merge-file`) e usare il numero successivo. Il 21/12/2026 due chat avevano fatto due "versione 50" diverse: unite nella 51.

- **Voce A (25/12/2026)**: voce sintetica scelta da BEDO, col timbro delle sue registrazioni. Con questa voce sono fatti `voce-yolic.mp3`, `voce-ehecatl.mp3`, `voce-xocotl.mp3` e il file `parole-a.bin` (parole che il bambino insegna a BeBotl; elenco `PAROLE_A` nel sorgente). Le parole fuori elenco le dice la voce del telefono. Se si rifa' `parole-a.bin`, cambiare anche il nome della memoria `parole-a1` in `sw.js`, altrimenti i telefoni tengono quello vecchio.

- **Domande e bottoni (25/12/2026)**: se si aggiunge una frase che finisce con "?", aggiungere anche la sua risposta in `sceltaRisposta`: ogni bottone deve fare davvero quello che dice. Senza una risposta adatta i bottoni non compaiono.

- **Ombra e braccia (25/12/2026)**: `ombraViva` e `appoggio` calcolano dove testa e pancia toccano terra quando BeBotl si inclina o si corica. Le braccia libere le muove `manoLibera` (solo quando fa o dice qualcosa: passo, salti, parole, scene; da fermo quasi immobili, con un movimento leggero di 3-4 secondi ogni 8-14, scelta di BEDO); se una scena usa `mani`, comanda la scena.

- **Numero di versione**: a ogni pubblicazione cambiarlo in `sw.js`, nella riga "Versione N del ..." (libretto "Chi è BeBotl?") di `index.html` e `sorgente-index.html`, e in cima a questo file. Prima di pubblicare: `sh sorgente/prova-versione.sh`. Dalla 104 alla 107 il numero scritto era rimasto 103.

- **Segno all'orizzonte (25/12/2026)**: nella mossa `voltati` ("Guarda lontano") `segnoOrizzonte` fa trasparire per due secondi uno degli otto segni del libro (`SEGNO`), dalla parte dove BeBotl guarda.

- **Favole (26/12/2026)**: cartella `favole/`, trenta libri da sfogliare che si aprono dentro l'app (`apriFavole`) con "Raccontami una favola". Il bambino sceglie "Leggo io" o "Leggi tu"; con la voce le pagine si girano da sole. `testi.js` = testi, `figure.js` e `scene.js` = disegni, `index.html` = scaffale e libro, `voci/N-P.mp3` = voce (N favola, P 0 titolo, 1-4 pagine, 5 morale). Le voci (12 MB) si scaricano solo quando si ascoltano, poi restano sul telefono (memoria `favole-voci1` in `sw.js`): se se ne rifa' una, cambiare anche quel nome. La voce e' Supertonic 3 (sid 4, lenta), scelta da BEDO, con gli accenti controllati parola per parola ("formìca", non "fòrmica"). BeBotl propone una favola ogni 35-60 minuti d'uso, mai mentre dorme. Prova: `node sorgente/prova-favole.js`.


- **Favole da sbloccare (26/12/2026)**: tre favole aperte da subito (`FAV_PRIME`: 31, 32 e 33), le altre col lucchetto. Un gioco vinto o un "esame" superato (calcoli, forme, inglese: 3 giuste su 5; differenziata: 4 su 6) chiama `vinciFavola()`: il bambino sceglie un libro dallo scaffale, che resta aperto. I libri aperti sono in `P.favLibri` (numeri), quelli da scegliere in `P.favPremi`: ogni nome ha i suoi. Se si aggiungono favole, metterle IN CODA a `TESTI` (i numeri sono salvati sui telefoni) e alzare `FAV_TOT`. Fiabe a capitoli: una voce di `TESTI` per capitolo, con `cap:{s:"Pollicina",n:1,di:5}`; si aprono in ordine. Prova: `node sorgente/prova-lucchetti.js`.
- **Fiabe con la voce vera (26/12/2026)**: libri 31-37 (La principessina sul pisello, I vestiti nuovi dell'imperatore, Pollicina in cinque capitoli), letti da Maria Grazia Tundo (LibriVox, pubblico dominio; traduzione di Maria Pezze' Pascolato, morta nel 1933). Sono le registrazioni originali, tagliate alle pause: la voce non si copia. Numero di pagine libero ma pari; con `lungo:1` in `testi.js` il disegno e' piu' basso (si vede da y=121) e il testo piu' lungo; `a` e `b` sono le due scritte in copertina, `g` la grandezza del titolo. Le favole 1-30, con la voce sintetica che a BEDO non piace, sono tolte dallo scaffale (`FAV_VIA`) ma testi, disegni e voci restano nel repo, perche' i numeri sono salvati sui telefoni: per rimetterne una basta levarla da `FAV_VIA`. Se dopo aver aperto tutto avanzano dei premi, restano in `P.favPremi` per i libri nuovi.
- **Niente zoom (26/12/2026)**: BEDO vuole che non si possa mai ingrandire niente. Lo fa `senza-zoom.js` (nella cartella principale; copiarlo anche in `web/`, `pwa/` e `store/`): ogni pagina o libro nuovo deve averlo nell'`<head>` (`<script src="../senza-zoom.js"></script>`) insieme a `maximum-scale=1, user-scalable=no` nel viewport, che da solo sull'iPhone non basta. I campi da scrivere devono avere lettere di almeno 16px, altrimenti l'iPhone ingrandisce da solo. Prova: `node sorgente/prova-zoom.js`.

- **"La spirale del vento", sfoglio col dito (26/12/2026)**: la pagina segue il dito a ogni velocita', come nelle favole (prima, trascinandola piano in avanti, il libro tornava indietro). Prova: `node sorgente/prova-spirale.js`.
