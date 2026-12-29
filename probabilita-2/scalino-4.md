# 🎯 Scalino 4 – Vettori gaussiani

Alla fine di questo scalino, davanti a $N(\mu,\Sigma)$ non scrivi più integrali: leggi quasi tutto dalla matrice.

> [!PREREQ]
> [Matrice di covarianza](/probabilita-2/basi-teoria.md#_21-matrice-di-covarianza), [vettori normali](/probabilita-2/basi-teoria.md#_22-vettori-normali), [indipendenza, condizionamento e Cochran](/probabilita-2/basi-teoria.md#_23-indipendenza-condizionamento-e-cochran).

## 🧭 Le quattro domande

1. **Il vettore è congiuntamente normale?** Lo è se lo dice la traccia, se le componenti sono normali **e indipendenti**, o se è $BX+b$ con $X$ normale. Scrivi quale dei tre.
2. **Le variabili nuove sono lineari in $X$?** Allora media $B\mu$ e covarianza $B\Sigma B^T$. Fine.
3. **Si parla di indipendenza o di condizionamento?**
   - Indipendenza: basta la covarianza.
   - Condizionamento: formula, oppure togli la parte che dipende dalla variabile nota.
4. **$\Sigma$ è invertibile?** Se $\det\Sigma=0$ non c'è densità, e c'è una relazione lineare tra le componenti.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-gauss"></div>

## 📄 Le formule che servono sempre

| Domanda | Risposta |
|---|---|
| legge di $BX+b$ | $N(B\mu+b,\ B\Sigma B^T)$ |
| legge di $aX+bY$ | varianza $a^2\sigma_X^2+b^2\sigma_Y^2+2ab\,\text{Cov}(X,Y)$ |
| $X_1$ dato $X_2=x$ | media $\mu_1+\frac{c}{\sigma_2^2}(x-\mu_2)$, varianza $\sigma_1^2-\frac{c^2}{\sigma_2^2}$, con $c=\text{Cov}(X_1,X_2)$ |
| relazione q.c. | $a^TX$ costante se e solo se $\Sigma a=0$ |
| $Z_1^2+\dots+Z_k^2$ | $\chi^2_k$ se le $Z_i$ sono i.i.d. $N(0,1)$ |
| media e varianza campionarie | indipendenti, $\frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2_{n-1}$ |

> [!WARNING]
> **Attenzione:** la varianza condizionata non dipende dal valore osservato $x$. Se nel risultato compare $x$ nella varianza, c'è un errore.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐ Densità, somma, indipendenza

Sia $(X,Y)$ gaussiano con medie nulle, $\text{Var}(X)=1$, $\text{Var}(Y)=4$ e $\text{Cov}(X,Y)=1$. Scrivere la densità, trovare la legge di $X+Y$ e un numero $\alpha$ per cui $\alpha X+Y$ è indipendente da $X$ ([Padova, eserciziario Dai Pra, es. 1.10](http://www.math.unipd.it/~daipra/didattica/modB01/eserciziprobB.pdf)).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La matrice.**
$$
\Sigma=\begin{pmatrix}1&1\\1&4\end{pmatrix},\qquad\det\Sigma=3.
$$
È invertibile, quindi la densità esiste. L'inversa è
$$
\Sigma^{-1}=\frac13\begin{pmatrix}4&-1\\-1&1\end{pmatrix}.
$$

**Passo 2 – La densità.** La forma quadratica è $\frac13(4x^2-2xy+y^2)$, quindi
$$
f(x,y)=\frac1{2\pi\sqrt3}\,e^{-\frac16(4x^2-2xy+y^2)}.
$$

**Passo 3 – La somma.** $X+Y$ è combinazione lineare di un vettore normale, quindi è normale. Ha media $0$ e varianza
$$
\begin{aligned}
\text{Var}(X+Y)&=1+4+2\cdot1\\
&=7.
\end{aligned}
$$
Dunque $X+Y\sim N(0,7)$, senza integrali.

**Passo 4 – L'indipendenza.** $(\alpha X+Y,\,X)$ è immagine lineare di $(X,Y)$, quindi è congiuntamente normale. Le due componenti sono indipendenti se e solo se la covarianza è nulla:
$$
\begin{aligned}
&\text{Cov}(\alpha X+Y,X)\\
&\quad=\alpha\,\text{Var}(X)+\text{Cov}(Y,X)\\
&\quad=\alpha+1.
\end{aligned}
$$

**Conclusione.** $\alpha=-1$: la variabile $Y-X$ è indipendente da $X$.

**Verifica.** $Y=X+(Y-X)$ è somma di due variabili indipendenti, con varianze $1$ e $\text{Var}(Y-X)=4+1-2=3$. Il totale è $4$. ✓

</details>

### Modello 2 ⭐⭐⭐ Condizionare senza la formula

Siano $X_1,\dots,X_n$ i.i.d. $N(0,1)$, con $n\ge2$, e $S_n=X_1+\dots+X_n$. Trovare la legge di $X_1$ dato $S_n=s$ (Padova, 4 luglio 2001, es. 3).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Congiuntamente normale.** $(X_1,S_n)$ è immagine lineare del vettore $(X_1,\dots,X_n)$, che è normale perché ha componenti normali indipendenti.

**Passo 2 – Tolgo la parte nota.** Cerco $\beta$ tale che $W=X_1-\beta S_n$ sia indipendente da $S_n$. Basta la covarianza nulla:
$$
\begin{aligned}
&\text{Cov}(W,S_n)\\
&\quad=\text{Cov}(X_1,S_n)-\beta\,\text{Var}(S_n)\\
&\quad=1-\beta n.
\end{aligned}
$$
Quindi $\beta=\frac1n$.

**Passo 3 – La legge di $W$.** È normale, con media $0$ e varianza
$$
\begin{aligned}
\text{Var}(W)&=1+\frac1{n^2}\cdot n-\frac2n\cdot1\\
&=1-\frac1n.
\end{aligned}
$$

**Passo 4 – Congelo $S_n$.** Scrivo $X_1=W+\frac{S_n}n$, con $W$ indipendente da $S_n$. Dato $S_n=s$, $X_1$ ha la legge di $W+\frac sn$.

**Conclusione.**
$$
X_1\mid\{S_n=s\}\sim N\left(\frac sn,\ 1-\frac1n\right).
$$

**Verifica.** Varianza totale: $\left(1-\frac1n\right)+\text{Var}\left(\frac{S_n}n\right)=1-\frac1n+\frac1n=1$, cioè $\text{Var}(X_1)$. ✓

</details>

### Modello 3 ⭐⭐⭐ Media e varianza campionarie

Siano $X_1,\dots,X_n$ i.i.d. $N(m,\sigma^2)$, con $n\ge2$. Dimostrare che $\bar X_n$ e $S_n^2=\frac1{n-1}\sum(X_i-\bar X_n)^2$ sono indipendenti (Padova, eserciziario Dai Pra, es. 1.17b).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Un solo vettore normale.** Considero gli scarti $D_i=X_i-\bar X_n$. Il vettore $(\bar X_n,D_1,\dots,D_n)$ è immagine lineare di $(X_1,\dots,X_n)$, quindi è congiuntamente normale.

**Passo 2 – Le covarianze.** Per ogni $i$:
$$
\begin{aligned}
\text{Cov}(\bar X_n,X_i)&=\frac1n\,\text{Var}(X_i)=\frac{\sigma^2}n,\\
\text{Var}(\bar X_n)&=\frac{\sigma^2}n.
\end{aligned}
$$
Sottraendo: $\text{Cov}(\bar X_n,D_i)=0$.

**Passo 3 – Indipendenza.** La covarianza è a blocchi e il vettore è normale. Quindi $\bar X_n$ è indipendente dal vettore $(D_1,\dots,D_n)$, non solo da ciascun $D_i$.

**Conclusione.** $S_n^2=\frac1{n-1}\sum D_i^2$ è funzione dei soli scarti, quindi è indipendente da $\bar X_n$.

**Che cosa aggiunge Cochran.** Il vettore degli scarti è una proiezione su un sottospazio di dimensione $n-1$, quindi $\frac{(n-1)S_n^2}{\sigma^2}\sim\chi^2_{n-1}$. Insieme all'indipendenza, questo dà $\frac{\bar X_n-m}{S_n/\sqrt n}\sim t_{n-1}$.

</details>

> [!WARNING]
> **Attenzione:** le tre frasi che non devono mancare. "Il vettore è congiuntamente normale perché è immagine lineare di…". "La covarianza è nulla **e** il vettore è congiuntamente normale, quindi sono indipendenti". "$\det\Sigma=0$, quindi non c'è densità".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Una covarianza degenere

Sia $X\sim N(0,\Sigma)$ in $\R^3$, con
$$
\Sigma=\begin{pmatrix}1&1&0\\1&3&\sqrt2\\0&\sqrt2&1\end{pmatrix}.
$$
Trovare una combinazione lineare non banale di $X_1,X_2,X_3$ che sia costante q.c. Il vettore ha densità? (Padova, 24 aprile 2001, es. 4)

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

$X_1-X_2+\sqrt2\,X_3=0$ q.c., perché $a=(1,-1,\sqrt2)$ sta nel nucleo di $\Sigma$. Non ha densità: vive in un piano, che ha misura nulla.

</details>

### Prova 2 ⭐⭐⭐ Somma, differenza e un segno

Sia $(X,Y)$ gaussiano con medie $0$, varianze $1$ e covarianza $\rho\in(-1,1)$. Trovare la legge di $(X+Y,\,X-Y)$ e calcolare $P(Y>0\mid X=x)$.

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

$X+Y\sim N(0,2+2\rho)$ e $X-Y\sim N(0,2-2\rho)$ sono indipendenti, perché $\text{Cov}(X+Y,X-Y)=1-1=0$. Dato $X=x$ si ha $Y\sim N(\rho x,1-\rho^2)$, quindi $P(Y>0\mid X=x)=\Phi\left(\frac{\rho x}{\sqrt{1-\rho^2}}\right)$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
