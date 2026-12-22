# 🧱 Fisica generale II – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Elettrostatica**
1. [Carica elettrica e legge di Coulomb](#_1-carica-elettrica-e-legge-di-coulomb)
2. [Campo elettrico e sovrapposizione](#_2-campo-elettrico-e-sovrapposizione)
3. [Flusso e legge di Gauss](#_3-flusso-e-legge-di-gauss)
4. [Potenziale elettrostatico](#_4-potenziale-elettrostatico)
5. [Conduttori in equilibrio](#_5-conduttori-in-equilibrio)
6. [Condensatori ed energia elettrostatica](#_6-condensatori-ed-energia-elettrostatica)
7. [Dielettrici](#_7-dielettrici)

**Correnti**
8. [Corrente elettrica e legge di Ohm](#_8-corrente-elettrica-e-legge-di-ohm)
9. [Circuiti in corrente continua e circuiti RC](#_9-circuiti-in-corrente-continua-e-circuiti-rc)

**Magnetismo**
10. [Forza di Lorentz](#_10-forza-di-lorentz)
11. [Legge di Biot e Savart e legge di Ampère](#_11-legge-di-biot-e-savart-e-legge-di-ampère)
12. [Magnetismo nella materia](#_12-magnetismo-nella-materia)

**Induzione e Maxwell**
13. [Induzione elettromagnetica](#_13-induzione-elettromagnetica)
14. [Autoinduzione e circuiti RL, RLC](#_14-autoinduzione-e-circuiti-rl-rlc)
15. [Equazioni di Maxwell](#_15-equazioni-di-maxwell)
16. [Onde elettromagnetiche e vettore di Poynting](#_16-onde-elettromagnetiche-e-vettore-di-poynting)

**Ottica**
17. [Riflessione e rifrazione](#_17-riflessione-e-rifrazione)
18. [Interferenza e diffrazione](#_18-interferenza-e-diffrazione)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta; durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve.

> [!NOTE]
> Notazione: grassetto per i vettori ($\mathbf E$, $\mathbf B$), $\hat{\mathbf r}$ versore radiale, $\varepsilon_0\approx8{,}854\cdot10^{-12}\,\mathrm{F/m}$, $\mu_0=4\pi\cdot10^{-7}\,\mathrm{H/m}$ (valore storico, oggi vale a meno di $10^{-10}$ relativi), $k=\frac1{4\pi\varepsilon_0}\approx8{,}99\cdot10^9\,\mathrm{N\,m^2/C^2}$.

---

## 1. Carica elettrica e legge di Coulomb

> [!PREREQ]
> Vettori e forze: [Fisica I – Grandezze fisiche e vettori](/fisica-1/basi-teoria.md#_1-grandezze-fisiche-e-vettori), [Leggi di Newton](/fisica-1/basi-teoria.md#_4-leggi-di-newton-e-forze).

> [!DEF]
> **Carica elettrica.** Grandezza scalare additiva, con segno, misurata in coulomb (C). Proprietà sperimentali:
> - **conservazione:** in un sistema isolato la carica totale non cambia;
> - **quantizzazione:** ogni carica libera è multiplo intero di $e\approx1{,}602\cdot10^{-19}\,\mathrm C$;
> - **invarianza:** la carica non dipende dal sistema di riferimento.

> [!THM]
> **Legge di Coulomb.** Due cariche puntiformi $q_1$ in $\mathbf r_1$ e $q_2$ in $\mathbf r_2$, ferme nel vuoto. La forza che $q_1$ esercita su $q_2$ è
> $$
> \mathbf F_{12}=\frac{1}{4\pi\varepsilon_0}\,\frac{q_1q_2}{\abs{\mathbf r_2-\mathbf r_1}^2}\,\hat{\mathbf r}_{12},
> \qquad
> \hat{\mathbf r}_{12}=\frac{\mathbf r_2-\mathbf r_1}{\abs{\mathbf r_2-\mathbf r_1}} .
> $$

Conseguenze immediate:
- cariche dello stesso segno si respingono, di segno opposto si attraggono;
- $\mathbf F_{21}=-\mathbf F_{12}$ (terzo principio, valido in statica);
- la forza è **centrale**, quindi conservativa (mattoncino 4).

> [!TIP]
> **Intuizione:** la dipendenza $1/r^2$ è la stessa della gravità, ma il rapporto tra le due forze per due protoni è circa $10^{36}$. La gravità vince su scala astronomica solo perché la materia è quasi perfettamente neutra.

---

## 2. Campo elettrico e sovrapposizione

> [!PREREQ]
> [Mattoncino 1](#_1-carica-elettrica-e-legge-di-coulomb).

> [!DEF]
> **Campo elettrico.** Data una distribuzione di cariche ferme, il campo in $\mathbf r$ è la forza per unità di carica su una carica di prova $q_0$ così piccola da non perturbare le sorgenti:
> $$
> \mathbf E(\mathbf r)=\lim_{q_0\to0}\frac{\mathbf F(\mathbf r)}{q_0}\qquad[\mathrm{N/C}=\mathrm{V/m}] .
> $$

**Principio di sovrapposizione.** Le forze di Coulomb si sommano vettorialmente, quindi anche i campi:
$$
\mathbf E(\mathbf r)=\frac1{4\pi\varepsilon_0}\sum_i q_i\,\frac{\mathbf r-\mathbf r_i}{\abs{\mathbf r-\mathbf r_i}^3}.
$$
Per una distribuzione continua con densità $\rho$ (volume), $\sigma$ (superficie) o $\lambda$ (linea) si sostituisce $q_i\to\mathrm dq$:
$$
\mathbf E(\mathbf r)=\frac1{4\pi\varepsilon_0}\int\frac{\mathbf r-\mathbf r'}{\abs{\mathbf r-\mathbf r'}^3}\,\rho(\mathbf r')\dd V' .
$$

**Esempio: filo infinito** con densità $\lambda$. Per simmetria il campo è radiale. Integrando sul filo (asse $z$) a distanza $R$:
$$
E=\frac{\lambda}{4\pi\varepsilon_0}\int_{-\infty}^{+\infty}\frac{R\dd z}{(R^2+z^2)^{3/2}}
=\frac{\lambda}{2\pi\varepsilon_0R}.
$$
(Con $z=R\tan\theta$ l'integrale diventa $\frac1R\int_{-\pi/2}^{\pi/2}\cos\theta\dd\theta=\frac2R$.)

**Dipolo elettrico.** Cariche $\pm q$ a distanza $d$, momento $\mathbf p=q\mathbf d$ (da $-q$ a $+q$). A grande distanza
$$
\mathbf E\approx\frac{1}{4\pi\varepsilon_0}\,\frac{3(\mathbf p\cdot\hat{\mathbf r})\hat{\mathbf r}-\mathbf p}{r^3},
$$
che decade come $1/r^3$. In un campo uniforme il dipolo subisce il momento $\boldsymbol\tau=\mathbf p\times\mathbf E$ e ha energia $U=-\mathbf p\cdot\mathbf E$.

**🎬 In movimento.** Trascina le cariche: le linee di campo escono dalle positive ed entrano nelle negative, i puntini arancioni ne mostrano il verso. Le equipotenziali (tratteggiate) tagliano sempre le linee di campo ad angolo retto, perché $\mathbf E = -\nabla V$.

<div class="anim" id="anim-campo-cariche" data-anim="campo-cariche" data-preset="dip">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** prima di integrare, usa la simmetria per capire quali componenti si cancellano. Integrare tutte e tre le componenti "alla cieca" è la fonte principale di errori di calcolo.

---

## 3. Flusso e legge di Gauss

> [!PREREQ]
> [Mattoncino 2](#_2-campo-elettrico-e-sovrapposizione); integrali di superficie e teorema della divergenza: [Analisi II – Superfici](/analisi-2/basi-teoria.md#_30-superfici-area-e-flusso), [Divergenza e Stokes](/analisi-2/basi-teoria.md#_31-teorema-di-stokes).

> [!DEF]
> **Flusso** di $\mathbf E$ attraverso una superficie orientata $S$ con normale $\hat{\mathbf n}$:
> $$
> \Phi_S(\mathbf E)=\int_S\mathbf E\cdot\hat{\mathbf n}\dd A .
> $$

> [!THM]
> **Legge di Gauss.** Per ogni superficie chiusa $S$ orientata verso l'esterno,
> $$
> \oint_S\mathbf E\cdot\hat{\mathbf n}\dd A=\frac{Q_{\text{int}}}{\varepsilon_0},
> $$
> dove $Q_{\text{int}}$ è la carica contenuta in $S$. In forma locale: $\nabla\cdot\mathbf E=\rho/\varepsilon_0$.

**Dimostrazione.** Basta una carica puntiforme $q$ nell'origine (il caso generale segue per sovrapposizione).

*Passo 1.* Fuori dall'origine $\mathbf E=kq\,\mathbf r/r^3$ ha divergenza nulla:
$$
\nabla\cdot\frac{\mathbf r}{r^3}=\frac{3}{r^3}-\frac{3\,\mathbf r\cdot\mathbf r}{r^5}=0 .
$$

*Passo 2.* Se $S$ non racchiude l'origine, il teorema della divergenza sul volume interno dà flusso nullo.

*Passo 3.* Se la racchiude, togli una pallina $B_\varepsilon$ attorno all'origine. Sul volume tra $S$ e la sfera $\partial B_\varepsilon$ la divergenza è nulla, quindi il flusso uscente da $S$ è uguale al flusso uscente dalla sfera:
$$
\oint_{\partial B_\varepsilon}\frac{kq}{\varepsilon^2}\dd A=\frac{kq}{\varepsilon^2}\,4\pi\varepsilon^2=\frac{q}{\varepsilon_0}.
$$

*Passo 4 (forma locale).* Applicando la forma integrale a un volume arbitrario $V$ e il teorema della divergenza, $\int_V(\nabla\cdot\mathbf E-\rho/\varepsilon_0)\dd V=0$ per ogni $V$, quindi l'integrando è nullo. $\square$

**Come si usa.** Gauss è sempre vero, ma serve a *calcolare* $\mathbf E$ solo con una simmetria che renda $E$ costante su una superficie scelta bene:

| Simmetria | Superficie gaussiana | Risultato |
|---|---|---|
| sferica, carica $Q$ entro $r$ | sfera di raggio $r$ | $E=\dfrac{Q}{4\pi\varepsilon_0r^2}$ |
| cilindrica, $\lambda$ | cilindro coassiale | $E=\dfrac{\lambda}{2\pi\varepsilon_0r}$ |
| piana, $\sigma$ | "scatoletta" a cavallo | $E=\dfrac{\sigma}{2\varepsilon_0}$ |

**Sfera piena uniforme** di raggio $R$ e carica $Q$: dentro, la carica racchiusa è $Q\,r^3/R^3$, quindi
$$
E(r)=\begin{cases}\dfrac{Q\,r}{4\pi\varepsilon_0R^3} & r<R\\[8pt]\dfrac{Q}{4\pi\varepsilon_0r^2} & r\ge R\end{cases}
$$
Il campo cresce linearmente dentro ed è continuo in $r=R$.

> [!WARNING]
> **Attenzione:** "flusso nullo" non significa "campo nullo". Una superficie che non racchiude carica può essere attraversata da molto campo: entra da una parte ed esce dall'altra.

---

## 4. Potenziale elettrostatico

> [!PREREQ]
> [Mattoncino 2](#_2-campo-elettrico-e-sovrapposizione); campi conservativi: [Analisi II – Forme differenziali](/analisi-2/basi-teoria.md#_20-forme-differenziali-lavoro-e-forme-esatte); energia potenziale: [Fisica I – Lavoro ed energia](/fisica-1/basi-teoria.md#_5-lavoro-ed-energia).

> [!THM]
> **Il campo elettrostatico è conservativo.** $\nabla\times\mathbf E=\mathbf 0$ e, per ogni curva chiusa $\gamma$, $\oint_\gamma\mathbf E\cdot\mathrm d\mathbf l=0$.

**Dimostrazione.** Per una carica puntiforme $\mathbf E=-\nabla\Big(\dfrac{kq}{r}\Big)$, infatti $\nabla(1/r)=-\mathbf r/r^3$. Un gradiente ha rotore nullo e circuitazione nulla; per sovrapposizione la proprietà vale per ogni distribuzione. $\square$

> [!DEF]
> **Potenziale.** La funzione $V$ (definita a meno di costante) con $\mathbf E=-\nabla V$:
> $$
> V(B)-V(A)=-\int_A^B\mathbf E\cdot\mathrm d\mathbf l\qquad[\mathrm V=\mathrm{J/C}].
> $$
> Per distribuzioni limitate si sceglie $V(\infty)=0$:
> $$
> V(\mathbf r)=\frac1{4\pi\varepsilon_0}\int\frac{\rho(\mathbf r')}{\abs{\mathbf r-\mathbf r'}}\dd V' .
> $$

- **Energia potenziale** di una carica $q$: $U=qV$. Il lavoro del campo da $A$ a $B$ è $W=q\,[V(A)-V(B)]$.
- **Superfici equipotenziali:** $\mathbf E$ è sempre perpendicolare e punta verso potenziali decrescenti.
- **Equazioni di Poisson e Laplace:** combinando $\mathbf E=-\nabla V$ con Gauss locale,
$$
\Delta V=-\frac{\rho}{\varepsilon_0},\qquad \Delta V=0\ \text{dove }\rho=0 .
$$

> [!TIP]
> **Strategia di attacco:** se la simmetria permette Gauss, calcola prima $E$ e integra per avere $V$. Se non c'è simmetria, conviene integrare direttamente $V$ (è uno scalare: niente componenti da proiettare) e poi derivare.

---

## 5. Conduttori in equilibrio

> [!PREREQ]
> [Mattoncini 3](#_3-flusso-e-legge-di-gauss) e [4](#_4-potenziale-elettrostatico).

In un conduttore le cariche sono libere di muoversi. In **equilibrio elettrostatico** nessuna carica si muove, da cui:

1. **$\mathbf E=\mathbf 0$ all'interno** (altrimenti le cariche libere accelererebbero).
2. **$\rho=0$ all'interno**: per Gauss locale $\rho=\varepsilon_0\nabla\cdot\mathbf E=0$. L'eventuale carica sta sulla superficie.
3. **Il conduttore è equipotenziale** (gradiente nullo su un connesso).
4. **Appena fuori, $\mathbf E$ è normale** alla superficie e vale (teorema di Coulomb)
$$
\mathbf E=\frac{\sigma}{\varepsilon_0}\,\hat{\mathbf n}.
$$
*Prova:* scatoletta gaussiana a cavallo della superficie; il flusso esce solo dalla faccia esterna.

5. **Pressione elettrostatica** sulla superficie: $p=\dfrac{\sigma^2}{2\varepsilon_0}$ (il campo che agisce sulla carica locale è la media tra $0$ e $\sigma/\varepsilon_0$).

**Gabbia di Faraday.** In una cavità vuota dentro un conduttore il campo è nullo, qualsiasi cosa accada fuori. Se nella cavità c'è una carica $q$, sulla parete interna si induce $-q$ (Gauss su una superficie dentro il metallo).

> [!THM]
> **Unicità (problema di Dirichlet).** Assegnati i potenziali dei conduttori e la densità $\rho$ nello spazio tra di essi, il potenziale è unico.

**Dimostrazione.** Se $V_1,V_2$ sono soluzioni, $W=V_1-V_2$ è armonica e nulla sui conduttori (e all'infinito). Dalla prima identità di Green
$$
\int_\Omega\abs{\nabla W}^2\dd V=\oint_{\partial\Omega}W\,\frac{\partial W}{\partial n}\dd A-\int_\Omega W\,\Delta W\dd V=0,
$$
quindi $\nabla W=0$ e $W$ costante, cioè $0$. $\square$

È ciò che giustifica il **metodo delle immagini**: se indovini una soluzione che rispetta le condizioni al bordo, è quella giusta. Esempio: carica $q$ a distanza $d$ da un piano conduttore a terra, equivalente a $q$ più un'immagine $-q$ simmetrica.

---

## 6. Condensatori ed energia elettrostatica

> [!PREREQ]
> [Mattoncino 5](#_5-conduttori-in-equilibrio).

> [!DEF]
> **Condensatore.** Due conduttori con cariche $+Q$ e $-Q$. La differenza di potenziale $\Delta V$ è proporzionale a $Q$:
> $$
> C=\frac{Q}{\Delta V}\qquad[\mathrm F=\mathrm{C/V}],
> $$
> e la **capacità** $C$ dipende solo dalla geometria (e dal mezzo).

| Geometria | Capacità |
|---|---|
| piano, area $A$, distanza $d$ | $C=\dfrac{\varepsilon_0A}{d}$ |
| sferico, raggi $a<b$ | $C=\dfrac{4\pi\varepsilon_0ab}{b-a}$ |
| cilindrico, raggi $a<b$, lunghezza $L$ | $C=\dfrac{2\pi\varepsilon_0L}{\ln(b/a)}$ |

**Collegamenti:**
$$
\text{parallelo: } C=\sum C_i,\qquad \text{serie: } \frac1C=\sum\frac1{C_i}.
$$

**Energia immagazzinata.** Caricare il condensatore portando $\mathrm dq$ da un'armatura all'altra costa $\mathrm dW=\frac{q}{C}\,\mathrm dq$, quindi
$$
U=\int_0^Q\frac{q}{C}\dd q=\frac{Q^2}{2C}=\frac12C\,\Delta V^2=\frac12Q\,\Delta V .
$$

**Densità di energia del campo.** Per il condensatore piano $U=\frac12\varepsilon_0E^2\,(Ad)$, cioè
$$
u_E=\frac{\varepsilon_0}{2}E^2\qquad[\mathrm{J/m^3}],
$$
e questa formula vale in generale: $U=\int\frac{\varepsilon_0}2E^2\dd V$.

> [!WARNING]
> **Attenzione:** se allontani le armature a **carica costante** (batteria staccata) l'energia aumenta; a **tensione costante** (batteria collegata) l'energia del condensatore diminuisce, ma la batteria fa lavoro. Leggi sempre quale grandezza resta fissa.

---

## 7. Dielettrici

> [!PREREQ]
> [Dipolo](#_2-campo-elettrico-e-sovrapposizione), [condensatori](#_6-condensatori-ed-energia-elettrostatica).

In un isolante le cariche non scorrono ma si spostano un poco: le molecole si **polarizzano**.

> [!DEF]
> **Polarizzazione** $\mathbf P$: momento di dipolo per unità di volume. Produce cariche di polarizzazione
> $$
> \sigma_p=\mathbf P\cdot\hat{\mathbf n},\qquad \rho_p=-\nabla\cdot\mathbf P .
> $$
> **Spostamento elettrico:** $\mathbf D=\varepsilon_0\mathbf E+\mathbf P$.

Separando cariche libere e di polarizzazione, Gauss diventa
$$
\nabla\cdot\mathbf D=\rho_{\text{lib}},\qquad \oint_S\mathbf D\cdot\hat{\mathbf n}\dd A=Q_{\text{lib}} .
$$

**Dielettrici lineari isotropi:** $\mathbf P=\varepsilon_0\chi\mathbf E$, quindi
$$
\mathbf D=\varepsilon_0\varepsilon_r\mathbf E,\qquad \varepsilon_r=1+\chi .
$$
Riempire un condensatore con un dielettrico moltiplica la capacità per $\varepsilon_r$; a carica fissata il campo si riduce di $\varepsilon_r$.

**Condizioni di raccordo** su una superficie di separazione senza cariche libere:
$$
D_{1n}=D_{2n},\qquad E_{1t}=E_{2t}.
$$
La prima viene da Gauss (scatoletta), la seconda dalla circuitazione nulla (rettangolino).

---

## 8. Corrente elettrica e legge di Ohm

> [!PREREQ]
> [Potenziale](#_4-potenziale-elettrostatico).

> [!DEF]
> **Intensità di corrente:** $I=\dfrac{\mathrm dQ}{\mathrm dt}$ (A). **Densità di corrente:** $\mathbf J=nq\,\mathbf v_d$, con $n$ densità dei portatori e $\mathbf v_d$ velocità di deriva; $I=\int_S\mathbf J\cdot\hat{\mathbf n}\dd A$.

> [!THM]
> **Equazione di continuità** (conservazione della carica):
> $$
> \nabla\cdot\mathbf J+\frac{\partial\rho}{\partial t}=0 .
> $$

*Prova:* la carica che esce da $\partial V$ in un tempo $\mathrm dt$ è quella che diminuisce dentro $V$; poi teorema della divergenza e arbitrarietà di $V$. In regime stazionario $\nabla\cdot\mathbf J=0$: in un nodo la corrente entrante uguaglia quella uscente.

**Legge di Ohm.**
$$
\text{locale: }\mathbf J=\sigma_c\mathbf E,\qquad
\text{integrale: }\Delta V=RI,\quad R=\rho_c\frac{L}{A}.
$$
($\sigma_c$ conducibilità, $\rho_c=1/\sigma_c$ resistività.)

**Modello di Drude.** Gli elettroni accelerano per $eE/m$ e "dimenticano" la velocità dopo un tempo medio $\tau$ tra urti:
$$
v_d=\frac{eE\tau}{m}\;\Longrightarrow\;\sigma_c=\frac{ne^2\tau}{m}.
$$

**Effetto Joule.** La potenza dissipata è
$$
P=I\,\Delta V=RI^2=\frac{\Delta V^2}{R}.
$$

> [!TIP]
> **Intuizione:** la velocità di deriva nel rame è dell'ordine dei $\mathrm{mm/s}$. La luce si accende subito perché il *campo* si propaga quasi alla velocità della luce, non perché gli elettroni corrano.

---

## 9. Circuiti in corrente continua e circuiti RC

> [!PREREQ]
> [Mattoncini 6](#_6-condensatori-ed-energia-elettrostatica) e [8](#_8-corrente-elettrica-e-legge-di-ohm); equazioni lineari del primo ordine: [Analisi II](/analisi-2/basi-teoria.md#a5-equazioni-differenziali-esistenza-e-unicità).

**Forza elettromotrice** di un generatore: lavoro per unità di carica fatto da forze non elettrostatiche, $\mathcal E=\oint\mathbf E_{\text{nc}}\cdot\mathrm d\mathbf l$. Un generatore reale ha una resistenza interna $r$: $\Delta V=\mathcal E-rI$.

**Leggi di Kirchhoff.**
- **Nodi:** $\sum I_{\text{entranti}}=\sum I_{\text{uscenti}}$ (continuità stazionaria).
- **Maglie:** $\sum\Delta V=0$ lungo ogni maglia (circuitazione nulla del campo elettrostatico).

Resistenze: in serie $R=\sum R_i$, in parallelo $\frac1R=\sum\frac1{R_i}$.

**Carica di un condensatore** ($\mathcal E$, $R$, $C$ in serie, $q(0)=0$). La legge delle maglie dà
$$
\mathcal E-RI-\frac qC=0,\qquad I=\dot q
\;\Longrightarrow\;
\dot q+\frac{q}{RC}=\frac{\mathcal E}{R}.
$$
Soluzione, con $\tau=RC$:
$$
q(t)=C\mathcal E\big(1-e^{-t/\tau}\big),\qquad I(t)=\frac{\mathcal E}{R}e^{-t/\tau}.
$$

**Scarica:** $q(t)=Q_0e^{-t/\tau}$.

**Bilancio energetico della carica.** Il generatore fornisce $\mathcal E\,Q=C\mathcal E^2$. Il condensatore immagazzina $\frac12C\mathcal E^2$. La resistenza dissipa
$$
\int_0^\infty RI^2\dd t=\frac{\mathcal E^2}{R}\cdot\frac{\tau}{2}=\frac12C\mathcal E^2,
$$
cioè **esattamente metà**, qualunque sia $R$.

> [!WARNING]
> **Attenzione:** a $t=0$ un condensatore scarico si comporta come un cortocircuito; a regime ($t\to\infty$) come un circuito aperto. Questi due limiti risolvono metà degli esercizi senza scrivere equazioni differenziali.

---

## 10. Forza di Lorentz

> [!PREREQ]
> Prodotto vettoriale e moto circolare: [Fisica I – Cinematica](/fisica-1/basi-teoria.md#_2-cinematica-del-punto).

> [!DEF]
> **Campo magnetico** $\mathbf B$ (tesla, T): definito dalla forza su una carica in moto,
> $$
> \mathbf F=q\big(\mathbf E+\mathbf v\times\mathbf B\big)\qquad\text{(forza di Lorentz).}
> $$

- La parte magnetica è perpendicolare a $\mathbf v$: **non compie lavoro** e non cambia l'energia cinetica.
- **Moto in $\mathbf B$ uniforme** con $\mathbf v\perp\mathbf B$: moto circolare uniforme con
$$
r=\frac{mv}{\abs q B},\qquad \omega=\frac{\abs qB}{m}\ \text{(frequenza di ciclotrone, indipendente da }v).
$$
Con una componente parallela a $\mathbf B$ il moto è un'**elica**.

- **Filo percorso da corrente** in $\mathbf B$: sommando su tutti i portatori,
$$
\mathrm d\mathbf F=I\,\mathrm d\mathbf l\times\mathbf B .
$$
- **Spira** di area $A$ e corrente $I$: momento magnetico $\mathbf m=IA\,\hat{\mathbf n}$ (regola della mano destra). In $\mathbf B$ uniforme la forza totale è nulla, il momento è $\boldsymbol\tau=\mathbf m\times\mathbf B$ e l'energia $U=-\mathbf m\cdot\mathbf B$: stessa struttura del dipolo elettrico.

**Effetto Hall.** In un nastro di spessore $h$ con corrente $I$ e campo $B$ trasversale, all'equilibrio $qE_H=qv_dB$ e la tensione trasversale è
$$
V_H=\frac{IB}{nqh}:
$$
il suo segno rivela il segno dei portatori.

**🎬 In movimento.** Una carica nel campo magnetico uniforme gira in cerchio perché la forza è sempre perpendicolare alla velocità. Aggiungendo un campo elettrico compare la deriva $\frac{E}{B}$.

<div class="anim" id="anim-lorentz" data-anim="lorentz" data-preset="pos">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 11. Legge di Biot e Savart e legge di Ampère

> [!PREREQ]
> [Mattoncino 10](#_10-forza-di-lorentz); teorema di Stokes: [Analisi II](/analisi-2/basi-teoria.md#_31-teorema-di-stokes).

> [!THM]
> **Biot–Savart.** Un circuito con corrente stazionaria $I$ genera
> $$
> \mathbf B(\mathbf r)=\frac{\mu_0I}{4\pi}\oint\frac{\mathrm d\mathbf l'\times(\mathbf r-\mathbf r')}{\abs{\mathbf r-\mathbf r'}^3}.
> $$

**Esempi classici:**
- filo rettilineo infinito: $B=\dfrac{\mu_0I}{2\pi R}$, linee circolari attorno al filo;
- centro di una spira circolare di raggio $a$: $B=\dfrac{\mu_0I}{2a}$;
- sull'asse della spira a quota $z$:
$$
B_z=\frac{\mu_0Ia^2}{2(a^2+z^2)^{3/2}} .
$$

**Proprietà generali** del campo magnetostatico:
$$
\nabla\cdot\mathbf B=0,\qquad \nabla\times\mathbf B=\mu_0\mathbf J .
$$
La prima dice che **non esistono monopoli magnetici** (le linee di $\mathbf B$ sono chiuse o vanno all'infinito). Infatti $\mathbf B=\nabla\times\mathbf A$ con potenziale vettore $\mathbf A=\frac{\mu_0}{4\pi}\int\frac{\mathbf J}{\abs{\mathbf r-\mathbf r'}}\dd V'$, e la divergenza di un rotore è nulla.

> [!THM]
> **Legge di Ampère.** Per ogni curva chiusa $\gamma$, bordo di una superficie $S$,
> $$
> \oint_\gamma\mathbf B\cdot\mathrm d\mathbf l=\mu_0I_{\text{conc}},
> $$
> dove $I_{\text{conc}}=\int_S\mathbf J\cdot\hat{\mathbf n}\dd A$ è la corrente concatenata.

*Dalla forma locale alla integrale:* teorema di Stokes applicato a $\nabla\times\mathbf B=\mu_0\mathbf J$.

Come Gauss, si usa per calcolare $\mathbf B$ solo con molta simmetria:

| Sistema | Curva amperiana | Risultato |
|---|---|---|
| filo infinito | circonferenza coassiale | $B=\dfrac{\mu_0I}{2\pi r}$ |
| solenoide ideale, $n$ spire/m | rettangolo a cavallo | $B=\mu_0nI$ dentro, $0$ fuori |
| toroide, $N$ spire | circonferenza interna | $B=\dfrac{\mu_0NI}{2\pi r}$ |

**Forza tra due fili paralleli** a distanza $d$: per unità di lunghezza
$$
\frac{F}{L}=\frac{\mu_0I_1I_2}{2\pi d},
$$
attrattiva se le correnti sono concordi. Era la definizione storica dell'ampere.

---

## 12. Magnetismo nella materia

> [!PREREQ]
> [Momento magnetico](#_10-forza-di-lorentz), [Ampère](#_11-legge-di-biot-e-savart-e-legge-di-ampère); il parallelo con [dielettrici](#_7-dielettrici).

> [!DEF]
> **Magnetizzazione** $\mathbf M$: momento magnetico per unità di volume. Equivale a correnti amperiane $\mathbf J_m=\nabla\times\mathbf M$ e $\mathbf K_m=\mathbf M\times\hat{\mathbf n}$.
> **Campo** $\mathbf H=\dfrac{\mathbf B}{\mu_0}-\mathbf M$, che soddisfa
> $$
> \oint\mathbf H\cdot\mathrm d\mathbf l=I_{\text{lib,conc}} .
> $$

Materiali lineari: $\mathbf M=\chi_m\mathbf H$, $\mathbf B=\mu_0\mu_r\mathbf H$ con $\mu_r=1+\chi_m$.

| Tipo | $\chi_m$ | Origine |
|---|---|---|
| diamagnetico | $\approx-10^{-5}$ | risposta indotta degli orbitali (tutti i materiali) |
| paramagnetico | $\approx10^{-5}\div10^{-3}$, $\propto1/T$ (Curie) | allineamento di momenti permanenti |
| ferromagnetico | $10^2\div10^5$, non lineare | domini, isteresi; sotto la temperatura di Curie |

**Condizioni di raccordo** (senza correnti libere superficiali): $B_{1n}=B_{2n}$, $H_{1t}=H_{2t}$.

> [!WARNING]
> **Attenzione:** nei ferromagneti $\mu_r$ non è una costante: dipende da $H$ e dalla storia del materiale (ciclo di isteresi). Le formule lineari valgono solo come approssimazione.

---

## 13. Induzione elettromagnetica

> [!PREREQ]
> [Flusso](#_3-flusso-e-legge-di-gauss), [forza di Lorentz](#_10-forza-di-lorentz), teorema di Stokes.

> [!THM]
> **Legge di Faraday–Neumann–Lenz.** In un circuito $\gamma$ la forza elettromotrice indotta è
> $$
> \mathcal E=\oint_\gamma\big(\mathbf E+\mathbf v\times\mathbf B\big)\cdot\mathrm d\mathbf l=-\frac{\mathrm d\Phi_B}{\mathrm dt},
> \qquad \Phi_B=\int_S\mathbf B\cdot\hat{\mathbf n}\dd A .
> $$

Il flusso può cambiare per due ragioni, e la legge le unifica:
1. **circuito in moto** in $\mathbf B$ statico: la f.e.m. è dovuta a $\mathbf v\times\mathbf B$ (f.e.m. *mozionale*);
2. **$\mathbf B$ variabile** con circuito fermo: compare un campo elettrico non conservativo,
$$
\nabla\times\mathbf E=-\frac{\partial\mathbf B}{\partial t}.
$$

**Esempio: barretta su binari.** Barretta di lunghezza $\ell$ che scorre a velocità $v$ su binari chiusi da $R$, con $\mathbf B$ uniforme perpendicolare. Si ha $\Phi=B\ell x$, quindi
$$
\abs{\mathcal E}=B\ell v,\qquad I=\frac{B\ell v}{R},\qquad F_{\text{frenante}}=\frac{B^2\ell^2v}{R}.
$$
La potenza meccanica per mantenere $v$ costante è $Fv=\frac{B^2\ell^2v^2}{R}=RI^2$: tutta dissipata per effetto Joule.

**Legge di Lenz.** Il segno meno dice che la corrente indotta si oppone alla variazione di flusso che la genera. È la conservazione dell'energia: col segno opposto la barretta accelererebbe da sola.

**Generatore.** Una spira di area $A$ che ruota con velocità angolare $\omega$ in $\mathbf B$ uniforme ha $\Phi=BA\cos\omega t$, quindi $\mathcal E=BA\omega\sin\omega t$: corrente alternata.

**🎬 In movimento.** La barretta che scorre cambia l'area del circuito e quindi il flusso: compaiono la f.e.m. $\mathcal E=-\frac{\dd\Phi}{\dd t}$, la corrente indotta e la forza che frena (legge di Lenz).

<div class="anim" id="anim-induzione" data-anim="induzione">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 14. Autoinduzione e circuiti RL, RLC

> [!PREREQ]
> [Mattoncino 13](#_13-induzione-elettromagnetica); oscillazioni smorzate: [Fisica I – Oscillazioni](/fisica-1/basi-teoria.md#_8-oscillazioni).

> [!DEF]
> **Induttanza.** Il flusso concatenato con un circuito dovuto alla sua stessa corrente è proporzionale a $I$: $\Phi=LI$ (henry, H). Quindi $\mathcal E_L=-L\,\dfrac{\mathrm dI}{\mathrm dt}$.
> Tra due circuiti: $\Phi_{2}=M I_1$, con $M_{12}=M_{21}$ (mutua induttanza).

Solenoide di $N$ spire, lunghezza $\ell$, sezione $A$: $B=\mu_0\frac N\ell I$, $\Phi=NBA$, quindi
$$
L=\mu_0\frac{N^2A}{\ell}.
$$

**Circuito RL** con generatore $\mathcal E$ chiuso a $t=0$:
$$
L\dot I+RI=\mathcal E
\;\Longrightarrow\;
I(t)=\frac{\mathcal E}{R}\big(1-e^{-t/\tau}\big),\quad \tau=\frac LR .
$$

**Energia magnetica.** Il lavoro per instaurare la corrente è $\int LI\dd I=\frac12LI^2$. Per il solenoide si ottiene la densità
$$
u_B=\frac{B^2}{2\mu_0},
$$
valida in generale (nel vuoto).

**Circuito RLC serie** (senza generatore):
$$
L\ddot q+R\dot q+\frac qC=0 .
$$
È l'oscillatore smorzato con $\omega_0=\frac1{\sqrt{LC}}$ e $\gamma=\frac{R}{2L}$:
- $\gamma<\omega_0$: oscillazioni smorzate con $\omega=\sqrt{\omega_0^2-\gamma^2}$;
- $\gamma=\omega_0$: smorzamento critico;
- $\gamma>\omega_0$: sovrasmorzato.

| Meccanica | Elettricità |
|---|---|
| $x$, $v$ | $q$, $I$ |
| massa $m$ | induttanza $L$ |
| attrito $b$ | resistenza $R$ |
| molla $k$ | $1/C$ |

**Corrente alternata.** Con $\mathcal E=\mathcal E_0\cos\omega t$ si usano i fasori e le impedenze $Z_R=R$, $Z_L=i\omega L$, $Z_C=\frac{1}{i\omega C}$. Per l'RLC serie
$$
\abs Z=\sqrt{R^2+\Big(\omega L-\frac1{\omega C}\Big)^2},
$$
minima alla **risonanza** $\omega=\omega_0$, dove la corrente è massima e in fase con la tensione.

---

## 15. Equazioni di Maxwell

> [!PREREQ]
> [Gauss](#_3-flusso-e-legge-di-gauss), [Ampère](#_11-legge-di-biot-e-savart-e-legge-di-ampère), [Faraday](#_13-induzione-elettromagnetica), [continuità](#_8-corrente-elettrica-e-legge-di-ohm).

**Il problema di Ampère.** Prendendo la divergenza di $\nabla\times\mathbf B=\mu_0\mathbf J$ si ottiene $0=\mu_0\nabla\cdot\mathbf J$, che contraddice la continuità quando $\partial_t\rho\neq0$ (ad esempio mentre un condensatore si carica).

**La correzione di Maxwell.** Da Gauss, $\partial_t\rho=\varepsilon_0\nabla\cdot\partial_t\mathbf E$, quindi
$$
\nabla\cdot\Big(\mathbf J+\varepsilon_0\frac{\partial\mathbf E}{\partial t}\Big)=0 .
$$
Basta aggiungere la **corrente di spostamento** $\varepsilon_0\partial_t\mathbf E$ a secondo membro.

> [!THM]
> **Equazioni di Maxwell nel vuoto** (forma locale):
> $$
> \begin{aligned}
> \nabla\cdot\mathbf E&=\frac{\rho}{\varepsilon_0}, &
> \nabla\cdot\mathbf B&=0,\\
> \nabla\times\mathbf E&=-\frac{\partial\mathbf B}{\partial t}, &
> \nabla\times\mathbf B&=\mu_0\mathbf J+\mu_0\varepsilon_0\frac{\partial\mathbf E}{\partial t}.
> \end{aligned}
> $$

Forma integrale, per $S$ chiusa (prime due) o $S$ con bordo $\gamma$ (ultime due):
$$
\begin{aligned}
\oint_S\mathbf E\cdot\hat{\mathbf n}\dd A&=\frac{Q}{\varepsilon_0},\\
\oint_S\mathbf B\cdot\hat{\mathbf n}\dd A&=0,\\
\oint_\gamma\mathbf E\cdot\mathrm d\mathbf l&=-\frac{\mathrm d\Phi_B}{\mathrm dt},\\
\oint_\gamma\mathbf B\cdot\mathrm d\mathbf l&=\mu_0I+\mu_0\varepsilon_0\frac{\mathrm d\Phi_E}{\mathrm dt}.
\end{aligned}
$$

Insieme alla forza di Lorentz descrivono **tutta** l'elettrodinamica classica. Nella materia si scrivono con $\mathbf D$ e $\mathbf H$ e le sole sorgenti libere.

> [!TIP]
> **Intuizione:** senza la corrente di spostamento un campo $\mathbf E$ variabile non genererebbe $\mathbf B$, e non esisterebbero onde elettromagnetiche. È il termine che ha unificato elettricità, magnetismo e ottica.

---

## 16. Onde elettromagnetiche e vettore di Poynting

> [!PREREQ]
> [Mattoncino 15](#_15-equazioni-di-maxwell); identità $\nabla\times(\nabla\times\mathbf F)=\nabla(\nabla\cdot\mathbf F)-\Delta\mathbf F$.

**Equazione delle onde.** Nel vuoto senza sorgenti ($\rho=0$, $\mathbf J=0$), prendo il rotore della legge di Faraday:
$$
\begin{aligned}
\nabla\times(\nabla\times\mathbf E)&=-\partial_t(\nabla\times\mathbf B)\\
\nabla(\underbrace{\nabla\cdot\mathbf E}_{0})-\Delta\mathbf E&=-\mu_0\varepsilon_0\,\partial_t^2\mathbf E .
\end{aligned}
$$
Quindi
$$
\Delta\mathbf E=\frac{1}{c^2}\frac{\partial^2\mathbf E}{\partial t^2},\qquad c=\frac{1}{\sqrt{\mu_0\varepsilon_0}}\approx3{,}00\cdot10^8\,\mathrm{m/s},
$$
e lo stesso vale per $\mathbf B$. Maxwell riconobbe in $c$ la velocità della luce.

**Onda piana monocromatica** che viaggia lungo $\hat{\mathbf k}$:
$$
\mathbf E=\mathbf E_0\cos(\mathbf k\cdot\mathbf r-\omega t),\qquad \omega=ck .
$$
Dalle equazioni di Maxwell segue che:
- l'onda è **trasversale**: $\mathbf E\perp\hat{\mathbf k}$ e $\mathbf B\perp\hat{\mathbf k}$;
- $\mathbf B=\frac1c\,\hat{\mathbf k}\times\mathbf E$, quindi $\abs{\mathbf B}=\abs{\mathbf E}/c$ e $\mathbf E\perp\mathbf B$.

> [!THM]
> **Teorema di Poynting** (conservazione dell'energia elettromagnetica). Con
> $$
> u=\frac{\varepsilon_0}{2}E^2+\frac{B^2}{2\mu_0},\qquad \mathbf S=\frac{1}{\mu_0}\,\mathbf E\times\mathbf B,
> $$
> vale
> $$
> \frac{\partial u}{\partial t}+\nabla\cdot\mathbf S=-\mathbf J\cdot\mathbf E .
> $$

**Dimostrazione.** Usando le due equazioni con i rotori:
$$
\begin{aligned}
\partial_tu&=\varepsilon_0\mathbf E\cdot\partial_t\mathbf E+\tfrac1{\mu_0}\mathbf B\cdot\partial_t\mathbf B\\
&=\tfrac1{\mu_0}\mathbf E\cdot(\nabla\times\mathbf B)-\mathbf E\cdot\mathbf J-\tfrac1{\mu_0}\mathbf B\cdot(\nabla\times\mathbf E).
\end{aligned}
$$
Per l'identità $\nabla\cdot(\mathbf E\times\mathbf B)=\mathbf B\cdot(\nabla\times\mathbf E)-\mathbf E\cdot(\nabla\times\mathbf B)$ si ottiene $\partial_tu=-\nabla\cdot\mathbf S-\mathbf J\cdot\mathbf E$. $\square$

Lettura: l'energia in un volume diminuisce perché esce flusso $\mathbf S$ dal bordo o perché il campo lavora sulle cariche (Joule).

**Intensità** di un'onda piana (media temporale):
$$
I=\langle S\rangle=\frac12c\,\varepsilon_0E_0^2 .
$$
**Pressione di radiazione:** $p=I/c$ su una superficie assorbente, $2I/c$ su una riflettente.

---

## 17. Riflessione e rifrazione

> [!PREREQ]
> [Onde elettromagnetiche](#_16-onde-elettromagnetiche-e-vettore-di-poynting), [condizioni di raccordo](#_7-dielettrici).

In un mezzo lineare la velocità di propagazione è $v=\frac{1}{\sqrt{\varepsilon\mu}}=\frac cn$, con **indice di rifrazione** $n=\sqrt{\varepsilon_r\mu_r}\approx\sqrt{\varepsilon_r}$.

> [!THM]
> **Leggi della riflessione e di Snell.** Un'onda piana incide con angolo $\theta_1$ sulla superficie piana tra due mezzi. I raggi riflesso e rifratto stanno nel piano di incidenza e
> $$
> \theta_r=\theta_1,\qquad n_1\sin\theta_1=n_2\sin\theta_2 .
> $$

**Dimostrazione (cenno).** Le condizioni di raccordo devono valere in ogni punto della superficie e in ogni istante. Quindi le tre onde hanno la stessa frequenza e la stessa componente tangenziale del vettore d'onda: $k_1\sin\theta_1=k_1\sin\theta_r=k_2\sin\theta_2$. Con $k=n\omega/c$ si ottengono entrambe le leggi. $\square$

- **Riflessione totale** (da $n_1>n_2$): se $\sin\theta_1>n_2/n_1$ non c'è onda rifratta. Su questo si basano le fibre ottiche.
- **Angolo di Brewster:** $\tan\theta_B=n_2/n_1$. A questo angolo la luce riflessa è totalmente polarizzata perpendicolarmente al piano di incidenza.
- **Incidenza normale:** la frazione di intensità riflessa è
$$
R=\Big(\frac{n_1-n_2}{n_1+n_2}\Big)^2
$$
(circa il $4\%$ tra aria e vetro).

---

## 18. Interferenza e diffrazione

> [!PREREQ]
> [Onde piane](#_16-onde-elettromagnetiche-e-vettore-di-poynting); somme di esponenziali complessi.

**Principio:** le equazioni di Maxwell sono lineari, quindi i campi si sommano. Ma l'intensità è quadratica e compare un termine di **interferenza**. Per due onde coerenti di pari intensità $I_0$ e sfasamento $\delta$:
$$
I=2I_0(1+\cos\delta)=4I_0\cos^2\frac\delta2 .
$$

**Doppia fenditura di Young** (fenditure a distanza $d$, schermo lontano). La differenza di cammino è $d\sin\theta$, quindi $\delta=\frac{2\pi}{\lambda}d\sin\theta$ e
$$
\text{massimi: } d\sin\theta=m\lambda,\qquad \text{minimi: } d\sin\theta=\Big(m+\tfrac12\Big)\lambda .
$$

**Reticolo** di $N$ fenditure: sommando $N$ fasori sfasati di $\delta$,
$$
I(\theta)=I_0\Big(\frac{\sin(N\delta/2)}{\sin(\delta/2)}\Big)^2 .
$$
I massimi principali restano a $d\sin\theta=m\lambda$, ma diventano alti $N^2I_0$ e stretti come $1/N$: per questo un reticolo separa bene le lunghezze d'onda.

**Diffrazione da fenditura singola** di larghezza $a$. Ogni punto della fenditura è sorgente (principio di Huygens–Fresnel); integrando,
$$
I(\theta)=I_0\Big(\frac{\sin\beta}{\beta}\Big)^2,\qquad \beta=\frac{\pi a\sin\theta}{\lambda},
$$
con minimi a $a\sin\theta=m\lambda$, $m\neq0$.

**Criterio di Rayleigh** (apertura circolare di diametro $D$): due sorgenti sono risolte se la loro separazione angolare supera
$$
\theta_{\min}\approx1{,}22\,\frac{\lambda}{D}.
$$

> [!WARNING]
> **Attenzione:** nella fenditura singola la condizione $a\sin\theta=m\lambda$ dà i **minimi**; nella doppia fenditura $d\sin\theta=m\lambda$ dà i **massimi**. Sono formule identiche con significato opposto: all'orale è una domanda trabocchetto classica.

**🎬 In movimento.** Due sorgenti in fase emettono onde circolari. Sullo schermo l'intensità è massima dove la differenza di cammino è un multiplo intero di $\lambda$ e nulla dove è un multiplo dispari di $\frac{\lambda}{2}$.

<div class="anim" id="anim-interferenza" data-anim="interferenza">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>
