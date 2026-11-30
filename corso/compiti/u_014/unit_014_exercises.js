// Catalogo compiti — Unità 14: Il nuovo direttore (A1 · IT / RU)
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};
window.HOMEWORK_EXERCISES_CATALOG["14"] = {
  unitNumber: 14,
  unitSlug: "u_014",
  unitTitle: "Unità 14 · Il nuovo direttore",
  level: "A1",
  description: "Sette sessioni: cinque progressive e due di consolidamento. Le attività chiuse sono autocorreggibili; le produzioni aperte richiedono la revisione dell’insegnante.",
  sessions: [
    { number: 1, title: "Sessione 1 · Il racconto e i personaggi" },
    { number: 2, title: "Sessione 2 · Il presente e la durata" },
    { number: 3, title: "Sessione 3 · Articoli e preposizioni" },
    { number: 4, title: "Sessione 4 · Sapere o potere?" },
    { number: 5, title: "Sessione 5 · Volere, dovere e fare una professione" },
    { number: 6, title: "Consolidamento 1 · Comprensione e grammatica" },
    { number: 7, title: "Consolidamento 2 · Produzione e ripasso finale" }
  ],
  defaultExerciseIds: ["u014_s1_comprensione", "u014_s1_lessico", "u014_s1_produzione"],
  exercises: [
    {
      id: "u014_s1_comprensione", unitNumber: 14, sessionNumber: 1, tier: "Base",
      tierLabel: "Sessione 1 · Comprensione", type: "multiple_choice",
      title: "1.1 Comprendi il racconto / Пойми рассказ",
      instructions: "Scegli la risposta corretta secondo il racconto. / Выбери правильный ответ по рассказу.",
      items: [
        { id: "q1", prompt: "Da quanto tempo Marcello non lavora?", options: [{ value: "a", label: "Da un mese" }, { value: "b", label: "Da due anni" }, { value: "c", label: "Da due giorni" }], answers: ["b"], explanation: "Nel testo: «Non lavora da due anni»." },
        { id: "q2", prompt: "Perché Marcello ha bisogno di un lavoro?", options: [{ value: "a", label: "Deve pagare l’affitto e comprare un vestito" }, { value: "b", label: "Vuole viaggiare" }, { value: "c", label: "Deve aiutare gli amici" }], answers: ["a"], explanation: "Marcello deve pagare l’affitto e comprare un vestito nuovo." },
        { id: "q3", prompt: "Con chi prende un appuntamento?", options: [{ value: "a", label: "Con il direttore generale" }, { value: "b", label: "Con il capo del personale" }, { value: "c", label: "Con la segretaria" }], answers: ["b"], explanation: "Telefona alla ditta e prende un appuntamento con il capo del personale." },
        { id: "q4", prompt: "Come arriva al colloquio?", options: [{ value: "a", label: "In anticipo e ben vestito" }, { value: "b", label: "In ritardo, con un vestito vecchio e sporco" }, { value: "c", label: "In ritardo, ma elegante" }], answers: ["b"], explanation: "Arriva in ritardo, con un vestito vecchio e sporco e la barba lunga." }
      ]
    },
    {
      id: "u014_s1_lessico", unitNumber: 14, sessionNumber: 1, tier: "Elementare",
      tierLabel: "Sessione 1 · Lessico", type: "gap_fill",
      title: "1.2 Completa con le parole del racconto / Заполни словами из рассказа",
      instructions: "Completa ogni frase con la parola mancante. / Вставь пропущенное слово.",
      items: [
        { id: "g1", before: "Marcello è ", after: " e cerca un lavoro.", answers: ["disoccupato"], explanation: "Disoccupato significa che non ha un lavoro." },
        { id: "g2", before: "Deve pagare l’", after: " dell’appartamento.", answers: ["affitto"], explanation: "L’affitto è il denaro pagato per abitare in un appartamento." },
        { id: "g3", before: "Alla ditta prende un appuntamento per un ", after: ".", answers: ["colloquio"], explanation: "Il colloquio è l’incontro per parlare di un possibile lavoro." },
        { id: "g4", before: "Marcello arriva all’appuntamento in ", after: ".", answers: ["ritardo"], explanation: "Essere in ritardo significa arrivare dopo l’ora stabilita." }
      ]
    },
    {
      id: "u014_s1_produzione", unitNumber: 14, sessionNumber: 1, tier: "Produzione",
      tierLabel: "Sessione 1 · Produzione", type: "open_response",
      title: "1.3 Riassumi l’inizio / Кратко перескажи начало",
      instructions: "Scrivi 3–4 frasi su Marcello e sul motivo per cui cerca lavoro. / Напиши 3–4 предложения о Марчелло и о том, почему он ищет работу.",
      items: [{ id: "p1", title: "Marcello cerca lavoro", prompt: "Usa almeno: disoccupato, da due anni, affitto, vestito nuovo." }]
    },

    {
      id: "u014_s2_presente", unitNumber: 14, sessionNumber: 2, tier: "Base",
      tierLabel: "Sessione 2 · Presente", type: "multiple_choice",
      title: "2.1 Scegli la forma al presente / Выбери форму настоящего времени",
      instructions: "Scegli la forma corretta del verbo. / Выбери правильную форму глагола.",
      items: [
        { id: "q1", prompt: "Io ___ un lavoro.", options: [{ value: "a", label: "cerca" }, { value: "b", label: "cerco" }, { value: "c", label: "cercano" }], answers: ["b"], explanation: "Con io, cercare diventa cerco." },
        { id: "q2", prompt: "Gli amici ___ Marcello.", options: [{ value: "a", label: "chiamano" }, { value: "b", label: "chiama" }, { value: "c", label: "chiamate" }], answers: ["a"], explanation: "Gli amici è un soggetto plurale: chiamano." },
        { id: "q3", prompt: "Lei ___ usare il computer?", options: [{ value: "a", label: "sa" }, { value: "b", label: "sai" }, { value: "c", label: "sanno" }], answers: ["a"], explanation: "Nella forma di cortesia Lei si usa la terza persona singolare: sa." },
        { id: "q4", prompt: "Marcello e gli amici ___ al bar.", options: [{ value: "a", label: "va" }, { value: "b", label: "vanno" }, { value: "c", label: "andate" }], answers: ["b"], explanation: "Marcello e gli amici equivale a loro: vanno." }
      ]
    },
    {
      id: "u014_s2_durata", unitNumber: 14, sessionNumber: 2, tier: "Intermedio",
      tierLabel: "Sessione 2 · Completamento", type: "gap_fill",
      title: "2.2 Completa le forme verbali / Заполни формы глаголов",
      instructions: "Scrivi la forma corretta al presente. / Напиши правильную форму настоящего времени.",
      items: [
        { id: "g1", before: "Marcello ", after: " (cercare) un lavoro.", answers: ["cerca"], explanation: "Marcello = lui; cercare al presente: cerca." },
        { id: "g2", before: "Gli amici gli ", after: " (dire) che una ditta cerca impiegati.", answers: ["dicono"], explanation: "Gli amici = loro; dire al presente: dicono." },
        { id: "g3", before: "Io ", after: " (telefonare) alla ditta.", answers: ["telefono"], explanation: "Con io, telefonare diventa telefono." },
        { id: "g4", before: "Lei ", after: " (sapere) parlare italiano?", answers: ["sa"], explanation: "La forma di cortesia Lei richiede sa." }
      ]
    },
    {
      id: "u014_s2_produzione", unitNumber: 14, sessionNumber: 2, tier: "Produzione",
      tierLabel: "Sessione 2 · Produzione", type: "open_response",
      title: "2.3 Racconta che cosa succede / Расскажи, что происходит",
      instructions: "Scrivi 4 frasi al presente usando almeno due soggetti diversi. / Напиши 4 предложения в настоящем времени, используй как минимум два разных подлежащих.",
      items: [{ id: "p1", title: "La telefonata", prompt: "Racconta che cosa fanno gli amici e che cosa fa Marcello." }]
    },

    {
      id: "u014_s3_articoli", unitNumber: 14, sessionNumber: 3, tier: "Base",
      tierLabel: "Sessione 3 · Articoli e lessico", type: "multiple_choice",
      title: "3.1 Scegli l’articolo corretto / Выбери правильный артикль",
      instructions: "Completa mentalmente la frase e scegli l’articolo corretto. / Выбери правильный артикль.",
      items: [
        { id: "q1", prompt: "___ appartamento", options: [{ value: "a", label: "il" }, { value: "b", label: "l’" }, { value: "c", label: "lo" }], answers: ["b"], explanation: "Appartamento è maschile e inizia per vocale: l’appartamento." },
        { id: "q2", prompt: "___ ditta importante", options: [{ value: "a", label: "un’" }, { value: "b", label: "uno" }, { value: "c", label: "una" }], answers: ["c"], explanation: "Ditta è femminile: una ditta." },
        { id: "q3", prompt: "___ amici chiamano Marcello.", options: [{ value: "a", label: "Gli" }, { value: "b", label: "I" }, { value: "c", label: "Le" }], answers: ["a"], explanation: "Amici inizia con vocale: al plurale si usa gli amici." },
        { id: "q4", prompt: "___ colloquio è domani.", options: [{ value: "a", label: "La" }, { value: "b", label: "Il" }, { value: "c", label: "L’" }], answers: ["b"], explanation: "Colloquio è maschile e inizia con consonante: il colloquio." }
      ]
    },
    {
      id: "u014_s3_preposizioni", unitNumber: 14, sessionNumber: 3, tier: "Intermedio",
      tierLabel: "Sessione 3 · Preposizioni", type: "gap_fill",
      title: "3.2 Completa con la preposizione / Заполни предлогом",
      instructions: "Inserisci la preposizione corretta. / Вставь правильный предлог.",
      items: [
        { id: "g1", before: "Marcello ha bisogno ", after: " un lavoro.", answers: ["di"], explanation: "La costruzione è avere bisogno di qualcosa." },
        { id: "g2", before: "Telefona ", after: " ditta.", answers: ["alla"], explanation: "Telefono a + la ditta = telefono alla ditta." },
        { id: "g3", before: "Prende un appuntamento ", after: " il capo del personale.", answers: ["con"], explanation: "Si prende un appuntamento con una persona." },
        { id: "g4", before: "Va ", after: " festeggiare al bar.", answers: ["a"], explanation: "Andare a + infinito: va a festeggiare." }
      ]
    },
    {
      id: "u014_s3_produzione", unitNumber: 14, sessionNumber: 3, tier: "Produzione",
      tierLabel: "Sessione 3 · Produzione", type: "open_response",
      title: "3.3 Descrivi l’appuntamento / Опиши встречу",
      instructions: "Scrivi 3–4 frasi usando almeno due articoli e due preposizioni. / Напиши 3–4 предложения, используя минимум два артикля и два предлога.",
      items: [{ id: "p1", title: "Il colloquio", prompt: "Racconta dove va Marcello, con chi parla e quando arriva." }]
    },

    {
      id: "u014_s4_sapere_potere", unitNumber: 14, sessionNumber: 4, tier: "Base",
      tierLabel: "Sessione 4 · Significato", type: "multiple_choice",
      title: "4.1 Sapere o potere? / Умение или возможность?",
      instructions: "Scegli il verbo che esprime il significato indicato. / Выбери глагол по смыслу.",
      items: [
        { id: "q1", prompt: "Per dire che una persona ha imparato a guidare, usiamo…", options: [{ value: "a", label: "sapere + infinito" }, { value: "b", label: "potere + infinito" }], answers: ["a"], explanation: "Sapere + infinito indica un’abilità appresa." },
        { id: "q2", prompt: "La piscina è chiusa: oggi non ___ nuotare.", options: [{ value: "a", label: "so" }, { value: "b", label: "posso" }], answers: ["b"], explanation: "La piscina chiusa crea un’impossibilità: potere." },
        { id: "q3", prompt: "Marcello non ___ usare il computer.", options: [{ value: "a", label: "sa" }, { value: "b", label: "può" }], answers: ["a"], explanation: "La frase parla di una capacità che Marcello non ha: sapere." },
        { id: "q4", prompt: "In classe gli studenti non ___ usare il telefonino.", options: [{ value: "a", label: "sanno" }, { value: "b", label: "possono" }], answers: ["b"], explanation: "Qui si parla di permesso: potere." }
      ]
    },
    {
      id: "u014_s4_coniugazione", unitNumber: 14, sessionNumber: 4, tier: "Intermedio",
      tierLabel: "Sessione 4 · Coniugazione", type: "gap_fill",
      title: "4.2 Completa con sapere o potere / Заполни sapere или potere",
      instructions: "Coniuga sapere o potere al presente in base al significato. / Проспрягай sapere или potere по смыслу.",
      items: [
        { id: "g1", before: "Io ", after: " cucinare molto bene. (abilità)", answers: ["so"], explanation: "Io + sapere: so; si parla di un’abilità." },
        { id: "g2", before: "Oggi Federico non ", after: " andare in bicicletta: nevica. (possibilità)", answers: ["può"], explanation: "La neve impedisce l’attività: potere, lui = può." },
        { id: "g3", before: "Tu ", after: " parlare russo? (abilità)", answers: ["sai"], explanation: "Tu + sapere: sai." },
        { id: "g4", before: "Noi non ", after: " entrare: la porta è chiusa. (possibilità)", answers: ["possiamo"], explanation: "Noi + potere: possiamo." }
      ]
    },
    {
      id: "u014_s4_produzione", unitNumber: 14, sessionNumber: 4, tier: "Produzione",
      tierLabel: "Sessione 4 · Produzione", type: "open_response",
      title: "4.3 Parla delle tue abilità / Расскажи о своих умениях",
      instructions: "Scrivi 4 frasi: due abilità con sapere e due possibilità o impossibilità con potere. / Напиши 4 предложения: два умения с sapere и две возможности/невозможности с potere.",
      items: [{ id: "p1", title: "Che cosa sai e puoi fare?", prompt: "Usa almeno una frase negativa e una forma diversa da io." }]
    },

    {
      id: "u014_s5_modali", unitNumber: 14, sessionNumber: 5, tier: "Base",
      tierLabel: "Sessione 5 · Verbi modali", type: "multiple_choice",
      title: "5.1 Scegli il verbo modale / Выбери модальный глагол",
      instructions: "Scegli tra volere, dovere e potere. / Выбери volere, dovere или potere.",
      items: [
        { id: "q1", prompt: "Per esprimere un desiderio usiamo…", options: [{ value: "a", label: "volere" }, { value: "b", label: "dovere" }, { value: "c", label: "potere" }], answers: ["a"], explanation: "Volere esprime volontà o desiderio." },
        { id: "q2", prompt: "Per esprimere una necessità usiamo…", options: [{ value: "a", label: "potere" }, { value: "b", label: "dovere" }, { value: "c", label: "sapere" }], answers: ["b"], explanation: "Dovere esprime necessità o obbligo." },
        { id: "q3", prompt: "Per chiedere con cortesia: ___ chiudere la finestra?", options: [{ value: "a", label: "Può" }, { value: "b", label: "Sa" }, { value: "c", label: "Deve" }], answers: ["a"], explanation: "Potere si usa per chiedere una possibilità o un permesso; con Lei: può." },
        { id: "q4", prompt: "Marcello ___ farsi la barba prima del colloquio.", options: [{ value: "a", label: "vuole" }, { value: "b", label: "deve" }, { value: "c", label: "può" }], answers: ["b"], explanation: "Prima del colloquio è una necessità: deve." }
      ]
    },
    {
      id: "u014_s5_coniugazione", unitNumber: 14, sessionNumber: 5, tier: "Intermedio",
      tierLabel: "Sessione 5 · Coniugazione", type: "gap_fill",
      title: "5.2 Completa i verbi modali / Заполни модальные глаголы",
      instructions: "Scrivi la forma corretta di volere, dovere o potere. / Напиши правильную форму глагола.",
      items: [
        { id: "g1", before: "Io ", after: " imparare l’italiano. (volere)", answers: ["voglio"], explanation: "Volere con io: voglio." },
        { id: "g2", before: "Tu ", after: " studiare di più. (dovere)", answers: ["devi"], explanation: "Dovere con tu: devi." },
        { id: "g3", before: "Gli amici ", after: " andare in vacanza. (volere)", answers: ["vogliono"], explanation: "Gli amici = loro; volere: vogliono." },
        { id: "g4", before: "Noi ", after: " uscire subito: siamo in ritardo. (dovere)", answers: ["dobbiamo"], explanation: "Noi + dovere: dobbiamo." }
      ]
    },
    {
      id: "u014_s5_produzione", unitNumber: 14, sessionNumber: 5, tier: "Produzione",
      tierLabel: "Sessione 5 · Produzione", type: "open_response",
      title: "5.3 Scegli una professione / Выбери профессию",
      instructions: "Scrivi 4 frasi su una professione che vuoi fare, le abilità necessarie e ciò che devi imparare. / Напиши 4 предложения о профессии, которой хочешь заниматься, нужных умениях и о том, чему нужно научиться.",
      items: [{ id: "p1", title: "Il lavoro che vuoi fare", prompt: "Usa volere, fare una professione, sapere + infinito e dovere." }]
    },

    {
      id: "u014_s6_ripasso", unitNumber: 14, sessionNumber: 6, tier: "Consolidamento",
      tierLabel: "Consolidamento 1 · Ripasso misto", type: "multiple_choice",
      title: "6.1 Ripasso: testo e grammatica / Повторение: текст и грамматика",
      instructions: "Scegli la risposta corretta. / Выбери правильный ответ.",
      items: [
        { id: "q1", prompt: "Marcello non lavora ___ due anni.", options: [{ value: "a", label: "da" }, { value: "b", label: "per" }, { value: "c", label: "a" }], answers: ["a"], explanation: "Da + periodo indica da quanto tempo dura una situazione." },
        { id: "q2", prompt: "Marcello non ___ guidare: non ha imparato.", options: [{ value: "a", label: "può" }, { value: "b", label: "sa" }, { value: "c", label: "vuole" }], answers: ["b"], explanation: "Non ha l’abilità: sapere + infinito." },
        { id: "q3", prompt: "Gli amici ___ a festeggiare al bar.", options: [{ value: "a", label: "va" }, { value: "b", label: "vanno" }, { value: "c", label: "andiamo" }], answers: ["b"], explanation: "Gli amici = loro: vanno." },
        { id: "q4", prompt: "Prima del colloquio Marcello ___ comprare un vestito nuovo.", options: [{ value: "a", label: "deve" }, { value: "b", label: "sa" }, { value: "c", label: "può" }], answers: ["a"], explanation: "Dovere esprime una necessità." },
        { id: "q5", prompt: "Il capo del personale riceve Marcello ___ suo ufficio.", options: [{ value: "a", label: "nel" }, { value: "b", label: "alla" }, { value: "c", label: "con" }], answers: ["a"], explanation: "In + il suo ufficio si contrae in nel suo ufficio." }
      ]
    },
    {
      id: "u014_s6_completamento", unitNumber: 14, sessionNumber: 6, tier: "Consolidamento",
      tierLabel: "Consolidamento 1 · Completamento", type: "gap_fill",
      title: "6.2 Completa il racconto / Заполни рассказ",
      instructions: "Completa le frasi con la forma o la parola corretta. / Вставь подходящую форму или слово.",
      items: [
        { id: "g1", before: "Gli amici ", after: " a Marcello che una ditta cerca impiegati. (dire)", answers: ["dicono"], explanation: "Gli amici = loro: dicono." },
        { id: "g2", before: "Marcello prende un appuntamento ", after: " il capo del personale.", answers: ["con"], explanation: "L’espressione è prendere un appuntamento con qualcuno." },
        { id: "g3", before: "Lei ", after: " usare il computer? (sapere)", answers: ["sa"], explanation: "Forma di cortesia Lei: sa." },
        { id: "g4", before: "Marcello non ", after: " fare il segretario. (potere)", answers: ["può"], explanation: "Lui + potere: può." }
      ]
    },
    {
      id: "u014_s6_produzione", unitNumber: 14, sessionNumber: 6, tier: "Consolidamento",
      tierLabel: "Consolidamento 1 · Produzione", type: "open_response",
      title: "6.3 Spiega il finale / Объясни концовку",
      instructions: "Scrivi 4–5 frasi per spiegare il finale ironico del racconto. / Напиши 4–5 предложений и объясни ироничную концовку рассказа.",
      items: [{ id: "p1", title: "Perché Marcello diventa direttore?", prompt: "Usa sapere, potere e almeno una frase con perché." }]
    },

    {
      id: "u014_s7_ripasso", unitNumber: 14, sessionNumber: 7, tier: "Consolidamento",
      tierLabel: "Consolidamento 2 · Ripasso finale", type: "multiple_choice",
      title: "7.1 Verifica finale / Итоговая проверка",
      instructions: "Scegli una risposta per ogni domanda. / Выбери ответ на каждый вопрос.",
      items: [
        { id: "q1", prompt: "Quale frase indica un’abilità?", options: [{ value: "a", label: "So cucinare." }, { value: "b", label: "Posso entrare?" }, { value: "c", label: "Devo partire." }], answers: ["a"], explanation: "Sapere + infinito esprime un’abilità." },
        { id: "q2", prompt: "Quale frase esprime un obbligo?", options: [{ value: "a", label: "Voglio partire." }, { value: "b", label: "Devo studiare." }, { value: "c", label: "So nuotare." }], answers: ["b"], explanation: "Dovere esprime obbligo o necessità." },
        { id: "q3", prompt: "Quale frase usa correttamente la forma di cortesia?", options: [{ value: "a", label: "Lei sai guidare?" }, { value: "b", label: "Lei sa guidare?" }, { value: "c", label: "Lei sanno guidare?" }], answers: ["b"], explanation: "La forma di cortesia Lei concorda con la terza persona singolare: sa." },
        { id: "q4", prompt: "Qual è la forma corretta?", options: [{ value: "a", label: "Gli amici vuole partire." }, { value: "b", label: "Gli amici vogliono partire." }, { value: "c", label: "Gli amici vogliamo partire." }], answers: ["b"], explanation: "Gli amici = loro; volere: vogliono." }
      ]
    },
    {
      id: "u014_s7_completamento", unitNumber: 14, sessionNumber: 7, tier: "Consolidamento",
      tierLabel: "Consolidamento 2 · Trasformazione", type: "gap_fill",
      title: "7.2 Completa il ripasso / Заполни повторение",
      instructions: "Scrivi la forma corretta del verbo tra parentesi. / Напиши правильную форму глагола в скобках.",
      items: [
        { id: "g1", before: "Io ", after: " parlare italiano. (sapere)", answers: ["so"], explanation: "Sapere con io: so." },
        { id: "g2", before: "Tu ", after: " finire il lavoro oggi? (potere)", answers: ["puoi"], explanation: "Potere con tu: puoi." },
        { id: "g3", before: "Noi ", after: " imparare una nuova professione. (volere)", answers: ["vogliamo"], explanation: "Volere con noi: vogliamo." },
        { id: "g4", before: "Loro ", after: " arrivare puntuali. (dovere)", answers: ["devono"], explanation: "Dovere con loro: devono." }
      ]
    },
    {
      id: "u014_s7_produzione", unitNumber: 14, sessionNumber: 7, tier: "Consolidamento",
      tierLabel: "Consolidamento 2 · Produzione finale", type: "open_response",
      title: "7.3 Il tuo progetto professionale / Твои профессиональные планы",
      instructions: "Scrivi un breve testo di 6–8 frasi sul lavoro che fai o vorresti fare. / Напиши текст из 6–8 предложений о своей работе или о профессии, которой хотел(а) бы заниматься.",
      items: [{ id: "p1", title: "Il mio lavoro e le mie abilità", prompt: "Usa almeno una volta sapere, potere, volere e dovere. La risposta sarà valutata dall’insegnante." }]
    }
  ]
};
