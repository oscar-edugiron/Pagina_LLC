# MEMORY.md — Estado y decisiones del proyecto LLC

Última actualización: **30 de noviembre de 2026** (rediseño editorial y contenido de Empresas y Eventos actualizado).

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

### Diseño (rediseño editorial, 30 nov 2026)

- Se abandonó el estilo de "tarjetas + degradados + sombras" porque se veía como plantilla genérica. Ahora es editorial y minimalista: líneas finas, radios contenidos (`0.25–0.75rem`), sombras casi nulas, espacios amplios y secciones de contraste en azul marino.
- Paleta (propuesta del cliente, cercana al logo): azul institucional `#0a2342`, rojo institucional `#d51030`, blanco cálido `#faf9f6`, texto principal `#181c24`, texto secundario `#697586`. Líneas cálidas `#e4e1da` / `#cfcbc2`. Todo vive en `css/variables.css`.
- Tipografía **Manrope** (400–800). Se probó Plus Jakarta Sans pero dejaba un hueco visible antes del punto en pesos gruesos; Outfit quedó descartada. Iconos: Material Symbols Outlined.
- Etiquetas `.kicker` / `.eyebrow`: línea roja corta + mayúsculas espaciadas. `.accent` para la palabra destacada en rojo. `.link-arrow` para enlaces de texto con subrayado animado.
- **Navbar** compacta (5rem → 4.25rem al hacer scroll), logo + nombre a la izquierda, CTA roja a la derecha. Desde 1100 px muestra Inicio, Nosotros, Cursos, Empresas, menú **"Más"** (Eventos y graduaciones, Preguntas frecuentes) y Contacto. En móvil el panel lista las 7 secciones numeradas.
- **Footer** azul marino con el lema grande "English for life." y columnas de enlaces, contacto y atención.
- **Hero de Inicio**: dos columnas, ~92svh; foto protagonista a sangre por la derecha (`assets/fotos/hero/inicio-principal.jpg`, docente + estudiante de espaldas), una sola tarjeta flotante "B2 en 2 años" y el lema en vertical (solo escritorio). Título revelado por líneas al cargar.
- **Hero interior compartido** (`.page-hero` en `components.css`): texto a la izquierda con datos discretos separados por líneas; a la derecha foto 4:5 (Nosotros, Cursos, Empresas) o panel con lista numerada `.line-list` (Eventos, Pre-inscripción, Contacto, Preguntas frecuentes). Ya no hay tarjetas con logo dentro del hero.
- **Línea de progreso** de 6 módulos (`.route-line` en `components.css`): horizontal desde 900 px y vertical en móvil, sobre `.section--dark`. Se usa en Inicio y en Cursos (`#ruta`). B2 es la meta; C1 aparece punteado como meta abierta.
- Animaciones: entrada del hero por CSS (sin depender de JS), aparición al hacer scroll con `[data-reveal]` y grupos escalonados `[data-reveal-group]`, parallax sutil con `[data-parallax]` (solo ≥768 px; usa la propiedad `translate` para no chocar con `transform`). Todo se desactiva con `prefers-reduced-motion`. Se quitaron las animaciones infinitas (pulso de WhatsApp y del pin del mapa).
- El botón flotante de WhatsApp sigue en verde de marca.
- No hay modo oscuro.

### Contenido

- Se eliminaron de la referencia todas las cifras, edades, horarios exactos, nombres, certificaciones, testimonios y fechas inventadas.
- Los textos no confirmados se marcan con `[PENDIENTE]` visible.
- No se muestran fotos falsas. Fotos reales optimizadas en `assets/fotos/hero/` (Inicio), `assets/fotos/home/` (secciones de Inicio) y `assets/fotos/paginas/` (heros interiores, banner de Eventos y galería de graduaciones). Las fotos de inicio e interiores muestran a los estudiantes de espaldas; solo se ven de frente docentes adultos.
- La galería de Eventos incluye 8 fotos de graduaciones con estudiantes identificables, publicadas con autorización del centro. Las demás tomas con rostros (grupo exterior, TV show completo, disfraces, estudiando) siguen sin publicarse; `originales/` no se publica. Los recortes 4:3 antiguos de `assets/fotos/hero/` (cursos, empresas, eventos, nosotros, inicio) ya no se usan, pero se conservan.
- **Nosotros** no inventa trayectoria, misión, visión, valores ni equipo: esos bloques quedan marcados como pendientes.
- **Cursos** muestra la ruta de 6 módulos y los costos confirmados. Los contenidos de cada módulo, los horarios exactos y el diseño final del diploma quedan marcados como pendientes.
- **Empresas** se limita a la oferta confirmada de capacitación en inglés para empresas; no inventa modalidades, contenidos, horarios, métricas, sectores ni certificaciones corporativas.
- **Eventos** presenta la agenda, la ruta hacia el diploma y la galería sin inventar fechas, lugares, promociones ni fotos; todo lo no confirmado queda `[PENDIENTE]`.
- **Contacto** usa solo los canales y datos aprobados; el punto exacto, las referencias y el horario administrativo quedan `[PENDIENTE]`.
- Se usan solo los datos aprobados en `AGENTS.md`.

### Formularios

- `js/forms.js` está activo en **Pre-inscripción** y **Contacto**.
- Valida campos obligatorios, grupos de radios, correo opcional, `pattern` y longitud; enfoca el primer error en orden del DOM.
- `data-wa-intro` define la introducción del resumen por WhatsApp; si no existe, se usa un texto genérico.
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
- `assets/img/logo.png`
- `assets/fotos/hero/` (`inicio-principal.jpg` y versión `-sm`; recortes 4:3 antiguos sin uso)
- `assets/fotos/home/` (aula panorámica y docente en la pizarra)
- `assets/fotos/paginas/` (heros 4:5 de Nosotros, Cursos y Empresas; banner de Eventos)
- `css/variables.css`
- `css/base.css`
- `css/components.css`
- `css/pages/inicio.css`
- `css/pages/nosotros.css`
- `css/pages/cursos.css`
- `css/pages/empresas.css`
- `css/pages/eventos.css`
- `css/pages/preguntas-frecuentes.css`
- `css/pages/preinscripcion.css`
- `css/pages/contacto.css`
- `pages/nosotros.html`
- `pages/cursos.html`
- `pages/empresas.html`
- `pages/eventos.html`
- `pages/preguntas-frecuentes.html`
- `pages/preinscripcion.html`
- `pages/contacto.html`
- `js/config.js`
- `js/components.js`
- `js/main.js`
- `js/faq.js`
- `js/forms.js` (activo en Pre-inscripción y Contacto)
- `AGENTS.md`
- `MEMORY.md`

El stub `css/pages/construccion.css` se eliminó al completar Contacto.

## 4. Qué incluye Inicio

- Hero editorial: "Aprende inglés. Transforma tu futuro.", descripción aprobada, botones "Pre-inscríbete ahora" y "Explora nuestros cursos", y tres datos discretos (6 módulos, sábados presenciales, hasta B2 con posibilidad de C1). Foto grande a sangre con tarjeta "B2 en 2 años".
- Declaración editorial del programa con enlaces a Nosotros y a la ruta.
- Ruta de aprendizaje en azul marino con la línea de progreso Cero → Módulos 1–6 → B2 → C1.
- Programas: foto grande + lista numerada (Niños, Jóvenes, Adultos, Empresas), sin `[PENDIENTE]` en las filas.
- "Lo que incluye estudiar en LLC": seis elementos confirmados en rejilla con líneas, sin tarjetas.
- Banda fotográfica a sangre con el lema "English for life." y parallax.
- Inversión: tabla tipográfica con L. 1,000 (matrícula) y L. 1,500 (mensualidad), pagos en el centro.
- Testimonios: dos tarjetas con las experiencias de Denisse Peireira y Sofia Martinez.
- Vista previa de preguntas frecuentes con `<details>` y CTA final.

## 5. Qué incluye Nosotros

- Hero con presentación institucional, datos confirmados y tarjeta de identidad con logo, foto de clase, lema y ubicación.
- Introducción con la ruta de 6 módulos, públicos y lema del centro.
- Seis elementos confirmados del programa.
- Tarjetas de misión, visión y valores marcadas `[PENDIENTE]`.
- Bloque de equipo docente con nombres, perfiles y fotos marcados `[PENDIENTE]`.
- Sección de instalaciones con A/C, áreas verdes y plataforma en línea.
- CTA final con pre-inscripción y WhatsApp.
- No se usaron fotos falsas ni textos institucionales inventados.

## 6. Qué incluye Cursos

- Hero con la ruta “De cero a B2, módulo a módulo”, datos del programa y tarjeta visual de 6 módulos con foto de clase.
- Ruta en azul marino con la línea de progreso compartida (Cero → 6 módulos de 4 meses → B2 → C1); contenidos de los módulos marcados `[PENDIENTE]`.
- Bloque de horario editorial: sábados en mañana o tarde, con la hora exacta marcada `[PENDIENTE]`.
- Cuatro públicos: niños, jóvenes, adultos y empresas; los detalles de la capacitación empresarial quedan pendientes.
- Costos confirmados: matrícula única de L. 1,000 y mensualidad de L. 1,500, pagaderos en el centro.
- Examen final y diploma, con una vista ilustrativa marcada `[PENDIENTE]` de diseño final.
- Pasos de pre-inscripción y una FAQ local con `<details>` nativo, sin JS adicional.
- CTA final con pre-inscripción y WhatsApp.

## 7. Qué incluye Empresas

- Hero con la oferta de capacitación en inglés para empresas de Choluteca y la zona sur, con foto de una clase; incluye libro InstaEnglish, vocabulario técnico del rubro, modalidad (LLC, empresa o en línea) y grupos desde 15 personas.
- Ficha de contacto con WhatsApp, correo, ubicación e información para la cotización.
- Checklist para orientar la consulta: empresa, objetivo, participantes, nivel y horario preferido.
- Datos confirmados del centro: oferta para empresas, aulas con A/C, áreas verdes y plataforma en línea.
- Tres pasos de contacto: escribir, compartir datos del equipo y recibir orientación.
- Seis preguntas frecuentes con `<details>` nativo, sin JS adicional; explican contenidos, modalidad, horarios, mínimo de participantes y certificado.
- CTA final con WhatsApp y página de contacto.
- No se publican formas de pago ni facturación; se acuerdan con la administración. No se agregaron estadísticas, sectores ni certificaciones no confirmadas.
- No se usa formulario en esta página; el formulario real se implementará en Contacto y Pre-inscripción.

## 8. Qué incluye Eventos

- Hero con eventos exclusivos para estudiantes de LLC, próximas fechas de diciembre y graduaciones al terminar el módulo 6, además de la foto real del letrero TV Show.
- Sección de calendario con los tres eventos de diciembre: Convivio navideño, Christmas Show y Secret Santa en inglés. Se muestra el mes; la fecha y hora exactas se avisan a cada grupo.
- Lista de lo que incluirá cada publicación: fecha y hora, lugar, detalles y fotos.
- Bloque de graduaciones con la ruta de 6 módulos, examen final y diploma que certifica el nivel alcanzado; la fecha y el lugar se anuncian a los estudiantes del módulo 6.
- Galería con 8 fotos reales de graduaciones, optimizadas en `assets/fotos/paginas/` y publicadas con autorización del centro.
- Tres canales de actualización: WhatsApp, Instagram y página de contacto.
- Cinco preguntas frecuentes con `<details>` nativo, sin JS adicional.
- CTA final con WhatsApp y contacto; las fechas y detalles se avisan a cada grupo.
- No se creó `js/eventos.js`: no hay calendario interactivo.

## 9. Qué incluye Preguntas frecuentes

- Hero con buscador, cuatro datos rápidos y acceso a las categorías.
- 25 preguntas con `<details>` nativo: Programa (5), Horarios (4), Costos (5), Inscripción (6), Diploma (3) y Empresas (2).
- `js/faq.js`: búsqueda en pregunta y respuesta, normalización de acentos, debounce de 120 ms, filtros por categoría, limpieza/reset y autoapertura cuando queda un solo resultado.
- El envío del buscador lleva el foco a la primera pregunta visible o al estado de resultados; el estado usa `aria-live`.
- Estado vacío con botón para limpiar la búsqueda y acceso directo a WhatsApp.
- Aside con contacto, datos aprobados y enlace a Cursos; CTA final.
- 12 datos no confirmados marcados `[PENDIENTE]`; no se inventaron edades, horarios exactos, políticas ni acreditaciones.

## 10. Qué incluye Pre-inscripción

- Hero con CTA al formulario, WhatsApp y datos confirmados: sin pagos en línea, confirmación por WhatsApp, sábados en mañana o tarde y 6 módulos de 4 meses.
- Tarjeta de registro con tres pasos, precios confirmados y enlace a WhatsApp.
- Formulario con nombre, público, horario, nivel, teléfono, correo opcional, empresa opcional, comentario, autorización y honeypot.
- Público y horario usan radio-cards; el nivel usa un select. No se piden edades, pagos, tarjetas ni datos sensibles.
- `forms.js` valida en orden del DOM, grupos de radios, correo opcional, `pattern` y longitud; enfoca el primer error.
- Éxito: envía el resumen a FormSubmit y limpia el formulario. Fallo: muestra un botón para enviar el resumen por WhatsApp.
- Aside con resumen del programa, precios, aviso de pagos presenciales, ayuda y enlace a Preguntas frecuentes.
- CTA final con WhatsApp y Preguntas frecuentes.
- No se inventaron fechas, horarios exactos, edades, políticas ni cobros en línea.

## 11. Qué incluye Contacto

- Hero con titulación y datos confirmados: ubicación, WhatsApp y clases sabatinas en mañana o tarde.
- Tarjeta de canales directos con los dos teléfonos, correo, ubicación y lema del centro.
- Formulario con nombre, teléfono, correo opcional, asunto, mensaje, autorización y honeypot.
- Validación con `forms.js`, `method="post"`, estado junto al botón y respaldo por WhatsApp con `data-wa-intro`.
- Mapa ilustrativo sin punto exacto inventado, enlace a Google Maps por búsqueda y aviso `[PENDIENTE]` de referencias para llegar.
- Información útil con clases sabatinas, aulas climatizadas, áreas verdes y plataforma en línea; horario administrativo `[PENDIENTE]`.
- CTA final hacia Pre-inscripción y Preguntas frecuentes.
- No se inventaron horarios administrativos, punto exacto, políticas ni respuestas.

## 12. Pruebas realizadas

### Rediseño editorial (30 nov 2026)

- Las 8 páginas probadas en iframes de 360, 390, 768, 1024, 1280 y 1440 px: sin scroll horizontal ni imágenes rotas.
- Sin errores de consola. Todas las rutas locales de CSS, JS e imágenes existen; el único 404 es `/favicon.ico`, que el navegador pide por su cuenta (las páginas declaran `logo.png`).
- Menú móvil: abre, bloquea el scroll, `aria-expanded` correcto, `Escape` cierra y devuelve el foco.
- Menú "Más": abre con clic o hover, marca la página activa y cierra con `Escape`.
- Buscador de Preguntas frecuentes y validación de Pre-inscripción (6 errores, foco en el nombre) siguen funcionando tras cambiar el hero.
- Conteo de `[PENDIENTE]` igual al anterior en todas las páginas, salvo Inicio (10 → 6) por unir los tres testimonios de relleno en uno.

### Actualización de contenido (30 nov 2026)

- Se reemplazaron los `[PENDIENTE]` de Empresas y Eventos por el contenido definitivo entregado por el cliente; ambas páginas quedan con 0 pendientes.
- Empresas: InstaEnglish + vocabulario técnico, modalidad en LLC, empresa o en línea, horarios y duración en cotización, grupos desde 15 personas y certificado.
- Eventos: tres actividades de diciembre (Convivio navideño, Christmas Show y Secret Santa en inglés) y graduaciones anunciadas a los estudiantes del módulo 6.
- Se optimizaron 8 fotos de graduaciones a 1200 px de ancho máximo (calidad 82) en `assets/fotos/paginas/eventos-graduacion-01.jpg` a `08.jpg`.
- Se ajustaron los títulos "Información en revisión" (Empresas) y "Agenda en preparación" (Eventos) para que coincidan con el contenido confirmado.

### Pruebas anteriores

- Servidor local en `http://localhost:8765/` con `python -m http.server 8765`.
- Todas las rutas principales y assets responden `200` (GET).
- Inicio probado en viewport real de 390 px y 1440 px.
- Logo transparente verificado en header, footer y tarjetas a 390 y 1440 px; se muestra completo, sin recorte circular, fondo ni sombra.
- Fotos de hero integradas en Inicio, Nosotros, Cursos, Empresas y Eventos; probadas en 390, 768, 1024 y 1440 px; 4:3 en móvil y recorte compacto de hasta `14rem` en desktop, sin deformación ni scroll horizontal.
- Etiqueta de foto movida arriba a la izquierda, con borde interior sutil; `object-position` por página: Inicio `50% 50%`, Nosotros `50% 58%`, Cursos `50% 50%`, Empresas `50% 52%`, Eventos `50% 65%`.
- Las 5 páginas con foto cargan todas sus imágenes; sin errores de consola, recursos 404 ni peticiones fallidas.
- Logos de tarjetas: Inicio `4.8rem`; Nosotros `4.7rem` (`4.1rem` móvil); Empresas/Eventos/Pre-inscripción `4rem` (`3.4rem` móvil); diploma `3.1rem`.
- **Nosotros** probado en 390, 768, 1024 y 1440 px.
- **Cursos** probado en 390, 768, 1024 y 1440 px.
- **Empresas** probado en 390, 768, 1024 y 1440 px.
- **Eventos** probado en 390, 768, 1024 y 1440 px.
- **Preguntas frecuentes** probado en 390, 768, 1024 y 1440 px.
- **Pre-inscripción** probado en 390, 768, 1024 y 1440 px.
- **Contacto** probado en 390, 600, 768, 1024, 1100, 1200 y 1440 px.
- Sin scroll horizontal en 390, 768 y 1024 px; en escritorio el ancho útil descuenta la barra de scroll.
- `document.documentElement.scrollWidth === window.innerWidth` en móvil (390 px).
- Un solo `<h1>` y jerarquía correcta en Nosotros, Cursos, Empresas, Eventos, Preguntas frecuentes, Pre-inscripción y Contacto.
- Sin imágenes rotas, recursos 404 ni errores de consola. Los logos con `loading="lazy"` se verificaron tras hacer scroll.
- Menú móvil:
  - Abre y cierra.
  - Actualiza `aria-expanded`.
  - Bloquea el scroll.
  - Cierra con `Escape` y devuelve el foco al botón de apertura.
  - Mantiene el foco dentro del panel.
- Header y footer aparecen correctamente en `/` y en `/pages/...`.
- Enlace activo correcto en Nosotros, Cursos, Empresas, Eventos, Preguntas frecuentes, Pre-inscripción y Contacto.
- El botón de WhatsApp se oculta mientras el menú móvil está abierto.
- Los 6 `[PENDIENTE]` de Nosotros, los 6 de Cursos, los 12 de Preguntas frecuentes y los 2 de Contacto son visibles; Empresas y Eventos ya no tienen.
- Cursos: 8 secciones, 6 módulos, 4 públicos y 5 preguntas; el acordeón nativo abre y rota el icono.
- Empresas: 6 secciones, 4 datos del centro, 3 pasos, 6 preguntas y 3 accesos de contacto; sin formulario ni restos de la página de construcción; 0 `[PENDIENTE]`.
- Eventos: 7 secciones, 5 preguntas, 8 fotos de galería y 3 canales de actualización; tres eventos de diciembre sin fechas exactas inventadas; 0 `[PENDIENTE]`.
- Preguntas frecuentes: 3 secciones, 6 grupos, 25 preguntas y 7 filtros; búsqueda, filtros, reset, estado vacío y autoapertura verificados.
- Preguntas frecuentes: envío del buscador con foco en la pregunta resultante; el menú móvil abre, cierra con `Escape` y devuelve el foco.
- Pre-inscripción: 3 secciones, 1 `<h1>`, 15 controles, 6 obligatorios, 7 radios, 1 select y 1 textarea; sin IDs duplicados ni controles sin etiqueta.
- Pre-inscripción: envío vacío marca 6 errores y enfoca el nombre; los grupos de radios marcan todos sus controles y se limpian al elegir; teléfono y correo inválidos se detectan; el correo opcional vacío no bloquea.
- Pre-inscripción: éxito y fallo simulados interceptando `fetch`; no se hizo ninguna petición real a FormSubmit. El éxito limpia el formulario y enfoca el estado; el fallo genera el enlace de WhatsApp con el resumen y mantiene los datos; el honeypot no envía.
- Pre-inscripción: el estado queda junto al botón de envío, el formulario usa `method="post"` y el teléfono tiene un `pattern` compatible con el modo `v` de Chrome.
- Pre-inscripción no tiene `[PENDIENTE]` propios; el footer conserva el horario de atención administrativa pendiente.
- Contacto: 3 secciones, 1 `<h1>`, 7 controles, 5 obligatorios, 1 select y 1 textarea; sin IDs duplicados, controles sin etiqueta ni referencias `aria-describedby` rotas.
- Contacto: envío vacío marca 5 errores y enfoca el nombre; nombre corto, teléfono, correo y mensaje inválidos se detectan; el correo opcional vacío no bloquea.
- Contacto: éxito y fallo simulados interceptando `fetch`; el éxito limpia el formulario y enfoca el estado; el fallo genera el enlace de WhatsApp con la introducción `data-wa-intro`, los datos se conservan y el honeypot no envía.
- Contacto: el correo del canal directo se mantiene en una línea entre 600 y 1440 px; el botón de respaldo queda en bloque dentro del estado.
- Contacto: menú móvil, cambio de foco, `Escape`, bloqueo de scroll, enlaces `tel:`, `mailto:`, WhatsApp y Google Maps verificados.
- Enlaces locales y assets de Nosotros, Cursos, Empresas, Eventos, Preguntas frecuentes, Pre-inscripción y Contacto revisados.

## 13. Pendientes de contenido

- Historia, misión, visión y valores.
- Nombres y perfiles del equipo docente.
- Confirmación de autorización de los dos testimonios publicados (Denisse Peireira y Sofia Martinez).
- Descripciones de los 6 módulos.
- Horarios exactos de las jornadas de mañana y tarde.
- Formas de pago y facturación de la capacitación empresarial (se acuerdan con la administración; no se publican en la web).
- Diseño final del diploma; por ahora es una vista ilustrativa.
- Fechas y horarios exactos de eventos y graduaciones (se avisan a cada grupo).
- Normas de asistencia, reposiciones y pagos.
- Rangos de edad por público y contenido exacto de la mensualidad.
- Política de descuentos, becas y devoluciones.
- Requisitos de inscripción, cambios de horario y reglas de nivelación.
- Acreditación externa del diploma y fecha de la próxima graduación.
- Punto exacto y referencias para llegar al centro.
- Horario de atención administrativa.
- URLs oficiales de Facebook, TikTok y YouTube.

## 14. Próximos pasos

1. Revisión final de accesibilidad, responsive, enlaces y `[PENDIENTE]`.
2. Agregar fechas y horas exactas a **Eventos** cuando el centro las comparta con cada grupo.
3. Blog: no iniciar hasta que el cliente lo autorice.

## 15. Notas para futuras sesiones

- Leer `AGENTS.md` antes de tocar archivos.
- No inventar contenido para “completar” una sección; usar `[PENDIENTE]`.
- No agregar edades, horarios exactos, estadísticas, certificaciones ni nombres.
- Mantener el orden CSS y de scripts.
- No recortar el logo en círculo ni aplicarle fondo: es triangular y transparente; usar `object-fit: contain`.
- Publicar solo fotos optimizadas de `assets/fotos/`; no usar `originales/`. La galería de Eventos tiene autorización para las fotos de graduaciones; no agregar otras tomas con menores identificables sin autorización.
- **Eventos** no usa JS: listas estáticas y `<details>` nativos; no crear `eventos.js` sin fechas exactas.
- **Preguntas frecuentes** usa `js/faq.js` con atributos `data-faq-*`; no duplicar esa lógica en otras páginas.
- **Pre-inscripción** y **Contacto** usan `js/forms.js`; mantener `data-form-status` cerca del botón de envío y probar el envío interceptando `fetch` para no mandar datos reales. `data-wa-intro` personaliza el respaldo por WhatsApp.
- Probar siempre en 390, 768, 1024 y 1440 px.
- Para secciones nuevas usar los patrones editoriales (`.kicker`, `.line-list`, `.route-line`, `.page-hero`, rejillas con líneas superiores) en lugar de tarjetas con sombra o degradados.
- Actualizar este archivo al terminar cada página.
- No hacer commit ni push sin autorización.
