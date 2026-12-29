# 🎯 Scalino 1 – Borel–Cantelli e legge 0-1

Alla fine di questo scalino, davanti a "infinite volte" o "quasi certamente", sai già quale delle sei mosse usare.

> [!PREREQ]
> [Limsup di eventi e primo lemma](/probabilita-2/basi-teoria.md#_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i), [indipendenza e secondo lemma](/probabilita-2/basi-teoria.md#_7-indipendenza-e-borelcantelli-ii), [legge 0-1](/probabilita-2/basi-teoria.md#_10-blocchi-disgiunti-e-legge-0-1-di-kolmogorov).

## 🧭 Le quattro domande

1. **Qual è l'evento $A_n$?** Scrivilo in modo che la domanda diventi "$A_n$ accade infinite volte?".
2. **Quanto vale $P(A_n)$?** Basta l'ordine di grandezza, per esempio $P(A_n)\sim\frac1{2n}$.
3. **La serie converge?** Se sì, primo lemma: $P(A_n\text{ i.o.})=0$. Hai finito, senza altre ipotesi.
4. **Se diverge, gli $A_n$ sono indipendenti?**
   - Sì: secondo lemma, probabilità $1$.
   - Solo quelli lontani: dirada, o prendi blocchi disgiunti.
   - No: nessun lemma, studia l'evento direttamente.

Se la traccia chiede solo "$0$ oppure $1$" o "costante quasi certamente", vai alla legge 0-1.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-bc"></div>

## 📄 Le stime che servono sempre

| Evento | Probabilità | Serie |
|---|---|---|
| $X\sim\text{Exp}(\lambda)$, $X>c\ln n$ | $n^{-\lambda c}$ | converge se $\lambda c>1$ |
| $U$ uniforme, $U<n^{-\alpha}$ | $n^{-\alpha}$ | converge se $\alpha>1$ |
| $X\sim\text{Exp}(1)$, $X<\frac1n$ | $1-e^{-1/n}\sim\frac1n$ | diverge |
| $UV>1-\delta_n$, uniformi | $\sim\frac{\delta_n^2}2$ | dipende da $\delta_n$ |
| $Z\sim N(0,1)$, $Z>\sqrt{2c\ln n}$ | $\sim\frac{n^{-c}}{\sqrt{4\pi c\ln n}}$ | converge se $c>1$ |
| solo la varianza | $\le\frac{\text{Var}(X_n)}{\varepsilon^2}$ | Chebyshev |

Le serie da ricordare: $\sum n^{-a}$ converge se e solo se $a>1$, e $\sum\frac1{n(\ln n)^b}$ converge se e solo se $b>1$.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐ Un limsup uguale a un numero

Siano $X_n$ i.i.d. $\text{Exp}(1)$. Dimostrare che $\limsup_n\frac{X_n}{\ln n}=1$ quasi certamente.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La coda.** Per $c>0$ e $n\ge2$:
$$
\begin{aligned}
P(X_n>c\ln n)&=e^{-c\ln n}\\
&=n^{-c}.
\end{aligned}
$$

**Passo 2 – Dall'alto (primo lemma).** Sia $c>1$. Allora $\sum n^{-c}<\infty$, quindi q.c. $X_n>c\ln n$ solo un numero finito di volte. Ne segue $\limsup\frac{X_n}{\ln n}\le c$ q.c. Prendo $c=1+\frac1k$ e interseco su $k\ge1$: è un'intersezione numerabile di eventi di probabilità $1$, quindi $\limsup\le1$ q.c.

**Passo 3 – Dal basso (secondo lemma).** Con $c=1$ la serie $\sum\frac1n$ diverge. Gli eventi $\{X_n>\ln n\}$ sono indipendenti, perché lo sono le $X_n$. Quindi q.c. accadono infinite volte, e $\limsup\ge1$ q.c.

**Conclusione.** $\limsup_n\frac{X_n}{\ln n}=1$ q.c.

</details>

### Modello 2 ⭐⭐⭐ Eventi che si toccano

Siano $X_n$ i.i.d. uniformi su $(0,1)$ e $A_n=\{X_nX_{n+1}>1-\frac1{\sqrt n}\}$. Calcolare $P(A_n\text{ i.o.})$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La probabilità.** Per $U,V$ uniformi indipendenti e $t\in(0,1)$:
$$
\begin{aligned}
P(UV>t)&=\int_t^1\left(1-\frac tu\right)\dd u\\
&=1-t+t\ln t.
\end{aligned}
$$
Con $t=1-\delta$ e $\ln(1-\delta)=-\delta-\frac{\delta^2}2+O(\delta^3)$:
$$
\begin{aligned}
P(UV>1-\delta)&=\delta+(1-\delta)\ln(1-\delta)\\
&=\frac{\delta^2}2+O(\delta^3).
\end{aligned}
$$

**Passo 2 – La serie.** Con $\delta_n=\frac1{\sqrt n}$ si ha $P(A_n)\sim\frac1{2n}$, quindi $\sum P(A_n)=\infty$.

**Passo 3 – La dipendenza.** $A_n$ dipende da $X_n$ e $X_{n+1}$. Eventi consecutivi condividono una variabile, quindi non sono indipendenti. Gli eventi con indici pari dipendono invece da coppie disgiunte $(X_2,X_3),(X_4,X_5),\dots$ e sono indipendenti. Lo stesso vale per i dispari.

**Passo 4 – Il diradamento.** La serie totale è la somma delle serie sui pari e sui dispari. Diverge, quindi almeno una delle due diverge. In quella classe vale il secondo lemma: q.c. infiniti $A_n$ accadono.

**Conclusione.** $P(A_n\text{ i.o.})=1$.

</details>

### Modello 3 ⭐⭐⭐ Il massimo contro una soglia

Siano $X_n$ i.i.d., $(\lambda_n)$ non decrescente con $\lambda_n\to+\infty$, e $A_n=\{\max(X_1,\dots,X_n)\ge\lambda_n\}$. Dimostrare che $P(\limsup A_n)=0$ se $\sum P(X_1\ge\lambda_n)<\infty$, e che vale $1$ se la serie diverge.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Eventi più semplici.** Pongo $B_n=\{X_n\ge\lambda_n\}$. Sono indipendenti e $P(B_n)=P(X_1\ge\lambda_n)$, perché le $X_n$ hanno la stessa legge.

**Passo 2 – Serie divergente.** Il secondo lemma dà $P(B_n\text{ i.o.})=1$. Poiché $B_n\subseteq A_n$, anche $P(A_n\text{ i.o.})=1$.

**Passo 3 – Serie convergente.** Il primo lemma dà q.c. un indice $N$ (che dipende da $\omega$) tale che $X_k<\lambda_k$ per ogni $k\ge N$. Per $n\ge N$ controllo tutti i termini del massimo:
- se $N\le k\le n$, allora $X_k<\lambda_k\le\lambda_n$, perché $(\lambda_n)$ è non decrescente;
- se $k<N$, i valori $X_1,\dots,X_{N-1}$ sono un numero finito e $\lambda_n\to\infty$, quindi per $n$ grande stanno tutti sotto $\lambda_n$.

Dunque per $n$ grande $\max(X_1,\dots,X_n)<\lambda_n$, cioè $A_n$ non accade più.

**Conclusione.** $P(\limsup A_n)=0$ se la serie converge, $1$ se diverge.

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Gli $A_n$ sono indipendenti perché…". "La serie converge/diverge perché…". "Per il primo/secondo lemma di Borel–Cantelli". "Interseco su $\varepsilon=\frac1k$, che è un'intersezione numerabile".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Una potenza da scegliere

Siano $U_n$ i.i.d. uniformi su $(0,1)$ e $\alpha>0$. Per quali $\alpha$ si ha $n^\alpha U_n\to+\infty$ (a) in probabilità? (b) quasi certamente?

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

(a) Per ogni $\alpha>0$. (b) Se e solo se $\alpha>1$. L'evento da studiare è $\{n^\alpha U_n\le K\}$, che per $n$ grande ha probabilità $Kn^{-\alpha}$.

</details>

### Prova 2 ⭐⭐⭐ Il limsup della normale

Siano $Z_n$ i.i.d. $N(0,1)$. Dimostrare che $\limsup_n\frac{Z_n}{\sqrt{2\ln n}}=1$ quasi certamente. Si può usare $P(Z>x)\sim\frac{e^{-x^2/2}}{x\sqrt{2\pi}}$ per $x\to+\infty$.

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

Con $x=c\sqrt{2\ln n}$ si ha $e^{-x^2/2}=n^{-c^2}$. Per $c>1$ la serie converge. Per $c=1$ il termine è $\sim\frac1{n\sqrt{4\pi\ln n}}$, che diverge perché $\sum\frac1{n(\ln n)^{1/2}}=\infty$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
