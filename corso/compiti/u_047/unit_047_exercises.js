// Catalogo compiti — Unità 47: I mostri (IT / RU)
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};
window.HOMEWORK_EXERCISES_CATALOG["47"] = {
  unitNumber: 47,
  unitSlug: "u_047",
  unitTitle: "Unità 47 · I mostri / Урок 47 · Монстры",
  level: "A2",
  description: "Sette sessioni progressive con tre attività ciascuna, basate sui contenuti e sugli esercizi dell’Unità 47.",
  sessions: [
    { number: 1, title: "Il racconto · Comprensione" },
    { number: 2, title: "Pronomi diretti e indiretti nel racconto" },
    { number: 3, title: "Pronomi indiretti" },
    { number: 4, title: "Pronomi diretti e ne" },
    { number: 5, title: "Preposizioni" },
    { number: 6, title: "Sapere, conoscere, dire e parlare" },
    { number: 7, title: "Produzione e ripasso" }
  ],
  defaultExerciseIds: ["u047_s1_comprensione", "u047_s1_risposte", "u047_s1_produzione"],
  exercises: [
    {
      id: "u047_s1_comprensione", unitNumber: 47, sessionNumber: 1, tier: "Base",
      tierLabel: "Sessione 1 · Comprensione del racconto", type: "multiple_choice",
      title: "1.1 Comprendi il racconto / Пойми рассказ",
      instructions: "Scegli la risposta corretta secondo il racconto. / Выбери правильный ответ по рассказу.",
      items: [
        { id: "q1", prompt: "Quando incontra di solito la famiglia di vampiri? / Когда рассказчик обычно встречает семью вампиров?", options: [{ value: "a", label: "Dopo il tramonto / После заката" }, { value: "b", label: "La mattina presto / Рано утром" }], answers: ["a"] },
        { id: "q2", prompt: "Che cosa detestano i vampiri? / Что вампиры терпеть не могут?", options: [{ value: "a", label: "La carne al sangue / Мясо с кровью" }, { value: "b", label: "L’aglio / Чеснок" }], answers: ["b"] },
        { id: "q3", prompt: "Perché il signor Persichetti conosce gli zombi? / Почему синьор Персикетти знаком с зомби?", options: [{ value: "a", label: "I figli giocano insieme / Их дети играют вместе" }, { value: "b", label: "Lavorano nello stesso ufficio / Они работают в одном офисе" }], answers: ["a"] },
        { id: "q4", prompt: "Perché consiglia agli zombi di andare al mare? / Почему он советует зомби поехать на море?", options: [{ value: "a", label: "Sono pallidi / Они бледные" }, { value: "b", label: "Non sanno nuotare / Они не умеют плавать" }], answers: ["a"] },
        { id: "q5", prompt: "Dove incontra il licantropo? / Где он встречает оборотня?", options: [{ value: "a", label: "Al bar / В баре" }, { value: "b", label: "In ascensore / В лифте" }], answers: ["a"] },
        { id: "q6", prompt: "Che animale ha il licantropo? / Какое животное есть у оборотня?", options: [{ value: "a", label: "Un grosso lupo nero / Большой чёрный волк" }, { value: "b", label: "Un pipistrello / Летучая мышь" }], answers: ["a"] },
        { id: "q7", prompt: "Che cosa manda il signor Persichetti alla mummia in estate? / Что синьор Персикетти отправляет мумии летом?", options: [{ value: "a", label: "Una cartolina da Rimini / Открытку из Римини" }, { value: "b", label: "Un panettone / Панеттоне" }], answers: ["a"] },
        { id: "q8", prompt: "Chi considera dei veri mostri? / Кого он считает настоящими монстрами?", options: [{ value: "a", label: "I vicini del terzo piano / Соседей с третьего этажа" }, { value: "b", label: "La famiglia di vampiri / Семью вампиров" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s1_risposte", unitNumber: 47, sessionNumber: 1, tier: "Intermedio",
      tierLabel: "Sessione 1 · Comprensione del racconto", type: "open_response",
      title: "1.2 Rispondi con frasi complete / Ответь полными предложениями",
      instructions: "Rispondi in italiano con frasi complete. / Ответь по-итальянски полными предложениями.",
      items: [
        { id: "a1", prompt: "Perché il signor Persichetti conosce la famiglia di zombi? / Почему синьор Персикетти знаком с семьёй зомби?" },
        { id: "a2", prompt: "Perché dà un passaggio al licantropo? / Почему он подвозит оборотня?" },
        { id: "a3", prompt: "Di che cosa parlano la mummia e il signor Persichetti in ascensore? / О чём мумия и синьор Персикетти разговаривают в лифте?" },
        { id: "a4", prompt: "Chi sono i veri mostri secondo il racconto? / Кто, согласно рассказу, настоящие монстры?" }
      ]
    },
    {
      id: "u047_s1_produzione", unitNumber: 47, sessionNumber: 1, tier: "Produzione",
      tierLabel: "Sessione 1 · Produzione", type: "open_response",
      title: "1.3 Racconta il testo / Перескажи рассказ",
      instructions: "Racconta in italiano la storia del signor Persichetti in modo ordinato. / Перескажи по-итальянски историю синьора Персикетти по порядку.",
      items: [{ id: "p1", prompt: "Presenta almeno tre personaggi e spiega perché il signor Persichetti li considera simpatici o strani. / Представь не менее трёх персонажей и объясни, почему синьор Персикетти считает их приятными или странными." }]
    },

    {
      id: "u047_s2_pronomi_racconto", unitNumber: 47, sessionNumber: 2, tier: "Base",
      tierLabel: "Sessione 2 · Pronomi nel racconto", type: "gap_fill",
      title: "2.1 Completa il racconto con i pronomi / Вставь местоимения в рассказ",
      instructions: "Completa con il pronome diretto o indiretto adatto. / Вставь подходящее прямое или косвенное местоимение.",
      items: [
        { id: "p1", prompt: "Il signor Persichetti conosce i vampiri: ___ incontra dopo il tramonto.", answers: ["li"] },
        { id: "p2", prompt: "Ogni tanto invita i vampiri a cena: ___ invita volentieri.", answers: ["li"] },
        { id: "p3", prompt: "Gli zombi sono pallidi: ___ consiglia di andare al mare.", answers: ["gli"] },
        { id: "p4", prompt: "Il licantropo non guida: il signor Persichetti ___ dà un passaggio.", answers: ["gli"] },
        { id: "p5", prompt: "La mummia parla una lingua sconosciuta: lui non ___ capisce bene.", answers: ["la"] },
        { id: "p6", prompt: "I vicini sono strani: quando li incontra non ___ saluta.", answers: ["li"] },
        { id: "p7", prompt: "In estate il signor Persichetti manda una cartolina alla mummia: ___ manda una cartolina da Rimini.", answers: ["le"] },
        { id: "p8", prompt: "I vicini sono due veri mostri: il signor Persichetti fa finta di non veder___.", answers: ["li"] }
      ]
    },
    {
      id: "u047_s2_scelta_pronomi", unitNumber: 47, sessionNumber: 2, tier: "Intermedio",
      tierLabel: "Sessione 2 · Riconoscimento", type: "multiple_choice",
      title: "2.2 Scegli il pronome corretto / Выбери правильное местоимение",
      instructions: "Scegli il pronome che completa la frase. / Выбери местоимение, которое завершает предложение.",
      items: [
        { id: "p9", prompt: "La cartolina? Il signor Persichetti ___ manda alla mummia.", options: [{ value: "a", label: "la" }, { value: "b", label: "le" }], answers: ["a"] },
        { id: "p10", prompt: "Il caffè? Il licantropo ___ offre al signor Persichetti.", options: [{ value: "a", label: "lo" }, { value: "b", label: "gli" }], answers: ["b"] },
        { id: "p11", prompt: "Ai vicini non ___ dice niente.", options: [{ value: "a", label: "li" }, { value: "b", label: "gli" }], answers: ["b"] },
        { id: "p12", prompt: "La famiglia di vampiri? Il narratore ___ conosce da tempo.", options: [{ value: "a", label: "la" }, { value: "b", label: "li" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s2_produzione", unitNumber: 47, sessionNumber: 2, tier: "Produzione",
      tierLabel: "Sessione 2 · Produzione", type: "open_response",
      title: "2.3 Riscrivi usando i pronomi / Перепиши, используя местоимения",
      instructions: "Riscrivi le frasi sostituendo le parole tra parentesi con un pronome diretto o indiretto. / Перепиши предложения, заменяя слова в скобках прямым или косвенным местоимением.",
      items: [
        { id: "p13", prompt: "Il signor Persichetti incontra (i vampiri) dopo il tramonto. / Синьор Персикетти встречает вампиров после заката." },
        { id: "p14", prompt: "Il signor Persichetti dà un passaggio (al licantropo). / Синьор Персикетти подвозит оборотня." },
        { id: "p15", prompt: "Manda una cartolina (alla mummia). / Он отправляет открытку мумии." }
      ]
    },

    {
      id: "u047_s3_indiretti", unitNumber: 47, sessionNumber: 3, tier: "Base",
      tierLabel: "Sessione 3 · Pronomi indiretti", type: "gap_fill",
      title: "3.1 Completa con gli, le o loro / Вставь gli, le или loro",
      instructions: "Completa con il pronome indiretto adatto. / Вставь подходящее косвенное местоимение.",
      items: [
        { id: "i1", prompt: "Telefono a Marco ogni sera: ___ telefono ogni sera.", answers: ["gli"] },
        { id: "i2", prompt: "Presto una rivista ad Anna e Cristina: ___ presto una rivista.", answers: ["loro", "gli"] },
        { id: "i3", prompt: "Mando una cartolina alla mummia: ___ mando una cartolina.", answers: ["le"] },
        { id: "i4", prompt: "Offro un caffè ai miei amici: ___ offro un caffè.", answers: ["loro", "gli"] },
        { id: "i5", prompt: "Rispondo al professore: ___ rispondo.", answers: ["gli"] },
        { id: "i6", prompt: "Regaliamo una pianta a Giovanna: ___ regaliamo una pianta.", answers: ["le"] }
      ]
    },
    {
      id: "u047_s3_indiretti_mc", unitNumber: 47, sessionNumber: 3, tier: "Intermedio",
      tierLabel: "Sessione 3 · Riconoscimento", type: "multiple_choice",
      title: "3.2 Scegli il pronome indiretto / Выбери косвенное местоимение",
      instructions: "Individua il pronome corretto. / Выбери правильное местоимение.",
      items: [
        { id: "i7", prompt: "A tua madre ___ telefoni stasera.", options: [{ value: "a", label: "le" }, { value: "b", label: "la" }], answers: ["a"] },
        { id: "i8", prompt: "Ai clienti il cameriere ___ porta il conto.", options: [{ value: "a", label: "li" }, { value: "b", label: "gli" }], answers: ["b"] },
        { id: "i9", prompt: "Al professore ___ restituisco il libro.", options: [{ value: "a", label: "gli" }, { value: "b", label: "lo" }], answers: ["a"] },
        { id: "i10", prompt: "A Cristina non ho detto niente: non ___ ho detto niente.", options: [{ value: "a", label: "le" }, { value: "b", label: "la" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s3_produzione", unitNumber: 47, sessionNumber: 3, tier: "Produzione",
      tierLabel: "Sessione 3 · Produzione", type: "open_response",
      title: "3.3 Sostituisci con il pronome / Замени косвенным местоимением",
      instructions: "Riscrivi le frasi sostituendo il complemento tra parentesi con un pronome indiretto. / Перепиши предложения, заменяя дополнение в скобках косвенным местоимением.",
      items: [
        { id: "i11", prompt: "Telefono (a mia sorella) dopo cena. / Я звоню сестре после ужина." },
        { id: "i12", prompt: "Il professore spiega la regola (agli studenti). / Преподаватель объясняет правило студентам." },
        { id: "i13", prompt: "Presto il libro (a Marco e Luca). / Я одалживаю книгу Марко и Луке." }
      ]
    },

    {
      id: "u047_s4_diretti_ne", unitNumber: 47, sessionNumber: 4, tier: "Base",
      tierLabel: "Sessione 4 · Pronomi diretti e ne", type: "gap_fill",
      title: "4.1 Completa con il pronome diretto o ne / Вставь прямое местоимение или ne",
      instructions: "Completa con lo, la, li, le, La o ne. / Вставь lo, la, li, le, La или ne.",
      items: [
        { id: "d1", prompt: "Quanti gatti ha, Signora? — ___ ho sette.", answers: ["ne"] },
        { id: "d2", prompt: "Hai già dato l’esame? — No, ___ darò la prossima settimana.", answers: ["lo"] },
        { id: "d3", prompt: "Lei parla molte lingue? — Sì, ___ parlo molte.", answers: ["ne"] },
        { id: "d4", prompt: "Conosce bene Roma, Signora? — Sì, ___ conosco bene.", answers: ["la"] },
        { id: "d5", prompt: "Signora, ___ ringrazio per la Sua cortesia.", answers: ["La"] },
        { id: "d6", prompt: "Quanti soldi guadagna tuo zio? — ___ guadagna molti, ma ___ spende tutti.", answers: ["ne", "li"] },
        { id: "d7", prompt: "Conosci molti cantanti italiani? — Sì, ___ conosco tutti.", answers: ["li"] }
      ]
    },
    {
      id: "u047_s4_pronomi_mc", unitNumber: 47, sessionNumber: 4, tier: "Intermedio",
      tierLabel: "Sessione 4 · Riconoscimento", type: "multiple_choice",
      title: "4.2 Distingui il pronome / Различай местоимения",
      instructions: "Scegli la forma corretta. / Выбери правильную форму.",
      items: [
        { id: "d8", prompt: "Quanti amici avete? ___ abbiamo pochi.", options: [{ value: "a", label: "Li" }, { value: "b", label: "Ne" }], answers: ["b"] },
        { id: "d9", prompt: "Le pulizie? Di solito ___ fa mia madre.", options: [{ value: "a", label: "le" }, { value: "b", label: "ne" }], answers: ["a"] },
        { id: "d10", prompt: "I due dischi? ___ prendo tutti e due.", options: [{ value: "a", label: "Li" }, { value: "b", label: "Ne" }], answers: ["a"] },
        { id: "d11", prompt: "Quanti soldi guadagna? ___ guadagna molti.", options: [{ value: "a", label: "Li" }, { value: "b", label: "Ne" }], answers: ["b"] }
      ]
    },
    {
      id: "u047_s4_produzione", unitNumber: 47, sessionNumber: 4, tier: "Produzione",
      tierLabel: "Sessione 4 · Produzione", type: "open_response",
      title: "4.3 Completa con i pronomi / Дополните местоимениями",
      instructions: "Riscrivi le risposte usando un pronome diretto o ne. / Перепиши ответы, используя прямое местоимение или ne.",
      items: [
        { id: "d12", prompt: "Hai molti amici in questa città? — Sì, ho molti amici. / У тебя много друзей в этом городе? — Да, у меня много друзей." },
        { id: "d13", prompt: "Dove compri la frutta? — Compro la frutta al mercato. / Где ты покупаешь фрукты? — Я покупаю фрукты на рынке." },
        { id: "d14", prompt: "Conosci i tuoi vicini? — Sì, conosco i miei vicini. / Ты знаешь своих соседей? — Да, я знаю своих соседей." }
      ]
    },

    {
      id: "u047_s5_preposizioni", unitNumber: 47, sessionNumber: 5, tier: "Base",
      tierLabel: "Sessione 5 · Preposizioni", type: "gap_fill",
      title: "5.1 Completa con la preposizione / Вставь предлог",
      instructions: "Inserisci la preposizione o la preposizione articolata adatta. / Вставь подходящий предлог или слитный предлог с артиклем.",
      items: [
        { id: "pr1", prompt: "Le chiavi ___ macchina sono all’ingresso.", answers: ["della"] },
        { id: "pr2", prompt: "Ci vediamo ___ stesso posto e ___ stessa ora.", answers: ["nello", "alla"] },
        { id: "pr3", prompt: "Patrick viene ___ Dublino e Diane viene ___ Cork.", answers: ["da", "da"] },
        { id: "pr4", prompt: "Il negozio è aperto ___ 9.00 ___ 19.00.", answers: ["dalle", "alle"] },
        { id: "pr5", prompt: "Abbiamo fatto una gita ___ montagna.", answers: ["in"] },
        { id: "pr6", prompt: "Il cibo ___ cani costa quattro euro ___ chilo.", answers: ["per", "al"] },
        { id: "pr7", prompt: "Ho letto la notizia ___ giornale.", answers: ["sul"] }
      ]
    },
    {
      id: "u047_s5_preposizioni_mc", unitNumber: 47, sessionNumber: 5, tier: "Intermedio",
      tierLabel: "Sessione 5 · Riconoscimento", type: "multiple_choice",
      title: "5.2 Scegli la preposizione / Выбери предлог",
      instructions: "Completa scegliendo la forma corretta. / Выбери правильную форму.",
      items: [
        { id: "pr8", prompt: "Io e Giorgio andiamo ___ stesso barbiere.", options: [{ value: "a", label: "dallo" }, { value: "b", label: "nello" }], answers: ["a"] },
        { id: "pr9", prompt: "Le sigarette sono ___ tavolino.", options: [{ value: "a", label: "sul" }, { value: "b", label: "dalla" }], answers: ["a"] },
        { id: "pr10", prompt: "Dove preferisci mangiare: ___ trattoria o ___ ristorante?", options: [{ value: "a", label: "in / al" }, { value: "b", label: "da / di" }], answers: ["a"] },
        { id: "pr11", prompt: "L’orario di apertura è ___ 9.00 ___ 19.00.", options: [{ value: "a", label: "dalle / alle" }, { value: "b", label: "da / in" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s5_produzione", unitNumber: 47, sessionNumber: 5, tier: "Produzione",
      tierLabel: "Sessione 5 · Produzione", type: "open_response",
      title: "5.3 Descrivi un percorso / Опиши маршрут",
      instructions: "Scrivi tre frasi usando preposizioni semplici e articolate. / Напиши три предложения, используя простые и слитные предлоги.",
      items: [
        { id: "pr12", prompt: "Descrivi dove sono le chiavi, il telefono e le sigarette in casa. / Опиши, где дома находятся ключи, телефон и сигареты." },
        { id: "pr13", prompt: "Racconta quando e dove fai una gita. / Расскажи, когда и куда ты ездишь на экскурсию." },
        { id: "pr14", prompt: "Scrivi gli orari di apertura di un negozio, indicando da che ora a che ora. / Напиши часы работы магазина, указав, с которого до которого часа он открыт." }
      ]
    },

    {
      id: "u047_s6_verbi", unitNumber: 47, sessionNumber: 6, tier: "Base",
      tierLabel: "Sessione 6 · Sapere, conoscere, dire e parlare", type: "gap_fill",
      title: "6.1 Completa con il verbo / Вставь глагол",
      instructions: "Coniuga sapere, conoscere, dire o parlare al presente. / Проспрягай sapere, conoscere, dire или parlare в настоящем времени.",
      items: [
        { id: "v1", prompt: "___ bene Milano? (tu, conoscere)", answers: ["Conosci", "conosci"] },
        { id: "v2", prompt: "Scusi, ___ che ore sono? (Lei, sapere)", answers: ["sa"] },
        { id: "v3", prompt: "Non ___ come si fa. (noi, sapere)", answers: ["sappiamo"] },
        { id: "v4", prompt: "Di cosa ___ questo libro? (parlare)", answers: ["parla"] },
        { id: "v5", prompt: "Io non ___ inglese. (parlare)", answers: ["parlo"] },
        { id: "v6", prompt: "I giornali ___ che la crisi finirà presto. (dire)", answers: ["dicono"] },
        { id: "v7", prompt: "Giorgio ___ bene l’inglese. (conoscere)", answers: ["conosce"] },
        { id: "v8", prompt: "Quando incontro i vicini non ___ niente. (dire, io)", answers: ["dico"] }
      ]
    },
    {
      id: "u047_s6_verbi_mc", unitNumber: 47, sessionNumber: 6, tier: "Intermedio",
      tierLabel: "Sessione 6 · Riconoscimento", type: "multiple_choice",
      title: "6.2 Scegli il verbo adatto / Выбери подходящий глагол",
      instructions: "Scegli il verbo corretto in base al significato. / Выбери глагол по смыслу.",
      items: [
        { id: "v9", prompt: "___ una trattoria qui vicino.", options: [{ value: "a", label: "Conosco" }, { value: "b", label: "So" }], answers: ["a"] },
        { id: "v10", prompt: "___ suonare il violino?", options: [{ value: "a", label: "Sai" }, { value: "b", label: "Conosci" }], answers: ["a"] },
        { id: "v11", prompt: "Mirella ___ di aspettarla davanti al ristorante.", options: [{ value: "a", label: "dice" }, { value: "b", label: "parla" }], answers: ["a"] },
        { id: "v12", prompt: "___ con i tuoi amici ogni giorno?", options: [{ value: "a", label: "Parli" }, { value: "b", label: "Dici" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s6_produzione", unitNumber: 47, sessionNumber: 6, tier: "Produzione",
      tierLabel: "Sessione 6 · Produzione", type: "open_response",
      title: "6.3 Parla di lingue e conoscenze / Расскажи о языках и знакомствах",
      instructions: "Scrivi tre frasi usando sapere, conoscere, dire e parlare. / Напиши три предложения, используя sapere, conoscere, dire и parlare.",
      items: [
        { id: "v13", prompt: "Scrivi una cosa che sai fare e una lingua che sai parlare. / Напиши, что ты умеешь делать, и на каком языке умеешь говорить." },
        { id: "v14", prompt: "Descrivi una città o una persona che conosci bene. / Опиши город или человека, которого ты хорошо знаешь." },
        { id: "v15", prompt: "Racconta che cosa dici o di che cosa parli con i tuoi amici. / Расскажи, что ты говоришь друзьям или о чём с ними разговариваешь." }
      ]
    },

    {
      id: "u047_s7_ripasso_mc", unitNumber: 47, sessionNumber: 7, tier: "Base",
      tierLabel: "Sessione 7 · Ripasso", type: "multiple_choice",
      title: "7.1 Ripasso finale / Итоговое повторение",
      instructions: "Scegli la risposta corretta. / Выбери правильный ответ.",
      items: [
        { id: "r1", prompt: "Il signor Persichetti ___ conosce i vampiri.", options: [{ value: "a", label: "li" }, { value: "b", label: "gli" }], answers: ["a"] },
        { id: "r2", prompt: "Mando una cartolina alla mummia: ___ mando una cartolina.", options: [{ value: "a", label: "la" }, { value: "b", label: "le" }], answers: ["b"] },
        { id: "r3", prompt: "Quanti amici hai? — ___ ho molti.", options: [{ value: "a", label: "Li" }, { value: "b", label: "Ne" }], answers: ["b"] },
        { id: "r4", prompt: "Le chiavi ___ macchina sono sul tavolino.", options: [{ value: "a", label: "della" }, { value: "b", label: "alla" }], answers: ["a"] },
        { id: "r5", prompt: "___ bene Roma? (tu)", options: [{ value: "a", label: "Sai" }, { value: "b", label: "Conosci" }], answers: ["b"] },
        { id: "r6", prompt: "I vicini non ___ niente. (dire, io)", options: [{ value: "a", label: "dico" }, { value: "b", label: "parlo" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s7_completamento", unitNumber: 47, sessionNumber: 7, tier: "Intermedio",
      tierLabel: "Sessione 7 · Completamento", type: "gap_fill",
      title: "7.2 Completa le frasi / Заполни предложения",
      instructions: "Completa con il pronome, la preposizione o la forma verbale corretta. / Вставь правильное местоимение, предлог или форму глагола.",
      items: [
        { id: "r7", prompt: "Il signor Persichetti incontra i vampiri: ___ incontra dopo il tramonto.", answers: ["li"] },
        { id: "r8", prompt: "Il negozio è aperto ___ 9.00 ___ 19.00.", answers: ["dalle", "alle"] },
        { id: "r9", prompt: "Quante lingue parla? — ___ parlo tre.", answers: ["ne"] },
        { id: "r10", prompt: "Giorgio ___ bene l’inglese. (conoscere)", answers: ["conosce"] },
        { id: "r11", prompt: "Quando incontro i vicini, non ___ niente. (dire, io)", answers: ["dico"] }
      ]
    },
    {
      id: "u047_s7_produzione", unitNumber: 47, sessionNumber: 7, tier: "Produzione",
      tierLabel: "Sessione 7 · Produzione e ripasso", type: "open_response",
      title: "7.3 Racconta e parla dei tuoi vicini / Расскажи о своих соседях",
      instructions: "Rispondi in italiano con frasi complete. Riutilizza pronomi diretti e indiretti, sapere/conoscere e dire/parlare. / Ответь по-итальянски полными предложениями. Используй прямые и косвенные местоимения, sapere/conoscere и dire/parlare.",
      items: [
        { id: "prod1", prompt: "Riassumi il racconto del signor Persichetti: presenta almeno tre personaggi e spiega perché li considera simpatici o strani. / Кратко перескажи историю синьора Персикетти: представь не менее трёх персонажей и объясни, почему он считает их приятными или странными." },
        { id: "prod2", prompt: "Descrivi i tuoi vicini: li conosci? Parli con loro? Vi aiutate? / Опиши своих соседей: ты с ними знаком? Разговариваешь? Вы помогаете друг другу?" },
        { id: "prod3", prompt: "Immagina di avere un vicino insolito. Descrivilo e racconta che cosa gli dici o che cosa fai per lui. / Представь необычного соседа. Опиши его и расскажи, что ты ему говоришь или что для него делаешь." }
      ]
    }
  ]
};
