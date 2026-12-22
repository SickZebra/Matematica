# 🧱 Analisi II – Basi di teoria

Questa pagina segue **capitolo per capitolo** le dispense del corso: A. Garroni, A. Malusa, *Appunti di Analisi Matematica II* (Sapienza, revisione del 19/12/2023). Stesso ordine, stessa notazione, stessi nomi dei teoremi: accanto a ogni mattoncino trovi il paragrafo corrispondente (📖 §x.y), così puoi passare dal sito alle dispense senza perderti.

La differenza è nel **come**: ogni argomento parte dall'idea, arriva all'enunciato preciso, mostra l'esempio che lo fa capire e la trappola d'esame. Le dimostrazioni sono a scomparsa, da aprire quando ripassi per l'orale.

> [!TIP]
> **Come usare questa pagina dall'iPad:**
> 1. Prima lettura: in ordine, un capitolo per volta. Ogni capitolo si apre con **🎯 In 30 secondi** (il riassunto) e si chiude con **✅ Verifica veloce** (domande da orale con risposta a scomparsa).
> 2. Ripasso per lo scritto: salta alle **Strategie di attacco** e alle **trappole** (riquadri gialli e rossi).
> 3. Ripasso per l'orale: apri i riquadri **📜 Dimostrazione**.
> 4. Allenamento: [🏋️ Esercizi simili](/analisi-2/esami-simili.md). Ripasso lampo: [📄 Formulario](/analisi-2/formulario.md).

## 🗺️ Percorso dei mattoncini

**Capitolo 1 – Curve** (📖 cap. 1)

1. [Curve parametriche, equivalenza e orientazione](#_1-curve-parametriche-equivalenza-e-orientazione)
2. [Curve regolari e versore tangente](#_2-curve-regolari-e-versore-tangente)
3. [Lunghezza di una curva e ascissa curvilinea](#_3-lunghezza-di-una-curva-e-ascissa-curvilinea)
4. [Connessione per archi](#_4-connessione-per-archi)

**Capitolo 2 – Funzioni, limiti e continuità** (📖 cap. 2)

5. [Limiti e continuità in più variabili](#_5-limiti-e-continuità-in-più-variabili)
6. [Insiemi di livello, funzioni vettoriali e complesse](#_6-insiemi-di-livello-funzioni-vettoriali-e-complesse)

**Capitolo 3 – Calcolo differenziale per funzioni scalari** (📖 cap. 3)

7. [Derivate parziali, direzionali e differenziabilità](#_7-derivate-parziali-direzionali-e-differenziabilità)
8. [Formula del gradiente e differenziale totale](#_8-formula-del-gradiente-e-differenziale-totale)
9. [Derivate seconde, Schwarz e Taylor](#_9-derivate-seconde-schwarz-e-taylor)
10. [Massimi e minimi liberi](#_10-massimi-e-minimi-liberi)
11. [Integrali dipendenti da un parametro](#_11-integrali-dipendenti-da-un-parametro)

**Capitolo 4 – Funzioni vettoriali, varietà, estremi vincolati** (📖 cap. 4)

12. [Matrice Jacobiana e funzioni composte](#_12-matrice-jacobiana-e-funzioni-composte)
13. [Invertibilità locale](#_13-invertibilità-locale)
14. [Funzione implicita (Dini)](#_14-funzione-implicita-dini)
15. [Varietà, spazio tangente e spazio normale](#_15-varietà-spazio-tangente-e-spazio-normale)
16. [Moltiplicatori di Lagrange](#_16-moltiplicatori-di-lagrange)

**Capitolo 5 – Derivata complessa e serie di potenze** (📖 cap. 5)

17. [Derivata complessa e Cauchy–Riemann](#_17-derivata-complessa-e-cauchyriemann)
18. [Serie di potenze e funzioni analitiche](#_18-serie-di-potenze-e-funzioni-analitiche)

**Capitolo 6 – Integrali curvilinei e forme differenziali** (📖 cap. 6)

19. [Integrali curvilinei di funzioni](#_19-integrali-curvilinei-di-funzioni)
20. [Forme differenziali, lavoro e forme esatte](#_20-forme-differenziali-lavoro-e-forme-esatte)
21. [Forme chiuse, rotore e omotopia](#_21-forme-chiuse-rotore-e-omotopia)

**Capitolo 7 – Integrali doppi e teoremi nel piano** (📖 cap. 7)

22. [Integrali doppi](#_22-integrali-doppi)
23. [Cambiamento di variabili e simmetrie](#_23-cambiamento-di-variabili-e-simmetrie)
24. [Formule di Gauss–Green, Stokes e divergenza nel piano](#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano)

**Capitolo 8 – Analisi complessa** (📖 cap. 8)

25. [Integrale complesso e indice di avvolgimento](#_25-integrale-complesso-e-indice-di-avvolgimento)
26. [Teorema di Cauchy–Goursat e primitive](#_26-teorema-di-cauchygoursat-e-primitive)
27. [Formula di Cauchy e conseguenze](#_27-formula-di-cauchy-e-conseguenze)
28. [Singolarità isolate e serie di Laurent](#_28-singolarità-isolate-e-serie-di-laurent)
29. [Residui e calcolo di integrali reali](#_29-residui-e-calcolo-di-integrali-reali)

**Capitolo 9 – Superfici e integrali in tre dimensioni** (📖 cap. 9)

30. [Superfici, area e flusso](#_30-superfici-area-e-flusso)
31. [Teorema di Stokes](#_31-teorema-di-stokes)
32. [Integrali tripli e coordinate cilindriche e sferiche](#_32-integrali-tripli-e-coordinate-cilindriche-e-sferiche)
33. [Teorema della divergenza](#_33-teorema-della-divergenza)

**Complementi** (non nelle dispense, ma richiamati da altre materie del sito)

- [A1. Convergenza puntuale e uniforme](#a1-convergenza-puntuale-e-uniforme) · [A2. Serie di funzioni](#a2-serie-di-funzioni-e-criterio-di-weierstrass) · [A3. Serie di Fourier](#a3-serie-di-fourier)
- [A4. Integrali impropri in più variabili](#a4-integrali-impropri-in-più-variabili) · [A5. EDO: esistenza e unicità](#a5-equazioni-differenziali-esistenza-e-unicità) · [A6. Lineari del secondo ordine](#a6-lineari-del-secondo-ordine-a-coefficienti-costanti)

## 🧭 Notazione delle dispense

Usiamo esattamente i simboli del corso, così le formule sono quelle che vedrai a lezione e all'esame.

| Simbolo | Significato |
|---|---|
| $x = (x_1, \dots, x_n)$ | punto di $\R^n$ (senza freccia) |
| $\langle x, y\rangle$, $\norm{x}$ | prodotto scalare e norma euclidea |
| $B_\delta(x_0)$ | palla aperta di centro $x_0$ e raggio $\delta$ |
| $\gamma = [\varphi]$ | curva (classe di parametrizzazioni equivalenti) |
| $f_{x_i}$, $f_v$ | derivata parziale, derivata direzionale ($\norm{v} = 1$) |
| $Df(x_0)$ | gradiente (se $f$ scalare) o matrice Jacobiana (se $f$ vettoriale) |
| $D^2 f(x_0)$ | matrice Hessiana |
| $J_f = \det Df$ | determinante Jacobiano |
| $T_\Sigma(x_0)$ | spazio tangente alla varietà $\Sigma$ |
| $H(E)$ | funzioni olomorfe in $E$ |
| $\omega = \sum_i A_i \dd x_i$ | 1-forma differenziale |
| $\operatorname{curl} F$, $\operatorname{div} F$ | rotore e divergenza |
| $\partial\Omega^+$ | bordo orientato positivamente |
| $\operatorname{Ind}_\gamma(z)$, $\operatorname{Res}[f, z_0]$ | indice di avvolgimento, residuo |
| $\Phi$, $\nu$, $\dd\sigma$ | parametrizzazione di superficie, versore normale, elemento d'area |

## 🔗 Mappa delle implicazioni

La mappa da avere in testa per tutto il calcolo differenziale. Le frecce che **non** valgono sono le domande preferite all'orale.

| Da | Segue? | A | Perché |
|---|---|---|---|
| $f \in C^1$ | ✅ | differenziabile | [differenziale totale](#_8-formula-del-gradiente-e-differenziale-totale) |
| differenziabile | ✅ | continua e derivabile in ogni direzione | [§3.1](#_7-derivate-parziali-direzionali-e-differenziabilità) |
| derivabile (parziali) | ❌ | continua | $\frac{xy}{x^2+y^2}$ |
| tutte le $f_v$ esistono | ❌ | continua | $\frac{x^2y}{x^4+y^2}$ |
| vale $f_v = \langle Df, v\rangle$ | ❌ | differenziabile | [Oss. 3.1.24](#_8-formula-del-gradiente-e-differenziale-totale) |
| $f \in C^2$ | ✅ | $f_{xy} = f_{yx}$ | [Schwarz](#_9-derivate-seconde-schwarz-e-taylor) |
| $\omega$ esatta e $C^1$ | ✅ | chiusa | [Schwarz](#_21-forme-chiuse-rotore-e-omotopia) |
| $\omega$ chiusa | ❌ | esatta | $\frac{-y\dd x + x\dd y}{x^2+y^2}$ |
| chiusa su semplicemente connesso | ✅ | esatta | [omotopia](#_21-forme-chiuse-rotore-e-omotopia) |
| $f$ derivabile in senso complesso | ✅ | Cauchy–Riemann | [§5.1](#_17-derivata-complessa-e-cauchyriemann) |
| olomorfa | ✅ | analitica ($C^\infty$) | [§8.3](#_27-formula-di-cauchy-e-conseguenze) |

---

> [!NOTE]
> **🎯 Capitolo 1 in 30 secondi.** Una curva è una funzione continua $\varphi : I \to \R^n$, ma per il corso la *curva* $\gamma = [\varphi]$ è ciò che resta quando dimentichi la velocità di percorrenza: due parametrizzazioni sono equivalenti se differiscono per un cambio di parametro. Le curve **regolari** ($\varphi' \ne 0$) hanno versore tangente; le curve $C^1$ (anche solo lipschitziane) sono **rettificabili** e la lunghezza è $\int_a^b \norm{\varphi'(t)}\dd t$. Infine la **connessione per archi** è la versione in $\R^n$ dell'"intervallo".

## 1. Curve parametriche, equivalenza e orientazione

📖 Dispense §1.1

> [!PREREQ]
> Analisi I: funzioni continue, funzioni invertibili e monotone su un intervallo.

> [!DEF]
> **Curva parametrica.** Una funzione continua $\varphi : I \to \R^n$, con $I$ intervallo. Il suo **sostegno** è l'immagine $\varphi(I)$.
> - È **chiusa** se $I = [a,b]$ e $\varphi(a) = \varphi(b)$.
> - È **semplice** se $\varphi$ è iniettiva (a parte, eventualmente, $\varphi(a) = \varphi(b)$).

> [!DEF]
> **Curve equivalenti** (📖 Def. 1.1.9). $\varphi : I \to \R^n$ e $\psi : J \to \R^n$ sono equivalenti se esiste $\theta : J \to I$ **continua, biiettiva** (quindi strettamente monotona) con
> $$\psi = \varphi \circ \theta.$$
> Una **curva** $\gamma = [\varphi]$ è una classe di equivalenza. Le due parametrizzazioni hanno la **stessa orientazione** se $\theta$ è crescente: le classi con orientazione fissata sono le **curve orientate**.

> [!TIP]
> **Intuizione:** $\varphi$ è il *film* del moto, $\gamma$ è la *traccia lasciata sulla sabbia* con la freccia del verso. Cambiare parametro vuol dire guardare lo stesso film più veloce o più lento; invertire l'orientazione vuol dire guardarlo all'indietro.

**Esempio (ellisse).** $\varphi(t) = (a\cos t,\ b\sin t)$, $t \in [0, 2\pi]$, è chiusa e semplice, percorsa in verso antiorario. $\psi(s) = (a\cos s,\ -b\sin s)$ ha lo stesso sostegno ma verso opposto: $\psi = \varphi \circ \theta$ con $\theta(s) = 2\pi - s$, decrescente.

> [!WARNING]
> **Attenzione:** il sostegno non basta a individuare la curva. $\varphi(t) = (\cos t, \sin t)$ su $[0, 2\pi]$ e su $[0, 4\pi]$ hanno lo stesso sostegno, ma la seconda gira **due volte**: non sono equivalenti (nessuna biiezione le collega) e infatti avranno lunghezza e integrali diversi.

---

## 2. Curve regolari e versore tangente

📖 Dispense §1.2

> [!PREREQ]
> [Curve parametriche](#_1-curve-parametriche-equivalenza-e-orientazione), Analisi I: derivata.

La derivata di un vettore si fa componente per componente: $\varphi'(t) = (\varphi_1'(t), \dots, \varphi_n'(t))$. Valgono le regole che ti aspetti, in particolare
$$\frac{\dd}{\dd t}\langle\varphi, \psi\rangle = \langle\varphi', \psi\rangle + \langle\varphi, \psi'\rangle.$$

> [!THM]
> **Vettori a norma costante** (📖 Oss. 1.2.3). Se $\norm{\varphi(t)}$ è costante, allora $\varphi'(t) \perp \varphi(t)$ per ogni $t$.

<details>
<summary>📜 Dimostrazione</summary>

Derivando $\langle\varphi(t), \varphi(t)\rangle = c$ si ottiene $2\langle\varphi'(t), \varphi(t)\rangle = 0$. $\square$

</details>

> [!DEF]
> **Curva regolare** (📖 Def. 1.2.4). $\gamma$ è regolare se ha una parametrizzazione $\varphi \in C^1(I, \R^n)$ con $\varphi'(t) \ne 0$ in ogni punto interno di $I$. Il **versore tangente** è
> $$T(t) = \frac{\varphi'(t)}{\norm{\varphi'(t)}}.$$
> Una curva è **regolare a tratti** se è il concatenamento di un numero finito di curve regolari.

Cambiando parametrizzazione (equivalente, $C^1$) il versore tangente resta lo stesso se l'orientazione è la stessa, e cambia segno se è opposta.

**Esempio (grafici).** Se $f \in C^1([a,b])$, la curva $\varphi(t) = (t, f(t))$ è sempre regolare, perché $\varphi'(t) = (1, f'(t)) \ne 0$.

> [!WARNING]
> **Attenzione:** derivabile non vuol dire regolare. $\varphi(t) = (t^3, t^2)$ è $C^\infty$ ma $\varphi'(0) = (0, 0)$: il sostegno è la cuspide $y = \abs{x}^{2/3}$, che in $(0,0)$ non ha retta tangente. Una curva liscia come funzione può avere un sostegno con uno spigolo.

---

## 3. Lunghezza di una curva e ascissa curvilinea

📖 Dispense §1.3

> [!PREREQ]
> [Curve regolari](#_2-curve-regolari-e-versore-tangente), Analisi I: integrale di Riemann, teorema di Lagrange.

> [!DEF]
> **Lunghezza** (📖 Def. 1.3.3). Per una partizione $a = t_0 < t_1 < \dots < t_N = b$ la poligonale inscritta ha lunghezza $\sum_k \norm{\varphi(t_k) - \varphi(t_{k-1})}$. La lunghezza di $\gamma$ è
> $$L(\gamma) = \sup_{\text{partizioni}} \sum_{k=1}^{N}\norm{\varphi(t_k) - \varphi(t_{k-1})}.$$
> $\gamma$ è **rettificabile** se $L(\gamma) < +\infty$.

> [!THM]
> **Rettificabilità** (📖 Teor. 1.3.5 e 1.3.6).
> 1. Se $\varphi$ è lipschitziana di costante $M$, allora $L(\gamma) \le M(b - a)$.
> 2. Se $\varphi \in C^1([a,b], \R^n)$, allora $\gamma$ è rettificabile e
> $$L(\gamma) = \int_a^b \norm{\varphi'(t)}\dd t.$$

<details>
<summary>📜 Dimostrazione (idea del punto 2)</summary>

**Disuguaglianza $\le$.** Per ogni partizione, usando la disuguaglianza triangolare integrale $\norm{\int\psi} \le \int\norm{\psi}$ (📖 Prop. 1.3.2):
$$
\begin{aligned}
\norm{\varphi(t_k) - \varphi(t_{k-1})}
&= \Big\| \int_{t_{k-1}}^{t_k}\varphi'(t)\dd t \Big\| \\
&\le \int_{t_{k-1}}^{t_k}\norm{\varphi'(t)}\dd t .
\end{aligned}
$$
Sommando su $k$, ogni poligonale è lunga al più $\int_a^b\norm{\varphi'}$, e quindi anche il sup.

**Disuguaglianza $\ge$.** $\varphi'$ è uniformemente continua su $[a,b]$ (Heine–Cantor): su una partizione abbastanza fine $\varphi'$ è quasi costante in ogni intervallino, e lì $\norm{\varphi(t_k) - \varphi(t_{k-1})}$ è quasi uguale a $\norm{\varphi'(t_k)}(t_k - t_{k-1})$. La somma delle poligonali approssima quindi una somma di Riemann di $\norm{\varphi'}$. $\square$

</details>

> [!DEF]
> **Ascissa curvilinea.** Se $\gamma$ è regolare, $s(t) = \int_a^t\norm{\varphi'(\tau)}\dd\tau$ è strettamente crescente e $C^1$. Riparametrizzando con $s$ si ottiene la **parametrizzazione d'arco**, che percorre la curva a velocità $1$: $\norm{\tfrac{\dd}{\dd s}\varphi} = 1$.

**Esempio (elica).** $\varphi(t) = (\cos t, \sin t, t)$, $t \in [0, 2\pi]$. Si ha $\varphi'(t) = (-\sin t, \cos t, 1)$, quindi $\norm{\varphi'(t)} = \sqrt2$ e
$$L = \int_0^{2\pi}\sqrt2\dd t = 2\sqrt2\,\pi.$$

**Esempio (grafico).** Per $\varphi(t) = (t, f(t))$ la formula diventa $L = \int_a^b\sqrt{1 + f'(t)^2}\dd t$.

> [!WARNING]
> **Attenzione:** la lunghezza dipende dalla curva, non dal sostegno: la circonferenza percorsa due volte ha lunghezza $4\pi$, non $2\pi$. Ed esistono curve continue **non** rettificabili (per esempio il grafico di $t\sin(1/t)$ vicino a $0$): la sola continuità non basta.


> [!NOTE]
> **Curvatura** (📖 Foglio 1, Es. 10). Se $\varphi$ è $C^2$ e parametrizzata con l'ascissa curvilinea, $T(s)$ ha norma $1$, quindi $T'(s) \perp T(s)$ (vettori a norma costante). Detto $N(s)$ il versore ottenuto ruotando $T(s)$ di $\pi/2$ in senso orario, esiste un unico $\kappa(s)$ con $T'(s) = -\kappa(s)N(s)$: la **curvatura**. Una retta ha $\kappa = 0$; una circonferenza di raggio $R$ percorsa in senso antiorario, $\varphi(s) = R(\cos\frac sR, \sin\frac sR)$, ha $T' = -\frac1R(\cos\frac sR, \sin\frac sR)$ e $\abs{\kappa} = \frac1R$. Più la curva gira stretta, più la curvatura è grande.

---

## 4. Connessione per archi

📖 Dispense §1.5 (le curve in $\C$ del §1.4 sono riprese nel [capitolo 8](#_25-integrale-complesso-e-indice-di-avvolgimento))

> [!PREREQ]
> [Curve parametriche](#_1-curve-parametriche-equivalenza-e-orientazione), Analisi I: teorema dei valori intermedi.

> [!DEF]
> $E \subseteq \R^n$ è **connesso per archi** se per ogni coppia di punti $x, y \in E$ esiste una curva con sostegno in $E$ che li congiunge. Un aperto connesso per archi si chiama **dominio** (o aperto connesso).

Ogni insieme **convesso** è connesso per archi (basta il segmento $t \mapsto (1-t)x + ty$), e così ogni insieme **stellato**.

> [!THM]
> **Valori intermedi in $\R^n$** (📖 Teor. 1.5.5 e Cor. 1.5.6). Se $E$ è connesso per archi e $f : E \to \R$ è continua, allora $f(E)$ è un intervallo: $f$ assume tutti i valori compresi tra due valori assunti.

<details>
<summary>📜 Dimostrazione</summary>

Siano $f(x) < c < f(y)$. Presa una curva $\varphi : [a,b] \to E$ da $x$ a $y$, la funzione reale $g = f \circ \varphi$ è continua su $[a,b]$ con $g(a) < c < g(b)$: per il teorema dei valori intermedi di Analisi I esiste $t$ con $g(t) = c$, cioè $f(\varphi(t)) = c$. $\square$

</details>

> [!THM]
> **Componenti connesse** (📖 Teor. 1.5.7). Ogni aperto $A \subseteq \R^n$ è unione disgiunta, al più numerabile, di aperti connessi (le sue componenti connesse).

> [!TIP]
> **Strategia di attacco:** per mostrare che un insieme **non** è connesso basta una funzione continua che vi assume due valori ma non un valore intermedio. Per esempio $\{xy > 0\}$ non è connesso: la funzione $x$ è positiva nel primo quadrante, negativa nel terzo e non si annulla mai sull'insieme.

### ✅ Verifica veloce – Capitolo 1

<details>
<summary>1. Due parametrizzazioni con lo stesso sostegno definiscono la stessa curva?</summary>

No. Serve un cambio di parametro continuo e biiettivo che le collega. La circonferenza percorsa una volta e quella percorsa due volte hanno lo stesso sostegno, ma lunghezze diverse ($2\pi$ e $4\pi$).

</details>

<details>
<summary>2. Perché nella definizione di curva regolare si chiede che la derivata non si annulli?</summary>

Perché altrimenti il versore tangente $\varphi'/\norm{\varphi'}$ non è definito e il sostegno può avere una cuspide, come per $(t^3, t^2)$ in $t = 0$.

</details>

<details>
<summary>3. Una curva solo continua ha sempre lunghezza finita?</summary>

No. Le curve lipschitziane e quelle $C^1$ sì (📖 Teor. 1.3.5–1.3.6), ma ci sono curve continue non rettificabili, come il grafico di $t\sin(1/t)$ vicino all'origine.

</details>

---

> [!NOTE]
> **🎯 Capitolo 2 in 30 secondi.** In $\R^n$ ci si avvicina a $x_0$ lungo infinite curve. Il **teorema ponte** dice che il limite esiste se e solo se esiste, uguale, lungo **tutte** le curve: quindi due curve con limiti diversi dimostrano la non esistenza, ma per l'esistenza serve una **stima uniforme** (tipicamente in polari). Gli **insiemi di livello** sono le "curve di livello" della carta topografica di $f$. Funzioni vettoriali e complesse si studiano componente per componente.

## 5. Limiti e continuità in più variabili

📖 Dispense §2.1–2.2

> [!PREREQ]
> Analisi I: limiti e successioni. [Curve](#_1-curve-parametriche-equivalenza-e-orientazione).

**Topologia minima.** $B_\delta(x_0) = \{x : \norm{x - x_0} < \delta\}$. Un insieme $\Omega$ è **aperto** se ogni suo punto ha una palla contenuta in $\Omega$; **chiuso** se il complementare è aperto (equivalentemente: contiene i limiti delle sue successioni convergenti); **limitato** se sta in una palla; **compatto** se è chiuso e limitato (Heine–Borel). Insiemi della forma $\{g < c\}$ con $g$ continua sono aperti, $\{g \le c\}$ e $\{g = c\}$ sono chiusi.

> [!THM]
> **Weierstrass.** Una funzione continua su un compatto non vuoto ha massimo e minimo assoluti.

> [!DEF]
> **Limite** (📖 Def. 2.1.1). Sia $x_0$ di accumulazione per $\Omega$. Si scrive $\lim_{x\to x_0} f(x) = \ell$ se per ogni $\varepsilon > 0$ esiste $\delta > 0$ tale che
> $$x \in \Omega,\ 0 < \norm{x - x_0} < \delta \implies \abs{f(x) - \ell} < \varepsilon.$$
> $f$ è **continua** in $x_0 \in \Omega$ se $\lim_{x\to x_0} f(x) = f(x_0)$.

> [!THM]
> **Teorema ponte sulle curve** (📖 Teor. 2.1.3). $\lim_{x\to x_0} f(x) = \ell$ se e solo se, per ogni curva continua $\varphi$ con $\varphi(t_0) = x_0$ e $\varphi(t) \ne x_0$ per $t \ne t_0$, si ha
> $$\lim_{t\to t_0} f(\varphi(t)) = \ell.$$

È il teorema che giustifica i due metodi pratici:

> [!TIP]
> **Strategia di attacco** (limite in $(0,0)$ per $f$ di due variabili):
> 1. **Sospetto di non esistenza:** prova le rette $y = mx$, poi le curve $y = x^2$, $y = kx^\alpha$ adattate al denominatore. Due limiti diversi chiudono l'esercizio.
> 2. **Sospetto di esistenza:** passa in polari $x = \rho\cos\theta$, $y = \rho\sin\theta$ e cerca $g(\rho) \to 0$ con
> $$\abs{f(\rho\cos\theta, \rho\sin\theta) - \ell} \le g(\rho) \quad \text{per ogni } \theta.$$
> 3. Alternativa al punto 2: maggiorazioni come $\abs{xy} \le \tfrac12(x^2 + y^2)$ e $\abs{x} \le \norm{(x,y)}$.

**Esempio (esiste).** $f(x,y) = \dfrac{x^2y}{x^2 + y^2}$. In polari $f = \rho\cos^2\theta\sin\theta$, quindi $\abs{f} \le \rho \to 0$ uniformemente in $\theta$: il limite è $0$.

**Esempio (non esiste).** $f(x,y) = \dfrac{xy}{x^2 + y^2}$. Lungo $y = mx$ vale $\dfrac{m}{1 + m^2}$, che dipende da $m$.

**🎬 In movimento.** Il punto si avvicina all'origine lungo una retta di angolo $\theta$ o lungo una parabola $y = kx^2$. Per $\frac{xy}{x^2+y^2}$ il valore limite cambia con $\theta$ (vale $\frac12\sin 2\theta$), quindi il limite non esiste; per $\frac{x^2y}{x^4+y^2}$ tutte le rette danno $0$ ma la parabola $y = x^2$ dà $\frac12$; per $\frac{x^2y}{x^2+y^2}$ ogni cammino dà $0$, e infatti $\abs{f} \le \abs{y}$.

<div class="anim" id="anim-limite-direzioni" data-anim="limite-direzioni" data-preset="a">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** le rette non bastano. Per $h(x,y) = \dfrac{x^2y}{x^4 + y^2}$ il limite lungo ogni retta per l'origine è $0$, ma lungo $y = x^2$ vale $\tfrac12$. In polari: $h = \dfrac{\rho\cos^2\theta\sin\theta}{\rho^2\cos^4\theta + \sin^2\theta}$, e per $\theta$ vicino a $0$ il denominatore è piccolo: la maggiorazione **non** è uniforme in $\theta$. Il teorema ponte chiede *tutte* le curve, non solo le rette.

---

## 6. Insiemi di livello, funzioni vettoriali e complesse

📖 Dispense §2.2–2.4

> [!PREREQ]
> [Limiti in più variabili](#_5-limiti-e-continuità-in-più-variabili).

> [!DEF]
> - **Grafico** di $f : \Omega \subseteq \R^n \to \R$: $\{(x, f(x)) : x \in \Omega\} \subseteq \R^{n+1}$.
> - **Restrizione a una curva:** $t \mapsto f(\varphi(t))$. Geometricamente è il profilo del grafico "sopra" la curva.
> - **Insieme di livello** $\alpha$: $\{x \in \Omega : f(x) = \alpha\}$. Per $n = 2$ sono le linee di livello di una carta topografica.

> [!TIP]
> **Intuizione:** per capire il grafico di $f(x,y)$ disegna i livelli. Per $x^2 + y^2$ sono circonferenze (paraboloide), per $x^2 - y^2$ sono iperboli e le due rette $y = \pm x$ al livello $0$ (sella), per $ax + by$ sono rette parallele (piano). Dove i livelli sono fitti, $f$ cresce in fretta.

> [!DEF]
> **Limiti all'infinito** (📖 Def. 2.2.26). $\lim_{\norm{x}\to+\infty} f(x) = \ell$ se per ogni $\varepsilon > 0$ esiste $R$ tale che $\norm{x} > R$ implica $\abs{f(x) - \ell} < \varepsilon$. Si studia in polari con $\rho \to +\infty$, sempre con stime uniformi in $\theta$.

> [!THM]
> **Funzioni vettoriali** (📖 Prop. 2.3.2). $f = (f_1, \dots, f_m)$ ha limite $\ell = (\ell_1, \dots, \ell_m)$ se e solo se ogni componente $f_i$ ha limite $\ell_i$. Lo stesso vale per la continuità.

<details>
<summary>📜 Dimostrazione</summary>

Segue da $\abs{f_i(x) - \ell_i} \le \norm{f(x) - \ell} \le \sum_{j=1}^m\abs{f_j(x) - \ell_j}$: la prima disuguaglianza dà "$\Rightarrow$", la seconda "$\Leftarrow$". $\square$

</details>

**Funzioni complesse.** Identificando $\C$ con $\R^2$ ($z = x + iy$), una $f : E \subseteq \C \to \C$ si scrive
$$f(x + iy) = u(x,y) + i\,v(x,y),$$
con $u = \operatorname{Re} f$ e $v = \operatorname{Im} f$ funzioni reali di due variabili. La **forma polare** $z = \rho e^{i\theta}$ rende facili potenze e radici: $z^n = \rho^n e^{in\theta}$, e le radici $n$-esime di $w = r e^{i\alpha}$ sono
$$z_k = r^{1/n}e^{i(\alpha + 2k\pi)/n}, \qquad k = 0, \dots, n-1.$$

**Esempio.** Per $f(z) = z^2$: $(x + iy)^2 = x^2 - y^2 + 2ixy$, quindi $u = x^2 - y^2$ e $v = 2xy$.

### ✅ Verifica veloce – Capitolo 2

<details>
<summary>1. Se il limite di f lungo tutte le rette per l'origine vale 0, il limite esiste?</summary>

No: il teorema ponte richiede tutte le curve. Il controesempio è $x^2y/(x^4 + y^2)$, che lungo $y = x^2$ vale $\tfrac12$.

</details>

<details>
<summary>2. In polari ho una stima che tende a zero per ogni angolo fissato, ma contiene la tangente dell'angolo. Basta?</summary>

No. Se la stima è $\abs{f} \le \rho\abs{\tan\theta}$, il fattore $\abs{\tan\theta}$ non è limitato (esplode per $\theta \to \pi/2$): la maggiorazione deve essere una $g(\rho) \to 0$ **indipendente** da $\theta$.

</details>

<details>
<summary>3. Che forma hanno le linee di livello di una funzione con un punto di sella?</summary>

Vicino alla sella i livelli sono simili a iperboli, e il livello della sella è formato da due curve che si incrociano (per $x^2 - y^2$, le rette $y = \pm x$).

</details>

---

> [!NOTE]
> **🎯 Capitolo 3 in 30 secondi.** In più variabili le derivate parziali **non** bastano a dare una buona teoria: neanche la continuità è garantita. La nozione giusta è la **differenziabilità** ($f$ approssimata da un piano con errore $o(\norm{h})$), che dà continuità, derivate direzionali e la **formula del gradiente** $f_v = \langle Df, v\rangle$. Il modo pratico per averla è il **differenziale totale**: $C^1 \Rightarrow$ differenziabile. Al secondo ordine: Schwarz, Taylor, e il segno degli autovalori della Hessiana per classificare i punti critici.

## 7. Derivate parziali, direzionali e differenziabilità

📖 Dispense §3.1

> [!PREREQ]
> [Limiti in più variabili](#_5-limiti-e-continuità-in-più-variabili), Analisi I: derivata e sviluppo $f(x_0 + h) = f(x_0) + f'(x_0)h + o(h)$.

> [!DEF]
> Sia $\Omega \subseteq \R^n$ aperto, $x_0 \in \Omega$, $v \in \R^n$ con $\norm{v} = 1$.
> - **Derivata direzionale** (📖 Def. 3.1.6): $\displaystyle f_v(x_0) = \lim_{t\to0}\frac{f(x_0 + tv) - f(x_0)}{t}$.
> - **Derivata parziale** (📖 Def. 3.1.1): $f_{x_i}(x_0) = f_{e_i}(x_0)$, cioè si deriva in $x_i$ tenendo ferme le altre variabili.
> - $f$ è **derivabile** in $x_0$ se esistono tutte le $f_{x_i}(x_0)$; il **gradiente** è $Df(x_0) = (f_{x_1}(x_0), \dots, f_{x_n}(x_0))$.

> [!WARNING]
> **Attenzione:** derivabile non implica continua. $f(x,y) = \dfrac{xy}{x^2 + y^2}$ (con $f(0,0) = 0$) ha $f_x(0,0) = f_y(0,0) = 0$, perché $f$ è nulla sugli assi, ma non è continua in $(0,0)$. Anche l'esistenza di **tutte** le derivate direzionali non basta: $\dfrac{x^2y}{x^4 + y^2}$ le ha tutte in $(0,0)$ ma non è continua (📖 Oss. 3.1.9).

> [!DEF]
> **Differenziabilità** (📖 Def. 3.1.10). $f$ è differenziabile in $x_0$ se esiste $v \in \R^n$ tale che
> $$f(x_0 + h) = f(x_0) + \langle v, h\rangle + o(\norm{h}) \quad (h \to 0),$$
> cioè $\displaystyle\lim_{h\to0}\frac{f(x_0 + h) - f(x_0) - \langle v, h\rangle}{\norm{h}} = 0$.

> [!TIP]
> **Intuizione:** differenziabile vuol dire che, zoomando sul grafico vicino a $(x_0, f(x_0))$, si vede un **piano** (iperpiano tangente), esattamente come in Analisi I si vedeva una retta.

> [!THM]
> **Conseguenze della differenziabilità** (📖 Teor. 3.1.12 e 3.1.13). Se $f$ è differenziabile in $x_0$, allora:
> 1. $f$ è derivabile in $x_0$ e $v = Df(x_0)$;
> 2. $f$ è continua in $x_0$.
>
> Il piano tangente al grafico è $x_{n+1} = f(x_0) + \langle Df(x_0), x - x_0\rangle$.

<details>
<summary>📜 Dimostrazione</summary>

1. Prendi $h = te_i$ nella definizione: $f(x_0 + te_i) - f(x_0) = t\,v_i + o(t)$. Dividendo per $t$ e mandando $t \to 0$ si ottiene $f_{x_i}(x_0) = v_i$.

2. $\abs{f(x_0 + h) - f(x_0)} \le \norm{v}\norm{h} + o(\norm{h})$ per Cauchy–Schwarz, e il secondo membro tende a $0$. $\square$

</details>

> [!TIP]
> **Strategia di attacco** (differenziabilità in un punto sospetto, di solito l'origine):
> 1. Controlla la continuità. Se manca, non è differenziabile.
> 2. Calcola $f_x(0,0)$ e $f_y(0,0)$ **con la definizione** (rapporto incrementale).
> 3. Studia
> $$\lim_{(h,k)\to(0,0)}\frac{f(h,k) - f(0,0) - f_x h - f_y k}{\sqrt{h^2 + k^2}}.$$
> Se vale $0$ è differenziabile, altrimenti no.

---

## 8. Formula del gradiente e differenziale totale

📖 Dispense §3.1

> [!PREREQ]
> [Differenziabilità](#_7-derivate-parziali-direzionali-e-differenziabilità), [curve regolari](#_2-curve-regolari-e-versore-tangente), Analisi I: teorema di Lagrange.

> [!THM]
> **Derivabilità delle restrizioni** (📖 Teor. 3.1.14). Se $\varphi$ è derivabile in $t_0$ e $f$ è differenziabile in $x_0 = \varphi(t_0)$, allora
> $$\frac{\dd}{\dd t}f(\varphi(t))\Big|_{t=t_0} = \langle Df(x_0), \varphi'(t_0)\rangle.$$

> [!THM]
> **Formula del gradiente** (📖 Teor. 3.1.17). Se $f$ è differenziabile in $x_0$, allora esistono tutte le derivate direzionali e
> $$f_v(x_0) = \langle Df(x_0), v\rangle.$$

È la restrizione alla retta $\varphi(t) = x_0 + tv$. Conseguenze geometriche, da Cauchy–Schwarz $\abs{\langle Df, v\rangle} \le \norm{Df}$:
- $Df(x_0)$ è la direzione di **massima crescita**, e la pendenza massima vale $\norm{Df(x_0)}$;
- $Df(x_0)$ è **ortogonale agli insiemi di livello**: lungo una curva di livello $f(\varphi(t)) = c$, quindi $\langle Df, \varphi'\rangle = 0$.

**🎬 In movimento.** Trascina $P$ e guarda la freccia blu $\nabla f(P)$: è sempre perpendicolare alla curva di livello che passa per $P$. Mentre la direzione $v$ ruota, il segmento verde è la proiezione del gradiente su $v$, cioè $f_v(P) = \langle \nabla f(P), v\rangle$: massimo quando $v$ è parallelo al gradiente, nullo quando $v$ è tangente alla curva di livello.

<div class="anim" id="anim-gradiente" data-anim="gradiente" data-preset="ell">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** la formula del gradiente può valere senza che $f$ sia differenziabile (📖 Oss. 3.1.24). Non è un test di differenziabilità: lo è solo al contrario (se fallisce, $f$ non è differenziabile).

> [!THM]
> **Teorema del differenziale totale** (📖 Teor. 3.1.25). Se $f$ ha derivate parziali in $B_\delta(x_0)$ continue in $x_0$, allora $f$ è differenziabile in $x_0$. In particolare
> $$f \in C^1(\Omega) \implies f \text{ differenziabile in ogni punto di } \Omega.$$

<details>
<summary>📜 Dimostrazione (caso n = 2)</summary>

Sia $h = (h_1, h_2)$ piccolo. Si passa da $x_0 = (a,b)$ a $x_0 + h$ in due mosse parallele agli assi:
$$
\begin{aligned}
f(a + h_1, b + h_2) - f(a,b)
&= \big[f(a + h_1, b + h_2) - f(a, b + h_2)\big] \\
&\quad + \big[f(a, b + h_2) - f(a,b)\big].
\end{aligned}
$$
Per Lagrange in una variabile, applicato a ciascuna parentesi, esistono $\xi$ tra $a$ e $a + h_1$ ed $\eta$ tra $b$ e $b + h_2$ con
$$
\begin{aligned}
f(x_0 + h) - f(x_0)
&= f_x(\xi, b + h_2)\,h_1 \\
&\quad + f_y(a, \eta)\,h_2 .
\end{aligned}
$$
Sottraendo $\langle Df(x_0), h\rangle$ e dividendo per $\norm{h}$, con $\abs{h_i} \le \norm{h}$:
$$
\begin{aligned}
\frac{\abs{f(x_0 + h) - f(x_0) - \langle Df(x_0), h\rangle}}{\norm{h}}
&\le \abs{f_x(\xi, b + h_2) - f_x(a,b)} \\
&\quad + \abs{f_y(a,\eta) - f_y(a,b)} .
\end{aligned}
$$
Per $h \to 0$ i punti $(\xi, b + h_2)$ e $(a, \eta)$ tendono a $(a,b)$ e, per la continuità delle derivate parziali in $x_0$, il secondo membro tende a $0$. $\square$

</details>

> [!THM]
> **Lagrange in più variabili** (📖 Teor. 3.1.31 e Prop. 3.1.32). Se $f$ è differenziabile in un aperto $\Omega$ e il segmento $[x, y]$ sta in $\Omega$, esiste $z$ sul segmento con
> $$f(y) - f(x) = \langle Df(z), y - x\rangle.$$
> Di conseguenza, se $\Omega$ è **convesso** e $\norm{Df} \le M$ su $\Omega$, allora $f$ è lipschitziana: $\abs{f(y) - f(x)} \le M\norm{y - x}$.

<details>
<summary>📜 Dimostrazione</summary>

Applica il Lagrange di Analisi I a $g(t) = f(x + t(y - x))$ su $[0,1]$: $g(1) - g(0) = g'(\tau)$, e per la [derivata delle restrizioni](#_8-formula-del-gradiente-e-differenziale-totale) $g'(\tau) = \langle Df(z), y - x\rangle$ con $z = x + \tau(y - x)$. La stima di Lipschitz segue da Cauchy–Schwarz. $\square$

</details>

> [!THM]
> **Gradiente nullo** (📖 Teor. 3.1.34). Se $\Omega$ è aperto e **connesso** e $Df = 0$ in $\Omega$, allora $f$ è costante.

> [!WARNING]
> **Attenzione:** servono le ipotesi geometriche. Su un aperto non connesso (due dischi disgiunti) $Df = 0$ non dà costante; su un aperto non convesso un gradiente limitato non dà sempre Lipschitz con la stessa costante (📖 Oss. 3.1.33).

---

## 9. Derivate seconde, Schwarz e Taylor

📖 Dispense §3.2

> [!PREREQ]
> [Differenziale totale](#_8-formula-del-gradiente-e-differenziale-totale), Analisi I: formula di Taylor.

> [!DEF]
> La **matrice Hessiana** è $D^2 f(x_0) = \big(f_{x_ix_j}(x_0)\big)_{i,j}$, con $f_{x_ix_j} = (f_{x_i})_{x_j}$.

> [!THM]
> **Schwarz** (📖 Teor. 3.2.4). Se $f_{x_ix_j}$ e $f_{x_jx_i}$ esistono in un intorno di $x_0$ e sono continue in $x_0$, allora $f_{x_ix_j}(x_0) = f_{x_jx_i}(x_0)$. In particolare se $f \in C^2(\Omega)$ la Hessiana è **simmetrica**.

<details>
<summary>📜 Idea della dimostrazione</summary>

Si guarda la "differenza seconda mista"
$$\Delta(h) = f(a + h, b + h) - f(a + h, b) - f(a, b + h) + f(a,b).$$
Applicando Lagrange due volte prima in $x$ e poi in $y$ si ottiene $\Delta(h) = f_{xy}(\xi_1, \eta_1)h^2$; nell'ordine opposto $\Delta(h) = f_{yx}(\xi_2, \eta_2)h^2$. Dividendo per $h^2$ e mandando $h \to 0$, la continuità delle derivate miste in $(a,b)$ dà l'uguaglianza. $\square$

</details>

> [!WARNING]
> **Attenzione:** senza continuità le miste possono differire. Per $f(x,y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$, $f(0,0) = 0$, si trova $f_{xy}(0,0) = -1$ e $f_{yx}(0,0) = 1$.

> [!DEF]
> **Laplaciano e funzioni armoniche** (📖 Def. 3.2.5). $\Delta f = f_{x_1x_1} + \dots + f_{x_nx_n}$. $f$ è **armonica** se $\Delta f = 0$. Esempi: $x^2 - y^2$, $e^x\cos y$, $\ln(x^2 + y^2)$ fuori dall'origine. Le ritroveremo come parti reali delle [funzioni olomorfe](#_17-derivata-complessa-e-cauchyriemann).

> [!THM]
> **Taylor al secondo ordine** (📖 Teor. 3.2.10 e 3.2.11). Sia $f \in C^2(\Omega)$.
> - *Resto di Lagrange:* se il segmento $[x_0, x_0 + h]$ sta in $\Omega$, esiste $z$ sul segmento con
> $$f(x_0 + h) = f(x_0) + \langle Df(x_0), h\rangle + \tfrac12\langle D^2 f(z)h, h\rangle .$$
> - *Resto di Peano:*
> $$f(x_0 + h) = f(x_0) + \langle Df(x_0), h\rangle + \tfrac12\langle D^2 f(x_0)h, h\rangle + o(\norm{h}^2).$$

<details>
<summary>📜 Dimostrazione (resto di Lagrange)</summary>

Sia $g(t) = f(x_0 + th)$. Per la derivata delle restrizioni applicata due volte (📖 Prop. 3.2.9):
$$g'(t) = \langle Df(x_0 + th), h\rangle, \qquad g''(t) = \langle D^2 f(x_0 + th)h, h\rangle .$$
Il Taylor di Analisi I con resto di Lagrange per $g$ su $[0,1]$ dà $g(1) = g(0) + g'(0) + \tfrac12 g''(\tau)$, che è la tesi con $z = x_0 + \tau h$. Peano segue dalla continuità di $D^2 f$ in $x_0$. $\square$

</details>

In due variabili, con $h = (h, k)$, la forma quadratica è $\tfrac12\big(f_{xx}h^2 + 2f_{xy}hk + f_{yy}k^2\big)$.


### Le prime equazioni alle derivate parziali

📖 Foglio 4 del corso. Con le derivate seconde si possono già "risolvere a mano" alcune equazioni famose.

| Equazione | Soluzioni | Perché |
|---|---|---|
| $f_y = 0$ su $\R^2$ | $f(x,y) = a(x)$ | in $y$ la funzione è costante su ogni retta verticale |
| $f_{xy} = 0$ su $\R^2$ | $f = a(x) + b(y)$ | $f_x$ non dipende da $y$; integra in $x$ |
| $f_x = f_y$ su $\R^2$ | $f = a(x + y)$ | $f$ è costante lungo le rette $x + y = c$ |
| onde $u_{tt} = c^2u_{xx}$ | $u = F(x + ct) + G(x - ct)$ | due onde che viaggiano a velocità $\pm c$ |
| calore $u_t = u_{xx}$ | per esempio $u = \frac{1}{\sqrt t}e^{-(x - m)^2/(4t)}$ | una "campana" che si allarga col tempo |

<details>
<summary>📜 Verifica per l'equazione delle onde e per f_x = f_y</summary>

**Onde.** Con la catena, $u_t = cF'(x + ct) - cG'(x - ct)$ e $u_{tt} = c^2F'' + c^2G''$; invece $u_{xx} = F'' + G''$. Quindi $u_{tt} = c^2u_{xx}$.

**$f_x = f_y$.** Cambiando variabili $p = x + y$, $q = x - y$, cioè $f(x,y) = h(x + y, x - y)$, si ha $f_x = h_p + h_q$ e $f_y = h_p - h_q$. L'equazione diventa $h_q = 0$: $h$ dipende solo da $p$, quindi $f = a(x + y)$. $\square$

</details>

---

## 10. Massimi e minimi liberi

📖 Dispense §3.3

> [!PREREQ]
> [Taylor](#_9-derivate-seconde-schwarz-e-taylor), algebra lineare: autovalori di una matrice simmetrica.

> [!THM]
> <!-- rif: alias = Fermat, teorema di Fermat -->
> **Fermat in $\R^n$** (📖 Teor. 3.3.2). Se $x_0$ è interno ad $\Omega$, punto di massimo o minimo relativo, e $f$ è derivabile in $x_0$, allora $Df(x_0) = 0$ ($x_0$ è **punto critico**).

<details>
<summary>📜 Dimostrazione</summary>

Per ogni $i$, la funzione di una variabile $t \mapsto f(x_0 + te_i)$ ha un estremo relativo in $t = 0$, quindi la sua derivata, che è $f_{x_i}(x_0)$, si annulla per il Fermat di Analisi I. $\square$

</details>

> [!THM]
> **Classificazione con la Hessiana** (📖 Prop. 3.3.3 e Teor. 3.3.9). Sia $f \in C^2(\Omega)$ e $x_0$ critico.
> - $D^2 f(x_0)$ **definita positiva** (autovalori tutti $> 0$) $\Rightarrow$ minimo relativo stretto.
> - $D^2 f(x_0)$ **definita negativa** (autovalori tutti $< 0$) $\Rightarrow$ massimo relativo stretto.
> - $D^2 f(x_0)$ **indefinita** (autovalori di segno opposto) $\Rightarrow$ **sella**.
> - Condizione necessaria: in un minimo $D^2 f(x_0)$ è semidefinita positiva, in un massimo semidefinita negativa.

<details>
<summary>📜 Dimostrazione (caso definita positiva)</summary>

Sia $\lambda_{\min} > 0$ il più piccolo autovalore: $\langle D^2 f(x_0)h, h\rangle \ge \lambda_{\min}\norm{h}^2$ (📖 Teor. 3.3.7). Taylor con Peano dà
$$
\begin{aligned}
f(x_0 + h) - f(x_0)
&= \tfrac12\langle D^2 f(x_0)h, h\rangle + o(\norm{h}^2) \\
&\ge \norm{h}^2\Big(\tfrac{\lambda_{\min}}{2} + \tfrac{o(\norm{h}^2)}{\norm{h}^2}\Big),
\end{aligned}
$$
che è $> 0$ per $0 < \norm{h}$ abbastanza piccolo. $\square$

</details>

> [!THM]
> **Minori di nord-ovest** (📖 Teor. 3.3.10). Una matrice simmetrica è definita positiva se e solo se tutti i minori principali di nord-ovest $\det A_1, \det A_2, \dots, \det A_n$ sono $> 0$. È definita negativa se e solo se hanno segni alterni a partire da $\det A_1 < 0$.

> [!THM]
> **Il test in due variabili** (📖 Teor. 3.3.12). Se $Df(x_0, y_0) = 0$:
>
> | $\det D^2 f$ | $f_{xx}$ | Conclusione |
> |---|---|---|
> | $> 0$ | $> 0$ | minimo relativo |
> | $> 0$ | $< 0$ | massimo relativo |
> | $< 0$ | qualsiasi | sella |
> | $= 0$ | qualsiasi | il test non decide |

> [!TIP]
> **Strategia di attacco quando il test non decide** ($\det D^2 f = 0$):
> 1. studia il segno di $f(x) - f(x_0)$ vicino a $x_0$ (spesso si fattorizza);
> 2. restringi $f$ a rette o curve per $x_0$: se trovi una restrizione con un massimo e una con un minimo, è una sella;
> 3. per **max e min assoluti su un compatto** (Weierstrass): punti critici interni, poi il bordo (parametrizzato o con [Lagrange](#_16-moltiplicatori-di-lagrange)), poi confronta i valori.

**Esempio.** $f(x,y) = x^3 - 3x + y^2$. $Df = (3x^2 - 3,\ 2y) = 0$ dà $(\pm1, 0)$. $D^2 f = \begin{pmatrix} 6x & 0 \\ 0 & 2\end{pmatrix}$: in $(1,0)$ il determinante è $12 > 0$ con $f_{xx} = 6 > 0$, minimo; in $(-1,0)$ è $-12 < 0$, sella.

**🎬 In movimento.** Le curve di livello della forma quadratica $q(h) = \langle H h, h\rangle$ che approssima $f(x_0 + h) - f(x_0)$ in un punto critico. Con $\det H > 0$ sono ellissi (minimo o massimo), con $\det H < 0$ iperboli (sella); a $\det H = 0$ il test non decide.

<div class="anim" id="anim-hessiana" data-anim="hessiana">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 11. Integrali dipendenti da un parametro

📖 Dispense §3.4

> [!PREREQ]
> [Differenziale totale](#_8-formula-del-gradiente-e-differenziale-totale), Analisi I: teorema fondamentale del calcolo, Heine–Cantor.

> [!THM]
> **Continuità e derivazione sotto il segno di integrale** (📖 Prop. 3.4.1). Sia $f$ continua su $\Omega \times \R$ e
> $$F(x) = \int_a^b f(x, t)\dd t .$$
> Allora $F$ è continua. Se anche le $f_{x_i}$ sono continue su $\Omega \times \R$, allora $F \in C^1(\Omega)$ e
> $$F_{x_i}(x) = \int_a^b f_{x_i}(x, t)\dd t .$$

> [!THM]
> **Estremi variabili** (📖 Prop. 3.4.2). Nelle stesse ipotesi, $F(x, a, b) = \int_a^b f(x,t)\dd t$ è $C^1$ e
> $$F_a = -f(x, a), \qquad F_b = f(x, b).$$
> Con la regola della catena, per estremi $\alpha(x)$ e $\beta(x)$ di classe $C^1$ (formula di Leibniz, $n = 1$):
> $$
> \begin{aligned}
> \frac{\dd}{\dd x}\int_{\alpha(x)}^{\beta(x)} f(x,t)\dd t
> &= \int_{\alpha(x)}^{\beta(x)} f_x(x,t)\dd t \\
> &\quad + f(x, \beta(x))\,\beta'(x) \\
> &\quad - f(x, \alpha(x))\,\alpha'(x).
> \end{aligned}
> $$

<details>
<summary>📜 Idea della dimostrazione</summary>

Per la continuità: su un compatto $\overline{B_R(x_0)} \times [a,b]$ la $f$ è uniformemente continua (Heine–Cantor), quindi $\abs{F(x) - F(x_0)} \le \int_a^b\abs{f(x,t) - f(x_0,t)}\dd t \le \varepsilon(b - a)$ per $x$ vicino a $x_0$. Per la derivata si scrive il rapporto incrementale con Lagrange in $x_i$ e si usa la stessa uniforme continuità, ora di $f_{x_i}$. $\square$

</details>

**Esempio (il trucco di Feynman).** Calcoliamo $I(\alpha) = \displaystyle\int_0^1\frac{t^\alpha - 1}{\ln t}\dd t$ per $\alpha > -1$. Derivando sotto il segno:
$$
\begin{aligned}
I'(\alpha) &= \int_0^1\frac{t^\alpha\ln t}{\ln t}\dd t \\
&= \int_0^1 t^\alpha\dd t \\
&= \frac{1}{\alpha + 1}.
\end{aligned}
$$
Poiché $I(0) = 0$, si ottiene $I(\alpha) = \ln(1 + \alpha)$.

> [!WARNING]
> **Attenzione:** le proposizioni del corso sono su un intervallo **limitato** $[a,b]$. L'esempio qui sopra richiede un piccolo controllo in più in $t = 0$ e $t = 1$, dove l'integranda va estesa per continuità ($t^\alpha \ln t$ e $(t^\alpha - 1)/\ln t$ sono limitate per $\alpha > 0$; per $-1 < \alpha \le 0$ servono le versioni per integrali impropri). All'esame, se l'intervallo non è limitato, dichiara la verifica che fai.

### ✅ Verifica veloce – Capitolo 3

<details>
<summary>1. Quali sono, in ordine di forza, le implicazioni tra C1, differenziabile, derivabile e continua?</summary>

$C^1 \Rightarrow$ differenziabile $\Rightarrow$ (continua e derivabile, con tutte le derivate direzionali). Nessuna freccia si inverte, e "derivabile" non implica "continua".

</details>

<details>
<summary>2. In che direzione cresce più rapidamente f, e quanto vale la pendenza?</summary>

Nella direzione di $Df(x_0)/\norm{Df(x_0)}$, con pendenza $\norm{Df(x_0)}$: segue dalla formula del gradiente e da Cauchy–Schwarz.

</details>

<details>
<summary>3. Hessiana con determinante zero in un punto critico: cosa fai?</summary>

Il test non decide. Si studia direttamente il segno di $f - f(x_0)$, oppure si restringe $f$ a curve opportune per cercare una sella.

</details>

<details>
<summary>4. Perché la Hessiana di una funzione C2 ha autovalori reali?</summary>

Per Schwarz è simmetrica, e il teorema spettrale dice che una matrice reale simmetrica è diagonalizzabile con autovalori reali in una base ortonormale.

</details>

---

> [!NOTE]
> **🎯 Capitolo 4 in 30 secondi.** Per $f : \R^n \to \R^m$ il gradiente diventa la **matrice Jacobiana** $Df$ ($m \times n$), e la catena diventa un prodotto di matrici. Se $\det Df(x_0) \ne 0$, $f$ è **localmente invertibile**; se $\det D_y f \ne 0$, l'equazione $f(x,y) = 0$ si risolve **localmente** in $y = g(x)$ (Dini). Gli insiemi $\{g = 0\}$ con $Dg$ di rango massimo sono **varietà**, con spazio tangente $\ker Dg$. Gli estremi di $f$ su una varietà soddisfano $Df = \sum\lambda_j Dg_j$: i **moltiplicatori di Lagrange**.

## 12. Matrice Jacobiana e funzioni composte

📖 Dispense §4.1

> [!PREREQ]
> [Differenziabilità](#_7-derivate-parziali-direzionali-e-differenziabilità), algebra lineare: prodotto di matrici, determinante.

> [!DEF]
> Per $f = (f_1, \dots, f_m) : \Omega \subseteq \R^n \to \R^m$ la **matrice Jacobiana** (📖 Def. 4.1.1) è la matrice $m \times n$ che ha per righe i gradienti delle componenti:
> $$Df(x_0) = \begin{pmatrix} Df_1(x_0) \\ \vdots \\ Df_m(x_0)\end{pmatrix} = \Big(\frac{\partial f_i}{\partial x_j}(x_0)\Big)_{i,j}.$$
> $f$ è **differenziabile** se $f(x_0 + h) = f(x_0) + Df(x_0)h + o(\norm{h})$, cioè se lo sono tutte le componenti. Per $m = n$ il **Jacobiano** è $J_f = \det Df$ (📖 Def. 4.1.11).

> [!THM]
> **Differenziabilità delle composte** (📖 Teor. 4.1.5). Se $g$ è differenziabile in $x_0$ e $f$ in $g(x_0)$, allora $f \circ g$ è differenziabile in $x_0$ e
> $$D(f \circ g)(x_0) = Df(g(x_0))\,Dg(x_0).$$

In coordinate: $\dfrac{\partial (f\circ g)_i}{\partial x_j} = \sum_k \dfrac{\partial f_i}{\partial y_k}\,\dfrac{\partial g_k}{\partial x_j}$ ("somma su tutte le strade che portano da $x_j$ a $f_i$").

**Esempio (coordinate polari, 📖 Es. 4.1.6).** $\Phi(\rho, \theta) = (\rho\cos\theta, \rho\sin\theta)$ ha
$$D\Phi = \begin{pmatrix}\cos\theta & -\rho\sin\theta \\ \sin\theta & \rho\cos\theta\end{pmatrix}, \qquad J_\Phi = \rho .$$
Se $u(\rho, \theta) = f(\rho\cos\theta, \rho\sin\theta)$, la catena dà $u_\rho = f_x\cos\theta + f_y\sin\theta$ e $u_\theta = -f_x\rho\sin\theta + f_y\rho\cos\theta$.

> [!WARNING]
> **Attenzione:** il teorema di Lagrange **non** vale in forma di uguaglianza per funzioni vettoriali: $\varphi(t) = (\cos t, \sin t)$ ha $\varphi(2\pi) - \varphi(0) = 0$ ma $\varphi'(t) \ne 0$ per ogni $t$. Vale solo la stima (📖 Lemma 4.1.9)
> $$\norm{f(y) - f(x)} \le \sup_{z\in[x,y]}\norm{Df(z)}\,\norm{y - x}.$$

---

## 13. Invertibilità locale

📖 Dispense §4.2

> [!PREREQ]
> [Jacobiana e composte](#_12-matrice-jacobiana-e-funzioni-composte), Analisi I: una funzione con derivata non nulla è localmente invertibile.

> [!DEF]
> **Diffeomorfismo** (📖 Def. 4.2.2). $f : A \to B$ (aperti di $\R^n$) è un diffeomorfismo se è biiettiva, di classe $C^1$, con inversa di classe $C^1$.

> [!THM]
> **Invertibilità locale** (📖 Teor. 4.2.4). Sia $f \in C^1(\Omega, \R^n)$ con $\det Df(x_0) \ne 0$. Allora esistono un intorno aperto $U$ di $x_0$ e un intorno aperto $V$ di $f(x_0)$ tali che $f : U \to V$ è un diffeomorfismo, e
> $$D(f^{-1})(f(x)) = \big(Df(x)\big)^{-1}.$$

<details>
<summary>📜 Idea della dimostrazione</summary>

Si vuole risolvere $f(x) = y$ per $y$ vicino a $y_0 = f(x_0)$. Posto $A = Df(x_0)$, le soluzioni sono i punti fissi di
$$T_y(x) = x - A^{-1}\big(f(x) - y\big).$$
Siccome $DT_y(x) = I - A^{-1}Df(x)$ è piccola vicino a $x_0$ (per continuità di $Df$), $T_y$ è una **contrazione** su una palla chiusa attorno a $x_0$, e per il teorema delle contrazioni ha un unico punto fisso $x = f^{-1}(y)$. La formula per la derivata dell'inversa segue derivando $f(f^{-1}(y)) = y$ con la catena. $\square$

</details>

> [!THM]
> **Conseguenze.**
> - *Mappa aperta* (📖 Cor. 4.2.5): se $\det Df \ne 0$ in tutto $\Omega$, $f$ manda aperti in aperti.
> - *Hadamard–Caccioppoli* (📖 Teor. 4.2.6): se $f \in C^1(\R^n, \R^n)$ ha $\det Df \ne 0$ ovunque e $\norm{f(x)} \to +\infty$ per $\norm{x} \to +\infty$, allora $f$ è un diffeomorfismo **globale** di $\R^n$ in sé.

> [!WARNING]
> **Attenzione:** locale non vuol dire globale. $f(x,y) = (e^x\cos y,\ e^x\sin y)$ ha $J_f = e^{2x} \ne 0$ ovunque, ma non è iniettiva ($f(x, y + 2\pi) = f(x,y)$). Non contraddice Hadamard–Caccioppoli: $f$ non diverge all'infinito (resta limitata per $x \to -\infty$).

---

## 14. Funzione implicita (Dini)

📖 Dispense §4.2

> [!PREREQ]
> [Invertibilità locale](#_13-invertibilità-locale), [formula del gradiente](#_8-formula-del-gradiente-e-differenziale-totale).

> [!THM]
> <!-- rif: alias = Dini, teorema del Dini, funzione implicita -->
> **Dini, caso $n = m = 1$** (📖 Teor. 4.2.8). Sia $f \in C^1(\Omega)$, $\Omega \subseteq \R^2$ aperto, con
> 1. $f(x_0, y_0) = 0$;
> 2. $f_y(x_0, y_0) \ne 0$.
>
> Allora esistono $\delta, \sigma > 0$ e un'unica $g : I_\delta(x_0) \to I_\sigma(y_0)$ di classe $C^1$ tale che, nel rettangolo $I_\delta(x_0) \times I_\sigma(y_0)$,
> $$f(x,y) = 0 \iff y = g(x).$$
> Inoltre
> $$g'(x) = -\frac{f_x(x, g(x))}{f_y(x, g(x))}.$$

<details>
<summary>📜 Dimostrazione</summary>

Sia $f_y(x_0, y_0) > 0$. Per la permanenza del segno $f_y > 0$ in un rettangolo $[x_0 - \delta_0, x_0 + \delta_0] \times [y_0 - \sigma, y_0 + \sigma]$.

**Esistenza e unicità.** Per ogni $x$ fissato, $y \mapsto f(x,y)$ è strettamente crescente. Poiché $f(x_0, y_0) = 0$, si ha $f(x_0, y_0 - \sigma) < 0 < f(x_0, y_0 + \sigma)$. Per continuità esiste $\delta \le \delta_0$ tale che, per $\abs{x - x_0} < \delta$,
$$f(x, y_0 - \sigma) < 0 < f(x, y_0 + \sigma).$$
Per i valori intermedi esiste uno zero $y = g(x)$ in $I_\sigma(y_0)$, unico per la stretta monotonia.

**Derivata.** Se $g$ è $C^1$, derivando $f(x, g(x)) = 0$ con la catena si ha $f_x + f_y\,g' = 0$, da cui la formula. (Il fatto che $g$ sia continua e poi $C^1$ si dimostra con Lagrange sul rapporto incrementale: 📖 dimostrazione del Teor. 4.2.8.) $\square$

</details>

> [!TIP]
> **Intuizione:** l'ipotesi $f_y \ne 0$ dice che la retta tangente alla curva di livello $\{f = 0\}$ non è verticale ($Df$ non è orizzontale), e quindi localmente la curva è un grafico sopra l'asse $x$. Se invece $f_x \ne 0$ si esplicita $x = h(y)$.

**Sviluppo di $g$ fino al secondo ordine.** Derivando ancora $f_x + f_y g' = 0$ (📖 Oss. 4.2.9, "bootstrap"):
$$g''(x_0) = -\frac{f_{xx} + 2f_{xy}g'(x_0) + f_{yy}g'(x_0)^2}{f_y}\Big|_{(x_0,y_0)} .$$
Il segno di $g''$ dice se la curva di livello è convessa o concava vicino a $x_0$.

> [!THM]
> **Dini, caso generale** (📖 Teor. 4.2.13). Sia $f \in C^1(\Omega, \R^m)$, $\Omega \subseteq \R^n \times \R^m$, con $f(x_0, y_0) = 0$ e
> $$\det D_y f(x_0, y_0) \ne 0,$$
> dove $D_y f$ è la matrice $m \times m$ delle derivate rispetto alle variabili $y$. Allora vicino a $(x_0, y_0)$ si ha $f(x,y) = 0 \iff y = g(x)$ con $g \in C^1$, e
> $$Dg(x) = -\big(D_y f\big)^{-1}D_x f .$$

> [!WARNING]
> **Attenzione:** se $f_y(x_0, y_0) = 0$ Dini non si applica, ma la conclusione **può** valere lo stesso o no. $f(x,y) = y^3 - x$ ha $f_y(0,0) = 0$ eppure $y = x^{1/3}$ è una funzione (solo non derivabile in $0$); $f(x,y) = y^2 - x$ invece non si esplicita in $y$ vicino a $(0,0)$.

**🎬 In movimento.** Il punto $P$ scorre sulla curva $F=0$: dove $\partial_y F(P)\neq 0$ compare il rettangolo in cui la curva è il grafico di una $y=g(x)$, con pendenza $g'(x_0)=-\frac{\partial_x F}{\partial_y F}$. Dove la tangente diventa verticale il rettangolo si chiude.

<div class="anim" id="anim-implicita" data-anim="implicita" data-preset="cer">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 15. Varietà, spazio tangente e spazio normale

📖 Dispense §4.3

> [!PREREQ]
> [Dini](#_14-funzione-implicita-dini), algebra lineare: rango, nucleo, complemento ortogonale.

> [!DEF]
> **$k$-varietà differenziabile** (📖 Def. 4.3.2). Sia $U \subseteq \R^n$ aperto e $g \in C^1(U, \R^{n-k})$ con $Dg$ di **rango $n - k$** in ogni punto di
> $$\Sigma = \{x \in U : g(x) = 0\}.$$
> Allora $\Sigma$ è una $k$-varietà: $n - k$ equazioni "indipendenti" lasciano $k$ gradi di libertà. Per $n = 3$: una equazione dà una superficie ($k = 2$), due equazioni una curva ($k = 1$).

Per Dini (📖 Oss. 4.3.4) una $k$-varietà è, localmente, il **grafico** di una funzione di $k$ variabili ("varietà grafico", 📖 Def. 4.3.1).

> [!DEF]
> **Spazio tangente** (📖 Def. 4.3.8). $T_\Sigma(x_0)$ è l'insieme dei vettori velocità $\varphi'(0)$ delle curve $\varphi \in C^1((-\delta,\delta), \Sigma)$ con $\varphi(0) = x_0$.
> **Spazio normale** (📖 Def. 4.3.10): $N_\Sigma(x_0) = T_\Sigma(x_0)^\perp$.

> [!THM]
> **Calcolo pratico** (📖 Prop. 4.3.9). Se $\Sigma = \{g = 0\}$ con $Dg$ di rango $n - k$:
> $$T_\Sigma(x_0) = \ker Dg(x_0), \qquad N_\Sigma(x_0) = \operatorname{span}\{Dg_1(x_0), \dots, Dg_{n-k}(x_0)\}.$$
> Quindi $\dim T_\Sigma = k$ e $\dim N_\Sigma = n - k$.

<details>
<summary>📜 Dimostrazione dell'inclusione più importante</summary>

Se $\varphi$ è una curva in $\Sigma$ con $\varphi(0) = x_0$, allora $g_j(\varphi(t)) = 0$ per ogni $t$. Derivando in $t = 0$ con la [derivata delle restrizioni](#_8-formula-del-gradiente-e-differenziale-totale): $\langle Dg_j(x_0), \varphi'(0)\rangle = 0$. Quindi $T_\Sigma(x_0) \subseteq \ker Dg(x_0)$. Per Dini $T_\Sigma(x_0)$ ha dimensione $k$, come $\ker Dg(x_0)$ per il teorema del rango: i due spazi coincidono. $\square$

</details>

**Esempio.** La sfera $\Sigma = \{x^2 + y^2 + z^2 - 1 = 0\}$: $Dg = (2x, 2y, 2z) \ne 0$ su $\Sigma$, quindi è una $2$-varietà. In $x_0 = (0,0,1)$: $N_\Sigma = \operatorname{span}\{(0,0,1)\}$ e $T_\Sigma = \{h : h_3 = 0\}$, il piano orizzontale.

> [!WARNING]
> **Attenzione:** l'ipotesi sul rango non è un dettaglio. Il cono $\{x^2 + y^2 - z^2 = 0\}$ ha $Dg = 0$ nel vertice, e lì non è una varietà: non c'è un piano tangente.

---

## 16. Moltiplicatori di Lagrange

📖 Dispense §4.4

> [!PREREQ]
> [Spazio tangente e normale](#_15-varietà-spazio-tangente-e-spazio-normale), [Fermat](#_10-massimi-e-minimi-liberi).

> [!THM]
> **Moltiplicatori di Lagrange** (📖 Teor. 4.4.3). Sia $\Sigma = \{g = 0\}$ una $k$-varietà, con $g \in C^1(U, \R^{n-k})$ e $Dg$ di rango $n - k$ su $\Sigma$. Se $x_0 \in \Sigma$ è di massimo o minimo vincolato per $f \in C^1$, esiste $\Lambda = (\lambda_1, \dots, \lambda_{n-k})$ con
> $$Df(x_0) = \lambda_1 Dg_1(x_0) + \dots + \lambda_{n-k}Dg_{n-k}(x_0).$$

<details>
<summary>📜 Dimostrazione</summary>

Sia $h \in T_\Sigma(x_0)$ e $\varphi$ una curva in $\Sigma$ con $\varphi(0) = x_0$, $\varphi'(0) = h$. La funzione $t \mapsto f(\varphi(t))$ ha un estremo in $t = 0$, quindi per Fermat e la derivata delle restrizioni
$$0 = \langle Df(\varphi(0)), \varphi'(0)\rangle = \langle Df(x_0), h\rangle .$$
Dunque $Df(x_0) \perp T_\Sigma(x_0)$, cioè $Df(x_0) \in N_\Sigma(x_0) = \operatorname{span}\{Dg_j(x_0)\}$. $\square$

</details>

> [!TIP]
> **Intuizione:** in un estremo vincolato non puoi crescere muovendoti **lungo** il vincolo, quindi il gradiente di $f$ non ha componente tangente: è normale, cioè combinazione dei gradienti dei vincoli. In due variabili: la curva di livello di $f$ è **tangente** al vincolo.

> [!TIP]
> **Strategia di attacco** (max e min di $f$ su un vincolo compatto):
> 1. Verifica che il vincolo sia una varietà ($Dg$ di rango massimo); i punti dove non lo è vanno controllati **a parte**.
> 2. Risolvi il sistema $Df = \sum\lambda_j Dg_j$, $g = 0$ (spesso conviene eliminare i $\lambda$ facendo rapporti o usando la simmetria).
> 3. Calcola $f$ nei candidati: per Weierstrass il più grande è il massimo, il più piccolo il minimo.
> 4. Se il vincolo è una curva facile, prova anche a **parametrizzarla**: diventa un problema in una variabile e controlli il risultato.

**Esempio.** Max e min di $f(x,y) = xy$ su $x^2 + y^2 = 1$. Il sistema $(y, x) = \lambda(2x, 2y)$ dà $y = 2\lambda x$, $x = 2\lambda y$, quindi $x = 4\lambda^2 x$. Se $x = 0$ allora $y = 0$, fuori dal vincolo; dunque $\lambda = \pm\tfrac12$ e $y = \pm x$. I candidati sono $\big(\pm\tfrac{1}{\sqrt2}, \pm\tfrac{1}{\sqrt2}\big)$: massimo $\tfrac12$ (segni concordi), minimo $-\tfrac12$ (segni discordi). Controllo con $x = \cos t$, $y = \sin t$: $f = \tfrac12\sin 2t \in [-\tfrac12, \tfrac12]$. ✓

**🎬 In movimento.** È l'esempio appena svolto: il punto percorre il vincolo $x^2 + y^2 = 1$ e si ferma nei punti in cui $\nabla f$ e $\nabla g$ sono paralleli. Proprio lì la curva di livello di $f$ (in viola scuro) è tangente al cerchio, e nel grafico in basso $\varphi \mapsto f(\cos\varphi, \sin\varphi)$ ha un massimo o un minimo.

<div class="anim" id="anim-lagrange" data-anim="lagrange" data-preset="xy">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

### ✅ Verifica veloce – Capitolo 4

<details>
<summary>1. Che dimensioni ha la Jacobiana di una funzione da R3 a R2?</summary>

$2 \times 3$: una riga per ogni componente (il suo gradiente), una colonna per ogni variabile.

</details>

<details>
<summary>2. Jacobiano diverso da zero ovunque implica funzione iniettiva?</summary>

No, solo localmente. Il controesempio è $(e^x\cos y, e^x\sin y)$, periodica in $y$. Per un risultato globale serve un'ipotesi in più, come in Hadamard–Caccioppoli.

</details>

<details>
<summary>3. Come trovi la retta tangente alla curva f(x,y) = 0 in un punto senza esplicitarla?</summary>

È la retta ortogonale a $Df(x_0, y_0)$: $f_x(x_0,y_0)(x - x_0) + f_y(x_0,y_0)(y - y_0) = 0$, perché lo spazio tangente è il nucleo di $Df$.

</details>

<details>
<summary>4. Perché nei moltiplicatori di Lagrange serve l'ipotesi sul rango?</summary>

Perché serve per dire che lo spazio normale è generato dai $Dg_j$. Dove il rango cade il vincolo può non essere una varietà, e un estremo può non soddisfare il sistema: quei punti vanno aggiunti ai candidati a mano.

</details>

---

> [!NOTE]
> **🎯 Capitolo 5 in 30 secondi.** La derivata complessa $f'(z_0) = \lim_{h\to0}\frac{f(z_0 + h) - f(z_0)}{h}$, con $h \in \C$, è **molto** più esigente della differenziabilità in $\R^2$: equivale a differenziabilità **più** le equazioni di **Cauchy–Riemann** $u_x = v_y$, $u_y = -v_x$. Le funzioni derivabili in un aperto sono le **olomorfe**. Le serie di potenze sono olomorfe nel loro disco di convergenza e si derivano termine a termine; le funzioni che localmente sono serie di potenze sono le **analitiche**, e sono rigidissime (prolungamento analitico).

## 17. Derivata complessa e Cauchy–Riemann

📖 Dispense §5.1

> [!PREREQ]
> [Funzioni complesse](#_6-insiemi-di-livello-funzioni-vettoriali-e-complesse), [differenziabilità](#_7-derivate-parziali-direzionali-e-differenziabilità).

> [!DEF]
> **Derivata complessa** (📖 Def. 5.1.1). $f : E \subseteq \C \to \C$ è derivabile in $z_0$ (interno) se esiste
> $$f'(z_0) = \lim_{h\to0,\ h\in\C}\frac{f(z_0 + h) - f(z_0)}{h}.$$
> $f$ è **olomorfa** in un aperto $E$ (📖 Def. 5.1.9) se è derivabile in ogni punto; si scrive $f \in H(E)$. Una funzione olomorfa su tutto $\C$ si dice **intera**.

Valgono le regole di Analisi I (somma, prodotto, quoziente, composizione): polinomi, $e^z$, $\sin z$, $\cos z$ sono intere, le funzioni razionali sono olomorfe fuori dagli zeri del denominatore.

> [!THM]
> **Equazioni di Cauchy–Riemann** (📖 Teor. 5.1.6). $f = u + iv$ è derivabile in $z_0 = x_0 + iy_0$ se e solo se $(u,v)$ è differenziabile in $(x_0, y_0)$ e
> $$u_x = v_y, \qquad u_y = -v_x \quad \text{in } (x_0, y_0).$$
> In tal caso $f'(z_0) = u_x + iv_x = v_y - iu_y$.

<details>
<summary>📜 Dimostrazione (necessità)</summary>

Se il limite esiste, esiste lungo ogni direzione. Con $h = t$ reale:
$$f'(z_0) = \lim_{t\to0}\frac{f(z_0 + t) - f(z_0)}{t} = u_x + iv_x .$$
Con $h = it$ immaginario puro:
$$f'(z_0) = \lim_{t\to0}\frac{f(z_0 + it) - f(z_0)}{it} = \frac{u_y + iv_y}{i} = v_y - iu_y .$$
Uguagliando parte reale e immaginaria: $u_x = v_y$ e $v_x = -u_y$. La differenziabilità di $(u,v)$ segue scrivendo $f(z_0 + h) = f(z_0) + f'(z_0)h + o(\abs{h})$ in parte reale e immaginaria. Il viceversa ripercorre i conti all'indietro (📖 Teor. 5.1.6). $\square$

</details>

> [!TIP]
> **Intuizione** (📖 Oss. 5.1.8): moltiplicare per $f'(z_0) = re^{i\alpha}$ è una **rotazione-dilatazione**. Cauchy–Riemann dice che la Jacobiana di $(u,v)$ ha la forma
> $$\begin{pmatrix} a & -b \\ b & a\end{pmatrix},$$
> cioè è proprio una rotazione-dilatazione: le funzioni olomorfe con $f' \ne 0$ conservano gli angoli.

**Esempi.**
- $f(z) = z^2$: $u = x^2 - y^2$, $v = 2xy$. $u_x = 2x = v_y$, $u_y = -2y = -v_x$. ✓
- $f(z) = \bar z$: $u = x$, $v = -y$. $u_x = 1 \ne -1 = v_y$: **non** è derivabile in nessun punto, pur essendo $C^\infty$ come funzione di $\R^2$.
- $f(z) = \abs{z}^2$: $u = x^2 + y^2$, $v = 0$. CR valgono solo in $0$: derivabile in $0$ ma olomorfa in nessun aperto.

> [!THM]
> **Proprietà delle olomorfe.**
> - *Costanti* (📖 Prop. 5.1.11): se $E$ è aperto connesso, $f \in H(E)$ e vale una tra $f' = 0$, $\operatorname{Re} f$ costante, $\operatorname{Im} f$ costante, $\abs{f}$ costante, allora $f$ è costante.
> - *Armoniche coniugate* (📖 Oss. 5.1.15): se $f = u + iv$ è olomorfa e $C^2$, allora $\Delta u = \Delta v = 0$. Data $u$ armonica su un aperto semplicemente connesso, si trova $v$ ("coniugata") con $u + iv$ olomorfa.

<details>
<summary>📜 Perché le parti reale e immaginaria sono armoniche</summary>

Da CR e da Schwarz: $u_{xx} = (v_y)_x = (v_x)_y = (-u_y)_y = -u_{yy}$, quindi $u_{xx} + u_{yy} = 0$. Analogamente per $v$. $\square$

</details>

**Esempio (trovare la coniugata).** $u = x^2 - y^2 + x$ è armonica. Da $v_y = u_x = 2x + 1$ si ha $v = 2xy + y + c(x)$. Da $v_x = -u_y = 2y$ si ha $2y + c'(x) = 2y$, quindi $c$ è costante: $f = z^2 + z + ic$.

---

## 18. Serie di potenze e funzioni analitiche

📖 Dispense §5.2

> [!PREREQ]
> [Derivata complessa](#_17-derivata-complessa-e-cauchyriemann), Analisi I: serie numeriche, criterio della radice. Per la convergenza uniforme vedi anche [A1](#a1-convergenza-puntuale-e-uniforme) e [A2](#a2-serie-di-funzioni-e-criterio-di-weierstrass).

> [!DEF]
> **Convergenze di una serie di funzioni** $\sum f_k$ su $E$ (📖 Def. 5.2.1): **puntuale** (converge per ogni $z$), **assoluta** ($\sum\abs{f_k(z)}$ converge), **uniforme** ($\sup_E\abs{\sum_{k>N}f_k} \to 0$), **totale** ($\sum_k\sup_E\abs{f_k} < \infty$). La totale implica l'uniforme e l'assoluta.

> [!THM]
> **Convergenza e olomorfia delle serie di potenze** (📖 Teor. 5.2.4). Data $\sum_{k\ge0}a_k(z - z_0)^k$, sia
> $$\lambda = \limsup_{k\to\infty}\sqrt[k]{\abs{a_k}}, \qquad R = \frac1\lambda$$
> (con $R = +\infty$ se $\lambda = 0$ e $R = 0$ se $\lambda = +\infty$). Allora:
> 1. la serie converge assolutamente per $\abs{z - z_0} < R$ e non converge per $\abs{z - z_0} > R$;
> 2. converge totalmente su ogni disco chiuso $\abs{z - z_0} \le r$ con $r < R$;
> 3. la somma $S(z)$ è olomorfa in $B_R(z_0)$, con
> $$S'(z) = \sum_{k\ge1}k\,a_k(z - z_0)^{k-1}$$
> e la serie derivata ha lo **stesso** raggio $R$.

<details>
<summary>📜 Dimostrazione dei punti 1 e 2</summary>

Criterio della radice sulla serie dei moduli: $\limsup_k\sqrt[k]{\abs{a_k}\abs{z - z_0}^k} = \lambda\abs{z - z_0}$, che è $< 1$ se $\abs{z - z_0} < R$ e $> 1$ se $\abs{z - z_0} > R$ (in tal caso il termine generale non tende a zero).

Per il punto 2: se $\abs{z - z_0} \le r < R$, si ha $\abs{a_k(z - z_0)^k} \le \abs{a_k}r^k$, e $\sum\abs{a_k}r^k$ converge per il punto 1. È il criterio di Weierstrass (M-test). $\square$

</details>

Di conseguenza $S$ è $C^\infty$ (in senso complesso) nel disco e $a_k = \dfrac{S^{(k)}(z_0)}{k!}$: una serie di potenze è la **serie di Taylor** della sua somma.

> [!TIP]
> **Strategia di attacco** (raggio di convergenza):
> - se esiste $\lim\abs{a_{k+1}/a_k} = \ell$, allora $R = 1/\ell$ (criterio del rapporto);
> - per serie "lacunari" come $\sum z^{2k}/4^k$ usa la radice, o poni $w = z^2$;
> - sul bordo $\abs{z - z_0} = R$ può succedere di tutto: $\sum z^k$ non converge in nessun punto del bordo, $\sum z^k/k^2$ in tutti, $\sum z^k/k$ in tutti tranne $z = 1$.

**Serie da sapere.**
$$
\begin{aligned}
\frac{1}{1 - z} &= \sum_{k\ge0}z^k \quad (\abs{z} < 1), \\
e^z &= \sum_{k\ge0}\frac{z^k}{k!}, \\
\cos z &= \sum_{k\ge0}\frac{(-1)^k z^{2k}}{(2k)!}, \\
\sin z &= \sum_{k\ge0}\frac{(-1)^k z^{2k+1}}{(2k+1)!}.
\end{aligned}
$$
Le ultime tre hanno $R = +\infty$. Da queste: $e^{iz} = \cos z + i\sin z$.

> [!DEF]
> **Funzione analitica** (📖 Def. 5.2.9). $f$ è analitica in un aperto $E$ se per ogni $z_0 \in E$ esiste $r > 0$ tale che $f(z) = \sum a_k(z - z_0)^k$ in $B_r(z_0)$.

> [!THM]
> **Principio del prolungamento analitico** (📖 Teor. 5.2.14). Siano $f, g$ analitiche in un aperto **connesso** $E$. Se $f = g$ su un insieme che ha un punto di accumulazione in $E$ (per esempio un segmento, o una successione $z_n \to z_0 \in E$), allora $f = g$ in tutto $E$.

> [!TIP]
> **Intuizione:** una funzione analitica è determinata dai suoi valori su un pezzettino qualsiasi. Per questo le identità reali si estendono "gratis" ai complessi: $\sin^2 z + \cos^2 z = 1$ vale su $\R$, quindi vale su tutto $\C$.

> [!WARNING]
> **Attenzione:** in campo reale $C^\infty$ **non** implica analitica: $e^{-1/x^2}$ (estesa con $0$ in $0$) ha tutte le derivate nulle in $0$, quindi la sua serie di Taylor è nulla ma la funzione no. In campo complesso questo non succede: vedremo che [olomorfa implica analitica](#_27-formula-di-cauchy-e-conseguenze).

### ✅ Verifica veloce – Capitolo 5

<details>
<summary>1. La funzione coniugata di z è derivabile in senso complesso?</summary>

In nessun punto: $u = x$, $v = -y$ danno $u_x = 1$ e $v_y = -1$, quindi la prima equazione di Cauchy–Riemann fallisce ovunque.

</details>

<details>
<summary>2. Qual è il raggio di convergenza della serie di k! z alla k?</summary>

$R = 0$: il rapporto $\abs{a_{k+1}/a_k} = k + 1 \to +\infty$. La serie converge solo in $z = 0$.

</details>

<details>
<summary>3. Perché la parte reale di una funzione olomorfa è armonica?</summary>

Derivando Cauchy–Riemann e usando Schwarz: $u_{xx} = v_{yx} = v_{xy} = -u_{yy}$.

</details>

---

> [!NOTE]
> **🎯 Capitolo 6 in 30 secondi.** Due integrali diversi lungo una curva: quello di una **funzione** ($\int_\gamma f\dd s$, non dipende dal verso: masse, lunghezze, baricentri) e quello di una **forma differenziale** o **lavoro** di un campo ($\int_\gamma\omega$, cambia segno col verso). Una forma è **esatta** se è il differenziale di un potenziale $U$: allora il lavoro dipende solo dagli estremi. **Chiusa** ($\partial_j A_i = \partial_i A_j$) è necessario; diventa sufficiente su aperti **stellati** o **semplicemente connessi** (teorema di omotopia). Il controesempio da sapere: la forma dell'angolo $\frac{-y\dd x + x\dd y}{x^2+y^2}$.

## 19. Integrali curvilinei di funzioni

📖 Dispense §6.1

> [!PREREQ]
> [Lunghezza di una curva](#_3-lunghezza-di-una-curva-e-ascissa-curvilinea).

> [!DEF]
> **Integrale curvilineo di funzione** (📖 Def. 6.1.1). Sia $\gamma = [\varphi]$ regolare, $\varphi : [a,b] \to \R^n$, e $f$ continua sul sostegno.
> $$\int_\gamma f\dd s = \int_a^b f(\varphi(t))\,\norm{\varphi'(t)}\dd t .$$

Non dipende dalla parametrizzazione **né dal verso** (📖 Oss. 6.1.2): il fattore $\norm{\varphi'}$ è sempre positivo. Con $f = 1$ si ritrova la lunghezza.

> [!TIP]
> **Intuizione:** $\dd s = \norm{\varphi'(t)}\dd t$ è la lunghezza del pezzettino di curva percorso nel tempo $\dd t$. Se $f$ è una densità lineare di massa, $\int_\gamma f\dd s$ è la massa del filo.

**Esempio (baricentro di un arco, 📖 Es. 6.1.5).** Semicirconferenza omogenea $\varphi(t) = (\cos t, \sin t)$, $t \in [0, \pi]$. Qui $\norm{\varphi'} = 1$, la lunghezza è $\pi$ e
$$
\begin{aligned}
\bar y &= \frac{1}{\pi}\int_\gamma y\dd s \\
&= \frac1\pi\int_0^\pi\sin t\dd t \\
&= \frac{2}{\pi}.
\end{aligned}
$$
Per simmetria $\bar x = 0$: il baricentro è $(0, 2/\pi)$, che **non** sta sulla curva.

---

## 20. Forme differenziali, lavoro e forme esatte

📖 Dispense §6.2

> [!PREREQ]
> [Integrali curvilinei](#_19-integrali-curvilinei-di-funzioni), [connessione per archi](#_4-connessione-per-archi), [gradiente](#_8-formula-del-gradiente-e-differenziale-totale).

> [!DEF]
> - **Lavoro** (📖 Def. 6.2.1) di un campo continuo $F$ lungo $\gamma = [\varphi]$ orientata: $\displaystyle\int_\gamma\langle F, T\rangle\dd s = \int_a^b\langle F(\varphi(t)), \varphi'(t)\rangle\dd t$.
> - **1-forma differenziale** (📖 Def. 6.2.5): $\omega = A_1\dd x_1 + \dots + A_n\dd x_n$, con $A_i$ continue. Il campo associato è $F = (A_1, \dots, A_n)$.
> - **Integrale di una forma** (📖 Def. 6.2.11): $\displaystyle\int_\gamma\omega = \int_a^b\sum_i A_i(\varphi(t))\,\varphi_i'(t)\dd t$, cioè il lavoro del campo associato.

> [!THM]
> **Proprietà** (📖 Teor. 6.2.13). L'integrale di una forma è lineare in $\omega$, additivo sui concatenamenti, invariante per parametrizzazioni con la stessa orientazione e **cambia segno** se si inverte il verso: $\int_{-\gamma}\omega = -\int_\gamma\omega$.

> [!DEF]
> **Forma esatta** (📖 Def. 6.2.8). $\omega$ è esatta in $\Omega$ se esiste $U \in C^1(\Omega)$ (**primitiva** o **potenziale**) con $\dd U = \omega$, cioè
> $$U_{x_i} = A_i \quad \text{per ogni } i, \qquad DU = F .$$

> [!THM]
> **Integrale di una forma esatta** (📖 Teor. 6.2.15). Se $\omega = \dd U$ in $\Omega$ e $\gamma$ va da $P$ a $Q$:
> $$\int_\gamma\omega = U(Q) - U(P).$$

<details>
<summary>📜 Dimostrazione</summary>

Per la [derivata delle restrizioni](#_8-formula-del-gradiente-e-differenziale-totale), $\frac{\dd}{\dd t}U(\varphi(t)) = \langle DU(\varphi(t)), \varphi'(t)\rangle = \sum_i A_i(\varphi(t))\varphi_i'(t)$. Integrando su $[a,b]$ col teorema fondamentale del calcolo si ottiene $U(\varphi(b)) - U(\varphi(a))$. $\square$

</details>

> [!THM]
> **Caratterizzazione delle forme esatte** (📖 Teor. 6.2.16). Sia $\Omega$ aperto **connesso** e $\omega$ continua. Sono equivalenti:
> 1. $\omega$ è esatta in $\Omega$;
> 2. $\int_\gamma\omega = 0$ per ogni curva **chiusa** regolare a tratti in $\Omega$;
> 3. $\int_\gamma\omega$ dipende solo dagli estremi (e dal verso) di $\gamma$.
>
> In tal caso un potenziale è $U(x) = \int_{\gamma_x}\omega$, dove $\gamma_x$ è una qualsiasi curva da un punto fisso $x_0$ a $x$.

> [!TIP]
> **Strategia di attacco** (trovare un potenziale di $\omega = A\dd x + B\dd y$):
> 1. Controlla che sia [chiusa](#_21-forme-chiuse-rotore-e-omotopia): $A_y = B_x$. Se no, non è esatta e hai finito.
> 2. Integra $A$ in $x$: $U = \int A\dd x + c(y)$.
> 3. Deriva in $y$ e imponi $U_y = B$: trovi $c'(y)$, poi $c(y)$.
> 4. **Verifica** $U_x = A$ e $U_y = B$.

**Esempio.** $\omega = (ye^{xy} + 2x)\dd x + xe^{xy}\dd y$. Chiusa: $A_y = e^{xy} + xye^{xy} = B_x$. Da $U = e^{xy} + x^2 + c(y)$ e $U_y = xe^{xy} + c'(y) = xe^{xy}$ segue $c$ costante: $U = e^{xy} + x^2$. Quindi il lavoro da $(0,0)$ a $(1,2)$ lungo **qualsiasi** curva è $U(1,2) - U(0,0) = (e^2 + 1) - 1 = e^2$. Un altro esempio completo è l'[esercizio 11](/analisi-2/esami-simili.md).

**🎬 In movimento.** Il punto percorre la curva e accumula il lavoro $\int_\gamma F\cdot\dd\gamma$. Con il campo conservativo i due cammini da $A$ a $B$ danno lo stesso valore $U(B) - U(A) = \tfrac12$ e la circonferenza dà $0$; con il campo $(-y, x)$ il quarto di cerchio dà $\frac{\pi}{2}$ e la spezzata $2$, quindi quel campo non è conservativo.

<div class="anim" id="anim-lavoro" data-anim="lavoro" data-preset="con">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 21. Forme chiuse, rotore e omotopia

📖 Dispense §6.2

> [!PREREQ]
> [Forme esatte](#_20-forme-differenziali-lavoro-e-forme-esatte), [Schwarz](#_9-derivate-seconde-schwarz-e-taylor).

> [!DEF]
> **Forma chiusa** (📖 Def. 6.2.18). $\omega = \sum A_i\dd x_i$ di classe $C^1$ è chiusa in $\Omega$ se
> $$\frac{\partial A_i}{\partial x_j} = \frac{\partial A_j}{\partial x_i} \quad \text{per ogni } i, j .$$
> **Rotore** (📖 Def. 6.2.20) di $F = (F_1, F_2, F_3)$:
> $$\operatorname{curl} F = \big(\partial_y F_3 - \partial_z F_2,\ \partial_z F_1 - \partial_x F_3,\ \partial_x F_2 - \partial_y F_1\big).$$
> In $\R^3$, $\omega$ è chiusa se e solo se il campo associato è **irrotazionale**: $\operatorname{curl} F = 0$.

> [!THM]
> **Esatta $\Rightarrow$ chiusa** (📖 Prop. 6.2.19). Se $\omega$ è esatta e $C^1$, è chiusa.

Infatti $A_i = U_{x_i}$ e, per Schwarz, $\partial_j A_i = U_{x_ix_j} = U_{x_jx_i} = \partial_i A_j$.

> [!WARNING]
> **Attenzione – il controesempio fondamentale** (📖 Oss. 6.2.24). In $\Omega = \R^2 \setminus \{(0,0)\}$
> $$\omega = \frac{-y\dd x + x\dd y}{x^2 + y^2}$$
> è chiusa (verifica: $\partial_y\frac{-y}{x^2+y^2} = \frac{y^2 - x^2}{(x^2+y^2)^2} = \partial_x\frac{x}{x^2+y^2}$), ma sulla circonferenza unitaria antioraria
> $$\int_\gamma\omega = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\dd t = 2\pi \ne 0,$$
> quindi **non** è esatta. È il "differenziale dell'angolo" $\dd\theta$: l'angolo esiste localmente, ma non come funzione continua su tutto il piano bucato.

> [!THM]
> **Lemma di Poincaré sugli stellati** (📖 Prop. 6.2.25). Se $\Omega$ è aperto **stellato** e $\omega$ è chiusa in $\Omega$, allora $\omega$ è esatta. Se $\Omega$ è stellato rispetto all'origine, un potenziale è
> $$U(x) = \int_0^1\sum_i A_i(tx)\,x_i\dd t .$$

<details>
<summary>📜 Dimostrazione</summary>

$U(x)$ è l'integrale di $\omega$ sul segmento $\varphi(t) = tx$. Derivando sotto il segno di integrale ([integrali parametrici](#_11-integrali-dipendenti-da-un-parametro)):
$$
\begin{aligned}
U_{x_j}(x) &= \int_0^1\Big(A_j(tx) + \sum_i t\,\partial_j A_i(tx)\,x_i\Big)\dd t \\
&= \int_0^1\Big(A_j(tx) + t\sum_i\partial_i A_j(tx)\,x_i\Big)\dd t ,
\end{aligned}
$$
dove si è usata la chiusura $\partial_j A_i = \partial_i A_j$. L'integranda è esattamente $\frac{\dd}{\dd t}\big(t\,A_j(tx)\big)$, quindi $U_{x_j}(x) = \big[t\,A_j(tx)\big]_0^1 = A_j(x)$. $\square$

</details>

> [!DEF]
> **Omotopia** (📖 Def. 6.2.26–6.2.27). Due curve chiuse in $\Omega$ sono **omotope** se si deforma con continuità l'una nell'altra **restando in $\Omega$** (tramite $h(t, s)$ continua, curva chiusa per ogni $s$). $\Omega$ connesso è **semplicemente connesso** (📖 Def. 6.2.32) se ogni curva chiusa in $\Omega$ è omotopa a un punto: intuitivamente, "non ha buchi".

> [!THM]
> **Teorema di omotopia** (📖 Teor. 6.2.35). Se $\omega$ è chiusa in $\Omega$ e $\gamma_1, \gamma_2$ sono omotope in $\Omega$ (chiuse, oppure con gli stessi estremi e omotopia a estremi fissati), allora
> $$\int_{\gamma_1}\omega = \int_{\gamma_2}\omega .$$
> **Corollario:** su un aperto semplicemente connesso ogni forma chiusa è esatta.

> [!TIP]
> **Strategia di attacco** ($\omega$ chiusa su un dominio con un buco, come $\R^2 \setminus \{0\}$):
> 1. Calcola l'integrale su **una** circonferenza attorno al buco: è il "residuo" $c$ della forma.
> 2. Per omotopia, ogni curva chiusa che gira $k$ volte attorno al buco dà $k\,c$.
> 3. $\omega$ è esatta se e solo se $c = 0$. Esempio: $\frac{x\dd x + y\dd y}{x^2+y^2} = \dd\big(\tfrac12\ln(x^2+y^2)\big)$ è esatta, mentre la forma dell'angolo ha $c = 2\pi$.

| Dominio | Chiusa $\Rightarrow$ esatta? |
|---|---|
| convesso, stellato ($\R^n$, palle, semipiani) | ✅ sempre |
| semplicemente connesso ($\R^3$ meno un punto, corone sferiche) | ✅ sempre |
| $\R^2$ meno un punto, $\R^3$ meno una retta | ❌ non sempre: controlla un giro attorno al buco |

**🎬 In movimento.** Il vortice $\omega = \frac{-y\dd x + x\dd y}{x^2+y^2}$ è chiuso ma non esatto in $\R^2\setminus\{0\}$: sulla circonferenza attorno all'origine il lavoro vale $2\pi \ne 0$. Invece da $A$ a $B$ il quarto di cerchio e la spezzata danno lo stesso valore $\frac{\pi}{2}$, perché le due curve sono omotope in una regione che non contiene l'origine.

<div class="anim" id="anim-lavoro-2" data-anim="lavoro" data-preset="vor" data-curva="cer">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

### ✅ Verifica veloce – Capitolo 6

<details>
<summary>1. Se inverto il verso, cosa succede all'integrale di una funzione e a quello di una forma?</summary>

Quello di una funzione ($\dd s$) non cambia; quello di una forma cambia segno.

</details>

<details>
<summary>2. Una forma chiusa su R3 privato dell'origine è esatta?</summary>

Sì: $\R^3 \setminus \{0\}$ è semplicemente connesso (ogni curva chiusa si stringe a un punto girando attorno al buco), quindi vale il corollario del teorema di omotopia. Su $\R^2 \setminus \{0\}$ invece no.

</details>

<details>
<summary>3. Come dimostri in una riga che una forma non è esatta?</summary>

O non è chiusa (le derivate incrociate sono diverse), oppure trovi una curva chiusa su cui l'integrale non è zero.

</details>

---

> [!NOTE]
> **🎯 Capitolo 7 in 30 secondi.** Un integrale doppio su un **dominio normale** si calcola come due integrali semplici in fila (formule di riduzione). Il **cambiamento di variabili** aggiunge il fattore $\abs{\det D\Phi}$ (in polari: $\rho$). Le **simmetrie** del dominio e della funzione possono annullare l'integrale senza conti. Infine i teoremi che collegano l'interno al bordo: **Gauss–Green**, **Stokes** e **divergenza** nel piano, tre facce della stessa formula, utili anche per calcolare **aree** con un integrale di bordo.

## 22. Integrali doppi

📖 Dispense §7.1

> [!PREREQ]
> Analisi I: integrale di Riemann e tecniche di integrazione (sostituzione, parti, razionali).

> [!DEF]
> **Dominio normale** (📖 Def. 7.1.8) rispetto all'asse $x$:
> $$D = \{(x,y) : a \le x \le b,\ \alpha(x) \le y \le \beta(x)\},$$
> con $\alpha \le \beta$ continue. Analogamente rispetto all'asse $y$, scambiando i ruoli. Un dominio **scomponibile** (📖 Def. 7.1.13) è unione finita di domini normali che si sovrappongono solo sul bordo.

> [!THM]
> **Formule di riduzione** (📖 Def. 7.1.10). Se $f$ è continua su $D$ normale rispetto a $x$:
> $$\iint_D f\dd x\dd y = \int_a^b\Big(\int_{\alpha(x)}^{\beta(x)}f(x,y)\dd y\Big)\dd x .$$
> Sui rettangoli $[a,b] \times [c,d]$ l'ordine si può scambiare liberamente.

> [!TIP]
> **Intuizione:** fissi $x$ e sommi $f$ lungo il segmento verticale da $\alpha(x)$ a $\beta(x)$; poi sommi tutti i segmenti al variare di $x$. Con $f = 1$ ottieni l'area di $D$; con $f \ge 0$ il volume sotto il grafico (📖 Oss. 7.1.11).

> [!TIP]
> **Strategia di attacco:**
> 1. **Disegna** il dominio: è metà dell'esercizio.
> 2. Scegli l'ordine che rende **facile l'integrale interno**. Se $\int e^{y^2}\dd y$ o $\int\frac{\sin x}{x}\dd x$ non hanno primitiva elementare, inverti l'ordine.
> 3. Gli estremi dell'integrale interno possono dipendere dalla variabile esterna, **mai** il contrario. Il risultato è un numero.

**Esempio (scambio d'ordine).** $\displaystyle\int_0^1\!\!\int_y^1 e^{x^2}\dd x\dd y$. L'integrale interno non è elementare. Il dominio è il triangolo $0 \le y \le x \le 1$, normale anche rispetto a $x$:
$$
\begin{aligned}
\int_0^1\!\!\int_0^x e^{x^2}\dd y\dd x
&= \int_0^1 x\,e^{x^2}\dd x \\
&= \Big[\tfrac12 e^{x^2}\Big]_0^1 \\
&= \frac{e - 1}{2}.
\end{aligned}
$$


> [!WARNING]
> **Attenzione – senza ipotesi l'ordine non si scambia** (controesempio del corso, C. Mascia). Su $Q = [0,1]^2$ sia $f(x,y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ (e $f(0,0) = 0$). Allora
> $$\int_0^1\!\!\Big(\int_0^1 f\dd y\Big)\dd x = \frac\pi4, \qquad \int_0^1\!\!\Big(\int_0^1 f\dd x\Big)\dd y = -\frac\pi4 .$$
> Il problema è che $f$ **non è limitata** vicino all'origine: le formule di riduzione valgono per funzioni continue (quindi limitate) su domini chiusi e limitati.

<details>
<summary>📜 Il calcolo del controesempio</summary>

Una primitiva in $y$ si indovina: $\dfrac{\partial}{\partial y}\Big(\dfrac{y}{x^2 + y^2}\Big) = \dfrac{x^2 + y^2 - 2y^2}{(x^2 + y^2)^2} = f(x,y)$. Quindi, per $x > 0$,
$$\int_0^1 f(x,y)\dd y = \Big[\frac{y}{x^2 + y^2}\Big]_{y=0}^{y=1} = \frac{1}{1 + x^2},$$
e $\int_0^1\frac{\dd x}{1 + x^2} = \arctan 1 = \frac\pi4$.

Nell'altro ordine, $f(x,y) = -f(y,x)$ (la funzione è antisimmetrica), quindi lo stesso conto dà $\int_0^1 f(x,y)\dd x = -\frac{1}{1 + y^2}$ e il risultato è $-\frac\pi4$.

La dispensa del corso arriva allo stesso risultato con la sostituzione $t = y/x$ e un'integrazione per parti. $\square$

</details>

**🎬 In movimento.** Una fetta alla volta: su ogni segmento verticale (o orizzontale) si integra in una sola variabile, e sommando le fette si ottiene l'integrale doppio. Nei due ordini il risultato è lo stesso.

<div class="anim" id="anim-fubini" data-anim="fubini" data-preset="par">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 23. Cambiamento di variabili e simmetrie

📖 Dispense §7.2

> [!PREREQ]
> [Integrali doppi](#_22-integrali-doppi), [Jacobiana e Jacobiano](#_12-matrice-jacobiana-e-funzioni-composte), [diffeomorfismi](#_13-invertibilità-locale).

> [!THM]
> **Cambiamento di variabili** (📖 Teor. 7.2.5). Sia $\Phi : T \to D$ un diffeomorfismo tra gli interni di due domini scomponibili (a meno di insiemi di area nulla, come segmenti di bordo). Per $f$ continua:
> $$\iint_D f(x,y)\dd x\dd y = \iint_T f(\Phi(u,v))\,\abs{J_\Phi(u,v)}\dd u\dd v .$$

> [!TIP]
> **Intuizione** (📖 Oss. 7.2.4): una trasformazione lineare $A$ moltiplica le aree per $\abs{\det A}$. Una $\Phi$ non lineare, vicino a ogni punto, è quasi la sua Jacobiana: un rettangolino $\dd u\dd v$ diventa un parallelogramma di area $\abs{J_\Phi}\dd u\dd v$.

| Trasformazione | Formule | $\abs{J_\Phi}$ |
|---|---|---|
| polari | $x = \rho\cos\theta$, $y = \rho\sin\theta$ | $\rho$ |
| polari traslate | $x = x_0 + \rho\cos\theta$, $y = y_0 + \rho\sin\theta$ | $\rho$ |
| ellittiche | $x = a\rho\cos\theta$, $y = b\rho\sin\theta$ | $ab\rho$ |
| lineare | $(x,y) = A(u,v)$ | $\abs{\det A}$ |

**Esempio.** $\displaystyle\iint_{x^2+y^2\le1}e^{-(x^2+y^2)}\dd x\dd y$. In polari il disco è $[0,1] \times [0,2\pi]$:
$$
\begin{aligned}
\iint_D e^{-(x^2+y^2)}\dd x\dd y
&= \int_0^{2\pi}\!\!\int_0^1 e^{-\rho^2}\rho\dd\rho\dd\theta \\
&= 2\pi\Big[-\tfrac12 e^{-\rho^2}\Big]_0^1 \\
&= \pi(1 - e^{-1}).
\end{aligned}
$$

**🎬 In movimento.** Il rettangolo $[0, R]\times[0, 2\pi]$ del piano $(\rho, \theta)$ si deforma nel disco. Le celle hanno tutte la stessa area $\Delta\rho\,\Delta\theta$ nel rettangolo, ma la loro immagine ha area $\rho_m\,\Delta\rho\,\Delta\theta$: più ci si allontana dall'origine, più la cella si allarga. È il fattore $\abs{\det D\Phi} = \rho$.

<div class="anim" id="anim-polari" data-anim="polari">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** l'errore più frequente all'esame è dimenticare il fattore $\rho$: in polari $\dd x\dd y = \rho\dd\rho\dd\theta$, sempre. E controlla che $\Phi$ sia iniettiva: con $\theta \in [0, 4\pi]$ conteresti il disco due volte.

> [!THM]
> **Simmetrie** (📖 Prop. 7.2.11 e 7.2.14). Sia $S$ una simmetria del piano (riflessione rispetto a un asse o simmetria centrale) e $D$ un dominio $S$-simmetrico ($S(D) = D$).
> - Se $f(S(x)) = -f(x)$ ($f$ **dispari** rispetto a $S$), allora $\iint_D f = 0$.
> - Se $f(S(x)) = f(x)$ ($f$ **pari**), allora $\iint_D f = 2\iint_{D^+}f$, dove $D^+$ è una delle due metà.

**Esempio.** $\iint_{x^2+y^2\le1}(x^3 + y + 1)\dd x\dd y$. Il disco è simmetrico rispetto a entrambi gli assi: $x^3$ è dispari in $x$, $y$ è dispari in $y$, quindi resta $\iint_D 1 = \pi$.

---

## 24. Formule di Gauss–Green, Stokes e divergenza nel piano

📖 Dispense §7.3

> [!PREREQ]
> [Integrali doppi](#_22-integrali-doppi), [forme differenziali](#_20-forme-differenziali-lavoro-e-forme-esatte), [rotore](#_21-forme-chiuse-rotore-e-omotopia).

> [!DEF]
> **Orientazione positiva del bordo** (📖 Def. 7.3.3). $\partial\Omega^+$ è il bordo di $\Omega$ percorso in modo che $\Omega$ resti **a sinistra**: antiorario sul bordo esterno, orario sui bordi dei buchi.

> [!THM]
> **Gauss–Green** (📖 Teor. 7.3.6). Se $\Omega$ è un dominio regolare scomponibile e $f \in C^1(\overline\Omega)$:
> $$\iint_\Omega f_x\dd x\dd y = \int_{\partial\Omega^+}f\dd y, \qquad \iint_\Omega f_y\dd x\dd y = -\int_{\partial\Omega^+}f\dd x .$$

<details>
<summary>📜 Dimostrazione della seconda formula su un dominio normale</summary>

Sia $\Omega = \{a \le x \le b,\ \alpha(x) \le y \le \beta(x)\}$. Per riduzione e teorema fondamentale del calcolo:
$$
\begin{aligned}
\iint_\Omega f_y\dd x\dd y
&= \int_a^b\big[f(x, \beta(x)) - f(x, \alpha(x))\big]\dd x .
\end{aligned}
$$
Il bordo positivo è formato da: il grafico di $\alpha$ percorso da sinistra a destra, il grafico di $\beta$ da destra a sinistra, e due eventuali segmenti verticali (su cui $\dd x = 0$). Quindi
$$
\begin{aligned}
-\int_{\partial\Omega^+}f\dd x
&= -\int_a^b f(x, \alpha(x))\dd x + \int_a^b f(x, \beta(x))\dd x ,
\end{aligned}
$$
che è lo stesso risultato. La prima formula è analoga con domini normali rispetto a $y$; il caso scomponibile segue sommando, perché i bordi interni vengono percorsi due volte in versi opposti e si cancellano. $\square$

</details>

> [!THM]
> **Formula di Stokes nel piano** (📖 Teor. 7.3.5). Per $\omega = F_1\dd x + F_2\dd y$ di classe $C^1$:
> $$\iint_\Omega\big(\partial_x F_2 - \partial_y F_1\big)\dd x\dd y = \int_{\partial\Omega^+}\omega .$$
> **Divergenza nel piano** (📖 Teor. 7.3.8). Con $N$ normale **esterna** al bordo:
> $$\iint_\Omega\big(\partial_x F_1 + \partial_y F_2\big)\dd x\dd y = \int_{\partial\Omega^+}\langle F, N\rangle\dd s .$$

Stokes è Gauss–Green applicato a $f = F_2$ (prima formula) e $f = F_1$ (seconda), sommate. La divergenza è Stokes applicato al campo ruotato $(-F_2, F_1)$.

> [!THM]
> **Calcolo delle aree** (📖 Prop. 7.3.13). Per $\alpha + \beta \ne 0$:
> $$\operatorname{Area}(\Omega) = \frac{1}{\alpha + \beta}\int_{\partial\Omega^+}\alpha x\dd y - \beta y\dd x .$$
> I casi più usati: $\int_{\partial\Omega^+}x\dd y$, $-\int_{\partial\Omega^+}y\dd x$, e $\tfrac12\int_{\partial\Omega^+}x\dd y - y\dd x$.

**Esempio (area dell'ellisse).** $\varphi(t) = (a\cos t, b\sin t)$, antioraria:
$$
\begin{aligned}
\operatorname{Area}
&= \tfrac12\int_0^{2\pi}\big(a\cos t\cdot b\cos t + b\sin t\cdot a\sin t\big)\dd t \\
&= \tfrac12\int_0^{2\pi}ab\dd t = \pi ab .
\end{aligned}
$$

> [!TIP]
> **Strategia di attacco:** un lavoro lungo una curva **chiusa** complicata (poligono, bordo di un settore) si calcola quasi sempre più in fretta come integrale doppio di $\partial_x F_2 - \partial_y F_1$. Viceversa, un integrale doppio di una derivata si può trasformare in un integrale di bordo.

> [!WARNING]
> **Attenzione:** le ipotesi vanno controllate. Per la forma dell'angolo $\partial_x F_2 - \partial_y F_1 = 0$, ma sul disco unitario il bordo dà $2\pi$: Stokes non si applica perché la forma non è $C^1$ nell'origine, che sta dentro $\Omega$. Se il campo ha una singolarità interna, togli un dischetto attorno e usa il dominio con il buco.

### ✅ Verifica veloce – Capitolo 7

<details>
<summary>1. Perché in coordinate polari compare il fattore rho?</summary>

È il valore assoluto del determinante Jacobiano della trasformazione polare: un rettangolino $\dd\rho\,\dd\theta$ a distanza $\rho$ dall'origine diventa un settore di area circa $\rho\,\dd\rho\,\dd\theta$.

</details>

<details>
<summary>2. Come si orienta positivamente il bordo di una corona circolare?</summary>

Circonferenza esterna in verso antiorario, circonferenza interna in verso orario: in entrambi i casi il dominio resta a sinistra.

</details>

<details>
<summary>3. Quale integrale di bordo dà l'area racchiusa da una curva chiusa antioraria?</summary>

Per esempio $\int x\dd y$, oppure $-\int y\dd x$, oppure la media $\tfrac12\int(x\dd y - y\dd x)$.

</details>

---

> [!NOTE]
> **🎯 Capitolo 8 in 30 secondi.** Si integra in $\C$ lungo curve: $\int_\gamma f(z)\dd z$. Il fatto centrale è **Cauchy–Goursat**: l'integrale di una olomorfa su un bordo è zero. Da qui la **formula di Cauchy**, che ricostruisce $f$ dentro un disco dai valori sul bordo, e una cascata di conseguenze: olomorfa $\Rightarrow$ analitica, **Liouville**, **teorema fondamentale dell'algebra**. Attorno a una singolarità isolata $f$ ha uno **sviluppo di Laurent**; il coefficiente $c_{-1}$ è il **residuo**, e il **teorema dei residui** trasforma integrali (anche reali, impossibili con le primitive) in somme di residui.

**🎬 In movimento.** Il rettangolo viene diviso in celle: ogni cella ha una piccola circolazione $\approx \operatorname{rot}F\cdot$ area, i lati interni si cancellano a coppie e resta solo il bordo. È il cuore della formula di Gauss–Green.

<div class="anim" id="anim-gauss-green" data-anim="gauss-green" data-preset="vor">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

## 25. Integrale complesso e indice di avvolgimento

📖 Dispense §8.1 (e §1.4 per le curve in $\C$)

> [!PREREQ]
> [Forme differenziali](#_20-forme-differenziali-lavoro-e-forme-esatte), [funzioni complesse](#_6-insiemi-di-livello-funzioni-vettoriali-e-complesse).

> [!DEF]
> **Integrale curvilineo complesso** (📖 Def. 8.1.1). Per $\gamma = [\varphi]$ regolare a tratti in $\C$, $\varphi : [a,b] \to \C$, e $f$ continua sul sostegno:
> $$\int_\gamma f(z)\dd z = \int_a^b f(\varphi(t))\,\varphi'(t)\dd t .$$
> Scrivendo $f = u + iv$ e $\dd z = \dd x + i\dd y$, è la combinazione di due integrali di forme:
> $$\int_\gamma f\dd z = \int_\gamma(u\dd x - v\dd y) + i\int_\gamma(v\dd x + u\dd y).$$

> [!THM]
> **Proprietà** (📖 Teor. 8.1.2). Linearità, additività, cambio di segno col verso, e la stima fondamentale
> $$\Big|\int_\gamma f(z)\dd z\Big| \le \max_\gamma\abs{f}\cdot L(\gamma).$$

**L'integrale da sapere a memoria.** Sia $C_r$ la circonferenza $\abs{z - z_0} = r$ antioraria, $\varphi(t) = z_0 + re^{it}$. Per $k \in \Z$:
$$\int_{C_r}(z - z_0)^k\dd z = \int_0^{2\pi}r^k e^{ikt}\,ire^{it}\dd t = \begin{cases} 2\pi i & k = -1, \\ 0 & k \ne -1. \end{cases}$$
Per $k \ne -1$ l'integranda $e^{i(k+1)t}$ ha media nulla su un periodo; per $k = -1$ resta $\int_0^{2\pi}i\dd t$.

> [!THM]
> **Indice di avvolgimento** (📖 Teor. 8.1.5). Per $\gamma$ chiusa regolare a tratti e $z \notin \gamma$,
> $$\operatorname{Ind}_\gamma(z) = \frac{1}{2\pi i}\int_\gamma\frac{\dd\zeta}{\zeta - z}$$
> è un **numero intero**, costante su ogni componente connessa di $\C \setminus \gamma$ e nullo su quella illimitata. Conta quante volte $\gamma$ gira attorno a $z$ in verso antiorario.

> [!TIP]
> **Intuizione:** $\frac{\dd\zeta}{\zeta - z}$ è il differenziale di $\log(\zeta - z) = \ln\abs{\zeta - z} + i\arg(\zeta - z)$. Lungo una curva chiusa la parte $\ln\abs{\cdot}$ torna al valore iniziale, mentre l'argomento aumenta di $2\pi$ per ogni giro: dividendo per $2\pi i$ si contano i giri. È la versione complessa della [forma dell'angolo](#_21-forme-chiuse-rotore-e-omotopia).

**🎬 In movimento.** Il segmento arancione unisce $z_0$ al punto che percorre la curva: l'indice è il numero di giri completi che compie. Trascina $z_0$ nelle diverse regioni: l'indice è costante su ogni componente connessa del complementare della curva e vale $0$ in quella illimitata.

<div class="anim" id="anim-indice" data-anim="indice" data-preset="lim">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 26. Teorema di Cauchy–Goursat e primitive

📖 Dispense §8.2

> [!PREREQ]
> [Integrale complesso](#_25-integrale-complesso-e-indice-di-avvolgimento), [caratterizzazione delle forme esatte](#_20-forme-differenziali-lavoro-e-forme-esatte).

> [!DEF]
> **Primitiva** (📖 Def. 8.2.1). $F$ è una primitiva di $f$ in $E$ se $F$ è olomorfa e $F' = f$ in $E$.

> [!THM]
> **Primitive e forme esatte** (📖 Teor. 8.2.3). $f$ continua su un aperto connesso $E$ ha una primitiva se e solo se $\int_\gamma f\dd z = 0$ per ogni curva chiusa $\gamma$ in $E$. In tal caso $\int_\gamma f\dd z = F(\text{fine}) - F(\text{inizio})$.

Per esempio $(z - z_0)^k$ ha primitiva su $\C \setminus \{z_0\}$ se $k \ne -1$, ma $\frac{1}{z - z_0}$ **no**: il suo integrale su una circonferenza è $2\pi i$.

> [!THM]
> **Cauchy–Goursat** (📖 Teor. 8.2.6). Se $f \in H(E)$ e $R$ è un rettangolo chiuso (lati paralleli agli assi) contenuto in $E$, allora
> $$\int_{\partial R}f(z)\dd z = 0 .$$

<details>
<summary>📜 Idea della dimostrazione</summary>

Sia $I = \abs{\int_{\partial R}f}$. Si divide $R$ in quattro rettangoli uguali: i bordi interni si cancellano, quindi su almeno uno dei quattro, $R_1$, l'integrale vale almeno $I/4$. Iterando si ottengono rettangoli $R_k$ incapsulati, con
$$\Big|\int_{\partial R_k}f\Big| \ge \frac{I}{4^k}, \qquad \operatorname{diam}R_k = \frac{d}{2^k}, \qquad L(\partial R_k) = \frac{L}{2^k}.$$
Essi si stringono su un punto $z_0 \in R$. Lì $f(z) = f(z_0) + f'(z_0)(z - z_0) + \varepsilon(z)(z - z_0)$ con $\varepsilon \to 0$. I primi due termini hanno primitiva, quindi integrale nullo su $\partial R_k$, e resta
$$\frac{I}{4^k} \le \max_{\partial R_k}\abs{\varepsilon}\cdot\frac{d}{2^k}\cdot\frac{L}{2^k}.$$
Moltiplicando per $4^k$: $I \le dL\max_{\partial R_k}\abs{\varepsilon} \to 0$. $\square$

</details>

> [!TIP]
> **Intuizione:** se $f$ fosse $C^1$ basterebbe Stokes: la forma $f\dd z$ è chiusa proprio grazie a Cauchy–Riemann. Goursat dimostra la stessa cosa supponendo **solo** la derivabilità complessa, senza continuità di $f'$.

> [!THM]
> **Primitiva locale** (📖 Teor. 8.2.8). Su un disco aperto $B$, ogni $f \in H(B)$ ha una primitiva: $F(z) = \int f$ lungo il cammino a "L" (orizzontale poi verticale) dal centro a $z$. Lo stesso vale se $f$ è olomorfa in $B$ tranne un punto in cui è continua (📖 Lemma 8.2.7).

---

## 27. Formula di Cauchy e conseguenze

📖 Dispense §8.3

> [!PREREQ]
> [Cauchy–Goursat](#_26-teorema-di-cauchygoursat-e-primitive), [serie di potenze](#_18-serie-di-potenze-e-funzioni-analitiche).

> [!THM]
> **Formula di Cauchy** (📖 Teor. 8.3.1). Se $f$ è olomorfa in un aperto che contiene il disco chiuso $\overline B$, e $C = \partial B^+$, allora per ogni $z$ interno al disco
> $$f(z) = \frac{1}{2\pi i}\int_C\frac{f(\zeta)}{\zeta - z}\dd\zeta .$$
> **Per le derivate** (📖 Oss. 8.3.6): $\displaystyle f^{(k)}(z) = \frac{k!}{2\pi i}\int_C\frac{f(\zeta)}{(\zeta - z)^{k+1}}\dd\zeta$.

<details>
<summary>📜 Dimostrazione</summary>

Fissato $z$, la funzione $g(\zeta) = \frac{f(\zeta) - f(z)}{\zeta - z}$ (con $g(z) = f'(z)$) è olomorfa nel disco tranne in $z$, dove è continua. Per la primitiva locale (📖 Lemma 8.2.7) $\int_C g = 0$, cioè
$$\int_C\frac{f(\zeta)}{\zeta - z}\dd\zeta = f(z)\int_C\frac{\dd\zeta}{\zeta - z} = f(z)\cdot 2\pi i\operatorname{Ind}_C(z) = 2\pi i f(z). \quad\square$$

</details>

> [!TIP]
> **Intuizione:** il valore al centro è la **media** dei valori sul bordo. Con $\zeta = z + re^{it}$: $f(z) = \frac{1}{2\pi}\int_0^{2\pi}f(z + re^{it})\dd t$. Una olomorfa è "rigida": il bordo determina tutto l'interno.

> [!THM]
> **Le conseguenze, in cascata.**
> 1. **Olomorfa $\Rightarrow$ analitica** (📖 Teor. 8.3.4): sviluppando $\frac{1}{\zeta - z}$ in serie geometrica nella formula di Cauchy, $f$ è somma di una serie di potenze in ogni disco contenuto in $E$. In particolare $f \in C^\infty$ e $f'$ è olomorfa.
> 2. **Cauchy** (📖 Teor. 8.3.7): se $\gamma_1, \gamma_2$ sono curve chiuse **omotope** in $E$ e $f \in H(E)$, allora $\int_{\gamma_1}f = \int_{\gamma_2}f$. Su un aperto semplicemente connesso $\int_\gamma f = 0$ per ogni curva chiusa, e $f$ ha primitiva.
> 3. **Morera** (📖 Teor. 8.3.10): se $f$ è continua su un aperto connesso e $\int_{\partial R}f = 0$ su ogni rettangolo, allora $f$ è olomorfa.
> 4. **Liouville** (📖 Teor. 8.3.11): una funzione intera e limitata è costante.
> 5. **Teorema fondamentale dell'algebra** (📖 Teor. 8.3.12): ogni polinomio di grado $n \ge 1$ ha una radice in $\C$ (e quindi $n$ radici contate con molteplicità).

<details>
<summary>📜 Dimostrazione di Liouville e del teorema fondamentale dell'algebra</summary>

**Liouville.** Sia $\abs{f} \le M$. Per la formula di Cauchy per la derivata, sulla circonferenza di raggio $r$ attorno a $z$:
$$\abs{f'(z)} = \Big|\frac{1}{2\pi i}\int_{C_r}\frac{f(\zeta)}{(\zeta - z)^2}\dd\zeta\Big| \le \frac{1}{2\pi}\cdot\frac{M}{r^2}\cdot 2\pi r = \frac Mr .$$
Mandando $r \to +\infty$: $f'(z) = 0$ per ogni $z$, quindi $f$ è costante.

**TFA.** Se $P$ non si annullasse mai, $1/P$ sarebbe intera; inoltre $\abs{P(z)} \to +\infty$ per $\abs{z} \to +\infty$, quindi $1/P$ sarebbe limitata. Per Liouville $1/P$ sarebbe costante, assurdo se $n \ge 1$. $\square$

</details>

**Esempio.** $\displaystyle\int_{\abs{z}=2}\frac{e^z}{z - 1}\dd z = 2\pi i\,e^1$ per la formula di Cauchy con $f = e^z$ e $z = 1$ interno. E $\displaystyle\int_{\abs{z}=2}\frac{e^z}{(z - 1)^3}\dd z = \frac{2\pi i}{2!}\,e^1 = \pi i e$ con la formula per la derivata seconda.

---

## 28. Singolarità isolate e serie di Laurent

📖 Dispense §8.4

> [!PREREQ]
> [Formula di Cauchy](#_27-formula-di-cauchy-e-conseguenze), [serie di potenze](#_18-serie-di-potenze-e-funzioni-analitiche).

> [!DEF]
> **Punto singolare isolato** (📖 Def. 8.4.1). $z_0$ è una singolarità isolata di $f$ se $f$ è olomorfa in $B^*_R(z_0) = B_R(z_0) \setminus \{z_0\}$.

> [!THM]
> **Sviluppo di Laurent** (📖 Teor. 8.4.4). Se $f$ è olomorfa nella corona $R_2 < \abs{z - z_0} < R_1$, allora
> $$f(z) = \sum_{k=-\infty}^{+\infty}c_k(z - z_0)^k, \qquad c_k = \frac{1}{2\pi i}\int_{C_r}\frac{f(\zeta)}{(\zeta - z_0)^{k+1}}\dd\zeta$$
> per qualsiasi $r \in (R_2, R_1)$. La parte con $k < 0$ è la **parte principale**.

> [!DEF]
> **Classificazione** (📖 Oss. 8.4.5), guardando i coefficienti con $k < 0$ in $B^*_R(z_0)$:
>
> | Coefficienti negativi | Tipo | Comportamento di $f$ vicino a $z_0$ |
> |---|---|---|
> | tutti nulli | eliminabile | ha limite finito |
> | in numero finito, il più basso $c_{-m} \ne 0$ | polo di ordine $m$ | $\abs{f} \to +\infty$ come $\abs{z - z_0}^{-m}$ |
> | infiniti | essenziale | nessun limite, né finito né infinito |

**Esempi.**
- $\dfrac{\sin z}{z} = 1 - \dfrac{z^2}{3!} + \dots$: eliminabile in $0$.
- $\dfrac{1}{z^2(z - 1)}$: polo doppio in $0$, polo semplice in $1$.
- $e^{1/z} = \sum_{k\ge0}\dfrac{1}{k!\,z^k}$: essenziale in $0$ (infiniti termini negativi).

> [!TIP]
> **Strategia di attacco** (ordine di un polo per $f = g/h$, con $g, h$ olomorfe, 📖 Oss. 8.4.3): se $g(z_0) \ne 0$ e $z_0$ è uno zero di ordine $m$ di $h$ (cioè $h(z_0) = \dots = h^{(m-1)}(z_0) = 0 \ne h^{(m)}(z_0)$), allora $z_0$ è un polo di ordine $m$. Se anche $g(z_0) = 0$, sottrai gli ordini degli zeri.

> [!WARNING]
> **Attenzione:** lo sviluppo di Laurent dipende dalla corona. $\frac{1}{z(1 - z)}$ in $0 < \abs{z} < 1$ vale $\frac1z + 1 + z + z^2 + \dots$, ma in $\abs{z} > 1$ ha uno sviluppo diverso, con infinite potenze negative: questo **non** vuol dire che $0$ sia essenziale, perché quella corona non è un intorno bucato di $0$.

---

## 29. Residui e calcolo di integrali reali

📖 Dispense §8.5

> [!PREREQ]
> [Laurent](#_28-singolarità-isolate-e-serie-di-laurent), [indice di avvolgimento](#_25-integrale-complesso-e-indice-di-avvolgimento).

> [!DEF]
> **Residuo** (📖 Def. 8.5.1). $\operatorname{Res}[f, z_0] = c_{-1}$, il coefficiente di $(z - z_0)^{-1}$ nello sviluppo di Laurent in $B^*_r(z_0)$. Equivalentemente $\operatorname{Res}[f, z_0] = \frac{1}{2\pi i}\int_{C_r}f\dd z$ su una circonferenza piccola.

> [!THM]
> **Teorema dei residui** (📖 Teor. 8.5.3). Sia $\gamma = \partial D^+$ un circuito in $E$, $f \in H(E)$ tranne in singolarità isolate $z_1, \dots, z_n \in D$ (e $D \setminus \{z_1, \dots, z_n\} \subseteq E$). Allora
> $$\int_\gamma f(z)\dd z = 2\pi i\sum_{j=1}^n\operatorname{Res}[f, z_j].$$

<details>
<summary>📜 Dimostrazione</summary>

Sia $g_j$ la parte principale di $f$ in $z_j$. La funzione $f - \sum_j g_j$ ha tutte singolarità eliminabili in $D$, quindi è olomorfa in un intorno di $\overline D$ e ha integrale nullo su $\gamma$. Resta $\int_\gamma\sum_j g_j$. In ogni $g_j = \sum_{k\ge1}c^{(j)}_{-k}(z - z_j)^{-k}$ i termini con $k \ge 2$ hanno primitiva (integrale nullo), mentre $c^{(j)}_{-1}\int_\gamma\frac{\dd z}{z - z_j} = 2\pi i\,c^{(j)}_{-1}$ perché $\gamma$ ha indice $1$ in $z_j$. $\square$

</details>

> [!THM]
> **Calcolo dei residui nei poli.**
> - Polo di ordine $m$: $\displaystyle\operatorname{Res}[f, z_0] = \frac{1}{(m-1)!}\lim_{z\to z_0}\frac{\dd^{m-1}}{\dd z^{m-1}}\big[(z - z_0)^m f(z)\big]$.
> - Polo semplice: $\operatorname{Res}[f, z_0] = \lim_{z\to z_0}(z - z_0)f(z)$.
> - Polo semplice con $f = g/h$, $g(z_0) \ne 0$, $h(z_0) = 0 \ne h'(z_0)$: $\operatorname{Res}[f, z_0] = \dfrac{g(z_0)}{h'(z_0)}$.
> - Singolarità essenziale: si legge $c_{-1}$ dallo sviluppo di Laurent.

### I tre tipi di integrali reali

> [!TIP]
> **Tipo 1 – integrali trigonometrici** $\int_0^{2\pi}R(\cos t, \sin t)\dd t$. Poni $z = e^{it}$ sulla circonferenza unitaria:
> $$\cos t = \frac{z + z^{-1}}{2}, \qquad \sin t = \frac{z - z^{-1}}{2i}, \qquad \dd t = \frac{\dd z}{iz}.$$
> Diventa l'integrale di una razionale su $\abs{z} = 1$: somma dei residui **dentro** il disco unitario.

**Esempio.** Per $0 < \lambda < 1$: $\displaystyle\int_0^{2\pi}\frac{\dd t}{1 + \lambda\cos t}$. Con la sostituzione
$$\frac{1}{1 + \frac\lambda2(z + z^{-1})}\cdot\frac{1}{iz} = \frac{2}{i(\lambda z^2 + 2z + \lambda)}.$$
Le radici di $\lambda z^2 + 2z + \lambda$ sono $z_\pm = \frac{-1 \pm \sqrt{1 - \lambda^2}}{\lambda}$, con prodotto $1$: solo $z_+$ è dentro il disco. Il residuo è
$$\frac{2}{i\lambda(z_+ - z_-)} = \frac{2}{2i\sqrt{1 - \lambda^2}},$$
quindi l'integrale vale $2\pi i\cdot\dfrac{1}{i\sqrt{1 - \lambda^2}} = \dfrac{2\pi}{\sqrt{1 - \lambda^2}}$.

> [!TIP]
> **Tipo 2 – razionali su $\R$** $\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\dd x$, con $\deg Q \ge \deg P + 2$ e $Q$ senza zeri reali. Chiudi con la semicirconferenza superiore $\Gamma_R$: per la stima $\max\abs{f}\cdot\pi R \sim R^{-2}\cdot R \to 0$ il contributo di $\Gamma_R$ sparisce, e
> $$\int_{-\infty}^{+\infty}\frac{P}{Q}\dd x = 2\pi i\sum_{\operatorname{Im}z_j > 0}\operatorname{Res}\Big[\frac PQ, z_j\Big].$$

**Esempio.** $\displaystyle\int_{-\infty}^{+\infty}\frac{\dd x}{1 + x^4}$. I poli nel semipiano superiore sono $z_1 = e^{i\pi/4}$ e $z_2 = e^{3i\pi/4}$. Con la regola $g/h'$ e $z_j^4 = -1$:
$$\operatorname{Res}\Big[\frac{1}{1 + z^4}, z_j\Big] = \frac{1}{4z_j^3} = \frac{z_j}{4z_j^4} = -\frac{z_j}{4}.$$
Poiché $z_1 + z_2 = i\sqrt2$:
$$
\begin{aligned}
\int_{-\infty}^{+\infty}\frac{\dd x}{1 + x^4}
&= 2\pi i\cdot\Big(-\frac{i\sqrt2}{4}\Big) \\
&= \frac{\pi\sqrt2}{2} = \frac{\pi}{\sqrt2}.
\end{aligned}
$$

> [!TIP]
> **Tipo 3 – con oscillazione** $\int_{-\infty}^{+\infty}\frac{P(x)}{Q(x)}\cos(ax)\dd x$ ($a > 0$). Integra $\frac{P(z)}{Q(z)}e^{iaz}$ e prendi la **parte reale** (📖 Es. 8.5.7). Nel semipiano superiore $\abs{e^{iaz}} = e^{-ay} \le 1$, quindi la semicirconferenza continua a sparire. Non usare $\cos(az)$: cresce come $e^{a\abs{y}}$.

**Esempio.** $\displaystyle\int_{-\infty}^{+\infty}\frac{\cos x}{1 + x^2}\dd x = \operatorname{Re}\Big(2\pi i\operatorname{Res}\Big[\frac{e^{iz}}{1 + z^2}, i\Big]\Big) = \operatorname{Re}\Big(2\pi i\cdot\frac{e^{-1}}{2i}\Big) = \frac{\pi}{e}.$

> [!NOTE]
> **Il caso con il polo sull'asse reale** (📖 Es. 8.5.8): per $\int_0^{+\infty}\frac{\sin x}{x}\dd x = \frac\pi2$ si integra $\frac{e^{iz}}{z}$ su un contorno che "scavalca" l'origine con una piccola semicirconferenza di raggio $\varepsilon$. Il contributo della semicirconferenza piccola tende a $-\pi i\operatorname{Res}[\tfrac{e^{iz}}{z}, 0] = -\pi i$ (mezzo giro, percorso in verso orario).

> [!WARNING]
> **Attenzione:** gli errori classici sono (1) contare anche i poli del semipiano inferiore, (2) sbagliare il segno di $\dd t = \frac{\dd z}{iz}$, (3) dimenticare di giustificare perché l'integrale sulla semicirconferenza grande tende a zero: all'esame la stima va **scritta**.

### ✅ Verifica veloce – Capitolo 8

<details>
<summary>1. Quanto vale l'integrale di 1/z sulla circonferenza unitaria percorsa due volte in senso antiorario?</summary>

$4\pi i$: l'indice di avvolgimento dell'origine è $2$, e ogni giro dà $2\pi i$.

</details>

<details>
<summary>2. Perché seno e coseno complessi non contraddicono Liouville?</summary>

Perché non sono limitati su $\C$: per esempio $\cos(iy) = \cosh y \to +\infty$. Sono limitati solo sull'asse reale.

</details>

<details>
<summary>3. Che tipo di singolarità ha (1 − cos z)/z² in zero, e qual è il residuo?</summary>

Eliminabile: $1 - \cos z = \frac{z^2}{2} - \frac{z^4}{24} + \dots$, quindi il quoziente tende a $\tfrac12$. Il residuo è $0$.

</details>

<details>
<summary>4. Per l'integrale su R di cos(x)/(1+x²) perché si usa e alla iz e non cos z?</summary>

Perché $\abs{e^{iz}} = e^{-y}$ è limitato nel semipiano superiore e la semicirconferenza grande dà contributo nullo, mentre $\cos z$ cresce esponenzialmente per $y \to +\infty$.

</details>

---

> [!NOTE]
> **🎯 Capitolo 9 in 30 secondi.** Una superficie regolare è $\Sigma = \Phi(D)$ con $\Phi_u \times \Phi_v \ne 0$: il prodotto vettoriale dà la normale e la sua norma l'elemento d'area $\dd\sigma = \norm{\Phi_u \times \Phi_v}\dd u\dd v$. Il **flusso** di $F$ è $\iint_\Sigma\langle F, \nu\rangle\dd\sigma$. I due teoremi finali generalizzano quelli del piano: **Stokes** (flusso del rotore = lavoro sul bordo) e **divergenza** (integrale triplo della divergenza = flusso uscente dal bordo). Per gli integrali tripli: **fili** o **strati**, e coordinate **cilindriche** ($\rho$) o **sferiche** ($r^2\sin\varphi$).

## 30. Superfici, area e flusso

📖 Dispense §9.1

> [!PREREQ]
> [Varietà e spazio tangente](#_15-varietà-spazio-tangente-e-spazio-normale), [cambiamento di variabili](#_23-cambiamento-di-variabili-e-simmetrie), geometria: prodotto vettoriale.

> [!DEF]
> **Superficie parametrica regolare** (📖 Def. 9.1.1). $\Sigma = \Phi(D) \subseteq \R^3$, con $D \subseteq \R^2$ dominio regolare, $\Phi \in C^1(\overline D, \R^3)$ iniettiva all'interno di $D$ e $D\Phi$ di **rango 2** (cioè $\Phi_u \times \Phi_v \ne 0$).
> - Piano tangente in $\Phi(u_0, v_0)$: generato da $\Phi_u$ e $\Phi_v$.
> - Versore normale: $\nu = \dfrac{\Phi_u \times \Phi_v}{\norm{\Phi_u \times \Phi_v}}$.

> [!DEF]
> - **Area** (📖 Def. 9.1.8): $\displaystyle\operatorname{Area}(\Sigma) = \iint_D\norm{\Phi_u \times \Phi_v}\dd u\dd v$.
> - **Integrale superficiale** (📖 Def. 9.1.12): $\displaystyle\iint_\Sigma f\dd\sigma = \iint_D f(\Phi(u,v))\,\norm{\Phi_u \times \Phi_v}\dd u\dd v$.
> - **Flusso** (📖 Def. 9.1.14) di $F$ attraverso $\Sigma$ orientata da $\nu$:
> $$\iint_\Sigma\langle F, \nu\rangle\dd\sigma = \iint_D\langle F(\Phi(u,v)), \Phi_u \times \Phi_v\rangle\dd u\dd v .$$

> [!TIP]
> **Intuizione:** $\norm{\Phi_u \times \Phi_v}$ è l'area del parallelogramma generato dai due vettori tangenti (📖 Oss. 9.1.9): un rettangolino $\dd u\dd v$ diventa un pezzetto di superficie di area $\norm{\Phi_u \times \Phi_v}\dd u\dd v$. È l'analogo di $\norm{\varphi'}\dd t$ per le curve. Nel flusso la norma si semplifica con quella di $\nu$.

| Superficie | $\Phi$ | $\Phi_u \times \Phi_v$ | $\dd\sigma$ |
|---|---|---|---|
| grafico $z = g(x,y)$ | $(x, y, g)$ | $(-g_x, -g_y, 1)$ | $\sqrt{1 + g_x^2 + g_y^2}\dd x\dd y$ |
| sfera di raggio $R$ | $R(\sin\varphi\cos\theta, \sin\varphi\sin\theta, \cos\varphi)$ | $R\sin\varphi\cdot\Phi$ | $R^2\sin\varphi\dd\varphi\dd\theta$ |
| cilindro di raggio $R$ | $(R\cos\theta, R\sin\theta, z)$ | $(R\cos\theta, R\sin\theta, 0)$ | $R\dd\theta\dd z$ |

**Esempio.** Area della sfera unitaria: $\int_0^{2\pi}\!\!\int_0^\pi\sin\varphi\dd\varphi\dd\theta = 2\pi\cdot2 = 4\pi$. ✓

> [!DEF]
> **Orientabilità** (📖 §9.1). $\Sigma$ è orientabile se si può scegliere $\nu$ con continuità su tutta la superficie. Il **nastro di Möbius** (📖 Es. 9.1.17) non lo è: percorrendo la linea centrale si torna al punto di partenza con la normale rovesciata. Il flusso ha senso solo su superfici orientate.

> [!WARNING]
> **Attenzione:** cambiando parametrizzazione l'area e $\iint f\dd\sigma$ non cambiano, il flusso **cambia segno** se la nuova parametrizzazione inverte la normale (📖 Oss. 9.1.15). Controlla sempre che $\Phi_u \times \Phi_v$ punti dalla parte richiesta (per esempio "uscente"): con la sfera parametrizzata come sopra la normale è uscente, scambiando $\varphi$ e $\theta$ diventa entrante.

---

## 31. Teorema di Stokes

📖 Dispense §9.2

> [!PREREQ]
> [Superfici e flusso](#_30-superfici-area-e-flusso), [rotore](#_21-forme-chiuse-rotore-e-omotopia), [Stokes nel piano](#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano).

> [!DEF]
> **Superficie regolare con bordo** (📖 Def. 9.2.1). $\Sigma = \Phi(D)$ con $\Phi$ regolare e iniettiva fino al bordo di $D$; il bordo $\partial\Sigma = \Phi(\partial D)$. L'**orientazione positiva** $\partial\Sigma^+$ è quella indotta da $\partial D^+$: camminando lungo il bordo con la testa nella direzione di $\nu$, la superficie resta a **sinistra** (regola della mano destra, 📖 Oss. 9.2.4).

> [!THM]
> **Teorema di Stokes** (📖 Teor. 9.2.5). Sia $\Sigma$ una superficie regolare con bordo, contenuta in un aperto $\Omega$, e $F \in C^1(\Omega, \R^3)$. Allora
> $$\iint_\Sigma\langle\operatorname{curl}F, \nu\rangle\dd\sigma = \int_{\partial\Sigma^+}\langle F, T\rangle\dd s .$$
> Il flusso del rotore dipende solo dal bordo.

<details>
<summary>📜 Idea della dimostrazione</summary>

Si riporta tutto su $D$ con $\Phi$. Il lavoro su $\partial\Sigma^+$ diventa l'integrale su $\partial D^+$ della forma $\langle F(\Phi), \Phi_u\rangle\dd u + \langle F(\Phi), \Phi_v\rangle\dd v$. Applicando la [formula di Stokes nel piano](#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano) a questa forma, e calcolando con la catena e Schwarz
$$\partial_u\langle F(\Phi), \Phi_v\rangle - \partial_v\langle F(\Phi), \Phi_u\rangle = \langle\operatorname{curl}F(\Phi), \Phi_u \times \Phi_v\rangle ,$$
si ottiene esattamente il flusso del rotore. $\square$

</details>

> [!TIP]
> **Strategia di attacco:**
> - Se è richiesto il flusso del rotore su una superficie complicata, calcola il **lavoro sul bordo**; oppure sostituisci la superficie con una più semplice (un disco) con lo **stesso bordo**: il risultato non cambia.
> - Se è richiesto il lavoro su una curva chiusa nello spazio, scegli una superficie che la abbia come bordo e calcola il flusso del rotore.
> - Se $\operatorname{curl}F = 0$ su un aperto semplicemente connesso, il lavoro su ogni curva chiusa è zero.

**Esempio.** $F = (-y, x, 0)$ sulla semisfera $\Sigma = \{x^2 + y^2 + z^2 = 1,\ z \ge 0\}$ con normale uscente. $\operatorname{curl}F = (0, 0, 2)$. Il bordo è la circonferenza unitaria nel piano $z = 0$, positiva in senso antiorario (visto dall'alto):
$$\int_{\partial\Sigma^+}\langle F, T\rangle\dd s = \int_0^{2\pi}(\sin^2 t + \cos^2 t)\dd t = 2\pi .$$
Controllo col disco piatto $\{z = 0,\ x^2 + y^2 \le 1\}$, $\nu = (0,0,1)$, stesso bordo: $\iint 2\dd x\dd y = 2\pi$. ✓

---

## 32. Integrali tripli e coordinate cilindriche e sferiche

📖 Dispense §9.3

> [!PREREQ]
> [Integrali doppi](#_22-integrali-doppi), [cambiamento di variabili](#_23-cambiamento-di-variabili-e-simmetrie).

Ci sono due strategie di riduzione, e scegliere quella giusta è metà dell'esercizio.

> [!THM]
> **Integrazione per fili.** Se $E = \{(x,y,z) : (x,y) \in D,\ g_1(x,y) \le z \le g_2(x,y)\}$:
> $$\iiint_E f\dd x\dd y\dd z = \iint_D\Big(\int_{g_1(x,y)}^{g_2(x,y)}f\dd z\Big)\dd x\dd y .$$
> **Integrazione per strati.** Se $E = \{z \in [c,d],\ (x,y) \in E_z\}$, con $E_z$ la sezione a quota $z$:
> $$\iiint_E f\dd x\dd y\dd z = \int_c^d\Big(\iint_{E_z}f\dd x\dd y\Big)\dd z .$$

Con $f = 1$, gli strati danno il **principio di Cavalieri** (📖 Oss. 9.3.6): $\operatorname{Vol}(E) = \int_c^d\operatorname{Area}(E_z)\dd z$.

> [!TIP]
> **Strategia di attacco:** usa gli **strati** quando $f$ dipende solo da $z$ e le sezioni hanno area facile (dischi, quadrati). Usa i **fili** quando $E$ è compreso tra due grafici. Fai entrambi quando puoi: è la verifica migliore.

**Esempio (due metodi).** $E = \{x^2 + y^2 \le z \le 1\}$.
- *Strati:* $E_z$ è il disco di raggio $\sqrt z$, area $\pi z$: $\operatorname{Vol} = \int_0^1\pi z\dd z = \frac\pi2$.
- *Fili in cilindriche:* $\int_0^{2\pi}\!\!\int_0^1(1 - \rho^2)\rho\dd\rho\dd\theta = 2\pi\big(\tfrac12 - \tfrac14\big) = \frac\pi2$. ✓

| Coordinate | Trasformazione | $\abs{J}$ | Quando usarle |
|---|---|---|---|
| cilindriche | $x = \rho\cos\theta$, $y = \rho\sin\theta$, $z = z$ | $\rho$ | paraboloidi, cilindri, coni con asse $z$ |
| sferiche | $x = r\sin\varphi\cos\theta$, $y = r\sin\varphi\sin\theta$, $z = r\cos\varphi$ | $r^2\sin\varphi$ | sfere, coni con vertice nell'origine |

Nelle sferiche $r \ge 0$, $\varphi \in [0, \pi]$ (angolo dall'asse $z$), $\theta \in [0, 2\pi)$. Volume della palla: $\int_0^{2\pi}\!\!\int_0^\pi\!\!\int_0^R r^2\sin\varphi\dd r\dd\varphi\dd\theta = \frac43\pi R^3$.

> [!WARNING]
> **Attenzione:** in sferiche il Jacobiano è $r^2\sin\varphi$, con $\varphi$ l'angolo **dall'asse $z$**. Alcuni testi scambiano i nomi degli angoli o misurano la latitudine dall'equatore (e allora compare $\cos$): controlla la convenzione prima di scrivere il fattore.

---

## 33. Teorema della divergenza

📖 Dispense §9.4

> [!PREREQ]
> [Flusso](#_30-superfici-area-e-flusso), [integrali tripli](#_32-integrali-tripli-e-coordinate-cilindriche-e-sferiche), [divergenza nel piano](#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano).

> [!DEF]
> **Divergenza** di $F = (F_1, F_2, F_3)$: $\operatorname{div}F = \partial_x F_1 + \partial_y F_2 + \partial_z F_3$. Misura quanto "esce" dal punto per unità di volume (sorgente se $> 0$, pozzo se $< 0$).

> [!THM]
> **Teorema della divergenza** (📖 Teor. 9.4.1). Sia $\Omega \subseteq \R^3$ un dominio regolare il cui bordo $\partial\Omega$ è una superficie regolare a pezzi con normale **esterna** $\nu$, e sia $F$ di classe $C^1$ su $\overline\Omega$. Allora
> $$\iiint_\Omega\operatorname{div}F\dd x\dd y\dd z = \iint_{\partial\Omega}\langle F, \nu\rangle\dd\sigma .$$

<details>
<summary>📜 Idea della dimostrazione</summary>

Per linearità basta il termine $\iiint\partial_z F_3 = \iint_{\partial\Omega}F_3\nu_3\dd\sigma$ su un dominio normale rispetto a $z$, $\{(x,y) \in D,\ g_1 \le z \le g_2\}$. Integrando per fili, $\iiint\partial_z F_3 = \iint_D\big[F_3(x,y,g_2) - F_3(x,y,g_1)\big]\dd x\dd y$. Sul grafico superiore la normale esterna è $(-g_{2,x}, -g_{2,y}, 1)/\sqrt{\cdot}$, quindi $\nu_3\dd\sigma = \dd x\dd y$; su quello inferiore $\nu_3\dd\sigma = -\dd x\dd y$; sulle pareti verticali $\nu_3 = 0$. Si ottiene lo stesso risultato. È la versione in tre dimensioni della dimostrazione di [Gauss–Green](#_24-formule-di-gaussgreen-stokes-e-divergenza-nel-piano). $\square$

</details>

**Esempio.** Flusso uscente di $F = (x, y, z)$ dalla sfera unitaria. $\operatorname{div}F = 3$, quindi il flusso è $3\cdot\frac43\pi = 4\pi$. Controllo diretto: sulla sfera $\nu = (x,y,z)$, $\langle F, \nu\rangle = 1$, e il flusso è l'area $4\pi$. ✓

> [!TIP]
> **Strategia di attacco:**
> - Flusso uscente da una superficie **chiusa**: quasi sempre conviene la divergenza.
> - Flusso attraverso una superficie **aperta** (per esempio un paraboloide senza tappo): **chiudila** con una superficie semplice (un disco), applica la divergenza al solido e sottrai il flusso attraverso il tappo, con la normale giusta.
> - Se $\operatorname{div}F = 0$, il flusso attraverso superfici con lo stesso bordo è lo stesso.

> [!WARNING]
> **Attenzione:** come nel piano, $F$ deve essere $C^1$ in **tutto** $\Omega$. Per il campo coulombiano $F = x/\norm{x}^3$ si ha $\operatorname{div}F = 0$ fuori dall'origine, ma il flusso uscente da ogni sfera centrata nell'origine è $4\pi$, non $0$: l'origine è una sorgente puntiforme. È la legge di Gauss dell'elettrostatica.

### ✅ Verifica veloce – Capitolo 9

<details>
<summary>1. Qual è l'elemento d'area di un grafico z = g(x,y)?</summary>

$\dd\sigma = \sqrt{1 + g_x^2 + g_y^2}\dd x\dd y$, dalla norma di $\Phi_x \times \Phi_y = (-g_x, -g_y, 1)$.

</details>

<details>
<summary>2. Due superfici diverse con lo stesso bordo: il flusso del rotore è lo stesso?</summary>

Sì, se sono orientate in modo coerente con lo stesso bordo orientato: per Stokes entrambi i flussi sono uguali al lavoro di $F$ sul bordo.

</details>

<details>
<summary>3. Il flusso di un campo a divergenza nulla attraverso una superficie chiusa è sempre zero?</summary>

Solo se il campo è $C^1$ in tutto il solido racchiuso. Il campo coulombiano ha divergenza nulla fuori dall'origine ma flusso $4\pi$ attraverso ogni sfera che la contiene.

</details>

---

## 📚 Complementi

Questi argomenti non fanno parte delle dispense di Analisi II, ma restano qui perché altre materie del sito (Analisi reale, Equazioni differenziali, Fisica matematica, Fisica II) li richiamano.

## A1. Convergenza puntuale e uniforme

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

## A2. Serie di funzioni e criterio di Weierstrass

> [!PREREQ]
> [Convergenza uniforme](#a1-convergenza-puntuale-e-uniforme), Analisi I: serie numeriche e criteri di convergenza.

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

## A3. Serie di Fourier

> [!PREREQ]
> [Serie di funzioni](#a2-serie-di-funzioni-e-criterio-di-weierstrass), Analisi I: integrali di funzioni trigonometriche.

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
## A4. Integrali impropri in più variabili

> [!PREREQ]
> [Cambio di variabili](#_23-cambiamento-di-variabili-e-simmetrie), Analisi I: integrali impropri.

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
usando come successione esaustiva i dischi di raggio $R$ e le [coordinate polari](#_23-cambiamento-di-variabili-e-simmetrie). Poiché $I > 0$, $I = \sqrt\pi$. $\square$

> [!TIP]
> **Criterio di confronto con le potenze.** In $\R^n$, $\displaystyle\int_{\norm{x}\ge1}\frac{1}{\norm{x}^\alpha}$ converge se e solo se $\alpha > n$, e $\displaystyle\int_{\norm{x}\le1}\frac{1}{\norm{x}^\alpha}$ converge se e solo se $\alpha < n$. In polari ($n = 2$) si riduce a $\int\rho^{1-\alpha}\dd\rho$.

---

## A5. Equazioni differenziali: esistenza e unicità

> [!PREREQ]
> [Convergenza uniforme](#a1-convergenza-puntuale-e-uniforme), Analisi I: integrali.

Problema di Cauchy: $y' = f(t, y)$, $y(t_0) = y_0$, con $f$ definita in un intorno di $(t_0, y_0)$.

> [!THM]
> **Teorema di esistenza e unicità locale (Cauchy–Lipschitz).** Se $f$ è continua e **localmente lipschitziana in $y$** uniformemente in $t$ (vale per esempio se $\partial_y f$ è continua), allora esiste $\delta > 0$ e un'unica soluzione $y \in C^1([t_0 - \delta, t_0 + \delta])$.

**Idea della dimostrazione.** Il problema equivale all'equazione integrale $y(t) = y_0 + \int_{t_0}^t f(s, y(s))\dd s$. Le **iterate di Picard** $y_{k+1}(t) = y_0 + \int_{t_0}^t f(s, y_k(s))\dd s$ convergono uniformemente su un intervallo piccolo, perché la condizione di Lipschitz rende la mappa una contrazione nella norma del sup. Il limite uniforme è la soluzione. $\square$

> [!WARNING]
> **Attenzione:** senza Lipschitz l'unicità può cadere. Per $y' = 2\sqrt{\abs y}$, $y(0) = 0$ sono soluzioni sia $y \equiv 0$ sia $y = t^2$ per $t \ge 0$: $\sqrt{\abs y}$ non è lipschitziana vicino a $0$.

---

## A6. Lineari del secondo ordine a coefficienti costanti

> [!PREREQ]
> [Esistenza e unicità](#a5-equazioni-differenziali-esistenza-e-unicità), numeri complessi, formula di Eulero $e^{i\beta x} = \cos\beta x + i\sin\beta x$.

Equazione: $y'' + a\,y' + b\,y = g(x)$. Le soluzioni sono $y = y_{\text{om}} + y_p$: la soluzione generale dell'omogenea più **una** soluzione particolare.

> [!THM]
> **Omogenea.** Siano $\lambda_{1,2}$ le radici di $\lambda^2 + a\lambda + b = 0$.
>
> | Radici | Soluzione generale |
> |---|---|
> | reali distinte | $c_1e^{\lambda_1x} + c_2e^{\lambda_2x}$ |
> | reale doppia $\lambda$ | $(c_1 + c_2x)\,e^{\lambda x}$ |
> | complesse $\alpha\pm i\beta$ | $e^{\alpha x}\big(c_1\cos\beta x + c_2\sin\beta x\big)$ |

**Perché.** Sostituendo $y = e^{\lambda x}$ si ottiene $(\lambda^2 + a\lambda + b)e^{\lambda x} = 0$. Nel caso doppio, $xe^{\lambda x}$ è soluzione perché $\lambda$ annulla anche la derivata del polinomio caratteristico. Lo spazio delle soluzioni ha dimensione $2$ per il [teorema di unicità](#a5-equazioni-differenziali-esistenza-e-unicità) (una soluzione è determinata da $y(x_0)$ e $y'(x_0)$).

> [!THM]
> **Metodo di somiglianza.** Se $g(x) = e^{\mu x}\,p(x)$ con $p$ polinomio di grado $m$, si cerca
> $$y_p = x^s\,e^{\mu x}\,q(x),$$
> con $q$ polinomio di grado $m$ e $s$ la molteplicità di $\mu$ come radice del polinomio caratteristico ($s = 0$ se non è radice). Per $g = e^{\alpha x}(\cos\beta x$ o $\sin\beta x)$ si usa $\mu = \alpha + i\beta$ e si prendono entrambi seno e coseno in $y_p$.

> [!WARNING]
> **Attenzione – risonanza.** Se $\mu$ è radice caratteristica e dimentichi il fattore $x^s$, sostituendo ottieni $0 = g(x)$: impossibile. È il segnale che serve moltiplicare per $x$.

> [!TIP]
> **Strategia di attacco:** (1) polinomio caratteristico e omogenea; (2) particolare per somiglianza (controlla la risonanza!); (3) solo **alla fine** imponi le condizioni iniziali alla soluzione generale completa; (4) verifica sostituendo.
