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
