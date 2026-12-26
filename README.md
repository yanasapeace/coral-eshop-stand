# E-shop 2.0 prototype stand (Coral Club)

Live: https://claude.ai/artifact/RFwiBg6BA1q8HUi9m1XJUK

Static prototype, no backend. Open `index.html` in a browser (or serve the folder: `npx serve .`).

| File | What |
|---|---|
| `index.html` | Shell: Shop / Checkout / Backoffice / Affiliate tabs, each page in an iframe. `checkout.html?items=N` sets the product count. |
| `checkout.html` | Checkout: Vue 3 app built on `@coralclub/c3` (Storybook components), compiled into one file. |
| `header.html` | Shop header, search suggestions, burger menu. |
| `dashboard.html` | Backoffice page. |
| `menubar.html` | Backoffice menu bar (Vue 3 + `@coralclub/c3`), `?open=0` for the collapsed state. Build: `cd ../menubar-vue && npm run build:stand && cp dist-stand/menubar.html .` |

## Pages — assembled pages live outside the stand

The stand is a **catalogue of components**; whole pages are assembled in `pages/` as
their own files. Keeping them apart is deliberate: a page carries its own ~1 MB
bundle, and loading pages inside the stand is exactly what makes the stand heavy.

Pages are grouped **by project**, and so is the stand's navigation. The stand has
four projects — the storefront (**Shop**), the **Checkout**, the **Backoffice** and
the affiliate programme (**Affiliate**) — and each has its own components and its own
assembled pages. So the **Pages
dropdown belongs to the project, not to the bar**: it sits immediately after that
project's own tab, and lists only that project's pages. The menus only link out, so
opening a page never loads its bundle into the stand.

| File | Project | What |
|---|---|---|
| `pages/index.html` | — | The list of assembled pages, grouped by project. |
| `pages/main-page.html` | Shop | Main page: header, hero banner, stories, categories, navigation, footer. The default layout every new page starts from. |
| `pages/product-page.html` | Shop | Product page: responsive Product Top (gallery + product header + details), Product Description and Bestsellers. |
| `pages/backoffice-dashboard.html` | Backoffice | The back office as a page: menu bar, header and Business Pulse in the Figma layout. |
| `pages/backoffice-personal-account.html` | Backoffice | The personal account («Личный аккаунт» → «Мои данные») as a page: menu bar, header and the `mydata.html` screen. |
| `pages/affiliate-portal.html` | Affiliate | The affiliate's own cabinet: Home, Orders, Money, Links and codes, Product library, Documents, Welcome gift. |
| `pages/affiliate-admin.html` | Affiliate | The operators' panel: Applications, Waiting for RAO, Affiliates, Reports, Rates/offers/gifts. |

### Product Top — the responsive block

`assets/product-top-v2.js` and `assets/product-top-v2.css` compose the stand's
Product Top pieces with the adaptive Product Gallery. The wrapper is a container,
so the same render is shown at 1440 / 1024 / 768 / 375 in the stand.

- **1024 and wider:** two columns. The gallery is flush with the left edge (desktop:
  hero + 3 tiles; 1024: hero + 2 × 2 tiles) and the product header sits in the right
  half with the page gutter. The gallery sticks below the site header and scrolls in
  its own box when it is taller than the viewport.
- **Below 1024:** the gallery is a full-width 360 px swipe slider with the same photos
  and pagination dots; the product header follows underneath.
- The whole pre-description product content is one `ProductTop.render()` call
  (breadcrumbs, title, synopsis, buy box, delivery, attributes, details and
  composition), not the old separate Product Info / Purchase sections.

### Affiliate — where the two screens come from

Both screens are rebuilt from the separate prototype project
**«Coral Club Affiliate — Portal & Admin»** (`Main.dc.html`, `Admin.dc.html`), which
was built from the Release 1 deep dive on the build mindmap. Those prototypes are not
part of this stand and are not embedded: they were standalone `.dc.html` files with
their own palette (`#C8473F`), their own type and no components at all.

The structure, the copy and the flows are kept; the skin is **`@coralclub/c3`**.
Sidebar, cards, tables, pills and the responsive shell are shared by both screens
through **`assets/affiliate-components.css`** (one file, `.afp-*` for the portal and
`.afa-*` for the admin, over a common `.afs-*` shell), so the two halves cannot drift
apart. **No component is re-implemented per page** — the same rule as everywhere else.

Working flows, because a prototype that only looks right is half a prototype:

- **portal** — signing the agreement clears the hold banner, flips the contract pill
  to *Signed*, releases October's statement, and turns *Sign to withdraw* into
  *Withdraw*; the code field validates (4+ letters, not the code you already have) and
  leaves a *Waiting for approval* state behind; the gift picker walks
  choose → order summary → done;
- **admin** — approving an application moves it into *Waiting for RAO*; marking RAO
  done creates the affiliate, so it appears on *Affiliates* and in the *Combined
  report*; offers and gifts pause and activate; *Export CSV* downloads the rows that
  are on screen.

Everything is sample data held in the page, so a reload resets it.

### Personal account — what the screen changes

`mydata.html` is the «Личный аккаунт» → «Мои данные» screen, a Vue 3 + `@coralclub/c3`
component (source: `../mydata-vue/src/MyData.vue`; rebuild: `cd ../mydata-vue && npm run
build:stand && cp dist-stand/mydata.html .`). It carries four deliberate differences from
the older mockups, all four taken from the revised Figma frame *17429:94207* in
«Личный кабинет 3.0»:

1. **No «Текущий пароль».** The password form is «Новый пароль» + «Введите пароль
   повторно» + «Изменить пароль». In the mockup the first Form Item of the Password-Block
   is `visible: false` — the field is hidden, not merely absent from the picture. The site
   never had it either.
2. **ИИН is read-only.** It sits in the profile card next to «Дата рождения» and
   «Страна, город», with no «Изменить» and no «+ Добавить»; an empty value renders as a
   dash rather than an input, so it cannot be added from the UI at all. The caption under
   the card lists it too: «Для изменения ФИО, даты рождения и ИИН обратитесь в компанию»
   (the Kazakhstan rule).
3. **Telephone is optional.** While there was no number the button reads «Сохранить» — the
   stand's general empty-field pattern, the same one the address and birth-date rows use —
   and only switches to «Изменить телефон» once a number exists. The empty state is
   reachable for review at `mydata.html?empty=phone`.
4. **The tab is «Мессенджеры», and there is no «Социальные сети» block.** The main site
   carries messengers only, and the extra functionality is out of scope for this version,
   so the tab does not promise what the screen does not show.

The mockup's own caption and tab still read the older wording — see `needs review` in the
handoff note; the two are text-only and do not change the layout.

### The three levels of tabs

Navigation answers three questions, one per row, so the nesting is visible instead of
flattened into one long strip:

1. **`.tabs__top` — the project.** Shop / Checkout / Backoffice / Affiliate, each
   followed by its
   own `.tabs__pages` menu (`data-pages="<area>"`). One row of components per project
   lives below it (`.tabs__in`: `#shopTabs`, `#coTabs`, `#boTabs`, `#affTabs`).
2. **`.tabs__sub` — the children of one group**, shown only while a member of that
   group is open: `#subProductPage` (Product Top / Info / Description) and
   `#subPurchase` (Purchase block, Price Item, Product CTA, CTA Button,
   Notifications, CTA Floating).
3. `All pages` is a link out to `pages/index.html`, set apart at the end — it is not
   a project of its own.

One router at the end of `index.html` (`TABS / ROUTING BY #hash`) drives all three
rows from three tables — `AREA` (route → project), `CHILD` (route → child row) and
`ROW` (project → component row) — so a row can never disagree with the open view.
**When adding a section, add it to `ROUTES` and `NAMES`, and to `CHILD` if it is a
child**; the rows are derived, not hand-maintained.

A page owns nothing but the composition — it reuses the real components:

- header and footer are **`../header.html?embed=1`** (footer: `&view=footer`), the same
  components the stand shows. The separately packaged `footer-region.html` unit
  composes the C3 footer with Region & Language in a normal Vue host.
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
- the page zeroes **four** variables on a Section inside `.mp-sec`, not two:
  `--pad-x` / `--pad-y` (the component's own gutters and surface) **and** `--col-px` /
  `--items-px`. The last pair is not a gutter the page supplies — together they are the 8px
  the strip adds *inside* the section on the narrow platforms (col 6 + items 2), which the
  component pairs with its own `--pad-x`: the Figma mobile section is `pad 8` and its strip
  `pad 8`, so the two land the first tile exactly on the gutter. Zeroing only `--pad-x` left
  that 8px behind and pushed every card to **24px** from the edge while the section title
  stayed on the **16px** line — the section's content no longer began where its heading did.
  Desktop hid the bug because the 1280+ step already sets both to 0;
- **Stories** is likewise the stand's own component, loaded from
  `assets/stories-component.js` + `assets/stories-component.css` and called with
  `CoralStories.row(host, { cards })`. It sits **directly under the hero**, as it does on
  the site, and its circles are **centred** on the page. The page adds no markup or spacing
  for it — only two things the component cannot know on its own: the image paths are rebased
  (`assets/stories/…` → `../assets/stories/…`, the same reason the section presets are
  rebased), and the centring, which is switched on from **1400px** where the row starts to
  fit. Below that the row stays a left-anchored swipe, because a scroller whose content
  overflows cannot centre it — and `justify-content: safe center` is not a substitute: it
  does fall back to `start`, but it still reserves the centring space at the end, so the
  tail of the row stops being reachable;
- the two gaps around **Stories** are their own sizes, taken from the mockup's own spacers
  rather than the page's generic section rhythm: **40px** from the hero above and **64px** to
  the categories below on desktop, **32px** and **24px** on a phone. `Main - 1440+`
  (`1376:40460`) stacks Promo Carousel → Spacer 40 → Stories → Spacer 64 → categories, and
  `Main - 360+` (`1376:40542`) has 32 then 24. They are written as adjacent-sibling rules
  (`.mp-hero + .mp-sec:has(.mp-stories)`) so the hero and section rules do not have to be
  bent and nothing else on the page shifts;
- the page gutter is the **same `--page-pad` scale** as `header.html` and every section
  (16 / 32 / 80 / 100 / 180 / 280 px), so header, hero and sections start on one line.

### The header on a page — one shared wiring file

Every Shop page embeds the real `header.html`, and all three of them load
**`assets/page-header.js`** rather than re-declaring the same listener. The stand's Page
builder (`index.html`, the `#page` tab) is the reference: it is where this behaviour was
worked out. Three things have to be done with the component's `header:size` message, and each
one was a separate bug when the pages only half-did it:

1. **The slot follows the bar** — `base` is the bar's own height, `h` the taller value while a
   menu or the search panel is open.
2. **An open menu is a full-screen layer.** When `h` exceeds `base`, the frame is stretched to
   the bottom of the viewport. Sizing it to `h` alone left the scrim and the panel stopping
   where the frame did, with the page showing through underneath.
3. **The frame cannot see the page scroll.** The component reads `window.scrollY` to slide its
   top part away on mobile, but it lives in an iframe — its own `scrollY` is always 0. The
   module shadows the property on the frame's window and dispatches a `scroll` event there;
   without it the mobile bar never hides.

Two traps worth knowing:

- **The slot must reserve the CLOSED bar, never an open panel.** The component reports a larger
  `base` while its search row shows (105 → 117), and reserving that grew the slot with the
  panel and pushed the whole page down by the difference — the "overlay shifts the content"
  bug. An open panel floats, so it needs no room at all.
- **The stand cannot be copied for this, and it is worth knowing why.** The `#header` tab
  shows the component in a ~600px-tall frame, so the user scrolls *inside* it and the
  component's own `window.scrollY` works with no help at all. The Page builder (`#page`) puts
  it in a scroll container too, and at a narrow width it still renders `hd--desktop` (117px)
  because its frame is wider than the preview — so it never exercises the mobile path either.
  On a real page the frame is 105px and the *document* scrolls, which the component cannot
  see. The module is what bridges that; the component's behaviour it drives is the stand's
  documented one: *"only the search row stays, and scrolling up brings the upper part back"*.
- **The shadow goes on the frame, not the slot.** The slot reserves the closed bar height
  (117) while the frame follows the bar as it collapses (to 73), so a shadow anchored to the
  slot's bottom edge ends up **44px below the visible bar** — it reads as detached and lands
  on the content instead of under the header. The frame is exactly as tall as the bar, so it
  carries the shadow; being absolutely positioned, it is not clipped by the slot. The catalog
  keeps its own exception: the shadow disappears once the chip row docks (`is-docked`),
  because the row then rests directly against the bar and there is nothing left to separate.
- **The slot must never be resized from the live measurement.** The component animates its
  collapse and reports its own animating height every frame — **167 `header:size` messages in
  under three seconds while scrolling, `base` swinging 135…153**. Writing those to the slot
  changed the document's height on each message, which moved `scrollY`, which re-ran the
  scroll handler: the page oscillated a few pixels forever (`slotH` 121 → 146 → 129, `docH`
  moving with it) and the collapse animation never reached its end, so the header's top strip
  stayed permanently half-faded and clipped by about 8px. The slot is in flow, so it holds one
  stable number — the tallest closed reading — while the frame, absolute inside it, follows
  the animation freely. Measured after the fix: `scrollY` and `docH` constant, and the bar
  settles to its real collapsed state (top strip and bar row at `height: 0`, `opacity: 0`).
- **Nothing may shrink the frame while a panel is open.** An open menu or search needs the
  frame stretched to the whole viewport so its layer covers the page, but a second routine
  (`fitFrameToBar`) keeps the frame matched to the bar's own height so a collapsed bar does
  not leave an empty band. It ran unconditionally, so right after the stretch it put the frame
  back to the bar's 117px and clipped the panel to a strip — the search panel and the
  mega-menu then hung over the page *below* the bar instead of over it. It now stands down
  while a panel is open.
- **A missing helper killed the mirror silently.** `reportVisible` was called but had no
  definition after an edit, so the callback threw a `ReferenceError` before reaching the line
  that mirrors `is-scrolled` onto the slot — the bar hid correctly but its shadow never
  appeared, and nothing in the console pointed at it. Worth re-checking after any edit to
  this file: one undefined name silently disables everything after it in the callback.
- **Where the header parks is not the CSS `top`.** The catalog's header is `sticky; top: 0`
  but a top bar sits above it, so it actually parks at 49. Deriving the offset from CSS gives
  0 and the scroll mapping is then wrong by that much — the bar reacts late and lags (at a
  600px scroll the catalog reported 197 instead of ~551, so it barely moved). What matters is
  the header's **document** position, and that is fixed: `scrollY + rect.top`, captured once
  before anything moves. Reading it live is circular, because a parked sticky element's rect
  stops tracking the document. One subtraction after that.
- **The slot must be out of flow too.** `.cp-head` had its iframe in normal flow, so when an
  open menu stretched the frame to the full viewport the *sticky slot* grew with it and pushed
  everything below down by ~750px. The slot reserves the CLOSED bar; the frame is absolutely
  positioned inside it, exactly as `.mp-head` does.

A page names its slot and can be told the bar height when it changes:

```js
window.PAGE_HEADER = { slot: '.cp-head', onSize: h => …, onVisible: h => … };
```

The catalog uses both: its pinned chip row offsets by the bar height that is *really* on
screen, which shrinks as the mobile bar slides away.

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

## Stories — the circles row and the viewer

The **Stories** block is the one component taken from the *live storefront*
(`coralclub.online`, RU) rather than from Figma. Both halves are the site's own:

| Site | Stand | What |
|---|---|---|
| `.im3-stories` | `.stories` | the circles row under the hero |
| `.im3-stories-card-small` | `.stories-card` | circle + name + unread dot |
| `.im3-stories-modal` | `.stories-modal` | the viewer opened by a circle |
| `.im3-stories-slider-*` | `.stories-slider-*` | the card carousel inside the viewer |

Sources: `assets/stories-component.js` + `assets/stories-component.css`, mirrored inline in
`index.html` under the `STORIES` banner, plus `assets/stories/*.webp` (the site's 11 previews
and its story image, downloaded).

**The page is a JS single-page app**, so `curl` alone finds nothing — the Stories markup is
client-rendered. It was read out of the live DOM through CDP (`scripts/cdp-probe.mjs` in the
workspace root), with the modal captured in its open state; the class names, the geometry and
the CSS rules come from that capture, not from a guess at the picture.

What was kept, what was changed:

- **Kept.** Markup and class names; the circle as a **C3 icon** `circle` at size `5xl`
  (**80 px**, measured on the site) with the preview as its mask and a 1 px `default-normal`
  border; the unread dot as a **C3 badge** `dot` / `secondary` / `jade` at the top-right; the
  viewer card **416 × 740** with neighbours at **333 × 592**, dimmed by an overlay that is
  `neutral-mute` **with its paired `-opacity` variable**; the scrims (130 px top, 280 px
  bottom); the 3 px progress bars; hover ring 4 px outside the circle.
- **Changed.** The site's Swiper is not a dependency here — the row is a native snap scroller
  and the viewer centres the active card with a `translateX`, which is Swiper's own geometry
  without the library. The site's private `--sys-*` aliases are resolved to the C3 tokens they
  point at. The row adapts through `@container stories` (a section must work on its own); the
  viewer is a fixed overlay outside that container, so its breakpoint is the viewport's.
- **Offline.** Every card's second frame is a video pointing at `coralclub.ru`; the stand keeps
  that markup and plays the poster, so the frame arrangement is visible without the network.
- **The row is not clipped at the container.** The site puts `overflow:hidden` on
  `.im3-stories`, which clips the 16px bleed and makes the last 16px of the last circle
  unscrollable. Removed here: the scroller already hides its own scrollbar, so nothing is lost
  visually, and the whole row becomes reachable.
- **Surface tokens carry an opacity.** The modal's background is `subtle-invert` **together with
  its `-opacity` companion** (`rgba(7,18,27,.9)`); without it the surface renders opaque. The
  same pairing applies to the neighbour overlay (`neutral-mute`) and to the ring borders.
- **`close`** is not in the stand's 28-glyph registry. It is taken from the C3 package
  (`dist/media/icons/x-md.svg`) rather than drawn, per the design-system rule.
- **`needs review`.** The site's row has 13 slides: the 11 real ones plus **two Swiper loop
  duplicates** of the last. The stand carries the 11 real cards and scrolls natively, so there
  is no duplicate to keep.

### The viewer follows the mockup on mobile, not the site

The site lays the viewer out the same way at every width, so on a phone the story card
floats in the middle of the screen at its desktop size (333 × 592) with the page visible
around it. That is wrong, and the **mockup** is the authority here — Figma *Rich components*,
`Stories Frame` component set (`2496:36149`), variant **`Platform=Mobil`** (`2500:7615`).
Three things come from it and differ from the site:

| | Site / before | Mockup (`Platform=Mobil`) |
|---|---|---|
| Card on a phone | 333 × 592, neighbours visible, rounded | **fills the viewport**, no neighbours, square |
| CTA button | `ghost` — teal text, no fill | **white filled, dark text**, full width (`Intent=Airy`, Size=lg) |
| Close | floats on the dark backdrop above the card | **inside the card**, in the header row, right-aligned against the name (`Button Secondary`, Size=x, Icon=Only, 32 × 32, plain white ✕) |

The mockup's own geometry is kept: Header `pad 24`, gap 8; Title row 355 wide (the card minus
2 × 24); Footer `pad 24` sides with **48 at the bottom**, its children 24 apart. The tablet and
desktop steps still follow the site — card 416 × 740 with dimmed neighbours at 333 × 592 and
the floating close — so the two sources do not disagree where the site is right.

### The arrows, from the mockup's own `Section Arrow`

The row's arrows follow the mockup, not the site. Figma *Rich components*, `Stories Carousel`
(`2364:9547`), **`State=Hover`** holds them: a `Section Arrows` instance (`Size=sm`) whose
children are `Section Arrow` → **`Button Outline`, Size=xs, Intent=Neutral, Icon=Only`** — a
**36 × 36 outlined round button** with a 20px chevron, inset **44px** from the row's edges and
centred on the circle band (the mockup's band is 48px tall at `y=16` of the 104px row, which
puts the control's middle exactly on the circle's).

Two things had to be fixed to get there:

- **The control was collapsing to 14 × 4.** The registry the component builds its icons from
  is declared `const C3` inside `index.html`'s own `<script>`, so it was never on `window` —
  `window.CoralSection` was `undefined`, and every C3 lookup in `assets/stories-component.js`
  fell through to bare markup with no glyph. `index.html` now publishes the registry
  (`window.CoralSection = { C3 }`), and the arrows are built through `C3.button()` the same
  way the Section component builds its own.
- **The glyphs are swapped in `@coralclub/c3@0.100.5`**: `arrow-left-lg` points right. The
  arrow is therefore requested crosswise, which is the workaround the Section component
  already carries in a comment — the left arrow asks for `arrow-right-lg` and vice versa.

The 44px inset and the 26px vertical offset are not steps on the C3 scale (it runs 40 then 48,
and 20 / 24 / 28), so the nearest step is used for each rather than an off-scale value; the
arrow still lands on the circle's centre line to within 2px.

### The close control, from both mockups

The close is the same control in both placements, and neither mockup draws it as a bare glyph:

| Source | Spec |
|---|---|
| *DSGN — E-shop 2.0* `2830:98129` (the 1440+ viewer) | `Button Secondary`, Size=x, Intent=Neutral, Icon=Only at (1384, 24) — **32 × 32** |
| *Rich components* `2500:7615` (Platform=Mobil) | the same control, in the card's header row, right-aligned against the name |

Its fill is **white at 5%** with a white `x-md` and **no border ring** — a subtle translucent
disc. It is not built through `C3.button()`, because the button's palette paints the glyph mask
with the light-surface ink, which renders a *dark* cross on the dark viewer; the control draws
its own disc and lets the mask inherit its colour instead, so the glyph is white in both
placements. Desktop puts it top-right of the screen (as the site does); mobile puts it in the
card's header row (as `Platform=Mobil` does).

### The row sits on the gutter, and the snap line follows the padding

Two separate things kept the circles off the page's gutter on the narrow steps.

**The snap line ignored the padding.** The scroller carries inline padding so the circles land
on the gutter (the mockup's mobile row is `padding: 0 16px` with its first item on `x=16`), but
`scroll-snap-type: x mandatory` snapped the first slide to the *box* edge and quietly scrolled
that padding away — `scrollLeft` was already **20** on load and the row sat 20px left of the
gutter. `scroll-padding-inline` has to repeat the same value; the C3 library's own
`HorizontalScroll` carries the identical pairing.

**The gap was the desktop one.** The row used a 24px gap on every platform, but the mockup's
`Platform=Mobil` Stories Carousel steps 16 → 124 → 232 with 92px items — a **16px** gap
(step 108, not 116) — so mobile now uses that while the wider steps keep 24.

Measured after the fix: the first circle is on the gutter at every width (16 / 32 / 100) and
`scrollLeft` starts at 0.

### The hover ring was being clipped

The ring is drawn on the circle's `::before`, 4px outside it, and the scroller clips on both
axes (it has to, to scroll). The row is flush with its own box, so the ring was cut at the top
and on the right. The scroller now carries 4px of padding on each side — and the same
negative `margin-inline`, so the circles still start on the page gutter — which gives the ring
its room without moving the row.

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

### Which axis the banner photo fits to

The picture is not fitted by a fixed axis — it follows the tighter one, and the frame crosses
between the two cases at the artwork's own ratio:

```
frame wider than the artwork  ->  height is the limit -> fits by HEIGHT, spare room at the sides
frame narrower than it        ->  width is the limit  -> fits by WIDTH, crops vertically
```

`object-fit: cover` is exactly that rule, so no per-breakpoint fitting is needed:

| | frame | artwork | behaviour |
|---|---|---|---|
| Desktop 380 tall | 3.789 | 3.787 | fits by **height** — nothing cropped |
| Desktop 406 / 480 | 3.547 / 3.000 | 3.787 | fits by **width** — crops vertically |
| Mobile 480 tall | 0.813 | 0.783 | fits by **height** — nothing cropped |
| Mobile 567 / 655 | 0.688 / 0.595 | 0.783 | fits by **width** — crops vertically |

The mockup's own mobile frame, 376×480, *is* the mobile export's ratio (752×960 = 0.783) to the
decimal, so at the drawn size it crops nothing at all — which is why the mobile layer is drawn
with `STRETCH / STRETCH` constraints rather than a crop.

### Desktop crop is anchored to the right

The banner frame is usually narrower than the 3.78:1 export, so the picture fits by width and
`object-fit: cover` crops the photo horizontally. Centring that crop ate the product — on the
768–1024 steps the bottle lost its right edge (up to 268 source px at 900 wide). Desktop art
direction places the product on the right, so the image is anchored there
(`object-position: right center`): the product keeps its designed margin and only empty
background is lost — and because the crop is vertical when the frame is taller than the
artwork, it comes off the top, where there is only background. The 360+ art direction stacks
the product above the copy, so it keeps `object-position: center` — otherwise the stack would
slide sideways.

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

The mockup's numbers are the *mockup's* chrome and rows, though, and the page's are its own:
its bar is 33 (not part of the mockup's browser chrome), its header 156 (not 145), and its
Stories row **112** tall (not 104). Measured on the page, the stack above the Stories block
is `bar 33 + header 156 + spacer 32 = 221`, and half of Stories is `56`, so the page uses

```
banner = 100svh - 277,   with the 480 floor kept
```

Using the mockup's 229 directly left only **8px** of the Stories row in view instead of half,
which is what the measurement caught. Verified: 667 → 480 (floor) · 812 → 535 · 844 → 567 ·
932 → 655, with exactly **50%** of the Stories block visible at every height above the floor.

As on desktop this is a real `height` driven by the page (`--hero-h`), not a `min-height`
inside the frame: with a floor-only rule the banner sat at 480 on every phone and never
followed the browser at all. The 480px floor is the master component's isolated size, kept so
the banner never collapses; `svh` keeps it stable while the mobile browser chrome expands.

Note: the spec frame draws a 421px banner and so shows more than half of Stories — the frame
predates the annotation. The rule was implemented as written, because the note is explicit
and repeated three times.

### Desktop height is calculated too — 70% of the Stories row stays visible

From **1440+ down to 1024+** the banner is also viewport-driven. The rule is in
`DSGN - E-shop 2.0` → `Section 9` (`18662:401624`):

> Высота главного баннера зависит от высоты браузера. Она должна рассчитываться так, чтобы
> верхние **128 пикселей** блока категорий были видны независимо от высоты браузера
> устройства пользователя. — *from 1440+ to 1024+*

The spec anchors the banner to a slice of the **Categories** block; this build anchors it to
a share of the **Stories** row instead — 70% of it — which is how the mobile step has always
read, so the two now say the same thing. The amount is a dial; the formula is what changes
with it.

Everything above the Stories row is subtracted from the viewport. Measured on the page rather
than assumed — the stand's own bar 33 + header 117 + the 40 rung = **190**, and 70% of the
112px Stories row is **78.4**:

```
banner = 100svh - 268.4,  held up by the 380 floor only
```

**There is no upper bound.** A cap would freeze the banner from the height where the formula
first crossed it, and every taller browser would then show *more* than the 70% asked for
instead of the same 70% — with a 480 cap that started at a ~748px browser and grew to 473% of
the row by 1200. Without it the rule holds at every height. (Removing the cap means the banner
is *always* taller than the 3.79:1 artwork on a wide screen, so the photo fits by width and is
cropped vertically; see the note on the artwork below.)

**The formula belongs to the wide steps only — 1280+, not 1024+.** The spec note says
"from 1440+ to 1024+", but the master's own heights differ per step: **476** at 1440+/1280+ and
**380** at 1024+/768+. Driving a 1024-wide tablet from the wide-step formula gave it a
**632px** banner at a 900px browser — 252px taller than its own variant, and the empty band
under the picture read as a gap between the banner and Stories. So 768–1279 returns 0 from
`viewportHeroHeight()` and the frame keeps its own sizes, while the formula starts at 1280.

**The height lives on the page, not only in the component.** Inside the hero's iframe
`100svh` is the *iframe's* height, which the page itself sets from the frame's content — the
two would chase each other and the banner would never grow. The page therefore computes the
number from the real viewport, sets the slot, and passes it into the frame as `--hero-h`; the
component uses it when present and falls back to its own `100svh` formula when opened
standalone. It is set as a real `height`, not a `min-height`: the slide's padding and the
copy's own box would otherwise prop the banner open at ~476 and it would never shrink.

Verified: 700 → 432 · 800 → 532 · 900 → 632 · 1000 → 732 · 1200 → 932, and the Stories row
shows exactly **70%** at every one of them (78px of its 112). Below ~648 the 380 floor holds,
which is what the floor is for. The 768+ (fixed 380) and 360+ (50% of Stories) steps are
untouched.

One consequence worth knowing: with the banner this tall on a wide monitor it is always taller
than the 3.79:1 artwork, so the photo fits by width and `cover` crops it vertically — at a
932px banner the picture is cropped hard and the frame is mostly empty background. The artwork
is a 3.78:1 export; a taller frame needs a taller export, not just a taller box.

#### The height must not feed back into itself

Writing `--hero-h` into the frame resizes the frame's **body**, and the page's
`ResizeObserver` watches exactly that body. The observer therefore called the measuring
function again, which wrote the variable again, and the banner oscillated between two heights
— it looked like the banner scrolling inside its own block rather than a clean resize: one
sample read 480, the next 380, indefinitely.

Two guards stop it, and both are needed:

1. the last written value is remembered, so re-applying the same height is a no-op;
2. a flag marks a write in flight, and the observer's callback returns early while the
   viewport-driven range is active — there the slot is the page's business, and a frame
   resize must not feed back into it.

Measured after the fix, sampling the slot 24 times over ~2 s at each height: one single
distinct value every time (380 / 406 / 480), no oscillation.

#### What the left column does as the height changes

Also from the mockup (`Promo Carousel` `18662:401690`, the 1440×480 banner): its `Content`
frame is `VERTICAL`, `SPACE_BETWEEN`, **792×376** — banner 480 − 40 top − 64 bottom — with
`Badges Top` at `y=0` and the `CTA Block` (680×184) at `y=192`, i.e. flush to the content's
bottom. So the contract is:

| Part | Behaviour as the banner grows/shrinks |
|---|---|
| Badges | pinned — always 40px from the banner's top |
| Content box | stretches with the banner (276px → 376px) |
| Title + button | keep a fixed distance from the **bottom** edge |

The title and the button move together: the gap between them stays 32px and the button's gap
to the bottom stays 64px, so the pair reads as one block anchored to the bottom, while the
space between the badges and the title is what absorbs the height. Measured identical at a
380px and a 480px banner: badges `40`, title-from-bottom `248`, button-bottom gap `64`,
title→button `32`.

The same holds on mobile with its own rungs: badges `20` from the top, title-from-bottom
`192`, button-bottom gap `56`, title→button `24` — the same at a 535px and a 567px banner,
i.e. the left column stretches and the pair stays anchored to the bottom there too.
