(() => {
  const load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };

  window.PARLO_UNIT_NAV = {
    unitNumber: 9,
    exercises: [
      { value: "009_lettura.html", label: "Lettura" },
      ..."abcdefghi".split("").map(letter => ({
        value: `009_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "009_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [
      { value: "perparticolate.html", label: "Le preposizioni articolate" },
      { value: "uscire.html", label: "Entrare e Uscire" }
    ]
  };
  load("../shared/unit-navigation.js?v=1");
})();
