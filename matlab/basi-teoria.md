# 🧱 Matlab – Basi di teoria

La teoria è costruita **a mattoncini**: ogni argomento richiama esplicitamente quelli che servono prima. Se un passaggio non è chiaro, torna al mattoncino precedente.

## 🗺️ Percorso dei mattoncini

**Parte I – Il linguaggio**

1. [Ambiente e variabili](#_1-ambiente-e-variabili)
2. [Vettori e matrici](#_2-vettori-e-matrici)
3. [Operazioni matriciali ed elemento per elemento](#_3-operazioni-matriciali-ed-elemento-per-elemento)
4. [Indicizzazione](#_4-indicizzazione)
5. [Script e funzioni](#_5-script-e-funzioni)
6. [Controllo di flusso](#_6-controllo-di-flusso)
7. [Grafici 2D e 3D](#_7-grafici-2d-e-3d)
8. [Vettorizzazione e preallocazione](#_8-vettorizzazione-e-preallocazione)

**Parte II – Calcolo numerico**

9. [Aritmetica floating point](#_9-aritmetica-floating-point)
10. [Sistemi lineari](#_10-sistemi-lineari)
11. [Zeri di funzione](#_11-zeri-di-funzione)
12. [Integrazione numerica](#_12-integrazione-numerica)
13. [Equazioni differenziali ordinarie](#_13-equazioni-differenziali-ordinarie)

> [!TIP]
> **Come usare questa pagina:** leggi in ordine la prima volta e **prova ogni riga di codice** in MATLAB (o in [MATLAB Online](https://matlab.mathworks.com) con la licenza di ateneo, se il tuo account Sapienza ne ha diritto, oppure in GNU Octave, gratuito e compatibile per tutto ciò che è qui). Gli esercizi sono in [Esercizi simili](/matlab/esami-simili.md).

---

## 1. Ambiente e variabili

> [!PREREQ]
> Nessuno: è il punto di partenza.

MATLAB è un interprete: ogni riga scritta nella **Command Window** viene eseguita subito. Le variabili create vivono nel **workspace**.

```matlab
a = 3          % senza ; stampa il risultato
b = a^2 + 1;   % con ; non stampa nulla
c = sqrt(b)    % c = 3.1623
whos           % elenca le variabili con tipo e dimensione
clear a        % cancella a dal workspace
clc            % pulisce la Command Window (non le variabili)
```

> [!DEF]
> **Tipi principali.** Ogni numero è per default un `double` (virgola mobile a 64 bit). Esistono anche `logical` (`true`/`false`, risultato dei confronti), `char` (`'testo'`), `string` (`"testo"`) e i numeri complessi (`z = 3 + 4i`).

Regole sui nomi: iniziano con una lettera, distinguono maiuscole e minuscole (`x` e `X` sono diverse), non devono coincidere con funzioni esistenti.

> [!WARNING]
> **Attenzione:** scrivere `i = 2` o `sum = 0` **nasconde** l'unità immaginaria e la funzione `sum` fino a `clear`. Bug classico: dopo `sum = 0` la riga `sum(v)` restituisce un errore di indice. Usa nomi come `k`, `s`, `totale`.

Comandi da sapere: `help nome` (aiuto breve), `doc nome` (documentazione), `format long` / `format short` (cifre mostrate, **non** la precisione interna), `pi`, `exp(1)`, `Inf`, `NaN`, `eps`.

---

## 2. Vettori e matrici

> [!PREREQ]
> [Ambiente e variabili](#_1-ambiente-e-variabili). Geometria: matrici e vettori.

In MATLAB **tutto è una matrice**: uno scalare è $1\times1$, un vettore riga è $1\times n$, un vettore colonna è $n\times 1$.

```matlab
r = [1 2 3]          % riga: spazi o virgole separano gli elementi
c = [1; 2; 3]        % colonna: ; va a capo
A = [1 2; 3 4]       % matrice 2x2
x = 0:0.5:2          % da 0 a 2 con passo 0.5 -> [0 0.5 1 1.5 2]
t = linspace(0,1,5)  % 5 punti equispaziati tra 0 e 1 (estremi inclusi)
```

| Funzione | Risultato |
|---|---|
| `zeros(m,n)`, `ones(m,n)` | matrice di zeri / di uni |
| `eye(n)` | identità $n\times n$ |
| `rand(m,n)` | numeri uniformi in $(0,1)$ |
| `diag(v)` | matrice diagonale con $v$ sulla diagonale |
| `diag(A)` | vettore della diagonale di $A$ |
| `size(A)`, `numel(A)`, `length(v)` | dimensioni, numero di elementi, lunghezza |
| `A'` | trasposta coniugata; `A.'` trasposta semplice |

> [!TIP]
> **`a:h:b` contro `linspace(a,b,n)`:** usa `linspace` quando ti serve un numero preciso di punti e gli estremi inclusi (grafici, formule di quadratura). Con `a:h:b`, per errori di arrotondamento, l'estremo $b$ può restare fuori: `0:0.1:0.3` ha 4 elementi, ma non è garantito per ogni passo.

**Concatenazione.** `[A B]` affianca (stesso numero di righe), `[A; B]` impila (stesso numero di colonne). Con dimensioni incompatibili MATLAB dà l'errore *Dimensions of arrays being concatenated are not consistent*.

---

## 3. Operazioni matriciali ed elemento per elemento

> [!PREREQ]
> [Vettori e matrici](#_2-vettori-e-matrici).

È **il** concetto da padroneggiare. Gli operatori senza punto seguono l'algebra lineare; quelli con il punto agiscono elemento per elemento.

| Operazione | Matriciale | Elemento per elemento |
|---|---|---|
| prodotto | `A*B` (righe per colonne) | `A.*B` |
| divisione | `A/B` $= AB^{-1}$, `A\B` $= A^{-1}B$ | `A./B` |
| potenza | `A^2` $= AA$ | `A.^2` |

Somma, sottrazione e moltiplicazione per uno scalare sono già elemento per elemento: `A + 1`, `2*A`.

```matlab
A = [1 2; 3 4];
A*A     % [7 10; 15 22]  prodotto righe per colonne
A.*A    % [1 4; 9 16]    quadrato di ogni elemento
A^2     % uguale ad A*A
A.^2    % uguale ad A.*A
```

> [!WARNING]
> **Attenzione:** per valutare $f(x) = x^2 e^{-x}$ su un vettore `x` si scrive `x.^2 .* exp(-x)`. Con `x^2` MATLAB prova il prodotto matriciale di un vettore $1\times n$ per se stesso e dà errore (o, peggio, se `x` è quadrata, un risultato sbagliato senza avvisi).

**Funzioni vettorializzate.** `sin`, `exp`, `log`, `sqrt`, `abs`, … agiscono elemento per elemento. Le funzioni di **riduzione** agiscono per colonne:

| Funzione | Cosa fa |
|---|---|
| `sum(v)`, `prod(v)` | somma, prodotto |
| `cumsum(v)` | somme parziali |
| `max(v)`, `min(v)` | `[m, k] = max(v)` dà anche l'indice |
| `mean(v)`, `std(v)` | media, deviazione standard |
| `norm(v)` | norma euclidea $\norm{v}_2$ |
| `dot(u,v)`, `cross(u,v)` | prodotto scalare e vettoriale |
| `any(v)`, `all(v)` | qualche / tutti gli elementi non nulli |

Su una matrice, `sum(A)` somma **ogni colonna**; `sum(A,2)` ogni riga; `sum(A(:))` tutto.

---

## 4. Indicizzazione

> [!PREREQ]
> [Vettori e matrici](#_2-vettori-e-matrici), [confronti logici](#_3-operazioni-matriciali-ed-elemento-per-elemento).

Gli indici partono da **1** e si scrivono tra parentesi tonde.

```matlab
A = magic(4);
A(2,3)        % elemento riga 2, colonna 3
A(2,:)        % tutta la riga 2
A(:,end)      % ultima colonna
A(1:2, [1 4]) % righe 1-2, colonne 1 e 4
A(:,2) = []   % cancella la colonna 2
```

> [!DEF]
> **Indicizzazione lineare.** Con un solo indice, MATLAB legge la matrice **per colonne** (column-major): in una matrice $m\times n$, `A(k)` è l'elemento di riga $((k-1) \bmod m) + 1$ e colonna $\lceil k/m\rceil$. `A(:)` mette tutti gli elementi in un'unica colonna.

> [!DEF]
> **Indicizzazione logica.** Un vettore `logical` della stessa dimensione seleziona gli elementi dove vale `true`.

```matlab
v = [3 -1 4 -1 5 -9];
v > 0            % [1 0 1 0 1 0]  (logical)
v(v > 0)         % [3 4 5]
v(v < 0) = 0     % azzera i negativi: [3 0 4 0 5 0]
find(v == 0)     % indici degli zeri: [2 4 6]
nnz(v > 2)       % quanti elementi > 2: 3
```

> [!TIP]
> **Intuizione:** l'indicizzazione logica sostituisce quasi tutti i cicli con un `if` dentro. "Prendi gli elementi che soddisfano una condizione" si scrive in una riga: `v(condizione)`.

---

## 5. Script e funzioni

> [!PREREQ]
> [Ambiente e variabili](#_1-ambiente-e-variabili).

> [!DEF]
> **Script:** file `.m` con una sequenza di comandi; lavora sul workspace principale. **Funzione:** file `.m` che inizia con `function`, ha **variabili locali** e comunica solo tramite input e output. Il file deve chiamarsi come la funzione.

```matlab
% file: statistiche.m
function [m, s] = statistiche(v)
% STATISTICHE  media e deviazione standard di un vettore
%   [m, s] = statistiche(v)
    n = length(v);
    m = sum(v) / n;
    s = sqrt(sum((v - m).^2) / (n - 1));
end
```

Chiamata: `[media, dev] = statistiche([2 4 4 4 5 5 7 9])`. Le righe di commento subito dopo `function` diventano il testo di `help statistiche`.

> [!DEF]
> **Funzioni anonime (function handle).** Funzioni di una riga, senza file:
> ```matlab
> f  = @(x) x.^2 .* exp(-x);    % vettorializzata grazie ai punti
> g  = @(x, y) x.^2 + y.^2;     % due variabili
> f(1)                          % 0.3679
> ```
> Si passano ad altre funzioni: `fzero(f, 1)`, `integral(f, 0, 1)`, `fplot(f, [0 5])`.

> [!WARNING]
> **Attenzione:** una funzione anonima "fotografa" i parametri nel momento in cui la crei. Con `a = 2; f = @(x) a*x; a = 3;` si ha ancora `f(1) = 2`. Se cambi un parametro, ridefinisci la funzione.

**Funzioni locali.** In un file di script (dalla R2016b) o di funzione si possono definire altre funzioni **in fondo al file**: sono visibili solo lì dentro.

---

## 6. Controllo di flusso

> [!PREREQ]
> [Script e funzioni](#_5-script-e-funzioni), [operatori logici](#_3-operazioni-matriciali-ed-elemento-per-elemento).

```matlab
% if / elseif / else
if delta > 0
    disp('due radici reali')
elseif delta == 0
    disp('una radice doppia')
else
    disp('radici complesse')
end

% for: la variabile scorre le COLONNE del vettore
s = 0;
for k = 1:100
    s = s + 1/k^2;
end

% while: ripete finché la condizione è vera
n = 0;
while 2^n < 1000
    n = n + 1;
end                % n = 10

% switch
switch metodo
    case 'bisezione', x = bisez(f, a, b, tol);
    case 'newton',    x = newton(f, df, x0, tol);
    otherwise,        error('metodo sconosciuto')
end
```

`break` esce dal ciclo, `continue` passa all'iterazione successiva, `return` esce dalla funzione.

| Operatore | Uso |
|---|---|
| `==`, `~=`, `<`, `<=` | confronti (risultato `logical`) |
| `&&`, `\|\|` | **e / o tra scalari** con cortocircuito (negli `if` e `while`) |
| `&`, `\|` | e / o **elemento per elemento** tra vettori |
| `~` | negazione |

> [!WARNING]
> **Attenzione:** `if v > 0` con `v` vettore è vero solo se **tutti** gli elementi sono positivi. Scrivi esplicitamente `all(v > 0)` o `any(v > 0)` per evitare ambiguità.

> [!TIP]
> **Ciclo `while` sicuro:** metti sempre un numero massimo di iterazioni, `while errore > tol && k < kmax`. Un metodo che non converge altrimenti blocca MATLAB (si interrompe con `Ctrl+C`).

---

## 7. Grafici 2D e 3D

> [!PREREQ]
> [Operazioni elemento per elemento](#_3-operazioni-matriciali-ed-elemento-per-elemento).

```matlab
x = linspace(0, 2*pi, 200);
plot(x, sin(x), 'b-', 'LineWidth', 1.5)
hold on                         % i grafici successivi si sovrappongono
plot(x, cos(x), 'r--')
hold off
xlabel('x'), ylabel('y'), title('Seno e coseno')
legend('sin x', 'cos x'), grid on
axis equal                      % stessa scala sugli assi
```

Stili: colori `b r g k m c`, linee `- -- : -.`, marcatori `o * + x s`. Altri comandi utili: `subplot(m,n,k)` (griglia di grafici), `semilogy` (asse $y$ logaritmico, perfetto per gli errori), `loglog`, `fplot(f, [a b])`, `figure` (nuova finestra).

**Grafici 3D di $z = f(x,y)$.** Serve una griglia:

```matlab
[X, Y] = meshgrid(linspace(-2,2,60));
Z = X .* exp(-X.^2 - Y.^2);
surf(X, Y, Z), shading interp, colorbar
contour(X, Y, Z, 20)            % curve di livello
```

> [!DEF]
> **`meshgrid`.** Dati i vettori `x` (lunghezza $n$) e `y` (lunghezza $m$), `[X,Y] = meshgrid(x,y)` produce due matrici $m\times n$: `X(i,j) = x(j)` e `Y(i,j) = y(i)`. Così `f(X,Y)`, scritta con gli operatori col punto, valuta $f$ su tutti i punti della griglia in una volta.

> [!TIP]
> **Intuizione:** usa `semilogy` per mostrare la convergenza di un metodo. Una convergenza **lineare** appare come una retta; una **quadratica** come una curva che precipita sempre più ripida.

---

## 8. Vettorizzazione e preallocazione

> [!PREREQ]
> [Operazioni elemento per elemento](#_3-operazioni-matriciali-ed-elemento-per-elemento), [cicli](#_6-controllo-di-flusso), [indicizzazione logica](#_4-indicizzazione).

> [!DEF]
> **Vettorizzare** significa sostituire un ciclo con operazioni su vettori interi. Il codice diventa più corto, più leggibile e di solito molto più veloce.

```matlab
% Con il ciclo                     % Vettorizzato
s = 0;                              k = 1:N;
for k = 1:N                         s = sum(1 ./ k.^2);
    s = s + 1/k^2;
end
```

> [!DEF]
> **Preallocazione.** Se un ciclo riempie un vettore, crealo prima con la dimensione finale: `y = zeros(1, N);`. Altrimenti MATLAB ridimensiona l'array a ogni iterazione, con costo totale proporzionale a $N^2$.

```matlab
N = 1e5;
y = zeros(1, N);          % preallocazione
y(1) = 1;
for k = 2:N
    y(k) = y(k-1) / 2 + 1;   % ricorrenza: non vettorizzabile direttamente
end
```

> [!TIP]
> **Strategia di attacco:** quando una formula dipende **solo da $k$** (somme, valutazioni) vettorizza. Quando dipende dal **passo precedente** (ricorrenze, metodi iterativi, Eulero) serve il ciclo, ma con preallocazione. Misura i tempi con `tic; ...; toc`.

---

## 9. Aritmetica floating point

> [!PREREQ]
> [Ambiente e variabili](#_1-ambiente-e-variabili). Analisi: errore assoluto e relativo.

> [!DEF]
> **Numeri di macchina (IEEE 754 doppia precisione).** Un `double` è $x = \pm(1.d_1d_2\dots d_{52})_2\cdot 2^{e}$, con $e$ tra $-1022$ e $1023$. La **precisione di macchina** è
> $$\varepsilon = 2^{-52} \approx 2{,}22\cdot10^{-16},$$
> (in MATLAB `eps`), cioè la distanza tra $1$ e il double successivo.

> [!THM]
> **Errore di arrotondamento.** Per ogni $x$ reale nell'intervallo rappresentabile, il double più vicino $\operatorname{fl}(x)$ soddisfa
> $$\frac{\abs{\operatorname{fl}(x) - x}}{\abs{x}} \le \frac{\varepsilon}{2} = u,$$
> e ogni operazione aritmetica di base produce $\operatorname{fl}(a \circ b) = (a\circ b)(1 + \delta)$ con $\abs\delta \le u$.

Conseguenze pratiche:

```matlab
0.1 + 0.2 == 0.3          % false! (0.1 non è rappresentabile esattamente)
abs(0.1 + 0.2 - 0.3)      % 5.5511e-17
abs(0.1 + 0.2 - 0.3) < 1e-12   % true: confronta SEMPRE con una tolleranza
1 + eps/2 == 1            % true: eps/2 si perde
```

> [!WARNING]
> **Attenzione – cancellazione numerica.** Sottrarre due numeri quasi uguali amplifica l'errore relativo. Esempio: per $x$ piccolo, `(1 - cos(x))/x^2` dovrebbe valere circa $\tfrac12$, ma con `x = 1e-8` dà `0`. La formula equivalente `2*sin(x/2)^2/x^2` dà `0.5000`. Riscrivere l'espressione è l'unico rimedio.

> [!NOTE]
> **Overflow e underflow.** `realmax` $\approx 1{,}8\cdot10^{308}$: oltre si ottiene `Inf`. Sotto `realmin` $\approx 2{,}2\cdot10^{-308}$ i numeri perdono precisione fino a diventare `0`. `0/0` e `Inf - Inf` danno `NaN`.

---

## 10. Sistemi lineari

> [!PREREQ]
> [Operazioni matriciali](#_3-operazioni-matriciali-ed-elemento-per-elemento), [floating point](#_9-aritmetica-floating-point). Geometria: [Rouché–Capelli](/geometria-1/basi-teoria.md#_0-richiami-di-algebra-lineare).

```matlab
A = [4 -1 0; -1 4 -1; 0 -1 4];
b = [3; 2; 3];
x = A \ b            % soluzione: [1; 1; 1]
r = norm(A*x - b)    % residuo: dell'ordine di eps
```

> [!DEF]
> **Backslash.** `A\b` risolve $A\vec x = \vec b$ scegliendo il metodo migliore: sostituzione all'indietro se $A$ è triangolare, Cholesky se è simmetrica definita positiva, altrimenti **fattorizzazione LU con pivoting** $PA = LU$. Se $A$ è rettangolare dà la soluzione ai **minimi quadrati**.

> [!WARNING]
> **Attenzione:** non scrivere `inv(A)*b`. Calcolare l'inversa costa circa tre volte di più e accumula più errori di arrotondamento. `inv` serve solo se l'inversa è proprio il risultato richiesto.

> [!DEF]
> **Numero di condizionamento.** $\kappa(A) = \norm{A}\,\norm{A^{-1}}$ (in MATLAB `cond(A)`). Misura quanto una perturbazione dei dati si amplifica nella soluzione:
> $$\frac{\norm{\delta\vec x}}{\norm{\vec x}} \le \kappa(A)\,\frac{\norm{\delta\vec b}}{\norm{\vec b}}.$$

**Dimostrazione.** Da $A(\vec x + \delta\vec x) = \vec b + \delta\vec b$ segue $A\,\delta\vec x = \delta\vec b$, cioè $\delta\vec x = A^{-1}\delta\vec b$, quindi $\norm{\delta\vec x} \le \norm{A^{-1}}\norm{\delta\vec b}$. Inoltre $\norm{\vec b} = \norm{A\vec x} \le \norm{A}\norm{\vec x}$, cioè $\dfrac{1}{\norm{\vec x}} \le \dfrac{\norm{A}}{\norm{\vec b}}$. Moltiplicando le due disuguaglianze si ottiene la tesi. $\square$

> [!TIP]
> **Intuizione:** con $\kappa(A) \approx 10^k$ si perdono circa $k$ delle $16$ cifre significative. La matrice di Hilbert `hilb(12)` ha $\kappa \approx 10^{16}$: la soluzione calcolata può non avere nessuna cifra corretta, anche se il **residuo** è piccolissimo.

---

## 11. Zeri di funzione

> [!PREREQ]
> [Funzioni anonime](#_5-script-e-funzioni), [cicli `while`](#_6-controllo-di-flusso). Analisi I: teorema degli zeri, Taylor.

### 11.1 Metodo di bisezione

> [!THM]
> **Bisezione.** Sia $f$ continua su $[a,b]$ con $f(a)f(b) < 0$. Ripetendo "prendi il punto medio $c$ e tieni la metà dove $f$ cambia segno", dopo $n$ passi la radice $\alpha$ dista dal punto medio al più
> $$\abs{c_n - \alpha} \le \frac{b - a}{2^{n+1}}.$$
> Per garantire un errore $\le \text{tol}$ bastano $n \ge \log_2\dfrac{b-a}{\text{tol}} - 1$ passi.

L'esistenza di $\alpha$ è il teorema degli zeri; a ogni passo l'intervallo si dimezza e contiene ancora una radice, da cui la stima.

```matlab
function c = bisezione(f, a, b, tol)
    if f(a)*f(b) > 0, error('f(a) e f(b) devono avere segno opposto'); end
    while (b - a)/2 > tol
        c = (a + b)/2;
        if f(c) == 0, return; end
        if f(a)*f(c) < 0
            b = c;
        else
            a = c;
        end
    end
    c = (a + b)/2;
end
```

Convergenza **lineare** con fattore $\tfrac12$: si guadagna una cifra decimale ogni $\log_2 10 \approx 3{,}3$ passi. Lenta ma **sempre** convergente.

**🎬 In movimento.** A ogni passo si tiene la metà dell'intervallo in cui $f$ cambia segno (teorema degli zeri): l'ampiezza si dimezza, quindi servono circa $\log_2\frac{b-a}{\varepsilon}$ passi per la precisione $\varepsilon$.

<div class="anim" id="anim-bisezione" data-anim="bisezione" data-preset="cub">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

### 11.2 Metodo di Newton

> [!DEF]
> **Iterazione di Newton.** Partendo da $x_0$, si interseca la tangente con l'asse $x$:
> $$x_{k+1} = x_k - \frac{f(x_k)}{f'(x_k)}.$$

> [!THM]
> **Convergenza quadratica.** Se $f \in C^2$, $f(\alpha) = 0$, $f'(\alpha) \ne 0$ e $x_0$ è abbastanza vicino ad $\alpha$, allora
> $$\lim_{k\to\infty}\frac{x_{k+1} - \alpha}{(x_k - \alpha)^2} = \frac{f''(\alpha)}{2f'(\alpha)}.$$

**Dimostrazione.** Per Taylor con resto di Lagrange attorno a $x_k$: $0 = f(\alpha) = f(x_k) + f'(x_k)(\alpha - x_k) + \tfrac12 f''(\xi_k)(\alpha - x_k)^2$. Dividendo per $f'(x_k)$ e usando la definizione di $x_{k+1}$:
$$
\begin{aligned}
x_{k+1} - \alpha &= x_k - \alpha - \frac{f(x_k)}{f'(x_k)} \\
&= \frac{f''(\xi_k)}{2f'(x_k)}\,(x_k - \alpha)^2 .
\end{aligned}
$$
Con $x_k \to \alpha$ anche $\xi_k \to \alpha$, e per continuità si ottiene il limite. $\square$

> [!TIP]
> **Intuizione:** quadratica vuol dire che il numero di cifre corrette **raddoppia** a ogni passo. Ma serve una buona partenza: lontano dalla radice Newton può divergere o oscillare. Strategia robusta: qualche passo di bisezione, poi Newton.

**🎬 In movimento.** A ogni passo si traccia la tangente in $(x_k, f(x_k))$ e la si segue fino all'asse $x$. Nella tabella guarda $\abs{x_k - x_{k-1}}$: vicino alla radice il numero di cifre esatte circa raddoppia a ogni passo (convergenza quadratica). Con $\arctan x$ e $\abs{x_0} > 1{,}39$ le iterate si allontanano.

<div class="anim" id="anim-newton" data-anim="newton" data-preset="cub">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

> [!WARNING]
> **Attenzione:** se la radice è **multipla** ($f'(\alpha) = 0$) Newton converge solo linearmente. Criteri di arresto: $\abs{x_{k+1} - x_k} < \text{tol}$ **e** un numero massimo di iterazioni.

**Funzione predefinita.** `fzero(f, x0)` oppure `fzero(f, [a b])` combina bisezione e metodi veloci; `roots([1 0 -2])` trova le radici di un polinomio dai coefficienti.

---

## 12. Integrazione numerica

> [!PREREQ]
> [Vettorizzazione](#_8-vettorizzazione-e-preallocazione). Analisi I: integrale di Riemann, Taylor.

Si divide $[a,b]$ in $n$ sottointervalli di ampiezza $h = (b - a)/n$, con nodi $x_i = a + ih$.

> [!THM]
> **Formula dei trapezi composita.**
> $$\int_a^b f \approx T_n = h\Big[\tfrac12 f(x_0) + f(x_1) + \dots + f(x_{n-1}) + \tfrac12 f(x_n)\Big],$$
> con errore, se $f\in C^2$,
> $$\int_a^b f - T_n = -\frac{(b-a)\,h^2}{12}\,f''(\xi).$$

> [!THM]
> **Formula di Cavalieri–Simpson composita** ($n$ pari).
> $$S_n = \frac h3\Big[f(x_0) + 4\sum_{i\ \text{dispari}} f(x_i) + 2\sum_{\substack{i\ \text{pari}\\ 0<i<n}} f(x_i) + f(x_n)\Big],$$
> con errore $-\dfrac{(b-a)\,h^4}{180}\,f^{(4)}(\xi)$ se $f \in C^4$.

> [!TIP]
> **Verifica dell'ordine:** raddoppiando $n$, l'errore dei trapezi si divide per circa $4 = 2^2$, quello di Simpson per circa $16 = 2^4$. Se nei tuoi conti non succede, c'è un errore nel codice (o $f$ non è abbastanza regolare).

```matlab
f = @(x) exp(-x.^2);
a = 0; b = 1; n = 10;
x = linspace(a, b, n+1);
h = (b - a)/n;
T = h * (sum(f(x)) - (f(a) + f(b))/2);   % trapezi vettorizzato
T2 = trapz(x, f(x));                      % stessa cosa, predefinita
I = integral(f, a, b);                    % adattiva, precisione ~1e-10
```

**🎬 In movimento.** Punto medio, trapezi e Simpson a confronto sulla stessa funzione: l'area azzurra è quella calcolata, e dimezzando il passo l'errore cala di $4$ o di $16$ volte.

<div class="anim" id="anim-quadratura" data-anim="quadratura" data-preset="sin">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>

---

## 13. Equazioni differenziali ordinarie

> [!PREREQ]
> [Funzioni anonime](#_5-script-e-funzioni), [preallocazione](#_8-vettorizzazione-e-preallocazione). Analisi: problema di Cauchy, esistenza e unicità.

Problema di Cauchy: $y'(t) = f(t, y(t))$, $y(t_0) = y_0$. Con passo $h$ e nodi $t_n = t_0 + nh$:

> [!DEF]
> **Metodo di Eulero esplicito.** $y_{n+1} = y_n + h\, f(t_n, y_n)$. Ha ordine $1$: l'errore globale al tempo finale è $O(h)$.

```matlab
f  = @(t, y) -2*y + t;
h  = 0.01;  t = 0:h:1;  N = length(t);
y  = zeros(1, N);  y(1) = 1;          % preallocazione e dato iniziale
for n = 1:N-1
    y(n+1) = y(n) + h * f(t(n), y(n));
end
```

> [!DEF]
> **`ode45`** usa una coppia di metodi di Runge–Kutta di ordine 4 e 5 (Dormand–Prince) con **passo adattivo**: sceglie da sola $h$ per rispettare la tolleranza.
> ```matlab
> [t, y] = ode45(f, [t0 tf], y0);
> plot(t, y)
> ```

**Sistemi ed equazioni di ordine superiore.** Un'equazione di ordine $2$ si riduce a un sistema del primo ordine. Per l'oscillatore smorzato $x'' + 2\gamma x' + \omega^2 x = 0$ si pone $\vec y = (x, x')$:
$$
\vec y\,{}' = \begin{pmatrix} y_2 \\ -\omega^2 y_1 - 2\gamma y_2 \end{pmatrix}.
$$

```matlab
gamma = 0.1; omega = 2;
F = @(t, y) [y(2); -omega^2*y(1) - 2*gamma*y(2)];   % COLONNA!
[t, Y] = ode45(F, [0 20], [1; 0]);
plot(t, Y(:,1))        % posizione: ogni colonna di Y è una componente
```

> [!WARNING]
> **Attenzione:** la funzione passata a `ode45` deve restituire un vettore **colonna**, e la soluzione `Y` ha **una riga per ogni istante** e una colonna per ogni componente. Errori tipici: `[y(2), ...]` con la virgola (riga), oppure `plot(t, Y(1,:))` invece di `Y(:,1)`.

> [!TIP]
> **Verifica:** quando conosci la soluzione esatta, disegna l'errore con `semilogy(t, abs(y - yesatta))`. Per Eulero, dimezzando $h$ l'errore al tempo finale deve circa dimezzarsi (ordine 1).

**🎬 In movimento.** Il metodo di Eulero segue la tangente per un passo $h$ alla volta. L'errore finale è circa proporzionale a $h$ (ordine $1$): dimezzando $h$ si dimezza. Il metodo di Heun, che media due pendenze, ha errore proporzionale a $h^2$.

<div class="anim" id="anim-eulero" data-anim="eulero" data-preset="exp">🎬 Animazione in caricamento… se non compare, ricarica la pagina.</div>
