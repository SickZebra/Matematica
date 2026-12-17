# 🎬 Animazioni

Nei punti in cui un'immagine ferma non basta, la teoria contiene delle **animazioni interattive**: le trovi nel testo con il riquadro 🎬, subito dopo il concetto che illustrano.

## Come si usano

- **▶︎ / ❚❚** avvia o mette in pausa, **↺** ricomincia da capo.
- I **cursori** e i **menu** cambiano funzione, matrice, parametri: l'animazione si aggiorna subito.
- I **punti con l'alone** si possono trascinare con il dito (o con la Apple Pencil). Altrove lo scorrimento della pagina funziona normalmente.
- Nel ritratto di fase puoi **toccare il piano** per tracciare l'orbita che passa da quel punto.
- Sotto ogni animazione le formule si aggiornano con i valori del momento.

Sono disegnate dal sito stesso (niente video da scaricare): funzionano **offline**, seguono il tema chiaro o scuro e si mettono in pausa da sole quando escono dallo schermo. Se in Impostazioni → Accessibilità hai attivato *Riduci movimento*, partono in pausa.

## Dove sono

| Materia | Animazione | Dove |
|---|---|---|
| Analisi II | Limiti lungo cammini diversi | [§5 Limiti in più variabili](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili) |
| Analisi II | Gradiente, curve di livello, derivate direzionali | [§8 Formula del gradiente](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale) |
| Analisi II | Moltiplicatori di Lagrange | [§16 Moltiplicatori di Lagrange](/analisi-2/basi-teoria.md#_16-moltiplicatori-di-lagrange) |
| Analisi II | Lavoro lungo una curva, campi conservativi | [§20 Forme esatte](/analisi-2/basi-teoria.md#_20-forme-differenziali-lavoro-e-forme-esatte) |
| Analisi II | Il vortice: chiuso ma non esatto | [§21 Forme chiuse](/analisi-2/basi-teoria.md#_21-forme-chiuse-rotore-e-omotopia) |
| Analisi II | Coordinate polari e fattore $\rho$ | [§23 Cambiamento di variabili](/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie) |
| Equazioni differenziali | Iterate di Picard | [§2 Esistenza e unicità](/equazioni-differenziali/basi-teoria.md#_2-esistenza-e-unicità-locale) |
| Equazioni differenziali | Ritratti di fase dei sistemi lineari | [§12 Ritratti di fase](/equazioni-differenziali/basi-teoria.md#_12-ritratti-di-fase-nel-piano) |
| Equazioni differenziali | Onde di d'Alembert | [§15 Trasporto, calore, onde](/equazioni-differenziali/basi-teoria.md#_15-trasporto-calore-onde) |
| Equazioni differenziali | Lotka–Volterra | [A8 Preda-predatore](/equazioni-differenziali/basi-teoria.md#a8-il-modello-preda-predatore-di-lotkavolterra) |
| Probabilità II | Legge dei grandi numeri (e Cauchy) | [§19 Legge debole e forte](/probabilita-2/basi-teoria.md#_19-legge-debole-e-legge-forte) |
| Probabilità II | Teorema del limite centrale | [§26 TLC](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale) |
| Geometria I | Autovettori: $v$ e $Av$ allineati | [§1 Autovalori e autovettori](/geometria-1/basi-teoria.md#_1-autovalori-e-autovettori) |
| Geometria I | Teorema spettrale: autospazi ortogonali | [§8 Teorema spettrale](/geometria-1/basi-teoria.md#_8-teorema-spettrale) |
| Geometria II | Rivestimento $\R \to S^1$ e grado | [§13 Gruppo fondamentale di $S^1$](/geometria-2/basi-teoria.md#_13-gruppo-fondamentale-della-circonferenza) |
| Algebra I | Laterali in $\Z_n$ e teorema di Lagrange | [§6 Laterali](/algebra-1/basi-teoria.md#_6-laterali-e-teorema-di-lagrange) |
| Analisi reale | Riemann contro Lebesgue | [§8 Riemann e Lebesgue](/analisi-reale/basi-teoria.md#_8-riemann-e-lebesgue) |
| Fisica I | Oscillatore smorzato | [§8.2 Oscillatore smorzato](/fisica-1/basi-teoria.md#_82-oscillatore-smorzato) |
| Fisica II | Linee di campo ed equipotenziali | [§2 Campo elettrico](/fisica-2/basi-teoria.md#_2-campo-elettrico-e-sovrapposizione) |
| Fisica matematica | Pendolo: centri e selle | [§11 Stabilità](/fisica-matematica/basi-teoria.md#_11-stabilità-e-piccole-oscillazioni) |
| Fisica matematica | Corda con estremi fissi | [§12 Equazione delle onde](/fisica-matematica/basi-teoria.md#_12-equazione-delle-onde) |
| Matlab | Metodo di Newton | [§11.2 Metodo di Newton](/matlab/basi-teoria.md#_112-metodo-di-newton) |
| Storia della matematica | Archimede e $\pi$ | [§4 Archimede](/storia-della-matematica/basi-teoria.md#_4-archimede-e-il-metodo-di-esaustione) |

## Un assaggio

<div class="anim" data-anim="autovettori" data-preset="sim"></div>

## Aggiungerne una nuova

In qualsiasi pagina basta una riga, con una riga vuota prima e dopo:

```html
<div class="anim" data-anim="gradiente" data-preset="sel"></div>
```

`data-anim` è il nome della scena e `data-preset` (facoltativo) la configurazione iniziale. Le scene sono in `assets/animazioni-scene.js`; per una scena nuova basta chiederla a Claude.
