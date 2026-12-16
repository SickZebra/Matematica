# 📄 Geometria I – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vedi [Basi di teoria](/geometria-1/basi-teoria.md).

## Richiami

- Rango: $\dim V = \dim\ker f + \operatorname{rk} f$
- Grassmann: $\dim(U+W) = \dim U + \dim W - \dim(U\cap W)$
- Rouché–Capelli: soluzioni $\iff \operatorname{rk}A = \operatorname{rk}(A|\vec b)$; dimensione $n - \operatorname{rk}A$
- Cambio di base (endomorfismi): $A' = P^{-1}AP$
- Binet: $\det(AB) = \det A\det B$

## Autovalori e diagonalizzazione

- $p_A(\lambda) = \det(A - \lambda I)$; $\ \sum\lambda_i = \operatorname{tr}A$, $\ \prod\lambda_i = \det A$
- $m_g(\lambda) = n - \operatorname{rk}(A - \lambda I)$, $\quad 1 \le m_g \le m_a$
- Diagonalizzabile $\iff$ tutte le radici in $\mathbb K$ e $m_g = m_a$ per ogni $\lambda$
- $n$ autovalori distinti $\Rightarrow$ diagonalizzabile
- $A = PDP^{-1} \Rightarrow A^k = PD^kP^{-1}$
- $2\times 2$: $p(\lambda) = \lambda^2 - (\operatorname{tr}A)\lambda + \det A$

## Polinomio minimo e Jordan

- Cayley–Hamilton: $p_A(A) = 0$; $\ \mu_A \mid p_A$, stesse radici
- Diagonalizzabile $\iff \mu_A$ ha radici semplici in $\mathbb K$
- Numero di blocchi di $\lambda$: $m_g(\lambda)$
- Somma degli ordini: $m_a(\lambda)$
- Blocco più grande: esponente di $(t - \lambda)$ in $\mu_A$
- Blocchi di ordine $\ge k$: $d_k - d_{k-1}$, con $d_k = \dim\ker(A - \lambda I)^k$
- Catena: $\vec v_k \in \ker N^k\setminus\ker N^{k-1}$, $\ \vec v_{j-1} = N\vec v_j$

## Forme bilineari

- $b(\vec x, \vec y) = \vec x^{\mathsf T}B\vec y$; termini misti: coefficiente di $xy$ diviso $2$
- Congruenza: $B' = P^{\mathsf T}BP$; conserva rango e segno di $\det$
- Sylvester: segnatura $(p, r, z)$ invariante
- Jacobi: definita positiva $\iff D_1, \dots, D_n > 0$
- Definita negativa $\iff (-1)^kD_k > 0$
- Se $D_k \ne 0$: negativi = cambi di segno in $1, D_1, \dots, D_n$

## Spazi euclidei

- Cauchy–Schwarz: $\abs{\langle\vec u,\vec v\rangle} \le \norm{\vec u}\norm{\vec v}$
- Gram–Schmidt: $\vec u_k = \vec v_k - \displaystyle\sum_{j<k}\frac{\langle\vec v_k,\vec u_j\rangle}{\langle\vec u_j,\vec u_j\rangle}\vec u_j$
- Proiezione (base ortogonale): $\pi_W(\vec v) = \displaystyle\sum_j\frac{\langle\vec v,\vec u_j\rangle}{\langle\vec u_j,\vec u_j\rangle}\vec u_j$
- $V = W\oplus W^\perp$, $\ \dim W^\perp = n - \dim W$
- Ortogonale: $Q^{\mathsf T}Q = I$, $\det Q = \pm1$

## Teorema spettrale

- $A$ simmetrica reale $\Rightarrow$ autovalori reali, autospazi ortogonali, $Q^{\mathsf T}AQ = D$
- Segnatura di $\vec x^{\mathsf T}A\vec x$ = segni degli autovalori

## Geometria affine ed euclidea

- Rette di $\R^3$ complanari $\iff \det(\vec d\,|\,\vec e\,|\,\overrightarrow{PQ}) = 0$
- Sghembe: $d = \dfrac{\abs{\overrightarrow{PQ}\cdot(\vec d\times\vec e)}}{\norm{\vec d\times\vec e}}$
- Punto–piano: $d = \dfrac{\abs{ax_0+by_0+cz_0+d}}{\sqrt{a^2+b^2+c^2}}$
- Punto–retta: $d = \dfrac{\norm{\overrightarrow{PP_0}\times\vec d}}{\norm{\vec d}}$
- Affinità: $A\vec x + \vec c$, $\det A\ne0$; isometria: $A$ ortogonale

| $\det A$ | Punti fissi | Isometria del piano |
|---|---|---|
| $+1$ | nessuno | traslazione |
| $+1$ | uno | rotazione |
| $-1$ | retta | riflessione |
| $-1$ | nessuno | glissoriflessione |

## Coniche

- $B$ simmetrica $3\times3$ (coefficienti misti e lineari divisi per $2$), $A$ blocco $2\times2$
- Invarianti euclidei: $\det B$, $\det A$, $\operatorname{tr}A$

| | $\det A>0$ | $\det A=0$ | $\det A<0$ |
|---|---|---|---|
| $\det B\ne0$ | ellisse | parabola | iperbole |
| $\det B=0$ | punto | rette parallele | rette incidenti |

- Ellisse reale $\iff \operatorname{tr}A\cdot\det B < 0$
- A centro: $\lambda_1X^2 + \lambda_2Y^2 + \dfrac{\det B}{\det A} = 0$
- Parabola: $\lambda_2Y^2 + 2\sqrt{-\dfrac{\det B}{\lambda_2}}\,X = 0$
- Centro: $A\vec c = -(a_{13}, a_{23})^{\mathsf T}$; assi: autovettori di $A$
- Direzioni all'infinito: $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 = 0$

## Quadriche

| Segnatura $A$ | $\det B$ | Quadrica |
|---|---|---|
| $(3,0)$ | $<0$ | ellissoide reale |
| $(2,1)$ | $>0$ | iperboloide a una falda |
| $(2,1)$ | $<0$ | iperboloide a due falde |
| $(2,1)$ | $=0$ | cono |
| $(2,0)$, rango $A=2$ | $\ne0$ | paraboloide ellittico |
| $(1,1)$, rango $A=2$ | $\ne0$ | paraboloide iperbolico |

## Geometria proiettiva

- $\mathbb P^n = (\mathbb K^{n+1}\setminus\{\vec 0\})/\mathbb K^*$, $\ \dim L = \dim\hat L - 1$
- Grassmann: $\dim(L\vee M) = \dim L + \dim M - \dim(L\cap M)$
- In $\mathbb P^2$ due rette distinte si incontrano sempre
- Omogeneizzare: $x = x_1/x_0$, $y = x_2/x_0$; retta $ax+by+c=0$ ha punto improprio $[0:b:-a]$
- Proiettività: $[M\vec x]$, $M$ definita a meno di scalare
- $n+2$ punti in posizione generale $\to$ $n+2$ punti: un'unica proiettività
- Costruzione: $\vec p_{n+1} = \sum\lambda_i\vec p_i$, $\ M = (\lambda_0\vec p_0|\cdots|\lambda_n\vec p_n)$
- Birapporto: $\dfrac{(t_1-t_3)(t_2-t_4)}{(t_1-t_4)(t_2-t_3)}$, invariante

| Rango | Segnatura | Conica proiettiva reale |
|---|---|---|
| 3 | $(3,0)$ | senza punti reali |
| 3 | $(2,1)$ | non degenere |
| 2 | $(2,0)$ | rette complesse coniugate |
| 2 | $(1,1)$ | due rette reali |
| 1 | $(1,0)$ | retta doppia |

> [!WARNING]
> **Le 5 trappole d'esame:** (1) dimenticare di dividere per $2$ i termini misti nella matrice; (2) controllare $m_g$ per gli autovalori semplici (inutile) e non per quelli multipli; (3) Jacobi applicato con un minore nullo; (4) normalizzare prima di Gram–Schmidt e poi sbagliare i coefficienti; (5) proiettività senza i coefficienti $\lambda_i$.
