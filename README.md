# E-shop 2.0 prototype stand (Coral Club)

Live: https://claude.ai/artifact/RFwiBg6BA1q8HUi9m1XJUK

Static prototype, no backend. Open `index.html` in a browser (or serve the folder: `npx serve .`).

| File | What |
|---|---|
| `index.html` | Shell: Shop / Checkout / Backoffice tabs, each page in an iframe. `checkout.html?items=N` sets the product count. |
| `checkout.html` | Checkout: Vue 3 app built on `@coralclub/c3` (Storybook components), compiled into one file. |
| `header.html` | Shop header, search suggestions, burger menu. |
| `dashboard.html` | Backoffice page. |

## Important
- Every page is a **compiled, minified build**: Vue runtime, c3 components, CSS and images (base64) are inlined. This archive has only the built files; this is a prototype, not production code. Use it as a behaviour and layout reference, and take components from `@coralclub/c3` (npm, tested on 0.100.5).
- Fonts load from cdn.jsdelivr.net; everything else is offline.

## Behaviour implemented (checkout)
- Desktop >= 1024px: accordion sections (only one open at a time), popups = c3 Window `adaptive: 'modal'`, width 512; sticky popup CTA when content overflows; row actions in a c3 Tooltip popover.
- Mobile: Expandable sections, c3 ActionSheet drawers (`actionSheetRight`, width sm).
- Pickup: desktop full-screen picker (list + map), mobile drawer; map is a static Google-style SVG with pins from the `map-marker` component (a real map provider is needed in production).
- Many products (>3): photo strip + full list in a popup/drawer.
- Focus ring only for keyboard (`:focus-visible`). Prices in USD.
