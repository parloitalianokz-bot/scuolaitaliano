(() => {
  "use strict";

  const stylesheetId = "compiti-cloze-styles";
  if (!document.getElementById(stylesheetId)) {
    const stylesheet = document.createElement("link");
    stylesheet.id = stylesheetId;
    stylesheet.rel = "stylesheet";
    stylesheet.href = new URL("cloze.css", document.currentScript.src).href;
    document.head.appendChild(stylesheet);
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderStudent(card, { section, item, index, current, disabled, onAnswer, normalize }) {
    card.classList.add("session-cloze-item");
    if (item.context) card.appendChild(element("p", "session-item-context", item.context));
    if (!section.hideItemNumbers) {
      card.appendChild(element("span", "session-cloze-number", `${index + 1}.`));
    }
    if (item.image) {
      const image = document.createElement("img");
      image.className = "session-place-image";
      image.src = item.image;
      image.alt = `Illustrazione: ${item.place || "luogo"}`;
      image.loading = "lazy";
      card.appendChild(image);
    }

    const prompt = String(item.prompt || "");
    const verbHint = prompt.match(/\(([^()]*)\)\s*$/)?.[1]?.trim() || "";
    const sentenceText = verbHint ? prompt.replace(/\s*\([^()]*\)\s*$/, "") : prompt;
    const parts = sentenceText.split("___");
    const sentence = element("p", "session-cloze-sentence");
    const input = document.createElement(item.multiline ? "textarea" : "input");
    if (item.multiline) {
      input.rows = item.rows || 2;
      input.classList.add("multiline-answer");
    } else {
      input.type = "text";
    }
    input.className = "session-gap-input session-cloze-input";
    input.value = current;
    input.placeholder = verbHint;
    input.maxLength = item.maxLength || 80;
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.disabled = disabled;
    input.setAttribute("aria-label", item.prompt || `Risposta ${index + 1}`);

    sentence.appendChild(document.createTextNode(parts[0] || ""));
    if (!item.multiline) sentence.appendChild(input);
    sentence.appendChild(document.createTextNode(parts.slice(1).join("___")));
    card.appendChild(sentence);
    if (item.multiline) card.appendChild(input);

    const feedback = element("p", "session-auto-feedback session-cloze-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;
    card.appendChild(feedback);

    const compare = typeof normalize === "function"
      ? normalize
      : value => String(value || "").trim().toLocaleLowerCase("it").replace(/\s+/g, " ");

    const check = () => {
      const value = input.value.trim();
      if (!value) {
        input.classList.remove("is-correct", "is-incorrect");
        card.classList.remove("is-correct", "is-incorrect");
        feedback.hidden = true;
        return;
      }

      const accepted = (item.answers || [item.answer]).filter(Boolean).map(compare);
      const correct = accepted.includes(compare(value));
      input.classList.toggle("is-correct", correct);
      input.classList.toggle("is-incorrect", !correct);
      card.classList.toggle("is-correct", correct);
      card.classList.toggle("is-incorrect", !correct);
      feedback.classList.toggle("is-correct", correct);
      feedback.classList.toggle("is-incorrect", !correct);
      feedback.hidden = correct;

      if (!correct) {
        const hints = [
          item.hintIt && ` ${item.hintIt}`,
          item.hintRu && ` ${item.hintRu}`
        ].filter(Boolean);
        feedback.textContent = `✗ Risposta sbagliata, riprova. / Неправильный ответ, попробуй ещё раз.${hints.length ? `\n${hints.join("\n")}` : ""}`;
      }
    };

    input.addEventListener("input", () => {
      input.classList.remove("is-correct", "is-incorrect");
      card.classList.remove("is-correct", "is-incorrect");
      feedback.classList.remove("is-correct", "is-incorrect");
      feedback.hidden = true;
      onAnswer(input.value.trim());
    });
    input.addEventListener("blur", () => {
      check();
      onAnswer(input.value.trim(), true);
    });
  }

  window.CompitiCloze = Object.freeze({ renderStudent });
})();
