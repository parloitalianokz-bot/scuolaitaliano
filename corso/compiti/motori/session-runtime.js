(() => {
  "use strict";

  const firebaseConfig = {
    apiKey: "AIzaSyBbOOnXPeSgqV_oT7uXdAEioU4Ha9nkbSY",
    authDomain: "esercizi-parlo-italiano.firebaseapp.com",
    databaseURL: "https://esercizi-parlo-italiano-default-rtdb.europe-west1.firebasedatabase.app",
    projectId: "esercizi-parlo-italiano",
    appId: "1:499443551452:web:0e05cb85de9f9ade897819"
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
  const pendingReviewSaves = new Map();
  let isTeacher = false;
  let isPreview = false;
  let activeSectionIndex = 0;
  let localDraftKey = "";

  function readLocalDraft() {
    if (!localDraftKey) return null;
    try { return JSON.parse(localStorage.getItem(localDraftKey) || "null"); }
    catch (_) { return null; }
  }

  function saveLocalAnswer(sectionId, itemId, value) {
    if (!localDraftKey || isTeacher) return;
    const draft = readLocalDraft() || { answers: {} };
    const savedAt = Date.now();
    draft.answers = draft.answers || {};
    draft.answers[sectionId] = {
      ...(draft.answers[sectionId] || {}),
      [itemId]: { answer: value, savedAt }
    };
    draft.updatedAt = savedAt;
    try { localStorage.setItem(localDraftKey, JSON.stringify(draft)); }
    catch (_) { /* La copia online resta disponibile quando il browser blocca lo storage locale. */ }
  }

  function restoreLocalDraft() {
    const draft = readLocalDraft();
    if (!draft?.answers) return;
    const cloudUpdatedAt = Number(submission.updatedAt) || 0;
    Object.entries(draft.answers).forEach(([sectionId, items]) => {
      Object.entries(items || {}).forEach(([itemId, record]) => {
        const localTime = Number(record?.savedAt || draft.updatedAt) || 0;
        const remoteRecord = answers?.[sectionId]?.[itemId];
        if (!remoteRecord || (localTime > cloudUpdatedAt && !["pending", "reviewed", "revision-needed"].includes(submission.status))) {
          answers[sectionId] = {
            ...(answers[sectionId] || {}),
            [itemId]: { answer: record?.answer ?? "" }
          };
        }
      });
    });
  }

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

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.appendChild(script);
    });
  }

  async function ensureFirebase() {
    if (!window.firebase) await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
    if (!window.firebase?.database) await loadScript("https://www.gstatic.com/firebasejs/10.12.2/firebase-database-compat.js");
    if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
    return firebase.database();
  }

  function dataUnitNumber(data) {
    const fromId = String(data.id || "").match(/^u(\d{3})_/i)?.[1];
    const fromPath = location.pathname.match(/u_(\d{3})/i)?.[1];
    return Number(fromId || fromPath);
  }

  function groupEntries(value) {
    return Array.isArray(value) ? value : Object.values(value || {});
  }

  async function verifyAccountAccess(data, database, groupId, teacherMode) {
    if (session?.loginVerified !== true || !groupId) return false;
    if (teacherMode) {
      if (session.isTeacher !== true || !TEACHER_PINS[session.teacher]) return false;
    } else if (session.isTeacher !== false || !session.name) {
      return false;
    }

    const unitNumber = dataUnitNumber(data);
    if (!Number.isInteger(unitNumber)) return false;
    const groupSnapshot = await database.ref(`configurazioneScuola/gruppi/${safeFirebaseKey(groupId)}`).once("value");
    const group = groupSnapshot.val();
    if (!group) return false;

    if (teacherMode) {
      const allowedThrough = Number(group.unitNumber ?? 1);
      return Number.isFinite(allowedThrough) && allowedThrough >= unitNumber;
    }

    const studentName = String(session.name).trim();
    const activeStudent = groupEntries(group.studenti).find(student => student?.nome === studentName);
    const inactiveStudent = groupEntries(group.studentiInattivi).find(student => student?.nome === studentName);
    if (!activeStudent && !inactiveStudent) return false;
    const allowedThrough = inactiveStudent
      ? Number(inactiveStudent.unitNumber ?? group.unitNumber ?? 1)
      : Number(group.unitNumber ?? 1);
    return Number.isFinite(allowedThrough) && allowedThrough >= unitNumber;
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function canStudentEdit() {
    return !isTeacher && (isPreview || !["pending", "reviewed", "revision-needed"].includes(submission.status));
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

  function savedAnswer(sectionId, itemId) {
    return answers?.[sectionId]?.[itemId]?.answer ?? "";
  }

  function normalizeAnswer(value) {
    return String(value || "").trim().toLocaleLowerCase("it")
      .replace(/[’‘`]/g, "'").replace(/\s+/g, " ");
  }

  function normalizedForComparison(section, value) {
    let normalized = normalizeAnswer(value);
    if (section.ignorePunctuation) normalized = normalized.replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
    return section.tolerateFinalPeriod ? normalized.replace(/\.$/, "") : normalized;
  }

  function autoAnswerIsCorrect(section, item, value) {
    if (Array.isArray(item.gaps)) {
      let values;
      try { values = typeof value === "string" ? JSON.parse(value) : value; } catch (_) { return false; }
      return Array.isArray(values) && values.length === item.gaps.length && item.gaps.every((gap, index) => {
        const accepted = (gap.answers || [gap.answer]).filter(Boolean)
          .map(answer => normalizedForComparison(section, answer));
        return accepted.includes(normalizedForComparison(section, values[index]));
      });
    }
    const accepted = (item.answers || [item.answer]).filter(Boolean)
      .map(answer => normalizedForComparison(section, answer));
    return accepted.includes(normalizedForComparison(section, value));
  }

  function autoFeedbackText(section, answer, correct, item = {}) {
    if (correct) return "";
    if (section.id === "stare_andare") {
      return "🇮🇹 Controlla la forma stare + gerundio e il soggetto del verbo.\n🇷🇺 Проверь форму stare + gerundio и подлежащее глагола.";
    }
    return `🇮🇹 ${item.hintIt || "Rileggi la frase e controlla la forma richiesta."}\n🇷🇺 ${item.hintRu || "Перечитай предложение и проверь нужную форму."}`;
  }

  function reviewFor(sectionId, itemId) {
    const sectionKey = safeFirebaseKey(sectionId);
    const itemKey = safeFirebaseKey(itemId);
    return teacherReview.items?.[sectionKey]?.[itemKey]
      || teacherReview.answers?.[sectionKey]?.[itemKey]
      || teacherReview.answers?.[sectionId]?.[itemKey]
      || {};
  }

  function appendStudentReviewFeedback(parent, section, item) {
    if (!["reviewed", "revision-needed"].includes(submission.status)) return;
    const review = reviewFor(section.id, item.id);
    if (review.comment) parent.appendChild(element("p", "session-feedback", `Commento dell’insegnante: ${review.comment}`));
    if (review.grade) {
      parent.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
    }
  }

  function appendStudentSectionFeedback(parent, section) {
    if (isTeacher || !["reviewed", "revision-needed"].includes(submission.status)) return;
    const key = safeFirebaseKey(section.id);
    const comment = teacherReview.exerciseComments?.[key]?.comment
      || teacherReview.exercises?.[key]?.comment
      || "";
    if (comment) parent.appendChild(element("p", "session-feedback", `Commento dell’insegnante per l’esercizio: ${comment}`));
  }

  function appendStudentFinalFeedback(parent) {
    if (isTeacher || !["reviewed", "revision-needed"].includes(submission.status) || !teacherReview.finalComment) return;
    parent.appendChild(element("p", "session-feedback", `Giudizio dell’insegnante: ${teacherReview.finalComment}`));
  }

  async function persistAnswer(sectionId, itemId, value) {
    const previous = savedAnswer(sectionId, itemId);
    if (!isPreview && !canStudentEdit()) return false;
    saveLocalAnswer(sectionId, itemId, value);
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
            delete current.aiCorrections[sectionKey];
          }
          if (current.aiCorrectionGrades?.[sectionKey]) {
            delete current.aiCorrectionGrades[sectionKey];
          }
        }
        return current;
      });
      updateSubmissionFromSnapshot(result.snapshot);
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
    saveLocalAnswer(sectionId, itemId, value);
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
    const result = await submissionRef.transaction(current => {
      current = current || { studentName: session.name, status: "in-progress", answers: {} };
      if (["pending", "reviewed"].includes(current.status)) return;
      const currentAnswers = current.answers || {};
      const currentSection = currentAnswers[sectionId] || {};
      current.answers = {
        ...currentAnswers,
        [sectionId]: { ...currentSection, [itemId]: { answer } }
      };
      current.aiCorrections = current.aiCorrections || {};
      current.aiCorrectionGrades = current.aiCorrectionGrades || {};
      current.aiCorrections[sectionKey] = { ...(current.aiCorrections[sectionKey] || {}), [itemKey]: correction };
      current.aiCorrectionGrades[sectionKey] = { ...(current.aiCorrectionGrades[sectionKey] || {}), [itemKey]: grade };
      current.studentName = current.studentName || session.name;
      current.updatedAt = Date.now();
      return current;
    });
    updateSubmissionFromSnapshot(result.snapshot);
    return result.committed;
  }

  function renderStudentItem(section, item, index) {
    const isStory = section.type === "inline_story";
    const card = element(isStory ? "span" : "div", isStory ? "session-blog-gap" : "session-item");
    const current = savedAnswer(section.id, item.id);
    if (section.type === "cloze" || item.type === "cloze") {
      window.CompitiCloze.renderStudent(card, {
        section,
        item,
        index,
        current,
        disabled: !canStudentEdit(),
        normalize: value => normalizedForComparison(section, value),
        onAnswer: (value, immediate = false) => scheduleAnswerSave(section.id, item.id, value, immediate)
      });
      if (!isTeacher) appendStudentReviewFeedback(card, section, item);
      return card;
    }
    if (item.context) card.appendChild(element("p", "session-item-context", item.context));

           if (section.type === "inline_gap_fill" || item.type === "inline_gap_fill" || isStory) {
         const row = isStory ? card : element("div", "session-inline-row");
         if (!isStory && !section.hideItemNumbers) row.appendChild(element("span", "session-inline-number", `${index + 1}.`));
              if (item.image) {

        const image = document.createElement("img");
        image.className = "session-place-image";
        image.src = item.image;
        image.alt = `Illustrazione: ${item.place || "luogo"}`;
        image.loading = "lazy";
        row.appendChild(image);
      }

            const sentence = element(isStory ? "span" : "p", isStory ? "" : "session-inline-sentence");
      const promptText = String(item.prompt || "");
      const verbHint = section.autoCorrection === "color"
        ? promptText.match(/\(([^()]*)\)\s*$/)?.[1] || ""
        : "";
      const displayPrompt = verbHint ? promptText.replace(/\s*\([^()]*\)\s*$/, "") : promptText;
      const parts = displayPrompt.split("___");

      if (item.positionSlots) {
        let savedPosition = null;
        try { savedPosition = current ? JSON.parse(current) : null; } catch (_) {}
        if (!savedPosition || typeof savedPosition !== "object") {
          savedPosition = current ? { slot: item.bestSlot || 1, value: current } : null;
        }
        const inputs = [];
        const feedback = element("p", "session-auto-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        feedback.hidden = true;

        const checkPosition = () => {
          const activeIndex = inputs.findIndex(slot => slot.value.trim());
          inputs.forEach(slot => slot.classList.remove("is-correct", "is-incorrect", "is-acceptable"));
          if (activeIndex < 0) {
            feedback.hidden = true;
            scheduleAnswerSave(section.id, item.id, "", true);
            return;
          }
          const entered = inputs[activeIndex].value.trim();
          const valueMatches = normalizedForComparison(section, entered) === normalizedForComparison(section, item.answer || "");
          const isBest = activeIndex + 1 === (item.bestSlot || 1);
          const correct = valueMatches && isBest;
          inputs[activeIndex].classList.add(correct ? "is-correct" : valueMatches ? "is-acceptable" : "is-incorrect");
          feedback.className = `session-auto-feedback ${correct ? "is-correct" : valueMatches ? "is-acceptable" : "is-incorrect"}`;
          feedback.textContent = correct
            ? "✓ Posizione migliore! / Лучшее место!"
            : valueMatches
              ? `🇮🇹 Questa posizione è possibile, ma il posto migliore è tra l’ausiliare e il participio. ${item.hintIt || ""}\n🇷🇺 Это положение возможно, но лучшее место — между вспомогательным глаголом и причастием. ${item.hintRu || ""}`
              : `🇮🇹 ${item.hintIt || "Inserisci l’avverbio in uno degli spazi."}\n🇷🇺 ${item.hintRu || "Вставьте наречие в один из пропусков."}`;
          feedback.hidden = false;
          scheduleAnswerSave(section.id, item.id, JSON.stringify({ slot: activeIndex + 1, value: entered }), true);
        };

        for (let index = 0; index < 3; index += 1) {
          sentence.appendChild(document.createTextNode(parts[index] || ""));
          const input = document.createElement("input");
          input.type = "text";
          input.className = "session-gap-input session-position-gap";
          input.maxLength = item.maxLength || 12;
          input.autocomplete = "off";
          input.autocapitalize = "off";
          input.spellcheck = false;
          input.disabled = !canStudentEdit();
          input.setAttribute("aria-label", `Posizione ${index + 1} per ${item.id}`);
          if (savedPosition?.slot === index + 1) input.value = savedPosition.value || "";
          input.addEventListener("input", () => {
            if (input.value.trim()) inputs.forEach(other => { if (other !== input) other.value = ""; });
            checkPosition();
          });
          input.addEventListener("change", checkPosition);
          input.addEventListener("blur", checkPosition);
          inputs.push(input);
          sentence.appendChild(input);
        }
        sentence.appendChild(document.createTextNode(parts[3] || ""));
        row.appendChild(sentence);
        card.appendChild(feedback);
        if (savedPosition?.value) checkPosition();
      } else {
        sentence.appendChild(document.createTextNode(parts[0]));
        const input = document.createElement(item.multiline ? "textarea" : "input");
        input.className = "session-gap-input";
        if (item.multiline) {
          input.rows = item.rows || 2;
          input.classList.add("multiline-answer");
        } else {
          input.type = "text";
        }
        input.value = current;
        if (verbHint) input.placeholder = verbHint;
        input.maxLength = item.maxLength || (isStory ? 24 : 8);
        if (!item.multiline && input.maxLength > 8) input.classList.add("long-answer");
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
        input.disabled = !canStudentEdit();
        input.setAttribute("aria-label", isStory ? `Forma verbale per ${item.id}` : `Preposizione per ${item.place || item.id}`);
        const suffixText = parts.slice(1).join("___");
        const suffixNode = document.createTextNode(suffixText);
        const updateFullAnswerDisplay = () => {
          suffixNode.textContent = item.fullAnswer && normalizeAnswer(input.value) === normalizeAnswer(item.fullAnswer) ? "" : suffixText;
        };
        updateFullAnswerDisplay();
        input.addEventListener("input", () => {
          updateFullAnswerDisplay();
          scheduleAnswerSave(section.id, item.id, input.value.trim());
        });
        input.addEventListener("change", () => scheduleAnswerSave(section.id, item.id, input.value.trim(), true));
        sentence.append(input, suffixNode);
        row.appendChild(sentence);
        if (section.autoCorrection) {
          const feedback = element("p", "session-auto-feedback");
          feedback.setAttribute("role", "status");
          feedback.setAttribute("aria-live", "polite");
          feedback.hidden = true;
          const check = () => {
            const value = normalizedForComparison(section, input.value);
            if (!value) {
              input.classList.remove("is-correct", "is-incorrect");
              card.classList.remove("is-correct", "is-incorrect");
              feedback.hidden = true;
              return;
            }
            const accepted = (item.answers || [item.answer]).filter(Boolean)
              .map(answer => normalizedForComparison(section, answer));
            const correct = accepted.includes(value);
            input.classList.toggle("is-correct", correct);
            input.classList.toggle("is-incorrect", !correct);
            card.classList.toggle("is-correct", correct);
            card.classList.toggle("is-incorrect", !correct);
            feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
            feedback.textContent = autoFeedbackText(section, item.answer || "", correct, item);
            feedback.hidden = section.autoCorrection === "color" || correct;
          };
          input.addEventListener("change", check);
          input.addEventListener("blur", check);
          input.addEventListener("input", () => {
            input.classList.remove("is-correct", "is-incorrect");
            card.classList.remove("is-correct", "is-incorrect");
            feedback.hidden = true;
          });
          card.appendChild(feedback);
          if (current) check();
        }
      }
      if (!isStory) card.appendChild(row);
    } else {
                     let inlineSelectSlot = null;
        let inlineSelectSlots = null;
        const promptText = item.prompt
          ? (/^\s*\d+[.)]\s/.test(item.prompt) || section.hideItemNumbers
            ? item.prompt
            : `${index + 1}. ${item.prompt}`)
          : "";
        if (item.prompt) {
         const prompt = element("p", `session-prompt${section.presentation === "blog" ? " session-blog-prompt" : ""}`);
                 if (section.inlineSelects && (section.type === "select_match" || item.type === "select_match") && promptText.includes("___")) {
           const fragments = promptText.split("___");
           prompt.appendChild(document.createTextNode(fragments[0]));
           if (Array.isArray(item.selects)) {
             inlineSelectSlots = [];
             item.selects.forEach((definition, slotIndex) => {
               const slot = document.createElement("span");
               slot.className = "session-inline-select-slot";
               inlineSelectSlots.push(slot);
               prompt.appendChild(slot);
               prompt.appendChild(document.createTextNode(fragments[slotIndex + 1] || ""));
             });
             prompt.appendChild(document.createTextNode(fragments.slice(item.selects.length + 1).join("___")));
           } else {
             inlineSelectSlot = document.createElement("span");
             inlineSelectSlot.className = "session-inline-select-slot";
             prompt.appendChild(inlineSelectSlot);
             prompt.appendChild(document.createTextNode(fragments.slice(1).join("___")));
           }
                  } else if (item.promptHtml) {
           const prefix = /^\s*\d+[.)]\s/.test(item.prompt || "") || section.hideItemNumbers ? "" : `${index + 1}. `;
           prompt.innerHTML = `${prefix}${item.promptHtml}`;
         } else {
           prompt.textContent = promptText;
         }
         card.appendChild(prompt);
      }

      if (section.type === "multibox" || item.type === "multibox" || Array.isArray(item.multibox)) {
        const fields = item.multibox || [];
        let values = {};
        try {
          const parsed = current ? JSON.parse(current) : {};
          if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) values = parsed;
        } catch (_) {
          if (fields.length) values[fields[0].id] = current;
        }
        const multibox = element("div", "session-multibox");
        multibox.setAttribute("role", "group");
        multibox.setAttribute("aria-label", item.prompt || "Risposte multiple");
        const itemReview = reviewFor(section.id, item.id);
        const responseState = itemReview.grade === "approved"
          ? "approved"
          : itemReview.grade === "rejected" ? "rejected" : "pending";
        fields.forEach(field => {
          const label = element("label", `session-multibox-field is-${responseState}`, field.label || field.id);
          const textarea = document.createElement("textarea");
          textarea.rows = Number(field.rows || item.textareaRows || section.textareaRows || 2);
          textarea.maxLength = Number(field.maxLength || 3000);
          textarea.placeholder = field.placeholder || "Scrivi qui la risposta…";
          textarea.value = String(values[field.id] ?? "");
          textarea.disabled = !canStudentEdit();
          textarea.setAttribute("aria-label", `${field.label || field.id}: ${item.prompt || "risposta"}`);
          const save = immediate => {
            values[field.id] = textarea.value;
            scheduleAnswerSave(section.id, item.id, JSON.stringify(values), immediate);
          };
          textarea.addEventListener("input", () => save(false));
          textarea.addEventListener("blur", () => save(true));
          label.appendChild(textarea);
          multibox.appendChild(label);
        });
        card.appendChild(multibox);
      } else if (section.type === "order_blocks" || item.type === "order_blocks") {
        const blocks = item.blocks || [];
        let order = String(current || "").split(",").filter(Boolean).map(Number)
          .filter(token => Number.isInteger(token) && token >= 0 && token < blocks.length);
        blocks.forEach((_, token) => { if (!order.includes(token)) order.push(token); });
        if (section.shuffleBlocks && !String(current || "").trim()) {
          for (let index = order.length - 1; index > 0; index--) {
            const swapIndex = Math.floor(Math.random() * (index + 1));
            [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
          }
        }
        const list = element("div", "session-order-blocks");
        list.setAttribute("aria-label", "Eventi riordinabili");
        const feedback = element("p", "session-auto-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        feedback.hidden = true;
        let verified = false;
        const verifyOrder = () => {
          const expected = item.correctOrder || [];
          const correct = order.length === expected.length && expected.every((token, position) => token === order[position]);
          verified = true;
          renderBlocks();
          feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
          feedback.textContent = correct
            ? "✓ Ordine corretto! / Правильный порядок!"
                         : `🇮🇹 ${item.hintIt || "Controlla l’ordine degli eventi."}\n🇷🇺 ${item.hintRu || "Проверь порядок событий."}`;
          feedback.hidden = false;
          scheduleAnswerSave(section.id, item.id, order.join(","), true);
        };
        const renderBlocks = () => {
          list.replaceChildren();
          order.forEach((token, position) => {
            const row = element("div", `session-order-block${verified ? (token === (item.correctOrder || [])[position] ? " is-correct" : " is-incorrect") : ""}`);
            row.appendChild(element("span", "", section.hideBlockNumbers ? blocks[token] : `${position + 1}. ${blocks[token]}`));
            const controls = element("div", "session-order-controls");
            [[-1, "↑", "Sposta in alto"], [1, "↓", "Sposta in basso"]].forEach(([delta, symbol, label]) => {
              const button = element("button", "", symbol);
              button.type = "button";
              button.disabled = !canStudentEdit() || position + delta < 0 || position + delta >= order.length;
              button.setAttribute("aria-label", `${label}: ${blocks[token]}`);
              button.addEventListener("click", () => {
                [order[position], order[position + delta]] = [order[position + delta], order[position]];
                verified = false;
                feedback.hidden = true;
                scheduleAnswerSave(section.id, item.id, order.join(","), true);
                renderBlocks();
              });
              controls.appendChild(button);
            });
            row.appendChild(controls);
            list.appendChild(row);
          });
        };
        renderBlocks();
        const verify = element("button", "", "Verifica ordine / Проверить порядок");
        verify.type = "button";
        verify.disabled = !canStudentEdit();
        verify.addEventListener("click", verifyOrder);
        card.append(list, element("div", "session-order-actions"));
        card.lastElementChild.appendChild(verify);
        card.appendChild(feedback);
      } else if (section.type === "word_order" || item.type === "word_order") {
        const words = item.words || [];
        const savedOrder = String(current || "").split(",").filter(Boolean).map(Number);
        const order = savedOrder.filter(token => Number.isInteger(token) && token >= 0 && token < words.length);
        const orderBox = element("div", "session-word-order-answer");
        orderBox.setAttribute("aria-label", "Parole inserite nella frase");
        orderBox.setAttribute("aria-live", "polite");
        const bankLabel = element("p", "session-word-order-label", "Parole disponibili — clicca per inserirle:");
        const bank = element("div", "session-word-order-bank");
        const feedback = element("p", "session-auto-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        feedback.hidden = true;
        const verifyOrder = () => {
          const expected = item.correctOrder || [];
          const correct = order.length === expected.length && expected.every((token, position) => token === order[position]);
          orderBox.classList.toggle("is-correct", correct);
          orderBox.classList.toggle("is-incorrect", !correct);
          feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
          feedback.textContent = correct
            ? "✓ Frase corretta! Отлично, предложение составлено правильно!"
                         : `🇮🇹 ${item.hintIt || "Controlla l’ordine delle parole."}\n🇷🇺 ${item.hintRu || "Проверь порядок слов."}`;
          feedback.hidden = false;
          scheduleAnswerSave(section.id, item.id, order.join(","), true);
        };
        const renderWords = () => {
          orderBox.replaceChildren();
          order.forEach((token, position) => {
            const word = element("button", "session-word-order-token in-answer", words[token]);
            word.type = "button";
            word.disabled = !canStudentEdit();
            word.setAttribute("aria-label", `Rimuovi «${words[token]}» dalla frase`);
            word.addEventListener("click", () => {
              order.splice(position, 1);
              feedback.hidden = true;
              orderBox.classList.remove("is-correct", "is-incorrect");
              scheduleAnswerSave(section.id, item.id, order.join(","), true);
              renderWords();
            });
            orderBox.appendChild(word);
          });
          bank.replaceChildren();
          words.forEach((wordText, token) => {
            if (order.includes(token)) return;
            const word = element("button", "session-word-order-token", wordText);
            word.type = "button";
            word.disabled = !canStudentEdit();
            word.setAttribute("aria-label", `Inserisci «${wordText}» nella frase`);
            word.addEventListener("click", () => {
              order.push(token);
              feedback.hidden = true;
              orderBox.classList.remove("is-correct", "is-incorrect");
              scheduleAnswerSave(section.id, item.id, order.join(","), true);
              renderWords();
              if (item.autoVerifyWhenComplete && order.length === words.length) verifyOrder();
            });
            bank.appendChild(word);
          });
        };
        renderWords();
        if (item.autoVerifyWhenComplete && order.length === words.length) verifyOrder();
        const controls = element("div", "session-word-order-controls");
        const verify = element("button", "", "Verifica la frase / Проверить");
        verify.type = "button";
        verify.disabled = !canStudentEdit();
        verify.hidden = Boolean(item.autoVerifyWhenComplete);
        verify.addEventListener("click", verifyOrder);
        controls.appendChild(verify);
        card.append(bankLabel, orderBox, bank, controls, feedback);
            } else if ((section.type === "select_match" || item.type === "select_match") && Array.isArray(item.selects)) {
         const fragments = String(promptText || "").split("___");
         const inlineSelects = [];
         let savedValues = [];
         try { savedValues = JSON.parse(current || "[]"); } catch {}
         
         if (!Array.isArray(inlineSelectSlots) || inlineSelectSlots.length !== item.selects.length) {
           throw new Error(`Il numero di spazi non corrisponde ai menu dell’esercizio ${item.id}.`);
         }
         const feedback = element("p", "session-auto-feedback");
         feedback.setAttribute("role", "status");
         feedback.setAttribute("aria-live", "polite");
         feedback.hidden = true;
         item.selects.forEach((definition, selectIndex) => {
           const select = document.createElement("select");
           select.className = "session-match-select is-inline";
           select.disabled = !canStudentEdit();
           select.setAttribute("aria-label", `${item.prompt} (${selectIndex + 1})`);
           const placeholder = document.createElement("option");
           placeholder.value = "";
           placeholder.textContent = "— Scegli —";
           select.appendChild(placeholder);
           (definition.options || []).forEach(option => {
             const entry = document.createElement("option");
             entry.value = String(option.value ?? option);
             entry.textContent = option.label ?? option;
             select.appendChild(entry);
           });
           select.value = savedValues[selectIndex] || "";
           inlineSelectSlots[selectIndex].replaceWith(select);
           inlineSelects.push(select);
         });
         const updateInlineFeedback = () => {
           const values = inlineSelects.map(select => select.value);
           const complete = values.every(Boolean);
           const correct = complete && item.selects.every((definition, index) => (Array.isArray(definition.answer) ? definition.answer : [definition.answer]).includes(values[index]));
           inlineSelects.forEach((select, index) => {
             const accepted = Array.isArray(item.selects[index].answer) ? item.selects[index].answer : [item.selects[index].answer];
             select.classList.toggle("is-correct", Boolean(values[index]) && accepted.includes(values[index]));
             select.classList.toggle("is-incorrect", Boolean(values[index]) && !accepted.includes(values[index]));
           });
           feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
           feedback.textContent = correct
             ? "✓ Risposta corretta! / Правильно!"
                           : `🇮🇹 ${item.hintIt || "Controlla le forme scelte."}\n🇷🇺 ${item.hintRu || "Проверь выбранные формы."}`;
           feedback.hidden = !complete || correct;
           persistAnswer(section.id, item.id, JSON.stringify(values));
         };
         inlineSelects.forEach(select => select.addEventListener("change", updateInlineFeedback));
         card.appendChild(feedback);
         if (savedValues.length) updateInlineFeedback();
       } else if (section.type === "select_match" || item.type === "select_match") {
         const select = document.createElement("select");
        select.className = `session-match-select${inlineSelectSlot ? " is-inline" : ""}`;
        select.disabled = !canStudentEdit();
        select.setAttribute("aria-label", item.prompt);
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = "— Scegli la risposta —";
        select.appendChild(placeholder);
        const selectOptions = item.options || section.options || [];
        const orderedOptions = section.shuffleOptions ? [...selectOptions].sort(() => Math.random() - 0.5) : selectOptions;
        orderedOptions.forEach(option => {
          const entry = document.createElement("option");
          entry.value = String(option.value ?? option);
          entry.textContent = option.label ?? option;
          select.appendChild(entry);
        });
        select.value = current;
        const feedback = element("p", "session-auto-feedback");
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        feedback.hidden = true;
                           const colorOnly = section.autoCorrection === "color";
          const correctOnlyFeedback = section.autoCorrection === "color-correct-feedback";
          const updateMatchFeedback = () => {
            const value = select.value;
            const correct = value !== "" && value === String(item.answer ?? "");
            select.classList.toggle("is-correct", correct);
            select.classList.toggle("is-incorrect", value !== "" && !correct);
            feedback.hidden = colorOnly || value === "" || (correctOnlyFeedback ? !correct : section.autoCorrection === "color-feedback" ? !correct : correct);
            if (correct && (section.autoCorrection === "color-feedback" || correctOnlyFeedback)) {
              feedback.className = "session-auto-feedback is-correct";
              feedback.textContent = item.correctFeedback || section.correctFeedback || "✓ Risposta corretta!";
            } else if (!correct && value !== "" && !colorOnly && !correctOnlyFeedback) {
              feedback.className = "session-auto-feedback is-incorrect";
                             feedback.textContent = `🇮🇹 ${item.hintIt || section.hintIt || "Rileggi la domanda e cerca la parola interrogativa."}\n🇷🇺 ${item.hintRu || section.hintRu || "Перечитай вопрос и обрати внимание на вопросительное слово."}`;
            }
          };

        select.addEventListener("change", () => {
          updateMatchFeedback();
          persistAnswer(section.id, item.id, select.value);
        });
        if (inlineSelectSlot) {
          inlineSelectSlot.replaceWith(select);
          card.appendChild(feedback);
        } else {
          card.append(select, feedback);
        }
        if (current !== "") updateMatchFeedback();
      } else if (section.type === "true_false" || item.type === "true_false") {
        window.CompitiVeroFalsoND.renderStudent(card, {
          section,
          item,
          current,
          disabled: !canStudentEdit(),
          onAnswer: value => persistAnswer(section.id, item.id, value)
        });
      } else if (item.type === "choice" || (item.options && item.options.length)) {
        const choices = element("div", "session-options");
        const choiceLabels = [];
        const feedback = section.autoCorrection === "color-feedback" ? element("p", "session-auto-feedback") : null;
        if (feedback) {
          feedback.setAttribute("role", "status");
          feedback.setAttribute("aria-live", "polite");
          feedback.hidden = true;
        }
        const updateChoiceFeedback = () => {
          if (!feedback) return;
          const selected = choices.querySelector("input:checked");
          choiceLabels.forEach(label => label.classList.remove("is-correct", "is-incorrect"));
          card.classList.remove("is-correct", "is-incorrect");
          if (!selected) {
            feedback.hidden = true;
            return;
          }
          const correct = selected.value === String(item.answer ?? "");
          card.classList.add(correct ? "is-correct" : "is-incorrect");
          selected.closest(".session-option")?.classList.add(correct ? "is-correct" : "is-incorrect");
          feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
          const hints = [
            item.hintIt && `🇮🇹 ${item.hintIt}`,
            item.hintRu && `🇷🇺 ${item.hintRu}`
          ].filter(Boolean);
          feedback.textContent = correct
            ? "✓ Risposta corretta! / Правильно!"
            : ["✗ Risposta sbagliata, riprova. / Неправильный ответ, попробуй ещё раз.", ...hints].join("\n");
          feedback.hidden = false;
        };
        (item.options || section.options || []).forEach((option, optionIndex) => {
          const label = element("label", "session-option");
          const input = document.createElement("input");
          input.type = "radio";
          input.name = `${section.id}-${item.id}`;
          input.value = String(option.value ?? optionIndex);
          input.checked = String(current) === input.value;
          input.disabled = !canStudentEdit();
          input.addEventListener("change", () => {
            persistAnswer(section.id, item.id, input.value);
            updateChoiceFeedback();
          });
          label.append(input, document.createTextNode(option.label ?? option));
          choices.appendChild(label);
          choiceLabels.push(label);
        });
        card.appendChild(choices);
        if (feedback) {
          card.appendChild(feedback);
          if (current !== "") updateChoiceFeedback();
        }
            } else {
          const textarea = document.createElement("textarea");
          textarea.value = current;
          textarea.rows = Number(section.textareaRows || item.textareaRows || 2);
          if (item.multiline) textarea.classList.add("multiline-answer");
          textarea.maxLength = 3000;
          textarea.placeholder = item.placeholder || "";
          if (item.suggestion) card.appendChild(element("p", "session-suggestion", item.suggestion));
          if (item.ratingStars) {
            const ratingKey = `${item.id}_rating`;
            const currentRating = savedAnswer(section.id, ratingKey);
            const ratingGroup = document.createElement("fieldset");
            ratingGroup.className = "session-star-rating";
            ratingGroup.appendChild(element("legend", "session-star-rating-title", item.ratingLabel || "Quante stelle dai?") );
            const ratingOptions = element("div", "session-rating-options");
            for (let stars = 1; stars <= Number(item.ratingStars); stars += 1) {
              const label = element("label", `session-star-option${Number(currentRating) >= stars ? " is-filled" : ""}${String(currentRating) === String(stars) ? " is-selected" : ""}`);
              const input = document.createElement("input");
              input.type = "radio";
              input.name = `${section.id}-${item.id}-rating`;
              input.value = String(stars);
              input.checked = String(currentRating) === String(stars);
              input.disabled = !canStudentEdit();
              input.setAttribute("aria-label", `${stars} ${stars === 1 ? "stella" : "stelle"} su ${item.ratingStars}`);
              const starsDisplay = element("span", "session-star-symbols", `${"★".repeat(stars)}${"☆".repeat(Number(item.ratingStars) - stars)}`);
              input.addEventListener("change", () => {
                ratingOptions.querySelectorAll(".session-star-option").forEach((option, index) => {
                  option.classList.toggle("is-filled", index < Number(input.value));
                  option.classList.toggle("is-selected", index === stars - 1);
                });
                persistAnswer(section.id, ratingKey, input.value);
              });
              label.append(input, starsDisplay);
              ratingOptions.appendChild(label);
            }
            ratingGroup.appendChild(ratingOptions);
            card.appendChild(ratingGroup);
          }
          textarea.disabled = !canStudentEdit();
        textarea.setAttribute("aria-label", item.prompt || section.title || "Risposta");
        if (section.aiCorrectionMode === "section") textarea.dataset.aiCorrectionItem = String(item.id);
        if (section.presentation === "blog") textarea.classList.add("session-blog-answer");
        textarea.addEventListener("input", () => scheduleAnswerSave(section.id, item.id, textarea.value));
        textarea.addEventListener("blur", () => scheduleAnswerSave(section.id, item.id, textarea.value, true));
                 card.appendChild(textarea);
         if (item.afterInput) {
           const nameMarker = "{{studentName}}";
           if (item.afterInput.includes(nameMarker)) {
             const [beforeName, afterName] = item.afterInput.split(nameMarker, 2);
             const closing = element("p", "session-prompt");
             closing.appendChild(document.createTextNode(beforeName));
             const nameInput = document.createElement("input");
             nameInput.type = "text";
             nameInput.className = "session-inline-name";
             nameInput.value = session?.isTeacher === false ? String(session.name || "").trim() : "";
             nameInput.placeholder = "[Il tuo nome]";
             nameInput.maxLength = 80;
             nameInput.setAttribute("aria-label", "Il tuo nome");
             closing.append(nameInput, document.createTextNode(afterName));
             card.appendChild(closing);
           } else {
             card.appendChild(element("p", "session-prompt", item.afterInput));
           }
         }
                   if (section.autoCorrection === "exact" || section.autoCorrection === "color") {
           const feedback = element("p", "session-auto-feedback");

          feedback.setAttribute("role", "status");
          feedback.setAttribute("aria-live", "polite");
          const check = () => {
            const value = normalizeAnswer(textarea.value);
            if (!value) {
              textarea.classList.remove("is-correct", "is-incorrect");
              feedback.hidden = true;
              return;
            }
            const correct = autoAnswerIsCorrect(section, item, textarea.value);
            textarea.classList.toggle("is-correct", correct);
            textarea.classList.toggle("is-incorrect", !correct);
            feedback.className = `session-auto-feedback ${correct ? "is-correct" : "is-incorrect"}`;
            feedback.textContent = autoFeedbackText(section, item.answer || "", correct, item);
                         feedback.hidden = section.autoCorrection === "color" || correct;
           };

          textarea.addEventListener("input", () => {
            textarea.classList.remove("is-correct", "is-incorrect");
            feedback.hidden = true;
          });
          textarea.addEventListener("blur", check);
          textarea.addEventListener("change", check);
          card.appendChild(feedback);
        }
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
            const expected = item.answer ? `Risposta attesa (solo come riferimento, possono essere corrette formulazioni equivalenti): ${item.answer}` : "";
            const consegna = [section.title, section.instructions, item.prompt, expected].filter(Boolean).join("\n");
            try {
              const response = await fetch("https://correttore-italiano.parloitaliano-kz.workers.dev", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  testo,
                  consegna,
                  livello: "A1 - metà percorso",
                  istruzioni: "Sei un correttore, non un interlocutore. Valuta la risposta usando esclusivamente il contesto e la consegna qui sopra: non dedurre il criterio dal numero dell’esercizio e non applicare istruzioni di altri esercizi. Segui il tipo di attività richiesto: se si chiede di correggere o riformulare una frase, correggila mantenendone il significato; se si chiede di rispondere a una domanda o di produrre un testo, valuta pertinenza, contenuto e grammatica secondo la consegna, senza imporre una risposta modello. Considera corrette formulazioni equivalenti. Se contenuto e grammatica sono corretti, scrivi esclusivamente: Текст правильный. Ошибок нет. Se ci sono errori, scrivi una versione completa e corretta in italiano e aggiungi una spiegazione molto breve e semplice in russo, adatta a uno studente A1 a metà percorso. Non inventare errori o informazioni mancanti. Non aggiungere saluti, introduzioni, titoli, elenchi, complimenti, consigli o domande."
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
                if (!saved) throw new Error("La risposta è cambiata o il compito è stato inviato; riprova se necessario.");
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

    if (!isTeacher) appendStudentReviewFeedback(card, section, item);
    return card;
  }

      async function persistSectionAICorrection(sectionId, correction, grade) {
      if (!submissionRef) return false;
      const sectionKey = safeFirebaseKey(sectionId);
      const result = await submissionRef.transaction(current => {
        current = current || { studentName: session.name, status: "in-progress", answers: {} };
        if (["pending", "reviewed"].includes(current.status)) return;
        current.aiCorrections = current.aiCorrections || {};
        current.aiCorrectionGrades = current.aiCorrectionGrades || {};
        current.aiCorrections[sectionKey] = { ...(current.aiCorrections[sectionKey] || {}), __section__: correction };
        current.aiCorrectionGrades[sectionKey] = { ...(current.aiCorrectionGrades[sectionKey] || {}), __section__: grade };
        current.studentName = current.studentName || session.name;
        current.updatedAt = Date.now();
        return current;
      });
      updateSubmissionFromSnapshot(result.snapshot);
      return result.committed;
    }

    function renderSectionAICorrection(section, sectionNode, itemContainer) {
      const sectionKey = safeFirebaseKey(section.id);
      const savedCorrection = aiCorrections?.[sectionKey]?.__section__;
      const savedGrade = aiCorrectionGrades?.[sectionKey]?.__section__;
      if (isTeacher) {
        if (savedCorrection) sectionNode.appendChild(element("p", `session-ai-result${savedGrade === "approved" ? " is-correct" : " is-incorrect"}`, `Valutazione IA complessiva: ${savedCorrection}`));
        return;
      }
      const tools = element("div", "session-ai-section-tools");
      const button = element("button", "session-ai-check", "Verifica tutti i campi con IA");
      button.type = "button";
      button.disabled = !canStudentEdit();
      const result = element("p", "session-ai-result");
      result.setAttribute("role", "status");
      result.setAttribute("aria-live", "polite");
      if (savedCorrection) result.textContent = savedCorrection;
      result.hidden = !savedCorrection;
      button.addEventListener("click", async () => {
        const fields = (section.items || []).map(item => ({
          item,
          field: [...itemContainer.querySelectorAll("[data-ai-correction-item]")].find(input => input.dataset.aiCorrectionItem === String(item.id))
        }));
        if (fields.some(entry => !entry.field?.value.trim())) {
          result.hidden = false;
          result.textContent = "Completa tutti i campi prima della verifica.";
          return;
        }
                 const transcript = fields.map(({ item, field }, index) => `${item.prompt ? `${index + 1}. ${item.prompt}\n` : ""}${field.value.trim()}`).join("\n\n");
        button.disabled = true;
        button.textContent = "Analisi in corso...";
        result.hidden = false;
        result.textContent = "⏳ L’IA sta valutando tutte le risposte...";
        try {
          await flushAnswerSaves();
          const response = await fetch("https://correttore-italiano.parloitaliano-kz.workers.dev", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
                         body: JSON.stringify({
               testo: transcript,
               consegna: section.aiConsegna || `${section.title}\n${section.instructions}`,
               livello: section.aiLevel || "A1 - metà percorso",
              istruzioni: section.aiInstructions || "Sei un correttore di italiano. Valuta insieme tutte le risposte. Se sono corrette, scrivi esclusivamente: Текст правильный. Ошибок нет. Se ci sono errori, fornisci un breve indizio in russo. Non aggiungere saluti o introduzioni."
            })
          });
          const responseText = await response.text();
          let data;
          try { data = responseText ? JSON.parse(responseText) : {}; }
          catch { throw new Error(`Risposta non valida (HTTP ${response.status}).`); }
          if (!response.ok) throw new Error(data?.error || `Errore HTTP ${response.status}`);
          const correction = data?.correzione || "Nessuna valutazione generata.";
          const grade = /текст правильный[\s\S]*ошибок нет/i.test(correction.trim()) ? "approved" : "rejected";
          if (!isPreview && submissionRef && !await persistSectionAICorrection(section.id, correction, grade)) {
            throw new Error("La valutazione non è stata salvata; il compito potrebbe essere già stato inviato.");
          }
          aiCorrections = { ...(aiCorrections || {}), [sectionKey]: { ...(aiCorrections?.[sectionKey] || {}), __section__: correction } };
          aiCorrectionGrades = { ...(aiCorrectionGrades || {}), [sectionKey]: { ...(aiCorrectionGrades?.[sectionKey] || {}), __section__: grade } };
          result.textContent = correction;
        } catch (error) {
          result.textContent = `❌ ${error?.message || "Errore sconosciuto"} Controlla la connessione.`;
        } finally {
          button.disabled = !canStudentEdit();
          button.textContent = "Verifica tutti i campi con IA";
        }
      });
             tools.append(button, result);
       (section.presentation === "whatsapp" ? sectionNode : itemContainer).appendChild(tools);
     }


    function resizeCommentField(comment) {
    comment.style.height = "auto";
    comment.style.height = `${comment.scrollHeight}px`;
  }

  function updateTeacherReviewItem(sectionId, itemId, record) {
    const sectionKey = safeFirebaseKey(sectionId);
    const itemKey = safeFirebaseKey(itemId);
    teacherReview.items = {
      ...(teacherReview.items || {}),
      [sectionKey]: {
        ...(teacherReview.items?.[sectionKey] || {}),
        [itemKey]: record
      }
    };
  }

  function persistTeacherReviewValue(path, value, statusNode, key = path) {
    if (!submissionRef) return Promise.resolve(false);
    const previous = pendingReviewSaves.get(key);
    if (previous) {
      clearTimeout(previous.timer);
      previous.resolve(false);
    }
    statusNode.textContent = "Salvataggio…";
    return new Promise(resolve => {
      const entry = { path, value, statusNode, resolve, timer: null };
      entry.timer = setTimeout(() => writeTeacherReviewValue(key, entry), 500);
      pendingReviewSaves.set(key, entry);
    });
  }

  async function writeTeacherReviewValue(key, entry) {
    if (pendingReviewSaves.get(key) !== entry) return false;
    pendingReviewSaves.delete(key);
    try {
      await submissionRef.child(entry.path).set(entry.value);
      entry.statusNode.textContent = "Commento salvato.";
      entry.resolve(true);
      return true;
    } catch (_) {
      entry.statusNode.textContent = "Errore nel salvataggio: riprova.";
      entry.resolve(false);
      return false;
    }
  }

  async function flushTeacherReviewSaves() {
    const entries = [...pendingReviewSaves.entries()];
    return Promise.all(entries.map(([key, entry]) => {
      clearTimeout(entry.timer);
      return writeTeacherReviewValue(key, entry);
    }));
  }

  function teacherExpectedAnswer(section, item) {
    const labelForOption = value => {
      const options = item.options || section.options || [];
      const option = options.find((entry, optionIndex) => String(entry.value ?? optionIndex) === String(value));
      return option?.label ?? option?.value ?? value;
    };

    if (section.type === "true_false" || item.type === "true_false") {
      const expected = item.answer ?? (item.answers || [])[0] ?? "";
      return window.CompitiVeroFalsoND.formatAnswer(section, item, expected);
    }
    if (Array.isArray(item.selects)) {
      return item.selects.map((definition, index) => {
        const accepted = Array.isArray(definition.answer) ? definition.answer : [definition.answer];
        return `${index + 1}. ${accepted.filter(value => value != null).map(labelForOption).join(" / ")}`;
      }).join("; ");
    }
    if ((section.type === "order_blocks" || item.type === "order_blocks") && Array.isArray(item.correctOrder)) {
      return item.correctOrder.map(token => item.blocks?.[token] ?? token).join(" → ");
    }
    if ((section.type === "word_order" || item.type === "word_order") && Array.isArray(item.correctOrder)) {
      return item.correctOrder.map(token => item.words?.[token] ?? token).join(" ");
    }
    if (item.positionSlots) {
      return `${item.answer || ""} (posizione migliore: ${item.bestSlot || 1})`;
    }
    if (Array.isArray(item.gaps)) {
      return item.gaps.map((gap, index) => {
        const accepted = (gap.answers || [gap.answer]).filter(Boolean).join(" / ");
        return `${index + 1}. ${accepted}`;
      }).join("; ");
    }
    if (section.type === "sortable_dialogue" && item.answer) {
      const turnsById = new Map((section.turns || []).map(turn => [turn.id, turn]));
      return String(item.answer).split(",").map(id => turnsById.get(id)?.text || id).join(" → ");
    }

    const expected = item.answers || (item.answer != null ? [item.answer] : []);
    return expected.map(value => (item.options || section.options) ? labelForOption(value) : value).join(" / ");
  }

  function teacherAutoCorrect(section, item, saved) {
    if (saved === "") return null;
    if (section.type === "true_false" || item.type === "true_false") {
      return autoAnswerIsCorrect(section, item, saved);
    }
    if (Array.isArray(item.selects)) {
      let values;
      try { values = JSON.parse(saved); } catch (_) { return false; }
      return Array.isArray(values) && values.length === item.selects.length && item.selects.every((definition, index) => {
        const accepted = Array.isArray(definition.answer) ? definition.answer : [definition.answer];
        return accepted.map(String).includes(String(values[index]));
      });
    }
    if ((section.type === "order_blocks" || item.type === "order_blocks" || section.type === "word_order" || item.type === "word_order") && Array.isArray(item.correctOrder)) {
      const actual = String(saved).split(",").filter(Boolean).map(Number);
      return actual.length === item.correctOrder.length && item.correctOrder.every((token, index) => token === actual[index]);
    }
    if (item.positionSlots) {
      let position;
      try { position = JSON.parse(saved); } catch (_) { return false; }
      return Boolean(position && Number(position.slot) === Number(item.bestSlot || 1)
        && normalizedForComparison(section, position.value || "") === normalizedForComparison(section, item.answer || ""));
    }
    if (section.type === "select_match" || item.type === "select_match" || item.type === "choice" || item.options?.length) {
      return String(saved) === String(item.answer ?? "");
    }
    if (section.type === "sortable_dialogue" && item.answer) {
      return String(saved) === String(item.answer);
    }
    if (section.autoCorrection || item.type === "cloze" || section.type === "cloze") {
      return autoAnswerIsCorrect(section, item, saved);
    }
    return null;
  }

  function renderTeacherItem(section, item, index) {
    const card = element("div", "session-item");
    if (item.context) card.appendChild(element("p", "session-item-context", item.context));
    const promptText = section.hideItemNumbers ? item.prompt : `${index + 1}. ${item.prompt}`;
    card.appendChild(element("p", "session-prompt", promptText));
    const saved = savedAnswer(section.id, item.id);
    let answer = saved;
    if (Array.isArray(item.gaps) && answer) {
      try { answer = JSON.parse(answer).join(" · "); } catch (_) { /* Mantiene il valore originale se il formato salvato non è valido. */ }
    }
    if ((section.type === "true_false" || item.type === "true_false") && answer !== "") {
      answer = window.CompitiVeroFalsoND.formatAnswer(section, item, answer);
    } else if ((item.options || section.options) && answer !== "") {
      const options = item.options || section.options;
      const option = options.find((entry, optionIndex) => String(entry.value ?? optionIndex) === String(answer));
      answer = option?.label ?? answer;
    } else if (section.type === "sortable_dialogue" && answer !== "") {
      const turnsById = new Map((section.turns || []).map(turn => [turn.id, turn]));
      answer = String(answer).split(",").map(id => {
        const turn = turnsById.get(id);
        return turn ? turn.text : "";
      }).filter(Boolean).join("\n");
    }
    const answerNode = element("div", "session-answer");
    if (item.multibox?.length) {
      let values = {};
      try {
        const parsed = saved ? JSON.parse(saved) : {};
        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) values = parsed;
      } catch (_) {
        values[item.multibox[0].id] = saved;
      }
      if (!saved) answerNode.textContent = "Nessuna risposta registrata.";
      const multiboxReview = reviewFor(section.id, item.id);
      const multiboxState = multiboxReview.grade === "approved"
        ? "approved"
        : multiboxReview.grade === "rejected" ? "rejected" : "pending";
      item.multibox.forEach(field => {
        const row = element("div", `session-answer-multibox-field is-${multiboxState}`);
        row.append(
          element("span", "session-answer-multibox-label", field.label || field.id),
          element("span", "session-answer-multibox-value", String(values[field.id] || "—"))
        );
        answerNode.appendChild(row);
      });
    } else {
      const rating = item.ratingStars ? savedAnswer(section.id, `${item.id}_rating`) : "";
      if (rating) {
        const stars = Number(rating);
        answerNode.appendChild(element("p", "session-answer-rating", `Valutazione: ${stars}/${item.ratingStars} ${"★".repeat(stars)}${"☆".repeat(Number(item.ratingStars) - stars)}`));
      }
      answerNode.appendChild(element("div", "session-answer-text", answer || "Nessuna risposta registrata."));
    }
    const review = reviewFor(section.id, item.id);
    const isTrueFalse = section.type === "true_false" || item.type === "true_false";
    const autoCorrect = teacherAutoCorrect(section, item, saved);
    const aiGrade = aiCorrectionGrades?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
    const aiCorrect = aiGrade === "approved" ? true : aiGrade === "rejected" ? false : null;
    const displayedCorrect = review.grade === "approved" ? true
      : review.grade === "rejected" ? false
        : autoCorrect !== null ? autoCorrect : aiCorrect;
    if (displayedCorrect !== null) answerNode.classList.add(displayedCorrect ? "is-correct" : "is-incorrect");
    card.appendChild(answerNode);
    if (autoCorrect !== null) {
      const outcome = autoCorrect ? "✓ Esito dell’autocorrezione: corretto." : "✗ Esito dell’autocorrezione: da correggere.";
      card.appendChild(element("p", `session-auto-feedback ${autoCorrect ? "is-correct" : "is-incorrect"}`, outcome));
      const expected = teacherExpectedAnswer(section, item);
      if (expected) card.appendChild(element("p", "session-expected-answer", `Risposta attesa: ${expected}.`));
    }
    if (review.grade) {
      card.appendChild(element("p", `session-feedback ${review.grade === "approved" ? "is-correct" : "is-incorrect"}`, `Esito dell’insegnante: ${review.grade === "approved" ? "approvata" : "non approvata"}.`));
    }
    const savedAiCorrection = aiCorrections?.[safeFirebaseKey(section.id)]?.[safeFirebaseKey(item.id)];
    if (section.aiCorrection && savedAiCorrection) {
      card.appendChild(element("p", "session-ai-result", `Correzione IA: ${savedAiCorrection}`));
    }

    if (isTeacher && submission.status === "reviewed") {
      if (review.comment) card.appendChild(element("p", "session-feedback", `Commento dell’insegnante: ${review.comment}`));
      if (review.grade) card.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
      return card;
    }

    const comment = document.createElement("textarea");
    comment.className = "session-comment";
    comment.maxLength = 1000;
    comment.placeholder = "Commento per questa risposta (facoltativo)";
    comment.rows = 4;
    comment.style.minHeight = "6rem";
    comment.style.resize = "vertical";
    comment.value = review.comment || "";
    comment.addEventListener("input", () => {
      resizeCommentField(comment);
      const record = { ...reviewFor(section.id, item.id), comment: comment.value, updatedAt: Date.now() };
      updateTeacherReviewItem(section.id, item.id, record);
      persistTeacherReviewValue(
        `teacherReview/items/${safeFirebaseKey(section.id)}/${safeFirebaseKey(item.id)}`,
        record,
        commentSaveStatus,
        `item:${safeFirebaseKey(section.id)}:${safeFirebaseKey(item.id)}`
      );
    });
    resizeCommentField(comment);
    comment.setAttribute("aria-label", `Commento per ${item.prompt}`);
    const commentSaveStatus = element("p", "session-comment-status", review.comment ? "Commento salvato." : "Il commento si salva automaticamente.");
    commentSaveStatus.setAttribute("role", "status");
    commentSaveStatus.setAttribute("aria-live", "polite");

    const controls = element("div", "session-review-controls");
    [["approved", "Approva"], ["rejected", "Non approvare"]].forEach(([grade, label]) => {
      const button = element("button", grade === "rejected" ? "secondary" : "", label);
      button.type = "button";
      button.setAttribute("aria-pressed", String(review.grade === grade));
      button.addEventListener("click", async () => {
        button.disabled = true;
        await flushTeacherReviewSaves();
        const currentReview = reviewFor(section.id, item.id);
        const record = {
          ...currentReview,
          grade,
          comment: comment.value.trim(),
          reviewedBy: session.teacher,
          updatedAt: Date.now()
        };
        updateTeacherReviewItem(section.id, item.id, record);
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
    card.append(comment, commentSaveStatus, controls);
    if (review.grade) card.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
    return card;
  }

  function renderSortableDialogue(section, container) {
    const turns = section.turns || [];
    const itemId = section.orderItemId || section.items?.[0]?.id || "dialogue_order";
    const savedOrder = String(savedAnswer(section.id, itemId) || "").split(",").filter(Boolean);
    const availableIds = new Set(turns.map(turn => turn.id));
    const order = [...savedOrder.filter(id => availableIds.has(id))];
    turns.forEach(turn => { if (!order.includes(turn.id)) order.push(turn.id); });
    let checkedState = null;

    if (isTeacher) {
      const item = section.items?.find(entry => entry.id === itemId) || {
        id: itemId,
        prompt: "Ordine delle battute della telefonata"
      };
      container.appendChild(renderTeacherItem(section, item, 0));
      return;
    }

    const list = element("div", "session-sortable-dialogue");
    list.setAttribute("aria-label", "Battute da riordinare");
    const targetOrder = String(section.items?.find(entry => entry.id === itemId)?.answer || "").split(",").filter(Boolean);
    const result = section.verifyOrder ? element("p", "session-sortable-result") : null;
    if (result) {
      result.hidden = true;
      result.setAttribute("role", "status");
      result.setAttribute("aria-live", "polite");
    }
    const renderTurns = () => {
      list.replaceChildren();
      order.forEach((id, index) => {
        const turn = turns.find(entry => entry.id === id);
        if (!turn) return;
                                            const row = element("article", `session-sortable-turn${section.presentation === "whatsapp" ? ` session-sortable-turn-chat${turn.side === "self" ? " is-self" : ""}` : ""}`);
         if (section.verifyOrder) {
           row.classList.add(checkedState === null ? "is-pending" : checkedState ? "is-correct" : "is-incorrect");
         }


        const text = element("p", "session-sortable-turn-text", turn.text);
        const controls = element("div", "session-sortable-controls");
        const up = element("button", "", "↑");
        up.type = "button";
        up.disabled = !canStudentEdit() || index === 0;
        up.setAttribute("aria-label", `Sposta la battuta ${turn.id} in alto`);
        const down = element("button", "", "↓");
        down.type = "button";
        down.disabled = !canStudentEdit() || index === order.length - 1;
        down.setAttribute("aria-label", `Sposta la battuta ${turn.id} in basso`);
        const move = (offset) => {
          const nextIndex = index + offset;
          if (nextIndex < 0 || nextIndex >= order.length || !canStudentEdit()) return;
          [order[index], order[nextIndex]] = [order[nextIndex], order[index]];
                     if (result) {
             result.hidden = true;
             result.className = "session-sortable-result";
             checkedState = null;
           }
           renderTurns();

          scheduleAnswerSave(section.id, itemId, order.join(","), true);
        };
        up.addEventListener("click", () => move(-1));
        down.addEventListener("click", () => move(1));
        controls.append(up, down);
        if (section.presentation === "whatsapp") {
          let avatar;
          if (turn.avatarImage) {
            avatar = element("div", "msg-avatar");
            const image = element("img");
            image.src = turn.avatarImage;
            image.alt = turn.author || "Avatar";
            avatar.appendChild(image);
          } else {
            avatar = element("span", "session-chat-avatar", turn.avatar || String(turn.author || "?").slice(0, 1).toUpperCase());
            avatar.setAttribute("aria-hidden", "true");
          }
          const content = element("div", "session-chat-bubble-content");
          content.append(element("span", "session-chat-author", turn.author || ""), text);
          row.append(avatar, content, controls);
        } else {
          row.append(text, controls);
        }
        list.appendChild(row);
      });
    };
    renderTurns();
    container.appendChild(list);
    if (section.verifyOrder && result) {
      const verify = element("button", "session-sortable-check", "Verifica / Проверить");
      verify.type = "button";
      verify.disabled = !canStudentEdit();
             verify.addEventListener("click", async () => {
         const correct = targetOrder.length === order.length && targetOrder.every((id, index) => id === order[index]);
                   checkedState = correct;
          renderTurns();
          result.className = `session-sortable-result ${correct ? "is-correct" : "is-incorrect"}`;

          result.textContent = correct

           ? "Ordine corretto! Отлично, порядок правильный!"
           : "L’ordine non è ancora corretto. Riordina le battute e verifica di nuovo.\nПорядок пока неверный. Измени порядок реплик и проверь ещё раз.";

        result.hidden = false;
        await flushAnswerSaves();
      });
      container.append(verify, result);
    }
    if (!isTeacher) {
      const item = section.items?.find(entry => entry.id === itemId);
      if (item) appendStudentReviewFeedback(container, section, item);
    }
  }

     function renderWhatsAppGapFill(section, sectionNode) {
       const chat = element("div", "session-chat");
       chat.setAttribute("aria-label", section.chatTitle || "Chat WhatsApp");
               if (!section.hideChatHeader) {
          const header = element("header", "session-chat-header");
          header.appendChild(element("span", "session-chat-title", section.chatTitle || "Chat WhatsApp"));
          if (section.chatMeta) header.appendChild(element("span", "session-chat-meta", section.chatMeta));
          chat.appendChild(header);
        }
 
        (section.items || []).forEach((item, index) => {
         const bubble = element("article", "session-chat-message");
         const prompt = String(item.prompt || "");
         const speaker = prompt.match(/^\s*([^:]{1,30}):\s*/);
                   const author = item.author || (speaker ? speaker[1].trim() : (index % 2 === 0 ? "Amico" : "Tu"));
          const self = item.side ? item.side === "self" : author.toLowerCase() === "tu";
          if (author && !section.hideStudentAuthor) bubble.appendChild(element("span", "session-chat-author", author));
         const chatItem = speaker && !item.author ? { ...item, prompt: prompt.slice(speaker[0].length) } : item;
         bubble.appendChild(renderStudentItem(section, chatItem, index));
         if (self) bubble.classList.add("is-self");
         chat.appendChild(bubble);
       });

       sectionNode.appendChild(chat);
       return chat;
     }

         function renderWhatsAppResponses(section, sectionNode) {
            const chat = element("div", "session-chat");
       if (section.chatComposer) chat.classList.add("session-chat-writing");
       if (section.id === "dialogo_weekend") chat.classList.add("session-chat-wide-bubbles");
      chat.setAttribute("aria-label", section.chatTitle || "Chat WhatsApp");
      const header = element("header", "session-chat-header");
     header.appendChild(element("span", "session-chat-title", section.chatTitle || "Chat WhatsApp"));
     if (section.chatMeta) header.appendChild(element("span", "session-chat-meta", section.chatMeta));
     chat.appendChild(header);

           (section.items || []).forEach(item => {
        if (item.prompt) {
          const promptBubble = element("article", "session-chat-message");
          const promptAuthor = item.promptAuthor || (item.side === "incoming" ? "Tu" : "Amico");
          if (!(section.hideStudentAuthor && promptAuthor === "Tu")) {
            promptBubble.appendChild(element("span", "session-chat-author", promptAuthor));
          }
          promptBubble.appendChild(element("p", "session-chat-text", item.prompt));
          chat.appendChild(promptBubble);
        }
 
        const answerBubble = element("article", `session-chat-message${item.side === "incoming" ? "" : " is-self"}`);
               const author = item.author || (item.side === "incoming" ? "Amico" : "Tu");
        if (!(section.hideStudentAuthor && author === "Tu")) {
          answerBubble.appendChild(element("span", "session-chat-author", author));
        }
       const textarea = document.createElement("textarea");
       textarea.value = savedAnswer(section.id, item.id);
               textarea.maxLength = 3000;
        textarea.placeholder = item.placeholder || "Scrivi la tua risposta…";
        textarea.disabled = !canStudentEdit();
        textarea.setAttribute("aria-label", item.answerLabel || item.prompt || item.placeholder || author);
       if (section.aiCorrectionMode === "section") textarea.dataset.aiCorrectionItem = String(item.id);
       textarea.addEventListener("input", () => scheduleAnswerSave(section.id, item.id, textarea.value));
       textarea.addEventListener("blur", () => scheduleAnswerSave(section.id, item.id, textarea.value, true));
       answerBubble.appendChild(textarea);
       appendStudentReviewFeedback(answerBubble, section, item);
               chat.appendChild(answerBubble);
      });
      if (section.closingMessage && section.closingMessage.text) {
        const closingBubble = element("article", "session-chat-message");
        closingBubble.appendChild(element("span", "session-chat-author", section.closingMessage.author || "Amico"));
        closingBubble.appendChild(element("p", "session-chat-text", section.closingMessage.text));
        chat.appendChild(closingBubble);
      }
      sectionNode.appendChild(chat);
     return chat;
   }

   function renderWhatsAppCompletion(section, container) {

    const items = section.items || [];
    for (let index = 0; index < items.length; index += 2) {
      const questionItem = items[index];
      const answerItem = items[index + 1];
      if (!questionItem || !answerItem) continue;

      const questionParts = String(questionItem.prompt || "")
        .replace(/^\s*\d+[.)]\s*/, "")
        .split(/\s+—\s+/);
      const statement = (questionParts[0] || "").replace(/^\s*—\s*/, "");
      const question = questionParts.slice(1).join(" — ");
      const answerPrompt = String(answerItem.prompt || "").replace(/^\s*—\s*/, "");
      const chat = element("div", "session-chat session-chat-triple");
      chat.setAttribute("aria-label", `Mini-dialogo ${Math.floor(index / 2) + 1}`);

      const firstBubble = element("article", "session-chat-message");
      firstBubble.appendChild(element("p", "session-chat-text", statement));
      const questionBubble = element("article", "session-chat-message is-self");
      const questionText = element("p", "session-chat-text");
      const questionFragments = question.split("___");
      questionText.appendChild(document.createTextNode(questionFragments[0] || ""));
      const input = document.createElement("input");
      input.className = "session-gap-input";
      input.type = "text";
      input.value = savedAnswer(section.id, questionItem.id);
      input.maxLength = questionItem.maxLength || 10;
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.disabled = !canStudentEdit();
      input.setAttribute("aria-label", questionItem.prompt);
      questionText.append(input, document.createTextNode(questionFragments.slice(1).join("___")));
      questionBubble.appendChild(questionText);

      const answerBubble = element("article", "session-chat-message");
      const answerText = element("p", "session-chat-text");
      const answerFragments = answerPrompt.split("___");
      answerText.appendChild(document.createTextNode(answerFragments[0] || ""));
      const select = document.createElement("select");
      select.className = "session-match-select";
      select.disabled = !canStudentEdit();
      select.setAttribute("aria-label", answerItem.prompt);
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "— scegli —";
      select.appendChild(placeholder);
      (answerItem.options || []).forEach(option => {
        const entry = document.createElement("option");
        entry.value = String(option.value ?? option);
        entry.textContent = option.label ?? option;
        select.appendChild(entry);
      });
      select.value = savedAnswer(section.id, answerItem.id);
      answerText.append(select, document.createTextNode(answerFragments.slice(1).join("___")));
      answerBubble.appendChild(answerText);
             chat.append(firstBubble, questionBubble, answerBubble);
       appendStudentReviewFeedback(questionBubble, section, questionItem);
       appendStudentReviewFeedback(answerBubble, section, answerItem);

       const checkInput = () => {
        const value = normalizedForComparison(section, input.value);
        const correct = value !== "" && autoAnswerIsCorrect(section, questionItem, input.value);
        input.classList.toggle("is-correct", correct);
        input.classList.toggle("is-incorrect", value !== "" && !correct);
      };
      input.addEventListener("input", () => {
        input.classList.remove("is-correct", "is-incorrect");
        scheduleAnswerSave(section.id, questionItem.id, input.value.trim());
      });
      input.addEventListener("change", () => {
        scheduleAnswerSave(section.id, questionItem.id, input.value.trim(), true);
        checkInput();
      });
      input.addEventListener("blur", checkInput);
      if (input.value) checkInput();

      const checkSelect = () => {
        const value = select.value;
        const correct = value !== "" && value === String(answerItem.answer ?? "");
        select.classList.toggle("is-correct", correct);
        select.classList.toggle("is-incorrect", value !== "" && !correct);
      };
      select.addEventListener("change", () => {
        checkSelect();
        persistAnswer(section.id, answerItem.id, select.value);
      });
      if (select.value) checkSelect();
             container.appendChild(chat);
     }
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
    if (sections.length && !isTeacher) {
      const navigation = element("nav", "session-navigation");
      navigation.setAttribute("aria-label", "Navigazione esercizi");
      sections.forEach((section, index) => {
        const sectionTitle = String(section.title || `Esercizio ${index + 1}`);
        const titleNumber = sectionTitle.match(/^\s*(\d+)\s*[.)]/)?.[1] || String(index + 1);
        const tab = element("button", "session-nav-tab", titleNumber);
        tab.type = "button";
        tab.setAttribute("aria-label", sectionTitle);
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
             sectionNode.hidden = !isTeacher && sectionIndex !== activeSectionIndex;
       sectionNode.append(element("h2", "", section.title));
       if (section.videoId) {
         const videoFrame = element("div", "session-video-frame");
         const iframe = document.createElement("iframe");
         iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(section.videoId)}`;
         iframe.title = section.videoTitle || "Video della scheda";
         iframe.loading = "lazy";
         iframe.referrerPolicy = "strict-origin-when-cross-origin";
         iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
         iframe.allowFullscreen = true;
         videoFrame.appendChild(iframe);
         sectionNode.appendChild(videoFrame);
       }
                               if (section.instructions) sectionNode.append(element("p", "session-instructions", section.instructions));
        if (Array.isArray(section.wordBank?.words) && section.wordBank.words.length) {
          const wordBank = element("aside", "session-word-bank");
          wordBank.setAttribute("aria-label", section.wordBank.title || "Banca di parole");
          wordBank.appendChild(element("span", "session-word-bank-title", section.wordBank.title || "Parole da usare"));
          section.wordBank.words.forEach(word => wordBank.appendChild(element("span", "session-word-bank-word", word)));
          sectionNode.appendChild(wordBank);
        }
         if (section.externalLink?.url && section.externalLink?.label) {
          const externalLink = element("a", "session-external-link", section.externalLink.label);
          externalLink.href = section.externalLink.url;
          externalLink.target = "_blank";
          externalLink.rel = "noopener noreferrer";
          sectionNode.appendChild(externalLink);
        }
         if (section.example) {

          const example = element("aside", "session-example");
          example.append(element("strong", "session-example-title", section.exampleTitle || "Esempio"));
          example.append(element("p", "", section.example));
          sectionNode.appendChild(example);
        }
        if (section.hint) {
         const hint = element("details", "session-hint");
         hint.append(element("summary", "", section.hintTitle || "Suggerimento"), element("p", "", section.hint));
         sectionNode.appendChild(hint);
       }
               let sortableContainer = sectionNode;
        const whatsappSortable = section.type === "sortable_dialogue" && section.presentation === "whatsapp";
        if (whatsappSortable) {
          const chat = element("div", "session-chat session-chat-sortable");
          chat.setAttribute("aria-label", section.chatTitle || "Chat WhatsApp");
          const header = element("header", "session-chat-header");
          header.append(element("span", "session-chat-title", section.chatTitle || "Chat WhatsApp"));
          if (section.chatMeta) header.append(element("span", "session-chat-meta", section.chatMeta));
          chat.appendChild(header);
          sectionNode.appendChild(chat);
          sortableContainer = chat;
        }
        if (Array.isArray(section.chat) && section.chat.length) {
         const chat = whatsappSortable ? sortableContainer : element("div", "session-chat");
         if (!whatsappSortable) {
           chat.setAttribute("aria-label", section.chatTitle || "Chat");
           const header = element("header", "session-chat-header");
           header.append(element("span", "session-chat-title", section.chatTitle || "Chat"));
           if (section.chatMeta) header.append(element("span", "session-chat-meta", section.chatMeta));
           chat.appendChild(header);
         }
         section.chat.forEach(message => {
           const bubble = element("article", `session-chat-message${message.side === "self" ? " is-self" : ""}`);
                       if (whatsappSortable) {
              let avatar;
              if (message.avatarImage) {
                avatar = element("div", "msg-avatar");
                const image = element("img");
                image.src = message.avatarImage;
                image.alt = message.name || "Avatar";
                avatar.appendChild(image);
              } else {
                avatar = element("span", "session-chat-avatar", message.avatar || String(message.name || "?").slice(0, 1).toUpperCase());
                avatar.setAttribute("aria-hidden", "true");
              }
              bubble.appendChild(avatar);
            }
           const content = element("div", whatsappSortable ? "session-chat-bubble-content" : "");
           content.append(element("span", "session-chat-author", message.name || ""));
           content.append(element("p", "session-chat-text", message.text || ""));
           bubble.appendChild(content);
           chat.appendChild(bubble);
         });
         if (!whatsappSortable) sectionNode.appendChild(chat);
       }
       let itemContainer = sectionNode;
      if (section.presentation === "email") {
        const email = element("article", "session-email");
        const toolbar = element("div", "session-email-toolbar");
        const toolbarLeft = element("div", "session-email-toolbar-group");
        ["←", "📥", "🗑️", "✉️"].forEach(icon => toolbarLeft.appendChild(element("span", "", icon)));
        const toolbarRight = element("div", "session-email-toolbar-group");
        toolbarRight.appendChild(element("span", "", "🖨️"));
        toolbar.append(toolbarLeft, toolbarRight);

        const subjectRow = element("div", "session-email-subject-row");
        subjectRow.append(
          element("h3", "session-email-subject", section.emailSubject || "Nuovo messaggio"),
          element("span", "session-email-tag", "Posta in arrivo")
        );

        const sender = element("div", "session-email-sender");
        sender.appendChild(element("span", "session-email-avatar", String(section.emailSender || "Tu").slice(0, 1).toUpperCase()));
        const senderDetails = element("div", "session-email-sender-details");
        const senderLine = element("div", "session-email-sender-line");
        const senderIdentity = element("div");
        senderIdentity.append(
          element("span", "session-email-sender-name", section.emailSender || "Tu"),
          element("span", "session-email-address", ` <${section.emailAddress || "studente"}>`)
        );
        senderLine.append(senderIdentity, element("span", "session-email-address", "oggi"));
        senderDetails.append(senderLine, element("div", "session-email-recipient", `a ${section.emailRecipient || "un amico / un’amica"} ▾`));
        sender.appendChild(senderDetails);

        const emailBody = element("div", "session-email-body");
        email.append(toolbar, subjectRow, sender, emailBody);
        sectionNode.appendChild(email);
        itemContainer = emailBody;
      }
      if (section.presentation === "blog" && !isTeacher) {
        const post = element("article", "session-blog-post");
        post.appendChild(element("p", "session-blog-kicker", section.blogKicker || "Diario personale"));
        post.appendChild(element("h3", "session-blog-title", section.blogTitle || section.title));
        if (section.blogSubtitle) post.appendChild(element("p", "session-blog-subtitle", section.blogSubtitle));
        if (section.blogByline) {
          const studentName = session?.isTeacher === false ? String(session.name || "").trim() : "me";
          post.appendChild(element("p", "session-blog-byline", section.blogByline.replaceAll("{{studentName}}", studentName || "me")));
        }
        const body = element("div", "session-blog-body");
        post.appendChild(body);
        sectionNode.appendChild(post);
        itemContainer = body;
      }
      if (section.type === "inline_story" && !isTeacher) {
        const post = element("article", "session-blog-post");
        const postHeader = element("header", "session-blog-header");
        postHeader.append(element("p", "session-blog-meta", section.postMeta || "Dal diario personale"));
        if (section.postWordBank) postHeader.append(element("div", "session-blog-word-bank", section.postWordBank));
        postHeader.append(element("h3", "session-blog-title", section.postTitle || section.title));
        const postBody = element("div", "session-blog-body");
        const story = element("p", "session-blog-story");
        postBody.appendChild(story);
        post.append(postHeader, postBody);
        sectionNode.appendChild(post);
        itemContainer = story;
      }
                           if (section.type === "categorize") {
          if (isTeacher) {
            window.CompitiCategorize.renderTeacher(sectionNode, { section, answers });
          } else {
            window.CompitiCategorize.renderStudent(sectionNode, {
              section,
              answers,
              disabled: !canStudentEdit(),
              onAnswer: (itemId, value) => persistAnswer(section.id, itemId, value)
            });
          }
               } else if (section.type === "sortable_dialogue") {
          renderSortableDialogue(section, sortableContainer);
               } else if (section.type === "chat_dialogue" && Array.isArray(section.dialogue)) {
          const isInterview = section.presentation === "interview";
          const chat = element(isInterview ? "article" : "div", isInterview ? "session-interview" : "session-chat");
          chat.setAttribute("aria-label", section.chatTitle || (isInterview ? "Intervista" : "Chat"));
          if (isInterview) {
            chat.append(element("span", "session-interview-kicker", section.interviewKicker || "L’intervista"));
            chat.append(element("h3", "session-interview-title", section.interviewTitle || section.title));
            if (section.interviewSubtitle) chat.append(element("p", "session-interview-subtitle", section.interviewSubtitle));
            if (section.interviewByline) chat.append(element("div", "session-interview-byline", section.interviewByline));
            if (section.interviewIntro) chat.append(element("p", "session-interview-intro", section.interviewIntro));
          } else {
            const header = element("header", "session-chat-header");
            header.append(element("span", "session-chat-title", section.chatTitle || "Chat"));
            if (section.chatMeta) header.append(element("span", "session-chat-meta", section.chatMeta));
            chat.appendChild(header);
          }
          let currentInterviewBlock = null;
          section.dialogue.forEach(entry => {
            if (entry.itemId) {
              const index = (section.items || []).findIndex(item => item.id === entry.itemId);
              const item = section.items[index];
              if (isTeacher) {
                (currentInterviewBlock || chat).appendChild(renderTeacherItem(section, item, index));
              } else {
                const textarea = document.createElement("textarea");
                textarea.value = savedAnswer(section.id, item.id);
                textarea.maxLength = 1000;
                textarea.rows = 2;
                textarea.placeholder = entry.placeholder || "Scrivi la tua risposta…";
                textarea.disabled = !canStudentEdit();
                textarea.setAttribute("aria-label", item.prompt);
                textarea.addEventListener("input", () => scheduleAnswerSave(section.id, item.id, textarea.value));
                textarea.addEventListener("blur", () => scheduleAnswerSave(section.id, item.id, textarea.value, true));
                                 if (isInterview) {
                   const answer = element("p", "session-interview-answer");
                   answer.append(element("label", "", entry.name || "La mia risposta"), textarea);
                   appendStudentReviewFeedback(answer, section, item);
                   (currentInterviewBlock || chat).appendChild(answer);
                 } else {
                   const bubble = element("article", "session-chat-message is-self");
                   bubble.appendChild(element("span", "session-chat-author", entry.name || "Tu"));
                   bubble.appendChild(textarea);
                   appendStudentReviewFeedback(bubble, section, item);
                   chat.appendChild(bubble);
                 }
              }
            } else if (isInterview) {
              currentInterviewBlock = element("section", "session-interview-qa");
              currentInterviewBlock.appendChild(element("p", "session-interview-question", entry.text || ""));
              chat.appendChild(currentInterviewBlock);
            } else {
              const bubble = element("article", "session-chat-message");
              bubble.append(element("span", "session-chat-author", entry.name || "Amico"));
              bubble.append(element("p", "session-chat-text", entry.text || ""));
              chat.appendChild(bubble);
            }
          });
          sectionNode.appendChild(chat);

          const dialogueCorrectionKey = "dialogo_completo";
          const savedDialogueCorrection = aiCorrections?.[safeFirebaseKey(section.id)]?.[dialogueCorrectionKey];
          const savedDialogueGrade = aiCorrectionGrades?.[safeFirebaseKey(section.id)]?.[dialogueCorrectionKey];
          if (section.aiCorrection && isTeacher && savedDialogueCorrection) {
            const aiReview = element("p", `session-ai-result${savedDialogueGrade === "approved" ? " is-correct" : " is-incorrect"}`, `Valutazione IA del dialogo: ${savedDialogueCorrection}`);
            sectionNode.appendChild(aiReview);
          } else if (section.aiCorrection && !isTeacher) {
            const checkButton = element("button", "session-ai-check", "Verifica tutto il dialogo con IA");
            checkButton.type = "button";
            checkButton.disabled = !canStudentEdit();
            const result = element("p", "session-ai-result");
            result.setAttribute("role", "status");
            result.setAttribute("aria-live", "polite");
            if (savedDialogueCorrection) result.textContent = savedDialogueCorrection;
            result.hidden = !savedDialogueCorrection;
            checkButton.addEventListener("click", async () => {
              const turns = (section.dialogue || []).filter(entry => entry.itemId).map(entry => {
                const item = section.items.find(candidate => candidate.id === entry.itemId);
                const field = chat.querySelector(`[aria-label="${CSS.escape(item.prompt)}"]`);
                return { prompt: item.prompt, answer: field?.value.trim() || "" };
              });
              if (turns.some(turn => !turn.answer)) {
                result.hidden = false;
                result.textContent = "Completa tutte e quattro le risposte prima della verifica.";
                return;
              }
              const transcript = turns.map((turn, index) => `Tu (${index + 1}): ${turn.answer}`).join("\n");
              checkButton.disabled = true;
              checkButton.textContent = "Analisi in corso...";
              result.hidden = false;
              result.textContent = "⏳ L’IA sta valutando tutto il dialogo...";
              try {
                await flushAnswerSaves();
                const saved = await persistAICorrection(section.id, dialogueCorrectionKey, transcript, "", "");
                if (!saved && !isPreview) throw new Error("Impossibile salvare le risposte prima della verifica.");
                const response = await fetch("https://correttore-italiano.parloitaliano-kz.workers.dev", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    testo: transcript,
                    consegna: section.aiConsegna || `${section.title}\n${section.instructions}\nValuta complessivamente le risposte dello studente in questo dialogo. Considera corrette le formulazioni equivalenti.`,
                    livello: "A1 - metà percorso",
                    istruzioni: section.aiInstructions || "Sei un correttore di italiano. Valuta insieme le risposte del dialogo. Se tutto è corretto, scrivi esclusivamente: Текст правильный. Ошибок нет. Se ci sono errori, fornisci una spiegazione molto breve in russo senza saluti o introduzioni."
                  })
                });
                const responseText = await response.text();
                let data;
                try { data = responseText ? JSON.parse(responseText) : {}; }
                catch { throw new Error(`Risposta non valida (HTTP ${response.status}).`); }
                if (!response.ok) throw new Error(data?.error || `Errore HTTP ${response.status}`);
                const correction = data?.correzione || "Nessuna valutazione generata.";
                const grade = /текст правильный[\s\S]*ошибок нет/i.test(correction.trim()) ? "approved" : "rejected";
                if (!isPreview && submissionRef) {
                  const savedCorrection = await persistAICorrection(section.id, dialogueCorrectionKey, transcript, correction, grade);
                  if (!savedCorrection) throw new Error("La valutazione non è stata salvata; riprova.");
                }
                aiCorrections = { ...(aiCorrections || {}), [safeFirebaseKey(section.id)]: { ...(aiCorrections?.[safeFirebaseKey(section.id)] || {}), [dialogueCorrectionKey]: correction } };
                aiCorrectionGrades = { ...(aiCorrectionGrades || {}), [safeFirebaseKey(section.id)]: { ...(aiCorrectionGrades?.[safeFirebaseKey(section.id)] || {}), [dialogueCorrectionKey]: grade } };
                result.textContent = correction;
              } catch (error) {
                result.textContent = `❌ ${error?.message || "Errore sconosciuto"} Controlla la connessione.`;
              } finally {
                checkButton.disabled = !canStudentEdit();
                checkButton.textContent = "Verifica tutto il dialogo con IA";
              }
            });
            chat.after(checkButton, result);
          }
                                                                       } else if (section.type === "whatsapp_completion" && !isTeacher) {
             renderWhatsAppCompletion(section, sectionNode);
          } else if (section.presentation === "whatsapp" && section.type === "inline_gap_fill" && !isTeacher) {
            itemContainer = renderWhatsAppGapFill(section, sectionNode);
          } else if (section.presentation === "whatsapp" && !isTeacher) {
            itemContainer = renderWhatsAppResponses(section, sectionNode);

         } else {
                                             const items = section.items || [];
          let dialogueGroup = null;
          let dialogueGroupName = "";
          items.forEach((item, index) => {
            if (item.dialogueGroup) {
              if (!dialogueGroup || dialogueGroupName !== item.dialogueGroup) {
                dialogueGroup = element("div", "session-dialogue-group");
                dialogueGroupName = item.dialogueGroup;
                dialogueGroup.appendChild(element("p", "session-dialogue-heading", dialogueGroupName));
                itemContainer.appendChild(dialogueGroup);
              }
              dialogueGroup.appendChild(isTeacher
                ? renderTeacherItem(section, item, index)
                : renderStudentItem(section, item, index));
            } else {
              dialogueGroup = null;
              dialogueGroupName = "";
              itemContainer.appendChild(isTeacher
                ? renderTeacherItem(section, item, index)
                : renderStudentItem(section, item, index));
            }
          });
       }
       if (section.aiCorrectionMode === "section") renderSectionAICorrection(section, sectionNode, itemContainer);
       root.appendChild(sectionNode);
    });

           if (!isTeacher && ["reviewed", "revision-needed"].includes(submission.status)) {
       sections.forEach((section, index) => {
         const sectionNode = document.getElementById(`session-section-${index}`);
         if (sectionNode) appendStudentSectionFeedback(sectionNode, section);
       });
     }

           if (sections.length && isTeacher) renderTeacherActions(data);
      else if (sections.length && activeSectionIndex === sections.length - 1) renderStudentActions(data);

  }

  function renderStudentActions(data) {
    const box = element("section", "session-submit");
    if (isPreview) {
      box.append(element("p", "", "Anteprima: le risposte non vengono salvate."));
      root.appendChild(box);
      return;
    }
         if (submission.status === "revision-needed") {
       box.append(element("p", "", "L’insegnante ha richiesto una revisione. Correggi le risposte e inviale di nuovo."));
       appendStudentFinalFeedback(box);
     }
     if (["pending", "reviewed"].includes(submission.status)) {
       const statusText = submission.status === "pending"
         ? "Compito inviato: è in attesa di correzione."
         : "Compito revisionato dall’insegnante. Le risposte non sono più modificabili.";
      box.append(element("p", "", statusText));
             appendStudentFinalFeedback(box);

      root.appendChild(box);
      return;
    }
    box.append(element("p", "", "Puoi inviare il compito anche se incompleto."));
         const submit = element("button", "", submission.status === "revision-needed" ? "Invia di nuovo all’insegnante" : "Invia il compito all’insegnante");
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
    if (submission.status === "reviewed") {
      box.append(element("p", "", `Compito corretto e archiviato${submission.reviewedAt ? ` il ${new Date(submission.reviewedAt).toLocaleDateString("it-IT")}` : ""}. La revisione è in sola lettura.`));
      if (teacherReview.finalComment) box.append(element("p", "session-feedback", `Giudizio inviato: ${teacherReview.finalComment}`));
      root.appendChild(box);
      return;
    }

    const label = element("label", "", "Giudizio generale per lo studente (facoltativo)");
    const finalComment = document.createElement("textarea");
    finalComment.maxLength = 3000;
    finalComment.rows = 5;
    finalComment.style.minHeight = "8rem";
    finalComment.value = teacherReview.finalComment || "";
    const finalCommentSaveStatus = element("p", "session-comment-status", teacherReview.finalComment ? "Commento salvato." : "Il commento si salva automaticamente.");
    finalCommentSaveStatus.setAttribute("role", "status");
    finalCommentSaveStatus.setAttribute("aria-live", "polite");
    finalComment.addEventListener("input", () => {
      teacherReview.finalComment = finalComment.value;
      persistTeacherReviewValue("teacherReview/finalComment", finalComment.value, finalCommentSaveStatus, "finalComment");
    });
    label.appendChild(finalComment);
    const finish = element("button", "", "Invia la revisione allo studente");
    finish.type = "button";
    finish.addEventListener("click", async () => {
      finish.disabled = true;
      try {
        await flushTeacherReviewSaves();
        const now = Date.now();
        teacherReview.finalComment = finalComment.value.trim();
        teacherReview.finalCommentBy = session.teacher;
        teacherReview.finalCommentUpdatedAt = now;
        await submissionRef.update({
          status: "reviewed",
          reviewedAt: now,
          reviewedBy: session.teacher,
          teacherReview
        });
        submission.status = "reviewed";
        say("Compito corretto e archiviato. Lo studente può leggere i commenti, ma non modificare le risposte.", "success");
        render();
      } catch (_) {
        say("Errore durante il salvataggio della revisione. Riprova.", "error");
        finish.disabled = false;
      }
    });
    box.append(label, finalCommentSaveStatus, finish);
    root.appendChild(box);
  }

  async function initialize() {
    try {
      const data = JSON.parse(dataNode.textContent);
      document.title = `${data.title} · Compiti a casa`;
      if (params.get("localPreview") === "1" || params.get("anteprimaLocale") === "1") {
        isPreview = true;
        render();
        return;
      }
      isTeacher = params.get("teacherReview") === "1";
       const teacherPreview = params.get("teacherPreview") === "1";
       const groupId = isTeacher ? params.get("group") : session?.group;
       if (isTeacher && (!session?.loginVerified || !session.isTeacher || !TEACHER_PINS[session.teacher] || !groupId || !params.get("student"))) {
         throw new Error("Parametri di revisione non validi. Riapri il compito dalla gestione compiti.");
       }
       if (teacherPreview && (assignmentId || session?.loginVerified !== true || session.isTeacher !== true || !TEACHER_PINS[session.teacher])) {
         throw new Error("Anteprima riservata agli insegnanti autenticati.");
       }
 
       const db = await ensureFirebase();
       if (!await verifyAccountAccess(data, db, groupId, isTeacher || teacherPreview)) {
         location.replace(new URL("../../index.html", location.href).href);
         return;
       }
       if (!assignmentId) {
         if (!teacherPreview) {
           location.replace(new URL("../../index.html", location.href).href);
           return;
         }
         isPreview = true;
         render();
         return;
       }
 
       assignmentRef = db.ref(`compiti/gruppi/${groupId}/assegnazioni/${assignmentId}`);
       const assignmentSnapshot = await assignmentRef.once("value");
       assignment = assignmentSnapshot.val();
       if (!assignment) throw new Error("Assegnazione non trovata per questo gruppo.");
       const assignedUrl = new URL(assignment.taskPath || "", new URL("../../", location.href));
       if (assignedUrl.pathname !== location.pathname || Number(assignment.unitNumber) !== dataUnitNumber(data)) {
         throw new Error("Questa assegnazione non corrisponde a questa sessione.");
       }
       if (assignment.sessionId && assignment.sessionId !== data.id) throw new Error("Questa assegnazione punta a una sessione diversa.");

      const studentKey = isTeacher ? params.get("student") : safeNameKey(session.name);
      submissionRef = assignmentRef.child(`consegne/${studentKey}`);
      const submissionSnapshot = await submissionRef.once("value");
      submission = submissionSnapshot.val() || {};
      answers = submission.answers || {};
      if (!isTeacher) {
        localDraftKey = `parlo_compiti_draft_${data.id}_${assignmentId}_${safeNameKey(session.name)}`;
        restoreLocalDraft();
      }
      teacherReview = submission.teacherReview || {};
      aiCorrections = submission.aiCorrections || {};
      aiCorrectionGrades = submission.aiCorrectionGrades || {};
      if (isTeacher && !submissionSnapshot.exists()) throw new Error("Lo studente non ha ancora una consegna da revisionare.");
      if (!isTeacher) submission.status = submission.status || "in-progress";
      if (isTeacher) session.studentName = submission.studentName || params.get("student");
      if (assignment.description) data.instructions = assignment.description;
             if (!isTeacher) {
         submissionRef.on("value", snapshot => {
           const latest = snapshot.val();
           if (!latest) return;
           const changed = latest.status !== submission.status
             || JSON.stringify(latest.teacherReview || {}) !== JSON.stringify(teacherReview);
           if (!changed) return;
           updateSubmissionFromSnapshot(snapshot);
           render();
         });
       }

      render();
    } catch (error) {
      say(error.message || "Impossibile caricare la sessione.", "error");
    }
  }

  initialize();
})();
