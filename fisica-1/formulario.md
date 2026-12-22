# 📄 Fisica generale I – Formulario

Le formule e gli enunciati da avere sempre sotto mano, in forma compatta per il ripasso dell'ultimo minuto. Per le dimostrazioni vedi [Basi di teoria](/fisica-1/basi-teoria.md).

## Costanti utili

| Grandezza | Valore |
|---|---|
| $g$ | $9{,}81\,\mathrm{m/s^2}$ |
| $G$ | $6{,}674\cdot10^{-11}\,\mathrm{N\,m^2/kg^2}$ |
| $R$ | $8{,}314\,\mathrm{J/(mol\,K)}$ |
| $1\,\mathrm{atm}$ | $1{,}013\cdot10^5\,\mathrm{Pa}$ |
| $c_{\text{acqua}}$ | $4186\,\mathrm{J/(kg\,K)}$ |
| $0\,{}^\circ\mathrm C$ | $273{,}15\,\mathrm K$ |

## Cinematica

- Uniformemente accelerato: $v = v_0 + at$, $\ x = x_0 + v_0t + \tfrac12at^2$, $\ v^2 = v_0^2 + 2a\Delta x$
- Proiettile: gittata $\dfrac{v_0^2\sin2\alpha}{g}$, quota max $\dfrac{v_0^2\sin^2\alpha}{2g}$
- Componenti intrinseche: $a_t = \dot v$, $\ a_n = \dfrac{v^2}{\rho}$
- Circolare: $v = \omega R$, $\ a_n = \omega^2 R$, $\ a_t = \alpha R$, $\ T = \dfrac{2\pi}{\omega}$
- Moti relativi: $\vec v = \vec v\,{}' + \vec v_{O'} + \vec\omega\times\vec r\,{}'$
- Coriolis: $\vec a = \vec a\,{}' + \vec a_{\text{tr}} + 2\vec\omega\times\vec v\,{}'$

## Dinamica del punto

- $\vec F = m\vec a = \dfrac{\dd\vec p}{\dd t}$, $\quad \vec J = \Delta\vec p$
- Attrito: statico $f_s \le \mu_s N$, dinamico $f_d = \mu_d N$
- Piano inclinato: $a = g(\sin\theta - \mu_d\cos\theta)$; fermo se $\tan\theta \le \mu_s$
- Forze apparenti: centrifuga $m\omega^2 r$ (verso l'esterno), Coriolis $-2m\vec\omega\times\vec v\,{}'$
- $\dfrac{\dd\vec L_O}{\dd t} = \vec M_O$, $\quad \vec L_O = \vec r\times m\vec v$

## Lavoro ed energia

- $W = \displaystyle\int\vec F\cdot\dd\vec r$, $\quad P = \vec F\cdot\vec v$
- Energia cinetica: $W_{\text{tot}} = \Delta K$
- Energia meccanica: $\Delta E = W_{\text{nc}}$
- Potenziali: $mgh$, $\ \tfrac12 kx^2$, $\ -\dfrac{GMm}{r}$
- Equilibrio stabile: $U'(x_0) = 0$, $U''(x_0) > 0$, $\ \omega = \sqrt{U''(x_0)/m}$

## Gravitazione

- $F = \dfrac{GMm}{r^2}$, $\quad g = \dfrac{GM}{R^2}$
- Orbita circolare: $v = \sqrt{\dfrac{GM}{r}}$, $\ E = -\dfrac{GMm}{2r}$
- Keplero III: $T^2 = \dfrac{4\pi^2}{GM}a^3$
- Fuga: $v_f = \sqrt{\dfrac{2GM}{R}}$
- Legge delle aree: $\dfrac{\dd A}{\dd t} = \dfrac{L}{2m}$

## Oscillazioni

- Armonico: $\omega_0 = \sqrt{k/m}$, $\ T = 2\pi\sqrt{m/k}$, $\ E = \tfrac12 kA^2$
- Pendolo semplice: $T = 2\pi\sqrt{\ell/g}$
- Pendolo fisico: $T = 2\pi\sqrt{\dfrac{I_O}{Mgd}}$
- Smorzato: $\gamma = \dfrac{b}{2m}$, $\ \omega_1 = \sqrt{\omega_0^2 - \gamma^2}$
- Forzato: $A = \dfrac{F_0/m}{\sqrt{(\omega_0^2-\omega^2)^2 + 4\gamma^2\omega^2}}$

## Sistemi e urti

- $\vec r_{\text{CM}} = \dfrac{\sum m_i\vec r_i}{M}$, $\quad M\vec a_{\text{CM}} = \vec F^{\text{ext}}$
- König: $K = \tfrac12 Mv_{\text{CM}}^2 + K'$
- Urto: si conserva sempre $\vec P$ (se non ci sono vincoli impulsivi)
- Elastico 1D: velocità relativa invertita, $v_1 + v_1' = v_2 + v_2'$
- Elastico 1D con $v_2 = 0$: $v_1' = \dfrac{m_1-m_2}{m_1+m_2}v_1$, $\ v_2' = \dfrac{2m_1}{m_1+m_2}v_1$
- Anelastico: $v' = \dfrac{m_1v_1+m_2v_2}{m_1+m_2}$, $\ \Delta K = -\tfrac12\mu\,v_{\text{rel}}^2$, $\ \mu = \dfrac{m_1m_2}{m_1+m_2}$
- Corpo incernierato: si conserva $L$ rispetto al **perno**, non $\vec P$

## Corpo rigido

| Corpo | $I_{\text{CM}}$ |
|---|---|
| Anello | $MR^2$ |
| Disco, cilindro | $\tfrac12MR^2$ |
| Sfera piena | $\tfrac25MR^2$ |
| Guscio sferico | $\tfrac23MR^2$ |
| Asta (centro) | $\tfrac1{12}M\ell^2$ |

- Steiner: $I = I_{\text{CM}} + Md^2$
- Asse fisso: $I\alpha = M_z$, $\ L = I\omega$, $\ K = \tfrac12I\omega^2$
- Rotolamento puro: $v = \omega R$, $\ K = \tfrac12\big(M + \tfrac{I}{R^2}\big)v^2$
- Rotolamento sul piano inclinato: $a = \dfrac{g\sin\theta}{1 + I/(MR^2)}$
- Statica: $\vec F^{\text{ext}} = \vec 0$ e $\vec M^{\text{ext}} = \vec 0$

## Fluidi

- Stevino: $p = p_0 + \rho gh$
- Pascal: $\dfrac{F_1}{A_1} = \dfrac{F_2}{A_2}$
- Archimede: $S = \rho_{\text{fl}}gV_{\text{imm}}$; galleggiamento $\dfrac{V_{\text{imm}}}{V} = \dfrac{\rho_c}{\rho_{\text{fl}}}$
- Continuità: $A_1v_1 = A_2v_2$
- Bernoulli: $p + \tfrac12\rho v^2 + \rho gz = \text{cost.}$
- Torricelli: $v = \sqrt{2gh}$

## Termodinamica

- Primo principio: $\Delta U = Q - W$, $\quad W = \displaystyle\int p\,\dd V$
- Calorimetria: $Q = mc\Delta T$, $\ Q = m\lambda$
- Gas perfetto: $pV = nRT$, $\ U = nc_VT$
- Mayer: $c_p - c_V = R$; $\ \gamma = \tfrac53$ (mono), $\tfrac75$ (bi)
- Isoterma: $W = Q = nRT\ln\dfrac{V_B}{V_A}$
- Adiabatica reversibile: $pV^\gamma = \text{cost.}$, $\ TV^{\gamma-1} = \text{cost.}$, $\ W = -nc_V\Delta T$
- Espansione libera: $Q = W = \Delta U = 0$, $\ \Delta T = 0$

| | $W$ | $Q$ |
|---|---|---|
| Isocora | $0$ | $nc_V\Delta T$ |
| Isobara | $p\Delta V$ | $nc_p\Delta T$ |
| Isoterma | $nRT\ln\frac{V_B}{V_A}$ | $= W$ |
| Adiabatica | $-nc_V\Delta T$ | $0$ |

## Secondo principio ed entropia

- Rendimento: $\eta = \dfrac{W}{Q_{\text{ass}}} = 1 - \dfrac{\abs{Q_{\text{ced}}}}{Q_{\text{ass}}}$
- Carnot: $\eta_C = 1 - \dfrac{T_2}{T_1}$; ogni macchina ha $\eta \le \eta_C$
- Frigorifero: $\text{COP} = \dfrac{Q_2}{\abs W} \le \dfrac{T_2}{T_1 - T_2}$
- Clausius: $\displaystyle\oint\frac{\delta Q}{T} \le 0$
- $\Delta S = \displaystyle\int\frac{\delta Q_{\text{rev}}}{T}$; sistema isolato $\Delta S \ge 0$
- Gas perfetto: $\Delta S = nc_V\ln\dfrac{T_B}{T_A} + nR\ln\dfrac{V_B}{V_A}$
- Corpo: $\Delta S = C\ln\dfrac{T_B}{T_A}$; sorgente: $\Delta S = \dfrac{Q}{T}$

> [!WARNING]
> **Le 5 trappole d'esame:** (1) attrito statico trattato come $\mu_s N$ fisso; (2) energia conservata in un urto anelastico; (3) $\vec P$ conservata con un perno; (4) temperature in Celsius nei logaritmi; (5) somma algebrica dei calori al denominatore del rendimento.
