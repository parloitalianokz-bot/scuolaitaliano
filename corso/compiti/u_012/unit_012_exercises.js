// Catalogo esercizi — Unità 12 · Consolidamento 1 e 2
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};
window.HOMEWORK_EXERCISES_CATALOG["12"] = {
  unitNumber: 12,
  unitSlug: "u_012",
  unitTitle: "Unità 12 · Consolidamento 1",
  level: "A1.1",
  description: "Scheda di consolidamento: luoghi, abitudini e creatività. Preposizioni di luogo, presente indicativo, piacere e vita personale. / Повторение: места, привычки и творчество. Предлоги места, настоящее время, глагол piacere и личная жизнь.",
  sessions: [
    { number: 4, title: "Consolidamento 1 · Luoghi, abitudini e creatività" },
    { number: 5, title: "Consolidamento 2 · Inviti, messaggi e punti di vista" }
  ],
  defaultExerciseIds: ["u012_c1_es1_identikit", "u012_c1_es2_weekend", "u012_c1_es3_ritratto"],
  exercises: [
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
