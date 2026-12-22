# 🏋️ Analisi II – Esercizi simili

Esercizi di allenamento ordinati come i capitoli delle dispense di Garroni e Malusa. **Prova da solo**, poi apri lo svolgimento.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/analisi-2/esami-svolti.md).

**Indice**

- Capitolo 1–2 · Curve, limiti e continuità: esercizi 1–2
- Capitolo 3 · Calcolo differenziale: esercizi 3–5
- Capitolo 4 · Dini, varietà, moltiplicatori di Lagrange: esercizi 6–8
- Capitolo 5 · Funzioni olomorfe e serie di potenze: esercizi 9–10
- Capitolo 6 · Forme differenziali: esercizi 11–12
- Capitolo 7 · Integrali doppi e teoremi nel piano: esercizi 13–14
- Capitolo 8 · Analisi complessa e residui: esercizi 15–17
- Capitolo 9 · Superfici, integrali tripli, Stokes e divergenza: esercizi 18–21
- 🎯 Simulazione della prima prova in itinere: esercizi 22–25
- 📝 Dai fogli di esercizi del corso: esercizi 26–34
- Complementi (fuori dalle dispense): esercizi 35–37

---

## Capitolo 1–2 · Curve, limiti e continuità

### Esercizio 1 ⭐ Lunghezza della cicloide

Sia $\varphi(t) = (t - \sin t,\ 1 - \cos t)$, $t \in [0, 2\pi]$ (un arco di **cicloide**: il percorso di un punto sul bordo di una ruota di raggio $1$). Stabilire in quali punti la curva è regolare e calcolarne la lunghezza.

<details>
<summary>💡 Suggerimento</summary>

Usa $1 - \cos t = 2\sin^2(t/2)$ per togliere la radice.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Curve regolari](/analisi-2/basi-teoria.md#_2-curve-regolari-e-versore-tangente), [lunghezza](/analisi-2/basi-teoria.md#_3-lunghezza-di-una-curva-e-ascissa-curvilinea).

**Passo 1 – Velocità.** $\varphi'(t) = (1 - \cos t,\ \sin t)$, e
$$
\begin{aligned}
\norm{\varphi'(t)}^2 &= (1 - \cos t)^2 + \sin^2 t \\
&= 2 - 2\cos t \\
&= 4\sin^2(t/2).
\end{aligned}
$$

**Passo 2 – Regolarità.** $\varphi'(t) = 0$ se e solo se $\sin(t/2) = 0$, cioè $t = 0$ o $t = 2\pi$: solo agli estremi. Nei punti interni la curva è regolare, e la definizione del corso (📖 Oss. 1.2.6) non chiede nulla agli estremi. Lì il sostegno ha due **cuspidi** (la ruota tocca terra).

**Passo 3 – Lunghezza.** Su $[0, 2\pi]$ si ha $\sin(t/2) \ge 0$, quindi $\norm{\varphi'(t)} = 2\sin(t/2)$ e
$$
\begin{aligned}
L &= \int_0^{2\pi}2\sin(t/2)\dd t \\
&= \Big[-4\cos(t/2)\Big]_0^{2\pi} \\
&= 4 + 4 = 8.
\end{aligned}
$$

**Verifica.** La lunghezza deve superare la corda tra gli estremi $(0,0)$ e $(2\pi, 0)$, che è $2\pi \approx 6{,}28$, e la poligonale $(0,0) \to (\pi, 2) \to (2\pi, 0)$, lunga $2\sqrt{\pi^2 + 4} \approx 7{,}45$. Con $8$ siamo coerenti. ✓

> [!WARNING]
> **Attenzione:** $\sqrt{4\sin^2(t/2)} = 2\abs{\sin(t/2)}$, non $2\sin(t/2)$. Qui il segno è positivo su tutto l'intervallo, ma su $[0, 4\pi]$ (due archi) dimenticare il modulo darebbe lunghezza $0$.

</details>

### Esercizio 2 ⭐ Due limiti nell'origine

Stabilire se esistono i limiti in $(0,0)$ di
$$f(x,y) = \frac{x^2y}{x^2+y^2}, \qquad g(x,y) = \frac{xy}{x^2+y^2}.$$

<details>
<summary>💡 Suggerimento</summary>

Per $f$ cerca una maggiorazione in coordinate polari che non dipenda da $\theta$. Per $g$ prova le rette $y = mx$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Restrizioni e criterio in coordinate polari](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili).

**Funzione $f$.** In polari $x = \rho\cos\theta$, $y = \rho\sin\theta$:
$$
\begin{aligned}
\abs{f} &= \frac{\rho^3\cos^2\theta\,\abs{\sin\theta}}{\rho^2} \\
&= \rho\cos^2\theta\,\abs{\sin\theta} \\
&\le \rho \xrightarrow[\rho\to0]{} 0 .
\end{aligned}
$$
La maggiorazione non dipende da $\theta$: il limite **esiste e vale $0$**.

**Verifica:** anche senza polari, $\dfrac{x^2}{x^2+y^2} \le 1$ dà $\abs f \le \abs y \to 0$. ✓

**Funzione $g$.** Lungo $y = mx$ con $x \ne 0$:
$$g(x, mx) = \frac{mx^2}{x^2 + m^2x^2} = \frac{m}{1 + m^2}.$$
Per $m = 0$ vale $0$, per $m = 1$ vale $\tfrac12$: due restrizioni con limiti diversi, quindi il limite **non esiste**.

</details>

---

## Capitolo 3 · Calcolo differenziale

### Esercizio 3 ⭐⭐ Continua e derivabile, ma differenziabile?

Sia $f(x,y) = \dfrac{x^2y}{x^2+y^2}$ per $(x,y) \ne (0,0)$ e $f(0,0) = 0$. Stabilire se $f$ è continua, se ha derivate parziali e se è differenziabile in $(0,0)$. Calcolare le derivate direzionali in $(0,0)$.

<details>
<summary>💡 Suggerimento</summary>

La continuità è l'esercizio 2. Per la differenziabilità usa la definizione: quale limite deve fare $0$?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Differenziabilità e formula del gradiente](/analisi-2/basi-teoria.md#_7-derivate-parziali-direzionali-e-differenziabilità).

**Passo 1 – Continuità.** Per l'esercizio 2, $f \to 0 = f(0,0)$: è continua.

**Passo 2 – Derivate parziali con la definizione.** $f(t, 0) = 0$ e $f(0, t) = 0$ per ogni $t$, quindi
$$\partial_x f(0,0) = \lim_{t\to0}\frac{0 - 0}{t} = 0, \qquad \partial_y f(0,0) = 0.$$

**Passo 3 – Differenziabilità.** Il candidato differenziale è $L = 0$. Bisogna vedere se
$$\frac{f(h,k) - 0 - 0}{\sqrt{h^2+k^2}} = \frac{h^2k}{(h^2+k^2)^{3/2}} \to 0.$$
Lungo $h = k > 0$: $\dfrac{h^3}{(2h^2)^{3/2}} = \dfrac{1}{2\sqrt2} \ne 0$. Il limite non è $0$: $f$ **non è differenziabile** in $(0,0)$.

**Passo 4 – Derivate direzionali.** Per $v = (\cos\alpha, \sin\alpha)$:
$$f_v(0,0) = \lim_{t\to0}\frac{t^3\cos^2\alpha\sin\alpha}{t\cdot t^2} = \cos^2\alpha\sin\alpha.$$

**Verifica con la formula del gradiente.** Se $f$ fosse differenziabile, dovrebbe valere $f_v = \langle Df, v\rangle = 0$ per ogni $v$. Invece per $\alpha = \pi/4$ si ha $f_v = \tfrac{1}{2\sqrt2} \ne 0$. Seconda prova della non differenziabilità. ✓

> [!TIP]
> **Intuizione:** è l'esempio da ricordare. $f$ è continua, ha **tutte** le derivate direzionali, ma $v \mapsto f_v$ non è lineare: il grafico non ha piano tangente.

</details>

### Esercizio 4 ⭐⭐ Punti critici e Hessiana

Trovare e classificare i punti critici di $f(x,y) = x^3 + y^3 - 3xy$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Fermat e test della Hessiana](/analisi-2/basi-teoria.md#_10-massimi-e-minimi-liberi).

**Passo 1 – Punti critici.**
$$
\begin{cases}
f_x = 3x^2 - 3y = 0 \\
f_y = 3y^2 - 3x = 0
\end{cases}
\Longrightarrow
\begin{cases}
y = x^2 \\
x^4 = x
\end{cases}
$$
Da $x(x^3 - 1) = 0$ si ha $x = 0$ o $x = 1$ (l'unica radice reale di $x^3 = 1$). Punti critici: $(0,0)$ e $(1,1)$.

**Passo 2 – Hessiana.**
$$H = \begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}, \qquad \det H = 36xy - 9.$$

**Passo 3 – Classificazione.**

- $(0,0)$: $\det H = -9 < 0$, **sella**.
- $(1,1)$: $\det H = 27 > 0$ e $f_{xx} = 6 > 0$, **minimo locale**, con $f(1,1) = -1$.

**Verifica della sella.** Lungo $y = x$: $f = 2x^3 - 3x^2 \approx -3x^2 < 0$; lungo $y = -x$: $f = 3x^2 > 0$. Vicino all'origine $f$ assume valori di entrambi i segni, e $f(0,0) = 0$. ✓

> [!WARNING]
> **Attenzione:** $(1,1)$ è un minimo **locale** ma non assoluto: $f(x, 0) = x^3 \to -\infty$ per $x\to-\infty$.

</details>

### Esercizio 5 ⭐⭐ Derivare sotto il segno di integrale

1. Calcolare $F'(x)$ per $x > 0$, dove $\displaystyle F(x) = \int_x^{x^2}\frac{\sin(xt)}{t}\dd t$.
2. Per $a > 0$ sia $\displaystyle I(a) = \int_0^{\pi/2}\ln\big(a^2\cos^2 t + \sin^2 t\big)\dd t$. Calcolare $I'(a)$ e dedurre $I(a)$.

<details>
<summary>💡 Suggerimento</summary>

Nel punto 2 calcola prima $I(1)$. Per l'integrale di $I'(a)$ dividi numeratore e denominatore per $\cos^2 t$ e poni $u = \tan t$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Integrali dipendenti da un parametro](/analisi-2/basi-teoria.md#_11-integrali-dipendenti-da-un-parametro), [regola della catena](/analisi-2/basi-teoria.md#_12-matrice-jacobiana-e-funzioni-composte).

**Punto 1 – Formula di Leibniz.** Con $f(x,t) = \frac{\sin(xt)}{t}$, $\alpha(x) = x$, $\beta(x) = x^2$ (tutto continuo per $x, t > 0$):
$$
\begin{aligned}
F'(x) &= \int_x^{x^2}\cos(xt)\dd t \\
&\quad + \frac{\sin(x^3)}{x^2}\cdot 2x - \frac{\sin(x^2)}{x}\cdot 1 \\
&= \frac{\sin(x^3) - \sin(x^2)}{x} + \frac{2\sin(x^3)}{x} - \frac{\sin(x^2)}{x} \\
&= \frac{3\sin(x^3) - 2\sin(x^2)}{x}.
\end{aligned}
$$

**Verifica.** Con $s = xt$ si ha $F(x) = \int_{x^2}^{x^3}\frac{\sin s}{s}\dd s$, e per il teorema fondamentale del calcolo
$$F'(x) = \frac{\sin(x^3)}{x^3}\cdot 3x^2 - \frac{\sin(x^2)}{x^2}\cdot 2x,$$
che è lo stesso risultato. ✓

**Punto 2 – Valore iniziale.** $I(1) = \int_0^{\pi/2}\ln 1\dd t = 0$.

**Derivata.** L'integranda e la sua derivata in $a$ sono continue per $a > 0$ (l'argomento del logaritmo è $\ge \min(a^2, 1) > 0$), quindi si deriva sotto il segno:
$$I'(a) = \int_0^{\pi/2}\frac{2a\cos^2 t}{a^2\cos^2 t + \sin^2 t}\dd t = \int_0^{\pi/2}\frac{2a}{a^2 + \tan^2 t}\dd t .$$
Con $u = \tan t$, $\dd t = \frac{\dd u}{1 + u^2}$, e i fratti semplici $\frac{1}{(a^2 + u^2)(1 + u^2)} = \frac{1}{a^2 - 1}\Big(\frac{1}{1 + u^2} - \frac{1}{a^2 + u^2}\Big)$ (per $a \ne 1$):
$$
\begin{aligned}
I'(a) &= \frac{2a}{a^2 - 1}\int_0^{+\infty}\Big(\frac{1}{1 + u^2} - \frac{1}{a^2 + u^2}\Big)\dd u \\
&= \frac{2a}{a^2 - 1}\Big(\frac\pi2 - \frac{\pi}{2a}\Big) \\
&= \frac{\pi}{a + 1}.
\end{aligned}
$$
Per continuità vale anche in $a = 1$.

**Integrazione.** $I(a) = I(1) + \int_1^a\frac{\pi}{s + 1}\dd s = \pi\ln\frac{1 + a}{2}$.

**Verifica.** Per $a = 1$ la formula dà $\pi\ln 1 = 0 = I(1)$. Un controllo numerico per $a = 3$ dà $I(3) \approx 2{,}1776$, e $\pi\ln 2 \approx 2{,}1776$. ✓

</details>

---

## Capitolo 4 · Dini, varietà, moltiplicatori di Lagrange

### Esercizio 6 ⭐⭐ Funzione implicita e retta tangente

Verificare che l'equazione $x^2 + y^3 + xy - 3 = 0$ definisce, vicino a $(1,1)$, una funzione $y = g(x)$. Calcolare $g'(1)$ e scrivere la retta tangente.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema di Dini](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini).

**Passo 1 – Ipotesi.** $F(x,y) = x^2 + y^3 + xy - 3$ è $C^\infty$, $F(1,1) = 1 + 1 + 1 - 3 = 0$, e
$$\partial_yF = 3y^2 + x, \qquad \partial_yF(1,1) = 4 \ne 0.$$
Per Dini esiste $g$ di classe $C^1$ con $g(1) = 1$.

**Passo 2 – Derivata.** $\partial_xF = 2x + y$, quindi
$$g'(1) = -\frac{\partial_xF(1,1)}{\partial_yF(1,1)} = -\frac34.$$

**Passo 3 – Tangente.** $y = 1 - \tfrac34(x - 1)$, cioè $3x + 4y - 7 = 0$.

**Verifica.** La tangente deve essere perpendicolare a $D F(1,1) = (3, 4)$: infatti la retta $3x + 4y = 7$ ha normale $(3,4)$. ✓

</details>

### Esercizio 7 ⭐⭐ Massimi e minimi vincolati su una circonferenza

Trovare massimo e minimo di $f(x,y) = x + 2y$ sulla circonferenza $x^2 + y^2 = 5$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Moltiplicatori di Lagrange](/analisi-2/basi-teoria.md#_16-moltiplicatori-di-lagrange), [Weierstrass](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili).

**Passo 1 – Esistenza.** La circonferenza è chiusa e limitata, quindi compatta; $f$ è continua: per Weierstrass max e min esistono. Inoltre $D g = (2x, 2y) \ne 0$ sul vincolo.

**Passo 2 – Sistema di Lagrange.**
$$
\begin{cases}
1 = 2\lambda x \\
2 = 2\lambda y \\
x^2 + y^2 = 5
\end{cases}
$$
Dalle prime due $\lambda \ne 0$ e $y = 2x$. Sostituendo: $5x^2 = 5$, quindi $x = \pm1$.

**Passo 3 – Confronto.** $f(1, 2) = 5$ e $f(-1,-2) = -5$. Massimo $5$ in $(1,2)$, minimo $-5$ in $(-1,-2)$.

**Verifica con Cauchy–Schwarz.** $\abs{x + 2y} = \abs{\langle(1,2), (x,y)\rangle} \le \sqrt5\cdot\sqrt5 = 5$, con uguaglianza quando $(x,y)$ è parallelo a $(1,2)$. ✓

</details>

### Esercizio 8 ⭐⭐⭐ Estremi su un'intersezione cilindro-piano

Sia $\Sigma = \{(x,y,z) : x^2 + y^2 = 2,\ x + z = 1\}$ (l'intersezione di un cilindro con un piano).

1. Verificare che $\Sigma$ è una $1$-varietà e trovare lo spazio tangente in $P = (0, \sqrt2, 1)$.
2. Trovare massimo e minimo di $f(x,y,z) = x + y + z$ su $\Sigma$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Varietà e spazio tangente](/analisi-2/basi-teoria.md#_15-varietà-spazio-tangente-e-spazio-normale), [moltiplicatori di Lagrange](/analisi-2/basi-teoria.md#_16-moltiplicatori-di-lagrange).

**Passo 1 – Rango.** $g = (g_1, g_2) = (x^2 + y^2 - 2,\ x + z - 1)$ e
$$Dg = \begin{pmatrix} 2x & 2y & 0 \\ 1 & 0 & 1\end{pmatrix}.$$
Le due righe sono dipendenti solo se la prima è multipla della seconda: la terza colonna obbliga il multiplo a essere $0$, quindi $x = y = 0$. Ma $(0, 0)$ non soddisfa $x^2 + y^2 = 2$: su $\Sigma$ il rango è $2 = 3 - 1$, e $\Sigma$ è una $1$-varietà (📖 Def. 4.3.2).

**Passo 2 – Spazio tangente in $P$.** $T_\Sigma(P) = \ker Dg(P)$, con
$$Dg(P) = \begin{pmatrix} 0 & 2\sqrt2 & 0 \\ 1 & 0 & 1\end{pmatrix}.$$
Le equazioni $2\sqrt2\,h_2 = 0$ e $h_1 + h_3 = 0$ danno $T_\Sigma(P) = \operatorname{span}\{(1, 0, -1)\}$.

**Passo 3 – Esistenza.** $\Sigma$ è chiuso e limitato ($x^2 + y^2 = 2$ e $z = 1 - x$ con $\abs{x} \le \sqrt2$): per Weierstrass max e min esistono, e per il Passo 1 vanno cercati tra le soluzioni del sistema di Lagrange.

**Passo 4 – Sistema.** $Df = \lambda Dg_1 + \mu Dg_2$:
$$
\begin{cases}
1 = 2\lambda x + \mu \\
1 = 2\lambda y \\
1 = \mu
\end{cases}
$$
Dalla terza $\mu = 1$, e la prima diventa $2\lambda x = 0$. Dalla seconda $\lambda \ne 0$, quindi $x = 0$. Dai vincoli: $y = \pm\sqrt2$, $z = 1$.

**Passo 5 – Confronto.** $f(0, \sqrt2, 1) = 1 + \sqrt2$ (massimo) e $f(0, -\sqrt2, 1) = 1 - \sqrt2$ (minimo).

**Verifica parametrizzando.** $x = \sqrt2\cos t$, $y = \sqrt2\sin t$, $z = 1 - \sqrt2\cos t$. Allora $f = 1 + \sqrt2\sin t$, con massimo $1 + \sqrt2$ per $t = \pi/2$ e minimo $1 - \sqrt2$ per $t = -\pi/2$. ✓ E nel punto di massimo $Df(P) = (1,1,1)$ è ortogonale a $T_\Sigma(P)$: $\langle(1,1,1), (1,0,-1)\rangle = 0$. ✓

</details>

---

## Capitolo 5 · Funzioni olomorfe e serie di potenze

### Esercizio 9 ⭐ Ricostruire una funzione olomorfa

Verificare che $u(x,y) = e^x(x\cos y - y\sin y)$ è armonica e trovare $v$ tale che $f = u + iv$ sia intera. Scrivere $f$ in funzione di $z$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Cauchy–Riemann e armoniche coniugate](/analisi-2/basi-teoria.md#_17-derivata-complessa-e-cauchyriemann).

**Passo 1 – Derivate di u.**
$$
\begin{aligned}
u_x &= e^x(x\cos y - y\sin y + \cos y), \\
u_y &= e^x(-x\sin y - \sin y - y\cos y).
\end{aligned}
$$

**Passo 2 – Armonicità.**
$$
\begin{aligned}
u_{xx} &= e^x(x\cos y - y\sin y + 2\cos y), \\
u_{yy} &= e^x(-x\cos y - 2\cos y + y\sin y).
\end{aligned}
$$
Sommando: $\Delta u = 0$. ✓

**Passo 3 – Prima equazione di CR.** $v_y = u_x = e^x(x\cos y - y\sin y + \cos y)$. Integrando in $y$ (per parti su $y\sin y$: $\int y\sin y\dd y = -y\cos y + \sin y$):
$$v = e^x\big(x\sin y + y\cos y - \sin y + \sin y\big) + c(x) = e^x(x\sin y + y\cos y) + c(x).$$

**Passo 4 – Seconda equazione di CR.** $v_x = e^x(x\sin y + y\cos y + \sin y) + c'(x)$ deve essere uguale a $-u_y = e^x(x\sin y + \sin y + y\cos y)$: quindi $c' = 0$, $c$ costante.

**Passo 5 – In funzione di z.** Per $y = 0$: $f(x) = xe^x + ic$. Per il [prolungamento analitico](/analisi-2/basi-teoria.md#_18-serie-di-potenze-e-funzioni-analitiche) $f(z) = ze^z + ic$.

**Verifica.** $ze^z = (x + iy)e^x(\cos y + i\sin y)$ ha parte reale $e^x(x\cos y - y\sin y) = u$ e parte immaginaria $e^x(x\sin y + y\cos y) = v - c$. ✓

</details>

### Esercizio 10 ⭐⭐ Raggio di convergenza e somma

Trovare raggio e insieme di convergenza di $\displaystyle\sum_{n\ge1}\frac{x^n}{n\,3^n}$ e calcolarne la somma.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Serie di potenze](/analisi-2/basi-teoria.md#_18-serie-di-potenze-e-funzioni-analitiche).

**Passo 1 – Raggio.** Con $a_n = \dfrac{1}{n3^n}$:
$$\abs{\frac{a_n}{a_{n+1}}} = \frac{(n+1)\,3^{n+1}}{n\,3^n} = 3\cdot\frac{n+1}{n} \to 3 = R.$$

**Passo 2 – Estremi.**

- $x = 3$: $\sum\frac1n$, serie armonica, **diverge**.
- $x = -3$: $\sum\frac{(-1)^n}{n}$, **converge** per Leibniz.

Insieme di convergenza: $[-3, 3)$.

**Passo 3 – Somma.** Con $t = x/3$ la serie è $\sum_{n\ge1}t^n/n = -\ln(1 - t)$ per $\abs t < 1$:
$$\sum_{n\ge1}\frac{x^n}{n3^n} = -\ln\Big(1 - \frac x3\Big) = \ln\frac{3}{3 - x}.$$

**Verifica.** Derivando termine a termine: $\sum_{n\ge1}\frac{x^{n-1}}{3^n} = \frac13\cdot\frac{1}{1 - x/3} = \frac{1}{3-x}$, che è proprio la derivata di $\ln\frac{3}{3-x}$. ✓ Per $x = -3$ la formula dà $\ln\frac12 = -\ln 2$, il valore noto di $\sum(-1)^n/n$ (teorema di Abel). ✓

</details>

---

## Capitolo 6 · Forme differenziali

### Esercizio 11 ⭐⭐ Forma esatta e potenziale

Sia $\omega = (2xy + 1)\dd x + (x^2 + 3y^2)\dd y$. Stabilire se è esatta, trovarne un potenziale e calcolare l'integrale lungo una qualsiasi curva da $(0,0)$ a $(1,2)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Forme chiuse ed esatte, calcolo del potenziale](/analisi-2/basi-teoria.md#_20-forme-differenziali-lavoro-e-forme-esatte).

**Passo 1 – Chiusura.** $P = 2xy + 1$, $Q = x^2 + 3y^2$: $P_y = 2x = Q_x$. La forma è chiusa su $\R^2$, che è semplicemente connesso: è **esatta**.

**Passo 2 – Potenziale.** Integrando $P$ in $x$: $U = x^2y + x + c(y)$. Derivando in $y$: $U_y = x^2 + c'(y)$, e imponendo $U_y = Q$ si ottiene $c'(y) = 3y^2$, cioè $c(y) = y^3$:
$$U(x,y) = x^2y + x + y^3.$$
**Verifica:** $U_x = 2xy + 1 = P$ e $U_y = x^2 + 3y^2 = Q$. ✓

**Passo 3 – Integrale.**
$$\int_\gamma\omega = U(1,2) - U(0,0) = 2 + 1 + 8 = 11.$$

**Verifica lungo il segmento** $\varphi(t) = (t, 2t)$, $t \in [0,1]$:
$$
\begin{aligned}
\int_\gamma\omega &= \int_0^1\big[(4t^2 + 1)\cdot 1 + (t^2 + 12t^2)\cdot 2\big]\dd t \\
&= \int_0^1(30t^2 + 1)\dd t = 10 + 1 = 11. \ \checkmark
\end{aligned}
$$

</details>

### Esercizio 12 ⭐⭐ La forma angolare lungo tre curve

Sia $\omega = \dfrac{x\dd y - y\dd x}{x^2 + y^2}$ in $\R^2 \setminus \{(0,0)\}$. Calcolare $\int_\gamma\omega$ quando $\gamma$ è:
1. l'ellisse $\frac{x^2}{4} + y^2 = 1$ percorsa in senso antiorario;
2. la circonferenza di centro $(3, 0)$ e raggio $1$;
3. la curva $\varphi(t) = (\cos t, \sin t)$ con $t \in [0, 6\pi]$.

<details>
<summary>💡 Suggerimento</summary>

Non parametrizzare l'ellisse: $\omega$ è chiusa, usa il teorema di omotopia.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Forme chiuse e omotopia](/analisi-2/basi-teoria.md#_21-forme-chiuse-rotore-e-omotopia).

**Passo 0 – Chiusura.** Con $A = \frac{-y}{x^2+y^2}$ e $B = \frac{x}{x^2+y^2}$:
$$A_y = \frac{y^2 - x^2}{(x^2+y^2)^2} = B_x .$$
Sulla circonferenza unitaria antioraria l'integrale è $2\pi$ (📖 Oss. 6.2.24).

**Punto 1.** L'ellisse si deforma nella circonferenza unitaria senza passare per l'origine, per esempio con $h(t,s) = \big((2 - s)\cos t,\ \sin t\big)$, $s \in [0,1]$. Per il teorema di omotopia l'integrale è $2\pi$.

**Punto 2.** La circonferenza sta nel semipiano $\{x > 0\}$, che è convesso e non contiene l'origine. Lì $\omega$ chiusa è esatta (Poincaré sugli stellati), con potenziale $U = \arctan(y/x)$. Su una curva chiusa l'integrale è $0$.

**Punto 3.** La curva fa tre giri: $\int_0^{6\pi}(\sin^2 t + \cos^2 t)\dd t = 6\pi$.

**Verifica del punto 2.** $U_x = \frac{-y/x^2}{1 + y^2/x^2} = \frac{-y}{x^2+y^2} = A$ e $U_y = \frac{1/x}{1 + y^2/x^2} = \frac{x}{x^2+y^2} = B$. ✓

> [!TIP]
> **Intuizione:** $\int_\gamma\omega = 2\pi\cdot(\text{numero di giri attorno all'origine})$. È l'indice di avvolgimento del [capitolo 8](/analisi-2/basi-teoria.md#_25-integrale-complesso-e-indice-di-avvolgimento), visto con le forme reali.

</details>

---

## Capitolo 7 · Integrali doppi e teoremi nel piano

### Esercizio 13 ⭐ Integrale doppio in coordinate polari

Calcolare $\displaystyle\iint_D x^2\dd x\dd y$, dove $D = \{(x,y) : 1 \le x^2 + y^2 \le 4,\ y \ge 0\}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Coordinate polari](/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie).

**Passo 1 – Dominio in polari.** Mezza corona circolare: $1 \le \rho \le 2$, $0 \le \theta \le \pi$.

**Passo 2 – Integrale** (con il Jacobiano $\rho$):
$$
\begin{aligned}
\iint_D x^2 &= \int_0^\pi\!\!\int_1^2\rho^2\cos^2\theta\cdot\rho\dd\rho\dd\theta \\
&= \Big(\int_0^\pi\cos^2\theta\dd\theta\Big)\Big(\int_1^2\rho^3\dd\rho\Big) \\
&= \frac\pi2\cdot\frac{16 - 1}{4} = \frac{15\pi}{8}.
\end{aligned}
$$
Si è usato $\int_0^\pi\cos^2\theta\dd\theta = \frac\pi2$ (media di $\cos^2$ su un periodo uguale a $\tfrac12$).

**Verifica per simmetria.** Poiché $\int_0^\pi\cos^2\theta\dd\theta = \int_0^\pi\sin^2\theta\dd\theta$, si ha $\iint_D x^2 = \iint_D y^2$, quindi
$$
\begin{aligned}
\iint_D x^2 &= \frac12\iint_D(x^2 + y^2) \\
&= \frac12\int_0^\pi\!\!\int_1^2\rho^3\dd\rho\dd\theta \\
&= \frac12\cdot\frac{15\pi}{4} = \frac{15\pi}{8}. \ \checkmark
\end{aligned}
$$

</details>

### Esercizio 14 ⭐⭐ Stokes nel piano, in due modi

Sia $\Omega$ il disco unitario. Calcolare $\displaystyle\int_{\partial\Omega^+}y^3\dd x - x^3\dd y$ in due modi: direttamente e con la formula di Stokes nel piano.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Formula di Stokes nel piano](/analisi-2/basi-teoria.md#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano), [coordinate polari](/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie).

**Metodo 1 – Stokes.** $F_1 = y^3$, $F_2 = -x^3$, quindi $\partial_x F_2 - \partial_y F_1 = -3x^2 - 3y^2$. In polari:
$$
\begin{aligned}
\int_{\partial\Omega^+}\omega &= \iint_\Omega -3(x^2 + y^2)\dd x\dd y \\
&= -3\int_0^{2\pi}\!\!\int_0^1\rho^2\cdot\rho\dd\rho\dd\theta \\
&= -3\cdot 2\pi\cdot\frac14 = -\frac{3\pi}{2}.
\end{aligned}
$$

**Metodo 2 – Diretto.** $\varphi(t) = (\cos t, \sin t)$, antioraria (il disco resta a sinistra). $\dd x = -\sin t\dd t$, $\dd y = \cos t\dd t$:
$$
\begin{aligned}
\int_{\partial\Omega^+}\omega &= \int_0^{2\pi}\big(-\sin^4 t - \cos^4 t\big)\dd t \\
&= -\Big(\frac{3\pi}{4} + \frac{3\pi}{4}\Big) = -\frac{3\pi}{2},
\end{aligned}
$$
usando $\int_0^{2\pi}\sin^4 t\dd t = \int_0^{2\pi}\cos^4 t\dd t = \frac{3\pi}{4}$. ✓

> [!TIP]
> **Strategia di attacco:** il Metodo 1 evita le potenze quarte di seno e coseno. Quando la curva è chiusa e il campo è regolare dentro, Stokes nel piano è quasi sempre la via più corta.

</details>

---

## Capitolo 8 · Analisi complessa e residui

### Esercizio 15 ⭐⭐ Singolarità e residui

Sia $f(z) = \dfrac{e^z}{z^2(z - 1)}$.
1. Classificare le singolarità di $f$ e calcolarne i residui.
2. Calcolare $\int_\gamma f\dd z$ con $\gamma$ la circonferenza $\abs{z} = 2$ antioraria, e con $\gamma$ la circonferenza $\abs{z} = \tfrac12$ antioraria.
3. Calcolare $\int_{\abs{z}=1}z^2e^{1/z}\dd z$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Singolarità e Laurent](/analisi-2/basi-teoria.md#_28-singolarità-isolate-e-serie-di-laurent), [teorema dei residui](/analisi-2/basi-teoria.md#_29-residui-e-calcolo-di-integrali-reali).

**Punto 1 – Classificazione.** $e^z$ non si annulla mai. Il denominatore ha uno zero doppio in $0$ e uno semplice in $1$: $0$ è un **polo doppio**, $1$ un **polo semplice**.

**Residuo in 1** (polo semplice):
$$\operatorname{Res}[f, 1] = \lim_{z\to1}(z - 1)f(z) = \frac{e^1}{1^2} = e .$$

**Residuo in 0** (polo di ordine $m = 2$):
$$
\begin{aligned}
\operatorname{Res}[f, 0] &= \lim_{z\to0}\frac{\dd}{\dd z}\Big[\frac{e^z}{z - 1}\Big] \\
&= \lim_{z\to0}\frac{e^z(z - 1) - e^z}{(z - 1)^2} \\
&= \frac{-1 - 1}{1} = -2 .
\end{aligned}
$$

**Punto 2.** Su $\abs{z} = 2$ entrambi i poli sono dentro: $\int_\gamma f = 2\pi i(e - 2)$. Su $\abs{z} = \tfrac12$ c'è solo $0$: $\int_\gamma f = -4\pi i$.

**Verifica del residuo in 0 con Laurent.** $\frac{e^z}{z - 1} = -(1 + z + \dots)(1 + z + \dots) = -1 - 2z + \dots$, quindi $f = -\frac{1}{z^2} - \frac{2}{z} + \dots$: il coefficiente di $z^{-1}$ è $-2$. ✓

**Punto 3 – Singolarità essenziale.** Qui non ci sono formule per i poli: si scrive lo sviluppo di Laurent.
$$z^2e^{1/z} = z^2\sum_{k\ge0}\frac{1}{k!\,z^k} = z^2 + z + \frac12 + \frac{1}{3!\,z} + \frac{1}{4!\,z^2} + \dots$$
Infiniti termini negativi: $0$ è essenziale, con $\operatorname{Res} = \frac16$. Quindi l'integrale è $2\pi i\cdot\frac16 = \frac{\pi i}{3}$.

> [!WARNING]
> **Attenzione:** la formula del limite per i residui vale solo nei **poli**. Per una singolarità essenziale va letto il coefficiente $c_{-1}$ dallo sviluppo.

</details>

### Esercizio 16 ⭐⭐ Integrale trigonometrico con i residui

Calcolare $\displaystyle\int_0^{2\pi}\frac{\dd t}{2 + \cos t}$ con il teorema dei residui.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Residui: integrali trigonometrici](/analisi-2/basi-teoria.md#_29-residui-e-calcolo-di-integrali-reali).

**Passo 1 – Sostituzione.** $z = e^{it}$, $\cos t = \frac{z + z^{-1}}{2}$, $\dd t = \frac{\dd z}{iz}$:
$$
\begin{aligned}
\frac{1}{2 + \frac{z + z^{-1}}{2}}\cdot\frac{1}{iz}
&= \frac{2z}{z^2 + 4z + 1}\cdot\frac{1}{iz} \\
&= \frac{2}{i(z^2 + 4z + 1)}.
\end{aligned}
$$

**Passo 2 – Poli.** $z^2 + 4z + 1 = 0$ per $z_\pm = -2 \pm \sqrt3$. Siccome $\abs{-2 + \sqrt3} \approx 0{,}27 < 1$ e $\abs{-2 - \sqrt3} > 1$, dentro il disco unitario c'è solo $z_+$.

**Passo 3 – Residuo** (polo semplice, regola $g/h'$):
$$\operatorname{Res}\Big[\frac{2}{i(z^2 + 4z + 1)}, z_+\Big] = \frac{2}{i(2z_+ + 4)} = \frac{2}{2\sqrt3\,i} = \frac{1}{\sqrt3\,i}.$$

**Passo 4 – Risultato.**
$$\int_0^{2\pi}\frac{\dd t}{2 + \cos t} = 2\pi i\cdot\frac{1}{\sqrt3\,i} = \frac{2\pi}{\sqrt3}.$$

**Verifica.** È il caso $\lambda = \frac12$ della formula $\int_0^{2\pi}\frac{\dd t}{1 + \lambda\cos t} = \frac{2\pi}{\sqrt{1 - \lambda^2}}$ della teoria, dopo aver raccolto un $2$: $\frac12\cdot\frac{2\pi}{\sqrt{3/4}} = \frac{2\pi}{\sqrt3}$. ✓ Inoltre l'integranda sta tra $\frac13$ e $1$, quindi il risultato deve stare tra $\frac{2\pi}{3} \approx 2{,}09$ e $2\pi$: $\frac{2\pi}{\sqrt3} \approx 3{,}63$. ✓

</details>

### Esercizio 17 ⭐⭐⭐ Integrali impropri con i residui

Calcolare
$$\text{(a)}\ \int_{-\infty}^{+\infty}\frac{\dd x}{(x^2 + 1)^2}, \qquad \text{(b)}\ \int_{-\infty}^{+\infty}\frac{\cos x}{x^2 + 4}\dd x .$$

<details>
<summary>💡 Suggerimento</summary>

In (a) $i$ è un polo doppio. In (b) integra $\frac{e^{iz}}{z^2 + 4}$, non $\frac{\cos z}{z^2 + 4}$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Residui: integrali impropri](/analisi-2/basi-teoria.md#_29-residui-e-calcolo-di-integrali-reali).

**Contorno.** Per $R > 2$ sia $\gamma_R$ il segmento $[-R, R]$ seguito dalla semicirconferenza superiore $\Gamma_R$, in verso antiorario.

**(a) Passo 1 – Residuo.** $\frac{1}{(z^2+1)^2} = \frac{1}{(z - i)^2(z + i)^2}$ ha in $i$ un polo doppio. Con $m = 2$:
$$
\begin{aligned}
\operatorname{Res}[f, i] &= \lim_{z\to i}\frac{\dd}{\dd z}(z + i)^{-2} \\
&= \lim_{z\to i}\frac{-2}{(z + i)^3} = \frac{-2}{(2i)^3} = \frac{-2}{-8i} = \frac{1}{4i}.
\end{aligned}
$$

**(a) Passo 2 – Semicirconferenza.** Su $\Gamma_R$, $\abs{z^2 + 1} \ge R^2 - 1$, quindi
$$\Big|\int_{\Gamma_R}f\Big| \le \frac{\pi R}{(R^2 - 1)^2} \to 0 .$$

**(a) Risultato.** $\int_{-\infty}^{+\infty}\frac{\dd x}{(x^2+1)^2} = 2\pi i\cdot\frac{1}{4i} = \frac\pi2$.

**Verifica di (a).** Con $x = \tan\theta$: $\int_{-\pi/2}^{\pi/2}\cos^2\theta\dd\theta = \frac\pi2$. ✓

**(b) Passo 1 – Residuo.** $g(z) = \frac{e^{iz}}{z^2 + 4}$ ha nel semipiano superiore solo il polo semplice $2i$:
$$\operatorname{Res}[g, 2i] = \frac{e^{i\cdot 2i}}{2\cdot 2i} = \frac{e^{-2}}{4i}.$$

**(b) Passo 2 – Semicirconferenza.** Per $z = x + iy$ con $y \ge 0$: $\abs{e^{iz}} = e^{-y} \le 1$. Quindi
$$\Big|\int_{\Gamma_R}g\Big| \le \frac{\pi R}{R^2 - 4} \to 0 .$$

**(b) Risultato.** $\int_{-\infty}^{+\infty}\frac{e^{ix}}{x^2 + 4}\dd x = 2\pi i\cdot\frac{e^{-2}}{4i} = \frac{\pi}{2e^2}$. Prendendo la parte reale:
$$\int_{-\infty}^{+\infty}\frac{\cos x}{x^2 + 4}\dd x = \frac{\pi}{2e^2}.$$
La parte immaginaria, $\int\frac{\sin x}{x^2 + 4}\dd x = 0$, è coerente con il fatto che l'integranda è dispari. ✓

**Verifica di (b).** $\abs{\cos x} \le 1$, quindi il risultato deve essere minore di $\int\frac{\dd x}{x^2+4} = \frac\pi2$: infatti $\frac{\pi}{2e^2} \approx 0{,}21 < 1{,}57$. ✓

</details>

---

## Capitolo 9 · Superfici, integrali tripli, Stokes e divergenza

### Esercizio 18 ⭐ Integrale triplo su un paraboloide

Calcolare
$$\iiint_E z \dd x\dd y\dd z,$$
dove
$$E = \{(x,y,z) \in \R^3 : x^2 + y^2 \le z \le 1\}.$$

<details>
<summary>💡 Suggerimento</summary>

$E$ è la regione tra il paraboloide $z = x^2+y^2$ e il piano $z = 1$. A quota $z$ la sezione è un disco: di che raggio?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!TIP]
> **Strategia di attacco:** la funzione dipende solo da $z$ e le sezioni orizzontali sono dischi, quindi conviene integrare **per strati** ([teoria](/analisi-2/basi-teoria.md#_32-integrali-tripli-e-coordinate-cilindriche-e-sferiche)).

**Passo 1 – Descrivere le sezioni.** Si ha $E \ne \emptyset$ solo per $0 \le z \le 1$. Fissato $z$:
$$E_z = \{(x,y) : x^2 + y^2 \le z\},$$
cioè il disco di raggio $\sqrt{z}$, con area $\pi z$.

**Passo 2 – Applicare la formula per strati.** Dato che $f = z$ è costante su ogni sezione:
$$
\begin{aligned}
&\iiint_E z \dd x\dd y\dd z \\
&= \int_0^1 \left( \iint_{E_z} z \dd x\dd y \right) \dd z \\
&= \int_0^1 z \cdot \operatorname{Area}(E_z) \dd z \\
&= \int_0^1 z \cdot \pi z \dd z \\
&= \pi \left[ \frac{z^3}{3} \right]_0^1 = \frac{\pi}{3}.
\end{aligned}
$$

**Verifica in coordinate cilindriche** ($\abs{\det J} = \rho$): il vincolo $x^2+y^2 \le z \le 1$ diventa $\rho^2 \le z \le 1$, con $0 \le \rho \le 1$.
$$
\begin{aligned}
&\int_0^{2\pi}\!\!\int_0^1 \rho \int_{\rho^2}^1 z \dd z\dd\rho\dd\theta \\
&= 2\pi \int_0^1 \rho \cdot \frac{1 - \rho^4}{2} \dd\rho \\
&= \pi \left( \frac12 - \frac16 \right) = \frac{\pi}{3}. \ \checkmark
\end{aligned}
$$

> [!WARNING]
> **Attenzione:** per fili, l'estremo inferiore in $z$ è $\rho^2$ e non $0$. La regione sta *sopra* il paraboloide.

**Risultato:** $\dfrac{\pi}{3}$.

</details>

### Esercizio 19 ⭐⭐ Volume del cono gelato

Calcolare il volume del "cono gelato"
$$E = \left\{(x,y,z) : x^2+y^2+z^2 \le 4,\ \ z \ge \sqrt{x^2+y^2}\right\}.$$

<details>
<summary>💡 Suggerimento</summary>

Sfera centrata nell'origine e cono con vertice nell'origine: quali coordinate rendono entrambi i vincoli "costanti"?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!TIP]
> **Strategia di attacco:** in [coordinate sferiche](/analisi-2/basi-teoria.md#_32-integrali-tripli-e-coordinate-cilindriche-e-sferiche) la sfera diventa $r \le 2$ e il cono diventa $\varphi \le \pi/4$, quindi il dominio è un parallelepipedo.

**Passo 1 – Tradurre il cono.** Con $z = r\cos\varphi$ e $\sqrt{x^2+y^2} = r\sin\varphi$ (perché $\sin\varphi \ge 0$ per $\varphi\in[0,\pi]$):
$$z \ge \sqrt{x^2+y^2} \iff \cos\varphi \ge \sin\varphi \iff 0 \le \varphi \le \frac{\pi}{4}.$$

**Passo 2 – Impostare l'integrale** (Jacobiano $r^2\sin\varphi$):
$$
\begin{aligned}
\operatorname{Vol}(E)
&= \int_0^{2\pi}\!\! \int_0^{\pi/4}\!\! \int_0^2 r^2 \sin\varphi \dd r\dd\varphi\dd\theta \\
&= 2\pi \cdot \left[ -\cos\varphi \right]_0^{\pi/4} \cdot \left[ \frac{r^3}{3} \right]_0^2 \\
&= 2\pi \left( 1 - \frac{\sqrt2}{2} \right) \frac{8}{3}.
\end{aligned}
$$

L'integrale si spezza in un prodotto perché gli estremi sono costanti e la funzione integranda è un prodotto di funzioni delle singole variabili.

**Risultato:** $\operatorname{Vol}(E) = \dfrac{8\pi}{3}\left(2 - \sqrt2\right)$.

</details>

### Esercizio 20 ⭐⭐⭐ Lavoro con il teorema di Stokes

Sia $F(x,y,z) = (y, z, x)$ e sia $\gamma$ la circonferenza intersezione della sfera $x^2 + y^2 + z^2 = 1$ con il piano $x + y + z = 0$, percorsa in senso antiorario se vista dal punto $(1,1,1)$. Calcolare il lavoro $\int_\gamma\langle F, T\rangle\dd s$.

<details>
<summary>💡 Suggerimento</summary>

Parametrizzare $\gamma$ è scomodo. Scegli una superficie con bordo $\gamma$ su cui il flusso del rotore è immediato.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema di Stokes](/analisi-2/basi-teoria.md#_31-teorema-di-stokes), [rotore](/analisi-2/basi-teoria.md#_21-forme-chiuse-rotore-e-omotopia).

**Passo 1 – Rotore.**
$$\operatorname{curl}F = \big(\partial_y x - \partial_z z,\ \partial_z y - \partial_x x,\ \partial_x z - \partial_y y\big) = (-1, -1, -1).$$

**Passo 2 – Superficie.** Il piano passa per il centro della sfera, quindi $\gamma$ è una circonferenza di raggio $1$. Prendo come $\Sigma$ il disco piatto di raggio $1$ che essa delimita nel piano $x + y + z = 0$.

**Passo 3 – Orientazione.** Il verso antiorario visto da $(1,1,1)$ corrisponde, con la regola della mano destra, alla normale $\nu = \frac{1}{\sqrt3}(1,1,1)$.

**Passo 4 – Flusso del rotore.** $\langle\operatorname{curl}F, \nu\rangle = -\frac{3}{\sqrt3} = -\sqrt3$ è costante, quindi
$$
\begin{aligned}
\int_\gamma\langle F, T\rangle\dd s &= \iint_\Sigma\langle\operatorname{curl}F, \nu\rangle\dd\sigma \\
&= -\sqrt3\cdot\operatorname{Area}(\Sigma) = -\sqrt3\,\pi .
\end{aligned}
$$

**Verifica (parametrizzazione esplicita).** Con la base ortonormale del piano $e_1 = \frac{1}{\sqrt2}(1, -1, 0)$, $e_2 = \nu \times e_1 = \frac{1}{\sqrt6}(1, 1, -2)$, la curva $\varphi(t) = \cos t\,e_1 + \sin t\,e_2$ gira in verso antiorario attorno a $\nu$ (perché $e_1 \times e_2 = \nu$). Il calcolo di $\int_0^{2\pi}\langle F(\varphi), \varphi'\rangle\dd t$ dà $-\sqrt3\,\pi \approx -5{,}44$ (controllato anche numericamente). ✓

> [!WARNING]
> **Attenzione:** se scegli la normale opposta il segno si inverte. L'orientazione della normale e quella del bordo vanno sempre accoppiate con la regola della mano destra.

</details>

### Esercizio 21 ⭐⭐⭐ Flusso con il teorema della divergenza

Calcolare il flusso uscente del campo $F = (x^3, y^3, z^3)$ attraverso la sfera $x^2 + y^2 + z^2 = R^2$.

<details>
<summary>💡 Suggerimento</summary>

La superficie è chiusa: teorema della divergenza, poi coordinate sferiche.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema della divergenza](/analisi-2/basi-teoria.md#_33-teorema-della-divergenza), [coordinate sferiche](/analisi-2/basi-teoria.md#_32-integrali-tripli-e-coordinate-cilindriche-e-sferiche).

**Passo 1 – Divergenza.** $\operatorname{div}F = 3x^2 + 3y^2 + 3z^2 = 3r^2$.

**Passo 2 – Integrale triplo in sferiche.**
$$
\begin{aligned}
\Phi &= \iiint_{r\le R}3r^2\dd V \\
&= \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^R 3r^2\cdot r^2\sin\varphi\dd r\dd\varphi\dd\theta \\
&= 2\pi\cdot 2\cdot\frac{3R^5}{5} = \frac{12\pi R^5}{5}.
\end{aligned}
$$

**Verifica con il calcolo diretto.** Sulla sfera $\nu = (x,y,z)/R$, quindi $\langle F, \nu\rangle = (x^4 + y^4 + z^4)/R$. Per simmetria i tre termini danno lo stesso contributo, e in sferiche
$$
\begin{aligned}
\iint_{S} z^4\dd\sigma &= \int_0^{2\pi}\!\!\int_0^\pi R^4\cos^4\varphi\cdot R^2\sin\varphi\dd\varphi\dd\theta \\
&= 2\pi R^6\cdot\frac25 = \frac{4\pi R^6}{5}.
\end{aligned}
$$
Quindi $\Phi = \dfrac{3}{R}\cdot\dfrac{4\pi R^6}{5} = \dfrac{12\pi R^5}{5}$. ✓

</details>

---

## 🎯 Simulazione della prima prova in itinere

Quattro esercizi con la **stessa struttura** della [prova del 26/11/2026](/analisi-2/esami-svolti.md), ma con numeri nuovi. Tempo consigliato: 2 ore, senza aprire gli svolgimenti. Poi correggi con le soluzioni e segna gli errori nel [registro errori](/registro-errori.md).

### Esercizio 22 ⭐ Simulazione: lunghezza e retta tangente

Si consideri la curva $\varphi(t) = \big(t^2,\ \tfrac23 t^3\big)$, $t \in [0, \sqrt3]$.
1. Calcolare la lunghezza della curva.
2. Scrivere l'equazione cartesiana della retta tangente al sostegno in $\varphi(\sqrt3)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Lunghezza](/analisi-2/basi-teoria.md#_3-lunghezza-di-una-curva-e-ascissa-curvilinea), [curve regolari](/analisi-2/basi-teoria.md#_2-curve-regolari-e-versore-tangente).

**Passo 1 – Velocità.** $\varphi'(t) = (2t,\ 2t^2)$ e $\norm{\varphi'(t)} = \sqrt{4t^2 + 4t^4} = 2t\sqrt{1 + t^2}$ per $t \ge 0$.

**Passo 2 – Lunghezza.**
$$
\begin{aligned}
L &= \int_0^{\sqrt3}2t\,(1 + t^2)^{1/2}\dd t \\
&= \Big[\tfrac23(1 + t^2)^{3/2}\Big]_0^{\sqrt3} \\
&= \tfrac23(8 - 1) = \tfrac{14}{3}.
\end{aligned}
$$

**Passo 3 – Tangente.** $\varphi(\sqrt3) = (3,\ 2\sqrt3)$ e $\varphi'(\sqrt3) = (2\sqrt3,\ 6) = 2\sqrt3\,(1, \sqrt3) \ne 0$. La retta per $(3, 2\sqrt3)$ con direzione $(1,\sqrt3)$ ha pendenza $\sqrt3$:
$$y - 2\sqrt3 = \sqrt3(x - 3) \iff y = \sqrt3\,x - \sqrt3 .$$

**Controllo.** La corda da $(0,0)$ a $(3, 2\sqrt3)$ è lunga $\sqrt{9 + 12} = \sqrt{21} \approx 4{,}58 < \tfrac{14}{3} \approx 4{,}67$. ✓

</details>

### Esercizio 23 ⭐⭐ Simulazione: derivata direzionale e differenziabilità

Sia
$$
f(x,y) = \begin{cases} \dfrac{3x^2y}{2x^2 + y^2} + \sin(xy) & (x,y) \ne (0,0), \\ 0 & (x,y) = (0,0). \end{cases}
$$
1. Calcolare la derivata direzionale di $f$ in $(0,1)$ lungo $v = \big(\tfrac{1}{\sqrt2}, \tfrac{1}{\sqrt2}\big)$.
2. Stabilire se $f$ è differenziabile in $(0,0)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Differenziabilità](/analisi-2/basi-teoria.md#_7-derivate-parziali-direzionali-e-differenziabilità), [formula del gradiente](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale).

**Passo 1 – Vicino a (0,1)** il denominatore $2x^2 + y^2$ è positivo: $f$ è $C^\infty$ e differenziabile, e $f_v = \langle Df, v\rangle$.

**Passo 2 – Gradiente in (0,1).** Il primo addendo ha derivata in $x$ pari a $\frac{6xy(2x^2 + y^2) - 3x^2y\cdot4x}{(2x^2+y^2)^2}$, nulla per $x = 0$; in $y$, per $x = 0$, il primo addendo è identicamente $0$. Per $\sin(xy)$: derivate $y\cos(xy)$ e $x\cos(xy)$. In $(0,1)$:
$$Df(0,1) = (0 + 1,\ 0 + 0) = (1, 0), \qquad f_v(0,1) = \frac{1}{\sqrt2}.$$

**Passo 3 – Nell'origine.** $f(h,0) = 0$ e $f(0,k) = 0$, quindi $Df(0,0) = (0,0)$. Lungo $y = x$, $x > 0$:
$$
\begin{aligned}
\frac{f(x,x)}{\sqrt2\,x}
&= \frac{1}{\sqrt2\,x}\Big(\frac{3x^3}{3x^2} + \sin(x^2)\Big) \\
&= \frac{1}{\sqrt2} + \frac{1}{\sqrt2}\cdot\frac{\sin(x^2)}{x} \to \frac{1}{\sqrt2} \ne 0 .
\end{aligned}
$$
$f$ non è differenziabile in $(0,0)$.

**Controllo.** La derivata direzionale nell'origine lungo $\tfrac{1}{\sqrt2}(1,1)$ vale $\tfrac{1}{\sqrt2} \ne \langle Df(0,0), v\rangle = 0$: la formula del gradiente fallisce, quindi non può essere differenziabile. ✓

</details>

### Esercizio 24 ⭐⭐ Simulazione: estremi di un'esponenziale su un semidisco

Sia $f(x,y) = \dfrac{e^{x^2 - xy + y^2}}{e^{2(x + y)}}$.
1. Determinare e classificare i punti stazionari liberi di $f$.
2. Determinare massimo e minimo assoluti di $f$ su $D = \{x^2 + y^2 \le 1,\ y \ge 0\}$.

<details>
<summary>💡 Suggerimento</summary>

Scrivi $f = e^g$. Sull'arco usa $s = x + y$ e $2xy = s^2 - 1$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Massimi e minimi liberi](/analisi-2/basi-teoria.md#_10-massimi-e-minimi-liberi), Weierstrass ([§5](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili)).

**Passo 1 – Riduzione.** $f = e^g$, $g = x^2 - xy + y^2 - 2x - 2y$. Stessi punti stazionari, stessa natura, stessi punti di estremo.

**Passo 2 – Stazionari.** $g_x = 2x - y - 2 = 0$, $g_y = 2y - x - 2 = 0$. Sottraendo: $3x - 3y = 0$, quindi $y = x$ e $x - 2 = 0$. Unico punto $P_0 = (2,2)$.
$$D^2 g = \begin{pmatrix} 2 & -1 \\ -1 & 2\end{pmatrix}, \qquad \det = 3 > 0,\quad g_{xx} = 2 > 0 :$$
**minimo** (assoluto su $\R^2$), $f(2,2) = e^{4 - 4 + 4 - 8} = e^{-4}$.

**Passo 3 – Su D.** Compatto, $f$ continua: max e min esistono. $P_0 \notin D$: si cercano sul bordo.

**Passo 4 – Segmento.** $g(x,0) = x^2 - 2x$, con $h'(x) = 2x - 2 < 0$ su $(-1,1)$: decrescente. $g(-1,0) = 3$, $g(1,0) = -1$.

**Passo 5 – Arco.** $x^2 + y^2 = 1$ dà $g = 1 - xy - 2s$ con $s = x + y \in [-1, \sqrt2]$ e $xy = \tfrac{s^2 - 1}{2}$:
$$\psi(s) = 1 - \frac{s^2 - 1}{2} - 2s = -\frac{s^2}{2} - 2s + \frac32 .$$
$\psi'(s) = -s - 2 < 0$ su $[-1,\sqrt2]$: decrescente. $\psi(-1) = 3$ (in $(-1,0)$) e $\psi(\sqrt2) = \tfrac12 - 2\sqrt2$ (in $(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2})$).

**Passo 6 – Confronto.** Candidati: $3$, $-1$, $\tfrac12 - 2\sqrt2 \approx -2{,}33$.

**Risultato:** massimo $e^3$ in $(-1,0)$; minimo $e^{1/2 - 2\sqrt2}$ in $\big(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\big)$.

**Controllo.** Campionando $g$ sul bordo di $D$ si ottengono minimo $-2{,}3284$ e massimo $3$. ✓

</details>

### Esercizio 25 ⭐⭐ Simulazione: Dini in due punti e un limite

Si consideri l'equazione $f(x,y) = y^2 - ye^x + 2x = 0$.
1. Mostrare che esistono esattamente due punti con ascissa $0$ intorno ai quali l'equazione definisce una funzione implicita $y = \varphi(x)$, e calcolare $\varphi'(0)$ in ciascuno.
2. Detto $y = g(x)$ il ramo per $(0,0)$, calcolare $\displaystyle\lim_{x\to0}\frac{g(x) - 2x}{x^2}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Dini](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini), [Taylor](/analisi-2/basi-teoria.md#_9-derivate-seconde-schwarz-e-taylor).

**Passo 1 – Punti.** $f(0,y) = y^2 - y = y(y - 1)$: $P_1 = (0,0)$, $P_2 = (0,1)$.

**Passo 2 – Dini.** $f_y = 2y - e^x$: $f_y(0,0) = -1$, $f_y(0,1) = 1$, entrambi non nulli.

**Passo 3 – Derivate.** $f_x = -ye^x + 2$: $f_x(0,0) = 2$, $f_x(0,1) = 1$. Quindi $\varphi_1'(0) = -\tfrac{2}{-1} = 2$ e $\varphi_2'(0) = -\tfrac{1}{1} = -1$.

**Passo 4 – Derivata seconda.** Da $g^2 - ge^x + 2x = 0$:
$$
\begin{aligned}
&\text{(I)}\quad 2gg' - g'e^x - ge^x + 2 = 0, \\
&\text{(II)}\quad 2(g')^2 + 2gg'' - g''e^x - 2g'e^x - ge^x = 0 .
\end{aligned}
$$
In $0$, con $g = 0$ e $g' = 2$: $8 - g''(0) - 4 = 0$, quindi $g''(0) = 4$.

**Passo 5 – Limite.** $\dfrac{g(x) - 2x}{x^2} \to \dfrac{g''(0)}{2} = 2$.

**Controllo.** Con $g = 2x + cx^2$: $g^2 = 4x^2 + \dots$, $-ge^x = -2x - (2 + c)x^2 + \dots$, $+2x$. Coefficiente di $x^2$: $4 - 2 - c = 0$, cioè $c = 2$. ✓

</details>

---

## 📝 Dai fogli di esercizi del corso

Una selezione degli esercizi più istruttivi dei fogli 1–8 del corso, risolti per esteso. Accanto al numero trovi il foglio e l'esercizio originale, così puoi riprendere gli altri esercizi dello stesso foglio con lo stesso metodo.

### Esercizio 26 ⭐⭐ (Foglio 1, Es. 7)

Verificare che l'**astroide** $\varphi(t) = (\cos^3 t, \sin^3 t)$, $t \in [0, 2\pi]$, è regolare a tratti e calcolarne la lunghezza. Trovare poi i punti a distanza minima dall'origine.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Curve regolari a tratti](/analisi-2/basi-teoria.md#_2-curve-regolari-e-versore-tangente), [lunghezza](/analisi-2/basi-teoria.md#_3-lunghezza-di-una-curva-e-ascissa-curvilinea).

**Passo 1 – Velocità.** $\varphi'(t) = (-3\cos^2 t\sin t,\ 3\sin^2 t\cos t) = 3\sin t\cos t\,(-\cos t, \sin t)$, quindi
$$\norm{\varphi'(t)} = 3\abs{\sin t\cos t}.$$

**Passo 2 – Regolarità a tratti.** $\varphi'(t) = 0$ se e solo se $\sin t\cos t = 0$, cioè $t = 0, \tfrac\pi2, \pi, \tfrac{3\pi}{2}, 2\pi$. Sui quattro intervalli aperti tra questi valori la curva è regolare: è il concatenamento di quattro archi regolari. Nei quattro punti $(\pm1, 0)$, $(0, \pm1)$ ci sono **cuspidi**.

**Passo 3 – Lunghezza.** Per simmetria (i quattro archi sono uguali):
$$
\begin{aligned}
L &= 4\int_0^{\pi/2}3\sin t\cos t\dd t \\
&= 12\Big[\tfrac12\sin^2 t\Big]_0^{\pi/2} = 6 .
\end{aligned}
$$

**Passo 4 – Distanza minima.** $\norm{\varphi(t)}^2 = \cos^6 t + \sin^6 t$. Con $\cos^6 + \sin^6 = (\cos^2 + \sin^2)^3 - 3\cos^2\sin^2(\cos^2 + \sin^2) = 1 - \tfrac34\sin^2(2t)$, il minimo è $\tfrac14$ per $\sin^2(2t) = 1$, cioè $t = \tfrac\pi4 + k\tfrac\pi2$. I punti più vicini sono $\big(\pm\tfrac{1}{2\sqrt2}, \pm\tfrac{1}{2\sqrt2}\big)$, a distanza $\tfrac12$.

**Controllo.** L'astroide sta dentro il quadrato $\abs{x} + \abs{y} \le 1$, il cui bordo è lungo $4\sqrt2 \approx 5{,}66$, e fuori dal disco di raggio $\tfrac12$. Una lunghezza di $6$ è plausibile: la curva si "incurva verso l'interno". ✓

</details>

### Esercizio 27 ⭐⭐ (Foglio 3, Es. 3)

Per quali $\alpha > 0$ la funzione $f(x,y) = \abs{xy}^\alpha$ è differenziabile in $(0,0)$?

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Differenziabilità](/analisi-2/basi-teoria.md#_7-derivate-parziali-direzionali-e-differenziabilità).

**Passo 1 – Derivate parziali.** $f$ è nulla sugli assi: $f_x(0,0) = f_y(0,0) = 0$.

**Passo 2 – Il rapporto.** $f$ è differenziabile se e solo se $\dfrac{\abs{xy}^\alpha}{\sqrt{x^2 + y^2}} \to 0$. In polari:
$$\frac{\abs{xy}^\alpha}{\rho} = \rho^{2\alpha - 1}\abs{\cos\theta\sin\theta}^\alpha \le \rho^{2\alpha - 1}.$$

**Passo 3 – Caso α > 1/2.** $\rho^{2\alpha - 1} \to 0$ uniformemente in $\theta$: differenziabile.

**Passo 4 – Caso α ≤ 1/2.** Lungo $\theta = \tfrac\pi4$ il rapporto vale $\rho^{2\alpha - 1}2^{-\alpha}$, che tende a $2^{-1/2}$ (se $\alpha = \tfrac12$) o a $+\infty$ (se $\alpha < \tfrac12$): non tende a $0$. Non differenziabile.

**Risultato:** differenziabile in $(0,0)$ se e solo se $\alpha > \tfrac12$.

> [!TIP]
> **Intuizione:** $\abs{xy}^\alpha$ è "omogenea di grado $2\alpha$". Per essere differenziabile con differenziale nullo deve andare a zero più in fretta di $\rho$, cioè grado $> 1$.

</details>

### Esercizio 28 ⭐⭐ (Foglio 3, Es. 11 – Teorema di Eulero)

Sia $\Omega \subseteq \R^n$ un cono aperto ($x \in \Omega \Rightarrow tx \in \Omega$ per $t > 0$) e $f$ differenziabile in $\Omega$. Dimostrare che $f$ è positivamente omogenea di grado $\alpha$ ($f(tx) = t^\alpha f(x)$ per $t > 0$) se e solo se
$$\langle Df(x), x\rangle = \alpha f(x) \quad \text{per ogni } x \in \Omega .$$

<details>
<summary>💡 Suggerimento</summary>

Fissato $x$, studia $F(t) = t^{-\alpha}f(tx)$ per $t > 0$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Derivata delle restrizioni](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale).

**Passo 1 – La funzione ausiliaria.** Fissato $x \in \Omega$, $F(t) = t^{-\alpha}f(tx)$ è definita per $t > 0$ (perché $\Omega$ è un cono) e, per la derivata delle restrizioni lungo $t \mapsto tx$,
$$
\begin{aligned}
F'(t) &= -\alpha t^{-\alpha - 1}f(tx) + t^{-\alpha}\langle Df(tx), x\rangle \\
&= t^{-\alpha - 1}\big(\langle Df(tx), tx\rangle - \alpha f(tx)\big).
\end{aligned}
$$

**Passo 2 – (⇒).** Se $f$ è omogenea, $F(t) = f(x)$ è costante, quindi $F'(1) = 0$: $\langle Df(x), x\rangle = \alpha f(x)$.

**Passo 3 – (⇐).** Se vale l'identità in ogni punto, applicandola nel punto $tx$ la parentesi in $F'(t)$ è nulla: $F' = 0$ su $(0, +\infty)$, quindi $F(t) = F(1) = f(x)$, cioè $f(tx) = t^\alpha f(x)$. $\square$

**Esempio.** $f(x,y) = \dfrac{x^3}{x^2 + y^2}$ è omogenea di grado $1$ e infatti $xf_x + yf_y = f$ (verificalo).

</details>

### Esercizio 29 ⭐⭐ (Foglio 4, Es. 3)

Sia $\varphi \in C^2(\R)$ e $f(x) = \varphi(\norm{x})$ su $\R^n \setminus \{0\}$, $n \ge 2$. Calcolare $\Delta f$ e trovare tutte le $\varphi$ per cui $f$ è armonica.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Laplaciano](/analisi-2/basi-teoria.md#_9-derivate-seconde-schwarz-e-taylor), [regola della catena](/analisi-2/basi-teoria.md#_12-matrice-jacobiana-e-funzioni-composte).

**Passo 1 – Derivate prime.** Con $r = \norm{x}$ si ha $\partial_{x_i}r = \dfrac{x_i}{r}$, quindi $f_{x_i} = \varphi'(r)\dfrac{x_i}{r}$.

**Passo 2 – Derivate seconde.**
$$
\begin{aligned}
f_{x_ix_i} &= \varphi''(r)\frac{x_i^2}{r^2} + \varphi'(r)\,\partial_{x_i}\Big(\frac{x_i}{r}\Big) \\
&= \varphi''(r)\frac{x_i^2}{r^2} + \varphi'(r)\Big(\frac1r - \frac{x_i^2}{r^3}\Big).
\end{aligned}
$$

**Passo 3 – Somma su i.** Con $\sum_i x_i^2 = r^2$:
$$\Delta f = \varphi''(r) + \frac{n - 1}{r}\,\varphi'(r).$$

**Passo 4 – Armoniche radiali.** $\Delta f = 0$ significa $\varphi'' = -\frac{n-1}{r}\varphi'$. Posto $\psi = \varphi'$: $\frac{\psi'}{\psi} = -\frac{n-1}{r}$, quindi $\psi = c\,r^{1-n}$. Integrando:
$$
\varphi(r) = \begin{cases} a + b\ln r & n = 2, \\ a + b\,r^{2-n} & n \ge 3. \end{cases}
$$

**Controllo.** Per $n = 3$, $\varphi = \frac1r$: $\varphi'' + \frac2r\varphi' = \frac{2}{r^3} - \frac{2}{r^3} = 0$. ✓ È il potenziale newtoniano (o coulombiano).

</details>

### Esercizio 30 ⭐⭐⭐ (Foglio 4, Es. 10)

Determinare gli estremi relativi di $f(x,y) = y^2 - 3x^2y + 2x^4$.

<details>
<summary>💡 Suggerimento</summary>

Fattorizza $f$ come prodotto di due fattori e studiane il segno.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Massimi e minimi liberi](/analisi-2/basi-teoria.md#_10-massimi-e-minimi-liberi).

**Passo 1 – Punti critici.** $f_x = -6xy + 8x^3 = 2x(4x^2 - 3y)$, $f_y = 2y - 3x^2$. Da $f_y = 0$: $y = \tfrac32x^2$; sostituendo, $2x(4x^2 - \tfrac92x^2) = -x^3 = 0$. Unico punto critico: $(0,0)$.

**Passo 2 – La Hessiana non decide.** $D^2 f(0,0) = \begin{pmatrix} 0 & 0 \\ 0 & 2\end{pmatrix}$, con $\det = 0$.

**Passo 3 – Le restrizioni alle rette ingannano.** Lungo $y = mx$: $f = m^2x^2 - 3mx^3 + 2x^4$, con minimo in $0$ per ogni $m \ne 0$; lungo $x = 0$: $f = y^2$; lungo $y = 0$: $f = 2x^4$. **Su ogni retta** l'origine è un minimo!

**Passo 4 – Il segno.** $f = (y - x^2)(y - 2x^2)$. Tra le due parabole, cioè per $x^2 < y < 2x^2$, i fattori hanno segni opposti e $f < 0$; fuori $f \ge 0$. In ogni intorno di $(0,0)$ ci sono punti con $f < 0 = f(0,0)$ (per esempio $(x, \tfrac32x^2)$, dove $f = -\tfrac14x^4$) e punti con $f > 0$.

**Risultato:** $(0,0)$ **non** è un punto di estremo (è un punto di sella), e $f$ non ha estremi relativi.

> [!WARNING]
> **Attenzione:** è l'esempio classico (di Peano) che mostra che "minimo lungo tutte le rette" **non** implica "minimo". Le rette per l'origine entrano nella regione negativa solo dopo esserne uscite: la regione $x^2 < y < 2x^2$ è troppo sottile per contenere un segmento di retta per $0$.

</details>

### Esercizio 31 ⭐⭐ (Foglio 5, Es. 4)

Data $f(x,y) = xy^2 + y + \sin(xy) + 3e^x - 3$, verificare che vicino a $(0,0)$ l'insieme $\{f = 0\}$ è il grafico di una funzione $y = g(x)$ e calcolare
$$\lim_{x\to0}\frac{g(x) + 3x}{x}, \qquad \lim_{x\to0}\frac{g(x) + 3x}{x^2}.$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Dini](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini).

**Passo 1 – Dini.** $f(0,0) = 0 + 0 + 0 + 3 - 3 = 0$, e $f_y = 2xy + 1 + x\cos(xy)$ vale $1$ in $(0,0)$. Esiste $g \in C^\infty$ con $g(0) = 0$.

**Passo 2 – Derivata prima.** $f_x = y^2 + y\cos(xy) + 3e^x$ vale $3$ in $(0,0)$: $g'(0) = -3$. Quindi $g(x) + 3x = o(x)$ e il **primo limite è 0**.

**Passo 3 – Derivata seconda.** Sostituiamo $g = -3x + cx^2 + o(x^2)$:
- $xg^2 = 9x^3 + \dots = o(x^2)$;
- $\sin(xg) = xg + o(x^2) = -3x^2 + o(x^2)$;
- $3e^x - 3 = 3x + \tfrac32x^2 + o(x^2)$.

La somma $f(x, g(x)) = (-3x + cx^2) - 3x^2 + 3x + \tfrac32x^2 + o(x^2) = \big(c - \tfrac32\big)x^2 + o(x^2)$ deve essere nulla: $c = \tfrac32$.

**Risultato:** i limiti valgono $0$ e $\tfrac32$.

**Controllo.** Lo sviluppo in serie calcolato con SymPy dà $g(x) = -3x + \tfrac32x^2 - 11x^3 + \dots$ ✓

</details>

### Esercizio 32 ⭐ (Foglio 6, Es. 3)

Determinare tutte le funzioni intere $f$ tali che (1) $\operatorname{Re} f(z) = \operatorname{Re} z$; (2) $\operatorname{Re} f(z) = \operatorname{Im} z$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Cauchy–Riemann](/analisi-2/basi-teoria.md#_17-derivata-complessa-e-cauchyriemann).

**(1)** $u = x$. Cauchy–Riemann: $v_y = u_x = 1$ e $v_x = -u_y = 0$, quindi $v = y + c$. Allora $f = x + i(y + c) = z + ic$, $c \in \R$.

**(2)** $u = y$. $v_y = u_x = 0$ e $v_x = -u_y = -1$, quindi $v = -x + c$. Allora $f = y - ix + ic = -i(x + iy) + ic = -iz + ic$.

**Controllo.** $\operatorname{Re}(-iz) = \operatorname{Re}(-ix + y) = y$. ✓ In entrambi i casi la soluzione è unica a meno di una costante immaginaria pura, come previsto dalla caratterizzazione delle olomorfe costanti (📖 Prop. 5.1.11): due olomorfe con la stessa parte reale differiscono per una costante immaginaria.

</details>

### Esercizio 33 ⭐⭐ (Foglio 7, Es. 10 – fattore integrante)

Sia $\omega = \Big(6y - \dfrac{2}{1 + x^4}\Big)\dd x + 3x\dd y$.
1. Mostrare che $\omega$ non è esatta.
2. Trovare le $\varphi \in C^1(\R)$ per cui $\varphi(x)\,\omega$ è chiusa, e una primitiva della forma ottenuta.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Forme chiuse ed esatte](/analisi-2/basi-teoria.md#_21-forme-chiuse-rotore-e-omotopia).

**Passo 1 – Non esatta.** $A_y = 6 \ne 3 = B_x$: non è chiusa, quindi non è esatta.

**Passo 2 – Condizione su φ.** Per $\varphi\omega = \varphi A\dd x + \varphi B\dd y$ la chiusura è $(\varphi A)_y = (\varphi B)_x$:
$$6\varphi(x) = 3\varphi(x) + 3x\varphi'(x) \iff x\varphi'(x) = \varphi(x).$$
Le soluzioni $C^1$ su tutto $\R$ sono $\varphi(x) = cx$.

**Passo 3 – Primitiva.** Con $\varphi(x) = x$: $\varphi\omega = \Big(6xy - \dfrac{2x}{1 + x^4}\Big)\dd x + 3x^2\dd y$, chiusa su $\R^2$ (stellato), quindi esatta. Integrando in $y$: $U = 3x^2y + c(x)$; da $U_x = 6xy + c'(x) = 6xy - \frac{2x}{1 + x^4}$ segue $c(x) = -\arctan(x^2)$:
$$U(x,y) = 3x^2y - \arctan(x^2).$$

**Controllo.** $U_x = 6xy - \frac{2x}{1 + x^4}$ e $U_y = 3x^2$. ✓

</details>

### Esercizio 34 ⭐⭐ (Foglio 8, Es. 5 e 12)

1. Calcolare l'area della regione definita in coordinate polari da $\tfrac12 \le \rho \le 1 + \cos\theta$.
2. Calcolare l'area racchiusa dall'astroide $\varphi(t) = (\cos^3 t, \sin^3 t)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Coordinate polari](/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie), [calcolo delle aree con Gauss–Green](/analisi-2/basi-teoria.md#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano).

**Punto 1 – Dove la regione esiste.** Serve $\tfrac12 \le 1 + \cos\theta$, cioè $\cos\theta \ge -\tfrac12$: $\theta \in \big[-\tfrac{2\pi}{3}, \tfrac{2\pi}{3}\big]$.

**Area in polari** ($\dd x\dd y = \rho\dd\rho\dd\theta$):
$$
\begin{aligned}
A &= \int_{-2\pi/3}^{2\pi/3}\int_{1/2}^{1 + \cos\theta}\rho\dd\rho\dd\theta \\
&= \frac12\int_{-2\pi/3}^{2\pi/3}\Big((1 + \cos\theta)^2 - \frac14\Big)\dd\theta .
\end{aligned}
$$
Con $(1 + \cos\theta)^2 = \tfrac32 + 2\cos\theta + \tfrac12\cos2\theta$, la primitiva è $\tfrac54\theta + 2\sin\theta + \tfrac14\sin2\theta$:
$$
\begin{aligned}
A &= \frac12\Big[\frac54\theta + 2\sin\theta + \frac14\sin2\theta\Big]_{-2\pi/3}^{2\pi/3} \\
&= \frac54\cdot\frac{2\pi}{3} + 2\cdot\frac{\sqrt3}{2} - \frac14\cdot\frac{\sqrt3}{2} \\
&= \frac{5\pi}{6} + \frac{7\sqrt3}{8}.
\end{aligned}
$$

**Punto 2 – Astroide con Gauss–Green.** Area $= \tfrac12\int_{\partial\Omega^+}x\dd y - y\dd x$, con $\varphi$ antioraria:
$$
\begin{aligned}
x\,y' - y\,x' &= \cos^3 t\cdot3\sin^2 t\cos t + \sin^3 t\cdot3\cos^2 t\sin t \\
&= 3\sin^2 t\cos^2 t = \tfrac34\sin^2(2t).
\end{aligned}
$$
Quindi $A = \tfrac12\int_0^{2\pi}\tfrac34\sin^2(2t)\dd t = \tfrac38\cdot\pi = \tfrac{3\pi}{8}$.

**Controllo.** L'area dell'astroide ($\approx 1{,}18$) sta tra quella del disco di raggio $\tfrac12$ ($\approx 0{,}79$) e quella del quadrato $\abs{x} + \abs{y} \le 1$ ($= 2$). ✓ Entrambi i risultati sono stati verificati con SymPy.

</details>

---

## Complementi (fuori dalle dispense)

### Esercizio 35 ⭐⭐ Convergenza puntuale e uniforme

Studiare la convergenza puntuale e uniforme di $f_n(x) = nx\,e^{-nx}$ su $[0, +\infty)$ e su $[a, +\infty)$ con $a > 0$.

<details>
<summary>💡 Suggerimento</summary>

Per il sup, studia la derivata di $f_n$: dove ha il massimo?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Convergenza puntuale e uniforme](/analisi-2/basi-teoria.md#a1-convergenza-puntuale-e-uniforme).

**Passo 1 – Limite puntuale.** $f_n(0) = 0$. Per $x > 0$ l'esponenziale vince sulla potenza: $nx\,e^{-nx} \to 0$. Quindi $f = 0$.

**Passo 2 – Sup su $[0, +\infty)$.** $f_n'(x) = n e^{-nx}(1 - nx)$, nulla in $x = 1/n$, positiva prima e negativa dopo:
$$\sup_{x\ge0}\abs{f_n - 0} = f_n\Big(\frac1n\Big) = e^{-1} \not\to 0.$$
Convergenza **non uniforme**.

**Passo 3 – Sup su $[a, +\infty)$.** Per $n > 1/a$ il punto di massimo $1/n$ sta a sinistra di $a$, quindi $f_n$ è decrescente su $[a, +\infty)$:
$$\sup_{x\ge a}f_n = f_n(a) = na\,e^{-na} \to 0.$$
Convergenza **uniforme**.

> [!TIP]
> **Intuizione:** è un'"onda" di altezza fissa $e^{-1}$ che scivola verso l'origine. Su $[a, +\infty)$ l'onda prima o poi esce dall'insieme.

</details>

### Esercizio 36 ⭐⭐⭐ Serie di Fourier di x e somma di 1/n²

Calcolare la serie di Fourier di $f(x) = x$ su $(-\pi, \pi)$, prolungata per periodicità. Usarla per dimostrare che
$$\sum_{n\ge1}\frac{1}{n^2} = \frac{\pi^2}{6}.$$

<details>
<summary>💡 Suggerimento</summary>

$f$ è dispari: restano solo i seni. Poi Parseval.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Coefficienti di Fourier e Parseval](/analisi-2/basi-teoria.md#a3-serie-di-fourier).

**Passo 1 – Simmetria.** $f$ è dispari, quindi $a_n = 0$ per ogni $n$.

**Passo 2 – Coefficienti $b_n$.** L'integranda $x\sin(nx)$ è pari:
$$b_n = \frac2\pi\int_0^\pi x\sin(nx)\dd x.$$
Per parti, con $u = x$ e $\dd v = \sin(nx)\dd x$:
$$
\begin{aligned}
\int_0^\pi x\sin(nx)\dd x &= \Big[-\frac{x\cos(nx)}{n}\Big]_0^\pi + \frac1n\int_0^\pi\cos(nx)\dd x \\
&= -\frac{\pi\cos(n\pi)}{n} + 0 \\
&= \frac{\pi\,(-1)^{n+1}}{n}.
\end{aligned}
$$
Quindi $b_n = \dfrac{2\,(-1)^{n+1}}{n}$ e
$$x \sim 2\sum_{n\ge1}\frac{(-1)^{n+1}}{n}\sin(nx).$$

**Passo 3 – Parseval.**
$$
\begin{aligned}
\frac1\pi\int_{-\pi}^\pi x^2\dd x &= \sum_{n\ge1}b_n^2 \\
\frac{2\pi^2}{3} &= 4\sum_{n\ge1}\frac{1}{n^2} \\
\sum_{n\ge1}\frac1{n^2} &= \frac{\pi^2}{6}.
\end{aligned}
$$

**Verifica con Dirichlet.** In $x = \pi/2$, dove $f$ è continua, la serie deve valere $\pi/2$: $2\big(1 - \tfrac13 + \tfrac15 - \dots\big) = 2\cdot\tfrac\pi4 = \tfrac\pi2$ (serie di Leibniz). ✓ In $x = \pi$ c'è un salto da $\pi$ a $-\pi$: la serie vale $0$, la media. ✓

</details>

### Esercizio 37 ⭐⭐ Equazione lineare con risonanza

Risolvere il problema di Cauchy
$$y'' - 3y' + 2y = e^x, \qquad y(0) = 0,\quad y'(0) = 0.$$

<details>
<summary>💡 Suggerimento</summary>

$1$ è radice del polinomio caratteristico: attenzione alla risonanza.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Lineari a coefficienti costanti e metodo di somiglianza](/analisi-2/basi-teoria.md#a6-lineari-del-secondo-ordine-a-coefficienti-costanti).

**Passo 1 – Omogenea.** $\lambda^2 - 3\lambda + 2 = (\lambda - 1)(\lambda - 2)$: $y_{\text{om}} = c_1e^x + c_2e^{2x}$.

**Passo 2 – Particolare.** $g = e^x$ con $\mu = 1$, radice semplice ($s = 1$): si cerca $y_p = Axe^x$. Derivando:
$$y_p' = A(1 + x)e^x, \qquad y_p'' = A(2 + x)e^x.$$
Sostituendo:
$$
\begin{aligned}
A\big[(2 + x) - 3(1 + x) + 2x\big]e^x &= e^x \\
-A\,e^x &= e^x,
\end{aligned}
$$
quindi $A = -1$ e $y_p = -xe^x$.

**Passo 3 – Condizioni iniziali** sulla soluzione generale $y = c_1e^x + c_2e^{2x} - xe^x$:
$$
\begin{cases}
y(0) = c_1 + c_2 = 0 \\
y'(0) = c_1 + 2c_2 - 1 = 0
\end{cases}
\Longrightarrow\ c_2 = 1,\ c_1 = -1.
$$

**Risultato:** $y(x) = e^{2x} - e^x - xe^x$.

**Verifica.** $y' = 2e^{2x} - 2e^x - xe^x$ e $y'' = 4e^{2x} - 3e^x - xe^x$. Allora
$$
\begin{aligned}
y'' - 3y' + 2y &= (4 - 6 + 2)\,e^{2x} \\
&\quad + (-3 + 6 - 2)\,e^x \\
&\quad + (-1 + 3 - 2)\,xe^x \\
&= e^x, \ \checkmark
\end{aligned}
$$
e $y(0) = 1 - 1 = 0$, $y'(0) = 2 - 2 = 0$. ✓

</details>
