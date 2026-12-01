(() => {
  "use strict";

  const accessGuard = document.createElement("script");
  accessGuard.src = "../shared/access-guard.js?v=3";
  document.head.appendChild(accessGuard);

  const exercisePages = [
    ["010_lettura.html", "Lettura"],
    ..."abcdefghijklmnopqrst".split("").map(letter => [
      `010_es_${letter}.html`,
      `Esercizio ${letter.toUpperCase()}`
    ])
  ];
  const grammarPages = [
    ["lezione_colori.html", "Colori e aggettivi"],
    ["verbo_piacere.html", "Il verbo piacere"],
    ["verbo_dare.html", "Il verbo dare"]
  ];

  function addMenu(nav, id, labelText, entries, placeholder) {
    let select = nav.querySelector(`#${id}`);
    if (!select) {
      const label = document.createElement("label");
      label.htmlFor = id;
      label.textContent = labelText;
      Object.assign(label.style, {
        position: "absolute", width: "1px", height: "1px", padding: "0", margin: "-1px",
        overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: "0"
      });
      select = document.createElement("select");
      select.id = id;
      select.setAttribute("aria-label", labelText);
      Object.assign(select.style, {
        minHeight: "42px", maxWidth: "100%", padding: "8px 14px",
        border: "1px solid #d8e5d8", borderRadius: "10px",
        background: "rgba(255,254,250,.94)", color: "#2f5739",
        font: "inherit", fontWeight: "700", cursor: "pointer"
      });
      nav.append(label, select);
    }

    const currentFile = decodeURIComponent(location.pathname.split("/").pop() || "");
    select.replaceChildren(new Option(placeholder, ""));
    entries.forEach(([file, title]) => {
      const option = new Option(title, file);
      option.selected = currentFile === file;
      select.appendChild(option);
    });

    if (select.dataset.parloNavBound === "true") return;
    select.dataset.parloNavBound = "true";
    select.addEventListener("change", () => {
      if (!select.value) return;
      const target = new URL(select.value, location.href);
      const params = new URLSearchParams(location.search);
      ["gruppo", "nome"].forEach(key => {
        if (params.has(key)) target.searchParams.set(key, params.get(key));
      });
      location.assign(`${target.pathname}${target.search}${target.hash}`);
    });
  }

  function render() {
    const nav = document.querySelector(".top-exercises, .home-navigation");
    if (!nav) return;

    if (!nav.querySelector("a.home-link, a[href$='../index.html'], a[href='index.html']")) {
      const home = document.createElement("a");
      home.href = "../index.html";
      home.className = "home-link";
      home.setAttribute("aria-label", "Torna alla pagina iniziale");
      home.title = "Home";
      home.textContent = "⌂";
      nav.prepend(home);
    }

    addMenu(nav, "exercise-menu", "Pagine dell’Unità 10", exercisePages, "Esercizi");
    addMenu(nav, "grammar-menu", "Schede grammaticali dell’Unità 10", grammarPages, "Grammatica");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render, { once: true });
  } else {
    render();
  }
})();
