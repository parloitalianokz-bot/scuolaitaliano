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

    if (grade === "rejected") {
      const editor = document.createElement("div");
      editor.className = "item-review-editor";
      const textarea = document.createElement("textarea");
      textarea.rows = 2;
      textarea.maxLength = 240;
      textarea.value = comment || "";
      textarea.placeholder = "Breve commento per lo studente (facoltativo)";
      textarea.setAttribute("aria-label", "Breve commento per lo studente");
      textarea.addEventListener("change", () => onComment(textarea.value));
      editor.appendChild(textarea);
      editor.appendChild(makeButton("↻", retry ? "Esempio rimandato allo studente" : "Rimanda l’esempio allo studente", "retry-icon", retry, onRetry));
      root.appendChild(editor);
    }
    return root;
  }

  window.SharedReviewEngine = Object.freeze({ createItemTools });
})();
