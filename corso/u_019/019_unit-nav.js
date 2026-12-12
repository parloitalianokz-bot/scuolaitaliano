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
    unitNumber: 19,
    exercises: [
            { value: "019_intro.html", label: "Introduzione" },
      { value: "019_lettura.html", label: "Lettura" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `019_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "019_autovalutazione.html", label: "Autovalutazione finale" }
    ],
        hideGrammarMenu: true
  };

  load("../shared/unit-navigation.js?v=3");
})();