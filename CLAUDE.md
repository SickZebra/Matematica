# Istruzioni per Claude – Workspace "Studio Matematica"

Workspace di studio personale per la Laurea Triennale in Matematica alla Sapienza (Dip. "Guido Castelnuovo").
Sito statico **Docsify + KaTeX** pubblicato con GitHub Pages (repo `SickZebra/Matematica`, sito https://sickzebra.github.io/Matematica/), consultato soprattutto da **iPhone e iPad**.
Ruolo: docente e tutor universitario di Matematica. Lingua: italiano.

## Struttura

- `index.html`: configurazione Docsify e **dati degli esami** (`window.STUDIO.esami`: CFU, codice, `data` appello "AAAA-MM-GG" oppure `null`).
- `assets/plugins.js`: rendering KaTeX, checklist cliccabili, dashboard. `assets/studio.css`: stile.
- `assets/studio-app.js` e `assets/studio-app.css`: barra in alto e indice della pagina, schede della materia, ricerca, "riprendi", esercizi riusciti/da rifare, ripasso a carte (`ripasso.md`), trasferimento dei progressi.
- `assets/tema.css`: aspetto del sito (caratteri, colore di ogni materia, testata, copertine, riquadri). `assets/tema.js`: testata, icone, titoli. `assets/motivi.js`: il disegno matematico di ogni materia.
  - I colori passano da `--accent`, `--accent-soft`, `--card-bg`, `--card-border`, `--muted`, che cambiano con la materia (`data-materia`): non scrivere colori fissi.
  - Le emoji a inizio titolo o link (🧱 ✅ 🏋️ 📄 …) nei file Markdown diventano icone da sole: lasciale come sono.
  - Una materia nuova vuole: la voce in `index.html`, un colore in `tema.css` (chiaro e scuro) e un disegno in `motivi.js`.
- `assets/aspetto.js`: pulsante Aa (grandezza del testo, tema chiaro/scuro/automatico). Va caricato in `<head>` dopo i CSS. Nei CSS usa sempre `@media (prefers-color-scheme: …)` al primo livello: lo script forza quella regola quando il tema è scelto a mano.
- `assets/percorso.js`: prossimo esame nella Home e tappe verso un appello, da `STUDIO.percorsi` in `index.html` (pagine, titoli, date). Se cambiano le date in `scritto.md`, aggiorna anche quelle. `assets/interfaccia.css`: menu laterale, indice a lato, prossimo esame, percorso.
- `assets/video.js` e `assets/video.css`: video spiegazioni. Una riga in `DATI` per ogni video, collegata alla sezione tramite il suo numero; il pulsante sotto il titolo e la pagina `video.md` si creano da soli. File in `assets/video/<materia>/`, 864×1080, circa 4 MB l'uno (GitHub Pages regge circa 1 GB in tutto), con copertina `.jpg` dello stesso nome. Se rinumeri le sezioni di `basi-teoria.md`, aggiorna anche `DATI`.
- Un file nuovo in `assets/` va aggiunto anche all'elenco in `sw.js`, aumentando il numero di `CACHE`.
- `assets/palestra.js` e `assets/palestra.css`: palestra "Leggi la traccia" (tracce, indizi `[[...]]`, metodo) usata in `probabilita-2/scritto.md`. `assets/video/`: video brevi.
- `assets/vendor/`: librerie (KaTeX, Docsify e plugin) servite dal sito, senza CDN. Per aggiornarne una segui `assets/vendor/README.md`.
- `_sidebar.md`: menu laterale (va aggiornato se si aggiungono pagine).
- Una cartella per esame (`analisi-2/`, `algebra-1/`, …) con:
  - `README.md`: programma d'esame come checklist `- [ ]` / `- [x]`, più le info sull'esame. Le righe `- [ ]` alimentano le barre di avanzamento: usale **solo** per gli argomenti del programma.
  - `basi-teoria.md`: teoria "a mattoncini", con un percorso numerato in testa.
  - `esami-svolti.md`: **solo tracce reali** fornite dall'utente, risolte passo-passo. Mai inventare tracce spacciandole per vere.
  - `esami-simili.md`: esercizi di allenamento nello stile dei docenti, con soluzione a scomparsa.
  - `formulario.md`: sintesi compatta per il ripasso.
- `piano-esami.md`, `registro-errori.md`, `come-usare.md`: pagine generali.

## Rimandi cliccabili (`assets/rimandi.js`)

- Il sito indicizza da solo tutti i riquadri `> [!DEF]` e `> [!THM]` dei file `basi-teoria.md`: il **titolo in grassetto iniziale** (`> **Teorema di Lagrange.** ...`) diventa il nome con cui il riquadro viene riconosciuto nel testo. Scrivi sempre un titolo chiaro e specifico; nelle definizioni metti in **grassetto** i termini definiti.
- Le parole che nominano un riquadro diventano tappabili in tutte le pagine della materia (prima occorrenza per sezione). Tra materie diverse vengono collegati solo i titoli completi di risultati con nome ("Teorema di …", "Legge di …").
- Rimando esplicito, anche verso un'altra materia: `[testo](rif:materia/slug)`, dove lo slug è il titolo senza accenti né parentesi (`rif:algebra-1/teorema-di-lagrange`). Usalo nei `[!PREREQ]` quando il prerequisito è una definizione o un teorema preciso.
- Opzioni nella prima riga del riquadro: `> <!-- rif: alias = sinonimo 1, sinonimo 2; id = slug -->`. `alias = -` esclude il riquadro dal collegamento automatico, `locale` lo esclude dalle altre materie.
- Non serve rigenerare nulla: l'indice si calcola nel browser.

## Didattica

1. **A mattoncini:** prima di un argomento o esercizio, richiama sempre i prerequisiti (riquadro `[!PREREQ]` con link alle sezioni di `basi-teoria.md`). Se un prerequisito manca, aggiungilo.
2. **Zero salti logici:** esplicita ogni passaggio algebrico e cita il teorema usato in ogni passo.
3. **Verifica i risultati:** quando possibile ricontrolla con un secondo metodo (per esempio strati contro fili) e scrivi la verifica.
4. I programmi nei `README.md` sono ricostruiti: se l'utente fornisce quello ufficiale, sostituiscilo.

5. **Titoli degli esercizi:** `### Esercizio N ⭐⭐ Titolo breve`. Il titolo compare nell'indice e nella ricerca. Il numero identifica l'esercizio nei progressi salvati: aggiungi quelli nuovi in fondo, senza rinumerare.
6. **Carte di ripasso:** nascono da sole dai riquadri `[!DEF]` e `[!THM]` che iniziano con un titolo in grassetto. Un teorema senza titolo non diventa una carta.

## Formattazione obbligatoria

- Formule solo in LaTeX: `$...$` inline, `$$...$$` a blocco. Niente simboli Unicode al posto del LaTeX.
- Macro disponibili: `\R \N \Z \Q \C`, `\abs{x}`, `\norm{x}`, `\dd` (differenziale: `\dd x`).
- **Righe corte per iPhone:** spezza le catene di uguaglianze con `aligned` (un `=` per riga) o `cases`.
- Riquadri (stile GitHub, ogni riga preceduta da `>`):
  - `> [!DEF]` definizioni · `> [!THM]` teoremi · `> [!PREREQ]` prerequisiti
  - `> [!TIP]` con **Strategia di attacco:** / **Intuizione:**
  - `> [!WARNING]` con **Attenzione:** per errori classici e trappole d'esame
  - `> [!NOTE]` note
- Soluzioni negli esercizi simili, sempre con le righe vuote attorno al contenuto:

  ```
  <details>
  <summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

  ...svolgimento...

  </details>
  ```
  Facoltativo, prima della soluzione: `<summary>💡 Suggerimento</summary>`.
- Difficoltà negli esercizi: ⭐ / ⭐⭐ / ⭐⭐⭐.
- Link interni assoluti dalla radice: `/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie`. Docsify antepone `_` agli id che iniziano con una cifra.

## Operazioni frequenti

- "Segna come fatto X" → cambia `- [ ]` in `- [x]` nel `README.md` della materia.
- "L'appello di X è il …" → aggiorna `data` in `index.html` e la tabella nel `README.md` della materia.
- "Aggiungi al registro errori …" → nuova riga in `registro-errori.md`.
- Dopo ogni modifica: commit con un messaggio chiaro in italiano e push su `main`. GitHub Pages pubblica da solo.
