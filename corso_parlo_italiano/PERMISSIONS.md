# Richieste di attivazione: regole del progetto pilota

Queste regole Realtime Database negano ogni accesso non esplicitamente
consentito. Per ora il database serve solo a gestire email approvate, richieste
di attivazione e profili. Non abilita unità, compiti, risposte in diretta o
materiali didattici. Non caricare file del corso: le regole del database non
proteggono HTML, PDF, audio e video pubblicati a indirizzi pubblici.

## Flusso di registrazione

1. Un amministratore inserisce nella pagina admin l’indirizzo Google comunicato
   dallo studente. La voce viene salvata in `/approvedEmails/{emailKey}`.
2. Lo studente accede con Google. Il sito usa l’email verificata fornita da
   Firebase Authentication, non un indirizzo libero inserito dall’utente.
3. Se l’email è autorizzata ma non esiste ancora un profilo, il sito mostra il
   modulo per nome e cognome. Il database associa la richiesta all’UID
   autenticato e accetta una sola richiesta in attesa per UID.
4. La richiesta appare nella pagina admin con nome, email e UID. Un
   amministratore verifica che corrisponda ai dati ricevuti dalla scuola e
   sceglie il tipo di profilo. Per uno studente sceglie online, a distanza o
   autonomo; online/a distanza richiedono un gruppo, mentre autonomo non ne
   richiede uno e consente di specificare le unità acquistate.
5. L’amministratore attiva il profilo. Il record viene creato sotto l’UID
   Firebase; per un insegnante viene anche registrata l’assegnazione al gruppo.
   L’email approvata viene disattivata per impedire nuove richieste duplicate.
   Lo studente può poi accedere di nuovo.

Non vengono inviate notifiche email. Le richieste sono visibili nella pagina
amministrativa. Un utente con email non approvata viene disconnesso e
reindirizzato alla pagina contatti.

## Autorizzazioni e dati

- Solo un utente autenticato con il custom claim
  `auth.token.admin == true` può leggere l’elenco delle richieste, modificare
  le email approvate o creare e modificare profili.
- Il claim admin va assegnato a un UID da un ambiente fidato; non si concede
  tramite il sito o un campo del profilo.
- Un utente può leggere soltanto il proprio profilo e la richiesta associata
  al proprio UID. L’email della richiesta deve corrispondere all’email
  verificata nel token Firebase.
- Un utente può creare solo la richiesta sotto il proprio UID, solo se la sua
  email verificata è autorizzata e non esiste già una richiesta. Non può
  modificare la richiesta dopo averla inviata né attribuirsi ruoli.
- Le email autorizzate possono essere lette dal proprietario autenticato della
  stessa email o da un amministratore; solo gli amministratori possono
  modificarle.
- La validazione dei profili consente i ruoli `student` e `teacher`; i dati
  inviati dal modulo non possono creare un profilo admin.
- Lo strumento admin verifica il claim nell’interfaccia, ma la protezione
  effettiva è applicata dalle regole Firebase.

## Test e limiti

Esegui i test locali indipendenti da Firebase con:

```sh
node --test corso_parlo_italiano/permissions.test.cjs
```

I test locali verificano la logica prevista per email approvate, token email
verificati, richieste duplicate, profili e limiti dei ruoli. Non eseguono il
motore di regole Firebase. Prima di pubblicare queste nuove regole nella
Console, simulare almeno: richiesta consentita dall’email approvata; richiesta
negata a un UID diverso; richiesta negata senza email verificata; profilo
creabile dall’admin; profilo non creabile dallo studente. La vecchia regola
radice `.read: false` e `.write: false` deve restare invariata.

Le regole incluse in `database.rules.json` sono il set minimo per questo
flusso pilota. Non applicarle se la Console contiene modifiche più recenti non
presenti nel repository: prima confrontare e integrare le regole.
