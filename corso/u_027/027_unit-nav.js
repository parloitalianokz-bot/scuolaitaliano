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
    unitNumber: 27,
    exercises: [
      { value: "027_intro.html", label: "Introduzione" },
      { value: "027_lettura.html", label: "Lettura" },
      ..."abcdefghijk".split("").map(letter => ({
        value: `027_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
            { value: "027_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [{ value: "si-impersonale.html", label: "Il si impersonale" },
              { value: "circa-verso.html", label: "Circa o verso" }]
  };


  load("../shared/unit-navigation.js?v=5");
})();
