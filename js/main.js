/* =========================================================
   LLC — Comportamiento global
   Año del copyright, header compacto al desplazarse,
   aparición escalonada al hacer scroll y parallax sutil.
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
     Header compacto al hacer scroll
     ------------------------------------------------------- */
  if (header) {
    let ticking = false;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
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
     Los hijos directos de [data-reveal-group] reciben un
     retraso escalonado mediante la variable --reveal-delay.
     ------------------------------------------------------- */
  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    const step = Number(group.dataset.revealGroup) || 90;
    Array.from(group.children).forEach((child, index) => {
      child.setAttribute("data-reveal", "");
      child.style.setProperty("--reveal-delay", `${index * step}ms`);
    });
  });

  const revealElements = document.querySelectorAll("[data-reveal]");

  if (revealElements.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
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
          rootMargin: "0px 0px -48px 0px"
        }
      );

      revealElements.forEach((element) => observer.observe(element));
    }
  }

  /* -------------------------------------------------------
     Parallax muy sutil en fotografías
     Uso: <img data-parallax="0.08"> dentro de un contenedor
     con overflow oculto. Solo en pantallas medianas o más
     grandes y si el usuario no pidió reducir el movimiento.
     ------------------------------------------------------- */
  const parallaxElements = Array.from(document.querySelectorAll("[data-parallax]"));
  const wideQuery = window.matchMedia("(min-width: 768px)");

  if (!parallaxElements.length || prefersReducedMotion) return;

  let parallaxTicking = false;

  const updateParallax = () => {
    const viewportHeight = window.innerHeight;

    parallaxElements.forEach((element) => {
      if (!wideQuery.matches) {
        element.style.removeProperty("--parallax-y");
        return;
      }

      const rect = element.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewportHeight) return;

      const speed = Number(element.dataset.parallax) || 0.08;
      // Distancia del centro del bloque al centro de la ventana.
      const offset = rect.top + rect.height / 2 - viewportHeight / 2;
      element.style.setProperty("--parallax-y", `${(-offset * speed).toFixed(1)}px`);
    });

    parallaxTicking = false;
  };

  const requestParallax = () => {
    if (parallaxTicking) return;
    parallaxTicking = true;
    window.requestAnimationFrame(updateParallax);
  };

  updateParallax();
  window.addEventListener("scroll", requestParallax, { passive: true });
  window.addEventListener("resize", requestParallax);
})();
