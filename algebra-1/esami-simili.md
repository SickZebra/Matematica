# 🏋️ Algebra I – Esercizi simili

Esercizi di allenamento nello stile degli scritti di Algebra. **Prova da solo**, poi apri lo svolgimento.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/algebra-1/esami-svolti.md).

**Indice**

- Aritmetica: esercizi 1–4
- Gruppi: esercizi 5–9
- Anelli e campi: esercizi 10–12

---

## Aritmetica

### Esercizio 1 ⭐ MCD e identità di Bézout

Calcolare $d = \operatorname{MCD}(252, 198)$ con l'algoritmo di Euclide e trovare $x, y\in\Z$ con $252x + 198y = d$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Bézout ed Euclide esteso](/algebra-1/basi-teoria.md#_2-divisibilità-negli-interi).

**Passo 1 – Divisioni successive.**
$$
\begin{aligned}
252 &= 1\cdot198 + 54 \\
198 &= 3\cdot54 + 36 \\
54 &= 1\cdot36 + 18 \\
36 &= 2\cdot18 + 0
\end{aligned}
$$
L'ultimo resto non nullo è $d = 18$.

**Passo 2 – Risalita.**
$$
\begin{aligned}
18 &= 54 - 36 \\
&= 54 - (198 - 3\cdot54) = 4\cdot54 - 198 \\
&= 4\,(252 - 198) - 198 \\
&= 4\cdot252 - 5\cdot198 .
\end{aligned}
$$
Quindi $x = 4$, $y = -5$.

**Verifica.** $4\cdot252 = 1008$, $5\cdot198 = 990$, differenza $18$. ✓ Con le fattorizzazioni: $252 = 2^2\cdot3^2\cdot7$, $198 = 2\cdot3^2\cdot11$, MCD $= 2\cdot3^2 = 18$. ✓

</details>

---

### Esercizio 2 ⭐ Inverso modulo 43

Calcolare l'inverso di $17$ modulo $43$ e risolvere $17x\equiv5 \pmod{43}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Invertibili modulo $n$](/algebra-1/basi-teoria.md#_3-congruenze).

**Passo 1 – Euclide.** $43 = 2\cdot17 + 9$, $\ 17 = 1\cdot9 + 8$, $\ 9 = 1\cdot8 + 1$. Il MCD è $1$: l'inverso esiste.

**Passo 2 – Risalita.**
$$
\begin{aligned}
1 &= 9 - 8 = 9 - (17 - 9) = 2\cdot9 - 17 \\
&= 2\,(43 - 2\cdot17) - 17 = 2\cdot43 - 5\cdot17 .
\end{aligned}
$$
Quindi $17\cdot(-5)\equiv1$, cioè $17^{-1}\equiv-5\equiv38 \pmod{43}$.

**Passo 3 – Congruenza.** Moltiplicando per $38$: $x\equiv5\cdot38 = 190\equiv190 - 4\cdot43 = 18 \pmod{43}$.

**Verifica.** $17\cdot18 = 306 = 7\cdot43 + 5$. ✓

</details>

---

### Esercizio 3 ⭐⭐ Sistema di congruenze (teorema cinese)

Risolvere il sistema
$$
\begin{cases}
x\equiv2 \pmod3 \\
x\equiv3 \pmod5 \\
x\equiv2 \pmod7
\end{cases}
$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema cinese del resto](/algebra-1/basi-teoria.md#_3-congruenze).

**Passo 1 – Ipotesi.** $3, 5, 7$ sono a due a due coprimi: c'è un'unica soluzione modulo $N = 105$.

**Passo 2 – Costruzione.** $N_1 = 35$, $N_2 = 21$, $N_3 = 15$. Inversi:

- $35\equiv2 \pmod3$, inverso $y_1 = 2$ (perché $2\cdot2 = 4\equiv1$);
- $21\equiv1 \pmod5$, inverso $y_2 = 1$;
- $15\equiv1 \pmod7$, inverso $y_3 = 1$.

$$
\begin{aligned}
x &= 2\cdot35\cdot2 + 3\cdot21\cdot1 + 2\cdot15\cdot1 \\
&= 140 + 63 + 30 = 233 \\
&\equiv 233 - 2\cdot105 = 23 \pmod{105}.
\end{aligned}
$$

**Verifica.** $23 = 7\cdot3 + 2$ ✓, $\ 23 = 4\cdot5 + 3$ ✓, $\ 23 = 3\cdot7 + 2$ ✓.

> [!TIP]
> **Metodo alternativo (sostituzioni successive):** dalla prima e dalla terza $x\equiv2 \pmod{21}$, cioè $x = 2 + 21t$; nella seconda $2 + t\equiv3 \pmod 5$, quindi $t = 1$ e $x = 23$. Spesso è più veloce.

</details>

---

### Esercizio 4 ⭐ Potenze modulo n

Calcolare l'ultima cifra di $7^{222}$ e il resto di $3^{100}$ nella divisione per $7$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Eulero–Fermat](/algebra-1/basi-teoria.md#_3-congruenze).

**Ultima cifra di $7^{222}$.** Serve $7^{222}\bmod10$. $\operatorname{MCD}(7,10) = 1$ e $\varphi(10) = 4$, quindi $7^4\equiv1$. Poiché $222 = 4\cdot55 + 2$:
$$7^{222}\equiv7^2 = 49\equiv9 \pmod{10}.$$
L'ultima cifra è **9**.

**Resto di $3^{100}$ modulo $7$.** Per Fermat $3^6\equiv1$; $100 = 6\cdot16 + 4$:
$$3^{100}\equiv3^4 = 81 = 11\cdot7 + 4\equiv4 \pmod7.$$

**Verifica (ciclo delle potenze).** Le ultime cifre di $7^k$ ciclano con periodo 4: $7, 9, 3, 1$. Il secondo elemento del ciclo è $9$. ✓

</details>

---

## Gruppi

### Esercizio 5 ⭐⭐ Ordine e segno di una permutazione

In $S_9$ sia $\sigma = (1\ 3\ 5)(2\ 6)(4\ 7\ 8\ 9)$. Calcolare ordine e segno di $\sigma$. Poi scrivere in cicli disgiunti $\tau = (1\ 2\ 3)(3\ 4\ 5)\in S_5$ (composizione da destra a sinistra).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Cicli, ordine e segno](/algebra-1/basi-teoria.md#_9-gruppi-di-permutazioni).

**Ordine di $\sigma$.** I cicli sono disgiunti, di lunghezze $3, 2, 4$:
$$\operatorname{ord}\sigma = \operatorname{mcm}(3, 2, 4) = 12.$$

**Segno di $\sigma$.** $\operatorname{sgn} = (-1)^{2}\cdot(-1)^{1}\cdot(-1)^{3} = 1\cdot(-1)\cdot(-1) = +1$: $\sigma$ è **pari**, $\sigma\in A_9$.

**Verifica con $(-1)^{n-c}$:** $n = 9$ e i cicli sono $3$ (nessun punto fisso, perché $3 + 2 + 4 = 9$): $(-1)^{6} = +1$. ✓

**Composizione $\tau$.** Si applica prima $(3\ 4\ 5)$, poi $(1\ 2\ 3)$:

| $i$ | dopo $(3\,4\,5)$ | dopo $(1\,2\,3)$ |
|---|---|---|
| 1 | 1 | 2 |
| 2 | 2 | 3 |
| 3 | 4 | 4 |
| 4 | 5 | 5 |
| 5 | 3 | 1 |

Quindi $\tau = (1\ 2\ 3\ 4\ 5)$, un $5$-ciclo: ordine $5$, pari (prodotto di due $3$-cicli, entrambi pari). ✓

</details>

---

### Esercizio 6 ⭐⭐ Sottogruppi di un gruppo ciclico

Elencare tutti i sottogruppi di $\Z/12\Z$ con i loro generatori. Quanti generatori ha $\Z/12\Z$? Qual è l'ordine di $[8]$?

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Struttura dei gruppi ciclici](/algebra-1/basi-teoria.md#_5-gruppi-ciclici-e-ordine).

**Sottogruppi.** Per ogni divisore $d$ di $12$ c'è un unico sottogruppo di ordine $d$, generato da $[12/d]$:

| Ordine $d$ | Sottogruppo |
|---|---|
| 1 | $\{[0]\}$ |
| 2 | $\langle[6]\rangle = \{0, 6\}$ |
| 3 | $\langle[4]\rangle = \{0, 4, 8\}$ |
| 4 | $\langle[3]\rangle = \{0, 3, 6, 9\}$ |
| 6 | $\langle[2]\rangle = \{0, 2, 4, 6, 8, 10\}$ |
| 12 | $\Z/12\Z$ |

**Generatori.** Le classi $[k]$ con $\operatorname{MCD}(k, 12) = 1$: $[1], [5], [7], [11]$. Sono $\varphi(12) = 12\,(1 - \tfrac12)(1 - \tfrac13) = 4$. ✓

**Ordine di $[8]$.** $\dfrac{12}{\operatorname{MCD}(12, 8)} = \dfrac{12}{4} = 3$. Infatti $[8] + [8] + [8] = [24] = [0]$, e $\langle[8]\rangle = \{0, 8, 4\} = \langle[4]\rangle$. ✓

</details>

---

### Esercizio 7 ⭐⭐ Un quoziente di C* con il primo teorema di isomorfismo

Sia $S^1 = \{z\in\C : \abs z = 1\}$. Dimostrare che $S^1$ è un sottogruppo normale di $(\C^*, \cdot)$ e che $\C^*/S^1\cong(\R_{>0}, \cdot)$.

<details>
<summary>💡 Suggerimento</summary>

Cerca un omomorfismo suriettivo $\C^*\to\R_{>0}$ con nucleo $S^1$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Primo teorema di isomorfismo](/algebra-1/basi-teoria.md#_8-teoremi-di-isomorfismo).

**Passo 1 – Omomorfismo.** $f : \C^*\to\R_{>0}$, $f(z) = \abs z$. È un omomorfismo perché $\abs{zw} = \abs z\abs w$.

**Passo 2 – Suriettività.** Ogni $r > 0$ è $f(r)$.

**Passo 3 – Nucleo.** $\ker f = \{z : \abs z = 1\} = S^1$. Il nucleo di un omomorfismo è sempre normale (e qui $\C^*$ è comunque abeliano).

**Passo 4 – Conclusione.** Per il primo teorema di isomorfismo $\C^*/S^1\cong\R_{>0}$.

> [!TIP]
> **Intuizione:** in forma polare $z = re^{i\theta}$. Quozientare per $S^1$ significa "dimenticare l'angolo": resta solo il modulo $r$.

</details>

---

### Esercizio 8 ⭐⭐⭐ Nessun gruppo di ordine 30 è semplice

Dimostrare che nessun gruppo di ordine $30$ è semplice.

<details>
<summary>💡 Suggerimento</summary>

Elenca i valori possibili di $n_3$ e $n_5$. Se entrambi fossero diversi da $1$, quanti elementi di ordine $3$ e $5$ ci sarebbero?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teoremi di Sylow e conteggio degli elementi](/algebra-1/basi-teoria.md#_11-teoremi-di-sylow).

**Passo 1 – Valori possibili.** $30 = 2\cdot3\cdot5$.

- $n_5\mid6$ e $n_5\equiv1 \pmod5$: $n_5\in\{1, 6\}$.
- $n_3\mid10$ e $n_3\equiv1 \pmod3$: $n_3\in\{1, 10\}$.

**Passo 2 – Supponiamo per assurdo** $G$ semplice. Allora nessun Sylow è normale: $n_5 = 6$ e $n_3 = 10$.

**Passo 3 – Conteggio.** Due sottogruppi distinti di ordine primo $p$ si intersecano solo nell'identità (per Lagrange). Quindi:

- $6$ sottogruppi di ordine $5$ danno $6\cdot4 = 24$ elementi di ordine $5$;
- $10$ sottogruppi di ordine $3$ danno $10\cdot2 = 20$ elementi di ordine $3$.

In tutto $44 > 30$ elementi: assurdo.

**Conclusione.** $n_3 = 1$ oppure $n_5 = 1$: almeno un Sylow è normale e non banale, e $G$ non è semplice. $\square$

> [!NOTE]
> Si può dire di più: un sottogruppo $P_3P_5$ di ordine $15$ esiste sempre ed è normale (indice 2), ed è ciclico per l'[esempio della teoria](/algebra-1/basi-teoria.md#_11-teoremi-di-sylow).

</details>

---

### Esercizio 9 ⭐⭐ Gruppi abeliani di ordine 72

Classificare i gruppi abeliani di ordine $72$, scrivendoli sia con i divisori elementari sia con i fattori invarianti.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema di struttura](/algebra-1/basi-teoria.md#_12-gruppi-abeliani-finitamente-generati).

**Passo 1 – Fattorizzazione.** $72 = 2^3\cdot3^2$. Le partizioni di $3$ sono $3,\ 2+1,\ 1+1+1$; quelle di $2$ sono $2,\ 1+1$. In tutto $3\cdot2 = 6$ gruppi.

**Passo 2 – Tabella.** I fattori invarianti si ottengono accoppiando le potenze più alte di ciascun primo (teorema cinese):

| Divisori elementari | Fattori invarianti |
|---|---|
| $\Z/8\oplus\Z/9$ | $\Z/72$ |
| $\Z/8\oplus\Z/3\oplus\Z/3$ | $\Z/3\oplus\Z/24$ |
| $\Z/2\oplus\Z/4\oplus\Z/9$ | $\Z/2\oplus\Z/36$ |
| $\Z/2\oplus\Z/4\oplus\Z/3\oplus\Z/3$ | $\Z/6\oplus\Z/12$ |
| $\Z/2\oplus\Z/2\oplus\Z/2\oplus\Z/9$ | $\Z/2\oplus\Z/2\oplus\Z/18$ |
| $(\Z/2)^3\oplus(\Z/3)^2$ | $\Z/2\oplus\Z/6\oplus\Z/6$ |

**Verifica.** In ogni riga a destra i fattori si dividono in catena ($3\mid24$, $2\mid36$, $6\mid12$, $2\mid2\mid18$, $2\mid6\mid6$) e il prodotto è $72$. ✓

</details>

---

## Anelli e campi

### Esercizio 10 ⭐⭐ Il quoziente degli interi di Gauss

Dimostrare che $\Z[x]/(x^2 + 1)\cong\Z[i]$. Dedurre che $(x^2 + 1)$ è primo ma non massimale in $\Z[x]$, e trovare un ideale massimale che lo contiene.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Primo teorema di isomorfismo per anelli](/algebra-1/basi-teoria.md#_13-anelli-ideali-quozienti), [primi e massimali](/algebra-1/basi-teoria.md#_14-ideali-primi-e-massimali).

**Passo 1 – Omomorfismo.** $\varphi : \Z[x]\to\Z[i]$, $p\mapsto p(i)$. È suriettivo: $a + bi = \varphi(a + bx)$.

**Passo 2 – Nucleo.** Chiaramente $(x^2 + 1)\subseteq\ker\varphi$. Viceversa, poiché $x^2 + 1$ è **monico**, si può dividere in $\Z[x]$: $p = (x^2+1)q + (a + bx)$ con $a, b\in\Z$. Se $p(i) = 0$, allora $a + bi = 0$, cioè $a = b = 0$. Quindi $\ker\varphi = (x^2 + 1)$, e $\Z[x]/(x^2+1)\cong\Z[i]$.

**Passo 3 – Primo, non massimale.** $\Z[i]\subset\C$ è un dominio, quindi $(x^2 + 1)$ è primo. Ma $\Z[i]$ non è un campo ($2$ non ha inverso in $\Z[i]$), quindi non è massimale.

**Passo 4 – Un massimale che lo contiene.** Si prende $M = (3, x^2 + 1)$. Per il terzo teorema di isomorfismo
$$\Z[x]/M\cong\Z[i]/(3)\cong\mathbb F_3[x]/(x^2 + 1).$$
In $\mathbb F_3$ il polinomio $x^2 + 1$ non ha radici ($0^2 + 1 = 1$, $1^2 + 1 = 2$, $2^2 + 1 = 5\equiv2$), quindi è irriducibile di grado 2: il quoziente è il campo $\mathbb F_9$, e $M$ è massimale. ✓

> [!WARNING]
> **Attenzione:** con $2$ al posto di $3$ non funziona: $x^2 + 1 = (x + 1)^2$ in $\mathbb F_2[x]$, e $\mathbb F_2[x]/((x+1)^2)$ ha divisori dello zero.

</details>

---

### Esercizio 11 ⭐⭐ Irriducibilità in Q[x]

Stabilire se sono irriducibili in $\Q[x]$:
$$f = x^3 - 3x + 1, \qquad g = x^4 + 10x + 5, \qquad h = x^4 + x + 1.$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Radici razionali, Eisenstein, riduzione modulo $p$](/algebra-1/basi-teoria.md#_16-anelli-di-polinomi-e-irriducibilità).

**$f$ (grado 3).** È irriducibile se e solo se non ha radici razionali. Le uniche candidate sono $\pm1$: $f(1) = -1$, $f(-1) = 3$. Nessuna radice: **irriducibile**.

**$g$ (Eisenstein con $p = 5$).** $5\nmid1$ (coefficiente direttore), $5\mid0, 0, 10, 5$, e $25\nmid5$. **Irriducibile**.

**$h$ (riduzione modulo 2).** In $\mathbb F_2[x]$, $\bar h = x^4 + x + 1$ non ha radici ($\bar h(0) = \bar h(1) = 1$). L'unico irriducibile di grado 2 su $\mathbb F_2$ è $x^2 + x + 1$, e $(x^2 + x + 1)^2 = x^4 + x^2 + 1\ne\bar h$. Quindi $\bar h$ è irriducibile; poiché il coefficiente direttore è $1$, $h$ è **irriducibile** in $\Q[x]$.

> [!WARNING]
> **Attenzione:** per un grado $4$ "nessuna radice" **non** basta: potrebbe spezzarsi in due quadratici. Per questo per $h$ si è dovuto escludere anche il quadrato di $x^2 + x + 1$.

</details>

---

### Esercizio 12 ⭐⭐⭐ Estensioni di campi e il campo con 8 elementi

(a) Calcolare $[\Q(\sqrt2,\sqrt3):\Q]$ e il polinomio minimo di $\alpha = \sqrt2 + \sqrt3$. (b) In $\mathbb F_8 = \mathbb F_2[x]/(x^3 + x + 1)$, detta $\beta$ la classe di $x$, calcolare $\beta^{-1}$ e l'ordine di $\beta$ nel gruppo moltiplicativo.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Formula delle torri e polinomio minimo](/algebra-1/basi-teoria.md#_17-estensioni-di-campi), [campi finiti](/algebra-1/basi-teoria.md#_18-campi-di-spezzamento-e-campi-finiti).

**(a) Passo 1 – Torre.** $[\Q(\sqrt2):\Q] = 2$ ($x^2 - 2$ è irriducibile: Eisenstein con $p = 2$). Se fosse $\sqrt3 = a + b\sqrt2$ con $a, b\in\Q$, quadrando $3 = a^2 + 2b^2 + 2ab\sqrt2$, quindi $ab = 0$: con $b = 0$, $\sqrt3\in\Q$; con $a = 0$, $\sqrt{3/2}\in\Q$; entrambi assurdi. Quindi $[\Q(\sqrt2,\sqrt3):\Q(\sqrt2)] = 2$ e per le torri il grado è $4$.

**(a) Passo 2 – Polinomio minimo di $\alpha$.**
$$
\begin{aligned}
\alpha^2 &= 5 + 2\sqrt6 \\
(\alpha^2 - 5)^2 &= 24 \\
\alpha^4 - 10\alpha^2 + 1 &= 0 .
\end{aligned}
$$
Inoltre $\Q(\alpha) = \Q(\sqrt2,\sqrt3)$: da $\alpha^3 = 11\sqrt2 + 9\sqrt3$ si ricava $\sqrt2 = \tfrac{\alpha^3 - 9\alpha}{2}$. Quindi $[\Q(\alpha):\Q] = 4$, e il polinomio monico $x^4 - 10x^2 + 1$ di grado $4$ che annulla $\alpha$ è il polinomio minimo.

**(b) Inverso.** Nel quoziente $\beta^3 = \beta + 1$ (in caratteristica $2$, $-1 = 1$). Allora
$$\beta(\beta^2 + 1) = \beta^3 + \beta = (\beta + 1) + \beta = 1,$$
quindi $\beta^{-1} = \beta^2 + 1$.

**(b) Ordine.** $\mathbb F_8^*$ ha ordine $7$, primo. Per Lagrange l'ordine di $\beta\ne1$ è $7$: $\beta$ è un **generatore**.

**Verifica:** $\beta^7 = \beta\cdot(\beta^3)^2 = \beta(\beta + 1)^2 = \beta(\beta^2 + 1) = 1$. ✓

</details>
