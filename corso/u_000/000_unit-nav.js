(() => {
  "use strict";

  window.PARLO_UNIT_NAV = {
    unitNumber: 0,
    exercises: [
      { value: "000_intro.html", label: "Introduzione" },
      { value: "000_letter_c.html", label: "Lettera C" },
      { value: "000_letter_g.html", label: "Lettera G" },
      { value: "000_letter_gn_gl.html", label: "Combinazioni GN e GLI" },
      { value: "000_letter_h.html", label: "Lettera H" },
      { value: "000_letter_s.html", label: "Lettera S" },
      { value: "000_letter_sci_sce.html", label: "Combinazioni SCI e SCE" },
      { value: "000_letter_z.html", label: "Lettera Z" },
      { value: "000_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [],
    hideGrammarMenu: true
  };

  const updateParallax = () => {
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const offset = reducedMotion ? 0 : Math.min(window.scrollY * 0.35, 240);
    document.documentElement.style.setProperty("--background-offset", `${offset}px`);
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();

  const script = document.createElement("script");
  script.src = "../shared/unit-navigation.js?v=4";
  script.async = false;
  document.head.appendChild(script);
})();
