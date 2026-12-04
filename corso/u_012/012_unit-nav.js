(() => {
  "use strict";

  const   load = src => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    document.head.appendChild(script);
  };
  load("../shared/access-guard.js?v=3");

  window.PARLO_UNIT_NAV = {
    unitNumber: 12,
    exercises: [
      { value: "012_intro.html", label: "Introduzione · I fratelli gemelli" },
      { value: "012_lettura.html", label: "Lettura · I fratelli gemelli" },
      ..."abcdefghijkl".split("").map(letter => ({
        value: `012_es_${letter}.html`,
        label: letter === "a" ? "Es A · Comprensione del testo" : letter === "b" ? "Es B · Parlano i gemelli!" : letter === "c" ? "Es C · Chi racconta adesso?" : letter === "d" ? "Es D · Raccontiamo la storia" : letter === "e" ? "Es E · Raccontami una storia!" : letter === "f" ? "Es F · Che cosa stanno facendo adesso?" : letter === "g" ? "Es G · Quando, come, con chi, perché?" : letter === "h" ? "Es H · Il verbo venire" : letter === "i" ? "Es I · Andare o venire?" : letter === "j" ? "Es J · Ci vai da solo?" : letter === "k" ? "Es K · Completa il dialogo!" : letter === "l" ? "Es L · E tu, a chi assomigli di più?" : `Esercizio ${letter.toUpperCase()}`
      })),
      { value: "012_autovalutazione.html", label: "Autovalutazione finale" }
    ],
    grammar: [
      { value: "venire.html", label: "Venire, andare e arrivare" }
    ]
  };

  load("../shared/unit-navigation.js?v=1");
})();
