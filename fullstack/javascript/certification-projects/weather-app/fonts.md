### Fontshare (La mejor opción gratuita y moderna)

Fontshare es una biblioteca de fuentes gratuitas creada por Indian Type Foundry. Son de alta calidad, muy modernas y no requieren registro.

Pasos:

Entra a Fontshare.
Busca una fuente (ej. "Shift", "Clash").
Haz clic en "Download".
Descomprime el zip. Dentro verás un archivo llamado @font-face.css.
Abre ese archivo, copia el código y pégalo en tu proyecto.

**Label:** Inference. Font availability and licensing on Fontshare should be verified on the site before download.

**Typography Proposal: Weather App**

**Font pairing**

- **Display (hero temperature, city name):** Satoshi Bold. Geometric and clean, with strong numerals at large sizes. Avoids the generic Inter/Roboto feel.
- **Body and UI (labels, metrics, forecast, search):** General Sans Regular and Medium. Humanist proportions, legible at 14–16px, and its figures stay readable in small tiles.
- **Alternative if you want more character:** Clash Display for the hero, paired with General Sans for body.

**Why this pairing**

- Both are available on Fontshare, which is free for commercial use under the ITF license (Inference, verify the current terms).
- Satoshi and General Sans share a similar x-height, so mixed sizes in the same card stay visually consistent.

**Type scale (matches the earlier spec)**

- Hero temperature: Satoshi Bold, fluid 56–96px, line-height 1.
- City name: Satoshi Medium, 24px.
- Metric values: General Sans Medium, 24px, tabular figures.
- Labels and captions: General Sans Regular, 14px, muted color.
- Body: General Sans Regular, 16px, line-height 1.5.

**Local file setup (described, not coded)**

- Download only the weights you use: Satoshi 500 and 700, General Sans 400 and 500. Fewer files means faster loading.
- Store as `.woff2` in a `fonts/` folder.
- Preload the hero weight only, to avoid blocking first paint.
- Use `font-display: swap` so text appears immediately with a fallback.
- Fallback stack: system-ui, then sans-serif, sized to match to limit layout shift.

**Accessibility**

- Keep body text at 16px minimum. Do not scale below 14px for any readable text.
- Enable `font-optical-sizing` where variable fonts are used.
- Do not use all caps for long strings; limit uppercase to short labels with added letter-spacing.
