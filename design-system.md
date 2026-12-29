# Portfolio de Mauro Lucero — Sistema de Diseño

> Documento vivo. Refleja el estado real del código.
> Última actualización: 2026-12-29 (v3 — un solo sistema visual para ambos temas)

---

## 1. Posicionamiento

- **Perfil**: Técnico de Soporte TI e infraestructura Microsoft **que además desarrolla software**. La intersección es el diferencial; ninguna de las dos mitades sola lo es.
- **Público objetivo (en orden de prioridad)**:
  1. Reclutadores TI y hiring managers de infraestructura / Microsoft 365.
  2. Empresas que necesitan soporte TI-sysadmin.
  3. Clientes o empresas que buscan desarrollo.
- **Mensaje principal**: "Que la infraestructura funcione. Y que el equipo tenga mejores herramientas."
- **Prueba de 10 segundos**: al entrar, el visitante tiene que entender que trabaja en un entorno corporativo real (una empresa con varias unidades de negocio), que administra el stack Microsoft en producción, y que construye herramientas que la gente usa.
- **Tono visual**: enterprise-tech sobrio. Referencias: Microsoft, Stripe, Linear, Vercel, GitHub.
- **Idioma**: español. Contenido estructurado en `src/data.ts` y arrays por sección para facilitar una versión bilingüe a futuro.

---

## 2. Sistema visual

### Principio: un solo diseño, dos exposiciones

Claro y oscuro no son dos paletas: son la misma escena con distinta luz. Tres reglas lo sostienen:

1. **Un solo matiz.** Todos los neutros usan el matiz 265 (el azul de marca) con croma muy bajo. Entre temas cambia la luminosidad, no el color.
2. **El mismo orden de profundidad.** Lo que se acerca, se aclara, de día y de noche: `band` < `bg` < `surface` < `raised`. `well` hace lo contrario: se hunde dentro de la tarjeta.
3. **Una sola definición por token.** Cada color se escribe una vez en `src/index.css` con `light-dark(claro, oscuro)`. No hay bloques separados por tema, así que un token no puede existir en uno y faltar en el otro.

Ninguna superficie ni texto usa `#ffffff` ni `#000000`.

### Superficies

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--band` | `#e2e5eb` | `#1c202a` | Secciones alternas y footer |
| `--bg` | `#ebedf1` | `#222731` | Canvas de la página |
| `--surface` | `#f4f6f8` | `#2c313d` | Tarjetas, paneles y botones secundarios |
| `--raised` | `#f9fafb` | `#353b48` | Lo más cercano: placa del hero, opción activa del selector de tema, hovers |
| `--well` | `#e5e8ed` | `#222732` | Rellenos hundidos: chips, íconos, contexto, canales de contacto |
| `--border` | `#d3d7de` | `#3c4351` | Bordes de tarjeta y divisores |
| `--border-strong` | `#b5bbc7` | `#555e6f` | Bordes de controles |

### Texto

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--text` | `#252930` | `#e6e8eb` | Títulos y texto destacado |
| `--text-muted` | `#51555e` | `#b2b6be` | Párrafos |
| `--text-subtle` | `#60656e` | `#a1a6b0` | Metadatos |

### Marca, acción y estado

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--btn-primary` | `#26397c` | `#536db7` | Botón primario: azul de marca en los dos temas |
| `--accent-solid` | `#c23c22` | `#c23c22` | Hover del botón primario y selección de texto |
| `--accent-text` | `#b63921` | `#f99d89` | Eyebrows, íconos, hovers y anillo de foco |
| `--status-ok` | `#06915f` | `#4bc98f` | Punto de estado "en uso" |
| `--feature` | `#233261` | `#233261` | Panel de la cita en "Detrás de cada proyecto" |
| `--scrim` | `#1c202a` | `#1c202a` | Placa y degradado sobre el retrato en mobile |
| `--on-solid` | `#f4f5f8` | `#f4f5f8` | Texto sobre `btn-primary`, `accent-solid`, `feature` y `scrim` |

**Regla del acento**: el coral de marca (`--brand-accent`, `#f86449`) es solo decorativo —líneas, viñetas y puntos—. Sobre fondos claros no llega a contraste AA (2.6:1 sobre `--bg`), así que para texto e íconos se usa siempre `--accent-text`.

### Contraste

Mínimos medidos en el navegador sobre todos los textos de la página, cada uno contra su fondo real:

| | Claro | Oscuro |
| --- | --- | --- |
| Texto principal | 10.9:1 | 9.1:1 |
| Párrafos | 5.9:1 | 6.4:1 |
| Metadatos | 4.6:1 | 4.6:1 |
| Acento como texto | 4.6:1 | 5.6:1 |
| Botón primario | 9.8:1 | 4.5:1 |

Varios valores están cerca del mínimo AA de 4.5:1: si se ajusta la luminosidad de una superficie o de un texto, hay que volver a medir.

### Elevación

Tres niveles (`--elev-1/2/3`), con la misma construcción en ambos temas: un filo de luz de 1px en el borde superior (`--rim`) y una sombra proyectada (`--shade-near`, `--shade-far`).

| Utilidad | Uso |
| --- | --- |
| `shadow-card` | Tarjetas, paneles y botones |
| `shadow-panel` | Paneles destacados y hover de tarjetas |
| `shadow-float` | Retrato, placa del hero y menú mobile |

**Imágenes** (clase `.media` + `ring-media-edge`): el hairline define el recorte cuando la foto es tan clara como el fondo. En oscuro, `.media` agrega un velo del 14% (`--media-veil`) para que las capturas blancas no encandilen.

### Ritmo de secciones

Hero → Entorno (banda) → Perfil → Experiencia (banda) → Proyectos → Stack (banda) → Formación → Detrás de cada proyecto (banda) → Contacto → Footer (banda). Las bandas existen en los dos temas y separan por tono, sin línea divisoria. La variante está en `sectionBand` (`src/styles.ts`).

**Fondo del Hero** (`.hero-bg`): degradado de `--band` a `--bg`, grilla de 72 px, una luz fría detrás del titular y una cálida detrás del retrato.

### Componentes compartidos

Viven en `src/styles.ts` y son la única fuente de estas clases: `btnPrimary`, `btnSecondary`, `btnCompact`, `btnIcon`, `btnGhost`, `panel`, `panelGrid`, `card`, `panelTitle`, `chip`, `iconTile` y `bullet`. Ningún componente define colores propios.

Las mayúsculas espaciadas quedan reservadas para el eyebrow de cada sección y las etiquetas de estado; los títulos de panel van en minúscula normal (`panelTitle`).

---

## 3. Tipografía

- Familia única: **IBM Plex Sans** (400/500/600/700), cargada con `preconnect` + `<link>` en el `<head>` (no `@import` en CSS, que bloquea el render).
- Monoespaciada: stack del sistema (`ui-monospace`), sin request extra. Queda definida en `--font-mono`, pero hoy ninguna sección la usa.

Escala:

| Uso              | Clase                                              |
| ---------------- | -------------------------------------------------- |
| H1 (hero)        | `1.85rem` → `2.6rem` (sm) → `3.15rem` (lg), tracking-tight |
| H2 (sección)     | `1.65rem` → `2.1rem` (sm), tracking-tight           |
| H3 (tarjetas)    | `text-base` / `text-lg`                             |
| Cuerpo           | `text-sm` / `text-base`, `leading-relaxed`          |
| Eyebrow          | `text-xs`, uppercase, `tracking-[0.14em]`           |

---

## 4. Modo claro / oscuro

Tres estados: **sistema** (por defecto, sigue `prefers-color-scheme`), **claro** y **oscuro** forzados mediante `data-theme` en `<html>`. La preferencia se guarda en `localStorage` y se aplica con un script inline en `index.html` antes del primer pintado, para evitar parpadeo.

El atributo solo cambia `color-scheme`; los colores los resuelve `light-dark()`. En el build, Vite lo traduce a un equivalente compatible con navegadores sin soporte nativo.

El cambio manual de tema es un fundido único de toda la página (View Transitions, 280 ms). Sin soporte o con `prefers-reduced-motion`, el cambio es inmediato.

---

## 5. Estructura de contenido

Orden pensado para que el lector objetivo (reclutador / hiring manager de infraestructura) valide el perfil lo antes posible:

1. **Hero** — dirección de arte distinta por dispositivo:
   - **Mobile/tablet**: ubicación → titular → **retrato 4:5 a todo el ancho** con placa de credencial superpuesta ("Actualmente · Técnico de Soporte TI · Grupo Slots") → subtítulo → CTA. La foto entra completa en la primera pantalla y funciona como credencial, no como avatar. El CTA de CV queda siempre accesible en el nav.
   - **Desktop**: dos columnas, retrato cuadrado de 400 px con la tarjeta de rol flotando sobre el borde.
   - Las dos imágenes usan `sizes` condicionado al breakpoint para que la versión oculta no descargue el archivo grande.
2. **El entorno** — cifras públicas de Grupo Slots (1985, +1350 colaboradores, +20 localidades, +60 puntos de operación) y las ocho unidades de negocio. Establece escala y criticidad antes de hablar de él mismo, y va siempre atribuido como dato público de la empresa.
3. **Perfil** — reemplaza al viejo "Sobre mí". Tres tarjetas: infraestructura Microsoft, automatización y desarrollo. El texto en primera persona quedó reducido a un párrafo de cierre.
4. **Experiencia** — tarjeta principal de Grupo Slots con contexto de la empresa, logros orientados a resultado y tecnologías. Las experiencias anteriores (Metrickal y DirecTV) van debajo, en dos columnas.
5. **Trabajo destacado** — orden por relevancia para el público objetivo: Portal TI (uso interno · en desarrollo) → Generador de Firmas (uso interno) → Instalador EXE (uso interno). El estado se marca con un punto de color: verde para lo que ya se usa, aunque siga en desarrollo, y ámbar para lo que está en desarrollo y todavía no se usa. Las tres portadas son capturas reales (`public/img/projects/`); un proyecto sin captura usa una composición propia, nunca un placeholder vacío.
6. **Stack** — panel destacado de Infraestructura y Microsoft (el diferencial), y debajo desarrollo y datos/herramientas. La IA va como una línea de texto, no como categoría de habilidades: listar asistentes como "skills" lee a portfolio de estudiante.
7. **Formación** — timeline de estudios + panel de cursos.
8. **Detrás de cada proyecto** — reconocimiento a profesores, compañeros de trabajo, amigos y familia en una cuadrícula de cuatro tarjetas, más una cita destacada sobre el azul de marca. Va después de Formación y antes de Contacto: cierra el recorrido en tono humano justo antes de la llamada a la acción, sin interrumpir el argumento profesional.
9. **Contacto** — panel de cierre con pregunta directa, CTA de email, CV y los cuatro canales.
10. **Footer**.

Navegación: nav fijo con blur al hacer scroll, scrollspy que resalta la sección activa y menú hamburguesa por debajo de `lg`.

---

## 6. Stack tecnológico

- **Framework**: React 19 + TypeScript + Vite.
- **Estilos**: Tailwind CSS v4 con tokens como variables CSS (`@theme inline`).
- **Animación**: sin librerías. Un solo patrón de entrada (`Reveal`, IntersectionObserver + transición CSS) que respeta `prefers-reduced-motion`.
- **Fondo**: grilla CSS estática con máscara radial. Sin canvas ni `requestAnimationFrame`.
- **Deploy**: pendiente (Vercel o Netlify).

---

## 7. Accesibilidad y SEO

- Foco visible global (`:focus-visible` con anillo en `--accent-text`).
- Contraste: el acento nunca se usa como texto pequeño; para eso está `--accent-text`.
- Imágenes con `width`/`height` para evitar CLS, `srcset` en el retrato y `loading="lazy"` fuera del hero.
- `index.html` incluye: meta description, canonical, Open Graph + Twitter Card con imagen 1200×630 (`/img/og-image.jpg`), `theme-color` por esquema y JSON-LD de tipo `Person`.
- `public/robots.txt` y `public/sitemap.xml`.

---

## 8. Assets

- Los originales pesados viven en `assets-src/` (fuera del build).
- En `public/img/` solo van las versiones optimizadas: `perfil-01-{480,720,960}.webp` (19–70 KB) y `og-image.jpg`.

---

## 9. Currículum

Las tres versiones del CV viven en `assets-src/cv/` como HTML A4 con la tipografía y los patrones del sitio (eyebrow con línea coral, chips, puntos de estado, grilla del hero). `node assets-src/cv/generar-cv.mjs` las imprime a PDF con Chrome headless en `assets-src/cv/pdf/`. Los colores son propios (`cv.css`): están pensados para papel blanco y no siguen los temas del sitio.

- **Regla de sincronización**: cualquier dato laboral, técnico o formativo que cambie en el sitio se cambia también en los tres HTML del CV, y al revés.
- **ATS**: ningún elemento con texto lleva `position`: Chrome escribe al final del PDF el texto posicionado, y el nombre dejaría de ser lo primero que lee un parser. Las viñetas son fondos y la grilla decorativa es una capa de `background`.
- **QR**: `qr-maurolucero.png` apunta a `https://maurolucero.com.ar/`; siempre sobre blanco y a 21 mm o más.

## 10. Pendientes

- [x] Conseguir capturas reales del Generador de Firmas y del Instalador EXE para reemplazar las portadas ilustrativas.
- [x] Sumar métricas concretas al bloque de experiencia (~30 tickets semanales del equipo, instalador con 60 % menos de tiempo por equipo).
- [ ] Certificaciones Microsoft (MS-900 / AZ-900 / MD-102) — hoy no hay sección porque no hay contenido.
- [ ] Migrar los repos internos de GitLab a GitHub personal para poder linkear código.
- [ ] Activar `contacto@maurolucero.com.ar` y reemplazar el email en `src/data.ts`.
- [x] Construir el deploy con GitHub Actions y enlazar con el servidor.