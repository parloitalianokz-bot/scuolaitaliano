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

  function savedAnswer(sectionId, itemId) {
    return answers?.[sectionId]?.[itemId]?.answer ?? "";
  }

  function reviewFor(sectionId, itemId) {
    return teacherReview.items?.[safeFirebaseKey(sectionId)]?.[safeFirebaseKey(itemId)] || {};
  }

  function persistAnswer(sectionId, itemId, value) {
    answers[sectionId] = { ...(answers[sectionId] || {}), [itemId]: { answer: value } };
    if (isPreview || !submissionRef || !canStudentEdit()) return;
    const nextStatus = "in-progress";
    submission.status = nextStatus;
    submissionRef.update({
      [`answers/${sectionId}/${itemId}`]: { answer: value },
      studentName: session.name,
      status: nextStatus,
      updatedAt: Date.now()
    }).catch(() => say("Errore nel salvataggio della risposta. Controlla la connessione.", "error"));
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
      const input = document.createElement("input");
      input.className = "session-gap-input";
      input.type = "text";
      input.value = current;
      input.maxLength = isStory ? 24 : 8;
      input.autocomplete = "off";
      input.autocapitalize = "off";
      input.spellcheck = false;
      input.disabled = !canStudentEdit();
      input.setAttribute("aria-label", `Preposizione per ${item.place || item.id}`);
      input.addEventListener("change", () => persistAnswer(section.id, item.id, input.value.trim()));
      sentence.append(input, document.createTextNode(parts.slice(1).join("___")));
      row.appendChild(sentence);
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
          onAnswer: value => persistAnswer(section.id, item.id, value)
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
          input.addEventListener("change", () => persistAnswer(section.id, item.id, input.value));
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
        textarea.addEventListener("change", () => persistAnswer(section.id, item.id, textarea.value));
        textarea.addEventListener("blur", () => persistAnswer(section.id, item.id, textarea.value));
        card.appendChild(textarea);
      }
    }

    const review = reviewFor(section.id, item.id);
    if (!isTeacher && review.comment) card.appendChild(element("p", "session-feedback", `Commento dell’insegnante: ${review.comment}`));
    if (!isTeacher && review.grade) {
      card.appendChild(element("span", `session-grade ${review.grade}`, review.grade === "approved" ? "Approvata" : "Da rivedere"));
    }
    return card;
  }

  function renderTeacherItem(section, item, index) {
    const card = element("div", "session-item");
    card.appendChild(element("p", "session-prompt", `${index + 1}. ${item.prompt}`));
    let answer = savedAnswer(section.id, item.id);
    if ((section.type === "true_false" || item.type === "true_false") && answer !== "") {
      answer = window.CompitiVeroFalsoND.formatAnswer(section, item, answer);
    } else if ((item.options || section.options) && answer !== "") {
      const options = item.options || section.options;
      const option = options.find((entry, optionIndex) => String(entry.value ?? optionIndex) === String(answer));
      answer = option?.label ?? answer;
    }
    card.appendChild(element("div", "session-answer", answer || "Nessuna risposta registrata."));

    const review = reviewFor(section.id, item.id);
    const comment = document.createElement("textarea");
    comment.className = "session-comment";
    comment.maxLength = 1000;
    comment.placeholder = "Commento per questa risposta (facoltativo)";
    comment.value = review.comment || "";
    comment.setAttribute("aria-label", `Commento per ${item.prompt}`);

    const controls = element("div", "session-review-controls");
    [["approved", "Approva"], ["rejected", "Chiedi una modifica"]].forEach(([grade, label]) => {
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
        tab.addEventListener("click", () => {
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

    if (isTeacher) renderTeacherActions(data);
    else renderStudentActions(data);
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
        await submissionRef.update({
          studentName: session.name,
          status: "pending",
          answers,
          submittedAt: Date.now()
        });
        submission.status = "pending";
        say("Compito inviato: l’insegnante lo vedrà in attesa di correzione.", "success");
        render();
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
      if (isTeacher && !submissionSnapshot.exists()) throw new Error("Lo studente non ha ancora una consegna da revisionare.");
      if (!isTeacher) submission.status = submission.status || "in-progress";
      if (isTeacher) session.studentName = submission.studentName || params.get("student");
      if (assignment.description) data.instructions = assignment.description;
      render();
    } catch (error) {
      say(error.message || "Impossibile caricare la sessione.", "error");
    }
  }

  initialize();
})();
