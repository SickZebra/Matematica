/* Palestra "Leggi la traccia": si legge una traccia vera, si sceglie il metodo, poi compaiono
   gli indizi evidenziati nel testo, i passi e il risultato.
   In una pagina Markdown: <div class="palestra" data-palestra="probabilita-2"></div>
   Nel testo delle tracce [[parole]] segna un indizio; l'elenco "indizi" segue lo stesso ordine. */
(function () {
  'use strict';
  var PD = 'https://www.math.unipd.it/~daipra/didattica/CP12/';
  var R3 = 'http://www.mat.uniroma3.it/users/caputo/didattica/cp410/', PDB = 'http://www.math.unipd.it/~daipra/didattica/modB01/',
    CAM = 'https://www.statslab.cam.ac.uk/~rrw1/markov/MarkovChainTriposQuestions.pdf';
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
        ris: '$X_n\\to N\\left(0,\\frac1{1-\\rho^2}\\right)$ in distribuzione.', trap: 'Il limite non dipende dalla legge di $Y$.' },
      { m: 'bc', titolo: 'Vicino ai bordi', fonte: 'Roma Tre, 7 novembre 2018, es. 5', url: R3 + 'sol_esonero1_cp410_2018.pdf',
        testo: 'Siano $X_n$ [[i.i.d. uniformi]] su $[-1,1]$. Mostrare che quasi certamente [[$\\limsup X_n=1$]] e [[$\\liminf n(1+X_n)=0$]].',
        indizi: ['Eventi indipendenti: se la serie diverge hai il secondo lemma.', 'Limsup di una successione: traducilo in “$X_n>1-\\varepsilon$ infinite volte”.', 'Liminf con un fattore $n$: “$n(1+X_n)<\\varepsilon$ infinite volte”.'],
        passi: ['$P(X_n>1-\\varepsilon)=\\frac\\varepsilon2$ costante: la serie diverge.', '$P(n(1+X_n)<\\varepsilon)=\\frac{\\varepsilon}{2n}$: la serie diverge ancora.', 'Secondo lemma per ogni $\\varepsilon=\\frac1k$, poi intersezione. L’altra disuguaglianza è ovvia, perché $-1\\le X_n\\le1$.'],
        ris: 'Entrambe le uguaglianze valgono q.c.', trap: 'Con $n^2$ al posto di $n$ la serie convergerebbe e il liminf sarebbe $+\\infty$.' },
      { m: 'markov', titolo: 'La serie a tre giocatori', fonte: 'Cambridge, Part IB 2014, Paper 2, 20H', url: CAM,
        testo: 'Tre giocatori $A,B,C$. Prima giocano $A$ e $B$; poi [[chi vince affronta chi era fuori]]. Ogni partita è equa. Vince la serie chi vince [[due partite di fila]]. Con quale [[probabilità vince ciascuno]]?',
        indizi: ['Il futuro dipende solo dall’ultimo vincitore e da chi entra: è una catena.', 'Sono gli stati assorbenti.', 'Probabilità di assorbimento: sistema lineare sul primo passo.'],
        passi: ['Dopo una partita chiama $w$ la probabilità del vincitore, $e$ di chi entra, $l$ di chi ha perso.', 'Alla partita dopo il vincitore chiude con $\\frac12$, altrimenti diventa quello che ha perso: $w=\\frac12+\\frac12l$, $e=\\frac12w$, $l=\\frac12e$.', 'Risolvi: $w=\\frac47$, $e=\\frac27$, $l=\\frac17$. $A$ e $B$ valgono $\\frac12w+\\frac12l$, $C$ vale $e$.'],
        ris: '$P(A)=P(B)=\\frac5{14}$, $P(C)=\\frac27$.', trap: 'Non c’è nessuna matrice nel testo: la catena la devi costruire tu.' },
      { m: 'cond', titolo: 'Media data la somma', fonte: 'Padova, 4 luglio 2001, es. 2', url: PDB + '040701B.pdf',
        testo: 'Siano $X,Y\\in L^1$ [[indipendenti con la stessa legge]]. Calcolare [[$E(X\\mid X+Y)$]].',
        indizi: ['$X$ e $Y$ si possono scambiare: **simmetria**.', 'Nessuna densità assegnata: non si può integrare, serve un argomento.'],
        passi: ['$(X,X+Y)$ e $(Y,X+Y)$ hanno la stessa legge, quindi $E(X\\mid X+Y)=E(Y\\mid X+Y)$.', 'La somma delle due è $E(X+Y\\mid X+Y)=X+Y$.'],
        ris: '$E(X\\mid X+Y)=\\frac{X+Y}2$.', trap: 'Se manca la legge, cerca la simmetria.' },
      { m: 'lim', titolo: 'Tre modi di dividere', fonte: 'Roma Tre, 23 gennaio 2018, es. 5', url: R3 + 'sol_esame1_cp410_2017.pdf',
        testo: 'Siano $X_i$ [[i.i.d. $\\text{Exp}(1)$]] e [[$Z_n=a_n\\sum_{i=1}^n(X_i-X_{n+i})$]]. Studiare la convergenza se [[$a_n=\\frac1n$ e se $a_n=\\frac1{\\sqrt n}$]].',
        indizi: ['Media e varianza finite: vale tutto.', 'Una somma di $n$ termini con media $0$ e varianza $2$.', '$\\frac1n$ chiama la legge dei grandi numeri, $\\frac1{\\sqrt n}$ chiama il TLC.'],
        passi: ['$D_i=X_i-X_{n+i}$ sono i.i.d. con media $0$ e varianza $1+1=2$.', '$a_n=\\frac1n$: è $\\frac1n\\sum_{i\\le n}X_i$ meno $\\frac1n\\sum_{n<i\\le2n}X_i$. Per la legge forte la prima tende a $1$ e la seconda a $2-1=1$, quindi $Z_n\\to0$ q.c.', '$a_n=\\frac1{\\sqrt n}$: TLC.'],
        ris: '$0$ quasi certamente nel primo caso, $N(0,2)$ in distribuzione nel secondo.', trap: 'La varianza di una differenza è la **somma** delle varianze.' },
      { m: 'gauss', titolo: 'Una covarianza degenere', fonte: 'Padova, 24 aprile 2001, es. 4', url: PDB + '240401B.pdf',
        testo: 'Sia $X\\sim$ [[$N(0,\\Sigma)$]] in $\\R^3$ con $$\\Sigma=\\begin{pmatrix}1&1&0\\\\1&3&\\sqrt2\\\\0&\\sqrt2&1\\end{pmatrix}$$ Trovare una [[combinazione lineare non banale di $X$ costante q.c.]] Il vettore ha [[densità]]?',
        indizi: ['Tutto si legge da $\\Sigma$: calcola prima il determinante.', 'Costante vuol dire varianza nulla: $a^T\\Sigma a=0$, cioè $a$ nel nucleo di $\\Sigma$.', 'Esiste se e solo se $\\det\\Sigma\\ne0$.'],
        passi: ['$\\det\\Sigma=1\\cdot(3-2)-1\\cdot(1-0)=0$.', 'Nucleo: $a_1+a_2=0$ e $\\sqrt2a_2+a_3=0$, quindi $a=(1,-1,\\sqrt2)$.', '$\\text{Var}(a^TX)=0$ e media $0$.'],
        ris: '$X_1-X_2+\\sqrt2X_3=0$ q.c. Nessuna densità.', trap: 'La formula della densità contiene $\\Sigma^{-1}$: controlla sempre il determinante.' },
      { m: 'lim', titolo: 'Sotto una retta', fonte: 'Roma Tre, 9 gennaio 2014, es. 3', url: R3 + '2013/sol_esame1_cp410_2013.pdf',
        testo: 'Siano $X_i$ [[i.i.d. con media $0$ e varianza $\\sigma^2>0$]]. Per ogni $\\alpha\\in\\R$ calcolare [[$\\lim_nP\\left(\\sum_{i\\le n}X_i\\le\\alpha n\\right)$]].',
        indizi: ['Ipotesi sia della legge dei grandi numeri sia del TLC.', 'Dividi per $n$: la media campionaria contro la soglia $\\alpha$.'],
        passi: ['$\\alpha\\ne0$: la media tende a $0$ in probabilità, quindi il limite è $1$ se $\\alpha>0$ e $0$ se $\\alpha<0$.', '$\\alpha=0$: la legge dei grandi numeri non decide. Dividi per $\\sigma\\sqrt n$: il TLC dà $\\Phi(0)$.'],
        ris: '$0$ se $\\alpha<0$, $\\frac12$ se $\\alpha=0$, $1$ se $\\alpha>0$.', trap: 'Il caso $\\alpha=0$ è il punto dell’esercizio: trattalo a parte.' },
      { m: 'markov', titolo: 'Un punteggio con la moneta', fonte: 'Cambridge, Part IB 2006, Paper 4, 9C', url: CAM,
        testo: 'Si parte da $S_0=0$ e si lancia una moneta equa. Se $S_n$ è dispari si aggiunge $1$ o $0$; se è [[multiplo di $4$]] si aggiunge $4$ o $1$; se è pari ma non multiplo di $4$ si aggiunge $2$ o $1$. Quale [[proporzione di turni, a lungo termine,]] $S_n$ è multiplo di $4$?',
        indizi: ['Conta solo il resto: usa $S_n$ modulo $4$ come stato.', 'Teorema ergodico: la proporzione è $\\pi_0$, la distribuzione invariante.'],
        passi: ['Transizioni, ciascuna con probabilità $\\frac12$: $0\\to0,1$; $1\\to1,2$; $2\\to0,3$; $3\\to3,0$.', '$\\pi_1=\\pi_0$, $\\pi_2=\\frac12\\pi_1$, $\\pi_3=\\pi_2$.', 'Somma $1$: $3\\pi_0=1$. La catena è irriducibile.'],
        ris: '$\\frac13$.', trap: 'Gli stati infiniti spaventano, ma ne bastano quattro.' },
      { m: 'cond', titolo: 'Condizionare al contrario', fonte: 'Padova, 24 aprile 2001, es. 1', url: PDB + '240401B.pdf',
        testo: 'Sia $X$ uniforme su $(0,1)$ e, [[dato $X=x$, sia $Y$ uniforme su $(0,x)$]]. Calcolare [[$E(X\\mid Y)$]].',
        indizi: ['La congiunta è il prodotto: $f(x,y)=\\frac1x$ per $0<y<x<1$.', 'Condiziona nel verso opposto: serve la marginale di $Y$.'],
        passi: ['$f_Y(y)=\\int_y^1\\frac1x\\dd x=-\\ln y$.', '$E(X\\mid Y=y)=\\frac1{-\\ln y}\\int_y^1x\\cdot\\frac1x\\dd x=\\frac{1-y}{-\\ln y}$.'],
        ris: '$E(X\\mid Y)=\\frac{Y-1}{\\ln Y}$.', trap: 'Fissato $y$, $x$ va da $y$ a $1$, non da $0$ a $1$.' },
      { m: 'gauss', titolo: 'Il primo addendo, nota la somma', fonte: 'Padova, 4 luglio 2001, es. 3', url: PDB + '040701B.pdf',
        testo: 'Siano $X_1,\\dots,X_n$ [[indipendenti $N(0,1)$]] e [[$S_n=\\sum X_i$]]. Trovare la [[legge di $X_1$ dato $S_n=s$]].',
        indizi: ['Vettore gaussiano standard.', 'Trasformazione lineare: $(X_1,S_n)$ è congiuntamente normale.', 'Formula del condizionamento gaussiano, senza integrali.'],
        passi: ['$\\text{Var}(X_1)=1$, $\\text{Var}(S_n)=n$, $\\text{Cov}(X_1,S_n)=1$.', 'Media: $\\frac1n s$. Varianza: $1-\\frac1n$.'],
        ris: '$N\\left(\\frac sn,\\frac{n-1}n\\right)$.', trap: 'La varianza non dipende da $s$.' },
      { m: 'bc', titolo: 'Code pesanti', fonte: 'Roma Tre, 3 novembre 2015, es. 4', url: R3 + 'sol_esonero1_cp410_2015.pdf',
        testo: 'Siano $X_n$ [[i.i.d.]] con $F(x)=1-x^{-2}$ per $x>1$, zero altrimenti. Dimostrare che quasi certamente [[$\\liminf X_n=1$]] e [[$\\limsup\\frac{X_n}{\\sqrt n}=+\\infty$]].',
        indizi: ['Eventi indipendenti.', '“$X_n\\le1+\\varepsilon$ infinite volte”.', '“$X_n>t\\sqrt n$ infinite volte”, per ogni $t$.'],
        passi: ['$P(X_n\\le1+\\varepsilon)=1-(1+\\varepsilon)^{-2}>0$ costante: serie divergente.', '$P(X_n>t\\sqrt n)=\\frac1{t^2n}$ per $n$ grande: serie divergente.', 'Secondo lemma, poi $\\varepsilon=\\frac1k$ e $t=k$.'],
        ris: 'Entrambe valgono q.c.', trap: 'Per il limsup infinito devi far crescere $t$ lungo gli interi.' },
      { m: 'lim', titolo: 'Poisson che diventa normale', fonte: 'Roma Tre, 20 gennaio 2016, es. 4', url: R3 + 'sol_esame1_cp410_2015.pdf',
        testo: 'Sia [[$X_\\lambda\\sim\\text{Pois}(\\lambda)$]] e [[$Y_\\lambda=\\frac{X_\\lambda-\\lambda}{\\sqrt\\lambda}$]]. Studiare il [[limite in distribuzione]] per $\\lambda\\to\\infty$.',
        indizi: ['Funzione caratteristica nota: $e^{\\lambda(e^{it}-1)}$.', 'È centrata e divisa per la deviazione standard: profuma di TLC.', 'Teorema di Lévy.'],
        passi: ['$\\varphi_{Y_\\lambda}(t)=\\exp\\left(\\lambda(e^{it/\\sqrt\\lambda}-1)-it\\sqrt\\lambda\\right)$.', 'Taylor: $e^{iu}-1=iu-\\frac{u^2}2+O(u^3)$ con $u=\\frac t{\\sqrt\\lambda}$.', 'L’esponente tende a $-\\frac{t^2}2$.'],
        ris: '$N(0,1)$.', trap: '$\\lambda$ è reale: con la funzione caratteristica non devi passare dagli interi.' },
      { m: 'markov', titolo: 'Quanto ci mette', fonte: 'Cambridge, Part IB 2013, Paper 1, 20H', url: CAM,
        testo: 'Una catena su $\\{a,b,c\\}$ ha [[matrice]] $$P=\\begin{pmatrix}0&\\frac35&\\frac25\\\\ \\frac34&0&\\frac14\\\\ \\frac23&\\frac13&0\\end{pmatrix}$$ Calcolare il [[tempo medio di ritorno in $a$]] e il [[tempo medio per andare da $a$ a $b$]].',
        indizi: ['Tutti gli stati comunicano: una sola invariante.', 'Tempo di ritorno: $\\frac1{\\pi_a}$, senza sistemi.', 'Tempo di arrivo: sistema sul primo passo, $k=1+\\dots$'],
        passi: ['$\\pi P=\\pi$ dà $\\pi=\\frac1{12}(5,4,3)$, quindi il ritorno in $a$ dura in media $\\frac{12}5$.', '$k_a=1+\\frac25k_c$ e $k_c=1+\\frac23k_a$.', '$k_a=\\frac75+\\frac4{15}k_a$.'],
        ris: '$\\frac{12}5$ e $\\frac{21}{11}$.', trap: 'La formula $\\frac1{\\pi}$ vale per il ritorno, non per andare da uno stato a un altro.' },
      { m: 'cond', titolo: 'Una densità da leggere bene', fonte: 'Roma Tre, 20 gennaio 2016, es. 1', url: R3 + 'sol_esame1_cp410_2015.pdf',
        testo: 'Il vettore $(X,Y)$ ha [[densità $\\frac1{\\sqrt{2\\pi}}e^{-x-\\frac12(y-x)^2}$]] per $x\\ge0$, $y\\in\\R$. Trovare la legge di $X$, dire se $X$ e $Y$ sono indipendenti e calcolare [[$E(Y\\mid X)$]].',
        indizi: ['Si spezza in due fattori riconoscibili: $e^{-x}$ e una normale in $y$ centrata in $x$.', 'Se riconosci la condizionata, la media è già scritta.'],
        passi: ['Integra in $y$: il fattore normale dà $1$, quindi $f_X(x)=e^{-x}$.', '$f_{Y\\mid X}(y\\mid x)$ è la densità di $N(x,1)$, che dipende da $x$: non sono indipendenti.', 'La media di $N(x,1)$ è $x$.'],
        ris: '$X\\sim\\text{Exp}(1)$, non indipendenti, $E(Y\\mid X)=X$.', trap: 'Prima di integrare cerca una densità nota nascosta.' },
      { m: 'bc', titolo: 'Dividere per n', fonte: 'Roma Tre, 23 gennaio 2018, es. 3', url: R3 + 'sol_esame1_cp410_2017.pdf',
        testo: 'Siano $Y_n>0$ [[i.i.d.]] Quanto vale [[$\\limsup\\frac{Y_n}n$]] quasi certamente, a seconda che [[$E[Y_1]$ sia finito o infinito]]?',
        indizi: ['Indipendenza per il secondo lemma.', '“$Y_n>sn$ infinite volte”.', '$\\sum P(Y_1>sn)$ converge se e solo se $E[Y_1]<\\infty$.'],
        passi: ['$E[Y_1]=\\int_0^\\infty P(Y_1>t)\\dd t$, da confrontare con la serie.', 'Media finita: primo lemma per ogni $s=\\frac1k$, limsup $0$.', 'Media infinita: secondo lemma per ogni $s=k$, limsup $+\\infty$.'],
        ris: '$0$ se $E[Y_1]<\\infty$, $+\\infty$ altrimenti.', trap: 'Non serve la legge dei grandi numeri: qui c’è un solo termine, non una media.' },
      { m: 'lim', titolo: 'Due passeggiate in gara', fonte: 'MIT, 6.436J, esame finale 2018, es. 3', url: 'https://ocw.mit.edu/courses/6-436j-fundamentals-of-probability-fall-2018/resources/mit6_436jf18_final',
        testo: 'A ogni turno $A$ fa un passo $\\pm2$ e $B$ un passo $\\pm1$, [[equiprobabili e indipendenti]]. Calcolare il [[limite della probabilità che $B$ sia strettamente davanti ad $A$]] dopo $t$ turni.',
        indizi: ['Passi i.i.d. con media $0$.', 'Guarda la differenza $\\sum(B_s-A_s)>0$: è una somma, quindi TLC.'],
        passi: ['$D_s=B_s-A_s$ ha media $0$ e varianza $1+4=5$.', '$P\\left(\\frac{\\sum D_s}{\\sqrt{5t}}>0\\right)\\to1-\\Phi(0)$.'],
        ris: '$\\frac12$.', trap: 'I passi più lunghi di $A$ non lo avvantaggiano. Il pareggio ha probabilità che tende a $0$.' },
      { m: 'markov', titolo: 'Classi e potenze', fonte: 'Cambridge, Part IB 2010, Paper 4, 9E', url: CAM,
        testo: 'Catena su $\\{a,b,c,d\\}$ con $$P=\\begin{pmatrix}\\frac14&\\frac14&\\frac12&0\\\\0&\\frac14&0&\\frac34\\\\ \\frac12&0&\\frac14&\\frac14\\\\0&\\frac12&0&\\frac12\\end{pmatrix}$$ Trovare le [[classi comunicanti]], dire quali sono chiuse e calcolare [[$P(X_n=b\\mid X_0=d)$ per ogni $n$]].',
        indizi: ['Grafo delle frecce.', 'Da $d$ si resta in $\\{b,d\\}$: basta una matrice $2\\times2$.'],
        passi: ['Classi: $\\{a,c\\}$ aperta, $\\{b,d\\}$ chiusa.', 'Sia $p_n=P(X_n=b)$: $p_{n+1}=\\frac14p_n+\\frac12(1-p_n)=\\frac12-\\frac14p_n$.', 'Punto fisso $\\frac25$, quindi $p_n-\\frac25=\\left(-\\frac14\\right)^n\\left(p_0-\\frac25\\right)$ con $p_0=0$.'],
        ris: '$\\frac25\\left(1-\\left(-\\frac14\\right)^n\\right)$.', trap: 'Con due stati basta una ricorrenza: non diagonalizzare una $4\\times4$.' },
      { m: 'lim', titolo: 'Riconoscere la legge', fonte: 'Roma Tre, 23 gennaio 2018, es. 6', url: R3 + 'sol_esame1_cp410_2017.pdf',
        testo: 'La variabile $X$ ha [[funzione caratteristica $\\varphi(t)=\\frac{e^{it}-1}{it}$]]. Calcolare [[$E[X]$ ed $E[\\sqrt X]$]].',
        indizi: ['La funzione caratteristica determina la legge: riscrivila come $\\int_0^1e^{itx}\\dd x$.', 'La radice non si ottiene derivando $\\varphi$: serve la densità.'],
        passi: ['$\\int_0^1e^{itx}\\dd x=\\frac{e^{it}-1}{it}$, quindi $X$ è uniforme su $(0,1)$.', '$E[\\sqrt X]=\\int_0^1\\sqrt x\\dd x$.'],
        ris: '$\\frac12$ e $\\frac23$.', trap: 'Impara a memoria le funzioni caratteristiche delle leggi note.' }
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
        passi: ['Cambiare un numero finito di $X_n$ (che sono finite) non cambia il fatto che il $\\sup$ sia finito.', 'Quindi $\\{Y<\\infty\\}$ è un evento di coda: Kolmogorov.'], ris: '$P(Y<\\infty)\\in\\{0,1\\}$.', trap: '$Y$ **non** è una variabile di coda, perché dipende anche da $X_1$. L’evento $\\{Y<\\infty\\}$ invece sì.' },
      { m: 'mano', titolo: 'Due strisce che si chiudono', fonte: 'Roma Tre, 3 novembre 2015, es. 1', url: R3 + 'sol_esonero1_cp410_2015.pdf',
        testo: 'Su $[0,1]$ con la misura di Lebesgue sia [[$X_k(\\omega)=\\mathbf 1_{[0,1/k]}(\\omega)+\\mathbf 1_{[1-1/k,1]}(\\omega)$]]. Le $X_k$ sono indipendenti? È vero che [[$X_k\\to0$ q.c.]]?',
        indizi: ['Lo stesso $\\omega$ decide tutte le $X_k$: gli eventi sono incastrati.', '$\\sum P(X_k=1)=\\sum\\frac2k$ diverge, ma senza indipendenza non conclude nulla.'],
        passi: ['Se $X_k=0$ allora anche $X_{k+1}=0$: non sono indipendenti.', 'Fissa $\\omega\\in(0,1)$: appena $\\frac1k<\\min(\\omega,1-\\omega)$ si ha $X_k(\\omega)=0$.', '$P((0,1))=1$.'], ris: 'Non indipendenti, e $X_k\\to0$ q.c.', trap: 'La serie diverge eppure la convergenza c’è: è il motivo per cui il secondo lemma chiede l’indipendenza.' }
    ]
  };

  // Scalino 2: la mossa giusta con una densità congiunta
  DATI['p2-dens'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'norm', nome: 'Disegno e integrale', segnale: 'una costante da trovare, o la probabilità di una regione' },
      { id: 'marg', nome: 'Marginali e indipendenza', segnale: 'la legge di una sola componente, o “sono indipendenti?”' },
      { id: 'cdf', nome: 'Ripartizione, poi derivo', segnale: 'la legge di **una sola** funzione che non è una somma' },
      { id: 'somma', nome: 'Integrale lungo la somma', segnale: 'la legge di $X+Y$' },
      { id: 'jac', nome: 'Inversa e jacobiano', segnale: 'la legge congiunta di **due** nuove variabili' },
      { id: 'geo', nome: 'Aree o simmetria', segnale: 'densità costante, oppure variabili che si possono scambiare' }
    ],
    tracce: [
      { m: 'norm', titolo: 'La costante della striscia', fonte: 'Padova, 22 febbraio 2013, es. 1', url: PD + '220213.pdf',
        testo: 'Il vettore $(X,Y)$ ha densità $f(x,y)=c\\,e^{-x}$ per [[$x\\ge0$ e $x\\le y\\le x+1$]]. [[Determinare la costante $c$]].',
        indizi: ['È una striscia obliqua: in verticale è sempre alta $1$.', 'Una sola condizione: l’integrale totale vale $1$.'],
        passi: ['Integra prima in $y$: $\\int_x^{x+1}c\\,e^{-x}\\dd y=c\\,e^{-x}$.', 'Poi in $x$: $\\int_0^\\infty c\\,e^{-x}\\dd x=c$.'], ris: '$c=1$.', trap: 'Se integri prima in $x$ gli estremi cambiano a $y=1$ e i casi diventano due. L’ordine giusto li evita.' },
      { m: 'jac', titolo: 'Prodotto ed esponenziale', fonte: 'Padova, 8 luglio 2013, es. 3b', url: PD + '080713.pdf',
        testo: 'Il vettore $(X,Y)$ ha densità $f(x,y)=2x\\,e^y$ per $y>0$ e $0\\le x\\le e^{-y}$. Determinare la [[densità congiunta di $(Xe^{-Y},\\,Xe^Y)$]].',
        indizi: ['Due variabili nuove da due vecchie: è un cambio di variabile nel piano.'],
        passi: ['Con $w=xe^{-y}$ e $z=xe^y$: $x=\\sqrt{wz}$, $e^y=\\sqrt{z/w}$.', 'Il determinante della mappa diretta è $2x$, quindi il fattore è $\\frac1{2x}$.', '$y>0$ diventa $w<z$, e $x\\le e^{-y}$ diventa $z\\le1$.'], ris: '$f(w,z)=\\sqrt{\\frac zw}$ per $0<w<z<1$.', trap: 'Senza riscrivere il dominio la densità è incompleta. Controlla che l’integrale faccia $1$.' },
      { m: 'marg', titolo: 'Un triangolo e un logaritmo', fonte: 'Padova, 12 giugno 2001, es. 2 (primo passo)', url: PDB + 'probB120601.pdf',
        testo: 'Sia $T$ il [[triangolo di vertici $(0,0)$, $(0,1)$, $(1,1)$]] e $f(x,y)=-4\\ln(y)$ su $T$. Trovare la [[densità di $X$ e quella di $Y$]].',
        indizi: ['È la zona $0<x<y<1$: gli estremi di una variabile dipendono dall’altra.', 'Marginale: integra nell’altra variabile, lungo la sezione del dominio.'],
        passi: ['Fissato $y$, $x$ va da $0$ a $y$: $f_Y(y)=-4y\\ln y$.', 'Fissato $x$, $y$ va da $x$ a $1$: $f_X(x)=-4\\int_x^1\\ln y\\dd y$.', 'Primitiva di $\\ln y$: $y\\ln y-y$.'], ris: '$f_Y(y)=-4y\\ln y$ e $f_X(x)=4(1-x+x\\ln x)$ su $(0,1)$.', trap: 'La densità non dipende da $x$, ma $X$ e $Y$ sono dipendenti: il dominio è un triangolo.' },
      { m: 'geo', titolo: 'Bersaglio dentro il disco', fonte: 'Roma Tre, 6 giugno 2014, es. 2', url: R3 + '2013/sol_esame3_cp410_2013.pdf',
        testo: 'Un punto è scelto con legge [[uniforme sul disco]] di raggio $1$. Calcolare la probabilità che [[disti dal centro al più $\\frac1n$]].',
        indizi: ['Densità costante: la probabilità è un rapporto di aree.', 'La regione è un disco più piccolo, di raggio $\\frac1n$.'],
        passi: ['Area piccola: $\\frac\\pi{n^2}$. Area totale: $\\pi$.', 'Dividi.'], ris: '$\\frac1{n^2}$.', trap: 'Nel testo originale serve per Borel–Cantelli: $\\sum\\frac1{n^2}$ converge.' },
      { m: 'cdf', titolo: 'La tangente di un angolo', fonte: 'Roma Tre, 7 febbraio 2017, es. 1', url: R3 + 'sol_esame2_cp410_2016.pdf',
        testo: 'L’angolo $\\omega$ è [[uniforme su $\\left(-\\frac\\pi2,\\frac\\pi2\\right)$]]. Trovare la [[densità di $X=\\tan\\omega$]].',
        indizi: ['La legge di partenza è la più semplice: le probabilità sono lunghezze divise per $\\pi$.', 'Una sola funzione, crescente: scrivi $P(X\\le x)$ e deriva.'],
        passi: ['$P(\\tan\\omega\\le x)=P(\\omega\\le\\arctan x)=\\frac1\\pi\\left(\\arctan x+\\frac\\pi2\\right)$.', 'Deriva in $x$.'], ris: '$f_X(x)=\\frac1{\\pi(1+x^2)}$: è la Cauchy.', trap: 'La disuguaglianza non cambia verso solo perché la tangente è crescente su quell’intervallo.' },
      { m: 'marg', titolo: 'Un prodotto già scritto', fonte: 'Roma Tre, 28 giugno 2017, es. 1', url: R3 + 'sol_esame3_cp410_2016.pdf',
        testo: 'Su $[0,\\infty)^2$ una probabilità soddisfa [[$P([0,t)\\times[0,s))=(1-e^{-t})(1-e^{-2s})$]]. Le coordinate $X$ e $Y$ sono [[indipendenti]]?',
        indizi: ['È la ripartizione congiunta, e si fattorizza in una parte con $t$ e una con $s$.', 'Basta la fattorizzazione della ripartizione: niente integrali.'],
        passi: ['$s\\to\\infty$: $P(X<t)=1-e^{-t}$. $t\\to\\infty$: $P(Y<s)=1-e^{-2s}$.', 'La congiunta è il prodotto delle marginali per ogni $t,s\\ge0$.'], ris: 'Sì: $X\\sim\\text{Exp}(1)$ e $Y\\sim\\text{Exp}(2)$, indipendenti.', trap: 'Basta controllare i rettangoli, perché sono un π-sistema che genera i boreliani: scrivilo.' },
      { m: 'somma', titolo: 'Somma sul quadrato', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Il vettore $(X,Y)$ ha densità $\\frac65(1-x+y^2)$ sul [[quadrato $(0,1)^2$]]. Trovare la [[densità di $T=X+Y$]].',
        indizi: ['La retta $x+y=t$ esce dal quadrato in modi diversi prima e dopo $t=1$.', 'Una somma: $f_T(t)=\\int f(t-v,v)\\dd v$.'],
        passi: ['Estremi: $\\max(0,t-1)<v<\\min(1,t)$.', 'Due casi: $0<t\\le1$ e $1<t<2$.', 'Controlla che in $t=1$ i due pezzi coincidano.'], ris: '$\\frac65\\left(t-\\frac{t^2}2+\\frac{t^3}3\\right)$ per $t\\le1$ e $\\frac65\\left(\\frac83-3t+\\frac{3t^2}2-\\frac{t^3}3\\right)$ per $t>1$.', trap: 'Qui $X$ e $Y$ non sono indipendenti: non puoi moltiplicare le marginali.' },
      { m: 'cdf', titolo: 'Il rapporto non vede la scala', fonte: 'Slide di De Santis, lezione 6',
        testo: 'Siano $X,Y$ [[i.i.d. $\\text{Exp}(\\lambda)$]]. Trovare la legge di [[$T=\\frac XY$]].',
        indizi: ['La congiunta è il prodotto, sul quadrante positivo.', 'Una sola funzione: $\\{X\\le tY\\}$ è una regione sotto una retta.'],
        passi: ['$P(X\\le tY)=\\int_0^\\infty\\lambda e^{-\\lambda y}(1-e^{-\\lambda ty})\\dd y$.', 'Il risultato è $1-\\frac1{1+t}$.', 'Deriva.'], ris: '$f_T(t)=\\frac1{(1+t)^2}$ per $t>0$.', trap: 'Se $\\lambda$ resta nel risultato c’è un errore: un rapporto non cambia se cambi unità di misura.' },
      { m: 'marg', titolo: 'Normale attorno a un esponenziale', fonte: 'Roma Tre, 20 gennaio 2016, es. 1', url: R3 + 'sol_esame1_cp410_2015.pdf',
        testo: 'La densità di $(X,Y)$ è $\\frac1{\\sqrt{2\\pi}}e^{-x-\\frac12(y-x)^2}$ per $x\\ge0$ e $y\\in\\R$. Trovare la [[densità di $X$]]. $X$ e $Y$ sono [[indipendenti]]?',
        indizi: ['Integra in $y$: riconosci una normale di media $x$ e varianza $1$.', 'Il dominio qui è un prodotto, ma il termine $(y-x)^2$ mescola le variabili.'],
        passi: ['$\\int_{\\R}\\frac1{\\sqrt{2\\pi}}e^{-(y-x)^2/2}\\dd y=1$, quindi $f_X(x)=e^{-x}$.', 'La densità di $Y$ dato $X=x$ è $N(x,1)$: dipende da $x$.'], ris: '$X\\sim\\text{Exp}(1)$, e non sono indipendenti.', trap: 'Non calcolare l’integrale gaussiano: riconoscilo.' },
      { m: 'norm', titolo: 'Densità su un triangolo', fonte: 'Densità da Padova, eserciziario Dai Pra, es. 1.7; domanda adattata', url: PDB + 'eserciziprobB.pdf',
        testo: 'Sia $f(x,y)=3(x+y)$ per [[$x,y>0$ e $x+y<1$]]. Calcolare [[$P\\left(X>\\frac12\\right)$]].',
        indizi: ['Triangolo: fissato $x$, $y$ va da $0$ a $1-x$.', 'La probabilità di una regione è l’integrale doppio su quella regione.'],
        passi: ['In $y$: $\\int_0^{1-x}3(x+y)\\dd y=\\frac32(1-x^2)$.', 'In $x$: $\\int_{1/2}^1\\frac32(1-x^2)\\dd x$.'], ris: '$\\frac5{16}$.', trap: 'La densità non è costante: qui il rapporto delle aree, che darebbe $\\frac14$, è sbagliato.' },
      { m: 'jac', titolo: 'Totale e proporzione', fonte: 'Esercizio classico',
        testo: 'Siano $X,Y$ i.i.d. $\\text{Exp}(\\lambda)$. Dimostrare che [[$U=X+Y$ e $V=\\frac X{X+Y}$ sono indipendenti]].',
        indizi: ['Per l’indipendenza serve la legge **congiunta** di $(U,V)$: due variabili nuove.'],
        passi: ['Inversa: $x=uv$, $y=u(1-v)$, con determinante $u$ in valore assoluto.', '$f(u,v)=\\lambda^2u\\,e^{-\\lambda u}$ per $u>0$ e $0<v<1$.', 'È un prodotto su un rettangolo.'], ris: 'Indipendenti: $U\\sim\\text{Gamma}(2,\\lambda)$ e $V$ uniforme su $(0,1)$.', trap: 'Trovare le due leggi separate non basta per l’indipendenza.' },
      { m: 'somma', titolo: 'La media data la somma', fonte: 'Padova, eserciziario Dai Pra, es. 1.2', url: PDB + 'eserciziprobB.pdf',
        testo: 'Il vettore $(X,Y)$ ha densità $f(x,y)$. Mostrare che $E(X\\mid$ [[$X+Y=z$]]$)=\\frac{\\int x\\,f(x,z-x)\\dd x}{\\int f(x,z-x)\\dd x}$.',
        indizi: ['Serve la densità della somma: è il denominatore.'],
        passi: ['Cambia variabile $(x,z)=(x,x+y)$: jacobiano $1$, densità $f(x,z-x)$.', 'La marginale di $Z=X+Y$ è $\\int f(x,z-x)\\dd x$.', 'Densità condizionata: rapporto delle due. Poi la media.'], ris: 'La formula richiesta, dove il denominatore è positivo.', trap: 'Non serve l’indipendenza di $X$ e $Y$.' },
      { m: 'geo', titolo: 'Chi è il più grande', fonte: 'Esercizio classico',
        testo: 'Siano $X,Y,Z$ [[i.i.d. con una densità]] qualsiasi. Calcolare [[$P(X>Y$ e $X>Z)$]].',
        indizi: ['Scambiabili, e i pareggi hanno probabilità $0$.', 'Chiede solo l’ordine: la densità non conta.'],
        passi: ['Uno dei tre è il più grande, quasi certamente.', 'Per simmetria le tre probabilità sono uguali e la loro somma è $1$.'], ris: '$\\frac13$.', trap: 'La densità serve per escludere i pareggi: con leggi discrete il risultato cambia.' }
    ]
  };

  // Scalino 3: la mossa giusta con un valore atteso condizionato
  DATI['p2-cond'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'legge', nome: 'Legge condizionata', segnale: 'una congiunta da cui ricavare la legge di una variabile, dato il valore dell’altra' },
      { id: 'gelo', nome: 'Congelo la parte nota', segnale: 'una funzione di una parte nota e di una parte nuova **indipendente**' },
      { id: 'piani', nome: 'Media e varianza totali', segnale: '“dato $Y=y$, $X$ ha legge…” e la domanda è un numero: $E[X]$ o $\\text{Var}(X)$' },
      { id: 'simm', nome: 'Simmetria', segnale: 'variabili i.i.d. e si condiziona alla loro somma' },
      { id: 'prop', nome: 'Proprietà: porto fuori, torre', segnale: 'nessuna legge esplicita, solo $E[\\,\\cdot\\mid\\mathcal G]$ da manipolare' },
      { id: 'def', nome: 'Verifica con la definizione', segnale: 'c’è un candidato, o due σ-algebre da confrontare' }
    ],
    tracce: [
      { m: 'legge', titolo: 'Sotto una curva', fonte: 'Padova, 8 luglio 2013, es. 3a', url: PD + '080713.pdf',
        testo: 'Il vettore $(X,Y)$ ha [[densità $2x\\,e^y$ per $y>0$ e $0\\le x\\le e^{-y}$]]. Calcolare [[$E(Y\\mid X)$]].',
        indizi: ['C’è la congiunta: marginale, rapporto, media.', 'Si conosce $X$: il dominio va riletto per $x$ fissato, cioè $0<y<-\\ln x$.'],
        passi: ['$f_X(x)=2x\\int_0^{-\\ln x}e^y\\dd y=2(1-x)$.', '$f(y\\mid x)=\\frac{x\\,e^y}{1-x}$.', 'Media per parti.'], ris: '$E(Y\\mid X)=\\frac{X-\\ln X-1}{1-X}$.', trap: 'La marginale di $X$ si trova integrando in $y$, non in $x$.' },
      { m: 'gelo', titolo: 'Una nuova uniforme', fonte: 'Padova, 22 febbraio 2013, es. 3b', url: PD + '220213.pdf',
        testo: '$X_n\\in(0,1)$ è funzione di $U_1,\\dots,U_n$, e [[$U_{n+1}$ è uniforme su $(0,1)$ e indipendente da loro]]. Calcolare [[$P(U_{n+1}\\le X_n\\mid U_1,\\dots,U_n)$]].',
        indizi: ['Una parte nota, $X_n$, e una nuova indipendente, $U_{n+1}$.', 'È il valore atteso condizionato di un’indicatrice.'],
        passi: ['Congela $X_n=x$: $P(U_{n+1}\\le x)=x$.', 'Rimetti $X_n$ al posto di $x$.'], ris: '$X_n$.', trap: 'Cita l’indipendenza: senza quella non puoi congelare.' },
      { m: 'simm', titolo: 'Due monete e il totale', fonte: 'Roma Tre, 3 febbraio 2015, es. 1c', url: R3 + 'sol_esame2_cp410_2014.pdf',
        testo: 'Le variabili $Y$ e $Z$ sono [[indipendenti, entrambe $\\text{Be}\\left(\\frac12\\right)$]]. Descrivere [[$E[Y\\mid Y+Z]$]].',
        indizi: ['Stessa legge e indipendenti: si possono scambiare.', 'La somma non cambia se scambi $Y$ e $Z$.'],
        passi: ['Per simmetria $E[Y\\mid Y+Z]=E[Z\\mid Y+Z]$.', 'La somma delle due è $E[Y+Z\\mid Y+Z]=Y+Z$.'], ris: '$\\frac{Y+Z}2$.', trap: 'Controllo rapido: somma $2$ dà $1$, somma $0$ dà $0$, somma $1$ dà $\\frac12$.' },
      { m: 'def', titolo: 'Cambiare nome all’informazione', fonte: 'Padova, 8 luglio 2013, es. 1', url: PD + '080713.pdf',
        testo: 'Sia $X\\in L^1$, $Y$ a valori in $\\R^n$ e $\\varphi:\\R^n\\to\\R^n$ un [[diffeomorfismo]]. È sempre vero che [[$E[X\\mid Y]=E[X\\mid\\varphi(Y)]$]]?',
        indizi: ['Quello che conta è che $\\varphi$ sia invertibile, con inversa misurabile.', 'Nessuna legge è data: confronta le σ-algebre.'],
        passi: ['$\\varphi(Y)$ è funzione di $Y$: $\\sigma(\\varphi(Y))\\subseteq\\sigma(Y)$.', '$Y=\\varphi^{-1}(\\varphi(Y))$: vale anche l’inclusione opposta.', 'Il valore atteso condizionato dipende solo dalla σ-algebra.'], ris: 'Sì, sempre.', trap: 'Con una $\\varphi$ non iniettiva è falso: $Y^2$ non dice il segno di $Y$.' },
      { m: 'prop', titolo: 'Il noto esce', fonte: 'Padova, eserciziario Dai Pra, es. 1.8', url: PDB + 'eserciziprobBs.pdf',
        testo: 'Per la densità $8xy$ su $0\\le x\\le y\\le1$ si trova $E(Y\\mid X)=\\frac{2(1-X^3)}{3(1-X^2)}$. Quanto vale [[$E(XY\\mid X)$]]?',
        indizi: ['Il fattore $X$ è già noto: esce dal valore atteso.'],
        passi: ['$E(XY\\mid X)=X\\,E(Y\\mid X)$.'], ris: '$\\frac{2X(1-X^3)}{3(1-X^2)}$.', trap: 'Non rifare l’integrale: basta una riga.' },
      { m: 'legge', titolo: 'Ritrovare il parametro', fonte: 'Padova, esercizi per il primo compitino, es. 0.1', url: PDB + 'es1comp.pdf',
        testo: 'Sia $\\Lambda\\sim\\text{Exp}(1)$ e, [[dato $\\Lambda=\\lambda$, sia $X\\sim\\text{Exp}(\\lambda)$]]. Calcolare [[$E(\\Lambda^2\\mid X)$]].',
        indizi: ['Moltiplicando ottieni la congiunta.', 'La domanda condiziona al contrario: serve la legge di $\\Lambda$ dato $X$.'],
        passi: ['Congiunta: $\\lambda e^{-\\lambda(x+1)}$, e $f_X(x)=\\frac1{(x+1)^2}$.', 'Dato $X=x$: $\\Lambda\\sim\\text{Gamma}(2,x+1)$.', 'Momento secondo della Gamma: $\\frac{2\\cdot3}{(x+1)^2}$.'], ris: '$\\frac6{(X+1)^2}$.', trap: 'Riconosci la Gamma: eviti tre integrazioni per parti.' },
      { m: 'piani', titolo: 'Un Poisson con parametro casuale', fonte: 'Slide di De Santis, lezione 9',
        testo: 'Sia $Y\\sim\\text{Exp}(\\lambda)$ e, [[dato $Y=y$, sia $X\\sim\\text{Pois}(y)$]]. Calcolare [[$\\text{Var}(X)$]].',
        indizi: ['Modello a due piani.', 'Un numero, non una variabile: varianza totale.'],
        passi: ['$E[X\\mid Y]=Y$ e $\\text{Var}(X\\mid Y)=Y$.', '$\\text{Var}(X)=E[Y]+\\text{Var}(Y)$.'], ris: '$\\frac1\\lambda+\\frac1{\\lambda^2}$.', trap: 'La sola media delle varianze non basta: manca la varianza delle medie.' },
      { m: 'prop', titolo: 'Errore e previsione', fonte: 'Roma Tre, 22 dicembre 2015, es. 1', url: R3 + 'sol_esonero2_cp410_2015.pdf',
        testo: 'Sia $X\\in L^2$ con $E[X]=0$, $Z=E[X\\mid\\mathcal G]$ e $Y=X-Z$. Mostrare che [[$Y$ e $Z$ sono ortogonali]] e calcolare [[$E[Y^2+Z^2-X^2]$]].',
        indizi: ['Ortogonali in $L^2$ vuol dire $E[YZ]=0$.', 'È il teorema di Pitagora: $X=Y+Z$.'],
        passi: ['$Z$ è $\\mathcal G$-misurabile: $E[XZ]=E[Z\\,E[X\\mid\\mathcal G]]=E[Z^2]$.', 'Quindi $E[YZ]=E[XZ]-E[Z^2]=0$.', '$E[X^2]=E[Y^2]+2E[YZ]+E[Z^2]$.'], ris: '$E[YZ]=0$ e il valore richiesto è $0$.', trap: 'Prima condiziona a $\\mathcal G$, poi porta fuori $Z$: scrivi i due passaggi.' },
      { m: 'legge', titolo: 'Somma di geometriche', fonte: 'Padova, 4 settembre 2001, es. 1', url: PDB + '040901solB.pdf',
        testo: 'Siano $X,Y\\sim\\text{Ge}(p)$ indipendenti, a valori in $\\{0,1,\\dots\\}$, e $S=X+Y$. Determinare la [[legge di $X$ condizionata a $S=n$]].',
        indizi: ['Chiede tutta la legge, non solo la media: la simmetria non basta.'],
        passi: ['$P(X=k)P(Y=n-k)=p^2(1-p)^n$: non dipende da $k$.', '$P(S=n)=(n+1)p^2(1-p)^n$.', 'Dividi.'], ris: 'Uniforme su $\\{0,1,\\dots,n\\}$.', trap: 'La media è $\\frac n2$, come dice la simmetria. Ma la simmetria non dice che la legge è uniforme.' },
      { m: 'prop', titolo: 'Media e quadrato', fonte: 'Padova, eserciziario Dai Pra, es. 1.3', url: PDB + 'eserciziprobB.pdf',
        testo: 'Sia $Y\\in L^2$ con [[$E(Y\\mid\\mathcal G)=X$ ed $E(Y^2\\mid\\mathcal G)=X^2$]]. Mostrare che [[$X=Y$ q.c.]]',
        indizi: ['La varianza condizionata è nulla.', 'Per un’uguaglianza q.c. basta $E[(X-Y)^2]=0$.'],
        passi: ['$X$ è $\\mathcal G$-misurabile: $E[XY]=E[X\\,E(Y\\mid\\mathcal G)]=E[X^2]$.', '$E[Y^2]=E[X^2]$, prendendo la media.', '$E[(X-Y)^2]=E[X^2]-2E[X^2]+E[X^2]=0$.'], ris: '$X=Y$ quasi certamente.', trap: 'Una variabile non negativa con media nulla è nulla q.c.: citalo.' },
      { m: 'legge', titolo: 'Media su un triangolo', fonte: 'Padova, eserciziario Dai Pra, es. 1.7', url: PDB + 'eserciziprobB.pdf',
        testo: 'Il vettore $(X,Y)$ ha densità [[$3(x+y)$ per $x,y>0$ e $x+y<1$]]. Calcolare [[$E(Y\\mid X)$]].',
        indizi: ['Per $x$ fissato, $y$ va da $0$ a $1-x$.', 'Densità non costante: la risposta non è il punto medio.'],
        passi: ['$f_X(x)=\\frac32(1-x^2)$.', '$\\int_0^{1-x}3y(x+y)\\dd y=\\frac{(1-x)^2(2+x)}2$.', 'Dividi e semplifica un fattore $1-x$.'], ris: '$\\frac{(1-X)(2+X)}{3(1+X)}$.', trap: 'La soluzione stampata ha $(2-x)$ al posto di $(2+x)$. In $x=\\frac12$ darebbe $\\frac16$, meno del punto medio $\\frac14$, ma la densità cresce con $y$.' },
      { m: 'gelo', titolo: 'Una soglia nota', fonte: 'Esercizio classico',
        testo: 'Siano $X$ e $Y$ [[indipendenti]], con ripartizione $F_X$. Calcolare [[$P(X+Y\\le t\\mid Y)$]].',
        indizi: ['Autorizza il congelamento.', 'Conosci $Y$: la soglia per $X$ diventa $t-Y$.'],
        passi: ['Per $y$ fissato: $P(X\\le t-y)=F_X(t-y)$.', 'Rimetti $Y$.'], ris: '$F_X(t-Y)$.', trap: 'Prendendo la media ritrovi la formula di convoluzione.' },
      { m: 'piani', titolo: 'Clienti e spesa', fonte: 'Esercizio classico',
        testo: 'In un giorno entrano $N\\sim\\text{Pois}(\\lambda)$ clienti, ciascuno spende $X_i$, [[i.i.d. e indipendenti da $N$]], con media $\\mu$ e varianza $\\sigma^2$. Calcolare [[media e varianza dell’incasso]].',
        indizi: ['Dato $N=n$, è una somma di $n$ addendi.', 'Due numeri: media totale e varianza totale.'],
        passi: ['$E[S\\mid N]=N\\mu$ e $\\text{Var}(S\\mid N)=N\\sigma^2$.', '$E[S]=\\lambda\\mu$.', '$\\text{Var}(S)=\\lambda\\sigma^2+\\lambda\\mu^2$.'], ris: '$\\lambda\\mu$ e $\\lambda(\\sigma^2+\\mu^2)$.', trap: 'Dimenticare $\\text{Var}(N\\mu)$: anche il numero di clienti è casuale.' },
      { m: 'def', titolo: 'Orologio fermato a t', fonte: 'Padova, eserciziario Dai Pra, es. 1.5', url: PDB + 'eserciziprobBs.pdf',
        testo: 'Sia $S\\sim\\text{Exp}(1)$ e $S_t=\\min(S,t)$. Calcolare [[$E(S\\mid S_t)$]].',
        indizi: ['$S_t$ non ha una densità, perché vale $t$ con probabilità $e^{-t}$: indovina il candidato e verificalo.'],
        passi: ['Se $S_t<t$ conosci $S$. Se $S_t=t$ l’assenza di memoria dà $t+1$.', 'Candidato: $Z=S_t\\mathbf 1_{\\{S_t<t\\}}+(t+1)\\mathbf 1_{\\{S_t=t\\}}$.', 'Controlla $E[Z;S_t\\le s]=E[S;S_t\\le s]$ per ogni $s$.'], ris: '$S_t\\mathbf 1_{\\{S_t<t\\}}+(t+1)\\mathbf 1_{\\{S_t=t\\}}$.', trap: 'Intuizione e verifica sono due cose: all’esame servono entrambe.' }
    ]
  };

  // Scalino 4: la mossa giusta con un vettore gaussiano
  DATI['p2-gauss'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'aff', nome: 'Trasformazione lineare', segnale: 'la legge di combinazioni lineari di un vettore normale' },
      { id: 'ind', nome: 'Covarianza nulla', segnale: '“sono indipendenti?” oppure “per quale $\\alpha$ sono indipendenti?”' },
      { id: 'cond', nome: 'Condizionamento gaussiano', segnale: '“dato $X_2=x$”, con un vettore normale' },
      { id: 'deg', nome: 'Nucleo di Σ', segnale: 'una relazione lineare q.c., oppure la domanda “ha densità?”' },
      { id: 'cong', nome: 'È congiuntamente normale?', segnale: 'due variabili normali costruite a mano, non linearmente' },
      { id: 'chi', nome: 'Proiezioni e chi quadro', segnale: 'somme di **quadrati** di normali, media e varianza campionarie' }
    ],
    tracce: [
      { m: 'aff', titolo: 'Senza eseguire calcoli', fonte: 'Padova, eserciziario Dai Pra, es. 1.10b', url: PDB + 'eserciziprobB.pdf',
        testo: 'Sia $(X,Y)$ [[gaussiano]] con medie $0$, $\\text{Var}(X)=1$, $\\text{Var}(Y)=4$, $\\text{Cov}(X,Y)=1$. Determinare, senza eseguire calcoli, la [[densità di $X+Y$]].',
        indizi: ['Congiuntamente normale: le combinazioni lineari sono normali.', 'Bastano media e varianza della somma.'],
        passi: ['Media $0$.', 'Varianza $1+4+2\\cdot1=7$.'], ris: '$X+Y\\sim N(0,7)$.', trap: 'Non dimenticare il doppio della covarianza: $1+4=5$ è l’errore tipico.' },
      { m: 'ind', titolo: 'Scegli alfa', fonte: 'Padova, eserciziario Dai Pra, es. 1.10c', url: PDB + 'eserciziprobB.pdf',
        testo: 'Con lo stesso vettore gaussiano, $\\text{Var}(X)=1$ e $\\text{Cov}(X,Y)=1$, trovare $\\alpha$ per cui [[$\\alpha X+Y$ è indipendente da $X$]].',
        indizi: ['Vettore normale: indipendenza e covarianza nulla sono la stessa cosa.'],
        passi: ['$(\\alpha X+Y,X)$ è congiuntamente normale.', '$\\text{Cov}(\\alpha X+Y,X)=\\alpha+1$.'], ris: '$\\alpha=-1$.', trap: 'La prima riga va scritta: senza, la covarianza nulla non basta.' },
      { m: 'deg', titolo: 'La terza è di troppo', fonte: 'Padova, esercizi per il primo compitino, es. 0.4c', url: PDB + 'es1comp.pdf',
        testo: 'Sia $X\\sim N(0,\\Sigma)$ in $\\R^3$ con $$\\Sigma=\\begin{pmatrix}2&0&2\\\\0&1&1\\\\2&1&3\\end{pmatrix}$$ Trovare $a_1,a_2$ tali che [[$X_3=a_1X_1+a_2X_2$ q.c.]]',
        indizi: ['Una relazione lineare quasi certa: varianza nulla, cioè un vettore nel nucleo di $\\Sigma$.'],
        passi: ['Cerca $(a_1,a_2,-1)$ con $\\Sigma a=0$.', 'Prima riga: $2a_1-2=0$. Seconda: $a_2-1=0$.', 'Controlla la terza: $2+1-3=0$.'], ris: '$X_3=X_1+X_2$ q.c.', trap: 'Non servono gli autovalori: basta il nucleo.' },
      { m: 'cond', titolo: 'Due componenti, nota la terza', fonte: 'Slide di De Santis, lezione 15',
        testo: 'Sia $X\\sim N(0,V)$ con $$V=\\begin{pmatrix}2&1&1\\\\1&3&2\\\\1&2&4\\end{pmatrix}$$ Determinare la [[legge di $(X_1,X_2)$ dato $X_3=2$]].',
        indizi: ['Condizionamento di un vettore normale: media lineare, covarianza che non dipende dal valore osservato.'],
        passi: ['$v=\\text{Cov}\\big((X_1,X_2),X_3\\big)=(1,2)^T$ e $\\sigma_3^2=4$.', 'Media: $\\frac24v=\\left(\\frac12,1\\right)^T$.', 'Covarianza: $\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}-\\frac14vv^T$.'], ris: 'Normale con media $\\left(\\frac12,1\\right)^T$ e covarianza $\\begin{pmatrix}\\frac74&\\frac12\\\\\\frac12&2\\end{pmatrix}$.', trap: '$vv^T$ è una matrice $2\\times2$, non un numero.' },
      { m: 'cong', titolo: 'Una moneta davanti', fonte: 'Controesempio classico',
        testo: 'Sia $X\\sim N(0,1)$ e sia [[$\\varepsilon=\\pm1$]] equiprobabile e indipendente da $X$. Posto $Y=\\varepsilon X$, le variabili $X$ e $Y$ sono scorrelate. Sono [[indipendenti]]?',
        indizi: ['$Y$ non è lineare in $X$: il coefficiente è casuale.', 'Scorrelate e normali non basta: serve **congiuntamente** normali.'],
        passi: ['$\\text{Cov}(X,Y)=E[\\varepsilon]E[X^2]=0$ e $Y\\sim N(0,1)$.', 'Ma $|X|=|Y|$ sempre.', '$P(X+Y=0)=\\frac12$: $X+Y$ non è normale.'], ris: 'No, e il vettore $(X,Y)$ non è normale.', trap: 'È il controesempio da sapere: spiega perché la parola “congiuntamente” conta.' },
      { m: 'chi', titolo: 'Media e varianza non si parlano', fonte: 'Padova, eserciziario Dai Pra, es. 1.16c', url: PDB + 'eserciziprobB.pdf',
        testo: 'Siano $X_1,\\dots,X_n$ i.i.d. $N(0,1)$. Mostrare che $\\bar X_n$ e [[$S_n^2=\\frac1{n-1}\\sum(X_i-\\bar X_n)^2$]] sono indipendenti e che [[$(n-1)S_n^2\\sim\\chi^2(n-1)$]].',
        indizi: ['Somma di quadrati degli scarti: è la norma di una proiezione.', 'I gradi di libertà sono la dimensione del sottospazio.'],
        passi: ['$P$ = proiezione sulla retta di $(1,\\dots,1)$: $PX=(\\bar X_n,\\dots,\\bar X_n)$.', '$(I-P)X$ è il vettore degli scarti, in dimensione $n-1$.', 'Cochran: $PX$ e $(I-P)X$ sono indipendenti, con norme al quadrato chi quadro.'], ris: 'Indipendenti, con $n-1$ gradi di libertà.', trap: 'Sono $n-1$ e non $n$, perché la somma degli scarti è sempre $0$.' },
      { m: 'aff', titolo: 'Rendere standard un vettore', fonte: 'Padova, eserciziario Dai Pra, es. 1.12c', url: PDB + 'eserciziprobB.pdf',
        testo: 'Sia $X\\sim N(0,\\Sigma)$ con $\\Sigma$ [[non degenere]]. Trovare una matrice $C$ tale che [[$CX\\sim N(0,I)$]].',
        indizi: ['Gli autovalori sono tutti positivi: puoi dividere per le loro radici.', 'Vuoi $C\\Sigma C^T=I$.'],
        passi: ['Teorema spettrale: $O\\Sigma O^T=\\Lambda$, con $O$ ortogonale e gli autovettori nelle righe.', '$OX\\sim N(0,\\Lambda)$: componenti già indipendenti.', 'Dividi ogni componente per $\\sqrt{\\lambda_i}$.'], ris: '$C=\\Lambda^{-1/2}O$. Va bene anche $\\Sigma^{-1/2}$.', trap: '$C$ non è unica: moltiplicarla a sinistra per una matrice ortogonale dà un’altra soluzione.' },
      { m: 'cond', titolo: 'Una parte del totale', fonte: 'Padova, 4 luglio 2001, es. 3', url: PDB + '040701B.pdf',
        testo: 'Siano $X_1,\\dots,X_n$ [[indipendenti $N(0,1)$]] e $S_n$ la loro somma. Trovare la [[legge di $X_1$ dato $S_n=s$]].',
        indizi: ['Normali **e** indipendenti: il vettore è congiuntamente normale.', 'Condizionamento: serve $\\text{Cov}(X_1,S_n)=1$.'],
        passi: ['$X_1-\\frac{S_n}n$ è indipendente da $S_n$.', 'Ha varianza $1-\\frac1n$.', 'Aggiungi $\\frac sn$.'], ris: '$N\\left(\\frac sn,1-\\frac1n\\right)$.', trap: 'La simmetria dà subito la media $\\frac sn$, ma non la legge.' },
      { m: 'ind', titolo: 'Somma e differenza', fonte: 'Esercizio classico',
        testo: 'Sia $(X,Y)$ un [[vettore normale]] qualsiasi. Quando $X+Y$ e $X-Y$ sono [[indipendenti]]?',
        indizi: ['Congiuntamente normale, e le due nuove variabili sono lineari.', 'Covarianza nulla.'],
        passi: ['$\\text{Cov}(X+Y,X-Y)=\\text{Var}(X)-\\text{Var}(Y)$.', 'I termini misti si cancellano.'], ris: 'Se e solo se $\\text{Var}(X)=\\text{Var}(Y)$.', trap: 'La covarianza tra $X$ e $Y$ non conta: non serve che siano indipendenti.' },
      { m: 'chi', titolo: 'Due quadrati nascosti', fonte: 'Esercizio classico',
        testo: 'Siano $X_1,\\dots,X_4$ i.i.d. $N(0,1)$. Trovare la legge di [[$\\frac{(X_1+X_2)^2}2+\\frac{(X_3-X_4)^2}2$]].',
        indizi: ['Somma di quadrati: chiediti se dentro ci sono $N(0,1)$ indipendenti.'],
        passi: ['$\\frac{X_1+X_2}{\\sqrt2}\\sim N(0,1)$ e $\\frac{X_3-X_4}{\\sqrt2}\\sim N(0,1)$.', 'Dipendono da variabili diverse: indipendenti.'], ris: '$\\chi^2_2$, cioè $\\text{Exp}\\left(\\frac12\\right)$.', trap: 'I gradi di libertà contano i quadrati indipendenti, non le $X_i$ usate.' },
      { m: 'cong', titolo: 'Il segno che cambia lontano', fonte: 'Controesempio classico',
        testo: 'Sia $X\\sim N(0,1)$ e $c>0$. Si ponga [[$Y=X$ se $|X|\\le c$ e $Y=-X$ se $|X|>c$]]. $Y$ è normale? E [[il vettore $(X,Y)$]]?',
        indizi: ['Costruzione a mano, non lineare.', 'Normali una per una non vuol dire normali insieme: prova una combinazione.'],
        passi: ['La densità di $X$ è pari, quindi $Y\\sim N(0,1)$.', '$X+Y=2X\\mathbf 1_{\\{|X|\\le c\\}}$ è limitata e non costante.', 'Una normale non costante non è mai limitata.'], ris: '$Y$ sì, $(X,Y)$ no.', trap: 'Per smentire basta **una** combinazione lineare non normale.' },
      { m: 'ind', titolo: 'Due combinazioni in tre variabili', fonte: 'Slide di De Santis, lezione 14, esercizio 2',
        testo: 'Sia $X\\sim N_3(\\mu,\\Sigma)$ con $$\\Sigma=\\begin{pmatrix}2&0&1\\\\0&1&0\\\\1&0&3\\end{pmatrix}$$ Posti $U=X_1+X_2$ e $V=X_2-X_3$, stabilire se sono [[indipendenti]].',
        indizi: ['Lineari in $X$: basta $\\text{Cov}(U,V)$.'],
        passi: ['$\\text{Cov}(U,V)=\\Sigma_{12}-\\Sigma_{13}+\\Sigma_{22}-\\Sigma_{23}$.', '$=0-1+1-0=0$.', '$(U,V)$ è congiuntamente normale.'], ris: 'Sì, sono indipendenti.', trap: 'La media $\\mu$ non serve per l’indipendenza.' },
      { m: 'deg', titolo: 'Tre variabili, due libere', fonte: 'Esercizio classico',
        testo: 'Siano $X,Y$ i.i.d. $N(0,1)$. Il vettore [[$(X,\\,Y,\\,X-Y)$]] è normale? [[Ha una densità in $\\R^3$]]?',
        indizi: ['La terza componente è combinazione delle prime due.', 'Densità se e solo se $\\det\\Sigma\\ne0$.'],
        passi: ['È immagine lineare di $(X,Y)$: è normale.', '$a=(1,-1,-1)$ dà $a^TX=0$ q.c.: $\\Sigma$ è singolare.', 'Vive in un piano, che ha volume $0$.'], ris: 'È normale, ma non ha densità.', trap: 'Normale non vuol dire “con densità”.' }
    ]
  };

  // Scalino 5: la mossa giusta con un limite
  DATI['p2-lim'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'lgn', nome: 'Legge dei grandi numeri', segnale: 'una media $\\frac1n\\sum$ di variabili i.i.d. in $L^1$, anche nascosta dentro una funzione' },
      { id: 'tlc', nome: 'Teorema del limite centrale', segnale: 'una somma centrata e divisa per $\\sqrt n$, o una probabilità vicino alla media' },
      { id: 'fc', nome: 'Funzione caratteristica e Lévy', segnale: 'leggi note che cambiano con $n$, o addendi non identici' },
      { id: 'rip', nome: 'Funzione di ripartizione', segnale: 'massimi e minimi riscalati' },
      { id: 'slu', nome: 'Slutsky', segnale: 'due pezzi: uno converge in distribuzione, l’altro a una costante' },
      { id: 'def', nome: 'Definizione, con una stima', segnale: 'convergenza in probabilità di una legge che si concentra in un punto' }
    ],
    tracce: [
      { m: 'lgn', titolo: 'La media dei quadrati', fonte: 'Roma Tre, 26 gennaio 2017, es. 3a', url: R3 + 'sol_esame1_cp410_2016.pdf',
        testo: 'Siano $X_i$ [[i.i.d. con media $0$ e varianza $\\sigma^2$]]. Dire se [[$\\frac1n\\sum X_i^2$ converge q.c.]]',
        indizi: ['Anche le $X_i^2$ sono i.i.d., e sono in $L^1$ perché la varianza è finita.', 'Una media, e convergenza quasi certa: legge forte.'],
        passi: ['$E[X_1^2]=\\sigma^2$.', 'Legge forte applicata alle $X_i^2$.'], ris: 'Converge a $\\sigma^2$ q.c.', trap: 'Non serve la varianza di $X_i^2$, che potrebbe essere infinita: basta $L^1$.' },
      { m: 'tlc', titolo: 'Sopra la media', fonte: 'Roma Tre, 25 gennaio 2007, es. 4', url: 'http://www.mat.uniroma3.it/users/caputo/didattica/cp2_2006/esame_1_sol.pdf',
        testo: 'Siano $X_i$ indipendenti con densità $\\lambda^2te^{-\\lambda t}$ per $t\\ge0$. Dimostrare che [[$P\\left(X_1+\\dots+X_n\\ge\\frac{2n}\\lambda\\right)\\to\\frac12$]].',
        indizi: ['La soglia è proprio $nE[X_1]$, e il limite $\\frac12$ è la metà destra di una normale.'],
        passi: ['È una $\\text{Gamma}(2,\\lambda)$: media $\\frac2\\lambda$, varianza finita.', 'Centra e dividi: la probabilità diventa $P(Z_n\\ge0)$.', 'TLC: tende a $P(N(0,1)\\ge0)=\\frac12$.'], ris: '$\\frac12$.', trap: 'La legge dei grandi numeri qui non basta: alla media esatta non decide nulla.' },
      { m: 'fc', titolo: 'Somma di Poisson', fonte: 'Roma Tre, 26 gennaio 2017, es. 4', url: R3 + 'sol_esame1_cp410_2016.pdf',
        testo: 'Siano $X_k$ indipendenti con [[funzione caratteristica $e^{\\lambda_k(e^{it}-1)}$]] e $\\sum_k\\lambda_k=1$. Mostrare che [[$Y_n=\\sum_{k\\le n}X_k$ converge in distribuzione]] e calcolare $P(Y_\\infty=0)$.',
        indizi: ['La traccia ti dà già lo strumento: sono Poisson.', 'Addendi non identici, senza riscalamento: né LGN né TLC.'],
        passi: ['$\\varphi_{Y_n}(t)=e^{(e^{it}-1)\\sum_{k\\le n}\\lambda_k}\\to e^{e^{it}-1}$.', 'È la caratteristica di $\\text{Pois}(1)$, continua in $0$: Lévy.'], ris: '$Y_\\infty\\sim\\text{Pois}(1)$ e $P(Y_\\infty=0)=e^{-1}$.', trap: 'Somma infinita non vuol dire normale: gli addendi diventano quasi sempre $0$.' },
      { m: 'def', titolo: 'Una Cauchy schiacciata', fonte: 'Roma Tre, 28 giugno 2017, es. 6', url: R3 + 'sol_esame3_cp410_2016.pdf',
        testo: 'La variabile $X_n$ ha [[densità $\\frac n{\\pi(1+(nx)^2)}$]]. $X_n$ [[converge in probabilità]]?',
        indizi: ['Cambiando variabile, $X_n$ ha la legge di $\\frac{X_1}n$: si concentra in $0$.', 'Per una costante basta stimare $P(|X_n|>\\varepsilon)$.'],
        passi: ['$P(|X_n|>\\varepsilon)=P(|X_1|>n\\varepsilon)$.', 'Tende a $0$, perché $X_1$ è finita.'], ris: 'Sì, a $0$.', trap: 'Chebyshev non si può usare: la Cauchy non ha varianza.' },
      { m: 'slu', titolo: 'Un segno e un ritardo', fonte: 'Roma Tre, 30 gennaio 2014, es. 3', url: R3 + '2013/sol_esame2_cp410_2013.pdf',
        testo: 'Siano $X_n\\sim\\text{Exp}(n)$ e $Y_n=\\pm1$ con probabilità $\\frac12\\pm\\frac1n$, indipendenti. Studiare il limite in distribuzione di [[$Z_n=(1+X_n)Y_n$]].',
        indizi: ['Due fattori: il primo tende a una costante, il secondo ha un limite in distribuzione.'],
        passi: ['$P(X_n>\\varepsilon)=e^{-n\\varepsilon}\\to0$: $1+X_n\\to1$ in probabilità.', '$Y_n$ tende in distribuzione a $\\pm1$ con probabilità $\\frac12$.', 'Slutsky sul prodotto.'], ris: '$\\pm1$ con probabilità $\\frac12$ ciascuno.', trap: 'La soluzione stampata usa le funzioni caratteristiche: va bene, ma è più lunga.' },
      { m: 'rip', titolo: 'Quanto manca a uno', fonte: 'Slide di De Santis, lezione 17',
        testo: 'Siano $U_k$ i.i.d. uniformi su $(0,1)$. Trovare il limite in distribuzione di [[$n\\left(1-\\max_{k\\le n}U_k\\right)$]].',
        indizi: ['Un massimo riscalato: tutte le $U_k$ sotto una soglia.'],
        passi: ['Per $x>0$: $P(\\,\\cdot>x)=P\\left(\\max U_k<1-\\frac xn\\right)=\\left(1-\\frac xn\\right)^n$.', 'Tende a $e^{-x}$.'], ris: '$\\text{Exp}(1)$.', trap: 'Fai attenzione al verso: la distanza è grande quando il massimo è piccolo.' },
      { m: 'slu', titolo: 'Massimo e media insieme', fonte: 'Slide di De Santis, lezione 17',
        testo: 'Con le stesse uniformi, trovare il limite in distribuzione di [[$\\frac{n(1-\\max_kU_k)}{1+\\bar U_n}$]].',
        indizi: ['Il numeratore converge in distribuzione, il denominatore a una costante per la legge forte.'],
        passi: ['Numeratore: $X\\sim\\text{Exp}(1)$.', 'Denominatore: $1+\\bar U_n\\to\\frac32$ q.c.', 'Slutsky: $\\frac23X$.'], ris: '$\\text{Exp}\\left(\\frac32\\right)$.', trap: 'Numeratore e denominatore sono dipendenti: a Slutsky non importa.' },
      { m: 'fc', titolo: 'Il rumore che si spegne', fonte: 'Roma Tre, 7 febbraio 2017, es. 4', url: R3 + 'sol_esame2_cp410_2016.pdf',
        testo: 'Siano $X_t\\sim N(0,t)$ e $Y\\sim\\text{Pois}(1)$ indipendenti, e $Z_t=X_t+Y$. Scrivere la [[funzione caratteristica di $Z_t$]] e dire se $Z_t$ [[converge in distribuzione per $t\\downarrow0$]].',
        indizi: ['Somma di indipendenti con leggi note: prodotto di caratteristiche.', 'Poi Lévy.'],
        passi: ['$\\varphi_{Z_t}(\\theta)=e^{-t\\theta^2/2}\\,e^{e^{i\\theta}-1}$.', 'Per $t\\downarrow0$ resta la caratteristica della Poisson.'], ris: 'Converge a $\\text{Pois}(1)$.', trap: 'Per ogni $t>0$ la legge di $Z_t$ ha una densità, il limite no: la convergenza in distribuzione lo permette.' },
      { m: 'def', titolo: 'Tutto vicino a uno', fonte: 'Roma Tre, 30 gennaio 2014, es. 1', url: R3 + '2013/sol_esame2_cp410_2013.pdf',
        testo: 'La variabile $X_n$ ha [[densità $nt^{n-1}$ su $[0,1]$]]. Dire se $X_n$ [[converge in probabilità]].',
        indizi: ['Per $n$ grande la massa si concentra vicino a $1$: è il candidato.', 'Stima $P(|X_n-1|>\\varepsilon)$.'],
        passi: ['$P(X_n<1-\\varepsilon)=(1-\\varepsilon)^n$.', 'Tende a $0$ per ogni $\\varepsilon\\in(0,1)$.'], ris: 'Sì, a $1$.', trap: 'La traccia non dice nulla sulla legge congiunta: della convergenza q.c. non puoi parlare senza costruire le $X_n$.' },
      { m: 'tlc', titolo: 'Il parametro cresce con n', fonte: 'Roma Tre, 4 febbraio 2016, es. 4', url: R3 + 'sol_esame2_cp410_2015.pdf',
        testo: 'Siano $E_1,\\dots,E_n$ i.i.d. [[esponenziali di parametro $\\sqrt n$]]. Studiare il limite in distribuzione di [[$E_1+\\dots+E_n-\\sqrt n$]].',
        indizi: ['La legge cambia con $n$, ma solo per una scala: $E_i=\\frac{W_i}{\\sqrt n}$ con $W_i\\sim\\text{Exp}(1)$.', 'Con le $W_i$ diventa una somma centrata divisa per $\\sqrt n$.'],
        passi: ['La somma ha la legge di $\\frac1{\\sqrt n}\\sum(W_i-1)$.', '$W_i$ ha media $1$ e varianza $1$: TLC.'], ris: '$N(0,1)$.', trap: 'Prima di citare il TLC riportati a una successione i.i.d. che non dipende da $n$.' },
      { m: 'lgn', titolo: 'Un prodotto con la radice', fonte: 'Esercizio classico',
        testo: 'Siano $U_i$ i.i.d. uniformi su $(0,1)$. Calcolare il limite q.c. di [[$\\left(U_1U_2\\cdots U_n\\right)^{1/n}$]].',
        indizi: ['Il logaritmo trasforma il prodotto in una media.'],
        passi: ['$\\ln$ dell’espressione: $\\frac1n\\sum\\ln U_i$.', '$E[\\ln U]=\\int_0^1\\ln u\\dd u=-1$: è in $L^1$.', 'Legge forte, poi l’esponenziale è continua.'], ris: '$e^{-1}$.', trap: 'Non è $\\frac12$: la media geometrica è più piccola di quella aritmetica.' },
      { m: 'slu', titolo: 'Un pezzo in più', fonte: 'Roma Tre, 7 febbraio 2017, es. 3c', url: R3 + 'sol_esame2_cp410_2016.pdf',
        testo: 'Le $X_i$ sono i.i.d. con media $0$ e varianza $1$, le $Y_i$ i.i.d. $N(0,1)$ indipendenti dalle prime. Studiare [[$\\frac1{\\sqrt n}\\sum\\left(X_i+\\frac{Y_i}{\\sqrt n}\\right)$]].',
        indizi: ['Spezza la somma: un pezzo diviso per $\\sqrt n$, l’altro diviso per $n$.'],
        passi: ['$\\frac1{\\sqrt n}\\sum X_i\\to N(0,1)$ per il TLC.', '$\\frac1n\\sum Y_i\\to0$ per la legge forte.', 'Slutsky sulla somma.'], ris: '$N(0,1)$.', trap: 'Gli addendi dipendono da $n$: il TLC non si applica alla somma intera così com’è.' },
      { m: 'fc', titolo: 'Campane che convergono', fonte: 'Padova, 22 febbraio 2013, es. 4', url: PD + '220213.pdf',
        testo: 'Sia $\\mu_\\sigma$ la legge $N(0,\\sigma^2)$, con $\\sigma_n,\\sigma>0$. Dimostrare che [[$\\mu_{\\sigma_n}\\to\\mu_\\sigma$ debolmente se e solo se $\\sigma_n\\to\\sigma$]].',
        indizi: ['Due direzioni: la caratteristica $e^{-\\sigma^2t^2/2}$ le tratta entrambe.'],
        passi: ['($\\Leftarrow$) Le caratteristiche convergono per ogni $t$: Lévy.', '($\\Rightarrow$) Scegli $t=1$: $e^{-\\sigma_n^2/2}\\to e^{-\\sigma^2/2}$.', 'Logaritmo e radice, che sono continue.'], ris: 'Equivalenza dimostrata.', trap: 'La radice dà $\\sigma_n\\to\\sigma$ solo perché tutti i $\\sigma_n$ sono positivi.' },
      { m: 'rip', titolo: 'Il massimo di esponenziali', fonte: 'Esercizio classico',
        testo: 'Siano $X_i$ i.i.d. $\\text{Exp}(1)$. Trovare il limite in distribuzione di [[$\\max(X_1,\\dots,X_n)-\\ln n$]].',
        indizi: ['Massimo, qui traslato invece che riscalato: stesso metodo.'],
        passi: ['$P(\\max X_i\\le x+\\ln n)=\\left(1-\\frac{e^{-x}}n\\right)^n$ per $n$ grande.', 'Limite notevole con $a=e^{-x}$.'], ris: 'Legge di Gumbel: $e^{-e^{-x}}$ per ogni $x\\in\\R$.', trap: 'La formula della ripartizione vale solo se $x+\\ln n\\ge0$: per $x$ fissato, da un certo $n$ in poi.' }
    ]
  };

  // Scalino 6: la mossa giusta con una catena di Markov
  DATI['p2-markov'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'classi', nome: 'Grafo, classi e periodo', segnale: '“classificare gli stati”, “per quali valori…”, irriducibile, ergodica' },
      { id: 'inv', nome: 'Sistema πP = π', segnale: '“tutte le distribuzioni invarianti” con una matrice piccola, o un candidato da verificare' },
      { id: 'bd', nome: 'Bilancio dettagliato', segnale: 'passi solo tra vicini, o la parola “reversibile”' },
      { id: 'passo', nome: 'Primo passo', segnale: 'probabilità di arrivare da qualche parte, o tempo medio per arrivarci' },
      { id: 'lim', nome: 'Convergenza all’equilibrio', segnale: 'il limite di $P(X_n=j)$ per $n\\to\\infty$' },
      { id: 'cost', nome: 'Prima invento gli stati', segnale: 'nessuna matrice nel testo: un gioco, una somma, una sequenza da vedere' }
    ],
    tracce: [
      { m: 'inv', titolo: 'Due isole', fonte: 'Padova, 7 giugno 2001, es. 1', url: PDB + '070601B.pdf',
        testo: 'Determinare [[tutte le distribuzioni invarianti]] della catena con $$P=\\begin{pmatrix}0&0&0&0&1\\\\ \\frac14&\\frac14&0&\\frac12&0\\\\0&0&\\frac12&\\frac12&0\\\\0&0&1&0&0\\\\1&0&0&0&0\\end{pmatrix}$$',
        indizi: ['“Tutte”: aspettati più classi chiuse, e combinazioni convesse.'],
        passi: ['Classi chiuse $\\{1,5\\}$ e $\\{3,4\\}$. Lo stato $2$ è transitorio.', 'Su $\\{1,5\\}$: $\\left(\\frac12,\\frac12\\right)$. Su $\\{3,4\\}$: $\\left(\\frac23,\\frac13\\right)$.', 'Mescola con un parametro $\\alpha\\in[0,1]$.'], ris: '$\\left(\\frac\\alpha2,0,\\frac{2(1-\\alpha)}3,\\frac{1-\\alpha}3,\\frac\\alpha2\\right)$.', trap: 'Risolvere il sistema $5\\times5$ senza grafo è lungo e fa sbagliare.' },
      { m: 'bd', titolo: 'Avanti piano, indietro forte', fonte: 'Padova, 7 giugno 2001, es. 2c', url: PDB + '070601B.pdf',
        testo: 'Catena su $\\N$ con [[$p_{n,n+1}=\\frac1{n+1}$ e $p_{n,n-1}=\\frac n{n+1}$]], zero altrimenti. Trovare una [[distribuzione invariante]].',
        indizi: ['Solo passi tra vicini: il bilancio dettagliato basta.', 'Infiniti stati: alla fine controlla che la somma converga.'],
        passi: ['$\\pi_n=\\frac{n+1}{n^2}\\pi_{n-1}$.', 'Itera: $\\pi_n=\\frac{n+1}{n!}\\pi_0$.', 'La somma dei coefficienti è $2e$.'], ris: '$\\pi_n=\\frac{n+1}{2e\\,n!}$.', trap: 'Il bilancio dettagliato è sufficiente, non necessario: se non ha soluzione, un’invariante può esistere lo stesso.' },
      { m: 'lim', titolo: 'Dove va a finire', fonte: 'Padova, 12 giugno 2001, es. 5', url: PDB + 'probB120601.pdf',
        testo: 'Catena con $$P=\\begin{pmatrix}\\frac14&\\frac12&\\frac14&0&0\\\\ \\frac14&\\frac14&\\frac12&0&0\\\\0&0&\\frac12&\\frac14&\\frac14\\\\0&0&0&\\frac13&\\frac23\\\\0&0&0&\\frac23&\\frac13\\end{pmatrix}$$ Esiste la [[distribuzione limite]]?',
        indizi: ['Servono una sola classe chiusa e l’aperiodicità.'],
        passi: ['L’unica classe chiusa è $\\{4,5\\}$, aperiodica perché $p_{44}>0$.', 'Per simmetria l’invariante è $\\left(\\frac12,\\frac12\\right)$ su $\\{4,5\\}$.'], ris: 'Sì: $\\left(0,0,0,\\frac12,\\frac12\\right)$, da ogni partenza.', trap: 'Se il grafo è letto con cura, $\\{1,2\\}$ e $\\{3\\}$ sono classi separate, perché da $3$ non si torna indietro. La soluzione stampata le unisce, ma il limite non cambia.' },
      { m: 'classi', titolo: 'Pari e dispari', fonte: 'Padova, 7 giugno 2001, es. 2b', url: PDB + '070601B.pdf',
        testo: 'Una catena su $\\N$ si muove [[solo tra stati vicini]], sempre con probabilità positiva. Può essere [[ergodica]], cioè convergere all’equilibrio?',
        indizi: ['A ogni passo cambia la parità.', 'Serve l’aperiodicità.'],
        passi: ['Tutti gli stati comunicano: irriducibile.', 'Si ritorna solo in un numero pari di passi: periodo $2$.'], ris: 'No.', trap: 'L’invariante può esistere lo stesso: periodo e invariante sono questioni diverse.' },
      { m: 'passo', titolo: 'Un giocatore sfortunato', fonte: 'Roma Tre, 20 gennaio 2016, es. 2', url: R3 + 'sol_esame1_cp410_2015.pdf',
        testo: 'Un giocatore ha $10$ euro. A ogni mano vince un euro con probabilità $\\frac13$ e ne perde uno con probabilità $\\frac23$. Calcolare il [[numero medio di mani prima di restare senza soldi]].',
        indizi: ['Tempo medio di arrivo in $0$: $k_i=1+\\frac13k_{i+1}+\\frac23k_{i-1}$.'],
        passi: ['Per scendere di un euro serve sempre lo stesso tempo medio $c$: $k_i=ci$.', 'Sostituisci: $ci=1+\\frac c3(i+1)+\\frac{2c}3(i-1)$, cioè $\\frac c3=1$.', '$c=3$.'], ris: '$30$ mani.', trap: 'Giustifica che $c$ è finito: la perdita media è $\\frac13$ di euro a mano. Controllo: $10:\\frac13=30$.' },
      { m: 'cost', titolo: 'Tre teste di fila', fonte: 'Roma Tre, 7 febbraio 2017, es. 5', url: R3 + 'sol_esame2_cp410_2016.pdf',
        testo: 'Si lancia una moneta equa. Calcolare il numero medio di lanci per vedere [[tre teste consecutive]].',
        indizi: ['Nessuna matrice: lo stato è il numero di teste consecutive appena viste.'],
        passi: ['Stati $0,1,2,3$, con $3$ come arrivo.', 'Primo passo: $k_i=1+\\frac12k_{i+1}+\\frac12k_0$.', 'Risolvi partendo da $k_2$.'], ris: '$14$.', trap: 'Non è $8$: una croce fa ricominciare da capo.' },
      { m: 'inv', titolo: 'Righe e colonne', fonte: 'Padova, eserciziario Dai Pra, es. 3.6', url: PDB + 'eserciziprobB.pdf',
        testo: 'Una catena su un insieme finito $S$ ha matrice con [[anche tutte le colonne a somma $1$]]. Mostrare che l’[[uniforme è invariante]].',
        indizi: ['Le colonne sono proprio quelle che compaiono in $\\pi P=\\pi$.', 'Il candidato è già dato: basta sostituirlo.'],
        passi: ['$(\\pi P)_j=\\sum_i\\frac1{|S|}p_{ij}$.', '$=\\frac1{|S|}\\sum_ip_{ij}=\\frac1{|S|}$.'], ris: 'Una riga di conto.', trap: 'È invariante, ma è l’unica solo se la classe chiusa è una sola.' },
      { m: 'lim', titolo: 'Un piccolo parametro', fonte: 'Roma Tre, 20 dicembre 2006, es. 6', url: 'http://www.mat.uniroma3.it/users/caputo/didattica/cp2_2006/esonero_2_solu.pdf',
        testo: 'Catena con $$P=\\begin{pmatrix}\\varepsilon&1-2\\varepsilon&\\varepsilon&0\\\\1&0&0&0\\\\ \\varepsilon&0&\\varepsilon&1-2\\varepsilon\\\\0&0&1&0\\end{pmatrix}$$ e $0<\\varepsilon<\\frac12$. Calcolare [[$\\lim_nP(X_n=1\\mid X_0=4)$]].',
        indizi: ['Limite per $n\\to\\infty$: irriducibile e aperiodica, poi l’invariante. La partenza non conta.'],
        passi: ['Irriducibile, e $p_{11}=\\varepsilon>0$ dà l’aperiodicità.', '$\\pi_2=(1-2\\varepsilon)\\pi_1$, $\\pi_4=(1-2\\varepsilon)\\pi_3$ e, per simmetria, $\\pi_1=\\pi_3$.', 'Normalizza: $\\pi_1(4-4\\varepsilon)=1$.'], ris: '$\\frac1{4(1-\\varepsilon)}$.', trap: 'Per $\\varepsilon=0$ la catena si spezza in due e il limite cambia natura.' },
      { m: 'classi', titolo: 'Per quali valori', fonte: 'Padova, eserciziario Dai Pra, es. 3.5b', url: PDB + 'eserciziprobB.pdf',
        testo: 'Per quali $a\\in\\left[0,\\frac12\\right]$ e $b\\in[0,1]$ la catena con $$P=\\begin{pmatrix}\\frac12&\\frac12&0&0\\\\ \\frac12&\\frac12&0&0\\\\0&a&\\frac12&\\frac12-a\\\\b&0&0&1-b\\end{pmatrix}$$ ha [[più di una distribuzione stazionaria]]?',
        indizi: ['Più di una invariante vuol dire più di una classe chiusa: conta le classi al variare dei parametri.'],
        passi: ['$\\{1,2\\}$ è sempre chiusa.', '$3$ è sempre transitorio: con probabilità $\\frac12$ esce e non torna più.', '$\\{4\\}$ è chiusa solo se $b=0$.'], ris: 'Se e solo se $b=0$, per ogni $a$.', trap: 'Non serve scrivere nessun sistema.' },
      { m: 'passo', titolo: 'Un giro da tre', fonte: 'Padova, 4 settembre 2001, es. 3b', url: PDB + '040901solB.pdf',
        testo: 'In una catena $1\\to3\\to5$ con probabilità $1$, e da $5$ si va in $1$ con probabilità $\\frac{99}{100}$ e in $4$ con probabilità $\\frac1{100}$. Calcolare la probabilità che la [[prima visita in $4$, partendo da $5$, avvenga al passo $k$]].',
        indizi: ['Prima visita: elenca i percorsi. Ogni fallimento costa esattamente tre passi.'],
        passi: ['$k=1$: $\\frac1{100}$.', 'Dopo $j$ giri falliti: $k=3j+1$, probabilità $\\left(\\frac{99}{100}\\right)^j\\frac1{100}$.', 'Per gli altri $k$ è $0$.'], ris: '$\\left(\\frac{99}{100}\\right)^{(k-1)/3}\\frac1{100}$ se $k=3j+1$, zero altrimenti.', trap: 'La somma su $k$ fa $1$: prima o poi si arriva in $4$.' },
      { m: 'cost', titolo: 'Divisibile per sette', fonte: 'Esercizio classico',
        testo: 'Si sommano i lanci di un dado equo. Calcolare il limite della probabilità che la [[somma dopo $n$ lanci sia un multiplo di $7$]].',
        indizi: ['La somma ha infiniti valori, ma conta solo il resto modulo $7$: sette stati.'],
        passi: ['Da ogni resto si va negli altri sei con probabilità $\\frac16$.', 'Irriducibile, e aperiodica: si torna in $2$ e in $3$ passi.', 'Colonne a somma $1$: l’invariante è uniforme.'], ris: '$\\frac17$.', trap: 'Dopo un solo lancio la probabilità è $0$: il limite non dice nulla su $n$ piccolo.' },
      { m: 'cost', titolo: 'La sequenza 0990', fonte: 'Roma Tre, 30 gennaio 2014, es. 2', url: R3 + '2013/sol_esame2_cp410_2013.pdf',
        testo: 'Una playlist sceglie ogni volta una canzone a caso tra dieci, numerate da $0$ a $9$. Calcolare il numero medio di canzoni finché si ascolta la [[sequenza $0990$]].',
        indizi: ['Lo stato è quanta parte della sequenza hai già: attenzione a dove torni quando sbagli.'],
        passi: ['Stati $0,1,2,3,4$ = lettere già giuste. Se sbagli ma esce $0$, torni in $1$, non in $0$.', '$k_0=10+k_1$, $\\ k_1=1+\\frac1{10}k_2+\\frac1{10}k_1+\\frac8{10}k_0$.', '$k_2=1+\\frac1{10}k_3+\\frac1{10}k_1+\\frac8{10}k_0$, $\\ k_3=1+\\frac9{10}k_0$.'], ris: '$10^4+10=10010$.', trap: 'Il $+10$ nasce perché la sequenza comincia e finisce con $0$.' },
      { m: 'bd', titolo: 'Attirati dal centro', fonte: 'Roma Tre, 25 gennaio 2007, es. 6', url: 'http://www.mat.uniroma3.it/users/caputo/didattica/cp2_2006/esame_1_sol.pdf',
        testo: 'Su $\\{-N,\\dots,N\\}$ una catena fa [[passi solo tra vicini]]: verso il centro con probabilità $p$, verso l’esterno con probabilità $1-p$, con $\\frac12\\le p<1$. Trovare la sua [[misura reversibile]].',
        indizi: ['Passi tra vicini.', 'La parola “reversibile” è il bilancio dettagliato.'],
        passi: ['Tra $i$ e $i+1$, con $i\\ge0$: $\\pi_i(1-p)=\\pi_{i+1}p$.', 'Quindi $\\pi_i=\\pi_0\\lambda^{|i|}$ con $\\lambda=\\frac{1-p}p$.', 'Normalizza.'], ris: '$\\pi_i=\\frac{\\lambda^{|i|}}{\\sum_{j=-N}^N\\lambda^{|j|}}$.', trap: 'Nel testo originale restare fermi in $0$ o ai bordi non cambia nulla: gli anelli non entrano nel bilancio.' }
    ]
  };

  // Scalino 7: la mossa giusta per confrontare due leggi
  var DUR = 'https://maths.dur.ac.uk/stats/courses/StochProc34/1516Coupling34.pdf';
  var KIT = 'https://ae.iti.kit.edu/download/swalzer/2025-probability-and-computing/blatt-09-coupling-sol.pdf';
  DATI['p2-coup'] = {
    domanda: 'Quale mossa serve?',
    metodi: [
      { id: 'comune', nome: 'Massa comune', segnale: '“calcolare” la distanza in variazione totale, con due densità esplicite' },
      { id: 'coup', nome: 'Costruisco un coupling', segnale: '“mostrare che la distanza è al più…”, oppure due processi che prima o poi coincidono' },
      { id: 'evento', nome: 'Un evento solo', segnale: 'devi mostrare che la distanza è grande, o che non va a zero' },
      { id: 'pois', nome: 'Approssimazione di Poisson', segnale: 'una somma di tante indicatrici indipendenti e rare, con l’errore' },
      { id: 'ord', nome: 'Stessa uniforme, ordine', segnale: '“domina”, “crescente”, una disuguaglianza tra medie senza calcolarle' },
      { id: 'rec', nome: 'Record e ranghi', segnale: '“nuovo massimo”, “record”, valori con legge continua' }
    ],
    tracce: [
      { m: 'comune', titolo: 'Bernoulli contro Poisson', fonte: 'Slide di De Santis, lezione 18',
        testo: '[[Calcolare $d_{TV}$]] tra $\\text{Ber}(p)$ e $\\text{Pois}(p)$.',
        indizi: ['Si chiede il valore esatto, e le due leggi sono esplicite.'],
        passi: ['Le due leggi hanno massa comune solo in $0$ e in $1$.', 'In $0$ il minimo è $1-p$, in $1$ è $pe^{-p}$.', '$1-(1-p)-pe^{-p}$.'], ris: '$p(1-e^{-p})\\le p^2$.', trap: 'In $0$ il minimo è $1-p$, non $e^{-p}$: vale $1-p\\le e^{-p}$.' },
      { m: 'coup', titolo: 'Quanto spesso coincidono', fonte: 'EPFL, Advanced Probability, esame finale 2024-25, es. 2a', url: 'https://moodle.epfl.ch/pluginfile.php/3414794/mod_resource/content/7/final_fall_2024.pdf',
        testo: 'Siano $X$ e $Y$ [[definite sullo stesso spazio]]. Mostrare che $$P(X=Y)\\le1-d_{TV}(X,Y).$$',
        indizi: ['Stesso spazio: la coppia $(X,Y)$ è già un coupling.'],
        passi: ['$P(X\\in A)-P(Y\\in A)\\le P(X\\in A,\\ Y\\notin A)$.', 'Quell’evento è contenuto in $\\{X\\ne Y\\}$.', 'Prendi il sup su $A$: $d_{TV}\\le P(X\\ne Y)$.'], ris: 'È la disuguaglianza di coupling, letta al contrario.', trap: 'Non serve l’indipendenza: vale per qualunque coppia.' },
      { m: 'ord', titolo: 'Un logaritmo senza integrali', fonte: 'Slide di De Santis, lezione 18',
        testo: 'Siano $X\\sim\\text{Exp}(\\lambda_1)$ e $Y\\sim\\text{Exp}(\\lambda_2)$ con $\\lambda_1>\\lambda_2$. Mostrare che [[$E[\\ln(1+X^2)]\\le E[\\ln(1+Y^2)]$]].',
        indizi: ['Una disuguaglianza tra medie di una funzione crescente: niente integrali.'],
        passi: ['Con $U$ uniforme: $\\hat X=-\\frac1{\\lambda_1}\\ln U$, $\\ \\hat Y=-\\frac1{\\lambda_2}\\ln U$.', '$\\hat X\\le\\hat Y$ sempre.', '$\\ln(1+x^2)$ cresce su $[0,\\infty)$: passa alla media.'], ris: 'Dimostrato.', trap: 'Parametro più grande vuol dire esponenziale più piccola.' },
      { m: 'pois', titolo: 'Mille prove rare', fonte: 'Slide di De Santis, lezione 18',
        testo: 'Sia $S\\sim\\text{Bin}(1000,\\frac2{1000})$. [[Approssimare $P(S\\ge3)$ e stimare l’errore]].',
        indizi: ['Tante prove, probabilità piccola, e l’errore esplicito: Poisson con $\\sum p_i^2$.'],
        passi: ['$\\lambda=1000\\cdot\\frac2{1000}=2$.', '$P(Z\\ge3)=1-e^{-2}(1+2+2)=1-5e^{-2}$.', 'Errore: $1000\\cdot\\frac4{10^6}$.'], ris: '$\\approx0{,}3233$, con errore al più $0{,}004$.', trap: 'Il TLC qui è una cattiva idea: la media è solo $2$.' },
      { m: 'evento', titolo: 'Sfasati di 43', fonte: 'Karlsruhe (KIT), Probability and Computing 2025, foglio 9, es. 1', url: KIT,
        testo: 'Due passeggiate semplici partono da $0$ e da $43$. Mostrare che la distanza in variazione totale tra le posizioni al tempo $n$ [[non tende a zero]].',
        indizi: ['Per dire che è grande basta un evento che le distingue.'],
        passi: ['Al tempo $n$ la prima ha la parità di $n$, la seconda la parità opposta.', 'Prendi $A$ = numeri con la parità di $n$.', '$P(W_n\\in A)-P(V_n\\in A)=1-0$.'], ris: '$d_{TV}=1$ per ogni $n$.', trap: 'Un coupling dà solo stime dall’alto: qui non serve a niente.' },
      { m: 'coup', titolo: 'Sfasati di 42', fonte: 'Karlsruhe (KIT), Probability and Computing 2025, foglio 9, es. 1', url: KIT,
        testo: 'Due passeggiate semplici partono da $0$ e da $42$. Mostrare che la distanza tra le leggi al tempo $n$ [[tende a zero]].',
        indizi: ['Due processi che possono incontrarsi: falli muovere insieme e aspetta l’incontro.'],
        passi: ['La seconda fa i passi opposti della prima finché si incontrano in $21$. Poi si muovono uguali.', 'Le due leggi sono giuste: cambiare segno a un passo simmetrico non cambia nulla.', '$d_{TV}\\le P(T>n)\\to0$, dove $T$ è il tempo dell’incontro. La passeggiata raggiunge $21$ quasi certamente.'], ris: 'Dimostrato.', trap: 'Con $43$ il punto d’incontro sarebbe $21{,}5$: non si incontrano mai.' },
      { m: 'comune', titolo: 'Due campane spostate', fonte: 'Esercizio classico',
        testo: '[[Calcolare la distanza in variazione totale]] tra $N(0,1)$ e $N(\\mu,1)$, con $\\mu>0$.',
        indizi: ['Due densità esplicite: cerca il punto d’incrocio.'],
        passi: ['Per simmetria si incrociano in $\\frac\\mu2$.', 'La distanza è la differenza di massa a sinistra di $\\frac\\mu2$.', '$\\Phi\\left(\\frac\\mu2\\right)-\\Phi\\left(-\\frac\\mu2\\right)$.'], ris: '$2\\Phi\\left(\\frac\\mu2\\right)-1$.', trap: 'Controlla i casi limite: $0$ per $\\mu=0$, tende a $1$ per $\\mu\\to\\infty$.' },
      { m: 'rec', titolo: 'Nessun nuovo massimo', fonte: 'Dalle slide di De Santis, lezione 18, con una domanda in più',
        testo: 'Si osservano $n$ valori indipendenti con la [[stessa legge continua]]. Calcolare la probabilità che dopo il valore $m$ [[non ci siano più record]].',
        indizi: ['Continua: niente pareggi, tutti gli ordinamenti hanno la stessa probabilità.', 'Nessun record dopo $m$ vuol dire massimo tra i primi $m$.'],
        passi: ['Il massimo è in ogni posizione con probabilità $\\frac1n$.', 'Le posizioni buone sono $m$.'], ris: '$\\frac mn$.', trap: 'La legge dei valori non conta, purché sia continua. Con i pareggi il conto cambia.' },
      { m: 'ord', titolo: 'Più prove, più successi', fonte: 'Slide di De Santis, lezione 18',
        testo: 'Se $n\\le m$ e $p\\le q$, mostrare che $\\text{Bin}(n,p)$ è [[stocasticamente dominata]] da $\\text{Bin}(m,q)$.',
        indizi: ['Dominazione: cerca un coupling con $\\hat X\\le\\hat Y$.'],
        passi: ['Prendi $U_1,\\dots,U_m$ uniformi indipendenti.', '$\\hat X=\\sum_{i\\le n}\\mathbf 1_{\\{U_i\\le p\\}}$, $\\ \\hat Y=\\sum_{i\\le m}\\mathbf 1_{\\{U_i\\le q\\}}$.', 'Ogni addendo di $\\hat X$ è al più quello di $\\hat Y$.'], ris: '$\\hat X\\le\\hat Y$, quindi la dominazione.', trap: 'Confrontare le ripartizioni a mano è lunghissimo.' },
      { m: 'evento', titolo: 'Vicine in legge, lontane in distanza', fonte: 'Esercizio classico',
        testo: 'Sia $X_n$ uniforme su $\\left\\{\\frac1n,\\frac2n,\\dots,1\\right\\}$ e $U$ uniforme su $(0,1)$. Si ha $X_n\\to U$ in legge. [[È vero che $d_{TV}(X_n,U)\\to0$?]]',
        indizi: ['Cerca un evento che le separi: una è discreta, l’altra continua.'],
        passi: ['Prendi $A=\\Q$.', '$P(X_n\\in A)=1$ e $P(U\\in A)=0$.'], ris: 'No: $d_{TV}=1$ per ogni $n$.', trap: 'La convergenza in variazione totale è molto più forte di quella in legge.' },
      { m: 'ord', titolo: 'Stessa media, varianza più piccola', fonte: 'Durham, Stochastic Processes, es. 3.11b', url: DUR,
        testo: 'Siano $X\\sim N(\\mu,\\sigma^2)$ e $Y\\sim N(\\mu,\\tau^2)$ con $\\sigma<\\tau$. [[Una domina l’altra?]]',
        indizi: ['Dominare vuol dire $F_X\\ge F_Y$ in ogni punto: confronta le due ripartizioni.'],
        passi: ['Per $x>\\mu$: $F_X(x)>F_Y(x)$.', 'Per $x<\\mu$ la disuguaglianza si rovescia.', 'Oppure: dominazione e medie uguali darebbero leggi uguali.'], ris: 'No, nessuna delle due.', trap: 'Con la stessa varianza e medie diverse invece sì: vince la media più grande.' },
      { m: 'pois', titolo: 'Probabilità tutte diverse', fonte: 'Durham, Stochastic Processes, teorema 3.22, con numeri nuovi', url: DUR,
        testo: 'Una [[somma di Bernoulli indipendenti]] ha parametri $p_i=\\frac i{1000}$ per $i=1,\\dots,20$. Approssimare la probabilità che la somma sia zero e [[stimare l’errore]].',
        indizi: ['Parametri diversi: la binomiale non si può usare, la Poisson sì.', 'Errore: $\\sum p_i^2$.'],
        passi: ['$\\lambda=\\frac{210}{1000}=0{,}21$.', '$e^{-0{,}21}\\approx0{,}8106$.', '$\\sum p_i^2=\\frac{2870}{10^6}$.'], ris: '$0{,}8106$ con errore al più $0{,}0029$.', trap: 'Servono $\\sum_{i=1}^{20}i=210$ e $\\sum_{i=1}^{20}i^2=2870$.' },
      { m: 'coup', titolo: 'Due Poisson vicine', fonte: 'Dal coupling di Durham, Stochastic Processes, es. 3.6', url: DUR,
        testo: 'Con $\\lambda\\le\\mu$, mostrare che la distanza tra $\\text{Pois}(\\lambda)$ e $\\text{Pois}(\\mu)$ [[è al più $\\mu-\\lambda$]].',
        indizi: ['Solo una stima dall’alto: basta un coupling furbo.'],
        passi: ['$\\hat Y=\\hat X+D$ con $D\\sim\\text{Pois}(\\mu-\\lambda)$ indipendente.', 'Sono diverse solo se $D\\ge1$.', '$1-e^{-(\\mu-\\lambda)}\\le\\mu-\\lambda$.'], ris: 'Dimostrato.', trap: 'Se le prendi indipendenti sono diverse quasi sempre, e la stima non dice nulla.' },
      { m: 'rec', titolo: 'Contare i record', fonte: 'Slide di De Santis, lezione 18',
        testo: 'Sia $R$ il [[numero di record]] tra il valore $m+1$ e il valore $n$, con legge continua. Dare la legge approssimata di $R$ e l’errore.',
        indizi: ['Teorema di Rényi: indicatori indipendenti con probabilità $\\frac1k$.'],
        passi: ['$R=\\sum_{k=m+1}^nI_k$ con $I_k\\sim\\text{Ber}(\\frac1k)$ indipendenti.', '$\\lambda=\\sum_{k=m+1}^n\\frac1k\\approx\\ln\\frac nm$.', 'Errore: $\\sum_{k=m+1}^n\\frac1{k^2}\\le\\frac1m$.'], ris: '$R$ è quasi $\\text{Pois}\\left(\\ln\\frac nm\\right)$.', trap: 'L’errore è piccolo solo se $m$ è grande: contare anche i primi record rovina la stima.' }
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
