# 🎯 Scalino 3 – Valore atteso condizionato

Alla fine di questo scalino, davanti a $E[X\mid Y]$ sai scegliere tra sei mosse, e sai controllare il risultato in una riga.

> [!PREREQ]
> [Valore atteso condizionato](/probabilita-2/basi-teoria.md#_15-valore-atteso-condizionato), [densità condizionata e varianza totale](/probabilita-2/basi-teoria.md#_16-densità-condizionata-e-varianza-totale), [scalino 2](/probabilita-2/scalino-2.md) per i domini.

## 🧭 Le quattro domande

1. **Che cosa conosco?** La variabile dopo la barra. Da lì in poi trattala come un numero noto.
2. **Che cosa resta incerto?** Se è indipendente dalla parte nota, congela. Se non lo è, serve la legge condizionata.
3. **C'è una scorciatoia?**
   - Variabili scambiabili e una somma: simmetria.
   - Un fattore già noto: portalo fuori.
   - La traccia dà la legge di $X$ "dato $Y=y$": aspettative totali.
4. **La media torna?** Deve valere $E[E[X\mid Y]]=E[X]$. È il controllo più rapido che hai.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-cond"></div>

## 📄 Le formule che servono sempre

| Situazione | Scrivi |
|---|---|
| $(X,Y)$ con densità | $E[X\mid Y=y]=\frac{\int x\,f(x,y)\dd x}{\int f(x,y)\dd x}$ |
| $Z$ indipendente da $Y$ | $E[g(Z,Y)\mid Y]=\varphi(Y)$, con $\varphi(y)=E[g(Z,y)]$ |
| $h(Y)$ già nota | $E[h(Y)X\mid Y]=h(Y)\,E[X\mid Y]$ |
| $X,X'$ i.i.d. | $E[X\mid X+X']=\frac{X+X'}2$ |
| media totale | $E[X]=E[E[X\mid Y]]$ |
| varianza totale | $\text{Var}(X)=E[\text{Var}(X\mid Y)]+\text{Var}(E[X\mid Y])$ |

> [!WARNING]
> **Attenzione:** $E[X\mid Y=y]$ è un numero che dipende da $y$. $E[X\mid Y]$ è una variabile aleatoria. L'ultima riga della soluzione deve avere $Y$ maiuscola.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐ Con la densità

Il vettore $(X,Y)$ ha densità $f(x,y)=2x\,e^y$ per $y>0$ e $0<x<e^{-y}$. Calcolare $E(Y\mid X)$ ([Padova, 8 luglio 2013, es. 3a](https://www.math.unipd.it/~daipra/didattica/CP12/080713.pdf)).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il dominio visto da $x$.** La condizione $x<e^{-y}$ equivale a $y<-\ln x$. Per $x\in(0,1)$ fissato, $y$ va da $0$ a $-\ln x$.

**Passo 2 – La marginale di $X$.**
$$
\begin{aligned}
f_X(x)&=2x\int_0^{-\ln x}e^y\dd y\\
&=2x\left(\frac1x-1\right)\\
&=2(1-x).
\end{aligned}
$$

**Passo 3 – La densità condizionata.** Per $0<x<1$ e $0<y<-\ln x$:
$$
f_{Y\mid X}(y\mid x)=\frac{x\,e^y}{1-x}.
$$

**Passo 4 – La media.** Per parti, una primitiva di $ye^y$ è $(y-1)e^y$:
$$
\begin{aligned}
\int_0^{-\ln x}ye^y\dd y&=\frac{-\ln x-1}x+1.
\end{aligned}
$$
Moltiplico per $\frac x{1-x}$:
$$
E(Y\mid X=x)=\frac{x-\ln x-1}{1-x}.
$$

**Conclusione.**
$$
E(Y\mid X)=\frac{X-\ln X-1}{1-X}.
$$

**Verifica.** La media di questa variabile è
$$
\begin{aligned}
\int_0^12(x-\ln x-1)\dd x&=2\left(\frac12+1-1\right)\\
&=1.
\end{aligned}
$$
D'altra parte $f_Y(y)=\int_0^{e^{-y}}2xe^y\dd x=e^{-y}$, quindi $Y\sim\text{Exp}(1)$ ed $E[Y]=1$. ✓

</details>

### Modello 2 ⭐⭐ Congelare la parte nota

Siano $X_n$ i.i.d. uniformi su $(0,1)$ e $Y_n=\max(X_1,\dots,X_n)$. Calcolare $E(Y_{n+1}\mid Y_n)$ ([Padova, 4 settembre 2013, es. 4](https://www.math.unipd.it/~daipra/didattica/CP12/040913.pdf)).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Noto e nuovo.** Scrivo $Y_{n+1}=\max(X_{n+1},Y_n)$. La variabile $X_{n+1}$ è indipendente da $Y_n$, perché $Y_n$ è funzione di $X_1,\dots,X_n$.

**Passo 2 – Congelo.** Per il lemma di congelamento $E(Y_{n+1}\mid Y_n)=\varphi(Y_n)$, dove per $y\in(0,1)$
$$
\begin{aligned}
\varphi(y)&=E[\max(X_{n+1},y)]\\
&=\int_0^yy\dd x+\int_y^1x\dd x\\
&=y^2+\frac{1-y^2}2\\
&=\frac{1+y^2}2.
\end{aligned}
$$

**Conclusione.** $E(Y_{n+1}\mid Y_n)=\frac{1+Y_n^2}2$.

**Verifica.** $Y_n$ ha densità $ny^{n-1}$, quindi $E[Y_n^2]=\frac n{n+2}$. Allora
$$
\begin{aligned}
E\left[\frac{1+Y_n^2}2\right]&=\frac12\cdot\frac{2n+2}{n+2}\\
&=\frac{n+1}{n+2}\\
&=E[Y_{n+1}].
\end{aligned}
$$
✓

</details>

### Modello 3 ⭐⭐⭐ Una somma con un numero casuale di addendi

Siano $X_i$ i.i.d. con media $\mu$ e varianza $\sigma^2$, e sia $N\sim\text{Pois}(\lambda)$ indipendente dalle $X_i$. Posto $S=\sum_{i=1}^NX_i$ (con $S=0$ se $N=0$), calcolare $E[S]$ e $\text{Var}(S)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Condiziono al numero di addendi.** $N$ è indipendente dalle $X_i$, quindi dato $N=n$ la legge di $S$ è quella di $X_1+\dots+X_n$, con $n$ fissato:
$$
\begin{aligned}
E[S\mid N=n]&=n\mu,\\
\text{Var}(S\mid N=n)&=n\sigma^2.
\end{aligned}
$$
Nella seconda riga uso l'indipendenza delle $X_i$. Quindi $E[S\mid N]=N\mu$ e $\text{Var}(S\mid N)=N\sigma^2$.

**Passo 2 – Media totale.**
$$
E[S]=E[N\mu]=\lambda\mu.
$$

**Passo 3 – Varianza totale.** Per la Poisson $E[N]=\text{Var}(N)=\lambda$:
$$
\begin{aligned}
\text{Var}(S)&=E[N\sigma^2]+\text{Var}(N\mu)\\
&=\lambda\sigma^2+\lambda\mu^2\\
&=\lambda E[X_1^2].
\end{aligned}
$$

**Verifica.** Se $X_i=1$ sempre, allora $S=N$, $\mu=1$ e $\sigma^2=0$. La formula dà $\text{Var}(S)=\lambda$, che è giusto. ✓

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Per $y$ fissato, il dominio è…". "È indipendente da $Y$ perché è funzione solo di…". "Per il lemma di congelamento". "$g(y)=\dots$, quindi $E[X\mid Y]=g(Y)$".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Condizionare al contrario

Sia $X$ uniforme su $(0,1)$ e, dato $X=x$, sia $Y$ uniforme su $(0,x)$. Calcolare $E(X\mid Y)$ (Padova, 24 aprile 2001, es. 1).

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

$E(X\mid Y)=\frac{Y-1}{\ln Y}$. Passaggio chiave: $f(x,y)=\frac1x$ per $0<y<x<1$, quindi $f_Y(y)=-\ln y$.

</details>

### Prova 2 ⭐⭐⭐ Un'attesa interrotta

Sia $S\sim\text{Exp}(1)$ e $S_t=\min(S,t)$, con $t>0$ fissato. Trovare $E(S\mid S_t)$ e verificarlo con la definizione (Padova, eserciziario Dai Pra, es. 1.5).

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

$E(S\mid S_t)=S_t\mathbf 1_{\{S_t<t\}}+(t+1)\mathbf 1_{\{S_t=t\}}$. Se $S_t<t$ conosci già $S$. Se $S_t=t$ sai solo che $S\ge t$, e l'assenza di memoria aggiunge un'attesa media $1$. Per la definizione basta controllare gli eventi $\{S_t\le s\}$, perché sono un π-sistema che genera $\sigma(S_t)$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
