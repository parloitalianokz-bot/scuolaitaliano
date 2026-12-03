(() => {
  "use strict";

  function makeButton(symbol, label, className, pressed, onClick) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.textContent = symbol;
    button.title = label;
    button.setAttribute("aria-label", label);
    if (pressed !== undefined) button.setAttribute("aria-pressed", String(pressed));
    button.addEventListener("click", onClick);
    return button;
  }

  function createItemTools({ grade, comment, retry, onApprove, onReject, onComment, onRetry }) {
    const root = document.createElement("div");
    root.className = "item-review-tools shared-review-tools";

    root.append(
      makeButton("✓", "Approva", "approve-icon", grade === "approved", onApprove),
      makeButton("✕", "Non approva", "reject-icon", grade === "rejected", onReject)
    );

    const editor = document.createElement("div");
    editor.className = "item-review-editor";
    const textarea = document.createElement("textarea");
    textarea.rows = 2;
    textarea.maxLength = 240;
    textarea.value = comment || "";
    textarea.placeholder = "Commento per lo studente (facoltativo)";
    textarea.setAttribute("aria-label", "Commento per lo studente");
    editor.appendChild(textarea);
    editor.appendChild(makeButton("💾", "Salva il commento", "comment-save-icon", false, () => onComment(textarea.value)));
    if (grade === "rejected") {
      editor.appendChild(makeButton("↻", retry ? "Punto rimandato allo studente" : "Rimanda il punto allo studente per modifiche", "retry-icon", retry, onRetry));
    }
    root.appendChild(editor);
    return root;
  }

  window.SharedReviewEngine = Object.freeze({ createItemTools });
})();
