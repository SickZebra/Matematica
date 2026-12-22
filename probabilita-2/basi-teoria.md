# 🧱 Probabilità II – Basi di teoria

Questa pagina segue **lezione per lezione** le slide del corso di Probabilità 2 del prof. Emilio De Santis (Sapienza): stesso ordine, stessa notazione, stessi nomi dei teoremi. Accanto a ogni mattoncino trovi la lezione corrispondente (📖 Lezione N), così passi dalle slide al sito senza perderti. Quando le slide citano un libro (Williams, *Probability with Martingales*; Norris, *Markov Chains*; Baldi) lo citiamo anche noi.

Le slide sono dense: qui ogni argomento parte dall'**idea**, arriva all'**enunciato preciso**, mostra l'**esempio** che lo fa capire e la **trappola** d'esame. Le dimostrazioni sono a scomparsa, da aprire quando ripassi per l'orale.

> [!TIP]
> **Come usare questa pagina dall'iPad:**
> 1. Prima lettura: in ordine, una parte per volta. Ogni parte si apre con **🎯 In 30 secondi** (il riassunto) e si chiude con **✅ Verifica veloce** (domande da orale con risposta a scomparsa).
> 2. Ripasso per lo scritto: salta alle **Strategie di attacco** e alle **trappole** (riquadri gialli e rossi).
> 3. Ripasso per l'orale: apri i riquadri **📜 Dimostrazione**.
> 4. Allenamento: [🏋️ Esercizi simili](/probabilita-2/esami-simili.md). Ripasso lampo: [📄 Formulario](/probabilita-2/formulario.md).

## 🗺️ Percorso dei mattoncini

**Parte I – Misura e probabilità** (📖 Lezioni 1 e 2)

1. [σ-algebre, generatori e boreliani](#_1-σ-algebre-generatori-e-boreliani)
2. [Misure e teorema π-λ di Dynkin](#_2-misure-e-teorema-π-λ-di-dynkin)
3. [Carathéodory e misura di Lebesgue](#_3-carathéodory-e-misura-di-lebesgue)
4. [Proprietà della misura, limsup e liminf, Borel–Cantelli I](#_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i)
5. [Variabili aleatorie, legge e funzione di ripartizione](#_5-variabili-aleatorie-legge-e-funzione-di-ripartizione)
6. [Classificazione delle leggi e rappresentazione di Skorokhod](#_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod)
7. [Indipendenza e Borel–Cantelli II](#_7-indipendenza-e-borelcantelli-ii)

**Parte II – Vettori aleatori** (📖 Lezioni 5 e 6)

8. [Vettori aleatori, ripartizione congiunta e marginali](#_8-vettori-aleatori-ripartizione-congiunta-e-marginali)
9. [Cambio di variabile e convoluzione](#_9-cambio-di-variabile-e-convoluzione)

**Parte III – Legge 0-1 e valore atteso** (📖 Lezioni 7 e 8)

10. [Blocchi disgiunti e legge 0-1 di Kolmogorov](#_10-blocchi-disgiunti-e-legge-0-1-di-kolmogorov)
11. [Valore atteso e teoremi di passaggio al limite](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite)
12. [Disuguaglianze e spazi Lp](#_12-disuguaglianze-e-spazi-lp)
13. [Covarianza, correlazione e scambiabilità](#_13-covarianza-correlazione-e-scambiabilità)
14. [Paley–Zygmund e Kochen–Stone](#_14-paleyzygmund-e-kochenstone)

**Parte IV – Condizionamento e leggi notevoli** (📖 Lezioni 9–12)

15. [Valore atteso condizionato](#_15-valore-atteso-condizionato)
16. [Densità condizionata e varianza totale](#_16-densità-condizionata-e-varianza-totale)
17. [Funzione generatrice dei momenti](#_17-funzione-generatrice-dei-momenti)
18. [Schede delle leggi notevoli](#_18-schede-delle-leggi-notevoli)

**Parte V – Leggi dei grandi numeri** (📖 Lezione 13)

19. [Legge debole e legge forte](#_19-legge-debole-e-legge-forte)
20. [Applicazioni: Bernstein, Monte Carlo, Glivenko–Cantelli](#_20-applicazioni-bernstein-monte-carlo-glivenkocantelli)

**Parte VI – Vettori gaussiani** (📖 Lezioni 14 e 15)

21. [Matrice di covarianza](#_21-matrice-di-covarianza)
22. [Vettori normali](#_22-vettori-normali)
23. [Indipendenza, condizionamento e Cochran](#_23-indipendenza-condizionamento-e-cochran)

**Parte VII – Funzione caratteristica e TLC** (📖 Lezione 17)

24. [Funzione caratteristica](#_24-funzione-caratteristica)
25. [Modi di convergenza, Lévy e Slutsky](#_25-modi-di-convergenza-lévy-e-slutsky)
26. [Teorema del limite centrale](#_26-teorema-del-limite-centrale)

**Parte VIII – Coupling** (📖 Lezione 18)

27. [Variazione totale e coupling](#_27-variazione-totale-e-coupling)
28. [Approssimazione di Poisson e record](#_28-approssimazione-di-poisson-e-record)
29. [Dominazione stocastica e Strassen](#_29-dominazione-stocastica-e-strassen)

**Parte IX – Catene di Markov** (📖 Lezioni 20–22)

30. [Matrici stocastiche e costruzione della catena](#_30-matrici-stocastiche-e-costruzione-della-catena)
31. [Tempi d'arresto e proprietà di Markov forte](#_31-tempi-darresto-e-proprietà-di-markov-forte)
32. [Classi, probabilità di assorbimento e tempi medi](#_32-classi-probabilità-di-assorbimento-e-tempi-medi)
33. [Distribuzioni invarianti](#_33-distribuzioni-invarianti)
34. [Periodo e convergenza all'equilibrio](#_34-periodo-e-convergenza-allequilibrio)

**Complementi** (non nelle lezioni caricate, ma utili e richiamati dagli esercizi)

- [A1. Martingale](#a1-martingale) · [A2. Teorema d'arresto e convergenza delle martingale](#a2-teorema-darresto-e-convergenza-delle-martingale) · [A3. Ricorrenza e teorema ergodico](#a3-ricorrenza-e-teorema-ergodico-per-le-catene)

## 🧭 Notazione del corso

| Simbolo | Significato |
|---|---|
| $(\Omega, \mathcal F, \mathbb P)$ | spazio di probabilità |
| $\sigma(\mathcal C)$, $\pi(\R)$ | σ-algebra generata da $\mathcal C$; π-sistema delle semirette $(-\infty, x]$ |
| $\mathcal B(\R)$, $\mathcal B(\R^n)$ | boreliani |
| $\lambda$, $\lambda_n$ | misura di Lebesgue su $\R$ e su $\R^n$ |
| $\mu_X = \mathbb P \circ X^{-1}$ | legge (misura immagine) di $X$ |
| $F_X(x) = \mathbb P(X \le x)$ | funzione di ripartizione (F.D.R.) |
| $\sigma(X)$ | σ-algebra generata da $X$ |
| $\mu \ll \nu$, $\mu \perp \nu$ | assoluta continuità, ortogonalità |
| $\mathbb E[X \mid \mathcal G]$, $\mathbb E[X \mid Y]$ | valore atteso condizionato |
| $M_X(t) = \mathbb E[e^{tX}]$ | funzione generatrice dei momenti |
| $\varphi_X(t) = \mathbb E[e^{itX}]$ | funzione caratteristica |
| $\mathrm{Gamma}(\alpha, \beta)$ | Gamma con forma $\alpha$ e **tasso** $\beta$ (media $\alpha/\beta$) |
| $N(\mu, V)$ | vettore normale di media $\mu$ e matrice di covarianza $V$ |
| $d_{TV}(P, P')$ | distanza in variazione totale |
| $X \le_{st} Y$ | dominazione stocastica |
| $P = (p_{ij})$, $\mu$ | matrice di transizione, legge iniziale della catena |
| $h_i^A$, $k_i^A$ | probabilità e tempo medio di raggiungere $A$ partendo da $i$ |

## 🔗 Mappa delle implicazioni

Le frecce che **non** valgono sono le domande preferite all'orale.

| Da | Segue? | A | Perché |
|---|---|---|---|
| convergenza q.c. | ✅ | in probabilità | [mattoncino 25](#_25-modi-di-convergenza-lévy-e-slutsky) |
| in $L^p$ | ✅ | in probabilità | Markov |
| in probabilità | ✅ | in distribuzione | [mattoncino 25](#_25-modi-di-convergenza-lévy-e-slutsky) |
| in probabilità | ❌ | q.c. | blocchi che scorrono su $[0,1]$ |
| in distribuzione verso una costante | ✅ | in probabilità | [mattoncino 25](#_25-modi-di-convergenza-lévy-e-slutsky) |
| indipendenti | ✅ | scorrelate | [mattoncino 13](#_13-covarianza-correlazione-e-scambiabilità) |
| scorrelate | ❌ | indipendenti | $X$ e $X^2$ con $X \sim N(0,1)$ |
| scorrelate **e congiuntamente gaussiane** | ✅ | indipendenti | [mattoncino 23](#_23-indipendenza-condizionamento-e-cochran) |
| marginali gaussiane | ❌ | vettore gaussiano | [mattoncino 23](#_23-indipendenza-condizionamento-e-cochran) |
| indipendenti a coppie | ❌ | indipendenti | [due monete](#_7-indipendenza-e-borelcantelli-ii) |
| legge forte | ✅ | legge debole | [mattoncino 19](#_19-legge-debole-e-legge-forte) |
| catena finita irriducibile | ✅ | unica $\pi$ invariante, $\pi > 0$ | [mattoncino 33](#_33-distribuzioni-invarianti) |
| irriducibile | ❌ | converge all'equilibrio | serve l'aperiodicità, [mattoncino 34](#_34-periodo-e-convergenza-allequilibrio) |

---
> [!NOTE]
> **🎯 Parte I in 30 secondi.** Un **evento** è un elemento di una σ-algebra, e la probabilità è una misura di massa $1$. Non possiamo dare una probabilità a *tutti* i sottoinsiemi di $[0,1]$ (Vitali), quindi lavoriamo con la σ-algebra **generata** da una famiglia semplice, per esempio le semirette che generano i boreliani. Due strumenti reggono tutto: il **teorema π-λ di Dynkin** (per l'*unicità*: due misure uguali su un π-sistema sono uguali sulla σ-algebra generata) e **Carathéodory** (per l'*esistenza*). Una **variabile aleatoria** è una funzione misurabile, la sua **legge** $\mu_X$ è determinata dalla **F.D.R.** $F_X$, e ogni legge su $\R$ si scompone in parte discreta, assolutamente continua e singolare. Chiudono la parte l'**indipendenza** e i due lemmi di **Borel–Cantelli**.

## 1. σ-algebre, generatori e boreliani

📖 Lezione 1

> [!PREREQ]
> Probabilità I: spazio campionario ed eventi; operazioni tra insiemi (unione, intersezione, complementare, leggi di De Morgan).

> [!DEF]
> **Algebra e σ-algebra.** Una famiglia $\mathcal A \subseteq \mathcal P(\Omega)$ è un'**algebra** se $\Omega \in \mathcal A$, è chiusa per complementare e per unioni finite. È una **σ-algebra** se in più è chiusa per unioni numerabili: se $A_n \in \mathcal F$ per ogni $n$, allora $\bigcup_n A_n \in \mathcal F$.

Per De Morgan una σ-algebra è chiusa anche per intersezioni numerabili, differenze e quindi per $\limsup$ e $\liminf$ di successioni di eventi (mattoncino 4).

> [!DEF]
> **σ-algebra generata.** Data una famiglia qualsiasi $\mathcal C \subseteq \mathcal P(\Omega)$, la σ-algebra generata è
> $$\sigma(\mathcal C) = \bigcap \{\mathcal F : \mathcal F \text{ σ-algebra}, \ \mathcal C \subseteq \mathcal F\}.$$
> È la *più piccola* σ-algebra che contiene $\mathcal C$ (l'intersezione di σ-algebre è una σ-algebra, e $\mathcal P(\Omega)$ è sempre nella famiglia, che quindi non è vuota).

> [!DEF]
> **Boreliani e π-sistemi.** $\mathcal B(\R)$ è la σ-algebra generata dagli aperti di $\R$; $\mathcal B(\R^n)$ quella generata dagli aperti di $\R^n$. Una famiglia $\mathcal I$ è un **π-sistema** se è chiusa per intersezioni finite: $A, B \in \mathcal I \Rightarrow A \cap B \in \mathcal I$.

> [!THM]
> **Generatori dei boreliani.** Sia $\pi(\R) = \{(-\infty, x] : x \in \R\}$. Allora $\pi(\R)$ è un π-sistema e
> $$\mathcal B(\R) = \sigma(\pi(\R)).$$

<details>
<summary>📜 Dimostrazione</summary>

$(-\infty, x] \cap (-\infty, y] = (-\infty, x \wedge y]$, quindi è un π-sistema.

**Inclusione ⊆.** Ogni $(-\infty, x]$ è chiuso, dunque boreliano: $\sigma(\pi(\R)) \subseteq \mathcal B(\R)$.

**Inclusione ⊇.** In $\sigma(\pi(\R))$ ci sono $(a, b] = (-\infty, b] \setminus (-\infty, a]$ e quindi gli intervalli aperti
$$(a, b) = \bigcup_{n} \left(a, b - \tfrac1n\right].$$
Ogni aperto di $\R$ è unione **numerabile** di intervalli aperti a estremi razionali, dunque sta in $\sigma(\pi(\R))$. Essendo $\mathcal B(\R)$ la più piccola σ-algebra con gli aperti, $\mathcal B(\R) \subseteq \sigma(\pi(\R))$. $\square$

</details>

> [!TIP]
> **Intuizione:** le semirette sono il "minimo indispensabile". Tutto quello che vale per le semirette e si conserva per operazioni numerabili vale per tutti i boreliani: è esattamente il motivo per cui la **F.D.R.**, che guarda solo le semirette, determina la legge (mattoncino 5).

**Esercizio di lezione (Williams): la densità asintotica.** Su $\Omega = \N$ poniamo $[n] = \{1, \dots, n\}$ e, quando il limite esiste,
$$d(C) = \lim_{n \to \infty} \frac{\abs{C \cap [n]}}{n}.$$
La famiglia $\mathcal C = \{C : d(C) \text{ esiste}\}$ contiene $\N$ ed è chiusa per complementare, con $d(C^c) = 1 - d(C)$. **Non è un'algebra**: non è chiusa per intersezione.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

Sia $E$ l'insieme dei pari, $d(E) = 1/2$. Sui blocchi $I_m = [10^m, 10^{m+1} - 1]$ definiamo $F$ prendendo i **pari** di $I_m$ per $m$ pari e i **dispari** di $I_m$ per $m$ dispari. In ogni blocco $F$ contiene metà degli elementi, quindi $d(F) = 1/2$.

Però $E \cap F$ contiene **tutti** i pari dei blocchi con $m$ pari e **nessun** elemento dei blocchi con $m$ dispari. Calcolando la frequenza alla fine di un blocco pari ($n = 10^{2k+1} - 1$) e alla fine di un blocco dispari ($n = 10^{2k+2} - 1$) si ottengono due valori limite diversi (circa $\tfrac{1}{2} \cdot \tfrac{10}{11}$ e $\tfrac{1}{2} \cdot \tfrac{1}{11}$). Il limite non esiste: $E \cap F \notin \mathcal C$. $\square$

</details>

> [!WARNING]
> **Attenzione:** "esiste la frequenza limite" non basta per avere una probabilità. La densità asintotica è additiva sugli insiemi disgiunti per cui esiste, ma **non** è σ-additiva (ogni singoletto ha densità $0$, mentre $\N$ ha densità $1$). È un ottimo controesempio da orale.

---

## 2. Misure e teorema π-λ di Dynkin

📖 Lezione 1

> [!PREREQ]
> [σ-algebre e π-sistemi](#_1-σ-algebre-generatori-e-boreliani); serie a termini positivi.

> [!DEF]
> **Misura.** Su uno spazio misurabile $(\Omega, \mathcal F)$, una funzione $\mu : \mathcal F \to [0, +\infty]$ è una misura se $\mu(\emptyset) = 0$ ed è **σ-additiva**: per $A_n \in \mathcal F$ a due a due disgiunti
> $$\mu\Big(\bigcup_n A_n\Big) = \sum_n \mu(A_n).$$
> È *finita* se $\mu(\Omega) < \infty$, **σ-finita** se $\Omega = \bigcup_n \Omega_n$ con $\mu(\Omega_n) < \infty$, ed è una **probabilità** se $\mu(\Omega) = 1$.

> [!DEF]
> **d-sistema (sistema di Dynkin).** Una famiglia $\mathcal D \subseteq \mathcal P(\Omega)$ con
> 1. $\Omega \in \mathcal D$;
> 2. se $A, B \in \mathcal D$ e $A \subseteq B$, allora $B \setminus A \in \mathcal D$;
> 3. se $A_n \in \mathcal D$ e $A_n \uparrow$, allora $\bigcup_n A_n \in \mathcal D$.
>
> $d(\mathcal E)$ è il più piccolo d-sistema che contiene $\mathcal E$, e $d(\mathcal E) \subseteq \sigma(\mathcal E)$.

> [!THM]
> **Lemma di Dynkin.** Una famiglia è una σ-algebra se e solo se è sia un π-sistema sia un d-sistema.

> [!THM]
> **Teorema π-λ di Dynkin.** Se $\mathcal I$ è un π-sistema, allora
> $$d(\mathcal I) = \sigma(\mathcal I).$$
> Di conseguenza ogni d-sistema che contiene un π-sistema $\mathcal I$ contiene anche $\sigma(\mathcal I)$.

<details>
<summary>📜 Dimostrazione</summary>

Basta mostrare che $d(\mathcal I)$ è un π-sistema: per il lemma di Dynkin è allora una σ-algebra che contiene $\mathcal I$, quindi contiene $\sigma(\mathcal I)$, e l'altra inclusione è già nota.

**Passo 1.** $\mathcal D_1 = \{B \in d(\mathcal I) : B \cap C \in d(\mathcal I) \ \forall C \in \mathcal I\}$. Contiene $\mathcal I$ (perché $\mathcal I$ è un π-sistema) ed è un d-sistema: $(B \setminus A) \cap C = (B \cap C) \setminus (A \cap C)$ e $(\bigcup_n A_n) \cap C = \bigcup_n (A_n \cap C)$. Per minimalità $\mathcal D_1 = d(\mathcal I)$.

**Passo 2.** $\mathcal D_2 = \{A \in d(\mathcal I) : A \cap B \in d(\mathcal I) \ \forall B \in d(\mathcal I)\}$. Dal passo 1 contiene $\mathcal I$, e con gli stessi conti è un d-sistema. Quindi $\mathcal D_2 = d(\mathcal I)$: $d(\mathcal I)$ è chiuso per intersezioni. $\square$

</details>

> [!THM]
> **Unicità della misura (Williams).** Siano $\mu_1, \mu_2$ misure su $(\Omega, \sigma(\mathcal I))$, con $\mathcal I$ π-sistema, tali che $\mu_1(\Omega) = \mu_2(\Omega) < \infty$ e $\mu_1 = \mu_2$ su $\mathcal I$. Allora $\mu_1 = \mu_2$ su tutta $\sigma(\mathcal I)$.

<details>
<summary>📜 Dimostrazione</summary>

$\mathcal D = \{A \in \sigma(\mathcal I) : \mu_1(A) = \mu_2(A)\}$ contiene $\mathcal I$ ed è un d-sistema:
- $\Omega \in \mathcal D$ per ipotesi;
- se $A \subseteq B$ in $\mathcal D$: $\mu_i(B \setminus A) = \mu_i(B) - \mu_i(A)$, lecito perché le misure sono finite;
- se $A_n \uparrow A$: $\mu_i(A) = \lim_n \mu_i(A_n)$ per continuità dal basso.

Per π-λ, $\mathcal D \supseteq \sigma(\mathcal I)$. $\square$

</details>

> [!TIP]
> **Strategia di attacco:** per dimostrare che "una proprietà vale per tutti gli eventi di $\sigma(\mathcal I)$":
> 1. verificala su un π-sistema comodo $\mathcal I$ (semirette, rettangoli, cilindri);
> 2. mostra che gli eventi con la proprietà formano un d-sistema;
> 3. concludi con π-λ.
>
> È lo schema dietro l'unicità della legge, l'indipendenza tramite F.D.R. (mattoncino 7) e la misura prodotto (mattoncino 8).

> [!WARNING]
> **Attenzione:** l'ipotesi "π-sistema" non si può togliere. Su $\Omega = \{1,2,3,4\}$ la famiglia $\{\{1,2\}, \{1,3\}\}$ genera $\mathcal P(\Omega)$, ma le misure uniformi e quella con masse $(\tfrac12, 0, 0, \tfrac12)$ coincidono su entrambi gli insiemi ($\tfrac12$) e sono diverse. Il problema: $\{1,2\} \cap \{1,3\} = \{1\}$ non è nella famiglia.

---

## 3. Carathéodory e misura di Lebesgue

📖 Lezione 2

> [!PREREQ]
> [Misure e π-λ](#_2-misure-e-teorema-π-λ-di-dynkin).

Perché tanta fatica? Perché **non** esiste una misura definita su *tutti* i sottoinsiemi di $[0,1)$, invariante per traslazioni (modulo $1$) e con $\mu([0,1)) = 1$.

> [!THM]
> **Insieme di Vitali.** Su $[0,1)$ diciamo $x \sim y$ se $x - y \in \Q$. Scelto un rappresentante per classe (assioma della scelta) si ottiene $V$, e i traslati $V_q = V + q \pmod 1$, $q \in \Q \cap [0,1)$, sono disgiunti e ricoprono $[0,1)$. Una misura invariante darebbe $1 = \sum_q \mu(V)$, impossibile sia con $\mu(V) = 0$ sia con $\mu(V) > 0$.

> [!DEF]
> **Semianello e premisura.** Un **semianello** $\mathcal S$ contiene $\emptyset$, è chiuso per intersezioni finite, e la differenza di due suoi elementi è unione finita disgiunta di elementi di $\mathcal S$ (esempio: gli intervalli $(a, b]$). Una **premisura** è una $\mu_0 : \mathcal S \to [0, \infty]$ σ-additiva su $\mathcal S$ (quando l'unione sta in $\mathcal S$).

> [!THM]
> **Teorema di estensione di Carathéodory.** Una premisura $\mu_0$ su un semianello $\mathcal S$ si estende a una misura su $\sigma(\mathcal S)$. L'estensione si costruisce con la **misura esterna**
> $$\mu^*(A) = \inf\Big\{\sum_n \mu_0(S_n) : S_n \in \mathcal S, \ A \subseteq \bigcup_n S_n\Big\},$$
> ristretta agli insiemi **µ\*-misurabili**, cioè gli $E$ con $\mu^*(A) = \mu^*(A \cap E) + \mu^*(A \cap E^c)$ per ogni $A$. Se $\mu_0$ è σ-finita l'estensione è **unica** (per π-λ: un semianello è un π-sistema).

> [!DEF]
> **Misura di Lebesgue.** È l'estensione di Carathéodory di $\lambda((a,b]) = b - a$. È l'unica misura su $\mathcal B(\R)$ che dà a ogni intervallo la sua lunghezza; analogamente $\lambda_n$ su $\mathcal B(\R^n)$ a partire dal volume dei parallelepipedi.

> [!TIP]
> **Intuizione:** Carathéodory fa *esistere* la misura, Dynkin la rende *unica*. Nella pratica d'esame non ricostruirai mai $\mu^*$: ti basta sapere che **basta assegnare la misura agli intervalli** (o la F.D.R.) e il resto è determinato.

---

## 4. Proprietà della misura, limsup e liminf, Borel–Cantelli I

📖 Lezione 2

> [!PREREQ]
> [Misure](#_2-misure-e-teorema-π-λ-di-dynkin); serie convergenti.

> [!THM]
> **Proprietà elementari della probabilità.** Per una probabilità $\mathbb P$:
> 1. monotonia: $A \subseteq B \Rightarrow \mathbb P(A) \le \mathbb P(B)$;
> 2. sub-additività numerabile: $\mathbb P(\bigcup_n A_n) \le \sum_n \mathbb P(A_n)$;
> 3. inclusione-esclusione: $\mathbb P(A \cup B) = \mathbb P(A) + \mathbb P(B) - \mathbb P(A \cap B)$, e in generale con le somme alterne sulle intersezioni;
> 4. continuità: se $A_n \uparrow A$ oppure $A_n \downarrow A$, allora $\mathbb P(A_n) \to \mathbb P(A)$.

Un insieme $N$ è **trascurabile** se è contenuto in un evento di probabilità nulla; una proprietà vale **quasi certamente (q.c.)** se l'insieme dove fallisce è trascurabile.

> [!DEF]
> **Limsup e liminf di eventi.**
> $$\limsup_n A_n = \bigcap_{n} \bigcup_{k \ge n} A_k = \{A_n \text{ infinitamente spesso (i.o.)}\},$$
> $$\liminf_n A_n = \bigcup_{n} \bigcap_{k \ge n} A_k = \{A_n \text{ definitivamente}\}.$$
> In termini di indicatori: $\mathbf 1_{\limsup A_n} = \limsup_n \mathbf 1_{A_n}$ e $\mathbf 1_{\liminf A_n} = \liminf_n \mathbf 1_{A_n}$.

> [!THM]
> **Fatou per eventi.** $\mathbb P(\liminf_n A_n) \le \liminf_n \mathbb P(A_n) \le \limsup_n \mathbb P(A_n) \le \mathbb P(\limsup_n A_n)$.

> [!THM]
> **Primo lemma di Borel–Cantelli.** Se $\sum_n \mathbb P(A_n) < \infty$, allora $\mathbb P(\limsup_n A_n) = 0$: quasi certamente solo un numero finito di $A_n$ si verifica.

<details>
<summary>📜 Dimostrazione</summary>

Per ogni $n$, $\limsup_k A_k \subseteq \bigcup_{k \ge n} A_k$, quindi per sub-additività
$$\mathbb P(\limsup_k A_k) \le \sum_{k \ge n} \mathbb P(A_k) \xrightarrow[n \to \infty]{} 0,$$
perché è la coda di una serie convergente. $\square$

</details>

> [!TIP]
> **Strategia di attacco:** per mostrare che "$X_n \to 0$ q.c." spesso basta fissare $\varepsilon > 0$, stimare $\mathbb P(\abs{X_n} > \varepsilon)$ (con Markov o Chebyshev) e verificare che la serie converge. Borel–Cantelli I dice che $\abs{X_n} \le \varepsilon$ definitivamente, q.c.; poi prendi $\varepsilon = 1/m$ e intersechi su $m$.

> [!WARNING]
> **Attenzione:** BC I **non** richiede indipendenza; il viceversa sì (mattoncino 7). Se la serie diverge senza indipendenza non puoi concludere nulla: con $A_n = A$ fisso e $\mathbb P(A) = 1/2$ la serie diverge, ma $\mathbb P(\limsup A_n) = 1/2$.

---

## 5. Variabili aleatorie, legge e funzione di ripartizione

📖 Lezione 2

> [!PREREQ]
> [Generatori dei boreliani](#_1-σ-algebre-generatori-e-boreliani), [unicità della misura](#_2-misure-e-teorema-π-λ-di-dynkin).

> [!DEF]
> **Variabile aleatoria.** $X : \Omega \to \R$ è una v.a. se è *misurabile*: $X^{-1}(B) \in \mathcal F$ per ogni $B \in \mathcal B(\R)$. Per i generatori basta controllare $\{X \le x\} \in \mathcal F$ per ogni $x \in \R$.

> [!DEF]
> **Legge e F.D.R.** La **legge** di $X$ è la misura immagine $\mu_X(B) = \mathbb P(X \in B)$ su $\mathcal B(\R)$. La **funzione di ripartizione** è
> $$F_X(x) = \mathbb P(X \le x) = \mu_X((-\infty, x]).$$

> [!THM]
> **Caratterizzazione delle F.D.R.** $F_X$ è non decrescente, continua a destra, con $F_X(-\infty) = 0$ e $F_X(+\infty) = 1$. Viceversa ogni $F$ con queste proprietà è la F.D.R. di un'unica legge su $\R$. Inoltre $\mathbb P(X = x) = F_X(x) - F_X(x^-)$: i salti sono gli **atomi**, e sono al più numerabili.

L'unicità è π-λ applicato al π-sistema $\pi(\R)$; l'esistenza si ottiene con Carathéodory da $\mu((a, b]) = F(b) - F(a)$, oppure con la costruzione di Skorokhod (mattoncino 6).

Le funzioni misurabili si comportano bene: somme, prodotti, composizioni con funzioni boreliane, $\sup_n X_n$, $\inf_n X_n$, $\limsup_n X_n$ e $\liminf_n X_n$ di v.a. sono v.a.

> [!WARNING]
> **Attenzione:** con la convenzione del corso $F_X(x) = \mathbb P(X \le x)$ con "≤". Quindi $\mathbb P(X < x) = F_X(x^-)$ e $\mathbb P(a < X \le b) = F_X(b) - F_X(a)$: nelle leggi discrete sbagliare $<$ con $\le$ fa perdere un atomo.

---

## 6. Classificazione delle leggi e rappresentazione di Skorokhod

📖 Lezione 2

> [!PREREQ]
> [Legge e F.D.R.](#_5-variabili-aleatorie-legge-e-funzione-di-ripartizione), [misura di Lebesgue](#_3-carathéodory-e-misura-di-lebesgue).

> [!DEF]
> **Assoluta continuità e ortogonalità.** $\mu \ll \nu$ se $\nu(A) = 0 \Rightarrow \mu(A) = 0$. $\mu \perp \nu$ se esiste $N$ con $\mu(N) = 0$ e $\nu(N^c) = 0$: le due misure vivono su insiemi disgiunti.

Una legge $\mu_X$ su $\R$ è:
- **discreta** se è concentrata su un insieme numerabile di atomi;
- **assolutamente continua** se $\mu_X \ll \lambda$: allora esiste una **densità** $f_X \ge 0$ con $F_X(x) = \int_{-\infty}^x f_X(t) \dd t$ (Radon–Nikodym, mattoncino 27);
- **singolare (continua)** se non ha atomi ma $\mu_X \perp \lambda$.

**L'esempio di Cantor.** La funzione di Cantor $F$ è continua, non decrescente, costante su ogni intervallo tolto nella costruzione dell'insieme di Cantor $K$. La legge corrispondente non ha atomi (perché $F$ è continua) ma dà massa $1$ a $K$, che ha misura di Lebesgue nulla: è **singolare**. Concretamente: $X = \sum_{n \ge 1} \frac{2\xi_n}{3^n}$ con $\xi_n$ Bernoulli$(1/2)$ indipendenti.

> [!THM]
> **Decomposizione di Lebesgue.** Ogni legge su $\R$ si scrive in modo unico come
> $$\mu = \alpha \mu_d + \beta \mu_{ac} + \gamma \mu_s, \qquad \alpha + \beta + \gamma = 1,$$
> con $\mu_d$ discreta, $\mu_{ac}$ assolutamente continua e $\mu_s$ singolare continua.

> [!THM]
> **Rappresentazione di Skorokhod.** Sia $F$ una F.D.R. e
> $$F^{-1}(u) = \inf\{x \in \R : F(x) \ge u\}, \qquad u \in (0,1).$$
> Se $U \sim \mathrm{Unif}(0,1)$, allora $X = F^{-1}(U)$ ha F.D.R. $F$.

<details>
<summary>📜 Dimostrazione</summary>

Per continuità a destra di $F$ l'inf è un minimo, e vale l'equivalenza
$$F^{-1}(u) \le x \iff u \le F(x).$$
(Se $u \le F(x)$, allora $x$ è nell'insieme e $F^{-1}(u) \le x$; viceversa se $F^{-1}(u) \le x$, per monotonia $F(x) \ge F(F^{-1}(u)) \ge u$.) Quindi
$$\mathbb P(F^{-1}(U) \le x) = \mathbb P(U \le F(x)) = F(x). \ \square$$

</details>

> [!TIP]
> **Intuizione:** è il metodo con cui il computer simula qualsiasi legge da un numero uniforme ("metodo dell'inversione"). Per $\mathrm{Exp}(\lambda)$: $F^{-1}(u) = -\frac{1}{\lambda}\ln(1-u)$. Lo stesso trucco costruisce il **coupling quantile** del mattoncino 29.

---

## 7. Indipendenza e Borel–Cantelli II

📖 Lezione 2

> [!PREREQ]
> [Teorema π-λ](#_2-misure-e-teorema-π-λ-di-dynkin), [Borel–Cantelli I](#_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i).

> [!DEF]
> **σ-algebra generata da una v.a.** $\sigma(X) = \{X^{-1}(B) : B \in \mathcal B(\R)\}$: sono gli eventi di cui si sa dire se sono accaduti conoscendo il valore di $X$.

> [!DEF]
> **Indipendenza.** Le σ-algebre $\mathcal G_1, \mathcal G_2, \dots$ sono indipendenti se per ogni scelta finita di indici distinti $i_1, \dots, i_k$ e di $G_j \in \mathcal G_{i_j}$
> $$\mathbb P(G_1 \cap \dots \cap G_k) = \mathbb P(G_1) \cdots \mathbb P(G_k).$$
> Eventi indipendenti: le $\sigma(A_i) = \{\emptyset, A_i, A_i^c, \Omega\}$ lo sono. V.a. indipendenti: le $\sigma(X_i)$ lo sono.

> [!THM]
> **Criterio sui π-sistemi.** Se $\mathcal I, \mathcal J$ sono π-sistemi con $\mathbb P(I \cap J) = \mathbb P(I)\mathbb P(J)$ per ogni $I \in \mathcal I$, $J \in \mathcal J$, allora $\sigma(\mathcal I)$ e $\sigma(\mathcal J)$ sono indipendenti. In particolare $X$ e $Y$ sono indipendenti se e solo se
> $$\mathbb P(X \le x, Y \le y) = F_X(x) F_Y(y) \quad \forall x, y.$$

<details>
<summary>📜 Dimostrazione</summary>

Fissato $I \in \mathcal I$, le due misure finite $J \mapsto \mathbb P(I \cap J)$ e $J \mapsto \mathbb P(I)\mathbb P(J)$ hanno la stessa massa totale $\mathbb P(I)$ e coincidono su $\mathcal J$: per l'unicità coincidono su $\sigma(\mathcal J)$. Ora fissato $G \in \sigma(\mathcal J)$ ripeti l'argomento nella prima variabile. $\square$

</details>

> [!WARNING]
> **Attenzione: indipendenza a coppie non basta.** Lancia due monete eque e poni $A = \{\text{prima testa}\}$, $B = \{\text{seconda testa}\}$, $C = \{\text{risultati uguali}\}$. Ogni coppia è indipendente ($\mathbb P = \tfrac14 = \tfrac12 \cdot \tfrac12$) ma $\mathbb P(A \cap B \cap C) = \tfrac14 \ne \tfrac18$.

> [!THM]
> **Secondo lemma di Borel–Cantelli.** Se gli $A_n$ sono **indipendenti** e $\sum_n \mathbb P(A_n) = \infty$, allora $\mathbb P(\limsup_n A_n) = 1$.

<details>
<summary>📜 Dimostrazione</summary>

Il complementare è $\liminf_n A_n^c = \bigcup_n \bigcap_{k \ge n} A_k^c$. Per indipendenza e $1 - x \le e^{-x}$:
$$\mathbb P\Big(\bigcap_{k=n}^{m} A_k^c\Big) = \prod_{k=n}^m (1 - \mathbb P(A_k)) \le \exp\Big(-\sum_{k=n}^m \mathbb P(A_k)\Big) \xrightarrow[m \to \infty]{} 0.$$
Per continuità dall'alto $\mathbb P(\bigcap_{k \ge n} A_k^c) = 0$ per ogni $n$, e un'unione numerabile di eventi nulli è nulla. $\square$

</details>

**Esempio: le scimmie e la tastiera.** Una sequenza di lanci di moneta equa contiene q.c. infinite volte la stringa TCT: gli eventi "TCT nei lanci $3n+1, 3n+2, 3n+3$" sono indipendenti con probabilità $\tfrac18$, e la serie diverge.

> [!TIP]
> **Strategia di attacco (le due facce di BC):**
> 1. calcola $\sum_n \mathbb P(A_n)$;
> 2. se converge: $\mathbb P(\text{i.o.}) = 0$, senza ipotesi;
> 3. se diverge: con indipendenza (o $k$-dipendenza, mattoncino 9, o Kochen–Stone, mattoncino 14) $\mathbb P(\text{i.o.}) = 1$.

### ✅ Verifica veloce – Parte I

<details>
<summary>1. Perché non si definisce la probabilità su tutti i sottoinsiemi di [0,1]?</summary>

Perché, per l'insieme di Vitali, non esiste una misura invariante per traslazioni definita su tutto $\mathcal P([0,1))$ con massa $1$. Ci si restringe alla σ-algebra dei boreliani (o dei Lebesgue-misurabili).

</details>

<details>
<summary>2. Che cosa serve per dire che due misure che coincidono su una famiglia coincidono ovunque?</summary>

Che la famiglia sia un **π-sistema** che genera la σ-algebra e che le due misure abbiano la stessa massa totale finita. È il teorema di unicità, conseguenza di π-λ di Dynkin.

</details>

<details>
<summary>3. Perché la funzione di ripartizione determina la legge?</summary>

Perché le semirette $(-\infty, x]$ formano un π-sistema che genera $\mathcal B(\R)$: due leggi con la stessa F.D.R. coincidono sul π-sistema, quindi su tutti i boreliani.

</details>

<details>
<summary>4. Fai un esempio di legge senza atomi e senza densità.</summary>

La legge di Cantor: la F.D.R. è la funzione di Cantor, continua, ma la massa sta tutta sull'insieme di Cantor, che ha misura di Lebesgue nulla.

</details>

<details>
<summary>5. Qual è la differenza di ipotesi tra il primo e il secondo lemma di Borel–Cantelli?</summary>

Il primo (serie convergente, probabilità di i.o. nulla) non richiede nulla. Il secondo (serie divergente, probabilità di i.o. uguale a uno) richiede l'indipendenza, o almeno un controllo delle correlazioni come in Kochen–Stone.

</details>

---
> [!NOTE]
> **🎯 Parte II in 30 secondi.** Un **vettore aleatorio** $X = (X_1, \dots, X_n)$ è una funzione misurabile a valori in $(\R^n, \mathcal B(\R^n))$. La sua legge è determinata dalla **F.D.R. congiunta** (π-λ sui parallelepipedi), e le **marginali** si ottengono integrando le altre variabili, ma *non* determinano la congiunta. Se le componenti sono indipendenti la legge congiunta è la **misura prodotto**. Per trasformare un vettore con densità serve la **formula del cambio di variabile** con il determinante Jacobiano; la **convoluzione** è il caso della somma.

## 8. Vettori aleatori, ripartizione congiunta e marginali

📖 Lezioni 5 e 6

> [!PREREQ]
> [Legge e F.D.R.](#_5-variabili-aleatorie-legge-e-funzione-di-ripartizione), [criterio di indipendenza sui π-sistemi](#_7-indipendenza-e-borelcantelli-ii); Analisi II: integrali multipli e Fubini.

> [!DEF]
> **Vettore aleatorio e F.D.R. congiunta.** $X = (X_1, \dots, X_n) : \Omega \to \R^n$ è un vettore aleatorio se ogni componente è una v.a. (equivalente alla misurabilità rispetto a $\mathcal B(\R^n)$, che è la σ-algebra *prodotto* $\mathcal B(\R)^{\otimes n}$). La sua F.D.R. è
> $$F_X(x_1, \dots, x_n) = \mathbb P(X_1 \le x_1, \dots, X_n \le x_n).$$

Le "celle" $(-\infty, x_1] \times \dots \times (-\infty, x_n]$ formano un π-sistema che genera $\mathcal B(\R^n)$: quindi **la F.D.R. congiunta determina la legge** $\mu_X$. La probabilità di un parallelepipedo si ricava per differenze; in dimensione $2$:
$$\mathbb P(a_1 < X_1 \le b_1, a_2 < X_2 \le b_2) = F(b_1, b_2) - F(a_1, b_2) - F(b_1, a_2) + F(a_1, a_2).$$

> [!WARNING]
> **Attenzione:** in dimensione $n \ge 2$ "non decrescente in ogni variabile, continua a destra, limiti giusti" **non basta** per essere una F.D.R.: bisogna anche che la differenza qui sopra sia $\ge 0$ per ogni rettangolo. Il controesempio delle slide: $F(x,y) = 1$ se $x \ge 0$, $y \ge 0$ e $x + y \ge 1$, e $F = 0$ altrimenti. È monotona e continua a destra in ogni variabile, ma darebbe al quadrato $(0, 1]^2$ la massa $F(1,1) - F(0,1) - F(1,0) + F(0,0) = 1 - 1 - 1 + 0 = -1$.

> [!DEF]
> **Densità congiunta e marginali.** $X$ è assolutamente continuo se $\mu_X \ll \lambda_n$, cioè esiste $f_X \ge 0$ con $\mathbb P(X \in B) = \int_B f_X \dd \lambda_n$. Le marginali hanno densità
> $$f_{X_1}(x_1) = \int_{\R^{n-1}} f_X(x_1, x_2, \dots, x_n) \dd x_2 \cdots \dd x_n.$$

> [!THM]
> **Indipendenza e misura prodotto.** Per v.a. reali $X_1, \dots, X_m$ sono equivalenti:
> 1. sono indipendenti;
> 2. $\mu_X = \mu_{X_1} \otimes \dots \otimes \mu_{X_m}$ (misura prodotto);
> 3. $F_X(x_1, \dots, x_m) = F_{X_1}(x_1) \cdots F_{X_m}(x_m)$ per ogni $x$;
> 4. (se esistono le densità) $f_X(x) = f_{X_1}(x_1) \cdots f_{X_m}(x_m)$ quasi ovunque.

> [!WARNING]
> **Attenzione: le marginali non determinano la congiunta.** $(X, X)$ e $(X, X')$ con $X, X'$ i.i.d. $\mathrm{Unif}(0,1)$ hanno le stesse marginali; il primo vive sulla diagonale, il secondo è uniforme sul quadrato. Il primo mostra anche che **componenti assolutamente continue non danno un vettore assolutamente continuo**: la diagonale ha $\lambda_2$ nulla ma probabilità $1$.

> [!TIP]
> **Strategia di attacco (densità congiunta su un dominio):**
> 1. disegna il supporto e trova la costante imponendo $\int f = 1$;
> 2. per $\mathbb P((X,Y) \in A)$ integra $f$ su $A \cap \text{supporto}$, scegliendo l'ordine di integrazione che dà estremi semplici;
> 3. per le marginali integra nell'altra variabile **sulla sezione** del supporto;
> 4. indipendenza: serve che $f$ si fattorizzi **e** che il supporto sia un rettangolo.

**Esempio di lezione.** $f(x,y) = C(1 - x + y^2)$ su $(0,1)^2$. Integrando, $\int_0^1\int_0^1 (1 - x + y^2) \dd x \dd y = \frac12 + \frac13 = \frac56$, quindi $C = \frac65$. Poi
$$\mathbb P(X > Y) = \frac65 \int_0^1 \int_0^x (1 - x + y^2) \dd y \dd x = \frac65 \int_0^1 \Big(x - x^2 + \frac{x^3}{3}\Big) \dd x = \frac65 \cdot \frac14 = \frac{3}{10}.$$

---

## 9. Cambio di variabile e convoluzione

📖 Lezioni 5 e 6

> [!PREREQ]
> [Densità congiunta](#_8-vettori-aleatori-ripartizione-congiunta-e-marginali); Analisi II: teorema del cambiamento di variabili negli integrali multipli.

> [!THM]
> **Cambio di variabile in dimensione 1.** Se $X$ ha densità $f_X$ concentrata su un aperto $I$ e $g : I \to J$ è $C^1$ con $g' \ne 0$ (quindi strettamente monotona), allora $Y = g(X)$ ha densità
> $$f_Y(y) = f_X(g^{-1}(y)) \, \abs{(g^{-1})'(y)} \, \mathbf 1_J(y).$$
> Se $g$ non è monotona, si spezza $I$ in tratti di monotonia $I_k$ e si sommano i contributi: $f_Y(y) = \sum_k f_X(g_k^{-1}(y)) \abs{(g_k^{-1})'(y)}$.

**Esempio.** $X \sim N(0,1)$ e $Y = X^2$: i due rami $x = \pm\sqrt y$ danno
$$f_Y(y) = 2 \cdot \frac{1}{\sqrt{2\pi}} e^{-y/2} \cdot \frac{1}{2\sqrt y} = \frac{1}{\sqrt{2\pi y}} e^{-y/2}, \quad y > 0,$$
cioè $Y \sim \chi^2_1 = \mathrm{Gamma}(\tfrac12, \tfrac12)$.

> [!THM]
> **Cambio di variabile in R^n.** Se $X$ ha densità $f_X$ concentrata sull'aperto $U$ e $g : U \to V$ è un **$C^1$-diffeomorfismo**, allora $Y = g(X)$ ha densità
> $$f_Y(y) = f_X(g^{-1}(y)) \, \abs{\det D g^{-1}(y)} \, \mathbf 1_V(y).$$
> Caso affine: $Y = AX + b$ con $A$ invertibile dà $f_Y(y) = \dfrac{1}{\abs{\det A}} f_X(A^{-1}(y - b))$.

> [!THM]
> **Convoluzione.** Se $X, Y$ sono indipendenti con densità $f_X, f_Y$, allora $T = X + Y$ ha densità
> $$f_T(t) = \int_\R f_X(t - y) f_Y(y) \dd y = (f_X * f_Y)(t).$$

<details>
<summary>📜 Dimostrazione</summary>

Applica il cambio di variabile alla mappa $(x, y) \mapsto (t, v) = (x + y, y)$, che è un diffeomorfismo lineare di $\R^2$ con inversa $(t, v) \mapsto (t - v, v)$ e Jacobiano $1$. Quindi $f_{T,V}(t, v) = f_X(t - v) f_Y(v)$, e la marginale di $T$ si ottiene integrando in $v$. $\square$

</details>

> [!TIP]
> **Strategia di attacco (trucco della variabile ausiliaria):** per la legge di **una** funzione $T = g(X, Y)$ di un vettore $2$-dimensionale:
> 1. aggiungi una seconda variabile comoda ($V = Y$, oppure $V = X$) per avere un diffeomorfismo $(X, Y) \mapsto (T, V)$;
> 2. calcola la densità congiunta di $(T, V)$ con il Jacobiano dell'inversa;
> 3. trova il **nuovo supporto** (è qui che si sbaglia);
> 4. integra in $V$.
>
> Alternativa spesso più rapida: calcola direttamente la F.D.R. $\mathbb P(T \le t)$ come integrale doppio e deriva.

**Esempio di lezione (prodotto di uniformi).** $U, V$ i.i.d. $\mathrm{Unif}(0,1)$, $Z = UV$. Per $t \in (0,1)$:
$$F_Z(t) = \mathbb P(UV \le t) = t + \int_t^1 \frac{t}{u} \dd u = t - t\ln t.$$
Quindi $f_Z(t) = -\ln t$ su $(0,1)$, e vicino a $1$: $\mathbb P(UV > 1 - \delta) = 1 - F_Z(1 - \delta) \sim \frac{\delta^2}{2}$.

**Esempio di lezione (rapporto di esponenziali).** $X, Y$ i.i.d. $\mathrm{Exp}(\lambda)$ e $T = X/Y$. Per $t > 0$:
$$F_T(t) = \mathbb P(X \le tY) = \int_0^\infty \lambda e^{-\lambda y}(1 - e^{-\lambda t y}) \dd y = 1 - \frac{1}{1 + t} = \frac{t}{1+t},$$
quindi $f_T(t) = \frac{1}{(1+t)^2}$: **non dipende da** $\lambda$ (il rapporto è invariante per cambi di scala).

> [!THM]
> **Borel–Cantelli per eventi k-dipendenti.** Gli $A_n$ sono **$k$-dipendenti** se per ogni $n_1 < \dots < n_m$ con $n_{j+1} - n_j > k$ gli eventi $A_{n_1}, \dots, A_{n_m}$ sono indipendenti. Se sono $k$-dipendenti e $\sum_n \mathbb P(A_n) = \infty$, allora $\mathbb P(\limsup A_n) = 1$.

<details>
<summary>📜 Dimostrazione</summary>

Spezza gli indici nelle $k+1$ classi di resto modulo $k+1$. Almeno una sottoserie $\sum_j \mathbb P(A_{j(k+1)+r})$ diverge, e gli eventi di quella classe distano $k+1 > k$ tra loro, quindi sono indipendenti. Per BC II infiniti di essi accadono q.c. $\square$

</details>

**Applicazione (Lezione 6).** $X_n$ i.i.d. $\mathrm{Unif}(0,1)$ e $A_n = \{X_n X_{n+1} > 1 - \delta_n\}$. Per l'esempio del prodotto $\mathbb P(A_n) \sim \delta_n^2 / 2$.
- $\delta_n = 1/n$: la serie converge, quindi $\mathbb P(A_n \text{ i.o.}) = 0$ (BC I, nessuna ipotesi).
- $\delta_n = 1/\sqrt n$: $\mathbb P(A_n) \sim \frac{1}{2n}$, la serie diverge, e gli $A_n$ sono **1-dipendenti** ($A_n$ e $A_m$ condividono variabili solo se $\abs{n - m} = 1$): $\mathbb P(A_n \text{ i.o.}) = 1$.

### ✅ Verifica veloce – Parte II

<details>
<summary>1. Due vettori con le stesse marginali hanno la stessa legge?</summary>

No. Le marginali non vedono la dipendenza: la coppia con due copie della stessa uniforme e la coppia di due uniformi indipendenti hanno le stesse marginali ma leggi congiunte diverse.

</details>

<details>
<summary>2. Quando una densità congiunta che si fattorizza garantisce l'indipendenza?</summary>

Quando si scrive come prodotto di una funzione della prima variabile e di una della seconda su **tutto** il piano, indicatrici comprese. Se il supporto non è un rettangolo (per esempio un triangolo), l'indicatrice non si fattorizza e le componenti sono dipendenti.

</details>

<details>
<summary>3. Che cosa devi controllare prima di usare la formula del cambio di variabile in più dimensioni?</summary>

Che la trasformazione sia un diffeomorfismo di classe C1 tra l'aperto dove vive la densità e la sua immagine, e devi determinare con cura l'immagine, che diventa il nuovo supporto.

</details>

---

> [!NOTE]
> **🎯 Parte III in 30 secondi.** Gli eventi di **coda** (che non dipendono da nessun numero finito di variabili) hanno probabilità $0$ o $1$ se le variabili sono indipendenti: **legge 0-1 di Kolmogorov**. Il **valore atteso** è l'integrale rispetto a $\mathbb P$; si calcola sulla legge (**trasporto**) e si scambia con i limiti grazie a **convergenza monotona**, **dominata** e **Fatou**. Le disuguaglianze di **Markov, Chebyshev, Jensen, Cauchy–Schwarz** sono gli attrezzi di base. In $L^2$ compaiono **covarianza** e **correlazione**; con **Paley–Zygmund** e **Kochen–Stone** si ottiene un Borel–Cantelli II senza indipendenza.

**🎬 In movimento.** Se $X$ e $Y$ sono indipendenti con densità $f$ e $g$, la densità di $X + Y$ è $f * g$. Con due uniformi su $[0,1]$ si ottiene la densità triangolare su $[0,2]$.

<div class="anim" id="anim-convoluzione-2" data-anim="convoluzione" data-preset="bb">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

## 10. Blocchi disgiunti e legge 0-1 di Kolmogorov

📖 Lezione 7

> [!PREREQ]
> [Indipendenza e criterio sui π-sistemi](#_7-indipendenza-e-borelcantelli-ii).

> [!THM]
> **Blocchi disgiunti.** Se $\mathcal G_1, \mathcal G_2, \dots$ sono σ-algebre indipendenti e $I_1, I_2, \dots$ sono insiemi di indici a due a due disgiunti, allora le σ-algebre $\sigma(\mathcal G_i : i \in I_k)$, $k = 1, 2, \dots$, sono indipendenti. Esempio: se $X_1, X_2, \dots$ sono indipendenti, $X_1 + X_2$ e $X_3 X_4$ sono indipendenti.

La dimostrazione usa il π-sistema delle intersezioni finite $G_{i_1} \cap \dots \cap G_{i_r}$ con indici nel blocco, e il criterio del mattoncino 7.

> [!DEF]
> **σ-algebra di coda.** Per una successione di v.a. $(X_n)$ poniamo $\mathcal T_n = \sigma(X_{n+1}, X_{n+2}, \dots)$ e
> $$\mathcal T = \bigcap_n \mathcal T_n.$$
> Un evento di coda non cambia se modifichi un numero finito di variabili.

Esempi di eventi di coda: $\{\sum_n X_n \text{ converge}\}$, $\{\lim_n X_n \text{ esiste}\}$, $\{\limsup_n \frac{X_1 + \dots + X_n}{n} \le c\}$. Esempi di v.a. $\mathcal T$-misurabili: $\limsup_n X_n$, $\limsup_n \frac{S_n}{n}$.

> [!THM]
> **Legge 0-1 di Kolmogorov.** Se $X_1, X_2, \dots$ sono indipendenti, ogni evento di $\mathcal T$ ha probabilità $0$ o $1$, e ogni v.a. $\mathcal T$-misurabile è quasi certamente costante.

<details>
<summary>📜 Dimostrazione</summary>

$\mathcal X_n = \sigma(X_1, \dots, X_n)$ è indipendente da $\mathcal T_n$ (blocchi disgiunti), quindi da $\mathcal T \subseteq \mathcal T_n$. Allora $\mathcal T$ è indipendente da $\bigcup_n \mathcal X_n$, che è un π-sistema (un'algebra, anzi) che genera $\sigma(X_1, X_2, \dots) \supseteq \mathcal T$. Per il criterio sui π-sistemi $\mathcal T$ è indipendente da se stessa: per $A \in \mathcal T$, $\mathbb P(A) = \mathbb P(A \cap A) = \mathbb P(A)^2$, dunque $\mathbb P(A) \in \{0, 1\}$.

Se $Y$ è $\mathcal T$-misurabile, $\mathbb P(Y \le y) \in \{0,1\}$ per ogni $y$: la F.D.R. salta da $0$ a $1$ in un solo punto $c$, quindi $Y = c$ q.c. $\square$

</details>

**Esercizio di lezione (raggio di convergenza aleatorio).** $X_n$ i.i.d. e $S(z) = \sum_n X_n z^n$. Per Hadamard $\frac1R = \limsup_n \abs{X_n}^{1/n}$, che è $\mathcal T$-misurabile: **il raggio di convergenza è costante quasi certamente**.

> [!WARNING]
> **Attenzione:** la legge 0-1 dice che la probabilità è $0$ o $1$, **non quale dei due**. Per decidere servono altri strumenti (Borel–Cantelli, legge dei grandi numeri, serie di Kolmogorov).

---

## 11. Valore atteso e teoremi di passaggio al limite

📖 Lezione 7

> [!PREREQ]
> [Variabili aleatorie e legge](#_5-variabili-aleatorie-legge-e-funzione-di-ripartizione); Analisi: integrale di Lebesgue.

> [!DEF]
> **Valore atteso.** Per $X \ge 0$, $\mathbb E[X] = \int_\Omega X \dd\mathbb P \in [0, +\infty]$ (sup degli integrali delle funzioni semplici sotto $X$). In generale $X = X^+ - X^-$ e $X \in L^1$ se $\mathbb E\abs{X} < \infty$; in tal caso $\mathbb E[X] = \mathbb E[X^+] - \mathbb E[X^-]$.

> [!THM]
> **Teorema del trasporto.** Se $g : \R^n \to \R$ è boreliana e $g(X) \ge 0$ oppure $g(X) \in L^1$, allora
> $$\mathbb E[g(X)] = \int_{\R^n} g(x) \, \mu_X(\dd x),$$
> che diventa $\sum_k g(x_k) \mathbb P(X = x_k)$ nel caso discreto e $\int g(x) f_X(x) \dd x$ nel caso assolutamente continuo.

<details>
<summary>📜 Dimostrazione</summary>

Per $g = \mathbf 1_B$ è la definizione di legge. Per linearità vale per le funzioni semplici, per convergenza monotona per $g \ge 0$ (approssimata dal basso da funzioni semplici), e per differenza per $g$ integrabile. È lo schema "indicatrici, semplici, positive, integrabili" che rivedrai spesso. $\square$

</details>

> [!THM]
> **Convergenza monotona (MCT).** Se $0 \le X_n \uparrow X$ q.c., allora $\mathbb E[X_n] \uparrow \mathbb E[X]$.

> [!THM]
> **Lemma di Fatou.** Se $X_n \ge 0$, allora $\mathbb E[\liminf_n X_n] \le \liminf_n \mathbb E[X_n]$.

> [!THM]
> **Convergenza dominata (DCT).** Se $X_n \to X$ q.c. e $\abs{X_n} \le Y$ con $Y \in L^1$, allora $X \in L^1$ e $\mathbb E\abs{X_n - X} \to 0$, in particolare $\mathbb E[X_n] \to \mathbb E[X]$.

<details>
<summary>📜 Dimostrazione (DCT da Fatou)</summary>

$2Y - \abs{X_n - X} \ge 0$ e tende a $2Y$. Per Fatou
$$\mathbb E[2Y] \le \liminf_n \mathbb E[2Y - \abs{X_n - X}] = \mathbb E[2Y] - \limsup_n \mathbb E\abs{X_n - X},$$
e siccome $\mathbb E[2Y] < \infty$ si semplifica: $\limsup_n \mathbb E\abs{X_n - X} \le 0$. $\square$

</details>

**Conseguenza utile (formula della coda).** Per $X \ge 0$, $\mathbb E[X] = \int_0^\infty \mathbb P(X > t) \dd t$ (Fubini–Tonelli su $X = \int_0^\infty \mathbf 1_{\{t < X\}} \dd t$). Per $X$ a valori in $\N$: $\mathbb E[X] = \sum_{k \ge 1} \mathbb P(X \ge k)$.

> [!WARNING]
> **Attenzione:** senza dominazione il limite non passa sotto il valore atteso. Con $U \sim \mathrm{Unif}(0,1)$ e $X_n = n \mathbf 1_{\{U < 1/n\}}$: $X_n \to 0$ q.c. ma $\mathbb E[X_n] = 1$ per ogni $n$. Qui Fatou vale con disuguaglianza stretta ($0 < 1$).

---

## 12. Disuguaglianze e spazi Lp

📖 Lezione 7

> [!PREREQ]
> [Valore atteso](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite); funzioni convesse.

> [!THM]
> **Disuguaglianza di Markov.** Se $X \ge 0$ e $a > 0$: $\ \mathbb P(X \ge a) \le \dfrac{\mathbb E[X]}{a}$. Più in generale, per $g \ge 0$ non decrescente con $g(a) > 0$: $\mathbb P(X \ge a) \le \mathbb E[g(X)] / g(a)$.

> [!THM]
> **Disuguaglianza di Chebyshev.** Se $X \in L^2$ e $a > 0$: $\ \mathbb P(\abs{X - \mathbb E X} \ge a) \le \dfrac{\mathrm{Var}(X)}{a^2}$.

<details>
<summary>📜 Dimostrazione</summary>

Markov: $a \mathbf 1_{\{X \ge a\}} \le X$, e si prende il valore atteso. Chebyshev: Markov applicata a $(X - \mathbb E X)^2$ con soglia $a^2$. $\square$

</details>

> [!THM]
> <!-- rif: locale -->
> **Teorema della media.** Se $X \in L^1$ e $a \le X \le b$ q.c., allora $a \le \mathbb E[X] \le b$. Se $X \ge 0$ e $\mathbb E[X] = 0$, allora $X = 0$ q.c.

> [!THM]
> **Disuguaglianza di Jensen.** Se $\varphi$ è convessa, $X \in L^1$ e $\varphi(X) \in L^1$, allora
> $$\varphi(\mathbb E[X]) \le \mathbb E[\varphi(X)].$$

Esempi: $(\mathbb E X)^2 \le \mathbb E[X^2]$ (cioè $\mathrm{Var} \ge 0$), $e^{\mathbb E X} \le \mathbb E[e^X]$, $\mathbb E[\ln X] \le \ln \mathbb E[X]$.

> [!DEF]
> **Spazi Lp.** $L^p = \{X : \mathbb E\abs{X}^p < \infty\}$, $\ \norm{X}_p = (\mathbb E\abs{X}^p)^{1/p}$.

> [!THM]
> **Inclusione degli Lp.** Su uno spazio di **probabilità**, se $1 \le p \le q$ allora $\norm{X}_p \le \norm{X}_q$, quindi $L^q \subseteq L^p$.

<details>
<summary>📜 Dimostrazione</summary>

Jensen con $\varphi(x) = x^{q/p}$, convessa su $[0, \infty)$, applicata a $\abs{X}^p$: $(\mathbb E\abs{X}^p)^{q/p} \le \mathbb E\abs{X}^q$. $\square$

</details>

> [!DEF]
> **Varianza.** Per $X \in L^2$: $\mathrm{Var}(X) = \mathbb E[(X - \mathbb E X)^2] = \mathbb E[X^2] - (\mathbb E X)^2$, e $\mathrm{Var}(aX + b) = a^2 \mathrm{Var}(X)$.

> [!WARNING]
> **Attenzione:** l'inclusione $L^q \subseteq L^p$ usa che la massa totale è finita. Sulla retta con la misura di Lebesgue è falsa: $1/x$ su $(1, \infty)$ è in $L^2$ ma non in $L^1$.

---

## 13. Covarianza, correlazione e scambiabilità

📖 Lezione 8

> [!PREREQ]
> [Spazi Lp e varianza](#_12-disuguaglianze-e-spazi-lp).

> [!THM]
> **Cauchy–Schwarz.** Per $X, Y \in L^2$: $\ \abs{\mathbb E[XY]} \le \norm{X}_2 \norm{Y}_2$, con uguaglianza se e solo se $X$ e $Y$ sono linearmente dipendenti q.c.

> [!DEF]
> **Covarianza e correlazione.** $\mathrm{Cov}(X, Y) = \mathbb E[(X - \mathbb E X)(Y - \mathbb E Y)] = \mathbb E[XY] - \mathbb E X \, \mathbb E Y$. Se le varianze sono positive, il **coefficiente di Pearson** è
> $$\rho(X, Y) = \frac{\mathrm{Cov}(X, Y)}{\sqrt{\mathrm{Var} X \, \mathrm{Var} Y}} \in [-1, 1].$$
> $X$ e $Y$ sono **scorrelate** se $\mathrm{Cov}(X, Y) = 0$, **negativamente correlate** se $\mathrm{Cov}(X,Y) \le 0$ (per eventi: $\mathbb P(A \cap B) \le \mathbb P(A)\mathbb P(B)$).

> [!THM]
> **Varianza della somma.** $\mathrm{Var}\Big(\sum_{i=1}^n X_i\Big) = \sum_i \mathrm{Var}(X_i) + 2\sum_{i<j} \mathrm{Cov}(X_i, X_j)$. Se le $X_i$ sono scorrelate (in particolare se sono indipendenti) le varianze si sommano.

Indipendenti implica scorrelate perché $\mathbb E[XY] = \mathbb E X \, \mathbb E Y$ per v.a. indipendenti integrabili (misura prodotto e Fubini). Il viceversa è falso: con $X \sim N(0,1)$, $\mathrm{Cov}(X, X^2) = \mathbb E[X^3] = 0$, ma $X^2$ è funzione di $X$.

> [!DEF]
> **Scambiabilità.** $(X_n)$ è scambiabile se per ogni $m$ e ogni permutazione $\pi$ di $\{1, \dots, m\}$ il vettore $(X_{\pi(1)}, \dots, X_{\pi(m)})$ ha la stessa legge di $(X_1, \dots, X_m)$. Allora tutte le $X_i$ hanno la stessa media e varianza $\sigma^2$, e $\mathrm{Cov}(X_i, X_j) = \gamma$ per ogni $i \ne j$.

> [!THM]
> **Niente correlazione negativa all'infinito.** Se $(X_n)$ è una successione **infinita** scambiabile in $L^2$ con $\sigma^2 > 0$, allora $\gamma \ge 0$.

<details>
<summary>📜 Dimostrazione</summary>

$0 \le \mathrm{Var}(X_1 + \dots + X_n) = n\sigma^2 + n(n-1)\gamma$ per ogni $n$. Dividendo per $n(n-1)$: $\gamma \ge -\frac{\sigma^2}{n-1}$, e facendo $n \to \infty$ si ottiene $\gamma \ge 0$. $\square$

</details>

> [!TIP]
> **Intuizione:** le estrazioni **senza reimmissione** da un'urna finita sono scambiabili e negativamente correlate (se esce una rossa, la prossima è meno probabile). Il teorema dice che questo è possibile solo perché l'urna è **finita**: in una sequenza infinita scambiabile la correlazione negativa "si esaurirebbe".

---

## 14. Paley–Zygmund e Kochen–Stone

📖 Lezione 8

> [!PREREQ]
> [Cauchy–Schwarz](#_13-covarianza-correlazione-e-scambiabilità), [Borel–Cantelli](#_7-indipendenza-e-borelcantelli-ii).

> [!THM]
> **Disuguaglianza di Paley–Zygmund.** Se $X \ge 0$, $X \in L^2$ e $\lambda \in [0, 1)$:
> $$\mathbb P(X > \lambda \mathbb E[X]) \ge (1 - \lambda)^2 \frac{\mathbb E[X]^2}{\mathbb E[X^2]}.$$

<details>
<summary>📜 Dimostrazione</summary>

Spezza $X = X\mathbf 1_{\{X \le \lambda\mathbb E X\}} + X\mathbf 1_{\{X > \lambda \mathbb E X\}}$. Il primo pezzo ha media al più $\lambda \mathbb E X$; il secondo, per Cauchy–Schwarz, al più $\sqrt{\mathbb E[X^2] \, \mathbb P(X > \lambda \mathbb E X)}$. Quindi
$$(1 - \lambda)\mathbb E X \le \sqrt{\mathbb E[X^2] \, \mathbb P(X > \lambda \mathbb E X)},$$
e si eleva al quadrato. $\square$

</details>

Markov stima dall'**alto** la probabilità di valori grandi; Paley–Zygmund stima dal **basso** la probabilità di non essere troppo piccoli. È il "metodo del secondo momento".

> [!THM]
> **Lemma di Kochen–Stone (1964).** Per eventi qualsiasi con $\sum_n \mathbb P(A_n) = \infty$:
> $$\mathbb P(\limsup_n A_n) \ge \limsup_{k \to \infty} \frac{\Big(\sum_{n=1}^k \mathbb P(A_n)\Big)^2}{\sum_{i,j=1}^k \mathbb P(A_i \cap A_j)}.$$
> Se gli eventi sono **indipendenti a coppie** il rapporto tende a $1$: si ritrova BC II con un'ipotesi più debole.

<details>
<summary>📜 Dimostrazione</summary>

Sia $N_k = \sum_{n \le k} \mathbf 1_{A_n}$, così $\mathbb E N_k = S_k := \sum_{n \le k} \mathbb P(A_n)$ e $\mathbb E[N_k^2] = \sum_{i,j \le k} \mathbb P(A_i \cap A_j)$. Paley–Zygmund con $\lambda$ fissato dà
$$\mathbb P(N_k > \lambda S_k) \ge (1 - \lambda)^2 \frac{S_k^2}{\mathbb E[N_k^2]}.$$
Siccome $S_k \to \infty$, l'evento $\{N_k > \lambda S_k \text{ i.o.}\}$ è contenuto in $\{N_\infty = \infty\} = \limsup A_n$; per Fatou per eventi la probabilità del limsup è almeno il limsup delle probabilità. Poi $\lambda \to 0$. $\square$

</details>

**Esempio di lezione: urna di Pólya.** Un'urna contiene una rossa e una nera; a ogni estrazione si rimette la pallina con un'altra dello stesso colore. Sia $A_n = \{n\text{-esima estratta rossa}\}$.
- La legge di una sequenza con $k$ rosse su $m$ estrazioni è $\frac{k!(m-k)!}{(m+1)!}$: dipende solo da $k$, quindi le estrazioni sono **scambiabili**, e $S_m = \#\text{rosse}$ è uniforme su $\{0, \dots, m\}$.
- $\mathbb P(A_n) = \frac12$ e $\mathbb P(A_i \cap A_j) = \frac13$ per $i \ne j$: correlazione positiva ($\frac13 > \frac14$), niente indipendenza.
- Kochen–Stone: $\dfrac{(k/2)^2}{k/2 + k(k-1)/3} \to \dfrac{1/4}{1/3} = \dfrac34$, quindi $\mathbb P(A_n \text{ i.o.}) \ge \frac34$.
- Analisi esatta: la frazione di rosse converge a una $\mathrm{Unif}(0,1)$, che è q.c. positiva, quindi in realtà $\mathbb P(A_n \text{ i.o.}) = 1$.

> [!TIP]
> **Morale delle slide:** Kochen–Stone usa **solo i momenti primi e secondi**. Un processo non scambiabile con gli stessi $\mathbb P(A_n) = \frac12$ e $\mathbb P(A_i \cap A_j) = \frac13$ ha una legge congiunta intrattabile, ma la stima $\ge \frac34$ resta valida.

**Esercizio di lezione (memoria corta).** Se $\mathbb P(A_n) = p \in (0,1)$ e $\mathrm{Cov}(\mathbf 1_{A_i}, \mathbf 1_{A_j}) \le C\rho^{\abs{i-j}}$ con $0 < \rho < 1$, allora il denominatore è al più $kp + k(k-1)p^2 + 2Ck\frac{\rho}{1-\rho} = k^2p^2 + O(k)$, e il rapporto di Kochen–Stone tende a $1$: $\mathbb P(A_n \text{ i.o.}) = 1$.

### ✅ Verifica veloce – Parte III

<details>
<summary>1. L'evento "la serie delle X_n converge" è un evento di coda?</summary>

Sì: la convergenza di una serie non cambia se modifichi un numero finito di termini. Quindi, per variabili indipendenti, ha probabilità zero o uno.

</details>

<details>
<summary>2. Quale teorema usi per scambiare limite e valore atteso con una successione crescente di v.a. positive? E se non è monotona?</summary>

Convergenza monotona nel primo caso. Nel secondo serve una dominante integrabile (convergenza dominata); senza dominante hai solo la disuguaglianza di Fatou.

</details>

<details>
<summary>3. Indipendenti implica scorrelate: perché non vale il viceversa?</summary>

Perché la covarianza misura solo la dipendenza **lineare**. Una normale standard e il suo quadrato sono scorrelati ma uno è funzione dell'altro.

</details>

<details>
<summary>4. A che cosa serve Paley–Zygmund?</summary>

A stimare dal basso la probabilità che una variabile positiva non sia troppo piccola rispetto alla sua media, usando media e momento secondo. Da lì nasce Kochen–Stone, un secondo lemma di Borel–Cantelli senza indipendenza.

</details>

---
> [!NOTE]
> **🎯 Parte IV in 30 secondi.** $\mathbb E[X \mid Y]$ è **una variabile aleatoria**, funzione di $Y$, caratterizzata dall'**equazione di bilancio** $\mathbb E[X \mathbf 1_{\{Y \in B\}}] = \mathbb E[\mathbb E[X \mid Y]\mathbf 1_{\{Y \in B\}}]$: esiste, è unica q.c., ed è il **miglior predittore** di $X$ in $L^2$ tra le funzioni di $Y$. Con le densità si calcola dalla **densità condizionata** $f_{X \mid Y} = f_{X,Y}/f_Y$. La **varianza totale** spezza la varianza in "media delle varianze + varianza delle medie". La **MGF** $M_X(t) = \mathbb E[e^{tX}]$, quando è finita vicino a $0$, genera i momenti e identifica la legge. Chiudono la parte le **schede** delle leggi continue che userai sempre.

## 15. Valore atteso condizionato

📖 Lezioni 9–12

> [!PREREQ]
> [σ-algebra generata da una v.a.](#_7-indipendenza-e-borelcantelli-ii), [valore atteso](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite), [Cauchy–Schwarz e L2](#_13-covarianza-correlazione-e-scambiabilità).

**Da dove si parte.** Se $Y$ è discreta, la definizione elementare $\mathbb E[X \mid Y = y] = \mathbb E[X \mathbf 1_{\{Y = y\}}] / \mathbb P(Y = y)$ produce la v.a. $g(Y)$ con $g(y) = \mathbb E[X \mid Y = y]$. Moltiplicando per $\mathbf 1_{\{Y = y\}}$ e sommando su $y \in B$ si vede la proprietà che sopravvive anche quando $\mathbb P(Y = y) = 0$.

> [!DEF]
> **Valore atteso condizionato.** Sia $X \in L^1$. $\mathbb E[X \mid Y]$ è una v.a. $Z$ che è $\sigma(Y)$-misurabile (cioè $Z = g(Y)$ con $g$ boreliana) e soddisfa l'**equazione di bilancio**
> $$\mathbb E[X \mathbf 1_{\{Y \in B\}}] = \mathbb E[Z \mathbf 1_{\{Y \in B\}}] \quad \forall B \in \mathcal B(\R).$$
> Più in generale, per una sotto-σ-algebra $\mathcal G$: $Z$ è $\mathcal G$-misurabile e $\mathbb E[X\mathbf 1_G] = \mathbb E[Z \mathbf 1_G]$ per ogni $G \in \mathcal G$. Si scrive $\mathbb E[X \mid Y = y] = g(y)$.

> [!THM]
> **Esistenza e unicità del valore atteso condizionato (Williams).** Per ogni $X \in L^1$ esiste $Z = \mathbb E[X \mid Y]$, ed è unica q.c.: due versioni che soddisfano l'equazione di bilancio coincidono quasi certamente. L'equazione si estende a $\mathbb E[XW] = \mathbb E[ZW]$ per ogni $W$ limitata e $\sigma(Y)$-misurabile.

<details>
<summary>📜 Dimostrazione</summary>

**Unicità.** Se $Z_1, Z_2$ soddisfano il bilancio, l'evento $G = \{Z_1 > Z_2\}$ sta in $\sigma(Y)$ e $\mathbb E[(Z_1 - Z_2)\mathbf 1_G] = 0$ con integrando $\ge 0$: quindi $\mathbb P(G) = 0$. Scambiando i ruoli, $Z_1 = Z_2$ q.c.

**Esistenza per X in L2.** $K = L^2(\Omega, \sigma(Y), \mathbb P)$ è un sottospazio **chiuso** di $L^2$. Sia $Z$ la proiezione ortogonale di $X$ su $K$: allora $X - Z \perp W$ per ogni $W \in K$, in particolare per $W = \mathbf 1_{\{Y \in B\}}$, che è il bilancio.

**Estensione a L1.** Per $X \ge 0$ si approssima con $X \wedge n \in L^2$; le proiezioni sono crescenti (positività) e si passa al limite con la convergenza monotona. Poi $X = X^+ - X^-$. $\square$

</details>

> [!THM]
> **Miglior predittore in L2.** Se $X \in L^2$, allora per ogni $g$ boreliana con $g(Y) \in L^2$
> $$\mathbb E[(X - \mathbb E[X \mid Y])^2] \le \mathbb E[(X - g(Y))^2].$$

<details>
<summary>📜 Dimostrazione</summary>

Sia $Z = \mathbb E[X \mid Y]$ e $h(Y) = Z - g(Y)$. Allora
$$\mathbb E[(X - g(Y))^2] = \mathbb E[(X - Z)^2] + 2\mathbb E[(X - Z)h(Y)] + \mathbb E[h(Y)^2].$$
Il termine centrale è nullo per il bilancio esteso, l'ultimo è $\ge 0$. $\square$

</details>

> [!THM]
> **Proprietà del valore atteso condizionato.** Per $X, X' \in L^1$ (uguaglianze q.c.):
> 1. **linearità** e **monotonia**: $X \le X' \Rightarrow \mathbb E[X \mid Y] \le \mathbb E[X' \mid Y]$;
> 2. **media**: $\mathbb E[\mathbb E[X \mid Y]] = \mathbb E[X]$ (bilancio con $B = \R$);
> 3. **estrazione del noto**: se $W$ è $\sigma(Y)$-misurabile e $WX \in L^1$, $\ \mathbb E[WX \mid Y] = W \, \mathbb E[X \mid Y]$;
> 4. **indipendenza**: se $X$ è indipendente da $Y$, $\ \mathbb E[X \mid Y] = \mathbb E[X]$;
> 5. **torre**: se $\mathcal H \subseteq \mathcal G$, $\ \mathbb E[\mathbb E[X \mid \mathcal G] \mid \mathcal H] = \mathbb E[X \mid \mathcal H]$;
> 6. **Jensen condizionato**: $\varphi(\mathbb E[X \mid Y]) \le \mathbb E[\varphi(X) \mid Y]$ per $\varphi$ convessa.

> [!DEF]
> **Probabilità condizionata a una v.a.** $\mathbb P(A \mid Y) = \mathbb E[\mathbf 1_A \mid Y]$. Per esempio, se $X$ e $Y$ sono indipendenti, $\mathbb P(X + Y \le t \mid Y) = F_X(t - Y)$.

> [!TIP]
> **Strategia di attacco (calcolare un valore atteso "a strati"):**
> 1. individua la variabile che, se la conoscessi, renderebbe il problema facile (spesso un parametro aleatorio o un numero aleatorio di addendi);
> 2. calcola $g(y) = \mathbb E[X \mid Y = y]$ trattando $y$ come costante;
> 3. sostituisci $y$ con $Y$ e prendi il valore atteso: $\mathbb E[X] = \mathbb E[g(Y)]$.

**Esempio di lezione (somme di Poisson).** $X_1 \sim \mathrm{Pois}(\lambda_1)$, $X_2 \sim \mathrm{Pois}(\lambda_2)$ indipendenti e $N = X_1 + X_2 \sim \mathrm{Pois}(\lambda_1 + \lambda_2)$. Allora
$$X_1 \mid \{N = n\} \sim \mathrm{Bin}\Big(n, \frac{\lambda_1}{\lambda_1 + \lambda_2}\Big), \qquad \mathbb E[X_1 \mid N] = \frac{\lambda_1}{\lambda_1 + \lambda_2} N.$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

Per $0 \le k \le n$, usando l'indipendenza:
$$\mathbb P(X_1 = k \mid N = n) = \frac{\mathbb P(X_1 = k)\mathbb P(X_2 = n - k)}{\mathbb P(N = n)} = \frac{e^{-\lambda_1}\frac{\lambda_1^k}{k!} e^{-\lambda_2}\frac{\lambda_2^{n-k}}{(n-k)!}}{e^{-(\lambda_1+\lambda_2)}\frac{(\lambda_1+\lambda_2)^n}{n!}} = \binom nk p^k (1-p)^{n-k},$$
con $p = \lambda_1/(\lambda_1 + \lambda_2)$. La media della binomiale è $np$. $\square$

</details>

---

## 16. Densità condizionata e varianza totale

📖 Lezioni 9–12

> [!PREREQ]
> [Valore atteso condizionato](#_15-valore-atteso-condizionato), [densità congiunta e marginali](#_8-vettori-aleatori-ripartizione-congiunta-e-marginali).

> [!DEF]
> **Densità condizionata.** Se $(X, Y)$ ha densità $f_{X,Y}$, dove $f_Y(y) > 0$ si pone
> $$f_{X \mid Y}(x \mid y) = \frac{f_{X,Y}(x, y)}{f_Y(y)}.$$
> Allora $\mathbb E[h(X) \mid Y = y] = \int h(x) f_{X \mid Y}(x \mid y) \dd x$: questa funzione di $y$, valutata in $Y$, soddisfa il bilancio.

> [!THM]
> **Conservazione dell'uniformità per restrizione.** Se $(X, Y)$ è uniforme su un dominio $D \subseteq \R^2$, allora $X \mid \{Y = y\}$ è uniforme sulla **sezione** $D_y = \{x : (x, y) \in D\}$. Più in generale, la restrizione di una uniforme a un sottoinsieme di misura positiva è uniforme su quel sottoinsieme.

**Esempio di lezione (triangolo).** $(X, Y)$ uniforme su $T = \{0 < x < y < 1\}$: $f_{X,Y} = 2 \cdot \mathbf 1_T$ e $f_Y(y) = 2y$. Dunque $X \mid \{Y = y\} \sim \mathrm{Unif}(0, y)$, $\mathbb E[X \mid Y] = Y/2$ e $\mathbb E[X] = \mathbb E[Y]/2 = \frac{1}{2} \cdot \frac{2}{3} = \frac13$.

**Esempio di lezione (densità polinomiale).** $f_{X,Y}(x,y) = (x + y)$ su $(0,1)^2$. Allora $f_Y(y) = y + \frac12$, $f_{X \mid Y}(x \mid y) = \frac{x + y}{y + 1/2}$ e
$$\mathbb E[X \mid Y = y] = \frac{\int_0^1 x(x+y) \dd x}{y + 1/2} = \frac{1/3 + y/2}{y + 1/2} = \frac{2 + 3y}{3(1 + 2y)}.$$

> [!THM]
> **Legge della varianza totale.** Se $X \in L^2$:
> $$\mathrm{Var}(X) = \mathbb E[\mathrm{Var}(X \mid Y)] + \mathrm{Var}(\mathbb E[X \mid Y]),$$
> dove $\mathrm{Var}(X \mid Y) = \mathbb E[X^2 \mid Y] - \mathbb E[X \mid Y]^2$.

<details>
<summary>📜 Dimostrazione</summary>

Sia $Z = \mathbb E[X \mid Y]$. Per la media del condizionato, $\mathbb E[\mathrm{Var}(X \mid Y)] = \mathbb E[X^2] - \mathbb E[Z^2]$ e $\mathrm{Var}(Z) = \mathbb E[Z^2] - (\mathbb E X)^2$. Sommando si ottiene $\mathbb E[X^2] - (\mathbb E X)^2$. $\square$

</details>

**Esempio di lezione (modello gerarchico).** $Y \sim \mathrm{Exp}(\lambda)$ e $X \mid \{Y = y\} \sim \mathrm{Pois}(y)$. Allora $\mathbb E[X] = \mathbb E[Y] = \frac1\lambda$ e
$$\mathrm{Var}(X) = \mathbb E[Y] + \mathrm{Var}(Y) = \frac1\lambda + \frac1{\lambda^2},$$
**senza** calcolare la legge marginale di $X$. (La marginale esiste ed è geometrica: $\mathbb P(X = k) = \frac{\lambda}{(1+\lambda)^{k+1}}$, $k \ge 0$; la verifica è nell'[esercizio 12](/probabilita-2/esami-simili.md).)

> [!WARNING]
> **Attenzione:** $\mathbb E[X \mid Y = y]$ è un numero, $\mathbb E[X \mid Y]$ è una variabile aleatoria. All'esame scrivi sempre il passaggio "$g(y) = \dots$, quindi $\mathbb E[X \mid Y] = g(Y)$": confonderli porta a scrivere $\mathbb E[\mathbb E[X \mid Y]] = \mathbb E[X \mid Y]$, che non ha senso.

---

## 17. Funzione generatrice dei momenti

📖 Lezioni 9–12

> [!PREREQ]
> [Valore atteso e teoremi di passaggio al limite](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite); Analisi II: serie di potenze e funzioni olomorfe.

> [!DEF]
> **MGF.** $M_X(t) = \mathbb E[e^{tX}] \in (0, +\infty]$, per $t \in \R$. Vale sempre $M_X(0) = 1$, e l'insieme dove $M_X < \infty$ è un intervallo che contiene $0$.

> [!THM]
> **Analiticità della MGF e momenti.** Se $M_X < \infty$ su un intervallo aperto $(a, b) \ni 0$, allora:
> 1. $X$ ha tutti i momenti e $M_X$ è **analitica** su $(a, b)$, con $M_X(t) = \sum_{k \ge 0} \frac{\mathbb E[X^k]}{k!} t^k$ vicino a $0$;
> 2. $M_X^{(k)}(0) = \mathbb E[X^k]$;
> 3. $M_X$ si estende a una funzione **olomorfa** sulla striscia $\{z : a < \mathrm{Re}\, z < b\}$.

> [!THM]
> **Unicità tramite la MGF.** Se $M_X(t) = M_Y(t) < \infty$ per $t \in (-\delta, \delta)$, allora $X$ e $Y$ hanno la stessa legge.

<details>
<summary>📜 Idea della dimostrazione</summary>

Le due estensioni olomorfe coincidono sull'intervallo reale $(-\delta, \delta)$; per il **principio di identità** coincidono su tutta la striscia, in particolare sull'asse immaginario: $\mathbb E[e^{itX}] = \mathbb E[e^{itY}]$. Le funzioni caratteristiche coincidono, e queste determinano la legge (mattoncino 24). $\square$

</details>

> [!THM]
> **MGF della somma.** Se $X$ e $Y$ sono indipendenti, $M_{X+Y}(t) = M_X(t) M_Y(t)$; inoltre $M_{aX + b}(t) = e^{bt} M_X(at)$.

> [!TIP]
> **Strategia di attacco (legge di una somma di indipendenti):**
> 1. scrivi le MGF degli addendi (dalle [schede](#_18-schede-delle-leggi-notevoli));
> 2. moltiplicale;
> 3. riconosci il prodotto come MGF di una legge nota e concludi per unicità.
>
> Così si dimostrano in una riga: somma di normali indipendenti, somma di Gamma con lo stesso tasso, somma di Poisson.

> [!WARNING]
> **Attenzione:** la MGF può essere infinita per ogni $t \ne 0$ (Cauchy, lognormale) e allora non identifica nulla. Inoltre avere **tutti i momenti** non basta per l'unicità: la lognormale ha gli stessi momenti di altre leggi. Serve la finitezza in un **intorno di $0$**; la funzione caratteristica invece esiste sempre.

---

## 18. Schede delle leggi notevoli

📖 Lezioni 9–12 (con Norris, §2.3)

> [!PREREQ]
> [MGF](#_17-funzione-generatrice-dei-momenti), [cambio di variabile](#_9-cambio-di-variabile-e-convoluzione); Probabilità I: leggi discrete notevoli.

| Legge | Densità | Media | Varianza | MGF |
|---|---|---|---|---|
| $\mathrm{Unif}(a,b)$ | $\frac{1}{b-a}$ su $(a,b)$ | $\frac{a+b}{2}$ | $\frac{(b-a)^2}{12}$ | $\frac{e^{tb} - e^{ta}}{t(b-a)}$ |
| $\mathrm{Exp}(\lambda)$ | $\lambda e^{-\lambda x}$, $x > 0$ | $\frac1\lambda$ | $\frac{1}{\lambda^2}$ | $\frac{\lambda}{\lambda - t}$, $t < \lambda$ |
| $\mathrm{Gamma}(\alpha, \beta)$ | $\frac{\beta^\alpha}{\Gamma(\alpha)} x^{\alpha-1} e^{-\beta x}$, $x > 0$ | $\frac\alpha\beta$ | $\frac{\alpha}{\beta^2}$ | $\big(\frac{\beta}{\beta - t}\big)^\alpha$, $t < \beta$ |
| $\mathrm{Beta}(a, b)$ | $\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)}$ su $(0,1)$ | $\frac{a}{a+b}$ | $\frac{ab}{(a+b)^2(a+b+1)}$ | (non elementare) |
| $N(\mu, \sigma^2)$ | $\frac{1}{\sqrt{2\pi}\sigma} e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ | $\mu$ | $\sigma^2$ | $e^{\mu t + \sigma^2 t^2/2}$ |
| $\chi^2_n$ | $\mathrm{Gamma}(\frac n2, \frac12)$ | $n$ | $2n$ | $(1 - 2t)^{-n/2}$, $t < \frac12$ |

> [!THM]
> **Assenza di memoria (Norris 2.3.1).** Una v.a. $T > 0$ ha legge esponenziale se e solo se
> $$\mathbb P(T > s + t \mid T > s) = \mathbb P(T > t) \quad \forall s, t \ge 0.$$

> [!THM]
> **Somme di esponenziali (Norris 2.3.2).** Siano $S_n \sim \mathrm{Exp}(\lambda_n)$ indipendenti e $T = \sum_n S_n$. Se $\sum_n \frac{1}{\lambda_n} < \infty$ allora $\mathbb P(T < \infty) = 1$; se $\sum_n \frac{1}{\lambda_n} = \infty$ allora $\mathbb P(T = \infty) = 1$.

> [!THM]
> **Minimo e argmin di esponenziali (Norris 2.3.3).** Siano $T_k \sim \mathrm{Exp}(q_k)$, $k \in I$ numerabile, indipendenti, con $q = \sum_k q_k < \infty$. Allora $T = \inf_k T_k$ è raggiunto in un unico indice $K$ q.c., e
> $$T \sim \mathrm{Exp}(q), \qquad \mathbb P(K = k) = \frac{q_k}{q}, \qquad T \text{ e } K \text{ indipendenti}.$$

<details>
<summary>📜 Dimostrazione</summary>

Per $t \ge 0$ e $k \in I$, usando l'indipendenza e il fatto che non ci sono pareggi q.c.:
$$\mathbb P(K = k, T > t) = \mathbb P\big(T_k > t, \ T_j > T_k \ \forall j \ne k\big) = \int_t^\infty q_k e^{-q_k s} \prod_{j \ne k} e^{-q_j s} \dd s = \frac{q_k}{q} e^{-qt}.$$
Il risultato è un prodotto "funzione di $k$" per "funzione di $t$": da qui le due leggi e l'indipendenza. $\square$

</details>

**Esempio di lezione (Norris, es. 2.3.1).** $S \sim \mathrm{Exp}(\alpha)$, $T \sim \mathrm{Exp}(\beta)$ indipendenti: $\min(S, T) \sim \mathrm{Exp}(\alpha + \beta)$, $\mathbb P(S \le T) = \frac{\alpha}{\alpha + \beta}$, e $\{S < T\}$ è indipendente da $\min(S, T)$.

> [!DEF]
> **Tasso di guasto (hazard rate).** Per $T > 0$ con densità $f$ e F.D.R. $F$: $r(x) = \dfrac{f(x)}{1 - F(x)}$, cioè $\mathbb P(T \in (x, x + h] \mid T > x) \approx r(x) h$. Si ha $1 - F(x) = \exp(-\int_0^x r)$, e $r$ è **costante** esattamente per le esponenziali.

> [!THM]
> **Additività della Gamma.** Se $X \sim \mathrm{Gamma}(\alpha_1, \beta)$ e $Y \sim \mathrm{Gamma}(\alpha_2, \beta)$ sono indipendenti (**stesso tasso**), allora $X + Y \sim \mathrm{Gamma}(\alpha_1 + \alpha_2, \beta)$. In particolare la somma di $n$ esponenziali i.i.d. di parametro $\lambda$ è $\mathrm{Gamma}(n, \lambda)$.

**La normale.** $\Gamma(\tfrac12) = \sqrt\pi$, che è l'integrale gaussiano. Se $Z \sim N(0,1)$ allora $\mu + \sigma Z \sim N(\mu, \sigma^2)$; i momenti sono $\mathbb E[Z^{2k+1}] = 0$ e $\mathbb E[Z^{2k}] = (2k-1)!! = 1 \cdot 3 \cdots (2k-1)$, quindi $\mathbb E[Z^4] = 3$.

> [!DEF]
> **Quantili.** Il quantile di ordine $p \in (0,1)$ è $q_p = F^{-1}(p) = \inf\{x : F(x) \ge p\}$. Per la normale standard si scrive $z_p = \Phi^{-1}(p)$; per simmetria $z_{1-p} = -z_p$, e $\mathbb P(\abs{Z} \le z_{1 - \alpha/2}) = 1 - \alpha$ (per $\alpha = 0{,}05$: $z_{0{,}975} \approx 1{,}96$).

> [!DEF]
> **Chi quadro e t di Student.** Se $Z_1, \dots, Z_n$ sono i.i.d. $N(0,1)$, allora $Z_1^2 + \dots + Z_n^2 \sim \chi^2_n = \mathrm{Gamma}(\frac n2, \frac12)$. Se $Z \sim N(0,1)$ e $W \sim \chi^2_n$ sono indipendenti,
> $$T = \frac{Z}{\sqrt{W/n}} \sim t_n \quad \text{(t di Student con } n \text{ gradi di libertà)}.$$
> La densità di $t_n$ è simmetrica, con code più pesanti della normale, e $t_n \to N(0,1)$ in distribuzione per $n \to \infty$.

> [!WARNING]
> **Attenzione al parametro della Gamma:** nel corso $\beta$ è il **tasso** (densità con $e^{-\beta x}$, media $\alpha/\beta$). Molti libri e software usano la **scala** $\theta = 1/\beta$ (media $\alpha\theta$). Prima di usare una formula, controlla la media.

### ✅ Verifica veloce – Parte IV

<details>
<summary>1. Che cos'è l'equazione di bilancio e perché caratterizza il valore atteso condizionato?</summary>

Dice che la variabile condizionata e la variabile di partenza hanno lo stesso valore atteso su ogni evento della forma "Y appartiene a B". Una variabile funzione di Y con questa proprietà è unica quasi certamente, quindi la proprietà la individua.

</details>

<details>
<summary>2. In che senso il valore atteso condizionato è una proiezione?</summary>

Per variabili di quadrato integrabile è la proiezione ortogonale di X sul sottospazio chiuso delle funzioni di Y di quadrato integrabile: è la funzione di Y che minimizza l'errore quadratico medio.

</details>

<details>
<summary>3. Quando conviene la legge della varianza totale?</summary>

Quando la legge condizionata è semplice e la marginale è complicata, per esempio nei modelli gerarchici con un parametro aleatorio: bastano media e varianza condizionate.

</details>

<details>
<summary>4. Perché la funzione generatrice dei momenti finita vicino a zero identifica la legge?</summary>

Perché si estende a una funzione olomorfa su una striscia. Due estensioni uguali su un intervallo reale coincidono sulla striscia per il principio di identità, quindi coincidono anche le funzioni caratteristiche, che determinano la legge.

</details>

<details>
<summary>5. Qual è la legge del minimo di esponenziali indipendenti e chi lo realizza?</summary>

Il minimo è esponenziale con tasso uguale alla somma dei tassi. L'indice che lo realizza è il k-esimo con probabilità proporzionale al suo tasso, ed è indipendente dal valore del minimo.

</details>

---

> [!NOTE]
> **🎯 Parte V in 30 secondi.** La media empirica $\bar X_n = S_n / n$ di v.a. i.i.d. converge alla media vera: **in probabilità** (legge debole, basta Chebyshev con varianza finita) e **quasi certamente** (legge forte, Kolmogorov: basta $X \in L^1$). La forte implica la debole, non il viceversa. Le applicazioni delle slide: i polinomi di **Bernstein** (dimostrazione probabilistica di Weierstrass), il metodo **Monte Carlo** e **Glivenko–Cantelli** (la F.D.R. empirica converge uniformemente).

**🎬 In movimento.** Nella tavola di Galton ogni pallina fa $n$ scelte indipendenti destra/sinistra: la casella finale ha legge $\mathrm{Bin}(n, \frac12)$ e l'istogramma si avvicina alla densità normale con la stessa media e varianza.

<div class="anim" id="anim-galton" data-anim="galton">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

## 19. Legge debole e legge forte

📖 Lezione 13 (Williams, cap. 7)

> [!PREREQ]
> [Chebyshev](#_12-disuguaglianze-e-spazi-lp), [Borel–Cantelli I](#_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i), [varianza della somma](#_13-covarianza-correlazione-e-scambiabilità).

> [!THM]
> **Legge debole dei grandi numeri (WLLN).** Se $X_1, X_2, \dots$ sono scorrelate con la stessa media $\mu$ e varianza $\sigma^2 < \infty$, allora per ogni $\varepsilon > 0$
> $$\mathbb P\Big(\Big\lvert\frac{S_n}{n} - \mu\Big\rvert > \varepsilon\Big) \le \frac{\sigma^2}{n\varepsilon^2} \xrightarrow[n \to \infty]{} 0.$$

<details>
<summary>📜 Dimostrazione</summary>

$\mathrm{Var}(S_n/n) = \frac{1}{n^2} \cdot n\sigma^2 = \frac{\sigma^2}{n}$ perché le covarianze sono nulle; poi Chebyshev. $\square$

</details>

> [!THM]
> **Legge forte con momento quarto (Williams 7.2).** Se $X_1, X_2, \dots$ sono indipendenti, con $\mathbb E[X_k] = \mu$ e $\mathbb E[(X_k - \mu)^4] \le K < \infty$, allora $\dfrac{S_n}{n} \to \mu$ quasi certamente.

<details>
<summary>📜 Dimostrazione</summary>

Supponi $\mu = 0$ (altrimenti centra). Sviluppando $S_n^4 = (\sum_k X_k)^4$, per indipendenza e media nulla sopravvivono solo i termini $X_k^4$ e $X_j^2X_k^2$:
$$\mathbb E[S_n^4] = \sum_k \mathbb E[X_k^4] + 6\sum_{j<k}\mathbb E[X_j^2]\mathbb E[X_k^2] \le nK + 3n(n-1)K \le 3Kn^2,$$
usando $\mathbb E[X^2]^2 \le \mathbb E[X^4]$ (Jensen). Allora
$$\mathbb E\Big[\sum_n \Big(\frac{S_n}{n}\Big)^4\Big] \le \sum_n \frac{3K}{n^2} < \infty,$$
quindi la serie $\sum_n (S_n/n)^4$ è finita q.c. e il suo termine generale tende a $0$. $\square$

</details>

> [!THM]
> **Legge forte di Kolmogorov.** Se $X_1, X_2, \dots$ sono **i.i.d.** con $\mathbb E\abs{X_1} < \infty$, allora $\dfrac{S_n}{n} \to \mathbb E[X_1]$ quasi certamente. Viceversa, se $\mathbb E\abs{X_1} = \infty$ allora $\limsup_n \abs{S_n}/n = \infty$ q.c.

**🎬 In movimento.** Otto traiettorie indipendenti della media empirica $\bar X_n$ (asse orizzontale in scala logaritmica). Al crescere di $n$ entrano tutte nella fascia $\mu \pm \varepsilon$ e ci restano, come dice la legge forte. Con la legge di Cauchy, dove $\mathbb E\abs{X} = \infty$, le medie continuano a saltare.

<div class="anim" id="anim-lgn" data-anim="lgn" data-preset="moneta">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!TIP]
> **Intuizione:** la debole dice "per $n$ grande fissato, è improbabile essere lontani da $\mu$"; la forte dice "**quasi ogni** traiettoria prima o poi entra nella fascia attorno a $\mu$ e non ne esce più". La forte è un'affermazione su tutta la successione, la debole su ogni singolo $n$.

> [!WARNING]
> **Attenzione:** per la debole come l'abbiamo dimostrata servono varianza finita e scorrelazione; per la forte di Kolmogorov basta $L^1$ ma servono gli **i.i.d.** (o l'indipendenza con ipotesi sui momenti). Con la legge di Cauchy ($\mathbb E\abs{X} = \infty$) la media empirica ha di nuovo legge di Cauchy e **non converge**.

**Esempio (prove di Bernoulli).** Se $X_k \sim \mathrm{Ber}(p)$ sono i.i.d., la frequenza dei successi $S_n/n \to p$ q.c.: è la giustificazione dell'interpretazione frequentista della probabilità.

---

## 20. Applicazioni: Bernstein, Monte Carlo, Glivenko–Cantelli

📖 Lezione 13 (Williams 7.4)

> [!PREREQ]
> [Legge debole e legge forte](#_19-legge-debole-e-legge-forte).

> [!THM]
> **Bernstein–Weierstrass (Williams 7.4).** Se $f : [0,1] \to \R$ è continua, i **polinomi di Bernstein**
> $$B_n f(p) = \sum_{k=0}^n f\Big(\frac kn\Big)\binom nk p^k (1-p)^{n-k} = \mathbb E\Big[f\Big(\frac{S_n}{n}\Big)\Big], \quad S_n \sim \mathrm{Bin}(n, p),$$
> convergono a $f$ **uniformemente** su $[0,1]$.

<details>
<summary>📜 Dimostrazione</summary>

$f$ è limitata ($\abs{f} \le M$) e uniformemente continua: fissato $\varepsilon$, esiste $\delta$ con $\abs{f(x) - f(y)} < \varepsilon$ se $\abs{x - y} < \delta$. Spezzando sull'evento $\{\abs{S_n/n - p} < \delta\}$:
$$\abs{B_n f(p) - f(p)} \le \mathbb E\Big\lvert f\Big(\frac{S_n}{n}\Big) - f(p)\Big\rvert \le \varepsilon + 2M \, \mathbb P\Big(\Big\lvert\frac{S_n}{n} - p\Big\rvert \ge \delta\Big) \le \varepsilon + \frac{2M p(1-p)}{n\delta^2}.$$
Poiché $p(1-p) \le \frac14$, la stima non dipende da $p$: $\sup_p \abs{B_nf - f} \le \varepsilon + \frac{M}{2n\delta^2}$. $\square$

</details>

**Monte Carlo.** Per stimare $I = \int_0^1 g(x) \dd x$ con $g \in L^1$: prendi $U_k$ i.i.d. $\mathrm{Unif}(0,1)$; per la legge forte $\frac1n \sum_{k \le n} g(U_k) \to \mathbb E[g(U)] = I$ q.c. Se $g \in L^2$, Chebyshev dà l'errore tipico $\sigma/\sqrt n$, **indipendente dalla dimensione**: per questo Monte Carlo vince sugli integrali in molte variabili.

> [!DEF]
> **F.D.R. empirica.** Date $X_1, \dots, X_n$ i.i.d. con F.D.R. $F$: $\ F_n(x) = \dfrac{1}{n}\sum_{k=1}^n \mathbf 1_{\{X_k \le x\}}$.

> [!THM]
> **Glivenko–Cantelli.** $\sup_{x \in \R} \abs{F_n(x) - F(x)} \to 0$ quasi certamente.

Per ogni $x$ fissato la convergenza è la legge forte applicata alle Bernoulli $\mathbf 1_{\{X_k \le x\}}$; l'uniformità si ottiene controllando un numero finito di punti (quantili di $F$) e sfruttando la monotonia di $F_n$ e $F$. È il "teorema fondamentale della statistica": i dati ricostruiscono la legge.

### ✅ Verifica veloce – Parte V

<details>
<summary>1. Che cosa aggiunge la legge forte rispetto alla debole?</summary>

La convergenza quasi certa: quasi ogni realizzazione della successione delle medie converge. La debole dà solo che la probabilità di uno scarto fissato tende a zero, e per variabili non indipendenti può valere senza la forte.

</details>

<details>
<summary>2. Dove entra l'indipendenza nella dimostrazione con il momento quarto?</summary>

Nello sviluppo della quarta potenza della somma: tutti i termini con un fattore di primo grado hanno media nulla. Restano solo i termini di ordine n e quelli di ordine n al quadrato, e la serie delle quarte potenze delle medie converge.

</details>

<details>
<summary>3. Perché i polinomi di Bernstein convergono uniformemente e non solo puntualmente?</summary>

Perché la stima di Chebyshev usa la varianza della binomiale divisa per n al quadrato, cioè p(1-p)/n, che è al più 1/(4n) qualunque sia p.

</details>

---
> [!NOTE]
> **🎯 Parte VI in 30 secondi.** La **matrice di covarianza** $V$ di un vettore è simmetrica e semidefinita positiva, e ogni tale matrice è realizzabile. Un vettore è **normale** $N(\mu, V)$ se la sua MGF è $e^{\langle t, \mu\rangle + \frac12 \langle t, Vt\rangle}$: equivalentemente $X = V^{1/2}Z + \mu$ con $Z$ normale standard. Ha densità solo se $V$ è invertibile. Le trasformazioni affini restano normali, e per i vettori normali **scorrelato equivale a indipendente**. Proiettando una normale standard su sottospazi ortogonali si ottengono pezzi indipendenti con norme $\chi^2$: è il **teorema di Cochran**, da cui la $t$ di Student e gli intervalli di confidenza.

**🎬 In movimento.** I punti uniformi nel quadrato cadono nel quarto di cerchio con probabilità $\frac{\pi}{4}$: la frequenza osservata, moltiplicata per $4$, converge a $\pi$ per la legge forte, con errore dell'ordine di $\frac{1}{\sqrt n}$.

<div class="anim" id="anim-montecarlo" data-anim="montecarlo">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

## 21. Matrice di covarianza

📖 Lezioni 14 e 15

> [!PREREQ]
> [Covarianza](#_13-covarianza-correlazione-e-scambiabilità); Geometria: matrici simmetriche, teorema spettrale.

> [!DEF]
> **Vettore delle medie e matrice di covarianza.** Per $X = (X_1, \dots, X_n)^T$ con componenti in $L^2$: $\mu = \mathbb E[X] = (\mathbb E X_1, \dots, \mathbb E X_n)^T$ e
> $$V = \mathbb E[(X - \mu)(X - \mu)^T], \qquad V_{ij} = \mathrm{Cov}(X_i, X_j).$$

> [!THM]
> **Proprietà della matrice di covarianza.**
> 1. $V$ è simmetrica e **semidefinita positiva**: $\langle a, Va\rangle = \mathrm{Var}(\langle a, X\rangle) \ge 0$ per ogni $a \in \R^n$.
> 2. **Trasformazioni affini:** se $Y = AX + b$ con $A \in \R^{m \times n}$, allora $\mathbb E[Y] = A\mu + b$ e $V_Y = AVA^T$.
> 3. **Realizzabilità:** ogni matrice simmetrica semidefinita positiva è la matrice di covarianza di qualche vettore.

<details>
<summary>📜 Dimostrazione</summary>

1. $\langle a, Va\rangle = \mathbb E[\langle a, X - \mu\rangle^2] \ge 0$.
2. $Y - \mathbb E Y = A(X - \mu)$, quindi $\mathbb E[(Y - \mathbb EY)(Y - \mathbb EY)^T] = A \, \mathbb E[(X-\mu)(X-\mu)^T] A^T$.
3. Per il teorema spettrale $V = O D O^T$ con $O$ ortogonale e $D = \mathrm{diag}(d_i)$, $d_i \ge 0$. Sia $V^{1/2} = O D^{1/2} O^T$: è simmetrica con $V^{1/2}V^{1/2} = V$. Se $Z$ ha componenti scorrelate di varianza $1$ (per esempio i.i.d. $N(0,1)$), allora $V^{1/2}Z$ ha covarianza $V^{1/2} I V^{1/2} = V$ per il punto 2. $\square$

</details>

> [!WARNING]
> **Attenzione:** $V$ è **singolare** esattamente quando esiste $a \ne 0$ con $\mathrm{Var}(\langle a, X\rangle) = 0$, cioè quando una combinazione lineare delle componenti è q.c. costante: $X$ vive in un iperpiano affine e non può avere densità in $\R^n$.

> [!DEF]
> **MGF in R^n.** $M_X(t) = \mathbb E[e^{\langle t, X\rangle}]$, $t \in \R^n$. Se è finita in un intorno di $0$ identifica la legge di $X$.

> [!THM]
> **Cramér–Wold.** La legge di $X$ in $\R^n$ è determinata dalle leggi di tutte le proiezioni unidimensionali $\langle a, X\rangle$, $a \in \R^n$.

Il motivo: $M_X(t) = M_{\langle t, X\rangle}(1)$ (e lo stesso con le funzioni caratteristiche). Così molte domande in $\R^n$ si riducono a domande su v.a. reali.

---

## 22. Vettori normali

📖 Lezioni 14 e 15

> [!PREREQ]
> [Matrice di covarianza e MGF](#_21-matrice-di-covarianza), [MGF della normale](#_18-schede-delle-leggi-notevoli).

> [!DEF]
> **Vettore normale.** $X$ è un vettore normale (gaussiano) $N(\mu, V)$, con $\mu \in \R^n$ e $V$ simmetrica semidefinita positiva, se
> $$M_X(t) = \exp\Big(\langle t, \mu\rangle + \frac12\langle t, Vt\rangle\Big) \quad \forall t \in \R^n.$$
> Equivalentemente (Cramér–Wold): **ogni** combinazione lineare $\langle a, X\rangle$ è normale (eventualmente degenere), con legge $N(\langle a, \mu\rangle, \langle a, Va\rangle)$.

> [!THM]
> **Rappresentazione standard del vettore normale.** Se $Z = (Z_1, \dots, Z_n)$ ha componenti i.i.d. $N(0,1)$, allora $Z \sim N(0, I)$ e
> $$X = V^{1/2} Z + \mu \sim N(\mu, V).$$
> In particolare la legge $N(\mu, V)$ esiste per ogni $\mu$ e ogni $V$ semidefinita positiva, ed è unica.

<details>
<summary>📜 Dimostrazione</summary>

Per indipendenza $M_Z(t) = \prod_i e^{t_i^2/2} = e^{\norm{t}^2/2}$, che è la MGF di $N(0, I)$. Poi
$$M_X(t) = e^{\langle t, \mu\rangle}\, \mathbb E[e^{\langle V^{1/2}t, Z\rangle}] = e^{\langle t, \mu\rangle} e^{\frac12 \norm{V^{1/2}t}^2} = e^{\langle t, \mu\rangle + \frac12\langle t, Vt\rangle}. \ \square$$

</details>

> [!THM]
> **Densità della normale multivariata.** Se $V$ è **invertibile**, $N(\mu, V)$ ha densità
> $$f_X(x) = \frac{1}{(2\pi)^{n/2}\sqrt{\det V}} \exp\Big(-\frac12 \langle x - \mu, V^{-1}(x - \mu)\rangle\Big).$$
> Se $V$ non è invertibile, $X$ vive nel sottospazio affine $\mu + \mathrm{Im}\, V$ e **non** è assolutamente continuo.

La densità si ottiene dal cambio di variabile affine $x = V^{1/2}z + \mu$, con Jacobiano $\det V^{1/2} = \sqrt{\det V}$.

> [!THM]
> **Stabilità per trasformazioni affini.** Se $X \sim N(\mu, V)$, $A \in \R^{m \times n}$ e $b \in \R^m$, allora
> $$AX + b \sim N(A\mu + b, \ AVA^T).$$
> In particolare ogni **sottovettore** di un vettore normale è normale (con la sottomatrice di $V$), e ogni combinazione lineare è normale.

**Caso bivariato.** Con $\sigma_1, \sigma_2 > 0$ e $\rho \in (-1, 1)$:
$$V = \begin{pmatrix}\sigma_1^2 & \rho\sigma_1\sigma_2 \\ \rho\sigma_1\sigma_2 & \sigma_2^2\end{pmatrix}, \qquad \det V = \sigma_1^2\sigma_2^2(1 - \rho^2).$$

> [!TIP]
> **Strategia di attacco (legge di combinazioni lineari di un vettore normale):**
> 1. scrivi le nuove variabili come $Y = AX + b$ (una riga di $A$ per ogni variabile);
> 2. calcola $A\mu + b$ e $AVA^T$;
> 3. la legge è $N(A\mu + b, AVA^T)$, e le covarianze fuori diagonale ti dicono subito se le componenti sono indipendenti (mattoncino 23).

**Esercizio di lezione.** $X \sim N(\mu, V)$ con $\mu = (1, -1)^T$, $V = \begin{pmatrix}4 & 1 \\ 1 & 2\end{pmatrix}$ e $Y = AX$ con $A = \begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix}$, cioè $Y_1 = X_1 + X_2$, $Y_2 = X_1 - X_2$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

$A\mu = (1 - 1, 1 + 1)^T = (0, 2)^T$. Per la covarianza:
$$AVA^T = \begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix}\begin{pmatrix}4 & 1 \\ 1 & 2\end{pmatrix}\begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix} = \begin{pmatrix}5 & 3 \\ 3 & -1\end{pmatrix}\begin{pmatrix}1 & 1 \\ 1 & -1\end{pmatrix} = \begin{pmatrix}8 & 2 \\ 2 & 4\end{pmatrix}.$$
Quindi $Y \sim N\big((0,2)^T, \begin{pmatrix}8 & 2 \\ 2 & 4\end{pmatrix}\big)$. Verifica veloce: $\mathrm{Cov}(Y_1, Y_2) = \mathrm{Var}X_1 - \mathrm{Var}X_2 = 4 - 2 = 2$. Siccome la covarianza è $\ne 0$, $Y_1$ e $Y_2$ **non** sono indipendenti. $\square$

</details>

**🎬 In movimento.** Campioni di un vettore normale con correlazione $\rho$: le ellissi di concentrazione, gli assi principali (autovettori di $\Sigma$) e la retta $\mathbb E[Y\mid X]$.

<div class="anim" id="anim-normale2d" data-anim="normale2d" data-preset="0.7">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 23. Indipendenza, condizionamento e Cochran

📖 Lezioni 14 e 15

> [!PREREQ]
> [Vettori normali](#_22-vettori-normali), [chi quadro e t di Student](#_18-schede-delle-leggi-notevoli); Geometria: proiezioni ortogonali.

> [!THM]
> **Scorrelazione e indipendenza per vettori normali.** Sia $(X, Y)$ un vettore **congiuntamente** normale, con $X \in \R^k$ e $Y \in \R^m$. Allora $X$ e $Y$ sono indipendenti se e solo se $\mathrm{Cov}(X_i, Y_j) = 0$ per ogni $i, j$, cioè se la matrice di covarianza è diagonale a blocchi.

<details>
<summary>📜 Dimostrazione</summary>

Se $V = \begin{pmatrix}V_X & 0 \\ 0 & V_Y\end{pmatrix}$, per $t = (s, u)$ la forma quadratica si spezza: $\langle t, Vt\rangle = \langle s, V_Xs\rangle + \langle u, V_Yu\rangle$. Quindi $M_{(X,Y)}(s, u) = M_X(s) M_Y(u)$, che è la MGF del vettore con le stesse marginali e componenti indipendenti. Per unicità della MGF le leggi coincidono. $\square$

</details>

> [!WARNING]
> **Attenzione: "congiuntamente" è essenziale.** Sia $X \sim N(0,1)$, $\varepsilon = \pm 1$ equiprobabile e indipendente, $Y = \varepsilon X$. Allora $Y \sim N(0,1)$ e $\mathrm{Cov}(X, Y) = \mathbb E[\varepsilon]\mathbb E[X^2] = 0$, ma $\abs{X} = \abs{Y}$: non sono indipendenti. Il vettore $(X, Y)$ non è normale ($X + Y = 0$ con probabilità $\frac12$, quindi $X + Y$ non è normale).

> [!THM]
> <!-- rif: locale -->
> **Legge condizionata gaussiana.** Sia $X = (Y, X_n) \sim N(\mu, V)$ con $Y \in \R^{n-1}$, $\sigma_n^2 = V_{nn} > 0$ e $v = \mathrm{Cov}(Y, X_n) \in \R^{n-1}$. Allora
> $$Y \mid \{X_n = x_n\} \sim N\Big(\mu_Y + \frac{x_n - \mu_n}{\sigma_n^2} v, \ V_{YY} - \frac{1}{\sigma_n^2} vv^T\Big).$$
> Nel caso bivariato: $X_1 \mid \{X_2 = x_2\} \sim N\Big(\mu_1 + \rho\frac{\sigma_1}{\sigma_2}(x_2 - \mu_2), \ \sigma_1^2(1 - \rho^2)\Big)$.

<details>
<summary>📜 Idea della dimostrazione</summary>

$W = Y - \frac{v}{\sigma_n^2}X_n$ è una trasformazione affine di $X$, quindi $(W, X_n)$ è normale; e $\mathrm{Cov}(W, X_n) = v - \frac{v}{\sigma_n^2}\sigma_n^2 = 0$. Per il teorema precedente $W$ è **indipendente** da $X_n$. Allora, dato $X_n = x_n$, $Y = W + \frac{v}{\sigma_n^2}x_n$ ha la legge di $W$ traslata, e media e covarianza di $W$ si calcolano con la formula affine. $\square$

</details>

**Esercizio di lezione.** $X = (X_1, X_2) \sim N\big((1, -2), \begin{pmatrix}4 & 3 \\ 3 & 9\end{pmatrix}\big)$. Qui $\sigma_1 = 2$, $\sigma_2 = 3$, $\rho = \frac{3}{6} = \frac12$, quindi
$$\mathbb E[X_1 \mid X_2 = 4] = 1 + \frac12 \cdot \frac23 (4 + 2) = 3, \qquad \mathrm{Var}(X_1 \mid X_2 = 4) = 4\Big(1 - \frac14\Big) = 3.$$
$X_1 \mid \{X_2 = 4\} \sim N(3, 3)$ e, per simmetria attorno alla media, $\mathbb P(X_1 > 3 \mid X_2 = 4) = \frac12$.

> [!TIP]
> **Intuizione:** nel mondo gaussiano condizionare è una **regressione lineare**. La media condizionata è una retta in $x_2$ (con pendenza $\mathrm{Cov}/\mathrm{Var}$) e la varianza condizionata **non dipende** dal valore osservato: osservare $X_2$ riduce sempre la varianza dello stesso fattore $1 - \rho^2$.

> [!THM]
> **Proiezioni di una normale standard.** Sia $Z \sim N(0, I_n)$ e $P$ la proiezione ortogonale su un sottospazio $H$ di dimensione $m$. Allora
> 1. $PZ \sim N(0, P)$ e $(I - P)Z \sim N(0, I - P)$;
> 2. $PZ$ e $(I - P)Z$ sono **indipendenti**;
> 3. $\norm{PZ}^2 \sim \chi^2_m$ e $\norm{(I - P)Z}^2 \sim \chi^2_{n-m}$, indipendenti, con somma $\norm{Z}^2$.

<details>
<summary>📜 Dimostrazione</summary>

$P$ è simmetrica e idempotente ($P^2 = P = P^T$). Il vettore $(PZ, (I - P)Z)$ è normale (trasformazione lineare di $Z$) e $\mathrm{Cov}(PZ, (I-P)Z) = P I (I - P)^T = P - P^2 = 0$: indipendenza. Scegliendo una base ortonormale $e_1, \dots, e_n$ con $e_1, \dots, e_m$ base di $H$, le coordinate $W_i = \langle e_i, Z\rangle$ sono ancora i.i.d. $N(0,1)$ (perché $OZ \sim N(0, OO^T) = N(0, I)$), e $\norm{PZ}^2 = W_1^2 + \dots + W_m^2 \sim \chi^2_m$. $\square$

</details>

> [!THM]
> **Teorema di Cochran per campioni normali.** Siano $X_1, \dots, X_n$ i.i.d. $N(\mu, \sigma^2)$, $n \ge 2$, con
> $$\bar X_n = \frac1n\sum_{i=1}^n X_i, \qquad S_n^2 = \frac{1}{n-1}\sum_{i=1}^n (X_i - \bar X_n)^2.$$
> Allora
> 1. $\bar X_n \sim N(\mu, \sigma^2/n)$;
> 2. $\bar X_n$ e $S_n^2$ sono **indipendenti**;
> 3. $\dfrac{(n-1)S_n^2}{\sigma^2} \sim \chi^2_{n-1}$.

La prova: $Z = (X - \mu\mathbf 1)/\sigma \sim N(0, I)$; la proiezione su $H = \mathrm{span}(\mathbf 1)$ dà la media, quella su $H^\perp$ il vettore degli scarti. Si applica il teorema delle proiezioni con $m = 1$.

> [!THM]
> **Statistica t di Student.** Nelle stesse ipotesi
> $$T = \frac{\bar X_n - \mu}{S_n / \sqrt n} \sim t_{n-1}.$$
> Quindi, se $t_{n-1, 1-\alpha/2}$ è il quantile, l'intervallo
> $$\Big[\bar X_n - t_{n-1, 1-\alpha/2}\frac{S_n}{\sqrt n}, \ \bar X_n + t_{n-1, 1-\alpha/2}\frac{S_n}{\sqrt n}\Big]$$
> contiene $\mu$ con probabilità $1 - \alpha$ (**intervallo di confidenza**), anche se $\sigma$ è ignota.

Infatti $T = \dfrac{(\bar X_n - \mu)/(\sigma/\sqrt n)}{\sqrt{\frac{(n-1)S_n^2}{\sigma^2}/(n-1)}}$: al numeratore una $N(0,1)$, al denominatore una $\chi^2_{n-1}$ indipendente divisa per i gradi di libertà. Se $\sigma$ è nota si usa invece $z_{1-\alpha/2}\sigma/\sqrt n$.

### ✅ Verifica veloce – Parte VI

<details>
<summary>1. Una matrice simmetrica con un autovalore negativo può essere una matrice di covarianza?</summary>

No: una matrice di covarianza è semidefinita positiva, perché la forma quadratica associata è la varianza di una combinazione lineare delle componenti.

</details>

<details>
<summary>2. Quando un vettore normale ha densità?</summary>

Quando la matrice di covarianza è invertibile. Se è singolare, il vettore vive in un sottospazio affine proprio, che ha misura di Lebesgue nulla.

</details>

<details>
<summary>3. Due v.a. normali scorrelate sono indipendenti?</summary>

Solo se sono **congiuntamente** normali. Con una normale e la stessa moltiplicata per un segno casuale indipendente hai due normali standard scorrelate ma dipendenti.

</details>

<details>
<summary>4. Perché nella varianza campionaria si divide per n-1?</summary>

Perché gli scarti dalla media vivono nel sottospazio ortogonale al vettore di tutti uno, che ha dimensione n-1: la somma dei loro quadrati, divisa per la varianza, è un chi quadro con n-1 gradi di libertà, di media n-1. Dividendo per n-1 lo stimatore è corretto.

</details>

---

> [!NOTE]
> **🎯 Parte VII in 30 secondi.** La **funzione caratteristica** $\varphi_X(t) = \mathbb E[e^{itX}]$ esiste sempre, determina la legge e trasforma le somme indipendenti in prodotti. La **convergenza in distribuzione** si legge sulle F.D.R. (nei punti di continuità) oppure sulle funzioni caratteristiche (**teorema di continuità di Lévy**), e si combina con **mapping continuo** e **Slutsky**. Il risultato principale è il **TLC**: per i.i.d. con varianza finita $\frac{S_n - n\mu}{\sigma\sqrt n} \to N(0,1)$; con la **condizione di Lindeberg** (o di Lyapunov) vale anche per addendi indipendenti non identicamente distribuiti, e c'è una versione **multivariata**.

## 24. Funzione caratteristica

📖 Lezione 17

> [!PREREQ]
> [MGF e unicità](#_17-funzione-generatrice-dei-momenti), [convergenza dominata](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite); Analisi II: numeri complessi.

> [!DEF]
> **Funzione caratteristica.** Per un vettore aleatorio $X$ in $\R^d$:
> $$\varphi_X(t) = \mathbb E\big[e^{i\langle t, X\rangle}\big] = \mathbb E[\cos\langle t, X\rangle] + i\,\mathbb E[\sin\langle t, X\rangle], \qquad t \in \R^d.$$
> Esiste *sempre*, perché $\abs{e^{i\langle t, X\rangle}} = 1$.

> [!THM]
> **Proprietà della funzione caratteristica.**
> 1. $\varphi_X(0) = 1$, $\abs{\varphi_X(t)} \le 1$, $\varphi_X(-t) = \overline{\varphi_X(t)}$, e $\varphi_X$ è **uniformemente continua**.
> 2. $\varphi_{aX + b}(t) = e^{itb}\varphi_X(at)$.
> 3. Se $X$ e $Y$ sono indipendenti, $\varphi_{X + Y} = \varphi_X \varphi_Y$.
> 4. **Unicità:** due leggi su $\R^d$ coincidono se e solo se hanno la stessa funzione caratteristica.

> [!THM]
> **Derivabilità e momenti (d = 1).** Se $\mathbb E\abs{X}^k < \infty$, allora $\varphi_X \in C^k$ e $\varphi_X^{(j)}(0) = i^j \mathbb E[X^j]$ per $j \le k$. In particolare, se $X \in L^2$,
> $$\varphi_X(t) = 1 + it\,\mathbb E[X] - \frac{t^2}{2}\mathbb E[X^2] + o(t^2), \quad t \to 0.$$

| Legge | $\varphi(t)$ |
|---|---|
| $\mathrm{Ber}(p)$ | $1 - p + pe^{it}$ |
| $\mathrm{Bin}(n,p)$ | $(1 - p + pe^{it})^n$ |
| $\mathrm{Pois}(\lambda)$ | $\exp(\lambda(e^{it} - 1))$ |
| $\mathrm{Unif}(-a, a)$ | $\frac{\sin(at)}{at}$ |
| $\mathrm{Exp}(\lambda)$ | $\frac{\lambda}{\lambda - it}$ |
| $\mathrm{Gamma}(\alpha, \beta)$ | $\big(\frac{\beta}{\beta - it}\big)^\alpha$ |
| $N(\mu, \sigma^2)$ | $e^{i\mu t - \sigma^2t^2/2}$ |
| $N(\mu, V)$ in $\R^d$ | $e^{i\langle t, \mu\rangle - \frac12\langle t, Vt\rangle}$ |
| Cauchy standard | $e^{-\abs{t}}$ |

> [!WARNING]
> **Attenzione:** l'esistenza di $\varphi_X''(0)$ non è "gratis": la Cauchy ha $\varphi(t) = e^{-\abs{t}}$, non derivabile in $0$, coerente con il fatto che non ha media. Al contrario della MGF, però, $\varphi$ c'è sempre: per questo è lo strumento giusto per i teoremi limite.

---

## 25. Modi di convergenza, Lévy e Slutsky

📖 Lezione 17 (Williams, cap. 17 e 18)

> [!PREREQ]
> [Funzione caratteristica](#_24-funzione-caratteristica), [Markov](#_12-disuguaglianze-e-spazi-lp), [Borel–Cantelli](#_4-proprietà-della-misura-limsup-e-liminf-borelcantelli-i).

> [!DEF]
> **Modi di convergenza.** Per v.a. $X_n, X$:
> - *quasi certa:* $\mathbb P(X_n \to X) = 1$;
> - *in probabilità:* $\mathbb P(\abs{X_n - X} > \varepsilon) \to 0$ per ogni $\varepsilon > 0$;
> - *in $L^p$:* $\mathbb E\abs{X_n - X}^p \to 0$;
> - *in distribuzione:* $\mathbb E[f(X_n)] \to \mathbb E[f(X)]$ per ogni $f$ continua e limitata. Si scrive $X_n \xrightarrow{d} X$; conta solo la **legge** delle $X_n$, che possono vivere su spazi diversi.

> [!THM]
> **Gerarchia dei modi di convergenza.** q.c. $\Rightarrow$ in probabilità $\Rightarrow$ in distribuzione, e $L^p \Rightarrow$ in probabilità. Inoltre:
> 1. se $X_n \to X$ in probabilità, una **sottosuccessione** converge q.c.;
> 2. se $X_n \xrightarrow{d} c$ costante, allora $X_n \to c$ in probabilità.

<details>
<summary>📜 Dimostrazione dei passi principali</summary>

**q.c. ⇒ P.** $\mathbf 1_{\{\abs{X_n - X} > \varepsilon\}} \to 0$ q.c. ed è dominata da $1$: convergenza dominata.

**Lp ⇒ P.** Markov: $\mathbb P(\abs{X_n - X} > \varepsilon) \le \mathbb E\abs{X_n - X}^p / \varepsilon^p$.

**Sottosuccessione.** Scegli $n_k$ con $\mathbb P(\abs{X_{n_k} - X} > 2^{-k}) \le 2^{-k}$: la serie converge e per BC I definitivamente $\abs{X_{n_k} - X} \le 2^{-k}$, q.c.

**P ⇒ d.** Se $f$ è continua e limitata, ogni sottosuccessione ha un'ulteriore sottosuccessione con $f(X_{n_k}) \to f(X)$ q.c., e quindi $\mathbb E[f(X_{n_k})] \to \mathbb E[f(X)]$ per dominata. Una successione reale in cui ogni sottosuccessione ha una sotto-sottosuccessione che converge allo stesso limite converge. $\square$

</details>

> [!WARNING]
> **Attenzione: i controesempi da sapere.**
> 1. **P non implica q.c.** Su $[0,1]$ con Lebesgue, gli indicatori di intervalli di lunghezza $\frac1k$ che "scorrono" più e più volte sull'intervallo tendono a $0$ in probabilità, ma in ogni punto valgono $1$ infinite volte.
> 2. **d non implica P.** $X \sim N(0,1)$ e $X_n = -X$: $X_n \xrightarrow{d} X$ ma $\abs{X_n - X} = 2\abs{X}$ non tende a $0$.
> 3. **q.c. non implica L1.** $X_n = n\mathbf 1_{\{U < 1/n\}}$ tende a $0$ q.c. ma $\mathbb E[X_n] = 1$.

> [!THM]
> **Criterio delle funzioni di ripartizione (Williams 17).** Sia $C(F)$ l'insieme dei punti di continuità di $F$. Allora
> $$X_n \xrightarrow{d} X \iff F_n(x) \to F(x) \quad \forall x \in C(F).$$

Esempio delle slide: $X_n \equiv \frac1n$ converge in distribuzione a $0$, ma $F_n(0) = 0 \not\to F(0) = 1$. Il punto $0$ è di discontinuità per $F$, e il criterio lo esclude giustamente.

> [!THM]
> **Teorema di continuità di Lévy (Williams 18).** Siano $X_n$ vettori aleatori in $\R^d$.
> 1. Se $X_n \xrightarrow{d} X$, allora $\varphi_{X_n}(t) \to \varphi_X(t)$ per ogni $t$.
> 2. Se $\varphi_{X_n}(t) \to \varphi(t)$ per ogni $t$ e $\varphi$ è **continua in $0$**, allora $\varphi$ è la funzione caratteristica di un vettore $X$ e $X_n \xrightarrow{d} X$.

> [!THM]
> **Mapping continuo e lemma di Slutsky.**
> - **CMT:** se $X_n \xrightarrow{d} X$ e $g$ è continua (o discontinua solo su un insieme $\mu_X$-trascurabile), allora $g(X_n) \xrightarrow{d} g(X)$.
> - **Slutsky:** se $X_n \xrightarrow{d} X$ e $Y_n \to c$ in probabilità (con $c$ costante), allora $X_n + Y_n \xrightarrow{d} X + c$, $\ X_nY_n \xrightarrow{d} cX$ e, se $c \ne 0$, $X_n / Y_n \xrightarrow{d} X/c$.

> [!TIP]
> **Strategia di attacco (trovare un limite in distribuzione):**
> 1. **massimi e minimi:** calcola direttamente la F.D.R. (il massimo di indipendenti ha F.D.R. prodotto) e passa al limite nei punti di continuità;
> 2. **somme di indipendenti:** usa le funzioni caratteristiche e Lévy, oppure direttamente il TLC;
> 3. **funzioni di qualcosa che converge:** CMT;
> 4. **rapporti e prodotti con un pezzo che converge a una costante** (spesso per la legge dei grandi numeri): Slutsky.

**Esempi di lezione.**
- **Legge dei piccoli numeri:** $X_n \sim \mathrm{Bin}(n, p_n)$ con $np_n \to \lambda$: $\varphi_{X_n}(t) = \big(1 + \frac{np_n(e^{it} - 1)}{n}\big)^n \to e^{\lambda(e^{it} - 1)}$, quindi $X_n \xrightarrow{d} \mathrm{Pois}(\lambda)$.
- **Massimo di uniformi:** $X_n = n(1 - \max_{k \le n} U_k)$. Per $x > 0$: $\mathbb P(X_n > x) = (1 - \frac xn)^n \to e^{-x}$, quindi $X_n \xrightarrow{d} \mathrm{Exp}(1)$.
- **CMT:** allora $e^{-X_n} \xrightarrow{d} e^{-X}$ con $X \sim \mathrm{Exp}(1)$, e $\mathbb P(e^{-X} \le u) = \mathbb P(X \ge -\ln u) = u$: il limite è $\mathrm{Unif}(0,1)$.
- **Slutsky:** $Z_n = \dfrac{n(1 - \max_k U_k)}{1 + \bar U_n}$. Per la legge forte $1 + \bar U_n \to \frac32$, quindi $Z_n \xrightarrow{d} \frac23 X \sim \mathrm{Exp}(\frac32)$.

---

## 26. Teorema del limite centrale

📖 Lezione 17

> [!PREREQ]
> [Lévy](#_25-modi-di-convergenza-lévy-e-slutsky), [sviluppo di Taylor della funzione caratteristica](#_24-funzione-caratteristica).

> [!THM]
> **TLC di Lindeberg–Lévy.** Se $X_1, X_2, \dots$ sono i.i.d. con media $\mu$ e varianza $\sigma^2 \in (0, \infty)$, allora
> $$\frac{S_n - n\mu}{\sigma\sqrt n} \xrightarrow{d} N(0,1), \qquad \text{cioè} \quad \sqrt n\,\frac{\bar X_n - \mu}{\sigma} \xrightarrow{d} N(0,1).$$

<details>
<summary>📜 Dimostrazione</summary>

Sia $Y_k = (X_k - \mu)/\sigma$: media $0$, varianza $1$, e $\varphi_{Y}(t) = 1 - \frac{t^2}{2} + o(t^2)$. Per indipendenza
$$\varphi_{\frac{S_n - n\mu}{\sigma\sqrt n}}(t) = \varphi_Y\Big(\frac{t}{\sqrt n}\Big)^n = \Big(1 - \frac{t^2}{2n} + o\Big(\frac1n\Big)\Big)^n \xrightarrow[n \to \infty]{} e^{-t^2/2}.$$
Il limite è la funzione caratteristica di $N(0,1)$, continua in $0$: si conclude con Lévy. (Il passaggio al limite di una potenza di numeri complessi si giustifica con il lemma $\abs{\prod a_k - \prod b_k} \le \sum\abs{a_k - b_k}$ per $\abs{a_k}, \abs{b_k} \le 1$.) $\square$

</details>

**🎬 In movimento.** Ogni campione è una somma di $n$ variabili i.i.d. standardizzata, $Z_n = \frac{S_n - n\mu}{\sigma\sqrt n}$. Con $n = 1$ l'istogramma è la legge di partenza (asimmetrica per l'esponenziale, discreta per la Bernoulli); aumentando $n$ si avvicina alla densità $N(0,1)$ e la distanza $\sup_z\abs{F_{Z_n}(z) - \Phi(z)}$ scende.

<div class="anim" id="anim-tlc" data-anim="tlc" data-preset="expo">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!THM]
> **TLC di Lindeberg.** Per ogni $n$ siano $X_{n,1}, \dots, X_{n,n}$ indipendenti con $\mathbb E[X_{n,k}] = 0$, $\sigma_{n,k}^2 = \mathbb E[X_{n,k}^2] < \infty$ e $s_n^2 = \sum_k \sigma_{n,k}^2 > 0$. Se vale la **condizione di Lindeberg**
> $$\forall\varepsilon > 0: \quad \frac{1}{s_n^2}\sum_{k=1}^n \mathbb E\big[X_{n,k}^2 \mathbf 1_{\{\abs{X_{n,k}} > \varepsilon s_n\}}\big] \xrightarrow[n \to \infty]{} 0,$$
> allora $\dfrac{1}{s_n}\sum_{k=1}^n X_{n,k} \xrightarrow{d} N(0,1)$.

<details>
<summary>📜 Schema della dimostrazione (4 parti, come nelle slide)</summary>

1. **Stima di Taylor:** $\abs{e^{ix} - (1 + ix - \frac{x^2}{2})} \le \min\big(\frac{\abs x^3}{6}, x^2\big)$.
2. **Lemma dei prodotti:** se $\abs{a_k}, \abs{b_k} \le 1$, allora $\abs{\prod_k a_k - \prod_k b_k} \le \sum_k \abs{a_k - b_k}$.
3. **Confronto:** con $a_k = \varphi_{X_{n,k}}(t/s_n)$ e $b_k = 1 - \frac{\sigma_{n,k}^2t^2}{2s_n^2}$, la stima 1 spezzata su $\{\abs{X_{n,k}} \le \varepsilon s_n\}$ e sul complementare dà $\sum_k\abs{a_k - b_k} \le \frac{\varepsilon\abs t^3}{6} + t^2 \cdot (\text{termine di Lindeberg}) \to \frac{\varepsilon \abs t^3}{6}$.
4. **Conclusione:** Lindeberg implica $\max_k \sigma_{n,k}^2/s_n^2 \to 0$, quindi $\prod_k b_k \to e^{-t^2/2}$; per l'arbitrarietà di $\varepsilon$ e per Lévy si conclude. $\square$

</details>

> [!THM]
> **Condizione di Lyapunov.** Se per qualche $\delta > 0$
> $$\frac{1}{s_n^{2+\delta}}\sum_{k=1}^n \mathbb E\abs{X_{n,k}}^{2+\delta} \xrightarrow[n \to \infty]{} 0,$$
> allora vale la condizione di Lindeberg (e quindi il TLC).

Infatti sull'evento $\{\abs{X_{n,k}} > \varepsilon s_n\}$ si ha $X_{n,k}^2 \le \abs{X_{n,k}}^{2+\delta} / (\varepsilon s_n)^\delta$.

**Esercizio di lezione.** $X_k \sim \mathrm{Unif}(-k^\alpha, k^\alpha)$ indipendenti, $\alpha > -\frac12$. Allora $\sigma_k^2 = \frac{k^{2\alpha}}{3}$, $\mathbb E[X_k^4] = \frac{k^{4\alpha}}{5}$, $s_n^2 \sim \frac{n^{2\alpha + 1}}{3(2\alpha + 1)}$, e la condizione di Lyapunov con $\delta = 2$ vale: $\sum_{k \le n} k^{4\alpha} \le n\max(1, n^{4\alpha})$ mentre $s_n^4 \asymp n^{4\alpha + 2}$, e il rapporto è al più dell'ordine di $\max(n^{-1}, n^{-4\alpha - 1}) \to 0$ perché $4\alpha + 1 > -1$. Quindi $\frac{1}{s_n}\sum_{k \le n} X_k \xrightarrow{d} N(0,1)$.

> [!THM]
> **TLC multivariato.** Se $X_1, X_2, \dots$ sono vettori i.i.d. in $\R^d$ con media $\mu$ e matrice di covarianza $\Sigma$, allora
> $$\sqrt n\,(\bar X_n - \mu) \xrightarrow{d} N(0, \Sigma).$$

La prova è il TLC unidimensionale applicato a ogni proiezione $\langle a, X_k\rangle$, più Cramér–Wold.

**Esercizio di lezione.** $Z_k$ i.i.d. $N(0,1)$ e $W_n = \sqrt n\big(\frac1n\sum_k Z_k, \ \frac1n\sum_k Z_k^2 - 1\big)$. Con $X_k = (Z_k, Z_k^2)$: $\mu = (0, 1)$, $\mathrm{Var}(Z_k^2) = 3 - 1 = 2$, $\mathrm{Cov}(Z_k, Z_k^2) = \mathbb E[Z^3] = 0$, quindi $W_n \xrightarrow{d} N\big(0, \mathrm{diag}(1, 2)\big)$: le due componenti limite sono indipendenti.

> [!TIP]
> **Strategia di attacco (approssimazione normale all'esame):**
> 1. scrivi la quantità come somma di v.a. indipendenti, identifica $\mu$ e $\sigma^2$ del singolo addendo;
> 2. standardizza: $\mathbb P(S_n \le x) = \mathbb P\big(\frac{S_n - n\mu}{\sigma\sqrt n} \le \frac{x - n\mu}{\sigma\sqrt n}\big) \approx \Phi\big(\frac{x - n\mu}{\sigma\sqrt n}\big)$;
> 3. per variabili a valori interi usa la **correzione di continuità** ($x + \frac12$);
> 4. se gli addendi non sono identicamente distribuiti, verifica Lyapunov con $\delta = 1$ o $\delta = 2$.

**Esercizio di lezione (un limite con il TLC).** $\displaystyle\lim_n e^{-n}\sum_{k=0}^n \frac{n^k}{k!} = \frac12$. Infatti è $\mathbb P(S_n \le n)$ con $S_n \sim \mathrm{Pois}(n)$, somma di $n$ Poisson$(1)$ indipendenti, e $\mathbb P\big(\frac{S_n - n}{\sqrt n} \le 0\big) \to \Phi(0) = \frac12$.

**Esercizio di lezione (normalità della Gamma).** Se $Y_t \sim \mathrm{Gamma}(t, \beta)$, allora $\dfrac{\beta Y_t - t}{\sqrt t} \xrightarrow{d} N(0,1)$ per $t \to \infty$: scrivi $\beta Y_t$ come somma di $\lfloor t\rfloor$ esponenziali i.i.d. $\mathrm{Exp}(1)$ più un resto $\mathrm{Gamma}(r, 1)$ con $r \in [0, 1)$, che diviso per $\sqrt t$ tende a $0$ in probabilità (Slutsky).

### ✅ Verifica veloce – Parte VII

<details>
<summary>1. Perché per i teoremi limite si usa la funzione caratteristica e non la MGF?</summary>

Perché la funzione caratteristica esiste sempre, è limitata da uno in modulo e determina la legge. La MGF può essere infinita fuori da zero, e non avrebbe senso parlarne per leggi come la Cauchy.

</details>

<details>
<summary>2. Nel teorema di Lévy, a cosa serve l'ipotesi di continuità in zero del limite?</summary>

A garantire che non si perda massa all'infinito. Con normali centrate di varianza n la funzione caratteristica tende a uno in zero e a zero altrove: il limite non è continuo in zero e infatti la successione non converge in distribuzione.

</details>

<details>
<summary>3. Che cosa dice in parole la condizione di Lindeberg?</summary>

Che nessun singolo addendo pesa in modo apprezzabile sulla varianza totale: il contributo alla varianza dei valori grandi rispetto alla deviazione standard della somma è trascurabile.

</details>

<details>
<summary>4. Convergenza in distribuzione implica convergenza in probabilità?</summary>

In generale no, perché la convergenza in distribuzione riguarda solo le leggi. Fa eccezione il caso in cui il limite è una costante.

</details>

---
> [!NOTE]
> **🎯 Parte VIII in 30 secondi.** Per confrontare due leggi si usa la **distanza in variazione totale** $d_{TV}(P, P') = \sup_A \abs{P(A) - P'(A)}$. Un **coupling** è un modo di costruire le due variabili sullo stesso spazio: qualunque coupling dà $d_{TV} \le \hat{\mathbb P}(\hat X \ne \hat X')$, e il **maximal coupling** realizza l'uguaglianza. Applicazione principe: una somma di Bernoulli indipendenti è vicina a una Poisson, con errore $\le \sum_i p_i^2$ (anche per il numero di **record**). Infine la **dominazione stocastica** $X \le_{st} Y$ equivale all'esistenza di un coupling con $\hat X \le \hat Y$ (coupling quantile su $\R$, **Strassen** in generale).

## 27. Variazione totale e coupling

📖 Lezione 18

> [!PREREQ]
> [Assoluta continuità](#_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod), [vettori aleatori e marginali](#_8-vettori-aleatori-ripartizione-congiunta-e-marginali).

> [!THM]
> **Teorema di Radon–Nikodym.** Se $\mu$ e $\nu$ sono misure σ-finite e $\mu \ll \nu$, esiste $g \ge 0$ misurabile (unica $\nu$-q.o.) con $\mu(A) = \int_A g \dd\nu$ per ogni $A$. Si scrive $g = \frac{\dd\mu}{\dd\nu}$.

> [!DEF]
> **Distanza in variazione totale.** Per due probabilità $P, P'$ su $(E, \mathcal E)$:
> $$d_{TV}(P, P') = \sup_{A \in \mathcal E} \abs{P(A) - P'(A)} = \sup_{A \in \mathcal E} (P(A) - P'(A)) \in [0, 1].$$
> Per v.a. si scrive $d_{TV}(X, X')$ intendendo la distanza tra le leggi.

> [!THM]
> <!-- rif: locale -->
> **Variazione totale tramite le densità.** Se $P, P' \ll \lambda$ (per esempio $\lambda = P + P'$) con densità $g, g'$:
> $$d_{TV}(P, P') = \frac12 \int \abs{g - g'} \dd\lambda = 1 - \int (g \wedge g') \dd\lambda,$$
> e il sup è raggiunto in $A^* = \{g > g'\}$. Nel caso discreto: $d_{TV} = \frac12\sum_k \abs{p(k) - q(k)} = 1 - \sum_k p(k) \wedge q(k)$.

> [!DEF]
> **Coupling.** Un coupling di $P$ e $P'$ è una coppia $(\hat X, \hat X')$ su uno spazio comune $(\hat\Omega, \hat{\mathcal F}, \hat{\mathbb P})$ con $\hat X \sim P$ e $\hat X' \sim P'$. Equivalentemente, una legge su $E \times E$ con marginali $P$ e $P'$.

> [!THM]
> **Disuguaglianza di coupling.** Per ogni coupling $(\hat X, \hat X')$ di $P$ e $P'$:
> $$d_{TV}(P, P') \le \hat{\mathbb P}(\hat X \ne \hat X').$$

<details>
<summary>📜 Dimostrazione</summary>

Per ogni $A$, spezzando su $\{\hat X = \hat X'\}$ e sul complementare, i due termini sull'evento di uguaglianza si cancellano:
$$P(A) - P'(A) = \hat{\mathbb P}(\hat X \in A, \hat X \ne \hat X') - \hat{\mathbb P}(\hat X' \in A, \hat X \ne \hat X') \le \hat{\mathbb P}(\hat X \ne \hat X').$$
Si prende il sup su $A$. $\square$

</details>

> [!THM]
> **Contrazione della variazione totale.** Se $\psi : E \to E^*$ è misurabile, allora $d_{TV}(P \circ \psi^{-1}, P' \circ \psi^{-1}) \le d_{TV}(P, P')$: trasformare le variabili non le allontana.

> [!THM]
> **Esistenza del maximal coupling.** Esiste sempre un coupling con $d_{TV}(P_1, P_2) = \hat{\mathbb P}(\hat X_1 \ne \hat X_2)$.

<details>
<summary>📜 Dimostrazione (costruzione)</summary>

Siano $g_1, g_2$ le densità rispetto a $\lambda = P_1 + P_2$ e $\gamma = \int (g_1 \wedge g_2) \dd\lambda = 1 - d_{TV}$ la **massa comune**. Se $0 < \gamma < 1$ definisci tre leggi:
$$\mu_0 = \frac{g_1 \wedge g_2}{\gamma}\lambda, \qquad \mu_1 = \frac{g_1 - g_1 \wedge g_2}{1 - \gamma}\lambda, \qquad \mu_2 = \frac{g_2 - g_1 \wedge g_2}{1 - \gamma}\lambda.$$
Lancia una moneta con probabilità $\gamma$: se esce testa estrai $W \sim \mu_0$ e poni $\hat X_1 = \hat X_2 = W$; altrimenti estrai indipendentemente $\hat X_1 \sim \mu_1$ e $\hat X_2 \sim \mu_2$. Le marginali sono giuste ($\gamma\mu_0 + (1-\gamma)\mu_i = P_i$), e siccome $\mu_1 \perp \mu_2$ (vivono su $\{g_1 > g_2\}$ e $\{g_2 > g_1\}$), $\hat X_1 \ne \hat X_2$ esattamente quando esce croce: $\hat{\mathbb P}(\hat X_1 \ne \hat X_2) = 1 - \gamma = d_{TV}$. $\square$

</details>

> [!TIP]
> **Intuizione:** $d_{TV}$ è "la più piccola probabilità di disaccordo" che si può ottenere costruendo le due variabili insieme. Per stimare dall'alto una $d_{TV}$ difficile da calcolare, **inventa un coupling furbo** in cui le due variabili coincidono quasi sempre.

**Esercizio di lezione.** $P_1 = \mathrm{Exp}(1)$ e $P_2 = \mathrm{Exp}(2)$: le densità si incrociano in $x = \ln 2$ e
$$\gamma = \int_0^{\ln 2} e^{-x} \dd x + \int_{\ln 2}^\infty 2e^{-2x} \dd x = \frac12 + \frac14 = \frac34, \qquad d_{TV} = \frac14.$$

---

## 28. Approssimazione di Poisson e record

📖 Lezione 18

> [!PREREQ]
> [Coupling e maximal coupling](#_27-variazione-totale-e-coupling), [legge dei piccoli numeri](#_25-modi-di-convergenza-lévy-e-slutsky).

> [!THM]
> **Confronto tra Bernoulli e Poisson.** Per $p \in [0,1]$:
> $$d_{TV}(\mathrm{Ber}(p), \mathrm{Pois}(p)) = p(1 - e^{-p}) \le p^2.$$

<details>
<summary>📜 Dimostrazione</summary>

I minimi puntuali delle due densità discrete sono $(1 - p) \wedge e^{-p} = 1 - p$ in $0$, $p \wedge pe^{-p} = pe^{-p}$ in $1$ e $0$ per $k \ge 2$. Quindi $d_{TV} = 1 - (1 - p) - pe^{-p} = p(1 - e^{-p}) \le p \cdot p$. $\square$

</details>

> [!THM]
> **Approssimazione di Poisson (teorema dei piccoli numeri).** Se $X_i \sim \mathrm{Ber}(p_i)$, $i = 1, \dots, n$, sono indipendenti, $S = \sum_i X_i$ e $\lambda = \sum_i p_i$, allora
> $$d_{TV}(S, \mathrm{Pois}(\lambda)) \le \sum_{i=1}^n p_i^2.$$

<details>
<summary>📜 Dimostrazione</summary>

Per ogni $i$ prendi un maximal coupling $(\hat X_i, \hat Y_i)$ di $\mathrm{Ber}(p_i)$ e $\mathrm{Pois}(p_i)$, con coppie indipendenti tra loro. Allora $\hat Y = \sum_i \hat Y_i \sim \mathrm{Pois}(\lambda)$ (somma di Poisson indipendenti) e $\hat S = \sum_i \hat X_i$ ha la legge di $S$. Se le somme differiscono, almeno una coppia differisce:
$$d_{TV}(S, \mathrm{Pois}(\lambda)) \le \hat{\mathbb P}(\hat S \ne \hat Y) \le \sum_i \hat{\mathbb P}(\hat X_i \ne \hat Y_i) \le \sum_i p_i^2. \ \square$$

</details>

**Esercizio di lezione.** $S_n \sim \mathrm{Bin}(n, \lambda/n)$: $d_{TV}(S_n, \mathrm{Pois}(\lambda)) \le n \cdot \frac{\lambda^2}{n^2} = \frac{\lambda^2}{n}$. Con $n = 1000$ e $\lambda = 2$, approssimare $\mathbb P(S_{1000} \ge 3)$ con $\mathbb P(Z \ge 3) = 1 - 5e^{-2} \approx 0{,}3233$ costa un errore di al più $0{,}004$, **uniformemente** in ogni evento.

> [!THM]
> **Indipendenza dei record (Rényi, 1962).** Siano $X_1, \dots, X_n$ i.i.d. con legge **continua** e $I_k = \mathbf 1_{\{X_k > \max(X_1, \dots, X_{k-1})\}}$ (con $I_1 = 1$). Allora $I_1, \dots, I_n$ sono **indipendenti** e $I_k \sim \mathrm{Ber}(1/k)$.

<details>
<summary>📜 Idea della dimostrazione</summary>

Non ci sono pareggi q.c. Il **rango relativo** $R_k$ di $X_k$ tra i primi $k$ valori è uniforme su $\{1, \dots, k\}$, e $(R_1, \dots, R_n)$ è in biiezione con l'ordinamento dei valori, che è una permutazione uniforme di $n$ oggetti: $\mathbb P(R_1 = r_1, \dots, R_n = r_n) = \frac{1}{n!} = \prod_k \frac1k$. Quindi i ranghi sono indipendenti, e $I_k = \mathbf 1_{\{R_k = 1\}}$ ha probabilità $\frac1k$. $\square$

</details>

**Conseguenza.** Il numero di record $R_{m,n} = \sum_{k = m+1}^n I_k$ è vicino a $\mathrm{Pois}(\lambda_{m,n})$ con $\lambda_{m,n} = \sum_{k=m+1}^n \frac1k \approx \ln\frac nm$, e
$$d_{TV} \le \sum_{k=m+1}^n \frac{1}{k^2} \le \frac1m.$$

---

## 29. Dominazione stocastica e Strassen

📖 Lezione 18

> [!PREREQ]
> [Coupling](#_27-variazione-totale-e-coupling), [rappresentazione di Skorokhod](#_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod).

> [!DEF]
> **Dominazione stocastica.** $X$ è stocasticamente dominata da $Y$, e si scrive $X \le_{st} Y$, se
> $$\mathbb P(X > x) \le \mathbb P(Y > x) \quad \forall x \in \R, \qquad \text{cioè} \quad F_X \ge F_Y.$$
> Riguarda solo le leggi: $Y$ "tende a essere più grande" di $X$.

Esempi: $\mathrm{Ber}(p) \le_{st} \mathrm{Ber}(q)$ se e solo se $p \le q$; $\mathrm{Exp}(\lambda_2) \le_{st} \mathrm{Exp}(\lambda_1)$ se $\lambda_1 \le \lambda_2$; $N(\mu_1, \sigma^2) \le_{st} N(\mu_2, \sigma^2)$ se e solo se $\mu_1 \le \mu_2$.

> [!THM]
> **Coupling monotono su R.** Sono equivalenti:
> 1. $X \le_{st} Y$;
> 2. esiste un coupling $(\hat X, \hat Y)$ con $\hat X \le \hat Y$ quasi certamente;
> 3. $\mathbb E[f(X)] \le \mathbb E[f(Y)]$ per ogni $f$ misurabile, limitata e non decrescente.

<details>
<summary>📜 Dimostrazione</summary>

**1 ⇒ 2 (coupling quantile).** Con $U \sim \mathrm{Unif}(0,1)$ poni $\hat X = F_X^{-1}(U)$, $\hat Y = F_Y^{-1}(U)$ (Skorokhod). Da $F_X \ge F_Y$ segue $\{x : F_Y(x) \ge u\} \subseteq \{x : F_X(x) \ge u\}$, quindi $F_X^{-1}(u) \le F_Y^{-1}(u)$ per ogni $u$.

**2 ⇒ 3.** $f(\hat X) \le f(\hat Y)$ q.c., e si prende il valore atteso.

**3 ⇒ 1.** Prendi $f = \mathbf 1_{(x, \infty)}$. $\square$

</details>

**Conseguenze.** Se $X \le_{st} Y$ allora $g(X) \le_{st} g(Y)$ per ogni $g$ non decrescente, e $\mathbb E[X] \le \mathbb E[Y]$ quando i valori attesi esistono.

**Esercizi di lezione.**
- **Esponenziali:** se $\lambda_1 > \lambda_2$, il coupling quantile è $\hat X = -\frac{1}{\lambda_1}\ln(1 - U) \le \hat Y = -\frac{1}{\lambda_2}\ln(1 - U)$. Siccome $x \mapsto \ln(1 + x^2)$ è crescente su $[0, \infty)$, segue $\mathbb E[\ln(1 + X^2)] \le \mathbb E[\ln(1 + Y^2)]$ **senza calcolare integrali**.
- **Binomiali:** se $n \le m$ e $p \le q$, con $U_1, \dots, U_m$ i.i.d. uniformi poni $\hat X = \sum_{i \le n}\mathbf 1_{\{U_i \le p\}}$ e $\hat Y = \sum_{i \le m}\mathbf 1_{\{U_i \le q\}}$. Ogni addendo di $\hat X$ è $\le$ il corrispondente di $\hat Y$, e $\hat Y$ ha addendi in più: $\hat X \le \hat Y$, quindi $\mathrm{Bin}(n, p) \le_{st} \mathrm{Bin}(m, q)$.

> [!THM]
> **Teorema di Strassen (1965).** Sia $E$ uno spazio polacco con un ordine parziale chiuso $\preceq$. Per due probabilità $P, P'$ su $E$ sono equivalenti:
> 1. $\int f \dd P \le \int f \dd P'$ per ogni $f$ limitata, misurabile e crescente;
> 2. esiste un coupling $(\hat X, \hat X')$ con $\hat X \preceq \hat X'$ quasi certamente.

> [!TIP]
> **Intuizione:** su $\R$ il coupling quantile risolve tutto; Strassen dice che lo stesso principio vale in spazi molto più generali (vettori con l'ordine componente per componente, configurazioni di percolazione, traiettorie), dove non c'è una "funzione quantile". È lo strumento con cui si dimostra che "aumentare un parametro aumenta una probabilità".

### ✅ Verifica veloce – Parte VIII

<details>
<summary>1. Perché ogni coupling dà una stima dall'alto della distanza in variazione totale?</summary>

Perché sull'evento in cui le due variabili coincidono i contributi a qualunque evento si cancellano: la differenza delle probabilità è al più la probabilità che le due variabili siano diverse.

</details>

<details>
<summary>2. Come si costruisce il maximal coupling?</summary>

Con probabilità uguale alla massa comune (l'integrale del minimo delle densità) si estrae un solo valore dalla parte comune e lo si assegna a entrambe; altrimenti si estraggono le due variabili dai residui, che vivono su insiemi disgiunti.

</details>

<details>
<summary>3. Quanto dista una somma di Bernoulli indipendenti da una Poisson?</summary>

Al più la somma dei quadrati delle probabilità di successo, in variazione totale, con la Poisson che ha per parametro la somma delle probabilità. Per una binomiale con parametro lambda/n l'errore è lambda al quadrato diviso n.

</details>

<details>
<summary>4. Dominazione stocastica implica che una variabile è sempre più piccola dell'altra?</summary>

No: è una relazione tra leggi. Dice che esiste un modo di costruirle insieme in cui la prima è sempre più piccola, ma su uno spazio dato le due variabili possono essere in qualsiasi relazione.

</details>

---

> [!NOTE]
> **🎯 Parte IX in 30 secondi.** Una **catena di Markov** è determinata dalla **legge iniziale** $\mu$ e dalla **matrice stocastica** $P$: la legge al tempo $n$ è $\mu P^n$. Si costruisce da uniformi i.i.d. con una ricorsione $X_{n+1} = \varphi(X_n, Z_{n+1})$. La **proprietà di Markov forte** permette di "ripartire" da un tempo d'arresto. Gli stati si dividono in **classi di comunicazione**; probabilità e tempi medi di **assorbimento** sono le soluzioni minimali di sistemi lineari. Su uno spazio finito esiste sempre una **distribuzione invariante** $\pi P = \pi$, unica se c'è un'unica classe chiusa; se in più la classe è **aperiodica**, $\mu P^n \to \pi$ esponenzialmente in variazione totale.

## 30. Matrici stocastiche e costruzione della catena

📖 Lezioni 20–22 (Norris, cap. 1)

> [!PREREQ]
> [Probabilità condizionata e indipendenza](#_7-indipendenza-e-borelcantelli-ii), [Skorokhod](#_6-classificazione-delle-leggi-e-rappresentazione-di-skorokhod); Geometria: prodotto di matrici.

> [!DEF]
> <!-- rif: alias = catena di Markov, Markov -->
> **Matrice stocastica e catena di Markov.** Sia $E$ un insieme al più numerabile. $P = (p_{ij})_{i,j \in E}$ è *stocastica* se $p_{ij} \ge 0$ e $\sum_j p_{ij} = 1$ per ogni $i$. Un processo $(X_n)_{n \ge 0}$ a valori in $E$ è una catena di Markov (omogenea) con legge iniziale $\mu$ e matrice $P$ se $\mathbb P(X_0 = i) = \mu_i$ e
> $$\mathbb P(X_{n+1} = j \mid X_0 = i_0, \dots, X_{n-1} = i_{n-1}, X_n = i) = p_{ij}$$
> ogni volta che l'evento condizionante ha probabilità positiva.

> [!THM]
> <!-- rif: locale -->
> **Legge sui cilindri.** $(X_n)$ è una catena $(\mu, P)$ se e solo se per ogni $n$ e ogni $i_0, \dots, i_n$
> $$\mathbb P(X_0 = i_0, X_1 = i_1, \dots, X_n = i_n) = \mu_{i_0}\, p_{i_0i_1}\, p_{i_1i_2} \cdots p_{i_{n-1}i_n}.$$
> Queste probabilità determinano la legge dell'intero processo.

> [!THM]
> **Dinamica ricorsiva con rumore i.i.d.** Se $X_0 \sim \mu$, le $Z_n$ sono i.i.d. e indipendenti da $X_0$, e $\varphi : E \times S \to E$, allora $X_{n+1} = \varphi(X_n, Z_{n+1})$ è una catena di Markov con $p_{ij} = \mathbb P(\varphi(i, Z_1) = j)$.

> [!THM]
> **Esistenza tramite uniformi.** Per ogni $\mu$ e ogni $P$ stocastica su $E = \{1, \dots, N\}$ esiste una catena $(\mu, P)$. Basta dividere $[0,1)$, per ogni stato $i$, in intervalli $I_{ij}$ di lunghezza $p_{ij}$ e porre $\varphi(i, u) = j$ se $u \in I_{ij}$, con $Z_n$ uniformi i.i.d.: è anche l'algoritmo per **simulare** la catena.

> [!THM]
> <!-- rif: locale -->
> **Legge al tempo n e transizioni in m passi.** Pensando $\mu$ come vettore riga:
> $$\mathbb P(X_n = j) = (\mu P^n)_j, \qquad \mathbb P(X_{n+m} = j \mid X_n = i) = (P^m)_{ij} =: p_{ij}^{(m)}.$$
> Vale l'equazione di **Chapman–Kolmogorov** $p_{ij}^{(m+n)} = \sum_k p_{ik}^{(m)} p_{kj}^{(n)}$.

**Esempio (catena a due stati).** $P = \begin{pmatrix}1 - \alpha & \alpha \\ \beta & 1 - \beta\end{pmatrix}$ con $\alpha + \beta > 0$. Diagonalizzando:
$$p_{11}^{(n)} = \frac{\beta}{\alpha + \beta} + \frac{\alpha}{\alpha + \beta}(1 - \alpha - \beta)^n.$$
Se $\abs{1 - \alpha - \beta} < 1$ la catena dimentica lo stato iniziale a velocità geometrica.

---

## 31. Tempi d'arresto e proprietà di Markov forte

📖 Lezioni 20–22 (Norris, §1.4)

> [!PREREQ]
> [Catene di Markov](#_30-matrici-stocastiche-e-costruzione-della-catena).

> [!DEF]
> **Filtrazione e tempo d'arresto.** $\mathcal F_n = \sigma(X_0, \dots, X_n)$ è l'informazione fino al tempo $n$. Una v.a. $\tau$ a valori in $\{0, 1, \dots\} \cup \{+\infty\}$ è un **tempo d'arresto** se $\{\tau = n\} \in \mathcal F_n$ per ogni $n$: per decidere se fermarsi al tempo $n$ basta guardare la traiettoria fino a $n$.

Esempi: il **tempo di primo arrivo** in $A$, $H^A = \inf\{n \ge 0 : X_n \in A\}$, e il tempo di primo ritorno $T_i = \inf\{n \ge 1 : X_n = i\}$ sono tempi d'arresto. L'**ultimo** passaggio in $A$ non lo è: per saperlo bisogna conoscere il futuro.

> [!THM]
> **Proprietà di Markov (semplice).** Condizionatamente a $\{X_m = i\}$, il processo $(X_{m+n})_{n \ge 0}$ è una catena $(\delta_i, P)$ indipendente da $X_0, \dots, X_m$.

> [!THM]
> **Proprietà di Markov forte.** Sia $\tau$ un tempo d'arresto. Condizionatamente a $\{\tau < \infty, X_\tau = i\}$, il processo $(X_{\tau + n})_{n \ge 0}$ è una catena di Markov $(\delta_i, P)$, indipendente da $\mathcal F_\tau$ (gli eventi "osservabili fino a $\tau$").

<details>
<summary>📜 Dimostrazione</summary>

Sia $A \in \mathcal F_\tau$. Spezzando $\{\tau < \infty\} = \bigsqcup_n \{\tau = n\}$ e ponendo $B_n = A \cap \{\tau = n\} \in \mathcal F_n$, la proprietà semplice al tempo fisso $n$ dà
$$\mathbb P(B_n \cap \{X_n = i, X_{n+1} = j_1, \dots, X_{n+k} = j_k\}) = \mathbb P(B_n \cap \{X_n = i\})\, p_{ij_1}\cdots p_{j_{k-1}j_k}.$$
Sommando su $n$ si ottiene la stessa formula con $\tau$ al posto di $n$. $\square$

</details>

> [!TIP]
> **Intuizione:** la catena non "si accorge" che hai scelto di guardarla a partire da un tempo casuale, purché quel tempo non abbia sbirciato il futuro. È il motivo per cui "ogni ritorno in $i$ fa ripartire tutto da capo", base del teorema ergodico.

---

## 32. Classi, probabilità di assorbimento e tempi medi

📖 Lezioni 20–22 (Norris, §1.2 e §1.3)

> [!PREREQ]
> [Transizioni in m passi](#_30-matrici-stocastiche-e-costruzione-della-catena), [Markov forte](#_31-tempi-darresto-e-proprietà-di-markov-forte).

> [!DEF]
> **Comunicazione.** $i$ *conduce a* $j$ ($i \to j$) se $\mathbb P_i(X_n = j \text{ per qualche } n \ge 0) > 0$; $i$ e $j$ **comunicano** ($i \leftrightarrow j$) se $i \to j$ e $j \to i$. Il *grafo* della catena ha un arco $i \to j$ quando $p_{ij} > 0$.

> [!THM]
> **Cammini nel grafo (Norris 1.2.1).** Per $i \ne j$ sono equivalenti: $i \to j$; esiste un cammino $i = i_0, i_1, \dots, i_n = j$ con $p_{i_0i_1}\cdots p_{i_{n-1}i_n} > 0$; $p_{ij}^{(n)} > 0$ per qualche $n$.

> [!DEF]
> **Classi di comunicazione.** $\leftrightarrow$ è una relazione di equivalenza; le classi sono le **classi di comunicazione**. Una classe $C$ è **chiusa** se $i \in C$ e $i \to j$ implicano $j \in C$ (non se ne esce). Uno stato $i$ con $p_{ii} = 1$ è **assorbente**. La catena è **irriducibile** se c'è una sola classe.

> [!DEF]
> **Probabilità e tempi di assorbimento.** Per $A \subseteq E$ e $H^A = \inf\{n \ge 0 : X_n \in A\}$:
> $$h_i^A = \mathbb P_i(H^A < \infty), \qquad k_i^A = \mathbb E_i[H^A] \in [0, +\infty].$$

> [!THM]
> **Sistemi per l'assorbimento (Norris 1.3.2 e 1.3.5).** $h^A$ è la soluzione **non negativa minimale** di
> $$h_i^A = 1 \ (i \in A), \qquad h_i^A = \sum_{j \in E} p_{ij} h_j^A \ (i \notin A),$$
> e $k^A$ è la soluzione non negativa minimale di
> $$k_i^A = 0 \ (i \in A), \qquad k_i^A = 1 + \sum_{j \notin A} p_{ij} k_j^A \ (i \notin A).$$
> Su uno spazio **finito**, imponendo anche $h_i = 0$ sugli stati che non conducono ad $A$, il sistema per $h^A$ ha soluzione **unica**.

<details>
<summary>📜 Dimostrazione (equazioni e minimalità per h)</summary>

**Le equazioni (analisi al primo passo).** Se $i \notin A$, per la proprietà di Markov al tempo $1$:
$$h_i^A = \sum_j \mathbb P_i(X_1 = j)\, \mathbb P_i(H^A < \infty \mid X_1 = j) = \sum_j p_{ij} h_j^A.$$

**Minimalità.** Sia $x \ge 0$ una soluzione. Per $i \notin A$, sostituendo l'equazione in se stessa $n$ volte:
$$x_i = \mathbb P_i(H^A = 1) + \dots + \mathbb P_i(H^A = n) + \sum_{j_1, \dots, j_n \notin A} p_{ij_1}\cdots p_{j_{n-1}j_n}x_{j_n} \ge \mathbb P_i(H^A \le n).$$
Facendo $n \to \infty$: $x_i \ge h_i^A$. $\square$

</details>

> [!TIP]
> **Strategia di attacco (probabilità e tempi di assorbimento):**
> 1. disegna il grafo e trova le classi: quali sono chiuse, quali stati non conducono ad $A$ ($h = 0$ lì);
> 2. scrivi l'**analisi al primo passo**: una equazione per ogni stato fuori da $A$;
> 3. risolvi il sistema lineare; se lo spazio è infinito (rovina del giocatore) scegli la soluzione **minimale** non negativa;
> 4. per i tempi medi ricorda il "$+1$" (il passo appena fatto) e che la somma è solo sugli stati fuori da $A$.

**Esempio (rovina del giocatore).** Su $\{0, 1, \dots, N\}$ con $p_{i,i+1} = p$, $p_{i,i-1} = q = 1 - p$ e $0, N$ assorbenti, la probabilità di raggiungere $N$ partendo da $i$ è
$$h_i = \frac{1 - (q/p)^i}{1 - (q/p)^N} \quad (p \ne q), \qquad h_i = \frac iN \quad (p = q),$$
e nel caso simmetrico il tempo medio di assorbimento è $k_i = i(N - i)$.

---

## 33. Distribuzioni invarianti

📖 Lezioni 20–22 (Norris, §1.7; Baldi)

> [!PREREQ]
> [Classi di comunicazione](#_32-classi-probabilità-di-assorbimento-e-tempi-medi), [legge al tempo n](#_30-matrici-stocastiche-e-costruzione-della-catena).

> [!DEF]
> **Distribuzione invariante.** Una distribuzione $\pi$ su $E$ è **invariante** (o stazionaria) se $\pi P = \pi$, cioè $\pi_j = \sum_i \pi_i p_{ij}$ per ogni $j$.

> [!THM]
> **Stazionarietà (Norris 1.7.1).** Se $X_0 \sim \pi$ con $\pi$ invariante, allora $X_n \sim \pi$ per ogni $n$, e $(X_{m+n})_{n \ge 0}$ è ancora una catena $(\pi, P)$.

> [!THM]
> **Esistenza dell'invariante su spazi finiti (Baldi).** Ogni catena su uno spazio finito ammette almeno una distribuzione invariante.

<details>
<summary>📜 Dimostrazione (medie di Cesàro, argomento di Markov–Kakutani)</summary>

Fissa una distribuzione $\mu$ e poni $\nu_n = \frac1n\sum_{k=0}^{n-1}\mu P^k$. Le $\nu_n$ stanno nel simplesso delle distribuzioni su $E$, che è **compatto**: una sottosuccessione converge a una distribuzione $\pi$. Inoltre
$$\nu_nP - \nu_n = \frac1n(\mu P^n - \mu),$$
che ha norma al più $\frac2n$. Passando al limite lungo la sottosuccessione, $\pi P = \pi$. $\square$

</details>

> [!THM]
> **Unicità e positività dell'invariante (Baldi).** Se $E$ è finito e la catena è **irriducibile**, la distribuzione invariante $\pi$ è unica e $\pi_i > 0$ per ogni $i$.

<details>
<summary>📜 Dimostrazione</summary>

Sia $Q = \sum_{n \ge 0} 2^{-(n+1)}P^n$: è stocastica, ha la stessa $\pi$ invariante di $P$, e per irriducibilità $q_{ij} > 0$ per ogni $i, j$.

**Positività.** $\pi_j = \sum_i \pi_i q_{ij} > 0$, perché almeno un $\pi_i$ è positivo.

**Unicità.** Se $\pi, \pi'$ sono invarianti, $\sigma = \pi - \pi'$ soddisfa $\sigma Q = \sigma$ e $\sum_i \sigma_i = 0$. Se $\sigma \ne 0$ ha componenti di entrambi i segni, e allora $\sum_j\abs{(\sigma Q)_j} < \sum_j\sum_i\abs{\sigma_i}q_{ij} = \sum_i\abs{\sigma_i}$, perché ogni colonna di $Q$ mescola termini positivi e negativi con pesi strettamente positivi. Contraddizione con $\sigma Q = \sigma$. $\square$

</details>

> [!THM]
> **Struttura delle invarianti su spazi finiti.** Se $E$ è finito:
> 1. con un'**unica classe chiusa** $C$, la distribuzione invariante è unica, positiva su $C$ e nulla fuori da $C$;
> 2. con classi chiuse $C_1, \dots, C_r$, le distribuzioni invarianti sono **tutte e sole** le combinazioni convesse $\pi = \sum_s \alpha_s\pi^{(s)}$, dove $\pi^{(s)}$ è l'unica invariante concentrata su $C_s$.

Gli stati delle classi **non chiuse** (transitori) hanno sempre massa invariante nulla: prima o poi la catena li lascia per sempre.

> [!TIP]
> **Strategia di attacco (trovare le invarianti):**
> 1. trova le classi e quelle chiuse: fuori dalle classi chiuse $\pi = 0$;
> 2. su ogni classe chiusa risolvi $\pi P = \pi$ con $\sum_i \pi_i = 1$ (una delle equazioni è ridondante: buttane una);
> 3. scorciatoia: se trovi $\pi$ con $\pi_ip_{ij} = \pi_jp_{ji}$ per ogni $i, j$ (**bilancio dettagliato**, catena reversibile), allora $\pi$ è invariante;
> 4. con più classi chiuse, la risposta è una famiglia di combinazioni convesse.

**Esercizio guidato di lezione.** Su $E = \{1, 2, 3, 4\}$:
$$P = \begin{pmatrix}1/2 & 1/2 & 0 & 0 \\ 0 & 1/3 & 2/3 & 0 \\ 0 & 0 & 1/4 & 3/4 \\ 0 & 0 & 1/2 & 1/2\end{pmatrix}.$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Classi.** $1 \to 2 \to 3 \leftrightarrow 4$, ma da $2$ non si torna in $1$ e da $3$ non si torna in $2$. Le classi sono $\{1\}$, $\{2\}$ (non chiuse) e $\{3, 4\}$ (chiusa, l'unica).

**Invariante.** $\pi_1 = \pi_2 = 0$. Su $\{3, 4\}$: $\pi_3 = \frac14\pi_3 + \frac12\pi_4$, cioè $\frac34\pi_3 = \frac12\pi_4$, quindi $\pi_4 = \frac32\pi_3$. Con $\pi_3 + \pi_4 = 1$:
$$\pi = \Big(0, \ 0, \ \frac25, \ \frac35\Big).$$
**Verifica:** $(\pi P)_4 = \frac34 \cdot \frac25 + \frac12 \cdot \frac35 = \frac{3}{10} + \frac{3}{10} = \frac35$. ✓ $\square$

</details>

---

## 34. Periodo e convergenza all'equilibrio

📖 Lezioni 20–22

> [!PREREQ]
> [Distribuzioni invarianti](#_33-distribuzioni-invarianti), [variazione totale](#_27-variazione-totale-e-coupling).

> [!DEF]
> **Periodo.** Il periodo di uno stato $i$ è $d(i) = \mathrm{MCD}\{n \ge 1 : p_{ii}^{(n)} > 0\}$. Lo stato è **aperiodico** se $d(i) = 1$.

> [!THM]
> **Il periodo è di classe.** Stati che comunicano hanno lo stesso periodo: si parla di periodo $d(C)$ di una classe.

> [!THM]
> **Condizioni sufficienti per l'aperiodicità.** Una classe chiusa $C$ è aperiodica se vale almeno una delle seguenti:
> 1. c'è un **auto-anello**: $p_{ii} > 0$ per qualche $i \in C$;
> 2. ci sono ritorni di lunghezze **coprime**: $p_{ii}^{(n_1)} > 0$ e $p_{ii}^{(n_2)} > 0$ con $\mathrm{MCD}(n_1, n_2) = 1$ (per esempio $n$ e $n+1$);
> 3. una potenza è strettamente positiva: $p_{ij}^{(n_0)} > 0$ per ogni $i, j \in C$.

> [!THM]
> **Contrazione in variazione totale.** Per ogni coppia di distribuzioni $\mu, \nu$ su $E$:
> $$\norm{\mu P - \nu P}_{TV} \le \norm{\mu - \nu}_{TV}, \qquad \text{quindi} \quad \norm{\mu P^n - \nu P^n}_{TV} \le \norm{\mu - \nu}_{TV}.$$

> [!THM]
> **Convergenza esponenziale nel caso finito aperiodico.** Sia $E$ finito con un'unica classe chiusa $C$, aperiodica, e $\pi$ l'invariante. Se $p_{ij}^{(n_0)} \ge \varepsilon\pi_j$ per ogni $i, j$ (con $n_0 \ge 1$ e $\varepsilon \in (0, 1]$, che esistono sempre), allora per ogni legge iniziale $\mu$
> $$\norm{\mu P^n - \pi}_{TV} \le (1 - \varepsilon)^{\lfloor n/n_0\rfloor}.$$
> In particolare $p_{ij}^{(n)} \to \pi_j$ esponenzialmente veloce, qualunque sia $i$.

<details>
<summary>📜 Dimostrazione (decomposizione di Doeblin)</summary>

Se $\varepsilon = 1$, la condizione dice $P^{n_0}$ ha tutte le righe uguali a $\pi$, e $\mu P^{n_0} = \pi$. Se $\varepsilon < 1$, scrivi
$$P^{n_0} = \varepsilon\,\mathbf 1\pi + (1 - \varepsilon) R,$$
dove $\mathbf 1\pi$ è la matrice con tutte le righe uguali a $\pi$ e $R = \frac{P^{n_0} - \varepsilon\mathbf 1\pi}{1 - \varepsilon}$ è stocastica (righe $\ge 0$ per ipotesi, di somma $1$). Per due leggi $\mu, \nu$ il termine con $\mathbf 1\pi$ si cancella ($\mu\mathbf 1\pi = \nu\mathbf 1\pi = \pi$), quindi
$$\norm{\mu P^{n_0} - \nu P^{n_0}}_{TV} = (1 - \varepsilon)\norm{(\mu - \nu)R}_{TV} \le (1 - \varepsilon)\norm{\mu - \nu}_{TV}.$$
Con $\nu = \pi$ e iterando sui blocchi di lunghezza $n_0$ (più la contrazione per il resto) si ottiene la tesi, dato che $\norm{\mu - \pi}_{TV} \le 1$. $\square$

</details>

> [!WARNING]
> **Attenzione: senza aperiodicità non c'è convergenza.** Sulla catena $\{1, 2\}$ con $p_{12} = p_{21} = 1$ (periodo $2$) l'invariante è $\pi = (\frac12, \frac12)$, ma $p_{11}^{(n)}$ vale $1$ per $n$ pari e $0$ per $n$ dispari. Convergono solo le **medie di Cesàro** $\frac1n\sum_{m<n}p_{ij}^{(m)} \to \pi_j$.

> [!TIP]
> **Intuizione:** l'irriducibilità garantisce che la catena "visita tutto" (unicità di $\pi$), l'aperiodicità che non resta "a ritmo" (convergenza). La condizione di Doeblin $p_{ij}^{(n_0)} \ge \varepsilon\pi_j$ dice che dopo $n_0$ passi, con probabilità almeno $\varepsilon$, la catena ha **dimenticato** dove era partita: è un coupling nascosto.

### ✅ Verifica veloce – Parte IX

<details>
<summary>1. Come si costruisce una catena di Markov con una matrice data?</summary>

Con uniformi indipendenti: per ogni stato si divide l'intervallo unitario in pezzi di lunghezza pari alle probabilità di transizione, e si va nello stato corrispondente al pezzo in cui cade l'uniforme. È anche l'algoritmo di simulazione.

</details>

<details>
<summary>2. Perché la probabilità di assorbimento è la soluzione minimale e non una soluzione qualsiasi?</summary>

Perché su spazi infiniti il sistema può avere più soluzioni (per esempio la costante uno): la vera probabilità è la più piccola soluzione non negativa, come mostra la sostituzione ripetuta dell'equazione in se stessa.

</details>

<details>
<summary>3. Una catena finita con due classi chiuse quante distribuzioni invarianti ha?</summary>

Infinite: tutte le combinazioni convesse delle due invarianti concentrate sulle singole classi chiuse.

</details>

<details>
<summary>4. Che cosa serve, oltre all'irriducibilità, perché la legge al tempo n converga all'invariante?</summary>

L'aperiodicità. Una catena irriducibile periodica oscilla, e convergono solo le medie temporali.

</details>

---
## 📚 Complementi

> [!NOTE]
> Questi argomenti **non** sono nelle lezioni caricate (mancano le lezioni 3, 4, 16 e 19), ma compaiono nei programmi tipici di Probabilità 2 e servono agli esercizi su martingale e ricorrenza. Se il prof li ha trattati, qui hai già la sintesi; se non li ha trattati, puoi saltarli.

## A1. Martingale

📖 Non nelle lezioni caricate (le lezioni 3, 4, 16 e 19 mancano): segue Williams, *Probability with Martingales*, cap. 10–11.

> [!PREREQ]
> [Valore atteso condizionato](#_15-valore-atteso-condizionato), in particolare torre ed estrazione del noto.

> [!DEF]
> **Martingala.** Una **filtrazione** è una successione crescente di $\sigma$-algebre $\mathcal F_0\subset\mathcal F_1\subset\dots\subset\mathcal F$ (l'informazione disponibile al tempo $n$). Un processo $(M_n)$ adattato e integrabile è una
> - **martingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]=M_n$;
> - **supermartingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]\le M_n$;
> - **sottomartingala** se $\mathbb E[M_{n+1}\mid\mathcal F_n]\ge M_n$.

Per una martingala $\mathbb EM_n=\mathbb EM_0$ per ogni $n$ (media del condizionato e torre).

**Esempi.**
1. **Passeggiata simmetrica:** $S_n=\sum_{i\le n}\xi_i$ con $\xi_i=\pm1$ equiprobabili.
2. $S_n^2-n$ è una martingala (stessa filtrazione).
3. **Martingala esponenziale:** per $\xi_i$ i.i.d., $M_n=\dfrac{e^{\theta S_n}}{\mathbb E[e^{\theta\xi}]^n}$.
4. **Martingala di Doob:** $M_n=\mathbb E[X\mid\mathcal F_n]$ per $X\in L^1$ fissata.
5. Se $M$ è una martingala e $\varphi$ convessa con $\varphi(M_n)\in L^1$, $\varphi(M_n)$ è una sottomartingala (Jensen).

> [!DEF]
> **Tempo d'arresto per una filtrazione.** $\tau:\Omega\to\N\cup\{\infty\}$ è un **tempo d'arresto** se $\{\tau=n\}\in\mathcal F_n$ per ogni $n$: per decidere se fermarsi al tempo $n$ basta ciò che si è visto fino a $n$.

Esempi: il primo istante in cui $S_n$ raggiunge un livello $a$ è un tempo d'arresto; l'**ultimo** istante in cui lo fa no (richiede di conoscere il futuro).

> [!THM]
> **Martingala arrestata.** Se $M$ è una martingala e $\tau$ un tempo d'arresto, $M_{n\wedge\tau}$ è una martingala. In particolare $\mathbb E[M_{n\wedge\tau}]=\mathbb EM_0$.

<details>
<summary>📜 Dimostrazione</summary>

$M_{n\wedge\tau}=M_0+\sum_{k=1}^n\mathbf 1_{\{\tau\ge k\}}(M_k-M_{k-1})$, e $\{\tau\ge k\}=\{\tau\le k-1\}^c\in\mathcal F_{k-1}$. Ogni incremento ha speranza condizionata nulla. $\square$

</details>

> [!TIP]
> **Intuizione:** una martingala è un **gioco equo**. Il teorema dice che nessuna strategia di uscita dal gioco (che non legga il futuro) cambia il guadagno atteso, almeno su un orizzonte finito.

---

## A2. Teorema d'arresto e convergenza delle martingale

📖 Williams, cap. 10–12.

> [!PREREQ]
> [Martingale](#a1-martingale), [convergenza dominata](#_11-valore-atteso-e-teoremi-di-passaggio-al-limite).

> [!THM]
> **Teorema d'arresto opzionale (Doob).** Sia $M$ una martingala e $\tau$ un tempo d'arresto. Vale
> $$
> \mathbb E[M_\tau]=\mathbb E[M_0]
> $$
> in ciascuno dei casi:
> 1. $\tau\le N$ limitato;
> 2. $\tau<\infty$ q.c. e $\abs{M_{n\wedge\tau}}\le C$ per ogni $n$;
> 3. $\mathbb E\tau<\infty$ e gli incrementi sono limitati: $\abs{M_{n+1}-M_n}\le C$.

<details>
<summary>📜 Dimostrazione</summary>

Il caso 1 è la martingala arrestata con $n=N$. Nei casi 2 e 3, $M_{n\wedge\tau}\to M_\tau$ q.c., e serve una dominazione per passare al limite in $\mathbb E[M_{n\wedge\tau}]=\mathbb EM_0$. Nel caso 2 la dominante è $C$; nel caso 3 è $\abs{M_0}+C\tau\in L^1$. $\square$

</details>

**Applicazione: rovina del giocatore.** Passeggiata simmetrica da $0$, $\tau$ il primo istante in cui tocca $-a$ o $b$ ($a,b>0$).
- Da $\mathbb ES_\tau=0$ (caso 2): $\ \mathbb P(S_\tau=b)=\dfrac{a}{a+b}$.
- Da $\mathbb E[S_\tau^2-\tau]=0$ (caso 3, dopo aver mostrato $\mathbb E\tau<\infty$): $\ \mathbb E\tau=ab$.

> [!WARNING]
> **Attenzione:** senza ipotesi il teorema è falso. Con $\tau$ il primo istante in cui $S_n=1$: $\tau<\infty$ q.c. ma $\mathbb ES_\tau=1\neq0$. Infatti $\mathbb E\tau=\infty$ e $S_{n\wedge\tau}$ non è limitata dal basso.

> [!THM]
> **Teorema di convergenza delle martingale (Doob).** Se $M$ è una sottomartingala con $\sup_n\mathbb E[M_n^+]<\infty$, allora $M_n$ converge q.c. a una v.a. $M_\infty\in L^1$.
> In particolare: **una martingala positiva converge quasi certamente**.

<details>
<summary>📜 Idea della dimostrazione</summary>

la **disuguaglianza degli attraversamenti** stima il numero medio di volte in cui $M_n$ attraversa una banda $[a,b]$ con $\frac{\mathbb E(M_n-a)^+}{b-a}$. Se il $\sup$ è finito, il numero di attraversamenti è finito q.c. per ogni $a<b$ razionali, e questo impedisce l'oscillazione.

</details>

**Complementi.** Se $M$ è limitata in $L^p$ con $p>1$, la convergenza è anche in $L^p$. Se $M$ è **uniformemente integrabile**, la convergenza è in $L^1$ e $M_n=\mathbb E[M_\infty\mid\mathcal F_n]$.

---

## A3. Ricorrenza e teorema ergodico per le catene

📖 Norris, §1.5–1.10.

> [!PREREQ]
> [Markov forte](#_31-tempi-darresto-e-proprietà-di-markov-forte), [distribuzioni invarianti](#_33-distribuzioni-invarianti), [legge forte](#_19-legge-debole-e-legge-forte).

> [!DEF]
> **Ricorrenza e transienza.** Sia $T_i = \inf\{n \ge 1 : X_n = i\}$ il tempo di primo ritorno. Lo stato $i$ è **ricorrente** se $\mathbb P_i(T_i < \infty) = 1$, **transiente** altrimenti. Un ricorrente è **positivo** se $m_i = \mathbb E_i[T_i] < \infty$, **nullo** se $m_i = \infty$.

> [!THM]
> **Criterio di ricorrenza.** $i$ è ricorrente se e solo se $\sum_{n \ge 1} p_{ii}^{(n)} = \infty$. Ricorrenza e transienza sono proprietà di classe.

<details>
<summary>📜 Dimostrazione</summary>

Sia $f = \mathbb P_i(T_i < \infty)$. Per la proprietà di Markov forte ogni ritorno fa ripartire la catena da $i$, quindi il numero di visite $N_i$ (dopo il tempo $0$) soddisfa $\mathbb P_i(N_i \ge k) = f^k$. Allora
$$\sum_{n \ge 1}p_{ii}^{(n)} = \mathbb E_i[N_i] = \sum_{k \ge 1}f^k,$$
che è infinito se e solo se $f = 1$. $\square$

</details>

**Esempio (Pólya).** Per la passeggiata simmetrica su $\Z^d$, $p_{00}^{(2n)} \sim c\,n^{-d/2}$: la serie diverge per $d = 1, 2$ (ricorrente) e converge per $d \ge 3$ (transiente).

**Spazio finito.** Le classi chiuse sono ricorrenti positive, le classi non chiuse sono transienti: è coerente con il fatto che le invarianti sono nulle fuori dalle classi chiuse (mattoncino 33).

> [!THM]
> **Invariante e tempi di ritorno.** Una catena irriducibile ha una distribuzione invariante se e solo se è ricorrente positiva, e in tal caso
> $$\pi_i = \frac{1}{m_i} = \frac{1}{\mathbb E_i[T_i]}.$$

> [!THM]
> **Teorema ergodico.** Se la catena è irriducibile e ricorrente positiva, per ogni legge iniziale e ogni $g$ limitata
> $$\frac1n\sum_{k=0}^{n-1}g(X_k) \xrightarrow{\text{q.c.}} \sum_i \pi_i g(i).$$
> Con $g = \mathbf 1_{\{i\}}$: la frazione di tempo passata in $i$ tende a $\pi_i$.

<details>
<summary>📜 Idea della dimostrazione</summary>

I tratti di traiettoria tra due ritorni successivi in uno stato fissato sono i.i.d. (Markov forte). Si applica la legge forte ai cicli: il tempo medio di un ciclo è $m_i$ e il tempo passato in $j$ in un ciclo ha media $\pi_j m_i$. $\square$

</details>

> [!TIP]
> **Intuizione:** è la "legge dei grandi numeri" delle catene di Markov. Non serve l'aperiodicità: le medie temporali convergono anche quando $P^n$ oscilla (mattoncino 34).
