# 🏋️ Analisi II – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/analisi-2/esami-svolti.md).

**Indice**

- Calcolo differenziale: esercizi 1–5
- Successioni e serie di funzioni: esercizi 6–8
- Integrazione multipla: esercizi 9–11
- Forme differenziali, flussi, teoremi integrali: esercizi 12–14
- Equazioni differenziali: esercizio 15

---

## Calcolo differenziale

### Esercizio 1 ⭐

Stabilire se esistono i limiti in $(0,0)$ di
$$f(x,y) = \frac{x^2y}{x^2+y^2}, \qquad g(x,y) = \frac{xy}{x^2+y^2}.$$

<details>
<summary>💡 Suggerimento</summary>

Per $f$ cerca una maggiorazione in coordinate polari che non dipenda da $\theta$. Per $g$ prova le rette $y = mx$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Restrizioni e criterio in coordinate polari](/analisi-2/basi-teoria.md#_2-limiti-e-continuità).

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

### Esercizio 2 ⭐⭐

Sia $f(x,y) = \dfrac{x^2y}{x^2+y^2}$ per $(x,y) \ne (0,0)$ e $f(0,0) = 0$. Stabilire se $f$ è continua, se ha derivate parziali e se è differenziabile in $(0,0)$. Calcolare le derivate direzionali in $(0,0)$.

<details>
<summary>💡 Suggerimento</summary>

La continuità è l'esercizio 1. Per la differenziabilità usa la definizione: quale limite deve fare $0$?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Differenziabilità e formula del gradiente](/analisi-2/basi-teoria.md#_3-derivate-parziali-direzionali-differenziabilità).

**Passo 1 – Continuità.** Per l'esercizio 1, $f \to 0 = f(0,0)$: è continua.

**Passo 2 – Derivate parziali con la definizione.** $f(t, 0) = 0$ e $f(0, t) = 0$ per ogni $t$, quindi
$$\partial_x f(0,0) = \lim_{t\to0}\frac{0 - 0}{t} = 0, \qquad \partial_y f(0,0) = 0.$$

**Passo 3 – Differenziabilità.** Il candidato differenziale è $L = 0$. Bisogna vedere se
$$\frac{f(h,k) - 0 - 0}{\sqrt{h^2+k^2}} = \frac{h^2k}{(h^2+k^2)^{3/2}} \to 0.$$
Lungo $h = k > 0$: $\dfrac{h^3}{(2h^2)^{3/2}} = \dfrac{1}{2\sqrt2} \ne 0$. Il limite non è $0$: $f$ **non è differenziabile** in $(0,0)$.

**Passo 4 – Derivate direzionali.** Per $\vec v = (\cos\alpha, \sin\alpha)$:
$$D_{\vec v}f(0,0) = \lim_{t\to0}\frac{t^3\cos^2\alpha\sin\alpha}{t\cdot t^2} = \cos^2\alpha\sin\alpha.$$

**Verifica con la formula del gradiente.** Se $f$ fosse differenziabile, dovrebbe valere $D_{\vec v}f = \nabla f\cdot\vec v = 0$ per ogni $\vec v$. Invece per $\alpha = \pi/4$ si ha $D_{\vec v}f = \tfrac{1}{2\sqrt2} \ne 0$. Seconda prova della non differenziabilità. ✓

> [!TIP]
> **Intuizione:** è l'esempio da ricordare. $f$ è continua, ha **tutte** le derivate direzionali, ma $\vec v \mapsto D_{\vec v}f$ non è lineare: il grafico non ha piano tangente.

</details>

---

### Esercizio 3 ⭐⭐

Trovare e classificare i punti critici di $f(x,y) = x^3 + y^3 - 3xy$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Fermat e test della Hessiana](/analisi-2/basi-teoria.md#_6-massimi-e-minimi-liberi).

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

---

### Esercizio 4 ⭐⭐

Trovare massimo e minimo di $f(x,y) = x + 2y$ sulla circonferenza $x^2 + y^2 = 5$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Moltiplicatori di Lagrange](/analisi-2/basi-teoria.md#_8-massimi-e-minimi-vincolati), [Weierstrass](/analisi-2/basi-teoria.md#_1-topologia-dello-spazio-euclideo).

**Passo 1 – Esistenza.** La circonferenza è chiusa e limitata, quindi compatta; $f$ è continua: per Weierstrass max e min esistono. Inoltre $\nabla g = (2x, 2y) \ne \vec 0$ sul vincolo.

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

**Verifica con Cauchy–Schwarz.** $\abs{x + 2y} = \abs{(1,2)\cdot(x,y)} \le \sqrt5\cdot\sqrt5 = 5$, con uguaglianza quando $(x,y)$ è parallelo a $(1,2)$. ✓

</details>

---

### Esercizio 5 ⭐⭐

Verificare che l'equazione $x^2 + y^3 + xy - 3 = 0$ definisce, vicino a $(1,1)$, una funzione $y = g(x)$. Calcolare $g'(1)$ e scrivere la retta tangente.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema di Dini](/analisi-2/basi-teoria.md#_7-funzione-implicita-dini).

**Passo 1 – Ipotesi.** $F(x,y) = x^2 + y^3 + xy - 3$ è $C^\infty$, $F(1,1) = 1 + 1 + 1 - 3 = 0$, e
$$\partial_yF = 3y^2 + x, \qquad \partial_yF(1,1) = 4 \ne 0.$$
Per Dini esiste $g$ di classe $C^1$ con $g(1) = 1$.

**Passo 2 – Derivata.** $\partial_xF = 2x + y$, quindi
$$g'(1) = -\frac{\partial_xF(1,1)}{\partial_yF(1,1)} = -\frac34.$$

**Passo 3 – Tangente.** $y = 1 - \tfrac34(x - 1)$, cioè $3x + 4y - 7 = 0$.

**Verifica.** La tangente deve essere perpendicolare a $\nabla F(1,1) = (3, 4)$: infatti la retta $3x + 4y = 7$ ha normale $(3,4)$. ✓

</details>

---

## Successioni e serie di funzioni

### Esercizio 6 ⭐⭐

Studiare la convergenza puntuale e uniforme di $f_n(x) = nx\,e^{-nx}$ su $[0, +\infty)$ e su $[a, +\infty)$ con $a > 0$.

<details>
<summary>💡 Suggerimento</summary>

Per il sup, studia la derivata di $f_n$: dove ha il massimo?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Convergenza puntuale e uniforme](/analisi-2/basi-teoria.md#_9-convergenza-puntuale-e-uniforme).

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

---

### Esercizio 7 ⭐⭐

Trovare raggio e insieme di convergenza di $\displaystyle\sum_{n\ge1}\frac{x^n}{n\,3^n}$ e calcolarne la somma.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Serie di potenze](/analisi-2/basi-teoria.md#_10-serie-di-funzioni-e-serie-di-potenze).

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

### Esercizio 8 ⭐⭐⭐

Calcolare la serie di Fourier di $f(x) = x$ su $(-\pi, \pi)$, prolungata per periodicità. Usarla per dimostrare che
$$\sum_{n\ge1}\frac{1}{n^2} = \frac{\pi^2}{6}.$$

<details>
<summary>💡 Suggerimento</summary>

$f$ è dispari: restano solo i seni. Poi Parseval.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Coefficienti di Fourier e Parseval](/analisi-2/basi-teoria.md#_11-serie-di-fourier).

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

---

## Integrazione multipla

### Esercizio 9 ⭐

Calcolare $\displaystyle\iint_D x^2\dd x\dd y$, dove $D = \{(x,y) : 1 \le x^2 + y^2 \le 4,\ y \ge 0\}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Coordinate polari](/analisi-2/basi-teoria.md#_14-cambio-di-variabili-e-jacobiano).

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

---


### Esercizio 10 ⭐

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
> **Strategia di attacco:** la funzione dipende solo da $z$ e le sezioni orizzontali sono dischi, quindi conviene integrare **per strati** ([teoria](/analisi-2/basi-teoria.md#_15-integrali-tripli)).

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

### Esercizio 11 ⭐⭐

Calcolare il volume del "cono gelato"
$$E = \left\{(x,y,z) : x^2+y^2+z^2 \le 4,\ \ z \ge \sqrt{x^2+y^2}\right\}.$$

<details>
<summary>💡 Suggerimento</summary>

Sfera centrata nell'origine e cono con vertice nell'origine: quali coordinate rendono entrambi i vincoli "costanti"?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!TIP]
> **Strategia di attacco:** in [coordinate sferiche](/analisi-2/basi-teoria.md#_16-coordinate-cilindriche-e-sferiche) la sfera diventa $r \le 2$ e il cono diventa $\varphi \le \pi/4$, quindi il dominio è un parallelepipedo.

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

---

## Forme differenziali, flussi, teoremi integrali

### Esercizio 12 ⭐⭐

Sia $\omega = (2xy + 1)\dd x + (x^2 + 3y^2)\dd y$. Stabilire se è esatta, trovarne un potenziale e calcolare l'integrale lungo una qualsiasi curva da $(0,0)$ a $(1,2)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Forme chiuse ed esatte, calcolo del potenziale](/analisi-2/basi-teoria.md#_19-forme-differenziali-e-campi-conservativi).

**Passo 1 – Chiusura.** $P = 2xy + 1$, $Q = x^2 + 3y^2$: $P_y = 2x = Q_x$. La forma è chiusa su $\R^2$, che è semplicemente connesso: è **esatta**.

**Passo 2 – Potenziale.** Integrando $P$ in $x$: $U = x^2y + x + c(y)$. Derivando in $y$: $U_y = x^2 + c'(y)$, e imponendo $U_y = Q$ si ottiene $c'(y) = 3y^2$, cioè $c(y) = y^3$:
$$U(x,y) = x^2y + x + y^3.$$
**Verifica:** $U_x = 2xy + 1 = P$ e $U_y = x^2 + 3y^2 = Q$. ✓

**Passo 3 – Integrale.**
$$\int_\gamma\omega = U(1,2) - U(0,0) = 2 + 1 + 8 = 11.$$

**Verifica lungo il segmento** $\vec\gamma(t) = (t, 2t)$, $t \in [0,1]$:
$$
\begin{aligned}
\int_\gamma\omega &= \int_0^1\big[(4t^2 + 1)\cdot 1 + (t^2 + 12t^2)\cdot 2\big]\dd t \\
&= \int_0^1(30t^2 + 1)\dd t = 10 + 1 = 11. \ \checkmark
\end{aligned}
$$

</details>

---

### Esercizio 13 ⭐⭐

Calcolare con la formula di Gauss–Green l'area dell'ellisse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} \le 1$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Area con un integrale di bordo](/analisi-2/basi-teoria.md#_20-teorema-di-gaussgreen).

**Passo 1 – Bordo orientato positivamente.** $\vec\gamma(t) = (a\cos t,\ b\sin t)$, $t \in [0, 2\pi]$, percorsa in senso antiorario.

**Passo 2 – Formula.**
$$
\begin{aligned}
\operatorname{Area} &= \frac12\oint_\gamma(x\dd y - y\dd x) \\
&= \frac12\int_0^{2\pi}\big[a\cos t\cdot b\cos t - b\sin t\cdot(-a\sin t)\big]\dd t \\
&= \frac12\int_0^{2\pi}ab\dd t = \pi ab.
\end{aligned}
$$

**Verifica con il cambio di variabili.** $x = au$, $y = bv$ manda il disco unitario nell'ellisse con $\abs{\det J} = ab$: l'area è $ab\cdot\pi$. ✓ Per $a = b = R$ si ritrova $\pi R^2$. ✓

</details>

---

### Esercizio 14 ⭐⭐⭐

Calcolare il flusso uscente del campo $\vec F = (x^3, y^3, z^3)$ attraverso la sfera $x^2 + y^2 + z^2 = R^2$.

<details>
<summary>💡 Suggerimento</summary>

La superficie è chiusa: teorema della divergenza, poi coordinate sferiche.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema della divergenza](/analisi-2/basi-teoria.md#_22-teoremi-della-divergenza-e-di-stokes), [coordinate sferiche](/analisi-2/basi-teoria.md#_16-coordinate-cilindriche-e-sferiche).

**Passo 1 – Divergenza.** $\operatorname{div}\vec F = 3x^2 + 3y^2 + 3z^2 = 3r^2$.

**Passo 2 – Integrale triplo in sferiche.**
$$
\begin{aligned}
\Phi &= \iiint_{r\le R}3r^2\dd V \\
&= \int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^R 3r^2\cdot r^2\sin\varphi\dd r\dd\varphi\dd\theta \\
&= 2\pi\cdot 2\cdot\frac{3R^5}{5} = \frac{12\pi R^5}{5}.
\end{aligned}
$$

**Verifica con il calcolo diretto.** Sulla sfera $\vec n = (x,y,z)/R$, quindi $\vec F\cdot\vec n = (x^4 + y^4 + z^4)/R$. Per simmetria i tre termini danno lo stesso contributo, e in sferiche
$$
\begin{aligned}
\iint_{S} z^4\dd\sigma &= \int_0^{2\pi}\!\!\int_0^\pi R^4\cos^4\varphi\cdot R^2\sin\varphi\dd\varphi\dd\theta \\
&= 2\pi R^6\cdot\frac25 = \frac{4\pi R^6}{5}.
\end{aligned}
$$
Quindi $\Phi = \dfrac{3}{R}\cdot\dfrac{4\pi R^6}{5} = \dfrac{12\pi R^5}{5}$. ✓

</details>

---

## Equazioni differenziali

### Esercizio 15 ⭐⭐

Risolvere il problema di Cauchy
$$y'' - 3y' + 2y = e^x, \qquad y(0) = 0,\quad y'(0) = 0.$$

<details>
<summary>💡 Suggerimento</summary>

$1$ è radice del polinomio caratteristico: attenzione alla risonanza.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Lineari a coefficienti costanti e metodo di somiglianza](/analisi-2/basi-teoria.md#_24-lineari-del-secondo-ordine-a-coefficienti-costanti).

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
