# 📄 Analisi II – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vedi [Basi di teoria](/analisi-2/basi-teoria.md).

## Limiti e continuità

- Limite diverso lungo due curve $\Rightarrow$ non esiste
- Polari: $\abs{f - L} \le g(\rho) \to 0$ **uniformemente in $\theta$** $\Rightarrow$ esiste
- Le rette non bastano: $\dfrac{x^2y}{x^4+y^2}$ lungo $y = x^2$
- Compatto $=$ chiuso e limitato; continua su compatto $\Rightarrow$ max e min (Weierstrass)

## Differenziabilità

- Differenziabile: $f(\vec x_0 + \vec h) = f(\vec x_0) + \nabla f\cdot\vec h + o(\norm{\vec h})$
- Differenziabile $\Rightarrow$ continua, con derivate direzionali $D_{\vec v}f = \nabla f\cdot\vec v$
- $C^1 \Rightarrow$ differenziabile (differenziale totale)
- Derivate parziali esistenti $\not\Rightarrow$ continua
- Catena: $J_{f\circ g} = J_f\,J_g$; $\ \dfrac{\dd}{\dd t}f(\vec\gamma(t)) = \nabla f\cdot\vec\gamma\,'$
- $\nabla f$: direzione di massima crescita, perpendicolare ai livelli

## Taylor ed estremi liberi

- $f(\vec x_0 + \vec h) = f + \nabla f\cdot\vec h + \tfrac12\vec h^{\mathsf T}H\vec h + o(\norm{\vec h}^2)$
- Schwarz: $f \in C^2 \Rightarrow f_{xy} = f_{yx}$
- Punto critico: $\nabla f = \vec 0$

| $\det H$ | $f_{xx}$ | Punto |
|---|---|---|
| $> 0$ | $> 0$ | minimo locale |
| $> 0$ | $< 0$ | massimo locale |
| $< 0$ | | sella |
| $= 0$ | | test non conclusivo |

## Dini e Lagrange

- Dini: $F(x_0,y_0) = 0$, $F_y \ne 0$ $\Rightarrow y = g(x)$, $\ g' = -\dfrac{F_x}{F_y}$
- Tangente a $F = 0$: $\nabla F(x_0,y_0)\cdot(x - x_0, y - y_0) = 0$
- Lagrange: $\nabla f = \lambda\nabla g$, $g = 0$ (più i punti con $\nabla g = \vec 0$)
- Estremi assoluti: punti critici interni + frontiera, poi confronta i valori

## Successioni e serie di funzioni

- Uniforme: $\sup_E\abs{f_n - f} \to 0$
- Limite uniforme di continue è continuo; $\int f_n \to \int f$
- Limite discontinuo di continue $\Rightarrow$ non uniforme
- M-test: $\abs{f_n} \le M_n$, $\sum M_n < \infty$ $\Rightarrow$ convergenza uniforme
- Raggio: $R = \dfrac{1}{\limsup\sqrt[n]{\abs{a_n}}} = \lim\abs{\dfrac{a_n}{a_{n+1}}}$
- Dentro $(-R, R)$: derivazione e integrazione termine a termine; estremi a parte
- $\dfrac1{1-x} = \sum x^n$, $\ -\ln(1-x) = \sum\dfrac{x^n}{n}$, $\ e^x = \sum\dfrac{x^n}{n!}$
- $\arctan x = \sum\dfrac{(-1)^nx^{2n+1}}{2n+1}$, $\ \sin x = \sum\dfrac{(-1)^nx^{2n+1}}{(2n+1)!}$, $\ \cos x = \sum\dfrac{(-1)^nx^{2n}}{(2n)!}$

## Fourier

- $a_n = \dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f\cos nx$, $\ b_n = \dfrac1\pi\displaystyle\int_{-\pi}^{\pi}f\sin nx$
- Pari: solo coseni; dispari: solo seni
- Dirichlet: converge a $\dfrac{f(x^+) + f(x^-)}{2}$
- Parseval: $\dfrac1\pi\displaystyle\int_{-\pi}^\pi f^2 = \dfrac{a_0^2}{2} + \sum(a_n^2 + b_n^2)$
- $x = 2\sum\dfrac{(-1)^{n+1}}{n}\sin nx$ su $(-\pi,\pi)$; $\ \sum\dfrac1{n^2} = \dfrac{\pi^2}{6}$

## Integrali multipli

- Riduzione: $\displaystyle\iint_D f = \int_a^b\!\!\int_{\alpha(x)}^{\beta(x)}f\dd y\dd x$
- Cambio di variabili: $\dd x\dd y = \abs{\det J}\dd u\dd v$

| Coordinate | $\abs{\det J}$ |
|---|---|
| Polari | $\rho$ |
| Ellittiche $x = a\rho\cos\theta$, $y = b\rho\sin\theta$ | $ab\rho$ |
| Cilindriche | $\rho$ |
| Sferiche ($\varphi$ dall'asse $z$) | $r^2\sin\varphi$ |

- Fili: $\displaystyle\iint_D\int_{g_1}^{g_2}f\dd z$; strati: $\displaystyle\int_c^d\iint_{E_z}f$
- Gauss: $\displaystyle\int_\R e^{-x^2}\dd x = \sqrt\pi$
- $\displaystyle\int_{\norm x\ge1}\norm x^{-\alpha}$ converge $\iff \alpha > n$; $\ \displaystyle\int_{\norm x\le1}\norm x^{-\alpha}$ converge $\iff \alpha < n$

## Curve e forme differenziali

- Lunghezza: $\displaystyle\int_a^b\norm{\vec\gamma\,'}\dd t$; prima specie: $\displaystyle\int f(\vec\gamma)\norm{\vec\gamma\,'}\dd t$
- Lavoro: $\displaystyle\int_a^b\vec F(\vec\gamma)\cdot\vec\gamma\,'\dd t$
- Esatta $\Rightarrow$ chiusa ($P_y = Q_x$); chiusa + semplicemente connesso $\Rightarrow$ esatta
- Esatta: $\int_\gamma\omega = U(B) - U(A)$, $\oint = 0$
- Forma dell'angolo $\dfrac{-y\dd x + x\dd y}{x^2+y^2}$: chiusa, non esatta, $\oint = 2\pi$

## Teoremi integrali

- Gauss–Green: $\displaystyle\oint_{\partial D}P\dd x + Q\dd y = \iint_D(Q_x - P_y)$ (bordo antiorario)
- Area: $\dfrac12\displaystyle\oint(x\dd y - y\dd x)$
- Superficie: $\dd\sigma = \norm{\vec r_u\times\vec r_v}\dd u\dd v$; grafico: $\sqrt{1 + g_x^2 + g_y^2}$; sfera: $R^2\sin\varphi$
- Divergenza: $\displaystyle\iint_{\partial\Omega}\vec F\cdot\vec n = \iiint_\Omega\operatorname{div}\vec F$ (normale uscente)
- Stokes: $\displaystyle\oint_{\partial S}\vec F\cdot\dd\vec r = \iint_S\operatorname{rot}\vec F\cdot\vec n$

## Equazioni differenziali

- Cauchy–Lipschitz: $f$ continua e lipschitziana in $y$ $\Rightarrow$ esistenza e unicità locale
- $y'' + ay' + by = 0$: radici di $\lambda^2 + a\lambda + b$

| Radici | Soluzione |
|---|---|
| $\lambda_1 \ne \lambda_2$ reali | $c_1e^{\lambda_1x} + c_2e^{\lambda_2x}$ |
| $\lambda$ doppia | $(c_1 + c_2x)e^{\lambda x}$ |
| $\alpha\pm i\beta$ | $e^{\alpha x}(c_1\cos\beta x + c_2\sin\beta x)$ |

- Somiglianza: $g = e^{\mu x}p(x)$ $\Rightarrow y_p = x^se^{\mu x}q(x)$, $s$ = molteplicità di $\mu$ come radice

> [!WARNING]
> **Le 5 trappole d'esame:** (1) dimenticare $\rho$ (o $r^2\sin\varphi$) nel Jacobiano; (2) concludere che un limite esiste guardando solo le rette; (3) confondere "derivate parziali esistenti" con "differenziabile"; (4) Gauss–Green con il bordo in senso orario o su un dominio con una singolarità; (5) dimenticare il fattore $x$ nella risonanza.
