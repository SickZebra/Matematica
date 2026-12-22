# 🧱 Fisica generale I – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Meccanica del punto**

1. [Grandezze fisiche e vettori](#_1-grandezze-fisiche-e-vettori)
2. [Cinematica del punto](#_2-cinematica-del-punto)
3. [Moti relativi](#_3-moti-relativi)
4. [Leggi di Newton e forze](#_4-leggi-di-newton-e-forze)
5. [Lavoro ed energia](#_5-lavoro-ed-energia)
6. [Quantità di moto e momento angolare](#_6-quantità-di-moto-e-momento-angolare)
7. [Gravitazione](#_7-gravitazione)
8. [Oscillazioni](#_8-oscillazioni)

**Parte II – Sistemi, corpo rigido, fluidi**

9. [Sistemi di punti materiali](#_9-sistemi-di-punti-materiali)
10. [Urti](#_10-urti)
11. [Corpo rigido](#_11-corpo-rigido)
12. [Statica](#_12-statica)
13. [Fluidi](#_13-fluidi)

**Parte III – Termodinamica**

14. [Temperatura, calore e primo principio](#_14-temperatura-calore-e-primo-principio)
15. [Gas perfetti e trasformazioni](#_15-gas-perfetti-e-trasformazioni)
16. [Secondo principio, macchine termiche, entropia](#_16-secondo-principio-macchine-termiche-entropia)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi di allenamento sono in [Esercizi simili](/fisica-1/esami-simili.md).

---

## 1. Grandezze fisiche e vettori

> [!PREREQ]
> Analisi I: derivate e integrali, [teorema fondamentale del calcolo](rif:analisi-reale/teorema-fondamentale-del-calcolo). Geometria: vettori di $\R^3$, [base canonica](rif:geometria-1/base-e-dimensione).

> [!DEF]
> **Unità SI fondamentali (meccanica e termodinamica).** Lunghezza in metri ($\mathrm{m}$), massa in chilogrammi ($\mathrm{kg}$), tempo in secondi ($\mathrm{s}$), temperatura in kelvin ($\mathrm{K}$), quantità di sostanza in moli ($\mathrm{mol}$). Le altre sono derivate: per esempio $1\,\mathrm{N} = 1\,\mathrm{kg\,m/s^2}$ e $1\,\mathrm{J} = 1\,\mathrm{N\,m}$.

> [!TIP]
> **Analisi dimensionale:** ogni risultato va controllato con le dimensioni. Se trovi una velocità $v = \sqrt{2gh}$, verifica che $[g h] = \mathrm{m/s^2} \cdot \mathrm{m} = \mathrm{m^2/s^2}$, quindi $[\sqrt{gh}] = \mathrm{m/s}$. Un'equazione dimensionalmente sbagliata è sicuramente sbagliata.

> [!DEF]
> **Prodotto scalare e vettoriale.** Per $\vec a, \vec b \in \R^3$:
> $$\vec a \cdot \vec b = a_x b_x + a_y b_y + a_z b_z = ab\cos\theta,$$
> $$\vec a \times \vec b = \det \begin{pmatrix} \hat x & \hat y & \hat z \\ a_x & a_y & a_z \\ b_x & b_y & b_z \end{pmatrix},$$
> con $\abs{\vec a \times \vec b} = ab\sin\theta$ e direzione data dalla regola della mano destra.

Proprietà da usare senza esitare:

- $\vec a \times \vec b = -\,\vec b \times \vec a$, quindi $\vec a \times \vec a = \vec 0$;
- $\hat x \times \hat y = \hat z$, $\hat y \times \hat z = \hat x$, $\hat z \times \hat x = \hat y$ (ciclico);
- doppio prodotto: $\vec a \times (\vec b \times \vec c) = \vec b\,(\vec a\cdot\vec c) - \vec c\,(\vec a \cdot \vec b)$.

> [!THM]
> **Derivata di un versore rotante.** Se $\hat u(t)$ ha modulo costante $1$ e ruota con velocità angolare $\vec\omega$, allora
> $$\frac{\dd \hat u}{\dd t} = \vec\omega \times \hat u.$$

**Dimostrazione (caso piano).** Sia $\hat u = (\cos\theta, \sin\theta, 0)$ con $\theta = \theta(t)$ e $\vec \omega = \dot\theta\,\hat z$. Per la regola della catena:
$$
\begin{aligned}
\frac{\dd \hat u}{\dd t} &= \dot\theta\,(-\sin\theta, \cos\theta, 0) \\
&= \dot\theta\,\hat z \times (\cos\theta, \sin\theta, 0) \\
&= \vec\omega \times \hat u,
\end{aligned}
$$
dove nel secondo passaggio si è usato $\hat z \times \hat x = \hat y$ e $\hat z \times \hat y = -\hat x$. $\square$

> [!NOTE]
> Derivare $\abs{\hat u}^2 = 1$ dà $2\,\hat u \cdot \dot{\hat u} = 0$: la derivata di un vettore di modulo costante è sempre **perpendicolare** al vettore. È il cuore dell'accelerazione centripeta.

---

## 2. Cinematica del punto

> [!PREREQ]
> [Vettori e derivata di un versore](#_1-grandezze-fisiche-e-vettori).

> [!DEF]
> **Posizione, velocità, accelerazione.** Dato il vettore posizione $\vec r(t)$:
> $$\vec v = \frac{\dd \vec r}{\dd t}, \qquad \vec a = \frac{\dd \vec v}{\dd t} = \frac{\dd^2 \vec r}{\dd t^2}.$$

Viceversa, note $\vec a(t)$ e le condizioni iniziali, per il teorema fondamentale del calcolo:
$$
\begin{aligned}
\vec v(t) &= \vec v_0 + \int_0^t \vec a(s)\dd s, \\
\vec r(t) &= \vec r_0 + \int_0^t \vec v(s)\dd s.
\end{aligned}
$$

### 2.1 Moto uniformemente accelerato

Se $\vec a$ è costante, integrando due volte:
$$
\begin{aligned}
\vec v(t) &= \vec v_0 + \vec a\, t, \\
\vec r(t) &= \vec r_0 + \vec v_0\, t + \tfrac12 \vec a\, t^2 .
\end{aligned}
$$

In una dimensione, eliminando $t$ tra le due (ricava $t = (v - v_0)/a$ dalla prima e sostituisci):
$$v^2 = v_0^2 + 2a\,(x - x_0).$$

> [!TIP]
> **Strategia di attacco:** la formula senza tempo $v^2 = v_0^2 + 2a\Delta x$ è la via più veloce quando il testo non chiede né dà tempi. È lo stesso risultato del [teorema dell'energia cinetica](#_5-lavoro-ed-energia) con forza costante.

### 2.2 Moto del proiettile

Con $\vec a = -g\,\hat y$, partenza dall'origine con velocità $v_0$ inclinata di $\alpha$:
$$
\begin{cases}
x(t) = v_0\cos\alpha\; t \\
y(t) = v_0\sin\alpha\; t - \tfrac12 g t^2
\end{cases}
$$

Eliminando $t = x/(v_0\cos\alpha)$ si ottiene la **traiettoria parabolica**:
$$y = x\tan\alpha - \frac{g\,x^2}{2v_0^2\cos^2\alpha}.$$

Ponendo $y = 0$ con $x \ne 0$ si ricava la **gittata**:
$$
\begin{aligned}
x_G &= \frac{2v_0^2 \sin\alpha\cos\alpha}{g} \\
&= \frac{v_0^2\sin 2\alpha}{g},
\end{aligned}
$$
massima per $\alpha = 45^\circ$. La **quota massima** si ha quando $v_y = 0$, cioè $t^* = v_0\sin\alpha/g$:
$$h_{\max} = \frac{v_0^2\sin^2\alpha}{2g}.$$

**🎬 In movimento.** La componente orizzontale della velocità resta costante, quella verticale diminuisce di $g$ ogni secondo. Cambia $v_0$ e $\theta$: la gittata $R = \frac{v_0^2\sin 2\theta}{g}$ è massima a $45°$ e angoli complementari danno la stessa gittata.

<div class="anim" id="anim-proiettile" data-anim="proiettile">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

### 2.3 Componenti intrinseche e moto circolare

> [!THM]
> **Accelerazione tangenziale e normale.** Scritto $\vec v = v\,\hat t$, con $\hat t$ versore tangente e $\rho$ raggio di curvatura della traiettoria:
> $$\vec a = \dot v\,\hat t + \frac{v^2}{\rho}\,\hat n,$$
> dove $\hat n$ è il versore normale, diretto verso il centro di curvatura.

**Dimostrazione.** Per la regola del prodotto, $\vec a = \dot v\,\hat t + v\,\dot{\hat t}$. Il versore $\hat t$ ruota con velocità angolare $\dot\theta = v/\rho$ (in un tempo $\dd t$ il punto percorre l'arco $v\dd t = \rho\dd\theta$). Per la [derivata del versore rotante](#_1-grandezze-fisiche-e-vettori), $\dot{\hat t}$ ha modulo $\dot\theta$ ed è perpendicolare a $\hat t$, verso il centro: $\dot{\hat t} = (v/\rho)\,\hat n$. Sostituendo si ha la tesi. $\square$

Nel **moto circolare** di raggio $R$, con $s = R\theta$, $v = R\omega$ e $\alpha = \dot\omega$:
$$a_t = R\alpha, \qquad a_n = \frac{v^2}{R} = \omega^2 R.$$

Se il moto è **uniforme** ($\omega$ costante), il periodo è $T = 2\pi/\omega$ e l'unica accelerazione è quella centripeta.

> [!WARNING]
> **Attenzione:** nel moto circolare uniforme la velocità ha modulo costante ma **non** è costante: cambia direzione, quindi l'accelerazione è diversa da zero. L'errore "velocità costante quindi forza nulla" costa l'esercizio.

---

## 3. Moti relativi

> [!PREREQ]
> [Cinematica](#_2-cinematica-del-punto), [derivata del versore rotante](#_1-grandezze-fisiche-e-vettori).

Siano $S$ un sistema "fisso" e $S'$ un sistema con origine $O'$ che si muove e ruota con velocità angolare $\vec\omega$ rispetto a $S$. Si scrive $\vec r = \vec r_{O'} + \vec r\,{}'$.

> [!THM]
> **Teorema delle velocità relative.**
> $$\vec v = \vec v\,{}' + \underbrace{\vec v_{O'} + \vec\omega \times \vec r\,{}'}_{\vec v_{\text{tr}}}.$$
>
> **Teorema di Coriolis (accelerazioni relative).**
> $$\vec a = \vec a\,{}' + \vec a_{\text{tr}} + \vec a_{\text{Co}},$$
> con
> $$
> \begin{aligned}
> \vec a_{\text{tr}} &= \vec a_{O'} + \dot{\vec\omega} \times \vec r\,{}' + \vec\omega \times (\vec\omega \times \vec r\,{}'), \\
> \vec a_{\text{Co}} &= 2\,\vec\omega \times \vec v\,{}'.
> \end{aligned}
> $$

**Idea della dimostrazione.** Scritto $\vec r\,{}' = x'\hat x' + y'\hat y' + z'\hat z'$, si deriva usando la regola del prodotto: le derivate delle coordinate danno $\vec v\,{}'$, le derivate dei versori danno $\vec\omega \times \vec r\,{}'$ per la [derivata del versore rotante](#_1-grandezze-fisiche-e-vettori). Derivando una seconda volta, il termine $\vec\omega\times\vec v\,{}'$ compare **due volte** (una dalla derivata di $\vec v\,{}'$, una dalla derivata di $\vec\omega \times \vec r\,{}'$): da qui il fattore $2$ di Coriolis. $\square$

> [!DEF]
> **Trasformazioni di Galileo.** Se $S'$ trasla con velocità costante $\vec V$ e senza ruotare, allora $\vec r\,{}' = \vec r - \vec V t$, $\vec v\,{}' = \vec v - \vec V$ e $\vec a\,{}' = \vec a$. L'accelerazione è la stessa nei due sistemi: è il motivo per cui le leggi di Newton valgono in tutti i sistemi inerziali.

> [!WARNING]
> **Attenzione:** il termine $\vec\omega \times (\vec\omega \times \vec r\,{}')$ punta **verso** l'asse di rotazione (è centripeto). La "forza centrifuga" è $-m$ volte questo termine, quindi punta **verso l'esterno**. Non confondere i segni.

---

## 4. Leggi di Newton e forze

> [!PREREQ]
> [Cinematica](#_2-cinematica-del-punto) e [moti relativi](#_3-moti-relativi).

> [!THM]
> **Leggi della dinamica.**
> 1. **Inerzia.** Esistono sistemi di riferimento (inerziali) in cui un corpo non soggetto a forze si muove di moto rettilineo uniforme.
> 2. **Legge fondamentale.** In un sistema inerziale $\vec F = m\vec a$, dove $\vec F$ è la **risultante** di tutte le forze.
> 3. **Azione e reazione.** Se $A$ esercita su $B$ la forza $\vec F_{AB}$, allora $B$ esercita su $A$ la forza $\vec F_{BA} = -\vec F_{AB}$, sulla stessa retta d'azione.

### 4.1 Le forze da conoscere

| Forza | Espressione | Note |
|---|---|---|
| Peso | $\vec P = m\vec g$ | $g \approx 9{,}81\,\mathrm{m/s^2}$ |
| Normale | $\vec N \perp$ superficie | incognita: si ricava dalle equazioni |
| Attrito statico | $\abs{\vec f_s} \le \mu_s N$ | incognita fino al valore limite |
| Attrito dinamico | $\vec f_d = -\mu_d N\,\hat v$ | opposta alla velocità relativa |
| Elastica | $\vec F = -k\,(\ell - \ell_0)\,\hat u$ | legge di Hooke |
| Tensione | lungo il filo | filo ideale: stessa $T$ ai due capi |
| Viscosa | $\vec F = -b\,\vec v$ | basse velocità |

> [!TIP]
> **Strategia di attacco (metodo standard):**
> 1. Disegna il **diagramma di corpo libero** di ogni corpo separatamente.
> 2. Scegli gli assi (di solito uno lungo il moto, per esempio parallelo al piano inclinato).
> 3. Scrivi $\vec F = m\vec a$ proiettata su ogni asse.
> 4. Aggiungi i **vincoli**: fili inestensibili (stessa accelerazione in modulo), rotolamento puro, ecc.
> 5. Conta: numero di equazioni = numero di incognite.

> [!WARNING]
> **Attenzione:** l'attrito statico **non** vale sempre $\mu_s N$. Vale quanto serve per impedire lo scivolamento, fino al massimo $\mu_s N$. Si calcola dalle equazioni e poi si verifica $\abs{f_s} \le \mu_s N$.

**Esempio: piano inclinato con attrito.** Un blocco di massa $m$ scende lungo un piano inclinato di $\theta$ con attrito dinamico $\mu_d$. Con l'asse $x$ lungo il piano verso il basso e $y$ perpendicolare:
$$
\begin{cases}
x:\ \ m g\sin\theta - \mu_d N = m a \\
y:\ \ N - m g\cos\theta = 0
\end{cases}
$$
Dalla seconda $N = mg\cos\theta$; sostituendo nella prima:
$$a = g\,(\sin\theta - \mu_d\cos\theta).$$
Il blocco fermo resta fermo finché $\tan\theta \le \mu_s$ (condizione $mg\sin\theta \le \mu_s mg\cos\theta$).

### 4.2 Forze apparenti

In un sistema non inerziale $S'$, moltiplicando per $m$ il [teorema di Coriolis](#_3-moti-relativi):
$$m\vec a\,{}' = \vec F - m\vec a_{\text{tr}} - m\vec a_{\text{Co}}.$$
I termini $-m\vec a_{\text{tr}}$ (che contiene la **centrifuga** $-m\,\vec\omega\times(\vec\omega\times\vec r\,{}')$) e $-2m\,\vec\omega\times\vec v\,{}'$ (**Coriolis**) sono forze apparenti: non hanno reazione, esistono solo per l'osservatore non inerziale.

**Esempio: ascensore.** In un ascensore che accelera verso l'alto con $a$, una bilancia segna $N = m(g + a)$: nel sistema dell'ascensore, alla forza peso si somma la forza apparente $-m\vec a$, diretta verso il basso.

---

## 5. Lavoro ed energia

> [!PREREQ]
> [Leggi di Newton](#_4-leggi-di-newton-e-forze). Analisi II: integrali curvilinei, gradiente, campi conservativi.

> [!DEF]
> **Lavoro.** Il lavoro di una forza $\vec F$ lungo una curva $\gamma$ da $A$ a $B$ è
> $$W_{A\to B} = \int_\gamma \vec F \cdot \dd\vec r.$$
> La **potenza** è $P = \dfrac{\dd W}{\dd t} = \vec F \cdot \vec v$.

> [!THM]
> **Teorema dell'energia cinetica (delle forze vive).** Detta $K = \tfrac12 m v^2$:
> $$W_{A\to B}^{\text{tot}} = K_B - K_A,$$
> dove $W^{\text{tot}}$ è il lavoro della **risultante** di tutte le forze.

**Dimostrazione.** Con $\dd\vec r = \vec v\dd t$ e la seconda legge $\vec F = m\dot{\vec v}$:
$$
\begin{aligned}
W &= \int_{t_A}^{t_B} \vec F\cdot\vec v\dd t \\
&= \int_{t_A}^{t_B} m\,\dot{\vec v}\cdot\vec v\dd t \\
&= \int_{t_A}^{t_B} \frac{\dd}{\dd t}\Big(\tfrac12 m\,\vec v\cdot\vec v\Big)\dd t \\
&= K_B - K_A,
\end{aligned}
$$
dove nel terzo passaggio si usa $\frac{\dd}{\dd t}(\vec v\cdot\vec v) = 2\,\vec v\cdot\dot{\vec v}$ e nell'ultimo il teorema fondamentale del calcolo. $\square$

> [!DEF]
> **Forza conservativa ed energia potenziale.** $\vec F$ è conservativa se il lavoro da $A$ a $B$ non dipende dal percorso (equivalentemente: è nullo su ogni percorso chiuso). In tal caso esiste $U$ con
> $$\vec F = -\nabla U, \qquad W_{A\to B} = U(A) - U(B).$$

| Forza | Energia potenziale |
|---|---|
| Peso | $U = m g\, h$ |
| Elastica | $U = \tfrac12 k\,(\ell-\ell_0)^2$ |
| Gravitazionale | $U = -\dfrac{G M m}{r}$ |

> [!THM]
> **Conservazione dell'energia meccanica.** Detta $E = K + U$, dove $U$ è l'energia potenziale delle forze conservative:
> $$E_B - E_A = W^{\text{nc}}_{A\to B},$$
> il lavoro delle forze **non** conservative. Se queste non compiono lavoro, $E$ si conserva.

**Dimostrazione.** Si spezza $W^{\text{tot}} = W^{\text{c}} + W^{\text{nc}}$. Per il teorema dell'energia cinetica $K_B - K_A = W^{\text{c}} + W^{\text{nc}}$, e per definizione di energia potenziale $W^{\text{c}} = U_A - U_B$. Riordinando si ha la tesi. $\square$

> [!TIP]
> **Intuizione:** la normale e la tensione di un pendolo sono non conservative ma **non compiono lavoro** (sono perpendicolari allo spostamento): l'energia si conserva lo stesso. L'attrito dinamico invece compie lavoro negativo $W = -\mu_d N\, d$ su un tratto di lunghezza $d$.

> [!TIP]
> **Equilibrio e stabilità in 1D.** Con $F = -U'(x)$, i punti di equilibrio sono gli zeri di $U'$. Sono **stabili** se $U''(x_0) > 0$ (minimo) e instabili se $U''(x_0) < 0$. Vicino a un minimo stabile il moto è un'oscillazione con $\omega = \sqrt{U''(x_0)/m}$ ([oscillatore armonico](#_8-oscillazioni)).

---

## 6. Quantità di moto e momento angolare

> [!PREREQ]
> [Leggi di Newton](#_4-leggi-di-newton-e-forze), [prodotto vettoriale](#_1-grandezze-fisiche-e-vettori).

> [!DEF]
> **Quantità di moto e impulso.** $\vec p = m\vec v$. L'impulso di una forza tra $t_1$ e $t_2$ è $\vec J = \int_{t_1}^{t_2} \vec F\dd t$.

> [!THM]
> **Teorema dell'impulso.** $\vec F = \dfrac{\dd \vec p}{\dd t}$, quindi $\vec J = \Delta\vec p$.

È la seconda legge scritta per $m$ costante, integrata nel tempo.

> [!DEF]
> **Momento angolare e momento di una forza** rispetto a un polo $O$:
> $$\vec L_O = \vec r \times m\vec v, \qquad \vec M_O = \vec r \times \vec F,$$
> con $\vec r$ vettore da $O$ al punto.

> [!THM]
> **Teorema del momento angolare.** Se il polo $O$ è fisso in un sistema inerziale:
> $$\frac{\dd \vec L_O}{\dd t} = \vec M_O.$$

**Dimostrazione.** Per la regola del prodotto:
$$
\begin{aligned}
\frac{\dd \vec L_O}{\dd t} &= \dot{\vec r} \times m\vec v + \vec r \times m\dot{\vec v} \\
&= \vec v \times m\vec v + \vec r \times \vec F \\
&= \vec 0 + \vec M_O,
\end{aligned}
$$
perché il prodotto vettoriale di vettori paralleli è nullo. $\square$

> [!THM]
> **Forze centrali.** Se $\vec F$ è sempre diretta verso un centro fisso $O$, allora $\vec M_O = \vec 0$ e $\vec L_O$ si conserva. Di conseguenza:
> - il moto avviene in un **piano** (quello perpendicolare a $\vec L_O$);
> - vale la **legge delle aree**: $\dfrac{\dd A}{\dd t} = \dfrac{L}{2m}$ è costante.

**Dimostrazione della legge delle aree.** In un tempo $\dd t$ il raggio vettore spazza il triangolo di lati $\vec r$ e $\vec v\dd t$, di area
$$\dd A = \tfrac12 \abs{\vec r \times \vec v\dd t} = \frac{L}{2m}\dd t. \qquad \square$$

---

## 7. Gravitazione

> [!PREREQ]
> [Energia potenziale](#_5-lavoro-ed-energia), [forze centrali](#_6-quantità-di-moto-e-momento-angolare), [moto circolare](#_2-cinematica-del-punto).

> [!THM]
> **Legge di gravitazione universale.**
> $$\vec F = -\frac{G M m}{r^2}\,\hat r, \qquad G \approx 6{,}674\cdot 10^{-11}\,\mathrm{N\,m^2/kg^2}.$$
> È centrale e conservativa, con $U(r) = -\dfrac{GMm}{r}$ (zero all'infinito).

**Verifica di $U$.** $F_r = -\dfrac{\dd U}{\dd r} = -\dfrac{GMm}{r^2}$, come richiesto. Vicino alla superficie terrestre, con $r = R_T + h$ e $h \ll R_T$, lo sviluppo di Taylor dà $U \approx \text{cost} + m g h$ con $g = GM_T/R_T^2$.

### 7.1 Orbite circolari e terza legge di Keplero

Per un'orbita circolare la gravità fornisce la forza centripeta:
$$\frac{GMm}{r^2} = m\frac{v^2}{r} \quad\Longrightarrow\quad v^2 = \frac{GM}{r}.$$

Con $v = 2\pi r/T$:
$$T^2 = \frac{4\pi^2}{GM}\, r^3 \qquad \text{(terza legge di Keplero)}.$$

L'energia meccanica dell'orbita circolare è
$$
\begin{aligned}
E &= \tfrac12 m v^2 - \frac{GMm}{r} \\
&= \frac{GMm}{2r} - \frac{GMm}{r} \\
&= -\frac{GMm}{2r} < 0 .
\end{aligned}
$$

> [!NOTE]
> Le tre leggi di Keplero: (1) le orbite sono ellissi con il Sole in un fuoco; (2) il raggio vettore spazza aree uguali in tempi uguali (è la [legge delle aree](#_6-quantità-di-moto-e-momento-angolare)); (3) $T^2 \propto a^3$, con $a$ semiasse maggiore. Per un'ellisse $E = -GMm/(2a)$.

### 7.2 Velocità di fuga

Un corpo sfugge al campo se arriva all'infinito con $K \ge 0$, cioè se $E \ge 0$:
$$\tfrac12 m v_f^2 - \frac{GMm}{R} = 0 \quad\Longrightarrow\quad v_f = \sqrt{\frac{2GM}{R}}.$$
Per la Terra $v_f \approx 11{,}2\,\mathrm{km/s}$.

> [!WARNING]
> **Attenzione:** $U = -GMm/r$ è negativa. Un'energia totale negativa significa orbita **legata**, non un errore di calcolo.

**🎬 In movimento.** Il pianeta sull'ellisse: gli spicchi percorsi in tempi uguali hanno tutti la stessa area, quindi vicino al Sole il pianeta corre e lontano rallenta.

<div class="anim" id="anim-keplero" data-anim="keplero">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 8. Oscillazioni

> [!PREREQ]
> [Forza elastica](#_4-leggi-di-newton-e-forze), [equilibrio stabile](#_5-lavoro-ed-energia). Analisi: equazioni differenziali lineari del secondo ordine a coefficienti costanti.

### 8.1 Oscillatore armonico semplice

Una massa $m$ su una molla di costante $k$ soddisfa $m\ddot x = -kx$, cioè
$$\ddot x + \omega_0^2\, x = 0, \qquad \omega_0 = \sqrt{\frac{k}{m}}.$$

> [!THM]
> **Soluzione generale.** $x(t) = A\cos(\omega_0 t + \varphi)$, con $A$ e $\varphi$ fissati dalle condizioni iniziali:
> $$A = \sqrt{x_0^2 + \frac{v_0^2}{\omega_0^2}}, \qquad \tan\varphi = -\frac{v_0}{\omega_0 x_0}.$$
> Il periodo $T = 2\pi/\omega_0$ **non dipende dall'ampiezza** (isocronismo).

L'energia si conserva e vale $E = \tfrac12 k A^2$: si scambia tra cinetica e potenziale.

**Pendolo semplice.** Per un filo di lunghezza $\ell$, la componente tangenziale della seconda legge dà $m\ell\ddot\theta = -mg\sin\theta$. Per piccole oscillazioni ($\sin\theta \approx \theta$):
$$\ddot\theta + \frac{g}{\ell}\,\theta = 0 \quad\Longrightarrow\quad T = 2\pi\sqrt{\frac{\ell}{g}}.$$

### 8.2 Oscillatore smorzato

Con forza viscosa $-b\dot x$ e posto $\gamma = b/(2m)$:
$$\ddot x + 2\gamma\,\dot x + \omega_0^2\, x = 0.$$
L'equazione caratteristica $\lambda^2 + 2\gamma\lambda + \omega_0^2 = 0$ ha radici $\lambda = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$. Tre casi:

| Regime | Condizione | Soluzione |
|---|---|---|
| Sottosmorzato | $\gamma < \omega_0$ | $A e^{-\gamma t}\cos(\omega_1 t + \varphi)$, $\ \omega_1 = \sqrt{\omega_0^2 - \gamma^2}$ |
| Critico | $\gamma = \omega_0$ | $(c_1 + c_2 t)\,e^{-\gamma t}$ |
| Sovrasmorzato | $\gamma > \omega_0$ | $c_1 e^{\lambda_1 t} + c_2 e^{\lambda_2 t}$, $\ \lambda_{1,2} < 0$ |

**🎬 In movimento.** Muovi $\gamma$ con $\omega_0 = 2$: sotto $2$ la massa oscilla dentro l'inviluppo $\pm e^{-\gamma t}$, a $\gamma = 2$ (critico) torna a zero nel modo più rapido senza oscillare, sopra $2$ torna a zero più lentamente.

<div class="anim" id="anim-oscillatore" data-anim="oscillatore" data-preset="0.3">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

### 8.3 Oscillatore forzato e risonanza

Con forzante $F_0\cos(\omega t)$, a regime (esaurito il transitorio) $x(t) = A(\omega)\cos(\omega t - \delta)$ con
$$
\begin{aligned}
A(\omega) &= \frac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2 + 4\gamma^2\omega^2}}, \\
\tan\delta &= \frac{2\gamma\omega}{\omega_0^2 - \omega^2}.
\end{aligned}
$$

> [!TIP]
> **Intuizione:** l'ampiezza è massima vicino a $\omega = \omega_0$ (**risonanza**), esattamente in $\omega_R = \sqrt{\omega_0^2 - 2\gamma^2}$. Meno smorzamento, picco più alto e più stretto.

---

## 9. Sistemi di punti materiali

> [!PREREQ]
> [Quantità di moto e momento angolare](#_6-quantità-di-moto-e-momento-angolare), [terza legge](#_4-leggi-di-newton-e-forze).

> [!DEF]
> **Centro di massa.** Per $N$ punti di masse $m_i$ e posizioni $\vec r_i$, con $M = \sum_i m_i$:
> $$\vec r_{\text{CM}} = \frac{1}{M}\sum_{i=1}^N m_i\,\vec r_i.$$
> Per un corpo continuo di densità $\rho$: $\vec r_{\text{CM}} = \frac1M\int \vec r\,\rho\dd V$.

Derivando, la quantità di moto totale è $\vec P = \sum_i m_i\vec v_i = M\,\vec v_{\text{CM}}$.

> [!THM]
> **Prima equazione cardinale.** $\dfrac{\dd \vec P}{\dd t} = \vec F^{\text{ext}}$, cioè $M\,\vec a_{\text{CM}} = \vec F^{\text{ext}}$.
>
> **Seconda equazione cardinale.** Per un polo $O$ fisso (oppure coincidente con il CM):
> $$\frac{\dd \vec L_O}{\dd t} = \vec M_O^{\text{ext}}.$$

**Dimostrazione della prima.** Sommando le seconde leggi dei singoli punti, $\sum_i \dot{\vec p}_i = \sum_i \vec F_i^{\text{ext}} + \sum_{i\ne j} \vec F_{ij}$. Per la terza legge le forze interne si annullano a coppie ($\vec F_{ij} + \vec F_{ji} = \vec 0$), quindi resta solo la risultante esterna. $\square$

Per la seconda serve anche che le forze interne a coppie stiano sulla congiungente (terza legge in forma forte): così anche i loro momenti si annullano a coppie.

> [!THM]
> **Leggi di conservazione.** Se $\vec F^{\text{ext}} = \vec 0$ si conserva $\vec P$. Se $\vec M^{\text{ext}}_O = \vec 0$ si conserva $\vec L_O$. Vale componente per componente: se la forza esterna è verticale, si conserva $P_x$.

> [!THM]
> **Teoremi di König.** Dette $\vec v_i\,{}'$ le velocità rispetto al CM:
> $$
> \begin{aligned}
> \vec L_O &= \vec r_{\text{CM}} \times M\vec v_{\text{CM}} + \vec L\,{}', \\
> K &= \tfrac12 M v_{\text{CM}}^2 + K',
> \end{aligned}
> $$
> dove $\vec L\,{}'$ e $K'$ sono momento angolare ed energia cinetica **nel sistema del CM**.

**Dimostrazione (energia).** Con $\vec v_i = \vec v_{\text{CM}} + \vec v_i\,{}'$:
$$
\begin{aligned}
K &= \tfrac12\sum_i m_i\,(\vec v_{\text{CM}} + \vec v_i\,{}')^2 \\
&= \tfrac12 M v_{\text{CM}}^2 + \vec v_{\text{CM}}\cdot\sum_i m_i\vec v_i\,{}' + K'.
\end{aligned}
$$
Il termine centrale è nullo perché $\sum_i m_i\vec v_i\,{}' = M\,\vec v\,{}'_{\text{CM}} = \vec 0$: il CM è fermo nel proprio sistema. $\square$

---

## 10. Urti

> [!PREREQ]
> [Conservazione della quantità di moto](#_9-sistemi-di-punti-materiali), [energia cinetica](#_5-lavoro-ed-energia).

Durante un urto le forze interne sono impulsive e molto più grandi di quelle esterne finite (peso, attrito), il cui impulso nell'intervallo brevissimo è trascurabile. Quindi:

> [!THM]
> **In ogni urto si conserva la quantità di moto totale** (approssimazione impulsiva). L'energia cinetica si conserva **solo** negli urti elastici.

### 10.1 Urto elastico unidimensionale

Conservazione di $P$ e di $K$:
$$
\begin{cases}
m_1 v_1 + m_2 v_2 = m_1 v_1' + m_2 v_2' \\
m_1 v_1^2 + m_2 v_2^2 = m_1 v_1'^2 + m_2 v_2'^2
\end{cases}
$$
Riscrivendo come $m_1(v_1 - v_1') = m_2(v_2' - v_2)$ e $m_1(v_1^2 - v_1'^2) = m_2(v_2'^2 - v_2^2)$ e dividendo la seconda per la prima (con $v_1 \ne v_1'$) si ottiene $v_1 + v_1' = v_2 + v_2'$, cioè **la velocità relativa si inverte**. Risolvendo il sistema lineare:
$$
\begin{aligned}
v_1' &= \frac{(m_1-m_2)\,v_1 + 2m_2 v_2}{m_1+m_2}, \\
v_2' &= \frac{(m_2-m_1)\,v_2 + 2m_1 v_1}{m_1+m_2}.
\end{aligned}
$$

> [!TIP]
> **Casi da sapere a memoria** (con $v_2 = 0$): masse uguali, le velocità si scambiano; $m_2 \gg m_1$, il proiettile rimbalza con $v_1' \approx -v_1$; $m_1 \gg m_2$, il bersaglio parte con $v_2' \approx 2v_1$.

### 10.2 Urto completamente anelastico

I corpi restano uniti: $v' = \dfrac{m_1 v_1 + m_2 v_2}{m_1 + m_2}$. L'energia dissipata è
$$\Delta K = -\frac12\,\frac{m_1 m_2}{m_1 + m_2}\,(v_1 - v_2)^2,$$
cioè tutta l'energia cinetica nel sistema del CM ([König](#_9-sistemi-di-punti-materiali)). La quantità $\mu = m_1 m_2/(m_1+m_2)$ è la **massa ridotta**.

> [!WARNING]
> **Attenzione:** nel **pendolo balistico** si separano due fasi. Nell'urto si conserva $P$ ma non l'energia; nella risalita successiva si conserva l'energia ma non $P$ (agisce la tensione). Applicare la conservazione dell'energia all'urto è l'errore più comune.

> [!NOTE]
> Se un corpo è **vincolato** (per esempio un'asta incernierata), durante l'urto la reazione del perno è impulsiva e $\vec P$ **non** si conserva. Si conserva invece il momento angolare rispetto al perno, perché la reazione ha momento nullo rispetto ad esso.

**🎬 In movimento.** Due carrelli che si urtano con coefficiente di restituzione $e$ regolabile: la quantità di moto totale resta costante, l'energia cinetica solo se l'urto è elastico.

<div class="anim" id="anim-urti" data-anim="urti">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 11. Corpo rigido

> [!PREREQ]
> [Equazioni cardinali e König](#_9-sistemi-di-punti-materiali), [moto circolare](#_2-cinematica-del-punto).

> [!DEF]
> **Corpo rigido:** sistema in cui le distanze tra i punti restano costanti. Il suo atto di moto è $\vec v_P = \vec v_A + \vec\omega \times (\vec r_P - \vec r_A)$ per ogni coppia di punti $P, A$: un'unica $\vec\omega$ per tutto il corpo.

### 11.1 Momento d'inerzia

> [!DEF]
> **Momento d'inerzia rispetto a un asse.** Detta $d_i$ la distanza del punto $i$ dall'asse:
> $$I = \sum_i m_i d_i^2 \qquad\text{oppure}\qquad I = \int d^2\,\dd m.$$

| Corpo (massa $M$) | Asse | $I$ |
|---|---|---|
| Anello sottile, raggio $R$ | asse di simmetria | $MR^2$ |
| Disco o cilindro pieno, raggio $R$ | asse di simmetria | $\tfrac12 MR^2$ |
| Sfera piena, raggio $R$ | diametro | $\tfrac25 MR^2$ |
| Guscio sferico, raggio $R$ | diametro | $\tfrac23 MR^2$ |
| Asta, lunghezza $\ell$ | perpendicolare per il centro | $\tfrac1{12} M\ell^2$ |
| Asta, lunghezza $\ell$ | perpendicolare per un estremo | $\tfrac13 M\ell^2$ |

**Calcolo per il disco.** Si divide il disco (densità superficiale $\sigma = M/(\pi R^2)$) in anelli di raggio $r$ e spessore $\dd r$, di massa $\dd m = \sigma\,2\pi r\dd r$:
$$
\begin{aligned}
I &= \int_0^R r^2\,\sigma\, 2\pi r\dd r \\
&= 2\pi\sigma\,\frac{R^4}{4} \\
&= \frac{2\pi M}{\pi R^2}\cdot\frac{R^4}{4} = \frac12 MR^2 .
\end{aligned}
$$

> [!THM]
> **Teorema di Huygens–Steiner.** Se $I_{\text{CM}}$ è il momento rispetto a un asse per il CM e $a$ è parallelo a distanza $d$:
> $$I_a = I_{\text{CM}} + M d^2.$$

**Dimostrazione.** Sia l'asse per il CM l'asse $z$ e l'asse $a$ passante per $(d, 0)$ nel piano $xy$. La distanza al quadrato di un punto da $a$ è $(x-d)^2 + y^2$:
$$
\begin{aligned}
I_a &= \sum_i m_i\big[(x_i - d)^2 + y_i^2\big] \\
&= \sum_i m_i (x_i^2 + y_i^2) - 2d\sum_i m_i x_i + d^2\sum_i m_i \\
&= I_{\text{CM}} - 0 + M d^2,
\end{aligned}
$$
perché $\sum_i m_i x_i = M x_{\text{CM}} = 0$. $\square$

*Verifica:* per l'asta, $\tfrac1{12}M\ell^2 + M(\ell/2)^2 = \tfrac13 M\ell^2$. ✓

### 11.2 Rotazione attorno a un asse fisso

Per un asse fisso $z$, $L_z = I\omega$ e la seconda cardinale proiettata sull'asse dà
$$I\,\alpha = M_z^{\text{ext}}.$$
L'energia cinetica è $K = \tfrac12 I\omega^2$ e la potenza dei momenti è $P = M_z\,\omega$.

> [!NOTE]
> **Analogie traslazione–rotazione.** $x \leftrightarrow \theta$, $v \leftrightarrow \omega$, $m \leftrightarrow I$, $F \leftrightarrow M$, $p \leftrightarrow L$, $\tfrac12 m v^2 \leftrightarrow \tfrac12 I\omega^2$. Se ti ricordi una formula da una parte, hai quella dall'altra.

**Pendolo fisico.** Un corpo sospeso in un punto a distanza $d$ dal CM: $I\ddot\theta = -Mgd\sin\theta$. Per piccole oscillazioni
$$T = 2\pi\sqrt{\frac{I}{Mgd}},$$
dove $I$ è rispetto al punto di sospensione (usa [Steiner](#_11-corpo-rigido)).

### 11.3 Rotolamento puro

> [!DEF]
> **Rotolamento senza strisciamento:** il punto di contatto ha velocità nulla. Per un corpo di raggio $R$ su un piano fermo: $v_{\text{CM}} = \omega R$ e $a_{\text{CM}} = \alpha R$.

Per [König](#_9-sistemi-di-punti-materiali):
$$K = \tfrac12 M v_{\text{CM}}^2 + \tfrac12 I_{\text{CM}}\,\omega^2 = \tfrac12\Big(M + \frac{I_{\text{CM}}}{R^2}\Big)v_{\text{CM}}^2.$$

**Esempio: corpo che rotola giù da un piano inclinato.** Le forze sono peso, normale e attrito statico $f$ (verso l'alto lungo il piano). Prima cardinale lungo il piano e seconda rispetto al CM:
$$
\begin{cases}
M g\sin\theta - f = M a \\
f R = I_{\text{CM}}\,\alpha = I_{\text{CM}}\,a/R
\end{cases}
$$
Dalla seconda $f = I_{\text{CM}}\,a/R^2$; sostituendo nella prima:
$$a = \frac{g\sin\theta}{1 + I_{\text{CM}}/(MR^2)}.$$
Per un cilindro pieno $a = \tfrac23 g\sin\theta$, per una sfera piena $a = \tfrac57 g\sin\theta$.

*Verifica con l'energia:* l'attrito statico non compie lavoro (il punto di contatto è fermo), quindi $Mgh = \tfrac12(M + I_{\text{CM}}/R^2)v^2$. Con $h = s\sin\theta$ e $v^2 = 2as$ si ritrova la stessa $a$. ✓

> [!WARNING]
> **Attenzione:** nel rotolamento puro l'attrito è **statico** e va trattato come incognita. Alla fine verifica $f \le \mu_s N$: se non è vero, il corpo striscia e le equazioni cambiano ($f = \mu_d N$ e $v \ne \omega R$).

---

## 12. Statica

> [!PREREQ]
> [Equazioni cardinali](#_9-sistemi-di-punti-materiali).

> [!THM]
> **Condizioni di equilibrio del corpo rigido.** Un corpo rigido inizialmente fermo resta in equilibrio se e solo se
> $$\vec F^{\text{ext}} = \vec 0 \qquad\text{e}\qquad \vec M^{\text{ext}}_O = \vec 0.$$
> Se la risultante è nulla, il momento non dipende dal polo: scegli $O$ dove agiscono più forze incognite, così spariscono dall'equazione dei momenti.

**Esempio: scala appoggiata.** Una scala di lunghezza $\ell$ e massa $m$ è appoggiata a un muro liscio, con angolo $\theta$ rispetto al pavimento scabro (coefficiente $\mu_s$). Forze: peso nel centro, $N_1$ e attrito $f$ al pavimento, $N_2$ orizzontale al muro.
$$
\begin{cases}
\text{orizzontale: } f = N_2 \\
\text{verticale: } N_1 = m g \\
\text{momenti al piede: } N_2\,\ell\sin\theta = m g\,\tfrac{\ell}{2}\cos\theta
\end{cases}
$$
Quindi $f = \dfrac{mg}{2\tan\theta}$. La condizione $f \le \mu_s N_1$ dà
$$\tan\theta \ge \frac{1}{2\mu_s}.$$

---

## 13. Fluidi

> [!PREREQ]
> [Leggi di Newton](#_4-leggi-di-newton-e-forze), [lavoro ed energia](#_5-lavoro-ed-energia).

> [!DEF]
> **Pressione:** $p = \dfrac{\dd F_\perp}{\dd A}$, in pascal ($1\,\mathrm{Pa} = 1\,\mathrm{N/m^2}$; $1\,\mathrm{atm} \approx 1{,}013\cdot 10^5\,\mathrm{Pa}$). In un fluido in quiete la pressione in un punto non dipende dall'orientazione della superficie.

> [!THM]
> **Legge di Stevino.** In un fluido incomprimibile di densità $\rho$, in quiete nel campo di gravità:
> $$p(h) = p_0 + \rho g h,$$
> con $h$ profondità sotto la superficie dove la pressione è $p_0$.

**Dimostrazione.** Si considera un cilindretto verticale di base $A$ e altezza $\dd z$. All'equilibrio, le forze di pressione sulle basi bilanciano il peso:
$$p(z)A - p(z + \dd z)A = \rho g A\dd z \;\Longrightarrow\; \frac{\dd p}{\dd z} = -\rho g.$$
Integrando con $\rho$ costante si ha la tesi ($h = -z$ misurata dalla superficie). $\square$

Conseguenze: **principio di Pascal** (un aumento di pressione si trasmette inalterato in tutto il fluido: torchio idraulico $F_2/F_1 = A_2/A_1$) e **vasi comunicanti**.

> [!THM]
> **Principio di Archimede.** Un corpo immerso riceve una spinta verso l'alto pari al peso del fluido spostato:
> $$S = \rho_{\text{fl}}\, g\, V_{\text{imm}}.$$

**Dimostrazione.** Si sostituisca il corpo con fluido della stessa forma: quel fluido è in equilibrio, quindi le forze di pressione sul suo contorno bilanciano il suo peso $\rho_{\text{fl}}gV$. Le forze di pressione dipendono solo dalla superficie, non da cosa c'è dentro: sono le stesse sul corpo. $\square$

Un corpo galleggia con frazione immersa $V_{\text{imm}}/V = \rho_{\text{corpo}}/\rho_{\text{fl}}$ (bilancio peso = spinta).

> [!THM]
> **Equazione di continuità.** In un fluido incomprimibile in moto stazionario, la portata è costante lungo un tubo di flusso:
> $$Q = A_1 v_1 = A_2 v_2.$$
>
> **Teorema di Bernoulli.** Per un fluido ideale (incomprimibile, non viscoso) in moto stazionario, lungo una linea di corrente:
> $$p + \tfrac12\rho v^2 + \rho g z = \text{costante}.$$

**Dimostrazione (Bernoulli).** Si applica il [teorema dell'energia cinetica](#_5-lavoro-ed-energia) al fluido tra due sezioni in un tempo $\dd t$. Entra a sinistra ed esce a destra lo stesso volume $\dd V = A_1v_1\dd t = A_2v_2\dd t$, di massa $\rho\dd V$. Le forze di pressione compiono lavoro $(p_1 - p_2)\dd V$, la gravità $-\rho\dd V\,g(z_2 - z_1)$. La variazione di energia cinetica è $\tfrac12\rho\dd V(v_2^2 - v_1^2)$. Uguagliando e dividendo per $\dd V$ si ottiene la tesi. $\square$

**Teorema di Torricelli.** Da un foro a profondità $h$ sotto il pelo libero di un serbatoio ampio (velocità del pelo trascurabile, pressione atmosferica sopra e al foro):
$$v = \sqrt{2gh}.$$

> [!WARNING]
> **Attenzione:** Bernoulli richiede di usare **le stesse unità di pressione** ovunque e di includere $p_0$ dove il fluido è esposto all'aria. In un tubo che si restringe (Venturi) la velocità aumenta e la pressione **diminuisce**.

---

## 14. Temperatura, calore e primo principio

> [!PREREQ]
> [Lavoro ed energia](#_5-lavoro-ed-energia). Analisi: differenziali esatti e non esatti.

> [!DEF]
> **Principio zero.** Se $A$ è in equilibrio termico con $C$ e $B$ è in equilibrio termico con $C$, allora $A$ e $B$ sono in equilibrio termico tra loro. È ciò che rende la temperatura una grandezza ben definita. Scala Kelvin: $T[\mathrm K] = t[^\circ\mathrm C] + 273{,}15$.

> [!DEF]
> **Calore e capacità termica.** Il calore $Q$ è energia scambiata per differenza di temperatura. Per un corpo di massa $m$ e calore specifico $c$: $Q = m c\,\Delta T$. Nei cambiamenti di fase, a temperatura costante: $Q = m\lambda$ ($\lambda$ calore latente).

> [!THM]
> **Primo principio della termodinamica.** Esiste una funzione di stato $U$ (energia interna) tale che, per ogni trasformazione,
> $$\Delta U = Q - W,$$
> dove $Q$ è il calore **assorbito** dal sistema e $W$ il lavoro **compiuto** dal sistema. In forma infinitesima: $\dd U = \delta Q - \delta W$.

Il lavoro di un fluido che si espande in modo quasistatico è $\delta W = p\dd V$, quindi
$$W = \int_{V_A}^{V_B} p\dd V,$$
l'area sotto la curva nel piano $(V, p)$.

> [!WARNING]
> **Attenzione:** $Q$ e $W$ **non** sono funzioni di stato: dipendono dalla trasformazione. $\Delta U$ invece dipende solo dagli stati iniziale e finale. Controlla sempre la convenzione di segno del tuo docente (alcuni testi scrivono $\Delta U = Q + W$ con $W$ lavoro *subito*).

**Calorimetria (equilibrio termico).** Due corpi isolati dall'esterno raggiungono la temperatura comune
$$T_e = \frac{m_1 c_1 T_1 + m_2 c_2 T_2}{m_1 c_1 + m_2 c_2},$$
da $Q_1 + Q_2 = 0$.

---

## 15. Gas perfetti e trasformazioni

> [!PREREQ]
> [Primo principio](#_14-temperatura-calore-e-primo-principio).

> [!DEF]
> **Equazione di stato dei gas perfetti.** $pV = nRT$, con $R \approx 8{,}314\,\mathrm{J/(mol\,K)}$.
>
> **Energia interna.** Per un gas perfetto $U$ dipende solo da $T$: $U = n c_V T$, con $c_V = \tfrac32 R$ (monoatomico) o $\tfrac52 R$ (biatomico).

> [!THM]
> **Relazione di Mayer.** $c_p - c_V = R$. Si pone $\gamma = c_p/c_V$: vale $\tfrac53$ per i monoatomici e $\tfrac75$ per i biatomici.

**Dimostrazione.** A pressione costante, $\delta Q = n c_p\dd T$ e $\delta W = p\dd V = nR\dd T$ (differenziando $pV = nRT$ a $p$ costante). Per il primo principio, $n c_V\dd T = n c_p\dd T - nR\dd T$, perché $\dd U = n c_V\dd T$ vale per **ogni** trasformazione di un gas perfetto. Semplificando, $c_p - c_V = R$. $\square$

### 15.1 Le trasformazioni fondamentali (quasistatiche)

| Trasformazione | Legge | $W$ | $Q$ | $\Delta U$ |
|---|---|---|---|---|
| Isocora | $V$ cost. | $0$ | $nc_V\Delta T$ | $nc_V\Delta T$ |
| Isobara | $p$ cost. | $p\,\Delta V$ | $nc_p\Delta T$ | $nc_V\Delta T$ |
| Isoterma | $pV$ cost. | $nRT\ln\dfrac{V_B}{V_A}$ | $= W$ | $0$ |
| Adiabatica | $pV^\gamma$ cost. | $-nc_V\Delta T$ | $0$ | $nc_V\Delta T$ |

**Lavoro nell'isoterma.** Con $p = nRT/V$ e $T$ costante:
$$W = \int_{V_A}^{V_B}\frac{nRT}{V}\dd V = nRT\ln\frac{V_B}{V_A}.$$

> [!THM]
> **Adiabatica reversibile (Poisson).** $pV^\gamma = \text{cost}$, equivalentemente $TV^{\gamma-1} = \text{cost}$.

**Dimostrazione.** Con $\delta Q = 0$, il primo principio dà $n c_V\dd T = -p\dd V$. Differenziando $pV = nRT$: $p\dd V + V\dd p = nR\dd T$. Ricavando $n\dd T = -p\dd V/c_V$ e sostituendo:
$$
\begin{aligned}
p\dd V + V\dd p &= -\frac{R}{c_V}\,p\dd V \\
V\dd p &= -\Big(1 + \frac{c_p - c_V}{c_V}\Big)p\dd V \\
\frac{\dd p}{p} &= -\gamma\,\frac{\dd V}{V},
\end{aligned}
$$
usando Mayer. Integrando, $\ln p = -\gamma\ln V + \text{cost}$, cioè $pV^\gamma = \text{cost}$. $\square$

> [!WARNING]
> **Attenzione:** nell'**espansione libera** (gas che si espande nel vuoto) $Q = 0$ e $W = 0$, quindi $\Delta U = 0$ e $T$ non cambia. Ma **non** è un'adiabatica reversibile: $pV^\gamma$ non vale, perché la trasformazione non è quasistatica.

---

## 16. Secondo principio, macchine termiche, entropia

> [!PREREQ]
> [Primo principio](#_14-temperatura-calore-e-primo-principio), [trasformazioni dei gas perfetti](#_15-gas-perfetti-e-trasformazioni).

> [!DEF]
> **Macchina termica:** sistema che compie un ciclo, assorbendo $Q_A > 0$ e cedendo $\abs{Q_C}$, e producendo il lavoro $W = Q_A - \abs{Q_C}$ (in un ciclo $\Delta U = 0$). Il **rendimento** è
> $$\eta = \frac{W}{Q_A} = 1 - \frac{\abs{Q_C}}{Q_A}.$$

> [!THM]
> **Secondo principio.**
> - **Kelvin–Planck:** è impossibile una trasformazione il cui **unico** risultato sia trasformare in lavoro il calore preso da una sola sorgente.
> - **Clausius:** è impossibile una trasformazione il cui **unico** risultato sia trasferire calore da un corpo più freddo a uno più caldo.
>
> I due enunciati sono equivalenti.

**Equivalenza (schema).** Se esistesse una macchina che viola Clausius, la si potrebbe accoppiare a una macchina ordinaria che cede alla sorgente fredda proprio il calore che la prima le sottrae: il sistema complessivo prenderebbe calore dalla sola sorgente calda e lo convertirebbe in lavoro, violando Kelvin. Il viceversa si prova in modo analogo, usando il lavoro della macchina "anti-Kelvin" per azionare un frigorifero. $\square$

### 16.1 Ciclo di Carnot

Due isoterme (a $T_1 > T_2$) e due adiabatiche reversibili. Con il gas perfetto:

- isoterma a $T_1$ da $V_A$ a $V_B$: $Q_1 = nRT_1\ln(V_B/V_A)$;
- isoterma a $T_2$ da $V_C$ a $V_D$: $Q_2 = nRT_2\ln(V_D/V_C) < 0$;
- le adiabatiche danno $T_1 V_B^{\gamma-1} = T_2 V_C^{\gamma-1}$ e $T_1 V_A^{\gamma-1} = T_2 V_D^{\gamma-1}$; dividendo, $V_B/V_A = V_C/V_D$.

Quindi $\abs{Q_2}/Q_1 = T_2/T_1$ e

> [!THM]
> **Teorema di Carnot.** Tutte le macchine reversibili che lavorano tra due sorgenti $T_1 > T_2$ hanno lo stesso rendimento
> $$\eta_{\text{rev}} = 1 - \frac{T_2}{T_1},$$
> e nessuna macchina tra le stesse sorgenti ha rendimento maggiore: $\eta \le \eta_{\text{rev}}$.

> [!NOTE]
> **Frigoriferi.** Il coefficiente di prestazione è $\text{COP} = \dfrac{Q_2}{\abs{W}}$, al massimo $\dfrac{T_2}{T_1 - T_2}$ per un frigorifero reversibile.

### 16.2 Entropia

> [!THM]
> **Disuguaglianza di Clausius.** Per ogni ciclo, $\displaystyle\oint\frac{\delta Q}{T} \le 0$, con l'uguaglianza se e solo se il ciclo è reversibile.

Dall'uguaglianza nei cicli reversibili segue che $\delta Q_{\text{rev}}/T$ è un differenziale esatto: esiste una funzione di stato $S$, l'**entropia**, con
$$\Delta S = S_B - S_A = \int_A^B \frac{\delta Q_{\text{rev}}}{T},$$
calcolato lungo **una qualsiasi** trasformazione reversibile da $A$ a $B$.

> [!THM]
> **Principio di aumento dell'entropia.** Per un sistema isolato, $\Delta S \ge 0$, con l'uguaglianza solo per trasformazioni reversibili. L'entropia dell'universo (sistema più ambiente) non diminuisce mai.

**Variazioni di entropia da sapere:**

| Situazione | $\Delta S$ |
|---|---|
| Gas perfetto da $(T_A, V_A)$ a $(T_B, V_B)$ | $nc_V\ln\dfrac{T_B}{T_A} + nR\ln\dfrac{V_B}{V_A}$ |
| Corpo di capacità $C$ da $T_A$ a $T_B$ | $C\ln\dfrac{T_B}{T_A}$ |
| Sorgente a $T$ che assorbe $Q$ | $\dfrac{Q}{T}$ |
| Cambiamento di fase a $T$ | $\dfrac{m\lambda}{T}$ |

**Derivazione per il gas perfetto.** Su una trasformazione reversibile, dal primo principio $\delta Q = nc_V\dd T + p\dd V$, e $p/T = nR/V$:
$$\dd S = \frac{\delta Q}{T} = nc_V\frac{\dd T}{T} + nR\frac{\dd V}{V}.$$
Integrando si ottiene la formula in tabella. Siccome $S$ è funzione di stato, vale anche per trasformazioni irreversibili tra gli stessi stati.

> [!TIP]
> **Strategia di attacco per $\Delta S$ in una trasformazione irreversibile:** (1) individua stato iniziale e finale; (2) immagina una trasformazione **reversibile** qualsiasi che li collega; (3) calcola $\int \delta Q/T$ su quella. Per l'universo somma i contributi di sistema e sorgenti.

**Esempio: espansione libera.** $n$ moli raddoppiano il volume nel vuoto: $T$ resta uguale ([sezione 15](#_15-gas-perfetti-e-trasformazioni)), quindi
$$\Delta S = nR\ln 2 > 0,$$
mentre l'ambiente non scambia nulla. L'entropia dell'universo è aumentata: la trasformazione è irreversibile. ✓
