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
