# 📄 Analisi reale – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vedi [Basi di teoria](/analisi-reale/basi-teoria.md).

## Misura

- $\sigma$-algebra: $X$, complementari, unioni numerabili
- Misura: $\mu(\emptyset) = 0$, $\sigma$-additiva
- Continuità dal basso sempre; dall'alto se $\mu(E_1) < \infty$
- Carathéodory: $\lambda^*(A) = \lambda^*(A\cap E) + \lambda^*(A\setminus E)$ per ogni $A$
- Numerabili e Cantor: misura $0$; Vitali: non misurabile (assioma della scelta)
- Regolarità: $C\subseteq E\subseteq A$, chiuso e aperto, $\lambda(A\setminus C) < \varepsilon$

## Integrale

- Semplici $\to$ positive (sup) $\to$ $f = f^+ - f^-$; $L^1$: $\int\abs f < \infty$
- Chebyshev: $\mu(f\ge t)\le\dfrac1t\int f$
- $f\ge0$, $\int f = 0\Rightarrow f = 0$ q.o.

## Teoremi di passaggio al limite

| Teorema | Ipotesi | Tesi |
|---|---|---|
| Beppo Levi | $0\le f_n\uparrow f$ | $\int f_n\to\int f$ |
| Serie positive | $g_k\ge0$ | $\int\sum g_k = \sum\int g_k$ |
| Fatou | $f_n\ge0$ | $\int\liminf f_n\le\liminf\int f_n$ |
| Lebesgue | $f_n\to f$ q.o., $\abs{f_n}\le g\in L^1$ | $\int\abs{f_n - f}\to0$ |

- Dominanti utili: $\dfrac{nx}{1+n^2x^2}\le\dfrac12$, $\ (1 - \tfrac xn)^n\chi_{[0,n]}\le e^{-x}$, $\ \abs{\sin}\le1$
- Controesempi: $n\chi_{(0,1/n)}$ (concentrazione), $\chi_{[n,n+1]}$ (fuga all'infinito)
- Derivazione sotto il segno: $\abs{\partial_tf}\le g\in L^1$

## Riemann e Fubini

- Riemann-integrabile $\iff$ limitata e discontinuità di misura nulla
- $\int_0^\infty\frac{\sin x}{x}$: improprio sì, Lebesgue no
- Tonelli: $f\ge0$, ordine qualsiasi
- Fubini: $f\in L^1$ (verificalo con Tonelli su $\abs f$)
- Controesempio: $\dfrac{x^2 - y^2}{(x^2+y^2)^2}$ su $(0,1)^2$: $\pm\dfrac\pi4$

## Spazi Lp

- Young: $ab\le\dfrac{a^p}p + \dfrac{b^q}q$
- Hölder: $\int\abs{fg}\le\norm f_p\norm g_q$, $\ \tfrac1p + \tfrac1q = 1$
- Minkowski: $\norm{f+g}_p\le\norm f_p + \norm g_p$
- $\mu(X) < \infty$, $p < r$: $\norm f_p\le\mu(X)^{1/p - 1/r}\norm f_r$
- $\R$: $\frac1x\chi_{[1,\infty)}\in L^2\setminus L^1$, $\ \frac1{\sqrt x}\chi_{(0,1)}\in L^1\setminus L^2$
- Riesz–Fischer: $L^p$ completo; Cauchy in $L^p$ $\Rightarrow$ sottosuccessione q.o.
- $C_c$ denso in $L^p$ per $p < \infty$, non in $L^\infty$

## Convergenze

- $L^p\Rightarrow$ misura $\Rightarrow$ sottosuccessione q.o.
- Q.o. e $\mu(X) < \infty$ $\Rightarrow$ misura; Egorov: quasi uniforme
- Q.o. + dominante $\Rightarrow$ $L^p$
- $n\chi_{(0,1/n)}$: q.o. sì, $L^1$ no; macchina da scrivere: $L^1$ sì, q.o. no

## Hilbert

- Parallelogramma: $\norm{f+g}^2 + \norm{f-g}^2 = 2\norm f^2 + 2\norm g^2$
- Proiezione su convesso chiuso: unica; su sottospazio: $x - P_Mx\perp M$
- Riesz: $\varphi(x) = \langle x, y\rangle$, $\norm\varphi = \norm y$
- Bessel: $\sum\abs{\langle x, e_k\rangle}^2\le\norm x^2$
- Completo $\iff$ Parseval $\iff$ $x = \sum\langle x,e_k\rangle e_k$
- $\{e^{ikx}/\sqrt{2\pi}\}$ completo in $L^2(-\pi,\pi)$

## Integrali con parametro, convoluzione, proiezioni

- Continuità di $F(t) = \int f(x,t)$: continuità in $t$ + dominante $g(x)$ **locale** in $t$
- $F'(t) = \int\partial_tf$ se $\abs{\partial_tf}\le h\in L^1$ per $t$ in un intorno; derivata negli estremi: rapporto incrementale + convergenza monotona (spesso $\pm\infty$)
- $\norm{f*g}_1\le\norm f_1\norm g_1$; $\ \norm{f*g}_\infty\le\norm f_1\norm g_\infty$ e $f*g$ continua
- $(\chi_{(a,b)}*g)(x) = \int_{x-b}^{x-a}g$
- $M = \{\langle f, g\rangle = 0\}$: $M^\perp = \operatorname{span}\{g\}$, $P_Mf = f - \frac{\langle f, g\rangle}{\norm g^2}g$
- Semispazio $\{\langle f, g\rangle\le0\}$: $P f = f - \frac{\max\{\langle f, g\rangle, 0\}}{\norm g^2}g$; cono $\{f\ge0\}$: $Pf = f^+$
- Proiezione su convesso: $\langle x - y, c - y\rangle\le0$ per ogni $c\in C$
- Sottospazio che contiene $C_c$: denso, quindi $M^\perp = \{0\}$

## Derivazione

- BV $\iff$ differenza di crescenti; monotone derivabili q.o.
- Lipschitz $\Rightarrow$ AC $\Rightarrow$ BV
- AC $\iff F(x) = F(a) + \int_a^xF'$, $\ F'\in L^1$
- Cantor: continua, crescente, $c' = 0$ q.o., non AC
- $x\sin(1/x)$: continua, non BV
- Radon–Nikodym: $\nu\ll\mu$ $\Rightarrow$ $\nu(E) = \int_Eh\dd\mu$

> [!WARNING]
> **Le 5 trappole d'esame:** (1) convergenza dominata con un "dominante" che dipende da $n$; (2) Fubini senza aver verificato $f\in L^1$; (3) continuità dall'alto senza misura finita; (4) inclusioni tra $L^p$ su misura infinita; (5) confondere "continua e $f' = 0$ q.o." con "costante" (Cantor).
