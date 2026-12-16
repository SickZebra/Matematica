# 🏋️ Storia della matematica – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ci sono due tipi di esercizi: **rifare un calcolo storico** con gli strumenti dell'epoca, e **domande aperte** da orale con una traccia di risposta modello.

---

## Parte A – Rifare i calcoli storici

### Esercizio 1 ⭐ La radice di 2 dei Babilonesi

Converti in decimale il valore sessagesimale $1;24,51,10$ della tavoletta YBC 7289 e stima l'errore rispetto a $\sqrt2$. Poi mostra che un passo del metodo "babilonese" $x_{n+1}=\frac12\big(x_n+\frac2{x_n}\big)$ partendo da $x_0=\frac32$ dà $\frac{17}{12}$.

> [!PREREQ]
> [Mesopotamia ed Egitto](/storia-della-matematica/basi-teoria.md#_1-mesopotamia-ed-egitto).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Conversione.**
$$
1+\frac{24}{60}+\frac{51}{3600}+\frac{10}{216\,000}\approx1{,}4142130 .
$$

**Passo 2 – Errore.** $\sqrt2\approx1{,}4142136$: la differenza è circa $6\cdot10^{-7}$, cioè sei cifre decimali corrette.

**Passo 3 – Iterazione.**
$$
x_1=\frac12\Big(\frac32+\frac43\Big)=\frac{17}{12}\approx1{,}41667 .
$$
Un altro passo dà $\frac{577}{408}\approx1{,}4142157$. È il **metodo di Newton** applicato a $x^2-2$, ed è plausibile (ma non documentato con certezza) che i Babilonesi usassero un procedimento di questo tipo.

</details>

---

### Esercizio 2 ⭐⭐ La quadratura della parabola

Sia $T$ il triangolo inscritto in un segmento di parabola con la stessa base e il vertice nel punto in cui la tangente è parallela alla base. Mostra in notazione moderna che l'area del segmento è $\frac43T$, ricalcando la costruzione di Archimede.

> [!PREREQ]
> [Archimede](/storia-della-matematica/basi-teoria.md#_4-archimede-e-il-metodo-di-esaustione).

<details>
<summary>💡 Suggerimento</summary>

Prendi la parabola $y=x^2$ e la corda tra $x=-1$ e $x=1$. Calcola l'area dei due triangoli costruiti al passo successivo.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Il primo triangolo.** Corda da $(-1,1)$ a $(1,1)$, vertice $(0,0)$: $T=\frac12\cdot2\cdot1=1$.

**Passo 2 – Area del segmento** (verifica con l'integrale):
$$
\int_{-1}^1(1-x^2)\dd x=2-\frac23=\frac43 .
$$

**Passo 3 – Secondo passo.** Sulla corda da $(0,0)$ a $(1,1)$ il punto con tangente parallela è $x=\frac12$. Il triangolo con vertici $(0,0)$, $(\frac12,\frac14)$, $(1,1)$ ha area
$$
\frac12\Big|0\cdot\big(\tfrac14-1\big)+\tfrac12(1-0)+1\big(0-\tfrac14\big)\Big|=\frac18 .
$$
Con il simmetrico, i due triangoli valgono $\frac14=\frac T4$.

**Passo 4 – La serie.** Ogni passo moltiplica l'area aggiunta per $\frac14$:
$$
T\Big(1+\frac14+\frac1{16}+\cdots\Big)=\frac43T. ✓
$$

**Passo 5 – Il punto storico.** Archimede non scrive una serie infinita. Mostra che, se l'area fosse maggiore di $\frac43T$, un numero finito di passi la supererebbe con figure inscritte (contraddizione); se fosse minore, la differenza $\frac43T-(\text{somma parziale})=\frac13\cdot\frac{T}{4^n}$ diventerebbe più piccola di qualunque quantità data.

</details>

---

### Esercizio 3 ⭐⭐ La formula di Cardano

Risolvi $x^3+6x=20$ con il metodo di del Ferro e Tartaglia, ponendo $x=u-v$.

> [!PREREQ]
> [Equazioni di terzo grado](/storia-della-matematica/basi-teoria.md#_8-le-equazioni-di-terzo-e-quarto-grado).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Sostituzione.** $(u-v)^3=u^3-v^3-3uv(u-v)$, quindi
$$
x^3+3uv\,x=u^3-v^3 .
$$

**Passo 2 – Sistema.** Confrontando con $x^3+6x=20$: $uv=2$, $u^3-v^3=20$.

**Passo 3 – Risolvente quadratica.** Con $U=u^3$, $V=v^3$: $UV=8$ e $U-V=20$, quindi $U^2-20U-8=0$:
$$
U=10+\sqrt{108},\qquad V=U-20=\sqrt{108}-10 .
$$

**Passo 4 – Soluzione.**
$$
x=\sqrt[3]{\sqrt{108}+10}-\sqrt[3]{\sqrt{108}-10}.
$$
Numericamente vale $2{,}732-0{,}732=2$. Infatti $\sqrt{108}\pm10=(\sqrt3\pm1)^3$, quindi $x=(\sqrt3+1)-(\sqrt3-1)=2$, e $2^3+12=20$. ✓

</details>

---

### Esercizio 4 ⭐⭐⭐ Bombelli e il casus irreducibilis

Applica la formula a $x^3=15x+4$ e mostra come Bombelli ottiene la soluzione $x=4$.

> [!PREREQ]
> [Equazioni di terzo grado](/storia-della-matematica/basi-teoria.md#_8-le-equazioni-di-terzo-e-quarto-grado).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La formula.** Per $x^3=px+q$ con $p=15$, $q=4$, ponendo $x=u+v$ con $3uv=p$ e $u^3+v^3=q$:
$$
x=\sqrt[3]{\frac q2+\sqrt{\frac{q^2}{4}-\frac{p^3}{27}}}+\sqrt[3]{\frac q2-\sqrt{\frac{q^2}{4}-\frac{p^3}{27}}} .
$$
Qui $\frac{q^2}{4}-\frac{p^3}{27}=4-125=-121<0$.

**Passo 2 – Il problema.**
$$
x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}},
$$
mentre $x=4$ è una soluzione evidente.

**Passo 3 – L'idea di Bombelli.** Cerca $\sqrt[3]{2+11\sqrt{-1}}$ nella forma $a+b\sqrt{-1}$. Sviluppando con le regole "più di meno via più di meno fa meno":
$$
(2+\sqrt{-1})^3=8+12\sqrt{-1}-6-\sqrt{-1}=2+11\sqrt{-1}.
$$

**Passo 4 – Conclusione.**
$$
x=(2+\sqrt{-1})+(2-\sqrt{-1})=4 .
$$
Le altre due radici sono $-2\pm\sqrt3$: tutte reali, ed è proprio per questo che la formula passa per i complessi.

</details>

---

### Esercizio 5 ⭐⭐ Il problema di Basilea alla maniera di Eulero

Ricostruisci l'argomento euristico di Eulero per $\sum\frac1{n^2}=\frac{\pi^2}6$ e spiega quale passaggio non è giustificato.

> [!PREREQ]
> [Eulero](/storia-della-matematica/basi-teoria.md#_11-eulero-e-il-settecento).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Radici.** $\frac{\sin x}{x}$ vale $1$ in $0$ e si annulla esattamente in $x=\pm\pi,\pm2\pi,\dots$

**Passo 2 – Analogia con i polinomi.** Un polinomio con $p(0)=1$ e radici $r_k$ è $\prod(1-x/r_k)$. Eulero scrive per analogia
$$
\frac{\sin x}{x}=\Big(1-\frac{x^2}{\pi^2}\Big)\Big(1-\frac{x^2}{4\pi^2}\Big)\Big(1-\frac{x^2}{9\pi^2}\Big)\cdots
$$

**Passo 3 – Confronto dei coefficienti.** Il coefficiente di $x^2$ a destra è $-\frac1{\pi^2}\sum_k\frac1{k^2}$. Dalla serie di Taylor $\frac{\sin x}{x}=1-\frac{x^2}{6}+\dots$, quindi
$$
\sum_{k\ge1}\frac1{k^2}=\frac{\pi^2}{6}.
$$

**Passo 4 – La lacuna.** Una funzione intera non è determinata dai suoi zeri: ad esempio $e^x\frac{\sin x}{x}$ ha gli stessi zeri. La fattorizzazione è vera, ma richiede il **teorema di fattorizzazione di Weierstrass** (1876) e la stima della crescita di $\sin$. Eulero ne era consapevole e diede in seguito altre dimostrazioni.

> [!TIP]
> **Intuizione:** l'esempio mostra lo stile del Settecento: intuizione formale potentissima, rigore rinviato. È esattamente ciò che l'Ottocento sistemerà (mattoncino 12).

</details>

---

### Esercizio 6 ⭐ Fibonacci e il rapporto aureo

Mostra che $\frac{F_{n+1}}{F_n}$ tende a $\varphi=\frac{1+\sqrt5}{2}$, supponendo che il limite esista.

> [!PREREQ]
> [Fibonacci](/storia-della-matematica/basi-teoria.md#_7-fibonacci-e-la-tradizione-dabaco).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Ricorrenza per il rapporto.** Con $r_n=\frac{F_{n+1}}{F_n}$:
$$
r_n=\frac{F_n+F_{n-1}}{F_n}=1+\frac{1}{r_{n-1}} .
$$

**Passo 2 – Limite.** Se $r_n\to L>0$, allora $L=1+\frac1L$, cioè $L^2-L-1=0$ e $L=\frac{1+\sqrt5}{2}$.

**Passo 3 – Esistenza (per completezza).** Dalla formula di Binet $F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$ con $\abs\psi<1$, il rapporto tende a $\varphi$. Il rapporto aureo era già studiato da Euclide (VI, def. 3, "divisione in media ed estrema ragione"), ma il legame con la successione è molto più tardo (Keplero lo notò nel 1611).

</details>

---

## Parte B – Domande aperte da orale

### Esercizio 7 ⭐⭐ Perché l'incommensurabilità fu una crisi?

Spiega che cosa si scoprì, perché metteva in difficoltà la visione pitagorica, e come la matematica greca reagì.

> [!PREREQ]
> [Pitagorici](/storia-della-matematica/basi-teoria.md#_2-i-pitagorici-e-lincommensurabilità), [Euclide](/storia-della-matematica/basi-teoria.md#_3-euclide-e-gli-elementi).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

1. **La scoperta:** lato e diagonale del quadrato non hanno un sottomultiplo comune (dimostrazione per assurdo sulla parità).
2. **Perché è una crisi:** la dottrina pitagorica identificava ogni rapporto con un rapporto di interi; molte dimostrazioni sulle figure simili assumevano tacitamente la commensurabilità.
3. **La reazione:**
   - separazione tra **numero** e **grandezza**, con la geometria come linguaggio delle grandezze continue (algebra geometrica);
   - la **teoria delle proporzioni di Eudosso** (Elementi, libro V), che tratta rapporti qualsiasi confrontandoli con tutti i rapporti di interi;
   - il **metodo di esaustione** per aree e volumi.
4. **Il ponte con l'Ottocento:** la definizione di Eudosso anticipa le sezioni di Dedekind (1872).

</details>

---

### Esercizio 8 ⭐⭐ Newton e Leibniz

Confronta gli approcci di Newton e Leibniz al calcolo e spiega le conseguenze della disputa sulla priorità.

> [!PREREQ]
> [Newton, Leibniz e il calcolo](/storia-della-matematica/basi-teoria.md#_10-newton-leibniz-e-il-calcolo).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

| | Newton | Leibniz |
|---|---|---|
| Idea base | grandezze che scorrono nel tempo (flussioni) | differenze e somme infinitesime |
| Notazione | $\dot x$, poco operativa | $\mathrm dx$, $\int$: un vero algoritmo |
| Periodo | 1665–66, pubblicazione tardiva | 1672–76, pubblicazione nel 1684 |
| Motivazione | fisica, moto, serie | geometria, combinatoria, linguaggio universale |

- **Teorema fondamentale:** entrambi riconoscono che tangenti e aree sono problemi inversi. È ciò che distingue loro due dai precursori.
- **Disputa:** il rapporto della Royal Society (1712), scritto in buona parte da Newton, accusa Leibniz. Oggi si considerano scoperte indipendenti.
- **Conseguenze:** la notazione di Leibniz si impone sul continente (Bernoulli, Eulero) e la matematica inglese resta isolata fino all'inizio dell'Ottocento (la Analytical Society di Cambridge, 1812).
- **Il problema aperto:** i fondamenti (critica di Berkeley, 1734), risolti nell'Ottocento.

</details>

---

### Esercizio 9 ⭐⭐⭐ Il quinto postulato

Ricostruisci la storia del quinto postulato da Euclide a Beltrami. Perché il lavoro di Beltrami è decisivo?

> [!PREREQ]
> [Geometrie non euclidee](/storia-della-matematica/basi-teoria.md#_13-le-geometrie-non-euclidee).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

1. **Euclide:** il quinto postulato ha una formulazione meno "evidente" degli altri; Euclide lo usa solo dalla proposizione I.29 in poi.
2. **Tentativi di dimostrazione:** Proclo, matematici arabi (al-Ṭūsī, Khayyām), Wallis. Molti usano senza accorgersene un enunciato equivalente (unicità della parallela, esistenza di triangoli simili non congruenti, somma degli angoli uguale a $\pi$).
3. **Saccheri (1733):** il quadrilatero e le tre ipotesi; sviluppa la geometria dell'angolo acuto senza contraddizioni, ma la respinge per motivi non logici.
4. **La scoperta:** Gauss (non pubblica), Lobačevskij (1829), Bolyai (1832): la geometria iperbolica come teoria autonoma.
5. **Beltrami (1868):** costruisce un **modello** dentro la geometria euclidea (la pseudosfera, curvatura costante negativa). Quindi la geometria iperbolica è **coerente quanto quella euclidea**: il quinto postulato è **indipendente** dagli altri. È il primo grande risultato di indipendenza della storia, e il modello del metodo che userà la logica del Novecento.
6. **Riemann (1854) e la relatività:** la geometria dello spazio fisico diventa una questione empirica.

</details>

---

### Esercizio 10 ⭐⭐ Galois in cinque minuti

Spiega quale problema risolse Galois, con quale idea, e perché la sua opera è considerata l'inizio dell'algebra moderna.

> [!PREREQ]
> [Galois e l'algebra astratta](/storia-della-matematica/basi-teoria.md#_14-galois-e-lalgebra-astratta).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

1. **Il problema:** dopo il 1545 (Ars Magna) si cerca la formula per la quintica. Ruffini (1799) e Abel (1824) mostrano che per l'equazione **generale** non esiste. Resta aperto: quali equazioni **particolari** sono risolubili?
2. **L'idea:** a ogni equazione si associa il **gruppo** delle permutazioni delle radici che rispettano le relazioni algebriche tra esse. La risolubilità per radicali equivale a una proprietà del gruppo (essere **risolubile**).
3. **Esempi:** il gruppo generico di grado $n$ è $S_n$, non risolubile per $n\ge5$. Invece $x^5-1=0$ ha gruppo abeliano ed è risolubile.
4. **Perché è una svolta:** per la prima volta l'oggetto di studio non è l'equazione, ma una **struttura astratta** associata a essa. Il metodo (studiare un oggetto tramite le sue simmetrie) si estende a geometria (Klein, Erlangen 1872), teoria dei numeri, fisica.
5. **La vicenda personale:** morte nel duello del 1832, pubblicazione postuma di Liouville (1846), sistemazione di Jordan (1870).

</details>

---

### Esercizio 11 ⭐⭐⭐ Dal paradosso di Russell a Gödel

Racconta la crisi dei fondamenti tra il 1900 e il 1931: problemi, scuole, esito.

> [!PREREQ]
> [Cantor e la crisi dei fondamenti](/storia-della-matematica/basi-teoria.md#_15-cantor-e-la-crisi-dei-fondamenti).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

1. **Premessa:** l'aritmetizzazione dell'analisi (Dedekind, Cantor) riduce tutto agli insiemi; Frege vuole ridurre l'aritmetica alla logica.
2. **Il paradosso (1902):** l'insieme $R=\{x:x\notin x\}$ soddisfa $R\in R\iff R\notin R$. La "comprensione illimitata" è contraddittoria.
3. **Le scuole:**
   - **logicismo** (Russell–Whitehead, teoria dei tipi);
   - **formalismo** (Hilbert: assiomatizzare e dimostrare la coerenza con mezzi finitari);
   - **intuizionismo** (Brouwer: solo oggetti costruibili, niente terzo escluso sull'infinito).
4. **La soluzione pratica:** l'assiomatica di Zermelo (1908) e Fraenkel, oggi ZFC.
5. **L'esito (1931):** Gödel dimostra che una teoria coerente, effettivamente assiomatizzata e abbastanza forte ha enunciati indecidibili e non dimostra la propria coerenza. Il programma di Hilbert non può riuscire nella forma originale.
6. **Eredità:** teoria della calcolabilità (Turing, 1936), informatica teorica, risultati di indipendenza (Gödel 1938 e Cohen 1963 per l'ipotesi del continuo).

</details>

---

### Esercizio 12 ⭐⭐ La matematica italiana tra Ottocento e Novecento

Presenta tre figure della scuola italiana con un risultato tecnico ciascuna, e descrivi l'impatto del fascismo sulla comunità matematica.

> [!PREREQ]
> [La scuola matematica italiana](/storia-della-matematica/basi-teoria.md#_16-la-scuola-matematica-italiana).

<details>
<summary>👁️ Tocca per mostrare una traccia di risposta</summary>

1. **Peano:** assiomi dei naturali (1889), curva che riempie il quadrato (1890), linguaggio simbolico del *Formulario*.
2. **Castelnuovo ed Enriques:** classificazione delle superfici algebriche (ad esempio il criterio di razionalità di Castelnuovo).
3. **Levi-Civita** (con Ricci-Curbastro): calcolo differenziale assoluto (1900) e trasporto parallelo (1917), essenziali per la relatività generale.
4. **Volterra:** equazioni integrali, analisi funzionale, modello preda-predatore (1926).
5. **Fascismo:** il giuramento del 1931 (Volterra tra i pochissimi a rifiutare); le leggi razziali del 1938 (espulsione di Castelnuovo, Enriques, Levi-Civita e molti altri; emigrazione di giovani matematici). A Roma, l'università clandestina di Castelnuovo (1941–43).
6. **Collegamento con la Sapienza:** il dipartimento di matematica porta il nome di Guido Castelnuovo.

</details>
