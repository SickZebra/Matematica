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
