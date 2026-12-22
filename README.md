# E-shop 2.0 prototype stand (Coral Club)

Live: https://claude.ai/artifact/RFwiBg6BA1q8HUi9m1XJUK

Static prototype, no backend. Open `index.html` in a browser (or serve the folder: `npx serve .`).

| File | What |
|---|---|
| `index.html` | Shell: Shop / Checkout / Backoffice tabs, each page in an iframe. `checkout.html?items=N` sets the product count. |
| `checkout.html` | Checkout: Vue 3 app built on `@coralclub/c3` (Storybook components), compiled into one file. |
| `header.html` | Shop header, search suggestions, burger menu. |
| `dashboard.html` | Backoffice page. |
| `menubar.html` | Backoffice menu bar (Vue 3 + `@coralclub/c3`), `?open=0` for the collapsed state. Build: `cd ../menubar-vue && npm run build:stand && cp dist-stand/menubar.html .` |

## Pages — assembled pages live outside the stand

The stand is a **catalogue of components**; whole pages are assembled in `pages/` as
their own files. Keeping them apart is deliberate: a page carries its own ~1 MB
bundle, and loading pages inside the stand is exactly what makes the stand heavy.

Pages are grouped **by project**, and so is the stand's navigation. The stand has
three projects — the storefront (**Shop**), the **Checkout** and the **Backoffice**
— and each has its own components and its own assembled pages. So the **Pages
dropdown belongs to the project, not to the bar**: it sits immediately after that
project's own tab, and lists only that project's pages. The menus only link out, so
opening a page never loads its bundle into the stand.

| File | Project | What |
|---|---|---|
| `pages/index.html` | — | The list of assembled pages, grouped by project. |
| `pages/main-page.html` | Shop | Main page: header, hero banner, categories, navigation, footer. The default layout every new page starts from. |
| `pages/product-page.html` | Shop | Product page: gallery, Product Top, the purchase block, product details and Product Info. |
| `pages/backoffice-dashboard.html` | Backoffice | The back office as a page: menu bar, header and Business Pulse in the Figma layout. |

### The three levels of tabs

Navigation answers three questions, one per row, so the nesting is visible instead of
flattened into one long strip:

1. **`.tabs__top` — the project.** Shop / Checkout / Backoffice, each followed by its
   own `.tabs__pages` menu (`data-pages="<area>"`). One row of components per project
   lives below it (`.tabs__in`: `#shopTabs`, `#coTabs`, `#boTabs`).
2. **`.tabs__sub` — the children of one group**, shown only while a member of that
   group is open: `#subProductPage` (Product Top / Info / Description) and
   `#subPurchase` (Purchase block, Price Item, Product CTA, CTA Button,
   Notifications, CTA Floating).
3. `All pages` is a link out to `pages/index.html`, set apart at the end — it is not
   a fourth project.

One router at the end of `index.html` (`TABS / ROUTING BY #hash`) drives all three
rows from three tables — `AREA` (route → project), `CHILD` (route → child row) and
`ROW` (project → component row) — so a row can never disagree with the open view.
**When adding a section, add it to `ROUTES` and `NAMES`, and to `CHILD` if it is a
child**; the rows are derived, not hand-maintained.

A page owns nothing but the composition — it reuses the real components:

- header and footer are **`../header.html?embed=1`** (footer: `&view=footer`), the same
  components the stand shows. The header reports its height via
  `postMessage({type:'header:size'})`, so an open mega-menu overlays the page instead of
  being clipped by a frame that is only as tall as the bar;
- the hero is the real **`../hero-vue/`** build;
- the product blocks are the stand's own **`assets/product-components.js`** +
  `assets/product-components.css`, copied verbatim out of `index.html` (see
  “Never re-implement a section”);
- the back office page embeds **`menubar.html`**, **`boheader.html`** and
  **`dashboard.html`** as they are, and only arranges them — the composition itself is
  the same one the stand's `#bolayout` tab shows;
- **Popular categories** is the Section component itself, loaded from
  `assets/section-component.js` + `assets/section-component.css` and called the same way
  the stand's Page builder calls it. The page holds no markup, spacing or hover of its
  own for that section;
- the page gutter is the **same `--page-pad` scale** as `header.html` and every section
  (16 / 32 / 80 / 100 / 180 / 280 px), so header, hero and sections start on one line.

### Storefront navigation — why it is not a separate block yet

The page's navigation is the header's own: `<nav class="hd__items">` inside
`header.html`, which the page already loads. It is **not** extracted into a block, and
deliberately so:

- the navigation is **not a component** in the build. `App` in `header.html` branches only
  on `view=suggest` and `view=footer` — there is no `view=nav`;
- the **mega-menu is not in the DOM** while closed (0 `.mega` nodes). Vue renders it on
  click — 5.4 KB of markup across three L1 groups (*Our products* / *Shop by need* /
  *Special Diet*), plus the mobile `.mm-*` screens. There is no static markup to lift;
- **`header.html` has no source** in this tree. `boheader-vue/` is the *back-office*
  header, a different component. Per the skill: `header.html`, `checkout.html` and
  `dashboard.html` are finished builds without sources;
- the file is **shared** — `index.html` and `bolayout.html` load it too, so patching the
  minified bundle for one page would reach the stand and the back office.

So extracting the nav would mean hand-editing a shared minified bundle: the exact
re-implementation this project avoids. The path is to wait for a `header-vue` source and
lift `<nav class="hd__items">` + the mega-menu into a `Nav` component, so the stand and a
page load one component. What that component has to keep, as measured today:

| Contract | Value |
|---|---|
| nav root | `nav.hd__items`, items `div.hd__mega-anchor` + `a.hd__item` |
| top level | Products (mega) · Events · Promotions |
| mega L1 | Our products · Shop by need · Special Diet |
| mobile menu | `.mm-wrap` / `.mm__screen` / `.mm__l1` |
| parent messages | `header:size` (height to reserve), `header:state` (`{auth}`) |
| incoming | `header:set` (`{auth, checkout}`); query `embed`, `view`, `auth`, `checkout` |
| gutters | the shared `--page-pad` scale — never a second one |

### Never re-implement a section — take it

`assets/section-component.js` and `.css` are the stand's **own source**, extracted verbatim
from `index.html` (line ranges are noted per block in the JS). Re-typing a section by hand
drifts immediately: the copy gets the markup roughly right but loses the component's own
spacing, its per-breakpoint column maths and its hover, and it has to be re-fixed by hand
every time the component changes. Loading the component instead means a page and the stand
cannot disagree.

Only two edits were needed to lift it out of the stand:

1. the `<script>` wrappers that separate the blocks in the stand's HTML are dropped —
   they belong to the document, not to the module;
2. the modules the component closes over (`C3`, `ListingItem`, `AnnounceItem`, `Banner`,
   `RENDER`, `esc`, `HERO`) are carried along, plus the two things the Page builder passes
   in as props rather than data: `groupOn` / `colOn` (its Col Group / Col toggles) and
   `extra` (the "more" switch, off for this preset).

To call it, copy the builder's own call — `render()` in `index.html` — not a guess at the
props. `createSection(host, { title, link, content, groups, extra, showTitle, slider,
arrows, groupOn, colOn })`.

Two things to know when a page reuses a section from the stand:

1. **Sections need the C3 tokens.** The stand carries them inline; a page links
   `assets/c3-tokens.css` instead (the same block, split out so both share one copy).
   Without it every `--c3-st-*` reference resolves to nothing and the section collapses.
   The body needs `class="c3-main"`, or the layout variables the tokens depend on are missing.
2. **An element cannot match its own `@container` query.** The categories rules live in
   `@container sec (min-width: …)`, so the container has to be a separate wrapper
   (`.mp-cats-host`) around the styled element — the same `.sec-host > .sec` shape the
   stand uses. Putting `container-name` on the styled element itself silently kills every
   breakpoint inside it.

Both embedded frames are Vue apps that **mount after the iframe's `load` event**, and the
iframe is usually already `complete` by the time the page's script runs — so a slot height
adopted only in a `load` listener never gets applied. Each slot therefore measures on
`load` **and** immediately when the frame is already complete, then keeps in step through a
`ResizeObserver`. A `[hidden]` placeholder needs an explicit `display:none` rule, or it
stays painted on top of the loaded banner.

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
- The page builder's Hero wrapper takes the banner's **measured** height, not a fixed box.
  The old table (380 px below 768, 304 px for the 1024 tablet step) was shorter than the
  component it wrapped — the mobile variant is at least 480 px — so the CTA and dots were
  clipped on mobile and tablet. `createSection()` reads `.hero` inside the same-origin
  frame and watches it with a `ResizeObserver`; the CSS `@container hero` rules on
  `#bPage .hero-host iframe` are only a `file://` fallback.

`index.html` itself stays a static, build-free page. Its `C3` object remains a thin HTML
renderer that mirrors the Vue markup for the other components, as noted in its source.

### Promo Carousel — five device variants

Source of truth: **Figma "Rich components" → Promo Carousel (1926:544351)**, the component set
with five device variants. The earlier build only had two breakpoints and the wrong mobile
layout; it is rebuilt from the master:

| Variant | Frame | Padding (t/r/b/l) | Title | Button |
|---|---|---|---|---|
| 1440+ | 1440×476 | 40 / 100 / 64 / 100 | 40/48 | 125×56 |
| 1280+ | 1280×476 | 40 / 80 / 64 / 80 | 40/48 | 56 high |
| 1024+ | 1024×380 | 32 / 32 / 56 / 32 | 32/40, max 440 | 48 high |
| 768+ | 768×380 | 32 / 32 / 56 / 32 | 32/40, max 440 | 48 high |
| 360+ | 376×480 | 20 / 16 / 56 / 16 | 24/32, full width | **full width** 48 |

The side padding is the **page gutter**, not the isolated master's own inset. The master keeps
the product to the right (108 left / 32 right on 1440+, 124 / 32 on 1280+), but on a page the
banner has to line up with the sections below it, and the page design says so explicitly: in
*DSGN — E-shop 2.0* the Promo Carousel is bound to the same `Margin` variables as the sections
(`Desctop/L` = 100 at 1440+, `Desctop/M` = 80 at 1280+). The master's asymmetric inset is
therefore a component-in-isolation value; see **Page gutters** below for the shared scale.

Each slide has two rows inside a space-between column: the top row holds the badges on the
left and the **Ad Label** ("Реклама", dark pill 96×24, radius 160, 13/16 Medium + 14px info
icon) on the right; the CTA block holds the title and the button, 32 px apart (24 px on mobile).

Slides come from **named slots** of `C3MotionAxis` (`#s1`, `#s2`, …), so the dot count equals
`slides.length` and cannot drift. Dots, keyboard arrows and swipe drive the same `selected`.

### Arrow cursor (spec 2834:238832)

There are **no arrow buttons**. The pointer itself becomes a white arrow over each side:

| | 1440+ | 1280+ | 1024+ / 768+ |
|---|---|---|---|
| Right zone | 380px | 380px | 380px |
| Left zone | = left gutter (100px) | = left gutter (80px) | 32px |

The left zone equals the banner's own left padding, so the cursor never covers the copy —
the asymmetry is intentional. Cursors are the exported `Arrow Cursor` vectors
(`Direction=Rigth` / `Direction=Left`, 64×56, stroke 3), rendered to PNG with alpha and inlined
by Vite. Zones are hidden below 768px, where the CTA spans the full width.

Images are exported by `scripts/optimize-hero-images.py` into `images/`: cropped to a 3.6:1
band around each subject, then AVIF + WebP at 1920/1280/960/640 for a `<picture>` srcset.

### Desktop crop is anchored to the right

The banner frame is usually narrower than the 3.78:1 export, so `object-fit: cover` crops the
photo horizontally. Centring that crop ate the product — on the 768–1024 steps the bottle lost
its right edge (up to 268 source px at 900 wide). Desktop art direction places the product on
the right, so the image is anchored there (`object-position: right center`): the product keeps
its designed margin and only empty background is lost. The 360+ art direction stacks the
product above the copy, so it keeps `object-position: center` — otherwise the stack would slide
sideways.

## Page gutters — one scale for every block

The side padding is a **page** property, not a component's own: on one page the hero banner, the
sections, the header and the footer all start on the same vertical line. The scale comes from
Figma → *DSGN - E-shop 2.0* → variables → collection **Margin** (the responsive one):

| Viewport | 360+ | 768+ | 1024+ | 1280+ | 1440+ | 1800+ | 2200+ |
|---|---|---|---|---|---|---|---|
| Gutter | 16 | 32 | 32 | 80 | 100 | 180 | 280 |

Before this, the blocks disagreed: sections used 8/24/80, the header 8–16/24/32/80–100, the
footer 16/32/80 and the hero its own 16/32/108–124 — so on one page four different grids met.

- `header.html` owns the scale as `--page-pad` (one `:root` block, mobile-first media queries),
  feeding `--pad-l`/`--pad-r` for the header and the padding of `.ft__in` / `.ft__bar-in`.
- `.sec` resolves the same steps from its own width through `@container sec`, so a section
  works both on a page and on its own in the Section tab.
- `Hero.vue` resolves them through `@container hero`; its side padding is the gutter, so the
  banner's content is inset exactly like the sections below it. The arrow hit zone on the left
  reuses `--hero-pad-x`, keeping the "cursor never covers the copy" rule.
  The variable is declared on `.hero`, not on `.hero__slide`: the two arrow zones are siblings
  of the slide, so a slide-scoped variable left the left zone 0 px wide and its arrow cursor
  never appeared.
- The footer's `max-width: 1640px` cap was removed: it stopped the scale from growing on
  1800/2200 screens and broke the shared line.

## Page builder shows the whole page

The preview is the page, not a still: the real header (`header.html?embed=1`, sticky) and the
real footer (`…&view=footer`) are mounted around the sections.

- The header sticks under the tab bar. The stage clips with `overflow: clip` — `hidden` would
  make it a scroll container and the sticky header would scroll away with the page.
- The header's "scrolled" state lives in its own window, which never scrolls inside a 105 px
  frame, so the preview shadows `scrollY` on the frame's window and dispatches a `scroll` event
  with the page's real offset. Nothing is re-implemented and no wheel is swallowed.
- Two things cannot be drawn from inside a 105 px frame, so the preview mirrors them:
  the **scrolled shadow** (it falls below the frame and is clipped — the slot copies the
  `.is-scrolled` class from the component on the next frame) and the **overlays**
  (`.sp-overlay`, `.mega-overlay`, the mobile drawer are `position: fixed` to the frame, so
  the frame is stretched to the bottom of the visible preview while one is open, and it stays
  transparent so the scrims keep their real opacity instead of turning opaque).
- The footer has no `loading="lazy"`: far below the fold it would never report its height, so
  the frame sizes itself by measuring the component (plus its `header:size` message).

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
