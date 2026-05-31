# ULTRAPLAN — Web → Plantilla de Abogados

> **Cómo activar este plan:**
> Escribe al agente: `"Ejecuta el ULTRAPLAN.md para la siguiente URL: https://www.despacho.com"`
>
> El agente leerá este documento y ejecutará todas las fases. Los schemas de extracción ya están pre-creados en `schemas/` — no hace falta generarlos.

---

## ⚠️ REGLAS ABSOLUTAS (leer antes de empezar)

1. **NUNCA inventar contenido.** Si un dato no aparece en la web de origen, dejar el campo vacío. Jamás fabricar nombres, títulos de servicios, textos o imágenes.
2. **TODOS los servicios, sin excepción.** Si la web tiene 3 servicios, la plantilla tendrá 3. Si tiene 10, tendrá 10. Si un servicio tiene subáreas, incluir cada subárea como entrada independiente en el array. Solo cuenta como servicio lo que tiene página real con contenido — una sección de marketing sin URL propia NO es un servicio.
3. **Imágenes: flujo estricto de tres pasos.** Para cada imagen de la web de origen:
   1. **Intentar descargar** a `/public/` con nombre descriptivo (`curl -L -o "plantilla web/Web-Abogados-1-main/public/equipo-nombre.jpg" "URL_IMAGEN"`). Si descarga correctamente → usar ruta local `/nombre.jpg`.
   2. **Si la descarga falla** (SSL, hotlink) → usar la URL directa en `<img src="URL" referrerPolicy="no-referrer">`. Verificar que carga en el navegador antes de pasar al paso 3.
   3. **Si la URL también falla en el navegador** (aparece icono de imagen rota) → usar la imagen local más adecuada de `/public/` (fotos de despacho, abogados o profesionales). **Nunca Unsplash si existen imágenes locales disponibles.**
   - En ningún caso dejar imágenes rotas ni imágenes genéricas de Unsplash donde debería haber contenido real o local.
4. **Títulos exactos del sitio de origen.** Copiar literalmente los nombres de servicios, abogados y cargos tal como aparecen en la web. No resumir, no parafrasear.
5. **La plantilla se adapta a los datos, no al revés.** Si el cliente tiene 2 abogados, el array tendrá 2. Si tiene 7 servicios, el array tendrá 7.
6. **No modificar el diseño, pero sí adaptar los contenedores al contenido real.** Las clases CSS y la estructura JSX permanecen intactas. Sin embargo, si el texto real de la web es más largo que el de la plantilla, se deben ajustar **solo** estas propiedades:
   - Reducir `text-[clamp(X,Y,Z)]` al tramo mínimo si el título es muy largo.
   - Ajustar `pt-[...]` / `pb-[...]` para mantener el respiro visual.
   - **Nunca** recortar el texto para que quepa — siempre adaptar el contenedor.
   - **Nunca** cambiar `h-[...]` por `min-h-[...]` en un hero.** Todos los heroes deben tener altura FIJA (`h-[85vh] lg:h-[90vh]`). Si el texto no cabe, la solución correcta es hacer el contenedor de texto MÁS ANCHO (expandir horizontalmente), no dejar crecer la altura. Ver regla 11.
7. **Guardar todo el scraping en `.firecrawl/`** antes de editar cualquier archivo de la plantilla.
8. **Los servicios aparecen en TRES archivos distintos.** Al actualizar los servicios hay que editar los tres:
   - `Services.tsx` → array `services[]` completo
   - `Home.tsx` → círculos de la sección "Te ayudamos en lo que necesitas"
   - `About.tsx` → bullets de áreas de práctica en el hero
   Si se actualiza uno y se olvidan los otros, la plantilla queda incoherente.
9. **CSS backgrounds = solo imágenes locales.** Los estilos `bg-[url()]` y `backgroundImage` en CSS **no pueden cargar URLs externas** de webs con protección hotlink — aparecen en negro. Usar exclusivamente archivos de `/public/` (ej: `bg-[url('/imagen.webp')]`). Las etiquetas `<img>` con `referrerPolicy="no-referrer"` sí pueden usar URLs externas.
10. **Contactos en todas las páginas.** La plantilla tiene secciones de contacto en `Home.tsx`, `Services.tsx`, `Contact.tsx` **y también en `Blog.tsx`**. Actualizar los nombres y datos de contacto en los cuatro archivos. Si se olvida alguno, pueden quedar nombres del despacho plantilla ("Luis Velasco", "Marta Gómez") mezclados con los datos reales.
11. **Todos los heroes de páginas internas tienen la misma estructura de 3 elementos.** Aplica a Servicios, Blog, Contacto y Nosotros/About:
    - **Elemento 1 — Label pequeño** (encima del título): el nombre de la página en mayúsculas. Usar exactamente el título del scraping (ej: "Nuestros Servicios", "Blog", "Contacto", "Conócenos"). Clase: `font-sans font-medium text-[16px] md:text-[18px] uppercase tracking-[0.2em] text-[#EEDC82] mb-4 animate-on-scroll`.
    - **Elemento 2 — Título grande** (H1 via `RevealText`): el texto más prominente disponible en el scraping de esa página — H2 de la página, tagline del slider, o frase más destacada. NO repetir el mismo texto del label. Clase: `text-[clamp(4.5rem,8vw,130px)] leading-[0.95] tracking-[-0.02em] text-white` → **blanco**.
    - **Elemento 3 — Párrafo descriptivo**: `text-[18px] md:text-[20px] leading-relaxed text-white/80` → **blanco transparente** (NO amarillo). También puede haber un subtítulo intermedio en amarillo: `text-[clamp(2.5rem,5vw,80px)] text-[var(--color-hero-text)]`.
    - **Fuente del texto**: usar siempre el scraping de la página correspondiente. Si la página de origen no tiene tagline explícito, usar el H2/H3 más prominente del scraping de home. No inventar frases.
    - El contenedor del hero siempre `min-h-[85vh]` (nunca `h-[...]` fijo).
    - **Nosotros/About** tiene un hero de diseño especial (fondo negro con imagen lateral). Sigue la misma estructura de 3 elementos pero con reglas especiales:
      - **Hero container: `h-[85vh]` FIJO** (no `min-h`) con `overflow-hidden`. El hero nunca debe ser más alto que el viewport — igual que el resto de páginas.
      - **Contenedor de texto: `w-full`** (ancho completo, NO `lg:w-[65%] ml-auto`). Al dar todo el ancho, el H1 cabe en 2 líneas limpias sin crecer verticalmente. Padding: `px-[5vw]`. Alineación: `text-left` (no right).
      - **Inner wrapper: `w-full max-w-full`** — sin restricción de ancho. Nunca poner `max-w-[650px]` o similar al párrafo.
      - H1: `clamp(3rem,5.5vw,80px)` en **blanco** con `<br />` para dividir en 2 líneas. En full-width, 80px permite que cada línea quepa en una sola línea horizontal.
      - El párrafo descriptivo va en **amarillo**. Sin `max-w`.
      - El hero container **DEBE** tener `pb-[15vh] lg:pb-[30vh]`. Razón: la sección de áreas de práctica se superpone con `-mt-[25vh]`. Con `pb-[30vh]` el texto queda 5vh por encima del blanco solapado.
      - No usar RevealText para el H1 de About.
    - **RevealText y `hero-loaded`**: el H1 de los heroes de Servicios, Blog y Contacto usa `RevealText` cuya animación (.line-inner) solo se activa cuando un ancestro tiene la clase `hero-loaded`. En páginas internas NO hay el mecanismo `hero-loaded` de Home — añadirlo manualmente: `const [isHeroLoaded, setIsHeroLoaded] = React.useState(false)`, `React.useEffect(() => { const t = setTimeout(() => setIsHeroLoaded(true), 100); return () => clearTimeout(t); }, [])`, y `${isHeroLoaded ? 'hero-loaded' : ''}` en el div `.relative.z-10` del hero. Sin esto el H1 es invisible.
    - **`backgroundAttachment: 'fixed'` está prohibido en heroes de páginas internas.** El contenedor del hero tiene `overflow-hidden`; en Chromium causa fondo negro. Usar solo `bg-cover bg-center` sin `style={{ backgroundAttachment: 'fixed' }}`.
    - **Bug CSS `.line-wrap`**: la clase CSS `.line-wrap { display: inline-block }` tiene mayor prioridad que la clase Tailwind `block` (Tailwind v4 usa @layer, CSS sin layer gana). Sin el fix, los dos RevealText se muestran en la misma línea. El fix ya está en `index.css`: `.line-wrap { display: block }`. Al replicar en otra instalación, verificar que este fix está aplicado.
12. **Adaptar el número de filas del marquee de equipo en `About.tsx`.** El número de `TeamRow` debe coincidir con el tamaño real del equipo. Regla:
13. **Secciones de la web de origen sin equivalente en la plantilla → crearlas.** Si la web de origen tiene una sección que no aparece en la plantilla (vídeos, galería, equipo extendido, mapa interactivo, FAQs, etc.), crear esa sección en la plantilla siguiendo estas reglas:
    - **Misma estética**: paleta de colores, radios de borde, tipografía, patrones de layout y espaciado idénticos a los del resto de la plantilla. Nunca inventar un estilo visual propio para la sección nueva.
    - **Contenido real**: usar exactamente los datos de la web de origen (vídeo IDs reales, imágenes reales, textos reales). Nunca fabricar contenido.
    - **Posición lógica**: insertar la sección en el lugar que tenga sentido según el flujo de la página (p.ej., vídeos → después de servicios o casos de éxito; FAQs → antes de contacto).
    - **Enlace en navbar**: añadir el ítem correspondiente a la navegación para que la sección sea accesible desde el menú.
    - Para vídeos de YouTube: extraer los IDs reales con `curl -s "URL" | grep -oE "youtube\.com/embed/[a-zA-Z0-9_-]+"` y embeber como `<iframe src="https://www.youtube.com/embed/VIDEO_ID" allowFullScreen ...>`.
    - Para galerías de imágenes: descargar las imágenes a `/public/` y mostrarlas en grid siguiendo el mismo estilo de las tarjetas existentes en la plantilla.
    - 2 miembros → 1 fila
    - 3–4 miembros → 2 filas (`ROW_1` + `ROW_2 reverse`)
    - 5–6 miembros → 3 filas (`ROW_1` + `ROW_2 reverse` + `ROW_3`)
    - 7+ miembros → 3 filas distribuyendo equitativamente
    No dejar filas redundantes que repitan a todos los miembros — si con 4 abogados ya tienes 2 filas completas, eliminar la tercera.

---

## 📁 Archivos de la plantilla a editar

| Archivo | Qué contiene |
|---|---|
| `metadata.json` | Nombre y descripción del despacho |
| `src/components/Layout.tsx` | Logo, nav, footer (nombre, dirección, teléfono, email, redes sociales) |
| `src/pages/Home.tsx` | `TEAM_MEMBERS[]`, `BLOG_POSTS[]`, hero, filosofía, círculos de servicios, contacto |
| `src/pages/About.tsx` | Hero, equipo (mismo `TEAM_MEMBERS`), cita del fundador |
| `src/pages/Services.tsx` | `services[]` — array completo de todos los servicios |
| `src/pages/Contact.tsx` | Hero, personas de contacto, iframe Google Maps |

---

## 🚀 FASE 1 — Autenticación y preparación

Verificar que Firecrawl está autenticado y crear el directorio de trabajo:

```bash
mkdir -p .firecrawl
firecrawl --status   # debe mostrar ● Authenticated
```

Si no está autenticado: `firecrawl login --api-key TU_API_KEY`

---

## 🗺️ FASE 2 — Mapeo completo del sitio

Descubrir todas las URLs del sitio antes de hacer nada más:

```bash
firecrawl map "<URL_OBJETIVO>" --include-subdomains --json --pretty -o .firecrawl/mapa-urls.json
```

**Analizar el resultado e identificar obligatoriamente:**
- URL de Home
- URL/s de Sobre nosotros / Quiénes somos / Equipo
- **URL/s de Servicios — incluidas todas las subpáginas individuales por servicio**
- URL/s de Blog / Noticias
- URL de Contacto

> Si hay una página índice de servicios MÁS páginas individuales por servicio (ej: `/servicios/civil`, `/servicios/penal`…), apuntar **todas**.

---

## 📄 FASE 3 — Scraping de contenido

Scraping en paralelo de todas las secciones identificadas en la Fase 2.
Guardar cada resultado en `.firecrawl/` con un nombre descriptivo (`home.md`, `nosotros.md`, `servicios.md`, etc.).

Si hay subpáginas de servicios individuales, scraperarlas también por separado.

Para páginas con JavaScript complejo añadir `--wait-for 3000`.

---

## 🖼️ FASE 4 — Inventario de imágenes (obligatoria)

Antes de tocar la plantilla, identificar todas las imágenes reales del sitio:

- Fotos del equipo (una por persona)
- Fotos del despacho / oficina
- Imágenes de servicios si existen
- Thumbnails del blog

Descargar cada imagen a `plantilla web/Web-Abogados-1-main/public/` con nombres descriptivos:
`equipo-nombre.jpg`, `despacho-1.jpg`, `blog-titulo.jpg`, etc.

Si una imagen no se puede descargar directamente, usar su URL externa en el código (funciona igual en el navegador). Solo usar Unsplash como último recurso si no existe ninguna imagen real.

Documentar en `.firecrawl/inventario-imagenes.md` qué se descargó, qué usa URL externa y qué usa fallback.

---

## 🤖 FASE 5 — Extracción estructurada con Firecrawl Agent

Usar los schemas pre-creados en `schemas/` para obtener datos perfectamente estructurados. Ejecutar los 4 agentes pasando las URLs más relevantes para cada tema.

**5.1 — Empresa y contacto** → guardar en `.firecrawl/datos-empresa.json`
Schema: `schemas/schema-empresa.json`
URLs: home + contacto

**5.2 — Equipo completo** → guardar en `.firecrawl/datos-equipo.json`
Schema: `schemas/schema-equipo.json`
URLs: página de equipo / quiénes somos
Instrucción al agente: *"Extract ALL team members and lawyers with full profiles, photos, roles and biographies. Include every single person."*

**5.3 — Todos los servicios** → guardar en `.firecrawl/datos-servicios.json`
Schema: `schemas/schema-servicios.json`
URLs: página índice de servicios + TODAS las subpáginas individuales de servicio + home
Instrucción al agente: *"Extract EVERY SINGLE service and practice area. Do not skip any. Include exact titles as shown on the website."*

**5.4 — Textos y contenido de páginas** → guardar en `.firecrawl/datos-contenido.json`
Schema: `schemas/schema-contenido.json`
URLs: home + nosotros + blog + contacto

---

## ✏️ FASE 6 — Edición de la plantilla

Con los `datos-*.json` listos y las imágenes descargadas, editar los archivos en este orden:

> ⚠️ **Antes de editar cada archivo**: comparar la longitud del texto real con el texto placeholder de la plantilla. Si el texto real es notablemente más largo, cambiar `h-[...]` por `min-h-[...]` en el contenedor del hero y reducir el tamaño de fuente del título si es necesario.

### metadata.json
Actualizar `name` y `description` con los datos reales del despacho.

### Layout.tsx
Sustituir: nombre/logo, eslogan del footer, dirección, teléfono, email, horario, redes sociales, copyright.

### Home.tsx
- **`TEAM_MEMBERS[]`**: un objeto por cada miembro real. Imagen: ruta local `/equipo-nombre.jpg` o URL externa.
- **`ROW_1 / ROW_2 / ROW_3`**: ajustar los `slice()` según el número real de miembros (2 → todos en una fila; 4 → slice(0,2) y slice(2,4); 6 → slice(0,3) y slice(3,6)).
- **`BLOG_POSTS[]`**: los 4 posts más recientes con imágenes reales.
- **Hero**: texto flotante, H1 línea 1 y 2, subtítulo, imagen de fondo. La imagen de fondo usa `bg-[url('/archivo-local.webp')]` — **nunca una URL externa**.
- **Sección Filosofía**: textos de columna izquierda y 3 párrafos.
- **Círculos de servicios** ("Te ayudamos en lo que necesitas"): array con los `id` y nombres exactos de los servicios reales. Un círculo por cada servicio. Colores alternos `bg-[#EEDC82]` / `bg-[#EAE9E4]`. El `Link to` usa `id` del servicio como hash (`/servicios#mercantil`), no el título transformado.
- **"Por qué nosotros"**: título, intro y razones.
- **Contacto**: 2 personas con nombre, cargo, email y teléfono reales.

### About.tsx
- Mismo `TEAM_MEMBERS[]` y `ROW_*` que en Home.tsx (sincronizar).
- **Hero**: imagen de fondo → usar archivo local `/public/` en la etiqueta `<img>` (no URL externa, puede fallar por hotlink).
- **Bullets de áreas**: mismos servicios reales que en `Home.tsx` y `Services.tsx`. **Los tres deben coincidir exactamente.**
- Estadística destacada + texto.
- Foto cita fundador: imagen real del fundador (URL externa en `<img referrerPolicy="no-referrer">` funciona).
- Cita, autor y cargo del fundador.

### Services.tsx
- **`services[]`**: un objeto por cada servicio extraído. **Sin inventar ni omitir ninguno.**
- Usar los nombres exactos de la web.
- Imagen de cada servicio: local o URL externa si existe; Unsplash solo como último recurso.
- **Hero — estructura obligatoria (3 elementos)**:
  1. Label pequeño: nombre de la página (ej: "Nuestros Servicios") — texto del `<title>` o H1 scrapeado
  2. H1 grande (RevealText, blanco): tagline scrapeado de la página de servicios o del slider de home (ej: "Prestamos servicios / jurídicos integrales." — del scraping de home.md)
  3. Subtítulo amarillo + párrafo blanco/80: descripción de la página de servicios
- Personas de contacto al pie: mismas 2 personas que en Home.

### Contact.tsx
- **Hero — estructura obligatoria (3 elementos)**:
  1. Label pequeño: "Contacto"
  2. H1 grande (RevealText, blanco): frase más prominente del scraping de la página de contacto (ej: "¿En qué podemos / ayudarte?" — del scraping de contacto.md)
  3. Subtítulo amarillo + párrafo blanco/80: descripción breve
- Personas de contacto: mismas que en Home y Services.
- Google Maps iframe: `https://maps.google.com/maps?q=[DIRECCIÓN+CODIFICADA]&output=embed&hl=es`

### Blog.tsx
- **Hero — estructura obligatoria (3 elementos)**:
  1. Label pequeño: "Blog"
  2. H1 grande (RevealText, blanco): título descriptivo sobre el contenido del blog (scraped o adaptado de la meta descripción)
  3. Subtítulo amarillo + párrafo blanco/80: descripción breve
- Artículos recientes: 4 posts con imagen local, título, categoría y fecha.
- **Personas de contacto al pie**: actualizar igual que en Home, Services y Contact. Es fácil olvidar esta sección y dejar los datos del despacho plantilla.
- Las imágenes de las tarjetas de artículo deben ser rutas locales `/public/` o URLs con `referrerPolicy="no-referrer"`.
- El contenido de cada artículo individual (`BlogArticle.tsx`) usa la clase CSS `.article-content` — **no `prose`** (el plugin `@tailwindcss/typography` no está instalado en esta plantilla).

---

## ✅ FASE 7 — Verificación de completitud

Antes de continuar, confirmar:

- [ ] Número de servicios en `Services.tsx` = número de servicios en la web de origen
- [ ] Los mismos servicios están en `Home.tsx` (círculos) y en `About.tsx` (bullets) — los tres deben coincidir
- [ ] Número de abogados en `TEAM_MEMBERS` = número de miembros reales
- [ ] Imágenes del equipo son fotos reales (no Unsplash) si estaban disponibles
- [ ] Las imágenes de hero que usan CSS background (`bg-[url()]`) apuntan a archivos locales `/public/`, nunca a URLs externas
- [ ] No aparece ningún nombre inventado (ni "Luis Velasco", ni "Marta Gómez") en ninguna página — incluyendo `Blog.tsx`
- [ ] Footer tiene dirección, teléfono y email correctos
- [ ] Mapa apunta a la dirección real
- [ ] **Todos los heroes tienen altura fija** `h-[85vh] lg:h-[90vh]` — ninguno usa `min-h`. El hero del About también. Si un hero se ve más alto que los otros, hay un `min-h` que sobra.
- [ ] Todos los heroes de páginas internas tienen estructura de **3 elementos**: (1) label pequeño amarillo uppercase, (2) H1 grande blanco via RevealText, (3) párrafo blanco/80. El label muestra el nombre de la página — nunca un texto inventado.
- [ ] En Services, Blog y Contact: H1 blanco `clamp(4.5rem,8vw,130px)`. En About/Conócenos: H1 blanco `clamp(3rem,5.5vw,80px)` en plain text, contenedor `w-full` (full width) para que el texto ocupe todo el ancho y no crezca en altura.
- [ ] El div `.relative.z-10` del hero en Services, Blog y Contact tiene la clase `hero-loaded` activa (vía `isHeroLoaded` useState + useEffect) para que RevealText sea visible al cargar
- [ ] Ningún hero de página interna usa `backgroundAttachment: 'fixed'` (causa fondo negro en Chromium con overflow-hidden)
- [ ] `index.css` tiene `.line-wrap { display: block }` (no `inline-block`) — sin este fix los dos RevealText aparecen en la misma línea
- [ ] Ningún hero tiene texto que desborde o se solape con la sección siguiente (comprobar a 1280px y 768px)
- [ ] No hay imágenes rotas (icono de imagen rota en ninguna página). Todas muestran contenido visual correcto.
- [ ] No quedan imágenes de Unsplash en secciones donde debería haber imágenes reales o locales

---

## 🏁 FASE 8 — Build y verificación visual

```bash
cd "plantilla web/Web-Abogados-1-main"
npm install
npm run dev
```

Abrir `http://localhost:3000` y revisar cada página:

**Home** — logo, hero, filosofía, servicios, equipo con fotos reales, blog, footer  
**Nosotros** — equipo, cita del fundador con su foto real  
**Servicios** — todos los servicios con nombres exactos  
**Contacto** — personas reales, mapa en la dirección correcta

Para producción: `npm run build`

---

## 📐 Referencia de schemas

Los schemas de extracción están pre-creados y listos para usar:

| Schema | Ruta | Qué extrae |
|---|---|---|
| Empresa | `schemas/schema-empresa.json` | Nombre, contacto, redes sociales, horarios |
| Equipo | `schemas/schema-equipo.json` | Todos los miembros con bio y foto |
| Servicios | `schemas/schema-servicios.json` | Todos los servicios con descripción completa |
| Contenido | `schemas/schema-contenido.json` | Textos hero, filosofía, blog, cita fundador |
