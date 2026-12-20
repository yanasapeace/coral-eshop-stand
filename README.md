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

### Promo Carousel — five device variants

Source of truth: **Figma "Rich components" → Promo Carousel (1926:544351)**, the component set
with five device variants. The earlier build only had two breakpoints and the wrong mobile
layout; it is rebuilt from the master:

| Variant | Frame | Padding (t/r/b/l) | Title | Button |
|---|---|---|---|---|
| 1440+ | 1440×476 | 40 / 32 / 64 / 108 | 40/48 | 125×56 |
| 1280+ | 1280×476 | 40 / 32 / 64 / 124 | 40/48 | 56 high |
| 1024+ | 1024×380 | 32 / 32 / 56 / 32 | 32/40, max 440 | 48 high |
| 768+ | 768×380 | 32 / 32 / 56 / 32 | 32/40, max 440 | 48 high |
| 360+ | 376×480 | 20 / 16 / 56 / 16 | 24/32, full width | **full width** 48 |

Each slide has two rows inside a space-between column: the top row holds the badges on the
left and the **Ad Label** ("Реклама", dark pill 96×24, radius 160, 13/16 Medium + 14px info
icon) on the right; the CTA block holds the title and the button, 32 px apart (24 px on mobile).

Slides come from **named slots** of `C3MotionAxis` (`#s1`, `#s2`, …), so the dot count equals
`slides.length` and cannot drift. Dots, keyboard arrows and swipe drive the same `selected`.

### Arrow cursor (spec 2834:238832)

There are **no arrow buttons**. The pointer itself becomes a white arrow over each side:

| | 1440+ | 1280+ |
|---|---|---|
| Right zone | 380px | 380px |
| Left zone | 108px | 124px |

The left zone equals the banner's own left padding, so the cursor never covers the copy —
the asymmetry is intentional. Cursors are the exported `Arrow Cursor` vectors
(`Direction=Rigth` / `Direction=Left`, 64×56, stroke 3), rendered to PNG with alpha and inlined
by Vite. Zones are hidden below 768px, where the CTA spans the full width.

Images are exported by `scripts/optimize-hero-images.py` into `images/`: cropped to a 3.6:1
band around each subject, then AVIF + WebP at 1920/1280/960/640 for a `<picture>` srcset.

### Library dependencies

The master is a thin composition over the **common library**, not self-contained: 21 of its 32
nested components are remote. Anything that looks like a local part is really a library variant,
and its props are the source of truth:

| Part | Library variant | Consequence |
|---|---|---|
| Badges | `Size=md, Type=Text, Style=Secondary, Color=None/Positive` | White surface, no border — **not** outlined |
| Promo chip | `Color=Positive` | Green `positive-400` = rgb(84,148,30), **not** red |
| CTA | `Size=xl, Intent=Airy` (mobile `lg`) | 56 high desktop, 48 mobile |
| Ad Label | `Device=Desktop/Tablet/Mobile, State=Default` | dark pill, `slate-900` |
| Dots | `Count=4, Background=false` | 8×8, gap 12 |
| Info icon | `info-circle` | 14×14 |

Earlier the badges were built as `outlined` with a red discount chip — both wrong, because the
instance-level look was read instead of the library variant it points to.

### Mobile height is calculated, not fixed

The master's `360+` variant is `376×480` — that is the isolated component. On a real screen
the banner follows the rule in `DSGN - E-shop 2.0` → `Main Height - 360+` (18606:40831):

> Main banner's height depends on the browser's height. It should be calculated thus 50% of
> the Stories block is visible no matter how high is the User Device's browser.

```
banner = viewport - header(145) - spacer(32) - half(stories 104 / 2 = 52) = viewport - 229
```

Implemented as `min-height: max(480px, calc(100svh - 229px))`; `svh` keeps it stable while the
mobile browser chrome expands. The 480 px floor comes from the master so the banner never
collapses. Verified: 568/640/700 → 480, 740 → 511, 812 → 583, 900 → 671.

Note: the spec frame itself is 421 px tall for a 635 px content area, which shows 36% of the
Stories block — the frame predates the annotation. The rule was implemented as written,
because the note is explicit and repeated three times.
