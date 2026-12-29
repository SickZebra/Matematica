# 🎯 Scalino 7 – Coupling e Poisson

Alla fine di questo scalino sai confrontare due leggi costruendo le due variabili insieme, e sai quanto sbagli quando sostituisci una somma con una Poisson.

> [!PREREQ]
> [Variazione totale e coupling](/probabilita-2/basi-teoria.md#_27-variazione-totale-e-coupling), [approssimazione di Poisson e record](/probabilita-2/basi-teoria.md#_28-approssimazione-di-poisson-e-record), [dominazione stocastica](/probabilita-2/basi-teoria.md#_29-dominazione-stocastica-e-strassen).

## 🧭 Le quattro domande

1. **Che cosa confronti?** Due leggi, oppure una legge e la sua Poisson.
2. **Serve il valore esatto o basta una stima?**
   - Esatto: trova dove si incrociano le densità e calcola la massa comune.
   - Stima dall'alto: costruisci le due variabili sullo stesso spazio e guarda quanto spesso sono diverse.
   - Stima dal basso: scegli un evento solo.
3. **C'è un ordine?** Se la traccia dice "più grande", "crescente" o "dimostrare che $E[f(X)]\le E[f(Y)]$", usa la stessa uniforme per tutte e due.
4. **C'è una somma di indicatrici indipendenti?** Allora scrivi subito $\lambda=\sum p_i$ ed errore $\sum p_i^2$.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-coup"></div>

## 📄 Le formule che servono sempre

Con $\gamma$ indico la massa comune, cioè $\int\min(g_1,g_2)$.

| Che cosa vuoi | Che cosa scrivi |
|---|---|
| distanza esatta | $d_{TV}=1-\gamma$ |
| distanza esatta, caso discreto | $d_{TV}=1-\sum_k\min(p_k,q_k)$ |
| stima dall'alto | $d_{TV}\le P(\hat X\ne\hat Y)$ per ogni coupling |
| stima dal basso | $d_{TV}\ge P(X\in A)-P(Y\in A)$ per ogni $A$ |
| somma di Bernoulli indipendenti | errore al massimo $\sum p_i^2$ su ogni evento |
| record dopo $m$ | errore al massimo $\frac1m$ |
| ordine stocastico | $F_X\ge F_Y$ in ogni punto |

> [!WARNING]
> **Attenzione:** chi è **più grande** ha la funzione di ripartizione **più piccola**. $X\le_{st}Y$ significa $F_X(x)\ge F_Y(x)$ per ogni $x$. È la svista più comune in questo argomento.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano. Nelle slide della lezione 18 questi argomenti hanno esercizi propri. Tra gli scritti trovati in rete compaiono raramente, quindi i testi qui sotto sono costruiti nello stesso stile.

### Modello 1 ⭐⭐ Distanza esatta e coupling migliore

Siano $P_1=\text{Exp}(1)$ e $P_2=\text{Exp}(2)$. Calcolare $d_{TV}(P_1,P_2)$ e costruire un coupling che la realizza. (Slide di De Santis, lezione 18, con la costruzione in più)

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Dove si incrociano.** Le densità su $(0,\infty)$ sono $g_1=e^{-x}$ e $g_2=2e^{-2x}$. Ho $g_1<g_2$ se e solo se $e^x<2$, cioè $x<\ln2$.

**Passo 2 – Massa comune.** Prima di $\ln2$ la minore è $g_1$, dopo è $g_2$:
$$
\begin{aligned}
\gamma&=\int_0^{\ln2}e^{-x}\dd x+\int_{\ln2}^\infty2e^{-2x}\dd x\\
&=\left(1-\frac12\right)+\frac14\\
&=\frac34.
\end{aligned}
$$
Quindi $d_{TV}=1-\gamma=\frac14$.

**Passo 3 – Il coupling.** Lancio una moneta che dà testa con probabilità $\frac34$.
- **Testa:** estraggo $W$ con densità $\frac43\min(g_1,g_2)$ e pongo $\hat X_1=\hat X_2=W$.
- **Croce:** estraggo $\hat X_1$ con densità $4(g_1-g_2)$ su $(\ln2,\infty)$ e $\hat X_2$ con densità $4(g_2-g_1)$ su $(0,\ln2)$, indipendenti.

**Passo 4 – Le marginali.** Per $\hat X_1$ la densità è
$$
\frac34\cdot\frac43\min(g_1,g_2)+\frac14\cdot4\,(g_1-g_2)^+=g_1.
$$
Allo stesso modo $\hat X_2$ ha densità $g_2$.

**Conclusione.** Con croce le due variabili stanno in intervalli disgiunti, quindi sono diverse. $P(\hat X_1\ne\hat X_2)=\frac14=d_{TV}$: è un maximal coupling.

**Verifica con un evento.** Per $A=(0,\ln2)$: $P_2(A)-P_1(A)=\frac34-\frac12=\frac14$. ✓

</details>

### Modello 2 ⭐⭐ Una somma quasi Poisson, con l'errore

Un impianto ha $50$ componenti indipendenti. In un giorno $20$ di essi si guastano ciascuno con probabilità $0{,}01$ e gli altri $30$ con probabilità $0{,}02$. Sia $S$ il numero di guasti. Approssimare $P(S\ge2)$ e dare una stima dell'errore, dimostrandola. (Esercizio costruito)

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – I due numeri.** $S=\sum_{i=1}^{50}X_i$ con $X_i\sim\text{Ber}(p_i)$ indipendenti:
$$
\begin{aligned}
\lambda&=20\cdot0{,}01+30\cdot0{,}02=0{,}8,\\
\sum p_i^2&=20\cdot0{,}01^2+30\cdot0{,}02^2\\
&=0{,}014.
\end{aligned}
$$

**Passo 2 – Un addendo solo.** La massa comune tra $\text{Ber}(p)$ e $\text{Pois}(p)$ sta in $0$ e in $1$. Siccome $1-p\le e^{-p}$, vale
$$
\begin{aligned}
d_{TV}&=1-(1-p)-pe^{-p}\\
&=p\left(1-e^{-p}\right)\\
&\le p^2.
\end{aligned}
$$

**Passo 3 – Tutti insieme.** Per ogni $i$ prendo un maximal coupling $(\hat X_i,\hat Y_i)$ tra $\text{Ber}(p_i)$ e $\text{Pois}(p_i)$, con le coppie indipendenti tra loro. Pongo $\hat S=\sum\hat X_i$ e $\hat Z=\sum\hat Y_i$. La somma di Poisson indipendenti è Poisson, quindi $\hat Z\sim\text{Pois}(\lambda)$.

**Passo 4 – La stima.** Se $\hat S\ne\hat Z$, almeno una coppia è diversa. Per la disuguaglianza di coupling e la subadditività:
$$
\begin{aligned}
d_{TV}(S,\text{Pois}(\lambda))&\le P(\hat S\ne\hat Z)\\
&\le\sum_iP(\hat X_i\ne\hat Y_i)\\
&\le\sum_ip_i^2.
\end{aligned}
$$

**Conclusione.** Con $Z\sim\text{Pois}(0{,}8)$:
$$
\begin{aligned}
P(Z\ge2)&=1-e^{-0{,}8}(1+0{,}8)\\
&\approx0{,}1912.
\end{aligned}
$$
Quindi $P(S\ge2)=0{,}1912$ con un errore di al più $0{,}014$.

**Verifica con il valore esatto.** $P(S=0)=0{,}99^{20}\cdot0{,}98^{30}\approx0{,}4461$ e $P(S=1)\approx0{,}3633$. Il valore vero è circa $0{,}1906$, dentro la stima. ✓

</details>

### Modello 3 ⭐⭐ Un coupling, due risposte

Siano $X\sim\text{Pois}(\lambda)$ e $Y\sim\text{Pois}(\mu)$ con $0<\lambda\le\mu$. Dimostrare che $E\left[\sqrt{1+X}\right]\le E\left[\sqrt{1+Y}\right]$ e che $d_{TV}(X,Y)\le\mu-\lambda$. (Esercizio costruito, a partire dal coupling di Poisson delle [note di Durham](https://maths.dur.ac.uk/stats/courses/StochProc34/1516Coupling34.pdf), es. 3.6)

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il coupling.** Prendo $\hat X\sim\text{Pois}(\lambda)$ e $D\sim\text{Pois}(\mu-\lambda)$ indipendenti, con $D=0$ se $\lambda=\mu$. Pongo $\hat Y=\hat X+D$. La somma di Poisson indipendenti è Poisson, quindi $\hat Y\sim\text{Pois}(\mu)$. Le marginali sono quelle giuste.

**Passo 2 – L'ordine.** $D\ge0$, quindi $\hat X\le\hat Y$ sempre. La funzione $\sqrt{1+x}$ è crescente:
$$
\sqrt{1+\hat X}\le\sqrt{1+\hat Y}.
$$
I valori attesi sono finiti perché $\sqrt{1+x}\le1+x$. Prendendo la media, e ricordando che la media dipende solo dalla legge, ottengo la prima richiesta.

**Passo 3 – La distanza.** $\hat X\ne\hat Y$ se e solo se $D\ge1$. Per la disuguaglianza di coupling:
$$
\begin{aligned}
d_{TV}(X,Y)&\le P(D\ge1)\\
&=1-e^{-(\mu-\lambda)}\\
&\le\mu-\lambda.
\end{aligned}
$$
L'ultimo passo usa $1-e^{-t}\le t$ per $t\ge0$.

**Verifica con un evento.** Con $A=\{0\}$ la differenza è $e^{-\lambda}-e^{-\mu}=e^{-\lambda}\left(1-e^{-(\mu-\lambda)}\right)$, che è minore o uguale alla stima trovata. ✓

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Le marginali sono giuste perché…". "Le coppie sono indipendenti tra loro". "Per la disuguaglianza di coupling…". "La funzione è crescente, quindi…".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Distanza e ordine insieme

Sia $X$ uniforme su $(0,1)$ e sia $Y$ con densità $2y$ su $(0,1)$. Calcolare $d_{TV}(X,Y)$, dire quale delle due domina l'altra e scrivere un coupling ordinato. (Esercizio costruito)

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

Le densità si incrociano in $\frac12$ e la massa comune è $\frac14+\frac12=\frac34$, quindi $d_{TV}=\frac14$. Vale $F_X(t)=t\ge t^2=F_Y(t)$, quindi $X\le_{st}Y$. Con $U$ uniforme: $\hat X=U$ e $\hat Y=\sqrt U$.

</details>

### Prova 2 ⭐⭐⭐ Record tra cento e duecento

Si osservano $200$ valori indipendenti con la stessa legge continua. Sia $R$ il numero di record dal valore $101$ al valore $200$. Approssimare $P(R=0)$ con una Poisson, stimare l'errore e confrontare con il valore esatto. (Esercizio costruito, dai record della lezione 18)

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

Per il teorema di Rényi gli indicatori sono indipendenti con $p_k=\frac1k$. $\lambda=\sum_{k=101}^{200}\frac1k\approx0{,}6907$, quindi $e^{-\lambda}\approx0{,}5013$. L'errore è al più $\sum_{k=101}^{200}\frac1{k^2}\le\frac1{100}$. Il valore esatto è $\frac{100}{200}=\frac12$: il massimo di tutti sta tra i primi cento.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
