# 🧱 Analisi II – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini (integrazione multipla)

1. [Integrali in una variabile](#_1-richiamo-integrali-in-una-variabile)
2. [Integrali doppi](#_2-integrali-doppi)
3. [Cambio di variabili e Jacobiano](#_3-cambio-di-variabili-e-jacobiano)
4. [Integrali tripli](#_4-integrali-tripli)
5. [Coordinate cilindriche e sferiche](#_5-coordinate-cilindriche-e-sferiche)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

---

## 1. Richiamo: integrali in una variabile

> [!PREREQ]
> Analisi I: primitive, teorema fondamentale del calcolo.

> [!THM]
> **Teorema fondamentale del calcolo integrale.** Se $f$ è continua su $[a,b]$ e $F$ è una sua primitiva ($F' = f$), allora
> $$\int_a^b f(x)\dd x = F(b) - F(a).$$

Tutto il calcolo degli integrali multipli si **riduce** a calcolare più integrali in una variabile, uno dopo l'altro. Per questo il primo mattoncino è sapere integrare bene in una variabile: per sostituzione, per parti, con le funzioni razionali.

---

## 2. Integrali doppi

> [!PREREQ]
> [Integrali in una variabile](#_1-richiamo-integrali-in-una-variabile).

> [!DEF]
> **Dominio normale rispetto all'asse $x$.** È un insieme del tipo
> $$
> D = \left\{(x,y) \in \R^2 : \begin{aligned} & a \le x \le b \\ & \alpha(x) \le y \le \beta(x) \end{aligned} \right\}
> $$
> con $\alpha, \beta : [a,b] \to \R$ continue e $\alpha \le \beta$.

> [!THM]
> **Formula di riduzione (Fubini per domini normali).** Se $f$ è continua su un dominio $D$ normale rispetto a $x$, allora
> $$\iint_D f(x,y)\dd x\dd y = \int_a^b \left( \int_{\alpha(x)}^{\beta(x)} f(x,y)\dd y \right) \dd x.$$

> [!TIP]
> **Intuizione:** fissi $x$ e "sommi" $f$ lungo il segmento verticale da $\alpha(x)$ a $\beta(x)$. Poi sommi tutti questi segmenti al variare di $x$ tra $a$ e $b$.

> [!WARNING]
> **Attenzione:** gli estremi dell'integrale *interno* possono dipendere dalla variabile *esterna*, mai il contrario. Il risultato finale deve essere un **numero**: se ti resta una $y$, hai invertito l'ordine.

---

## 3. Cambio di variabili e Jacobiano

> [!PREREQ]
> [Integrali doppi](#_2-integrali-doppi), determinante di una matrice $2 \times 2$, derivate parziali.

> [!DEF]
> **Matrice Jacobiana.** Data $\Phi(u,v) = \big(x(u,v),\, y(u,v)\big)$, si pone
> $$J_\Phi(u,v) = \begin{pmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[2mm] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{pmatrix}.$$

> [!THM]
> **Teorema del cambio di variabili.** Sia $\Phi : T \to D$ un diffeomorfismo (biiettiva, $C^1$, con inversa $C^1$) a meno di insiemi di misura nulla. Allora
> $$
> \begin{aligned}
> &\iint_D f(x,y)\dd x\dd y \\
> &= \iint_T f\big(\Phi(u,v)\big)\, \big|\det J_\Phi(u,v)\big| \dd u\dd v.
> \end{aligned}
> $$

**Esempio fondamentale: coordinate polari.** $x = \rho\cos\theta$, $y = \rho\sin\theta$, con $\rho \ge 0$ e $\theta \in [0, 2\pi)$.

$$
\begin{aligned}
\det J &= \det\begin{pmatrix} \cos\theta & -\rho\sin\theta \\ \sin\theta & \rho\cos\theta \end{pmatrix} \\
&= \rho\cos^2\theta + \rho\sin^2\theta \\
&= \rho .
\end{aligned}
$$

> [!WARNING]
> **Attenzione:** l'errore più frequente all'esame è **dimenticare il fattore $\rho$**. In polari si scrive sempre $\dd x\dd y = \rho\dd\rho\dd\theta$.

**Esempio.** Calcoliamo $\displaystyle\iint_{x^2+y^2 \le 1} e^{-(x^2+y^2)}\dd x\dd y$.

In polari il disco diventa il rettangolo $T = [0,1] \times [0, 2\pi]$ e $x^2 + y^2 = \rho^2$:

$$
\begin{aligned}
\iint_D e^{-(x^2+y^2)}\dd x\dd y
&= \int_0^{2\pi} \!\! \int_0^1 e^{-\rho^2}\, \rho \dd\rho\dd\theta \\
&= 2\pi \left[ -\tfrac12 e^{-\rho^2} \right]_0^1 \\
&= \pi\left(1 - e^{-1}\right).
\end{aligned}
$$

Il fattore $\rho$ del Jacobiano è proprio ciò che rende la primitiva elementare: senza di esso $e^{-\rho^2}$ non avrebbe primitiva elementare.

---

## 4. Integrali tripli

> [!PREREQ]
> [Integrali doppi](#_2-integrali-doppi).

Ci sono due strategie, e scegliere quella giusta è metà dell'esercizio.

> [!THM]
> **Integrazione per fili.** Se $E = \{(x,y,z) : (x,y) \in D,\ g_1(x,y) \le z \le g_2(x,y)\}$, allora
> $$\iiint_E f \dd x\dd y\dd z = \iint_D \left( \int_{g_1(x,y)}^{g_2(x,y)} f(x,y,z)\dd z \right) \dd x\dd y.$$

> [!THM]
> **Integrazione per strati.** Se $E = \{(x,y,z) : z \in [c,d],\ (x,y) \in E_z\}$, dove $E_z$ è la sezione a quota $z$, allora
> $$\iiint_E f \dd x\dd y\dd z = \int_c^d \left( \iint_{E_z} f(x,y,z)\dd x\dd y \right) \dd z.$$

> [!TIP]
> **Strategia di attacco:** usa gli **strati** quando $f$ dipende solo da $z$ e le sezioni $E_z$ hanno un'area facile da calcolare (dischi, quadrati). Usa i **fili** quando $E$ è compreso tra due grafici $z = g_1$ e $z = g_2$.

---

## 5. Coordinate cilindriche e sferiche

> [!PREREQ]
> [Cambio di variabili](#_3-cambio-di-variabili-e-jacobiano) e [integrali tripli](#_4-integrali-tripli).

| Coordinate | Trasformazione | $\abs{\det J}$ | Quando usarle |
|---|---|---|---|
| Cilindriche | $x=\rho\cos\theta,\ y=\rho\sin\theta,\ z=z$ | $\rho$ | paraboloidi, cilindri, coni con asse $z$ |
| Sferiche | $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$ | $r^2\sin\varphi$ | sfere, coni con vertice nell'origine |

Nelle sferiche $r \ge 0$, $\varphi \in [0,\pi]$ (angolo dall'asse $z$) e $\theta \in [0,2\pi)$.

> [!WARNING]
> **Attenzione:** in sferiche il Jacobiano è $r^2\sin\varphi$, **non** $r^2\sin\theta$. Controlla sempre quale angolo parte dall'asse $z$ nella convenzione del tuo docente.
