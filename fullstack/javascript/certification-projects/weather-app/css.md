## CSS Design

**Label:** Inference. These are specifications for your design, not verified against a rendered build or accessibility audit.

**1. Design Tokens (described, not coded)**

- Color: define semantic names, not raw hues. Use `--bg-sky`, `--text-primary`, `--text-muted`, `--glass-bg`, `--glass-border`, `--accent`, `--focus-ring`.
- Each token has a light value and a dark value under the `:root` and `[data-theme="dark"]` scopes.
- Spacing: an 8px base scale with five steps (8, 16, 24, 32, 48px), expressed in rem.
- Radius: two values, 16px for cards and 999px for pills and chips.
- Type scale: four sizes. Body about 16px, label about 14px, metric value about 24px, hero temperature fluid between about 56px and 96px.
- Shadow: one soft elevation for glass cards, with a lower-opacity variant for dark mode.

**2. Layout Specifications**

- Base container: maximum width about 1100px, centered, with 16px side gutters on mobile and 32px on desktop.
- Mobile (below 768px): single column. Sections stack in order: header, search, hero, details, forecast, footer.
- Desktop (768px and up): two-column grid for hero and details. Hero takes about 55% of the width, details about 45%. Forecast and footer span the full width.
- Use CSS Grid for page-level structure and Flexbox for rows inside components such as the header, search field, and chip row.
- Touch targets: at least 44 by 44px for every button, chip, and toggle.

**3. Component Specifications**

- Glass cards: background uses `--glass-bg`, border 1px in `--glass-border`, radius 16px, and a backdrop blur of about 12px. Fall back to a solid background when backdrop filter is unsupported.
- Search field: height about 52px, radius fully rounded, internal padding 16px. Focus state changes the border to `--focus-ring` with a 3px outer ring.
- Details tiles: fixed minimum height so tiles do not shift when values change.
- Forecast items: fixed width on mobile (about 72px) so horizontal scroll stays predictable.

**4. Motion Specifications**

- Hover lift: 2px translate and a shadow increase over 200ms, only under hover-capable pointers.
- Theme transition: background and color over 300ms.
- Skeleton shimmer: 1.5s loop.
- Entrance fade: 300ms opacity and 8px upward translate, staggered by 50ms per section.
- All animations are disabled under `prefers-reduced-motion`.

**5. Accessibility Specifications**

- Text contrast: 4.5:1 minimum for body text and 3:1 for large text and icons. Verify each token pair with a checker.
- Focus: a visible 3px ring on every interactive element, never removed.
- Color is never the only signal for condition or UV level. Each value includes text.
