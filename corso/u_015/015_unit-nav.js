(() => {
  "use strict";

  const load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };

  window.PARLO_UNIT_NAV = {
    unitNumber: 15,
    exercises: [
      { value: "015_lettura.html", label: "Lettura" },
      ..."abcdefghijklmnop".split("").map(letter => ({
        value: `015_es_${letter}.html`,
        label: `Esercizio ${letter.toUpperCase()}`
      }))
    ],
    grammar: [{ value: "prondir.html", label: "I pronomi diretti" }]
  };

  load("../shared/unit-navigation.js?v=1");
})();
