# AGENTS.md — Instrucciones del proyecto LLC

Este archivo explica cómo trabajar en el sitio web de **Language Learning Center (LLC)**. Leerlo completo antes de modificar cualquier archivo.

## 1. Contexto del proyecto

- **Cliente:** Language Learning Center (LLC), centro de idiomas en Choluteca, Honduras.
- **Especialidad:** enseñanza de inglés.
- **Lema:** `English for life`.
- **Idioma del sitio:** español, con algunas frases cortas en inglés (como el lema).
- **Objetivo:** sitio informativo con páginas de inicio, nosotros, cursos, empresas, eventos y graduaciones, preguntas frecuentes, pre-inscripción y contacto. Un blog se agregará más adelante.
- **Público:** niños, jóvenes, adultos y empresas de Choluteca y la zona sur de Honduras.

## 2. Stack y restricciones técnicas

- **Solo HTML5, CSS3 y JavaScript vanilla.**
- **Prohibido:** React, Vue, Angular, Bootstrap, Tailwind, jQuery, Sass/Less, PHP, generadores de sitios y cualquier framework de UI.
- **No hay build, bundler ni `package.json`.** El sitio debe funcionar abriendo los archivos o desde un hosting estático.
- No agregar dependencias externas sin autorización. Actualmente solo se usan Google Fonts:
  - `Manrope` (400–800) para texto y títulos.
  - `Material Symbols Outlined` para iconos.
- No usar estilos inline salvo casos excepcionales justificados.
- No usar `innerHTML` con datos de usuario sin escapar. Los textos del sitio son estáticos.
- Mantener el código comentado en español, con secciones claras y nombres descriptivos.

## 3. Estructura de archivos

```text
C:\Pagina_LLC\
├─ index.html                     → Inicio (raíz)
├─ pages\
│  ├─ nosotros.html
│  ├─ cursos.html
│  ├─ empresas.html
│  ├─ eventos.html
│  ├─ preguntas-frecuentes.html
│  ├─ preinscripcion.html
│  └─ contacto.html
├─ css\
│  ├─ variables.css               → tokens de diseño
│  ├─ base.css                    → reset, tipografía, utilidades
│  ├─ components.css              → header, footer, botones, cards, formularios
│  └─ pages\
│     ├─ inicio.css
│     ├─ nosotros.css
│     ├─ cursos.css
│     ├─ empresas.css
│     ├─ eventos.css
│     ├─ preguntas-frecuentes.css
│     ├─ preinscripcion.css
│     ├─ contacto.css
│     └─ (una hoja por página cuando se implemente)
├─ js\
│  ├─ config.js                   → datos de contacto, redes y endpoint de formularios
│  ├─ components.js               → header, footer, WhatsApp y menú móvil
│  ├─ main.js                     → año, sombra del header y animaciones
│  ├─ forms.js                    → validación y envío de formularios
│  ├─ faq.js                      → búsqueda, filtros y accesibilidad de Preguntas frecuentes
│  └─ eventos.js                  → no creado; solo si se agrega un calendario con fechas confirmadas
├─ assets\
│  ├─ img\logo.png                → logo oficial transparente
│  └─ fotos\                      → fotos optimizadas para el sitio
│     ├─ hero\                    → foto principal de Inicio (4:5) y recortes 4:3 antiguos
│     ├─ home\                    → fotos de las secciones de Inicio
│     └─ paginas\                 → heros interiores (4:5), banner de Eventos y galería de graduaciones
├─ originales\                    → material original, no publicar
├─ referencia\                    → pantallas de Stitch (solo guía, no publicar)
├─ AGENTS.md
└─ MEMORY.md
```

### Reglas de rutas

- `index.html` está en la raíz y usa `data-root=""`.
- Todo archivo dentro de `pages/` usa `data-root="../"`.
- Los enlaces se construyen con `data-root` en `components.js`; no escribir rutas absolutas (`/css/...`) ni rutas que solo funcionen desde una ubicación.
- Cada página debe declarar:
  - `<body data-page="id-de-la-pagina" data-root="../">` (o `""` en Inicio).
- IDs de página usados por la navegación:
  - `inicio`, `nosotros`, `cursos`, `empresas`, `eventos`, `preguntas-frecuentes`, `preinscripcion`, `contacto`.

## 4. Arquitectura compartida

### Header, footer y WhatsApp

- **No duplicar header ni footer en el HTML de cada página.**
- `js/components.js` genera e inyecta:
  - Header con navegación, menú desplegable "Más" (Eventos y Preguntas frecuentes, desde 1100 px), teléfono (desde 1360 px), CTA de pre-inscripción y menú móvil.
  - Footer con enlaces, contacto, redes y año dinámico.
  - Botón flotante de WhatsApp.
- Cada página solo necesita:
  ```html
  <div id="site-header"></div>
  ...
  <div id="site-footer"></div>
  <script src="js/config.js" defer></script>
  <script src="js/components.js" defer></script>
  <script src="js/main.js" defer></script>
  ```
  En páginas usar `../js/...`.
- El orden de scripts importa: `config.js` → `components.js` → `main.js` → JS de la página.
- No reemplazar este sistema por `fetch` de partials: se rompe al abrir el sitio con `file://`.
- El menú móvil tiene manejo de foco, cierre con `Escape`, bloqueo de scroll y `aria-expanded`.

### JavaScript

- `config.js`: única fuente para teléfonos, WhatsApp, correo, dirección, redes, mensaje de WhatsApp y `formEndpoint`.
- `components.js`: componentes globales. No meter aquí lógica exclusiva de una página.
- `main.js`: comportamiento global: header compacto al hacer scroll, aparición con `[data-reveal]`, retraso escalonado con `[data-reveal-group]` y parallax sutil con `[data-parallax="0.05"]` (solo ≥768 px y sin `prefers-reduced-motion`). No duplicar observers o listeners por página.
- `forms.js`: se activa en cualquier `<form data-llc-form="...">`.
  - Añadir `data-form-status` dentro del formulario para mensajes de éxito/error.
  - Añadir `<input type="text" name="_honey" ...>` como trampa antispam.
  - Los campos obligatorios usan `required`; el JS agrega clases de error.
  - Valida grupos de radios, campos opcionales vacíos, correo, `pattern` y `minlength`; enfoca el primer error y conserva un resumen por WhatsApp si falla el envío.
  - `data-wa-intro` personaliza la introducción del resumen por WhatsApp; si falta, se usa un texto genérico.
- `faq.js`: búsqueda por texto y filtros por categoría en Preguntas frecuentes. Usa debounce, estados con `aria-live`, limpieza/reset y foco en el resultado; no usa módulos ES.
- `eventos.js` no se creó: Eventos usa `<details>` nativo y no necesita calendario mientras no haya fechas confirmadas.
- No usar módulos ES (`import/export`) porque el sitio debe funcionar con `file://`.

### CSS

- Orden de carga obligatorio:
  1. `variables.css`
  2. `base.css`
  3. `components.css`
  4. `css/pages/nombre-pagina.css`
- `variables.css` contiene colores, tipografías, espaciados, radios, sombras, header y z-index. No hardcodear colores nuevos si ya existe un token.
- `base.css` contiene reset, tipografía base, `.container`, `.section`, utilidades y estilos de `[PENDIENTE]`.
- `components.css` contiene todo lo reutilizable, incluido el hero interior compartido (`.page-hero`, `.page-hero__media`, `.page-hero__aside`), la lista numerada `.line-list` y la línea de progreso de 6 módulos (`.route-line`).
- Cada página tiene su propio CSS en `css/pages/`. Evitar estilos de una página en `components.css`.
- Nomenclatura tipo BEM: `.bloque`, `.bloque__elemento`, `.bloque--variante`.
- Mobile-first. Breakpoints principales: 600, 760/900, 960, 1024, 1200 y 1280 px.
- Respetar `prefers-reduced-motion`.

## 5. Reglas de contenido (CRÍTICAS)

Usar **solo** la información aprobada. No inventar datos, cifras, fechas, nombres, edades, certificaciones ni políticas.

### Datos aprobados

- Programa de inglés para **niños, jóvenes y adultos**, y **capacitación para empresas**.
- **6 módulos de 4 meses cada uno**, aproximadamente **2 años**.
- De **cero a B2**; **C1 para quienes más se esfuerzan**.
- Clases **presenciales los sábados**, en la **mañana o en la tarde**.
- **Matrícula:** pago único de **L. 1,000**.
- **Mensualidad:** **L. 1,500**.
- **Examen final** y **diploma que certifica el nivel alcanzado**.
- **Plataforma en línea** para practicar en casa.
- **Aulas con aire acondicionado** y **áreas verdes**.
- Ubicación: **Barrio Brisas del Sur, Choluteca, Honduras**.
- Teléfonos y WhatsApp: **8733-9114** y **8733-7939**.
- Correo: **teachermarcio12@gmail.com**.
- Redes:
  - Facebook: “Centro de Idiomas Language Learning Center – LLC”.
  - Instagram: `@centrodeidiomas.choluteca`.
  - TikTok y YouTube (sin URL oficial proporcionada).
- Lema: **English for life**.

### Fotos

- Usar solo imágenes optimizadas de `assets/fotos/`; no publicar archivos de `originales/`.
- No publicar fotos con rostros identificables de menores sin autorización de sus padres o encargados.
- Las fotos de inicio y de las páginas interiores muestran a los estudiantes de espaldas; solo se ven de frente docentes adultos. La galería de Eventos incluye fotos de graduaciones con estudiantes identificables, publicadas con autorización del centro. No agregar otras tomas con menores identificables sin autorización.
- La foto del hero es la protagonista: en Inicio va a sangre por la derecha a toda la altura del hero; en las páginas interiores es 4:5 en escritorio y 4:3 en móvil. No encerrarla en tarjetas ni repetir el logo dentro del hero.

### Prohibido agregar o conservar de la referencia

- Porcentajes, estadísticas, “94% de éxito”, “+350 egresados”, “4.9/5”, “+12 años”, “45 empresas”.
- Años o ciclos no confirmados (“2025”, “Ciclo Activo 2025”).
- Edades o rangos de edad (7-12, 6-11, 12-17, 18+, etc.).
- Horarios exactos (8:00 AM-12:00 PM, 1:00 PM-5:00 PM) si no se aprueban. Usar “mañana o tarde”.
- Máximo de alumnos por aula, duración en horas mensuales, número de palabras, etc.
- Nombres de docentes, “Teacher Marcio” como nombre público, testimonios, nombres de estudiantes o padres.
- Certificaciones TESOL/TEFL, TOEFL/IELTS, avales internacionales, convenios, reconocimientos o “certificación oficial”.
- Fechas de eventos, talleres, graduaciones o “próximo inicio”.
- Políticas de descuentos, devoluciones, transferencias, reposiciones, plazos o horarios administrativos.
- Frases como “sede propia”, “líder”, “referente”, “100% conversacional”, “atención en 2 horas”, “cupos limitados” o “metodología comprobada”.
- Enlaces oficiales de Facebook, TikTok o YouTube que no hayan sido entregados.

### Marcado de pendientes

- Todo texto no confirmado debe llevar literalmente `[PENDIENTE]` visible, preferiblemente:
  ```html
  <span class="pending">[PENDIENTE]</span>
  ```
- No borrar los `[PENDIENTE]` hasta que el cliente entregue el contenido definitivo.
- Pendientes actuales:
  - Historia, misión, visión y valores.
  - Equipo docente y nombres.
  - Testimonios.
  - Descripciones de los módulos.
  - Fechas exactas de eventos y graduaciones (el centro las avisa a cada grupo).
  - Normas de asistencia, reposiciones y pagos.
  - Enlaces oficiales de Facebook, TikTok y YouTube.
  - Punto exacto y referencias para llegar al centro.
  - Horario de atención administrativa.
- La página de blog **no se implementa todavía**.

## 6. Formularios y pagos

- Formularios estáticos con **FormSubmit**:
  - Endpoint en `js/config.js` → `formEndpoint`.
  - Correo de destino: `teachermarcio12@gmail.com`.
  - La primera vez hay que **activar FormSubmit** desde el correo que llega a la administración.
- Si el endpoint falla o no está configurado, `forms.js` muestra un botón para enviar el resumen por **WhatsApp**.
- **No se cobra nada en línea.** Matrícula y mensualidad se pagan en el centro.
- La pre-inscripción solo reserva/registra datos; la administración confirma por WhatsApp.
- No registrar datos personales en consola, analytics ni archivos.
- Nunca agregar campos de tarjeta, cuenta bancaria o pago.

## 7. Diseño

### Paleta (institucional)

```css
--color-blue: #0a2342;      /* azul institucional (marino) */
--color-red: #d51030;       /* rojo institucional */
--color-surface: #faf9f6;   /* blanco cálido */
--color-ink: #181c24;       /* texto principal */
--color-muted: #697586;     /* texto secundario */
--color-line: #e4e1da;      /* líneas finas */
```

- Estilo **editorial y minimalista**: fondos claros o blanco cálido, secciones de contraste en azul marino (`.section--dark`), líneas finas en lugar de tarjetas, radios contenidos y sombras casi nulas. Evitar degradados decorativos, "orbs", tarjetas repetidas y aspecto de dashboard.
- Tipografía: **Manrope**. Títulos grandes y pesados (700–800) con `letter-spacing` negativo; palabra destacada con `.accent` (rojo).
- Etiquetas de sección con `.kicker` (línea roja + mayúsculas espaciadas).
- Iconos: **Material Symbols Outlined**, sin fondo de color. No usar emojis como iconos.
- Animaciones sutiles: entrada del hero, aparición al hacer scroll, parallax leve y microinteracciones. Nada infinito ni llamativo; respetar `prefers-reduced-motion`.
- Logo: `assets/img/logo.png` es un PNG transparente y triangular. Se muestra completo con `object-fit: contain`; no recortarlo en círculo ni aplicarle fondo. No cambiar a otro logo sin autorización.
- El botón flotante de WhatsApp es verde para reconocimiento de marca; el resto del sitio usa rojo/azul.

## 8. Accesibilidad y responsive

- Mantener `lang="es"`, un solo `<h1>` por página, jerarquía de encabezados correcta.
- Toda imagen necesita `alt` (vacío solo si es decorativa).
- Los botones con solo icono necesitan `aria-label`.
- Formularios: `<label>` asociado, `required`, mensajes de error y estado con `aria-live`.
- El menú móvil y el acordeón deben funcionar con teclado.
- Probar en 390 px, 768 px, 1024 px y 1440 px.
- Verificar que `document.documentElement.scrollWidth <= window.innerWidth`.
- Respetar `prefers-reduced-motion`.

## 9. Flujo de trabajo

1. Leer `AGENTS.md` y `MEMORY.md`.
2. Revisar el estado actual y la página que toca.
3. Implementar **una página a la vez** (salvo la base compartida).
4. Probar en local, revisar consola y enlaces.
5. Actualizar `MEMORY.md` con decisiones, estado y pendientes.
6. No hacer commit, push ni PR salvo que el usuario lo pida explícitamente.

### Orden de páginas acordado

1. Inicio ✅
2. Nosotros ✅
3. Cursos ✅
4. Empresas ✅
5. Eventos y graduaciones ✅
6. Preguntas frecuentes ✅
7. Pre-inscripción ✅
8. Contacto ✅

Todas las páginas acordadas están completas. El stub `css/pages/construccion.css` se retiró.

## 10. Verificación local

```powershell
python -m http.server 8765
```

Abrir `http://localhost:8765/`.

Comprobaciones mínimas:

- El header y el footer aparecen en `/` y en `/pages/...`.
- El enlace activo coincide con `data-page`.
- El menú móvil abre, cierra, bloquea el scroll y devuelve el foco.
- WhatsApp abre el número correcto.
- No hay errores en consola ni recursos 404.
- El logo se muestra completo, sin recorte circular, y las fotos de hero cargan sin deformarse.
- No hay scroll horizontal.
- Los formularios validan y muestran el respaldo de WhatsApp.
- Los `[PENDIENTE]` siguen visibles.

## 11. Estado actual

- **Diseño:** rediseño editorial completo (30 nov 2026): nueva paleta, Manrope, navbar con menú "Más", footer azul marino, heros editoriales y línea de progreso de módulos.
- **Inicio:** completo, con hero a dos columnas y foto a sangre.
- **Nosotros:** completo, con foto de clase en el hero e historia, misión, visión, valores y equipo marcados `[PENDIENTE]`.
- **Cursos:** completo, con foto de clase en el hero y contenidos de módulos, horarios exactos y diseño final del diploma marcados `[PENDIENTE]`.
- **Empresas:** completo, con libro InstaEnglish, vocabulario técnico del rubro, modalidad (LLC, empresa o en línea), horarios en cotización, grupos desde 15 personas y certificado; sin `[PENDIENTE]`.
- **Eventos:** completo, con eventos de diciembre, graduaciones y galería con fotos reales; sin `[PENDIENTE]`.
- **Preguntas frecuentes:** completo, con buscador, filtros por categoría y 25 preguntas; 12 datos no confirmados siguen `[PENDIENTE]`.
- **Pre-inscripción:** completa, con formulario real, validación y respaldo por WhatsApp; sin pagos en línea.
- **Contacto:** completo, con canales directos, formulario, ubicación y datos útiles; punto exacto y horario administrativo siguen `[PENDIENTE]`.
- **Base compartida:** completa (CSS, JS, header, footer, WhatsApp, menú, logo transparente y fotos de hero 4:3).
- **Formularios:** `forms.js` activo en Pre-inscripción y Contacto; ambos usan validación y respaldo por WhatsApp.
- **Eventos:** sin JS; usa listas estáticas y `<details>` nativos.
- **Blog:** no iniciado.
