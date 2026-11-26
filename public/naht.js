// Naht mit Nadel (siehe global.css, „Trenner als Naht“): schaltet die Nadel ein (.mit-nadel).
// Kann der Browser keine CSS-Scroll-Animation (z. B. Firefox), rechnet dieses Skript den Fortschritt --f selbst aus.
// Bei „Bewegung reduzieren“ oder ohne sin()/cos() in CSS bleibt die Naht einfach fertig stehen.
(() => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!CSS.supports("width", "calc(cos(1deg) * 1px)")) return;

  const naehte = Array.from(document.querySelectorAll(".schnitt"));
  naehte.forEach((n) => n.classList.add("mit-nadel"));

  // Nadel sticht genau einmal pro Stich (Stichraster 24 px) – passend zur echten Breite, auch am Handy
  const sticheSetzen = () => naehte.forEach((n) => n.style.setProperty("--stiche", String(Math.max(1, Math.round(n.offsetWidth / 24)))));
  sticheSetzen();
  addEventListener("resize", sticheSetzen);

  if (CSS.supports("animation-timeline", "view()")) return; // Fortschritt macht CSS selbst

  // Wie animation-range „entry 10% cover 45%“: Start kurz nach dem Hereinscrollen, fertig etwas unter der Mitte
  function aktualisieren() {
    const hoehe = window.innerHeight;
    for (const n of naehte) {
      const oben = n.getBoundingClientRect().top;
      const start = hoehe * 0.98;
      const ende = hoehe * 0.55;
      const f = Math.min(1, Math.max(0, (start - oben) / (start - ende)));
      n.style.setProperty("--f", f.toFixed(4));
    }
  }

  let geplant = false;
  const planen = () => {
    if (geplant) return;
    geplant = true;
    requestAnimationFrame(() => {
      geplant = false;
      aktualisieren();
    });
  };
  addEventListener("scroll", planen, { passive: true });
  addEventListener("resize", planen);
  aktualisieren();
})();
