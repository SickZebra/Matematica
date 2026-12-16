# 🏋️ Fisica generale II – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento. Ogni esercizio richiama il mattoncino di teoria che serve. Costanti: $\varepsilon_0=8{,}854\cdot10^{-12}\,\mathrm{F/m}$, $\mu_0=4\pi\cdot10^{-7}\,\mathrm{H/m}$, $c=3{,}00\cdot10^8\,\mathrm{m/s}$.

---

## Parte A – Elettrostatica

### Esercizio 1 ⭐ Anello carico

Un anello di raggio $a$ ha carica $Q>0$ distribuita uniformemente. Calcola il campo sull'asse a quota $z$ e trova dove è massimo.

> [!PREREQ]
> [Campo elettrico e sovrapposizione](/fisica-2/basi-teoria.md#_2-campo-elettrico-e-sovrapposizione).

<details>
<summary>💡 Suggerimento</summary>

Per simmetria le componenti orizzontali dei contributi di punti opposti si cancellano: resta solo $E_z$, e tutti i punti dell'anello sono alla stessa distanza dal punto sull'asse.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Contributo di un elemento.** Distanza $\sqrt{a^2+z^2}$, componente lungo $z$ ottenuta moltiplicando per $\cos\alpha=\frac{z}{\sqrt{a^2+z^2}}$:
$$
\mathrm dE_z=\frac{1}{4\pi\varepsilon_0}\,\frac{\mathrm dq}{a^2+z^2}\cdot\frac{z}{\sqrt{a^2+z^2}} .
$$

**Passo 2 – Integrazione.** Tutto è costante sull'anello, $\int\mathrm dq=Q$:
$$
E_z(z)=\frac{1}{4\pi\varepsilon_0}\,\frac{Qz}{(a^2+z^2)^{3/2}} .
$$

**Passo 3 – Controlli.** $E_z(0)=0$ (simmetria) e per $z\gg a$ si ritrova $\frac{Q}{4\pi\varepsilon_0z^2}$ (carica puntiforme). ✓

**Passo 4 – Massimo.** Derivando $f(z)=z(a^2+z^2)^{-3/2}$:
$$
f'(z)=\frac{a^2-2z^2}{(a^2+z^2)^{5/2}}=0
\;\Longrightarrow\;
z=\frac{a}{\sqrt2}.
$$

</details>

---

### Esercizio 2 ⭐⭐ Potenziale di una sfera uniforme

Una sfera isolante di raggio $R$ ha carica $Q$ distribuita uniformemente nel volume. Calcola il potenziale nel centro (con $V(\infty)=0$).

> [!PREREQ]
> [Gauss](/fisica-2/basi-teoria.md#_3-flusso-e-legge-di-gauss), [potenziale](/fisica-2/basi-teoria.md#_4-potenziale-elettrostatico).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Campo da Gauss** (mattoncino 3): $E=kQr/R^3$ dentro, $E=kQ/r^2$ fuori, con $k=\frac1{4\pi\varepsilon_0}$.

**Passo 2 – Integrazione dall'infinito al centro.** Spezzo in due pezzi:
$$
\begin{aligned}
V(0)&=\int_0^\infty E\dd r\\
&=\int_0^R\frac{kQr}{R^3}\dd r+\int_R^\infty\frac{kQ}{r^2}\dd r\\
&=\frac{kQ}{2R}+\frac{kQ}{R}=\frac{3}{2}\,\frac{kQ}{R}.
\end{aligned}
$$

**Risultato:**
$$
V(0)=\frac{3Q}{8\pi\varepsilon_0R}.
$$

> [!WARNING]
> **Attenzione:** il potenziale al centro **non** è $kQ/R$ (quello è il valore sulla superficie). Dentro la sfera il campo non è nullo, quindi il potenziale continua a crescere.

</details>

---

### Esercizio 3 ⭐⭐ Condensatore con lastra dielettrica

Un condensatore piano ha armature di area $A$ a distanza $d$. Si inserisce, parallela alle armature, una lastra di spessore $t<d$ e costante dielettrica $\varepsilon_r$. Calcola la nuova capacità.

> [!PREREQ]
> [Condensatori](/fisica-2/basi-teoria.md#_6-condensatori-ed-energia-elettrostatica), [dielettrici](/fisica-2/basi-teoria.md#_7-dielettrici).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Campo $\mathbf D$.** Con carica libera $\pm Q$ sulle armature, Gauss per $\mathbf D$ dà $D=\sigma=Q/A$ ovunque tra le armature (la componente normale di $\mathbf D$ è continua).

**Passo 2 – Campo $\mathbf E$.** Nel vuoto $E_0=\frac{\sigma}{\varepsilon_0}$, nella lastra $E_d=\frac{\sigma}{\varepsilon_0\varepsilon_r}$.

**Passo 3 – Differenza di potenziale.**
$$
\Delta V=E_0(d-t)+E_dt=\frac{\sigma}{\varepsilon_0}\Big(d-t+\frac{t}{\varepsilon_r}\Big).
$$

**Passo 4 – Capacità.**
$$
C=\frac{Q}{\Delta V}=\frac{\varepsilon_0A}{d-t+t/\varepsilon_r}.
$$

**Controlli:** $t=0$ dà $\varepsilon_0A/d$; $t=d$ dà $\varepsilon_r\varepsilon_0A/d$. È anche la serie di due condensatori (vuoto e dielettrico). La posizione della lastra non conta.

</details>

---

### Esercizio 4 ⭐⭐ Energia del condensatore sferico

Un condensatore sferico ha armature di raggi $a<b$ e carica $Q$. Calcola l'energia integrando la densità $u_E$ e ricava la capacità.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Campo.** Solo tra le armature: $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$.

**Passo 2 – Energia.** Con $\mathrm dV=4\pi r^2\dd r$:
$$
\begin{aligned}
U&=\int_a^b\frac{\varepsilon_0}{2}\,\frac{Q^2}{16\pi^2\varepsilon_0^2r^4}\,4\pi r^2\dd r\\
&=\frac{Q^2}{8\pi\varepsilon_0}\Big(\frac1a-\frac1b\Big).
\end{aligned}
$$

**Passo 3 – Capacità** da $U=\frac{Q^2}{2C}$:
$$
C=\frac{4\pi\varepsilon_0ab}{b-a}.
$$
Coincide con quella calcolata da $\Delta V$: le due strade sono equivalenti. ✓

> [!TIP]
> **Strategia di attacco:** per $b\to\infty$ si ottiene la capacità di una sfera isolata, $4\pi\varepsilon_0a$. Per $b-a\ll a$ si ritrova il condensatore piano con $A=4\pi a^2$.

</details>

---

## Parte B – Circuiti

### Esercizio 5 ⭐ Carica di un condensatore

Un circuito RC con $\mathcal E=12\,\mathrm V$, $R=10\,\mathrm{k\Omega}$, $C=100\,\mathrm{\mu F}$ viene chiuso a $t=0$ con condensatore scarico. Dopo quanto tempo il condensatore raggiunge il $90\%$ della carica finale? Quanta energia è dissipata in tutto?

> [!PREREQ]
> [Circuiti RC](/fisica-2/basi-teoria.md#_9-circuiti-in-corrente-continua-e-circuiti-rc).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Costante di tempo.** $\tau=RC=10^4\cdot10^{-4}=1\,\mathrm s$.

**Passo 2 – Tempo al 90%.**
$$
1-e^{-t/\tau}=0{,}9
\;\Longrightarrow\;
t=\tau\ln10\approx2{,}30\,\mathrm s .
$$

**Passo 3 – Energia.** Il condensatore immagazzina $\frac12C\mathcal E^2=\frac12\cdot10^{-4}\cdot144=7{,}2\,\mathrm{mJ}$. La resistenza dissipa la stessa quantità, $7{,}2\,\mathrm{mJ}$; il generatore ha fornito $C\mathcal E^2=14{,}4\,\mathrm{mJ}$.

</details>

---

### Esercizio 6 ⭐⭐ Leggi di Kirchhoff

Due generatori $\mathcal E_1=10\,\mathrm V$ e $\mathcal E_2=5\,\mathrm V$, con le resistenze $R_1=2\,\Omega$ e $R_2=3\,\Omega$ in serie, sono collegati in parallelo a un resistore comune $R_3=5\,\Omega$. I poli positivi sono verso lo stesso nodo. Trova le tre correnti.

> [!PREREQ]
> [Leggi di Kirchhoff](/fisica-2/basi-teoria.md#_9-circuiti-in-corrente-continua-e-circuiti-rc).

<details>
<summary>💡 Suggerimento</summary>

Fissa un verso arbitrario per ogni corrente (ad esempio tutte entranti nel nodo superiore da $\mathcal E_1$ e $\mathcal E_2$, uscente verso $R_3$). Se una corrente viene negativa, scorre nel verso opposto.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Equazioni.** Nodo: $I_1+I_2=I_3$. Maglie (ognuna con un generatore e $R_3$):
$$
\begin{cases}
\mathcal E_1-R_1I_1-R_3I_3=0\\
\mathcal E_2-R_2I_2-R_3I_3=0
\end{cases}
$$

**Passo 2 – Sostituzione numerica.**
$$
\begin{cases}
10-2I_1-5(I_1+I_2)=0\\
5-3I_2-5(I_1+I_2)=0
\end{cases}
\;\Longrightarrow\;
\begin{cases}
7I_1+5I_2=10\\
5I_1+8I_2=5
\end{cases}
$$

**Passo 3 – Soluzione** (Cramer, determinante $56-25=31$):
$$
I_1=\frac{55}{31}\approx1{,}77\,\mathrm A,\quad
I_2=-\frac{15}{31}\approx-0{,}48\,\mathrm A,\quad
I_3=\frac{40}{31}\approx1{,}29\,\mathrm A .
$$

**Passo 4 – Lettura.** $I_2<0$: nel ramo di $\mathcal E_2$ la corrente scorre al contrario. Il generatore più forte **ricarica** quello più debole, che assorbe potenza $\mathcal E_2\abs{I_2}\approx2{,}4\,\mathrm W$.

</details>

---

## Parte C – Magnetismo e induzione

### Esercizio 7 ⭐ Protone in campo magnetico

Un protone ($m=1{,}67\cdot10^{-27}\,\mathrm{kg}$) entra con $v=1{,}0\cdot10^6\,\mathrm{m/s}$ perpendicolarmente a un campo $B=0{,}50\,\mathrm T$. Calcola raggio e periodo dell'orbita. Che campo elettrico serve perché attraversi il campo senza deviare?

> [!PREREQ]
> [Forza di Lorentz](/fisica-2/basi-teoria.md#_10-forza-di-lorentz).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Raggio.**
$$
r=\frac{mv}{eB}=\frac{1{,}67\cdot10^{-27}\cdot10^6}{1{,}60\cdot10^{-19}\cdot0{,}5}\approx2{,}1\,\mathrm{cm}.
$$

**Passo 2 – Periodo** (indipendente da $v$):
$$
T=\frac{2\pi m}{eB}\approx1{,}3\cdot10^{-7}\,\mathrm s .
$$

**Passo 3 – Selettore di velocità.** Serve $e\mathbf E=-e\mathbf v\times\mathbf B$, cioè $E=vB=5{,}0\cdot10^5\,\mathrm{V/m}$, perpendicolare sia a $\mathbf v$ sia a $\mathbf B$.

</details>

---

### Esercizio 8 ⭐⭐ Campo di un cavo cilindrico

Un conduttore cilindrico infinito di raggio $R$ è percorso da una corrente $I$ distribuita uniformemente nella sezione. Calcola $B(r)$ dentro e fuori.

> [!PREREQ]
> [Legge di Ampère](/fisica-2/basi-teoria.md#_11-legge-di-biot-e-savart-e-legge-di-ampère).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Simmetria.** Le linee di $\mathbf B$ sono circonferenze coassiali e $B$ dipende solo da $r$. Scelgo come curva amperiana una circonferenza di raggio $r$: $\oint\mathbf B\cdot\mathrm d\mathbf l=2\pi rB$.

**Passo 2 – Corrente concatenata.** $J=\frac{I}{\pi R^2}$, quindi $I_{\text{conc}}=I\,\frac{r^2}{R^2}$ per $r<R$ e $I$ per $r\ge R$.

**Passo 3 – Risultato.**
$$
B(r)=\begin{cases}\dfrac{\mu_0Ir}{2\pi R^2} & r<R\\[8pt]\dfrac{\mu_0I}{2\pi r} & r\ge R\end{cases}
$$
Cresce linearmente dentro, è massimo sulla superficie e decade come $1/r$ fuori: stessa struttura della sfera carica dell'esercizio 2, con Ampère al posto di Gauss.

</details>

---

### Esercizio 9 ⭐⭐⭐ Barretta frenata dall'induzione

Una barretta di massa $m$ e lunghezza $\ell$ scivola senza attrito su due binari orizzontali chiusi da una resistenza $R$, in un campo $B$ verticale uniforme. A $t=0$ ha velocità $v_0$. Trova $v(t)$, la distanza totale percorsa e l'energia dissipata.

> [!PREREQ]
> [Induzione elettromagnetica](/fisica-2/basi-teoria.md#_13-induzione-elettromagnetica).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Forza frenante.** Dal mattoncino 13: $\mathcal E=B\ell v$, $I=\frac{B\ell v}{R}$, e la forza sulla barretta è $F=I\ell B$ opposta al moto (Lenz).

**Passo 2 – Equazione del moto.**
$$
m\dot v=-\frac{B^2\ell^2}{R}\,v
\;\Longrightarrow\;
v(t)=v_0\,e^{-t/\tau},\quad \tau=\frac{mR}{B^2\ell^2}.
$$

**Passo 3 – Distanza.**
$$
x_\infty=\int_0^\infty v\dd t=v_0\tau=\frac{mv_0R}{B^2\ell^2}.
$$

**Passo 4 – Energia.**
$$
\int_0^\infty RI^2\dd t=\frac{B^2\ell^2v_0^2}{R}\cdot\frac\tau2=\frac12mv_0^2 :
$$
tutta l'energia cinetica iniziale diventa calore. ✓

</details>

---

### Esercizio 10 ⭐⭐ Circuito RLC

Un circuito RLC serie ha $L=10\,\mathrm{mH}$, $C=1\,\mathrm{\mu F}$, $R=50\,\Omega$. Il condensatore, carico, si scarica a $t=0$. Il regime è oscillante? Con che pulsazione? Quale $R$ darebbe lo smorzamento critico?

> [!PREREQ]
> [Circuiti RLC](/fisica-2/basi-teoria.md#_14-autoinduzione-e-circuiti-rl-rlc).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Parametri.**
$$
\omega_0=\frac{1}{\sqrt{LC}}=\frac{1}{\sqrt{10^{-8}}}=10^4\,\mathrm{rad/s},\qquad
\gamma=\frac{R}{2L}=2500\,\mathrm{s^{-1}}.
$$

**Passo 2 – Regime.** $\gamma<\omega_0$: oscillazioni smorzate con
$$
\omega=\sqrt{\omega_0^2-\gamma^2}\approx9{,}68\cdot10^3\,\mathrm{rad/s}.
$$

**Passo 3 – Smorzamento critico.** $\gamma=\omega_0$ cioè
$$
R_c=2\sqrt{\frac LC}=2\sqrt{10^4}=200\,\Omega .
$$

</details>

---

## Parte D – Onde e ottica

### Esercizio 11 ⭐ Campi di un fascio laser

Un laser da $1{,}0\,\mathrm{mW}$ ha un fascio circolare di diametro $1{,}0\,\mathrm{mm}$. Calcola intensità e ampiezze $E_0$, $B_0$.

> [!PREREQ]
> [Onde elettromagnetiche e Poynting](/fisica-2/basi-teoria.md#_16-onde-elettromagnetiche-e-vettore-di-poynting).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Intensità.**
$$
I=\frac{P}{\pi r^2}=\frac{10^{-3}}{\pi\,(5\cdot10^{-4})^2}\approx1{,}27\cdot10^3\,\mathrm{W/m^2}.
$$

**Passo 2 – Campo elettrico** da $I=\frac12c\varepsilon_0E_0^2$:
$$
E_0=\sqrt{\frac{2I}{c\varepsilon_0}}\approx9{,}8\cdot10^2\,\mathrm{V/m}.
$$

**Passo 3 – Campo magnetico.** $B_0=E_0/c\approx3{,}3\cdot10^{-6}\,\mathrm T$, circa un decimo del campo terrestre.

</details>

---

### Esercizio 12 ⭐ Doppia fenditura

Luce di $\lambda=600\,\mathrm{nm}$ illumina due fenditure distanti $d=0{,}20\,\mathrm{mm}$. Lo schermo è a $L=1{,}0\,\mathrm m$. Calcola la distanza tra due frange chiare consecutive.

> [!PREREQ]
> [Interferenza](/fisica-2/basi-teoria.md#_18-interferenza-e-diffrazione).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Massimi.** $d\sin\theta_m=m\lambda$. Per angoli piccoli $\sin\theta\approx\tan\theta=y/L$, quindi $y_m=\frac{m\lambda L}{d}$.

**Passo 2 – Interfrangia.**
$$
\Delta y=\frac{\lambda L}{d}=\frac{6\cdot10^{-7}\cdot1}{2\cdot10^{-4}}=3{,}0\,\mathrm{mm}.
$$

</details>

---

### Esercizio 13 ⭐⭐ Riflessione totale e Brewster

Per un vetro con $n=1{,}50$ in aria calcola l'angolo limite (dal vetro verso l'aria) e l'angolo di Brewster (dall'aria verso il vetro). Quanta luce viene riflessa a incidenza normale?

> [!PREREQ]
> [Riflessione e rifrazione](/fisica-2/basi-teoria.md#_17-riflessione-e-rifrazione).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Angolo limite.** $\sin\theta_c=\frac{1}{1{,}5}$, quindi $\theta_c\approx41{,}8^\circ$.

**Passo 2 – Brewster.** $\tan\theta_B=1{,}5$, quindi $\theta_B\approx56{,}3^\circ$. Nota che $\theta_B+\theta_2=90^\circ$: raggio riflesso e rifratto sono perpendicolari.

**Passo 3 – Incidenza normale.**
$$
R=\Big(\frac{1{,}5-1}{1{,}5+1}\Big)^2=0{,}04=4\% .
$$

</details>
