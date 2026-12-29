/* Palestra "Leggi la traccia": si legge una traccia vera, si sceglie il metodo, poi compaiono
   gli indizi evidenziati nel testo, i passi e il risultato.
   In una pagina Markdown: <div class="palestra" data-palestra="probabilita-2"></div>
   Nel testo delle tracce [[parole]] segna un indizio; l'elenco "indizi" segue lo stesso ordine. */
(function () {
  'use strict';
  var PD = 'https://www.math.unipd.it/~daipra/didattica/CP12/';
  var DATI = { 'probabilita-2': {
    metodi: [
      { id: 'bc', nome: 'Borel–Cantelli e 0-1', segnale: '“infinite volte”, “quasi certamente”, limsup, eventi che cambiano con $n$' },
      { id: 'dens', nome: 'Densità congiunta', segnale: 'una densità $f(x,y)$ con il suo dominio, una costante da trovare, la legge di una funzione di $X$ e $Y$' },
      { id: 'cond', nome: 'Valore atteso condizionato', segnale: '$E[X\\mid Y]$, oppure “dato $Y=y$, $X$ ha legge…”' },
      { id: 'gauss', nome: 'Vettori gaussiani', segnale: '$N(\\mu,\\Sigma)$ con una matrice, combinazioni lineari' },
      { id: 'lim', nome: 'Limiti: LGN, caratteristiche, TLC', segnale: '“in distribuzione”, medie o somme riscalate, massimi riscalati' },
      { id: 'markov', nome: 'Catene di Markov', segnale: 'una matrice di transizione, stati, distribuzione invariante' },
      { id: 'coup', nome: 'Coupling e variazione totale', segnale: '$d_{TV}$, “stimare la distanza”, dominazione stocastica' }
    ],
    tracce: [
      { m: 'bc', titolo: 'Convergere in due modi', fonte: 'Padova, 23 settembre 2013, es. 4', url: PD + '230913.pdf',
        testo: 'Siano $\\xi_n$ [[indipendenti]] con $\\xi_n\\sim\\text{Exp}(\\lambda)$. Si ponga $\\eta_n=\\frac1n$ se $\\xi_n<\\log n$ e $\\eta_n=1$ se [[$\\xi_n\\ge\\log n$]]. Per quali $\\lambda>0$ si ha $\\eta_n\\to0$ (a) [[in probabilità]]? (b) [[quasi certamente]]?',
        indizi: ['Se la serie diverge potrai usare il secondo lemma.', 'È l’evento “cattivo” $A_n$: quello che impedisce a $\\eta_n$ di andare a $0$.', 'Guarda il **termine**: basta $P(A_n)\\to0$.', 'Guarda la **serie**: conta se $\\sum P(A_n)$ converge o diverge.'],
        passi: ['Calcola la coda: $P(A_n)=e^{-\\lambda\\log n}=n^{-\\lambda}$.', '(a) $n^{-\\lambda}\\to0$ per ogni $\\lambda>0$.', '(b) $\\sum n^{-\\lambda}<\\infty$ se e solo se $\\lambda>1$. Se converge: primo lemma. Se diverge: secondo lemma, grazie all’indipendenza.'],
        ris: '(a) ogni $\\lambda>0$; (b) solo $\\lambda>1$.', trap: 'Per $0<\\lambda\\le1$ c’è convergenza in probabilità ma non quasi certa.' },
      { m: 'cond', titolo: 'Dominio a striscia', fonte: 'Padova, 22 febbraio 2013, es. 1', url: PD + '220213.pdf',
        testo: 'Il vettore $(X,Y)$ ha [[densità congiunta]] $f(x,y)=c\\,e^{-x}$ per [[$x\\ge0,\\ x\\le y\\le x+1$]], zero altrove. Trovare [[la costante $c$]] e calcolare [[$E(X\\mid Y)$]].',
        indizi: ['Il primo pezzo è un esercizio sulle densità.', 'Il dominio dipende da $x$: **disegnalo** prima di integrare. Gli estremi in $x$ cambiano a $y=1$.', 'Integrale totale uguale a $1$.', 'È la domanda che decide: marginale di $Y$, densità condizionata, media.'],
        passi: ['$\\int_0^\\infty c\\,e^{-x}\\cdot1\\dd x=1$, quindi $c=1$.', 'Fissato $y$, $x$ va da $\\max(0,y-1)$ a $y$. Marginale: $f_Y(y)=1-e^{-y}$ se $0<y<1$, e $f_Y(y)=e^{-y}(e-1)$ se $y\\ge1$.', '$E(X\\mid Y=y)=\\frac{1}{f_Y(y)}\\int x\\,e^{-x}\\dd x$ sugli stessi estremi.'],
        ris: '$c=1$. Per $0<y<1$: $E(X\\mid Y=y)=\\frac{1-(1+y)e^{-y}}{1-e^{-y}}$. Per $y\\ge1$: $E(X\\mid Y=y)=y-\\frac1{e-1}$.', trap: 'La risposta finale è una variabile aleatoria: al posto di $y$ va scritto $Y$.' },
      { m: 'markov', titolo: 'Dove finisce la catena', fonte: 'Pisa, Informatica, 9 aprile 2018, problema 2', url: 'https://web.dm.unipi.it/trevisan/teaching/269AA/269AA-raccolta.pdf',
        testo: 'Una catena su $\\{1,2,3,4\\}$ ha [[matrice di transizione]] $$P=\\begin{pmatrix}1&0&0&0\\\\ \\frac12&0&\\frac12&0\\\\0&\\frac23&0&\\frac13\\\\0&0&0&1\\end{pmatrix}$$ Trovare [[tutte le distribuzioni invarianti]]. Se $X_0=2$, calcolare [[$P(X_{14}\\notin\\{1,4\\})$]].',
        indizi: ['Prima cosa: disegna il grafo e trova le classi chiuse. Le righe con un $1$ sulla diagonale sono stati assorbenti.', '“Tutte” suggerisce che sono infinite: più classi chiuse danno combinazioni convesse.', '$\\{1,4\\}$ sono gli stati assorbenti: chiede la probabilità di **non essere ancora assorbiti**.'],
        passi: ['Classi chiuse: $\\{1\\}$ e $\\{4\\}$. Gli stati $2$ e $3$ sono transitori, quindi hanno peso $0$.', 'Invarianti: $\\pi=(t,0,0,1-t)$ con $t\\in[0,1]$.', 'Per sopravvivere da $2$ si fa $2\\to3\\to2$, con probabilità $\\frac12\\cdot\\frac23=\\frac13$ ogni due passi. In $14$ passi sono $7$ giri.'],
        ris: '$\\pi=(t,0,0,1-t)$; $P=\\left(\\frac13\\right)^7=\\frac1{2187}$.', trap: 'Non serve calcolare $P^{14}$: guarda il grafo.' },
      { m: 'lim', titolo: 'Il massimo di Cauchy', fonte: 'Padova, 22 febbraio 2013, es. 2', url: PD + '220213.pdf',
        testo: 'Siano $X_n$ [[i.i.d.]] con densità $f(x)=\\frac1{\\pi(1+x^2)}$ e sia [[$M_n=\\max(X_1,\\dots,X_n)$]]. Mostrare che [[$\\frac{M_n}n$ converge in distribuzione]] e trovare la legge limite.',
        indizi: ['La probabilità del massimo si fattorizza in una potenza $n$-esima.', 'Con un **massimo** si usa la funzione di ripartizione, non quella caratteristica.', 'Calcola $P(M_n\\le nx)$ e fai il limite per ogni $x$.'],
        passi: ['$P\\left(\\frac{M_n}n\\le x\\right)=F(nx)^n$.', 'Per $x>0$: $1-F(nx)=\\int_{nx}^\\infty\\frac{\\dd t}{\\pi(1+t^2)}\\sim\\frac1{\\pi nx}$.', 'Limite notevole: $\\left(1-\\frac{a}{n}\\right)^n\\to e^{-a}$ con $a=\\frac1{\\pi x}$. Per $x\\le0$ il limite è $0$.'],
        ris: 'Limite con ripartizione $G(x)=e^{-1/(\\pi x)}$ per $x>0$, e $G(x)=0$ per $x\\le0$.', trap: 'Il teorema del limite centrale qui non c’entra: riguarda le somme, e la Cauchy non ha media.' },
      { m: 'gauss', titolo: 'Indipendenti o no?', fonte: 'Slide di De Santis, lezione 14, esercizio 2',
        testo: 'Sia $X=(X_1,X_2,X_3)^T\\sim$ [[$N_3(\\mu,\\Sigma)$]] con $$\\mu=\\begin{pmatrix}0\\\\1\\\\2\\end{pmatrix},\\quad \\Sigma=\\begin{pmatrix}2&0&1\\\\0&1&0\\\\1&0&3\\end{pmatrix}$$ Posti [[$U=X_1+X_2$ e $V=X_2-X_3$]], stabilire se sono [[indipendenti]] e trovare la [[legge congiunta]] di $(U,V)$.',
        indizi: ['Vettore normale: tutto si legge da media e covarianza.', 'Combinazioni **lineari**: scrivi $(U,V)^T=BX$, che è ancora normale.', 'Per vettori normali: indipendenti se e solo se covarianza nulla.', 'Basta dare $B\\mu$ e $B\\Sigma B^T$.'],
        passi: ['$B=\\begin{pmatrix}1&1&0\\\\0&1&-1\\end{pmatrix}$.', 'Media: $B\\mu=(1,-1)^T$.', 'Covarianza: $B\\Sigma B^T=\\begin{pmatrix}3&0\\\\0&4\\end{pmatrix}$.'],
        ris: '$\\text{Cov}(U,V)=0$ e il vettore è normale: indipendenti, $U\\sim N(1,3)$ e $V\\sim N(-1,4)$.', trap: 'Covarianza nulla implica indipendenza solo perché $(U,V)$ è **congiuntamente** normale: scrivilo.' },
      { m: 'coup', titolo: 'Quanto distano due esponenziali', fonte: 'Slide di De Santis, lezione 18, esercizio 1',
        testo: 'Siano $P_1=\\text{Exp}(1)$ e $P_2=\\text{Exp}(2)$. Calcolare [[$d_{TV}(P_1,P_2)$]] e la [[massa comune $\\gamma$]].',
        indizi: ['Distanza in variazione totale: area dove una densità supera l’altra.', '$\\gamma=\\int\\min(g_1,g_2)$, e $d_{TV}=1-\\gamma$.'],
        passi: ['Le densità si incrociano dove $e^{-x}=2e^{-2x}$, cioè $x=\\ln2$.', 'Prima di $\\ln2$ la minore è $e^{-x}$, dopo è $2e^{-2x}$.', '$\\gamma=\\int_0^{\\ln2}e^{-x}\\dd x+\\int_{\\ln2}^\\infty2e^{-2x}\\dd x=\\frac12+\\frac14$.'],
        ris: '$\\gamma=\\frac34$ e $d_{TV}=\\frac14$.', trap: 'Trova sempre prima il punto di incrocio.' },
      { m: 'dens', titolo: 'Densità sul quadrato', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Il vettore $(X,Y)$ ha [[densità congiunta]] $f(x,y)=C(1-x+y^2)$ sul [[quadrato $(0,1)^2$]]. Calcolare $C$, poi [[$P(X>Y)$]], e la [[densità di $T=X+Y$]].',
        indizi: ['Parti dalla normalizzazione.', 'Dominio rettangolare: estremi costanti per $C$, ma non per la somma.', 'Una probabilità è un integrale doppio sulla regione: qui il triangolo $y<x$.', 'Legge di una funzione: cambio di variabile $(t,v)=(x+y,y)$, jacobiano $1$, poi marginale.'],
        passi: ['$\\int\\!\\!\\int(1-x+y^2)=\\frac56$, quindi $C=\\frac65$.', '$P(X>Y)=\\frac65\\int_0^1\\!\\int_0^x(1-x+y^2)\\dd y\\dd x$.', '$f_T(t)=\\int f(t-v,v)\\dd v$ con $0<v<1$ e $t-1<v<t$: due casi, $0<t\\le1$ e $1<t<2$.'],
        ris: '$C=\\frac65$, $P(X>Y)=\\frac3{10}$. Per $0<t\\le1$: $f_T(t)=\\frac65\\left(t-\\frac{t^2}2+\\frac{t^3}3\\right)$. Per $1<t<2$: $f_T(t)=\\frac65\\left(\\frac83-3t+\\frac{3t^2}2-\\frac{t^3}3\\right)$.', trap: 'Dopo il cambio di variabile il dominio va riscritto: da lì nascono i due casi.' },
      { m: 'bc', titolo: 'Prodotti vicini a 1', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Siano $X_n$ [[i.i.d.]] uniformi su $(0,1)$ e sia [[$A_n=\\{X_nX_{n+1}>1-\\delta_n\\}$]]. Determinare [[$P(A_n\\text{ infinite volte})$]] per $\\delta_n=\\frac1n$ e per $\\delta_n=\\frac1{\\sqrt n}$.',
        indizi: ['Le $X_n$ sono indipendenti. Ma gli eventi?', '$A_n$ e $A_{n+1}$ condividono $X_{n+1}$: **non** sono indipendenti, sono $1$-dipendenti.', '“Infinite volte” è la firma di Borel–Cantelli.'],
        passi: ['$P(UV>1-\\delta)=\\delta+(1-\\delta)\\ln(1-\\delta)\\sim\\frac{\\delta^2}2$.', '$\\delta_n=\\frac1n$: serie di $\\frac1{2n^2}$, converge. Primo lemma.', '$\\delta_n=\\frac1{\\sqrt n}$: serie di $\\frac1{2n}$, diverge. Secondo lemma nella versione per eventi $k$-dipendenti.'],
        ris: '$0$ nel primo caso, $1$ nel secondo.', trap: 'Non scrivere “gli $A_n$ sono indipendenti”: prendi per esempio solo gli indici pari.' },
      { m: 'cond', titolo: 'Il prossimo massimo', fonte: 'Padova, 4 settembre 2013, es. 4', url: PD + '040913.pdf',
        testo: 'Siano $X_n$ [[i.i.d. uniformi]] su $(0,1)$ e $Y_n=\\max(X_1,\\dots,X_n)$. Calcolare [[$E(Y_{n+1}\\mid Y_n)$]].',
        indizi: ['$X_{n+1}$ è indipendente da $Y_n$: puoi **congelare** $Y_n$.', 'Scrivi $Y_{n+1}=\\max(X_{n+1},Y_n)$: una parte nota e una nuova e indipendente.'],
        passi: ['Fissa $Y_n=y$ e calcola $\\varphi(y)=E[\\max(X,y)]$ con $X$ uniforme.', '$\\varphi(y)=y\\cdot y+\\int_y^1x\\dd x=y^2+\\frac{1-y^2}2$.', 'Rimetti $Y_n$ al posto di $y$.'],
        ris: '$E(Y_{n+1}\\mid Y_n)=\\frac{1+Y_n^2}2$.', trap: 'Il congelamento vale solo se la parte nuova è indipendente da quella nota: citalo.' },
      { m: 'lim', titolo: 'Un limite senza probabilità', fonte: 'Slide di De Santis, lezione 17, esercizio 1',
        testo: 'Calcolare $$\\lim_{n\\to\\infty}[[e^{-n}\\sum_{k=0}^n\\frac{n^k}{k!}]]$$',
        indizi: ['$e^{-n}\\frac{n^k}{k!}$ è la legge di **Poisson** di parametro $n$: la somma è $P(S_n\\le n)$.'],
        passi: ['$S_n\\sim\\text{Pois}(n)$ è somma di $n$ Poisson di parametro $1$ indipendenti, con media $1$ e varianza $1$.', '$P(S_n\\le n)=P\\left(\\frac{S_n-n}{\\sqrt n}\\le0\\right)$.', 'Per il TLC tende a $\\Phi(0)$.'],
        ris: '$\\frac12$.', trap: 'La traccia nasconde la probabilità. Quando vedi $e^{-n}\\frac{n^k}{k!}$ pensa a Poisson.' },
      { m: 'markov', titolo: 'Classi e invariante', fonte: 'Slide di De Santis, lezione 20',
        testo: 'Data la [[catena]] su $\\{1,2,3,4\\}$ con $$P=\\begin{pmatrix}\\frac12&\\frac12&0&0\\\\0&\\frac13&\\frac23&0\\\\0&0&\\frac14&\\frac34\\\\0&0&\\frac12&\\frac12\\end{pmatrix}$$ trovare le [[classi di comunicazione]], dire quali sono chiuse e calcolare [[l’unica distribuzione invariante]].',
        indizi: ['Disegna il grafo delle frecce.', 'Stati che si raggiungono a vicenda. Chiusa significa che non si esce.', '“Unica” vuol dire una sola classe chiusa: fuori da lì $\\pi$ vale $0$.'],
        passi: ['$1\\to2\\to3\\leftrightarrow4$: classi $\\{1\\}$, $\\{2\\}$, $\\{3,4\\}$. Solo $\\{3,4\\}$ è chiusa.', '$\\pi_1=\\pi_2=0$. Resta $\\pi_3=\\frac14\\pi_3+\\frac12\\pi_4$, cioè $\\pi_4=\\frac32\\pi_3$.', 'Normalizza: $\\pi_3+\\pi_4=1$.'],
        ris: '$\\pi=\\left(0,0,\\frac25,\\frac35\\right)$.', trap: 'Scrivi $\\pi P=\\pi$ con $\\pi$ a sinistra: si usano le **colonne** di $P$.' },
      { m: 'gauss', titolo: 'Condizionare una normale', fonte: 'Slide di De Santis, lezione 14',
        testo: 'Sia $X=(X_1,X_2)^T\\sim$ [[$N(\\mu,V)$]] con $\\mu=(1,-2)^T$ e $V=\\begin{pmatrix}4&3\\\\3&9\\end{pmatrix}$. Trovare la [[legge di $X_1$ dato $X_2=4$]] e [[$P(X_1>3\\mid X_2=4)$]].',
        indizi: ['Normale bivariata: niente integrali, c’è la formula.', 'La condizionata è ancora normale, con media lineare in $x_2$.', 'Si standardizza, oppure si usa la simmetria.'],
        passi: ['Media: $\\mu_1+\\frac{\\text{Cov}}{\\sigma_2^2}(x_2-\\mu_2)=1+\\frac39\\cdot6=3$.', 'Varianza: $\\sigma_1^2-\\frac{\\text{Cov}^2}{\\sigma_2^2}=4-\\frac99=3$.', 'La soglia $3$ è proprio la media.'],
        ris: '$X_1\\mid X_2=4\\sim N(3,3)$ e la probabilità è $\\frac12$.', trap: 'Sembra un esercizio sul valore atteso condizionato, ma la parola “$N(\\mu,V)$” dà la scorciatoia.' },
      { m: 'lim', titolo: 'Quanto dividere una somma', fonte: 'Padova, 4 settembre 2013, es. 2', url: PD + '040913.pdf',
        testo: 'Siano $X_n$ [[indipendenti]] con $P(X_n=1)=P(X_n=-1)=\\frac12$ e sia [[$Y_n=n^{-\\alpha}\\sum_{i=1}^nX_i$]]. Per quali $\\alpha>0$ si ha $Y_n\\to0$ [[in distribuzione]]?',
        indizi: ['La funzione caratteristica della somma è il prodotto.', 'Una **somma** riscalata: funzione caratteristica o TLC.', 'Teorema di Lévy: basta che $\\varphi_{Y_n}(t)\\to1$ per ogni $t$.'],
        passi: ['$\\varphi_{X}(t)=\\cos t$, quindi $\\varphi_{Y_n}(t)=\\cos^n\\left(\\frac t{n^\\alpha}\\right)$.', 'Taylor: $n\\log\\cos\\left(\\frac t{n^\\alpha}\\right)\\sim-\\frac{t^2}{2n^{2\\alpha-1}}$.', 'Tende a $0$ se e solo se $2\\alpha-1>0$.'],
        ris: '$\\alpha>\\frac12$.', trap: 'Per $\\alpha=\\frac12$ il limite è $N(0,1)$, non $0$: è esattamente il TLC.' },
      { m: 'dens', titolo: 'Il rapporto di due esponenziali', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Siano $X,Y\\sim\\text{Exp}(1)$ [[indipendenti]]. Determinare la [[densità del rapporto $T=\\frac XY$]].',
        indizi: ['La densità congiunta è il prodotto: $e^{-(x+y)}$ sul primo quadrante.', 'Legge di una funzione di due variabili: aggiungi una variabile di comodo $V=Y$ e usa lo jacobiano.'],
        passi: ['Inversa: $x=tv,\\ y=v$, con jacobiano $v$.', '$f_{T,V}(t,v)=v\\,e^{-v(1+t)}$ per $t,v>0$.', 'Integra in $v$: $\\int_0^\\infty v\\,e^{-v(1+t)}\\dd v=\\frac1{(1+t)^2}$.'],
        ris: '$f_T(t)=\\frac1{(1+t)^2}$ per $t>0$.', trap: 'Non dimenticare il valore assoluto dello jacobiano: qui è $v$, non $1$.' },
      { m: 'cond', titolo: 'Modello a due piani', fonte: 'Slide di De Santis, lezione 9, esercizio 2',
        testo: 'Sia $Y\\sim\\text{Exp}(\\lambda)$ e, [[dato $Y=y$, sia $X\\sim\\text{Pois}(y)$]]. Calcolare [[$E[X]$ ed $E[XY]$]].',
        indizi: ['Il parametro di $X$ è casuale: condiziona su $Y$.', 'Aspettative totali: $E[\\,\\cdot\\,]=E\\big[E[\\,\\cdot\\mid Y]\\big]$.'],
        passi: ['$E[X\\mid Y]=Y$.', '$E[X]=E[Y]=\\frac1\\lambda$.', '$E[XY]=E\\big[Y\\,E[X\\mid Y]\\big]=E[Y^2]$: ciò che è noto esce.'],
        ris: '$E[X]=\\frac1\\lambda$ ed $E[XY]=\\frac2{\\lambda^2}$.', trap: 'Non cercare la legge di $X$: non serve.' },
      { m: 'lim', titolo: 'Medie con una moneta nascosta', fonte: 'Padova, 23 settembre 2013, es. 1', url: PD + '230913.pdf',
        testo: 'Le successioni $(X_n)$ e $(Y_n)$ sono i.i.d., in $L^1$, indipendenti tra loro, con medie $\\mu_X\\ne\\mu_Y$. Sia $\\xi\\sim\\text{Be}(\\frac12)$ indipendente da tutto e [[$Z_n=\\xi X_n+(1-\\xi)Y_n$]]. Calcolare la probabilità che [[$\\frac1N\\sum_{n\\le N}Z_n\\to\\mu_X$]]. Perché non contraddice la [[legge 0-1]]?',
        indizi: ['La stessa $\\xi$ compare in **tutte** le $Z_n$: non sono indipendenti.', 'Media di tante variabili: legge forte dei grandi numeri.', 'Controlla le ipotesi di Kolmogorov: serve l’indipendenza.'],
        passi: ['Per la legge forte la media tende q.c. a $\\xi\\mu_X+(1-\\xi)\\mu_Y$.', 'Vale $\\mu_X$ esattamente quando $\\xi=1$.', 'La legge 0-1 non si applica, perché le $Z_n$ condividono $\\xi$.'],
        ris: '$P=\\frac12$.', trap: 'La legge 0-1 è un’esca: qui la domanda è proprio perché **non** si applica.' },
      { m: 'bc', titolo: 'O sempre o mai', fonte: 'Padova, 4 settembre 2013, es. 1', url: PD + '040913.pdf',
        testo: 'Siano $X_n$ [[indipendenti]] e $a\\in\\R$. Mostrare che l’evento [[$A=\\bigcap_{n}\\bigcup_{k\\ge n}\\{X_k\\ge a\\}$]] ha [[probabilità $0$ oppure $1$]].',
        indizi: ['Ipotesi sia del secondo lemma sia della legge 0-1.', 'È un limsup: “$X_k\\ge a$ infinite volte”.', 'La frase “$0$ oppure $1$” chiama Borel–Cantelli o Kolmogorov.'],
        passi: ['Strada 1: se $\\sum P(X_k\\ge a)<\\infty$ allora $P(A)=0$; se diverge, per l’indipendenza $P(A)=1$.', 'Strada 2: $A$ non cambia se si toccano finite $X_k$, quindi è un evento di coda. Kolmogorov conclude.'],
        ris: '$P(A)\\in\\{0,1\\}$.', trap: 'Le due strade sono entrambe valide. La prima dice anche **quale** dei due valori.' },
      { m: 'lim', titolo: 'Una ricorrenza con rumore', fonte: 'Padova, 8 luglio 2013, es. 2', url: PD + '080713.pdf',
        testo: 'Siano $W_n$ i.i.d. [[$N(0,1)$]], $Y$ indipendente da esse, $X_0=Y$ e [[$X_{n+1}=\\rho X_n+W_{n+1}$]] con $0<\\rho<1$. Calcolare la [[funzione caratteristica]] di $X_n$ e studiare la [[convergenza in distribuzione]].',
        indizi: ['Attento: $Y$ è qualunque, quindi $X_n$ non è per forza normale.', 'Ricorrenza: $\\varphi_{X_{n+1}}(t)=\\varphi_{X_n}(\\rho t)\\,e^{-t^2/2}$, perché i due addendi sono indipendenti.', 'La traccia ti dice già lo strumento.', 'Teorema di Lévy.'],
        passi: ['Per induzione $\\varphi_{X_n}(t)=\\varphi_Y(\\rho^nt)\\,e^{-a_nt^2/2}$, con $a_{n+1}=\\rho^2a_n+1$ e $a_0=0$.', 'Somma geometrica: $a_n=\\frac{1-\\rho^{2n}}{1-\\rho^2}$.', '$\\rho^nt\\to0$ e $\\varphi_Y$ è continua in $0$ con $\\varphi_Y(0)=1$.'],
        ris: '$X_n\\to N\\left(0,\\frac1{1-\\rho^2}\\right)$ in distribuzione.', trap: 'Il limite non dipende dalla legge di $Y$.' }
    ]
  } };
  // Scalino 1: la mossa giusta dentro Borel–Cantelli
  DATI['p2-bc'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'bc1', nome: 'Primo lemma', segnale: 'devi mostrare che qualcosa accade solo un numero finito di volte, e la serie converge' },
      { id: 'bc2', nome: 'Secondo lemma', segnale: 'eventi indipendenti e serie che diverge' },
      { id: 'due', nome: 'Tutti e due i lemmi', segnale: 'un parametro, un “se e solo se”, oppure un $\\limsup$ da calcolare' },
      { id: 'dip', nome: 'Diradare o usare blocchi', segnale: 'eventi vicini che condividono qualche variabile' },
      { id: 'mano', nome: 'Nessun lemma, guardo l’evento', segnale: 'la serie diverge ma gli eventi dipendono tutti dalla stessa variabile' },
      { id: 'coda', nome: 'Legge 0-1', segnale: '“$0$ oppure $1$”, “costante quasi certamente”, senza chiedere quale valore' }
    ],
    tracce: [
      { m: 'due', titolo: 'Successi sempre più rari', fonte: 'Slide di De Santis, lezione 2',
        testo: 'Siano $X_n\\sim\\text{Be}(p_n)$ [[indipendenti]]. Determinare la probabilità di avere [[infiniti successi]] se [[$p_n=\\frac1{n^2}$ e se $p_n=\\frac1n$]].',
        indizi: ['Autorizza il secondo lemma.', 'È $P(A_n\\text{ i.o.})$ con $A_n=\\{X_n=1\\}$.', 'Due casi, ai due lati della soglia: uno converge, l’altro diverge.'],
        passi: ['$\\sum\\frac1{n^2}<\\infty$: primo lemma.', '$\\sum\\frac1n=\\infty$ e indipendenza: secondo lemma.'], ris: '$0$ nel primo caso, $1$ nel secondo.', trap: '$p_n\\to0$ non basta per dire che i successi finiscono.' },
      { m: 'bc1', titolo: 'Strisce di croci', fonte: 'Slide di De Santis, lezione 2',
        testo: 'In infiniti lanci di moneta equa, $E_n$ è l’evento “dal lancio $n$ partono [[$\\lceil2\\log_2n\\rceil$ croci di fila]]”. Dimostrare che [[$P(E_n\\text{ i.o.})=0$]].',
        indizi: ['La lunghezza cresce con $n$: la probabilità è una potenza di $\\frac12$.', 'La risposta $0$ è già scritta: serve solo una serie che converge.'],
        passi: ['$P(E_n)=2^{-\\lceil2\\log_2n\\rceil}\\le2^{-2\\log_2n}=\\frac1{n^2}$.', 'La serie converge: primo lemma.'], ris: 'Quasi certamente solo un numero finito di $E_n$ si verifica.', trap: 'Gli $E_n$ non sono indipendenti, perché le strisce si sovrappongono. Al primo lemma non importa.' },
      { m: 'mano', titolo: 'Una sola variabile per tutti', fonte: 'Controesempio classico',
        testo: 'Sia $U$ uniforme su $(0,1)$ e sia [[$A_n=\\{U<\\frac1n\\}$]]. Calcolare [[$P(A_n\\text{ i.o.})$]].',
        indizi: ['C’è **una sola** $U$ per tutti gli eventi: non sono indipendenti.', 'La serie $\\sum\\frac1n$ diverge, ma il secondo lemma non si può usare.'],
        passi: ['Gli $A_n$ sono decrescenti, quindi $\\limsup A_n=\\bigcap_nA_n$.', '$\\bigcap_n\\{U<\\frac1n\\}=\\{U\\le0\\}$, che ha probabilità $0$.'], ris: '$0$, anche se la serie diverge.', trap: 'Serie divergente senza indipendenza non dice nulla.' },
      { m: 'dip', titolo: 'Cinque teste di fila', fonte: 'Esercizio classico',
        testo: 'Si lancia una moneta equa infinite volte. Mostrare che quasi certamente [[cinque teste consecutive]] compaiono [[infinite volte]].',
        indizi: ['Finestre vicine si sovrappongono: gli eventi non sono indipendenti.', 'Devi ottenere probabilità $1$: serve una famiglia indipendente con serie divergente.'],
        passi: ['Prendi solo le finestre disgiunte $5k+1,\\dots,5k+5$.', 'Questi eventi sono indipendenti, con probabilità $\\frac1{32}$.', 'La serie diverge: secondo lemma sui blocchi.'], ris: 'Probabilità $1$.', trap: 'Basta una sottofamiglia: se lei accade infinite volte, accade infinite volte anche tutto il resto.' },
      { m: 'coda', titolo: 'Raggio di convergenza casuale', fonte: 'Slide di De Santis, lezione 7',
        testo: 'Siano $X_n$ [[i.i.d.]] non nulle. Dimostrare che il raggio di convergenza di $\\sum X_nz^n$ è [[costante quasi certamente]].',
        indizi: ['L’indipendenza è l’ipotesi di Kolmogorov.', 'Non chiede quale costante: basta mostrare che $R$ è misurabile rispetto alla σ-algebra di coda.'],
        passi: ['Hadamard: $\\frac1R=\\limsup|X_n|^{1/n}$.', 'Il $\\limsup$ non cambia se tocchi un numero finito di $X_n$: è di coda.', 'Kolmogorov: ogni variabile di coda è costante q.c.'], ris: '$R$ è costante q.c.', trap: 'Scrivi perché è di coda: è lì che si prendono i punti.' },
      { m: 'due', titolo: 'Se e solo se', fonte: 'Padova, 23 settembre 2013, es. 3', url: PD + '230913.pdf',
        testo: 'Siano $X_n$ [[indipendenti]]. Dimostrare che $X_n\\to0$ q.c. [[se e solo se]] [[$\\sum P(|X_n|>\\varepsilon)<\\infty$ per ogni $\\varepsilon>0$]].',
        indizi: ['Servirà in una sola delle due direzioni.', 'Una freccia per lemma.', '$X_n\\not\\to0$ vuol dire: per qualche $\\varepsilon$, $|X_n|>\\varepsilon$ infinite volte.'],
        passi: ['($\\Leftarrow$) Primo lemma con $\\varepsilon=\\frac1k$, poi intersezione numerabile su $k$.', '($\\Rightarrow$) Per assurdo: se per un $\\varepsilon$ la serie diverge, il secondo lemma dà $|X_n|>\\varepsilon$ infinite volte.'], ris: 'Equivalenza dimostrata.', trap: 'Usa $\\varepsilon=\\frac1k$: un’intersezione su tutti gli $\\varepsilon$ reali non è numerabile.' },
      { m: 'bc1', titolo: 'Varianze che si schiacciano', fonte: 'Esercizio classico',
        testo: 'Le variabili $X_n$ hanno media $0$ e [[$\\text{Var}(X_n)=\\frac1{n^2}$]]. [[Nessuna ipotesi di indipendenza.]] Mostrare che [[$X_n\\to0$ q.c.]]',
        indizi: ['Con la varianza la coda si stima con Chebyshev.', 'Esclude il secondo lemma: puoi usare solo il primo.', 'Mostra che $|X_n|>\\varepsilon$ accade un numero finito di volte.'],
        passi: ['$P(|X_n|>\\varepsilon)\\le\\frac1{\\varepsilon^2n^2}$.', 'La serie converge: primo lemma, poi $\\varepsilon=\\frac1k$.'], ris: '$X_n\\to0$ q.c.', trap: 'Con varianza $\\frac1n$ questo metodo non conclude, e la tesi può essere falsa.' },
      { m: 'due', titolo: 'Il massimo e la soglia', fonte: 'Padova, 22 febbraio 2013, es. 5', url: PD + '220213.pdf',
        testo: 'Siano $X_n$ [[i.i.d.]], $\\lambda_n\\uparrow+\\infty$ e [[$A_n=\\{\\max(X_1,\\dots,X_n)\\ge\\lambda_n\\}$]]. Mostrare che $P(\\limsup A_n)$ vale $0$ se [[$\\sum P(X_1\\ge\\lambda_n)$ converge, $1$ se diverge]].',
        indizi: ['Le $X_n$ sono indipendenti, i massimi no.', 'Il massimo ricorda il passato: passa agli eventi $B_n=\\{X_n\\ge\\lambda_n\\}$.', 'Un lemma per caso, applicato ai $B_n$.'],
        passi: ['$B_n\\subseteq A_n$: se la serie diverge, i $B_n$ accadono infinite volte e quindi anche gli $A_n$.', 'Se converge, da un certo $N$ in poi $X_n<\\lambda_n$. I primi $N$ valori sono finiti e $\\lambda_n\\to\\infty$, quindi anche il massimo resta sotto.'], ris: '$0$ oppure $1$ secondo la serie.', trap: 'Non applicare il secondo lemma agli $A_n$: non sono indipendenti.' },
      { m: 'bc2', titolo: 'Vicino quanto vuoi', fonte: 'Padova, 8 luglio 2013, es. 5', url: PD + '080713.pdf',
        testo: 'Siano $X_n$ [[i.i.d.]] di legge $\\mu$ e sia $x$ tale che [[$\\mu((x-\\varepsilon,x+\\varepsilon))>0$ per ogni $\\varepsilon>0$]]. Mostrare che quasi certamente $x$ sta nella [[chiusura di $\\{X_n:n\\ge1\\}$]].',
        indizi: ['Eventi indipendenti e tutti con la stessa probabilità.', 'Probabilità **costante** e positiva: la serie diverge subito.', 'Per ogni $\\varepsilon$ almeno un $X_n$ deve cadere vicino a $x$.'],
        passi: ['$A_n=\\{|X_n-x|<\\varepsilon\\}$ ha probabilità costante $p>0$, quindi $\\sum p=\\infty$.', 'Secondo lemma: accade infinite volte, quindi almeno una.', 'Prendi $\\varepsilon=\\frac1k$ e interseca su $k$.'], ris: 'Probabilità $1$.', trap: 'Serve un’intersezione numerabile: usa $\\frac1k$.' },
      { m: 'due', titolo: 'La crescita dei record', fonte: 'Esercizio classico',
        testo: 'Siano $X_n$ [[i.i.d. $\\text{Exp}(1)$]]. Dimostrare che [[$\\limsup\\frac{X_n}{\\ln n}=1$]] quasi certamente.',
        indizi: ['La coda è esatta: $P(X_n>c\\ln n)=n^{-c}$.', 'Un $\\limsup$ uguale a un numero sono due disuguaglianze: una per lemma.'],
        passi: ['$c>1$: $\\sum n^{-c}<\\infty$, quindi $\\limsup\\le c$. Poi $c=1+\\frac1k$.', '$c=1$: $\\sum\\frac1n=\\infty$ e indipendenza, quindi $\\limsup\\ge1$.'], ris: '$\\limsup=1$ q.c.', trap: 'Il $\\limsup$ è $1$, ma $\\frac{X_n}{\\ln n}$ non converge: in probabilità va a $0$.' },
      { m: 'dip', titolo: 'Prodotti consecutivi', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Siano $X_n$ i.i.d. uniformi su $(0,1)$ e [[$A_n=\\{X_nX_{n+1}>1-\\frac1{\\sqrt n}\\}$]]. Dimostrare che [[$P(A_n\\text{ i.o.})=1$]].',
        indizi: ['$A_n$ e $A_{n+1}$ condividono $X_{n+1}$: sono $1$-dipendenti.', 'Per avere $1$ serve una serie divergente su eventi indipendenti.'],
        passi: ['$P(A_n)\\sim\\frac1{2n}$: la serie diverge.', 'Dividi in indici pari e dispari: almeno una delle due serie diverge.', 'In quella classe gli eventi sono indipendenti: secondo lemma.'], ris: '$1$.', trap: 'Non basta dire “prendo i pari”: devi dire che almeno una delle due serie diverge.' },
      { m: 'coda', titolo: 'L’estremo superiore', fonte: 'Padova, 31 gennaio 2013, es. 1', url: PD + '310113.pdf',
        testo: 'Siano $X_n$ [[indipendenti]] e $Y=\\sup_nX_n$. Mostrare che [[$P(Y<\\infty)\\in\\{0,1\\}$]].',
        indizi: ['Ipotesi di Kolmogorov.', '“$0$ oppure $1$”: non chiede quale.'],
        passi: ['Cambiare un numero finito di $X_n$ (che sono finite) non cambia il fatto che il $\\sup$ sia finito.', 'Quindi $\\{Y<\\infty\\}$ è un evento di coda: Kolmogorov.'], ris: '$P(Y<\\infty)\\in\\{0,1\\}$.', trap: '$Y$ **non** è una variabile di coda, perché dipende anche da $X_1$. L’evento $\\{Y<\\infty\\}$ invece sì.' }
    ]
  };

  function esc(s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function tex(s, d) {
    var m = Object.assign({}, (window.$docsify && window.$docsify.katexMacros) || { '\\R': '\\mathbb{R}', '\\dd': '\\,\\mathrm{d}' });
    return window.katex.renderToString(s, { displayMode: d, throwOnError: false, macros: m });
  }
  // Testo con $formule$, $$blocchi$$, **grassetto** e [[indizi]] (anche dentro un blocco: l'intera formula diventa l'indizio)
  function ricco(s) {
    var n = 0;
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, function (x, f) {
      var i = f.indexOf('[[') >= 0;
      return i ? '[[$$' + f.replace('[[', '').replace(']]', '') + '$$]]' : x;
    });
    var out = '', re = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$|\[\[|\]\]|\*\*/g, k = 0, m, b = false;
    while ((m = re.exec(s))) {
      out += esc(s.slice(k, m.index)); k = re.lastIndex;
      if (m[1]) out += '<span class="pal-blocco">' + tex(m[1], true) + '</span>';
      else if (m[2]) out += tex(m[2], false);
      else if (m[0] === '[[') out += '<mark data-n="' + (++n) + '">';
      else if (m[0] === ']]') out += '&#8288;<sup>' + n + '</sup></mark>';
      else { out += b ? '</strong>' : '<strong>'; b = !b; }
    }
    return out + esc(s.slice(k));
  }

  function monta(host) {
    var D = DATI[host.getAttribute('data-palestra')];
    if (!D || host.classList.contains('pal-ok')) return;
    host.classList.add('pal-ok', 'rif-skip');
    var K = 'studio:palestra:' + host.getAttribute('data-palestra'), st = {}, cur = 0;
    try { st = JSON.parse(localStorage.getItem(K)) || {}; } catch (e) {}
    function salva() { try { localStorage.setItem(K, JSON.stringify(st)); } catch (e) {} }
    function met(id) { return D.metodi.filter(function (m) { return m.id === id; })[0]; }
    // Si riparte dalla prima traccia non ancora fatta
    for (var i = 0; i < D.tracce.length; i++) if (!st[D.tracce[i].titolo]) { cur = i; break; }

    function disegna(porta) {
      var T = D.tracce[cur], scelta = st[T.titolo], fatte = 0, ok = 0;
      D.tracce.forEach(function (t) { if (st[t.titolo]) { fatte++; if (st[t.titolo] === t.m) ok++; } });
      var h = '<div class="pal-testa"><span>Traccia ' + (cur + 1) + ' di ' + D.tracce.length + '</span><span>' +
        (fatte ? ok + ' su ' + fatte + ' riconosciute' : 'Leggi e scegli il metodo') + '</span></div><div class="pal-punti">' +
        D.tracce.map(function (t, j) {
          var s = st[t.titolo];
          return '<button data-vai="' + j + '" aria-label="Traccia ' + (j + 1) + '" class="' + (s ? (s === t.m ? 'si' : 'no') : '') + (j === cur ? ' qui' : '') + '"></button>';
        }).join('') + '</div>' +
        '<div class="pal-traccia' + (scelta ? ' svelata' : '') + '"><div class="pal-testo">' + ricco(T.testo) + '</div><small>' +
        (T.url ? '<a href="' + T.url + '" target="_blank" rel="noopener">' + T.fonte + '</a>' : T.fonte) + '</small></div>' +
        '<p class="pal-domanda">' + (scelta ? (scelta === T.m ? 'Giusto: ' + met(T.m).nome + '.' : 'Era: ' + met(T.m).nome + '.') : (D.domanda || 'Quale metodo ti sta chiedendo?')) + '</p>';
      if (!scelta) {
        h += '<div class="pal-metodi">' + D.metodi.map(function (m) { return '<button data-m="' + m.id + '">' + m.nome + '</button>'; }).join('') + '</div>';
      } else {
        if (scelta !== T.m) h += '<p class="pal-err">Hai scelto “' + met(scelta).nome + '”. Quello lo riconosci da: ' + ricco(met(scelta).segnale) + '.</p>';
        h += '<h4>Gli indizi</h4><ol class="pal-indizi">' + T.indizi.map(function (x) { return '<li>' + ricco(x) + '</li>'; }).join('') + '</ol>' +
          '<details><summary>Mostra il procedimento</summary><ol class="pal-passi">' + T.passi.map(function (x) { return '<li>' + ricco(x) + '</li>'; }).join('') + '</ol>' +
          '<p><strong>Risultato.</strong> ' + ricco(T.ris) + '</p><p class="pal-trap"><strong>Trappola.</strong> ' + ricco(T.trap) + '</p></details>';
      }
      h += '<div class="pal-nav"><button data-vai="' + (cur - 1) + '"' + (cur ? '' : ' disabled') + '>Precedente</button>' +
        (scelta ? '<button data-rifai="1">Rifai</button>' : '') +
        '<button data-vai="' + (cur + 1) + '"' + (cur < D.tracce.length - 1 ? '' : ' disabled') + ' class="pal-avanti">Prossima</button></div>';
      host.innerHTML = h;
      if (porta && host.getBoundingClientRect().top < 0) window.scrollTo(0, window.pageYOffset + host.getBoundingClientRect().top - 80);
    }
    host.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var T = D.tracce[cur];
      if (b.dataset.m) { st[T.titolo] = b.dataset.m; salva(); disegna(); }
      else if (b.dataset.rifai) { delete st[T.titolo]; salva(); disegna(true); }
      else if (b.dataset.vai) { cur = +b.dataset.vai; disegna(true); }
    });
    disegna();
  }
  function tutte() { document.querySelectorAll('.palestra[data-palestra]').forEach(monta); }
  window.STUDIO_PALESTRA = { monta: tutte, dati: DATI };
  if (window.$docsify) window.$docsify.plugins = (window.$docsify.plugins || []).concat([function (hook) { hook.doneEach(tutte); }]);
})();
