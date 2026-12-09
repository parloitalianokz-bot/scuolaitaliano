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
    unitNumber: 49,
    exercises: [
            { value: "049_intro.html", label: "Introduzione" },
      { value: "049_lettura.html", label: "Lettura" },
      ..."abcdefghi".split("").map(letter => ({
        value: `049_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "049_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: []
  };

  load("../shared/unit-navigation.js?v=3");
})();