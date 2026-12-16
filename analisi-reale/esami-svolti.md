# ✅ Analisi reale – Esami svolti

Tracce d'esame reali risolte passo-passo, con il richiamo alla teoria usata in ogni passaggio.

> [!NOTE]
> Per aggiungere una traccia: scatta una foto del testo e chiedi a Claude di "svolgere l'esame e aggiungerlo a esami-svolti di Analisi reale".

<!-- Schema:

## Appello del GG mese AAAA – Esercizio N

**Testo.** ...

> [!TIP]
> **Strategia di attacco:** ...

**Svolgimento.**

**Passo 1 – ...** (si usa: [Teorema X](/analisi-reale/basi-teoria.md#...))

$$ ... $$

> [!WARNING]
> **Attenzione:** ...

**Risultato:** ...
-->

> [!NOTE]
> **Da dove vengono queste tracce.** Esercizi di esoneri e appelli 2024–2025 raccolti negli appunti di F. Mondelli (A.A. 2025-2026). I testi sono **ricostruiti dalle soluzioni scritte a mano**: l'idea di ogni domanda è fedele, la formulazione esatta può differire leggermente dall'originale. Dove gli appunti contenevano un errore, lo trovi segnalato in un riquadro ⚠️.

> [!TIP]
> **Come usare questa pagina:** leggi il testo, prova da solo almeno 10 minuti, poi apri lo svolgimento. La strategia di attacco è sempre visibile: è la parte da imparare a memoria.

**Indice**

- Spazi di Hilbert e proiezioni: [Esonero 2025 Es. 3](#esonero-2025--esercizio-3) · [Giugno 2024 Es. 4](#appello-di-giugno-2024--esercizio-4) · [Luglio 2024 Es. 4](#appello-di-luglio-2024--esercizio-4) · [Pre-esonero II 2024 Es. 3](#pre-esonero-ii-2024--esercizio-3) · [Giugno 2025 Es. 4](#appello-di-giugno-2025--esercizio-4)
- Convoluzione: [Scritto di giugno 2025 Es. 2](#scritto-di-giugno-2025--esercizio-2)
- Successioni in $L^p$: [Secondo esonero 2025 Es. 2 (A)](#secondo-esonero-2025--esercizio-2-versione-a) · [Secondo esonero 2025 Es. 2 (B)](#secondo-esonero-2025--esercizio-2-versione-b)
- Integrali multipli e integrabilità: [Terzo esonero 2025 Es. 2](#terzo-esonero-2025--esercizio-2)
- Integrali con parametro: [Secondo esonero 2025 Es. 3 (A)](#secondo-esonero-2025--esercizio-3-versione-a) · [Secondo esonero 2025 Es. 3 (B)](#secondo-esonero-2025--esercizio-3-versione-b) · [Giugno 2025 Es. 3](#appello-di-giugno-2025--esercizio-3)

---

## Esonero 2025 – Esercizio 3

**Testo.** In $L^2(0,1)$ sia
$$M = \Big\{f\in L^2(0,1) : \int_0^{1/2}f(x)\dd x = 0\Big\}.$$
1. Mostrare che $M$ è un sottospazio chiuso.
2. Determinare $M^\perp$.
3. Calcolare la proiezione $P_Mf$ di una generica $f\in L^2(0,1)$.

> [!TIP]
> **Strategia di attacco:** scrivi il vincolo come prodotto scalare con una funzione fissa: $\int_0^{1/2}f = \langle f, g\rangle$ con $g = \chi_{(0,1/2)}$. Poi applichi la [formula dell'iperpiano](/analisi-reale/basi-teoria.md#a3-proiezioni-su-convessi-chiusi-le-ricette).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Sottospazio chiuso.** Sia $g = \chi_{(0,1/2)}$, con $\norm g_2^2 = \tfrac12$. Il funzionale $\varphi(f) = \langle f, g\rangle$ è lineare, e per Cauchy–Schwarz
$$\abs{\varphi(f) - \varphi(h)}\le\norm g_2\,\norm{f - h}_2 = \tfrac{1}{\sqrt2}\norm{f - h}_2 ,$$
quindi è continuo. $M = \ker\varphi$ è un sottospazio chiuso (controimmagine del chiuso $\{0\}$). (si usa: [Hölder](/analisi-reale/basi-teoria.md#_10-hölder-e-minkowski))

**Passo 2 – Ortogonale.** $M = \{g\}^\perp = (\operatorname{span}\{g\})^\perp$. Poiché $\operatorname{span}\{g\}$ è chiuso (dimensione finita),
$$M^\perp = \operatorname{span}\{g\}^{\perp\perp} = \operatorname{span}\{\chi_{(0,1/2)}\}.$$

**Passo 3 – Proiezione.**
$$
\begin{aligned}
P_Mf &= f - \frac{\langle f, g\rangle}{\norm g^2}\,g \\
&= f - 2\Big(\int_0^{1/2}f\Big)\chi_{(0,1/2)} .
\end{aligned}
$$

**Verifica.** $\int_0^{1/2}P_Mf = c - 2c\cdot\tfrac12 = 0$, dove $c = \int_0^{1/2}f$: quindi $P_Mf\in M$, e $f - P_Mf$ è un multiplo di $g$, cioè sta in $M^\perp$. ✓

**Risultato:** $M^\perp = \operatorname{span}\{\chi_{(0,1/2)}\}$ e $P_Mf = f - 2\big(\int_0^{1/2}f\big)\chi_{(0,1/2)}$.

</details>

---

## Appello di giugno 2024 – Esercizio 4

**Testo.** In $L^2(0,\infty)$ sia
$$M = \Big\{v\in L^2(0,\infty) : \int_0^\infty v(x)\,e^{-x}\dd x = 0\Big\}.$$
Mostrare che $M$ è un sottospazio (quindi convesso) chiuso, determinare $M^\perp$ e la proiezione di $f\in L^2(0,\infty)$ su $M$.

> [!TIP]
> **Strategia di attacco:** è lo stesso esercizio del precedente con $g(x) = e^{-x}$. Calcola subito $\norm g_2^2$: è il numero che compare nella formula.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il vincolo come prodotto scalare.** $g(x) = e^{-x}\in L^2(0,\infty)$ e
$$\norm g_2^2 = \int_0^\infty e^{-2x}\dd x = \frac12 .$$
$M = \ker\varphi$ con $\varphi(v) = \langle v, g\rangle$ continuo (Cauchy–Schwarz): sottospazio chiuso. Ogni sottospazio è convesso.

**Passo 2 – Ortogonale.** Come sopra, $M^\perp = \operatorname{span}\{e^{-x}\}$.

**Passo 3 – Proiezione.**
$$P_Mf(x) = f(x) - 2\Big(\int_0^\infty f(t)\,e^{-t}\dd t\Big)e^{-x}.$$

**Verifica.** Con $c = \int_0^\infty fe^{-t}$: $\int_0^\infty P_Mf\,e^{-x} = c - 2c\cdot\tfrac12 = 0$. ✓

**Risultato:** $M^\perp = \operatorname{span}\{e^{-x}\}$, $P_Mf = f - 2\langle f, e^{-x}\rangle e^{-x}$.

</details>

---

## Appello di luglio 2024 – Esercizio 4

**Testo.** Sia
$$M = \Big\{f\in L^2(0,\infty) : \int_0^\infty f(x)^2\,e^x\dd x < \infty\Big\}.$$
Mostrare che $M$ è un sottospazio di $L^2(0,\infty)$, stabilire se è chiuso e determinare $M^\perp$.

> [!TIP]
> **Strategia di attacco:** un sottospazio che contiene $C_c(0,\infty)$ è **denso**. Se è anche diverso da tutto $L^2$, non è chiuso, e il suo ortogonale è $\{0\}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Sottospazio.** Se $f, h\in M$ e $\lambda\in\R$: $(f + h)^2\le2f^2 + 2h^2$, quindi $\int(f + h)^2e^x\le2\int f^2e^x + 2\int h^2e^x < \infty$; e $\int(\lambda f)^2e^x = \lambda^2\int f^2e^x$. Inoltre $M\subseteq L^2$ perché $e^x\ge1$.

**Passo 2 – $M$ è denso.** Se $\varphi\in C_c(0,\infty)$ ha supporto in $[0,R]$, allora $\int\varphi^2e^x\le e^R\int\varphi^2 < \infty$: $C_c(0,\infty)\subseteq M$. Poiché $C_c$ è denso in $L^2$, anche $M$ lo è: $\overline M = L^2(0,\infty)$. (si usa: [densità di $C_c$](/analisi-reale/basi-teoria.md#_11-completezza-e-densità))

**Passo 3 – $M$ non è chiuso.** Basta una funzione di $L^2$ fuori da $M$. Sia $h(x) = \dfrac{e^{-x/2}}{\sqrt{1 + x}}$. Allora
$$\int_0^\infty h^2 = \int_0^\infty\frac{e^{-x}}{1 + x}\dd x\le1, \qquad \int_0^\infty h^2e^x = \int_0^\infty\frac{\dd x}{1 + x} = +\infty .$$
Quindi $h\in L^2\setminus M$, e $M\ne\overline M$.

**Passo 4 – Ortogonale.** $M^\perp = \overline M^\perp = (L^2)^\perp = \{0\}$.

> [!WARNING]
> **Attenzione (correzione agli appunti):** negli appunti la non chiusura è solo accennata. Occhio anche al controesempio "naturale" $\dfrac{e^{-x/2}}{1 + x}$: **sta in $M$**, perché $\int_0^\infty\frac{\dd x}{(1 + x)^2} = 1 < \infty$. Serve un decadimento più lento, come $\frac{1}{\sqrt{1 + x}}$.

**Risultato:** $M$ è un sottospazio denso e non chiuso; $M^\perp = \{0\}$.

</details>

---

## Pre-esonero II 2024 – Esercizio 3

**Testo.** In $L^2(0,1)$ sia
$$K = \Big\{f : \int_0^{1/2}f - \int_{1/2}^1f = 1\Big\}.$$
Mostrare che $K$ è convesso e chiuso, e trovare l'elemento di $K$ di norma minima.

> [!TIP]
> **Strategia di attacco:** $K$ è un iperpiano affine $\{\langle f, h\rangle = 1\}$. L'elemento di norma minima è la proiezione di $0$ su $K$, cioè un multiplo di $h$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il vincolo.** Sia $h = \chi_{(0,1/2)} - \chi_{(1/2,1)}$. Allora $\int_0^{1/2}f - \int_{1/2}^1f = \langle f, h\rangle$ e $\norm h_2^2 = \int_0^1h^2 = 1$.

**Passo 2 – Convesso e chiuso.** Se $\langle f_1, h\rangle = \langle f_2, h\rangle = 1$ e $s\in[0,1]$, allora $\langle sf_1 + (1-s)f_2, h\rangle = 1$: convesso. È la controimmagine di $\{1\}$ tramite il funzionale continuo $f\mapsto\langle f, h\rangle$: chiuso. Non è vuoto ($h\in K$).

**Passo 3 – Norma minima.** Per il [teorema della proiezione](/analisi-reale/basi-teoria.md#_13-spazi-di-hilbert-e-proiezione) esiste un unico $u\in K$ di norma minima. Per la [formula dell'iperpiano affine](/analisi-reale/basi-teoria.md#a3-proiezioni-su-convessi-chiusi-le-ricette):
$$u = \frac{1}{\norm h^2}\,h = \chi_{(0,1/2)} - \chi_{(1/2,1)}, \qquad \norm u_2 = 1 .$$

**Verifica (secondo metodo).** Per ogni $f\in K$, per Cauchy–Schwarz
$$1 = \langle f, h\rangle\le\norm f_2\,\norm h_2 = \norm f_2 ,$$
con uguaglianza solo se $f = \lambda h$; il vincolo dà $\lambda = 1$. ✓

**Risultato:** l'elemento di norma minima è $u = \chi_{(0,1/2)} - \chi_{(1/2,1)}$, con $\norm u_2 = 1$.

</details>

---

## Appello di giugno 2025 – Esercizio 4

**Testo.** Sia
$$M = \Big\{f\in L^2(0,\infty) : \int_0^\infty\frac{f(x)}{1 + x}\dd x\le0\Big\}.$$
Stabilire se $M$ è convesso, chiuso, un sottospazio. Calcolare la proiezione su $M$.

> [!TIP]
> **Strategia di attacco:** è un **semispazio** $\{\langle f, g\rangle\le0\}$ con $g = \frac{1}{1 + x}$. Le funzioni già in $M$ restano ferme; le altre si proiettano sull'iperpiano di bordo.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il vincolo.** $g(x) = \frac{1}{1 + x}\in L^2(0,\infty)$ con
$$\norm g_2^2 = \int_0^\infty\frac{\dd x}{(1 + x)^2} = 1 .$$

**Passo 2 – Proprietà.** Convesso: se $\langle f_1, g\rangle\le0$ e $\langle f_2, g\rangle\le0$, anche ogni combinazione convessa ha prodotto $\le0$. Chiuso: controimmagine di $(-\infty,0]$ tramite un funzionale continuo. **Non** è un sottospazio: $-g\in M$ (prodotto $-1$) ma $g = (-1)(-g)\notin M$.

**Passo 3 – Proiezione.** Con $c = \langle f, g\rangle = \int_0^\infty\frac{f(t)}{1 + t}\dd t$:
$$
P_Mf = \begin{cases} f & \text{se } c\le0, \\[4pt] f - \dfrac{c}{1 + x} & \text{se } c > 0. \end{cases}
$$

**Verifica.** Se $c > 0$, $u = f - cg$ ha $\langle u, g\rangle = c - c = 0$, quindi $u\in M$. Per ogni $m\in M$:
$$\langle f - u, m - u\rangle = c\,\big(\langle m, g\rangle - 0\big)\le0,$$
che è la [caratterizzazione della proiezione](/analisi-reale/basi-teoria.md#a3-proiezioni-su-convessi-chiusi-le-ricette). ✓

**Risultato:** convesso e chiuso, non sottospazio; $P_Mf = f - \frac{\max\{c, 0\}}{1 + x}$.

</details>

---

## Scritto di giugno 2025 – Esercizio 2

**Testo.** Siano $f = \chi_{(-1,1)}$ e $g(x) = e^{-\abs x}$ su $\R$. Calcolare $f*g$ e dire in quali spazi $L^p$ sta.

> [!TIP]
> **Strategia di attacco:** $(\chi_{(-1,1)}*g)(x) = \int_{x-1}^{x+1}e^{-\abs u}\dd u$. Il risultato è pari, quindi basta $x\ge0$; i casi sono "l'intervallo $(x - 1, x + 1)$ contiene $0$" oppure no.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Riscrittura.** Con $u = x - y$:
$$(f*g)(x) = \int_{-1}^1e^{-\abs{x - y}}\dd y = \int_{x-1}^{x+1}e^{-\abs u}\dd u .$$
Cambiando $x$ in $-x$ e $u$ in $-u$ l'integrale non cambia: $f*g$ è pari. (si usa: [convoluzione](/analisi-reale/basi-teoria.md#a2-convoluzione))

**Passo 2 – Caso $x\ge1$** (l'intervallo sta in $u\ge0$):
$$
\begin{aligned}
(f*g)(x) &= \int_{x-1}^{x+1}e^{-u}\dd u \\
&= e^{-(x-1)} - e^{-(x+1)} \\
&= e^{-x}\big(e - e^{-1}\big).
\end{aligned}
$$

**Passo 3 – Caso $0\le x < 1$** (l'intervallo contiene $0$):
$$
\begin{aligned}
(f*g)(x) &= \int_{x-1}^0e^{u}\dd u + \int_0^{x+1}e^{-u}\dd u \\
&= \big(1 - e^{x-1}\big) + \big(1 - e^{-x-1}\big) \\
&= 2 - e^{x-1} - e^{-x-1}.
\end{aligned}
$$

**Passo 4 – Spazi.** $f\in L^1\cap L^\infty$ e $g\in L^1$, con $\norm f_1 = 2$, $\norm g_1 = 2$, $\norm f_\infty = 1$. Per le [disuguaglianze di Young](/analisi-reale/basi-teoria.md#a2-convoluzione): $f*g\in L^1$ con $\norm{f*g}_1\le4$ (anzi $= 4$, perché tutto è positivo e vale Tonelli) e $f*g\in L^\infty$ con $\norm{f*g}_\infty\le2$. Stando in $L^1\cap L^\infty$, sta in ogni $L^p$, $1\le p\le\infty$.

**Verifica.** In $x = 1$ le due formule danno $1 - e^{-2}$ entrambe: la funzione è continua, come previsto da Young. Il massimo è in $0$: $2 - 2/e\approx1{,}26\le2$. ✓

**Risultato:**
$$(f*g)(x) = \begin{cases} 2 - e^{\abs x - 1} - e^{-\abs x - 1} & \abs x < 1, \\[4pt] e^{-\abs x}\,(e - e^{-1}) & \abs x\ge1, \end{cases}$$
che sta in $L^p(\R)$ per ogni $p\in[1,\infty]$.

</details>

---

## Secondo esonero 2025 – Esercizio 2 (versione A)

**Testo.** Sia $f_m(x) = \dfrac{mx}{m^2 + x^2}$ su $\R$, $m\ge1$.
1. Per quali $p\in[1,\infty]$ si ha $f_m\in L^p(\R)$? Calcolare $\norm{f_m}_\infty$.
2. Studiare la convergenza puntuale, uniforme e in $L^p$ di $(f_m)$.

> [!TIP]
> **Strategia di attacco:** il cambio $x = my$ mostra che $f_m(my) = f_1(y)$: la funzione è sempre la stessa, "allargata" di un fattore $m$. Il massimo resta fisso e la norma $L^p$ cresce come $m^{1/p}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Norma infinito.** Per $x > 0$, $m^2 + x^2\ge2mx$ (AM-GM), quindi $\abs{f_m}\le\frac12$, con uguaglianza in $x = m$: $\norm{f_m}_\infty = \frac12$.

**Passo 2 – Integrabilità.** $f_m$ è continua e limitata; per $\abs x\to\infty$, $\abs{f_m(x)}\sim m/\abs x$. Quindi $\abs{f_m}^p$ è integrabile all'infinito se e solo se $p > 1$: $f_m\in L^p$ per $p\in(1,\infty]$, non per $p = 1$.

**Passo 3 – Norma $L^p$.** Con $x = my$, $\dd x = m\dd y$:
$$\norm{f_m}_p^p = \int_\R\Big(\frac{m\abs x}{m^2 + x^2}\Big)^p\dd x = m\int_\R\Big(\frac{\abs y}{1 + y^2}\Big)^p\dd y = m\,C_p ,$$
con $0 < C_p < \infty$ per $p > 1$.

**Passo 4 – Convergenze.**
- **Puntuale:** per $x$ fissato, $f_m(x) = \frac{mx}{m^2 + x^2}\to0$.
- **Uniforme:** no, perché $\sup\abs{f_m} = \frac12\not\to0$.
- **In $L^p$** ($1 < p < \infty$): se $f_m\to f$ in $L^p$, una sottosuccessione converge q.o., quindi $f = 0$; ma $\norm{f_m}_p = (mC_p)^{1/p}\to\infty$. Nessuna convergenza in $L^p$.

**Risultato:** $f_m\in L^p$ per $p\in(1,\infty]$, $\norm{f_m}_\infty = \frac12$; converge a $0$ puntualmente, ma non uniformemente né in $L^p$.

</details>

---

## Secondo esonero 2025 – Esercizio 2 (versione B)

**Testo.** Sia $f_m(x) = \dfrac{m}{m^2 + \abs{x - m}}$ su $\R$, $m\ge1$. Per quali $p$ si ha $f_m\in L^p$? Studiare la convergenza puntuale, uniforme e in $L^p$.

> [!TIP]
> **Strategia di attacco:** trasla $y = x - m$: la norma non cambia. Poi calcola $\norm{f_m}_p^p$ esplicitamente: è una potenza di $m$, e il suo esponente decide tutto.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Norma infinito.** Il massimo è in $x = m$: $\norm{f_m}_\infty = \frac{m}{m^2} = \frac1m$.

**Passo 2 – Norma $L^p$** ($p > 1$). Con $y = x - m$ e per simmetria:
$$
\begin{aligned}
\norm{f_m}_p^p &= 2\int_0^\infty\frac{m^p}{(m^2 + y)^p}\dd y \\
&= 2m^p\,\frac{(m^2)^{1-p}}{p - 1} \\
&= \frac{2\,m^{2-p}}{p - 1}.
\end{aligned}
$$
Per $p = 1$ l'integrale $\int_0^\infty\frac{\dd y}{m^2 + y}$ diverge: $f_m\in L^p$ se e solo se $p\in(1,\infty]$.

**Passo 3 – Convergenze.**
- **Uniforme** (quindi anche puntuale) a $0$: $\norm{f_m}_\infty = \frac1m\to0$.
- **In $L^p$:** $\norm{f_m}_p^p = \frac{2m^{2-p}}{p-1}\to0$ se e solo se $p > 2$. Per $p = 2$ resta $2$, per $1 < p < 2$ esplode. Il limite in $L^p$, se esiste, è $0$ (limite puntuale), quindi per $p\le2$ non c'è convergenza.

**Risultato:** $f_m\in L^p$ per $p\in(1,\infty]$; $f_m\to0$ uniformemente, e in $L^p$ se e solo se $p > 2$ (o $p = \infty$).

</details>

---

## Terzo esonero 2025 – Esercizio 2

**Testo.**
1. Calcolare $\displaystyle\iint_D\frac{\dd x\dd y}{x\,(x^2 + y)^2}$, dove $D = \{(x,y) : x > 0,\ x^2y > 1\}$.
2. Per quali $p\ge1$ la funzione $f(x) = \dfrac{e^{-\abs x}}{\abs x^{3/2}}$ sta in $L^p(\R^n)$?

> [!TIP]
> **Strategia di attacco:** (1) integrando positivo, quindi **Tonelli**: si integra prima in $y$ (il dominio è $y > 1/x^2$). (2) Coordinate polari: il problema è solo vicino a $0$, perché l'esponenziale uccide l'infinito.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Integrale interno.** Per $x > 0$ fissato (si usa: [Tonelli](/analisi-reale/basi-teoria.md#_9-fubini-e-tonelli)):
$$
\begin{aligned}
\int_{1/x^2}^\infty\frac{\dd y}{(x^2 + y)^2} &= \Big[-\frac{1}{x^2 + y}\Big]_{1/x^2}^\infty \\
&= \frac{1}{x^2 + 1/x^2} = \frac{x^2}{x^4 + 1}.
\end{aligned}
$$

**Passo 2 – Integrale esterno.** Dividendo per $x$ e ponendo $u = x^2$:
$$\int_0^\infty\frac{x}{x^4 + 1}\dd x = \frac12\int_0^\infty\frac{\dd u}{1 + u^2} = \frac\pi4 .$$

**Passo 3 – Integrabilità in polari.** Con $r = \abs x$ e $\omega_{n}$ l'area della sfera unitaria:
$$\int_{\R^n}\abs f^p = \omega_n\int_0^\infty e^{-pr}\,r^{-3p/2}\,r^{n-1}\dd r .$$
All'infinito l'esponenziale garantisce la convergenza. Vicino a $0$ serve $n - 1 - \frac{3p}{2} > -1$, cioè $p < \frac{2n}{3}$. Per $p = \infty$ no: $f$ è illimitata vicino a $0$.

**Risultato:** (1) $\dfrac\pi4$. (2) $f\in L^p(\R^n)$ se e solo se $1\le p < \dfrac{2n}{3}$. In particolare per $n = 1$ non sta in nessun $L^p$ con $p\ge1$; per $n = 2$ solo per $1\le p < \frac43$.

</details>

---

## Secondo esonero 2025 – Esercizio 3 (versione A)

**Testo.** Sia $F(t) = \displaystyle\int_0^\infty\frac{e^{-tx}}{1 + x^2}\dd x$ per $t\ge0$.
1. Mostrare che $F$ è continua su $[0,\infty)$ e derivabile su $(0,\infty)$; calcolare $F'$.
2. Calcolare $\lim_{t\to\infty}F(t)$.
3. $F$ è derivabile da destra in $t = 0$?

> [!TIP]
> **Strategia di attacco:** è la [ricetta degli integrali con parametro](/analisi-reale/basi-teoria.md#a1-integrali-dipendenti-da-un-parametro). Il punto delicato è il 3: il dominante della derivata non regge fino a $t = 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Continuità.** Per ogni $t\ge0$: $\Big|\frac{e^{-tx}}{1 + x^2}\Big|\le\frac{1}{1 + x^2}\in L^1(0,\infty)$, e l'integrando è continuo in $t$. Quindi $F$ è continua su $[0,\infty)$, con $F(0) = \frac\pi2$.

**Passo 2 – Derivata.** $\partial_t\frac{e^{-tx}}{1 + x^2} = -\frac{x\,e^{-tx}}{1 + x^2}$. Per $t\ge a > 0$:
$$\Big|\frac{x\,e^{-tx}}{1 + x^2}\Big|\le x\,e^{-ax}\in L^1(0,\infty).$$
Quindi su $[a,\infty)$, e per l'arbitrarietà di $a$ su tutto $(0,\infty)$:
$$F'(t) = -\int_0^\infty\frac{x\,e^{-tx}}{1 + x^2}\dd x .$$

**Passo 3 – Limite.** Per $x > 0$ l'integrando tende a $0$ per $t\to\infty$, ed è dominato da $\frac{1}{1 + x^2}$: $\lim_{t\to\infty}F(t) = 0$.

**Passo 4 – Derivata destra in $0$.**
$$\frac{F(t) - F(0)}{t} = -\int_0^\infty\frac{1 - e^{-tx}}{t}\cdot\frac{\dd x}{1 + x^2}.$$
La funzione $t\mapsto\frac{1 - e^{-tx}}{t}$ è decrescente e tende a $x$ per $t\to0^+$. Per la [convergenza monotona](/analisi-reale/basi-teoria.md#_6-convergenza-monotona-e-fatou):
$$\lim_{t\to0^+}\frac{F(t) - F(0)}{t} = -\int_0^\infty\frac{x}{1 + x^2}\dd x = -\infty .$$

> [!WARNING]
> **Attenzione (correzioni agli appunti):** negli appunti la derivata compare con $(1 + x^2)^2$ al denominatore: è sbagliato, il denominatore non si deriva in $t$ e resta $1 + x^2$. Inoltre la derivata destra in $0$ **non** è $-\frac12$: è $-\infty$, perché $\frac{x}{1 + x^2}$ non è integrabile all'infinito.

**Risultato:** $F$ continua su $[0,\infty)$, $F'(t) = -\int_0^\infty\frac{xe^{-tx}}{1 + x^2}\dd x$ per $t > 0$, $F\to0$ all'infinito, $F'_+(0) = -\infty$.

</details>

---

## Secondo esonero 2025 – Esercizio 3 (versione B)

**Testo.** Sia $F(t) = \displaystyle\int_0^\infty\frac{e^{-x}}{1 + t/x}\dd x$ per $t\ge0$. Studiare continuità, derivabilità, $\lim_{t\to\infty}F(t)$ e la derivata destra in $0$.

> [!TIP]
> **Strategia di attacco:** riscrivi l'integrando come $\frac{x\,e^{-x}}{x + t}$: tutto diventa trasparente. Stesso schema della versione A.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Continuità.** $0\le\frac{x\,e^{-x}}{x + t}\le e^{-x}\in L^1$ per ogni $t\ge0$: $F$ continua su $[0,\infty)$, con $F(0) = \int_0^\infty e^{-x} = 1$.

**Passo 2 – Derivata.** $\partial_t\frac{x\,e^{-x}}{x + t} = -\frac{x\,e^{-x}}{(x + t)^2}$. Per $t\ge a > 0$ è dominata da $\frac{x\,e^{-x}}{a^2}\in L^1$. Quindi per $t > 0$:
$$F'(t) = -\int_0^\infty\frac{x\,e^{-x}}{(x + t)^2}\dd x .$$

**Passo 3 – Limite.** L'integrando tende a $0$ ed è dominato da $e^{-x}$: $\lim_{t\to\infty}F(t) = 0$.

**Passo 4 – Derivata destra in $0$.** Poiché $\frac{x}{x + t} - 1 = -\frac{t}{x + t}$:
$$\frac{F(t) - F(0)}{t} = -\int_0^\infty\frac{e^{-x}}{x + t}\dd x\ \xrightarrow{t\to0^+}\ -\int_0^\infty\frac{e^{-x}}{x}\dd x = -\infty,$$
per convergenza monotona ($\frac{1}{x + t}\uparrow\frac1x$).

**Risultato:** $F$ continua su $[0,\infty)$, derivabile su $(0,\infty)$, $F\to0$, $F'_+(0) = -\infty$.

</details>

---

## Appello di giugno 2025 – Esercizio 3

**Testo.** Sia $F(t) = \displaystyle\int_0^1\frac{1 + t}{\sqrt{x^2 + t^2x}}\dd x$. Determinare dove è definita, studiarne continuità e derivabilità, e calcolare $\lim_{t\to\infty}F(t)$.

> [!TIP]
> **Strategia di attacco:** vicino a $x = 0$ il denominatore si comporta come $t\sqrt x$ se $t\ne0$, ma come $x$ se $t = 0$. Questo decide il dominio. Tutti i dominanti si prendono per $t$ in un intervallo $[a,b]$ con $a > 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Dominio.** Per $t = 0$: $F(0) = \int_0^1\frac{\dd x}{x} = +\infty$. Per $t\ne0$: $\frac{1 + t}{\sqrt{x^2 + t^2x}}\le\frac{\abs{1 + t}}{\abs t\sqrt x}$, integrabile. Studiamo $t > 0$.

**Passo 2 – Continuità.** Per $t\in[a,b]$, $0 < a$:
$$0 < \frac{1 + t}{\sqrt{x^2 + t^2x}}\le\frac{1 + b}{a\sqrt x}\in L^1(0,1).$$
Per la [continuità degli integrali con parametro](/analisi-reale/basi-teoria.md#a1-integrali-dipendenti-da-un-parametro), $F$ è continua su $(0,\infty)$.

**Passo 3 – Derivata.** Derivando il quoziente:
$$
\begin{aligned}
\partial_t\frac{1 + t}{\sqrt{x^2 + t^2x}} &= \frac{(x^2 + t^2x) - (1 + t)\,tx}{(x^2 + t^2x)^{3/2}} \\
&= \frac{x^2 - tx}{(x^2 + t^2x)^{3/2}} .
\end{aligned}
$$
Per $t\in[a,b]$: $\abs{x^2 - tx}\le(1 + b)\,x$ e $(x^2 + t^2x)^{3/2}\ge a^3x^{3/2}$, quindi la derivata è dominata da $\frac{1 + b}{a^3\sqrt x}\in L^1$. $F$ è derivabile su $(0,\infty)$ con $F'(t) = \int_0^1\frac{x^2 - tx}{(x^2 + t^2x)^{3/2}}\dd x$.

**Passo 4 – Limite.** Per $t\ge1$: $\frac{1 + t}{\sqrt{x^2 + t^2x}}\le\frac{1 + t}{t\sqrt x}\le\frac{2}{\sqrt x}$; e puntualmente $\frac{1 + t}{\sqrt{x^2 + t^2x}}\to\frac{1}{\sqrt x}$. Per convergenza dominata:
$$\lim_{t\to\infty}F(t) = \int_0^1\frac{\dd x}{\sqrt x} = 2 .$$

> [!WARNING]
> **Attenzione (correzione agli appunti):** i dominanti vanno presi per $t\ge a > 0$, non "per ogni $t > 0$": vicino a $t = 0$ la funzione $F$ esplode (per convergenza monotona $F(t)\to+\infty$ per $t\to0^+$).

**Risultato:** $F$ è definita, continua e derivabile su $(0,\infty)$, con $\lim_{t\to\infty}F(t) = 2$ e $\lim_{t\to0^+}F(t) = +\infty$.

</details>
