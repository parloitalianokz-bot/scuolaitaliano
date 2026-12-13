(() => {
  "use strict";

  const load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };

  let backgroundStylesheet = document.querySelector('link[rel="stylesheet"][href*="fondo.css"]');
  if (backgroundStylesheet) {
    backgroundStylesheet.href = "fondo.css?v=2";
  } else {
    backgroundStylesheet = document.createElement("link");
    backgroundStylesheet.rel = "stylesheet";
    backgroundStylesheet.href = "fondo.css?v=2";
    document.head.appendChild(backgroundStylesheet);
  }

  const updateParallax = () => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const offset = reducedMotion ? 0 : Math.min(window.scrollY * 0.35, 240);
    document.documentElement.style.setProperty("--background-offset", `${offset}px`);
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  window.addEventListener("resize", updateParallax, { passive: true });
  updateParallax();

  window.PARLO_UNIT_NAV = {
    unitNumber: 21,
    exercises: [
      { value: "021_intro.html", label: "Introduzione" },
      { value: "021_lettura.html", label: "Lettura" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `021_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "021_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    hideGrammarMenu: true
  };

  load("../shared/unit-navigation.js?v=4");
})();
