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
    unitNumber: 20,
    exercises: [
            { value: "020_intro.html", label: "Introduzione" },
      { value: "020_lettura.html", label: "Lettura" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `020_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "020_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [
    { value: "pp.html", label: "Passato Prossimo" }
    ]
  };

  load("../shared/unit-navigation.js?v=4");
})();