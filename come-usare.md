# 📱 Come usare il workspace

## Installarlo come app su iPhone / iPad

1. Apri il sito in **Safari**.
2. Tocca **Condividi** (il quadrato con la freccia) → **Aggiungi alla schermata Home**.
3. Si apre a schermo intero come un'app. Dopo la prima visita funziona anche **senza connessione**.

Il tema chiaro o scuro segue automaticamente le impostazioni del telefono.

## Chiedere modifiche a Claude dal telefono

Il sito è un repository GitHub, quindi Claude può modificarlo anche quando non hai il PC:

1. Apri l'app **Claude** → sezione **Code**.
2. Avvia una sessione sul repository `SickZebra/Matematica`.
3. Scrivi cosa ti serve. Alcuni esempi:
   - *"Spiegami il teorema di Lagrange a mattoncini e aggiungilo a basi-teoria di Algebra I"*
   - *"Ecco la foto dell'appello di giugno di Analisi II: svolgilo e aggiungilo a esami-svolti"*
   - *"Creami 5 esercizi simili sulle serie di potenze"*
   - *"Segna come fatti i primi 3 argomenti di Geometria I"*
   - *"L'appello di Fisica I è il 3 febbraio"*
4. Claude salva le modifiche su GitHub e dopo circa un minuto il sito si aggiorna da solo.

Le regole di stile (formule LaTeX, riquadri, soluzioni a scomparsa) sono scritte nel file `CLAUDE.md`, quindi ogni sessione le segue in automatico.

## Rimandi cliccabili: seguire le catene

Ogni volta che nel testo compare il nome di una definizione o di un teorema (per esempio *autovalori*, *teorema di Lagrange*, *lemma di Fatou*), la parola è **sottolineata a puntini**: viola per le definizioni, blu per i teoremi.

- **Tocca la parola:** si apre una scheda in basso con l'enunciato, senza lasciare la pagina.
- Dentro la scheda i rimandi sono a loro volta tappabili: segui la catena e torna indietro con **←**. La **✕** (o un tocco fuori) chiude tutto.
- **Prerequisiti:** i mattoncini che servono prima, già tappabili.
- **Usato in:** dove quella definizione o quel teorema viene richiamato (teoria di tutte le materie, formulario, esercizi). È il collegamento all'indietro.
- **📖 Apri nel testo** porta al riquadro dentro la teoria, evidenziato.
- I link a una sezione della teoria (quelli con ⧉) aprono un'anteprima: prerequisiti ed elenco di definizioni e teoremi della sezione.
- In fondo a ogni riquadro della teoria c'è il pulsante **🔗 Usato in N punti**.

Viene collegata solo la **prima** occorrenza di ogni termine in ciascuna sezione, così il testo resta leggibile. Funziona anche offline: le pagine di teoria vengono salvate alla prima apertura del sito.

## Animazioni interattive

Nei concetti che si capiscono meglio in movimento (gradiente, Lagrange, ritratti di fase, TLC, autovettori, …) sotto il titolo della sezione c'è il pulsante **🎬 Animazione**: si apre a schermo intero con la spiegazione di cosa succede e cosa provare. **▶︎** la avvia, i cursori cambiano i parametri e i punti con l'alone si trascinano con il dito. Funzionano anche offline. L'elenco completo è nella pagina [🎬 Animazioni](animazioni.md).

## Riquadri disponibili

> [!DEF]
> Per le definizioni: `> [!DEF]`

> [!THM]
> Per i teoremi: `> [!THM]`

> [!PREREQ]
> Per i mattoncini da sapere prima: `> [!PREREQ]`

> [!TIP]
> Per strategie e intuizioni: `> [!TIP]`

> [!WARNING]
> Per errori comuni e trappole d'esame: `> [!WARNING]`

> [!NOTE]
> Per note generiche: `> [!NOTE]`

## Le spunte del programma

- Le caselle che spunti dal sito restano salvate **sul dispositivo** che stai usando.
- Per renderle valide ovunque (iPhone, iPad, PC), chiedi a Claude di segnarle nel file: `- [x]`. Le voci segnate nel file restano spuntate su tutti i dispositivi e non si possono togliere dal sito.
- Le spunte sono legate al testo dell'argomento: se aggiungi o riordini voci nel programma, restano al loro posto. Se invece riscrivi il testo di una voce, la sua spunta locale va rimessa.
