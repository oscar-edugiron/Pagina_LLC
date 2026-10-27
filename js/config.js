/* =========================================================
   LLC — Configuración central
   Cambia aquí los datos de contacto, redes y el endpoint
   de formularios. Todo el sitio consume este objeto.
   ========================================================= */

window.LLC = {
  name: "Language Learning Center",
  shortName: "LLC",
  tagline: "English for life",

  phonePrimary: "8733-9114",
  phoneSecondary: "8733-7939",

  // Números en formato internacional para enlaces de WhatsApp y llamadas.
  whatsappPrimary: "50487339114",
  whatsappSecondary: "50487337939",

  email: "teachermarcio12@gmail.com",
  address: "Barrio Brisas del Sur, Choluteca, Honduras",

  // Mensaje que se abre por defecto en WhatsApp.
  whatsappMessage: "Hola, quiero información sobre los cursos de inglés de LLC.",

  /**
   * Formularios estáticos.
   * FormSubmit envía los datos al correo de administración.
   * La primera vez hay que activar el servicio desde el correo recibido.
   * Si el endpoint falla, forms.js ofrece enviar el resumen por WhatsApp.
   */
  formEndpoint: "https://formsubmit.co/ajax/teachermarcio12@gmail.com",

  social: {
    // [PENDIENTE] Reemplazar por las URLs oficiales cuando estén disponibles.
    facebook:
      "https://www.facebook.com/search/top?q=Centro%20de%20Idiomas%20Language%20Learning%20Center%20-%20LLC",
    instagram: "https://www.instagram.com/centrodeidiomas.choluteca/",
    tiktok: "https://www.tiktok.com/search?q=centrodeidiomas.choluteca",
    youtube:
      "https://www.youtube.com/results?search_query=Language+Learning+Center+Choluteca"
  }
};
