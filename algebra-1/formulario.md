# 📄 Algebra I – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vedi [Basi di teoria](/algebra-1/basi-teoria.md).

## Aritmetica

- Divisione euclidea: $a = bq + r$, $0\le r<b$
- $\operatorname{MCD}(a,b) = \operatorname{MCD}(b, a\bmod b)$; Bézout $d = ax + by$
- $\operatorname{MCD}(a,b)\cdot\operatorname{mcm}(a,b) = \abs{ab}$
- Lemma di Euclide: $p\mid ab\Rightarrow p\mid a$ o $p\mid b$
- $ax\equiv b \pmod n$ risolubile $\iff \operatorname{MCD}(a,n)\mid b$; $d$ soluzioni mod $n$
- $[a]$ invertibile mod $n$ $\iff \operatorname{MCD}(a,n) = 1$; $\Z/n$ campo $\iff n$ primo
- Cinese: $n_i$ coprimi $\Rightarrow\Z/N\cong\prod\Z/n_i$; $\ x = \sum a_iN_iy_i$, $N_iy_i\equiv1 \pmod{n_i}$
- $\varphi(p^k) = p^k - p^{k-1}$, $\ \varphi(n) = n\prod_{p\mid n}(1 - \tfrac1p)$, moltiplicativa
- Eulero: $a^{\varphi(n)}\equiv1$; Fermat: $a^{p-1}\equiv1$, $a^p\equiv a \pmod p$

## Gruppi

- Sottogruppo: $ab^{-1}\in H$; se finito basta la chiusura
- $\operatorname{ord}(g^k) = \dfrac{n}{\operatorname{MCD}(n,k)}$; $\ g^k = e\iff\operatorname{ord}g\mid k$
- Ciclico di ordine $n$: un sottogruppo per ogni $d\mid n$; $\varphi(n)$ generatori
- $\operatorname{ord}(g,h) = \operatorname{mcm}(\operatorname{ord}g, \operatorname{ord}h)$; $\ \Z/m\times\Z/n$ ciclico $\iff\operatorname{MCD}(m,n) = 1$
- Lagrange: $\abs G = [G:H]\,\abs H$
- Ordine primo $\Rightarrow$ ciclico
- Normale: $gNg^{-1} = N$; indice 2, abeliani, nuclei, unico sottogruppo di un ordine
- Isomorfismo I: $G/\ker f\cong f(G)$
- Isomorfismo II: $H/(H\cap N)\cong HN/N$; III: $(G/N)/(K/N)\cong G/K$

## Permutazioni

- Ordine = mcm delle lunghezze dei cicli disgiunti
- $k$-ciclo: segno $(-1)^{k-1}$; in generale $(-1)^{n - c}$ ($c$ cicli, punti fissi inclusi)
- $\abs{S_n} = n!$, $\abs{A_n} = n!/2$; $A_n$ semplice per $n\ge5$
- Coniugate $\iff$ stessa struttura in cicli; $\tau(a_1\dots a_k)\tau^{-1} = (\tau a_1\dots\tau a_k)$
- $\abs{D_n} = 2n$, $\abs{Q_8} = 8$

## Azioni e Sylow

- Orbita–stabilizzatore: $\abs{G\cdot x}\,\abs{G_x} = \abs G$
- Classi: $\abs G = \abs{Z(G)} + \sum[G:C(x_i)]$
- $p$-gruppo: $Z(G)\ne\{e\}$; ordine $p^2\Rightarrow$ abeliano
- Burnside: orbite $= \dfrac1{\abs G}\sum_g\abs{\operatorname{Fix}g}$
- $\abs G = p^am$, $p\nmid m$: $n_p\equiv1 \pmod p$, $n_p\mid m$; $n_p = 1\iff$ Sylow normale
- Cauchy: $p\mid\abs G\Rightarrow$ esiste un elemento di ordine $p$
- $n_p$ sottogruppi di ordine primo $p$: $n_p(p-1)$ elementi di ordine $p$

## Abeliani finitamente generati

- $G\cong\Z^r\oplus\Z/d_1\oplus\dots\oplus\Z/d_k$, $\ d_1\mid\dots\mid d_k$
- Numero di abeliani di ordine $\prod p_i^{a_i}$: $\prod P(a_i)$; $\ P(1..5) = 1, 2, 3, 5, 7$

## Anelli

- $A/\ker f\cong f(A)$
- $A/P$ dominio $\iff P$ primo; $\ A/M$ campo $\iff M$ massimale
- ED $\Rightarrow$ PID $\Rightarrow$ UFD; in UFD irriducibile $\iff$ primo
- PID: $(a)$ massimale $\iff a$ irriducibile
- Euclidei: $\Z$, $K[x]$, $\Z[i]$; UFD non PID: $\Z[x]$, $K[x,y]$; non UFD: $\Z[\sqrt{-5}]$

## Polinomi

- Ruffini: $f(a) = 0\iff(x - a)\mid f$
- Grado 2 o 3 su un campo: irriducibile $\iff$ nessuna radice
- Radici razionali $p/q$: $p\mid a_0$, $q\mid a_n$
- Gauss: primitivo irriducibile su $\Z\iff$ su $\Q$
- Eisenstein: $p\nmid a_n$, $p\mid a_i$ ($i<n$), $p^2\nmid a_0$
- Riduzione mod $p$ ($p\nmid a_n$): $\bar f$ irriducibile $\Rightarrow f$ irriducibile
- $x^{p-1} + \dots + 1$: Eisenstein dopo $x\mapsto x + 1$

## Campi

- $K(\alpha)\cong K[x]/(\mu_\alpha)$, $\ [K(\alpha):K] = \deg\mu_\alpha$
- Torri: $[L:K] = [L:F]\,[F:K]$
- $[\Q(\sqrt2,\sqrt3):\Q] = 4$, $\ \mu_{\sqrt2+\sqrt3} = x^4 - 10x^2 + 1$
- Spezzamento di grado $\le n!$; $x^3 - 2$ su $\Q$: grado $6$
- $\abs{\mathbb F} = p^n$; $\mathbb F_{p^n}$ unico, $\mathbb F_{p^n}^*$ ciclico; $\mathbb F_{p^m}\subseteq\mathbb F_{p^n}\iff m\mid n$
- Frobenius: $(a+b)^p = a^p + b^p$
- Galois: $\abs{\operatorname{Gal}(L/K)} = [L:K]$; sottogruppi $\leftrightarrow$ campi intermedi (inclusioni invertite); normali $\leftrightarrow$ estensioni di Galois

> [!WARNING]
> **Le 5 trappole d'esame:** (1) credere al viceversa di Lagrange ($A_4$ non ha sottogruppi di ordine 6); (2) "primo $\Rightarrow$ massimale" fuori da un PID; (3) grado 4 senza radici dichiarato irriducibile; (4) comporre le permutazioni da sinistra a destra senza dirlo; (5) Eulero applicato con $a$ e $n$ non coprimi.
