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
    unitNumber: 18,
    exercises: [
            { value: "018_intro.html", label: "Introduzione" },
      { value: "018_lettura.html", label: "Lettura" },
      ..."abcdefghijklmn".split("").map(letter => ({
        value: `018_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "018_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [{ value: "ton-aton.html", label: "Pronomi atoni e tonici" }]
  };

  load("../shared/unit-navigation.js?v=3");
})();