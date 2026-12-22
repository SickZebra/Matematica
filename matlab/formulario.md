# 📄 Matlab – Formulario

I comandi e le formule da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le spiegazioni vedi [Basi di teoria](/matlab/basi-teoria.md).

## Creare vettori e matrici

| Comando | Risultato |
|---|---|
| `[1 2 3]`, `[1; 2; 3]` | riga, colonna |
| `a:h:b` | da `a` a `b` con passo `h` |
| `linspace(a,b,n)` | `n` punti, estremi inclusi |
| `zeros(m,n)`, `ones(m,n)`, `eye(n)` | zeri, uni, identità |
| `rand(m,n)`, `randn(m,n)` | uniforme in $(0,1)$, normale standard |
| `diag(v,k)` | `v` sulla codiagonale `k` |
| `[A B]`, `[A; B]` | affianca, impila |
| `size(A)`, `numel(A)`, `length(v)` | dimensioni |
| `A'`, `A.'` | trasposta coniugata, trasposta |

## Operatori

| Matriciale | Elemento per elemento |
|---|---|
| `A*B` | `A.*B` |
| `A^2` | `A.^2` |
| `A/B`, `A\B` | `A./B` |

- Confronti: `==  ~=  <  <=  >  >=` (danno `logical`)
- Logici tra scalari: `&&  ||  ~`; tra vettori: `&  |  ~`
- Riduzioni: `sum prod cumsum max min mean std norm any all`
- `sum(A)` per colonne, `sum(A,2)` per righe, `sum(A(:))` tutto

## Indicizzazione

- `A(i,j)`, `A(i,:)`, `A(:,j)`, `A(end,:)`, `A(:)`
- `v(end:-1:1)` inverte; `v(2:2:end)` posti pari
- Logica: `v(v > 0)`, `v(v < 0) = 0`
- `find(cond)` indici, `nnz(cond)` quanti
- `A(:,2) = []` cancella una colonna
- Lineare: per **colonne**

## Funzioni e controllo di flusso

```matlab
function [out1, out2] = nome(in1, in2)
    ...
end
f = @(x) x.^2 + 1;          % anonima

if cond, ..., elseif cond, ..., else, ..., end
for k = 1:n, ..., end
while cond && k < kmax, ..., end
switch x, case 1, ..., otherwise, ..., end
```

- Il file della funzione si chiama come la funzione
- `break`, `continue`, `return`, `error('msg')`
- `fprintf('%d %.6f %.3e\n', n, x, err)`, `disp(x)`

## Grafici

- `plot(x, y, 'r--o')`, `hold on/off`, `grid on`, `axis equal`
- `xlabel`, `ylabel`, `title`, `legend`, `subplot(m,n,k)`, `figure`
- `semilogy` (errori), `loglog`, `fplot(f, [a b])`
- 3D: `[X,Y] = meshgrid(x,y)`, `surf(X,Y,Z)`, `mesh`, `contour`, `shading interp`, `colorbar`

## Efficienza

- Preallocare: `y = zeros(1, N);` prima del ciclo
- Vettorizzare quando la formula dipende solo dall'indice
- Tempi: `tic; ...; toc`

## Floating point

- $\varepsilon = 2^{-52} \approx 2{,}2\cdot10^{-16}$ (`eps`); $\ u = \varepsilon/2$
- $\operatorname{fl}(a\circ b) = (a\circ b)(1+\delta)$, $\abs\delta\le u$
- Mai `x == y` tra reali: `abs(x - y) < tol`
- Cancellazione: riscrivi la formula (Viète, identità trigonometriche)
- `Inf`, `NaN`, `realmax` $\approx 1{,}8\cdot10^{308}$

## Sistemi lineari

- `x = A\b` (LU con pivoting, Cholesky, triangolare: sceglie lui)
- Mai `inv(A)*b`
- Residuo: `norm(A*x - b)`
- Condizionamento: $\dfrac{\norm{\delta x}}{\norm x} \le \kappa(A)\dfrac{\norm{\delta b}}{\norm b}$, `cond(A)`
- $\kappa \approx 10^k$: si perdono circa $k$ cifre
- `[L,U,P] = lu(A)`, `R = chol(A)`, `rank(A)`, `det(A)`

## Zeri di funzione

| Metodo | Iterazione | Convergenza |
|---|---|---|
| Bisezione | punto medio, tieni il cambio di segno | lineare, fattore $\tfrac12$ |
| Newton | $x_{k+1} = x_k - \dfrac{f(x_k)}{f'(x_k)}$ | quadratica (radice semplice) |

- Bisezione: errore $\le \dfrac{b-a}{2^{n+1}}$, servono $n \ge \log_2\dfrac{b-a}{\text{tol}} - 1$ passi
- Newton: $\dfrac{e_{k+1}}{e_k^2} \to \dfrac{f''(\alpha)}{2f'(\alpha)}$; lineare se radice multipla
- Predefinite: `fzero(f, x0)`, `fzero(f, [a b])`, `roots(coeff)`

## Integrazione

- $h = \dfrac{b-a}{n}$, $\ x_i = a + ih$
- Trapezi: $T_n = h\big[\tfrac12f_0 + f_1 + \dots + f_{n-1} + \tfrac12f_n\big]$, errore $-\dfrac{(b-a)h^2}{12}f''(\xi)$
- Simpson ($n$ pari): $S_n = \dfrac h3\big[f_0 + 4(f_1 + f_3 + \dots) + 2(f_2 + f_4 + \dots) + f_n\big]$
- Errore Simpson: $-\dfrac{(b-a)h^4}{180}f^{(4)}(\xi)$
- Raddoppiando $n$: errore $/4$ (trapezi), $/16$ (Simpson)
- `trapz(x, y)`, `integral(f, a, b)`

## Equazioni differenziali

- Eulero esplicito: $y_{n+1} = y_n + h\,f(t_n, y_n)$, ordine $1$
- `[t, Y] = ode45(f, [t0 tf], y0)`: `f(t,y)` restituisce una **colonna**
- `Y(:,k)` è la componente $k$ in tutti gli istanti
- Ordine 2 $\to$ sistema: $\vec y = (x, x')$, $\ \vec y\,{}' = (y_2,\ g(t, y_1, y_2))$

> [!WARNING]
> **Le 5 trappole d'esame:** (1) `x^2` invece di `x.^2` su un vettore; (2) variabili chiamate `i`, `sum`, `max`; (3) confronto `==` tra numeri reali; (4) indici che partono da $0$ nelle formule di quadratura; (5) `ode45` con una funzione che restituisce una riga.
