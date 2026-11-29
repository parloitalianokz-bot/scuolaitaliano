(() => {
  "use strict";

  const form = document.getElementById("day-form");
  const submitButton = document.getElementById("submit-day");
  const showModelsButton = document.getElementById("show-models");
  const status = document.getElementById("form-status");
  const banner = document.getElementById("connection-banner");
  const modelsSection = document.getElementById("models-section");
  const modelsContent = document.getElementById("models-content");
  const classSection = document.getElementById("class-section");
  const classList = document.getElementById("class-contributions");
  const classEmpty = document.getElementById("class-empty");
  const session = window.ParloSession || {};
  const params = new URLSearchParams(location.search);
  const requestedMode = params.get("mode");
  const modeAliases = { online: "online", distanza: "distance", distance: "distance", auto: "individual", individual: "individual" };
  const activityMode = modeAliases[requestedMode] || session.activityMode || "online";
  const isTeacher = Boolean(session.isTeacher);
  const isPreview = Boolean(window.ParloTeacherPreview);
  const profileData = [
    {
      name: "Alikhan",
      description: "Studente universitario · Giornata reale",
      rows: [
        ["07:45", "Mi sveglio, mi lavo la faccia e mi preparo per l’università."],
        ["08:30", "Prendo l’autobus e vado a lezione."],
        ["13:00", "Pranzo alla mensa dell’università con i miei compagni di corso."],
        ["17:00", "Torno a casa, mi riposo un po’ e studio."],
        ["21:00", "Ceno con la mia famiglia e mi rilasso guardando un film."],
        ["23:30", "Mi lavo i denti e mi addormento."]
      ]
    },
    {
      name: "Elena",
      description: "Impiegata · Giornata ideale",
      rows: [
        ["09:00", "Mi sveglio con calma senza sveglia e mi faccio una lunga doccia calda."],
        ["10:30", "Vado in un bar in centro e faccio colazione con cappuccino e cornetto."],
        ["13:30", "Pranzo in un bel ristorante con le mie amiche."],
        ["16:00", "Faccio una passeggiata al parco e mi prendo un gelato."],
        ["20:00", "Torno a casa, leggo un libro e ascolto musica."],
        ["23:00", "Mi metto a letto e mi addormento felice."]
      ]
    }
  ];
  let db = null;
  let nextEventId = 6;

  function setStatus(message, state = "") {
    status.textContent = message;
    status.dataset.state = state;
  }

  function getRows() {
    return Array.from(form.querySelectorAll(".schedule-row:not(.example-row)"), row => ({
      band: row.dataset.band,
      time: row.querySelector('input[type="time"]').value,
      action: row.querySelector('input[type="text"]').value.trim()
    }));
  }

  function addEventRow(group) {
    const original = group.querySelector(".schedule-row");
    const row = original.cloneNode(true);
    const eventId = nextEventId++;
    row.dataset.band = group.dataset.band;
    row.querySelectorAll("input").forEach((input, index) => {
      const id = `${index === 0 ? "time" : "action"}-${eventId}`;
      input.id = id;
      input.name = id;
      input.value = "";
      input.removeAttribute("aria-invalid");
      if (index === 0) input.setAttribute("aria-label", `Ora, ${group.dataset.band.toLowerCase()}`);
    });
    row.querySelectorAll("label[for]").forEach(label => {
      label.htmlFor = label.htmlFor.startsWith("time-") ? `time-${eventId}` : `action-${eventId}`;
    });
    group.insertBefore(row, group.querySelector(".add-event-button"));
    row.querySelector('input[type="time"]').focus();
    updateSubmitState();
  }

  function updateSubmitState() {
    const complete = getRows().every(row => row.time && row.action);
    submitButton.disabled = !complete || activityMode === "individual" || isTeacher || isPreview;
    if (!complete) setStatus("Completa tutti gli orari e le azioni per inviare.");
    else if (activityMode === "individual") setStatus("Apri gli esempi modello per confrontare la tua giornata.");
    else if (isTeacher || isPreview) setStatus("Anteprima: i dati non verranno inviati.");
    else setStatus("La tabella è completa: puoi inviarla.");
  }

  function makeProfileCard(profile) {
    const article = document.createElement("article");
    article.className = "model-card";
    const heading = document.createElement("h3");
    heading.textContent = `Profilo — ${profile.name}`;
    const description = document.createElement("p");
    description.textContent = profile.description;
    const list = document.createElement("ol");
    profile.rows.forEach(([time, action]) => {
      const item = document.createElement("li");
      item.textContent = `${time} — ${action}`;
      list.appendChild(item);
    });
    article.append(heading, description, list);
    return article;
  }

  function showModels() {
    modelsContent.replaceChildren(...profileData.map(makeProfileCard));
    modelsSection.hidden = false;
    modelsSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function formatDate(timestamp) {
    const date = new Date(Number(timestamp));
    return Number.isNaN(date.getTime()) ? "" : new Intl.DateTimeFormat("it-IT", { dateStyle: "short", timeStyle: "short" }).format(date);
  }

  function renderContributions(items) {
    const sorted = [...items].sort((a, b) => (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0));
    classList.replaceChildren();
    classEmpty.hidden = sorted.length > 0;
    sorted.forEach(item => {
      const article = document.createElement("article");
      article.className = "contribution-item";
      const heading = document.createElement("h3");
      heading.textContent = item.author || "Partecipante";
      const meta = document.createElement("div");
      meta.className = "contribution-meta";
      const dayType = document.createElement("span");
      dayType.textContent = item.dayType === "ideale" ? "Giornata ideale" : "Giornata reale";
      const date = document.createElement("time");
      date.textContent = formatDate(item.timestamp);
      meta.append(dayType, date);
      article.append(heading, meta);
      const rows = Array.isArray(item.rows) ? item.rows : [];
      rows.forEach(row => {
        const line = document.createElement("div");
        line.className = "contribution-row";
        const time = document.createElement("strong");
        time.textContent = row.time || "—";
        const action = document.createElement("span");
        action.textContent = row.band ? `${row.band} — ${row.action || ""}` : row.action || "";
        line.append(time, action);
        article.appendChild(line);
      });
      classList.appendChild(article);
    });
  }

  function showBanner(message) {
    banner.textContent = message;
    banner.hidden = !message;
  }

  function showMode() {
    if (activityMode === "individual") {
      submitButton.hidden = true;
      showModelsButton.hidden = false;
      classSection.hidden = true;
      showModelsButton.addEventListener("click", showModels);
      setStatus("Completa la tabella e consulta i due esempi modello.");
      return;
    }
    if (activityMode === "distance") {
      submitButton.textContent = "Invia all’insegnante e vedi esempi / Отправить преподавателю и посмотреть примеры";
      showModelsButton.hidden = true;
      classSection.hidden = true;
      return;
    }
    submitButton.textContent = "Invia la tua giornata / Отправить свой день";
    showModelsButton.hidden = true;
  }

  function connectFirebase() {
    if (isPreview || activityMode === "individual") return;
    db = window.ParloModes?.initFirebase?.() || null;
    if (!db) {
      showBanner("⚠️ Connessione al database non disponibile: verifica la rete o ricarica la pagina.");
      return;
    }
    const group = session.safeGroup || String(session.group || "sconosciuto").replace(/[.#$\/\[\]]/g, "_");
    const exerciseRef = db.ref(`esercizi/gruppi/${group}/008_es_h`);
    if (activityMode === "online") {
      exerciseRef.child("contributions").on("value", snapshot => {
        const data = snapshot.val() || {};
        renderContributions(Object.values(data));
      }, error => showBanner(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`));
      db.ref(".info/connected").on("value", snapshot => {
        showBanner(snapshot.val() === false ? "⚠️ Connessione a Firebase interrotta: i salvataggi potrebbero non riuscire." : "");
      });
    } else if (activityMode === "distance" && isTeacher) {
      exerciseRef.child("distanceData/students").on("value", snapshot => {
        const students = snapshot.val() || {};
        const submissions = [];
        Object.entries(students).forEach(([studentId, student]) => {
          Object.values(student?.submissions || {}).forEach(item => submissions.push({ ...item, studentId }));
        });
        renderContributions(submissions);
        classEmpty.textContent = "Non ci sono ancora invii da rivedere.";
      }, error => showBanner(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`));
    }
  }

  form.addEventListener("input", updateSubmitState);
  form.addEventListener("change", updateSubmitState);
  form.querySelector(".schedule").addEventListener("click", event => {
    const button = event.target.closest(".add-event-button");
    if (button) addEventRow(button.closest(".schedule-band-group"));
  });
  form.addEventListener("submit", async event => {
    event.preventDefault();
    updateSubmitState();
    if (!form.reportValidity() || submitButton.disabled) return;
    if (!db) {
      setStatus("Invio non disponibile: controlla la connessione.", "error");
      return;
    }
    const rows = getRows();
    const dayType = form.querySelector('input[name="day-type"]:checked')?.value || "reale";
    const submission = {
      author: String(session.name || "Studente").trim(),
      studentId: String(session.studentId || session.name || "studente").trim().replace(/[.#$\/\[\]]/g, "_"),
      dayType,
      rows,
      timestamp: Date.now()
    };
    submitButton.disabled = true;
    setStatus("Invio in corso…");
    try {
      const group = session.safeGroup || String(session.group || "sconosciuto").replace(/[.#$\/\[\]]/g, "_");
      const exerciseRef = db.ref(`esercizi/gruppi/${group}/008_es_h`);
      if (activityMode === "distance") {
        await exerciseRef.child(`distanceData/students/${submission.studentId}/submissions`).push(submission);
        setStatus("✓ Inviato all’insegnante. Ora puoi consultare gli esempi.", "success");
        showModels();
      } else {
        await exerciseRef.child("contributions").push(submission);
        setStatus("✓ Giornata inviata: ora è visibile alla classe.", "success");
      }
    } catch (error) {
      setStatus(`⚠️ Errore di invio: ${error?.message || "riprova"}`, "error");
      updateSubmitState();
    }
  });

  showMode();
  connectFirebase();
  updateSubmitState();
})();
