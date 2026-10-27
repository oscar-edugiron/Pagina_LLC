/* =========================================================
   LLC — Comportamiento global
   Año del copyright, sombra del header y animaciones suaves.
   ========================================================= */

(function () {
  "use strict";

  // Permite que las animaciones solo se apliquen cuando hay JS.
  document.documentElement.classList.add("js");

  const header = document.querySelector("[data-site-header]");
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* -------------------------------------------------------
     Año actual en el pie de página
     ------------------------------------------------------- */
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /* -------------------------------------------------------
     Sombra del header al hacer scroll
     ------------------------------------------------------- */
  if (header) {
    let ticking = false;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    };

    updateHeader();

    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(updateHeader);
      },
      { passive: true }
    );
  }

  /* -------------------------------------------------------
     Entrada progresiva de bloques
     ------------------------------------------------------- */
  const revealElements = document.querySelectorAll("[data-reveal]");

  if (!revealElements.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => observer.observe(element));
})();
