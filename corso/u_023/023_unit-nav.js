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
    backgroundStylesheet.href = "fondo.css?v=3";
  } else {
    backgroundStylesheet = document.createElement("link");
    backgroundStylesheet.rel = "stylesheet";
    backgroundStylesheet.href = "fondo.css?v=3";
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
    unitNumber: 23,
    exercises: [
      { value: "023_intro.html", label: "Introduzione" },
      { value: "023_lettura.html", label: "Lettura" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `023_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
            { value: "023_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [
      { value: "possessivi.html", label: "Possessivi e nomi di parentela" }
    ]
  };

  load("../shared/unit-navigation.js?v=4");
})();
