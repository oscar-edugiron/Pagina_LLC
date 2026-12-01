/* =========================================================
   LLC — Componentes compartidos
   Genera el header, el footer y el botón de WhatsApp en
   todas las páginas para no duplicar HTML.
   ========================================================= */

(function () {
  "use strict";

  const config = window.LLC || {};
  const body = document.body;
  const root = body.dataset.root || "";
  const currentPage = body.dataset.page || "inicio";

  const phonePrimary = config.phonePrimary || "8733-9114";
  const phoneSecondary = config.phoneSecondary || "8733-7939";
  const whatsappPrimary = config.whatsappPrimary || "50487339114";
  const whatsappSecondary = config.whatsappSecondary || "50487337939";
  const email = config.email || "teachermarcio12@gmail.com";
  const address =
    config.address || "Barrio Brisas del Sur, Choluteca, Honduras";
  const tagline = config.tagline || "English for life";
  const social = config.social || {};

  const NAV_ITEMS = [
    { id: "inicio", label: "Inicio", mobileLabel: "Inicio", file: "index.html" },
    { id: "nosotros", label: "Nosotros", mobileLabel: "Nosotros", file: "pages/nosotros.html" },
    { id: "cursos", label: "Cursos", mobileLabel: "Cursos", file: "pages/cursos.html" },
    { id: "empresas", label: "Empresas", mobileLabel: "Empresas", file: "pages/empresas.html" },
    {
      id: "eventos",
      label: "Eventos",
      mobileLabel: "Eventos y graduaciones",
      file: "pages/eventos.html"
    },
    {
      id: "preguntas-frecuentes",
      label: "Preguntas frecuentes",
      mobileLabel: "Preguntas frecuentes",
      file: "pages/preguntas-frecuentes.html"
    },
    { id: "contacto", label: "Contacto", mobileLabel: "Contacto", file: "pages/contacto.html" }
  ];

  // En escritorio estas secciones se agrupan en el menú "Más"
  // para mantener la barra compacta. En móvil se listan todas.
  const GROUPED_IDS = ["eventos", "preguntas-frecuentes"];

  const SOCIAL_ITEMS = [
    {
      key: "facebook",
      label: "Facebook",
      icon: "facebook",
      url: social.facebook || "https://www.facebook.com/"
    },
    {
       key: "instagram",
      label: "Instagram",
      icon: "instagram",
      url: social.instagram || "https://www.instagram.com/"
    },
    {
      key: "tiktok",
      label: "TikTok",
      icon: "tiktok",
      url: social.tiktok || "https://www.tiktok.com/"
    },
 
  ];

  
  const icon = (name, extraClass = "") => {
    const brandIcons = {
      facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V10H7v3h2.9v8z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/></svg>',
      tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.6 3c.3 2.2 1.5 3.5 3.4 3.7v3.1a8 8 0 0 1-3.4-.9v6.5a5.8 5.8 0 1 1-5.8-5.8c.4 0 .8 0 1.2.1v3.3a2.6 2.6 0 1 0 1.4 2.3V3z"/></svg>'
    };

    if (brandIcons[name]) {
      return `<span class="social-brand-icon ${extraClass}">${brandIcons[name]}</span>`;
    }

    const classes = ["material-symbols-outlined"];
    if (extraClass) classes.push(extraClass);
    return `<span class="${classes.join(" ")}" aria-hidden="true">${name}</span>`;
  };


  const href = (file) => `${root}${file}`;
  const phoneHref = (number) => `tel:+504${String(number).replace(/\D/g, "")}`;
  const whatsappHref = (number) => {
    const message = encodeURIComponent(
      config.whatsappMessage ||
        "Hola, quiero información sobre los cursos de inglés de LLC."
    );
    return `https://wa.me/${number}?text=${message}`;
  };

 
 const mapHref = "https://maps.app.goo.gl/55MQj4br9WqRGNqA9";


  const isActive = (id) => id === currentPage;

  /* -------------------------------------------------------
     Header
     ------------------------------------------------------- */
  function renderHeader() {
    const navLink = (item) => {
      const active = isActive(item.id);
      return `
        <a
          class="site-nav__link${active ? " is-active" : ""}"
          href="${href(item.file)}"
          ${active ? 'aria-current="page"' : ""}
        >${item.label}</a>`;
    };

    const groupedItems = NAV_ITEMS.filter((item) => GROUPED_IDS.includes(item.id));
    const groupActive = groupedItems.some((item) => isActive(item.id));

    const dropdown = `
      <div class="nav-dropdown" data-nav-dropdown>
        <button
          class="site-nav__link nav-dropdown__toggle${groupActive ? " is-active" : ""}"
          type="button"
          aria-expanded="false"
          aria-controls="nav-more"
          data-nav-dropdown-toggle
        >
          Más ${icon("expand_more")}
        </button>
        <div class="nav-dropdown__menu" id="nav-more">
          ${groupedItems
            .map((item) => {
              const active = isActive(item.id);
              return `
                <a
                  class="nav-dropdown__link${active ? " is-active" : ""}"
                  href="${href(item.file)}"
                  ${active ? 'aria-current="page"' : ""}
                >
                  <span>${item.mobileLabel}</span>
                  ${icon("arrow_forward")}
                </a>`;
            })
            .join("")}
        </div>
      </div>`;

    // Orden: enlaces principales, menú "Más" y Contacto al final.
    const navLinks = NAV_ITEMS.filter(
      (item) => !GROUPED_IDS.includes(item.id) && item.id !== "contacto"
    )
      .map(navLink)
      .join("")
      .concat(dropdown)
      .concat(navLink(NAV_ITEMS.find((item) => item.id === "contacto")));

    const markup = `
      <header class="site-header" data-site-header>
        <div class="container site-header__inner">
          <a class="brand" href="${href("index.html")}" aria-label="${config.name || "Language Learning Center"} — Inicio">
            <img
              class="brand__mark"
              src="${href("assets/img/logo.png")}"
              alt=""
              width="256"
              height="261"
              fetchpriority="high"
            >
            <span class="brand__text">
              <span class="brand__name">${config.name || "Language Learning Center"}</span>
              <span class="brand__meta">${tagline} · Choluteca</span>
            </span>
          </a>

          <nav class="site-nav" aria-label="Navegación principal">
            ${navLinks}
          </nav>

          <div class="site-header__actions">
            <a class="site-header__phone" href="${phoneHref(phonePrimary)}">
              ${icon("call")}
              <span>${phonePrimary}</span>
            </a>
            <a class="btn btn--primary btn--sm site-header__cta" href="${href("pages/preinscripcion.html")}">
              Pre-inscríbete
            </a>
            <button
              class="nav-toggle"
              type="button"
              aria-label="Abrir menú de navegación"
              aria-controls="mobile-nav"
              aria-expanded="false"
              data-nav-open
            >
              ${icon("menu")}
            </button>
          </div>
        </div>
      </header>

      <div class="mobile-nav" id="mobile-nav" aria-hidden="true">
        <div class="mobile-nav__backdrop" data-nav-close></div>
        <div class="mobile-nav__panel" role="dialog" aria-modal="true" aria-label="Menú de navegación">
          <div class="mobile-nav__head">
            <span class="mobile-nav__title">Menú</span>
            <button class="mobile-nav__close" type="button" aria-label="Cerrar menú" data-nav-close>
              ${icon("close")}
            </button>
          </div>

          <nav class="mobile-nav__list" aria-label="Navegación móvil">
            ${NAV_ITEMS.map((item) => {
              const active = isActive(item.id);
              return `
                <a
                  class="mobile-nav__link${active ? " is-active" : ""}"
                  href="${href(item.file)}"
                  ${active ? 'aria-current="page"' : ""}
                >
                  <span>${item.mobileLabel}</span>
                  ${icon("arrow_forward")}
                </a>`;
            }).join("")}
          </nav>

          <div class="mobile-nav__footer">
            <a class="btn btn--primary btn--block" href="${href("pages/preinscripcion.html")}">
              Pre-inscríbete
            </a>
            <a class="btn btn--whatsapp btn--block" href="${whatsappHref(whatsappPrimary)}" target="_blank" rel="noopener noreferrer">
              ${icon("chat")} WhatsApp ${phonePrimary}
            </a>
            <p class="mobile-nav__contact">
              <span>${address}</span>
              <a href="${phoneHref(phoneSecondary)}">También: ${phoneSecondary}</a>
            </p>
          </div>
        </div>
      </div>
    `;

    const mount = document.getElementById("site-header");
    if (mount) mount.innerHTML = markup;
  }

  /* -------------------------------------------------------
     Footer
     ------------------------------------------------------- */
  function renderFooter() {
    const socialLinks = SOCIAL_ITEMS.map(
      (item) => `
        <a
          class="social-link"
          href="${item.url}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${item.label}"
          title="${item.label}"
        >${icon(item.icon)}</a>`
    ).join("");

    const quickLinks = [
      { label: "Cursos y programas", file: "pages/cursos.html" },
      { label: "Pre-inscripción", file: "pages/preinscripcion.html" },
      { label: "Capacitación para empresas", file: "pages/empresas.html" },
      { label: "Eventos y graduaciones", file: "pages/eventos.html" },
      { label: "Preguntas frecuentes", file: "pages/preguntas-frecuentes.html" },
      { label: "Contacto", file: "pages/contacto.html" }
    ];

    const markup = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-statement">
            <p class="footer-statement__title">English<br>for life<span>.</span></p>
            <p class="footer-statement__text">
              Centro de idiomas en ${address}. Programa de inglés para niños,
              jóvenes y adultos, y capacitación para empresas.
            </p>
          </div>

          <div class="footer-grid">
            <div class="footer-brand">
              <a class="brand" href="${href("index.html")}" aria-label="${config.name || "Language Learning Center"} — Inicio">
                <img
                  class="brand__mark"
                  src="${href("assets/img/logo.png")}"
                  alt=""
                  width="256"
                  height="261"
                  loading="lazy"
                >
                <span class="brand__text">
                  <span class="brand__name">${config.name || "Language Learning Center"}</span>
                  <span class="brand__meta">Choluteca, Honduras</span>
                </span>
              </a>
              <div class="social-list" aria-label="Redes sociales">
                ${socialLinks}
              </div>
            </div>

            <div>
              <h2 class="footer__heading">Enlaces</h2>
              <nav class="footer__links" aria-label="Enlaces del pie de página">
                ${quickLinks
                  .map(
                    (link) =>
                      `<a href="${href(link.file)}">${link.label}</a>`
                  )
                  .join("")}
              </nav>
            </div>

            <div>
              <h2 class="footer__heading">Contacto</h2>
              <ul class="footer__contact">
                <li>
                  ${icon("location_on")}
                  <span>${address}</span>
                </li>
                <li>
                  ${icon("call")}
                  <span>
                    <a href="${phoneHref(phonePrimary)}">${phonePrimary}</a> ·
                    <a href="${phoneHref(phoneSecondary)}">${phoneSecondary}</a>
                  </span>
                </li>
                <li>
                  ${icon("mail")}
                  <a href="mailto:${email}">${email}</a>
                </li>
              </ul>
            </div>

            <div>
              <h2 class="footer__heading">Atención</h2>

              <p class="footer__text">
                Clases presenciales los sábados, en la mañana o en la tarde.
              </p>

              <p class="footer__text">
                  Atención administrativa: lunes a jueves y sábado,
                  de 8:00 a. m. a 5:00 p. m.
              </p>

              <a class="btn btn--outline btn--sm" href="${mapHref}" target="_blank" rel="noopener noreferrer">
                ${icon("map")} Ver ubicación
              </a>
            </div>
          </div>

          <div class="footer-bottom">
            <p>© <span data-year>2026</span> ${config.name || "Language Learning Center"} (LLC). Todos los derechos reservados.</p>
            <span class="footer-bottom__tag">${tagline}</span>
          </div>
        </div>
      </footer>
    `;

    const mount = document.getElementById("site-footer");
    if (mount) mount.innerHTML = markup;
  }

  /* -------------------------------------------------------
     Botón flotante de WhatsApp
     ------------------------------------------------------- */
  function renderWhatsApp() {
    if (document.querySelector(".whatsapp-float")) return;

    const markup = `
      <div class="whatsapp-float">
        <a
          class="whatsapp-float__btn"
          href="${whatsappHref(whatsappPrimary)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Escribir a LLC por WhatsApp al ${phonePrimary}"
        >
          ${icon("chat")}
        </a>
        <span class="whatsapp-float__label">Escríbenos: ${phonePrimary}</span>
      </div>
    `;

    document.body.insertAdjacentHTML("beforeend", markup);
  }

  /* -------------------------------------------------------
     Menú móvil accesible
     ------------------------------------------------------- */
  function initMobileMenu() {
    const nav = document.getElementById("mobile-nav");
    const toggle = document.querySelector("[data-nav-open]");
    if (!nav || !toggle) return;

    const panel = nav.querySelector(".mobile-nav__panel");
    const focusableSelector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let lastFocused = null;

    const openMenu = () => {
      lastFocused = document.activeElement;
      nav.classList.add("is-open");
      nav.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      body.classList.add("menu-open");
      const firstFocusable = panel.querySelector(focusableSelector);
      if (firstFocusable) {
        window.requestAnimationFrame(() => firstFocusable.focus());
      }
    };

    const closeMenu = (restoreFocus = true) => {
      nav.classList.remove("is-open");
      nav.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      body.classList.remove("menu-open");
      if (restoreFocus) {
        const focusTarget =
          lastFocused && lastFocused !== document.body ? lastFocused : toggle;
        window.requestAnimationFrame(() => focusTarget.focus());
      }
    };

    toggle.addEventListener("click", () => {
      if (nav.classList.contains("is-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll("[data-nav-close]").forEach((element) => {
      element.addEventListener("click", () => closeMenu());
    });

    nav.querySelectorAll("a[href]").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (!nav.classList.contains("is-open")) return;

      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = Array.from(panel.querySelectorAll(focusableSelector)).filter(
        (element) => element.offsetParent !== null
      );
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 1100px)");
    const handleDesktop = (event) => {
      if (event.matches) closeMenu(false);
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* -------------------------------------------------------
     Menú desplegable "Más" (escritorio)
     Se abre con clic, teclado o al pasar el cursor; se
     cierra con Escape, al salir o al hacer clic fuera.
     ------------------------------------------------------- */
  function initDropdown() {
    const dropdown = document.querySelector("[data-nav-dropdown]");
    if (!dropdown) return;

    const toggle = dropdown.querySelector("[data-nav-dropdown-toggle]");
    const canHover = window.matchMedia("(hover: hover)").matches;
    let closeTimer = null;

    const setOpen = (open) => {
      dropdown.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };

    toggle.addEventListener("click", () => {
      setOpen(!dropdown.classList.contains("is-open"));
    });

    if (canHover) {
      dropdown.addEventListener("mouseenter", () => {
        window.clearTimeout(closeTimer);
        setOpen(true);
      });
      dropdown.addEventListener("mouseleave", () => {
        closeTimer = window.setTimeout(() => setOpen(false), 160);
      });
    }

    dropdown.addEventListener("focusout", (event) => {
      if (!dropdown.contains(event.relatedTarget)) setOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) setOpen(false);
    });

    dropdown.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dropdown.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  /* -------------------------------------------------------
     Inicialización
     ------------------------------------------------------- */
  renderHeader();
  renderFooter();
  renderWhatsApp();
  initMobileMenu();
  initDropdown();
})();
