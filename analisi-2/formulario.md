# 📄 Analisi II – Formulario

Le formule e gli enunciati da avere sempre sotto mano, nello stesso ordine e con la stessa notazione delle dispense di Garroni e Malusa. Per le dimostrazioni vedi [Basi di teoria](/analisi-2/basi-teoria.md).

## 1. Curve

- Curva $\gamma = [\varphi]$: parametrizzazioni equivalenti $\psi = \varphi\circ\theta$, $\theta$ biiettiva; stessa orientazione se $\theta$ crescente
- Regolare: $\varphi \in C^1$, $\varphi' \ne 0$ all'interno; versore tangente $T = \dfrac{\varphi'}{\norm{\varphi'}}$
- $\norm{\varphi}$ costante $\Rightarrow \varphi' \perp \varphi$
- Lunghezza ($C^1$): $L(\gamma) = \displaystyle\int_a^b\norm{\varphi'(t)}\dd t$; grafico: $\displaystyle\int_a^b\sqrt{1 + f'^2}$
- Lipschitziana o $C^1$ $\Rightarrow$ rettificabile
- Connesso per archi + $f$ continua $\Rightarrow f(E)$ intervallo

## 2. Limiti

- Teorema ponte: limite $= \ell$ $\iff$ limite $= \ell$ lungo **ogni** curva
- Due curve con limiti diversi $\Rightarrow$ non esiste
- Polari: $\abs{f - \ell} \le g(\rho) \to 0$ **uniformemente in $\theta$** $\Rightarrow$ esiste
- Le rette non bastano: $\dfrac{x^2y}{x^4+y^2}$ lungo $y = x^2$ vale $\tfrac12$
- Compatto = chiuso e limitato; continua su compatto $\Rightarrow$ max e min

## 3. Calcolo differenziale scalare

- Differenziabile: $f(x_0 + h) = f(x_0) + \langle Df(x_0), h\rangle + o(\norm{h})$
- Differenziabile $\Rightarrow$ continua e $f_v = \langle Df, v\rangle$
- $C^1 \Rightarrow$ differenziabile (differenziale totale)
- Derivabile $\not\Rightarrow$ continua: $\dfrac{xy}{x^2+y^2}$
- Restrizioni: $\dfrac{\dd}{\dd t}f(\varphi(t)) = \langle Df(\varphi(t)), \varphi'(t)\rangle$
- $Df$: direzione di massima crescita, $\perp$ ai livelli
- Lagrange: $f(y) - f(x) = \langle Df(z), y - x\rangle$; convesso e $\norm{Df} \le M$ $\Rightarrow$ $M$-Lipschitz
- Schwarz: $f \in C^2 \Rightarrow f_{xy} = f_{yx}$; armonica: $\Delta f = 0$
- Taylor: $f(x_0 + h) = f + \langle Df, h\rangle + \tfrac12\langle D^2f\,h, h\rangle + o(\norm{h}^2)$
- Fermat: estremo interno $\Rightarrow Df = 0$
- $D^2 f$ def. positiva $\Rightarrow$ min; def. negativa $\Rightarrow$ max; indefinita $\Rightarrow$ sella

| $\det D^2 f$ | $f_{xx}$ | Punto critico |
|---|---|---|
| $> 0$ | $> 0$ | minimo relativo |
| $> 0$ | $< 0$ | massimo relativo |
| $< 0$ | | sella |
| $= 0$ | | il test non decide |

- Integrali parametrici: $\dfrac{\dd}{\dd x}\displaystyle\int_a^b f(x,t)\dd t = \int_a^b f_x(x,t)\dd t$
- Leibniz: $\dfrac{\dd}{\dd x}\displaystyle\int_{\alpha(x)}^{\beta(x)}f = \int_\alpha^\beta f_x + f(x,\beta)\beta' - f(x,\alpha)\alpha'$

## 4. Funzioni vettoriali, varietà, Lagrange

- Jacobiana $Df$: $m \times n$, righe = gradienti delle componenti; $J_f = \det Df$
- Catena: $D(f\circ g)(x_0) = Df(g(x_0))\,Dg(x_0)$
- Polari: $J = \rho$
- Invertibilità locale: $\det Df(x_0) \ne 0 \Rightarrow$ diffeomorfismo locale, $D(f^{-1}) = (Df)^{-1}$
- Hadamard–Caccioppoli: $\det Df \ne 0$ ovunque e $\norm{f(x)} \to \infty$ $\Rightarrow$ diffeomorfismo globale
- Dini: $f(x_0,y_0) = 0$, $f_y \ne 0$ $\Rightarrow y = g(x)$, $\ g' = -\dfrac{f_x}{f_y}$
- Dini generale: $\det D_y f \ne 0$, $\ Dg = -(D_y f)^{-1}D_x f$
- $k$-varietà: $\Sigma = \{g = 0\}$, $g : U \to \R^{n-k}$, rango $Dg = n - k$
- $T_\Sigma(x_0) = \ker Dg(x_0)$, $\ N_\Sigma(x_0) = \operatorname{span}\{Dg_j(x_0)\}$
- Lagrange: $Df(x_0) = \lambda_1 Dg_1(x_0) + \dots + \lambda_{n-k}Dg_{n-k}(x_0)$ (più i punti dove il rango cade)

## 5. Derivata complessa e serie di potenze

- Cauchy–Riemann: $u_x = v_y$, $u_y = -v_x$; $\ f' = u_x + iv_x$
- Olomorfa $\Rightarrow u, v$ armoniche
- $\bar z$ non è derivabile in nessun punto
- $\lambda = \limsup\sqrt[k]{\abs{a_k}}$, $\ R = 1/\lambda$; oppure $R = \lim\abs{a_k/a_{k+1}}$
- Dentro il disco: olomorfa, derivabile termine a termine, stesso raggio
- $e^z = \sum\dfrac{z^k}{k!}$, $\ \dfrac{1}{1-z} = \sum z^k$ ($\abs z < 1$), $\ e^{iz} = \cos z + i\sin z$
- Prolungamento analitico: $f = g$ su un insieme con punto di accumulazione $\Rightarrow f = g$ sul connesso

## 6. Integrali curvilinei e forme

- Di funzione: $\displaystyle\int_\gamma f\dd s = \int_a^b f(\varphi)\norm{\varphi'}\dd t$ (non dipende dal verso)
- Di forma / lavoro: $\displaystyle\int_\gamma\omega = \int_a^b\langle F(\varphi), \varphi'\rangle\dd t$ (cambia segno col verso)
- Esatta ($\omega = \dd U$): $\displaystyle\int_\gamma\omega = U(Q) - U(P)$, integrale nullo sulle curve chiuse
- Chiusa: $\partial_j A_i = \partial_i A_j$; in $\R^3$: $\operatorname{curl}F = 0$
- Esatta $\Rightarrow$ chiusa; chiusa + stellato o semplicemente connesso $\Rightarrow$ esatta
- Omotopia: forma chiusa, curve omotope $\Rightarrow$ stesso integrale
- Forma dell'angolo $\dfrac{-y\dd x + x\dd y}{x^2+y^2}$: chiusa, non esatta, un giro $= 2\pi$
- $\operatorname{curl}F = (\partial_y F_3 - \partial_z F_2,\ \partial_z F_1 - \partial_x F_3,\ \partial_x F_2 - \partial_y F_1)$

## 7. Integrali doppi e teoremi nel piano

- Riduzione: $\displaystyle\iint_D f = \int_a^b\!\!\int_{\alpha(x)}^{\beta(x)}f\dd y\dd x$
- Cambiamento di variabili: $\dd x\dd y = \abs{J_\Phi}\dd u\dd v$; polari $\rho$, ellittiche $ab\rho$
- Simmetria: $f$ dispari rispetto a una simmetria del dominio $\Rightarrow \iint = 0$
- $\partial\Omega^+$: il dominio resta a sinistra
- Gauss–Green: $\displaystyle\iint_\Omega f_x = \int_{\partial\Omega^+}f\dd y$, $\ \displaystyle\iint_\Omega f_y = -\int_{\partial\Omega^+}f\dd x$
- Stokes piano: $\displaystyle\iint_\Omega(\partial_x F_2 - \partial_y F_1) = \int_{\partial\Omega^+}F_1\dd x + F_2\dd y$
- Divergenza piana: $\displaystyle\iint_\Omega\operatorname{div}F = \int_{\partial\Omega^+}\langle F, N\rangle\dd s$ ($N$ esterna)
- Area: $\displaystyle\int_{\partial\Omega^+}x\dd y = -\int_{\partial\Omega^+}y\dd x = \tfrac12\int_{\partial\Omega^+}x\dd y - y\dd x$

## 8. Analisi complessa

- $\displaystyle\int_\gamma f\dd z = \int_a^b f(\varphi(t))\varphi'(t)\dd t$; $\ \abs{\int_\gamma f} \le \max_\gamma\abs f\cdot L(\gamma)$
- $\displaystyle\int_{\abs{z - z_0} = r}(z - z_0)^k\dd z = 2\pi i$ se $k = -1$, altrimenti $0$
- $\operatorname{Ind}_\gamma(z) = \dfrac{1}{2\pi i}\displaystyle\int_\gamma\dfrac{\dd\zeta}{\zeta - z} \in \Z$
- Cauchy–Goursat: $f \in H(E) \Rightarrow \int_{\partial R}f = 0$
- Formula di Cauchy: $f^{(k)}(z) = \dfrac{k!}{2\pi i}\displaystyle\int_C\dfrac{f(\zeta)}{(\zeta - z)^{k+1}}\dd\zeta$
- Olomorfa $\Rightarrow$ analitica; Liouville: intera e limitata $\Rightarrow$ costante; TFA
- Laurent: nessun termine negativo = eliminabile; finiti = polo; infiniti = essenziale
- Polo semplice: $\operatorname{Res} = \lim(z - z_0)f$; per $\frac gh$: $\dfrac{g(z_0)}{h'(z_0)}$
- Polo di ordine $m$: $\operatorname{Res} = \dfrac{1}{(m-1)!}\lim\dfrac{\dd^{m-1}}{\dd z^{m-1}}[(z - z_0)^m f]$
- Teorema dei residui: $\displaystyle\int_{\partial D^+}f = 2\pi i\sum\operatorname{Res}[f, z_j]$
- Trigonometrici: $z = e^{it}$, $\cos t = \frac{z + z^{-1}}{2}$, $\sin t = \frac{z - z^{-1}}{2i}$, $\dd t = \frac{\dd z}{iz}$
- Razionali su $\R$ ($\deg Q \ge \deg P + 2$): $2\pi i\sum_{\operatorname{Im}z_j > 0}\operatorname{Res}$
- Con $\cos(ax)$, $a > 0$: integra $\frac PQ e^{iaz}$ e prendi la parte reale
- $\displaystyle\int_0^{2\pi}\frac{\dd t}{1 + \lambda\cos t} = \frac{2\pi}{\sqrt{1 - \lambda^2}}$ ($0 \le \lambda < 1$)
- $\displaystyle\int_\R\frac{\dd x}{1 + x^4} = \frac{\pi}{\sqrt2}$, $\ \displaystyle\int_\R\frac{\cos x}{1 + x^2}\dd x = \frac\pi e$, $\ \displaystyle\int_0^{+\infty}\frac{\sin x}{x}\dd x = \frac\pi2$

## 9. Superfici e integrali in 3D

- $\nu = \dfrac{\Phi_u\times\Phi_v}{\norm{\Phi_u\times\Phi_v}}$, $\ \dd\sigma = \norm{\Phi_u\times\Phi_v}\dd u\dd v$
- Grafico: $\dd\sigma = \sqrt{1 + g_x^2 + g_y^2}\dd x\dd y$; sfera: $R^2\sin\varphi\dd\varphi\dd\theta$; cilindro: $R\dd\theta\dd z$
- Flusso: $\displaystyle\iint_\Sigma\langle F, \nu\rangle\dd\sigma = \iint_D\langle F(\Phi), \Phi_u\times\Phi_v\rangle\dd u\dd v$
- Stokes: $\displaystyle\iint_\Sigma\langle\operatorname{curl}F, \nu\rangle\dd\sigma = \int_{\partial\Sigma^+}\langle F, T\rangle\dd s$ (mano destra)
- Fili: $\displaystyle\iint_D\int_{g_1}^{g_2}f\dd z$; strati: $\displaystyle\int_c^d\iint_{E_z}f$; Cavalieri: $\operatorname{Vol} = \int\operatorname{Area}(E_z)\dd z$

| Coordinate | $\abs{J}$ |
|---|---|
| cilindriche | $\rho$ |
| sferiche ($\varphi$ dall'asse $z$) | $r^2\sin\varphi$ |

- Divergenza: $\displaystyle\iiint_\Omega\operatorname{div}F = \iint_{\partial\Omega}\langle F, \nu\rangle\dd\sigma$ ($\nu$ esterna)

## Complementi (fuori dalle dispense)

- Uniforme: $\sup_E\abs{f_n - f} \to 0$; limite uniforme di continue è continuo
- M-test: $\abs{f_n} \le M_n$, $\sum M_n < \infty$ $\Rightarrow$ convergenza totale
- Fourier: $a_n = \dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f\cos nx$, $\ b_n = \dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f\sin nx$
- Dirichlet: la serie converge a $\dfrac{f(x^+) + f(x^-)}{2}$
- Parseval: $\dfrac1\pi\displaystyle\int_{-\pi}^\pi f^2 = \dfrac{a_0^2}{2} + \sum(a_n^2 + b_n^2)$
- Gauss: $\displaystyle\int_\R e^{-x^2}\dd x = \sqrt\pi$
- EDO: Cauchy–Lipschitz; $y'' + ay' + by = 0$ con le radici di $\lambda^2 + a\lambda + b$; somiglianza $y_p = x^s e^{\mu x}q(x)$

> [!WARNING]
> **Le 7 trappole d'esame:**
> 1. dimenticare $\rho$ (o $r^2\sin\varphi$) nel Jacobiano;
> 2. concludere che un limite esiste guardando solo le rette;
> 3. confondere "derivabile" con "differenziabile";
> 4. applicare Gauss–Green o la divergenza con una singolarità **dentro** il dominio;
> 5. orientare male il bordo (piano: dominio a sinistra; spazio: mano destra);
> 6. nei residui, contare i poli del semipiano sbagliato o usare $\cos z$ al posto di $e^{iz}$;
> 7. nei moltiplicatori di Lagrange, dimenticare i punti dove il vincolo non ha rango massimo.
