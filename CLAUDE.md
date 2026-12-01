# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Las reglas completas del proyecto están en `AGENTS.md` y el estado/decisiones en `MEMORY.md`; se importan aquí para no duplicarlas:

@AGENTS.md
@MEMORY.md

## Resumen rápido

Sitio estático en español para Language Learning Center (Choluteca, Honduras). HTML5 + CSS3 + JavaScript vanilla, **sin build, sin `package.json`, sin tests ni linter**. Debe funcionar tanto desde un hosting estático como abriendo los archivos con `file://`, por eso no hay módulos ES ni `fetch` de partials.

## Comandos

Servidor local (desde la raíz del repo):

```powershell
python -m http.server 8765
```

Abrir `http://localhost:8765/` y `http://localhost:8765/pages/<pagina>.html`. No hay suite de pruebas: la verificación es manual en el navegador (consola sin errores, sin 404, sin scroll horizontal en 390/768/1024/1440 px; ver la lista en `AGENTS.md` §10).

## Arquitectura (lo que requiere leer varios archivos)

- **Shell compartido inyectado por JS.** Cada HTML solo trae `<div id="site-header">` y `<div id="site-footer">`; `js/components.js` genera header, navegación, menú móvil, footer y botón de WhatsApp. El enlace activo sale de `<body data-page="...">` y todas las rutas internas se arman con `<body data-root="">` (Inicio) o `data-root="../"` (`pages/`). Nunca usar rutas absolutas.
- **Orden de scripts fijo (`defer`):** `config.js` → `components.js` → `main.js` → JS propio de la página (`forms.js`, `faq.js`). `config.js` es la única fuente de teléfonos, WhatsApp, correo, redes y `formEndpoint`; los demás scripts leen de ahí.
- **Formularios:** `forms.js` se engancha a cualquier `<form data-llc-form="...">`, valida, envía a FormSubmit y, si falla, ofrece un resumen por WhatsApp (`data-form-status`, campo trampa `_honey`, `data-wa-intro` opcional).
- **CSS en cascada fija:** `variables.css` (tokens) → `base.css` → `components.css` (todo lo reutilizable) → `css/pages/<pagina>.css`. BEM, mobile-first; usar tokens en vez de colores nuevos.

## Agregar o modificar una página

1. Copiar la estructura de una página existente en `pages/` (mismas fuentes, orden de CSS y scripts con `../`).
2. Definir `data-page` y `data-root="../"`; si va en la navegación, agregarla en `components.js` tanto en la lista de navegación del header (objetos `{ id, file }`) como en los enlaces del footer.
3. Crear su hoja en `css/pages/`.
4. Usar solo datos aprobados (`AGENTS.md` §5) y marcar lo no confirmado con `<span class="pending">[PENDIENTE]</span>`.
5. Actualizar `MEMORY.md` (y el estado en `AGENTS.md` si aplica).

## Recordatorios críticos

- No inventar cifras, fechas, edades, horarios, nombres, testimonios ni certificaciones; no borrar `[PENDIENTE]`.
- No publicar nada de `originales/` (ignorado por git) ni de `referencia/`; no usar fotos con menores identificables.
- No hacer commit, push ni PR salvo que el usuario lo pida.
