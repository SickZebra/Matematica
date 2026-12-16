# 🧱 Logica matematica – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Logica proposizionale**
1. [Sintassi proposizionale](#_1-sintassi-proposizionale)
2. [Semantica e tavole di verità](#_2-semantica-e-tavole-di-verità)
3. [Conseguenza logica e forme normali](#_3-conseguenza-logica-e-forme-normali)
4. [Deduzione naturale](#_4-deduzione-naturale)
5. [Completezza e compattezza proposizionale](#_5-completezza-e-compattezza-proposizionale)

**Logica del primo ordine**
6. [Linguaggi del primo ordine](#_6-linguaggi-del-primo-ordine)
7. [Strutture e verità](#_7-strutture-e-verità)
8. [Teorie, modelli, conseguenza](#_8-teorie-modelli-conseguenza)
9. [Deduzione e correttezza](#_9-deduzione-e-correttezza)
10. [Teorema di completezza di Gödel](#_10-teorema-di-completezza-di-gödel)
11. [Compattezza e sue applicazioni](#_11-compattezza-e-sue-applicazioni)
12. [Teoremi di Löwenheim e Skolem](#_12-teoremi-di-löwenheim-e-skolem)

**Argomenti avanzati**
13. [Insiemi, ordinali e cardinali](#_13-insiemi-ordinali-e-cardinali)
14. [Calcolabilità](#_14-calcolabilità)
15. [Teoremi di incompletezza](#_15-teoremi-di-incompletezza)

**📚 Complementi di logica proposizionale (dagli appunti del corso)**
- A1. [Teorie, soddisfacibilità e coerenza](#a1-teorie-soddisfacibilità-e-coerenza)
- A2. [Codificare problemi in logica proposizionale](#a2-codificare-problemi-in-logica-proposizionale)
- A3. [Compattezza semantica e sue applicazioni](#a3-compattezza-semantica-e-sue-applicazioni)
- A4. [Algoritmi e decidibilità](#a4-algoritmi-e-decidibilità)
- A5. [Il calcolo alla Hilbert e la completezza](#a5-il-calcolo-alla-hilbert-e-la-completezza)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta; durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

> [!NOTE]
> Notazione: $\models$ è la conseguenza **semantica** (verità), $\vdash$ la derivabilità **sintattica** (dimostrazioni). Tutto il corso ruota attorno al confronto tra i due.

---

## 1. Sintassi proposizionale

> [!PREREQ]
> Induzione sui naturali: [Algebra I](/algebra-1/README.md).

> [!DEF]
> Fissato un insieme di **lettere proposizionali** $P=\{p_0,p_1,\dots\}$, l'insieme delle **formule** è il più piccolo insieme di stringhe tale che:
> 1. ogni lettera è una formula (formula **atomica**), e $\bot$ è una formula;
> 2. se $\varphi,\psi$ sono formule, lo sono anche $\neg\varphi$, $(\varphi\land\psi)$, $(\varphi\lor\psi)$, $(\varphi\to\psi)$.

**Induzione sulle formule.** Per dimostrare che tutte le formule hanno una proprietà basta verificarla sugli atomi e mostrare che si conserva applicando i connettivi.

> [!THM]
> **Leggibilità unica.** Ogni formula non atomica si scrive in **un solo modo** come $\neg\varphi$ oppure $(\varphi\circ\psi)$ con $\circ$ connettivo binario.

*Idea della prova:* in ogni prefisso proprio di una formula le parentesi aperte superano quelle chiuse (induzione), quindi il connettivo principale è individuato univocamente. È questo che permette di **definire per ricorsione** funzioni sulle formule (ad esempio la verità).

---

## 2. Semantica e tavole di verità

> [!PREREQ]
> [Mattoncino 1](#_1-sintassi-proposizionale).

> [!DEF]
> Una **valutazione** è una funzione $v:P\to\{0,1\}$. Si estende in modo unico a tutte le formule per ricorsione:
>
> | $\varphi$ | $\psi$ | $\neg\varphi$ | $\varphi\land\psi$ | $\varphi\lor\psi$ | $\varphi\to\psi$ |
> |---|---|---|---|---|---|
> | 1 | 1 | 0 | 1 | 1 | 1 |
> | 1 | 0 | 0 | 0 | 1 | 0 |
> | 0 | 1 | 1 | 0 | 1 | 1 |
> | 0 | 0 | 1 | 0 | 0 | 1 |
>
> con $v(\bot)=0$.

- $\varphi$ è una **tautologia** ($\models\varphi$) se $v(\varphi)=1$ per ogni $v$.
- $\varphi$ è **soddisfacibile** se esiste $v$ con $v(\varphi)=1$.
- $\varphi$ è una **contraddizione** se non è soddisfacibile.

Relazione chiave: $\varphi$ è una tautologia se e solo se $\neg\varphi$ non è soddisfacibile.

> [!WARNING]
> **Attenzione:** $\varphi\to\psi$ è vera quando $\varphi$ è falsa, qualunque sia $\psi$ ("ex falso quodlibet"). L'implicazione materiale non esprime un legame causale.

**Tautologie da conoscere:** terzo escluso $\varphi\lor\neg\varphi$; doppia negazione $\neg\neg\varphi\leftrightarrow\varphi$; contrapposizione $(\varphi\to\psi)\leftrightarrow(\neg\psi\to\neg\varphi)$; De Morgan; legge di Peirce $((\varphi\to\psi)\to\varphi)\to\varphi$.

---

## 3. Conseguenza logica e forme normali

> [!PREREQ]
> [Mattoncino 2](#_2-semantica-e-tavole-di-verità).

> [!DEF]
> $\Gamma\models\varphi$ ($\varphi$ è **conseguenza logica** di un insieme di formule $\Gamma$) se ogni valutazione che rende vere tutte le formule di $\Gamma$ rende vera $\varphi$.
> $\varphi\equiv\psi$ (**equivalenti**) se $\varphi\models\psi$ e $\psi\models\varphi$.

**Fatti di base.**
- $\Gamma\cup\{\varphi\}\models\psi$ se e solo se $\Gamma\models\varphi\to\psi$ (**deduzione semantica**).
- $\Gamma\models\varphi$ se e solo se $\Gamma\cup\{\neg\varphi\}$ è insoddisfacibile.

> [!THM]
> **Completezza funzionale e forme normali.** Ogni funzione $f:\{0,1\}^n\to\{0,1\}$ è la tavola di verità di una formula in $p_1,\dots,p_n$. In particolare ogni formula è equivalente a una formula in:
> - **forma normale disgiuntiva (FND):** disgiunzione di congiunzioni di letterali;
> - **forma normale congiuntiva (FNC):** congiunzione di disgiunzioni di letterali.

**Dimostrazione (FND).** Per ogni riga $a=(a_1,\dots,a_n)$ con $f(a)=1$ considero la congiunzione $C_a=\ell_1\land\dots\land\ell_n$, con $\ell_i=p_i$ se $a_i=1$ e $\ell_i=\neg p_i$ se $a_i=0$. $C_a$ è vera solo nella riga $a$. La disgiunzione dei $C_a$ ha tavola $f$ (se $f\equiv0$ si usa $\bot$). La FNC si ottiene applicando la FND a $\neg f$ e poi De Morgan. $\square$

Conseguenza: $\{\neg,\land\}$, $\{\neg,\lor\}$, $\{\neg,\to\}$ sono insiemi **adeguati** di connettivi; anche il solo NAND $\uparrow$ lo è, perché $\neg p\equiv p\uparrow p$ e $p\land q\equiv(p\uparrow q)\uparrow(p\uparrow q)$.

---

## 4. Deduzione naturale

> [!PREREQ]
> [Mattoncino 3](#_3-conseguenza-logica-e-forme-normali).

Una **derivazione** è un albero di formule costruito con regole di **introduzione** ($I$) ed **eliminazione** ($E$) per ogni connettivo. Le foglie sono **ipotesi**, che alcune regole possono **scaricare** (si indicano tra parentesi quadre).

| Connettivo | Introduzione | Eliminazione |
|---|---|---|
| $\land$ | da $\varphi$ e $\psi$ deduci $\varphi\land\psi$ | da $\varphi\land\psi$ deduci $\varphi$ (o $\psi$) |
| $\lor$ | da $\varphi$ deduci $\varphi\lor\psi$ | da $\varphi\lor\psi$, $[\varphi]\cdots\chi$ e $[\psi]\cdots\chi$ deduci $\chi$ |
| $\to$ | da $[\varphi]\cdots\psi$ deduci $\varphi\to\psi$ | da $\varphi$ e $\varphi\to\psi$ deduci $\psi$ (*modus ponens*) |
| $\neg$ | da $[\varphi]\cdots\bot$ deduci $\neg\varphi$ | da $\varphi$ e $\neg\varphi$ deduci $\bot$ |
| $\bot$ | | da $\bot$ deduci qualsiasi $\varphi$ (*ex falso*) |

Per la logica **classica** si aggiunge la **riduzione all'assurdo** (RAA): da $[\neg\varphi]\cdots\bot$ deduci $\varphi$. Senza RAA si ottiene la logica **intuizionista**, in cui il terzo escluso non è derivabile.

$\Gamma\vdash\varphi$ significa: esiste una derivazione di $\varphi$ le cui ipotesi non scaricate stanno in $\Gamma$.

**Esempio: $\vdash(\varphi\to\psi)\to(\neg\psi\to\neg\varphi)$.**
1. Ipotesi $[\varphi\to\psi]^1$, $[\neg\psi]^2$, $[\varphi]^3$.
2. Da $\varphi$ e $\varphi\to\psi$: $\psi$ ($\to E$).
3. Da $\psi$ e $\neg\psi$: $\bot$ ($\neg E$).
4. Scarico 3: $\neg\varphi$ ($\neg I$).
5. Scarico 2: $\neg\psi\to\neg\varphi$ ($\to I$).
6. Scarico 1: la tesi ($\to I$).

> [!THM]
> **Correttezza.** Se $\Gamma\vdash\varphi$ allora $\Gamma\models\varphi$.

**Dimostrazione.** Induzione sull'altezza della derivazione: si verifica che ogni regola conserva la proprietà "ogni valutazione che soddisfa le ipotesi aperte soddisfa la conclusione". Ad esempio per $\to I$: se $\Gamma,\varphi\models\psi$ allora $\Gamma\models\varphi\to\psi$ (fatto di base del mattoncino 3). $\square$

---

## 5. Completezza e compattezza proposizionale

> [!PREREQ]
> [Mattoncino 4](#_4-deduzione-naturale); lemma di Zorn o, per $P$ numerabile, una semplice enumerazione.

> [!DEF]
> $\Gamma$ è **consistente** se $\Gamma\nvdash\bot$. È **massimale consistente** se è consistente e nessun sovrainsieme proprio lo è.

> [!THM]
> **Completezza.** Se $\Gamma\models\varphi$ allora $\Gamma\vdash\varphi$. Equivalentemente: ogni insieme consistente è soddisfacibile.

**Dimostrazione.**

*Passo 1 – Equivalenza delle due forme.* Se $\Gamma\nvdash\varphi$, allora $\Gamma\cup\{\neg\varphi\}$ è consistente (altrimenti RAA darebbe $\Gamma\vdash\varphi$). Se è soddisfacibile, una valutazione rende vero $\Gamma$ e falsa $\varphi$, quindi $\Gamma\not\models\varphi$.

*Passo 2 – Lemma di Lindenbaum.* Ogni $\Gamma$ consistente si estende a un $\Gamma^*$ massimale consistente. Enumero le formule $\varphi_0,\varphi_1,\dots$ e pongo $\Gamma_0=\Gamma$,
$$
\Gamma_{n+1}=\begin{cases}\Gamma_n\cup\{\varphi_n\} & \text{se consistente}\\ \Gamma_n & \text{altrimenti}\end{cases}
$$
e $\Gamma^*=\bigcup\Gamma_n$. È consistente perché una derivazione di $\bot$ usa finite ipotesi, tutte in qualche $\Gamma_n$.

*Passo 3 – Proprietà di $\Gamma^*$.* Per ogni $\varphi$: $\varphi\in\Gamma^*$ oppure $\neg\varphi\in\Gamma^*$; $\varphi\land\psi\in\Gamma^*$ se e solo se entrambe vi appartengono; $\varphi\to\psi\in\Gamma^*$ se e solo se $\varphi\notin\Gamma^*$ o $\psi\in\Gamma^*$.

*Passo 4 – Modello.* Pongo $v(p)=1$ se e solo se $p\in\Gamma^*$. Per induzione sulle formule (usando il passo 3) $v(\varphi)=1$ se e solo se $\varphi\in\Gamma^*$. Quindi $v$ soddisfa $\Gamma\subset\Gamma^*$. $\square$

> [!THM]
> **Compattezza.** $\Gamma$ è soddisfacibile se e solo se ogni suo sottoinsieme finito lo è.

**Dimostrazione.** Se $\Gamma$ non è soddisfacibile, per completezza è inconsistente: $\Gamma\vdash\bot$. La derivazione usa finite ipotesi $\Gamma_0\subset\Gamma$, quindi $\Gamma_0\vdash\bot$ e per correttezza $\Gamma_0$ non è soddisfacibile. $\square$

> [!TIP]
> **Intuizione:** le dimostrazioni sono oggetti **finiti**. La compattezza è la traccia semantica di questa finitezza. Applicazione tipica: un grafo infinito è $k$-colorabile se e solo se lo è ogni suo sottografo finito.

---

## 6. Linguaggi del primo ordine

> [!PREREQ]
> [Mattoncino 1](#_1-sintassi-proposizionale).

> [!DEF]
> Un **linguaggio** $\mathcal L$ è dato da simboli di **costante**, di **funzione** e di **relazione**, ciascuno con la sua arietà. Si aggiungono variabili $x_0,x_1,\dots$, connettivi, quantificatori $\forall,\exists$ e l'uguaglianza $=$.
> - **Termini:** variabili, costanti, e $f(t_1,\dots,t_n)$ se i $t_i$ sono termini.
> - **Formule atomiche:** $t_1=t_2$ e $R(t_1,\dots,t_n)$.
> - **Formule:** chiusura per connettivi e per $\forall x\,\varphi$, $\exists x\,\varphi$.

**Variabili libere e vincolate.** In $\forall x\,\varphi$ le occorrenze di $x$ in $\varphi$ sono vincolate. Una formula senza variabili libere è un **enunciato**.

**Sostituzione.** $\varphi[t/x]$ sostituisce $t$ alle occorrenze **libere** di $x$. È lecita se $t$ è **libero per $x$**, cioè nessuna variabile di $t$ viene catturata da un quantificatore.

> [!WARNING]
> **Attenzione:** in $\varphi=\exists y\,(y\neq x)$ sostituire $x$ con $y$ dà $\exists y\,(y\neq y)$, che ha significato completamente diverso: $y$ è stata catturata. Prima si rinominano le variabili vincolate.

**Esempi di linguaggi.** Gruppi: $\{e,\cdot,{}^{-1}\}$. Ordini: $\{<\}$. Aritmetica: $\{0,S,+,\cdot\}$. Insiemi: $\{\in\}$.

---

## 7. Strutture e verità

> [!PREREQ]
> [Mattoncino 6](#_6-linguaggi-del-primo-ordine).

> [!DEF]
> Una **$\mathcal L$-struttura** $\mathcal M$ è un insieme non vuoto $M$ (il dominio) con un'interpretazione $c^{\mathcal M}\in M$, $f^{\mathcal M}:M^n\to M$, $R^{\mathcal M}\subset M^n$ di ogni simbolo.
> Data un'**assegnazione** $s$ delle variabili in $M$, si definisce per ricorsione $\mathcal M\models\varphi[s]$ (**definizione di verità di Tarski**):
> - $\mathcal M\models R(t_1,\dots,t_n)[s]$ se $(t_1^{\mathcal M}[s],\dots,t_n^{\mathcal M}[s])\in R^{\mathcal M}$;
> - i connettivi come nelle tavole di verità;
> - $\mathcal M\models\forall x\,\varphi[s]$ se $\mathcal M\models\varphi[s(x\mapsto a)]$ **per ogni** $a\in M$;
> - $\mathcal M\models\exists x\,\varphi[s]$ se ciò vale **per almeno un** $a\in M$.

Per un enunciato la verità non dipende da $s$, e si scrive $\mathcal M\models\sigma$.

**Esempio.** $\sigma=\forall x\,\exists y\,(x<y)$ è vero in $(\N,<)$ e falso in $(\{0,1,2\},<)$. $\tau=\forall x\,\forall y\,(x<y\to\exists z\,(x<z\land z<y))$ (densità) è vero in $(\Q,<)$ e falso in $(\Z,<)$: i due ordini **non** sono isomorfi.

> [!DEF]
> Un **isomorfismo** tra strutture è una biiezione che rispetta costanti, funzioni e relazioni. Strutture isomorfe soddisfano gli stessi enunciati (induzione sulle formule). Strutture che soddisfano gli stessi enunciati si dicono **elementarmente equivalenti** ($\mathcal M\equiv\mathcal N$).

---

## 8. Teorie, modelli, conseguenza

> [!PREREQ]
> [Mattoncino 7](#_7-strutture-e-verità).

> [!DEF]
> Una **teoria** è un insieme $T$ di enunciati. $\mathcal M$ è un **modello** di $T$ se soddisfa tutti i suoi enunciati. $T\models\sigma$ se $\sigma$ è vero in ogni modello di $T$.
> $T$ è **completa** se per ogni enunciato $\sigma$ vale $T\models\sigma$ oppure $T\models\neg\sigma$.

**Esempi.**
- **Gruppi:** associatività, neutro, inverso. Non è completa: $\forall x\forall y\,(xy=yx)$ è vero in alcuni modelli e falso in altri.
- **Ordini densi senza estremi** (DLO): è completa (teorema di Cantor e test di Vaught, mattoncino 12).
- **Aritmetica di Peano** (PA): assiomi del successore, definizioni ricorsive di $+$ e $\cdot$, e lo **schema di induzione**
$$
\big(\varphi(0)\land\forall x\,(\varphi(x)\to\varphi(Sx))\big)\to\forall x\,\varphi(x)
$$
per ogni formula $\varphi$.

> [!WARNING]
> **Attenzione:** "completa" per una teoria (decide ogni enunciato) è diverso da "completezza" del calcolo logico (ogni conseguenza è derivabile). Il teorema di Gödel del 1930 riguarda la seconda, quelli del 1931 la prima.

---

## 9. Deduzione e correttezza

> [!PREREQ]
> [Deduzione naturale](#_4-deduzione-naturale), [sostituzione](#_6-linguaggi-del-primo-ordine).

Alla deduzione naturale proposizionale si aggiungono regole per i quantificatori e l'uguaglianza.

| Regola | Forma | Condizione |
|---|---|---|
| $\forall I$ | da $\varphi$ deduci $\forall x\,\varphi$ | $x$ non libera nelle ipotesi aperte |
| $\forall E$ | da $\forall x\,\varphi$ deduci $\varphi[t/x]$ | $t$ libero per $x$ |
| $\exists I$ | da $\varphi[t/x]$ deduci $\exists x\,\varphi$ | $t$ libero per $x$ |
| $\exists E$ | da $\exists x\,\varphi$ e $[\varphi]\cdots\chi$ deduci $\chi$ | $x$ non libera in $\chi$ né nelle altre ipotesi |
| $=I$ | $t=t$ | |
| $=E$ | da $t=s$ e $\varphi[t/x]$ deduci $\varphi[s/x]$ | |

> [!TIP]
> **Intuizione:** le condizioni sulle variabili traducono il "sia $x$ **arbitrario**" delle dimostrazioni matematiche. Se $x$ compare in un'ipotesi, non è più arbitrario, e generalizzare sarebbe un errore.

> [!THM]
> **Correttezza.** Se $T\vdash\sigma$ allora $T\models\sigma$. In particolare una teoria con un modello è consistente.

*Prova:* come nel caso proposizionale, per induzione sulle derivazioni; le condizioni sulle variabili sono esattamente ciò che serve perché $\forall I$ ed $\exists E$ conservino la verità.

---

## 10. Teorema di completezza di Gödel

> [!PREREQ]
> [Completezza proposizionale](#_5-completezza-e-compattezza-proposizionale), [mattoncino 9](#_9-deduzione-e-correttezza).

> [!THM]
> **Completezza (Gödel, 1930).** Per ogni teoria $T$ ed enunciato $\sigma$:
> $$
> T\models\sigma\iff T\vdash\sigma .
> $$
> Equivalentemente: ogni teoria consistente ha un modello.

**Dimostrazione (metodo di Henkin), per $\mathcal L$ numerabile.**

*Passo 1 – Testimoni.* Aggiungo nuove costanti e, per ogni formula $\varphi(x)$, un assioma
$$
\exists x\,\varphi(x)\to\varphi(c_\varphi)
$$
con $c_\varphi$ nuova. Iterando numerabili volte si ottiene una teoria $T_H\supset T$ in un linguaggio $\mathcal L_H$ che è ancora consistente: ogni derivazione di $\bot$ userebbe finiti assiomi di Henkin, e uno alla volta si eliminano con $\exists E$, perché $c_\varphi$ non compare altrove.

*Passo 2 – Lindenbaum.* Estendo $T_H$ a una teoria $T^*$ massimale consistente (come nel mattoncino 5).

*Passo 3 – Modello dei termini.* Sull'insieme dei termini chiusi di $\mathcal L_H$ definisco $t\sim s$ se $(t=s)\in T^*$. È una congruenza (regole dell'uguaglianza). Il quoziente $M$, con le interpretazioni ovvie, è una struttura.

*Passo 4 – Lemma di verità.* Per ogni enunciato $\sigma$ di $\mathcal L_H$: $M\models\sigma$ se e solo se $\sigma\in T^*$. Induzione sulla complessità. Il caso critico è $\exists x\,\varphi$: se è in $T^*$, per l'assioma di Henkin c'è $\varphi(c_\varphi)\in T^*$, quindi per ipotesi induttiva $M\models\varphi(c_\varphi)$ e $M\models\exists x\,\varphi$. Il viceversa usa $\exists I$.

*Passo 5 – Conclusione.* $M$ (ridotto a $\mathcal L$) è un modello di $T\subset T^*$. $\square$

> [!TIP]
> **Intuizione:** il modello viene costruito **con la sintassi stessa**: gli elementi sono termini. I testimoni di Henkin garantiscono che ogni "esiste" abbia un nome concreto.

---

## 11. Compattezza e sue applicazioni

> [!PREREQ]
> [Mattoncino 10](#_10-teorema-di-completezza-di-gödel).

> [!THM]
> **Compattezza.** Una teoria ha un modello se e solo se ogni suo sottoinsieme finito ha un modello.

*Prova:* identica al caso proposizionale, usando completezza e correttezza.

**Applicazione 1 – La finitezza non è esprimibile.** Se una teoria $T$ ha modelli finiti arbitrariamente grandi, ha anche un modello infinito.

*Prova.* Sia $\lambda_n$ l'enunciato "ci sono almeno $n$ elementi": $\exists x_1\dots\exists x_n\bigwedge_{i<j}x_i\neq x_j$. Ogni sottoinsieme finito di $T\cup\{\lambda_n:n\ge1\}$ ha un modello (un modello finito abbastanza grande), quindi per compattezza lo ha tutto l'insieme. $\square$

Conseguenza: non esiste una teoria del primo ordine i cui modelli sono esattamente i gruppi finiti (o i campi finiti, o gli insiemi finiti).

**Applicazione 2 – Modelli non standard dell'aritmetica.** Sia $\mathrm{Th}(\N)$ l'insieme degli enunciati veri in $(\N,0,S,+,\cdot,<)$. Aggiungo una costante $c$ e gli enunciati $c>\underline n$ per ogni $n$ (dove $\underline n=S\cdots S0$). Ogni sottoinsieme finito è soddisfatto in $\N$ interpretando $c$ con un numero abbastanza grande. Quindi esiste un modello $\mathcal M\equiv\N$ con un elemento **più grande di ogni naturale**.

> [!WARNING]
> **Attenzione:** il modello non standard soddisfa **lo stesso** schema di induzione di $\N$. Non c'è contraddizione: l'insieme dei naturali "standard" non è definibile da una formula in $\mathcal M$.

**Applicazione 3 – Analisi non standard.** Allo stesso modo $\R$ ha estensioni elementari con infinitesimi, nelle quali si possono rifare rigorosamente i ragionamenti di Leibniz.

---

## 12. Teoremi di Löwenheim e Skolem

> [!PREREQ]
> [Mattoncini 10](#_10-teorema-di-completezza-di-gödel) e [11](#_11-compattezza-e-sue-applicazioni); cardinalità: [mattoncino 13](#_13-insiemi-ordinali-e-cardinali).

> [!THM]
> **Löwenheim–Skolem.** Sia $T$ una teoria in un linguaggio numerabile.
> - **All'ingiù:** se $T$ ha un modello infinito, ha un modello numerabile.
> - **All'insù:** se $T$ ha un modello infinito, ha modelli di ogni cardinalità infinita $\kappa$.

*Idea della prova.* All'ingiù: il modello dei termini di Henkin è al più numerabile. All'insù: si aggiungono $\kappa$ nuove costanti $c_i$ con gli enunciati $c_i\neq c_j$; per compattezza la teoria ha un modello, di cardinalità almeno $\kappa$, e si riduce con la versione all'ingiù generalizzata.

**Paradosso di Skolem.** ZF, se consistente, ha un modello **numerabile**, anche se dimostra l'esistenza di insiemi più che numerabili. Non è una contraddizione: nel modello manca la biiezione con $\N$ che la vedrebbe "da fuori".

**Categoricità.** Una teoria con modelli infiniti non può mai fissare un unico modello a meno di isomorfismo (L–S produce modelli di cardinalità diverse). Si chiede allora la **$\kappa$-categoricità**: un solo modello di cardinalità $\kappa$.

> [!THM]
> **Test di Łoś–Vaught.** Se $T$ non ha modelli finiti ed è $\kappa$-categorica per qualche $\kappa$ infinito, allora $T$ è completa.

Esempio: DLO è $\aleph_0$-categorica (Cantor: ogni ordine denso numerabile senza estremi è isomorfo a $\Q$, con il metodo **avanti e indietro**), quindi è completa.

---

## 13. Insiemi, ordinali e cardinali

> [!PREREQ]
> [Mattoncino 8](#_8-teorie-modelli-conseguenza).

**Assiomi di Zermelo–Fraenkel** (linguaggio $\{\in\}$): estensionalità, insieme vuoto, coppia, unione, insieme potenza, infinito, **separazione** (schema), **rimpiazzamento** (schema), fondazione. Con l'**assioma di scelta** si ottiene ZFC.

> [!TIP]
> **Intuizione:** la separazione permette $\{x\in A:\varphi(x)\}$ solo **dentro** un insieme già dato $A$. È il rimedio al paradosso di Russell: $\{x:x\notin x\}$ non è un insieme.

> [!DEF]
> **Cardinalità.** $\abs A=\abs B$ se esiste una biiezione; $\abs A\le\abs B$ se esiste un'iniezione. Il teorema di Cantor–Bernstein dice che $\abs A\le\abs B$ e $\abs B\le\abs A$ implicano $\abs A=\abs B$.

> [!THM]
> **Cantor.** Per ogni insieme $A$, $\abs A<\abs{\mathcal P(A)}$.

**Dimostrazione.** $a\mapsto\{a\}$ è iniettiva. Se $f:A\to\mathcal P(A)$ fosse suriettiva, sia $D=\{a\in A:a\notin f(a)\}$ e $d$ con $f(d)=D$. Allora $d\in D\iff d\notin f(d)=D$: contraddizione. $\square$

In particolare $\abs\N=\aleph_0<\abs{\mathcal P(\N)}=\abs\R=2^{\aleph_0}$. Invece $\abs\Z=\abs\Q=\aleph_0$ e $\abs{\R^n}=\abs\R$.

> [!DEF]
> Un **ordinale** è un insieme transitivo ben ordinato da $\in$: $0=\emptyset$, $1=\{0\}$, $\dots$, $\omega=\{0,1,2,\dots\}$, $\omega+1=\omega\cup\{\omega\}$, $\dots$ Ogni buon ordine è isomorfo a un unico ordinale. Un **cardinale** è un ordinale non in biiezione con alcun ordinale minore.

**Ipotesi del continuo** (CH): $2^{\aleph_0}=\aleph_1$. Gödel (1938) e Cohen (1963): CH è **indipendente** da ZFC (né dimostrabile né refutabile, se ZFC è consistente).

---

## 14. Calcolabilità

> [!PREREQ]
> Nessuno oltre all'induzione.

> [!DEF]
> Le **funzioni ricorsive (parziali)** $\N^k\to\N$ sono la più piccola classe che contiene zero, successore e proiezioni, ed è chiusa per:
> - **composizione**;
> - **ricorsione primitiva**: $h(\vec x,0)=f(\vec x)$, $h(\vec x,y+1)=g(\vec x,y,h(\vec x,y))$;
> - **minimizzazione**: $\mu y\,[f(\vec x,y)=0]$, il minimo $y$ che annulla $f$ (se esiste).
>
> Un insieme è **decidibile** se la sua funzione caratteristica è ricorsiva totale; **semidecidibile** (ricorsivamente enumerabile) se è il dominio di una funzione ricorsiva parziale.

**Tesi di Church–Turing.** Le funzioni calcolabili da un algoritmo sono esattamente le ricorsive, e coincidono con quelle calcolabili da una macchina di Turing. Non è un teorema (il concetto di "algoritmo" è informale), ma tutte le formalizzazioni proposte si sono rivelate equivalenti.

> [!THM]
> **Indecidibilità del problema dell'arresto.** L'insieme
> $$
> K=\{e:\text{il programma }e\text{ si ferma sull'input }e\}
> $$
> è semidecidibile ma non decidibile.

**Dimostrazione.** È semidecidibile: si simula $e$ su $e$ e si risponde se si ferma. Se fosse decidibile, il programma $d$ che "si ferma su $x$ se e solo se $x\notin K$" sarebbe calcolabile. Allora $d\in K\iff d$ si ferma su $d\iff d\notin K$: contraddizione. È lo stesso argomento diagonale di Cantor. $\square$

> [!NOTE]
> Un insieme è decidibile se e solo se esso e il suo complementare sono entrambi semidecidibili (teorema di Post). Quindi il complementare di $K$ non è semidecidibile.

---

## 15. Teoremi di incompletezza

> [!PREREQ]
> [Mattoncini 8](#_8-teorie-modelli-conseguenza), [11](#_11-compattezza-e-sue-applicazioni), [14](#_14-calcolabilità).

**Aritmetizzazione.** Ogni simbolo, formula e derivazione si codifica con un numero naturale $\ulcorner\varphi\urcorner$ (numero di Gödel). Proprietà sintattiche come "$d$ è una derivazione di $\varphi$ in PA" diventano relazioni ricorsive tra numeri, e quindi **rappresentabili** da formule dell'aritmetica.

> [!THM]
> **Lemma di diagonalizzazione.** Per ogni formula $\psi(x)$ con una variabile libera esiste un enunciato $\gamma$ con
> $$
> \mathrm{PA}\vdash\gamma\leftrightarrow\psi(\ulcorner\gamma\urcorner).
> $$

> [!THM]
> **Primo teorema di incompletezza (Gödel, 1931).** Sia $T$ una teoria consistente, ricorsivamente assiomatizzabile, che contiene PA (basta molto meno). Allora esiste un enunciato $\gamma$ tale che $T\nvdash\gamma$ e $T\nvdash\neg\gamma$. In particolare $T$ non è completa.

**Idea della prova.** Sia $\mathrm{Prov}_T(x)$ la formula "esiste una derivazione in $T$ dell'enunciato di codice $x$". Per diagonalizzazione c'è $\gamma$ con
$$
T\vdash\gamma\leftrightarrow\neg\mathrm{Prov}_T(\ulcorner\gamma\urcorner):
$$
$\gamma$ dice "io non sono dimostrabile".
- Se $T\vdash\gamma$, allora una derivazione esiste davvero, e $T\vdash\mathrm{Prov}_T(\ulcorner\gamma\urcorner)$, cioè $T\vdash\neg\gamma$: $T$ sarebbe inconsistente.
- Se $T\vdash\neg\gamma$, serve un'ipotesi un po' più forte ($\omega$-consistenza, oppure il trucco di Rosser che la elimina) per arrivare a una contraddizione. $\square$

$\gamma$ è **vero** in $\N$ (non è dimostrabile, ed è proprio ciò che afferma), ma non è dimostrabile: verità e dimostrabilità in $\N$ non coincidono. Per completezza, esistono modelli non standard di $T$ in cui $\gamma$ è falso.

> [!THM]
> **Secondo teorema di incompletezza.** Se $T$ è come sopra, $T$ non dimostra la propria consistenza:
> $$
> T\nvdash\mathrm{Con}(T),\qquad\mathrm{Con}(T)=\neg\mathrm{Prov}_T(\ulcorner\bot\urcorner).
> $$

*Idea:* l'argomento della prima metà del primo teorema si formalizza dentro $T$ e dà $T\vdash\mathrm{Con}(T)\to\gamma$. Se $T$ dimostrasse $\mathrm{Con}(T)$, dimostrerebbe $\gamma$.

**Conseguenze.**
- Il programma di Hilbert (dimostrare la consistenza della matematica con mezzi finitari) non può riuscire nella forma originale.
- **Teorema di Tarski:** la verità aritmetica non è definibile nell'aritmetica (nessuna formula $V(x)$ soddisfa $\N\models V(\ulcorner\sigma\urcorner)\leftrightarrow\sigma$ per ogni $\sigma$).
- **Teorema di Church:** la validità al primo ordine ($\models\sigma$) è semidecidibile (per completezza) ma non decidibile.

> [!WARNING]
> **Attenzione:** l'incompletezza **non** dice che "esistono verità indimostrabili in assoluto". Dice che ogni teoria ricorsivamente assiomatizzabile, consistente e abbastanza forte lascia fuori qualche enunciato. Aggiungere $\gamma$ come assioma produce una nuova teoria, con un nuovo enunciato indecidibile.


---

## 📚 Complementi

Approfondimenti sulla logica proposizionale nello stile del corso: le teorie come insiemi di formule, la codifica di problemi combinatori, la compattezza dimostrata **semanticamente** (senza passare dalle dimostrazioni), gli aspetti algoritmici e il calcolo alla Hilbert con la sua completezza. Gli esercizi sono nella [Parte D degli esercizi simili](/logica-matematica/esami-simili.md#parte-d-dagli-appunti-logica-proposizionale).

📖 _Fonte: appunti di F. Mondelli (A.A. 2025-2026), rielaborati._

> [!NOTE]
> **Notazione dei Complementi.** Come negli appunti del corso, un **linguaggio** $L$ è un insieme di variabili proposizionali, $\mathrm{PROP}(L)$ l'insieme delle formule, una **teoria** $T$ è un insieme di formule e le formule si indicano con $A, B, F, G$. Un'**assegnazione** è $\alpha\colon L\to\{0,1\}$, estesa a tutte le formule come nel [mattoncino 2](#_2-semantica-e-tavole-di-verità). $T$ è soddisfacibile ($T\in\mathrm{SAT}$) se esiste $\alpha$ che rende vere tutte le formule di $T$.

## A1. Teorie, soddisfacibilità e coerenza

> [!PREREQ]
> [Conseguenza logica e forme normali](#_3-conseguenza-logica-e-forme-normali).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Conseguenza, tautologie e insoddisfacibilità sono tre facce della stessa cosa: $T\models A$ vuol dire che $T\cup\{\neg A\}$ non ha modelli. E una teoria è soddisfacibile esattamente quando non "dimostra tutto".

> [!THM]
> **Le variabili che non compaiono non contano.** Se $\alpha$ e $\beta$ coincidono sulle variabili che compaiono in $A$, allora $\alpha(A) = \beta(A)$. Il viceversa è falso: $\alpha(x\lor y) = \beta(x\lor y) = 1$ con $\alpha = (1,0)$ e $\beta = (0,1)$.

> [!THM]
> **Conseguenza da un numero finito di ipotesi.** Per $A_1, \dots, A_n, A$ formule, sono equivalenti:
> 1. $A_1, \dots, A_n\models A$;
> 2. $(A_1\land\dots\land A_n)\to A$ è una tautologia;
> 3. $A_1\land\dots\land A_n\land\neg A$ è insoddisfacibile.
>
> In particolare $\emptyset\models A$ se e solo se $A$ è una tautologia.

<details>
<summary>📜 Dimostrazione</summary>

**(1 ⇒ 2)** Se $\alpha$ rende vera la congiunzione, rende vere tutte le $A_i$, quindi $\alpha(A) = 1$; altrimenti l'implicazione è vera perché l'antecedente è falso.

**(2 ⇒ 3)** Se $\alpha$ soddisfacesse $A_1\land\dots\land A_n\land\neg A$, renderebbe vero l'antecedente e falso il conseguente dell'implicazione.

**(3 ⇒ 1)** Se $\alpha$ rende vere le $A_i$, non può rendere vero $\neg A$, quindi $\alpha(A) = 1$. $\square$

</details>

> [!DEF]
> **Teoria coerente.** $T$ è *coerente* se non esiste alcuna $A$ con $T\models A$ e $T\models\neg A$.

> [!THM]
> **Soddisfacibile, coerente, non banale.** Per una teoria $T$ sono equivalenti:
> 1. $T$ è soddisfacibile;
> 2. $T$ è coerente;
> 3. esiste una formula $A$ con $T\not\models A$.

<details>
<summary>📜 Dimostrazione</summary>

**(1 ⇒ 2)** Se $\alpha$ soddisfa $T$ e fosse $T\models A$ e $T\models\neg A$, si avrebbe $\alpha(A) = \alpha(\neg A) = 1$: impossibile.

**(2 ⇒ 3)** Se $T\models A$ per ogni $A$, in particolare $T\models p$ e $T\models\neg p$: $T$ non sarebbe coerente.

**(3 ⇒ 1)** Se $T$ non avesse modelli, la condizione "ogni modello di $T$ rende vera $A$" sarebbe vera a vuoto per ogni $A$, cioè $T\models A$ per ogni $A$. $\square$

</details>

> [!THM]
> **Una teoria soddisfacibile decide ogni formula in almeno un modo.** Se $T\in\mathrm{SAT}$, allora per ogni $A$ almeno una tra $T\cup\{A\}$ e $T\cup\{\neg A\}$ è soddisfacibile.

<details>
<summary>📜 Dimostrazione</summary>

Sia $\alpha$ un modello di $T$. Se $\alpha(A) = 1$, $\alpha$ soddisfa $T\cup\{A\}$; altrimenti $\alpha(\neg A) = 1$ e soddisfa $T\cup\{\neg A\}$. $\square$

</details>

> [!TIP]
> **Strategia di attacco per "$T\models A$?":** cerca un'assegnazione che renda vera $T$ e falsa $A$. Se la costruzione si blocca in ogni caso, hai dimostrato la conseguenza (è il metodo dell'[esercizio 1](/logica-matematica/esami-simili.md#esercizio-1-⭐-transitività-dellimplicazione)).

<details>
<summary>📜 Completezza funzionale per induzione (la dimostrazione degli appunti)</summary>

Il [mattoncino 3](#_3-conseguenza-logica-e-forme-normali) costruisce la FND riga per riga. Una seconda dimostrazione, per induzione sul numero $n$ di variabili, è più adatta all'orale.

- **Base $n = 1$:** le quattro funzioni $\{0,1\}\to\{0,1\}$ sono le tavole di $p\land\neg p$, $p$, $\neg p$, $p\lor\neg p$.
- **Passo:** data $f\colon\{0,1\}^{n+1}\to\{0,1\}$, siano $f_1(x_2,\dots) = f(1,x_2,\dots)$ e $f_0(x_2,\dots) = f(0,x_2,\dots)$, funzioni di $n$ variabili. Per ipotesi induttiva esistono $A_1, A_0$ con quelle tavole. Allora
$$A = (p_1\land A_1)\lor(\neg p_1\land A_0)$$
ha tavola $f$: se $p_1$ è vera conta solo il primo disgiunto, se è falsa solo il secondo. $\square$

</details>

## A2. Codificare problemi in logica proposizionale

> [!PREREQ]
> [A1](#a1-teorie-soddisfacibilità-e-coerenza).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Una variabile per ogni "fatto elementare" ($p_{im}$ = "il paese $i$ ha il colore $m$"), una formula per ogni regola. Allora i modelli della teoria sono **esattamente** le soluzioni del problema. Dove nel linguaggio naturale c'è "per ogni" si scrive $\bigwedge$, dove c'è "esiste" si scrive $\bigvee$.

> [!THM]
> **Teoria della colorabilità.** Sia $M$ una mappa (un grafo) con paesi $1, \dots, n$ e colori $1, \dots, k$. Con le variabili $p_{im}$ ("il paese $i$ ha il colore $m$"), sia $T_M$ la teoria formata da:
> 1. $p_{i1}\lor\dots\lor p_{ik}$ per ogni $i$ (ogni paese ha almeno un colore);
> 2. $\neg(p_{im}\land p_{il})$ per ogni $i$ e $m\ne l$ (al più un colore);
> 3. $\neg(p_{im}\land p_{jm})$ per ogni coppia di paesi confinanti $i, j$ e ogni $m$.
>
> Allora $T_M\in\mathrm{SAT}$ se e solo se $M$ è $k$-colorabile, e i modelli di $T_M$ corrispondono alle colorazioni.

<details>
<summary>📜 Dimostrazione</summary>

Data una colorazione $c$, l'assegnazione $\alpha(p_{im}) = 1\iff c(i) = m$ soddisfa le tre famiglie. Viceversa, da un modello $\alpha$ le famiglie 1 e 2 dicono che per ogni $i$ esiste un unico $m$ con $\alpha(p_{im}) = 1$: si pone $c(i) = m$, e la famiglia 3 dice che paesi confinanti hanno colori diversi. Le due costruzioni sono una l'inversa dell'altra. $\square$

</details>

> [!TIP]
> **Esempio piccolo.** Italia, Austria e Ungheria con due colori (rosso, blu): Italia e Austria confinano, Austria e Ungheria confinano, Italia e Ungheria no. $T_M$ è soddisfacibile (Austria rossa, le altre blu), mentre se tutti e tre confinassero a due a due (un triangolo) con due colori sarebbe insoddisfacibile.

> [!THM]
> **Principio dei cassetti come tautologia.** Con le variabili $p_{im}$ = "il piccione $i$ sta nel buco $m$", per $n + 1$ piccioni e $n$ buchi la formula
> $$\bigwedge_{i=1}^{n+1}\ \bigvee_{m=1}^{n}p_{im}\ \longrightarrow\ \bigvee_{m=1}^{n}\ \bigvee_{i\ne j}\big(p_{im}\land p_{jm}\big)$$
> è una tautologia: "se ogni piccione sta in un buco, qualche buco contiene due piccioni".

<details>
<summary>📜 Dimostrazione</summary>

Se $\alpha$ rende vero l'antecedente, per ogni piccione $i$ si sceglie un buco $m(i)$ con $\alpha(p_{i\,m(i)}) = 1$. La funzione $i\mapsto m(i)$ va da un insieme di $n + 1$ elementi a uno di $n$: non è iniettiva, quindi esistono $i\ne j$ con $m(i) = m(j) = m$, e il disgiunto $p_{im}\land p_{jm}$ è vero. $\square$

</details>

> [!THM]
> **Teoria degli ordini totali stretti.** Sia $X$ un insieme e $L = \{p_{xy} : x, y\in X\}$ ("$x$ precede $y$"). La teoria $T_X$ formata da
> - $\neg p_{xx}$ (irriflessività),
> - $p_{xy}\lor p_{yx}$ per $x\ne y$ (totalità),
> - $p_{xy}\to\neg p_{yx}$ (asimmetria),
> - $(p_{xy}\land p_{yz})\to p_{xz}$ (transitività)
>
> ha come modelli esattamente gli ordini totali stretti su $X$: $\alpha\mapsto\{(x,y) : \alpha(p_{xy}) = 1\}$ è una biezione tra modelli di $T_X$ e ordini totali stretti su $X$.

> [!WARNING]
> **Attenzione:** la biezione è tra **modelli** e ordini, e conta anche le variabili: per $X$ finito con $\abs X = n$ i modelli di $T_X$ sono esattamente $n!$. Se dimentichi la totalità, i modelli diventano gli ordini **parziali** stretti, molti di più.

## A3. Compattezza semantica e sue applicazioni

> [!PREREQ]
> [A1](#a1-teorie-soddisfacibilità-e-coerenza), [A2](#a2-codificare-problemi-in-logica-proposizionale); lemma di Zorn per il caso generale.

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Il [mattoncino 5](#_5-completezza-e-compattezza-proposizionale) ricava la compattezza dalla completezza. Qui la si dimostra **direttamente**, solo con le assegnazioni: si estende la teoria una variabile alla volta, scegliendo $p$ o $\neg p$ in modo da restare finitamente soddisfacibile.

> [!DEF]
> **Finitamente soddisfacibile.** $T\in\mathrm{FINSAT}$ se ogni sottoinsieme finito di $T$ è soddisfacibile.

> [!THM]
> **Teorema di compattezza (due forme equivalenti).**
> 1. Se $T\in\mathrm{FINSAT}$ allora $T\in\mathrm{SAT}$.
> 2. Se $T\models A$, esiste $T_0\subseteq T$ finito con $T_0\models A$.

<details>
<summary>📜 Le due forme sono equivalenti</summary>

**(1 ⇒ 2)** Se nessun $T_0$ finito soddisfa $T_0\models A$, ogni $T_0\cup\{\neg A\}$ finito è soddisfacibile: $T\cup\{\neg A\}\in\mathrm{FINSAT}$. Per la forma 1 è soddisfacibile, quindi $T\not\models A$.

**(2 ⇒ 1)** Se $T\notin\mathrm{SAT}$, allora $T\models p\land\neg p$ (a vuoto). Per la forma 2 esiste $T_0$ finito con $T_0\models p\land\neg p$, cioè $T_0$ insoddisfacibile: $T\notin\mathrm{FINSAT}$. $\square$

</details>

> [!THM]
> **Lemma di estensione finitamente soddisfacibile.** Se $T\in\mathrm{FINSAT}$, per ogni formula $A$ almeno una tra $T\cup\{A\}$ e $T\cup\{\neg A\}$ sta in $\mathrm{FINSAT}$.

<details>
<summary>📜 Dimostrazione</summary>

Se nessuna delle due lo fosse, esisterebbero $T_1, T_2\subseteq T$ finiti con $T_1\cup\{A\}$ e $T_2\cup\{\neg A\}$ insoddisfacibili. Ma $T_1\cup T_2$ è un sottoinsieme finito di $T$, quindi ha un modello $\alpha$. Se $\alpha(A) = 1$, $\alpha$ soddisfa $T_1\cup\{A\}$; altrimenti soddisfa $T_2\cup\{\neg A\}$. Assurdo. $\square$

</details>

**Dimostrazione della compattezza, $L$ numerabile.** Sia $L = \{p_0, p_1, \dots\}$ e $T\in\mathrm{FINSAT}$.
1. Si pone $T_0 = T$ e $T_{n+1} = T_n\cup\{p_n\}$ se questa è in $\mathrm{FINSAT}$, altrimenti $T_{n+1} = T_n\cup\{\neg p_n\}$. Per il lemma, ogni $T_n$ è in $\mathrm{FINSAT}$.
2. $T^* = \bigcup_nT_n$ è in $\mathrm{FINSAT}$: un suo sottoinsieme finito sta in qualche $T_n$.
3. Si definisce $\alpha^*(p_n) = 1$ se e solo se $p_n\in T^*$.
4. $\alpha^*$ soddisfa $T$: data $A\in T$ con variabili tra $p_0, \dots, p_k$, l'insieme finito $\{A, \ell_0, \dots, \ell_k\}\subseteq T^*$ (dove $\ell_i$ è $p_i$ o $\neg p_i$, quello che sta in $T^*$) ha un modello. Questo modello coincide con $\alpha^*$ sulle variabili di $A$, quindi $\alpha^*(A) = 1$. $\square$

**Dimostrazione della compattezza, $L$ qualsiasi (lemma di Zorn).** L'insieme delle teorie in $\mathrm{FINSAT}$ che contengono $T$, ordinato per inclusione, ha la proprietà che ogni catena ha un maggiorante (l'unione, per lo stesso argomento del punto 2). Per Zorn esiste un elemento massimale $T^*$. Per il lemma e la massimalità, per ogni $A$ vale $A\in T^*$ oppure $\neg A\in T^*$; inoltre $T^*$ è chiusa per conseguenza e $F\lor G\in T^*$ se e solo se $F\in T^*$ o $G\in T^*$. Allora $\alpha^*(p) = 1\iff p\in T^*$ verifica, per induzione sulle formule, $\alpha^*(A) = 1\iff A\in T^*$. $\square$

> [!THM]
> **Conseguenze della compattezza.**
> 1. **Disgiunzione finita.** Se $T = \{A_0, A_1, \dots\}$ e ogni assegnazione rende vera almeno una $A_i$, allora una disgiunzione finita $A_{i_1}\lor\dots\lor A_{i_k}$ è una tautologia.
> 2. **Teorema di de Bruijn–Erdős.** Un grafo è $k$-colorabile se e solo se lo è ogni suo sottografo finito.
> 3. **Estensione degli ordini.** Ogni ordine parziale su un insieme $X$ si estende a un ordine totale.
> 4. **Lemma di König.** Ogni albero infinito a ramificazione finita (per esempio binario) ha un ramo infinito.

<details>
<summary>📜 Dimostrazioni</summary>

**1.** $\{\neg A_0, \neg A_1, \dots\}$ non è soddisfacibile, quindi per compattezza un suo sottoinsieme finito $\{\neg A_{i_1}, \dots, \neg A_{i_k}\}$ non lo è: la disgiunzione delle $A_{i_j}$ è vera in ogni assegnazione.

**2.** È la [teoria della colorabilità](#a2-codificare-problemi-in-logica-proposizionale): un sottoinsieme finito di $T_M$ parla di finiti vertici, ed è soddisfatto da una colorazione del sottografo finito corrispondente (vedi anche l'[esercizio 6](/logica-matematica/esami-simili.md#esercizio-6-⭐⭐⭐-colorazione-di-grafi-infiniti)).

**3.** Si aggiungono alla teoria degli ordini totali $T_X$ le formule $p_{xy}$ per ogni $x < y$ nell'ordine parziale. Un sottoinsieme finito parla di un insieme finito $X_0$; ogni ordine parziale su un insieme finito si estende a un ordine totale (si toglie un elemento minimale alla volta), quindi è soddisfacibile. Per compattezza la teoria ha un modello, che per la biezione di A2 è un ordine totale che estende quello dato.

**4.** Per un albero $A$ (di livelli finiti), una variabile $p_s$ per ogni nodo $s$ ("$s$ sta sul ramo"). La teoria $T_A$ dice: per ogni livello $n$ almeno un nodo di livello $n$ è sul ramo (disgiunzione finita), al più uno lo è, e se $s$ è sul ramo lo è anche il padre di $s$. Un sottoinsieme finito parla di livelli $\le N$; poiché l'albero è infinito, ha un nodo di livello $N$, e il cammino dalla radice a quel nodo lo soddisfa. Un modello di $T_A$ è un ramo infinito. $\square$

</details>

> [!TIP]
> **Intuizione:** per $L$ numerabile la compattezza **equivale** al lemma di König: la costruzione della catena $T_0\subseteq T_1\subseteq\dots$ è proprio la scelta di un ramo infinito nell'albero delle assegnazioni parziali che non falsificano ancora nessuna formula.

## A4. Algoritmi e decidibilità

> [!PREREQ]
> [A3](#a3-compattezza-semantica-e-sue-applicazioni), [Calcolabilità](#_14-calcolabilità).

> [!DEF]
> **Teoria completa e teoria enumerabile.** $T$ è *semanticamente completa* se per ogni $A$ vale $T\models A$ oppure $T\models\neg A$. $T$ è *computabilmente enumerabile* se esiste un algoritmo che ne elenca, una dopo l'altra, tutte le formule.

> [!THM]
> **Decidibilità della conseguenza proposizionale.**
> 1. Per $T$ finita, "$T\models A$?" è decidibile: basta la tavola di verità sulle variabili che compaiono.
> 2. Per $T$ computabilmente enumerabile, "$T\models A$?" è **semidecidibile**: esiste un algoritmo che termina con risposta "sì" se e solo se $T\models A$.
> 3. Se inoltre $T$ è semanticamente completa e coerente, "$T\models A$?" è **decidibile**.

<details>
<summary>📜 Dimostrazione</summary>

**2.** Si elencano $A_0, A_1, \dots$ e al passo $n$ si controlla con le tavole se $\{A_0, \dots, A_n\}\models A$. Se $T\models A$, per compattezza basta un sottoinsieme finito, contenuto in qualche $\{A_0, \dots, A_n\}$: l'algoritmo si ferma. Se $T\not\models A$, nessun sottoinsieme finito ha $A$ per conseguenza e l'algoritmo non si ferma mai.

**3.** Si fanno girare in parallelo le procedure del punto 2 per $A$ e per $\neg A$. Per la completezza una delle due termina; per la coerenza non possono terminare entrambe. Si risponde in base a quale termina. $\square$

</details>

> [!NOTE]
> **Non tutte le teorie sono enumerabili.** Gli algoritmi sono un'infinità **numerabile** (sono stringhe finite), mentre le teorie su un linguaggio numerabile sono i sottoinsiemi di $\mathrm{PROP}(L)$, un'infinità **non numerabile** ($2^{\aleph_0}$). Quindi esistono teorie, anche infinite, che nessun algoritmo può elencare.

## A5. Il calcolo alla Hilbert e la completezza

> [!PREREQ]
> [A1](#a1-teorie-soddisfacibilità-e-coerenza), [A3](#a3-compattezza-semantica-e-sue-applicazioni). Confronta con la [deduzione naturale](#_4-deduzione-naturale).

> [!NOTE]
> **🎯 Il mattoncino in 30 secondi.** Tre schemi di assiomi e una sola regola, il *modus ponens*. Il **teorema di deduzione** permette di "spostare un'ipotesi a destra di $\to$"; il **lemma di Kalmár** fa simulare a una derivazione una riga della tavola di verità. Insieme danno: ogni tautologia è un teorema, e $T\models A\iff T\vdash A$.

> [!DEF]
> **Calcolo alla Hilbert.** Si usano solo $\neg$ e $\to$ (gli altri connettivi sono abbreviazioni: $A\lor B$ è $\neg A\to B$, $A\land B$ è $\neg(A\to\neg B)$). Gli *assiomi* sono tutte le istanze di
> 1. $X\to(Y\to X)$;
> 2. $\big(X\to(Y\to Z)\big)\to\big((X\to Y)\to(X\to Z)\big)$;
> 3. $(\neg X\to\neg Y)\to(Y\to X)$.
>
> Una *deduzione* di $A$ da $T$ è una successione finita $B_1, \dots, B_n = A$ in cui ogni $B_i$ è un'ipotesi (in $T$), un assioma, oppure segue per **modus ponens** da $B_j$ e $B_k = (B_j\to B_i)$ con $j, k < i$. Si scrive $T\vdash A$.

> [!TIP]
> **Proprietà immediate:** *monotonia* (se $T\subseteq T'$ e $T\vdash A$ allora $T'\vdash A$) e *finitezza* (se $T\vdash A$ allora $T_0\vdash A$ per un $T_0\subseteq T$ finito: una deduzione usa finite ipotesi).

> [!THM]
> **Ogni formula implica se stessa.** $\vdash B\to B$.

<details>
<summary>📜 Dimostrazione (la deduzione in cinque righe)</summary>

1. $\big(B\to((B\to B)\to B)\big)\to\big((B\to(B\to B))\to(B\to B)\big)$ (assioma 2)
2. $B\to((B\to B)\to B)$ (assioma 1)
3. $(B\to(B\to B))\to(B\to B)$ (MP da 2 e 1)
4. $B\to(B\to B)$ (assioma 1)
5. $B\to B$ (MP da 4 e 3) $\square$

</details>

> [!THM]
> **Teorema di deduzione (Herbrand).** $T\cup\{B\}\vdash A$ se e solo se $T\vdash B\to A$.

<details>
<summary>📜 Dimostrazione</summary>

($\Leftarrow$) Da $T\vdash B\to A$ e dall'ipotesi $B$, modus ponens dà $A$.

($\Rightarrow$) Sia $C_1, \dots, C_n = A$ una deduzione da $T\cup\{B\}$. Si mostra per induzione su $i$ che $T\vdash B\to C_i$.
- Se $C_i$ è un assioma o sta in $T$: da $C_i$ e dall'assioma 1 $C_i\to(B\to C_i)$, per MP $T\vdash B\to C_i$.
- Se $C_i = B$: $\vdash B\to B$ per il teorema precedente.
- Se $C_i$ viene per MP da $C_j$ e $C_k = (C_j\to C_i)$: per ipotesi induttiva $T\vdash B\to C_j$ e $T\vdash B\to(C_j\to C_i)$. L'assioma 2 dà $(B\to(C_j\to C_i))\to((B\to C_j)\to(B\to C_i))$, e due MP danno $T\vdash B\to C_i$. $\square$

</details>

> [!THM]
> **Lemma di Kalmár.** Sia $B$ una formula con variabili $p_1, \dots, p_k$ e $\alpha$ un'assegnazione. Posto $p^\alpha = p$ se $\alpha(p) = 1$ e $p^\alpha = \neg p$ se $\alpha(p) = 0$, e analogamente $B^\alpha = B$ o $\neg B$:
> $$p_1^\alpha, \dots, p_k^\alpha\vdash B^\alpha .$$

**Idea della dimostrazione.** Induzione sulla costruzione di $B$. Per $B = \neg C$ e $B = C\to D$ servono alcuni teoremi ausiliari del calcolo, tutti ottenibili con il teorema di deduzione: $\vdash\neg\neg C\to C$, $\vdash C\to\neg\neg C$, $\vdash\neg C\to(C\to D)$, $\vdash C\to(\neg D\to\neg(C\to D))$. Ognuno corrisponde a una riga della tavola di verità di $\neg$ o di $\to$.

> [!THM]
> **Teorema di completezza per il calcolo alla Hilbert.**
> 1. Ogni tautologia è un teorema: se $\models A$ allora $\vdash A$.
> 2. Per ogni teoria $T$: $T\models A$ se e solo se $T\vdash A$.

<details>
<summary>📜 Dimostrazione</summary>

**1.** Se $A$ è una tautologia con variabili $p_1, \dots, p_k$, per Kalmár $p_1^\alpha, \dots, p_k^\alpha\vdash A$ per **ogni** $\alpha$. Prese due assegnazioni che differiscono solo su $p_k$, si ha $\Gamma, p_k\vdash A$ e $\Gamma, \neg p_k\vdash A$ (con $\Gamma = p_1^\alpha, \dots, p_{k-1}^\alpha$). Per il teorema di deduzione e il teorema ausiliario $\vdash(p\to A)\to((\neg p\to A)\to A)$ si ottiene $\Gamma\vdash A$: la variabile $p_k$ è eliminata. Ripetendo $k$ volte, $\vdash A$.

**2.** ($\Leftarrow$, *correttezza*) Gli assiomi sono tautologie e il modus ponens conserva la verità: per induzione sulla lunghezza della deduzione, ogni modello di $T$ rende vera $A$.

($\Rightarrow$) Se $T\models A$, per [compattezza](#a3-compattezza-semantica-e-sue-applicazioni) esistono $A_1, \dots, A_n\in T$ con $A_1, \dots, A_n\models A$. Allora $A_1\to(A_2\to\dots\to(A_n\to A))$ è una tautologia (per A1), quindi un teorema (punto 1). Con $n$ modus ponens dalle ipotesi $A_1, \dots, A_n$ si ottiene $T\vdash A$. $\square$

</details>

> [!WARNING]
> **Attenzione:** nel calcolo alla Hilbert il teorema di deduzione **non** è una regola: è un teorema *sul* calcolo (un metateorema). Negli esercizi lo si usa per accorciare le deduzioni, ma ogni sua applicazione si potrebbe tradurre in una deduzione esplicita, molto più lunga.

✅ **Verifica veloce (Complementi).** Conseguenza, tautologia dell'implicazione e insoddisfacibilità della congiunzione con la negazione sono la stessa cosa; soddisfacibile, coerente e non banale anche. I problemi combinatori si codificano con una variabile per fatto elementare. La compattezza si dimostra estendendo la teoria variabile per variabile e dà de Bruijn–Erdős, l'estensione degli ordini e König. La conseguenza da teorie enumerabili è semidecidibile, e decidibile se la teoria è completa. Nel calcolo alla Hilbert, deduzione più Kalmár più compattezza danno la completezza.
