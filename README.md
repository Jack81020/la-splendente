# La Splendente

Homepage con navigazione a ruota sincronizzata allo scorrimento. Aprire `index.html` nel browser: non richiede installazioni, compilazione o connessione a servizi esterni.

## Pubblicazione su GitHub Pages

Repository: https://github.com/Jack81020/la-splendente

Indirizzo del sito: https://Jack81020.github.io/la-splendente/

Il contenuto di questa cartella e nella radice della repository. GitHub Pages pubblica il ramo `main` dalla cartella `/ (root)`. Il file `.nojekyll` permette di servire direttamente HTML, CSS, JavaScript e immagini. Ogni aggiornamento pubblicato su `main` aggiorna anche il sito.

- `index.html`: struttura e testi della homepage.
- `storia.html` e `storia.css`: pagina La nostra storia, con racconto aziendale e scorrimento libero.
- `styles.css`: impaginazione per computer, tablet e telefono.
- `menu.js`: menu mobile condiviso, con apertura, chiusura, gestione di Esc e dei collegamenti.
- `script.js`: sincronizzazione fra scorrimento, categoria attiva e rotazione dei rombi.
- `gallery.js`: anteprime e raccolte fotografiche separate per servizio, ingrandimento e zoom.
- `gallery-data.js`: elenco delle fotografie con categoria, descrizione, percorsi e dimensioni.
- `assets/`: logo, rombi e fotografie ricavati dai materiali originali in OLD.

La navbar ha il logo a sinistra e La nostra storia, Servizi e Contatti a destra. Su mobile un pulsante Menu apre le voci sotto la navbar senza spostare i contenuti; si richiude dopo una scelta, con Esc o toccando fuori. Senza JavaScript i collegamenti restano visibili. La ruota resta al margine sinistro della home; il rombo attivo e ingrandito si porta in alto, mentre gli altri conservano un colore attenuato. Clic, scorrimento e navigazione da tastiera mantengono la categoria sincronizzata. Viene rispettata la preferenza di movimento ridotto.

Ogni sezione contiene il testo e la propria galleria. Entrambi scorrono nel normale flusso della pagina; soltanto la ruota e la navbar restano fisse durante la navigazione. Su schermi ampi le foto affiancano il testo; su schermi piu piccoli lo seguono nella stessa sezione. Su telefono (fino a 47.5rem) la ruota e nascosta, anche dalla navigazione da tastiera: i contenuti iniziano direttamente sotto la navbar, senza spazio riservato alla ruota.

Testi e gallerie sono centrati verticalmente quando lo spazio disponibile lo consente. Lo scorrimento resta libero e si assesta soltanto in prossimita dell'inizio di un servizio, senza imporre il passaggio alla sezione successiva per ogni piccolo movimento. I rombi continuano a portare direttamente al servizio scelto; le sezioni piu alte dello schermo restano interamente scorribili. Anche Contatti e il fondo pagina sono raggiungibili con lo scorrimento.

Le anteprime mostrano fino a 4, 9 o 12 foto secondo lo spazio disponibile, senza duplicare le immagini quando ne sono presenti meno. Sfoglia tutte apre esclusivamente la raccolta del relativo servizio; anche Precedente/Successiva, frecce e zoom restano in quella categoria. Esc chiude la finestra e il focus torna al comando di apertura.

Le 16 foto disponibili in OLD sono suddivise in 2 per Pulizie, 13 per Pavimenti e 1 per Fotovoltaico. La galleria Verde e predisposta con un messaggio in attesa delle fotografie; non mostra foto di altri servizi.

Per aggiungere lavori, inserire una versione grande e una miniatura in `assets/gallery/`, poi aggiungere una voce a `gallery-data.js` con id univoco e categoria `pulizie`, `pavimenti`, `fotovoltaico` oppure `verde`. Le rispettive gallerie, le quantita e le anteprime si aggiornano automaticamente.

Il pulsante fisso Prenota ora un appuntamento avvia una chiamata al numero 0434 648703 della vecchia bozza; non e un calendario di prenotazione. Privacy resta una voce testuale. Il sito contiene la home e la pagina La nostra storia.

La storia e rielaborata dal testo fornito dal cliente: https://share.gemini.google/0xkMymveDPeu (consultato il 10 dicembre 2026). I passaggi riportati sono la fondazione di Franco nel 1989, l'ingresso di Giovanni nel 1994, il passaggio di guida nel 2003 e gli 11 dipendenti indicati nel documento. La foto illustra un lavoro attuale e non e presentata come immagine storica.

Per una anteprima locale, dalla cartella NEW si puo avviare:

```text
python -m http.server 8080 --bind 127.0.0.1
```

Poi aprire http://127.0.0.1:8080 nel browser.
