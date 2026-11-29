/* Gestione sessione, isolamento Firebase per gruppo e barra superiore per tutte le unità. */
(() => {
  "use strict";

  const params = new URLSearchParams(window.location.search);
  let storedSession = {};
  try {
    storedSession = JSON.parse(localStorage.getItem("parlo_session") || "{}");
  } catch (_) {}

    const group = storedSession.group || params.get("gruppo") || "sconosciuto";
  const isTeacher = Boolean(storedSession.isTeacher);
  const teacherName = storedSession.teacherName || storedSession.teacher || "Insegnante";
  const isVerifiedTeacher = storedSession.loginVerified === true && isTeacher && Boolean(storedSession.teacher);
  const safeGroup = String(group).replace(/[.#$\/\[\]]/g, "_");
  const previewStorageKey = `parlo_teacher_preview_${safeGroup}`;
  let teacherPreviewMode = "";
  try {
    teacherPreviewMode = isVerifiedTeacher ? sessionStorage.getItem(previewStorageKey) || "" : "";
    if (!isVerifiedTeacher) sessionStorage.removeItem(previewStorageKey);
  } catch (_) {}
  if (!['distance', 'individual'].includes(teacherPreviewMode)) teacherPreviewMode = "";

  const activityMode = ["online", "distance", "individual"].includes(storedSession.activityMode)
    ? storedSession.activityMode
    : "online";
  const name = isTeacher
    ? (storedSession.teacher || storedSession.name || "Insegnante")
    : (storedSession.name || params.get("nome") || localStorage.getItem("parlo_student_name") || "");
  const effectiveName = teacherPreviewMode ? "Anteprima docente" : name;
  const sessionData = Object.freeze({
    group,
    name: effectiveName,
    teacherName,
    safeGroup,
    isTeacher: teacherPreviewMode ? false : isTeacher,
    activityMode: teacherPreviewMode || activityMode,
    studentId: teacherPreviewMode ? "teacher_preview" : String(name || "").trim().replace(/[.#$\/\[\]]/g, "_")
  });
  window.ParloTeacherPreview = Boolean(teacherPreviewMode);

       function addTeacherPreviewToolbar() {
    if (!isVerifiedTeacher || !teacherPreviewMode || !document.body) return;
    const toolbar = document.createElement("aside");
    toolbar.id = "parlo-teacher-preview-toolbar";
    toolbar.setAttribute("aria-label", "Anteprima delle modalità studente");
    const style = document.createElement("style");
    style.textContent = `
      #parlo-teacher-preview-toolbar{position:relative;z-index:1000;display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 auto 14px;padding:10px 14px;width:min(100% - 24px,1000px);border:1px solid #b9d6ef;border-radius:12px;background:#eef7ff;color:#214d70;font:600 14px/1.4 system-ui,sans-serif}
      #parlo-teacher-preview-toolbar strong{margin-right:auto}
      #parlo-teacher-preview-toolbar button{min-height:36px;padding:6px 11px;border:1px solid #9bbbd6;border-radius:8px;background:#fff;color:#214d70;font:inherit;cursor:pointer}
      #parlo-teacher-preview-toolbar button:hover{background:#dceeff}
    `;
    document.head.appendChild(style);
             const description = document.createElement("strong");
    description.textContent = `👀 Anteprima docente — ${teacherPreviewMode === "distance" ? "modalità a distanza" : "autoapprendimento"}. Le risposte non vengono salvate.`;
     toolbar.appendChild(description);

             const exitButton = document.createElement("button");
    exitButton.type = "button";
     exitButton.textContent = "Esci dall’anteprima";
     exitButton.addEventListener("click", () => {
       try { sessionStorage.removeItem(previewStorageKey); } catch (_) {}
       location.reload();
     });
     toolbar.appendChild(exitButton);
    document.body.insertBefore(toolbar, document.body.firstChild);
  }
  addTeacherPreviewToolbar();


  // Espone sia il nuovo oggetto unificato sia gli alias storici delle singole unità
  window.ParloSession = sessionData;
  window.parloUnit0Session = sessionData;
  window.parloUnit1Session = sessionData;
  window.parloUnit2Session = sessionData;
  window.parloUnit3Session = sessionData;

  if (group !== "sconosciuto") params.set("gruppo", group);
  else params.delete("gruppo");

  if (isTeacher) params.delete("nome");
  else if (name) params.set("nome", name);
  else params.delete("nome");

  if (params.toString() !== new URLSearchParams(window.location.search).toString()) {
    const query = params.toString();
    history.replaceState(history.state, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash}`);
  }

  if (name && !isTeacher) {
    try { localStorage.setItem("parlo_student_name", name); } catch (_) {}
  }

  // Isola automaticamente qualsiasi percorso "esercizi/unita<N>-..." nel gruppo corrente
  if (window.firebase && typeof firebase.database === "function") {
    const originalDatabase = firebase.database.bind(firebase);
    const scopedDatabase = function (...args) {
      const database = originalDatabase(...args);
      if (!database.__parloScoped) {
        const originalRef = database.ref.bind(database);
        database.ref = path => {
          if (typeof path === "string" && /^esercizi\/unita\d+-/i.test(path)) {
            path = `esercizi/gruppi/${safeGroup}/${path.slice("esercizi/".length)}`;
          }
          return originalRef(path);
        };
        database.__parloScoped = true;
      }
      return database;
    };
    // Preserva proprietà statiche dell'SDK (incluso firebase.database.ServerValue)
    Object.assign(scopedDatabase, firebase.database);
    firebase.database = scopedDatabase;
  }

  const navigation = document.querySelector(".top-menu, .top-exercises");
  if (navigation) {
    if (!navigation.querySelector("#home-link, .home-link")) {
      const homeLink = document.createElement("a");
      homeLink.href = "../index.html";
      homeLink.className = "home-link";
      homeLink.setAttribute("aria-label", "Torna alla pagina iniziale");
      homeLink.title = "Home";
      homeLink.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" width="19" height="19"><path fill="currentColor" d="M3 10.8 12 3l9 7.8v9.7a.5.5 0 0 1-.5.5H15v-6H9v6H3.5a.5.5 0 0 1-.5-.5z"/></svg>';
      navigation.prepend(homeLink);
    }

    let badge = document.getElementById("user-badge");
    if (!badge && navigation.classList.contains("top-menu")) {
      badge = document.createElement("span");
      badge.id = "user-badge";
      navigation.insertBefore(badge, navigation.children[1] || null);
    }
    if (badge) {
      badge.textContent = group === "sconosciuto"
        ? "Accedi dalla pagina iniziale per associare l’attività al gruppo."
        : `${isTeacher ? "👩‍🏫" : "👤"} ${group}${name ? ` · ${name}` : ""}`;
      badge.setAttribute("aria-live", "polite");
      Object.assign(badge.style, { color: "#bd694d", fontSize: ".85rem", fontWeight: "700" });
    }
  }

    if (!document.querySelector('script[src*="classroom-notes.js"]')) {
        const notesScript = document.createElement("script");
    notesScript.src = "../classroom-notes.js?v=5";
    document.body.appendChild(notesScript);
  }

  if (isTeacher && activityMode === "distance") {
    try {
      window.ParloReviewStudentId = sessionStorage.getItem(`parlo_review_student_${safeGroup}`) || "";
    } catch (_) {
      window.ParloReviewStudentId = "";
    }
  }

  if (activityMode === "distance" && !document.querySelector('script[src*="distance-review.js"]')) {
    const reviewScript = document.createElement("script");
    reviewScript.src = "../shared/distance-review.js?v=10";
    document.body.appendChild(reviewScript);
  }
})();