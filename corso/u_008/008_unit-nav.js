(() => {
  const load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };

  // L’Unità 8 resta pubblica finché non è completa.
  window.PARLO_UNIT_NAV = {
    unitNumber: 8,
    exercises: [
      { value: "008_lettura.html", label: "Lettura" },
      ..."abcdefghij".split("").map(letter => ({
        value: `008_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "008_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [{ value: "riflessivi2.html", label: "I verbi riflessivi" }]
  };
  load("../shared/unit-navigation.js?v=1");
})();
