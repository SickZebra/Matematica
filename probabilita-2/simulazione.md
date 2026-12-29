# ⏱️ Simulazione dello scritto

Due prove intere da fare a tempo, come il giorno dell'esame. La prima serve a scoprire dove perdi punti, la seconda a controllare di averli recuperati.

> [!NOTE]
> Queste **non sono** prove del prof. De Santis. Metà degli esercizi viene da scritti veri di Roma Tre, con la fonte accanto. Gli altri sono costruiti per coprire il programma. Durata, numero di esercizi e punteggi sono una mia ipotesi: controlla quelli ufficiali.

## 🧭 Come farla

1. Telefono lontano, timer a **2 ore e 30**, fogli bianchi e penna. Niente appunti.
2. **Primi 10 minuti:** leggi tutto e accanto a ogni esercizio scrivi solo la mossa, senza fare conti.
3. Parti da quello che sai fare meglio. Se dopo 25 minuti sei fermo, scrivi quello che hai e passa oltre.
4. **Ultimi 15 minuti:** ricontrolla i domini, le ipotesi citate e che le probabilità sommino a $1$.
5. Correggi con la griglia qui sotto, oppure manda le foto a Claude.

| Hai scritto | Punti |
|---|---|
| mossa giusta e ipotesi scritte | 2 |
| conti impostati bene | 2 |
| risultato corretto | 1 |
| una verifica o una frase di conclusione | 1 |

> [!TIP]
> **Strategia di attacco:** con questa griglia, un esercizio con la mossa giusta e un errore di conto vale ancora $4$ punti su $6$. Un foglio bianco ne vale zero. Scrivi sempre almeno la mossa e le ipotesi.

## 📝 Prova A

**A1.** Per $t\ge0$ sia $Q_t=\{(x,y):\abs x\le t,\ \abs y\le t\}$. Siano $Y_1,Y_2,\dots$ indipendenti e uniformi su $Q_1$, e sia $r_n\ge0$ con $r_n\to0$. Sia $U_n$ il numero di indici $k\le n$ con $Y_k\in Q_{r_k}$.
1. Trovare una condizione necessaria e sufficiente su $(r_n)$ perché $U_n\to\infty$ quasi certamente.
2. Per quali $\alpha>0$ vale con $r_n=n^{-\alpha}$?

(Punto 1: [Roma Tre, 4 febbraio 2016, es. 5](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame2_cp410_2015.pdf). Punto 2 aggiunto.)

**A2.** $(X,Y)$ ha densità $f(x,y)=\frac12(x+y)e^{-(x+y)}$ per $x,y>0$, zero altrove. Siano $S=X+Y$ e $R=\frac X{X+Y}$.
1. Trovare la densità congiunta di $(S,R)$ e dire se sono indipendenti.
2. Calcolare $E[X\mid S]$ ed $E[X]$.

**A3.** $(X,Y)$ è un vettore normale con medie zero, $\text{Var}(X)=2$, $\text{Var}(Y)=1$, $\text{Cov}(X,Y)=1$.
1. Trovare $a$ tale che $X-aY$ sia indipendente da $Y$.
2. Calcolare $E[X\mid Y]$ ed $E[X^2\mid Y]$.
3. Calcolare $P(X>0,\ Y>0)$.

**A4.** Siano $X_k$ indipendenti con $P(X_k=\pm1)=\frac12$ e $M_n=X_1+\dots+X_n$.
1. Per $0<\alpha<\frac12$, mostrare che $\frac{M_n+n^\alpha}{\sqrt n}\to N(0,1)$ in legge.
2. Per $k$ fissato, mostrare che $\frac{M_{n+k}}{\sqrt n}\to N(0,1)$ in legge.
3. Che cosa succede nel punto 1 se $\alpha=\frac12$?

(Punti 1 e 2: [Roma Tre, 19 gennaio 2015, es. 2](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame1_cp410_2014.pdf). Punto 3 aggiunto.)

**A5.** Catena di Markov su $\{1,2,3,4,5\}$ con matrice
$$
P=\begin{pmatrix}0&\frac12&\frac12&0&0\\\frac13&0&0&\frac23&0\\0&0&1&0&0\\0&0&0&0&1\\0&0&0&\frac12&\frac12\end{pmatrix}
$$
1. Classificare gli stati e trovare tutte le distribuzioni invarianti.
2. Partendo da $1$, calcolare la probabilità di finire in $3$ e il tempo medio per uscire da $\{1,2\}$.
3. Calcolare $\lim_nP(X_n=j\mid X_0=1)$ per ogni $j$.

### Correzione della prova A

<details>
<summary>👁️ A1 – Quadrati che si stringono</summary>

**Mossa:** Borel–Cantelli, tutti e due i lemmi.

**Passo 1 – Traduzione.** Sia $E_k=\{Y_k\in Q_{r_k}\}$. $U_n\to\infty$ se e solo se accadono infiniti $E_k$. Gli $E_k$ sono indipendenti perché lo sono le $Y_k$.

**Passo 2 – Probabilità.** $r_k\to0$, quindi da un certo indice in poi $r_k\le1$ e $Q_{r_k}\subseteq Q_1$. Il rapporto tra le aree dà
$$
P(E_k)=\frac{4r_k^2}4=r_k^2.
$$

**Passo 3 – I due casi.** Se $\sum r_k^2<\infty$, il primo lemma dà un numero finito di $E_k$ quasi certamente. Se $\sum r_k^2=\infty$, il secondo lemma (serve l'indipendenza) ne dà infiniti quasi certamente.

**Conclusione.** $U_n\to\infty$ quasi certamente se e solo se $\sum r_n^2=\infty$. Con $r_n=n^{-\alpha}$ la serie è $\sum n^{-2\alpha}$: diverge se e solo se $\alpha\le\frac12$.

**Attenzione:** nella soluzione stampata il segno finale è scritto al contrario ($<\infty$). È una svista: più i quadrati sono grandi, più colpi ci sono.

</details>

<details>
<summary>👁️ A2 – Somma e proporzione</summary>

**Mossa:** cambio di variabili.

**Passo 1 – Inversa e dominio.** $x=sr$, $y=s(1-r)$. Il dominio $x,y>0$ diventa $s>0$, $0<r<1$.

**Passo 2 – Determinante.**
$$
\begin{aligned}
\det\begin{pmatrix}r&s\\1-r&-s\end{pmatrix}&=-rs-s(1-r)\\
&=-s.
\end{aligned}
$$

In valore assoluto è $s$.

**Passo 3 – Densità.**
$$
\begin{aligned}
f_{S,R}(s,r)&=\frac12\,s\,e^{-s}\cdot s\\
&=\frac{s^2e^{-s}}2\cdot1,
\end{aligned}
$$
per $s>0$ e $0<r<1$. È un prodotto su un dominio prodotto: $S$ e $R$ sono indipendenti, $S\sim\Gamma(3,1)$ e $R$ è uniforme su $(0,1)$.

**Passo 4 – Media condizionata.** $X=SR$. $S$ è nota e $R$ è indipendente da $S$:
$$
E[X\mid S]=S\,E[R]=\frac S2.
$$
Per le aspettative totali $E[X]=\frac{E[S]}2=\frac32$.

**Verifica.** La densità è simmetrica in $x$ e $y$, quindi $E[X\mid S]=E[Y\mid S]$ e la loro somma è $S$. ✓

</details>

<details>
<summary>👁️ A3 – Togliere la parte che dipende da Y</summary>

**Mossa:** scomporre $X$ in una parte che dipende da $Y$ e una indipendente.

**Passo 1.** $(X-aY,Y)$ è trasformazione lineare di un vettore normale, quindi è normale: per avere indipendenza basta covarianza nulla. $\text{Cov}(X-aY,Y)=1-a=0$ dà $a=1$.

**Passo 2.** Sia $W=X-Y$, indipendente da $Y$, con media zero e
$$
\text{Var}(W)=2+1-2\cdot1=1.
$$
Quindi $X=Y+W$ con $W\sim N(0,1)$ indipendente da $Y$, e
$$
\begin{aligned}
E[X\mid Y]&=Y,\\
E[X^2\mid Y]&=Y^2+2Y\,E[W]+E[W^2]\\
&=Y^2+1.
\end{aligned}
$$

**Passo 3.** $(Y,W)$ è una normale standard nel piano, invariante per rotazioni: ogni settore ha probabilità pari al suo angolo diviso $2\pi$. L'evento è $\{Y>0,\ W>-Y\}$, un settore da $-45°$ a $90°$, cioè $135°$:
$$
P(X>0,Y>0)=\frac{135}{360}=\frac38.
$$

**Verifica.** $E[X^2]=E[Y^2]+1=2=\text{Var}(X)$. ✓ E $\frac38>\frac14$, come deve essere con covarianza positiva. ✓

</details>

<details>
<summary>👁️ A4 – Il TLC con una piccola aggiunta</summary>

**Mossa:** teorema del limite centrale più Slutsky.

**Ipotesi.** Le $X_k$ sono i.i.d. con media $0$ e varianza $1$. Per il TLC $\frac{M_n}{\sqrt n}\to Z\sim N(0,1)$ in legge.

**Punto 1.** $\frac{n^\alpha}{\sqrt n}=n^{\alpha-1/2}\to0$ perché $\alpha<\frac12$. È una successione deterministica che tende a $0$: per Slutsky la somma tende in legge a $Z+0=Z$.

**Punto 2.** Scrivo
$$
\frac{M_{n+k}}{\sqrt n}=\frac{M_n}{\sqrt n}+\frac{X_{n+1}+\dots+X_{n+k}}{\sqrt n}.
$$
Il secondo addendo in modulo è al più $\frac k{\sqrt n}\to0$. Ancora Slutsky.

**Punto 3.** Con $\alpha=\frac12$ l'aggiunta vale sempre $1$. Il limite è $Z+1\sim N(1,1)$.

**Verifica del punto 2.** $\frac{M_{n+k}}{\sqrt n}=\frac{M_{n+k}}{\sqrt{n+k}}\cdot\sqrt{\frac{n+k}n}$: il primo fattore tende a $Z$, il secondo a $1$. ✓

</details>

<details>
<summary>👁️ A5 – Due destini</summary>

**Mossa:** grafo, invarianti sulle classi chiuse, primo passo.

**Passo 1 – Classi.** $\{3\}$ è chiusa (assorbente). $\{4,5\}$ è chiusa e aperiodica, perché $p_{55}>0$. $\{1,2\}$ è transitoria: si esce verso $3$ o verso $4$.

**Passo 2 – Invarianti.** Su $\{4,5\}$: $\pi_4=\frac12\pi_5$, quindi $\left(\frac13,\frac23\right)$. Tutte le invarianti, con $\beta\in[0,1]$:
$$
\pi=\left(0,\ 0,\ \beta,\ \frac{1-\beta}3,\ \frac{2(1-\beta)}3\right).
$$

**Passo 3 – Finire in 3.** Sia $h_i$ la probabilità partendo da $i$:
$$
\begin{cases}
h_1=\frac12+\frac12h_2\\
h_2=\frac13h_1
\end{cases}
$$
Quindi $h_1=\frac12+\frac16h_1$, cioè $h_1=\frac35$.

**Passo 4 – Tempo medio.** Da ogni stato di $\{1,2\}$ si esce entro un passo con probabilità almeno $\frac12$, quindi il tempo medio è finito. Il primo passo dà
$$
\begin{cases}
k_1=1+\frac12k_2\\
k_2=1+\frac13k_1
\end{cases}
$$
Quindi $k_1=\frac32+\frac16k_1$, cioè $k_1=\frac95$.

**Passo 5 – Limite.** Con probabilità $\frac35$ la catena finisce in $3$ e ci resta. Con probabilità $\frac25$ entra in $\{4,5\}$ e lì converge a $\left(\frac13,\frac23\right)$:
$$
\left(0,\ 0,\ \frac35,\ \frac2{15},\ \frac4{15}\right).
$$

**Verifica.** $\frac9{15}+\frac2{15}+\frac4{15}=1$, ed è l'invariante con $\beta=\frac35$. ✓

</details>

## 📝 Prova B

Falla almeno un giorno dopo la A.

**B1.** Su $\Omega=[0,1]$ con i boreliani e la misura di Lebesgue siano $Y=\mathbf 1_{[0,1/3]}$ e $Z=\mathbf 1_{[0,1/2]}$.
1. $Y$ e $Z$ sono indipendenti?
2. Descrivere $\sigma(Y,Z)$ e dare una variabile aleatoria non misurabile rispetto a essa.
3. Calcolare $E[Y\mid Z]$.

([Roma Tre, 19 gennaio 2015, es. 1](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame1_cp410_2014.pdf))

**B2.** Siano $X,Y$ con media $0$ e varianza $1$.
1. Mostrare che $P(\abs{XY}\ge t)\le\frac1t$ per ogni $t>1$.
2. Se $X,Y$ sono indipendenti, mostrare che $P(\abs{XY}\ge t)\le\frac1{t^2}$.
3. Dare un esempio in cui la stima del punto 2 è falsa senza indipendenza.

(Punti 1 e 2: [Roma Tre, 4 febbraio 2016, es. 2](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame2_cp410_2015.pdf). Punto 3 aggiunto.)

**B3.** $X$ è uniforme su $(0,1)$ e, dato $X=x$, $N$ ha legge $\text{Bin}(n,x)$.
1. Calcolare $E[N]$ e $\text{Var}(N)$.
2. Mostrare che $P(N=k)=\frac1{n+1}$ per ogni $k=0,\dots,n$.
3. Calcolare $E[X\mid N]$.

**B4.** Su $\Omega=[0,1]$ con la misura di Lebesgue sia $X_n(\omega)=\omega^n$. Siano poi $U_1,U_2,\dots$ indipendenti e uniformi su $(0,1)$ e $V_n=U_n^n$.
1. Trovare la densità di $X_n$ e dire se $X_n$ converge quasi certamente e in $L^1$.
2. $V_n$ ha la stessa legge di $X_n$. Converge in probabilità? E quasi certamente?

(Punto 1: [Roma Tre, 4 febbraio 2016, es. 1](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame2_cp410_2015.pdf). Punto 2 aggiunto.)

**B5.**
1. Calcolare la distanza in variazione totale tra la legge uniforme su $(0,1)$ e quella con densità $3x^2$ su $(0,1)$.
2. Sia $S\sim\text{Bin}(200,\ 0{,}01)$. Approssimare $P(S\le1)$ con una Poisson e stimare l'errore.

### Correzione della prova B

<details>
<summary>👁️ B1 – Informazione su un segmento</summary>

**Mossa:** su una partizione finita la media condizionata si calcola pezzo per pezzo.

**Punto 1.** No: $P(Y=1,Z=1)=\frac13$, mentre $P(Y=1)P(Z=1)=\frac16$.

**Punto 2.** Gli atomi sono $\left[0,\frac13\right]$, $\left(\frac13,\frac12\right]$, $\left(\frac12,1\right]$. La σ-algebra contiene le loro $2^3=8$ unioni, compreso il vuoto. $\mathbf 1_{[0,1/4]}$ non è misurabile: non è costante sul primo atomo.

**Punto 3.** Su $\{Z=1\}$ la media di $Y$ è $\frac{1/3}{1/2}=\frac23$. Su $\{Z=0\}$ è $0$. Quindi
$$
E[Y\mid Z]=\frac23Z.
$$

**Verifica.** $E\left[\frac23Z\right]=\frac13=E[Y]$. ✓

</details>

<details>
<summary>👁️ B2 – Due stime per le code</summary>

**Mossa:** Markov, applicata alla potenza giusta.

**Punto 1.** Markov e poi Cauchy–Schwarz:
$$
\begin{aligned}
P(\abs{XY}\ge t)&\le\frac{E\abs{XY}}t\\
&\le\frac{\sqrt{E[X^2]\,E[Y^2]}}t\\
&=\frac1t.
\end{aligned}
$$
Si usa $E[X^2]=\text{Var}(X)=1$, perché la media è zero.

**Punto 2.** Markov applicata a $X^2Y^2$, poi indipendenza:
$$
\begin{aligned}
P(\abs{XY}\ge t)&=P(X^2Y^2\ge t^2)\\
&\le\frac{E[X^2]\,E[Y^2]}{t^2}\\
&=\frac1{t^2}.
\end{aligned}
$$

**Punto 3.** Prendo $Y=X$ con $X=\pm2$ con probabilità $\frac18$ ciascuno e $X=0$ con probabilità $\frac34$. Media $0$, varianza $4\cdot\frac14=1$. Con $t=4$:
$$
P(X^2\ge4)=\frac14>\frac1{16}.
$$

**Verifica.** La stima del punto 1 dà $\frac14$: qui è un'uguaglianza. ✓

</details>

<details>
<summary>👁️ B3 – Una moneta di cui non conosci il trucco</summary>

**Mossa:** media e varianza totali, poi Bayes.

**Punto 1.** $E[N\mid X]=nX$, quindi $E[N]=\frac n2$. Per la varianza totale:
$$
\begin{aligned}
\text{Var}(N)&=E[nX(1-X)]+\text{Var}(nX)\\
&=n\left(\frac12-\frac13\right)+\frac{n^2}{12}\\
&=\frac{n(n+2)}{12}.
\end{aligned}
$$

**Punto 2.** Con l'integrale Beta $\int_0^1x^k(1-x)^{n-k}\dd x=\frac{k!\,(n-k)!}{(n+1)!}$:
$$
\begin{aligned}
P(N=k)&=\binom nk\int_0^1x^k(1-x)^{n-k}\dd x\\
&=\frac{n!}{k!\,(n-k)!}\cdot\frac{k!\,(n-k)!}{(n+1)!}\\
&=\frac1{n+1}.
\end{aligned}
$$

**Punto 3.** Dato $N=k$, la densità di $X$ è proporzionale a $x^k(1-x)^{n-k}$:
$$
\begin{aligned}
E[X\mid N=k]&=\frac{\int_0^1x^{k+1}(1-x)^{n-k}\dd x}{\int_0^1x^k(1-x)^{n-k}\dd x}\\
&=\frac{(k+1)!}{(n+2)!}\cdot\frac{(n+1)!}{k!}\\
&=\frac{k+1}{n+2}.
\end{aligned}
$$
Quindi $E[X\mid N]=\frac{N+1}{n+2}$.

**Verifica.** La sua media è $\frac{n/2+1}{n+2}=\frac12=E[X]$. ✓ E la varianza di un'uniforme su $\{0,\dots,n\}$ è $\frac{(n+1)^2-1}{12}=\frac{n(n+2)}{12}$. ✓

</details>

<details>
<summary>👁️ B4 – Stessa legge, comportamento diverso</summary>

**Mossa:** per $X_n$ fissa $\omega$. Per $V_n$, che sono indipendenti, Borel–Cantelli.

**Punto 1.** Per $0<t<1$: $P(X_n\le t)=t^{1/n}$, quindi
$$
f_{X_n}(t)=\frac1n\,t^{\frac1n-1},\qquad0<t<1.
$$
Per ogni $\omega<1$ vale $\omega^n\to0$: converge a $0$ quasi certamente. In $L^1$: $E\abs{X_n}=\int_0^1\omega^n\dd\omega=\frac1{n+1}\to0$. Sì.

**Punto 2 – In probabilità.** Per $0<\varepsilon<1$:
$$
P(V_n>\varepsilon)=1-\varepsilon^{1/n}\to0.
$$
Sì, a $0$.

**Punto 2 – Quasi certamente.** Per $n\to\infty$:
$$
\begin{aligned}
1-\varepsilon^{1/n}&=1-e^{-\frac1n\ln\frac1\varepsilon}\\
&\sim\frac1n\ln\frac1\varepsilon.
\end{aligned}
$$
La serie diverge e gli eventi $\{V_n>\varepsilon\}$ sono indipendenti. Per il secondo lemma di Borel–Cantelli accadono infinite volte quasi certamente: $V_n$ **non** converge a $0$ quasi certamente. Se convergesse a qualcos'altro, il limite in probabilità sarebbe diverso da $0$, assurdo.

**Conclusione.** La convergenza quasi certa dipende da come le variabili sono legate tra loro, non solo dalle singole leggi.

</details>

<details>
<summary>👁️ B5 – Distanza e Poisson</summary>

**Mossa:** massa comune, poi approssimazione di Poisson con l'errore.

**Punto 1.** $3x^2<1$ se e solo se $x<c$, con $c=\frac1{\sqrt3}$. La massa comune è
$$
\begin{aligned}
\gamma&=\int_0^c3x^2\dd x+(1-c)\\
&=c^3+1-c\\
&=1-\frac23c,
\end{aligned}
$$
perché $c^3=\frac c3$. Quindi $d_{TV}=\frac23c=\frac2{3\sqrt3}\approx0{,}385$.

**Verifica.** Con $A=(0,c)$: $c-c^3=\frac23c$. ✓

**Punto 2.** $S$ è somma di $200$ Bernoulli indipendenti con $p=0{,}01$: $\lambda=2$ ed errore al più $200\cdot0{,}01^2=0{,}02$. Con $Z\sim\text{Pois}(2)$:
$$
\begin{aligned}
P(Z\le1)&=e^{-2}(1+2)\\
&\approx0{,}4060.
\end{aligned}
$$

**Verifica.** Il valore esatto è circa $0{,}4047$: la differenza è $0{,}0013$, ben dentro la stima. ✓

</details>

## 📊 Dopo la correzione

Per ogni esercizio sotto $4$ punti rifai lo scalino corrispondente, senza passare subito alla prova successiva.

| Esercizio | Scalino |
|---|---|
| A1, B4 | [1. Borel–Cantelli](/probabilita-2/scalino-1.md) |
| A2 | [2. Densità congiunte](/probabilita-2/scalino-2.md) |
| B1, B3 | [3. Valore atteso condizionato](/probabilita-2/scalino-3.md) |
| A3 | [4. Vettori gaussiani](/probabilita-2/scalino-4.md) |
| A4, B2 | [5. Limiti](/probabilita-2/scalino-5.md) |
| A5 | [6. Catene di Markov](/probabilita-2/scalino-6.md) |
| B5 | [7. Coupling e Poisson](/probabilita-2/scalino-7.md) |

> [!WARNING]
> **Attenzione:** scrivi nel [registro errori](/registro-errori.md) solo l'errore di **mossa**, non quello di conto. È quello che si ripete.

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md).
