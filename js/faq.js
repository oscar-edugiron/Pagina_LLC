/* =========================================================
   LLC - Página Preguntas frecuentes
   Búsqueda instantánea, filtros por tema y estado accesible.
   ========================================================= */

(function () {
  "use strict";

  const root = document.querySelector("[data-faq]");
  if (!root) {
    return;
  }

  const form = root.querySelector("[data-faq-search-form]");
  const input = root.querySelector("[data-faq-input]");
  const clearButton = root.querySelector("[data-faq-clear]");
  const status = root.querySelector("[data-faq-status]");
  const filters = Array.from(root.querySelectorAll("[data-faq-filter]"));
  const groups = Array.from(root.querySelectorAll("[data-faq-group]"));
  const items = Array.from(root.querySelectorAll("[data-faq-item]"));
  const empty = root.querySelector("[data-faq-empty]");
  const resetButton = root.querySelector("[data-faq-reset]");

  if (!input || !status || items.length === 0) {
    return;
  }

  let activeCategory = "all";
  let updateTimer = null;
  const autoOpened = new Set();

  /* Normaliza el texto para que la búsqueda ignore tildes y mayúsculas. */
  function normalize(value = "") {
    return value
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const itemData = items.map(function (item) {
    const group = item.closest("[data-faq-group]");

    return {
      el: item,
      group: group,
      category: item.dataset.category || group?.dataset.faqGroup || "",
      haystack: normalize(item.textContent + " " + (item.dataset.keywords || ""))
    };
  });

  function getCategoryLabel(category) {
    const filter = filters.find(function (button) {
      return button.dataset.faqFilter === category;
    });

    return filter?.dataset.faqLabel || "";
  }

  function updateFilterState() {
    filters.forEach(function (button) {
      const isActive = button.dataset.faqFilter === activeCategory;
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function closeAutoOpened() {
    autoOpened.forEach(function (item) {
      item.open = false;
    });
    autoOpened.clear();
  }

  function update(options = {}) {
    const rawQuery = input.value.trim();
    const query = normalize(rawQuery);
    const terms = query ? query.split(" ") : [];
    const visibleByGroup = new Map();

    itemData.forEach(function (data) {
      const matchesCategory =
        activeCategory === "all" || data.category === activeCategory;
      const matchesQuery = terms.every(function (term) {
        return data.haystack.includes(term);
      });
      const isVisible = matchesCategory && matchesQuery;

      data.el.hidden = !isVisible;

      if (isVisible && data.group) {
        visibleByGroup.set(
          data.group,
          (visibleByGroup.get(data.group) || 0) + 1
        );
      }
    });

    groups.forEach(function (group) {
      group.hidden = !visibleByGroup.get(group);
    });

    const visibleItems = itemData.filter(function (data) {
      return !data.el.hidden;
    });

    closeAutoOpened();

    /* Abre automáticamente la respuesta cuando la búsqueda deja un solo resultado. */
    if (query && visibleItems.length === 1) {
      const onlyItem = visibleItems[0].el;
      onlyItem.open = true;
      autoOpened.add(onlyItem);
    }

    clearButton.hidden = rawQuery.length === 0;
    empty.hidden = visibleItems.length !== 0;

    let message = "";

    if (visibleItems.length === 0) {
      message = "No se encontraron preguntas.";
    } else {
      const noun = visibleItems.length === 1 ? "pregunta" : "preguntas";

      if (query) {
        const resultWord =
          visibleItems.length === 1 ? "resultado" : "resultados";
        const categorySuffix =
          activeCategory === "all"
            ? ""
            : " en " + getCategoryLabel(activeCategory);

        message =
          visibleItems.length +
          " " +
          resultWord +
          categorySuffix +
          " para “" +
          rawQuery +
          "”.";
      } else if (activeCategory === "all") {
        const adjective =
          visibleItems.length === 1 ? "disponible" : "disponibles";

        message =
          visibleItems.length + " " + noun + " " + adjective + ".";
      } else {
        message =
          visibleItems.length +
          " " +
          noun +
          " en " +
          getCategoryLabel(activeCategory) +
          ".";
      }
    }

    status.textContent = message;

    if (options.focusFirst) {
      const firstSummary = visibleItems[0]?.el.querySelector("summary");

      if (firstSummary) {
        firstSummary.focus();
      } else {
        status.focus();
      }
    }
  }

  function scheduleUpdate() {
    window.clearTimeout(updateTimer);
    updateTimer = window.setTimeout(function () {
      update();
    }, 120);
  }

  input.addEventListener("input", scheduleUpdate);

  input.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && input.value) {
      input.value = "";
      update();
    }
  });

  clearButton?.addEventListener("click", function () {
    input.value = "";
    update();
    input.focus();
  });

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      activeCategory = button.dataset.faqFilter || "all";
      updateFilterState();
      update();
    });
  });

  form?.addEventListener("submit", function (event) {
    event.preventDefault();
    window.clearTimeout(updateTimer);
    update({ focusFirst: true });
  });

  resetButton?.addEventListener("click", function () {
    input.value = "";
    activeCategory = "all";
    updateFilterState();
    update();
    input.focus();
  });

  updateFilterState();
  update();
})();
