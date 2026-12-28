# Ripasso Sommelier

Flashcard offline per ripassare DOCG, DOC e IGT italiane e le denominazioni europee. È una web app installabile (PWA) senza dipendenze: tutto sta in `docs/`.

- **Oggi**: carte in scadenza più una quota di carte nuove. L'intervallo cresce quando ricordi e riparte quando dimentichi.
- **Schede**: consultazione, filtri (argomento, regione o Paese, tipo di domanda, stato), selezione con spunta e ripasso delle sole carte scelte; appunti personali.
- **Progressi**: carte consolidate, carico dei prossimi giorni, carte dimenticate spesso.
- **Impostazioni**: carte nuove al giorno, backup dei progressi.

I progressi restano sul telefono (`localStorage`), senza account né server.

## Pubblicare e installare

Serve un indirizzo https solo per la prima apertura. Con GitHub Pages: Settings → Pages → Deploy from a branch → `main`, cartella `/docs`. Per un repository privato Pages richiede un piano a pagamento; in alternativa qualunque hosting statico può servire la cartella `docs/`.

Poi, sul telefono:

- iPhone: apri l'indirizzo in Safari, Condividi → Aggiungi alla schermata Home.
- Android: apri in Chrome, menu → Installa app.

Studia sempre dall'icona installata: su iPhone Safari e l'app installata tengono dati separati.

## Modificare i contenuti

Vitigni e affinamenti delle 79 DOCG, 332 DOC e 111 IGT vengono dai [disciplinari MASAF](https://www.masaf.gov.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/4625), consultati a dicembre 2026. DOC e IGT sono riassunte e, al primo avvio, spente nel ripasso quotidiano: si accendono in Oggi. Le schede mostrano anche, fuori dal ripasso, una scelta redazionale di produttori (controllata a dicembre 2026 su guide, rivenditori e siti di cantine, con alcuni nomi DOC non confermati; per IGT e schede europee i nomi dubbi sono stati tolti) e i Tre Bicchieri 2027 del Gambero Rosso, presi dall'elenco pubblicato da [vinodabere.it](https://vinodabere.it/elenco-completo-dei-tre-bicchieri-2027-di-tutta-italia-del-gambero-rosso/). Vitigni, tipi e affinamenti delle schede europee sono confrontati (dicembre 2026) con disciplinari e documenti unici del [registro UE eAmbrosia](https://ec.europa.eu/geographical-indications-register/); la scheda svizzera Lavaux no. I testi di Approfondisci delle IGT riassumono i disciplinari, con qualche aggiunta di cultura generale. Zone, classificazioni storiche, suoli e gli altri testi di Approfondisci non hanno avuto un controllo equivalente.

I dati sono in `docs/data/`. Dopo ogni modifica aumenta `VERSIONE` in `docs/sw.js`, altrimenti i telefoni tengono la copia vecchia. Descrivi la versione in [CHANGELOG.md](CHANGELOG.md), con il commit corrispondente. Non cambiare gli id né l'ordine delle domande di approfondimento: collegano le carte ai progressi salvati.

## Sviluppo

`npm start` avvia l'app su http://localhost:8080, `npm test` esegue i test (Node 22).
