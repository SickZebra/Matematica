# 🧱 Equazioni differenziali – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Teoria generale**

1. [Problema di Cauchy e forma integrale](#_1-problema-di-cauchy-e-forma-integrale)
2. [Esistenza e unicità locale](#_2-esistenza-e-unicità-locale)
3. [Lemma di Gronwall e dipendenza continua](#_3-lemma-di-gronwall-e-dipendenza-continua)
4. [Soluzioni massimali e prolungamento](#_4-soluzioni-massimali-e-prolungamento)
5. [Teorema di Peano](#_5-teorema-di-peano)
6. [Metodi elementari di integrazione](#_6-metodi-elementari-di-integrazione)

**Parte II – Sistemi lineari**

7. [Spazio delle soluzioni e wronskiano](#_7-spazio-delle-soluzioni-e-wronskiano)
8. [Esponenziale di matrice](#_8-esponenziale-di-matrice)
9. [Variazione delle costanti](#_9-variazione-delle-costanti)

**Parte III – Sistemi autonomi e stabilità**

10. [Equilibri e linearizzazione](#_10-equilibri-e-linearizzazione)
11. [Stabilità secondo Lyapunov](#_11-stabilità-secondo-lyapunov)
12. [Ritratti di fase nel piano](#_12-ritratti-di-fase-nel-piano)
13. [Integrali primi e sistemi conservativi](#_13-integrali-primi-e-sistemi-conservativi)

**Parte IV – Cenni di EDP**

14. [Classificazione delle EDP del secondo ordine](#_14-classificazione-delle-edp-del-secondo-ordine)
15. [Trasporto, calore, onde](#_15-trasporto-calore-onde)

**📚 Complementi (dagli appunti del corso)**

- A1. [Lipschitzianità e contrazioni](#a1-lipschitzianità-e-contrazioni)
- A2. [Ascoli–Arzelà e la dimostrazione di Peano](#a2-ascoliarzelà-e-la-dimostrazione-di-peano)
- A3. [Studio qualitativo delle equazioni autonome scalari](#a3-studio-qualitativo-delle-equazioni-autonome-scalari)
- A4. [Riccati, forme esatte e fattori integranti](#a4-riccati-forme-esatte-e-fattori-integranti)
- A5. [Sistemi lineari a coefficienti costanti: struttura e stabilità](#a5-sistemi-lineari-a-coefficienti-costanti-struttura-e-stabilità)
- A6. [Equazioni lineari del secondo ordine e teoria di Sturm](#a6-equazioni-lineari-del-secondo-ordine-e-teoria-di-sturm)
- A7. [Trasformata di Laplace](#a7-trasformata-di-laplace)
- A8. [Il modello preda-predatore di Lotka–Volterra](#a8-il-modello-preda-predatore-di-lotkavolterra)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi sono in [Esercizi simili](/equazioni-differenziali/esami-simili.md).

---

## 1. Problema di Cauchy e forma integrale

> [!PREREQ]
> Analisi: [teorema fondamentale del calcolo](rif:analisi-reale/teorema-fondamentale-del-calcolo). Analisi II: [continuità in più variabili](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili).

> [!DEF]
> Sia $\Omega\subseteq\R\times\R^n$ aperto e $f : \Omega\to\R^n$ continua. Una **soluzione** del problema di Cauchy
> $$\vec y\,{}' = f(t, \vec y), \qquad \vec y(t_0) = \vec y_0$$
> su un intervallo $I\ni t_0$ è una funzione $\vec y\in C^1(I)$ con $(t, \vec y(t))\in\Omega$ e che soddisfa l'equazione per ogni $t\in I$.

> [!THM]
> **Forma integrale.** Una funzione continua $\vec y : I\to\R^n$ è soluzione se e solo se
> $$\vec y(t) = \vec y_0 + \int_{t_0}^tf(s, \vec y(s))\dd s\qquad\text{per ogni}\ t\in I.$$

**Dimostrazione.** Se $\vec y$ è soluzione, si integra l'equazione tra $t_0$ e $t$. Viceversa, se vale l'uguaglianza, l'integranda è continua, quindi per il teorema fondamentale del calcolo $\vec y$ è $C^1$ con $\vec y\,{}' = f(t, \vec y)$, e $\vec y(t_0) = \vec y_0$. $\square$

> [!NOTE]
> Ogni equazione di ordine $n$, $y^{(n)} = g(t, y, \dots, y^{(n-1)})$, diventa un sistema del primo ordine ponendo $\vec Y = (y, y', \dots, y^{(n-1)})$. Tutta la teoria si fa quindi per i sistemi del primo ordine.

---

## 2. Esistenza e unicità locale

> [!PREREQ]
> [Forma integrale](#_1-problema-di-cauchy-e-forma-integrale), Analisi II: [convergenza uniforme](/analisi-2/basi-teoria.md#a1-convergenza-puntuale-e-uniforme).

> [!DEF]
> $f$ è **localmente lipschitziana in $\vec y$** (uniformemente in $t$) se per ogni compatto $K\subseteq\Omega$ esiste $L$ con
> $$\norm{f(t, \vec y) - f(t, \vec z)}\le L\norm{\vec y - \vec z}\quad\text{per}\ (t,\vec y), (t,\vec z)\in K.$$
> Vale se le derivate parziali $\partial_{y_j}f$ esistono e sono continue (per il teorema del valor medio).

> [!THM]
> **Teorema di Cauchy–Lipschitz (Picard–Lindelöf).** Se $f$ è continua e localmente lipschitziana in $\vec y$, per ogni $(t_0, \vec y_0)\in\Omega$ esiste $\delta > 0$ e un'**unica** soluzione definita su $[t_0 - \delta, t_0 + \delta]$.

**Dimostrazione.** Si scelgono $a, b > 0$ con il cilindro $K = [t_0 - a, t_0 + a]\times\bar B_b(\vec y_0)\subseteq\Omega$; siano $M = \max_K\norm f$ e $L$ la costante di Lipschitz su $K$. Si prende
$$\delta < \min\Big\{a,\ \frac bM,\ \frac1L\Big\}.$$
Sia $X$ l'insieme delle funzioni continue su $I = [t_0 - \delta, t_0 + \delta]$ a valori in $\bar B_b(\vec y_0)$: con la distanza del sup è uno spazio metrico **completo** (limite uniforme di continue è continuo). L'operatore
$$(T\vec y)(t) = \vec y_0 + \int_{t_0}^tf(s, \vec y(s))\dd s$$

- manda $X$ in $X$: $\norm{T\vec y(t) - \vec y_0}\le M\abs{t - t_0}\le M\delta < b$;
- è una **contrazione**: $\norm{T\vec y - T\vec z}_\infty\le L\delta\,\norm{\vec y - \vec z}_\infty$, con $L\delta < 1$.

Per il teorema delle contrazioni (Banach–Caccioppoli) $T$ ha un unico punto fisso, che per la [forma integrale](#_1-problema-di-cauchy-e-forma-integrale) è l'unica soluzione in $X$. Le **iterate di Picard** $\vec y_{k+1} = T\vec y_k$ convergono uniformemente a essa. $\square$

**🎬 In movimento.** Le iterate di Picard $y_{k+1}(t) = y_0 + \int_{t_0}^t f(s, y_k(s))\dd s$ partono dalla costante $y_0$ e si avvicinano alla soluzione (tratteggiata). Con $y' = y$ sono i polinomi di Taylor di $e^t$. Con $y' = y^2$ la convergenza avviene solo vicino a $t_0 = 0$: la soluzione $\frac{1}{1-t}$ esplode in $t = 1$, ed è per questo che il teorema è **locale**.

<div class="anim" id="anim-picard" data-anim="picard" data-preset="exp">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** il teorema è **locale**. $\delta$ può essere molto piccolo, e la soluzione può non esistere per tutti i tempi anche se $f$ è $C^\infty$ su tutto $\R^2$: vedi $y' = y^2$ in [sezione 4](#_4-soluzioni-massimali-e-prolungamento).

---

## 3. Lemma di Gronwall e dipendenza continua

> [!PREREQ]
> [Esistenza e unicità](#_2-esistenza-e-unicità-locale).

> [!THM]
> **Lemma di Gronwall.** Siano $u$ continua e $\ge0$ su $[t_0, T]$, $\alpha\ge0$ costante e $L\ge0$. Se
> $$u(t)\le\alpha + L\int_{t_0}^tu(s)\dd s\quad\text{per ogni}\ t,$$
> allora $u(t)\le\alpha\,e^{L(t - t_0)}$.

**Dimostrazione.** Sia $R(t) = \alpha + L\int_{t_0}^tu$. Allora $R' = Lu\le LR$, cioè $\big(e^{-L(t-t_0)}R(t)\big)'\le0$. Quindi $e^{-L(t - t_0)}R(t)\le R(t_0) = \alpha$, e $u\le R\le\alpha e^{L(t-t_0)}$. $\square$

> [!THM]
> **Dipendenza continua dai dati.** Se $f$ è $L$-lipschitziana in $\vec y$ e $\vec y, \vec z$ sono soluzioni con dati $\vec y_0, \vec z_0$ in $t_0$, allora
> $$\norm{\vec y(t) - \vec z(t)}\le\norm{\vec y_0 - \vec z_0}\,e^{L\abs{t - t_0}}.$$
> In particolare, con $\vec y_0 = \vec z_0$, si ritrova l'**unicità**.

**Dimostrazione.** Sottraendo le forme integrali: $\norm{\vec y(t) - \vec z(t)}\le\norm{\vec y_0 - \vec z_0} + L\int_{t_0}^t\norm{\vec y - \vec z}$. Si applica Gronwall con $u = \norm{\vec y - \vec z}$. $\square$

> [!TIP]
> **Intuizione:** due soluzioni vicine si possono allontanare al più **esponenzialmente**. È la ragione per cui le previsioni a lungo termine di sistemi caotici sono impossibili, pur essendo il problema ben posto.

---

## 4. Soluzioni massimali e prolungamento

> [!PREREQ]
> [Esistenza e unicità locale](#_2-esistenza-e-unicità-locale), [Gronwall](#_3-lemma-di-gronwall-e-dipendenza-continua).

> [!DEF]
> Una soluzione è **massimale** se non si può prolungare a un intervallo più grande. Sotto le ipotesi di Cauchy–Lipschitz ogni problema di Cauchy ha un'unica soluzione massimale, definita su un intervallo **aperto** $(\alpha, \omega)$.

> [!THM]
> **Teorema di fuga dai compatti.** Se $\omega < +\infty$, allora per ogni compatto $K\subseteq\Omega$ la curva $(t, \vec y(t))$ esce **definitivamente** da $K$ per $t\to\omega^-$. Nel caso $\Omega = \R\times\R^n$:
> $$\omega < +\infty\ \Longrightarrow\ \lim_{t\to\omega^-}\norm{\vec y(t)} = +\infty\quad\text{(blow-up)}.$$

> [!THM]
> **Esistenza globale per crescita sublineare.** Se $f$ è continua su $\R\times\R^n$, localmente lipschitziana, e
> $$\norm{f(t, \vec y)}\le a(t) + b(t)\norm{\vec y}$$
> con $a, b$ continue, allora tutte le soluzioni massimali sono definite su tutto $\R$. In particolare i **sistemi lineari** hanno soluzioni globali.

**Dimostrazione.** Su un intervallo limitato $[t_0, T]$ si ha $a\le A$ e $b\le B$, e dalla forma integrale $\norm{\vec y(t)}\le\norm{\vec y_0} + A(T - t_0) + B\int_{t_0}^t\norm{\vec y}$. Per Gronwall $\norm{\vec y}$ resta limitata: non c'è blow-up prima di $T$, e $T$ è arbitrario. $\square$

**Esempio di blow-up.** $y' = y^2$, $y(0) = 1$: separando le variabili, $y = \dfrac{1}{1 - t}$, con intervallo massimale $(-\infty, 1)$. La crescita quadratica non è sublineare.

> [!TIP]
> **Strategia di attacco "studio qualitativo" (senza risolvere):**
> 1. Verifica le ipotesi di esistenza e unicità.
> 2. Cerca le soluzioni **costanti** (zeri di $f$ se autonoma): per l'unicità le altre soluzioni non le attraversano.
> 3. Studia monotonia ($\operatorname{segno}$ di $f$), convessità (derivando l'equazione), asintoti.
> 4. Decidi globalità con la crescita sublineare, o con un confronto con soluzioni note (barriere).

---

## 5. Teorema di Peano

> [!PREREQ]
> [Forma integrale](#_1-problema-di-cauchy-e-forma-integrale), [Cauchy–Lipschitz](#_2-esistenza-e-unicità-locale).

> [!THM]
> **Teorema di Peano.** Se $f$ è solo **continua** su $\Omega$, per ogni dato iniziale esiste almeno una soluzione locale.

**Idea della dimostrazione.** Si costruiscono soluzioni approssimate (per esempio le poligonali di Eulero con passo $1/k$). Sono equilimitate ed equilipschitziane (con costante $M = \max\norm f$), quindi per il **teorema di Ascoli–Arzelà** una sottosuccessione converge uniformemente; passando al limite nella forma integrale si ottiene una soluzione. $\square$

> [!WARNING]
> **Attenzione – non unicità.** $y' = 3y^{2/3}$, $y(0) = 0$ ha le soluzioni $y\equiv0$ e $y = t^3$, e infinite altre: per ogni $c\ge0$, $y = 0$ per $t\le c$ e $y = (t - c)^3$ per $t > c$. La funzione $y^{2/3}$ è continua ma non lipschitziana in $0$.

---

## 6. Metodi elementari di integrazione

> [!PREREQ]
> [Esistenza e unicità](#_2-esistenza-e-unicità-locale), Analisi I: primitive.

| Tipo | Forma | Metodo |
|---|---|---|
| Variabili separabili | $y' = a(t)\,b(y)$ | soluzioni costanti $b(y^*) = 0$; altrove $\int\frac{\dd y}{b(y)} = \int a(t)\dd t$ |
| Lineare del primo ordine | $y' + p(t)y = q(t)$ | fattore integrante $e^{P(t)}$, $P' = p$ |
| Bernoulli | $y' + p\,y = q\,y^\alpha$ | $z = y^{1-\alpha}$ la rende lineare |
| Omogenea | $y' = g(y/t)$ | $u = y/t$ la rende separabile |

> [!THM]
> **Formula risolutiva per le lineari del primo ordine.** Con $P(t) = \int_{t_0}^tp$:
> $$y(t) = e^{-P(t)}\Big(y_0 + \int_{t_0}^tq(s)\,e^{P(s)}\dd s\Big).$$

**Derivazione.** Moltiplicando l'equazione per $e^{P}$: $(e^{P}y)' = e^{P}(y' + py) = qe^{P}$. Si integra tra $t_0$ e $t$. $\square$

> [!WARNING]
> **Attenzione:** nelle separabili, dividere per $b(y)$ fa **perdere** le soluzioni costanti. Elencale sempre per prime.

---

## 7. Spazio delle soluzioni e wronskiano

> [!PREREQ]
> [Esistenza globale per i lineari](#_4-soluzioni-massimali-e-prolungamento), Geometria: [dimensione e determinante](/geometria-1/basi-teoria.md#_0-richiami-di-algebra-lineare).

Sistema lineare: $\vec y\,{}' = A(t)\vec y + \vec b(t)$, con $A, \vec b$ continue su un intervallo $I$.

> [!THM]
> **Struttura delle soluzioni.**
> 1. Le soluzioni dell'omogeneo $\vec y\,{}' = A(t)\vec y$ formano uno spazio vettoriale di **dimensione $n$**.
> 2. La soluzione generale del completo è $\vec y = \vec y_p + \vec y_{\text{om}}$ (una particolare più la generale dell'omogeneo).

**Dimostrazione di 1.** La mappa $\vec y\mapsto\vec y(t_0)$ dallo spazio delle soluzioni a $\R^n$ è lineare; è iniettiva per l'unicità ed è suriettiva per l'esistenza (globale, perché il sistema è lineare). Quindi è un isomorfismo. $\square$

> [!DEF]
> Una **matrice fondamentale** $\Phi(t)$ ha per colonne $n$ soluzioni indipendenti. Il **wronskiano** è $W(t) = \det\Phi(t)$.

> [!THM]
> **Formula di Liouville.** $W(t) = W(t_0)\exp\Big(\displaystyle\int_{t_0}^t\operatorname{tr}A(s)\dd s\Big)$. Quindi $W$ è **sempre nullo o mai nullo**: $n$ soluzioni sono indipendenti se e solo se lo sono in un solo istante.

> [!NOTE]
> Per $y'' + p(t)y' + q(t)y = 0$, con $\Phi = \begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix}$, la formula dà $W = W(t_0)\,e^{-\int p}$.

---

## 8. Esponenziale di matrice

> [!PREREQ]
> [Spazio delle soluzioni](#_7-spazio-delle-soluzioni-e-wronskiano), Geometria: [diagonalizzazione e Jordan](/geometria-1/basi-teoria.md#_4-forma-canonica-di-jordan).

> [!DEF]
> Per $A\in\R^{n\times n}$: $\displaystyle e^{A} = \sum_{k\ge0}\frac{A^k}{k!}$. La serie converge assolutamente (in norma operatoriale) perché $\norm{A^k}\le\norm A^k$.

> [!THM]
> **Proprietà.**
> 1. $\dfrac{\dd}{\dd t}e^{tA} = Ae^{tA}$; quindi $\Phi(t) = e^{tA}$ è la matrice fondamentale con $\Phi(0) = I$, e $\vec y(t) = e^{(t - t_0)A}\vec y_0$.
> 2. Se $AB = BA$, allora $e^{A+B} = e^Ae^B$. **Falso in generale.**
> 3. $e^{PJP^{-1}} = Pe^JP^{-1}$; $\ \det e^A = e^{\operatorname{tr}A}$.

**Calcolo pratico.**

- **Diagonale:** $e^{t\operatorname{diag}(\lambda_i)} = \operatorname{diag}(e^{\lambda_it})$.
- **Blocco di Jordan** $J = \lambda I + N$, con $N$ nilpotente ($N^k = 0$): $\lambda I$ e $N$ commutano, quindi
$$e^{tJ} = e^{\lambda t}\Big(I + tN + \frac{t^2N^2}{2!} + \dots + \frac{t^{k-1}N^{k-1}}{(k-1)!}\Big).$$
Per un blocco $2\times2$: $e^{tJ} = e^{\lambda t}\begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}$.
- **Autovalori complessi** $\alpha\pm i\beta$: per $A = \begin{pmatrix} \alpha & -\beta \\ \beta & \alpha \end{pmatrix}$,
$$e^{tA} = e^{\alpha t}\begin{pmatrix} \cos\beta t & -\sin\beta t \\ \sin\beta t & \cos\beta t \end{pmatrix}.$$

> [!TIP]
> **Strategia di attacco:** riduci $A$ a forma di Jordan (o reale canonica), $A = PJP^{-1}$; calcola $e^{tJ}$ blocco per blocco; poi $e^{tA} = Pe^{tJ}P^{-1}$. Spesso non serve $P^{-1}$: per risolvere $\vec y\,{}' = A\vec y$ basta scrivere $\vec y = \sum c_i\,(\text{soluzioni dagli autovettori e catene})$ e imporre il dato.

---

## 9. Variazione delle costanti

> [!PREREQ]
> [Matrice fondamentale](#_7-spazio-delle-soluzioni-e-wronskiano), [esponenziale](#_8-esponenziale-di-matrice).

> [!THM]
> **Formula di Duhamel.** Se $\Phi$ è una matrice fondamentale di $\vec y\,{}' = A(t)\vec y$, la soluzione di $\vec y\,{}' = A(t)\vec y + \vec b(t)$, $\vec y(t_0) = \vec y_0$ è
> $$\vec y(t) = \Phi(t)\Phi(t_0)^{-1}\vec y_0 + \Phi(t)\int_{t_0}^t\Phi(s)^{-1}\vec b(s)\dd s.$$
> Per $A$ costante: $\displaystyle\vec y(t) = e^{(t-t_0)A}\vec y_0 + \int_{t_0}^te^{(t - s)A}\vec b(s)\dd s$.

**Derivazione.** Si cerca $\vec y = \Phi(t)\vec c(t)$ ("le costanti variano"). Sostituendo: $\Phi'\vec c + \Phi\vec c\,{}' = A\Phi\vec c + \vec b$, e poiché $\Phi' = A\Phi$ resta $\Phi\vec c\,{}' = \vec b$, cioè $\vec c\,{}' = \Phi^{-1}\vec b$. Si integra. $\square$

> [!THM]
> **Caso scalare del secondo ordine.** Per $y'' + p\,y' + q\,y = g(t)$ con $y_1, y_2$ soluzioni indipendenti dell'omogenea e $W = y_1y_2' - y_2y_1'$:
> $$y_p = -y_1\int\frac{y_2\,g}{W}\dd t + y_2\int\frac{y_1\,g}{W}\dd t.$$

> [!TIP]
> **Quando usarla:** quando $g$ non è del tipo "esponenziale per polinomio per seno/coseno" (per esempio $\frac{1}{\cos t}$, $\ln t$, $\frac{e^t}{t}$), il metodo di somiglianza non funziona e serve la variazione delle costanti.

---

## 10. Equilibri e linearizzazione

> [!PREREQ]
> [Esponenziale di matrice](#_8-esponenziale-di-matrice), Analisi II: [differenziabilità e Jacobiana](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale).

> [!DEF]
> Un sistema è **autonomo** se $\vec y\,{}' = f(\vec y)$ (non dipende da $t$). Un **equilibrio** è un punto $\vec y^*$ con $f(\vec y^*) = \vec 0$: la funzione costante $\vec y\equiv\vec y^*$ è soluzione. Le **orbite** sono le immagini delle soluzioni nello spazio delle fasi; per l'unicità due orbite non si intersecano.

> [!DEF]
> **Linearizzazione** in $\vec y^*$: $\vec z\,{}' = J_f(\vec y^*)\,\vec z$, con $\vec z = \vec y - \vec y^*$.

> [!THM]
> **Stabilità per linearizzazione.** Sia $A = J_f(\vec y^*)$.
> - Se **tutti** gli autovalori hanno parte reale $< 0$, $\vec y^*$ è **asintoticamente stabile**.
> - Se **almeno uno** ha parte reale $> 0$, $\vec y^*$ è **instabile**.
> - Se ci sono autovalori con parte reale $= 0$ (e nessuno positivo), la linearizzazione **non decide**.

> [!NOTE]
> **Hartman–Grobman.** Se nessun autovalore ha parte reale nulla (equilibrio **iperbolico**), vicino a $\vec y^*$ le orbite del sistema non lineare sono topologicamente equivalenti a quelle del linearizzato.

---

## 11. Stabilità secondo Lyapunov

> [!PREREQ]
> [Equilibri](#_10-equilibri-e-linearizzazione), Analisi II: [regola della catena](/analisi-2/basi-teoria.md#_8-formula-del-gradiente-e-differenziale-totale).

> [!DEF]
> L'equilibrio $\vec y^*$ è:
> - **stabile** se per ogni $\varepsilon > 0$ esiste $\delta > 0$ tale che $\norm{\vec y(0) - \vec y^*} < \delta$ implica $\norm{\vec y(t) - \vec y^*} < \varepsilon$ per ogni $t\ge0$;
> - **asintoticamente stabile** se è stabile e inoltre $\vec y(t)\to\vec y^*$ per dati abbastanza vicini;
> - **instabile** se non è stabile.

> [!DEF]
> **Funzione di Lyapunov.** $V\in C^1$ in un intorno $U$ di $\vec y^*$, con $V(\vec y^*) = 0$ e $V > 0$ altrove. La sua **derivata lungo le traiettorie** è
> $$\dot V(\vec y) = \nabla V(\vec y)\cdot f(\vec y),$$
> calcolabile **senza** risolvere il sistema: per la regola della catena $\frac{\dd}{\dd t}V(\vec y(t)) = \dot V(\vec y(t))$.

> [!THM]
> **Teorema di Lyapunov.**
> - Se $\dot V\le0$ in $U$, $\vec y^*$ è **stabile**.
> - Se $\dot V < 0$ in $U\setminus\{\vec y^*\}$, $\vec y^*$ è **asintoticamente stabile**.

**Dimostrazione (stabilità).** Fissato $\varepsilon$ piccolo, sia $m = \min\{V(\vec y) : \norm{\vec y - \vec y^*} = \varepsilon\} > 0$ e $\delta$ tale che $V < m$ su $B_\delta(\vec y^*)$ (continuità di $V$). Se $\vec y(0)\in B_\delta$, allora $V(\vec y(t))\le V(\vec y(0)) < m$ per ogni $t\ge0$, perché $V$ non cresce lungo la traiettoria. Quindi la traiettoria non può raggiungere la sfera di raggio $\varepsilon$. $\square$

> [!TIP]
> **Strategia di attacco:** prova $V = ax^2 + by^2$ e scegli $a, b > 0$ in modo che i termini misti di $\dot V$ si **cancellino**. Per i sistemi meccanici prova l'**energia**. È lo strumento giusto proprio quando la linearizzazione ha autovalori immaginari puri.

> [!NOTE]
> **Principio di LaSalle.** Se $\dot V\le0$ e l'unica traiettoria contenuta interamente in $\{\dot V = 0\}$ è l'equilibrio, allora l'equilibrio è asintoticamente stabile. Utile quando $\dot V$ si annulla anche fuori dall'equilibrio (per esempio nei sistemi con attrito).

---

## 12. Ritratti di fase nel piano

> [!PREREQ]
> [Esponenziale di matrice](#_8-esponenziale-di-matrice), [stabilità per linearizzazione](#_10-equilibri-e-linearizzazione).

Per $\vec y\,{}' = A\vec y$ con $A\in\R^{2\times2}$, posti $\tau = \operatorname{tr}A$, $\Delta = \det A$, gli autovalori sono le radici di $\lambda^2 - \tau\lambda + \Delta = 0$.

| Condizione | Autovalori | Tipo | Stabilità |
|---|---|---|---|
| $\Delta < 0$ | reali, segni opposti | **sella** | instabile |
| $\Delta > 0$, $\tau^2 > 4\Delta$ | reali, stesso segno | **nodo** | stabile se $\tau < 0$ |
| $\Delta > 0$, $\tau^2 < 4\Delta$, $\tau\ne0$ | complessi | **fuoco** (spirale) | stabile se $\tau < 0$ |
| $\Delta > 0$, $\tau = 0$ | immaginari puri | **centro** | stabile, non asintoticamente |
| $\Delta > 0$, $\tau^2 = 4\Delta$ | reale doppio | nodo proprio o improprio | stabile se $\tau < 0$ |
| $\Delta = 0$ | uno nullo | retta di equilibri | degenere |

**🎬 In movimento.** Le scie blu sono soluzioni che scorrono lungo il campo; tocca un punto per tracciare la sua orbita. Per i sistemi lineari la scena mostra $\operatorname{tr}A$, $\det A$, gli autovalori e la classificazione; con **scegli A** puoi muovere i coefficienti e vedere il passaggio da nodo a fuoco a centro.

<div class="anim" id="anim-ritratto-fase" data-anim="ritratto-fase" data-preset="sella">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!TIP]
> **Verso di rotazione** di un fuoco o centro: guarda il segno della componente $y'$ nel punto $(1, 0)$, cioè $a_{21}$. Se $a_{21} > 0$ le orbite girano in senso **antiorario**.

> [!WARNING]
> **Attenzione:** un **centro** del linearizzato non dice nulla sul sistema non lineare (può essere un fuoco stabile o instabile). Servono un integrale primo o una funzione di Lyapunov.

---

## 13. Integrali primi e sistemi conservativi

> [!PREREQ]
> [Lyapunov](#_11-stabilità-secondo-lyapunov), [ritratti di fase](#_12-ritratti-di-fase-nel-piano).

> [!DEF]
> Un **integrale primo** è una funzione $H$ costante lungo ogni soluzione: $\nabla H\cdot f = 0$. Le orbite stanno sulle curve di livello di $H$.

> [!THM]
> **Sistemi conservativi a un grado di libertà.** Per $x'' = -V'(x)$, cioè
> $$x' = y, \qquad y' = -V'(x),$$
> l'**energia** $E(x, y) = \tfrac12y^2 + V(x)$ è un integrale primo. Gli equilibri sono $(x^*, 0)$ con $V'(x^*) = 0$:
> - **minimi stretti** di $V$ $\to$ **centri** (stabili, non asintoticamente);
> - **massimi stretti** di $V$ $\to$ **selle** (instabili).

**Verifica dell'integrale primo.** $\dot E = y\,y' + V'(x)\,x' = y(-V'(x)) + V'(x)y = 0$. Per la stabilità dei minimi si usa $E - V(x^*)$ come funzione di Lyapunov con $\dot E = 0$. $\square$

> [!TIP]
> **Disegno del ritratto di fase:** traccia il grafico di $V$; per ogni livello $E$ le orbite sono $y = \pm\sqrt{2(E - V(x))}$, definite dove $V(x)\le E$. Orbite chiuse attorno ai minimi (moti periodici), **separatrici** che passano per i massimi.

**Esempio: il pendolo.** $\theta'' = -\frac g\ell\sin\theta$, $V = -\frac g\ell\cos\theta$. Minimi in $\theta = 2k\pi$ (centri, pendolo in basso), massimi in $\theta = (2k+1)\pi$ (selle, pendolo capovolto). Con energia sopra il massimo il pendolo "fa il giro".

---

## 14. Classificazione delle EDP del secondo ordine

> [!PREREQ]
> Analisi II: [derivate parziali e Schwarz](/analisi-2/basi-teoria.md#_9-derivate-seconde-schwarz-e-taylor), Geometria: [segnatura di una forma quadratica](/geometria-1/basi-teoria.md#_6-teorema-di-sylvester-e-segnatura).

Un'EDP lineare del secondo ordine in due variabili è
$$a\,u_{xx} + 2b\,u_{xy} + c\,u_{yy} + (\text{termini di ordine} \le 1) = 0.$$

> [!DEF]
> **Classificazione** (in un punto), secondo il segno di $b^2 - ac$:
>
> | $b^2 - ac$ | Tipo | Modello |
> |---|---|---|
> | $< 0$ | **ellittica** | Laplace $u_{xx} + u_{yy} = 0$ |
> | $= 0$ | **parabolica** | calore $u_t = u_{xx}$ |
> | $> 0$ | **iperbolica** | onde $u_{tt} = u_{xx}$ |

> [!TIP]
> **Intuizione:** è la classificazione della conica $a\xi^2 + 2b\xi\eta + c\eta^2 = 1$ (ellisse, parabola, iperbole). Con coefficienti variabili il tipo può cambiare da punto a punto: $u_{xx} + x\,u_{yy} = 0$ è ellittica per $x > 0$ e iperbolica per $x < 0$.

---

## 15. Trasporto, calore, onde

> [!PREREQ]
> [Classificazione](#_14-classificazione-delle-edp-del-secondo-ordine), Analisi II: [serie di Fourier](/analisi-2/basi-teoria.md#a3-serie-di-fourier).

> [!THM]
> **Equazione del trasporto.** $u_t + c\,u_x = 0$, $u(x, 0) = g(x)$ ha soluzione
> $$u(x, t) = g(x - ct).$$

**Perché.** Lungo le rette **caratteristiche** $x = x_0 + ct$ la funzione $t\mapsto u(x_0 + ct, t)$ ha derivata $cu_x + u_t = 0$: è costante, uguale a $g(x_0)$. Il profilo iniziale trasla con velocità $c$. $\square$

> [!THM]
> **Equazione delle onde (d'Alembert).** $u_{tt} = c^2u_{xx}$ su $\R$, con $u(x,0) = g(x)$ e $u_t(x,0) = h(x)$:
> $$u(x, t) = \frac{g(x - ct) + g(x + ct)}{2} + \frac{1}{2c}\int_{x-ct}^{x+ct}h(s)\dd s.$$

**Perché.** Con le variabili $\xi = x - ct$, $\eta = x + ct$ l'equazione diventa $u_{\xi\eta} = 0$, quindi $u = F(x - ct) + G(x + ct)$: due onde che viaggiano in versi opposti. Le condizioni iniziali determinano $F$ e $G$. $\square$

> [!THM]
> **Equazione del calore su un intervallo (separazione delle variabili).** $u_t = u_{xx}$ su $(0, \pi)$, con $u(0,t) = u(\pi,t) = 0$ e $u(x,0) = g(x) = \sum_kb_k\sin(kx)$:
> $$u(x, t) = \sum_{k\ge1}b_k\,e^{-k^2t}\sin(kx).$$

**Derivazione.** Cercando $u = X(x)T(t)$: $\frac{T'}{T} = \frac{X''}{X} = -\lambda$. Le condizioni al bordo danno $X = \sin(kx)$ con $\lambda = k^2$, e allora $T = e^{-k^2t}$. Per linearità si sommano i modi e si impone il dato con la [serie di Fourier di soli seni](/analisi-2/basi-teoria.md#a3-serie-di-fourier). $\square$

**🎬 In movimento.** Con velocità iniziale nulla la formula di d'Alembert dà $u = \frac12[\varphi(x-ct) + \varphi(x+ct)]$: il profilo iniziale si divide in due metà che viaggiano in versi opposti lungo le caratteristiche $x \pm ct = \text{cost}$.

<div class="anim" id="anim-dalembert" data-anim="dalembert" data-preset="inf">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!NOTE]
> **Soluzione fondamentale del calore** su $\R$: $\Phi(x, t) = \dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$, e $u = \Phi(\cdot, t) * g$. Il calore ha velocità di propagazione **infinita** e regolarizza istantaneamente il dato; le onde hanno velocità finita $c$ e trasportano le singolarità.

> [!WARNING]
> **Attenzione:** nella separazione delle variabili i modi alti decadono come $e^{-k^2t}$: per $t$ grande domina il primo modo, $u\approx b_1e^{-t}\sin x$. Nelle onde invece i modi non decadono: oscillano come $\cos(kct)$ e $\sin(kct)$.

**🎬 In movimento (calore).** Al contrario delle onde, nell'equazione del calore il dato non viaggia: si smussa e decade. I modi alti spariscono per primi.

<div class="anim" id="anim-calore" data-anim="calore" data-preset="due">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 📚 Complementi

Approfondimenti costruiti sugli appunti del corso: le dimostrazioni complete dei teoremi di esistenza, lo studio qualitativo, le equazioni del secondo ordine (con la teoria di Sturm) e la trasformata di Laplace. Gli esercizi delle schede del corso sono nella [Parte E degli esercizi simili](/equazioni-differenziali/esami-simili.md#parte-e-dalle-schede-del-corso).

📖 _Fonte: appunti di F. Mondelli (A.A. 2025-2026), rielaborati e corretti._

## A1. Lipschitzianità e contrazioni

> [!PREREQ]
> [Esistenza e unicità locale](#_2-esistenza-e-unicità-locale), [forma integrale](#_1-problema-di-cauchy-e-forma-integrale).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** La soluzione del problema di Cauchy è il **punto fisso** dell'operatore $T\vec y(t) = \vec y_0 + \int_{t_0}^tf(s,\vec y(s))\dd s$. Se $f$ è lipschitziana e l'intervallo è abbastanza corto, $T$ è una contrazione e il punto fisso esiste ed è unico.

> [!DEF]
> **Lipschitzianità in $x$.** $f\colon\Omega\to\R^n$ è *globalmente lipschitziana* in $x$ se esiste $L$ con $\abs{f(t,x) - f(t,y)}\le L\abs{x - y}$ per ogni $(t,x), (t,y)\in\Omega$; è *localmente lipschitziana* se ogni punto ha un intorno in cui vale una stima del genere.

> [!THM]
> **Le funzioni di classe C1 sono localmente lipschitziane.** Se $\partial_xf$ è continua su $\Omega$, $f$ è localmente lipschitziana in $x$.

<details>
<summary>📜 Dimostrazione</summary>

Su un cilindro compatto $Q = [t_0 - a, t_0 + a]\times\overline{B_r(x_0)}\subseteq\Omega$ la derivata è limitata: $\abs{\partial_xf}\le L$. Il segmento tra $x$ e $y$ sta nella palla (convessa), e per il teorema del valor medio $\abs{f(t,x) - f(t,y)}\le L\abs{x - y}$. $\square$

</details>

> [!TIP]
> **Tre esempi da sapere:** $f(x) = \abs x$ è globalmente lipschitziana con $L = 1$ (pur non essendo derivabile in $0$); $f(x) = x^2$ è localmente ma non globalmente lipschitziana; $f(x) = \sqrt{\abs x}$ non è lipschitziana in nessun intorno di $0$, perché $\frac{\sqrt{\abs x}}{\abs x}\to\infty$.

> [!THM]
> **Principio delle contrazioni (Banach–Caccioppoli).** Sia $(X,d)$ metrico completo e $T\colon X\to X$ con $d(Tx,Ty)\le k\,d(x,y)$, $k < 1$. Allora $T$ ha un unico punto fisso $\bar x$, e per ogni $x_0$ la successione $x_{n+1} = Tx_n$ converge a $\bar x$.

<details>
<summary>📜 Dimostrazione</summary>

Per induzione $d(x_{n+1}, x_n)\le k^nd(x_1, x_0)$. Per $m > n$:
$$d(x_m, x_n)\le\sum_{j=n}^{m-1}k^jd(x_1,x_0)\le\frac{k^n}{1 - k}\,d(x_1,x_0)\to0 .$$
La successione è di Cauchy, quindi converge a $\bar x$. $T$ è continua, quindi $T\bar x = \lim Tx_n = \lim x_{n+1} = \bar x$. Se $\bar x, \bar y$ sono punti fissi, $d(\bar x,\bar y)\le k\,d(\bar x,\bar y)$ forza $d = 0$. $\square$

</details>

**Come si applica (dimostrazione di Cauchy–Lipschitz).** Sia $Q_r = [t_0 - r, t_0 + r]\times\overline{B_r(x_0)}\subseteq\Omega$, con $M_r = \max_{Q_r}\abs f$ e $L$ la costante di Lipschitz su $Q_r$. Si sceglie
$$\delta < \min\Big\{r,\ \frac{r}{M_r},\ \frac1L\Big\}$$
e si lavora su $K = \{\vec y\in C([t_0 - \delta, t_0 + \delta]) : \abs{\vec y(t) - x_0}\le r\}$, chiuso in $C$ con la norma del sup (quindi completo).
1. $T$ manda $K$ in $K$: $\abs{T\vec y(t) - x_0}\le M_r\delta\le r$.
2. $T$ è una contrazione: $\norm{T\vec y - T\vec z}_\infty\le L\delta\norm{\vec y - \vec z}_\infty$, e $L\delta < 1$.

> [!THM]
> **L'intervallo massimale è aperto.** Se $f$ è localmente lipschitziana su un aperto $\Omega$, la soluzione massimale è definita su un intervallo aperto $(\alpha,\omega)$.

<details>
<summary>📜 Dimostrazione</summary>

Se fosse definita in $\omega$, il punto $(\omega, \vec y(\omega))$ starebbe in $\Omega$ aperto. Il teorema locale con dato in $\omega$ dà una soluzione su $[\omega - \delta, \omega + \delta]$, che per unicità coincide con $\vec y$ a sinistra di $\omega$: incollandole si prolunga $\vec y$ oltre $\omega$, contro la massimalità. $\square$

</details>

## A2. Ascoli–Arzelà e la dimostrazione di Peano

> [!PREREQ]
> [Teorema di Peano](#_5-teorema-di-peano), [A1](#a1-lipschitzianità-e-contrazioni).

> [!DEF]
> **Equicontinuità ed equilimitatezza.** Una famiglia $\mathcal F\subseteq C([a,b];\R^n)$ è *equilimitata* se esiste $M$ con $\abs{g(t)}\le M$ per ogni $g\in\mathcal F$ e $t$; è *equicontinua* se per ogni $\varepsilon > 0$ esiste $\delta$ (lo stesso per tutte le $g$) con $\abs{t - s} < \delta\Rightarrow\abs{g(t) - g(s)} < \varepsilon$.

> [!THM]
> **Teorema di Ascoli–Arzelà.** Ogni successione equilimitata ed equicontinua in $C([a,b];\R^n)$ ha una sottosuccessione che converge **uniformemente**.

**Idea della dimostrazione di Peano.**
1. **Caso $f$ limitata.** Con $\abs f\le M$ si costruiscono soluzioni approssimate (per esempio con le poligonali di Eulero di passo $\frac1k$). Sono equilimitate su un intervallo compatto ed equicontinue, perché $M$-lipschitziane.
2. **Ascoli–Arzelà** dà una sottosuccessione uniformemente convergente a $\vec y$.
3. **Passaggio al limite** nella forma integrale: $f$ è uniformemente continua sui compatti, quindi $\int f(s,\vec y_k(s))\dd s\to\int f(s,\vec y(s))\dd s$, e $\vec y$ è soluzione.
4. **Caso generale.** Si tronca $f$ fuori da un cilindro attorno al dato, ottenendo $\tilde f$ limitata che coincide con $f$ vicino al dato; la soluzione di $\tilde f$ resta nel cilindro per tempi piccoli, quindi risolve anche l'equazione originale.

> [!WARNING]
> **Attenzione – il pennello di Peano.** $x' = 2\sqrt{\abs x}$, $x(0) = 0$ ha le soluzioni $x\equiv0$ e, per ogni $a\ge0$,
> $$x_a(t) = \begin{cases} 0 & t\le a, \\ (t - a)^2 & t > a. \end{cases}$$
> Infinite soluzioni con lo stesso dato: è esattamente ciò che la lipschitzianità esclude.

## A3. Studio qualitativo delle equazioni autonome scalari

> [!PREREQ]
> [Soluzioni massimali e fuga dai compatti](#_4-soluzioni-massimali-e-prolungamento), [Gronwall](#_3-lemma-di-gronwall-e-dipendenza-continua).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Per $x' = f(x)$ con $f\in C^1$ non serve risolvere: gli zeri di $f$ sono soluzioni costanti che nessun'altra soluzione può attraversare, il segno di $f$ dice se la soluzione sale o scende, e una soluzione limitata tende per forza a un equilibrio.

> [!THM]
> <!-- rif: locale -->
> **Teorema della barriera.** Se $f$ è continua e localmente lipschitziana su $\R\times\R^n$ e $\abs{f(t,x)}\le M$ (o più in generale $\abs{f(t,x)}\le c(1 + \abs x)$), ogni soluzione massimale è globale.

<details>
<summary>📜 Dimostrazione</summary>

Nel caso limitato, $\abs{\vec y(t) - \vec y(t_0)}\le M\abs{t - t_0}$: su un intervallo limitato la soluzione resta in un compatto e, per la [fuga dai compatti](#_4-soluzioni-massimali-e-prolungamento), non può smettere di esistere. Nel caso sublineare, Gronwall dà $1 + \abs{\vec y(t)}\le(1 + \abs{\vec y_0})e^{c\abs{t - t_0}}$, con la stessa conclusione. $\square$

</details>

> [!THM]
> **Proprietà qualitative delle autonome.** Sia $x' = f(x)$ con $f$ localmente lipschitziana e $x(t_0) = x_0$.
> 1. Se $f(x_0) = 0$ la soluzione è costante; se $f(x_0) > 0$ è strettamente crescente; se $f(x_0) < 0$ strettamente decrescente.
> 2. Due soluzioni distinte non si incontrano mai: in particolare una soluzione non costante non attraversa gli equilibri.
> 3. Se $x(t)\to q\in\R$ per $t\to\omega$ (con $\omega = +\infty$), allora $f(q) = 0$.
> 4. Se $f$ è pari e $x(0) = 0$, la soluzione è dispari.

<details>
<summary>📜 Dimostrazione</summary>

**1–2.** Se $x(t_1) = \bar x$ con $f(\bar x) = 0$, la costante $\bar x$ e $x$ risolvono lo stesso problema di Cauchy in $t_1$: per unicità coincidono. Quindi una soluzione non costante non annulla mai $f(x(t))$, e $x'$ ha segno costante.

**3.** Per Lagrange, $x(n + 1) - x(n) = f(x(\xi_n))$ con $\xi_n\in(n,n+1)$. Il primo membro tende a $q - q = 0$, il secondo a $f(q)$ per continuità.

**4.** $y(t) = -x(-t)$ ha $y'(t) = x'(-t) = f(x(-t)) = f(-y(t)) = f(y(t))$ e $y(0) = 0$: per unicità $y = x$. $\square$

</details>

> [!THM]
> <!-- rif: locale -->
> **Teorema del confronto.** Siano $f < g$ continue e localmente lipschitziane, $x' = f(t,x)$ e $y' = g(t,y)$ con $x(t_0)\le y(t_0)$. Allora $x(t) < y(t)$ per ogni $t > t_0$ nell'intervallo comune.

<details>
<summary>📜 Dimostrazione</summary>

Se $x(t_0) < y(t_0)$ e per assurdo $t_1 > t_0$ è il primo istante con $x(t_1) = y(t_1)$, allora $x - y < 0$ prima di $t_1$ e vale $0$ in $t_1$, quindi $x'(t_1)\ge y'(t_1)$. Ma $x'(t_1) = f(t_1, x(t_1)) < g(t_1, y(t_1)) = y'(t_1)$: assurdo. Se $x(t_0) = y(t_0)$, si ha $x' < y'$ in $t_0$, quindi $x < y$ subito dopo, e si riparte. $\square$

</details>

> [!TIP]
> **Strategia di attacco (vero o falso sulle autonome):** disegna la retta dei valori di $x$, segna gli zeri di $f$ e il segno di $f$ fra uno zero e l'altro. Il dato iniziale cade in una "striscia": la soluzione è monotona, resta nella striscia, ed è globale verso l'equilibrio a cui tende. Esempio: $x' = x(x - 2)(x - 4)$, $x(0) = 1$: tra $0$ e $2$ la $f$ è positiva, quindi $x\uparrow2$.

## A4. Riccati, forme esatte e fattori integranti

> [!PREREQ]
> [Metodi elementari](#_6-metodi-elementari-di-integrazione), Analisi II: [forme differenziali](/analisi-2/basi-teoria.md).

> [!THM]
> **Riduzione di Riccati a Bernoulli.** Sia $u' = a(t)u^2 + b(t)u + c(t)$ e $\bar u$ una soluzione nota. Allora $u = \bar u + w$ risolve l'equazione se e solo se
> $$w' = \big(2a\bar u + b\big)\,w + a\,w^2 ,$$
> che è di Bernoulli con esponente $2$: con $z = 1/w$ diventa lineare, $z' = -(2a\bar u + b)\,z - a$.

<details>
<summary>📜 Dimostrazione</summary>

Si sostituisce: $\bar u' + w' = a(\bar u^2 + 2\bar uw + w^2) + b(\bar u + w) + c$. I termini $\bar u' = a\bar u^2 + b\bar u + c$ si cancellano perché $\bar u$ è soluzione. Per $z = 1/w$: $z' = -w'/w^2 = -(2a\bar u + b)/w - a$. $\square$

</details>

> [!DEF]
> **Forma esatta.** La forma $\omega = M(x,y)\dd x + N(x,y)\dd y$ è *esatta* su $W$ se esiste $F$ con $F_x = M$ e $F_y = N$ (un *potenziale*). L'equazione $y' = -\frac{M(x,y)}{N(x,y)}$ si scrive $\omega = 0$.

> [!THM]
> **Soluzioni come curve di livello.** Se $\omega$ è esatta con potenziale $F$, una funzione derivabile $y(x)$ risolve $M + Ny' = 0$ se e solo se $F(x, y(x))$ è costante.

<details>
<summary>📜 Dimostrazione</summary>

$\frac{\dd}{\dd x}F(x,y(x)) = F_x + F_yy' = M + Ny'$. Si annulla identicamente se e solo se $F(x,y(x))$ è costante. $\square$

</details>

> [!THM]
> **Criterio di esattezza su un rettangolo.** Se $M, N\in C^1$ su un rettangolo aperto $W$, allora $\omega$ è esatta se e solo se $M_y = N_x$.

<details>
<summary>📜 Dimostrazione</summary>

($\Rightarrow$) $M_y = F_{xy} = F_{yx} = N_x$ per Schwarz. ($\Leftarrow$) Si pone $F(x,y) = \int_{x_0}^xM(s,y)\dd s + h(y)$. Serve $F_y = N$, cioè $h'(y) = N(x,y) - \int_{x_0}^xM_y(s,y)\dd s$. Il secondo membro non dipende da $x$: la sua derivata in $x$ è $N_x - M_y = 0$. Quindi $h$ esiste. $\square$

</details>

> [!TIP]
> **Strategia di attacco – fattore integrante.** Se $M_y\ne N_x$, cerca $\mu$ con $(\mu M)_y = (\mu N)_x$.
> - Se $\dfrac{M_y - N_x}{N}$ dipende solo da $x$, esiste $\mu = \mu(x)$ con $\dfrac{\mu'}{\mu} = \dfrac{M_y - N_x}{N}$.
> - Se $\dfrac{N_x - M_y}{M}$ dipende solo da $y$, esiste $\mu = \mu(y)$ con $\dfrac{\mu'}{\mu} = \dfrac{N_x - M_y}{M}$.
>
> Esempio: $(2y + x)\dd x + (x^2 - 1)\dd y = 0$ ha $\frac{M_y - N_x}{N} = \frac{2 - 2x}{x^2 - 1} = -\frac{2}{x + 1}$, quindi $\mu = \frac{1}{(x+1)^2}$.

## A5. Sistemi lineari a coefficienti costanti: struttura e stabilità

> [!PREREQ]
> [Esponenziale di matrice](#_8-esponenziale-di-matrice), [equilibri e linearizzazione](#_10-equilibri-e-linearizzazione).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Ogni soluzione di $X' = AX$ è combinazione di funzioni $t^me^{\lambda t}v$, con $\lambda$ autovalore e $m$ minore della dimensione del blocco di Jordan. Quindi tutto si legge sulle **parti reali** degli autovalori e, quando sono nulle, sulla **regolarità** ($m_a = m_g$).

> [!DEF]
> **Autovettori generalizzati.** $u\ne0$ è un *autovettore generalizzato* relativo a $\lambda$ se $(A - \lambda I)^ku = 0$ per qualche $k\ge1$. L'*autospazio generalizzato* è $E_\lambda = \ker(A - \lambda I)^n$; la sua dimensione è la molteplicità algebrica di $\lambda$, e $\C^n = \bigoplus_\lambda E_\lambda$.

> [!WARNING]
> **Attenzione (correzione agli appunti):** per $A = \begin{pmatrix}2&1&3\\0&2&-1\\0&0&2\end{pmatrix}$ si ha $(A - 2I)^2 = \begin{pmatrix}0&0&-1\\0&0&0\\0&0&0\end{pmatrix}\ne0$, quindi $\ker(A - 2I)^2$ ha dimensione $2$, **non** $3$. Serve la potenza terza: $(A - 2I)^3 = 0$ e $\ker(A - 2I)^3 = \R^3$. Il blocco di Jordan è un unico blocco $3\times3$.

> [!THM]
> **Forma delle soluzioni di un sistema reale.** Siano $\lambda_j$ gli autovalori reali e $\alpha_j\pm i\beta_j$ quelli complessi, e $\nu_j$ l'indice di nilpotenza di $A - \lambda_jI$ su $E_{\lambda_j}$. Ogni soluzione reale di $X' = AX$ è combinazione lineare (a coefficienti vettoriali) di
> $$t^ke^{\lambda_jt}, \qquad t^ke^{\alpha_jt}\cos(\beta_jt), \qquad t^ke^{\alpha_jt}\sin(\beta_jt), \qquad 0\le k\le\nu_j - 1 .$$

> [!THM]
> **Criteri di stabilità per i sistemi lineari.** Sia $A\in M_n(\R)$.
> 1. **Stabilità asintotica:** tutte le soluzioni tendono a $0$ $\iff$ $\operatorname{Re}\lambda < 0$ per ogni autovalore $\iff$ $e^{tA}\to0$.
> 2. **Espansione:** tutte le soluzioni non nulle tendono all'infinito in norma $\iff$ $\operatorname{Re}\lambda > 0$ per ogni autovalore.
> 3. **Limitatezza:** tutte le soluzioni sono limitate per $t\to+\infty$ $\iff$ $\operatorname{Re}\lambda\le0$ per ogni autovalore, e ogni autovalore con $\operatorname{Re}\lambda = 0$ è **regolare** ($m_a = m_g$).

<details>
<summary>📜 Dimostrazione</summary>

**Sufficienza.** $\abs{t^ke^{\lambda t}} = \abs t^ke^{t\operatorname{Re}\lambda}$: tende a $0$ se $\operatorname{Re}\lambda < 0$, a $\infty$ se $\operatorname{Re}\lambda > 0$ (per $k\ge0$), è limitato se $\operatorname{Re}\lambda = 0$ e $k = 0$, cioè se il blocco è diagonale.

**Necessità.** Se un autovalore $\lambda$ viola la condizione, sia $v$ un suo autovettore: $u(t) = e^{\lambda t}v$ risolve il sistema (in $\C^n$; parte reale e parte immaginaria sono soluzioni reali) e $\abs{u(t)} = e^{t\operatorname{Re}\lambda}\abs v$ non tende a $0$ (caso 1) o non tende a $\infty$ (caso 2). Per il caso 3, se $\operatorname{Re}\lambda = 0$ e $\lambda$ non è regolare esiste una catena $(A - \lambda I)w = v$, e $e^{\lambda t}(w + tv)$ è una soluzione illimitata. $\square$

</details>

> [!THM]
> **Varietà stabile e instabile.** Se il flusso $e^{tA}$ è *iperbolico* (nessun autovalore con parte reale nulla), allora
> $$\R^n = E_s\oplus E_u, \qquad E_s = \bigoplus_{\operatorname{Re}\lambda<0}E_\lambda, \quad E_u = \bigoplus_{\operatorname{Re}\lambda>0}E_\lambda$$
> (prendendo le parti reali). I due sottospazi sono invarianti, $e^{tA}\xi\to0$ per $\xi\in E_s$ e $\abs{e^{tA}\xi}\to\infty$ per $\xi\in E_u\setminus\{0\}$. Inoltre $E_s$ è **esattamente** l'insieme dei dati iniziali la cui soluzione tende a $0$.

> [!TIP]
> **Strategia di attacco:** per trovare un piano di soluzioni che tendono a $0$, prendi l'autovalore complesso $\alpha + i\beta$ con $\alpha < 0$ e un suo autovettore $w$: il piano è $\operatorname{span}\{\operatorname{Re}w, \operatorname{Im}w\}$. Un dato iniziale con una componente non nulla in $E_u$ dà sempre una soluzione che esplode.

## A6. Equazioni lineari del secondo ordine e teoria di Sturm

> [!PREREQ]
> [Spazio delle soluzioni e wronskiano](#_7-spazio-delle-soluzioni-e-wronskiano), [variazione delle costanti](#_9-variazione-delle-costanti).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Per $x'' + p(t)x' + q(t)x = f(t)$: lo spazio delle soluzioni dell'omogenea ha dimensione $2$; una soluzione nota dà la seconda (**riduzione d'ordine**); a coefficienti costanti tutto si legge sul polinomio caratteristico. La teoria di Sturm dice **dove** stanno gli zeri senza risolvere.

> [!THM]
> **Riduzione dell'ordine.** Se $x_1$ è una soluzione mai nulla di $x'' + px' + qx = 0$ su $I$, allora
> $$x_2(t) = x_1(t)\int\frac{e^{-\int p}}{x_1(t)^2}\dd t$$
> è un'altra soluzione, linearmente indipendente da $x_1$.

<details>
<summary>📜 Dimostrazione</summary>

Si cerca $x = v\,x_1$: sostituendo, i termini con $v$ si raccolgono in $v\,(x_1'' + px_1' + qx_1) = 0$, e resta $v''x_1 + v'(2x_1' + px_1) = 0$. È lineare del primo ordine in $w = v'$: $w = \frac{c}{x_1^2}e^{-\int p}$. Se fosse $x_2 = cx_1$, $v$ sarebbe costante e $w = 0$: assurdo, perché $w$ non si annulla mai. $\square$

Esempio: $x'' - \frac1tx' + \frac{1}{t^2}x = 0$ ha $x_1 = t$; con $e^{-\int p} = t$ si trova $x_2 = t\int\frac{\dd t}{t} = t\ln t$.

</details>

> [!THM]
> **Coefficienti costanti e equazioni di Eulero.**
> 1. Per $ax'' + bx' + cx = 0$, con radici $m_1, m_2$ di $am^2 + bm + c = 0$: radici reali distinte danno $c_1e^{m_1t} + c_2e^{m_2t}$; una radice doppia $m$ dà $(c_1 + c_2t)e^{mt}$; radici $\mu\pm i\lambda$ danno $e^{\mu t}(c_1\cos\lambda t + c_2\sin\lambda t)$.
> 2. Per ordine $n$ a coefficienti costanti, una radice $m$ di molteplicità $q$ contribuisce con $e^{mt}, te^{mt}, \dots, t^{q-1}e^{mt}$.
> 3. **Eulero** $at^2x'' + btx' + cx = 0$, $t > 0$: con $t = e^s$ diventa $a\ddot x + (b - a)\dot x + cx = 0$ a coefficienti costanti in $s$. In pratica si cercano soluzioni $t^m$ con $am(m - 1) + bm + c = 0$.

> [!TIP]
> **Strategia di attacco – metodo di somiglianza** per $ax'' + bx' + cx = P(t)e^{\lambda t}$ (o con $\cos$, $\sin$): si cerca $x_p = t^rQ(t)e^{\lambda t}$ con $\deg Q = \deg P$, dove $r$ è la molteplicità di $\lambda$ (o di $i\omega$) come radice del polinomio caratteristico (**risonanza** se $r\ge1$). Esempi: $x'' - x = te^{2t}$ dà $x_p = \big(\frac t3 - \frac49\big)e^{2t}$; $x'' + x = \sin t$ è risonante e si cerca $x_p = t(A\sin t + B\cos t)$.

> [!WARNING]
> **Attenzione (correzione agli appunti) – variazione dei parametri all'ordine $n$.** Le condizioni da imporre sono sulle **somme**: $\sum_iv_i'x_i^{(k)} = 0$ per $k = 0, \dots, n - 2$ e $\sum_iv_i'x_i^{(n-1)} = f$. Non si impone $v_i'x_i^{(k)} = 0$ termine per termine (forzerebbe $v_i' = 0$).

> [!DEF]
> **Soluzione oscillatoria.** Per $x'' + p(t)x = 0$, una soluzione non banale è *oscillatoria* se ha infiniti zeri in ogni semiretta $(T, +\infty)$; l'equazione è *oscillatoria* se ammette almeno una soluzione oscillatoria.

> [!THM]
> **Teorema di separazione di Sturm.** Siano $x_1, x_2$ soluzioni linearmente indipendenti di $x'' + p(t)x = 0$, e $a < b$ due zeri consecutivi di $x_1$. Allora $x_2$ ha **esattamente uno** zero in $(a,b)$. In particolare, se una soluzione oscilla, oscillano tutte.

<details>
<summary>📜 Dimostrazione</summary>

**Niente zeri comuni.** Uno zero comune annullerebbe il wronskiano, e le due soluzioni sarebbero dipendenti. Inoltre gli zeri di una soluzione non banale sono isolati (in uno zero di accumulazione si annullerebbero sia $x$ sia $x'$, e per unicità $x\equiv0$).

**Almeno uno zero.** Se $x_2\ne0$ su $[a,b]$, la funzione $h = x_1/x_2$ è derivabile, con $h(a) = h(b) = 0$. Per Rolle esiste $c$ con $h'(c) = 0$, cioè $x_1'(c)x_2(c) - x_1(c)x_2'(c) = 0$: il wronskiano si annulla in $c$, assurdo.

**Al più uno.** Se $x_2$ avesse due zeri in $(a,b)$, per lo stesso argomento a ruoli scambiati $x_1$ avrebbe uno zero fra di essi, contro la consecutività di $a$ e $b$. $\square$

</details>

> [!THM]
> **Teorema del confronto di Sturm.** Siano $x'' + p(t)x = 0$ e $y'' + q(t)y = 0$ con $p\le q$ su $[a,b]$, non identiche. Se $x$ è non banale con zeri consecutivi $a < b$, ogni soluzione $y$ ha uno zero in $(a,b)$.

<details>
<summary>📜 Dimostrazione</summary>

Basta il caso $y(a) = 0$ (per le altre soluzioni si usa la separazione). Per assurdo $x, y > 0$ su $(a,b)$. Da $yx'' - xy'' + (p - q)xy = 0$ e $(yx' - xy')' = yx'' - xy''$, integrando su $[a,b]$:
$$y(b)\,x'(b) - y(a)\,x'(a) = \int_a^b(q - p)\,xy\dd t .$$
A sinistra: $y(a) = 0$, $y(b)\ge0$ e $x'(b) < 0$ (zero semplice di una funzione positiva prima), quindi il primo membro è $\le0$. A destra l'integrale è $> 0$. Assurdo. $\square$

</details>

> [!TIP]
> **Conseguenze da usare negli esercizi:**
> - Se $p(t)\le0$, nessuna soluzione non banale di $x'' + px = 0$ ha più di uno zero (confronto con $y'' = 0$, che ha la soluzione $y\equiv1$).
> - Se $p(t)\ge k^2 > 0$ per $t\ge T$, ogni soluzione ha uno zero in ogni intervallo di lunghezza $\frac\pi k$ dopo $T$ (confronto con $y = \sin(k(t - c))$).
> - Se $\lim_{t\to\infty}p(t) = a > 0$, l'equazione è oscillatoria.
> - Con $x = y\,e^{-\frac12\int p}$ l'equazione $x'' + px' + qx = 0$ diventa $y'' + \big(q - \frac14p^2 - \frac12p'\big)y = 0$, a cui si applica Sturm.

## A7. Trasformata di Laplace

> [!PREREQ]
> Analisi reale: [convergenza dominata](/analisi-reale/basi-teoria.md#_7-convergenza-dominata). [Coefficienti costanti](#a6-equazioni-lineari-del-secondo-ordine-e-teoria-di-sturm).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** $\mathcal L$ trasforma le derivate in moltiplicazioni per $s$ (più i dati iniziali). Un problema di Cauchy lineare a coefficienti costanti diventa un'equazione **algebrica** in $X(s)$; si risolve, si scompone in fratti semplici e si legge la soluzione dalla tabella.

> [!DEF]
> **Trasformata di Laplace.** Sia $f\colon[0,\infty)\to\R$ continua a tratti e di *ordine esponenziale*: $\abs{f(t)}\le Me^{\alpha t}$ per $t$ grande. Per $s > \alpha$ si pone
> $$\mathcal L\{f\}(s) = F(s) = \int_0^\infty f(t)\,e^{-st}\dd t ,$$
> che converge assolutamente perché $\abs{fe^{-st}}\le Me^{(\alpha - s)t}$.

> [!THM]
> **Regole della trasformata di Laplace.** Con $F = \mathcal L\{f\}$:
> 1. **Derivate:** $\mathcal L\{f'\} = sF - f(0)$, $\ \mathcal L\{f''\} = s^2F - sf(0) - f'(0)$, e in generale $\mathcal L\{f^{(n)}\} = s^nF - \sum_{k=0}^{n-1}s^{n-1-k}f^{(k)}(0)$.
> 2. **Traslazione in $s$:** $\mathcal L\{e^{\alpha t}f(t)\}(s) = F(s - \alpha)$.
> 3. **Ritardo:** per $a\ge0$, $\mathcal L\{H(t - a)f(t - a)\}(s) = e^{-as}F(s)$, con $H$ la funzione di Heaviside.
> 4. **Moltiplicazione per $t^n$:** $\mathcal L\{t^nf(t)\} = (-1)^nF^{(n)}(s)$.
> 5. **Convoluzione:** con $(f*g)(t) = \int_0^tf(t - \tau)g(\tau)\dd\tau$, vale $\mathcal L\{f*g\} = F\cdot G$.
> 6. **Periodiche:** se $f$ ha periodo $p$, $\mathcal L\{f\}(s) = \dfrac{\int_0^pf(t)e^{-st}\dd t}{1 - e^{-ps}}$.

<details>
<summary>📜 Dimostrazione</summary>

**1.** Per parti: $\int_0^rf'e^{-st} = f(r)e^{-sr} - f(0) + s\int_0^rfe^{-st}$, e $\abs{f(r)e^{-sr}}\le Me^{(\alpha - s)r}\to0$. Per $f''$ si applica la regola a $f'$.

**2.** $\int_0^\infty e^{\alpha t}f(t)e^{-st}\dd t = \int_0^\infty f(t)e^{-(s-\alpha)t}\dd t = F(s - \alpha)$.

**3.** Con $\tau = t - a$: $\int_a^\infty f(t - a)e^{-st}\dd t = e^{-as}\int_0^\infty f(\tau)e^{-s\tau}\dd\tau$.

**4.** Si deriva sotto il segno di integrale (dominante $t^ne^{(\alpha - s_0)t}$ per $s\ge s_0 > \alpha$): $F'(s) = -\int tf(t)e^{-st}\dd t$. Si itera.

**5.** Per Fubini sul triangolo $0\le\tau\le t$, con $u = t - \tau$:
$$\int_0^\infty\!\!\int_0^tf(t - \tau)g(\tau)\,e^{-st}\dd\tau\dd t = \int_0^\infty g(\tau)e^{-s\tau}\dd\tau\int_0^\infty f(u)e^{-su}\dd u .$$

**6.** Con $f_0 = f\chi_{[0,p)}$ si ha $f_0(t) = f(t) - H(t - p)f(t - p)$; per la regola 3, $\mathcal L\{f_0\} = (1 - e^{-ps})F$. $\square$

</details>

| $f(t)$ | $F(s)$ |
|---|---|
| $1$ | $\dfrac1s$ |
| $t^n$ | $\dfrac{n!}{s^{n+1}}$ |
| $e^{\alpha t}$ | $\dfrac{1}{s - \alpha}$ |
| $\sin(\omega t)$ | $\dfrac{\omega}{s^2 + \omega^2}$ |
| $\cos(\omega t)$ | $\dfrac{s}{s^2 + \omega^2}$ |
| $\sinh(\omega t)$ | $\dfrac{\omega}{s^2 - \omega^2}$ |
| $\cosh(\omega t)$ | $\dfrac{s}{s^2 - \omega^2}$ |
| $H(t - a)$ | $\dfrac{e^{-as}}{s}$ |
| $\chi_{[a,b)}(t)$ | $\dfrac{e^{-as} - e^{-bs}}{s}$ |
| $\delta(t - c)$ | $e^{-cs}$ |
| $J_0(t)$ | $\dfrac{1}{\sqrt{s^2 + 1}}$ |

> [!WARNING]
> **Attenzione (correzioni agli appunti):** la traslazione è $\mathcal L\{e^{\alpha t}f\}(s) = F(s - \alpha)$: si **sposta l'argomento**, non si moltiplica per $s - \alpha$. E $\mathcal L\{t^n\} = \frac{n!}{s^{n+1}}$ **senza** il segno $(-1)^n$: i due segni di $(-1)^n\frac{\dd^n}{\dd s^n}\frac1s$ si compensano.

> [!THM]
> **Iniettività della trasformata di Laplace (Lerch).** Se $f, g$ sono continue a tratti, di ordine esponenziale, e $\mathcal L\{f\} = \mathcal L\{g\}$ per $s$ grande, allora $f = g$ in tutti i punti di continuità.

**Idea della dimostrazione.** Si riduce a $u = f - g$ con $U(s) = 0$ per $s\ge s_0$. Col cambio $x = e^{-t}$ l'annullarsi di $U$ in $s = s_0 + k + 1$, $k\in\N$, diventa $\int_0^1x^k\,q(x)\dd x = 0$ per ogni $k$, con $q$ continua (dopo aver integrato $u$ una volta). Per il teorema di Weierstrass i polinomi sono densi in $C([0,1])$, quindi $\int_0^1q^2 = 0$ e $q\equiv0$.

> [!NOTE]
> **Delta di Dirac.** $\delta$ è il "limite" di $f_a = \frac1a\chi_{[0,a]}$ per $a\to0^+$: per $\varphi$ continua, $\int f_a\varphi = \frac1a\int_0^a\varphi\to\varphi(0)$. Per questo $\mathcal L\{\delta(t - c)\} = e^{-cs}$ e $(\delta(\cdot - a)*g)(t) = H(t - a)g(t - a)$. Esempio: $x'' + x = \delta(t)$, $x(0) = x'(0) = 0$ dà $(s^2 + 1)X = 1$, cioè $x = \sin t$: la "risposta all'impulso".

> [!TIP]
> **Strategia di attacco (problema di Cauchy con Laplace):**
> 1. Trasforma l'equazione usando la regola delle derivate con i dati iniziali.
> 2. Ricava $X(s)$.
> 3. Scomponi in fratti semplici; completa i quadrati $s^2 + bs + c = (s + b/2)^2 + \dots$ e usa la traslazione in $s$.
> 4. Se compaiono $e^{-as}$, ogni termine è un ritardo: $e^{-as}G(s)\mapsto H(t - a)g(t - a)$.

## A8. Il modello preda-predatore di Lotka–Volterra

> [!PREREQ]
> [Integrali primi](#_13-integrali-primi-e-sistemi-conservativi), [A4](#a4-riccati-forme-esatte-e-fattori-integranti).

> [!DEF]
> **Lotka–Volterra.** Con $x(t)$ le prede, $y(t)$ i predatori e $h, k, a, b > 0$:
> $$x' = hx - axy, \qquad y' = -ky + bxy .$$
> Il termine $-axy$ dice che gli incontri riducono le prede; $+bxy$ che fanno crescere i predatori.

> [!THM]
> **Orbite chiuse di Lotka–Volterra.** Gli equilibri sono $(0,0)$ e $\big(\frac kb, \frac ha\big)$. Nel quadrante $x, y > 0$ la funzione
> $$U(x,y) = bx - k\ln x + ay - h\ln y$$
> è un integrale primo, strettamente convesso, con minimo in $\big(\frac kb, \frac ha\big)$ e che tende a $+\infty$ sul bordo del quadrante e all'infinito. Quindi ogni orbita è una **curva chiusa** attorno all'equilibrio e le soluzioni sono periodiche.

<details>
<summary>📜 Dimostrazione</summary>

Lungo le soluzioni:
$$
\begin{aligned}
\frac{\dd}{\dd t}U &= \Big(b - \frac kx\Big)x' + \Big(a - \frac hy\Big)y' \\
&= (bx - k)(h - ay) + (ay - h)(bx - k) = 0 .
\end{aligned}
$$
L'hessiana è $\operatorname{diag}(k/x^2, h/y^2)$, definita positiva: $U$ è strettamente convessa e $\nabla U = 0$ solo nell'equilibrio. Gli insiemi di livello $\{U = c\}$ con $c$ maggiore del minimo sono curve chiuse e limitate; non contenendo equilibri, l'orbita le percorre periodicamente. $\square$

</details>

> [!THM]
> **Medie di Volterra.** Se $T$ è il periodo di una soluzione,
> $$\frac1T\int_0^Tx(t)\dd t = \frac kb, \qquad \frac1T\int_0^Ty(t)\dd t = \frac ha .$$

<details>
<summary>📜 Dimostrazione</summary>

$\frac{x'}{x} = h - ay$; integrando su un periodo, $\ln x(T) - \ln x(0) = 0 = hT - a\int_0^Ty$. Analogamente $\frac{y'}{y} = -k + bx$ dà $0 = -kT + b\int_0^Tx$. $\square$

</details>

**🎬 In movimento.** Le orbite attorno all'equilibrio $(1,1)$ sono chiuse, perché sono curve di livello dell'integrale primo: prede e predatori oscillano periodicamente, con i predatori in ritardo di fase.

<div class="anim" id="anim-ritratto-fase-2" data-anim="ritratto-fase" data-preset="lv">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!TIP]
> **Intuizione (principio di Volterra):** se si aggiunge una pesca $-\varepsilon x$ e $-\varepsilon y$, le medie diventano $\frac{k + \varepsilon}{b}$ per le prede e $\frac{h - \varepsilon}{a}$ per i predatori: una pesca moderata **favorisce le prede**. È l'osservazione sui pesci dell'Adriatico che diede origine al modello.

✅ **Verifica veloce (Complementi).** Contrazioni per l'unicità, Ascoli–Arzelà per l'esistenza senza unicità. Nelle autonome scalari gli equilibri fanno da barriera e le soluzioni limitate tendono a un equilibrio. Riccati con una soluzione nota diventa Bernoulli; le forme si risolvono col potenziale, o dopo un fattore integrante. Nei sistemi lineari contano le parti reali degli autovalori e, quando sono nulle, la regolarità. Sturm localizza gli zeri senza risolvere. Laplace trasforma i problemi di Cauchy lineari in algebra; Lotka–Volterra ha orbite chiuse grazie a un integrale primo convesso.
