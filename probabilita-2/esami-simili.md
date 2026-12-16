# 🏋️ Probabilità II – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve.

---

## Parte A – Fondamenti e convergenze

### Esercizio 1 ⭐⭐⭐ Massimi di esponenziali

Siano $X_n$ i.i.d. esponenziali di parametro $1$. Dimostra che
$$
\limsup_{n\to\infty}\frac{X_n}{\ln n}=1\quad\text{q.c.}
$$

> [!PREREQ]
> [Lemmi di Borel e Cantelli](/probabilita-2/basi-teoria.md#_5-lemmi-di-borel-e-cantelli).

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

### Esercizio 2 ⭐ Tre convergenze a confronto

Su $([0,1],\mathcal B,\lambda)$ sia $X_n=n\,\mathbf 1_{(0,1/n)}$. Studia la convergenza q.c., in probabilità, in $L^1$ e in legge.

> [!PREREQ]
> [Modi di convergenza](/probabilita-2/basi-teoria.md#_7-modi-di-convergenza).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Q.c.** Per ogni $\omega\in(0,1]$, appena $\frac1n<\omega$ si ha $X_n(\omega)=0$. Quindi $X_n\to0$ q.c.

**In probabilità e in legge.** Seguono dalla convergenza q.c.: $\mathbb P(X_n>\varepsilon)=\frac1n\to0$.

**In $L^1$: no.** $\mathbb E\abs{X_n-0}=n\cdot\frac1n=1$ per ogni $n$.

> [!TIP]
> **Intuizione:** la massa "scappa" in un picco sempre più alto e stretto. Manca una dominante integrabile (o l'uniforme integrabilità), quindi la convergenza dominata non si applica.

</details>

---

### Esercizio 3 ⭐⭐ Legge dei piccoli numeri

Sia $X_n\sim\mathrm{Bin}(n,\lambda/n)$. Usando le funzioni caratteristiche, mostra che $X_n\to\mathrm{Poisson}(\lambda)$ in legge. Deduci che la somma di due Poisson indipendenti di parametri $\lambda,\mu$ è Poisson$(\lambda+\mu)$.

> [!PREREQ]
> [Funzioni caratteristiche](/probabilita-2/basi-teoria.md#_8-funzioni-caratteristiche).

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

### Esercizio 4 ⭐⭐ Somma di 100 dadi

Si lanciano $100$ dadi equi. Stima con il TLC la probabilità che la somma sia almeno $380$.

> [!PREREQ]
> [Teorema del limite centrale](/probabilita-2/basi-teoria.md#_11-teorema-del-limite-centrale).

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

### Esercizio 5 ⭐⭐ Quanti campioni servono?

Si vuole stimare una probabilità $p$ con la frequenza empirica $\bar X_n$ di $n$ prove indipendenti, in modo che $\mathbb P(\abs{\bar X_n-p}\ge0{,}01)\le0{,}05$ qualunque sia $p$. Quanto deve essere grande $n$ secondo Chebyshev? E secondo il TLC?

> [!PREREQ]
> [Disuguaglianze](/probabilita-2/basi-teoria.md#_6-disuguaglianze-fondamentali), [legge debole](/probabilita-2/basi-teoria.md#_9-legge-debole-dei-grandi-numeri), [TLC](/probabilita-2/basi-teoria.md#_11-teorema-del-limite-centrale).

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

## Parte B – Speranza condizionata

### Esercizio 6 ⭐⭐ Uniforme sul triangolo

$(X,Y)$ è uniforme sul triangolo $T=\{0<y<x<1\}$. Calcola $\mathbb E[Y\mid X]$ e $\mathbb E[X\mid Y]$, e verifica la proprietà $\mathbb E[\mathbb E[Y\mid X]]=\mathbb EY$.

> [!PREREQ]
> [Speranza condizionata](/probabilita-2/basi-teoria.md#_12-speranza-condizionata).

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

### Esercizio 7 ⭐⭐ Simmetria

Siano $X,Y$ i.i.d. integrabili e $S=X+Y$. Mostra che $\mathbb E[X\mid S]=\frac S2$.

> [!PREREQ]
> [Speranza condizionata](/probabilita-2/basi-teoria.md#_12-speranza-condizionata).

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

## Parte C – Martingale

### Esercizio 8 ⭐⭐⭐ Rovina del giocatore con moneta truccata

Una passeggiata parte da $0$ con passi $+1$ con probabilità $p\neq\frac12$ e $-1$ con probabilità $q=1-p$. Sia $\tau$ il primo istante in cui tocca $-a$ o $b$. Calcola $\mathbb P(S_\tau=b)$.

> [!PREREQ]
> [Martingale](/probabilita-2/basi-teoria.md#_13-martingale-e-tempi-darresto), [teorema d'arresto](/probabilita-2/basi-teoria.md#_14-teorema-darresto-e-convergenza).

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

### Esercizio 9 ⭐⭐ Urna di Pólya

Un'urna contiene una pallina rossa e una blu. A ogni passo si estrae una pallina, la si rimette e se ne aggiunge una dello stesso colore. Sia $R_n$ la frazione di rosse dopo $n$ passi. Mostra che $R_n$ è una martingala e che converge quasi certamente.

> [!PREREQ]
> [Convergenza delle martingale](/probabilita-2/basi-teoria.md#_14-teorema-darresto-e-convergenza).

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

---

## Parte D – Catene di Markov

### Esercizio 10 ⭐ Catena a tre stati

Sia
$$
P=\begin{pmatrix}\frac12&\frac12&0\\[2pt]\frac14&\frac12&\frac14\\[2pt]0&\frac12&\frac12\end{pmatrix}.
$$
Classifica gli stati, trova la distribuzione invariante e il tempo medio di ritorno nello stato $1$.

> [!PREREQ]
> [Classificazione](/probabilita-2/basi-teoria.md#_15-catene-di-markov-e-classificazione), [distribuzione invariante](/probabilita-2/basi-teoria.md#_16-distribuzione-invariante-e-teorema-ergodico).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Classificazione.** $1\leftrightarrow2\leftrightarrow3$: irriducibile. Spazio finito, quindi ricorrente positiva. $p_{11}>0$, quindi aperiodica.

**Passo 2 – Bilancio dettagliato.** Cerco $\pi$ reversibile:
$$
\pi_1\cdot\tfrac12=\pi_2\cdot\tfrac14,\qquad\pi_2\cdot\tfrac14=\pi_3\cdot\tfrac12 .
$$
Quindi $\pi_2=2\pi_1$, $\pi_3=\pi_1$, e normalizzando
$$
\pi=\Big(\tfrac14,\ \tfrac12,\ \tfrac14\Big).
$$

**Passo 3 – Tempo di ritorno.** $\mathbb E_1[T_1]=1/\pi_1=4$.

**Passo 4 – Convergenza.** Essendo aperiodica, $P^n\to$ la matrice con tutte le righe uguali a $\pi$ (verificato numericamente con $P^{50}$).

</details>

---

### Esercizio 11 ⭐⭐ Assorbimento

Catena su $\{0,1,2,3\}$: gli stati $0$ e $3$ sono assorbenti; da $1$ e da $2$ si va a sinistra o a destra con probabilità $\frac12$. Classifica gli stati e calcola, partendo da $1$, la probabilità di essere assorbiti in $0$ e il tempo medio di assorbimento.

> [!PREREQ]
> [Classificazione](/probabilita-2/basi-teoria.md#_15-catene-di-markov-e-classificazione).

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
> **Strategia di attacco:** è la rovina del giocatore con $a=1$, $b=2$. Infatti $\frac{b}{a+b}=\frac23$ e $ab=2$, come nel mattoncino 14.

</details>

---

### Esercizio 12 ⭐⭐ Sequenze che si ripetono

Si lancia una moneta equa infinite volte. Mostra che quasi certamente la sequenza "TTTTT" (cinque teste di fila) compare infinite volte.

> [!PREREQ]
> [Secondo lemma di Borel–Cantelli](/probabilita-2/basi-teoria.md#_5-lemmi-di-borel-e-cantelli).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Blocchi disgiunti.** Sia $A_k$ l'evento "i lanci $5k+1,\dots,5k+5$ sono tutti teste". Gli $A_k$ dipendono da blocchi disgiunti di lanci, quindi sono **indipendenti**.

**Passo 2 – Serie.** $\mathbb P(A_k)=2^{-5}$ e $\sum_k2^{-5}=\infty$.

**Passo 3 – Conclusione.** Per il secondo lemma $\mathbb P(\limsup A_k)=1$: infiniti blocchi sono tutti teste.

> [!WARNING]
> **Attenzione:** gli eventi "i lanci $n,\dots,n+4$ sono teste" per $n$ consecutivi **non** sono indipendenti (si sovrappongono). Il trucco dei blocchi disgiunti è indispensabile per usare il secondo lemma.

</details>
