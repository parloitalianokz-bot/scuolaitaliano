# Regole di accesso per il progetto pilota

Queste regole di Realtime Database negano ogni accesso per impostazione
predefinita. Proteggono i dati nel database, ma non i file HTML, PDF, audio o
video pubblicati a indirizzi pubblici. Non caricare i materiali del corso
finché non è pronto un servizio che li protegga separatamente.

## Identità e dati attendibili

- Firebase Authentication identifica l’utente tramite UID. L’indirizzo email e
  i dati salvati nel browser non sono credenziali sufficienti per autorizzare
  un’operazione.
- L’unico modo per riconoscere un amministratore è il custom claim
  `auth.token.admin == true`. Dopo che i tre account approvati avranno
  effettuato l’accesso, il claim dovrà essere assegnato ai rispettivi UID da un
  ambiente fidato che usa Firebase Admin SDK. Non assegnarlo dal browser e non
  salvare in questo repository una chiave di service account.
- Uno studente o insegnante può superare il controllo iniziale solo se il
  profilo `/profiles/{uid}` esiste, il ruolo è `student` o `teacher` e l’email
  del profilo coincide con quella dell’account Google autenticato. Se il
  profilo manca o non corrisponde, la sessione viene chiusa e l’utente torna
  alla pagina contatti del sito.
- Solo gli amministratori possono modificare `/profiles/{uid}`. Per gli
  studenti i campi previsti sono `role`, `mode`, `active`, `groupId`
  (facoltativo), `reachedThroughOrder` e `purchasedThroughOrder`. Il valore
  zero indica che non è stata raggiunta o acquistata alcuna unità.
- `/staffGroups/{teacherUid}/{groupId} = true` assegna un insegnante a un
  gruppo. Solo gli amministratori possono leggere o modificare queste
  assegnazioni.
- `/catalog/unitOrder/{unitId}` associa l’ID di un’unità alla sua posizione
  progressiva, a partire da 1 (per esempio `000: 1`, `001: 2`). Solo gli
  amministratori possono modificare il catalogo.
- `/groups/{groupId}/settings/enabledThroughOrder` indica fino a quale unità
  cumulativa è arrivato il gruppo. Gli amministratori e gli insegnanti
  assegnati possono aumentare questo limite.

## Permessi per ruolo

- **Amministratori:** possono gestire profili, limiti dei gruppi, assegnazioni
  degli insegnanti, impostazioni delle attività in diretta, compiti e
  correzioni.
- **Insegnanti assegnati:** possono vedere gli studenti e il lavoro dei gruppi
  a loro assegnati, correggere i compiti privati e impostare se le risposte
  condivise mostrano il nome dell’autore.
- **Studenti online attivi:** possono accedere alle unità abilitate per il
  proprio gruppo e scrivere risposte condivise durante le attività in diretta.
- **Studenti a distanza attivi:** possono accedere alle unità e leggere le
  risposte condivise, ma non possono scrivere nelle attività in diretta.
- **Studenti online o a distanza disattivati:** conservano l’accesso ai dati
  del gruppo solo fino all’unità registrata in `reachedThroughOrder`. Non
  possono inviare nuove risposte condivise o nuovi compiti.
- **Studenti autonomi:** possono accedere solo al proprio lavoro individuale,
  entro il limite `purchasedThroughOrder`. Non possono accedere ai gruppi,
  alle attività in diretta, alle correzioni degli insegnanti o ai compiti.
- I compiti online e a distanza sono privati: li possono leggere lo studente,
  gli amministratori e gli insegnanti assegnati al suo gruppo. Solo un
  amministratore o un insegnante assegnato può scrivere una correzione.
- Per impostazione predefinita, l’interfaccia mostra i nomi degli autori delle
  risposte condivise. Un amministratore o l’insegnante assegnato può impostare
  `/groups/{groupId}/live/{unitId}/visibility` su `anonymous` per nasconderli.
  Questa impostazione riguarda la visualizzazione: non rende accessibili agli
  altri studenti i profili personali.

## Test locali e limiti

Esegui i test indipendenti da Firebase con:

```sh
node --test corso_parlo_italiano/permissions.test.cjs
```

I casi di test coprono accessi anonimi, amministratori e insegnanti assegnati,
limiti delle unità di gruppo, studenti disattivati, scrittura in diretta per
online e distanza, limiti di acquisto degli autonomi, privacy dei profili,
compiti e correzioni.

`policy-model.cjs` è un modello di riferimento locale, non il motore che
esegue le regole Firebase. Prima di pubblicare o applicare le regole al
progetto Firebase, occorre eseguire casi equivalenti di accesso consentito e
negato con l’emulatore Realtime Database. L’emulatore non è installato
nell’ambiente attuale.
