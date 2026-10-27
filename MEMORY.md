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
- `pages/nosotros.html`
- `js/config.js`
- `js/components.js`
- `js/main.js`
- `js/forms.js` (motor listo, sin formularios conectados)
- `AGENTS.md`
- `MEMORY.md`

### Temporales

- `pages/cursos.html`
- `pages/empresas.html`
- `pages/eventos.html`
- `pages/preguntas-frecuentes.html`
- `pages/preinscripcion.html`
- `pages/contacto.html`
- `css/pages/construccion.css`

Estas páginas muestran un aviso de “en construcción” con header y footer funcionales. Se reemplazarán una por una.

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

## 6. Pruebas realizadas

- Servidor local en `http://localhost:8765/` con `python -m http.server 8765`.
- Todas las rutas principales y assets responden `200` (HEAD).
- Inicio probado en viewport real de 390 px y 1440 px.
- **Nosotros** probado en 390, 768, 1024 y 1440 px.
- Sin scroll horizontal en 390, 768 y 1024 px; en escritorio el ancho útil descuenta la barra de scroll.
- `document.documentElement.scrollWidth === window.innerWidth` en móvil (390 px).
- Un solo `<h1>` y jerarquía correcta en Nosotros.
- Sin imágenes rotas, recursos 404 ni errores de consola.
- Menú móvil:
  - Abre y cierra.
  - Actualiza `aria-expanded`.
  - Bloquea el scroll.
  - Cierra con `Escape` y devuelve el foco al botón de apertura.
  - Mantiene el foco dentro del panel.
- Header y footer aparecen correctamente en `/` y en `/pages/...`.
- Enlace activo correcto en Nosotros.
- El botón de WhatsApp se oculta mientras el menú móvil está abierto.
- Los 7 `[PENDIENTE]` de Nosotros son visibles.
- Enlaces locales y assets de la página revisados.

## 7. Pendientes de contenido

- Historia, misión, visión y valores.
- Nombres y perfiles del equipo docente.
- Testimonios reales y autorización de uso.
- Descripciones de los 6 módulos.
- Fechas, horarios y detalles de eventos y graduaciones.
- Normas de asistencia, reposiciones y pagos.
- Fotos reales del centro, clases y graduaciones.
- Horario de atención administrativa.
- URLs oficiales de Facebook, TikTok y YouTube.

## 8. Próximos pasos

1. Implementar **Cursos**.
2. Implementar **Empresas**.
3. Implementar **Eventos y graduaciones** con calendario y galería.
4. Implementar **Preguntas frecuentes** con buscador y acordeón.
5. Implementar **Pre-inscripción** con formulario real.
6. Implementar **Contacto** con formulario y mapa.
7. Revisión final de accesibilidad, responsive, enlaces y `[PENDIENTE]`.
8. Blog: no iniciar hasta que el cliente lo autorice.

## 9. Notas para futuras sesiones

- Leer `AGENTS.md` antes de tocar archivos.
- No inventar contenido para “completar” una sección; usar `[PENDIENTE]`.
- No agregar edades, horarios exactos, estadísticas, certificaciones ni nombres.
- Mantener el orden CSS y de scripts.
- Probar siempre en 390, 768, 1024 y 1440 px.
- Actualizar este archivo al terminar cada página.
- No hacer commit ni push sin autorización.
