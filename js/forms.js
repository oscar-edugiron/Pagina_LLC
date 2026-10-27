/* =========================================================
   LLC — Formularios
   Validación común y envío a FormSubmit con respaldo por
   WhatsApp. No se procesan pagos en línea.
   ========================================================= */

(function () {
  "use strict";

  const config = window.LLC || {};
  const endpoint = config.formEndpoint || "";
  const whatsappNumber = config.whatsappPrimary || "50487339114";
  const forms = document.querySelectorAll("[data-llc-form]");

  if (!forms.length) return;

  const defaultSuccess =
    "¡Gracias por escribirnos! La administración revisará tu mensaje y te confirmará por WhatsApp.";

  const fieldWrap = (input) => input.closest(".field") || input.closest(".checkbox");

  const getLabel = (input) => {
    if (input.dataset.label) return input.dataset.label;

    const wrap = input.closest(".field");
    const label = wrap ? wrap.querySelector(".field__label") : null;
    if (label) return label.textContent.replace(/\*/g, "").trim();

    const group = input.closest("fieldset");
    const legend = group ? group.querySelector("legend") : null;
    if (legend) return legend.textContent.replace(/\*/g, "").trim();

    return input.name;
  };

  const setError = (input, message) => {
    const wrap = fieldWrap(input);
    if (!wrap) return;

    wrap.classList.add("has-error");
    const error = wrap.querySelector(".field__error");
    if (error) error.textContent = message;
    input.setAttribute("aria-invalid", "true");
  };

  const clearError = (input) => {
    const wrap = fieldWrap(input);
    if (!wrap) return;

    wrap.classList.remove("has-error");
    input.removeAttribute("aria-invalid");
  };

  const validateForm = (form) => {
    let firstInvalid = null;
    const radioGroups = new Map();
    const checkedGroups = new Set();

    form.querySelectorAll('input[type="radio"][name]').forEach((input) => {
      const group = radioGroups.get(input.name) || [];
      group.push(input);
      radioGroups.set(input.name, group);
    });

    form.querySelectorAll("input, select, textarea").forEach((input) => {
      if (input.type === "radio") {
        if (!input.name || checkedGroups.has(input.name)) return;

        checkedGroups.add(input.name);
        const group = radioGroups.get(input.name) || [input];
        if (!group.some((radio) => radio.required)) return;

        if (group.some((radio) => radio.checked)) {
          group.forEach(clearError);
          return;
        }

        const target = group.find((radio) => radio.required) || group[0];
        const message = target.dataset.errorRequired || "Selecciona una opción.";
        group.forEach((radio) => setError(radio, message));
        if (!firstInvalid) firstInvalid = target;
        return;
      }

      if (input.type === "hidden" || input.disabled) return;

      const value =
        input.type === "checkbox"
          ? input.checked
            ? input.value
            : ""
          : input.value.trim();

      if (!input.required && !value) {
        clearError(input);
        return;
      }

      if (input.required && !value) {
        setError(input, input.dataset.errorRequired || "Este campo es obligatorio.");
        if (!firstInvalid) firstInvalid = input;
        return;
      }

      if (input.type === "email" && input.validity.typeMismatch) {
        setError(input, input.dataset.errorEmail || "Escribe un correo válido.");
        if (!firstInvalid) firstInvalid = input;
        return;
      }

      if (
        input.validity.patternMismatch ||
        input.validity.tooShort ||
        (input.minLength > 0 && value.length < input.minLength)
      ) {
        setError(
          input,
          input.dataset.errorPattern || "Revisa el formato de este campo."
        );
        if (!firstInvalid) firstInvalid = input;
        return;
      }

      clearError(input);
    });

    if (firstInvalid) {
      firstInvalid.focus();
      const wrap = fieldWrap(firstInvalid);
      if (wrap) wrap.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }

    return true;
  };

  const setStatus = (form, message, type) => {
    const status = form.querySelector("[data-form-status]");
    if (!status) return;

    status.className = "form-status is-visible";
    if (type === "success") status.classList.add("is-success");
    if (type === "error") status.classList.add("is-error");
    status.textContent = message;

    if (!status.hasAttribute("tabindex")) status.setAttribute("tabindex", "-1");
    status.focus({ preventScroll: true });
  };

  const hideStatus = (form) => {
    const status = form.querySelector("[data-form-status]");
    if (!status) return;
    status.className = "form-status";
    status.textContent = "";
  };

  const buildWhatsAppMessage = (form, entries) => {
    const formName = form.dataset.llcForm || "consulta";
    const intro =
      form.dataset.waIntro || `Hola LLC, quiero enviar esta ${formName}:`;
    const lines = entries.map(([label, value]) => `${label}: ${value}`);
    return [intro, "", ...lines].join("\n");
  };

  const showWhatsAppFallback = (form, entries, reason) => {
    const status = form.querySelector("[data-form-status]");
    if (!status) return;

    const message = buildWhatsAppMessage(form, entries);
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    status.className = "form-status is-visible is-error";
    status.textContent =
      reason ||
      "No pudimos enviar el formulario en este momento. Puedes enviar los datos por WhatsApp.";

    const link = document.createElement("a");
    link.className = "btn btn--whatsapp btn--sm";
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "Enviar por WhatsApp";
    status.appendChild(link);

    if (!status.hasAttribute("tabindex")) status.setAttribute("tabindex", "-1");
    status.focus({ preventScroll: true });
  };

  forms.forEach((form) => {
    form.noValidate = true;

    const clearTargetError = (target) => {
      if (!target.matches("input, select, textarea")) return;

      if (target.type === "radio" && target.name) {
        form
          .querySelectorAll(
            `input[type="radio"][name="${CSS.escape(target.name)}"]`
          )
          .forEach(clearError);
        return;
      }

      clearError(target);
    };

    form.addEventListener("input", (event) => clearTargetError(event.target));
    form.addEventListener("change", (event) => clearTargetError(event.target));

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      hideStatus(form);

      if (!validateForm(form)) return;

      const honey = form.querySelector('[name="_honey"]');
      if (honey && honey.value.trim() !== "") return;

      const formData = new FormData(form);
      formData.delete("_honey");

      const entries = [];
      formData.forEach((value, key) => {
        if (!value || !String(value).trim()) return;

        const input = form.querySelector(`[name="${CSS.escape(key)}"]`);
        const label = input ? getLabel(input) : key;
        entries.push([label, String(value).trim()]);
      });

      if (!entries.length) {
        setStatus(form, "Completa la información antes de enviar.", "error");
        return;
      }

      const submitButton = form.querySelector('[type="submit"]');
      const originalText = submitButton ? submitButton.innerHTML : "";
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Enviando…";
      }

      if (!endpoint) {
        showWhatsAppFallback(
          form,
          entries,
          "El envío por correo no está configurado. Puedes enviar los datos por WhatsApp."
        );
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalText;
        }
        return;
      }

      const nameInput = form.querySelector(
        '[name="nombre"], [name="Nombre"], [name="name"]'
      );
      const companyInput = form.querySelector('[name="empresa"]');
      const senderName = nameInput
        ? nameInput.value.trim()
        : companyInput
          ? companyInput.value.trim()
          : "";

      const payload = Object.fromEntries(entries);
      payload._subject = `LLC — ${form.dataset.llcForm || "consulta"} — ${
        senderName || "Nuevo mensaje"
      }`;
      payload._template = "table";
      payload._captcha = "false";

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error("No se pudo enviar el formulario.");

        form.reset();
        form.querySelectorAll(".has-error").forEach((element) => {
          element.classList.remove("has-error");
        });
        setStatus(form, form.dataset.successMessage || defaultSuccess, "success");
      } catch (error) {
        showWhatsAppFallback(form, entries);
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.innerHTML = originalText;
        }
      }
    });
  });
})();
