// Catalogo compiti — Unità 47: I mostri (IT / RU)
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};
window.HOMEWORK_EXERCISES_CATALOG["47"] = {
  unitNumber: 47,
  unitSlug: "u_047",
  unitTitle: "Unità 47 · I mostri / Урок 47 · Монстры",
  level: "A2",
  description: "Sette sessioni progressive di comprensione, pronomi, preposizioni, verbi e produzione sul racconto I mostri.",
  sessions: [
    { number: 1, title: "Il racconto · Comprensione" },
    { number: 2, title: "Pronomi diretti e indiretti nel racconto" },
    { number: 3, title: "Pronomi indiretti" },
    { number: 4, title: "Pronomi diretti e ne" },
    { number: 5, title: "Preposizioni" },
    { number: 6, title: "Sapere, conoscere, dire e parlare" },
    { number: 7, title: "Produzione e ripasso" }
  ],
  defaultExerciseIds: ["u047_s1_comprensione", "u047_s1_risposte"],
  exercises: [
    {
      id: "u047_s1_comprensione", unitNumber: 47, sessionNumber: 1, tier: "Base",
      tierLabel: "Sessione 1 · Comprensione del racconto",
      type: "multiple_choice",
      title: "1. Comprensione · I mostri / Понимание рассказа · Монстры",
      instructions: "Scegli la risposta corretta secondo il racconto. / Выбери правильный ответ по рассказу.",
      items: [
        { id: "q1", prompt: "Quando incontra di solito la famiglia di vampiri? / Когда рассказчик обычно встречает семью вампиров?", options: [{ value: "a", label: "a · Dopo il tramonto / После заката" }, { value: "b", label: "b · La mattina presto / Рано утром" }], answers: ["a"] },
        { id: "q2", prompt: "Che cosa detestano i vampiri? / Что вампиры терпеть не могут?", options: [{ value: "a", label: "a · La carne al sangue / Мясо с кровью" }, { value: "b", label: "b · L’aglio / Чеснок" }], answers: ["b"] },
        { id: "q3", prompt: "Perché il narratore conosce gli zombi? / Почему рассказчик знаком с зомби?", options: [{ value: "a", label: "a · I figli giocano insieme / Их дети играют вместе" }, { value: "b", label: "b · Lavorano nello stesso ufficio / Они работают в одном офисе" }], answers: ["a"] },
        { id: "q4", prompt: "Perché consiglia agli zombi di andare al mare? / Почему он советует зомби поехать на море?", options: [{ value: "a", label: "a · Sono pallidi / Они бледные" }, { value: "b", label: "b · Non sanno nuotare / Они не умеют плавать" }], answers: ["a"] },
        { id: "q5", prompt: "Dove incontra il licantropo? / Где он встречает оборотня?", options: [{ value: "a", label: "a · Al bar / В баре" }, { value: "b", label: "b · In ascensore / В лифте" }], answers: ["a"] },
        { id: "q6", prompt: "Che animale ha il licantropo? / Какое животное есть у оборотня?", options: [{ value: "a", label: "a · Un grosso lupo nero / Большой чёрный волк" }, { value: "b", label: "b · Un pipistrello / Летучая мышь" }], answers: ["a"] },
        { id: "q7", prompt: "Che cosa manda il narratore alla mummia in estate? / Что рассказчик отправляет мумии летом?", options: [{ value: "a", label: "a · Una cartolina da Rimini / Открытку из Римини" }, { value: "b", label: "b · Un panettone / Панеттоне" }], answers: ["a"] },
        { id: "q8", prompt: "Perché il narratore fa finta di non vedere i vicini? / Почему рассказчик делает вид, что не замечает соседей?", options: [{ value: "a", label: "a · Li considera due veri mostri / Он считает их настоящими монстрами" }, { value: "b", label: "b · Non li conosce / Он их не знает" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s1_risposte", unitNumber: 47, sessionNumber: 1, tier: "Intermedio",
      tierLabel: "Sessione 1 · Comprensione del racconto",
      type: "open_response",
      title: "1. Rispondi con frasi complete / Ответь полными предложениями",
      instructions: "Rispondi in italiano usando frasi complete. / Ответь по-итальянски полными предложениями.",
      items: [
        { id: "a1", prompt: "Perché il signor Persichetti dà un passaggio al licantropo? / Почему синьор Персикетти подвозит оборотня?" },
        { id: "a2", prompt: "Di che cosa parlano la mummia e il signor Persichetti in ascensore? / О чём мумия и синьор Персикетти разговаривают в лифте?" },
        { id: "a3", prompt: "Chi sono i veri mostri secondo il racconto? / Кто, согласно рассказу, настоящие монстры?" }
      ]
    },
    {
      id: "u047_s2_pronomi_racconto", unitNumber: 47, sessionNumber: 2, tier: "Base",
      tierLabel: "Sessione 2 · Pronomi diretti e indiretti nel racconto",
      type: "gap_fill",
      title: "2. Completa con il pronome / Вставь местоимение",
      instructions: "Completa con il pronome diretto o indiretto adatto. / Вставь подходящее прямое или косвенное местоимение.",
      items: [
        { id: "p1", prompt: "Il signor Persichetti conosce i vampiri: ___ incontra dopo il tramonto.", answers: ["li"] },
        { id: "p2", prompt: "Ogni tanto invita i vampiri a cena: ___ invita volentieri.", answers: ["li"] },
        { id: "p3", prompt: "Gli zombi sono pallidi: ___ consiglia di andare al mare.", answers: ["gli"] },
        { id: "p4", prompt: "Il licantropo non guida: il signor Persichetti ___ dà un passaggio.", answers: ["gli"] },
        { id: "p5", prompt: "La mummia parla una lingua sconosciuta: lui non ___ capisce bene.", answers: ["la"] },
        { id: "p6", prompt: "I vicini sono strani: quando li incontra non ___ saluta.", answers: ["li"] }
      ]
    },
    {
      id: "u047_s2_scelta_pronomi", unitNumber: 47, sessionNumber: 2, tier: "Base",
      tierLabel: "Sessione 2 · Pronomi diretti e indiretti nel racconto",
      type: "multiple_choice",
      title: "2. Riconosci il pronome / Определи местоимение",
      instructions: "Scegli il pronome che completa la frase. / Выбери местоимение, которое завершает предложение.",
      items: [
        { id: "p7", prompt: "La cartolina? Il signor Persichetti ___ manda alla mummia.", options: [{ value: "a", label: "a · le" }, { value: "b", label: "b · la" }], answers: ["la"] },
        { id: "p8", prompt: "Il caffè? Il licantropo ___ offre al signor Persichetti.", options: [{ value: "a", label: "a · lo" }, { value: "b", label: "b · gli" }], answers: ["a"] },
        { id: "p9", prompt: "Ai vicini non ___ dice niente.", options: [{ value: "a", label: "a · li" }, { value: "b", label: "b · gli" }], answers: ["b"] },
        { id: "p10", prompt: "La famiglia di vampiri? Il narratore ___ conosce da tempo.", options: [{ value: "a", label: "a · la" }, { value: "b", label: "b · la" }], answers: ["b"] }
      ]
    },
    {
      id: "u047_s3_indiretti", unitNumber: 47, sessionNumber: 3, tier: "Elementare",
      tierLabel: "Sessione 3 · Pronomi indiretti",
      type: "gap_fill",
      title: "3. Sostituisci con il pronome indiretto / Замени косвенным местоимением",
      instructions: "Completa con gli, le o loro. / Вставь gli, le или loro.",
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
      id: "u047_s3_indiretti_mc", unitNumber: 47, sessionNumber: 3, tier: "Base",
      tierLabel: "Sessione 3 · Pronomi indiretti",
      type: "multiple_choice",
      title: "3. Scegli il pronome indiretto / Выбери косвенное местоимение",
      instructions: "Individua il pronome corretto. / Выбери правильное местоимение.",
      items: [
        { id: "i7", prompt: "A tua madre ___ telefoni stasera.", options: [{ value: "a", label: "a · le" }, { value: "b", label: "b · la" }], answers: ["a"] },
        { id: "i8", prompt: "Ai clienti il cameriere ___ porta il conto.", options: [{ value: "a", label: "a · li" }, { value: "b", label: "b · gli" }], answers: ["b"] },
        { id: "i9", prompt: "Al professore ___ restituisco il libro.", options: [{ value: "a", label: "a · gli" }, { value: "b", label: "b · lo" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s4_diretti_ne", unitNumber: 47, sessionNumber: 4, tier: "Elementare",
      tierLabel: "Sessione 4 · Pronomi diretti e ne",
      type: "gap_fill",
      title: "4. Completa con il pronome diretto o ne / Вставь прямое местоимение или ne",
      instructions: "Completa con lo, la, li, le, La o ne. / Вставь lo, la, li, le, La или ne.",
      items: [
        { id: "d1", prompt: "Conosce Roma, Signora? Sì, ___ conosco bene.", answers: ["la"] },
        { id: "d2", prompt: "Quanti gatti ha? ___ ho sette.", answers: ["ne"] },
        { id: "d3", prompt: "Conosci molti cantanti? Sì, ___ conosco tutti.", answers: ["li"] },
        { id: "d4", prompt: "Vuole un aperitivo, Signora? No, ___ prenderò più tardi.", answers: ["lo"] },
        { id: "d5", prompt: "Signora, ___ ringrazio per la Sua cortesia.", answers: ["La"] },
        { id: "d6", prompt: "Quanti soldi guadagna tuo zio? ___ guadagna molti.", answers: ["ne"] },
        { id: "d7", prompt: "Hai già dato l’esame? No, ___ darò la settimana prossima.", answers: ["lo"] }
      ]
    },
    {
      id: "u047_s4_pronomi_mc", unitNumber: 47, sessionNumber: 4, tier: "Base",
      tierLabel: "Sessione 4 · Pronomi diretti e ne",
      type: "multiple_choice",
      title: "4. Distingui il pronome / Различай местоимения",
      instructions: "Scegli la forma corretta. / Выбери правильную форму.",
      items: [
        { id: "d8", prompt: "Quanti amici avete? ___ abbiamo pochi.", options: [{ value: "a", label: "a · Li" }, { value: "b", label: "b · Ne" }], answers: ["b"] },
        { id: "d9", prompt: "Le pulizie? Di solito ___ fa mia madre.", options: [{ value: "a", label: "a · le" }, { value: "b", label: "b · ne" }], answers: ["a"] },
        { id: "d10", prompt: "I due dischi? ___ prendo tutti e due.", options: [{ value: "a", label: "a · Li" }, { value: "b", label: "b · Ne" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s5_preposizioni", unitNumber: 47, sessionNumber: 5, tier: "Elementare",
      tierLabel: "Sessione 5 · Preposizioni",
      type: "gap_fill",
      title: "5. Completa con la preposizione / Вставь предлог",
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
      id: "u047_s5_preposizioni_mc", unitNumber: 47, sessionNumber: 5, tier: "Base",
      tierLabel: "Sessione 5 · Preposizioni",
      type: "multiple_choice",
      title: "5. Scegli la preposizione / Выбери предлог",
      instructions: "Completa scegliendo la forma corretta. / Выбери правильную форму.",
      items: [
        { id: "pr8", prompt: "Io e Giorgio andiamo ___ stesso barbiere.", options: [{ value: "a", label: "a · dallo" }, { value: "b", label: "b · nello" }], answers: ["a"] },
        { id: "pr9", prompt: "Le sigarette sono ___ tavolino.", options: [{ value: "a", label: "a · sul" }, { value: "b", label: "b · dalla" }], answers: ["a"] },
        { id: "pr10", prompt: "Dove preferisci mangiare: ___ trattoria o ___ ristorante?", options: [{ value: "a", label: "a · in / al" }, { value: "b", label: "b · da / di" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s6_verbi", unitNumber: 47, sessionNumber: 6, tier: "Elementare",
      tierLabel: "Sessione 6 · Sapere, conoscere, dire e parlare",
      type: "gap_fill",
      title: "6. Completa con sapere, conoscere, dire o parlare / Вставь sapere, conoscere, dire или parlare",
      instructions: "Coniuga il verbo indicato dal contesto. / Поставь глагол в правильную форму по смыслу.",
      items: [
        { id: "v1", prompt: "___ bene Milano? (tu, conoscere)", answers: ["conosci"] },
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
      id: "u047_s6_verbi_mc", unitNumber: 47, sessionNumber: 6, tier: "Base",
      tierLabel: "Sessione 6 · Sapere, conoscere, dire e parlare",
      type: "multiple_choice",
      title: "6. Scegli il verbo adatto / Выбери подходящий глагол",
      instructions: "Scegli il verbo corretto in base al significato. / Выбери глагол по смыслу.",
      items: [
        { id: "v9", prompt: "___ una trattoria qui vicino. (conosco / so)", options: [{ value: "a", label: "a · Conosco" }, { value: "b", label: "b · So" }], answers: ["a"] },
        { id: "v10", prompt: "___ suonare il violino? (sai / conosci)", options: [{ value: "a", label: "a · Sai" }, { value: "b", label: "b · Conosci" }], answers: ["a"] },
        { id: "v11", prompt: "Mirella ___ di aspettarla davanti al ristorante. (dice / parla)", options: [{ value: "a", label: "a · dice" }, { value: "b", label: "b · parla" }], answers: ["a"] }
      ]
    },
    {
      id: "u047_s7_produzione", unitNumber: 47, sessionNumber: 7, tier: "Produzione",
      tierLabel: "Sessione 7 · Produzione e ripasso",
      type: "open_response",
      title: "7. Racconta e parla dei tuoi vicini / Расскажи и поговори о своих соседях",
      instructions: "Rispondi in italiano con frasi complete. Riutilizza pronomi diretti e indiretti, sapere/conoscere e dire/parlare. / Ответь по-итальянски полными предложениями. Используй прямые и косвенные местоимения, sapere/conoscere и dire/parlare.",
      items: [
        { id: "prod1", prompt: "Riassumi il racconto del signor Persichetti: presenta almeno tre personaggi e spiega perché li considera simpatici o strani. / Кратко перескажи историю синьора Персикетти: представь не менее трёх персонажей и объясни, почему он считает их приятными или странными." },
        { id: "prod2", prompt: "Descrivi i tuoi vicini: li conosci? Parli con loro? Vi aiutate? / Опиши своих соседей: ты с ними знаком? Разговариваешь? Вы помогаете друг другу?" },
        { id: "prod3", prompt: "Immagina di avere un vicino insolito. Descrivilo e racconta che cosa gli dici o che cosa fai per lui. / Представь необычного соседа. Опиши его и расскажи, что ты ему говоришь или что для него делаешь." },
        { id: "prod4", prompt: "Scrivi un breve dialogo tra il signor Persichetti e uno dei suoi vicini, usando almeno tre pronomi. / Напиши короткий диалог между синьором Персикетти и одним из его соседей, используя не менее трёх местоимений." }
      ]
    }
  ]
};
