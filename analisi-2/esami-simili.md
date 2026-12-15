# 🏋️ Analisi II – Esercizi simili

Esercizi di allenamento nello stile dei docenti Sapienza. **Prova da solo**, poi apri lo svolgimento.

## Integrali tripli

### Esercizio 1 ⭐

Calcolare
$$\iiint_E z \dd x\dd y\dd z,$$
dove
$$E = \{(x,y,z) \in \R^3 : x^2 + y^2 \le z \le 1\}.$$

<details>
<summary>💡 Suggerimento</summary>

$E$ è la regione tra il paraboloide $z = x^2+y^2$ e il piano $z = 1$. A quota $z$ la sezione è un disco: di che raggio?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!TIP]
> **Strategia di attacco:** la funzione dipende solo da $z$ e le sezioni orizzontali sono dischi, quindi conviene integrare **per strati** ([teoria](/analisi-2/basi-teoria.md#_4-integrali-tripli)).

**Passo 1 – Descrivere le sezioni.** Si ha $E \ne \emptyset$ solo per $0 \le z \le 1$. Fissato $z$:
$$E_z = \{(x,y) : x^2 + y^2 \le z\},$$
cioè il disco di raggio $\sqrt{z}$, con area $\pi z$.

**Passo 2 – Applicare la formula per strati.** Dato che $f = z$ è costante su ogni sezione:
$$
\begin{aligned}
&\iiint_E z \dd x\dd y\dd z \\
&= \int_0^1 \left( \iint_{E_z} z \dd x\dd y \right) \dd z \\
&= \int_0^1 z \cdot \operatorname{Area}(E_z) \dd z \\
&= \int_0^1 z \cdot \pi z \dd z \\
&= \pi \left[ \frac{z^3}{3} \right]_0^1 = \frac{\pi}{3}.
\end{aligned}
$$

**Verifica in coordinate cilindriche** ($\abs{\det J} = \rho$): il vincolo $x^2+y^2 \le z \le 1$ diventa $\rho^2 \le z \le 1$, con $0 \le \rho \le 1$.
$$
\begin{aligned}
&\int_0^{2\pi}\!\!\int_0^1 \rho \int_{\rho^2}^1 z \dd z\dd\rho\dd\theta \\
&= 2\pi \int_0^1 \rho \cdot \frac{1 - \rho^4}{2} \dd\rho \\
&= \pi \left( \frac12 - \frac16 \right) = \frac{\pi}{3}. \ \checkmark
\end{aligned}
$$

> [!WARNING]
> **Attenzione:** per fili, l'estremo inferiore in $z$ è $\rho^2$ e non $0$. La regione sta *sopra* il paraboloide.

**Risultato:** $\dfrac{\pi}{3}$.

</details>

### Esercizio 2 ⭐⭐

Calcolare il volume del "cono gelato"
$$E = \left\{(x,y,z) : x^2+y^2+z^2 \le 4,\ \ z \ge \sqrt{x^2+y^2}\right\}.$$

<details>
<summary>💡 Suggerimento</summary>

Sfera centrata nell'origine e cono con vertice nell'origine: quali coordinate rendono entrambi i vincoli "costanti"?

</details>

<details>
<summary>👁️ Tocca per mostrare lo svolgimento passo-passo</summary>

> [!TIP]
> **Strategia di attacco:** in [coordinate sferiche](/analisi-2/basi-teoria.md#_5-coordinate-cilindriche-e-sferiche) la sfera diventa $r \le 2$ e il cono diventa $\varphi \le \pi/4$, quindi il dominio è un parallelepipedo.

**Passo 1 – Tradurre il cono.** Con $z = r\cos\varphi$ e $\sqrt{x^2+y^2} = r\sin\varphi$ (perché $\sin\varphi \ge 0$ per $\varphi\in[0,\pi]$):
$$z \ge \sqrt{x^2+y^2} \iff \cos\varphi \ge \sin\varphi \iff 0 \le \varphi \le \frac{\pi}{4}.$$

**Passo 2 – Impostare l'integrale** (Jacobiano $r^2\sin\varphi$):
$$
\begin{aligned}
\operatorname{Vol}(E)
&= \int_0^{2\pi}\!\! \int_0^{\pi/4}\!\! \int_0^2 r^2 \sin\varphi \dd r\dd\varphi\dd\theta \\
&= 2\pi \cdot \left[ -\cos\varphi \right]_0^{\pi/4} \cdot \left[ \frac{r^3}{3} \right]_0^2 \\
&= 2\pi \left( 1 - \frac{\sqrt2}{2} \right) \frac{8}{3}.
\end{aligned}
$$

L'integrale si spezza in un prodotto perché gli estremi sono costanti e la funzione integranda è un prodotto di funzioni delle singole variabili.

**Risultato:** $\operatorname{Vol}(E) = \dfrac{8\pi}{3}\left(2 - \sqrt2\right)$.

</details>
