(() => {
  "use strict";

  const main = document.querySelector("main") || document.body;
  const oldNavigation = Array.from(main.children).find(element =>
    element.matches("nav.top-exercises, nav.home-navigation")
  );
  if (oldNavigation) oldNavigation.remove();

  let mount = document.getElementById("unit-navigation");
  if (!mount) {
    mount = document.createElement("div");
    mount.id = "unit-navigation";
    main.prepend(mount);
  }

  const page = decodeURIComponent(location.pathname.split("/").pop() || "");
  const pageKey = page.replace(/\.html$/i, "");
  document.body.dataset.pageKey = pageKey;

  window.PARLO_UNIT_NAV = {
    unitNumber: 13,
    exercises: [
      { value: "013_intro.html", label: "Introduzione · Il grande scrittore" },
      { value: "013_lettura.html", label: "Lettura · Il grande scrittore" },
      ..."abcdefghijklmnop".split("").map(letter => ({
        value: `013_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "013_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [{ value: "verbi_servili.html", label: "I verbi servili" }]
  };

  const script = document.createElement("script");
  script.src = "../shared/unit-navigation.js?v=1";
  script.async = false;
  document.head.appendChild(script);
})();
