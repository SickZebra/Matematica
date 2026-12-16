# 📄 Probabilità II – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/probabilita-2/basi-teoria.md).

## Leggi notevoli

| Legge | Densità o massa | Media | Varianza | $\varphi(t)$ |
|---|---|---|---|---|
| Bernoulli$(p)$ | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ | $1-p+pe^{it}$ |
| Bin$(n,p)$ | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | $(1-p+pe^{it})^n$ |
| Geom$(p)$ su $\{1,2,\dots\}$ | $(1-p)^{k-1}p$ | $\frac1p$ | $\frac{1-p}{p^2}$ | $\frac{pe^{it}}{1-(1-p)e^{it}}$ |
| Poisson$(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | $e^{\lambda(e^{it}-1)}$ |
| Unif$(a,b)$ | $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | $\frac{e^{itb}-e^{ita}}{it(b-a)}$ |
| Exp$(\lambda)$ | $\lambda e^{-\lambda x}$ | $\frac1\lambda$ | $\frac1{\lambda^2}$ | $\frac{\lambda}{\lambda-it}$ |
| $N(\mu,\sigma^2)$ | $\frac{e^{-(x-\mu)^2/2\sigma^2}}{\sigma\sqrt{2\pi}}$ | $\mu$ | $\sigma^2$ | $e^{i\mu t-\sigma^2t^2/2}$ |
| Cauchy | $\frac{1}{\pi(1+x^2)}$ | — | — | $e^{-\abs t}$ |

## Valore atteso

- $\mathbb E[g(X)]=\int g\dd\mu_X$; per $X\ge0$: $\mathbb EX=\int_0^\infty\mathbb P(X>t)\dd t$.
- Convergenza monotona, Fatou, dominata (vedi [Analisi reale](/analisi-reale/basi-teoria.md)).
- $\operatorname{Var}X=\mathbb EX^2-(\mathbb EX)^2$; indipendenti: $\operatorname{Var}\sum X_i=\sum\operatorname{Var}X_i$.
- Indipendenti con densità: $f_{X+Y}=f_X*f_Y$; $\ \varphi_{X+Y}=\varphi_X\varphi_Y$.

## Disuguaglianze

| Nome | Enunciato |
|---|---|
| Markov | $\mathbb P(X\ge a)\le\mathbb EX/a$, $\ X\ge0$ |
| Chebyshev | $\mathbb P(\abs{X-\mathbb EX}\ge a)\le\operatorname{Var}X/a^2$ |
| Jensen | $\varphi(\mathbb EX)\le\mathbb E\varphi(X)$, $\ \varphi$ convessa |
| Cauchy–Schwarz | $\abs{\mathbb E[XY]}\le\sqrt{\mathbb EX^2\,\mathbb EY^2}$ |
| Hölder | $\mathbb E\abs{XY}\le\norm X_p\norm Y_q$, $\ \frac1p+\frac1q=1$ |

## Borel–Cantelli e 0-1

- $\sum\mathbb P(A_n)<\infty\Rightarrow\mathbb P(A_n\text{ i.o.})=0$.
- $A_n$ indipendenti, $\sum\mathbb P(A_n)=\infty\Rightarrow\mathbb P(A_n\text{ i.o.})=1$.
- Kolmogorov: eventi di coda di v.a. indipendenti hanno probabilità $0$ o $1$.

## Convergenze

$$
\text{q.c.}\Rightarrow\text{prob.}\Leftarrow L^p,\qquad\text{prob.}\Rightarrow\text{legge}
$$

- Probabilità implica q.c. lungo una sottosuccessione.
- Legge verso una costante implica probabilità.
- Lévy: convergenza in legge se e solo se $\varphi_{X_n}\to\varphi_X$ puntualmente.

## Teoremi limite

- **Legge debole:** i.i.d. in $L^1$, $\bar X_n\to m$ in probabilità.
- **Legge forte:** i.i.d., $\bar X_n\to m$ q.c. se e solo se $X\in L^1$.
- **TLC:** $\dfrac{S_n-nm}{\sigma\sqrt n}\to N(0,1)$ in legge.
- Correzione di continuità per v.a. intere: $\pm\frac12$.
- Quantili: $\Phi(1{,}645)=0{,}95$, $\ \Phi(1{,}96)=0{,}975$, $\ \Phi(2{,}576)=0{,}995$.

## Speranza condizionata

- Definizione: $\mathcal G$-misurabile e $\mathbb E[Y\mathbf 1_G]=\mathbb E[X\mathbf 1_G]$ per ogni $G\in\mathcal G$.
- $\mathbb E[\mathbb E[X\mid\mathcal G]]=\mathbb EX$; torre $\mathbb E[\mathbb E[X\mid\mathcal G]\mid\mathcal H]=\mathbb E[X\mid\mathcal H]$ se $\mathcal H\subset\mathcal G$.
- Si estrae il noto: $\mathbb E[ZX\mid\mathcal G]=Z\,\mathbb E[X\mid\mathcal G]$; indipendente: $\mathbb E[X\mid\mathcal G]=\mathbb EX$.
- Con densità: $\mathbb E[X\mid Y=y]=\dfrac{\int xf(x,y)\dd x}{\int f(x,y)\dd x}$.
- In $L^2$: proiezione ortogonale su $L^2(\mathcal G)$.

## Martingale

- Martingala: $\mathbb E[M_{n+1}\mid\mathcal F_n]=M_n$; $\mathbb EM_n=\mathbb EM_0$.
- Esempi: $S_n$, $S_n^2-n$ (passi $\pm1$ simmetrici), $(q/p)^{S_n}$, $\mathbb E[X\mid\mathcal F_n]$.
- Arresto: $\mathbb EM_\tau=\mathbb EM_0$ se $\tau$ limitato, oppure $M_{n\wedge\tau}$ limitata, oppure $\mathbb E\tau<\infty$ e incrementi limitati.
- Rovina simmetrica: $\mathbb P(S_\tau=b)=\frac{a}{a+b}$, $\ \mathbb E\tau=ab$.
- Rovina asimmetrica, $r=q/p$: $\mathbb P(S_\tau=b)=\dfrac{1-r^{-a}}{r^b-r^{-a}}$.
- Convergenza: sottomartingala con $\sup\mathbb EM_n^+<\infty$ converge q.c.; martingala positiva converge q.c.

## Catene di Markov

- $\mathbb P_i(X_n=j)=(P^n)_{ij}$; legge al tempo $n$: $\mu P^n$.
- Ricorrente se e solo se $\sum_n(P^n)_{ii}=\infty$; proprietà di classe.
- Spazio finito: classe chiusa è ricorrente positiva, non chiusa è transiente.
- Pólya: passeggiata simmetrica ricorrente in $\Z^d$ per $d\le2$, transiente per $d\ge3$.
- Invariante: $\pi P=\pi$; bilancio dettagliato $\pi_ip_{ij}=\pi_jp_{ji}$ implica invarianza.
- Irriducibile e ricorrente positiva: $\pi$ unica, $\pi_i=1/\mathbb E_i[T_i]$; teorema ergodico per le medie temporali.
- In più aperiodica: $(P^n)_{ij}\to\pi_j$.
- Assorbimento: analisi al primo passo, $h_i=\sum_jp_{ij}h_j$.
