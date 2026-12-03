(() => {
  "use strict";

  const DEFAULT_OPTIONS = [
    { value: "vero", label: "Vero" },
    { value: "falso", label: "Falso" },
    { value: "non_si_dice", label: "Non detto" }
  ];

  function optionsFor(section, item) {
    return item.options || section.options || DEFAULT_OPTIONS;
  }

  function renderStudent(card, { section, item, current, disabled, onAnswer }) {
    card.classList.add("session-true-false-item");
    const choices = document.createElement("div");
    choices.className = "session-true-false-options";
    choices.setAttribute("role", "radiogroup");
    choices.setAttribute("aria-label", "Scegli una risposta");
    const feedback = document.createElement("p");
    feedback.className = "session-auto-feedback";
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;

    function updateFeedback(answer) {
      const selected = String(answer || "");
      const correct = String(item.answer ?? "");
      const isCorrect = selected !== "" && selected === correct;
      choices.querySelectorAll(".session-true-false-option").forEach((label, index) => {
        const input = label.querySelector("input");
        label.classList.toggle("is-selected", input.checked);
        label.classList.toggle("is-correct", input.checked && isCorrect);
        label.classList.toggle("is-incorrect", input.checked && !isCorrect);
      });
      feedback.hidden = selected === "";
      feedback.classList.toggle("is-correct", isCorrect);
      feedback.classList.toggle("is-incorrect", !isCorrect);
             if (selected !== "") {
         const russianMessage = isCorrect
           ? "Верно!"
           : `Попробуй ещё раз. Подсказка: ${item.hintRu || "Внимательно перечитай текст и сравни его с утверждением."}`;
         const italianMessage = isCorrect
           ? "Esatto!"
           : `Riprova. Indizio: ${item.hintIt || "Rileggi attentamente il testo e confrontalo con l’affermazione."}`;
         feedback.textContent = `🇷🇺 ${russianMessage}\n🇮🇹 ${italianMessage}`;
       }
    }

    optionsFor(section, item).forEach((option, index) => {
      const value = String(option.value ?? index);
      const label = document.createElement("label");
      label.className = "session-true-false-option";
      const input = document.createElement("input");
      input.type = "radio";
      input.name = `${section.id}-${item.id}`;
      input.value = value;
      input.checked = String(current) === value;
      input.disabled = disabled;
      input.addEventListener("change", () => {
        updateFeedback(value);
        onAnswer(value);
      });
      label.append(input, document.createTextNode(option.label ?? option));
      choices.appendChild(label);
    });

    card.append(choices, feedback);
    if (current !== "") updateFeedback(current);
  }

  function formatAnswer(section, item, answer) {
    const selected = optionsFor(section, item).find((option, index) =>
      String(option.value ?? index) === String(answer)
    );
    return selected?.label ?? answer;
  }

  window.CompitiVeroFalsoND = Object.freeze({ renderStudent, formatAnswer });
})();
