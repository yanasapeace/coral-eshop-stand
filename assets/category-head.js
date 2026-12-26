/* ============================================================
   CATEGORY HEAD — JS module
   Figma "Category Head" (RFD — Catalog — E-shop 2.0, set 10169:43222),
   built from its three own component sets plus the two blocks it stacks:

     · Breadcrumps    — Breadcrumbs (Storybook Ui/Навигация/Breadcrumbs)
     · Page Title     — set 10169:43199   title + "205 items"
     · Category Slider— set 10169:43156   a strip of Announce Item (square)
     · synopsis       — 10169:43240       text + "Read more"
     · Filter Category— 10169:43242       a Chip Group, scrolled horizontally

   The composition (measured off Figma, three platforms):

     Platform=Mobile   375    Breadcrumbs 64 · sp 8 · Title 92 · Slider 175.47 ·
                              sp 8 · synopsis 102 · sp 16 · Filter 48
     Platform=Tablet   1024   sp 8 · Breadcrumbs 64 · sp 4 · Title 96 ·
                              sp 8 · Slider 175.47 · sp 8 · synopsis 78 · sp 8 · Filter 48
     Platform=Desctop  1024   sp 16 · Breadcrumbs 64 · sp 16 · Title 104 ·
                              sp 16 · Slider 191.2 · sp 20 · synopsis 78 · sp 20 · Filter 48

   Nothing here is re-implemented from the stand: breadcrumbs come from
   ProductTop.breadcrumbs(), the slider items from AnnounceItem (which the
   Section's `categories` content already renders, square ratio and title only),
   the chips from ProductTop.chip() and the icons from the stand's C3 registry.
   ============================================================ */
let CategoryHead;
CategoryHead = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  /* ---------- The C3 renderers ----------
     Resolved lazily, at call time, from wherever this copy was loaded:
       · on a page — window.CoralSection.C3, the registry section-component.js
         publishes (it also owns the icon set, which must know arrow-sorting-v and
         layout-list);
       · on the stand — the C3 const of the script that inlines this bundle's twin.
     Lazy, not captured at load: the two scripts are siblings, and the order they
     are written in must not decide whether the block renders. */
  function c3(){
    const api = (typeof window !== 'undefined' && window.CoralSection && window.CoralSection.C3) || (typeof C3 !== 'undefined' ? C3 : null);
    if (!api) throw new Error('CategoryHead: the C3 renderers are not available — load section-component.js first');
    return api;
  }

  /* The spacer that separates two blocks. Figma's Category Head carries one between
     every pair, and each platform picks a different rung:

       Mobile   0 /  8 /  8 /  8 / 16
       Tablet   8 /  4 /  8 /  8 /  8
       Desctop 16 / 16 / 16 / 20 / 40      (10169:42787, read off the instance)

     `slot` names the place in the flow, and the stylesheet binds the rung to it. The
     step is NOT defaulted in the markup: an inline `--ch-sp` would beat the
     `@container ch` rules in the stylesheet, so the block would freeze at whichever
     platform the default came from and ignore its own width. */
  function spacers(slot, step){
    return `<div class="ch__sp ch__sp--${slot}"${step ? ` style="--ch-sp:${step}px"` : ''} aria-hidden="true"></div>`;
  }

  /* ---------- 1 · Breadcrumbs ----------
     The trail is data; the last item is the current page. The classes are the
     ones C3Breadcrumbs / C3BreadcrumbItem emit (the same copy the product page
     uses): a flex row of items, the last one readonly and marked aria-current,
     the rest links with a trailing chevron. Reusing the class names — rather
     than ProductTop's closure, which is private to the stand's own script —
     keeps the trail identical on both pages without reaching into another
     module's internals. */
  function breadcrumbs(items){
    return `<nav class="c3-breadcrumbs" aria-label="Breadcrumb">`
      + (items || []).map((it, i) => {
        const last = i === items.length - 1;
        return last
          ? `<span class="c3-breadcrumbItem c3-breadcrumbItem--readonly">`
            + `<span class="c3-breadcrumbItem__label c3-text c3-font--label--md" aria-current="page">${esc(it)}</span></span>`
          : `<a class="c3-breadcrumbItem" href="#">`
            + `<span class="c3-breadcrumbItem__label c3-text c3-font--label--md">${esc(it)}</span>`
            + c3().icon('chevron-right', { size:'xs', cls:'c3-breadcrumbItem__iconArrow' }) + `</a>`;
      }).join('')
      + `</nav>`;
  }

  /* C3Chip — outlined pill; the chosen one takes the accent border. Same shape as
     the Product Top chip, so a chip means one thing across the whole stand.
     `--round` is what makes it a pill: `--size--md` on its own sets radius-sm (4 px),
     while the mockup's chip is fully rounded (Pill=true on the Figma component). */
  function chip(o = {}){
    const cls = `c3-chip c3-chip--outlined c3-chip--round c3-chip--size--md${o.selected ? ' c3-chip--selected' : ''}${o.cls ? ' ' + o.cls : ''}`;
    return `<button type="button" class="${cls}"`
      + ` aria-pressed="${o.selected === true}"${o.attrs || ''}>`
      + `<span class="c3-chip__label c3-text c3-font--label--md">${o.icon || esc(o.label)}</span></button>`;
  }

  /* ---------- 2 · Page Title ----------
     Figma "Page Title" (10169:43199): the title and, under it, a count description.
     On desktop the title is 36/44 (heading xl); the mockup puts the filter/list
     toggle to its right on mobile only, where the chips row is the only other
     control — so the toggle is an optional trailing slot, mobile-only by CSS. */
  function pageTitle(o = {}){
    const d = o.data || {};
    return `<div class="ch__title-block">`
      + `<div class="ch__title-row">`
      + `<${o.level || 'h1'} class="ch__title c3-font--heading--xl">${esc(d.title)}</${o.level || 'h1'}>`
      + (o.toggle ? `<button type="button" class="ch__toggle" aria-label="${esc(o.toggleLabel || 'Filter and sort')}">`
        + c3().icon('layout-list', { size:'md' }) + `</button>` : '')
      + `</div>`
      + (d.count ? `<p class="ch__count c3-text c3-font--body--sm">${esc(d.count)}</p>` : '')
      + `</div>`;
  }

  /* ---------- 4 · Synopsis ----------
     Figma "synopsis" (10169:43240): the lead paragraph, clamped, then the
     "Read more" link that expands it. The button carries aria-expanded so the
     control is usable from the keyboard without a mouse. */
  function synopsis(o = {}){
    const d = o.data || {};
    if (!d.text) return '';
    return `<div class="ch__syn" data-ch-syn>`
      + `<p class="ch__syn-text c3-text c3-font--body--lg${d.clamp ? ' is-clamped' : ''}" data-ch-syn-text>${d.text}</p>`
      + (d.more === false ? '' : `<button type="button" class="ch__syn-more c3-text c3-font--label--md"`
        + ` aria-expanded="false" data-ch-syn-more>${esc(d.moreLabel || 'Read more')}</button>`)
      + `</div>`;
  }

  /* ---------- 5 · Filter Category ----------
     Figma "Filter Category" (10169:43242): a C3ChipGroup that scrolls sideways.

     Two different controls share the row, and they behave differently:

       · the SORT chip on the left is icon-only and opens a dropdown of sort orders —
         it is a control, not a filter, and it is not part of the group's selection;
       · the FILTER chips are a multi-select: `multiple` on C3ChipGroup, so a reader can
         narrow the grid by several categories at once instead of replacing one choice
         with the next.

     The group is the component's own markup (`<div class="c3-chipGroup">` with the chips
     inside) and its own class, so it is laid out by the design system: the package ships
     `.c3-chipGroup{gap:…;flex-wrap:wrap;display:flex}` and that rule is in c3-addon.css. */
  /* The sort orders behind the SORT chip.
     The list opens from the chip and closes on a choice, on Escape, or on a click
     outside. It carries `role="listbox"` and its rows `role="option"`, so the chip's
     `aria-haspopup="listbox"` is answered honestly — a screen reader announces the rows
     as a set of choices and marks the current one.

     A LIGHT-DOM list, not a C3 window component: the stand is plain JavaScript and does
     not load the Vue library, and the package's `C3ListMenu` is a Vue component. The
     markup follows the design system's own names and tokens, the same way the chip row
     does, so the look is the system's and not an invention. */
  /* The SORT control and its dropdown.
     Both come from the design system as real components — `C3Chip` for the trigger and
     `C3ListMenu` + `C3ListItem` for the list — because a hand-built list is a copy that
     drifts: the system owns the anchoring, the Esc handling, the focus return and the
     selected mark, and none of that should be re-implemented here.

     Those are Vue components and this file is plain JavaScript, so the control is
     mounted by a separate build (../sort-vue, `assets/sort-vue.js`). This markup is the
     mount point: the options travel as data, the choice comes back as a
     `catalog:sort` event on the document. If that bundle is not on the page the slot
     stays empty and the rest of the row is unaffected. */
  function sortControl(o = {}){
    const opts = o.sortOptions || [];
    if (!opts.length) return '';
    const start = o.sortValue || (opts[0] && opts[0].id) || '';
    return `<span class="ch__sortMount" data-ch-sort-mount`
      + ` data-sort-label="${esc(o.sortLabel || 'Sort')}"`
      + ` data-sort-value="${esc(start)}"`
      + ` data-sort-options="${esc(JSON.stringify(opts))}"></span>`
      + `<span class="ch__divider" aria-hidden="true"></span>`;
  }

  function filterChips(o = {}){
    const chips = o.chips || [];
    if (!chips.length && !o.sort) return '';
    const chosen = o.selected == null ? []
      : (Array.isArray(o.selected) ? o.selected : [o.selected]);
    const sort = o.sort ? sortControl(o) : '';
    /* `data-ch-chip` carries the label, not an index: the selection is a set of labels,
       and an index would go stale the moment the list order changed. `aria-pressed`
       states each chip on its own — with multiple choice there is no single value a
       `role="radio"` could hold. */
    const group = chips.map(label => {
      const on = chosen.indexOf(label) !== -1;
      return chip({ label, selected: on, attrs: ` data-ch-chip="${esc(label)}"` });
    }).join('');
    return `<div class="ch__filter" aria-label="${esc(o.filterLabel || 'Filter by category')}">`
      + `<div class="ch__chips" data-ch-chips>${sort}`
      + `<div class="c3-chipGroup" role="group" data-ch-group aria-multiselectable="true">${group}</div>`
      + `</div>`
      + `</div>`;
  }

  /* ---------- The whole block ----------
     Order is the mockup's, top to bottom. Each platform differs only in the spacer
     rungs, which the CSS supplies from the block's own width; the markup is one
     tree for every width. `.ch-host` is the measurable box (the container the
     spacers query), `.ch` the block itself — a block cannot query its own box. */
  function render(o = {}){
    const d = o.data || {};
    /* `platform` only picks the spacer rungs when the mockup's own step cannot be
       inferred from the width — Tablet and Desctop are both 1024 px there. */
    const host = `ch-host${o.platform ? ' ch-host--' + esc(o.platform) : ''}`;
    return `<div class="${host}"><div class="ch">`
      + spacers('top', o.padTop)
      + breadcrumbs(d.crumbs || [])
      + spacers('crumbs', o.gapAfterCrumbs)
      + pageTitle({ data: d, level: o.level, toggle: o.toggle, toggleLabel: o.toggleLabel })
      /* The strip is a slot, and a page may switch it off: the mockup's own catalog
         frame carries a Category Slider with `visible: false`, so that head goes
         straight from the title to the synopsis. `slider: false` drops the strip AND
         the spacer that led into it, so no empty 16 px hole is left behind. */
      + (o.slider === false ? '' :
          spacers('title', o.gapAfterTitle)
          /* The slider host is also the Section's own measurable box (`.sec-host`): the
             categories content sizes its columns with `@container sec`, so without this
             wrapper every container query misses and the strip falls back to the
             component's mobile column (140 px) instead of a sixth of the width. */
          + `<div class="ch__slider sec-host"${o.sliderId ? ` id="${esc(o.sliderId)}"` : ''}></div>`
          + spacers('slider', o.gapAfterSlider))
      + synopsis({ data: d.synopsis || {} })
      + spacers('syn', o.gapAfterSyn)
      + filterChips({ chips: d.chips, selected: d.chipSelected, sort: d.sort, sortLabel: d.sortLabel, filterLabel: d.filterLabel,
                      sortOptions: d.sortOptions, sortValue: d.sortValue, sortId: d.sortId })
      + `</div></div>`;
  }

  /* ---------- The pinned chip row ----------
     The mockup's Category Header is a sticky band: its Filter Category is the last row
     of the head and it stays under the header while the grid scrolls (Figma
     10169:43502, and the Scroll/Sorting frames show it pinned).

     A sticky element travels only inside its own containing block. Left inside the
     head, the row came unstuck the moment `.ch` (about 334 px) had scrolled past — so
     this moves the row into a slot that spans the catalog instead, and the stylesheet
     pins it there. `top` is the header's height, which the caller passes because the
     header is a different component and this block cannot measure it. */
  /* ---------- The pinned chip row ----------
     The mockup's Category Header is a sticky band: its Filter Category is the last row
     of the head, and it stays under the header while the grid scrolls (Figma
     10169:43502, and the Scroll/Sorting frames show it pinned).

     Two things have to hold at once, and they pull in opposite directions:

       · the row must stay where the head put it — AFTER the synopsis, so it only reaches
         the top of the screen once the reader has scrolled past "Read more";
       · it must then stay pinned for the rest of the catalog, not for the 300-odd pixels
         of the head it was born in.

     A sticky element travels only inside its nearest ancestor box, so the head alone
     cannot carry it. The `slot` is what does: the row is moved into the element the page
     nominates — the wrapper that spans the head and every section below it — and that
     box is the length of the catalog. Its own position in the flow is preserved by
     inserting it where the head ends rather than appending it, so it still sits after
     the synopsis on first paint.

     The row keeps its `.ch-host` too. Everything that shapes it — its per-device
     padding, the pill size — is a `@container ch` query, and a query reaches only the
     container's descendants; moved out bare, the row silently kept the mobile step at
     every width. `top` is the header's height, which the caller passes because the
     header is a different component and this block cannot measure it. */
  function pin(root, slot, top){
    const row = root && root.querySelector('.ch__filter');
    if (!row || !slot) return null;
    row.classList.add('ch__filter--pinned');
    row.style.setProperty('--ch-sticky-top', (Number(top) || 0) + 'px');
    /* The row is wrapped so it keeps its own container, and the wrapper is put where the
       head ends — directly after it, before the first product section — not appended to
       the end of the slot. `closest` would stop at the slot itself (it matches `section`),
       so the anchor is found by walking up to the first ancestor that is a CHILD of it. */
    /* Where the row sits inside the head, measured BEFORE it is moved: its top against
       the head's top. That is what the wrapper pins itself to, so the row keeps the exact
       place the head gave it — after the synopsis — while its box reaches the bottom of
       the catalog for the sticky travel. */
    const headRect = root.getBoundingClientRect();
    const rowRect = row.getBoundingClientRect();
    const rowOffset = Math.max(0, Math.round(rowRect.top - headRect.top));
    const headOffset = Math.round(headRect.top - slot.getBoundingClientRect().top);
    const host = document.createElement('div');
    host.className = 'ch-host ch-host--row';
    host.style.setProperty('--ch-row-top', (headOffset + rowOffset) + 'px');
    /* The wrapper is out of the flow, so it reserves no room where the head ended — the
       first product section would slide up under the row and its title would be covered.
       A spacer of the row's own height takes that place back. It is a sibling of the
       wrapper, so it scrolls normally while the wrapper travels. */
    const gap = document.createElement('div');
    gap.className = 'ch-row-gap';
    gap.setAttribute('aria-hidden', 'true');
    gap.style.height = row.offsetHeight + 'px';
    row.replaceWith(host);
    host.appendChild(row);
    let anchor = root;
    while (anchor.parentElement && anchor.parentElement !== slot) anchor = anchor.parentElement;
    if (anchor.parentElement === slot) {
      slot.insertBefore(host, anchor.nextSibling);
      slot.insertBefore(gap, host);
    } else {
      slot.appendChild(gap);
      slot.appendChild(host);
    }
     /* Two states come out of the same measurement.
       `is-pinned` — the row has stuck and is holding its line, which is when its own
       hairline should show.
       `is-docked` — the row has come to rest directly against the header, which is when
       the header's scroll shadow would fall on the row itself. The shadow is meant to
       separate the bar from the page, and once the row is flush against the bar there is
       nothing between them to separate; the row asks the page to drop it.

       The line that actually lands on the row is drawn INSIDE the header's own frame:
       `header.html` gives `.hd` an inset bottom shadow (`inset 0 -1px 0 var(--line)`),
       which is its permanent lower edge, plus a drop shadow once it is scrolled. No
       z-index on this page can get above them — the frame is its own stacking context.
       So the frame is told to drop them instead, by injecting a rule into it: a CLASS on
       `.hd` cannot be used, because the header is a Vue component that re-renders its own
       class list and wipes anything added from outside. A stylesheet it never touches
       survives.

       (The other pages' headers do not need this: their chip row is not a separate band,
       so nothing ever comes to rest against the bar.) */
    let lastDocked = null;
    const setDocked = (on) => {
      try {
        const f = document.querySelector('.cp-head iframe, .mp-head iframe');
        const doc = f && f.contentDocument;
        if (!doc || !doc.head) return;
        let st = doc.getElementById('cp-dock-style');
        if (!st) {
          st = doc.createElement('style');
          st.id = 'cp-dock-style';
          /* the header animates its shadow over .2s, so the rule simply removes it */
          st.textContent = 'body.cp-docked .hd{box-shadow:none !important}';
          doc.head.appendChild(st);
        }
        doc.body.classList.toggle('cp-docked', on);
      } catch (e) { /* cross-origin (file://) — the page-side class still applies */ }
    };
    const sync = () => {
      const offset = parseFloat(getComputedStyle(row).top) || 0;
      const r = row.getBoundingClientRect();
      const pinned = offset > 0 && r.top <= offset + 1 && r.bottom > offset;
      row.classList.toggle('is-pinned', pinned);
      /* docked against the header, give or take a pixel of rounding */
      const docked = pinned && Math.abs(r.top - offset) <= 2;
      const slotEl = document.querySelector('.cp-head, .mp-head');
      if (slotEl) {
        slotEl.classList.toggle('is-docked', docked);
        /* The page draws the bar's 1 px lower rule, and it should exist only while the row
           is stuck under it: before that the row is still travelling up the page and the
           bar simply ends where the page continues, with no edge to mark. Mirrored onto
           the slot because the row lives in a wrapper of its own, outside the header. */
        slotEl.classList.toggle('has-pinned-row', pinned);
        if (docked !== lastDocked) { lastDocked = docked; setDocked(docked); }
      }
    };
    addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    sync();
    return {
      row, host, sync,
      setTop(t){ row.style.setProperty('--ch-sticky-top', (Number(t) || 0) + 'px'); sync(); }
    };
  }

  /* ---------- Behaviour ----------
     Three controls, all optional at runtime (a host without a slider or without a
     synopsis must not throw): the chip group is single-choice, the sort chip is
     inert (the mockup shows it as a control, not a state), and "Read more" toggles
     the clamp. */
  function bind(root){
    if (!root) return;
    /* The filters are a MULTI-select (C3ChipGroup's `multiple`): a click adds a category
       to the narrowing or takes it out, and the other chips keep their state. Single
       choice — clearing every sibling — was wrong here: the mockup's row is a filter,
       and filters combine. Each chip states itself through `aria-pressed`, which is the
       right role when several can be on at once. */
    const group = root.querySelector('[data-ch-group]') || root;
    group.querySelectorAll('[data-ch-chip]').forEach(c => c.addEventListener('click', () => {
      const on = !c.classList.contains('c3-chip--selected');
      c.classList.toggle('c3-chip--selected', on);
      c.setAttribute('aria-pressed', String(on));
    }));
    /* The sort control is a mounted component (see `sortControl`), so it brings its own
       behaviour: the trigger, the anchoring, Escape, outside-click and the selected mark
       all belong to C3ListMenu and C3ListItem. Nothing to wire here — the choice comes
       back as a `catalog:sort` event on the document. */
    /* ---------- "Read more" — opens the info sheet ----------
       Not an inline expand, and NOT a panel of our own: the mockup shows the full synopsis
       in the SAME component the sort list uses — `Action Sheet` (Figma 10169:42990), with
       the grabber, the 52-high header whose title is 18, the close button in the header and
       a 1 px rule under it. On a desktop the same component is the drawer from the right
       (10169:42796, `_⚙️ drawer base`, 400 wide).

       It is built by the Vue bundle in ../sort-vue, which owns the sheet for the sort
       control as well: one component, two placements. What the page does is hand it the
       text and say which side to open from. */
    const more = root.querySelector('[data-ch-syn-more]');
    const text = root.querySelector('[data-ch-syn-text]');
    if (more && text) {
      const full = text.textContent.trim();
      const sync = () => {
        const over = text.scrollHeight - text.clientHeight > 1 || text.classList.contains('is-clamped');
        more.hidden = !over;
      };

      more.addEventListener('click', () => {
        const title = (root.querySelector('.ch__title') || {}).textContent || '';
        const host = document.createElement('span');
        host.className = 'ch__infoSheet';
        host.setAttribute('data-ch-info-sheet', '');
        host.setAttribute('data-info-title', String(title).trim());
        host.setAttribute('data-info-text', full);
        document.body.appendChild(host);
        document.dispatchEvent(new CustomEvent('catalog:info-open'));
        more.setAttribute('aria-expanded', 'true');
      });

      /* The sheet reports its own closing, so the trigger's state follows it. */
      document.addEventListener('catalog:info-closed', () => {
        more.setAttribute('aria-expanded', 'false');
        const h = document.querySelector('.ch__infoSheet');
        if (h) h.remove();
        more.focus();
      });

      sync();
      addEventListener('resize', sync);
    }
  }

  return { render, bind, pin, breadcrumbs, pageTitle, synopsis, filterChips };
})();
window.CategoryHead = CategoryHead;
