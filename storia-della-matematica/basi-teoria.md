# 🧱 Storia della matematica – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Qui i mattoncini sono **epoche e problemi**: per ogni tappa trovi il contesto, le idee matematiche (con almeno un risultato rifatto in notazione moderna) e la domanda tipica d'esame.

## 🗺️ Percorso dei mattoncini

**Antichità**
1. [Mesopotamia ed Egitto](#_1-mesopotamia-ed-egitto)
2. [I Pitagorici e l'incommensurabilità](#_2-i-pitagorici-e-lincommensurabilità)
3. [Euclide e gli Elementi](#_3-euclide-e-gli-elementi)
4. [Archimede e il metodo di esaustione](#_4-archimede-e-il-metodo-di-esaustione)
5. [Apollonio e Diofanto](#_5-apollonio-e-diofanto)

**Medioevo e Rinascimento**
6. [La matematica indiana e araba](#_6-la-matematica-indiana-e-araba)
7. [Fibonacci e la tradizione d'abaco](#_7-fibonacci-e-la-tradizione-dabaco)
8. [Le equazioni di terzo e quarto grado](#_8-le-equazioni-di-terzo-e-quarto-grado)

**Età moderna**
9. [Viète, Cartesio, Fermat](#_9-viète-cartesio-fermat)
10. [Newton, Leibniz e il calcolo](#_10-newton-leibniz-e-il-calcolo)
11. [Eulero e il Settecento](#_11-eulero-e-il-settecento)

**Ottocento e Novecento**
12. [Il rigore in analisi](#_12-il-rigore-in-analisi)
13. [Le geometrie non euclidee](#_13-le-geometrie-non-euclidee)
14. [Galois e l'algebra astratta](#_14-galois-e-lalgebra-astratta)
15. [Cantor e la crisi dei fondamenti](#_15-cantor-e-la-crisi-dei-fondamenti)
16. [La scuola matematica italiana](#_16-la-scuola-matematica-italiana)

> [!TIP]
> **Come usare questa pagina:** all'orale si chiede quasi sempre di **collegare** un risultato al suo contesto e alla matematica che è venuta dopo. Per ogni mattoncino prova a rispondere a tre domande: *che problema si voleva risolvere? che strumenti mancavano? che cosa è cambiato dopo?*

> [!NOTE]
> Le date antiche sono spesso approssimative: si indicano con "circa" (c.). Quando una notizia è una leggenda tramandata, lo si dice esplicitamente.

---

## 1. Mesopotamia ed Egitto

> [!PREREQ]
> Nessuno.

**Mesopotamia (dal III millennio a.C.).** Le fonti sono migliaia di **tavolette d'argilla** in scrittura cuneiforme, quasi tutte del periodo paleo-babilonese (c. 2000–1600 a.C.).
- **Sistema sessagesimale posizionale** (base 60), senza zero e senza "virgola": il valore si deduceva dal contesto. Ne restano i nostri 60 minuti e 360 gradi.
- **Tavoletta YBC 7289** (Yale): un quadrato con la diagonale e il valore $1;24,51,10$, cioè
$$
1+\frac{24}{60}+\frac{51}{60^2}+\frac{10}{60^3}\approx1{,}41421296,
$$
un'approssimazione di $\sqrt2$ corretta a circa sei cifre decimali.
- **Plimpton 322** (c. 1800 a.C., Columbia University): una tabella collegata a terne pitagoriche, come $(119,120,169)$. Mostra che la "relazione di Pitagora" era nota oltre mille anni prima di Pitagora, come regola di calcolo.
- Risoluzione di problemi equivalenti a **equazioni di secondo grado** con procedimenti di "completamento del quadrato", espressi come ricette numeriche.

**Egitto.** Le fonti principali sono il **papiro di Rhind** (copiato dallo scriba Ahmes, c. 1650 a.C., da un testo più antico) e il **papiro di Mosca**.
- **Frazioni unitarie:** ogni frazione si scriveva come somma di frazioni $\frac1n$ distinte (più $\frac23$). Il papiro di Rhind apre con la tabella di $\frac2n$ per $n$ dispari fino a $101$.
- **Area del cerchio** (Rhind, problema 50): un cerchio di diametro $9$ ha la stessa area di un quadrato di lato $8$, cioè implicitamente $\pi\approx\big(\frac{16}{9}\big)^2\approx3{,}16$.
- **Tronco di piramide** (Mosca, problema 14): il volume corretto $V=\frac h3(a^2+ab+b^2)$.

> [!TIP]
> **Intuizione:** è una matematica di **procedure** risolte su esempi numerici, senza enunciati generali né dimostrazioni. La svolta greca sarà proprio la dimostrazione.

---

## 2. I Pitagorici e l'incommensurabilità

> [!PREREQ]
> [Mattoncino 1](#_1-mesopotamia-ed-egitto).

**Talete** (c. 624–546 a.C.) e **Pitagora** (c. 570–495 a.C.) sono figure semileggendarie: le attribuzioni vengono da fonti molto posteriori. La scuola pitagorica, a Crotone, legava matematica, musica e filosofia: "tutto è numero" (intero o rapporto di interi). Le consonanze musicali corrispondono a rapporti semplici di lunghezze di corde ($2:1$ ottava, $3:2$ quinta, $4:3$ quarta).

**La scoperta dell'incommensurabilità** (V secolo a.C.). Due grandezze sono commensurabili se hanno un sottomultiplo comune. Lato e diagonale del quadrato **non** lo sono.

> [!THM]
> $\sqrt2$ non è razionale.

**Dimostrazione (quella riportata da Aristotele).** Se $\sqrt2=\frac pq$ con la frazione ridotta, allora $p^2=2q^2$, quindi $p$ è pari: $p=2r$. Allora $4r^2=2q^2$, cioè $q^2=2r^2$, e anche $q$ è pari. Contraddizione con la frazione ridotta. $\square$

La leggenda vuole che **Ippaso di Metaponto** fosse punito per aver divulgato la scoperta: non ci sono prove storiche.

**Conseguenze.** La scoperta separò **numeri** (discreti) e **grandezze** (continue). La geometria greca diventò lo strumento per trattare le grandezze, e l'algebra rimase "geometrica" per secoli. La teoria delle proporzioni di **Eudosso** (mattoncino 3) fu la risposta rigorosa.

> [!WARNING]
> **Attenzione:** non confondere il teorema di Pitagora come **fatto noto** (già babilonese) con la sua **dimostrazione** (greca; quella più antica che possediamo è in Euclide, I.47).

---

## 3. Euclide e gli Elementi

> [!PREREQ]
> [Mattoncino 2](#_2-i-pitagorici-e-lincommensurabilità).

**Euclide** lavorò ad Alessandria intorno al 300 a.C. Gli **Elementi** (13 libri) raccolgono e sistemano la matematica greca precedente. Sono il testo matematico più copiato, tradotto e studiato della storia.

**Struttura assiomatico-deduttiva.** Definizioni, **postulati** (assunzioni geometriche) e **nozioni comuni** (assunzioni generali), poi proposizioni dimostrate una dopo l'altra. Il **quinto postulato** (delle parallele) è enunciato in modo più complesso degli altri:

> se una retta incontrando altre due forma dalla stessa parte angoli interni con somma minore di due retti, le due rette, prolungate, si incontrano da quella parte.

| Libri | Contenuto |
|---|---|
| I–IV | geometria piana; I.47 è il teorema di Pitagora |
| V | teoria delle proporzioni di Eudosso |
| VI | similitudini |
| VII–IX | aritmetica: algoritmo euclideo, numeri primi |
| X | grandezze incommensurabili |
| XI–XIII | geometria solida; esaustione; i cinque poliedri regolari |

**Tre risultati da saper rifare.**
- **Algoritmo euclideo** (VII.1–2): $\gcd(a,b)=\gcd(b,a\bmod b)$.
- **Infinità dei primi** (IX.20): dati i primi $p_1,\dots,p_n$, il numero $p_1\cdots p_n+1$ ha un fattore primo che non è tra questi.
- **Teoria di Eudosso** (V, def. 5): $a:b=c:d$ se per ogni coppia di interi $m,n$
$$
ma>nb\iff mc>nd,\quad ma=nb\iff mc=nd,\quad ma<nb\iff mc<nd .
$$

> [!TIP]
> **Intuizione:** la definizione di Eudosso confronta due rapporti attraverso **tutti** i razionali $\frac nm$: è sostanzialmente la definizione dei numeri reali tramite le **sezioni di Dedekind** (1872, mattoncino 12), con oltre duemila anni di anticipo.

---

## 4. Archimede e il metodo di esaustione

> [!PREREQ]
> [Mattoncino 3](#_3-euclide-e-gli-elementi); limiti e integrali: [Analisi II](/analisi-2/README.md).

**Archimede di Siracusa** (c. 287–212 a.C.) è il più grande matematico dell'antichità. Morì durante il sacco romano di Siracusa.

**Il metodo di esaustione** (attribuito a Eudosso) dimostra uguaglianze tra aree o volumi con una **doppia riduzione all'assurdo**: si mostra che la grandezza non può essere né maggiore né minore del valore proposto, approssimandola con figure inscritte e circoscritte. È un argomento rigoroso che evita il concetto di limite.

**Risultati principali.**
- **Misura del cerchio:** con poligoni di 96 lati,
$$
3+\frac{10}{71}<\pi<3+\frac17 .
$$
- **Sulla sfera e il cilindro:** la sfera ha volume e superficie pari a $\frac23$ di quelli del cilindro circoscritto. Archimede volle questa figura sulla propria tomba, che Cicerone dice di aver ritrovato nel 75 a.C.
- **Quadratura della parabola:** il segmento parabolico è $\frac43$ del triangolo inscritto con la stessa base e lo stesso vertice.

**🎬 In movimento.** Il procedimento di Archimede per $\pi$: partendo dall'esagono e raddoppiando i lati fino a $96$, i semiperimetri dei poligoni inscritti e circoscritti stringono $\pi$ tra $n\sin\frac{\pi}{n}$ e $n\tan\frac{\pi}{n}$.

<div class="anim" id="anim-esaustione" data-anim="esaustione">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

**La quadratura della parabola in notazione moderna.** Al primo passo c'è il triangolo $T$. Al passo successivo si aggiungono due triangoli nei segmenti rimasti, di area totale $\frac T4$, poi quattro di area totale $\frac{T}{16}$, e così via. L'area è
$$
T\Big(1+\frac14+\frac1{4^2}+\cdots\Big)=\frac43T .
$$
Archimede non somma una serie infinita: dimostra per esaustione che l'area non può essere né maggiore né minore di $\frac43T$.

**Il Metodo.** In un'opera ritrovata nel 1906 da J. L. Heiberg in un **palinsesto** (un libro di preghiere scritto sopra un testo raschiato), Archimede spiega come aveva **scoperto** questi risultati: tagliando le figure in infinite "fette" e bilanciandole su una leva immaginaria. Era un procedimento euristico, poi dimostrato con l'esaustione.

> [!TIP]
> **Intuizione:** nel *Metodo* c'è l'idea degli **indivisibili** che Cavalieri riprenderà nel 1635, e quindi un antenato del calcolo integrale.

---

## 5. Apollonio e Diofanto

> [!PREREQ]
> [Mattoncino 3](#_3-euclide-e-gli-elementi); coniche: [Geometria I – Coniche](/geometria-1/basi-teoria.md#_11-coniche).

**Apollonio di Perga** (c. 262–190 a.C.), le *Coniche* in 8 libri: ne restano 7 (i libri V–VII solo in traduzione araba). Ottiene tutte le coniche come sezioni di **un solo** cono a due falde, variando l'inclinazione del piano, e introduce i nomi **ellisse**, **parabola**, **iperbole**. Le proprietà sono espresse con relazioni tra aree, l'equivalente geometrico delle nostre equazioni: ad esempio la parabola soddisfa $y^2=px$, con "parabola" che significa "applicazione esatta" dell'area.

**Diofanto di Alessandria** (probabilmente III secolo d.C.), l'*Arithmetica* in 13 libri: 6 sopravvissuti in greco, altri 4 ritrovati in arabo negli anni '70 del Novecento.
- Problemi di soluzioni **razionali** di equazioni polinomiali, risolti con abili sostituzioni.
- Una notazione **sincopata**: abbreviazioni per l'incognita e le sue potenze. È un passo verso il simbolismo algebrico.

**Il margine di Fermat.** Verso il 1637, a margine della sua copia dell'*Arithmetica* (edizione di Bachet, 1621), accanto al problema II.8 ("dividere un quadrato in due quadrati"), Fermat annotò che $x^n+y^n=z^n$ non ha soluzioni intere positive per $n\ge3$, e che il margine era troppo stretto per la "dimostrazione meravigliosa". L'**ultimo teorema di Fermat** fu dimostrato da Andrew Wiles (con un contributo di Richard Taylor) nel 1994, con tecniche di curve ellittiche e forme modulari.

---

## 6. La matematica indiana e araba

> [!PREREQ]
> [Mattoncini 3](#_3-euclide-e-gli-elementi) e [5](#_5-apollonio-e-diofanto).

**India.**
- **Notazione posizionale decimale con lo zero**: si afferma tra il V e il VII secolo. Le nostre cifre "arabe" sono in realtà indiane.
- **Brahmagupta**, nel *Brāhmasphuṭasiddhānta* (628), dà regole esplicite per operare con lo zero e con i numeri negativi ("debiti").
- La scuola del **Kerala** (Mādhava, XIV secolo) trovò sviluppi in serie di $\sin$, $\cos$ e $\arctan$, compresa la serie per $\frac\pi4$, circa tre secoli prima che fossero riscoperti in Europa.

**Mondo islamico.** A Baghdad, nella **Casa della Sapienza** (IX secolo), si traducono e commentano le opere greche e indiane.
- **Muḥammad ibn Mūsā al-Khwārizmī** (c. 780–850) scrive verso l'820 un trattato di **al-jabr wa'l-muqābala**: "completamento" (portare i termini sottratti dall'altra parte) e "bilanciamento" (semplificare termini uguali). Da *al-jabr* viene **algebra**, dalla traduzione latina del suo nome (*Algoritmi de numero Indorum*) viene **algoritmo**.
- Le equazioni di secondo grado sono classificate in sei tipi (non si usano coefficienti negativi né lo zero come coefficiente) e risolte con giustificazioni geometriche.
- **ʿUmar Khayyām** (1048–1131) risolve geometricamente le equazioni di **terzo grado** intersecando coniche.

> [!TIP]
> **Intuizione:** l'algebra di al-Khwārizmī è **retorica**: tutto è scritto a parole, anche le equazioni. Il passaggio all'algebra simbolica richiederà altri sette secoli (mattoncino 9).

---

## 7. Fibonacci e la tradizione d'abaco

> [!PREREQ]
> [Mattoncino 6](#_6-la-matematica-indiana-e-araba).

**Leonardo Pisano, detto Fibonacci** (c. 1170–1240), figlio di un mercante pisano, impara la matematica araba a Bugia (oggi in Algeria). Nel **Liber abaci** (1202, seconda edizione 1228) introduce in Europa le cifre indo-arabe e il calcolo posizionale, con applicazioni al commercio: cambi, interessi, società.

**Il problema dei conigli.** Una coppia di conigli genera ogni mese una nuova coppia a partire dal secondo mese di vita. Il numero di coppie segue
$$
F_{n+1}=F_n+F_{n-1},\qquad F_1=F_2=1,
$$
cioè $1,1,2,3,5,8,13,\dots$ La formula chiusa (di Binet, 1843) è
$$
F_n=\frac{\varphi^n-\psi^n}{\sqrt5},\qquad\varphi=\frac{1+\sqrt5}{2},\quad\psi=\frac{1-\sqrt5}{2}.
$$

**Le scuole d'abaco** (XIII–XVI secolo) insegnano aritmetica pratica ai figli dei mercanti, soprattutto in Toscana. Ne nasce una tradizione di **maestri d'abaco** che coltivano anche l'algebra, ed è da questo ambiente che arriverà la soluzione dell'equazione cubica.

**Luca Pacioli**, *Summa de arithmetica, geometria, proportioni et proportionalita* (Venezia, 1494): una delle prime opere matematiche stampate, che contiene anche la prima esposizione a stampa della **partita doppia**. Pacioli vi scriveva che l'equazione cubica generale era impossibile "come la quadratura del cerchio".

---

## 8. Le equazioni di terzo e quarto grado

> [!PREREQ]
> [Mattoncino 7](#_7-fibonacci-e-la-tradizione-dabaco); numeri complessi.

**La storia, una delle più romanzesche della matematica.**
- **Scipione del Ferro** (Bologna) risolve verso il 1515 il caso $x^3+px=q$, ma non pubblica e confida il metodo all'allievo Antonio Maria Fior.
- Nel **1535** Fior sfida **Niccolò Tartaglia** a una disfida pubblica; Tartaglia trova da solo il metodo e vince.
- Nel **1539** Tartaglia confida la regola, in versi, a **Gerolamo Cardano**, che promette di non pubblicarla.
- Cardano e il suo allievo **Lodovico Ferrari** trovano nel 1543 le carte di del Ferro, che precedono Tartaglia. Cardano si sente sciolto dalla promessa e pubblica tutto nell'**Ars Magna** (1545), con Ferrari che risolve anche la **quartica**. Ne segue una lunga polemica, culminata nella disfida Ferrari–Tartaglia di Milano (1548).

**La formula.** Per $x^3+px=q$, cercando $x=u-v$ con $3uv=p$ e $u^3-v^3=q$:
$$
x=\sqrt[3]{\frac q2+\sqrt{\frac{q^2}{4}+\frac{p^3}{27}}}-\sqrt[3]{-\frac q2+\sqrt{\frac{q^2}{4}+\frac{p^3}{27}}} .
$$
Esempio di Cardano: $x^3+6x=20$ dà $x=\sqrt[3]{\sqrt{108}+10}-\sqrt[3]{\sqrt{108}-10}=2$.

**Il casus irreducibilis e Bombelli.** Per $x^3=15x+4$, che ha la soluzione evidente $x=4$, la formula dà
$$
x=\sqrt[3]{2+\sqrt{-121}}+\sqrt[3]{2-\sqrt{-121}} .
$$
**Rafael Bombelli**, nell'*Algebra* (1572), ha l'idea di operare con queste radici "sofistiche" con regole precise ("più di meno" e "meno di meno", i nostri $+i$ e $-i$). Osserva che $(2\pm\sqrt{-1})^3=2\pm\sqrt{-121}$, quindi
$$
x=(2+\sqrt{-1})+(2-\sqrt{-1})=4 .
$$
È la nascita dei **numeri complessi**: non per risolvere $x^2+1=0$ (bastava dire "impossibile"), ma perché servivano per arrivare a soluzioni **reali**.

> [!TIP]
> **Intuizione:** il casus irreducibilis si presenta esattamente quando la cubica ha **tre** radici reali distinte. Si dimostra (Hölder, 1891) che in quel caso è impossibile esprimere le radici con radicali reali: i complessi sono inevitabili.

---

## 9. Viète, Cartesio, Fermat

> [!PREREQ]
> [Mattoncini 5](#_5-apollonio-e-diofanto) e [8](#_8-le-equazioni-di-terzo-e-quarto-grado).

**François Viète**, *In artem analyticem isagoge* (1591): usa **lettere** sia per le incognite (vocali) sia per i parametri noti (consonanti). Per la prima volta si può scrivere e studiare un'equazione **generale**, non solo esempi numerici. Trova anche le relazioni tra coefficienti e radici.

**René Descartes**, *La Géométrie* (1637), appendice al *Discours de la méthode*.
- I problemi geometrici si traducono in equazioni e viceversa: ogni curva "geometrica" ha un'equazione e la sua classe dipende dal grado.
- Introduce la notazione moderna: $x,y,z$ per le incognite, $a,b,c$ per i parametri, gli esponenti $x^2,x^3$.
- Supera l'**omogeneità** greca: $x^2$ non è più obbligatoriamente un'area, ma un segmento (fissata un'unità).

**Pierre de Fermat**, magistrato a Tolosa, matematico "dilettante".
- *Ad locos planos et solidos isagoge* (circolato verso il 1636, pubblicato nel 1679): la geometria analitica, in modo indipendente da Cartesio, con le equazioni di rette e coniche.
- **Metodo dei massimi e minimi** (adaequalitas): confronta $f(x)$ con $f(x+e)$, divide per $e$ e poi pone $e=0$. È la nostra condizione $f'(x)=0$.
- **Teoria dei numeri:** il **piccolo teorema** ($a^p\equiv a\pmod p$, 1640), i primi della forma $x^2+y^2$, l'ultimo teorema.
- Con **Pascal** (1654) fonda il calcolo delle probabilità, risolvendo il "problema delle parti" di un gioco interrotto.

---

## 10. Newton, Leibniz e il calcolo

> [!PREREQ]
> [Mattoncini 4](#_4-archimede-e-il-metodo-di-esaustione) e [9](#_9-viète-cartesio-fermat).

**I precursori (prima metà del Seicento).** **Bonaventura Cavalieri**, *Geometria indivisibilibus* (1635): una figura è la "somma" delle sue sezioni; il **principio di Cavalieri** confronta volumi con sezioni di area uguale. Poi Torricelli, Roberval, Wallis, Barrow: tangenti, aree, serie, ognuno con metodi specifici.

**Isaac Newton** (1643–1727). Negli **anni 1665–66**, con l'università di Cambridge chiusa per la peste, sviluppa:
- il **metodo delle flussioni**: una quantità variabile nel tempo ("fluente" $x$) ha una velocità ("flussione" $\dot x$);
- la **serie binomiale** per esponenti frazionari;
- il **teorema fondamentale**: calcolo delle aree e delle tangenti sono operazioni inverse.

Il *De analysi* (1669) circola manoscritto. I **Principia** (1687) fondano la meccanica e la gravitazione, ma sono scritti quasi tutti in linguaggio geometrico.

**Gottfried Wilhelm Leibniz** (1646–1716). A Parigi, tra il 1672 e il 1676, sviluppa il calcolo con un'attenzione speciale alla **notazione**: nel 1675 introduce $\int$ (una "S" allungata per *summa*) e $\mathrm dx$. Pubblica la *Nova methodus pro maximis et minimis* nel 1684 sugli *Acta Eruditorum*. Le regole di derivazione diventano un **algoritmo**: ad esempio $\mathrm d(xy)=x\,\mathrm dy+y\,\mathrm dx$.

**La disputa sulla priorità.** Newton aveva i risultati prima, Leibniz pubblicò prima. Nel 1712 la Royal Society, di cui Newton era presidente, nominò una commissione che accusò Leibniz di plagio (il rapporto, *Commercium epistolicum*, fu in buona parte scritto dallo stesso Newton). Oggi si riconosce che le scoperte furono **indipendenti**. La polemica ebbe un costo: la matematica inglese, fedele alle notazioni di Newton, rimase isolata per circa un secolo.

> [!TIP]
> **Intuizione:** il calcolo funzionava benissimo, ma i suoi fondamenti erano oscuri. Il vescovo Berkeley (*The Analyst*, 1734) derise gli infinitesimi come "fantasmi di quantità defunte". La risposta rigorosa arriverà solo nell'Ottocento (mattoncino 12).

---

## 11. Eulero e il Settecento

> [!PREREQ]
> [Mattoncino 10](#_10-newton-leibniz-e-il-calcolo).

**Leonhard Euler** (1707–1783), allievo di Johann Bernoulli a Basilea, lavora all'Accademia di San Pietroburgo e a Berlino. Pubblica più di qualunque altro matematico della storia, anche dopo essere diventato quasi cieco.

**Contributi da saper citare.**
- **Problema di Basilea** (1734–35):
$$
\sum_{n\ge1}\frac{1}{n^2}=\frac{\pi^2}{6}.
$$
L'argomento originale tratta $\frac{\sin x}{x}$ come un "polinomio infinito" con radici $\pm k\pi$: $\frac{\sin x}{x}=\prod_k\big(1-\frac{x^2}{k^2\pi^2}\big)$. Confrontando il coefficiente di $x^2$ con lo sviluppo $1-\frac{x^2}{6}+\dots$ si ottiene il risultato. Il passaggio fu reso rigoroso solo più tardi (prodotto di Weierstrass).
- **I ponti di Königsberg** (1736): nasce la teoria dei grafi e, in germe, la topologia.
- **Introductio in analysin infinitorum** (1748): la funzione come oggetto centrale dell'analisi, e la formula
$$
e^{ix}=\cos x+i\sin x,\qquad\text{quindi}\quad e^{i\pi}+1=0 .
$$
- **Notazione:** diffonde $f(x)$, $e$, $\pi$ (introdotto da W. Jones nel 1706), $i$, $\sum$.
- Formula $V-S+F=2$ per i poliedri convessi, funzione $\varphi$ e generalizzazione del piccolo teorema di Fermat, calcolo delle variazioni, meccanica dei fluidi.

**Gli altri protagonisti.** La famiglia **Bernoulli** (calcolo delle probabilità con la legge dei grandi numeri di Jakob, 1713; la brachistocrona); **d'Alembert** (equazione delle onde, 1747); **Joseph-Louis Lagrange**, nato a Torino nel 1736, che nella *Mécanique analytique* (1788) riformula la meccanica senza figure, solo con l'analisi; **Laplace** (meccanica celeste e probabilità).

---

## 12. Il rigore in analisi

> [!PREREQ]
> [Mattoncino 10](#_10-newton-leibniz-e-il-calcolo); [Analisi reale – Riemann e Lebesgue](/analisi-reale/basi-teoria.md#_8-riemann-e-lebesgue).

Nel Settecento il calcolo è usato con grande successo ma senza definizioni precise. Nell'Ottocento i problemi aperti (serie di Fourier, funzioni "patologiche") costringono a rifondarlo.

- **Bernard Bolzano** (1817): dimostra il teorema dei valori intermedi con una definizione moderna di continuità. Rimane poco conosciuto.
- **Augustin-Louis Cauchy**, *Cours d'analyse* (1821): definisce limite, continuità, convergenza delle serie, integrale come limite di somme. È il primo grande trattato di analisi rigorosa, anche se contiene un errore celebre (una serie di funzioni continue avrebbe somma continua: manca la convergenza **uniforme**).
- **Bernhard Riemann** (1854): l'integrale di Riemann, nella tesi di abilitazione sulle serie trigonometriche.
- **Karl Weierstrass** (Berlino): il linguaggio **$\varepsilon$-$\delta$**, la convergenza uniforme, e nel 1872 una funzione **continua ovunque e derivabile in nessun punto**:
$$
W(x)=\sum_{n\ge0}a^n\cos(b^n\pi x),
$$
con $0<a<1$, $b$ intero dispari e $ab>1+\frac{3\pi}{2}$.
- **La costruzione dei reali** (1872): **Dedekind** con le sezioni (*Stetigkeit und irrationale Zahlen*), **Cantor** con le successioni di Cauchy. L'analisi poggia finalmente sui numeri razionali, e quindi sugli interi: è l'**aritmetizzazione dell'analisi**.
- **Henri Lebesgue** (1902): l'integrale di Lebesgue risolve i problemi di passaggio al limite sotto il segno di integrale.

> [!WARNING]
> **Attenzione:** a lezione si dice "definizione di Cauchy" per il limite con $\varepsilon$-$\delta$, ma Cauchy ragionava ancora con quantità che "tendono" a zero. La formulazione puramente statica con i quantificatori è di Weierstrass e della sua scuola.

---

## 13. Le geometrie non euclidee

> [!PREREQ]
> [Euclide](#_3-euclide-e-gli-elementi); [Geometria II – Curvatura di Gauss](/geometria-2/basi-teoria.md#_17-superfici-e-curvatura-di-gauss).

**Il problema del quinto postulato.** Per duemila anni si cercò di dimostrarlo dagli altri quattro. Molti tentativi lo sostituivano inconsapevolmente con un enunciato equivalente, ad esempio quello di Playfair: *per un punto esterno a una retta passa una sola parallela*.

**Girolamo Saccheri**, gesuita, *Euclides ab omni naevo vindicatus* (1733): studia un quadrilatero con due lati uguali perpendicolari alla base e considera tre ipotesi sugli angoli in alto (retti, ottusi, acuti). Esclude l'ottuso; per l'acuto ricava molti teoremi "strani" senza trovare una contraddizione vera, e conclude in modo forzato che l'ipotesi "ripugna alla natura della retta". Senza saperlo, aveva sviluppato la geometria iperbolica.

**La scoperta (1820–1830).**
- **Gauss** era convinto della coerenza di una geometria non euclidea, ma non pubblicò.
- **Nikolaj Lobačevskij** (Kazan', 1829) e **János Bolyai** (*Appendix*, 1832) sviluppano indipendentemente la **geometria iperbolica**: per un punto passano infinite parallele, la somma degli angoli di un triangolo è minore di $\pi$, e il difetto è proporzionale all'area.

**La coerenza: i modelli.**
- **Eugenio Beltrami**, *Saggio di interpretazione della geometria non-euclidea* (1868): sulla **pseudosfera**, una superficie di curvatura costante negativa, la geometria delle geodetiche è (localmente) quella di Lobačevskij. Se la geometria euclidea è coerente, lo è anche quella iperbolica.
- **Klein** (1871) e **Poincaré** (anni '80) danno modelli del piano iperbolico nel disco.
- **Riemann** (1854, *Sulle ipotesi che stanno alla base della geometria*) generalizza: geometrie di curvatura variabile in dimensione qualsiasi. Sono la cornice della relatività generale (1915).

> [!TIP]
> **Intuizione:** la lezione fu epistemologica. Gli assiomi non sono "verità evidenti" ma **ipotesi**, e la geometria fisica dello spazio è una questione empirica. Da qui nasce l'assiomatica moderna di Hilbert (1899).

---

## 14. Galois e l'algebra astratta

> [!PREREQ]
> [Mattoncino 8](#_8-le-equazioni-di-terzo-e-quarto-grado); gruppi: [Algebra I – Gruppi e sottogruppi](/algebra-1/basi-teoria.md#_4-gruppi-e-sottogruppi), [teorema fondamentale di Galois](rif:algebra-1/teorema-fondamentale).

**Il problema della quintica.** Dopo il 1545 si cercò per quasi tre secoli una formula per radicali per il quinto grado. **Lagrange** (1770–71) capì che il successo per i gradi $\le4$ dipendeva da come le funzioni delle radici si comportano sotto **permutazione**.

- **Paolo Ruffini** (1799) e **Niels Henrik Abel** (1824) dimostrano che non esiste una formula per radicali per l'equazione **generale** di grado $5$ (la prova di Ruffini aveva una lacuna, colmata da Abel).

**Évariste Galois** (1811–1832) risponde alla domanda più profonda: **quali** equazioni sono risolubili per radicali? Associa a ogni equazione il **gruppo** delle permutazioni delle radici che conservano tutte le relazioni algebriche tra esse.

> [!THM]
> **Criterio di Galois** (in termini moderni). Un'equazione polinomiale su $\Q$ è risolubile per radicali se e solo se il suo gruppo di Galois è **risolubile**.

Il gruppo dell'equazione generale di grado $n$ è $S_n$, che non è risolubile per $n\ge5$ (perché $A_5$ è semplice e non abeliano): si ritrova Abel–Ruffini.

Galois muore a vent'anni per le ferite di un duello, nel maggio 1832. La notte prima scrive all'amico Chevalier una lettera che riassume le sue idee. I suoi lavori, respinti o persi dall'Accademia, sono pubblicati da **Liouville** nel 1846. **Camille Jordan** (*Traité des substitutions*, 1870) ne fa una teoria sistematica.

**Verso l'algebra astratta.** Cayley definisce i gruppi astratti (1854); Klein, nel **programma di Erlangen** (1872), classifica le geometrie tramite i loro gruppi di trasformazioni; Dedekind introduce ideali e campi; **Emmy Noether** e la sua scuola (anni '20) danno all'algebra la forma assiomatica di oggi, e van der Waerden la codifica nel *Moderne Algebra* (1930–31).

---

## 15. Cantor e la crisi dei fondamenti

> [!PREREQ]
> [Mattoncino 12](#_12-il-rigore-in-analisi); [Logica matematica](/logica-matematica/basi-teoria.md#_13-insiemi-ordinali-e-cardinali).

**Georg Cantor** (1845–1918).
- **1874:** i numeri reali **non** sono numerabili, mentre gli algebrici lo sono. Quindi esistono numeri trascendenti, anzi "quasi tutti" lo sono.
- **1891:** l'**argomento diagonale** e il teorema $\abs A<\abs{\mathcal P(A)}$: esistono infiniti di grandezze diverse, senza fine.
- Ordinali transfiniti, cardinali, l'**ipotesi del continuo**.

L'accoglienza fu divisa: Kronecker si oppose duramente ("Dio ha creato gli interi, tutto il resto è opera dell'uomo"), Hilbert la difese ("nessuno ci caccerà dal paradiso che Cantor ha creato per noi").

**I paradossi.** **Bertrand Russell** scrive nel 1902 a **Frege**, che stava completando la fondazione logica dell'aritmetica: l'insieme di tutti gli insiemi che non appartengono a sé stessi porta a contraddizione. Frege riconosce che il suo sistema crolla.

**Tre risposte.**
- **Assiomatica degli insiemi:** Zermelo (1908), poi Fraenkel: ZF, con regole che impediscono le collezioni "troppo grandi".
- **Logicismo:** Russell e Whitehead, *Principia Mathematica* (1910–13), con la teoria dei tipi.
- **Intuizionismo:** **Brouwer** rifiuta il terzo escluso per gli insiemi infiniti e le dimostrazioni di esistenza non costruttive.

**Hilbert.** Al Congresso di Parigi del **1900** presenta **23 problemi** che orientano la ricerca del secolo (il primo è l'ipotesi del continuo, il secondo la coerenza dell'aritmetica). Con i *Grundlagen der Geometrie* (1899) dà un'assiomatizzazione completa della geometria. Negli anni '20 il **programma di Hilbert** vuole formalizzare la matematica e dimostrarne la coerenza con mezzi finitari.

**Gödel (1931).** I teoremi di incompletezza mostrano che questo programma non può riuscire nella forma originale: ogni teoria coerente, abbastanza forte e assiomatizzabile in modo effettivo ha enunciati indecidibili e non può dimostrare la propria coerenza. Sulla stessa scia **Turing** (1936) definisce la calcolabilità e dimostra l'indecidibilità del problema dell'arresto.

**Il Novecento strutturale.** Il gruppo **Bourbaki** (dal 1935) riscrive la matematica a partire dagli insiemi e dalle strutture (algebriche, d'ordine, topologiche), con grande influenza sull'insegnamento.

---

## 16. La scuola matematica italiana

> [!PREREQ]
> [Mattoncini 12](#_12-il-rigore-in-analisi)–[15](#_15-cantor-e-la-crisi-dei-fondamenti).

Dopo l'Unità d'Italia, tra il 1860 e il 1938, la matematica italiana raggiunge un livello di eccellenza internazionale.

**Risorgimento e geometria.** **Luigi Cremona** (geometria proiettiva e trasformazioni birazionali), **Enrico Betti** (topologia: i numeri di Betti), **Francesco Brioschi**, **Eugenio Beltrami** (il modello della geometria iperbolica, mattoncino 13).

**Giuseppe Peano** (1858–1932), Torino.
- *Arithmetices principia, nova methodo exposita* (1889): gli **assiomi di Peano** per i numeri naturali, scritti in un linguaggio simbolico.
- La **curva di Peano** (1890): una curva continua che riempie un quadrato, che mise in crisi la nozione intuitiva di dimensione.
- Il *Formulario mathematico* (1895–1908): il tentativo di scrivere tutta la matematica in simboli. Molti simboli di logica e insiemistica (ad esempio $\in$) vengono da lui.

**La scuola di geometria algebrica.** **Guido Castelnuovo**, **Federigo Enriques** e **Francesco Severi** sviluppano la **classificazione delle superfici algebriche**, con metodi geometrici di straordinaria intuizione. Alcune dimostrazioni non erano rigorose, e la scuola di Zariski e Weil (anni '40) ne riscrisse i fondamenti.

**Analisi e fisica matematica.** **Vito Volterra** (Roma): equazioni integrali, i primi passi dell'analisi funzionale ("funzioni di linee"), e il modello preda-predatore di **Lotka–Volterra** (1926). **Gregorio Ricci-Curbastro** e **Tullio Levi-Civita** creano il **calcolo differenziale assoluto** (calcolo tensoriale, 1900), lo strumento con cui Einstein formula la relatività generale.

**La frattura.**
- Nel **1931** il regime fascista impone ai professori universitari un giuramento di fedeltà. Solo una dozzina rifiuta, tra cui **Volterra**, che perde la cattedra.
- Le **leggi razziali del 1938** espellono dall'università i docenti ebrei, tra cui **Castelnuovo**, **Enriques** e **Levi-Civita**. A Roma Castelnuovo organizza tra il 1941 e il 1943 corsi universitari clandestini per gli studenti ebrei esclusi.

Il dipartimento di matematica della Sapienza è oggi intitolato a **Guido Castelnuovo**.

> [!TIP]
> **Intuizione:** all'orale è un argomento in cui si valuta la capacità di collegare la matematica alla storia civile. Ricorda almeno un risultato tecnico per ogni nome (assiomi di Peano, classificazione delle superfici, Lotka–Volterra, calcolo tensoriale).
