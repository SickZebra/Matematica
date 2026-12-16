# 🏋️ Fisica matematica – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve.

---

## Parte A – Meccanica hamiltoniana

### Esercizio 1 ⭐ Hamiltoniana di una forza centrale

Per $L=\frac m2(\dot r^2+r^2\dot\theta^2)-V(r)$ calcola l'hamiltoniana, scrivi le equazioni di Hamilton e trova due integrali primi.

> [!PREREQ]
> [Trasformata di Legendre](/fisica-matematica/basi-teoria.md#_3-trasformata-di-legendre), [equazioni di Hamilton](/fisica-matematica/basi-teoria.md#_4-equazioni-di-hamilton).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Momenti.** $p_r=m\dot r$, $p_\theta=mr^2\dot\theta$, quindi $\dot r=p_r/m$ e $\dot\theta=p_\theta/(mr^2)$.

**Passo 2 – Legendre.** La parte cinetica è quadratica, quindi $H=T+V$ espressa nei momenti:
$$
H=\frac{p_r^2}{2m}+\frac{p_\theta^2}{2mr^2}+V(r).
$$

**Passo 3 – Equazioni.**
$$
\begin{aligned}
\dot r&=\frac{p_r}{m}, &\dot p_r&=\frac{p_\theta^2}{mr^3}-V'(r),\\
\dot\theta&=\frac{p_\theta}{mr^2}, &\dot p_\theta&=0 .
\end{aligned}
$$

**Passo 4 – Integrali primi.** $H$ (non dipende dal tempo) e $p_\theta$ ($\theta$ è ciclica). Il termine $\frac{p_\theta^2}{2mr^2}$ è il **potenziale centrifugo**: con $p_\theta$ fissato il problema si riduce a un grado di libertà.

</details>

---

### Esercizio 2 ⭐⭐ Parentesi di Poisson del momento angolare

Con $\mathbf L=\mathbf q\times\mathbf p$ in $\R^3$, verifica che $\{L_x,L_y\}=L_z$ e che $\{L^2,L_z\}=0$.

> [!PREREQ]
> [Parentesi di Poisson](/fisica-matematica/basi-teoria.md#_5-parentesi-di-poisson-e-integrali-primi).

<details>
<summary>💡 Suggerimento</summary>

Usa la bilinearità, la regola di Leibniz e le parentesi fondamentali $\{q_i,p_j\}=\delta_{ij}$, invece di scrivere tutte le derivate.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Scrittura.** $L_x=yp_z-zp_y$, $L_y=zp_x-xp_z$, $L_z=xp_y-yp_x$.

**Passo 2 – Espansione.** Delle quattro parentesi tra i monomi sopravvivono solo quelle con una coppia coniugata $(z,p_z)$:
$$
\begin{aligned}
\{L_x,L_y\}&=\{yp_z,zp_x\}+\{zp_y,xp_z\}\\
&=y\,p_x\{p_z,z\}+x\,p_y\{z,p_z\}\\
&=-yp_x+xp_y=L_z .
\end{aligned}
$$

**Passo 3 – $L^2$.** Per ciclicità $\{L_y,L_z\}=L_x$ e $\{L_z,L_x\}=L_y$. Con Leibniz:
$$
\begin{aligned}
\{L_x^2,L_z\}&=2L_x\{L_x,L_z\}=-2L_xL_y,\\
\{L_y^2,L_z\}&=2L_y\{L_y,L_z\}=2L_yL_x,
\end{aligned}
$$
e $\{L_z^2,L_z\}=0$. Sommando: $\{L^2,L_z\}=0$. ✓ (Verificato anche simbolicamente.)

</details>

---

### Esercizio 3 ⭐⭐ Verifica di canonicità

Mostra che la trasformazione
$$
Q=\ln\big(1+\sqrt q\cos p\big),\qquad P=2\big(1+\sqrt q\cos p\big)\sqrt q\sin p
$$
è canonica.

> [!PREREQ]
> [Trasformazioni canoniche](/fisica-matematica/basi-teoria.md#_7-trasformazioni-canoniche).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

Con un grado di libertà basta verificare $\{Q,P\}=1$. Pongo $w=1+\sqrt q\cos p$.

**Passo 1 – Derivate di $Q$.**
$$
Q_q=\frac{\cos p}{2\sqrt q\,w},\qquad Q_p=-\frac{\sqrt q\sin p}{w}.
$$

**Passo 2 – Derivate di $P=2w\sqrt q\sin p$.**
$$
\begin{aligned}
P_q&=\sin p\cos p+\frac{w\sin p}{\sqrt q},\\
P_p&=-2q\sin^2p+2w\sqrt q\cos p .
\end{aligned}
$$

**Passo 3 – Parentesi.**
$$
\begin{aligned}
Q_qP_p&=-\frac{\sqrt q\sin^2p\cos p}{w}+\cos^2p,\\
Q_pP_q&=-\frac{\sqrt q\sin^2p\cos p}{w}-\sin^2p .
\end{aligned}
$$
Sottraendo: $\{Q,P\}=\cos^2p+\sin^2p=1$. ✓

</details>

---

### Esercizio 4 ⭐⭐⭐ Oscillatore armonico con una funzione generatrice

Considera $F_1(q,Q)=\dfrac{m\omega}{2}\,q^2\cot Q$. Ricava la trasformazione canonica generata e la nuova hamiltoniana dell'oscillatore $H=\frac{p^2}{2m}+\frac{m\omega^2q^2}{2}$. Risolvi il moto.

> [!PREREQ]
> [Funzioni generatrici](/fisica-matematica/basi-teoria.md#_8-funzioni-generatrici).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Relazioni del tipo $F_1$.**
$$
p=\frac{\partial F_1}{\partial q}=m\omega q\cot Q,\qquad
P=-\frac{\partial F_1}{\partial Q}=\frac{m\omega q^2}{2\sin^2Q}.
$$

**Passo 2 – Inversione.**
$$
q=\sqrt{\frac{2P}{m\omega}}\,\sin Q,\qquad p=\sqrt{2m\omega P}\,\cos Q .
$$

**Passo 3 – Nuova hamiltoniana.** $F_1$ non dipende dal tempo, quindi $K=H$:
$$
K=\frac{2m\omega P\cos^2Q}{2m}+\frac{m\omega^2}{2}\cdot\frac{2P}{m\omega}\sin^2Q=\omega P .
$$

**Passo 4 – Moto.** $\dot P=0$ e $\dot Q=\omega$, quindi $P=E/\omega$ e $Q=\omega t+\varphi_0$:
$$
q(t)=\sqrt{\frac{2E}{m\omega^2}}\,\sin(\omega t+\varphi_0).
$$
$(Q,P)$ sono proprio le variabili angolo-azione dell'oscillatore.

</details>

---

### Esercizio 5 ⭐⭐ Hamilton–Jacobi per la caduta libera

Risolvi con il metodo di Hamilton–Jacobi il moto di $H=\dfrac{p^2}{2m}+mgq$.

> [!PREREQ]
> [Equazione di Hamilton e Jacobi](/fisica-matematica/basi-teoria.md#_9-equazione-di-hamilton-e-jacobi).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Separazione del tempo.** $S=W(q)-Et$ con
$$
\frac{1}{2m}W'(q)^2+mgq=E
\;\Longrightarrow\;
W'(q)=\sqrt{2m(E-mgq)} .
$$

**Passo 2 – Integrazione.**
$$
W(q)=-\frac{1}{3m^2g}\big(2m(E-mgq)\big)^{3/2}.
$$

**Passo 3 – Equazione del moto** $\partial S/\partial E=\beta$:
$$
-\frac{1}{mg}\sqrt{2m(E-mgq)}-t=\beta .
$$

**Passo 4 – Risoluzione in $q$.** Elevando al quadrato:
$$
q(t)=\frac{E}{mg}-\frac g2\,(t+\beta)^2 .
$$
È la parabola attesa ($\ddot q=-g$), con quota massima $E/(mg)$ raggiunta a $t=-\beta$.

</details>

---

### Esercizio 6 ⭐ Variabile d'azione del pendolo nelle piccole oscillazioni

Per $H=\frac{p^2}{2m\ell^2}-mg\ell\cos\theta$, approssima vicino a $\theta=0$ e calcola l'azione $I(E)$ e il periodo.

> [!PREREQ]
> [Variabili azione-angolo](/fisica-matematica/basi-teoria.md#_10-variabili-azione-angolo-e-integrabilità).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Approssimazione.** Con $\cos\theta\approx1-\theta^2/2$ e misurando l'energia dal fondo:
$$
H\approx\frac{p^2}{2m\ell^2}+\frac{mg\ell}{2}\theta^2 .
$$
È un oscillatore con "massa" $M=m\ell^2$ e $\omega=\sqrt{g/\ell}$.

**Passo 2 – Area dell'ellisse.** Semiassi $\sqrt{2ME}$ e $\sqrt{2E/(M\omega^2)}$, area $2\pi E/\omega$, quindi
$$
I=\frac{E}{\omega},\qquad T=2\pi\frac{\mathrm dI}{\mathrm dE}=\frac{2\pi}{\omega}=2\pi\sqrt{\frac\ell g}.
$$

> [!TIP]
> **Intuizione:** per ampiezze grandi l'orbita non è più un'ellisse, $I(E)$ cresce più che linearmente e il periodo **aumenta**: il pendolo non è isocrono.

</details>

---

### Esercizio 7 ⭐⭐ Modi normali di due masse e tre molle

Due masse uguali $m$ sono collegate tra loro e a due pareti fisse da tre molle uguali di costante $k$, su una retta. Trova frequenze proprie e modi normali.

> [!PREREQ]
> [Piccole oscillazioni](/fisica-matematica/basi-teoria.md#_11-stabilità-e-piccole-oscillazioni).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Lagrangiana.** Con $x_1,x_2$ spostamenti dall'equilibrio:
$$
L=\frac m2(\dot x_1^2+\dot x_2^2)-\frac k2\big(x_1^2+(x_2-x_1)^2+x_2^2\big).
$$

**Passo 2 – Matrici.**
$$
A=mI,\qquad B=k\begin{pmatrix}2&-1\\-1&2\end{pmatrix}.
$$

**Passo 3 – Autovalori.** $\det(B-\omega^2A)=(2k-m\omega^2)^2-k^2=0$:
$$
\omega_1=\sqrt{\frac km},\qquad \omega_2=\sqrt{\frac{3k}{m}}.
$$

**Passo 4 – Modi.**
- $\omega_1$: $u_1=(1,1)$, le masse oscillano **in fase** e la molla centrale non si deforma.
- $\omega_2$: $u_2=(1,-1)$, oscillano **in controfase**.

</details>

---

### Esercizio 8 ⭐⭐⭐ Anello rotante (biforcazione)

Una perlina di massa $m$ scorre senza attrito su un anello di raggio $R$ in un piano verticale, che ruota con velocità angolare costante $\omega$ attorno al diametro verticale. Con $\theta$ angolo dal punto più basso, studia equilibri e stabilità al variare di $\omega$.

> [!PREREQ]
> [Lagrange–Dirichlet](/fisica-matematica/basi-teoria.md#_11-stabilità-e-piccole-oscillazioni).

<details>
<summary>💡 Suggerimento</summary>

La lagrangiana non dipende dal tempo: si comporta come un sistema con potenziale efficace che include il termine centrifugo.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Lagrangiana.** La velocità ha una componente lungo l'anello ($R\dot\theta$) e una dovuta alla rotazione ($\omega R\sin\theta$):
$$
L=\frac{mR^2}{2}\big(\dot\theta^2+\omega^2\sin^2\theta\big)+mgR\cos\theta .
$$
Quindi $L=T_2-V_{\text{eff}}$ con
$$
V_{\text{eff}}(\theta)=-mgR\cos\theta-\frac{mR^2\omega^2}{2}\sin^2\theta .
$$

**Passo 2 – Equilibri.**
$$
V_{\text{eff}}'(\theta)=mR\sin\theta\,\big(g-R\omega^2\cos\theta\big)=0 .
$$
Sempre $\theta=0$ e $\theta=\pi$; in più $\cos\theta^*=\dfrac{g}{R\omega^2}$ quando $\omega^2>g/R$.

**Passo 3 – Stabilità.**
$$
V_{\text{eff}}''(0)=mR\,(g-R\omega^2).
$$
- $\omega^2<g/R$: $\theta=0$ è un minimo, stabile, con piccole oscillazioni di pulsazione $\sqrt{g/R-\omega^2}$.
- $\omega^2>g/R$: $\theta=0$ diventa instabile, e in $\pm\theta^*$ si ha $V_{\text{eff}}''=mR^2\omega^2\sin^2\theta^*>0$: stabili.
- $\theta=\pi$ è sempre instabile.

È una **biforcazione a forcone** in $\omega_c=\sqrt{g/R}$.

</details>

---

## Parte B – EDP

### Esercizio 9 ⭐⭐ Corda pizzicata

Una corda di lunghezza $\pi$ con estremi fissi e $c=1$ viene sollevata nel punto medio fino a quota $h$ (profilo triangolare) e lasciata da ferma. Trova $u(x,t)$.

> [!PREREQ]
> [Equazione delle onde](/fisica-matematica/basi-teoria.md#_12-equazione-delle-onde).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Dato.** $f(x)=\frac{2h}{\pi}x$ per $x\le\frac\pi2$ e $f(x)=\frac{2h}{\pi}(\pi-x)$ dopo; $g=0$.

**Passo 2 – Coefficienti.** Per la simmetria rispetto a $\pi/2$:
$$
b_n=\frac2\pi\int_0^\pi f(x)\sin nx\dd x=\frac{8h}{\pi^2n^2}\sin\frac{n\pi}{2}.
$$
Sono nulli per $n$ pari e alternano segno per $n$ dispari.

**Passo 3 – Soluzione.** Con $g=0$ restano solo i coseni:
$$
u(x,t)=\frac{8h}{\pi^2}\sum_{k\ge0}\frac{(-1)^k}{(2k+1)^2}\sin\big((2k+1)x\big)\cos\big((2k+1)t\big).
$$

> [!TIP]
> **Intuizione:** pizzicando a metà corda si eccitano solo gli armonici dispari, e i coefficienti decadono come $1/n^2$ (il dato è continuo ma ha uno spigolo).

</details>

---

### Esercizio 10 ⭐⭐ Sbarra isolata

Risolvi $u_t=u_{xx}$ su $(0,\pi)$ con $u_x(0,t)=u_x(\pi,t)=0$ e $u(x,0)=x$. A cosa tende $u$?

> [!PREREQ]
> [Equazione del calore](/fisica-matematica/basi-teoria.md#_13-equazione-del-calore).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Autofunzioni di Neumann.** $X''=-\lambda X$, $X'(0)=X'(\pi)=0$: $X_n=\cos nx$, $\lambda_n=n^2$, $n\ge0$.

**Passo 2 – Coefficienti.**
$$
\frac{a_0}{2}=\frac1\pi\int_0^\pi x\dd x=\frac\pi2,\qquad
a_n=\frac2\pi\int_0^\pi x\cos nx\dd x=\frac{2\big((-1)^n-1\big)}{\pi n^2}.
$$
Quindi $a_n=-\frac{4}{\pi n^2}$ per $n$ dispari, $0$ per $n$ pari.

**Passo 3 – Soluzione.**
$$
u(x,t)=\frac\pi2-\frac4\pi\sum_{n\text{ dispari}}\frac{e^{-n^2t}}{n^2}\cos nx .
$$

**Passo 4 – Limite.** $u\to\pi/2$, la temperatura media iniziale: con il bordo isolato il calore non esce.

</details>

---

### Esercizio 11 ⭐⭐ Laplace nel disco

Trova la funzione armonica nel disco unitario con $u(1,\theta)=\cos^2\theta$. Qual è il valore nel centro e quali sono massimo e minimo in $\overline B_1$?

> [!PREREQ]
> [Equazione di Laplace](/fisica-matematica/basi-teoria.md#_14-equazione-di-laplace-e-principio-del-massimo).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Dato al bordo in serie di Fourier.** $\cos^2\theta=\frac12+\frac12\cos2\theta$: due soli termini.

**Passo 2 – Soluzione.** Ogni $\cos n\theta$ si moltiplica per $r^n$:
$$
u(r,\theta)=\frac12+\frac{r^2}{2}\cos2\theta=\frac12+\frac{x^2-y^2}{2}.
$$
Verifica in cartesiane: $\Delta u=1-1=0$. ✓

**Passo 3 – Centro.** $u(0)=\frac12$, la media del dato al bordo (proprietà della media).

**Passo 4 – Massimo e minimo.** Per il principio del massimo sono sul bordo: $\max=1$ (in $\theta=0,\pi$) e $\min=0$ (in $\theta=\pm\frac\pi2$).

</details>

---

### Esercizio 12 ⭐⭐ Dirichlet su un quadrato

Risolvi $\Delta u=0$ in $(0,\pi)^2$ con $u(x,\pi)=\sin x$ e $u=0$ sugli altri tre lati.

> [!PREREQ]
> [Problemi di Dirichlet e di Neumann](/fisica-matematica/basi-teoria.md#_15-problemi-di-dirichlet-e-di-neumann).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Separazione.** $u=X(x)Y(y)$ con $X(0)=X(\pi)=0$: $X_n=\sin nx$ e $Y''=n^2Y$ con $Y(0)=0$, quindi $Y_n=\sinh ny$.

**Passo 2 – Condizione su $y=\pi$.** Il dato è già il solo modo $n=1$:
$$
u(x,y)=\frac{\sinh y}{\sinh\pi}\,\sin x .
$$

**Passo 3 – Unicità.** Per il teorema di unicità del problema di Dirichlet questa è l'unica soluzione.

</details>

---

### Esercizio 13 ⭐ Compatibilità per Neumann

Il problema $\Delta u=1$ nel disco unitario con $\partial_nu=0$ sul bordo ha soluzione? E con $\partial_nu=\frac12$?

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Condizione.** Serve $\int_\Omega f=\oint h$.

**Passo 2 – Primo caso.** $\int_\Omega1=\pi$ ma $\oint0=0$: **nessuna soluzione**.

**Passo 3 – Secondo caso.** $\oint\frac12\dd\sigma=\frac12\cdot2\pi=\pi$: compatibile. Una soluzione è $u=\frac{r^2}{4}$ (infatti $\Delta\frac{r^2}{4}=1$ e $\partial_ru=\frac r2=\frac12$ in $r=1$), e tutte le altre sono $\frac{r^2}{4}+c$.

</details>
