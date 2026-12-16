/* Motore riutilizzabile per ordinare elementi in un banco e in una o più zone. */
(() => {
  "use strict";

  function init(config = {}) {
    const bank = config.bank;
    const zones = Array.isArray(config.zones) ? config.zones : [];
    const items = Array.isArray(config.items) ? config.items : [];
    const checkButton = config.checkButton;
    const resetButton = config.resetButton;
    const feedback = config.feedback;
    const createItem = config.createItem;

    if (!bank || !zones.length || !checkButton || !resetButton || !feedback || typeof createItem !== "function") {
      throw new Error("ParloSortDragDrop.init: configurazione incompleta.");
    }

    const itemById = new Map();
    items.forEach(item => {
      const id = String(config.getId ? config.getId(item) : item.id ?? item.word ?? "");
      if (!id || itemById.has(id)) throw new Error("Gli elementi ordinabili devono avere identificatori univoci.");
      itemById.set(id, item);
    });

    let selectedElement = null;

    function clearFeedback() {
      bank.querySelectorAll("[data-sort-id]").forEach(element => {
        element.classList.remove("is-correct", "is-wrong");
      });
      zones.forEach(zone => zone.querySelectorAll("[data-sort-id]").forEach(element => {
        element.classList.remove("is-correct", "is-wrong");
      }));
      feedback.textContent = "";
    }

    function select(element) {
      if (selectedElement === element) {
        element.classList.remove("selected");
        selectedElement = null;
        return;
      }
      if (selectedElement) selectedElement.classList.remove("selected");
      selectedElement = element;
      element.classList.add("selected");
    }

    function move(element, destination) {
      if (!element || !destination) return;
      clearFeedback();
      destination.appendChild(element);
      element.classList.remove("selected");
      if (selectedElement === element) selectedElement = null;
    }

    function getElement(id) {
      return [...bank.querySelectorAll("[data-sort-id]"), ...zones.flatMap(zone => [...zone.querySelectorAll("[data-sort-id]")])]
        .find(element => element.dataset.sortId === id) || null;
    }

    function reset() {
      bank.replaceChildren();
      zones.forEach(zone => zone.replaceChildren());
      selectedElement = null;
      feedback.textContent = "";

      items.forEach(item => {
        const id = String(config.getId ? config.getId(item) : item.id ?? item.word);
        const element = createItem(item);
        if (!(element instanceof HTMLElement)) throw new Error("createItem deve restituire un elemento HTML.");
        element.dataset.sortId = id;
        element.draggable = true;
        if (!element.hasAttribute("tabindex")) element.tabIndex = 0;
        if (!element.hasAttribute("role")) element.setAttribute("role", "button");
        element.addEventListener("click", event => {
          if (event.target.closest("button, a, input, select, textarea")) return;
          event.stopPropagation();
          if (zones.includes(element.parentElement)) move(element, bank);
          else select(element);
        });
        element.addEventListener("keydown", event => {
          if (event.key !== "Enter" && event.key !== " ") return;
          event.preventDefault();
          if (zones.includes(element.parentElement)) move(element, bank);
          else select(element);
        });
        element.addEventListener("dragstart", event => {
          event.dataTransfer.setData("text/plain", id);
          event.dataTransfer.effectAllowed = "move";
          select(element);
        });
        bank.appendChild(element);
      });
    }

    [bank, ...zones].forEach(container => {
      container.addEventListener("dragover", event => {
        event.preventDefault();
        if (event.dataTransfer) event.dataTransfer.dropEffect = "move";
        container.classList.add("drag-over");
      });
      container.addEventListener("dragleave", event => {
        if (!container.contains(event.relatedTarget)) container.classList.remove("drag-over");
      });
      container.addEventListener("drop", event => {
        event.preventDefault();
        container.classList.remove("drag-over");
        const element = getElement(event.dataTransfer.getData("text/plain"));
        if (element) move(element, container);
      });
      if (container !== bank) {
        container.addEventListener("click", () => {
          if (selectedElement) move(selectedElement, container);
        });
        container.addEventListener("keydown", event => {
          if ((event.key === "Enter" || event.key === " ") && selectedElement) {
            event.preventDefault();
            move(selectedElement, container);
          }
        });
      }
    });

    checkButton.addEventListener("click", () => {
      const placed = zones.flatMap(zone => [...zone.querySelectorAll("[data-sort-id]")]);
      if (!placed.length) {
        feedback.style.color = config.colors?.notice || "#536657";
        feedback.textContent = config.messages?.empty || "Sposta prima gli elementi nelle zone.";
        return;
      }

      let correctCount = 0;
      placed.forEach(element => {
        const item = itemById.get(element.dataset.sortId);
        const expectedZone = String(config.getTarget ? config.getTarget(item) : item.target ?? item.sound);
        const isCorrect = element.parentElement.dataset.zone === expectedZone;
        element.classList.toggle("is-correct", isCorrect);
        element.classList.toggle("is-wrong", !isCorrect);
        if (isCorrect) correctCount += 1;
      });

      const complete = correctCount === items.length;
      feedback.style.color = complete
        ? (config.colors?.success || "#1b5e20")
        : (config.colors?.error || "#8e1c1c");
      const makeMessage = complete ? config.messages?.success : config.messages?.partial;
      feedback.textContent = typeof makeMessage === "function"
        ? makeMessage(correctCount, items.length)
        : (makeMessage || `${correctCount} elementi corretti su ${items.length}.`);
    });

    resetButton.addEventListener("click", reset);
    reset();
    return { reset, check: () => checkButton.click() };
  }

  window.ParloSortDragDrop = Object.freeze({ init });
})();
