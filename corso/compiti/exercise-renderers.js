// Motori esterni per il rendering degli esercizi nei compiti dinamici e nelle pagine di unità
(function (global) {
  "use strict";

    const ExerciseEngines = {
    matching(ctx) {
      const { ex, savedAnswers, disabled, onChangeItem } = ctx;
      const wrap = document.createElement("div");
      const shuffledOptions = (ex.options || []).slice();
      for (let i = shuffledOptions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
      }
      if (shuffledOptions.length > 1 && shuffledOptions.every((option, i) => option.value === ex.options[i].value)) {
        shuffledOptions.push(shuffledOptions.shift());
      }
      if (ex.chatExercise) {
        const chat = document.createElement("section");
        chat.className = "whatsapp-example whatsapp-exercise";
        chat.setAttribute("aria-label", `Chat WhatsApp: ${ex.chatExercise.title}`);
        const header = document.createElement("div");
        header.className = "whatsapp-example-header";
        const icon = document.createElement("span");
        icon.className = "whatsapp-example-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "💬";
        const heading = document.createElement("div");
        heading.className = "whatsapp-example-heading";
        const title = document.createElement("strong");
        title.textContent = ex.chatExercise.title;
        const subtitle = document.createElement("span");
        subtitle.textContent = ex.chatExercise.subtitle;
        heading.append(title, subtitle);
        header.append(icon, heading);
        chat.appendChild(header);
        const date = document.createElement("div");
        date.className = "whatsapp-example-date";
        date.textContent = ex.chatExercise.date;
        chat.appendChild(date);
        const messages = document.createElement("div");
        messages.className = "whatsapp-example-messages";
        messages.setAttribute("role", ex.chatExercise.reorderMessages ? "list" : "log");
        messages.setAttribute("aria-label", "Battute del dialogo");
        const itemsById = new Map((ex.items || []).map(item => [item.id, item]));
        if (ex.chatExercise.reorderMessages) {
          chat.classList.add("whatsapp-reorder-chat");
          const bySavedPosition = (ex.chatExercise.messages || []).map(message => ({
            message,
            position: Number(savedAnswers[message.item])
          }));
          const positions = bySavedPosition.map(entry => entry.position);
          const hasSavedOrder = positions.length === bySavedPosition.length &&
            positions.every(position => Number.isInteger(position) && position >= 1 && position <= positions.length) &&
            new Set(positions).size === positions.length;
          let orderedMessages = hasSavedOrder
            ? bySavedPosition.sort((a, b) => a.position - b.position).map(entry => entry.message)
            : (ex.chatExercise.messages || []).slice();
          const renderMessages = () => {
            messages.replaceChildren();
            orderedMessages.forEach((message, idx) => {
              const item = itemsById.get(message.item);
              if (!item) return;
              const senderSlug = String(message.sender || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
              const bubble = document.createElement("article");
              bubble.className = `whatsapp-example-message ${message.side === "right" ? "right" : "left"} sender-${senderSlug}`;
              bubble.dataset.reviewItem = item.id;
              bubble.setAttribute("role", "listitem");
              const sender = document.createElement("span");
              sender.className = "whatsapp-example-sender";
              sender.textContent = message.sender;
              const text = document.createElement("p");
              text.className = "whatsapp-example-text whatsapp-exercise-text";
              text.textContent = message.text || item.prompt || "";
              const controls = document.createElement("div");
              controls.className = "whatsapp-reorder-controls";
              const position = document.createElement("span");
              position.className = "whatsapp-reorder-position";
              position.textContent = `${idx + 1} / ${orderedMessages.length}`;
              const createMoveButton = (direction, label) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "whatsapp-reorder-button";
                button.textContent = direction < 0 ? "↑" : "↓";
                button.setAttribute("aria-label", `${label} il messaggio di ${message.sender}`);
                button.title = `${label} il messaggio`;
                button.disabled = disabled || idx + direction < 0 || idx + direction >= orderedMessages.length;
                button.addEventListener("click", () => {
                  const currentIndex = orderedMessages.indexOf(message);
                  const targetIndex = currentIndex + direction;
                  if (targetIndex < 0 || targetIndex >= orderedMessages.length) return;
                  [orderedMessages[currentIndex], orderedMessages[targetIndex]] = [orderedMessages[targetIndex], orderedMessages[currentIndex]];
                  renderMessages();
                  orderedMessages.forEach((orderedMessage, orderIndex) => {
                    onChangeItem(orderedMessage.item, String(orderIndex + 1));
                  });
                });
                return button;
              };
              controls.append(position, createMoveButton(-1, "Sposta su"), createMoveButton(1, "Sposta giù"));
              bubble.append(sender, text, controls);
              messages.appendChild(bubble);
            });
          };
          renderMessages();
        } else {
          (ex.chatExercise.messages || []).forEach((message, idx) => {
            const item = itemsById.get(message.item);
            if (!item) return;
            const bubble = document.createElement("article");
            bubble.className = `whatsapp-example-message ${message.side === "right" ? "right" : "left"}`;
            bubble.dataset.reviewItem = item.id;
            const sender = document.createElement("span");
            sender.className = "whatsapp-example-sender";
            sender.textContent = message.sender;
            const text = document.createElement("p");
            text.className = "whatsapp-example-text whatsapp-exercise-text";
            text.textContent = message.text || item.prompt || "";
            const select = document.createElement("select");
            select.className = "matching-select";
            select.disabled = disabled;
            select.setAttribute("aria-label", `Reazione alla battuta ${idx + 1}`);
            select.appendChild(new Option(ex.emptyOptionLabel || "— scegli / выбери —", ""));
            shuffledOptions.forEach(option => select.appendChild(new Option(option.label, option.value)));
            select.value = savedAnswers[item.id] || "";
            select.addEventListener("change", () => onChangeItem(item.id, select.value));
            bubble.append(sender, text, select);
            messages.appendChild(bubble);
          });
        }
        chat.appendChild(messages);
        wrap.appendChild(chat);
        return wrap;
      }
      if (ex.inlineText === true) {
        const paragraph = document.createElement(ex.groupPairs ? "div" : "p");
        paragraph.className = "gap-fill-inline matching-inline-text";
        let pairBlock = null;
        (ex.items || []).forEach((item, idx) => {
          if (ex.groupPairs && (item.sectionTitle || item.paragraphBreakBefore || !pairBlock)) {
            pairBlock = document.createElement("div");
            pairBlock.className = "matching-inline-pair";
            paragraph.appendChild(pairBlock);
          }
          const destination = ex.groupPairs ? pairBlock : paragraph;
          if (item.paragraphBreakBefore && !ex.groupPairs) destination.append(document.createElement("br"), document.createElement("br"));
          else if (item.lineBreakBefore) destination.appendChild(document.createElement("br"));
          if (item.sectionTitle) {
            const sectionTitle = document.createElement("strong");
            sectionTitle.textContent = item.sectionTitle;
            if (ex.groupPairs) destination.appendChild(sectionTitle);
            else destination.append(sectionTitle, document.createElement("br"));
          }
          if (item.before) destination.appendChild(document.createTextNode(item.before));
          const options = (item.options || shuffledOptions).slice();
          if (ex.preserveOptionOrder !== true) {
            for (let i = options.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [options[i], options[j]] = [options[j], options[i]];
            }
          }
          const select = document.createElement("select");
          select.className = "matching-select inline-matching-select";
          select.disabled = disabled;
          select.setAttribute("aria-label", `Risposta ${idx + 1}: ${item.id}`);
          select.appendChild(new Option(ex.emptyOptionLabel || "— scegli —", ""));
          options.forEach(option => select.appendChild(new Option(option.label, option.value)));
          select.value = savedAnswers[item.id] || "";
          const feedback = document.createElement("span");
          feedback.className = "matching-feedback matching-inline-feedback";
          feedback.setAttribute("role", "status");
          feedback.setAttribute("aria-live", "polite");
          const updateFeedback = value => {
            if (ex.feedbackOnChange !== true || !value) {
              feedback.textContent = "";
              return;
            }
            const correctValues = Array.isArray(item.answers) ? item.answers : [item.answers];
            const isCorrect = correctValues.some(answer => String(answer) === String(value));
            const correctLabels = correctValues.map(answer => options.find(option => String(option.value) === String(answer))?.label || answer);
            feedback.textContent = isCorrect
              ? (ex.feedbackLocale === "it" ? "✓ Corretto" : "✓ Corretto! / Правильно!")
              : (ex.feedbackLocale === "it" ? `✕ Risposta: ${correctLabels.join(" / ")}` : `✕ Non corretto. Risposta: ${correctLabels.join(" / ")} · Неверно. Правильный ответ: ${correctLabels.join(" / ")}`);
          };
          updateFeedback(select.value);
          select.addEventListener("change", () => {
            onChangeItem(item.id, select.value);
            updateFeedback(select.value);
          });
          const reviewItem = document.createElement("span");
          reviewItem.className = "matching-inline-review-item";
          reviewItem.dataset.reviewItem = item.id;
          reviewItem.append(select, feedback);
          destination.appendChild(reviewItem);
          if (item.after) destination.appendChild(document.createTextNode(item.after));
        });
        wrap.appendChild(paragraph);
        return wrap;
      }
      (ex.items || []).forEach((item, idx) => {
        const block = document.createElement("div");
        block.className = "item-block";
        block.dataset.reviewItem = item.id;
        const label = document.createElement("label");
        label.className = "gap-line";
        const prompt = document.createElement("strong");
        const select = document.createElement("select");
        select.className = "matching-select";
        select.disabled = disabled;
        select.appendChild(new Option(ex.emptyOptionLabel || "— scegli / выбери —", ""));
        shuffledOptions.forEach(option => select.appendChild(new Option(option.label, option.value)));
        select.value = savedAnswers[item.id] || "";
        const feedback = document.createElement("span");
        feedback.className = "matching-feedback";
        feedback.setAttribute("role", "status");
        feedback.setAttribute("aria-live", "polite");
        const updateFeedback = value => {
          if (ex.feedbackOnChange !== true || !value) {
            feedback.textContent = "";
            return;
          }
          const correctValues = Array.isArray(item.answers) ? item.answers : [item.answers];
          const isCorrect = correctValues.some(answer => String(answer) === String(value));
          if (isCorrect) {
            feedback.textContent = "✓ Corretto! / Правильно!";
          } else {
            const correctLabels = correctValues.map(answer => shuffledOptions.find(option => String(option.value) === String(answer))?.label || answer);
            feedback.textContent = `✕ Non corretto. Risposta: ${correctLabels.join(" / ")} · Неверно. Правильный ответ: ${correctLabels.join(" / ")}`;
          }
        };
        updateFeedback(select.value);
        select.addEventListener("change", () => {
          onChangeItem(item.id, select.value);
          updateFeedback(select.value);
        });

        if (item.visual) {
          block.style.display = "grid";
          block.style.gridTemplateColumns = "76px minmax(0, 1fr)";
          block.style.alignItems = "center";
          block.style.gap = "12px";
          const visual = document.createElement("span");
          visual.textContent = item.visual;
          visual.setAttribute("role", "img");
          visual.setAttribute("aria-label", item.visualAlt || item.prompt || `Immagine ${idx + 1}`);
          visual.style.display = "grid";
          visual.style.placeItems = "center";
          visual.style.width = "64px";
          visual.style.height = "64px";
          visual.style.borderRadius = "12px";
          visual.style.background = "#f1f5ec";
          visual.style.fontSize = "2.4rem";
          prompt.textContent = `${idx + 1}. `;
          select.setAttribute("aria-label", `Immagine: ${item.visualAlt || item.prompt || idx + 1}`);
          label.append(prompt, select);
          block.append(visual, label);
        } else {
          const promptText = String(item.prompt || "");
          const blankIndex = promptText.indexOf("(—)");
          if (blankIndex >= 0) {
            label.append(
              document.createTextNode(`${idx + 1}. ${promptText.slice(0, blankIndex)}`),
              select,
              document.createTextNode(item.joinAfterSelect ? promptText.slice(blankIndex + 3).trimStart() : promptText.slice(blankIndex + 3))
            );
          } else {
            prompt.textContent = `${idx + 1}. ${promptText} `;
            label.append(prompt, select);
          }
          block.appendChild(label);
        }
        if (ex.feedbackOnChange === true && !item.visual) block.appendChild(feedback);
        wrap.appendChild(block);
      });
      return wrap;
    },

    table_fill(ctx) {
      const { ex, savedAnswers, disabled, onChangeItem } = ctx;
      const wrap = document.createElement("div");
      wrap.className = "homework-table-wrap";
      const table = document.createElement("table");
      table.className = "homework-data-table";
      const thead = document.createElement("thead");
      const headRow = document.createElement("tr");
      (ex.columns || []).forEach(text => {
        const th = document.createElement("th");
        th.textContent = text;
        headRow.appendChild(th);
      });
      thead.appendChild(headRow);
      table.appendChild(thead);
      const tbody = document.createElement("tbody");
      (ex.items || []).forEach(item => {
        const tr = document.createElement("tr");
        tr.dataset.reviewItem = item.id;
        (item.cells || []).forEach(cell => {
          const td = document.createElement("td");
          if (cell && typeof cell === "object" && cell.input) {
            const input = document.createElement("input");
            input.type = "text";
            input.className = "gap-input";
            input.value = savedAnswers[item.id] || "";
            input.disabled = disabled;
            input.setAttribute("aria-label", item.prompt || "Risposta / Ответ");
            input.addEventListener("input", () => onChangeItem(item.id, input.value));
            td.appendChild(input);
          } else {
            td.textContent = cell == null ? "" : String(cell);
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      return wrap;
    },

    word_order(ctx) {
      const { ex, savedAnswers, disabled, onChangeItem, onLockItem } = ctx;
      const requireItemSubmission = ex.requireItemSubmission === true && typeof onLockItem === "function";
      const wrap = document.createElement("div");
      wrap.className = "word-order-list";
      (ex.items || []).forEach((item, idx) => {
        const block = document.createElement("section");
        block.className = "answer-form-card word-order-card";
        block.dataset.reviewItem = item.id;
        const header = document.createElement("div");
        header.className = "answer-form-header";
        const prompt = document.createElement("strong");
        prompt.className = "word-order-prompt";
        prompt.textContent = `${idx + 1}. ${item.prompt || ""}`;
        header.appendChild(prompt);
        const built = document.createElement("div");
        built.className = "word-order-built";
        built.setAttribute("aria-live", "polite");
        const tray = document.createElement("div");
        tray.className = "word-order-bank";
        const savedOrder = savedAnswers[item.id];
        let isLocked = Boolean(savedOrder && !Array.isArray(savedOrder) && savedOrder.locked === true);
        const words = savedOrder && !Array.isArray(savedOrder) && Array.isArray(savedOrder.words)
          ? savedOrder.words
          : (item.words || []);
        let selected = Array.isArray(savedOrder)
          ? savedOrder.filter(position => Number.isInteger(position) && position >= 0 && position < words.length)
          : savedOrder && Array.isArray(savedOrder.order)
            ? savedOrder.order.filter(position => Number.isInteger(position) && position >= 0 && position < words.length)
            : [];
        const saveSelection = () => {
          if (!isLocked) onChangeItem(item.id, { words: [...words], order: [...selected] });
        };
        const redraw = () => {
          built.textContent = selected.map(position => words[position]).join(" ") || "Tocca le parole per comporre la frase…";
          built.classList.toggle("is-empty", selected.length === 0);
          if (requireItemSubmission) actions.querySelector("button:last-child")?.updateLockButton?.();
          tray.replaceChildren();
          words.forEach((word, position) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "word-order-token";
            button.textContent = word;
            const isSelected = selected.includes(position);
                          button.disabled = disabled || isLocked;
              button.setAttribute("aria-pressed", String(isSelected));
            button.addEventListener("click", () => {
              if (disabled) return;
              selected = isSelected
                ? selected.filter(selectedPosition => selectedPosition !== position)
                : [...selected, position];
              saveSelection();
              redraw();
            });
            tray.appendChild(button);
          });
        };
        const actions = document.createElement("div");
        actions.className = "word-order-actions";
        const undo = document.createElement("button");
        undo.type = "button";
        undo.className = "word-order-action";
        undo.textContent = "↩ Annulla ultima / Отменить последнее";
        undo.disabled = disabled || isLocked;
        undo.addEventListener("click", () => {
          selected.pop();
          saveSelection();
          redraw();
        });
        const reset = document.createElement("button");
        reset.type = "button";
        reset.className = "word-order-action";
        reset.textContent = "Ricomincia / Начать заново";
        reset.disabled = disabled || isLocked;
        reset.addEventListener("click", () => {
          selected = [];
          saveSelection();
          redraw();
        });
        actions.append(undo, reset);
        if (requireItemSubmission) {
          const lock = document.createElement("button");
                     lock.type = "button";
           lock.className = "word-order-action word-order-submit";

          lock.addEventListener("click", async () => {
            if (disabled || isLocked || selected.length !== words.length) return;
            lock.disabled = true;
            lock.textContent = "Salvataggio…";
            const saved = await onLockItem(item.id, { words: [...words], order: [...selected] });
            if (saved) {
              isLocked = true;
              redraw();
            } else {
              redraw();
            }
          });
          actions.appendChild(lock);
                     const updateLockButton = () => {
             lock.textContent = isLocked ? "Risposta fissata ✓ / Ответ зафиксирован ✓" : "Invia e fissa la risposta ✓ / Отправить и зафиксировать ответ ✓";
             lock.classList.toggle("is-locked", isLocked);
             lock.disabled = disabled || isLocked || selected.length !== words.length;
           };

          lock.updateLockButton = updateLockButton;
          updateLockButton();
        }
        block.append(header, built, tray, actions);
        wrap.appendChild(block);
        redraw();
      });
      return wrap;
    },

        choice_response(ctx) {
      const { ex, savedAnswers, disabled, onChangeItem } = ctx;
      const wrap = document.createElement("div");
      wrap.className = "open-response-list";

      (ex.items || []).forEach((item, idx) => {
        if (item.kind === "writing") {
          const block = document.createElement("section");
          block.className = "answer-form-card open-response-card";
          block.dataset.reviewItem = item.id;
          const heading = document.createElement("h3");
          heading.className = "open-response-title";
          heading.textContent = item.title || `Risposta ${idx + 1}`;
          const prompt = document.createElement("p");
          prompt.className = "open-response-prompt";
          prompt.textContent = item.prompt || "";
          const textarea = document.createElement("textarea");
          textarea.className = "answer-input open-input";
          textarea.value = savedAnswers[item.id] || "";
          textarea.disabled = disabled;
          textarea.setAttribute("aria-label", item.title || `Risposta ${idx + 1}`);
          textarea.addEventListener("input", () => onChangeItem(item.id, textarea.value));
          block.append(heading, prompt, textarea);
          wrap.appendChild(block);
          return;
        }

        const block = document.createElement("div");
        block.className = "item-block";
        block.dataset.reviewItem = item.id;
        const question = document.createElement("div");
        question.className = "mc-question";
        const number = document.createElement("strong");
        number.textContent = `${idx + 1}. `;
        question.append(number, document.createTextNode(item.prompt || ""));
        const options = document.createElement("div");
        options.className = "mc-options";
        (item.options || []).forEach(option => {
          const label = document.createElement("label");
          label.className = "mc-label";
          const radio = document.createElement("input");
          radio.type = "radio";
          radio.name = `${ex.id}_${item.id}`;
          radio.value = option.value;
          radio.checked = savedAnswers[item.id] === option.value;
          radio.disabled = disabled;
          radio.addEventListener("change", () => onChangeItem(item.id, option.value));
          const text = document.createElement("span");
          text.className = "mc-option-text";
          text.textContent = option.label;
          label.append(radio, text);
          options.appendChild(label);
        });
        block.append(question, options);
        wrap.appendChild(block);
      });

      return wrap;
    },

    multiple_choice(ctx) {

      const { ex, savedAnswers, disabled, onChangeItem } = ctx;
      const wrap = document.createElement("div");

      (ex.items || []).forEach((item, idx) => {
                  const block = document.createElement("div");
          block.className = "item-block";
          block.dataset.reviewItem = item.id;
          const savedVal = savedAnswers[item.id] || "";

                const q = document.createElement("div");
         q.className = "mc-question";
         const number = document.createElement("strong");
         number.textContent = `${idx + 1}. `;
         q.append(number, document.createTextNode(item.prompt || ""));
         block.appendChild(q);

         const opts = document.createElement("div");
         opts.className = "mc-options";
         const radioName = `${ex.id}_${item.id}`;

         (item.options || []).forEach((opt) => {
           const lbl = document.createElement("label");
           lbl.className = "mc-label";
           const radio = document.createElement("input");
           radio.type = "radio";
           radio.name = radioName;
           radio.value = opt.value;
           radio.checked = savedVal === opt.value;
           radio.disabled = disabled;
           radio.addEventListener("change", () => onChangeItem(item.id, opt.value));

                       const optionMatch = String(opt.label).match(/^([a-z])\s*[·.)-]\s*(.*)$/i);
            const text = document.createElement("span");
            text.className = "mc-option-text";
            text.textContent = optionMatch ? optionMatch[2] : opt.label;
            if (optionMatch) {
              const letter = document.createElement("span");
              letter.className = "mc-option-letter";
              letter.textContent = optionMatch[1];
              lbl.append(radio, letter, text);
            } else {
              lbl.append(radio, text);
            }
           opts.appendChild(lbl);
         });

        block.appendChild(opts);
        wrap.appendChild(block);
      });

      return wrap;
    },

            gap_fill(ctx) {
       const { ex, savedAnswers, disabled, onChangeItem } = ctx;
       const wrap = document.createElement("div");

       if (ex.chatExercise) {
         const chat = document.createElement("section");
         chat.className = "whatsapp-example whatsapp-exercise";
         chat.setAttribute("aria-label", `Chat WhatsApp: ${ex.chatExercise.title}`);

         const header = document.createElement("div");
         header.className = "whatsapp-example-header";
         const icon = document.createElement("span");
         icon.className = "whatsapp-example-icon";
         icon.setAttribute("aria-hidden", "true");
         icon.textContent = "💬";
         const heading = document.createElement("div");
         heading.className = "whatsapp-example-heading";
         const title = document.createElement("strong");
         title.textContent = ex.chatExercise.title;
         const subtitle = document.createElement("span");
         subtitle.textContent = ex.chatExercise.subtitle;
         heading.append(title, subtitle);
         header.append(icon, heading);
         chat.appendChild(header);

         const date = document.createElement("div");
         date.className = "whatsapp-example-date";
         date.textContent = ex.chatExercise.date;
         chat.appendChild(date);

         const messages = document.createElement("div");
         messages.className = "whatsapp-example-messages";
         messages.setAttribute("role", "log");
         messages.setAttribute("aria-label", "Battute del dialogo");
         const itemsById = new Map((ex.items || []).map(item => [item.id, item]));
         (ex.chatExercise.messages || []).forEach(message => {
           const bubble = document.createElement("article");
           bubble.className = `whatsapp-example-message ${message.side === "right" ? "right" : "left"}`;
           const sender = document.createElement("span");
           sender.className = "whatsapp-example-sender";
           sender.textContent = message.sender;
           const text = document.createElement("p");
           text.className = "whatsapp-example-text whatsapp-exercise-text";
           (message.parts || []).forEach(part => {
             if (typeof part === "string") {
               text.appendChild(document.createTextNode(part));
               return;
             }
             const item = itemsById.get(part.input);
             if (!item) return;
             const itemWrap = document.createElement("span");
             itemWrap.className = "gap-inline-item";
             itemWrap.dataset.reviewItem = item.id;
             const input = document.createElement("input");
             input.type = "text";
             input.className = `gap-input gap-inline-input${item.inputSize ? ` gap-inline-input-${item.inputSize}` : ""}`;
                           input.value = savedAnswers[item.id] || "";
              input.placeholder = item.placeholder || "";
              input.disabled = disabled;
              input.setAttribute("aria-label", `Risposta: ${item.id}`);
             input.addEventListener("input", () => onChangeItem(item.id, input.value));
             itemWrap.appendChild(input);
             text.appendChild(itemWrap);
           });
           bubble.append(sender, text);
           messages.appendChild(bubble);
         });
         chat.appendChild(messages);
         wrap.appendChild(chat);
         return wrap;
       }

               if (ex.inlineText === true) {
         const paragraph = document.createElement(ex.numberedInline ? "div" : "p");
         paragraph.className = "gap-fill-inline";
         let pointBlock = null;
         (ex.items || []).forEach((item, idx) => {
           if (ex.numberedInline && item.pointStart) {
             pointBlock = document.createElement("div");
             pointBlock.className = "gap-fill-point";
             const pointLabel = document.createElement("span");
             pointLabel.className = "gap-fill-point-label";
             pointLabel.textContent = `${item.pointNumber}. `;
             pointBlock.appendChild(pointLabel);
             if (item.pointContext) {
               const context = document.createElement("strong");
               context.className = "gap-fill-point-context";
               context.textContent = item.pointContext;
               pointBlock.appendChild(context);
               pointBlock.appendChild(document.createElement("br"));
             }
             paragraph.appendChild(pointBlock);
           }
           const target = pointBlock || paragraph;
           if (item.before) {
             item.before.split("\n").forEach((part, lineIndex) => {
               if (lineIndex > 0) target.appendChild(document.createElement("br"));
               if (part) target.appendChild(document.createTextNode(part));
             });
           }
           const itemWrap = document.createElement("span");
           itemWrap.className = "gap-inline-item";
           itemWrap.dataset.reviewItem = item.id;
           const input = document.createElement("input");
           input.type = "text";
           input.className = `gap-input gap-inline-input${item.inputSize ? ` gap-inline-input-${item.inputSize}` : ""}`;
           input.value = savedAnswers[item.id] || "";
           input.disabled = disabled;
           input.setAttribute("aria-label", `Risposta ${idx + 1}: ${item.id}`);
           input.addEventListener("input", () => onChangeItem(item.id, input.value));
           itemWrap.appendChild(input);
           target.appendChild(itemWrap);
           if (item.after) target.appendChild(document.createTextNode(item.after));
         });
         wrap.appendChild(paragraph);

        (ex.items || []).forEach(item => {
          if (!item.prompt) return;
          const hint = document.createElement("p");
          hint.className = "item-hint";
          hint.textContent = item.prompt;
          wrap.appendChild(hint);
        });
        return wrap;
      }

      (ex.items || []).forEach((item, idx) => {
                  const block = document.createElement("div");
          block.className = "item-block";
          block.dataset.reviewItem = item.id;
          const savedVal = savedAnswers[item.id] || "";

        const line = document.createElement("div");
        line.className = "gap-line";
        line.appendChild(Object.assign(document.createElement("strong"), { textContent: `${idx + 1}.` }));
        if (item.before) line.appendChild(document.createTextNode(item.before));

        const input = document.createElement("input");
        input.type = "text";
        input.className = "gap-input";
        input.value = savedVal;
        input.disabled = disabled;
        input.addEventListener("input", () => onChangeItem(item.id, input.value));
        line.appendChild(input);

        if (item.after) line.appendChild(document.createTextNode(item.after));
                if (item.cue) {
          const cue = document.createElement("span");
          cue.className = "gap-cue";
          cue.textContent = `(${item.cue})`;
          line.appendChild(cue);
        }

        block.appendChild(line);
        if (item.prompt) {
          const hint = document.createElement("p");
          hint.className = "item-hint";
          hint.textContent = item.prompt;
          block.appendChild(hint);
        }
        wrap.appendChild(block);
      });

      return wrap;
    },

        open_response(ctx) {
      const { ex, savedAnswers, disabled, onChangeItem } = ctx;
      const wrap = document.createElement("div");

      if (ex.whatsappResponses === true) {
        wrap.className = "whatsapp-response-list";
        (ex.items || []).forEach((item, idx) => {
          const card = document.createElement("section");
          card.className = "whatsapp-response-card";
          card.dataset.reviewItem = item.id;

          const topbar = document.createElement("div");
          topbar.className = "whatsapp-response-topbar";
          const contact = document.createElement("strong");
          contact.textContent = "💬 WhatsApp";
          const status = document.createElement("span");
          status.textContent = "online";
          topbar.append(contact, status);

          const chat = document.createElement("div");
          chat.className = "whatsapp-response-chat";
          const incoming = document.createElement("div");
          incoming.className = "whatsapp-response-incoming";
          const sender = document.createElement("span");
          sender.className = "whatsapp-example-sender";
          sender.textContent = item.title || "Amico";
          const prompt = document.createElement("p");
          prompt.className = "whatsapp-example-text";
          prompt.textContent = item.prompt || "";
          incoming.append(sender, prompt);

          const outgoing = document.createElement("div");
          outgoing.className = "whatsapp-response-outgoing";
          const replyLabel = document.createElement("label");
          replyLabel.className = "whatsapp-response-label";
          replyLabel.textContent = "Tu";
          const textarea = document.createElement("textarea");
          textarea.className = "answer-input open-input whatsapp-response-input";
          textarea.value = savedAnswers[item.id] || "";
          textarea.placeholder = "Scrivi la tua risposta…";
          textarea.disabled = disabled;
          textarea.setAttribute("aria-label", `Risposta al messaggio ${idx + 1}`);
          textarea.addEventListener("input", () => onChangeItem(item.id, textarea.value));
          outgoing.append(replyLabel, textarea);
          chat.append(incoming, outgoing);
          card.append(topbar, chat);
          wrap.appendChild(card);
        });
        return wrap;
      }

      if (ex.chatExercise) {
        const chat = document.createElement("section");
        chat.className = "whatsapp-example whatsapp-exercise";
        chat.setAttribute("aria-label", `Chat WhatsApp: ${ex.chatExercise.title}`);

        const header = document.createElement("div");
        header.className = "whatsapp-example-header";
        const icon = document.createElement("span");
        icon.className = "whatsapp-example-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = "💬";
        const heading = document.createElement("div");
        heading.className = "whatsapp-example-heading";
        const title = document.createElement("strong");
        title.textContent = ex.chatExercise.title;
        const subtitle = document.createElement("span");
        subtitle.textContent = ex.chatExercise.subtitle;
        heading.append(title, subtitle);
        header.append(icon, heading);
        chat.appendChild(header);

        const date = document.createElement("div");
        date.className = "whatsapp-example-date";
        date.textContent = ex.chatExercise.date;
        chat.appendChild(date);

        const messages = document.createElement("div");
        messages.className = "whatsapp-example-messages";
        messages.setAttribute("aria-label", "Battute del dialogo");
        const itemsById = new Map((ex.items || []).map(item => [item.id, item]));
        (ex.chatExercise.messages || []).forEach(message => {
          const bubble = document.createElement("article");
          bubble.className = `whatsapp-example-message ${message.side === "right" ? "right" : "left"}`;
          const sender = document.createElement("span");
          sender.className = "whatsapp-example-sender";
          sender.textContent = message.sender;
          bubble.appendChild(sender);

          if (message.input) {
            const item = itemsById.get(message.input);
            if (item) {
              bubble.dataset.reviewItem = item.id;
              const textarea = document.createElement("textarea");
              textarea.className = "answer-input open-input whatsapp-chat-response";
              textarea.value = savedAnswers[item.id] || "";
                             textarea.placeholder = "Scrivi il messaggio…";
               textarea.disabled = disabled;
               textarea.setAttribute("aria-label", `Messaggio di ${message.sender}`);
              textarea.addEventListener("input", () => onChangeItem(item.id, textarea.value));
              bubble.appendChild(textarea);
            }
          } else {
            const text = document.createElement("p");
            text.className = "whatsapp-example-text whatsapp-exercise-text";
            const studentName = String(ctx.studentName || "").trim();
            text.textContent = message.personalizeStudentName
              ? (studentName ? String(message.text || "").replace("{studentName}", studentName) : "Ciao! Cosa facciamo nel weekend?")
              : (message.text || "");
            bubble.appendChild(text);
          }
          messages.appendChild(bubble);
        });
        chat.appendChild(messages);
        wrap.appendChild(chat);
        return wrap;
      }

      wrap.className = "open-response-list";

      (ex.items || []).forEach((item, idx) => {
        const block = document.createElement("section");
        block.className = "answer-form-card open-response-card";
        block.dataset.reviewItem = item.id;
        const header = document.createElement("div");
        header.className = "answer-form-header";
        const h3 = document.createElement("h3");
        h3.className = "open-response-title";
        h3.textContent = item.title || `Risposta ${idx + 1}`;
        header.appendChild(h3);

        const p = document.createElement("p");
        p.className = item.errorSentence ? "open-response-prompt error-correction-prompt" : "open-response-prompt";
        p.textContent = item.errorSentence || item.prompt || "";

        const ta = document.createElement("textarea");
        ta.className = "answer-input open-input";
        ta.value = savedAnswers[item.id] || "";
        ta.disabled = disabled;
        ta.setAttribute("aria-label", item.title || `Risposta ${idx + 1}`);
        ta.addEventListener("input", () => onChangeItem(item.id, ta.value));

        block.append(header, p, ta);
        wrap.appendChild(block);
      });

      return wrap;
    },

    column_sort(ctx) {
      const { ex, savedAnswers, disabled, activePick, onPickChange, onChangeWhole } = ctx;
      const placementMap = {
        ...(savedAnswers && typeof savedAnswers === "object" ? savedAnswers : {})
      };

      const wrap = document.createElement("div");

      function buildTile(item) {
        const isSelectedCard = activePick && activePick.kind === "card" && activePick.id === item.id;
                  const tile = document.createElement("div");
          tile.dataset.reviewItem = item.id;
          tile.className = `word-tile${isSelectedCard ? " selected-tile" : ""}`;
        tile.draggable = !disabled;

        tile.addEventListener("dragstart", (e) => {
          if (disabled) return;
          e.dataTransfer.setData("text/plain", item.id);
        });

        const img = document.createElement("img");
        img.src = `u_000/${item.image}`;
        img.alt = item.word;

        const emoji = document.createElement("div");
        emoji.className = "tile-emoji";
        emoji.textContent = item.fallbackEmoji || "🇮🇹";
        emoji.hidden = true;

        img.addEventListener("error", () => {
          img.hidden = true;
          emoji.hidden = false;
        });

        const wordEl = document.createElement("div");
        wordEl.className = "tile-word";
        wordEl.textContent = item.word;

        const trEl = document.createElement("div");
        trEl.className = "tile-translit";
        trEl.textContent = item.translit || "";

        tile.append(img, emoji, wordEl, trEl);

        tile.addEventListener("click", (e) => {
          if (disabled) return;
          if (e.target.closest(".tile-btn")) return;
          if (activePick && activePick.kind === "col") {
            placementMap[item.id] = activePick.id;
            onPickChange(null);
            onChangeWhole({ ...placementMap });
            return;
          }
          onPickChange(isSelectedCard ? null : { kind: "card", id: item.id });
        });

        if (placementMap[item.id] && !disabled) {
          const actions = document.createElement("div");
          actions.className = "tile-actions";
          const backBtn = document.createElement("button");
          backBtn.type = "button";
          backBtn.className = "tile-btn";
          backBtn.textContent = "↩";
          backBtn.title = "Riporta in alto";
          backBtn.addEventListener("click", () => {
            delete placementMap[item.id];
            onChangeWhole({ ...placementMap });
          });
          actions.appendChild(backBtn);
          tile.appendChild(actions);
        }

        return tile;
      }

      const unassigned = (ex.items || []).filter((it) => !placementMap[it.id]);
      const pool = document.createElement("div");
      pool.className = "sort-pool";
      pool.addEventListener("dragover", (e) => e.preventDefault());
      pool.addEventListener("drop", (e) => {
        e.preventDefault();
        if (disabled) return;
        const itemId = e.dataTransfer.getData("text/plain");
        if (itemId && placementMap[itemId]) {
          delete placementMap[itemId];
          onChangeWhole({ ...placementMap });
        }
      });

      unassigned.forEach((item) => pool.appendChild(buildTile(item)));
      if (!unassigned.length) {
        const doneNote = document.createElement("div");
        doneNote.className = "note";
        doneNote.textContent =
          "Tutte le schede sono state inserite nelle colonne. / Все карточки распределены по столбцам.";
        pool.appendChild(doneNote);
      }
      wrap.appendChild(pool);

      const colsWrap = document.createElement("div");
      colsWrap.className = "sort-columns";

      (ex.columns || []).forEach((col) => {
        const colBox = document.createElement("div");
        const isArmedCol = activePick && activePick.kind === "col" && activePick.id === col.id;
        colBox.className = `sort-col${isArmedCol ? " armed-target" : ""}`;

        colBox.addEventListener("dragover", (e) => {
          e.preventDefault();
          colBox.classList.add("drag-over");
        });
        colBox.addEventListener("dragleave", () => colBox.classList.remove("drag-over"));
        colBox.addEventListener("drop", (e) => {
          e.preventDefault();
          colBox.classList.remove("drag-over");
          if (disabled) return;
          const itemId = e.dataTransfer.getData("text/plain");
          if (itemId) {
            placementMap[itemId] = col.id;
            onPickChange(null);
            onChangeWhole({ ...placementMap });
          }
        });

        colBox.addEventListener("click", () => {
          if (disabled) return;
          if (activePick && activePick.kind === "card") {
            placementMap[activePick.id] = col.id;
            onPickChange(null);
            onChangeWhole({ ...placementMap });
          } else {
            onPickChange(isArmedCol ? null : { kind: "col", id: col.id });
          }
        });

        const header = document.createElement("div");
        header.className = "sort-col-header";
        header.innerHTML = `<span>${col.label}</span><span>${isArmedCol ? "✓" : ""}</span>`;
        colBox.appendChild(header);

        const colCards = document.createElement("div");
        colCards.className = "sort-col-cards";
        (ex.items || [])
          .filter((it) => placementMap[it.id] === col.id)
          .forEach((it) => colCards.appendChild(buildTile(it)));
        colBox.appendChild(colCards);
        colsWrap.appendChild(colBox);
      });

      wrap.appendChild(colsWrap);
      return wrap;
    }
  };

  function renderExerciseBody(ctx) {
    const renderer = ExerciseEngines[ctx.ex.type];
    if (!renderer) {
      const fallback = document.createElement("div");
      fallback.className = "item-block";
      fallback.textContent = `Tipo di esercizio non supportato: ${ctx.ex.type}`;
      return fallback;
    }
    return renderer(ctx);
  }

  global.ExerciseEngines = ExerciseEngines;
  global.renderExerciseBody = renderExerciseBody;
})(window);
