# 🏋️ Analisi reale – Esercizi simili

Esercizi di allenamento nello stile degli scritti e degli orali di Analisi reale. **Prova da solo**, poi apri lo svolgimento.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/analisi-reale/esami-svolti.md).

**Indice**

- Misura: esercizio 1
- Passaggio al limite: esercizi 2–5
- Fubini–Tonelli: esercizio 6
- Spazi $L^p$ e convergenze: esercizi 7–8
- Hilbert: esercizio 9
- Derivazione: esercizio 10

---

## Misura

### Esercizio 1 ⭐

Dimostrare che $\lambda(\Q\cap[0,1]) = 0$ e che l'insieme di Cantor ha misura nulla. Dedurre che un insieme di misura nulla può essere più che numerabile.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Proprietà della misura di Lebesgue, insieme di Cantor](/analisi-reale/basi-teoria.md#_3-misura-di-lebesgue-e-insieme-di-vitali).

**Razionali.** $\Q\cap[0,1] = \{q_1, q_2, \dots\}$ è numerabile. Fissato $\varepsilon > 0$, l'intervallo $I_k$ centrato in $q_k$ di lunghezza $\varepsilon/2^k$ lo copre, e $\sum_k\varepsilon/2^k = \varepsilon$. Per la definizione di misura esterna $\lambda\le\varepsilon$ per ogni $\varepsilon$: è $0$.

**Cantor.** Al passo $k$ si tolgono $2^{k-1}$ intervalli di lunghezza $3^{-k}$. Il totale tolto è
$$\sum_{k\ge1}\frac{2^{k-1}}{3^k} = \frac13\sum_{j\ge0}\Big(\frac23\Big)^j = \frac13\cdot3 = 1.$$
Quindi $\lambda(C) = 1 - 1 = 0$ (misura del complementare in $[0,1]$, finita).

**Più che numerabile.** Ogni punto di $C$ ha uno sviluppo in base $3$ con sole cifre $0$ e $2$, e viceversa. Sostituendo $2\mapsto1$ si ottiene una suriezione $C\to[0,1]$ (sviluppi in base 2), quindi $C$ ha la cardinalità del continuo.

</details>

---

## Passaggio al limite

### Esercizio 2 ⭐⭐

Calcolare
$$\lim_{n\to\infty}\int_0^1\frac{nx}{1 + n^2x^2}\dd x.$$
Risolvere con la convergenza dominata e verificare con il calcolo esplicito.

<details>
<summary>💡 Suggerimento</summary>

Per il dominante: $2ab\le a^2 + b^2$ con $a = 1$ e $b = nx$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata).

**Passo 1 – Limite puntuale.** Per $x > 0$: $\dfrac{nx}{1 + n^2x^2}\sim\dfrac{1}{nx}\to0$. Per $x = 0$ vale $0$. Quindi $f_n\to0$ ovunque.

**Passo 2 – Dominante.** Da $1 + n^2x^2\ge2nx$:
$$0\le f_n(x)\le\frac12\quad\text{per ogni}\ n, x,$$
e $g = \tfrac12$ è integrabile su $[0,1]$.

**Passo 3 – Conclusione.** Per la convergenza dominata il limite è $\int_0^10 = 0$.

**Verifica esplicita.**
$$\int_0^1\frac{nx}{1 + n^2x^2}\dd x = \frac{\ln(1 + n^2)}{2n}\to0,$$
perché il logaritmo cresce più lentamente di ogni potenza. ✓

</details>

---

### Esercizio 3 ⭐⭐

Dimostrare che
$$\lim_{n\to\infty}\int_0^n\Big(1 - \frac xn\Big)^n\dd x = 1.$$

<details>
<summary>💡 Suggerimento</summary>

Scrivi l'integrale su $(0, \infty)$ con un indicatore. La successione è monotona in $n$?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Beppo Levi](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou), [convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata).

**Passo 1 – Riscrittura.** $f_n(x) = \big(1 - \frac xn\big)^n\chi_{[0,n]}(x)$ su $(0,\infty)$; per ogni $x$ fissato, $f_n(x)\to e^{-x}$.

**Passo 2 – Dominante.** Per $0\le x\le n$, da $\ln(1 - t)\le-t$ con $t = x/n$:
$$\Big(1 - \frac xn\Big)^n = e^{n\ln(1 - x/n)}\le e^{-x}.$$
$e^{-x}\in L^1(0,\infty)$.

**Passo 3 – Conclusione.** Per la convergenza dominata:
$$\lim_n\int_0^\infty f_n = \int_0^\infty e^{-x}\dd x = 1.$$

**Verifica esplicita.** $\int_0^n(1 - x/n)^n\dd x = \dfrac{n}{n+1}\to1$ (con la sostituzione $t = 1 - x/n$). ✓

> [!TIP]
> **Metodo alternativo:** $f_n$ è anche **crescente** in $n$ (per la disuguaglianza tra medie), quindi basterebbe Beppo Levi. Con un dominante facile, però, la convergenza dominata è più rapida da giustificare.

</details>

---

### Esercizio 4 ⭐⭐⭐

Dimostrare che
$$\int_0^\infty\frac{x}{e^x - 1}\dd x = \sum_{k\ge1}\frac1{k^2} = \frac{\pi^2}{6}.$$

<details>
<summary>💡 Suggerimento</summary>

$\dfrac{1}{e^x - 1} = \dfrac{e^{-x}}{1 - e^{-x}}$ è la somma di una serie geometrica.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Corollario di Beppo Levi sulle serie positive](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou).

**Passo 1 – Sviluppo in serie.** Per $x > 0$, $0 < e^{-x} < 1$:
$$\frac{x}{e^x - 1} = x\,e^{-x}\sum_{j\ge0}e^{-jx} = \sum_{k\ge1}x\,e^{-kx}.$$

**Passo 2 – Scambio.** I termini $x\,e^{-kx}$ sono **positivi**: per il corollario di Beppo Levi integrale e serie si scambiano senza altre ipotesi.

**Passo 3 – Integrali dei termini.** Per parti (o con $\int_0^\infty x\,e^{-kx}\dd x = \Gamma(2)/k^2$):
$$\int_0^\infty x\,e^{-kx}\dd x = \frac1{k^2}.$$

**Passo 4 – Conclusione.**
$$\int_0^\infty\frac{x}{e^x - 1}\dd x = \sum_{k\ge1}\frac{1}{k^2} = \frac{\pi^2}{6},$$
dove l'ultimo valore viene da [Parseval per $f(x) = x$](/analisi-2/esami-simili.md).

> [!WARNING]
> **Attenzione:** per funzioni di segno variabile lo scambio serie–integrale richiede $\sum_k\int\abs{g_k} < \infty$ (Fubini per la misura del conteggio), non la sola convergenza.

</details>

---

### Esercizio 5 ⭐⭐

Mostrare con un esempio che nel lemma di Fatou la disuguaglianza può essere stretta, e che nella convergenza dominata l'ipotesi di dominazione non si può togliere.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Fatou](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou), [convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata).

**Esempio.** $f_n = n\,\chi_{(0,1/n)}$ su $(0,1)$.

- **Limite puntuale:** per ogni $x\in(0,1)$, appena $n > 1/x$ si ha $f_n(x) = 0$. Quindi $f_n\to0$ ovunque, e $\int\liminf f_n = 0$.
- **Integrali:** $\int f_n = n\cdot\frac1n = 1$ per ogni $n$, quindi $\liminf\int f_n = 1$.

Fatou dà $0\le1$: **stretta**.

**Dominazione.** Se esistesse $g\in L^1$ con $f_n\le g$, la convergenza dominata darebbe $\int f_n\to0$, falso. Infatti il minimo dominante possibile è $\sup_nf_n$, che vale circa $1/x$ (precisamente, su $[\frac1{n+1}, \frac1n)$ vale $n$), e $\int_0^1\frac{\dd x}{x} = +\infty$. ✓

> [!TIP]
> **Intuizione:** la massa $1$ si concentra in intervalli sempre più piccoli vicino a $0$ e "sparisce" nel limite puntuale. Un altro modo in cui la massa scappa è all'infinito: $\chi_{[n, n+1]}$ su $\R$.

</details>

---

## Fubini–Tonelli

### Esercizio 6 ⭐⭐⭐

Sia $f(x,y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ su $(0,1)^2$. Calcolare i due integrali iterati e spiegare perché non contraddicono Fubini.

<details>
<summary>💡 Suggerimento</summary>

$\dfrac{\partial}{\partial y}\dfrac{y}{x^2 + y^2} = \dfrac{x^2 - y^2}{(x^2+y^2)^2}$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Fubini e Tonelli](/analisi-reale/basi-teoria.md#_9-fubini-e-tonelli).

**Passo 1 – Integrale interno in $y$.** Per il suggerimento, con $x$ fissato:
$$\int_0^1\frac{x^2 - y^2}{(x^2+y^2)^2}\dd y = \Big[\frac{y}{x^2 + y^2}\Big]_0^1 = \frac{1}{1 + x^2}.$$
Quindi
$$\int_0^1\!\!\int_0^1f\dd y\dd x = \int_0^1\frac{\dd x}{1 + x^2} = \frac\pi4.$$

**Passo 2 – Ordine inverso.** $f(y, x) = -f(x, y)$: scambiare i ruoli cambia segno. Quindi
$$\int_0^1\!\!\int_0^1f\dd x\dd y = -\frac\pi4.$$

**Passo 3 – Perché non è una contraddizione.** Fubini richiede $f\in L^1((0,1)^2)$. Per Tonelli si può calcolare $\int\abs f$ in coordinate polari sul quarto di disco di raggio $1$ (contenuto nel quadrato):
$$
\begin{aligned}
\iint\abs f &\ge \int_0^{\pi/2}\!\!\int_0^1\frac{\rho^2\abs{\cos2\theta}}{\rho^4}\,\rho\dd\rho\dd\theta \\
&= \Big(\int_0^{\pi/2}\abs{\cos2\theta}\dd\theta\Big)\int_0^1\frac{\dd\rho}{\rho} = +\infty,
\end{aligned}
$$
usando $\abs{x^2 - y^2} = \rho^2\abs{\cos2\theta}$. Quindi $f\notin L^1$ e Fubini non si applica.

</details>

---

## Spazi Lp e convergenze

### Esercizio 7 ⭐⭐

(a) Dimostrare che su $[0,1]$ vale $\norm f_1\le\norm f_2$. (b) Mostrare che in $\R$ non vale né $L^2\subseteq L^1$ né $L^1\subseteq L^2$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Hölder e inclusioni](/analisi-reale/basi-teoria.md#_10-hölder-e-minkowski).

**(a)** Hölder con $p = q = 2$ applicata a $\abs f\cdot1$:
$$\int_0^1\abs f\cdot1\le\Big(\int_0^1\abs f^2\Big)^{1/2}\Big(\int_0^11^2\Big)^{1/2} = \norm f_2.$$

**(b)** In $\R$:

- $f = \dfrac1x\chi_{[1,\infty)}$: $\int_1^\infty\frac{\dd x}{x^2} = 1$, quindi $f\in L^2$; ma $\int_1^\infty\frac{\dd x}{x} = \infty$, quindi $f\notin L^1$.
- $g = \dfrac{1}{\sqrt x}\chi_{(0,1)}$: $\int_0^1x^{-1/2} = 2$, quindi $g\in L^1$; ma $\int_0^1\frac{\dd x}{x} = \infty$, quindi $g\notin L^2$.

> [!TIP]
> **Intuizione:** le potenze alte puniscono i **picchi** (problemi locali), le potenze basse puniscono le **code** (problemi all'infinito). Su misura finita non ci sono code, quindi vince solo l'inclusione $L^r\subseteq L^p$ per $r > p$.

</details>

---

### Esercizio 8 ⭐⭐

Su $[0,1]$ si numerino gli intervalli diadici $I_n = [j2^{-k}, (j+1)2^{-k}]$ con $n = 2^k + j$, $0\le j < 2^k$, e sia $f_n = \chi_{I_n}$. Dimostrare che $f_n\to0$ in $L^1$ e in misura, ma non quasi ovunque. Trovare una sottosuccessione convergente q.o.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Tipi di convergenza](/analisi-reale/basi-teoria.md#_12-tipi-di-convergenza).

**In $L^1$.** $\norm{f_n}_1 = \lambda(I_n) = 2^{-k}$, e $k\to\infty$ quando $n\to\infty$ (perché $2^k\le n < 2^{k+1}$). Quindi $\norm{f_n}_1\to0$.

**In misura.** Per $0 < \varepsilon < 1$: $\lambda(\{f_n > \varepsilon\}) = \lambda(I_n) = 2^{-k}\to0$. (Segue anche da Chebyshev.)

**Non q.o.** Fissato $x\in[0,1]$, per ogni $k$ esiste $j$ con $x\in I_{2^k+j}$: quindi $f_n(x) = 1$ per infiniti $n$. Inoltre $f_n(x) = 0$ per infiniti $n$. Quindi $f_n(x)$ non converge per **nessun** $x$.

**Sottosuccessione.** Si prende $n_k = 2^k$ (cioè $j = 0$): $f_{n_k} = \chi_{[0, 2^{-k}]}\to0$ per ogni $x > 0$, quindi q.o. ✓ È il teorema di Riesz: la convergenza in misura dà una sottosuccessione convergente q.o.

</details>

---

## Hilbert

### Esercizio 9 ⭐⭐

In $L^2(-1,1)$ trovare il polinomio $p$ di grado $\le1$ più vicino a $f(x) = x^2$ e calcolare la distanza $\norm{f - p}_2$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema della proiezione](/analisi-reale/basi-teoria.md#_13-spazi-di-hilbert-e-proiezione).

**Passo 1 – Base ortogonale di $M = \operatorname{span}\{1, x\}$.** $\langle1, x\rangle = \int_{-1}^1x\dd x = 0$: sono già ortogonali, con $\norm1^2 = 2$ e $\norm x^2 = \tfrac23$.

**Passo 2 – Proiezione.**
$$
\begin{aligned}
P_Mf &= \frac{\langle x^2, 1\rangle}{\norm1^2}\cdot1 + \frac{\langle x^2, x\rangle}{\norm x^2}\,x \\
&= \frac{2/3}{2} + \frac{0}{2/3}\,x = \frac13 .
\end{aligned}
$$

**Passo 3 – Distanza.**
$$
\begin{aligned}
\norm{x^2 - \tfrac13}_2^2 &= \int_{-1}^1\Big(x^4 - \frac23x^2 + \frac19\Big)\dd x \\
&= \frac25 - \frac49 + \frac29 = \frac{8}{45},
\end{aligned}
$$
quindi $\norm{f - p}_2 = \sqrt{8/45} = \dfrac{2\sqrt{10}}{15}\approx0{,}42$.

**Verifica.** $x^2 - \tfrac13$ deve essere ortogonale a $M$: $\int_{-1}^1(x^2 - \tfrac13)\dd x = \tfrac23 - \tfrac23 = 0$ e $\int_{-1}^1(x^2 - \tfrac13)x\dd x = 0$ (dispari). ✓ (È, a meno di costante, il polinomio di Legendre $P_2$.)

</details>

---

## Derivazione

### Esercizio 10 ⭐⭐

Dire se sono assolutamente continue su $[0,1]$: (a) $f(x) = \sqrt x$; (b) la funzione di Cantor $c(x)$; (c) $g(x) = x\sin(1/x)$, $g(0) = 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [BV e AC](/analisi-reale/basi-teoria.md#_15-variazione-limitata-e-assoluta-continuità), [teorema fondamentale per Lebesgue](/analisi-reale/basi-teoria.md#_16-teorema-fondamentale-per-lebesgue-e-radonnikodym).

**(a) $\sqrt x$: sì.** $\sqrt x = \int_0^x\frac{\dd t}{2\sqrt t}$ e $\frac{1}{2\sqrt t}\in L^1(0,1)$. Per il teorema fondamentale, un integrale indefinito di una funzione $L^1$ è AC. (Non è lipschitziana: la derivata esplode in $0$. AC è più debole di Lipschitz.)

**(b) Cantor: no.** $c' = 0$ q.o. ma $c(1) - c(0) = 1\ne0 = \int_0^1c'$. Se fosse AC, il teorema fondamentale darebbe l'uguaglianza.

**(c) $x\sin(1/x)$: no, non è nemmeno BV.** Nei punti $x_k = \frac{1}{(k + 1/2)\pi}$ si ha $\abs{g(x_k)} = x_k$ con segni alterni, quindi
$$\sum_k\abs{g(x_k) - g(x_{k+1})}\ge\sum_k x_k = \frac1\pi\sum_k\frac{1}{k + 1/2} = +\infty.$$
Una funzione AC è BV, quindi $g$ non è AC (pur essendo continua).

</details>
