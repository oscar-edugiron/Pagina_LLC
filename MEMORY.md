# MEMORY.md — Estado y decisiones del proyecto LLC

Última actualización: **26 de octubre de 2026**.

## 1. Resumen

Sitio informativo estático para **Language Learning Center (LLC)**, Choluteca, Honduras.
Stack: HTML, CSS y JavaScript vanilla, sin frameworks ni build.
Lema: **English for life**.

## 2. Decisiones tomadas

### Arquitectura

- `index.html` en la raíz y páginas secundarias en `pages/`.
- Header, footer y WhatsApp se inyectan con `js/components.js`; no se duplican en cada HTML.
- `body[data-page]` identifica la página activa y `body[data-root]` resuelve rutas relativas.
- Se descartó usar `fetch` para partials porque el sitio debe funcionar con `file://`.
- No se usan módulos ES; los scripts se cargan con `defer` en orden.
- Cada página tendrá su propia hoja en `css/pages/`.

### Diseño

- Paleta extraída directamente del logo:
  - Rojo principal `#e6182f`, rojo oscuro `#b31224`, rojo profundo `#8d0a19`, rojo suave `#fde8eb`.
  - Azul principal `#273584`, azul oscuro `#1b2666`, azul medio `#1e5dae`, azul suave `#e8edff`.
- Tipografía **Outfit** (Google Fonts) e iconos **Material Symbols Outlined**.
- El logo es un PNG cuadrado con fondo negro. Se muestra con `border-radius: 50%` y `object-fit: cover`; esto deja un aro negro que funciona como marco.
- El diseño es claro y luminoso, con tarjetas redondeadas, degradados suaves y acentos rojo/azul.
- El botón flotante de WhatsApp usa el verde de marca; el resto del sitio se mantiene en rojo/azul.
- No hay modo oscuro.

### Contenido

- Se eliminaron de la referencia todas las cifras, edades, horarios exactos, nombres, certificaciones, testimonios y fechas inventadas.
- Los textos no confirmados se marcan con `[PENDIENTE]` visible.
- No se muestran fotos falsas. Las secciones de imagen quedan como placeholders hasta recibir material real.
- **Nosotros** no inventa trayectoria, misión, visión, valores ni equipo: esos bloques quedan marcados como pendientes.
- **Cursos** muestra la ruta de 6 módulos y los costos confirmados. Los contenidos de cada módulo, los horarios exactos y el diseño final del diploma quedan marcados como pendientes.
- **Empresas** se limita a la oferta confirmada de capacitación en inglés para empresas; no inventa modalidades, contenidos, horarios, métricas, sectores ni certificaciones corporativas.
- **Eventos** presenta la agenda, la ruta hacia el diploma y la galería sin inventar fechas, lugares, promociones ni fotos; todo lo no confirmado queda `[PENDIENTE]`.
- Se usan solo los datos aprobados en `AGENTS.md`.

### Formularios

- `js/forms.js` está creado pero todavía no se usa en ninguna página.
- Endpoint de FormSubmit en `js/config.js`: `https://formsubmit.co/ajax/teachermarcio12@gmail.com`.
- Requiere activación la primera vez desde el correo de administración.
- Si el envío falla, el formulario muestra un botón de respaldo para enviar el resumen por WhatsApp.
- No se cobra nada en línea; los pagos son presenciales en el centro.

### Redes sociales

- Instagram apunta a `@centrodeidiomas.choluteca`.
- Facebook, TikTok y YouTube no tienen URL oficial. Por ahora `config.js` usa URLs de búsqueda para no dejar enlaces muertos. **Reemplazar por los enlaces oficiales cuando el cliente los entregue.**

## 3. Archivos implementados

### Completos

- `index.html`
- `css/variables.css`
- `css/base.css`
- `css/components.css`
- `css/pages/inicio.css`
- `css/pages/nosotros.css`
- `css/pages/cursos.css`
- `css/pages/empresas.css`
- `css/pages/eventos.css`
- `css/pages/preguntas-frecuentes.css`
- `pages/nosotros.html`
- `pages/cursos.html`
- `pages/empresas.html`
- `pages/eventos.html`
- `pages/preguntas-frecuentes.html`
- `js/config.js`
- `js/components.js`
- `js/main.js`
- `js/faq.js`
- `js/forms.js` (motor listo, sin formularios conectados)
- `AGENTS.md`
- `MEMORY.md`

### Temporales

- `pages/preinscripcion.html`
- `pages/contacto.html`
- `css/pages/construccion.css`

Pre-inscripción y Contacto muestran un aviso de “en construcción” con header y footer funcionales. Se reemplazarán una por una.

## 4. Qué incluye Inicio

- Hero con propuesta “B2 en 2 años”, ruta de 6 módulos y tarjeta visual.
- CTA de pre-inscripción y WhatsApp.
- Franja resumen de la ruta: cero → 6 módulos → 4 meses c/u → B2/C1.
- Cuatro públicos: niños, jóvenes, adultos y empresas.
- Seis beneficios confirmados del programa.
- Resumen del programa y tarjeta de precios (L. 1,000 / L. 1,500).
- Tres testimonios marcados `[PENDIENTE]`.
- Vista previa de preguntas frecuentes con respuestas confirmadas.
- CTA final y footer completo.
- Enlace activo del header, menú móvil, WhatsApp flotante y animaciones con `prefers-reduced-motion`.

## 5. Qué incluye Nosotros

- Hero con presentación institucional, datos confirmados y tarjeta de identidad con logo, lema y ubicación.
- Introducción con la ruta de 6 módulos, públicos y lema del centro.
- Seis elementos confirmados del programa.
- Tarjetas de misión, visión y valores marcadas `[PENDIENTE]`.
- Bloque de equipo docente con nombres, perfiles y fotos marcados `[PENDIENTE]`.
- Sección de instalaciones con A/C, áreas verdes y plataforma en línea.
- CTA final con pre-inscripción y WhatsApp.
- No se usaron fotos falsas ni textos institucionales inventados.

## 6. Qué incluye Cursos

- Hero con la ruta “De cero a B2, módulo a módulo”, datos del programa y tarjeta visual de 6 módulos.
- Ruta de aprendizaje con punto de partida, meta B2 y C1 como nivel extra.
- Seis tarjetas de módulos de 4 meses, con los contenidos marcados `[PENDIENTE]`.
- Horarios presenciales de sábado en mañana o tarde, con la hora exacta marcada `[PENDIENTE]`.
- Cuatro públicos: niños, jóvenes, adultos y empresas; los detalles de la capacitación empresarial quedan pendientes.
- Costos confirmados: matrícula única de L. 1,000 y mensualidad de L. 1,500, pagaderos en el centro.
- Examen final y diploma, con una vista ilustrativa marcada `[PENDIENTE]` de diseño final.
- Pasos de pre-inscripción y una FAQ local con `<details>` nativo, sin JS adicional.
- CTA final con pre-inscripción y WhatsApp.

## 7. Qué incluye Empresas

- Hero con la oferta de capacitación en inglés para empresas de Choluteca y la zona sur.
- Ficha de contacto con WhatsApp, correo, ubicación y estado de la información empresarial.
- Checklist para orientar la consulta: empresa, objetivo, participantes, nivel y horario preferido.
- Datos confirmados del centro: oferta para empresas, aulas con A/C, áreas verdes y plataforma en línea.
- Tres pasos de contacto: escribir, compartir datos del equipo y recibir orientación.
- Seis preguntas frecuentes con `<details>` nativo, sin JS adicional.
- CTA final con WhatsApp y página de contacto.
- No se agregaron modalidades, contenidos, horarios, estadísticas, sectores ni certificaciones no confirmadas.
- No se usa formulario en esta página; el formulario real se implementará en Contacto y Pre-inscripción.

## 8. Qué incluye Eventos

- Hero con la agenda en preparación, datos confirmados del cierre del programa y tarjeta visual sin fechas inventadas.
- Sección de calendario con estado `[PENDIENTE]` para fecha, lugar y detalles; no hay eventos ni horarios falsos.
- Lista de lo que incluirá cada publicación: fecha y hora, lugar, detalles y fotos.
- Bloque de graduaciones con la ruta de 6 módulos, examen final y diploma que certifica el nivel alcanzado.
- Galería de placeholders sin fotos falsas; las imágenes reales quedan `[PENDIENTE]`.
- Tres canales de actualización: WhatsApp, Instagram y página de contacto.
- Cinco preguntas frecuentes con `<details>` nativo, sin JS adicional.
- CTA final con WhatsApp y contacto.
- No se creó `js/eventos.js`: no hay calendario interactivo hasta que existan fechas confirmadas.

## 9. Qué incluye Preguntas frecuentes

- Hero con buscador, cuatro datos rápidos y acceso a las categorías.
- 25 preguntas con `<details>` nativo: Programa (5), Horarios (4), Costos (5), Inscripción (6), Diploma (3) y Empresas (2).
- `js/faq.js`: búsqueda en pregunta y respuesta, normalización de acentos, debounce de 120 ms, filtros por categoría, limpieza/reset y autoapertura cuando queda un solo resultado.
- El envío del buscador lleva el foco a la primera pregunta visible o al estado de resultados; el estado usa `aria-live`.
- Estado vacío con botón para limpiar la búsqueda y acceso directo a WhatsApp.
- Aside con contacto, datos aprobados y enlace a Cursos; CTA final.
- 12 datos no confirmados marcados `[PENDIENTE]`; no se inventaron edades, horarios exactos, políticas ni acreditaciones.

## 10. Pruebas realizadas

- Servidor local en `http://localhost:8765/` con `python -m http.server 8765`.
- Todas las rutas principales y assets responden `200` (HEAD).
- Inicio probado en viewport real de 390 px y 1440 px.
- **Nosotros** probado en 390, 768, 1024 y 1440 px.
- **Cursos** probado en 390, 768, 1024 y 1440 px.
- **Empresas** probado en 390, 768, 1024 y 1440 px.
- **Eventos** probado en 390, 768, 1024 y 1440 px.
- **Preguntas frecuentes** probado en 390, 768, 1024 y 1440 px.
- Sin scroll horizontal en 390, 768 y 1024 px; en escritorio el ancho útil descuenta la barra de scroll.
- `document.documentElement.scrollWidth === window.innerWidth` en móvil (390 px).
- Un solo `<h1>` y jerarquía correcta en Nosotros, Cursos, Empresas, Eventos y Preguntas frecuentes.
- Sin imágenes rotas, recursos 404 ni errores de consola. Los logos con `loading="lazy"` se verificaron tras hacer scroll.
- Menú móvil:
  - Abre y cierra.
  - Actualiza `aria-expanded`.
  - Bloquea el scroll.
  - Cierra con `Escape` y devuelve el foco al botón de apertura.
  - Mantiene el foco dentro del panel.
- Header y footer aparecen correctamente en `/` y en `/pages/...`.
- Enlace activo correcto en Nosotros, Cursos, Empresas, Eventos y Preguntas frecuentes.
- El botón de WhatsApp se oculta mientras el menú móvil está abierto.
- Los 7 `[PENDIENTE]` de Nosotros, los 7 de Cursos, los 8 de Empresas, los 12 de Eventos y los 12 de Preguntas frecuentes son visibles.
- Cursos: 8 secciones, 6 módulos, 4 públicos y 5 preguntas; el acordeón nativo abre y rota el icono.
- Empresas: 6 secciones, 4 datos del centro, 3 pasos, 6 preguntas y 3 accesos de contacto; sin formulario ni restos de la página de construcción.
- Eventos: 7 secciones, 5 preguntas, 3 tarjetas de galería y 3 canales de actualización; sin fechas, fotos ni calendario inventados.
- Preguntas frecuentes: 3 secciones, 6 grupos, 25 preguntas y 7 filtros; búsqueda, filtros, reset, estado vacío y autoapertura verificados.
- Preguntas frecuentes: envío del buscador con foco en la pregunta resultante; el menú móvil abre, cierra con `Escape` y devuelve el foco.
- Enlaces locales y assets de Nosotros, Cursos, Empresas, Eventos y Preguntas frecuentes revisados.

## 11. Pendientes de contenido

- Historia, misión, visión y valores.
- Nombres y perfiles del equipo docente.
- Testimonios reales y autorización de uso.
- Descripciones de los 6 módulos.
- Horarios exactos de las jornadas de mañana y tarde.
- Detalles de la capacitación para empresas: contenidos, modalidad, horarios y condiciones.
- Diseño final del diploma; por ahora es una vista ilustrativa.
- Fechas, horarios y detalles de eventos y graduaciones.
- Normas de asistencia, reposiciones y pagos.
- Rangos de edad por público y contenido exacto de la mensualidad.
- Política de descuentos, becas y devoluciones.
- Requisitos de inscripción, cambios de horario y reglas de nivelación.
- Acreditación externa del diploma y fecha de la próxima graduación.
- Fotos reales del centro, clases y graduaciones.
- Horario de atención administrativa.
- URLs oficiales de Facebook, TikTok y YouTube.

## 12. Próximos pasos

1. Implementar **Pre-inscripción** con formulario real.
2. Implementar **Contacto** con formulario y mapa.
3. Agregar calendario a **Eventos** solo cuando existan fechas confirmadas.
4. Revisión final de accesibilidad, responsive, enlaces y `[PENDIENTE]`.
5. Blog: no iniciar hasta que el cliente lo autorice.

## 13. Notas para futuras sesiones

- Leer `AGENTS.md` antes de tocar archivos.
- No inventar contenido para “completar” una sección; usar `[PENDIENTE]`.
- No agregar edades, horarios exactos, estadísticas, certificaciones ni nombres.
- Mantener el orden CSS y de scripts.
- **Eventos** no usa JS: `<details>` nativo y estados `[PENDIENTE]`; no crear `eventos.js` sin fechas reales.
- **Preguntas frecuentes** usa `js/faq.js` con atributos `data-faq-*`; no duplicar esa lógica en otras páginas.
- Probar siempre en 390, 768, 1024 y 1440 px.
- Actualizar este archivo al terminar cada página.
- No hacer commit ni push sin autorización.
