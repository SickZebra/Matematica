# 🎯 Probabilità II – Preparare lo scritto

Scritto del **14 gennaio 2027**. L'obiettivo: leggere la traccia e sapere subito quale metodo usare.

## 🏋️ Leggi la traccia

Leggi, scegli il metodo, poi guarda quali parole lo dicevano. Sono 35 tracce, da scritti veri di Padova, Pisa, Roma Tre, Cambridge e MIT e dagli esercizi nelle slide del prof. De Santis. I testi sono riformulati, i dati sono quelli originali.

<div class="palestra" data-palestra="probabilita-2"></div>

## 🎬 Guarda: una traccia in un minuto e mezzo

La prima traccia della palestra, letta parola per parola.

<video class="video-studio" controls playsinline preload="metadata" poster="assets/video/prob2-traccia-1.jpg" src="assets/video/prob2-traccia-1.mp4"></video>

## 🗺️ Dalla parola al metodo

| Leggi | Pensa a | Scrivi |
|---|---|---|
| "infinite volte", limsup, "quasi certamente" con eventi $A_n$ | [Borel–Cantelli](/probabilita-2/basi-teoria.md#_7-indipendenza-e-borelcantelli-ii) | $P(A_n)\sim\dots$, poi la serie |
| "probabilità $0$ oppure $1$" | [Legge 0-1](/probabilita-2/basi-teoria.md#_10-blocchi-disgiunti-e-legge-0-1-di-kolmogorov) o Borel–Cantelli | l'evento è di coda |
| $f(x,y)=c\cdots$ su un dominio | [Densità congiunta](/probabilita-2/basi-teoria.md#_8-vettori-aleatori-ripartizione-congiunta-e-marginali) | disegno del dominio, integrale $=1$ |
| "legge di $X+Y$", "di $\frac XY$" | [Cambio di variabile](/probabilita-2/basi-teoria.md#_9-cambio-di-variabile-e-convoluzione) | inversa e jacobiano |
| $E[X\mid Y]$ con una densità | [Densità condizionata](/probabilita-2/basi-teoria.md#_16-densità-condizionata-e-varianza-totale) | $f_Y(y)=\int f(x,y)\dd x$ |
| "dato $Y=y$, $X$ ha legge…" | [Aspettative totali](/probabilita-2/basi-teoria.md#_15-valore-atteso-condizionato) | $E[X]=E[E[X\mid Y]]$ |
| $N(\mu,\Sigma)$ e combinazioni lineari | [Vettori normali](/probabilita-2/basi-teoria.md#_22-vettori-normali) | $BX\sim N(B\mu,B\Sigma B^T)$ |
| massimo o minimo riscalato | [Convergenza in legge](/probabilita-2/basi-teoria.md#_25-modi-di-convergenza-lévy-e-slutsky) | $P(M_n\le x)=F(x)^n$ |
| somma riscalata, "in distribuzione" | [Funzione caratteristica](/probabilita-2/basi-teoria.md#_24-funzione-caratteristica) o [TLC](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale) | $\varphi_{S_n}=\prod\varphi_{X_k}$ |
| media $\frac1n\sum$, "quasi certamente" | [Legge forte](/probabilita-2/basi-teoria.md#_19-legge-debole-e-legge-forte) | i.i.d. e $E\abs{X_1}<\infty$ |
| matrice $P$, stati | [Catene di Markov](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi) | grafo e classi chiuse |
| $d_{TV}$, "stimare la distanza" | [Coupling](/probabilita-2/basi-teoria.md#_27-variazione-totale-e-coupling) | $d_{TV}=1-\int\min(g_1,g_2)$ |

## 🪜 I sette scalini

| Scalino | Quando | Riconosci |
|---|---|---|
| [1. Borel–Cantelli e legge 0-1](/probabilita-2/scalino-1.md) | 30–31 dicembre | termine o serie, indipendenti o no |
| [2. Densità congiunte e cambio di variabile](/probabilita-2/scalino-2.md) | 1–2 gennaio | dominio, jacobiano, casi |
| [3. Valore atteso condizionato](/probabilita-2/scalino-3.md) | 3–4 gennaio | densità, congelamento, modello a due piani |
| [4. Vettori gaussiani](/probabilita-2/scalino-4.md) | 5–6 gennaio | matrice, indipendenza, condizionamento |
| [5. Limiti: LGN, caratteristiche, TLC](/probabilita-2/scalino-5.md) | 7–9 gennaio | somma, media o massimo |
| [6. Catene di Markov](/probabilita-2/scalino-6.md) | 10–11 gennaio | classi, assorbimento, invariante |
| [7. Coupling e approssimazione di Poisson](/probabilita-2/scalino-7.md) | 12 gennaio, mattina | distanza o dominazione |
| [Simulazione completa a tempo](/probabilita-2/simulazione.md) | 12 pomeriggio e 13 gennaio | tutto mescolato |

## 📊 Che cosa esce davvero

Nei cinque scritti di Padova del 2013 (corso di Calcolo delle Probabilità per Matematica) ci sono 24 esercizi. La colonna "Scritti" dice in quanti dei cinque compare la famiglia:

| Famiglia | Esercizi | Scritti |
|---|---|---|
| Borel–Cantelli e legge 0-1 | 6 | 5 |
| Valore atteso condizionato | 6 | 4 |
| Convergenza in legge e funzioni caratteristiche | 6 | 5 |
| Martingale | 4 | 4 |
| Legge dei grandi numeri | 2 | 2 |

> [!NOTE]
> È un'indicazione, non una previsione: è un'altra università. Le martingale non compaiono nelle slide di De Santis, che invece dedicano molto spazio a vettori gaussiani, coupling e catene di Markov. Uno scritto vero del professore vale più di tutto questo.

**Fonti:** [31 gennaio](https://www.math.unipd.it/~daipra/didattica/CP12/310113.pdf), [22 febbraio](https://www.math.unipd.it/~daipra/didattica/CP12/220213.pdf), [8 luglio](https://www.math.unipd.it/~daipra/didattica/CP12/080713.pdf), [4 settembre](https://www.math.unipd.it/~daipra/didattica/CP12/040913.pdf) e [23 settembre](https://www.math.unipd.it/~daipra/didattica/CP12/230913.pdf) 2013 (Padova); [raccolta di Pisa](https://web.dm.unipi.it/trevisan/teaching/269AA/269AA-raccolta.pdf).

**Altri scritti con soluzioni:** [raccolta di Roma Tre](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/raccolta_cp410.html) (circa trenta prove, dal 2006 al 2018), [domande di Cambridge sulle catene di Markov](https://www.statslab.cam.ac.uk/~rrw1/markov/MarkovChainTriposQuestions.pdf), [Padova 2001](https://www.math.unipd.it/~daipra/didattica/modB01/).
