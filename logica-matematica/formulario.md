# 📄 Logica matematica – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vai alle [basi di teoria](/logica-matematica/basi-teoria.md).

## Equivalenze proposizionali

| Nome | Equivalenza |
|---|---|
| implicazione | $\varphi\to\psi\equiv\neg\varphi\lor\psi$ |
| contrapposizione | $\varphi\to\psi\equiv\neg\psi\to\neg\varphi$ |
| De Morgan | $\neg(\varphi\land\psi)\equiv\neg\varphi\lor\neg\psi$, $\ \neg(\varphi\lor\psi)\equiv\neg\varphi\land\neg\psi$ |
| distributività | $\varphi\land(\psi\lor\chi)\equiv(\varphi\land\psi)\lor(\varphi\land\chi)$ e duale |
| doppia negazione | $\neg\neg\varphi\equiv\varphi$ |
| esportazione | $(\varphi\land\psi)\to\chi\equiv\varphi\to(\psi\to\chi)$ |
| negazione dell'implicazione | $\neg(\varphi\to\psi)\equiv\varphi\land\neg\psi$ |

- $\Gamma,\varphi\models\psi\iff\Gamma\models\varphi\to\psi$.
- $\Gamma\models\varphi\iff\Gamma\cup\{\neg\varphi\}$ insoddisfacibile.
- FND dalle righe vere, FNC dalle righe false; $\{\neg,\land\}$ e NAND sono adeguati.

## Teorie proposizionali, compattezza, Hilbert

- $A_1,\dots,A_n\models A$ $\iff$ $\models(A_1\land\dots\land A_n)\to A$ $\iff$ $A_1\land\dots\land A_n\land\neg A$ insoddisfacibile
- $T$ soddisfacibile $\iff$ coerente $\iff$ esiste $A$ con $T\not\models A$
- Codifiche: $\bigwedge$ per "per ogni", $\bigvee$ per "esiste"; colorabilità, cassetti, ordini totali ($n!$ modelli su $n$ elementi)
- Compattezza: $\mathrm{FINSAT}\Rightarrow\mathrm{SAT}$; equivalente a "$T\models A\Rightarrow T_0\models A$ con $T_0$ finito"
- Applicazioni: de Bruijn–Erdős, estensione degli ordini, lemma di König
- $T$ enumerabile: $T\models A$ semidecidibile; se anche completa e coerente, decidibile
- Assiomi di Hilbert: $X\to(Y\to X)$; $\ (X\to(Y\to Z))\to((X\to Y)\to(X\to Z))$; $\ (\neg X\to\neg Y)\to(Y\to X)$; regola: modus ponens
- Deduzione: $T\cup\{B\}\vdash A\iff T\vdash B\to A$; Kalmár: $p_1^\alpha,\dots,p_k^\alpha\vdash B^\alpha$; completezza: $T\models A\iff T\vdash A$

## Quantificatori

| Regola | Equivalenza |
|---|---|
| negazione | $\neg\forall x\,\varphi\equiv\exists x\,\neg\varphi$, $\ \neg\exists x\,\varphi\equiv\forall x\,\neg\varphi$ |
| distributività | $\forall x(\varphi\land\psi)\equiv\forall x\varphi\land\forall x\psi$; $\ \exists x(\varphi\lor\psi)\equiv\exists x\varphi\lor\exists x\psi$ |
| solo un verso | $\exists x\forall y\,\varphi\models\forall y\exists x\,\varphi$ |
| $x$ non libera in $\psi$ | $\forall x\,(\varphi\to\psi)\equiv\exists x\,\varphi\to\psi$ |

## Deduzione naturale

| Connettivo | $I$ | $E$ |
|---|---|---|
| $\land$ | $\varphi,\psi\ /\ \varphi\land\psi$ | $\varphi\land\psi\ /\ \varphi$ |
| $\lor$ | $\varphi\ /\ \varphi\lor\psi$ | casi: $\varphi\lor\psi$, $[\varphi]\chi$, $[\psi]\chi\ /\ \chi$ |
| $\to$ | $[\varphi]\psi\ /\ \varphi\to\psi$ | modus ponens |
| $\neg$ | $[\varphi]\bot\ /\ \neg\varphi$ | $\varphi,\neg\varphi\ /\ \bot$ |
| $\forall$ | $\varphi\ /\ \forall x\varphi$ ($x$ non libera nelle ipotesi) | $\forall x\varphi\ /\ \varphi[t/x]$ |
| $\exists$ | $\varphi[t/x]\ /\ \exists x\varphi$ | $\exists x\varphi$, $[\varphi]\chi\ /\ \chi$ ($x$ nuova) |

Classica: RAA, $[\neg\varphi]\bot\ /\ \varphi$.

## Grandi teoremi

| Teorema | Enunciato |
|---|---|
| Correttezza | $T\vdash\sigma\Rightarrow T\models\sigma$ |
| Completezza (Gödel 1930) | $T\models\sigma\Rightarrow T\vdash\sigma$; consistente implica ha un modello |
| Compattezza | modello se e solo se ogni parte finita ha un modello |
| Löwenheim–Skolem | modello infinito, quindi modelli di ogni cardinalità infinita (linguaggio numerabile) |
| Łoś–Vaught | niente modelli finiti e $\kappa$-categorica, quindi completa |
| Cantor | $\abs A<\abs{\mathcal P(A)}$ |
| Arresto | $K$ semidecidibile, non decidibile |
| Gödel I (1931) | $T$ consistente, r.e., contiene PA: esiste $\gamma$ indecidibile |
| Gödel II | $T\nvdash\mathrm{Con}(T)$ |
| Tarski | la verità aritmetica non è definibile in $\N$ |
| Church | la validità al primo ordine non è decidibile |

## Cardinalità

- $\abs\N=\abs\Z=\abs\Q=\abs{\N\times\N}=\aleph_0$; coppie: $\pi(m,n)=\frac{(m+n)(m+n+1)}2+n$.
- $\abs\R=\abs{\R^n}=\abs{\mathcal P(\N)}=2^{\aleph_0}$.
- Cantor–Bernstein: iniezioni nei due sensi danno una biiezione.
- CH ($2^{\aleph_0}=\aleph_1$) è indipendente da ZFC.

## Calcolabilità

- Ricorsive: base (zero, successore, proiezioni), composizione, ricorsione primitiva, minimizzazione $\mu$.
- Decidibile se e solo se esso e il complementare sono semidecidibili (Post).
- Riduzione $A\le_mB$: se $B$ è decidibile, lo è $A$; quindi se $A$ non lo è, nemmeno $B$.
- Rice: proprietà non banali delle funzioni calcolate sono indecidibili.
