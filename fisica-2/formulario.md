# 📄 Fisica generale II – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/fisica-2/basi-teoria.md).

## Costanti

| Grandezza | Valore |
|---|---|
| $\varepsilon_0$ | $8{,}854\cdot10^{-12}\,\mathrm{F/m}$ |
| $k=1/(4\pi\varepsilon_0)$ | $8{,}99\cdot10^{9}\,\mathrm{N\,m^2/C^2}$ |
| $\mu_0$ | $4\pi\cdot10^{-7}\,\mathrm{H/m}$ |
| $c=1/\sqrt{\mu_0\varepsilon_0}$ | $3{,}00\cdot10^8\,\mathrm{m/s}$ |
| $e$ | $1{,}602\cdot10^{-19}\,\mathrm C$ |
| $m_e$ | $9{,}11\cdot10^{-31}\,\mathrm{kg}$ |

## Elettrostatica

- Coulomb: $F=k\dfrac{q_1q_2}{r^2}$; campo di una carica $E=k\dfrac{q}{r^2}$; potenziale $V=k\dfrac qr$.
- $\mathbf E=-\nabla V$, $\quad V_B-V_A=-\int_A^B\mathbf E\cdot\mathrm d\mathbf l$, $\quad U=qV$.
- Gauss: $\oint\mathbf E\cdot\hat{\mathbf n}\dd A=\dfrac{Q_{\text{int}}}{\varepsilon_0}$, $\quad\nabla\cdot\mathbf E=\dfrac{\rho}{\varepsilon_0}$.
- Poisson: $\Delta V=-\rho/\varepsilon_0$.
- Dipolo: $\boldsymbol\tau=\mathbf p\times\mathbf E$, $\ U=-\mathbf p\cdot\mathbf E$.

| Sorgente | Campo |
|---|---|
| filo infinito $\lambda$ | $\dfrac{\lambda}{2\pi\varepsilon_0r}$ |
| piano infinito $\sigma$ | $\dfrac{\sigma}{2\varepsilon_0}$ |
| appena fuori da un conduttore | $\dfrac{\sigma}{\varepsilon_0}$ |
| sfera uniforme, dentro | $\dfrac{Qr}{4\pi\varepsilon_0R^3}$ |
| anello, sull'asse | $\dfrac{kQz}{(a^2+z^2)^{3/2}}$ |

## Condensatori e dielettrici

| Geometria | $C$ |
|---|---|
| piano | $\varepsilon_0A/d$ |
| sferico | $4\pi\varepsilon_0ab/(b-a)$ |
| cilindrico | $2\pi\varepsilon_0L/\ln(b/a)$ |

- Parallelo $C=\sum C_i$; serie $1/C=\sum1/C_i$.
- Energia $U=\dfrac{Q^2}{2C}=\dfrac12CV^2$; densità $u_E=\dfrac{\varepsilon_0}{2}E^2$.
- $\mathbf D=\varepsilon_0\mathbf E+\mathbf P=\varepsilon_0\varepsilon_r\mathbf E$; $\nabla\cdot\mathbf D=\rho_{\text{lib}}$.
- Raccordo: $D_n$ e $E_t$ continui.

## Correnti

- $I=\dfrac{\mathrm dQ}{\mathrm dt}$, $\ \mathbf J=nq\mathbf v_d$, $\ \nabla\cdot\mathbf J+\partial_t\rho=0$.
- Ohm: $\mathbf J=\sigma_c\mathbf E$, $\ V=RI$, $\ R=\rho_c L/A$.
- Joule: $P=RI^2=V^2/R$.
- Serie $R=\sum R_i$; parallelo $1/R=\sum1/R_i$.
- RC, $\tau=RC$: carica $q=C\mathcal E(1-e^{-t/\tau})$, scarica $q=Q_0e^{-t/\tau}$.

## Magnetismo

- Lorentz: $\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)$; filo $\mathrm d\mathbf F=I\,\mathrm d\mathbf l\times\mathbf B$.
- Ciclotrone: $r=\dfrac{mv}{\abs qB}$, $\ \omega=\dfrac{\abs qB}{m}$.
- Spira: $\mathbf m=IA\hat{\mathbf n}$, $\ \boldsymbol\tau=\mathbf m\times\mathbf B$, $\ U=-\mathbf m\cdot\mathbf B$.
- Hall: $V_H=\dfrac{IB}{nqh}$.
- Biot–Savart: $\mathrm d\mathbf B=\dfrac{\mu_0I}{4\pi}\,\dfrac{\mathrm d\mathbf l\times\hat{\mathbf r}}{r^2}$.
- Ampère: $\oint\mathbf B\cdot\mathrm d\mathbf l=\mu_0I_{\text{conc}}$; $\ \nabla\cdot\mathbf B=0$.

| Sorgente | Campo |
|---|---|
| filo infinito | $\dfrac{\mu_0I}{2\pi r}$ |
| centro di una spira | $\dfrac{\mu_0I}{2a}$ |
| solenoide | $\mu_0nI$ |
| toroide | $\dfrac{\mu_0NI}{2\pi r}$ |
| forza tra fili, per metro | $\dfrac{\mu_0I_1I_2}{2\pi d}$ |

- Materia: $\mathbf H=\mathbf B/\mu_0-\mathbf M$, $\ \mathbf B=\mu_0\mu_r\mathbf H$; raccordo: $B_n$ e $H_t$ continui.

## Induzione

- Faraday–Lenz: $\mathcal E=-\dfrac{\mathrm d\Phi_B}{\mathrm dt}$; mozionale $\mathcal E=B\ell v$.
- $\Phi=LI$, $\ \mathcal E_L=-L\dot I$; solenoide $L=\mu_0N^2A/\ell$.
- RL: $\tau=L/R$; energia $\frac12LI^2$, densità $u_B=\dfrac{B^2}{2\mu_0}$.
- RLC: $\omega_0=\dfrac1{\sqrt{LC}}$, $\ \gamma=\dfrac R{2L}$, $\ R_c=2\sqrt{L/C}$.
- Impedenze: $Z_R=R$, $Z_L=i\omega L$, $Z_C=\dfrac1{i\omega C}$.

## Maxwell e onde

$$
\begin{aligned}
\nabla\cdot\mathbf E&=\frac{\rho}{\varepsilon_0}, &
\nabla\cdot\mathbf B&=0,\\
\nabla\times\mathbf E&=-\partial_t\mathbf B, &
\nabla\times\mathbf B&=\mu_0\mathbf J+\mu_0\varepsilon_0\partial_t\mathbf E .
\end{aligned}
$$

- Onda piana: $\omega=ck$, $\ B=E/c$, $\ \mathbf E\perp\mathbf B\perp\hat{\mathbf k}$.
- Poynting: $\mathbf S=\dfrac1{\mu_0}\mathbf E\times\mathbf B$; $\ \partial_tu+\nabla\cdot\mathbf S=-\mathbf J\cdot\mathbf E$.
- Intensità $I=\frac12c\varepsilon_0E_0^2$; pressione $I/c$ (assorbe), $2I/c$ (riflette).

## Ottica

- $n=c/v$; Snell $n_1\sin\theta_1=n_2\sin\theta_2$.
- Angolo limite $\sin\theta_c=n_2/n_1$; Brewster $\tan\theta_B=n_2/n_1$.
- Incidenza normale: $R=\Big(\dfrac{n_1-n_2}{n_1+n_2}\Big)^2$.
- Young: massimi $d\sin\theta=m\lambda$, interfrangia $\Delta y=\lambda L/d$.
- Fenditura singola: **minimi** $a\sin\theta=m\lambda$ ($m\neq0$).
- Reticolo: $I=I_0\Big(\dfrac{\sin(N\delta/2)}{\sin(\delta/2)}\Big)^2$.
- Rayleigh: $\theta_{\min}=1{,}22\,\lambda/D$.
