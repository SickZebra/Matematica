# ✅ Analisi II – Esami svolti

Tracce d'esame reali risolte passo-passo, con il richiamo alla teoria usata in ogni passaggio.

> [!NOTE]
> Per aggiungere una traccia: scatta una foto del testo e chiedi a Claude di "svolgere l'esame e aggiungerlo a esami-svolti di Analisi II".

<!-- Schema:

## Appello del GG mese AAAA – Esercizio N

**Testo.** ...

> [!TIP]
> **Strategia di attacco:** ...

**Svolgimento.**

**Passo 1 – ...** (si usa: [Teorema X](/analisi-2/basi-teoria.md#...))

$$ ... $$

> [!WARNING]
> **Attenzione:** ...

**Risultato:** ...
-->


## 🗂️ Prima prova in itinere – 26 novembre 2026

**Analisi Matematica II**, Matematica, a.a. 2026/27. Docenti: V. Crismale, A. Garroni, C. Mascia. Quattro varianti (compiti A, B, C, D) con la **stessa struttura**: cambiano solo i numeri. Gli svolgimenti qui sotto seguono le soluzioni ufficiali, riscritte con i richiami alla teoria del sito e un controllo per ogni risultato.

| Esercizio | Cosa chiede | Teoria che serve |
|---|---|---|
| 1 | lunghezza di una curva e retta tangente | [lunghezza](/analisi-2/basi-teoria.md#_3-lunghezza-di-una-curva-e-ascissa-curvilinea), [curve regolari](/analisi-2/basi-teoria.md#_2-curve-regolari-e-versore-tangente) |
| 2 | derivata direzionale e differenziabilità nell'origine | [differenziabilità](/analisi-2/basi-teoria.md#_7-derivate-parziali-direzionali-e-differenziabilità), [formula del gradiente](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale) |
| 3 | punti stazionari e max/min assoluti su un semicerchio | [estremi liberi](/analisi-2/basi-teoria.md#_10-massimi-e-minimi-liberi), Weierstrass |
| 4 | funzione implicita in due punti e un limite | [Dini](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini), [Taylor](/analisi-2/basi-teoria.md#_9-derivate-seconde-schwarz-e-taylor) |

> [!TIP]
> **Strategia di attacco per la prova:** i quattro esercizi sono "a ricetta". Il punto che fa la differenza è sempre lo stesso: **dire quale teorema usi e perché le ipotesi valgono** (regolarità della curva, $f$ di classe $C^\infty$ vicino al punto, compattezza di $D$, $f_y \ne 0$). Chi scrive solo i conti perde punti anche con il risultato giusto.

---

## Prova in itinere 26/11/2026 – Esercizio 1

**Testo (compito A).** Si consideri la curva $\varphi(t) = (1 - 3t^2,\ 2t^3)$, $t \in [0,1]$.
1. Calcolare la lunghezza della curva.
2. Scrivere l'equazione cartesiana della retta tangente al sostegno nel punto $\varphi(1)$.

> [!TIP]
> **Strategia di attacco:** calcola $\varphi'$, raccogli dentro la radice il fattore che la rende un quadrato perfetto, e riconosci la derivata di una potenza: $2t(1 + t^2)^{1/2}$ è la derivata di $\tfrac23(1 + t^2)^{3/2}$.

**Passo 1 – Velocità** (si usa: [lunghezza delle curve C1](/analisi-2/basi-teoria.md#_3-lunghezza-di-una-curva-e-ascissa-curvilinea)). $\varphi \in C^1([0,1])$ e
$$
\begin{aligned}
\varphi'(t) &= (-6t,\ 6t^2), \\
\norm{\varphi'(t)} &= \sqrt{36t^2 + 36t^4} = 6\abs{t}\sqrt{1 + t^2}.
\end{aligned}
$$
Su $[0,1]$ si ha $\abs{t} = t$.

**Passo 2 – Lunghezza.**
$$
\begin{aligned}
L &= \int_0^1 6t\sqrt{1 + t^2}\dd t \\
&= 3\int_0^1 2t\,(1 + t^2)^{1/2}\dd t \\
&= 3\Big[\tfrac23(1 + t^2)^{3/2}\Big]_0^1 \\
&= 2\big(2\sqrt2 - 1\big).
\end{aligned}
$$

**Passo 3 – Tangente** (si usa: [curve regolari](/analisi-2/basi-teoria.md#_2-curve-regolari-e-versore-tangente)). $\varphi(1) = (-2, 2)$ e $\varphi'(1) = (-6, 6) = 6(-1, 1) \ne 0$: la curva è regolare in $t = 1$ e la tangente ha direzione $(-1, 1)$. In forma parametrica $x = -2 - s$, $y = 2 + s$; eliminando $s$:
$$x + y = 0 .$$

**Controllo.** La lunghezza deve superare la distanza tra gli estremi $\varphi(0) = (1, 0)$ e $\varphi(1) = (-2, 2)$, cioè $\sqrt{13} \approx 3{,}61$. Infatti $2(2\sqrt2 - 1) \approx 3{,}66$. ✓ (Il sostegno è quasi un segmento: la curva è poco incurvata.)

> [!WARNING]
> **Attenzione:** $\sqrt{36t^2} = 6\abs{t}$. Qui $t \ge 0$ e il modulo sparisce, ma va scritto: su un intervallo come $[-1, 1]$ dimenticarlo darebbe lunghezza $0$. E per la tangente serve verificare $\varphi'(1) \ne 0$ prima di usarlo come direzione.

**Risultato:** $L = 2(2\sqrt2 - 1)$; tangente $x + y = 0$.

<details>
<summary>👁️ Compiti B, C, D: testi e svolgimenti</summary>

**Compito B.** $\varphi(t) = (4t^3,\ 2 - 6t^2)$. Qui $\varphi' = (12t^2, -12t)$ e $\norm{\varphi'} = 12t\sqrt{1 + t^2}$, quindi
$$L = 6\Big[\tfrac23(1 + t^2)^{3/2}\Big]_0^1 = 4(2\sqrt2 - 1).$$
$\varphi(1) = (4, -4)$, $\varphi'(1) = 12(1, -1)$: tangente $x + y = 0$.

**Compito C.** $\varphi(t) = (3t^2 - 1,\ -2t^3)$. $\norm{\varphi'} = 6t\sqrt{1 + t^2}$, $L = 2(2\sqrt2 - 1)$. $\varphi(1) = (2, -2)$, $\varphi'(1) = 6(1, -1)$: tangente $x + y = 0$.

**Compito D.** $\varphi(t) = (4t^3,\ 6t^2 - 2)$. $\norm{\varphi'} = 12t\sqrt{1 + t^2}$, $L = 4(2\sqrt2 - 1)$. $\varphi(1) = (4, 4)$, $\varphi'(1) = 12(1, 1)$: tangente $x - y = 0$.

</details>

---

## Prova in itinere 26/11/2026 – Esercizio 2

**Testo (compito A).** Sia
$$
f(x,y) = \begin{cases} \dfrac{4x^2y}{x^2 + 2y^2} - 3\sin(xy) & (x,y) \ne (0,0), \\ 0 & (x,y) = (0,0). \end{cases}
$$
1. Calcolare la derivata direzionale di $f$ in $(1,0)$ lungo $v = \big(-\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}\big)$.
2. Stabilire se $f$ è differenziabile in $(0,0)$.

> [!TIP]
> **Strategia di attacco:** lontano dall'origine $f$ è $C^\infty$, quindi si usa la [formula del gradiente](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale) senza fare limiti. Nell'origine invece si va per definizione: derivate parziali col rapporto incrementale, poi il limite del resto diviso $\norm{(x,y)}$.

**Passo 1 – Regolarità vicino a (1,0)** (si usa: [differenziale totale](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale)). In un intorno di $(1,0)$ il denominatore $x^2 + 2y^2$ non si annulla: $f$ è composizione di funzioni $C^\infty$, quindi $C^1$, quindi differenziabile. Vale $f_v(1,0) = \langle Df(1,0), v\rangle$.

**Passo 2 – Gradiente in (1,0).** Per $(x,y) \ne (0,0)$:
$$
\begin{aligned}
f_x &= \frac{16xy^3}{(x^2 + 2y^2)^2} - 3y\cos(xy), \\
f_y &= \frac{4x^4 - 8x^2y^2}{(x^2 + 2y^2)^2} - 3x\cos(xy).
\end{aligned}
$$
In $(1,0)$: $f_x = 0$, $f_y = 4 - 3 = 1$, quindi $Df(1,0) = (0,1)$ e
$$f_v(1,0) = \Big\langle(0,1), \Big(-\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}\Big)\Big\rangle = \frac{1}{\sqrt2}.$$

**Passo 3 – Derivate parziali nell'origine** (per definizione). $f(h,0) = 0$ e $f(0,k) = 0$, quindi
$$f_x(0,0) = \lim_{h\to0}\frac{f(h,0) - 0}{h} = 0, \qquad f_y(0,0) = 0 .$$

**Passo 4 – Il limite di differenziabilità** (si usa: [definizione di differenziabilità](/analisi-2/basi-teoria.md#_7-derivate-parziali-direzionali-e-differenziabilità)). Con $Df(0,0) = (0,0)$, $f$ è differenziabile in $(0,0)$ se e solo se
$$\lim_{(x,y)\to(0,0)}\frac{f(x,y)}{\sqrt{x^2 + y^2}} = 0 .$$
Lungo la semiretta $y = x$, $x > 0$ (si usa il [teorema ponte](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili)):
$$
\begin{aligned}
\frac{f(x,x)}{\sqrt2\,x}
&= \frac{1}{\sqrt2\,x}\Big(\frac{4x^3}{3x^2} - 3\sin(x^2)\Big) \\
&= \frac{4}{3\sqrt2} - \frac{3}{\sqrt2}\cdot\frac{\sin(x^2)}{x} \\
&\longrightarrow \frac{4}{3\sqrt2} \ne 0 .
\end{aligned}
$$
Quindi $f$ **non** è differenziabile in $(0,0)$.

**Controllo con la formula del gradiente.** Se $f$ fosse differenziabile in $(0,0)$, tutte le derivate direzionali sarebbero $\langle(0,0), v\rangle = 0$. Invece lungo $v = \tfrac{1}{\sqrt2}(1,1)$:
$$f_v(0,0) = \lim_{t\to0}\frac{f(t/\sqrt2, t/\sqrt2)}{t} = \frac{4}{3\sqrt2} \ne 0 .$$
Stessa conclusione, per un'altra strada. ✓ (Nota che $f$ è continua in $(0,0)$: il problema è solo la differenziabilità.)

> [!WARNING]
> **Attenzione:** derivate parziali nulle nell'origine **non** bastano. È l'errore più comune: concludere "$Df(0,0) = 0$, quindi è differenziabile". Il punto è proprio il limite del Passo 4.

**Risultato:** $f_v(1,0) = \frac{1}{\sqrt2}$; $f$ non è differenziabile in $(0,0)$.

<details>
<summary>👁️ Compiti B, C, D: testi e svolgimenti</summary>

**Compito B.** $f = 3\sin(xy) - \dfrac{2x^2y}{x^2 + 3y^2}$. In $(1,0)$: $f_y = 3 - 2 = 1$, $Df(1,0) = (0,1)$, $f_v(1,0) = \frac{1}{\sqrt2}$. Lungo $y = x$, $x > 0$:
$$\frac{f(x,x)}{\sqrt2\,x} = \frac{3}{\sqrt2}\cdot\frac{\sin(x^2)}{x} - \frac{2x^3}{4x^2\cdot\sqrt2\,x} \to -\frac{1}{2\sqrt2} \ne 0 .$$
Non differenziabile.

**Compito C.** $f = 2\sin(xy) - \dfrac{4x^2y}{3x^2 + y^2}$. In $(1,0)$: $f_y = 2 - \frac43 = \frac23$, $Df(1,0) = (0, \tfrac23)$, $f_v(1,0) = \frac{2}{3\sqrt2} = \frac{\sqrt2}{3}$. Lungo $y = x$ il rapporto tende a $-\frac{4}{4\sqrt2} = -\frac{1}{\sqrt2} \ne 0$. Non differenziabile.

**Compito D.** $f = \dfrac{3x^2y}{x^2 + 2y^2} - \sin(xy)$. In $(1,0)$: $f_y = 3 - 1 = 2$, $Df(1,0) = (0,2)$, $f_v(1,0) = \frac{2}{\sqrt2} = \sqrt2$. Lungo $y = x$ il rapporto tende a $\frac{3}{3\sqrt2} = \frac{1}{\sqrt2} \ne 0$. Non differenziabile.

</details>

---

## Prova in itinere 26/11/2026 – Esercizio 3

**Testo (compito A).** Sia $f(x,y) = \dfrac{e^{3(x+y)}}{e^{2(x^2 - xy + y^2)}}$.
1. Determinare e classificare i punti stazionari liberi di $f$ in $\R^2$.
2. Determinare massimo e minimo assoluti di $f$ su $D = \{x^2 + y^2 \le 1,\ y \ge 0\}$.

> [!TIP]
> **Strategia di attacco:** $f = e^{g}$ con $g$ polinomio di secondo grado. L'esponenziale è strettamente crescente con derivata positiva, quindi $f$ e $g$ hanno **gli stessi punti stazionari, della stessa natura, e gli stessi punti di max e min** su qualunque insieme. Si lavora su $g$, che è molto più semplice. Sulla semicirconferenza, la sostituzione $s = x + y$ (o $d = x - y$) trasforma $g$ in una parabola in una variabile.

**Passo 1 – Riduzione a g.** $f = e^{g}$ con
$$g(x,y) = 3(x + y) - 2(x^2 - xy + y^2) = -2x^2 + 2xy - 2y^2 + 3x + 3y .$$
Per la [derivata delle restrizioni](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale), $Df = e^{g}Dg$, quindi $Df = 0 \iff Dg = 0$.

**Passo 2 – Punti stazionari** (si usa: [Fermat e test della Hessiana](/analisi-2/basi-teoria.md#_10-massimi-e-minimi-liberi)).
$$
\begin{cases}
g_x = -4x + 2y + 3 = 0 \\
g_y = 2x - 4y + 3 = 0
\end{cases}
$$
Sottraendo: $-6x + 6y = 0$, cioè $y = x$; poi $-2x + 3 = 0$. Unico punto stazionario $P_0 = \big(\tfrac32, \tfrac32\big)$. La Hessiana di $g$ è costante:
$$D^2 g = \begin{pmatrix} -4 & 2 \\ 2 & -4 \end{pmatrix}, \qquad g_{xx} = -4 < 0,\quad \det D^2 g = 12 > 0 .$$
Definita negativa: $P_0$ è di **massimo** relativo, anzi assoluto su $\R^2$ ($g$ è un paraboloide concavo), con $f(P_0) = e^{9/2}$.

**Passo 3 – Esistenza su D.** $D$ è chiuso e limitato, $f$ è continua: per Weierstrass max e min esistono. $P_0$ ha norma $\frac{3\sqrt2}{2} > 1$: non sta in $D$, quindi max e min sono sul **bordo**.

**Passo 4 – Segmento** $\Gamma_1 = \{(x, 0) : x \in [-1,1]\}$. $h(x) = g(x,0) = -2x^2 + 3x$, con $h'(x) = 0$ per $x = \tfrac34$:
$$g(-1,0) = -5, \qquad g(1,0) = 1, \qquad g\big(\tfrac34, 0\big) = \tfrac98 .$$

**Passo 5 – Semicirconferenza** $\Gamma_2 = \{x^2 + y^2 = 1,\ y \ge 0\}$. Qui $x^2 + y^2 = 1$, quindi $g = 3(x + y) - 2(1 - xy)$. Con $s = x + y$ vale $2xy = s^2 - 1$:
$$\psi(s) = 3s + (s^2 - 1) - 2 = s^2 + 3s - 3 .$$
Con $x = \cos\theta$, $y = \sin\theta$, $\theta \in [0,\pi]$: $s = \sqrt2\sin(\theta + \tfrac\pi4)$ copre $[-1, \sqrt2]$ ($s = -1$ in $(-1,0)$, $s = \sqrt2$ in $(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2})$). Il vertice della parabola è in $s = -\tfrac32$, fuori dall'intervallo: $\psi$ è crescente, con
$$\psi(-1) = -5, \qquad \psi(\sqrt2) = 3\sqrt2 - 1 \approx 3{,}24 .$$

**Passo 6 – Confronto.** I candidati valgono $-5$, $1$, $\tfrac98$, $3\sqrt2 - 1$.

**Controllo.** Un campionamento numerico di $g$ su tutto il bordo di $D$ dà minimo $-5$ in $(-1,0)$ e massimo $\approx 3{,}2426$ in $(0{,}7071;\ 0{,}7071)$. ✓

> [!WARNING]
> **Attenzione:** non dimenticare i **vertici** del bordo, $(\pm1, 0)$, dove il segmento incontra l'arco: lì nessuna derivata si annulla, eppure il minimo è proprio in $(-1,0)$. E quando parametrizzi l'arco con $s$, controlla l'intervallo in cui $s$ varia davvero.

**Risultato:** massimo relativo (e assoluto su $\R^2$) in $\big(\tfrac32, \tfrac32\big)$, valore $e^{9/2}$. Su $D$: minimo $e^{-5}$ in $(-1,0)$, massimo $e^{3\sqrt2 - 1}$ in $\big(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\big)$.

<details>
<summary>👁️ Compiti B, C, D: testi e svolgimenti</summary>

**Compito B.** $f = \dfrac{e^{2(x^2 - xy + y^2)}}{e^{x - y}}$, $g = 2x^2 - 2xy + 2y^2 - x + y$. $Dg = 0$ dà $P_0 = \big(\tfrac16, -\tfrac16\big)$, $D^2 g = \begin{pmatrix} 4 & -2 \\ -2 & 4\end{pmatrix}$ definita positiva: **minimo**, $f(P_0) = e^{-1/6}$. $P_0 \notin D$ ($y < 0$).
- Segmento: $g(x,0) = 2x^2 - x$, critico in $x = \tfrac14$: $g(-1,0) = 3$, $g(1,0) = 1$, $g(\tfrac14, 0) = -\tfrac18$.
- Arco, con $d = x - y \in [-\sqrt2, 1]$ e $2xy = 1 - d^2$: $\psi(d) = d^2 - d + 1$, con vertice $\psi(\tfrac12) = \tfrac34$, $\psi(1) = 1$, $\psi(-\sqrt2) = 3 + \sqrt2$.

Minimo $e^{-1/8}$ in $(\tfrac14, 0)$; massimo $e^{3 + \sqrt2}$ in $\big(-\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\big)$.

**Compito C.** $f = \dfrac{e^{x^2 - xy + y^2}}{e^{2(x - y)}}$, $g = x^2 - xy + y^2 - 2x + 2y$. $P_0 = \big(\tfrac23, -\tfrac23\big)$, $D^2 g = \begin{pmatrix} 2 & -1 \\ -1 & 2\end{pmatrix}$: **minimo**, $f(P_0) = e^{-4/3}$, fuori da $D$.
- Segmento: $g(x,0) = x^2 - 2x$, decrescente su $[-1,1]$: $g(-1,0) = 3$, $g(1,0) = -1$.
- Arco: $\psi(d) = \tfrac12 d^2 - 2d + \tfrac12$, decrescente su $[-\sqrt2, 1]$: $\psi(1) = -1$, $\psi(-\sqrt2) = \tfrac32 + 2\sqrt2$.

Minimo $e^{-1}$ in $(1,0)$; massimo $e^{3/2 + 2\sqrt2}$ in $\big(-\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\big)$.

**Compito D.** $f = \dfrac{e^{2(x+y)}}{e^{x^2 - xy + y^2}}$, $g = -x^2 + xy - y^2 + 2x + 2y$. $P_0 = (2,2)$, $D^2 g = \begin{pmatrix} -2 & 1 \\ 1 & -2\end{pmatrix}$: **massimo**, $f(P_0) = e^4$, fuori da $D$.
- Segmento: $g(x,0) = -x^2 + 2x$, crescente su $[-1,1]$: $g(-1,0) = -3$, $g(1,0) = 1$.
- Arco, con $s = x + y$: $\psi(s) = \tfrac12 s^2 + 2s - \tfrac32$, crescente su $[-1,\sqrt2]$: $\psi(-1) = -3$, $\psi(\sqrt2) = 2\sqrt2 - \tfrac12$.

Minimo $e^{-3}$ in $(-1,0)$; massimo $e^{2\sqrt2 - 1/2}$ in $\big(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\big)$.

Tutti i valori sono stati ricontrollati campionando numericamente $g$ sul bordo di $D$. ✓

</details>

---

## Prova in itinere 26/11/2026 – Esercizio 4

**Testo (compito A).** Si consideri l'equazione $f(x,y) = y^2 - 2ye^x + 2x = 0$.
1. Dimostrare che esistono esattamente due punti con ascissa $x = 0$ intorno ai quali l'equazione definisce implicitamente una funzione derivabile $y = \varphi(x)$, e calcolare $\varphi'(0)$ in ciascuno.
2. Detto $y = g(x)$ il ramo per $(0,0)$, calcolare $\displaystyle\lim_{x\to0}\frac{g(x) - x}{x^2}$.

> [!TIP]
> **Strategia di attacco:** (1) trova i punti risolvendo $f(0,y) = 0$; (2) controlla $f_y \ne 0$ in ciascuno ([Dini](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini)); (3) $\varphi' = -f_x/f_y$. Per il limite: se $g'(0) = 1$, allora $g(x) - x = \tfrac12 g''(0)x^2 + o(x^2)$ e il limite è $\tfrac12 g''(0)$. Per avere $g''(0)$ si deriva **due volte** l'identità $f(x, g(x)) = 0$.

**Passo 1 – I punti.** $f(0,y) = y^2 - 2y = y(y - 2) = 0$: $P_1 = (0,0)$ e $P_2 = (0,2)$. Non ce ne sono altri: sono esattamente due.

**Passo 2 – Ipotesi di Dini.** $f \in C^\infty(\R^2)$ e $f_y = 2y - 2e^x$:
$$f_y(0,0) = -2 \ne 0, \qquad f_y(0,2) = 2 \ne 0 .$$
Intorno a ciascun punto l'equazione definisce un'unica funzione implicita, di classe $C^\infty$ (📖 Oss. 4.2.9).

**Passo 3 – Derivate.** $f_x = -2ye^x + 2$, quindi
$$\varphi_1'(0) = -\frac{f_x(0,0)}{f_y(0,0)} = -\frac{2}{-2} = 1, \qquad \varphi_2'(0) = -\frac{f_x(0,2)}{f_y(0,2)} = -\frac{-2}{2} = 1 .$$

**Passo 4 – Derivata seconda.** Sia $g = \varphi_1$, con $g(0) = 0$, $g'(0) = 1$. Da $g^2 - 2ge^x + 2x = 0$:
$$
\begin{aligned}
&\text{(I)}\quad 2gg' - 2g'e^x - 2ge^x + 2 = 0, \\
&\text{(II)}\quad 2(g')^2 + 2gg'' - 2g''e^x - 4g'e^x - 2ge^x = 0 .
\end{aligned}
$$
In $x = 0$ la (II) dà $2 - 2g''(0) - 4 = 0$, cioè $g''(0) = -1$.

**Passo 5 – Limite** (si usa: [Taylor in una variabile](/analisi-2/basi-teoria.md#_9-derivate-seconde-schwarz-e-taylor)).
$$\lim_{x\to0}\frac{g(x) - x}{x^2} = \frac{g''(0)}{2} = -\frac12 .$$

**Controllo con lo sviluppo.** Sostituendo $g = x + cx^2 + o(x^2)$ e $e^x = 1 + x + \tfrac{x^2}{2} + o(x^2)$ nell'equazione, il coefficiente di $x^2$ è $1 - 2c - 2 = 0$, cioè $c = -\tfrac12$. ✓

> [!WARNING]
> **Attenzione:** nella (II) il termine $-2g'e^x$ compare **due volte** (dalla derivata di $-2g'e^x$ e da quella di $-2ge^x$): da qui il $-4g'e^x$. È il punto dove si sbaglia più spesso.

**Risultato:** $P_1 = (0,0)$ con $\varphi'(0) = 1$; $P_2 = (0,2)$ con $\varphi'(0) = 1$; limite $-\tfrac12$.

<details>
<summary>👁️ Compiti B, C, D: testi e svolgimenti</summary>

**Compito B.** $f = 3y^2 - ye^x + x$. $f(0,y) = y(3y - 1)$: punti $(0,0)$ e $(0,\tfrac13)$. $f_y = 6y - e^x$ vale $-1$ e $1$; $f_x = -ye^x + 1$ vale $1$ e $\tfrac23$. Quindi $\varphi'(0) = 1$ e $\varphi'(0) = -\tfrac23$. Derivando due volte $3g^2 - ge^x + x = 0$ in $0$: $6 - g''(0) - 2 = 0$, $g''(0) = 4$, limite $2$.

**Compito C.** $f = 2y^2 - ye^x + x$. Punti $(0,0)$ e $(0,\tfrac12)$, con $\varphi'(0) = 1$ e $\varphi'(0) = -\tfrac12$. Da $4 - g''(0) - 2 = 0$: $g''(0) = 2$, limite $1$.

**Compito D.** $f = y^2 - 3ye^x + 3x$. Punti $(0,0)$ e $(0,3)$; $f_y = 2y - 3e^x$ vale $-3$ e $3$; $f_x = -3ye^x + 3$ vale $3$ e $-6$. Quindi $\varphi'(0) = 1$ e $\varphi'(0) = 2$. Da $2 - 3g''(0) - 6 = 0$: $g''(0) = -\tfrac43$, limite $-\tfrac23$.

Tutti i limiti sono stati ricontrollati con lo sviluppo in serie della funzione implicita. ✓

</details>

---

## 📊 Tabella riassuntiva – prima prova in itinere

| Quesito | A | B | C | D |
|---|---|---|---|---|
| 1.1 lunghezza | $2(2\sqrt2 - 1)$ | $4(2\sqrt2 - 1)$ | $2(2\sqrt2 - 1)$ | $4(2\sqrt2 - 1)$ |
| 1.2 tangente | $x + y = 0$ | $x + y = 0$ | $x + y = 0$ | $x - y = 0$ |
| 2.1 derivata direzionale | $\frac{1}{\sqrt2}$ | $\frac{1}{\sqrt2}$ | $\frac{\sqrt2}{3}$ | $\sqrt2$ |
| 2.2 differenziabile in 0 | no | no | no | no |
| 3.1 punto stazionario | $(\frac32, \frac32)$ max | $(\frac16, -\frac16)$ min | $(\frac23, -\frac23)$ min | $(2,2)$ max |
| 3.2 minimo su D | $e^{-5}$ | $e^{-1/8}$ | $e^{-1}$ | $e^{-3}$ |
| 3.2 massimo su D | $e^{3\sqrt2 - 1}$ | $e^{3 + \sqrt2}$ | $e^{3/2 + 2\sqrt2}$ | $e^{2\sqrt2 - 1/2}$ |
| 4.1 derivate | $1$; $1$ | $1$; $-\frac23$ | $1$; $-\frac12$ | $1$; $2$ |
| 4.2 limite | $-\frac12$ | $2$ | $1$ | $-\frac23$ |

> [!NOTE]
> Vuoi allenarti su una prova dello stesso tipo, con numeri nuovi? Vai alla [simulazione della prima prova in itinere](/analisi-2/esami-simili.md) negli esercizi simili.
