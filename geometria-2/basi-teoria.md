# 🧱 Geometria II – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Topologia generale**
1. [Spazi topologici e basi](#_1-spazi-topologici-e-basi)
2. [Chiusura, interno, sottospazi](#_2-chiusura-interno-sottospazi)
3. [Funzioni continue e omeomorfismi](#_3-funzioni-continue-e-omeomorfismi)
4. [Topologia prodotto](#_4-topologia-prodotto)
5. [Topologia quoziente](#_5-topologia-quoziente)
6. [Assiomi di separazione](#_6-assiomi-di-separazione)
7. [Compattezza](#_7-compattezza)
8. [Connessione e connessione per archi](#_8-connessione-e-connessione-per-archi)
9. [Spazi metrici e completezza](#_9-spazi-metrici-e-completezza)

**Topologia algebrica**
10. [Omotopia e spazi contraibili](#_10-omotopia-e-spazi-contraibili)
11. [Gruppo fondamentale](#_11-gruppo-fondamentale)
12. [Rivestimenti e sollevamenti](#_12-rivestimenti-e-sollevamenti)
13. [Gruppo fondamentale della circonferenza](#_13-gruppo-fondamentale-della-circonferenza)
14. [Applicazioni: Brouwer e teorema fondamentale dell'algebra](#_14-applicazioni-brouwer-e-teorema-fondamentale-dellalgebra)
15. [Teorema di Seifert e van Kampen](#_15-teorema-di-seifert-e-van-kampen)

**Geometria differenziale**
16. [Curve nello spazio](#_16-curve-nello-spazio)
17. [Superfici e curvatura di Gauss](#_17-superfici-e-curvatura-di-gauss)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta; durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

---

## 1. Spazi topologici e basi

> [!PREREQ]
> Insiemi aperti in $\R^n$: [Analisi II – Topologia dello spazio euclideo](/analisi-2/basi-teoria.md#_5-limiti-e-continuità-in-più-variabili).

> [!DEF]
> Una **topologia** su un insieme $X$ è una famiglia $\tau$ di sottoinsiemi (gli **aperti**) tale che:
> 1. $\emptyset,X\in\tau$;
> 2. l'unione di una famiglia qualsiasi di aperti è un aperto;
> 3. l'intersezione di un numero **finito** di aperti è un aperto.
>
> I **chiusi** sono i complementari degli aperti.

**Esempi.**
- **Discreta** $\tau=\mathcal P(X)$; **banale** $\tau=\{\emptyset,X\}$.
- **Euclidea** su $\R^n$: aperti nel senso delle palle.
- **Cofinita**: aperti sono $\emptyset$ e i complementari degli insiemi finiti.
- **Metrica**: data una distanza $d$, $U$ è aperto se per ogni $x\in U$ c'è $r>0$ con $B(x,r)\subset U$.

> [!DEF]
> Una **base** di $\tau$ è una famiglia $\mathcal B\subset\tau$ tale che ogni aperto è unione di elementi di $\mathcal B$.

> [!THM]
> Una famiglia $\mathcal B$ di sottoinsiemi di $X$ è base di una topologia se e solo se
> 1. $\bigcup\mathcal B=X$;
> 2. per ogni $B_1,B_2\in\mathcal B$ e $x\in B_1\cap B_2$ esiste $B_3\in\mathcal B$ con $x\in B_3\subset B_1\cap B_2$.

*Idea della prova:* si definisce $\tau$ come l'insieme delle unioni di elementi di $\mathcal B$; la condizione 2 serve esattamente a rendere $\tau$ chiusa per intersezioni finite.

> [!WARNING]
> **Attenzione:** l'intersezione di infiniti aperti non è in generale aperta: $\bigcap_n\left(-\frac1n,\frac1n\right)=\{0\}$ in $\R$.

---

## 2. Chiusura, interno, sottospazi

> [!PREREQ]
> [Mattoncino 1](#_1-spazi-topologici-e-basi).

> [!DEF]
> Per $A\subset X$:
> - **interno** $\mathring A$: il più grande aperto contenuto in $A$;
> - **chiusura** $\overline A$: il più piccolo chiuso contenente $A$;
> - **frontiera** $\partial A=\overline A\setminus\mathring A$;
> - $A$ è **denso** se $\overline A=X$.

**Caratterizzazione.** $x\in\overline A$ se e solo se ogni intorno di $x$ interseca $A$. In uno spazio metrico, se e solo se $x$ è limite di una successione di punti di $A$.

> [!DEF]
> **Topologia di sottospazio.** Se $Y\subset X$, gli aperti di $Y$ sono le intersezioni $U\cap Y$ con $U$ aperto di $X$.

> [!WARNING]
> **Attenzione:** "aperto" dipende dallo spazio ambiente. $[0,1)$ non è aperto in $\R$, ma è aperto nel sottospazio $[0,2]$ perché vale $(-1,1)\cap[0,2]$.

---

## 3. Funzioni continue e omeomorfismi

> [!PREREQ]
> [Mattoncini 1](#_1-spazi-topologici-e-basi) e [2](#_2-chiusura-interno-sottospazi).

> [!DEF]
> $f:X\to Y$ è **continua** se la controimmagine di ogni aperto di $Y$ è aperta in $X$. Un **omeomorfismo** è una biiezione continua con inversa continua.

> [!THM]
> Sono equivalenti:
> 1. $f$ è continua;
> 2. la controimmagine di ogni chiuso è chiusa;
> 3. $f(\overline A)\subset\overline{f(A)}$ per ogni $A\subset X$;
> 4. la controimmagine di ogni aperto di una base di $Y$ è aperta.

**Dimostrazione (1 ⇒ 3).** Sia $x\in\overline A$ e $V$ un intorno aperto di $f(x)$. Allora $f^{-1}(V)$ è un intorno aperto di $x$, quindi interseca $A$ in un punto $a$; ne segue $f(a)\in V\cap f(A)$. Ogni intorno di $f(x)$ interseca $f(A)$, cioè $f(x)\in\overline{f(A)}$. $\square$

**Invarianti topologici.** Proprietà conservate dagli omeomorfismi: compattezza, connessione, essere di Hausdorff, gruppo fondamentale. Servono a dimostrare che due spazi **non** sono omeomorfi.

> [!WARNING]
> **Attenzione:** una biiezione continua non è sempre un omeomorfismo. Esempio: $[0,2\pi)\to S^1$, $t\mapsto(\cos t,\sin t)$. L'inversa non è continua in $(1,0)$. (Vedi però il [lemma dell'applicazione chiusa](#_7-compattezza).)

---

## 4. Topologia prodotto

> [!PREREQ]
> [Basi](#_1-spazi-topologici-e-basi), [continuità](#_3-funzioni-continue-e-omeomorfismi).

> [!DEF]
> Su $X\times Y$ la **topologia prodotto** ha come base i "rettangoli" $U\times V$, con $U$ aperto di $X$ e $V$ aperto di $Y$.

> [!THM]
> **Proprietà universale.** Le proiezioni $\pi_X,\pi_Y$ sono continue e aperte. Una funzione $f=(f_1,f_2):Z\to X\times Y$ è continua se e solo se $f_1$ e $f_2$ lo sono.

**Dimostrazione.** Se $f$ è continua, $f_i=\pi_i\circ f$ è continua. Viceversa $f^{-1}(U\times V)=f_1^{-1}(U)\cap f_2^{-1}(V)$ è aperto, e basta verificarlo sugli elementi della base. $\square$

La topologia euclidea di $\R^n$ coincide con la topologia prodotto di $n$ copie di $\R$ (palle e cubi si contengono a vicenda).

---

## 5. Topologia quoziente

> [!PREREQ]
> [Continuità](#_3-funzioni-continue-e-omeomorfismi); relazioni di equivalenza.

> [!DEF]
> Sia $\sim$ una relazione di equivalenza su $X$ e $\pi:X\to X/\!\sim$ la proiezione. La **topologia quoziente** dichiara aperto $U\subset X/\!\sim$ se e solo se $\pi^{-1}(U)$ è aperto in $X$. È la topologia più fine che rende $\pi$ continua.

> [!THM]
> **Proprietà universale.** Una funzione $g:X/\!\sim\;\to Z$ è continua se e solo se $g\circ\pi$ è continua.
> Di conseguenza, se $f:X\to Z$ è continua e costante sulle classi, induce un'unica $\bar f$ continua con $f=\bar f\circ\pi$.

**Esempi fondamentali.**
- $[0,1]/(0\sim1)\cong S^1$.
- Quadrato con i lati opposti identificati concordi: **toro** $T^2\cong S^1\times S^1$.
- Un paio di lati identificati concordi e l'altro paio discordi: **bottiglia di Klein**.
- Lati opposti discordi (cioè identificazione antipodale sul bordo del disco): **piano proiettivo reale** $\R P^2$.
- Una sola coppia di lati discordi: **nastro di Möbius**.
- $D^n/\partial D^n\cong S^n$.

**Come si dimostra un omeomorfismo con un quoziente.** Si costruisce $f:X\to Z$ continua, suriettiva, che identifica esattamente i punti equivalenti; poi si usa il lemma: se $X/\!\sim$ è compatto e $Z$ è di Hausdorff, la $\bar f$ biiettiva continua è un omeomorfismo ([mattoncino 7](#_7-compattezza)).

> [!WARNING]
> **Attenzione:** il quoziente di uno spazio di Hausdorff può non essere di Hausdorff. Esempio: la retta con due origini, o $\R/\Q$.

---

## 6. Assiomi di separazione

> [!PREREQ]
> [Mattoncino 1](#_1-spazi-topologici-e-basi).

> [!DEF]
> - **$T_1$:** ogni punto è chiuso.
> - **$T_2$ (Hausdorff):** punti distinti hanno intorni disgiunti.
> - **Regolare ($T_3$):** $T_1$ e un punto e un chiuso che non lo contiene hanno intorni disgiunti.
> - **Normale ($T_4$):** $T_1$ e due chiusi disgiunti hanno intorni disgiunti.

Si ha $T_4\Rightarrow T_3\Rightarrow T_2\Rightarrow T_1$. Gli spazi metrici sono normali.

> [!THM]
> In uno spazio di Hausdorff:
> 1. il limite di una successione, se esiste, è unico;
> 2. la diagonale $\Delta=\{(x,x)\}$ è chiusa in $X\times X$ (e anzi questa è una caratterizzazione);
> 3. i compatti sono chiusi.

**Dimostrazione di 3.** Sia $K$ compatto e $x\notin K$. Per ogni $y\in K$ scelgo intorni disgiunti $U_y\ni x$ e $V_y\ni y$. I $V_y$ ricoprono $K$; ne estraggo un numero finito $V_{y_1},\dots,V_{y_n}$. Allora $U=\bigcap_iU_{y_i}$ è un intorno di $x$ disgiunto da $K$. Il complementare di $K$ è aperto. $\square$

**Esempio non Hausdorff:** la topologia cofinita su un insieme infinito è $T_1$ ma non $T_2$ (due aperti non vuoti si intersecano sempre).

---

## 7. Compattezza

> [!PREREQ]
> [Mattoncini 3](#_3-funzioni-continue-e-omeomorfismi), [4](#_4-topologia-prodotto), [6](#_6-assiomi-di-separazione).

> [!DEF]
> $X$ è **compatto** se ogni ricoprimento aperto ammette un sottoricoprimento finito.

> [!THM]
> 1. L'immagine continua di un compatto è compatta.
> 2. Un chiuso in un compatto è compatto.
> 3. **Heine–Borel:** in $\R^n$ un insieme è compatto se e solo se è chiuso e limitato.
> 4. **Tychonoff (caso finito):** il prodotto di due compatti è compatto.
> 5. **Weierstrass:** una funzione continua da un compatto non vuoto in $\R$ ha massimo e minimo.

**Dimostrazione di 4 (lemma del tubo).** Sia $\mathcal U$ un ricoprimento aperto di $X\times Y$, che posso supporre fatto di rettangoli. Fisso $x\in X$. La fibra $\{x\}\times Y\cong Y$ è compatta, quindi è coperta da finiti rettangoli $U_1\times V_1,\dots,U_k\times V_k$. Allora $W_x=\bigcap_iU_i$ è un intorno di $x$ e il "tubo" $W_x\times Y$ è coperto dagli stessi $k$ rettangoli. I $W_x$ ricoprono $X$ compatto: ne bastano finiti. Unendo i finiti rettangoli di ciascuno si ottiene un sottoricoprimento finito. $\square$

> [!THM]
> **Lemma dell'applicazione chiusa.** Se $f:X\to Y$ è continua, $X$ è compatto e $Y$ è di Hausdorff, allora $f$ è chiusa. In particolare una biiezione continua da un compatto a uno spazio di Hausdorff è un omeomorfismo.

**Dimostrazione.** Se $C\subset X$ è chiuso, è compatto (punto 2); $f(C)$ è compatto (punto 1), quindi chiuso in $Y$ ([mattoncino 6](#_6-assiomi-di-separazione)). Per una biiezione, "chiusa" significa che l'inversa è continua. $\square$

**Negli spazi metrici** compattezza equivale a **compattezza per successioni** (ogni successione ha una sottosuccessione convergente) e anche a "completo e totalmente limitato".

---

## 8. Connessione e connessione per archi

> [!PREREQ]
> [Continuità](#_3-funzioni-continue-e-omeomorfismi).

> [!DEF]
> $X$ è **connesso** se non è unione di due aperti disgiunti non vuoti; equivalentemente, gli unici sottoinsiemi aperti e chiusi sono $\emptyset$ e $X$.
> $X$ è **connesso per archi** se per ogni $x,y$ esiste un cammino continuo $\gamma:[0,1]\to X$ da $x$ a $y$.

> [!THM]
> 1. $[0,1]$ è connesso (e quindi gli intervalli di $\R$ sono esattamente i connessi di $\R$).
> 2. L'immagine continua di un connesso è connessa.
> 3. Connesso per archi implica connesso.
> 4. Un aperto connesso di $\R^n$ è connesso per archi.

**Dimostrazione di 1.** Supponiamo $[0,1]=A\cup B$ con $A,B$ aperti e chiusi, disgiunti, $0\in A$. Sia $s=\sup\{t:[0,t]\subset A\}$. Poiché $A$ è chiuso, $s\in A$. Se $s<1$, poiché $A$ è aperto, un intorno di $s$ è in $A$, contro la definizione di $s$. Quindi $s=1$ e $B=\emptyset$. $\square$

**Dimostrazione di 3.** Se $X=A\cup B$ fosse una sconnessione con $x\in A$ e $y\in B$, e $\gamma$ un cammino da $x$ a $y$, allora $\gamma^{-1}(A)$, $\gamma^{-1}(B)$ sconnetterebbero $[0,1]$. $\square$

**Il controesempio classico.** La **curva seno del topologo**
$$
S=\{(x,\sin(1/x)):0<x\le1\}\cup\big(\{0\}\times[-1,1]\big)
$$
è connessa (chiusura di un connesso) ma non connessa per archi.

**Uso come invariante.** $\R$ e $\R^2$ non sono omeomorfi: togliendo un punto, $\R$ si sconnette e $\R^2$ no.

---

## 9. Spazi metrici e completezza

> [!PREREQ]
> [Mattoncino 1](#_1-spazi-topologici-e-basi); successioni di Cauchy e completezza di $L^p$: [Analisi reale – Completezza e densità](/analisi-reale/basi-teoria.md#_11-completezza-e-densità).

> [!DEF]
> Uno spazio metrico $(X,d)$ è **completo** se ogni successione di Cauchy converge in $X$.

Esempi: $\R^n$ è completo; $\Q$ no; $C([a,b])$ con la norma del sup è completo; un sottoinsieme di uno spazio completo è completo se e solo se è chiuso.

> [!THM]
> **Teorema delle contrazioni (Banach–Caccioppoli).** Se $X$ è completo e $T:X\to X$ soddisfa $d(Tx,Ty)\le k\,d(x,y)$ con $k<1$, allora $T$ ha un unico punto fisso, limite di $x_{n+1}=Tx_n$ per qualunque $x_0$.

**Dimostrazione.** Per induzione $d(x_{n+1},x_n)\le k^nd(x_1,x_0)$, quindi per $m>n$
$$
d(x_m,x_n)\le\sum_{j=n}^{m-1}k^jd(x_1,x_0)\le\frac{k^n}{1-k}\,d(x_1,x_0)\to0 .
$$
La successione è di Cauchy e converge a un $x^*$. $T$ è continua, quindi $Tx^*=\lim Tx_n=x^*$. Se $y^*$ è un altro punto fisso, $d(x^*,y^*)\le k\,d(x^*,y^*)$ forza $d=0$. $\square$

> [!THM]
> **Teorema di Baire.** In uno spazio metrico completo un'unione numerabile di chiusi con interno vuoto ha interno vuoto. Equivalentemente, un'intersezione numerabile di aperti densi è densa.

> [!WARNING]
> **Attenzione:** la completezza **non** è un invariante topologico: $\R$ e $(0,1)$ sono omeomorfi, ma solo il primo è completo (con la metrica euclidea).

---

## 10. Omotopia e spazi contraibili

> [!PREREQ]
> [Continuità](#_3-funzioni-continue-e-omeomorfismi), [prodotto](#_4-topologia-prodotto).

> [!DEF]
> Due funzioni continue $f,g:X\to Y$ sono **omotope** ($f\simeq g$) se esiste $H:X\times[0,1]\to Y$ continua con $H(\cdot,0)=f$ e $H(\cdot,1)=g$.
> $X$ e $Y$ sono **omotopicamente equivalenti** se esistono $f:X\to Y$, $g:Y\to X$ con $g\circ f\simeq\mathrm{id}_X$ e $f\circ g\simeq\mathrm{id}_Y$.
> $X$ è **contraibile** se è omotopicamente equivalente a un punto, cioè $\mathrm{id}_X$ è omotopa a una costante.

- L'omotopia è una relazione di equivalenza (per la transitività si "incollano" due omotopie riscalando il tempo).
- **Insiemi stellati** di $\R^n$ (in particolare i convessi) sono contraibili: $H(x,t)=(1-t)x+tx_0$.
- **Retratto di deformazione:** $A\subset X$ è retratto di deformazione se c'è un'omotopia tra $\mathrm{id}_X$ e una retrazione su $A$ che fissa $A$. Esempi: $S^{n-1}$ è retratto di deformazione di $\R^n\setminus\{0\}$; la circonferenza centrale lo è del nastro di Möbius e del cilindro.

> [!TIP]
> **Intuizione:** l'equivalenza omotopica permette di "schiacciare" e "allargare", ma non di strappare o incollare. Un disco, una palla e $\R^n$ sono indistinguibili per l'omotopia; un cerchio e una corona circolare pure.

**🎬 In movimento.** Un laccio si deforma con continuità in un altro nel piano bucato. Se a metà strada dovrebbe attraversare il buco, l'omotopia non esiste: lo dice l'indice di avvolgimento.

<div class="anim" id="anim-omotopia" data-anim="omotopia" data-preset="contr">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 11. Gruppo fondamentale

> [!PREREQ]
> [Mattoncino 10](#_10-omotopia-e-spazi-contraibili); gruppi: [Algebra I – Gruppi e sottogruppi](/algebra-1/basi-teoria.md#_4-gruppi-e-sottogruppi), [omomorfismi](rif:algebra-1/omomorfismo).

> [!DEF]
> Un **laccio** in $x_0$ è un cammino $\gamma:[0,1]\to X$ con $\gamma(0)=\gamma(1)=x_0$. Due lacci sono omotopi se esiste un'omotopia **che tiene fissi gli estremi** in ogni istante.
> Il **gruppo fondamentale** $\pi_1(X,x_0)$ è l'insieme delle classi di omotopia di lacci in $x_0$, con il prodotto
> $$
> (\alpha*\beta)(s)=\begin{cases}\alpha(2s) & 0\le s\le\frac12\\ \beta(2s-1) & \frac12\le s\le1\end{cases}
> $$

> [!THM]
> 1. $[\alpha][\beta]=[\alpha*\beta]$ è ben definito e rende $\pi_1(X,x_0)$ un gruppo, con neutro il laccio costante e inverso $\bar\gamma(s)=\gamma(1-s)$.
> 2. Se $X$ è connesso per archi, $\pi_1(X,x_0)\cong\pi_1(X,x_1)$ per ogni coppia di punti base (isomorfismo $[\gamma]\mapsto[\bar h*\gamma*h]$ con $h$ cammino da $x_0$ a $x_1$).
> 3. **Funtorialità:** $f:X\to Y$ continua induce un omomorfismo $f_*:\pi_1(X,x_0)\to\pi_1(Y,f(x_0))$, $[\gamma]\mapsto[f\circ\gamma]$, con $(g\circ f)_*=g_*\circ f_*$ e $(\mathrm{id})_*=\mathrm{id}$.
> 4. Spazi omotopicamente equivalenti (connessi per archi) hanno gruppi fondamentali isomorfi.

*Idea della prova di 1:* l'associatività vale solo a meno di omotopia: $(\alpha*\beta)*\gamma$ e $\alpha*(\beta*\gamma)$ percorrono gli stessi cammini con velocità diverse, e si passa dall'uno all'altro con una riparametrizzazione lineare a tratti.

**Conseguenze immediate.**
- Uno spazio contraibile è **semplicemente connesso**: $\pi_1=\{1\}$.
- $\pi_1(X\times Y)\cong\pi_1(X)\times\pi_1(Y)$ (un laccio nel prodotto è una coppia di lacci).
- Se $A$ è un **retratto** di $X$ (con retrazione $r$, $r\circ i=\mathrm{id}_A$), allora $i_*$ è iniettivo e $r_*$ suriettivo.

---

## 12. Rivestimenti e sollevamenti

> [!PREREQ]
> [Mattoncino 11](#_11-gruppo-fondamentale).

> [!DEF]
> Una funzione continua e suriettiva $p:\tilde X\to X$ è un **rivestimento** se ogni $x\in X$ ha un intorno aperto $U$ **ben ricoperto**: $p^{-1}(U)$ è unione disgiunta di aperti, ognuno mandato omeomorficamente su $U$ da $p$.

Esempi: $p:\R\to S^1$, $t\mapsto e^{2\pi it}$; $z\mapsto z^n$ su $S^1$; $S^n\to\R P^n$ (a due fogli); $\R^2\to T^2$.

> [!THM]
> **Sollevamento dei cammini.** Dato un cammino $\gamma$ in $X$ che parte da $x_0$ e un punto $\tilde x_0\in p^{-1}(x_0)$, esiste un unico cammino $\tilde\gamma$ in $\tilde X$ con $p\circ\tilde\gamma=\gamma$ e $\tilde\gamma(0)=\tilde x_0$.
> **Sollevamento delle omotopie.** Lo stesso vale per le omotopie $H:[0,1]^2\to X$. In particolare due cammini omotopi (a estremi fissi) hanno sollevamenti con lo stesso punto finale.

**Dimostrazione (esistenza per i cammini).** Per il lemma del numero di Lebesgue applicato al ricoprimento $\{\gamma^{-1}(U)\}$ con $U$ ben ricoperti, esiste una suddivisione $0=s_0<\dots<s_k=1$ con ogni $\gamma([s_{i},s_{i+1}])$ contenuto in un $U_i$ ben ricoperto. Si procede per induzione: noto $\tilde\gamma(s_i)$, si sceglie il foglio di $p^{-1}(U_i)$ che lo contiene e si pone $\tilde\gamma=(p|_{\text{foglio}})^{-1}\circ\gamma$ su $[s_i,s_{i+1}]$. L'unicità segue perché l'insieme dove due sollevamenti coincidono è aperto e chiuso in $[0,1]$. $\square$

> [!THM]
> Se $p:\tilde X\to X$ è un rivestimento, $p_*:\pi_1(\tilde X,\tilde x_0)\to\pi_1(X,x_0)$ è **iniettivo**. Se $\tilde X$ è semplicemente connesso, la **monodromia** $[\gamma]\mapsto\tilde\gamma(1)$ è una biiezione tra $\pi_1(X,x_0)$ e la fibra $p^{-1}(x_0)$.

---

## 13. Gruppo fondamentale della circonferenza

> [!PREREQ]
> [Mattoncino 12](#_12-rivestimenti-e-sollevamenti).

> [!THM]
> $$
> \pi_1(S^1,1)\cong\Z,
> $$
> con isomorfismo che manda $n$ nella classe del laccio $\omega_n(s)=e^{2\pi ins}$ (che gira $n$ volte).

**🎬 In movimento.** Il laccio $\gamma$ su $S^1$ (arancione) si solleva in modo unico a un cammino $\tilde\gamma$ sull'elica $\R$ (blu) che parte da $0$. Il punto d'arrivo $\tilde\gamma(1)$ sta nella fibra $p^{-1}(1) = \Z$ ed è il numero di giri: è l'isomorfismo $\pi_1(S^1) \cong \Z$.

<div class="anim" id="anim-rivestimento" data-anim="rivestimento" data-preset="g1">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

**Dimostrazione.** Uso il rivestimento $p:\R\to S^1$, $p(t)=e^{2\pi it}$, con $p^{-1}(1)=\Z$.

*Passo 1 – Definizione del grado.* Per un laccio $\gamma$ in $1$ sia $\tilde\gamma$ il sollevamento con $\tilde\gamma(0)=0$. Poiché $p(\tilde\gamma(1))=1$, si ha $\tilde\gamma(1)\in\Z$. Pongo $\deg\gamma=\tilde\gamma(1)$. È ben definito sulle classi per il sollevamento delle omotopie.

*Passo 2 – Suriettività.* Il sollevamento di $\omega_n$ è $s\mapsto ns$, che termina in $n$.

*Passo 3 – Iniettività.* Se $\deg\gamma=0$, il sollevamento $\tilde\gamma$ è un laccio in $\R$, che è contraibile: $\tilde\gamma\simeq$ costante con l'omotopia lineare $H=(1-t)\tilde\gamma$, e $p\circ H$ mostra che $\gamma$ è banale.

*Passo 4 – Omomorfismo.* Se $\tilde\alpha$ termina in $m$, il sollevamento di $\alpha*\beta$ si ottiene concatenando $\tilde\alpha$ con $m+\tilde\beta$, che termina in $m+n$. Quindi $\deg(\alpha*\beta)=\deg\alpha+\deg\beta$. $\square$

**Conseguenze.**
- $\pi_1(T^2)\cong\Z^2$; $\pi_1(\R^2\setminus\{0\})\cong\Z$ (retratto di deformazione su $S^1$).
- $\R^2$ non è omeomorfo a $\R^n$ per $n\ge3$ (togliendo un punto, $\R^n\setminus\{0\}\simeq S^{n-1}$ è semplicemente connesso per $n\ge3$, come si vede con van Kampen).

---

## 14. Applicazioni: Brouwer e teorema fondamentale dell'algebra

> [!PREREQ]
> [Mattoncini 11](#_11-gruppo-fondamentale) e [13](#_13-gruppo-fondamentale-della-circonferenza).

> [!THM]
> **Non esiste una retrazione** $r:D^2\to S^1$.

**Dimostrazione.** Se esistesse, da $r\circ i=\mathrm{id}_{S^1}$ seguirebbe $r_*\circ i_*=\mathrm{id}_\Z$. Ma $i_*$ passa per $\pi_1(D^2)=\{1\}$, quindi la composizione è nulla. Contraddizione. $\square$

> [!THM]
> **Punto fisso di Brouwer (dimensione 2).** Ogni funzione continua $f:D^2\to D^2$ ha un punto fisso.

**Dimostrazione.** Se $f(x)\neq x$ per ogni $x$, definisco $r(x)$ come il punto in cui la semiretta da $f(x)$ verso $x$ esce da $D^2$. $r$ è continua (la si scrive risolvendo un'equazione di secondo grado con coefficienti continui) e vale $r(x)=x$ su $S^1$: sarebbe una retrazione. $\square$

> [!THM]
> **Teorema fondamentale dell'algebra.** Ogni polinomio non costante a coefficienti complessi ha una radice.

**Dimostrazione.** Posso supporre $P(z)=z^n+a_{n-1}z^{n-1}+\dots+a_0$ con $n\ge1$. Se $P$ non si annulla mai, per ogni $r\ge0$ il laccio
$$
\gamma_r(s)=\frac{P(re^{2\pi is})/P(r)}{\abs{P(re^{2\pi is})/P(r)}}
$$
è in $S^1$ e dipende con continuità da $r$. Quindi $\deg\gamma_r$ non dipende da $r$. Per $r=0$ è costante: grado $0$. Per $r$ grande il termine $z^n$ domina: con l'omotopia $P_t(z)=z^n+t\,(a_{n-1}z^{n-1}+\dots+a_0)$, che non si annulla su $\abs z=r$ se $r>\max(1,\sum\abs{a_i})$, si ottiene grado $n$. Quindi $n=0$, contraddizione. $\square$

---

## 15. Teorema di Seifert e van Kampen

> [!PREREQ]
> [Mattoncino 11](#_11-gruppo-fondamentale); prodotti liberi e presentazioni di gruppi.

> [!THM]
> **Seifert–van Kampen.** Sia $X=U\cup V$ con $U,V$ aperti, $U$, $V$ e $U\cap V$ connessi per archi, $x_0\in U\cap V$. Allora
> $$
> \pi_1(X)\cong\pi_1(U)*_{\pi_1(U\cap V)}\pi_1(V),
> $$
> cioè il prodotto libero di $\pi_1(U)$ e $\pi_1(V)$ quozientato identificando, per ogni $\gamma\in\pi_1(U\cap V)$, le sue immagini in $\pi_1(U)$ e $\pi_1(V)$.

**Casi d'uso.**
- **$U\cap V$ semplicemente connesso:** $\pi_1(X)\cong\pi_1(U)*\pi_1(V)$. Esempio: il "bouquet" di due circonferenze (figura otto) ha $\pi_1\cong\Z*\Z=F_2$, il gruppo libero su due generatori, che non è abeliano.
- **$V$ semplicemente connesso:** $\pi_1(X)\cong\pi_1(U)/\langle\langle\operatorname{im}\pi_1(U\cap V)\rangle\rangle$ (quoziente per il sottogruppo normale generato). È ciò che succede quando si "attacca un disco".
- **Sfere:** $S^n=U\cup V$ con $U,V$ calotte aperte contraibili e $U\cap V\simeq S^{n-1}$ connesso per $n\ge2$: $\pi_1(S^n)=\{1\}$ per $n\ge2$.

**Superfici come poligoni.** Un poligono con lati identificati secondo una parola $w$ ha
$$
\pi_1\cong\langle\text{lettere}\mid w\rangle .
$$

| Superficie | Parola | $\pi_1$ |
|---|---|---|
| sfera $S^2$ | $aa^{-1}$ | $\{1\}$ |
| toro $T^2$ | $aba^{-1}b^{-1}$ | $\Z^2$ |
| piano proiettivo $\R P^2$ | $aa$ | $\Z/2\Z$ |
| bottiglia di Klein | $abab^{-1}$ | $\langle a,b\mid abab^{-1}\rangle$ |
| superficie di genere $g$ | $\prod_i a_ib_ia_i^{-1}b_i^{-1}$ | $\langle a_i,b_i\mid\prod[a_i,b_i]\rangle$ |

L'abelianizzato di $\pi_1$ della superficie orientabile di genere $g$ è $\Z^{2g}$: superfici di genere diverso **non** sono omeomorfe.

---

## 16. Curve nello spazio

> [!PREREQ]
> Curve e lunghezza: [Analisi II – Curve e integrali curvilinei](/analisi-2/basi-teoria.md#_19-integrali-curvilinei-di-funzioni); prodotto vettoriale.

Sia $\gamma:I\to\R^3$ regolare ($\gamma'\neq0$). Si riparametrizza per **lunghezza d'arco** $s$, così $\abs{\gamma'(s)}=1$.

> [!DEF]
> - **Tangente** $\mathbf T=\gamma'$.
> - **Curvatura** $\kappa=\abs{\mathbf T'}$. Se $\kappa>0$, **normale** $\mathbf N=\mathbf T'/\kappa$ e **binormale** $\mathbf B=\mathbf T\times\mathbf N$.
> - **Torsione** $\tau$ definita da $\mathbf B'=-\tau\mathbf N$.

> [!THM]
> **Formule di Frenet–Serret.**
> $$
> \begin{aligned}
> \mathbf T'&=\kappa\mathbf N,\\
> \mathbf N'&=-\kappa\mathbf T+\tau\mathbf B,\\
> \mathbf B'&=-\tau\mathbf N .
> \end{aligned}
> $$

**Dimostrazione.** $(\mathbf T,\mathbf N,\mathbf B)$ è una base ortonormale per ogni $s$, quindi la matrice dei coefficienti delle derivate è antisimmetrica (derivando $\langle e_i,e_j\rangle=\delta_{ij}$). La prima riga è la definizione di $\mathbf N$. $\mathbf B'$ è ortogonale a $\mathbf B$ (norma costante) e a $\mathbf T$, perché $\mathbf B'=\mathbf T'\times\mathbf N+\mathbf T\times\mathbf N'=\mathbf T\times\mathbf N'$. Quindi è parallelo a $\mathbf N$: questo definisce $\tau$. La seconda riga segue per antisimmetria. $\square$

**Formule con parametro qualsiasi:**
$$
\kappa=\frac{\abs{\gamma'\times\gamma''}}{\abs{\gamma'}^3},\qquad
\tau=\frac{(\gamma'\times\gamma'')\cdot\gamma'''}{\abs{\gamma'\times\gamma''}^2}.
$$

> [!THM]
> **Teorema fondamentale delle curve.** Date $\kappa>0$ e $\tau$ continue su un intervallo, esiste una curva parametrizzata per lunghezza d'arco con quelle curvatura e torsione, unica a meno di movimenti rigidi.

*Idea:* Frenet–Serret è un sistema lineare di EDO; esistenza e unicità vengono da Cauchy–Lipschitz.

Fatti da ricordare: $\kappa\equiv0$ se e solo se la curva è un segmento di retta; $\tau\equiv0$ se e solo se la curva è piana; l'elica circolare ha $\kappa$ e $\tau$ costanti.

---

## 17. Superfici e curvatura di Gauss

> [!PREREQ]
> [Mattoncino 16](#_16-curve-nello-spazio); [Analisi II – Superfici](/analisi-2/basi-teoria.md#_30-superfici-area-e-flusso); forme quadratiche e autovalori: [Geometria I – Teorema spettrale](/geometria-1/basi-teoria.md#_8-teorema-spettrale).

Sia $\mathbf x(u,v)$ una superficie regolare ($\mathbf x_u\times\mathbf x_v\neq0$), con normale unitaria $\mathbf n=\frac{\mathbf x_u\times\mathbf x_v}{\abs{\mathbf x_u\times\mathbf x_v}}$.

> [!DEF]
> **Prima forma fondamentale** (misura lunghezze e aree sulla superficie):
> $$
> \mathrm I=E\,\mathrm du^2+2F\,\mathrm du\,\mathrm dv+G\,\mathrm dv^2,
> $$
> con $E=\mathbf x_u\cdot\mathbf x_u$, $F=\mathbf x_u\cdot\mathbf x_v$, $G=\mathbf x_v\cdot\mathbf x_v$. L'elemento d'area è $\sqrt{EG-F^2}\,\mathrm du\,\mathrm dv$.
> **Seconda forma fondamentale** (misura quanto la superficie si piega nello spazio):
> $$
> \mathrm{II}=L\,\mathrm du^2+2M\,\mathrm du\,\mathrm dv+N\,\mathrm dv^2,
> $$
> con $L=\mathbf x_{uu}\cdot\mathbf n$, $M=\mathbf x_{uv}\cdot\mathbf n$, $N=\mathbf x_{vv}\cdot\mathbf n$.

**Curvature.** La curvatura normale nella direzione di un vettore tangente $w$ è $k_n(w)=\mathrm{II}(w)/\mathrm I(w)$. I suoi valori estremi $k_1,k_2$ sono le **curvature principali**: gli autovalori di $\mathrm{II}$ rispetto a $\mathrm I$ (operatore di forma, o di Weingarten).
$$
K=k_1k_2=\frac{LN-M^2}{EG-F^2},\qquad H=\frac{k_1+k_2}{2}=\frac{EN-2FM+GL}{2(EG-F^2)} .
$$

| Segno di $K$ | Punto | Esempio |
|---|---|---|
| $K>0$ | ellittico | sfera, $K=1/R^2$ |
| $K<0$ | iperbolico (sella) | paraboloide iperbolico nell'origine |
| $K=0$ | parabolico o planare | cilindro, piano |

> [!THM]
> **Theorema egregium (Gauss).** La curvatura $K$ dipende solo dalla prima forma fondamentale e dalle sue derivate: è un invariante **intrinseco**, conservato dalle isometrie locali.

Conseguenza: non esiste una carta geografica che conservi le distanze, perché la sfera ($K>0$) non è localmente isometrica al piano ($K=0$). Il cilindro invece sì: si srotola senza deformazioni.

> [!THM]
> **Gauss–Bonnet** (superfici compatte orientabili senza bordo):
> $$
> \int_SK\dd A=2\pi\,\chi(S)=2\pi\,(2-2g).
> $$

Un oggetto metrico (la curvatura) determina un invariante topologico (il genere): è il ponte tra le due metà del corso.
