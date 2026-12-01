LA MIA SPESA - PWA

CONTENUTO
- App web installabile (PWA)
- Prodotti abituali
- Aggiunta manuale e dettatura vocale
- Icone colorate automatiche
- Prezzi e totale
- Salvataggio locale sul dispositivo
- Cache offline dopo la prima apertura

IMPORTANTE
Per installarla come app su Android deve essere pubblicata su un indirizzo HTTPS.
Aprire index.html direttamente dal file manager NON basta per installare una PWA.

PUBBLICAZIONE SEMPLICE CON GITHUB PAGES
1. Da un computer, crea/accedi a un account GitHub.
2. Crea un nuovo repository pubblico chiamato la-mia-spesa.
3. Estrai questo ZIP e carica tutti i file e la cartella icons nella radice del repository.
4. In GitHub apri Settings > Pages.
5. In "Build and deployment" scegli "Deploy from a branch", branch "main", folder "/ (root)", poi Save.
6. Attendi la pubblicazione: GitHub mostrerà un indirizzo HTTPS, simile a https://TUONOME.github.io/la-mia-spesa/
7. Apri quell'indirizzo con Chrome sul POCO F8 Pro.
8. Tocca il menu ⋮ e scegli "Installa app" oppure "Aggiungi a schermata Home".

MICROFONO
La dettatura diretta usa la funzione Speech Recognition del browser, se supportata. Se non compare o non funziona, tocca il microfono sulla tastiera Gboard e detta la frase nel campo di testo, poi premi "Aggiungi tutti i prodotti".

DATI E PRIVACY
La lista e i prodotti abituali vengono salvati in localStorage sul dispositivo e in quel browser. Non vengono sincronizzati con altri telefoni. Evita di cancellare i dati del sito se vuoi conservare la lista.

NOTA
Questa è una prima versione funzionante, non un'app pubblicata sul Play Store. L'installazione richiede la pubblicazione HTTPS descritta sopra.
