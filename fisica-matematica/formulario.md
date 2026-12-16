# 📄 Fisica matematica – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/fisica-matematica/basi-teoria.md).

## Lagrangiana e azione

- $L=T-V$, $\ T=\frac12\dot q^{\mathsf T}A(q)\dot q$.
- Eulero–Lagrange: $\dfrac{\mathrm d}{\mathrm dt}\dfrac{\partial L}{\partial\dot q_i}=\dfrac{\partial L}{\partial q_i}$.
- Momento coniugato $p_i=\partial L/\partial\dot q_i$; coordinata ciclica, quindi $p_i$ conservato.
- Azione $S=\int L\dd t$; moti = punti stazionari a estremi fissi.

## Hamiltoniana

- Legendre: $H=p\cdot\dot q-L$; per $L=T-V$: $H=\frac12p^{\mathsf T}A^{-1}p+V$.
- Hamilton: $\dot q=\dfrac{\partial H}{\partial p}$, $\ \dot p=-\dfrac{\partial H}{\partial q}$; $\ \dfrac{\mathrm dH}{\mathrm dt}=\dfrac{\partial H}{\partial t}$.
- Forma compatta $\dot x=J\nabla H$, $\ J=\begin{pmatrix}0&I\\-I&0\end{pmatrix}$.

## Parentesi di Poisson

$$
\{f,g\}=\sum_i\Big(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\Big)
$$

- $\{q_i,p_j\}=\delta_{ij}$, $\{q_i,q_j\}=\{p_i,p_j\}=0$.
- $\dot f=\{f,H\}+\partial_tf$; integrale primo se $\{f,H\}=0$.
- Jacobi: $\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0$.
- Momento angolare: $\{L_x,L_y\}=L_z$ e cicliche, $\ \{L^2,L_i\}=0$.

## Trasformazioni canoniche

- Canonica se conserva le parentesi fondamentali, cioè $M^{\mathsf T}JM=J$; con $n=1$: $\{Q,P\}=1$.
- Liouville: il flusso hamiltoniano conserva il volume ($\nabla\cdot X=0$).

| Generatrice | Relazioni |
|---|---|
| $F_1(q,Q)$ | $p=\partial_qF_1$, $\ P=-\partial_QF_1$ |
| $F_2(q,P)$ | $p=\partial_qF_2$, $\ Q=\partial_PF_2$ |
| $F_3(p,Q)$ | $q=-\partial_pF_3$, $\ P=-\partial_QF_3$ |
| $F_4(p,P)$ | $q=-\partial_pF_4$, $\ Q=\partial_PF_4$ |

Sempre $K=H+\partial_tF$.

## Hamilton–Jacobi e azione-angolo

- $\partial_tS+H(q,\partial_qS,t)=0$; moto da $\partial_\alpha S=\beta$.
- Stazionaria: $S=W-Et$, $\ H(q,\partial_qW)=E$.
- Azione $I=\frac1{2\pi}\oint p\dd q$, $\ \omega=\dfrac{\mathrm dH}{\mathrm dI}$, $\ T=2\pi\dfrac{\mathrm dI}{\mathrm dE}$.
- Oscillatore: $I=E/\omega$, $H=\omega I$.

## Stabilità e piccole oscillazioni

- Lagrange–Dirichlet: minimo stretto di $V$, quindi equilibrio stabile.
- Linearizzato: $A\ddot x+Bx=0$ con $B=\nabla^2V(q^*)$.
- Frequenze: $\det(B-\omega^2A)=0$; modi $A$-ortonormali.

## EDP

| Equazione | Soluzione tipo |
|---|---|
| onde su $\R$ | $\dfrac{f(x+ct)+f(x-ct)}{2}+\dfrac1{2c}\displaystyle\int_{x-ct}^{x+ct}g$ |
| onde su $(0,\ell)$, Dirichlet | $\sum(a_n\cos\omega_nt+b_n\sin\omega_nt)\sin\frac{n\pi x}{\ell}$ |
| calore su $(0,\ell)$, Dirichlet | $\sum b_ne^{-D(n\pi/\ell)^2t}\sin\frac{n\pi x}{\ell}$ |
| calore, Neumann | $\frac{a_0}{2}+\sum a_ne^{-D(n\pi/\ell)^2t}\cos\frac{n\pi x}{\ell}$ |
| calore su $\R$ | $\Phi*f$, $\ \Phi=\dfrac{e^{-x^2/(4Dt)}}{\sqrt{4\pi Dt}}$ |
| Laplace nel disco | $\frac{a_0}2+\sum r^n(a_n\cos n\theta+b_n\sin n\theta)$ |

- Coefficienti: $b_n=\frac2\ell\int_0^\ell f\sin\frac{n\pi x}{\ell}\dd x$, $\ a_n=\frac2\ell\int_0^\ell f\cos\frac{n\pi x}{\ell}\dd x$.
- Onde: $\omega_n=n\pi c/\ell$; energia $\frac12\int(u_t^2+c^2u_x^2)$ conservata.
- Calore: principio del massimo sul bordo parabolico.
- Laplace: media sulle sfere, principio del massimo, unicità di Dirichlet.
- Neumann: compatibilità $\int_\Omega f=\oint_{\partial\Omega}h$, soluzione a meno di costanti.
- Green: $\int_\Omega\abs{\nabla w}^2=\oint w\,\partial_nw-\int_\Omega w\Delta w$.
