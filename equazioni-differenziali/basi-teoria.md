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

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi sono in [Esercizi simili](/equazioni-differenziali/esami-simili.md).

---

## 1. Problema di Cauchy e forma integrale

> [!PREREQ]
> Analisi: [teorema fondamentale del calcolo integrale](rif:analisi-2/teorema-fondamentale-del-calcolo-integrale). Analisi II: [continuità in più variabili](/analisi-2/basi-teoria.md#_2-limiti-e-continuità).

> [!DEF]
> Sia $\Omega\subseteq\R\times\R^n$ aperto e $f : \Omega\to\R^n$ continua. Una **soluzione** del problema di Cauchy
> $$\vec y\,' = f(t, \vec y), \qquad \vec y(t_0) = \vec y_0$$
> su un intervallo $I\ni t_0$ è una funzione $\vec y\in C^1(I)$ con $(t, \vec y(t))\in\Omega$ e che soddisfa l'equazione per ogni $t\in I$.

> [!THM]
> **Forma integrale.** Una funzione continua $\vec y : I\to\R^n$ è soluzione se e solo se
> $$\vec y(t) = \vec y_0 + \int_{t_0}^tf(s, \vec y(s))\dd s\qquad\text{per ogni}\ t\in I.$$

**Dimostrazione.** Se $\vec y$ è soluzione, si integra l'equazione tra $t_0$ e $t$. Viceversa, se vale l'uguaglianza, l'integranda è continua, quindi per il teorema fondamentale del calcolo $\vec y$ è $C^1$ con $\vec y\,' = f(t, \vec y)$, e $\vec y(t_0) = \vec y_0$. $\square$

> [!NOTE]
> Ogni equazione di ordine $n$, $y^{(n)} = g(t, y, \dots, y^{(n-1)})$, diventa un sistema del primo ordine ponendo $\vec Y = (y, y', \dots, y^{(n-1)})$. Tutta la teoria si fa quindi per i sistemi del primo ordine.

---

## 2. Esistenza e unicità locale

> [!PREREQ]
> [Forma integrale](#_1-problema-di-cauchy-e-forma-integrale), Analisi II: [convergenza uniforme](/analisi-2/basi-teoria.md#_9-convergenza-puntuale-e-uniforme).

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

Sistema lineare: $\vec y\,' = A(t)\vec y + \vec b(t)$, con $A, \vec b$ continue su un intervallo $I$.

> [!THM]
> **Struttura delle soluzioni.**
> 1. Le soluzioni dell'omogeneo $\vec y\,' = A(t)\vec y$ formano uno spazio vettoriale di **dimensione $n$**.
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
> **Strategia di attacco:** riduci $A$ a forma di Jordan (o reale canonica), $A = PJP^{-1}$; calcola $e^{tJ}$ blocco per blocco; poi $e^{tA} = Pe^{tJ}P^{-1}$. Spesso non serve $P^{-1}$: per risolvere $\vec y\,' = A\vec y$ basta scrivere $\vec y = \sum c_i\,(\text{soluzioni dagli autovettori e catene})$ e imporre il dato.

---

## 9. Variazione delle costanti

> [!PREREQ]
> [Matrice fondamentale](#_7-spazio-delle-soluzioni-e-wronskiano), [esponenziale](#_8-esponenziale-di-matrice).

> [!THM]
> **Formula di Duhamel.** Se $\Phi$ è una matrice fondamentale di $\vec y\,' = A(t)\vec y$, la soluzione di $\vec y\,' = A(t)\vec y + \vec b(t)$, $\vec y(t_0) = \vec y_0$ è
> $$\vec y(t) = \Phi(t)\Phi(t_0)^{-1}\vec y_0 + \Phi(t)\int_{t_0}^t\Phi(s)^{-1}\vec b(s)\dd s.$$
> Per $A$ costante: $\displaystyle\vec y(t) = e^{(t-t_0)A}\vec y_0 + \int_{t_0}^te^{(t - s)A}\vec b(s)\dd s$.

**Derivazione.** Si cerca $\vec y = \Phi(t)\vec c(t)$ ("le costanti variano"). Sostituendo: $\Phi'\vec c + \Phi\vec c\,' = A\Phi\vec c + \vec b$, e poiché $\Phi' = A\Phi$ resta $\Phi\vec c\,' = \vec b$, cioè $\vec c\,' = \Phi^{-1}\vec b$. Si integra. $\square$

> [!THM]
> **Caso scalare del secondo ordine.** Per $y'' + p\,y' + q\,y = g(t)$ con $y_1, y_2$ soluzioni indipendenti dell'omogenea e $W = y_1y_2' - y_2y_1'$:
> $$y_p = -y_1\int\frac{y_2\,g}{W}\dd t + y_2\int\frac{y_1\,g}{W}\dd t.$$

> [!TIP]
> **Quando usarla:** quando $g$ non è del tipo "esponenziale per polinomio per seno/coseno" (per esempio $\frac{1}{\cos t}$, $\ln t$, $\frac{e^t}{t}$), il metodo di somiglianza non funziona e serve la variazione delle costanti.

---

## 10. Equilibri e linearizzazione

> [!PREREQ]
> [Esponenziale di matrice](#_8-esponenziale-di-matrice), Analisi II: [differenziabilità e Jacobiana](/analisi-2/basi-teoria.md#_4-differenziale-totale-e-regola-della-catena).

> [!DEF]
> Un sistema è **autonomo** se $\vec y\,' = f(\vec y)$ (non dipende da $t$). Un **equilibrio** è un punto $\vec y^*$ con $f(\vec y^*) = \vec 0$: la funzione costante $\vec y\equiv\vec y^*$ è soluzione. Le **orbite** sono le immagini delle soluzioni nello spazio delle fasi; per l'unicità due orbite non si intersecano.

> [!DEF]
> **Linearizzazione** in $\vec y^*$: $\vec z\,' = J_f(\vec y^*)\,\vec z$, con $\vec z = \vec y - \vec y^*$.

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
> [Equilibri](#_10-equilibri-e-linearizzazione), Analisi II: [regola della catena](/analisi-2/basi-teoria.md#_4-differenziale-totale-e-regola-della-catena).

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

Per $\vec y\,' = A\vec y$ con $A\in\R^{2\times2}$, posti $\tau = \operatorname{tr}A$, $\Delta = \det A$, gli autovalori sono le radici di $\lambda^2 - \tau\lambda + \Delta = 0$.

| Condizione | Autovalori | Tipo | Stabilità |
|---|---|---|---|
| $\Delta < 0$ | reali, segni opposti | **sella** | instabile |
| $\Delta > 0$, $\tau^2 > 4\Delta$ | reali, stesso segno | **nodo** | stabile se $\tau < 0$ |
| $\Delta > 0$, $\tau^2 < 4\Delta$, $\tau\ne0$ | complessi | **fuoco** (spirale) | stabile se $\tau < 0$ |
| $\Delta > 0$, $\tau = 0$ | immaginari puri | **centro** | stabile, non asintoticamente |
| $\Delta > 0$, $\tau^2 = 4\Delta$ | reale doppio | nodo proprio o improprio | stabile se $\tau < 0$ |
| $\Delta = 0$ | uno nullo | retta di equilibri | degenere |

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
> Analisi II: [derivate parziali e Schwarz](/analisi-2/basi-teoria.md#_5-derivate-seconde-schwarz-taylor), Geometria: [segnatura di una forma quadratica](/geometria-1/basi-teoria.md#_6-teorema-di-sylvester-e-segnatura).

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
> [Classificazione](#_14-classificazione-delle-edp-del-secondo-ordine), Analisi II: [serie di Fourier](/analisi-2/basi-teoria.md#_11-serie-di-fourier).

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

**Derivazione.** Cercando $u = X(x)T(t)$: $\frac{T'}{T} = \frac{X''}{X} = -\lambda$. Le condizioni al bordo danno $X = \sin(kx)$ con $\lambda = k^2$, e allora $T = e^{-k^2t}$. Per linearità si sommano i modi e si impone il dato con la [serie di Fourier di soli seni](/analisi-2/basi-teoria.md#_11-serie-di-fourier). $\square$

> [!NOTE]
> **Soluzione fondamentale del calore** su $\R$: $\Phi(x, t) = \dfrac{1}{\sqrt{4\pi t}}e^{-x^2/(4t)}$, e $u = \Phi(\cdot, t) * g$. Il calore ha velocità di propagazione **infinita** e regolarizza istantaneamente il dato; le onde hanno velocità finita $c$ e trasportano le singolarità.

> [!WARNING]
> **Attenzione:** nella separazione delle variabili i modi alti decadono come $e^{-k^2t}$: per $t$ grande domina il primo modo, $u\approx b_1e^{-t}\sin x$. Nelle onde invece i modi non decadono: oscillano come $\cos(kct)$ e $\sin(kct)$.
