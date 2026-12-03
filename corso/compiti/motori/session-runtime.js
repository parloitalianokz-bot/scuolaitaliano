(() => {
  "use strict";

  const firebaseConfig = {
    databaseURL: "https://esercizi-parlo-italiano-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "esercizi-parlo-italiano"
  };
  const TEACHER_PINS = { Antonio: "2202", Assel: "2109" };
  const dataNode = document.getElementById("session-data");
  const root = document.getElementById("session-app");
  const message = document.getElementById("session-message");
  const params = new URLSearchParams(location.search);
  const assignmentId = params.get("assignment");
  const session = (() => {
    try { return JSON.parse(localStorage.getItem("parlo_session") || "null"); }
    catch (_) { return null; }
  })();
  let assignmentRef = null;
  let submissionRef = null;
  let assignment = null;
  let submission = {};
  let teacherReview = {};
  let answers = {};
  let aiCorrections = {};
  let aiCorrectionGrades = {};
  const pendingAnswerTimers = new Map();
  const pendingAnswerWrites = new Set();
  const draftAnswers = new Map();
  let isTeacher = false;
  let isPreview = false;
  let activeSectionIndex = 0;

  function say(text, kind = "info") {
    message.textContent = text;
    message.dataset.kind = kind;
    message.hidden = !text;
  }

  function safeNameKey(name) {
    return Array.from(name || "").map(char => char.codePointAt(0).toString(16)).join("_") || "studente";
  }

  function safeFirebaseKey(value) {
    return String(value).replace(/[.#$\/[\]]/g, "_");
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function canStudentEdit() {
    return !isTeacher && (isPreview || !["pending", "reviewed"].includes(submission.status));
  }

  function applyAIGrade(input, grade) {
    input.classList.toggle("is-correct", grade === "approved");
    input.classList.toggle("is-incorrect", grade === "rejected");
  }

  function updateSubmissionFromSnapshot(snapshot) {
    submission = snapshot.val() || {};
    answers = submission.answers || {};
    teacherReview = submission.teacherReview || {};
    aiCorrections = submission.aiCorrections || {};
    aiCorrectionGrades = submission.aiCorrectionGrades || {};
  }

  function answerDraftKey(sectionId, itemId) {
    return `${sectionId}::${itemId}`;
  }

  function setAnswerDraft(sectionId, itemId, value) {
    draftAnswers.set(answerDraftKey(sectionId, itemId), value);
  }

  function savedAnswer(sectionId, itemId) {
    const key = answerDraftKey(sectionId, itemId);
    return draftAnswers.has(key) ? draftAnswers.get(key) : answers?.[sectionId]?.[itemId]?.answer ?? "";
  }

  function normalizeAnswer(value) {
    return String(value || "").trim().toLocaleLowerCase("it")
      .replace(/[’‘`]/g, "'").replace(/\s+/g, " ");
  }

  function autoAnswerIsCorrect(section, item, value) {
    const acceptedValues = item.answers == null
      ? [item.answer]
      : Array.isArray(item.answers) ? item.answers : [item.answers];
    return acceptedValues.filter(Boolean).map(normalizeAnswer).includes(normalizeAnswer(value));
  }

  function autoFeedbackText(section, item) {
    const italianHint = item.hintIt || (section.autoCorrection === "preposition"
      ? "Controlla la preposizione che si usa con questo luogo."
      : section.autoCorrection === "conjugation"
        ? "Rileggi il soggetto e controlla la forma del verbo."
        : "Rileggi la frase e scegli la parola più adatta al contesto.");
    const russianHint = item.hintRu || (section.autoCorrection === "preposition"
      ? "Проверь предлог, который употребляется с этим местом."
      : section.autoCorrection === "conjugation"
        ? "Внимательно посмотри на подлежащее и проверь форму глагола."
        : "Перечитай предложение и выбери слово, которое подходит по смыслу.");
    return `🇮🇹 Non ancora. Indizio: ${italianHint}\n🇷🇺 Пока не совсем. Подсказка: ${russianHint}`;
  }

  function aiCorrectionInstructions(section, item) {
    if (section.id === "caccia_errori") {
      return "Questa è un'attività di correzione di una frase: la consegna contiene la frase errata e il testo dello studente è il suo tentativo di riscrittura. Valuta il tentativo rispetto alla regola grammaticale da correggere e al contesto. La risposta attesa fornita nella consegna è un esempio di soluzione, non l'unica formulazione accettabile: accetta qualsiasi variante grammaticalmente corretta, naturale e coerente con il significato e con la regola richiesta, anche se usa una preposizione o una formulazione diversa dall'esempio (per esempio, «nel parco» può essere corretto quanto «al parco» nel contesto appropriato). Non segnare come errore una variante italiana valida solo perché diversa dalla risposta attesa. Se la frase dello studente corregge l'errore richiesto ed è corretta, scrivi esclusivamente: Текст правильный. Ошибок нет. Se resta un errore, scrivi soltanto la frase corretta, poi una sola spiegazione breve in russo adatta a uno studente A1. Rivolgiti allo studente, mai al docente; non aggiungere introduzioni, commenti sul compito, citazioni della consegna o testo come «Correggiamo la frase». Non racchiudere la frase tra virgolette.";
    }

    if (section.id === "settimana") {
      const weeklyInstructions = {
        week1: "Correggi questa singola risposta di uno studente russofono A1 alla domanda: «Dal lunedì al venerdì, dove vai di solito per lavoro o per studiare, e a che ora torni a casa?». Verifica che siano indicati sia un luogo sia l’orario di rientro. Per errori su preposizioni di luogo (in ufficio, all’università, a casa; attenzione a «nel ufficio» e a «in casa» quando significa andare a casa) usa [PREP], senza dare subito la forma corretta; per l’orario usa [PREP] se manca o è errata la costruzione «alle + numero»; per il presente indicativo (vado, lavoro, studio, torno, esco) usa [VERB]. Usa «→ ...» solo per parole mancanti ([X]) o lessico di professioni/luoghi fuori dal programma A1.",
        week2: "Correggi questa singola risposta di uno studente russofono A1 alla domanda: «Nel tempo libero, fai sport? Dove vai, quando e con chi?». Verifica se fa sport e, se sì, che indichi luogo, momento e compagnia. Per preposizioni dei luoghi (in palestra, in piscina, allo stadio, al parco; attenzione a «al stadio») e per «giocare a tennis/calcio» usa [PREP], senza dare subito la forma corretta; per l’accordo «da solo/da sola» usa [ACC]; per il presente indicativo usa [VERB]. Usa «→ ...» solo per parole mancanti ([X]) o nomi di sport complessi fuori dal livello A1.",
        week3: "Correggi questa singola risposta di uno studente russofono A1 alla domanda: «La sera, esci spesso o preferisci restare a casa? Dove vai quando esci?». Verifica che dica se esce o resta a casa e indichi almeno un luogo serale. Per «uscire» (esco, non «usco») e «preferisco + infinito» senza preposizione usa [VERB]; per i luoghi (restare a casa, al ristorante, in pizzeria, al cinema, a teatro, al concerto, in discoteca; attenzione a «in cinema», «nel teatro», «sul concerto») usa [PREP]; per la doppia negazione «non ... mai» usa [SINT]. Usa «→ ...» solo per lessico nuovo fuori dal livello A1 o parole mancanti ([X]).",
        week4: "Correggi questa singola risposta di uno studente russofono A1 alla domanda: «Il fine settimana (sabato e domenica), che cosa fai di solito e che cosa non fai mai?». Verifica che contrasti un’abitudine del weekend con un’attività che non fa mai. Per la posizione di «non ... mai» e l’uso di connettivi come «invece», «però», «perché» usa [SINT]; per preposizioni di luogo usa [PREP]; per il presente indicativo e «piacere» (mi piace/mi piacciono; attenzione al calco «io piace») usa [VERB]. Usa «→ ...» solo se manca un connettivo essenziale ([X]) o per lessico fuori programma A1."
      };
      const specificInstructions = weeklyInstructions[item.id];
      if (specificInstructions) {
        return `${specificInstructions} Scrivi un feedback breve, incoraggiante e rivolto direttamente allo studente, in russo, massimo 3–4 righe. Se ci sono errori nelle regole studiate, indica soltanto i codici e invita lo studente ad autocorreggersi, senza svelare la forma esatta. Per parole mancanti o lessico fuori livello, indica la soluzione con «→». Se la risposta è completa e corretta, scrivi esclusivamente: Текст правильный. Ошибок нет. Non rivolgerti all’insegnante e non riscrivere tutta la risposta.`;
      }
    }

    return "Rispondi direttamente allo studente e correggi soltanto la risposta relativa alla consegna di questo esercizio. Usa esclusivamente il titolo, le istruzioni e la domanda forniti qui sopra: non dedurre il compito dal numero dell’esercizio e non applicare istruzioni o soluzioni di altri esercizi. Rispetta il tipo di attività: correggi o riformula una frase mantenendone il significato; per una domanda o una produzione libera, valuta pertinenza, contenuto e grammatica senza imporre una risposta modello. Accetta formulazioni equivalenti corrette. Se la risposta è corretta, scrivi esclusivamente: Текст правильный. Ошибок нет. Se è errata, fornisci soltanto la risposta completa corretta per questo esercizio in italiano e una spiegazione molto breve e semplice in russo, adatta a uno studente A1 a metà percorso. Non rivolgerti all’insegnante, non descrivere o valutare lo studente e non aggiungere informazioni, errori, saluti, introduzioni, titoli, elenchi, complimenti, consigli o domande.";
  }

  function reviewFor(sectionId, itemId) {
    return teacherReview.items?.[safeFirebaseKey(sectionId)]?.[safeFirebaseKey(itemId)] || {};
  }

  async function persistAnswer(sectionId, itemId, value) {
    const draftKey = answerDraftKey(sectionId, itemId);
    setAnswerDraft(sectionId, itemId, value);
    const previous = answers?.[sectionId]?.[itemId]?.answer ?? "";
    if (isPreview || !submissionRef) {
      answers[sectionId] = { ...(answers[sectionId] || {}), [itemId]: { answer: value } };
      return true;
    }
    if (!canStudentEdit()) return false;

    try {
      const result = await submissionRef.transaction(current => {
        current = current || { studentName: session.name, status: "in-progress", answers: {} };
        if (["pending", "reviewed"].includes(current.status)) return;
        const currentAnswers = current.answers || {};
        const currentSection = currentAnswers[sectionId] || {};
        const priorValue = currentSection[itemId]?.answer ?? "";
        current.answers = {
          ...currentAnswers,
          [sectionId]: { ...currentSection, [itemId]: { answer: value } }
        };
        current.studentName = session.name;
        if (current.status !== "revision-needed") current.status = "in-progress";
        current.updatedAt = Date.now();

        if (normalizeAnswer(priorValue) !== normalizeAnswer(value)) {
          const sectionKey = safeFirebaseKey(sectionId);
          const itemKey = safeFirebaseKey(itemId);
          if (current.aiCorrections?.[sectionKey]) {
            delete current.aiCorrections[sectionKey][itemKey];
            if (!Object.keys(current.aiCorrections[sectionKey]).length) delete current.aiCorrections[sectionKey];
          }
          if (current.aiCorrectionGrades?.[sectionKey]) {
            delete current.aiCorrectionGrades[sectionKey][itemKey];
            if (!Object.keys(current.aiCorrectionGrades[sectionKey]).length) delete current.aiCorrectionGrades[sectionKey];
          }
        }
        return current;
      });
      updateSubmissionFromSnapshot(result.snapshot);
      if (result.committed && draftAnswers.get(draftKey) === value) draftAnswers.delete(draftKey);
      if (!result.committed) {
        if (["pending", "reviewed"].includes(submission.status)) {
          say("Il compito è già stato inviato e non può essere modificato.", "error");
          render();
        }
        return false;
      }
      return true;
    } catch (_) {
      say("Errore nel salvataggio della risposta. Controlla la connessione.", "error");
      return false;
    }
  }

  function scheduleAnswerSave(sectionId, itemId, value, immediate = false) {
    const key = `${sectionId}::${itemId}`;
    let pending = pendingAnswerTimers.get(key);
    if (!pending) pending = { sectionId, itemId };
    pending.value = value;
    if (pending.timer) clearTimeout(pending.timer);

    const save = () => {
      pendingAnswerTimers.delete(key);
      pending.timer = null;
      const write = persistAnswer(sectionId, itemId, pending.value);
      pendingAnswerWrites.add(write);
      write.finally(() => pendingAnswerWrites.delete(write));
      return write;
    };

    if (immediate) {
      pendingAnswerTimers.delete(key);
      return save();
    }
    pending.timer = setTimeout(save, 350);
    pendingAnswerTimers.set(key, pending);
    return Promise.resolve(true);
  }

  async function flushAnswerSaves() {
    const pending = Array.from(pendingAnswerTimers.values());
    pending.forEach(entry => {
      if (entry.timer) clearTimeout(entry.timer);
      scheduleAnswerSave(entry.sectionId, entry.itemId, entry.value, true);
    });
    while (pendingAnswerWrites.size) {
      await Promise.all(Array.from(pendingAnswerWrites));
    }
  }

  async function persistAICorrection(sectionId, itemId, answer, correction, grade) {
    const sectionKey = safeFirebaseKey(sectionId);
    const itemKey = safeFirebaseKey(itemId);
    let blockedStatus = null;
    const result = await submissionRef.transaction(current => {
      blockedStatus = null;
      current = current || { studentName: session.name, status: "in-progress", answers: {} };
      if (["pending", "reviewed"].includes(current.status)) {
        blockedStatus = current.status;
        return;
      }
      const currentAnswers = current.answers || {};
      const currentSection = currentAnswers[sectionId] || {};
      current.answers = {
        ...currentAnswers,
        [sectionId]: { ...currentSection, [itemId]: { answer } }
      };
      current.studentName = session.name;
      current.status = current.status || "in-progress";
      current.updatedAt = Date.now();
      current.aiCorrections = current.aiCorrections || {};
      current.aiCorrectionGrades = current.aiCorrectionGrades || {};
      current.aiCorrections[sectionKey] = { ...(current.aiCorrections[sectionKey] || {}), [itemKey]: correction };
      current.aiCorrectionGrades[sectionKey] = { ...(current.aiCorrectionGrades[sectionKey] || {}), [itemKey]: grade };
      return current;
    });
    updateSubmissionFromSnapshot(result.snapshot);
    return { committed: result.committed, blockedStatus };
  }

  function renderStudentItem(section, item, index) {
    const isStory = section.type === "inline_story";
    const card = element(isStory ? "span" : "div", isStory ? "session-blog-gap" : "session-item");
    const current = savedAnswer(section.id, item.id);

    if (section.type === "inline_gap_fill" || isStory) {
      const row = isStory ? card : element("div", "session-inline-row");
      if (!isStory) row.appendChild(element("span", "session-inline-number", `${index + 1}.`));
              if (item.image) {

        const image = document.createElement("img");
        image.className = "session-place-image";
        image.src = item.image;
        image.alt = `Illustrazione: ${item.place || "luogo"}`;
        image.loading = "lazy";
        row.appendChild(image);
      }

      const sentence = element(isStory ? "span" : "p", isStory ? "" : "session-inline-sentence");
      const parts = String(item.prompt || "").split("___");
      sentence.appendChild(document.createTextNode(parts[0]));
      const selectOptions = Array.isArray(item.options) ? item.options : null;
      const input = document.createElement(selectOptions?.length ? "select" : "input");
      input.className = "session-gap-input";
      if (selectOptions?.length) {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "— scegli —";
        input.appendChild(placeholder);
        selectOptions.forEach((option, optionIndex) => {
          const choice = document.createElement("option");
          choice.value = String(option.value ?? optionIndex);
          choice.textContent = option.label ?? option.value ?? option;
          input.appendChild(choice);
        });
        input.value = String(current);
      } else {
        input.type = "text";
        input.value = current;
        input.maxLength = isStory ? 24 : 8;
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
      }
      input.disabled = !canStudentEdit();
      input.setAttribute("aria-label", item.ariaLabel || (isStory ? `Risposta per ${item.id}` : `Preposizione per ${item.place || item.id}`));
      input.addEventListener("input", () => setAnswerDraft(section.id, item.id, input.value));
      input.addEventListener("change", () => {
        setAnswerDraft(section.id, item.id, input.value);
        persistAnswer(section.id, item.id, input.value.trim());
      });
      sentence.append(input, document.createTextNode(parts.slice(1).join("___")));
      row.appendChild(sentence);
      if (section.autoCorrection) {
        const feedback = element("p", "session-auto-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        feedback.hidden = true;
        const check = () => {
          const value = normalizeAnswer(input.value);
          if (!value) {
            input.classList.remove("is-correct", "is-incorrect");
            feedback.hidden = true;
            return;
          }
          const accepted = (item.answers || [item.answer]).filter(Boolean).map(normalizeAnswer);
          const correct = accepted.includes(value);
          input.classList.toggle("is-correct", correct);
          input.classList.toggle("is-incorrect", !correct);
          feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
          feedback.textContent = correct ? "" : autoFeedbackText(section, item);
          feedback.hidden = correct;
        };
        input.addEventListener("change", check);
        input.addEventListener("blur", check);
        input.addEventListener("input", () => {
          input.classList.remove("is-correct", "is-incorrect");
          feedback.hidden = true;
        });
        card.appendChild(feedback);
        if (current) check();
      }
      if (!isStory) card.appendChild(row);
    } else {
      const prompt = element("p", "session-prompt", `${index + 1}. ${item.prompt}`);
      card.appendChild(prompt);

      if (section.type === "true_false" || item.type === "true_false") {
        window.CompitiVeroFalsoND.renderStudent(card, {
          section,
          item,
          current,
          disabled: !canStudentEdit(),
          onAnswer: value => {
            setAnswerDraft(section.id, item.id, value);
            return persistAnswer(section.id, item.id, value);
          }
        });
      } else if (item.type === "choice" || (item.options && item.options.length)) {
        const choices = element("div", "session-options");
        (item.options || section.options || []).forEach((option, optionIndex) => {
          const label = element("label", "session-option");
          const input = document.createElement("input");
          input.type = "radio";
          input.name = `${section.id}-${item.id}`;
          input.value = String(option.value ?? optionIndex);
          input.checked = String(current) === input.value;
          input.disabled = !canStudentEdit();
          input.addEventListener("change", () => {
            setAnswerDraft(section.id, item.id, input.value);
            persistAnswer(section.id, item.id, input.value);
          });
          label.append(input, document.createTextNode(option.label ?? option));
          choices.appendChild(label);
        });
        card.appendChild(choices);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = current;
        textarea.maxLength = 3000;
        textarea.disabled = !canStudentEdit();
        textarea.setAttribute("aria-label", item.prompt);
        textarea.addEventListener("input", () => setAnswerDraft(section.id, item.id, textarea.value));
        textarea.addEventListener("blur", () => scheduleAnswerSave(section.id, item.id, textarea.value, true));
        card.appendChild(textarea);
        if (section.aiCorrection) {
          textarea.classList.add("session-ai-answer");
          const savedGrade = aiCorrectionGrades?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
          applyAIGrade(textarea, savedGrade);
          const checkButton = element("button", "session-ai-check", "Verifica con IA");
          checkButton.type = "button";
          checkButton.disabled = !canStudentEdit();
          const result = element("p", "session-ai-result");
          result.setAttribute("role", "status");
          result.setAttribute("aria-live", "polite");
          textarea.addEventListener("input", () => {
            applyAIGrade(textarea, "");
            result.hidden = true;
          });
          const savedAiCorrection = aiCorrections?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
          if (savedAiCorrection) result.textContent = savedAiCorrection;
          result.hidden = !savedAiCorrection;
          checkButton.addEventListener("click", async () => {
            const testo = textarea.value.trim();
            result.hidden = false;
            if (!testo) {
              result.textContent = "Scrivi prima la tua risposta.";
              textarea.focus();
              return;
            }
            checkButton.disabled = true;
            textarea.disabled = true;
            checkButton.textContent = "Analisi in corso...";
            result.textContent = "⏳ Il correttore IA sta leggendo la tua risposta...";
            await flushAnswerSaves();
            if (!await persistAnswer(section.id, item.id, testo)) {
              throw new Error("La risposta non è stata salvata. Controlla la connessione e riprova.");
            }
            const expected = item.answer
              ? section.id === "caccia_errori"
                ? `Esempio di risposta attesa per questa correzione (non è l'unica soluzione accettabile; accetta anche varianti grammaticalmente corrette e naturali nel contesto): ${item.answer}`
                : `Risposta attesa (solo come riferimento, possono essere corrette formulazioni equivalenti): ${item.answer}`
              : "";
            const consegna = [section.title, section.instructions, item.prompt, expected].filter(Boolean).join("\n");
            try {
              const response = await fetch("https://correttore-italiano.parloitaliano-kz.workers.dev", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  testo,
                  consegna,
                  livello: "A1 - metà percorso",
                  istruzioni: aiCorrectionInstructions(section, item)
                })
              });
              const responseText = await response.text();
              let data;
              try { data = responseText ? JSON.parse(responseText) : {}; }
              catch { throw new Error(`Risposta non valida (HTTP ${response.status}).`); }
              if (!response.ok) throw new Error(data?.error || `Errore HTTP ${response.status}`);
              const correction = data?.correzione || "Nessuna correzione generata.";
              const grade = /текст правильный[\s\S]*ошибок нет/i.test(correction.trim()) ? "approved" : "rejected";
              if (!isPreview && submissionRef) {
                const saved = await persistAICorrection(section.id, item.id, testo, correction, grade);
                if (!saved.committed) {
                  if (saved.blockedStatus) throw new Error("Il compito è già stato inviato all’insegnante e non può essere modificato.");
                  throw new Error("La consegna non è più disponibile. Ricarica il compito e riprova.");
                }
              }
              aiCorrections = {
                ...(aiCorrections || {}),
                [safeFirebaseKey(section.id)]: {
                  ...(aiCorrections?.[safeFirebaseKey(section.id)] || {}),
                  [safeFirebaseKey(item.id)]: correction
                }
              };
              aiCorrectionGrades = {
                ...(aiCorrectionGrades || {}),
                [safeFirebaseKey(section.id)]: {
                  ...(aiCorrectionGrades?.[safeFirebaseKey(section.id)] || {}),
                  [safeFirebaseKey(item.id)]: grade
                }
              };
              applyAIGrade(textarea, grade);
              result.textContent = correction;
            } catch (error) {
              result.textContent = `❌ ${error?.message || "Errore sconosciuto"} Controlla la connessione.`;
            } finally {
              textarea.disabled = !canStudentEdit();
              checkButton.disabled = !canStudentEdit();
              checkButton.textContent = "Verifica con IA";
            }
          });
          card.append(checkButton, result);
        }
      }
    }

    const review = reviewFor(section.id, item.id);
    if (!isTeacher && review.comment) card.appendChild(element("p", "session-feedback", `Commento dell’insegnante: ${review.comment}`));
    if (!isTeacher && review.grade) {
      card.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
    }
    return card;
  }

  function resizeCommentField(comment) {
    comment.style.height = "auto";
    comment.style.height = `${comment.scrollHeight}px`;
  }

  function renderTeacherItem(section, item, index) {
    const card = element("div", "session-item");
    card.appendChild(element("p", "session-prompt", `${index + 1}. ${item.prompt}`));
    const saved = savedAnswer(section.id, item.id);
    let answer = saved;
    if ((section.type === "true_false" || item.type === "true_false") && answer !== "") {
      answer = window.CompitiVeroFalsoND.formatAnswer(section, item, answer);
    } else if ((item.options || section.options) && answer !== "") {
      const options = item.options || section.options;
      const option = options.find((entry, optionIndex) => String(entry.value ?? optionIndex) === String(answer));
      answer = option?.label ?? answer;
    }
    const answerNode = element("div", "session-answer", answer || "Nessuna risposta registrata.");
    const review = reviewFor(section.id, item.id);
    const autoCorrect = section.autoCorrection && saved !== "" ? autoAnswerIsCorrect(section, item, saved) : null;
    const aiGrade = aiCorrectionGrades?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
    const aiCorrect = aiGrade === "approved" ? true : aiGrade === "rejected" ? false : null;
    const displayedCorrect = review.grade === "approved" ? true
      : review.grade === "rejected" ? false
        : autoCorrect !== null ? autoCorrect : aiCorrect;
    if (displayedCorrect !== null) answerNode.classList.add(displayedCorrect ? "is-correct" : "is-incorrect");
    card.appendChild(answerNode);
    if (section.autoCorrection && saved !== "" && !autoCorrect) {
      card.appendChild(element("p", "session-auto-feedback is-incorrect", autoFeedbackText(section, item)));
    }
    if (review.grade) {
      card.appendChild(element("p", `session-feedback ${review.grade === "approved" ? "is-correct" : "is-incorrect"}`, `Esito dell’insegnante: ${review.grade === "approved" ? "approvata" : "non approvata"}.`));
    }
    const savedAiCorrection = aiCorrections?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
    if (section.aiCorrection && savedAiCorrection) {
      card.appendChild(element("p", "session-ai-result", `Correzione IA: ${savedAiCorrection}`));
    }

    const comment = document.createElement("textarea");
    comment.className = "session-comment";
    comment.maxLength = 1000;
    comment.placeholder = "Commento per questa risposta (facoltativo)";
    comment.rows = 1;
    comment.style.minHeight = "0";
    comment.style.overflowY = "hidden";
    comment.style.resize = "none";
    comment.value = review.comment || "";
    comment.addEventListener("input", () => resizeCommentField(comment));
    resizeCommentField(comment);
    comment.setAttribute("aria-label", `Commento per ${item.prompt}`);

    const controls = element("div", "session-review-controls");
          [["approved", "Approva"], ["rejected", "Non approvare"]].forEach(([grade, label]) => {
      const button = element("button", grade === "rejected" ? "secondary" : "", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(review.grade === grade));
      button.addEventListener("click", async () => {
        button.disabled = true;
        const record = {
          ...review,
          grade,
          comment: comment.value.trim(),
          reviewedBy: session.teacher,
          updatedAt: Date.now()
        };
        teacherReview.items = {
          ...(teacherReview.items || {}),
          [safeFirebaseKey(section.id)]: {
            ...(teacherReview.items?.[safeFirebaseKey(section.id)] || {}),
            [safeFirebaseKey(item.id)]: record
          }
        };
        try {
          await submissionRef.child(`teacherReview/items/${safeFirebaseKey(section.id)}/${safeFirebaseKey(item.id)}`).set(record);
          say("Esito della risposta salvato.", "success");
          render();
        } catch (_) {
          say("Impossibile salvare la correzione.", "error");
          button.disabled = false;
        }
      });
      controls.appendChild(button);
    });
    card.append(comment, controls);
    if (review.grade) card.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
    return card;
  }

  function render() {
    root.replaceChildren();
    const data = JSON.parse(dataNode.textContent);
    const heading = element("header", "session-heading");
    heading.append(element("p", "session-eyebrow", data.eyebrow || "Compito a casa"));
    heading.append(element("h1", "", assignment?.title || data.title));
    if (data.instructions) heading.append(element("p", "session-intro", data.instructions));
    root.appendChild(heading);

    const sections = data.sections || [];
    if (sections.length) {
      const navigation = element("nav", "session-navigation");
      navigation.setAttribute("aria-label", "Navigazione esercizi");
      sections.forEach((section, index) => {
        const titleNumber = section.title.match(/^\s*(\d+)\s*[.)]/)?.[1] || String(index + 1);
        const tab = element("button", "session-nav-tab", titleNumber);
        tab.type = "button";
        tab.setAttribute("aria-label", section.title);
        tab.setAttribute("aria-controls", `session-section-${index}`);
        tab.setAttribute("aria-current", index === activeSectionIndex ? "step" : "false");
        tab.classList.toggle("is-active", index === activeSectionIndex);
                 tab.addEventListener("click", async () => {
           tab.disabled = true;
           await flushAnswerSaves();
           activeSectionIndex = index;
           render();
         });
        navigation.appendChild(tab);
      });
      root.appendChild(navigation);
    }

    sections.forEach((section, sectionIndex) => {
      const sectionNode = element("section", "session-section");
      sectionNode.id = `session-section-${sectionIndex}`;
      sectionNode.hidden = sectionIndex !== activeSectionIndex;
      sectionNode.append(element("h2", "", section.title));
      if (section.instructions) sectionNode.append(element("p", "session-instructions", section.instructions));
      let itemContainer = sectionNode;
      if (section.type === "inline_story" && !isTeacher) {
        const post = element("article", "session-blog-post");
        const postHeader = element("header", "session-blog-header");
        postHeader.append(element("p", "session-blog-meta", section.postMeta || "Dal diario personale"));
        postHeader.append(element("h3", "session-blog-title", section.postTitle || section.title));
        const postBody = element("div", "session-blog-body");
        const story = element("p", "session-blog-story");
        postBody.appendChild(story);
        post.append(postHeader, postBody);
        sectionNode.appendChild(post);
        itemContainer = story;
      }
      (section.items || []).forEach((item, index) => {
        itemContainer.appendChild(isTeacher
          ? renderTeacherItem(section, item, index)
          : renderStudentItem(section, item, index));
      });
      root.appendChild(sectionNode);
    });

    if (sections.length && activeSectionIndex === sections.length - 1) {
      if (isTeacher) renderTeacherActions(data);
      else renderStudentActions(data);
    }
  }

  function renderStudentActions(data) {
    const box = element("section", "session-submit");
    if (isPreview) {
      box.append(element("p", "", "Anteprima: le risposte non vengono salvate."));
      root.appendChild(box);
      return;
    }
    if (["pending", "reviewed"].includes(submission.status)) {
      box.append(element("p", "", submission.status === "pending"
        ? "Compito inviato: è in attesa di correzione."
        : "Compito revisionato dall’insegnante."));
      if (teacherReview.finalComment) box.append(element("p", "session-feedback", `Giudizio dell’insegnante: ${teacherReview.finalComment}`));
      root.appendChild(box);
      return;
    }
    box.append(element("p", "", submission.status === "revision-needed"
      ? "Il compito è stato restituito. Modifica le risposte indicate e invialo di nuovo."
      : "Puoi inviare il compito anche se incompleto."));
    const submit = element("button", "", "Invia il compito all’insegnante");
    submit.type = "button";
         submit.addEventListener("click", async () => {
       submit.disabled = true;
       try {
         await flushAnswerSaves();
         const result = await submissionRef.transaction(current => {
          current = current || { studentName: session.name, answers: {} };
          if (["pending", "reviewed"].includes(current.status)) return;
          current.studentName = session.name;
          current.status = "pending";
          current.answers = answers;
          current.submittedAt = Date.now();
          return current;
        });
        if (!result.committed) {
          updateSubmissionFromSnapshot(result.snapshot);
          say("Il compito è già stato inviato e non può essere modificato.", "error");
          render();
          return;
        }
        updateSubmissionFromSnapshot(result.snapshot);
        location.replace(new URL("../../compiti.html", location.href).href);
      } catch (_) {
        say("Impossibile inviare il compito. Controlla la connessione e riprova.", "error");
        submit.disabled = false;
      }
    });
    box.appendChild(submit);
    root.appendChild(box);
  }

  function renderTeacherActions(data) {
    const box = element("section", "session-submit");
    const label = element("label", "", "Giudizio generale per lo studente (facoltativo)");
    const finalComment = document.createElement("textarea");
    finalComment.maxLength = 3000;
    finalComment.value = teacherReview.finalComment || "";
    label.appendChild(finalComment);
    const finish = element("button", "", "Invia la revisione allo studente");
    finish.type = "button";
    finish.addEventListener("click", async () => {
      finish.disabled = true;
      const hasRejections = Object.values(teacherReview.items || {}).some(section =>
        Object.values(section || {}).some(item => item?.grade === "rejected"));
      const nextStatus = hasRejections ? "revision-needed" : "reviewed";
      const now = Date.now();
      teacherReview.finalComment = finalComment.value.trim();
      teacherReview.finalCommentBy = session.teacher;
      teacherReview.finalCommentUpdatedAt = now;
      try {
        await submissionRef.update({
          status: nextStatus,
          reviewedAt: now,
          reviewedBy: session.teacher,
          teacherReview
        });
        submission.status = nextStatus;
        say(hasRejections ? "Compito restituito allo studente per le modifiche." : "Revisione inviata allo studente.", "success");
        finish.textContent = hasRejections ? "In attesa delle modifiche" : "Revisione inviata";
      } catch (_) {
        say("Errore durante l’invio della revisione.", "error");
        finish.disabled = false;
      }
    });
    box.append(label, finish);
    root.appendChild(box);
  }

  async function initialize() {
    try {
      const data = JSON.parse(dataNode.textContent);
      document.title = `${data.title} · Compiti a casa`;
      if (!assignmentId) {
        isPreview = true;
        render();
        return;
      }
      if (!window.firebase) throw new Error("Firebase non disponibile.");
      if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
      const db = firebase.database();
      isTeacher = params.get("teacherReview") === "1";
      const groupId = isTeacher ? params.get("group") : session?.group;
      if (isTeacher && (!session?.isTeacher || !TEACHER_PINS[session.teacher] || !groupId || !params.get("student"))) {
        throw new Error("Parametri di revisione non validi. Riapri il compito dalla gestione compiti.");
      }
      if (!isTeacher && (!session?.group || !session?.name)) throw new Error("Accedi dalla pagina principale per aprire questo compito.");

      assignmentRef = db.ref(`compiti/gruppi/${groupId}/assegnazioni/${assignmentId}`);
      const assignmentSnapshot = await assignmentRef.once("value");
      assignment = assignmentSnapshot.val();
      if (!assignment) throw new Error("Assegnazione non trovata per questo gruppo.");
      if (assignment.sessionId && assignment.sessionId !== data.id) throw new Error("Questa assegnazione punta a una sessione diversa.");
      const studentKey = isTeacher ? params.get("student") : safeNameKey(session.name);
      submissionRef = assignmentRef.child(`consegne/${studentKey}`);
      const submissionSnapshot = await submissionRef.once("value");
      submission = submissionSnapshot.val() || {};
      answers = submission.answers || {};
      teacherReview = submission.teacherReview || {};
      aiCorrections = submission.aiCorrections || {};
      aiCorrectionGrades = submission.aiCorrectionGrades || {};
      if (isTeacher && !submissionSnapshot.exists()) throw new Error("Lo studente non ha ancora una consegna da revisionare.");
      if (!isTeacher) submission.status = submission.status || "in-progress";
      if (isTeacher) session.studentName = submission.studentName || params.get("student");
      if (assignment.description) data.instructions = assignment.description;
      if (!isTeacher) {
        submissionRef.child("status").on("value", snapshot => {
          const nextStatus = snapshot.val();
          if (nextStatus && nextStatus !== submission.status) {
            submission.status = nextStatus;
            render();
          }
        });
      }
      render();
    } catch (error) {
      say(error.message || "Impossibile caricare la sessione.", "error");
    }
  }

  initialize();
})();
