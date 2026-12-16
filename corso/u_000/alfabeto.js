(() => {
  const isG = document.body.dataset.letter === "g";
  const config = isG ? {
    items: [
      { word: "gelato", sound: "dolce", ru: "мороженое" },
      { word: "giraffa", sound: "dolce", ru: "жираф" },
      { word: "giardino", sound: "dolce", ru: "сад" },
      { word: "gioco", sound: "dolce", ru: "игра" },
      { word: "gondola", sound: "duro", ru: "гондола" },
      { word: "gusto", sound: "duro", ru: "вкус / удовольствие" },
      { word: "spaghetti", sound: "duro", ru: "спагетти" },
      { word: "ghirlanda", sound: "duro", ru: "гирлянда" },
      { word: "grande", sound: "duro", ru: "большой" }
    ],
    soft: "dolce", hard: "duro",
    success: "Отлично! Мягкий звук /dʒ/ — перед e и i (а также в сочетаниях gia, gio, giu); твёрдый /g/ — в остальных случаях и в сочетаниях ghe, ghi.",
    wrong: {
      A: "Не совсем! Проверь на примерах: в слове spaghetti есть h, но мы слышим твёрдый звук /g/ («спагетти»), а в слове gelato буквы h нет, но звук мягкий /dʒ/ («джелато»).",
      B: "Не совсем! Проверь на примерах: в слове gòndola ударный слог gò- даёт звук /g/, но и в слове galà безударный первый слог ga- всё равно читается твёрдо (/g/)."
    },
    right: "Точно! Мягко (/dʒ/) — gelato, Gina Lollobrigida, Genova; твёрдо (/g/) — Garibaldi, gondola, gusto, spaghetti, ghirlanda, grappa."
  } : {
    items: [
      { word: "ciao", sound: "dolce", ru: "привет / пока" },
      { word: "centro", sound: "dolce", ru: "центр" },
      { word: "cinema", sound: "dolce", ru: "кино" },
      { word: "caffè", sound: "duro", ru: "кофе" },
      { word: "coca", sound: "duro", ru: "кока-кола" },
      { word: "cultura", sound: "duro", ru: "культура" },
      { word: "chiave", sound: "duro", ru: "ключ" },
      { word: "che", sound: "duro", ru: "что / который" },
      { word: "crema", sound: "duro", ru: "крем" }
    ],
    soft: "dolce", hard: "duro",
    success: "Отлично! Мягкий звук /tʃ/ — перед e и i (а также в сочетаниях cia, cio, ciu); твёрдый /k/ — в остальных случаях и в сочетаниях che, chi.",
    wrong: {
      A: "Не совсем! Проверь на примерах: в слове chiamo есть h, но мы слышим твёрдый звук /k/ («кьямо»), а в слове ciao буквы h нет, но звук мягкий /tʃ/ («чао»).",
      B: "Не совсем! Проверь на примерах: в слове càsa ударный слог cà- даёт звук /k/, но и в слове caffè, где ударение падает на последний слог, безударный слог ca- всё равно читается твёрдо (/k/)."
    },
    right: "Точно! Проверь на знакомых словах: мягко (/tʃ/) — ciao, Celentano; твёрдо (/k/) — Casanova, Cosa Nostra, Cutugno, crema, chiave, che."
  };

  document.getElementById("toggle-transcript")?.addEventListener("click", event => {
    const button = event.currentTarget;
    const box = document.getElementById("transcript");
    box.hidden = !box.hidden;
    button.setAttribute("aria-expanded", String(!box.hidden));
  });

  const speak = word => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "it-IT";
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  ParloSortDragDrop.init({
    items: config.items,
    bank: document.getElementById("word-bank"),
    zones: [...document.querySelectorAll(".drop-zone")],
    checkButton: document.getElementById("check-sort"),
    resetButton: document.getElementById("reset-sort"),
    feedback: document.getElementById("sort-feedback"),
    createItem({ word, sound, ru }) {
      const chip = document.createElement("div");
      chip.className = "word-chip";
      chip.dataset.sound = sound;
      const label = document.createElement("span");
      label.textContent = word;
      const translation = document.createElement("span");
      translation.className = "word-translation";
      translation.lang = "ru";
      translation.textContent = ru;
      const listen = document.createElement("button");
      listen.type = "button";
      listen.className = "listen-btn";
      listen.setAttribute("aria-label", `Ascolta ${word}`);
      listen.textContent = "🔊";
      listen.addEventListener("click", event => { event.stopPropagation(); speak(word); });
      chip.append(label, translation, listen);
      return chip;
    },
    getId: item => item.word,
    getTarget: item => item.sound,
    messages: {
      empty: "Сначала перемести слова в столбцы таблицы.",
      success: total => `Отлично! Все ${total} слов распределены верно. ${config.success}`,
      partial: (correct, total) => `Верно размещено ${correct} из ${total} слов. Красные слова можно вернуть в банк нажатием и поставить в другой столбец.`
    },
    colors: { notice: "#536657", success: "#1b5e20", error: "#8e1c1c" }
  });

  const question = document.getElementById("rule-question");
  const feedback = document.getElementById("rule-feedback");
  question.addEventListener("change", event => {
    const selected = event.target;
    if (selected.name !== (isG ? "g-rule" : "c-rule")) return;
    question.querySelectorAll(".rule-option").forEach(option => option.classList.remove("is-correct", "is-incorrect"));
    selected.closest(".rule-option")?.classList.add(selected.value === "C" ? "is-correct" : "is-incorrect");
    feedback.className = `rule-feedback ${selected.value === "C" ? "is-correct" : "is-incorrect"}`;
    feedback.textContent = selected.value === "C" ? config.right : config.wrong[selected.value];
  });
})();
