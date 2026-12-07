(() => {
  "use strict";

  const load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };

  const updateParallax = () => {
    document.documentElement.style.setProperty(
      "--background-offset",
      `${window.scrollY * 0.35}px`
    );
  };

  window.addEventListener("scroll", updateParallax, { passive: true });
  updateParallax();

  window.PARLO_UNIT_NAV = {
    unitNumber: 16,
    exercises: [
      { value: "016_intro.html", label: "Introduzione" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `016_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "016_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [
      { value: "imp.html", label: "L’imperativo" },
      { value: "poss.html", label: "I possessivi" }
    ]
  };

  load("../shared/unit-navigation.js?v=1");
})();
