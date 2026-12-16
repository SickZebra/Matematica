# 📄 Equazioni differenziali – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/equazioni-differenziali/basi-teoria.md).

## Teoria generale

| Risultato | Ipotesi | Tesi |
|---|---|---|
| Cauchy–Lipschitz | $f$ continua, loc. lipschitziana in $y$ | esiste unica soluzione locale |
| Peano | $f$ continua | esiste soluzione (forse non unica) |
| Esistenza globale | $\abs{f(t,y)}\le a(t)+b(t)\abs{y}$ | soluzione definita su tutto $I$ |
| Fuga dai compatti | $I_{\max}=(\alpha,\omega)$, $\omega<\infty$ | $\abs{y(t)}\to\infty$ per $t\to\omega^-$ |

**Forma integrale:**
$$
y(t)=y_0+\int_{t_0}^{t}f(s,y(s))\dd s .
$$

**Gronwall:** se $\varphi(t)\le\alpha+\int_{t_0}^t\beta\,\varphi$ con $\beta\ge0$, allora
$$
\varphi(t)\le\alpha\,e^{\int_{t_0}^t\beta}.
$$

**Dipendenza dai dati:** $\abs{y(t)-z(t)}\le\abs{y_0-z_0}\,e^{L\abs{t-t_0}}$.

## Metodi elementari

- **Separabili** $y'=g(t)h(y)$: prima gli zeri di $h$ (soluzioni costanti), poi $\int\frac{\mathrm dy}{h(y)}=\int g\dd t$.
- **Lineari** $y'+a(t)y=b(t)$, con $A'=a$:
$$
y=e^{-A(t)}\Big(c+\int b\,e^{A}\dd t\Big).
$$
- **Bernoulli** $y'+ay=by^\alpha$: poni $z=y^{1-\alpha}$.
- **Omogenee** $y'=F(y/t)$: poni $y=tz$.

## Sistemi lineari

- Spazio delle soluzioni di $\mathbf x'=A(t)\mathbf x$: dimensione $n$.
- **Liouville:** $W(t)=W(t_0)\,e^{\int_{t_0}^t\operatorname{tr}A}$.
- **Esponenziale:** $e^{tA}=\sum_k \frac{t^kA^k}{k!}$, $\frac{\mathrm d}{\mathrm dt}e^{tA}=Ae^{tA}$.
- $A=PDP^{-1}\Rightarrow e^{tA}=Pe^{tD}P^{-1}$.
- Blocco di Jordan $\lambda I+N$ ($N^k=0$):
$$
e^{t(\lambda I+N)}=e^{\lambda t}\sum_{j<k}\frac{t^jN^j}{j!}.
$$
- Rotazioni: $A=\begin{pmatrix}a&-b\\b&a\end{pmatrix}\Rightarrow e^{tA}=e^{at}\begin{pmatrix}\cos bt&-\sin bt\\ \sin bt&\cos bt\end{pmatrix}$.

**Duhamel (variazione delle costanti):**
$$
\mathbf x(t)=e^{(t-t_0)A}\mathbf x_0+\int_{t_0}^t e^{(t-s)A}\mathbf b(s)\dd s .
$$

**Secondo ordine** $y''+py'+qy=0$, radici $\lambda_{1,2}$ di $\lambda^2+p\lambda+q$:

| Radici | Base delle soluzioni |
|---|---|
| reali distinte | $e^{\lambda_1t},\ e^{\lambda_2t}$ |
| doppia $\lambda$ | $e^{\lambda t},\ te^{\lambda t}$ |
| $\alpha\pm i\beta$ | $e^{\alpha t}\cos\beta t,\ e^{\alpha t}\sin\beta t$ |

## Stabilità

**Linearizzazione** in un equilibrio $\mathbf x^*$, $J=Df(\mathbf x^*)$:
- tutti $\operatorname{Re}\lambda<0$: asintoticamente stabile;
- qualche $\operatorname{Re}\lambda>0$: instabile;
- altrimenti (parte reale nulla): **non decide**.

**Lyapunov:** $V$ definita positiva vicino a $\mathbf x^*$ e $\dot V=\nabla V\cdot f$:
- $\dot V\le0$: stabile;
- $\dot V<0$ fuori da $\mathbf x^*$: asintoticamente stabile.

**Piano**, con $\tau=\operatorname{tr}A$, $\Delta=\det A$:

| Condizione | Tipo |
|---|---|
| $\Delta<0$ | sella |
| $\Delta>0$, $\tau^2>4\Delta$ | nodo (stabile se $\tau<0$) |
| $\Delta>0$, $\tau^2<4\Delta$, $\tau\neq0$ | fuoco (stabile se $\tau<0$) |
| $\Delta>0$, $\tau=0$ | centro |
| $\tau^2=4\Delta$ | nodo improprio o a stella |

**Sistemi conservativi** $x''=-U'(x)$: energia $E=\tfrac12\dot x^2+U(x)$ costante; minimi di $U$ sono centri, massimi sono selle.

## EDP del secondo ordine

Per $Au_{xx}+2Bu_{xy}+Cu_{yy}+\dots=0$:

| $B^2-AC$ | Tipo | Modello |
|---|---|---|
| $<0$ | ellittica | Laplace $\Delta u=0$ |
| $=0$ | parabolica | calore $u_t=u_{xx}$ |
| $>0$ | iperbolica | onde $u_{tt}=c^2u_{xx}$ |

- **Trasporto** $u_t+cu_x=0$: $u(x,t)=g(x-ct)$.
- **d'Alembert:**
$$
u(x,t)=\frac{g(x+ct)+g(x-ct)}{2}+\frac1{2c}\int_{x-ct}^{x+ct}h(s)\dd s .
$$
- **Calore su $(0,\pi)$, Dirichlet:**
$$
u(x,t)=\sum_{n\ge1}b_n\,e^{-n^2t}\sin nx,
$$
con $b_n=\frac2\pi\int_0^\pi g(x)\sin nx\dd x$.

## Complementi (dagli appunti del corso)

- **Riccati** $u' = au^2 + bu + c$ con $\bar u$ nota: $u = \bar u + w$, poi $z = 1/w$ dà $z' = -(2a\bar u + b)z - a$
- **Forma esatta** $M\dd x + N\dd y$: su un rettangolo $\iff M_y = N_x$; soluzioni $F(x,y) = c$
- **Fattore integrante** $\mu(x)$ se $\frac{M_y - N_x}{N}$ dipende solo da $x$: $\frac{\mu'}{\mu} = \frac{M_y - N_x}{N}$
- **Autonome scalari:** gli equilibri non si attraversano; limite finito $q$ $\Rightarrow f(q) = 0$; $f$ pari e $x(0) = 0$ $\Rightarrow$ $x$ dispari
- **Riduzione d'ordine:** $x_2 = x_1\int\frac{e^{-\int p}}{x_1^2}$
- **Eulero** $at^2x'' + btx' + cx = 0$: $x = t^m$ con $am(m-1) + bm + c = 0$
- **Somiglianza:** $x_p = t^rQ(t)e^{\lambda t}$, $r$ = molteplicità di $\lambda$ come radice caratteristica
- **Sturm:** separazione (tra due zeri consecutivi di $x_1$ c'è esattamente uno zero di $x_2$); $p\le0$ $\Rightarrow$ al più uno zero; $p\to a > 0$ $\Rightarrow$ oscillatoria
- **Lineari** $X' = AX$: $\operatorname{Re}\lambda < 0$ per ogni $\lambda$ $\iff$ tutte $\to0$; limitate $\iff$ $\operatorname{Re}\lambda\le0$ e regolari quelli con $\operatorname{Re}\lambda = 0$

**Laplace**

| Regola | Formula |
|---|---|
| derivata | $\mathcal L\{f'\} = sF - f(0)$ |
| derivata seconda | $\mathcal L\{f''\} = s^2F - sf(0) - f'(0)$ |
| traslazione in $s$ | $\mathcal L\{e^{\alpha t}f\} = F(s - \alpha)$ |
| ritardo | $\mathcal L\{H(t-a)f(t-a)\} = e^{-as}F$ |
| per $t^n$ | $\mathcal L\{t^nf\} = (-1)^nF^{(n)}$ |
| convoluzione | $\mathcal L\{f*g\} = FG$ |
| periodica | $F = \frac{\int_0^pfe^{-st}}{1 - e^{-ps}}$ |

$\mathcal L\{t^n\} = \frac{n!}{s^{n+1}}$, $\ \mathcal L\{e^{\alpha t}\} = \frac{1}{s - \alpha}$, $\ \mathcal L\{\sin\omega t\} = \frac{\omega}{s^2 + \omega^2}$, $\ \mathcal L\{\cos\omega t\} = \frac{s}{s^2 + \omega^2}$, $\ \mathcal L\{\delta(t - c)\} = e^{-cs}$.

**Lotka–Volterra** $x' = hx - axy$, $y' = -ky + bxy$: integrale primo $bx - k\ln x + ay - h\ln y$; medie su un periodo $\bar x = \frac kb$, $\bar y = \frac ha$.

