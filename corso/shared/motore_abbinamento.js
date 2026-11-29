/* Motore condiviso per abbinamenti a tasselli, con modalità online, distanza e auto. */
(() => {
  "use strict";

  const BOARD_SLOT = "matching_board";

  function init(config = {}) {
    const contexts = Array.isArray(config.contexts) ? config.contexts : [];
    if (!contexts.length) throw new Error("ParloAbbinamento.init richiede almeno un contesto.");

    const session = window.ParloSession || {};
    const activityMode = ["distance", "individual"].includes(session.activityMode) ? session.activityMode : "online";
    const isTeacher = Boolean(session.isTeacher);
    const isPreview = window.ParloTeacherPreview === true;
    const localMode = activityMode === "individual" || isPreview;
    const onlineMode = activityMode === "online" && !isPreview;
    const exercise = String(config.exercise || "abbinamento").replace(/[.#$\/\[\]]/g, "_");
    const safeGroup = session.safeGroup || "sconosciuto";
    const bank = document.getElementById("tile-bank");
    const board = document.getElementById("matching-contexts");
    const banner = document.getElementById("connection-banner");
    const turnPanel = document.getElementById("turn-panel");
    const turnSelect = document.getElementById("assign-turn");
    const turnBadge = document.getElementById("turn-badge");
    const help = document.getElementById("matching-help");
    const checkButton = document.getElementById("check-matches");
    const feedback = document.getElementById("matching-feedback");
    if (!bank || !board || !turnBadge || !checkButton) {
      throw new Error("Mancano i contenitori dell’esercizio di abbinamento.");
    }

    const tiles = contexts.flatMap((context, contextIndex) => context.actions.map((text, actionIndex) => ({
      id: `${contextIndex}_${actionIndex}`,
      text,
      target: `${context.id}_${actionIndex}`
    })));
    const correctBySlot = Object.fromEntries(tiles.map(tile => [tile.target, tile.id]));
    const slotList = contexts.flatMap(context => context.actions.map((_, index) => ({
      id: `${context.id}_${index}`,
      label: `${context.text} · azione ${index + 1}`
    })));
    const elements = new Map();
    let localPlacements = {};
    let localChecked = false;
    let selectedTile = "";
    let dirty = false;
    let sync = null;

    function showBanner(text) {
      if (!banner) return;
      banner.hidden = !text;
      banner.textContent = text || "";
    }

    function shuffle(source) {
      const result = source.slice();
      let seed = 80808;
      for (let i = result.length - 1; i > 0; i -= 1) {
        seed = (seed * 48271) % 2147483647;
        const j = seed % (i + 1);
        [result[i], result[j]] = [result[j], result[i]];
      }
      return result;
    }

    function currentPlacements() {
      if (onlineMode && sync) return sync.read("placements", BOARD_SLOT) || {};
      if (activityMode === "distance" && isTeacher && sync) {
        return sync.read("submission", BOARD_SLOT)?.placements || {};
      }
      return localPlacements;
    }

    function isVerified() {
      if (onlineMode) return false;
      if (activityMode === "distance" && isTeacher && sync) return Boolean(sync.read("checked", BOARD_SLOT));
      return localChecked;
    }

    function canEdit() {
      if (localMode) return true;
      return Boolean(sync?.canWrite(BOARD_SLOT));
    }

    function activeAssignment() {
      return sync?.assignmentFor(BOARD_SLOT) || null;
    }

    function occupiedTile(tileId, placements) {
      return Object.values(placements).includes(tileId);
    }

    function removeTile(placements, tileId) {
      Object.keys(placements).forEach(slot => {
        if (placements[slot] === tileId) delete placements[slot];
      });
    }

    function persistOnline(placements) {
      if (!sync || !sync.canWrite(BOARD_SLOT)) return;
      sync.write("placements", placements, BOARD_SLOT).catch(error => {
        showBanner(`⚠️ Salvataggio non riuscito: ${error?.message || "controlla la connessione"}`);
      });
    }

    function moveTile(tileId, slotId) {
      if (!canEdit()) return;
      const placements = { ...currentPlacements() };
      const existing = placements[slotId];
      if (existing === tileId) {
        delete placements[slotId];
      } else {
        removeTile(placements, tileId);
        if (existing) delete placements[slotId];
        placements[slotId] = tileId;
      }
      selectedTile = "";
      dirty = true;
      localChecked = false;
      if (onlineMode) persistOnline(placements);
      else localPlacements = placements;
      feedback.textContent = "";
      render();
    }

    function returnFromSlot(slotId) {
      if (!canEdit()) return;
      const placements = { ...currentPlacements() };
      if (!placements[slotId]) return;
      delete placements[slotId];
      selectedTile = "";
      dirty = true;
      localChecked = false;
      if (onlineMode) persistOnline(placements);
      else localPlacements = placements;
      feedback.textContent = "";
      render();
    }

    function beginDrag(event, tileId) {
      if (!canEdit()) {
        event.preventDefault();
        return;
      }
      event.dataTransfer.setData("text/plain", tileId);
      event.dataTransfer.effectAllowed = "move";
    }

    function makeDropTarget(element, onDrop) {
      element.addEventListener("dragover", event => {
        if (!canEdit()) return;
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        element.classList.add("drop-ready");
      });
      element.addEventListener("dragleave", () => element.classList.remove("drop-ready"));
      element.addEventListener("drop", event => {
        event.preventDefault();
        element.classList.remove("drop-ready");
        if (!canEdit()) return;
        const tileId = event.dataTransfer.getData("text/plain");
        if (tiles.some(tile => tile.id === tileId)) onDrop(tileId);
      });
    }

    function render() {
      const placements = currentPlacements();
      const verified = isVerified();
      const editable = canEdit();
      const placed = new Set(Object.values(placements));

      bank.replaceChildren();
      shuffle(tiles).forEach(tile => {
        if (placed.has(tile.id)) return;
        const button = document.createElement("button");
        button.type = "button";
        button.className = "matching-tile";
        button.textContent = tile.text;
        button.draggable = editable;
        button.disabled = !editable;
        button.setAttribute("aria-pressed", String(selectedTile === tile.id));
        button.setAttribute("aria-label", `${tile.text}${editable ? ", seleziona o trascina" : ", non è il tuo turno"}`);
        button.classList.toggle("is-selected", selectedTile === tile.id);
        button.addEventListener("click", () => {
          if (!canEdit()) return;
          selectedTile = selectedTile === tile.id ? "" : tile.id;
          help.textContent = selectedTile ? `Hai selezionato «${tile.text}»: scegli uno slot vuoto.` : "Seleziona un tassello e poi uno slot, oppure trascinalo.";
          render();
        });
        button.addEventListener("dragstart", event => beginDrag(event, tile.id));
        bank.appendChild(button);
      });
      makeDropTarget(bank, tileId => {
        const placementsNow = { ...currentPlacements() };
        removeTile(placementsNow, tileId);
        dirty = true;
        localChecked = false;
        if (onlineMode) persistOnline(placementsNow);
        else localPlacements = placementsNow;
        render();
      });

      board.replaceChildren();
      contexts.forEach((context, contextIndex) => {
        const card = document.createElement("article");
        card.className = "section-box matching-context";
        const heading = document.createElement("h2");
        heading.className = "section-title matching-context-title";
        const number = document.createElement("span");
        number.className = "number";
        number.textContent = String(contextIndex + 1);
        const title = document.createElement("span");
        title.textContent = context.text;
        heading.append(number, title);
        card.appendChild(heading);

        const slots = document.createElement("div");
        slots.className = "matching-slots";
        context.actions.forEach((_, slotIndex) => {
          const slotId = `${context.id}_${slotIndex}`;
          const tileId = placements[slotId] || "";
          const tile = tiles.find(item => item.id === tileId);
          const slot = document.createElement("button");
          slot.type = "button";
          slot.className = "matching-slot";
          slot.textContent = tile?.text || "＋ Scegli o trascina qui un’azione";
          slot.disabled = !editable;
          slot.setAttribute("aria-label", tile
            ? `${context.text}: ${tile.text}. Clicca per rimettere il tassello nella banca.`
            : `${context.text}: slot vuoto, clicca per inserire il tassello selezionato.`);
          slot.classList.toggle("is-filled", Boolean(tile));
          if (verified) {
            const correct = tileId === correctBySlot[slotId];
            slot.classList.add(correct ? "is-correct" : "is-incorrect");
          }
          slot.addEventListener("click", () => {
            if (!canEdit()) return;
            if (tile) {
              returnFromSlot(slotId);
            } else if (selectedTile) {
              moveTile(selectedTile, slotId);
            }
          });
          makeDropTarget(slot, droppedId => moveTile(droppedId, slotId));
          slots.appendChild(slot);
        });
        card.appendChild(slots);

        const explanation = document.createElement("p");
        explanation.className = "matching-explanation";
        explanation.lang = "ru";
        explanation.hidden = !verified || onlineMode;
        explanation.textContent = context.explanation;
        card.appendChild(explanation);
        board.appendChild(card);
      });

      const assignment = activeAssignment();
      const canUse = editable;
      turnBadge.textContent = onlineMode
        ? `✍️ Turno di: ${assignment ? assignment.name : "nessuno assegnato"}`
        : isPreview ? "👀 Anteprima · modalità auto" : "✍️ Esercizio individuale";
      turnBadge.classList.toggle("is-active", canUse);
      turnBadge.classList.toggle("is-waiting", !canUse);
      turnPanel.hidden = !isTeacher || !onlineMode;
      checkButton.hidden = onlineMode;
      checkButton.disabled = !canUse;
      checkButton.textContent = activityMode === "distance" && !isTeacher
        ? "Invia e verifica / Отправить и проверить"
        : "Verifica e vedi la spiegazione / Проверить и посмотреть объяснение";
      if (onlineMode && !canUse) {
        help.textContent = assignment ? `In attesa del turno di ${assignment.name}. Puoi seguire gli abbinamenti in diretta.` : "L’insegnante deve assegnare il turno prima di iniziare.";
      } else if (onlineMode) {
        help.textContent = "È il tuo turno: seleziona un tassello e uno slot, oppure trascina il tassello.";
      }
    }

    checkButton.addEventListener("click", async () => {
      if (!canEdit()) return;
      const placements = { ...currentPlacements() };
      localPlacements = placements;
      localChecked = true;
      feedback.className = "matching-feedback";
      const correctCount = slotList.filter(slot => placements[slot.id] === correctBySlot[slot.id]).length;
      feedback.textContent = `Abbinamenti corretti: ${correctCount} di ${slotList.length}.`;
      if (activityMode === "distance" && !isTeacher && sync) {
        checkButton.disabled = true;
        try {
          await sync.write("submission", {
            placements,
            correctCount,
            total: slotList.length,
            timestamp: window.firebase?.database?.ServerValue?.TIMESTAMP || Date.now()
          }, BOARD_SLOT);
          await sync.write("checked", true, BOARD_SLOT);
          feedback.textContent = `✓ Inviato e verificato: ${correctCount} di ${slotList.length} abbinamenti corretti.`;
          feedback.classList.add("success");
        } catch (error) {
          feedback.textContent = `⚠️ Invio non riuscito: ${error?.message || "riprova"}`;
          feedback.classList.add("error");
        } finally {
          checkButton.disabled = !canEdit();
        }
      } else {
        feedback.classList.add(correctCount === slotList.length ? "success" : "error");
      }
      render();
    });

    if (isPreview) {
      showBanner("👀 Anteprima docente: le risposte non vengono salvate.");
    } else if (!localMode) {
      const database = window.ParloModes?.initFirebase();
      if (!database) {
        showBanner("⚠️ Connessione al database non disponibile: verifica la rete o ricarica la pagina.");
      } else {
        if (onlineMode) {
          database.ref(".info/connected").on("value", snapshot => {
            showBanner(snapshot.val() === false ? "⚠️ Connessione a Firebase interrotta: i salvataggi potrebbero non riuscire." : "");
          });
        }
        sync = window.ParloModes.createSync({
          mode: "multi-turn",
          ref: database.ref(`esercizi/gruppi/${safeGroup}/${exercise}`),
          database,
          session,
          slots: [{ id: BOARD_SLOT, label: "Scheda di abbinamento" }],
          realtime: onlineMode,
          trackPresence: onlineMode,
          onChange: () => {
            if (activityMode === "distance" && !isTeacher && !dirty) {
              const submission = sync?.read("submission", BOARD_SLOT);
              if (submission?.placements) {
                localPlacements = submission.placements;
                localChecked = Boolean(sync.read("checked", BOARD_SLOT));
              }
            }
            render();
          },
          onError: error => showBanner(`⚠️ Errore di sincronizzazione: ${error?.message || "controlla la connessione"}`)
        });
        if (isTeacher && onlineMode) {
          sync.bindAssignmentSelect(turnSelect, BOARD_SLOT);
          window.ParloModes.loadGroupRoster(database, safeGroup, Number(config.unitNumber || 8), roster => sync.setRoster(roster));
        }
      }
    }

    render();
    return { render, getSync: () => sync };
  }

  window.ParloAbbinamento = Object.freeze({ init });
})();
