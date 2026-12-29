# 🎯 Scalino 2 – Densità congiunte e cambio di variabile

Alla fine di questo scalino, davanti a una densità $f(x,y)$ sai disegnare il dominio, scegliere la mossa e controllare il risultato.

> [!PREREQ]
> [Densità congiunta e marginali](/probabilita-2/basi-teoria.md#_8-vettori-aleatori-ripartizione-congiunta-e-marginali), [cambio di variabile e convoluzione](/probabilita-2/basi-teoria.md#_9-cambio-di-variabile-e-convoluzione).

## 🧭 Le quattro domande

1. **Com'è fatto il dominio?** Disegnalo prima di scrivere qualsiasi integrale. Se gli estremi cambiano a metà, ci saranno due casi.
2. **Che cosa chiede la traccia?** Un numero, una marginale, la legge di **una** funzione, oppure la legge di **una coppia**.
3. **Quale mossa costa meno?**
   - Densità costante: conta le aree.
   - Variabili scambiabili: usa la simmetria.
   - Una sola funzione $T$: calcola $P(T\le t)$ e deriva.
   - Una somma: integra $f(t-v,v)$ in $v$.
   - Una coppia $(U,V)$: inversa e jacobiano.
4. **Il risultato è una densità?** È positiva e il suo integrale vale $1$. Trenta secondi che trovano quasi tutti gli errori.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-dens"></div>

## 📄 Le inverse che servono sempre

Il fattore è il valore assoluto del determinante dell'inversa: moltiplica la densità.

| Nuove variabili | Inversa | Fattore |
|---|---|---|
| $(x+y,\ y)$ | $(t-v,\ v)$ | $1$ |
| $(x,\ y-x)$ | $(u,\ u+v)$ | $1$ |
| $(xy,\ y)$ | $\left(\frac tv,\ v\right)$ | $\frac1{\abs v}$ |
| $\left(\frac xy,\ y\right)$ | $(tv,\ v)$ | $\abs v$ |
| $\left(x+y,\ \frac x{x+y}\right)$ | $(uv,\ u(1-v))$ | $u$ |
| coordinate polari | $(r\cos\theta,\ r\sin\theta)$ | $r$ |

> [!WARNING]
> **Attenzione:** nella formula entra il determinante dell'**inversa**. Se ti è più comodo derivare la mappa diretta, il fattore è $\frac1{\abs{\det Dg}}$, scritto poi nelle variabili nuove.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐⭐ La legge di una coppia

Il vettore $(X,Y)$ ha densità $f(x,y)=2x\,e^y$ per $y>0$ e $0<x<e^{-y}$. Trovare la densità congiunta di $W=Xe^{-Y}$ e $Z=Xe^Y$. È il passo decisivo dell'[esercizio 3 di Padova, 8 luglio 2013](https://www.math.unipd.it/~daipra/didattica/CP12/080713.pdf).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – L'inversa.** Moltiplico e divido:
$$
\begin{aligned}
WZ&=X^2,\\
\frac ZW&=e^{2Y}.
\end{aligned}
$$
Poiché $X>0$, si ha $x=\sqrt{wz}$ e $e^y=\sqrt{\frac zw}$. L'inversa è unica e di classe $C^1$ per $w,z>0$.

**Passo 2 – Il jacobiano.** La mappa diretta è più semplice da derivare:
$$
\begin{aligned}
\det\begin{pmatrix}e^{-y}&-xe^{-y}\\e^y&xe^y\end{pmatrix}&=x+x\\
&=2x.
\end{aligned}
$$
Il fattore da usare è quindi $\frac1{2x}$.

**Passo 3 – Il nuovo dominio.** Traduco una condizione alla volta:
- $y>0$ equivale a $\sqrt{\frac zw}>1$, cioè $w<z$;
- $x<e^{-y}$ equivale a $xe^y<1$, cioè $z<1$.

Il dominio è il triangolo $0<w<z<1$.

**Passo 4 – La densità.**
$$
\begin{aligned}
f_{W,Z}(w,z)&=2x\,e^y\cdot\frac1{2x}\\
&=e^y\\
&=\sqrt{\frac zw},\qquad 0<w<z<1.
\end{aligned}
$$

**Verifica.** Integro prima in $w$:
$$
\begin{aligned}
\int_0^1\int_0^z\sqrt{\frac zw}\dd w\dd z&=\int_0^1\sqrt z\cdot2\sqrt z\dd z\\
&=\int_0^12z\dd z\\
&=1.
\end{aligned}
$$
Dal conto intermedio leggo anche la marginale: $f_Z(z)=2z$ su $(0,1)$.

</details>

### Modello 2 ⭐⭐ Una somma con due casi

Il vettore $(X,Y)$ ha densità $f(x,y)=\frac65(1-x+y^2)$ sul quadrato $(0,1)^2$. Trovare la densità di $T=X+Y$.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La formula.** Cambio di variabile $(t,v)=(x+y,y)$, con inversa $(t-v,v)$ e jacobiano $1$. Poi integro in $v$:
$$
f_T(t)=\int f(t-v,v)\dd v.
$$
$X$ e $Y$ non sono indipendenti, quindi non posso scrivere $f_X*f_Y$. Questa formula invece vale sempre.

**Passo 2 – Gli estremi.** Servono $0<v<1$ e $0<t-v<1$, cioè $t-1<v<t$. Quindi
$$
\max(0,t-1)<v<\min(1,t).
$$
Il cambio avviene a $t=1$: due casi.

**Passo 3 – La primitiva.** L'integranda è $1-t+v+v^2$, con primitiva
$$
G(v)=(1-t)v+\frac{v^2}2+\frac{v^3}3.
$$

**Passo 4 – Caso $0<t\le1$.** Gli estremi sono $0$ e $t$:
$$
\begin{aligned}
f_T(t)&=\frac65\,G(t)\\
&=\frac65\left(t-\frac{t^2}2+\frac{t^3}3\right).
\end{aligned}
$$

**Passo 5 – Caso $1<t<2$.** Gli estremi sono $t-1$ e $1$. Si ha
$$
\begin{aligned}
G(1)&=\frac{11}6-t,\\
G(t-1)&=-\frac{(t-1)^2}2+\frac{(t-1)^3}3.
\end{aligned}
$$
Quindi
$$
\begin{aligned}
f_T(t)&=\frac65\left(\frac{11}6-t\right)\\
&\quad+\frac65\left(\frac{(t-1)^2}2-\frac{(t-1)^3}3\right).
\end{aligned}
$$

**Verifica.** In $t=1$ i due casi danno lo stesso valore, $\frac65\cdot\frac56=1$. In $t=2$ il secondo caso dà $\frac{11}6-2+\frac12-\frac13=0$, come deve essere sul vertice del quadrato.

</details>

### Modello 3 ⭐⭐⭐ Minimo e differenza

Siano $X,Y$ i.i.d. $\text{Exp}(\lambda)$. Posti $U=\min(X,Y)$ e $V=\abs{X-Y}$, dimostrare che $U$ e $V$ sono indipendenti e trovarne le leggi.

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La mappa non è iniettiva.** Le coppie $(x,y)$ e $(y,x)$ danno lo stesso $(u,v)$. Divido il quadrante in due zone, $x<y$ e $x>y$. La diagonale ha probabilità $0$, perché ha area nulla e la legge ha una densità.

**Passo 2 – Prima zona.** Se $x<y$, allora $u=x$ e $v=y-x$. L'inversa è $(u,u+v)$, con jacobiano $1$ e immagine $u,v>0$. Il contributo è
$$
\begin{aligned}
f(u,u+v)&=\lambda e^{-\lambda u}\cdot\lambda e^{-\lambda(u+v)}\\
&=\lambda^2e^{-2\lambda u}e^{-\lambda v}.
\end{aligned}
$$

**Passo 3 – Seconda zona.** Se $x>y$, l'inversa è $(u+v,u)$. Il contributo è uguale, perché $f(x,y)=f(y,x)$.

**Passo 4 – Sommo e fattorizzo.** Per $u,v>0$:
$$
\begin{aligned}
f_{U,V}(u,v)&=2\lambda^2e^{-2\lambda u}e^{-\lambda v}\\
&=\left(2\lambda e^{-2\lambda u}\right)\left(\lambda e^{-\lambda v}\right).
\end{aligned}
$$

**Conclusione.** La densità è un prodotto e il dominio è un quadrante, quindi $U$ e $V$ sono indipendenti. Inoltre $U\sim\text{Exp}(2\lambda)$ e $V\sim\text{Exp}(\lambda)$.

**Verifica.** $P(U>u)=P(X>u)P(Y>u)=e^{-2\lambda u}$, che è la coda di $\text{Exp}(2\lambda)$. ✓

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Il dominio è…", con il disegno. "La mappa è un diffeomorfismo tra… e…". "Il nuovo dominio è… perché…". "La densità si fattorizza **e** il dominio è un rettangolo, quindi sono indipendenti".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Un rapporto di uniformi

Siano $X,Y$ i.i.d. uniformi su $(0,1)$. Trovare la densità di $T=\frac XY$.

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

$f_T(t)=\frac12$ per $0<t\le1$ e $f_T(t)=\frac1{2t^2}$ per $t>1$. Il modo rapido: $P(X\le tY)$ è un'area nel quadrato, e la retta $x=ty$ esce da un lato diverso a seconda che $t$ sia minore o maggiore di $1$.

</details>

### Prova 2 ⭐⭐⭐ Due normali in coordinate polari

Siano $X,Y$ i.i.d. $N(0,1)$. Trovare la legge di $S=X^2+Y^2$ e dimostrare che $S$ è indipendente dall'angolo $\Theta\in(0,2\pi)$ del punto $(X,Y)$.

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

Densità congiunta $\frac1{2\pi}e^{-(x^2+y^2)/2}$, jacobiano $r$. Quindi $(R,\Theta)$ ha densità $re^{-r^2/2}\cdot\frac1{2\pi}$, che è un prodotto su un rettangolo. Con $s=r^2$ si ottiene $S\sim\text{Exp}\left(\frac12\right)$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
