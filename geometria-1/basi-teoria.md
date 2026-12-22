# 🧱 Geometria I – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte 0 – Richiami**

0. [Richiami di algebra lineare](#_0-richiami-di-algebra-lineare)

**Parte I – Endomorfismi**

1. [Autovalori e autovettori](#_1-autovalori-e-autovettori)
2. [Diagonalizzabilità](#_2-diagonalizzabilità)
3. [Polinomio minimo e Cayley–Hamilton](#_3-polinomio-minimo-e-cayleyhamilton)
4. [Forma canonica di Jordan](#_4-forma-canonica-di-jordan)

**Parte II – Forme bilineari e prodotti scalari**

5. [Forme bilineari simmetriche](#_5-forme-bilineari-simmetriche)
6. [Teorema di Sylvester e segnatura](#_6-teorema-di-sylvester-e-segnatura)
7. [Spazi euclidei e Gram–Schmidt](#_7-spazi-euclidei-e-gramschmidt)
8. [Teorema spettrale](#_8-teorema-spettrale)

**Parte III – Geometria affine ed euclidea**

9. [Spazi affini e sottospazi](#_9-spazi-affini-e-sottospazi)
10. [Affinità e isometrie](#_10-affinità-e-isometrie)
11. [Coniche](#_11-coniche)
12. [Quadriche](#_12-quadriche)

**Parte IV – Geometria proiettiva**

13. [Spazi proiettivi](#_13-spazi-proiettivi)
14. [Proiettività](#_14-proiettività)
15. [Coniche proiettive](#_15-coniche-proiettive)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta. Durante il ripasso usa la ricerca (in alto a sinistra) per saltare al teorema che ti serve. Gli esercizi sono in [Esercizi simili](/geometria-1/esami-simili.md).

---

## 0. Richiami di algebra lineare

> [!PREREQ]
> Nessuno: è il punto di partenza. $\mathbb K$ indica il campo $\R$ o $\C$.

> [!DEF]
> **Base e dimensione.** Una base di uno spazio vettoriale $V$ è un insieme di vettori linearmente indipendenti che genera $V$. Tutte le basi hanno lo stesso numero di elementi, $\dim V$.

> [!THM]
> **Teorema del rango (nullità più rango).** Se $f : V \to W$ è lineare e $\dim V < \infty$:
> $$\dim V = \dim\ker f + \dim\operatorname{Im} f.$$

> [!THM]
> **Formula di Grassmann.** Per sottospazi $U, W \subseteq V$ di dimensione finita:
> $$\dim(U + W) = \dim U + \dim W - \dim(U\cap W).$$

> [!THM]
> **Teorema di Rouché–Capelli.** Il sistema $A\vec x = \vec b$, con $A$ matrice $m\times n$, ha soluzioni se e solo se $\operatorname{rk} A = \operatorname{rk}(A\,|\,\vec b)$. In tal caso le soluzioni formano un sottospazio affine di dimensione $n - \operatorname{rk}A$.

**Matrice associata e cambio di base.** Fissate basi $\mathcal B$ di $V$ e $\mathcal C$ di $W$, la matrice $M^{\mathcal B}_{\mathcal C}(f)$ ha per colonne le coordinate in $\mathcal C$ delle immagini dei vettori di $\mathcal B$. Per un endomorfismo, cambiando base con matrice invertibile $P$ (le cui colonne sono i nuovi vettori di base scritti nella vecchia base):
$$A' = P^{-1} A P.$$
Due matrici così legate si dicono **simili**: rappresentano lo stesso endomorfismo in basi diverse.

> [!NOTE]
> **Determinante.** $\det(AB) = \det A\,\det B$; $A$ è invertibile se e solo se $\det A \ne 0$; matrici simili hanno lo stesso determinante, perché $\det(P^{-1}AP) = \det P^{-1}\det A\det P = \det A$.

---

## 1. Autovalori e autovettori

> [!PREREQ]
> [Matrice associata, cambio di base, determinante](#_0-richiami-di-algebra-lineare).

> [!DEF]
> **Autovalore e autovettore.** Sia $f : V \to V$ lineare. Uno scalare $\lambda \in \mathbb K$ è un autovalore se esiste $\vec v \ne \vec 0$ con $f(\vec v) = \lambda\vec v$; $\vec v$ si dice autovettore. L'**autospazio** è
> $$V_\lambda = \ker(f - \lambda\,\mathrm{id}).$$

> [!DEF]
> **Polinomio caratteristico.** $p_A(\lambda) = \det(A - \lambda I)$. È un polinomio di grado $n$ che non dipende dalla base scelta.

**Perché non dipende dalla base.** Se $A' = P^{-1}AP$, allora $A' - \lambda I = P^{-1}(A - \lambda I)P$, e per il [teorema di Binet](#_0-richiami-di-algebra-lineare) i determinanti coincidono.

> [!THM]
> $\lambda$ è autovalore di $A$ se e solo se $p_A(\lambda) = 0$.

**Dimostrazione.** Esiste $\vec v \ne \vec 0$ con $(A - \lambda I)\vec v = \vec 0$ se e solo se $\ker(A - \lambda I) \ne \{\vec 0\}$, cioè se e solo se $A - \lambda I$ non è invertibile, cioè se e solo se $\det(A - \lambda I) = 0$. $\square$

**🎬 In movimento.** Il vettore $v$ gira sul cerchio unitario e la freccia arancione è $Av$. Quando $Av$ diventa parallelo a $v$ la scena si ferma: $v$ è un autovettore e il rapporto è l'autovalore. La rotazione non ha autovettori reali, il taglio ne ha una sola direzione (non è diagonalizzabile).

<div class="anim" id="anim-autovettori" data-anim="autovettori" data-preset="sim">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!TIP]
> **Controlli rapidi:** la somma degli autovalori (contati con molteplicità, su $\C$) è $\operatorname{tr}A$ e il loro prodotto è $\det A$. Usali sempre per verificare il polinomio caratteristico.

> [!DEF]
> **Molteplicità.** La molteplicità **algebrica** $m_a(\lambda)$ è la molteplicità di $\lambda$ come radice di $p_A$. La molteplicità **geometrica** è $m_g(\lambda) = \dim V_\lambda = n - \operatorname{rk}(A - \lambda I)$.

> [!THM]
> **Disuguaglianza fondamentale.** Per ogni autovalore: $1 \le m_g(\lambda) \le m_a(\lambda)$.

**Dimostrazione.** Sia $d = m_g(\lambda)$ e $\vec v_1, \dots, \vec v_d$ una base di $V_\lambda$, completata a base di $V$. In questa base la matrice ha la forma a blocchi
$$\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix},$$
quindi $p_A(t) = (\lambda - t)^d\,\det(C - tI)$. Dunque $(\lambda - t)^d$ divide $p_A$, cioè $d \le m_a(\lambda)$. $\square$

> [!THM]
> **Autovettori di autovalori distinti sono indipendenti.** Se $\vec v_1, \dots, \vec v_k$ sono autovettori relativi ad autovalori a due a due distinti $\lambda_1, \dots, \lambda_k$, allora sono linearmente indipendenti.

**Dimostrazione (per induzione su $k$).** Per $k = 1$ è vero perché $\vec v_1 \ne \vec 0$. Supponiamo vero per $k - 1$ e sia $\sum_{i=1}^k c_i\vec v_i = \vec 0$. Applicando $f$ e sottraendo $\lambda_k$ volte la relazione:
$$\sum_{i=1}^{k-1} c_i\,(\lambda_i - \lambda_k)\,\vec v_i = \vec 0.$$
Per ipotesi induttiva $c_i(\lambda_i - \lambda_k) = 0$ per $i < k$, e poiché $\lambda_i \ne \lambda_k$ si ha $c_i = 0$. Resta $c_k\vec v_k = \vec 0$, quindi $c_k = 0$. $\square$

---

## 2. Diagonalizzabilità

> [!PREREQ]
> [Autovalori, molteplicità, indipendenza degli autovettori](#_1-autovalori-e-autovettori).

> [!DEF]
> $f$ è **diagonalizzabile** se esiste una base di $V$ fatta di autovettori. Equivalentemente $A$ è simile a una matrice diagonale: $P^{-1}AP = D$, dove le colonne di $P$ sono gli autovettori e $D$ ha sulla diagonale gli autovalori **nello stesso ordine**.

> [!THM]
> **Criterio di diagonalizzabilità.** $A \in \mathbb K^{n\times n}$ è diagonalizzabile su $\mathbb K$ se e solo se:
> 1. $p_A$ si scompone in fattori lineari su $\mathbb K$ (tutti gli autovalori stanno in $\mathbb K$);
> 2. per ogni autovalore $m_g(\lambda) = m_a(\lambda)$.

**Dimostrazione (cenno).** Gli autospazi sono in somma diretta (per l'indipendenza degli autovettori di autovalori distinti), quindi $\dim\bigoplus_\lambda V_\lambda = \sum_\lambda m_g(\lambda)$. Si ha una base di autovettori se e solo se questa somma vale $n$. Ma $\sum_\lambda m_g \le \sum_\lambda m_a \le n$, con la prima uguaglianza se e solo se vale (2) e la seconda se e solo se vale (1). $\square$

> [!TIP]
> **Strategia di attacco:**
> 1. Calcola $p_A$ e fattorizzalo (verifica con traccia e determinante).
> 2. Se gli autovalori sono $n$ e **distinti**, hai finito: è diagonalizzabile.
> 3. Altrimenti, per ogni autovalore **multiplo** calcola $m_g = n - \operatorname{rk}(A - \lambda I)$. Gli autovalori semplici hanno sempre $m_g = m_a = 1$: non serve controllarli.

> [!WARNING]
> **Attenzione:** una matrice reale può essere diagonalizzabile su $\C$ ma non su $\R$, per esempio la rotazione $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$, con $p(\lambda) = \lambda^2 + 1$. Leggi bene su quale campo chiede il testo.

**Applicazione: potenze.** Se $A = PDP^{-1}$ allora $A^k = PD^kP^{-1}$, e $D^k$ si calcola elevando i termini diagonali.

---

## 3. Polinomio minimo e Cayley–Hamilton

> [!PREREQ]
> [Polinomio caratteristico](#_1-autovalori-e-autovettori), [diagonalizzabilità](#_2-diagonalizzabilità).

> [!THM]
> **Teorema di Cayley–Hamilton.** Ogni matrice quadrata annulla il proprio polinomio caratteristico: $p_A(A) = 0$.

**Dimostrazione (caso diagonalizzabile su $\C$).** Se $A = PDP^{-1}$, allora $p_A(A) = P\,p_A(D)\,P^{-1}$, e $p_A(D)$ è diagonale con elementi $p_A(\lambda_i) = 0$. Le matrici diagonalizzabili su $\C$ sono dense in $\C^{n\times n}$ e $A \mapsto p_A(A)$ è continua, quindi l'identità vale per ogni $A$. $\square$

> [!DEF]
> **Polinomio minimo.** $\mu_A$ è il polinomio monico di grado minimo tale che $\mu_A(A) = 0$. Divide ogni polinomio che annulla $A$, in particolare divide $p_A$.

> [!THM]
> $\mu_A$ e $p_A$ hanno le **stesse radici** (gli autovalori), eventualmente con molteplicità diverse.

**Dimostrazione.** Se $A\vec v = \lambda\vec v$ con $\vec v \ne \vec 0$, allora $\mu_A(A)\vec v = \mu_A(\lambda)\vec v = \vec 0$, quindi $\mu_A(\lambda) = 0$. Viceversa le radici di $\mu_A$ sono radici di $p_A$ perché $\mu_A \mid p_A$. $\square$

> [!THM]
> **Criterio del polinomio minimo.** $A$ è diagonalizzabile su $\mathbb K$ se e solo se $\mu_A$ si scompone in fattori lineari **distinti** su $\mathbb K$.

> [!TIP]
> **Applicazione di Cayley–Hamilton: l'inversa.** Se $p_A(\lambda) = (-1)^n(\lambda^n + c_{n-1}\lambda^{n-1} + \dots + c_0)$ con $c_0 \ne 0$, allora da $p_A(A) = 0$:
> $$A^{-1} = -\frac{1}{c_0}\big(A^{n-1} + c_{n-1}A^{n-2} + \dots + c_1 I\big).$$

---

## 4. Forma canonica di Jordan

> [!PREREQ]
> [Polinomio minimo](#_3-polinomio-minimo-e-cayleyhamilton), [molteplicità](#_1-autovalori-e-autovettori).

> [!DEF]
> **Blocco di Jordan** di ordine $k$ e autovalore $\lambda$:
> $$J_k(\lambda) = \begin{pmatrix} \lambda & 1 & & \\ & \lambda & \ddots & \\ & & \ddots & 1 \\ & & & \lambda \end{pmatrix}.$$

> [!THM]
> **Teorema di Jordan.** Se $p_A$ si scompone in fattori lineari su $\mathbb K$ (sempre vero su $\C$), allora $A$ è simile a una matrice diagonale a blocchi di Jordan, unica a meno dell'ordine dei blocchi.

Come si legge la forma di Jordan da $A$:

| Dato | Significato |
|---|---|
| $m_a(\lambda)$ | somma degli ordini dei blocchi di $\lambda$ |
| $m_g(\lambda)$ | **numero** di blocchi di $\lambda$ |
| esponente di $(t-\lambda)$ in $\mu_A$ | ordine del blocco **più grande** di $\lambda$ |

> [!THM]
> **Conteggio esatto dei blocchi.** Posto $d_k = \dim\ker(A - \lambda I)^k$ (con $d_0 = 0$), il numero di blocchi di $\lambda$ di ordine **almeno** $k$ è $d_k - d_{k-1}$. Il numero di blocchi di ordine **esattamente** $k$ è
> $$(d_k - d_{k-1}) - (d_{k+1} - d_k).$$

**Perché.** Un blocco $J_s(\lambda)$ contribuisce a $\dim\ker(J_s - \lambda I)^k$ con $\min(k, s)$. Passando da $k-1$ a $k$, la dimensione cresce di $1$ esattamente per i blocchi con $s \ge k$. $\square$

> [!TIP]
> **Strategia di attacco per la base di Jordan (un blocco di ordine $k$):** scegli $\vec v_k \in \ker N^k \setminus \ker N^{k-1}$, con $N = A - \lambda I$, e poni $\vec v_{k-1} = N\vec v_k$, …, $\vec v_1 = N\vec v_2$. La base $(\vec v_1, \dots, \vec v_k)$ (in quest'ordine!) dà il blocco $J_k(\lambda)$, perché $A\vec v_1 = \lambda\vec v_1$ e $A\vec v_j = \lambda\vec v_j + \vec v_{j-1}$.

> [!WARNING]
> **Attenzione:** per matrici fino a $3\times 3$ bastano $m_a$ e $m_g$ per determinare la forma di Jordan. Da $4\times 4$ no: con $m_a = 4$ e $m_g = 2$ i blocchi possono essere $(2,2)$ oppure $(3,1)$. Serve il rango di $N^2$ (o il polinomio minimo).

---

## 5. Forme bilineari simmetriche

> [!PREREQ]
> [Matrice associata e cambio di base](#_0-richiami-di-algebra-lineare).

> [!DEF]
> **Forma bilineare simmetrica.** $b : V \times V \to \mathbb K$ lineare in ciascun argomento e con $b(\vec u, \vec v) = b(\vec v, \vec u)$. Fissata una base, $b(\vec x, \vec y) = \vec x^{\mathsf T} B\,\vec y$ con $B$ simmetrica, $B_{ij} = b(\vec e_i, \vec e_j)$. La **forma quadratica** associata è $q(\vec x) = b(\vec x, \vec x)$.

$b$ si ricostruisce da $q$ con la **formula di polarizzazione**: $b(\vec u, \vec v) = \tfrac12\big(q(\vec u + \vec v) - q(\vec u) - q(\vec v)\big)$.

> [!WARNING]
> **Attenzione:** da $q(x, y) = x^2 + 6xy + y^2$ la matrice è $\begin{pmatrix} 1 & 3 \\ 3 & 1 \end{pmatrix}$: i coefficienti dei termini misti vanno **divisi per 2** fuori diagonale.

> [!THM]
> **Cambio di base: congruenza.** Se $P$ è la matrice di cambio di base, la matrice di $b$ nella nuova base è
> $$B' = P^{\mathsf T} B P.$$
> Si dice che $B$ e $B'$ sono **congruenti**. Il rango si conserva (perché $P$ è invertibile); il determinante no, ma il suo **segno** su $\R$ sì, perché $\det B' = (\det P)^2\det B$.

> [!DEF]
> **Nucleo (radicale)** di $b$: $\ker b = \{\vec v : b(\vec v, \vec w) = 0\ \forall\vec w\} = \ker B$. $b$ è **non degenere** se $\ker b = \{\vec 0\}$, cioè $\det B \ne 0$.

---

## 6. Teorema di Sylvester e segnatura

> [!PREREQ]
> [Forme bilineari e congruenza](#_5-forme-bilineari-simmetriche).

> [!THM]
> **Esistenza di basi ortogonali.** Ogni forma bilineare simmetrica su un campo di caratteristica diversa da $2$ ammette una base in cui la sua matrice è diagonale.

**Idea della dimostrazione.** Se $q \equiv 0$ ogni base va bene. Altrimenti esiste $\vec v_1$ con $q(\vec v_1) \ne 0$ (se $b$ non è nulla, la polarizzazione impedisce che $q$ sia nulla). Allora $V = \langle\vec v_1\rangle \oplus \vec v_1^{\perp}$, e si procede per induzione su $\vec v_1^\perp$. $\square$

> [!THM]
> **Legge d'inerzia di Sylvester.** Su $\R$, in ogni base diagonalizzante il numero $p$ di coefficienti positivi, $r$ di negativi e $z$ di nulli è sempre lo stesso. La terna (o la coppia $(p, r)$) si chiama **segnatura**. Ogni forma è congruente a
> $$\operatorname{diag}(\underbrace{1,\dots,1}_{p},\ \underbrace{-1,\dots,-1}_{r},\ \underbrace{0,\dots,0}_{z}).$$

**Idea della dimostrazione.** $p$ è la dimensione massima di un sottospazio su cui $q$ è definita positiva. Se due basi dessero $p < p'$, il sottospazio positivo della seconda (di dimensione $p'$) e quello "non positivo" della prima (di dimensione $n - p$) avrebbero, per [Grassmann](#_0-richiami-di-algebra-lineare), intersezione non nulla: un vettore con $q > 0$ e $q \le 0$ insieme, assurdo. $\square$

Tre metodi per calcolare la segnatura:

1. **Completamento dei quadrati** (Lagrange): scrivi $q$ come somma di quadrati di forme lineari indipendenti.
2. **Segni degli autovalori** della matrice simmetrica (vedi il [teorema spettrale](#_8-teorema-spettrale)): $p$ = autovalori positivi, $r$ = negativi.
3. **Minori principali di testa** $D_1, \dots, D_n$:

> [!THM]
> **Criterio di Jacobi–Sylvester.** $q$ è **definita positiva** se e solo se $D_k > 0$ per ogni $k$. Più in generale, se tutti i $D_k \ne 0$, il numero di autovalori negativi è il numero di **cambi di segno** nella successione $1, D_1, D_2, \dots, D_n$.

> [!WARNING]
> **Attenzione:** "definita negativa" **non** significa $D_k < 0$ per ogni $k$: i segni devono **alternarsi**, $D_1 < 0$, $D_2 > 0$, $D_3 < 0$, … E se un minore si annulla, il criterio non si applica: usa un altro metodo.

**🎬 In movimento.** La forma $q(x,y) = ax^2 + 2bxy + cy^2$: la segnatura si legge dai segni degli autovalori di $H$ (o dai minori principali, $a$ e $\det H$). Gli assi tratteggiati sono gli autovettori: nella base ortonormale che li contiene la forma diventa $\lambda_1 x'^2 + \lambda_2 y'^2$.

<div class="anim" id="anim-hessiana-2" data-anim="hessiana">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 7. Spazi euclidei e Gram–Schmidt

> [!PREREQ]
> [Forme bilineari](#_5-forme-bilineari-simmetriche), [segnatura](#_6-teorema-di-sylvester-e-segnatura).

> [!DEF]
> **Prodotto scalare (euclideo).** Forma bilineare simmetrica **definita positiva** $\langle\cdot,\cdot\rangle$ su uno spazio reale. Norma: $\norm{\vec v} = \sqrt{\langle\vec v, \vec v\rangle}$.

> [!THM]
> **Disuguaglianza di Cauchy–Schwarz.** $\abs{\langle\vec u, \vec v\rangle} \le \norm{\vec u}\,\norm{\vec v}$, con l'uguaglianza se e solo se $\vec u, \vec v$ sono dipendenti.

**Dimostrazione.** Se $\vec v = \vec 0$ è ovvia. Altrimenti, per ogni $t \in \R$:
$$
\begin{aligned}
0 &\le \norm{\vec u + t\vec v}^2 \\
&= \norm{\vec v}^2 t^2 + 2\langle\vec u, \vec v\rangle\, t + \norm{\vec u}^2 .
\end{aligned}
$$
Un trinomio di secondo grado sempre $\ge 0$ ha discriminante $\le 0$: $4\langle\vec u,\vec v\rangle^2 - 4\norm{\vec u}^2\norm{\vec v}^2 \le 0$. L'uguaglianza vale se e solo se il trinomio ha una radice $t_0$, cioè $\vec u + t_0\vec v = \vec 0$. $\square$

Conseguenze: la disuguaglianza triangolare $\norm{\vec u + \vec v} \le \norm{\vec u} + \norm{\vec v}$ e la definizione di angolo $\cos\theta = \dfrac{\langle\vec u,\vec v\rangle}{\norm{\vec u}\norm{\vec v}}$.

> [!THM]
> **Ortogonalizzazione di Gram–Schmidt.** Da una base $\vec v_1, \dots, \vec v_n$ si ottiene una base ortogonale con
> $$
> \begin{aligned}
> \vec u_1 &= \vec v_1, \\
> \vec u_k &= \vec v_k - \sum_{j=1}^{k-1}\frac{\langle\vec v_k, \vec u_j\rangle}{\langle\vec u_j, \vec u_j\rangle}\,\vec u_j .
> \end{aligned}
> $$
> Inoltre $\langle\vec u_1, \dots, \vec u_k\rangle = \langle\vec v_1, \dots, \vec v_k\rangle$ per ogni $k$. Dividendo per le norme si ottiene una base **ortonormale**.

**Perché funziona.** Per induzione, $\vec u_1, \dots, \vec u_{k-1}$ sono ortogonali. Moltiplicando la definizione di $\vec u_k$ per $\vec u_i$ ($i < k$), sopravvive solo il termine $j = i$:
$$\langle\vec u_k, \vec u_i\rangle = \langle\vec v_k, \vec u_i\rangle - \frac{\langle\vec v_k, \vec u_i\rangle}{\langle\vec u_i, \vec u_i\rangle}\langle\vec u_i, \vec u_i\rangle = 0. \qquad\square$$

> [!DEF]
> **Complemento ortogonale e proiezione.** Per un sottospazio $W$, $W^\perp = \{\vec v : \langle\vec v, \vec w\rangle = 0\ \forall\vec w \in W\}$. Vale $V = W \oplus W^\perp$. Se $\vec u_1, \dots, \vec u_k$ è una base **ortogonale** di $W$:
> $$\pi_W(\vec v) = \sum_{j=1}^k\frac{\langle\vec v, \vec u_j\rangle}{\langle\vec u_j, \vec u_j\rangle}\,\vec u_j .$$
> $\pi_W(\vec v)$ è il punto di $W$ più vicino a $\vec v$, e $d(\vec v, W) = \norm{\vec v - \pi_W(\vec v)}$.

> [!TIP]
> **Verifica obbligatoria:** dopo una proiezione controlla che $\vec v - \pi_W(\vec v)$ sia ortogonale a **tutti** i generatori di $W$. Costa trenta secondi e scova quasi ogni errore di conto.

**🎬 In movimento.** I tre passi del procedimento uno dopo l'altro: normalizzare $v_1$, togliere a $v_2$ la proiezione su $e_1$, normalizzare quello che resta.

<div class="anim" id="anim-gram-schmidt" data-anim="gram-schmidt">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 8. Teorema spettrale

> [!PREREQ]
> [Diagonalizzabilità](#_2-diagonalizzabilità), [Gram–Schmidt e complemento ortogonale](#_7-spazi-euclidei-e-gramschmidt).

> [!DEF]
> **Matrice ortogonale:** $Q^{\mathsf T}Q = I$, cioè le colonne sono una base ortonormale. Conserva il prodotto scalare, ha $\det Q = \pm 1$, e $Q^{-1} = Q^{\mathsf T}$.

> [!THM]
> **Teorema spettrale reale.** Se $A \in \R^{n\times n}$ è simmetrica, allora:
> 1. tutti gli autovalori di $A$ sono reali;
> 2. autovettori di autovalori distinti sono ortogonali;
> 3. esiste $Q$ ortogonale con $Q^{\mathsf T}AQ = D$ diagonale.

**Dimostrazione.**

(1) Sia $A\vec v = \lambda\vec v$ con $\vec v \in \C^n$ non nullo. Coniugando, $A\bar{\vec v} = \bar\lambda\bar{\vec v}$ ($A$ è reale). Allora
$$\lambda\,\bar{\vec v}^{\mathsf T}\vec v = \bar{\vec v}^{\mathsf T}A\vec v = (A\bar{\vec v})^{\mathsf T}\vec v = \bar\lambda\,\bar{\vec v}^{\mathsf T}\vec v,$$
usando $A = A^{\mathsf T}$. Poiché $\bar{\vec v}^{\mathsf T}\vec v = \sum\abs{v_i}^2 > 0$, si ha $\lambda = \bar\lambda$.

(2) Se $A\vec u = \lambda\vec u$ e $A\vec v = \mu\vec v$ con $\lambda \ne \mu$: $\lambda\langle\vec u,\vec v\rangle = \langle A\vec u, \vec v\rangle = \langle\vec u, A\vec v\rangle = \mu\langle\vec u,\vec v\rangle$, quindi $\langle\vec u,\vec v\rangle = 0$.

(3) Per induzione su $n$. Per (1) esiste un autovettore reale $\vec v_1$, che normalizziamo. Il sottospazio $W = \vec v_1^\perp$ è invariante: se $\vec w \perp \vec v_1$, allora $\langle A\vec w, \vec v_1\rangle = \langle\vec w, A\vec v_1\rangle = \lambda_1\langle\vec w, \vec v_1\rangle = 0$. La restrizione di $A$ a $W$ è ancora simmetrica, e per ipotesi induttiva $W$ ha una base ortonormale di autovettori. Aggiungendo $\vec v_1$ si conclude. $\square$

**🎬 In movimento.** Con la matrice **simmetrica** le due direzioni in cui la scena si ferma (gli autospazi, tratteggiati) sono ortogonali, come garantisce il teorema spettrale, e sono gli assi dell'ellisse immagine del cerchio. Confrontala con la **triangolare**: autovalori reali, ma autovettori non ortogonali.

<div class="anim" id="anim-autovettori-2" data-anim="autovettori" data-preset="sim">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!TIP]
> **Strategia di attacco (diagonalizzazione ortogonale):**
> 1. Trova autovalori e una base di ogni autospazio.
> 2. Per autospazi di dimensione $\ge 2$, applica **Gram–Schmidt dentro l'autospazio** (autospazi diversi sono già ortogonali tra loro per il punto 2).
> 3. Normalizza e metti i vettori come colonne di $Q$.

> [!NOTE]
> **Collegamento con Sylvester.** Per $A$ simmetrica, $Q^{\mathsf T}AQ = D$ è **insieme** una similitudine e una congruenza (perché $Q^{-1} = Q^{\mathsf T}$). Quindi la segnatura di $q(\vec x) = \vec x^{\mathsf T}A\vec x$ si legge dai segni degli autovalori.

---

## 9. Spazi affini e sottospazi

> [!PREREQ]
> [Rouché–Capelli, Grassmann](#_0-richiami-di-algebra-lineare).

> [!DEF]
> **Sottospazio affine** di $\mathbb A^n$: insieme $S = P + W = \{P + \vec w : \vec w \in W\}$ con $P$ punto e $W$ sottospazio vettoriale (la **giacitura**). $\dim S = \dim W$.

Due rappresentazioni:

- **parametrica:** $X = P + t_1\vec w_1 + \dots + t_k\vec w_k$;
- **cartesiana:** sistema lineare $A\vec x = \vec b$, con $\operatorname{rk} A = n - k$ equazioni indipendenti.

Si passa dalla parametrica alla cartesiana eliminando i parametri, e viceversa risolvendo il sistema.

> [!DEF]
> **Posizione reciproca.** Due sottospazi affini $S_1 = P_1 + W_1$ e $S_2 = P_2 + W_2$ sono:
> - **incidenti** se $S_1 \cap S_2 \ne \emptyset$;
> - **paralleli** se $W_1 \subseteq W_2$ o $W_2 \subseteq W_1$;
> - **sghembi** se non sono né incidenti né paralleli.

> [!THM]
> **Criterio per due rette di $\mathbb A^3$.** Siano $r = P + \langle\vec d\rangle$ e $s = Q + \langle\vec e\rangle$. Allora $r$ e $s$ sono **complanari** se e solo se
> $$\det\big(\vec d \mid \vec e \mid \overrightarrow{PQ}\big) = 0.$$
> Se sono complanari: parallele se $\vec d \parallel \vec e$, incidenti altrimenti. Se non sono complanari sono sghembe.

**Distanza tra rette sghembe** in $\R^3$ euclideo: con $\vec n = \vec d \times \vec e$,
$$d(r, s) = \frac{\abs{\overrightarrow{PQ}\cdot\vec n}}{\norm{\vec n}}.$$
Infatti la distanza è la lunghezza della proiezione di $\overrightarrow{PQ}$ sulla direzione comune perpendicolare a entrambe le rette.

> [!NOTE]
> **Distanza punto–piano.** Per $\pi : ax + by + cz + d = 0$ e $P_0 = (x_0, y_0, z_0)$:
> $$d(P_0, \pi) = \frac{\abs{ax_0 + by_0 + cz_0 + d}}{\sqrt{a^2 + b^2 + c^2}}.$$

---

## 10. Affinità e isometrie

> [!PREREQ]
> [Spazi affini](#_9-spazi-affini-e-sottospazi), [matrici ortogonali](#_8-teorema-spettrale).

> [!DEF]
> **Affinità** di $\mathbb A^n$: $f(\vec x) = A\vec x + \vec c$ con $A$ invertibile. **Isometria** di $\R^n$ euclideo: affinità con $A$ ortogonale. Le isometrie conservano distanze e angoli; le affinità conservano parallelismo, allineamento e rapporti di segmenti paralleli.

> [!THM]
> Un'affinità è determinata dalle immagini di $n + 1$ punti affinemente indipendenti, e per ogni scelta di $n+1$ immagini affinemente indipendenti esiste un'unica affinità.

> [!THM]
> **Classificazione delle isometrie del piano (Chasles).** Ogni isometria di $\R^2$ è di uno dei tipi:
>
> | $\det A$ | Punti fissi | Tipo |
> |---|---|---|
> | $+1$ | tutti | identità |
> | $+1$ | nessuno | traslazione |
> | $+1$ | uno | rotazione |
> | $-1$ | una retta | riflessione |
> | $-1$ | nessuno | glissoriflessione |

> [!TIP]
> **Strategia di attacco:** per classificare $f(\vec x) = A\vec x + \vec c$ calcola $\det A$ e risolvi $A\vec x + \vec c = \vec x$ per trovare i punti fissi. La tabella fa il resto.

---

## 11. Coniche

> [!PREREQ]
> [Teorema spettrale](#_8-teorema-spettrale), [isometrie](#_10-affinità-e-isometrie), [segnatura](#_6-teorema-di-sylvester-e-segnatura).

Una conica è il luogo degli zeri di un polinomio di secondo grado
$$a_{11}x^2 + 2a_{12}xy + a_{22}y^2 + 2a_{13}x + 2a_{23}y + a_{33} = 0.$$
In coordinate $\tilde{\vec x} = (x, y, 1)$ si scrive $\tilde{\vec x}^{\mathsf T}B\,\tilde{\vec x} = 0$, con
$$
B = \begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{12} & a_{22} & a_{23} \\ a_{13} & a_{23} & a_{33} \end{pmatrix},
\qquad
A = \begin{pmatrix} a_{11} & a_{12} \\ a_{12} & a_{22} \end{pmatrix}.
$$

> [!THM]
> **Invarianti euclidei.** Per isometrie (rototraslazioni) i numeri $\det B$, $\det A$ e $\operatorname{tr}A$ non cambiano. Per affinità si conservano i **segni** di $\det B$ e $\det A$.

> [!THM]
> **Classificazione.**
>
> | | $\det A > 0$ | $\det A = 0$ | $\det A < 0$ |
> |---|---|---|---|
> | $\det B \ne 0$ | ellisse | parabola | iperbole |
> | $\det B = 0$ | due rette complesse coniugate incidenti (un punto reale) | due rette parallele (reali, complesse o coincidenti) | due rette reali incidenti |
>
> Un'ellisse non degenere è **reale** se $\operatorname{tr}A\cdot\det B < 0$, **immaginaria** (senza punti reali) se $\operatorname{tr}A\cdot\det B > 0$.

> [!THM]
> **Forme canoniche euclidee.** Siano $\lambda_1, \lambda_2$ gli autovalori di $A$.
> - **Coniche a centro** ($\det A \ne 0$): esiste un'isometria che porta la conica in
> $$\lambda_1 X^2 + \lambda_2 Y^2 + \frac{\det B}{\det A} = 0.$$
> - **Parabola** ($\lambda_1 = 0 \ne \lambda_2$, $\det B \ne 0$):
> $$\lambda_2 Y^2 + 2\sqrt{-\frac{\det B}{\lambda_2}}\;X = 0.$$

**Dimostrazione (coniche a centro).** Il centro $C$ risolve $A\vec c = -(a_{13}, a_{23})^{\mathsf T}$ (gradiente nullo); traslando in $C$ scompaiono i termini lineari e resta $\vec x^{\mathsf T}A\vec x + k = 0$. Poiché la traslazione non cambia $\det B$, e la nuova $B$ è $\operatorname{diag}(A, k)$, si ha $\det B = k\det A$, cioè $k = \det B/\det A$. Infine per il [teorema spettrale](#_8-teorema-spettrale) una rotazione $Q$ diagonalizza $A$. $\square$

> [!TIP]
> **Strategia di attacco per la forma canonica:**
> 1. Scrivi $B$ e $A$ (attenzione ai fattori $2$).
> 2. Calcola $\det B$, $\det A$, $\operatorname{tr} A$: classifica.
> 3. Trova gli autovalori di $A$ e scrivi la forma canonica con gli invarianti.
> 4. Se servono gli assi: centro dal sistema $A\vec c = -(a_{13}, a_{23})^{\mathsf T}$, direzioni degli assi dagli autovettori di $A$.
> 5. **Verifica:** $\lambda_1 + \lambda_2 = \operatorname{tr}A$ e $\lambda_1\lambda_2 = \det A$.

> [!NOTE]
> **Punti all'infinito e asintoti.** I punti impropri della conica sono le soluzioni di $a_{11}x^2 + 2a_{12}xy + a_{22}y^2 = 0$ (direzioni). Ellisse: nessuna direzione reale; parabola: una (doppia), quella dell'asse; iperbole: due, quelle degli asintoti. Gli asintoti sono le rette per il centro con quelle direzioni.

**🎬 In movimento.** Ogni conica non degenere è il luogo dei punti $P$ con $\abs{PF} = e\cdot d(P, r)$, dove $F$ è il fuoco, $r$ la direttrice ed $e$ l'eccentricità: muovendo $e$ si passa con continuità dall'ellisse alla parabola all'iperbole.

<div class="anim" id="anim-coniche" data-anim="coniche" data-preset="0.6">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 12. Quadriche

> [!PREREQ]
> [Coniche](#_11-coniche): stessa teoria con una dimensione in più.

Una quadrica di $\R^3$ è $\tilde{\vec x}^{\mathsf T}B\,\tilde{\vec x} = 0$ con $B$ simmetrica $4\times 4$ e $A$ il blocco $3\times 3$ dei termini quadratici. Si classifica con il rango di $B$, il segno di $\det B$ e la segnatura di $A$.

| Forma canonica | Nome | Segnatura di $A$ |
|---|---|---|
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} + \frac{Z^2}{c^2} = 1$ | ellissoide | $(3,0)$ |
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 1$ | iperboloide a una falda | $(2,1)$, $\det B > 0$ |
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = -1$ | iperboloide a due falde | $(2,1)$, $\det B < 0$ |
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 2Z$ | paraboloide ellittico | $(2,0)$ |
| $\frac{X^2}{a^2} - \frac{Y^2}{b^2} = 2Z$ | paraboloide iperbolico | $(1,1)$ |
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} - \frac{Z^2}{c^2} = 0$ | cono | $\det B = 0$ |
| $\frac{X^2}{a^2} + \frac{Y^2}{b^2} = 1$ | cilindro ellittico | $(2,0)$, $\det B = 0$ |

> [!TIP]
> **Intuizione:** il segno di $\det B$ separa le due falde dall'una sola. Per l'iperboloide a una falda $\det(\operatorname{diag}(1,1,-1,-1)) = +1$, per quello a due falde $\det(\operatorname{diag}(1,1,-1,1)) = -1$.

> [!NOTE]
> Iperboloide a una falda e paraboloide iperbolico sono **rigati**: contengono due famiglie di rette.

---

## 13. Spazi proiettivi

> [!PREREQ]
> [Spazi vettoriali e Grassmann](#_0-richiami-di-algebra-lineare), [spazi affini](#_9-spazi-affini-e-sottospazi).

> [!DEF]
> **Spazio proiettivo.** $\mathbb P^n(\mathbb K) = \big(\mathbb K^{n+1}\setminus\{\vec 0\}\big)/\sim$, dove $\vec x \sim \vec y$ se $\vec y = t\vec x$ con $t \ne 0$. Il punto di rappresentante $(x_0, \dots, x_n)$ si scrive $[x_0 : \dots : x_n]$ (coordinate **omogenee**). Un **sottospazio proiettivo** di dimensione $k$ è l'immagine di un sottospazio vettoriale di dimensione $k+1$.

> [!THM]
> **Formula di Grassmann proiettiva.** $\dim(L \vee M) = \dim L + \dim M - \dim(L\cap M)$, con la convenzione $\dim\emptyset = -1$.

**Conseguenza.** In $\mathbb P^2$ due rette distinte si incontrano **sempre** in un punto: $\dim(r\cap s) = 1 + 1 - 2 = 0$. Non esistono rette parallele.

> [!DEF]
> **Carte affini e punti all'infinito.** L'insieme $U_0 = \{x_0 \ne 0\}$ si identifica con $\mathbb A^n$ tramite $[x_0 : \dots : x_n] \mapsto (x_1/x_0, \dots, x_n/x_0)$. Il complementare $H_\infty = \{x_0 = 0\}$ è l'**iperpiano all'infinito**: i suoi punti corrispondono alle direzioni di $\mathbb A^n$.

**Chiusura proiettiva.** Per passare da un'equazione affine a una proiettiva si **omogeneizza**: $x = x_1/x_0$, $y = x_2/x_0$ e si moltiplica per la potenza di $x_0$ giusta. Per esempio la retta $ax + by + c = 0$ diventa $ax_1 + bx_2 + cx_0 = 0$, e il suo punto all'infinito è $[0 : b : -a]$, la sua direzione. Rette parallele hanno lo stesso punto all'infinito: è lì che "si incontrano".

---

## 14. Proiettività

> [!PREREQ]
> [Spazi proiettivi](#_13-spazi-proiettivi), [affinità](#_10-affinità-e-isometrie).

> [!DEF]
> **Proiettività** di $\mathbb P^n$: applicazione $[\vec x] \mapsto [M\vec x]$ con $M \in GL(n+1)$. Due matrici definiscono la stessa proiettività se e solo se sono proporzionali: il gruppo delle proiettività è $PGL(n+1) = GL(n+1)/\mathbb K^*$.

> [!DEF]
> **Punti in posizione generale.** $n+2$ punti di $\mathbb P^n$ sono in posizione generale se $n+1$ qualsiasi di essi sono linearmente indipendenti (per esempio, in $\mathbb P^2$: quattro punti di cui tre mai allineati).

> [!THM]
> **Teorema fondamentale delle proiettività.** Dati due insiemi di $n + 2$ punti in posizione generale $P_0, \dots, P_{n+1}$ e $Q_0, \dots, Q_{n+1}$, esiste un'unica proiettività con $f(P_i) = Q_i$ per ogni $i$.

**Costruzione esplicita (dal riferimento standard).** Siano $E_0, \dots, E_n$ i punti coordinati e $E_{n+1} = [1 : \dots : 1]$. Per mandarli in $P_0, \dots, P_{n+1}$ con rappresentanti $\vec p_i$:

1. risolvi $\vec p_{n+1} = \lambda_0\vec p_0 + \dots + \lambda_n\vec p_n$ (posizione generale $\Leftrightarrow$ tutti i $\lambda_i \ne 0$);
2. la matrice $M = \big(\lambda_0\vec p_0 \mid \dots \mid \lambda_n\vec p_n\big)$ funziona, perché $M\vec e_i = \lambda_i\vec p_i \sim \vec p_i$ e $M(1,\dots,1)^{\mathsf T} = \vec p_{n+1}$.

Per mandare una quaterna generica in un'altra si compone: $f = g_Q \circ g_P^{-1}$.

> [!DEF]
> **Birapporto** di quattro punti distinti di una retta, $P_i = [a_i : b_i]$:
> $$(P_1, P_2; P_3, P_4) = \frac{\det(P_1, P_3)\,\det(P_2, P_4)}{\det(P_1, P_4)\,\det(P_2, P_3)},$$
> dove $\det(P_i, P_j) = a_ib_j - a_jb_i$. In coordinata affine $t = a/b$ diventa $\dfrac{(t_1 - t_3)(t_2 - t_4)}{(t_1 - t_4)(t_2 - t_3)}$. È **invariante** per proiettività.

---

## 15. Coniche proiettive

> [!PREREQ]
> [Coniche affini](#_11-coniche), [proiettività](#_14-proiettività), [Sylvester](#_6-teorema-di-sylvester-e-segnatura).

Una conica proiettiva è $\{[\vec x] \in \mathbb P^2 : \vec x^{\mathsf T}B\vec x = 0\}$ con $B$ simmetrica $3\times 3$. Una proiettività $M$ trasforma $B$ in $M^{\mathsf T}BM$: è una congruenza. Quindi:

> [!THM]
> **Classificazione proiettiva.**
> - Su $\C$ le coniche si classificano per **rango**: rango $3$ non degenere $x_0^2 + x_1^2 + x_2^2 = 0$; rango $2$ coppia di rette; rango $1$ retta doppia.
> - Su $\R$ si classificano per rango e segnatura (a meno di segno globale):
>
> | Rango | Segnatura | Forma canonica | Nome |
> |---|---|---|---|
> | 3 | $(3,0)$ | $x_0^2 + x_1^2 + x_2^2 = 0$ | conica senza punti reali |
> | 3 | $(2,1)$ | $x_0^2 + x_1^2 - x_2^2 = 0$ | conica non degenere reale |
> | 2 | $(2,0)$ | $x_0^2 + x_1^2 = 0$ | rette complesse coniugate |
> | 2 | $(1,1)$ | $x_0^2 - x_1^2 = 0$ | due rette reali |
> | 1 | $(1,0)$ | $x_0^2 = 0$ | retta doppia |

> [!TIP]
> **Intuizione:** in proiettivo ellisse, parabola e iperbole sono **la stessa** conica. Si distinguono solo per come tagliano la retta all'infinito: ellisse in $0$ punti reali, parabola in $1$ (tangente), iperbole in $2$. È esattamente il segno di $\det A$ della [sezione 11](#_11-coniche).
