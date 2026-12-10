Como Senior Frontend Developer y UX/UI Designer, aquí tienes la guía estratégica para tu proyecto de freeCodeCamp. El objetivo es elevar la aplicación de un "clon tutorial" a un producto de nivel profesional.

**Label:** Inference. Design judgments below are not verified. Contrast ratios need a checker such as WebAIM.

**1. Architecture**

- Use one ES module (`<script type="module">`) split into `api.js` (fetch, timeout, validation, cache), `view.js` (renders text and attributes only), and `app.js` (events and state). This is Qwen's Model/View/Controller split, kept lighter.
- Update known nodes with `textContent`. Skip Qwen's "Virtual DOM light".
- Markup: `<header>`, `<main>`, `<form role="search">` with a real `<label>`, `<section aria-labelledby>` for current weather, a `<ul>` for the forecast, and one `<p role="status">` for loading and error text.

**2. UX/UI**

```css
:root {
  --bg-sky: linear-gradient(160deg, #e0ecf8 0%, #b8cfe6 100%);
  --text-primary: #0f1b2d;
  --text-muted: #3d5068;
  --glass-bg: rgba(255, 255, 255, 0.6);
  --glass-border: rgba(255, 255, 255, 0.8);
  --accent: #1d6fb8;
  --focus-ring: #1a4f8b;
  --space-1: 0.5rem;
  --space-2: 1rem;
  --space-3: 1.5rem;
  --space-4: 2rem;
  --space-5: 3rem;
  --radius-m: 16px;
}
[data-theme="dark"] {
  --bg-sky: linear-gradient(160deg, #0b1424 0%, #1c2a4a 100%);
  --text-primary: #eef3fb;
  --text-muted: #a9b8cf;
  --glass-bg: rgba(255, 255, 255, 0.08);
  --glass-border: rgba(255, 255, 255, 0.14);
  --accent: #7cc4ff;
  --focus-ring: #9fd6ff;
}
```

- Layout: mobile-first single column with `--space-3` padding. At `min-width: 48rem`, switch to a grid of current conditions beside details. Size the temperature with `clamp()`.
- Hierarchy: city and temperature, then condition and icon, then a details grid, then the forecast.

**3. Motion and states**

- Skeletons match the final content's dimensions to avoid layout shift.
- Errors use `role="alert"` with a Retry button.
- Hover lift only under `@media (hover: hover)`. Honor `prefers-reduced-motion`.

**4. Components**

- Header: text logo left, theme toggle right with `aria-pressed`.
- Search: `<input type="search">`, Enter submits, and a clear button with `aria-label="Clear search"`.
- Footer: API attribution and a `<time datetime>` last-updated stamp.

**5. QA**

- Use a visible `:focus-visible` ring.
- Do not convey condition by color alone.
- Keep API keys out of committed client code.
- Use inline SVG icons and set a fetch timeout.

**6. Inspiration (not checked live)**

- Apple Weather, Carrot Weather, Windy.com, Linear.app

**Versus Qwen**

- **Adopted:** the MVC split, skeletons, retry errors, localStorage cache with a TTL, inline SVG, mobile-first.
- **Changed:** `div role="region"` becomes `section aria-labelledby`. Whole-card `aria-live` becomes one status line. Jest becomes `node --test`, which needs no dependencies (Inference). Glass opacity rises from 0.25 to 0.6 for text contrast. The dark accent `#764ba2` is too dim for text, so I lightened it.

## Design Techincal Specifications

**Label:** Inference. These are design recommendations, not verified against user testing.

**1. Header (Navigation Bar)**

- Logo (text wordmark) on the left, theme toggle on the right.
- Mobile: logo and toggle only. No hamburger menu, since the app has one screen and no navigation to hide.
- Desktop: same layout, with the header width matching the content grid.
- Sticky header is unnecessary for a single-screen app; keep it static to save vertical space.
- UX: the toggle shows its current state through `aria-pressed` and a visible icon.

**2. Search Container (Main CTA)**

- Place the search field directly under the header, centered, so it is the first interactive element.
- Structure: a pill-shaped field with a leading search icon, a visible or screen-reader-only label, and a trailing clear button that appears only when text is entered.
- Include a submit button inside the field on the right. Enter also submits.
- Recent searches: a horizontal chip row below the field, showing up to 4 saved cities. Hide it when there is no history.
- Mobile: full width. Desktop: capped width so it does not stretch across the screen.
- UX: show a short inline hint, such as "Try Madrid or Havana," only in the empty state.

**3. Hero Section (Main Data)**

- Visual hierarchy, in order: temperature, then city name, then condition, then the main icon.
- Layout: the temperature is the largest element. The city name sits above it as a smaller label. The condition text and icon sit beside or below it.
- Mobile: centered stack (city, temperature, icon, condition).
- Desktop: temperature and icon on the left, city and condition on the right.
- Show "feels like" as a secondary line under the temperature.
- UX: include the local date and time under the city name so the data reads as current.

**4. Details Grid (Secondary Data)**

- Metrics: humidity, wind speed and direction, UV index, pressure, visibility, and precipitation chance.
- Grouping: a 2-column grid on mobile and a 3-column grid on desktop. Each tile has an icon, a label, and a value.
- Group related metrics visually: atmosphere (humidity, pressure, visibility) in one row and exposure (wind, UV, precipitation) in another.
- UX: give each tile a short plain-language note, such as "Moderate" for UV, so the value is understandable without expertise.

**5. Forecast Section**

- Structure: a horizontally scrollable row for hourly data and a vertical list for the 5-day forecast.
- Each day shows the weekday, an icon, the high and low temperatures, and a precipitation bar.
- Mobile: horizontal scroll with snap points. Desktop: the full 5-day list fits without scrolling.
- Highlight today's row with a subtle border or background.
- UX: include a unit toggle (°C/°F) adjacent to the section heading.

**6. Footer**

- Data source attribution with the provider's name.
- Last-updated timestamp.
- Links to "About" and "Terms" if the project includes them.
- Credit line with your name and a link to the repository.
- Keep the footer visually light: small text and muted color, so it does not compete with the hero.

### 1. Arquitectura Frontend & Estructura

- **Arquitectura "Fat Model, Thin Controller" para Vanilla JS:**
  - Evita el "Spaghetti Code" (lógica mezclada en el HTML). Crea una clase o módulo principal `WeatherEngine` que gestione la lógica de negocio y el estado global.
  - **Separación de Responsabilidades:**
    - **`DOMManager` (View):** Solo recibe datos crudos (ej. `25°C`, `images/sun.svg`) y renderiza. No sabe de APIs ni de cálculos.
    - **`NetworkManager` (Model):** Maneja `fetch`, validación de respuestas y caché (localStorage como fallback).
    - **`AppController` (Controller):** El "cerebro". Recibe el input del usuario, pide datos al Model, y se los pasa al View.
  - **Estructura del DOM (Semántica y Rendimiento):**
    - Usa `<main>` para el contenido principal.
    - Usa `<section aria-label="current weather">` para los datos actuales.
    - Usa `<div role="region" aria-label="forecast">` para el pronóstico.
    - **Performance:** Evita manipular el DOM directamente con `document.getElementById` en cada render. Usa una estrategia de "Virtual DOM light" o simplemente actualiza solo los nodos que cambian (ej. solo el span de temperatura, no toda la tarjeta).

### 2. Dirección de Diseño (UX/UI)

- **Color Theory (Paletas Atmosféricas):**

  - **Modo Claro (Daylight):**
    - Fondo: Un gradiente sutil que evoca el cielo azul pálido, no un gris plano.
    - Texto: `#1a1a2e` (Azul medianoche muy oscuro) para alto contraste y elegancia.
    - Acentos: `#4facfe` (Azul cian) y `#00f2fe`.
  - **Modo Oscuro (Night Sky):**
    - Fondo: Un gradiente profundo que evoca la noche, no negro puro.
    - Texto: `#e0e0e0` (Blanco humo) para evitar fatiga visual.
    - Acentos: `#764ba2` (Violeta profundo) y `#667eea`.
  - **Variables CSS (`:root`):**

    ```css
    :root {
      /* Light Mode: Atmosphere */
      --bg-gradient: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      --text-primary: #1a1a2e;
      --text-secondary: #4a4a68;
      --glass-bg: rgba(255, 255, 255, 0.25);
      --glass-border: rgba(255, 255, 255, 0.4);
      --accent-color: #4facfe;
      --shadow-color: rgba(0, 0, 0, 0.1);
    }

    [data-theme="dark"] {
      /* Dark Mode: Night Sky */
      --bg-gradient: linear-gradient(135deg, #1e1e2f 0%, #2d2d44 100%);
      --text-primary: #e0e0e0;
      --text-secondary: #a0a0b0;
      --glass-bg: rgba(255, 255, 255, 0.05);
      --glass-border: rgba(255, 255, 255, 0.1);
      --accent-color: #764ba2;
      --shadow-color: rgba(0, 0, 0, 0.4);
    }
    ```

- **Layout & Espaciado (Escala 8px):**

  - **CSS Grid para Desktop:** Usa `grid-template-columns: 1fr 1fr` para dividir la pantalla: una columna para la ciudad/estado principal y otra para los detalles detallados (viento, humedad, UV).
  - **Flexbox para Móvil:** Cambia a `flex-direction: column` en `@media (max-width: 768px)`.
  - **Espaciado (Spacing Scale):**
    ```css
    :root {
      --space-xs: 0.5rem; /* 8px */
      --space-sm: 1rem; /* 16px */
      --space-md: 1.5rem; /* 24px */
      --space-lg: 2rem; /* 32px */
      --space-xl: 3rem; /* 48px */
      --space-xxl: 4rem; /* 64px */
      --border-radius-s: 8px;
      --border-radius-m: 16px;
      --border-radius-l: 24px;
    }
    ```
  - **Aireado en Móvil:** Usa `padding: var(--space-lg)` en el contenedor principal para que el contenido no toque los bordes.

- **Jerarquía Visual:**
  1.  **Hero (Nivel 1):** Nombre de la ciudad y Temperatura actual (Tipografía grande, font-weight ligero o bold, dependiendo de la estética elegida).
  2.  **Estado (Nivel 2):** Icono grande y descripción (ej. "Parcialmente Nublado").
  3.  **Detalles (Nivel 3):** Grid de 3x2 con iconos pequeños y datos (Humedad, Viento, etc.).

### 3. Micro-interacciones & Experiencia de Usuario

- **Animaciones Sutiles (Con CSS Transitions):**

  - **Fade-in:** Cuando los datos se cargan, aplica una animación `opacity: 0` a `opacity: 1` con un `transition: opacity 0.5s ease`.
  - **Hover States:** En las tarjetas de pronóstico por hora, aplica un ligero `transform: translateY(-5px)` y aumenta la sombra (`box-shadow`) al hacer hover.
  - **Transición de Tema:** Al cambiar de Light a Dark, anima el cambio de fondo y color de texto con `transition: background-color 0.5s, color 0.5s`.

- **Estados de Carga (Loading Skeletons):**

  - **No uses spinners genéricos.** Usa **Skeleton Screens** (rectángulos grises pulsantes) que imitan la forma de los datos que están cargando.
  - Ejemplo: Mientras carga la temperatura, muestra un rectángulo animado con `background: linear-gradient(90deg, #eee 25%, #f5f5f5 50%, #eee 75%)` y `background-size: 200% 100%`.

- **Errores (Error Boundaries):**
  - Si la API falla, no muestres un `alert()`. Muestra un div con borde rojo suave, icono de advertencia y un mensaje claro: "No pudimos encontrar datos para esta ciudad. Intenta de nuevo."
  - Incluye un botón de "Reintentar" dentro de este mensaje de error.

### 4. Elementos Específicos

- **Header Minimalista:**

  - Logo (texto simple, sin icono complejo) a la izquierda.
  - Botón de cambio de tema (Sol/Luna) a la derecha.
  - Fondo semitransparente con `backdrop-filter: blur(10px)` para efecto Glassmorphism.

- **CTA (Búsqueda de Ciudades):**

  - **Input Flotante:** No uses un botón "Buscar" separado. Usa un `input` con placeholder "Buscar ciudad..." que ocupe el ancho completo en móvil y se centre en desktop.
  - **Accesibilidad:** El input debe tener un `aria-label="Buscar ciudad"` y un botón de limpiar (X) que aparezca al escribir.

- **Footer Contextual:**
  - Texto pequeño y discreto: "Datos proporcionados por [Nombre de la API] | Diseño por [Tu Nombre]".
  - Incluye un enlace a "Términos de uso" o "Acerca de" si quieres mostrar más profesionalismo.

### 5. Puntos Críticos no mencionados (QA & Accesibilidad)

- **Accesibilidad (WCAG 2.1 AA):**

  - **Contraste:** Asegúrate de que el texto sobre fondos gradiente tenga un ratio de contraste de al menos 4.5:1. Usa herramientas como WebAIM Contrast Checker.
  - **Screen Readers:** Usa `aria-live="polite"` en la sección donde se muestran los resultados. Así, cuando los datos carguen, el lector de pantalla anunciará automáticamente la nueva ciudad y temperatura.
  - **Focus States:** Nunca quites el `outline` por defecto. Crea un `outline` personalizado que coincida con tu paleta de colores para que sea visible cuando se navega con teclado.

- **Performance:**

  - **Iconos:** Usa **SVG inline** en lugar de imágenes `.png` o `.jpg`. Son escalables, ligeros y puedes cambiar su color con CSS (`fill` o `stroke`).
  - **Caché Local:** Guarda los resultados de la búsqueda en `localStorage` para que, si el usuario vuelve a la app en 5 minutos, no necesite recargar los datos de la API inmediatamente.

- **Resiliencia de la UI:**
  - **Text Overflow:** Si el nombre de la ciudad es muy largo (ej. "Los Angeles"), asegúrate de que el texto no rompa el diseño. Usa `text-overflow: ellipsis` o permite que el contenedor crezca verticalmente.

### 6. Referencias de Inspiración

1.  **Apple Weather App (iOS):** Referencia máxima en **Glassmorphism** y claridad tipográfica.
2.  **Linear App (Linear.app):** Referencia en **UI moderna**, bordes sutiles, gradientes oscuros y micro-interacciones.
3.  **Notion:** Referencia en **Minimalismo funcional** y tipografía legible.
4.  **Vercel Dashboard:** Referencia en **Data Visualization** limpia y uso de espacios en blanco.
5.  **Airbnb:** Referencia en **Experiencia de búsqueda intuitiva** y feedback visual inmediato.

### Recomendaciones Senior Extra

- **Modularidad:** Aunque sea Vanilla JS, usa `import/export` (módulos ES6) en tu HTML (`<script type="module">`). Esto te obliga a pensar en la arquitectura como si fuera un framework.
- **Pruebas Unitarias:** Implementa una prueba básica con **Jest** para probar la lógica de conversión de unidades (Celsius a Fahrenheit) o el formateo de fechas. Esto demuestra madurez en QA.
- **Diseño Mobile-First:** Codifica el CSS primero para móvil y luego usa `@media (min-width: 768px)` para desktop. Esto asegura que la experiencia móvil sea prioritaria y no un "afterthought".
