# 🧱 Analisi II – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Calcolo differenziale in più variabili**

1. [Topologia di $\R^n$](#_1-topologia-dello-spazio-euclideo)
2. [Limiti e continuità](#_2-limiti-e-continuità)
3. [Derivate parziali, direzionali, differenziabilità](#_3-derivate-parziali-direzionali-differenziabilità)
4. [Differenziale totale e regola della catena](#_4-differenziale-totale-e-regola-della-catena)
5. [Derivate seconde, Schwarz, Taylor](#_5-derivate-seconde-schwarz-taylor)
6. [Massimi e minimi liberi](#_6-massimi-e-minimi-liberi)
7. [Funzione implicita (Dini)](#_7-funzione-implicita-dini)
8. [Massimi e minimi vincolati](#_8-massimi-e-minimi-vincolati)

**Parte II – Successioni e serie di funzioni**

9. [Convergenza puntuale e uniforme](#_9-convergenza-puntuale-e-uniforme)
10. [Serie di funzioni e serie di potenze](#_10-serie-di-funzioni-e-serie-di-potenze)
11. [Serie di Fourier](#_11-serie-di-fourier)

**Parte III – Integrazione multipla**

12. [Integrali in una variabile](#_12-richiamo-integrali-in-una-variabile)
13. [Integrali doppi](#_13-integrali-doppi)
14. [Cambio di variabili e Jacobiano](#_14-cambio-di-variabili-e-jacobiano)
15. [Integrali tripli](#_15-integrali-tripli)
16. [Coordinate cilindriche e sferiche](#_16-coordinate-cilindriche-e-sferiche)
17. [Integrali impropri in più variabili](#_17-integrali-impropri-in-più-variabili)

**Parte IV – Curve, superfici, forme differenziali**

18. [Curve e integrali curvilinei](#_18-curve-e-integrali-curvilinei)
19. [Forme differenziali e campi conservativi](#_19-forme-differenziali-e-campi-conservativi)
20. [Teorema di Gauss–Green](#_20-teorema-di-gaussgreen)
21. [Superfici e integrali di superficie](#_21-superfici-e-integrali-di-superficie)
22. [Teoremi della divergenza e di Stokes](#_22-teoremi-della-divergenza-e-di-stokes)

**Parte V – Equazioni differenziali (cenni)**

23. [Esistenza e unicità](#_23-esistenza-e-unicità)
24. [Lineari del secondo ordine a coefficienti costanti](#_24-lineari-del-secondo-ordine-a-coefficienti-costanti)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi sono in [Esercizi simili](/analisi-2/esami-simili.md).

---

## 1. Topologia dello spazio euclideo

> [!PREREQ]
> Analisi I: valore assoluto, estremo superiore, successioni.

> [!DEF]
> **Norma e palle.** $\norm{\vec x} = \sqrt{x_1^2 + \dots + x_n^2}$. La palla aperta di centro $\vec x_0$ e raggio $r$ è $B_r(\vec x_0) = \{\vec x : \norm{\vec x - \vec x_0} < r\}$.

> [!DEF]
> Sia $E \subseteq \R^n$.
> - $\vec x_0$ è **interno** a $E$ se esiste $r > 0$ con $B_r(\vec x_0) \subseteq E$.
> - $E$ è **aperto** se ogni suo punto è interno.
> - $E$ è **chiuso** se il complementare è aperto; equivalentemente, se contiene i limiti di tutte le sue successioni convergenti.
> - $\vec x_0$ è di **frontiera** se ogni palla centrata in $\vec x_0$ contiene punti di $E$ e del complementare.
> - $E$ è **limitato** se è contenuto in una palla.

> [!THM]
> **Heine–Borel.** $K \subseteq \R^n$ è compatto (ogni successione in $K$ ha una sottosuccessione convergente in $K$) se e solo se è chiuso e limitato.

> [!THM]
> **Weierstrass.** Una funzione continua su un compatto non vuoto ammette massimo e minimo assoluti.

> [!TIP]
> **Strategia di attacco:** insiemi definiti da $g(\vec x) < c$ con $g$ continua sono aperti, da $g(\vec x) \le c$ o $g(\vec x) = c$ sono chiusi. Per esempio $\{x^2 + y^2 \le 1\}$ è chiuso e limitato, dunque compatto: Weierstrass si applica.

---

## 2. Limiti e continuità

> [!PREREQ]
> [Palle e punti di accumulazione](#_1-topologia-dello-spazio-euclideo).

> [!DEF]
> $\displaystyle\lim_{\vec x\to\vec x_0} f(\vec x) = L$ se per ogni $\varepsilon > 0$ esiste $\delta > 0$ tale che $0 < \norm{\vec x - \vec x_0} < \delta$ implica $\abs{f(\vec x) - L} < \varepsilon$. $f$ è **continua** in $\vec x_0$ se il limite esiste e vale $f(\vec x_0)$.

La differenza con una variabile: ci si può avvicinare a $\vec x_0$ lungo **infinite** direzioni e curve.

> [!THM]
> **Restrizioni.** Se il limite esiste e vale $L$, allora vale $L$ lungo ogni curva che arriva in $\vec x_0$. Quindi, se due curve danno limiti diversi, il limite **non esiste**.

> [!THM]
> **Criterio in coordinate polari.** Con $x = x_0 + \rho\cos\theta$, $y = y_0 + \rho\sin\theta$: se esiste $g(\rho) \to 0$ per $\rho\to0^+$ con
> $$\abs{f(x_0 + \rho\cos\theta,\ y_0 + \rho\sin\theta) - L} \le g(\rho)$$
> **per ogni** $\theta$, allora il limite esiste e vale $L$.

**Esempio.** $f(x,y) = \dfrac{x^2y}{x^2 + y^2}$ in $(0,0)$. In polari, $f = \rho\cos^2\theta\sin\theta$, quindi $\abs f \le \rho \to 0$: il limite è $0$.

**Controesempio.** $g(x,y) = \dfrac{xy}{x^2 + y^2}$. Lungo $y = mx$: $g = \dfrac{m}{1+m^2}$, che dipende da $m$. Il limite non esiste.

> [!WARNING]
> **Attenzione:** verificare che il limite sia lo stesso lungo **tutte le rette** non basta. Per $h(x,y) = \dfrac{x^2y}{x^4 + y^2}$, lungo ogni retta per l'origine il limite è $0$, ma lungo la parabola $y = x^2$ vale $\tfrac12$. In polari la maggiorazione deve essere **uniforme in $\theta$**.

---

## 3. Derivate parziali, direzionali, differenziabilità

> [!PREREQ]
> [Limiti in più variabili](#_2-limiti-e-continuità), Analisi I: derivata.

> [!DEF]
> **Derivata direzionale** lungo il versore $\vec v$ e **derivate parziali**:
> $$D_{\vec v}f(\vec x_0) = \lim_{t\to0}\frac{f(\vec x_0 + t\vec v) - f(\vec x_0)}{t}, \qquad \frac{\partial f}{\partial x_i} = D_{\vec e_i}f.$$
> Il **gradiente** è $\nabla f = \big(\partial_{x_1}f, \dots, \partial_{x_n}f\big)$.

> [!DEF]
> **Differenziabilità.** $f$ è differenziabile in $\vec x_0$ se esiste un'applicazione lineare $L$ (il differenziale $\dd f(\vec x_0)$) tale che
> $$\lim_{\vec h\to\vec 0}\frac{f(\vec x_0 + \vec h) - f(\vec x_0) - L(\vec h)}{\norm{\vec h}} = 0.$$

> [!THM]
> Se $f$ è differenziabile in $\vec x_0$, allora:
> 1. $f$ è continua in $\vec x_0$;
> 2. $L(\vec h) = \nabla f(\vec x_0)\cdot\vec h$;
> 3. **formula del gradiente:** $D_{\vec v}f(\vec x_0) = \nabla f(\vec x_0)\cdot\vec v$ per ogni versore $\vec v$.

**Dimostrazione di 3.** Ponendo $\vec h = t\vec v$ nella definizione, $\dfrac{f(\vec x_0 + t\vec v) - f(\vec x_0)}{t} - L(\vec v) \to 0$, cioè $D_{\vec v}f = L(\vec v)$. Prendendo $\vec v = \vec e_i$ si ha $L(\vec e_i) = \partial_i f$, e per linearità $L(\vec v) = \sum_i v_i\,\partial_i f = \nabla f\cdot\vec v$. $\square$

> [!TIP]
> **Strategia di attacco (differenziabilità in un punto sospetto):**
> 1. Verifica la continuità: se manca, non è differenziabile.
> 2. Calcola le derivate parziali **con la definizione** (rapporto incrementale).
> 3. Verifica che $\dfrac{f(\vec x_0 + \vec h) - f(\vec x_0) - \nabla f(\vec x_0)\cdot\vec h}{\norm{\vec h}} \to 0$, di solito in polari.

> [!WARNING]
> **Attenzione:** l'esistenza di tutte le derivate parziali (e anche di tutte le direzionali) **non** implica la differenziabilità, e nemmeno la continuità. $\dfrac{xy}{x^2+y^2}$ esteso con $0$ in origine ha $\partial_x f(0,0) = \partial_y f(0,0) = 0$ ma non è continua.

> [!NOTE]
> **Intuizione geometrica.** Il gradiente indica la direzione di **massima crescita**: per Cauchy–Schwarz $D_{\vec v}f = \nabla f\cdot\vec v \le \norm{\nabla f}$, con l'uguaglianza per $\vec v = \nabla f/\norm{\nabla f}$. Ed è **perpendicolare** agli insiemi di livello.

---

## 4. Differenziale totale e regola della catena

> [!PREREQ]
> [Differenziabilità](#_3-derivate-parziali-direzionali-differenziabilità), Analisi I: teorema di Lagrange.

> [!THM]
> **Teorema del differenziale totale.** Se le derivate parziali di $f$ esistono in un intorno di $\vec x_0$ e sono continue in $\vec x_0$, allora $f$ è differenziabile in $\vec x_0$. In particolare ogni $f \in C^1(A)$, con $A$ aperto, è differenziabile in $A$.

**Dimostrazione ($n = 2$).** Scriviamo l'incremento passando per il punto $(x_0 + h, y_0)$:
$$
\begin{aligned}
&f(x_0 + h, y_0 + k) - f(x_0, y_0) \\
&= \big[f(x_0 + h, y_0 + k) - f(x_0 + h, y_0)\big] + \big[f(x_0 + h, y_0) - f(x_0, y_0)\big] \\
&= \partial_y f(x_0 + h, y_0 + \eta)\,k + \partial_x f(x_0 + \xi, y_0)\,h,
\end{aligned}
$$
con $\abs\xi \le \abs h$ e $\abs\eta \le \abs k$, per il teorema di Lagrange in una variabile applicato a ciascuna parentesi. Sottraendo $\nabla f(x_0,y_0)\cdot(h,k)$ e dividendo per $\norm{(h,k)}$, il resto è maggiorato da
$$\abs{\partial_x f(x_0+\xi, y_0) - \partial_x f(x_0,y_0)} + \abs{\partial_y f(x_0+h, y_0+\eta) - \partial_y f(x_0,y_0)},$$
perché $\abs h, \abs k \le \norm{(h,k)}$. Questo tende a $0$ per la continuità delle derivate parziali. $\square$

> [!THM]
> **Regola della catena.** Se $\vec g : \R^m \to \R^n$ è differenziabile in $\vec t_0$ e $f : \R^n \to \R$ è differenziabile in $\vec g(\vec t_0)$, allora $f\circ\vec g$ è differenziabile e
> $$\frac{\partial(f\circ\vec g)}{\partial t_j} = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\big(\vec g(\vec t_0)\big)\,\frac{\partial g_i}{\partial t_j}(\vec t_0).$$
> In forma matriciale: $J_{f\circ\vec g} = J_f\cdot J_{\vec g}$.

**Caso di una curva.** Se $\vec\gamma(t)$ è una curva, $\dfrac{\dd}{\dd t}f(\vec\gamma(t)) = \nabla f(\vec\gamma(t))\cdot\vec\gamma\,'(t)$.

---

## 5. Derivate seconde, Schwarz, Taylor

> [!PREREQ]
> [Differenziale e regola della catena](#_4-differenziale-totale-e-regola-della-catena).

> [!DEF]
> **Matrice Hessiana.** Per $f \in C^2$: $H_f(\vec x) = \Big(\dfrac{\partial^2 f}{\partial x_i\partial x_j}(\vec x)\Big)_{i,j}$.

> [!THM]
> **Teorema di Schwarz.** Se $\partial_{xy}f$ e $\partial_{yx}f$ esistono in un intorno di $\vec x_0$ e sono continue in $\vec x_0$, allora coincidono in $\vec x_0$. In particolare per $f \in C^2$ la Hessiana è **simmetrica**.

> [!THM]
> **Formula di Taylor al secondo ordine (resto di Peano).** Se $f \in C^2$ in un intorno di $\vec x_0$:
> $$f(\vec x_0 + \vec h) = f(\vec x_0) + \nabla f(\vec x_0)\cdot\vec h + \tfrac12\,\vec h^{\mathsf T}H_f(\vec x_0)\,\vec h + o(\norm{\vec h}^2).$$

**Dimostrazione (idea).** Si applica Taylor in una variabile a $\varphi(t) = f(\vec x_0 + t\vec h)$: per la regola della catena $\varphi'(0) = \nabla f\cdot\vec h$ e $\varphi''(0) = \vec h^{\mathsf T}H_f\,\vec h$. $\square$

---

## 6. Massimi e minimi liberi

> [!PREREQ]
> [Taylor al secondo ordine](#_5-derivate-seconde-schwarz-taylor), Geometria: [forme quadratiche e segnatura](/geometria-1/basi-teoria.md#_6-teorema-di-sylvester-e-segnatura).

> [!THM]
> **Fermat.** Se $\vec x_0$ è un punto di estremo locale **interno** e $f$ è differenziabile in $\vec x_0$, allora $\nabla f(\vec x_0) = \vec 0$ (punto **critico** o stazionario).

**Dimostrazione.** Per ogni $i$, la funzione di una variabile $t \mapsto f(\vec x_0 + t\vec e_i)$ ha un estremo locale in $t = 0$, quindi la sua derivata, $\partial_i f(\vec x_0)$, è nulla. $\square$

> [!THM]
> **Test della Hessiana.** Sia $\vec x_0$ critico e $f \in C^2$.
> - $H_f(\vec x_0)$ definita positiva $\Rightarrow$ minimo locale stretto.
> - $H_f(\vec x_0)$ definita negativa $\Rightarrow$ massimo locale stretto.
> - $H_f(\vec x_0)$ indefinita $\Rightarrow$ punto di **sella**.
> - $H_f(\vec x_0)$ semidefinita (con $\det = 0$) $\Rightarrow$ il test non decide.

**Dimostrazione (minimo).** Per [Taylor](#_5-derivate-seconde-schwarz-taylor) con $\nabla f = \vec 0$: $f(\vec x_0 + \vec h) - f(\vec x_0) = \tfrac12\vec h^{\mathsf T}H\vec h + o(\norm{\vec h}^2)$. Se $H$ è definita positiva, detto $\lambda_{\min} > 0$ il suo minimo autovalore, $\vec h^{\mathsf T}H\vec h \ge \lambda_{\min}\norm{\vec h}^2$ (teorema spettrale), quindi la differenza è $\ge \big(\tfrac{\lambda_{\min}}{2} + o(1)\big)\norm{\vec h}^2 > 0$ per $\vec h$ piccolo e non nullo. $\square$

> [!TIP]
> **In due variabili**, con $H = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{pmatrix}$:
> - $\det H > 0$ e $f_{xx} > 0$: minimo; $\ \det H > 0$ e $f_{xx} < 0$: massimo;
> - $\det H < 0$: sella;
> - $\det H = 0$: studia il segno di $f(\vec x) - f(\vec x_0)$ vicino al punto (restrizioni a rette o curve).

> [!WARNING]
> **Attenzione:** per gli estremi **assoluti** su un insieme chiuso non basta cercare i punti critici interni: va studiata anche la **frontiera** (con Lagrange o parametrizzandola), e poi si confrontano i valori.

---

## 7. Funzione implicita (Dini)

> [!PREREQ]
> [Differenziabilità e regola della catena](#_4-differenziale-totale-e-regola-della-catena).

> [!THM]
> **Teorema di Dini.** Sia $F \in C^1$ in un intorno di $(x_0, y_0)$, con $F(x_0, y_0) = 0$ e $\partial_y F(x_0, y_0) \ne 0$. Allora esistono intorni $I$ di $x_0$ e $J$ di $y_0$ e un'unica funzione $g : I \to J$ di classe $C^1$ tale che
> $$\{(x,y) \in I\times J : F(x,y) = 0\} = \{(x, g(x)) : x \in I\},$$
> e
> $$g'(x) = -\frac{\partial_x F(x, g(x))}{\partial_y F(x, g(x))}.$$

**Da dove viene la formula.** Derivando l'identità $F(x, g(x)) = 0$ con la [regola della catena](#_4-differenziale-totale-e-regola-della-catena): $\partial_x F + \partial_y F\cdot g'(x) = 0$. Si divide per $\partial_y F \ne 0$. $\square$

> [!TIP]
> **Intuizione:** la curva di livello $F = 0$ è localmente un grafico $y = g(x)$ dove la tangente non è verticale, cioè dove $\nabla F$ non è orizzontale. La retta tangente in $(x_0, y_0)$ è $\nabla F(x_0, y_0)\cdot(x - x_0,\ y - y_0) = 0$.

> [!NOTE]
> **Versione generale.** Per $F : \R^{n+m} \to \R^m$ di classe $C^1$, si può ricavare $\vec y = \vec g(\vec x)$ vicino a un punto dove la matrice $\partial_{\vec y}F$ ($m\times m$) è invertibile.

---

## 8. Massimi e minimi vincolati

> [!PREREQ]
> [Dini](#_7-funzione-implicita-dini), [Weierstrass](#_1-topologia-dello-spazio-euclideo).

> [!THM]
> **Moltiplicatori di Lagrange.** Siano $f, g \in C^1$ e $\vec x_0$ un estremo locale di $f$ sul vincolo $\{g = 0\}$, con $\nabla g(\vec x_0) \ne \vec 0$. Allora esiste $\lambda \in \R$ tale che
> $$\nabla f(\vec x_0) = \lambda\,\nabla g(\vec x_0).$$

**Dimostrazione ($n = 2$).** Per [Dini](#_7-funzione-implicita-dini), vicino a $\vec x_0$ il vincolo è una curva regolare $\vec\gamma(t)$ con $\vec\gamma(0) = \vec x_0$. La funzione $t \mapsto f(\vec\gamma(t))$ ha un estremo in $t = 0$, quindi $\nabla f(\vec x_0)\cdot\vec\gamma\,'(0) = 0$. Anche $g(\vec\gamma(t)) \equiv 0$, quindi $\nabla g(\vec x_0)\cdot\vec\gamma\,'(0) = 0$. In $\R^2$ i due gradienti sono entrambi perpendicolari al vettore non nullo $\vec\gamma\,'(0)$, quindi paralleli. $\square$

> [!TIP]
> **Strategia di attacco (estremi assoluti su un compatto):**
> 1. Il vincolo è compatto? Allora per Weierstrass max e min esistono.
> 2. Risolvi il sistema $\nabla f = \lambda\nabla g$, $g = 0$.
> 3. Aggiungi i punti del vincolo dove $\nabla g = \vec 0$ (il teorema non li copre).
> 4. Valuta $f$ in tutti i candidati: il più grande è il massimo, il più piccolo il minimo.

> [!WARNING]
> **Attenzione:** Lagrange dà condizioni **necessarie**. Un punto che soddisfa il sistema può non essere un estremo: senza compattezza (o un altro argomento) non si conclude.

---

## 9. Convergenza puntuale e uniforme

> [!PREREQ]
> Analisi I: successioni numeriche, estremo superiore, continuità.

> [!DEF]
> Sia $f_n : E \to \R$.
> - $f_n \to f$ **puntualmente** se $f_n(x) \to f(x)$ per ogni $x \in E$.
> - $f_n \to f$ **uniformemente** se
> $$\norm{f_n - f}_\infty = \sup_{x\in E}\abs{f_n(x) - f(x)} \xrightarrow[n\to\infty]{} 0.$$

L'uniforme implica la puntuale; il viceversa è falso.

**Esempio classico.** $f_n(x) = x^n$ su $[0,1]$ converge puntualmente a $f = 0$ su $[0,1)$ e $f(1) = 1$. Non uniformemente: $\sup_{[0,1)} x^n = 1$ per ogni $n$. Su $[0, a]$ con $a < 1$ invece $\sup = a^n \to 0$: uniforme.

> [!THM]
> **Continuità del limite uniforme.** Se le $f_n$ sono continue e $f_n \to f$ uniformemente, allora $f$ è continua.

**Dimostrazione ($\varepsilon/3$).** Fissati $x_0$ ed $\varepsilon$, scegli $n$ con $\norm{f_n - f}_\infty < \varepsilon/3$, poi $\delta$ con $\abs{f_n(x) - f_n(x_0)} < \varepsilon/3$ per $\abs{x - x_0} < \delta$. Allora
$$\abs{f(x) - f(x_0)} \le \abs{f(x) - f_n(x)} + \abs{f_n(x) - f_n(x_0)} + \abs{f_n(x_0) - f(x_0)} < \varepsilon. \quad\square$$

> [!THM]
> **Passaggio al limite sotto il segno di integrale.** Se $f_n \to f$ uniformemente su $[a,b]$ e le $f_n$ sono integrabili, allora $\displaystyle\int_a^b f_n \to \int_a^b f$.

Infatti $\abs{\int f_n - \int f} \le (b - a)\norm{f_n - f}_\infty \to 0$.

> [!THM]
> **Derivazione.** Se $f_n \in C^1([a,b])$, $f_n(x_0)$ converge per un $x_0$ e $f_n'$ converge **uniformemente**, allora $f_n$ converge uniformemente a una $f \in C^1$ e $f' = \lim f_n'$.

> [!TIP]
> **Strategia di attacco:** (1) trova il limite puntuale $f$; (2) calcola $\sup_E\abs{f_n - f}$, spesso studiando la derivata di $f_n - f$; (3) guarda se tende a $0$. Se $f$ non è continua e le $f_n$ sì, la convergenza **non** è uniforme, senza conti.

---

## 10. Serie di funzioni e serie di potenze

> [!PREREQ]
> [Convergenza uniforme](#_9-convergenza-puntuale-e-uniforme), Analisi I: serie numeriche e criteri di convergenza.

> [!DEF]
> La serie $\sum f_n$ converge **totalmente** su $E$ se $\sum_n \norm{f_n}_\infty < \infty$.

> [!THM]
> **Criterio di Weierstrass (M-test).** Se $\abs{f_n(x)} \le M_n$ per ogni $x \in E$ e $\sum M_n < \infty$, allora $\sum f_n$ converge uniformemente (e assolutamente) su $E$.

> [!DEF]
> **Serie di potenze** $\sum_{n\ge0} a_n(x - x_0)^n$. Il **raggio di convergenza** è
> $$R = \frac{1}{\limsup_n\sqrt[n]{\abs{a_n}}} \quad\text{(Cauchy–Hadamard)},$$
> oppure $R = \lim_n\abs{a_n/a_{n+1}}$ quando questo limite esiste.

> [!THM]
> **Proprietà delle serie di potenze.**
> 1. Convergono assolutamente per $\abs{x - x_0} < R$ e non convergono per $\abs{x - x_0} > R$.
> 2. Convergono **uniformemente** su ogni $[x_0 - r, x_0 + r]$ con $r < R$.
> 3. Si possono **derivare e integrare termine a termine** dentro $(x_0 - R, x_0 + R)$, con lo stesso raggio.
> 4. Negli estremi $x_0 \pm R$ può succedere di tutto: vanno studiati a parte.

**Dimostrazione di 1 (con il criterio della radice).** $\sqrt[n]{\abs{a_n(x - x_0)^n}} = \sqrt[n]{\abs{a_n}}\,\abs{x - x_0}$, il cui limsup vale $\abs{x - x_0}/R$: minore di $1$ dentro, maggiore di $1$ fuori. $\square$

**Serie da sapere** (per $\abs x < 1$ dove non indicato):
$$
\begin{aligned}
\frac{1}{1-x} &= \sum_{n\ge0}x^n, \\
-\ln(1 - x) &= \sum_{n\ge1}\frac{x^n}{n}, \\
\arctan x &= \sum_{n\ge0}\frac{(-1)^n x^{2n+1}}{2n+1}, \\
e^x &= \sum_{n\ge0}\frac{x^n}{n!} \quad (R = \infty).
\end{aligned}
$$
La seconda si ottiene integrando termine a termine la prima; la terza integrando $\frac{1}{1+t^2} = \sum(-t^2)^n$.

---

## 11. Serie di Fourier

> [!PREREQ]
> [Serie di funzioni](#_10-serie-di-funzioni-e-serie-di-potenze), Analisi I: integrali di funzioni trigonometriche.

> [!DEF]
> **Coefficienti di Fourier** di $f$ $2\pi$-periodica e integrabile:
> $$
> \begin{aligned}
> a_n &= \frac1\pi\int_{-\pi}^{\pi}f(x)\cos(nx)\dd x, \\
> b_n &= \frac1\pi\int_{-\pi}^{\pi}f(x)\sin(nx)\dd x,
> \end{aligned}
> $$
> e la serie è $\dfrac{a_0}{2} + \sum_{n\ge1}\big(a_n\cos nx + b_n\sin nx\big)$.

I coefficienti vengono dall'**ortogonalità**: $\int_{-\pi}^{\pi}\cos(nx)\cos(mx)\dd x = \pi\,\delta_{nm}$ (per $n, m \ge 1$), analogamente per i seni, e seni e coseni sono sempre ortogonali tra loro.

> [!TIP]
> **Simmetrie:** se $f$ è **pari** tutti i $b_n = 0$; se è **dispari** tutti gli $a_n = 0$. Controllalo prima di integrare: dimezza i conti.

> [!THM]
> **Convergenza puntuale (Dirichlet).** Se $f$ è $C^1$ a tratti, la serie di Fourier converge in ogni punto a
> $$\frac{f(x^+) + f(x^-)}{2},$$
> cioè a $f(x)$ dove $f$ è continua e alla media dei limiti laterali nei salti.

> [!THM]
> **Identità di Parseval.** Per $f$ a quadrato integrabile su $(-\pi,\pi)$:
> $$\frac1\pi\int_{-\pi}^{\pi}f^2\dd x = \frac{a_0^2}{2} + \sum_{n\ge1}\big(a_n^2 + b_n^2\big).$$

> [!WARNING]
> **Attenzione:** vicino a un salto le somme parziali "sforano" di circa il $9\%$ dell'ampiezza del salto, qualunque sia il numero di termini (fenomeno di Gibbs): la convergenza **non** è uniforme se $f$ ha salti.

---
## 12. Richiamo: integrali in una variabile

> [!PREREQ]
> Analisi I: primitive, teorema fondamentale del calcolo.

> [!THM]
> **Teorema fondamentale del calcolo integrale.** Se $f$ è continua su $[a,b]$ e $F$ è una sua primitiva ($F' = f$), allora
> $$\int_a^b f(x)\dd x = F(b) - F(a).$$

Tutto il calcolo degli integrali multipli si **riduce** a calcolare più integrali in una variabile, uno dopo l'altro. Per questo il primo mattoncino è sapere integrare bene in una variabile: per sostituzione, per parti, con le funzioni razionali.

---

## 13. Integrali doppi

> [!PREREQ]
> [Integrali in una variabile](#_12-richiamo-integrali-in-una-variabile).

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

## 14. Cambio di variabili e Jacobiano

> [!PREREQ]
> [Integrali doppi](#_13-integrali-doppi), determinante di una matrice $2 \times 2$, [derivate parziali](#_3-derivate-parziali-direzionali-differenziabilità).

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

## 15. Integrali tripli

> [!PREREQ]
> [Integrali doppi](#_13-integrali-doppi).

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

## 16. Coordinate cilindriche e sferiche

> [!PREREQ]
> [Cambio di variabili](#_14-cambio-di-variabili-e-jacobiano) e [integrali tripli](#_15-integrali-tripli).

| Coordinate | Trasformazione | $\abs{\det J}$ | Quando usarle |
|---|---|---|---|
| Cilindriche | $x=\rho\cos\theta,\ y=\rho\sin\theta,\ z=z$ | $\rho$ | paraboloidi, cilindri, coni con asse $z$ |
| Sferiche | $x=r\sin\varphi\cos\theta,\ y=r\sin\varphi\sin\theta,\ z=r\cos\varphi$ | $r^2\sin\varphi$ | sfere, coni con vertice nell'origine |

Nelle sferiche $r \ge 0$, $\varphi \in [0,\pi]$ (angolo dall'asse $z$) e $\theta \in [0,2\pi)$.

> [!WARNING]
> **Attenzione:** in sferiche il Jacobiano è $r^2\sin\varphi$, **non** $r^2\sin\theta$. Controlla sempre quale angolo parte dall'asse $z$ nella convenzione del tuo docente.

---

## 17. Integrali impropri in più variabili

> [!PREREQ]
> [Cambio di variabili](#_14-cambio-di-variabili-e-jacobiano), Analisi I: integrali impropri.

> [!DEF]
> Sia $f \ge 0$ su un insieme $E$ non limitato (o $f$ non limitata). Se $E_k$ è una successione crescente di insiemi limitati su cui $f$ è integrabile, con $\bigcup_k E_k = E$, si pone
> $$\iint_E f = \lim_{k\to\infty}\iint_{E_k}f,$$
> che per $f \ge 0$ **non dipende** dalla successione scelta. Per $f$ di segno qualsiasi si chiede la convergenza di $\iint_E\abs f$.

> [!THM]
> **Integrale di Gauss.** $\displaystyle\int_{-\infty}^{+\infty}e^{-x^2}\dd x = \sqrt\pi$.

**Dimostrazione.** Sia $I = \int_\R e^{-x^2}\dd x$. Per Fubini (lecito perché l'integranda è positiva):
$$
\begin{aligned}
I^2 &= \iint_{\R^2}e^{-(x^2+y^2)}\dd x\dd y \\
&= \lim_{R\to\infty}\int_0^{2\pi}\!\!\int_0^R e^{-\rho^2}\rho\dd\rho\dd\theta \\
&= \lim_{R\to\infty}\pi\big(1 - e^{-R^2}\big) = \pi,
\end{aligned}
$$
usando come successione esaustiva i dischi di raggio $R$ e le [coordinate polari](#_14-cambio-di-variabili-e-jacobiano). Poiché $I > 0$, $I = \sqrt\pi$. $\square$

> [!TIP]
> **Criterio di confronto con le potenze.** In $\R^n$, $\displaystyle\int_{\norm{\vec x}\ge1}\frac{1}{\norm{\vec x}^\alpha}$ converge se e solo se $\alpha > n$, e $\displaystyle\int_{\norm{\vec x}\le1}\frac{1}{\norm{\vec x}^\alpha}$ converge se e solo se $\alpha < n$. In polari ($n = 2$) si riduce a $\int\rho^{1-\alpha}\dd\rho$.

---

## 18. Curve e integrali curvilinei

> [!PREREQ]
> [Derivate](#_3-derivate-parziali-direzionali-differenziabilità), Analisi I: integrali.

> [!DEF]
> **Curva regolare:** $\vec\gamma : [a,b] \to \R^n$ di classe $C^1$ con $\vec\gamma\,'(t) \ne \vec 0$ per ogni $t$. Il vettore $\vec\gamma\,'(t)$ è tangente. La **lunghezza** è
> $$L(\gamma) = \int_a^b\norm{\vec\gamma\,'(t)}\dd t.$$

> [!DEF]
> **Integrale curvilineo di prima specie** (di una funzione scalare):
> $$\int_\gamma f\dd s = \int_a^b f\big(\vec\gamma(t)\big)\,\norm{\vec\gamma\,'(t)}\dd t.$$
> Non dipende dalla parametrizzazione né dal verso di percorrenza.

**Esempio.** Lunghezza di un giro d'elica $\vec\gamma(t) = (\cos t, \sin t, t)$, $t\in[0,2\pi]$: $\norm{\vec\gamma\,'} = \sqrt{\sin^2t + \cos^2t + 1} = \sqrt2$, quindi $L = 2\sqrt2\,\pi$.

> [!NOTE]
> Massa, baricentro e momenti d'inerzia di un filo di densità lineare $\lambda$ sono integrali di prima specie: $m = \int_\gamma\lambda\dd s$.

---

## 19. Forme differenziali e campi conservativi

> [!PREREQ]
> [Integrali curvilinei](#_18-curve-e-integrali-curvilinei), [Schwarz](#_5-derivate-seconde-schwarz-taylor).

> [!DEF]
> **Forma differenziale** in $\R^2$: $\omega = P\dd x + Q\dd y$, ovvero campo vettoriale $\vec F = (P, Q)$. L'**integrale di seconda specie** (lavoro) lungo $\gamma$ è
> $$\int_\gamma\omega = \int_a^b\vec F\big(\vec\gamma(t)\big)\cdot\vec\gamma\,'(t)\dd t.$$
> Cambia segno se si inverte il verso.

> [!DEF]
> $\omega$ è **esatta** se esiste $U$ (potenziale, o primitiva) con $\nabla U = \vec F$, cioè $U_x = P$, $U_y = Q$. È **chiusa** se $P_y = Q_x$.

> [!THM]
> Se $\omega$ è esatta con potenziale $U$, allora $\displaystyle\int_\gamma\omega = U(\vec\gamma(b)) - U(\vec\gamma(a))$: il lavoro dipende solo dagli estremi, ed è nullo su ogni curva chiusa.

**Dimostrazione.** Per la [regola della catena](#_4-differenziale-totale-e-regola-della-catena), $\nabla U(\vec\gamma(t))\cdot\vec\gamma\,'(t) = \frac{\dd}{\dd t}U(\vec\gamma(t))$; si integra con il teorema fondamentale del calcolo. $\square$

> [!THM]
> **Esatta $\Rightarrow$ chiusa** (se $\vec F \in C^1$), per [Schwarz](#_5-derivate-seconde-schwarz-taylor): $P_y = U_{xy} = U_{yx} = Q_x$.
>
> **Chiusa $\Rightarrow$ esatta** se il dominio è **semplicemente connesso** (per esempio convesso, o stellato).

> [!WARNING]
> **Attenzione – la forma dell'angolo.** $\omega = \dfrac{-y\dd x + x\dd y}{x^2 + y^2}$ su $\R^2\setminus\{\vec 0\}$ è chiusa (verificalo), ma sulla circonferenza unitaria $\vec\gamma(t) = (\cos t, \sin t)$:
> $$\oint_\gamma\omega = \int_0^{2\pi}\big(\sin^2t + \cos^2t\big)\dd t = 2\pi \ne 0.$$
> Non è esatta: il dominio ha un "buco". Localmente il potenziale è l'angolo polare $\theta$, che non si può definire con continuità su tutto il piano bucato.

> [!TIP]
> **Strategia di attacco per trovare il potenziale:**
> 1. Verifica $P_y = Q_x$ e che il dominio sia semplicemente connesso.
> 2. Integra $P$ in $x$: $U = \int P\dd x + c(y)$.
> 3. Deriva in $y$ e imponi $U_y = Q$ per trovare $c'(y)$.
> 4. **Verifica** derivando $U$.

---

## 20. Teorema di Gauss–Green

> [!PREREQ]
> [Integrali doppi su domini normali](#_13-integrali-doppi), [forme differenziali](#_19-forme-differenziali-e-campi-conservativi).

> [!THM]
> **Formula di Gauss–Green.** Sia $D \subset \R^2$ un dominio regolare (unione finita di domini normali) con bordo $\partial D$ orientato **positivamente** (il dominio resta a sinistra). Per $P, Q \in C^1$:
> $$\oint_{\partial D}P\dd x + Q\dd y = \iint_D\big(Q_x - P_y\big)\dd x\dd y.$$

**Dimostrazione (termine con $P$, $D$ normale rispetto a $x$).** Sia $D = \{a \le x \le b,\ \alpha(x) \le y \le \beta(x)\}$. Per la [formula di riduzione](#_13-integrali-doppi) e il teorema fondamentale del calcolo:
$$\iint_D P_y\dd x\dd y = \int_a^b\big[P(x, \beta(x)) - P(x, \alpha(x))\big]\dd x.$$
Sul bordo, il lato inferiore $y = \alpha(x)$ è percorso da sinistra a destra e dà $\int_a^b P(x,\alpha(x))\dd x$; quello superiore da destra a sinistra e dà $-\int_a^b P(x,\beta(x))\dd x$; i lati verticali danno $0$ perché lì $\dd x = 0$. Quindi $\oint_{\partial D}P\dd x = -\iint_D P_y$. Il termine con $Q$ si tratta allo stesso modo con $D$ normale rispetto a $y$. $\square$

> [!THM]
> **Area con un integrale di bordo.**
> $$\operatorname{Area}(D) = \oint_{\partial D}x\dd y = -\oint_{\partial D}y\dd x = \frac12\oint_{\partial D}(x\dd y - y\dd x).$$

Basta scegliere $P, Q$ con $Q_x - P_y = 1$.

> [!WARNING]
> **Attenzione:** se $D$ ha un buco, il bordo interno va percorso in senso **orario**. E le funzioni devono essere $C^1$ su **tutto** $D$: per la forma dell'angolo su un disco che contiene l'origine la formula non si applica.

---

## 21. Superfici e integrali di superficie

> [!PREREQ]
> Prodotto vettoriale in $\R^3$, [integrali doppi](#_13-integrali-doppi).

> [!DEF]
> **Superficie regolare parametrizzata:** $\vec r : T \subset \R^2 \to \R^3$, $\vec r(u,v)$ di classe $C^1$ con $\vec r_u\times\vec r_v \ne \vec 0$. Il vettore $\vec N = \vec r_u\times\vec r_v$ è **normale**. L'elemento d'area è $\dd\sigma = \norm{\vec r_u\times\vec r_v}\dd u\dd v$.

> [!DEF]
> **Integrale di superficie** di una funzione e **flusso** di un campo:
> $$
> \begin{aligned}
> \iint_S f\dd\sigma &= \iint_T f(\vec r(u,v))\,\norm{\vec r_u\times\vec r_v}\dd u\dd v, \\
> \iint_S\vec F\cdot\vec n\dd\sigma &= \iint_T\vec F(\vec r(u,v))\cdot(\vec r_u\times\vec r_v)\dd u\dd v.
> \end{aligned}
> $$

**Casi da sapere.**

| Superficie | $\dd\sigma$ |
|---|---|
| Grafico $z = g(x,y)$ | $\sqrt{1 + g_x^2 + g_y^2}\dd x\dd y$ |
| Sfera di raggio $R$ (angoli $\varphi, \theta$) | $R^2\sin\varphi\dd\varphi\dd\theta$ |
| Cilindro di raggio $R$ (angolo $\theta$, quota $z$) | $R\dd\theta\dd z$ |

**Esempio.** Area della sfera: $\int_0^{2\pi}\!\int_0^\pi R^2\sin\varphi\dd\varphi\dd\theta = 4\pi R^2$.

> [!WARNING]
> **Attenzione:** nel flusso conta il **verso** della normale. Controlla che $\vec r_u\times\vec r_v$ punti nel verso richiesto (di solito uscente); altrimenti cambia segno al risultato.

---

## 22. Teoremi della divergenza e di Stokes

> [!PREREQ]
> [Integrali di superficie e flusso](#_21-superfici-e-integrali-di-superficie), [Gauss–Green](#_20-teorema-di-gaussgreen), [integrali tripli](#_15-integrali-tripli).

> [!DEF]
> Per $\vec F = (F_1, F_2, F_3)$:
> $$\operatorname{div}\vec F = \partial_xF_1 + \partial_yF_2 + \partial_zF_3, \qquad \operatorname{rot}\vec F = \nabla\times\vec F = \det\begin{pmatrix} \hat x & \hat y & \hat z \\ \partial_x & \partial_y & \partial_z \\ F_1 & F_2 & F_3 \end{pmatrix}.$$

> [!THM]
> **Teorema della divergenza (Gauss).** Sia $\Omega \subset \R^3$ un dominio regolare con bordo $\partial\Omega$ e normale **uscente** $\vec n$. Per $\vec F \in C^1(\bar\Omega)$:
> $$\iint_{\partial\Omega}\vec F\cdot\vec n\dd\sigma = \iiint_\Omega\operatorname{div}\vec F\dd x\dd y\dd z.$$

> [!THM]
> **Teorema di Stokes.** Sia $S$ una superficie regolare orientata con bordo $\partial S$, percorso in modo che la superficie resti a sinistra rispetto alla normale (regola della mano destra). Per $\vec F \in C^1$:
> $$\oint_{\partial S}\vec F\cdot\dd\vec r = \iint_S\operatorname{rot}\vec F\cdot\vec n\dd\sigma.$$

> [!TIP]
> **Intuizione:** sono tutti la stessa idea del teorema fondamentale del calcolo, $\int_a^b f' = f(b) - f(a)$: l'integrale di una "derivata" su un dominio è uguale all'integrale della funzione sul bordo. Gauss–Green è Stokes per una superficie piana.

> [!TIP]
> **Strategia di attacco:** un flusso su una superficie **chiusa** difficile da parametrizzare si calcola quasi sempre con la divergenza. Se la superficie è aperta, si può **chiuderla** con un "tappo" semplice (un disco), applicare la divergenza e sottrarre il flusso del tappo.

---

## 23. Esistenza e unicità

> [!PREREQ]
> [Convergenza uniforme](#_9-convergenza-puntuale-e-uniforme), Analisi I: integrali.

Problema di Cauchy: $y' = f(t, y)$, $y(t_0) = y_0$, con $f$ definita in un intorno di $(t_0, y_0)$.

> [!THM]
> **Teorema di esistenza e unicità locale (Cauchy–Lipschitz).** Se $f$ è continua e **localmente lipschitziana in $y$** uniformemente in $t$ (vale per esempio se $\partial_y f$ è continua), allora esiste $\delta > 0$ e un'unica soluzione $y \in C^1([t_0 - \delta, t_0 + \delta])$.

**Idea della dimostrazione.** Il problema equivale all'equazione integrale $y(t) = y_0 + \int_{t_0}^t f(s, y(s))\dd s$. Le **iterate di Picard** $y_{k+1}(t) = y_0 + \int_{t_0}^t f(s, y_k(s))\dd s$ convergono uniformemente su un intervallo piccolo, perché la condizione di Lipschitz rende la mappa una contrazione nella norma del sup. Il limite uniforme è la soluzione. $\square$

> [!WARNING]
> **Attenzione:** senza Lipschitz l'unicità può cadere. Per $y' = 2\sqrt{\abs y}$, $y(0) = 0$ sono soluzioni sia $y \equiv 0$ sia $y = t^2$ per $t \ge 0$: $\sqrt{\abs y}$ non è lipschitziana vicino a $0$.

---

## 24. Lineari del secondo ordine a coefficienti costanti

> [!PREREQ]
> [Esistenza e unicità](#_23-esistenza-e-unicità), numeri complessi, formula di Eulero $e^{i\beta x} = \cos\beta x + i\sin\beta x$.

Equazione: $y'' + a\,y' + b\,y = g(x)$. Le soluzioni sono $y = y_{\text{om}} + y_p$: la soluzione generale dell'omogenea più **una** soluzione particolare.

> [!THM]
> **Omogenea.** Siano $\lambda_{1,2}$ le radici di $\lambda^2 + a\lambda + b = 0$.
>
> | Radici | Soluzione generale |
> |---|---|
> | reali distinte | $c_1e^{\lambda_1x} + c_2e^{\lambda_2x}$ |
> | reale doppia $\lambda$ | $(c_1 + c_2x)\,e^{\lambda x}$ |
> | complesse $\alpha\pm i\beta$ | $e^{\alpha x}\big(c_1\cos\beta x + c_2\sin\beta x\big)$ |

**Perché.** Sostituendo $y = e^{\lambda x}$ si ottiene $(\lambda^2 + a\lambda + b)e^{\lambda x} = 0$. Nel caso doppio, $xe^{\lambda x}$ è soluzione perché $\lambda$ annulla anche la derivata del polinomio caratteristico. Lo spazio delle soluzioni ha dimensione $2$ per il [teorema di unicità](#_23-esistenza-e-unicità) (una soluzione è determinata da $y(x_0)$ e $y'(x_0)$).

> [!THM]
> **Metodo di somiglianza.** Se $g(x) = e^{\mu x}\,p(x)$ con $p$ polinomio di grado $m$, si cerca
> $$y_p = x^s\,e^{\mu x}\,q(x),$$
> con $q$ polinomio di grado $m$ e $s$ la molteplicità di $\mu$ come radice del polinomio caratteristico ($s = 0$ se non è radice). Per $g = e^{\alpha x}(\cos\beta x$ o $\sin\beta x)$ si usa $\mu = \alpha + i\beta$ e si prendono entrambi seno e coseno in $y_p$.

> [!WARNING]
> **Attenzione – risonanza.** Se $\mu$ è radice caratteristica e dimentichi il fattore $x^s$, sostituendo ottieni $0 = g(x)$: impossibile. È il segnale che serve moltiplicare per $x$.

> [!TIP]
> **Strategia di attacco:** (1) polinomio caratteristico e omogenea; (2) particolare per somiglianza (controlla la risonanza!); (3) solo **alla fine** imponi le condizioni iniziali alla soluzione generale completa; (4) verifica sostituendo.
