(() => {
  const teacherPins = { Antonio: "2202", Assel: "2109" };
  function addStyles() {
    if (document.getElementById("homework-review-styles")) return;
    const style = document.createElement("style");
    style.id = "homework-review-styles";
    style.textContent = `
      #homework-review { max-width: 900px; margin: 24px auto; padding: clamp(20px,4vw,34px); border: 1px solid #d8e5d8; border-radius: 22px; background: #fffefa; box-shadow: 0 12px 34px rgba(43,69,46,.09); color: #292d28; }
      #homework-review h1,#homework-review h2,#homework-review h3 { color: #2f5739; }
      #homework-review .review-top { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:18px; }
      #homework-review a,#homework-review button { min-height:40px; padding:8px 14px; border:0; border-radius:9px; background:#2f5739; color:#fff; font:inherit; font-weight:700; text-decoration:none; cursor:pointer; }
      #homework-review a { display:inline-flex; align-items:center; background:#edf4ed; color:#2f5739; }
      #homework-review button:disabled { opacity:.55; cursor:wait; }
      #homework-review .review-status { padding:12px 14px; border-radius:10px; background:#edf4ed; color:#2f5739; font-weight:700; line-height:1.5; }
      #homework-review .review-status.error { background:#fde8e7; color:#a51d1d; }
      #homework-review details.review-section { margin:14px 0; border:1px solid #d8e5d8; border-radius:12px; background:#fff; }
      #homework-review details.review-section > summary { padding:14px 16px; background:#edf4ed; color:#2f5739; font-weight:800; cursor:pointer; }
      #homework-review .review-row { margin:12px; padding:14px; border:1px solid #e7e5dc; border-radius:10px; background:#fffefa; }
      #homework-review .review-label { margin:0 0 8px; font-weight:800; }
      #homework-review .review-value { margin:6px 0; padding:9px 11px; border-radius:8px; background:#f5f5ef; white-space:pre-wrap; overflow-wrap:anywhere; }
             #homework-review .review-model { color:#6b7069; font-size:.9rem; }
       #homework-review .review-instructions { margin:0; padding:12px 16px; color:#424b43; white-space:pre-wrap; line-height:1.5; }
       #homework-review .review-context { margin:6px 0; padding:9px 11px; border-left:3px solid #c8d9c8; background:#f7f8f3; color:#525b51; white-space:pre-wrap; overflow-wrap:anywhere; font-size:.92rem; }
       #homework-review .review-row textarea { display:block; width:100%; min-height:68px; margin:10px 0; padding:9px 11px; border:1px solid #d4e1d5; border-radius:8px; font:inherit; resize:vertical; }
      #homework-review .review-actions { display:flex; flex-wrap:wrap; gap:8px; }
      #homework-review .review-actions button.reject { background:#a51d1d; }
      #homework-review .review-actions button.selected { outline:3px solid rgba(189,105,77,.35); }
      #homework-review .review-row[data-grade="approved"] { border-color:#278253; background:#e1f1e5; }
      #homework-review .review-row[data-grade="rejected"] { border-color:#c62828; background:#fde8e7; }
             #homework-review .review-footer { margin-top:18px; }
       .homework-teacher-controls { margin:24px 0; padding:20px; border:2px solid #2f5739; border-radius:16px; background:#fffefa; }
       .homework-teacher-controls h2 { margin-top:0; }
       .homework-teacher-controls label { display:block; margin:10px 0; font-weight:700; }
       .homework-teacher-controls textarea { display:block; width:100%; min-height:100px; margin-top:8px; padding:10px 12px; border:1px solid #d4e1d5; border-radius:8px; font:inherit; resize:vertical; }
       .homework-teacher-controls .review-actions { display:flex; flex-wrap:wrap; gap:10px; margin-top:12px; }
       .homework-teacher-controls .review-actions button.reject { background:#a51d1d; }
       .homework-teacher-controls .review-actions button.selected { outline:3px solid rgba(189,105,77,.35); }

      #homework-review .review-final-comment { display:block; width:100%; min-height:100px; margin:12px 0; padding:10px 12px; border:1px solid #d4e1d5; border-radius:8px; font:inherit; resize:vertical; }
      @media(max-width:600px) { #homework-review { margin:12px 8px; padding:17px; } }
    `;
    document.head.appendChild(style);
  }

  function formatValue(value) {
    if (value === null || value === undefined || value === "") return "Nessuna risposta registrata.";
    if (Array.isArray(value)) return value.map(item => item == null || item === "" ? "—" : String(item)).join(" · ");
    if (typeof value === "object") return Object.entries(value).map(([key, item]) => `${key}: ${formatValue(item)}`).join("\n");
    return String(value);
  }

  function containsRequestedRetry(value) {
    if (!value || typeof value !== "object") return false;
    if (Array.isArray(value)) return value.some(containsRequestedRetry);
    if (value.grade === "rejected" && value.retry === true) return true;
    return Object.values(value).some(containsRequestedRetry);
  }

  window.getHomeworkTeacherSubmission = async function () {
    const params = new URLSearchParams(location.search);
    const hasReviewTarget = params.has("group") && params.has("student");
    if (params.get("teacherReview") !== "1" && !hasReviewTarget) return null;

    let session = null;
    try { session = JSON.parse(localStorage.getItem("parlo_session") || "null"); } catch (_) {}
    const assignmentId = params.get("assignment");
    const groupId = params.get("group");
    const studentKey = params.get("student");
    if (!session?.isTeacher || !teacherPins[session.teacher] || !assignmentId || !groupId || !studentKey) {
      throw new Error("Accedi come insegnante dalla pagina principale per correggere questo compito.");
    }
    if (!window.firebase) throw new Error("Firebase non disponibile.");
    if (!firebase.apps.length) firebase.initializeApp({
      databaseURL: "https://esercizi-parlo-italiano-default-rtdb.europe-west1.firebasedatabase.app",
      projectId: "esercizi-parlo-italiano"
    });

    const assignmentRef = firebase.database().ref(`compiti/gruppi/${groupId}/assegnazioni/${assignmentId}`);
    const assignmentSnapshot = await assignmentRef.once("value");
    const assignment = assignmentSnapshot.val();
    if (!assignment || !assignment.taskPath) {
      throw new Error("Assegnazione non trovata per questo gruppo. Riapri il compito dalla gestione compiti.");
    }

    const submissionRef = assignmentRef.child(`consegne/${studentKey}`);
    const submission = (await submissionRef.once("value")).val();
    if (!submission || !["pending", "reviewed", "revision-needed"].includes(submission.status)) {
      throw new Error("La consegna non è in attesa di correzione o non è disponibile.");
    }
    return { submission, submissionRef, session, assignment, studentKey };
  };

  window.addHomeworkTeacherControls = function ({ submission, submissionRef, session, target }) {
    if (!target) return;
    const existing = target.querySelector(".homework-teacher-controls");
    if (existing) existing.remove();
    addStyles();
    const panel = document.createElement("section");
    panel.className = "homework-teacher-controls review-row";
    const heading = document.createElement("h2");
    heading.textContent = "Revisione dell’insegnante";
    const label = document.createElement("label");
    label.textContent = "Commento per lo studente";
    const comment = document.createElement("textarea");
    comment.maxLength = 3000;
    comment.placeholder = "Scrivi un commento sulla consegna…";
    comment.value = submission.teacherReview?.finalComment || "";
    const actions = document.createElement("div");
    actions.className = "review-actions";
    const status = document.createElement("p");
    status.className = "review-status";
    status.setAttribute("role", "status");
    const currentOutcome = submission.teacherReview?.outcome || "";

    [["approved", "✓ Approva"], ["rejected", "✕ Non approva"]].forEach(([outcome, text]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = text;
      button.classList.toggle("selected", currentOutcome === outcome);
      if (outcome === "rejected") button.classList.add("reject");
      button.addEventListener("click", async () => {
        actions.querySelectorAll("button").forEach(item => { item.disabled = true; });
        try {
          const now = Date.now();
          await submissionRef.update({
            status: outcome === "rejected" ? "revision-needed" : "reviewed",
            reviewedAt: now,
            reviewedBy: session.teacher,
            "teacherReview/outcome": outcome,
            "teacherReview/finalComment": comment.value.trim(),
            "teacherReview/finalCommentBy": session.teacher,
            "teacherReview/finalCommentUpdatedAt": now
          });
          actions.querySelectorAll("button").forEach(item => item.classList.toggle("selected", item === button));
          status.className = "review-status";
          status.textContent = outcome === "approved" ? "Compito approvato e archiviato." : "Compito restituito allo studente per le modifiche.";
        } catch (_) {
          status.className = "review-status error";
          status.textContent = "Impossibile salvare la revisione. Controlla la connessione e riprova.";
        } finally {
          actions.querySelectorAll("button").forEach(item => { item.disabled = false; });
        }
      });
      actions.appendChild(button);
    });

    label.appendChild(comment);
    panel.append(heading, label, actions, status);
    target.appendChild(panel);
  };

  window.openHomeworkTeacherReview = async function ({ taskData, buildRows, backHref }) {
    const params = new URLSearchParams(location.search);
    const hasReviewTarget = params.has("group") && params.has("student");
    if (params.get("teacherReview") !== "1" && !hasReviewTarget) return false;

    let session = null;
    try { session = JSON.parse(localStorage.getItem("parlo_session") || "null"); } catch (_) {}
    const assignmentId = params.get("assignment");
    const groupId = params.get("group");
    const studentKey = params.get("student");
    if (!session?.isTeacher || !teacherPins[session.teacher] || !assignmentId || !groupId || !studentKey) {
      throw new Error("Accedi come insegnante dalla pagina principale per correggere questo compito.");
    }
    if (!window.firebase) throw new Error("Firebase non disponibile.");
    if (!firebase.apps.length) firebase.initializeApp({
      databaseURL: "https://esercizi-parlo-italiano-default-rtdb.europe-west1.firebasedatabase.app",
      projectId: "esercizi-parlo-italiano"
    });

    const assignmentRef = firebase.database().ref(`compiti/gruppi/${groupId}/assegnazioni/${assignmentId}`);
    const assignmentSnapshot = await assignmentRef.once("value");
    const assignment = assignmentSnapshot.val();
    if (!assignment || !assignment.taskPath) {
      throw new Error("Assegnazione non trovata per questo gruppo. Riapri il compito dalla gestione compiti.");
    }

    const submissionRef = assignmentRef.child(`consegne/${studentKey}`);
    const submissionSnapshot = await submissionRef.once("value");
    const submission = submissionSnapshot.val();
    if (!submission || !["pending", "reviewed", "revision-needed"].includes(submission.status)) {
      throw new Error("La consegna non è in attesa di correzione o non è disponibile.");
    }

    addStyles();
    const main = document.querySelector("main") || document.body;
    [...main.children].forEach(child => { child.hidden = true; });
    const root = document.createElement("section");
    root.id = "homework-review";
    main.appendChild(root);

    const header = document.createElement("div");
    header.className = "review-top";
    const back = document.createElement("a");
    back.href = backHref ? new URL(backHref, location.href).href : new URL("../../compiti.html", location.href).href;
    back.textContent = "← Torna alla gestione compiti";
    const title = document.createElement("h1");
    title.textContent = taskData.title || "Correzione del compito";
    title.style.margin = "0";
    header.append(back, title);
    root.appendChild(header);

    const status = document.createElement("p");
    status.className = "review-status";
    status.setAttribute("role", "status");
    status.textContent = `Correzione di ${submission.studentName || studentKey} · ${submission.status === "reviewed" ? "compito già revisionato" : "in attesa di correzione"}.`;
    root.appendChild(status);

    const sections = buildRows(submission) || [];
          const savedReview = submission.teacherReview?.answers || {};
      const exerciseComments = submission.teacherReview?.exerciseComments || {};
      sections.forEach((section, sectionIndex) => {
        try {
      const details = document.createElement("details");
      details.className = "review-section";
      details.open = sectionIndex === 0;
              const summary = document.createElement("summary");
        summary.textContent = section.title || `Parte ${sectionIndex + 1}`;
        details.appendChild(summary);
        if (section.instructions) {
          const instructions = document.createElement("p");
          instructions.className = "review-instructions";
          instructions.textContent = section.instructions;
          details.appendChild(instructions);
        }
        const safeSectionId = String(section.id || sectionIndex).replace(/[.#$\/\[\]]/g, "_");
        const exerciseComment = document.createElement("textarea");
        exerciseComment.maxLength = 1000;
        exerciseComment.placeholder = "Commento per lo studente (facoltativo)";
        exerciseComment.value = exerciseComments[safeSectionId]?.comment || "";
        exerciseComment.setAttribute("aria-label", `Commento complessivo: ${summary.textContent}`);
        (section.rows || []).forEach((row, rowIndex) => {
        const reviewKey = String(row.id ?? rowIndex).replace(/[.#$\/\[\]]/g, "_");
        const rowRef = submissionRef.child(`teacherReview/answers/${safeSectionId}/${reviewKey}`);
        const prior = savedReview[section.id]?.[reviewKey] || {};
                 const card = document.createElement("article");
         card.className = "review-row";
         const autoGrade = row.autoGrade === "approved" || row.autoGrade === "rejected" ? row.autoGrade : "";
         card.dataset.grade = prior.grade || autoGrade;
        const label = document.createElement("p");
        label.className = "review-label";
        label.textContent = row.prompt || `Risposta ${rowIndex + 1}`;
        const response = document.createElement("div");
        response.className = "review-value";
        response.textContent = formatValue(row.answer);
                 card.append(label);
         if (section.showExerciseDetails && row.context) {
           const context = document.createElement("div");
           context.className = "review-context";
           context.textContent = row.context;
           card.appendChild(context);
         }
                   card.appendChild(response);
          if (!prior.grade && autoGrade) {
            const automatic = document.createElement("p");
            automatic.className = "review-model";
            automatic.textContent = autoGrade === "approved" ? "Correzione automatica: risposta corretta." : "Correzione automatica: risposta da correggere.";
            card.appendChild(automatic);
          }
          if (row.expected !== undefined && row.expected !== null && row.expected !== "") {
          const model = document.createElement("p");
          model.className = "review-model";
          model.textContent = `Risposta attesa: ${formatValue(row.expected)}`;
          card.appendChild(model);
        }
                  const comment = document.createElement("textarea");
          comment.maxLength = 1000;
          comment.placeholder = "Commento per lo studente (facoltativo)";
          comment.value = section.commentMode === "exercise"
            ? (exerciseComments[safeSectionId]?.comment || "")
            : (prior.comment || "");
          comment.setAttribute("aria-label", section.commentMode === "exercise"
            ? `Commento complessivo: ${summary.textContent}`
            : `Commento: ${label.textContent}`);
          const actions = document.createElement("div");
          actions.className = "review-actions";
          if (section.commentMode !== "exercise") {
            const saveComment = document.createElement("button");
            saveComment.type = "button";
            saveComment.textContent = "💾 Salva commento";
            saveComment.addEventListener("click", async () => {
              saveComment.disabled = true;
              try {
                await rowRef.update({ comment: comment.value.trim(), reviewedBy: session.teacher, updatedAt: Date.now() });
                status.className = "review-status";
                status.textContent = "Commento salvato. Puoi continuare la revisione.";
              } catch (_) {
                status.className = "review-status error";
                status.textContent = "Impossibile salvare il commento. Controlla la connessione e riprova.";
              } finally { saveComment.disabled = false; }
            });
            actions.appendChild(saveComment);
          }
        [
          { action: "approved", grade: "approved", retry: false, text: "✓ Approva", className: "" },
          { action: "rejected", grade: "rejected", retry: false, text: "✕ Non approva", className: "reject" },
          { action: "retry", grade: "rejected", retry: true, text: "↻ Segna da correggere", className: "reject" }
        ].forEach(({ action, grade, retry, text, className }) => {
          const button = document.createElement("button");
          button.type = "button";
          button.className = `${className}${prior.grade === grade && (action !== "retry" || prior.retry === true) && (action !== "rejected" || prior.retry !== true) ? " selected" : ""}`.trim();
          button.textContent = text;
          button.addEventListener("click", async () => {
            button.disabled = true;
            try {
              const review = { grade, retry, comment: comment.value.trim(), reviewedBy: session.teacher, updatedAt: Date.now() };
              await rowRef.set(review);
              card.dataset.grade = grade;
              actions.querySelectorAll("button").forEach(item => item.classList.toggle("selected", item === button));
              status.className = "review-status";
              status.textContent = retry
                ? "Punto segnato da correggere. La revisione verrà inviata solo dal pulsante in fondo alla pagina."
                : "Esito salvato. Puoi continuare la correzione; l’invio allo studente è disponibile in fondo alla pagina.";
            } catch (_) {
              status.className = "review-status error";
              status.textContent = "Impossibile salvare l’esito. Controlla la connessione e riprova.";
            } finally { button.disabled = false; }
          });
          actions.appendChild(button);
        });
                  if (section.commentMode !== "exercise") card.appendChild(comment);
          card.appendChild(actions);
          details.appendChild(card);
        });
        if (section.commentMode === "exercise") {
          const commentBox = document.createElement("article");
          commentBox.className = "review-row";
          const commentLabel = document.createElement("p");
          commentLabel.className = "review-label";
          commentLabel.textContent = "Commento complessivo per questo esercizio";
          const saveExerciseComment = document.createElement("button");
          saveExerciseComment.type = "button";
          saveExerciseComment.textContent = "💾 Salva commento dell’esercizio";
          saveExerciseComment.addEventListener("click", async () => {
            saveExerciseComment.disabled = true;
            try {
              await submissionRef.child(`teacherReview/exerciseComments/${safeSectionId}`).set({
                comment: exerciseComment.value.trim(), reviewedBy: session.teacher, updatedAt: Date.now()
              });
              status.className = "review-status";
              status.textContent = "Commento dell’esercizio salvato e visibile allo studente.";
            } catch (_) {
              status.className = "review-status error";
              status.textContent = "Impossibile salvare il commento. Controlla la connessione e riprova.";
            } finally { saveExerciseComment.disabled = false; }
          });
          commentBox.append(commentLabel, exerciseComment, saveExerciseComment);
          details.appendChild(commentBox);
        }
        root.appendChild(details);
        } catch (error) {
          const warning = document.createElement("p");
          warning.className = "review-status error";
          warning.textContent = `Impossibile caricare la sezione “${section.title || `Parte ${sectionIndex + 1}`}”: ${error.message || "errore imprevisto"}`;
          root.appendChild(warning);
        }
      });

    const footer = document.createElement("div");
    footer.className = "review-footer";
    const finalLabel = document.createElement("label");
    finalLabel.textContent = "Giudizio finale per lo studente (facoltativo)";
    finalLabel.htmlFor = "homework-final-comment";
    const finalComment = document.createElement("textarea");
    finalComment.id = "homework-final-comment";
    finalComment.className = "review-final-comment";
    finalComment.maxLength = 3000;
    finalComment.placeholder = "Scrivi un commento complessivo sulla consegna…";
    finalComment.value = submission.teacherReview?.finalComment || "";
    const saveFinalComment = document.createElement("button");
    saveFinalComment.type = "button";
    saveFinalComment.textContent = "💾 Salva il giudizio finale";
    saveFinalComment.addEventListener("click", async () => {
      saveFinalComment.disabled = true;
      try {
        await submissionRef.child("teacherReview").update({ finalComment: finalComment.value.trim(), finalCommentBy: session.teacher, finalCommentUpdatedAt: Date.now() });
        status.className = "review-status";
        status.textContent = "Giudizio finale salvato e visibile allo studente.";
      } catch (_) {
        status.className = "review-status error";
        status.textContent = "Impossibile salvare il giudizio finale. Controlla la connessione e riprova.";
      } finally { saveFinalComment.disabled = false; }
    });
    const finish = document.createElement("button");
    finish.type = "button";
    finish.textContent = submission.status === "reviewed" ? "Salva la revisione" : "Invia la correzione allo studente";
    finish.addEventListener("click", async () => {
      finish.disabled = true;
      try {
        const now = Date.now();
        const needsRevision = containsRequestedRetry(submission.teacherReview?.answers)
          || containsRequestedRetry(submission.teacherReview?.exercises);
        await submissionRef.update({
          status: needsRevision ? "revision-needed" : "reviewed",
          reviewedAt: now,
          reviewedBy: session.teacher,
          "teacherReview/finalComment": finalComment.value.trim(),
          "teacherReview/finalCommentBy": session.teacher,
          "teacherReview/finalCommentUpdatedAt": now
        });
        status.className = "review-status";
        status.textContent = needsRevision
          ? `Compito restituito a ${submission.studentName || studentKey}: in attesa delle modifiche.`
          : `Correzione inviata a ${submission.studentName || studentKey}; compito revisionato.`;
        finish.textContent = needsRevision ? "In attesa delle modifiche" : "Revisione salvata";
      } catch (_) {
        status.className = "review-status error";
        status.textContent = "Impossibile inviare la correzione. Controlla la connessione e riprova.";
        finish.disabled = false;
      }
    });
    footer.append(finalLabel, finalComment, saveFinalComment, finish);
    root.appendChild(footer);
    document.title = `Correzione · ${taskData.title || "Compito"}`;
    return true;
  };
})();
