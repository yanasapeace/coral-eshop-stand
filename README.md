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

## Hero banner — real C3 components

`hero-vue/` is a compiled **Vue 3 + @coralclub/c3 0.100.5** bundle (built with Vite and the
official `uiC3VitePlugin`). The Hero uses the published `C3Badge` and `C3Button` components —
not the hand-written HTML copies in `index.html`'s `C3` renderer — and takes every colour,
radius and type step from `--c3-*` tokens.

- Source: `../coral-hero-vue/src/Hero.vue`
- Rebuild: `cd ../coral-hero-vue && npm run build && cp -R dist/* ../coral-eshop-stand/hero-vue/`
- `#hero` shows both versions side by side: the real components and the legacy static copy.
- The page builder's Hero section embeds the same bundle in an iframe, so its container
  queries respond to the section width; `?title=` and `?cta=` override the copy.

`index.html` itself stays a static, build-free page. Its `C3` object remains a thin HTML
renderer that mirrors the Vue markup for the other components, as noted in its source.

### Carousel

The Hero is a 3-slide carousel built on **`C3MotionAxis`** (`axis="x"`, `direction="auto"`,
`animation-height`). Slides are the component's **named slots** (`#s1`, `#s2`, `#s3`), which is
how MotionAxis discovers them — so the dot count is always `slides.length` and cannot drift.
Dots, keyboard arrows and swipe drive the same `selected` model.

### Arrow cursor (spec 2834:238832)

There are **no arrow buttons**. Per the spec, the pointer itself becomes a white arrow
over the left/right part of the banner:

| | 1440+ | 1280+ |
|---|---|---|
| Right zone | 380px | 380px |
| Left zone | 108px | 124px |

The left zone equals the banner's own padding, so the cursor never sits over the copy —
the asymmetry is intentional. Cursors are the exported `Arrow Cursor` vectors from Figma
(`Direction=Rigth` / `Direction=Left`, 64×56, stroke 3), rendered to PNG with alpha and
inlined by Vite as data URIs. Zones are hidden on mobile, where the copy is full width.


Images are exported by `scripts/optimize-hero-images.py` into `images/`: cropped to a 3.6:1
band around each subject, then AVIF + WebP at 1920/1280/960/640 for a `<picture>` srcset.

