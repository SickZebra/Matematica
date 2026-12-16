# 📄 Probabilità II – Formulario

Le formule e gli enunciati da avere sotto mano, nell'ordine delle lezioni del prof. De Santis. Ogni sezione corrisponde a una parte delle [basi di teoria](/probabilita-2/basi-teoria.md), dove trovi le dimostrazioni.

## Parte I – Misura e probabilità

- $\mathcal B(\R) = \sigma(\pi(\R))$ con $\pi(\R) = \{(-\infty, x]\}$: la **F.D.R. determina la legge**.
- **π-λ (Dynkin):** se $\mathcal I$ è un π-sistema, $d(\mathcal I) = \sigma(\mathcal I)$. Due probabilità uguali su $\mathcal I$ sono uguali su $\sigma(\mathcal I)$.
- $\limsup A_n = \bigcap_n\bigcup_{k \ge n}A_k$ (infinitamente spesso), $\ \liminf A_n = \bigcup_n\bigcap_{k \ge n}A_k$ (definitivamente).
- **BC I:** $\sum\mathbb P(A_n) < \infty \Rightarrow \mathbb P(A_n \text{ i.o.}) = 0$.
- **BC II:** $A_n$ indipendenti (o $k$-dipendenti, o indipendenti a coppie), $\sum\mathbb P(A_n) = \infty \Rightarrow \mathbb P(A_n \text{ i.o.}) = 1$.
- **Decomposizione di Lebesgue:** $\mu = \alpha\mu_d + \beta\mu_{ac} + \gamma\mu_s$.
- **Skorokhod:** $F^{-1}(u) = \inf\{x : F(x) \ge u\}$ e $F^{-1}(U) \sim F$ se $U \sim \mathrm{Unif}(0,1)$.
- **Indipendenza:** $X$ e $Y$ indipendenti se e solo se $F_{X,Y}(x,y) = F_X(x)F_Y(y)$ per ogni $x, y$.

## Parte II – Vettori aleatori

- Rettangolo: $\mathbb P(a_1 < X_1 \le b_1, a_2 < X_2 \le b_2) = F(b_1,b_2) - F(a_1,b_2) - F(b_1,a_2) + F(a_1,a_2)$.
- Marginale: $f_{X_1}(x_1) = \int f(x_1, x_2)\dd x_2$. Indipendenza: $f = f_{X_1}f_{X_2}$ **e** supporto rettangolare.
- **Cambio di variabile:** $f_Y(y) = f_X(g^{-1}(y))\abs{\det Dg^{-1}(y)}$; affine: $f_{AX+b}(y) = \frac{1}{\abs{\det A}}f_X(A^{-1}(y - b))$.
- **Convoluzione:** $f_{X+Y}(t) = \int f_X(t - y)f_Y(y)\dd y$.
- Prodotto di uniformi: $F_{UV}(t) = t - t\ln t$. Rapporto di esponenziali i.i.d.: $f_{X/Y}(t) = (1+t)^{-2}$.

## Parte III – Valore atteso e disuguaglianze

- **Kolmogorov 0-1:** eventi di coda di v.a. indipendenti hanno probabilità $0$ o $1$.
- **Trasporto:** $\mathbb E[g(X)] = \int g\dd\mu_X$. **Coda:** $X \ge 0 \Rightarrow \mathbb E X = \int_0^\infty\mathbb P(X > t)\dd t$.
- **MCT** ($0 \le X_n \uparrow X$), **Fatou** ($\mathbb E\liminf X_n \le \liminf\mathbb E X_n$), **DCT** ($\abs{X_n} \le Y \in L^1$).

| Nome | Enunciato |
|---|---|
| Markov | $\mathbb P(X \ge a) \le \mathbb E X/a$, $\ X \ge 0$ |
| Chebyshev | $\mathbb P(\abs{X - \mathbb E X} \ge a) \le \mathrm{Var}X/a^2$ |
| Jensen | $\varphi(\mathbb E X) \le \mathbb E\varphi(X)$, $\ \varphi$ convessa |
| Cauchy–Schwarz | $\abs{\mathbb E[XY]} \le \sqrt{\mathbb E X^2\,\mathbb E Y^2}$ |
| Lp | $p \le q \Rightarrow \norm{X}_p \le \norm{X}_q$ |
| Paley–Zygmund | $\mathbb P(X > \lambda\mathbb E X) \ge (1-\lambda)^2\frac{(\mathbb E X)^2}{\mathbb E X^2}$ |
| Kochen–Stone | $\mathbb P(\limsup A_n) \ge \limsup_k\frac{(\sum_{n \le k}\mathbb P(A_n))^2}{\sum_{i,j \le k}\mathbb P(A_i \cap A_j)}$ |

- $\mathrm{Var}(\sum X_i) = \sum\mathrm{Var}X_i + 2\sum_{i<j}\mathrm{Cov}(X_i, X_j)$; $\ \rho = \frac{\mathrm{Cov}}{\sigma_X\sigma_Y} \in [-1, 1]$.
- Successione infinita scambiabile: $\mathrm{Cov}(X_i, X_j) \ge 0$.

## Parte IV – Condizionamento e leggi notevoli

- **Bilancio:** $\mathbb E[X\mathbf 1_{\{Y \in B\}}] = \mathbb E[\mathbb E[X \mid Y]\mathbf 1_{\{Y \in B\}}]$.
- Media $\mathbb E[\mathbb E[X \mid Y]] = \mathbb E X$; estrazione del noto $\mathbb E[h(Y)X \mid Y] = h(Y)\mathbb E[X \mid Y]$; indipendenza $\mathbb E[X \mid Y] = \mathbb E X$.
- $f_{X \mid Y}(x \mid y) = \frac{f(x,y)}{f_Y(y)}$; uniforme su $D$: $X \mid \{Y = y\}$ uniforme sulla sezione.
- **Varianza totale:** $\mathrm{Var}X = \mathbb E[\mathrm{Var}(X \mid Y)] + \mathrm{Var}(\mathbb E[X \mid Y])$.
- **MGF:** $M_X^{(k)}(0) = \mathbb E X^k$; $M_{X+Y} = M_XM_Y$ (indipendenti); finita vicino a $0$ identifica la legge.
- **Esponenziali:** $\min_k T_k \sim \mathrm{Exp}(\sum q_k)$, $\mathbb P(\text{vince } k) = q_k/q$, indipendenti. Somma di $n$ $\mathrm{Exp}(\lambda)$ i.i.d. $= \mathrm{Gamma}(n, \lambda)$.

| Legge | Densità o massa | Media | Varianza | $\varphi(t)$ |
|---|---|---|---|---|
| $\mathrm{Ber}(p)$ | $p^k(1-p)^{1-k}$ | $p$ | $p(1-p)$ | $1 - p + pe^{it}$ |
| $\mathrm{Bin}(n,p)$ | $\binom nkp^k(1-p)^{n-k}$ | $np$ | $np(1-p)$ | $(1 - p + pe^{it})^n$ |
| $\mathrm{Geom}(p)$ su $\{1, 2, \dots\}$ | $(1-p)^{k-1}p$ | $\frac1p$ | $\frac{1-p}{p^2}$ | $\frac{pe^{it}}{1 - (1-p)e^{it}}$ |
| $\mathrm{Pois}(\lambda)$ | $e^{-\lambda}\frac{\lambda^k}{k!}$ | $\lambda$ | $\lambda$ | $e^{\lambda(e^{it} - 1)}$ |
| $\mathrm{Unif}(a,b)$ | $\frac{1}{b-a}$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | $\frac{e^{itb} - e^{ita}}{it(b-a)}$ |
| $\mathrm{Exp}(\lambda)$ | $\lambda e^{-\lambda x}$ | $\frac1\lambda$ | $\frac{1}{\lambda^2}$ | $\frac{\lambda}{\lambda - it}$ |
| $\mathrm{Gamma}(\alpha, \beta)$ | $\frac{\beta^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\beta x}$ | $\frac\alpha\beta$ | $\frac{\alpha}{\beta^2}$ | $\big(\frac{\beta}{\beta - it}\big)^\alpha$ |
| $\mathrm{Beta}(a,b)$ | $\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)}$ | $\frac{a}{a+b}$ | $\frac{ab}{(a+b)^2(a+b+1)}$ | — |
| $N(\mu, \sigma^2)$ | $\frac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/2\sigma^2}$ | $\mu$ | $\sigma^2$ | $e^{i\mu t - \sigma^2t^2/2}$ |
| $\chi^2_n = \mathrm{Gamma}(\frac n2, \frac12)$ | (scheda Gamma) | $n$ | $2n$ | $(1 - 2it)^{-n/2}$ |
| Cauchy | $\frac{1}{\pi(1 + x^2)}$ | — | — | $e^{-\abs t}$ |

La MGF si ottiene sostituendo $it$ con $t$ (dove è finita). $\Gamma(\frac12) = \sqrt\pi$; $\ \mathbb E Z^4 = 3$ per $Z \sim N(0,1)$.

## Parte V – Leggi dei grandi numeri

- **Debole:** scorrelate, stessa media e varianza: $\mathbb P(\abs{\bar X_n - \mu} > \varepsilon) \le \frac{\sigma^2}{n\varepsilon^2}$.
- **Forte (Kolmogorov):** i.i.d., $\bar X_n \to \mu$ q.c. se e solo se $X \in L^1$.
- **Bernstein:** $B_nf(p) = \mathbb E[f(S_n/n)] \to f$ uniformemente; $\ \sup_p\abs{B_nf - f} \le \varepsilon + \frac{M}{2n\delta^2}$.
- **Glivenko–Cantelli:** $\sup_x\abs{F_n(x) - F(x)} \to 0$ q.c.

## Parte VI – Vettori gaussiani

- $V = \mathbb E[(X - \mu)(X - \mu)^T]$ simmetrica semidefinita positiva; $V_{AX+b} = AVA^T$.
- $N(\mu, V)$: $M_X(t) = e^{\langle t, \mu\rangle + \frac12\langle t, Vt\rangle}$; $\ X = V^{1/2}Z + \mu$.
- Densità ($V$ invertibile): $f(x) = \frac{1}{(2\pi)^{n/2}\sqrt{\det V}}e^{-\frac12\langle x - \mu, V^{-1}(x - \mu)\rangle}$.
- $AX + b \sim N(A\mu + b, AVA^T)$. Congiuntamente normali: **scorrelati se e solo se indipendenti**.
- **Condizionata:** $X_1 \mid \{X_2 = x_2\} \sim N\big(\mu_1 + \rho\frac{\sigma_1}{\sigma_2}(x_2 - \mu_2), \ \sigma_1^2(1 - \rho^2)\big)$.
- **Cochran:** $\bar X_n$ e $S_n^2$ indipendenti, $\ \frac{(n-1)S_n^2}{\sigma^2} \sim \chi^2_{n-1}$, $\ \frac{\bar X_n - \mu}{S_n/\sqrt n} \sim t_{n-1}$.
- Intervallo al livello $1 - \alpha$: $\bar x \pm t_{n-1, 1-\alpha/2}\frac{s}{\sqrt n}$ ($\sigma$ ignota), $\ \bar x \pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}$ ($\sigma$ nota).
- Quantili: $\Phi(1{,}645) = 0{,}95$, $\ \Phi(1{,}96) = 0{,}975$, $\ \Phi(2{,}576) = 0{,}995$.

## Parte VII – Funzione caratteristica e TLC

- $\varphi_X(t) = \mathbb E[e^{itX}]$; $\ \varphi_X^{(k)}(0) = i^k\mathbb E X^k$; $\ \varphi_{aX+b}(t) = e^{itb}\varphi_X(at)$.

$$\text{q.c.} \Rightarrow \text{prob.} \Leftarrow L^p, \qquad \text{prob.} \Rightarrow \text{distribuzione}$$

- Probabilità implica q.c. lungo una sottosuccessione; distribuzione verso una costante implica probabilità.
- **F.D.R.:** $X_n \xrightarrow{d} X \iff F_n(x) \to F(x)$ per $x \in C(F)$.
- **Lévy:** $\varphi_{X_n} \to \varphi$ continua in $0$ implica convergenza in distribuzione.
- **CMT:** $g(X_n) \xrightarrow{d} g(X)$. **Slutsky:** $X_n \xrightarrow{d} X$ e $Y_n \to c$ danno $X_n + Y_n \xrightarrow{d} X + c$ e $X_nY_n \xrightarrow{d} cX$.
- **TLC:** $\frac{S_n - n\mu}{\sigma\sqrt n} \xrightarrow{d} N(0,1)$; correzione di continuità $\pm\frac12$ per v.a. intere.
- **Lindeberg:** $\frac{1}{s_n^2}\sum_k\mathbb E[X_{n,k}^2\mathbf 1_{\{\abs{X_{n,k}} > \varepsilon s_n\}}] \to 0$. **Lyapunov:** $\frac{1}{s_n^{2+\delta}}\sum_k\mathbb E\abs{X_{n,k}}^{2+\delta} \to 0$.
- **Multivariato:** $\sqrt n(\bar X_n - \mu) \xrightarrow{d} N(0, \Sigma)$.

## Parte VIII – Coupling

- $d_{TV}(P, P') = \sup_A\abs{P(A) - P'(A)} = \frac12\int\abs{g - g'} = 1 - \int g \wedge g'$.
- **Coupling:** $d_{TV} \le \hat{\mathbb P}(\hat X \ne \hat X')$, con uguaglianza per il maximal coupling.
- $d_{TV}(\mathrm{Ber}(p), \mathrm{Pois}(p)) = p(1 - e^{-p}) \le p^2$; $\ d_{TV}(\sum_i\mathrm{Ber}(p_i), \mathrm{Pois}(\sum_ip_i)) \le \sum_ip_i^2$.
- **Rényi:** gli indicatori di record $I_k \sim \mathrm{Ber}(1/k)$ sono indipendenti.
- $X \le_{st} Y$ se e solo se $F_X \ge F_Y$, se e solo se esiste un coupling con $\hat X \le \hat Y$ (coupling quantile $F_X^{-1}(U) \le F_Y^{-1}(U)$).

## Parte IX – Catene di Markov

- Cilindri: $\mathbb P(X_0 = i_0, \dots, X_n = i_n) = \mu_{i_0}p_{i_0i_1}\cdots p_{i_{n-1}i_n}$; legge al tempo $n$: $\mu P^n$; $\ p_{ij}^{(m+n)} = \sum_kp_{ik}^{(m)}p_{kj}^{(n)}$.
- Costruzione: $X_{n+1} = \varphi(X_n, Z_{n+1})$ con $Z_n$ uniformi i.i.d.
- **Assorbimento** (soluzioni minimali non negative): $h_i = 1$ su $A$, $h_i = \sum_jp_{ij}h_j$ fuori; $\ k_i = 0$ su $A$, $k_i = 1 + \sum_{j \notin A}p_{ij}k_j$ fuori.
- Rovina del giocatore su $\{0, \dots, N\}$: $h_i = \frac{1 - (q/p)^i}{1 - (q/p)^N}$, simmetrica $h_i = \frac iN$, $\ k_i = i(N - i)$.
- **Invariante** $\pi P = \pi$. Finito: esiste sempre; unica classe chiusa dà invariante unica, positiva sulla classe; più classi chiuse danno le combinazioni convesse.
- Bilancio dettagliato $\pi_ip_{ij} = \pi_jp_{ji}$ implica invarianza.
- Periodo $d(i) = \mathrm{MCD}\{n : p_{ii}^{(n)} > 0\}$; un auto-anello rende la classe aperiodica.
- **Convergenza:** se $p_{ij}^{(n_0)} \ge \varepsilon\pi_j$, allora $\norm{\mu P^n - \pi}_{TV} \le (1 - \varepsilon)^{\lfloor n/n_0\rfloor}$.

## Complementi – Martingale e ricorrenza

- Martingala: $\mathbb E[M_{n+1} \mid \mathcal F_n] = M_n$; esempi $S_n$, $S_n^2 - n$, $(q/p)^{S_n}$, $\mathbb E[X \mid \mathcal F_n]$.
- **Arresto:** $\mathbb E M_\tau = \mathbb E M_0$ se $\tau$ limitato, oppure $M_{n \wedge \tau}$ limitata, oppure $\mathbb E\tau < \infty$ e incrementi limitati.
- Rovina asimmetrica con $r = q/p$, da $0$ tra $-a$ e $b$: $\mathbb P(S_\tau = b) = \dfrac{1 - r^{-a}}{r^b - r^{-a}}$.
- Martingala positiva converge q.c.
- Ricorrente se e solo se $\sum_np_{ii}^{(n)} = \infty$; irriducibile ricorrente positiva: $\pi_i = 1/\mathbb E_i[T_i]$ e teorema ergodico.
