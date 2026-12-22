# 🧱 Analisi reale – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Misura**

1. [Sigma-algebre e misure](#_1-sigma-algebre-e-misure)
2. [Misura esterna e Carathéodory](#_2-misura-esterna-e-carathéodory)
3. [Misura di Lebesgue e insieme di Vitali](#_3-misura-di-lebesgue-e-insieme-di-vitali)
4. [Funzioni misurabili e semplici](#_4-funzioni-misurabili-e-semplici)

**Parte II – Integrale di Lebesgue**

5. [Costruzione dell'integrale](#_5-costruzione-dellintegrale)
6. [Convergenza monotona e Fatou](#_6-convergenza-monotona-e-fatou)
7. [Convergenza dominata](#_7-convergenza-dominata)
8. [Riemann e Lebesgue](#_8-riemann-e-lebesgue)
9. [Fubini e Tonelli](#_9-fubini-e-tonelli)

**Parte III – Spazi Lp**

10. [Hölder e Minkowski](#_10-hölder-e-minkowski)
11. [Completezza e densità](#_11-completezza-e-densità)
12. [Tipi di convergenza](#_12-tipi-di-convergenza)

**Parte IV – Hilbert e Fourier**

13. [Spazi di Hilbert e proiezione](#_13-spazi-di-hilbert-e-proiezione)
14. [Sistemi ortonormali e Parseval](#_14-sistemi-ortonormali-e-parseval)

**Parte V – Derivazione**

15. [Variazione limitata e assoluta continuità](#_15-variazione-limitata-e-assoluta-continuità)
16. [Teorema fondamentale per Lebesgue e Radon–Nikodym](#_16-teorema-fondamentale-per-lebesgue-e-radonnikodym)

**📚 Complementi (dagli esercizi d'esame)**

- A1. [Integrali dipendenti da un parametro](#a1-integrali-dipendenti-da-un-parametro)
- A2. [Convoluzione](#a2-convoluzione)
- A3. [Proiezioni su convessi chiusi: le ricette](#a3-proiezioni-su-convessi-chiusi-le-ricette)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. I teoremi di passaggio al limite (sezioni 6–7) sono il cuore del corso: imparali con le ipotesi esatte e con un controesempio per ciascuna. Gli esercizi sono in [Esercizi simili](/analisi-reale/esami-simili.md).

---

## 1. Sigma-algebre e misure

> [!PREREQ]
> Insiemistica: unioni e intersezioni numerabili, leggi di De Morgan. Analisi: serie a termini positivi.

> [!DEF]
> Una **$\sigma$-algebra** su $X$ è una famiglia $\mathcal M$ di sottoinsiemi che contiene $X$, è chiusa per complementare e per **unioni numerabili** (quindi anche per intersezioni numerabili). La **$\sigma$-algebra di Borel** $\mathcal B(\R^n)$ è la più piccola che contiene gli aperti.

> [!DEF]
> Una **misura** su $(X, \mathcal M)$ è $\mu : \mathcal M\to[0, +\infty]$ con $\mu(\emptyset) = 0$ e **$\sigma$-additiva**: per $E_k$ a due a due disgiunti,
> $$\mu\Big(\bigcup_k E_k\Big) = \sum_k\mu(E_k).$$

> [!THM]
> **Proprietà delle misure.**
> 1. **Monotonia:** $E\subseteq F\Rightarrow\mu(E)\le\mu(F)$.
> 2. **Subadditività:** $\mu(\bigcup E_k)\le\sum\mu(E_k)$.
> 3. **Continuità dal basso:** $E_k\uparrow E\Rightarrow\mu(E_k)\to\mu(E)$.
> 4. **Continuità dall'alto:** $E_k\downarrow E$ e $\mu(E_1) < \infty\Rightarrow\mu(E_k)\to\mu(E)$.

**Dimostrazione di 3.** Si pongono $F_1 = E_1$ e $F_k = E_k\setminus E_{k-1}$: sono disgiunti, $\bigcup_{k\le n}F_k = E_n$ e $\bigcup_kF_k = E$. Per la $\sigma$-additività $\mu(E) = \sum_k\mu(F_k) = \lim_n\sum_{k\le n}\mu(F_k) = \lim_n\mu(E_n)$. $\square$

> [!WARNING]
> **Attenzione:** in 4 l'ipotesi $\mu(E_1) < \infty$ serve. Con $E_k = [k, +\infty)$ in $\R$: $E_k\downarrow\emptyset$ ma $\mu(E_k) = +\infty$ per ogni $k$.

---

## 2. Misura esterna e Carathéodory

> [!PREREQ]
> [Misure](#_1-sigma-algebre-e-misure).

> [!DEF]
> **Misura esterna di Lebesgue** di $A\subseteq\R^n$:
> $$\lambda^*(A) = \inf\Big\{\sum_k\abs{R_k} : A\subseteq\bigcup_kR_k,\ R_k\ \text{rettangoli aperti}\Big\},$$
> dove $\abs{R}$ è il volume elementare. È monotona e numerabilmente subadditiva, ma **non** additiva su tutti gli insiemi.

> [!DEF]
> **Criterio di Carathéodory.** $E$ è **misurabile** se per ogni $A\subseteq\R^n$
> $$\lambda^*(A) = \lambda^*(A\cap E) + \lambda^*(A\setminus E).$$

> [!THM]
> **Teorema di Carathéodory.** Per ogni misura esterna $\mu^*$, gli insiemi che soddisfano il criterio formano una $\sigma$-algebra, e la restrizione di $\mu^*$ a essa è una misura **completa** (ogni sottoinsieme di un insieme di misura nulla è misurabile).

> [!TIP]
> **Intuizione:** un insieme è misurabile se "taglia bene" ogni altro insieme: la misura esterna si spezza additivamente lungo il suo bordo. Basta verificare la disuguaglianza $\ge$, perché $\le$ è la subadditività.

---

## 3. Misura di Lebesgue e insieme di Vitali

> [!PREREQ]
> [Carathéodory](#_2-misura-esterna-e-carathéodory).

> [!THM]
> **Proprietà della misura di Lebesgue $\lambda$ su $\R^n$.**
> 1. Gli insiemi di Borel sono misurabili; $\lambda$ di un rettangolo è il suo volume.
> 2. **Invarianza per traslazioni:** $\lambda(E + x) = \lambda(E)$.
> 3. **Regolarità:** per ogni misurabile $E$ e $\varepsilon > 0$ esistono $C\subseteq E\subseteq A$ con $C$ chiuso, $A$ aperto e $\lambda(A\setminus C) < \varepsilon$.
> 4. Ogni insieme numerabile ha misura $0$.

**Dimostrazione di 4.** Se $E = \{x_1, x_2, \dots\}$, si copre $x_k$ con un intervallo di lunghezza $\varepsilon/2^k$: la somma è $\varepsilon$, arbitrario. $\square$

> [!NOTE]
> **L'insieme di Cantor** $C$ ha misura $0$ ma è più che numerabile. Ad ogni passo si tolgono i terzi centrali: in tutto si toglie $\tfrac13 + \tfrac29 + \tfrac4{27} + \dots = \tfrac13\sum_{k\ge0}(\tfrac23)^k = 1$.

> [!THM]
> **Teorema di Vitali.** Esiste un sottoinsieme di $[0,1]$ non misurabile secondo Lebesgue.

**Dimostrazione.** Su $[0,1]$ si considera l'equivalenza $x\sim y\iff x - y\in\Q$. Con l'**assioma della scelta** si prende un insieme $V$ che contiene esattamente un elemento per classe. Siano $q_1, q_2, \dots$ i razionali di $[-1,1]$ e $V_k = V + q_k$. Allora:

- i $V_k$ sono a due a due **disgiunti** (se $v + q_j = v' + q_k$, allora $v\sim v'$, quindi $v = v'$ e $q_j = q_k$);
- $[0,1]\subseteq\bigcup_kV_k\subseteq[-1,2]$ (ogni $x\in[0,1]$ è equivalente a un $v\in V$, e $x - v\in\Q\cap[-1,1]$).

Se $V$ fosse misurabile, per l'invarianza per traslazioni e la $\sigma$-additività
$$1\le\sum_k\lambda(V_k) = \sum_k\lambda(V)\le3.$$
Ma la serie di un termine costante vale $0$ o $+\infty$: assurdo. $\square$

---

## 4. Funzioni misurabili e semplici

> [!PREREQ]
> [$\sigma$-algebre](#_1-sigma-algebre-e-misure).

> [!DEF]
> $f : X\to[-\infty, +\infty]$ è **misurabile** se $\{f > a\}\in\mathcal M$ per ogni $a\in\R$ (equivalentemente con $\ge$, $<$, $\le$). Una proprietà vale **quasi ovunque** (q.o.) se l'insieme dove fallisce ha misura nulla.

> [!THM]
> Somme, prodotti, $\max$, $\min$, $\sup_n$, $\inf_n$, $\limsup_n$, $\liminf_n$ di funzioni misurabili sono misurabili. In particolare il limite puntuale di misurabili è misurabile. Le funzioni continue sono Borel-misurabili.

> [!DEF]
> **Funzione semplice:** $s = \sum_{i=1}^ka_i\,\chi_{E_i}$ con $E_i$ misurabili disgiunti e $a_i\in\R$ (assume un numero finito di valori).

> [!THM]
> **Approssimazione con semplici.** Ogni $f\ge0$ misurabile è limite puntuale di una successione **crescente** di funzioni semplici $0\le s_1\le s_2\le\dots\le f$. Se $f$ è limitata, la convergenza è uniforme.

**Costruzione.** $s_n = \sum_{k=0}^{n2^n - 1}\frac{k}{2^n}\chi_{\{k/2^n\le f < (k+1)/2^n\}} + n\,\chi_{\{f\ge n\}}$. Si divide l'asse delle **ordinate** in intervalli di ampiezza $2^{-n}$: è l'idea di Lebesgue, opposta a quella di Riemann che divide le ascisse.

---

## 5. Costruzione dell'integrale

> [!PREREQ]
> [Funzioni semplici](#_4-funzioni-misurabili-e-semplici).

> [!DEF]
> **In tre passi.**
> 1. Semplice $s = \sum a_i\chi_{E_i}\ge0$: $\int s\dd\mu = \sum a_i\mu(E_i)$ (con $0\cdot\infty = 0$).
> 2. Misurabile $f\ge0$: $\int f\dd\mu = \sup\{\int s : 0\le s\le f,\ s\ \text{semplice}\}\in[0,+\infty]$.
> 3. Misurabile qualsiasi: $f = f^+ - f^-$; $f$ è **integrabile** ($f\in L^1$) se $\int\abs f < \infty$, e allora $\int f = \int f^+ - \int f^-$.

> [!THM]
> **Proprietà.** L'integrale è lineare e monotono su $L^1$; $\abs{\int f}\le\int\abs f$. Se $f\ge0$ e $\int f = 0$, allora $f = 0$ q.o. Funzioni uguali q.o. hanno lo stesso integrale.

> [!THM]
> **Disuguaglianza di Chebyshev (Markov).** Per $f\ge0$ misurabile e $t > 0$:
> $$\mu(\{f\ge t\})\le\frac1t\int f\dd\mu.$$

**Dimostrazione.** $t\,\chi_{\{f\ge t\}}\le f$; si integra. $\square$

---

## 6. Convergenza monotona e Fatou

> [!PREREQ]
> [Costruzione dell'integrale](#_5-costruzione-dellintegrale), [continuità della misura](#_1-sigma-algebre-e-misure).

> [!THM]
> **Teorema di Beppo Levi (convergenza monotona).** Se $0\le f_1\le f_2\le\dots$ sono misurabili e $f_n\to f$ puntualmente, allora
> $$\int f_n\dd\mu\to\int f\dd\mu.$$

**Dimostrazione.** Per monotonia $\int f_n$ cresce e $\lim\int f_n\le\int f$. Viceversa, sia $s\le f$ semplice e $c\in(0,1)$. Gli insiemi $E_n = \{f_n\ge cs\}$ crescono e hanno unione $X$ (dove $s > 0$ si ha $cs < s\le f$, e $f_n\to f$). Allora
$$\int f_n\ge\int_{E_n}f_n\ge c\int_{E_n}s\xrightarrow{n\to\infty}c\int s,$$
per la [continuità dal basso](#_1-sigma-algebre-e-misure) applicata alla misura $E\mapsto\int_Es$. Facendo $c\to1$ e il sup su $s$: $\lim\int f_n\ge\int f$. $\square$

> [!THM]
> **Corollario: serie di funzioni positive.** Se $g_k\ge0$ misurabili, $\displaystyle\int\sum_kg_k = \sum_k\int g_k$.

> [!THM]
> **Lemma di Fatou.** Se $f_n\ge0$ sono misurabili:
> $$\int\liminf_nf_n\dd\mu\le\liminf_n\int f_n\dd\mu.$$

**Dimostrazione.** $g_k = \inf_{n\ge k}f_n$ è crescente, con limite $\liminf f_n$, e $g_k\le f_n$ per $n\ge k$, quindi $\int g_k\le\inf_{n\ge k}\int f_n$. Per Beppo Levi $\int\liminf f_n = \lim\int g_k\le\liminf\int f_n$. $\square$

> [!WARNING]
> **Attenzione:** la disuguaglianza di Fatou può essere stretta. Con $f_n = n\,\chi_{(0,1/n)}$ su $\R$: $f_n\to0$ ovunque, ma $\int f_n = 1$ per ogni $n$. La massa "scappa" concentrandosi.

**🎬 In movimento.** Le funzioni semplici $s_n$ arrotondano $f$ per difetto ai multipli di $2^{-n}$: crescono con $n$ e i loro integrali salgono fino a $\int f$, come dice il teorema.

<div class="anim" id="anim-monotona" data-anim="monotona" data-preset="sin">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 7. Convergenza dominata

> [!PREREQ]
> [Fatou](#_6-convergenza-monotona-e-fatou).

> [!THM]
> **Teorema di Lebesgue (convergenza dominata).** Se $f_n\to f$ q.o. ed esiste $g\in L^1$ con $\abs{f_n}\le g$ q.o. per ogni $n$, allora $f\in L^1$ e
> $$\int\abs{f_n - f}\dd\mu\to0, \qquad\text{in particolare}\quad\int f_n\to\int f.$$

**Dimostrazione.** $\abs f\le g$ dà $f\in L^1$. Le funzioni $2g - \abs{f_n - f}$ sono $\ge0$ e tendono a $2g$. Per Fatou:
$$
\begin{aligned}
\int2g &\le\liminf_n\int\big(2g - \abs{f_n - f}\big) \\
&= \int2g - \limsup_n\int\abs{f_n - f}.
\end{aligned}
$$
Poiché $\int2g < \infty$, si semplifica: $\limsup\int\abs{f_n - f}\le0$. $\square$

> [!TIP]
> **Strategia di attacco per $\lim\int f_n$:**
> 1. Trova il limite puntuale $f$.
> 2. Se le $f_n$ sono **positive e crescenti**: Beppo Levi (anche se il limite fa $+\infty$).
> 3. Altrimenti cerca un **dominante** $g\in L^1$ indipendente da $n$: maggiorazioni tipo $\abs{f_n}\le\sup_n\abs{f_n}$, $\frac{nx}{1+n^2x^2}\le\frac12$, $(1 - x/n)^n\le e^{-x}$.
> 4. Se nessun dominante funziona, sospetta che il limite degli integrali **non** sia l'integrale del limite (massa che scappa all'infinito o si concentra).

> [!NOTE]
> **Derivazione sotto il segno di integrale.** Se $F(t) = \int f(x,t)\dd\mu(x)$, $\partial_tf$ esiste e $\abs{\partial_tf(x,t)}\le g(x)\in L^1$ per ogni $t$, allora $F'(t) = \int\partial_tf(x,t)\dd\mu(x)$. È convergenza dominata applicata ai rapporti incrementali (via Lagrange).

---

## 8. Riemann e Lebesgue

> [!PREREQ]
> [Integrale di Lebesgue](#_5-costruzione-dellintegrale), [misura nulla](#_3-misura-di-lebesgue-e-insieme-di-vitali).

> [!THM]
> **Criterio di Lebesgue.** Una funzione limitata $f : [a,b]\to\R$ è integrabile secondo Riemann se e solo se l'insieme dei suoi punti di discontinuità ha misura nulla. In tal caso è Lebesgue-integrabile e i due integrali coincidono.

**Esempio (Dirichlet).** $\chi_{\Q\cap[0,1]}$ è discontinua ovunque: non è Riemann-integrabile. Per Lebesgue vale $\lambda(\Q\cap[0,1]) = 0$, quindi l'integrale è $0$.

**🎬 In movimento.** Riemann suddivide il **dominio** in intervalli; Lebesgue suddivide i **valori** in strati e misura gli insiemi $\{f \ge y\}$ (è la funzione semplice $\varphi_n$ della costruzione dell'integrale). Per una funzione continua le due approssimazioni tendono allo stesso numero, $\int_0^1 f = 0{,}55$.

<div class="anim" id="anim-lebesgue" data-anim="lebesgue" data-preset="leb">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione – integrali impropri.** $\int_0^\infty\frac{\sin x}{x}\dd x$ converge come integrale improprio di Riemann (vale $\pi/2$), ma $\frac{\sin x}{x}\notin L^1(0,\infty)$, perché $\int_0^\infty\frac{\abs{\sin x}}{x} = +\infty$. Per le funzioni positive, invece, improprio di Riemann e Lebesgue coincidono (per Beppo Levi).

---

## 9. Fubini e Tonelli

> [!PREREQ]
> [Beppo Levi e convergenza dominata](#_7-convergenza-dominata), Analisi II: [integrali doppi](/analisi-2/basi-teoria.md#_22-integrali-doppi).

> [!THM]
> **Teorema di Tonelli.** Se $f\ge0$ è misurabile su $X\times Y$ (spazi $\sigma$-finiti), allora
> $$\int_{X\times Y}f = \int_X\Big(\int_Yf(x,y)\dd y\Big)\dd x = \int_Y\Big(\int_Xf(x,y)\dd x\Big)\dd y,$$
> valori $+\infty$ ammessi.
>
> **Teorema di Fubini.** Se $f\in L^1(X\times Y)$, la stessa uguaglianza vale (gli integrali interni sono finiti q.o.).

> [!TIP]
> **Strategia di attacco:** per scambiare l'ordine con $f$ di segno qualsiasi, applica **prima Tonelli a $\abs f$**: se uno qualsiasi degli integrali iterati di $\abs f$ è finito, allora $f\in L^1$ e Fubini si applica.

> [!WARNING]
> **Attenzione:** senza integrabilità gli integrali iterati possono differire. Per $f = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ su $(0,1)^2$:
> $$\int_0^1\!\!\int_0^1f\dd y\dd x = \frac\pi4, \qquad \int_0^1\!\!\int_0^1f\dd x\dd y = -\frac\pi4.$$
> Infatti $\int\abs f = +\infty$ (vicino all'origine $\abs f\sim1/\rho^2$, e in polari $\int\rho^{-2}\rho\dd\rho$ diverge).

---

## 10. Hölder e Minkowski

> [!PREREQ]
> [Integrale di Lebesgue](#_5-costruzione-dellintegrale). Analisi I: convessità.

> [!DEF]
> Per $1\le p < \infty$, $L^p(\mu)$ è lo spazio delle (classi q.o. di) funzioni misurabili con $\norm f_p = \big(\int\abs f^p\big)^{1/p} < \infty$. $L^\infty$: funzioni essenzialmente limitate, $\norm f_\infty = \inf\{M : \abs f\le M\ \text{q.o.}\}$. Gli esponenti $p, q$ sono **coniugati** se $\frac1p + \frac1q = 1$.

> [!THM]
> **Disuguaglianza di Young.** Per $a, b\ge0$ e $p, q$ coniugati con $1 < p < \infty$: $ab\le\dfrac{a^p}{p} + \dfrac{b^q}{q}$.

**Dimostrazione.** Per $a, b > 0$, dalla concavità del logaritmo: $\ln\big(\frac{a^p}p + \frac{b^q}q\big)\ge\frac1p\ln a^p + \frac1q\ln b^q = \ln(ab)$. $\square$

> [!THM]
> **Disuguaglianza di Hölder.** Per $p, q$ coniugati ($1\le p\le\infty$):
> $$\int\abs{fg}\le\norm f_p\,\norm g_q.$$

**Dimostrazione ($1 < p < \infty$).** Se una norma è nulla la funzione è nulla q.o. e la tesi è ovvia. Altrimenti si applica Young a $a = \abs f/\norm f_p$ e $b = \abs g/\norm g_q$ e si integra:
$$\frac{\int\abs{fg}}{\norm f_p\norm g_q}\le\frac1p\cdot\frac{\int\abs f^p}{\norm f_p^p} + \frac1q\cdot\frac{\int\abs g^q}{\norm g_q^q} = \frac1p + \frac1q = 1. \quad\square$$

> [!THM]
> **Disuguaglianza di Minkowski.** $\norm{f + g}_p\le\norm f_p + \norm g_p$ per $1\le p\le\infty$. Quindi $\norm\cdot_p$ è una norma su $L^p$.

**Dimostrazione ($1 < p < \infty$).** Si scrive $\abs{f+g}^p\le\abs f\,\abs{f+g}^{p-1} + \abs g\,\abs{f+g}^{p-1}$ e si applica Hölder a ciascun termine, notando che $(p-1)q = p$:
$$\norm{f+g}_p^p\le\big(\norm f_p + \norm g_p\big)\,\norm{f+g}_p^{p/q}.$$
Si divide per $\norm{f+g}_p^{p/q}$ (se non nullo), usando $p - p/q = 1$. $\square$

> [!THM]
> **Inclusioni su misura finita.** Se $\mu(X) < \infty$ e $1\le p < r\le\infty$, allora $L^r\subseteq L^p$ e
> $$\norm f_p\le\mu(X)^{\frac1p - \frac1r}\,\norm f_r.$$

**Dimostrazione.** Hölder con esponenti $r/p$ e il suo coniugato, applicata a $\abs f^p\cdot1$. $\square$

> [!WARNING]
> **Attenzione:** su misura infinita le inclusioni falliscono in entrambi i versi. In $\R$: $\frac1x\chi_{[1,\infty)}\in L^2\setminus L^1$, mentre $\frac{1}{\sqrt x}\chi_{(0,1)}\in L^1\setminus L^2$.

---

## 11. Completezza e densità

> [!PREREQ]
> [Spazi $L^p$](#_10-hölder-e-minkowski), [Beppo Levi](#_6-convergenza-monotona-e-fatou).

> [!THM]
> **Teorema di Riesz–Fischer.** $L^p$ è **completo** (spazio di Banach) per $1\le p\le\infty$. Inoltre ogni successione di Cauchy in $L^p$ ha una **sottosuccessione convergente q.o.**

**Idea della dimostrazione ($p < \infty$).** Da una successione di Cauchy si estrae $f_{n_k}$ con $\norm{f_{n_{k+1}} - f_{n_k}}_p < 2^{-k}$. La funzione $g = \abs{f_{n_1}} + \sum_k\abs{f_{n_{k+1}} - f_{n_k}}$ ha norma finita per Minkowski e Beppo Levi, quindi è finita q.o.: la serie telescopica converge assolutamente q.o. a un limite $f$. Fatou dà $f\in L^p$ e $f_{n_k}\to f$ in $L^p$; infine una successione di Cauchy con una sottosuccessione convergente converge tutta. $\square$

> [!THM]
> **Densità.** Per $1\le p < \infty$, le funzioni continue a supporto compatto $C_c(\R^n)$ sono dense in $L^p(\R^n)$; anche le funzioni semplici e le funzioni a scala lo sono.

> [!WARNING]
> **Attenzione:** $C_c$ **non** è denso in $L^\infty$: il limite uniforme di continue è continuo, e $\chi_{[0,1]}$ dista almeno $\tfrac12$ da ogni funzione continua nella norma $\infty$.

---

## 12. Tipi di convergenza

> [!PREREQ]
> [Chebyshev](#_5-costruzione-dellintegrale), [convergenza dominata](#_7-convergenza-dominata), [Riesz–Fischer](#_11-completezza-e-densità).

> [!DEF]
> $f_n\to f$ **in misura** se per ogni $\varepsilon > 0$: $\mu(\{\abs{f_n - f} > \varepsilon\})\to0$.

> [!THM]
> **Relazioni.**
> - In $L^p$ $\Rightarrow$ in misura (per Chebyshev: $\mu(\abs{f_n - f} > \varepsilon)\le\varepsilon^{-p}\norm{f_n - f}_p^p$).
> - In misura $\Rightarrow$ esiste una **sottosuccessione** convergente q.o. (Riesz).
> - Q.o. su $\mu(X) < \infty$ $\Rightarrow$ in misura; anzi, **quasi uniformemente** (Egorov).
> - Q.o. con dominante in $L^p$ $\Rightarrow$ in $L^p$ (convergenza dominata).

**Due controesempi da sapere.**

| Successione su $[0,1]$ | q.o. | in misura | in $L^1$ |
|---|---|---|---|
| $n\,\chi_{(0,1/n)}$ | sì (a $0$) | sì | **no** ($\norm{f_n}_1 = 1$) |
| "macchina da scrivere" $\chi_{[j2^{-k},(j+1)2^{-k}]}$ | **no** | sì | sì ($\norm{f_n}_1 = 2^{-k}$) |

Nella macchina da scrivere gli intervalli scorrono su $[0,1]$ restringendosi: ogni punto viene coperto infinite volte (quindi $\limsup f_n = 1$), ma la misura del supporto tende a $0$.

> [!THM]
> **Teorema di Egorov.** Se $\mu(X) < \infty$ e $f_n\to f$ q.o. (con $f$ finita q.o.), per ogni $\delta > 0$ esiste $E$ con $\mu(X\setminus E) < \delta$ su cui $f_n\to f$ uniformemente.

**🎬 In movimento.** I quattro controesempi classici: la successione che va a $0$ ovunque ma con integrale $1$ (fuga in altezza e fuga all'infinito), la macchina da scrivere che va a $0$ in $L^1$ e in misura ma in nessun punto, e $x^n$ che converge puntualmente ma non uniformemente. Trascina $x_0$ e guarda la successione dei valori $f_n(x_0)$.

<div class="anim" id="anim-convergenza" data-anim="convergenza" data-preset="mac">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 13. Spazi di Hilbert e proiezione

> [!PREREQ]
> [Completezza di $L^2$](#_11-completezza-e-densità), Geometria: [spazi euclidei](/geometria-1/basi-teoria.md#_7-spazi-euclidei-e-gramschmidt).

> [!DEF]
> Uno **spazio di Hilbert** è uno spazio vettoriale con prodotto scalare $\langle\cdot,\cdot\rangle$, completo per la norma indotta. L'esempio fondamentale è $L^2(\mu)$ con $\langle f, g\rangle = \int f\bar g\dd\mu$; un altro è $\ell^2$.

> [!THM]
> **Identità del parallelogramma.** $\norm{f + g}^2 + \norm{f - g}^2 = 2\norm f^2 + 2\norm g^2$. Una norma viene da un prodotto scalare se e solo se la soddisfa (per esempio $L^p$ con $p\ne2$ non è di Hilbert).

> [!THM]
> **Teorema della proiezione.** Sia $C\subseteq H$ chiuso, convesso e non vuoto. Per ogni $x\in H$ esiste un **unico** $y\in C$ di distanza minima da $x$. Se $C = M$ è un sottospazio chiuso, $y = P_Mx$ è caratterizzato da $x - y\perp M$, e $H = M\oplus M^\perp$.

**Idea della dimostrazione.** Sia $d = \inf_{c\in C}\norm{x - c}$ e $y_n\in C$ con $\norm{x - y_n}\to d$. Per il parallelogramma applicato a $x - y_n$ e $x - y_m$:
$$\norm{y_n - y_m}^2 = 2\norm{x - y_n}^2 + 2\norm{x - y_m}^2 - 4\Big\|x - \tfrac{y_n + y_m}{2}\Big\|^2,$$
e l'ultimo termine è $\ge4d^2$ per la convessità. Quindi $(y_n)$ è di Cauchy; per la completezza converge a $y\in C$ (chiuso). L'unicità si prova con lo stesso conto. $\square$

> [!THM]
> **Rappresentazione di Riesz.** Ogni funzionale lineare continuo su $H$ è della forma $\varphi(x) = \langle x, y\rangle$ per un unico $y\in H$, con $\norm\varphi = \norm y$.

---

## 14. Sistemi ortonormali e Parseval

> [!PREREQ]
> [Proiezione](#_13-spazi-di-hilbert-e-proiezione), Analisi II: [serie di Fourier](/analisi-2/basi-teoria.md#a3-serie-di-fourier).

> [!THM]
> **Disuguaglianza di Bessel.** Se $(e_k)$ è ortonormale, $\displaystyle\sum_k\abs{\langle x, e_k\rangle}^2\le\norm x^2$.

**Dimostrazione.** Per ogni $N$, $x_N = \sum_{k\le N}\langle x, e_k\rangle e_k$ è la proiezione su $\operatorname{span}(e_1,\dots,e_N)$; per Pitagora $\norm x^2 = \norm{x_N}^2 + \norm{x - x_N}^2\ge\sum_{k\le N}\abs{\langle x, e_k\rangle}^2$. Si fa $N\to\infty$. $\square$

> [!THM]
> **Sistemi completi.** Per un sistema ortonormale $(e_k)$ sono equivalenti:
> 1. lo span finito è denso in $H$;
> 2. $\langle x, e_k\rangle = 0$ per ogni $k$ implica $x = 0$;
> 3. **Parseval:** $\norm x^2 = \sum_k\abs{\langle x, e_k\rangle}^2$ per ogni $x$;
> 4. $x = \sum_k\langle x, e_k\rangle e_k$ (convergenza in norma) per ogni $x$.

> [!THM]
> **Fourier in $L^2$.** Il sistema $\Big\{\dfrac{e^{ikx}}{\sqrt{2\pi}}\Big\}_{k\in\Z}$ è un sistema ortonormale **completo** in $L^2(-\pi,\pi)$. Quindi la serie di Fourier di ogni $f\in L^2$ converge a $f$ **in norma $L^2$**, e vale Parseval. La mappa $f\mapsto(\hat f(k))_k$ è un'isometria suriettiva $L^2\to\ell^2(\Z)$.

> [!WARNING]
> **Attenzione:** convergenza in $L^2$ non è convergenza puntuale. Per $f\in L^2$ la serie converge q.o. (teorema di Carleson, molto profondo), ma per $f$ solo continua può divergere in qualche punto.

**🎬 In movimento.** Le somme parziali $S_N f$ della serie di Fourier rispetto al sistema ortonormale trigonometrico. L'errore $\norm{f - S_N f}_{L^2}^2$ scende a zero, come garantisce l'identità di Parseval, ma per l'onda quadra la convergenza non è uniforme: vicino ai salti resta un picco di circa il $9\%$ (fenomeno di Gibbs).

<div class="anim" id="anim-fourier" data-anim="fourier" data-preset="quad">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 15. Variazione limitata e assoluta continuità

> [!PREREQ]
> [Insiemi di misura nulla](#_3-misura-di-lebesgue-e-insieme-di-vitali), Analisi I: funzioni monotone.

> [!DEF]
> $f : [a,b]\to\R$ ha **variazione limitata** (BV) se
> $$V_a^b(f) = \sup\Big\{\sum_i\abs{f(x_i) - f(x_{i-1})} : a = x_0 < \dots < x_n = b\Big\} < \infty.$$
> È **assolutamente continua** (AC) se per ogni $\varepsilon > 0$ esiste $\delta > 0$ tale che, per ogni famiglia finita di intervalli disgiunti $(a_i, b_i)$ con $\sum(b_i - a_i) < \delta$, si ha $\sum\abs{f(b_i) - f(a_i)} < \varepsilon$.

> [!THM]
> - **Jordan:** $f$ è BV se e solo se è differenza di due funzioni crescenti.
> - **Lebesgue:** ogni funzione monotona (quindi ogni BV) è derivabile **q.o.**
> - Lipschitz $\Rightarrow$ AC $\Rightarrow$ BV e uniformemente continua.

> [!WARNING]
> **Attenzione – la funzione di Cantor.** È continua, crescente, con $f(0) = 0$ e $f(1) = 1$, costante su ogni intervallo tolto: quindi $f' = 0$ q.o. Ma $\int_0^1f' = 0\ne1 = f(1) - f(0)$. È BV e continua, ma **non** AC.

---

## 16. Teorema fondamentale per Lebesgue e Radon–Nikodym

> [!PREREQ]
> [Assoluta continuità](#_15-variazione-limitata-e-assoluta-continuità), [convergenza dominata](#_7-convergenza-dominata).

> [!THM]
> **Teorema fondamentale del calcolo (Lebesgue).**
> 1. Se $g\in L^1(a,b)$ e $F(x) = \int_a^xg$, allora $F$ è AC e $F' = g$ q.o.
> 2. Se $F$ è AC su $[a,b]$, allora $F'$ esiste q.o., $F'\in L^1$ e $F(x) = F(a) + \int_a^xF'$.
>
> Quindi le funzioni AC sono **esattamente** gli integrali indefiniti di funzioni $L^1$.

**Perché l'integrale indefinito è AC.** Per l'assoluta continuità dell'integrale: data $g\in L^1$ e $\varepsilon > 0$ esiste $\delta$ con $\lambda(E) < \delta\Rightarrow\int_E\abs g < \varepsilon$ (si spezza $g$ in una parte limitata più una di integrale piccolo). Allora $\sum\abs{F(b_i) - F(a_i)}\le\int_{\bigcup(a_i,b_i)}\abs g < \varepsilon$. $\square$

> [!DEF]
> Date due misure $\nu, \mu$ su $\mathcal M$, $\nu$ è **assolutamente continua** rispetto a $\mu$ ($\nu\ll\mu$) se $\mu(E) = 0\Rightarrow\nu(E) = 0$.

> [!THM]
> **Teorema di Radon–Nikodym (enunciato).** Se $\mu, \nu$ sono $\sigma$-finite e $\nu\ll\mu$, esiste $h\ge0$ misurabile, unica q.o., con
> $$\nu(E) = \int_Eh\dd\mu\quad\text{per ogni}\ E\in\mathcal M.$$
> $h = \dfrac{\dd\nu}{\dd\mu}$ si chiama **derivata di Radon–Nikodym**.

> [!TIP]
> **Intuizione:** è la versione astratta del teorema fondamentale: $F$ AC corrisponde a una misura $\nu\ll\lambda$, e $F'$ è la sua densità. In probabilità, è il teorema che garantisce l'esistenza delle densità e delle attese condizionate.

---

## 📚 Complementi

Tre strumenti che negli scritti 2024–2025 compaiono quasi a ogni appello: gli integrali che dipendono da un parametro, la convoluzione e le proiezioni su insiemi convessi "concreti". Gli esercizi d'esame che li usano sono in [Esami svolti](/analisi-reale/esami-svolti.md).

📖 _Fonte: esercizi d'esame raccolti negli appunti di F. Mondelli (A.A. 2025-2026), rielaborati e corretti._

## A1. Integrali dipendenti da un parametro

> [!PREREQ]
> [Convergenza dominata](#_7-convergenza-dominata), [convergenza monotona](#_6-convergenza-monotona-e-fatou).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Si studia $F(t) = \int f(x,t)\dd x$. Continuità, derivata e limiti di $F$ sono tutti passaggi al limite sotto il segno di integrale: servono **un dominante indipendente da $t$** (convergenza dominata) oppure **monotonia in $t$** (Beppo Levi).

> [!THM]
> **Continuità degli integrali dipendenti da un parametro.** Sia $T\subseteq\R$ un intervallo e $f\colon X\times T\to\R$ con:
> 1. $x\mapsto f(x,t)$ misurabile per ogni $t$;
> 2. $t\mapsto f(x,t)$ continua per quasi ogni $x$;
> 3. $\abs{f(x,t)}\le g(x)$ con $g\in L^1$, per ogni $t\in T$.
>
> Allora $F(t) = \int f(x,t)\dd\mu(x)$ è continua su $T$.

<details>
<summary>📜 Dimostrazione</summary>

Sia $t_n\to t$ in $T$. Per l'ipotesi 2, $f(x,t_n)\to f(x,t)$ per quasi ogni $x$; per l'ipotesi 3 vale $\abs{f(x,t_n)}\le g(x)$. La convergenza dominata dà $F(t_n)\to F(t)$. Poiché vale per ogni successione, $F$ è continua in $t$. $\square$

</details>

> [!THM]
> **Derivabilità degli integrali dipendenti da un parametro.** Se inoltre $\partial_tf(x,t)$ esiste per quasi ogni $x$ e per ogni $t\in T$, e $\abs{\partial_tf(x,t)}\le h(x)$ con $h\in L^1$ indipendente da $t$, allora $F$ è derivabile e
> $$F'(t) = \int\partial_tf(x,t)\dd\mu(x).$$

<details>
<summary>📜 Dimostrazione</summary>

Fissato $t$ e $s_n\to0$, i rapporti incrementali sono
$$\frac{F(t + s_n) - F(t)}{s_n} = \int\frac{f(x,t + s_n) - f(x,t)}{s_n}\dd\mu(x).$$
Per Lagrange l'integrando vale $\partial_tf(x,\xi_n)$ per qualche $\xi_n$ tra $t$ e $t + s_n$, quindi è dominato da $h(x)$, e tende a $\partial_tf(x,t)$. Si conclude con la convergenza dominata. $\square$

</details>

> [!TIP]
> **Strategia di attacco (la ricetta dello scritto):**
> 1. **Dove è definita $F$?** Guarda dove l'integrando è integrabile (spesso un estremo del parametro è critico: $t = 0$).
> 2. **Continuità:** cerca un dominante $g(x)$ valido per $t$ in un intervallo $[a,b]$. Basta un dominante **locale**: la continuità è una proprietà locale.
> 3. **Derivata:** calcola $\partial_tf$ e dominala per $t\ge a > 0$ (non fino a $0$ se lì il dominante esplode).
> 4. **Limite per $t\to\infty$:** limite puntuale dell'integrando più un dominante per $t\ge1$.
> 5. **Derivata destra in un estremo:** scrivi il rapporto incrementale come un integrale e usa la **convergenza monotona** se è monotono in $t$; spesso viene $\pm\infty$.

> [!WARNING]
> **Attenzione:** un dominante per la derivata che vale "per $t > 0$" ma esplode per $t\to0^+$ dimostra la derivabilità solo su $(0,\infty)$. Per la derivata in $0$ serve un argomento separato, e la risposta può essere $-\infty$. Per esempio, per $F(t) = \int_0^\infty\frac{e^{-tx}}{1 + x^2}\dd x$:
> $$\frac{F(t) - F(0)}{t} = -\int_0^\infty\frac{1 - e^{-tx}}{t}\,\frac{\dd x}{1 + x^2}\longrightarrow-\int_0^\infty\frac{x}{1 + x^2}\dd x = -\infty.$$

## A2. Convoluzione

> [!PREREQ]
> [Fubini e Tonelli](#_9-fubini-e-tonelli), [Hölder](#_10-hölder-e-minkowski).

> [!DEF]
> **Convoluzione.** Per $f, g$ misurabili su $\R^n$ si pone
> $$(f*g)(x) = \int_{\R^n}f(x - y)\,g(y)\dd y,$$
> dove l'integrale converge. Con il cambio $y\mapsto x - y$ si vede che $f*g = g*f$.

> [!THM]
> **Disuguaglianze di Young per la convoluzione.**
> 1. Se $f, g\in L^1$, allora $f*g$ è definita q.o., sta in $L^1$ e $\norm{f*g}_1\le\norm f_1\norm g_1$.
> 2. Se $f\in L^1$ e $g\in L^\infty$, allora $f*g$ è definita ovunque, è uniformemente continua e $\norm{f*g}_\infty\le\norm f_1\norm g_\infty$.

<details>
<summary>📜 Dimostrazione</summary>

**Punto 1.** Per Tonelli:
$$
\begin{aligned}
\int\!\!\int\abs{f(x - y)}\,\abs{g(y)}\dd y\dd x &= \int\abs{g(y)}\Big(\int\abs{f(x - y)}\dd x\Big)\dd y \\
&= \norm f_1\norm g_1 < \infty .
\end{aligned}
$$
Quindi l'integrale interno è finito per quasi ogni $x$, e $\norm{f*g}_1\le\norm f_1\norm g_1$.

**Punto 2.** $\abs{(f*g)(x)}\le\norm g_\infty\int\abs{f(x - y)}\dd y = \norm f_1\norm g_\infty$. Per la continuità: $\abs{(f*g)(x + h) - (f*g)(x)}\le\norm g_\infty\norm{f(\cdot + h) - f}_1\to0$, per la continuità delle traslazioni in $L^1$ (densità di $C_c$). $\square$

</details>

> [!TIP]
> **Strategia di attacco per calcolare $\chi_{(a,b)}*g$:** vale $(\chi_{(a,b)}*g)(x) = \int_{x-b}^{x-a}g(u)\dd u$. Si spezza in casi secondo la posizione dell'intervallo $(x - b, x - a)$ rispetto ai punti in cui cambia la formula di $g$ (per $e^{-\abs u}$, il punto $u = 0$).

**🎬 In movimento.** Per calcolare $(f*g)(x)$ si ribalta $g$, la si trasla di $x$ e si integra il prodotto con $f$. Con il mollificatore si vede l'effetto regolarizzante: il gradino diventa una funzione liscia.

<div class="anim" id="anim-convoluzione" data-anim="convoluzione" data-preset="mol">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

## A3. Proiezioni su convessi chiusi: le ricette

> [!PREREQ]
> [Teorema della proiezione](#_13-spazi-di-hilbert-e-proiezione).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Quasi tutti gli insiemi degli scritti sono definiti da **un solo vincolo lineare** $\langle f, g\rangle$ (uguale a $0$, uguale a $c$, oppure $\le0$) o dal **segno** di $f$. Per ciascun caso c'è una formula chiusa.

> [!THM]
> **Caratterizzazione della proiezione su un convesso.** Sia $C\subseteq H$ convesso, chiuso e non vuoto, e $x\in H$. Allora $y\in C$ è la proiezione di $x$ su $C$ se e solo se
> $$\langle x - y,\ c - y\rangle\le0\quad\text{per ogni}\ c\in C.$$

<details>
<summary>📜 Dimostrazione</summary>

($\Rightarrow$) Per $c\in C$ e $s\in(0,1]$, il punto $y + s(c - y)$ sta in $C$, quindi
$$\norm{x - y}^2\le\norm{x - y - s(c - y)}^2 = \norm{x - y}^2 - 2s\langle x - y, c - y\rangle + s^2\norm{c - y}^2 .$$
Si semplifica, si divide per $s$ e si manda $s\to0^+$: resta $\langle x - y, c - y\rangle\le0$.

($\Leftarrow$) Per $c\in C$:
$$
\begin{aligned}
\norm{x - c}^2 &= \norm{x - y}^2 - 2\langle x - y, c - y\rangle + \norm{c - y}^2 \\
&\ge\norm{x - y}^2 . \qquad\square
\end{aligned}
$$

</details>

> [!THM]
> **Formule di proiezione su vincoli lineari.** Sia $g\in H$, $g\ne0$, e $\varphi(f) = \langle f, g\rangle$.
> 1. **Iperpiano per l'origine** $M = \{\varphi = 0\}$: è un sottospazio chiuso, $M^\perp = \operatorname{span}\{g\}$ e
> $$P_Mf = f - \frac{\langle f, g\rangle}{\norm g^2}\,g.$$
> 2. **Iperpiano affine** $K = \{\varphi = c\}$: è convesso e chiuso (non è un sottospazio se $c\ne0$), e $P_Kf = f - \dfrac{\langle f, g\rangle - c}{\norm g^2}\,g$. L'elemento di norma minima è $\dfrac{c}{\norm g^2}\,g$.
> 3. **Semispazio** $S = \{\varphi\le0\}$: è convesso e chiuso, non è un sottospazio, e
> $$P_Sf = f - \frac{\max\{\langle f, g\rangle, 0\}}{\norm g^2}\,g.$$
> 4. **Cono delle funzioni positive** $K = \{f\ge0\ \text{q.o.}\}$ in $L^2$: è convesso e chiuso, e $P_Kf = f^+$.

<details>
<summary>📜 Dimostrazione</summary>

**Chiusura.** Per Cauchy–Schwarz $\abs{\varphi(f) - \varphi(h)}\le\norm g\,\norm{f - h}$, quindi $\varphi$ è continua e le controimmagini di $\{0\}$, $\{c\}$, $(-\infty,0]$ sono chiuse. Per il cono: se $f_n\to f$ in $L^2$, una sottosuccessione converge q.o. e il limite q.o. di funzioni $\ge0$ è $\ge0$.

**Formule 1–3.** In ciascun caso $x - y$ è un multiplo $\lambda g$ con $\lambda\ge0$ (o $\lambda\in\R$ per i casi 1–2) e $y$ soddisfa il vincolo con uguaglianza (se $x\notin C$). Allora per $c\in C$:
$$\langle x - y, c - y\rangle = \lambda\big(\varphi(c) - \varphi(y)\big),$$
che vale $0$ nei casi 1–2 e $\lambda\,\varphi(c)\le0$ nel caso 3. Per la caratterizzazione, $y$ è la proiezione.

**Cono.** Per $h\ge0$: sull'insieme $\{f < 0\}$ vale $\abs{f - h}\ge\abs f$, quindi
$$\norm{f - h}_2^2\ge\int_{\{f<0\}}f^2 = \norm{f - f^+}_2^2 . \qquad\square$$

</details>

> [!WARNING]
> **Attenzione:** per mostrare che un sottospazio $M$ **non** è chiuso basta trovare un elemento della chiusura che non sta in $M$. Se $M$ è denso (per esempio contiene $C_c$), allora $\overline M = H$ e $M^\perp = \{0\}$: non serve calcolare nulla.

✅ **Verifica veloce (Complementi).** Per un integrale con parametro: dominante locale per la continuità, dominante della derivata lontano dagli estremi critici, convergenza monotona per le derivate negli estremi. Per la convoluzione: Tonelli dà la stima in norma uno, la norma infinito di uno dei due dà la limitatezza. Per le proiezioni: un vincolo lineare si proietta togliendo il multiplo giusto di $g$; il cono delle positive si proietta prendendo la parte positiva.
