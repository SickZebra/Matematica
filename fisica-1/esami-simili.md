# 🏋️ Fisica generale I – Esercizi simili

Esercizi di allenamento nello stile degli scritti di Fisica I. **Prova da solo**, poi apri lo svolgimento. Dove non indicato, usa $g = 9{,}8\,\mathrm{m/s^2}$.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello dei compiti tipici: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/fisica-1/esami-svolti.md).

**Indice**

- Cinematica e dinamica del punto: esercizi 1–3
- Energia e oscillazioni: esercizi 4–5
- Urti: esercizio 6
- Corpo rigido: esercizi 7–8
- Gravitazione: esercizio 9
- Fluidi: esercizi 10–11
- Termodinamica: esercizi 12–13

---

## Cinematica e dinamica del punto

### Esercizio 1 ⭐ Lancio orizzontale

Un sasso viene lanciato orizzontalmente dal bordo di una scogliera alta $h = 20\,\mathrm m$ con velocità $v_0 = 10\,\mathrm{m/s}$. Calcolare: (a) il tempo di volo; (b) la distanza orizzontale percorsa; (c) il modulo della velocità all'impatto e l'angolo con l'orizzontale.

<details>
<summary>💡 Suggerimento</summary>

I moti lungo $x$ e lungo $y$ sono indipendenti: lungo $x$ è uniforme, lungo $y$ è una caduta libera partendo da $v_y = 0$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Moto del proiettile](/fisica-1/basi-teoria.md#_2-cinematica-del-punto).

**Passo 1 – Leggi orarie.** Origine al punto di lancio, $y$ verso l'alto:
$$
\begin{cases}
x(t) = v_0\, t \\
y(t) = -\tfrac12 g t^2
\end{cases}
$$

**Passo 2 – Tempo di volo.** Il sasso tocca terra quando $y = -h$:
$$
\begin{aligned}
\tfrac12 g t_v^2 &= h \\
t_v &= \sqrt{\frac{2h}{g}} \\
&= \sqrt{\frac{40}{9{,}8}}\,\mathrm s \approx 2{,}02\,\mathrm s .
\end{aligned}
$$

**Passo 3 – Gittata.**
$$x_v = v_0\, t_v \approx 10 \cdot 2{,}02\,\mathrm m \approx 20{,}2\,\mathrm m.$$

**Passo 4 – Velocità all'impatto.** $v_x = v_0 = 10\,\mathrm{m/s}$, $v_y = -g t_v \approx -19{,}8\,\mathrm{m/s}$:
$$
\begin{aligned}
v &= \sqrt{v_x^2 + v_y^2} \\
&= \sqrt{100 + 392}\,\mathrm{m/s} \\
&\approx 22{,}2\,\mathrm{m/s}.
\end{aligned}
$$
L'angolo sotto l'orizzontale è $\arctan(19{,}8/10) \approx 63^\circ$.

**Verifica con l'energia.** Senza attriti $v^2 = v_0^2 + 2gh = 100 + 392 = 492\,\mathrm{m^2/s^2}$: stesso risultato. ✓

</details>

---

### Esercizio 2 ⭐ Due blocchi, un filo e l'attrito

Un blocco di massa $m_1 = 2\,\mathrm{kg}$ è appoggiato su un tavolo orizzontale con coefficiente di attrito dinamico $\mu_d = 0{,}2$. Un filo ideale, che passa su una carrucola ideale al bordo del tavolo, lo collega a un blocco di massa $m_2 = 1\,\mathrm{kg}$ che pende verticalmente. Il sistema è in moto. Calcolare l'accelerazione e la tensione del filo.

<details>
<summary>💡 Suggerimento</summary>

Due diagrammi di corpo libero, uno per blocco. Il filo inestensibile impone la **stessa** accelerazione in modulo.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Leggi di Newton e metodo standard](/fisica-1/basi-teoria.md#_4-leggi-di-newton-e-forze).

**Passo 1 – Equazioni.** Per $m_1$ (asse orizzontale verso la carrucola) e per $m_2$ (asse verticale verso il basso):
$$
\begin{cases}
m_1:\ \ T - \mu_d m_1 g = m_1 a \\
m_2:\ \ m_2 g - T = m_2 a
\end{cases}
$$
La normale su $m_1$ è $N = m_1 g$ (equilibrio verticale).

**Passo 2 – Sommare per eliminare $T$.**
$$
\begin{aligned}
m_2 g - \mu_d m_1 g &= (m_1 + m_2)\,a \\
a &= \frac{(m_2 - \mu_d m_1)\,g}{m_1 + m_2} \\
&= \frac{(1 - 0{,}4)\cdot 9{,}8}{3}\,\mathrm{m/s^2} \\
&= 1{,}96\,\mathrm{m/s^2}.
\end{aligned}
$$

**Passo 3 – Tensione** dall'equazione di $m_2$:
$$T = m_2(g - a) = 1\cdot 7{,}84\,\mathrm N = 7{,}84\,\mathrm N.$$

**Verifica** sull'equazione di $m_1$: $T - \mu_d m_1 g = 7{,}84 - 3{,}92 = 3{,}92\,\mathrm N$, e $m_1 a = 2\cdot 1{,}96 = 3{,}92\,\mathrm N$. ✓

> [!WARNING]
> **Attenzione:** la tensione **non** è uguale al peso di $m_2$: se lo fosse, $m_2$ non accelererebbe. Vale $T < m_2 g$ perché $m_2$ scende accelerando.

</details>

---

### Esercizio 3 ⭐⭐ Moneta su una piattaforma rotante

Una piattaforma orizzontale ruota con velocità angolare costante $\omega$ attorno a un asse verticale. Una monetina è appoggiata a distanza $r$ dall'asse, con coefficiente di attrito statico $\mu_s$. Trovare la distanza massima $r_{\max}$ alla quale la moneta resta ferma rispetto alla piattaforma. Risolvere sia nel sistema inerziale sia in quello rotante.

<details>
<summary>💡 Suggerimento</summary>

Nel sistema inerziale la moneta fa un moto circolare uniforme: chi fornisce la forza centripeta?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Moto circolare](/fisica-1/basi-teoria.md#_2-cinematica-del-punto), [attrito statico](/fisica-1/basi-teoria.md#_4-leggi-di-newton-e-forze), [forze apparenti](/fisica-1/basi-teoria.md#_4-leggi-di-newton-e-forze).

**Metodo 1 – Sistema inerziale.** La moneta descrive una circonferenza di raggio $r$ con $\omega$ costante: ha accelerazione centripeta $\omega^2 r$. L'unica forza orizzontale è l'attrito statico, quindi
$$f_s = m\omega^2 r.$$
Verticalmente $N = mg$. La condizione di aderenza $f_s \le \mu_s N$ dà
$$
\begin{aligned}
m\omega^2 r &\le \mu_s m g \\
r &\le \frac{\mu_s g}{\omega^2} = r_{\max}.
\end{aligned}
$$

**Metodo 2 – Sistema rotante.** La moneta è ferma: la somma di forze reali e apparenti è nulla. Agisce la centrifuga $m\omega^2 r$ verso l'esterno (Coriolis è nulla perché $\vec v\,{}' = \vec 0$), bilanciata dall'attrito verso l'asse: $f_s = m\omega^2 r$. Si ritrova la stessa condizione. ✓

> [!TIP]
> **Intuizione:** $r_{\max}$ non dipende dalla massa. Raddoppiando $\omega$, la zona "sicura" si riduce a un quarto.

</details>

---

## Energia e oscillazioni

### Esercizio 4 ⭐⭐ Giro della morte

Un carrellino parte da fermo da un'altezza $h$ su una guida liscia che termina in un giro della morte circolare di raggio $R$. (a) Trovare l'altezza minima $h_{\min}$ per cui il carrellino percorre il giro senza staccarsi. (b) Con $h = h_{\min}$, trovare la reazione della guida nel punto più basso.

<details>
<summary>💡 Suggerimento</summary>

Il punto critico è la sommità del giro: lì la guida può solo spingere verso il basso, quindi $N \ge 0$. Collega sommità e partenza con l'energia.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Conservazione dell'energia](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia), [accelerazione centripeta](/fisica-1/basi-teoria.md#_2-cinematica-del-punto).

**Passo 1 – Condizione alla sommità.** Nel punto più alto peso e normale puntano entrambi verso il centro. Seconda legge in direzione radiale:
$$N + mg = m\frac{v_{\text{top}}^2}{R}.$$
Il carrellino resta sulla guida se $N \ge 0$, cioè $v_{\text{top}}^2 \ge gR$.

**Passo 2 – Energia.** La normale non compie lavoro (è perpendicolare alla velocità), quindi l'energia meccanica si conserva tra la partenza e la sommità (quota $2R$):
$$
\begin{aligned}
mgh &= mg\,(2R) + \tfrac12 m v_{\text{top}}^2 \\
v_{\text{top}}^2 &= 2g\,(h - 2R).
\end{aligned}
$$

**Passo 3 – Combinare.**
$$
\begin{aligned}
2g\,(h - 2R) &\ge gR \\
h &\ge \tfrac52 R = h_{\min}.
\end{aligned}
$$

**Passo 4 – Punto più basso.** Con $h = \tfrac52 R$, l'energia dà $v_{\text{bot}}^2 = 2gh = 5gR$. Ora la normale punta verso il centro (in alto) e il peso in basso:
$$
\begin{aligned}
N - mg &= m\frac{v_{\text{bot}}^2}{R} \\
N &= mg + 5mg = 6mg.
\end{aligned}
$$

> [!WARNING]
> **Attenzione:** la condizione **non** è $v_{\text{top}} \ge 0$. Con $v_{\text{top}} = 0$ il carrellino si staccherebbe ben prima della sommità.

</details>

---

### Esercizio 5 ⭐⭐ Blocco contro una molla

Un blocco di massa $m = 0{,}5\,\mathrm{kg}$ scivola su un piano orizzontale liscio con velocità $v_0 = 2\,\mathrm{m/s}$ e urta l'estremo libero di una molla orizzontale di costante $k = 200\,\mathrm{N/m}$, fissata dall'altro lato. Calcolare (a) la compressione massima; (b) il tempo durante il quale il blocco resta a contatto con la molla.

<details>
<summary>💡 Suggerimento</summary>

(a) è conservazione dell'energia. (b) durante il contatto il blocco è un oscillatore armonico: che frazione di periodo dura il contatto?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Energia potenziale elastica](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia), [oscillatore armonico](/fisica-1/basi-teoria.md#_8-oscillazioni).

**Passo 1 – Compressione massima.** Alla compressione massima il blocco è fermo. L'energia si conserva:
$$
\begin{aligned}
\tfrac12 m v_0^2 &= \tfrac12 k\, x_{\max}^2 \\
x_{\max} &= v_0\sqrt{\frac{m}{k}} \\
&= 2\sqrt{\frac{0{,}5}{200}}\,\mathrm m = 0{,}1\,\mathrm m.
\end{aligned}
$$

**Passo 2 – Moto durante il contatto.** Con $x$ la compressione, $m\ddot x = -kx$: è un oscillatore con $\omega_0 = \sqrt{k/m} = 20\,\mathrm{rad/s}$ e $x(t) = x_{\max}\sin(\omega_0 t)$, partendo da $x = 0$ con velocità $v_0$.

**Passo 3 – Durata.** Il blocco si stacca quando la molla torna a lunghezza di riposo, cioè $x = 0$ di nuovo: dopo **mezzo periodo**:
$$\Delta t = \frac{\pi}{\omega_0} = \frac{\pi}{20}\,\mathrm s \approx 0{,}157\,\mathrm s.$$

**Verifica.** Dalla legge oraria, la velocità massima è $x_{\max}\omega_0 = 0{,}1\cdot 20 = 2\,\mathrm{m/s} = v_0$. ✓ Il blocco riparte all'indietro con la stessa velocità in modulo: l'urto con una molla ideale è elastico.

</details>

---

## Urti

### Esercizio 6 ⭐⭐ Pendolo balistico

Un proiettile di massa $m = 10\,\mathrm g$ si conficca in un blocco di legno di massa $M = 2\,\mathrm{kg}$ sospeso a un filo (pendolo balistico). Il blocco risale di $h = 5\,\mathrm{cm}$. Calcolare la velocità del proiettile e la frazione di energia cinetica dissipata nell'urto.

<details>
<summary>💡 Suggerimento</summary>

Due fasi distinte, con due leggi di conservazione diverse. Lavora a ritroso: dalla risalita trovi la velocità subito dopo l'urto.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Urto completamente anelastico](/fisica-1/basi-teoria.md#_10-urti), [conservazione dell'energia](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia).

**Passo 1 – Risalita (si conserva l'energia).** Subito dopo l'urto blocco e proiettile hanno velocità $V$. La tensione non compie lavoro:
$$
\begin{aligned}
\tfrac12 (m+M) V^2 &= (m+M)\, g h \\
V &= \sqrt{2gh} = \sqrt{0{,}98}\,\mathrm{m/s} \approx 0{,}99\,\mathrm{m/s}.
\end{aligned}
$$

**Passo 2 – Urto (si conserva la quantità di moto orizzontale).** Durante l'urto, brevissimo, il filo è verticale e non ha componenti orizzontali:
$$
\begin{aligned}
m v &= (m+M)\,V \\
v &= \frac{m+M}{m}\,V = 201 \cdot 0{,}99\,\mathrm{m/s} \approx 199\,\mathrm{m/s}.
\end{aligned}
$$

**Passo 3 – Energia dissipata.** Il rapporto tra energia cinetica dopo e prima è
$$
\begin{aligned}
\frac{K_f}{K_i} &= \frac{\tfrac12(m+M)V^2}{\tfrac12 m v^2} \\
&= \frac{(m+M)}{m}\cdot\frac{m^2}{(m+M)^2} \\
&= \frac{m}{m+M} \approx 0{,}005.
\end{aligned}
$$
Quindi si dissipa il $\frac{M}{m+M} \approx 99{,}5\%$ dell'energia.

> [!WARNING]
> **Attenzione:** imporre $\tfrac12 m v^2 = (m+M)gh$ è sbagliato: darebbe $v \approx 14\,\mathrm{m/s}$, un errore di più di un fattore $14$.

</details>

---

## Corpo rigido

### Esercizio 7 ⭐⭐ Carrucola con massa

Un disco omogeneo di massa $M = 2\,\mathrm{kg}$ e raggio $R$ può ruotare senza attrito attorno al proprio asse orizzontale fisso. Sul bordo è avvolto un filo ideale a cui è appeso un corpo di massa $m = 1\,\mathrm{kg}$. Il sistema parte da fermo. Calcolare l'accelerazione del corpo, la tensione del filo e la velocità dopo una discesa di $h = 1\,\mathrm m$.

<details>
<summary>💡 Suggerimento</summary>

Equazione di Newton per il corpo, seconda cardinale per il disco, più il vincolo $a = \alpha R$ (il filo non slitta).

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Rotazione attorno ad asse fisso](/fisica-1/basi-teoria.md#_11-corpo-rigido), momento d'inerzia del disco $\tfrac12 MR^2$.

**Passo 1 – Equazioni.**
$$
\begin{cases}
\text{corpo:}\ \ mg - T = m a \\
\text{disco:}\ \ T R = \tfrac12 MR^2\,\alpha \\
\text{vincolo:}\ \ a = \alpha R
\end{cases}
$$

**Passo 2 – Risolvere.** Dalla seconda e dalla terza, $T = \tfrac12 M a$. Sostituendo nella prima:
$$
\begin{aligned}
mg &= \Big(m + \frac M2\Big)\, a \\
a &= \frac{mg}{m + M/2} \\
&= \frac{9{,}8}{2}\,\mathrm{m/s^2} = 4{,}9\,\mathrm{m/s^2}.
\end{aligned}
$$
La tensione è $T = \tfrac12 M a = 4{,}9\,\mathrm N$.

**Passo 3 – Velocità dopo $h$.** Moto uniformemente accelerato da fermo:
$$v = \sqrt{2ah} = \sqrt{9{,}8}\,\mathrm{m/s} \approx 3{,}13\,\mathrm{m/s}.$$

**Verifica con l'energia.** Non ci sono attriti, quindi
$$
\begin{aligned}
mgh &= \tfrac12 m v^2 + \tfrac12\Big(\tfrac12 MR^2\Big)\frac{v^2}{R^2} \\
v^2 &= \frac{2mgh}{m + M/2} = 2ah. \ ✓
\end{aligned}
$$

> [!TIP]
> **Intuizione:** il disco si comporta come una massa aggiuntiva $I/R^2 = M/2$ da mettere in moto. Per questo il risultato non dipende da $R$.

</details>

---

### Esercizio 8 ⭐⭐⭐ Proiettile contro un'asta incernierata

Un'asta omogenea di massa $M = 3\,\mathrm{kg}$ e lunghezza $\ell = 1\,\mathrm m$ è incernierata senza attrito nell'estremo superiore $O$ e pende verticalmente in quiete. Un proiettile di massa $m = 0{,}1\,\mathrm{kg}$ con velocità orizzontale $v = 50\,\mathrm{m/s}$ colpisce l'estremo inferiore e vi resta conficcato. Calcolare (a) la velocità angolare subito dopo l'urto; (b) l'angolo massimo di cui ruota il sistema. (c) Si conserva la quantità di moto nell'urto?

<details>
<summary>💡 Suggerimento</summary>

Il perno esercita una forza impulsiva sconosciuta. Quale grandezza non ne risente? Scegli il polo con cura.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Urti con corpi vincolati](/fisica-1/basi-teoria.md#_10-urti), [momento d'inerzia e Steiner](/fisica-1/basi-teoria.md#_11-corpo-rigido), [conservazione dell'energia](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia).

> [!TIP]
> **Strategia di attacco:** urto ⇒ conservazione di $\vec L$ rispetto al **perno** (la reazione impulsiva ha momento nullo rispetto a $O$, il peso ha impulso trascurabile). Dopo l'urto ⇒ conservazione dell'energia.

**Passo 1 – Momento d'inerzia dopo l'urto** rispetto a $O$: asta per un estremo più punto a distanza $\ell$:
$$I = \tfrac13 M\ell^2 + m\ell^2 = (1 + 0{,}1)\,\mathrm{kg\,m^2} = 1{,}1\,\mathrm{kg\,m^2}.$$

**Passo 2 – Conservazione di $L_O$.** Prima dell'urto solo il proiettile ha momento angolare: $L = m v\ell = 5\,\mathrm{kg\,m^2/s}$. Dopo, $L = I\omega$:
$$\omega = \frac{m v \ell}{I} = \frac{5}{1{,}1}\,\mathrm{rad/s} \approx 4{,}55\,\mathrm{rad/s}.$$

**Passo 3 – Energia dopo l'urto.**
$$K = \tfrac12 I\omega^2 = \frac{L^2}{2I} = \frac{25}{2{,}2}\,\mathrm J \approx 11{,}36\,\mathrm J.$$

**Passo 4 – Angolo massimo.** Ruotando di $\theta$, il CM dell'asta (a $\ell/2$) sale di $\tfrac{\ell}{2}(1 - \cos\theta)$ e il proiettile (a $\ell$) sale di $\ell(1 - \cos\theta)$:
$$
\begin{aligned}
K &= \Big(M\frac{\ell}{2} + m\ell\Big)\, g\,(1 - \cos\theta) \\
1 - \cos\theta &= \frac{11{,}36}{(1{,}5 + 0{,}1)\cdot 9{,}8} \approx 0{,}725 \\
\theta &\approx 74^\circ.
\end{aligned}
$$
Poiché $1 - \cos\theta < 2$, il sistema non compie il giro completo. ✓

**Passo 5 – Quantità di moto.** Prima dell'urto $p_i = mv = 5\,\mathrm{kg\,m/s}$. Dopo, il CM dell'asta va a $\omega\ell/2$ e il proiettile a $\omega\ell$:
$$
\begin{aligned}
p_f &= M\omega\frac{\ell}{2} + m\omega\ell \\
&= \omega\,(1{,}5 + 0{,}1)\,\mathrm{kg\,m} \\
&\approx 7{,}27\,\mathrm{kg\,m/s}.
\end{aligned}
$$
**Non** si conserva: il perno esercita un impulso orizzontale di circa $2{,}27\,\mathrm{N\,s}$ nel verso del moto del proiettile.

</details>

---

## Gravitazione

### Esercizio 9 ⭐⭐ Satellite geostazionario

Un satellite geostazionario si muove su un'orbita circolare equatoriale con periodo uguale a quello di rotazione terrestre, $T = 86\,164\,\mathrm s$ (giorno siderale). Dati $GM_T = 3{,}986\cdot 10^{14}\,\mathrm{m^3/s^2}$ e $R_T = 6371\,\mathrm{km}$, calcolare il raggio dell'orbita, la quota e la velocità orbitale.

<details>
<summary>💡 Suggerimento</summary>

Uguaglia la forza di gravità alla forza centripeta ed esprimi $v$ con il periodo.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Orbite circolari e Keplero](/fisica-1/basi-teoria.md#_7-gravitazione).

**Passo 1 – Terza legge di Keplero.** Da $GM/r^2 = \omega^2 r$ con $\omega = 2\pi/T$:
$$
\begin{aligned}
r^3 &= \frac{GM_T\, T^2}{4\pi^2} \\
&= \frac{3{,}986\cdot10^{14}\cdot(86\,164)^2}{4\pi^2}\,\mathrm{m^3} \\
&\approx 7{,}50\cdot 10^{22}\,\mathrm{m^3}.
\end{aligned}
$$
Quindi $r \approx 4{,}216\cdot 10^7\,\mathrm m = 42\,164\,\mathrm{km}$.

**Passo 2 – Quota.** $h = r - R_T \approx 35\,790\,\mathrm{km}$.

**Passo 3 – Velocità.**
$$v = \sqrt{\frac{GM_T}{r}} \approx 3{,}07\,\mathrm{km/s}.$$

**Verifica.** $v = 2\pi r/T = 2\pi\cdot 4{,}216\cdot 10^7/86\,164 \approx 3075\,\mathrm{m/s}$. ✓

> [!WARNING]
> **Attenzione:** il periodo giusto è il giorno **siderale** ($23\,\mathrm h\,56\,\mathrm{min}$), non $24\,\mathrm h$. Con $86\,400\,\mathrm s$ si sbaglia il raggio di circa $80\,\mathrm{km}$: all'esame va bene se lo dichiari, ma sappi perché.

</details>

---

## Fluidi

### Esercizio 10 ⭐ Cubo che galleggia

Un cubo di legno di lato $10\,\mathrm{cm}$ e densità $\rho_\ell = 600\,\mathrm{kg/m^3}$ galleggia in acqua ($\rho_a = 1000\,\mathrm{kg/m^3}$). (a) Che frazione del volume è immersa? (b) Quale massa minima va appoggiata sopra il cubo per immergerlo completamente?

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Principio di Archimede](/fisica-1/basi-teoria.md#_13-fluidi).

**Passo 1 – Galleggiamento.** All'equilibrio peso = spinta:
$$
\begin{aligned}
\rho_\ell\, V g &= \rho_a\, V_{\text{imm}}\, g \\
\frac{V_{\text{imm}}}{V} &= \frac{\rho_\ell}{\rho_a} = 0{,}6.
\end{aligned}
$$

**Passo 2 – Immersione completa.** $V = 10^{-3}\,\mathrm{m^3}$, quindi la massa del cubo è $0{,}6\,\mathrm{kg}$. A cubo tutto immerso la spinta vale $\rho_a V g$, cioè il peso di $1\,\mathrm{kg}$. Serve una massa aggiuntiva
$$m = (\rho_a - \rho_\ell)\, V = 0{,}4\,\mathrm{kg}.$$

</details>

---

### Esercizio 11 ⭐⭐ Getto da un serbatoio (Torricelli)

Un grande serbatoio aperto contiene acqua fino a un'altezza di $2{,}6\,\mathrm m$ dal suolo. Sulla parete c'è un piccolo foro a $H = 0{,}8\,\mathrm m$ dal suolo. A che distanza orizzontale dalla parete il getto tocca terra?

<details>
<summary>💡 Suggerimento</summary>

Bernoulli (Torricelli) per la velocità di uscita, poi un lancio orizzontale come nell'esercizio 1.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Bernoulli e Torricelli](/fisica-1/basi-teoria.md#_13-fluidi), [moto del proiettile](/fisica-1/basi-teoria.md#_2-cinematica-del-punto).

**Passo 1 – Velocità di uscita.** Il foro è a profondità $h = 2{,}6 - 0{,}8 = 1{,}8\,\mathrm m$ sotto il pelo libero. Applicando Bernoulli tra pelo libero (velocità trascurabile, pressione $p_0$) e foro (pressione $p_0$):
$$v = \sqrt{2gh} = \sqrt{35{,}28}\,\mathrm{m/s} \approx 5{,}94\,\mathrm{m/s}.$$

**Passo 2 – Caduta.** Il getto esce orizzontale da quota $H$: tempo di caduta $t = \sqrt{2H/g} \approx 0{,}404\,\mathrm s$.

**Passo 3 – Gittata.**
$$
\begin{aligned}
x &= v\,t = \sqrt{2gh}\cdot\sqrt{\frac{2H}{g}} \\
&= 2\sqrt{hH} \\
&= 2\sqrt{1{,}8\cdot 0{,}8}\,\mathrm m = 2{,}4\,\mathrm m.
\end{aligned}
$$

**Verifica numerica.** $5{,}94\cdot 0{,}404 \approx 2{,}40\,\mathrm m$. ✓

> [!TIP]
> **Intuizione:** la formula $x = 2\sqrt{hH}$ non dipende da $g$ ed è simmetrica in $h$ e $H$: un foro a metà altezza del livello dà la gittata massima.

</details>

---

## Termodinamica

### Esercizio 12 ⭐⭐ Ciclo di un gas perfetto

Una mole di gas perfetto monoatomico compie il ciclo reversibile $A \to B \to C \to A$, con $A = (p_0, V_0)$:

- $A \to B$: espansione isobara fino a $V_B = 2V_0$;
- $B \to C$: isocora fino a $p_C = p_0/2$;
- $C \to A$: compressione isoterma.

Calcolare il lavoro netto, il rendimento, e confrontarlo con quello di una macchina di Carnot tra le temperature estreme del ciclo.

<details>
<summary>💡 Suggerimento</summary>

Verifica prima che $C \to A$ sia davvero isoterma: confronta $p_C V_C$ con $p_A V_A$. Poi riempi la tabella $Q$, $W$, $\Delta U$ trasformazione per trasformazione.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Trasformazioni dei gas perfetti](/fisica-1/basi-teoria.md#_15-gas-perfetti-e-trasformazioni), [rendimento e Carnot](/fisica-1/basi-teoria.md#_16-secondo-principio-macchine-termiche-entropia).

**Passo 1 – Temperature.** Con $pV = RT$ (una mole), detta $T_0 = p_0V_0/R$:
$$
\begin{aligned}
T_A &= T_0, \\
T_B &= \frac{p_0\cdot 2V_0}{R} = 2T_0, \\
T_C &= \frac{(p_0/2)\cdot 2V_0}{R} = T_0 .
\end{aligned}
$$
Infatti $T_C = T_A$: $C \to A$ è un'isoterma. ✓

**Passo 2 – Le tre trasformazioni** (monoatomico: $c_V = \tfrac32 R$, $c_p = \tfrac52 R$):

| | $Q$ | $W$ | $\Delta U$ |
|---|---|---|---|
| $A\to B$ | $\tfrac52 R\,T_0 = 2{,}5\,p_0V_0$ | $p_0V_0$ | $1{,}5\,p_0V_0$ |
| $B\to C$ | $-\tfrac32 R\,T_0 = -1{,}5\,p_0V_0$ | $0$ | $-1{,}5\,p_0V_0$ |
| $C\to A$ | $-p_0V_0\ln 2$ | $-p_0V_0\ln 2$ | $0$ |

Per l'isoterma: $W = RT_0\ln(V_0/2V_0) = -p_0V_0\ln 2$.

**Verifica:** $\sum\Delta U = 1{,}5 - 1{,}5 + 0 = 0$, come deve essere in un ciclo. ✓

**Passo 3 – Lavoro netto e rendimento.**
$$W = p_0V_0\,(1 - \ln 2) \approx 0{,}307\,p_0V_0.$$
L'unico calore assorbito è in $A\to B$, $Q_A = 2{,}5\,p_0V_0$:
$$\eta = \frac{W}{Q_A} = \frac{1 - \ln 2}{2{,}5} \approx 12{,}3\%.$$

**Passo 4 – Confronto con Carnot.** Tra $T_{\max} = 2T_0$ e $T_{\min} = T_0$:
$$\eta_C = 1 - \frac{T_0}{2T_0} = 50\%.$$
Si ha $\eta < \eta_C$, come impone il [teorema di Carnot](/fisica-1/basi-teoria.md#_16-secondo-principio-macchine-termiche-entropia). ✓ Il ciclo, pur reversibile, scambia calore a temperature diverse da quelle estreme.

> [!WARNING]
> **Attenzione:** nel rendimento al denominatore va **solo il calore assorbito**, non la somma algebrica dei calori (che è uguale a $W$ e darebbe $\eta = 1$).

</details>

---

### Esercizio 13 ⭐⭐⭐ Mescolamento ed entropia

In un recipiente isolato si mescolano $1\,\mathrm{kg}$ di acqua a $80\,{}^\circ\mathrm C$ e $1\,\mathrm{kg}$ di acqua a $20\,{}^\circ\mathrm C$ ($c = 4186\,\mathrm{J/(kg\,K)}$, capacità del recipiente trascurabile). Calcolare la temperatura di equilibrio e la variazione di entropia dell'universo.

<details>
<summary>💡 Suggerimento</summary>

Il mescolamento è irreversibile, ma $S$ è una funzione di stato: per ciascuna massa immagina un riscaldamento o raffreddamento reversibile tra le stesse temperature.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Calorimetria](/fisica-1/basi-teoria.md#_14-temperatura-calore-e-primo-principio), [entropia](/fisica-1/basi-teoria.md#_16-secondo-principio-macchine-termiche-entropia).

**Passo 1 – Temperatura di equilibrio.** Masse e calori specifici uguali:
$$T_e = \frac{T_1 + T_2}{2} = 50\,{}^\circ\mathrm C = 323{,}15\,\mathrm K.$$

**Passo 2 – Entropia di ciascuna massa.** Con $\dd S = mc\,\dd T/T$ lungo un percorso reversibile:
$$
\begin{aligned}
\Delta S_{\text{calda}} &= mc\ln\frac{323{,}15}{353{,}15} \approx -371{,}6\,\mathrm{J/K}, \\
\Delta S_{\text{fredda}} &= mc\ln\frac{323{,}15}{293{,}15} \approx +407{,}9\,\mathrm{J/K}.
\end{aligned}
$$

**Passo 3 – Universo.** Il recipiente è isolato, quindi l'ambiente non cambia:
$$\Delta S_{\text{univ}} \approx 36{,}2\,\mathrm{J/K} > 0.$$

**Verifica qualitativa.** Il segno è positivo, come richiede il [secondo principio](/fisica-1/basi-teoria.md#_16-secondo-principio-macchine-termiche-entropia) per un processo spontaneo. In generale
$$\Delta S = mc\ln\frac{T_e^2}{T_1T_2} \ge 0$$
perché la media aritmetica è sempre maggiore o uguale alla geometrica: $T_e = \tfrac{T_1+T_2}{2} \ge \sqrt{T_1T_2}$. ✓

> [!WARNING]
> **Attenzione:** le temperature nei logaritmi vanno in **kelvin**. Con i gradi Celsius $\ln(50/80)$ e $\ln(50/20)$ danno un risultato completamente sbagliato.

</details>
