// Catalogo esercizi — Unità 12
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};

function createSessionExercise(id, sessionNumber, title, instructions, prompt) {
  return {
    id,
    unitNumber: 12,
    sessionNumber,
    tier: "Sessione",
    tierLabel: `Sessione ${sessionNumber} · Esercizio guidato`,
    type: "open_response",
    title,
    instructions: `${instructions}\n\nRisposta aperta: revisione dell’insegnante.`,
    items: [{ id: "answer", title, prompt }]
  };
}

window.HOMEWORK_EXERCISES_CATALOG["12"] = {
  unitNumber: 12,
  unitSlug: "u_012",
  unitTitle: "Unità 12 · I fratelli gemelli",
  level: "A1.1",
  customComposerEnabled: false,
  description: "I fratelli gemelli: comprensione, luoghi, presente indicativo, andare e venire.",
  sessions: [
    { number: 1, title: "Sessione 1 · I fratelli gemelli" },
    { number: 2, title: "Sessione 2 · Stare + gerundio e ci" },
    { number: 3, title: "Sessione 3 · Venire, andare e da solo/a" },
    { number: 4, title: "Consolidamento 1 · Luoghi, abitudini e creatività" },
    { number: 5, title: "Consolidamento 2 · Inviti, messaggi e punti di vista" }
  ],
  defaultExerciseIds: ["u012_c1_es1_identikit", "u012_c1_es2_weekend", "u012_c1_es3_ritratto"],
  exercises: [
    createSessionExercise(
      "u012_s1_es1_comprensione", 1, "1. Comprensione: i fratelli gemelli",
      "Rispondi alle domande sul racconto dei tre fratelli.",
      "Chi sono Paolo, Marcello e Massimiliano? Dove abitano e che cosa fanno? Descrivi le differenze tra loro e racconta che cosa succede alla fine."
    ),
    createSessionExercise(
      "u012_s1_es2_luoghi", 1, "2. I luoghi della storia",
      "Ripercorri gli spostamenti e i luoghi frequentati dai tre fratelli.",
      "Scrivi almeno cinque frasi usando luoghi ed espressioni come all’università, in pizzeria, in discoteca, in piscina, in palestra, in biblioteca e a casa."
    ),
    createSessionExercise(
      "u012_s1_es3_diario", 1, "3. Una giornata nel diario",
      "Racconta una giornata di uno dei tre fratelli al presente indicativo.",
      "Scegli Paolo, Marcello o Massimiliano e scrivi un breve diario: che cosa fa durante la settimana e che cosa fa nel tempo libero?"
    ),
    createSessionExercise(
      "u012_s1_es4_giulia", 1, "4. Giulia racconta i fratelli",
      "Immagina che Giulia presenti i tre fratelli a un’amica.",
      "Scrivi un breve testo in prima persona come se fossi Giulia. Usa il presente indicativo e descrivi almeno due attività di ciascun fratello."
    ),
    createSessionExercise(
      "u012_s1_es5_caccia_errore", 1, "5. Caccia all’errore",
      "Correggi le frasi sul racconto, facendo attenzione alla persona del verbo e alle informazioni.",
      "Scrivi tre frasi sul racconto: inserisci in ciascuna un errore intenzionale. Poi riscrivi le tre frasi nella forma corretta."
    ),
    createSessionExercise(
      "u012_s1_es6_settimana_tipo", 1, "6. La mia settimana tipo",
      "Descrivi le tue abitudini usando il presente indicativo e i luoghi dell’unità.",
      "Scrivi 5–6 frasi sulla tua settimana: dove vai, che cosa fai dopo il lavoro o lo studio e che cosa fai nel weekend?"
    ),
    createSessionExercise(
      "u012_s2_es1_chat", 2, "1. Una chat: che cosa stai facendo?",
      "Rispondi a un amico usando stare + gerundio.",
      "Scrivi una breve chat: saluta, dì dove sei e che cosa stai facendo. Aggiungi una domanda per sapere che cosa sta facendo il tuo amico."
    ),
    createSessionExercise(
      "u012_s2_es2_domande", 2, "2. Domande sulle attività",
      "Formula domande con gli interrogativi adatti e rispondi con frasi complete.",
      "Scrivi quattro coppie domanda-risposta usando: dove, quando, come e con chi. In almeno due risposte usa andare."
    ),
    createSessionExercise(
      "u012_s2_es3_ci", 2, "3. Ci = in quel luogo",
      "Usa la particella ci per non ripetere il luogo già nominato.",
      "Scrivi quattro coppie di frasi: nomina prima un luogo (per esempio la piscina o il cinema), poi rispondi usando ci e una forma di andare."
    ),
    createSessionExercise(
      "u012_s2_es4_gerundio_andare", 2, "4. Stare + gerundio e andare",
      "Descrivi un movimento in corso usando stare + gerundio di andare.",
      "Completa con frasi tue: io sto andando…, tu stai andando…, lui/lei sta andando…, noi stiamo andando…, voi state andando…, loro stanno andando…"
    ),
    createSessionExercise(
      "u012_s2_es5_caccia_errore", 2, "5. Caccia all’errore: azioni in corso",
      "Individua e correggi gli errori nell’uso di stare + gerundio, andare e ci.",
      "Scrivi tre frasi con un errore intenzionale sui temi della sessione e poi riportale corrette. Spiega brevemente una delle correzioni."
    ),
    createSessionExercise(
      "u012_s2_es6_dialogo", 2, "6. Dialogo tra amici",
      "Scrivi un breve dialogo usando stare + gerundio, andare e ci.",
      "Crea un dialogo di sei battute: due amici si chiedono che cosa stanno facendo e decidono dove andare. Usa ci almeno una volta."
    ),
    createSessionExercise(
      "u012_s3_es1_chat", 3, "1. Chat: programmi per il fine settimana",
      "Organizza un’uscita con un amico usando andare e venire.",
      "Scrivi una chat di almeno quattro battute per organizzare un’uscita. Invita l’amico e rispondi usando correttamente andare o venire."
    ),
    createSessionExercise(
      "u012_s3_es2_reazioni", 3, "2. Reazioni e inviti",
      "Rispondi a inviti e proposte con frasi naturali.",
      "Scrivi tre risposte: accetta un invito, rifiutalo spiegando il motivo e proponi un’altra attività. Usa venire o andare."
    ),
    createSessionExercise(
      "u012_s3_es3_da_solo", 3, "3. Da solo o in compagnia?",
      "Parla delle attività che fai da solo/a e di quelle che fai con altre persone.",
      "Scrivi cinque frasi sul tuo tempo libero usando da solo/a almeno una volta e indicando con chi vai nei luoghi che frequenti."
    ),
    createSessionExercise(
      "u012_s3_es4_ordine_chat", 3, "4. Metti in ordine il dialogo",
      "Ricostruisci un dialogo coerente tra due amici che organizzano un’uscita.",
      "Scrivi un dialogo di sei battute nell’ordine corretto: saluto, proposta, invito, risposta, accordo sul luogo e saluto finale. Usa andare e venire."
    ),
    createSessionExercise(
      "u012_s3_es5_deittici", 3, "5. Da qui o da lì?",
      "Scegli andare o venire in base al punto di vista di chi parla.",
      "Scrivi quattro coppie di frasi sulla stessa destinazione: in una la persona parla da un luogo diverso, nell’altra parla dal luogo verso cui si dirige l’interlocutore."
    ),
    createSessionExercise(
      "u012_s3_es6_produzione", 3, "6. Racconto personale",
      "Racconta i tuoi programmi e le tue abitudini usando i verbi di movimento.",
      "Scrivi 5–6 frasi su dove vai nel tempo libero, con chi ci vai e quando preferisci restare a casa. Usa andare, venire e da solo/a."
    ),
    {
      id: "u012_c1_es1_identikit",
      unitNumber: 12,
      sessionNumber: 4,
      tier: "Consolidamento",
      tierLabel: "Consolidamento 1 · Comprensione ludica",
      type: "matching",
      title: "1. Identikit misterioso: chi dei tre gemelli parla?",
      instructions: "🇮🇹 Leggi i 6 brevi pensieri e abbina ciascuno al gemello che parla: Paolo, Marcello o Massimiliano.\n\n🇷🇺 Прочитайте 6 коротких мыслей и определите, кто из братьев говорит: Паоло, Марчелло или Массимилиано.",
      options: [
        { value: "paolo", label: "Paolo" },
        { value: "marcello", label: "Marcello" },
        { value: "massimiliano", label: "Massimiliano" }
      ],
      items: [
        { id: "thought1", prompt: "«Stasera non torno a casa a cena: c’è una nuova pizzeria in centro e dopo vado a ballare con i miei amici!»", answers: ["paolo"] },
        { id: "thought2", prompt: "«Finalmente domani è domenica! Niente piscina e niente palestra: resto a casa a riposare». ", answers: ["marcello"] },
        { id: "thought3", prompt: "«A me piace molto l’arte: oggi pomeriggio vado al museo e stasera vado a teatro». ", answers: ["massimiliano"] },
        { id: "thought4", prompt: "«La mattina vado all’università come i miei fratelli, ma il pomeriggio corro al parco o nuoto». ", answers: ["marcello"] },
        { id: "thought5", prompt: "«In discoteca c’è troppa musica alta: io preferisco leggere in salotto insieme alla mia ragazza». ", answers: ["massimiliano"] },
        { id: "thought6", prompt: "«Il venerdì sera non vado allo stadio e non studio: vado al cinema con la mia compagnia!»", answers: ["paolo"] }
      ]
    },
    {
      id: "u012_c1_es2_weekend",
      unitNumber: 12,
      sessionNumber: 4,
      tier: "Produzione guidata",
      tierLabel: "Consolidamento 1 · Associazione creativa (revisione docente)",
      type: "open_response",
      title: "2. Il weekend perfetto... e il weekend disastroso!",
      instructions: "🇮🇹 Crea due programmi opposti: per ogni coppia scegli l’attività che preferisci. Poi scrivi 2 frasi usando invece o però. Risposta aperta: revisione dell’insegnante.\n\n🇷🇺 Составьте два противоположных плана выходных: в каждой паре выберите занятие, которое вам больше нравится. Затем напишите 2 предложения со словами invece или però. Ответ проверит преподаватель.",
      items: [
        { id: "choice1", title: "Programma 1", prompt: "🇮🇹 Scegli un’attività: in pizzeria con gli amici ↔ a casa a cucinare da solo/a.\n\n🇷🇺 Выберите занятие." },
        { id: "choice2", title: "Programma 2", prompt: "🇮🇹 Scegli un’attività: al cinema o a teatro ↔ allo stadio o in palestra.\n\n🇷🇺 Выберите занятие." },
        { id: "choice3", title: "Programma 3", prompt: "🇮🇹 Scegli un’attività: in libreria / al museo ↔ in discoteca fino a tardi.\n\n🇷🇺 Выберите занятие." },
        { id: "choice4", title: "Programma 4", prompt: "🇮🇹 Scegli un’attività: in montagna / al parco ↔ in centro a fare shopping.\n\n🇷🇺 Выберите занятие." }
      ]
    },
    {
      id: "u012_c1_es3_ritratto",
      unitNumber: 12,
      sessionNumber: 4,
      tier: "Produzione guidata",
      tierLabel: "Consolidamento 1 · Produzione personale (revisione docente)",
      type: "open_response",
      title: "3. Una persona che conosco bene",
      instructions: "🇮🇹 Pensa a un amico, un familiare o un collega molto diverso da te. Scrivi 4 o 5 frasi (40–50 parole) per raccontare dove va nel tempo libero e che cosa gli/le piace fare. L’insegnante leggerà il tuo ritratto! Risposta aperta: revisione dell’insegnante.\n\n🇷🇺 Подумайте о друге, родственнике или коллеге, который сильно отличается от вас. Напишите 4–5 предложений (40–50 слов) о том, куда он/она ходит в свободное время и что любит делать. Преподаватель проверит ваш текст.",
      items: [
        {
          id: "portrait",
          title: "Подсказки",
          prompt: "Come si chiama e che cosa fa durante la settimana (lavora in ufficio, studia all’università...)? Dove va nel weekend (in palestra, in piscina, al ristorante, al cinema, a teatro...)? Ci va da solo/a o con qualcuno? Che cosa non fa mai?"
        }
      ]
    },
    {
      id: "u012_c2_es1_prospettiva",
      unitNumber: 12,
      sessionNumber: 5,
      tier: "Consolidamento",
      tierLabel: "Consolidamento 2 · Andare o venire",
      type: "matching",
      title: "1. Andare o venire? Scegli la forma giusta",
      instructions: "🇮🇹 Leggi ogni situazione e scegli dal menu a tendina la forma giusta tra andare e venire in base a con chi parli e alla direzione del movimento.\n\n🇷🇺 Прочитайте каждую ситуацию и выберите из выпадающего списка правильный глагол (andare или venire) в зависимости от того, с кем вы говорите и куда направлено движение.",
      inlineText: true,
      groupPairs: true,
      preserveOptionOrder: true,
      emptyOptionLabel: "— scegli —",
             items: [
         { id: "perspective1a", sectionTitle: "1. Il mare in estate", before: "a) Parli a Milano con un tuo collega (che non viene in vacanza con te): «Ogni anno ad agosto io e la mia famiglia ", after: " al mare in Puglia».", options: [{ value: "andiamo", label: "andiamo" }, { value: "veniamo", label: "veniamo" }], answers: "andiamo" },
         { id: "perspective1b", lineBreakBefore: true, before: "b) Parli con il bagnino della spiaggia in Puglia dove fai le vacanze: «Ogni anno ad agosto io e la mia famiglia ", after: " qui al mare!»", options: [{ value: "andiamo", label: "andiamo" }, { value: "veniamo", label: "veniamo" }], answers: "veniamo" },
         { id: "perspective2a", paragraphBreakBefore: true, sectionTitle: "2. La festa di compleanno", before: "a) Inviti un tuo compagno di corso alla festa a casa tua: «Sabato sera faccio una festa a casa mia: ", after: " anche tu?»", options: [{ value: "vai", label: "vai" }, { value: "vieni", label: "vieni" }], answers: "vieni" },
         { id: "perspective2b", lineBreakBefore: true, before: "b) Racconti a tuo fratello che Marco non partecipa alla festa a casa di Luca: «Sabato Luca fa una festa a casa sua, ma Marco non ", after: ", perché lavora e io non so cosa fare». ", options: [{ value: "va", label: "va" }, { value: "viene", label: "viene" }], answers: "va" },
         { id: "perspective3a", paragraphBreakBefore: true, sectionTitle: "3. La pizzeria venerdì sera", before: "a) Racconti a un amico le tue abitudini (senza invitarlo): «Di solito il venerdì sera io e Paolo ", after: " in pizzeria in centro».", options: [{ value: "andiamo", label: "andiamo" }, { value: "veniamo", label: "veniamo" }], answers: "andiamo" },
         { id: "perspective3b", lineBreakBefore: true, before: "b) Telefoni a Giulia per invitarla a uscire con voi: «Stasera io e Paolo usciamo: ", after: " in pizzeria con noi?»", options: [{ value: "vai", label: "vai" }, { value: "vieni", label: "vieni" }], answers: "vieni" },
         { id: "perspective4a", paragraphBreakBefore: true, sectionTitle: "4. L’ufficio", before: "a) Sei a casa e parli con tua sorella della tua collega Anna: «Oggi Anna non ", after: " in ufficio, perché ha mal di testa».", options: [{ value: "va", label: "va" }, { value: "viene", label: "viene" }], answers: "va" },
         { id: "perspective4b", lineBreakBefore: true, before: "b) Sei in ufficio e telefoni a un cliente che deve passare da te: «Buongiorno signor Rossi, oggi ", after: " nel nostro ufficio alle tre?»", options: [{ value: "va", label: "va" }, { value: "viene", label: "viene" }], answers: "viene" },
         { id: "perspective5a", paragraphBreakBefore: true, sectionTitle: "5. Il viaggio a Roma", before: "a) Scrivi un messaggio a un tuo amico che abita a Roma: «Ciao Luca! Il mese prossimo io e mia moglie ", after: " a Roma per tre giorni!»", options: [{ value: "andiamo", label: "andiamo" }, { value: "veniamo", label: "veniamo" }], answers: "veniamo" },
         { id: "perspective5b", lineBreakBefore: true, before: "b) Parli con il tuo vicino di casa ad Almaty del tuo prossimo viaggio: «Il mese prossimo io e mia moglie ", after: " a Roma per tre giorni!»", options: [{ value: "andiamo", label: "andiamo" }, { value: "veniamo", label: "veniamo" }], answers: "andiamo" }
       ]
    },
    {
      id: "u012_c2_es2_messaggi",
      unitNumber: 12,
      sessionNumber: 5,
      tier: "Produzione guidata",
      tierLabel: "Consolidamento 2 · Completamento creativo (revisione docente)",
      type: "open_response",
      title: "2. Messaggi vocali al volo!",
      instructions: "🇮🇹 Rispondi a questi 4 messaggi su WhatsApp in modo personale e naturale. Usa almeno una volta stare + gerundio, una volta ci e una volta da solo / da sola.\n\n🇷🇺 Ответьте на эти 4 сообщения в WhatsApp естественно и от своего лица. Используйте хотя бы один раз stare + gerundio, один раз ci и один раз da solo / da sola.",
      whatsappResponses: true,
      items: [
        { id: "message1", title: "Amico", prompt: "«Ciao! Dove sei e che cosa stai facendo in questo momento?»" },
        { id: "message2", title: "Amico", prompt: "«Stasera andiamo al cinema in centro: vieni con noi o vai da qualche altra parte?»" },
        { id: "message3", title: "Amico", prompt: "«Tu vai spesso in palestra o in piscina? Con chi ci vai di solito?»" },
        { id: "message4", title: "Amico", prompt: "«Domani pomeriggio sono libero: andiamo a prendere un caffè insieme?»" }
      ]
    },
    {
      id: "u012_c2_es3_dialogo",
      unitNumber: 12,
      sessionNumber: 5,
      tier: "Produzione guidata",
      tierLabel: "Consolidamento 2 · Mini-dialogo creativo (revisione docente)",
      type: "open_response",
      title: "3. Invita un amico italiano per il fine settimana!",
             instructions: "🇮🇹 Un tuo amico italiano viene nella tua città per il weekend. La prima battuta dell’amico è già scritta: completa il dialogo con 5 battute (3 tue e 2 dell’amico) per organizzare dove andare sabato sera e domenica pomeriggio. Usa venire, andare, ci e le preposizioni giuste! L’insegnante leggerà e commenterà il tuo dialogo.\n\n🇷🇺 Ваш итальянский друг приезжает в ваш город на выходные. Первая реплика друга уже написана: дополните диалог ещё 5 репликами (3 ваши и 2 друга), чтобы договориться, куда пойти в субботу вечером и в воскресенье днём. Используйте venire, andare, ci и правильные предлоги! Преподаватель прочитает и прокомментирует ваш диалог.",
              chatExercise: {
          title: "Weekend in città",
          subtitle: "chat privata · online",
          date: "Questo fine settimana",
          messages: [
            { sender: "Amico (già scritto)", side: "left", text: "Ciao {studentName}! Cosa facciamo nel weekend?", personalizeStudentName: true },
            { sender: "Tu", side: "right", input: "dialogue1" },
            { sender: "Amico", side: "left", input: "dialogue2" },
            { sender: "Tu", side: "right", input: "dialogue3" },
            { sender: "Amico", side: "left", input: "dialogue4" },
            { sender: "Tu", side: "right", input: "dialogue5" }
          ]
        },
        items: [
          { id: "dialogue1", title: "Tu", prompt: "Scrivi il tuo messaggio…" },
          { id: "dialogue2", title: "Amico", prompt: "Scrivi il messaggio dell’amico…" },
          { id: "dialogue3", title: "Tu", prompt: "Scrivi il tuo messaggio…" },
          { id: "dialogue4", title: "Amico", prompt: "Scrivi il messaggio dell’amico…" },
          { id: "dialogue5", title: "Tu", prompt: "Scrivi il tuo messaggio…" }
        ]
    }
  ]
};
