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
    const markers = [...prompt.matchAll(/___(?:\s*\(([^()]*)\))?/g)];
    const parts = [];
    let lastIndex = 0;
    markers.forEach(marker => {
      parts.push(prompt.slice(lastIndex, marker.index));
      parts.push(marker[1]?.trim() || "");
      lastIndex = marker.index + marker[0].length;
    });
    parts.push(prompt.slice(lastIndex));
    const gapDefinitions = item.gaps || markers.map((marker, gapIndex) => ({
      answer: item.answer,
      answers: item.answers,
      placeholder: marker[1]?.trim() || (markers.length === 1 ? prompt.match(/\(([^()]*)\)\s*$/)?.[1]?.trim() : ""),
      maxLength: item.maxLength,
      id: gapIndex
    }));
    const values = (() => {
      if (gapDefinitions.length === 1 && !item.gaps) return [String(current || "")];
      try {
        const parsed = typeof current === "string" ? JSON.parse(current) : current;
        return Array.isArray(parsed) ? parsed.map(value => String(value || "")) : gapDefinitions.map(() => "");
      } catch (_) {
        return gapDefinitions.map(() => "");
      }
    })();
    const sentence = element("p", "session-cloze-sentence");
    const inputs = gapDefinitions.map((gap, gapIndex) => {
      const isSelect = Array.isArray(gap.options);
      const input = isSelect
        ? document.createElement("select")
        : document.createElement(item.multiline ? "textarea" : "input");
      if (isSelect) {
        const placeholder = document.createElement("option");
        placeholder.value = "";
        placeholder.textContent = gap.placeholder || "Scegli un’opzione…";
        input.appendChild(placeholder);
        gap.options.forEach(option => {
          const optionElement = document.createElement("option");
          optionElement.value = typeof option === "string" ? option : option.value;
          optionElement.textContent = typeof option === "string" ? option : option.label;
          input.appendChild(optionElement);
        });
      } else if (item.multiline) {
        input.rows = item.rows || 2;
        input.classList.add("multiline-answer");
      } else {
        input.type = "text";
        input.placeholder = gap.placeholder || gap.verb || "";
        input.maxLength = gap.maxLength || item.maxLength || 80;
        input.autocomplete = "off";
        input.autocapitalize = "off";
        input.spellcheck = false;
      }
      input.className = "session-gap-input session-cloze-input";
      input.value = values[gapIndex] || "";
      input.disabled = disabled;
      input.setAttribute("aria-label", `${gap.placeholder || gap.verb || "Risposta"} · ${item.prompt || `item ${index + 1}`}`);
      return input;
    });

    sentence.appendChild(document.createTextNode(parts[0] || ""));
    inputs.forEach((input, gapIndex) => {
      if (!item.multiline) sentence.appendChild(input);
      sentence.appendChild(document.createTextNode(parts[gapIndex * 2 + 2] || ""));
    });
    card.appendChild(sentence);
    if (item.multiline) inputs.forEach(input => card.appendChild(input));

    const feedback = element("p", "session-auto-feedback session-cloze-feedback");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.hidden = true;
    card.appendChild(feedback);

    const compare = typeof normalize === "function"
      ? normalize
      : value => String(value || "").trim().toLocaleLowerCase("it").replace(/\s+/g, " ");

    const gapIsCorrect = (gap, value) => {
      if (!value.trim()) return null;
      const accepted = (gap.answers || [gap.answer]).filter(Boolean).map(compare);
      return accepted.includes(compare(value));
    };
    const check = () => {
      const statuses = inputs.map((input, gapIndex) => gapIsCorrect(gapDefinitions[gapIndex], input.value));
      inputs.forEach((input, gapIndex) => {
        input.classList.toggle("is-correct", statuses[gapIndex] === true);
        input.classList.toggle("is-incorrect", statuses[gapIndex] === false);
      });
      const complete = statuses.every(status => status === true);
      const hasError = statuses.some(status => status === false);
      card.classList.toggle("is-correct", complete);
      card.classList.toggle("is-incorrect", hasError);
      feedback.classList.toggle("is-correct", complete);
      feedback.classList.toggle("is-incorrect", hasError);
      feedback.hidden = !hasError;
      if (hasError) {
        const hints = [item.hintIt && ` ${item.hintIt}`, item.hintRu && ` ${item.hintRu}`].filter(Boolean);
        feedback.textContent = `✗ Risposta sbagliata, riprova. / Неправильный ответ, попробуй ещё раз.${hints.length ? `\n${hints.join("\n")}` : ""}`;
      }
    };

    const saveValues = immediate => {
      const answer = item.gaps ? JSON.stringify(inputs.map(input => input.value.trim())) : inputs[0].value.trim();
      onAnswer(answer, immediate);
    };
    inputs.forEach(input => {
      if (input.tagName === "SELECT") {
        input.addEventListener("change", () => {
          input.classList.remove("is-correct", "is-incorrect");
          card.classList.remove("is-correct", "is-incorrect");
          feedback.classList.remove("is-correct", "is-incorrect");
          feedback.hidden = true;
          check();
          saveValues(true);
        });
        return;
      }
      input.addEventListener("input", () => {
        input.classList.remove("is-correct", "is-incorrect");
        card.classList.remove("is-correct", "is-incorrect");
        feedback.classList.remove("is-correct", "is-incorrect");
        feedback.hidden = true;
        saveValues(false);
      });
      input.addEventListener("blur", () => {
        check();
        saveValues(true);
      });
    });
  }

  window.CompitiCloze = Object.freeze({ renderStudent });
})();
