COCCOLAI — BETA IBRIDA (pacchetto preparatorio)

COSA CONTIENE
- Frontend COCCOLAI con grafica e cinque percorsi originali.
- Collegamento predisposto per chiamare un backend AI.
- Fallback locale: se l'AI non risponde o non è configurata, il percorso mostra il feedback predefinito.
- cloudflare-worker/worker.js: backend da pubblicare su Cloudflare Workers.
- cloudflare-worker/wrangler.jsonc: configurazione Worker.

STATO
Questo pacchetto NON è ancora una beta AI pubblicata. L'endpoint API è vuoto in config.js.
Per attivare l'AI occorre pubblicare il Worker su Cloudflare, configurare OPENAI_API_KEY come SECRET e inserire l'URL del Worker in config.js.
Non inserire mai la chiave OpenAI nei file del sito/GitHub.

PUBBLICAZIONE FRONTEND
I file index.html, styles.css, app.js e config.js vanno nella cartella principale del repository GitHub coccolai.
Il file README può essere sostituito con questo, se desiderato.
Non caricare la cartella cloudflare-worker dentro GitHub Pages come se fosse il backend: il Worker va pubblicato separatamente.

BACKEND CLOUDFLARE
1. Creare un Worker chiamato coccolai-feedback.
2. Pubblicare cloudflare-worker/worker.js con la configurazione wrangler.jsonc.
3. Nelle impostazioni del Worker aggiungere OPENAI_API_KEY come Secret (non come variabile pubblica).
4. Facoltativamente impostare OPENAI_MODEL come variabile non segreta, se si vuole usare un modello diverso.
5. Copiare l'URL pubblico del Worker.
6. Inserire in config.js: window.COCCOLAI_CONFIG = { apiUrl: 'https://NOME-WORKER.ACCOUNT.workers.dev' };

NOTA SULLA SICUREZZA E SULLA BETA
- Il backend limita le richieste all'origine GitHub Pages del progetto, ma questo NON è un sistema completo anti-abuso: prima di una beta ampia servono rate limiting e monitoraggio.
- Le risposte AI sono generate a partire dalle sei risposte dell'utente. Non vengono salvate dal Worker da questo codice.
- La chiamata Responses API usa store:false; controllare comunque le impostazioni e i termini di conservazione dei dati del proprio account API.
- Lo storico del browser rimane in localStorage: non è cifrato, non è sincronizzato e non è un account personale.
- Il form Tally è separato e non è ancora collegato automaticamente al database dell'app.
- Prima di una diffusione pubblica più ampia occorrono informativa privacy, base giuridica, gestione dei diritti, retention, test di sicurezza e valutazione GDPR.
- Il modello predefinito nel Worker è gpt-6.3-astra; verificare che sia abilitato nel progetto API. È possibile configurare OPENAI_MODEL.
