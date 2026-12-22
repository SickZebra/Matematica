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
- Dalle schede del corso: esercizi 11–19 (misura, limiti di integrali, proiezioni)

---

## Misura

### Esercizio 1 ⭐ Insiemi di misura nulla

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

### Esercizio 2 ⭐⭐ Un limite con la convergenza dominata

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

### Esercizio 3 ⭐⭐ Passare al limite con dominio variabile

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

### Esercizio 4 ⭐⭐⭐ Integrale e somma di 1/k²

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

### Esercizio 5 ⭐⭐ Controesempi per Fatou e per la dominazione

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

### Esercizio 6 ⭐⭐⭐ Quando Fubini non si applica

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

### Esercizio 7 ⭐⭐ Inclusioni tra L¹ e L²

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

### Esercizio 8 ⭐⭐ Gli intervalli che scorrono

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

### Esercizio 9 ⭐⭐ Proiezione su polinomi di primo grado in L²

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

### Esercizio 10 ⭐⭐ Quali funzioni sono assolutamente continue?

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


---

## Dalle schede del corso

Esercizi delle schede settimanali del corso (A.A. 2024-2025), presi dagli appunti di F. Mondelli e risolti da capo. Dove la soluzione degli appunti era sbagliata, lo trovi segnalato.

### Esercizio 11 ⭐ Gli insiemi dove $\sin(nx) > 0$

Sia $E_n = \{x\in(0,\pi) : \sin(nx) > 0\}$. Calcolare $\lambda(E_n)$ e $\lim_n\lambda(E_n)$.

💡 **Suggerimento:** $\sin(nx) > 0$ quando $nx\in(2k\pi, (2k+1)\pi)$. Conta quanti di questi intervalli cadono in $(0,\pi)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Misura di Lebesgue](/analisi-reale/basi-teoria.md#_3-misura-di-lebesgue-e-insieme-di-vitali): additività numerabile su intervalli disgiunti.

**Passo 1 – Gli intervalli.** $\sin(nx) > 0\iff x\in\Big(\frac{2k\pi}{n}, \frac{(2k+1)\pi}{n}\Big)$ per qualche $k\in\Z$. Ogni intervallo ha lunghezza $\frac\pi n$.

**Passo 2 – Quanti stanno in $(0,\pi)$.** Serve $(2k+1)\le n$, cioè $k = 0, 1, \dots, \lceil n/2\rceil - 1$: sono $\lceil n/2\rceil$ intervalli disgiunti.

**Passo 3 – Misura.**
$$\lambda(E_n) = \Big\lceil\frac n2\Big\rceil\cdot\frac\pi n\ \longrightarrow\ \frac\pi2 .$$
Per $n$ pari vale esattamente $\frac\pi2$; per $n$ dispari vale $\frac{(n+1)\pi}{2n}$.

> [!WARNING]
> **Attenzione (correzione agli appunti):** il limite è $\frac\pi2$, non $\pi$. Ha senso: $\sin(nx)$ oscilla sempre più in fretta ed è positivo "metà del tempo".

</details>

---

### Esercizio 12 ⭐ Intervalli che si dimezzano

Sia $a_n > 0$ con $a_{n+1}\le\frac{a_n}{2}$, e $E_n = (a_n - a_{n+1}, a_n)$. Calcolare $\lambda(E_n)$, mostrare che gli $E_n$ sono disgiunti e calcolare $\lambda\big(\bigcup_nE_n\big)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Misura.** $\lambda(E_n) = a_n - (a_n - a_{n+1}) = a_{n+1}$, e $a_{n+1}\le a_1/2^n\to0$.

**Passo 2 – Disgiunti.** Dall'ipotesi $a_n - a_{n+1}\ge a_n - \frac{a_n}{2} = \frac{a_n}{2}\ge a_{n+1}$. Quindi $E_{n+1}\subseteq(0, a_{n+1})$ sta tutto a sinistra di $E_n\subseteq(a_{n+1}, a_n)$. Per induzione, $E_m\cap E_n = \emptyset$ per $m\ne n$.

**Passo 3 – Unione.** Per l'additività numerabile:
$$\lambda\Big(\bigcup_nE_n\Big) = \sum_{n\ge1}a_{n+1}\le\sum_{n\ge1}\frac{a_1}{2^n} = a_1 .$$
Con $a_n = 2^{-n}$, per esempio, vale $\sum_{n\ge1}2^{-n-1} = \frac12$.

</details>

---

### Esercizio 13 ⭐⭐ Un integrale con parametro sul segmento

Sia $F(x) = \displaystyle\int_0^1e^{-\abs x/t}\dd t$ per $x\in\R$. Mostrare che $F$ è continua e calcolare $\lim_{x\to\pm\infty}F(x)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Integrali dipendenti da un parametro](/analisi-reale/basi-teoria.md#a1-integrali-dipendenti-da-un-parametro).

**Passo 1 – Continuità.** Per $t\in(0,1]$ la funzione $x\mapsto e^{-\abs x/t}$ è continua, e $0 < e^{-\abs x/t}\le1\in L^1(0,1)$ per ogni $x$. Per convergenza dominata $F$ è continua su $\R$, con $F(0) = 1$.

**Passo 2 – Limite.** Per $t\in(0,1]$ fissato, $e^{-\abs x/t}\to0$ per $\abs x\to\infty$; dominante $1$. Quindi $F(x)\to0$.

**Verifica.** $F$ è pari e decrescente in $\abs x$ (l'integrando lo è): coerente con $F(0) = 1$ e $F\to0$. ✓

</details>

---

### Esercizio 14 ⭐⭐ Tre limiti di integrali

Calcolare:

(a) $\displaystyle\lim_{n\to\infty}\int_0^\infty\frac{\sin(nx)}{n^2x^{3/2}}\dd x$; (b) $\displaystyle\sum_{n\ge1}\int_0^1x^n(1 - x)\,e^x\dd x$; (c) $\displaystyle\lim_{n\to\infty}\int_0^{\log n}\Big(1 - \frac xn\Big)^n\dd x$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Convergenza monotona](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou), [convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata).

**(a) Riscalamento.** Con $y = nx$, $\dd x = \frac{\dd y}{n}$, $x^{3/2} = \frac{y^{3/2}}{n^{3/2}}$:
$$\int_0^\infty\frac{\sin(nx)}{n^2x^{3/2}}\dd x = \frac{n^{3/2}}{n^2\cdot n}\int_0^\infty\frac{\sin y}{y^{3/2}}\dd y = \frac{C}{n^{3/2}} ,$$
dove $C = \int_0^\infty\frac{\sin y}{y^{3/2}}\dd y$ è finito: vicino a $0$ l'integrando è circa $y^{-1/2}$, all'infinito è maggiorato da $y^{-3/2}$. Il limite è $0$.

**(b) Tonelli per serie.** Gli addendi sono $\ge0$ su $[0,1]$, quindi si scambiano serie e integrale (Beppo Levi):
$$\sum_{n\ge1}\int_0^1x^n(1 - x)e^x = \int_0^1\frac{x}{1 - x}(1 - x)e^x\dd x = \int_0^1xe^x\dd x = 1 .$$

**(c) Dominante esponenziale.** Sia $f_n = (1 - x/n)^n\chi_{(0,\log n)}$. Poiché $\log n\le n$, la base è in $[0,1]$, e $\log(1 - u)\le-u$ dà $0\le f_n\le e^{-x}\in L^1$. Puntualmente $f_n\to e^{-x}$. Per convergenza dominata il limite è $\int_0^\infty e^{-x} = 1$.

</details>

---

### Esercizio 15 ⭐⭐ Quattro limiti, quattro tecniche

Calcolare:

(a) $\displaystyle\lim_n\int_\R\frac{\sin(x^2)}{1 + nx^2}\dd x$; (b) $\displaystyle\lim_n\frac1n\int_\R\frac{e^{-x^2}}{\sqrt{\abs x}}\dd x$; (c) $\displaystyle\lim_n\int_0^\infty\frac{\dd x}{1 + x^n}$; (d) $\displaystyle\lim_n\int_0^n\frac{\dd x}{1 + nx}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** Per $n\ge1$: $\Big|\frac{\sin(x^2)}{1 + nx^2}\Big|\le\frac{1}{1 + x^2}\in L^1(\R)$, e l'integrando tende a $0$ per ogni $x\ne0$. Convergenza dominata: il limite è $0$.

**(b)** Non c'è nulla da passare al limite: l'integrale **non dipende da $n$** ed è finito. Con $u = x^2$:
$$\int_\R\frac{e^{-x^2}}{\sqrt{\abs x}}\dd x = \int_0^\infty u^{-3/4}e^{-u}\dd u = \Gamma\big(\tfrac14\big)\approx3{,}63 .$$
Quindi l'espressione è $\Gamma(1/4)/n\to0$.

**(c)** Su $(0,1)$ l'integrando tende a $1$, su $(1,\infty)$ tende a $0$. Dominante per $n\ge2$: $1$ su $(0,1)$ e $\frac{1}{1 + x^2}$ su $(1,\infty)$. Il limite è $\int_0^11 = 1$.

**(d)** Qui **non** esiste un dominante integrabile indipendente da $n$ (il dominio cresce e $\frac{1}{1 + x}$ non è integrabile su $(0,\infty)$). Si calcola direttamente:
$$\int_0^n\frac{\dd x}{1 + nx} = \frac{\log(1 + n^2)}{n}\ \longrightarrow\ 0 .$$

> [!WARNING]
> **Attenzione (correzioni agli appunti):** in (b) e (d) gli appunti propongono un dominante che non funziona. In (b) non serve, in (d) non esiste: quando il dominante non si trova, prova il calcolo esplicito.

</details>

---

### Esercizio 16 ⭐⭐ Una successione che converge a $e^{-x}$

Sia $f_m(x) = \Big(\dfrac{m + x}{m + 2x}\Big)^m$ per $x > 0$. Calcolare il limite puntuale, e dire se si può passare al limite in
$$\text{(a)}\ \int_0^\infty f_m(x)\,e^{x/2}\dd x, \qquad \text{(b)}\ \int_0^\infty f_m(x)\,e^{-x/2}\dd x .$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Limite puntuale.**
$$\log f_m(x) = m\log\Big(1 - \frac{x}{m + 2x}\Big)\sim-\frac{mx}{m + 2x}\to-x,$$
quindi $f_m(x)\to e^{-x}$. Inoltre $0 < f_m\le1$ perché la base è in $(0,1)$.

**Passo 2 – Caso (a).** Per $m$ fissato e $x\to\infty$, $f_m(x)\to2^{-m} > 0$: allora $f_m(x)e^{x/2}\to\infty$ e **ogni** integrale vale $+\infty$. Il limite degli integrali è $+\infty$, mentre $\int e^{-x}e^{x/2} = 2$: non si può scambiare.

**Passo 3 – Caso (b).** Dominante $f_me^{-x/2}\le e^{-x/2}\in L^1$. Convergenza dominata:
$$\lim_m\int_0^\infty f_me^{-x/2} = \int_0^\infty e^{-3x/2}\dd x = \frac23 .$$

</details>

---

### Esercizio 17 ⭐⭐ Convergenza uniforme contro convergenza degli integrali

Sia $p > 0$ e $f_t(x) = \dfrac{x^p\,e^{-x/t}}{t}$ su $[0,1]$. Studiare per $t\to0^+$ la convergenza puntuale, uniforme e degli integrali.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Puntuale.** In $x = 0$ vale $0$. Per $x > 0$, $\frac{e^{-x/t}}{t}\to0$ (l'esponenziale vince). Limite puntuale: $0$, per ogni $p > 0$.

**Passo 2 – Uniforme.** $\partial_x\big(x^pe^{-x/t}\big) = x^{p-1}e^{-x/t}\big(p - \frac xt\big)$: il massimo è in $x = pt$ (che sta in $[0,1]$ per $t$ piccolo). Quindi
$$\sup_{[0,1]}f_t = \frac{(pt)^pe^{-p}}{t} = t^{p-1}\Big(\frac pe\Big)^p ,$$
che tende a $0$ se e solo se $p > 1$.

**Passo 3 – Integrali.** Con $u = x/t$:
$$\int_0^1f_t = t^p\int_0^{1/t}u^pe^{-u}\dd u\le t^p\,\Gamma(p + 1)\to0 ,$$
per **ogni** $p > 0$.

> [!TIP]
> **Intuizione:** per $p\le1$ c'è un picco vicino a $0$ che non si abbassa, ma è così stretto che la sua area va a zero. Convergenza degli integrali senza convergenza uniforme.

> [!WARNING]
> **Attenzione (correzione agli appunti):** la stima dell'integrale negli appunti è sbagliata. Quella giusta è $t^p\,\Gamma(p + 1)$.

</details>

---

### Esercizio 18 ⭐⭐ Costanti e funzioni a media nulla

In $L^2(0,1)$ siano $M$ le funzioni costanti e $N = \{u : \int_0^1u = 0\}$.
1. Mostrare che $N$ è chiuso e che $M = N^\perp$.
2. Per $u(x) = x^{-1/4}$ calcolare $P_Mu$, $P_Nu$ e la distanza di $u$ da $M$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Proiezioni su vincoli lineari](/analisi-reale/basi-teoria.md#a3-proiezioni-su-convessi-chiusi-le-ricette).

**Passo 1.** $N = \{u : \langle u, 1\rangle = 0\} = \{1\}^\perp$ è chiuso (nucleo di un funzionale continuo). Quindi $N^\perp = \operatorname{span}\{1\}^{\perp\perp} = \operatorname{span}\{1\} = M$.

**Passo 2 – $u\in L^2$.** $\int_0^1x^{-1/2} = 2 < \infty$.

**Passo 3 – Proiezioni.** $P_Mu$ è la media: $\int_0^1x^{-1/4}\dd x = \frac43$. Quindi $P_Mu = \frac43$ e $P_Nu = u - \frac43 = x^{-1/4} - \frac43$.

**Passo 4 – Distanza.**
$$
\begin{aligned}
\norm{u - P_Mu}_2^2 &= \int_0^1x^{-1/2} - \Big(\frac43\Big)^2 \\
&= 2 - \frac{16}{9} = \frac29 ,
\end{aligned}
$$
quindi la distanza è $\frac{\sqrt2}{3}$.

</details>

---

### Esercizio 19 ⭐⭐ Proiezione sul cono delle funzioni positive

Sia $K = \{f\in L^2(\R) : f\ge0\ \text{q.o.}\}$. Mostrare che $K$ è convesso e chiuso e che $P_Kf = f^+$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Convesso.** Se $f, h\ge0$ q.o., anche $sf + (1 - s)h\ge0$ q.o.

**Passo 2 – Chiuso.** Se $f_n\in K$ e $f_n\to f$ in $L^2$, per [Riesz–Fischer](/analisi-reale/basi-teoria.md#_11-completezza-e-densità) una sottosuccessione converge q.o. a $f$, quindi $f\ge0$ q.o.

**Passo 3 – Proiezione.** $f^+\in K$. Per $h\in K$: dove $f < 0$ vale $\abs{f - h} = h - f\ge-f = \abs f$, quindi
$$\norm{f - h}_2^2\ge\int_{\{f<0\}}f^2 = \norm{f - f^+}_2^2 .$$
$f^+$ realizza la distanza minima, e per l'unicità della proiezione $P_Kf = f^+$.

**Verifica (caratterizzazione).** $\langle f - f^+, h - f^+\rangle = \int f^-\cdot(-1)\cdot(h - f^+)$; dove $f^- > 0$ vale $f^+ = 0$, quindi resta $-\int f^-h\le0$. ✓

</details>
