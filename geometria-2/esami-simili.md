# 🏋️ Geometria II – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve.

---

## Parte A – Topologia generale

### Esercizio 1 ⭐ Topologia cofinita

Su $\R$ con la topologia cofinita: (a) mostra che è $T_1$ ma non di Hausdorff; (b) mostra che la successione $x_n=n$ converge a **ogni** punto.

> [!PREREQ]
> [Spazi topologici](/geometria-2/basi-teoria.md#_1-spazi-topologici-e-basi), [assiomi di separazione](/geometria-2/basi-teoria.md#_6-assiomi-di-separazione).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – $T_1$.** $\{x\}$ è finito, quindi chiuso.

**Passo 2 – Non Hausdorff.** Se $U,V$ sono aperti non vuoti, $\R\setminus U$ e $\R\setminus V$ sono finiti, quindi $\R\setminus(U\cap V)$ è finito e $U\cap V$ è infinito, in particolare non vuoto. Due punti non si separano mai.

**Passo 3 – Convergenza.** Sia $x\in\R$ e $U\ni x$ aperto. $\R\setminus U$ è finito, quindi contiene solo finiti termini $x_n=n$: definitivamente $x_n\in U$. Dunque $x_n\to x$ per ogni $x$.

> [!TIP]
> **Intuizione:** il limite è unico proprio negli spazi di Hausdorff; qui l'unicità salta in modo spettacolare.

</details>

---

### Esercizio 2 ⭐ Interno, chiusura e frontiera

In $\R$ euclideo calcola interno, chiusura e frontiera di $A=(0,1)\cup\{2\}$ e di $\Q$.

> [!PREREQ]
> [Chiusura e interno](/geometria-2/basi-teoria.md#_2-chiusura-interno-sottospazi).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Insieme $A$.**
- $\mathring A=(0,1)$: il punto $2$ non ha intorni contenuti in $A$.
- $\overline A=[0,1]\cup\{2\}$: $0$ e $1$ sono limiti di punti di $A$.
- $\partial A=\{0,1,2\}$.

**Insieme $\Q$.**
- $\mathring{\Q}=\emptyset$: ogni intervallo contiene irrazionali.
- $\overline{\Q}=\R$: ogni intervallo contiene razionali ($\Q$ è denso).
- $\partial\Q=\R$.

</details>

---

### Esercizio 3 ⭐⭐ Il quoziente di un intervallo è la circonferenza

Dimostra che $[0,1]/(0\sim1)$ è omeomorfo a $S^1$.

> [!PREREQ]
> [Topologia quoziente](/geometria-2/basi-teoria.md#_5-topologia-quoziente), [lemma dell'applicazione chiusa](/geometria-2/basi-teoria.md#_7-compattezza).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Mappa.** $f:[0,1]\to S^1$, $f(t)=(\cos2\pi t,\sin2\pi t)$ è continua e suriettiva.

**Passo 2 – Compatibilità.** $f(s)=f(t)$ se e solo se $s=t$ oppure $\{s,t\}=\{0,1\}$: esattamente la relazione $\sim$. Quindi $f$ induce $\bar f:[0,1]/\!\sim\;\to S^1$ **biiettiva** e continua (proprietà universale del quoziente).

**Passo 3 – Omeomorfismo.** $[0,1]/\!\sim$ è compatto (immagine continua di $[0,1]$ tramite la proiezione) e $S^1\subset\R^2$ è di Hausdorff. Per il lemma dell'applicazione chiusa $\bar f$ è un omeomorfismo. ∎

> [!TIP]
> **Strategia di attacco:** è lo schema standard per **ogni** quoziente: mappa continua e suriettiva che identifica esattamente le classi, poi "compatto in Hausdorff". Funziona uguale per toro, cilindro, $D^n/\partial D^n\cong S^n$.

</details>

---

### Esercizio 4 ⭐⭐ Spazi non omeomorfi

Dimostra che: (a) $[0,1)$ e $S^1$ non sono omeomorfi; (b) $\R$ e $\R^2$ non sono omeomorfi; (c) $S^1$ e $[0,1]$ non sono omeomorfi.

> [!PREREQ]
> [Compattezza](/geometria-2/basi-teoria.md#_7-compattezza), [connessione](/geometria-2/basi-teoria.md#_8-connessione-e-connessione-per-archi).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** $S^1$ è compatto (chiuso e limitato in $\R^2$), $[0,1)$ no (non è chiuso in $\R$). La compattezza è un invariante.

**(b)** Se $h:\R\to\R^2$ fosse un omeomorfismo, restringendo si avrebbe un omeomorfismo $\R\setminus\{0\}\to\R^2\setminus\{h(0)\}$. Ma il primo è sconnesso e il secondo è connesso per archi (si gira attorno al punto tolto).

**(c)** Entrambi compatti e connessi: serve un altro invariante. Togliendo un punto interno a $[0,1]$ si ottiene uno spazio sconnesso; togliendo **qualsiasi** punto a $S^1$ si ottiene un arco, connesso. Un omeomorfismo $h:[0,1]\to S^1$ porterebbe $[0,1]\setminus\{\frac12\}$ in $S^1\setminus\{h(\frac12)\}$: contraddizione.

</details>

---

### Esercizio 5 ⭐⭐ Gruppi di matrici

Mostra che il gruppo ortogonale $O(n)$ è compatto e non connesso, e che $GL_n(\R)$ non è né compatto né connesso.

> [!PREREQ]
> [Compattezza](/geometria-2/basi-teoria.md#_7-compattezza), [connessione](/geometria-2/basi-teoria.md#_8-connessione-e-connessione-per-archi).

<details>
<summary>💡 Suggerimento</summary>

Identifica le matrici $n\times n$ con $\R^{n^2}$ e usa Heine–Borel. Per la connessione usa il determinante come funzione continua.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – $O(n)$ chiuso.** $O(n)=\{A:A^{\mathsf T}A=I\}$ è controimmagine del chiuso $\{I\}$ tramite la mappa continua $A\mapsto A^{\mathsf T}A$.

**Passo 2 – $O(n)$ limitato.** Le colonne sono versori, quindi $\sum_{ij}a_{ij}^2=n$. Per Heine–Borel $O(n)$ è compatto.

**Passo 3 – $O(n)$ non connesso.** $\det:O(n)\to\{\pm1\}$ è continua e suriettiva. Se $O(n)$ fosse connesso, la sua immagine sarebbe connessa, ma $\{\pm1\}$ non lo è.

**Passo 4 – $GL_n(\R)$.** Non è limitato ($tI\in GL_n$ per ogni $t\neq0$), quindi non è compatto. $\det:GL_n\to\R\setminus\{0\}$ è continua e suriettiva su uno spazio sconnesso, quindi $GL_n$ non è connesso.

> [!NOTE]
> Si dimostra che le componenti sono esattamente due in entrambi i casi: $\det>0$ e $\det<0$.

</details>

---

### Esercizio 6 ⭐ Una contrazione

Dimostra che l'equazione $\cos x=x$ ha un'unica soluzione in $[0,1]$ e che l'iterazione $x_{n+1}=\cos x_n$ converge a essa per ogni $x_0\in[0,1]$.

> [!PREREQ]
> [Teorema delle contrazioni](/geometria-2/basi-teoria.md#_9-spazi-metrici-e-completezza).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Lo spazio.** $[0,1]$ è chiuso in $\R$, quindi completo.

**Passo 2 – Invarianza.** Per $x\in[0,1]$, $\cos x\in[\cos1,1]\subset[0,1]$.

**Passo 3 – Contrazione.** Per Lagrange, $\abs{\cos x-\cos y}\le\max_{[0,1]}\abs{\sin}\cdot\abs{x-y}=\sin1\cdot\abs{x-y}$ e $\sin1\approx0{,}84<1$.

**Passo 4 – Conclusione.** Il teorema di Banach–Caccioppoli dà esistenza, unicità e convergenza dell'iterazione (il punto fisso vale circa $0{,}739$).

</details>

---

## Parte B – Topologia algebrica

### Esercizio 7 ⭐⭐ Gruppi fondamentali per retrazione

Calcola il gruppo fondamentale di: (a) $\R^3$ meno una retta; (b) $\R^2$ meno due punti; (c) il cilindro $S^1\times[0,1]$.

> [!PREREQ]
> [Omotopia](/geometria-2/basi-teoria.md#_10-omotopia-e-spazi-contraibili), [gruppo di $S^1$](/geometria-2/basi-teoria.md#_13-gruppo-fondamentale-della-circonferenza), [van Kampen](/geometria-2/basi-teoria.md#_15-teorema-di-seifert-e-van-kampen).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** Togliendo l'asse $z$, la mappa $H\big((x,y,z),t\big)=\Big((1-t)+\tfrac{t}{\sqrt{x^2+y^2}}\Big)(x,y,0)+(1-t)(0,0,z)$ deforma lo spazio sulla circonferenza unitaria del piano $z=0$. Quindi $\pi_1\cong\Z$.

**(b)** $\R^2\setminus\{p,q\}$ si retrae per deformazione su una **figura otto** (due circonferenze attaccate in un punto, ciascuna attorno a un buco). Per van Kampen, con $U$, $V$ intorni delle due circonferenze e $U\cap V$ contraibile:
$$
\pi_1\cong\Z*\Z=F_2,
$$
il gruppo libero su due generatori, **non abeliano**.

**(c)** Il cilindro si retrae su $S^1\times\{0\}$, quindi $\pi_1\cong\Z$.

> [!WARNING]
> **Attenzione:** l'errore più comune in (b) è rispondere $\Z\times\Z$. I due lacci attorno ai buchi non commutano: girare prima attorno a $p$ e poi attorno a $q$ non è omotopo al percorso inverso.

</details>

---

### Esercizio 8 ⭐⭐ Il piano proiettivo

Usando il rivestimento $S^2\to\R P^2$, calcola $\pi_1(\R P^2)$.

> [!PREREQ]
> [Rivestimenti](/geometria-2/basi-teoria.md#_12-rivestimenti-e-sollevamenti).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il rivestimento.** $p:S^2\to\R P^2$ identifica $x$ con $-x$. Ogni punto ha un intorno (una piccola calotta e la sua antipodale) ben ricoperto: è un rivestimento a **due fogli**.

**Passo 2 – Monodromia.** $S^2$ è semplicemente connessa (van Kampen), quindi la monodromia è una biiezione tra $\pi_1(\R P^2)$ e la fibra $\{x_0,-x_0\}$: il gruppo ha **due elementi**.

**Passo 3 – Conclusione.** L'unico gruppo di ordine $2$ è $\Z/2\Z$. Il generatore è l'immagine di un semicerchio massimo da $x_0$ a $-x_0$: un laccio non banale il cui quadrato è banale.

</details>

---

### Esercizio 9 ⭐⭐⭐ Il nastro di Möbius non si retrae sul bordo

Sia $M$ il nastro di Möbius e $\partial M\cong S^1$ il suo bordo. Dimostra che non esiste una retrazione $M\to\partial M$.

> [!PREREQ]
> [Gruppo fondamentale e retratti](/geometria-2/basi-teoria.md#_11-gruppo-fondamentale), [applicazioni](/geometria-2/basi-teoria.md#_14-applicazioni-brouwer-e-teorema-fondamentale-dellalgebra).

<details>
<summary>💡 Suggerimento</summary>

$M$ si retrae per deformazione sulla circonferenza centrale. Quante volte il bordo gira attorno alla circonferenza centrale?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – $\pi_1(M)$.** $M$ si retrae per deformazione sulla sua circonferenza centrale $C$, quindi $\pi_1(M)\cong\pi_1(C)\cong\Z$.

**Passo 2 – Il bordo.** Il bordo di $M$ è una sola circonferenza che percorre il nastro **due volte** prima di chiudersi. Quindi, con la retrazione su $C$, il generatore di $\pi_1(\partial M)$ va in $2$ volte il generatore di $\pi_1(C)$:
$$
i_*:\Z\to\Z,\qquad n\mapsto2n .
$$

**Passo 3 – Contraddizione.** Se $r:M\to\partial M$ fosse una retrazione, $r\circ i=\mathrm{id}_{\partial M}$ darebbe $r_*\circ i_*=\mathrm{id}_\Z$. Ma $r_*:\Z\to\Z$ è un omomorfismo, quindi $r_*(n)=kn$ per qualche $k$, e $r_*(i_*(1))=2k\neq1$. ∎

</details>

---

### Esercizio 10 ⭐⭐ Superfici dai poligoni

Usando le presentazioni del mattoncino 15, mostra che il toro, il piano proiettivo e la sfera sono a due a due non omeomorfi.

> [!PREREQ]
> [Seifert–van Kampen](/geometria-2/basi-teoria.md#_15-teorema-di-seifert-e-van-kampen).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Gruppi.** $\pi_1(S^2)=\{1\}$, $\pi_1(\R P^2)=\langle a\mid a^2\rangle\cong\Z/2\Z$, $\pi_1(T^2)=\langle a,b\mid aba^{-1}b^{-1}\rangle\cong\Z^2$.

**Passo 2 – Confronto.** I tre gruppi hanno cardinalità $1$, $2$ e infinita: non sono isomorfi.

**Passo 3 – Conclusione.** Il gruppo fondamentale è un invariante topologico (funtorialità: un omeomorfismo induce un isomorfismo), quindi le tre superfici sono distinte.

</details>

---

## Parte C – Curve e superfici

### Esercizio 11 ⭐⭐ Curvatura e torsione dell'elica

Calcola $\kappa$ e $\tau$ per $\gamma(t)=(a\cos t,\,a\sin t,\,bt)$, $a>0$.

> [!PREREQ]
> [Curve nello spazio](/geometria-2/basi-teoria.md#_16-curve-nello-spazio).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Derivate.**
$$
\begin{aligned}
\gamma'&=(-a\sin t,\ a\cos t,\ b),\\
\gamma''&=(-a\cos t,\ -a\sin t,\ 0),\\
\gamma'''&=(a\sin t,\ -a\cos t,\ 0).
\end{aligned}
$$

**Passo 2 – Prodotto vettoriale.**
$$
\gamma'\times\gamma''=(ab\sin t,\ -ab\cos t,\ a^2),\qquad
\abs{\gamma'\times\gamma''}=a\sqrt{a^2+b^2}.
$$

**Passo 3 – Curvatura.** $\abs{\gamma'}=\sqrt{a^2+b^2}$, quindi
$$
\kappa=\frac{a\sqrt{a^2+b^2}}{(a^2+b^2)^{3/2}}=\frac{a}{a^2+b^2}.
$$

**Passo 4 – Torsione.** $(\gamma'\times\gamma'')\cdot\gamma'''=a^2b\sin^2t+a^2b\cos^2t=a^2b$, quindi
$$
\tau=\frac{a^2b}{a^2(a^2+b^2)}=\frac{b}{a^2+b^2}.
$$

**Controlli:** $b=0$ dà la circonferenza ($\kappa=1/a$, $\tau=0$, curva piana). ✓

</details>

---

### Esercizio 12 ⭐ Curvatura di un grafico nell'origine

Calcola $K$ e $H$ nell'origine per $z=x^2+y^2$ e per $z=x^2-y^2$.

> [!PREREQ]
> [Superfici e curvatura di Gauss](/geometria-2/basi-teoria.md#_17-superfici-e-curvatura-di-gauss).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Grafico $z=f(x,y)$ con $\nabla f(0)=0$.** Con $\mathbf x=(u,v,f)$: nell'origine $E=G=1$, $F=0$, $\mathbf n=(0,0,1)$ e
$$
L=f_{xx},\quad M=f_{xy},\quad N=f_{yy}.
$$
Quindi $K=\det\nabla^2f(0)$ e $H=\frac12\operatorname{tr}\nabla^2f(0)$.

**Passo 2 – Paraboloide ellittico.** $\nabla^2f=\operatorname{diag}(2,2)$: $K=4$, $H=2$. Punto ellittico.

**Passo 3 – Sella.** $\nabla^2f=\operatorname{diag}(2,-2)$: $K=-4$, $H=0$. Punto iperbolico (e l'origine è un punto di curvatura media nulla).

</details>

---

### Esercizio 13 ⭐⭐⭐ Curvatura del toro e Gauss–Bonnet

Il toro è parametrizzato da
$$
\mathbf x(u,v)=\big((R+r\cos v)\cos u,\ (R+r\cos v)\sin u,\ r\sin v\big),\quad 0<r<R .
$$
Calcola $K$, individua i punti ellittici e iperbolici, e verifica Gauss–Bonnet.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Prima forma.** Con $\rho=R+r\cos v$:
$$
E=\rho^2,\qquad F=0,\qquad G=r^2 .
$$

**Passo 2 – Seconda forma** (con la normale verso l'esterno, il segno globale non cambia $K$):
$$
L=-\rho\cos v,\qquad M=0,\qquad N=-r .
$$

**Passo 3 – Curvatura.**
$$
K=\frac{LN-M^2}{EG-F^2}=\frac{r\rho\cos v}{r^2\rho^2}=\frac{\cos v}{r\,(R+r\cos v)} .
$$
Calcolo verificato con SymPy.

**Passo 4 – Segno.** $K>0$ per $\abs v<\frac\pi2$ (parte esterna, come una sfera), $K<0$ per $\abs v>\frac\pi2$ (parte interna, a sella), $K=0$ sui due paralleli $v=\pm\frac\pi2$ in alto e in basso.

**Passo 5 – Gauss–Bonnet.** $\mathrm dA=\sqrt{EG}\dd u\dd v=r\rho\dd u\dd v$, quindi
$$
\int_{T^2}K\dd A=\int_0^{2\pi}\!\!\int_0^{2\pi}\cos v\dd u\dd v=0=2\pi\chi(T^2),
$$
coerente con $\chi(T^2)=2-2\cdot1=0$. ✓

</details>
