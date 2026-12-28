(() => {
  "use strict";

    const currentScriptUrl = document.currentScript?.src || location.href;
  const load = src => {
    const script = document.createElement("script");
    script.src = new URL(src, currentScriptUrl).href;
    script.async = false;
    document.head.appendChild(script);
  };

  let backgroundStylesheet = document.querySelector('link[rel="stylesheet"][href*="fondo.css"]');
  if (backgroundStylesheet) {
    backgroundStylesheet.href = "fondo.css?v=7";
  } else {
    backgroundStylesheet = document.createElement("link");
    backgroundStylesheet.rel = "stylesheet";
    backgroundStylesheet.href = "fondo.css?v=7";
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
    unitNumber: 51,
    exercises: [
      { value: "051_intro.html", label: "Introduzione" },
      { value: "051_lettura.html", label: "Lettura" },
      ..."abcdefghij".split("").map(letter => ({
        value: `051_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
            { value: "051_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [{ value: "condizionale.html", label: "Il condizionale" }]
  };


  load("../shared/unit-navigation.js?v=5");
})();
