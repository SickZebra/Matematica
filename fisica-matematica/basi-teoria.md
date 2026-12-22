# 🧱 Fisica matematica – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Meccanica hamiltoniana**
1. [Richiami di meccanica lagrangiana](#_1-richiami-di-meccanica-lagrangiana)
2. [Principio di Hamilton](#_2-principio-di-hamilton)
3. [Trasformata di Legendre](#_3-trasformata-di-legendre)
4. [Equazioni di Hamilton](#_4-equazioni-di-hamilton)
5. [Parentesi di Poisson e integrali primi](#_5-parentesi-di-poisson-e-integrali-primi)
6. [Teorema di Liouville](#_6-teorema-di-liouville)
7. [Trasformazioni canoniche](#_7-trasformazioni-canoniche)
8. [Funzioni generatrici](#_8-funzioni-generatrici)
9. [Equazione di Hamilton e Jacobi](#_9-equazione-di-hamilton-e-jacobi)
10. [Variabili azione-angolo e integrabilità](#_10-variabili-azione-angolo-e-integrabilità)
11. [Stabilità e piccole oscillazioni](#_11-stabilità-e-piccole-oscillazioni)

**Equazioni della fisica matematica**
12. [Equazione delle onde](#_12-equazione-delle-onde)
13. [Equazione del calore](#_13-equazione-del-calore)
14. [Equazione di Laplace e principio del massimo](#_14-equazione-di-laplace-e-principio-del-massimo)
15. [Problemi di Dirichlet e di Neumann](#_15-problemi-di-dirichlet-e-di-neumann)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta; durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

> [!NOTE]
> Notazione: $q=(q_1,\dots,q_n)$ coordinate lagrangiane, $\dot q$ velocità, $p$ momenti coniugati. Si sottintende la somma sugli indici ripetuti quando non crea ambiguità.

---

## 1. Richiami di meccanica lagrangiana

> [!PREREQ]
> Meccanica newtoniana: [Fisica I – Leggi di Newton](/fisica-1/basi-teoria.md#_4-leggi-di-newton-e-forze), [Lavoro ed energia](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia).

Un sistema con vincoli olonomi, ideali e indipendenti dal tempo è descritto da $n$ coordinate libere $q$. Se le forze attive derivano da un potenziale $V(q)$, la **lagrangiana** è
$$
L(q,\dot q)=T(q,\dot q)-V(q),\qquad T=\frac12\,\dot q^{\mathsf T}A(q)\,\dot q,
$$
con $A(q)$ matrice cinetica simmetrica definita positiva.

> [!THM]
> **Equazioni di Eulero–Lagrange.** I moti del sistema sono le soluzioni di
> $$
> \frac{\mathrm d}{\mathrm dt}\frac{\partial L}{\partial\dot q_i}-\frac{\partial L}{\partial q_i}=0,\qquad i=1,\dots,n .
> $$

Definizioni da ricordare:
- **momento coniugato** $p_i=\dfrac{\partial L}{\partial\dot q_i}$;
- **coordinata ciclica**: $q_k$ non compare in $L$; allora $\dot p_k=0$, cioè $p_k$ si conserva;
- **energia (funzione di Jacobi)** $E=\dot q_i\,p_i-L$, conservata se $\partial_tL=0$. Per $L=T-V$ con $T$ quadratica vale $E=T+V$ (teorema di Eulero sulle funzioni omogenee).

**Esempio: forza centrale.** In coordinate polari
$$
L=\frac m2\big(\dot r^2+r^2\dot\theta^2\big)-V(r).
$$
$\theta$ è ciclica: si conserva $p_\theta=mr^2\dot\theta$, il momento angolare.

---

## 2. Principio di Hamilton

> [!PREREQ]
> [Mattoncino 1](#_1-richiami-di-meccanica-lagrangiana); integrazione per parti.

> [!DEF]
> **Azione** lungo una curva $q:[t_0,t_1]\to\R^n$:
> $$
> S[q]=\int_{t_0}^{t_1}L\big(q(t),\dot q(t),t\big)\dd t .
> $$

> [!THM]
> **Principio di Hamilton.** Una curva con estremi fissati $q(t_0)=a$, $q(t_1)=b$ è un moto del sistema se e solo se è un punto stazionario di $S$: $\delta S=0$ per ogni variazione $\eta$ con $\eta(t_0)=\eta(t_1)=0$.

**Dimostrazione.** Sia $q_\varepsilon=q+\varepsilon\eta$. Derivando sotto il segno di integrale:
$$
\begin{aligned}
\frac{\mathrm d}{\mathrm d\varepsilon}S[q_\varepsilon]\Big|_{0}
&=\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial q}\eta+\frac{\partial L}{\partial\dot q}\dot\eta\Big)\dd t\\
&=\Big[\frac{\partial L}{\partial\dot q}\eta\Big]_{t_0}^{t_1}+\int_{t_0}^{t_1}\Big(\frac{\partial L}{\partial q}-\frac{\mathrm d}{\mathrm dt}\frac{\partial L}{\partial\dot q}\Big)\eta\dd t .
\end{aligned}
$$
Il termine di bordo è nullo perché $\eta$ si annulla agli estremi. L'integrale è nullo per ogni $\eta$ se e solo se la parentesi è identicamente nulla (**lemma fondamentale del calcolo delle variazioni**: se una funzione continua $g$ soddisfa $\int g\eta=0$ per ogni $\eta$ a supporto compatto, allora $g\equiv0$). $\square$

> [!TIP]
> **Intuizione:** le equazioni di Eulero–Lagrange hanno la stessa forma in **qualsiasi** sistema di coordinate, perché il principio variazionale non fa riferimento a coordinate. È questo che rende la lagrangiana così comoda con i vincoli.

> [!WARNING]
> **Attenzione:** "stazionaria" non significa "minima". Per tempi brevi l'azione è minima, ma in generale può essere un punto di sella (ad esempio oltre il primo punto coniugato).

---

## 3. Trasformata di Legendre

> [!PREREQ]
> Convessità e funzione inversa: [Analisi II – Funzione implicita](/analisi-2/basi-teoria.md#_14-funzione-implicita-dini).

> [!DEF]
> Sia $f:\R^n\to\R$ di classe $C^2$ con hessiana definita positiva (strettamente convessa). La sua **trasformata di Legendre** è
> $$
> g(p)=\sup_{v}\big(p\cdot v-f(v)\big)=p\cdot v(p)-f\big(v(p)\big),
> $$
> dove $v(p)$ è l'unica soluzione di $p=\nabla f(v)$.

Proprietà:
- $\nabla f$ è invertibile perché la sua matrice jacobiana (l'hessiana di $f$) è invertibile: è il teorema della funzione inversa.
- $\nabla g(p)=v(p)$: le derivate si "scambiano".
- La trasformata è **involutiva**: trasformando $g$ si ritrova $f$.

**Esempio.** $f(v)=\frac12mv^2$: $p=mv$, quindi $g(p)=\frac{p^2}{2m}$. Più in generale $f=\frac12v^{\mathsf T}Av$ ha trasformata $g=\frac12p^{\mathsf T}A^{-1}p$.

> [!TIP]
> **Intuizione geometrica:** una funzione convessa è descritta sia dai suoi punti sia dalle sue rette tangenti. La trasformata di Legendre dice, per ogni pendenza $p$, a che quota la tangente con quella pendenza taglia l'asse verticale (cambiata di segno).

---

## 4. Equazioni di Hamilton

> [!PREREQ]
> [Mattoncini 1](#_1-richiami-di-meccanica-lagrangiana) e [3](#_3-trasformata-di-legendre).

> [!DEF]
> **Hamiltoniana.** Trasformata di Legendre di $L$ rispetto alle velocità:
> $$
> H(q,p,t)=p\cdot\dot q-L(q,\dot q,t),\qquad \text{con }\dot q=\dot q(q,p,t)\text{ da }p=\frac{\partial L}{\partial\dot q}.
> $$

Per $L=\frac12\dot q^{\mathsf T}A\dot q-V$ si ha $p=A\dot q$ e
$$
H=\frac12p^{\mathsf T}A(q)^{-1}p+V(q)=T+V .
$$

> [!THM]
> **Equazioni di Hamilton.** Le equazioni di Eulero–Lagrange sono equivalenti al sistema del primo ordine
> $$
> \dot q_i=\frac{\partial H}{\partial p_i},\qquad \dot p_i=-\frac{\partial H}{\partial q_i},
> $$
> e inoltre $\dfrac{\partial H}{\partial t}=-\dfrac{\partial L}{\partial t}$.

**Dimostrazione.** Il differenziale di $H=p\dot q-L$ è
$$
\mathrm dH=\dot q\,\mathrm dp+p\,\mathrm d\dot q-\frac{\partial L}{\partial q}\mathrm dq-\frac{\partial L}{\partial\dot q}\mathrm d\dot q-\frac{\partial L}{\partial t}\mathrm dt .
$$
I termini in $\mathrm d\dot q$ si cancellano perché $p=\partial L/\partial\dot q$. Confrontando con $\mathrm dH=\frac{\partial H}{\partial q}\mathrm dq+\frac{\partial H}{\partial p}\mathrm dp+\frac{\partial H}{\partial t}\mathrm dt$:
$$
\frac{\partial H}{\partial p}=\dot q,\qquad \frac{\partial H}{\partial q}=-\frac{\partial L}{\partial q},\qquad\frac{\partial H}{\partial t}=-\frac{\partial L}{\partial t}.
$$
Le equazioni di Eulero–Lagrange dicono $\dot p=\partial L/\partial q$, quindi $\dot p=-\partial H/\partial q$. Il viceversa si ottiene percorrendo i passaggi al contrario. $\square$

**Conservazione dell'energia.** Lungo i moti
$$
\frac{\mathrm dH}{\mathrm dt}=\frac{\partial H}{\partial q}\dot q+\frac{\partial H}{\partial p}\dot p+\frac{\partial H}{\partial t}=\frac{\partial H}{\partial t}.
$$
Se $H$ non dipende esplicitamente dal tempo, si conserva.

In forma compatta, con $x=(q,p)\in\R^{2n}$ e la **matrice simplettica** standard
$$
J=\begin{pmatrix}0&I_n\\-I_n&0\end{pmatrix},\qquad \dot x=J\,\nabla H(x).
$$

---

## 5. Parentesi di Poisson e integrali primi

> [!PREREQ]
> [Mattoncino 4](#_4-equazioni-di-hamilton); integrali primi: [Equazioni differenziali](/equazioni-differenziali/basi-teoria.md#_13-integrali-primi-e-sistemi-conservativi).

> [!DEF]
> **Parentesi di Poisson** di due funzioni $f,g$ sullo spazio delle fasi:
> $$
> \{f,g\}=\sum_{i=1}^n\Big(\frac{\partial f}{\partial q_i}\frac{\partial g}{\partial p_i}-\frac{\partial f}{\partial p_i}\frac{\partial g}{\partial q_i}\Big).
> $$

Proprietà (verifiche dirette):
1. antisimmetria $\{f,g\}=-\{g,f\}$;
2. bilinearità;
3. regola di Leibniz $\{f,gh\}=\{f,g\}h+g\{f,h\}$;
4. **identità di Jacobi** $\{f,\{g,h\}\}+\{g,\{h,f\}\}+\{h,\{f,g\}\}=0$;
5. parentesi fondamentali $\{q_i,q_j\}=\{p_i,p_j\}=0$, $\{q_i,p_j\}=\delta_{ij}$.

**Evoluzione temporale.** Per ogni osservabile $f(q,p,t)$, usando le equazioni di Hamilton:
$$
\frac{\mathrm df}{\mathrm dt}=\{f,H\}+\frac{\partial f}{\partial t}.
$$

> [!THM]
> **Integrali primi.** Una $f$ che non dipende dal tempo è un integrale primo se e solo se $\{f,H\}=0$.
> **Teorema di Poisson:** se $f$ e $g$ sono integrali primi, lo è anche $\{f,g\}$.

*Prova del teorema di Poisson:* per l'identità di Jacobi $\{\{f,g\},H\}=-\{\{g,H\},f\}-\{\{H,f\},g\}=0$, perché entrambe le parentesi interne sono nulle. $\square$

**Esempio: momento angolare.** Con $\mathbf L=\mathbf q\times\mathbf p$ si ha $\{L_x,L_y\}=L_z$ (e permutazioni cicliche). Quindi se $L_x$ e $L_y$ si conservano, si conserva anche $L_z$.

> [!TIP]
> **Intuizione:** $\{f,H\}=0$ si legge in due modi. $f$ è costante lungo il flusso di $H$, e simmetricamente $H$ è invariante sotto il flusso generato da $f$. È la versione hamiltoniana del **teorema di Noether**: simmetrie e quantità conservate sono la stessa cosa.

---

## 6. Teorema di Liouville

> [!PREREQ]
> [Mattoncino 4](#_4-equazioni-di-hamilton); cambio di variabili e divergenza: [Analisi II – Jacobiano](/analisi-2/basi-teoria.md#_23-cambiamento-di-variabili-e-simmetrie), [Liouville per i sistemi lineari](/equazioni-differenziali/basi-teoria.md#_7-spazio-delle-soluzioni-e-wronskiano).

> [!THM]
> **Teorema di Liouville.** Il flusso hamiltoniano $\Phi^t$ conserva il volume nello spazio delle fasi: per ogni regione misurabile $D\subset\R^{2n}$,
> $$
> \operatorname{vol}\big(\Phi^t(D)\big)=\operatorname{vol}(D).
> $$

**Dimostrazione.** Per un campo $\dot x=X(x)$ si ha
$$
\frac{\mathrm d}{\mathrm dt}\operatorname{vol}\big(\Phi^t(D)\big)=\int_{\Phi^t(D)}\nabla\cdot X\dd x
$$
(la jacobiana del flusso soddisfa $\frac{\mathrm d}{\mathrm dt}\det D\Phi^t=(\nabla\cdot X)\det D\Phi^t$, come nella formula di Liouville per il wronskiano). Per un campo hamiltoniano
$$
\nabla\cdot X=\sum_i\Big(\frac{\partial^2H}{\partial q_i\partial p_i}-\frac{\partial^2H}{\partial p_i\partial q_i}\Big)=0
$$
per il teorema di Schwarz. $\square$

**Conseguenze.**
- Un sistema hamiltoniano **non** può avere equilibri asintoticamente stabili: un attrattore schiaccerebbe un volume.
- **Teorema del ritorno di Poincaré:** se il flusso lascia invariata una regione di volume finito, quasi ogni punto ritorna arbitrariamente vicino a sé stesso infinite volte.

---

## 7. Trasformazioni canoniche

> [!PREREQ]
> [Mattoncini 4](#_4-equazioni-di-hamilton) e [5](#_5-parentesi-di-poisson-e-integrali-primi).

> [!DEF]
> Un cambio di coordinate $(q,p)\mapsto(Q,P)$ è **canonico** se conserva le parentesi di Poisson fondamentali:
> $$
> \{Q_i,Q_j\}=\{P_i,P_j\}=0,\qquad \{Q_i,P_j\}=\delta_{ij}.
> $$
> Equivalentemente, la jacobiana $M$ della trasformazione è **simplettica**: $M^{\mathsf T}JM=J$.

> [!THM]
> Una trasformazione canonica (indipendente dal tempo) manda le equazioni di Hamilton di $H$ nelle equazioni di Hamilton di $K(Q,P)=H\big(q(Q,P),p(Q,P)\big)$.

*Idea della prova:* $\dot Q_i=\{Q_i,H\}$ e la parentesi si può calcolare nelle nuove variabili, perché queste conservano le parentesi fondamentali; quindi $\dot Q_i=\{Q_i,K\}_{Q,P}=\partial K/\partial P_i$, e analogamente per $P$.

**Criterio pratico con un grado di libertà.** Per $n=1$ la condizione si riduce a
$$
\{Q,P\}=\frac{\partial Q}{\partial q}\frac{\partial P}{\partial p}-\frac{\partial Q}{\partial p}\frac{\partial P}{\partial q}=1,
$$
cioè **jacobiano uguale a $1$**: la trasformazione conserva le aree orientate.

**Esempi.**
- Scambio $Q=p$, $P=-q$: canonica. Coordinate e momenti hanno pari dignità.
- Riscalamento $Q=\lambda q$, $P=p/\lambda$: canonica.
- $Q=\lambda q$, $P=\lambda p$ con $\lambda^2\neq1$: **non** canonica (moltiplica le aree per $\lambda^2$).

> [!TIP]
> **Intuizione:** il flusso hamiltoniano stesso, $\Phi^t$, è una trasformazione canonica per ogni $t$. Liouville è il caso particolare "conservazione del determinante".

---

## 8. Funzioni generatrici

> [!PREREQ]
> [Mattoncini 2](#_2-principio-di-hamilton) e [7](#_7-trasformazioni-canoniche).

Le trasformazioni canoniche si costruiscono a partire da una funzione scalare. L'idea: due lagrangiane che differiscono per una derivata totale $\frac{\mathrm dF}{\mathrm dt}$ danno le stesse equazioni (l'azione cambia per una costante di bordo). Quindi si chiede
$$
p\,\dot q-H=P\,\dot Q-K+\frac{\mathrm dF}{\mathrm dt}.
$$

| Tipo | Dipende da | Relazioni |
|---|---|---|
| $F_1$ | $q,Q$ | $p=\dfrac{\partial F_1}{\partial q}$, $\ P=-\dfrac{\partial F_1}{\partial Q}$ |
| $F_2$ | $q,P$ | $p=\dfrac{\partial F_2}{\partial q}$, $\ Q=\dfrac{\partial F_2}{\partial P}$ |
| $F_3$ | $p,Q$ | $q=-\dfrac{\partial F_3}{\partial p}$, $\ P=-\dfrac{\partial F_3}{\partial Q}$ |
| $F_4$ | $p,P$ | $q=-\dfrac{\partial F_4}{\partial p}$, $\ Q=\dfrac{\partial F_4}{\partial P}$ |

In tutti i casi $K=H+\dfrac{\partial F}{\partial t}$.

- $F_2=q\cdot P$ dà l'identità.
- $F_2=f(q)\cdot P$ dà un cambio di coordinate di configurazione $Q=f(q)$, con i momenti trasformati di conseguenza (**trasformazione puntuale**).
- $F_1=q\cdot Q$ dà lo scambio $Q=p$, $P=-q$.

---

## 9. Equazione di Hamilton e Jacobi

> [!PREREQ]
> [Mattoncino 8](#_8-funzioni-generatrici).

**Idea.** Cerchiamo una trasformazione canonica $F_2=S(q,P,t)$ che renda la nuova hamiltoniana **identicamente nulla**. Allora $Q$ e $P$ sono costanti, e il moto si legge dalla trasformazione.

> [!THM]
> **Equazione di Hamilton–Jacobi.** La funzione $S(q,\alpha,t)$, dipendente da $n$ costanti $\alpha$ con $\det\frac{\partial^2S}{\partial q\,\partial\alpha}\neq0$, deve soddisfare
> $$
> \frac{\partial S}{\partial t}+H\Big(q,\frac{\partial S}{\partial q},t\Big)=0 .
> $$
> Allora il moto è dato implicitamente da
> $$
> \frac{\partial S}{\partial\alpha_i}=\beta_i,\qquad p_i=\frac{\partial S}{\partial q_i},
> $$
> con $\alpha$, $\beta$ costanti fissate dai dati iniziali.

**Hamiltoniana indipendente dal tempo.** Si separa il tempo con $S=W(q,\alpha)-Et$ e si ottiene l'equazione **stazionaria**
$$
H\Big(q,\frac{\partial W}{\partial q}\Big)=E .
$$

**Separazione delle variabili.** Se $H$ ha la struttura giusta (ad esempio è somma di termini che dipendono ciascuno da una sola coppia $(q_i,p_i)$, o una coordinata ciclica), si cerca $W=\sum_iW_i(q_i)$, e l'EDP si spezza in $n$ equazioni ordinarie.

> [!TIP]
> **Intuizione:** $S$ è l'azione calcolata lungo il moto, vista come funzione del punto di arrivo. È il ponte con l'ottica (fronti d'onda e raggi) e con la meccanica quantistica (fase della funzione d'onda $e^{iS/\hbar}$).

---

## 10. Variabili azione-angolo e integrabilità

> [!PREREQ]
> [Mattoncini 5](#_5-parentesi-di-poisson-e-integrali-primi) e [9](#_9-equazione-di-hamilton-e-jacobi).

**Un grado di libertà, moto periodico.** Per un'orbita chiusa di energia $E$ si definisce l'**azione**
$$
I(E)=\frac{1}{2\pi}\oint p\dd q=\frac{\text{area racchiusa dall'orbita}}{2\pi}.
$$
Invertendo si ha $H=H(I)$. La variabile coniugata $\varphi$ (l'**angolo**) evolve linearmente:
$$
\dot I=0,\qquad \dot\varphi=\frac{\mathrm dH}{\mathrm dI}=\omega(I).
$$
Il periodo è $T=2\pi\big/\omega=2\pi\,\dfrac{\mathrm dI}{\mathrm dE}$.

**Oscillatore armonico.** L'orbita $\frac{p^2}{2m}+\frac{m\omega^2q^2}{2}=E$ è un'ellisse di semiassi $\sqrt{2mE}$ e $\sqrt{2E/(m\omega^2)}$, area $\pi\cdot\frac{2E}{\omega}$. Quindi $I=E/\omega$ e $H=\omega I$: la frequenza non dipende dall'ampiezza.

> [!THM]
> **Teorema di Liouville–Arnol'd** (enunciato). Se un sistema a $n$ gradi di libertà ha $n$ integrali primi $f_1=H,\dots,f_n$ indipendenti e **in involuzione** ($\{f_i,f_j\}=0$), e un insieme di livello è compatto e connesso, allora:
> 1. quell'insieme di livello è un toro $\mathbb T^n$;
> 2. vicino a esso esistono variabili azione-angolo $(I,\varphi)$ con $H=H(I)$;
> 3. il moto sul toro è quasi-periodico: $\varphi(t)=\varphi_0+\omega(I)\,t$.

Un sistema così si dice **integrabile**. Esempi: un grado di libertà conservativo, forze centrali (integrali $H$, $L^2$, $L_z$), trottola di Lagrange. La perturbazione dei sistemi integrabili è il tema della teoria KAM.

---

## 11. Stabilità e piccole oscillazioni

> [!PREREQ]
> [Lyapunov](/equazioni-differenziali/basi-teoria.md#_11-stabilità-secondo-lyapunov); autovalori generalizzati e forme quadratiche: [Geometria I – Teorema spettrale](/geometria-1/basi-teoria.md#_8-teorema-spettrale); [Fisica I – Oscillazioni](/fisica-1/basi-teoria.md#_8-oscillazioni).

> [!THM]
> **Lagrange–Dirichlet.** Se $q^*$ è un **minimo stretto** isolato del potenziale $V$, allora è un equilibrio stabile (secondo Lyapunov) per $L=T-V$.

**Dimostrazione.** L'energia $E(q,\dot q)=T+V(q)-V(q^*)$ è una funzione di Lyapunov: è definita positiva in $(q^*,0)$ (perché $T$ è definita positiva in $\dot q$ e $V-V(q^*)$ lo è in $q$) e $\dot E=0$ lungo i moti. $\square$

La stabilità **non** è asintotica, coerentemente con il [teorema di Liouville](#_6-teorema-di-liouville).

**Piccole oscillazioni.** Vicino a un minimo, con $x=q-q^*$, si approssima al secondo ordine:
$$
L_2=\frac12\dot x^{\mathsf T}A\,\dot x-\frac12x^{\mathsf T}B\,x,\qquad A=A(q^*),\quad B=\nabla^2V(q^*).
$$
Le equazioni linearizzate sono $A\ddot x+Bx=0$. Cercando soluzioni $x=u\,\cos(\omega t)$ si ottiene il **problema agli autovalori generalizzato**
$$
\det\big(B-\omega^2A\big)=0 .
$$

- Poiché $A$ è definita positiva e $B$ semidefinita positiva, gli $\omega^2$ sono reali e non negativi: sono le **frequenze proprie**.
- Gli autovettori $u_k$ sono i **modi normali** e si possono scegliere ortonormali rispetto ad $A$ ($u_j^{\mathsf T}Au_k=\delta_{jk}$). Nelle coordinate normali il sistema si spezza in $n$ oscillatori indipendenti.
- Il moto generico è sovrapposizione dei modi normali e non è periodico se le frequenze sono incommensurabili.

**🎬 In movimento.** Il ritratto di fase del pendolo $\ddot x = -\sin x$: attorno ai minimi del potenziale $(2k\pi, 0)$ le orbite sono chiuse (stabilità secondo Lyapunov, piccole oscillazioni), attorno ai massimi $((2k+1)\pi, 0)$ c'è una sella (instabile).

<div class="anim" id="anim-ritratto-fase-3" data-anim="ritratto-fase" data-preset="pendolo">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** la linearizzazione decide la stabilità solo se $B$ è definita positiva (minimo non degenere). Se $\nabla^2V$ ha autovalori nulli servono i termini di ordine superiore.

---

## 12. Equazione delle onde

> [!PREREQ]
> [Equazioni differenziali – Trasporto, calore, onde](/equazioni-differenziali/basi-teoria.md#_15-trasporto-calore-onde); [Analisi II – Serie di Fourier](/analisi-2/basi-teoria.md#a3-serie-di-fourier).

**Derivazione: corda vibrante.** Una corda di densità lineare $\mu$ e tensione $\tau$, con piccoli spostamenti trasversali $u(x,t)$. Su un tratto $\mathrm dx$ la forza verticale netta è $\tau\,(u_x(x+\mathrm dx)-u_x(x))\approx\tau u_{xx}\,\mathrm dx$. Newton dà
$$
u_{tt}=c^2u_{xx},\qquad c=\sqrt{\tau/\mu}.
$$

> [!THM]
> **Formula di d'Alembert.** Su $\R$ con $u(x,0)=f(x)$, $u_t(x,0)=g(x)$, $f\in C^2$, $g\in C^1$:
> $$
> u(x,t)=\frac{f(x+ct)+f(x-ct)}{2}+\frac1{2c}\int_{x-ct}^{x+ct}g(s)\dd s .
> $$

**Dimostrazione.** Con $\xi=x+ct$, $\eta=x-ct$ l'equazione diventa $u_{\xi\eta}=0$, quindi $u=F(\xi)+G(\eta)$. Le condizioni iniziali danno $F+G=f$ e $c(F'-G')=g$; integrando la seconda e risolvendo il sistema si ottiene la formula. $\square$

Proprietà: **velocità di propagazione finita** (il valore in $(x,t)$ dipende solo dai dati in $[x-ct,x+ct]$, il *dominio di dipendenza*) e conservazione dell'energia
$$
E(t)=\frac12\int\big(u_t^2+c^2u_x^2\big)\dd x .
$$

**Corda di lunghezza $\ell$ con estremi fissi.** Separando $u=X(x)T(t)$:
$$
X''=-\lambda X,\quad X(0)=X(\ell)=0
\;\Longrightarrow\;
X_n=\sin\frac{n\pi x}{\ell},\quad \lambda_n=\Big(\frac{n\pi}{\ell}\Big)^2 .
$$
La soluzione è
$$
u(x,t)=\sum_{n\ge1}\Big(a_n\cos\omega_nt+b_n\sin\omega_nt\Big)\sin\frac{n\pi x}{\ell},\qquad\omega_n=\frac{n\pi c}{\ell},
$$
con $a_n$ coefficienti di Fourier in seni di $f$ e $b_n\omega_n$ quelli di $g$. Le frequenze sono multipli della fondamentale: per questo una corda "suona" una nota con i suoi armonici.

**🎬 In movimento.** Sulla corda infinita il dato iniziale si divide in due onde che viaggiano in versi opposti. Con gli estremi fissi si usa l'estensione dispari e $2\ell$-periodica del dato: arrivata a un estremo, ogni onda torna indietro **capovolta**.

<div class="anim" id="anim-dalembert-2" data-anim="dalembert" data-preset="fix">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 13. Equazione del calore

> [!PREREQ]
> [Mattoncino 12](#_12-equazione-delle-onde) (separazione delle variabili), serie di Fourier.

**Derivazione.** Bilancio di energia in un tratto, con flusso di calore dato dalla legge di Fourier $\mathbf q=-k\nabla u$:
$$
u_t=D\,\Delta u,\qquad D=\frac{k}{\rho c_s}>0 .
$$

**Problema su $(0,\ell)$ con Dirichlet omogeneo.**
$$
u(x,t)=\sum_{n\ge1}b_n\,e^{-D(n\pi/\ell)^2t}\sin\frac{n\pi x}{\ell},\qquad b_n=\frac2\ell\int_0^\ell f(x)\sin\frac{n\pi x}{\ell}\dd x .
$$
**Con Neumann omogeneo** ($u_x=0$ agli estremi, sbarra isolata) si usano i coseni, e $u\to\frac{a_0}{2}=\frac1\ell\int_0^\ell f$: la temperatura media si conserva.

> [!THM]
> **Principio del massimo (calore).** Sia $u$ soluzione in $Q_T=(0,\ell)\times(0,T]$, continua sulla chiusura. Allora il massimo di $u$ su $\overline{Q_T}$ è raggiunto sul **bordo parabolico** $\Gamma=\{t=0\}\cup\{x=0\}\cup\{x=\ell\}$.

**Dimostrazione.** Per $\varepsilon>0$ sia $v=u+\varepsilon x^2$, che soddisfa $v_t-Dv_{xx}=-2D\varepsilon<0$. Se $v$ avesse massimo in un punto interno o con $t=T$, lì varrebbe $v_t\ge0$ e $v_{xx}\le0$, quindi $v_t-Dv_{xx}\ge0$: contraddizione. Allora $\max u\le\max v=\max_\Gamma v\le\max_\Gamma u+\varepsilon\ell^2$, e si fa tendere $\varepsilon\to0$. $\square$

**Conseguenze:** unicità e dipendenza continua dai dati (applica il principio a $\pm(u_1-u_2)$).

**Su tutto $\R$:** soluzione fondamentale (nucleo del calore)
$$
\Phi(x,t)=\frac{1}{\sqrt{4\pi Dt}}\,e^{-x^2/(4Dt)},\qquad u=\Phi(\cdot,t)*f .
$$

> [!TIP]
> **Intuizione:** al contrario delle onde, il calore ha **velocità di propagazione infinita** (un dato a supporto compatto rende $u>0$ ovunque per ogni $t>0$) ed è **irreversibile**: liscia istantaneamente i dati, e il problema all'indietro nel tempo è mal posto.

**🎬 In movimento.** La soluzione per serie di Fourier: ogni modo $\sin nx$ si smorza come $e^{-n^2 t}$. Il gradino iniziale si arrotonda istantaneamente (effetto regolarizzante) e per tempi lunghi resta solo il primo modo.

<div class="anim" id="anim-calore-2" data-anim="calore" data-preset="grad">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 14. Equazione di Laplace e principio del massimo

> [!PREREQ]
> [Teorema della divergenza](/analisi-2/basi-teoria.md#_33-teorema-della-divergenza).

> [!DEF]
> $u\in C^2(\Omega)$ è **armonica** se $\Delta u=\sum_i\partial_{ii}u=0$ in $\Omega$.

Modella stati stazionari: temperatura di equilibrio, potenziale elettrostatico nel vuoto, potenziale di velocità di un fluido ideale. In due dimensioni le parti reale e immaginaria di una funzione olomorfa sono armoniche.

> [!THM]
> **Proprietà della media.** Se $u$ è armonica in $\Omega$ e la palla chiusa $\overline{B_r(x_0)}\subset\Omega$, allora
> $$
> u(x_0)=\frac{1}{\abs{\partial B_r}}\oint_{\partial B_r(x_0)}u\dd\sigma .
> $$

**Dimostrazione.** Sia $\phi(r)$ la media su $\partial B_r$. Riscalando sulla sfera unitaria e derivando sotto il segno di integrale,
$$
\phi'(r)=\frac{1}{\abs{\partial B_r}}\oint_{\partial B_r}\frac{\partial u}{\partial n}\dd\sigma=\frac{1}{\abs{\partial B_r}}\int_{B_r}\Delta u\dd x=0
$$
per il teorema della divergenza. Quindi $\phi$ è costante e $\phi(r)\to u(x_0)$ per $r\to0$ (continuità). $\square$

> [!THM]
> **Principio del massimo forte.** Se $u$ è armonica in un aperto **connesso** $\Omega$ e raggiunge il massimo in un punto interno, allora $u$ è costante.
> **Principio debole:** se $\Omega$ è limitato e $u\in C^2(\Omega)\cap C(\overline\Omega)$, allora $\max_{\overline\Omega}u=\max_{\partial\Omega}u$.

**Dimostrazione (forte).** Sia $M=\max u$ e $A=\{x\in\Omega:u(x)=M\}$, non vuoto per ipotesi. $A$ è chiuso in $\Omega$ per continuità. È aperto: se $x_0\in A$, la media su ogni sferetta attorno a $x_0$ vale $M$ e $u\le M$, quindi $u\equiv M$ sulla palla. Per connessione $A=\Omega$. $\square$

**Laplace nel disco** (coordinate polari): separando $u=R(r)\Theta(\theta)$ si ottengono le soluzioni regolari $r^n\cos n\theta$, $r^n\sin n\theta$ e
$$
u(r,\theta)=\frac{a_0}{2}+\sum_{n\ge1}r^n\big(a_n\cos n\theta+b_n\sin n\theta\big),
$$
con $a_n,b_n$ coefficienti di Fourier del dato al bordo (disco unitario). Sommando la serie si ottiene la **formula di Poisson**.

---

## 15. Problemi di Dirichlet e di Neumann

> [!PREREQ]
> [Mattoncino 14](#_14-equazione-di-laplace-e-principio-del-massimo).

Sia $\Omega$ un aperto limitato con bordo regolare.

| Problema | Dati | Condizione di compatibilità | Unicità |
|---|---|---|---|
| Dirichlet | $\Delta u=f$ in $\Omega$, $u=g$ su $\partial\Omega$ | nessuna | sì |
| Neumann | $\Delta u=f$ in $\Omega$, $\partial_nu=h$ su $\partial\Omega$ | $\int_\Omega f=\oint_{\partial\Omega}h$ | a meno di costanti |

> [!THM]
> **Unicità.** Il problema di Dirichlet ha al più una soluzione in $C^2(\Omega)\cap C^1(\overline\Omega)$; due soluzioni del problema di Neumann differiscono per una costante (se $\Omega$ è connesso).

**Dimostrazione (metodo dell'energia).** La differenza $w$ di due soluzioni è armonica con dato nullo. Dalla prima identità di Green:
$$
\int_\Omega\abs{\nabla w}^2\dd x=\oint_{\partial\Omega}w\,\partial_nw\dd\sigma-\int_\Omega w\,\Delta w\dd x=0,
$$
perché $w=0$ (Dirichlet) oppure $\partial_nw=0$ (Neumann) sul bordo. Quindi $\nabla w=0$ e $w$ è costante; nel caso di Dirichlet la costante è $0$. $\square$

*Compatibilità per Neumann:* integrando $\Delta u=f$ e usando la divergenza, $\int_\Omega f=\oint\partial_nu=\oint h$. Fisicamente: in uno stato stazionario il calore prodotto all'interno deve uguagliare quello che esce dal bordo.

**Principio di Dirichlet (variazionale).** Tra le funzioni con $u=g$ sul bordo, la soluzione di $\Delta u=0$ è quella che **minimizza** l'energia
$$
\mathcal D[u]=\frac12\int_\Omega\abs{\nabla u}^2\dd x .
$$
L'equazione di Eulero–Lagrange di $\mathcal D$ è proprio $\Delta u=0$: lo stesso schema del [principio di Hamilton](#_2-principio-di-hamilton), con lo spazio al posto del tempo.

> [!WARNING]
> **Attenzione:** per Neumann, se la condizione di compatibilità non vale, il problema **non ha soluzione**. È la prima cosa da controllare in un esercizio.

**Buona positura (Hadamard).** Un problema è ben posto se la soluzione esiste, è unica e dipende con continuità dai dati. Dirichlet per Laplace lo è; il problema di Cauchy per Laplace **no** (esempio di Hadamard: $u_n=\frac{1}{n^2}\sinh(ny)\sin(nx)$ ha dati iniziali che tendono a $0$, ma la soluzione esplode).
