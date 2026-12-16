# 🧱 Probabilità II – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Fondamenti con la misura**
1. [Spazi di probabilità](#_1-spazi-di-probabilità)
2. [Variabili aleatorie e leggi](#_2-variabili-aleatorie-e-leggi)
3. [Valore atteso](#_3-valore-atteso)
4. [Indipendenza](#_4-indipendenza)
5. [Lemmi di Borel e Cantelli](#_5-lemmi-di-borel-e-cantelli)
6. [Disuguaglianze fondamentali](#_6-disuguaglianze-fondamentali)

**Teoremi limite**
7. [Modi di convergenza](#_7-modi-di-convergenza)
8. [Funzioni caratteristiche](#_8-funzioni-caratteristiche)
9. [Legge debole dei grandi numeri](#_9-legge-debole-dei-grandi-numeri)
10. [Legge forte dei grandi numeri](#_10-legge-forte-dei-grandi-numeri)
11. [Teorema del limite centrale](#_11-teorema-del-limite-centrale)

**Condizionamento e processi**
12. [Speranza condizionata](#_12-speranza-condizionata)
13. [Martingale e tempi d'arresto](#_13-martingale-e-tempi-darresto)
14. [Teorema d'arresto e convergenza](#_14-teorema-darresto-e-convergenza)
15. [Catene di Markov e classificazione](#_15-catene-di-markov-e-classificazione)
16. [Distribuzione invariante e teorema ergodico](#_16-distribuzione-invariante-e-teorema-ergodico)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta; durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

> [!NOTE]
> Questo corso è la teoria della misura "con un altro vocabolario". Tieni aperte le [basi di Analisi reale](/analisi-reale/basi-teoria.md): misura diventa probabilità, funzione misurabile diventa variabile aleatoria, integrale diventa valore atteso, "q.o." diventa "quasi certamente" (q.c.).

---

## 1. Spazi di probabilità

> [!PREREQ]
> [Analisi reale – Sigma-algebre e misure](/analisi-reale/basi-teoria.md#_1-sigma-algebre-e-misure).

> [!DEF]
> Uno **spazio di probabilità** è una terna $(\Omega,\mathcal F,\mathbb P)$ con $\mathcal F$ una $\sigma$-algebra di sottoinsiemi di $\Omega$ (gli **eventi**) e $\mathbb P$ una misura con $\mathbb P(\Omega)=1$.

Proprietà che seguono dalla $\sigma$-additività:
- $\mathbb P(A^c)=1-\mathbb P(A)$; $\ A\subset B\Rightarrow\mathbb P(A)\le\mathbb P(B)$;
- **subadditività:** $\mathbb P\big(\bigcup_nA_n\big)\le\sum_n\mathbb P(A_n)$;
- **continuità:** se $A_n\uparrow A$ allora $\mathbb P(A_n)\to\mathbb P(A)$; se $A_n\downarrow A$ idem (qui serve la finitezza della misura).

**$\limsup$ e $\liminf$ di eventi.**
$$
\limsup_nA_n=\bigcap_{n}\bigcup_{k\ge n}A_k=\{A_n\text{ accade infinite volte}\},
$$
$$
\liminf_nA_n=\bigcup_n\bigcap_{k\ge n}A_k=\{A_n\text{ accade definitivamente}\}.
$$

> [!THM]
> **Lemma $\pi$-$\lambda$ di Dynkin (uso pratico).** Due probabilità che coincidono su una famiglia $\mathcal C$ chiusa per intersezioni finite coincidono su $\sigma(\mathcal C)$.

Ad esempio una legge su $\R$ è determinata dai valori sugli intervalli $(-\infty,x]$, cioè dalla **funzione di ripartizione**.

---

## 2. Variabili aleatorie e leggi

> [!PREREQ]
> [Analisi reale – Funzioni misurabili](/analisi-reale/basi-teoria.md#_4-funzioni-misurabili-e-semplici).

> [!DEF]
> Una **variabile aleatoria** (v.a.) è una funzione misurabile $X:(\Omega,\mathcal F)\to(\R,\mathcal B(\R))$. La sua **legge** è la misura immagine $\mu_X(B)=\mathbb P(X\in B)$; la **funzione di ripartizione** è $F_X(x)=\mathbb P(X\le x)$.

**Proprietà di $F_X$:** non decrescente, continua a destra, $F(-\infty)=0$, $F(+\infty)=1$. Ogni funzione con queste proprietà è la ripartizione di qualche v.a. (ad esempio $F^{-1}(U)$ con $U$ uniforme).

| Tipo | Descrizione | Esempi |
|---|---|---|
| discreta | $\mu_X=\sum_ip_i\delta_{x_i}$ | Bernoulli, binomiale, Poisson, geometrica |
| assolutamente continua | $\mu_X(B)=\int_Bf_X\dd x$ | uniforme, esponenziale, gaussiana |
| singolare continua | né l'una né l'altra | legge di Cantor |

Per il teorema di Radon–Nikodym, una legge ha densità se e solo se è assolutamente continua rispetto a Lebesgue ([Analisi reale](/analisi-reale/basi-teoria.md#_16-teorema-fondamentale-per-lebesgue-e-radonnikodym)).

> [!DEF]
> La **$\sigma$-algebra generata** da $X$ è $\sigma(X)=\{X^{-1}(B):B\in\mathcal B(\R)\}$: l'informazione che si ottiene osservando $X$.

> [!THM]
> **Lemma di Doob.** $Y$ è $\sigma(X)$-misurabile se e solo se $Y=g(X)$ per qualche $g$ boreliana.

---

## 3. Valore atteso

> [!PREREQ]
> [Analisi reale – Costruzione dell'integrale](/analisi-reale/basi-teoria.md#_5-costruzione-dellintegrale), [convergenza monotona e Fatou](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou), [convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata).

> [!DEF]
> $\mathbb E[X]=\int_\Omega X\dd\mathbb P$, definito se $X\ge0$ (eventualmente $+\infty$) oppure $X\in L^1$, cioè $\mathbb E\abs X<\infty$.

> [!THM]
> **Formula del cambio di variabile.** Per $g$ boreliana con $g(X)\in L^1$ oppure $g\ge0$:
> $$
> \mathbb E[g(X)]=\int_\R g(x)\dd\mu_X(x)=\begin{cases}\sum_ig(x_i)p_i & \text{caso discreto}\\[4pt]\int_\R g(x)f_X(x)\dd x & \text{caso con densità}\end{cases}
> $$

*Prova:* vera per $g=\mathbf 1_B$ per definizione di legge, poi per linearità sulle semplici, per convergenza monotona sulle positive, per differenza sulle integrabili. È lo schema standard ("macchina di Lebesgue").

**I tre teoremi di passaggio al limite**, in linguaggio probabilistico:
- **convergenza monotona:** $0\le X_n\uparrow X$ implica $\mathbb E X_n\uparrow\mathbb EX$;
- **Fatou:** $X_n\ge0$ implica $\mathbb E[\liminf X_n]\le\liminf\mathbb EX_n$;
- **convergenza dominata:** $X_n\to X$ q.c. e $\abs{X_n}\le Y\in L^1$ implicano $\mathbb EX_n\to\mathbb EX$.

**Formula utile per v.a. positive** (da Tonelli):
$$
\mathbb E[X]=\int_0^\infty\mathbb P(X>t)\dd t .
$$

**Varianza e covarianza:** $\operatorname{Var}X=\mathbb E[(X-\mathbb EX)^2]=\mathbb EX^2-(\mathbb EX)^2$, $\ \operatorname{Cov}(X,Y)=\mathbb E[XY]-\mathbb EX\,\mathbb EY$.

---

## 4. Indipendenza

> [!PREREQ]
> [Mattoncini 1](#_1-spazi-di-probabilità)–[3](#_3-valore-atteso); [Fubini–Tonelli](/analisi-reale/basi-teoria.md#_9-fubini-e-tonelli).

> [!DEF]
> Le $\sigma$-algebre $\mathcal G_1,\dots,\mathcal G_n$ sono **indipendenti** se $\mathbb P(A_1\cap\dots\cap A_n)=\prod_i\mathbb P(A_i)$ per ogni scelta $A_i\in\mathcal G_i$. Una famiglia infinita lo è se lo è ogni sottofamiglia finita. Le v.a. sono indipendenti se lo sono le $\sigma(X_i)$.

> [!THM]
> Sono equivalenti:
> 1. $X_1,\dots,X_n$ indipendenti;
> 2. la legge congiunta è il prodotto delle marginali: $\mu_{(X_1,\dots,X_n)}=\mu_{X_1}\otimes\dots\otimes\mu_{X_n}$;
> 3. $F_{(X_1,\dots,X_n)}(x_1,\dots,x_n)=\prod_iF_{X_i}(x_i)$ per ogni $x$;
> 4. $\mathbb E\big[\prod_ig_i(X_i)\big]=\prod_i\mathbb E[g_i(X_i)]$ per ogni $g_i$ boreliana limitata.

*Idea:* 1 ⇔ 3 per il lemma di Dynkin (le semirette generano i boreliani), 2 ⇔ 4 per Fubini.

**Conseguenze.**
- Indipendenti in $L^2$ implica non correlate: $\operatorname{Cov}=0$, quindi $\operatorname{Var}(\sum X_i)=\sum\operatorname{Var}X_i$.
- **Convoluzione:** se $X,Y$ sono indipendenti con densità, $f_{X+Y}=f_X*f_Y$.
- **Raggruppamento:** funzioni di blocchi disgiunti di v.a. indipendenti sono indipendenti.

> [!WARNING]
> **Attenzione:** non correlate **non** implica indipendenti. Con $X\sim N(0,1)$ e $Y=X^2$: $\operatorname{Cov}(X,Y)=\mathbb EX^3=0$, ma $Y$ è funzione di $X$.

> [!THM]
> **Legge 0-1 di Kolmogorov.** Sia $(X_n)$ una successione di v.a. indipendenti e $\mathcal T=\bigcap_n\sigma(X_n,X_{n+1},\dots)$ la $\sigma$-algebra **di coda**. Ogni $A\in\mathcal T$ ha $\mathbb P(A)\in\{0,1\}$.

**Dimostrazione.** $A$ è indipendente da $\sigma(X_1,\dots,X_n)$ per ogni $n$ (perché $A\in\sigma(X_{n+1},\dots)$), quindi dall'algebra $\bigcup_n\sigma(X_1,\dots,X_n)$, quindi (Dynkin) da $\sigma(X_1,X_2,\dots)\ni A$. Allora $A$ è indipendente da sé stesso: $\mathbb P(A)=\mathbb P(A)^2$. $\square$

Esempi di eventi di coda: "$\sum X_n$ converge", "$\frac1n\sum_{k\le n}X_k$ converge". Non lo è "$\sum X_n>0$".

---

## 5. Lemmi di Borel e Cantelli

> [!PREREQ]
> [Mattoncini 1](#_1-spazi-di-probabilità) e [4](#_4-indipendenza).

> [!THM]
> **Primo lemma.** Se $\sum_n\mathbb P(A_n)<\infty$, allora $\mathbb P(\limsup A_n)=0$.
> **Secondo lemma.** Se gli $A_n$ sono **indipendenti** e $\sum_n\mathbb P(A_n)=\infty$, allora $\mathbb P(\limsup A_n)=1$.

**Dimostrazione (primo).** Per ogni $n$, $\limsup A_k\subset\bigcup_{k\ge n}A_k$, quindi
$$
\mathbb P(\limsup A_k)\le\sum_{k\ge n}\mathbb P(A_k)\xrightarrow[n\to\infty]{}0 .
$$
(Alternativa elegante: $N=\sum\mathbf 1_{A_n}$ ha $\mathbb EN<\infty$ per convergenza monotona, quindi $N<\infty$ q.c.) $\square$

**Dimostrazione (secondo).** Basta $\mathbb P\big(\bigcap_{k\ge n}A_k^c\big)=0$ per ogni $n$. Per indipendenza e $1-x\le e^{-x}$:
$$
\mathbb P\Big(\bigcap_{k=n}^{m}A_k^c\Big)=\prod_{k=n}^m\big(1-\mathbb P(A_k)\big)\le\exp\Big(-\sum_{k=n}^m\mathbb P(A_k)\Big)\xrightarrow[m\to\infty]{}0 .
$$
Per continuità dall'alto si conclude. $\square$

> [!TIP]
> **Strategia di attacco:** il primo lemma è lo strumento standard per dimostrare convergenze **quasi certe**: si mostra che $\mathbb P(\abs{X_n-X}>\varepsilon)$ è sommabile.

---

## 6. Disuguaglianze fondamentali

> [!PREREQ]
> [Mattoncino 3](#_3-valore-atteso); [Analisi reale – Hölder e Minkowski](/analisi-reale/basi-teoria.md#_10-hölder-e-minkowski).

> [!THM]
> **Markov.** Se $X\ge0$ e $a>0$: $\ \mathbb P(X\ge a)\le\dfrac{\mathbb EX}{a}$.
> **Chebyshev.** Se $X\in L^2$: $\ \mathbb P(\abs{X-\mathbb EX}\ge a)\le\dfrac{\operatorname{Var}X}{a^2}$.

*Prova:* $a\,\mathbf 1_{\{X\ge a\}}\le X$; si prende il valore atteso. Chebyshev è Markov applicata a $(X-\mathbb EX)^2$.

> [!THM]
> **Jensen.** Se $\varphi$ è convessa e $X,\varphi(X)\in L^1$: $\ \varphi(\mathbb EX)\le\mathbb E[\varphi(X)]$.

*Prova:* una funzione convessa sta sopra le sue rette di supporto: $\varphi(x)\ge\varphi(m)+c\,(x-m)$ con $m=\mathbb EX$. Si prende il valore atteso. $\square$

Conseguenze: $(\mathbb EX)^2\le\mathbb EX^2$; $\ \norm X_p\le\norm X_q$ per $p\le q$ (su uno spazio di probabilità: $L^q\subset L^p$).

**Cauchy–Schwarz:** $\abs{\mathbb E[XY]}\le\sqrt{\mathbb EX^2\,\mathbb EY^2}$; quindi il **coefficiente di correlazione** sta in $[-1,1]$.

---

## 7. Modi di convergenza

> [!PREREQ]
> [Mattoncini 3](#_3-valore-atteso), [5](#_5-lemmi-di-borel-e-cantelli), [6](#_6-disuguaglianze-fondamentali); [Analisi reale – Tipi di convergenza](/analisi-reale/basi-teoria.md#_12-tipi-di-convergenza).

> [!DEF]
> - **Quasi certa:** $\mathbb P(X_n\to X)=1$.
> - **In probabilità:** $\mathbb P(\abs{X_n-X}>\varepsilon)\to0$ per ogni $\varepsilon>0$.
> - **In $L^p$:** $\mathbb E\abs{X_n-X}^p\to0$.
> - **In legge (debole):** $\mathbb E[g(X_n)]\to\mathbb E[g(X)]$ per ogni $g$ continua e limitata; equivalentemente $F_{X_n}(x)\to F_X(x)$ in ogni punto di continuità di $F_X$.

> [!THM]
> **Relazioni.**
> $$
> \text{q.c.}\ \Longrightarrow\ \text{in probabilità}\ \Longleftarrow\ L^p,\qquad \text{in probabilità}\ \Longrightarrow\ \text{in legge}.
> $$
> Inoltre:
> 1. la convergenza in probabilità implica quella q.c. **lungo una sottosuccessione**;
> 2. la convergenza in legge a una **costante** implica quella in probabilità.

**Dimostrazione.**
- *$L^p$ ⇒ probabilità:* Markov, $\mathbb P(\abs{X_n-X}>\varepsilon)\le\varepsilon^{-p}\mathbb E\abs{X_n-X}^p$.
- *q.c. ⇒ probabilità:* $\mathbf 1_{\{\abs{X_n-X}>\varepsilon\}}\to0$ q.c., e si applica la convergenza dominata (dominante $1$).
- *Punto 1:* scelgo $n_k$ con $\mathbb P(\abs{X_{n_k}-X}>2^{-k})<2^{-k}$. Per Borel–Cantelli, q.c. definitivamente $\abs{X_{n_k}-X}\le2^{-k}$. $\square$

**Controesempi da sapere.**
- **Probabilità non implica q.c.:** la "macchina da scrivere", indicatrici di intervalli di lunghezza $\frac1k$ che scorrono ripetutamente su $[0,1]$.
- **Q.c. non implica $L^1$:** $X_n=n\,\mathbf 1_{(0,1/n)}$ su $[0,1]$: tende a $0$ q.c., ma $\mathbb EX_n=1$.
- **Legge non implica probabilità:** $X\sim N(0,1)$, $X_n=-X$: stessa legge, ma $\abs{X_n-X}=2\abs X$.

---

## 8. Funzioni caratteristiche

> [!PREREQ]
> [Mattoncini 3](#_3-valore-atteso), [4](#_4-indipendenza), [7](#_7-modi-di-convergenza).

> [!DEF]
> La **funzione caratteristica** di $X$ è
> $$
> \varphi_X(t)=\mathbb E\big[e^{itX}\big]=\int_\R e^{itx}\dd\mu_X(x),\qquad t\in\R .
> $$

**Proprietà.**
1. $\varphi_X(0)=1$, $\abs{\varphi_X}\le1$, $\varphi_X$ è uniformemente continua.
2. $\varphi_{aX+b}(t)=e^{itb}\varphi_X(at)$.
3. **Indipendenza:** se $X,Y$ sono indipendenti, $\varphi_{X+Y}=\varphi_X\varphi_Y$.
4. **Momenti:** se $\mathbb E\abs X^k<\infty$, $\varphi_X$ è $C^k$ e $\varphi_X^{(k)}(0)=i^k\,\mathbb E[X^k]$. In particolare, se $X\in L^2$,
$$
\varphi_X(t)=1+it\,\mathbb EX-\frac{t^2}{2}\mathbb EX^2+o(t^2).
$$

| Legge | $\varphi(t)$ |
|---|---|
| Bernoulli$(p)$ | $1-p+pe^{it}$ |
| Binomiale$(n,p)$ | $(1-p+pe^{it})^n$ |
| Poisson$(\lambda)$ | $e^{\lambda(e^{it}-1)}$ |
| Uniforme$(-a,a)$ | $\dfrac{\sin(at)}{at}$ |
| Esponenziale$(\lambda)$ | $\dfrac{\lambda}{\lambda-it}$ |
| $N(\mu,\sigma^2)$ | $e^{i\mu t-\sigma^2t^2/2}$ |
| Cauchy | $e^{-\abs t}$ |

> [!THM]
> **Unicità.** $\varphi_X=\varphi_Y$ implica $\mu_X=\mu_Y$.
> **Teorema di continuità di Lévy.** $X_n\to X$ in legge se e solo se $\varphi_{X_n}(t)\to\varphi_X(t)$ per ogni $t$. Più precisamente: se $\varphi_{X_n}\to\psi$ puntualmente e $\psi$ è continua in $0$, allora $\psi$ è la funzione caratteristica di una legge $\mu$ e $X_n\to\mu$ in legge.

*Idea:* l'unicità segue dalla formula di inversione. Per Lévy, la continuità in $0$ del limite garantisce la **tensione** (nessuna massa scappa all'infinito), e la tensione più la convergenza delle trasformate identifica il limite.

> [!WARNING]
> **Attenzione:** la Cauchy non ha valore atteso, e infatti $e^{-\abs t}$ non è derivabile in $0$. La media di $n$ Cauchy indipendenti è ancora Cauchy: $\varphi(t/n)^n=e^{-\abs t}$. Niente legge dei grandi numeri senza $L^1$.

---

## 9. Legge debole dei grandi numeri

> [!PREREQ]
> [Chebyshev](#_6-disuguaglianze-fondamentali), [funzioni caratteristiche](#_8-funzioni-caratteristiche).

Sia $S_n=X_1+\dots+X_n$ e $\bar X_n=S_n/n$.

> [!THM]
> **Legge debole ($L^2$).** Se le $X_i$ sono non correlate con $\mathbb EX_i=m$ e $\operatorname{Var}X_i\le C$, allora $\bar X_n\to m$ in $L^2$ e in probabilità.

**Dimostrazione.** $\mathbb E\bar X_n=m$ e, per la non correlazione,
$$
\mathbb E\big[(\bar X_n-m)^2\big]=\operatorname{Var}\bar X_n=\frac{1}{n^2}\sum_i\operatorname{Var}X_i\le\frac Cn\to0 .
$$
La convergenza in probabilità segue da Chebyshev. $\square$

> [!THM]
> **Legge debole di Khinchin.** Se le $X_i$ sono i.i.d. in $L^1$ con media $m$, allora $\bar X_n\to m$ in probabilità.

**Dimostrazione.** Per la proprietà 4 del [mattoncino 8](#_8-funzioni-caratteristiche) (con un solo momento) $\varphi_X(t)=1+imt+o(t)$. Allora
$$
\varphi_{\bar X_n}(t)=\varphi_X\Big(\frac tn\Big)^n=\Big(1+\frac{imt}{n}+o\big(\tfrac1n\big)\Big)^n\to e^{imt},
$$
la funzione caratteristica della costante $m$. Per Lévy $\bar X_n\to m$ in legge, e quindi in probabilità perché il limite è costante. $\square$

---

## 10. Legge forte dei grandi numeri

> [!PREREQ]
> [Borel–Cantelli](#_5-lemmi-di-borel-e-cantelli), [mattoncino 9](#_9-legge-debole-dei-grandi-numeri).

> [!THM]
> **Legge forte di Kolmogorov.** Se le $X_i$ sono i.i.d., allora
> $$
> \bar X_n\to m\ \text{q.c.}\iff X_1\in L^1\text{ e }\mathbb EX_1=m .
> $$

**Dimostrazione nel caso $\mathbb EX_1^4<\infty$** (quello che si chiede spesso all'esame). Posso supporre $m=0$.

*Passo 1 – Quarto momento.* Sviluppando $S_n^4=\big(\sum X_i\big)^4$, per indipendenza e media nulla sopravvivono solo i termini $X_i^4$ e $X_i^2X_j^2$:
$$
\mathbb ES_n^4=n\,\mathbb EX^4+3n(n-1)\big(\mathbb EX^2\big)^2\le Cn^2 .
$$

*Passo 2 – Markov.* Per $\varepsilon>0$:
$$
\mathbb P(\abs{\bar X_n}>\varepsilon)=\mathbb P(S_n^4>\varepsilon^4n^4)\le\frac{Cn^2}{\varepsilon^4n^4}=\frac{C}{\varepsilon^4n^2},
$$
che è sommabile.

*Passo 3 – Borel–Cantelli.* Q.c. definitivamente $\abs{\bar X_n}\le\varepsilon$. Prendendo $\varepsilon=1/k$ e intersecando su $k$ si ottiene $\bar X_n\to0$ q.c. $\square$

Il caso generale $L^1$ richiede troncamento e la disuguaglianza massimale di Kolmogorov, oppure il teorema di convergenza delle martingale ([mattoncino 14](#_14-teorema-darresto-e-convergenza)).

> [!TIP]
> **Intuizione:** la legge forte giustifica l'interpretazione frequentista. Lanciando una moneta, la frazione di teste tende a $\frac12$ **per quasi ogni successione di lanci**, non solo "con probabilità che tende a 1".

**Applicazione: metodo Monte Carlo.** Se $U_i$ sono uniformi indipendenti su $[0,1]$, allora $\frac1n\sum g(U_i)\to\int_0^1g$ q.c. per ogni $g\in L^1$.

---

## 11. Teorema del limite centrale

> [!PREREQ]
> [Funzioni caratteristiche](#_8-funzioni-caratteristiche).

> [!THM]
> **Teorema del limite centrale (TLC).** Se le $X_i$ sono i.i.d. con $\mathbb EX_i=m$ e $0<\operatorname{Var}X_i=\sigma^2<\infty$, allora
> $$
> Z_n=\frac{S_n-nm}{\sigma\sqrt n}\xrightarrow{\ \text{legge}\ }N(0,1),
> $$
> cioè $\mathbb P(Z_n\le x)\to\Phi(x)=\frac{1}{\sqrt{2\pi}}\int_{-\infty}^xe^{-s^2/2}\dd s$ per ogni $x$.

**Dimostrazione.** Pongo $Y_i=(X_i-m)/\sigma$: media $0$, varianza $1$, e $\varphi_Y(t)=1-\frac{t^2}{2}+o(t^2)$. Per indipendenza
$$
\varphi_{Z_n}(t)=\varphi_Y\Big(\frac{t}{\sqrt n}\Big)^n=\Big(1-\frac{t^2}{2n}+o\big(\tfrac1n\big)\Big)^n\xrightarrow[n\to\infty]{}e^{-t^2/2},
$$
che è la funzione caratteristica di $N(0,1)$. Si conclude con il teorema di Lévy. (Il limite $(1+\frac{a_n}{n})^n\to e^a$ se $a_n\to a$ vale anche per $a_n$ complessi.) $\square$

**Uso pratico.** Per $n$ grande
$$
\mathbb P(a\le S_n\le b)\approx\Phi\Big(\frac{b-nm}{\sigma\sqrt n}\Big)-\Phi\Big(\frac{a-nm}{\sigma\sqrt n}\Big).
$$
Per v.a. a valori interi conviene la **correzione di continuità**: sostituire $a$ con $a-\frac12$ e $b$ con $b+\frac12$.

**Velocità (Berry–Esseen).** Se $\mathbb E\abs X^3<\infty$, l'errore uniforme è al più $C\,\dfrac{\mathbb E\abs{X-m}^3}{\sigma^3\sqrt n}$ con $C<0{,}5$.

> [!WARNING]
> **Attenzione:** il TLC dà convergenza **in legge**, non in probabilità: $Z_n$ non converge a una v.a. fissata. Inoltre approssima bene il centro della distribuzione, non le code estreme.

---

## 12. Speranza condizionata

> [!PREREQ]
> [Analisi reale – Radon–Nikodym](/analisi-reale/basi-teoria.md#_16-teorema-fondamentale-per-lebesgue-e-radonnikodym), [spazi di Hilbert e proiezione](/analisi-reale/basi-teoria.md#_13-spazi-di-hilbert-e-proiezione).

> [!DEF]
> Sia $X\in L^1$ e $\mathcal G\subset\mathcal F$ una sotto-$\sigma$-algebra. La **speranza condizionata** $\mathbb E[X\mid\mathcal G]$ è l'unica (q.c.) v.a. $Y$ tale che:
> 1. $Y$ è $\mathcal G$-misurabile e integrabile;
> 2. $\mathbb E[Y\,\mathbf 1_G]=\mathbb E[X\,\mathbf 1_G]$ per ogni $G\in\mathcal G$.

**Esistenza.**
- *Con Radon–Nikodym:* per $X\ge0$, $\nu(G)=\mathbb E[X\mathbf 1_G]$ è una misura su $\mathcal G$ assolutamente continua rispetto a $\mathbb P|_{\mathcal G}$; $Y=\frac{\mathrm d\nu}{\mathrm d\mathbb P}$.
- *Con Hilbert (per $X\in L^2$):* $Y$ è la **proiezione ortogonale** di $X$ sul sottospazio chiuso $L^2(\mathcal G)$. È la migliore approssimazione di $X$ ai minimi quadrati tra le v.a. $\mathcal G$-misurabili.

**Unicità.** Se $Y,Y'$ soddisfano 1 e 2, con $G=\{Y>Y'\}\in\mathcal G$ si ha $\mathbb E[(Y-Y')\mathbf 1_G]=0$, quindi $Y\le Y'$ q.c.; per simmetria $Y=Y'$ q.c.

> [!THM]
> **Proprietà.**
> 1. Linearità e monotonia.
> 2. $\mathbb E\big[\mathbb E[X\mid\mathcal G]\big]=\mathbb EX$.
> 3. Se $X$ è $\mathcal G$-misurabile: $\mathbb E[X\mid\mathcal G]=X$. Più in generale, se $Z$ è $\mathcal G$-misurabile e limitata, $\mathbb E[ZX\mid\mathcal G]=Z\,\mathbb E[X\mid\mathcal G]$ ("si estrae ciò che è noto").
> 4. Se $X$ è indipendente da $\mathcal G$: $\mathbb E[X\mid\mathcal G]=\mathbb EX$.
> 5. **Torre:** se $\mathcal H\subset\mathcal G$, $\ \mathbb E\big[\mathbb E[X\mid\mathcal G]\mid\mathcal H\big]=\mathbb E[X\mid\mathcal H]$.
> 6. Jensen condizionata, convergenza monotona e dominata condizionate.

**Casi concreti.**
- $\mathcal G$ generata da una partizione finita $\{B_1,\dots,B_k\}$ con $\mathbb P(B_j)>0$:
$$
\mathbb E[X\mid\mathcal G]=\sum_j\frac{\mathbb E[X\mathbf 1_{B_j}]}{\mathbb P(B_j)}\,\mathbf 1_{B_j}.
$$
- Coppia $(X,Y)$ con densità congiunta $f$: $\mathbb E[X\mid Y]=h(Y)$ con
$$
h(y)=\frac{\int x\,f(x,y)\dd x}{\int f(x,y)\dd x}.
$$

---

## 13. Martingale e tempi d'arresto

> [!PREREQ]
> [Mattoncino 12](#_12-speranza-condizionata).

> [!DEF]
> Una **filtrazione** è una successione crescente di $\sigma$-algebre $\mathcal F_0\subset\mathcal F_1\subset\dots\subset\mathcal F$ (l'informazione disponibile al tempo $n$). Un processo $(M_n)$ adattato e integrabile è una
> - **martingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]=M_n$;
> - **supermartingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]\le M_n$;
> - **sottomartingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]\ge M_n$.

Per una martingala $\mathbb EM_n=\mathbb EM_0$ per ogni $n$ (proprietà 2 e torre).

**Esempi.**
1. **Passeggiata simmetrica:** $S_n=\sum_{i\le n}\xi_i$ con $\xi_i=\pm1$ equiprobabili.
2. $S_n^2-n$ è una martingala (stessa filtrazione).
3. **Martingala esponenziale:** per $\xi_i$ i.i.d., $M_n=\dfrac{e^{\theta S_n}}{\mathbb E[e^{\theta\xi}]^n}$.
4. **Martingala di Doob:** $M_n=\mathbb E[X\mid\mathcal F_n]$ per $X\in L^1$ fissata.
5. Se $M$ è una martingala e $\varphi$ convessa con $\varphi(M_n)\in L^1$, $\varphi(M_n)$ è una sottomartingala (Jensen).

> [!DEF]
> $\tau:\Omega\to\N\cup\{\infty\}$ è un **tempo d'arresto** se $\{\tau=n\}\in\mathcal F_n$ per ogni $n$: per decidere se fermarsi al tempo $n$ basta ciò che si è visto fino a $n$.

Esempi: il primo istante in cui $S_n$ raggiunge un livello $a$ è un tempo d'arresto; l'**ultimo** istante in cui lo fa no (richiede di conoscere il futuro).

> [!THM]
> **Martingala arrestata.** Se $M$ è una martingala e $\tau$ un tempo d'arresto, $M_{n\wedge\tau}$ è una martingala. In particolare $\mathbb E[M_{n\wedge\tau}]=\mathbb EM_0$.

*Prova:* $M_{n\wedge\tau}=M_0+\sum_{k=1}^n\mathbf 1_{\{\tau\ge k\}}(M_k-M_{k-1})$, e $\{\tau\ge k\}=\{\tau\le k-1\}^c\in\mathcal F_{k-1}$. Ogni incremento ha speranza condizionata nulla. $\square$

> [!TIP]
> **Intuizione:** una martingala è un **gioco equo**. Il teorema dice che nessuna strategia di uscita dal gioco (che non legga il futuro) cambia il guadagno atteso, almeno su un orizzonte finito.

---

## 14. Teorema d'arresto e convergenza

> [!PREREQ]
> [Mattoncino 13](#_13-martingale-e-tempi-darresto); [convergenza dominata](#_3-valore-atteso).

> [!THM]
> **Teorema d'arresto opzionale (Doob).** Sia $M$ una martingala e $\tau$ un tempo d'arresto. Vale
> $$
> \mathbb E[M_\tau]=\mathbb E[M_0]
> $$
> in ciascuno dei casi:
> 1. $\tau\le N$ limitato;
> 2. $\tau<\infty$ q.c. e $\abs{M_{n\wedge\tau}}\le C$ per ogni $n$;
> 3. $\mathbb E\tau<\infty$ e gli incrementi sono limitati: $\abs{M_{n+1}-M_n}\le C$.

**Dimostrazione.** Il caso 1 è la martingala arrestata con $n=N$. Nei casi 2 e 3, $M_{n\wedge\tau}\to M_\tau$ q.c., e serve una dominazione per passare al limite in $\mathbb E[M_{n\wedge\tau}]=\mathbb EM_0$. Nel caso 2 la dominante è $C$; nel caso 3 è $\abs{M_0}+C\tau\in L^1$. $\square$

**Applicazione: rovina del giocatore.** Passeggiata simmetrica da $0$, $\tau$ il primo istante in cui tocca $-a$ o $b$ ($a,b>0$).
- Da $\mathbb ES_\tau=0$ (caso 2): $\ \mathbb P(S_\tau=b)=\dfrac{a}{a+b}$.
- Da $\mathbb E[S_\tau^2-\tau]=0$ (caso 3, dopo aver mostrato $\mathbb E\tau<\infty$): $\ \mathbb E\tau=ab$.

> [!WARNING]
> **Attenzione:** senza ipotesi il teorema è falso. Con $\tau$ il primo istante in cui $S_n=1$: $\tau<\infty$ q.c. ma $\mathbb ES_\tau=1\neq0$. Infatti $\mathbb E\tau=\infty$ e $S_{n\wedge\tau}$ non è limitata dal basso.

> [!THM]
> **Teorema di convergenza delle martingale (Doob).** Se $M$ è una sottomartingala con $\sup_n\mathbb E[M_n^+]<\infty$, allora $M_n$ converge q.c. a una v.a. $M_\infty\in L^1$.
> In particolare: **una martingala positiva converge quasi certamente**.

*Idea della prova:* la **disuguaglianza degli attraversamenti** stima il numero medio di volte in cui $M_n$ attraversa una banda $[a,b]$ con $\frac{\mathbb E(M_n-a)^+}{b-a}$. Se il $\sup$ è finito, il numero di attraversamenti è finito q.c. per ogni $a<b$ razionali, e questo impedisce l'oscillazione.

**Complementi.** Se $M$ è limitata in $L^p$ con $p>1$, la convergenza è anche in $L^p$. Se $M$ è **uniformemente integrabile**, la convergenza è in $L^1$ e $M_n=\mathbb E[M_\infty\mid\mathcal F_n]$.

---

## 15. Catene di Markov e classificazione

> [!PREREQ]
> [Speranza condizionata](#_12-speranza-condizionata); matrici: [Geometria I – Autovalori](/geometria-1/basi-teoria.md#_1-autovalori-e-autovettori).

> [!DEF]
> Una **catena di Markov** su uno spazio degli stati $E$ finito o numerabile, con **matrice di transizione** $P=(p_{ij})$ (righe non negative a somma $1$), è un processo $(X_n)$ con
> $$
> \mathbb P(X_{n+1}=j\mid X_0,\dots,X_{n-1},X_n=i)=p_{ij}.
> $$
> Il futuro dipende dal passato solo attraverso il presente.

**Chapman–Kolmogorov.** $\mathbb P(X_n=j\mid X_0=i)=(P^n)_{ij}$. Se $X_0$ ha legge $\mu$ (vettore riga), $X_n$ ha legge $\mu P^n$.

> [!DEF]
> - $j$ è **accessibile** da $i$ ($i\to j$) se $(P^n)_{ij}>0$ per qualche $n\ge0$; $i$ e $j$ **comunicano** se $i\to j$ e $j\to i$. Le classi di comunicazione partizionano $E$; la catena è **irriducibile** se c'è una sola classe.
> - $i$ è **ricorrente** se $\mathbb P_i(\text{ritorno in }i)=1$, **transiente** altrimenti. Ricorrente **positivo** se il tempo medio di ritorno $m_i=\mathbb E_i[T_i]$ è finito, **nullo** se è infinito.
> - Il **periodo** di $i$ è $d_i=\gcd\{n\ge1:(P^n)_{ii}>0\}$; $i$ è **aperiodico** se $d_i=1$.

> [!THM]
> **Criterio di ricorrenza.** $i$ è ricorrente se e solo se
> $$
> \sum_{n\ge1}(P^n)_{ii}=\infty .
> $$
> Ricorrenza, transienza e periodo sono **proprietà di classe**.

**Dimostrazione (criterio).** Sia $f=\mathbb P_i(\text{ritorno})$. Per la proprietà di Markov forte, il numero di visite $N_i$ in $i$ è geometrico: $\mathbb P_i(N_i\ge k)=f^k$. Quindi
$$
\sum_n(P^n)_{ii}=\mathbb E_i[N_i]=\sum_{k\ge1}f^k,
$$
che è infinito se e solo se $f=1$. $\square$

**Esempio: passeggiata simmetrica su $\Z^d$.** $(P^{2n})_{00}\sim c\,n^{-d/2}$, quindi la serie diverge per $d=1,2$ e converge per $d\ge3$ (**teorema di Pólya**): l'ubriaco torna a casa, l'uccello ubriaco forse no.

**Spazio finito.** Ogni classe **chiusa** (da cui non si esce) è ricorrente positiva; ogni classe non chiusa è transiente.

---

## 16. Distribuzione invariante e teorema ergodico

> [!PREREQ]
> [Mattoncino 15](#_15-catene-di-markov-e-classificazione); [legge forte](#_10-legge-forte-dei-grandi-numeri).

> [!DEF]
> Una misura di probabilità $\pi$ su $E$ è **invariante** (o stazionaria) se $\pi P=\pi$, cioè $\pi_j=\sum_i\pi_ip_{ij}$. Se $X_0\sim\pi$, allora $X_n\sim\pi$ per ogni $n$.
> $\pi$ è **reversibile** se vale il **bilancio dettagliato** $\pi_ip_{ij}=\pi_jp_{ji}$ per ogni $i,j$. Una legge reversibile è invariante (si somma su $i$).

> [!THM]
> **Esistenza e unicità.** Una catena irriducibile ha una distribuzione invariante se e solo se è ricorrente positiva. In tal caso $\pi$ è unica e
> $$
> \pi_i=\frac{1}{m_i}=\frac{1}{\mathbb E_i[T_i]}.
> $$

> [!THM]
> **Teorema ergodico.** Se la catena è irriducibile e ricorrente positiva, per ogni legge iniziale e ogni $g$ limitata
> $$
> \frac1n\sum_{k=0}^{n-1}g(X_k)\xrightarrow{\ \text{q.c.}\ }\sum_i\pi_ig(i).
> $$
> Con $g=\mathbf 1_{\{i\}}$: la frazione di tempo passata in $i$ tende a $\pi_i$.

*Idea:* i tratti tra ritorni successivi in uno stato fissato sono i.i.d. (Markov forte), e si applica la legge forte dei grandi numeri ai cicli.

> [!THM]
> **Convergenza all'equilibrio.** Se la catena è irriducibile, ricorrente positiva e **aperiodica**, allora per ogni $i,j$
> $$
> (P^n)_{ij}\xrightarrow[n\to\infty]{}\pi_j .
> $$

*Idea:* **accoppiamento**. Si fanno evolvere due copie indipendenti, una da $i$ e una da $\pi$. L'aperiodicità garantisce che la catena prodotto sia irriducibile, quindi le due copie si incontrano in un tempo finito q.c.; da lì in poi hanno la stessa legge.

> [!WARNING]
> **Attenzione:** senza aperiodicità $P^n$ può non convergere. La catena su $\{1,2\}$ con $p_{12}=p_{21}=1$ ha $\pi=(\frac12,\frac12)$, ma $P^n$ alterna tra $I$ e $P$. Il teorema ergodico per le medie temporali però vale lo stesso.

**Spazio finito e Perron–Frobenius.** Se $P$ è irriducibile e aperiodica su $E$ finito, $1$ è autovalore semplice e tutti gli altri autovalori hanno modulo $<1$. La velocità di convergenza all'equilibrio è governata dal secondo autovalore più grande in modulo.
