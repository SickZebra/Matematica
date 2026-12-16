# 🏋️ Probabilità II – Esercizi simili

Esercizi di allenamento nello stile delle lezioni del prof. De Santis, ordinati come le [parti della teoria](/probabilita-2/basi-teoria.md). Diversi sono presi o adattati dagli esercizi svolti nelle slide (lo trovi scritto nel testo). **Prova da solo**, poi apri il suggerimento e infine lo svolgimento: ogni esercizio richiama il mattoncino di teoria che serve.

> [!TIP]
> **Come allenarti dall'iPad:** fai un esercizio ⭐ e uno ⭐⭐ per ogni parte dopo averla studiata; tieni i ⭐⭐⭐ per il ripasso finale. Le risposte numeriche sono state ricontrollate con un secondo metodo (calcolo simbolico o simulazione).

| Parte | Esercizi |
|---|---|
| I – Misura, indipendenza, Borel–Cantelli | 1–4 |
| II – Vettori aleatori | 5–6 |
| III – Legge 0-1 e valore atteso | 7–9 |
| IV – Condizionamento e leggi notevoli | 10–14 |
| V – Leggi dei grandi numeri | 15–16 |
| VI – Vettori gaussiani | 17–19 |
| VII – Funzione caratteristica e TLC | 20–24 |
| VIII – Coupling | 25–26 |
| IX – Catene di Markov | 27–30 |
| Complementi – Martingale | 31–32 |

---

## Parte I – Misura, indipendenza, Borel–Cantelli

### Esercizio 1 ⭐⭐⭐ Massimi di esponenziali

Siano $X_n$ i.i.d. esponenziali di parametro $1$. Dimostra che
$$
\limsup_{n\to\infty}\frac{X_n}{\ln n}=1\quad\text{q.c.}
$$

> [!PREREQ]
> [Lemmi di Borel e Cantelli](/probabilita-2/basi-teoria.md#_7-indipendenza-e-borelcantelli-ii).

<details>
<summary>💡 Suggerimento</summary>

Calcola $\mathbb P(X_n>c\ln n)$ e confronta con la serie armonica generalizzata. Serve un lemma per $c>1$ e l'altro per $c\le1$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Code.** $\mathbb P(X_n>c\ln n)=e^{-c\ln n}=n^{-c}$.

**Passo 2 – Limite superiore.** Per $c>1$, $\sum n^{-c}<\infty$. Per il primo lemma, q.c. solo finiti $n$ hanno $X_n>c\ln n$, cioè $\limsup\frac{X_n}{\ln n}\le c$. Con $c=1+\frac1k$ e intersecando su $k$: $\limsup\le1$ q.c.

**Passo 3 – Limite inferiore.** Con $c=1$, $\sum n^{-1}=\infty$ e gli eventi $\{X_n>\ln n\}$ sono **indipendenti**. Per il secondo lemma accadono infinite volte q.c., quindi $\limsup\frac{X_n}{\ln n}\ge1$.

**Conclusione:** il limite superiore vale $1$ q.c. ∎

</details>

---

### Esercizio 2 ⭐⭐ Sequenze che si ripetono

Si lancia una moneta equa infinite volte. Mostra che quasi certamente la sequenza "TTTTT" (cinque teste di fila) compare infinite volte.

> [!PREREQ]
> [Secondo lemma di Borel–Cantelli](/probabilita-2/basi-teoria.md#_7-indipendenza-e-borelcantelli-ii).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Blocchi disgiunti.** Sia $A_k$ l'evento "i lanci $5k+1,\dots,5k+5$ sono tutti teste". Gli $A_k$ dipendono da blocchi disgiunti di lanci, quindi sono **indipendenti**.

**Passo 2 – Serie.** $\mathbb P(A_k)=2^{-5}$ e $\sum_k2^{-5}=\infty$.

**Passo 3 – Conclusione.** Per il secondo lemma $\mathbb P(\limsup A_k)=1$: infiniti blocchi sono tutti teste.

> [!WARNING]
> **Attenzione:** gli eventi "i lanci $n,\dots,n+4$ sono teste" per $n$ consecutivi **non** sono indipendenti (si sovrappongono). Il trucco dei blocchi disgiunti è indispensabile per usare il secondo lemma.

</details>

---

### Esercizio 3 ⭐ Una legge mista e la sua simulazione

Sia
$$F(x) = \begin{cases} 0 & x < 0, \\ \dfrac{1 + x}{2} & 0 \le x < 1, \\ 1 & x \ge 1. \end{cases}$$
1. Verifica che $F$ è una F.D.R. e scrivi la decomposizione di Lebesgue della legge corrispondente.
2. Calcola $F^{-1}(u)$ e descrivi come simulare $X$ a partire da $U \sim \mathrm{Unif}(0,1)$.
3. Calcola $\mathbb E[X]$.

> [!PREREQ]
> [Legge e F.D.R.](/probabilita-2/basi-teoria.md#_5-variabili-aleatorie-legge-e-funzione-di-ripartizione), [classificazione e Skorokhod](/probabilita-2/basi-teoria.md#_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod).

<details>
<summary>💡 Suggerimento</summary>

Guarda i salti di $F$: ognuno è un atomo. Il resto della massa è distribuito da $F'$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – È una F.D.R.** $F$ è non decrescente, continua a destra (in $0$ vale $\frac12$ e da destra tende a $\frac12$; in $1$ salta da $1$ a $1$, cioè è continua), con limiti $0$ e $1$.

**Passo 2 – Decomposizione.** L'unico salto è in $0$, di ampiezza $F(0) - F(0^-) = \frac12$: atomo $\mathbb P(X = 0) = \frac12$. Su $(0,1)$ la derivata è $F' = \frac12$, che integra a $\frac12$. Quindi
$$\mu_X = \frac12\,\delta_0 + \frac12\,\mathrm{Unif}(0,1),$$
con $\alpha = \beta = \frac12$ e nessuna parte singolare ($\gamma = 0$).

**Passo 3 – Inversa generalizzata.** $F^{-1}(u) = \inf\{x : F(x) \ge u\}$.
- Se $u \le \frac12$: già $F(0) = \frac12 \ge u$, mentre $F(x) = 0 < u$ per $x < 0$. Quindi $F^{-1}(u) = 0$.
- Se $u > \frac12$: serve $\frac{1 + x}{2} \ge u$, cioè $x \ge 2u - 1$. Quindi $F^{-1}(u) = 2u - 1$.

Per Skorokhod $X = F^{-1}(U)$: "con probabilità $\frac12$ restituisci $0$, altrimenti un'uniforme su $(0,1)$", che è proprio la decomposizione.

**Passo 4 – Media.** $\mathbb E[X] = \frac12 \cdot 0 + \frac12 \cdot \frac12 = \frac14$. Verifica con la formula della coda: $\int_0^1 (1 - F(x)) \dd x = \int_0^1 \frac{1 - x}{2} \dd x = \frac14$. ✓

</details>

---

### Esercizio 4 ⭐⭐ Integrabilità e Borel–Cantelli

Siano $X_1, X_2, \dots$ i.i.d. Dimostra che:
1. se $\mathbb E\abs{X_1} < \infty$, allora $X_n / n \to 0$ quasi certamente;
2. se $\mathbb E\abs{X_1} = \infty$, allora $\limsup_n \abs{X_n}/n = \infty$ quasi certamente.

> [!PREREQ]
> [Borel–Cantelli I e II](/probabilita-2/basi-teoria.md#_7-indipendenza-e-borelcantelli-ii), [formula della coda per il valore atteso](/probabilita-2/basi-teoria.md#_11-valore-atteso-e-teoremi-di-passaggio-al-limite).

<details>
<summary>💡 Suggerimento</summary>

Per $Y \ge 0$ vale $\sum_{n \ge 1}\mathbb P(Y \ge n) \le \mathbb E[Y] \le 1 + \sum_{n \ge 1}\mathbb P(Y \ge n)$. Applicalo a $Y = \abs{X_1}/\varepsilon$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il confronto serie-integrale.** Per $Y \ge 0$, $\mathbb E[Y] = \int_0^\infty \mathbb P(Y > t)\dd t$. La funzione $t \mapsto \mathbb P(Y > t)$ è non crescente, quindi su ogni $[n-1, n]$ è compresa tra $\mathbb P(Y \ge n)$ e $\mathbb P(Y > n - 1)$. Sommando:
$$\sum_{n \ge 1}\mathbb P(Y \ge n) \le \mathbb E[Y] \le 1 + \sum_{n \ge 1}\mathbb P(Y \ge n).$$

**Passo 2 – Caso integrabile.** Fissato $\varepsilon > 0$, le $X_n$ hanno la stessa legge, quindi
$$\sum_n \mathbb P(\abs{X_n} \ge \varepsilon n) = \sum_n \mathbb P\Big(\frac{\abs{X_1}}{\varepsilon} \ge n\Big) \le \frac{\mathbb E\abs{X_1}}{\varepsilon} < \infty.$$
Per BC I, q.c. definitivamente $\abs{X_n} < \varepsilon n$, cioè $\limsup_n \abs{X_n}/n \le \varepsilon$. Con $\varepsilon = 1/m$ e intersecando su $m$ (unione numerabile di eventi nulli): $X_n/n \to 0$ q.c.

**Passo 3 – Caso non integrabile.** Per ogni $c > 0$, $\mathbb E[\abs{X_1}/c] = \infty$, quindi per il passo 1 $\sum_n \mathbb P(\abs{X_n} \ge cn) = \infty$. Gli eventi $\{\abs{X_n} \ge cn\}$ sono **indipendenti**: per BC II accadono infinite volte, quindi $\limsup_n \abs{X_n}/n \ge c$ q.c. Con $c = m \in \N$ e intersecando: $\limsup = \infty$ q.c. $\square$

> [!TIP]
> **Intuizione:** è il pezzo "facile" della legge forte di Kolmogorov. Se $\mathbb E\abs{X} = \infty$ i singoli termini sono infinite volte più grandi di $n$, e la media $S_n/n$ non può convergere: la condizione $L^1$ è necessaria.

</details>

---

## Parte II – Vettori aleatori

### Esercizio 5 ⭐⭐ Densità sopra la diagonale

Sia $(X, Y)$ con densità $f(x,y) = e^{-y}\,\mathbf 1_{\{0 < x < y\}}$.
1. Verifica che è una densità e trova le marginali. $X$ e $Y$ sono indipendenti?
2. Trova la legge congiunta di $(X, W)$ con $W = Y - X$.

> [!PREREQ]
> [Densità congiunta e marginali](/probabilita-2/basi-teoria.md#_8-vettori-aleatori-ripartizione-congiunta-e-marginali), [cambio di variabile in R^n](/probabilita-2/basi-teoria.md#_9-cambio-di-variabile-e-convoluzione).

<details>
<summary>💡 Suggerimento</summary>

La mappa $(x, y) \mapsto (x, y - x)$ è lineare con determinante $1$. Disegna il nuovo supporto.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Normalizzazione e marginali.**
$$\int_0^\infty\int_0^y e^{-y}\dd x\dd y = \int_0^\infty y e^{-y}\dd y = 1.$$
$f_X(x) = \int_x^\infty e^{-y}\dd y = e^{-x}$ per $x > 0$: $X \sim \mathrm{Exp}(1)$. $f_Y(y) = \int_0^y e^{-y}\dd x = ye^{-y}$ per $y > 0$: $Y \sim \mathrm{Gamma}(2, 1)$.

**Passo 2 – Indipendenza?** No: $f_Xf_Y = ye^{-x-y}$ è positiva su tutto il quadrante, mentre $f$ è nulla per $x > y$. Il supporto non è un rettangolo.

**Passo 3 – Cambio di variabile.** $g(x, y) = (x, y - x)$ manda $\{0 < x < y\}$ in $\{x > 0, w > 0\}$, con inversa $(x, w) \mapsto (x, x + w)$ e Jacobiano $1$:
$$f_{X,W}(x, w) = f(x, x + w) = e^{-(x + w)} = e^{-x}\cdot e^{-w}, \qquad x, w > 0.$$
Si fattorizza su un rettangolo: $X$ e $W$ sono **indipendenti**, entrambe $\mathrm{Exp}(1)$.

**Lettura.** $Y = X + W$ è somma di due esponenziali indipendenti, ed è coerente con $Y \sim \mathrm{Gamma}(2,1)$ (additività della Gamma). ✓

</details>

---

### Esercizio 6 ⭐⭐ Somma e proporzione di esponenziali

Siano $X, Y$ i.i.d. $\mathrm{Exp}(\lambda)$, $U = X + Y$ e $V = \dfrac{X}{X + Y}$. Trova la legge congiunta di $(U, V)$ e deduci che $U$ e $V$ sono indipendenti.

> [!PREREQ]
> [Cambio di variabile in R^n](/probabilita-2/basi-teoria.md#_9-cambio-di-variabile-e-convoluzione), [schede delle leggi](/probabilita-2/basi-teoria.md#_18-schede-delle-leggi-notevoli).

<details>
<summary>💡 Suggerimento</summary>

L'inversa è $x = uv$, $y = u(1 - v)$. Calcola il determinante della sua Jacobiana.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Diffeomorfismo.** $g(x, y) = \big(x + y, \frac{x}{x + y}\big)$ manda $(0, \infty)^2$ in $(0, \infty) \times (0, 1)$, con inversa $h(u, v) = (uv, u(1 - v))$.

**Passo 2 – Jacobiano.**
$$Dh = \begin{pmatrix} v & u \\ 1 - v & -u\end{pmatrix}, \qquad \abs{\det Dh} = \abs{-uv - u(1 - v)} = u.$$

**Passo 3 – Densità.** $f_{X,Y}(x, y) = \lambda^2 e^{-\lambda(x + y)}$, quindi
$$f_{U,V}(u, v) = \lambda^2 e^{-\lambda u}\, u \cdot \mathbf 1_{\{u > 0\}}\mathbf 1_{\{0 < v < 1\}} = \underbrace{\lambda^2 u e^{-\lambda u}}_{\mathrm{Gamma}(2, \lambda)} \cdot \underbrace{\mathbf 1_{(0,1)}(v)}_{\mathrm{Unif}(0,1)}.$$

**Conclusione.** La densità si fattorizza su un rettangolo: $U \sim \mathrm{Gamma}(2, \lambda)$ e $V \sim \mathrm{Unif}(0,1)$ sono indipendenti. $\square$

> [!NOTE]
> In generale, se $X \sim \mathrm{Gamma}(a, \lambda)$ e $Y \sim \mathrm{Gamma}(b, \lambda)$ sono indipendenti, $X + Y$ e $\frac{X}{X + Y} \sim \mathrm{Beta}(a, b)$ sono indipendenti. È così che si dimostra $B(a, b) = \frac{\Gamma(a)\Gamma(b)}{\Gamma(a + b)}$.

</details>

---

## Parte III – Legge 0-1 e valore atteso

### Esercizio 7 ⭐ Eventi di coda: sì o no?

Siano $X_1, X_2, \dots$ indipendenti e $S_n = X_1 + \dots + X_n$. Quali di questi eventi stanno nella σ-algebra di coda $\mathcal T$? Per quelli di coda, che cosa puoi dire della probabilità?
1. $\{\lim_n X_n \text{ esiste}\}$
2. $\{\sum_n X_n \text{ converge}\}$
3. $\{\sum_n X_n = 3\}$
4. $\{\limsup_n S_n/n \le 1\}$
5. $\{X_n > 0 \text{ per infiniti } n\}$
6. $\{X_1 > 0\}$

> [!PREREQ]
> [Legge 0-1 di Kolmogorov](/probabilita-2/basi-teoria.md#_10-blocchi-disgiunti-e-legge-0-1-di-kolmogorov).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

Il criterio: un evento è di coda se, per ogni $n$, si decide guardando solo $X_{n+1}, X_{n+2}, \dots$.

1. **Sì.** L'esistenza del limite non dipende dai primi termini.
2. **Sì.** Una serie converge se e solo se converge la coda $\sum_{k > n}X_k$.
3. **No.** Il **valore** della somma dipende da tutti i termini: cambiando $X_1$ cambia la somma.
4. **Sì.** $\frac{S_n}{n} = \frac{X_1 + \dots + X_m}{n} + \frac{X_{m+1} + \dots + X_n}{n}$ e il primo pezzo tende a $0$: il limsup dipende solo dalla coda.
5. **Sì.** È $\limsup_n\{X_n > 0\}$.
6. **No.** Dipende solo da $X_1$.

Per la legge 0-1 gli eventi 1, 2, 4, 5 hanno probabilità $0$ o $1$. Per il 5 si può anche decidere quale: con BC, vale $1$ se e solo se $\sum_n \mathbb P(X_n > 0) = \infty$.

</details>

---

### Esercizio 8 ⭐⭐ Estrazioni senza reimmissione

Un'urna contiene $r$ palline rosse e $b$ nere, $N = r + b$. Si estraggono $n \le N$ palline **senza reimmissione**; $A_i = \{i\text{-esima estratta rossa}\}$ e $S_n = \sum_{i \le n}\mathbf 1_{A_i}$.
1. Mostra che le estrazioni sono scambiabili e calcola $\mathbb P(A_i)$ e $\mathrm{Cov}(\mathbf 1_{A_i}, \mathbf 1_{A_j})$ per $i \ne j$.
2. Calcola $\mathrm{Var}(S_n)$.
3. Perché questo non contraddice il teorema "niente correlazione negativa all'infinito"?

> [!PREREQ]
> [Covarianza e scambiabilità](/probabilita-2/basi-teoria.md#_13-covarianza-correlazione-e-scambiabilità).

<details>
<summary>💡 Suggerimento</summary>

La probabilità di una sequenza di colori con $k$ rosse dipende solo da $k$, non dall'ordine.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Scambiabilità.** Per una sequenza con $k$ rosse e $m - k$ nere, la regola della catena dà al numeratore $r(r-1)\cdots(r-k+1)\cdot b(b-1)\cdots(b-m+k+1)$ e al denominatore $N(N-1)\cdots(N-m+1)$, **in qualunque ordine** compaiano i colori. Quindi la legge è invariante per permutazioni.

**Passo 2 – Momenti.** Per scambiabilità $\mathbb P(A_i) = \mathbb P(A_1) = \frac rN$ e $\mathbb P(A_i \cap A_j) = \mathbb P(A_1 \cap A_2) = \frac{r(r-1)}{N(N-1)}$. Allora
$$\mathrm{Cov}(\mathbf 1_{A_i}, \mathbf 1_{A_j}) = \frac{r(r-1)}{N(N-1)} - \frac{r^2}{N^2} = \frac{r[(r-1)N - r(N-1)]}{N^2(N-1)} = -\frac{rb}{N^2(N-1)} < 0.$$

**Passo 3 – Varianza.** Con $p = \frac rN$:
$$\mathrm{Var}(S_n) = np(1-p) + n(n-1)\Big(-\frac{rb}{N^2(N-1)}\Big) = np(1-p)\Big(1 - \frac{n-1}{N-1}\Big) = np(1-p)\frac{N - n}{N - 1}.$$
È la varianza della **ipergeometrica**: rispetto alla binomiale c'è il fattore di correzione $\frac{N-n}{N-1} < 1$. Con $n = N$ la varianza è $0$ (hai estratto tutto, $S_N = r$).

**Controllo numerico:** con $r = 5$, $b = 3$, $n = 4$ si ottiene $\mathrm{Cov} = -\frac{15}{448}$ e $\mathrm{Var}(S_4) = \frac{15}{28}$, uguale al calcolo diretto sulla legge ipergeometrica.

**Passo 4 – Nessuna contraddizione.** La successione è **finita** (al più $N$ estrazioni). Il teorema dice $\gamma \ge -\frac{\sigma^2}{n - 1}$ per ogni lunghezza $n$: qui $\sigma^2 = p(1-p) = \frac{rb}{N^2}$ e $\gamma = -\frac{\sigma^2}{N-1}$, esattamente il caso limite con $n = N$.

</details>

---

### Esercizio 9 ⭐⭐ Borel–Cantelli con indipendenza a coppie

Siano $A_1, A_2, \dots$ eventi **indipendenti a coppie** con $\sum_n \mathbb P(A_n) = \infty$. Dimostra che $\mathbb P(A_n \text{ i.o.}) = 1$.

> [!PREREQ]
> [Lemma di Kochen–Stone](/probabilita-2/basi-teoria.md#_14-paleyzygmund-e-kochenstone).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Denominatore.** Sia $S_k = \sum_{n \le k}\mathbb P(A_n)$. Per indipendenza a coppie, $\mathbb P(A_i \cap A_j) = \mathbb P(A_i)\mathbb P(A_j)$ se $i \ne j$, quindi
$$\sum_{i,j \le k}\mathbb P(A_i \cap A_j) = \sum_{i \le k}\mathbb P(A_i) + \sum_{i \ne j}\mathbb P(A_i)\mathbb P(A_j) \le S_k + S_k^2.$$

**Passo 2 – Kochen–Stone.**
$$\mathbb P(A_n \text{ i.o.}) \ge \limsup_k \frac{S_k^2}{S_k + S_k^2} = \limsup_k \frac{1}{1 + 1/S_k} = 1,$$
perché $S_k \to \infty$. $\square$

> [!TIP]
> **Intuizione:** il secondo lemma di Borel–Cantelli usa solo momenti di ordine $2$ del numero di eventi che accadono. Per questo basta l'indipendenza a coppie, che controlla esattamente i momenti secondi.

</details>

---

## Parte IV – Condizionamento e leggi notevoli

### Esercizio 10 ⭐⭐ Uniforme sul triangolo

$(X,Y)$ è uniforme sul triangolo $T=\{0<y<x<1\}$. Calcola $\mathbb E[Y\mid X]$ e $\mathbb E[X\mid Y]$, e verifica la proprietà $\mathbb E[\mathbb E[Y\mid X]]=\mathbb EY$.

> [!PREREQ]
> [Speranza condizionata](/probabilita-2/basi-teoria.md#_15-valore-atteso-condizionato).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Densità.** $\operatorname{area}(T)=\frac12$, quindi $f(x,y)=2\cdot\mathbf 1_T(x,y)$.

**Passo 2 – $\mathbb E[Y\mid X]$.** Fissato $X=x$, $y$ varia uniformemente in $(0,x)$:
$$
h(x)=\frac{\int_0^x2y\dd y}{\int_0^x2\dd y}=\frac{x^2}{2x}=\frac x2,\qquad\mathbb E[Y\mid X]=\frac X2 .
$$

**Passo 3 – $\mathbb E[X\mid Y]$.** Fissato $Y=y$, $x$ è uniforme in $(y,1)$: $\ \mathbb E[X\mid Y]=\dfrac{1+Y}{2}$.

**Passo 4 – Verifica.** La marginale di $X$ è $f_X(x)=2x$, quindi $\mathbb EX=\frac23$ e $\mathbb E\big[\frac X2\big]=\frac13$. La marginale di $Y$ è $f_Y(y)=2(1-y)$, quindi $\mathbb EY=\int_0^12y(1-y)\dd y=\frac13$. ✓

</details>

---

### Esercizio 11 ⭐⭐ Simmetria

Siano $X,Y$ i.i.d. integrabili e $S=X+Y$. Mostra che $\mathbb E[X\mid S]=\frac S2$.

> [!PREREQ]
> [Speranza condizionata](/probabilita-2/basi-teoria.md#_15-valore-atteso-condizionato).

<details>
<summary>💡 Suggerimento</summary>

Non serve alcuna densità: usa la definizione con gli eventi $\{S\in B\}$ e il fatto che $(X,Y)$ e $(Y,X)$ hanno la stessa legge.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Scambiabilità.** Le coppie $(X,S)$ e $(Y,S)$ hanno la stessa legge (si ottengono da $(X,Y)$ e $(Y,X)$ con la stessa funzione). Quindi per ogni boreliano $B$:
$$
\mathbb E[X\,\mathbf 1_{\{S\in B\}}]=\mathbb E[Y\,\mathbf 1_{\{S\in B\}}].
$$
Questo dice $\mathbb E[X\mid S]=\mathbb E[Y\mid S]$ q.c.

**Passo 2 – Somma.** Per linearità $\mathbb E[X\mid S]+\mathbb E[Y\mid S]=\mathbb E[S\mid S]=S$.

**Passo 3 – Conclusione.** $\mathbb E[X\mid S]=\frac S2$. ∎

</details>

---

### Esercizio 12 ⭐⭐ Modello gerarchico Esponenziale–Poisson

(Dalla Lezione 9.) Sia $Y \sim \mathrm{Exp}(\lambda)$ e, dato $Y = y$, sia $X \sim \mathrm{Pois}(y)$.
1. Calcola $\mathbb E[X]$ e $\mathrm{Var}(X)$ senza trovare la legge di $X$.
2. Trova la legge di $X$ e ricontrolla i risultati.

> [!PREREQ]
> [Varianza totale](/probabilita-2/basi-teoria.md#_16-densità-condizionata-e-varianza-totale), [valore atteso condizionato](/probabilita-2/basi-teoria.md#_15-valore-atteso-condizionato).

<details>
<summary>💡 Suggerimento</summary>

Per la legge: $\mathbb P(X = k) = \mathbb E[\mathbb P(X = k \mid Y)] = \int_0^\infty e^{-y}\frac{y^k}{k!}\lambda e^{-\lambda y}\dd y$, e riconosci un integrale di tipo Gamma.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Media e varianza condizionate.** Dato $Y$, $X$ è Poisson di parametro $Y$: $\mathbb E[X \mid Y] = Y$ e $\mathrm{Var}(X \mid Y) = Y$.

**Passo 2 – Media.** $\mathbb E[X] = \mathbb E[\mathbb E[X \mid Y]] = \mathbb E[Y] = \frac1\lambda$.

**Passo 3 – Varianza totale.**
$$\mathrm{Var}(X) = \mathbb E[\mathrm{Var}(X \mid Y)] + \mathrm{Var}(\mathbb E[X \mid Y]) = \mathbb E[Y] + \mathrm{Var}(Y) = \frac1\lambda + \frac{1}{\lambda^2}.$$

**Passo 4 – Legge.** Con $\int_0^\infty y^ke^{-(1+\lambda)y}\dd y = \frac{k!}{(1 + \lambda)^{k+1}}$:
$$\mathbb P(X = k) = \frac{\lambda}{k!}\cdot\frac{k!}{(1+\lambda)^{k+1}} = \frac{\lambda}{1 + \lambda}\Big(\frac{1}{1 + \lambda}\Big)^k, \qquad k = 0, 1, 2, \dots$$
È una **geometrica su** $\{0, 1, \dots\}$ con probabilità di successo $q = \frac{\lambda}{1 + \lambda}$.

**Passo 5 – Verifica.** Per questa geometrica $\mathbb E[X] = \frac{1 - q}{q} = \frac{1}{\lambda}$ e $\mathrm{Var}(X) = \frac{1-q}{q^2} = \frac{1}{1 + \lambda}\cdot\frac{(1+\lambda)^2}{\lambda^2} = \frac{1 + \lambda}{\lambda^2} = \frac1\lambda + \frac1{\lambda^2}$. ✓

</details>

---

### Esercizio 13 ⭐⭐ Tre lampadine

Tre lampadine indipendenti hanno durate $T_1 \sim \mathrm{Exp}(1)$, $T_2 \sim \mathrm{Exp}(2)$, $T_3 \sim \mathrm{Exp}(3)$ (in anni).
1. Qual è la legge del tempo del primo guasto? Qual è la probabilità che la prima a guastarsi sia la lampadina 1?
2. Calcola il tempo medio dopo cui sono **tutte** guaste.

> [!PREREQ]
> [Minimo e argmin di esponenziali, assenza di memoria](/probabilita-2/basi-teoria.md#_18-schede-delle-leggi-notevoli).

<details>
<summary>💡 Suggerimento</summary>

Per il punto 2 usa la memoria nulla: dopo il primo guasto le due lampadine rimaste "ripartono da zero", e ragiona caso per caso su chi si è guastata.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Primo guasto (Norris 2.3.3).** $\min(T_1, T_2, T_3) \sim \mathrm{Exp}(1 + 2 + 3) = \mathrm{Exp}(6)$, quindi il primo guasto arriva in media dopo $\frac16$ di anno, e $\mathbb P(K = 1) = \frac16$, $\mathbb P(K = 2) = \frac26$, $\mathbb P(K = 3) = \frac36$.

**Passo 2 – Dopo il primo guasto.** Per assenza di memoria e indipendenza tra $K$ e il minimo, le due lampadine rimaste si comportano come nuove. Il tempo medio per il guasto di **entrambe**, con tassi $a$ e $b$, è (stesso ragionamento)
$$m(a, b) = \frac{1}{a + b} + \frac{a}{a + b}\cdot\frac1b + \frac{b}{a + b}\cdot\frac1a.$$
Quindi $m(2,3) = \frac15 + \frac25\cdot\frac13 + \frac35\cdot\frac12 = \frac{19}{30}$, $m(1,3) = \frac14 + \frac14\cdot\frac13 + \frac34 = \frac{13}{12}$, $m(1,2) = \frac13 + \frac13\cdot\frac12 + \frac23 = \frac76$.

**Passo 3 – Media del massimo.**
$$\mathbb E[\max_i T_i] = \frac16 + \frac16\,m(2,3) + \frac26\,m(1,3) + \frac36\,m(1,2) = \frac16 + \frac{19}{180} + \frac{13}{36} + \frac{7}{12} = \frac{73}{60}.$$

**Verifica (inclusione-esclusione).** $\mathbb E[\max] = \int_0^\infty\big(1 - \prod_i(1 - e^{-\lambda_it})\big)\dd t = \sum_i\frac1{\lambda_i} - \sum_{i<j}\frac{1}{\lambda_i + \lambda_j} + \frac{1}{\lambda_1 + \lambda_2 + \lambda_3} = \frac{11}{6} - \frac{47}{60} + \frac16 = \frac{73}{60}$. ✓

</details>

---

### Esercizio 14 ⭐ Riconoscere una legge dalla MGF

Una v.a. $X$ ha $M_X(t) = \dfrac{e^{2t}}{(1 - t)^3}$ per $t < 1$. Riconosci la legge di $X$ e calcola media e varianza in due modi.

> [!PREREQ]
> [MGF e unicità](/probabilita-2/basi-teoria.md#_17-funzione-generatrice-dei-momenti), [schede delle leggi](/probabilita-2/basi-teoria.md#_18-schede-delle-leggi-notevoli).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Riconoscimento.** $(1 - t)^{-3} = \big(\frac{1}{1 - t}\big)^3$ è la MGF di $G \sim \mathrm{Gamma}(3, 1)$, ed $e^{2t}$ quella della costante $2$. Per $M_{G + b}(t) = e^{bt}M_G(t)$ e per l'unicità della MGF (finita su $(-\infty, 1) \ni 0$):
$$X \overset{d}{=} 2 + G, \qquad G \sim \mathrm{Gamma}(3, 1).$$

**Passo 2 – Momenti dalla scheda.** $\mathbb E[X] = 2 + 3 = 5$, $\mathrm{Var}(X) = \mathrm{Var}(G) = \frac{3}{1^2} = 3$.

**Passo 3 – Momenti dalle derivate.** $\ln M_X(t) = 2t - 3\ln(1 - t)$, quindi $(\ln M_X)'(0) = 2 + 3 = 5 = \mathbb E[X]$ e $(\ln M_X)''(0) = \frac{3}{(1 - 0)^2} = 3 = \mathrm{Var}(X)$. ✓

> [!TIP]
> **Strategia di attacco:** la derivata seconda del **logaritmo** della MGF in $0$ dà direttamente la varianza (è la funzione generatrice dei cumulanti). Spesso è più rapida che calcolare $M''(0) - M'(0)^2$.

</details>

---

## Parte V – Leggi dei grandi numeri

### Esercizio 15 ⭐⭐ Quanti campioni servono?

Si vuole stimare una probabilità $p$ con la frequenza empirica $\bar X_n$ di $n$ prove indipendenti, in modo che $\mathbb P(\abs{\bar X_n-p}\ge0{,}01)\le0{,}05$ qualunque sia $p$. Quanto deve essere grande $n$ secondo Chebyshev? E secondo il TLC?

> [!PREREQ]
> [Disuguaglianze](/probabilita-2/basi-teoria.md#_12-disuguaglianze-e-spazi-lp), [legge debole](/probabilita-2/basi-teoria.md#_19-legge-debole-e-legge-forte), [TLC](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Varianza massima.** $\operatorname{Var}\bar X_n=\frac{p(1-p)}{n}\le\frac{1}{4n}$.

**Passo 2 – Chebyshev.**
$$
\mathbb P(\abs{\bar X_n-p}\ge0{,}01)\le\frac{1}{4n\cdot10^{-4}}\le0{,}05
\;\Longrightarrow\;
n\ge50\,000 .
$$

**Passo 3 – TLC.** Serve $0{,}01\sqrt n/\sigma\ge1{,}96$ con $\sigma\le\frac12$:
$$
n\ge\frac{1{,}96^2\cdot0{,}25}{10^{-4}}\approx9\,604 .
$$

**Lettura.** Chebyshev è una garanzia rigorosa ma pessimista; il TLC è un'approssimazione asintotica, molto più accurata. È il conto dietro ai sondaggi con "margine di errore dell'1%".

</details>

---

### Esercizio 16 ⭐ Un polinomio di Bernstein esplicito

Calcola il polinomio di Bernstein $B_nf$ di $f(x) = x^2$ e la distanza uniforme $\sup_{p \in [0,1]}\abs{B_nf(p) - f(p)}$.

> [!PREREQ]
> [Bernstein–Weierstrass](/probabilita-2/basi-teoria.md#_20-applicazioni-bernstein-monte-carlo-glivenkocantelli).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Interpretazione probabilistica.** $B_nf(p) = \mathbb E\big[(S_n/n)^2\big]$ con $S_n \sim \mathrm{Bin}(n, p)$.

**Passo 2 – Calcolo.** $\mathbb E[(S_n/n)^2] = \mathrm{Var}(S_n/n) + (\mathbb E[S_n/n])^2 = \frac{p(1-p)}{n} + p^2$. Quindi
$$B_nf(p) = p^2 + \frac{p(1 - p)}{n}.$$

**Passo 3 – Errore uniforme.** $B_nf(p) - f(p) = \frac{p(1-p)}{n}$, massimo in $p = \frac12$:
$$\sup_p\abs{B_nf - f} = \frac{1}{4n} \to 0.$$
È esattamente la stima di Chebyshev della dimostrazione, che qui è un'uguaglianza. (Verificato anche sviluppando la somma per $n = 5$.)

</details>

---

## Parte VI – Vettori gaussiani

### Esercizio 17 ⭐⭐ Covarianza e indipendenza in un vettore normale

(Dalla Lezione 14.) Sia $X = (X_1, X_2, X_3)^T \sim N_3(\mu, \Sigma)$ con
$$\mu = \begin{pmatrix}0 \\ 1 \\ 2\end{pmatrix}, \qquad \Sigma = \begin{pmatrix}2 & 0 & 1 \\ 0 & 1 & 0 \\ 1 & 0 & 3\end{pmatrix},$$
e $U = X_1 + X_2$, $V = X_2 - X_3$. Calcola $\mathbb E[U]$, $\mathbb E[V]$, $\mathrm{Cov}(U, V)$, stabilisci se $U$ e $V$ sono indipendenti e trova la legge di $(U, V)^T$.

> [!PREREQ]
> [Stabilità per trasformazioni affini](/probabilita-2/basi-teoria.md#_22-vettori-normali), [scorrelazione e indipendenza](/probabilita-2/basi-teoria.md#_23-indipendenza-condizionamento-e-cochran).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Forma matriciale.** $(U, V)^T = AX$ con $A = \begin{pmatrix}1 & 1 & 0 \\ 0 & 1 & -1\end{pmatrix}$.

**Passo 2 – Media.** $A\mu = (0 + 1, \ 1 - 2)^T = (1, -1)^T$.

**Passo 3 – Covarianza.** Componente per componente:
$$\mathrm{Var}(U) = \Sigma_{11} + \Sigma_{22} + 2\Sigma_{12} = 2 + 1 + 0 = 3, \qquad \mathrm{Var}(V) = \Sigma_{22} + \Sigma_{33} - 2\Sigma_{23} = 1 + 3 - 0 = 4,$$
$$\mathrm{Cov}(U, V) = \Sigma_{12} - \Sigma_{13} + \Sigma_{22} - \Sigma_{23} = 0 - 1 + 1 - 0 = 0.$$

**Passo 4 – Indipendenza.** $(U, V)$ è un vettore normale (trasformazione lineare di un vettore normale) con covarianza nulla: $U$ e $V$ sono **indipendenti**.

**Passo 5 – Legge.**
$$\begin{pmatrix}U \\ V\end{pmatrix} \sim N\left(\begin{pmatrix}1 \\ -1\end{pmatrix}, \begin{pmatrix}3 & 0 \\ 0 & 4\end{pmatrix}\right), \quad \text{cioè } U \sim N(1, 3), \ V \sim N(-1, 4) \text{ indipendenti}.$$
(Controllato calcolando $A\Sigma A^T$ numericamente.)

</details>

---

### Esercizio 18 ⭐⭐⭐ Condizionare un vettore trivariato

(Dalla Lezione 15.) Sia $X = (X_1, X_2, X_3)^T \sim N(0, V)$ con
$$V = \begin{pmatrix}2 & 1 & 1 \\ 1 & 3 & 2 \\ 1 & 2 & 4\end{pmatrix}.$$
Determina la legge di $(X_1, X_2)^T$ dato $\{X_3 = 2\}$ e calcola $\mathbb P(X_1 > \frac12 \mid X_3 = 2)$.

> [!PREREQ]
> [Legge condizionata gaussiana](/probabilita-2/basi-teoria.md#_23-indipendenza-condizionamento-e-cochran).

<details>
<summary>💡 Suggerimento</summary>

Con $Y = (X_1, X_2)$, $v = \mathrm{Cov}(Y, X_3) = (1, 2)^T$ e $\sigma_3^2 = 4$. Applica la formula con $x_3 = 2$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Ingredienti.** $\mu = 0$, $V_{YY} = \begin{pmatrix}2 & 1 \\ 1 & 3\end{pmatrix}$, $v = (1, 2)^T$, $\sigma_3^2 = 4$.

**Passo 2 – Media condizionata.**
$$\mu_Y + \frac{x_3 - \mu_3}{\sigma_3^2}v = \frac{2}{4}\begin{pmatrix}1 \\ 2\end{pmatrix} = \begin{pmatrix}1/2 \\ 1\end{pmatrix}.$$

**Passo 3 – Covarianza condizionata.**
$$V_{YY} - \frac{1}{\sigma_3^2}vv^T = \begin{pmatrix}2 & 1 \\ 1 & 3\end{pmatrix} - \frac14\begin{pmatrix}1 & 2 \\ 2 & 4\end{pmatrix} = \begin{pmatrix}7/4 & 1/2 \\ 1/2 & 2\end{pmatrix}.$$

**Passo 4 – Conclusione.**
$$(X_1, X_2)^T \mid \{X_3 = 2\} \sim N\left(\begin{pmatrix}1/2 \\ 1\end{pmatrix}, \begin{pmatrix}7/4 & 1/2 \\ 1/2 & 2\end{pmatrix}\right).$$
In particolare $X_1 \mid \{X_3 = 2\} \sim N(\frac12, \frac74)$ e, per simmetria attorno alla media, $\mathbb P(X_1 > \frac12 \mid X_3 = 2) = \frac12$.

**Controllo:** la covarianza condizionata è definita positiva ($\det = \frac72 - \frac14 = \frac{13}{4} > 0$), come deve essere.

</details>

---

### Esercizio 19 ⭐ Intervallo di confidenza con varianza ignota

Su un campione di $n = 16$ misure i.i.d. $N(\mu, \sigma^2)$, con $\mu$ e $\sigma$ ignote, si osservano $\bar x = 10{,}3$ e $s = 2$. Costruisci l'intervallo di confidenza al $95\%$ per $\mu$. Che cosa cambierebbe se si sapesse che $\sigma = 2$?

> [!PREREQ]
> [Cochran e t di Student](/probabilita-2/basi-teoria.md#_23-indipendenza-condizionamento-e-cochran).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Statistica pivotale.** Per Cochran $T = \frac{\bar X - \mu}{S/\sqrt n} \sim t_{15}$, con legge che non dipende da $\mu$ né da $\sigma$.

**Passo 2 – Quantile.** Dalle tavole, $t_{15,\,0{,}975} \approx 2{,}131$, quindi $\mathbb P(\abs T \le 2{,}131) = 0{,}95$.

**Passo 3 – Intervallo.** Ricavando $\mu$:
$$\bar x \pm t_{15,\,0{,}975}\frac{s}{\sqrt n} = 10{,}3 \pm 2{,}131 \cdot \frac{2}{4} = 10{,}3 \pm 1{,}07 \ \Longrightarrow\ [9{,}23; \ 11{,}37].$$

**Passo 4 – Con σ nota.** Si usa $Z = \frac{\bar X - \mu}{\sigma/\sqrt n} \sim N(0,1)$ e $z_{0{,}975} \approx 1{,}96$: $10{,}3 \pm 0{,}98$, cioè $[9{,}32; \ 11{,}28]$. L'intervallo è più stretto perché non paghi l'incertezza sulla stima di $\sigma$ (le code della $t$ sono più pesanti).

</details>

---

## Parte VII – Funzione caratteristica e TLC

### Esercizio 20 ⭐ Tre convergenze a confronto

Su $([0,1],\mathcal B,\lambda)$ sia $X_n=n\,\mathbf 1_{(0,1/n)}$. Studia la convergenza q.c., in probabilità, in $L^1$ e in legge.

> [!PREREQ]
> [Modi di convergenza](/probabilita-2/basi-teoria.md#_25-modi-di-convergenza-lévy-e-slutsky).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Q.c.** Per ogni $\omega\in(0,1]$, appena $\frac1n<\omega$ si ha $X_n(\omega)=0$. Quindi $X_n\to0$ q.c.

**In probabilità e in legge.** Seguono dalla convergenza q.c.: $\mathbb P(X_n>\varepsilon)=\frac1n\to0$.

**In $L^1$: no.** $\mathbb E\abs{X_n-0}=n\cdot\frac1n=1$ per ogni $n$.

> [!TIP]
> **Intuizione:** la massa "scappa" in un picco sempre più alto e stretto. Manca una dominante integrabile (o l'uniforme integrabilità), quindi la convergenza dominata non si applica.

</details>

---

### Esercizio 21 ⭐⭐ Legge dei piccoli numeri

Sia $X_n\sim\mathrm{Bin}(n,\lambda/n)$. Usando le funzioni caratteristiche, mostra che $X_n\to\mathrm{Poisson}(\lambda)$ in legge. Deduci che la somma di due Poisson indipendenti di parametri $\lambda,\mu$ è Poisson$(\lambda+\mu)$.

> [!PREREQ]
> [Funzioni caratteristiche](/probabilita-2/basi-teoria.md#_24-funzione-caratteristica).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Limite.**
$$
\varphi_{X_n}(t)=\Big(1+\frac{\lambda(e^{it}-1)}{n}\Big)^n\xrightarrow[n\to\infty]{}e^{\lambda(e^{it}-1)} .
$$
È la funzione caratteristica di una Poisson$(\lambda)$, continua in $0$: per il teorema di Lévy si ha la convergenza in legge.

**Passo 2 – Somma.** Per indipendenza
$$
\varphi_{X+Y}(t)=e^{\lambda(e^{it}-1)}e^{\mu(e^{it}-1)}=e^{(\lambda+\mu)(e^{it}-1)},
$$
e per unicità $X+Y\sim\mathrm{Poisson}(\lambda+\mu)$.

</details>

---

### Esercizio 22 ⭐⭐ Somma di 100 dadi

Si lanciano $100$ dadi equi. Stima con il TLC la probabilità che la somma sia almeno $380$.

> [!PREREQ]
> [Teorema del limite centrale](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Media e varianza di un dado.** $m=\frac72$, $\ \mathbb EX^2=\frac{91}{6}$, quindi $\sigma^2=\frac{91}{6}-\frac{49}{4}=\frac{35}{12}$.

**Passo 2 – Somma.** $\mathbb ES=350$, $\ \operatorname{Var}S=\frac{3500}{12}\approx291{,}7$, $\ \sigma_S\approx17{,}08$.

**Passo 3 – Correzione di continuità.** $S$ è intera, quindi $\{S\ge380\}=\{S>379{,}5\}$:
$$
\mathbb P(S\ge380)\approx1-\Phi\Big(\frac{379{,}5-350}{17{,}08}\Big)=1-\Phi(1{,}727)\approx0{,}042 .
$$

**Controllo.** Il valore esatto, calcolato convolvendo 100 volte la legge del dado, è $0{,}04203$: l'approssimazione è ottima.

</details>

---

### Esercizio 23 ⭐⭐ Il massimo di esponenziali e la legge di Gumbel

Siano $X_1, X_2, \dots$ i.i.d. $\mathrm{Exp}(1)$ e $M_n = \max_{k \le n}X_k$. Dimostra che
$$M_n - \ln n \xrightarrow{d} G, \qquad F_G(x) = \exp(-e^{-x}), \ x \in \R.$$
Deduci che $M_n / \ln n \to 1$ in probabilità.

> [!PREREQ]
> [Criterio delle F.D.R.](/probabilita-2/basi-teoria.md#_25-modi-di-convergenza-lévy-e-slutsky), [Slutsky](/probabilita-2/basi-teoria.md#_25-modi-di-convergenza-lévy-e-slutsky).

<details>
<summary>💡 Suggerimento</summary>

Come per il massimo di uniformi nelle slide: la F.D.R. del massimo di indipendenti è il prodotto delle F.D.R.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – F.D.R. del massimo.** Per $x \in \R$ e $n$ abbastanza grande ($x + \ln n > 0$):
$$\mathbb P(M_n - \ln n \le x) = \mathbb P(X_1 \le x + \ln n)^n = \big(1 - e^{-x - \ln n}\big)^n = \Big(1 - \frac{e^{-x}}{n}\Big)^n.$$

**Passo 2 – Limite.** $\big(1 - \frac{a}{n}\big)^n \to e^{-a}$ con $a = e^{-x}$, quindi $F_n(x) \to \exp(-e^{-x})$ per **ogni** $x$. Il limite è continuo, non decrescente, con limiti $0$ e $1$: è una F.D.R. e, per il criterio, $M_n - \ln n \xrightarrow{d} G$.

**Passo 3 – Conseguenza.** $\frac{M_n}{\ln n} - 1 = \frac{M_n - \ln n}{\ln n}$. Il numeratore converge in distribuzione, e $\frac{1}{\ln n} \to 0$: per Slutsky il prodotto tende in distribuzione a $0 \cdot G = 0$, che è una costante, quindi la convergenza è anche in probabilità. $\square$

> [!NOTE]
> Confronta con l'[esercizio 1](/probabilita-2/esami-simili.md): lì si dimostra che $\limsup_n X_n / \ln n = 1$ **quasi certamente**. Qui il massimo **fino a** $n$ cresce come $\ln n$ più una fluttuazione di Gumbel.

</details>

---

### Esercizio 24 ⭐⭐⭐ TLC per Bernoulli non identiche

Siano $X_k \sim \mathrm{Ber}(p_k)$ indipendenti, con $s_n^2 = \sum_{k \le n}p_k(1 - p_k) \to \infty$. Dimostra che
$$\frac{\sum_{k \le n}(X_k - p_k)}{s_n} \xrightarrow{d} N(0, 1).$$
Applicalo al numero di record $R_n$ di una successione i.i.d. continua (con $p_k = \frac1k$).

> [!PREREQ]
> [TLC di Lindeberg e condizione di Lyapunov](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale), [indipendenza dei record](/probabilita-2/basi-teoria.md#_28-approssimazione-di-poisson-e-record).

<details>
<summary>💡 Suggerimento</summary>

Verifica Lyapunov con $\delta = 1$: $\abs{X_k - p_k} \le 1$, quindi $\abs{X_k - p_k}^3 \le (X_k - p_k)^2$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Centratura.** $Y_k = X_k - p_k$ ha media $0$ e varianza $p_k(1 - p_k)$, e $\abs{Y_k} \le 1$.

**Passo 2 – Lyapunov con δ = 1.**
$$\frac{1}{s_n^3}\sum_{k \le n}\mathbb E\abs{Y_k}^3 \le \frac{1}{s_n^3}\sum_{k \le n}\mathbb E[Y_k^2] = \frac{s_n^2}{s_n^3} = \frac{1}{s_n} \to 0.$$
Quindi vale Lindeberg e il TLC.

**Passo 3 – Record.** Per Rényi $R_n = \sum_{k \le n}I_k$ con $I_k \sim \mathrm{Ber}(\frac1k)$ indipendenti. $\mathbb E[R_n] = H_n = \sum_{k \le n}\frac1k \sim \ln n$ e $s_n^2 = \sum_k\frac1k\big(1 - \frac1k\big) \sim \ln n \to \infty$. Quindi
$$\frac{R_n - H_n}{\sqrt{\sum_k\frac1k(1 - \frac1k)}} \xrightarrow{d} N(0,1), \qquad \text{e con Slutsky} \quad \frac{R_n - \ln n}{\sqrt{\ln n}} \xrightarrow{d} N(0,1).$$

> [!WARNING]
> **Attenzione:** se $s_n^2$ resta limitata (per esempio $p_k = \frac{1}{k^2}$) il TLC **non** vale: per BC I solo un numero finito di $X_k$ vale $1$, e la somma converge q.c. a una variabile discreta.

</details>

---

## Parte VIII – Coupling

### Esercizio 25 ⭐ Variazione totale tra Bernoulli e tra uniformi

1. Calcola $d_{TV}(\mathrm{Ber}(p), \mathrm{Ber}(q))$ e costruisci un maximal coupling con una sola uniforme.
2. Calcola $d_{TV}(\mathrm{Unif}(0,1), \mathrm{Unif}(0,2))$.

> [!PREREQ]
> [Variazione totale e coupling](/probabilita-2/basi-teoria.md#_27-variazione-totale-e-coupling).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Bernoulli.** Con la formula discreta, supponendo $p \le q$:
$$d_{TV} = \frac12\big(\abs{(1-p) - (1-q)} + \abs{p - q}\big) = q - p.$$

**Passo 2 – Coupling.** Con $U \sim \mathrm{Unif}(0,1)$ poni $\hat X = \mathbf 1_{\{U \le p\}}$ e $\hat Y = \mathbf 1_{\{U \le q\}}$. Le marginali sono giuste e $\hat X \ne \hat Y$ esattamente quando $p < U \le q$: $\hat{\mathbb P}(\hat X \ne \hat Y) = q - p = d_{TV}$. È un maximal coupling (ed è anche **monotono**: $\hat X \le \hat Y$).

**Passo 3 – Uniformi.** Le densità sono $g_1 = \mathbf 1_{(0,1)}$ e $g_2 = \frac12\mathbf 1_{(0,2)}$. La massa comune è
$$\gamma = \int (g_1 \wedge g_2) = \int_0^1\frac12\dd x = \frac12, \qquad d_{TV} = 1 - \gamma = \frac12.$$
Il sup è raggiunto in $A^* = \{g_1 > g_2\} = (0,1)$: $P_1(A^*) - P_2(A^*) = 1 - \frac12 = \frac12$. ✓

</details>

---

### Esercizio 26 ⭐⭐ Nessun record dopo il tempo m

(Sviluppo dell'esercizio sui record della Lezione 18.) Siano $X_1, \dots, X_n$ i.i.d. continue, $1 \le m < n$, e $R_{m,n}$ il numero di record nei tempi $m+1, \dots, n$.
1. Calcola **esattamente** $\mathbb P(R_{m,n} = 0)$.
2. Confrontalo con l'approssimazione di Poisson e con la stima dell'errore, per $m = 100$ e $n = 1000$.

> [!PREREQ]
> [Approssimazione di Poisson e record](/probabilita-2/basi-teoria.md#_28-approssimazione-di-poisson-e-record).

<details>
<summary>💡 Suggerimento</summary>

Non ci sono record dopo $m$ se e solo se il massimo di tutti gli $n$ valori sta tra i primi $m$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Calcolo esatto.** $R_{m,n} = 0$ se e solo se il massimo globale è tra $X_1, \dots, X_m$. Per simmetria (le $X_i$ sono scambiabili e senza pareggi) il massimo è in ciascuna posizione con probabilità $\frac1n$:
$$\mathbb P(R_{m,n} = 0) = \frac mn.$$
Verifica con Rényi: $\prod_{k = m+1}^n\big(1 - \frac1k\big) = \prod_{k=m+1}^n\frac{k-1}{k} = \frac mn$ (prodotto telescopico). ✓

**Passo 2 – Poisson.** $\lambda_{m,n} = \sum_{k=101}^{1000}\frac1k \approx 2{,}2981$, quindi $\mathbb P(Z = 0) = e^{-\lambda} \approx 0{,}10045$, contro il valore esatto $\frac{100}{1000} = 0{,}1$.

**Passo 3 – Stima dell'errore.** Il teorema dei piccoli numeri garantisce $\abs{\mathbb P(R \in A) - \mathbb P(Z \in A)} \le \sum_{k=101}^{1000}\frac{1}{k^2} \approx 0{,}00895$ per ogni $A$. L'errore vero su $A = \{0\}$ è $0{,}00045$: la stima è corretta e, come spesso accade, pessimista.

</details>

---

## Parte IX – Catene di Markov

### Esercizio 27 ⭐ Catena a tre stati

Sia
$$
P=\begin{pmatrix}\frac12&\frac12&0\\[2pt]\frac14&\frac12&\frac14\\[2pt]0&\frac12&\frac12\end{pmatrix}.
$$
Classifica gli stati, trova la distribuzione invariante e il tempo medio di ritorno nello stato $1$.

> [!PREREQ]
> [Classificazione](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi), [distribuzione invariante](/probabilita-2/basi-teoria.md#_33-distribuzioni-invarianti).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Classificazione.** $1\leftrightarrow2\leftrightarrow3$: irriducibile. Spazio finito con un'unica classe (chiusa), quindi c'è un'unica invariante, positiva ([mattoncino 33](/probabilita-2/basi-teoria.md#_33-distribuzioni-invarianti)); in termini di [ricorrenza](/probabilita-2/basi-teoria.md#a3-ricorrenza-e-teorema-ergodico-per-le-catene) è ricorrente positiva. $p_{11}>0$, quindi aperiodica.

**Passo 2 – Bilancio dettagliato.** Cerco $\pi$ reversibile:
$$
\pi_1\cdot\tfrac12=\pi_2\cdot\tfrac14,\qquad\pi_2\cdot\tfrac14=\pi_3\cdot\tfrac12 .
$$
Quindi $\pi_2=2\pi_1$, $\pi_3=\pi_1$, e normalizzando
$$
\pi=\Big(\tfrac14,\ \tfrac12,\ \tfrac14\Big).
$$

**Passo 3 – Tempo di ritorno.** Per il [complemento A3](/probabilita-2/basi-teoria.md#a3-ricorrenza-e-teorema-ergodico-per-le-catene), $\mathbb E_1[T_1]=1/\pi_1=4$.

**Passo 4 – Convergenza.** Essendo aperiodica, $P^n\to$ la matrice con tutte le righe uguali a $\pi$ (verificato numericamente con $P^{50}$).

</details>

---

### Esercizio 28 ⭐⭐ Assorbimento

Catena su $\{0,1,2,3\}$: gli stati $0$ e $3$ sono assorbenti; da $1$ e da $2$ si va a sinistra o a destra con probabilità $\frac12$. Classifica gli stati e calcola, partendo da $1$, la probabilità di essere assorbiti in $0$ e il tempo medio di assorbimento.

> [!PREREQ]
> [Classificazione](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Classi.** $\{0\}$ e $\{3\}$ sono classi chiuse, ricorrenti. $\{1,2\}$ è una classe non chiusa, quindi transiente.

**Passo 2 – Probabilità di assorbimento.** Sia $h_i=\mathbb P_i(\text{assorbimento in }0)$. Analisi al primo passo:
$$
h_0=1,\quad h_3=0,\quad h_1=\tfrac12h_0+\tfrac12h_2,\quad h_2=\tfrac12h_1+\tfrac12h_3 .
$$
Quindi $h_2=\frac{h_1}{2}$ e $h_1=\frac12+\frac{h_1}{4}$, cioè $h_1=\frac23$.

**Passo 3 – Tempo medio.** Con $k_i=\mathbb E_i[\tau]$: $k_0=k_3=0$ e $k_i=1+\frac12k_{i-1}+\frac12k_{i+1}$. Per simmetria $k_1=k_2$, quindi $k_1=1+\frac12k_1$, cioè $k_1=2$.

> [!TIP]
> **Strategia di attacco:** è la rovina del giocatore con $a=1$, $b=2$. Infatti $\frac{b}{a+b}=\frac23$ e $ab=2$, come nel [complemento A2](/probabilita-2/basi-teoria.md#a2-teorema-darresto-e-convergenza-delle-martingale), e come la formula della [rovina del giocatore](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi).

</details>

---

### Esercizio 29 ⭐⭐ Aspettare due teste di fila

Si lancia una moneta equa. Usando una catena di Markov, calcola il numero medio di lanci necessari per ottenere **due teste consecutive**. Confrontalo con il numero medio per ottenere "testa seguita da croce".

> [!PREREQ]
> [Tempi medi di assorbimento](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi).

<details>
<summary>💡 Suggerimento</summary>

Stati: $0$ (nessun progresso), $1$ (l'ultimo lancio è testa), $2$ (fatto, assorbente). Scrivi $k_i = 1 + \sum_j p_{ij}k_j$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Catena per TT.** Da $0$: testa va in $1$, croce resta in $0$. Da $1$: testa va in $2$, croce torna in $0$. Con $A = \{2\}$:
$$k_0 = 1 + \tfrac12k_1 + \tfrac12k_0, \qquad k_1 = 1 + \tfrac12k_0 + \tfrac12\cdot 0.$$

**Passo 2 – Soluzione.** Dalla prima $k_0 = 2 + k_1$; sostituendo nella seconda $k_1 = 1 + 1 + \frac{k_1}{2}$, cioè $k_1 = 4$ e $k_0 = 6$. Su uno spazio finito la soluzione è unica, quindi è proprio $k^A$.

**Passo 3 – Catena per TC.** Da $1$ (ultimo lancio testa): croce va in $2$, testa **resta** in $1$. Allora $k_1 = 1 + \frac12k_1$, cioè $k_1 = 2$, e $k_0 = 1 + \frac12k_1 + \frac12k_0$ dà $k_0 = 2 + k_1 = 4$.

**Lettura.** Le due sequenze hanno la stessa probabilità $\frac14$ in ogni coppia di lanci, ma tempi medi diversi ($6$ contro $4$): un "fallimento" a metà di TT ti riporta all'inizio, mentre a metà di TC una testa in più non ti fa perdere nulla.

</details>

---

### Esercizio 30 ⭐⭐ Periodicità e catena "pigra"

Sia
$$P = \begin{pmatrix}0 & 1 & 0 \\ 1/2 & 0 & 1/2 \\ 0 & 1 & 0\end{pmatrix}$$
su $\{1, 2, 3\}$.
1. Trova classi, periodo e distribuzione invariante.
2. $p_{11}^{(n)}$ converge? Che cosa converge invece?
3. Mostra che $Q = \frac12(I + P)$ ha la stessa invariante e che $\mu Q^n \to \pi$ per ogni $\mu$.

> [!PREREQ]
> [Distribuzioni invarianti](/probabilita-2/basi-teoria.md#_33-distribuzioni-invarianti), [periodo e convergenza](/probabilita-2/basi-teoria.md#_34-periodo-e-convergenza-allequilibrio).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Classi e periodo.** $1 \leftrightarrow 2 \leftrightarrow 3$: irriducibile. Ogni passo cambia la parità tra $\{1, 3\}$ e $\{2\}$, quindi si torna in $1$ solo in un numero pari di passi, e $p_{11}^{(2)} = \frac12 > 0$: periodo $d = 2$.

**Passo 2 – Invariante.** Con il bilancio dettagliato: $\pi_1 \cdot 1 = \pi_2\cdot\frac12$ e $\pi_3\cdot 1 = \pi_2\cdot\frac12$. Quindi $\pi_1 = \pi_3 = \frac{\pi_2}{2}$ e
$$\pi = \Big(\frac14, \ \frac12, \ \frac14\Big).$$

**Passo 3 – Niente convergenza puntuale.** $p_{11}^{(n)} = 0$ per $n$ dispari, mentre per $n$ pari $p_{11}^{(n)} = \frac12$ (in due passi da $1$ si torna in $1$ o si va in $3$ con probabilità $\frac12$, e la legge in $\{1,3\}$ resta uniforme). Non converge a $\pi_1 = \frac14$; convergono le medie di Cesàro, $\frac1n\sum_{m < n}p_{11}^{(m)} \to \frac14$.

**Passo 4 – Catena pigra.** $\pi Q = \frac12\pi + \frac12\pi P = \pi$. $Q$ ha $q_{ii} = \frac12 > 0$ (auto-anelli), quindi è aperiodica, ed è irriducibile come $P$. Per il teorema di convergenza esponenziale $\mu Q^n \to \pi$ in variazione totale, per ogni legge iniziale.

> [!TIP]
> **Intuizione:** "lanciare una moneta e restare fermi con probabilità $\frac12$" rompe il ritmo della catena senza cambiare l'equilibrio. È il trucco standard per rendere aperiodica una catena.

</details>

---

## Complementi – Martingale

### Esercizio 31 ⭐⭐⭐ Rovina del giocatore con moneta truccata

Una passeggiata parte da $0$ con passi $+1$ con probabilità $p\neq\frac12$ e $-1$ con probabilità $q=1-p$. Sia $\tau$ il primo istante in cui tocca $-a$ o $b$. Calcola $\mathbb P(S_\tau=b)$.

> [!PREREQ]
> [Martingale](/probabilita-2/basi-teoria.md#a1-martingale), [teorema d'arresto](/probabilita-2/basi-teoria.md#a2-teorema-darresto-e-convergenza-delle-martingale).

<details>
<summary>💡 Suggerimento</summary>

$S_n$ non è una martingala, ma lo è $r^{S_n}$ per un'opportuna base $r$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Martingala.** Con $r=q/p$:
$$
\mathbb E\big[r^{S_{n+1}}\mid\mathcal F_n\big]=r^{S_n}\big(p\,r+q\,r^{-1}\big)=r^{S_n}(q+p)=r^{S_n}.
$$

**Passo 2 – Arresto.** $\tau<\infty$ q.c. (ogni $a+b$ passi c'è probabilità positiva di uscire con passi tutti uguali) e $r^{S_{n\wedge\tau}}$ è limitata tra $r^{-a}$ e $r^b$. Per il teorema d'arresto (caso 2):
$$
1=\mathbb E\big[r^{S_\tau}\big]=r^b\,x+r^{-a}(1-x),\qquad x=\mathbb P(S_\tau=b).
$$

**Passo 3 – Risultato.**
$$
\mathbb P(S_\tau=b)=\frac{1-r^{-a}}{r^b-r^{-a}} .
$$
**Controllo numerico:** con $p=0{,}6$, $a=2$, $b=3$ la formula dà $0{,}6398$, uguale alla soluzione del sistema lineare delle probabilità di uscita. Per $p\to\frac12$ si ritrova $\frac{a}{a+b}$.

</details>

---

### Esercizio 32 ⭐⭐ Urna di Pólya

Un'urna contiene una pallina rossa e una blu. A ogni passo si estrae una pallina, la si rimette e se ne aggiunge una dello stesso colore. Sia $R_n$ la frazione di rosse dopo $n$ passi. Mostra che $R_n$ è una martingala e che converge quasi certamente.

> [!PREREQ]
> [Convergenza delle martingale](/probabilita-2/basi-teoria.md#a2-teorema-darresto-e-convergenza-delle-martingale); per la scambiabilità delle estrazioni vedi [Kochen–Stone e urna di Pólya](/probabilita-2/basi-teoria.md#_14-paleyzygmund-e-kochenstone).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Notazione.** Dopo $n$ passi ci sono $n+2$ palline, di cui $r_n=(n+2)R_n$ rosse.

**Passo 2 – Martingala.** Con probabilità $R_n$ si aggiunge una rossa:
$$
\mathbb E[R_{n+1}\mid\mathcal F_n]=R_n\frac{r_n+1}{n+3}+(1-R_n)\frac{r_n}{n+3}=\frac{r_n+R_n}{n+3}=\frac{R_n(n+3)}{n+3}=R_n .
$$

**Passo 3 – Convergenza.** $0\le R_n\le1$: è una martingala positiva (e limitata), quindi converge q.c. e in $L^p$ per ogni $p$ a un limite $R_\infty$.

> [!NOTE]
> Si dimostra che $R_\infty$ è **uniforme** su $[0,1]$: il limite esiste sempre, ma è casuale. I primi passi "decidono" la composizione futura.

</details>
