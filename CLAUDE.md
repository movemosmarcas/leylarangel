# CLAUDE.md — Reglas para mantener la conexión con WordPress

Este sitio es un **front headless**: Astro renderiza las páginas y **WordPress es la fuente del contenido**.
Leyla (o quien administre) edita textos, imágenes, audios e historias desde el admin de WordPress, y el
sitio los lee por la API REST. Cualquier cambio en este repo debe conservar esa conexión.

Lee también `AGENTS.md` (Atomic Design, BEMIT, capa de servicios). Donde `AGENTS.md` habla de JSON
locales en `src/services/metadata/` como fuente de datos, **este archivo manda**: el contenido editable
viene de WordPress, no de JSON locales.

---

## 1. Cómo está conectado hoy

| Pieza | Dónde |
|---|---|
| Framework | Astro 6, `output: "server"` (SSR) con adaptador de Cloudflare (`astro.config.mjs`, `wrangler.jsonc`) |
| Cliente HTTP | `src/services/api.ts` → `getAPI(endpoint)` |
| URL de WordPress | variable `PUBLIC_WP_API_URL` (por defecto `http://leyla-rangel.local/wp-json`, el WP local) |
| Namespace de la API | `headless/v1/leyla/...` — lo expone un plugin/código **del lado de WordPress** (no está en este repo) |
| Servicios por sección | `src/services/getServices/*.service.ts` |
| Historias (CPT) | `src/services/posts.ts` |

### Endpoints que consume el sitio

| Endpoint | Lo usa |
|---|---|
| `pages/inicio` | Home completa (ver claves abajo) |
| `pages/sobre-mi` | Página Sobre mí (`about.service.ts`) |
| `pages/historias` | Cabecera de la página Historias (`historias.service.ts`) |
| `pages/gracias` | Página Gracias (`gracias.service.ts`) |
| `pages/{slug}` → `seo_meta` o `seo` | SEO de cada página (`seo.service.ts`, usado en `Head.astro`) |
| `historias` | Listado de historias (`posts.ts` → `getWordPressPosts`) |
| `historias/{slug}` | Detalle de una historia (`posts.ts` → `getPostBySlug`) |

### Claves de `pages/inicio` (contrato con WordPress)

| Clave JSON | Servicio | Componente |
|---|---|---|
| `hero_banner` | `heroBanner.service.ts` | `Hero` |
| `text_reveal` | `textReveal.service.ts` | `TextReveal` |
| `character_carousel` | `characterCarousel.service.ts` | `CharacterCarousel` |
| `soy_leyla` | `soyLeyla.service.ts` | `SoyLeyla` |
| `brand_cloud` | `brandCloud.service.ts` | `BrandCloud` |
| `audio_gallery` | `audioGallery.service.ts` | `AudioGallery` |
| `direction` | `getDirection.js` | `Direction` (lee el servicio dentro del componente) |
| `comercial` | `comercial.service.ts` | `Comercial` |
| `testimonials_group` | `testimonials.service.ts` | `Testimonials` |
| `ultimas_historias` | `ultimasHistorias.service.ts` | `UltimasHistorias` |

Estos nombres de clave (y los de los subcampos que cada componente lee) son el **contrato** con los
campos definidos en WordPress. Si cambian de un lado y no del otro, la sección queda vacía en silencio.

### Qué NO es editable desde WordPress hoy (está en el código)

- `Header` y `Footer`: menú, enlaces a redes (genéricos: `instagram.com`, `wa.me`…), logos.
- `Floats` (botón "Contáctame") y `ContactModal` (textos del formulario; el form envía a `/gracias` por GET).
- Logo y avatar por defecto en `historias/[slug]`, dominio de compartir en `PostFooter` (`leylarangel.com`).
- Textos de respaldo dentro de `Direction.astro`.
- Los JSON de `src/services/metadata/` y sus servicios (`navigation`, `theme`, `brand`, `whatInclude`,
  `publications`, `formContact`, `blogServices`) **no se usan en ninguna página**: son restos anteriores a
  la conexión con WordPress. No los uses como fuente de contenido nuevo.

---

## 2. Reglas (guardrails)

### 2.1 Nada de contenido editable "quemado" en el código
- Todo texto, imagen, audio, enlace o lista que un editor podría querer cambiar **debe venir de WordPress**
  a través de un servicio en `src/services/getServices/` que use `getAPI`.
- Las páginas (`src/pages/**`) orquestan: llaman a los servicios y pasan `data` por props.
  Los componentes son presentacionales y no importan servicios ni JSON (excepción heredada: `Direction`,
  `UltimasHistorias`, `HistoriasGallery`; no agregues más casos así).
- No crees JSON nuevos en `src/services/metadata/` para contenido editable.
- Imágenes y audios de contenido: usa la URL que entrega WordPress (Biblioteca de medios). No los copies a
  `public/` ni los referencies con rutas fijas. `public/` es solo para assets de diseño (fuentes, íconos,
  favicon, decoraciones).

### 2.2 No romper el contrato de campos
- **No renombres, elimines ni cambies el tipo** de una clave que ya se lee de WordPress (tablas de arriba,
  incluidos los subcampos) sin que el mismo cambio se haga en WordPress (grupo de campos / plugin del
  endpoint). Si el cambio en WordPress no lo puedes hacer tú, **pregunta antes** y déjalo explícito en el PR.
- Prefiere cambios **aditivos**: un campo nuevo opcional en vez de reemplazar uno existente.
- No cambies endpoints, el namespace `headless/v1/leyla` ni los slugs de página
  (`inicio`, `sobre-mi`, `historias`, `gracias`).
- No transformes el texto editable con reglas que dependen de su contenido exacto (como el
  `.replace("Mueve Marcas", ...)` de `Comercial`). Si se necesita un énfasis o salto de línea, que venga
  como campo o como HTML desde WordPress.

### 2.3 Cómo agregar contenido editable nuevo
1. Definir el campo en WordPress (en la página correspondiente o en el CPT) y exponerlo en el endpoint.
2. En el servicio, leerlo con optional chaining y un valor por defecto **vacío** con la misma forma
   (`data?.mi_seccion || { title: '', items: [] }`).
3. Pasarlo por props al componente; el componente debe tolerar valores vacíos (no romper el layout).
4. Documentar la clave nueva en la tabla de este archivo.
5. Si una sección nueva necesita una página nueva de WordPress, crea un servicio que lea `pages/{slug}`.

### 2.4 Fallbacks
- Los valores por defecto de los servicios deben ser **vacíos**, no contenido real inventado: un texto de
  respaldo "bonito" oculta que WordPress dejó de responder o que el campo cambió de nombre.
- Nota: hoy `posts.ts` muestra historias de ejemplo (`mockPosts`) cuando WordPress falla, y `Direction`
  tiene textos de respaldo. No agregues más casos así; cambiarlos requiere preguntar primero.

### 2.5 Renderizado y publicación
- Mantén `output: "server"`: las páginas se renderizan en cada visita, así lo que se edita en WordPress
  aparece sin volver a desplegar. **No agregues `export const prerender = true`** a páginas con contenido
  de WordPress.
- Excepción actual: `src/pages/historias/[slug]/index.astro` está prerenderizada; una historia nueva o
  editada solo se ve después de un nuevo build/deploy.
- La URL de WordPress va solo en `PUBLIC_WP_API_URL` (variable de entorno). No la escribas en el código.
  `src/lib/env.ts` apunta a otro dominio (plantilla antigua) y no se usa.

### 2.6 Historias
- El slug de la URL hoy se calcula a partir del **título** (`posts.ts`, `allSlugs.ts`, `HistoriasGallery`,
  `UltimasHistorias`). Si el editor cambia el título en WordPress, la URL cambia. No dupliques esa lógica en
  más lugares; si se toca, lo correcto es usar el slug que entrega WordPress.
- El cuerpo (`content`) llega como HTML de WordPress y se pinta con `set:html` en `PostBody`. Mantén los
  estilos de `PostBody.css` para el HTML del editor (párrafos, `h2`, `blockquote`, imágenes, listas).

---

## 3. Antes de abrir un PR

- [ ] `npm run build` termina sin errores.
- [ ] Ningún texto/imagen de contenido nuevo quedó escrito en el componente o la página.
- [ ] No se renombró ni borró ninguna clave de las tablas de arriba (o el PR explica el cambio en WordPress).
- [ ] Con WordPress apagado, el sitio no se rompe (secciones vacías, sin errores de render).
- [ ] Si se agregó un campo, está documentado en este archivo.
