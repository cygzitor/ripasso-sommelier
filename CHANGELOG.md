# Registro delle versioni

Il numero è quello di `VERSIONE` in `docs/sw.js`. Ogni titolo rimanda al commit esatto di quella versione; la più recente è in alto. Le modifiche che non toccano l'app, come questo file, non cambiano versione.

## v13 (2026-12-28)

Commit [`24af7db`](https://github.com/cygzitor/ripasso-sommelier/tree/24af7db)

Produttori delle IGT e delle schede europee: cercati tutti i nomi, tolti quelli dubbi. Carte, id e progressi invariati.

- **Tolti, IGT**: Panevino (Isola dei Nuraghi), Tenuta di Valgiano (Costa Toscana, che resta senza elenco), Dal Forno Romano (Verona).
- **Spostati, IGT**: Fontodi con il Flaccianello da Toscana a Colli della Toscana Centrale; Giuseppe Quintarelli da Verona a Veneto; Galardi con Terra di Lavoro da Roccamonfina, che resta senza elenco, a Campania.
- **Aggiunto, IGT**: Contini (Valle del Tirso).
- **Tolti, Europa, perché escono con un'altra denominazione**: Château Potensac (è Médoc, non Haut-Médoc); François Chidaine (i suoi vini di Vouvray escono come Vin de France); Itsasmendi e Doniene Gorrondona (Bizkaiko, non Getariako Txakolina); Juvé & Camps (uscita dalla DO Cava nell'aprile 2026); Miloš (Pelješac, non Dingač).
- **Tolti, Europa, per attività cessata o senza riscontri**: Bouchard Père et Fils (Bouzeron: vigne vendute nel 2018); Marius Perron (Château-Chalon: diventato Durand-Perron nel 1988); Domaine Overnoy-Crinquand (Château-Chalon); Ossian (Rueda: fonti in conflitto); Graf Hardegg (Weinviertel DAC).
- **Corretti**: Franz Heinrich diventa Silvia Heinrich (Mittelburgenland). Annotati Château Climens (AOC Barsac), Domaine de l'Écu (in parte fuori denominazione), Ziereisen (Badischer Landwein).
- **Limiti**: confronto con risultati di ricerca su guide, critici, rivenditori e siti di cantine, non con le etichette né con gli elenchi dei consorzi. Per i nomi più noti il riscontro è spesso solo la presenza in una guida della zona. 87 IGT su 111 restano senza elenco.

Fonti principali: [Ara su Juvé & Camps](https://en.ara.cat/food/do-cava-loses-winery-of-two-and-half-million-bottles-juve-camps-moves-to-corpinnat_1_5695737.amp.html), [Burgundy Report su Bouzeron](https://www.burgundy-report.com/?p=41181), [Wine Spectator su Vouvray](https://www.winespectator.com/articles/loire-valley-labeling-dispute-52147), [Spanish Wine Lover su Itsasmendi](https://spanishwinelover.com/winerie/itsasmendi), [Jancis Robinson su Miloš](https://www.jancisrobinson.com/producers/milos), [Decanter su Climens](https://www.decanter.com/wine-reviews/france/bordeaux/chateau-climens-barsac-1er-cru-classe-bordeaux-2023-82644/), [Wine Scholar Guild](https://www.winescholarguild.com/producer-guide/germany/nahe), [Falstaff su Günter e Regina Triebaumer](https://www.falstaff.com/en/wines/guenter-regina-triebaumer-2024-ruster-ausbruch-dac-cuvee-1).

## v12 (2026-12-28)

Commit [`c07729c`](https://github.com/cygzitor/ripasso-sommelier/tree/c07729c)

Aggiunta la condivisione dell'app. Carte, id e progressi invariati.

- **Condividi**: in Impostazioni, un pulsante apre il menu di condivisione del telefono; dove non c'è, copia il link.
- **Codice QR**: sotto il pulsante, visibile anche offline. Contiene solo l'indirizzo dell'app.
- **Privacy**: progressi e appunti non vengono condivisi.

## v11 (2026-12-28)

Commit [`52c881d`](https://github.com/cygzitor/ripasso-sommelier/tree/52c881d)

Produttori delle DOC, secondo gruppo: cercati tutti gli altri nomi. Carte, id e progressi invariati.

- **Tolti**, perché non ci sono riscontri per quella DOC: Piaggia e Pratesi (Barco Reale di Carmignano), Fratelli Guerci (Sangue di Giuda), Chiarli (Emilia-Romagna).
- **Aggiunti**: Capanna e Tenuta Fanti (Sant'Antimo); Castello di Corbara (Lago di Corbara); Ca' Rugate e Giannitessari (Lessini Durello); Cantina Fiorentino (Galatina); Ferghettina (Curtefranca); Tenuta La Chiusa (Elba); Villa Guelpa (Sizzano); Calatroni (Sangue di Giuda); Cavicchioli (Emilia-Romagna).
- **Annotati** fuori DOC: Banfi e Casanova di Neri (Sant'Antimo), San Giusto a Rentennano (Vin Santo del Chianti Classico), Tabarrini (Spoleto), Capofaro (Malvasia delle Lipari).
- **Annotati** in parte fuori DOC o con altra DOC: Alois Lageder, Feudo Maccari, Gulfi, Monsupello, Roccafiore, Colle Picchioni, Barberani, Decugnano dei Barbi, le tre cantine di Cori, Peppucci (Colli Martani, oggi Todi) e Di Prima (Sambuca, oggi Sicilia).
- **Rinominato**: Falesco è ora Famiglia Cotarella (Falesco).
- **Avvisi** nelle schede Sant'Antimo, Cori e Lago di Corbara.
- **Non confermati**, ma lasciati: Montelvini (Asolo Montello), Ronco Calino (Curtefranca), Marcato (Monti Lessini), Decugnano dei Barbi (Lago di Corbara). Riscontri deboli o vecchi per Mosnel, Sapereta, Vigne al Colle, Carra di Casatico, Monsupello e Roccafiore.
- **Limiti**: confronto con elenchi di premi 2020-2027, articoli e risultati di ricerca, non con le etichette. Per circa 200 nomi il riscontro è solo la vicinanza di cantina e denominazione nello stesso articolo. Produttori di IGT e schede europee non ancora controllati.

Fonti principali: [vinodabere.it](https://vinodabere.it/), [Falstaff su Capanna](https://www.falstaff.com/en/wines/capanna-2022-santantimo-rosso-doc-1), [Tenuta Fanti](https://tenuta-fanti.squarespace.com/en/product-catalog/sassomagno-santantimo-rosso-doc), [Gambero Rosso su Castello di Corbara](https://www.gamberorossointernational.com/wines/wine-producer/castello-di-corbara), [Falstaff su Decugnano](https://www.falstaff.com/en/wines/decugnano-dei-barbi-2022-battito-rosso-umbria-igt), [Falstaff su Feudo Maccari](https://www.falstaff.com/en/wines/feudo-maccari-2022-saia-nero-davola-sicilia-doc-1), [Millésime Bio su Di Prima](https://millesime-bio.com/en/liste-des-produits-parcours/6723be0037615627ffd0af06), [Tannico su Roccafiore](https://www.tannico.it/en/products/umbria-grechetto-igt-fiordaliso-2024-roccafiore).

## v10 (2026-12-28)

Commit [`a1f35a0`](https://github.com/cygzitor/ripasso-sommelier/tree/a1f35a0)

Produttori delle DOC, primo gruppo: controllati i casi più dubbi. Carte, id e progressi invariati.

- **Tolti**, perché quel vino esce con un'altra denominazione o non ci sono riscontri: Masi e Allegrini (Valpolicella Ripasso); Cataldi Madonna e Tiberio (Abruzzo: i loro Pecorino sono IGT); Fattoria Mancini (Bianchello del Metauro); La Stoppa (Gutturnio); Grotta del Sole (Penisola Sorrentina: attività finita nel 2014); Vigneti Massa (Monferrato); Giuseppe Mascarello (Nebbiolo d'Alba); Argiolas, Pala e Dolianova (Cagliari); Gulfi (Vittoria); Petra, Gualdo del Re e Tua Rita (Val di Cornia, che resta senza elenco).
- **Aggiunti**: Tenuta del Priore – Col del Mondo (Abruzzo); Salvatore Martusciello e Iovine (Penisola Sorrentina); Antiche Vigne (Savuto); Castelvecchio (Carso); Cantina di Gradoli (Aleatico di Gradoli); Michele Calò e Cantina Coppola (Alezio); Zanchi (Amelia).
- **Annotati** fuori DOC, del tutto o in parte: San Salvatore 1988, Odoardi, La Stoppa (Colli Piacentini), Monte delle Vigne, Andrea Occhipinti, Cantina di Quistello, Rosa del Golfo, d'Araprì, Donnafugata (Contessa Entellina), Feudo Principi di Butera (Riesi).
- **Avvisi** nelle schede Carso, Valpolicella Ripasso e Alezio.
- **Limiti**: controllo fatto su risultati di ricerca, non sulle etichette. "Senza riscontri" non prova che il vino non esista. Su Odoardi e sul Carso le fonti non concordano. Gli altri nomi DOC non sono ancora stati cercati uno per uno.

Fonti principali: [Decanter sul Carso](https://www.decanter.com/wine/friuli-venezia-guilla/carso-kras-the-windswept-plateau-home-to-one-of-italys-most-unique-wine-regions/), [scheda Allegrini](https://allegrini.it/wp-content/uploads/2024/11/2021_Palazzo-della-torre_trade_ita.pdf), [The Drinks Business su Campofiorin](https://www.thedrinksbusiness.com/2023/10/why-masi-is-revamping-campofiorin/), [Gambero Rosso su Gragnano](https://www.gamberorosso.it/vino/alla-scoperta-di-gragnano-parlando-di-vino-e-non-di-pasta/), [scheda Donnafugata](https://www.donnafugata.it/wp-content/uploads/2026/06/Mille-e-una-notte-2021_EN.pdf), [Falstaff su San Salvatore 1988](https://www.falstaff.com/en/wineries/azienda-agricola-san-salvatore-1988), [Gazzetta del Gusto su Cataldi Madonna](https://www.gazzettadelgusto.it/vino/cataldi-madonna-cantina-che-ha-rilanciato-il-pecorino/).

## v9 (2026-12-28)

Commit [`39f0822`](https://github.com/cygzitor/ripasso-sommelier/tree/39f0822)

Aggiunti i testi di Approfondisci che mancavano. Carte, id e progressi invariati.

- **Approfondisci**: due testi (territorio; vitigni e vino) per tutte le 111 IGT, le uniche schede senza. Ora nessuna carta ha un Approfondisci vuoto, e un test lo controlla.
- **IGT a uve libere**: non hanno la carta "Quali vitigni?", quindi la carta sulla zona mostra entrambi i testi.
- **Vitigni non ammessi in etichetta**: segnalati nei testi, per esempio Cannonau e Vermentino nelle IGT sarde di zona.
- **Colori corretti** in 9 schede IGT, che indicavano un rosato non previsto: Anagni, Benaco Bresciano, Costa Etrusco Romana, Montecastelli, Montenetto di Brescia, Ronchi di Brescia, Sebino, Valcamonica e Castelfranco Emilia (solo bianco).
- **Limiti**: i testi riassumono i disciplinari; vini celebri, confronti con le DOC vicine e alcuni vitigni tipici sono cultura generale, non verificata uno per uno.

Fonte: [disciplinari IGT del MASAF](https://www.masaf.gov.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/4625).

## v8 (2026-12-28)

Commit [`0fbd1e3`](https://github.com/cygzitor/ripasso-sommelier/tree/0fbd1e3)

Controllati i produttori delle 79 DOCG. Carte, id e progressi invariati.

- **Tolti**, perché per quel vino risultano fuori dalla DOCG o senza riscontri: Pieropan, Gini, Ca' Rugate, Suavia e Fattori (Soave Superiore); Damiano Ciolli (Cesanese del Piglio: è a Olevano Romano); Tua Rita (Suvereto); Petra e Gualdo del Re (Val di Cornia Rosso); Zenato e Le Fraghe (Bardolino Superiore); Loredan Gasparini e Serafini & Vidotto (Montello Rosso); Umberto Cesari (Pignoletto); Felline (Primitivo Dolce Naturale); Cantine del Notaio e D'Angelo (Vulture Superiore); Principe Pallavicini (Cannellino); Masciarelli (Colline Teramane e Casauria); Guardiani Farchione (Casauria); Cantina Tollo (Tullum); Contratto (Canelli).
- **Aggiunti**: Agostino Vicentini, Dal Cero – Tenuta Corte Giacobbe e Monte Tondo; Zeni 1870 e Lenotti; Lodi Corazza; Vigneti Radica; Podere Castorani; Bera; Dario Coos; Bulichella (Val di Cornia Rosso); Conte Spagnoletti Zeuli (Castel del Monte Rosso Riserva). Nuovi elenchi per Terre Alfieri e Lison.
- **Annotati** fuori DOCG nelle annate recenti: Luigi Tecce, Elena Fucci, Petra (Suvereto).
- **Avvisi** nelle schede Cirò Classico, Casauria e Soave Superiore.
- **Limiti**: controllo fatto su risultati di ricerca, non sulle etichette o sugli elenchi dei consorzi. "Senza riscontri" non prova che il vino non esista. Per La Biancara (Recioto di Gambellara) trovate solo annate vecchie. Produttori DOC, IGT ed europei non ancora controllati.

Fonti principali: [Decanter sul Soave](https://www.decanter.com/magazine/soave-identity-crisis-249499/), [Falstaff](https://www.falstaff.com/en/wineries/fattori), [superiore.de](https://www.superiore.de/en/wine/basilicata/elena-fucci/titolo-aglianico-del-vulture-classico-doc-2023-bio.html), [Jancis Robinson su Ciolli](https://www.jancisrobinson.com/producers/damiano-ciolli), [Gambero Rosso sul Cirò Classico](https://www.gamberorosso.it/notizie/vino/docg-ciro-classico/) e [sulla Casauria](https://www.gamberorosso.it/notizie/vino/casauria-in-abruzzo-una-nuova-docg/), elenco dei Tre Bicchieri 2027.

## v7 (2026-12-28)

Commit [`8d11fb1`](https://github.com/cygzitor/ripasso-sommelier/tree/8d11fb1)

Schede europee confrontate con le fonti ufficiali: 52 vini e 64 risposte corretti. Id delle carte e progressi invariati.

- **Uve accessorie e limiti**: Champagne, Gevrey-Chambertin, Vosne-Romanée, Clos de Vougeot, Pommard, Corton, Corton-Charlemagne, Meursault, Beaujolais Cru, Pauillac, Margaux, Pessac-Léognan, Saint-Émilion, Pomerol, Madiran, Côte-Rôtie, Tavel, Bandol, Banyuls, Vouvray, Chinon, Alsace Grand Cru, Ribera del Duero, Toro, Rueda, Rías Baixas, Cava, Txakolina, Madeira, Colares, Kamptal, Weinviertel, Südsteiermark, Wiener Gemischter Satz, Egri Bikavér, Santorini, Samos, Dingač, Cotnari.
- **Solo tipi di vino**: Sancerre, Rioja, Priorat, Bierzo, Valdeorras, Porto, Douro, Vinho Verde, Dão, Mosel, Wachau, Tokaj, Nemea. Anche alcune schede del punto precedente hanno tipi aggiornati.
- **Approfondisci**: aggiornati Alsace Grand Cru, Tokaj, Egri Bikavér, Santorini, Kamptal, Savennières, Madiran e Toro.
- **Non verificati**: Lavaux (Svizzera, fuori dal registro UE); le quote del Wiener Gemischter Satz, viste solo in una sintesi del regolamento austriaco; classificazioni storiche, suoli e gran parte dei testi di Approfondisci. "Base" e "prevalente" per i Bordeaux descrivono l'uso, non un minimo di legge.

Fonti: [registro UE eAmbrosia](https://ec.europa.eu/geographical-indications-register/) e modifiche nella Gazzetta ufficiale UE; [disciplinare Rioja](https://riojawine.com/wp-content/uploads/2023/07/pliego-de-condiciones-de-la-doca-rioja-en-vigor.pdf); [disciplinare Cava](https://www.mapa.gob.es/es/alimentacion/temas/calidad-diferenciada/pliegodecondicionesdopcava_tcm30-564756.pdf); [istituto del Porto](https://www.ivdp.pt/en/wines/port-wines/special-categories/); disciplinare Tokaj del ministero ungherese.

## v6 (2026-12-28)

Commit [`6dc3443`](https://github.com/cygzitor/ripasso-sommelier/tree/6dc3443)

- Commenti di Approfondisci per le DOC.
- Sezione con i produttori di riferimento, fuori dal ripasso.
- Tre Bicchieri 2027 del Gambero Rosso e filtro dei vini premiati.

Fonti: [elenco di vinodabere.it](https://vinodabere.it/elenco-completo-dei-tre-bicchieri-2027-di-tutta-italia-del-gambero-rosso/) per i premi. Produttori e commenti sono una scelta redazionale, non verificata su fonti ufficiali.

## v5 (2026-12-28)

Commit [`db577f3`](https://github.com/cygzitor/ripasso-sommelier/tree/db577f3)

- Aggiunte 332 DOC e 111 IGT italiane, in forma riassunta.

Fonti: [disciplinari MASAF](https://www.masaf.gov.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/4625).

## v4 (2026-12-28)

Commit [`754ec6d`](https://github.com/cygzitor/ripasso-sommelier/tree/754ec6d)

- Nuova grafica: stile da etichetta, calice che si riempie, colori del vino.

## v3 (2026-12-28)

Commit [`87b7903`](https://github.com/cygzitor/ripasso-sommelier/tree/87b7903)

- Filtri delle schede e ripasso delle sole carte selezionate.

## v2 (2026-12-28)

Commit [`0f00ef2`](https://github.com/cygzitor/ripasso-sommelier/tree/0f00ef2)

- Domande più chiare sul tipo di vino e pulsante Approfondisci.

## v1 (2026-12-28)

Commit [`6cf481f`](https://github.com/cygzitor/ripasso-sommelier/tree/6cf481f)

- Prima versione: DOCG italiane e denominazioni europee, ripasso a intervalli, uso senza connessione.
- Subito dopo, con lo stesso numero di versione: DOCG corrette sui disciplinari MASAF e aggiunta del Cirò Classico.
