# 🏋️ Equazioni differenziali – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve.

---

## Parte A – Teoria generale

### Esercizio 1 ⭐ Soluzione massimale e blow-up

Risolvi il problema di Cauchy $y'=y^2$, $y(0)=1$ e determina l'intervallo massimale di esistenza. Cosa succede per $y(0)=-1$?

> [!PREREQ]
> [Soluzioni massimali](/equazioni-differenziali/basi-teoria.md#_4-soluzioni-massimali-e-prolungamento), [metodi elementari](/equazioni-differenziali/basi-teoria.md#_6-metodi-elementari-di-integrazione).

<details>
<summary>💡 Suggerimento</summary>

Variabili separabili: $y=0$ è soluzione stazionaria, quindi per unicità una soluzione con $y(0)\neq0$ non si annulla mai e puoi dividere per $y^2$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Regolarità.** $f(t,y)=y^2$ è $C^1$, quindi localmente lipschitziana: c'è esistenza e unicità locale. Poiché $y\equiv0$ è soluzione, nessun'altra soluzione la può toccare: $y(t)>0$ per ogni $t$.

**Passo 2 – Separazione.**
$$
\frac{y'}{y^2}=1
\;\Longrightarrow\;
-\frac1{y}=t+c,
\qquad y(0)=1\Rightarrow c=-1 .
$$
Quindi $y(t)=\dfrac{1}{1-t}$.

**Passo 3 – Intervallo massimale.** La formula ha senso su $(-\infty,1)$ e $(1,+\infty)$; quello che contiene $t_0=0$ è
$$
I_{\max}=(-\infty,1),\qquad \lim_{t\to1^-}y(t)=+\infty .
$$
È un **blow-up in tempo finito**: la crescita quadratica di $f$ non è sublineare, quindi il teorema di esistenza globale non si applica.

**Passo 4 – Dato $y(0)=-1$.** Si trova $y(t)=-\dfrac{1}{1+t}$, con $I_{\max}=(-1,+\infty)$: ora l'esplosione avviene nel passato.

</details>

---

### Esercizio 2 ⭐⭐ Non unicità (pennello di Peano)

Considera $y'=3\,y^{2/3}$, $y(0)=0$. Mostra che il problema ha infinite soluzioni e spiega perché ciò non contraddice il teorema di Cauchy–Lipschitz.

> [!PREREQ]
> [Esistenza e unicità locale](/equazioni-differenziali/basi-teoria.md#_2-esistenza-e-unicità-locale), [Peano](/equazioni-differenziali/basi-teoria.md#_5-teorema-di-peano).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Due soluzioni evidenti.** $y\equiv0$ è soluzione. Separando per $y>0$:
$$
\frac{y'}{3y^{2/3}}=1\;\Longrightarrow\;y^{1/3}=t\;\Longrightarrow\;y=t^3 .
$$
Verifica: $(t^3)'=3t^2=3\,(t^3)^{2/3}$. ✓

**Passo 2 – Una famiglia infinita.** Per ogni $a\ge0$ la funzione
$$
y_a(t)=\begin{cases}0 & t\le a\\ (t-a)^3 & t>a\end{cases}
$$
è $C^1$ (in $t=a$ valore e derivata sono $0$ da entrambi i lati) e risolve l'equazione. Quindi infinite soluzioni con $y(0)=0$.

**Passo 3 – Perché non è una contraddizione.** $f(y)=3y^{2/3}$ è continua (Peano dà l'esistenza), ma **non è lipschitziana vicino a $y=0$**:
$$
\frac{f(y)-f(0)}{y}=3\,y^{-1/3}\xrightarrow[y\to0^+]{}+\infty .
$$
L'ipotesi di Cauchy–Lipschitz cade proprio nel punto iniziale.

> [!WARNING]
> **Attenzione:** all'orale chiedono spesso di "costruire il pennello": ricordati di verificare la regolarità $C^1$ nel punto di raccordo.

</details>

---

### Esercizio 3 ⭐ Equazione lineare del primo ordine

Risolvi $y'+2t\,y=t$, $y(0)=1$.

> [!PREREQ]
> [Metodi elementari](/equazioni-differenziali/basi-teoria.md#_6-metodi-elementari-di-integrazione).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Fattore integrante.** Con $a(t)=2t$ si ha $A(t)=t^2$ e
$$
\big(e^{t^2}y\big)'=t\,e^{t^2}.
$$

**Passo 2 – Integrazione.**
$$
e^{t^2}y=\tfrac12e^{t^2}+c
\;\Longrightarrow\;
y=\tfrac12+c\,e^{-t^2}.
$$

**Passo 3 – Dato iniziale.** $y(0)=\tfrac12+c=1\Rightarrow c=\tfrac12$:
$$
y(t)=\tfrac12+\tfrac12e^{-t^2},\qquad t\in\R .
$$
Controllo: $y'=-te^{-t^2}$ e $y'+2ty=-te^{-t^2}+t+te^{-t^2}=t$. ✓

</details>

---

### Esercizio 4 ⭐⭐ Stima di Gronwall

Sia $y$ soluzione di $y'=\sin(y)+t$ su $[0,T]$ e $z$ soluzione della stessa equazione con dato $z(0)$. Dimostra che
$$
|y(t)-z(t)|\le |y(0)-z(0)|\,e^{t}.
$$

> [!PREREQ]
> [Lemma di Gronwall](/equazioni-differenziali/basi-teoria.md#_3-lemma-di-gronwall-e-dipendenza-continua).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Costante di Lipschitz.** $|\sin a-\sin b|\le|a-b|$ (Lagrange, $|\cos|\le1$), quindi $L=1$.

**Passo 2 – Forma integrale della differenza.** Con $w=y-z$:
$$
|w(t)|\le|w(0)|+\int_0^t\abs{\sin y(s)-\sin z(s)}\dd s\le|w(0)|+\int_0^t|w(s)|\dd s .
$$

**Passo 3 – Gronwall.** Con $\varphi=|w|$, $\alpha=|w(0)|$, $\beta=1$ si conclude $\varphi(t)\le\alpha\,e^{t}$. ∎

> [!TIP]
> **Intuizione:** la costante di Lipschitz è il "tasso" a cui due soluzioni possono allontanarsi: dati vicini restano vicini, ma la distanza può crescere esponenzialmente.

</details>

---

## Parte B – Sistemi lineari

### Esercizio 5 ⭐⭐ Esponenziale di un blocco di Jordan

Calcola $e^{tA}$ per $A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ e risolvi $\mathbf x'=A\mathbf x$, $\mathbf x(0)=(1,2)^T$.

> [!PREREQ]
> [Esponenziale di matrice](/equazioni-differenziali/basi-teoria.md#_8-esponenziale-di-matrice).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Scomposizione.** $A=I+N$ con $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $N^2=0$. Poiché $I$ e $N$ **commutano**:
$$
e^{tA}=e^{tI}e^{tN}=e^{t}\,(I+tN).
$$

**Passo 2 – Risultato.**
$$
e^{tA}=e^{t}\begin{pmatrix}1&t\\0&1\end{pmatrix}.
$$

**Passo 3 – Soluzione.**
$$
\mathbf x(t)=e^{tA}\begin{pmatrix}1\\2\end{pmatrix}
=e^{t}\begin{pmatrix}1+2t\\2\end{pmatrix}.
$$

> [!WARNING]
> **Attenzione:** $e^{A+B}=e^Ae^B$ solo se $AB=BA$. Qui funziona perché $I$ commuta con tutto.

</details>

---

### Esercizio 6 ⭐ Oscillatore armonico come sistema

Scrivi $y''+\omega^2y=0$ come sistema del primo ordine, calcola $e^{tA}$ e la soluzione con $y(0)=y_0$, $y'(0)=v_0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Sistema.** Con $\mathbf x=(y,y')$:
$$
A=\begin{pmatrix}0&1\\-\omega^2&0\end{pmatrix},\qquad A^2=-\omega^2I .
$$

**Passo 2 – Serie.** Separando potenze pari e dispari:
$$
e^{tA}=\cos(\omega t)\,I+\frac{\sin(\omega t)}{\omega}\,A
=\begin{pmatrix}\cos\omega t&\frac{\sin\omega t}{\omega}\\[2pt]-\omega\sin\omega t&\cos\omega t\end{pmatrix}.
$$

**Passo 3 – Soluzione.**
$$
y(t)=y_0\cos\omega t+\frac{v_0}{\omega}\sin\omega t .
$$
Il wronskiano è $\det e^{tA}=\cos^2+\sin^2=1$, coerente con Liouville ($\operatorname{tr}A=0$).

</details>

---

### Esercizio 7 ⭐⭐⭐ Variazione delle costanti

Trova la soluzione generale di $y''+y=\dfrac{1}{\cos t}$ su $\left(-\tfrac\pi2,\tfrac\pi2\right)$.

> [!PREREQ]
> [Variazione delle costanti](/equazioni-differenziali/basi-teoria.md#_9-variazione-delle-costanti), [wronskiano](/equazioni-differenziali/basi-teoria.md#_7-spazio-delle-soluzioni-e-wronskiano).

<details>
<summary>💡 Suggerimento</summary>

Il termine noto non è di tipo "esponenziale per polinomio": il metodo di somiglianza non funziona, serve Lagrange.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Omogenea.** $y_1=\cos t$, $y_2=\sin t$, wronskiano $W=1$.

**Passo 2 – Sistema per $c_1',c_2'$.**
$$
\begin{cases}c_1'\cos t+c_2'\sin t=0\\ -c_1'\sin t+c_2'\cos t=\dfrac1{\cos t}\end{cases}
\;\Longrightarrow\;
c_1'=-\tan t,\quad c_2'=1 .
$$

**Passo 3 – Integrazione.** $c_1=\ln\abs{\cos t}$, $c_2=t$.

**Passo 4 – Soluzione.**
$$
\begin{aligned}
y(t)&=\cos t\,\ln\abs{\cos t}+t\sin t\\
&\quad+A\cos t+B\sin t .
\end{aligned}
$$
Verifica (fatta anche simbolicamente): derivando due volte e sommando si ottiene esattamente $1/\cos t$. ✓

</details>

---

## Parte C – Sistemi autonomi e stabilità

### Esercizio 8 ⭐⭐ Classificare un equilibrio lineare

Studia $\mathbf x'=A\mathbf x$ con $A=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix}$: tipo di equilibrio, stabilità, verso di rotazione.

> [!PREREQ]
> [Ritratti di fase](/equazioni-differenziali/basi-teoria.md#_12-ritratti-di-fase-nel-piano).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Traccia e determinante.** $\tau=-2$, $\Delta=1+4=5$, $\tau^2-4\Delta=-16<0$.

**Passo 2 – Autovalori.** $\lambda=-1\pm2i$: parte reale negativa, parte immaginaria non nulla. È un **fuoco stabile** (asintoticamente).

**Passo 3 – Verso.** Nel punto $(1,0)$ il campo vale $A(1,0)^T=(-1,2)^T$: componente $y$ positiva, quindi le orbite girano in senso **antiorario** spiraleggiando verso l'origine.

> [!TIP]
> **Strategia di attacco:** per il verso basta valutare il campo in un punto dell'asse $x$ positivo; non serve diagonalizzare.

</details>

---

### Esercizio 9 ⭐⭐⭐ Sistema di Duffing

Studia $x'=y$, $y'=x-x^3$: equilibri, linearizzazione, integrale primo, ritratto di fase qualitativo.

> [!PREREQ]
> [Linearizzazione](/equazioni-differenziali/basi-teoria.md#_10-equilibri-e-linearizzazione), [integrali primi](/equazioni-differenziali/basi-teoria.md#_13-integrali-primi-e-sistemi-conservativi).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Equilibri.** $y=0$ e $x(1-x^2)=0$: punti $(0,0)$, $(1,0)$, $(-1,0)$.

**Passo 2 – Jacobiano.**
$$
J(x,y)=\begin{pmatrix}0&1\\1-3x^2&0\end{pmatrix}.
$$
- In $(0,0)$: autovalori $\pm1$, **sella** (instabile; Hartman–Grobman vale).
- In $(\pm1,0)$: $J=\begin{pmatrix}0&1\\-2&0\end{pmatrix}$, autovalori $\pm i\sqrt2$. La linearizzazione **non decide**.

**Passo 3 – Integrale primo.** Il sistema è hamiltoniano:
$$
H(x,y)=\frac{y^2}{2}-\frac{x^2}{2}+\frac{x^4}{4},
$$
infatti $\dot H=y\,y'+(x^3-x)\,x'=y(x-x^3)+(x^3-x)y=0$.

**Passo 4 – Conclusione sui punti $(\pm1,0)$.** Sono minimi stretti di $H$ (hessiana $\operatorname{diag}(2,1)$ definita positiva), quindi le curve di livello vicine sono chiuse: sono **centri**, stabili ma non asintoticamente.

**Passo 5 – Ritratto.** Il livello $H=0$ contiene la sella e forma un "otto" (due orbite omocline). Dentro ciascun lobo ci sono orbite periodiche attorno a $(\pm1,0)$; fuori, orbite periodiche grandi che circondano tutti e tre gli equilibri.

</details>

---

### Esercizio 10 ⭐⭐ Funzione di Lyapunov

Mostra che l'origine è asintoticamente stabile per
$$
x'=-x^3+y,\qquad y'=-x-y^3 .
$$
Perché la linearizzazione non basta?

> [!PREREQ]
> [Stabilità secondo Lyapunov](/equazioni-differenziali/basi-teoria.md#_11-stabilità-secondo-lyapunov).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Linearizzazione.** $J(0,0)=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, autovalori $\pm i$: caso critico, nessuna conclusione.

**Passo 2 – Candidata.** $V=x^2+y^2$, definita positiva.

**Passo 3 – Derivata lungo le orbite.**
$$
\begin{aligned}
\dot V&=2x(-x^3+y)+2y(-x-y^3)\\
&=-2x^4-2y^4<0\quad\text{per }(x,y)\neq0 .
\end{aligned}
$$

**Passo 4 – Conclusione.** $\dot V$ è definita negativa: per il teorema di Lyapunov l'origine è **asintoticamente stabile** (anzi globalmente, perché $V$ è radialmente illimitata).

</details>

---

## Parte D – EDP

### Esercizio 11 ⭐ Classificazione

Classifica $u_{xx}+x\,u_{yy}=0$ nelle varie regioni del piano.

> [!PREREQ]
> [Classificazione delle EDP](/equazioni-differenziali/basi-teoria.md#_14-classificazione-delle-edp-del-secondo-ordine).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

Con $A=1$, $B=0$, $C=x$ il discriminante è $B^2-AC=-x$:
- $x>0$: $-x<0$, **ellittica**;
- $x=0$: **parabolica** (degenere);
- $x<0$: $-x>0$, **iperbolica**.

È l'equazione di Tricomi (a meno del segno), modello dei flussi transonici.

</details>

---

### Esercizio 12 ⭐⭐ Corda vibrante (d'Alembert)

Risolvi $u_{tt}=u_{xx}$ su $\R$ con $u(x,0)=\sin x$, $u_t(x,0)=0$.

> [!PREREQ]
> [Trasporto, calore, onde](/equazioni-differenziali/basi-teoria.md#_15-trasporto-calore-onde).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Formula di d'Alembert** con $c=1$, $g=0$:
$$
u(x,t)=\frac{\sin(x+t)+\sin(x-t)}{2}.
$$

**Passo 2 – Prostaferesi.**
$$
u(x,t)=\sin x\cos t .
$$
È un'**onda stazionaria**: somma di due onde che viaggiano in versi opposti.

</details>

---

### Esercizio 13 ⭐⭐ Equazione del calore su un intervallo

Risolvi $u_t=u_{xx}$ su $(0,\pi)$ con $u(0,t)=u(\pi,t)=0$ e
$$
u(x,0)=\sin x+3\sin 2x .
$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Separazione.** $u=X(x)T(t)$ dà $X''=-\lambda X$, $X(0)=X(\pi)=0$: autofunzioni $\sin nx$, $\lambda=n^2$, e $T_n=e^{-n^2t}$.

**Passo 2 – Sovrapposizione.** Il dato è già una somma di autofunzioni, quindi
$$
u(x,t)=e^{-t}\sin x+3e^{-4t}\sin 2x .
$$

**Passo 3 – Lettura fisica.** I modi alti decadono più in fretta ($e^{-n^2t}$): la temperatura si "liscia" e tende a $0$.

</details>

---

## Parte E – Dalle schede del corso

Esercizi delle schede 1–5 del corso (A.A. 2025-2026), presi dagli appunti di F. Mondelli e risolti da capo con tutti i passaggi. Dove la soluzione degli appunti era sbagliata o incompleta, lo trovi segnalato.

| Argomento | Esercizi |
|---|---|
| Lineari del primo ordine e teoria generale | 14–17 |
| Studio qualitativo | 18 |
| Bernoulli, Riccati, omogenee, forme esatte | 19–22 |
| Sistemi lineari | 23–26 |
| Secondo ordine e Sturm | 27–28 |
| Trasformata di Laplace | 29–31 |

### Esercizio 14 ⭐⭐ Quando la soluzione va a zero

Sia $k\ne0$ e $q$ continua con $\lim_{t\to\infty}q(t) = 0$ e $\int_0^\infty e^{-k^2s}q(s)\dd s = 0$. Mostrare che la soluzione di $x' - k^2x = q(t)$, $x(0) = x_0$ tende a $0$ per $t\to+\infty$ se e solo se $x_0 = 0$.

> [!PREREQ]
> [Formula risolutiva delle lineari](/equazioni-differenziali/basi-teoria.md#_6-metodi-elementari-di-integrazione).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Formula.** Fattore integrante $e^{-k^2t}$:
$$x(t) = e^{k^2t}\Big(x_0 + \int_0^te^{-k^2s}q(s)\dd s\Big).$$

**Passo 2 – Uso l'ipotesi sull'integrale.** Poiché $\int_0^\infty e^{-k^2s}q = 0$, si ha $\int_0^t = -\int_t^\infty$:
$$x(t) = x_0e^{k^2t} - e^{k^2t}\int_t^\infty e^{-k^2s}q(s)\dd s .$$

**Passo 3 – Il secondo termine tende a $0$.** Dato $\varepsilon > 0$, per $t$ grande vale $\abs{q(s)} < \varepsilon$ per ogni $s\ge t$, quindi
$$e^{k^2t}\int_t^\infty e^{-k^2s}\abs{q(s)}\dd s\le\varepsilon\,e^{k^2t}\cdot\frac{e^{-k^2t}}{k^2} = \frac{\varepsilon}{k^2} .$$

**Passo 4 – Conclusione.** $x(t)\to0$ se e solo se $x_0e^{k^2t}\to0$, cioè se e solo se $x_0 = 0$.

</details>

---

### Esercizio 15 ⭐ Scegliere la forzante

Trovare $q\in C(\R)$ tale che tutte le soluzioni di $x' + x = q(t)$ si avvicinino, per $t\to+\infty$, (a) alla retta $5t + 2$; (b) alla curva $t^2 + 2$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Idea.** La differenza di due soluzioni risolve l'omogenea, quindi è $ce^{-t}\to0$. Basta che la curva data sia **una** soluzione: allora tutte le altre le si avvicinano.

**(a)** $x = 5t + 2$ dà $q = x' + x = 5 + 5t + 2 = 5t + 7$.

**(b)** $x = t^2 + 2$ dà $q = 2t + t^2 + 2$.

</details>

---

### Esercizio 16 ⭐⭐ Infinite soluzioni con lo stesso dato

Mostrare che $t^2x' - 2tx = t^5$, $x(0) = 0$ ha infinite soluzioni definite su tutto $\R$. Perché non contraddice il teorema di unicità?

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Per $t\ne0$.** Divido per $t^2$: $x' - \frac2tx = t^3$. Fattore integrante $e^{-2\ln\abs t} = \frac{1}{t^2}$:
$$\Big(\frac{x}{t^2}\Big)' = t\ \Longrightarrow\ x = t^2\Big(\frac{t^2}{2} + c\Big) = \frac{t^4}{2} + ct^2 .$$

**Passo 2 – In $t = 0$.** Ogni $x = \frac{t^4}{2} + ct^2$ è $C^1$ su $\R$, soddisfa l'equazione anche in $t = 0$ (dove entrambi i membri valgono $0$) e ha $x(0) = 0$. Le soluzioni sono infinite (anzi si possono usare costanti diverse per $t > 0$ e $t < 0$).

**Passo 3 – Perché non è una contraddizione.** In forma normale $x' = \frac2tx + t^3$: il coefficiente $\frac2t$ non è definito in $t = 0$, quindi il dato $t_0 = 0$ è un **punto singolare** e il teorema di Cauchy–Lipschitz non si applica.

</details>

---

### Esercizio 17 ⭐ Forma normale, lipschitzianità, intervallo massimale

(a) Quali equazioni si possono scrivere in forma normale $x' = f(t,x)$? $\ t^3 + (x')^3 + \cos^3x = 8$; $\ \cos x + e^{x'} + x' = 0$; $\ \arctan x + \sin x' + e^x = 1$.

(b) Quali funzioni sono localmente lipschitziane su $\R$? $\ \sqrt[8]{x^2 + 1}$; $\ \sqrt{e^x - 1}$ (su $x\ge0$); $\ \sqrt{\sin x + 4}$.

(c) Trovare l'intervallo massimale della soluzione di $x' + \frac{x}{t^2 - 1} = 0$, $x(-2) = 1$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** Si risolve in $x'$ se la funzione $h$ applicata a $x'$ è invertibile su tutto $\R$.
- $h(s) = s^3$ è invertibile: $x' = \sqrt[3]{8 - \cos^3x - t^3}$. **Sì.**
- $h(s) = e^s + s$ è strettamente crescente e va da $-\infty$ a $+\infty$: invertibile. **Sì.**
- $h(s) = \sin s$ non è invertibile. **No.**

**(b)**
- $x^2 + 1\ge1$ e $\sqrt[8]{\cdot}$ è $C^1$ su $(0,\infty)$: composta $C^1$, quindi localmente lipschitziana. **Sì.**
- In $x = 0$: $\frac{\sqrt{e^x - 1}}{x}\sim\frac{1}{\sqrt x}\to\infty$. **No.**
- $\sin x + 4\ge3$ e $\sqrt\cdot$ è $C^1$ su $(0,\infty)$. **Sì.**

**(c)** Il coefficiente $\frac{1}{t^2 - 1}$ è continuo su $(-\infty,-1)$, $(-1,1)$, $(1,\infty)$. L'equazione è lineare: la soluzione esiste su tutto l'intervallo di continuità che contiene $t_0 = -2$, cioè $(-\infty,-1)$. Non si prolunga oltre perché lì l'equazione perde senso.

</details>

---

### Esercizio 18 ⭐⭐ Vero o falso sullo studio qualitativo

1. Le soluzioni di $x' = \cos x$, $x(0) = 0$ sono dispari.
2. La soluzione di $x' = \sin(\cos(x^2))$, $x(0) = 0$ è definita su tutto $\R$.
3. La soluzione di $x' = x(x - 2)(x - 4)$, $x(0) = 1$ tende a $2$ per $t\to+\infty$.
4. La soluzione di $x' = x^2 + t^2x - 2t^4$, $x(a) = a^2$ (con $a > 0$) ha un minimo in $t = a$.

> [!PREREQ]
> [Studio qualitativo delle autonome](/equazioni-differenziali/basi-teoria.md#a3-studio-qualitativo-delle-equazioni-autonome-scalari).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. Vero.** $f(x) = \cos x$ è pari e il dato è $x(0) = 0$: $-x(-t)$ risolve lo stesso problema, quindi coincide con $x(t)$.

**2. Vero.** $\abs{\sin(\cos(x^2))}\le1$: per il teorema della barriera la soluzione è globale.

**3. Vero.** $0$ e $2$ sono equilibri, e $f > 0$ su $(0,2)$. La soluzione resta in $(0,2)$, è crescente e limitata, quindi converge a un equilibrio: l'unico possibile è $2$.

**4. Falso.** In $t = a$: $x'(a) = a^4 + a^4 - 2a^4 = 0$, punto critico. Derivando l'equazione, $x'' = 2xx' + 2tx + t^2x' - 8t^3$, quindi
$$x''(a) = 0 + 2a\cdot a^2 + 0 - 8a^3 = -6a^3 < 0 :$$
è un **massimo**.

</details>

---

### Esercizio 19 ⭐⭐ Due equazioni di Bernoulli

Risolvere (a) $x' + 2x = e^t\sqrt x$, $x(0) = 1$; (b) $x' = -\dfrac x2 - \dfrac{t + 3}{2x}$, $x(1) = 1$.

> [!PREREQ]
> [Metodi elementari](/equazioni-differenziali/basi-teoria.md#_6-metodi-elementari-di-integrazione): $z = x^{1-\alpha}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a) $\alpha = \frac12$, $z = \sqrt x$.** Allora $z' = \frac{x'}{2\sqrt x}$; dividendo l'equazione per $2\sqrt x$:
$$z' + z = \frac{e^t}{2}, \qquad z(0) = 1 .$$
Fattore integrante $e^t$: $(ze^t)' = \frac{e^{2t}}{2}$, quindi $z = \frac{e^t}{4} + ce^{-t}$ e $z(0) = 1$ dà $c = \frac34$:
$$x(t) = \Big(\frac{e^t}{4} + \frac34e^{-t}\Big)^2 .$$

**(b) $\alpha = -1$, $z = x^2$.** Moltiplicando per $2x$: $2xx' = -x^2 - (t + 3)$, cioè
$$z' + z = -(t + 3), \qquad z(1) = 1 .$$
$(ze^t)' = -(t + 3)e^t$, e $\int(t + 3)e^t = (t + 2)e^t$. Quindi $z = ce^{-t} - t - 2$; $z(1) = 1$ dà $c = 4e$:
$$x(t) = \sqrt{4e^{1-t} - t - 2} ,$$
definita finché il radicando è positivo (la radice positiva perché $x(1) = 1 > 0$).

**Verifica.** Entrambe le formule sono state controllate sostituendo nell'equazione (con SymPy). ✓

</details>

---

### Esercizio 20 ⭐⭐⭐ Un'equazione di Riccati

Risolvere $x' = (2t - 1)x^2 + 1 - 2t$, $x(0) = 2$, sapendo che $\bar x\equiv1$ è soluzione.

> [!PREREQ]
> [Riduzione di Riccati a Bernoulli](/equazioni-differenziali/basi-teoria.md#a4-riccati-forme-esatte-e-fattori-integranti).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – $x = 1 + w$.** Con $a = 2t - 1$, $b = 0$:
$$w' = 2(2t - 1)\,w + (2t - 1)\,w^2, \qquad w(0) = 1 .$$

**Passo 2 – $z = 1/w$.** $z' = -\frac{w'}{w^2} = -(4t - 2)z - (2t - 1)$, cioè
$$z' + (4t - 2)z = 1 - 2t, \qquad z(0) = 1 .$$

**Passo 3 – Fattore integrante** $e^{2t^2 - 2t}$:
$$\big(z\,e^{2t^2-2t}\big)' = (1 - 2t)\,e^{2t^2-2t} = -\frac12\big(e^{2t^2-2t}\big)' ,$$
quindi $z = -\frac12 + Ce^{2t-2t^2}$, e $z(0) = 1$ dà $C = \frac32$.

**Passo 4 – Ritorno a $x$.**
$$x(t) = 1 + \frac1z = 1 + \frac{2}{3e^{2t-2t^2} - 1} .$$

**Verifica.** $x(0) = 1 + \frac22 = 2$. ✓ La soluzione esiste finché $3e^{2t - 2t^2}\ne1$, cioè finché $2t^2 - 2t < \ln3$.

</details>

---

### Esercizio 21 ⭐⭐ Un'equazione omogenea

Risolvere $x' = \dfrac{x^2 - t^2}{2tx}$, $x(1) = 1$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – È omogenea:** numeratore e denominatore hanno grado $2$. Con $z = x/t$, cioè $x = tz$ e $x' = z + tz'$:
$$z + tz' = \frac{z^2 - 1}{2z}\ \Longrightarrow\ tz' = -\frac{z^2 + 1}{2z} .$$

**Passo 2 – Separo.** $\dfrac{2z\,z'}{z^2 + 1} = -\dfrac1t$, quindi $\ln(1 + z^2) = -\ln\abs t + c$. Con $z(1) = 1$: $c = \ln2$, e
$$1 + z^2 = \frac2t\ \Longrightarrow\ z = \sqrt{\frac2t - 1} .$$

**Passo 3 – Ritorno a $x$.**
$$x(t) = t\sqrt{\frac2t - 1} = \sqrt{2t - t^2}, \qquad t\in(0,2).$$

**Verifica.** Le orbite $x^2 + t^2 = 2t$ sono la circonferenza di centro $(1,0)$ e raggio $1$; agli estremi $t = 0, 2$ la soluzione arriva a $x = 0$, dove l'equazione è singolare. ✓

</details>

---

### Esercizio 22 ⭐⭐ Forme esatte e fattore integrante

Risolvere (a) $(x + 3y)\dd x + (3x + y)\dd y = 0$; (b) $(2y + x)\dd x + (x^2 - 1)\dd y = 0$.

> [!PREREQ]
> [Forme esatte e fattori integranti](/equazioni-differenziali/basi-teoria.md#a4-riccati-forme-esatte-e-fattori-integranti).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** $M_y = 3 = N_x$: esatta. $U = \int(x + 3y)\dd x + h(y) = \frac{x^2}{2} + 3xy + h(y)$, e $U_y = 3x + h' = 3x + y$ dà $h = \frac{y^2}{2}$. Soluzioni:
$$\frac{x^2}{2} + 3xy + \frac{y^2}{2} = c .$$

**(b)** $M_y = 2\ne2x = N_x$. Poiché $\frac{M_y - N_x}{N} = \frac{2(1 - x)}{(x - 1)(x + 1)} = -\frac{2}{x + 1}$ dipende solo da $x$, si prende $\mu = \frac{1}{(x + 1)^2}$. La forma $\frac{2y + x}{(x+1)^2}\dd x + \frac{x - 1}{x + 1}\dd y$ è esatta:
- $U = y\,\frac{x - 1}{x + 1} + g(x)$ (integrando in $y$);
- $U_x = \frac{2y}{(x + 1)^2} + g'(x)$ deve valere $\frac{2y + x}{(x + 1)^2}$, quindi $g' = \frac{x}{(x+1)^2} = \frac{1}{x + 1} - \frac{1}{(x + 1)^2}$ e $g = \ln\abs{x + 1} + \frac{1}{x + 1}$.

$$y\,\frac{x - 1}{x + 1} + \ln\abs{x + 1} + \frac{1}{x + 1} = c, \qquad\text{equivalentemente}\quad y + \frac{1 - 2y}{x + 1} + \ln\abs{x + 1} = c .$$

> [!NOTE]
> Gli appunti trovano $\mu = -\frac{1}{(x+1)^2}$: anche quello funziona (un fattore integrante si può moltiplicare per una costante), ma il segno viene da un errore di calcolo.

</details>

---

### Esercizio 23 ⭐⭐ Due sistemi non omogenei

Risolvere (a) $x' = 2x + 6y + e^t$, $y' = x + 3y - e^t$; (b) $x' = x + 2y + 2t$, $y' = 3y + t^2$.

> [!PREREQ]
> [Esponenziale di matrice](/equazioni-differenziali/basi-teoria.md#_8-esponenziale-di-matrice), [variazione delle costanti](/equazioni-differenziali/basi-teoria.md#_9-variazione-delle-costanti).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a) Omogeneo.** $A = \begin{pmatrix}2&6\\1&3\end{pmatrix}$ ha $\operatorname{tr} = 5$, $\det = 0$: autovalori $5$ e $0$, con autovettori $(2,1)$ e $(-3,1)$.

**(a) Particolare.** Cerco $(Ae^t, Be^t)$: $A = 2A + 6B + 1$ e $B = A + 3B - 1$, cioè $A + 6B = -1$ e $A + 2B = 1$. Quindi $B = -\frac12$, $A = 2$:
$$\begin{pmatrix}x\\y\end{pmatrix} = c_1\begin{pmatrix}-3\\1\end{pmatrix} + c_2e^{5t}\begin{pmatrix}2\\1\end{pmatrix} + e^t\begin{pmatrix}2\\-1/2\end{pmatrix} .$$

**(b) Omogeneo.** $A = \begin{pmatrix}1&2\\0&3\end{pmatrix}$ triangolare: autovalori $1, 3$ con autovettori $(1,0)$ e $(1,1)$.

**(b) Particolare.** Cerco polinomi di grado $2$, $x_p = A_1t^2 + B_1t + C_1$ e $y_p = F_1t^2 + G_1t + H_1$. Confrontando i coefficienti:
$$x_p = \frac23t^2 - \frac29t - \frac{2}{27}, \qquad y_p = -\frac13t^2 - \frac29t - \frac{2}{27} .$$
Soluzione generale: $x = c_1e^t + c_2e^{3t} + x_p$, $y = c_2e^{3t} + y_p$.

**Verifica (b).** Seconda equazione: $y_p' = -\frac23t - \frac29$ e $3y_p + t^2 = -\frac23t - \frac29$. ✓

</details>

---

### Esercizio 24 ⭐⭐⭐ Un blocco di Jordan in dimensione 3

Sia $A = \begin{pmatrix}3&11&5\\-1&-1&-1\\2&0&1\end{pmatrix}$.
1. Trovare un sistema fondamentale di soluzioni di $X' = AX$.
2. Il flusso è iperbolico? Cosa fa $\norm{X(t)}$ con dato $v_1$ (autovettore di $-1$)? E con dato un autovettore generalizzato di $2$?

> [!PREREQ]
> [Autovettori generalizzati e stabilità](/equazioni-differenziali/basi-teoria.md#a5-sistemi-lineari-a-coefficienti-costanti-struttura-e-stabilità).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Autovalori.** $\sigma(A) = \{-1, 2\}$ con $m_a(-1) = 1$, $m_a(2) = 2$.

**Passo 2 – Autovettori.** Per $-1$: $v_1 = (-11, -1, 11)$. Per $2$: $\operatorname{rk}(A - 2I) = 2$, quindi $m_g(2) = 1$ e $A$ **non** è diagonalizzabile; autovettore $v_2 = (1, -1, 2)$.

**Passo 3 – Catena.** Risolvo $(A - 2I)v_3 = v_2$: $v_3 = (1, 0, 0)$ va bene.

**Passo 4 – Soluzioni.** Poiché $e^{tA}v_3 = e^{2t}\big(v_3 + t(A - 2I)v_3\big) = e^{2t}(v_3 + tv_2)$:
$$u_1 = e^{-t}v_1, \qquad u_2 = e^{2t}v_2, \qquad u_3 = e^{2t}(v_3 + t\,v_2) .$$
Sono indipendenti (lo sono in $t = 0$).

**Passo 5 – Domande.** Il flusso è **iperbolico** (nessun autovalore ha parte reale nulla). Con dato $v_1$: $\norm{X(t)} = e^{-t}\norm{v_1}\to0$, **non** a $+\infty$. Con dato $v_3$: $\norm{X(t)}\ge e^{2t}\big(t\norm{v_2} - \norm{v_3}\big)\to+\infty$.

</details>

---

### Esercizio 25 ⭐⭐ Un piano di soluzioni che vanno a zero

Sia $A = \begin{pmatrix}0&-1&0\\1&-2&-4\\1&1&1\end{pmatrix}$. Trovare un sottospazio di dimensione $2$ di dati iniziali le cui soluzioni tendono a $0$, e scrivere tali soluzioni.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Autovalori.** $\sigma(A) = \{1,\ -1 + 2i,\ -1 - 2i\}$, tutti semplici. Autovettore di $1$: $(1, -1, 1)$. Autovettore di $-1 + 2i$: $w = (-1, -1 + 2i, 1)$, con
$$\operatorname{Re}w = (-1, -1, 1), \qquad \operatorname{Im}w = (0, 2, 0) .$$

**Passo 2 – Il piano.** $E_s = \operatorname{span}\{\operatorname{Re}w, \operatorname{Im}w\}$ (parte reale della somma degli autospazi con parte reale negativa).

**Passo 3 – Soluzioni nel piano.** Parte reale e immaginaria di $e^{(-1+2i)t}w$:
$$
\begin{aligned}
u_1(t) &= e^{-t}\big(\cos(2t)\operatorname{Re}w - \sin(2t)\operatorname{Im}w\big), \\
u_2(t) &= e^{-t}\big(\sin(2t)\operatorname{Re}w + \cos(2t)\operatorname{Im}w\big).
\end{aligned}
$$
Ogni loro combinazione è una spirale che tende a $0$ come $e^{-t}$.

</details>

---

### Esercizio 26 ⭐⭐ Vero o falso sui sistemi lineari

1. Per $A = \begin{pmatrix}2&0&3\\1&2&1\\0&0&-1\end{pmatrix}$ la varietà stabile è la retta generata da $(-1, 0, 1)$.
2. Se $A = \begin{pmatrix}0&-1&0\\1&0&0\\0&0&-2\end{pmatrix}$, tutte le soluzioni di $X' = AX$ sono limitate per $t\to+\infty$.
3. Se $A = \begin{pmatrix}4&1\\1&4\end{pmatrix}$, allora $\sigma(e^{tA}) = \{e^{3t}, e^{5t}\}$.
4. Per $A = \begin{pmatrix}0&1\\0&0\end{pmatrix}$ e $B = \begin{pmatrix}0&0\\1&0\end{pmatrix}$ vale $e^{t(A+B)} = e^{tA}e^{tB}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. Vero.** $\det(A - \lambda I) = -(\lambda + 1)(\lambda - 2)^2$; l'unico autovalore negativo è $-1$, con autovettore $(-1, 0, 1)$: $E_s = \ker(A + I)$. Un dato con componente non nulla lungo $E_2$ dà una soluzione che esplode.

**2. Vero.** $\sigma(A) = \{\pm i, -2\}$; gli autovalori $\pm i$ sono semplici, quindi regolari. Per il criterio di limitatezza tutte le soluzioni sono limitate (rotazioni nel piano $xy$ e decadimento lungo $z$).

**3. Vero.** $\sigma(A) = \{3, 5\}$ e, se $Av = \lambda v$, allora $e^{tA}v = e^{\lambda t}v$.

**4. Falso.** $AB = \begin{pmatrix}1&0\\0&0\end{pmatrix}\ne\begin{pmatrix}0&0\\0&1\end{pmatrix} = BA$. Infatti $A^2 = B^2 = 0$ e
$$e^{tA}e^{tB} = \begin{pmatrix}1&t\\0&1\end{pmatrix}\begin{pmatrix}1&0\\t&1\end{pmatrix} = \begin{pmatrix}1 + t^2&t\\t&1\end{pmatrix},$$
mentre $e^{t(A+B)} = \begin{pmatrix}\cosh t&\sinh t\\\sinh t&\cosh t\end{pmatrix}$. In generale, se $e^{t(A+B)} = e^{tA}e^{tB}$ vicino a $t = 0$, confrontando i coefficienti di $t^2$ si ottiene $AB = BA$.

</details>

---

### Esercizio 27 ⭐⭐ Sei equazioni del secondo ordine

Risolvere: (a) $2x'' + x' - x = 0$; (b) $x'' + 2x' + 2x = 0$; (c) $x'' - 4x = 4t^2$; (d) $x'' - x = te^{2t}$; (e) $t^2x'' - 2x = 0$, $t > 0$; (f) $t^2x'' + 3tx' - 3x = t^2$, $t > 0$.

> [!PREREQ]
> [Coefficienti costanti, Eulero, somiglianza](/equazioni-differenziali/basi-teoria.md#a6-equazioni-lineari-del-secondo-ordine-e-teoria-di-sturm).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** $2m^2 + m - 1 = 0$: $m = -1, \frac12$. $x = c_1e^{-t} + c_2e^{t/2}$.

**(b)** $m^2 + 2m + 2 = 0$: $m = -1\pm i$. $x = e^{-t}(c_1\cos t + c_2\sin t)$.

**(c)** Omogenea: $c_1e^{2t} + c_2e^{-2t}$. Cerco $x_p = At^2 + Bt + C$: $2A - 4(At^2 + Bt + C) = 4t^2$ dà $A = -1$, $B = 0$, $C = -\frac12$. $x = c_1e^{2t} + c_2e^{-2t} - t^2 - \frac12$.

**(d)** Omogenea: $c_1e^t + c_2e^{-t}$; $2$ non è radice, quindi $x_p = (At + B)e^{2t}$. Sostituendo, $(3At + 4A + 3B)e^{2t} = te^{2t}$: $A = \frac13$, $B = -\frac49$.
$$x = c_1e^t + c_2e^{-t} + \Big(\frac t3 - \frac49\Big)e^{2t} .$$

> [!WARNING]
> **Attenzione (correzione agli appunti):** negli appunti la soluzione particolare è scritta $\frac t3 - \frac49$, senza il fattore $e^{2t}$.

**(e)** Eulero con $x = t^m$: $m(m - 1) - 2 = 0$, $m = 2, -1$. $x = c_1t^2 + \frac{c_2}{t}$.

**(f)** Omogenea: $m(m - 1) + 3m - 3 = m^2 + 2m - 3 = 0$, $m = 1, -3$. Cerco $x_p = At^2$: $2A + 6A - 3A = 5A = 1$. $x = c_1t + \frac{c_2}{t^3} + \frac{t^2}{5}$.

</details>

---

### Esercizio 28 ⭐⭐ Zeri delle soluzioni: wronskiano e Sturm

1. $\sin t$ e $t^2$ possono essere soluzioni di una stessa $x'' + p(t)x' + q(t)x = 0$ con $p, q\in C(\R)$?
2. Ogni soluzione di $x'' - \dfrac{t^2 + 9}{3t^2 + 4}\,x = 0$ ha almeno $2$ zeri?
3. Ogni soluzione di $x'' + \dfrac{t^2 + 3}{2t^2 + t + 9}\,x = 0$ ha almeno $2$ zeri?
4. La funzione $\pi\cos(2x) - e\sin(2x)$ ha esattamente uno zero in $\big(\frac{123\pi}{2}, \frac{124\pi}{2}\big)$?
5. Mostrare che $x'' + \dfrac{t^5 + 1}{t^4 + 5}\,x = 0$ è oscillatoria.

> [!PREREQ]
> [Teoria di Sturm](/equazioni-differenziali/basi-teoria.md#a6-equazioni-lineari-del-secondo-ordine-e-teoria-di-sturm), [formula di Liouville](/equazioni-differenziali/basi-teoria.md#_7-spazio-delle-soluzioni-e-wronskiano).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. No.** $W(t) = \sin t\cdot2t - t^2\cos t$ si annulla in $t = 0$ ma non è identicamente nullo (per esempio $W(\pi) = \pi^2$). Per Liouville il wronskiano di due soluzioni è sempre nullo o mai nullo.

**2. No.** $p(t) = -\frac{t^2 + 9}{3t^2 + 4} < 0$ per ogni $t$: per il confronto con $y'' = 0$, nessuna soluzione non banale ha più di uno zero.

**3. Sì.** $p(t)\to\frac12 > 0$: l'equazione è oscillatoria, e per la separazione di Sturm **tutte** le soluzioni hanno infiniti zeri.

**4. Sì.** È soluzione di $x'' + 4x = 0$, indipendente da $\sin(2x)$, i cui zeri consecutivi sono $\frac{k\pi}{2}$. Per la separazione di Sturm, tra due zeri consecutivi di $\sin(2x)$ c'è esattamente uno zero dell'altra.

**5.** $p(t) = \frac{t^5 + 1}{t^4 + 5}\to+\infty$, quindi esiste $T$ con $p(t)\ge1$ per $t\ge T$. Per il **confronto di Sturm** con $y'' + y = 0$ (soluzione $\sin t$, zeri $k\pi$), ogni soluzione si annulla in ogni intervallo $(k\pi, (k+1)\pi)$ con $k\pi\ge T$: infiniti zeri.

> [!WARNING]
> **Attenzione (correzione agli appunti):** al punto 5 gli appunti invocano l'indipendenza lineare di $\sin t$ e del coefficiente $\frac{t^5+1}{t^4+5}$, che non c'entra. Il teorema giusto è il **confronto** di Sturm tra due equazioni, con $p(t)\ge1$.

</details>

---

### Esercizio 29 ⭐⭐ Laplace: problema di Cauchy e antitrasformate

1. Risolvere con la trasformata di Laplace $x'' - 2x' + 2x = 2e^t$, $x(0) = 0$, $x'(0) = 1$.
2. Trovare l'antitrasformata di $\dfrac{1}{s^2 + 4s + 9}$ e di $\dfrac{1}{(s + 1)(s + 3)}$.

> [!PREREQ]
> [Trasformata di Laplace](/equazioni-differenziali/basi-teoria.md#a7-trasformata-di-laplace).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. Trasformo.** $s^2X - 1 - 2sX + 2X = \frac{2}{s - 1}$, quindi
$$X(s) = \frac{s + 1}{(s - 1)(s^2 - 2s + 2)} = \frac{2}{s - 1} - \frac{2s - 3}{(s - 1)^2 + 1} .$$
Scrivo $2s - 3 = 2(s - 1) - 1$ e uso la traslazione in $s$:
$$x(t) = 2e^t - 2e^t\cos t + e^t\sin t .$$

**Verifica.** $x(0) = 2 - 2 = 0$ e $x'(0) = 2 - 2 + 1 = 1$. ✓

**2a.** $s^2 + 4s + 9 = (s + 2)^2 + 5$, e $\mathcal L\{\sin(\sqrt5t)\} = \frac{\sqrt5}{s^2 + 5}$. Traslando di $-2$:
$$\mathcal L^{-1}\Big\{\frac{1}{s^2 + 4s + 9}\Big\} = \frac{1}{\sqrt5}\,e^{-2t}\sin(\sqrt5\,t) .$$

**2b.** Fratti semplici: $\frac{1}{(s+1)(s+3)} = \frac{1/2}{s + 1} - \frac{1/2}{s + 3}$, quindi l'antitrasformata è $\frac12(e^{-t} - e^{-3t})$. In alternativa è la convoluzione $e^{-t}*e^{-3t} = \int_0^te^{-\tau}e^{-3(t-\tau)}\dd\tau$, che dà lo stesso risultato.

</details>

---

### Esercizio 30 ⭐⭐⭐ Forzanti che si accendono e si spengono

1. Risolvere $x' + x = \chi_{[0,b)}(t)$, $x(0) = 0$, con $b > 0$.
2. Risolvere $y'' - 3y' + 2y = \chi_{[0,1)\cup[2,3)\cup[4,5)}(t)$, $y(0) = y'(0) = 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. Con Laplace.** $(s + 1)X = \frac{1 - e^{-bs}}{s}$. Poiché $\frac{1}{s(s+1)} = \frac1s - \frac{1}{s + 1}$ è la trasformata di $g(t) = 1 - e^{-t}$, per la regola del ritardo
$$x(t) = g(t) - H(t - b)\,g(t - b) = \begin{cases} 1 - e^{-t} & 0\le t < b, \\ (e^b - 1)\,e^{-t} & t\ge b. \end{cases}$$

**Verifica (per casi).** Su $[0,b)$ si risolve $x' + x = 1$, $x(0) = 0$; per $t\ge b$ si risolve $x' + x = 0$ con dato $x(b) = 1 - e^{-b}$, che dà $(1 - e^{-b})e^{-(t-b)} = (e^b - 1)e^{-t}$. ✓

**2.** La forzante è $\sum_{k=0}^5(-1)^kH(t - k)$. Trasformando, $(s^2 - 3s + 2)Y = \sum_{k=0}^5(-1)^k\frac{e^{-ks}}{s}$. La risposta a un gradino è
$$y_0 = \mathcal L^{-1}\Big\{\frac{1}{s(s - 1)(s - 2)}\Big\} = \frac12 - e^t + \frac{e^{2t}}{2} ,$$
e per il ritardo
$$y(t) = \sum_{k=0}^5(-1)^k\,H(t - k)\,y_0(t - k) .$$

</details>

---

### Esercizio 31 ⭐⭐⭐ Forzante periodica, sistemi e delta

1. Risolvere $x'' + 4x = f(t)$, $x(0) = x'(0) = 0$, con $f$ di periodo $2$ uguale a $1$ su $[0,1)$ e a $0$ su $[1,2)$.
2. Risolvere $x' = x + y$, $y' = x - y$ con $x(0) = 1$, $y(0) = 0$.
3. Risolvere $x' = x + y$, $y' = -y + \delta(t)$ con $x(0) = y(0) = 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1. Trasformata della forzante** (regola delle periodiche):
$$\mathcal L\{f\} = \frac{1}{1 - e^{-2s}}\cdot\frac{1 - e^{-s}}{s} = \frac{1}{s\,(1 + e^{-s})} .$$
Quindi $X = \dfrac{1}{s(s^2 + 4)(1 + e^{-s})}$. Sviluppo $\frac{1}{1 + e^{-s}} = \sum_{k\ge0}(-1)^ke^{-ks}$ e uso $\mathcal L^{-1}\big\{\frac{1}{s(s^2 + 4)}\big\} = \frac{1 - \cos(2t)}{4}$:
$$x(t) = \sum_{k\ge0}(-1)^k\,H(t - k)\,\frac{1 - \cos\big(2(t - k)\big)}{4} ,$$
una somma finita per ogni $t$.

**2.** $sX - 1 = X + Y$ e $sY = X - Y$. Dalla seconda $X = (s + 1)Y$; sostituendo, $Y = \frac{1}{s^2 - 2}$ e $X = \frac{s + 1}{s^2 - 2}$. Con $\mathcal L\{\cosh\omega t\} = \frac{s}{s^2 - \omega^2}$ e $\mathcal L\{\sinh\omega t\} = \frac{\omega}{s^2 - \omega^2}$:
$$x = \cosh(\sqrt2\,t) + \frac{\sinh(\sqrt2\,t)}{\sqrt2}, \qquad y = \frac{\sinh(\sqrt2\,t)}{\sqrt2} .$$

**3.** $sY = -Y + 1$ dà $Y = \frac{1}{s + 1}$, $y = e^{-t}$. Poi $sX = X + Y$ dà $X = \frac{1}{(s - 1)(s + 1)} = \frac{1}{s^2 - 1}$, $x = \sinh t$.

</details>
