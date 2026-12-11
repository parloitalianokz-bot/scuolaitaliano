/* Motore condiviso per esercizi con inserimento inbox, turni per scheda e suggerimenti induttivi. */
(() => {
  "use strict";

  const DEFAULT_SPECIAL_CHARS = ["'", "à", "è", "ì", "ò", "ù", "È"];

  function createItalianCharToolbar(textarea, specialChars) {
    const toolbar = document.createElement("div");
    toolbar.className = "accent-toolbar";
    toolbar.setAttribute("aria-label", "Caratteri speciali italiani");
    specialChars.forEach(char => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = char;
      btn.setAttribute("aria-label", `Inserisci ${char}`);
      btn.addEventListener("mousedown", event => event.preventDefault());
      btn.addEventListener("click", () => {
        if (textarea.disabled || textarea.readOnly) return;
        const start = textarea.selectionStart ?? textarea.value.length;
        const end = textarea.selectionEnd ?? textarea.value.length;
        textarea.value = textarea.value.slice(0, start) + char + textarea.value.slice(end);
        const nextPos = start + char.length;
        textarea.focus();
        textarea.setSelectionRange(nextPos, nextPos);
        textarea.dispatchEvent(new Event("input", { bubbles: true }));
      });
      toolbar.appendChild(btn);
    });
    return toolbar;
  }

  function formatTimestamp(ts) {
    if (!ts) return "";
    try {
      return new Date(ts).toLocaleString("it-IT", {
        day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit"
      });
    } catch (_) {
      return "";
    }
  }

  function formatAssigneeLabel(person, onlineSet) {
    if (!person) return "Nessuno";
    if (person.role === "teacher") return `👩‍🏫 ${person.name}`;
    return `${onlineSet instanceof Set && onlineSet.has(person.name) ? "🟢" : "⚪"} ${person.name}`;
  }

  function initInboxExercise(config = {}) {
    const unitNumber = Number(config.unitNumber || 1);
    const exercisePath = String(
      config.exercisePath ||
      location.pathname.split("/").pop().replace(/\.html$/i, "").replace(/[.#$\/\[\]]/g, "_") ||
      "es_inbox"
    );
    const questions = Array.isArray(config.questions) ? config.questions : [];
    const specialChars = Array.isArray(config.specialChars) && config.specialChars.length
      ? config.specialChars : DEFAULT_SPECIAL_CHARS;
    const hintsLang = String(config.hintsLang || "ru");
    const placeholder = config.placeholder == null
      ? "Scrivi qui la risposta completa in italiano..." : String(config.placeholder);

    if (!questions.length) throw new Error("initInboxExercise richiede almeno una domanda in `questions`.");

        const session = window.ParloSession || {};
    const previewMode = window.ParloTeacherPreview === true;
    const distanceSubmitButton = document.getElementById(config.distanceSubmitButtonId || "");
    const distanceSubmitStatus = document.getElementById(config.distanceSubmitStatusId || "");
    const distanceSubmitSection = document.getElementById(config.distanceSubmitSectionId || "");


    const isTeacherView = !previewMode && Boolean(session.isTeacher);
    const isDistanceMode = !previewMode && session.activityMode === "distance";
    const isPersonalPractice = previewMode || (!isTeacherView && ["distance", "individual"].includes(session.activityMode));
    const turnManagement = config.turnManagement !== false;
    const safeGroup = session.safeGroup || "sconosciuto";
    const currentAuthorName = isTeacherView
      ? String(session.teacherName || session.name || "Insegnante").trim()
      : String(session.name || "").trim();

    const connectionBanner = document.getElementById("connection-banner");
    const questionsContainer = document.getElementById("questions-container");
    const previousButton = document.getElementById("previous-question");
    const nextButton = document.getElementById("next-question");
    const progressText = document.getElementById("question-progress");
    const exerciseProgress = document.getElementById("exercise-progress");
    const nextExerciseLink = document.getElementById("next-exercise");
    if (!questionsContainer || !exerciseProgress || !previousButton || !nextButton || !progressText) {
      throw new Error("Mancano i punti di montaggio richiesti per l’esercizio inbox.");
    }

    const questionTitle = (question, index) => question.title || question.prompt || `${config.itemsLabel || "Scheda"} ${index + 1}`;
    const plainQuestionTitle = (question, index) => String(questionTitle(question, index)).replace(/⟦([^⟧]+)⟧/g, "$1");
    const renderQuestionTitle = (element, question, index) => {
      if (Array.isArray(question.titleBlocks) && question.titleBlocks.length) {
        const blocks = document.createElement("span");
        blocks.className = "inbox-prompt-blocks";
        let direction = null;
        if (question.titleDirection) {
          direction = document.createElement("span");
          direction.className = "inbox-prompt-direction";
          direction.textContent = String(question.titleDirection);
          direction.setAttribute("aria-hidden", "true");
        }
        question.titleBlocks.forEach((part, partIndex) => {
          const block = document.createElement("span");
          block.className = "inbox-prompt-block";
          block.textContent = String(part);
          blocks.appendChild(block);
          if (partIndex === 0 && direction) blocks.appendChild(direction);
        });
        element.appendChild(blocks);
        return;
      }
      const text = String(questionTitle(question, index));
      const marker = /⟦([^⟧]+)⟧/g;
      let lastIndex = 0;
      let match;
      const appendText = value => {
        value.split("\n").forEach((line, lineIndex) => {
          if (lineIndex) element.appendChild(document.createElement("br"));
          if (line) element.appendChild(document.createTextNode(line));
        });
      };
      while ((match = marker.exec(text))) {
        appendText(text.slice(lastIndex, match.index));
        const underline = document.createElement("u");
        underline.textContent = match[1];
        element.appendChild(underline);
        lastIndex = marker.lastIndex;
      }
      appendText(text.slice(lastIndex));
    };
    const slots = questions.map((question, index) => ({
      id: `card_${index}`,
      label: `${index + 1}. ${plainQuestionTitle(question, index)}`
    }));

    let sync = null;
    let activeQuestion = 0;
    const cardUI = [];
    const draftTimers = new Map();
    const feedbackTimers = new Map();

    function setConnectionMessage(message) {
      if (!connectionBanner) return;
      connectionBanner.hidden = !message;
      connectionBanner.textContent = message || "";
    }

    function notifyClassroomNotesScope(index) {
      const question = questions[index];
      const scopeKey = String(question?.key || `card_${index}`).replace(/[.#$\/\[\]]/g, "_");
      window.ParloNotesScope = {
        group: safeGroup,
        exercise: exercisePath,
        card: scopeKey,
        reviewCard: slots[index].id,
        cardLabel: question ? plainQuestionTitle(question, index) : `Scheda ${index + 1}`
      };
      window.dispatchEvent(new CustomEvent("parlo:notes-scope-changed", { detail: window.ParloNotesScope }));
    }

    function setCardFeedback(index, type, message, autoClearMs = 0) {
      const ui = cardUI[index];
      if (!ui) return;
      clearTimeout(feedbackTimers.get(index));
      feedbackTimers.delete(index);
      ui.syncFeedback.className = `sync-feedback ${type || ""}`.trim();
      ui.syncFeedback.textContent = message || "";
      if (autoClearMs > 0 && message) {
        feedbackTimers.set(index, setTimeout(() => {
          feedbackTimers.delete(index);
          ui.syncFeedback.className = "sync-feedback";
          ui.syncFeedback.textContent = "";
        }, autoClearMs));
      }
    }

    function scheduleDraftSync(index, text) {
      if (!sync) {
        setCardFeedback(index, "error", "⚠️ Connessione al database non disponibile: impossibile salvare.");
        return;
      }
      const slotId = slots[index].id;
      if (!sync.canWrite(slotId)) return;
      setCardFeedback(index, "saving", "⏳ Salvataggio in corso...");
      clearTimeout(draftTimers.get(index));
      draftTimers.set(index, setTimeout(() => {
        draftTimers.delete(index);
        if (!sync.canWrite(slotId)) return;
        sync.write("draft", text, slotId)
          .then(() => setCardFeedback(index, "saved", "✓ Salvato", 2500))
          .catch(error => setCardFeedback(index, "error", `⚠️ Errore di salvataggio: ${error?.message || "riprova"}`));
      }, 250));
    }

    questionsContainer.replaceChildren();
    questions.forEach((question, index) => {
      const slotId = slots[index].id;
      const box = document.createElement("div");
      box.className = "section-box";
      box.hidden = index !== activeQuestion;

      const header = document.createElement("div");
      header.className = "section-header";
      const title = document.createElement("div");
      title.className = "section-title";
      const numSpan = document.createElement("span");
      numSpan.className = "number";
      numSpan.textContent = String(index + 1);
      const textSpan = document.createElement("span");
      renderQuestionTitle(textSpan, question, index);
      title.append(numSpan, textSpan);

      const turnPill = document.createElement("span");
      turnPill.className = "turn-pill";
      turnPill.textContent = "✍️ Turno: Nessuno";
      turnPill.hidden = !turnManagement || isPersonalPractice || isDistanceMode;
      header.append(title, turnPill);

      const assignmentBar = document.createElement("div");
      assignmentBar.className = "turn-assignment-bar";
      assignmentBar.hidden = !turnManagement || !isTeacherView || isPersonalPractice || isDistanceMode;
      const assignLabel = document.createElement("label");
      assignLabel.htmlFor = `assign-turn-${index}`;
      assignLabel.textContent = "✍️ Assegna turno di scrittura:";
      const assignSelect = document.createElement("select");
      assignSelect.id = `assign-turn-${index}`;
      if (isTeacherView) assignmentBar.append(assignLabel, assignSelect);

      const vocabulary = Array.isArray(question.vocabulary) ? question.vocabulary : [];
      const vocabularyGroups = Array.isArray(question.vocabularyGroups) ? question.vocabularyGroups : [];
      let vocabularyBlock = null;
      if (vocabulary.length || vocabularyGroups.length) {
        const groupedVocabulary = vocabularyGroups.length > 0;
        vocabularyBlock = groupedVocabulary || question.vocabularyCollapsible
          ? document.createElement("details")
          : document.createElement("section");
        vocabularyBlock.className = `inbox-vocabulary${question.compactMaterials ? " compact-vocabulary" : ""}`;
        vocabularyBlock.lang = hintsLang;

        if (groupedVocabulary || question.vocabularyCollapsible) {
          const summary = document.createElement("summary");
          summary.textContent = "📚 Полезные слова (Parole utili)";
          vocabularyBlock.appendChild(summary);
          const body = document.createElement("div");
          body.className = "inbox-vocabulary-body";
          if (groupedVocabulary) {
            body.classList.add("inbox-vocabulary-groups");
            vocabularyGroups.forEach(group => {
              const category = document.createElement("section");
              category.className = "inbox-vocabulary-group";
              const heading = document.createElement("h4");
              heading.textContent = String(group.title || "");
              const list = document.createElement("ul");
              (Array.isArray(group.words) ? group.words : []).forEach(word => {
                const item = document.createElement("li");
                item.textContent = String(word);
                list.appendChild(item);
              });
              category.append(heading, list);
              body.appendChild(category);
            });
          } else {
            const list = document.createElement("ul");
            vocabulary.forEach(word => {
              const item = document.createElement("li");
              item.textContent = String(word);
              list.appendChild(item);
            });
            body.appendChild(list);
          }
          vocabularyBlock.appendChild(body);
        } else {
          const vocabularyTitle = document.createElement("h3");
          vocabularyTitle.textContent = "📚 Полезные слова (Parole utili)";
          const vocabularyList = document.createElement("ul");
          vocabulary.forEach(word => {
            const item = document.createElement("li");
            item.textContent = String(word);
            vocabularyList.appendChild(item);
          });
          vocabularyBlock.append(vocabularyTitle, vocabularyList);
        }
      }
      if (question.compactMaterials && vocabularyBlock) vocabularyBlock.classList.add("compact-material-box");

      const hints = Array.isArray(question.hints) ? question.hints : [];
      let hintsDetails = null;
      if (hints.length) {
        hintsDetails = document.createElement("details");
        hintsDetails.className = "didactic-hints";
        const summary = document.createElement("summary");
        summary.textContent = "💡 Suggerimenti";
        const body = document.createElement("div");
        body.className = "didactic-hints-body";
        if (hintsLang) body.lang = hintsLang;
        const list = document.createElement("ul");
        hints.forEach(hint => {
          const item = document.createElement("li");
          if (hint && typeof hint === "object") {
            item.textContent = String(hint.text || "");
            if (hint.lang) item.lang = String(hint.lang);
          } else {
            item.textContent = String(hint);
          }
          list.appendChild(item);
        });
        body.appendChild(list);
        hintsDetails.append(summary, body);
      }
      if (question.compactMaterials && hintsDetails) hintsDetails.classList.add("compact-material-box");

      const answerCard = document.createElement("div");
      answerCard.className = "answer-form-card";
      const answerHeader = document.createElement("div");
      answerHeader.className = "answer-form-header";
      const answerLabel = document.createElement("label");
      answerLabel.htmlFor = `answer-input-${index}`;
      answerLabel.textContent = isDistanceMode
        ? (isTeacherView ? "✍️ Risposta dello studente:" : "✍️ La tua risposta:")
        : isPersonalPractice ? "✍️ La tua risposta:" : "✍️ Risposta condivisa:";
      const turnHintTag = document.createElement("span");
      turnHintTag.className = "turn-hint-tag";
      turnHintTag.textContent = "In attesa di assegnazione";
      turnHintTag.hidden = !turnManagement || isPersonalPractice || isDistanceMode;
      answerHeader.append(answerLabel, turnHintTag);

      const answerInput = document.createElement("textarea");
      answerInput.id = `answer-input-${index}`;
      answerInput.className = "answer-input";
      answerInput.rows = Number.isInteger(config.answerRows) && config.answerRows > 0 ? config.answerRows : 3;
      answerInput.placeholder = question.placeholder == null ? placeholder : question.placeholder;
      answerInput.disabled = true;
      const accentToolbar = createItalianCharToolbar(answerInput, specialChars);

      const answerNote = document.createElement("p");
      answerNote.className = "answer-form-note";
      answerNote.textContent = previewMode
        ? "Anteprima dell’autoapprendimento: le risposte non vengono salvate."
        : isDistanceMode
          ? isTeacherView
          ? "Risposta dello studente salvata per la revisione."
          : "La risposta viene salvata per la revisione dell’insegnante, senza aggiornamenti in tempo reale."
        : config.liveDraftOnly
          ? (isPersonalPractice
            ? "La risposta viene salvata senza aggiornamenti in tempo reale."
            : "La risposta viene salvata e condivisa in tempo reale con l’insegnante.")
          : isPersonalPractice
            ? session.activityMode === "individual"
              ? "Le tue risposte vengono salvate in uno spazio personale visibile solo a te."
              : "La risposta viene salvata nel tuo spazio personale per la revisione dell’insegnante."
            : "Dopo l’invio, la risposta comparirà nei contributi visibili al gruppo.";

      let modelAnswerToggle = null;
      let modelAnswerPanel = null;
      if (isPersonalPractice && !isTeacherView && question.modelAnswer) {
        modelAnswerToggle = document.createElement("button");
        modelAnswerToggle.type = "button";
        modelAnswerToggle.className = "model-answer-toggle";
        const modelAnswerButtonLabel = config.modelAnswerButtonLabel || "💡 Mostra una risposta modello";
        const modelAnswerHideLabel = config.modelAnswerHideLabel || "Nascondi la risposta modello";
        modelAnswerToggle.textContent = modelAnswerButtonLabel;
        modelAnswerToggle.setAttribute("aria-expanded", "false");
        modelAnswerPanel = document.createElement("section");
        modelAnswerPanel.className = "model-answer-panel";
        modelAnswerPanel.hidden = true;

        const modelTitle = document.createElement("h3");
        modelTitle.textContent = "Una possibile risposta";
        const modelText = document.createElement("p");
        modelText.textContent = String(question.modelAnswer);
        const note = document.createElement("p");
        note.className = "model-note";
        note.lang = "ru";
        note.textContent = "Это один из возможных вариантов ответа. Если ответ соответствует тексту, можно сформулировать его по-другому.";
        modelAnswerPanel.append(modelTitle, modelText, note);

        const variants = Array.isArray(question.modelVariants) ? question.modelVariants.filter(Boolean) : [];
        if (variants.length) {
          const variantsTitle = document.createElement("h3");
          variantsTitle.textContent = "Altre formulazioni possibili";
          const variantsList = document.createElement("ul");
          variantsList.className = "model-answer-variants";
          variants.forEach(variant => {
            const item = document.createElement("li");
            item.textContent = String(variant);
            variantsList.appendChild(item);
          });
          modelAnswerPanel.append(variantsTitle, variantsList);
        }

        if (question.grammarNoteRu) {
          const grammarNote = document.createElement("p");
          grammarNote.className = "model-note";
          grammarNote.lang = "ru";
          grammarNote.textContent = `Грамматика: ${question.grammarNoteRu}`;
          modelAnswerPanel.appendChild(grammarNote);
        }

        modelAnswerToggle.addEventListener("click", () => {
          const expanded = modelAnswerToggle.getAttribute("aria-expanded") === "true";
          modelAnswerToggle.setAttribute("aria-expanded", String(!expanded));
          modelAnswerPanel.hidden = expanded;
          modelAnswerToggle.textContent = expanded ? modelAnswerButtonLabel : modelAnswerHideLabel;
        });
      }

      answerInput.addEventListener("input", () => scheduleDraftSync(index, answerInput.value));

      const submitRow = document.createElement("div");
      submitRow.className = "answer-submit-row";
      const syncFeedback = document.createElement("span");
      syncFeedback.className = "sync-feedback";
      syncFeedback.setAttribute("role", "status");
      syncFeedback.setAttribute("aria-live", "polite");
      const submitBtn = document.createElement("button");
      submitBtn.type = "button";
      submitBtn.className = "btn-submit-contribution";
      submitBtn.textContent = isPersonalPractice ? "Invia risposta" : (config.submitLabel || "Condividi risposta");
      submitBtn.disabled = true;
      submitBtn.addEventListener("click", async () => {
        if (!sync) {
          setCardFeedback(index, "error", "⚠️ Connessione al database non disponibile: impossibile inviare.");
          return;
        }
        if (!sync.canWrite(slotId)) {
          setCardFeedback(index, "error", isPersonalPractice
            ? "⚠️ Non puoi salvare la risposta in questo momento."
            : "⚠️ Non hai il turno di scrittura per questa scheda.");
          return;
        }
        const cleaned = answerInput.value.trim();
        if (!cleaned) {
          answerInput.focus();
          return;
        }
        clearTimeout(draftTimers.get(index));
        draftTimers.delete(index);
        submitBtn.disabled = true;
        setCardFeedback(index, "saving", "⏳ Salvataggio e invio in corso...");
        try {
          await sync.push("contributions", {
            questionKey: question.key || `q_${index + 1}`,
            text: cleaned,
            authorName: currentAuthorName || "Partecipante",
            timestamp: firebase.database.ServerValue.TIMESTAMP
          }, slotId);
          await sync.write("draft", "", slotId);
          answerInput.value = "";
          setCardFeedback(index, "saved", isPersonalPractice
            ? "✓ Risposta salvata" : "✓ Contributo salvato e inviato", 3500);
          answerInput.focus();
        } catch (error) {
          setCardFeedback(index, "error", `⚠️ Errore durante l’invio: ${error?.message || "riprova"}`);
        } finally {
          submitBtn.disabled = !sync?.canWrite(slotId);
        }
      });
      submitBtn.hidden = previewMode || isDistanceMode || Boolean(config.liveDraftOnly);
      if (distanceSubmitButton) {
        distanceSubmitButton.addEventListener("click", submitAllDistanceAnswers, { once: true });
        answerInput.addEventListener("input", updateDistanceSubmitAvailability);
      }
      submitRow.append(syncFeedback, submitBtn);
      answerCard.append(answerHeader, accentToolbar, answerInput);
      if (modelAnswerToggle && modelAnswerPanel) answerCard.append(modelAnswerToggle, modelAnswerPanel);
      if (!config.liveDraftOnly) answerCard.append(answerNote);
      answerCard.append(submitRow);

      const contributionsWrapper = document.createElement("div");
      contributionsWrapper.className = "contributions-wrapper";
      const contributionsTitle = document.createElement("div");
      contributionsTitle.className = "contributions-title";
      contributionsTitle.textContent = isPersonalPractice
        ? "💬 Le tue risposte inviate" : "💬 Contributi inviati per questa scheda";
      const contributionsEmpty = document.createElement("p");
      contributionsEmpty.className = "contributions-empty";
      contributionsEmpty.textContent = isPersonalPractice
        ? "Non hai ancora inviato risposte per questa scheda." : "Nessun contributo inviato per questa scheda.";
      const contributionsList = document.createElement("div");
      contributionsList.className = "contributions-list";
      contributionsWrapper.append(contributionsTitle, contributionsEmpty, contributionsList);
      contributionsWrapper.hidden = isDistanceMode || Boolean(config.liveDraftOnly);

             box.append(header);
       if (question.sourceText != null) {
         const sourceMaterial = document.createElement("section");
         sourceMaterial.className = "inbox-source-material";
         const sourceLabel = document.createElement("h3");
         sourceLabel.className = "inbox-source-label";
         sourceLabel.textContent = String(question.sourceLabel || "Testo di partenza");
         const sourceText = document.createElement("p");
         sourceText.className = "inbox-source-text";
         sourceText.lang = String(question.sourceLang || "it");
         sourceText.textContent = String(question.sourceText);
         sourceMaterial.append(sourceLabel, sourceText);
         box.appendChild(sourceMaterial);
       }
       if (question.image) {
        const image = document.createElement("img");
        image.className = "inbox-question-image";
        image.src = String(question.image);
        image.alt = String(question.imageAlt || plainQuestionTitle(question, index));
        image.loading = "lazy";
        box.appendChild(image);
      }
             if (isTeacherView) box.append(assignmentBar);
       if (question.compactMaterials && (vocabularyBlock || hintsDetails)) {
         const materials = document.createElement("div");
         materials.className = "inbox-learning-materials";
         if (vocabularyBlock) materials.appendChild(vocabularyBlock);
         if (hintsDetails) materials.appendChild(hintsDetails);
         box.appendChild(materials);
       } else {
         if (vocabularyBlock) box.append(vocabularyBlock);
         if (hintsDetails) box.append(hintsDetails);
       }
       box.append(answerCard, contributionsWrapper);
      questionsContainer.appendChild(box);
      cardUI.push({
        box, assignSelect, turnPill, answerCard, turnHintTag, accentToolbar, answerInput,
        syncFeedback, submitBtn, contributionsEmpty, contributionsList
      });
    });

    exerciseProgress.replaceChildren();
    questions.forEach((question, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "progress-step";
      button.textContent = String(index + 1);
      button.setAttribute("aria-label", `Vai alla scheda ${index + 1}: ${plainQuestionTitle(question, index)}`);
      button.setAttribute("aria-current", index === activeQuestion ? "step" : "false");
      button.addEventListener("click", () => showQuestion(index));
      exerciseProgress.appendChild(button);
    });

    function updateDistanceSubmitAvailability() {
      if (!distanceSubmitButton) return;
      const complete = cardUI.length === questions.length && cardUI.every(ui => ui.answerInput.value.trim());
      distanceSubmitButton.disabled = !complete || !sync || !cardUI.every((_, index) => sync.canWrite(slots[index].id));
      if (distanceSubmitStatus && !complete) {
        distanceSubmitStatus.textContent = "Completa tutte le risposte prima dell’invio.";
      }
    }

    async function submitAllDistanceAnswers() {
      if (!distanceSubmitButton || !isDistanceMode || isTeacherView || previewMode) return;
      const missingIndex = cardUI.findIndex(ui => !ui.answerInput.value.trim());
      if (missingIndex !== -1) {
        if (distanceSubmitStatus) distanceSubmitStatus.textContent = `Completa la risposta ${missingIndex + 1} prima dell’invio.`;
        showQuestion(missingIndex);
        cardUI[missingIndex].answerInput.focus();
        return;
      }
      if (!sync) {
        if (distanceSubmitStatus) distanceSubmitStatus.textContent = "Connessione non disponibile: le risposte non possono essere inviate.";
        return;
      }
      distanceSubmitButton.disabled = true;
      if (distanceSubmitStatus) distanceSubmitStatus.textContent = "Invio delle risposte in corso…";
      try {
        await Promise.all(cardUI.map((ui, index) => {
          clearTimeout(draftTimers.get(index));
          draftTimers.delete(index);
          return sync.write("draft", ui.answerInput.value.trim(), slots[index].id);
        }));
        if (distanceSubmitStatus) distanceSubmitStatus.textContent = "✓ Tutte le risposte sono state inviate all’insegnante.";
      } catch (error) {
        if (distanceSubmitStatus) distanceSubmitStatus.textContent = `Errore durante l’invio: ${error?.message || "riprova"}`;
        updateDistanceSubmitAvailability();
      }
    }

    function updateNavigation() {
      const last = activeQuestion === questions.length - 1;
      previousButton.disabled = activeQuestion === 0;
      nextButton.hidden = last;
      if (nextExerciseLink) nextExerciseLink.hidden = !last;
      exerciseProgress.querySelectorAll(".progress-step").forEach((button, index) => {
        const rawContributions = sync ? sync.read("contributions", slots[index].id) : null;
        const savedDraft = sync ? sync.read("draft", slots[index].id) : "";
        const hasContribution = isDistanceMode
          ? Boolean(String(savedDraft || "").trim())
          : Boolean(rawContributions && Object.keys(rawContributions).length > 0);
        button.classList.toggle("done", hasContribution);
        button.setAttribute("aria-current", index === activeQuestion ? "step" : "false");
      });
      progressText.textContent = `Scheda ${activeQuestion + 1} di ${questions.length}`;
    }

    function showQuestion(index) {
      activeQuestion = Math.max(0, Math.min(index, questions.length - 1));
      cardUI.forEach((ui, idx) => { ui.box.hidden = idx !== activeQuestion; });
      updateNavigation();
      notifyClassroomNotesScope(activeQuestion);
    }

    previousButton.addEventListener("click", () => showQuestion(activeQuestion - 1));
    nextButton.addEventListener("click", () => showQuestion(activeQuestion + 1));
    document.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target.closest("input, textarea, select, button, a, [tabindex]")) return;
      if (event.key === "ArrowLeft" && activeQuestion > 0) showQuestion(activeQuestion - 1);
      if (event.key === "ArrowRight" && activeQuestion < questions.length - 1) showQuestion(activeQuestion + 1);
    });

    function renderCard(index, onlineSet = new Set()) {
      const ui = cardUI[index];
      const slotId = slots[index].id;
      const assignee = sync ? sync.assignmentFor(slotId) : null;
      const canEdit = previewMode || Boolean(sync && sync.canWrite(slotId));
      if (turnManagement) {
        ui.turnPill.textContent = `✍️ Turno: ${formatAssigneeLabel(assignee, onlineSet)}`;
        ui.turnPill.classList.toggle("is-me", canEdit);
        ui.turnHintTag.textContent = canEdit
          ? "È il tuo turno di scrivere"
          : assignee ? `In turno: ${formatAssigneeLabel(assignee, onlineSet)}` : "In attesa di assegnazione";
      }
      ui.answerCard.classList.toggle("active-turn", canEdit);
      const remoteDraft = (sync && sync.read("draft", slotId)) || "";
      if (!canEdit || document.activeElement !== ui.answerInput) {
        if (ui.answerInput.value !== remoteDraft) ui.answerInput.value = remoteDraft;
      }
      ui.answerInput.readOnly = isDistanceMode && isTeacherView;
      ui.answerInput.disabled = isDistanceMode ? false : !canEdit;
      ui.accentToolbar.querySelectorAll("button").forEach(btn => {
        btn.disabled = !canEdit || (isDistanceMode && isTeacherView);
      });
      ui.submitBtn.disabled = previewMode || !canEdit;

      const rawContributions = (sync && sync.read("contributions", slotId)) || {};
      const contributions = Object.entries(rawContributions)
        .map(([id, item]) => ({ id, ...(item || {}) }))
        .sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
      ui.contributionsList.replaceChildren();
      ui.contributionsEmpty.hidden = contributions.length > 0;
      contributions.forEach(item => {
        const card = document.createElement("article");
        card.className = "contribution-item";
        const body = document.createElement("div");
        body.className = "contribution-body";
        const textEl = document.createElement("p");
        textEl.className = "contribution-text";
        textEl.textContent = item.text || "";
        const metaEl = document.createElement("div");
        metaEl.className = "contribution-meta";
        const authorSpan = document.createElement("span");
        authorSpan.textContent = `👤 ${item.authorName || "Partecipante"}`;
        const timeSpan = document.createElement("span");
        timeSpan.textContent = `🕒 ${formatTimestamp(item.timestamp)}`;
        metaEl.append(authorSpan, timeSpan);
        body.append(textEl, metaEl);
        card.appendChild(body);
        ui.contributionsList.appendChild(card);
      });
    }

    function renderAllCards(onlineSet = new Set()) {
      questions.forEach((_, index) => renderCard(index, onlineSet));
      updateNavigation();
    }

    const activityMode = ["distance", "individual"].includes(session.activityMode) ? session.activityMode : "online";
    const isOnlineMode = activityMode === "online";
    const db = previewMode ? null : (window.ParloModes ? ParloModes.initFirebase() : null);
    if (previewMode) {
      if (connectionBanner) {
        connectionBanner.classList.add("preview-mode");
        setConnectionMessage(`👀 Anteprima docente: nessuna risposta verrà salvata. Modalità ${session.activityMode === "distance" ? "a distanza" : "autoapprendimento"}.`);
      }
    } else if (!db) {
      setConnectionMessage("⚠️ Connessione al database non disponibile: verifica la rete o ricarica la pagina.");
    } else {
      if (isOnlineMode) {
        db.ref(".info/connected").on("value", snap => {
          setConnectionMessage(snap.val() === false
            ? "⚠️ Connessione a Firebase interrotta: i salvataggi potrebbero non riuscire finché non torna la rete."
            : "");
        });
      }
      const exerciseRef = db.ref(`esercizi/gruppi/${safeGroup}/${exercisePath}`);
      sync = ParloModes.createSync({
        mode: turnManagement ? "multi-turn" : "open",
        ref: exerciseRef,
        database: db,
        session,
        slots,
        realtime: isOnlineMode,
        trackPresence: isOnlineMode,
        onChange(snapshotState) { renderAllCards(snapshotState.onlineStudents); },
        onError(error) {
          setConnectionMessage(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`);
          setCardFeedback(activeQuestion, "error", `⚠️ Errore: ${error?.message || "operazione non riuscita"}`);
        }
      });
      if (isTeacherView && isOnlineMode) {
        cardUI.forEach((ui, index) => sync.bindAssignmentSelect(ui.assignSelect, slots[index].id));
        ParloModes.loadGroupRoster(db, safeGroup, unitNumber, roster => sync.setRoster(roster));
      }
    }

    if (distanceSubmitSection) distanceSubmitSection.hidden = !isDistanceMode || isTeacherView || previewMode;
    if (distanceSubmitButton && distanceSubmitButton.dataset.bound !== "true") {
      distanceSubmitButton.dataset.bound = "true";
      distanceSubmitButton.addEventListener("click", submitAllDistanceAnswers);
      cardUI.forEach(ui => ui.answerInput.addEventListener("input", updateDistanceSubmitAvailability));
    }
    renderAllCards();
    showQuestion(0);
    updateDistanceSubmitAvailability();
    if (window.ParloExercise) {
      ParloExercise.initBackgroundParallax?.();
      ParloExercise.decorateSessionLinks?.();
      ParloExercise.bindNavigationSelect?.(document.getElementById("exercise-menu"));
      ParloExercise.bindNavigationSelect?.(document.getElementById("grammar-menu"));
    }
    if (!document.querySelector('script[src*="classroom-notes.js"]')) {
      const notesScript = document.createElement("script");
      notesScript.src = "../classroom-notes.js";
      document.body.appendChild(notesScript);
    }
    return { showQuestion, getSync: () => sync };
  }

  window.ParloInboxExercise = Object.freeze({ init: initInboxExercise });
})();
