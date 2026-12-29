import type { BaseDictionary } from "./types";

export const it: BaseDictionary = {
  meta: {
    title: "Kumbi – Spese e budget per iPhone e Apple Watch",
    description:
      "Scrivi “caffè 1,20”, incolla un SMS della banca o importa un estratto conto: Kumbi registra tutto sul tuo iPhone. Budget, limiti, report e abbonamenti. Nessun accesso alla banca, nessuna pubblicità.",
  },
  nav: {
    features: "Funzioni",
    automation: "Automazioni",
    privacy: "Privacy",
    pro: "Pro",
    faq: "FAQ",
    download: "Scarica",
    language: "Lingua",
    menu: "Menu",
    skip: "Vai al contenuto",
  },
  appStore: { small: "Scarica su", large: "App Store" },
  footer: {
    tagline: "Il budget tracker semplice e privato per iPhone e Apple Watch.",
    product: "Prodotto",
    legal: "Note legali",
    privacy: "Informativa sulla privacy",
    terms: "Condizioni d'uso",
    support: "Assistenza",
    rights: "Tutti i diritti riservati.",
  },
  legal: {
    updated: "Ultimo aggiornamento: 29 dicembre 2026",
    back: "Torna alla home",
    privacyTitle: "Informativa sulla privacy",
    privacyIntro:
      "Questa informativa spiega come l'app Kumbi (in precedenza Finly) per iPhone e Apple Watch (“Kumbi”, “l'app”), sviluppata da Arda Sentürk, tratta le tue informazioni. In breve: Kumbi non raccoglie i tuoi dati personali.",
    privacySections: [
      { title: "1. Dati che raccogliamo", paragraphs: ["Non raccogliamo i tuoi dati personali. Non ci sono account utente, pubblicità né tracciamento, e non riceviamo mai le tue voci, i budget, gli obiettivi, le categorie, le note, i messaggi della banca, gli estratti conto o altri contenuti creati nell'app.", "Per capire quali funzioni vengono usate, Kumbi invia a Mixpanel statistiche d'uso anonime, conservate nell'UE: il nome di un'azione (ad es. “estratto conto importato” o “schermata Pro mostrata”), etichette generiche come “spesa” o “PDF”, conteggi, la versione dell'app e se Pro è attivo. Sono legate a un identificativo casuale creato all'installazione; non è il tuo Apple Account né un identificativo del dispositivo o pubblicitario, e si azzera se reinstalli l'app. Non vengono inviati importi, titoli, esercenti, messaggi, file, modello del dispositivo, sistema operativo o posizione, e Mixpanel non ricava la posizione dal tuo indirizzo IP. Le statistiche non sono collegate alla tua identità e non sono usate per pubblicità o tracciamento.", "Puoi disattivarle in qualsiasi momento in Impostazioni › Sicurezza › Condividi utilizzo anonimo. Disattivandole vengono eliminati anche l'identificativo e le statistiche non ancora inviate."] },
      { title: "2. Dati sul tuo dispositivo", paragraphs: ["Tutto ciò che inserisci è salvato localmente sul tuo iPhone e, se usi l'app per Apple Watch, trasferito direttamente tra iPhone e orologio. Puoi eliminare tutti i dati in qualsiasi momento dall'app o eliminando l'app."] },
      { title: "3. Sincronizzazione iCloud e condivisione in famiglia (facoltative)", paragraphs: ["Se attivi la sincronizzazione iCloud, i tuoi dati sono salvati nel tuo database iCloud privato fornito da Apple. Solo i dispositivi con il tuo Account Apple possono leggerli; lo sviluppatore non vi ha accesso.", "Se usi la condivisione in famiglia, le voci e gli obiettivi che scegli di condividere sono salvati nel tuo iCloud e visibili alle persone che inviti. Puoi interrompere la condivisione in qualsiasi momento. Per iCloud vale l'informativa sulla privacy di Apple."] },
      { title: "4. Tassi di cambio", paragraphs: ["Per convertire le valute, Kumbi scarica una tabella pubblica dei tassi giornalieri dal servizio Frankfurter (api.frankfurter.dev), che pubblica i tassi della Banca Centrale Europea. La richiesta non contiene informazioni su di te o sulle tue voci. Come per ogni richiesta Internet, il fornitore vede il tuo indirizzo IP. Puoi disattivarla usando tassi manuali.", "Dalla versione 3.1, se usi gli investimenti, Kumbi scarica anche i prezzi di oro, argento, platino e cripto da Gold-API (api.gold-api.com) e Frankfurter. I prezzi attuali vengono sempre richiesti tutti insieme, qualunque cosa tu possieda. Per un grafico dei prezzi o il simulatore, la richiesta a Frankfurter contiene l'asset mostrato o il giorno scelto e la tua valuta principale. Importi e quantità possedute non vengono mai inviati. Questi fornitori vedono il tuo indirizzo IP; i tassi manuali disattivano anche queste richieste."] },
      { title: "5. Loghi delle banche (dalla versione 3.1)", paragraphs: ["Per mostrare il logo di una banca che aggiungi, Kumbi carica l'immagine dal servizio Logo.dev (img.logo.dev). La richiesta contiene l'indirizzo web pubblico della banca, ad esempio “intesasanpaolo.com”. Il tuo IBAN, i dati del conto, gli importi e i nomi che scrivi non vengono mai inviati. Logo.dev riceve anche il tuo indirizzo IP e l'ora della richiesta e può quindi vedere che da quell'indirizzo IP è stato chiesto il logo di quella banca.", "Dalla versione 3.2 Kumbi carica allo stesso modo i loghi degli abbonamenti più noti, come Netflix. Il nome che scrivi viene confrontato sul tuo dispositivo con un elenco interno all'app; solo se il servizio è presente ne viene inviato l'indirizzo web pubblico, ad esempio “netflix.com”. Logo.dev può quindi vedere che da quell'indirizzo IP è stato chiesto il logo di quel servizio. La stessa impostazione disattiva entrambi i tipi di loghi.", "Secondo la sua informativa sulla privacy, Logo.dev elimina i registri delle richieste entro 120 giorni, conserva i registri di sicurezza fino a 400 giorni, li usa per fornire, proteggere e migliorare il servizio, non vende dati personali e può trattare i dati negli USA: https://www.logo.dev/privacy. Puoi disattivare i loghi in qualsiasi momento in Impostazioni › Aspetto › Loghi delle banche; Kumbi mostrerà le iniziali e non invierà queste richieste."] },
      { title: "6. Fotocamera, Face ID e notifiche", paragraphs: ["La fotocamera è usata solo quando scansioni uno scontrino; l'immagine è elaborata sul dispositivo e non viene salvata né caricata. Face ID è gestito da iOS: Kumbi sa solo se l'autenticazione è riuscita. I promemoria sono notifiche locali programmate sul dispositivo."] },
      { title: "7. Intelligenza sul dispositivo", paragraphs: ["Riconoscimento degli scontrini, assistente e suggerimenti di categoria usano i framework di Apple sul dispositivo. I tuoi dati non vengono inviati a noi né a servizi di IA di terzi.", "I messaggi della banca che incolli, condividi o passi da un'automazione di Comandi Rapidi e gli estratti conto che importi (PDF, CSV, screenshot) vengono letti sul dispositivo. Il loro contenuto non viene mai caricato."] },
      { title: "8. Acquisti", paragraphs: ["Abbonamenti e acquisti sono gestiti da Apple. Non riceviamo il tuo nome, i dati di pagamento o le informazioni dell'Account Apple; sappiamo solo quanto descritto di seguito.", "Per sbloccare Pro e ripristinare gli acquisti, Kumbi usa RevenueCat, che riceve la cronologia dei tuoi acquisti in Kumbi, un identificatore casuale e il Paese ricavato dal tuo indirizzo IP e, dove consentito, un token di Apple che indica se l’installazione proviene da una campagna Apple Ads. Non riceve nomi, dati di pagamento o le tue voci. Usiamo questi dati per gestire gli abbonamenti e sapere quanti ne vengono venduti."] },
      { title: "9. Backup ed esportazione", paragraphs: ["I file di backup ed esportazione sono creati sul tuo dispositivo e salvati o condivisi solo dove scegli tu. I backup protetti da password sono cifrati con AES-256-GCM; non possiamo recuperare una password dimenticata."] },
      { title: "10. Minori", paragraphs: ["Kumbi non è rivolta a minori di 13 anni e non raccoglie consapevolmente dati da loro, né da chiunque altro.", "Dalla versione 3.2: dove una legge lo richiede, Kumbi chiede ad Apple la tua fascia d’età (meno di 13, 13–15, 16–17 oppure 18 e oltre), mai la data di nascita. È conservata solo sul tuo dispositivo, non in iCloud né nei backup, e non è condivisa con nessuno. Finché non arriva la risposta, le statistiche d’uso e l’attribuzione degli acquisti ad Apple Ads restano disattivate; sotto i 18 anni restano sempre disattivate e sotto i 13 non vengono richiesti nemmeno i loghi delle banche."] },
      { title: "11. Modifiche e contatti", paragraphs: ["Se questa informativa cambia, aggiorneremo questa pagina e la data indicata sopra. Domande? Scrivi a support@ardasnturk.com."] },
    ],
    termsTitle: "Condizioni d'uso",
    termsIntro:
      "Kumbi ti è concessa in licenza secondo il Contratto di licenza standard per l'utente finale di Apple (EULA) e le condizioni seguenti.",
    termsSections: [
      { title: "1. Licenza", paragraphs: ["L'uso di Kumbi è regolato dall'EULA standard di Apple: https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"] },
      { title: "2. Abbonamenti Kumbi Pro", paragraphs: ["Kumbi Pro è disponibile come abbonamento a rinnovo automatico (mensile, trimestrale o annuale) o come acquisto a vita una tantum. Il pagamento viene addebitato sul tuo Account Apple alla conferma dell'acquisto o al termine della prova gratuita.", "Gli abbonamenti si rinnovano automaticamente se non vengono annullati almeno 24 ore prima della fine del periodo in corso. Puoi gestire o annullare gli abbonamenti nelle impostazioni dell'Account Apple. La parte non utilizzata della prova gratuita decade con l'acquisto di un abbonamento. I rimborsi sono gestiti da Apple."] },
      { title: "3. Nessuna consulenza finanziaria", paragraphs: ["Kumbi ti aiuta a registrare e capire le tue spese. Non fornisce consulenza finanziaria, fiscale o sugli investimenti. I tassi di cambio sono indicativi e possono differire da quelli della tua banca."] },
      { title: "4. I tuoi dati", paragraphs: ["I tuoi dati ti appartengono. Sei responsabile dei backup, ad esempio con la sincronizzazione iCloud o con le funzioni di esportazione e backup."] },
      { title: "5. Contatti", paragraphs: ["Domande su queste condizioni: support@ardasnturk.com."] },
    ],
  },
  support: {
    title: "Assistenza",
    intro: "Qualcosa non funziona o hai un'idea per migliorare Kumbi? Ci farebbe piacere sentirti.",
    emailLabel: "Scrivici",
    emailHint: "Se segnali un problema, indica il modello di iPhone e la versione di iOS. Non inviare mai password o dati bancari.",
    topics: [
      { title: "Ripristina acquisti", text: "Apri Impostazioni › Kumbi Pro nell'app e tocca “Ripristina acquisti”. Usa lo stesso Account Apple con cui hai acquistato Pro." },
      { title: "Sincronizzazione iCloud", text: "Assicurati di aver effettuato l'accesso a iCloud su ogni dispositivo. Attiva Kumbi › Impostazioni › Sincronizzazione iCloud su ogni dispositivo." },
      { title: "Apple Watch", text: "Dopo l'installazione apri Kumbi sull'iPhone una volta, così l'orologio riceve valuta e categorie." },
      { title: "Passare a un nuovo iPhone", text: "Usa la sincronizzazione iCloud oppure crea un backup in Impostazioni › Backup e apri il file sul nuovo iPhone." },
    ],
  },
};
