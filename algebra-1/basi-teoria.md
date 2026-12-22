# 🧱 Algebra I – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Preliminari**

1. [Insiemi, relazioni, quozienti](#_1-insiemi-relazioni-quozienti)
2. [Divisibilità negli interi](#_2-divisibilità-negli-interi)
3. [Congruenze](#_3-congruenze)

**Parte II – Gruppi**

4. [Gruppi e sottogruppi](#_4-gruppi-e-sottogruppi)
5. [Gruppi ciclici e ordine](#_5-gruppi-ciclici-e-ordine)
6. [Laterali e teorema di Lagrange](#_6-laterali-e-teorema-di-lagrange)
7. [Sottogruppi normali e omomorfismi](#_7-sottogruppi-normali-e-omomorfismi)
8. [Teoremi di isomorfismo](#_8-teoremi-di-isomorfismo)
9. [Gruppi di permutazioni](#_9-gruppi-di-permutazioni)
10. [Azioni di gruppo](#_10-azioni-di-gruppo)
11. [Teoremi di Sylow](#_11-teoremi-di-sylow)
12. [Gruppi abeliani finitamente generati](#_12-gruppi-abeliani-finitamente-generati)

**Parte III – Anelli**

13. [Anelli, ideali, quozienti](#_13-anelli-ideali-quozienti)
14. [Ideali primi e massimali](#_14-ideali-primi-e-massimali)
15. [Domini euclidei, PID, UFD](#_15-domini-euclidei-pid-ufd)
16. [Anelli di polinomi e irriducibilità](#_16-anelli-di-polinomi-e-irriducibilità)

**Parte IV – Campi**

17. [Estensioni di campi](#_17-estensioni-di-campi)
18. [Campi di spezzamento e campi finiti](#_18-campi-di-spezzamento-e-campi-finiti)
19. [Cenni di teoria di Galois](#_19-cenni-di-teoria-di-galois)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi sono in [Esercizi simili](/algebra-1/esami-simili.md).

---

## 1. Insiemi, relazioni, quozienti

> [!PREREQ]
> Nessuno: è il punto di partenza.

> [!DEF]
> **Relazione di equivalenza** su $X$: relazione $\sim$ **riflessiva** ($x\sim x$), **simmetrica** ($x\sim y \Rightarrow y\sim x$) e **transitiva** ($x\sim y,\ y\sim z \Rightarrow x\sim z$). La **classe** di $x$ è $[x] = \{y : y\sim x\}$; l'**insieme quoziente** $X/{\sim}$ è l'insieme delle classi.

> [!THM]
> Le classi di equivalenza formano una **partizione** di $X$: sono non vuote, a due a due disgiunte o coincidenti, e la loro unione è $X$. Viceversa, ogni partizione definisce una relazione di equivalenza.

**Dimostrazione.** $x \in [x]$ per la riflessività, quindi le classi sono non vuote e coprono $X$. Se $z \in [x]\cap[y]$, allora $z\sim x$ e $z\sim y$; per simmetria e transitività $x\sim y$, e allora ogni $w\sim x$ soddisfa $w\sim y$: $[x] = [y]$. $\square$

> [!DEF]
> **Funzioni.** $f : X\to Y$ è **iniettiva** se $f(x) = f(x') \Rightarrow x = x'$, **suriettiva** se ogni $y$ ha una controimmagine, **biettiva** se entrambe. Ogni $f$ induce l'equivalenza $x\sim x' \iff f(x) = f(x')$, e $X/{\sim}$ è in biezione con $f(X)$: è il modello di tutti i teoremi di isomorfismo.

---

## 2. Divisibilità negli interi

> [!PREREQ]
> [Relazioni](#_1-insiemi-relazioni-quozienti). Principio del buon ordinamento: ogni sottoinsieme non vuoto di $\N$ ha minimo.

> [!THM]
> **Divisione euclidea.** Per ogni $a \in \Z$ e $b \ge 1$ esistono e sono unici $q, r \in \Z$ con $a = bq + r$ e $0 \le r < b$.

**Dimostrazione.** *Esistenza:* l'insieme $\{a - bq : q\in\Z\}\cap\N$ è non vuoto; sia $r = a - bq$ il suo minimo. Se fosse $r \ge b$, allora $r - b = a - b(q+1) \ge 0$ sarebbe più piccolo: assurdo. *Unicità:* se $bq + r = bq' + r'$, allora $b\abs{q - q'} = \abs{r' - r} < b$, quindi $q = q'$ e $r = r'$. $\square$

> [!THM]
> **Identità di Bézout.** Per $a, b$ non entrambi nulli, $d = \operatorname{MCD}(a,b)$ esiste e si scrive $d = ax + by$ con $x, y\in\Z$. Inoltre $d$ è il **minimo** intero positivo della forma $ax + by$.

**Dimostrazione.** Sia $d$ il minimo positivo di $S = \{ax + by\}$. Dividendo $a = dq + r$, si ha $r = a - (ax + by)q \in S$ e $0 \le r < d$, quindi $r = 0$: $d\mid a$, e allo stesso modo $d\mid b$. Ogni divisore comune di $a$ e $b$ divide $ax + by = d$. Quindi $d$ è il massimo comun divisore. $\square$

> [!TIP]
> **Algoritmo di Euclide esteso:** si divide ripetutamente ($a = bq_1 + r_1$, $b = r_1q_2 + r_2$, …); l'ultimo resto non nullo è il MCD, perché $\operatorname{MCD}(a,b) = \operatorname{MCD}(b, r)$. Poi si **risale** le divisioni sostituendo i resti per scrivere $d = ax + by$.

> [!THM]
> **Lemma di Euclide.** Se $p$ è primo e $p\mid ab$, allora $p\mid a$ oppure $p\mid b$.

**Dimostrazione.** Se $p\nmid a$, allora $\operatorname{MCD}(p, a) = 1$ e per Bézout $1 = px + ay$. Moltiplicando per $b$: $b = pbx + aby$, e $p$ divide entrambi gli addendi. $\square$

> [!THM]
> **Teorema fondamentale dell'aritmetica.** Ogni intero $n \ge 2$ si scrive come prodotto di primi, in modo unico a meno dell'ordine.

L'esistenza si prova per induzione forte; l'unicità con il lemma di Euclide.

---

## 3. Congruenze

> [!PREREQ]
> [Bézout](#_2-divisibilità-negli-interi), [quozienti](#_1-insiemi-relazioni-quozienti).

> [!DEF]
> $a\equiv b \pmod n$ se $n\mid a - b$. È un'equivalenza compatibile con somma e prodotto; il quoziente è l'anello $\Z/n\Z = \{[0], [1], \dots, [n-1]\}$.

> [!THM]
> **Invertibili modulo $n$.** $[a]$ è invertibile in $\Z/n\Z$ se e solo se $\operatorname{MCD}(a, n) = 1$. In particolare $\Z/n\Z$ è un campo se e solo se $n$ è primo.

**Dimostrazione.** Se $ax\equiv1$, allora $ax + ny = 1$ e ogni divisore comune di $a, n$ divide $1$. Viceversa, se il MCD è $1$, Bézout dà $ax + ny = 1$, cioè $[a][x] = [1]$. $\square$

> [!THM]
> **Congruenze lineari.** $ax\equiv b \pmod n$ ha soluzione se e solo se $d = \operatorname{MCD}(a,n)$ divide $b$. In tal caso ci sono esattamente $d$ soluzioni modulo $n$, cioè un'unica soluzione modulo $n/d$.

> [!THM]
> **Teorema cinese del resto.** Se $n_1, \dots, n_k$ sono a due a due coprimi e $N = n_1\cdots n_k$, il sistema $x\equiv a_i \pmod{n_i}$ ha un'unica soluzione modulo $N$. Equivalentemente
> $$\Z/N\Z \cong \Z/n_1\Z\times\dots\times\Z/n_k\Z.$$

**Dimostrazione (costruttiva).** Sia $N_i = N/n_i$. Poiché $\operatorname{MCD}(N_i, n_i) = 1$, esiste $y_i$ con $N_iy_i\equiv1 \pmod{n_i}$. Allora $x = \sum_i a_iN_iy_i$ funziona: modulo $n_j$ tutti i termini con $i\ne j$ si annullano (contengono il fattore $n_j$) e resta $a_jN_jy_j\equiv a_j$. Due soluzioni differiscono per un multiplo di ogni $n_i$, quindi di $N$. $\square$

> [!DEF]
> **Funzione di Eulero.** $\varphi(n) = \#\{1\le a\le n : \operatorname{MCD}(a,n) = 1\}$ è l'ordine del gruppo $(\Z/n\Z)^*$ degli invertibili. Per il teorema cinese $\varphi$ è moltiplicativa su coprimi, e
> $$\varphi(p^k) = p^k - p^{k-1}, \qquad \varphi(n) = n\prod_{p\mid n}\Big(1 - \frac1p\Big).$$

> [!THM]
> **Eulero–Fermat.** Se $\operatorname{MCD}(a, n) = 1$, allora $a^{\varphi(n)}\equiv1 \pmod n$. In particolare (**piccolo Fermat**) $a^{p-1}\equiv1 \pmod p$ per $p$ primo e $p\nmid a$.

La dimostrazione è un'applicazione immediata del [teorema di Lagrange](#_6-laterali-e-teorema-di-lagrange) al gruppo $(\Z/n\Z)^*$.

> [!TIP]
> **Strategia di attacco per $a^k \bmod n$:** riduci l'esponente modulo $\varphi(n)$ (se $a$ e $n$ sono coprimi), poi calcola per quadrati successivi. Se $n$ non è primo, spesso conviene il teorema cinese: calcola modulo i fattori primi e ricomponi.

---

## 4. Gruppi e sottogruppi

> [!PREREQ]
> [Insiemi e funzioni](#_1-insiemi-relazioni-quozienti), [congruenze](#_3-congruenze) per gli esempi.

> [!DEF]
> **Gruppo:** insieme $G$ con un'operazione associativa, un elemento neutro $e$ e un inverso per ogni elemento. È **abeliano** se l'operazione è commutativa.

**Esempi da conoscere.** $(\Z, +)$, $(\Z/n\Z, +)$, $((\Z/n\Z)^*, \cdot)$, $GL_n(\R)$, il gruppo simmetrico $S_n$, il gruppo diedrale $D_n$ delle simmetrie dell'$n$-agono regolare (ordine $2n$), il gruppo dei quaternioni $Q_8$.

> [!THM]
> **Criterio del sottogruppo.** $\emptyset \ne H\subseteq G$ è un sottogruppo se e solo se $a, b\in H \Rightarrow ab^{-1}\in H$. Se $H$ è **finito**, basta la chiusura rispetto al prodotto.

**Perché basta la chiusura nel caso finito.** Se $a\in H$, le potenze $a, a^2, \dots$ stanno in $H$, finito, quindi $a^i = a^j$ con $i < j$, cioè $a^{j-i} = e$. Allora $e\in H$ e $a^{-1} = a^{j-i-1}\in H$. $\square$

> [!NOTE]
> **Intersezione e generati.** L'intersezione di sottogruppi è un sottogruppo. Il sottogruppo **generato** da $S$, $\langle S\rangle$, è il più piccolo sottogruppo che contiene $S$: l'insieme dei prodotti finiti di elementi di $S$ e dei loro inversi.

---

## 5. Gruppi ciclici e ordine

> [!PREREQ]
> [Gruppi e sottogruppi](#_4-gruppi-e-sottogruppi), [divisione euclidea](#_2-divisibilità-negli-interi).

> [!DEF]
> L'**ordine** di $g\in G$ è il minimo $n\ge1$ con $g^n = e$ ($\infty$ se non esiste); coincide con $\abs{\langle g\rangle}$. $G$ è **ciclico** se $G = \langle g\rangle$ per qualche $g$.

> [!THM]
> Se $g$ ha ordine $n$, allora $g^k = e \iff n\mid k$, e
> $$\operatorname{ord}(g^k) = \frac{n}{\operatorname{MCD}(n,k)}.$$

**Dimostrazione della prima.** Dividendo $k = nq + r$ con $0\le r<n$: $g^k = (g^n)^qg^r = g^r$, che vale $e$ se e solo se $r = 0$ per la minimalità di $n$. $\square$

> [!THM]
> **Struttura dei ciclici.** Ogni gruppo ciclico è isomorfo a $\Z$ o a $\Z/n\Z$. Ogni sottogruppo di un ciclico è ciclico. Se $\abs G = n$ ciclico, per **ogni** divisore $d$ di $n$ esiste **un unico** sottogruppo di ordine $d$. I generatori di $\Z/n\Z$ sono le classi $[k]$ con $\operatorname{MCD}(k,n) = 1$: sono $\varphi(n)$.

> [!TIP]
> **Ordine in un prodotto diretto:** $\operatorname{ord}(g, h) = \operatorname{mcm}\big(\operatorname{ord}g, \operatorname{ord}h\big)$. Quindi $\Z/m\Z\times\Z/n\Z$ è ciclico se e solo se $\operatorname{MCD}(m,n) = 1$.

---

## 6. Laterali e teorema di Lagrange

> [!PREREQ]
> [Relazioni di equivalenza](#_1-insiemi-relazioni-quozienti), [sottogruppi](#_4-gruppi-e-sottogruppi).

> [!DEF]
> Per $H\le G$, il **laterale sinistro** di $g$ è $gH = \{gh : h\in H\}$. I laterali sono le classi dell'equivalenza $a\sim b \iff a^{-1}b\in H$. L'**indice** $[G:H]$ è il numero di laterali.

> [!THM]
> **Teorema di Lagrange.** Se $G$ è finito e $H\le G$, allora
> $$\abs G = [G:H]\cdot\abs H.$$
> In particolare l'ordine di ogni sottogruppo, e di ogni elemento, divide $\abs G$.

**Dimostrazione.** I laterali partizionano $G$ (sono classi di equivalenza). Ognuno ha $\abs H$ elementi, perché $h\mapsto gh$ è una biezione $H\to gH$ (inversa $x\mapsto g^{-1}x$). Contando gli elementi: $\abs G = [G:H]\cdot\abs H$. $\square$

**Corollari.**

- $g^{\abs G} = e$ per ogni $g$. Applicato a $(\Z/n\Z)^*$ dà [Eulero–Fermat](#_3-congruenze).
- Ogni gruppo di ordine primo $p$ è ciclico (ogni $g\ne e$ ha ordine $p$), quindi isomorfo a $\Z/p\Z$.

**🎬 In movimento.** In $\Z_n$ il sottogruppo $H = \langle a\rangle$ si ottiene sommando $a$ finché si torna a $0$ (il poligono blu); poi i laterali $H, 1+H, \dots$ si colorano uno alla volta. Sono tutti grandi quanto $H$ e non si sovrappongono: è la dimostrazione del teorema di Lagrange vista dall'alto.

<div class="anim" id="anim-laterali" data-anim="laterali" data-preset="12">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** il viceversa di Lagrange è **falso**. $A_4$ ha ordine $12$ ma non ha sottogruppi di ordine $6$. Per i primi il viceversa vale parzialmente: vedi [Cauchy e Sylow](#_11-teoremi-di-sylow).

---

## 7. Sottogruppi normali e omomorfismi

> [!PREREQ]
> [Laterali](#_6-laterali-e-teorema-di-lagrange).

> [!DEF]
> $N\le G$ è **normale** ($N\trianglelefteq G$) se $gNg^{-1} = N$ per ogni $g$, equivalentemente $gN = Ng$. Allora i laterali formano un gruppo, il **quoziente** $G/N$, con l'operazione $(aN)(bN) = abN$.

**Perché serve la normalità.** Il prodotto è ben definito se non dipende dai rappresentanti: con $a' = an_1$ e $b' = bn_2$ si ha $a'b' = ab\,(b^{-1}n_1b)\,n_2$, che sta in $abN$ proprio perché $b^{-1}n_1b\in N$.

> [!TIP]
> **Criteri pratici di normalità:** ogni sottogruppo di un gruppo abeliano è normale; ogni sottogruppo di **indice 2** è normale (i laterali sinistri e destri sono $H$ e il complementare); il nucleo di un omomorfismo è normale; un sottogruppo che è l'**unico** di un certo ordine è normale.

> [!DEF]
> **Omomorfismo:** $f : G\to G'$ con $f(ab) = f(a)f(b)$. Il **nucleo** $\ker f = f^{-1}(e')$ è un sottogruppo normale di $G$; l'**immagine** è un sottogruppo di $G'$. $f$ è iniettivo se e solo se $\ker f = \{e\}$.

---

## 8. Teoremi di isomorfismo

> [!PREREQ]
> [Quozienti e omomorfismi](#_7-sottogruppi-normali-e-omomorfismi).

> [!THM]
> **Primo teorema di isomorfismo.** Se $f : G\to G'$ è un omomorfismo, allora
> $$G/\ker f \cong f(G).$$

**Dimostrazione.** Si pone $\bar f(a\ker f) = f(a)$. È ben definita e iniettiva perché $a\ker f = b\ker f \iff a^{-1}b\in\ker f \iff f(a) = f(b)$. È un omomorfismo perché $f$ lo è, ed è suriettiva su $f(G)$ per costruzione. $\square$

> [!THM]
> **Secondo teorema.** Se $H\le G$ e $N\trianglelefteq G$, allora $HN\le G$, $H\cap N\trianglelefteq H$ e $H/(H\cap N)\cong HN/N$.
>
> **Terzo teorema.** Se $N\le K$ sono normali in $G$, allora $K/N\trianglelefteq G/N$ e $(G/N)/(K/N)\cong G/K$.
>
> **Teorema di corrispondenza.** I sottogruppi di $G/N$ sono in biezione con i sottogruppi di $G$ che contengono $N$, tramite $K\mapsto K/N$; la biezione conserva inclusioni, indici e normalità.

> [!TIP]
> **Strategia di attacco "dimostra che $G/N\cong Q$":** costruisci un omomorfismo **suriettivo** $G\to Q$ il cui nucleo sia esattamente $N$, poi applica il primo teorema. Esempi: $\det : GL_n\to\R^*$ dà $GL_n/SL_n\cong\R^*$; $\Z\to\Z/n\Z$ dà la definizione stessa di $\Z/n\Z$.

---

## 9. Gruppi di permutazioni

> [!PREREQ]
> [Ordine di un elemento](#_5-gruppi-ciclici-e-ordine), [omomorfismi](#_7-sottogruppi-normali-e-omomorfismi).

> [!THM]
> **Decomposizione in cicli.** Ogni $\sigma\in S_n$ è prodotto di cicli **disgiunti**, unici a meno dell'ordine (cicli disgiunti commutano). L'ordine di $\sigma$ è il **minimo comune multiplo** delle lunghezze dei cicli.

> [!DEF]
> **Segno.** Ogni permutazione è prodotto di trasposizioni; la parità del loro numero non dipende dalla scrittura. $\operatorname{sgn} : S_n\to\{\pm1\}$ è un omomorfismo; un $k$-ciclo ha segno $(-1)^{k-1}$. Il **gruppo alterno** $A_n = \ker(\operatorname{sgn})$ ha ordine $n!/2$ ed è normale (indice 2).

> [!TIP]
> **Calcolo veloce del segno:** se $\sigma$ ha $c$ cicli disgiunti (contando anche i punti fissi), $\operatorname{sgn}\sigma = (-1)^{n - c}$.

> [!THM]
> **Coniugio in $S_n$.** $\tau\,(a_1\ a_2\ \dots\ a_k)\,\tau^{-1} = (\tau(a_1)\ \tau(a_2)\ \dots\ \tau(a_k))$. Quindi due permutazioni sono coniugate se e solo se hanno la stessa **struttura in cicli** (le stesse lunghezze).

> [!NOTE]
> **Teorema di Cayley.** Ogni gruppo di ordine $n$ è isomorfo a un sottogruppo di $S_n$ (tramite l'azione per moltiplicazione a sinistra su se stesso). $A_n$ è **semplice** per $n \ge 5$.

**🎬 In movimento.** I gettoni seguono le frecce $i\to\sigma(i)$: ogni ciclo gira per conto suo e tutti tornano a casa dopo l'$\operatorname{mcm}$ delle lunghezze dei cicli, cioè l'ordine di $\sigma$.

<div class="anim" id="anim-permutazioni" data-anim="permutazioni" data-preset="a">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 10. Azioni di gruppo

> [!PREREQ]
> [Laterali e Lagrange](#_6-laterali-e-teorema-di-lagrange), [permutazioni](#_9-gruppi-di-permutazioni).

> [!DEF]
> Un'**azione** di $G$ su $X$ è un omomorfismo $G\to S(X)$, cioè una regola $(g, x)\mapsto g\cdot x$ con $e\cdot x = x$ e $g\cdot(h\cdot x) = (gh)\cdot x$. L'**orbita** di $x$ è $G\cdot x$, lo **stabilizzatore** è $G_x = \{g : g\cdot x = x\}\le G$.

> [!THM]
> **Teorema orbita–stabilizzatore.** $\abs{G\cdot x} = [G : G_x]$. Per $G$ finito: $\abs{G\cdot x}\cdot\abs{G_x} = \abs G$.

**Dimostrazione.** L'applicazione $gG_x\mapsto g\cdot x$ dai laterali di $G_x$ all'orbita è ben definita e iniettiva, perché $g\cdot x = h\cdot x \iff h^{-1}g\in G_x \iff gG_x = hG_x$; è suriettiva per definizione di orbita. $\square$

> [!THM]
> **Equazione delle classi.** Con l'azione di coniugio $g\cdot x = gxg^{-1}$, le orbite sono le classi di coniugio e gli stabilizzatori i centralizzatori $C(x)$. Se $x_1, \dots, x_r$ rappresentano le classi con più di un elemento:
> $$\abs G = \abs{Z(G)} + \sum_{i=1}^r[G : C(x_i)].$$

> [!THM]
> **Centro dei $p$-gruppi.** Se $\abs G = p^k$ con $k\ge1$, allora $Z(G)\ne\{e\}$. Di conseguenza ogni gruppo di ordine $p^2$ è abeliano.

**Dimostrazione.** Ogni $[G : C(x_i)]$ è un divisore di $p^k$ maggiore di $1$, quindi divisibile per $p$. Dall'equazione delle classi, $p$ divide anche $\abs{Z(G)}$, che è almeno $1$: quindi $\abs{Z(G)}\ge p$. $\square$

> [!NOTE]
> **Lemma di Burnside (conteggio delle orbite).** Il numero di orbite è $\dfrac{1}{\abs G}\displaystyle\sum_{g\in G}\abs{\operatorname{Fix}(g)}$. Serve per contare colorazioni a meno di simmetrie.

---

## 11. Teoremi di Sylow

> [!PREREQ]
> [Azioni di gruppo ed equazione delle classi](#_10-azioni-di-gruppo).

Sia $\abs G = p^am$ con $p$ primo e $p\nmid m$. Un **$p$-sottogruppo di Sylow** è un sottogruppo di ordine $p^a$. Sia $n_p$ il loro numero.

> [!THM]
> **Teoremi di Sylow.**
> 1. **Esistenza:** i $p$-Sylow esistono.
> 2. **Coniugio:** due $p$-Sylow sono coniugati; ogni $p$-sottogruppo è contenuto in un $p$-Sylow.
> 3. **Conteggio:** $n_p\equiv1 \pmod p$ e $n_p\mid m$.
>
> Inoltre $n_p = 1$ se e solo se il $p$-Sylow è **normale**.

> [!NOTE]
> **Teorema di Cauchy** (conseguenza): se $p\mid\abs G$, esiste un elemento di ordine $p$.

> [!TIP]
> **Strategia di attacco "nessun gruppo di ordine $n$ è semplice" o "ogni gruppo di ordine $n$ è ciclico":**
> 1. Fattorizza $n$ ed elenca i valori possibili di $n_p$ per ogni primo.
> 2. Se per qualche $p$ resta solo $n_p = 1$, quel Sylow è normale: il gruppo non è semplice.
> 3. Altrimenti **conta gli elementi**: $n_p$ sottogruppi di ordine $p$ (primo) danno $n_p(p-1)$ elementi di ordine $p$; se il totale supera $n$, assurdo.
> 4. Se tutti i Sylow sono normali e ciclici di ordini coprimi, $G$ è il loro prodotto diretto.

**Esempio: ogni gruppo di ordine $15$ è ciclico.** $n_3\mid5$ e $n_3\equiv1 \pmod 3$ danno $n_3 = 1$; $n_5\mid3$ e $n_5\equiv1 \pmod5$ danno $n_5 = 1$. Entrambi i Sylow $P_3\cong\Z/3$ e $P_5\cong\Z/5$ sono normali, si intersecano banalmente (per Lagrange), e $\abs{P_3P_5} = 15$. Quindi $G\cong\Z/3\times\Z/5\cong\Z/15$.

---

## 12. Gruppi abeliani finitamente generati

> [!PREREQ]
> [Gruppi ciclici](#_5-gruppi-ciclici-e-ordine), [teorema cinese](#_3-congruenze).

> [!THM]
> **Teorema di struttura.** Ogni gruppo abeliano finitamente generato è isomorfo a
> $$\Z^r\oplus\Z/d_1\oplus\dots\oplus\Z/d_k, \qquad d_1\mid d_2\mid\dots\mid d_k,\ d_1 > 1$$
> (**fattori invarianti**), oppure, equivalentemente, a $\Z^r$ più una somma di gruppi ciclici di ordine potenza di un primo (**divisori elementari**). Il **rango** $r$ e i $d_i$ (o i divisori elementari) sono univocamente determinati.

> [!TIP]
> **Contare i gruppi abeliani di ordine $n = p_1^{a_1}\cdots p_s^{a_s}$:** sono $\prod_i P(a_i)$, con $P(a)$ numero di partizioni dell'intero $a$ ($P(1) = 1$, $P(2) = 2$, $P(3) = 3$, $P(4) = 5$). Per esempio di ordine $72 = 2^3\cdot3^2$ ce ne sono $3\cdot2 = 6$.

**Passaggio tra le due forme.** Per il teorema cinese $\Z/m\oplus\Z/n\cong\Z/mn$ se $\operatorname{MCD}(m,n) = 1$. Così $\Z/2\oplus\Z/4\oplus\Z/3\oplus\Z/9 \cong \Z/6\oplus\Z/36$ (si accoppiano le potenze più alte di ogni primo).

---

## 13. Anelli, ideali, quozienti

> [!PREREQ]
> [Gruppi quoziente e teoremi di isomorfismo](#_8-teoremi-di-isomorfismo).

> [!DEF]
> **Anello** (commutativo con unità, salvo avviso): $(A, +, \cdot)$ con $(A, +)$ gruppo abeliano, prodotto associativo, commutativo, con $1$, e distributivo. Un **ideale** $I\subseteq A$ è un sottogruppo additivo con $aI\subseteq I$ per ogni $a\in A$. Il quoziente $A/I$ è un anello.

> [!THM]
> **Primo teorema di isomorfismo per anelli.** Se $f : A\to B$ è un omomorfismo di anelli, $\ker f$ è un ideale e $A/\ker f\cong f(A)$.

**Esempi da sapere.**

| Omomorfismo | Nucleo | Isomorfismo |
|---|---|---|
| $\R[x]\to\C$, $p\mapsto p(i)$ | $(x^2 + 1)$ | $\R[x]/(x^2+1)\cong\C$ |
| $\Z[x]\to\Z$, $p\mapsto p(0)$ | $(x)$ | $\Z[x]/(x)\cong\Z$ |
| $\Z[x]\to\Z/p$, $q\mapsto q(0)\bmod p$ | $(p, x)$ | $\Z[x]/(p,x)\cong\Z/p$ |

> [!DEF]
> **Invertibili, divisori dello zero, domini.** $a$ è **invertibile** se esiste $b$ con $ab = 1$ ($A^*$ è il gruppo degli invertibili); è un **divisore dello zero** se $a\ne0$ ed esiste $b\ne0$ con $ab = 0$. Un **dominio** è un anello senza divisori dello zero; un **campo** è un anello in cui ogni elemento non nullo è invertibile.

---

## 14. Ideali primi e massimali

> [!PREREQ]
> [Ideali e quozienti](#_13-anelli-ideali-quozienti).

> [!DEF]
> $P\ne A$ è **primo** se $ab\in P\Rightarrow a\in P$ o $b\in P$. $M\ne A$ è **massimale** se non esistono ideali $J$ con $M\subsetneq J\subsetneq A$.

> [!THM]
> - $A/P$ è un dominio $\iff P$ è primo.
> - $A/M$ è un campo $\iff M$ è massimale.
>
> Quindi ogni massimale è primo.

**Dimostrazione (massimale $\Rightarrow$ campo).** Sia $a\notin M$. L'ideale $M + (a)$ contiene strettamente $M$, quindi è $A$: esistono $m\in M$ e $b\in A$ con $m + ab = 1$. Nel quoziente, $[a][b] = [1]$. Viceversa, se $A/M$ è un campo e $J\supsetneq M$, un $a\in J\setminus M$ ha classe invertibile, $ab = 1 + m$, quindi $1\in J$ e $J = A$. $\square$

> [!WARNING]
> **Attenzione:** primo non implica massimale. In $\Z[x]$ l'ideale $(x)$ è primo ($\Z[x]/(x)\cong\Z$ è un dominio) ma non massimale ($\Z$ non è un campo; infatti $(x)\subsetneq(2, x)$).

---

## 15. Domini euclidei, PID, UFD

> [!PREREQ]
> [Ideali primi e massimali](#_14-ideali-primi-e-massimali), [divisione euclidea](#_2-divisibilità-negli-interi).

> [!DEF]
> In un dominio $A$:
> - $a$ è **irriducibile** se non è invertibile e $a = bc$ implica $b$ o $c$ invertibile;
> - $a$ è **primo** se non è invertibile e $a\mid bc\Rightarrow a\mid b$ o $a\mid c$.
>
> $A$ è **euclideo** (ED) se ha una funzione grado con una divisione con resto; **a ideali principali** (PID) se ogni ideale è $(a)$; **a fattorizzazione unica** (UFD) se ogni elemento non nullo e non invertibile è prodotto di irriducibili in modo unico a meno dell'ordine e di invertibili.

> [!THM]
> $$\text{ED}\ \Longrightarrow\ \text{PID}\ \Longrightarrow\ \text{UFD},$$
> e nessuna implicazione si inverte. In un UFD irriducibile $\iff$ primo; in un PID, inoltre, $(a)$ è massimale $\iff a$ è irriducibile.

**Dimostrazione (ED $\Rightarrow$ PID).** Sia $I\ne(0)$ e $a\in I$ non nullo di grado minimo. Per $b\in I$, $b = aq + r$ con $r = 0$ o $\deg r < \deg a$; ma $r = b - aq\in I$, quindi per minimalità $r = 0$. Dunque $I = (a)$. $\square$

**Esempi.** $\Z$, $K[x]$ ($K$ campo), $\Z[i]$ (con la norma $a^2 + b^2$) sono euclidei. $\Z[x]$ e $K[x,y]$ sono UFD ma non PID (l'ideale $(2, x)$ non è principale). $\Z[\sqrt{-5}]$ non è UFD: $6 = 2\cdot3 = (1+\sqrt{-5})(1-\sqrt{-5})$.

---

## 16. Anelli di polinomi e irriducibilità

> [!PREREQ]
> [UFD e PID](#_15-domini-euclidei-pid-ufd).

> [!THM]
> **Ruffini.** Per $f\in K[x]$: $f(a) = 0 \iff (x - a)\mid f$. Un polinomio di grado $n$ su un dominio ha al più $n$ radici. Un polinomio di grado $2$ o $3$ su un campo è irriducibile **se e solo se non ha radici**.

> [!THM]
> **Radici razionali.** Se $\frac pq$ (ridotta) è radice di $a_nx^n + \dots + a_0\in\Z[x]$, allora $p\mid a_0$ e $q\mid a_n$.

> [!THM]
> **Lemma di Gauss.** Un polinomio primitivo di $\Z[x]$ è irriducibile in $\Z[x]$ se e solo se è irriducibile in $\Q[x]$. Il prodotto di due primitivi è primitivo.

> [!THM]
> **Criterio di Eisenstein.** Sia $f = a_nx^n + \dots + a_0\in\Z[x]$ e $p$ primo con $p\nmid a_n$, $p\mid a_i$ per $i < n$, $p^2\nmid a_0$. Allora $f$ è irriducibile in $\Q[x]$.

**Dimostrazione.** Per Gauss basta escludere $f = gh$ in $\Z[x]$ con gradi positivi. Riducendo modulo $p$: $\bar f = \bar a_nx^n = \bar g\bar h$ in $\mathbb F_p[x]$, che è UFD, quindi $\bar g = bx^k$ e $\bar h = cx^{n-k}$ con $k, n-k\ge1$. Allora $p$ divide i termini noti di $g$ e $h$, e $p^2$ divide il loro prodotto $a_0$: assurdo. $\square$

> [!TIP]
> **Strategia di attacco per l'irriducibilità su $\Q$:**
> 1. Grado $\le 3$: cerca radici razionali.
> 2. Eisenstein, eventualmente dopo la sostituzione $x\mapsto x + 1$ (classico per $x^{p-1} + \dots + x + 1$).
> 3. **Riduzione modulo $p$:** se $p\nmid a_n$ e $\bar f$ è irriducibile in $\mathbb F_p[x]$, allora $f$ è irriducibile in $\Q[x]$.
> 4. Grado 4 senza radici: escludi la fattorizzazione in due quadratici imponendo i coefficienti.

---

## 17. Estensioni di campi

> [!PREREQ]
> [Polinomi e irriducibilità](#_16-anelli-di-polinomi-e-irriducibilità), [quozienti per massimali](#_14-ideali-primi-e-massimali), Geometria: dimensione di uno spazio vettoriale.

> [!DEF]
> Un'**estensione** $K\subseteq L$ rende $L$ uno spazio vettoriale su $K$; il **grado** è $[L:K] = \dim_KL$. $\alpha\in L$ è **algebrico** su $K$ se è radice di un polinomio non nullo di $K[x]$; il **polinomio minimo** $\mu_\alpha$ è il polinomio monico di grado minimo che lo annulla: è **irriducibile**.

> [!THM]
> Se $\alpha$ è algebrico con polinomio minimo di grado $n$:
> $$K(\alpha)\cong K[x]/(\mu_\alpha), \qquad [K(\alpha):K] = n,$$
> con base $1, \alpha, \dots, \alpha^{n-1}$.

**Perché.** L'omomorfismo $K[x]\to L$, $p\mapsto p(\alpha)$, ha nucleo $(\mu_\alpha)$, che è massimale perché $\mu_\alpha$ è irriducibile in un PID. Per il primo teorema di isomorfismo l'immagine è un campo, quindi coincide con $K(\alpha)$. La divisione per $\mu_\alpha$ mostra che i resti di grado $< n$ rappresentano tutte le classi. $\square$

> [!THM]
> **Formula delle torri.** Se $K\subseteq F\subseteq L$, allora $[L:K] = [L:F]\cdot[F:K]$.

**Dimostrazione.** Se $\{f_i\}$ è base di $F$ su $K$ e $\{l_j\}$ base di $L$ su $F$, allora $\{f_il_j\}$ è base di $L$ su $K$ (generano scrivendo i coefficienti in $F$ nella base $f_i$; sono indipendenti ragionando prima su $F$ e poi su $K$). $\square$

**Esempio.** $[\Q(\sqrt2,\sqrt3):\Q] = 4$: $[\Q(\sqrt2):\Q] = 2$ e $\sqrt3\notin\Q(\sqrt2)$ (se $\sqrt3 = a + b\sqrt2$, quadrando si trova un assurdo), quindi $x^2 - 3$ resta irriducibile su $\Q(\sqrt2)$. Inoltre $\Q(\sqrt2,\sqrt3) = \Q(\sqrt2+\sqrt3)$, con polinomio minimo $x^4 - 10x^2 + 1$.

> [!TIP]
> **Strategia di attacco per il grado:** il grado di $K(\alpha)$ divide il grado di ogni estensione finita che contiene $\alpha$ (per le torri). Per esempio $\sqrt[3]2\notin\Q(\sqrt2,\sqrt3)$, perché $3\nmid4$.

---

## 18. Campi di spezzamento e campi finiti

> [!PREREQ]
> [Estensioni e grado](#_17-estensioni-di-campi), [ordine di un elemento](#_5-gruppi-ciclici-e-ordine).

> [!DEF]
> Il **campo di spezzamento** di $f\in K[x]$ è la più piccola estensione di $K$ in cui $f$ si fattorizza in fattori lineari. Esiste ed è unico a meno di isomorfismo; se $\deg f = n$, il suo grado divide $n!$.

**Esempio.** Il campo di spezzamento di $x^3 - 2$ su $\Q$ è $\Q(\sqrt[3]2, \omega)$ con $\omega = e^{2\pi i/3}$, di grado $3\cdot2 = 6$.

> [!THM]
> **Campi finiti.**
> 1. Un campo finito ha caratteristica $p$ primo e ordine $p^n$.
> 2. Per ogni $p^n$ esiste un unico campo di ordine $p^n$ a meno di isomorfismo, $\mathbb F_{p^n}$: è il campo di spezzamento di $x^{p^n} - x$ su $\mathbb F_p$.
> 3. Il gruppo moltiplicativo $\mathbb F_{p^n}^*$ è **ciclico** (di ordine $p^n - 1$).
> 4. $\mathbb F_{p^m}\subseteq\mathbb F_{p^n}$ se e solo se $m\mid n$.

> [!TIP]
> **Costruzione concreta:** $\mathbb F_{p^n} = \mathbb F_p[x]/(g)$ con $g$ irriducibile di grado $n$. Per esempio $\mathbb F_4 = \mathbb F_2[x]/(x^2 + x + 1)$ e $\mathbb F_8 = \mathbb F_2[x]/(x^3 + x + 1)$.

> [!NOTE]
> **Frobenius.** In caratteristica $p$, $(a + b)^p = a^p + b^p$ (i binomiali $\binom pk$ con $0<k<p$ sono multipli di $p$), quindi $a\mapsto a^p$ è un omomorfismo di campi, iniettivo, e su un campo finito è un automorfismo.

---

## 19. Cenni di teoria di Galois

> [!PREREQ]
> [Campi di spezzamento](#_18-campi-di-spezzamento-e-campi-finiti), [sottogruppi e corrispondenza](#_8-teoremi-di-isomorfismo).

> [!DEF]
> Un'estensione finita $K\subseteq L$ è **di Galois** se è il campo di spezzamento di un polinomio separabile (senza radici multiple). Il **gruppo di Galois** $\operatorname{Gal}(L/K)$ è il gruppo degli automorfismi di $L$ che fissano $K$.

> [!THM]
> <!-- rif: alias = teorema fondamentale della teoria di Galois, teorema fondamentale di Galois, corrispondenza di Galois -->
> **Teorema fondamentale (enunciato).** Se $L/K$ è di Galois con gruppo $G$:
> - $\abs G = [L:K]$;
> - c'è una biezione che **inverte le inclusioni** tra sottogruppi $H\le G$ e campi intermedi $K\subseteq F\subseteq L$, data da $H\mapsto L^H$ (gli elementi fissati da $H$), con $[L:L^H] = \abs H$;
> - $F/K$ è di Galois se e solo se il sottogruppo corrispondente è **normale**, e allora $\operatorname{Gal}(F/K)\cong G/H$.

**Esempio.** $\operatorname{Gal}(\Q(\sqrt2,\sqrt3)/\Q)\cong\Z/2\times\Z/2$: gli automorfismi mandano $\sqrt2\mapsto\pm\sqrt2$ e $\sqrt3\mapsto\pm\sqrt3$ indipendentemente. I tre sottogruppi di ordine 2 corrispondono ai tre campi intermedi $\Q(\sqrt2)$, $\Q(\sqrt3)$, $\Q(\sqrt6)$.

> [!TIP]
> **Intuizione:** un automorfismo che fissa $K$ manda ogni radice di un polinomio di $K[x]$ in un'altra radice dello stesso polinomio. Quindi il gruppo di Galois di un polinomio di grado $n$ è un sottogruppo di $S_n$: permuta le radici.
