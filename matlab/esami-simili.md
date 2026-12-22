# 🏋️ Matlab – Esercizi simili

Esercizi di allenamento nello stile delle prove al computer. **Scrivi il codice da solo e fallo girare**, poi apri lo svolgimento. Tutti i risultati riportati sono stati ottenuti eseguendo il codice.

> [!NOTE]
> Questi esercizi sono **di allenamento**, scritti sul modello delle prove tipiche: non sono tracce d'esame reali. Le tracce vere, quando le fotografi, vanno in [Esami svolti](/matlab/esami-svolti.md).

**Indice**

- Linguaggio: esercizi 1–5
- Calcolo numerico: esercizi 6–11

---

## Linguaggio

### Esercizio 1 ⭐ Grafico e massimo di una funzione

Disegnare $f(x) = x^2 e^{-x}$ su $[0, 5]$ con $501$ punti, e trovare con MATLAB il massimo di $f$ sul campione e il punto in cui è raggiunto. Confrontare con il risultato esatto.

<details>
<summary>💡 Suggerimento</summary>

`[valore, indice] = max(y)` restituisce anche la posizione. Per l'esatto: studia il segno di $f'$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Operazioni elemento per elemento](/matlab/basi-teoria.md#_3-operazioni-matriciali-ed-elemento-per-elemento), [grafici](/matlab/basi-teoria.md#_7-grafici-2d-e-3d).

```matlab
x = linspace(0, 5, 501);
y = x.^2 .* exp(-x);          % i punti sono obbligatori
plot(x, y), grid on, xlabel('x'), ylabel('f(x)')
[ymax, k] = max(y);
xmax = x(k)                    % 2
ymax                           % 0.5413
```

**Verifica analitica.** $f'(x) = 2xe^{-x} - x^2e^{-x} = xe^{-x}(2 - x)$, positiva in $(0,2)$ e negativa in $(2,5)$: massimo in $x = 2$, con $f(2) = 4e^{-2} \approx 0{,}5413$. ✓ Il campione contiene esattamente $x = 2$ perché il passo è $0{,}01$.

> [!WARNING]
> **Attenzione:** `x^2*exp(-x)` dà errore (*Incorrect dimensions for matrix multiplication*): `x` è un vettore $1\times 501$.

</details>

---

### Esercizio 2 ⭐ Vettori senza cicli

Dato `v = [7 2 9 4 1 8 3]`, scrivere **senza cicli** le istruzioni che: (a) contano gli elementi maggiori della media; (b) azzerano quegli elementi in una copia `w`; (c) invertono l'ordine di `v`; (d) sommano gli elementi di posto pari.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Indicizzazione logica e con `end`](/matlab/basi-teoria.md#_4-indicizzazione).

```matlab
v = [7 2 9 4 1 8 3];
m = mean(v);            % 4.8571
n = nnz(v > m)          % (a) 3   (sono 7, 9, 8)
w = v;
w(w > m) = 0            % (b) [0 2 0 4 1 0 3]
v(end:-1:1)             % (c) [3 8 1 4 9 2 7]   (oppure fliplr(v))
sum(v(2:2:end))         % (d) 2 + 4 + 8 = 14
```

**Verifica a mano:** la media è $34/7 \approx 4{,}86$, e gli elementi maggiori sono $7, 9, 8$. ✓

</details>

---

### Esercizio 3 ⭐⭐ Somme armoniche con while

Scrivere una funzione `n = primo_supera(L)` che restituisce il più piccolo $n$ tale che
$$H_n = \sum_{k=1}^n \frac1k > L.$$
Calcolare $n$ per $L = 5$ e verificare il risultato con una riga vettorializzata.

<details>
<summary>💡 Suggerimento</summary>

Non sai a priori quante iterazioni servono: il ciclo giusto è `while`.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Funzioni](/matlab/basi-teoria.md#_5-script-e-funzioni), [ciclo `while`](/matlab/basi-teoria.md#_6-controllo-di-flusso).

```matlab
function n = primo_supera(L)
% PRIMO_SUPERA  minimo n con 1 + 1/2 + ... + 1/n > L
    s = 0;  n = 0;
    while s <= L
        n = n + 1;
        s = s + 1/n;
    end
end
```

`primo_supera(5)` restituisce **83** (con $H_{83} \approx 5{,}0021$).

**Verifica vettorializzata.**
```matlab
find(cumsum(1 ./ (1:1000)) > 5, 1)   % 83
```
`cumsum` produce tutte le somme parziali, `find(..., 1)` prende il primo indice dove la condizione è vera. ✓

> [!TIP]
> **Intuizione:** $H_n \approx \ln n + 0{,}5772$, quindi $H_n > 5$ richiede $n \approx e^{4{,}42} \approx 83$. Una stima a mano è il miglior controllo di un risultato numerico.

</details>

---

### Esercizio 4 ⭐⭐ La serie di Leibniz per π

Approssimare $\pi$ con la serie di Leibniz
$$\pi = 4\sum_{k=0}^{\infty}\frac{(-1)^k}{2k+1}$$
usando $N = 1000$ termini, prima con un ciclo `for` e poi in forma vettorializzata. Stimare l'errore.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Vettorizzazione](/matlab/basi-teoria.md#_8-vettorizzazione-e-preallocazione).

```matlab
N = 1000;
% con il ciclo
s = 0;
for k = 0:N-1
    s = s + (-1)^k / (2*k + 1);
end
p1 = 4*s
% vettorializzato
k  = 0:N-1;
p2 = 4 * sum((-1).^k ./ (2*k + 1))
err = abs(p2 - pi)              % 1.000e-03
```

Entrambi danno $3{,}1405926538$.

**Verifica teorica.** Per il criterio di Leibniz, l'errore di una serie a segni alterni con termini decrescenti è minore del primo termine trascurato: $4/(2N+1) \approx 2\cdot10^{-3}$. L'errore effettivo $10^{-3}$ rispetta la stima. ✓ Convergenza lentissima: per $10$ cifre servirebbero miliardi di termini.

</details>

---

### Esercizio 5 ⭐⭐ Sistema tridiagonale

Costruire senza cicli la matrice tridiagonale $A \in \R^{10\times10}$ con $2$ sulla diagonale e $-1$ sulle due codiagonali. Risolvere $A\vec x = \vec 1$, controllare il residuo e confrontare con la soluzione esatta $x_i = \dfrac{i\,(n + 1 - i)}{2}$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [`diag` e costruzione di matrici](/matlab/basi-teoria.md#_2-vettori-e-matrici), [sistemi lineari e backslash](/matlab/basi-teoria.md#_10-sistemi-lineari).

```matlab
n = 10;
A = diag(2*ones(n,1)) + diag(-ones(n-1,1), 1) + diag(-ones(n-1,1), -1);
b = ones(n, 1);
x = A \ b;                       % [5 9 12 14 15 15 14 12 9 5]'
residuo = norm(A*x - b)          % ~1e-15
i = (1:n)';
errore = norm(x - i.*(n+1-i)/2)  % ~2e-14
cond(A)                          % 48.37
```

`diag(v, k)` mette `v` sulla $k$-esima codiagonale ($k > 0$ sopra, $k < 0$ sotto).

**Verifica della formula esatta.** Per $1 < i < n$: $-x_{i-1} + 2x_i - x_{i+1} = -\tfrac12\big[(i-1)(n+2-i) - 2i(n+1-i) + (i+1)(n-i)\big] = 1$. (Sviluppa: i termini in $i^2$ e in $in$ si cancellano e resta $-2$ dentro la parentesi.) ✓ Il condizionamento $\approx 48$ è basso: si perdono meno di due cifre.

</details>

---

## Calcolo numerico

### Esercizio 6 ⭐⭐ Bisezione per x = cos x

Con il metodo di bisezione trovare la radice di $x = \cos x$ in $[0, 1]$ con tolleranza $10^{-6}$. Prevedere **prima** quante iterazioni servono, poi verificarlo contandole.

<details>
<summary>💡 Suggerimento</summary>

Applica la bisezione a $f(x) = x - \cos x$. Controlla che $f(0)f(1) < 0$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Bisezione e stima delle iterazioni](/matlab/basi-teoria.md#_11-zeri-di-funzione).

**Passo 1 – Ipotesi.** $f(0) = -1 < 0$ e $f(1) = 1 - \cos 1 \approx 0{,}46 > 0$; $f$ è continua: c'è una radice.

**Passo 2 – Previsione.** Il ciclo si ferma quando $(b-a)/2 \le 10^{-6}$. Dopo $k$ dimezzamenti $b - a = 2^{-k}$, quindi serve
$$2^{-(k+1)} \le 10^{-6} \iff k \ge \log_2 10^6 - 1 \approx 18{,}93,$$
cioè $k = 19$ iterazioni.

**Passo 3 – Codice.**
```matlab
f = @(x) x - cos(x);
a = 0;  b = 1;  tol = 1e-6;  k = 0;
while (b - a)/2 > tol
    c = (a + b)/2;
    if f(a)*f(c) < 0
        b = c;
    else
        a = c;
    end
    k = k + 1;
end
x = (a + b)/2      % 0.73908520
k                  % 19
```

**Verifica.** `fzero(f, 0.5)` dà $0{,}7390851332$: le due differiscono di circa $7\cdot10^{-8} < 10^{-6}$. ✓ E $k = 19$ coincide con la previsione. ✓

</details>

---

### Esercizio 7 ⭐⭐ Newton per la radice di 2

Applicare il metodo di Newton a $f(x) = x^2 - 2$ partendo da $x_0 = 1$. Stampare per $5$ iterazioni il valore e l'errore $\abs{x_k - \sqrt2}$, e commentare la velocità di convergenza.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Metodo di Newton e convergenza quadratica](/matlab/basi-teoria.md#_11-zeri-di-funzione).

**Passo 1 – Iterazione.** Con $f'(x) = 2x$:
$$x_{k+1} = x_k - \frac{x_k^2 - 2}{2x_k} = \frac12\Big(x_k + \frac{2}{x_k}\Big).$$

**Passo 2 – Codice.**
```matlab
x = 1;
for k = 1:5
    x = (x + 2/x)/2;
    fprintf('%d  %.15f  %.3e\n', k, x, abs(x - sqrt(2)));
end
```

**Passo 3 – Risultato.**

| $k$ | $x_k$ | errore |
|---|---|---|
| 1 | 1.500000000000000 | $8{,}6\cdot10^{-2}$ |
| 2 | 1.416666666666667 | $2{,}5\cdot10^{-3}$ |
| 3 | 1.414215686274510 | $2{,}1\cdot10^{-6}$ |
| 4 | 1.414213562374690 | $1{,}6\cdot10^{-12}$ |
| 5 | 1.414213562373095 | $2{,}2\cdot10^{-16}$ |

**Commento.** Gli esponenti dell'errore passano da $-2$ a $-3$, $-6$, $-12$: **raddoppiano**, come prevede la [convergenza quadratica](/matlab/basi-teoria.md#_11-zeri-di-funzione). Al passo 5 si è alla precisione di macchina.

**Verifica della costante.** Il teorema dà $e_{k+1}/e_k^2 \to f''(\alpha)/(2f'(\alpha)) = 2/(4\sqrt2) \approx 0{,}354$. Dalla tabella: $2{,}124\cdot10^{-6}/(2{,}453\cdot10^{-3})^2 \approx 0{,}353$. ✓

</details>

---

### Esercizio 8 ⭐⭐ Trapezi e Simpson a confronto

Calcolare $\displaystyle\int_0^1 e^{-x^2}\dd x$ con i trapezi e con Simpson compositi per $n = 10, 20, 40$. Confrontare con `integral` e verificare l'ordine dei metodi.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Trapezi e Simpson compositi](/matlab/basi-teoria.md#_12-integrazione-numerica).

```matlab
f = @(x) exp(-x.^2);
I = integral(f, 0, 1, 'AbsTol', 1e-14);    % 0.746824132812
for n = [10 20 40]
    x = linspace(0, 1, n+1);  h = 1/n;
    T = h * (sum(f(x)) - (f(0) + f(1))/2);
    S = h/3 * (f(x(1)) + 4*sum(f(x(2:2:end-1))) ...
             + 2*sum(f(x(3:2:end-2))) + f(x(end)));
    fprintf('%3d  %.3e  %.3e\n', n, abs(T - I), abs(S - I));
end
```

> [!NOTE]
> Gli indici: `x(2:2:end-1)` sono i nodi $x_1, x_3, \dots$ (dispari, peso $4$); `x(3:2:end-2)` sono $x_2, x_4, \dots, x_{n-2}$ (pari interni, peso $2$). MATLAB conta da $1$, la formula da $0$: è la fonte di errore più comune.

| $n$ | errore trapezi | errore Simpson |
|---|---|---|
| 10 | $6{,}13\cdot10^{-4}$ | $8{,}15\cdot10^{-7}$ |
| 20 | $1{,}53\cdot10^{-4}$ | $5{,}11\cdot10^{-8}$ |
| 40 | $3{,}83\cdot10^{-5}$ | $3{,}19\cdot10^{-9}$ |

**Verifica dell'ordine.** Trapezi: $6{,}13/1{,}53 \approx 4{,}0 = 2^2$ (ordine $2$). ✓ Simpson: $8{,}15\cdot10^{-7}/5{,}11\cdot10^{-8} \approx 16 = 2^4$ (ordine $4$). ✓

</details>

---

### Esercizio 9 ⭐⭐⭐ Eulero esplicito e ode45

Risolvere il problema di Cauchy
$$y' = -2y + t, \qquad y(0) = 1$$
su $[0, 1]$ con Eulero esplicito per $h = 0{,}1;\ 0{,}05;\ 0{,}025$ e con `ode45`. Confrontare con la soluzione esatta e verificare l'ordine di Eulero.

<details>
<summary>💡 Suggerimento</summary>

È lineare del primo ordine: soluzione omogenea più una particolare polinomiale $at + b$.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Eulero esplicito e `ode45`](/matlab/basi-teoria.md#_13-equazioni-differenziali-ordinarie), [preallocazione](/matlab/basi-teoria.md#_8-vettorizzazione-e-preallocazione).

**Passo 1 – Soluzione esatta.** Omogenea: $Ce^{-2t}$. Particolare $at + b$: sostituendo, $a = -2(at + b) + t$, da cui $a = \tfrac12$ e $b = -\tfrac14$. Con $y(0) = 1$, $C = \tfrac54$:
$$y(t) = \frac t2 - \frac14 + \frac54 e^{-2t}, \qquad y(1) \approx 0{,}419169.$$
**Verifica:** $y' = \tfrac12 - \tfrac52e^{-2t}$ e $-2y + t = -t + \tfrac12 - \tfrac52e^{-2t} + t$. ✓

**Passo 2 – Codice.**
```matlab
f  = @(t, y) -2*y + t;
ye = @(t) t/2 - 1/4 + 5/4*exp(-2*t);
for h = [0.1 0.05 0.025]
    t = 0:h:1;  y = zeros(size(t));  y(1) = 1;
    for n = 1:length(t)-1
        y(n+1) = y(n) + h*f(t(n), y(n));
    end
    fprintf('h = %5.3f   y(1) = %.6f   errore = %.3e\n', h, y(end), abs(y(end) - ye(1)));
end
[t45, y45] = ode45(f, [0 1], 1);
abs(y45(end) - ye(1))
```

**Passo 3 – Risultati.**

| $h$ | $y_N$ | errore |
|---|---|---|
| 0,1 | 0.384218 | $3{,}50\cdot10^{-2}$ |
| 0,05 | 0.401971 | $1{,}72\cdot10^{-2}$ |
| 0,025 | 0.410640 | $8{,}53\cdot10^{-3}$ |

Dimezzando $h$ l'errore si dimezza ($3{,}50/1{,}72 \approx 2{,}03$; $1{,}72/0{,}853 \approx 2{,}02$): **ordine 1**. ✓ `ode45` con le tolleranze di default dà un errore dell'ordine di $10^{-7}$–$10^{-8}$ con poche decine di passi.

> [!WARNING]
> **Attenzione:** `t = 0:h:1` con `h = 0.1` funziona, ma per passi "strani" l'ultimo nodo può mancare per arrotondamento. Più sicuro: `N = round(1/h); t = linspace(0, 1, N+1);`.

</details>

---

### Esercizio 10 ⭐ Superficie e massimo su griglia

Disegnare la superficie $z = x\,e^{-x^2-y^2}$ su $[-2,2]^2$ e trovare numericamente il massimo sulla griglia. Confrontare con il massimo esatto.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Grafici 3D e `meshgrid`](/matlab/basi-teoria.md#_7-grafici-2d-e-3d), [indicizzazione lineare](/matlab/basi-teoria.md#_4-indicizzazione).

```matlab
[X, Y] = meshgrid(linspace(-2, 2, 201));
Z = X .* exp(-X.^2 - Y.^2);
surf(X, Y, Z), shading interp, colorbar
[zmax, k] = max(Z(:));           % Z(:) mette tutto in colonna
[X(k), Y(k), zmax]               % [0.70  0  0.4288]
```

**Verifica analitica.** $\partial_y z = -2xy\,e^{-x^2-y^2} = 0$ dà $y = 0$ (per $x \ne 0$); $\partial_x z = (1 - 2x^2)e^{-x^2-y^2} = 0$ dà $x = \pm\tfrac{1}{\sqrt2}$. Il massimo è in $\big(\tfrac{1}{\sqrt2}, 0\big)$ con valore $\tfrac{e^{-1/2}}{\sqrt2} \approx 0{,}4289$. La griglia (passo $0{,}02$) trova $x = 0{,}70$, a $0{,}007$ dal valore esatto $0{,}7071$. ✓

</details>

---

### Esercizio 11 ⭐⭐⭐ Cancellazione numerica

Calcolare le radici di $x^2 - 10^8x + 1 = 0$ con la formula risolutiva standard. Spiegare perché la radice piccola risulta sbagliata e proporre una formula stabile.

<details>
<summary>💡 Suggerimento</summary>

Quanto vale $\sqrt{b^2 - 4ac}$ rispetto a $\abs b$? Che cosa succede sottraendoli? Ricorda le relazioni di Viète.

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!PREREQ]
> [Cancellazione numerica](/matlab/basi-teoria.md#_9-aritmetica-floating-point).

**Passo 1 – Formula standard.**
```matlab
a = 1;  b = -1e8;  c = 1;
d  = sqrt(b^2 - 4*a*c);
x1 = (-b + d)/(2*a)        % 1.000000000000000e+08
x2 = (-b - d)/(2*a)        % 7.450580596923828e-09   SBAGLIATA
```
Il valore vero è $x_2 \approx 10^{-8}$: l'errore relativo è del $25\%$.

**Passo 2 – Perché.** $d = \sqrt{10^{16} - 4} \approx 10^8$ e coincide con $-b$ in quasi tutte le $16$ cifre. La differenza $-b - d \approx 2\cdot10^{-8}$ perde tutte le cifre comuni: è la **cancellazione numerica**.

**Passo 3 – Formula stabile.** Si calcola con la formula solo la radice **senza** cancellazione (segni concordi), poi l'altra con Viète, $x_1x_2 = c/a$:
```matlab
x1 = (-b + sign(-b)*d)/(2*a);   % nessuna cancellazione
x2 = c/(a*x1)                   % 1.000000000000000e-08  corretta
```

**Verifica.** $x_1 + x_2 = 10^8 + 10^{-8} \approx 10^8 = -b/a$ ✓ e $x_1x_2 = 1 = c/a$ ✓.

</details>
