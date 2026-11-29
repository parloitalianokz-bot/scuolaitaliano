/* Motore condiviso per esercizi Vero/Falso/Non detto con schede, turni e sincronizzazione. */
(() => {
  "use strict";

  function init(config = {}) {
    const items = Array.isArray(config.items) ? config.items : [];
    if (!items.length) throw new Error("ParloVeroFalsoND.init richiede almeno un elemento in `items`.");

    const session = window.ParloSession || {};
    const activityMode = ["distance", "individual"].includes(session.activityMode) ? session.activityMode : "online";
    const isTeacher = Boolean(session.isTeacher);
    const isPreview = window.ParloTeacherPreview === true;
    const isPersonal = !isTeacher && activityMode === "individual";
    const exercise = String(config.exercise || "esercizio").replace(/[.#$\/\[\]]/g, "_");
    const safeGroup = session.safeGroup || "sconosciuto";
    const container = document.getElementById(config.containerId || "vf-items");
    const progress = document.getElementById("exercise-progress");
    const previousButton = document.getElementById("previous-question");
    const nextButton = document.getElementById("next-question");
    const progressText = document.getElementById("question-progress");
    const nextExerciseLink = document.getElementById("next-exercise");
    const connectionBanner = document.getElementById("connection-banner");
    if (!container || !progress || !previousButton || !nextButton || !progressText) {
      throw new Error("Mancano i contenitori o i controlli di navigazione dell’esercizio V/F/ND.");
    }

    const slots = items.map((_, index) => ({ id: `card_${index}`, label: `${index + 1}. ${config.itemsLabel || "Frase"} ${index + 1}` }));
    const ui = [];
    const saveTimers = new Map();
    const localAnswers = items.map(() => ({ choice: "", response: "", checked: false }));
    let active = 0;
    let sync = null;

    function message(text) {
      if (!connectionBanner) return;
      connectionBanner.hidden = !text;
      connectionBanner.textContent = text || "";
    }

    function readAnswer(index) {
      return sync?.read("answer", slots[index].id) || {};
    }

    function answerFor(index) {
      return isPersonal || isPreview ? localAnswers[index] : readAnswer(index);
    }

    function isChecked(index) {
      if (isPersonal || isPreview) return localAnswers[index].checked;
      return Boolean(sync?.read("checked", slots[index].id));
    }

    function setFeedback(index, text, type = "") {
      const target = ui[index]?.feedback;
      if (!target) return;
      target.className = `vf-feedback ${type}`.trim();
      target.textContent = text;
    }

    function answerValues(index) {
      return { choice: ui[index].choice(), response: ui[index].response.value.trim() };
    }

    async function persistAnswer(index) {
      const slot = slots[index].id;
      if (!sync || !sync.canWrite(slot)) return;
      try {
        await sync.write("answer", answerValues(index), slot);
        setFeedback(index, "✓ Salvato", "success");
      } catch (error) {
        setFeedback(index, `⚠️ Errore di salvataggio: ${error?.message || "riprova"}`, "error");
      }
    }

    function scheduleSave(index) {
      if (isPersonal || isPreview) {
        localAnswers[index] = { ...localAnswers[index], ...answerValues(index) };
        return;
      }
      if (!sync || !sync.canWrite(slots[index].id)) return;
      setFeedback(index, "⏳ Salvataggio…");
      clearTimeout(saveTimers.get(index));
      saveTimers.set(index, setTimeout(() => {
        saveTimers.delete(index);
        persistAnswer(index);
      }, 180));
    }

    async function flushSave(index) {
      if (saveTimers.has(index)) {
        clearTimeout(saveTimers.get(index));
        saveTimers.delete(index);
        await persistAnswer(index);
      }
    }

    function renderResult(index) {
      const item = items[index];
      const card = ui[index];
      const answer = answerFor(index);
      const choice = answer.choice || "";
      card.result.hidden = !isChecked(index);
      Object.entries(card.labels).forEach(([value, label]) => {
        label.classList.toggle("correct", Boolean(choice) && value === item.answer);
        label.classList.toggle("incorrect", value === choice && choice !== item.answer);
      });
      if (card.result.hidden) return;
      card.modelText.textContent = item.model || "";
      card.explanationText.textContent = item.explanation || "";
      const correct = choice === item.answer;
      card.feedback.className = `vf-feedback ${correct ? "success" : ""}`.trim();
      card.feedback.textContent = choice
        ? `Scelta ${correct ? "corretta" : "da rivedere"}. ${choice === item.answer ? "" : `Risposta corretta: ${item.answer}.`}`
        : "Scegli V, F o ND per completare la scheda.";
    }

    function renderCard(index) {
      const card = ui[index];
      const slot = slots[index].id;
      const assignment = sync?.assignmentFor(slot);
      const canWrite = isPreview || isPersonal || Boolean(sync?.canWrite(slot));
      const answer = answerFor(index);
      card.turn.textContent = assignment
        ? `${assignment.role === "teacher" ? "👩‍🏫" : "✍️ Turno:"} ${assignment.name}`
        : isPersonal || isPreview || activityMode === "distance" ? "✍️ La tua scheda" : "✍️ Turno: Nessuno";
      card.turn.classList.toggle("is-me", canWrite);
      card.assignmentBar.hidden = !isTeacher || activityMode !== "online";
      card.choiceInputs.forEach(input => {
        input.disabled = !canWrite;
        if (document.activeElement !== card.response) input.checked = input.value === (answer.choice || "");
      });
      card.response.disabled = !canWrite;
      if (document.activeElement !== card.response && card.response.value !== (answer.response || "")) {
        card.response.value = answer.response || "";
      }
      card.checkButton.disabled = !canWrite;
      card.checkButton.textContent = activityMode === "distance" && !isTeacher
        ? "Invia e verifica"
        : "Verifica e vedi la spiegazione";
      renderResult(index);
    }

    function renderAll() {
      ui.forEach((_, index) => renderCard(index));
      updateNavigation();
    }

    function updateNavigation() {
      previousButton.disabled = active === 0;
      nextButton.hidden = active === items.length - 1;
      if (nextExerciseLink) nextExerciseLink.hidden = active !== items.length - 1;
      progress.querySelectorAll(".progress-step").forEach((button, index) => {
        const answer = answerFor(index);
        button.classList.toggle("done", Boolean(answer.choice || answer.response || isChecked(index)));
        button.setAttribute("aria-current", index === active ? "step" : "false");
      });
      progressText.textContent = `Frase ${active + 1} di ${items.length}`;
    }

    function showCard(index) {
      active = Math.max(0, Math.min(index, items.length - 1));
      ui.forEach((card, idx) => { card.box.hidden = idx !== active; });
      renderAll();
      window.ParloNotesScope = {
        group: safeGroup,
        exercise,
        card: slots[active].id,
        cardLabel: items[active].text
      };
      window.dispatchEvent(new CustomEvent("parlo:notes-scope-changed", { detail: window.ParloNotesScope }));
    }

    container.replaceChildren();
    progress.replaceChildren();
    items.forEach((item, index) => {
      const box = document.createElement("section");
      box.className = "section-box vf-section";
      box.hidden = index !== active;

      const header = document.createElement("div");
      header.className = "section-header";
      const title = document.createElement("div");
      title.className = "section-title";
      const number = document.createElement("span");
      number.className = "number";
      number.textContent = String(index + 1);
      const heading = document.createElement("h2");
      heading.className = "vf-question-title";
      heading.id = `vf-title-${index}`;
      heading.textContent = item.text;
      title.append(number, heading);
      const turn = document.createElement("span");
      turn.className = "turn-pill";
      turn.textContent = "✍️ Turno: Nessuno";
      header.append(title, turn);

      const assignmentBar = document.createElement("div");
      assignmentBar.className = "turn-assignment-bar";
      const assignLabel = document.createElement("label");
      assignLabel.htmlFor = `vf-assign-${index}`;
      assignLabel.textContent = "✍️ Assegna il turno per questa scheda:";
      const assignSelect = document.createElement("select");
      assignSelect.id = assignLabel.htmlFor;
      assignmentBar.append(assignLabel, assignSelect);

      const options = document.createElement("div");
      options.className = "vf-options";
      options.setAttribute("role", "radiogroup");
      options.setAttribute("aria-labelledby", heading.id);
      const labels = {};
      const choiceInputs = [];
      ["V", "F", "ND"].forEach(value => {
        const label = document.createElement("label");
        label.className = "vf-option";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `answer-${index}`;
        radio.value = value;
        radio.setAttribute("aria-label", value === "V" ? "Vero" : value === "F" ? "Falso" : "Non detto");
        radio.addEventListener("change", () => scheduleSave(index));
        const text = document.createElement("span");
        text.textContent = value;
        label.append(radio, text);
        options.appendChild(label);
        labels[value] = label;
        choiceInputs.push(radio);
      });

      const responseLabel = document.createElement("label");
      responseLabel.className = "vf-response-label";
      responseLabel.htmlFor = `vf-response-${index}`;
      responseLabel.textContent = config.responseLabel || "Parola chiave, correzione o frase creativa / Ключевое слово, исправление или своя фраза:";
      const response = document.createElement("input");
      response.className = "vf-response";
      response.type = "text";
      response.id = responseLabel.htmlFor;
      response.autocomplete = "off";
      response.addEventListener("input", () => scheduleSave(index));

      const result = document.createElement("div");
      result.className = "vf-result";
      result.hidden = true;
      result.setAttribute("aria-live", "polite");
      const model = document.createElement("p");
      const modelTitle = document.createElement("strong");
      modelTitle.textContent = "Modello IT: ";
      const modelText = document.createElement("span");
      model.append(modelTitle, modelText);
      const explanation = document.createElement("p");
      const explanationTitle = document.createElement("strong");
      explanationTitle.textContent = "Объяснение: ";
      const explanationText = document.createElement("span");
      explanationText.lang = "ru";
      explanation.append(explanationTitle, explanationText);
      result.append(model, explanation);

      const actions = document.createElement("div");
      actions.className = "vf-actions";
      const checkButton = document.createElement("button");
      checkButton.type = "button";
      checkButton.textContent = "Verifica e vedi la spiegazione";
      const feedback = document.createElement("p");
      feedback.className = "vf-feedback";
      feedback.setAttribute("aria-live", "polite");
      actions.append(checkButton, feedback);
      checkButton.addEventListener("click", async () => {
        const slot = slots[index].id;
        const canWrite = isPreview || isPersonal || Boolean(sync?.canWrite(slot));
        if (!canWrite) return;
        checkButton.disabled = true;
        try {
          if (isPersonal || isPreview) {
            localAnswers[index] = { ...localAnswers[index], ...answerValues(index), checked: true };
          } else {
            await flushSave(index);
            if (activityMode === "distance" && !isTeacher) {
              await sync.write("submission", {
                question: item.text,
                ...answerValues(index),
                timestamp: window.firebase?.database?.ServerValue?.TIMESTAMP || Date.now()
              }, slot);
            }
            await sync.write("checked", true, slot);
          }
          renderCard(index);
          if (!(isPersonal || isPreview)) setFeedback(index, "✓ Risposta verificata e sincronizzata.", "success");
        } catch (error) {
          setFeedback(index, `⚠️ Invio non riuscito: ${error?.message || "riprova"}`, "error");
        } finally {
          checkButton.disabled = !isPreview && !isPersonal && !sync?.canWrite(slot);
        }
      });

      box.append(header, assignmentBar, options, responseLabel, response, result, actions);
      container.appendChild(box);
      ui.push({ box, turn, assignmentBar, assignSelect, choiceInputs, labels, response, result, modelText, explanationText, checkButton, feedback,
        choice: () => box.querySelector(`input[name="answer-${index}"]:checked`)?.value || "" });

      const step = document.createElement("button");
      step.type = "button";
      step.className = "progress-step";
      step.textContent = String(index + 1);
      step.setAttribute("aria-label", `Vai alla frase ${index + 1}`);
      step.setAttribute("aria-current", index === active ? "step" : "false");
      step.addEventListener("click", () => showCard(index));
      progress.appendChild(step);
    });

    previousButton.addEventListener("click", () => showCard(active - 1));
    nextButton.addEventListener("click", () => showCard(active + 1));

    if (isPreview) {
      message("👀 Anteprima docente: le risposte non vengono salvate.");
    } else if (activityMode !== "individual") {
      const database = window.ParloModes?.initFirebase();
      if (!database) {
        message("⚠️ Connessione al database non disponibile: verifica la rete o ricarica la pagina.");
      } else {
        if (activityMode === "online") {
          database.ref(".info/connected").on("value", snapshot => {
            message(snapshot.val() === false ? "⚠️ Connessione a Firebase interrotta: i salvataggi potrebbero non riuscire." : "");
          });
        }
        sync = window.ParloModes.createSync({
          mode: "multi-turn",
          ref: database.ref(`esercizi/gruppi/${safeGroup}/${exercise}`),
          database,
          session,
          slots,
          realtime: activityMode === "online",
          trackPresence: activityMode === "online",
          onChange: renderAll,
          onError: error => message(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`)
        });
        if (isTeacher && activityMode === "online") {
          ui.forEach((card, index) => sync.bindAssignmentSelect(card.assignSelect, slots[index].id));
          window.ParloModes.loadGroupRoster(database, safeGroup, Number(config.unitNumber || 8), roster => sync.setRoster(roster));
        }
      }
    }

    showCard(0);
    return { showCard, getSync: () => sync };
  }

  window.ParloVeroFalsoND = Object.freeze({ init });
})();