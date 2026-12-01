// Catalogo compiti — Unità 14: Il nuovo direttore (A1 · IT / RU)
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};
window.HOMEWORK_EXERCISES_CATALOG["14"] = {
  unitNumber: 14,
  unitSlug: "u_014",
  unitTitle: "Unità 14 · Il nuovo direttore",
  level: "A1",
  description: "Sette sessioni: cinque progressive e due di consolidamento. Le attività chiuse sono autocorreggibili; le produzioni aperte richiedono la revisione dell’insegnante.",
  sessions: [
         { number: 1, title: "Tema 1 · Il racconto e la ricerca di lavoro" },
     { number: 2, title: "Tema 2 · La telefonata e le azioni al presente" },
     { number: 3, title: "Tema 3 · L’appuntamento e il colloquio" },
     { number: 4, title: "Tema 4 · Capacità e possibilità: sapere o potere?" },
     { number: 5, title: "Tema 5 · Progetti professionali: volere e dovere" },
     { number: 6, title: "Consolidamento 1 · Sintesi e interferenze" },
           { number: 7, title: "Consolidamento 2 · Simulazione comunicativa" },
      { number: 8, title: "Compito pilota · Il lavoro e le capacità" }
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
      items: [        { id: "p1", title: "Gli amici e Marcello / Друзья и Марчелло", prompt: "Racconta che cosa fanno gli amici e che cosa fa Marcello. / Расскажи, что делают друзья и что делает Марчелло." }]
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
       items: [{ id: "p1", title: "Il colloquio / Собеседование", prompt: "Racconta dove va Marcello, con chi parla e quando arriva. / Расскажи, куда идёт Марчелло, с кем разговаривает и когда приходит." }]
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

// Estensione del catalogo: conserva gli ID e gli item già assegnati, aggiungendo
// attività compatibili con i motori di esercizio e con la revisione esistente.
(() => {
     const catalog = window.HOMEWORK_EXERCISES_CATALOG["14"];
   const byId = new Map(catalog.exercises.map(ex => [ex.id, ex]));

   catalog.exercises.push(
     {
       id: "u014_s8_scelta", unitNumber: 14, sessionNumber: 8, tier: "Base",
       tierLabel: "Sessione 8 · Compito pilota", type: "multiple_choice",
       title: "8.1 Scegli la forma corretta / Выбери правильную форму",
       instructions: "Leggi ogni frase completa e scegli la risposta corretta. / Прочитай предложения и выбери правильный ответ.",
       items: [
         { id: "q1", prompt: "Io ___ un lavoro perché ho bisogno di soldi.", options: [{ value: "a", label: "cerco" }, { value: "b", label: "cerca" }, { value: "c", label: "cercano" }], answers: ["a"] },
         { id: "q2", prompt: "Tu non ___ da due anni.", options: [{ value: "a", label: "lavorano" }, { value: "b", label: "lavori" }, { value: "c", label: "lavora" }], answers: ["b"] },
         { id: "q3", prompt: "Marcello ___ la barba lunga.", options: [{ value: "a", label: "hanno" }, { value: "b", label: "hai" }, { value: "c", label: "ha" }], answers: ["c"] },
         { id: "q4", prompt: "Noi ___ al bar con gli amici.", options: [{ value: "a", label: "festeggiamo" }, { value: "b", label: "festeggiano" }, { value: "c", label: "festeggia" }], answers: ["a"] },
         { id: "q5", prompt: "Gli amici ___ un bel vestito.", options: [{ value: "a", label: "ha" }, { value: "b", label: "hanno" }, { value: "c", label: "abbiamo" }], answers: ["b"] },
         { id: "q6", prompt: "Lei non ___ fare niente.", options: [{ value: "a", label: "sai" }, { value: "b", label: "so" }, { value: "c", label: "sa" }], answers: ["c"] }
       ]
     },
     {
       id: "u014_s8_completa", unitNumber: 14, sessionNumber: 8, tier: "Intermedio",
       tierLabel: "Sessione 8 · Compito pilota", type: "gap_fill",
       title: "8.2 Completa le frasi / Заполни предложения",
       instructions: "Scrivi la forma corretta del verbo tra parentesi. / Напиши правильную форму глагола в скобках.",
       items: [
         { id: "g1", before: "Gli amici ", after: " insieme a Marcello al bar. (festeggiare)", answers: ["festeggiano"] },
         { id: "g2", before: "Il capo del personale ", after: " a fare domande. (cominciare)", answers: ["comincia"] },
         { id: "g3", before: "Io ", after: " alla ditta per prendere un appuntamento. (telefonare)", answers: ["telefono"] },
         { id: "g4", before: "Marcello non ", after: " usare il computer. (sapere)", answers: ["sa"] }
       ]
     },
     {
       id: "u014_s8_risposta", unitNumber: 14, sessionNumber: 8, tier: "Produzione",
       tierLabel: "Sessione 8 · Compito pilota", type: "open_response",
       title: "8.3 Rispondi con frasi complete / Ответь полными предложениями",
       instructions: "Scrivi una o due frasi complete per ogni richiesta. L’insegnante rivedrà ogni risposta. / Напиши одно или два полных предложения. Преподаватель проверит каждый ответ.",
       items: [
         { id: "p1", title: "Le tue capacità / Твои умения", prompt: "Che cosa sai fare e che cosa vuoi imparare? / Что ты умеешь делать и чему хочешь научиться?" },
         { id: "p2", title: "Un appuntamento / Встреча", prompt: "Scrivi una frase in cui telefoni alla ditta per prendere un appuntamento. / Напиши предложение о звонке в компанию, чтобы договориться о встрече." }
       ]
     }
   );

   const legacyAdditions = {
    1: {
      mc: "u014_s1_comprensione", gap: "u014_s1_lessico", open: "u014_s1_produzione",
      mcItems: [
        ["Che cosa fa Marcello la sera prima del colloquio?", "Va a festeggiare al bar", ["Compra un appartamento", "Incontra il direttore generale"], "Festeggia con gli amici al bar."],
        ["Che cosa succede ai suoi ultimi soldi?", "Li spende al bar", ["Li usa per il vestito", "Li dà al capo del personale"], "Nel racconto Marcello spende al bar gli ultimi soldi."]
      ],
      gapItems: [
        ["Gli amici chiamano Marcello e gli dicono che una ", ".", "ditta"],
        ["Marcello prende un appuntamento con il capo del ", ".", "personale"]
      ],
      openItems: [
        ["La telefonata degli amici", "Spiega quale notizia danno gli amici a Marcello."],
        ["L’appuntamento", "Indica con chi prende appuntamento Marcello e per quale motivo."],
        ["La sera al bar", "Racconta che cosa fa Marcello la sera prima del colloquio."],
        ["Il giorno dopo", "Descrivi come arriva Marcello all’appuntamento."],
        ["Una causa e una conseguenza", "Spiega perché Marcello cerca lavoro e che cosa fa dopo aver ricevuto la notizia."]
      ]
    },
         2: {
       mc: "u014_s2_presente", gap: "u014_s2_durata", open: "u014_s2_produzione",
              mcItems: [
         ["Quale frase ha il soggetto plurale? / В каком предложении подлежащее стоит во множественном числе?", "Gli amici chiamano Marcello", ["Marcello cerca un lavoro", "Io telefono alla ditta"], "Gli amici è un soggetto plurale: il verbo è chiamano."]
       ],
       gapItems: [
         ["Gli amici ", " (festeggiare) insieme a Marcello al bar.", "festeggiano", "La forma di festeggiare con gli amici è festeggiano."],
         ["Il capo del personale comincia a fare ", " domande.", "le", "Davanti al nome plurale femminile domande si usa l’articolo le."]
       ],
       openItems: [
         ["Una frase con Marcello / Предложение с Марчелло", "Scrivi una frase con Marcello e una con gli amici, usando il presente. / Напиши предложение о Марчелло и предложение о друзьях, используя настоящее время."],
         ["La ditta / Компания", "Descrivi al presente che cosa cerca la ditta e che cosa fa Marcello. / Опиши в настоящем времени, кого ищет компания и что делает Марчелло."],
         ["La telefonata / Телефонный разговор", "Racconta la telefonata usando almeno tre verbi al presente. / Расскажи о телефонном разговоре, используя не менее трёх глаголов в настоящем времени."],
         ["Prima e dopo la telefonata / До и после звонка", "Descrivi in 3 frasi che cosa fa Marcello prima e dopo la telefonata. / Опиши в трёх предложениях, что Марчелло делает до и после телефонного разговора."],
         ["Domande e risposte / Вопросы и ответы", "Formula una domanda con Lei e rispondi usando una forma verbale al presente. / Задай вопрос с Lei и ответь, используя форму глагола в настоящем времени."]
       ]
    },
    3: {
      mc: "u014_s3_articoli", gap: "u014_s3_preposizioni", open: "u014_s3_produzione",
      mcItems: [
        ["Completa: «Marcello telefona ___ ditta». ", "alla", ["nel", "con la"], "A + la si contrae in alla."],
        ["Completa: «Il capo riceve Marcello ___ suo ufficio». ", "nel", ["alla", "con"], "In + il diventa nel."]
      ],
      gapItems: [
        ["Marcello ha bisogno ", " un lavoro.", "di"],
        ["Prende un appuntamento ", " il capo ", "con", "del personale"]
      ],
             openItems: [
         ["La telefonata alla ditta / Звонок в компанию", "Racconta la telefonata usando almeno due preposizioni. / Расскажи о телефонном разговоре, используя не менее двух предлогов."],
         ["Il colloquio / Собеседование", "Descrivi dove va Marcello e con chi parla. / Опиши, куда идёт Марчелло и с кем разговаривает."],
         ["Al bar / В баре", "Scrivi due frasi usando le espressioni al bar e con gli amici. / Напиши два предложения, используя выражения «в баре» и «с друзьями»."],
         ["Nel suo ufficio / В его кабинете", "Descrivi dove riceve il capo del personale Marcello e che cosa fa. / Опиши, где руководитель отдела кадров принимает Марчелло и что он делает."],
         ["Articoli e preposizioni / Артикли и предлоги", "Scrivi un breve resoconto con almeno due articoli e due preposizioni dell’unità. / Напиши короткий рассказ, используя не менее двух артиклей и двух предлогов из этого раздела."]
       ]
    },
    4: {
      mc: "u014_s4_sapere_potere", gap: "u014_s4_coniugazione", open: "u014_s4_produzione",
      mcItems: [
        ["Una persona ha imparato a cucinare: quale frase è adatta?", "Sa cucinare", ["Può cucinare perché la porta è aperta", "Deve cucinare"], "Sapere + infinito esprime un’abilità acquisita."],
        ["Il museo è chiuso: che cosa diciamo?", "Oggi non possiamo entrare", ["Oggi non sappiamo entrare", "Oggi vogliamo entrare"], "Potere esprime possibilità o impossibilità legata alla situazione."]
      ],
      gapItems: [
        ["Marta ", " parlare tre lingue. (abilità)", "sa"],
        ["La porta è chiusa: noi non ", " entrare. (possibilità)", "possiamo"]
      ],
      openItems: [
        ["Le tue abilità", "Descrivi due cose che sai fare usando sapere + infinito."],
        ["Una possibilità", "Descrivi una cosa che oggi puoi o non puoi fare e spiega perché."],
        ["Un permesso", "Formula una richiesta cortese usando potere."],
        ["Sapere o potere?", "Scrivi una frase con sapere e una con potere, chiarendo la differenza di significato."],
        ["Colloquio di lavoro", "Immagina una domanda sulle tue abilità e rispondi con una frase completa."]
      ]
    },
    5: {
      mc: "u014_s5_modali", gap: "u014_s5_coniugazione", open: "u014_s5_produzione",
      mcItems: [
        ["Per esprimere un desiderio usiamo quale verbo?", "volere", ["dovere", "sapere"], "Volere esprime volontà o desiderio."],
        ["«Sono in ritardo: ___ uscire subito». Qual è la forma corretta?", "devo", ["voglio", "so"], "Dovere esprime necessità o obbligo; con io è devo."]
      ],
      gapItems: [
        ["Anna ", " fare l’interprete: parla quattro lingue. (volere)", "vuole"],
        ["Noi ", " studiare per il colloquio. (dovere)", "dobbiamo"]
      ],
      openItems: [
        ["Una professione", "Indica quale professione vuoi fare e perché."],
        ["Le abilità necessarie", "Descrivi due cose che sai fare e che servono per un lavoro."],
        ["Un progetto", "Scrivi che cosa vuoi imparare e che cosa devi fare per riuscirci."],
        ["Un consiglio", "Dai a Marcello due consigli usando dovere."],
        ["La tua settimana", "Descrivi una cosa che vuoi fare, una che devi fare e una che puoi fare."]
      ]
    },
    6: {
      mc: "u014_s6_ripasso", gap: "u014_s6_completamento", open: "u014_s6_produzione",
      mcItems: [
        ["Marcello non ___ usare il computer: non ha questa abilità.", "sa", ["può", "deve"], "L’assenza di un’abilità si esprime con sapere."],
        ["Per il colloquio Marcello ___ comprare un vestito: è necessario.", "deve", ["sa", "vuole"], "Dovere esprime necessità." ]
      ],
      gapItems: [
        ["Marcello non lavora ", " due anni e ha bisogno ", "da", "di un lavoro."],
        ["Gli amici ", " a Marcello che una ditta cerca impiegati.", "dicono"]
      ],
      openItems: [
        ["Riassunto", "Riassumi il racconto usando almeno tre verbi al presente."],
        ["Il colloquio", "Descrivi l’appuntamento con due preposizioni e una forma di sapere o potere."],
        ["Il finale", "Spiega perché il finale del racconto è ironico."],
        ["Le abilità di Marcello", "Indica che cosa Marcello non sa fare e quale conseguenza ha nel colloquio."],
        ["Il tuo giudizio", "Esprimi un’opinione sul finale e motivala con una frase introdotta da perché."]
      ]
    },
    7: {
      mc: "u014_s7_ripasso", gap: "u014_s7_completamento", open: "u014_s7_produzione",
      mcItems: [
        ["Quale frase esprime una possibilità o un permesso?", "Posso entrare?", ["So cucinare", "Devo studiare"], "Potere si usa per possibilità o permesso."],
        ["Quale frase esprime una necessità?", "Dobbiamo partire presto", ["Vogliamo partire presto", "Sappiamo partire presto"], "Dovere esprime necessità o obbligo."]
      ],
      gapItems: [
        ["Io ", " parlare italiano e ", "so", "voglio"],
        ["Loro ", " arrivare puntuali, ma oggi non ", "devono", "possono" ]
      ],
      openItems: [
        ["Il racconto in breve", "Riassumi la storia di Marcello in 4–5 frasi."],
        ["Un colloquio", "Immagina un colloquio di lavoro: scrivi una domanda cortese e una risposta sulle tue abilità."],
        ["Il lavoro ideale", "Descrivi una professione che vuoi fare e le abilità necessarie."],
        ["Piani e obblighi", "Scrivi un breve testo usando volere, dovere e potere al presente."],
        ["Comprendere il finale", "Spiega il finale del racconto e aggiungi una tua interpretazione personale."]
      ]
    }
  };

  const additions = {
    1: {
      vocabulary: [["disoccupato", "non ha un lavoro"], ["affitto", "denaro pagato per abitare in casa"], ["colloquio", "incontro per parlare di un possibile lavoro"], ["in ritardo", "dopo l’ora stabilita"], ["bar", "luogo dove Marcello festeggia con gli amici"]],
      cloze: [["Marcello è ", " e cerca un lavoro.", "disoccupato", "Situazione lavorativa"], ["Non lavora da due ", ".", "anni", "Durata nel racconto"], ["Deve pagare l’", " dell’appartamento.", "affitto", "Spesa per la casa"], ["Prende un appuntamento per un ", ".", "colloquio", "Incontro di lavoro"], ["La sera festeggia al ", " con gli amici.", "bar", "Luogo della festa"], ["Il giorno dopo arriva in ", ".", "ritardo", "Orario dell’appuntamento"]],
      order: ["Marcello è disoccupato e cerca un lavoro.", "Deve pagare l’affitto dell’appartamento.", "Gli amici chiamano Marcello.", "La ditta cerca degli impiegati.", "Marcello prende un appuntamento.", "Il giorno dopo arriva in ritardo."],
      comprehension: [["Perché Marcello cerca un lavoro?", "Deve pagare l’affitto", ["Vuole comprare una macchina", "Vuole diventare interprete"], "Il testo dice che deve pagare l’affitto e comprare un vestito."], ["Chi telefona a Marcello?", "I suoi amici", ["Il direttore generale", "La segretaria"], "Sono gli amici a dargli la notizia."], ["Che cosa cerca la ditta?", "Impiegati", ["Appartamenti", "Autisti soltanto"], "La ditta sta cercando degli impiegati."], ["Con chi prende appuntamento?", "Con il capo del personale", ["Con gli amici", "Con il direttore generale"], "L’appuntamento è con il capo del personale."], ["Che cosa spende al bar?", "Gli ultimi soldi", ["Il denaro dell’affitto", "I soldi della ditta"], "La sera spende gli ultimi soldi."], ["Come arriva al colloquio?", "In ritardo e trasandato", ["In anticipo ed elegante", "Puntuale e riposato"], "Arriva in ritardo, con il vestito vecchio e la barba lunga."]],
      functions: [["Ha bisogno di un lavoro", "deve pagare l’affitto"], ["Riceve una notizia", "la ditta cerca impiegati"], ["Organizza un incontro", "prende un appuntamento"], ["Va a parlare per un lavoro", "fa un colloquio"], ["Arriva dopo l’ora", "è in ritardo"], ["Festeggia con gli amici", "va al bar"]]
    },
                   2: {
        vocabulary: [["Io (—) a Marcello.", "telefono"], ["Marcello (—) un lavoro da due anni.", "cerca"], ["Gli amici (—) al bar con Marcello.", "festeggiano"], ["La ditta (—) impiegati.", "cerca"], ["Lei non (—) fare niente?", "sa"], ["Marcello (—) tutti i soldi al bar con gli amici.", "spende"]],
        cloze: [["Marcello ", " un lavoro." , "cerca"], ["Gli amici ", " a Marcello.", "telefonano"], ["Gli amici gli ", " che una ditta cerca impiegati.", "dicono"], ["Io ", " alla ditta.", "telefono"], ["La ditta ", " degli impiegati.", "cerca"], ["Lei non ", " fare niente?", "sa"]],
       order: ["Io telefono subito alla ditta.", "Gli amici dicono una cosa importante.", "La ditta cerca degli impiegati.", "Marcello prende un appuntamento.", "Il capo riceve Marcello nel suo ufficio.", "Gli amici vanno a festeggiare al bar."],
       comprehension: [["Qual è la forma corretta con io?", "Io cerco un lavoro", ["Io cerca un lavoro", "Io cercano un lavoro"], "Io richiede la prima persona singolare: cerco."], ["Quale verbo concorda con gli amici?", "chiamano", ["chiama", "chiamate"], "Gli amici corrisponde a loro."], ["Completa: «Lei ___ parlare italiano?»", "sa", ["sai", "sanno"], "Lei di cortesia concorda con la terza persona singolare."], ["Quale soggetto è plurale?", "Marcello e gli amici", ["Marcello", "la ditta"], "Il soggetto composto richiede il plurale."], ["Completa: «Io ___ alla ditta».", "telefono", ["telefona", "telefonano"], "La forma di io è telefono."], ["Quale frase è corretta?", "La ditta cerca impiegati", ["La ditta cercano impiegati", "La ditta cerco impiegati"], "La ditta è singolare: cerca."]],
      functions: [["io", "cerco"], ["tu", "cerchi"], ["Marcello", "cerca"], ["noi", "cerchiamo"], ["gli amici", "cercano"], ["Lei", "cerca"]]
    },
    3: {
      vocabulary: [["a + la ditta", "alla ditta"], ["a + il bar", "al bar"], ["in + il suo ufficio", "nel suo ufficio"], ["di + il personale", "del personale"], ["con + gli amici", "con gli amici"], ["a + infinito", "a festeggiare"]],
      cloze: [["Marcello telefona ", " ditta.", "alla", "a + la"], ["Prende un appuntamento ", " il capo del personale.", "con", "compagnia"], ["Va ", " festeggiare al bar.", "a", "andare + infinito"], ["Il capo riceve Marcello ", " suo ufficio.", "nel", "in + il"], ["La sera Marcello va ", " bar.", "al", "a + il"], ["Marcello arriva ", " ritardo.", "in", "espressione fissa"]],
      order: ["Marcello telefona alla ditta.", "Prende un appuntamento con il capo.", "Il capo del personale riceve Marcello.", "Marcello va a festeggiare al bar.", "Arriva in ritardo all’appuntamento.", "Ha un grande mal di testa."],
      comprehension: [["Scegli la forma corretta: «telefona ___ ditta»", "alla", ["al", "nel"], "A + la ditta diventa alla ditta."], ["Completa: «festeggiare ___ bar»", "al", ["alla", "nel"], "A + il bar diventa al bar."], ["Dove riceve il capo Marcello?", "Nel suo ufficio", ["Alla ditta degli amici", "Al bar"], "Il racconto dice nel suo ufficio."], ["Quale espressione indica compagnia?", "con gli amici", ["in ritardo", "da due anni"], "Con indica compagnia."], ["Completa: «appuntamento ___ il capo»", "con", ["di", "a"], "Si prende un appuntamento con una persona."], ["Quale forma unisce in + il?", "nel", ["alla", "del"], "In + il si contrae in nel."]],
      functions: [["telefonare", "alla ditta"], ["festeggiare", "al bar"], ["parlare", "con il capo"], ["ricevere qualcuno", "nel proprio ufficio"], ["arrivare", "in ritardo"], ["avere", "mal di testa"]]
    },
    4: {
      vocabulary: [["Io ___ un lavoro perché ho bisogno di soldi. / Я ___ работу, потому что мне нужны деньги.", "cerco"], ["Tu ___ parlare italiano con il capo? / Ты ___ говорить с начальником по-итальянски?", "sai"], ["Marcello non ___ usare il computer. / Марчелло не ___ пользоваться компьютером.", "sa"], ["Noi ___ entrare: la porta è aperta. / Мы ___ войти: дверь открыта.", "possiamo"], ["Gli amici ___ festeggiare al bar. / Друзья ___ отпраздновать в баре.", "vogliono"], ["Lei ___ guidare, signora? / Вы ___ водить машину, синьора?", "sa"]],
      cloze: [["Marcello non ", " usare il computer.", "sa", "abilità che non possiede"], ["La porta è chiusa: non ", " entrare.", "possiamo", "impossibilità"], ["Io ", " cucinare bene.", "so", "abilità"], ["Lei ", " guidare la macchina?", "sa", "domanda cortese sull’abilità"], ["Oggi la piscina è chiusa: non ", " nuotare.", "posso", "impossibilità"], ["Gli studenti non ", " usare il telefono in classe.", "possono", "divieto o permesso"]],
      order: ["So usare il computer.", "Marcello non sa guidare la macchina.", "Oggi non possiamo entrare.", "Lei sa parlare le lingue straniere?", "Gli studenti possono usare il telefono?", "La porta è chiusa e non posso entrare."],
      comprehension: [["«So nuotare» esprime…", "un’abilità", ["un obbligo", "un divieto"], "Sapere + infinito indica un’abilità appresa."], ["«La porta è chiusa, non posso entrare» esprime…", "impossibilità", ["abilità", "desiderio"], "Potere riguarda una possibilità determinata dalla situazione."], ["Quale verbo completa una domanda sulle capacità?", "sa", ["deve", "vuole"], "Si chiede se la persona possiede l’abilità."], ["Quale frase esprime un permesso?", "Potete entrare", ["Sapete entrare", "Dovete entrare"], "Potere può esprimere permesso."], ["Quale frase parla di un’abilità?", "Sanno cucinare", ["Possono uscire adesso", "Devono uscire adesso"], "Sapere + infinito indica capacità."], ["Il museo è chiuso. Oggi noi…", "non possiamo entrare", ["non sappiamo entrare", "non vogliamo entrare"], "La chiusura crea un’impossibilità, non una mancanza di abilità."]],
      functions: [["So cucinare", "abilità"], ["Posso entrare?", "richiesta di permesso"], ["Non può partire: il treno è cancellato", "impossibilità"], ["Sai guidare?", "domanda su un’abilità"], ["Potete sedervi", "permesso"], ["Non sa usare il computer", "mancanza di abilità"]]
    },
    5: {
      vocabulary: [["volere", "desiderio o volontà"], ["dovere", "necessità o obbligo"], ["potere", "possibilità o permesso"], ["sapere", "abilità appresa"], ["voglio fare il cuoco", "progetto professionale"], ["devo studiare", "necessità"]],
      cloze: [["Io ", " imparare l’italiano.", "voglio"], ["Tu ", " studiare per il colloquio.", "devi"], ["Noi ", " uscire presto.", "possiamo"], ["Io ", " alla ditta per prendere un appuntamento.", "telefono"], ["Gli amici ", " andare al bar.", "vogliono"], ["Lei ", " fare una domanda?", "può"]],
      order: ["Voglio fare una professione interessante.", "Devi studiare per il colloquio.", "So parlare due lingue straniere.", "Possiamo lavorare insieme.", "Marcello deve comprare un vestito nuovo.", "Gli amici vogliono festeggiare al bar."],
      comprehension: [["Per esprimere un desiderio scegli…", "volere", ["dovere", "sapere"], "Volere esprime volontà."], ["Per esprimere un obbligo scegli…", "dovere", ["potere", "sapere"], "Dovere esprime necessità o obbligo."], ["Una persona ha imparato a parlare russo: …", "sa parlare russo", ["deve parlare russo", "può parlare russo per abilità"], "L’abilità appresa si esprime con sapere."], ["Vuoi chiedere con cortesia: «___ aiutarmi?»", "Può", ["Deve", "Sa"], "Potere è adatto alla richiesta cortese."], ["«Sono stanco: ___ riposare» indica…", "necessità", ["abilità", "desiderio"], "Dovere può esprimere ciò che è necessario fare."], ["Completa: «Vogliamo ___ una professione»", "fare", ["facciamo", "fatti"], "Volere è seguito dall’infinito senza preposizione."]],
      functions: [["Voglio imparare", "esprimo un desiderio"], ["Devo lavorare", "esprimo un obbligo"], ["Posso uscire?", "chiedo un permesso"], ["So guidare", "descrivo un’abilità"], ["Vuoi fare l’interprete?", "chiedo un progetto"], ["Dobbiamo partire", "indichiamo una necessità"]]
    },
    6: {
      vocabulary: [["da due anni", "durata che continua nel presente"], ["affitto", "spesa per l’appartamento"], ["colloquio", "incontro per un possibile lavoro"], ["sapere + infinito", "abilità"], ["potere + infinito", "possibilità o permesso"], ["dovere + infinito", "obbligo o necessità"]],
      cloze: [["Marcello non lavora ", " due anni.", "da", "durata"], ["Ha bisogno ", " un lavoro.", "di", "avere bisogno di"], ["Gli amici ", " a Marcello una notizia.", "dicono", "dire, loro"], ["Prende appuntamento ", " il capo del personale.", "con", "preposizione"], ["Marcello non ", " usare il computer.", "sa", "abilità"], ["Prima del colloquio ", " comprare un vestito.", "deve", "necessità"]],
      order: ["Marcello cerca un lavoro da due anni.", "Gli amici gli dicono che una ditta cerca impiegati.", "Telefona alla ditta e prende un appuntamento.", "Il capo riceve Marcello nel suo ufficio.", "Marcello non sa usare il computer.", "Alla fine diventa direttore generale."],
      comprehension: [["Perché il finale è ironico?", "Marcello diventa direttore pur non sapendo fare i lavori proposti", ["Perché rifiuta il colloquio", "Perché compra un vestito elegante"], "Il direttore gli propone diversi lavori che Marcello non sa fare e poi lo nomina direttore."], ["Quale forma esprime una capacità?", "sa usare", ["deve usare", "vuole usare"], "Sapere + infinito indica un’abilità."], ["Quale forma indica necessità?", "deve comprare", ["può comprare", "sa comprare"], "Dovere esprime necessità."], ["Quale preposizione completa: «appuntamento ___ il capo»?", "con", ["da", "per"], "L’espressione è prendere un appuntamento con qualcuno."], ["«Non può fare l’autista perché non sa guidare»: la seconda parte esprime…", "la mancanza di un’abilità", ["un desiderio", "un obbligo"], "Non sa guidare indica che non possiede l’abilità."], ["Che cosa cerca la ditta?", "Impiegati", ["Un appartamento", "Un nuovo bar"], "La ditta cerca degli impiegati."]],
      functions: [["Io ___ disoccupato. / Я ___ безработный.", "sono"], ["Tu non ___ da due anni. / Ты не ___ уже два года.", "lavori"], ["Marcello ___ la barba lunga. / У Марчелло ___ длинная борода.", "ha"], ["Noi ___ al bar. / Мы ___ в баре.", "festeggiamo"], ["Gli amici ___ un bel vestito. / На друзьях ___ красивый костюм.", "hanno"], ["Lei non ___ fare niente. / Он ничего не ___ делать.", "sa"]]
    },
    7: {
      vocabulary: [["cercare un lavoro", "fare una ricerca di occupazione"], ["prendere un appuntamento", "fissare un incontro"], ["essere in ritardo", "arrivare dopo l’ora"], ["sapere fare", "avere un’abilità"], ["volere fare", "avere un progetto o desiderio"], ["dovere fare", "avere un obbligo"]],
      cloze: [["Marcello cerca un lavoro ", " due anni.", "da", "durata"], ["Gli amici lo chiamano e gli ", " una notizia.", "dicono", "dire, loro"], ["Telefona ", " ditta e prende appuntamento.", "alla", "a + la"], ["Marcello non ", " usare il computer.", "sa", "abilità"], ["Per il colloquio ", " comprare un vestito.", "deve", "necessità"], ["Io ", " fare una professione creativa.", "voglio", "desiderio"]],
      order: ["Marcello cerca un lavoro da due anni.", "Gli amici gli dicono che una ditta cerca impiegati.", "Prende un appuntamento con il capo del personale.", "Il giorno dopo arriva in ritardo al colloquio.", "Non sa usare il computer e non può fare il segretario.", "Alla fine Marcello diventa direttore generale."],
      comprehension: [["Quale espressione indica durata?", "da due anni", ["per due anni domani", "con due anni"], "Da + periodo indica da quanto tempo continua una situazione."], ["Quale frase è corretta?", "Gli amici dicono a Marcello che la ditta cerca impiegati", ["Gli amici dice a Marcello che la ditta cercano impiegati", "Gli amici dicono a Marcello che la ditta cerco impiegati"], "I soggetti plurale e singolare richiedono rispettivamente dicono e cerca."], ["Che cosa si usa per parlare di un’abilità?", "sapere + infinito", ["dovere + infinito", "volere + infinito"], "Sapere + infinito esprime un’abilità appresa."], ["Quale frase esprime un obbligo?", "Devo prepararmi per il colloquio", ["So prepararmi per il colloquio", "Posso prepararmi per il colloquio"], "Dovere esprime obbligo o necessità."], ["Quale frase esprime un desiderio?", "Voglio fare l’interprete", ["Devo fare l’interprete", "So fare l’interprete"], "Volere esprime desiderio o volontà."], ["Quale frase indica un’impossibilità?", "Non posso entrare: la porta è chiusa", ["Non so entrare: la porta è chiusa", "Voglio entrare: la porta è chiusa"], "Potere indica possibilità condizionata dalla situazione."]],
      functions: [["Mi serve un incontro", "prendo un appuntamento"], ["Arrivo dopo l’ora", "sono in ritardo"], ["Ho imparato a nuotare", "so nuotare"], ["È necessario partire", "dobbiamo partire"], ["Desidero fare il cuoco", "voglio fare il cuoco"], ["Chiedo il permesso", "posso entrare?"]]
    }
  };

  const nextExerciseNumber = new Map(catalog.sessions.map(({ number }) => [
    number,
    catalog.exercises.filter(ex => ex.sessionNumber === number).length + 1
  ]));

  function exerciseBase(session, suffix, title, tierLabel, type, instructions, items) {
    const number = nextExerciseNumber.get(session) || 1;
    nextExerciseNumber.set(session, number + 1);
    return {
      id: `u014_s${session}_${suffix}`,
      unitNumber: 14,
      sessionNumber: session,
      tier: tierLabel.includes("Produzione") || tierLabel.includes("Personalizzazione") ? "Produzione" : "Base",
      tierLabel: `Sessione ${session} · ${tierLabel}`,
      type,
      title: `${session}.${number} ${title}`,
      instructions,
      items
    };
  }

     function buildMatching(session, suffix, title, pairs, tierLabel = "Lessico e funzioni") {
     const optionLabels = [...new Set(pairs.map(([, label]) => label))];
     const options = optionLabels.map((label, index) => ({ value: `m${index + 1}`, label }));
     const exercise = exerciseBase(session, suffix, title, tierLabel, "matching", "Abbina ogni elemento alla definizione o continuazione corretta. / Соедини каждый элемент с подходящим определением или продолжением.", pairs.map(([prompt, label], index) => ({
       id: `m${index + 1}`, prompt, answers: [`m${optionLabels.indexOf(label) + 1}`], explanation: "Rileggi il contesto e osserva la relazione di significato tra i due elementi."
     })));
     exercise.options = options;
     return exercise;
   }

  function buildGap(session, suffix, title, tuples, tierLabel = "Consolidamento") {
    return exerciseBase(session, suffix, title, tierLabel, "gap_fill", "Completa ogni messaggio o frase contestualizzata.", tuples.map(([before, after, answer, cue], index) => ({
      id: `g${index + 1}`, before, after, answers: [answer], ...(cue ? { cue } : {}),
      explanation: cue ? `La forma corretta è «${answer}»: ${cue.toLowerCase()}.` : `La forma corretta è «${answer}».`
    })));
  }

  function buildGapItems(session, suffix, title, tuples, tierLabel = "Completamento") {
    return exerciseBase(session, suffix, title, tierLabel, "gap_fill", "Completa ogni messaggio o frase contestualizzata.", tuples.map(([before, after, answer, cue], index) => ({
      id: `g${index + 1}`, before, after, answers: [answer], ...(cue ? { cue } : {}),
      explanation: cue ? `La forma corretta è «${answer}»: ${cue.toLowerCase()}.` : `La forma corretta è «${answer}».`
    })));
  }

  function buildOrder(session, suffix, title, sentences) {
    return exerciseBase(session, suffix, title, "Sintassi e incastro", "word_order", "Riordina le parole per ricostruire frasi corrette. / Расставь слова по порядку, чтобы составить правильные предложения.", sentences.map((sentence, index) => {
      const words = sentence.split(" ");
      let seed = Array.from(`${session}|${suffix}|${sentence}`).reduce((value, character) => (Math.imul(value ^ character.charCodeAt(0), 16777619) >>> 0), 2166136261);
      for (let i = words.length - 1; i > 0; i--) {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
        const j = seed % (i + 1);
        [words[i], words[j]] = [words[j], words[i]];
      }
      const remaining = words.map((word, position) => ({ word, position }));
      const answers = sentence.split(" ").map(word => {
        const matchIndex = remaining.findIndex(entry => entry.word === word);
        return remaining.splice(matchIndex, 1)[0].position;
      });
      return { id: `o${index + 1}`, prompt: "Ricostruisci la frase. / Составь предложение.", words, answers, explanation: `La frase corretta è: «${sentence}»` };
    }));
  }

  function buildMultipleChoice(session, suffix, title, tuples, tierLabel = "Comprensione e grammatica") {
    return exerciseBase(session, suffix, title, tierLabel, "multiple_choice", "Scegli la risposta corretta e considera la spiegazione nella revisione.", tuples.map(([prompt, correct, distractors, explanation], index) => {
      const values = ["a", "b", "c"];
      const options = [...distractors];
      const correctIndex = index % 3;
      options.splice(correctIndex, 0, correct);
      options.length = 3;
      return { id: `q${index + 1}`, prompt, options: options.map((label, optionIndex) => ({ value: values[optionIndex], label })), answers: [values[correctIndex]], explanation };
    }));
  }

  Object.entries(legacyAdditions).forEach(([sessionText, data]) => {
    const session = Number(sessionText);
    const mc = byId.get(data.mc);
    const gap = byId.get(data.gap);
    const open = byId.get(data.open);
    if (mc) data.mcItems.forEach(([prompt, correct, distractors, explanation], index) => {
      const options = [{ value: "a", label: correct }, ...distractors.map((label, i) => ({ value: String.fromCharCode(98 + i), label }))];
      mc.items.push({ id: `q${mc.items.length + 1}`, prompt, options, answers: ["a"], explanation });
    });
    if (session === 2 && mc) {
      mc.items = mc.items.filter(item => !String(item.prompt || "").startsWith("Quale forma completa"));
    }
    if (gap) data.gapItems.forEach((item, index) => {
      if (Array.isArray(item) && item.length === 3) {
        const [before, after, answer] = item;
        gap.items.push({ id: `g${gap.items.length + 1}`, before, after, answers: [answer], explanation: `La parola corretta è «${answer}».` });
      } else {
        const [before, after, answer, explanation] = item;
        gap.items.push({ id: `g${gap.items.length + 1}`, before, after, answers: [answer], explanation: explanation || `La parola corretta è «${answer}».` });
      }
    });
    if (open) data.openItems.forEach(([title, prompt], index) => open.items.push({ id: `p${index + 2}`, title, prompt }));
  });

     Object.entries(additions).forEach(([sessionText, data]) => {
     const session = Number(sessionText);
     const vocabularyExercise = buildMatching(session, "abbinamento", "Manipolazione · Lessico e significati", data.vocabulary, "Manipolazione");
     const clozeExercise = buildGapItems(session, "cloze", "Consolidamento · Completa nel contesto", data.cloze);
     const orderExercise = buildOrder(session, "riordino", "Manipolazione · Ricostruisci le frasi", data.order);
     const comprehensionExercise = buildMultipleChoice(session, "comprensione", "Comprensione · Testo e grammatica", data.comprehension);
     const functionsExercise = buildMatching(session, "funzioni", "Comprensione · Funzioni e situazioni", data.functions, "Comprensione");
                                         if (session === 2) {
           vocabularyExercise.emptyOptionLabel = "—";
           clozeExercise.title = "5 Consolidamento · Completa nel contesto";
          vocabularyExercise.title = `${vocabularyExercise.title.split(" ")[0]} Manipolazione · Lessico e significati`;
          clozeExercise.items.forEach(item => { delete item.cue; });
          comprehensionExercise.title = `${comprehensionExercise.title.split(" ").slice(0, 1).join(" ")} Comprensione · Scegli la risposta corretta / Понимание · Выбери правильный ответ`;
          comprehensionExercise.instructions = "Scegli la risposta corretta. / Выбери правильный ответ.";
          functionsExercise.title = `${functionsExercise.title.split(" ")[0]} Cercare / Искать`;
          functionsExercise.instructions = "Abbina ogni persona alla voce del verbo. / Соедини каждого человека с формой глагола.";
        }
     [vocabularyExercise, clozeExercise, orderExercise, comprehensionExercise, functionsExercise]
       .forEach(exercise => catalog.exercises.push(exercise));
   });

  const finalTasks = {
    1: {
      guided: [
        ["Il finto messaggio", "Marcello è lavoratore da due anni.", "disoccupato", "Per indicare che una persona non ha lavoro si dice disoccupato."],
        ["La durata", "Marcello non lavora per due anni.", "da", "Da indica una situazione iniziata nel passato e ancora attuale."],
        ["La spesa", "Marcello deve pagare il affitto.", "l’", "Affitto è maschile e comincia per vocale: l’affitto."],
        ["L’incontro", "Marcello prende un appuntamento con il capo del personale per un colloquio di lavoro.", "colloquio", "Il colloquio è l’incontro per parlare di un possibile lavoro."],
        ["L’orario", "Il giorno dopo Marcello arriva puntuale, cioè dopo l’ora stabilita.", "in ritardo", "Arrivare dopo l’ora stabilita significa essere in ritardo."]
      ],
      personal: [
        ["Il mio lavoro", "Scrivi una frase sul lavoro che fai o che vorresti fare. Usa: lavoro."],
        ["Una ricerca", "Scrivi una frase su una persona che cerca lavoro. Usa: cercare."],
        ["Una spesa", "Scrivi una frase su una spesa importante. Usa: pagare."],
        ["Un appuntamento", "Scrivi una frase su un appuntamento di lavoro. Usa: appuntamento."],
        ["La puntualità", "Scrivi una frase su una situazione in cui sei arrivato/a in ritardo. Usa: in ritardo."]
      ]
    },
    2: {
      guided: [
        ["Il soggetto", "Gli amici chiama Marcello.", "chiamano", "Gli amici è un soggetto plurale: il verbo deve essere alla terza persona plurale."],
        ["La telefonata", "Io telefona alla ditta.", "telefono", "Con io si usa la prima persona singolare."],
        ["La notizia", "Gli amici gli dice che la ditta cerca impiegati.", "dicono", "Il soggetto gli amici richiede il plurale."],
        ["La ditta", "La ditta cercano degli impiegati.", "cerca", "La ditta è un soggetto singolare."],
        ["La forma di cortesia", "Lei sai usare il computer?", "sa", "Lei di cortesia concorda con la terza persona singolare."]
      ],
      personal: [
        ["La mia giornata", "Scrivi una frase su ciò che fai ogni mattina. Usa un verbo al presente. / Напиши предложение о том, что ты делаешь каждое утро. Используй глагол в настоящем времени."],
        ["Una telefonata", "Scrivi una frase su una telefonata che fai spesso. Usa: telefonare. / Напиши предложение о телефонном звонке, который ты часто делаешь. Используй глагол telefonare."],
        ["Le persone vicine", "Scrivi una frase su ciò che fanno i tuoi amici o familiari. / Напиши предложение о том, что делают твои друзья или родственники."],
        ["Una domanda cortese", "Formula una domanda a una persona usando Lei. / Задай вежливый вопрос, обращаясь на «Вы» (Lei)."],
        ["La durata", "Scrivi da quanto tempo studi italiano usando da + periodo. / Напиши, как долго ты изучаешь итальянский, используя da + период времени."]
      ]
    },
    3: {
      guided: [
        ["L’articolo", "Marcello paga la affitto.", "l’", "Affitto è maschile e inizia per vocale: l’affitto."],
        ["La preposizione", "Marcello telefona alla ditta e prende appuntamento da il capo.", "con", "Si prende un appuntamento con una persona."],
        ["La destinazione", "Marcello va in festeggiare al bar.", "a", "Andare a è seguito dall’infinito."],
        ["Il luogo", "Il capo riceve Marcello alla suo ufficio.", "nel", "In + il si contrae in nel: nel suo ufficio."],
        ["La compagnia", "Marcello festeggia di gli amici.", "con", "Con indica la persona o le persone in compagnia."]
      ],
      personal: [
        ["Un appuntamento", "Scrivi una frase su un appuntamento che hai. Usa: con."],
        ["Un luogo di lavoro", "Descrivi in una frase dove lavori o studi. Usa una preposizione di luogo."],
        ["Una telefonata", "Scrivi a chi telefoni e per quale motivo."],
        ["In compagnia", "Scrivi una frase su un’attività che fai con altre persone."],
        ["Un incontro", "Scrivi una frase su un colloquio o un incontro importante."]
      ]
    },
    4: {
      guided: [
        ["Al colloquio", "Completa la risposta: «Che cosa ___ fare?» (abilità: parlare due lingue)", "So parlare due lingue.", "Usa sapere + infinito per esprimere un’abilità."],
        ["Una possibilità", "Completa: «Oggi non ___ uscire: la porta è chiusa».", "posso", "Potere indica una possibilità legata alla situazione."],
        ["La domanda cortese", "Completa la domanda: «___ aiutarmi, per favore?»", "Può", "Potere si usa nelle richieste cortesi; con Lei: può."],
        ["Una capacità", "Completa: «Luca ___ usare il computer» (abilità).", "sa", "Sapere + infinito esprime un’abilità appresa."],
        ["Un permesso", "Completa: «Ragazzi, ___ entrare» (permesso).", "potete", "Potere può esprimere permesso; con voi: potete."]
      ],
      personal: [
        ["Una mia abilità", "Scrivi che cosa sai fare usando sapere + infinito."],
        ["Una cosa che non so fare", "Scrivi una cosa che non sai fare e perché."],
        ["Una possibilità", "Scrivi che cosa puoi fare oggi usando potere."],
        ["Un’impossibilità", "Scrivi una cosa che oggi non puoi fare e spiega perché."],
        ["Una richiesta", "Formula una richiesta cortese usando potere."]
      ]
    },
    5: {
      guided: [
        ["Un desiderio", "Completa: «Io ___ fare l’interprete» (volere).", "voglio", "Volere esprime desiderio o progetto."],
        ["Una necessità", "Completa: «Per il colloquio noi ___ prepararci» (dovere).", "dobbiamo", "Dovere esprime necessità o obbligo."],
        ["Un permesso", "Completa: «___ entrare, signora?» (potere, Lei).", "Può", "Potere con la forma di cortesia Lei è può."],
        ["Un’abilità professionale", "Completa: «Un interprete ___ parlare più lingue» (sapere).", "sa", "Sapere + infinito indica un’abilità."],
        ["La professione", "Completa: «Voglio ___ il cuoco».", "fare", "La struttura è fare il + nome della professione."]
      ],
      personal: [
        ["Il mio progetto", "Scrivi quale professione vuoi fare e perché."],
        ["Le mie abilità", "Descrivi un’abilità utile per il lavoro che vuoi fare."],
        ["Che cosa devo fare", "Scrivi una cosa che devi fare per raggiungere un tuo obiettivo."],
        ["Che cosa posso fare", "Scrivi una possibilità che hai questa settimana."],
        ["Il mio piano", "Scrivi due frasi sul tuo progetto usando volere e dovere."]
      ]
    },
    6: {
      guided: [
        ["La durata", "Marcello non lavora per due anni.", "Marcello non lavora da due anni.", "Correggi la preposizione. / Исправь предлог."],
        ["Il bisogno", "Marcello ha bisogno un lavoro.", "Marcello ha bisogno di un lavoro.", "Correggi la preposizione richiesta da «avere bisogno». / Исправь предлог после «нуждаться»."],
        ["L’abilità", "Marcello non può usare il computer: non ha imparato.", "Marcello non sa usare il computer.", "Per un’abilità non appresa si usa sapere. / Для обозначения неосвоенного умения используется sapere."],
        ["L’obbligo", "Prima del colloquio Marcello può comprare un vestito nuovo: è necessario.", "Prima del colloquio Marcello deve comprare un vestito nuovo.", "Per esprimere una necessità usa dovere. / Чтобы выразить необходимость, используй dovere."],
        ["La telefonata", "Gli amici dice a Marcello che la ditta cerca impiegati.", "Gli amici dicono a Marcello che la ditta cerca impiegati.", "Correggi l’accordo tra soggetto e verbo. / Исправь согласование подлежащего и сказуемого."]
      ],
      personal: [
        ["Un obiettivo", "Descrivi un obiettivo personale usando volere."],
        ["Un impegno", "Scrivi una cosa che devi fare questa settimana."],
        ["Una capacità", "Scrivi una cosa che sai fare e che ti è utile."],
        ["Una possibilità", "Scrivi una cosa che puoi fare nel tuo tempo libero."],
        ["Una storia", "Scrivi una frase su una persona che cerca lavoro da un certo periodo."]
      ]
    },
    7: {
      guided: [
        ["Il lavoro", "Completa: «Cerco un lavoro ___ due mesi».", "da", "Da + periodo indica la durata che continua nel presente."],
        ["La capacità", "Completa: «Non ___ guidare: non ho imparato».", "so", "La mancanza di un’abilità si esprime con sapere."],
        ["La necessità", "Completa: «Per il colloquio ___ prepararmi» (dovere, io).", "devo", "Dovere con io è devo."],
        ["Il progetto", "Completa: «___ fare una professione creativa» (volere, io).", "Voglio", "Volere con io è voglio."],
        ["La cortesia", "Completa la richiesta: «___ aiutarmi, per favore?» (potere, Lei).", "Può", "La richiesta cortese con Lei usa può."]
      ],
      personal: [
        ["La mia professione / Моя профессия", "Descrivi il lavoro che fai o che vorresti fare. Usa almeno tre parole dell’unità. / Расскажи о своей нынешней или будущей профессии. Используй не менее трёх слов из этого раздела."],
        ["Un colloquio / Собеседование", "Immagina un colloquio di lavoro: scrivi una domanda cortese e una risposta sulle tue capacità. / Представь собеседование: напиши вежливый вопрос и ответ о своих умениях."],
        ["Il mio piano / Мой план", "Scrivi due frasi usando volere e dovere. / Напиши два предложения, используя volere и dovere."],
        ["Le mie competenze / Мои навыки", "Descrivi che cosa sai fare e che cosa vuoi imparare. / Расскажи, что ты умеешь делать и чему хочешь научиться."],
        ["Una scelta / Мой выбор", "Esprimi una preferenza professionale e spiegane il motivo. / Расскажи о своих профессиональных предпочтениях и объясни почему."]
      ]
    }
  };

  Object.entries(finalTasks).forEach(([sessionText, tasks]) => {
    const session = Number(sessionText);
    const guidedItems = tasks.guided.map(([title, prompt, answer, explanation], index) => session === 2
      ? { id: `g${index + 1}`, title, errorSentence: prompt, expectedAnswer: answer, explanation }
      : session === 6
        ? { id: `g${index + 1}`, title, prompt: "Individua e correggi l’errore. / Найди и исправь ошибку.", errorSentence: prompt, expectedAnswer: answer, explanation }
        : { id: `g${index + 1}`, title, prompt: `${prompt} Risposta attesa: ${answer}. ${explanation}` });
    const personalItems = tasks.personal.map(([title, prompt], index) => ({
      id: `p${index + 1}`,
      title,
      prompt
    }));
    const guidedExercise = exerciseBase(session, "produzione_guidata", session === 6 ? "Produzione guidata · Caccia all’errore" : "Produzione guidata · Rivedi e completa", "Produzione guidata", "open_response", session === 2 ? "Correggi la frase errata in ogni punto. / Исправь ошибочное предложение в каждом пункте." : session === 6 ? "Leggi ogni frase nel riquadro rosso e riscrivila corretta. / Прочитай предложение в красной рамке и запиши его правильно." : "Correggi o completa ogni situazione. Nella revisione l’insegnante valuterà le risposte. / Исправь или дополни каждую ситуацию. Ответы проверит преподаватель.", guidedItems);
    if (session === 6) guidedExercise.exerciseMode = "error_correction";
    catalog.exercises.push(
      guidedExercise,
      exerciseBase(session, "personalizzazione", "Personalizzazione · Italiano nella mia vita", "Personalizzazione", "open_response", "Rispondi con frasi complete e collega il tema alla tua esperienza. / Ответь полными предложениями и свяжи тему со своим личным опытом.", personalItems)
    );
  });
})();
