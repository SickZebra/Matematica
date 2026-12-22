# 🏋️ Geometria I – Esercizi simili

Esercizi di allenamento nello stile degli scritti di Geometria. **Prova da solo**, poi apri lo svolgimento.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/geometria-1/esami-svolti.md).

**Indice**

- Endomorfismi: esercizi 1–4
- Forme bilineari e spazi euclidei: esercizi 5–7
- Geometria affine ed euclidea: esercizi 8–10
- Quadriche e proiettivo: esercizi 11–12

---

## Endomorfismi

### Esercizio 1 ⭐ Diagonalizzare una matrice 3×3

Stabilire se la matrice
$$A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 3 & 0 \\ 2 & -4 & 2 \end{pmatrix}$$
è diagonalizzabile su $\R$ e, in caso affermativo, trovare $P$ invertibile e $D$ diagonale con $P^{-1}AP = D$.

<details>
<summary>💡 Suggerimento</summary>

La terza colonna ha un solo elemento non nullo: sviluppa il determinante lungo quella colonna.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Autovalori](/geometria-1/basi-teoria.md#_1-autovalori-e-autovettori), [criterio di diagonalizzabilità](/geometria-1/basi-teoria.md#_2-diagonalizzabilità).

**Passo 1 – Polinomio caratteristico.** Sviluppando lungo la terza colonna (Laplace):
$$
\begin{aligned}
p_A(\lambda) &= (2 - \lambda)\det\begin{pmatrix} 1-\lambda & 2 \\ 0 & 3-\lambda \end{pmatrix} \\
&= (2-\lambda)(1-\lambda)(3-\lambda).
\end{aligned}
$$
**Verifica:** $1 + 2 + 3 = 6 = \operatorname{tr}A$ e $1\cdot 2\cdot 3 = 6 = \det A$. ✓

**Passo 2 – Conclusione.** Tre autovalori **distinti** in $\R$: per l'[indipendenza degli autovettori](/geometria-1/basi-teoria.md#_1-autovalori-e-autovettori), $A$ è diagonalizzabile.

**Passo 3 – Autovettori.**

- $\lambda = 1$: $A - I = \begin{pmatrix} 0 & 2 & 0 \\ 0 & 2 & 0 \\ 2 & -4 & 1 \end{pmatrix}$ dà $y = 0$, $2x + z = 0$: $\vec v_1 = (1, 0, -2)$.
- $\lambda = 2$: $A - 2I = \begin{pmatrix} -1 & 2 & 0 \\ 0 & 1 & 0 \\ 2 & -4 & 0 \end{pmatrix}$ dà $x = y = 0$: $\vec v_2 = (0, 0, 1)$.
- $\lambda = 3$: $A - 3I = \begin{pmatrix} -2 & 2 & 0 \\ 0 & 0 & 0 \\ 2 & -4 & -1 \end{pmatrix}$ dà $x = y$, $z = -2x$: $\vec v_3 = (1, 1, -2)$.

**Passo 4 – Risultato.**
$$P = \begin{pmatrix} 1 & 0 & 1 \\ 0 & 0 & 1 \\ -2 & 1 & -2 \end{pmatrix}, \qquad D = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}.$$

**Verifica.** $A\vec v_3 = (1 + 2,\ 3,\ 2 - 4 - 4) = (3, 3, -6) = 3\vec v_3$. ✓

</details>

---

### Esercizio 2 ⭐⭐ Diagonalizzabilità con parametro

Al variare di $k \in \R$, stabilire per quali valori la matrice
$$A_k = \begin{pmatrix} 1 & 0 & 0 \\ k & 1 & 0 \\ 1 & k & 2 \end{pmatrix}$$
è diagonalizzabile. Per i valori in cui non lo è, scrivere la forma di Jordan.

<details>
<summary>💡 Suggerimento</summary>

La matrice è triangolare: gli autovalori si leggono sulla diagonale. Solo l'autovalore doppio va controllato.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Criterio di diagonalizzabilità](/geometria-1/basi-teoria.md#_2-diagonalizzabilità), [forma di Jordan](/geometria-1/basi-teoria.md#_4-forma-canonica-di-jordan).

**Passo 1 – Autovalori.** $A_k$ è triangolare inferiore: $p(\lambda) = (1-\lambda)^2(2-\lambda)$. Quindi $\lambda = 1$ con $m_a = 2$ e $\lambda = 2$ con $m_a = 1$ (che ha sempre $m_g = 1$).

**Passo 2 – Molteplicità geometrica di $\lambda = 1$.**
$$A_k - I = \begin{pmatrix} 0 & 0 & 0 \\ k & 0 & 0 \\ 1 & k & 1 \end{pmatrix}.$$

- Se $k \ne 0$: le righe $(k, 0, 0)$ e $(1, k, 1)$ sono indipendenti, quindi $\operatorname{rk} = 2$ e $m_g(1) = 3 - 2 = 1 < 2$. **Non** diagonalizzabile.
- Se $k = 0$: resta solo la riga $(1, 0, 1)$, quindi $\operatorname{rk} = 1$ e $m_g(1) = 2 = m_a(1)$. **Diagonalizzabile.**

**Passo 3 – Jordan per $k \ne 0$.** Per $\lambda = 1$ c'è $m_g = 1$ blocco con ordine totale $m_a = 2$:
$$J = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 2 \end{pmatrix}.$$

**Verifica per $k = 0$.** Base di autovettori: $(1, 0, -1)$ e $(0, 1, 0)$ per $\lambda = 1$, $(0, 0, 1)$ per $\lambda = 2$. Il determinante della matrice che li ha per colonne vale $1 \ne 0$. ✓

**Risultato:** diagonalizzabile se e solo se $k = 0$.

</details>

---

### Esercizio 3 ⭐⭐⭐ Base di Jordan

Determinare la forma canonica di Jordan, il polinomio minimo e una base di Jordan della matrice
$$C = \begin{pmatrix} 1 & 1 & 0 & 0 \\ -1 & 3 & 0 & 0 \\ 0 & 0 & 2 & 0 \\ 1 & 0 & 0 & 2 \end{pmatrix}.$$

<details>
<summary>💡 Suggerimento</summary>

Con $m_a = 4$ e $m_g = 2$ ci sono due possibilità, $(2,2)$ o $(3,1)$: decide il rango di $(C - 2I)^2$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Conteggio dei blocchi di Jordan e base di Jordan](/geometria-1/basi-teoria.md#_4-forma-canonica-di-jordan).

**Passo 1 – Polinomio caratteristico.** Le colonne 3 e 4 hanno un solo elemento non nullo, sulla diagonale. Sviluppando:
$$
\begin{aligned}
p(\lambda) &= (2-\lambda)^2\det\begin{pmatrix} 1-\lambda & 1 \\ -1 & 3-\lambda \end{pmatrix} \\
&= (2-\lambda)^2\big[(1-\lambda)(3-\lambda) + 1\big] \\
&= (2-\lambda)^2(\lambda^2 - 4\lambda + 4) \\
&= (\lambda - 2)^4 .
\end{aligned}
$$
**Verifica:** $\operatorname{tr}C = 8 = 4\cdot 2$. ✓

**Passo 2 – Ranghi delle potenze di $N = C - 2I$.**
$$N = \begin{pmatrix} -1 & 1 & 0 & 0 \\ -1 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{pmatrix},$$
$$N^2 = \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ -1 & 1 & 0 & 0 \end{pmatrix}, \qquad N^3 = 0.$$
Quindi $\operatorname{rk}N = 2$, $\operatorname{rk}N^2 = 1$, $\operatorname{rk}N^3 = 0$, cioè $d_1 = 2$, $d_2 = 3$, $d_3 = 4$.

**Passo 3 – Conteggio dei blocchi.**

- ordine $\ge 1$: $d_1 - d_0 = 2$;
- ordine $\ge 2$: $d_2 - d_1 = 1$;
- ordine $\ge 3$: $d_3 - d_2 = 1$;
- ordine $\ge 4$: $0$.

Un blocco di ordine $3$ e uno di ordine $1$:
$$J = J_3(2) \oplus J_1(2), \qquad \mu_C(\lambda) = (\lambda - 2)^3.$$

**Passo 4 – Base di Jordan.** Serve $\vec v_3 \notin \ker N^2$: $\vec e_1$ va bene perché $N^2\vec e_1 = (0,0,0,-1) \ne \vec 0$. Poi
$$
\begin{aligned}
\vec v_3 &= (1, 0, 0, 0), \\
\vec v_2 &= N\vec v_3 = (-1, -1, 0, 1), \\
\vec v_1 &= N\vec v_2 = (0, 0, 0, -1).
\end{aligned}
$$
Per il blocco di ordine $1$ serve un autovettore indipendente da $\vec v_1$: $\ker N = \langle\vec e_3, \vec e_4\rangle$, scegliamo $\vec e_3$.

Nella base $(\vec v_1, \vec v_2, \vec v_3, \vec e_3)$:
$$P = \begin{pmatrix} 0 & -1 & 1 & 0 \\ 0 & -1 & 0 & 0 \\ 0 & 0 & 0 & 1 \\ -1 & 1 & 0 & 0 \end{pmatrix},$$
$$P^{-1}CP = \begin{pmatrix} 2 & 1 & 0 & 0 \\ 0 & 2 & 1 & 0 \\ 0 & 0 & 2 & 0 \\ 0 & 0 & 0 & 2 \end{pmatrix}.$$

**Verifica.** $C\vec v_2 = (-1-1,\ 1-3,\ 0,\ -1+2) = (-2, -2, 0, 1) = 2\vec v_2 + \vec v_1$. ✓

</details>

---

### Esercizio 4 ⭐⭐ Polinomio minimo e inversa con Cayley–Hamilton

Sia
$$M = \begin{pmatrix} 2 & 0 & 0 \\ 1 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}.$$
(a) Trovare il polinomio minimo e dire se $M$ è diagonalizzabile. (b) Usando Cayley–Hamilton, scrivere $M^{-1}$ come polinomio in $M$ e calcolarla.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Polinomio minimo e Cayley–Hamilton](/geometria-1/basi-teoria.md#_3-polinomio-minimo-e-cayleyhamilton).

**Passo 1 – Polinomio caratteristico.** $M$ è triangolare: $p(\lambda) = -(\lambda-2)^2(\lambda-3)$.

**Passo 2 – Polinomio minimo.** $\mu_M$ ha le stesse radici di $p$, quindi è $(\lambda-2)(\lambda-3)$ oppure $(\lambda-2)^2(\lambda-3)$. Proviamo il primo:
$$
\begin{aligned}
&(M-2I)(M-3I) \\
&= \begin{pmatrix} 0 & 0 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} -1 & 0 & 0 \\ 1 & -1 & 0 \\ 0 & 0 & 0 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 0 & 0 \\ -1 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix} \ne 0.
\end{aligned}
$$
Quindi $\mu_M = (\lambda-2)^2(\lambda-3)$, che ha una radice **doppia**: per il [criterio del polinomio minimo](/geometria-1/basi-teoria.md#_3-polinomio-minimo-e-cayleyhamilton) $M$ **non** è diagonalizzabile.

**Passo 3 – Cayley–Hamilton.** Sviluppando, $(\lambda-2)^2(\lambda-3) = \lambda^3 - 7\lambda^2 + 16\lambda - 12$, e $p(M) = 0$ dà
$$
\begin{aligned}
M^3 - 7M^2 + 16M &= 12I \\
M\,(M^2 - 7M + 16I) &= 12I \\
M^{-1} &= \tfrac{1}{12}\,(M^2 - 7M + 16I).
\end{aligned}
$$

**Passo 4 – Calcolo.** $M^2 = \begin{pmatrix} 4 & 0 & 0 \\ 4 & 4 & 0 \\ 0 & 0 & 9 \end{pmatrix}$, quindi
$$M^{-1} = \frac{1}{12}\begin{pmatrix} 6 & 0 & 0 \\ -3 & 6 & 0 \\ 0 & 0 & 4 \end{pmatrix} = \begin{pmatrix} \tfrac12 & 0 & 0 \\ -\tfrac14 & \tfrac12 & 0 \\ 0 & 0 & \tfrac13 \end{pmatrix}.$$

**Verifica.** Riga 2 di $M$ per colonna 1 di $M^{-1}$: $1\cdot\tfrac12 + 2\cdot(-\tfrac14) = 0$. ✓ Gli elementi diagonali del prodotto valgono $1$. ✓

</details>

---

## Forme bilineari e spazi euclidei

### Esercizio 5 ⭐⭐ Gram–Schmidt e proiezione ortogonale

In $\R^4$ con il prodotto scalare standard sia $W = \langle\vec v_1, \vec v_2, \vec v_3\rangle$, con
$$\vec v_1 = (1,1,0,0),\quad \vec v_2 = (1,0,1,0),\quad \vec v_3 = (0,1,1,1).$$
(a) Trovare una base ortonormale di $W$. (b) Calcolare la proiezione ortogonale di $\vec w = (1,2,3,4)$ su $W$ e la distanza di $\vec w$ da $W$.

<details>
<summary>💡 Suggerimento</summary>

Gram–Schmidt. Per non trascinare frazioni puoi moltiplicare ogni $\vec u_k$ per uno scalare: l'ortogonalità non cambia.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Gram–Schmidt e proiezione ortogonale](/geometria-1/basi-teoria.md#_7-spazi-euclidei-e-gramschmidt).

**Passo 1 – $\vec u_1$.** $\vec u_1 = \vec v_1 = (1,1,0,0)$, con $\norm{\vec u_1}^2 = 2$.

**Passo 2 – $\vec u_2$.** $\langle\vec v_2, \vec u_1\rangle = 1$:
$$\vec u_2 = \vec v_2 - \tfrac12\vec u_1 = \big(\tfrac12, -\tfrac12, 1, 0\big).$$
Moltiplicando per $2$: $\vec u_2 = (1, -1, 2, 0)$, con $\norm{\vec u_2}^2 = 6$.

**Passo 3 – $\vec u_3$.** $\langle\vec v_3, \vec u_1\rangle = 1$ e $\langle\vec v_3, \vec u_2\rangle = -1 + 2 = 1$:
$$
\begin{aligned}
\vec u_3 &= \vec v_3 - \tfrac12\vec u_1 - \tfrac16\vec u_2 \\
&= \big(-\tfrac23, \tfrac23, \tfrac23, 1\big).
\end{aligned}
$$
Moltiplicando per $3$: $\vec u_3 = (-2, 2, 2, 3)$, con $\norm{\vec u_3}^2 = 21$.

**Verifica ortogonalità:** $\vec u_1\cdot\vec u_3 = -2 + 2 = 0$, $\ \vec u_2\cdot\vec u_3 = -2 - 2 + 4 = 0$. ✓

**Base ortonormale:**
$$\tfrac{1}{\sqrt2}(1,1,0,0),\quad \tfrac{1}{\sqrt6}(1,-1,2,0),\quad \tfrac{1}{\sqrt{21}}(-2,2,2,3).$$

**Passo 4 – Proiezione.** $\vec w\cdot\vec u_1 = 3$, $\ \vec w\cdot\vec u_2 = 5$, $\ \vec w\cdot\vec u_3 = 20$:
$$
\begin{aligned}
\pi_W(\vec w) &= \tfrac32\vec u_1 + \tfrac56\vec u_2 + \tfrac{20}{21}\vec u_3 \\
&= \tfrac17\,(3, 18, 25, 20).
\end{aligned}
$$
(Prima componente: $\tfrac32 + \tfrac56 - \tfrac{40}{21} = \tfrac{63 + 35 - 80}{42} = \tfrac37$; le altre allo stesso modo.)

**Passo 5 – Distanza.** $\vec w - \pi_W(\vec w) = \tfrac17(4, -4, -4, 8) = \tfrac47(1,-1,-1,2)$:
$$d(\vec w, W) = \tfrac47\sqrt{1+1+1+4} = \frac{4}{\sqrt7}.$$

**Verifica:** $(1,-1,-1,2)$ è ortogonale a $\vec v_1$ ($1 - 1 = 0$), a $\vec v_2$ ($1 - 1 = 0$) e a $\vec v_3$ ($-1 - 1 + 2 = 0$). ✓

</details>

---

### Esercizio 6 ⭐⭐ Segnatura con parametro

Al variare di $k \in \R$, determinare la segnatura della forma quadratica
$$q_k(x, y, z) = x^2 + 2xy + k\,y^2 + 2yz + z^2.$$
Per quali $k$ è definita positiva?

<details>
<summary>💡 Suggerimento</summary>

Prova a completare i quadrati raggruppando i termini con $x$ e quelli con $z$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema di Sylvester e criterio di Jacobi](/geometria-1/basi-teoria.md#_6-teorema-di-sylvester-e-segnatura).

**Metodo 1 – Completamento dei quadrati.**
$$
\begin{aligned}
q_k &= (x^2 + 2xy + y^2) + (z^2 + 2yz + y^2) + (k - 2)\,y^2 \\
&= (x + y)^2 + (z + y)^2 + (k-2)\,y^2 .
\end{aligned}
$$
Le forme lineari $x + y$, $z + y$, $y$ sono indipendenti (la matrice dei coefficienti è triangolare con diagonale non nulla). Quindi la segnatura si legge dal segno di $k - 2$:

| $k$ | Segnatura $(p, r, z)$ | Tipo |
|---|---|---|
| $k > 2$ | $(3, 0, 0)$ | definita positiva |
| $k = 2$ | $(2, 0, 1)$ | semidefinita positiva |
| $k < 2$ | $(2, 1, 0)$ | indefinita |

**Metodo 2 – Minori principali (verifica).** La matrice è
$$B_k = \begin{pmatrix} 1 & 1 & 0 \\ 1 & k & 1 \\ 0 & 1 & 1 \end{pmatrix},$$
con $D_1 = 1$, $D_2 = k - 1$, $D_3 = k - 2$. Per [Jacobi](/geometria-1/basi-teoria.md#_6-teorema-di-sylvester-e-segnatura) è definita positiva se e solo se $k - 1 > 0$ e $k - 2 > 0$, cioè $k > 2$. ✓ Per $1 < k < 2$ la successione $1, 1, +, -$ ha un cambio di segno: un autovalore negativo. ✓

> [!WARNING]
> **Attenzione:** per $k = 1$ si ha $D_2 = 0$ e Jacobi non si applica. Il completamento dei quadrati invece funziona per ogni $k$: è il metodo più robusto con i parametri.

</details>

---

### Esercizio 7 ⭐⭐ Teorema spettrale all'opera

Diagonalizzare con una matrice **ortogonale** la matrice simmetrica
$$S = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}.$$

<details>
<summary>💡 Suggerimento</summary>

$S - I$ ha tutte le righe uguali. Che rango ha? Che cosa ti dice su $\lambda = 1$?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema spettrale](/geometria-1/basi-teoria.md#_8-teorema-spettrale), [Gram–Schmidt](/geometria-1/basi-teoria.md#_7-spazi-euclidei-e-gramschmidt).

**Passo 1 – Autovalori senza polinomio caratteristico.** $S - I$ ha tre righe $(1,1,1)$: rango $1$, quindi $\lambda = 1$ ha $m_g = 2$ e, per la [disuguaglianza fondamentale](/geometria-1/basi-teoria.md#_1-autovalori-e-autovettori), $m_a \ge 2$. Il terzo autovalore si ricava dalla traccia: $\lambda_3 = 6 - 1 - 1 = 4$.

**Passo 2 – Autospazi.**

- $V_4$: $S(1,1,1) = (4,4,4)$, quindi $V_4 = \langle(1,1,1)\rangle$.
- $V_1$: piano $x + y + z = 0$, generato da $(1,-1,0)$ e $(1,0,-1)$.

**Passo 3 – Gram–Schmidt in $V_1$.** Con $\vec a = (1,-1,0)$ e $\vec b = (1,0,-1)$, $\langle\vec b, \vec a\rangle = 1$:
$$\vec b - \tfrac12\vec a = \big(\tfrac12, \tfrac12, -1\big) \ \propto\ (1, 1, -2).$$
Autospazi diversi sono già ortogonali tra loro: $(1,1,1)\cdot(1,-1,0) = 0$ e $(1,1,1)\cdot(1,1,-2) = 0$. ✓

**Passo 4 – Risultato.**
$$Q = \begin{pmatrix} \tfrac{1}{\sqrt3} & \tfrac{1}{\sqrt2} & \tfrac{1}{\sqrt6} \\ \tfrac{1}{\sqrt3} & -\tfrac{1}{\sqrt2} & \tfrac{1}{\sqrt6} \\ \tfrac{1}{\sqrt3} & 0 & -\tfrac{2}{\sqrt6} \end{pmatrix},$$
$$Q^{\mathsf T}SQ = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$

**Verifica:** $\det S = 4\cdot 1\cdot 1 = 4$; calcolato direttamente, $\det S = 2(4-1) - 1(2-1) + 1(1-2) = 4$. ✓ Tutti gli autovalori sono positivi: la forma associata è definita positiva.

</details>

---

## Geometria affine ed euclidea

### Esercizio 8 ⭐⭐ Distanza tra due rette nello spazio

In $\R^3$ si considerino le rette
$$r : \begin{cases} x = 1 + t \\ y = t \\ z = 0 \end{cases} \qquad s : \begin{cases} x = 0 \\ y = u \\ z = 2 - u \end{cases}$$
(a) Stabilire la posizione reciproca. (b) Calcolare la distanza e i punti di minima distanza.

<details>
<summary>💡 Suggerimento</summary>

Un determinante $3\times 3$ decide se sono complanari. Per i punti di minima distanza imponi che il segmento sia perpendicolare a entrambe le direzioni.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Posizione reciproca e distanza tra rette](/geometria-1/basi-teoria.md#_9-spazi-affini-e-sottospazi).

**Passo 1 – Dati.** $P = (1,0,0)$, $\vec d = (1,1,0)$; $Q = (0,0,2)$, $\vec e = (0,1,-1)$; $\overrightarrow{PQ} = (-1, 0, 2)$.

**Passo 2 – Complanarità.**
$$
\begin{aligned}
\det\begin{pmatrix} 1 & 0 & -1 \\ 1 & 1 & 0 \\ 0 & -1 & 2 \end{pmatrix}
&= 1\cdot(2 - 0) - 0 + (-1)\cdot(-1 - 0) \\
&= 3 \ne 0 .
\end{aligned}
$$
Le rette non sono complanari: sono **sghembe**.

**Passo 3 – Distanza.** $\vec n = \vec d\times\vec e = (-1, 1, 1)$, $\norm{\vec n} = \sqrt3$, e $\overrightarrow{PQ}\cdot\vec n = 1 + 0 + 2 = 3$:
$$d(r, s) = \frac{3}{\sqrt3} = \sqrt3.$$

**Passo 4 – Punti di minima distanza.** Sia $\vec w = s(u) - r(t) = (-1 - t,\ u - t,\ 2 - u)$. Imponiamo $\vec w\cdot\vec d = 0$ e $\vec w\cdot\vec e = 0$:
$$
\begin{cases}
(-1 - t) + (u - t) = 0 \\
(u - t) - (2 - u) = 0
\end{cases}
\Longrightarrow
\begin{cases}
u - 2t = 1 \\
2u - t = 2
\end{cases}
$$
da cui $t = 0$, $u = 1$. I punti sono $H = (1, 0, 0) \in r$ e $K = (0, 1, 1) \in s$.

**Verifica:** $\overrightarrow{HK} = (-1, 1, 1) = \vec n$, con $\norm{\overrightarrow{HK}} = \sqrt3$. ✓ Le due strade danno la stessa distanza.

</details>

---

### Esercizio 9 ⭐⭐ Forma canonica di una conica

Classificare la conica
$$\mathcal C : 5x^2 + 4xy + 2y^2 - 10x - 4y - 1 = 0,$$
scriverne la forma canonica euclidea e trovare centro e assi.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Classificazione e forme canoniche delle coniche](/geometria-1/basi-teoria.md#_11-coniche).

**Passo 1 – Matrici.** Attenzione ai fattori $2$ ($4xy = 2\cdot 2xy$, $-10x = 2\cdot(-5)x$, $-4y = 2\cdot(-2)y$):
$$B = \begin{pmatrix} 5 & 2 & -5 \\ 2 & 2 & -2 \\ -5 & -2 & -1 \end{pmatrix}, \qquad A = \begin{pmatrix} 5 & 2 \\ 2 & 2 \end{pmatrix}.$$

**Passo 2 – Invarianti.** $\det A = 10 - 4 = 6$, $\operatorname{tr}A = 7$, e sviluppando lungo la prima riga:
$$
\begin{aligned}
\det B &= 5(-2 - 4) - 2(-2 - 10) - 5(-4 + 10) \\
&= -30 + 24 - 30 = -36 .
\end{aligned}
$$
$\det B \ne 0$ e $\det A > 0$: **ellisse**. Inoltre $\operatorname{tr}A\cdot\det B < 0$: ellisse **reale**.

**Passo 3 – Autovalori di $A$.** $\lambda^2 - 7\lambda + 6 = 0$, cioè $\lambda_1 = 6$, $\lambda_2 = 1$. **Verifica:** somma $7$, prodotto $6$. ✓

**Passo 4 – Forma canonica.** $\det B/\det A = -6$:
$$6X^2 + Y^2 - 6 = 0 \quad\Longleftrightarrow\quad X^2 + \frac{Y^2}{6} = 1.$$
Semiassi $1$ e $\sqrt6$.

**Passo 5 – Centro.** $A\vec c = (5, 2)^{\mathsf T}$: $5c_1 + 2c_2 = 5$ e $2c_1 + 2c_2 = 2$, da cui $C = (1, 0)$.

**Passo 6 – Assi.** Autovettori di $A$: per $\lambda = 6$, $(2, 1)$; per $\lambda = 1$, $(1, -2)$. Gli assi sono le rette per $C$ con queste direzioni:
$$x - 2y - 1 = 0 \quad\text{e}\quad 2x + y - 2 = 0.$$
Il semiasse lungo $\sqrt6$ sta lungo $(1,-2)$ (autovalore più piccolo).

**Verifica:** il punto $C + \tfrac{1}{\sqrt5}(2, 1)$, a distanza $1$ dal centro lungo il primo asse, soddisfa l'equazione della conica (sostituzione diretta: si ottiene $0$). ✓

</details>

---

### Esercizio 10 ⭐⭐ Un fascio di coniche con parametro

Classificare, al variare di $k \in \R$, la conica
$$\mathcal C_k : x^2 + 2kxy + y^2 - 2x = 0.$$
Per i valori in cui è un'iperbole, trovare le direzioni degli asintoti.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Classificazione delle coniche e punti all'infinito](/geometria-1/basi-teoria.md#_11-coniche).

**Passo 1 – Matrici.**
$$B_k = \begin{pmatrix} 1 & k & -1 \\ k & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix}, \qquad A_k = \begin{pmatrix} 1 & k \\ k & 1 \end{pmatrix}.$$

**Passo 2 – $\det B_k$.** Sviluppando lungo la terza riga:
$$\det B_k = -1\cdot\det\begin{pmatrix} k & -1 \\ 1 & 0 \end{pmatrix} = -1\cdot(0 + 1) = -1 \ne 0.$$
La conica è **non degenere per ogni $k$**.

**Passo 3 – Classificazione.** $\det A_k = 1 - k^2$:

| $k$ | $\det A_k$ | Tipo |
|---|---|---|
| $\abs{k} < 1$ | $> 0$ | ellisse reale (perché $\operatorname{tr}A\cdot\det B = -2 < 0$) |
| $k = \pm1$ | $0$ | parabola |
| $\abs{k} > 1$ | $< 0$ | iperbole |

Per $k = 0$ è la circonferenza $(x-1)^2 + y^2 = 1$. ✓

**Passo 4 – Asintoti per $\abs{k} > 1$.** I punti all'infinito risolvono $x^2 + 2kxy + y^2 = 0$. Ponendo $m = x/y$: $m^2 + 2km + 1 = 0$, cioè
$$m = -k \pm\sqrt{k^2 - 1}.$$
Gli asintoti hanno direzioni $(m_\pm, 1)$. **Verifica:** il prodotto $m_+m_- = 1$, come dal coefficiente noto. ✓

</details>

---

## Quadriche e proiettivo

### Esercizio 11 ⭐ Riconoscere una quadrica

Riconoscere la quadrica $x^2 + y^2 - z^2 + 2z = 0$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Quadriche](/geometria-1/basi-teoria.md#_12-quadriche).

**Passo 1 – Completare il quadrato in $z$.** $-z^2 + 2z = -(z - 1)^2 + 1$, quindi
$$x^2 + y^2 - (z-1)^2 = -1.$$

**Passo 2 – Riconoscere.** Con $Z = z - 1$: $Z^2 - x^2 - y^2 = 1$, un **iperboloide a due falde** con asse $z$, vertici in $(0,0,0)$ e $(0,0,2)$.

**Verifica con gli invarianti.**
$$B = \begin{pmatrix} 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & -1 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}, \quad \det B = 1\cdot 1\cdot(0 - 1) = -1 < 0.$$
La segnatura di $A$ è $(2,1)$ e $\det B < 0$: due falde, come da [tabella](/geometria-1/basi-teoria.md#_12-quadriche). ✓

</details>

---

### Esercizio 12 ⭐⭐⭐ Proiettività da quattro punti

In $\mathbb P^2(\R)$ trovare la proiettività che manda i punti
$$E_0 = [1:0:0],\ E_1 = [0:1:0],\ E_2 = [0:0:1],\ E_3 = [1:1:1]$$
rispettivamente in
$$P_0 = [1:0:1],\ P_1 = [0:1:1],\ P_2 = [1:1:0],\ P_3 = [0:1:3].$$

<details>
<summary>💡 Suggerimento</summary>

Scrivi $\vec p_3$ come combinazione lineare di $\vec p_0, \vec p_1, \vec p_2$: i coefficienti riscalano le colonne.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Teorema fondamentale delle proiettività](/geometria-1/basi-teoria.md#_14-proiettività).

**Passo 1 – Combinazione lineare.** Cerchiamo $\lambda_0, \lambda_1, \lambda_2$ con $\lambda_0(1,0,1) + \lambda_1(0,1,1) + \lambda_2(1,1,0) = (0,1,3)$:
$$
\begin{cases}
\lambda_0 + \lambda_2 = 0 \\
\lambda_1 + \lambda_2 = 1 \\
\lambda_0 + \lambda_1 = 3
\end{cases}
$$
Sommando le tre: $2(\lambda_0 + \lambda_1 + \lambda_2) = 4$, quindi $\lambda_0 + \lambda_1 + \lambda_2 = 2$. Sottraendo ciascuna equazione: $\lambda_1 = 2$, $\lambda_0 = 1$, $\lambda_2 = -1$.

Tutti i $\lambda_i \ne 0$: i punti $P_i$ sono in **posizione generale**, e la proiettività esiste ed è unica.

**Passo 2 – Matrice.** Colonne $\lambda_i\vec p_i$:
$$M = \begin{pmatrix} 1 & 0 & -1 \\ 0 & 2 & -1 \\ 1 & 2 & 0 \end{pmatrix}.$$

**Verifica.**

- $M\vec e_0 = (1,0,1)$, $\ M\vec e_1 = (0,2,2) \sim (0,1,1)$, $\ M\vec e_2 = (-1,-1,0) \sim (1,1,0)$; ✓
- $M(1,1,1)^{\mathsf T} = (0, 1, 3)$; ✓
- $\det M = 1\cdot(0+2) - 0 + (-1)\cdot(0-2) = 4 \ne 0$: è davvero una proiettività. ✓

> [!WARNING]
> **Attenzione:** la matrice con colonne $\vec p_0, \vec p_1, \vec p_2$ **senza** i coefficienti $\lambda_i$ manda i primi tre punti al posto giusto ma $E_3$ in $[2:2:2] = [1:1:1]$, non in $P_3$. Sono proprio i $\lambda_i$ a sistemare il quarto punto.

</details>
