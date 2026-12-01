// Catalogo compiti — Unità 47: I mostri (A2 · IT / RU)
window.HOMEWORK_EXERCISES_CATALOG = window.HOMEWORK_EXERCISES_CATALOG || {};

(() => {
  const sessions = [
    { number: 1, title: "Tappa 1 · Incontriamo la famiglia di vampiri" },
    { number: 2, title: "Tappa 2 · Facciamo amicizia con gli zombi" },
    { number: 3, title: "Tappa 3 · Diamo un passaggio al licantropo" },
    { number: 4, title: "Tappa 4 · Parliamo con la mummia" },
    { number: 5, title: "Tappa 5 · Conosciamo i vicini del terzo piano" },
    { number: 6, title: "Consolidamento 1 · Ripassiamo e distinguiamo le forme" },
    { number: 7, title: "Consolidamento 2 · Una serata tra vicini insoliti" }
  ];

  // I dati sono organizzati nell’ordine dei cinque momenti didattici.
  // Ogni tuple MC: domanda, corretta, distrattore 1, distrattore 2, spiegazione.
  // Ogni tuple gap: parte iniziale, risposta, parte finale, spiegazione.
  const content = {
    1: {
      texts: [
        ["Conosco una famiglia di vampiri: il marito è un vampiro, la moglie una vampira e i figli sono due piccoli vampirini. Sono gentili e alla mano. Li incontro di solito dopo il tramonto, perché frequentiamo lo stesso dentista.", [
          ["Quando incontra la famiglia?", "Dopo il tramonto", "La mattina", "A mezzogiorno", "Nel racconto il narratore li incontra dopo il tramonto."],
          ["Quanti figli ha la famiglia?", "Due", "Uno", "Tre", "Il testo parla di due piccoli vampirini."],
          ["Dove si incontrano?", "Dal dentista", "Al cimitero", "Al supermercato", "Frequentano lo stesso dentista."],
          ["Come sono i vampiri?", "Gentili e alla mano", "Pallidi e silenziosi", "Strani e scortesi", "Il racconto li descrive come gentili e alla mano."],
          ["Quando il narratore li invita a cena, che cosa detestano?", "L’aglio", "La carne al sangue", "Il panettone", "Amano la carne al sangue, ma detestano l’aglio."]
        ]],
        ["La famiglia di vampiri è molto normale nella vita quotidiana. Ogni tanto il narratore la invita a cena: i vampiri amano la carne al sangue, ma detestano l’aglio. Hanno anche un animale domestico: un bellissimo pipistrello.", [
          ["Che cosa amano mangiare?", "La carne al sangue", "L’aglio", "Le scatolette per cani", "La carne al sangue è il loro cibo preferito."],
          ["Quale animale domestico hanno?", "Un pipistrello", "Un lupo nero", "Una gatta", "Il loro animale domestico è un pipistrello."],
          ["Che cosa fa ogni tanto il narratore?", "Li invita a cena", "Li accompagna al mare", "Manda loro una cartolina", "Il narratore li invita ogni tanto a cena."],
          ["Quale parola descrive meglio la famiglia?", "Normale", "Impossibile da incontrare", "Sempre arrabbiata", "Il narratore insiste che è una famiglia normale."],
          ["Quale affermazione è vera?", "Il marito e la moglie sono vampiri", "Tutti i figli sono adulti", "La famiglia non ha animali", "Il testo presenta un marito vampiro, una moglie vampira e due figli piccoli."]
        ]]
      ],
      orders: [
        "La famiglia di vampiri è molto gentile.", "Li incontro dopo il tramonto.", "Frequentiamo lo stesso dentista.", "Ogni tanto li invito a cena.", "I vampiri detestano l’aglio."
      ],
      manip: [
        [
          ["Il marito della famiglia è…", "un vampiro", "un licantropo", "uno zombi", "Il racconto dice che il marito è un vampiro."],
          ["La moglie è…", "una vampira", "una mummia", "una zombi", "La forma femminile usata nel testo è vampira."],
          ["I figli sono…", "due vampirini", "due pipistrelli", "due licantropi", "Il testo presenta due piccoli vampirini."],
          ["Il pipistrello è…", "un animale domestico", "il dentista", "un vicino", "La famiglia ha un pipistrello come animale domestico."],
          ["Il narratore li vede di solito…", "dopo il tramonto", "alle sette del mattino", "a Natale", "Il testo specifica dopo il tramonto."]
        ],
        [
          ["Il narratore incontra la famiglia. Sostituisci «la famiglia» con il pronome diretto.", "Il narratore la incontra.", "Il narratore le incontra.", "Il narratore li incontra.", "Famiglia è complemento oggetto femminile singolare: la."],
          ["Il narratore invita la famiglia a cena. Sostituisci «la famiglia» con il pronome diretto.", "La invita a cena.", "Le invita a cena.", "Li invita a cena.", "La famiglia è complemento oggetto femminile singolare: la."],
          ["Il narratore incontra i vampiri dopo il tramonto. Sostituisci «i vampiri» con il pronome diretto.", "Li incontra dopo il tramonto.", "Gli incontra dopo il tramonto.", "Le incontra dopo il tramonto.", "I vampiri è complemento oggetto maschile plurale: li."],
          ["La moglie è una vampira. Trasforma il soggetto in «la moglie e la figlia».", "La moglie e la figlia sono vampire.", "La moglie e la figlia è vampire.", "La moglie e la figlia sono vampiri.", "Il soggetto composto richiede sono; moglie e figlia sono femminili."],
          ["I vampiri amano la carne al sangue. Sostituisci «la carne al sangue» con il pronome diretto.", "I vampiri la amano.", "I vampiri lo amano.", "I vampiri gli amano.", "La carne al sangue è complemento oggetto femminile singolare: la."]
        ]
      ],
      cloze: [
        [["La famiglia si riunisce dopo il ", "tramonto", ".", "L’espressione del racconto è dopo il tramonto."], ["I vampiri frequentano lo stesso ", "dentista", ".", "Il narratore li conosce perché frequentano lo stesso dentista."], ["Il marito è un ", "vampiro", ".", "Il nome corrisponde al personaggio maschile."], ["La moglie è una ", "vampira", ".", "La forma femminile è vampira."], ["A cena amano la carne al ", "sangue", ".", "La collocazione nel testo è carne al sangue."]],
        [["I vampiri detestano l’", "aglio", ".", "Il racconto dice che detestano l’aglio."], ["Hanno un animale ", "domestico", ".", "Un animale che vive con la famiglia è domestico."], ["Il pipistrello è molto ", "bello", ".", "Nel testo è descritto come bellissimo."], ["Ogni tanto li invito a ", "cena", ".", "La collocazione è invitare a cena."], ["Sono persone gentili e alla ", "mano", ".", "L’espressione fissa è alla mano."]]
      ],
      guided: [
        [["Correggi la frase: «Il marito è una vampira». Riscrivi tutta la frase: ", "Il marito è un vampiro.", "", "Il soggetto maschile marito richiede un vampiro."], ["Correggi: «La moglie è un vampiro». Riscrivi tutta la frase: ", "La moglie è una vampira.", "", "Moglie è femminile: si dice una vampira."], ["Correggi: «I vampiri detesta l’aglio». Riscrivi tutta la frase: ", "I vampiri detestano l’aglio.", "", "Il soggetto plurale i vampiri richiede detestano."], ["Correggi: «Frequentiamo lo stessa dentista». Riscrivi tutta la frase: ", "Frequentiamo lo stesso dentista.", "", "Dentista è maschile singolare: lo stesso dentista."], ["Correggi: «Li incontro dopo il tramonto» riferito alla famiglia (una famiglia). Riscrivi: ", "La incontro dopo il tramonto.", "", "Famiglia è un nome femminile singolare: il pronome è la."]],
        [["Correggi: «I vampiri amano l’aglio». Riscrivi la frase secondo il racconto: ", "I vampiri detestano l’aglio.", "", "Nel racconto i vampiri detestano l’aglio."], ["Correggi l’accordo oppure usa la descrizione del racconto: «Il pipistrello è un animale selvaggia». Riscrivi tutta la frase: ", ["Il pipistrello è un animale selvaggio.", "Il pipistrello è un animale domestico."], "", "Selvaggio concorda con animale, maschile singolare. Anche domestico è corretto e rispecchia il testo, che definisce il pipistrello un animale domestico."], ["Correggi: «Invito i vampiri a la cena». Riscrivi tutta la frase: ", "Invito i vampiri a cena.", "", "La collocazione è invitare a cena, senza articolo."], ["Correggi: «Il marito e la moglie è gentili». Riscrivi tutta la frase: ", "Il marito e la moglie sono gentili.", "", "Un soggetto composto richiede il verbo plurale sono."], ["Correggi: «Hanno un bellissima pipistrello». Riscrivi tutta la frase: ", "Hanno un bellissimo pipistrello.", "", "Pipistrello è maschile: bellissimo."]]
      ],
      personal: [
        ["Descrivi una famiglia che conosci. Scrivi 2–3 frasi e usa almeno tre elementi: famiglia, gentile, alla mano, avere, essere."], ["Descrivi un animale domestico reale o immaginario. Usa almeno tre elementi: animale domestico, bello/bella, avere, essere."], ["Racconta quando incontri un amico. Usa almeno tre elementi: incontrare, di solito, mattina/sera, dopo."], ["Descrivi una cena con amici. Usa almeno tre elementi: invitare, a cena, amare, detestare."], ["Immagina una famiglia insolita ma simpatica. Usa almeno tre elementi: marito, moglie, figli, gentile, normale."]
      ]
    },
    2: {
      texts: [
        ["Tra gli amici del narratore c’è una famiglia di zombi: il padre, la madre e una figlia piccola. La bambina gioca spesso in cortile con Marco, il figlio del narratore. La famiglia è simpatica; a Natale il narratore regala loro un panettone.", [
          ["Quante persone zombi sono nominate?", "Tre", "Due", "Quattro", "Sono nominati padre, madre e figlia."], ["Dove gioca la bambina?", "In cortile", "Al bar", "In ascensore", "La bambina gioca in cortile con Marco."], ["Con chi gioca?", "Con Marco", "Con il licantropo", "Con la mummia", "Marco è il figlio del narratore."], ["Che cosa regala il narratore a Natale?", "Un panettone", "Una cartolina", "Un pipistrello", "A Natale regala agli zombi un panettone."], ["Come considera la famiglia?", "Simpatica", "Scortese", "Pericolosa", "Nel testo la famiglia è definita simpatica."]
        ]],
        ["Il narratore consiglia alla famiglia di zombi di andare al mare e prendere il sole: sono un po’ pallidi. La figlia gioca con Marco in cortile. A Natale il narratore regala alla famiglia un panettone e riceve in cambio bambole fatte a mano.", [
          ["Perché consiglia loro il mare?", "Sono pallidi", "Non sanno nuotare", "Hanno un cane", "Il narratore li consiglia perché sono un po’ pallidi."], ["Che cosa devono fare al mare?", "Prendere il sole", "Comprare scatolette", "Cercare il dentista", "L’espressione usata è prendere il sole."], ["Che cosa riceve in cambio?", "Bambole fatte a mano", "Una cartolina", "Un panettone", "Gli zombi regalano bambole originali fatte a mano."], ["Chi regala il panettone?", "Il narratore", "Marco", "La mummia", "Il narratore fa il regalo di Natale alla famiglia."], ["Quale espressione indica il luogo del gioco?", "In cortile", "Dopo il tramonto", "Nel quartiere", "La bambina gioca in cortile."]
        ]]
      ],
      orders: ["La bambina gioca in cortile con Marco.", "A Natale regalo un panettone agli zombi.", "Gli zombi sono un po’ pallidi.", "Consiglio loro di prendere il sole.", "La famiglia mi regala bambole fatte a mano."],
      manip: [
        [["Il padre e la madre sono…", "zombi", "vampiri", "mummie", "Il racconto presenta due genitori zombi."], ["La figlia gioca…", "con Marco", "con il dentista", "con il cane del licantropo", "Marco è il compagno di gioco in cortile."], ["A Natale il narratore regala…", "un panettone", "una cartolina", "un caffè", "Il regalo del narratore è un panettone."], ["Gli zombi regalano…", "bambole fatte a mano", "scatolette", "monete antiche", "Le bambole sono fatte a mano."], ["Il consiglio del narratore è…", "prendere il sole", "detestare l’aglio", "restare in ascensore", "Il narratore consiglia loro di prendere il sole."]],
        [["Il narratore consiglia il mare agli zombi.", "Il narratore consiglia il mare agli zombi.", "Il narratore gli consiglia il mare (riferito a loro).", "Il narratore consiglia loro il mare.", "Il complemento plurale può essere espresso con loro."], ["La figlia gioca con Marco.", "La figlia gioca con Marco.", "La figlia giocano con Marco.", "La figlia gioca Marco.", "Il soggetto singolare figlia richiede gioca; con introduce compagnia."], ["Gli zombi sono pallidi.", "Gli zombi sono pallidi.", "Gli zombi è pallido.", "Le zombi sono pallide.", "Zombi qui è plurale maschile: sono pallidi."], ["Regalo un panettone alla famiglia.", "Regalo un panettone alla famiglia.", "Regalo alla famiglia un panettone loro.", "Regalano un panettone alla famiglia io.", "Il soggetto io sottinteso regge regalo."], ["Consiglio loro di prendere il sole.", "Consiglio loro di prendere il sole.", "Consiglio di loro prendere il sole.", "Consiglia loro di prendere il sole io.", "Con consigliare + persona si può usare loro prima dell’infinito."]]
      ],
      cloze: [
        [["La figlia degli zombi gioca in ", "cortile", " con Marco.", "Il testo dice che giocano in cortile."], ["A Natale regalo loro un ", "panettone", ".", "Il regalo natalizio è un panettone."], ["La famiglia è molto ", "simpatica", ".", "Il narratore la considera simpatica."], ["Gli zombi sono un po’ ", "pallidi", ".", "Pallidi concorda con gli zombi."], ["Consiglio loro di prendere il ", "sole", ".", "La collocazione è prendere il sole."]],
        [["La bambina gioca sempre con mio ", "figlio", " Marco.", "Marco è il figlio del narratore."], ["Le bambole sono fatte a ", "mano", ".", "La collocazione è fatto/a a mano."], ["Ogni tanto regalo un panettone alla ", "famiglia", ".", "Il regalo è destinato alla famiglia."], ["Gli zombi vanno al ", "mare", ".", "Il consiglio è di andare al mare."], ["Il narratore consiglia loro di andare al mare perché sono pallidi: vuole che prendano il ", "sole", ".", "Il sole è la ragione del consiglio nel racconto."]]
      ],
      guided: [
        [["Correggi: «La bambina giocano con Marco». Riscrivi tutta la frase: ", "La bambina gioca con Marco.", "", "Il soggetto singolare la bambina richiede gioca."], ["Correggi: «Gli zombi è pallido». Riscrivi tutta la frase: ", "Gli zombi sono pallidi.", "", "Il soggetto è plurale: sono pallidi."], ["Correggi: «Regalo un panettone alla loro». Riscrivi la frase: ", "Regalo un panettone a loro.", "", "Davanti al pronome loro si usa a loro."], ["Correggi: «Le bambole sono fatto a mano». Riscrivi tutta la frase: ", "Le bambole sono fatte a mano.", "", "Bambole è femminile plurale: fatte."], ["Correggi: «Consiglio gli zombi prendere il sole». Riscrivi tutta la frase: ", "Consiglio agli zombi di prendere il sole.", "", "La costruzione è consigliare a qualcuno di fare qualcosa."]],
        [["Correggi: «La figlia gioca in cortile con mio figlio Marco e lei giocano ogni giorno». Riscrivi la seconda frase: ", "La figlia gioca ogni giorno.", "", "La figlia è singolare: gioca."], ["Correggi: «A Natale gli regalo una panettone». Riscrivi tutta la frase: ", "A Natale gli regalo un panettone.", "", "Panettone è maschile: un panettone."], ["Correggi: «Gli zombi sono pallide». Riscrivi tutta la frase: ", "Gli zombi sono pallidi.", "", "Zombi è maschile plurale: pallidi."], ["Correggi: «Le bambole è originali». Riscrivi tutta la frase: ", "Le bambole sono originali.", "", "Il soggetto plurale richiede sono."], ["Correggi: «Vanno al mare per prendere il sole loro». Riscrivi: ", "Vanno al mare per prendere il sole.", "", "Il soggetto è già espresso dalla forma vanno; loro non serve in questa frase."]]
      ],
      personal: [["Descrivi un regalo che fai a Natale o in un’altra festa. Usa almeno tre elementi: regalare, a qualcuno, fatto a mano, famiglia, amico."], ["Racconta un gioco che facevi o fai con un amico. Usa almeno tre elementi: giocare con, in cortile, figlio/figlia, sempre, insieme."], ["Descrivi una persona pallida o abbronzata. Usa almeno tre elementi: essere, pallido/a, prendere il sole, un po’, perché."], ["Dai un consiglio gentile a un amico. Usa almeno tre elementi: consigliare a, andare, fare, perché, al mare."], ["Descrivi una famiglia simpatica che conosci. Usa almeno tre elementi: padre, madre, figlia/figlio, famiglia, simpatico/a."]]
    },
    3: {
      texts: [
        ["Il narratore conosce un licantropo non sposato che vive da solo con il suo cane. Si incontrano tutte le mattine al bar; il licantropo offre sempre il caffè. Abita nello stesso quartiere, ma non guida. Per questo il narratore ogni tanto gli dà un passaggio.", [
          ["Con chi vive il licantropo?", "Con il suo cane", "Con una mummia", "Con la famiglia di zombi", "Il licantropo vive da solo con il cane."], ["Dove si incontrano la mattina?", "Al bar", "In ascensore", "In cortile", "Si incontrano tutte le mattine al bar."], ["Che cosa offre il licantropo?", "Il caffè", "Una cartolina", "Un panettone", "Il licantropo offre sempre il caffè."], ["Perché riceve un passaggio?", "Non guida", "Non ha un cane", "Abita lontano", "Il narratore lo accompagna perché non guida."], ["Dove abita?", "Nello stesso quartiere", "Vicino al cimitero", "A Rimini", "Il racconto dice che abita nello stesso quartiere."]
        ]],
        ["Quando il cane del licantropo ha bisogno di cibo, il narratore lo porta al supermercato. Il cane è un grosso lupo nero e mangia molto. Il licantropo compra molte scatolette: una quantità sufficiente per tre animali.", [
          ["Che animale è il cane?", "Un grosso lupo nero", "Un pipistrello", "Una vecchia gatta", "Il cane è descritto come un grosso lupo nero."], ["Dove accompagna il narratore il licantropo?", "Al supermercato", "Al cimitero", "Dal dentista", "Lo porta al supermercato quando deve comprare il cibo."], ["Chi mangia molto?", "Il cane", "Il narratore", "La mummia", "Il cane mangia davvero molto."], ["Che cosa compra il licantropo?", "Molte scatolette", "Carne al sangue", "Bambole", "Compra scatolette per il cane."], ["Per quanti animali è sufficiente il cibo?", "Tre", "Due", "Uno", "La quantità è sufficiente per tre animali."]
        ]]
      ],
      orders: ["Il licantropo offre il caffè al narratore.", "Il narratore gli dà un passaggio.", "Il cane mangia davvero molto.", "Lo porto al supermercato.", "Compra scatolette per il cane."] ,
      manip: [
        [["Il licantropo vive…", "con il suo cane", "con gli zombi", "con la mummia", "Vive da solo con il suo cane."], ["Il narratore incontra il licantropo…", "al bar", "in cortile", "in ascensore", "Il loro incontro è al bar."], ["Il licantropo non…", "guida", "mangia", "parla", "Il testo specifica che non guida."], ["Il cane è…", "un lupo nero", "un pipistrello", "una gatta", "Il cane è un grosso lupo nero."], ["Le scatolette servono…", "per il cane", "per i vampiri", "per la mummia", "Sono cibo per il cane."]],
        [["Il narratore dà un passaggio al licantropo.", "Il narratore gli dà un passaggio.", "Il narratore lo dà un passaggio.", "Il narratore dà passaggio lui.", "A una persona si riferisce con il pronome indiretto gli."], ["Il narratore porta il cane al supermercato.", "Il narratore lo porta al supermercato.", "Il narratore gli porta al supermercato.", "Il narratore porta li al supermercato.", "Cane è complemento oggetto maschile singolare: lo."], ["Il licantropo offre il caffè al narratore.", "Gli offre il caffè.", "Lo offre il caffè.", "Le offre il caffè.", "Al narratore è complemento indiretto: gli."], ["Il narratore incontra il licantropo.", "Lo incontra al bar.", "Gli incontra al bar.", "La incontra al bar.", "Licantropo è complemento oggetto maschile singolare: lo."], ["Compra scatolette per il cane.", "Le compra per il cane.", "Gli compra per il cane.", "Li compra per il cane.", "Scatolette è femminile plurale: le."]]
      ],
      cloze: [
        [["Ci incontriamo tutte le mattine al ", "bar", ".", "Il luogo dell’incontro è il bar."], ["Il licantropo non ", "guida", ", quindi riceve un passaggio.", "La ragione è che non guida."], ["Il cane è un grosso lupo ", "nero", ".", "Il colore del lupo è nero."], ["Il narratore lo porta al ", "supermercato", ".", "Il narratore lo accompagna a comprare il cibo."], ["Il licantropo offre sempre il ", "caffè", ".", "La collocazione è offrire il caffè."]],
        [["Il narratore dà un ", "passaggio", " al licantropo.", "La locuzione è dare un passaggio."], ["Il cane mangia davvero ", "molto", ".", "Il testo dice che mangia davvero molto."], ["Compra una quantità di ", "scatolette", ".", "Le scatolette sono cibo per il cane."], ["Il licantropo abita nello stesso ", "quartiere", ".", "Il narratore lo dice del proprio quartiere."], ["Le scatolette bastano per tre ", "animali", ".", "La quantità basta per tre animali."]]
      ],
      guided: [
        [["Correggi: «Il licantropo gli incontro al bar». Riscrivi tutta la frase: ", "Il licantropo lo incontro al bar.", "", "Incontro qualcuno: licantropo è oggetto diretto, lo."], ["Correggi: «Gli do un passaggio il licantropo». Riscrivi: ", "Gli do un passaggio al licantropo.", "", "La persona a cui si dà il passaggio è introdotta da a."], ["Correggi: «Il cane è una lupo nero». Riscrivi: ", "Il cane è un lupo nero.", "", "Lupo è maschile: un lupo."], ["Correggi: «Lo offro il caffè al narratore» (il licantropo). Riscrivi: ", "Gli offre il caffè al narratore.", "", "Al narratore è complemento indiretto: gli."], ["Correggi: «Il cane mangia molta». Riscrivi tutta la frase: ", "Il cane mangia molto.", "", "Molto modifica il verbo mangiare ed è avverbio invariabile."]],
        [["Correggi: «Lo porto al supermercato il cane». Riscrivi usando il pronome: ", "Lo porto al supermercato.", "", "Il pronome lo sostituisce il cane e precede porto."], ["Correggi: «Il licantropo vive sola con il cane». Riscrivi tutta la frase: ", "Il licantropo vive solo con il cane.", "", "Il soggetto maschile richiede solo."], ["Correggi: «Ogni mattina incontriamo al bar». Aggiungi il pronome riferito al licantropo: ", "Ogni mattina lo incontriamo al bar.", "", "Il pronome diretto lo precede il verbo incontriamo."], ["Correggi: «Gli compro le scatolette per il cane» (il narratore). Riscrivi con soggetto io: ", "Compro le scatolette per il cane.", "", "La frase con soggetto io non usa gli, che indicherebbe a lui."], ["Correggi: «Gli dà un passaggio perché non guida lui» (il narratore). Riscrivi: ", "Gli dà un passaggio perché non guida.", "", "Il narratore dà il passaggio al licantropo; il pronome è gli."]]
      ],
      personal: [["Racconta come vai al lavoro o a scuola. Usa almeno tre elementi: andare, in macchina/a piedi, quartiere, mattina, perché."], ["Descrivi un animale che conosci. Usa almeno tre elementi: cane/gatto, vivere con, mangiare, molto, grande/piccolo."], ["Racconta un favore che fai a qualcuno. Usa almeno tre elementi: dare un passaggio, portare, a qualcuno, macchina, ogni tanto."], ["Descrivi un bar o un negozio del tuo quartiere. Usa almeno tre elementi: stesso quartiere, incontrare, comprare, al bar/al supermercato."], ["Immagina di accompagnare un amico a fare una commissione. Usa almeno tre elementi: non guidare, portare, comprare, per, gli/le."]]
    },
    4: {
      texts: [
        ["Nel palazzo del narratore vive una mummia con una vecchia gatta. È gentile: in ascensore saluta il narratore e parla del tempo. Lui non la capisce bene, perché lei parla una lingua antica: forse azteco o etrusco.", [
          ["Dove vive la mummia?", "Nel palazzo del narratore", "Al bar", "Vicino al cimitero", "La mummia abita proprio nel palazzo del narratore."], ["Con chi vive?", "Con una vecchia gatta", "Con un lupo", "Con due figli", "La mummia vive con una vecchia gatta."], ["Di che cosa parlano in ascensore?", "Del tempo", "Del lavoro", "Del cibo per il cane", "In ascensore parlano del tempo."], ["Perché il narratore non la capisce bene?", "Parla una lingua che lui non conosce", "Parla troppo piano", "Non parla mai", "La lingua della mummia è sconosciuta al narratore."], ["Quali lingue nomina come possibilità?", "Azteco o etrusco", "Russo o italiano", "Latino o greco", "Il testo ipotizza azteco o etrusco."]
        ]],
        ["La mummia paga nei negozi con monete antiche. In estate il narratore le manda una cartolina da Rimini; lei risponde con una cartolina che mostra le Piramidi. Anche se parlano lingue diverse, sono amici.", [
          ["Come paga la mummia?", "Con monete antiche", "Con un panettone", "Con scatolette", "Nei negozi paga con monete antiche."], ["Da dove manda la cartolina il narratore?", "Da Rimini", "Dal cimitero", "Dal supermercato", "La cartolina del narratore arriva da Rimini."], ["Che cosa mostra la cartolina della mummia?", "Le Piramidi", "Il palazzo", "Il quartiere", "La sua cartolina ha una veduta delle Piramidi."], ["In quale stagione il narratore manda la cartolina?", "In estate", "A Natale", "In primavera", "Il testo specifica in estate."], ["Come definisce la mummia?", "Una sua amica", "Una vicina antipatica", "Una collega", "Il narratore dice che anche lei è sua amica."]
        ]]
      ],
      orders: ["La mummia vive nel mio palazzo.", "In ascensore parliamo del tempo.", "Non la capisco bene.", "Le mando una cartolina da Rimini.", "La sua cartolina mostra le Piramidi."],
      manip: [
        [["La mummia vive con…", "una vecchia gatta", "un pipistrello", "un lupo nero", "La mummia abita con una vecchia gatta."], ["In ascensore parlano…", "del tempo", "del panettone", "del dentista", "Si salutano e parlano del tempo."], ["La mummia parla…", "azteco o etrusco", "russo o inglese", "italiano o francese", "Il narratore ipotizza azteco o etrusco."], ["Il narratore manda…", "una cartolina", "monete antiche", "una bambola", "In estate manda una cartolina da Rimini."], ["La mummia paga con…", "monete antiche", "scatolette", "un caffè", "Nei negozi usa monete antiche."]],
        [["Il narratore capisce la lingua della mummia.", "Il narratore non la capisce bene.", "Il narratore non gli capisce bene.", "Il narratore non capiscono bene.", "Lingua è complemento oggetto femminile: la."], ["Il narratore manda la cartolina alla mummia.", "Le manda una cartolina.", "La manda una cartolina.", "Gli manda una cartolina.", "Alla mummia è complemento indiretto femminile: le."], ["La cartolina mostra le Piramidi.", "Le mostra.", "Gli mostra.", "La mostra a loro.", "Piramidi è complemento oggetto femminile plurale: le."], ["Parlano del tempo.", "Ne parlano.", "Lo parlano.", "Gli parlano.", "Parlare di qualcosa si riprende con ne."], ["Il narratore manda una cartolina alla mummia.", "La manda alla mummia.", "Le manda alla mummia.", "Li manda alla mummia.", "Cartolina è complemento oggetto femminile singolare: la."]]
      ],
      cloze: [
        [["La mummia vive nel mio ", "palazzo", ".", "Il luogo è il palazzo del narratore."], ["In ascensore parliamo del ", "tempo", ".", "La locuzione è parlare del tempo."], ["La mummia vive con una vecchia ", "gatta", ".", "Il suo animale domestico è una gatta."], ["Il narratore non la capisce ", "bene", ".", "L’espressione è non capire bene."], ["Forse parla azteco o ", "etrusco", ".", "Le due possibilità nominate sono azteco ed etrusco."]],
        [["Le mando una cartolina da ", "Rimini", ".", "Il narratore è a Rimini in estate."], ["La mummia paga con monete ", "antiche", ".", "Le monete sono antiche."], ["La cartolina mostra le ", "Piramidi", ".", "La veduta della cartolina è delle Piramidi."], ["In estate mando una cartolina alla ", "mummia", ".", "La destinataria è la mummia."], ["La mummia è una mia ", "amica", ".", "Il narratore conclude che è sua amica."]]
      ],
      guided: [
        [["Correggi: «La mummia vive con un vecchio gatta». Riscrivi tutta la frase: ", "La mummia vive con una vecchia gatta.", "", "Gatta è femminile: una vecchia gatta."], ["Correggi: «Parliamo del tempo in la ascensore». Riscrivi: ", "Parliamo del tempo in ascensore.", "", "La locuzione è in ascensore, senza articolo."], ["Correggi: «Non lo capisco la lingua». Riscrivi con il pronome corretto: ", "Non la capisco.", "", "Lingua è femminile singolare: la."], ["Correggi: «Le mando una cartolina alla mummia» (senza ripetere il destinatario). Riscrivi: ", "Le mando una cartolina.", "", "Le sostituisce il complemento alla mummia."], ["Correggi: «La mummia parla di azteco; ne parla una lingua antica». Riscrivi la seconda parte: ", "La mummia parla una lingua antica.", "", "Si dice parlare una lingua; non parlare di una lingua in questo significato."]],
        [["Correggi: «La mummia paga con monete antico». Riscrivi tutta la frase: ", "La mummia paga con monete antiche.", "", "Monete è femminile plurale: antiche."], ["Correggi: «La cartolina mostra i Piramidi». Riscrivi: ", "La cartolina mostra le Piramidi.", "", "Piramidi è femminile plurale: le Piramidi."], ["Correggi: «Mando una cartolina da Rimini a lei: la mando una cartolina». Riscrivi con il pronome indiretto: ", "Le mando una cartolina.", "", "La destinataria è femminile: le."], ["Correggi: «Parliamo il tempo». Riscrivi tutta la frase: ", "Parliamo del tempo.", "", "La costruzione è parlare di qualcosa: del tempo."], ["Correggi: «La mummia è mio amico». Riscrivi tutta la frase: ", "La mummia è mia amica.", "", "Mummia e amica sono femminili."]]
      ],
      personal: [["Racconta di una persona con cui parli spesso. Usa almeno tre elementi: parlare con, del tempo, amico/a, salutare, in ascensore."], ["Descrivi una cartolina che hai ricevuto o vorresti mandare. Usa almeno tre elementi: mandare, a qualcuno, da, mostrare, cartolina."], ["Descrivi un oggetto antico o speciale. Usa almeno tre elementi: antico/a, pagare, moneta, avere, appartenere a."], ["Racconta una conversazione con un vicino. Usa almeno tre elementi: salutarsi, parlare di, capire, lingua, gentile."], ["Immagina una vicina che parla una lingua che non conosci. Usa almeno tre elementi: non capire, parlare, mandare, cartolina, amica."]]
    },
    5: {
      texts: [
        ["Non tutti i vicini del narratore sono simpatici. Al terzo piano abitano due impiegati. Si alzano alle sette e passano due ore in macchina per andare in ufficio. La sera tornano alle nove e guardano la televisione. Il narratore li considera due veri mostri.", [
          ["Dove abitano i due impiegati?", "Al terzo piano", "Nel palazzo del narratore", "Vicino al cimitero", "Il testo dice al terzo piano."], ["A che ora si alzano?", "Alle sette", "Alle nove", "A mezzanotte", "La loro giornata comincia alle sette."], ["Quanto tempo passano in macchina la mattina?", "Due ore", "Un’ora", "Tre ore", "Il racconto specifica due ore in macchina."], ["A che ora tornano a casa?", "Alle nove", "Alle sette", "Alle cinque", "La sera tornano a casa alle nove."], ["Che cosa fanno dopo?", "Guardano la televisione", "Vanno al bar", "Giocano in cortile", "Passano il resto del tempo davanti alla televisione."]
        ]],
        ["Il narratore non saluta i due vicini quando li incontra. Fa finta di non vederli e li considera veri mostri. Gli altri vicini, invece, sono amici gentili: vampiri, zombi, un licantropo e una mummia.", [
          ["Che cosa fa il narratore quando li incontra?", "Fa finta di non vederli", "Li invita a cena", "Dà loro un passaggio", "Il narratore dice che fa finta di non vederli."], ["Li saluta?", "No", "Sì, sempre", "Solo la sera", "Il testo dice che non li saluta."], ["Chi considera veri mostri?", "I due impiegati", "I vampiri", "Gli zombi", "Sono i vicini del terzo piano a essere definiti mostri."], ["Quale comportamento descrive i vicini?", "Guardano la televisione", "Giocano con Marco", "Comprano monete antiche", "La sera passano il tempo davanti alla televisione."], ["Come si comporta con gli altri vicini?", "È amico di alcuni vicini insoliti", "Non parla con nessuno", "Li considera tutti mostri", "Il racconto presenta come amici gli altri personaggi insoliti."]
        ]]
      ],
      orders: ["I due impiegati abitano al terzo piano.", "Si alzano tutte le mattine alle sette.", "Tornano a casa alle nove di sera.", "Il narratore non li saluta.", "Fa finta di non vederli."] ,
      manip: [
        [["I due vicini sono…", "impiegati", "vampiri", "licantropi", "Il racconto dice che sono impiegati."], ["La mattina vanno…", "in ufficio", "al mare", "al supermercato", "Passano due ore in macchina per andare in ufficio."], ["La sera guardano…", "la televisione", "le Piramidi", "il cortile", "Il testo dice che passano il resto del tempo davanti alla televisione."], ["Il narratore fa finta di…", "non vederli", "non conoscerli al bar", "non guidare", "L’espressione è fare finta di non vederli."], ["Il narratore li considera…", "veri mostri", "persone gentili", "amici del figlio", "Li definisce due veri mostri."]],
        [["Incontro i vicini, ma non saluto i vicini.", "Incontro i vicini, ma non li saluto.", "Incontro i vicini, ma non gli saluto.", "Incontro i vicini, ma non le saluto.", "Vicini è complemento oggetto maschile plurale: li."], ["Faccio finta di non vedere i vicini.", "Faccio finta di non vederli.", "Faccio finta di non vederle.", "Faccio finta di non vedergli.", "Dopo l’infinito vedere il pronome può unirsi: vederli."], ["Gli impiegati tornano a casa alle nove.", "Tornano a casa alle nove.", "Torna a casa alle nove.", "Tornano in casa a nove.", "Il soggetto plurale richiede tornano; si dice alle nove."], ["Due ore in macchina.", "Passano due ore in macchina.", "Passa due ore in macchina.", "Passano due ore alla macchina.", "Il soggetto plurale richiede passano."], ["Il narratore non saluta i vicini.", "Non li saluta.", "Non gli saluta.", "Non le saluta.", "Il complemento oggetto maschile plurale è sostituito da li."]]
      ],
      cloze: [
        [["I due impiegati abitano al terzo ", "piano", ".", "Il loro appartamento è al terzo piano."], ["Si alzano alle ", "sette", ".", "Il testo indica le sette del mattino."], ["Passano due ore in ", "macchina", ".", "La locuzione usata è in macchina."], ["Tornano a casa alle ", "nove", ".", "Il ritorno è alle nove di sera."], ["Passano il tempo davanti alla ", "televisione", ".", "La collocazione è davanti alla televisione."]],
        [["Il narratore non li ", "saluta", ".", "Quando li incontra non li saluta."], ["Fa finta di non ", "vederli", ".", "Fare finta è seguito da di + infinito; il pronome può unirsi all’infinito."], ["I vicini sono due veri ", "mostri", ".", "È la valutazione ironica del narratore."], ["Ogni mattina vanno in ", "ufficio", ".", "La destinazione è l’ufficio."], ["Sono impiegati e lavorano in un ", "ufficio", ".", "Il racconto dice che sono impiegati."]]
      ],
      guided: [
        [["Correggi: «I vicini abita al terzo piano». Riscrivi tutta la frase: ", "I vicini abitano al terzo piano.", "", "Il soggetto plurale i vicini richiede abitano."], ["Correggi: «Si alzano alle sette e torna alle nove». Riscrivi la parte finale: ", "Tornano alle nove.", "", "Il soggetto plurale richiede tornano."], ["Correggi: «Non gli saluto» (i vicini). Riscrivi: ", "Non li saluto.", "", "I vicini è oggetto diretto maschile plurale: li."], ["Correggi: «Faccio finta di non li vedo». Riscrivi tutta la frase: ", "Faccio finta di non vederli.", "", "Dopo di si usa l’infinito; il pronome si unisce: vederli."], ["Correggi: «Passano due ore alla macchina». Riscrivi tutta la frase: ", "Passano due ore in macchina.", "", "La locuzione corretta è in macchina."]],
        [["Correggi: «I vicini sono due vere mostri». Riscrivi tutta la frase: ", "I vicini sono due veri mostri.", "", "Mostri è maschile plurale: veri mostri."], ["Correggi: «Tornano a casa a le nove». Riscrivi tutta la frase: ", "Tornano a casa alle nove.", "", "A + le si contrae in alle."], ["Correggi: «Il narratore fa finta di non li saluta». Riscrivi tutta la frase: ", "Il narratore fa finta di non salutarli.", "", "Dopo di si usa l’infinito salutare con li unito."], ["Correggi: «I vicini passano due ore in macchina e guardano la televisione: lui li saluta». Secondo il testo, riscrivi l’ultima parte: ", "Il narratore non li saluta.", "", "Nel racconto il narratore non saluta quei vicini."], ["Correggi: «I due impiegati si alza alle sette». Riscrivi tutta la frase: ", "I due impiegati si alzano alle sette.", "", "Il soggetto plurale richiede si alzano."]]
      ],
      personal: [["Descrivi la tua routine del mattino. Usa almeno tre elementi: alzarsi, alle…, andare in…, in macchina/a piedi, di solito."], ["Racconta cosa fai la sera. Usa almeno tre elementi: tornare a casa, guardare, televisione, parlare con, dopo."], ["Descrivi un vicino o una persona che incontri spesso. Usa almeno tre elementi: incontrare, salutare, conoscere, gentile, parlare con."], ["Esprimi un’opinione su un comportamento poco gentile. Usa almeno tre elementi: fare finta, non salutare, secondo me, perché, vicino."], ["Confronta una tua abitudine con quella di un personaggio del racconto. Usa almeno tre elementi: di solito, la mattina, la sera, invece, perché."]]
    },
    6: {
      texts: [
        ["Il signor Persichetti incontra i vampiri dopo il tramonto e invita ogni tanto la famiglia a cena. Gli zombi sono amici di suo figlio Marco; il narratore regala loro un panettone. Il licantropo non guida, quindi riceve un passaggio. La mummia abita nel palazzo.", [
          ["Quale pronome sostituisce «i vampiri» in «incontra i vampiri»?", "Li", "Gli", "Le", "I vampiri è oggetto diretto maschile plurale: li."], ["Quale pronome sostituisce «alla mummia» in «mando una cartolina»?", "Le", "La", "Li", "Alla mummia è complemento indiretto femminile: le."], ["Perché il licantropo riceve un passaggio?", "Non guida", "È pallido", "Parla etrusco", "Il racconto dice che non guida."], ["Chi gioca con Marco?", "La figlia degli zombi", "La figlia della mummia", "La moglie del licantropo", "La figlia zombi gioca in cortile con Marco."], ["Quando incontra i vampiri?", "Dopo il tramonto", "Alle sette", "A Natale", "Li incontra di solito dopo il tramonto."]
        ]],
        ["La mummia parla una lingua che il narratore non conosce. I vicini del terzo piano, invece, sono impiegati: si alzano alle sette, tornano alle nove e guardano la televisione. Il narratore fa finta di non vederli. Per parlare di una quantità usa ne: «Quante lingue? Ne parlo tre».", [
          ["Quale pronome completa: «Non ___ capisco» riferito alla lingua?", "La", "Le", "Gli", "Lingua è femminile singolare: la."], ["Quale forma sostituisce «di lingue» in una quantità?", "Ne", "Li", "Le", "Ne riprende una quantità introdotta da di o una quantità espressa."], ["Che cosa fanno i vicini alle nove?", "Tornano a casa", "Si alzano", "Vanno al bar", "Il testo dice che rientrano alle nove."], ["Che cosa fa finta di fare il narratore?", "Di non vedere i vicini", "Di parlare azteco", "Di guidare", "Fa finta di non vederli."], ["Quale frase esprime conoscenza di una lingua?", "Conosco bene l’italiano", "Dico bene l’italiano", "Parlo di l’italiano", "Conoscere si usa per lingue o persone note; parlare indica usare una lingua."]
        ]]
      ],
      orders: ["Dopo il tramonto incontro i vampiri.", "Gli zombi regalano bambole fatte a mano.", "Il licantropo mi offre il caffè.", "La mummia paga con monete antiche.", "I vicini non li saluto."] ,
      manip: [
        [["Sostituisci «il cane»: «Porto il cane al supermercato».", "Lo porto al supermercato", "Gli porto al supermercato", "La porto al supermercato", "Cane è oggetto diretto maschile singolare: lo."], ["Sostituisci «alla mummia»: «Mando una cartolina alla mummia». ", "Le mando una cartolina", "La mando una cartolina", "Li mando una cartolina", "Alla mummia è complemento indiretto femminile: le."], ["Completa la quantità: «Quante lingue parli? — ___ parlo tre». ", "Ne", "Le", "Li", "Ne sostituisce una quantità di lingue."], ["Scegli il verbo per una persona conosciuta: «___ bene il mio vicino». ", "Conosco", "So", "Dico", "Conoscere si usa per persone note."], ["Scegli la forma per «fare finta di non vedere i vicini».", "Non vederli", "Non vederle", "Non vederlo", "Vicini è maschile plurale: li, unito all’infinito."]],
        [["I vampiri incontrano il narratore.", "Il narratore li incontra.", "Il narratore gli incontra.", "Il narratore le incontra.", "Vampiri è oggetto diretto maschile plurale: li."], ["Il narratore manda una cartolina alla mummia.", "Le manda una cartolina.", "La manda una cartolina.", "Gli manda una cartolina.", "Alla mummia è complemento indiretto: le."], ["La mummia parla del tempo.", "Ne parla.", "Lo parla.", "Gli parla.", "Parlare di qualcosa si riprende con ne."], ["Il narratore dà un passaggio al licantropo.", "Gli dà un passaggio.", "Lo dà un passaggio.", "La dà un passaggio.", "Al licantropo è complemento indiretto maschile singolare: gli."], ["Il narratore non saluta i vicini.", "Non li saluta.", "Non gli saluta.", "Non le saluta.", "I vicini è oggetto diretto maschile plurale: li."]]
      ],
      cloze: [
        [["Incontro i vampiri dopo il ", "tramonto", ".", "La locuzione temporale è dopo il tramonto."], ["Gli zombi regalano bambole fatte a ", "mano", ".", "La collocazione è fatto a mano."], ["Il licantropo non guida: gli do un ", "passaggio", ".", "L’espressione è dare un passaggio."], ["La mummia manda una cartolina con una veduta delle ", "Piramidi", ".", "Il testo menziona le Piramidi."], ["Non conosco la lingua: non ", "la", " capisco.", "Lingua è femminile singolare: la."]],
        [["Quante lingue parli? — ___ parlo tre.", "Ne", ".", "Ne esprime una quantità di lingue."], ["Mando una cartolina alla mummia: ___ mando una cartolina.", "Le", ".", "Le sostituisce alla mummia."], ["I vicini sono strani: non ___ saluto.", "li", ".", "Li sostituisce i vicini come oggetto diretto."], ["Conosco bene la mia vicina: ___ conosco da anni.", "la", ".", "La sostituisce la vicina."], ["Il licantropo non guida: ___ do un passaggio.", "gli", ".", "Gli sostituisce al licantropo."]]
      ],
      guided: [
        [["Correggi: «I vampiri? Gli incontro dopo il tramonto». Riscrivi: ", "I vampiri? Li incontro dopo il tramonto.", "", "I vampiri è oggetto diretto plurale: li."], ["Correggi: «Alla mummia la mando una cartolina». Riscrivi: ", "Alla mummia le mando una cartolina.", "", "Alla mummia è complemento indiretto: le."], ["Correggi: «Quante lingue parli? — Le parlo tre». Riscrivi: ", "Quante lingue parli? — Ne parlo tre.", "", "Per una quantità si usa ne."], ["Correggi: «Conosco a Marco». Riscrivi senza a: ", "Conosco Marco.", "", "Conoscere una persona è transitivo diretto, senza preposizione a."], ["Correggi: «Non vedo i vicini: faccio finta di non gli vedere». Riscrivi: ", "Faccio finta di non vederli.", "", "Vicini è oggetto diretto maschile plurale: vederli."]],
        [["Correggi: «Non capisco il lingua della mummia». Riscrivi: ", "Non capisco la lingua della mummia.", "", "Lingua è femminile: la lingua."], ["Correggi: «Gli do un passaggio i licantropo». Riscrivi: ", "Gli do un passaggio al licantropo.", "", "Si dice dare un passaggio a qualcuno."], ["Correggi: «La cartolina? Le mando alla mummia». Riscrivi sostituendo cartolina: ", "La cartolina? La mando alla mummia.", "", "Cartolina è oggetto diretto femminile singolare: la."], ["Correggi: «Parlo il tempo con la mummia». Riscrivi: ", "Parlo del tempo con la mummia.", "", "Si parla di qualcosa: del tempo."], ["Correggi: «Conosco bene Roma: ne conosco bene». Riscrivi: ", "Conosco bene Roma.", "", "Roma è oggetto diretto; senza quantità si usa la forma piena o la."]]
      ],
      personal: [["Descrivi tre persone che conosci. Usa almeno tre elementi: conoscere, lo/la conosco, simpatico/a, vicino/a, da… anni."], ["Racconta che cosa regali o mandi a una persona. Usa almeno tre elementi: regalare, mandare, gli/le, cartolina, a Natale."], ["Descrivi le lingue che parli o conosci. Usa almeno tre elementi: parlare, conoscere, ne parlo, una/due/tre, bene."], ["Racconta un favore che fai a un amico. Usa almeno tre elementi: gli/le, dare un passaggio, portare, perché, non guida."], ["Descrivi come ti comporti con i vicini. Usa almeno tre elementi: li conosco, li saluto, parlare con, a volte, gentile."]]
    },
    7: {
      texts: [
        ["Il signor Persichetti invita alcuni vicini a cena. I vampiri arrivano dopo il tramonto e portano il pipistrello; gli zombi portano bambole fatte a mano. Il licantropo arriva con il cane e offre il caffè. La mummia porta una cartolina delle Piramidi.", [
          ["Chi arriva dopo il tramonto?", "I vampiri", "Gli impiegati", "La mummia", "I vampiri si incontrano di solito dopo il tramonto."], ["Che cosa portano gli zombi?", "Bambole fatte a mano", "Scatolette", "Monete antiche", "Le bambole sono il loro regalo originale."], ["Con chi arriva il licantropo?", "Con il cane", "Con i figli", "Con una gatta", "Il licantropo vive con il cane."], ["Che cosa offre il licantropo?", "Il caffè", "Il panettone", "Una cartolina", "Nel racconto offre il caffè al narratore."], ["Che cosa porta la mummia?", "Una cartolina delle Piramidi", "Un pipistrello", "Un panettone", "La mummia manda cartoline con la veduta delle Piramidi."]
        ]],
        ["Alla cena il narratore racconta che i vicini del terzo piano sono i veri mostri: si alzano alle sette, stanno due ore in macchina e guardano la televisione fino a sera. I suoi amici insoliti, invece, sono gentili. Il narratore li conosce bene e parla con loro.", [
          ["Chi sono i veri mostri secondo il narratore?", "I vicini del terzo piano", "I vampiri", "Gli zombi", "Sono i due impiegati del terzo piano."], ["Quanto tempo stanno in macchina?", "Due ore", "Sette ore", "Nove ore", "Il testo dice due ore."], ["Come sono gli amici insoliti?", "Gentili", "Scortesi", "Sempre pallidi e tristi", "Nel racconto sono descritti come gentili."], ["Quale frase significa che li conosce bene?", "Li conosco bene", "Gli conosco bene", "Ne conosco bene", "Persone maschili plurali come amici si riprendono con li."], ["Di che cosa parla con gli amici?", "Di argomenti quotidiani e del tempo", "Solo di lavoro", "Solo di animali", "Nel racconto conversa con i vicini e la mummia parla del tempo."]
        ]]
      ],
      orders: ["Invito i miei vicini insoliti a cena.", "I vampiri arrivano dopo il tramonto.", "Gli zombi portano bambole fatte a mano.", "Il licantropo mi offre il caffè.", "Non saluto i vicini del terzo piano."] ,
      manip: [
        [["Sostituisci «i miei amici»: «Conosco i miei amici». ", "Li conosco", "Gli conosco", "Ne conosco", "Amici è oggetto diretto maschile plurale: li."], ["Sostituisci «alla mummia»: «Mando una cartolina alla mummia». ", "Le mando una cartolina", "La mando una cartolina", "Li mando una cartolina", "Alla mummia è complemento indiretto femminile: le."], ["Esprimi quantità: «Quanti vicini conosci? — Conosco tre». ", "Ne conosco tre", "Li conosco tre", "Gli conosco tre", "Ne sostituisce una quantità numerica."], ["Scegli conoscere o sapere: «___ bene i miei vicini». ", "Conosco", "So", "Parlo", "Conoscere si usa per persone note."], ["Scegli dire o parlare: «___ con i vicini del tempo». ", "Parlo", "Dico", "Conosco", "Si dice parlare con qualcuno di qualcosa."]],
        [["I vampiri arrivano dopo il tramonto.", "I vampiri arrivano dopo il tramonto.", "Dopo arrivano vampiri il tramonto.", "I vampiri arriva dopo il tramonto.", "Il soggetto plurale i vampiri richiede arrivano."], ["Gli zombi portano le bambole.", "Gli zombi le portano.", "Gli zombi gli portano.", "Gli zombi li portano.", "Bambole è femminile plurale: le."], ["La mummia parla del tempo.", "La mummia ne parla.", "La mummia lo parla.", "La mummia gli parla.", "Ne riprende parlare di qualcosa."], ["Non saluto i vicini.", "Non li saluto.", "Non gli saluto.", "Non le saluto.", "Vicini è oggetto diretto maschile plurale: li."], ["Il licantropo dà un passaggio al narratore? No, il narratore accompagna lui.", "Il narratore gli dà un passaggio.", "Il narratore lo dà un passaggio.", "Il narratore la dà un passaggio.", "Al licantropo è complemento indiretto maschile singolare: gli."]]
      ],
      cloze: [
        [["Invito i miei vicini insoliti a ", "cena", ".", "La collocazione è invitare a cena."], ["I vampiri arrivano dopo il ", "tramonto", ".", "Il racconto colloca l’incontro dopo il tramonto."], ["Gli zombi portano bambole fatte a ", "mano", ".", "La locuzione è fatto a mano."], ["Il licantropo offre il ", "caffè", ".", "Il licantropo offre il caffè al narratore."], ["La mummia manda una cartolina con le ", "Piramidi", ".", "La cartolina mostra le Piramidi."]],
        [["I vicini si alzano alle ", "sette", ".", "La routine dei vicini comincia alle sette."], ["Passano due ore in ", "macchina", ".", "Il testo dice che viaggiano in macchina."], ["Non ___ saluto quando li incontro.", "li", "", "Li riprende i vicini come oggetto diretto."], ["Quante lingue parli? — ___ parlo due.", "Ne", ".", "Ne esprime una quantità."], ["Conosco bene i miei ", "vicini", ".", "Si usa conoscere con persone che si conoscono."]]
      ],
      guided: [
        [["Correggi: «Li telefono alla mummia». Riscrivi: ", "Le telefono alla mummia.", "", "Alla mummia è complemento indiretto femminile: le."], ["Correggi: «Conosco gli amici e gli saluto». Riscrivi: ", "Conosco gli amici e li saluto.", "", "Gli amici è oggetto diretto di saluto: li."], ["Correggi: «Quante lingue conosci? — Le conosco tre». Riscrivi: ", "Quante lingue conosci? — Ne conosco tre.", "", "La quantità numerica richiede ne."], ["Correggi: «Dico con i miei amici ogni giorno». Riscrivi con il verbo appropriato: ", "Parlo con i miei amici ogni giorno.", "", "Per una conversazione si usa parlare con qualcuno."], ["Correggi: «So bene il mio vicino». Riscrivi: ", "Conosco bene il mio vicino.", "", "Per una persona conosciuta si usa conoscere."]],
        [["Correggi: «I vicini del terzo piano sono vero mostri». Riscrivi: ", "I vicini del terzo piano sono veri mostri.", "", "Mostri è maschile plurale: veri."], ["Correggi: «Il licantropo gli conosco». Riscrivi: ", "Conosco il licantropo.", "", "Conoscere una persona usa il complemento oggetto diretto."], ["Correggi: «Ne saluto i vampiri dopo il tramonto». Riscrivi con pronome diretto: ", "Li saluto dopo il tramonto.", "", "I vampiri è oggetto diretto maschile plurale: li."], ["Correggi: «Parlo il tempo con la mummia». Riscrivi: ", "Parlo del tempo con la mummia.", "", "Si parla di qualcosa: del tempo."], ["Correggi: «Le bambole? Gli porto a cena». Riscrivi: ", "Le bambole? Le porto a cena.", "", "Bambole è oggetto diretto femminile plurale: le."]]
      ],
      personal: [["Organizza una cena con amici o vicini. Usa almeno tre elementi: invitare a cena, portare, offrire, gli/le, insieme."], ["Descrivi tre persone che inviteresti. Usa almeno tre elementi: conoscere, simpatico/a, gentile, parlare con, vicino/a."], ["Racconta una tua routine quotidiana. Usa almeno tre elementi: alzarsi, alle…, andare in…, tornare, di solito."], ["Racconta che cosa regaleresti a un amico. Usa almeno tre elementi: regalare, gli/le, fatto a mano, cartolina, perché."], ["Immagina un vicino insolito ma gentile e presentalo in 2–3 frasi. Usa almeno tre elementi: essere, abitare, conoscere, parlare, aiutare."]]
    }
  };

  function makeOptions(tuple, index) {
    const labels = tuple.slice(1, 4);
    const correctIndex = index % 3;
    const rotated = labels.slice();
    [rotated[0], rotated[correctIndex]] = [rotated[correctIndex], rotated[0]];
    return { options: rotated.map((label, i) => ({ value: ["a", "b", "c"][i], label })), answer: ["a", "b", "c"][correctIndex] };
  }

  function stableScramble(words, seed) {
    const result = words.map((word, position) => ({ word, position }));
    let value = Array.from(seed).reduce((hash, char) => (Math.imul(hash ^ char.charCodeAt(0), 16777619) >>> 0), 2166136261);
    for (let i = result.length - 1; i > 0; i--) {
      value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
      const j = value % (i + 1);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return { words: result.map(token => token.word), answers: words.map((_, position) => result.findIndex(token => token.position === position)) };
  }

  function addExercise(target, session, phaseIndex, slot, type, title, instructions, tuples, extra = {}) {
    const phase = ["Comprensione", "Manipolazione", "Consolidamento", "Produzione guidata", "Personalizzazione"][phaseIndex];
    const id = `u047_s${session}_p${phaseIndex + 1}_${slot}`;
    const items = tuples.map((tuple, index) => {
      const itemId = `i${index + 1}`;
      if (type === "multiple_choice") {
        const { options, answer } = makeOptions(tuple, index);
        return { id: itemId, prompt: tuple[0], options, answers: [answer], explanation: tuple[4] };
      }
      if (type === "word_order") {
        const result = stableScramble(tuple.split(" "), `${id}|${index}|${tuple}`);
        return { id: itemId, prompt: "Ricostruisci la frase. / Составь предложение.", words: result.words, answers: result.answers, explanation: `Ordine corretto: «${tuple}»` };
      }
      if (type === "gap_fill") return { id: itemId, before: tuple[0], after: tuple[2], answers: Array.isArray(tuple[1]) ? tuple[1] : [tuple[1]], explanation: tuple[3] };
      return { id: itemId, prompt: tuple };
    });
    target.push({
      id, unitNumber: 47, sessionNumber: session, tier: phaseIndex === 4 ? "Produzione" : phaseIndex === 3 ? "Intermedio" : "Base",
      tierLabel: `Sessione ${session} · ${phase} ${slot.toUpperCase()}`,
      phase, type, title: `${session}.${target.filter(ex => ex.sessionNumber === session).length + 1} ${title}`,
      instructions, items, ...extra
    });
  }

  const exercises = [];
  sessions.forEach(({ number }, sessionIndex) => {
    const d = content[number];
    const bilingual = " / Выполни задание.";
    d.texts.forEach(([text, questions], index) => addExercise(exercises, number, 0, index ? "b" : "a", "multiple_choice", `Comprensione · ${index ? "dettagli" : "significato globale"}`, `Leggi il testo e scegli la risposta corretta.${bilingual}`, questions, { example: text }));
    addExercise(exercises, number, 1, "a", "word_order", "Manipolazione · Ricomponi le frasi", `Riordina le parole per ricostruire la frase.${bilingual}`, d.orders);
    addExercise(exercises, number, 1, "b", "multiple_choice", "Manipolazione · Strutture e significati", `Scegli la trasformazione o la forma corretta.${bilingual}`, d.manip[0]);
    // L’attività B usa una scelta tra trasformazioni/forme, con risposta e feedback verificabili.
    // Se i dati sono frasi di trasformazione, converte ciascuna nella domanda corretta.
    const manipulation = exercises[exercises.length - 1];
    if (number === 1) {
      manipulation.items = d.manip[1].map((tuple, index) => {
        const { options, answer } = makeOptions([tuple[0], tuple[1], tuple[2], tuple[3], tuple[4]], index);
        return { id: `i${index + 1}`, prompt: tuple[0], options, answers: [answer], explanation: tuple[4] };
      });
    } else if ([3, 4, 5, 6, 7].includes(number)) {
      // Questi item verificano direttamente l’uso funzionale della struttura bersaglio.
      manipulation.items = d.manip[1].map((tuple, index) => {
        const { options, answer } = makeOptions([tuple[0], tuple[1], tuple[2], tuple[3], tuple[4]], index);
        return { id: `i${index + 1}`, prompt: tuple[0], options, answers: [answer], explanation: tuple[4] };
      });
    }
    d.cloze.forEach((tuples, index) => addExercise(exercises, number, 2, index ? "b" : "a", "gap_fill", `Consolidamento · ${index ? "messaggi e collocazioni" : "completa nel contesto"}`, `Completa ogni frase o messaggio.${bilingual}`, tuples));
    d.guided.forEach((tuples, index) => addExercise(exercises, number, 3, index ? "b" : "a", "gap_fill", `Produzione guidata · ${index ? "caccia all’errore" : "correggi il modello"}`, `Riscrivi la frase corretta nello spazio.${bilingual}`, tuples));
    d.personal.forEach((prompts, index) => addExercise(exercises, number, 4, index ? "b" : "a", "open_response", `Personalizzazione · ${index ? "la mia esperienza" : "parlo di me"}`, `Scrivi 2–3 frasi per ogni traccia e usa almeno tre parole o strutture indicate. Risposte da rivedere con l’insegnante.${bilingual}`, prompts));
  });

  const publishedExercises = [];
  let sessionOneCount = 0;
  exercises.forEach(exercise => {
    if (exercise.sessionNumber === 1) {
      if (sessionOneCount >= 10) return;
      sessionOneCount++;
    }
    publishedExercises.push(exercise);
  });

  window.HOMEWORK_EXERCISES_CATALOG["47"] = {
    unitNumber: 47,
    unitSlug: "u_047",
    unitTitle: "Unità 47 · I mostri / Урок 47 · Монстры",
    level: "A2",
    description: "7 sessioni complete · 10 esercizi per sessione (2 per ciascuna delle 5 fasi) · 5 item per esercizio. Correzione inline e revisione docente in stile Unità 14.",
    sessions,
    defaultExerciseIds: publishedExercises.filter(ex => ex.sessionNumber === 1).map(ex => ex.id),
    exercises: publishedExercises
  };
})();
