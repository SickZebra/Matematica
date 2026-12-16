# 🏋️ Logica matematica – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve.

---

## Parte A – Logica proposizionale

### Esercizio 1 ⭐ Transitività dell'implicazione

Stabilisci se $\big((p\to q)\land(q\to r)\big)\to(p\to r)$ è una tautologia.

> [!PREREQ]
> [Semantica e tavole di verità](/logica-matematica/basi-teoria.md#_2-semantica-e-tavole-di-verità).

<details>
<summary>💡 Suggerimento</summary>

Invece di scrivere 8 righe, cerca una valutazione che la renda **falsa**: un'implicazione è falsa solo se l'antecedente è vero e il conseguente falso.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Supponiamo che sia falsa.** Allora l'antecedente è vero e $p\to r$ è falsa, cioè $v(p)=1$ e $v(r)=0$.

**Passo 2 – Propagazione.** Da $p\to q$ vera e $v(p)=1$ segue $v(q)=1$. Ma allora $q\to r$ vale $1\to0=0$, contro l'antecedente vero.

**Passo 3 – Conclusione.** Nessuna valutazione la rende falsa: è una **tautologia**. (Controllato anche con un risolutore SAT.)

> [!TIP]
> **Strategia di attacco:** questo "metodo della valutazione falsificante" è molto più veloce della tavola completa ed è la base dei tableaux semantici.

</details>

---

### Esercizio 2 ⭐⭐ Forme normali

Scrivi in forma normale disgiuntiva e congiuntiva la formula $\varphi=(p\to q)\to r$.

> [!PREREQ]
> [Forme normali](/logica-matematica/basi-teoria.md#_3-conseguenza-logica-e-forme-normali).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Eliminazione delle implicazioni.** $a\to b\equiv\neg a\lor b$:
$$
\varphi\equiv\neg(\neg p\lor q)\lor r .
$$

**Passo 2 – De Morgan.**
$$
\varphi\equiv(p\land\neg q)\lor r .
$$
Questa è già una **FND** (disgiunzione delle congiunzioni $p\land\neg q$ e $r$).

**Passo 3 – Distributività per la FNC.**
$$
\varphi\equiv(p\lor r)\land(\neg q\lor r).
$$

**Passo 4 – Controllo con la tavola.** $\varphi$ è falsa esattamente nelle righe $(p,q,r)=(0,0,0),(0,1,0),(1,1,0)$: in ognuna fallisce almeno una clausola della FNC, e in tutte le altre entrambe sono vere. ✓

</details>

---

### Esercizio 3 ⭐ Risoluzione

Mostra che $\{p\lor q,\ \neg p\lor r\}\models q\lor r$.

> [!PREREQ]
> [Conseguenza logica](/logica-matematica/basi-teoria.md#_3-conseguenza-logica-e-forme-normali).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Riduzione.** Basta mostrare che $\{p\lor q,\ \neg p\lor r,\ \neg(q\lor r)\}$ è insoddisfacibile.

**Passo 2 – Analisi.** $\neg(q\lor r)$ forza $v(q)=v(r)=0$. Allora $p\lor q$ forza $v(p)=1$, e $\neg p\lor r$ diventa $0\lor0=0$. Contraddizione.

**Passo 3 – Lettura.** È la **regola di risoluzione**: da due clausole con letterali opposti ($p$ e $\neg p$) si deduce l'unione dei resti. È la regola su cui si basano i dimostratori automatici e i SAT solver.

</details>

---

### Esercizio 4 ⭐⭐ Una legge di De Morgan in deduzione naturale

Deriva $\vdash\neg(\varphi\lor\psi)\to(\neg\varphi\land\neg\psi)$ senza usare RAA.

> [!PREREQ]
> [Deduzione naturale](/logica-matematica/basi-teoria.md#_4-deduzione-naturale).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

1. Ipotesi $[\neg(\varphi\lor\psi)]^1$.
2. Ipotesi $[\varphi]^2$. Per $\lor I$: $\varphi\lor\psi$. Con la 1 e $\neg E$: $\bot$. Scarico 2 con $\neg I$: $\neg\varphi$.
3. Ipotesi $[\psi]^3$. Per $\lor I$: $\varphi\lor\psi$. Con la 1 e $\neg E$: $\bot$. Scarico 3 con $\neg I$: $\neg\psi$.
4. Per $\land I$: $\neg\varphi\land\neg\psi$.
5. Scarico 1 con $\to I$: la tesi.

> [!NOTE]
> Non si è usata RAA: questa direzione di De Morgan vale anche in logica intuizionista. L'altra legge, $\neg(\varphi\land\psi)\to(\neg\varphi\lor\neg\psi)$, invece **richiede** la logica classica.

</details>

---

### Esercizio 5 ⭐⭐⭐ Il terzo escluso

Deriva $\vdash\varphi\lor\neg\varphi$ in deduzione naturale classica.

<details>
<summary>💡 Suggerimento</summary>

Non puoi dedurre direttamente né $\varphi$ né $\neg\varphi$. Supponi $\neg(\varphi\lor\neg\varphi)$ e cerca un assurdo, poi usa RAA.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

1. Ipotesi $[\neg(\varphi\lor\neg\varphi)]^1$.
2. Ipotesi $[\varphi]^2$. Per $\lor I$: $\varphi\lor\neg\varphi$. Con la 1: $\bot$. Scarico 2 con $\neg I$: $\neg\varphi$.
3. Da $\neg\varphi$, per $\lor I$: $\varphi\lor\neg\varphi$. Con la 1: $\bot$.
4. Scarico 1 con **RAA**: $\varphi\lor\neg\varphi$.

> [!TIP]
> **Intuizione:** il passo 2 è esattamente l'esercizio 4 nel caso $\psi=\neg\varphi$. Solo all'ultimo serve RAA, che è il punto in cui la logica classica si separa da quella intuizionista.

</details>

---

### Esercizio 6 ⭐⭐⭐ Colorazione di grafi infiniti

Sia $G=(V,E)$ un grafo con $V$ numerabile. Dimostra che $G$ è $k$-colorabile se e solo se ogni suo sottografo finito lo è.

> [!PREREQ]
> [Compattezza proposizionale](/logica-matematica/basi-teoria.md#_5-completezza-e-compattezza-proposizionale).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Codifica.** Per ogni vertice $v$ e colore $i\in\{1,\dots,k\}$ uso una lettera $p_{v,i}$ ("$v$ ha colore $i$"). Sia $\Gamma$ l'insieme di:
- $p_{v,1}\lor\dots\lor p_{v,k}$ per ogni $v$ (almeno un colore);
- $\neg(p_{v,i}\land p_{v,j})$ per $i\neq j$ (al più un colore);
- $\neg(p_{u,i}\land p_{v,i})$ per ogni lato $\{u,v\}$ e ogni $i$ (vertici adiacenti hanno colori diversi).

**Passo 2 – Corrispondenza.** Le valutazioni che soddisfano $\Gamma$ sono esattamente le $k$-colorazioni di $G$.

**Passo 3 – Sottoinsiemi finiti.** Un sottoinsieme finito $\Gamma_0$ menziona finiti vertici $V_0$. Una $k$-colorazione del sottografo indotto su $V_0$ soddisfa $\Gamma_0$.

**Passo 4 – Compattezza.** Ogni sottoinsieme finito di $\Gamma$ è soddisfacibile, quindi $\Gamma$ lo è: $G$ è $k$-colorabile. Il viceversa è ovvio. ∎

> [!NOTE]
> Insieme al teorema dei quattro colori, mostra che anche ogni grafo planare **infinito** è 4-colorabile (teorema di De Bruijn–Erdős).

</details>

---

## Parte B – Primo ordine

### Esercizio 7 ⭐ Formalizzare e negare

Nel linguaggio con $<$, $\abs{\cdot}$, $-$ e una funzione $f$, formalizza "$f$ è continua in $a$" e scrivi la negazione portando $\neg$ davanti agli atomi.

> [!PREREQ]
> [Linguaggi del primo ordine](/logica-matematica/basi-teoria.md#_6-linguaggi-del-primo-ordine).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Formalizzazione.**
$$
\forall\varepsilon\,\big(\varepsilon>0\to\exists\delta\,(\delta>0\land\forall x\,(\abs{x-a}<\delta\to\abs{f(x)-f(a)}<\varepsilon))\big).
$$

**Passo 2 – Negazione.** Si usa $\neg\forall\equiv\exists\neg$, $\neg\exists\equiv\forall\neg$, $\neg(A\to B)\equiv A\land\neg B$, $\neg(A\land B)\equiv A\to\neg B$:
$$
\exists\varepsilon\,\big(\varepsilon>0\land\forall\delta\,(\delta>0\to\exists x\,(\abs{x-a}<\delta\land\abs{f(x)-f(a)}\ge\varepsilon))\big).
$$

**Lettura:** c'è una soglia $\varepsilon$ tale che, comunque piccolo si prenda $\delta$, qualche punto entro $\delta$ da $a$ ha immagine lontana almeno $\varepsilon$.

</details>

---

### Esercizio 8 ⭐ Verità in strutture diverse

Stabilisci in quali delle strutture $(\R,\cdot)$, $(\R_{>0},\cdot)$, $(\C,\cdot)$, $(\Z,\cdot)$ è vero l'enunciato $\sigma=\forall x\,\exists y\,(y\cdot y=x)$.

> [!PREREQ]
> [Strutture e verità](/logica-matematica/basi-teoria.md#_7-strutture-e-verità).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

- $(\R,\cdot)$: **falso**, $x=-1$ non ha radice quadrata reale.
- $(\R_{>0},\cdot)$: **vero**, $y=\sqrt x$.
- $(\C,\cdot)$: **vero**, ogni complesso ha una radice quadrata.
- $(\Z,\cdot)$: **falso**, $x=2$.

> [!TIP]
> **Intuizione:** lo stesso enunciato cambia valore di verità al cambiare della struttura. Un enunciato vero in una e falso in un'altra dimostra che le due **non** sono isomorfe (né elementarmente equivalenti).

</details>

---

### Esercizio 9 ⭐⭐ Distinguere ordini

Trova enunciati nel linguaggio $\{<\}$ che distinguono: (a) $(\N,<)$ da $(\Z,<)$; (b) $(\Z,<)$ da $(\Q,<)$; (c) $(\Q,<)$ da $(\Q\cap[0,1],<)$.

> [!PREREQ]
> [Strutture e verità](/logica-matematica/basi-teoria.md#_7-strutture-e-verità).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** "Esiste un minimo": $\exists x\,\forall y\,\neg(y<x)$. Vero in $\N$, falso in $\Z$.

**(b)** Densità: $\forall x\,\forall y\,\big(x<y\to\exists z\,(x<z\land z<y)\big)$. Vero in $\Q$, falso in $\Z$ (tra $0$ e $1$ non c'è nulla).

**(c)** Ancora "esiste un minimo" (o un massimo): vero in $\Q\cap[0,1]$, falso in $\Q$.

> [!NOTE]
> Invece $(\Q,<)$ e $(\R,<)$ sono **elementarmente equivalenti** (DLO è completa) pur non essendo isomorfi: nessun enunciato del primo ordine nel linguaggio $\{<\}$ li distingue. La completezza di Dedekind non è esprimibile al primo ordine.

</details>

---

### Esercizio 10 ⭐⭐ Scambiare i quantificatori

(a) Deriva $\exists x\,\forall y\,R(x,y)\vdash\forall y\,\exists x\,R(x,y)$. (b) Mostra con un controesempio che il viceversa non vale.

> [!PREREQ]
> [Deduzione e correttezza](/logica-matematica/basi-teoria.md#_9-deduzione-e-correttezza).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a) Derivazione.**
1. Ipotesi $\exists x\,\forall y\,R(x,y)$.
2. Ipotesi $[\forall y\,R(x,y)]^1$ (per $\exists E$; $x$ è nuova).
3. $\forall E$ con $y$: $R(x,y)$.
4. $\exists I$: $\exists x\,R(x,y)$.
5. $\forall I$ su $y$: $\forall y\,\exists x\,R(x,y)$. Lecito: $y$ non è libera nelle ipotesi aperte.
6. $\exists E$ scaricando 1: la conclusione non contiene $x$ libera. ✓

**(b) Controesempio.** In $(\N,<)$ con $R(x,y)$ interpretato come $y<x$: $\forall y\,\exists x\,(y<x)$ è vero (ogni numero ha un maggiore), ma $\exists x\,\forall y\,(y<x)$ è falso (non c'è un numero più grande di tutti). Per **correttezza**, la derivazione non può esistere.

> [!WARNING]
> **Attenzione:** è l'errore che si fa scambiando "per ogni $\varepsilon$ esiste $\delta$" con "esiste $\delta$ per ogni $\varepsilon$". È esattamente la differenza tra continuità e uniforme continuità.

</details>

---

### Esercizio 11 ⭐⭐⭐ Caratteristica zero

Sia $T_0$ la teoria dei campi di caratteristica $0$ (assiomi di campo più $\underline n\neq0$ per ogni $n\ge1$, dove $\underline n=1+\dots+1$). Dimostra che: (a) se un enunciato $\sigma$ è vero in tutti i campi di caratteristica $0$, è vero in tutti i campi di caratteristica $p$ per $p$ primo abbastanza grande; (b) $T_0$ non è finitamente assiomatizzabile.

> [!PREREQ]
> [Compattezza](/logica-matematica/basi-teoria.md#_11-compattezza-e-sue-applicazioni), [completezza](/logica-matematica/basi-teoria.md#_10-teorema-di-completezza-di-gödel).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a)** $T_0\models\sigma$, quindi per completezza $T_0\vdash\sigma$. La derivazione usa finiti assiomi: gli assiomi di campo e $\underline n\neq0$ per $n\le N$. Ogni campo di caratteristica $p>N$ soddisfa questi assiomi, e quindi (correttezza) $\sigma$.

**(b)** Se $T_0$ fosse equivalente a un singolo enunciato $\tau$ (la congiunzione di un insieme finito di assiomi), per (a) $\tau$ sarebbe vero in un campo di caratteristica $p$ grande, che quindi sarebbe un modello di $T_0$. Assurdo, perché in quel campo $\underline p=0$. ∎

> [!TIP]
> **Intuizione:** è il **principio di Lefschetz** in versione elementare: ciò che è vero in caratteristica $0$ è vero in caratteristica $p$ per quasi ogni $p$.

</details>

---

## Parte C – Insiemi e calcolabilità

### Esercizio 12 ⭐⭐ Numerabilità di coppie e razionali

Dimostra che $\abs{\N\times\N}=\abs\N$ e deduci che $\Q$ è numerabile.

> [!PREREQ]
> [Insiemi, ordinali e cardinali](/logica-matematica/basi-teoria.md#_13-insiemi-ordinali-e-cardinali).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Biiezione di Cantor.** Ordino le coppie per diagonali $m+n=0,1,2,\dots$:
$$
\pi(m,n)=\frac{(m+n)(m+n+1)}{2}+n .
$$
Il primo addendo conta le coppie nelle diagonali precedenti, il secondo la posizione nella diagonale. Ogni naturale è colpito una e una sola volta: $\pi$ è biiettiva.

**Passo 2 – Razionali.** $\Z\times(\N\setminus\{0\})$ è numerabile (con la biiezione $\Z\to\N$ che alterna i segni). La mappa che manda $q$ alla coppia $(a,b)$ della sua frazione ridotta, con $b>0$, è iniettiva. Quindi $\abs\Q\le\aleph_0$, e $\N\subset\Q$ dà l'altra disuguaglianza. Cantor–Bernstein conclude.

</details>

---

### Esercizio 13 ⭐⭐⭐ Una riduzione dal problema dell'arresto

Dimostra che l'insieme $H_0=\{e:\text{il programma }e\text{ si ferma sull'input }0\}$ non è decidibile.

> [!PREREQ]
> [Calcolabilità](/logica-matematica/basi-teoria.md#_14-calcolabilità).

<details>
<summary>💡 Suggerimento</summary>

Costruisci, a partire da $e$, un programma che **ignora** il proprio input e simula $e$ su $e$. Il suo codice dipende in modo calcolabile da $e$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Costruzione.** Per ogni $e$ sia $g(e)$ il codice del programma: "su qualunque input $x$, simula $e$ su $e$; se termina, termina". La funzione $g$ è calcolabile e totale: si ottiene manipolando il testo di $e$ (teorema $s$-$m$-$n$).

**Passo 2 – Proprietà.**
$$
g(e)\in H_0\iff g(e)\text{ si ferma su }0\iff e\text{ si ferma su }e\iff e\in K .
$$

**Passo 3 – Conclusione.** Se $H_0$ fosse decidibile, lo sarebbe anche $K$ (calcolo $g(e)$ e chiedo se sta in $H_0$). Ma $K$ non è decidibile. ∎

> [!TIP]
> **Strategia di attacco:** è lo schema della **riduzione molti-a-uno** $K\le_mH_0$. Generalizzato, dà il **teorema di Rice**: ogni proprietà non banale della funzione calcolata da un programma è indecidibile.

</details>


---

## Parte D – Dagli appunti: logica proposizionale

Esercizi costruiti sugli argomenti degli appunti del corso (F. Mondelli, A.A. 2025-2026): teorie, codifiche, compattezza semantica, decidibilità e calcolo alla Hilbert. La teoria è nei [Complementi](/logica-matematica/basi-teoria.md#a1-teorie-soddisfacibilità-e-coerenza).

### Esercizio 14 ⭐ Conseguenza e insoddisfacibilità

Sia $T = \{p\to q,\ q\to r,\ \neg r\}$. Stabilire se $T\models\neg p$ usando la caratterizzazione con l'insoddisfacibilità, e dire se $T$ è coerente.

> [!PREREQ]
> [Teorie, soddisfacibilità e coerenza](/logica-matematica/basi-teoria.md#a1-teorie-soddisfacibilità-e-coerenza).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Riduzione.** $T\models\neg p$ se e solo se $(p\to q)\land(q\to r)\land\neg r\land\neg\neg p$ è insoddisfacibile.

**Passo 2 – Propagazione.** Un'assegnazione che la soddisfa ha $\alpha(r) = 0$ e $\alpha(p) = 1$. Da $p\to q$ vera segue $\alpha(q) = 1$, e allora $q\to r$ vale $1\to0 = 0$. Contraddizione: è insoddisfacibile, quindi $T\models\neg p$.

**Passo 3 – Coerenza.** $\alpha(p) = \alpha(q) = \alpha(r) = 0$ soddisfa $T$. Una teoria soddisfacibile è coerente.

</details>

---

### Esercizio 15 ⭐⭐ La funzione maggioranza

Sia $f\colon\{0,1\}^3\to\{0,1\}$ la funzione **maggioranza** ($f = 1$ se almeno due argomenti valgono $1$). Trovare una formula con tavola $f$ (a) in forma normale disgiuntiva; (b) con la costruzione induttiva $A = (p_1\land A_1)\lor(\neg p_1\land A_0)$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**(a) FND dalle righe vere.** Le righe con $f = 1$ sono $110, 101, 011, 111$:
$$(p_1\land p_2\land\neg p_3)\lor(p_1\land\neg p_2\land p_3)\lor(\neg p_1\land p_2\land p_3)\lor(p_1\land p_2\land p_3).$$
Semplificando, è equivalente a $(p_1\land p_2)\lor(p_1\land p_3)\lor(p_2\land p_3)$.

**(b) Costruzione induttiva.** Se $p_1 = 1$, la maggioranza vale $1$ se almeno uno tra $p_2, p_3$ è vero: $A_1 = p_2\lor p_3$. Se $p_1 = 0$, servono entrambi: $A_0 = p_2\land p_3$. Quindi
$$A = \big(p_1\land(p_2\lor p_3)\big)\lor\big(\neg p_1\land p_2\land p_3\big).$$

**Verifica.** Riga $101$: il primo disgiunto vale $1\land(0\lor1) = 1$. ✓ Riga $011$: il secondo vale $1\land1\land1 = 1$. ✓ Riga $100$: il primo vale $1\land0 = 0$ e il secondo $0$, totale $0$. ✓

</details>

---

### Esercizio 16 ⭐⭐ Contare i modelli della teoria degli ordini

Sia $X = \{a, b, c\}$ e $T_X$ la teoria degli ordini totali stretti su $X$.
1. Quante variabili ha il linguaggio e quante formule ha $T_X$?
2. Quanti modelli ha $T_X$?
3. Quanti modelli si ottengono togliendo le formule di totalità?

> [!PREREQ]
> [Codificare problemi in logica proposizionale](/logica-matematica/basi-teoria.md#a2-codificare-problemi-in-logica-proposizionale).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1.** Le variabili sono $p_{xy}$ per $x, y\in X$: $3\cdot3 = 9$. Le formule: $3$ di irriflessività; $6$ di totalità (una per coppia ordinata con $x\ne y$); $9$ di asimmetria; $27$ di transitività. In tutto $3 + 6 + 9 + 27 = 45$ formule.

**2.** I modelli corrispondono agli ordini totali stretti su $3$ elementi: $3! = 6$.

**3.** Restano gli **ordini parziali** stretti su $3$ elementi etichettati: sono $19$. Infatti: $1$ vuoto; $6$ con una sola coppia confrontabile; $6$ catene complete; $3$ "a V" (un elemento sotto due incomparabili) e $3$ "a V rovesciata". Totale $1 + 6 + 6 + 3 + 3 = 19$.

</details>

---

### Esercizio 17 ⭐⭐⭐ Ogni ordine parziale si estende

Dimostrare con la compattezza che ogni ordine parziale stretto $<$ su un insieme $X$ (anche non numerabile) si estende a un ordine totale stretto.

> [!PREREQ]
> [Compattezza semantica](/logica-matematica/basi-teoria.md#a3-compattezza-semantica-e-sue-applicazioni).

💡 **Suggerimento:** il caso finito si fa per induzione, togliendo un elemento minimale. Poi serve una teoria i cui modelli siano le estensioni.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Caso finito.** Se $X_0$ è finito, ha un elemento minimale $m$. Lo si mette per primo e si ordina per induzione $X_0\setminus\{m\}$: l'ordine ottenuto è totale ed estende $<$, perché nessun elemento sta sotto $m$.

**Passo 2 – Teoria.** Sia $T = T_X\cup\{p_{xy} : x < y\}$. Per la biezione di A2, i modelli di $T$ sono esattamente gli ordini totali stretti su $X$ che contengono $<$.

**Passo 3 – Finita soddisfacibilità.** Un $T_0\subseteq T$ finito nomina un insieme finito $X_0\subseteq X$. Per il passo 1, la restrizione di $<$ a $X_0$ si estende a un ordine totale $\prec$ su $X_0$. L'assegnazione $\alpha(p_{xy}) = 1$ se e solo se $x, y\in X_0$ e $x\prec y$ soddisfa $T_0$, perché le formule di $T_0$ parlano solo di elementi di $X_0$.

**Passo 4 – Compattezza.** $T\in\mathrm{FINSAT}$, quindi $T\in\mathrm{SAT}$ (per $X$ non numerabile serve la versione con il lemma di Zorn). Un modello è l'estensione cercata. ∎

</details>

---

### Esercizio 18 ⭐⭐⭐ Il lemma di König dalla compattezza

Sia $A$ un albero binario infinito (un insieme di stringhe finite di $0$ e $1$ chiuso per prefissi). Dimostrare con la compattezza che $A$ ha un ramo infinito.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Linguaggio.** Una variabile $p_s$ per ogni $s\in A$ ("$s$ sta sul ramo"). Sia $A_n$ l'insieme dei nodi di lunghezza $n$: è finito (al più $2^n$ elementi) e non vuoto, perché l'albero è infinito e chiuso per prefissi.

**Passo 2 – Teoria $T_A$.**
- $\bigvee_{s\in A_n}p_s$ per ogni $n$ (a ogni livello c'è un nodo del ramo);
- $\neg(p_s\land p_t)$ per $s\ne t$ dello stesso livello (al più uno);
- $p_s\to p_{s'}$ se $s'$ è il padre di $s$ (il ramo è chiuso per prefissi).

**Passo 3 – Finita soddisfacibilità.** Un $T_0$ finito nomina livelli $\le N$. Poiché ci sono nodi di ogni lunghezza, scelgo $s\in A_N$ e rendo vere esattamente le $p_t$ con $t$ prefisso di $s$: tutte le formule di $T_0$ sono vere.

**Passo 4 – Conclusione.** Per compattezza $T_A$ ha un modello $\alpha$. L'insieme $\{s : \alpha(p_s) = 1\}$ contiene esattamente un nodo per livello ed è chiuso per prefissi: è un ramo infinito. ∎

> [!TIP]
> **Intuizione:** l'ipotesi "a ramificazione finita" serve per scrivere la prima famiglia come disgiunzioni **finite**. Per un albero con un nodo di grado infinito il lemma è falso: una radice con infiniti figli, ciascuno con un ramo di lunghezza diversa, non ha rami infiniti.

</details>

---

### Esercizio 19 ⭐⭐ Decidibilità di una teoria completa

Sia $T$ una teoria computabilmente enumerabile, coerente e semanticamente completa. Descrivere un algoritmo che, data $A$, decide se $T\models A$. Perché senza completezza si ottiene solo una semidecisione?

> [!PREREQ]
> [Algoritmi e decidibilità](/logica-matematica/basi-teoria.md#a4-algoritmi-e-decidibilità).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Semidecisione.** Elenco $T = \{A_0, A_1, \dots\}$. Al passo $n$ controllo con la tavola di verità se $\{A_0, \dots, A_n\}\models A$ (è un controllo finito). Per compattezza, se $T\models A$ prima o poi la risposta è "sì".

**Passo 2 – Due ricerche in parallelo.** Alterno un passo della ricerca per $A$ e uno per $\neg A$. Per la completezza, $T\models A$ oppure $T\models\neg A$: una delle due ricerche termina. Per la coerenza non terminano entrambe. Rispondo "sì" se termina la prima, "no" se termina la seconda.

**Passo 3 – Senza completezza.** Se $T\not\models A$ e $T\not\models\neg A$, entrambe le ricerche girano per sempre: non c'è un momento in cui si può dire "no". Si ha solo una semidecisione.

</details>

---

### Esercizio 20 ⭐⭐ Due deduzioni alla Hilbert

Nel calcolo alla Hilbert, dimostrare:
1. $\vdash(A\to B)\to\big((B\to C)\to(A\to C)\big)$;
2. $\vdash\neg A\to(A\to B)$.

> [!PREREQ]
> [Calcolo alla Hilbert e teorema di deduzione](/logica-matematica/basi-teoria.md#a5-il-calcolo-alla-hilbert-e-la-completezza).

💡 **Suggerimento:** usa il teorema di deduzione per spostare gli antecedenti tra le ipotesi.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**1.** Basta mostrare $A\to B,\ B\to C,\ A\vdash C$ e poi applicare tre volte il teorema di deduzione.
1. $A$ (ipotesi)
2. $A\to B$ (ipotesi)
3. $B$ (MP da 1 e 2)
4. $B\to C$ (ipotesi)
5. $C$ (MP da 3 e 4)

**2.** Basta mostrare $\neg A\vdash A\to B$.
1. $\neg A$ (ipotesi)
2. $\neg A\to(\neg B\to\neg A)$ (assioma 1)
3. $\neg B\to\neg A$ (MP da 1 e 2)
4. $(\neg B\to\neg A)\to(A\to B)$ (assioma 3, con $X = B$ e $Y = A$)
5. $A\to B$ (MP da 3 e 4)

Il teorema di deduzione dà $\vdash\neg A\to(A\to B)$.

**Verifica (correttezza).** Entrambe le formule sono tautologie: la prima è la transitività dell'implicazione dell'esercizio 1; la seconda sarebbe falsa solo con $\neg A$ vera e $A\to B$ falsa, cioè con $A$ falsa e vera insieme. ✓

</details>
