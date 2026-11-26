// Bildansicht für alle Fotos (a.vergroessern aus Foto.astro).
// Ohne JavaScript öffnet der Link einfach das große Bild – das hier ist nur die schönere Variante.
// Schließen: ×, Esc, Klick neben das Bild, Zurück-Button. Blättern: Pfeile, Pfeiltasten, Wischen.
(() => {
  const links = Array.from(document.querySelectorAll("a.vergroessern"));
  if (links.length === 0 || typeof HTMLDialogElement === "undefined") return;

  const dialog = document.createElement("dialog");
  dialog.className = "bildansicht";
  dialog.setAttribute("aria-label", "Bildansicht");
  dialog.innerHTML = `
    <figure>
      <img alt="" />
      <figcaption><span class="text"></span><span class="zaehler"></span></figcaption>
    </figure>
    <button type="button" class="schliessen" aria-label="Schließen">×</button>
    <button type="button" class="zurueck" aria-label="Vorheriges Foto">‹</button>
    <button type="button" class="weiter" aria-label="Nächstes Foto">›</button>`;
  document.body.append(dialog);

  const img = dialog.querySelector("img");
  const text = dialog.querySelector(".text");
  const zaehler = dialog.querySelector(".zaehler");
  let aktuell = 0;

  function zeigen(i) {
    aktuell = (i + links.length) % links.length;
    const link = links[aktuell];
    img.src = link.href;
    img.alt = link.querySelector("img")?.alt ?? "";
    text.textContent = link.dataset.text ?? "";
    zaehler.textContent = `${aktuell + 1} / ${links.length}`;
    // Nächstes Bild schon mal vorladen
    new Image().src = links[(aktuell + 1) % links.length].href;
  }

  function oeffnen(i) {
    zeigen(i);
    if (!dialog.open) {
      dialog.showModal();
      document.documentElement.classList.add("bildansicht-offen");
      // Eigener Verlaufseintrag, damit der Zurück-Button die Ansicht schließt
      history.pushState({ bildansicht: true }, "");
    }
  }

  function schliessen() {
    if (!dialog.open) return;
    if (history.state?.bildansicht) {
      history.back(); // löst popstate aus, dort wird geschlossen
    } else {
      zumachen();
    }
  }

  function zumachen() {
    dialog.close();
    document.documentElement.classList.remove("bildansicht-offen");
    links[aktuell].focus({ preventScroll: true });
  }

  links.forEach((link, i) =>
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // Neuer Tab bleibt möglich
      e.preventDefault();
      oeffnen(i);
    }),
  );

  window.addEventListener("popstate", () => {
    if (dialog.open) zumachen();
  });

  dialog.querySelector(".schliessen").addEventListener("click", schliessen);
  dialog.querySelector(".zurueck").addEventListener("click", () => zeigen(aktuell - 1));
  dialog.querySelector(".weiter").addEventListener("click", () => zeigen(aktuell + 1));

  // Klick neben das Bild schließt
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog || e.target.tagName === "FIGURE") schliessen();
  });

  // Esc: Standardverhalten abfangen, damit auch der Verlaufseintrag verschwindet
  dialog.addEventListener("cancel", (e) => {
    e.preventDefault();
    schliessen();
  });

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") zeigen(aktuell - 1);
    if (e.key === "ArrowRight") zeigen(aktuell + 1);
  });

  // Wischen auf dem Handy
  let startX = null;
  dialog.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) zeigen(aktuell + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();
