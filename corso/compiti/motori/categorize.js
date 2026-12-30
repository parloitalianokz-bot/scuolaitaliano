(() => {
  "use strict";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function savedCategory(answers, sectionId, itemId) {
    return answers?.[sectionId]?.[itemId]?.answer || "";
  }

  function renderStudent(container, { section, answers, disabled, onAnswer }) {
    const items = section.items || [];
    const categories = section.categories || [];
    const placements = Object.fromEntries(items.map(item => [
      item.id,
      savedCategory(answers, section.id, item.id)
    ]));
    let selectedId = "";
    let verified = false;

    const activity = element("div", "session-categorize");
    const bank = element("section", "session-categorize-bank");
    bank.appendChild(element("h3", "session-categorize-heading", section.bankTitle || "Parole ed espressioni"));
    const bankWords = element("div", "session-categorize-words");
    bank.appendChild(bankWords);
    activity.appendChild(bank);

    const columns = element("div", "session-categorize-columns");
    const categoryViews = new Map();
    categories.forEach(category => {
      const column = element("section", "session-categorize-column");
      column.dataset.category = category.id;
      const heading = element("h3", "session-categorize-heading");
      const headingButton = element("button", "session-categorize-heading-button", category.label);
      headingButton.type = "button";
      headingButton.title = "Clicca per assegnare qui la frase selezionata";
      heading.appendChild(headingButton);
      column.appendChild(heading);
      const words = element("div", "session-categorize-words");
      column.addEventListener("click", event => {
        if (disabled || !selectedId || event.target.closest(".session-categorize-word")) return;
        place(selectedId, category.id);
      });
      column.addEventListener("dragover", event => {
        if (!disabled) event.preventDefault();
      });
      column.addEventListener("drop", event => {
        event.preventDefault();
        const itemId = event.dataTransfer?.getData("text/plain");
        if (itemId && !disabled) place(itemId, category.id);
      });
      column.appendChild(words);
      columns.appendChild(column);
      categoryViews.set(category.id, words);
    });
    activity.appendChild(columns);

    const actions = element("div", "session-categorize-actions");
    const verify = element("button", "session-categorize-verify", "Verifica / Проверить");
    verify.type = "button";
    verify.disabled = disabled;
    const feedback = element("p", "session-auto-feedback session-categorize-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;
    actions.append(verify, feedback);
    activity.appendChild(actions);

    function place(itemId, categoryId) {
      if (!items.some(item => item.id === itemId) || !categories.some(category => category.id === categoryId)) return;
      placements[itemId] = categoryId;
      selectedId = "";
      verified = false;
      feedback.hidden = true;
      renderWords();
      onAnswer(itemId, categoryId);
    }

    function renderWords() {
      bankWords.replaceChildren();
      categoryViews.forEach(words => words.replaceChildren());
      [...items].sort((a, b) => {
        const aInBank = !placements[a.id];
        const bInBank = !placements[b.id];
        if (aInBank !== bInBank) return aInBank ? -1 : 1;
        return aInBank
          ? a.prompt.localeCompare(b.prompt, "it", { sensitivity: "base" })
          : items.indexOf(a) - items.indexOf(b);
      }).forEach(item => {
        const categoryId = placements[item.id];
        const word = element("button", `session-categorize-word${selectedId === item.id ? " is-selected" : ""}`, item.prompt);
        word.type = "button";
        word.disabled = disabled;
        word.draggable = !disabled;
        word.setAttribute("aria-pressed", String(selectedId === item.id));
        word.addEventListener("click", () => {
          if (categoryId) {
            placements[item.id] = "";
            selectedId = item.id;
            verified = false;
            feedback.hidden = true;
            onAnswer(item.id, "");
            renderWords();
            return;
          }
          selectedId = selectedId === item.id ? "" : item.id;
          renderWords();
        });
        word.addEventListener("dragstart", event => {
          event.dataTransfer?.setData("text/plain", item.id);
        });
        if (verified && categoryId) {
          word.classList.add(categoryId === item.answer ? "is-correct" : "is-incorrect");
        }
        (categoryId ? categoryViews.get(categoryId) : bankWords).appendChild(word);
      });
    }

    verify.addEventListener("click", () => {
      verified = true;
      const correctCount = items.filter(item => placements[item.id] === item.answer).length;
      feedback.className = `session-auto-feedback session-categorize-feedback ${correctCount === items.length ? "is-correct" : "is-incorrect"}`;
      feedback.textContent = correctCount === items.length
        ? "✓ Tutte le parole sono nelle colonne giuste! / Все слова распределены правильно!"
        : `${correctCount} di ${items.length} corrette. Rivedi le parole evidenziate. / Правильно: ${correctCount} из ${items.length}. Проверьте выделенные слова.`;
      feedback.hidden = false;
      renderWords();
    });

    renderWords();
    container.appendChild(activity);
  }

  function renderTeacher(container, { section, answers }) {
    const categories = section.categories || [];
    const items = section.items || [];
    const list = element("div", "session-categorize-teacher");
    categories.forEach(category => {
      const group = element("section", "session-categorize-column");
      group.appendChild(element("h3", "session-categorize-heading", category.label));
      const words = items.filter(item => savedCategory(answers, section.id, item.id) === category.id);
      group.appendChild(element("p", "", words.map(item => item.prompt).join(" · ") || "Nessuna parola"));
      list.appendChild(group);
    });
    const unassigned = items.filter(item => !savedCategory(answers, section.id, item.id));
    if (unassigned.length) {
      const group = element("section", "session-categorize-column");
      group.appendChild(element("h3", "session-categorize-heading", "Non classificate"));
      group.appendChild(element("p", "", unassigned.map(item => item.prompt).join(" · ")));
      list.appendChild(group);
    }
    container.appendChild(list);
  }

  window.CompitiCategorize = { renderStudent, renderTeacher };
})();
