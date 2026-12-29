# 🎯 Scalino 5 – Limiti: grandi numeri, caratteristiche, TLC

Alla fine di questo scalino, davanti a "$\dots$ converge" sai dire in che senso, a che cosa, e con quale teorema.

> [!PREREQ]
> [Leggi dei grandi numeri](/probabilita-2/basi-teoria.md#_19-legge-debole-e-legge-forte), [funzione caratteristica](/probabilita-2/basi-teoria.md#_24-funzione-caratteristica), [modi di convergenza, Lévy e Slutsky](/probabilita-2/basi-teoria.md#_25-modi-di-convergenza-lévy-e-slutsky), [teorema del limite centrale](/probabilita-2/basi-teoria.md#_26-teorema-del-limite-centrale).

## 🧭 Le quattro domande

1. **Che tipo di convergenza chiede?** Quasi certa, in probabilità, in $L^p$ o in distribuzione. Cambia il teorema da citare.
2. **Che cosa sto riscalando?**
   - Una media, divisa per $n$: grandi numeri.
   - Una somma centrata, divisa per $\sqrt n$: TLC.
   - Un massimo o un minimo: funzione di ripartizione.
   - Leggi che cambiano con $n$: funzione caratteristica.
3. **Ci sono più pezzi?** Trova il limite di ciascuno. Se tutti tranne uno tendono a costanti, Slutsky li mette insieme.
4. **Il limite ha senso?** Prima di calcolare, stima media e varianza: se la varianza va a $0$, il limite è una costante.

## 🏋️ Scegli la mossa

<div class="palestra" data-palestra="p2-lim"></div>

## 📄 I limiti che servono sempre

| Oggetto | Limite |
|---|---|
| $\frac1n\sum X_i$, i.i.d. in $L^1$ | $E[X_1]$ q.c. |
| $\frac{S_n-n\mu}{\sigma\sqrt n}$, i.i.d. in $L^2$ | $N(0,1)$ in distribuzione |
| $\left(1+\frac{a_n}n\right)^n$ con $a_n\to a$ | $e^a$, anche con $a_n$ complessi |
| $\varphi(t)$ vicino a $0$, media $0$ | $1-\frac{\sigma^2t^2}2+o(t^2)$ |
| $P(\max X_i\le x)$, i.i.d. | $F(x)^n$ |
| $P(\min X_i>x)$, i.i.d. | $(1-F(x))^n$ |

> [!WARNING]
> **Attenzione:** la convergenza in distribuzione riguarda le leggi, non le variabili. Se $X_n\to X$ e $Y_n\to Y$ solo in distribuzione, non puoi dire nulla di $X_n+Y_n$. Slutsky chiede che uno dei due limiti sia una **costante**.

## ✅ Come si scrive all'esame

Tre soluzioni complete, da rifare a mano.

### Modello 1 ⭐⭐ Quanto dividere una somma

Siano $X_n$ indipendenti con $P(X_n=1)=P(X_n=-1)=\frac12$. Per quali $\alpha>0$ si ha $Y_n=\frac1{n^\alpha}\sum_{i=1}^nX_i\to0$ in distribuzione? ([Padova, 4 settembre 2013, es. 2](https://www.math.unipd.it/~daipra/didattica/CP12/040913.pdf))

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La funzione caratteristica.**
$$
\begin{aligned}
\varphi_X(t)&=\frac{e^{it}+e^{-it}}2\\
&=\cos t.
\end{aligned}
$$
Per indipendenza $\varphi_{Y_n}(t)=\cos^n\left(\frac t{n^\alpha}\right)$.

**Passo 2 – Il teorema.** La costante $0$ ha funzione caratteristica $1$. Per il teorema di Lévy, $Y_n\to0$ in distribuzione se e solo se $\varphi_{Y_n}(t)\to1$ per ogni $t\in\R$.

**Passo 3 – Il logaritmo.** Fisso $t\ne0$. Per $n$ grande il coseno è positivo, e $\ln\cos u\sim-\frac{u^2}2$ per $u\to0$:
$$
\begin{aligned}
\ln\varphi_{Y_n}(t)&=n\ln\cos\left(\frac t{n^\alpha}\right)\\
&\sim-\frac{t^2}2\,n^{1-2\alpha}.
\end{aligned}
$$

**Passo 4 – I tre casi.**
- $\alpha>\frac12$: tende a $0$, quindi $\varphi_{Y_n}(t)\to1$.
- $\alpha=\frac12$: tende a $-\frac{t^2}2$. Il limite è $N(0,1)$, non $0$.
- $\alpha<\frac12$: tende a $-\infty$, quindi $\varphi_{Y_n}(t)\to0\ne1$.

**Conclusione.** Se e solo se $\alpha>\frac12$.

**Verifica.** $\text{Var}(Y_n)=n^{1-2\alpha}$, che tende a $0$ esattamente per $\alpha>\frac12$. ✓

</details>

### Modello 2 ⭐⭐ Un massimo riscalato

Siano $X_n$ i.i.d. con densità $\frac1{\pi(1+x^2)}$ e $M_n=\max(X_1,\dots,X_n)$. Mostrare che $\frac{M_n}n$ converge in distribuzione e trovare il limite ([Padova, 22 febbraio 2013, es. 2](https://www.math.unipd.it/~daipra/didattica/CP12/220213.pdf)).

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – La ripartizione del massimo.** Il massimo è $\le nx$ se e solo se tutte le variabili lo sono. Per indipendenza:
$$
P\left(\frac{M_n}n\le x\right)=F(nx)^n.
$$

**Passo 2 – Caso $x\le0$.** Si ha $F(nx)\le F(0)=\frac12$, quindi $F(nx)^n\le2^{-n}\to0$.

**Passo 3 – Caso $x>0$, la coda.**
$$
\begin{aligned}
1-F(nx)&=\frac12-\frac1\pi\arctan(nx)\\
&=\frac1\pi\arctan\frac1{nx}\\
&\sim\frac1{\pi nx}.
\end{aligned}
$$
Ho usato $\arctan u+\arctan\frac1u=\frac\pi2$ per $u>0$.

**Passo 4 – Il limite.**
$$
\begin{aligned}
F(nx)^n&=\left(1-\frac{a_n}n\right)^n,\qquad a_n\to\frac1{\pi x},\\
&\to e^{-1/(\pi x)}.
\end{aligned}
$$

**Passo 5 – È una ripartizione.** $G(x)=e^{-1/(\pi x)}$ per $x>0$, e $G(x)=0$ per $x\le0$. È continua (in $0$ il limite da destra è $0$), non decrescente, tende a $0$ e a $1$ agli estremi.

**Conclusione.** $\frac{M_n}n$ converge in distribuzione alla legge con ripartizione $G$.

</details>

### Modello 3 ⭐⭐⭐ Due teoremi e Slutsky

Siano $X_n$ i.i.d. con media $0$ e varianza $\sigma^2\in(0,\infty)$. Studiare il limite in distribuzione di
$$
T_n=\frac{X_1+\dots+X_n}{\sqrt{X_1^2+\dots+X_n^2}}.
$$

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

**Passo 1 – Separo i pezzi.** Divido sopra e sotto per $\sqrt n$:
$$
T_n=\frac{\frac1{\sqrt n}\sum X_i}{\sqrt{\frac1n\sum X_i^2}}.
$$

**Passo 2 – Il numeratore.** Per il TLC $\frac1{\sqrt n}\sum X_i\to N(0,\sigma^2)$ in distribuzione.

**Passo 3 – Il denominatore.** Le $X_i^2$ sono i.i.d. in $L^1$ con media $\sigma^2$. Per la legge forte $\frac1n\sum X_i^2\to\sigma^2$ q.c. La radice è continua, quindi il denominatore tende a $\sigma>0$ q.c., e dunque in probabilità. In particolare q.c. è diverso da $0$ per $n$ grande.

**Passo 4 – Slutsky.** Numeratore in distribuzione, denominatore a una costante non nulla: il rapporto tende in distribuzione a $\frac1\sigma N(0,\sigma^2)=N(0,1)$.

**Conclusione.** $T_n\to N(0,1)$ in distribuzione, qualunque sia $\sigma$.

**Verifica.** Se cambio unità di misura, cioè moltiplico tutte le $X_i$ per $c>0$, $T_n$ non cambia. Il limite infatti non dipende da $\sigma$. ✓

</details>

> [!WARNING]
> **Attenzione:** le quattro frasi che non devono mancare. "Le variabili sono i.i.d. e in $L^1$, quindi per la legge forte…". "Hanno varianza finita, quindi per il TLC…". "Per il teorema di Lévy, perché il limite è continuo in $0$". "Per Slutsky, perché … tende a una costante".

## 📝 Adesso tocca a te

Su carta, senza guardare sopra. Venti minuti ciascuno, poi manda la foto a Claude per la correzione.

### Prova 1 ⭐⭐ Tre modi di sommare

Siano $X_i$ i.i.d. con media $0$ e varianza $1$, e $Y_i$ i.i.d. $N(0,1)$, indipendenti dalle $X_i$. Studiare la convergenza di (a) $\frac1n\sum(X_i+Y_i)$, (b) $\frac1{\sqrt n}\sum(X_i+Y_i)$, (c) $\frac1{\sqrt n}\sum\left(X_i+\frac{Y_i}{\sqrt n}\right)$. (Roma Tre, 7 febbraio 2017, es. 3)

<details>
<summary>👁️ Tocca per mostrare solo il risultato</summary>

(a) A $0$ quasi certamente, per la legge forte. (b) A $N(0,2)$ in distribuzione, per il TLC. (c) A $N(0,1)$ in distribuzione: il secondo pezzo è $\frac1n\sum Y_i\to0$, poi Slutsky.

</details>

### Prova 2 ⭐⭐⭐ Una somma che non si ferma

Siano $X_i$ i.i.d. con media $0$ e varianza $\sigma^2\in(0,\infty)$. Dimostrare che $\limsup_n\frac{S_n}{\sqrt n}=+\infty$ quasi certamente. (Roma Tre, 26 gennaio 2017, es. 3c)

<details>
<summary>👁️ Tocca per mostrare solo la traccia della soluzione</summary>

Fissa $K>0$ e poni $A_K=\left\{\frac{S_n}{\sqrt n}\ge K\text{ infinite volte}\right\}$. Per il TLC $P(A_K)\ge\limsup_nP\left(\frac{S_n}{\sqrt n}\ge K\right)=P(N(0,\sigma^2)\ge K)>0$. L'evento $\left\{\limsup\frac{S_n}{\sqrt n}\ge K\right\}$ contiene $A_K$ ed è di coda, perché i primi addendi divisi per $\sqrt n$ spariscono. Per la legge 0-1 ha probabilità $1$. Interseca su $K\in\N$.

</details>

---

Torna a [Preparare lo scritto](/probabilita-2/scritto.md) per gli altri scalini.
