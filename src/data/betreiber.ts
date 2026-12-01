// Angaben für Impressum und Datenschutzerklärung – an einer Stelle gepflegt.
// ACHTUNG: Das hier ist öffentlich (Website + öffentliches Repo).
export const betreiber = {
  firma: "core NOTES", // offizielle Geschäftsbezeichnung (mit o; „c0re“ ist nur Logo)
  name: "Leon Bethke",
  strasse: "Poststraße 8",
  ort: "27711 Osterholz-Scharmbeck",
  mail: "hallo@core-notes.de",
};

export const platzhalterOffen = Object.values(betreiber).some((wert) => wert.startsWith("["));
