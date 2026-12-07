/* Motore riutilizzabile per quiz a scelta multipla. */
(() => {
  "use strict";

  const ASSIGNMENT_SLOT = "multiple_choice_quiz";
  const SAFE_KEY = value => String(value ?? "").trim().replace(/[.#$\/\[\]]/g, "_");

  function init(config = {}) {
    const questions = Array.isArray(config.questions) ? config.questions : [];
    if (!questions.length) throw new Error("ParloMultipleChoice.init richiede almeno una domanda.");

    const questionContainer = document.getElementById(config.questionsContainerId || "questions-container");
    const progressNav = document.getElementById(config.progressId || "exercise-progress");
    const previousButton = document.getElementById(config.previousButtonId || "previous-question");
    const nextButton = document.getElementById(config.nextButtonId || "next-question");
    const nextLink = document.getElementById(config.nextLinkId || "next-exercise");
    const progressText = document.getElementById(config.progressTextId || "question-progress");
    const connectionBanner = document.getElementById(config.connectionBannerId || "connection-banner");
    const turnPanel = document.getElementById(config.turnPanelId || "turn-panel");
    const turnSelect = document.getElementById(config.turnSelectId || "assign-turn");
    const turnBadge = document.getElementById(config.turnBadgeId || "turn-badge");

    if (!questionContainer || !progressNav || !previousButton || !nextButton || !nextLink || !progressText) {
      throw new Error("Mancano i contenitori richiesti dal motore a scelta multipla.");
    }

    const session = window.ParloSession || {};
    const activityMode = ["distance", "individual"].includes(session.activityMode) ? session.activityMode : "online";
    const isTeacher = Boolean(session.isTeacher);
    const isPreview = window.ParloTeacherPreview === true;
    const safeGroup = SAFE_KEY(session.safeGroup || "sconosciuto");
    const exercisePath = SAFE_KEY(config.exercisePath || "multiple-choice");
    const cardElements = [];
    let activeIndex = 0;
    let answers = {};
    let sync = null;
    let database = null;

    function showBanner(message, preview = false) {
      if (!connectionBanner) return;
      connectionBanner.hidden = !message;
      connectionBanner.textContent = message || "";
      connectionBanner.classList.toggle("preview-mode", preview);
    }

    function readAnswers() {
      return sync ? (sync.read("answers") || {}) : answers;
    }

    function canEdit() {
      if (isPreview) return true;
      if (activityMode === "online") return Boolean(sync?.canWrite(ASSIGNMENT_SLOT));
      if (!sync) return true;
      return Boolean(sync.canWrite(ASSIGNMENT_SLOT));
    }

    function renderCard(index) {
      const question = questions[index];
      const ui = cardElements[index];
      const selected = readAnswers()[question.id];
      const hasSelection = selected !== undefined && selected !== null && selected !== "";
      const editable = canEdit();

      ui.options.forEach((button, optionIndex) => {
        const chosen = hasSelection && Number(selected) === optionIndex;
        const isCorrect = Number(question.correctIndex) === optionIndex;
        button.disabled = !editable;
        button.classList.toggle("selected", chosen);
        button.classList.toggle("correct", hasSelection && isCorrect);
        button.classList.toggle("incorrect", chosen && !isCorrect);
        button.setAttribute("aria-pressed", String(chosen));
      });

      ui.feedback.hidden = !hasSelection;
      if (hasSelection) {
        const isCorrect = Number(selected) === Number(question.correctIndex);
        ui.feedback.className = `multiple-choice-feedback ${isCorrect ? "correct" : "incorrect"}`;
        ui.feedback.textContent = isCorrect
          ? (config.correctFeedback || "✅ Risposta corretta!")
          : `${config.incorrectFeedback || "❌ Risposta non corretta. La risposta corretta è:"} ${question.options[question.correctIndex]}.`;
      }
    }

    function renderTurn() {
      const assignment = sync?.assignmentFor(ASSIGNMENT_SLOT) || null;
      const editable = canEdit();
      if (turnPanel) turnPanel.hidden = !(isTeacher && activityMode === "online");
      if (turnBadge) {
        if (isPreview) turnBadge.textContent = "👀 Anteprima docente · risposte non salvate";
        else if (activityMode !== "online" && !isTeacher) turnBadge.textContent = "✍️ Esercizio personale";
        else turnBadge.textContent = `✍️ Turno: ${assignment?.name || "Nessuno"}`;
        turnBadge.classList.toggle("is-active", editable);
        turnBadge.classList.toggle("is-waiting", !editable);
      }
    }

    function renderNavigation() {
      const isLast = activeIndex === questions.length - 1;
      previousButton.disabled = activeIndex === 0;
      nextButton.hidden = isLast;
      nextLink.hidden = !isLast;
      const itemLabel = config.progressLabel || "Domanda";
      progressText.textContent = `${itemLabel} ${activeIndex + 1} di ${questions.length}`;
      const cardNumber = document.getElementById("question-card-number");
      const cardProgress = document.getElementById("question-card-progress");
      if (cardNumber) cardNumber.textContent = String(activeIndex + 1);
      if (cardProgress) cardProgress.textContent = `${itemLabel} ${activeIndex + 1} di ${questions.length}`;

      const currentAnswers = readAnswers();
      progressNav.querySelectorAll(".progress-step").forEach((button, index) => {
        const question = questions[index];
        const selected = currentAnswers[question.id];
        const answered = selected !== undefined && selected !== null && selected !== "";
        button.classList.toggle("done", answered && Number(selected) === Number(question.correctIndex));
        button.classList.toggle("partial", answered && Number(selected) !== Number(question.correctIndex));
        button.setAttribute("aria-current", index === activeIndex ? "step" : "false");
      });
    }

    function render() {
      questions.forEach((_, index) => renderCard(index));
      renderNavigation();
      renderTurn();
    }

    function showQuestion(index) {
      activeIndex = Math.max(0, Math.min(index, questions.length - 1));
      cardElements.forEach((ui, cardIndex) => { ui.card.hidden = cardIndex !== activeIndex; });
      render();
    }

    function selectAnswer(question, optionIndex) {
      if (!canEdit()) return;
      answers = { ...readAnswers(), [question.id]: optionIndex };
      render();
      if (sync) {
        sync.write(`answers/${question.id}`, optionIndex, ASSIGNMENT_SLOT)
          .catch(error => showBanner(`⚠️ Salvataggio non riuscito: ${error?.message || "controlla la connessione"}`));
      } else if (!isPreview) {
        try {
          localStorage.setItem(`parlo:quiz:${safeGroup}:${exercisePath}`, JSON.stringify(answers));
        } catch (_) {}
      }
    }

    questions.forEach((question, index) => {
      if (!question.id || !Array.isArray(question.options) || question.options.length < 2 ||
          !Number.isInteger(Number(question.correctIndex)) || Number(question.correctIndex) < 0 ||
          Number(question.correctIndex) >= question.options.length) {
        throw new Error(`Dati non validi per la domanda ${index + 1}.`);
      }

      const card = document.createElement("article");
      card.className = "section-box multiple-choice-card";
      card.hidden = index !== activeIndex;

      const heading = document.createElement("h2");
      heading.className = "multiple-choice-question";
      heading.textContent = `${question.number ? `${question.number} ` : ""}${question.prompt || "Scegli la risposta corretta."}`;
      card.appendChild(heading);

      if (typeof config.renderVisual === "function") {
        const visual = config.renderVisual(question, index);
        if (visual instanceof Node) {
          visual.classList.add("multiple-choice-visual");
          card.appendChild(visual);
        }
      }

      const optionsGrid = document.createElement("div");
      optionsGrid.className = "multiple-choice-options";
      const optionButtons = question.options.map((option, optionIndex) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "multiple-choice-option";
        button.textContent = String(option);
        button.addEventListener("click", () => selectAnswer(question, optionIndex));
        optionsGrid.appendChild(button);
        return button;
      });
      card.appendChild(optionsGrid);

      const feedback = document.createElement("p");
      feedback.className = "multiple-choice-feedback";
      feedback.setAttribute("role", "status");
      feedback.hidden = true;
      card.appendChild(feedback);
      questionContainer.appendChild(card);
      cardElements.push({ card, options: optionButtons, feedback });
    });

    questions.forEach((question, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "progress-step";
      button.textContent = String(index + 1);
      button.setAttribute("aria-label", `Vai alla domanda ${index + 1}`);
      button.addEventListener("click", () => showQuestion(index));
      progressNav.appendChild(button);
    });

    previousButton.addEventListener("click", () => showQuestion(activeIndex - 1));
    nextButton.addEventListener("click", () => showQuestion(activeIndex + 1));
    document.addEventListener("keydown", event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest("input, textarea, select, button, a, [tabindex]")) return;
      if (event.key === "ArrowLeft" && activeIndex > 0) showQuestion(activeIndex - 1);
      if (event.key === "ArrowRight" && activeIndex < questions.length - 1) showQuestion(activeIndex + 1);
    });

    if (isPreview) {
      showBanner("👀 Anteprima docente: le risposte non vengono salvate.", true);
    } else if (window.ParloModes) {
      database = ParloModes.initFirebase();
      if (!database) {
        try {
          answers = JSON.parse(localStorage.getItem(`parlo:quiz:${safeGroup}:${exercisePath}`) || "{}");
        } catch (_) { answers = {}; }
        showBanner("⚠️ Connessione al database non disponibile: le risposte restano salvate solo in questo browser.");
      } else {
        if (activityMode === "online") {
          database.ref(".info/connected").on("value", snapshot => {
            showBanner(snapshot.val() === false
              ? "⚠️ Connessione interrotta: i salvataggi potrebbero non riuscire."
              : "");
          });
        }
        sync = ParloModes.createSync({
          mode: "multi-turn",
          ref: database.ref(`esercizi/gruppi/${safeGroup}/${exercisePath}`),
          database,
          session,
          slots: [{ id: ASSIGNMENT_SLOT, label: config.assignmentLabel || "Quiz a scelta multipla" }],
          realtime: activityMode === "online",
          trackPresence: activityMode === "online",
          onChange: () => {
            answers = sync?.read("answers") || {};
            render();
          },
          onError: error => showBanner(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`)
        });
        if (isTeacher && activityMode === "online" && turnSelect) {
          sync.bindAssignmentSelect(turnSelect, ASSIGNMENT_SLOT);
          ParloModes.loadGroupRoster(database, safeGroup, Number(config.unitNumber || 0), roster => sync.setRoster(roster));
        }
      }
    } else {
      try {
        answers = JSON.parse(localStorage.getItem(`parlo:quiz:${safeGroup}:${exercisePath}`) || "{}");
      } catch (_) { answers = {}; }
    }

    if (nextLink && config.nextHref) nextLink.href = config.nextHref;
    render();
    showQuestion(0);
    return { showQuestion, render, getSync: () => sync };
  }

  window.ParloMultipleChoice = Object.freeze({ init });
})();
