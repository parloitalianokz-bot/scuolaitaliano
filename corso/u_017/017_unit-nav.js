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
    unitNumber: 17,
    exercises: [
      { value: "017_intro.html", label: "Introduzione" },
      ..."abcdefghi".split("").map(letter => ({
        value: `017_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "017_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: []
  };

  load("../shared/unit-navigation.js?v=3");
})();
