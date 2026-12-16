# 📄 Geometria II – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/geometria-2/basi-teoria.md).

## Topologia generale

- **Topologia:** $\emptyset,X$ aperti; unioni qualsiasi e intersezioni finite di aperti sono aperte.
- **Base:** ricopre $X$ e, se $x\in B_1\cap B_2$, esiste $B_3$ con $x\in B_3\subset B_1\cap B_2$.
- $x\in\overline A$ se e solo se ogni intorno di $x$ interseca $A$; $\ \partial A=\overline A\setminus\mathring A$.
- **Continuità:** controimmagini di aperti (o chiusi, o elementi di una base) sono aperte (chiuse); equivale a $f(\overline A)\subset\overline{f(A)}$.
- **Prodotto:** base $U\times V$; $f=(f_1,f_2)$ continua se e solo se $f_1,f_2$ lo sono.
- **Quoziente:** $U$ aperto se $\pi^{-1}(U)$ è aperto; $g$ continua se e solo se $g\circ\pi$ lo è.

| Proprietà | Si conserva per | Note |
|---|---|---|
| compattezza | immagini continue, chiusi, prodotti | Heine–Borel in $\R^n$ |
| connessione | immagini continue, prodotti, chiusure | per archi implica connesso |
| Hausdorff | sottospazi, prodotti | **non** per quozienti |
| completezza | chiusi | non è un invariante topologico |

- Compatto in Hausdorff è chiuso.
- **Compatto → Hausdorff:** una biiezione continua è un omeomorfismo.
- Weierstrass: continua su compatto ha massimo e minimo.
- Contrazioni: punto fisso unico, $d(x_n,x^*)\le\dfrac{k^n}{1-k}d(x_1,x_0)$.

## Quozienti del quadrato

| Identificazione | Spazio |
|---|---|
| $aba^{-1}b^{-1}$ | toro |
| $abab^{-1}$ | bottiglia di Klein |
| $abab$ (equivalentemente $aa$ sul disco) | $\R P^2$ |
| solo un paio di lati, discordi | nastro di Möbius |
| solo un paio di lati, concordi | cilindro |

## Omotopia e gruppo fondamentale

- Stellati e convessi sono contraibili: $\pi_1=\{1\}$.
- $f$ continua induce $f_*$ omomorfismo; $(g\circ f)_*=g_*f_*$.
- Retratto: $i_*$ iniettivo, $r_*$ suriettivo.
- $\pi_1(X\times Y)=\pi_1(X)\times\pi_1(Y)$.
- Rivestimento: $p_*$ iniettivo; con $\tilde X$ semplicemente connesso, $\abs{\pi_1(X)}=\abs{p^{-1}(x_0)}$.
- Van Kampen: $\pi_1(U\cup V)=\pi_1(U)*_{\pi_1(U\cap V)}\pi_1(V)$.

| Spazio | $\pi_1$ |
|---|---|
| $\R^n$, $D^n$, punto | $\{1\}$ |
| $S^1$, $\R^2\setminus\{0\}$, cilindro, Möbius | $\Z$ |
| $S^n$, $n\ge2$ | $\{1\}$ |
| $T^2$ | $\Z^2$ |
| $\R P^2$ (e $\R P^n$, $n\ge2$) | $\Z/2\Z$ |
| figura otto, $\R^2$ meno due punti | $F_2=\Z*\Z$ |
| superficie orientabile di genere $g$ | $\langle a_i,b_i\mid\prod[a_i,b_i]\rangle$ |

**Applicazioni:** nessuna retrazione $D^2\to S^1$; Brouwer; teorema fondamentale dell'algebra.

## Curve

- $\kappa=\dfrac{\abs{\gamma'\times\gamma''}}{\abs{\gamma'}^3}$, $\quad\tau=\dfrac{(\gamma'\times\gamma'')\cdot\gamma'''}{\abs{\gamma'\times\gamma''}^2}$.
- Frenet–Serret: $\mathbf T'=\kappa\mathbf N$, $\ \mathbf N'=-\kappa\mathbf T+\tau\mathbf B$, $\ \mathbf B'=-\tau\mathbf N$.
- Elica: $\kappa=\dfrac{a}{a^2+b^2}$, $\ \tau=\dfrac{b}{a^2+b^2}$.

## Superfici

- $\mathrm I$: $E=\mathbf x_u^2$, $F=\mathbf x_u\cdot\mathbf x_v$, $G=\mathbf x_v^2$; area $\sqrt{EG-F^2}\dd u\dd v$.
- $\mathrm{II}$: $L=\mathbf x_{uu}\cdot\mathbf n$, $M=\mathbf x_{uv}\cdot\mathbf n$, $N=\mathbf x_{vv}\cdot\mathbf n$.
- $K=\dfrac{LN-M^2}{EG-F^2}$, $\quad H=\dfrac{EN-2FM+GL}{2(EG-F^2)}$.
- Grafico con gradiente nullo: $K=\det\nabla^2f$, $H=\frac12\operatorname{tr}\nabla^2f$.
- Sfera $K=1/R^2$; cilindro e piano $K=0$; toro $K=\dfrac{\cos v}{r(R+r\cos v)}$.
- Theorema egregium: $K$ è intrinseca.
- Gauss–Bonnet: $\int_SK\dd A=2\pi\chi(S)=2\pi(2-2g)$.
