# 🎯 Scalino 6 – Catene di Markov

Alla fine di questo scalino, davanti a una matrice o a un gioco a turni, disegni il grafo e sai già quali equazioni scrivere.

> [!PREREQ]
> [Classi, assorbimento e tempi medi](/probabilita-2/basi-teoria.md#_32-classi-probabilità-di-assorbimento-e-tempi-medi), [distribuzioni invarianti](/probabilita-2/basi-teoria.md#_33-distribuzioni-invarianti), [periodo e convergenza](/probabilita-2/basi-teoria.md#_34-periodo-e-convergenza-allequilibrio).

## 🧭 Le quattro domande

1. **Quali sono gli stati?** Se la traccia non dà una matrice, scegli tu gli stati: bastano le informazioni che servono per il passo dopo.
2. **Com'è fatto il grafo?** Disegna le frecce, trova le classi e segna quelle chiuse. Fallo sempre, anche se la traccia non lo chiede.
3. **Che cosa chiede?**
   - Invarianti: $\pi P=\pi$ su ogni classe chiusa, zero fuori.
   - Probabilità o tempo di arrivo: una equazione per stato, guardando il primo passo.
   - Limite di $P(X_n=j)$: serve l'aperiodicità.
4. **Il risultato torna?** Le probabilità sommano a $1$. Il limite, se esiste, è invariante.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-markov"></div>

## 📄 Le regole che servono sempre

Con un numero finito di stati:

| Situazione | Conclusione |
|---|---|
| una sola classe chiusa | una sola invariante, nulla fuori dalla classe |
| più classi chiuse | infinite invarianti: combinazioni convesse |
| una sola classe chiusa, aperiodica | $P(X_n=j)\to\pi_j$ da ogni partenza |
| classe chiusa periodica | nessun limite in generale, convergono le medie |
| catena irriducibile | tempo medio di ritorno in $i$ uguale a $\frac1{\pi_i}$ |
| colonne a somma $1$ | l'uniforme è invariante |
| $\pi_ip_{ij}=\pi_jp_{ji}$ per ogni $i,j$ | $\pi$ è invariante |

> [!WARNING]
> **Attenzione:** $\pi P=\pi$ si scrive con le **colonne** di $P$: per $\pi_j$ sommi chi **arriva** in $j$. Le equazioni del primo passo usano invece le **righe**: chi **parte** da $i$.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐ Tutte le invarianti

Classificare gli stati e trovare tutte le distribuzioni invarianti della catena su $\{1,2,3,4,5\}$ con matrice

$$
P=\begin{pmatrix}0&0&0&0&1\\\frac14&\frac14&0&\frac12&0\\0&0&\frac12&\frac12&0\\0&0&1&0&0\\1&0&0&0&0\end{pmatrix}
$$

([Padova, 7 giugno 2001, es. 1](http://www.math.unipd.it/~daipra/didattica/modB01/070601B.pdf)).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il grafo.** Le frecce sono $1\leftrightarrow5$, $3\leftrightarrow4$, un anello su $3$, un anello su $2$, e da $2$ verso $1$ e verso $4$. Nessuna freccia torna in $2$ da altri stati.

**Passo 2 – Le classi.**
- $\{1,5\}$ è chiusa: ricorrente, con periodo $2$.
- $\{3,4\}$ è chiusa: ricorrente e aperiodica, perché $p_{33}>0$.
- $\{2\}$ non è chiusa: transitoria.

**Passo 3 – Invariante su $\{1,5\}$.** $\pi_1=\pi_5$, quindi $\left(\frac12,\frac12\right)$.

**Passo 4 – Invariante su $\{3,4\}$.** In $4$ si arriva solo da $3$ (fuori da $2$, che ha peso $0$):
$$
\pi_4=\frac12\pi_3.
$$
Con $\pi_3+\pi_4=1$ ottengo $\pi_3=\frac23$ e $\pi_4=\frac13$.

**Passo 5 – Tutte.** Gli stati transitori hanno peso $0$. Le invarianti sono le combinazioni convesse delle due, con $\alpha\in[0,1]$:
$$
\pi=\left(\frac\alpha2,\ 0,\ \frac{2(1-\alpha)}3,\ \frac{1-\alpha}3,\ \frac\alpha2\right).
$$

**Verifica sullo stato 3.** $(\pi P)_3=\frac12\cdot\frac{2(1-\alpha)}3+\frac{1-\alpha}3=\frac{2(1-\alpha)}3$. ✓

</details>

### Modello 2 ⭐⭐ Aspettare tre teste di fila

Si lancia una moneta equa. Calcolare il numero medio di lanci per vedere tre teste consecutive. (Roma Tre, [7 febbraio 2017, es. 5](http://www.mat.uniroma3.it/users/caputo/didattica/cp410/sol_esame2_cp410_2016.pdf), che lo risolve con le martingale.)

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Gli stati.** Conta solo quante teste consecutive ho appena visto: $0,1,2,3$. Lo stato $3$ è l'arrivo. Da $i<3$ vado in $i+1$ con probabilità $\frac12$ e torno in $0$ con probabilità $\frac12$.

**Passo 2 – Il tempo medio è finito.** Lo spazio è finito e da ogni stato si raggiunge $3$. In ogni blocco di tre lanci la probabilità di arrivare è almeno $\frac18$, quindi il tempo è dominato da tre volte una geometrica.

**Passo 3 – Il primo passo.** Sia $k_i$ il tempo medio partendo da $i$, con $k_3=0$:
$$
\begin{cases}
k_0=1+\frac12k_1+\frac12k_0\\
k_1=1+\frac12k_2+\frac12k_0\\
k_2=1+\frac12k_0
\end{cases}
$$

**Passo 4 – Risolvo dal basso.** Sostituisco $k_2$ nella seconda:
$$
\begin{aligned}
k_1&=1+\frac12\left(1+\frac12k_0\right)+\frac12k_0\\
&=\frac32+\frac34k_0.
\end{aligned}
$$
Dalla prima, $k_0=2+k_1=\frac72+\frac34k_0$. Quindi $\frac14k_0=\frac72$.

**Conclusione.** $k_0=14$ lanci in media.

**Verifica.** $k_2=8$ e $k_1=12$: più sono avanti, meno aspetto, e $k_0=1+6+7=14$. ✓ La soluzione di Roma Tre dà $2^3+2^2+2=14$.

</details>

### Modello 3 ⭐⭐⭐ Infiniti stati e bilancio dettagliato

Catena su $\N=\{0,1,2,\dots\}$ con $p_{n,n+1}=\frac1{n+1}$ per $n\ge0$ e $p_{n,n-1}=\frac n{n+1}$ per $n\ge1$. Trovare classi, periodo e una distribuzione $\pi$ che soddisfi il bilancio dettagliato. ([Padova, 7 giugno 2001, es. 2](http://www.math.unipd.it/~daipra/didattica/modB01/070601B.pdf))

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Classi.** Da ogni $n$ si va in $n+1$, e da ogni $n\ge1$ si va in $n-1$, con probabilità positiva. Tutti gli stati comunicano: la catena è irriducibile.

**Passo 2 – Periodo.** Ogni passo cambia la parità. Un ritorno richiede un numero pari di passi, e $0\to1\to0$ ne usa due. Il periodo è $2$. Quindi $P(X_n=j)$ non può convergere a un limite positivo.

**Passo 3 – Bilancio dettagliato.** Basta imporlo tra vicini, per $n\ge1$:
$$
\begin{aligned}
\pi_{n-1}\cdot\frac1n&=\pi_n\cdot\frac n{n+1},\\
\pi_n&=\frac{n+1}{n^2}\,\pi_{n-1}.
\end{aligned}
$$

**Passo 4 – Itero.**
$$
\begin{aligned}
\pi_n&=\pi_0\prod_{k=1}^n\frac{k+1}{k^2}\\
&=\pi_0\,\frac{(n+1)!}{(n!)^2}\\
&=\pi_0\,\frac{n+1}{n!}.
\end{aligned}
$$

**Passo 5 – Normalizzo.**
$$
\begin{aligned}
\sum_{n\ge0}\frac{n+1}{n!}&=\sum_{n\ge1}\frac1{(n-1)!}+\sum_{n\ge0}\frac1{n!}\\
&=2e.
\end{aligned}
$$

**Conclusione.** $\pi_n=\frac{n+1}{2e\,n!}$. Il bilancio dettagliato implica $\pi P=\pi$, e la catena è irriducibile: $\pi$ è l'unica distribuzione invariante.

**Verifica in $0$.** In $0$ si arriva solo da $1$: $\pi_1\cdot\frac12=\frac2{2e}\cdot\frac12=\frac1{2e}=\pi_0$. ✓

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Le classi sono…, chiuse sono…". "Gli stati transitori hanno peso nullo". "La classe è aperiodica perché…". "Il tempo medio è finito perché…", prima di manipolare le equazioni.

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Palline tra due urne

Sugli stati $\{0,1,\dots,m\}$ sia $p_{i,i+1}=1-\frac im$ e $p_{i,i-1}=\frac im$ (modello di Ehrenfest). Trovare una distribuzione che soddisfi il bilancio dettagliato. (Padova, eserciziario Dai Pra, es. 3.8)

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

$\pi_i=\binom mi2^{-m}$, la binomiale $\text{Bin}\left(m,\frac12\right)$. L'equazione tra vicini è $\pi_i(m-i)=\pi_{i+1}(i+1)$.

</details>

### Prova 2 ⭐⭐⭐ Salire o ricominciare

Catena su $\N$ con $p_{n,n+1}=\frac1{n+1}$ e $p_{n,0}=\frac n{n+1}$. Trovare l'invariante, dire se è unica e calcolare il tempo medio di ritorno in $0$. (Padova, 4 settembre 2001, es. 4, con una domanda in più)

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

Per $n\ge1$ si arriva in $n$ solo da $n-1$: $\pi_n=\frac1n\pi_{n-1}$, quindi $\pi_n=\frac{e^{-1}}{n!}$, cioè $\text{Pois}(1)$. È unica perché la catena è irriducibile. Il tempo medio di ritorno in $0$ è $\frac1{\pi_0}=e$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
