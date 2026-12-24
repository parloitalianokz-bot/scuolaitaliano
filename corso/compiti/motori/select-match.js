(() => {
  "use strict";

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function shuffled(items) {
    const result = [...items];
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
    }
    return result;
  }

  function renderStudent(card, { section, item, current, disabled, onAnswer, inlineSlot = null }) {
    const select = document.createElement("select");
    select.className = `session-match-select${inlineSlot ? " is-inline" : ""}`;
    select.disabled = disabled;
    select.setAttribute("aria-label", item.prompt || section.title || "Scegli una risposta");

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "— Scegli la risposta —";
    select.appendChild(placeholder);

    const options = item.options || section.options || [];
    (section.shuffleOptions ? shuffled(options) : options).forEach(option => {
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

    const updateFeedback = () => {
      const value = select.value;
      const correct = value !== "" && value === String(item.answer ?? "");
      select.classList.toggle("is-correct", correct);
      select.classList.toggle("is-incorrect", value !== "" && !correct);

      const colorOnly = section.autoCorrection === "color";
      const correctOnlyFeedback = section.autoCorrection === "color-correct-feedback";
      feedback.hidden = colorOnly || value === "" || (correctOnlyFeedback
        ? !correct
        : section.autoCorrection === "color-feedback" ? !correct : correct);
      if (correct && (section.autoCorrection === "color-feedback" || correctOnlyFeedback)) {
        feedback.className = "session-auto-feedback is-correct";
        feedback.textContent = item.correctFeedback || section.correctFeedback || "✓ Risposta corretta!";
      } else if (!correct && value !== "" && !colorOnly && !correctOnlyFeedback) {
        feedback.className = "session-auto-feedback is-incorrect";
        feedback.textContent = `🇮🇹 ${item.hintIt || "Rileggi la domanda e cerca la risposta corretta."}\n🇷🇺 ${item.hintRu || "Перечитай вопрос и найди правильный ответ."}`;
      }
    };

    select.addEventListener("change", () => {
      updateFeedback();
      onAnswer(select.value);
    });

    if (inlineSlot) {
      inlineSlot.replaceWith(select);
      card.appendChild(feedback);
    } else {
      card.append(select, feedback);
    }
    if (current !== "") updateFeedback();
  }

  window.CompitiSelectMatch = { renderStudent };
})();
