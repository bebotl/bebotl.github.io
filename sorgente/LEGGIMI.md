# BeBotl – sorgente (25/12/2026, versione 102)

- `sorgente-index.html` = file principale (master). Le voci stanno nella cartella `voce/NOME.mp3` (nel sito sono i file `voce-NOME.mp3`).
- `build_pwa.py bebo-NN` crea il sito (index.html + sw.js): legge `/home/claude/web/index.html`, scrive in `/home/claude/pwa/`.
- `build_store.py N` crea la versione per gli store (senza le cose dell'ufficio) in `/home/claude/store/`.
- I `.js` sono le prove automatiche con Playwright (server locali: 8811 web, 8812 store, 8813 pwa).

Per ripartire in una sessione nuova: `web/index.html` = questo sorgente, `web/voce/` = le voce-*.mp3 rinominate, `pwa/` = i file del sito.

- **Prima di pubblicare** controllare su GitHub se un'altra chat ha pubblicato nel frattempo (`git fetch; git log origin/main`): se la versione online non e' quella da cui sei partito, unire i lavori (`git merge-file`) e usare il numero successivo. Il 21/12/2026 due chat avevano fatto due "versione 50" diverse: unite nella 51.
