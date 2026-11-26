// Notizbuch im Kopf: Antippen klappt den Umschlag auf/zu, die Farbknöpfe wechseln Umschlagfarbe und Innenseite (punktiert/liniert).
// Ohne JavaScript klappt es am Desktop trotzdem per Hover auf (nur CSS).
(() => {
  const buch = document.querySelector(".buch");
  if (!buch) return;
  const knopf = buch.querySelector(".buch-knopf");

  knopf.addEventListener("click", () => {
    const offen = buch.classList.toggle("offen");
    knopf.setAttribute("aria-pressed", String(offen));
    knopf.setAttribute("aria-label", offen ? "Notizbuch zuklappen" : "Notizbuch aufklappen");
  });

  buch.querySelectorAll(".buch-farben button").forEach((farbe) =>
    farbe.addEventListener("click", () => {
      buch.dataset.farbe = farbe.dataset.farbe;
      buch.dataset.innen = farbe.dataset.innen;
      buch.querySelectorAll(".buch-farben button").forEach((b) => b.setAttribute("aria-pressed", String(b === farbe)));
    }),
  );
})();
